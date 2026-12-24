// Object Oriented Programming: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.oop = {
 "id": "oop",
 "name": "Object Oriented Programming",
 "short": "OOP (Java)",
 "code": "CS103",
 "by": "Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
 "lectures": [
  {
   "n": 1,
   "title": "Introduction: Structured Programming vs OOP, Classes and Objects",
   "notes": [
    {
     "h": "What is structured programming?",
     "pts": [
      "<b>Structured programming follows a top-down approach.</b> The big problem is divided into smaller parts (functions), and the main program calls them in order.",
      "<b>Aim:</b> improving the <b>clarity, quality, and development time</b> of a computer program.",
      "<b>How:</b> by making extensive use of the structured control flow constructs of <b>selection</b> (if/then/else) and <b>repetition</b> (while and for), <b>block structures</b>, and <b>subroutines</b>.",
      "<b>In contrast to</b> unstructured code such as the <code>goto</code> statement, which can lead to <b>\"spaghetti code\"</b> that is potentially difficult to follow and maintain.",
      "<b>The lecture's example: a C++ program to add two integers using functions.</b><pre>//C++ program to add two integers\n//using functions\n#include &lt;iostream&gt;\nusing namespace std;\nint sum(int, int);\nint main()\n{\n  int num1, num2, x;\n  cout&lt;&lt;\"Enter two integer numbers: \";\n  cin&gt;&gt;num1&gt;&gt;num2;\n  //This will call the first function\n  cout&lt;&lt;\"Result: \"&lt;&lt;sum(num1, num2)&lt;&lt;endl;\n} //end of main\nint sum(int a, int b){ return a+b; }</pre>With the input 5 7 it prints <code>Enter two integer numbers: Result: 12</code>. There is no class: a function <code>sum</code> stands alone, and <code>main</code> sends the data to it. (The variable <code>x</code> is declared and never used. ‡)"
     ]
    },
    {
     "h": "What is object oriented programming (OOP)?",
     "pts": [
      "<b>Object oriented programming (OOP)</b> is a <b>programming paradigm</b> that includes or relies on the concept of <b>classes and objects</b>.",
      "It is used to structure a software program into simple, <b>reusable</b> pieces of code <b>blueprints</b> (usually called <b>classes</b>) which are used to create individual <b>instances of objects</b>.",
      "Because OOP is a programming paradigm, there are many object-oriented programming languages including: <b>C++, Java, and Python</b>.",
      "<b>The lecture's example: the same addition in Java, with two objects.</b><pre>class Sum\n{\n  int x, y, result;\n  int sum(int a, int b)\n  { return a+b; }\n  public static void main(String args[ ])\n  {\n    Sum s = new Sum( ); //create an instance\n    s.x = 100; s.y = 200;\n    s.result = s.sum(s.x, s.y);\n    Sum m = new Sum( ); //another instance\n    m.x = 50; m.y = 60;\n    m.result = m.sum(m.x, m.y);\n    System.out.println(s.result);\n    System.out.println(m.result);\n  } //end of main\n} //end of class</pre>Output:<pre>300\n110</pre>The two <code>println</code> lines are ours, so that you can see the results: the slide only stores them. ‡",
      "<b>Read it:</b> <code>s</code> and <code>m</code> are two <b>instances (objects)</b> of the class <code>Sum</code>. Each one has its own x, y and result: in s they are 100, 200, 300, and in m they are 50, 60, 110. Changing m does not touch s."
     ]
    },
    {
     "h": "Structured programming vs. OOP",
     "pts": [
      "Learn the four rows by their names: <b>focus, approach, security, reusability and flexibility</b>. In one line: structured programming puts the <b>process</b> first, OOP puts the <b>data</b> first.",
      "<b>Figure of the slide, structured program:</b> one straight line from top to bottom: Ask user for text input, Receive user text input, Process user input, Return results to user.",
      "<b>Figure of the slide, object-oriented program:</b> parts that talk to each other: Load program goes to Draw window; Button and Text input go to Window; Window goes to Draw window; Draw window goes to Program ready to use.",
      "Why is OOP more secure? Because <b>data hiding</b> can happen in object-oriented languages. Why is it more reusable? Because structured languages have <b>more function dependency</b>: a function depends on others, so it is hard to move it alone."
     ],
     "table": [
      [
       "",
       "Structured Programming",
       "OOP"
      ],
      [
       "Focus",
       "Focuses on the process and then data. This is because in these types of languages we first call a function and then the instruction uses data to execute.",
       "Data and information are important. That is why in these types of languages all information and data are related to each other and it prevents data repetition."
      ],
      [
       "Approach",
       "Follows a top-down approach. It means that an instruction is completely defined and used in other places.",
       "Every object inherits its behavior from its upper class."
      ],
      [
       "Security",
       "Less secured than object-oriented ones. This is because data hiding can happen in object-oriented languages.",
       "More secure"
      ],
      [
       "Reusability & flexibility",
       "Less reusable and less flexible",
       "More flexible and reusable than structured languages. This is because structured languages have more function dependency."
      ]
     ],
     "fig": [
      "oo-twoshapes"
     ],
     "figAt": {
      "oo-twoshapes": 2
     },
     "figH": {
      "oo-twoshapes": "The same two additions in two shapes"
     }
    },
    {
     "h": "How to write a class in Java",
     "pts": [
      "<b>A class stands for a family of objects that have something in common.</b> It holds two kinds of members: <b>attributes (properties)</b>, which are the data, and <b>methods (functions)</b>, which are the actions.",
      "<b>The form in the lecture:</b><pre>class class_name\n{\n  int x, y, z;    //Attributes or properties\n  long a, b, c;\n\n  int class_method( )  //Methods or functions\n  { return 1; }\n} //end of class</pre>",
      "<b>Exam sentence:</b> \"Any class contains only shared properties\" is <b>False</b>, and \"only shared methods\" is <b>False</b> too. A class contains shared <b>attributes and methods</b> of a family of objects. An object of the class carries <b>both</b>.",
      "<b>Java is an object-oriented language, so it supports these fundamental concepts (book p50):</b> polymorphism, inheritance, encapsulation, abstraction, classes, objects, instance, method, message parsing.",
      "<b>The book's words (ch. 2 and 3):</b> a class is a <b>template / blueprint</b> that describes the behaviors and states that objects of its type support. An <b>object</b> has <b>states and behaviors</b> and is an instance of a class. A dog has states (color, name, breed) and behaviors (wagging, barking, eating).",
      "A software object's <b>state is stored in fields</b> and its <b>behavior is shown via methods</b>. Methods operate on the internal state of an object, and object-to-object communication is done via methods.<pre>public class Dog\n{\n  String breed;       // state\n  int age;\n  String color;\n  void barking( ) { }   // behavior\n  void hungry( ) { }\n  void sleeping( ) { }\n}</pre>",
      "<b>Class with a figure (Revision sheet, question 3).</b> In UML a class is a rectangle with three parts: the <b>class name</b>, the <b>attributes</b>, the <b>methods (operations)</b>.<pre>+--------------+\n| RentalCar    |  class name\n+--------------+\n| size         |\n| color        |  attributes\n| make         |\n| model        |\n+--------------+\n| rentOut( )   |\n| checkIn( )   |  methods\n| service( )   |\n+--------------+</pre>",
      "Each class should have a name that differentiates it from all other classes. Class names are usually <b>nouns or short phrases</b> and begin with an <b>uppercase letter</b>. An attribute describes some property that is possessed by <b>all objects</b> of the class."
     ]
    },
    {
     "h": "The Human example: two objects in memory",
     "pts": [
      "<b>The program of the slide:</b><pre>class Human\n{\n  String name, address, gender; //Attributes\n  float age;\n  void printname( )             //Methods\n  { System.out.println(name); }\n\n  public static void main(String args[ ])\n  {\n    Human h1 = new Human( );\n    h1.name = \"Ahmed\";\n    h1.age = 30;\n    h1.gender = \"male\";\n    Human h2 = new Human( );\n    h2.name = \"Heba\";\n    h2.age = 20;\n    h2.gender = \"female\";\n    h1.printname( );\n    h2.printname( );\n    System.out.println(h1.age);\n    System.out.println(h2.address);\n  }\n}</pre>Output:<pre>Ahmed\nHeba\n30.0\nnull</pre>The last four statements of <code>main</code> are ours, to show the values. ‡",
      "<b>Step 1.</b> Right after <code>Human h1 = new Human( );</code> the object exists but no values were given, so it holds the <b>default values</b>: name, address and gender are <code>null</code>, age is <code>0.0</code>.",
      "<b>Step 2.</b> After the assignments h1 holds Ahmed, male, 30.0. The <code>address</code> was never given a value, so it <b>stays null</b>.",
      "<b>Step 3.</b> <code>new Human( )</code> again makes a <b>second object</b> h2, with its own null, null, null, 0.0. It does not copy h1.",
      "<b>Slide error:</b> the slide writes <code>h1.age = 20;</code> after <code>h2.name</code>, but its drawing gives 20.0 to h2. The meant line is <code>h2.age = 20;</code>. If you run the slide as printed, h1.age becomes 20.0 and h2.age stays 0.0. ‡ Also, quotes in code must be straight: <code>\"Ahmed\"</code>."
     ],
     "table": [
      [
       "Attribute",
       "h1 after new",
       "h1 at the end",
       "h2 after new",
       "h2 at the end"
      ],
      [
       "name",
       "null",
       "\"Ahmed\"",
       "null",
       "\"Heba\""
      ],
      [
       "address",
       "null",
       "null",
       "null",
       "null"
      ],
      [
       "gender",
       "null",
       "\"male\"",
       "null",
       "\"female\""
      ],
      [
       "age",
       "0.0",
       "30.0",
       "0.0",
       "20.0"
      ]
     ],
     "fig": [
      "oo-humanmem"
     ],
     "figAt": {
      "oo-humanmem": 3
     },
     "figH": {
      "oo-humanmem": "Run main line by line and watch the memory"
     }
    },
    {
     "h": "Creating an object with new, and reaching its members with the dot",
     "pts": [
      "<b>To create an object: the keyword <code>new</code> + the constructor (the class name) + parentheses.</b><pre>Bird b = new Bird( );</pre>This is the most repeated MCQ of the course (Bird, Cars, Cats): only this line is right.",
      "<b>Three steps (book p52):</b> (1) <b>Declaration:</b> a variable declaration with a variable name with an object type. (2) <b>Instantiation:</b> the <code>new</code> keyword is used to create the object. (3) <b>Initialization:</b> the <code>new</code> keyword is followed by a call to a constructor; this call initializes the new object.",
      "<b>Declaration alone makes no object.</b> After <code>Bird b;</code> inside main, using <code>b.age</code> does not compile: variable b might not have been initialized. ‡",
      "<b>Reach the members through the object, with the dot:</b><pre>ObjectReference.variableName\nObjectReference.methodName( )</pre>Examples: <code>h1.name = \"Ahmed\";</code> writes an attribute, <code>h1.printname( );</code> calls a method.",
      "<b>Book example (Puppy):</b> create the object, call its methods, then read its variable.<pre>public class Puppy\n{\n  int puppyAge;\n  public Puppy(String name)\n  {\n    System.out.println(\"Passed Name is :\"\n        + name);\n  }\n  public void setAge(int age)\n  { puppyAge = age; }\n  public int getAge( )\n  {\n    System.out.println(\"Puppy's age is :\"\n        + puppyAge);\n    return puppyAge;\n  }\n  public static void main(String[ ] args)\n  {\n    Puppy myPuppy = new Puppy(\"tommy\");\n    myPuppy.setAge(2);  // call a method\n    myPuppy.getAge( );  // call a method\n    System.out.println(\"Variable Value :\"\n        + myPuppy.puppyAge); // read a variable\n  }\n}</pre>Output:<pre>Passed Name is :tommy\nPuppy's age is :2\nVariable Value :2</pre>",
      "<b>Constructor, in short:</b> every class has a constructor, with the <b>same name as the class</b>. If we do not write one, the Java compiler builds a <b>default constructor</b>. Each time a new object is created, at least one constructor is invoked. A class can have more than one. The details are in Lecture 3."
     ],
     "table": [
      [
       "Line",
       "Result"
      ],
      [
       "Bird b = new Bird( );",
       "Right: creates the object"
      ],
      [
       "Bird b = Bird( );",
       "Error: without new Java looks for a method called Bird( )"
      ],
      [
       "Bird b = new Bird;",
       "Error: the parentheses are missing"
      ],
      [
       "Bird b;",
       "Only a declaration, no object yet"
      ]
     ],
     "fig": [
      "oo-newline"
     ],
     "figAt": {
      "oo-newline": 1
     },
     "figH": {
      "oo-newline": "Build the line that creates an object, then compile it"
     }
    },
    {
     "h": "Employee case study, source file rules, package and import",
     "pts": [
      "<b>Case study (book p55 to 57), file 1:</b> <code>Employee.java</code> has <b>four instance variables</b> (name, age, designation, salary), one constructor that takes a parameter, and methods that give the values.<pre>public class Employee\n{\n  String name;\n  int age;\n  String designation;\n  double salary;\n  // constructor with one parameter\n  public Employee(String name)\n  { this.name = name; }\n  public void empAge(int empAge)\n  { age = empAge; }\n  public void empDesignation(String empDesig)\n  { designation = empDesig; }\n  public void empSalary(double empSalary)\n  { salary = empSalary; }\n  public void printEmployee( )\n  {\n    System.out.println(\"Name:\" + name);\n    System.out.println(\"Age:\" + age);\n    System.out.println(\"Designation:\"\n        + designation);\n    System.out.println(\"Salary:\" + salary);\n  }\n}</pre>",
      "<b>File 2:</b> <code>EmployeeTest.java</code> has the <code>main</code> method, creates <b>two objects</b> and invokes the methods for each object.<pre>public class EmployeeTest\n{\n  public static void main(String args[ ])\n  {\n    Employee empOne = new Employee(\"balu\");\n    Employee empTwo\n        = new Employee(\"swapna\");\n    empOne.empAge(23);\n    empOne.empDesignation(\n        \"Senior Software Engineer\");\n    empOne.empSalary(100000);\n    empOne.printEmployee( );\n    empTwo.empAge(25);\n    empTwo.empDesignation(\n        \"Software Engineer\");\n    empTwo.empSalary(50000);\n    empTwo.printEmployee( );\n  }\n}</pre>Output:<pre>Name:balu\nAge:23\nDesignation:Senior Software Engineer\nSalary:100000.0\nName:swapna\nAge:25\nDesignation:Software Engineer\nSalary:50000.0</pre>",
      "<b>Book slip:</b> the printed result there starts with swapna, age 23, and gives both the title Software Engineer. Java prints what you see above: balu, 23, Senior Software Engineer, 100000.0, then swapna. ‡",
      "<b>Source file rules (book p54):</b><br>(1) There can be <b>only one public class</b> per source file.<br>(2) A source file can have <b>multiple non public classes</b>.<br>(3) The <b>public class name should be the name of the source file</b>, with <code>.java</code> at the end: public class Employee goes in Employee.java.<br>(4) If the class is defined inside a package, the <b>package statement should be the first statement</b>.<br>(5) <b>Import</b> statements are written between the package statement and the class declaration. With no package statement, import is the first line.<br>(6) Import and package statements apply to <b>all the classes</b> in the source file.",
      "<b>Package:</b> a way of <b>categorizing the classes and interfaces</b>. <b>Import:</b> a way of giving the proper location for the compiler to find a particular class. <code>import java.io.*;</code> asks the compiler to load all the classes available in java/io.<pre>package Pack;          // 1\nimport java.io.*;      // 2\npublic class Employee  // 3\n{ }</pre>",
      "Classes have several access levels, and there are different types: <b>abstract</b> classes, <b>final</b> classes, and special ones called <b>inner</b> classes and <b>anonymous</b> classes. (Access levels are Lecture 5, final classes Lecture 6.)"
     ]
    },
    {
     "h": "What Java is: features and short history",
     "pts": [
      "<b>Java</b> was originally developed by <b>Sun Microsystems</b>, initiated by <b>James Gosling</b>, and released in <b>1995</b> as a core component of Sun Microsystems' Java platform (Java 1.0). Its promise is <b>Write Once, Run Anywhere (WORA)</b>.",
      "<b>Byte code and JVM, the key idea:</b> C and C++ compile into machine code of one platform. Java compiles into <b>platform independent byte code</b>, which is interpreted by the <b>virtual machine (JVM)</b> on whichever platform it is being run.<pre>Test.java  --javac--&gt;  Test.class\n(source)               (byte code)\n\nTest.class --JVM--&gt;  Windows, Linux...</pre>",
      "The table keeps the <b>12 features</b> in the book's order. (The book says \"everything is an Object\"; the simple types such as int are the exception. ‡)",
      "<b>Editions:</b> J2EE for enterprise applications and J2ME for mobile applications; the new J2 versions were renamed <b>Java SE, Java EE and Java ME</b>.",
      "<b>History:</b> Gosling initiated the project in <b>June 1991</b> for one of his set-top box projects. It was called <b>Oak</b> (after an oak tree outside his office), then <b>Green</b>, then <b>Java</b>, from a list of random words. Java 1.0 came in 1995. On 13 November 2006 Sun released much of Java as free and open source software under the <b>GNU GPL</b>, and finished the process on 8 May 2007.",
      "<b>Tools in the book:</b> the Java JDK and a text editor. Set the <b>Path</b> variable to the bin folder of the JDK so that <code>javac</code> works from any folder. Editors: <b>Notepad</b>, or an IDE: <b>Netbeans</b> (open source and free) and <b>Eclipse</b> (open source community)."
     ],
     "table": [
      [
       "Java is",
       "What the book says"
      ],
      [
       "Object Oriented",
       "Everything is an object; easily extended since it is based on the object model"
      ],
      [
       "Platform independent",
       "Compiled into byte code, not into platform specific machine code; the JVM interprets it"
      ],
      [
       "Simple",
       "Designed to be easy to learn"
      ],
      [
       "Secure",
       "Enables virus-free, tamper-free systems; authentication based on public-key encryption"
      ],
      [
       "Architectural-neutral",
       "The compiler generates an architecture-neutral object file, executable on many processors with the Java runtime system"
      ],
      [
       "Portable",
       "Architecture-neutral, with no implementation dependent aspects of the specification"
      ],
      [
       "Robust",
       "Eliminates error prone situations by compile time error checking and runtime checking"
      ],
      [
       "Multithreaded",
       "Programs can do many tasks simultaneously"
      ],
      [
       "Interpreted",
       "Byte code is translated on the fly to native machine instructions and is not stored anywhere"
      ],
      [
       "High performance",
       "With the use of Just-In-Time compilers"
      ],
      [
       "Distributed",
       "Designed for the distributed environment of the internet"
      ],
      [
       "Dynamic",
       "Adapts to an evolving environment; carries run-time information used to verify and resolve accesses to objects"
      ]
     ],
     "fig": [
      "oo-jvm"
     ],
     "figAt": {
      "oo-jvm": 1
     },
     "figH": {
      "oo-jvm": "Compile once, run anywhere: Java next to C++"
     }
    },
    {
     "h": "First program, running it, names and comments",
     "pts": [
      "<b>A Java program</b> is a collection of objects that communicate via invoking each other's methods. The first program:<pre>public class MyFirstJavaProgram\n{\n  /* This is my first java program.\n   * This will print 'Hello World'\n   * as the output */\n  public static void main(String[ ] args)\n  {\n    // prints Hello World\n    System.out.println(\"Hello World\");\n  }\n}</pre>Output:<pre>Hello World</pre>",
      "<b>Save, compile, run:</b> (1) save the file as <code>MyFirstJavaProgram.java</code>, (2) open a command prompt in its folder, (3) type <code>javac MyFirstJavaProgram.java</code> to compile, (4) type <code>java MyFirstJavaProgram</code> to run.",
      "<b>Java is case sensitive:</b> Hello and hello are two different identifiers.<br><b>Class names:</b> first letter upper case, and each inner word too: <code>MyFirstJavaClass</code>.<br><b>Method names:</b> start with a lower case letter, each inner word upper case: <code>myMethodName( )</code>.",
      "<b>Program file name</b> should exactly match the class name, plus <code>.java</code>. If they do not match, the program will not compile. (Java enforces this for a <b>public</b> class. ‡)",
      "<b>main:</b> <code>public static void main(String args[ ])</code>. Java program processing starts from the main( ) method, which is a mandatory part of every Java program.",
      "<b>Identifiers</b> = names used for classes, variables and methods. (1) They begin with a letter (A to Z or a to z), <code>$</code> or <code>_</code>. (2) After the first character they can have any combination of characters (letters, digits, <code>$</code>, <code>_</code> ‡). (3) A <b>keyword cannot</b> be an identifier. (4) They are case sensitive.<br>Legal: <code>age</code>, <code>$salary</code>, <code>_value</code>, <code>__1_value</code>. Illegal: <code>123abc</code>, <code>-salary</code>.",
      "<b>Comments</b> are ignored by the compiler: single-line <code>// ...</code> and multi-line <code>/* ... */</code>, very similar to C and C++.",
      "<b>Modifiers, two categories:</b> access modifiers (default, public, protected, private) and non-access modifiers (final, abstract, strictfp). Lectures 5 and 6 explain them.<br><b>Arrays</b> are objects that store multiple variables of the same type; an array is itself an object on the heap.",
      "<b>Enums</b> (Java 5.0) restrict a variable to have one of only a few predefined values, which reduces bugs. The book's juice shop allows only small, medium and large:<pre>class FreshJuice\n{\n  enum FreshJuiceSize { SMALL, MEDIUM, LARGE }\n  FreshJuiceSize size;\n}\npublic class FreshJuiceTest\n{\n  public static void main(String args[ ])\n  {\n    FreshJuice juice = new FreshJuice( );\n    juice.size\n        = FreshJuice.FreshJuiceSize.MEDIUM;\n    System.out.println(juice.size);\n  }\n}</pre>It prints <code>MEDIUM</code>. (The book writes Class with a capital C, which does not compile, and its program has no print. ‡) Enums can be declared on their own or inside a class, and can have methods, variables and constructors."
     ]
    },
    {
     "h": "Variables: local, instance and class (static)",
     "pts": [
      "A <b>variable</b> gives a <b>named storage</b> that our programs can manipulate. Its type determines the size and layout of its memory, the range of values, and the operations that can be applied. Declare all variables before they are used.<pre>int a, b, c;          // three ints\nint a = 10, b = 10;   // initialization\nbyte B = 22;\ndouble pi = 3.14159;\nchar a = 'a';</pre>Each line is a separate example (a name cannot be declared twice in one block ‡). The simple types of Java are byte, short, int, long, float, double, char and boolean. ‡",
      "<b>Local variable:</b> no default value, so it must get a value before the first use. Access modifiers cannot be used for it.<pre>public class Test\n{\n  public void pupAge( )\n  {\n    int age = 0;   // local variable\n    age = age + 7;\n    System.out.println(\"Puppy age is : \"\n        + age);\n  }\n  public static void main(String args[ ])\n  {\n    Test test = new Test( );\n    test.pupAge( );\n  }\n}</pre>Output:<pre>Puppy age is : 7</pre>If you write only <code>int age;</code> the program does not compile: <code>variable age might not have been initialized</code>.",
      "<b>Lifetime:</b> a local variable of a block is created again each time the block is entered.<pre>class LifeTime\n{\n  public static void main(String args[ ])\n  {\n    int x;\n    for (x = 0; x &lt; 3; x++)\n    {\n      int y = -1; // created each time\n      System.out.println(\"y is: \" + y);\n      y = 100;\n      System.out.println(\"y is now: \" + y);\n    }\n  }\n}</pre>It prints <code>y is: -1</code> then <code>y is now: 100</code>, <b>three times</b>: the 100 is lost when the block ends. (In the book <code>y = 100;</code> sits on the comment's line, so there it would never run. ‡)",
      "<b>Instance variable:</b> one copy in <b>each object</b>, with a default value. Inside the class use its name directly; from a static method or another class use <code>ObjectReference.VariableName</code>.<pre>public class Employee\n{\n  public String name;    // instance variable\n  private double salary; // instance variable\n  public Employee(String empName)\n  { name = empName; }\n  public void setSalary(double empSal)\n  { salary = empSal; }\n  public void printEmp( )\n  {\n    System.out.println(\"name : \" + name);\n    System.out.println(\"salary :\" + salary);\n  }\n  public static void main(String args[ ])\n  {\n    Employee empOne\n        = new Employee(\"Ransika\");\n    empOne.setSalary(1000);\n    empOne.printEmp( );\n  }\n}</pre>Output:<pre>name : Ransika\nsalary :1000.0</pre>",
      "<b>Class (static) variable:</b> <b>one copy per class</b>, regardless of how many objects are created. Called with <code>ClassName.VariableName</code>.<pre>class Counter\n{\n  int a;          // one copy per object\n  static int b;   // one copy per class\n  public static void main(String args[ ])\n  {\n    Counter c1 = new Counter( );\n    Counter c2 = new Counter( );\n    c1.a = 5;\n    Counter.b = 7;\n    System.out.println(c1.a + \" \" + c2.a);\n    System.out.println(c1.b + \" \" + c2.b);\n  }\n}</pre>Output (our example ‡):<pre>5 0\n7 7</pre>",
      "<b>Constants</b> are declared public or private, <b>static</b> and <b>final</b>, never change from their initial value, and a <code>public static final</code> name is written in <b>upper case</b>.<pre>public class Employee\n{\n  private static double salary;\n  public static final String DEPARTMENT\n      = \"Development \";\n  public static void main(String args[ ])\n  {\n    salary = 1000;\n    System.out.println(DEPARTMENT\n        + \"average salary:\" + salary);\n  }\n}</pre>Output:<pre>Development average salary:1000.0</pre>From an outside class write <code>Employee.DEPARTMENT</code>. Values can be assigned during the declaration, in the constructor, or in a special static initializer block. (The book prints 1000; Java prints 1000.0 because salary is double. ‡)",
      "<b>Slip in ch. 3 (p51):</b> it says instance variables are instantiated \"when the class is loaded\". Ch. 2 is the right one: they are created <b>when an object is created with new</b>. ‡"
     ],
     "table": [
      [
       "",
       "Local",
       "Instance",
       "Class (static)"
      ],
      [
       "Declared",
       "In methods, constructors, or blocks",
       "In a class, but outside a method, constructor or any block",
       "Like instance, with the <code>static</code> keyword"
      ],
      [
       "Created",
       "When the method, constructor or block is entered",
       "When an object is created with <code>new</code>",
       "When the program starts"
      ],
      [
       "Destroyed",
       "Once it exits the method, constructor or block",
       "When the object is destroyed",
       "When the program stops"
      ],
      [
       "Stored",
       "Stack",
       "Heap (a slot in the object)",
       "Static memory"
      ],
      [
       "Default value",
       "<b>None</b>",
       "0, false, null",
       "0, false, null"
      ],
      [
       "Access modifiers",
       "Cannot be used",
       "Can be used (private recommended)",
       "Can be used (most are public)"
      ],
      [
       "Visible",
       "Only within its method, constructor or block",
       "In all methods, constructors and blocks of the class",
       "Similar to instance variables"
      ],
      [
       "Copies",
       "One each time the block is entered",
       "One for each object",
       "One per class"
      ]
     ],
     "fig": [
      "oo-vars"
     ],
     "figAt": {
      "oo-vars": 4
     },
     "figH": {
      "oo-vars": "One per object, one per class, or one per round?"
     }
    },
    {
     "h": "Operators of Java (compact)",
     "pts": [
      "The book's groups: <b>arithmetic, relational, bitwise, logical, assignment, misc</b>. They work as in C++, so read the table once. No past exam asks them.",
      "<b>Postfix and prefix:</b> <code>a++</code> gives the old value, then adds; <code>++a</code> adds first.<pre>public class Test\n{\n  public static void main(String args[ ])\n  {\n    int a = 10, b = 20, c = 25, d = 25;\n    System.out.println(\"b % a = \" + (b % a));\n    System.out.println(\"c % a = \" + (c % a));\n    System.out.println(\"a++ = \" + (a++));\n    System.out.println(\"a-- = \" + (a--));\n    System.out.println(\"d++ = \" + (d++));\n    System.out.println(\"++d = \" + (++d));\n  }\n}</pre>Output:<pre>b % a = 0\nc % a = 5\na++ = 10\na-- = 11\nd++ = 25\n++d = 27</pre>",
      "<b>instanceof</b> is used only for object reference variables. It checks whether the object is of a particular type (class type or interface type), so it is true if the object passes the <b>IS-A</b> check.<pre>class Vehicle { }\npublic class Car extends Vehicle\n{\n  public static void main(String args[ ])\n  {\n    Vehicle ab = new Car( );\n    boolean result = ab instanceof Car;\n    System.out.println(result);\n  }\n}</pre>It prints <code>true</code> (small letters; the book prints True ‡).",
      "<b>Conditional (ternary) operator:</b> <code>variable x = (expression) ? value if true : value if false</code>. With a = 10, <code>b = (a == 1) ? 20 : 30;</code> gives 30 and <code>b = (a == 10) ? 20 : 30;</code> gives 20.",
      "<b>Precedence, highest to lowest:</b> postfix ( ) [ ] . ; unary ++ -- ! ~ ; * / % ; + - ; shift ; relational ; equality ; &amp; ; ^ ; | ; &amp;&amp; ; || ; ?: ; assignment ; comma. So <code>x = 7 + 3 * 2</code> is <b>13</b>, not 20. All go left to right except <b>unary, conditional and assignment</b>, which go right to left.",
      "<b>Book slip:</b> its table says ~60 is -60. The right value is <b>-61</b>, as its own program prints. ‡"
     ],
     "table": [
      [
       "Group",
       "Operators",
       "Example"
      ],
      [
       "Arithmetic",
       "+ - * / % ++ --",
       "A = 10, B = 20: A - B = -10, B / A = 2, B % A = 0, B++ makes B 21"
      ],
      [
       "Relational",
       "== != &gt; &lt; &gt;= &lt;=",
       "A = 10, B = 20: A == B false, A != B true, A &lt; B true, B &lt;= A false"
      ],
      [
       "Bitwise",
       "&amp; | ^ ~ &lt;&lt; &gt;&gt; &gt;&gt;&gt;",
       "a = 60, b = 13: a&amp;b = 12, a|b = 61, a^b = 49, ~a = -61, a&lt;&lt;2 = 240, a&gt;&gt;2 = 15, a&gt;&gt;&gt;2 = 15"
      ],
      [
       "Logical",
       "&amp;&amp; || !",
       "A true, B false: A &amp;&amp; B false, A || B true, !(A &amp;&amp; B) true"
      ],
      [
       "Assignment",
       "= += -= *= /= %= &lt;&lt;= &gt;&gt;= &amp;= ^= |=",
       "C += A is C = C + A. With C = 15, A = 10: C /= A gives 1, C %= A gives 5"
      ],
      [
       "Misc",
       "?: and instanceof",
       "See the points below"
      ]
     ],
     "fig": [
      "oo-incr"
     ],
     "figAt": {
      "oo-incr": 1
     },
     "figH": {
      "oo-incr": "++ before or after, and the bits"
     }
    },
    {
     "h": "Loops and decisions (compact)",
     "pts": [
      "<b>Three loops:</b> while, do...while, for. As of Java 5 there is also the <b>enhanced for</b>, mainly used for arrays: <code>for (declaration : expression)</code>. The declaration is a variable whose type is compatible with the array elements; the expression is the array, or a method call that returns an array.",
      "<b>break</b> stops the entire (innermost) loop; <b>continue</b> jumps to the next iteration. In a for loop continue jumps to the update statement; in while and do/while it jumps to the Boolean expression.<pre>public class Test\n{\n  public static void main(String args[ ])\n  {\n    int[ ] numbers = {10, 20, 30, 40, 50};\n    for (int x : numbers)\n    {\n      if (x == 30) { break; }\n      System.out.print(x + \" \");\n    }\n    System.out.println( );\n    for (int x : numbers)\n    {\n      if (x == 30) { continue; }\n      System.out.print(x + \" \");\n    }\n  }\n}</pre>Output:<pre>10 20\n10 20 40 50</pre>",
      "<b>Order of a for loop:</b> initialization (first, only once), Boolean expression, body, update, Boolean expression again, until it is false. <code>for (int x = 10; x &lt; 20; x = x+1)</code> prints 10 to 19.",
      "<b>Two types of decision making statements:</b> if statements and switch statements. An if can have zero or one <code>else</code>, after any else if; and zero to many <code>else if</code>, before the else. Once an else if succeeds, none of the remaining ones is tested. Nested if is always legal.",
      "<b>switch rules (book):</b> the variable can only be a byte, short, int, or char (Java today also accepts String and enum ‡); each case value has the same type and is a constant or a literal; statements run until a <b>break</b>; with no break the control <b>falls through</b> to the next cases; the <code>default</code> is optional and comes at the end.",
      "<b>Book example:</b><pre>public class Test\n{\n  public static void main(String args[ ])\n  {\n    char grade = args[0].charAt(0);\n    switch (grade)\n    {\n      case 'A': System.out.println(\"Excellent!\");\n                break;\n      case 'B':\n      case 'C': System.out.println(\"Well done\");\n                break;\n      case 'D': System.out.println(\"You passed\");\n      case 'F':\n        System.out.println(\"Better try again\");\n        break;\n      default:\n        System.out.println(\"Invalid grade\");\n    }\n    System.out.println(\"Your grade is \"\n        + grade);\n  }\n}</pre><code>java Test A</code> prints Excellent!; <code>C</code> prints Well done; <code>a</code> prints Invalid grade (case sensitive). With <code>D</code> there is no break, so it prints <b>You passed</b> and then <b>Better try again</b>. Each run ends with a line such as <code>Your grade is A</code>."
     ],
     "table": [
      [
       "Loop",
       "Form",
       "Note"
      ],
      [
       "while",
       "while (condition) { }",
       "Might not ever run"
      ],
      [
       "do...while",
       "do { } while (condition);",
       "Runs at least one time"
      ],
      [
       "for",
       "for (init; condition; update) { }",
       "When you know how many times"
      ],
      [
       "enhanced for",
       "for (int x : numbers) { }",
       "Mainly for arrays"
      ]
     ],
     "fig": [
      "oo-loops",
      "oo-switch"
     ],
     "figAt": {
      "oo-loops": 2,
      "oo-switch": 5
     },
     "figH": {
      "oo-loops": "Trace the loops: test, body, update",
      "oo-switch": "switch: where does it stop without break?"
     }
    },
    {
     "h": "String and StringBuffer (compact)",
     "pts": [
      "A Java <b>String</b> is a sequence of characters, and it is an <b>object</b> of type String. Once created it <b>cannot be changed</b>: strings are <b>immutable</b>. To get changeable strings use the class <b>StringBuffer</b>. Both classes are declared <b>final</b>, so they cannot have subclasses.",
      "<b>Creating:</b> <code>String str = \"abc\";</code> is equivalent to building it from a char array {'a', 'b', 'c'} with <code>new String(data)</code>; <code>new String( )</code> is an empty string; <code>new String(str)</code> copies another. The <code>+</code> joins strings, and it converts the other operand to a String.",
      "<b>Compare text with equals( )</b>, which compares the characters; <code>compareTo</code> is negative if the string comes before the argument, positive if it comes after, zero if they are equal.",
      "<b>StringBuffer:</b> constructors <code>StringBuffer( )</code>, <code>StringBuffer(int size)</code>, <code>StringBuffer(String str)</code>. The principal operations are <b>append</b> (always at the end) and <b>insert</b> (at a specified point); both are overloaded to accept data of any type. Also <code>delete(start, end)</code> (up to end - 1), <code>replace(start, end, str)</code>, <code>substring(start)</code>.<pre>StringBuffer b = new StringBuffer(\"Hello\");\nb.append(\" Java\");     // Hello Java\nb.insert(5, \"!\");      // Hello! Java\nb.delete(5, 6);        // Hello Java\nb.replace(0, 5, \"Hi\"); // Hi Java</pre>"
     ],
     "table": [
      [
       "Method",
       "What it does",
       "Example"
      ],
      [
       "length( )",
       "Length of the string",
       "\"Hello\".length( ) is 5"
      ],
      [
       "charAt(i)",
       "Character at index i; the first index is 0",
       "\"Hello\".charAt(0) is H"
      ],
      [
       "equals( )",
       "Same sequence of characters?",
       "\"Java\".equals(\"java\") is false"
      ],
      [
       "equalsIgnoreCase( )",
       "Equal, ignoring case",
       "\"Java\".equalsIgnoreCase(\"java\") is true"
      ],
      [
       "compareTo( )",
       "Lexicographic comparison",
       "\"abc\".compareTo(\"abd\") is -1"
      ],
      [
       "indexOf( )",
       "First occurrence, or -1",
       "\"Hello\".indexOf('l') is 2"
      ],
      [
       "substring(a), substring(a, b)",
       "From a to the end; from a up to b - 1",
       "\"unhappy\".substring(2) is happy; \"smiles\".substring(1, 5) is mile"
      ],
      [
       "concat( )",
       "Adds a string to the end",
       "\"Hello\".concat(\" World\") is Hello World"
      ],
      [
       "replace(old, new)",
       "Replaces all occurrences",
       "\"Hello\".replace('l', 'p') is Heppo"
      ],
      [
       "toLowerCase( ), toUpperCase( )",
       "Change the case",
       "\"Hello\".toUpperCase( ) is HELLO"
      ]
     ]
    }
   ],
   "cards": [
    [
     "What is structured programming?",
     "Programming that follows a top-down approach. It aims at improving the clarity, quality, and development time of a program by making extensive use of selection (if/then/else), repetition (while and for), block structures, and subroutines."
    ],
    [
     "What is \"spaghetti code\"?",
     "Unstructured code, such as code that uses the goto statement, that is potentially difficult to follow and maintain."
    ],
    [
     "Define object oriented programming (OOP).",
     "A programming paradigm that includes or relies on the concept of classes and objects. It structures a program into simple, reusable blueprints (classes) which are used to create individual instances of objects."
    ],
    [
     "Name three object-oriented languages from the lecture.",
     "C++, Java, and Python."
    ],
    [
     "Structured vs OOP: the focus",
     "Structured programming focuses on the process and then data. In OOP, data and information are important, they are related to each other, and it prevents data repetition."
    ],
    [
     "Structured vs OOP: the approach",
     "Structured: top-down; an instruction is completely defined and used in other places. OOP: every object inherits its behavior from its upper class."
    ],
    [
     "Why is OOP more secure and more reusable?",
     "More secure because data hiding can happen in OOP languages. More reusable and flexible because structured languages have more function dependency."
    ],
    [
     "What does a class contain?",
     "Attributes (properties) AND methods (functions). A sentence with \"only properties\" or \"only methods\" is False."
    ],
    [
     "What is an object?",
     "An instance of a class. It has states (stored in fields) and behaviors (shown via methods), and it carries both the properties and the methods of the class."
    ],
    [
     "How do you create an object of class Bird?",
     "Bird b = new Bird( );\nnew + the constructor + parentheses."
    ],
    [
     "The three steps when creating an object",
     "1. Declaration: a variable name with an object type.\n2. Instantiation: the new keyword creates the object.\n3. Initialization: new is followed by a call to a constructor, which initializes the new object."
    ],
    [
     "How do you reach the members of an object?",
     "With the dot: objectReference.variableName and objectReference.methodName( )."
    ],
    [
     "Default values of instance and class variables",
     "Numbers: 0 (0.0 for float and double). Booleans: false. Object references such as String: null."
    ],
    [
     "Which variables have no default value?",
     "Local variables. They must be given a value before the first use, or the program does not compile."
    ],
    [
     "Local, instance, class variable: where is each declared?",
     "Local: in a method, constructor or block.\nInstance: in the class, outside any method.\nClass: like instance, with the static keyword."
    ],
    [
     "How many copies has a static variable?",
     "Only one copy per class, regardless of how many objects are created from it. An instance variable has one copy in each object."
    ],
    [
     "Byte code and JVM",
     "javac compiles Java into platform independent byte code; the Java virtual machine (JVM) interprets it on whichever platform it is run. This is Write Once, Run Anywhere."
    ],
    [
     "How do you compile and run Test.java?",
     "javac Test.java\njava Test"
    ],
    [
     "Rules of Java identifiers",
     "Begin with a letter, $ or _ . Then any combination of characters. Not a keyword. Case sensitive.\nLegal: age, $salary, _value, __1_value. Illegal: 123abc, -salary."
    ],
    [
     "Source file rules: public classes and order of statements",
     "Only one public class per file, and the file has its name + .java. Order: package first, then import, then the class."
    ]
   ],
   "qa": [
    [
     "What is a class? Give an example with figures.",
     "A class stands for a family of objects that have something in common. Each class should have a name that differentiates it from all other classes. Class names are usually nouns or short phrases and begin with an uppercase letter. In UML, a class is drawn as a rectangle that contains two other important features: a list of attributes and a series of methods.\n\nExample: the class RentalCar.\n+-------------+\n| RentalCar   |  class name\n+-------------+\n| size        |\n| color       |  attributes\n| make        |\n| model       |\n+-------------+\n| rentOut( )  |\n| checkIn( )  |  methods (operations)\n| service( )  |\n+-------------+\nAn attribute describes some property that is possessed by all objects of the class: every RentalCar has a size, color, make, and model.",
     "Revision sheet"
    ],
    [
     "Define: a class and an object. Give examples in Java.",
     "Class: it stands for a family of objects that have a property or more in common. It contains attributes and methods.\nObject: it is an instance of a class.\n\nclass Vehicle\n{\n  int serial;                 // attribute\n  void show( )                // method\n  { System.out.println(serial); }\n\n  public static void main(String args[ ])\n  {\n    Vehicle v = new Vehicle( ); // object\n    v.serial = 3273;\n    v.show( );\n  }\n}\n\nThe program prints 3273. (The abstraction part of this sheet question is in Lecture 2.)",
     "Revision sheet 1"
    ],
    [
     "What is structured programming? What is its aim and what does it avoid?",
     "Structured programming follows a top-down approach. It aims at improving the clarity, quality, and development time of a computer program by making extensive use of the structured control flow constructs of selection (if/then/else) and repetition (while and for), block structures, and subroutines. It avoids unstructured code such as the goto statement, which can lead to \"spaghetti code\" that is potentially difficult to follow and maintain."
    ],
    [
     "Compare structured programming and OOP.",
     "1. Focus: structured programming focuses on the process and then data. In OOP, data and information are important; they are related to each other and data repetition is prevented.\n2. Approach: structured programming is top-down (an instruction is completely defined and used in other places). In OOP every object inherits its behavior from its upper class.\n3. Security: structured is less secured; OOP is more secure because data hiding can happen in it.\n4. Reusability and flexibility: structured is less reusable and less flexible, because it has more function dependency; OOP is more flexible and reusable."
    ],
    [
     "Write a Java class Human with the attributes name and age and a method that prints the name. Create two objects and show what is stored in each one.",
     "class Human\n{\n  String name;\n  float age;\n  void printname( )\n  { System.out.println(name); }\n\n  public static void main(String args[ ])\n  {\n    Human h1 = new Human( );\n    h1.name = \"Ahmed\";\n    h1.age = 30;\n    Human h2 = new Human( );\n    h2.name = \"Heba\";\n    h1.printname( );\n    h2.printname( );\n  }\n}\n\nOutput: Ahmed, then Heba.\nRight after new, each object holds name = null, age = 0.0. At the end h1 holds \"Ahmed\" and 30.0; h2 holds \"Heba\" and 0.0, because its age was never set."
    ],
    [
     "What are the three steps of creating an object? Apply them to Puppy p = new Puppy(\"tommy\");",
     "1. Declaration: Puppy p declares a variable with an object type.\n2. Instantiation: the keyword new creates the object.\n3. Initialization: Puppy(\"tommy\") is the call to the constructor, which initializes the new object."
    ],
    [
     "Compare local, instance and class (static) variables.",
     "Local: declared in methods, constructors, or blocks; created when the block is entered and destroyed on exit; no default value; no access modifiers; visible only there.\nInstance: declared in the class, outside any method; one copy for each object, created with new and destroyed with the object; default values 0, false, null; visible in all methods of the class.\nClass (static): declared with the static keyword outside any method; one copy per class; created when the program starts and destroyed when it stops; same default values; called as ClassName.VariableName."
    ],
    [
     "Why is Java platform independent?",
     "When Java is compiled, it is not compiled into platform specific machine code, but into platform independent byte code. This byte code is distributed and interpreted by the virtual machine (JVM) on whichever platform it is being run. So the same compiled program runs anywhere: Write Once, Run Anywhere."
    ]
   ],
   "quiz": [
    {
     "q": "An object of a class carries:",
     "o": [
      [
       "class properties",
       "Only half of it: the object also has the methods of its class, for example h1.printname( ) works beside h1.name."
      ],
      [
       "class methods",
       "Only half of it: the object also holds the attributes, for example h1.name and h1.age have their own values."
      ],
      [
       "class properties and class methods (a and b)",
       "Correct. An object is an instance of the class, so it carries both the attributes (properties) and the methods."
      ],
      [
       "None",
       "An object is made from its class, so it cannot be empty of both: it carries the properties and the methods."
      ]
     ],
     "a": 2,
     "src": "Midterm 2022/23 Form A, Midterm 2022/23 Form B · Revision sheet"
    },
    {
     "q": "To create an object of class Cars, do the following:",
     "o": [
      [
       "Cars c = Cars( );",
       "The keyword new is missing, so Java looks for a method called Cars( ) and reports: cannot find symbol."
      ],
      [
       "Cars c = new Cars;",
       "The parentheses of the constructor are missing; javac reports that ( or [ is expected."
      ],
      [
       "Cars c = new Cars ( );",
       "Correct. new + the constructor name + parentheses creates the object, and c refers to it."
      ],
      [
       "None",
       "One of the lines is complete: the one that has both new and the parentheses compiles and creates the object."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24 Form A · Revision sheet"
    },
    {
     "q": "To create an object of type Bird, do the following:",
     "o": [
      [
       "Bird b = Bird( );",
       "Without new this is a call to a method named Bird, which does not exist, so it does not compile."
      ],
      [
       "Bird b = new Bird ( );",
       "Correct. The declaration Bird b, then new, then the call to the constructor Bird ( )."
      ],
      [
       "Bird b = new Bird;",
       "new must be followed by a call to a constructor, and a call needs the parentheses ( )."
      ],
      [
       "None",
       "There is a right line among the choices: the one with new and with the parentheses."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Form B, Exam 2022/23 First Term, Midterm 2022/23 Form B, Exam 2021/22 · Revision sheet"
    },
    {
     "q": "Any class contains only shared properties of a family of objects",
     "o": [
      [
       "True",
       "The word only is the trap: a class also contains the shared methods, such as printname( ) in Human."
      ],
      [
       "False",
       "Correct. A class contains both attributes (properties) and methods (functions)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Form A, Midterm 2022/23 Form A · Revision sheet"
    },
    {
     "q": "Any class contains only shared methods of a family of objects",
     "o": [
      [
       "True",
       "The word only is wrong here too: the class also contains the shared attributes, such as name and age in Human."
      ],
      [
       "False",
       "Correct. The methods are one part; the attributes (properties) are the other part of the class."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Form C · Revision sheet"
    },
    {
     "q": "Structured programming follows a … approach.",
     "o": [
      [
       "bottom-up",
       "Bottom-up starts from small parts and builds up; the lecture says the opposite direction for structured programming."
      ],
      [
       "top-down",
       "Correct. The slide says: structured programming follows a top-down approach, from the main task to its functions."
      ],
      [
       "object-based",
       "Objects are the center of OOP, the other paradigm. Structured programming is built on functions and control structures."
      ],
      [
       "goto-based",
       "goto belongs to unstructured code. Structured programming uses selection and repetition instead of it."
      ]
     ],
     "a": 1
    },
    {
     "q": "\"Spaghetti code\" in the lecture is a result of:",
     "o": [
      [
       "using too many classes",
       "Classes organize the program into blueprints; the slide does not connect them with spaghetti code."
      ],
      [
       "using while and for loops",
       "while and for are the structured repetition constructs that make the code clearer, not tangled."
      ],
      [
       "dividing the program into subroutines",
       "Subroutines are one of the tools of structured programming, which is the cure for spaghetti code."
      ],
      [
       "using unstructured code such as goto",
       "Correct. goto makes the execution jump around, so the code is difficult to follow and maintain."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is printed?<pre>class Book {\n  String title;\n  double price;\n  int pages;\n  public static void main(String args[ ]) {\n    Book b = new Book( );\n    b.pages = 90;\n    System.out.println(b.title + \" \"\n        + b.price + \" \" + b.pages);\n  }\n}</pre>",
     "o": [
      [
       "null 0.0 90",
       "Correct. title was not set, so it is null; price is a double with the default 0.0; pages was set to 90."
      ],
      [
       "null 0 90",
       "The default of a double is printed as 0.0, with the decimal point. 0 is the default of an int."
      ],
      [
       "It does not compile, because title and price have no value",
       "That rule is for local variables. title and price are instance variables, so they get default values."
      ],
      [
       "title 0.0 90",
       "b.title prints the value stored in the variable, not its name, and that value is null."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is printed?<pre>class Car {\n  int speed;\n  public static void main(String args[ ]) {\n    Car a = new Car( );\n    Car b = new Car( );\n    a.speed = 80;\n    b.speed = a.speed + 20;\n    a.speed = 50;\n    System.out.println(a.speed + \" \"\n        + b.speed);\n  }\n}</pre>",
     "o": [
      [
       "50 70",
       "b.speed was calculated when a.speed was still 80. Changing a.speed later does not recalculate it."
      ],
      [
       "80 100",
       "The last assignment a.speed = 50 replaced the 80 before the print statement."
      ],
      [
       "50 100",
       "Correct. b.speed = 80 + 20 = 100, then a.speed becomes 50. Each object has its own speed."
      ],
      [
       "50 50",
       "a and b are two different objects made with two new calls, so changing a.speed does not change b.speed."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is printed?<pre>class Room {\n  static int count;\n  int seats;\n  public static void main(String args[ ]) {\n    Room r1 = new Room( );\n    Room r2 = new Room( );\n    r1.seats = 30;\n    Room.count = Room.count + 1;\n    Room.count = Room.count + 1;\n    System.out.println(r2.seats + \" \"\n        + r2.count);\n  }\n}</pre>",
     "o": [
      [
       "30 2",
       "seats = 30 was stored in r1 only. r2 has its own copy of seats, which still has the default 0."
      ],
      [
       "0 2",
       "Correct. seats is an instance variable, so r2.seats is still 0; count is static, one shared copy, now 2."
      ],
      [
       "0 0",
       "count is static: the class has one copy of it, and r2.count reads the same copy that was increased twice."
      ],
      [
       "0 1",
       "count was increased twice, 0 to 1 and then 1 to 2, and both changes happen in the same shared copy."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is printed?<pre>public class Test {\n  public static void main(String args[ ]) {\n    int a = 5;\n    int b = a++;\n    int c = ++a;\n    System.out.println(a + \" \" + b\n        + \" \" + c);\n  }\n}</pre>",
     "o": [
      [
       "7 6 7",
       "a++ gives the old value 5 to b, and only then adds 1. The 6 would come from ++a."
      ],
      [
       "7 5 6",
       "++a adds first: a goes from 6 to 7 and then c takes 7, not the old 6."
      ],
      [
       "6 5 6",
       "a was increased twice, once by a++ and once by ++a, so it ends at 7."
      ],
      [
       "7 5 7",
       "Correct. b takes 5 and a becomes 6; then a becomes 7 and c takes 7."
      ]
     ],
     "a": 3
    },
    {
     "q": "The Java compiler translates the source code into:",
     "o": [
      [
       "machine code of one platform",
       "That is how C and C++ compile. The book says Java is not compiled into platform specific machine code."
      ],
      [
       "byte code that the JVM interprets",
       "Correct. The byte code is platform independent, and the JVM of each platform interprets it."
      ],
      [
       "C++ code",
       "Java is a separate language; javac never produces a C++ program."
      ],
      [
       "an HTML page",
       "HTML is for web pages and is not an output of the javac command."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which kind of variable has <b>no</b> default value?",
     "o": [
      [
       "Instance variable",
       "Instance variables do have defaults: 0 for numbers, false for booleans, null for object references."
      ],
      [
       "Class (static) variable",
       "Static variables have the same defaults as instance variables: 0, false and null."
      ],
      [
       "Local variable",
       "Correct. A local variable must be given a value before its first use, or the program does not compile."
      ],
      [
       "Every variable has a default value",
       "This is true for instance and class variables only; local variables are the exception."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which name is <b>not</b> a legal Java identifier?",
     "o": [
      [
       "$total",
       "Legal: an identifier may begin with the currency character $."
      ],
      [
       "_count",
       "Legal: an identifier may begin with an underscore."
      ],
      [
       "term2",
       "Legal: digits are allowed after the first character."
      ],
      [
       "2ndTerm",
       "Correct. An identifier cannot begin with a digit, exactly like the book's illegal example 123abc."
      ]
     ],
     "a": 3
    },
    {
     "q": "Java is a case sensitive language, so <code>Total</code> and <code>total</code> are two different names.",
     "o": [
      [
       "True",
       "Correct. The book says the identifiers Hello and hello have different meanings in Java."
      ],
      [
       "False",
       "Java does distinguish upper case from lower case, so they are two separate identifiers."
      ]
     ],
     "a": 0
    },
    {
     "q": "In <code>Human h = new Human( );</code> the keyword <code>new</code> does which step?",
     "o": [
      [
       "Declaration",
       "The declaration is the part Human h: a variable name with an object type."
      ],
      [
       "Instantiation",
       "Correct. The new keyword is used to create the object, and this step is called instantiation."
      ],
      [
       "Initialization",
       "Initialization is the call to the constructor Human( ) that comes after new."
      ],
      [
       "Compilation",
       "Compilation is done by javac on the whole file before the program runs; it is not a step of creating an object."
      ]
     ],
     "a": 1
    },
    {
     "q": "Any class contains shared attributes and methods of a family of objects",
     "o": [
      [
       "True",
       "Correct. A class stands for a family of objects that have a property or more in common, and it holds attributes and methods (L1, Classes in OOP; L2, Class; printed key)."
      ],
      [
       "False",
       "The False versions of this sentence say only attributes or only methods. Here both are named, so it is complete."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 Form B, Midterm 2022/23 Form B"
    },
    {
     "q": "To create an object of class Cats, do the following:",
     "o": [
      [
       "Cats c = Cats( );",
       "The keyword new is missing, so Java looks for a method with this name and does not find it: compile error."
      ],
      [
       "Cats c = new Cats;",
       "The parentheses are missing. A constructor call always needs them, so this line does not compile."
      ],
      [
       "Cats c = new Cats ( );",
       "Correct. An object is created with the keyword new followed by the constructor and its parentheses (L1, Human h1 = new Human( ); L2, Object)."
      ],
      [
       "None",
       "One of the lines is complete and correct (new, the constructor name and the parentheses), so None is wrong."
      ]
     ],
     "a": 2,
     "src": "Midterm 2022/23 Form A"
    }
   ]
  },
  {
   "n": 2,
   "title": "Characteristics of OOP",
   "notes": [
    {
     "h": "The characteristics of OOP: the whole list",
     "pts": [
      "<b>The list of the slide, in order:</b> (1) Class, (2) Object, (3) Abstraction, (4) Encapsulation, (5) Polymorphism, (6) Inheritance, (7) Association, with two forms: (a) Composition, (b) Aggregation.",
      "The definitions in the table are the doctors' own words (the lecture and the revision sheet). Learn each one together with <b>its small Java example</b>, because the essay asks for both.",
      "The book calls four of them the <b>fundamental OOP concepts</b>: encapsulation, inheritance, polymorphism, and abstraction."
     ],
     "table": [
      [
       "Characteristic",
       "Definition",
       "Small example"
      ],
      [
       "Class",
       "Stands for a family of objects that have a property or more in common",
       "class Vehicles { ... }"
      ],
      [
       "Object",
       "An instance of a class",
       "Vehicle v = new Vehicle( );"
      ],
      [
       "Abstraction",
       "Filtering out the extraneous properties of objects",
       "String name; double age;"
      ],
      [
       "Encapsulation",
       "No direct access is granted to the data; instead, it is hidden",
       "private int x; protected double y;"
      ],
      [
       "Polymorphism",
       "The ability of two different objects to respond to the same request message in their own unique way",
       "Method overloading"
      ],
      [
       "Inheritance",
       "General characteristics of a class can be inherited by children classes and also be added to",
       "class Motorcycle extends Vehicle"
      ],
      [
       "Association",
       "Relation between two separate classes which establishes through their objects",
       "Forms: composition and aggregation"
      ]
     ]
    },
    {
     "h": "1 and 2. Class and object",
     "pts": [
      "<b>Class:</b> a class stands for a <b>family of objects that have a property or more in common</b>.<pre>class Vehicles\n{\n  int num_of_tyres, serial, horse_power;\n  double acceleration;\n  String brand, model;\n  double calc_acceleration(double d)\n  { return d * 100; }\n}</pre>Attributes first (num_of_tyres, serial, horse_power, acceleration, brand, model), then the method calc_acceleration.",
      "<b>Object:</b> it is an <b>instance of a class</b>. Slide example: <code>Vehicle v = new Vehicle( );</code><pre>class Vehicle\n{\n  int serial;\n  public static void main(String args[ ])\n  {\n    Vehicle v = new Vehicle( );\n    v.serial = 3273;\n    System.out.println(v.serial);\n  }\n}</pre>It prints <code>3273</code>.",
      "<b>Slide detail:</b> the slide declares <code>class Vehicles</code> but then writes <code>Vehicle</code>. The two names must be the same in a real program, because Java would not find the class. ‡"
     ]
    },
    {
     "h": "3. Abstraction",
     "pts": [
      "<b>Abstraction: filtering out the extraneous properties of objects.</b> Keep only the properties that the program needs, and leave out the rest. (One copy of the slide lost the word <b>extraneous</b>; the other copy and the revision sheet have it.)",
      "<b>Slide example:</b> <code>String name; double age;</code>",
      "<b>Fuller example.</b> A student has a name, a height, an eye color, a favorite food... A college program needs only these: ‡<pre>class Student\n{\n  String name;\n  int id, level;\n  double GPA;\n}</pre>",
      "<b>What is NOT abstraction (repeated MCQ):</b> <code>String name;</code>, <code>double salary;</code> and <code>int id;</code> are examples of abstraction because they <b>declare</b> chosen properties. <code>student1.GPA=3;</code> is not: it <b>gives a value</b> to an attribute through an object.",
      "<b>The book's meaning (p90):</b> abstraction refers to the ability to make a class <b>abstract</b>; an abstract class is one that cannot be instantiated. For \"define abstraction\" in the exam use the lecture's sentence above."
     ],
     "fig": [
      "oo-filter"
     ],
     "figAt": {
      "oo-filter": 2
     },
     "figH": {
      "oo-filter": "Filter a student for a college program"
     }
    },
    {
     "h": "4. Encapsulation (the lecture)",
     "pts": [
      "<b>Encapsulation: no direct access is granted to the data; instead, it is hidden.</b> If you want to gain access to the data, you have to interact with the object responsible for the data.",
      "<b>Example 1, through the object:</b><pre>Vehicle v = new Vehicle( );\nv.serial = 3273;</pre>You cannot write <code>serial = 3273;</code> alone from outside: you go through the object v.",
      "<b>Example 2, using access modifiers</b> to grant certain privileges on member attributes and methods: <code>private int x; protected double y;</code>",
      "<b>Both ideas in one program:</b><pre>class Vehicle\n{\n  private int x;\n  protected double y;\n  public void setX(int n) { x = n; }\n  public int getX( ) { return x; }\n}\nclass Test\n{\n  public static void main(String args[ ])\n  {\n    Vehicle v = new Vehicle( );\n    v.setX(5);       // allowed\n    // v.x = 5;      // error: x is private\n    System.out.println(v.getX( ));\n  }\n}</pre>It prints <code>5</code>. If you remove the two slashes before <code>v.x = 5;</code>, javac says: x has private access in Vehicle.",
      "<b>Key word for the exam: data protection.</b> \"Encapsulation makes sure that data is protected\" and \"Encapsulation means data protection\" are <b>True</b>. \"Encapsulation does <b>not</b> guarantee to protect data of the class\" is <b>False</b>."
     ]
    },
    {
     "h": "Encapsulation in the book: private fields with getters and setters",
     "pts": [
      "<b>Book definition (p99):</b> the technique of making the <b>fields in a class private</b> and providing access to the fields <b>via public methods</b>. If a field is private it cannot be accessed by anyone outside the class, so encapsulation is also referred to as <b>data hiding</b>.",
      "It is a <b>protective barrier</b> that prevents the code and data being randomly accessed by other code defined outside the class.",
      "<b>The class:</b><pre>public class EncapTest\n{\n  private String name;\n  private String idNum;\n  private int age;\n  public int getAge( ) { return age; }\n  public String getName( ) { return name; }\n  public String getIdNum( ) { return idNum; }\n  public void setAge(int newAge)\n  { age = newAge; }\n  public void setName(String newName)\n  { name = newName; }\n  public void setIdNum(String newId)\n  { idNum = newId; }\n}</pre><b>get</b> methods return a field; <b>set</b> methods change it. They are referred to as <b>getters and setters</b>.",
      "<b>Using it from another class:</b><pre>public class RunEncap\n{\n  public static void main(String args[ ])\n  {\n    EncapTest encap = new EncapTest( );\n    encap.setName(\"James\");\n    encap.setAge(20);\n    encap.setIdNum(\"12343ms\");\n    System.out.print(\"Name : \"\n        + encap.getName( )\n        + \" Age : \" + encap.getAge( ));\n  }\n}</pre>Output:<pre>Name : James Age : 20</pre>(The book prints it without the spaces. ‡)",
      "<b>Benefits of encapsulation:</b><br>(1) The fields of a class can be made <b>read-only or write-only</b>.<br>(2) A class can have <b>total control</b> over what is stored in its fields.<br>(3) The users of a class do not know <b>how the class stores its data</b>.<br>(4) A class can <b>change the data type</b> of a field and users of the class do not need to change any of their code.",
      "<b>Main benefit in the book:</b> the ability to modify our implemented code without breaking the code of others who use it. So encapsulation gives <b>maintainability, flexibility and extensibility</b>."
     ],
     "fig": [
      "oo-control"
     ],
     "figAt": {
      "oo-control": 4
     },
     "figH": {
      "oo-control": "A public field against a private one"
     }
    },
    {
     "h": "5. Polymorphism (the lecture)",
     "pts": [
      "<b>Polymorphism: it is the ability of two different objects to respond to the same request message in their own unique way.</b> Example: <b>method overloading</b>.",
      "<b>The program of the slide:</b><pre>class Vehicles\n{\n  int num_of_tyres, serial, horse_power;\n  double acceleration;\n  double calc_acceleration(double d)\n  { return d * 100; }\n  double calc_acceleration(double d,\n                           double seconds)\n  { return d * seconds * 100; }\n\n  public static void main(String args[ ])\n  {\n    Vehicles truck = new Vehicles( );\n    Vehicles car = new Vehicles( );\n    truck.acceleration\n        = truck.calc_acceleration(120);\n    car.acceleration\n        = car.calc_acceleration(120, 30);\n    System.out.println(truck.acceleration);\n    System.out.println(car.acceleration);\n  }\n}</pre>Output:<pre>12000.0\n360000.0</pre>(The two print lines are ours. ‡)",
      "<b>Work:</b> truck: <code>120 * 100 = 12000.0</code>. car: <code>120 * 30 * 100 = 360000.0</code>. Java chooses the version by the <b>number and types of the values</b> between the parentheses.",
      "<b>Slide error:</b> the second method is printed as <code>{return d*s*100;}</code> while the parameter is named <code>seconds</code>. It must be <code>d * seconds * 100</code> (or name the parameter s), or it does not compile. ‡",
      "<b>Exam sentences:</b> \"Method overloading is an example of polymorphism\" is <b>True</b>. \"Method overloading is an example of inheritance\" is <b>False</b>: it happens inside one class and needs no parent."
     ],
     "fig": [
      "oo-overload"
     ],
     "figAt": {
      "oo-overload": 2
     },
     "figH": {
      "oo-overload": "One name, two versions: which one runs?"
     }
    },
    {
     "h": "Polymorphism in the book: a parent reference to a child object",
     "pts": [
      "<b>Book definition (p86):</b> polymorphism is the ability of an object to <b>take on many forms</b>. The most common use occurs when a <b>parent class reference is used to refer to a child class object</b>.",
      "Any object that can pass <b>more than one IS-A test</b> is polymorphic. In Java all objects are polymorphic, since any object passes the IS-A test for its own type and for the class Object.<pre>interface Vegetarian { }\nclass Animal { }\npublic class Deer extends Animal\n                  implements Vegetarian\n{\n  public static void main(String args[ ])\n  {\n    Deer d = new Deer( );\n    Animal a = d;\n    Vegetarian v = d;\n    Object o = d;\n    System.out.println(a == d);\n    System.out.println(o instanceof Animal);\n  }\n}</pre>It prints <code>true</code> and <code>true</code>. A Deer IS-A Animal, IS-A Vegetarian, IS-A Deer and IS-A Object. All of d, a, v, o refer to the <b>same Deer object</b>.",
      "<b>Reference variables:</b> the only way to access an object is through a reference variable. It has <b>one type that cannot be changed</b>, it can be reassigned to other objects if it is not final, and its type determines the methods that it can invoke.",
      "<b>Virtual methods (p87 to 90, shortened from the book's program):</b><pre>class Employee\n{\n  String name;\n  Employee(String n) { name = n; }\n  void mailCheck( )\n  { System.out.println(\"Employee \" + name); }\n}\nclass Salary extends Employee\n{\n  double salary;\n  Salary(String n, double s)\n  { super(n); salary = s; }\n  void mailCheck( )\n  { System.out.println(\"Salary \" + name\n        + \" \" + salary); }\n}\npublic class VirtualDemo\n{\n  public static void main(String args[ ])\n  {\n    Salary s = new Salary(\"Mohd\", 3600.00);\n    Employee e = new Salary(\"John\", 2400.00);\n    s.mailCheck( );\n    e.mailCheck( );\n  }\n}</pre>Output:<pre>Salary Mohd 3600.0\nSalary John 2400.0</pre>e is an Employee reference, but the object is a Salary, so <b>the child's version runs</b>.",
      "At <b>compile time</b> the compiler checks that mailCheck( ) exists in Employee; at <b>run time</b> the JVM invokes the version in Salary. This is <b>virtual method invocation</b>. It uses overriding, which Lecture 4 explains."
     ],
     "fig": [
      "oo-virtual"
     ],
     "figAt": {
      "oo-virtual": 4
     },
     "figH": {
      "oo-virtual": "Change the reference and the object"
     }
    },
    {
     "h": "6. Inheritance",
     "pts": [
      "<b>Inheritance:</b> most objects are classified according to <b>hierarchies</b>. General characteristics of a class can be <b>inherited by children classes and also be added to</b>.",
      "<b>The slide's example, corrected so that it runs:</b><pre>class Vehicle\n{\n  int num_of_tyres, serial, horse_power;\n  String brand, model;\n  double acceleration;\n  double calc_acceleration(double d)\n  { return d * 100; }\n}\nclass Motorcycle extends Vehicle\n{\n  String license;           // added\n  Motorcycle( ) { num_of_tyres = 2; }\n}\nclass Test\n{\n  public static void main(String args[ ])\n  {\n    Motorcycle m = new Motorcycle( );\n    m.brand = \"Honda\";      // inherited\n    m.license = \"A123\";     // its own\n    System.out.println(m.brand + \" \"\n        + m.num_of_tyres + \" \" + m.license);\n    System.out.println(\n        m.calc_acceleration(5));\n  }\n}</pre>Output:<pre>Honda 2 A123\n500.0</pre>",
      "<b>Slide errors:</b> (1) the parent is written <code>class Vehicles</code> but the child extends <code>Vehicle</code>: use one name. (2) <code>num_of_tyres=2;</code> alone in the class body does not compile: an assignment must be inside a constructor or a method. ‡",
      "<b>In the book (p73):</b> the process where one object <b>acquires the properties of another</b>. It represents the <b>IS-A</b> (parent-child) relationship. The inherited class is the <b>superclass</b>, the new class is the <b>subclass</b>: <code>class Subclass extends Superclass { }</code>. Why use it: for <b>method overriding</b> (so runtime polymorphism can be achieved) and for <b>code reusability</b>.",
      "<b>Book example:</b><pre>class Employee\n{\n  float salary = 40000;\n}\nclass Programmer extends Employee\n{\n  int bonus = 10000;\n  public static void main(String args[ ])\n  {\n    Programmer p = new Programmer( );\n    System.out.println(\"Programmer salary is:\"\n        + p.salary);\n    System.out.println(\"Bonus of Programmer is:\"\n        + p.bonus);\n  }\n}</pre>Output:<pre>Programmer salary is:40000.0\nBonus of Programmer is:10000</pre>The Programmer object uses its own field and the field of Employee.",
      "<b>IS-A with four classes:</b> Mammal extends Animal, Reptile extends Animal, Dog extends Mammal. Mammal IS-A Animal, Reptile IS-A Animal, Dog IS-A Mammal, hence Dog IS-A Animal as well. <code>instanceof</code> gives true for each one. Subclasses inherit the properties of the superclass <b>except the private ones</b>.",
      "Java supports only <b>single inheritance</b> with classes: a class cannot extend more than one class, but it can implement one or more interfaces. Lecture 4 has the types and the rules."
     ],
     "fig": [
      "oo-child",
      "oo-isatree"
     ],
     "figAt": {
      "oo-child": 1,
      "oo-isatree": 5
     },
     "figH": {
      "oo-child": "What is inside a Motorcycle object?",
      "oo-isatree": "The IS-A tree: climb from the object"
     }
    },
    {
     "h": "7. Association",
     "pts": [
      "<b>Association is the relation between two separate classes which establishes through their objects.</b> In OOP, an object communicates with another object to use the functionality and services provided by that object.",
      "<b>Composition and aggregation are the two forms of association.</b> (Sheet MCQ: \"There are two types of association\": aggregation and composition.)",
      "<b>Figure of the slide:</b> three ellipses inside each other. The outer one is <b>Association</b>, inside it is <b>Aggregation</b>, and the inner one is <b>Composition</b>. The tie becomes stronger as you go inside.",
      "<b>Exam code:</b> <code>student.grade = doctor.setGrade( );</code> is an example of association: an object of one class uses a service of an object of another class.<pre>class Doctor\n{\n  int setGrade( ) { return 95; }\n}\nclass Student\n{\n  int grade;\n}\nclass Test\n{\n  public static void main(String args[ ])\n  {\n    Doctor doctor = new Doctor( );\n    Student student = new Student( );\n    student.grade = doctor.setGrade( );\n    System.out.println(student.grade);\n  }\n}</pre>It prints <code>95</code>. (The program around the line is ours. ‡)",
      "<b>Do not mix them:</b> objects of <b>different classes communicate</b> = association. Different objects <b>respond to the same request</b>, each in its own way = polymorphism."
     ]
    },
    {
     "h": "7-a. Composition: the strong association",
     "pts": [
      "<b>Composition is the strong type of association.</b> An association is said to be composition if an object <b>owns</b> another object and the other object <b>cannot exist without the owner object</b>.",
      "<b>Example in words:</b> a Human having a heart. The Human object contains the heart, and the heart cannot exist without the Human.",
      "<b>Example in code (Car and Engine):</b><pre>class Engine\n{\n  private String type;\n}\npublic class Car\n{\n  Engine engine;\n  public Car( )\n  {\n    engine = new Engine( );\n  }\n}</pre>The <b>constructor of Car creates the Engine</b> with new, so every Car makes and owns its own engine.",
      "<b>Same idea in other words, used in the exams:</b> strong association; strong <b>dependency</b> among different objects; a \"part-of\" relation. \"Strong association is a dependency relationship among objects of different classes\" is <b>True</b>."
     ]
    },
    {
     "h": "7-b. Aggregation: the weak association",
     "pts": [
      "<b>Aggregation is a weak association.</b> An association is said to be aggregation if <b>both objects can exist independently</b>. The revision sheet adds: it is when an object consists of a composite of other objects that work together.",
      "<b>Example:</b> a Team object and a Player object. The team contains multiple players, but a player can exist without a team.<pre>import java.util.*;\npublic class Team {\n  //players can be 0 or more\n  private List players;\n  public Team ( ) {\n    players = new ArrayList( );\n  }\n}\n//Player Object\nclass Player { }</pre>The slide does not show the import line; without it List and ArrayList are not found. ‡",
      "<b>A complete program that proves it</b> (ours ‡):<pre>import java.util.*;\nclass Player\n{\n  String name;\n}\npublic class Team\n{\n  //players can be 0 or more\n  private List&lt;Player&gt; players;\n  public Team( )\n  {\n    players = new ArrayList&lt;Player&gt;( );\n  }\n  void add(Player p) { players.add(p); }\n\n  public static void main(String args[ ])\n  {\n    Player p = new Player( );\n    p.name = \"MSalah\";\n    Team t = new Team( );\n    t.add(p);\n    t = null;       // no team any more\n    System.out.println(p.name);\n  }\n}</pre>It prints <code>MSalah</code>: the team is gone but the player is still there.",
      "<b>HAS-A in the book (p76 to 80):</b> if a class has an <b>entity reference</b>, it is known as aggregation, and it represents the <b>HAS-A</b> relationship: Van HAS-A Speed, Employee HAS-A Address. Why use it: for <b>code reusability</b>.",
      "<b>Book example 1, Employee and Address:</b><pre>class Address\n{\n  String city, state, country;\n  public Address(String city, String state,\n                 String country)\n  {\n    this.city = city;\n    this.state = state;\n    this.country = country;\n  }\n}\npublic class Emp\n{\n  int id;\n  String name;\n  Address address;     // Emp HAS-A Address\n  public Emp(int id, String name,\n             Address address)\n  {\n    this.id = id;\n    this.name = name;\n    this.address = address;\n  }\n  void display( )\n  {\n    System.out.println(id + \" \" + name);\n    System.out.println(address.city + \" \"\n        + address.state + \" \"\n        + address.country);\n  }\n  public static void main(String[ ] args)\n  {\n    Address address1\n        = new Address(\"gzb\", \"UP\", \"india\");\n    Address address2\n        = new Address(\"gno\", \"UP\", \"india\");\n    Emp e = new Emp(111, \"varun\", address1);\n    Emp e2 = new Emp(112, \"arun\", address2);\n    e.display( );\n    e2.display( );\n  }\n}</pre>Output:<pre>111 varun\ngzb UP india\n112 arun\ngno UP india</pre>",
      "<b>Book example 2, Circle and Operation:</b><pre>class Operation\n{\n  int square(int n) { return n * n; }\n}\nclass Circle\n{\n  Operation op;        // aggregation\n  double pi = 3.14;\n  double area(int radius)\n  {\n    op = new Operation( );\n    int rsquare = op.square(radius);\n    return pi * rsquare;\n  }\n  public static void main(String args[ ])\n  {\n    Circle c = new Circle( );\n    double result = c.area(5);\n    System.out.println(result);\n  }\n}</pre>It prints <code>78.5</code>, because <code>3.14 * 25 = 78.5</code>. Circle does not know how to square: it delegates the call to the Operation object (code reusability)."
     ]
    },
    {
     "h": "Aggregation vs. composition",
     "pts": [
      "<b>Dependency is the test:</b> delete the parent in your mind. Delete the Bank: the Employee still exists, so it is <b>aggregation</b>. Delete the Human: the heart does not exist separately, so it is <b>composition</b>.",
      "<b>Pairs in the exams:</b> class <b>Cars</b> and class <b>Engine</b>: composition. class <b>Doctors</b> and class <b>Student</b>: aggregation (each exists without the other). Learn them as they are.",
      "<b>True or False trap:</b> \"<b>Strong</b> association is a dependency relationship\" is True, \"<b>Weak</b> association is a dependency relationship\" is <b>False</b>."
     ],
     "table": [
      [
       "Point",
       "Aggregation",
       "Composition"
      ],
      [
       "Dependency",
       "The child can exist independently of the parent",
       "The child cannot exist independent of the parent"
      ],
      [
       "Type of relationship",
       "\"has-a\"",
       "\"part-of\""
      ],
      [
       "Type of association",
       "Weak",
       "Strong"
      ],
      [
       "Examples",
       "Bank and Employee, Team and Player, Employee and Address, Doctors and Student",
       "Human and heart, Car and Engine"
      ],
      [
       "In the lecture's code",
       "Team holds a list of players; the players are not created with the team",
       "The Car constructor writes engine = new Engine( );"
      ]
     ],
     "fig": [
      "oo-houses"
     ],
     "figAt": {
      "oo-houses": 0
     },
     "figH": {
      "oo-houses": "Delete the owner: who survives?"
     }
    },
    {
     "h": "The class Object (book p101)",
     "pts": [
      "There is one special class, <b>Object</b>, defined by Java. <b>All other classes are subclasses of Object</b>, so a reference variable of type Object can refer to an object of any other class, and also to any array.",
      "The methods <b>getClass( ), notify( ), notifyAll( ) and wait( )</b> are declared as <b>final</b>. You may override the others.",
      "<b>equals( )</b> compares two objects: the book says it compares the contents and returns true if they are equivalent. In a class that does not override it, it is true only for the <b>same object</b>; String overrides it to compare the characters. ‡"
     ],
     "table": [
      [
       "Method",
       "Purpose"
      ],
      [
       "Object clone( )",
       "Creates a new object that is the same as the object being cloned"
      ],
      [
       "boolean equals(Object object)",
       "Determines whether one object is equal to another"
      ],
      [
       "void finalize( )",
       "Called before an unused object is recycled (deprecated in new Java ‡)"
      ],
      [
       "Class getClass( )",
       "Obtains the class of an object at run time"
      ],
      [
       "int hashCode( )",
       "Returns the hash code associated with the invoking object"
      ],
      [
       "void notify( )",
       "Resumes execution of a thread waiting on the invoking object"
      ],
      [
       "void notifyAll( )",
       "Resumes execution of all threads waiting on the invoking object"
      ],
      [
       "String toString( )",
       "Returns a string that describes the object"
      ],
      [
       "void wait( ), also with (long milliseconds) and (long milliseconds, int nanoseconds)",
       "Waits on another thread of execution"
      ]
     ]
    },
    {
     "h": "How to recognise the characteristic in a question",
     "pts": [
      "Look for the <b>key word</b>. The table has the wording of the doctors' questions on the left and the answer on the right.",
      "<b>For the essay \"define X and Y with Java examples\" (6 to 7 marks):</b> write the definition in the lecture's words, then a short class with a main that uses it, then one line saying where the characteristic is in your code."
     ],
     "table": [
      [
       "The question says",
       "Answer"
      ],
      [
       "Code reusability; the keyword extends",
       "Inheritance"
      ],
      [
       "Data protection; data is protected; hidden data; private",
       "Encapsulation"
      ],
      [
       "Method overloading; respond to the same request, each in its own way",
       "Polymorphism"
      ],
      [
       "String name; double salary; int id;",
       "Abstraction"
      ],
      [
       "Objects of different classes communicate; student.grade = doctor.setGrade( );",
       "Association"
      ],
      [
       "Strong dependency; strong association; Cars and Engine",
       "Composition"
      ],
      [
       "Weak association; weak dependency; Doctors and Student",
       "Aggregation"
      ],
      [
       "An instance of a class",
       "Object"
      ]
     ],
     "fig": [
      "oo-which"
     ],
     "figAt": {
      "oo-which": 0
     },
     "figH": {
      "oo-which": "Which characteristic is this? 14 clues"
     }
    }
   ],
   "cards": [
    [
     "List the characteristics of OOP in order.",
     "Class, object, abstraction, encapsulation, polymorphism, inheritance, association (composition and aggregation)."
    ],
    [
     "Define: class",
     "A class stands for a family of objects that have a property or more in common."
    ],
    [
     "Define: object",
     "It is an instance of a class. Example: Vehicle v = new Vehicle( );"
    ],
    [
     "Define: abstraction",
     "Filtering out the extraneous properties of objects. Example: String name; double age;"
    ],
    [
     "Define: encapsulation",
     "No direct access is granted to the data; instead, it is hidden. If you want to gain access to the data, you have to interact with the object responsible for the data."
    ],
    [
     "Define: polymorphism",
     "It is the ability of two different objects to respond to the same request message in their own unique way. Example: method overloading."
    ],
    [
     "Define: inheritance",
     "Most objects are classified according to hierarchies. General characteristics of a class can be inherited by children classes and also be added to. Keyword: extends."
    ],
    [
     "Define: association",
     "The relation between two separate classes which establishes through their objects: an object communicates with another object to use the functionality and services provided by it."
    ],
    [
     "Define: composition",
     "The strong type of association: an object owns another object, and the other object cannot exist without the owner object. Examples: Human and heart, Car and Engine."
    ],
    [
     "Define: aggregation",
     "A weak association: both objects can exist independently. Examples: Team and Player, Bank and Employee."
    ],
    [
     "Aggregation vs composition in three points",
     "Dependency: independent child / dependent child.\nRelationship: has-a / part-of.\nAssociation: weak / strong."
    ],
    [
     "How do you see composition in the Car code?",
     "The Car constructor itself creates the part: engine = new Engine( ); so each Car owns its own Engine."
    ],
    [
     "Is student1.GPA=3; an example of abstraction?",
     "No. It gives a value to an attribute through an object. Abstraction examples are declarations: String name; double salary; int id;"
    ],
    [
     "What is data hiding in the book, and how is it done?",
     "It is another name for encapsulation: make the fields private and provide access to them via public methods (getters and setters)."
    ],
    [
     "Four benefits of encapsulation",
     "1. Fields can be read-only or write-only.\n2. The class has total control over what is stored in its fields.\n3. Users do not know how the class stores its data.\n4. The data type of a field can change and users need not change their code."
    ],
    [
     "Book definition of polymorphism",
     "The ability of an object to take on many forms. The most common use: a parent class reference is used to refer to a child class object, as in Animal a = new Deer( );"
    ],
    [
     "IS-A and HAS-A",
     "IS-A is inheritance (extends): Dog IS-A Animal. HAS-A is aggregation (an entity reference inside the class): Employee HAS-A Address."
    ],
    [
     "What is special about the class Object?",
     "It is the superclass of all other classes. A reference of type Object can refer to an object of any class and to any array."
    ]
   ],
   "qa": [
    [
     "What are the characteristics of object oriented programming? Give Java code examples.",
     "Class: a class stands for a family of objects that have a property or more in common.\nclass Vehicle { int serial; double speed; }\n\nObject: it is an instance of a class.\nVehicle v = new Vehicle( );\n\nAbstraction: filtering out the extraneous properties of objects.\nString name; double age;\n\nEncapsulation: no direct access is granted to the data; instead, it is hidden. If you want to gain access to the data, you have to interact with the object responsible for the data.\nprivate int x; protected double y;\n\nPolymorphism: it is the ability of two different objects to respond to the same request message in their own unique way. Example: method overloading.\ndouble calc_acceleration(double d) { return d*100; }\ndouble calc_acceleration(double d, double s) { return d*s*100; }\n\nInheritance: most objects are classified according to hierarchies. General characteristics of a class can be inherited by children classes and also be added to.\nclass Motorcycle extends Vehicle { String license; }\n\nAssociation: relation between two separate classes which establishes through their objects. An object communicates with another object to use the functionality and services provided by that object. Its two forms are composition and aggregation.\n\nComposition: the strong type of association. An object owns another object and the other object cannot exist without the owner object (Human and heart, Car and Engine).\n\nAggregation: a weak association. Both objects can exist independently (Team and Player).",
     "Revision sheet"
    ],
    [
     "What is association in object oriented programming? State types of association, differentiate between them and give code examples.",
     "Association is the relation between two separate classes which establishes through their objects. An object communicates with another object to use the functionality and services provided by that object. Composition and aggregation are the two forms of association.\n\nComposition: the strong type. An object owns another object, and the other object cannot exist without the owner object, like a Human and the heart. It is a part-of relation.\n\nclass Engine\n{\n  private String type;\n}\npublic class Car\n{\n  Engine engine;\n  public Car( )\n  {\n    engine = new Engine( );\n  }\n}\n\nAggregation: the weak type. Both objects can exist independently, like a Team and a Player: a player can exist without a team. It is a has-a relation.\n\nimport java.util.*;\nclass Player\n{\n  String name;\n}\npublic class Team\n{\n  //players can be 0 or more\n  private List<Player> players;\n  public Team( )\n  {\n    players = new ArrayList<Player>( );\n  }\n  void add(Player p) { players.add(p); }\n\n  public static void main(String args[ ])\n  {\n    Player p = new Player( );\n    p.name = \"MSalah\";\n    Team t = new Team( );\n    t.add(p);\n    t = null;       // no team any more\n    System.out.println(p.name);\n  }\n}\n\nIn the first code the Engine is created inside the Car constructor, so it depends on the Car. In the second code the player is created outside and is still there after the team is gone: the program prints MSalah.",
     "Revision sheet"
    ],
    [
     "Define abstraction. Give examples in Java.",
     "Abstraction is filtering out the extraneous properties of objects. The class keeps only the properties that the program needs.\n\nclass Student\n{\n  String name;\n  int id, level;\n  double GPA;\n}\n\nA student has many other properties, such as height, but a college program does not need them, so they are filtered out.",
     "Revision sheet 1"
    ],
    [
     "Define: inheritance, polymorphism, and encapsulation. Give examples in Java.",
     "Inheritance: general characteristics of a class can be inherited by children classes and also be added to.\nclass Vehicle { String brand; }\nclass Motorcycle extends Vehicle { String license; }\n\nPolymorphism: the ability of two different objects to respond to the same request message in their own unique way. Example: method overloading.\n\nclass Vehicles\n{\n  int num_of_tyres, serial, horse_power;\n  double acceleration;\n  double calc_acceleration(double d)\n  { return d * 100; }\n  double calc_acceleration(double d,\n                           double seconds)\n  { return d * seconds * 100; }\n\n  public static void main(String args[ ])\n  {\n    Vehicles truck = new Vehicles( );\n    Vehicles car = new Vehicles( );\n    truck.acceleration\n        = truck.calc_acceleration(120);\n    car.acceleration\n        = car.calc_acceleration(120, 30);\n    System.out.println(truck.acceleration);\n    System.out.println(car.acceleration);\n  }\n}\n\nIt prints 12000.0 for the truck and 360000.0 for the car.\n\nEncapsulation: no direct access is granted to the data; instead, it is hidden. To gain access to the data you interact with the object responsible for it.\nclass Account\n{\n  private double balance;\n  public double getBalance( ) { return balance; }\n  public void setBalance(double b) { balance = b; }\n}",
     "Revision sheet 1"
    ],
    [
     "Compare aggregation and composition.",
     "1. Dependency: in aggregation the child can exist independently of the parent (delete the Bank and the Employee still exists). In composition the child cannot exist independent of the parent (the heart does not exist separate from the Human).\n2. Type of relationship: aggregation is \"has-a\", composition is \"part-of\".\n3. Type of association: aggregation is weak, composition is strong."
    ],
    [
     "How is encapsulation achieved in Java? What are its benefits?",
     "Make the fields of the class private and provide access to them via public methods, called getters and setters (for example private int age; with getAge( ) and setAge(int newAge)).\n\nBenefits:\n1. The fields can be made read-only or write-only.\n2. The class has total control over what is stored in its fields.\n3. The users of the class do not know how the class stores its data.\n4. The class can change the data type of a field and its users do not need to change their code."
    ],
    [
     "Explain polymorphism as the course book defines it, with an example.",
     "Polymorphism is the ability of an object to take on many forms. The most common use occurs when a parent class reference is used to refer to a child class object. Any object that passes more than one IS-A test is polymorphic.\n\ninterface Vegetarian { }\nclass Animal { }\nclass Deer extends Animal implements Vegetarian { }\n\nDeer d = new Deer( );\nAnimal a = d;\nVegetarian v = d;\nObject o = d;\n\nAll four references refer to the same Deer object, which IS-A Deer, IS-A Animal, IS-A Vegetarian and IS-A Object."
    ]
   ],
   "quiz": [
    {
     "q": "Method overloading is an example of:",
     "o": [
      [
       "Abstraction",
       "Abstraction is choosing the needed properties, such as String name; it says nothing about methods with one name."
      ],
      [
       "Polymorphism",
       "Correct. The lecture gives method overloading (two versions of calc_acceleration) as the example of polymorphism."
      ],
      [
       "Composition",
       "Composition is a strong relation between objects of two classes, while overloading happens inside one class."
      ],
      [
       "Aggregation",
       "Aggregation is a weak relation between objects, such as Team and Player. It does not describe methods."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Form A, Midterm 2022/23 Form B · Revision sheet"
    },
    {
     "q": "The following is an example of abstraction:",
     "o": [
      [
       "String name;",
       "It is one example, but the other two lines declare chosen properties as well, so this choice alone is incomplete."
      ],
      [
       "double salary;",
       "This declares a needed property, and so do the other two lines; no single line is the full answer."
      ],
      [
       "int id;",
       "It is an example, like the two other declarations, so choosing it alone leaves them out."
      ],
      [
       "All of the mentioned (the three lines)",
       "Correct. Each line declares a property that the program needs, and that is what abstraction does."
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24 Form B · Revision sheet"
    },
    {
     "q": "The relation among objects of class Cars and class Engine is:",
     "o": [
      [
       "Abstraction",
       "Abstraction is about the properties inside one class, not about a relation between two classes."
      ],
      [
       "Polymorphism",
       "Polymorphism is about answering the same message in different ways; a car and its engine are whole and part."
      ],
      [
       "Composition",
       "Correct. The Car constructor creates its Engine, so the car owns it: a strong, part-of relation."
      ],
      [
       "Aggregation",
       "Aggregation needs parts that exist independently. In the lecture's code the Engine is created and owned by the Car."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24, Midterm 2022/23 Form A, Exam 2021/22 · Revision sheet"
    },
    {
     "q": "Data protection is the target of the following OOP characteristic",
     "o": [
      [
       "inheritance",
       "The target of inheritance is code reusability: a child class takes the members of its parent."
      ],
      [
       "polymorphism",
       "Polymorphism lets different objects answer the same request in their own way; it hides nothing."
      ],
      [
       "aggregation",
       "Aggregation is a weak relation between two objects that can exist independently."
      ],
      [
       "encapsulation",
       "Correct. No direct access is granted to the data; it is hidden behind the object responsible for it."
      ]
     ],
     "a": 3,
     "src": "Revision sheet"
    },
    {
     "q": "All of the following are examples of abstraction except:",
     "o": [
      [
       "String name;",
       "This declares a chosen property of the class, exactly like the slide's own example of abstraction."
      ],
      [
       "double salary;",
       "This declares a property that an employee program needs, so it is an example of abstraction."
      ],
      [
       "int id;",
       "This declares a needed property too; the question asks for the line that is different."
      ],
      [
       "student1.GPA=3;",
       "Correct. It gives a value to an attribute through an object; it does not choose or declare a property."
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24 Form A, Exam 2022/23 First Term, Midterm 2022/23 Form B · Revision sheet"
    },
    {
     "q": "The relation among objects of class Doctors and class Student is:",
     "o": [
      [
       "Abstraction",
       "Abstraction filters the properties of one class; the question is about two classes."
      ],
      [
       "Polymorphism",
       "Polymorphism is about the same message with different answers, not about who owns whom."
      ],
      [
       "Composition",
       "Composition would mean that the student cannot exist without the doctor, which is not the case."
      ],
      [
       "Aggregation",
       "Correct. Doctors and students can each exist independently, so the association is weak."
      ]
     ],
     "a": 3,
     "src": "Midterm 2022/23 Form B · Revision sheet"
    },
    {
     "q": "The ability of different objects to the same class to respond to the same request, each in its own way is called…..",
     "o": [
      [
       "encapsulation",
       "Encapsulation hides the data; the words \"respond to the same request\" do not describe it."
      ],
      [
       "polymorphism",
       "Correct. This is the definition of polymorphism in the lecture, in almost the same words."
      ],
      [
       "aggregation",
       "Aggregation is a weak relation between objects that can exist independently."
      ],
      [
       "association",
       "Association is about objects of different classes that communicate to use each other's services."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "The ability of different objects of different classes to communicate is called…..",
     "o": [
      [
       "encapsulation",
       "Encapsulation hides the data inside its object; it is not a relation between classes."
      ],
      [
       "polymorphism",
       "Polymorphism is about responding to the same request in different ways, not about communicating between classes."
      ],
      [
       "inheritance",
       "Inheritance passes characteristics from a parent class to its children; it is a hierarchy, not communication."
      ],
      [
       "association",
       "Correct. Association is the relation between two separate classes which establishes through their objects."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25, Exam 2022/23 First Term · Revision sheet 1"
    },
    {
     "q": "Aggregation is",
     "o": [
      [
       "weak inheritance",
       "Inheritance is an IS-A relation made with extends. Aggregation is a kind of association, HAS-A."
      ],
      [
       "weak association",
       "Correct. Aggregation is a weak association: both objects can exist independently."
      ],
      [
       "strong association",
       "The strong association is composition, where one object cannot exist without its owner."
      ],
      [
       "weak abstraction",
       "Abstraction has no weak and strong types; those words belong to association."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Form B, Exam 2022/23 First Term · Revision sheet"
    },
    {
     "q": "Encapsulation makes sure that",
     "o": [
      [
       "inheritance is achieved",
       "Inheritance is achieved with the keyword extends, not by hiding data."
      ],
      [
       "data is protected",
       "Correct. The data is hidden and is reached only through the object responsible for it."
      ],
      [
       "overloading is applied",
       "Overloading is writing methods with the same name and different parameters: polymorphism."
      ],
      [
       "overriding and overloading are applied",
       "Both are about methods with the same name; neither of them hides the data of a class."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22 · Revision sheet"
    },
    {
     "q": "Strong dependency among different object is also called……………",
     "o": [
      [
       "polymorphism",
       "Polymorphism does not make an object depend on another; it is about different answers to one message."
      ],
      [
       "aggregation",
       "Aggregation is the weak one: the objects can exist independently of each other."
      ],
      [
       "composition",
       "Correct. In composition an object owns another object that cannot exist without its owner."
      ],
      [
       "abstraction",
       "Abstraction filters out extraneous properties and is not a relation between objects."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24 Form A · Revision sheet"
    },
    {
     "q": "There are two types of association",
     "o": [
      [
       "aggregation and abstraction",
       "Aggregation is right, but abstraction is a separate characteristic about choosing properties."
      ],
      [
       "aggregation and composition",
       "Correct. The slide says: composition and aggregation are the two forms of association."
      ],
      [
       "aggregation and encapsulation",
       "Encapsulation is about hiding data inside one class, so it is not a form of association."
      ],
      [
       "aggregation and inheritance",
       "Inheritance is a parent and child hierarchy and is listed as a separate characteristic from association."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Strong association is a dependency relationship among objects of different classes",
     "o": [
      [
       "True",
       "Correct. Strong association is composition: the part cannot exist without its owner, so it depends on it."
      ],
      [
       "False",
       "It would be false for weak association (aggregation). The strong one does mean dependency."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Midterm 2022/23 Form C · Revision sheet"
    },
    {
     "q": "Encapsulation does not guarantee to protect data of the class",
     "o": [
      [
       "True",
       "Read the word not: protecting the data is exactly the aim of encapsulation, so the sentence is wrong."
      ],
      [
       "False",
       "Correct. Encapsulation hides the data and gives no direct access to it, so it does protect the data."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Midterm 2022/23 Form A, Midterm 2022/23 Form B · Revision sheet"
    },
    {
     "q": "Weak association is a dependency relationship among objects of different classes",
     "o": [
      [
       "True",
       "Weak association is aggregation, and there both objects can exist independently: no dependency."
      ],
      [
       "False",
       "Correct. The dependency relationship is the strong association, composition."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term · Revision sheet"
    },
    {
     "q": "What is printed?<pre>class Shop {\n  double price(double p) {\n    return p * 2;\n  }\n  double price(double p, double q) {\n    return p * q;\n  }\n  public static void main(String args[ ]) {\n    Shop a = new Shop( );\n    Shop b = new Shop( );\n    System.out.println(a.price(10) + \" \"\n        + b.price(10, 5));\n  }\n}</pre>",
     "o": [
      [
       "20.0 50.0",
       "Correct. One value calls the first version, 10 * 2 = 20.0; two values call the second, 10 * 5 = 50.0."
      ],
      [
       "20.0 20.0",
       "b.price(10, 5) has two values, so Java chooses the version with two parameters, not the first one."
      ],
      [
       "20 50",
       "The methods return double, so the results are printed with a decimal point."
      ],
      [
       "It does not compile: two methods have the same name",
       "The same name is allowed when the parameters are different. This is method overloading."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is printed?<pre>class Account {\n  private double balance;\n  public void deposit(double m) {\n    if (m &gt; 0) { balance = balance + m; }\n  }\n  public double getBalance( ) {\n    return balance;\n  }\n}\nclass Test {\n  public static void main(String args[ ]) {\n    Account a = new Account( );\n    a.deposit(100);\n    a.deposit(-30);\n    a.deposit(50);\n    System.out.println(a.getBalance( ));\n  }\n}</pre>",
     "o": [
      [
       "120.0",
       "This subtracts the 30, but -30 fails the test m &gt; 0, so deposit ignores it."
      ],
      [
       "180.0",
       "The value is -30, not 30, and it is rejected by the condition; nothing is added for it."
      ],
      [
       "150.0",
       "Correct. 100 and 50 are accepted and -30 is refused. The setter-like method controls what is stored."
      ],
      [
       "It does not compile, because balance is private",
       "Test never touches balance directly. It uses the public methods, so there is no access problem."
      ]
     ],
     "a": 2
    },
    {
     "q": "A company has a Department object and a Worker object. The worker is created before the department, and stays in the system if the department is closed. The relation is:",
     "o": [
      [
       "composition",
       "Composition needs a part that cannot exist without its owner, but this worker stays after the department is gone."
      ],
      [
       "inheritance",
       "A worker is not a kind of department, so there is no IS-A relation between them."
      ],
      [
       "encapsulation",
       "Encapsulation hides the data of a class; the question describes a relation between two objects."
      ],
      [
       "aggregation",
       "Correct. Both objects can exist independently, like the lecture's Bank and Employee."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is printed?<pre>class Room {\n  int width = 4;\n}\nclass House {\n  Room room;\n  House( ) { room = new Room( ); }\n}\nclass Test {\n  public static void main(String args[ ]) {\n    House h1 = new House( );\n    House h2 = new House( );\n    h1.room.width = 9;\n    System.out.println(h1.room.width + \" \"\n        + h2.room.width);\n  }\n}</pre>",
     "o": [
      [
       "9 9",
       "Each House constructor makes its own Room with new, so the two houses do not share one room."
      ],
      [
       "9 4",
       "Correct. This is composition: h1 and h2 own different Room objects, and only the room of h1 was changed."
      ],
      [
       "4 4",
       "h1.room.width = 9 really changes the room of h1 before the print statement."
      ],
      [
       "4 9",
       "The order is reversed: the change was made through h1, which is printed first."
      ]
     ],
     "a": 1
    },
    {
     "q": "Method overloading is an example of inheritance",
     "o": [
      [
       "True",
       "Inheritance is shown with the keyword extends. Overloading works in a single class without any parent class."
      ],
      [
       "False",
       "Correct. Method overloading is the lecture’s example of polymorphism (L2, Polymorphism; sheet MCQ 3 and 10). It happens inside one class and needs no parent."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Weak dependency among different object is also called……………",
     "o": [
      [
       "polymorphism",
       "Polymorphism is about answering the same request in different ways, not about how strongly objects depend on each other."
      ],
      [
       "aggregation",
       "Correct. Aggregation is the weak association: both objects can exist independently, as in Team and Player (L2, Aggregation; sheet MCQ 30)."
      ],
      [
       "composition",
       "Composition is the strong type: the part cannot exist without its owner, as in Human and heart."
      ],
      [
       "abstraction",
       "Abstraction is filtering out the extraneous properties of an object. It is not a relation between objects."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Method overloading is an example of polymorphism",
     "o": [
      [
       "True",
       "Correct. The lecture gives method overloading as the example of polymorphism, with two versions of calc_acceleration (L2, Polymorphism; sheet MCQ 3)."
      ],
      [
       "False",
       "The same method name answers in different ways by its parameters, which is what polymorphism means, so it cannot be False."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Encapsulation makes sure that data is protected",
     "o": [
      [
       "True",
       "Correct. Encapsulation gives no direct access to the data, it is hidden behind its object and the access modifiers (L2, Encapsulation; printed key)."
      ],
      [
       "False",
       "Protecting the data is the target of encapsulation, so the sentence is the definition itself."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 Form A"
    },
    {
     "q": "The statement <code>student.grade = doctor.setGrade( );</code> is an example of:",
     "o": [
      [
       "inheritance",
       "Inheritance needs a parent class and the keyword extends. A doctor is not the parent class of a student."
      ],
      [
       "association",
       "Correct. An object of one class (doctor) is used to give a value to an object of another class (student). Objects of different classes communicate, and that is association (L2, Association)."
      ],
      [
       "abstraction",
       "Abstraction is choosing the attributes, for example String name; The sheet uses student1.GPA=3; as the example that is not abstraction."
      ],
      [
       "polymorphism",
       "Polymorphism is the same request answered in different ways. Here there is one call to one method."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Strong dependency among different objects is also called……………",
     "o": [
      [
       "polymorphism",
       "Polymorphism is about answering the same request in different ways, not about objects depending on each other."
      ],
      [
       "aggregation",
       "Aggregation is the weak association, where both objects can exist independently."
      ],
      [
       "composition",
       "Correct. Composition is the strong type of association: an object owns another object, which cannot exist without its owner (L2, Composition; sheet MCQ 32)."
      ],
      [
       "abstraction",
       "Abstraction is filtering out the extraneous properties of an object. It is not a relation between objects."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Encapsulation means data protection",
     "o": [
      [
       "True",
       "Correct. Encapsulation hides the data and gives no direct access to it (L2, Encapsulation; sheet MCQ 7: data protection is the target of encapsulation)."
      ],
      [
       "False",
       "Hiding data behind the object and the access modifiers is protection. This is the aim given in the lecture and in the sheet."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Which feature of OOP indicates code data protection?",
     "o": [
      [
       "Encapsulation",
       "Correct. Encapsulation grants no direct access to the data, it is hidden (L2, Encapsulation; the revision sheet MCQ 7: data protection is the target of encapsulation)."
      ],
      [
       "Inheritance",
       "Inheritance is about code reusability: a child class uses the members of its parent."
      ],
      [
       "Polymorphism",
       "Polymorphism lets objects answer the same request in different ways. It protects nothing."
      ],
      [
       "Abstraction",
       "Abstraction filters out the extraneous properties. It decides what to write in the class, not who may access it."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Form C"
    }
   ]
  },
  {
   "n": 3,
   "title": "Constructors and Method Overloading",
   "notes": [
    {
     "h": "What is a constructor?",
     "pts": [
      "<b>Definition:</b> a constructor is a <b>method (function) with the same name of the class</b>.",
      "<b>It is created automatically even when it is not written.</b> So writing one is your choice, not a must.",
      "<b>Parameters:</b> as any method can receive any number of parameters, a constructor can also receive <b>none or any number</b> of parameters.",
      "<b>The slide's example:</b> class Test has two constructors, one with no parameters and one that receives an int and prints it.<pre>class Test\n{\n  Test( )\n  { }\n  Test(int x)\n  { System.out.println(x); }\n}</pre><code>new Test( )</code> prints nothing. <code>new Test(7)</code> prints 7.",
      "<b>The course book (4.3) says the same:</b> a constructor <b>initializes an object when it is created</b>. It has the same name as its class and is syntactically similar to a method, but it has <b>no explicit return type</b>.",
      "<b>How to spot a constructor in code:</b> (1) its name is exactly the class name, same capital letters; (2) nothing stands between the access modifier and the name, not even void. <code>public Exam( ) { }</code> and <code>Exam(int i) { }</code> are constructors of class Exam."
     ]
    },
    {
     "h": "Usages of constructors, and the no return type rule",
     "pts": [
      "<b>A constructor is used for two purposes:</b> (1) <b>Create an object</b>: <code>Test t = new Test( );</code> (2) <b>Initialize attributes of objects</b>.",
      "<b>Creating an object needs three things after the =</b>: the word <b>new</b>, the <b>constructor name</b>, and the <b>parentheses</b>. <code>Test t = Test( );</code> and <code>Test t = new Test;</code> are both wrong.",
      "<b>Notice:</b> a constructor can <b>NOT</b> have a return type. If a return type is used with the constructor, it becomes an <b>ordinary method</b> (a regular method). <b>void counts as a return type.</b>",
      "<b>What that means in a program:</b> with void, <code>new Student( )</code> does not run that method. Java uses the automatic constructor, so the attributes keep their start values.<pre>class Student {\n  String name;\n  int level;\n  void Student( ) {  // a regular method\n    name = \"Emily\";\n    level = 1;\n  }\n  public static void main(String args[]) {\n    Student s = new Student( );\n    System.out.println(s.name);\n    System.out.println(s.level);\n    s.Student( );    // now it is called\n    System.out.println(s.name);\n  }\n}</pre><b>Output:</b> null, then 0, then Emily.",
      "<b>In the exam's error-finding code</b> this void line is legal Java: it compiles. It is not a compile error, but it changes the output. Say it in your answer: \"with void it is a regular method, so it is not called by new\"."
     ],
     "fig": [
      "oo-voidtrap"
     ],
     "figAt": {
      "oo-voidtrap": 3
     },
     "figH": {
      "oo-voidtrap": "One word changes everything: void before the name"
     }
    },
    {
     "h": "The Human example: what happens in memory",
     "pts": [
      "The constructor sets name to \"X\", so <b>any object created with this constructor will be with name = X</b>. The code is under these points.",
      "<b>Step 1:</b> <code>Human h1 = new Human( );</code> creates an instance (object) of type Human. The slide draws it as a circle: <b>name = \"X\", age = 0</b>. Nobody gave age a value, so it holds the default 0.",
      "<b>Step 2:</b> <code>h1.name = \"Ahmed\";</code> changes the same object: <b>name = \"Ahmed\", age = 0</b>. No new object is made and the constructor does not run again.",
      "<b>The constructor runs once for each new</b>, at the moment of creation."
     ],
     "table": [
      [
       "After the line",
       "h1.name",
       "h1.age"
      ],
      [
       "<code>Human h1 = new Human( );</code>",
       "X",
       "0"
      ],
      [
       "<code>h1.name = \"Ahmed\";</code>",
       "Ahmed",
       "0"
      ]
     ],
     "code": "class Human {\n  String name;\n  int age;\n  Human( ) { name = \"X\"; }\n\n  public static void main(String args[]) {\n    Human h1 = new Human( );\n    System.out.println(h1.name+\" \"+h1.age);\n    h1.name = \"Ahmed\";\n    System.out.println(h1.name+\" \"+h1.age);\n  }\n}",
     "fig": [
      "oo-human"
     ],
     "figAt": {
      "oo-human": 2
     },
     "figH": {
      "oo-human": "Human h1 in memory, step by step"
     }
    },
    {
     "h": "Constructor overloading",
     "pts": [
      "<b>Constructor overloading</b> = more than one constructor in the same class, with different parameters.",
      "<b>In the Human example:</b> any object created with <code>Human( )</code> gets name = X; any object created with <code>Human(String s)</code> gets <b>the name passed to this constructor</b>.",
      "<b>Java chooses by the arguments:</b> <code>new Human( )</code> matches Human( ), and <code>new Human(\"Hassan\")</code> matches Human(String s).",
      "<b>The two objects in the drawing:</b> h1 has name = \"X\", age = 0. h2 has name = \"Hassan\", age = 0. They are two separate objects.",
      "<b>Why we use it:</b> constructor overloading allows programmers to create objects of the same class with <b>different initializations</b> (sheet, True)."
     ],
     "table": [
      [
       "Creation line",
       "Constructor that runs",
       "name",
       "age"
      ],
      [
       "<code>new Human( )</code>",
       "Human( )",
       "X",
       "0"
      ],
      [
       "<code>new Human(\"Hassan\")</code>",
       "Human(String s)",
       "Hassan",
       "0"
      ]
     ],
     "code": "class Human {\n  String name;\n  int age;\n  Human( ) { name = \"X\"; }\n  Human(String s) { name = s; }\n\n  public static void main(String args[]) {\n    Human h1 = new Human( );\n    Human h2 = new Human(\"Hassan\");\n    System.out.println(h1.name);\n    System.out.println(h2.name);\n    System.out.println(h2.age);\n  }\n}",
     "fig": [
      "oo-ctorpick"
     ],
     "figAt": {
      "oo-ctorpick": 2
     },
     "figH": {
      "oo-ctorpick": "Which constructor answers this call?"
     }
    },
    {
     "h": "The default constructor",
     "pts": [
      "<b>All classes have constructors</b>, whether you define one or not, because Java <b>automatically provides a default constructor</b> (course book, p65).",
      "<b>Its purpose (sheet, Essay 1):</b> it provides the <b>default values</b> to the objects. The book says it initializes all member variables to zero; exactly: numbers 0 or 0.0, boolean false, String and other objects <b>null</b> ‡.",
      "<b>Only if there is no constructor:</b> the compiler creates it only if there is no constructor in the class. <b>Once you define your own constructor, the default constructor is no longer used.</b>",
      "<b>The famous error:</b><pre>class Car {\n  String color;\n  Car(String s) { color = s; }\n  public static void main(String args[]) {\n    Car c1 = new Car(\"red\");  // fine\n    Car c2 = new Car( );      // error\n  }\n}</pre><b>Reason:</b> Car(String s) is written, so Java does not make Car( ). <b>Correction:</b> add <code>Car( ) { }</code> or pass a String.",
      "<b>In the exams, \"default constructor\" also names the one without parameters that you write yourself</b>: \"the default constructor should set the value of department to CS\" means <code>Student( ) { department = \"CS\"; }</code>.",
      "<b>The two book examples:</b> with <code>MyClass( ) { x = 10; }</code> both objects print <b>10 10</b>. With <code>MyClass(int i) { x = i; }</code>, the objects made by <code>new MyClass(10)</code> and <code>new MyClass(20)</code> print <b>10 20</b>. A constructor with a parameter lets every object start with its own value."
     ],
     "table": [
      [
       "You wrote",
       "new Test( )",
       "new Test(5)"
      ],
      [
       "no constructor",
       "works (Java makes it)",
       "error"
      ],
      [
       "only Test(int x)",
       "error",
       "works"
      ],
      [
       "Test( ) and Test(int x)",
       "works",
       "works"
      ]
     ],
     "fig": [
      "oo-defctor"
     ],
     "figAt": {
      "oo-defctor": 2
     },
     "figH": {
      "oo-defctor": "When does Java make the default constructor?"
     }
    },
    {
     "h": "What a constructor can and cannot do (the sheet's answers)",
     "pts": [
      "<b>Does it return a value?</b> It does not return a value, but it <b>returns an object</b>: the sheet's answer is \"yes, that is the current instance (you cannot use a return type yet it returns a value)\". So the True/False line \"does not return a value, but it returns an object\" is <b>True</b>.",
      "<b>Is it inherited? No.</b> So it <b>cannot be overridden</b> by a child class. The child has another name, so its constructor has another name too.",
      "<b>Can it be final? No.</b> <code>final Test( ) { }</code> is a compile error. A static constructor is a compile error too ‡.",
      "<b>Can it be overloaded? Yes</b>: Human( ) and Human(String s) in one class.",
      "<b>Can it be private? The course answer is No</b>: the sheet marks \"Constructors can be private\" False, and its error table says \"Constructors cannot be private\". Real Java accepts a private constructor; it only stops <b>other classes</b> from calling it ‡. In the exam answer as the course does.",
      "<b>Must you write it? No. Must you call it? Yes</b>: no object without new and a constructor. Read the verb of the question: <b>create</b> the constructor (not needed) or <b>call</b> it (needed)."
     ],
     "table": [
      [
       "A constructor...",
       "Answer"
      ],
      [
       "has the name of the class",
       "yes"
      ],
      [
       "has a return type (void too)",
       "no"
      ],
      [
       "receives parameters",
       "none or any number"
      ],
      [
       "is overloaded",
       "yes"
      ],
      [
       "is overridden or inherited",
       "no"
      ],
      [
       "is final",
       "no"
      ],
      [
       "is private",
       "no (course answer) ‡"
      ]
     ]
    },
    {
     "h": "Method overloading",
     "pts": [
      "<b>Definition (4 marks in both 2023/24 midterms):</b> method overloading is defining more than one method with the following conditions: (1) methods with the <b>same name</b>; (2) methods with <b>different parameters (type, number or both)</b>; (3) methods are defined <b>within the same class</b>.",
      "<b>The slide's example uses constructors:</b> <code>Test( )</code>, <code>Test(int x)</code>, <code>Test(int x, String s)</code> in class Test. Constructor overloading is the same idea applied to the constructor.",
      "<b>A different order of types is also overloading</b>: <code>f(int a, String s)</code> and <code>f(String s, int a)</code> (the L4 table calls it \"arrangement\"). Changing only the parameter <b>names</b> is not: <code>f(int a)</code> and <code>f(int b)</code> are the same method.",
      "<b>Return type alone is not enough:</b><pre>class Shapes {\n  int area(int r) { return r * r; }\n  double area(int r) { return 3.14 * r; }\n}</pre>This is a compile error: method area(int) is already defined. The sheet's Essay 12 says overloading can be with \"different return types\"; that is true only when the <b>parameters differ too</b> ‡.",
      "<b>Overloading is an example of polymorphism</b> (sheet MCQ 3 and 10), and the book adds that it makes the program readable: one name for the same job on different data.",
      "<b>The method int mine( ) can be overloaded by</b> <code>int mine(String s)</code>: same name, other parameters. <code>int mine( )</code> repeats it and <code>int mine_over( )</code> has another name."
     ],
     "table": [
      [
       "First method",
       "Second method",
       "Overloading?"
      ],
      [
       "int f(int a)",
       "int f(double a)",
       "yes, type"
      ],
      [
       "int f(int a)",
       "int f(int a, int b)",
       "yes, number"
      ],
      [
       "int f(int a, String s)",
       "int f(String s, int a)",
       "yes, order"
      ],
      [
       "int f(int a)",
       "double f(int a)",
       "no, compile error"
      ],
      [
       "int f(int a)",
       "int f(int b)",
       "no, compile error"
      ],
      [
       "int f(int a)",
       "int g(int a, int b)",
       "no, another name"
      ]
     ],
     "fig": [
      "oo-overtest"
     ],
     "figAt": {
      "oo-overtest": 3
     },
     "figH": {
      "oo-overtest": "Overloading or not? Look at the parameter list"
     }
    },
    {
     "h": "Overloading in programs: getArea and minFunction",
     "pts": [
      "<b>Three getArea methods (sheet, Essay 7, corrected):</b> the program is under these points. Circle has one float, rectangle has two floats, triangle has two floats and a String, so the three parameter lists are all different.",
      "<b>Why the extra String in the triangle?</b> Rectangle and triangle both need two floats. Without a third parameter they would be the same method and would not compile.",
      "<b>Correction of the sheet's code ‡:</b> it writes <code>return 3.14 * radius * radius;</code> in a float method. 3.14 is a double, so this does not compile. Write <code>3.14f</code> and <code>0.5f</code>, or make the methods return double. The question also asks for the name getArea, not calc_area.",
      "<b>Characteristics achieved:</b> abstraction, class, and polymorphism (method overloading).",
      "<b>Java chooses the version by the arguments</b> (book example minFunction):<pre>class ExampleOverloading {\n  static int minFunction(int n1, int n2) {\n    if (n1 &gt; n2) return n2;\n    else return n1;\n  }\n  static double minFunction(double n1,\n                            double n2) {\n    if (n1 &gt; n2) return n2;\n    else return n1;\n  }\n  public static void main(String args[]) {\n    int r1 = minFunction(11, 6);\n    double r2 = minFunction(7.3, 9.4);\n    System.out.println(\"Minimum = \" + r1);\n    System.out.println(\"Minimum = \" + r2);\n  }\n}</pre><b>Output:</b> Minimum = 6, Minimum = 7.3. The integers use the first method and the doubles use the second.",
      "<b>If there is no exact match</b>, Java may widen int to double: with only <code>f(double x)</code>, the call <code>f(4)</code> works and x is 4.0. The opposite is an error: a double is not put into an int parameter ‡."
     ],
     "code": "class Shapes {\n  float width, height, radius, base;\n\n  float getArea(float radius)  // circle\n  { return 3.14f * radius * radius; }\n\n  float getArea(float width, float height)\n  { return width * height; }   // rectangle\n\n  float getArea(float base, float height,\n                String s)      // triangle\n  { return 0.5f * base * height; }\n\n  public static void main(String args[]) {\n    Shapes s = new Shapes( );\n    System.out.println(s.getArea(10));\n    System.out.println(s.getArea(4, 5));\n    System.out.println(s.getArea(4, 5, \"t\"));\n  }\n}"
    },
    {
     "h": "Course book: methods, header, return and void",
     "pts": [
      "<b>A Java method</b> is a collection of statements that are grouped together to perform an operation.",
      "<b>A method definition</b> = <b>method header</b> + <b>method body</b>:<pre>modifier returnType name(ParameterList)\n{ // method body }</pre>The table under these points explains each part.",
      "<b>In</b> <code>public static int funcName(int a, int b)</code>: public static = modifier; int = return type; funcName = function name; a, b = formal parameters; int a, int b = list of parameters.",
      "<b>Procedures and functions:</b> methods are also known as procedures (they do <b>not</b> return a value) or functions (they return a value).",
      "<b>Calling a method:</b> program control is transferred to the called method. It returns to the caller in two conditions: when a <b>return statement is executed</b>, or when it <b>reaches the method ending closing brace</b>.",
      "<b>void</b> creates methods which do not return a value. A call to a void method <b>must be a statement</b> that ends with a semicolon: <code>methodRankPoints(255.7);</code>. A method that returns a value can be used in an expression: <code>int result = sum(6, 9);</code>.",
      "<b>Book example methodRankPoints(double points):</b> points &gt;= 202.5 prints Rank:A1; else points &gt;= 122.4 prints Rank:A2; else Rank:A3. The call with 255.7 prints <b>Rank:A1</b>.",
      "<b>Book slip ‡:</b> page 60 describes a method max( ) that returns the maximum, but the code printed there is minFunction, which returns the <b>minimum</b> (11 and 6 give 6)."
     ],
     "table": [
      [
       "Part",
       "What it is"
      ],
      [
       "modifier",
       "defines the access type of the method; optional to use"
      ],
      [
       "returnType",
       "the method may return a value"
      ],
      [
       "nameOfMethod",
       "the method name; the signature consists of the method name and the parameter list"
      ],
      [
       "Parameter List",
       "the type, order and number of parameters; optional, a method may contain zero parameters"
      ],
      [
       "method body",
       "defines what the method does with statements"
      ]
     ]
    },
    {
     "h": "Passing parameters by value: the swap example",
     "pts": [
      "<b>Order matters:</b> arguments should be in the same order as their respective parameters in the method specification.",
      "<b>Passing by value</b> means the argument <b>value is passed (copied)</b> to the parameter. The values of the arguments <b>remain the same</b> even after the method invocation.",
      "<b>Trace of the program above:</b> main has a = 30, b = 45. Inside swapFunction the copies become a = 45, b = 30. Back in main, a is still 30 and b is still 45.",
      "The book says parameters can be passed by value or by reference. Precisely, <b>Java always passes by value</b>; for an object the copied value is its reference, so a method can change the object's attributes ‡."
     ],
     "table": [
      [
       "Moment",
       "a",
       "b"
      ],
      [
       "main, before the call",
       "30",
       "45"
      ],
      [
       "inside, before swapping",
       "30",
       "45"
      ],
      [
       "inside, after swapping",
       "45",
       "30"
      ],
      [
       "main, after the call",
       "30",
       "45"
      ]
     ],
     "code": "class SwappingExample {\n  static void swapFunction(int a, int b) {\n    int c = a;\n    a = b;\n    b = c;\n    System.out.println(\"Inside: \"+a+\" \"+b);\n  }\n  public static void main(String args[]) {\n    int a = 30;\n    int b = 45;\n    swapFunction(a, b);\n    System.out.println(\"After: \"+a+\" \"+b);\n  }\n}",
     "fig": [
      "oo-swap"
     ],
     "figAt": {
      "oo-swap": 2
     },
     "figH": {
      "oo-swap": "The swap that does not swap"
     }
    },
    {
     "h": "Command-line arguments and variable arguments (varargs)",
     "pts": [
      "<b>A command-line argument</b> is the information that directly follows the program's name on the command line when it is executed. It is how you pass information into a program when you run it.",
      "<b>They are stored as strings in the String array passed to main( )</b>, so args[0] is the first word. Book example:<pre>class CommandLine {\n  public static void main(String args[]) {\n    for (int i = 0; i &lt; args.length; i++)\n      System.out.println(\n        \"args[\" + i + \"]: \" + args[i]);\n  }\n}</pre>Run with <code>java CommandLine this is a command line 200 -100</code>, it prints 7 lines, from args[0]: this to args[6]: -100.",
      "<b>200 is a String here too</b>, not an int. To calculate with it you must convert it first, for example with Integer.parseInt ‡.",
      "<b>Variable arguments (JDK 1.5):</b> pass a variable number of arguments of the <b>same type</b> to a method. Form: <code>typeName... parameterName</code> (the type followed by an ellipsis).",
      "<b>Two rules:</b> only <b>one</b> variable-length parameter may be specified in a method, and it must be the <b>last</b> parameter. Any regular parameters must precede it.",
      "<b>Book example printMax(double... numbers):</b> inside the method numbers is an array, so numbers.length works. printMax(34, 3, 3, 2, 56.5) prints <b>The max value is 56.5</b>, and printMax(new double[ ]{1, 2, 3}) prints <b>The max value is 3.0</b>. With no arguments it prints No argument passed."
     ],
     "code": "class VarargsDemo {\n  static void printMax(double... numbers) {\n    if (numbers.length == 0) {\n      System.out.println(\"No argument passed\");\n      return;\n    }\n    double result = numbers[0];\n    for (int i = 1; i < numbers.length; i++)\n      if (numbers[i] > result)\n        result = numbers[i];\n    System.out.println(\"The max value is \"\n                       + result);\n  }\n  public static void main(String args[]) {\n    printMax(34, 3, 3, 2, 56.5);\n    printMax(new double[]{1, 2, 3});\n    printMax( );\n  }\n}"
    },
    {
     "h": "Destructors, garbage collection and finalize( )",
     "pts": [
      "<b>The aim of a destructor in any OOP language:</b> (1) <b>free up the memory</b>; (2) <b>clean up any other resources</b>, like closing an open file stream.",
      "<b>There is no destructor in Java</b>, because Java takes care of it with the help of <b>garbage collection</b>. In C++ the programmer releases objects manually with the delete operator.",
      "<b>How garbage collection works:</b> when <b>no references to an object exist</b>, the object is assumed to be no longer needed, and the memory occupied by it can be reclaimed.",
      "<b>When?</b> It occurs only <b>sporadically (if at all)</b> during the execution of your program. It will not occur simply because one or more unused objects exist.",
      "<b>finalize( )</b> holds the actions to do just before an object is reclaimed by the garbage collector. General form: <code>protected void finalize( ) { }</code>. It is called <b>just prior to garbage collection</b>, not when an object goes out of scope.",
      "<b>Do not rely on finalize( )</b>: it depends on the GC, which may never be invoked. The book's advice is to write your own method, say <code>cleanUp( )</code>, and call it at the appropriate place. In new Java versions finalize( ) is deprecated ‡.",
      "<b>The book's TestGC program</b> makes 10000 objects in a loop, asks for collection with <code>System.gc( )</code> and prints rt.freeMemory( ) before and after. Each finalize( ) prints the id of its object. The ids are <b>not always sequential</b>, so this output is different in every run."
     ],
     "fig": [
      "oo-garbage"
     ],
     "figAt": {
      "oo-garbage": 2
     },
     "figH": {
      "oo-garbage": "Garbage collection: count the arrows"
     }
    },
    {
     "h": "Recursion",
     "pts": [
      "<b>Recursion</b> is the process of defining something in terms of itself. In Java it is the attribute that allows <b>a method to call itself</b>; such a method is called <b>recursive</b>.",
      "<b>Factorial:</b> the factorial of N is the product of all the whole numbers between 1 and N. 3 factorial = 1 × 2 × 3 = 6.",
      "<b>Trace of fact(4):</b> <span class=\"ltr\">fact(4) = fact(3) * 4</span><span class=\"ltr\">fact(3) = fact(2) * 3</span><span class=\"ltr\">fact(2) = fact(1) * 2</span><span class=\"ltr\">fact(1) = 1 (stop)</span> Going back: 1 * 2 = 2, 2 * 3 = 6, 6 * 4 = <b>24</b>.",
      "<b>The stopping line</b> <code>if (n == 1) return 1;</code> is what ends the calls. Without it the method calls itself until the program stops with StackOverflowError ‡.",
      "<b>Second book example, printArray(int i):</b> it calls printArray(i-1) <b>first</b> and prints <b>after</b> the call returns, so an array of 10 values prints in rising order, [0] 0 up to [9] 9."
     ],
     "code": "class Factorial {\n  int fact(int n) {\n    int result;\n    if (n == 1) return 1;\n    result = fact(n - 1) * n;\n    return result;\n  }\n}\nclass Recursion {\n  public static void main(String args[]) {\n    Factorial f = new Factorial( );\n    System.out.println(f.fact(3));\n    System.out.println(f.fact(4));\n    System.out.println(f.fact(5));\n  }\n}",
     "fig": [
      "oo-recur"
     ],
     "figAt": {
      "oo-recur": 2
     },
     "figH": {
      "oo-recur": "fact(4): down, then back up"
     }
    },
    {
     "h": "The exam program: class, method, constructors, objects",
     "pts": [
      "<b>Every midterm asks it (6 marks):</b> \"create a class with these attributes, a method that calculates and returns, one or two constructors\". The 2023/24 papers also want two objects in main, and form C of 2022/23 wants a child class (Lecture 4). Write it in this fixed order: <b>attributes, constructor(s), method, main</b>.",
      "<b>From the words to the code:</b> \"names (strings)\" → <code>String a, b;</code>; \"receives a parameter used to set X\" → <code>Laptop(String s) { X = s; }</code>; \"the default constructor should set X to v\" → <code>Laptop( ) { X = v; }</code>; \"returns the result of dividing\" → <code>double</code> method with <code>return a / b;</code>.",
      "<b>Use double for a division:</b> with two int parameters 18 / 5 is an integer division and gives 3, not 3.6.",
      "<b>Model answer (new example, code above):</b> a Laptop has a brand and an owner (strings), price and discount (double); get_final returns price minus discount; the default constructor sets brand to \"HP\"; the other receives the owner's name; main creates two objects using both constructors. The program prints HP, Mona, 13500.0.",
      "<b>Mistakes that lose marks:</b> string with a small s; void before the constructor; a constructor name different from the class name (<code>laptop( )</code>); new without parentheses; a method that prints when the question says return; forgetting the second object."
     ],
     "code": "class Laptop {\n  String brand, owner;\n  double price, discount;\n\n  Laptop( ) { brand = \"HP\"; }\n  Laptop(String s) { owner = s; }\n\n  double get_final(double p, double d) {\n    return p - d;\n  }\n  public static void main(String args[]) {\n    Laptop p1 = new Laptop( );\n    Laptop p2 = new Laptop(\"Mona\");\n    System.out.println(p1.brand);\n    System.out.println(p2.owner);\n    System.out.println(\n      p1.get_final(15000, 1500));\n  }\n}"
    }
   ],
   "cards": [
    [
     "What is a constructor?",
     "A method (function) with the same name of the class and no return type. It runs when an object is created."
    ],
    [
     "The two usages of a constructor",
     "(1) Create an object: Test t = new Test( ); (2) Initialize attributes of objects."
    ],
    [
     "Do you have to write a constructor?",
     "No. It is created automatically even when it is not written. But you must call a constructor (with new) to create an object."
    ],
    [
     "What if a constructor is written with a return type, for example void?",
     "It becomes an ordinary (regular) method. new will not run it."
    ],
    [
     "How many parameters can a constructor receive?",
     "None or any number of parameters, like any method."
    ],
    [
     "Constructor overloading",
     "More than one constructor in the same class with different parameters. It lets us create objects of the same class with different initializations."
    ],
    [
     "Purpose of the default constructor",
     "It provides the default values to the objects. The compiler creates it only if there is no constructor in the class."
    ],
    [
     "Class Car has only Car(String s). What happens with new Car( )?",
     "Compile error: once you define a constructor, the default one is no longer made. Add Car( ) { } or pass a String."
    ],
    [
     "Start values of attributes nobody initialized",
     "Numbers 0 or 0.0, boolean false, String and other objects null."
    ],
    [
     "Does a constructor return anything?",
     "It does not return a value, but it returns an object (the current instance)."
    ],
    [
     "Can a constructor be inherited, overridden, final?",
     "No, no, no. It can be overloaded only."
    ],
    [
     "Method overloading: the 3 conditions",
     "(1) Same name. (2) Different parameters (type, number or both). (3) Defined within the same class."
    ],
    [
     "Is changing only the return type overloading?",
     "No. Two methods with the same name and the same parameters in one class are a compile error."
    ],
    [
     "Parts of a method definition",
     "Method header (modifier, returnType, nameOfMethod, Parameter List) and method body."
    ],
    [
     "What does the signature of a method consist of?",
     "The method name and the parameter list. (The return type is not part of it.)"
    ],
    [
     "When does a called method return control to the caller?",
     "When a return statement is executed, or when it reaches the method ending closing brace."
    ],
    [
     "Passing parameters by value",
     "The argument value is copied to the parameter, so the original variable remains the same after the call (the swap example)."
    ],
    [
     "Rules of varargs (typeName... parameterName)",
     "Only one variable-length parameter in a method, and it must be the last parameter."
    ],
    [
     "Is there a destructor in Java?",
     "No. Garbage collection reclaims the memory of an object when no references to it exist."
    ],
    [
     "finalize( )",
     "A method the Java run time calls just before an object is reclaimed by the garbage collector. Do not rely on it, the GC may never run."
    ],
    [
     "Recursion",
     "A method that calls itself. It needs a stopping condition, for example if (n == 1) return 1;"
    ]
   ],
   "qa": [
    [
     "What is constructor? What is the purpose of default constructor? Does constructor return any value? Is constructor inherited? Can you make a constructor final?",
     "1) A constructor is just like a method that is used to initialize the state of an object. It has the same name of the class and it is invoked at the time of object creation.\n2) The default constructor provides the default values to the objects. The Java compiler creates a default constructor only if there is no constructor in the class.\n3) You cannot use a return type, yet it returns the current instance: it does not return a value, but it returns an object.\n4) No, a constructor is not inherited, so it cannot be overridden.\n5) No, a constructor cannot be final.",
     "Revision sheet, Essay 1"
    ],
    [
     "What happens if we use a return type when defining a constructor? Prove it with a short code.",
     "It becomes an ordinary (regular) method, even if the type is void. new will not call it, so it does not initialize the attributes.\n\nclass Test {\n  int x;\n  void Test( ) { x = 5; }\n}\n\nAfter Test t = new Test( ); the value of t.x is 0, not 5, because Java used the automatic default constructor. x becomes 5 only after the call t.Test( );",
     "Revision Sheet 1, Essay 1"
    ],
    [
     "What is method overloading? Give examples.",
     "Method overloading is defining more than one method with: the same name, different parameters (type, number or both), and within the same class.\n\nclass Calc {\n  int add(int a, int b)\n  { return a + b; }\n  double add(double a, double b)\n  { return a + b; }        // other types\n  int add(int a, int b, int c)\n  { return a + b + c; }    // other number\n\n  public static void main(String args[]) {\n    Calc c = new Calc( );\n    System.out.println(c.add(2, 3));\n    System.out.println(c.add(2.5, 3.5));\n    System.out.println(c.add(1, 2, 3));\n  }\n}\n\nOutput: 5, 6.0, 6. Constructors can be overloaded in the same way: Test( ), Test(int x), Test(int x, String s).",
     "Revision Sheet 1, Essay 2"
    ],
    [
     "In java code, create a class named Shapes containing width, height, radius and base as float numbers. The class should have three methods named float getArea( ), to calculate and return the area of a rectangle, a triangle and a circle. Write the code in java showing different parameters of the three versions of getArea( ) and state with reasons which characteristic(s) of object oriented programming is/are achieved.",
     "class Shapes {\n  float width, height, radius, base;\n\n  float getArea(float radius)  // circle\n  { return 3.14f * radius * radius; }\n\n  float getArea(float width, float height)\n  { return width * height; }   // rectangle\n\n  float getArea(float base, float height,\n                String s)      // triangle\n  { return 0.5f * base * height; }\n}\n\nCharacteristics: Abstraction (only the needed properties are declared), class (one description for a family of shapes), polymorphism (method overloading: one name, three parameter lists).\n\nNotes: the f after 3.14 and 0.5 is needed, because these numbers are double and the method returns float. The String in the triangle is there only to make its parameters different from the rectangle.",
     "Revision sheet, Essay 7"
    ],
    [
     "Create a class called Room. Any room has a type and a guest (strings), a price (double) and nights (int). A method get_total returns the result of multiplying price by number of nights. The default constructor sets type to \"Single\", and the other constructor receives a parameter (string) used to set the guest. In main, create two objects using both constructors.",
     "class Room {\n  String type, guest;\n  double price;\n  int nights;\n\n  Room( ) { type = \"Single\"; }\n  Room(String s) { guest = s; }\n\n  double get_total(double price,\n                   int nights) {\n    return price * nights;\n  }\n  public static void main(String args[]) {\n    Room r1 = new Room( );\n    Room r2 = new Room(\"Salma\");\n    System.out.println(r1.type);\n    System.out.println(r2.guest);\n    System.out.println(\n      r2.get_total(750.5, 4));\n  }\n}\n\nOutput: Single, Salma, 3002.0. The marks are on: the attributes with their types, two constructors without a return type, a method with return, and two objects with new."
    ],
    [
     "Trace: what does this program print?\n\nclass Book {\n  String title;\n  int pages;\n  Book( ) { title = \"None\"; pages = 1; }\n  Book(String t) { title = t; }\n  Book(String t, int p) {\n    title = t;\n    pages = p;\n  }\n  public static void main(String args[]) {\n    Book b1 = new Book( );\n    Book b2 = new Book(\"Java\");\n    Book b3 = new Book(\"OOP\", 250);\n    System.out.println(b1.title+b1.pages);\n    System.out.println(b2.title+b2.pages);\n    System.out.println(b3.title+b3.pages);\n  }\n}",
     "None1\nJava0\nOOP250\n\nb1 uses Book( ), so title = None and pages = 1. b2 uses Book(String t), which does not touch pages, so pages stays 0. b3 uses Book(String t, int p)."
    ],
    [
     "Find, justify and correct the errors, then state the output:\n\nclass Player {\n  string name;\n  int goals;\n  void Player(String s) { name = s; }\n  int addGoals(int g) { goals = goals + g; }\n  public static void main(String args[]) {\n    Player p = new Player(\"Omar\");\n    p.addGoals(3);\n    System.out.println(p.goals);\n  }\n}",
     "Error 1: string name; Reason: the class is String with a capital S. Correction: String name;\nError 2: void Player(String s). Reason: with a return type it is a regular method, so there is no constructor that receives a String and new Player(\"Omar\") does not compile. Correction: Player(String s) { name = s; }\nError 3: addGoals has return type int but no return statement. Correction: add return goals; (or make it void).\n\nCorrected code:\n\nclass Player {\n  String name;\n  int goals;\n  Player(String s) { name = s; }\n  int addGoals(int g) {\n    goals = goals + g;\n    return goals;\n  }\n  public static void main(String args[]) {\n    Player p = new Player(\"Omar\");\n    p.addGoals(3);\n    System.out.println(p.goals);\n  }\n}\n\nOutput: 3"
    ],
    [
     "Explain passing parameters by value using the swap example.",
     "Passing by value means that the value of the argument is copied to the parameter. In the example main has a = 30 and b = 45 and calls swapFunction(a, b). Inside the method the two copies are swapped and it prints 45 and 30. After the call, a is still 30 and b is still 45 in main, because only the copies changed."
    ],
    [
     "What is garbage collection? Why does Java have no destructor? What is finalize( )?",
     "A destructor frees the memory and cleans up other resources. Java has no destructor because it frees memory automatically by garbage collection: when no references to an object exist, the object is assumed to be no longer needed and its memory can be reclaimed. It happens sporadically, if at all.\nfinalize( ) is a method that the Java run time calls just before the object is reclaimed. Its form is protected void finalize( ) { }. We cannot rely on it because the GC may never be invoked, so write your own method such as cleanUp( ) and call it."
    ]
   ],
   "quiz": [
    {
     "q": "When a method is named with the same name of the class and with a void return type, this is called",
     "o": [
      [
       "regular method",
       "Correct. If a return type is used, even void, the constructor becomes an ordinary method."
      ],
      [
       "constructor",
       "A constructor has the class name but no return type at all. void is a return type, so this is not one."
      ],
      [
       "class",
       "A class is the description of a family of objects and starts with the word class. This is a method inside it."
      ],
      [
       "None of these",
       "One of the choices fits: the lecture says it becomes an ordinary method, which is a regular method."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2021/22 · Revision sheet"
    },
    {
     "q": "When two methods with the same name and different parameters defined in the same class, this is called",
     "o": [
      [
       "method overriding",
       "Overriding is between a class and its parent class, and the parameters must be the same."
      ],
      [
       "method overloading",
       "Correct. Same name, different parameters, same class are the three conditions of overloading."
      ],
      [
       "inheritance",
       "Inheritance derives a class from another class with extends. Here there is only one class."
      ],
      [
       "method overriding and method overloading (a and b)",
       "The two need opposite things: overriding needs the same parameters, and here the parameters differ."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Form C · Revision sheet"
    },
    {
     "q": "Constructors are used to do the following",
     "o": [
      [
       "create object",
       "True but not complete: the lecture gives a second purpose, initialize attributes of objects."
      ],
      [
       "initialize attributes",
       "True but not complete: the lecture gives another purpose, to create an object."
      ],
      [
       "create object and initialize attributes (a and b)",
       "Correct. These are the two purposes on the slide Usages of Constructors."
      ],
      [
       "none of the mentioned",
       "Both purposes are mentioned in the choices, so none cannot be the answer."
      ]
     ],
     "a": 2,
     "src": "Midterm 2022/23 Form C · Revision sheet"
    },
    {
     "q": "Constructors can be",
     "o": [
      [
       "overridden",
       "A constructor is not inherited by the child class, so it cannot be overridden."
      ],
      [
       "return value",
       "A constructor has no return type, so it does not return a value. It gives back only the object."
      ],
      [
       "overloaded",
       "Correct. One class can have Human( ) and Human(String s) together."
      ],
      [
       "none of the mentioned",
       "Overloaded is a right choice: constructor overloading has its own slide in the lecture."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "Initialization of attributes internally is the responsibility of",
     "o": [
      [
       "constructors",
       "Correct. Initializing attributes of objects is one of the two usages of a constructor."
      ],
      [
       "programmer",
       "The programmer writes the code, but inside the program it is the constructor that sets the start values."
      ],
      [
       "user",
       "The user only runs the program and gives input. He does not initialize attributes internally."
      ],
      [
       "network",
       "A network connects computers and has no role in starting the attributes of an object."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 Form B · Revision sheet"
    },
    {
     "q": "The method <code>int mine( )</code> can be overloaded by the following",
     "o": [
      [
       "<code>int mine( )</code>",
       "Same name and same parameters: this repeats the method and is a compile error in one class."
      ],
      [
       "<code>int mine( String s )</code>",
       "Correct. The name is the same and the parameter list is different."
      ],
      [
       "<code>int mine_over( )</code>",
       "The name is different, so it is simply another method and not overloading."
      ],
      [
       "None of the mentioned",
       "The version with String s meets the conditions of overloading, so there is a right choice."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25 · Revision sheet"
    },
    {
     "q": "A constructor is a method with the same name of the class that has a void return type",
     "o": [
      [
       "True",
       "The first half is right, but a constructor cannot have a return type, and void counts as one."
      ],
      [
       "False",
       "Correct. The same name is right, but with void it would be a regular method and not a constructor."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "A constructor must not have a return type",
     "o": [
      [
       "True",
       "Correct. If a return type is used with the constructor, it becomes an ordinary method."
      ],
      [
       "False",
       "The lecture says a constructor can NOT have a return type, so the sentence is right."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "A constructor does not return a value, but it returns an object",
     "o": [
      [
       "True",
       "Correct. It has no return type, but new with the constructor gives back the created object (the current instance)."
      ],
      [
       "False",
       "It would be False if a constructor returned a normal value such as an int, but it returns only the object."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2023/24, Exam 2022/23 Second Term · Revision sheet"
    },
    {
     "q": "Constructor overloading allows programmers to create objects of the same class with different initializations",
     "o": [
      [
       "True",
       "Correct. Human( ) starts the name with X and Human(String s) starts it with the passed name."
      ],
      [
       "False",
       "Each constructor can give other start values, so different initializations are exactly its benefit."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Constructors can be private",
     "o": [
      [
       "True",
       "The course marks this False. Real Java does compile a private constructor, but it stops other classes from calling it ‡."
      ],
      [
       "False",
       "Correct by the course: the sheet writes \"Constructors cannot be private\", since another class could not call it."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2021/22 · Revision sheet"
    },
    {
     "q": "What is the output of this program?<pre>class Item {\n  int price = 5;\n  Item( ) { price = 20; }\n  Item(int p) { price = price + p; }\n  public static void main(String args[]) {\n    Item a = new Item( );\n    Item b = new Item(7);\n    System.out.println(a.price+\" \"+b.price);\n  }\n}</pre>",
     "o": [
      [
       "20 7",
       "The second constructor adds p to the start value: it writes price + p and not only p."
      ],
      [
       "20 27",
       "The value 20 belongs to object a. Object b starts again from 5, its constructor never runs Item( )."
      ],
      [
       "5 12",
       "The constructor Item( ) runs when a is created and changes the 5 to 20."
      ],
      [
       "20 12",
       "Correct. a is set to 20 by Item( ), and b becomes 5 + 7 = 12 by Item(int p)."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the output of this program?<pre>class Phone {\n  String brand = \"None\";\n  void Phone( ) { brand = \"Nokia\"; }\n  public static void main(String args[]) {\n    Phone p = new Phone( );\n    System.out.println(p.brand);\n  }\n}</pre>",
     "o": [
      [
       "Nokia",
       "That line is inside a regular method because of void, and nothing calls it in main."
      ],
      [
       "None",
       "Correct. new uses the automatic constructor, so brand keeps the start value written in the class."
      ],
      [
       "null",
       "null would be printed if brand had no start value, but the class gives it \"None\"."
      ],
      [
       "Compile error",
       "A method may have the name of the class. It is legal Java, it is only not a constructor."
      ]
     ],
     "a": 1
    },
    {
     "q": "What happens when this code is compiled?<pre>class Point {\n  int x, y;\n  Point(int a, int b) { x = a; y = b; }\n  public static void main(String args[]) {\n    Point p = new Point( );\n    System.out.println(p.x + p.y);\n  }\n}</pre>",
     "o": [
      [
       "Compile error in the line with new",
       "Correct. A constructor is written, so Java does not add Point( ), and no constructor matches empty parentheses."
      ],
      [
       "It compiles and prints 0",
       "This needs the default constructor, which is made only when the class has no constructor at all."
      ],
      [
       "It compiles and prints 00",
       "Two mistakes: the program does not compile, and + between two int values adds them."
      ],
      [
       "It compiles but prints null",
       "null is the start value of objects, not of int, and the program does not reach the print line."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the output of this program?<pre>class Show {\n  void show(int x)\n  { System.out.print(\"A\" + x + \" \"); }\n  void show(String x)\n  { System.out.print(\"B\" + x + \" \"); }\n  void show(int x, int y)\n  { System.out.print(\"C\" + (x+y) + \" \"); }\n  public static void main(String args[]) {\n    Show s = new Show( );\n    s.show(\"4\");\n    s.show(4, 4);\n    s.show(4);\n  }\n}</pre>",
     "o": [
      [
       "A4 C8 A4",
       "\"4\" in quotes is a String, so the first call uses the String version and not the int version."
      ],
      [
       "A4 B4 C8",
       "The output follows the order of the calls in main, not the order in which the methods are written."
      ],
      [
       "B4 C8 A4",
       "Correct. A String argument picks B, two ints pick C (4 + 4 = 8), and one int picks A."
      ],
      [
       "B4 C44 A4",
       "The parentheses make x + y an addition of two ints, so it is 8 before it is joined to the text."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which method can be added to a class that already has <code>double total(int n)</code>?",
     "o": [
      [
       "<code>int total(int n)</code>",
       "Only the return type is different. The class would have total(int) twice, which is a compile error."
      ],
      [
       "<code>double total(int count)</code>",
       "Only the name of the parameter changed. Java looks at its type, so it is the same method."
      ],
      [
       "<code>void total(int x)</code>",
       "Neither the void type nor the new parameter name makes the parameter list different."
      ],
      [
       "<code>int total(double n)</code>",
       "Correct. The parameter type changed from int to double, and then the return type may differ too."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the output of this program?<pre>class Test {\n  static void change(int a, int b) {\n    a = a + 10;\n    b = a * 2;\n    System.out.print(a + \" \" + b + \" \");\n  }\n  public static void main(String args[]) {\n    int a = 5, b = 8;\n    change(a, b);\n    System.out.print(a + \" \" + b);\n  }\n}</pre>",
     "o": [
      [
       "15 30 15 30",
       "This would need the changes to reach main, but Java copies the values to the parameters."
      ],
      [
       "15 30 5 8",
       "Correct. Inside, a = 15 and b = 30. In main the originals are still 5 and 8, because of passing by value."
      ],
      [
       "15 10 5 8",
       "b is calculated after a changed, so it is 15 * 2 = 30 and not 5 * 2."
      ],
      [
       "5 8 5 8",
       "The method prints its own copies after changing them, so the first two numbers are not 5 and 8."
      ]
     ],
     "a": 1
    },
    {
     "q": "What does <code>f(6)</code> return?<pre>static int f(int n) {\n  if (n &lt;= 1) return n;\n  return n + f(n - 2);\n}</pre>",
     "o": [
      [
       "12",
       "Correct. 6 + 4 + 2 + f(0), and f(0) = 0, so the result is 12."
      ],
      [
       "21",
       "That is 6 + 5 + 4 + 3 + 2 + 1. The method goes down by 2 each time, not by 1."
      ],
      [
       "48",
       "That is 6 * 4 * 2. The method adds the values, it does not multiply them."
      ],
      [
       "10",
       "That is 6 + 4 only. The call f(2) also adds 2 before it reaches f(0)."
      ]
     ],
     "a": 0
    },
    {
     "q": "Where must a variable-length parameter (varargs) stand in the parameter list?",
     "o": [
      [
       "First, before the regular parameters",
       "It is the opposite: any regular parameters must precede the variable-length one."
      ],
      [
       "Anywhere, and several are allowed",
       "Only one variable-length parameter may be specified in a method, and its place is fixed."
      ],
      [
       "Last, and only one is allowed",
       "Correct. The book gives exactly these two rules for typeName... parameterName."
      ],
      [
       "Alone, with no other parameter",
       "Other regular parameters are allowed, they only have to come before it."
      ]
     ],
     "a": 2
    },
    {
     "q": "Constructors cannot be:",
     "o": [
      [
       "overloaded",
       "Constructors can be overloaded: the lecture gives Human( ) and Human(String s) in one class."
      ],
      [
       "overridden",
       "Correct. A constructor has the name of its own class, and it is not inherited, so a child class cannot override it. It can be overloaded (L3, Constructor Overloading; sheet Essay 1: constructor is not inherited)."
      ],
      [
       "overloaded and overridden (a and b)",
       "Only overriding is impossible. Overloading constructors is a slide of its own in L3."
      ],
      [
       "none of the mentioned",
       "Overridden is a correct choice, so none of the mentioned is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2023/24"
    },
    {
     "q": "In class Exam, a constructor can be in the following form:",
     "o": [
      [
       "public Exam( ){}",
       "This is a correct constructor, but the form with the parameter int i is correct too."
      ],
      [
       "Exam ( int i ){}",
       "This is a correct constructor with a parameter, but the empty public form is correct too."
      ],
      [
       "public void Exam( ){}",
       "The word void is a return type, so this is an ordinary method that only shares the name of the class."
      ],
      [
       "public Exam( ){} and Exam ( int i ){} (a and b)",
       "Correct. A constructor has the class name and no return type, and it can receive none or any number of parameters. Both a and b fit (L3, What is a constructor?)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "Constructor overloading allows creation of objects of the same class with different initializations",
     "o": [
      [
       "True",
       "Correct. Human( ) starts name with X and Human(String s) starts it with the passed name, so each object begins with different values (L3, Constructor Overloading; sheet TF 12)."
      ],
      [
       "False",
       "This is exactly the use of having more than one constructor. The two Human objects on the slide start with X and Hassan."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "A constructor cannot be:",
     "o": [
      [
       "overloaded",
       "Constructors can be overloaded: the lecture gives Human( ) and Human(String s) in one class."
      ],
      [
       "overridden",
       "Correct. A constructor has the name of its own class and is not inherited, so a child class cannot override it. It can be overloaded (L3, Constructor Overloading; printed key)."
      ],
      [
       "overloaded and overridden (a and b)",
       "Only overriding is impossible. Overloading constructors is a slide of its own in L3."
      ],
      [
       "None",
       "Overridden is a correct choice, so None is wrong."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Form A"
    },
    {
     "q": "When you create a class, it is your choice to create a constructor or not",
     "o": [
      [
       "True",
       "Correct. The constructor is created automatically even when it is not written, so writing one is your choice (L3, What is a constructor?; printed key)."
      ],
      [
       "False",
       "Nothing forces you to write a constructor. If you write none, Java makes the default one."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 Form A"
    },
    {
     "q": "In order to create a class, you must create the constructor",
     "o": [
      [
       "True",
       "You may leave it out: Java then makes the default constructor by itself, and new Test( ) still works."
      ],
      [
       "False",
       "Correct. The constructor is created automatically even when it is not written (L3, What is a constructor?; printed key)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Form B"
    },
    {
     "q": "In class Test, a constructor can be in the following form:",
     "o": [
      [
       "public Test( ){}",
       "This is a correct constructor, but the form with the parameter int i is correct too."
      ],
      [
       "public void Test( ){}",
       "The word void is a return type, so this is an ordinary method that only shares the name of the class."
      ],
      [
       "public Test(int i){}",
       "This is a correct constructor with a parameter, but the empty form is correct too."
      ],
      [
       "public Test( ){} and public Test(int i){} (a and c)",
       "Correct. A constructor has the class name and no return type, and can receive none or any number of parameters. Both a and c fit (L3, What is a constructor?)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "In order to create an object, you must create a constructor",
     "o": [
      [
       "True",
       "Compare the two sentences: \"you must <b>call</b> the constructor\" is True in the 2022/23 midterm, but \"you must <b>create</b> a constructor\" is False."
      ],
      [
       "False",
       "Correct. You do not have to write one: the constructor is created automatically even when it is not written (L3). You must call a constructor with new, but you need not create it."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Initialization of attributes internally is the responsibility of……..",
     "o": [
      [
       "constructor",
       "Correct. One of the two purposes of a constructor is to initialize attributes of objects (L3, Usages of Constructors; sheet MCQ 17)."
      ],
      [
       "programmer",
       "The programmer writes the code, but inside the class the work is done by the constructor when the object is created."
      ],
      [
       "user",
       "The user gives values from outside the program, for example by typing. That is not internal initialization."
      ],
      [
       "network",
       "A network has no role in giving first values to the attributes of an object."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "When you create a class in java, you must create the default constructor",
     "o": [
      [
       "True",
       "Nothing forces you to write it. Java makes the default constructor itself when the class has no constructor."
      ],
      [
       "False",
       "Correct. The constructor is created automatically even when it is not written (L3, What is a constructor?)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "Constructor is a method with the same name of class, it may receive parameters and with void return type",
     "o": [
      [
       "True",
       "The words \"with void return type\" spoil it. With void the method becomes an ordinary one."
      ],
      [
       "False",
       "Correct. The first two parts are right, but a constructor can NOT have a return type, and void counts as one (L3, Usages of Constructors; sheet TF 8)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "A constructor can be:",
     "o": [
      [
       "overloaded",
       "Correct. One class can have many constructors with different parameters, and that is constructor overloading (L3; printed key)."
      ],
      [
       "overridden",
       "A constructor is not inherited and has the name of its own class, so a child class cannot override it."
      ],
      [
       "overloaded and overridden (a and b)",
       "Only the overloading part is right. Overriding a constructor is not possible."
      ],
      [
       "None",
       "Overloaded is a correct choice, so None is wrong."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Form A"
    },
    {
     "q": "In order to create an object, there is no need to call the constructor",
     "o": [
      [
       "True",
       "Every new is followed by a constructor call, so an object cannot be made without calling one. What is not needed is writing the constructor yourself."
      ],
      [
       "False",
       "Correct. The first purpose of a constructor is to create an object: Test t = new Test( ); calls it (L3, Usages of Constructors; printed key)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Form A"
    },
    {
     "q": "In order to create an object, you must call the constructor",
     "o": [
      [
       "True",
       "Correct. An object is created by new followed by the constructor: Test t = new Test( ); (L3, Usages of Constructors; printed key)."
      ],
      [
       "False",
       "You may not have written the constructor yourself, but it is always called when the object is created."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Form B"
    },
    {
     "q": "Constructors can be overridden",
     "o": [
      [
       "True",
       "The word that fits constructors is overloaded: several constructors with different parameters in one class."
      ],
      [
       "False",
       "Correct. A constructor has the name of its own class and is not inherited, so a child class cannot override it (L3; sheet Essay 1: constructor is not inherited)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Form C"
    }
   ]
  },
  {
   "n": 4,
   "title": "Inheritance and Method Overriding",
   "notes": [
    {
     "h": "What is inheritance?",
     "pts": [
      "<b>Definition:</b> inheritance is one of the core concepts of object oriented programming languages. It is a <b>mechanism where you can derive a class from another class</b>, for a hierarchy of classes that share a set of attributes and methods.",
      "<b>Superclass or parent class</b> = the class we derive from. <b>Subclass or child class</b> = the derived class.",
      "<b>In Java, each class can only be derived from one other class.</b> One parent can have many children, but a child has one parent only.",
      "<b>The course book (5.1):</b> inheritance is the process where one object acquires the properties of another. You create new classes that are <b>built upon existing classes</b>: you <b>reuse</b> the methods and fields of the parent class and you can <b>add new</b> methods and fields also.",
      "<b>IS-A relationship:</b> inheritance represents the IS-A relationship, also known as <b>parent-child relationship</b>. A Bird IS-A Animal, a Mobile IS-A electrical device."
     ],
     "table": [
      [
       "Name in the lecture",
       "Same as",
       "Role"
      ],
      [
       "superclass",
       "parent class",
       "gives its attributes and methods"
      ],
      [
       "subclass",
       "child class",
       "takes them, adds its own, may override methods"
      ]
     ]
    },
    {
     "h": "The keyword extends and the class Object",
     "pts": [
      "You use the keyword <b>extends</b> to identify the class that your subclass extends: <code>class Child extends Parent</code>. The child comes first, the parent after extends.",
      "<b>If you do not declare a superclass, your class implicitly extends the class Object.</b> Object is the <b>root of all inheritance hierarchies</b>; it is the only class in Java that does not extend another class.",
      "<b>The slide's example (code above):</b> Child never declares x, but it writes <code>x = 100;</code> in its constructor, because x is inherited from Parent.",
      "<b>A new object of the child contains the parent's attributes too.</b> c.x is 100, while an object made by <code>new Parent( )</code> has x = 0. They are separate objects."
     ],
     "code": "class Parent {\n  int x;\n  Parent( ) { }\n}\nclass Child extends Parent {\n  Child( ) { x = 100; }\n\n  public static void main(String args[]) {\n    Child c = new Child( );\n    Parent p = new Parent( );\n    System.out.println(c.x);\n    System.out.println(p.x);\n  }\n}"
    },
    {
     "h": "Worked example: Electrical_Devices and Mobiles",
     "pts": [
      "<b>Parent:</b> Electrical_Devices has volt, watt (float), name (String), a constructor that sets volt = 120, and the method get_energy(v, w) that returns v * w.",
      "<b>Child:</b> Mobiles adds <b>brand</b>, an empty constructor, and a constructor <code>Mobiles(float v1)</code> (constructor overloading).",
      "<b>m1 = new Mobiles( ):</b> the child constructor is empty, but <b>the constructor of the parent is called automatically</b>. So volt = 120, watt = 0.0, name = null, brand = null.",
      "<b>m2 = new Mobiles(200):</b> first the parent constructor puts volt = 120, then the child constructor changes it to 200 and sets name = \"mobile\", brand = \"Sony\". watt stays 0.0.",
      "<b>Output:</b> volt = 120.0 then volt = 200.0. volt is a float, so Java prints the .0 (the drawing writes 120 and 200, and it writes brand = \"null\" in quotes; it is really the value null ‡).",
      "<b>The child uses the parent's method too:</b> <code>m1.get_energy(m1.volt, 2)</code> returns 240.0, although Mobiles never defines get_energy."
     ],
     "table": [
      [
       "Attribute",
       "m1",
       "m2"
      ],
      [
       "volt",
       "120.0 (from the parent constructor)",
       "200.0"
      ],
      [
       "watt",
       "0.0",
       "0.0"
      ],
      [
       "name",
       "null",
       "mobile"
      ],
      [
       "brand",
       "null",
       "Sony"
      ]
     ],
     "code": "class Electrical_Devices {        // parent\n  float volt, watt;\n  String name;\n  Electrical_Devices( ) { volt = 120; }\n  float get_energy(float v, float w) {\n    return v * w;\n  }\n}\nclass Mobiles extends Electrical_Devices {\n  String brand;\n  Mobiles( ) { }     // parent called first\n  Mobiles(float v1) {\n    name = \"mobile\";\n    brand = \"Sony\";\n    volt = v1;\n  }\n  public static void main(String args[]) {\n    Mobiles m1 = new Mobiles( );\n    System.out.println(\"volt = \"+m1.volt);\n    Mobiles m2 = new Mobiles(200);\n    System.out.println(\"volt = \"+m2.volt);\n    System.out.println(\n      m1.get_energy(m1.volt, 2));\n  }\n}",
     "fig": [
      "oo-mobiles"
     ],
     "figAt": {
      "oo-mobiles": 3
     },
     "figH": {
      "oo-mobiles": "One child object, two parts"
     }
    },
    {
     "h": "The parent constructor runs first, and super( )",
     "pts": [
      "<b>When an object of a child class is created, the constructor of the parent is called first</b>, then the body of the child constructor runs. This is a frequent short question.",
      "<b>With three levels</b> the order goes from the top down:<pre>class A {\n  A( ) { System.out.print(\"A \"); }\n}\nclass B extends A {\n  B( ) { System.out.print(\"B \"); }\n}\nclass C extends B {\n  C( ) { System.out.print(\"C \"); }\n  public static void main(String args[]) {\n    new C( );\n  }\n}</pre><b>Output:</b> A B C.",
      "<b>super( )</b> is the way to call the constructor of the parent class. It is written as the <b>first line</b> of the child constructor. If you do not write it, Java puts an empty <code>super( )</code> for you: that is the \"called automatically\" of the slide ‡.",
      "<b>super with arguments:</b> <code>super(s);</code> sends s to the parent constructor that takes a String. The book uses it as <code>super(a, b);</code> inside the Rectangle constructor (p96).",
      "<b>When you must write it:</b> if the parent has <b>only</b> a constructor with parameters, the automatic empty super( ) finds nothing to call:<pre>class Animal {\n  String name;\n  Animal(String s) { name = s; }\n}\nclass Bird extends Animal {\n  Bird( ) { name = \"bird\"; }   // error\n}</pre><b>Two corrections:</b> add <code>Animal( ) { }</code> to the parent, or write <code>Bird( ) { super(\"bird\"); }</code>.",
      "<b>The slide's Animal and Bird code has exactly this error ‡.</b> It writes only Animal(String s), then uses Bird( ) and new Animal( ). Our corrected version adds <code>Animal( ) { }</code>."
     ],
     "fig": [
      "oo-chain"
     ],
     "figAt": {
      "oo-chain": 3
     },
     "figH": {
      "oo-chain": "Constructors run from the top down"
     }
    },
    {
     "h": "Benefits of inheritance",
     "pts": [
      "<b>The four benefits on the slide:</b> (1) Frequent use of code written once, i.e. <b>code reusability</b>. (2) <b>One superclass can be used for the number of subclasses</b> in a hierarchy. (3) Inheritance <b>avoids duplicity and data redundancy</b>. (4) Inheritance is used to <b>avoid space complexity and time complexity</b>.",
      "<b>\"Which feature of OOP indicates code reusability?\" Inheritance.</b> (Sheet, exam 2021/22.)",
      "<b>Why use inheritance in Java? (book, p73):</b> for <b>method overriding</b> (so runtime polymorphism can be achieved) and for <b>code reusability</b>.",
      "<b>Book example (code above):</b> Programmer extends Employee. The Programmer object uses the field of its own class (bonus) <b>as well as</b> the field of Employee (salary). It prints 40000.0, because salary is a float, and 10000."
     ],
     "code": "class Employee {\n  float salary = 40000;\n}\nclass Programmer extends Employee {\n  int bonus = 10000;\n  public static void main(String args[]) {\n    Programmer p = new Programmer( );\n    System.out.println(\"Programmer salary is:\"\n                       + p.salary);\n    System.out.println(\"Bonus of Programmer\"\n                       + \" is:\" + p.bonus);\n  }\n}"
    },
    {
     "h": "What the child does not inherit: private members and constructors",
     "pts": [
      "<b>With extends the subclass is able to inherit all the properties of the superclass except for the private properties</b> (book, p75).",
      "<b>So \"Inheritance allows the child class to inherit ALL methods and properties of the parent class\" is False.</b> The word <b>all</b> makes it wrong.",
      "<b>Without the word all</b> the sentence \"Inheritance allows the child class to get a copy of methods and properties of the parent class\" is marked <b>True</b> in the printed key of midterm 2023/24 B.",
      "<b>In code:</b><pre>class Human {\n  String name = \"Tom\";\n  private double age = 20;\n}\nclass Student extends Human {\n  void print( ) {\n    System.out.println(name);   // fine\n    System.out.println(age);    // error\n  }\n}</pre><b>Error:</b> age has private access in Human. <b>Correction:</b> remove private, or make it public or protected. Access modifiers are the subject of Lecture 5.",
      "<b>Constructors are not inherited either</b> (sheet, Essay 1). The child <b>calls</b> the parent constructor, but it does not own it."
     ],
     "table": [
      [
       "Member of the parent",
       "Does the child get it?"
      ],
      [
       "attributes and methods that are not private",
       "yes ‡ (default ones: in the same package)"
      ],
      [
       "private attributes and methods",
       "no"
      ],
      [
       "constructors",
       "no, only called with super( )"
      ]
     ],
     "fig": [
      "oo-inherit"
     ],
     "figAt": {
      "oo-inherit": 4
     },
     "figH": {
      "oo-inherit": "What does the child get? Tap each member"
     }
    },
    {
     "h": "Types of inheritance",
     "pts": [
      "<b>On the basis of class, there can be three types of inheritance in Java: single, multilevel and hierarchical</b> (book, p74). <b>Multiple and hybrid</b> inheritance are supported <b>through interface only</b>.",
      "<b>Single:</b> one child extends one parent ‡. <b>Multilevel:</b> a chain, the child is itself a parent (Dog extends Mammal, Mammal extends Animal) ‡. <b>Hierarchical:</b> several children of one parent (Mammal and Reptile extend Animal) ‡.",
      "<b>Book example:</b><pre>class Animal { }\nclass Mammal extends Animal { }\nclass Reptile extends Animal { }\nclass Dog extends Mammal { }</pre>Animal is the superclass of Mammal and of Reptile. Mammal and Reptile are subclasses of Animal. Dog is the subclass of both Mammal and Animal.",
      "<b>Java supports only single inheritance between classes:</b> a class cannot extend more than one class, so <code>class Dog extends Animal, Mammal { }</code> is illegal. (The book prints this line without a class name ‡.)",
      "<b>However, a class can implement one or more interfaces.</b> This is how Java gets multiple inheritance: <code>class Test extends Frame implements ActionListener</code>. The final's essay \"types of inheritance: single and multiple\" is answered with this, see Lecture 7."
     ],
     "table": [
      [
       "Type",
       "Shape",
       "With classes in Java"
      ],
      [
       "single",
       "B extends A",
       "yes"
      ],
      [
       "multilevel",
       "B extends A, C extends B",
       "yes"
      ],
      [
       "hierarchical",
       "B extends A, C extends A",
       "yes"
      ],
      [
       "multiple",
       "one child, two parents",
       "no, through interface only"
      ],
      [
       "hybrid",
       "a mix of types",
       "through interface only"
      ]
     ],
     "fig": [
      "oo-shapes"
     ],
     "figAt": {
      "oo-shapes": 1
     },
     "figH": {
      "oo-shapes": "The shapes of inheritance"
     }
    },
    {
     "h": "IS-A, instanceof and HAS-A (course book)",
     "pts": [
      "<b>IS-A</b> means \"this object is a type of that object\". From the example: Mammal IS-A Animal, Reptile IS-A Animal, Dog IS-A Mammal, hence <b>Dog IS-A Animal as well</b>.",
      "<b>instanceof</b> is the operator that checks IS-A and gives true or false:<pre>class Animal { }\nclass Mammal extends Animal { }\nclass Dog extends Mammal {\n  public static void main(String args[]) {\n    Animal a = new Animal( );\n    Mammal m = new Mammal( );\n    Dog d = new Dog( );\n    System.out.println(m instanceof Animal);\n    System.out.println(d instanceof Mammal);\n    System.out.println(d instanceof Animal);\n    System.out.println(a instanceof Dog);\n  }\n}</pre>The book prints the first three lines: true true true. We added the last one: an Animal is not always a Dog, so it is <b>false</b>.",
      "<b>implements</b> also gives an IS-A relationship: it is used by classes to inherit from interfaces. With <code>interface Animal { }</code> and <code>class Mammal implements Animal { }</code> the book's three lines are true again. An interface is never extended by a class.",
      "<b>HAS-A</b> is based on usage: a certain class HAS-A certain thing. <code>class Van extends Vehicle { private Speed sp; }</code> means Van IS-A Vehicle and Van HAS-A Speed. It helps to reduce duplication of code as well as bugs, and Speed can be reused in other applications.",
      "<b>HAS-A is aggregation in Java:</b> a class has an entity reference (an attribute whose type is another class). Employee has id, name and <code>Address address;</code>, so Employee HAS-A address. Why use it? For code reusability.",
      "<b>Book example Emp and Address:</b> each Emp object receives an Address object in its constructor. display( ) prints 111 varun, gzb UP india, then 112 arun, gno UP india.",
      "<b>Book example Circle and Operation (code above):</b> Circle does not calculate the square itself, it asks its Operation object: square(5) = 25, and 3.14 * 25 = <b>78.5</b>."
     ],
     "code": "class Operation {\n  int square(int n) { return n * n; }\n}\nclass Circle {\n  Operation op;       // aggregation (HAS-A)\n  double pi = 3.14;\n  double area(int radius) {\n    op = new Operation( );\n    int rsquare = op.square(radius);\n    return pi * rsquare;\n  }\n  public static void main(String args[]) {\n    Circle c = new Circle( );\n    System.out.println(c.area(5));\n  }\n}",
     "fig": [
      "oo-isa"
     ],
     "figAt": {
      "oo-isa": 1
     },
     "figH": {
      "oo-isa": "instanceof climbs the chain"
     }
    },
    {
     "h": "Method overriding: Animal and Bird",
     "pts": [
      "<b>Definition (6 marks in 2022/23):</b> method overriding is two or more methods within a <b>class and its parent class</b>, having the <b>same name, parameter types, number and arrangement</b>. Also they have the <b>same return type</b>.",
      "<b>In short:</b> the child class <b>redefines</b> a method of its parent class (sheet MCQ 22). The benefit in the book: a behavior that is <b>specific to the subclass type</b>.",
      "<b>In the example above:</b> <code>void move( )</code> in Bird overrides <code>void move( )</code> in Animal. <code>void move(int n)</code> in Animal is <b>overloading</b>: same class, another parameter list.",
      "<b>b1.move( )</b> prints I can move and fly (the version of Bird). <b>a1.move( )</b> prints I can move (the version of Animal). Overriding does not change the parent.",
      "<b>b1.move(2)</b> still works: Bird inherits move(int n) from Animal, and it prints I move with 2legs, because the slide leaves no space before legs.",
      "<b>Correction of the slide ‡:</b> as printed the code does not compile, because Animal has only Animal(String s). The line <code>Animal( ) { }</code> is our addition."
     ],
     "code": "class Animal {\n  String name;\n  int num_legs, wings;\n  Animal( ) { }            // added\n  Animal(String s) { name = s; }\n  void move( ) {\n    System.out.println(\"I can move\");\n  }\n  void move(int n) {       // overloading\n    System.out.println(\"I move with \"\n                       + n + \"legs\");\n  }\n}\nclass Bird extends Animal {\n  Bird( ) { name = \"bird\"; num_legs = 2; }\n  void move( ) {           // overriding\n    System.out.println(\"I can move and fly\");\n  }\n  public static void main(String args[]) {\n    Bird b1 = new Bird( );\n    b1.move( );\n    b1.move(2);\n    Animal a1 = new Animal( );\n    a1.move( );\n  }\n}"
    },
    {
     "h": "Overloading vs. overriding",
     "pts": [
      "<b>Method overloading (slide):</b> two or more methods within the <b>same class</b> have the same name, but <b>different</b> parameter types, number, arrangement or all.",
      "<b>Method overriding (slide):</b> two or more methods within a <b>class and its parent class</b>, having the <b>same</b> name, parameter types, number and arrangement. Also the same return type.",
      "<b>Trap 1:</b> same name and <b>same</b> parameters in the <b>same</b> class is neither: it is a compile error.",
      "<b>Trap 2:</b> same name and <b>different</b> parameters in <b>parent and child</b>: by the course definitions it is neither, and the question of the 2021/22 final is answered none of the mentioned. (Real Java calls it overloading, because the child inherits the parent's version ‡.) It is certainly <b>not overriding</b>.",
      "<b>Trap 3:</b> \"Two or more methods with same name and parameters defined in parent and child classes is <b>constructor</b> overriding\" is False: it is <b>method</b> overriding. Constructors are not overridden."
     ],
     "table": [
      [
       "",
       "Overloading",
       "Overriding"
      ],
      [
       "Where",
       "same class",
       "class and its parent class"
      ],
      [
       "Name",
       "same",
       "same"
      ],
      [
       "Parameters",
       "different",
       "the same exactly"
      ],
      [
       "Return type",
       "free, if the parameters differ",
       "the same"
      ],
      [
       "Needs inheritance?",
       "no",
       "yes"
      ],
      [
       "For constructors?",
       "yes",
       "no"
      ],
      [
       "Chosen at",
       "compile time ‡",
       "run time (object type)"
      ]
     ],
     "fig": [
      "oo-versus"
     ],
     "figAt": {
      "oo-versus": 4
     },
     "figH": {
      "oo-versus": "Overloading, overriding, or neither?"
     }
    },
    {
     "h": "Rules for method overriding (course book)",
     "pts": [
      "(1) The <b>argument list</b> should be exactly the same as that of the overridden method. (2) The <b>return type</b> should be the same or a subtype of the return type declared in the original method.",
      "(3) The <b>access level cannot be more restrictive</b> than the overridden method's access level. If the superclass method is public, the overriding method cannot be private or protected.",
      "<b>Rule 3 in code:</b><pre>class Parent {\n  public void show( ) { }\n}\nclass Child extends Parent {\n  void show( ) { }    // error\n}</pre>The child writes no modifier, so its access is narrower than public. <b>Correction:</b> <code>public void show( ) { }</code>. Lecture 6 gives the full table.",
      "(4) Instance methods can be overridden only if they are <b>inherited</b> by the subclass. (5) A method declared <b>final cannot be overridden</b>. (6) A method declared <b>static</b> cannot be overridden but can be <b>re-declared</b>. (Lecture 6 says it as \"static methods are overridden by static methods only\"; use that wording in the exam.)",
      "(7) If a method <b>cannot be inherited</b>, then it cannot be overridden. (8) A subclass in the <b>same package</b> can override any superclass method that is not declared <b>private or final</b>. (9) A subclass in a <b>different package</b> can only override the non-final methods declared <b>public or protected</b>.",
      "(10) An overriding method can throw any <b>unchecked exceptions</b>. It should not throw <b>checked exceptions</b> that are new or broader than the ones declared by the overridden method; it can throw narrower or fewer exceptions. (11) <b>Constructors cannot be overridden.</b>"
     ],
     "table": [
      [
       "Method in the parent",
       "Can the child override it?"
      ],
      [
       "void show( )",
       "yes"
      ],
      [
       "public void show( )",
       "yes, by public only"
      ],
      [
       "final void show( )",
       "no"
      ],
      [
       "private void show( )",
       "no, it is not inherited"
      ],
      [
       "static void show( )",
       "by static only (re-declared)"
      ],
      [
       "constructor",
       "no"
      ]
     ],
     "fig": [
      "oo-overrule"
     ],
     "figAt": {
      "oo-overrule": 4
     },
     "figH": {
      "oo-overrule": "The override rules, compiled"
     }
    },
    {
     "h": "super.method( ) and the reference type",
     "pts": [
      "<b>super has two jobs:</b> <code>super( )</code> calls the parent's <b>constructor</b>; <code>super.move( )</code> calls the <b>superclass version of an overridden method</b>.",
      "<b>Book example (code above):</b> Dog.move( ) first calls super.move( ), then prints its own line. The output is Animals can move, then Dogs can walk and run.",
      "<b>A superclass reference can refer to a subclass object:</b> <code>Animal b = new Dog( );</code> (Animal reference but Dog object). The opposite, <code>Dog d = new Animal( );</code>, does not compile ‡.",
      "<b>Compile time looks at the reference type, run time looks at the object type.</b> b.move( ) compiles because Animal has move( ), then the version of Dog runs, because the object is a Dog.",
      "<b>The bark( ) error:</b><pre>class Animal {\n  public void move( ) { }\n}\nclass Dog extends Animal {\n  public void move( ) { }\n  public void bark( ) { }\n}\nclass TestDog {\n  public static void main(String args[]) {\n    Animal b = new Dog( );\n    b.move( );\n    b.bark( );    // error\n  }\n}</pre><b>Error:</b> cannot find symbol, method bark( ), location class Animal. <b>Reason:</b> b's reference type Animal does not have a method by the name of bark. <b>Correction ‡:</b> <code>Dog b = new Dog( );</code>."
     ],
     "code": "class Animal {\n  public void move( ) {\n    System.out.println(\"Animals can move\");\n  }\n}\nclass Dog extends Animal {\n  public void move( ) {\n    super.move( );   // the parent's version\n    System.out.println(\"Dogs can walk\"\n                       + \" and run\");\n  }\n}\nclass TestDog {\n  public static void main(String args[]) {\n    Animal b = new Dog( );\n    b.move( );\n  }\n}"
    },
    {
     "h": "Dynamic method dispatch and run-time polymorphism",
     "pts": [
      "<b>Definition:</b> dynamic method dispatch is the mechanism by which <b>a call to an overridden method is resolved at run time</b>, rather than compile time.",
      "<b>Why it is important:</b> this is how Java implements <b>run-time polymorphism</b>. Polymorphism lets a general class specify methods common to all of its derivatives, while subclasses define the specific implementation of some or all of them.",
      "<b>The rule:</b> it is the <b>type of the object being referred to</b>, not the type of the reference variable, that determines which version of an overridden method will be executed.",
      "<b>Trace of the program above:</b> r is of type A all the time. r = a runs A's version, r = b runs B's version, r = c runs C's version. If the reference type decided, we would see three calls to A's callme( ).",
      "<b>Remember (book, 5.2):</b> polymorphism is the ability of an object to take on many forms. Its most common use is when a <b>parent class reference is used to refer to a child class object</b>."
     ],
     "table": [
      [
       "Line",
       "Object type",
       "Output of r.callme( )"
      ],
      [
       "r = a;",
       "A",
       "Inside A's callme method"
      ],
      [
       "r = b;",
       "B",
       "Inside B's callme method"
      ],
      [
       "r = c;",
       "C",
       "Inside C's callme method"
      ]
     ],
     "code": "class A {\n  void callme( ) { System.out.println(\n    \"Inside A's callme method\"); }\n}\nclass B extends A {\n  void callme( ) { System.out.println(\n    \"Inside B's callme method\"); }\n}\nclass C extends A {\n  void callme( ) { System.out.println(\n    \"Inside C's callme method\"); }\n}\nclass Dispatch {\n  public static void main(String args[]) {\n    A a = new A( );\n    B b = new B( );\n    C c = new C( );\n    A r;\n    r = a;  r.callme( );\n    r = b;  r.callme( );\n    r = c;  r.callme( );\n  }\n}",
     "fig": [
      "oo-dispatch"
     ],
     "figAt": {
      "oo-dispatch": 3
     },
     "figH": {
      "oo-dispatch": "Variable type against object type"
     }
    },
    {
     "h": "Exam programs: write a child class, find the errors",
     "pts": [
      "<b>Child class program (midterm 2022/23 C, 6 marks):</b> the parent holds the shared attributes and the calculating method. The child has <code>extends</code> and a constructor that puts its parameter into an <b>inherited</b> attribute. Do not declare that attribute again in the child.",
      "<b>Model answer on a new example (code above):</b> a Vehicle has a model and a color (strings), speed and distance (double); get_time returns distance over speed; Truck is a child whose constructor receives its color. It prints red and 2.5.",
      "<b>Checklist for the find-the-errors question with two classes:</b> (1) Does the child use a <b>private</b> member of the parent? (2) Does the parent have an <b>empty constructor</b> if the child does not call super(...)? Is it private? (3) Does an overriding method have <b>narrower access</b> or another return type? (4) More than one class after extends? (5) Is the parent class <b>final</b>? Then it cannot be extended. (6) Are the two classes in <b>different packages</b>? Then the members and the constructor of the parent that the child uses must be public or protected, and the import must match (Lecture 5). (7) Spelling: String, extends, capital letters, new with parentheses.",
      "<b>Write each error as the doctors' table does:</b> the error line, the reason, the correction. Then the output after correction, and the class diagram if asked.",
      "<b>Trace the output in this order:</b> parent constructor, child constructor body, then the lines of main one by one. An attribute nobody set prints null, 0 or 0.0. <b>void Student( ) is not a constructor</b>, so new does not run it."
     ],
     "code": "class Vehicle {\n  String model, color;\n  double speed, distance;\n\n  double get_time(double d, double s) {\n    return d / s;\n  }\n}\nclass Truck extends Vehicle {\n  Truck(String c) { color = c; }\n\n  public static void main(String args[]) {\n    Truck t1 = new Truck(\"red\");\n    System.out.println(t1.color);\n    System.out.println(\n      t1.get_time(200, 80));\n  }\n}"
    }
   ],
   "cards": [
    [
     "What is inheritance?",
     "A mechanism where you can derive a class from another class, for a hierarchy of classes that share a set of attributes and methods."
    ],
    [
     "Superclass and subclass: the other names",
     "Superclass = parent class. Subclass (the derived class) = child class."
    ],
    [
     "How many classes can a Java class extend?",
     "Only one. It can implement one or more interfaces."
    ],
    [
     "Which keyword applies inheritance?",
     "extends: class Child extends Parent"
    ],
    [
     "What is the class Object?",
     "The root of all inheritance hierarchies. A class with no extends implicitly extends Object. It is the only class that does not extend another class."
    ],
    [
     "Benefits of inheritance (4)",
     "(1) Code reusability. (2) One superclass can be used for a number of subclasses. (3) Avoids duplicity and data redundancy. (4) Avoids space complexity and time complexity."
    ],
    [
     "Which constructor runs first when a child object is created?",
     "The constructor of the parent, automatically. Then the body of the child constructor."
    ],
    [
     "What does super( ) do?",
     "It calls the constructor of the parent class. It is written as the first line of the child constructor, and it can carry arguments: super(s);"
    ],
    [
     "The parent has only Animal(String s). What must the child do?",
     "Write super(\"...\"); in its constructor, or add an empty constructor Animal( ) { } to the parent. Otherwise: compile error."
    ],
    [
     "What does super.move( ) do?",
     "It invokes the superclass version of the overridden method move( )."
    ],
    [
     "Does the child inherit ALL methods and properties?",
     "No. Private members are not inherited, and constructors are not inherited."
    ],
    [
     "Types of inheritance in Java",
     "By classes: single, multilevel, hierarchical. Multiple and hybrid: through interface only."
    ],
    [
     "IS-A and HAS-A",
     "IS-A = inheritance (Dog IS-A Animal). HAS-A = aggregation, an attribute whose type is another class (Van HAS-A Speed)."
    ],
    [
     "instanceof",
     "An operator that checks whether an object IS-A type of a class. It gives true or false."
    ],
    [
     "Method overriding",
     "Two or more methods within a class and its parent class, having the same name, parameter types, number and arrangement, and the same return type."
    ],
    [
     "Overloading vs. overriding",
     "Overloading: same class, same name, different parameters. Overriding: parent and child, same name, same parameters, same return type."
    ],
    [
     "Methods that cannot be overridden",
     "final methods, private methods (not inherited) and constructors. A static method can only be re-declared."
    ],
    [
     "Access rule in overriding",
     "The access level cannot be more restrictive than that of the overridden method: public can be overridden by public only."
    ],
    [
     "Dynamic method dispatch",
     "The mechanism by which a call to an overridden method is resolved at run time rather than compile time. The type of the object decides, not the type of the reference."
    ],
    [
     "Animal b = new Dog( ); why is b.bark( ) an error?",
     "At compile time Java checks the reference type. Animal has no method bark( ), so: cannot find symbol."
    ]
   ],
   "qa": [
    [
     "Differentiate between method overloading and method overriding. Support your answer with java code examples.",
     "Method overloading: two or more methods within the same class have the same name, but different parameter types, number, arrangement or all.\nMethod overriding: two methods defined in parent and child classes, having the same name, parameter types, number and arrangement. Also they have the same return type.\n\nclass Shapes {                // overloading\n  double calc_area(double radius) {\n    return 3.14 * radius * radius;\n  }\n  double calc_area(double w, double h) {\n    return w * h;\n  }\n}\nclass Parent {\n  void method( ) {\n    System.out.println(\"Parent\");\n  }\n}\nclass Child extends Parent {  // overriding\n  void method( ) {\n    System.out.println(\"Child\");\n  }\n}\n\nNote: the sheet adds that overloading may differ in return type. That is allowed only when the parameters differ too; a different return type alone is a compile error.",
     "Revision sheet, Essay 12"
    ],
    [
     "What is method overriding? Create examples to clarify your answer.",
     "Method overriding is two or more methods within a class and its parent class, having the same name, parameter types, number and arrangement, and the same return type. The child class redefines the method of its parent to give a behavior specific to it.\n\nclass Device {\n  void start( ) {\n    System.out.println(\"Device on\");\n  }\n}\nclass Printer extends Device {\n  void start( ) {        // overriding\n    System.out.println(\"Printer ready\");\n  }\n  public static void main(String args[]) {\n    Device d = new Device( );\n    d.start( );\n    Printer p = new Printer( );\n    p.start( );\n  }\n}\n\nOutput: Device on, Printer ready. The object of the parent uses the original version and the object of the child uses the new version.",
     "Revision Sheet 1, Essay 3"
    ],
    [
     "Define inheritance with a Java example, and state its benefits.",
     "Inheritance is a mechanism where you can derive a class from another class, for a hierarchy of classes that share a set of attributes and methods. The original class is the superclass (parent) and the derived class is the subclass (child). It is achieved by the keyword extends.\n\nclass Parent {\n  int x;\n}\nclass Child extends Parent {\n  Child( ) { x = 100; }\n}\n\nBenefits: (1) frequent use of code written once, i.e. code reusability; (2) one superclass can be used for the number of subclasses in a hierarchy; (3) it avoids duplicity and data redundancy; (4) it is used to avoid space complexity and time complexity."
    ],
    [
     "Create a class Course with title and room (strings), hours and fee (double) and a method get_cost that returns the result of multiplying hours by price per hour. Create a child class OnlineCourse whose constructor receives the title as a parameter and initializes the title attribute by it. Test it in main.",
     "class Course {\n  String title, room;\n  double hours, fee;\n\n  double get_cost(double h, double price) {\n    return h * price;\n  }\n}\nclass OnlineCourse extends Course {\n  OnlineCourse(String t) { title = t; }\n\n  public static void main(String args[]) {\n    OnlineCourse c;\n    c = new OnlineCourse(\"Java\");\n    c.fee = c.get_cost(12, 45.5);\n    System.out.println(c.title);\n    System.out.println(c.fee);\n  }\n}\n\nOutput: Java, 546.0. title and get_cost are written once in Course and used by OnlineCourse through inheritance. Do not declare title again in the child."
    ],
    [
     "Trace: what does this program print?\n\nclass Person {\n  String name;\n  int level;\n  Person( ) {\n    name = \"Tom\";\n    System.out.println(\"Person\");\n  }\n}\nclass Student extends Person {\n  double gpa;\n  Student( ) {\n    level = 1;\n    System.out.println(\"Student\");\n  }\n  Student(String s) { name = s; }\n  public static void main(String args[]) {\n    Student s1 = new Student( );\n    Student s2 = new Student(\"Emily\");\n    System.out.println(s1.name+s1.level);\n    System.out.println(s2.name+s2.level);\n    System.out.println(s2.gpa);\n  }\n}",
     "Person\nStudent\nPerson\nTom1\nEmily0\n0.0\n\nnew Student( ) runs Person( ) first and then its own body, so Person and Student are printed. new Student(\"Emily\") also runs Person( ) first (Person is printed again, name = Tom), then name becomes Emily. Its level was never set, so it is 0, and gpa is 0.0."
    ],
    [
     "Find, justify and correct the errors, then state the output:\n\nclass Account {\n  private double balance;\n  Account(double b) { balance = b; }\n  public void print( ) {\n    System.out.println(\"B = \" + balance);\n  }\n}\nclass Saving extends Account {\n  Saving( ) { balance = 500; }\n  void print( ) {\n    System.out.println(\"S = \" + balance);\n  }\n  public static void main(String args[]) {\n    Saving s = new Saving( );\n    s.print( );\n  }\n}",
     "Error 1: balance is used in Saving. Reason: it has private access modifier in Account, so the child cannot access it. Correction: public double balance; (or protected).\nError 2: Saving( ) has no parent constructor to call. Reason: Account has only Account(double b), so the automatic super( ) finds nothing. Correction: add Account( ) { } (or write super(500); as the first line).\nError 3: void print( ) in Saving. Reason: the parent method is public, and an overriding method cannot have more restrictive access. Correction: public void print( ).\n\nCorrected code:\n\nclass Account {\n  public double balance;\n  Account( ) { }\n  Account(double b) { balance = b; }\n  public void print( ) {\n    System.out.println(\"B = \" + balance);\n  }\n}\nclass Saving extends Account {\n  Saving( ) { balance = 500; }\n  public void print( ) {\n    System.out.println(\"S = \" + balance);\n  }\n  public static void main(String args[]) {\n    Saving s = new Saving( );\n    s.print( );\n  }\n}\n\nOutput: S = 500.0"
    ],
    [
     "What are the types of inheritance in Java? Give an example of each type.",
     "By classes there are three types:\n1) Single: class B extends A.\n2) Multilevel: class Mammal extends Animal, class Dog extends Mammal.\n3) Hierarchical: class Mammal extends Animal, class Reptile extends Animal.\nMultiple and hybrid inheritance are supported through interface only. class Dog extends Animal, Mammal { } is illegal, but a class can extend one class and implement one or more interfaces."
    ],
    [
     "State the two uses of the keyword super, with code.",
     "1) super( ) calls the constructor of the parent class. It is the first line of the child constructor:\nBird( ) { super(\"bird\"); }\n2) super.method( ) calls the superclass version of an overridden method:\npublic void move( ) {\n  super.move( );\n  System.out.println(\"Dogs can walk and run\");\n}\nWith Animal's move( ) printing Animals can move, the call prints both lines, the parent's line first."
    ],
    [
     "What is dynamic method dispatch? Explain with Animal b = new Dog( );",
     "It is the mechanism by which a call to an overridden method is resolved at run time, rather than compile time. b is an Animal reference that refers to a Dog object. At compile time Java checks that Animal has the method. At run time the JVM looks at the type of the object and runs the version of Dog. So b.move( ) runs the method in Dog, while b.bark( ) does not compile because Animal has no bark( ). This is how Java implements run-time polymorphism."
    ]
   ],
   "quiz": [
    {
     "q": "Which feature of OOP indicates code reusability?",
     "o": [
      [
       "Encapsulation",
       "Encapsulation hides the data and protects it. It is not about using the same code again."
      ],
      [
       "Inheritance",
       "Correct. The first benefit on the slide is frequent use of code written once, i.e. code reusability."
      ],
      [
       "Polymorphism",
       "Polymorphism is the ability of different objects to respond to the same request, each in its own way."
      ],
      [
       "Abstraction",
       "Abstraction filters out the extraneous properties and keeps the needed ones."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22 · Revision sheet"
    },
    {
     "q": "The keyword extends is used to achieve the following",
     "o": [
      [
       "Encapsulation",
       "Encapsulation is achieved by access modifiers such as private, not by extends."
      ],
      [
       "Inheritance",
       "Correct. extends identifies the class that your subclass extends: class Child extends Parent."
      ],
      [
       "Polymorphism",
       "Polymorphism is achieved by overloading and overriding methods. extends itself makes the parent and child."
      ],
      [
       "Abstraction",
       "Declaring only the needed attributes, such as String name; is abstraction. No keyword extends is needed."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Form B · Revision sheet"
    },
    {
     "q": "The following keyword is used to apply inheritance",
     "o": [
      [
       "static",
       "static makes a member belong to the class itself and not to each object."
      ],
      [
       "final",
       "final does the opposite: a final class cannot be inherited."
      ],
      [
       "abstract",
       "abstract marks a class or method without a full body. The child still needs extends."
      ],
      [
       "extends",
       "Correct. class Mobiles extends Electrical_Devices is the lecture example."
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24 Form A, Exam 2021/22 · Revision sheet"
    },
    {
     "q": "Which of the following means redefinition of the same method of a parent class in a child class",
     "o": [
      [
       "overloading",
       "Overloading is several methods with the same name and different parameters in the same class."
      ],
      [
       "overhead",
       "Overhead is extra cost in time or memory. It is not a term for methods in a child class."
      ],
      [
       "overriding",
       "Correct. The child writes the same method again: same name, parameters and return type."
      ],
      [
       "none of the mentioned",
       "The right name is in the list: this is the definition of method overriding."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "When an object is created of a child class, the ……… is called first.",
     "o": [
      [
       "constructor of the child",
       "Its body runs second. Before it, Java calls the constructor of the parent automatically."
      ],
      [
       "println( )",
       "println runs only where it is written. Creating an object does not call it."
      ],
      [
       "constructor of the parent",
       "Correct. The slide says: constructor of the parent is called automatically."
      ],
      [
       "none of the mentioned",
       "The constructor of the parent is in the list, so there is a right choice."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 Second Term · Revision sheet"
    },
    {
     "q": "Inheritance is achieved in Java using extends keyword",
     "o": [
      [
       "True",
       "Correct. You use the keyword extends to identify the class that your subclass extends."
      ],
      [
       "False",
       "No other keyword derives a class from a class. implements is for interfaces."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Form A · Revision sheet"
    },
    {
     "q": "Inheritance allows the child class to inherit ALL methods and properties of the parent class?",
     "o": [
      [
       "True",
       "The word ALL makes it wrong: private attributes and methods are not inherited by the child."
      ],
      [
       "False",
       "Correct. The child gets everything except the private properties of the superclass."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Form B · Revision sheet"
    },
    {
     "q": "Two or more methods with same name and parameters defined in parent and child classes is constructor overriding",
     "o": [
      [
       "True",
       "The description fits method overriding. A constructor is not inherited, so it cannot be overridden."
      ],
      [
       "False",
       "Correct. It is method overriding, and there is nothing called constructor overriding in Java."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "What is the output of this program?<pre>class Tool {\n  int w = 3;\n  Tool( ) { w = 10; }\n}\nclass Saw extends Tool {\n  Saw( ) { w = w + 4; }\n  Saw(int k) { w = w * k; }\n  public static void main(String args[]) {\n    Saw a = new Saw( );\n    Saw b = new Saw(2);\n    System.out.println(a.w + \" \" + b.w);\n  }\n}</pre>",
     "o": [
      [
       "14 20",
       "Correct. Tool( ) runs first in both cases and sets w = 10, then 10 + 4 = 14 and 10 * 2 = 20."
      ],
      [
       "7 6",
       "This forgets the parent constructor, which changes the 3 to 10 before the child body runs."
      ],
      [
       "14 6",
       "The parent constructor is called for Saw(int k) too, not only for the empty constructor."
      ],
      [
       "14 28",
       "a and b are two objects. b starts from its own 10 and does not see the 14 of a."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is wrong in this code?<pre>class Car {\n  String color;\n  Car(String c) { color = c; }\n}\nclass Taxi extends Car {\n  int number;\n  Taxi(int n) { number = n; }\n}</pre>",
     "o": [
      [
       "Taxi must declare the attribute color again",
       "color is inherited from Car. Declaring it again is not needed and would not remove the error."
      ],
      [
       "A child cannot have a constructor with a parameter",
       "It can: Mobiles(float v1) in the lecture is a child constructor with a parameter."
      ],
      [
       "The word extends must be implements",
       "implements is used for interfaces. Car is a class, so extends is right."
      ],
      [
       "Car has no empty constructor for the automatic super( )",
       "Correct. Write super(\"yellow\"); first in Taxi(int n), or add Car( ) { } to Car."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the output of this program?<pre>class Emp {\n  double pay( ) { return 1000; }\n}\nclass Boss extends Emp {\n  double pay( ) {\n    return super.pay( ) + 500;\n  }\n  public static void main(String args[]) {\n    Emp e = new Boss( );\n    System.out.println(e.pay( ));\n  }\n}</pre>",
     "o": [
      [
       "1000.0",
       "The reference is Emp but the object is a Boss, so the version of Boss runs."
      ],
      [
       "1500.0",
       "Correct. Boss.pay( ) runs, super.pay( ) gives 1000 from the parent, and 500 is added."
      ],
      [
       "500.0",
       "super.pay( ) returns 1000 and it is part of the sum, so it cannot be ignored."
      ],
      [
       "1500",
       "The value is right but the method returns double, so Java prints 1500.0."
      ]
     ],
     "a": 1
    },
    {
     "q": "Class <code>Cat</code> is written as <code>class Cat { }</code> with no extends. What is true?",
     "o": [
      [
       "It has no parent at all",
       "Only the class Object has no parent. Every other class has one."
      ],
      [
       "It does not compile",
       "extends is optional. Many classes in the lectures are written without it."
      ],
      [
       "It implicitly extends the class Object",
       "Correct. If you do not declare a superclass, your class implicitly extends Object."
      ],
      [
       "It extends the class that contains main",
       "main does not make a class a parent. The parent is only the class after extends, or Object."
      ]
     ],
     "a": 2
    },
    {
     "q": "<code>class B extends A</code>, <code>class C extends A</code> and <code>class D extends A</code>. Which type of inheritance is this?",
     "o": [
      [
       "Hierarchical",
       "Correct. Several children have the same one parent, like Mammal and Reptile with Animal."
      ],
      [
       "Multilevel",
       "Multilevel is a chain: C would extend B, and B would extend A."
      ],
      [
       "Multiple",
       "Multiple means one child with several parents. Java supports it through interfaces only."
      ],
      [
       "Hybrid",
       "Hybrid is a mix of types. Here there is only one shape: one parent with many children."
      ]
     ],
     "a": 0
    },
    {
     "q": "The parent class has <code>void print(int n)</code>. Which method in the child class overrides it?",
     "o": [
      [
       "<code>void print( )</code>",
       "The number of parameters is different, so this is not overriding."
      ],
      [
       "<code>void print(double n)</code>",
       "The parameter type is different. Overriding needs the same parameter types."
      ],
      [
       "<code>int print(int n)</code>",
       "The return type int does not fit void, so this line is a compile error in the child."
      ],
      [
       "<code>void print(int k)</code>",
       "Correct. Same name, same parameter type and number, same return type. The parameter name does not matter."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the output of this program?<pre>class Shape {\n  void draw( ) { System.out.print(\"S \"); }\n}\nclass Circle extends Shape {\n  void draw( ) { System.out.print(\"C \"); }\n}\nclass Box extends Shape {\n  public static void main(String args[]) {\n    Shape s = new Circle( );\n    s.draw( );\n    s = new Box( );\n    s.draw( );\n    s = new Shape( );\n    s.draw( );\n  }\n}</pre>",
     "o": [
      [
       "S S S",
       "The object decides, not the reference type Shape. The first object is a Circle and has its own draw( )."
      ],
      [
       "C S S",
       "Correct. Circle overrides draw( ). Box does not, so it uses the version inherited from Shape."
      ],
      [
       "C C S",
       "s now refers to a Box, and Box has no relation to Circle. It inherits draw( ) from Shape."
      ],
      [
       "Compile error, Box has no draw( )",
       "Box inherits draw( ) from Shape, so it can be called without writing it again."
      ]
     ],
     "a": 1
    },
    {
     "q": "What happens with this code?<pre>class Bird {\n  void eat( ) { System.out.print(\"eat\"); }\n}\nclass Duck extends Bird {\n  void swim( ) { System.out.print(\"swim\"); }\n  public static void main(String args[]) {\n    Bird b = new Duck( );\n    b.eat( );\n    b.swim( );\n  }\n}</pre>",
     "o": [
      [
       "It prints eatswim",
       "It would with Duck b = new Duck( ); Here the reference type is Bird, which has no swim( )."
      ],
      [
       "It prints eat, then stops at run time",
       "The check on the reference type is made at compile time, so the program never starts."
      ],
      [
       "Compile error in the line b.swim( );",
       "Correct. The reference type Bird has no method by the name of swim: cannot find symbol."
      ],
      [
       "Compile error in the line Bird b = new Duck( );",
       "This line is right: a superclass reference can refer to a subclass object."
      ]
     ],
     "a": 2
    },
    {
     "q": "With <code>class Dog extends Mammal</code> and <code>class Mammal extends Animal</code>, and <code>Mammal m = new Mammal( );</code>, which expression is <b>false</b>?",
     "o": [
      [
       "<code>m instanceof Dog</code>",
       "Correct. The object is a plain Mammal. A Dog is a Mammal, but not every Mammal is a Dog."
      ],
      [
       "<code>m instanceof Mammal</code>",
       "This is true: the object was created by new Mammal( ), so it is a Mammal."
      ],
      [
       "<code>m instanceof Animal</code>",
       "This is true: Mammal extends Animal, so Mammal IS-A Animal."
      ],
      [
       "<code>m instanceof Object</code>",
       "This is true: Object is the root of all inheritance hierarchies."
      ]
     ],
     "a": 0
    },
    {
     "q": "<code>public void run( )</code> is in the parent class. The child writes <code>void run( )</code>. What is the correct statement?",
     "o": [
      [
       "It is correct overriding",
       "The name and parameters are right, but the access became narrower than public, which is not allowed."
      ],
      [
       "It is overloading",
       "Overloading needs different parameters, and here both lists are empty."
      ],
      [
       "It is an error because the child must not repeat the name",
       "Repeating the name is exactly what overriding does. The error is in the access level."
      ],
      [
       "It is an error because the access is more restrictive",
       "Correct. A public method can be overridden only by a public method, so write public void run( )."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which benefit is <b>not</b> on the slide Benefits of Inheritance?",
     "o": [
      [
       "One superclass can be used for the number of subclasses",
       "This is the second benefit on the slide, about a hierarchy of classes."
      ],
      [
       "It avoids duplicity and data redundancy",
       "This is the third benefit on the slide: shared members are written once."
      ],
      [
       "It protects data from direct access",
       "Correct. Protecting data is the target of encapsulation, not of inheritance."
      ],
      [
       "It is used to avoid space complexity and time complexity",
       "This is the fourth benefit on the slide, in the same words."
      ]
     ],
     "a": 2
    },
    {
     "q": "When an object of a child class is created, the ……… is called first",
     "o": [
      [
       "constructor of the child",
       "The child constructor starts by calling the parent constructor, so its own statements run second."
      ],
      [
       "println( )",
       "println( ) only prints text. It runs only if you write it, and it does not create objects."
      ],
      [
       "constructor of the parent",
       "Correct. The constructor of the parent is called automatically before the body of the child constructor (L4, Mobiles example: \"Constructor of the parent is called automatically\"; sheet MCQ 23)."
      ],
      [
       "none of the mentioned",
       "The constructor of the parent is a correct choice, so none of the mentioned is wrong."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "Inheritance allows child class to get a copy of all attributes and methods of parent class",
     "o": [
      [
       "True",
       "The child inherits the public, protected and (in the same package) default members, but never the private ones, so all makes it False."
      ],
      [
       "False",
       "Correct. Private attributes and methods of the parent are not inherited, so the word all is wrong (L5, private: accessible only within the class; course book p75: all the properties except the private ones; printed key)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Form A"
    },
    {
     "q": "The keyword extends is used to apply the following:",
     "o": [
      [
       "abstraction",
       "Abstraction is shown by the attributes we choose, for example String name; It has no keyword extends."
      ],
      [
       "inheritance",
       "Correct. You use the keyword extends to identify the class that your subclass extends (L4, What is Inheritance?; printed key)."
      ],
      [
       "overloading",
       "Overloading is written by repeating a method with other parameters in one class. No keyword is needed."
      ],
      [
       "None",
       "Inheritance is a correct choice, so None is wrong."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Form B"
    },
    {
     "q": "Inheritance allows the child class to get a copy of methods and properties of the parent class",
     "o": [
      [
       "True",
       "Correct. The child class gets the attributes and methods of its parent (L4, What is Inheritance?). The printed key marks this wording True, because it does not say <b>all</b>. With the word all it is False, since private members are not inherited."
      ],
      [
       "False",
       "Read the wording carefully: the doctors make it False only when the sentence says ALL methods and properties."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 Form B"
    },
    {
     "q": "Overriding is defining two methods with parent and child classes with same name and different parameters",
     "o": [
      [
       "True",
       "The parent and child part is right, but the word different spoils it: different parameters belong to overloading."
      ],
      [
       "False",
       "Correct. In overriding the parameter types, number and arrangement must be the same (L4, Overloading vs. Overriding; printed key)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24 Form B"
    },
    {
     "q": "When an object of a child class is created, constructor of parent class must be called first",
     "o": [
      [
       "True",
       "Correct. The constructor of the parent is called automatically first, then the body of the child constructor runs (L4, Mobiles example; sheet MCQ 23)."
      ],
      [
       "False",
       "The child needs the inherited attributes ready before its own statements, so the order cannot be reversed."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "The following is an example of inheritance:",
     "o": [
      [
       "String name;",
       "This line declares an attribute. It is the slide’s example of abstraction, not of inheritance."
      ],
      [
       "double salary;",
       "This line declares an attribute of type double. No parent class appears in it."
      ],
      [
       "int id;",
       "This line declares an attribute of type int. Inheritance would need the word extends."
      ],
      [
       "None of the mentioned",
       "Correct. Inheritance is written with the keyword extends, as in class Child extends Parent (L4). The three lines are only declarations of attributes, which are examples of abstraction (printed key)."
      ]
     ],
     "a": 3,
     "src": "Midterm 2022/23 Form A"
    },
    {
     "q": "Two methods with the same name and different parameters defined in parent and child classes, this is…….",
     "o": [
      [
       "abstraction",
       "Abstraction is filtering out the extraneous properties of objects. It has nothing to do with two methods."
      ],
      [
       "method overloading",
       "The parameters fit overloading, but the lecture says the methods are defined within the same class. Here they are in two classes. (Java itself calls this an overload in the child ‡.)"
      ],
      [
       "method overriding",
       "The two classes fit overriding, but the parameters must be the same. The 2023/24 midterm key also marks the sentence with different parameters False."
      ],
      [
       "none of the mentioned",
       "Correct. By the course definitions it is neither: overloading must be within the same class, and overriding needs the same parameters (L4, Overloading vs. Overriding). So none of the mentioned. In real Java the child does get an overloaded version, because it inherits the parent method ‡, so ask the doctors if you want to argue for overloading."
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    },
    {
     "q": "………………… is a method to call the constructor of the parent class",
     "o": [
      [
       "extends( )",
       "extends is a keyword written after the class name. It is not a method and has no parentheses."
      ],
      [
       "implements( )",
       "implements is a keyword used with interfaces. It is not a method either."
      ],
      [
       "main ( )",
       "main is where the program starts. It does not call the parent constructor by itself."
      ],
      [
       "super ( )",
       "Correct. super( ) calls the constructor of the parent class and is written as the first line of the child constructor (L4; course book, super keyword and Rectangle example: super(a, b);)."
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    },
    {
     "q": "Two methods with same name and parameters defined in the same class is method overiding",
     "o": [
      [
       "True",
       "The same name and parameters fit overriding, but the place is wrong: it must be a parent and a child, not the same class."
      ],
      [
       "False",
       "Correct. Overriding is between a class and its parent class (L4). Two methods with the same name and the same parameters in one class are a compile error."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 5,
   "title": "Access Modifiers: public, private, protected and default",
   "notes": [
    {
     "h": "What an access modifier is: the four levels",
     "pts": [
      "<b>Modifiers</b> are keywords that you add to definitions to change their meanings. Java provides a number of <b>access modifiers</b> to set access levels for classes, variables, methods and constructors.",
      "The four access modifiers of the lecture are <b>public, private, protected and default (friendly)</b>. From the most restrictive to the widest:<br><span class=\"ltr\">private → default → protected → public</span>",
      "Access is always a question about <b>place</b>: is the code that uses the member inside the same class, in the same package, in a subclass, or in any class of another package?"
     ],
     "table": [
      [
       "Access level (book)",
       "How you write it",
       "Can be given to"
      ],
      [
       "Visible to the world",
       "<code>public</code>",
       "classes, attributes, constructors, methods"
      ],
      [
       "Visible to the package and all subclasses",
       "<code>protected</code>",
       "variables, methods, constructors (not a class)"
      ],
      [
       "Visible to the package, the default",
       "nothing: no modifiers are needed",
       "classes, variables, methods, constructors"
      ],
      [
       "Visible to the class only",
       "<code>private</code>",
       "variables, methods, constructors (not a top level class)"
      ]
     ],
     "fig": [
      "oo-doors"
     ],
     "figAt": {
      "oo-doors": 2
     },
     "figH": {
      "oo-doors": "Four modifiers, five places: which doors are open?"
     }
    },
    {
     "h": "public",
     "pts": [
      "<b>public</b> is given to:<br>Classes: <code>public class Test{ }</code><br>Attributes: <code>public int x;</code><br>Constructors: <code>public Test( ) { }</code><br>Methods: <code>public void method( ) { }</code>",
      "The public access modifier has the <b>widest scope</b> among all other access modifiers.",
      "Classes, methods or data members declared as public are <b>accessible from everywhere</b> in the program. There is <b>no restriction</b> on the scope of a public data member.",
      "<b>Example of the lecture:</b> class A is in package p1, and class B in package p2 uses it. <b>First file:</b><pre>package p1;\npublic class A\n{\n  public void display()\n  {\n    System.out.println(\"I'm a public\"\n      + \" method in a public class\");\n  }\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*;\nclass B\n{\n  public static void main(String args[])\n  {\n    A obj = new A();\n    obj.display();\n  }\n}</pre>",
      "Output (we ran it): <pre>I'm a public method in a public class</pre>It works because <b>both</b> the class A and its method display( ) are public, and B wrote <code>import p1.*;</code>.",
      "From the book: if the public class is in a different package, it still needs to be <b>imported</b>. All public methods and variables of a class are inherited by its subclasses."
     ]
    },
    {
     "h": "private",
     "pts": [
      "The private access modifier is specified using the keyword <b>private</b>. The methods or data members declared as private are accessible <b>only within the class in which they are declared</b>.",
      "<b>Any other class of the same package will not be able</b> to access these members. A subclass cannot either: this is why private attributes of a parent can never be used directly in the child.",
      "<b>Top level classes can not be declared as private</b>, because private means \"only visible within the enclosing class\", and a top level class has no enclosing class around it.",
      "<b>Example of the lecture</b> (its comment says \"using class from different package\", but both classes are in the same package p1 ‡, and it still fails):<pre>package p1;\nclass A\n{\n  private void display()\n  {\n    System.out.println(\"private method\");\n  }\n}\nclass B\n{\n  public static void main(String args[])\n  {\n    A obj = new A();\n    // trying to access a private\n    // method of another class\n    obj.display();\n  }\n}</pre>",
      "This code displays an error:<pre>error: display() has private access in A\n    obj.display();</pre>To correct it, give display( ) any wider modifier (default, protected or public)."
     ]
    },
    {
     "h": "Reaching private data: getter and setter methods",
     "pts": [
      "From the book: private is the <b>most restrictive</b> access level. Using it is the main way that an object <b>encapsulates</b> itself and hides data from the outside world.",
      "Variables declared private can be accessed outside the class <b>if public getter methods are present</b> in the class.",
      "<b>Example of the book:</b><pre>public class Logger\n{\n  private String format;\n  public String getFormat( )\n  { return this.format; }\n  public void setFormat(String format)\n  { this.format = format; }\n}</pre>There is no way for other classes to retrieve or set <code>format</code> directly. <b>getFormat( )</b> returns its value and <b>setFormat(String)</b> sets its value.",
      "Inside its own class a private member is used normally. Example (we ran it, output <code>70.0</code>):<pre>class Account\n{\n  private double balance = 50;\n  public void add(double x)\n  { balance = balance + x; }\n  public double getBalance( )\n  { return balance; }\n}\nclass T\n{\n  public static void main(String args[])\n  {\n    Account a = new Account( );\n    a.add(30);\n    a.add(-10);\n    System.out.println(a.getBalance( ));\n  }\n}</pre>"
     ],
     "fig": [
      "oo-gate"
     ],
     "figAt": {
      "oo-gate": 3
     },
     "figH": {
      "oo-gate": "A private field behind two public methods"
     }
    },
    {
     "h": "protected",
     "pts": [
      "protected is given to: <b>variables, methods, and constructors</b>.",
      "Variables, methods, and constructors which are declared protected in a superclass can be accessed <b>only by the subclasses in other package or any class within the package</b> of the protected members' class.",
      "The protected access modifier <b>cannot be applied to a class</b>. Why? Because protected means \"only visible within the enclosing class and any subclasses\". The compiler says <code>modifier protected not allowed here</code>.",
      "<b>Example of the lecture:</b> B is in another package, but it is a subclass of A.<b>First file:</b><pre>package p1;\npublic class A\n{\n  protected void display()\n  {\n    System.out.println(\n      \"A protected method\");\n  }\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*; // all classes in p1\n// class B is a subclass of A\nclass B extends A\n{\n  public static void main(String args[])\n  {\n    B obj = new B();\n    obj.display();\n  }\n}</pre>",
      "Output (we ran it): <pre>A protected method</pre>If you delete <code>extends A</code>, class B is an unrelated class of another package and the program stops compiling.",
      "<b>Protected members do not need a protected class.</b> In the example the protected method lives in a <b>public</b> class A. (Sheet TF 16)",
      "From the book: protected gives the subclass a chance to use the helper method or variable, while preventing a non-related class from trying to use it.",
      "Inside a child class in <b>another package</b>, a protected member is reached directly by its name or through an object <b>of the child</b>. Through an object <b>of the parent</b> it is refused.",
      "<b>First file:</b><pre>package p1;\npublic class A\n{\n  protected int x = 5;\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*;\nclass B extends A\n{\n  public static void main(String args[])\n  {\n    B b = new B( );\n    b.x = 7;      // line 1\n    A a = new A( );\n    a.x = 9;      // line 2\n  }\n}</pre>Line 1 compiles. Line 2 gives <code>error: x has protected access in A</code>.",
      "Corrections for line 2: make x <b>public</b> in A, or access it with the child's object b.",
      "In the <b>same package</b> there is no such problem: any class may use protected members through any object.",
      "<b>Example of the book:</b> class AudioPlayer has <code>protected boolean openSpeaker(Speaker sp)</code>. If it were <b>private</b>, no class other than AudioPlayer could use it. If it were <b>public</b>, all the outside world could use it. The intention is to expose it to the subclass (StreamingAudioPlayer), so <b>protected</b> is chosen. In the book's printed code the child has no <code>extends AudioPlayer</code> and its openSpeaker has no modifier; with extends, that would not compile, so write <code>protected</code> or <code>public</code> there ‡.",
      "The book adds the rules for interfaces: <b>protected cannot be applied to a class or an interface</b>, the methods and fields <b>inside</b> an interface cannot be declared protected, and an interface (like a class) cannot be private."
     ],
     "fig": [
      "oo-protobj"
     ],
     "figAt": {
      "oo-protobj": 10
     },
     "figH": {
      "oo-protobj": "protected: whose object are you using?"
     }
    },
    {
     "h": "default (friendly)",
     "pts": [
      "When <b>no access modifier is specified</b> for a class, method or data member, it is said to be having the <b>default</b> access modifier by default.",
      "Members, classes or methods having default access modifier are accessible <b>only within the same package</b>.",
      "<b>friendly is only a name, not a keyword.</b> You never type friendly (or default) before a class: you leave the place empty. <code>friendly class Person{ }</code> does not compile.",
      "<b>Example of the lecture:</b> Test has default access in p1, and TestNew in p2 tries to use it.<b>First file:</b><pre>package p1;\n// class Test has default access\nclass Test\n{\n  void display()\n  {\n    System.out.println(\"Hello World!\");\n  }\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*;\nclass TestNew\n{\n  public static void main(String args[])\n  {\n    // class Test is from package p1\n    Test obj = new Test();\n    obj.display();\n  }\n}</pre>",
      "<b>Output: Compile time error.</b> <code>import</code> does not give permission; it only shortens the name. If TestNew were in package p1 too, it would print <code>Hello World!</code> (we ran both).",
      "Examples from the book: <code>String version =\"1.5.1\";</code> and <code>boolean processOrder( ) { return true; }</code> are both default. In an interface it is different: its fields are implicitly public static final and its methods are by default public."
     ],
     "fig": [
      "oo-import"
     ],
     "figAt": {
      "oo-import": 4
     },
     "figH": {
      "oo-import": "What does import open? Change one thing and compile"
     }
    },
    {
     "h": "package and import",
     "pts": [
      "A Java <b>package</b> is a group of similar types of classes, interfaces and sub-packages. Two forms: <b>built-in</b> packages (java, lang, awt, javax, swing, net, io, util, sql, etc.) and <b>user-defined</b> packages.",
      "<b>Advantages:</b> (1) it categorizes classes and interfaces so that they can be easily maintained; (2) it provides <b>access protection</b>; (3) it removes <b>naming collision</b>.",
      "The keyword <b>package</b> creates a package. It is the first statement of the file. ‡ Example of the book, output <code>Welcome to package</code>:<pre>package mypack;\npublic class Simple\n{\n  public static void main(String args[])\n  {\n    System.out.println(\n      \"Welcome to package\");\n  }\n}</pre>",
      "Compile without an IDE: <code>javac -d directory javafilename</code>, for example <code>javac -d . Simple.java</code>. The -d switch specifies the destination where to put the generated class file; <b>.</b> means the same directory.",
      "<code>import p1.*;</code> imports all classes in package p1. Without it, B does not know the name A: <code>error: cannot find symbol ... class A</code>.",
      "Java is <b>case sensitive</b>: <code>package Pack1;</code> with <code>import pack1.*;</code> is an error (<code>package pack1 does not exist</code>)."
     ]
    },
    {
     "h": "Summarizing access modifiers: the table to memorise",
     "pts": [
      "Y = accessible, N = not accessible. This is the table of the lecture. We tested every cell with real packages, and the compiler agrees with all of them.",
      "Quick way to remember it: <b>private</b> = my class. <b>default</b> = my package. <b>protected</b> = my package + my children anywhere. <b>public</b> = everywhere.",
      "The book splits the same table into five places. Different package subclass: private No, no modifier No, protected <b>Yes</b>, public Yes. Different package non-subclass: only public is Yes.",
      "The error text tells you the modifier: <code>x has private access in A</code>, <code>x has protected access in A</code>, and for default <code>x is not public in A; cannot be accessed from outside package</code>."
     ],
     "table": [
      [
       "Access modifier",
       "Within the class",
       "Other classes [within the package]",
       "In subclasses [within the package and other packages]",
       "Any class [in other packages]"
      ],
      [
       "public",
       "Y",
       "Y",
       "Y",
       "Y"
      ],
      [
       "protected",
       "Y",
       "Y",
       "Y",
       "N"
      ],
      [
       "default",
       "Y",
       "Y",
       "Same package: Y<br>Other packages: N",
       "N"
      ],
      [
       "private",
       "Y",
       "N",
       "N",
       "N"
      ]
     ],
     "fig": [
      "oo-ynquiz"
     ],
     "figAt": {
      "oo-ynquiz": 1
     },
     "figH": {
      "oo-ynquiz": "Fill the Y / N table from memory"
     }
    },
    {
     "h": "What can a class be? What can a constructor be?",
     "pts": [
      "A class <b>can be</b> public, default, final (and abstract). A class <b>cannot be</b> private, protected or static. This is about normal (top level) classes; a class written inside another class may be private, protected or static ‡.",
      "A <b>public class can be inherited</b> from any package. Only a final class cannot be inherited.",
      "A constructor can be public, protected, default, and it can be overloaded. It cannot be final, static or overridden.",
      "<b>Private constructor:</b> the doctors' answer is that constructors <b>cannot be private</b> (sheet TF 14: False). Write this in the exam. Real Java allows the line itself, but then no other class can create the object or extend the class: <code>Human( ) has private access in Human</code> ‡.",
      "In an exam question, <code>default class Parent{ }</code> means \"a class with no modifier\". If you really type the word default, it does not compile."
     ],
     "table": [
      [
       "Header",
       "Compiles?",
       "Reason"
      ],
      [
       "<code>public class Person{ }</code>",
       "Yes",
       "seen everywhere"
      ],
      [
       "<code>class Person{ }</code>",
       "Yes",
       "default: seen in its package"
      ],
      [
       "<code>final class Person{ }</code>",
       "Yes",
       "but it cannot be inherited"
      ],
      [
       "<code>abstract class Person{ }</code>",
       "Yes",
       "but no object can be created from it"
      ],
      [
       "<code>private class Person{ }</code>",
       "No",
       "modifier private not allowed here"
      ],
      [
       "<code>protected class Person{ }</code>",
       "No",
       "modifier protected not allowed here"
      ],
      [
       "<code>static class Person{ }</code>",
       "No",
       "modifier static not allowed here"
      ]
     ],
     "fig": [
      "oo-wordtest"
     ],
     "figAt": {
      "oo-wordtest": 2
     },
     "figH": {
      "oo-wordtest": "Which word may stand here? Guess, then compile"
     }
    },
    {
     "h": "How to answer: find, justify and correct errors",
     "pts": [
      "Step 1: read the first line of each file. <b>Same package or not?</b> This one fact decides about default and protected.",
      "Step 2: check each class header, then each attribute, constructor and method: write its modifier next to it.",
      "Step 3: go through the second file line by line and ask \"is this member visible here?\". Write a table: <b>Error, Reason, Correction</b>.",
      "Step 4: write the output of the corrected code. A double prints with .0 (<code>20.0</code>); an attribute that nobody gave a value prints its default: <code>null</code> for String, <code>0</code> for int, <code>0.0</code> for double.",
      "Step 5: draw the class diagram of the corrected code: a rectangle with name, attributes, methods. Signs: <b>+</b> public, <b>-</b> private, <b>#</b> protected, no sign for default. Draw the inheritance arrow only if there is extends.",
      "<b>The trap that is not an error:</b> <code>void Human( )</code>. With void it is a regular method, not a constructor. It compiles, nobody calls it, so its values are never stored. Mention this in your answer."
     ],
     "table": [
      [
       "Planted error",
       "Reason to write",
       "Correction"
      ],
      [
       "<code>private / protected / static class X</code>",
       "a class cannot be private, protected or static",
       "<code>class X</code> or <code>public class X</code>"
      ],
      [
       "a private attribute used in another class",
       "it has the private access modifier, so it is seen only inside its class",
       "make it <code>public</code> in its class"
      ],
      [
       "a default attribute used in another package, even by a child",
       "default is accessible only within the same package",
       "make it <code>public</code> (or protected for a child)"
      ],
      [
       "a default constructor <code>Person( )</code> and a child in another package",
       "creating the child calls the parent constructor, which is not visible there",
       "<code>public Person( )</code>"
      ],
      [
       "<code>private Human( )</code>",
       "constructors cannot be private; the child must call it",
       "<code>public Human( )</code>"
      ],
      [
       "<code>x = 100;</code> inside static main",
       "there is no object in main",
       "create an object: <code>t1.x = 100;</code>"
      ],
      [
       "<code>Salary</code> for salary, <code>pack1</code> for Pack1",
       "Java is case sensitive",
       "write the same letters"
      ],
      [
       "a class that extends a <code>final class</code>",
       "final classes cannot be inherited (Lecture 6)",
       "remove final"
      ]
     ],
     "fig": [
      "oo-finderr"
     ],
     "figAt": {
      "oo-finderr": 5
     },
     "figH": {
      "oo-finderr": "Tap the three wrong lines"
     }
    },
    {
     "h": "Solved by the doctors: Human and Student (Revision sheet, Essay 9)",
     "pts": [
      "The code before correction:<b>First file:</b><pre>package Pack;\nclass Human\n{ String name;\n  private double age;\n  private Human( )\n  { name = \"Tom\"; age = 20; }\n}</pre><b>Second file:</b><pre>package Pack;\npublic class Student extends Human\n{ public String Level;\n  void Student( ) { name = \"Emily\"; Level=\"one\"; }\n  public static void main(String args [ ])\n  { Student s1 = new Student( );\n    System.out.println(\"Name = \" + s1.name);\n    System.out.println(\"Level = \" + s1.Level);\n    System.out.println(\"age = \" + s1.age);\n  }\n}</pre>",
      "<b>Output after correction</b> (we ran it):<pre>Name = Tom\nLevel = null\nage = 20.0</pre>The sheet writes age = 20; Java prints 20.0 because age is a double ‡.",
      "<b>Why Tom and null?</b> <code>new Student( )</code> runs Java's ready-made Student constructor, which first calls <code>Human( )</code>: name = Tom, age = 20. <code>void Student( )</code> is a regular method and is never called, so Emily and one are never stored.",
      "<b>Class diagram after correction:</b><pre>+---------------------------+\n|           Human           |\n+---------------------------+\n|   name : String           |\n| + age : double            |\n+---------------------------+\n| + Human( )                |\n+---------------------------+\n             |\n            /_\\\n+---------------------------+\n|         + Student         |\n+---------------------------+\n| + Level : String          |\n+---------------------------+\n|   void Student( )         |\n| + static void             |\n|     main(String [ ])      |\n+---------------------------+</pre>The triangle is at the child, as the lecture draws it. Standard UML puts it at the parent ‡."
     ],
     "table": [
      [
       "Error",
       "Reason",
       "Correction"
      ],
      [
       "<code>private Human( )</code>",
       "Constructors cannot be private",
       "<code>public Human( )</code>"
      ],
      [
       "<code>System.out.println(\"age = \" + s1.age);</code>",
       "Attribute age has private access modifier, it cannot be accessed by Student class",
       "<code>public double age;</code>"
      ]
     ],
     "fig": [
      "oo-newstudent"
     ],
     "figAt": {
      "oo-newstudent": 2
     },
     "figH": {
      "oo-newstudent": "new Student( ), step by step: why Tom and null"
     }
    },
    {
     "h": "Practice code 1: same package, no object in main",
     "pts": [
      "From the class Drive collection (a student's table, checked by us with the compiler):<b>First file:</b><pre>package pack;\nclass Test\n{ protected int x;\n  private int y;\n  int addition(int I, int j)\n  { return i + j; }\n}</pre><b>Second file:</b><pre>package pack;\nclass Test1 extends Test\n{ public static void main(String args[])\n  { x=100;\n    y=30;\n    int z = addition(x , y);\n  }\n}</pre>",
      "<b>After correction</b>, the main method:<pre>Test1 t1 = new Test1();\nt1.x=100;\nt1.y=30;\nint z = t1.addition(t1.x , t1.y);</pre>z is <b>130</b>. The code prints nothing, because it has no println.",
      "The third error (I and i) is not in the original table. The compiler reports <code>cannot find symbol: variable i</code>."
     ],
     "table": [
      [
       "Error",
       "Reason",
       "Correction"
      ],
      [
       "<code>y=30;</code> (and y in the call)",
       "y is private in class Test, so class Test1 cannot use it",
       "in Test: <code>public int y;</code>"
      ],
      [
       "<code>x=100; y=30; addition(x , y);</code>",
       "main is static and there is no object in it, so these attributes and this method cannot be used directly",
       "<code>Test1 t1 = new Test1();</code> then <code>t1.x</code>, <code>t1.y</code>, <code>t1.addition(t1.x , t1.y)</code>"
      ],
      [
       "<code>int addition(int I, int j)</code> with <code>return i + j;</code>",
       "Java is case sensitive: the parameter is I, not i",
       "<code>int addition(int i, int j)</code>"
      ]
     ]
    },
    {
     "h": "Practice code 2: another package",
     "pts": [
      "The code (parameter I already written as i):<b>First file:</b><pre>package pack;\npublic class Test\n{ protected int x;\n  public int y;\n  int addition(int i, int j)\n  { return i + j; }\n}</pre><b>Second file:</b><pre>package pack1;\nimport pack.*;\nclass Test1 extends Test\n{ int z;\n  public static void main(String args[])\n  { Test t = new Test( );\n    Test1 t1 = new Test1( );\n    t1.z = t.addition(t.x , t.y);\n  }\n}</pre>",
      "<code>t</code> is an object of the parent and <code>t1</code> is an object of the child. protected works in the child with <code>t1.x</code>, not with <code>t.x</code>. For <code>addition</code>, even <code>t1.addition</code> fails: default is closed for every other package.",
      "After correction with <code>t1.z = t.addition(t1.x , t.y);</code> z is <b>0</b>: nobody gave x and y values, and an int attribute starts at 0."
     ],
     "table": [
      [
       "Error",
       "Reason",
       "Correction"
      ],
      [
       "<code>t.addition(...)</code>",
       "addition has default access, so it is not accessible from package pack1",
       "in Test: <code>public int addition(int i, int j)</code>"
      ],
      [
       "<code>t.x</code>",
       "x is protected, and in another package it cannot be accessed through an object of the parent class Test",
       "make x <code>public</code>, or use the child's object: <code>t1.x</code>"
      ]
     ]
    },
    {
     "h": "Practice code 4: private class and a parent constructor in the child",
     "pts": [
      "The code:<b>First file:</b><pre>private class Employee\n{ String name;\n  protected int department;\n  public double age;\n  Employee( )\n  { name = \"Sam\"; }\n  protected void my_fun()\n  { System.out.println(name); }\n}</pre><b>Second file:</b><pre>class Manager extends Employee\n{ public int salary;\n  int test;\n  Employee( )\n  { }\n  public static void main(String args[ ])\n  { Manager m1 = new Manager ( );\n    System.out.println(name);\n  }\n}</pre>",
      "For Java, a method with no return type must have the name of its own class. Employee( ) inside Manager is not a constructor of Manager, so the compiler says <code>invalid method declaration; return type required</code>.",
      "The third error is missing in the original table. We compiled the code with only two corrections: <code>non-static variable name cannot be referenced from a static context</code>.",
      "<b>Output after the three corrections:</b> <pre>Sam</pre>The constructor Employee( ) of the parent runs first and stores Sam in m1."
     ],
     "table": [
      [
       "Error",
       "Reason",
       "Correction"
      ],
      [
       "<code>private class Employee</code>",
       "a class can not be private",
       "<code>class Employee</code>"
      ],
      [
       "<code>Employee( )</code> of the child class",
       "the constructor of the parent can not be overridden",
       "<code>void Employee( )</code>, or remove it from the child class"
      ],
      [
       "<code>System.out.println(name);</code> in main",
       "main is static, and name needs an object",
       "<code>System.out.println(m1.name);</code>"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Access modifiers (what for)",
     "Keywords that set access levels for classes, variables, methods and constructors: public, private, protected and default (friendly)."
    ],
    [
     "Order from the most restrictive to the widest",
     "private -> default -> protected -> public"
    ],
    [
     "public: scope",
     "The widest scope. Accessible from everywhere in the program, no restriction."
    ],
    [
     "public: given to",
     "Classes, attributes, constructors, methods."
    ],
    [
     "private: scope",
     "Accessible only within the class in which it is declared. Any other class of the same package cannot access it, and neither can a subclass."
    ],
    [
     "Why can a top level class not be private?",
     "Because private means \"only visible within the enclosing class\"."
    ],
    [
     "protected: given to",
     "Variables, methods, and constructors. Never a class."
    ],
    [
     "protected: scope",
     "Any class within the same package, and the subclasses in other packages."
    ],
    [
     "Why can a class not be protected?",
     "Because protected means \"only visible within the enclosing class and any subclasses\"."
    ],
    [
     "default (friendly)",
     "No access modifier is written. Accessible only within the same package. friendly is a name, not a keyword."
    ],
    [
     "The one place where protected and default differ",
     "A subclass in another package: protected Yes, default No."
    ],
    [
     "A class can be ... / cannot be ...",
     "Can be: public, default, final, abstract. Cannot be: private, protected, static."
    ],
    [
     "How to read a private attribute from another class",
     "Through a public getter method, for example getFormat( ). A public setter method, setFormat(String), changes it."
    ],
    [
     "Java package",
     "A group of similar types of classes, interfaces and sub-packages. Built-in or user-defined."
    ],
    [
     "3 advantages of packages",
     "1) Categorizes classes and interfaces for easy maintenance. 2) Access protection. 3) Removes naming collision."
    ],
    [
     "import p1.*;",
     "Imports all classes in package p1. It does not open default, private or protected members."
    ],
    [
     "Error: x has private access in A",
     "x is private in A and it is used in another class. Correction: public x in A."
    ],
    [
     "Error: x is not public in A; cannot be accessed from outside package",
     "x has default access and it is used from another package."
    ],
    [
     "void Human( ) inside class Human",
     "Compiles. It is a regular method, not a constructor, and nobody calls it automatically."
    ],
    [
     "Class diagram signs",
     "+ public, - private, # protected, no sign for default."
    ]
   ],
   "qa": [
    [
     "Consider two classes in package Pack. Human has: String name; private double age; private Human( ) { name = \"Tom\"; age = 20; }. Student extends Human has: public String Level; void Student( ) { name = \"Emily\"; Level = \"one\"; } and a main that creates s1 = new Student( ) and prints s1.name, s1.Level and s1.age. Find, justify and correct errors, then state the output.",
     "Error 1: private Human( ). Reason: constructors cannot be private (Student must call it). Correction: public Human( ).\nError 2: s1.age. Reason: attribute age has private access modifier, it cannot be accessed by class Student. Correction: public double age;\nOutput: Name = Tom, Level = null, age = 20.0.\nvoid Student( ) is not an error: it is a regular method that nobody calls.",
     "Revision sheet"
    ],
    [
     "Can private attributes of a parent class be accessed by the child class if both classes are in the same package? Explain.",
     "No. A private member is accessible only within the class in which it is declared. The package does not matter, and being a child does not matter. The child can only use public (or protected, default) methods of the parent that read or change the attribute, such as a getter and a setter.",
     "Revision sheet"
    ],
    [
     "Write the table that summarizes the four access modifiers.",
     "Columns: within the class / other classes within the package / subclasses / any class in other packages.\npublic: Y / Y / Y / Y\nprotected: Y / Y / Y / N\ndefault: Y / Y / same package Y, other packages N / N\nprivate: Y / N / N / N"
    ],
    [
     "Why can a top level class not be declared as private or protected?",
     "private means \"only visible within the enclosing class\", and protected means \"only visible within the enclosing class and any subclasses\". A top level class has no enclosing class, so the two words have no meaning for it. The compiler answers: modifier private (protected) not allowed here. A class can be public, default, final or abstract."
    ],
    [
     "Compare protected and default (friendly) access.",
     "Both are accessible within the class and by any class of the same package, and neither is accessible by an unrelated class of another package. The difference: a subclass in another package can access protected members but not default ones. Also, protected is a keyword and cannot be given to a class, while default has no keyword and can be given to a class."
    ],
    [
     "Class Test is written \"class Test { void display( ) { ... } }\" in package p1. Class TestNew in package p2 writes import p1.*; and Test obj = new Test( );. What happens, and how do you correct it?",
     "A compile time error. Test has default access, so it is accessible only within p1, and import does not change that. Correction: public class Test and public void display( ). The other way is to put TestNew in package p1."
    ],
    [
     "What is a Java package? Give its two forms and its advantages.",
     "A package is a group of similar types of classes, interfaces and sub-packages. Forms: built-in packages (java, lang, awt, javax, swing, net, io, util, sql, etc.) and user-defined packages, created with the keyword package. Advantages: it categorizes classes and interfaces so that they can be easily maintained, it provides access protection, and it removes naming collision."
    ],
    [
     "How does the private modifier help to achieve encapsulation? Give an example.",
     "It hides the attribute, so other classes cannot reach it directly and must use public methods.\nclass Account {\n  private double balance;\n  public void add(double x) { balance = balance + x; }\n  public double getBalance( ) { return balance; }\n}\nOther classes call add( ) and getBalance( ) only, so the class controls its own data."
    ]
   ],
   "quiz": [
    {
     "q": "private attributes of a parent class can be accessed by the child class when:",
     "o": [
      [
       "parent and child classes are within the same package",
       "The same package helps default and protected members. private stops at the class itself, so even a neighbour child is refused."
      ],
      [
       "parent and child classes are within the different packages",
       "Another package is even further away. If the same package cannot see it, a different one cannot either."
      ],
      [
       "an object of the parent class is used by the child class",
       "The object does not matter, the place of the code does: javac still says \"has private access in\" the parent."
      ],
      [
       "none of the mentioned",
       "Correct. private members are accessible only within the class in which they are declared, so none of these situations opens them."
      ]
     ],
     "a": 3,
     "src": "Revision sheet"
    },
    {
     "q": "Any class can be protected",
     "o": [
      [
       "True",
       "protected is given to variables, methods and constructors only. Writing it before a normal class gives \"modifier protected not allowed here\"."
      ],
      [
       "False",
       "Correct. The protected access modifier cannot be applied to a class, because it means \"only visible within the enclosing class and any subclasses\"."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "What does this program display?<pre>package p1;\nclass A\n{\n  private void display()\n  {\n    System.out.println(\"private method\");\n  }\n}\nclass B\n{\n  public static void main(String args[])\n  {\n    A obj = new A();\n    // trying to access a private\n    // method of another class\n    obj.display();\n  }\n}</pre>",
     "o": [
      [
       "private method",
       "The text would appear only if display( ) could be called. The call is refused, so the program never runs."
      ],
      [
       "nothing, but it compiles",
       "The problem is found by the compiler, before running. There is no silent run here."
      ],
      [
       "error: display() has private access in A",
       "Correct. display( ) is private in A, and class B is another class, even though both are in p1."
      ],
      [
       "error: class A must be public",
       "A has default access and B is in the same package p1, so B is allowed to use the class A itself."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The two files below are compiled together. What is the output?<b>First file:</b><pre>package p1;\n// class Test has default access\nclass Test\n{\n  void display()\n  {\n    System.out.println(\"Hello World!\");\n  }\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*;\nclass TestNew\n{\n  public static void main(String args[])\n  {\n    // class Test is from package p1\n    Test obj = new Test();\n    obj.display();\n  }\n}</pre>",
     "o": [
      [
       "Compile time error",
       "Correct. Test has default access, so it is accessible only inside p1. TestNew is in p2, and import does not change this."
      ],
      [
       "Hello World!",
       "This is the output only if both classes are in the same package. Here they are in p1 and p2."
      ],
      [
       "null",
       "null is what an empty String attribute prints. Here no attribute is printed and nothing runs."
      ],
      [
       "a run time error only",
       "javac refuses the name Test (\"cannot find symbol\") before any run."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "What is the output of the lecture example of protected?<b>First file:</b><pre>package p1;\npublic class A\n{\n  protected void display()\n  {\n    System.out.println(\n      \"A protected method\");\n  }\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*; // all classes in p1\n// class B is a subclass of A\nclass B extends A\n{\n  public static void main(String args[])\n  {\n    B obj = new B();\n    obj.display();\n  }\n}</pre>",
     "o": [
      [
       "Compile error, because p1 and p2 are different packages",
       "Different packages stop a class that is not a child. B extends A, so protected lets it in."
      ],
      [
       "A protected method",
       "Correct. B is a subclass of A and it calls the inherited method through an object of B."
      ],
      [
       "Compile error, because class A must be protected too",
       "A class can never be protected. A protected method normally lives in a public or default class."
      ],
      [
       "B protected method",
       "The text comes from the println in A, which says \"A protected method\". B does not write a new version."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Which list has everything that can be declared <code>public</code> according to the lecture?",
     "o": [
      [
       "methods and attributes only",
       "These two can be public, but the list is not complete: a class and a constructor can be public as well."
      ],
      [
       "classes and methods only",
       "It leaves out attributes (public int x;) and constructors (public Test( ))."
      ],
      [
       "variables, methods and constructors, but never classes",
       "This is the list of protected. public is allowed for a class: public class Test{ }."
      ],
      [
       "classes, attributes, constructors and methods",
       "Correct. The slide gives one example for each: public class Test, public int x, public Test( ), public void method( )."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which order goes from the most restrictive to the widest access?",
     "o": [
      [
       "private, protected, default, public",
       "protected is wider than default: it adds the subclasses in other packages, so default comes first."
      ],
      [
       "default, private, protected, public",
       "private is the most restrictive level. default already opens the member to the whole package."
      ],
      [
       "private, default, protected, public",
       "Correct. Class only, then package, then package plus subclasses, then everywhere."
      ],
      [
       "public, protected, default, private",
       "These are the right neighbours in the opposite direction: from the widest to the most restrictive."
      ]
     ],
     "a": 2
    },
    {
     "q": "Class A has <code>protected int x;</code>. Class C is in the <b>same package</b> and does not extend A. Can C write <code>new A( ).x</code>?",
     "o": [
      [
       "Yes, because protected members are open to any class within the package",
       "Correct. protected covers the whole package of the class, children or not, plus the subclasses outside it."
      ],
      [
       "No, because C is not a subclass of A",
       "Being a subclass is required only from another package. Inside the same package every class may access it."
      ],
      [
       "Only if x is also static",
       "static makes the attribute shared by all objects. It has nothing to do with who may see it."
      ],
      [
       "Only if C imports the package",
       "Classes of the same package see each other without any import."
      ]
     ],
     "a": 0
    },
    {
     "q": "What happens when these two files are compiled?<b>First file:</b><pre>package p1;\npublic class Animal\n{\n  int legs = 4;\n  public Animal( ) { }\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*;\nclass Cat extends Animal\n{\n  void show( )\n  { System.out.println(legs); }\n}</pre>",
     "o": [
      [
       "They compile, because Cat extends Animal",
       "Being a child in another package is enough for protected, not for default access."
      ],
      [
       "They compile, because of import p1.*;",
       "import lets Cat use the name Animal. The members keep their own access level."
      ],
      [
       "Error, because Animal( ) is public",
       "The public constructor is exactly what Cat needs from another package, so it causes no problem."
      ],
      [
       "Error, because legs has default access",
       "Correct. legs has no modifier, so only package p1 sees it: \"legs is not public in Animal; cannot be accessed from outside package\"."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is printed?<pre>class Account\n{\n  private double balance = 50;\n  public void add(double x)\n  { balance = balance + x; }\n  public double getBalance( )\n  { return balance; }\n}\nclass T\n{\n  public static void main(String args[])\n  {\n    Account a = new Account( );\n    a.add(30);\n    a.add(-10);\n    System.out.println(a.getBalance( ));\n  }\n}</pre>",
     "o": [
      [
       "70.0",
       "Correct. 50 + 30 - 10 = 70, and a double is printed with .0. The private attribute is reached through public methods."
      ],
      [
       "80.0",
       "This forgets the second call a.add(-10), which takes 10 away."
      ],
      [
       "50.0",
       "50 is only the first value. The two add calls change the same private attribute."
      ],
      [
       "a compile error, because balance is private",
       "main never touches balance directly. It uses add( ) and getBalance( ), which are public methods of Account."
      ]
     ],
     "a": 0
    },
    {
     "q": "Class A in p1 is public with a public method. Class B in p2 uses A but forgets <code>import p1.*;</code>. What happens?",
     "o": [
      [
       "It works, because A is public",
       "public gives permission, but the name must still be found. The book says the public class still needs to be imported."
      ],
      [
       "It compiles, but the output is null",
       "Without the import the compiler stops, so there is no output of any kind."
      ],
      [
       "A compile error: cannot find symbol, class A",
       "Correct. The compiler looks for A inside p2 and does not find it. We compiled it and got this message."
      ],
      [
       "A compile error: A has private access",
       "A top level class cannot be private, and here A is public. The missing thing is the import, not the access."
      ]
     ],
     "a": 2
    },
    {
     "q": "An attribute is written <code>double age;</code> in class Human (package Pack1). Student extends Human in package Pack2 and must use age, while unrelated classes of Pack2 must <b>not</b>. Which declaration fits?",
     "o": [
      [
       "<code>private double age;</code>",
       "private closes it for the child as well, in any package."
      ],
      [
       "<code>protected double age;</code>",
       "Correct. A subclass in another package can access it, and a non-related class of another package cannot."
      ],
      [
       "<code>public double age;</code>",
       "This lets Student in, but it also opens age to every unrelated class."
      ],
      [
       "<code>double age;</code> as it is",
       "default is accessible only within Pack1, so Student in Pack2 is refused."
      ]
     ],
     "a": 1
    },
    {
     "q": "The value of a private attribute can be read by another class through a public getter method.",
     "o": [
      [
       "True",
       "Correct. The getter is inside the class, so it can see the attribute, and it is public, so everyone can call it."
      ],
      [
       "False",
       "It is false only for direct access. The book example getFormat( ) returns the private attribute format to other classes."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which class declaration compiles?",
     "o": [
      [
       "<code>static class Person{ }</code>",
       "static is given to methods and attributes. javac: modifier static not allowed here."
      ],
      [
       "<code>private class Person{ }</code>",
       "private means only visible within the enclosing class, and a top level class has none."
      ],
      [
       "<code>friendly class Person{ }</code>",
       "friendly is only the nickname of the default level. It is not a Java keyword."
      ],
      [
       "<code>class Person{ }</code>",
       "Correct. No modifier means default access, which is allowed for a class."
      ]
     ],
     "a": 3
    },
    {
     "q": "When we need to create a class with default access modifier, we write the keyword friendly",
     "o": [
      [
       "True",
       "Friendly is only another name for the default level. If you type it before class, the compiler gives an error."
      ],
      [
       "False",
       "Correct. Default (friendly) means that no access modifier is specified at all (L5, The default (friendly) Access Modifier; sheet TF 17). friendly is not a Java keyword."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "What is the result of the declaration protected class Person{ } ?",
     "o": [
      [
       "compiles correctly",
       "It does not compile. Protected is given only to variables, methods and constructors."
      ],
      [
       "a compilation error",
       "Correct. The protected access modifier cannot be applied to a class (L5, The protected Access Modifier). javac says \"modifier protected not allowed here\"."
      ],
      [
       "must have a constructor",
       "No class must have a written constructor, because Java creates one automatically. The problem here is the word protected."
      ],
      [
       "none of the mentioned",
       "A compilation error is the right description, so none of the mentioned is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Classes can never be private",
     "o": [
      [
       "True",
       "Correct. Top level classes can not be declared as private, because private means only visible within the enclosing class (L5, private Access Modifier). A class written inside another class may be private ‡, but the course speaks of normal classes."
      ],
      [
       "False",
       "A private class could not be used by anything, so Java refuses it: \"modifier private not allowed here\". Public, default and final are allowed."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "All of the following can be access modifiers to a class except…….",
     "o": [
      [
       "public",
       "public class Test{ } is the first example on the public slide."
      ],
      [
       "protected",
       "Correct. The protected access modifier cannot be applied to a class (L5). public, final and default classes are all accepted."
      ],
      [
       "final",
       "final is accepted: a final class compiles, it only cannot be inherited (L6)."
      ],
      [
       "default (no modifier)",
       "default means writing no modifier at all, and most classes in the lectures are written this way."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "What is the result of the attribute declaration protected int x; ?",
     "o": [
      [
       "causes a compilation error",
       "Only a class cannot be protected. An attribute can, and the line passes the compiler."
      ],
      [
       "compiles correctly",
       "Correct. protected can be given to variables, methods and constructors (L5), so the line compiles. As an attribute, x also starts at 0, but that comes from Java’s default values and not from the word protected."
      ],
      [
       "initializes x to zero",
       "x does hold 0 in a new object, like any int attribute, but the statement asks about the modifier: the point is that it compiles. The marked copy chooses compiles correctly too."
      ],
      [
       "none of the mentioned",
       "Compiles correctly is right, so none of the mentioned is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "private access modifier can be used in declaration of classes, methods, constructors and attributes",
     "o": [
      [
       "True",
       "private is fine for methods and attributes, but not for classes. (The doctors also mark \"constructors can be private\" as False.)"
      ],
      [
       "False",
       "Correct. Top level classes can not be declared as private (L5, private Access Modifier). One wrong item in the list makes the sentence False."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "Protected attributes and methods must exist within a protected class",
     "o": [
      [
       "True",
       "If the class had to be protected, no protected member could ever exist, because the compiler refuses a protected class."
      ],
      [
       "False",
       "Correct. A class cannot be protected at all (L5, The protected Access Modifier; sheet TF 16). In the lecture example the protected method display( ) is inside a public class A."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Form C"
    },
    {
     "q": "public classes cannot be inherited",
     "o": [
      [
       "True",
       "In the lecture example A is a public class in p1 and class B in p2 extends it, so public classes are inherited all the time."
      ],
      [
       "False",
       "Correct. A public class can be extended from any package. The class that cannot be inherited is the final class (L5, public; L6, final)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 6,
   "title": "static, final and Overriding with Access Modifiers",
   "notes": [
    {
     "h": "static, final, abstract: modifiers that do not control access",
     "pts": [
      "The slides call them the <b>static access modifier</b> and the <b>final access modifier</b>. The book calls them <b>non-access modifiers</b>, because they do not decide who can see the member. If an exam question says \"access modifiers to a class\", final is counted as allowed and static is not.",
      "The book also lists <b>synchronized</b> and <b>volatile</b>, which are used for threads.",
      "A modifier precedes the rest of the statement, and modifiers can be combined. Examples of the book:<pre>private boolean myFlag;\nstatic final double weeks = 9.5;\nprotected static final int BOXWIDTH = 42;</pre>"
     ],
     "table": [
      [
       "Modifier",
       "Given to",
       "What it does"
      ],
      [
       "<code>static</code>",
       "methods, attributes",
       "one shared memory location for all objects; used without an object"
      ],
      [
       "<code>final</code>",
       "attributes, methods, classes",
       "constant value; no overriding; no inheritance"
      ],
      [
       "<code>abstract</code>",
       "methods, classes",
       "a method without a body; a class that cannot be instantiated"
      ]
     ]
    },
    {
     "h": "static: shared memory, and why main is static",
     "pts": [
      "static is given to: <b>methods</b> and <b>attributes</b>. It is not given to a class: <code>static class Person{ }</code> gives <code>modifier static not allowed here</code>.",
      "The static access modifier gives a <b>shared memory location to all objects</b>.",
      "<b>The main method is static because it can be called without the creation of an object, or before the creation of an object of the class.</b> (The slide says the compiler calls it; really it is the Java interpreter that runs main ‡.)",
      "main must be both <b>public and static</b>: <code>public static void main(String args[ ])</code>. public so that Java can call it from outside the class, static so that no object is needed. <b>void is its return type, not a modifier.</b> main may also be final: it compiles and runs.",
      "From the book: instance variables declared as static are, essentially, <b>global variables</b>. When objects are declared, <b>no copy</b> of a static variable is made; all instances share the same static variable."
     ]
    },
    {
     "h": "The salary example: one shared value",
     "pts": [
      "The core of a real exam code:<pre>class Customer\n{\n  public static double salary;\n  public static void main(String args[])\n  {\n    Customer c1 = new Customer( );\n    c1.salary = 1000;\n    Customer c2 = new Customer( );\n    c2.salary = 2000;\n    System.out.println(c1.salary);\n    System.out.println(c2.salary);\n  }\n}</pre>",
      "Output (we ran it): <pre>2000.0\n2000.0</pre>c1 and c2 share one memory location, so the last value stored is the value of both.",
      "Delete the word static and run again: <code>1000.0</code> then <code>2000.0</code>, because now each object has its own salary.",
      "<b>Counting objects:</b> a static counter increased in the constructor counts all objects. Here it prints 3 (count is shared) and 1 (each object has its own id):<pre>class Student\n{\n  static int count = 0;\n  int id = 0;\n  Student( )\n  { count++; id++; }\n  public static void main(String args[])\n  {\n    Student a = new Student( );\n    Student b = new Student( );\n    Student c = new Student( );\n    System.out.println(c.count);\n    System.out.println(c.id);\n  }\n}</pre>"
     ],
     "table": [
      [
       "After the statement",
       "static: c1.salary / c2.salary",
       "not static: c1.salary / c2.salary"
      ],
      [
       "<code>c1.salary = 1000;</code>",
       "1000.0 (shared)",
       "1000.0 / (c2 not created yet)"
      ],
      [
       "<code>c2 = new Customer( );</code>",
       "1000.0 / 1000.0",
       "1000.0 / 0.0"
      ],
      [
       "<code>c2.salary = 2000;</code>",
       "<b>2000.0 / 2000.0</b>",
       "<b>1000.0 / 2000.0</b>"
      ]
     ],
     "fig": [
      "oo-salary",
      "oo-counter"
     ],
     "figAt": {
      "oo-salary": 2,
      "oo-counter": 3
     },
     "figH": {
      "oo-salary": "One salary or two? The word static decides",
      "oo-counter": "Count the objects with a static attribute"
     }
    },
    {
     "h": "Static methods and the static block (book)",
     "pts": [
      "A static member can be accessed <b>before any objects of its class are created</b>, and without reference to any object. From outside the class use the class name: <span class=\"ltr\"><code>classname.method( )</code></span> and <span class=\"ltr\"><code>classname.variable</code></span>",
      "<b>Example of the book</b> (output <code>a = 42</code> then <code>b = 99</code>):<pre>class StaticDemo\n{\n  static int a = 42;\n  static int b = 99;\n  static void callme( )\n  { System.out.println(\"a = \" + a); }\n}\nclass StaticByName\n{\n  public static void main(String args[])\n  {\n    StaticDemo.callme( );\n    System.out.println(\"b = \"\n      + StaticDemo.b);\n  }\n}</pre>",
      "<b>Methods declared as static have several restrictions:</b><br>(1) They can only call other static methods.<br>(2) They must only access static data.<br>(3) They cannot refer to <code>this</code> or <code>super</code> in any way.<br>This is about direct use. With an object (<code>t.show( )</code>) a static method can use everything ‡.",
      "Wrong, because show( ) is not static:<pre>class T\n{\n  int x = 5;\n  void show( )\n  { System.out.println(x); }\n  public static void main(String args[])\n  {\n    show( );\n  }\n}</pre>javac: <code>non-static method show( ) cannot be referenced from a static context</code>. Correction: <code>T t = new T( ); t.show( );</code>, which prints 5.",
      "<b>Static block:</b> if you need computation to initialize static variables, declare a static block. It gets executed <b>exactly once</b>, when the class is first loaded.<pre>class UseStatic\n{\n  static int a = 3;\n  static int b;\n  static void meth(int x)\n  {\n    System.out.println(\"x = \" + x);\n    System.out.println(\"a = \" + a);\n    System.out.println(\"b = \" + b);\n  }\n  static\n  {\n    System.out.println(\n      \"Static block initialized.\");\n    b = a * 4;\n  }\n  public static void main(String args[])\n  {\n    meth(42);\n  }\n}</pre>",
      "Output (we ran it):<pre>Static block initialized.\nx = 42\na = 3\nb = 12</pre>Order: a is set to 3, the static block prints its message and sets b to a * 4 = 12, then main calls meth(42)."
     ],
     "fig": [
      "oo-staticorder"
     ],
     "figAt": {
      "oo-staticorder": 5
     },
     "figH": {
      "oo-staticorder": "What runs before main? UseStatic step by step"
     }
    },
    {
     "h": "final attributes: constants",
     "pts": [
      "The final access modifier causes the attribute to have a <b>constant value</b>.",
      "final attributes <b>must be initialized</b> and <b>can not be modified</b>.",
      "In the exam <code>final int x;</code> <b>causes a compilation error</b>. Do not choose \"initializes x to zero\": final attributes do not get a default value.",
      "Real Java also accepts <code>final int x;</code> if every constructor gives x its value once. ‡ The course's rule is: initialize it when it is declared, and that is the exam answer.",
      "Constants of the book:<pre>final int FILE_NEW = 1;\nfinal int FILE_OPEN = 2;\nfinal int FILE_SAVE = 3;\nfinal int FILE_SAVEAS = 4;\nfinal int FILE_QUIT = 5;</pre>The rest of the program can use them without fear that a value has been changed. Constants are usually written in capital letters."
     ],
     "table": [
      [
       "Code",
       "Result"
      ],
      [
       "<code>final int x = 100;</code>",
       "Correct"
      ],
      [
       "<code>final int x;</code>",
       "Error: x is not initialized"
      ],
      [
       "<code>final int x = 30;</code> then <code>x = 50;</code>",
       "Error: cannot assign a value to final variable x"
      ]
     ]
    },
    {
     "h": "final methods and final classes",
     "pts": [
      "<b>final methods can not be overridden, but can be overloaded</b> by final or non-final methods.",
      "<b>Overriding a final method fails</b> (book example):<pre>class A\n{\n  final void meth( )\n  { System.out.println(\n      \"This is a final method.\"); }\n}\nclass B extends A\n{\n  void meth( )\n  { System.out.println(\"Illegal!\"); }\n}</pre>",
      "<b>Overloading a final method works.</b> The parameters are different, so these are different methods:<pre>class A\n{\n  final void meth( )\n  { System.out.println(\"no value\"); }\n  final void meth(int i)\n  { System.out.println(\"int \" + i); }\n  void meth(String s)\n  { System.out.println(\"text \" + s); }\n}\nclass B extends A\n{\n  void meth(double d)\n  { System.out.println(\"double \" + d); }\n  public static void main(String args[])\n  {\n    B b = new B( );\n    b.meth( );\n    b.meth(4);\n    b.meth(\"hi\");\n    b.meth(2.5);\n  }\n}</pre>",
      "Output (we ran it):<pre>no value\nint 4\ntext hi\ndouble 2.5</pre>",
      "<b>final classes can NOT be inherited:</b><pre>final class A\n{ }\nclass B extends A   // ERROR\n{ }</pre>A final class still compiles, and you can create objects from it. Only extends is refused.",
      "From the book: declaring a class as final implicitly declares <b>all of its methods</b> as final too. It is <b>illegal</b> to declare a class both abstract and final, since an abstract class relies upon its subclasses.",
      "The book adds: final methods can give a performance enhancement, because a call can be resolved at compile time (<b>early binding</b>), while normal calls are resolved at run time (<b>late binding</b>)."
     ],
     "table": [
      [
       "final on",
       "Effect",
       "Compiler message if you break it"
      ],
      [
       "an attribute",
       "constant value",
       "cannot assign a value to final variable x"
      ],
      [
       "a method",
       "cannot be overridden (can be overloaded)",
       "meth( ) in B cannot override meth( ) in A; overridden method is final"
      ],
      [
       "a class",
       "cannot be inherited",
       "cannot inherit from final A"
      ]
     ],
     "fig": [
      "oo-final",
      "oo-binding"
     ],
     "figAt": {
      "oo-final": 4,
      "oo-binding": 6
     },
     "figH": {
      "oo-final": "final on an attribute, a method, a class: what still compiles?",
      "oo-binding": "Early and late binding: type of the variable, type of the object"
     }
    },
    {
     "h": "Overriding with respect to access modifiers",
     "pts": [
      "The rule in one line: <span class=\"ltr\">private → default → protected → public</span>The child may keep the same access or move to the <b>right</b> (wider). It may never move to the left (narrower).",
      "We compiled all 16 combinations; the compiler agrees with every cell. When you narrow the access it says:<pre>print( ) in Child cannot override\nprint( ) in Parent\nattempting to assign weaker access\nprivileges; was protected</pre>",
      "<b>Trap:</b> leaving the word out is not neutral. If the parent has <code>protected void print( )</code> and the child writes <code>void print( )</code>, the child is default, which is narrower: error.",
      "<b>private in the parent:</b> the slide says it can be overridden by all four. Learn this for the exam. In real Java a private method is not inherited, so the child's method is a <b>new</b> method and not an override; <code>@Override</code> above it is refused ‡. The book says the same: private methods are not inherited at all, so there is no rule for them.",
      "The book's other rules: methods declared public in a superclass also must be public in all subclasses; methods declared protected must either be protected or public in subclasses, they cannot be private. (The book's line that a method with no modifier \"can be declared more private in subclasses\" is wrong: default to private does not compile ‡.)"
     ],
     "table": [
      [
       "Method in the parent",
       "Can be overridden in the child by",
       "Refused"
      ],
      [
       "private",
       "private, default, protected, public (slide rule)",
       "nothing"
      ],
      [
       "default",
       "default, protected, public",
       "private"
      ],
      [
       "protected",
       "protected, public",
       "private, default"
      ],
      [
       "public",
       "public only",
       "private, default, protected"
      ]
     ],
     "fig": [
      "oo-override16"
     ],
     "figAt": {
      "oo-override16": 1
     },
     "figH": {
      "oo-override16": "Parent and child: test all 16 combinations"
     }
    },
    {
     "h": "\"Show all possible ways to override the method\"",
     "pts": [
      "Keep the <b>same name, same parameters and same return type</b>, and change only the access modifier. Write one line for each allowed level.",
      "<code>int mine( )</code> has default access, so it can be overridden by <code>int mine( )</code>, <code>protected int mine( )</code> and <code>public int mine( )</code>: all of them.",
      "<code>protected void method(int i)</code> does <b>not</b> override <code>protected void method( )</code>: the parameters are different, so it is overloading."
     ],
     "table": [
      [
       "Parent method",
       "All ways in the child",
       "How many"
      ],
      [
       "<code>void def_method( ) { }</code>",
       "<code>void def_method( ) { }</code><br><code>protected void def_method( ) { }</code><br><code>public void def_method( ) { }</code>",
       "3"
      ],
      [
       "<code>protected void printData( ) { }</code>",
       "<code>protected void printData( ) { }</code><br><code>public void printData( ) { }</code>",
       "2"
      ],
      [
       "<code>public void show( ) { }</code>",
       "<code>public void show( ) { }</code>",
       "1"
      ],
      [
       "<code>final void meth( ) { }</code>",
       "none",
       "0"
      ]
     ]
    },
    {
     "h": "static with overriding and overloading",
     "pts": [
      "static methods can be overridden by <b>static methods only</b>.",
      "Non static methods can be overridden by <b>non-static methods only</b>.",
      "<b>Method overloading</b> of non static methods can be done by static methods and vice versa. In overloading the parameters differ, so mixing is allowed:<pre>class T\n{\n  void add(int a)\n  { System.out.println(\"one: \" + a); }\n  static void add(int a, int b)\n  { System.out.println(\"two: \"\n      + (a + b)); }\n  public static void main(String args[])\n  {\n    T.add(2, 3);\n    T t = new T( );\n    t.add(9);\n  }\n}</pre>",
      "Output (we ran it):<pre>two: 5\none: 9</pre><code>T.add(2, 3)</code> needs no object; <code>add(int a)</code> is not static, so it is called with t.",
      "Java's own name for a static method written again in the child is <b>hiding</b>, not overriding ‡. The slides say overridden, so use the slides' word in the exam."
     ],
     "table": [
      [
       "Parent",
       "Child, same name and parameters",
       "Result"
      ],
      [
       "static",
       "static",
       "accepted"
      ],
      [
       "non-static",
       "non-static",
       "accepted"
      ],
      [
       "static",
       "non-static",
       "error: overridden method is static"
      ],
      [
       "non-static",
       "static",
       "error: overriding method is static"
      ]
     ],
     "fig": [
      "oo-spotter"
     ],
     "figAt": {
      "oo-spotter": 4
     },
     "figH": {
      "oo-spotter": "Overriding, overloading or an error?"
     }
    },
    {
     "h": "abstract in short",
     "pts": [
      "An <b>abstract class</b> is one that <b>cannot be instantiated</b>: <code>new A( )</code> gives <code>A is abstract; cannot be instantiated</code>. Its fields, methods and constructors still exist and are used through a subclass.",
      "An <b>abstract method</b> has a signature but <b>no body</b>: it is followed by a semicolon, not curly braces. <code>abstract public void my_fun( );</code>",
      "<b>Two results:</b> (1) a class that contains an abstract method must be declared abstract as well; (2) a child class must override the abstract method, or declare itself abstract.",
      "Concrete methods are still allowed in abstract classes. Example of the book:<pre>abstract class A\n{\n  abstract void callme( );\n  void callmetoo( )\n  { System.out.println(\n      \"This is a concrete method.\"); }\n}\nclass B extends A\n{\n  void callme( )\n  { System.out.println(\n      \"B's implementation of callme.\"); }\n}\nclass AbstractDemo\n{\n  public static void main(String args[])\n  {\n    B b = new B( );\n    b.callme( );\n    b.callmetoo( );\n  }\n}</pre>",
      "Output (we ran it):<pre>B's implementation of callme.\nThis is a concrete method.</pre>The full topic continues with interfaces in Lecture 7."
     ],
     "fig": [
      "oo-contract"
     ],
     "figAt": {
      "oo-contract": 4
     },
     "figH": {
      "oo-contract": "An abstract method is a contract: who signs it?"
     }
    },
    {
     "h": "Planted errors of this lecture",
     "pts": [
      "Compare the two versions of every method that appears in <b>both</b> classes: access level, static or not, final or not. Then check that every final attribute has a value.",
      "<code>@Override</code> asks the compiler to check that the method really overrides one of the parent ‡. It is optional, but it must be written with a capital O."
     ],
     "table": [
      [
       "Planted error",
       "Reason to write",
       "Correction"
      ],
      [
       "<code>final class Employee</code> with <code>class Manager extends Employee</code>",
       "final classes can not be inherited",
       "<code>class Employee</code> or <code>public class Employee</code>"
      ],
      [
       "parent <code>protected void print_name( )</code>, child <code>private void print_name( )</code>",
       "protected can be overridden only by protected or public",
       "<code>protected</code> or <code>public void print_name( )</code>"
      ],
      [
       "<code>public final int z;</code>",
       "a final variable must be initialized",
       "<code>public final int z = 100;</code>"
      ],
      [
       "<code>static class Student</code>",
       "static is given to methods and attributes only",
       "<code>class Student</code>"
      ],
      [
       "parent static, child not static (or the opposite)",
       "static is overridden by static only, non static by non static only",
       "make both the same"
      ],
      [
       "<code>@override</code>",
       "Java is case sensitive",
       "<code>@Override</code>"
      ]
     ]
    },
    {
     "h": "Solved by the doctors: Person and Customer (Revision sheet, Essay 16)",
     "pts": [
      "The code before correction (the same code came in the final 2022/23, first term):<b>First file:</b><pre>package Pack;\npublic class Person\n{\n  private String name;\n  public double age;\n  Person( )\n  {\n    name = \"Rose\";\n    age = 25;\n  }\n  protected void printData( )\n  {\n    System.out.println(\"Name: \" + name\n      + \"Age: \" + age);\n  }\n}</pre><b>Second file:</b><pre>package Pack;\nprotected class Customer\n{\n  public static double salary;\n  public static void main(String args[])\n  {\n    Person p1 = new Person ( );\n    p1.name=\"Jane\";\n    System.out.println(\"age = \" + p1.age);\n    Customer c1=new Customer( );\n    c1.salary = 1000;\n    Customer c2=new Customer( );\n    c2.salary = 2000;\n    System.out.println(\"salary = \"\n      + c1.salary);\n    System.out.println(\"salary = \"\n      + c2.salary);\n  }\n}</pre>",
      "<b>(ii) Output after correction</b> (we ran it):<pre>age = 25.0\nsalary = 2000.0\nsalary = 2000.0</pre>The sheet writes 25, 2000, 2000; Java prints doubles with .0 ‡.",
      "<b>(iii) All possible ways to override printData( ):</b><pre>protected void printData( ) { }\npublic void printData( ) { }</pre>",
      "printData( ) is never called, so neither Rose nor Jane is printed. The constructor <code>Person( )</code> has default access, which is enough because both classes are in Pack.",
      "<b>Class diagram after correction</b> (two separate rectangles, no inheritance line):<pre>+---------------------------+\n|         + Person          |\n+---------------------------+\n| + name : String           |\n| + age : double            |\n+---------------------------+\n|   Person( )               |\n| # void printData( )       |\n+---------------------------+\n\n+---------------------------+\n|          Customer         |\n+---------------------------+\n| + salary : double         |\n+---------------------------+\n| + static void             |\n|     main(String [ ])      |\n+---------------------------+</pre>If you corrected it to <code>public class Customer</code>, write + Customer, as the sheet does."
     ],
     "table": [
      [
       "Error",
       "Reason",
       "Correction"
      ],
      [
       "<code>protected class Customer</code>",
       "Classes cannot be protected",
       "<code>class Customer</code> or <code>public class Customer</code>"
      ],
      [
       "<code>p1.name=\"Jane\";</code> in Customer",
       "Private attributes cannot be accessed by other classes",
       "<code>public String name;</code> in Person"
      ]
     ]
    },
    {
     "h": "Practice code 5: abstract, final and two parents",
     "pts": [
      "From the class Drive collection. Five errors in two short classes:<b>First file:</b><pre>package pack;\nprivate class Parent\n{\n  private int x;\n  protected float y;\n  public double d;\n  abstract public void my_fun( )\n  {\n    System.out.println(d);\n  }\n}</pre><b>Second file:</b><pre>package pack;\nclass Child extends Parent, Frame\n{\n  public final int z;\n  int test;\n  protected void my_fun( )\n  {\n    System.out.println(z);\n  }\n}</pre>",
      "<b>After correction</b> (it compiles):<b>First file:</b><pre>package pack;\nabstract class Parent\n{\n  private int x;\n  protected float y;\n  public double d;\n  abstract public void my_fun( );\n}</pre><b>Second file:</b><pre>package pack;\nclass Child extends Parent\n{\n  public final int z = 100;\n  int test;\n  public void my_fun( )\n  {\n    System.out.println(z);\n  }\n}</pre>",
      "There is no main method, so there is no output. private x in Parent is not an error by itself, because Child never uses it."
     ],
     "table": [
      [
       "Error",
       "Reason",
       "Correction"
      ],
      [
       "<code>private class Parent</code>",
       "A class can not be private, and an abstract method must exist in an abstract class",
       "<code>abstract class Parent</code>"
      ],
      [
       "<code>abstract public void my_fun( ) { ... }</code>",
       "An abstract method has no body",
       "<code>abstract public void my_fun( );</code>"
      ],
      [
       "<code>class Child extends Parent, Frame</code>",
       "A class can extend only one class",
       "<code>class Child extends Parent</code>"
      ],
      [
       "<code>public final int z;</code>",
       "A final variable must be initialized",
       "<code>public final int z = 100;</code>"
      ],
      [
       "<code>protected void my_fun( )</code> in Child",
       "A public method can not be overridden by a protected method",
       "<code>public void my_fun( )</code>"
      ]
     ]
    }
   ],
   "cards": [
    [
     "static: given to and effect",
     "Given to methods and attributes. It gives a shared memory location to all objects."
    ],
    [
     "Why is main static?",
     "Because it can be called without the creation of an object, or before the creation of an object of the class."
    ],
    [
     "main method in Java must be",
     "public and static: public static void main(String args[ ])"
    ],
    [
     "c1.salary = 1000; c2.salary = 2000; salary is static. Print both.",
     "2000.0 and 2000.0, because both objects share one memory location."
    ],
    [
     "How to use a static member from another class",
     "ClassName.member, for example StaticDemo.callme( ) or StaticDemo.b. No object is needed."
    ],
    [
     "3 restrictions of static methods",
     "1) They can only call other static methods. 2) They must only access static data. 3) They cannot refer to this or super."
    ],
    [
     "static block",
     "A block that initializes static variables with computation. Executed exactly once, when the class is first loaded."
    ],
    [
     "final attribute",
     "Has a constant value. Must be initialized and can not be modified."
    ],
    [
     "final int x;",
     "A compilation error: a final attribute must be initialized. final int x=100; is correct."
    ],
    [
     "final method",
     "Can not be overridden, but can be overloaded by final or non-final methods."
    ],
    [
     "final class",
     "Can NOT be inherited. It still compiles and objects can be created from it."
    ],
    [
     "Can a class be abstract and final?",
     "No, it is illegal: an abstract class relies upon its subclasses, and final forbids subclasses."
    ],
    [
     "private modifier can be overridden by",
     "private, default, protected, and public modifiers (slide rule)."
    ],
    [
     "default modifier can be overridden by",
     "default, protected, and public modifiers."
    ],
    [
     "protected modifier can be overridden by",
     "protected and public modifiers."
    ],
    [
     "public modifier can be overridden by",
     "public modifier only."
    ],
    [
     "Overriding and static",
     "static methods by static methods only. Non static methods by non-static methods only."
    ],
    [
     "Overloading and static",
     "Overloading of non static methods can be done by static methods and vice versa."
    ],
    [
     "All ways to override: void f( ) { }",
     "void f( ) { }, protected void f( ) { }, public void f( ) { }"
    ],
    [
     "Abstract method and abstract class",
     "An abstract method has no body and ends with a semicolon. It must be in an abstract class, which cannot be instantiated."
    ]
   ],
   "qa": [
    [
     "Class Person (package Pack) has: private String name; public double age; a constructor that stores \"Rose\" and 25; protected void printData( ). In the same package: protected class Customer { public static double salary; } with a main that creates p1 = new Person( ), sets p1.name = \"Jane\", prints p1.age, creates c1 and stores c1.salary = 1000, creates c2 and stores c2.salary = 2000, then prints both salaries. (i) Find, justify and correct errors. (ii) Write the output. (iii) Show all possible ways to override printData( ).",
     "(i) Error 1: protected class Customer. Classes cannot be protected. Correction: class Customer or public class Customer.\nError 2: p1.name = \"Jane\". Private attributes cannot be accessed by other classes. Correction: public String name; in Person.\n(ii) age = 25.0, salary = 2000.0, salary = 2000.0. salary is static, so c1 and c2 share one value.\n(iii) protected void printData( ) { } and public void printData( ) { }",
     "Revision sheet"
    ],
    [
     "What does the static modifier do? Why is the main method static?",
     "static is given to methods and attributes, and it gives a shared memory location to all objects. main is static because it can be called without the creation of an object, or before the creation of an object of the class."
    ],
    [
     "Explain the final modifier with attributes, methods and classes.",
     "final attribute: constant value; it must be initialized and can not be modified: final int x=100;\nfinal method: can not be overridden, but can be overloaded by final or non-final methods.\nfinal class: can not be inherited: with final class A { }, writing class B extends A is an error."
    ],
    [
     "State the rules of overriding with respect to access modifiers.",
     "private can be overridden by private, default, protected and public. default can be overridden by default, protected and public. protected can be overridden by protected and public. public can be overridden only by public.\nIn short: private -> default -> protected -> public, and the child never uses a narrower access than the parent."
    ],
    [
     "State the rules of overriding and overloading for static and non static methods.",
     "static methods can be overridden by static methods only. Non static methods can be overridden by non-static methods only. Method overloading of non static methods can be done by static methods and vice versa."
    ],
    [
     "In Java code, show all ways to override this method: void def_method( ) { }",
     "The method has default access, so the child may use default, protected or public:\n1) void def_method( ) { }\n2) protected void def_method( ) { }\n3) public void def_method( ) { }"
    ],
    [
     "List the restrictions of static methods and give one wrong line with its correction.",
     "They can only call other static methods, they must only access static data, and they cannot refer to this or super.\nWrong: show( ); inside main when void show( ) is not static. Correction: T t = new T( ); t.show( );"
    ],
    [
     "What are an abstract class and an abstract method?",
     "An abstract class is declared with the keyword abstract and cannot be instantiated. An abstract method has a signature but no body, and ends with a semicolon: abstract void callme( );. A class with an abstract method must be abstract, and a child class must override the method or be abstract itself."
    ]
   ],
   "quiz": [
    {
     "q": "What is the output?<pre>class Customer\n{\n  public double salary;\n  public static void main(String args[])\n  {\n    Customer c1 = new Customer( );\n    c1.salary = 1000;\n    Customer c2 = new Customer( );\n    c2.salary = 2000;\n    System.out.println(c1.salary);\n    System.out.println(c2.salary);\n  }\n}</pre>",
     "o": [
      [
       "2000.0<br>2000.0",
       "This is the output when salary is static. Here the word static is missing."
      ],
      [
       "1000.0<br>1000.0",
       "c2 stores 2000 in its own salary, so the second line cannot be 1000.0."
      ],
      [
       "1000.0<br>2000.0",
       "Correct. salary is not static, so each object has its own copy."
      ],
      [
       "1000<br>2000",
       "The values are right, but salary is a double, so Java prints .0 after them."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the output?<pre>class Item\n{\n  static int a = 1;\n  int b = 1;\n  public static void main(String args[])\n  {\n    Item p = new Item( );\n    Item q = new Item( );\n    p.a = 5;\n    p.b = 7;\n    System.out.println(q.a + \" \" + q.b);\n  }\n}</pre>",
     "o": [
      [
       "5 1",
       "Correct. a is static, so p.a = 5 is seen by q. b is not static, so q.b is still 1."
      ],
      [
       "1 1",
       "This treats both attributes as separate copies, but a is static and shared."
      ],
      [
       "5 7",
       "This treats both attributes as shared, but b has no static."
      ],
      [
       "1 7",
       "This is the opposite: it shares b and copies a."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the output?<pre>class Student\n{\n  static int count = 0;\n  int id = 0;\n  Student( )\n  { count++; id++; }\n  public static void main(String args[])\n  {\n    Student a = new Student( );\n    Student b = new Student( );\n    Student c = new Student( );\n    System.out.println(c.count);\n    System.out.println(c.id);\n  }\n}</pre>",
     "o": [
      [
       "1<br>1",
       "count is static with one copy, so the three constructor calls all increase the same variable."
      ],
      [
       "3<br>1",
       "Correct. The shared count grows with each new object, while every id starts at 0 and is increased once."
      ],
      [
       "3<br>3",
       "id is not static. c.id was increased only by the constructor call of c."
      ],
      [
       "0<br>0",
       "The constructor runs at each new and executes count++ and id++."
      ]
     ],
     "a": 1
    },
    {
     "q": "Why does this program not compile?<pre>class T\n{\n  int x = 5;\n  void show( )\n  { System.out.println(x); }\n  public static void main(String args[])\n  {\n    show( );\n  }\n}</pre>",
     "o": [
      [
       "show( ) must return a value",
       "void methods are legal and return nothing. The body prints x and that is fine."
      ],
      [
       "x must be final",
       "A normal attribute may have any value and need not be constant."
      ],
      [
       "main cannot call any method of its own class",
       "It can, if the method is static or if an object is used."
      ],
      [
       "main is static and calls the non-static show( ) without an object",
       "Correct. Write T t = new T( ); t.show( ); and it prints 5."
      ]
     ],
     "a": 3
    },
    {
     "q": "Class StaticDemo has <code>static void callme( )</code>. How should another class call it according to the book?",
     "o": [
      [
       "<code>static.callme( );</code>",
       "static is a keyword, not a name of a class or an object."
      ],
      [
       "<code>StaticDemo.callme( );</code>",
       "Correct. The form is classname.method( ), and no object is needed."
      ],
      [
       "<code>callme( );</code>",
       "The bare name is searched in the calling class only, so another class must write the class name."
      ],
      [
       "<code>new callme( );</code>",
       "new is followed by a constructor. callme is a method, not a class."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the book example, what is the <b>first</b> line of the output?<pre>class UseStatic\n{\n  static int a = 3;\n  static int b;\n  static void meth(int x)\n  {\n    System.out.println(\"x = \" + x);\n    System.out.println(\"a = \" + a);\n    System.out.println(\"b = \" + b);\n  }\n  static\n  {\n    System.out.println(\n      \"Static block initialized.\");\n    b = a * 4;\n  }\n  public static void main(String args[])\n  {\n    meth(42);\n  }\n}</pre>",
     "o": [
      [
       "Static block initialized.",
       "Correct. The static block runs when the class is loaded, before main calls meth."
      ],
      [
       "x = 42",
       "This is the second line. It is printed by meth, which main calls after the static block has finished."
      ],
      [
       "a = 3",
       "a gets 3 first of all, but it is printed later, inside meth."
      ],
      [
       "b = 0",
       "b is 12 when it is printed, and it is the last line."
      ]
     ],
     "a": 0,
     "src": "Book example"
    },
    {
     "q": "What is wrong here?<pre>class T\n{\n  final int x = 30;\n  void change( )\n  { x = 50; }\n}</pre>",
     "o": [
      [
       "x must be static",
       "A final attribute does not have to be static, although the two are often used together."
      ],
      [
       "Nothing: x becomes 50",
       "A final attribute has a constant value, so the assignment is refused."
      ],
      [
       "x can not be modified, because it is final",
       "Correct. javac: cannot assign a value to final variable x."
      ],
      [
       "x must be initialized inside change( )",
       "x already has its value 30 at the declaration, which is the right place."
      ]
     ],
     "a": 2
    },
    {
     "q": "What happens with the book example below?<pre>class A\n{\n  final void meth( )\n  { System.out.println(\n      \"This is a final method.\"); }\n}\nclass B extends A\n{\n  void meth( )\n  { System.out.println(\"Illegal!\"); }\n}</pre>",
     "o": [
      [
       "It compiles and prints Illegal!",
       "B is not allowed to write its own version of a final method, so nothing runs."
      ],
      [
       "It compiles, and this is overloading",
       "Overloading needs different parameters. Both methods are meth( ) with no parameters."
      ],
      [
       "Error, because A must be final too",
       "A final method may live in a normal class. The class does not need the word final."
      ],
      [
       "Error, because a final method can not be overridden",
       "Correct. javac: meth( ) in B cannot override meth( ) in A; overridden method is final."
      ]
     ],
     "a": 3,
     "src": "Book example"
    },
    {
     "q": "Class A has <code>final void meth( )</code>. Class B extends A. Which method can B add?",
     "o": [
      [
       "<code>void meth( ) { }</code>",
       "Same name and same parameters is overriding, and final forbids it."
      ],
      [
       "<code>public void meth( ) { }</code>",
       "A wider access does not help. It is still an override of a final method."
      ],
      [
       "<code>void meth(double d) { }</code>",
       "Correct. The parameters are different, so this is overloading, which is allowed for final methods."
      ],
      [
       "<code>final void meth( ) { }</code>",
       "Adding final in the child changes nothing: the parent's method still cannot be overridden."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the result?<pre>class Parent\n{\n  protected void print( ) { }\n}\nclass Child extends Parent\n{\n  void print( ) { }\n}</pre>",
     "o": [
      [
       "Error: the child gives a weaker access than protected",
       "Correct. No modifier means default, and default is narrower than protected."
      ],
      [
       "It compiles, because no modifier was written",
       "Writing nothing means default access. It does not copy the parent's modifier."
      ],
      [
       "Error: protected methods can never be overridden",
       "They can, by protected and by public. Only final blocks overriding."
      ],
      [
       "It compiles, because the class Child is default too",
       "The access of the class is not what is compared. The access of the two methods is."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which line causes a compile error?<pre>class Parent\n{\n  public void a( ) { }\n  protected void b( ) { }\n  void c( ) { }\n}\nclass Child extends Parent\n{\n  protected void a( ) { }   // line 1\n  public void b( ) { }      // line 2\n  protected void c( ) { }   // line 3\n}</pre>",
     "o": [
      [
       "line 2",
       "protected to public is wider, and wider is allowed."
      ],
      [
       "line 1",
       "Correct. A public method can be overridden only by public, and line 1 narrows it to protected."
      ],
      [
       "line 3",
       "default to protected is one step wider, so it is accepted."
      ],
      [
       "no line",
       "Line 1 moves to the left on the chain private, default, protected, public, so it is refused."
      ]
     ],
     "a": 1
    },
    {
     "q": "Method overloading of non static methods can be done by static methods.",
     "o": [
      [
       "True",
       "Correct. Overloaded methods have different parameters, so one may be static and the other not, and vice versa."
      ],
      [
       "False",
       "The ban on mixing is for overriding only. The slide allows mixing in overloading in both directions."
      ]
     ],
     "a": 0
    },
    {
     "q": "According to the lecture, a method with the <b>private</b> modifier can be overridden by which modifiers?",
     "o": [
      [
       "private only",
       "The slide opens all levels for it. Only public is limited to itself."
      ],
      [
       "protected and public only",
       "This is the rule of a protected method, two steps further on the chain."
      ],
      [
       "public only",
       "This is the rule of a public method, the last one on the chain."
      ],
      [
       "private, default, protected, and public",
       "Correct. This is the slide's rule. In real Java the child's method is a new one, because private methods are not inherited ‡."
      ]
     ],
     "a": 3
    },
    {
     "q": "Why is <code>abstract final class A { }</code> illegal?",
     "o": [
      [
       "Because a final class cannot have methods",
       "A final class has normal methods. They are all implicitly final."
      ],
      [
       "Because abstract is not a modifier of classes",
       "abstract class A { } is legal; abstract is given to classes and methods."
      ],
      [
       "Because abstract needs subclasses and final forbids them",
       "Correct. The abstract class relies upon its subclasses to complete it, and a final class can not be inherited."
      ],
      [
       "Because a class can have only one modifier",
       "Combinations exist, such as public final class or public abstract class."
      ]
     ],
     "a": 2
    },
    {
     "q": "static methods can be overridden by static or non-static methods",
     "o": [
      [
       "True",
       "The part about static is accepted by the lecture, but the part about non-static is not: javac answers \"s() in B cannot override s() in A\"."
      ],
      [
       "False",
       "Correct. The lecture says static methods can be overridden by static methods only (L6). Changing static to non-static in the child is a compile error."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The following class cannot be extended",
     "o": [
      [
       "public class Parent{ }",
       "A public class can be extended from any package, it is the widest access."
      ],
      [
       "final class Parent{ }",
       "Correct. final classes can NOT be inherited (L6, Overriding with respect to Access Modifiers). javac says \"cannot inherit from final\"."
      ],
      [
       "default class Parent{ }",
       "A class with default access can be extended by any class of the same package. (The word default is only a name here: in real code nothing is written.)"
      ],
      [
       "none of the mentioned",
       "The final class is a correct choice, so none of the mentioned is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "In a child class, the method int mine( ) of the parent can be overridden by the following:",
     "o": [
      [
       "int mine( )",
       "This is correct (default by default), but it is not the only one: protected and public also work."
      ],
      [
       "protected int mine( )",
       "This is correct (default to protected is wider), but the default and public forms work too."
      ],
      [
       "public int mine( )",
       "This is correct (public is the widest), but the default and protected forms work too."
      ],
      [
       "All of the mentioned",
       "Correct. int mine( ) has default access. Default can be overridden by default, protected and public (L6, Overriding with respect to Access Modifiers), so all three forms are accepted. The compiler confirms it."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24, Midterm 2022/23 Form C"
    },
    {
     "q": "Classes can never be final",
     "o": [
      [
       "True",
       "Classes can be public, default or final. What a class can never be, in this course, is private, protected or static."
      ],
      [
       "False",
       "Correct. A class can be final, and then it cannot be inherited (L6: final classes can NOT be inherited)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "final methods must be overridden by final methods only",
     "o": [
      [
       "True",
       "Mixing it with the static rule is the trap: static is overridden by static only, but final is never overridden, not even by a final method."
      ],
      [
       "False",
       "Correct. final methods can not be overridden at all. They can only be overloaded, by final or non-final methods (L6)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "public modifier can be overridden only by public modifier",
     "o": [
      [
       "True",
       "Correct. The overriding method cannot have a narrower access, and public is the widest (L6: private -> default -> protected -> public; sheet TF 18)."
      ],
      [
       "False",
       "Overriding a public method with protected or default is a compile error, so only public is left. A pen mark on one photo says False, and it is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "main method in java must be",
     "o": [
      [
       "public",
       "True but not complete: without static Java would need an object before the program starts."
      ],
      [
       "static",
       "True but not complete: without public Java cannot call it from outside the class."
      ],
      [
       "public and static (a and b)",
       "Correct. main is written public static void main(String args[ ]). It is static so that it runs without an object (L6), and public so that Java can call it from outside (course book p110; printed key)."
      ],
      [
       "None of the mentioned",
       "public and static are both needed, so there is a correct choice."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24 Form A"
    },
    {
     "q": "main method in java must be",
     "o": [
      [
       "super( );",
       "super( ) calls the constructor of the parent class. It is not a modifier of main."
      ],
      [
       "public",
       "True but not complete: without static Java would need an object before the program starts."
      ],
      [
       "static",
       "True but not complete: without public Java cannot call it from outside the class."
      ],
      [
       "public and static (b and c)",
       "Correct. main is written public static void main(String args[ ]). It is static so that it runs without an object (L6), and public so that Java can call it from outside (course book p110; printed key)."
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24 Form B"
    },
    {
     "q": "main method is static because main method:",
     "o": [
      [
       "has fixed size",
       "static has nothing to do with size. It gives a shared memory location to all objects."
      ],
      [
       "is inherited",
       "Being inherited is not the reason. static members belong to the class and are called without an object."
      ],
      [
       "does not require an object to run",
       "Correct. main is static because it can be called without the creation of an object, or before the creation of an object of the class (L6, static Access Modifier)."
      ],
      [
       "is abstract",
       "An abstract method has no body, and main always has a body with the program in it."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "The following class can be extended",
     "o": [
      [
       "public class Parent{ }",
       "This is correct, but the class with default access can be extended too, inside the same package."
      ],
      [
       "final class Parent{ }",
       "final classes can NOT be inherited: javac says \"cannot inherit from final\"."
      ],
      [
       "default class Parent{ }",
       "This is correct, but the public class can be extended too. (default is only the name of the level, the word is not written in the code.)"
      ],
      [
       "public class Parent{ } and default class Parent{ } (a and c)",
       "Correct. Only the final class cannot be inherited (L6). Public and default classes can both be parents, the default one inside its own package (L5)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "What is the result of the declaration final class Person{ } ?",
     "o": [
      [
       "compilation error",
       "Only extending this class gives an error. The declaration itself is correct."
      ],
      [
       "compiles correctly",
       "Correct. final is allowed for a class. It only prevents other classes from inheriting it (L6). We compiled the line and it passes."
      ],
      [
       "must have a constructor",
       "A constructor is created automatically even when it is not written (L3), so you do not have to write one."
      ],
      [
       "compiles correctly and must have a constructor (b and c)",
       "The first part is right, but the class does not have to contain a written constructor."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "static methods can be overridden by static and non-static methods",
     "o": [
      [
       "True",
       "The part about static is accepted by the lecture, but the part about non-static is not: javac answers \"s() in B cannot override s() in A\"."
      ],
      [
       "False",
       "Correct. The lecture says static methods can be overridden by static methods only (L6). Changing static to non-static in the child is a compile error."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "final methods can be overloaded by final and non-final methods",
     "o": [
      [
       "True",
       "Correct. final methods can not be overridden, but can be overloaded by final or non-final methods (L6). We compiled such a class and it passes."
      ],
      [
       "False",
       "final stops overriding in a child class only. Writing another method with the same name and other parameters is still allowed."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "In a child class, the method protected void method( ) of the parent can be overridden by the following:",
     "o": [
      [
       "protected void method(int i)",
       "The parameter int i makes it a different parameter list, so this is overloading, not overriding."
      ],
      [
       "public void method( )",
       "This is correct (public is wider), but protected void method( ) is correct too."
      ],
      [
       "protected void method( )",
       "This is correct (same access), but public void method( ) is correct too."
      ],
      [
       "public void method( ) and protected void method( ) (b and c)",
       "Correct. protected can be overridden by protected and public, with the same parameters (L6; sheet MCQ 26 marks b and c)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "final attributes must be initialized",
     "o": [
      [
       "True",
       "Correct. The slide says final attributes must be initialized and can not be modified: final int x=100; is correct and final int x; is an error (L6)."
      ],
      [
       "False",
       "Without a value the compiler refuses the attribute, because nothing can change it later."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "No object is needed to call the main method, so main method must be static",
     "o": [
      [
       "True",
       "Correct. main is static because it can be called without the creation of an object of the class, or before it (L6, static Access Modifier)."
      ],
      [
       "False",
       "If main were not static, Java would need an object before the program starts, and nothing could create it."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "All of the following can be access modifiers to a main method except",
     "o": [
      [
       "static",
       "static is one of the words the course calls access modifiers, and main must have it."
      ],
      [
       "final",
       "final is allowed for methods: it only stops overriding (L6). main still runs with it."
      ],
      [
       "public",
       "public is an access modifier and main must have it, so that Java can call it."
      ],
      [
       "void",
       "Correct. void is a return type, not a modifier. main is written public static void main, and it may also be final: we compiled public static final void main and it ran (L6, static and final Access Modifiers)."
      ]
     ],
     "a": 3,
     "src": "Midterm 2022/23 Form C"
    },
    {
     "q": "What happens with the attribute declaration final int x; ?",
     "o": [
      [
       "a compilation error",
       "Correct. final attributes must be initialized. The slide shows final int x=100; (Correct) and final int x; (error) (L6, final Access Modifier)."
      ],
      [
       "compiles correctly",
       "The compiler stops with \"variable x not initialized\", so the line does not pass."
      ],
      [
       "initializes x to zero",
       "Normal int attributes start at 0, but a final attribute gets no default: you must give it a value yourself."
      ],
      [
       "none of the mentioned",
       "There is a correct choice: the lecture itself writes final int x; (error)."
      ]
     ],
     "a": 0,
     "src": "Midterm 2022/23 Form C"
    },
    {
     "q": "All of the following can be access modifiers to a class except",
     "o": [
      [
       "static",
       "Correct. static is given to methods and attributes only (L6, static Access Modifier; sheet MCQ 24). javac says \"modifier static not allowed here\" for a normal class."
      ],
      [
       "final",
       "A class can be final. Then it can not be inherited."
      ],
      [
       "public",
       "public class Test{ } is the first example of the public modifier."
      ],
      [
       "default (no keyword)",
       "default means no keyword, and most classes in the lectures are written so."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "main method is static because",
     "o": [
      [
       "each object needs its own main",
       "static means the opposite: one shared copy for the class, not a copy for each object."
      ],
      [
       "no object is required to execute main",
       "Correct. main can be called without the creation of an object, or before the creation of an object of the class (L6, static Access Modifier)."
      ],
      [
       "it returns an object",
       "main returns nothing: its return type is void."
      ],
      [
       "main method is not static",
       "main is written public static void main, so it is static."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "What happens with the attribute declaration final int x; ?",
     "o": [
      [
       "causes a compilation error",
       "Correct. final attributes must be initialized. The slide shows final int x=100; (Correct) and final int x; (error) (L6, final Access Modifier)."
      ],
      [
       "compiles correctly",
       "The compiler stops with \"variable x not initialized\", so the line does not pass."
      ],
      [
       "initializes x to zero",
       "Normal int attributes start at 0, but a final attribute gets no default: you must give it a value yourself."
      ],
      [
       "none of the mentioned",
       "There is a correct choice: the lecture itself writes final int x; (error)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 7,
   "title": "Abstract Classes, Interfaces, Event Handling and GUI",
   "notes": [
    {
     "h": "Abstract classes and abstract methods (book 5.3)",
     "pts": [
      "<b>Abstraction</b> in the book refers to the ability to make a class <b>abstract</b>. An <b>abstract class</b> is one that <b>cannot be instantiated</b>: you cannot create an object of it with <code>new</code>.",
      "Everything else still exists: its <b>fields, methods and constructors</b> are all accessed in the same manner. You just cannot create an instance of it.",
      "It does not have much use unless it is <b>subclassed</b>. The parent class contains the common functionality of a collection of child classes, but the parent itself is <b>too abstract to be used on its own</b>.",
      "<b>How to declare it:</b> write the keyword <code>abstract</code> somewhere before the keyword <code>class</code>: <code>public abstract class Employee</code>.",
      "An <b>abstract method</b> is a method you want the class to contain, but whose actual implementation is <b>determined by the child classes</b>. It consists of a <b>method signature with no method body</b>, and the signature is followed by a <b>semicolon, not curly braces</b>: <code>abstract void callme( );</code>",
      "<b>Declaring a method as abstract has two results:</b> (1) The class must also be declared abstract. If a class contains an abstract method, the class must be abstract as well. (2) Any child class must either <b>override</b> the abstract method or <b>declare itself abstract</b>.",
      "If a child does not override it, its own children must. <b>Eventually a descendant class has to implement the abstract method</b>; otherwise you would have a hierarchy of abstract classes that cannot be instantiated.",
      "The code of this section is the book's simple demonstration. Class <code>A</code> has one abstract method, <code>callme( )</code>, and one <b>concrete</b> (complete) method, <code>callmetoo( )</code>. Concrete methods <b>are allowed</b> in abstract classes, as many as you want.",
      "Output of the code:<pre>B's implementation of callme.\nThis is a concrete method.</pre>The first line comes from B, which overrides <code>callme( )</code>. The second is inherited from A as it is.",
      "The opposite is not required: a class can be declared abstract <b>without any abstract method</b>, as the book's first <code>Employee</code> class shows (section 3). It still cannot be instantiated.",
      "Compiler messages we got for the usual mistakes: <code>new A( )</code> gives \"A is abstract; cannot be instantiated\"; a body after an abstract method gives \"abstract methods cannot have a body\"; <code>abstract</code> with <code>final</code> gives \"illegal combination of modifiers\", because final forbids the overriding that abstract demands ‡."
     ],
     "code": "abstract class A\n{\n  abstract void callme( );\n  // concrete methods are still allowed\n  void callmetoo( )\n  {\n    System.out.println(\n      \"This is a concrete method.\");\n  }\n}\nclass B extends A\n{\n  void callme( )\n  {\n    System.out.println(\n      \"B's implementation of callme.\");\n  }\n}\nclass AbstractDemo\n{\n  public static void main(String args[])\n  {\n    B b = new B( );\n    b.callme( );\n    b.callmetoo( );\n  }\n}"
    },
    {
     "h": "Worked example: abstract class Figure",
     "pts": [
      "There is no meaningful concept of <b>area</b> for an undefined two-dimensional figure. So the class <code>Figure</code> declares <code>area( )</code> as abstract, and <b>all classes derived from Figure must override area( )</b>.",
      "<code>Figure</code> has two fields and a constructor that fills them. The children call it with <code>super(a, b)</code>. This shows that an abstract class <b>can have a constructor</b>, although you cannot write <code>new Figure(10, 10)</code>.",
      "<code>Figure figref;</code> is <b>OK, no object is created</b>. You cannot create an object of type Figure, but you <b>can create a reference variable</b> of type Figure, and it can refer to an object of any class derived from Figure.",
      "Trace: <code>figref = r</code> refers to the Rectangle, so <code>figref.area( )</code> runs the Rectangle version: 9 * 5 = 45.0. Then <code>figref = t</code> refers to the Triangle: 10 * 8 / 2 = 40.0.",
      "Output:<pre>Inside Area for Rectangle.\nArea is 45.0\nInside Area for Triangle.\nArea is 40.0</pre>\"Inside Area\" is printed <b>before</b> \"Area is\", because <code>area( )</code> must finish before println can join its result to the text.",
      "It is through <b>superclass reference variables</b> that overridden methods are resolved at <b>run time</b>: the object decides which version runs, not the type of the reference.",
      "If a subclass does not override <code>area( )</code> you receive a <b>compile-time error</b>. In the book's printed code the words <code>double area( )</code> of Rectangle are swallowed by the comment line before them; the code here is corrected ‡."
     ],
     "code": "abstract class Figure\n{\n  double dim1;\n  double dim2;\n  Figure(double a, double b)\n  { dim1 = a; dim2 = b; }\n  abstract double area( );\n}\nclass Rectangle extends Figure\n{\n  Rectangle(double a, double b)\n  { super(a, b); }\n  double area( )\n  {\n    System.out.println(\n      \"Inside Area for Rectangle.\");\n    return dim1 * dim2;\n  }\n}\nclass Triangle extends Figure\n{\n  Triangle(double a, double b)\n  { super(a, b); }\n  double area( )\n  {\n    System.out.println(\n      \"Inside Area for Triangle.\");\n    return dim1 * dim2 / 2;\n  }\n}\nclass AbstractAreas\n{\n  public static void main(String args[])\n  {\n    // new Figure(10, 10) is illegal now\n    Rectangle r = new Rectangle(9, 5);\n    Triangle t = new Triangle(10, 8);\n    Figure figref; // OK, no object\n    figref = r;\n    System.out.println(\"Area is \"\n      + figref.area( ));\n    figref = t;\n    System.out.println(\"Area is \"\n      + figref.area( ));\n  }\n}",
     "fig": [
      "oo-figref"
     ],
     "figAt": {
      "oo-figref": 4
     },
     "figH": {
      "oo-figref": "One reference, two objects: which area( ) runs?"
     }
    },
    {
     "h": "Worked example: abstract Employee and Salary",
     "pts": [
      "The book's <code>Employee</code> is declared <code>public abstract class Employee</code>. It has <b>three fields</b> (name, address, number), <b>one constructor</b> and <b>seven methods</b>: computePay, mailCheck, toString, getName, getAddress, setAddress, getNumber. Nothing else in it is different from a normal class.",
      "This line is not allowed:<pre>Employee e = new Employee(\n  \"George W.\", \"Houston, TX\", 43);</pre>The compiler says: <b>Employee is abstract; cannot be instantiated</b>.",
      "<code>class Salary extends Employee</code> in the normal way. Its constructor calls <code>super(name, address, number)</code>, and it overrides <code>mailCheck( )</code> and <code>computePay( )</code>. A Salary object inherits the three fields and seven methods from Employee.",
      "Both of these are correct, because the object is a Salary in the two cases:<pre>Salary s = new Salary(\n  \"Mohd Mohtashim\", \"Ambehta, UP\",\n  3, 3600.00);\nEmployee e = new Salary(\n  \"John Adams\", \"Boston, MA\",\n  2, 2400.00);</pre>",
      "Calling <code>s.mailCheck( )</code> then <code>e.mailCheck( )</code> runs the <b>Salary</b> version both times. Output:<pre>Constructing an Employee\nConstructing an Employee\nCall mailCheck using\n  Salary reference --\nWithin mailCheck of Salary class\nMailing check to Mohd Mohtashim\n  with salary 3600.0\n\n Call mailCheck using\n  Employee reference--\nWithin mailCheck of Salary class\nMailing check to John Adams\n  with salary 2400.0</pre>(Long lines are folded here to fit; Java prints each on one line.)",
      "Second version in the book: the method itself becomes abstract inside Employee, <code>public abstract double computePay( );</code>. Now Salary is <b>required</b> to implement computePay( ), and it returns <code>salary/52</code> (a yearly salary divided by the weeks). For 3600.0 this gives about 69.23."
     ]
    },
    {
     "h": "What is an interface?",
     "pts": [
      "Lecture definition: <b>an interface is a blueprint of a class. It contains functions with no body. It is usually used in event handling.</b>",
      "Lecture example: the code of this section is <code>ActionListener</code>, an interface that Java gives you ready. It has <b>one</b> method, <code>actionPerformed</code>, with a semicolon and no body.",
      "The book adds: it has <b>static constants and abstract methods only</b>. It is a mechanism to achieve <b>fully abstraction</b> and <b>multiple inheritance</b> in Java. It also represents an <b>IS-A</b> relationship. It <b>cannot be instantiated</b>, just like an abstract class.",
      "<b>Three reasons to use an interface:</b> (1) it is used to achieve fully abstraction; (2) by interface, we can support the functionality of multiple inheritance; (3) it can be used to achieve loose coupling.",
      "<b>Keywords the compiler adds by itself:</b> <code>public abstract</code> before every interface method, and <code>public static final</code> before every data member. So interface <b>fields</b> are public, static and final by default, and <b>methods</b> are public and abstract.",
      "Two consequences, both tested: with <code>interface Limits { int MAX = 30; }</code> you read it as <code>Limits.MAX</code> and you <b>cannot change it</b> (it is final); and the class that implements a method must write <b>public</b> before it, otherwise the compiler refuses, because it would be weaker access than the public method of the interface.",
      "<b>To use an interface, a class implements it</b> and overrides all of its methods. Book example (output: Hello):<pre>interface Printable\n{ void print( ); }\n\nclass A6 implements Printable\n{\n  public void print( )\n  { System.out.println(\"Hello\"); }\n  public static void main(String args[])\n  {\n    A6 obj = new A6( );\n    obj.print( );\n  }\n}</pre>",
      "A class that leaves one method out does not compile (\"is not abstract and does not override abstract method ...\"). The only escape is to declare the class itself abstract."
     ],
     "code": "public interface ActionListener\n{\n  void actionPerformed(ActionEvent e);\n}"
    },
    {
     "h": "Types of inheritance: single and multiple",
     "pts": [
      "The lecture gives <b>two types</b>. This is a full essay question in two finals, so learn the header line of each one by heart.",
      "<b>(1) Single inheritance:</b> a class extends <b>only one class</b>.<pre>class Class1 extends only_one_class\n\nclass Test extends Parent</pre>",
      "<b>(2) Multiple inheritance:</b> a class extends <b>only one class</b> and implements <b>one or more interfaces</b>.<pre>class Class1 extends only_one_class\n  implements interface1, interface2, ...\n\nclass Test extends Parent\n  implements ActionListener</pre>",
      "<b>The common trap:</b> <code>class Test extends Frame, Parent</code> is an <b>error</b>. Java never allows two classes after <code>extends</code>.",
      "The table is the book's figure of the relationship between classes and interfaces: a class extends another class, an interface extends another interface, but a class <b>implements</b> an interface.",
      "<b>Order matters:</b> <code>extends</code> comes first and <code>implements</code> second. <code>class X implements P extends Q</code> does not compile ‡.",
      "So for the line <code>class Test extends Frame implements ActionListener</code>: <code>Frame</code> is a class (extends), <code>ActionListener</code> is an interface (implements).",
      "The inheritance chapter of the book (Lecture 4) also names multilevel and hierarchical inheritance with classes. In an essay write the two lecture types first, then mention the others in one line."
     ],
     "table": [
      [
       "From",
       "To",
       "Keyword",
       "How many"
      ],
      [
       "class",
       "class",
       "extends",
       "one only"
      ],
      [
       "class",
       "interface",
       "implements",
       "one or more"
      ],
      [
       "interface",
       "interface",
       "extends",
       "one or more"
      ]
     ],
     "fig": [
      "oo-header"
     ],
     "figAt": {
      "oo-header": 4
     },
     "figH": {
      "oo-header": "Build the class header, then compile it"
     }
    },
    {
     "h": "Multiple inheritance through interfaces",
     "pts": [
      "Book: if a class implements multiple interfaces, <b>or</b> an interface extends multiple interfaces, this is known as <b>multiple inheritance</b>.",
      "<b>Example 1.</b> The code of this section: class <code>A7</code> implements <code>Printable</code> and <code>Showable</code>, so it must write both methods. Output: <code>Hello</code> then <code>Welcome</code>, on two lines.",
      "<b>Why is it possible with interfaces and not with classes?</b> Because there is <b>no ambiguity</b>: the implementation is provided by the implementation class. The interfaces carry no bodies, so there is nothing to choose between.",
      "<b>Example 2, the proof.</b> Both interfaces have the same method <code>print( )</code>, and the class writes it once. Output: Hello.<pre>interface Printable { void print( ); }\ninterface Showable { void print( ); }\n\nclass TestInterface1\n  implements Printable, Showable\n{\n  public void print( )\n  { System.out.println(\"Hello\"); }\n  public static void main(String args[])\n  {\n    TestInterface1 obj =\n      new TestInterface1( );\n    obj.print( );\n  }\n}</pre>",
      "<b>Example 3, interface inheritance.</b> A class implements an interface, but one interface <b>extends</b> another interface. The class must then implement the methods of <b>both</b>. Output: Hello, Welcome.<pre>interface Printable { void print( ); }\ninterface Showable extends Printable\n{ void show( ); }\n\nclass TestInterface2\n  implements Showable\n{\n  public void print( )\n  { System.out.println(\"Hello\"); }\n  public void show( )\n  { System.out.println(\"Welcome\"); }\n}</pre>(main creates the object and calls print( ) then show( ).)",
      "<b>Marker (tagged) interface:</b> an interface that has <b>no member</b>. Examples: <code>Serializable</code>, <code>Cloneable</code>, <code>Remote</code>. It provides some essential information to the JVM so that the JVM may perform some useful operation. It is written: <code>public interface Serializable { }</code>"
     ],
     "code": "interface Printable\n{ void print( ); }\ninterface Showable\n{ void show( ); }\n\nclass A7 implements Printable, Showable\n{\n  public void print( )\n  { System.out.println(\"Hello\"); }\n  public void show( )\n  { System.out.println(\"Welcome\"); }\n  public static void main(String args[])\n  {\n    A7 obj = new A7( );\n    obj.print( );\n    obj.show( );\n  }\n}"
    },
    {
     "h": "Abstract class versus interface",
     "pts": [
      "<b>The same in both:</b> both are used to achieve abstraction, both can declare abstract methods, and both <b>cannot be instantiated</b>. The table lists the differences in the order of the book.",
      "In one sentence: an abstract class achieves <b>partial abstraction (0 to 100%)</b>, whereas an interface achieves <b>fully abstraction (100%)</b>.",
      "The easy way to remember it: an abstract class is a normal class with some parts left empty; an interface is only a list of what must be done.",
      "Learn the table for the exam. Newer Java versions relaxed rows 1 and 4: since Java 8 an interface may also contain static methods and default methods with a body ‡. The course answers follow the table.",
      "<b>Example with both</b> (the code of this section): interface <code>A</code> has 4 methods. The abstract class <code>B</code> implements <code>A</code> but writes only <code>c( )</code>; that is allowed <b>because B is abstract</b>. Class <code>M</code> extends B and writes the rest: a, b and d.",
      "Output:<pre>I am a\nI am b\nI am C\nI am d</pre>The method <code>c( )</code> prints a capital C in the code; the book's printed output shows a small c.",
      "<code>A a = new M( );</code> shows that a reference of an <b>interface type</b> is allowed too, exactly like the reference <code>Figure figref</code>."
     ],
     "table": [
      [
       "#",
       "Abstract class",
       "Interface"
      ],
      [
       "1",
       "can have abstract and non-abstract methods",
       "can have only abstract methods"
      ],
      [
       "2",
       "doesn't support multiple inheritance",
       "supports multiple inheritance"
      ],
      [
       "3",
       "can have final, non-final, static and non-static variables",
       "has only static and final variables"
      ],
      [
       "4",
       "can have static methods, main method and constructor",
       "can't have static methods, main method or constructor"
      ],
      [
       "5",
       "can provide the implementation of an interface",
       "can't provide the implementation of an abstract class"
      ],
      [
       "6",
       "declared with the keyword <code>abstract</code>",
       "declared with the keyword <code>interface</code>"
      ],
      [
       "7",
       "<code>public abstract class Shape { public abstract void draw( ); }</code>",
       "<code>public interface Drawable { void draw( ); }</code>"
      ]
     ],
     "code": "interface A\n{\n  void a( ); // public and abstract\n  void b( );\n  void c( );\n  void d( );\n}\nabstract class B implements A\n{\n  public void c( )\n  { System.out.println(\"I am C\"); }\n}\nclass M extends B\n{\n  public void a( )\n  { System.out.println(\"I am a\"); }\n  public void b( )\n  { System.out.println(\"I am b\"); }\n  public void d( )\n  { System.out.println(\"I am d\"); }\n}\nclass Test5\n{\n  public static void main(String args[])\n  {\n    A a = new M( );\n    a.a( );\n    a.b( );\n    a.c( );\n    a.d( );\n  }\n}"
    },
    {
     "h": "What is an event?",
     "pts": [
      "Lecture definition: <b>an event is an action done by the user which needs a response from the running application.</b>",
      "<b>Examples:</b> a mouse click, a double click, a right click, a keyboard stroke, a screen swipe, etc.",
      "Any of those events should be <b>handled by the programmer</b> in order to give the appropriate response by the program.",
      "The revision sheet says it in other words: an event is an action taken by the user and <b>waiting for a response from the application</b>, such as a button click, a mouse right click, a double click on an icon and so on.",
      "Programs that wait for events and respond to them are called <b>event driven</b> (book, Chapter 7). The program does not run from top to bottom only: after the window appears it waits, and each user action makes a method run ‡.",
      "Three players take part: the <b>source</b> (the component, such as a button), the <b>event</b> object (such as <code>ActionEvent</code>, which knows what happened) and the <b>listener</b> (the object whose method is called)."
     ]
    },
    {
     "h": "How to handle an event in Java: the 3 steps",
     "pts": [
      "<b>Step 1. Implement the appropriate interface</b> for the case you are creating:<pre>class Test extends Frame\n           implements ActionListener</pre>",
      "<b>Step 2. Override ALL methods</b> predefined in the implemented interface:<pre>public void actionPerformed(ActionEvent e)\n{\n  // my_code\n}</pre>",
      "<b>Step 3. Add the appropriate listener</b> to the component you want to respond to the user:<pre>button1.addActionListener(this);</pre>",
      "<b>ALL means all.</b> If the interface has seven methods and you need one, you still write the seven; the others may have an empty body <code>{ }</code>. Leaving one out is a <b>compile error</b>. \"Override only the needed ones\" is a repeated wrong choice in the finals.",
      "It is <b>overriding, not overloading</b>: same name and same parameters. <code>public void actionPerformed( )</code> without the <code>ActionEvent</code> parameter is a different method, so the class still misses the real one and does not compile ‡.",
      "<b>What does <code>this</code> mean here?</b> The listener is the present object itself. It is allowed because its class implements ActionListener.",
      "<b>You never call <code>actionPerformed</code> yourself</b>, not in main and not anywhere. After step 3, Java calls it <b>automatically</b> every time the button is pressed.",
      "<b>If a step is missing:</b> without step 1, <code>addActionListener(this)</code> does not compile; without step 2, the class does not compile; without step 3, the program compiles and the button appears, but <b>pressing it does nothing</b> ‡.",
      "The code of this section puts the three steps in one small class. The comments show where each step is."
     ],
     "code": "import java.awt.*;\nimport java.awt.event.*;\n\nclass Test extends Frame\n    implements ActionListener   // step 1\n{\n  Button button1 = new Button(\"Print\");\n  Test( )\n  {\n    setLayout(null);\n    setBounds(0, 0, 500, 400);\n    button1.setBounds(100, 100, 50, 40);\n    add(button1);\n    button1.addActionListener(this); // 3\n    setVisible(true);\n  }\n  // step 2\n  public void actionPerformed(ActionEvent e)\n  {\n    System.out.println(\"Welcome\");\n  }\n  public static void main(String args[])\n  {\n    new Test( );\n  }\n}",
     "fig": [
      "oo-click"
     ],
     "figAt": {
      "oo-click": 6
     },
     "figH": {
      "oo-click": "A click travels: source, event, listener, response"
     }
    },
    {
     "h": "The doctors' GUI program: GUITest",
     "pts": [
      "<b>What it shows:</b> a window 500 wide and 400 high at the top left corner of the screen, with three buttons side by side: <b>Print</b>, <b>Exit</b> and <b>Color</b>. The code of this section is the program from the doctors' picture (lines are only wrapped).",
      "<b>Imports:</b> <code>Button</code>, <code>Color</code> and <code>Frame</code> come from <code>java.awt</code>; <code>ActionEvent</code> and <code>ActionListener</code> come from <code>java.awt.event</code>. The first line, <code>package guitest;</code>, puts the class in a package.",
      "<b>Header:</b> <code>extends Frame</code> makes the class itself a window; <code>implements ActionListener</code> makes it able to listen to buttons (step 1).",
      "<b>Attributes:</b> <code>Button b1 = new Button(\"Print\");</code> creates a button; the text in the parentheses is the label written on it.",
      "<b><code>setLayout(null)</code></b>: no automatic arrangement; we place every component ourselves with setBounds.",
      "<b><code>setBounds(x, y, width, height)</code></b>: <code>setBounds(0,0,500,400)</code> is for the frame. <code>b1.setBounds(100,100,50,40)</code> puts Print 100 from the left and 100 from the top, 50 wide and 40 high. Exit starts at x = 200 and Color at x = 300, so there is a gap of 50 between buttons.",
      "<b><code>add(b1)</code></b> puts the button inside the frame. <b><code>setVisible(true)</code></b> shows the frame; <code>setVisible(false)</code> hides it.",
      "<b><code>b1.addActionListener(this)</code></b>, and the same for b2 and b3: the frame object listens to the three buttons (step 3). One listener can serve many buttons.",
      "<b><code>main</code></b> has one line: <code>GUITest g = new GUITest( );</code>. The constructor builds and shows everything. There is <b>no call</b> to actionPerformed.",
      "<b><code>actionPerformed(ActionEvent ae)</code></b> (step 2) is one method for the three buttons, so it asks <b><code>ae.getSource( )</code></b>: which component was the source of the event? The answer is compared with b1, b2 and b3 using <code>==</code>.",
      "<b>Responses:</b> <b>Print</b> writes <code>Welcom</code> (spelled this way in the picture) on the <b>console</b>, not in the window; <b>Exit</b> runs <code>System.exit(0)</code>, which ends the program; <b>Color</b> runs <code>setBackground(Color.BLUE)</code>, so the background of the frame becomes blue.",
      "The X of the window does not close this program, because no WindowListener was added ‡. Use the Exit button. The book's program above solves this."
     ],
     "code": "package guitest;\n\nimport java.awt.Button;\nimport java.awt.Color;\nimport java.awt.Frame;\nimport java.awt.event.ActionEvent;\nimport java.awt.event.ActionListener;\n\npublic class GUITest extends Frame\n    implements ActionListener\n{\n  Button b1=new Button(\"Print\");\n  Button b2=new Button(\"Exit\");\n  Button b3=new Button(\"Color\");\n  GUITest()\n  {\n    setLayout(null);\n    setBounds(0,0,500,400);\n    b1.setBounds(100,100,50,40);\n    b2.setBounds(200,100,50,40);\n    b3.setBounds(300,100,50,40);\n    add(b1);\n    add(b2);\n    add(b3);\n    setVisible(true);\n    b1.addActionListener(this);\n    b2.addActionListener(this);\n    b3.addActionListener(this);\n  }\n  public static void main(String[] args)\n  {\n    GUITest g=new GUITest();\n  }\n  @Override\n  public void actionPerformed(ActionEvent ae)\n  {\n    if(ae.getSource()==b1)\n      System.out.println(\"Welcom\");\n    if(ae.getSource()==b2)\n      System.exit(0);\n    if(ae.getSource()==b3)\n      setBackground(Color.BLUE);\n  }\n}",
     "fig": [
      "oo-window",
      "oo-gui"
     ],
     "figAt": {
      "oo-window": 7,
      "oo-gui": 11
     },
     "figH": {
      "oo-window": "The GUITest window, built line by line",
      "oo-gui": "GUITest is running: press its buttons"
     }
    },
    {
     "h": "Methods the exams ask about, and the listener names",
     "pts": [
      "The table collects the methods. The finals ask them in the form \"which method is used to ...\", and the wrong choices are invented names that look logical, such as <code>view( )</code>, <code>setDimensions( )</code>, <code>getPressed( )</code> or <code>addListener( )</code>.",
      "<b>The naming rule:</b> the method that registers a listener is <b>add + the full name of the interface</b>: <code>ActionListener</code> gives <code>addActionListener</code>, <code>WindowListener</code> gives <code>addWindowListener</code>, <code>MouseListener</code> gives <code>addMouseListener</code> ‡.",
      "Mouse actions therefore follow the same three steps: implement <code>MouseListener</code>, override all of its methods (it has 5: mouseClicked, mousePressed, mouseReleased, mouseEntered, mouseExited ‡), and call <code>addMouseListener(this)</code>.",
      "<b>getSource( ) returns the object</b> that produced the event (the button itself), not its text. The exam wording \"get the name of the pressed button\" still means getSource( ). To get a text, the book uses <code>getActionCommand( )</code> (section 13).",
      "<code>show( )</code>, which the book uses in ButtonTest, only shows a window and is deprecated in Java ‡. The answer for \"show <b>or hide</b>\" is <code>setVisible( )</code>."
     ],
     "table": [
      [
       "Method",
       "What it does"
      ],
      [
       "<code>setVisible(true / false)</code>",
       "shows or hides the frame"
      ],
      [
       "<code>setBounds(x, y, w, h)</code>",
       "specifies the position and the dimensions"
      ],
      [
       "<code>setSize(w, h)</code>",
       "specifies the dimensions only (book)"
      ],
      [
       "<code>setTitle(\"...\")</code>",
       "writes the title of the window (book)"
      ],
      [
       "<code>setLayout(null)</code>",
       "no automatic arrangement of components"
      ],
      [
       "<code>add(b1)</code>",
       "puts a component in the container"
      ],
      [
       "<code>setBackground(Color.BLUE)</code>",
       "changes the background colour"
      ],
      [
       "<code>addActionListener(this)</code>",
       "registers a listener for a button"
      ],
      [
       "<code>addWindowListener(this)</code>",
       "registers a listener for a window (book)"
      ],
      [
       "<code>addMouseListener(this)</code>",
       "registers a mouse listener"
      ],
      [
       "<code>getSource( )</code>",
       "finds which component caused the event"
      ],
      [
       "<code>getActionCommand( )</code>",
       "gives the command text of the button (book)"
      ],
      [
       "<code>isSelected( )</code>",
       "tells if a check box is ticked (book)"
      ],
      [
       "<code>System.exit(0)</code>",
       "ends the program"
      ]
     ]
    },
    {
     "h": "Book 7.1: JButton, JPanel, JFrame and WindowListener",
     "pts": [
      "A <b>button</b> is a graphical object that can be clicked, and clicking is the only thing a user can do with it. When it is clicked, an appropriate listener has to be informed, along with the identity of the button. The built-in button class in <b>Swing</b> is <code>JButton</code>.",
      "When a button is clicked, <code>actionPerformed(...)</code> is invoked in <b>each</b> ActionListener that is associated with this button. So one button may have several listeners.",
      "The minimum in the book is two separate classes: one creates the button and associates a listener, the other is the listener.<pre>class MyButtons\n{\n  private JButton b;\n  public MyButtons(ActionListener a)\n  {\n    b = new JButton(\"MyButton\");\n    b.addActionListener(a);\n  }\n}\nclass MyListener\n  implements ActionListener\n{\n  public void actionPerformed(\n    ActionEvent evt)\n  { /* what to do */ }\n}</pre>So the listener does not have to be <code>this</code>; it can be an object of another class.",
      "To display a button we need a <b>container</b> to hold it. Usually this is a <b>panel</b>, class <code>JPanel</code>. The panel <code>ButtonPanel</code> creates the button \"Red\", listens to it, and embeds it with add. A click sets the background to red and calls <code>repaint( )</code>.<pre>public class ButtonPanel extends JPanel\n  implements ActionListener\n{\n  private JButton redButton;\n  public ButtonPanel( )\n  {\n    redButton = new JButton(\"Red\");\n    redButton.addActionListener(this);\n    add(redButton);\n  }\n  public void actionPerformed(\n    ActionEvent evt)\n  {\n    Color color = Color.red;\n    setBackground(color);\n    repaint( );\n  }\n}</pre>",
      "<b>A panel cannot be displayed directly.</b> We have to embed it into a frame, class <code>JFrame</code>. A JFrame is made of conceptual layers, one of which is the <b>ContentPane</b>. We add objects to the ContentPane: <code>getContentPane( )</code> then <code>add(new ButtonPanel( ))</code>.",
      "So the nesting is: <b>JButton</b> inside <b>JPanel</b> inside the ContentPane of a <b>JFrame</b>.",
      "A JFrame can generate <b>seven different types of events</b>, handled by objects that implement <code>WindowListener</code>. Its seven methods are: windowClosing, windowActivated, windowClosed, windowDeactivated, windowDeiconified, windowIconified, windowOpened.",
      "<code>ButtonFrame</code> (the code of this section) is <b>its own WindowListener</b>. Only <code>windowClosing</code> does something: <code>System.exit(0)</code>. The other six are <b>stubs</b> (dummies): they have an empty body, but they must be written because ALL methods must be overridden.",
      "If windowClosing does nothing, then when the user kills the window the frame is deleted but the Java program <b>continues to run \"invisibly\"</b>. Swing decides by itself which of the seven methods to call; we write no case analysis.",
      "Main creates the frame and shows it:<pre>JFrame frame = new ButtonFrame( );\nframe.show( );</pre>Today we write <code>frame.setVisible(true)</code> instead of show( ) ‡. The window is titled \"ButtonTest\", 300 by 200, with one button, Red."
     ],
     "code": "import java.awt.*;\nimport java.awt.event.*;\nimport javax.swing.*;\n\npublic class ButtonFrame extends JFrame\n    implements WindowListener\n{\n  private Container contentPane;\n  public ButtonFrame( )\n  {\n    setTitle(\"ButtonTest\");\n    setSize(300, 200);\n    addWindowListener(this);\n    contentPane = this.getContentPane( );\n    contentPane.add(new ButtonPanel( ));\n  }\n  public void windowClosing(WindowEvent e)\n  { System.exit(0); }\n  // six stubs\n  public void windowActivated(\n    WindowEvent e) { }\n  public void windowClosed(\n    WindowEvent e) { }\n  public void windowDeactivated(\n    WindowEvent e) { }\n  public void windowDeiconified(\n    WindowEvent e) { }\n  public void windowIconified(\n    WindowEvent e) { }\n  public void windowOpened(\n    WindowEvent e) { }\n}"
    },
    {
     "h": "Three buttons, two panels: getSource and ActionCommand",
     "pts": [
      "<b>Three buttons in one panel.</b> The panel has buttons Yellow, Blue and Red, and clicking one changes the background to that colour. The simplest solution: the ButtonPanel itself is the ActionListener for all three. ButtonFrame does not change.",
      "Now a single listener handles events from <b>multiple sources</b>, so it uses <code>getSource( )</code> to find out the source, then takes the appropriate action. This is the code of this section.",
      "<code>Color color = getBackground( );</code> reads the current colour first, so if no condition is true the background stays as it was.",
      "<b>Two panels with three buttons each.</b> Clicking any button should change the colour of <b>both</b> panels, so both panels must listen to all six buttons.",
      "<b>The problem:</b> each panel has a reference only to its own three buttons, so we cannot directly use getSource( ) to know a button of the other panel.",
      "<b>The solution is the ActionCommand</b>, a text associated with the button. Set it with <code>setActionCommand</code> and read it in actionPerformed with <code>getActionCommand</code>. Texts are compared with <code>equals</code>:<pre>yellowButton\n  .setActionCommand(\"YELLOW\");\n// in actionPerformed:\nString cmd = evt.getActionCommand( );\nif (cmd.equals(\"YELLOW\"))\n  color = Color.yellow;</pre>",
      "The panel does not register a listener in its constructor. It offers its own method <code>addListener</code>, which adds a given listener to its three buttons:<pre>public void addListener(ActionListener o)\n{\n  yellowButton.addActionListener(o);\n  blueButton.addActionListener(o);\n  redButton.addActionListener(o);\n}</pre>This <code>addListener</code> is written by the programmer; it is not a ready Java method.",
      "The frame makes each panel a listener for both sets of buttons (four calls), then places the panels so that they do not overlap:<pre>b1.addListener(b1);\nb1.addListener(b2);\nb2.addListener(b1);\nb2.addListener(b2);\ncontentPane.setLayout(\n  new BorderLayout( ));\ncontentPane.add(b1, \"North\");\ncontentPane.add(b2, \"South\");</pre>",
      "We tested it: pressing Blue in panel b1 makes both panels blue, then pressing Red in b2 makes both red."
     ],
     "code": "public class ButtonPanel extends JPanel\n    implements ActionListener\n{\n  private JButton yellowButton;\n  private JButton blueButton;\n  private JButton redButton;\n  public ButtonPanel( )\n  {\n    yellowButton = new JButton(\"Yellow\");\n    blueButton = new JButton(\"Blue\");\n    redButton = new JButton(\"Red\");\n    yellowButton.addActionListener(this);\n    blueButton.addActionListener(this);\n    redButton.addActionListener(this);\n    add(yellowButton);\n    add(blueButton);\n    add(redButton);\n  }\n  public void actionPerformed(\n    ActionEvent evt)\n  {\n    Object source = evt.getSource( );\n    Color color = getBackground( );\n    if (source == yellowButton)\n      color = Color.yellow;\n    else if (source == blueButton)\n      color = Color.blue;\n    else if (source == redButton)\n      color = Color.red;\n    setBackground(color);\n    repaint( );\n  }\n}",
     "fig": [
      "oo-twopanels"
     ],
     "figAt": {
      "oo-twopanels": 7
     },
     "figH": {
      "oo-twopanels": "Two panels, six buttons: getSource or ActionCommand?"
     }
    },
    {
     "h": "Book 7.2: check boxes",
     "pts": [
      "A <b>checkbox</b> is a button with a <b>one-bit state</b>: it is either \"selected\" or \"not selected\". The Swing class is <code>JCheckBox</code>.",
      "The only action is to click on it, so its listener is the same as that of JButton: <b><code>ActionListener</code></b>. Clicking <b>toggles</b> its state.",
      "<code>isSelected( )</code> determines the current state (true or false). <code>setSelected(false)</code> sets the state from the code.",
      "<code>CheckBoxPanel</code> has two boxes, Red and Blue, both not selected at the start. When either is clicked, the method examines the state of <b>both</b> to choose the colour. The table gives the result.",
      "<b>The order of the ifs matters.</b> The three conditions are separate ifs, not else if. When both are selected the colour becomes blue, then red, then green, and green is the last one, so it wins.",
      "If both are cleared, no condition is true, so the panel keeps its <b>last</b> colour. It does not return to grey ‡.",
      "As with ButtonPanel, the panel is embedded in a JFrame, <code>CheckBoxFrame</code> (title \"BoxTest\", 300 by 200, its own WindowListener), and the main class <code>CheckBoxTest</code> creates and shows it. There is no real difference from ButtonFrame."
     ],
     "table": [
      [
       "Red",
       "Blue",
       "Background"
      ],
      [
       "no",
       "no",
       "does not change"
      ],
      [
       "no",
       "yes",
       "blue"
      ],
      [
       "yes",
       "no",
       "red"
      ],
      [
       "yes",
       "yes",
       "green"
      ]
     ],
     "code": "public class CheckBoxPanel extends JPanel\n    implements ActionListener\n{\n  private JCheckBox redBox;\n  private JCheckBox blueBox;\n  public CheckBoxPanel( )\n  {\n    redBox = new JCheckBox(\"Red\");\n    blueBox = new JCheckBox(\"Blue\");\n    redBox.addActionListener(this);\n    blueBox.addActionListener(this);\n    redBox.setSelected(false);\n    blueBox.setSelected(false);\n    add(redBox);\n    add(blueBox);\n  }\n  public void actionPerformed(\n    ActionEvent evt)\n  {\n    Color color = getBackground( );\n    if (blueBox.isSelected( ))\n      color = Color.blue;\n    if (redBox.isSelected( ))\n      color = Color.red;\n    if (blueBox.isSelected( )\n        && redBox.isSelected( ))\n      color = Color.green;\n    setBackground(color);\n    repaint( );\n  }\n}",
     "fig": [
      "oo-checkbox"
     ],
     "figAt": {
      "oo-checkbox": 5
     },
     "figH": {
      "oo-checkbox": "Two check boxes and the order of the ifs"
     }
    }
   ],
   "cards": [
    [
     "What is an interface? (lecture)",
     "A blueprint of a class. It contains functions with no body. It is usually used in event handling."
    ],
    [
     "What is an event?",
     "An action done by the user which needs a response from the running application."
    ],
    [
     "Examples of events",
     "Mouse click, double click, right click, keyboard stroke, screen swipe."
    ],
    [
     "The 3 steps to handle an event",
     "1. Implement the appropriate interface.\n2. Override ALL methods predefined in it.\n3. Add the appropriate listener to the component."
    ],
    [
     "The code line of each of the 3 steps",
     "1. class Test extends Frame implements ActionListener\n2. public void actionPerformed(ActionEvent e) { ... }\n3. button1.addActionListener(this);"
    ],
    [
     "Single inheritance",
     "A class extends only one class: class Test extends Parent"
    ],
    [
     "Multiple inheritance in Java",
     "A class extends only one class and implements one or more interfaces: class Test extends Parent implements ActionListener"
    ],
    [
     "extends or implements?",
     "class to class: extends. interface to interface: extends. class to interface: implements."
    ],
    [
     "Who calls actionPerformed( )?",
     "Java calls it automatically through the listener. The programmer only overrides it."
    ],
    [
     "Abstract class",
     "A class declared with the keyword abstract. It cannot be instantiated, but it can have fields, methods and constructors."
    ],
    [
     "Abstract method",
     "A method signature with no body, ending with a semicolon: abstract double area( );"
    ],
    [
     "Two results of declaring a method abstract",
     "1. The class must also be declared abstract.\n2. Any child class must override the method or declare itself abstract."
    ],
    [
     "Default keywords inside an interface",
     "Fields: public static final. Methods: public abstract."
    ],
    [
     "Three reasons to use an interface",
     "Fully abstraction, the functionality of multiple inheritance, loose coupling."
    ],
    [
     "Partial or fully abstraction?",
     "Abstract class: partial (0 to 100%). Interface: fully (100%)."
    ],
    [
     "Marker (tagged) interface",
     "An interface that has no member, such as Serializable, Cloneable, Remote."
    ],
    [
     "setVisible( ) and setBounds( )",
     "setVisible(true/false) shows or hides the frame. setBounds(x, y, width, height) sets its position and dimensions."
    ],
    [
     "getSource( )",
     "Finds out the source of the event: which button was pressed. if (ae.getSource( ) == b1)"
    ],
    [
     "How is a listener registered?",
     "add + the name of the interface: addActionListener, addWindowListener, addMouseListener."
    ],
    [
     "The 7 methods of WindowListener",
     "windowClosing, windowClosed, windowOpened, windowActivated, windowDeactivated, windowIconified, windowDeiconified"
    ],
    [
     "JButton, JPanel, JFrame",
     "Button inside a panel, panel inside the ContentPane of a frame. A panel cannot be displayed directly."
    ],
    [
     "JCheckBox",
     "A button with a one-bit state (selected or not selected). Its listener is ActionListener; isSelected( ) gives the state."
    ]
   ],
   "qa": [
    [
     "What is an event? State the basic steps required to handle an event showing code statements in java.",
     "An event is an action done by the user which needs a response from the running application, such as a button click, a mouse right click, a double click or a keyboard stroke.\n\nSteps:\n1. Implement the appropriate interface:\nclass Test extends Frame implements ActionListener\n\n2. Override ALL methods predefined in the implemented interface:\npublic void actionPerformed(ActionEvent e)\n{\n  // my code\n}\n\n3. Add the appropriate listener to the component:\nbutton1.addActionListener(this);\n\nAfter that, Java calls actionPerformed automatically each time the button is pressed.",
     "Revision sheet"
    ],
    [
     "Describe the types of inheritance and give a Java code example of each.",
     "1. Single inheritance: a class extends only one class.\nclass Test extends Parent\n\n2. Multiple inheritance: a class extends only one class and implements one or more interfaces.\nclass Test extends Parent implements ActionListener\n\nJava does not allow a class to extend two classes: class Test extends Frame, Parent is an error. Multiple inheritance is possible only through interfaces, because interfaces have no bodies and the class itself gives the implementation, so there is no ambiguity.\n\n(The book also names multilevel and hierarchical inheritance between classes.)"
    ],
    [
     "What is an interface? Give an example, and mention why we use interfaces.",
     "An interface is a blueprint of a class. It contains functions with no body. It is usually used in event handling.\n\nExample:\npublic interface ActionListener\n{\n  void actionPerformed(ActionEvent e);\n}\n\nReasons to use it: (1) to achieve fully abstraction; (2) to support the functionality of multiple inheritance; (3) to achieve loose coupling.\n\nIts methods are public and abstract by default and its fields are public, static and final. A class uses it with the keyword implements and must override all of its methods."
    ],
    [
     "Compare an abstract class with an interface.",
     "Same: both are used for abstraction and both cannot be instantiated.\n\nDifferences (abstract class / interface):\n1. Abstract and non-abstract methods / only abstract methods.\n2. Does not support multiple inheritance / supports it.\n3. Final, non-final, static and non-static variables / only static and final variables.\n4. Can have static methods, main and constructor / cannot.\n5. Can provide the implementation of an interface / cannot provide the implementation of an abstract class.\n6. Keyword abstract / keyword interface.\n7. abstract class Shape { abstract void draw( ); } / interface Drawable { void draw( ); }\n\nThe abstract class gives partial abstraction (0 to 100%), the interface gives fully abstraction (100%)."
    ],
    [
     "Find, justify and correct the errors, then state the output:\n\ninterface Printable { void print( ); }\n\nabstract class Shape {\n  String name;\n  Shape(String n) { name = n; }\n  abstract double area( ) { }\n}\n\nclass Circle extends Shape implements Printable {\n  double r;\n  Circle(String n, double r) { this.r = r; }\n  double area( ) { return 3.14 * r * r; }\n  void print( ) {\n    System.out.println(name + \" \" + area( ));\n  }\n  public static void main(String args[]) {\n    Shape s = new Shape(\"any\");\n    Circle c = new Circle(\"Coin\", 2);\n    c.print( );\n  }\n}",
     "1. abstract double area( ) { }: an abstract method has no body. Write abstract double area( );\n2. The Circle constructor: Shape has only a constructor with a String, so the child must call it first. Write { super(n); this.r = r; }\n3. void print( ): the interface method is public, so the overriding method cannot be weaker. Write public void print( )\n4. Shape s = new Shape(\"any\"); an abstract class cannot be instantiated. Delete the line.\n\nOutput after the corrections:\nCoin 12.56"
    ],
    [
     "Write a Java program with a frame that has two buttons, \"Red\" and \"Exit\". Pressing Red makes the background red; pressing Exit ends the program.",
     "import java.awt.*;\nimport java.awt.event.*;\n\nclass MyWindow extends Frame implements ActionListener\n{\n  Button b1 = new Button(\"Red\");\n  Button b2 = new Button(\"Exit\");\n  MyWindow( )\n  {\n    setLayout(null);\n    setBounds(0, 0, 400, 300);\n    b1.setBounds(80, 100, 60, 40);\n    b2.setBounds(200, 100, 60, 40);\n    add(b1);\n    add(b2);\n    b1.addActionListener(this);\n    b2.addActionListener(this);\n    setVisible(true);\n  }\n  public void actionPerformed(ActionEvent e)\n  {\n    if (e.getSource( ) == b1)\n      setBackground(Color.RED);\n    if (e.getSource( ) == b2)\n      System.exit(0);\n  }\n  public static void main(String args[])\n  {\n    new MyWindow( );\n  }\n}"
    ],
    [
     "Why does Java support multiple inheritance through interfaces but not through classes?",
     "If a class could extend two classes that have the same method with different bodies, Java would not know which body to inherit. This is the ambiguity.\n\nInterfaces have no bodies. The implementation is provided once, by the class that implements them, so there is no ambiguity. Even if two interfaces have the same method print( ), the class writes print( ) one time and it serves both."
    ],
    [
     "Declaring a method as abstract has two results. State them and give an example.",
     "1. The class must also be declared abstract: if a class contains an abstract method, the class must be abstract as well.\n2. Any child class must either override the abstract method or declare itself abstract.\n\nabstract class A\n{\n  abstract void callme( );\n}\nclass B extends A\n{\n  void callme( )\n  { System.out.println(\"callme in B\"); }\n}\n\nA a = new A( ); is an error; B b = new B( ); is correct."
    ],
    [
     "A class implements WindowListener but only needs to end the program when the window is closed. What must it write, and why? What happens if windowClosing is left empty?",
     "It must write all seven methods: windowClosing, windowClosed, windowOpened, windowActivated, windowDeactivated, windowIconified and windowDeiconified, because ALL methods of an implemented interface must be overridden. Only windowClosing has code, System.exit(0); the other six are stubs with an empty body { }.\n\nIf windowClosing is empty, the window disappears but the Java program continues to run invisibly."
    ]
   ],
   "quiz": [
    {
     "q": "An interface in java",
     "o": [
      [
       "extended to handle events",
       "The word extended is wrong: a class implements an interface. It is true that interfaces are used in event handling."
      ],
      [
       "has methods with complete body codes",
       "The opposite is true: the lecture says an interface contains functions with no body."
      ],
      [
       "implemented to override its abstract (without bodies) methods",
       "Correct. A class implements the interface and overrides all of its methods, which have no bodies."
      ],
      [
       "has methods without bodies and must be extended",
       "The first half is right, but a class implements an interface; \"must be extended\" makes the choice wrong."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "Single inheritance is achieved in the following code:",
     "o": [
      [
       "<code>class Test extends Frame</code>",
       "Correct. Single inheritance means that the class extends only one class, and nothing else."
      ],
      [
       "<code>class Test extends Frame, Parent</code>",
       "Two classes after extends is a compile error in Java. It is not any type of inheritance that Java allows."
      ],
      [
       "<code>class Test extends Parent implements ActionListener</code>",
       "This is the lecture example of multiple inheritance: one class plus an interface."
      ],
      [
       "all of the mentioned",
       "Only one line is single inheritance: one of the others is an error and one is multiple inheritance."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "An action done by a user such as mouse click or button press",
     "o": [
      [
       "interface",
       "An interface is a blueprint with methods that have no body. We implement it to handle the action; it is not the action."
      ],
      [
       "class",
       "A class describes a family of objects. A click is something that happens while the program runs, not a class."
      ],
      [
       "event",
       "Correct. An event is an action done by the user which needs a response from the running application."
      ],
      [
       "object",
       "The button that is pressed is an object, but the press itself is the event."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25, Exam 2021/22 · Revision sheet"
    },
    {
     "q": "The following steps are involved in event handling",
     "o": [
      [
       "implement the required interface",
       "This is step 1 of the lecture, but the other two steps are also needed, so this choice alone is not complete."
      ],
      [
       "override all methods defined in the implemented interface",
       "This is step 2 of the lecture, and it is not the only step in the list of choices."
      ],
      [
       "add listener to the required component",
       "This is step 3 of the lecture. Without the first two steps it would not even compile."
      ],
      [
       "all of the mentioned",
       "Correct. Implement the interface, override all its methods, add the listener: the three steps of the lecture."
      ]
     ],
     "a": 3,
     "src": "Revision sheet"
    },
    {
     "q": "The keyword implements is used in order to use the ActionListener interface",
     "o": [
      [
       "True",
       "Correct. ActionListener is an interface, so the class header says implements ActionListener."
      ],
      [
       "False",
       "It would be false with the word extends, which is for a parent class such as Frame."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25 · Revision sheet"
    },
    {
     "q": "When an interface is implemented, we only override the needed method according to the application",
     "o": [
      [
       "True",
       "Leaving out one method gives a compile error. Methods that are not needed are written with an empty body."
      ],
      [
       "False",
       "Correct. ALL methods predefined in the implemented interface must be overridden, not only the needed ones."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "What is the output?<pre>abstract class Shape {\n  Shape( ) {\n    System.out.println(\"Shape\");\n  }\n  abstract double area( );\n  void show( ) {\n    System.out.println(\"Area = \"\n      + area( )); }\n}\nclass Square extends Shape {\n  double s;\n  Square(double s) { this.s = s; }\n  double area( ) { return s * s; }\n  public static void main(\n      String args[]) {\n    new Square(4).show( ); }\n}</pre>",
     "o": [
      [
       "<code>Area = 16.0</code>",
       "The parent constructor is called first even when the parent is abstract, so the word Shape is printed before the area."
      ],
      [
       "<code>Shape</code>, then <code>Area = 16.0</code>",
       "Correct. The constructor of Shape runs first; then show( ) calls the area( ) of Square: 4.0 * 4.0 = 16.0."
      ],
      [
       "<code>Shape</code>, then <code>Area = 16</code>",
       "The method area( ) returns double, and Java prints a whole double value with .0 at the end."
      ],
      [
       "Compile error: an abstract class cannot have a constructor",
       "An abstract class can have a constructor. What is forbidden is writing new Shape( ), and the code does not do that."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which line correctly declares an abstract method inside an abstract class?",
     "o": [
      [
       "<code>abstract double area( ) { }</code>",
       "The braces { } are a body, even when empty. The compiler says: abstract methods cannot have a body."
      ],
      [
       "<code>double area( );</code>",
       "The keyword abstract is missing. Inside a class, a method without a body must be marked abstract."
      ],
      [
       "<code>double area( ) abstract;</code>",
       "The keyword is in the wrong place: abstract comes before the return type, not after the parentheses."
      ],
      [
       "<code>abstract double area( );</code>",
       "Correct. The keyword abstract, then the signature, then a semicolon in place of the body."
      ]
     ],
     "a": 3
    },
    {
     "q": "A class must contain at least one abstract method in order to be declared abstract.",
     "o": [
      [
       "True",
       "The rule works in the other direction only: a class with an abstract method must be abstract. The book has an abstract Employee with seven complete methods."
      ],
      [
       "False",
       "Correct. The first Employee class of the book is abstract although all of its seven methods have bodies."
      ]
     ],
     "a": 1
    },
    {
     "q": "An interface contains <code>int MAX = 30;</code>. What does the compiler make of this field?",
     "o": [
      [
       "private and abstract",
       "A field can never be abstract, and members of an interface are public by default, not private."
      ],
      [
       "public, static and final",
       "Correct. The compiler adds public static final before interface data members, so MAX is a constant."
      ],
      [
       "public and abstract",
       "These are the two words added before the methods of an interface, not before its fields."
      ],
      [
       "protected and static",
       "Static is right, but the access is public, and the word final is missing: the value cannot be changed."
      ]
     ],
     "a": 1
    },
    {
     "q": "<code>Vehicle</code> is a class; <code>Printable</code> and <code>Showable</code> are interfaces. Which header is correct?",
     "o": [
      [
       "<code>class Car extends Vehicle implements Printable, Showable</code>",
       "Correct. One class after extends, then any number of interfaces after implements, separated by commas."
      ],
      [
       "<code>class Car extends Vehicle, Printable, Showable</code>",
       "Only one class may follow extends, and interfaces need the keyword implements."
      ],
      [
       "<code>class Car implements Vehicle, Printable, Showable</code>",
       "Vehicle is a class, so it cannot be implemented. The compiler answers: interface expected here."
      ],
      [
       "<code>class Car implements Printable, Showable extends Vehicle</code>",
       "The parts are right but the order is wrong: extends must come before implements."
      ]
     ],
     "a": 0
    },
    {
     "q": "Interface <code>Showable</code> must inherit the methods of interface <code>Printable</code>. Which keyword is used?",
     "o": [
      [
       "<code>implements</code>",
       "implements is used by a class with an interface. Between two interfaces it does not compile."
      ],
      [
       "<code>abstract</code>",
       "abstract describes a class or a method that is not complete. It does not link two types together."
      ],
      [
       "<code>extends</code>",
       "Correct. A class implements an interface, but one interface extends another interface."
      ],
      [
       "<code>super</code>",
       "super calls the constructor or the method of the parent class. It is not written in a header."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the GUITest program the user presses the button <b>Color</b>. What happens?",
     "o": [
      [
       "The text of the button becomes blue",
       "setBackground changes the background, not the text, and it is called for the frame, not for the button b3."
      ],
      [
       "The word Welcom is printed on the console",
       "This is the response of the first button, Print, whose source is compared with b1."
      ],
      [
       "Nothing, until the user also presses Print",
       "Each button has its own listener registration, so every press gets its own response at once."
      ],
      [
       "The background of the frame becomes blue",
       "Correct. ae.getSource( ) equals b3, so setBackground(Color.BLUE) runs for the frame."
      ]
     ],
     "a": 3
    },
    {
     "q": "In <code>b2.setBounds(200,100,50,40);</code> what is the number 200?",
     "o": [
      [
       "The width of the button",
       "The width is the third number, 50. The order is x, y, width, height."
      ],
      [
       "The distance of the button from the top of the frame",
       "The distance from the top is the second number, y, which is 100 here."
      ],
      [
       "The distance of the button from the left of the frame",
       "Correct. The first number is x, the horizontal position measured from the left side."
      ],
      [
       "The space between this button and the button b1",
       "b1 ends at 100 + 50 = 150 and b2 starts at 200, so the space between them is 50, not 200."
      ]
     ],
     "a": 2
    },
    {
     "q": "A program implements ActionListener and writes actionPerformed, but the line <code>button1.addActionListener(this);</code> is forgotten. What happens?",
     "o": [
      [
       "The program does not compile",
       "Nothing in the language forces you to register a listener. The class is complete, so it compiles."
      ],
      [
       "The button appears, but pressing it does nothing",
       "Correct. Step 3 is missing, so no listener is informed about the press and actionPerformed is never called."
      ],
      [
       "The button does not appear in the frame",
       "The button appears because of add(button1) and setVisible(true). The listener has no effect on drawing."
      ],
      [
       "actionPerformed runs once when the program starts",
       "actionPerformed runs only as a response to an event, and only for a registered listener."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is wrong here?<pre>interface Printable { void print( ); }\n\nclass Doc implements Printable {\n  void print( ) {\n    System.out.println(\"Doc\");\n  }\n}</pre>",
     "o": [
      [
       "The interface method must have a body",
       "Methods of an interface have no body in this course; void print( ); is written correctly."
      ],
      [
       "The word implements must be extends",
       "A class uses an interface with implements, so the header of Doc is correct."
      ],
      [
       "print( ) in Doc must be public",
       "Correct. The interface method is public by default, and an overriding method cannot have a weaker access."
      ],
      [
       "Doc must be declared abstract",
       "That is needed only when a method is left without a body. Doc does write print( ), but with the wrong access."
      ]
     ],
     "a": 2
    },
    {
     "q": "An interface that has no member, such as <code>Serializable</code>, is called:",
     "o": [
      [
       "a marker (tagged) interface",
       "Correct. It carries no methods or fields and only gives some information to the JVM."
      ],
      [
       "an abstract class",
       "An abstract class is a class declared with the keyword abstract, and it usually has members."
      ],
      [
       "a listener interface",
       "Listener interfaces such as ActionListener do have methods, because Java must call something when the event happens."
      ],
      [
       "a stub interface",
       "Stub is the book word for a method with an empty body, such as the six unused window methods."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the book's CheckBoxPanel, both boxes start not selected. The user ticks <b>Blue</b>, then ticks <b>Red</b>. What is the background after each click?",
     "o": [
      [
       "blue, then red",
       "Red is only a passing value here: the third if is also true when both are selected, and it changes the colour to green."
      ],
      [
       "blue, then blue",
       "The method runs again at the second click and examines the state of both boxes, so the colour does change."
      ],
      [
       "green, then green",
       "After the first click only Blue is selected, so the condition with && is still false."
      ],
      [
       "blue, then green",
       "Correct. After the first click only blueBox is selected; after the second both are, and the last if gives green."
      ]
     ],
     "a": 3
    },
    {
     "q": "The following method is called to show or hide a frame:",
     "o": [
      [
       "show( )",
       "show( ) is an old method that only shows the window (the book uses it in ButtonTest). It cannot hide it, and Java marks it as deprecated ‡."
      ],
      [
       "view( )",
       "There is no view( ) method for a frame in Java, and the course never uses this name."
      ],
      [
       "setBounds( )",
       "setBounds( ) sets the position and the dimensions of the frame: setBounds(0,0,500,400)."
      ],
      [
       "setVisible( )",
       "Correct. setVisible(true) shows the frame and setVisible(false) hides it. The course GUI code calls setVisible(true) in the constructor (L7, GUITest example)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    },
    {
     "q": "When an interface is implemented, ……… methods predefined within the interface must be ………",
     "o": [
      [
       "all - overloaded",
       "All is right, but overloading means different parameters. The method must keep the same name and parameters, so it is overriding."
      ],
      [
       "all - overridden",
       "Correct. The lecture’s step 2 says: override ALL methods predefined in the implemented interface (L7, How to Handle an Event in Java). If one is missing, the class does not compile."
      ],
      [
       "only needed - overloaded",
       "Both words are wrong: leaving a method out is a compile error, and the methods are overridden, not overloaded."
      ],
      [
       "only needed - overridden",
       "Overriding is right, but not only the needed ones. We tried it: a class that skips one method of the interface gives a compile error."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2023/24"
    },
    {
     "q": "Calling actionPerformed( ) method is done automatically by using a listener",
     "o": [
      [
       "True",
       "Correct. After addActionListener(this), Java itself calls actionPerformed each time the button is pressed (L7, step 3; book p117: when a button is clicked, actionPerformed is invoked in each listener)."
      ],
      [
       "False",
       "The programmer writes (overrides) the method but never calls it in main. The listener makes the call when the event happens."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "You can specify the dimensions of a frame using the following method:",
     "o": [
      [
       "setDimensions( )",
       "There is no setDimensions( ) method in a Java frame. The name only looks logical."
      ],
      [
       "setFrame( )",
       "A Frame object has no setFrame( ) method, and the course code never uses it."
      ],
      [
       "setBounds( )",
       "Correct. setBounds(x, y, width, height) sets the place and the size: the course code writes setBounds(0,0,500,400), a frame of 500 by 400 (L7, GUITest)."
      ],
      [
       "setFrameDimensions( )",
       "This name does not exist in Java. The dimensions are given by setBounds( )."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The keyword extends is used in order to use the ActionListener interface",
     "o": [
      [
       "True",
       "extends is for one parent class such as Frame. javac refuses a class that extends an interface: \"no interface expected here\"."
      ],
      [
       "False",
       "Correct. ActionListener is an interface, so the keyword is implements (L7: class Test extends Frame implements ActionListener)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "After overriding the method actionPerformed( ), you must call it in main method",
     "o": [
      [
       "True",
       "In the course code the main method contains one line, new GUITest( ), and no call to actionPerformed. The listener makes the call."
      ],
      [
       "False",
       "Correct. You never call it yourself. Java calls it when the event happens, because the listener was added with addActionListener(this) (L7, step 3; the GUITest main only creates the object)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Which of these methods can be used to get the name of the pressed button?",
     "o": [
      [
       "getButton( )",
       "getButton( ) is not a method of ActionEvent. (It exists for mouse events and tells which mouse button was used ‡.)"
      ],
      [
       "getName( )",
       "getName( ) exists for components, but it returns the internal name you gave a component, and it does not tell which one was pressed ‡. A student copy chose it; the course teaches getSource( )."
      ],
      [
       "getPressed( )",
       "There is no getPressed( ) method in Java events, and the course never mentions it."
      ],
      [
       "getSource( )",
       "Correct. In the course code, actionPerformed finds which button was pressed with getSource( ): if(ae.getSource( )==b1) (L7, GUITest). The book says the same: getSource( ) finds out the source of the event. Strictly, it gives the button object itself, not a text name ‡."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Which of these methods are used to register a mouse listener?",
     "o": [
      [
       "addMouse( )",
       "There is no addMouse( ) method. The name of the listener type must be complete."
      ],
      [
       "addListener( )",
       "Java has no general addListener( ) for components. (The book writes a method of its own with this name inside ButtonPanel.)"
      ],
      [
       "addMouseListener( )",
       "Correct. Listeners are added with add + the name of the listener: addActionListener for ActionListener in the lecture (L7, step 3), and addMouseListener for MouseListener in the same way."
      ],
      [
       "eventMouseListener( )",
       "Registering always starts with the word add. No method has this name."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "When an interface is implemented, you override only the methods you need",
     "o": [
      [
       "True",
       "If you leave one method without a body, javac gives an error. In the book, a WindowListener class writes all 7 methods, six of them empty."
      ],
      [
       "False",
       "Correct. ALL methods predefined in the implemented interface must be overridden (L7, step 2; sheet TF 19)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Method actionPerformed( ) must be overridden and called by the programmer in order to run",
     "o": [
      [
       "True",
       "Half of the sentence is right (overridden). The part \"called by the programmer\" is wrong, because the listener calls it."
      ],
      [
       "False",
       "Correct. It must be overridden by the programmer, but it is called automatically by Java when the event happens, through the listener (L7)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "The keyword implements is used in order to use the following:",
     "o": [
      [
       "ActionListener interface",
       "Correct. implements is used with interfaces: class Test extends Frame implements ActionListener (L7)."
      ],
      [
       "Frame class",
       "Frame is a class, so it is used with the keyword extends, as in the same line of the lecture."
      ],
      [
       "ActionListener interface and Frame class (a and b)",
       "Only the interface takes implements. The Frame class takes extends."
      ],
      [
       "none of the mentioned",
       "The ActionListener interface is a correct choice, so none of the mentioned is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "When we implement an interface, the following is done to the methods predefined in it:",
     "o": [
      [
       "override only the methods we need",
       "Leaving out one method gives a compile error, even when the program does not need it."
      ],
      [
       "overload all methods",
       "Overloading would change the parameters. The method must keep the same name and parameters."
      ],
      [
       "override all methods",
       "Correct. Step 2 of event handling: override ALL methods predefined in the implemented interface (L7)."
      ],
      [
       "overload all methods and override all methods (b and c)",
       "Only overriding is required. Overloading is not part of implementing an interface."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "An interface in java is extended for multiple inheritance",
     "o": [
      [
       "True",
       "The word extended is wrong here. A class cannot extend an interface: javac says \"no interface expected here\"."
      ],
      [
       "False",
       "Correct. For multiple inheritance a class <b>implements</b> interfaces: class Class1 extends only_one_class implements interface1, interface2 (L7, Types of Inheritance)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "An interface in java",
     "o": [
      [
       "extended for single inheritance",
       "Single inheritance is extending one class. A class does not extend an interface."
      ],
      [
       "implemented for single inheritance",
       "The word implemented is right, but the lecture puts interfaces under multiple inheritance, not single."
      ],
      [
       "implemented for multi inheritance",
       "Correct. Multiple inheritance in the lecture is: class Class1 extends only_one_class implements interface1, interface2 (L7, Types of Inheritance)."
      ],
      [
       "none of the mentioned",
       "Implemented for multi inheritance is a correct choice, so none of the mentioned is wrong."
      ]
     ],
     "a": 2,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 8,
   "title": "UML 1: Use Case Diagram, Use Case Scenario and Activity Diagram",
   "notes": [
    {
     "h": "What is UML? The six diagrams and their order",
     "pts": [
      "<b>UML</b> = <b>Unified Modelling Language</b>. It is a representation of an object oriented programming software, starting by the preliminary design of the system till the coding of the system.",
      "The book adds: UML is an <b>industry standard for modeling object-oriented systems</b> in order to break down a system into a use case model.",
      "<b>The six diagrams, in the order of the lecture:</b> (1) Use case diagram, (2) Use case scenario, (3) Activity diagram, (4) Sequence diagram, (5) Communication diagram, (6) Class diagram.",
      "<b>The order is important.</b> Each diagram is built from the ones before it: the scenario writes the steps of one oval of the use case diagram, the activity and sequence diagrams draw those steps, and the class diagram collects the classes and methods found on the way. The True or False sentence \"the order of UML diagrams is not important\" is <b>False</b>.",
      "This lecture covers the first three. The sequence, communication and class diagrams are in Lecture 9."
     ],
     "table": [
      [
       "Diagram",
       "The question it answers"
      ],
      [
       "Use case diagram",
       "What does the system do, and who uses it?"
      ],
      [
       "Use case scenario",
       "What are the written steps of one case?"
      ],
      [
       "Activity diagram",
       "In what flow do the activities happen, who does each one, and where are the decisions?"
      ],
      [
       "Sequence diagram",
       "Which object sends which message, in order of time?"
      ],
      [
       "Communication diagram",
       "Which objects are linked, and what numbered messages pass between them?"
      ],
      [
       "Class diagram",
       "Which classes exist, what is inside each one, and how are they related?"
      ]
     ]
    },
    {
     "h": "The steps of the UML approach (book)",
     "pts": [
      "<b>Step 1. Define the use case model.</b> The analyst identifies the actors and the major events initiated by the actors, and draws a <b>use case diagram</b>. Then the analyst writes a <b>use case scenario</b>, which describes in words the steps that are normally performed.",
      "<b>Step 2. During the systems analysis phase, begin drawing activity diagrams</b>, which illustrate all the major activities in the use case. The analyst also creates one or more <b>sequence diagrams</b> for each use case. This is a chance to go back and review the use cases.",
      "<b>Step 3. Continuing in the analysis phase, develop class diagrams.</b> The <b>nouns</b> in the use cases are objects that can potentially be grouped into classes.",
      "<b>Step 4. Still in the analysis phase, draw statechart diagrams.</b> They help in understanding complex processes that cannot be fully derived by the sequence diagrams. (The lecture does not list this diagram among its six.)",
      "<b>Step 5. Begin systems design by modifying the UML diagrams. Then complete the specifications</b> of each class: its attributes, methods and their descriptions.",
      "<b>Step 6. Develop and document the system.</b> The more complete the information given to the development team, the faster the development and the more solid the final system.",
      "<b>Figure 1 of the book</b> draws this as a ring of 8 boxes around a spiral, because the work repeats:<pre>Draw Use Case Diagrams\n  -&gt; Write Use Case Scenarios\n  -&gt; Derive Activity Diagrams\n  -&gt; Develop Sequence Diagrams\n  -&gt; Create Class Diagrams\n  -&gt; Draw Statechart Diagrams\n  -&gt; Modify Diagrams and\n     Complete Specifications\n  -&gt; Develop and Document the System</pre>The first two boxes are the <b>problem identification phase</b>, the next four are the <b>systems analysis phase</b> and the last two are the <b>systems design phase</b>."
     ]
    },
    {
     "h": "Use case diagram: definition and symbols",
     "pts": [
      "<b>A use case diagram is used to define:</b> (1) <b>what to do without how</b>, (2) <b>external actors</b>. Learn these two lines: they are the answer to \"What does a use case diagram generally describe?\"",
      "<b>Actor</b>: whoever uses the system or works with it from outside. It is drawn as a <b>stick figure with the name under it</b>. In the book, actors are external entities that can be <b>either humans or other systems</b>.",
      "<b>Case (use case)</b>: one thing the system does for an actor. It is drawn as an <b>oval with the case name inside</b>. Use a short verb phrase: Withdraw Cash, Borrow Books.",
      "<b>System box</b>: a rectangle around all the ovals with the name of the system at its top. The ovals are inside it, the actors are outside it, because they are external.",
      "<b>Line</b>: a plain straight line (no arrow head) joins an actor to every case he takes part in. Actors are not joined to each other in the diagrams of this course.",
      "<b>Book:</b> a use case always describes three things: an <b>actor</b> that initiates an event; the <b>event</b> that triggers a use case; and the <b>use case</b> that performs the actions triggered by the event. It is free of technical or implementation details, and it helps to define the scope and boundaries of the system."
     ],
     "table": [
      [
       "Part",
       "How to draw it",
       "Where"
      ],
      [
       "Actor",
       "stick figure, name under it",
       "outside the box"
      ],
      [
       "Use case",
       "oval, name inside it",
       "inside the box"
      ],
      [
       "System (subject)",
       "rectangle, name at the top",
       "around the ovals"
      ],
      [
       "Participation",
       "plain line",
       "from actor to oval"
      ]
     ]
    },
    {
     "h": "Example 1: the bank ATM use case diagram",
     "pts": [
      "<b>The story (lecture, and Essay 5 of the revision sheet):</b> an automated teller machine (ATM) or automatic banking machine (ABM) is a banking subsystem (<b>subject</b>) that provides bank customers with access to financial transactions in a public space without the need for a cashier, clerk, or bank teller. <b>Customer</b> (actor) uses bank ATM to <b>Check Balances</b> of his/her bank accounts, <b>Deposit Funds</b>, <b>Withdraw Cash</b> and/or <b>Transfer Funds</b> (use cases). <b>ATM Technician</b> provides <b>Maintenance</b> and <b>Repairs</b>. All these use cases also involve <b>Bank</b> actor whether it is related to customer transactions or to the ATM servicing.",
      "<b>The drawing:</b> a rectangle titled «subsystem» Bank ATM with <b>6 ovals</b> in one column. Customer (top left) and ATM Technician (bottom left) stand outside on the left, Bank stands outside on the right.<pre>            «subsystem» Bank ATM\nCustomer -- ( Check Balances ) -- Bank\nCustomer -- ( Deposit Funds  ) -- Bank\nCustomer -- ( Withdraw Cash  ) -- Bank\nCustomer -- ( Transfer Funds ) -- Bank\n\nATM\nTechnician- ( Maintenance    ) -- Bank\nTechnician- ( Repair         ) -- Bank</pre>Draw each actor <b>once</b>: here the name is repeated only because this is text. All his lines start from the same figure.",
      "<b>Count your lines:</b> Customer 4, ATM Technician 2, Bank 6. Total <b>12 lines</b>. Counting is a fast check that nothing from the story is missing.",
      "On the slide the Bank is drawn as a small bank building; in the answer of the revision sheet it is a normal <b>stick figure</b>. Draw the stick figure, it is the symbol of the lecture. The Bank shows that an actor does not have to be a person."
     ],
     "fig": [
      "oo-atmcase"
     ],
     "figAt": {
      "oo-atmcase": 1
     },
     "figH": {
      "oo-atmcase": "The ATM use case diagram, actor by actor"
     }
    },
    {
     "h": "How to draw a use case diagram from a story, step by step",
     "pts": [
      "<b>The story (ours):</b> \"In a gym system, a member is able to book a class, pay the subscription and view the schedule. A trainer is able to add a class, cancel a class and view the schedule. The payment is made through the bank.\"",
      "<b>Step 1. Underline who does things (the actors):</b> member, trainer, bank. Look for the noun before \"is able to\", \"can\", \"is required to\", and for the noun after \"through\", \"by\" or \"from\".",
      "<b>Step 2. Underline the verbs (the cases):</b> book class, pay subscription, view schedule, add class, cancel class.",
      "<b>Step 3. Find the shared cases.</b> \"View schedule\" is written for both the member and the trainer. It becomes <b>one oval with two lines</b>, never two ovals with the same name.",
      "<b>Step 4. Draw the box</b> and write the system name at its top: Gym System. Put the 5 ovals in one column inside it, the shared ones in the middle.",
      "<b>Step 5. Put the actors outside:</b> the main one on the left, the others on the right or below him.",
      "<b>Step 6. Join and count.</b><pre>              Gym System\nMember --- ( Book class )\nMember --- ( Pay\n             subscription ) --- Bank\nMember --- ( View schedule ) -- Trainer\n           ( Add class )    --- Trainer\n           ( Cancel class ) --- Trainer</pre>Member 3 lines, Trainer 3 lines, Bank 1 line: 7 lines, 5 ovals, 3 actors.",
      "<b>Mistakes that lose marks:</b> actors drawn inside the box; the same oval drawn twice; writing steps such as \"enter the card number\" as cases (that is <b>how</b>, not what); no system name; arrow heads on the lines."
     ],
     "fig": [
      "oo-storypick"
     ],
     "figAt": {
      "oo-storypick": 3
     },
     "figH": {
      "oo-storypick": "Read a story: mark the actors and the cases"
     }
    },
    {
     "h": "Sheet examples: hospital and story publishing",
     "pts": [
      "<b>Hospital (Essay 15):</b> \"A hospital system requires a patient to make appointments and cancel appointments through a scheduler, request medicine from a doctor. Draw a use case diagram of patient’s activities.\"",
      "<b>Its solution:</b> 3 actors, 3 ovals, 6 lines. Patient on the left; Scheduler and Doctor on the right.<pre>Patient -- ( Cancel Appointment )\n             ---- Scheduler\nPatient -- ( Make Appointment )\n             ---- Scheduler\nPatient -- ( Request Medication )\n             ---- Doctor</pre>The sheet draws it without the system box. Adding a box titled Hospital System is better, as in the lecture example.",
      "<b>The lesson:</b> \"make appointments <b>through</b> a scheduler\" and \"request medicine <b>from</b> a doctor\" do not make new cases. They add a <b>second actor</b> to the same oval.",
      "<b>Story publishing (Essay 11):</b> \"In a story publishing system, a writer is able to draft a story and revise a story, a distributer can package the story, an agent can sell the story, and an editor can edit the story and suggest edits through a proofreader, a book seller can deliver story to consumers.\"",
      "<b>Its solution:</b> box titled \"Publish a Story\", <b>6 actors, 7 ovals, 9 lines</b>. Writer, Editor and Distributor on the left; Proofreader, Agent and Bookseller on the right.<pre>Writer ----- ( Draft a story )\nEditor ----- ( Review story )\n               ---- Proofreader\nEditor ----- ( Suggest edits )\n               ---- Proofreader\nWriter ----- ( Revise story )\n             ( Sell story ) --- Agent\nDistributor- ( Package story )\n             ( Deliver story to\n               consumers ) - Bookseller</pre>",
      "<b>Two notes on that solution:</b> the text says \"edit the story\" while the drawing writes \"Review story\": write Edit story, as in the question ‡. The consumers are not drawn as an actor: they only receive, and \"to consumers\" is part of the case name."
     ],
     "fig": [
      "oo-ucdraw"
     ],
     "figAt": {
      "oo-ucdraw": 4
     },
     "figH": {
      "oo-ucdraw": "Every past story, drawn step by step"
     }
    },
    {
     "h": "include and extend: the student enrollment example (book)",
     "pts": [
      "<b>include</b>: one use case always uses another one. The book: \"The Add Student use case <b>includes</b> the Verify Identity use case to verify the identity of the student.\" Drawn as a <b>dashed arrow</b> labelled &lt;&lt;include&gt;&gt; that points to the included case.",
      "<b>extend</b>: one use case adds to another one, only sometimes ‡. The book: \"The Purchase Textbook use case <b>extends</b> the Enroll in Class use case.\" Drawn as a <b>dashed arrow</b> labelled &lt;&lt;extend&gt;&gt; that points to the case being extended.",
      "<b>Figure 2, the ovals (7):</b> Add Student, Verify Identity, Enroll in Class, Change Student Information, View Student Information, Purchase Textbook, Transfer Credits.",
      "<b>Figure 2, plain lines:</b><pre>Student ---- ( Add Student )\n             ----- Registration\nStudent ---- ( Enroll in Class )\n             ----- Registration\n             ----- Financial Office\nStudent ---- ( Change Student Info )\nStudent ---- ( View Student Info )\nStudent ---- ( Transfer Credits )\n             ----- Department\n( Purchase Textbook ) ---- Bookstore</pre>The figure draws the Student twice only to avoid crossing lines.",
      "<b>Figure 2, dashed arrows:</b><pre>Add Student      --include--&gt; Verify Id.\nEnroll in Class  --include--&gt; Verify Id.\nChange St. Info  --include--&gt; Verify Id.\nView St. Info    --include--&gt; Verify Id.\nPurch. Textbook  --extend---&gt; Enroll in\n                              Class</pre>",
      "Notice that Add Student does not say <b>how</b> to add: in person, on the Web or by telephone. That is \"what without how\". In the exam use include and extend only when the story clearly says so; plain lines are enough for all the past stories."
     ],
     "fig": [
      "oo-incext"
     ],
     "figAt": {
      "oo-incext": 4
     },
     "figH": {
      "oo-incext": "include or extend: tap a case"
     }
    },
    {
     "h": "Use case scenario: the three areas",
     "pts": [
      "<b>What it is:</b> the written description of <b>one</b> case of the use case diagram: the detailed steps that are normally performed. It is drawn as a rectangle (a form) divided into areas.",
      "<b>Three main areas:</b> (1) a <b>header</b> area containing case identifiers and initiators; (2) <b>steps performed</b>; (3) a <b>footer</b> area containing preconditions, assumptions, questions, and other information.",
      "<b>Header fields:</b> Use case name, Unique ID, Area, Actor(s), Description, Triggering Event, Trigger type (External or Temporal).",
      "<b>Area is not actor.</b> Area = the system or part of the system the case belongs to. Actor = the one who starts the case. In the example: Area is Student System, Actor is Student. So \"actor and area <b>must</b> be the same\" is <b>False</b>.",
      "<b>External trigger</b>: something outside starts the case, such as the student clicking Submit. <b>Temporal trigger</b>: time starts it, such as a report printed every month ‡.",
      "<b>Steps area:</b> two columns. Left: \"Steps Performed (Main Path)\", numbered. Right: \"Information for Steps\", the data each step needs. The main path is what happens as long as no errors are encountered.",
      "<b>Footer fields:</b> Preconditions, Postconditions, Assumptions, Requirements Met, Outstanding Issues, Priority, Risk. <b>Precondition</b> = true <b>before</b> the case starts. <b>Postcondition</b> = true <b>after</b> it succeeds. Both are in the footer, even though a precondition comes first in time.",
      "<b>Exam trap:</b> \"Use case scenario is represented by a rectangle with only header and steps\" is <b>False</b>: the footer is missing."
     ],
     "fig": [
      "oo-areas"
     ],
     "figAt": {
      "oo-areas": 6
     },
     "figH": {
      "oo-areas": "Fill the form: header, steps or footer?"
     }
    },
    {
     "h": "Example 2: the scenario \"Change Student Information\"",
     "pts": [
      "<b>Header:</b><br>Use case name: Change Student Information<br>Unique ID: Student UC 005<br>Area: Student System<br>Actor(s): Student<br>Description: Allow student to change his or her own information, such as name, home address, home telephone, campus address, campus telephone, cell phone, and other information using a secure Web site.<br>Triggering Event: Student uses Change Student Information Web site, enters student ID and password, and clicks the Submit button.<br>Trigger type: External is ticked, Temporal is not.",
      "<b>Steps performed (main path):</b> the table above gives the 8 steps with the information for each one.",
      "<b>Footer:</b><br>Preconditions: Student is on the Change Student Information Web page.<br>Postconditions: Student has successfully changed personal information.<br>Assumptions: Student has a browser and a valid user ID and password.<br>Requirements Met: Allow students to be able to change personal information using a secure Web site.<br>Outstanding Issues: Should the number of times a student is allowed to logon be controlled?<br>Priority: Medium<br>Risk: Medium",
      "<b>To write your own scenario:</b> take one oval, write its header, number the steps from the trigger to the good ending, write next to each step the data it uses, then close with what must be true before, what is true after, and any open question."
     ],
     "table": [
      [
       "Step performed",
       "Information for the step"
      ],
      [
       "1. Student logs on to the secure Web server.",
       "Student ID, Password"
      ],
      [
       "2. Student record is read and password is verified.",
       "Student Record, Student ID, Password"
      ],
      [
       "3. Current student personal information is displayed on the Change Student Web page.",
       "Student Record"
      ],
      [
       "4. Student enters changes on the Change Student Web form and clicks Submit button.",
       "Change Student Web Form"
      ],
      [
       "5. Changes are validated on the Web server.",
       "Change Student Web Form"
      ],
      [
       "6. Change Student Journal record is written.",
       "Change Student Web Form"
      ],
      [
       "7. Student record is updated on the Student Master.",
       "Change Student Web Form, Student Record"
      ],
      [
       "8. Confirmation Web page is sent to the student.",
       "Confirmation Page"
      ]
     ]
    },
    {
     "h": "Activity diagram: what it shows and its 3 benefits",
     "pts": [
      "<b>Activity diagrams show:</b> (1) the <b>sequence of activities in a process</b>, including <b>sequential and parallel</b> activities; (2) <b>decisions</b> that are made.",
      "<b>Benefits of activity diagrams</b> (learn word for word):<br>(1) Define <b>locations of possible errors</b> and how to handle them.<br>(2) Define <b>participants</b> of the system and responsibilities of each.<br>(3) Define the <b>functions for each of the participants</b> to be implemented in code.",
      "<b>Lanes (swimlanes):</b> vertical columns, <b>one for each participant</b>, with his name at the top. An activity is drawn in the column of the one who does it. So the lanes define the participants and the functions of each.",
      "<b>Book:</b> an activity diagram is usually created for <b>one use case</b> and may show the different possible scenarios. Swimlanes show which activities are done on which platform (browser, server, mainframe) or by different user groups.",
      "<b>Use the activity diagram when</b> (book): (1) it helps to understand the activities of a use case; (2) the flow of control is complex; (3) there is a need to model workflow; (4) all scenarios need to be shown. It is <b>not needed</b> when the use case is simple or there is a need to model the change of state.",
      "<b>Also (book):</b> activity diagrams may be used to construct <b>test plans</b>: each event is tested to see that it goes to the next state, and each decision is tested to see that the correct path is taken. Extra text about each state and event is kept in a <b>repository</b> (a collection of text descriptions for the project)."
     ]
    },
    {
     "h": "Symbols of the activity diagram",
     "pts": [
      "The lecture lists six symbols: <b>Start, Process, Decision, Database, Directions, End</b>. The table shows how to draw each one.",
      "<b>Start or End?</b> Start is a black circle alone. End is a black circle inside a bigger empty circle, like an eye.",
      "<b>Guard condition:</b> the text in square brackets on an arrow that leaves a diamond, such as [Valid PIN] and [Invalid PIN]. The arrow is followed only when its condition is true.",
      "<b>Decision and merge</b> (book): the diamond is used for both. A <b>decision</b> (branch) has <b>one</b> arrow going in and <b>several</b> going out. A <b>merge</b> has several events combining into one.",
      "<b>Fork and join</b> (book): a long flat rectangle is a <b>synchronization bar</b> for parallel activities. <b>Fork</b>: one event goes in, several go out, and the activities run at the same time. <b>Join</b>: several events go in, one goes out.",
      "<b>Slide against book:</b> the slide shows the thick bar next to the word <b>Database</b> (together with an open rectangle divided by a line), while its own ATM example uses the bar to split and join arrows, as the book says ‡. If you are asked for the symbols, draw them as the slide; inside a diagram use the bar as a fork or a join."
     ],
     "table": [
      [
       "Symbol (slide)",
       "Shape",
       "Meaning"
      ],
      [
       "Start",
       "filled black circle",
       "initial state, one only"
      ],
      [
       "Process",
       "rectangle with rounded corners",
       "an activity, manual or automated"
      ],
      [
       "Decision",
       "diamond",
       "a question, one arrow out for each answer"
      ],
      [
       "Database",
       "long flat filled bar, or a rectangle open on one side with a line inside",
       "stored data (in the book the bar is a fork or a join)"
      ],
      [
       "Directions",
       "arrows: left, right, down, up",
       "the flow from one activity to the next"
      ],
      [
       "End",
       "black circle inside an empty circle",
       "final state"
      ]
     ],
     "fig": [
      "oo-symbols"
     ],
     "figAt": {
      "oo-symbols": 0
     },
     "figH": {
      "oo-symbols": "The symbols: tap one"
     }
    },
    {
     "h": "Example 3: activity diagram of the ATM system for ABC Bank",
     "pts": [
      "<b>Three lanes:</b> <b>Account Holder</b>, <b>ATM</b>, <b>Bank Server</b>. The third title is printed \"Book\" on the slide; it means Bank ‡.",
      "<b>Functions of each participant:</b><br>Account Holder (5): Insert Card, Enter PIN, Enter Withdrawal Amount, Take Funds, Take Card.<br>ATM (2): Log Session Out, Eject Card.<br>Bank Server (3): Verify PIN, Verify Sufficient Funds, Remove Funds From Account.",
      "<b>Start of the flow:</b> Start → Insert Card → Enter PIN → (cross to the server) Verify PIN → <b>first diamond</b>.<br>[Valid PIN] → back to the Account Holder: Enter Withdrawal Amount.<br>[Invalid PIN] → the bar at the right of the server lane.",
      "<b>Middle:</b> Enter Withdrawal Amount → Verify Sufficient Funds (server) → <b>second diamond</b>.<br>[Sufficient Funds] → a bar in the Account Holder lane that <b>forks</b> into two parallel activities: <b>Take Funds</b> and <b>Remove Funds From Account</b>.<br>[Insufficient Funds] → the same bar at the right as Invalid PIN.",
      "<b>End:</b> Take Funds, Remove Funds From Account and the arrow from the error bar all arrive at a bar in the ATM lane → <b>Log Session Out</b> → <b>Eject Card</b> → Take Card (Account Holder) → End.",
      "<b>What the picture teaches:</b> the two diamonds are the <b>locations of possible errors</b> (wrong PIN, not enough money), and both errors are handled the same way: log out and give the card back. That is benefit 1. The lanes are benefits 2 and 3.",
      "<b>Fine point ‡:</b> by the book’s definition a join waits for all its arrows. The error path does not go through Take Funds, so in strict UML the error arrow would enter through a merge (diamond). Copy the slide’s drawing if the ATM is asked."
     ],
     "table": [
      [
       "From (lane)",
       "Arrow label",
       "To (lane)"
      ],
      [
       "Start (Holder)",
       "",
       "Insert Card (Holder)"
      ],
      [
       "Insert Card (Holder)",
       "",
       "Enter PIN (Holder)"
      ],
      [
       "Enter PIN (Holder)",
       "",
       "Verify PIN (Server)"
      ],
      [
       "Verify PIN (Server)",
       "",
       "Diamond 1 (Server)"
      ],
      [
       "Diamond 1",
       "[Valid PIN]",
       "Enter Withdrawal Amount (Holder)"
      ],
      [
       "Diamond 1",
       "[Invalid PIN]",
       "Error bar (Server)"
      ],
      [
       "Enter Withdrawal Amount (Holder)",
       "",
       "Verify Sufficient Funds (Server)"
      ],
      [
       "Verify Sufficient Funds (Server)",
       "",
       "Diamond 2 (Server)"
      ],
      [
       "Diamond 2",
       "[Sufficient Funds]",
       "Fork bar (Holder)"
      ],
      [
       "Diamond 2",
       "[Insufficient Funds]",
       "Error bar (Server)"
      ],
      [
       "Fork bar (Holder)",
       "",
       "Take Funds (Holder) and Remove Funds From Account (Server)"
      ],
      [
       "Take Funds, Remove Funds, Error bar",
       "",
       "Join bar (ATM)"
      ],
      [
       "Join bar (ATM)",
       "",
       "Log Session Out (ATM)"
      ],
      [
       "Log Session Out (ATM)",
       "",
       "Eject Card (ATM)"
      ],
      [
       "Eject Card (ATM)",
       "",
       "Take Card (Holder)"
      ],
      [
       "Take Card (Holder)",
       "",
       "End (Holder)"
      ]
     ],
     "fig": [
      "oo-atmflow"
     ],
     "figAt": {
      "oo-atmflow": 4
     },
     "figH": {
      "oo-atmflow": "Walk the ATM activity diagram in three scenarios"
     }
    },
    {
     "h": "Example 4: activity diagram of Change Student Information (book)",
     "pts": [
      "<b>Three swimlanes:</b> Client Web Page (left), Web Server (middle), Mainframe (right). It is the same case as the scenario in Example 2, now drawn.",
      "<b>First half:</b> Start → Logon System → (Form Transmitted) → Receive Web Form → (User ID and Password) → Get Student Record → (Record Status) → <b>diamond in the Mainframe lane</b>.<br>Not Found → Display Error Message → (Send Error Message) → back to Logon System.<br>Found → (Exchange Data Placed In Message Queue) → Display Current Student Data → (Web Form Sent) → Enter Changes.",
      "<b>Second half:</b> Enter Changes → (Web Form Received) → Validate Changes → (Validation Status) → <b>diamond in the Web Server lane</b>.<br>Invalid Data Received → Display Error Message → back to Enter Changes.<br>Valid Data Received → <b>fork</b> in the Mainframe lane: Update Student Record and Create Change Student Journal Record at the same time → <b>join</b> → (Valid Update) → Display Confirmation → (Confirmation Sent) → End.",
      "<b>Cancel:</b> two arrows labelled Cancel go straight to End, one from Logon System and one from Enter Changes.",
      "<b>Each path through the decisions is a different scenario.</b> Main path: Logon System, Receive Web Form, Get Student Record, Display Current Student Data, Enter Changes, Validate Changes, Update Student Record, Create Change Student Journal Record, Display Confirmation. Another one: Logon System, Receive Web Form, Get Student Record, Display Error Message."
     ]
    },
    {
     "h": "Draw an activity diagram from a story; the three diagrams compared",
     "pts": [
      "<b>The story (ours):</b> \"A student requests a book. The system checks if it is available. If not, it displays a message. If yes, the system records the loan while the librarian hands over the book. Then the student takes the book.\"",
      "<b>Step 1. Participants = lanes:</b> Student, System, Librarian. Draw three columns and write the names at the top.",
      "<b>Step 2. Ask what happens first, what happens second,</b> and so on. Each verb is a rounded rectangle in the lane of the one who does it.",
      "<b>Step 3. Each \"if\" is a diamond</b> with one arrow for each answer and a guard on it: [Available], [Not available].",
      "<b>Step 4. \"While\", \"at the same time\"</b> means parallel: a fork bar before the two activities and a join bar after them.",
      "<b>Step 5. Add one Start and the End, and check</b> that every path reaches the End.<pre>(*) Start\n -&gt; Request book          [Student]\n -&gt; Check availability    [System]\n -&gt; &lt;diamond&gt;             [System]\n    [Not available]\n      -&gt; Display message  [System]\n      -&gt; End\n    [Available]\n      -&gt; ==== fork ====\n         Record loan      [System]\n         Hand over book   [Librarian]\n         ==== join ====\n      -&gt; Take book        [Student]\n      -&gt; End</pre>In this text drawing the name in brackets at the right is the lane.",
      "<b>Key words in the questions:</b> \"without how / without details / external actors\" → use case <b>diagram</b>. \"Detailed steps of each case / header / footer\" → use case <b>scenario</b>. \"Participants, functions, lanes, decisions, parallel\" → <b>activity</b> diagram.",
      "<b>Same case, three views:</b> Withdraw Cash is one oval in the use case diagram; its scenario writes the steps in words; its activity diagram draws those steps in lanes with the two decisions.",
      "\"Activity diagram defines participants\" and \"defines functions of the participants\" are both true, so the full answer in the exam is the choice that has <b>both</b>."
     ],
     "table": [
      [
       "",
       "Use case diagram",
       "Use case scenario",
       "Activity diagram"
      ],
      [
       "Form",
       "drawing",
       "written form in 3 areas",
       "drawing in lanes"
      ],
      [
       "Covers",
       "the whole system",
       "one case",
       "usually one case"
      ],
      [
       "People",
       "actors outside the box",
       "actor in the header",
       "one lane each"
      ],
      [
       "Steps?",
       "no (what, not how)",
       "yes, numbered",
       "yes, with arrows"
      ],
      [
       "Decisions?",
       "no",
       "main path only",
       "yes, diamonds"
      ]
     ]
    }
   ],
   "cards": [
    [
     "What does UML stand for, and what is it?",
     "Unified Modelling Language: a representation of an object oriented programming software, starting by the preliminary design of the system till the coding of the system."
    ],
    [
     "The six UML diagrams in order",
     "1. Use case diagram\n2. Use case scenario\n3. Activity diagram\n4. Sequence diagram\n5. Communication diagram\n6. Class diagram"
    ],
    [
     "What is a use case diagram used to define?",
     "1. What to do without how.\n2. External actors."
    ],
    [
     "Symbols of the use case diagram",
     "Actor: stick figure with the name under it.\nCase: oval with the case name inside.\nThe system is a rectangle around the ovals, and plain lines join actors to cases."
    ],
    [
     "ATM use case diagram: actors and cases",
     "Customer: Check Balances, Deposit Funds, Withdraw Cash, Transfer Funds.\nATM Technician: Maintenance, Repair.\nBank: joined to all six."
    ],
    [
     "A case is done by two actors. How do you draw it?",
     "One oval only, with a line to each of the two actors."
    ],
    [
     "include and extend (book)",
     "include: the case always uses the other one; dashed arrow to the included case (Add Student includes Verify Identity).\nextend: the case adds to another one; dashed arrow to the extended case (Purchase Textbook extends Enroll in Class)."
    ],
    [
     "The three main areas of a use case scenario",
     "1. A header area containing case identifiers and initiators.\n2. Steps performed.\n3. A footer area containing preconditions, assumptions, questions, and other information."
    ],
    [
     "Header fields of a scenario",
     "Use case name, Unique ID, Area, Actor(s), Description, Triggering Event, Trigger type (External or Temporal)."
    ],
    [
     "Footer fields of a scenario",
     "Preconditions, Postconditions, Assumptions, Requirements Met, Outstanding Issues, Priority, Risk."
    ],
    [
     "Precondition and postcondition: what is the difference?",
     "Precondition: true before the case starts (the student is on the Web page).\nPostcondition: true after the case succeeds (the information was changed).\nBoth are in the footer."
    ],
    [
     "What do activity diagrams show?",
     "1. The sequence of activities in a process, including sequential and parallel activities.\n2. Decisions that are made."
    ],
    [
     "Benefits of activity diagrams",
     "1. Define locations of possible errors and how to handle them.\n2. Define participants of the system and responsibilities of each.\n3. Define the functions for each of the participants to be implemented in code."
    ],
    [
     "Start and End symbols of the activity diagram",
     "Start: a filled black circle.\nEnd: a black circle inside an empty circle."
    ],
    [
     "Decision symbol and guard condition",
     "Decision: a diamond, one arrow in and several out.\nGuard: the condition in square brackets on each outgoing arrow, such as [Valid PIN]."
    ],
    [
     "Fork and join (book)",
     "Fork: one arrow enters the bar and several leave, so activities run in parallel.\nJoin: several arrows enter the bar and one leaves."
    ],
    [
     "What is a lane (swimlane)?",
     "A vertical column for one participant. The activities drawn inside it are the functions of that participant."
    ],
    [
     "ATM activity diagram: lanes and decisions",
     "Lanes: Account Holder, ATM, Bank Server.\nDecisions: is the PIN valid? are the funds sufficient?"
    ]
   ],
   "qa": [
    [
     "An automated teller machine (ATM) is a banking subsystem that provides bank customers with access to financial transactions in a public space without the need for a cashier, clerk or bank teller. Customer uses bank ATM to check balances of his/her bank accounts, deposit funds, withdraw cash and/or transfer funds. ATM Technician provides maintenance and repairs. All these use cases also involve Bank actor whether it is related to customer transactions or to the ATM servicing. Draw the use-case diagram.",
     "Box: \"Bank ATM\" (subsystem) with 6 ovals inside.\nActors outside: Customer and ATM Technician on the left, Bank on the right.\n\nCustomer: Check Balances, Deposit Funds, Withdraw Cash, Transfer Funds (4 lines).\nATM Technician: Maintenance, Repair (2 lines).\nBank: all 6 cases (6 lines).\n\nTotal: 3 actors, 6 ovals, 12 plain lines. Draw each actor and each oval once.",
     "Revision sheet"
    ],
    [
     "In a story publishing system, a writer is able to draft a story and revise a story, a distributer can package the story, an agent can sell the story, and an editor can edit the story and suggest edits through a proofreader, a book seller can deliver story to consumers. Draw the use case diagram describing this system. What does a use case diagram generally describe?",
     "Box: \"Publish a Story\" with 7 ovals. Six actors outside.\n\nWriter: Draft a story, Revise story.\nEditor: Edit story, Suggest edits.\nProofreader: Edit story, Suggest edits (the same two ovals).\nDistributor: Package story.\nAgent: Sell story.\nBookseller: Deliver story to consumers.\n\nTotal: 9 lines. (The sheet's drawing names the Edit oval \"Review story\".)\n\nA use case diagram describes what to do without how, and the external actors.",
     "Revision sheet"
    ],
    [
     "What are the benefits of the activity diagram in UML?",
     "1. Define locations of possible errors and how to handle them.\n2. Define participants of the system and responsibilities of each.\n3. Define the functions for each of the participants to be implemented in code.",
     "Revision sheet"
    ],
    [
     "A hospital system requires a patient to make appointments and cancel appointments through a scheduler, request medicine from a doctor. Draw a use case diagram of patient's activities.",
     "Actors: Patient on the left, Scheduler and Doctor on the right.\nThree ovals: Cancel Appointment, Make Appointment, Request Medication.\n\nPatient is joined to all three.\nScheduler is joined to Cancel Appointment and Make Appointment.\nDoctor is joined to Request Medication.\n\nTotal: 6 lines. The sheet draws no box; add one titled Hospital System.",
     "Revision sheet"
    ],
    [
     "What are the three main areas of a use case scenario? List what each one contains, using the case Change Student Information.",
     "1. Header (case identifiers and initiators): name Change Student Information, Unique ID Student UC 005, area Student System, actor Student, description, triggering event (the student enters the ID and password and clicks Submit), trigger type External.\n2. Steps performed (main path): 8 numbered steps from logging on to the confirmation page, each with the information it needs.\n3. Footer: preconditions, postconditions, assumptions, requirements met, outstanding issues, priority Medium, risk Medium."
    ],
    [
     "Draw a table of the symbols of the activity diagram and explain fork, join and guard condition.",
     "Start: filled black circle.\nProcess: rectangle with rounded corners.\nDecision: diamond.\nDatabase: thick flat bar or open rectangle (slide).\nDirections: arrows.\nEnd: black circle inside an empty circle.\n\nFork: one arrow enters a bar and several leave; the activities run in parallel.\nJoin: several arrows enter a bar and one leaves.\nGuard: a condition in square brackets on an arrow leaving a diamond, such as [Valid PIN]."
    ],
    [
     "Describe the ATM activity diagram: the lanes, the functions of each participant, and what happens in each error.",
     "Lanes: Account Holder, ATM, Bank Server.\n\nAccount Holder: Insert Card, Enter PIN, Enter Withdrawal Amount, Take Funds, Take Card.\nATM: Log Session Out, Eject Card.\nBank Server: Verify PIN, Verify Sufficient Funds, Remove Funds From Account.\n\nInvalid PIN or insufficient funds: the flow skips the money and goes directly to Log Session Out, Eject Card, Take Card, End.\nSufficient funds: Take Funds and Remove Funds From Account run in parallel, then the same ending."
    ],
    [
     "Is the order of the UML diagrams important? Explain.",
     "Yes. UML goes from the preliminary design to the coding. The use case diagram comes first and gives the actors and cases. The scenario writes the steps of one case. The activity and sequence diagrams draw those steps. The class diagram comes after them, because it needs the objects and the methods they showed. Each diagram uses the result of the earlier ones."
    ]
   ],
   "quiz": [
    {
     "q": "Use case diagram defines the following:",
     "o": [
      [
       "what the system does in details",
       "Details are exactly what this diagram leaves out. They are written in the steps area of the scenario."
      ],
      [
       "external actors",
       "True but incomplete: the diagram also defines what the system does, without the details."
      ],
      [
       "what the system does without details",
       "True but incomplete: the diagram also defines who the external actors are."
      ],
      [
       "external actors and what the system does without details (b and c)",
       "Correct. The lecture gives two uses: what to do without how, and external actors."
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22 · Revision sheet"
    },
    {
     "q": "The following UML diagram defines the functions of the participants of a case to be implemented in code:",
     "o": [
      [
       "use case diagram",
       "It shows actors and cases only. It has no lanes and does not list the functions each participant performs."
      ],
      [
       "use case scenario",
       "It writes the steps of a case in words. Defining functions to be coded is a stated benefit of another diagram."
      ],
      [
       "communication diagram",
       "It shows objects, links and numbered messages, not the participants and their functions in lanes."
      ],
      [
       "activity diagram",
       "Correct. This is its third benefit: define the functions for each of the participants to be implemented in code."
      ]
     ],
     "a": 3,
     "src": "Revision sheet"
    },
    {
     "q": "Activity diagram defines",
     "o": [
      [
       "cases of the system without how",
       "That is the job of the use case diagram: what to do without how."
      ],
      [
       "participants of the system",
       "True but incomplete: the functions of those participants are defined too."
      ],
      [
       "functions of the participants of the systems",
       "True but incomplete: the participants themselves are defined too, as lanes."
      ],
      [
       "participants of a case and functions of the participants (b and c)",
       "Correct. Benefits 2 and 3 of the lecture: the participants with their responsibilities, and the functions of each."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25 · Revision sheet"
    },
    {
     "q": "Use case scenario is represented by a rectangle with only header and steps",
     "o": [
      [
       "True",
       "The word only makes it wrong: a third area, the footer, holds the preconditions, assumptions and questions."
      ],
      [
       "False",
       "Correct. There are three main areas: header, steps performed and footer."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "In the lecture’s ATM use case diagram, which actor is joined to all six use cases?",
     "o": [
      [
       "Customer",
       "The Customer is joined to four cases only: Check Balances, Deposit Funds, Withdraw Cash and Transfer Funds."
      ],
      [
       "Bank",
       "Correct. The story says all these use cases also involve the Bank actor."
      ],
      [
       "ATM Technician",
       "He is joined to two cases only, Maintenance and Repair."
      ],
      [
       "Bank teller",
       "The teller is not an actor here. The ATM works without the need for a cashier, clerk or teller."
      ]
     ],
     "a": 1
    },
    {
     "q": "How is a use case drawn?",
     "o": [
      [
       "A stick figure with the name under it",
       "This is the symbol of an actor, who stays outside the system box."
      ],
      [
       "A rectangle with rounded corners",
       "This is the symbol of a process in the activity diagram."
      ],
      [
       "An oval with the name inside it",
       "Correct. The slide shows an oval with Case_Name written in it."
      ],
      [
       "A diamond with one arrow going in",
       "This is the symbol of a decision in the activity diagram."
      ]
     ],
     "a": 2
    },
    {
     "q": "\"A guest is able to book a room and pay the bill. A receptionist is able to book a room for guests and print the daily report.\" How many ovals are needed?",
     "o": [
      [
       "2",
       "Two is the number of actors, the guest and the receptionist, not the number of cases."
      ],
      [
       "3",
       "Correct. Book room, Pay bill and Print daily report. Book room is one oval joined to both actors."
      ],
      [
       "4",
       "This counts Book room twice. A shared case is drawn once with two lines."
      ],
      [
       "5",
       "This adds the actors to the ovals. Actors are stick figures outside the box."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the hospital story, \"cancel appointments through a scheduler\" means that",
     "o": [
      [
       "the scheduler is a second actor on the same oval",
       "Correct. The patient and the scheduler are both joined to Cancel Appointment."
      ],
      [
       "the scheduler is a separate use case",
       "A use case is an action. The scheduler is someone who takes part, so it is an actor."
      ],
      [
       "the scheduler replaces the patient in this case",
       "The patient still starts the case; the sheet’s drawing joins both of them to the oval."
      ],
      [
       "two ovals named Cancel Appointment are needed",
       "A case is drawn once however many actors share it."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which field belongs to the header area of a use case scenario?",
     "o": [
      [
       "Assumptions",
       "Assumptions, such as having a valid user ID, are written in the footer."
      ],
      [
       "Outstanding issues",
       "These are the open questions, and questions belong to the footer."
      ],
      [
       "Triggering event",
       "Correct. The header holds the identifiers and initiators: name, area, actor, description and triggering event."
      ],
      [
       "Postconditions",
       "Postconditions say what is true after success, and they are listed in the footer."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the scenario Change Student Information, what is the postcondition?",
     "o": [
      [
       "Student is on the Change Student Information Web page.",
       "This is the precondition: it must be true before the case starts."
      ],
      [
       "Student has a browser and a valid user ID and password.",
       "This is the assumption written in the footer, not the result of the case."
      ],
      [
       "Should the number of times a student is allowed to logon be controlled?",
       "This is the outstanding issue, a question not yet decided."
      ],
      [
       "Student has successfully changed personal information.",
       "Correct. A postcondition is what is true after the case ends successfully."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the END symbol of an activity diagram?",
     "o": [
      [
       "A black circle inside an empty circle",
       "Correct. It looks like an eye, and every path must reach it."
      ],
      [
       "A filled black circle alone",
       "This is the Start symbol. The end has an extra circle around it."
      ],
      [
       "A diamond",
       "A diamond is a decision with one outgoing arrow for each answer."
      ],
      [
       "An X at the bottom of a dashed line",
       "That X ends a lifeline in a sequence diagram, not an activity diagram."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the ATM activity diagram, which activity is in the ATM lane?",
     "o": [
      [
       "Verify PIN",
       "The Bank Server verifies the PIN, so it is in the third lane."
      ],
      [
       "Eject Card",
       "Correct. The ATM lane has two activities: Log Session Out and Eject Card."
      ],
      [
       "Insert Card",
       "The Account Holder inserts the card, so it is in the first lane."
      ],
      [
       "Remove Funds From Account",
       "The money is taken off the balance by the Bank Server, in the third lane."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the ATM activity diagram the PIN is valid but the funds are not sufficient. Which activity does NOT happen?",
     "o": [
      [
       "Log Session Out",
       "It happens in every path: the error arrow leads to the bar just before it."
      ],
      [
       "Eject Card",
       "The card is always given back, so this activity is on the error path too."
      ],
      [
       "Take Funds",
       "Correct. Take Funds comes only after the guard [Sufficient Funds]."
      ],
      [
       "Enter Withdrawal Amount",
       "It happened already: it follows [Valid PIN] and comes before the funds are checked."
      ]
     ],
     "a": 2
    },
    {
     "q": "The text [Valid PIN] on an arrow leaving a diamond is called",
     "o": [
      [
       "a guard condition",
       "Correct. It is the condition that must be true for the flow to follow this arrow."
      ],
      [
       "a precondition",
       "A precondition is written in the footer of a scenario and is true before the case starts."
      ],
      [
       "a swimlane",
       "A swimlane is a column that belongs to one participant."
      ],
      [
       "a triggering event",
       "The triggering event starts a use case and is written in the header of the scenario."
      ]
     ],
     "a": 0
    },
    {
     "q": "Two activities must run at the same time. What comes just before them?",
     "o": [
      [
       "A diamond with two guards",
       "A diamond chooses one path according to a condition; only one of the two would happen."
      ],
      [
       "A second Start circle",
       "The diagram has one start. Parallel work is split later, inside the flow."
      ],
      [
       "A join bar",
       "A join collects parallel paths into one, so it comes after the activities."
      ],
      [
       "A fork bar",
       "Correct. One arrow enters the bar and several leave, so the activities run in parallel."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which diagram is the FIRST in the order of the lecture?",
     "o": [
      [
       "Class diagram",
       "It is the last of the six: it needs the classes and methods found by the others."
      ],
      [
       "Use case diagram",
       "Correct. The work starts from what the system does and who uses it."
      ],
      [
       "Activity diagram",
       "It is the third, after the use case diagram and the scenario."
      ],
      [
       "Sequence diagram",
       "It is the fourth; it draws the processing described in the scenario."
      ]
     ],
     "a": 1
    },
    {
     "q": "In use case scenario, the ……. area contains pre-conditions and post-conditions of a specific case",
     "o": [
      [
       "header",
       "The header contains case identifiers and initiators: use case name, area, actor, description, triggering event."
      ],
      [
       "steps",
       "The middle area lists the steps performed and the information for each step, not the conditions."
      ],
      [
       "footer",
       "Correct. The footer area contains preconditions, assumptions, questions and other information (L8, Use case scenario). The example shows Preconditions and Postconditions in the last part."
      ],
      [
       "all of the mentioned",
       "Only one area holds the conditions. The header and the steps have other content."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "In the header area of the use case scenario, actor and area can be the same",
     "o": [
      [
       "True",
       "Correct. Nothing forbids it: the header has two separate fields, the area (which part of the system) and the actor (who starts the case). In the lecture example they are different, Student System and Student, so they are not required to be the same, but they can be. The 2022/23 paper asks the opposite sentence with <b>must</b>, and that one is False. No official key exists for this paper."
      ],
      [
       "False",
       "False would need a rule that forbids equal names, and the lecture has no such rule. What is wrong is the word must, used in the other years."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The following UML diagram describes the detailed steps of each case in the use case diagram",
     "o": [
      [
       "use case scenario",
       "Correct. The use case scenario has a middle area with the steps performed for one use case (L8). The book says it describes in words the steps that are normally performed."
      ],
      [
       "class diagram",
       "The class diagram shows the static features of the system and does not represent any particular processing, so it has no steps."
      ],
      [
       "communication diagram",
       "It shows objects and the messages between them, not the written steps of a use case."
      ],
      [
       "activity diagram",
       "It shows the sequence of activities and decisions, and its stated benefits are the participants and their functions. The one written for each case with its steps is the scenario."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "In the header area of the use case scenario, actor and area must be the same",
     "o": [
      [
       "True",
       "The word must is the mistake. The area is the part of the system, and the actor is the one who starts the case."
      ],
      [
       "False",
       "Correct. They are two separate fields. In the lecture example the area is Student System and the actor is Student, so they do not have to be the same (L8, Use case Scenario example; the 2022/23 solved copy also says False)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The following UML diagram defines external actors and what the system does without how",
     "o": [
      [
       "use case diagram",
       "Correct. The use case diagram is used to define what to do without how, and the external actors (L8, Use Case Diagram; sheet MCQ 38)."
      ],
      [
       "use case scenario",
       "The scenario goes further and writes the steps performed for one case, so it does describe how the case runs."
      ],
      [
       "communication diagram",
       "The communication diagram shows objects and the numbered messages they send each other."
      ],
      [
       "activity diagram",
       "The activity diagram shows the sequence of activities, the decisions and the participants."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "In activity diagrams, for a given case, participants and their functions are defined as lanes",
     "o": [
      [
       "True",
       "Correct. The ATM activity diagram has vertical lanes, one for each participant, and the activities inside a lane are his functions (L8, Activity Diagram Example; the book calls them swimlanes)."
      ],
      [
       "False",
       "The lanes are exactly how the diagram shows who does what, and defining participants and their functions is one of its benefits."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Actor and area defined in the header of use case scenario must be the same",
     "o": [
      [
       "True",
       "The word must is the mistake. The area is the part of the system, and the actor is the one who starts the case."
      ],
      [
       "False",
       "Correct. They are two separate fields. In the lecture example the area is Student System and the actor is Student (L8, Use case Scenario example)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "Vertical lanes in activity diagrams define participants of a task and functions of each participant",
     "o": [
      [
       "True",
       "Correct. Each vertical lane belongs to one participant, and the activities drawn inside it are his functions (L8, Activity Diagram Example, with three lanes: Account Holder, ATM and Bank Server, printed \"Book\" on the slide)."
      ],
      [
       "False",
       "Defining the participants and their functions is one of the benefits of the diagram, and the lanes are how it is shown."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "In UML, the order of diagrams is not important",
     "o": [
      [
       "True",
       "Each diagram is built from the one before it, for example the scenario describes one case of the use case diagram, so the order matters."
      ],
      [
       "False",
       "Correct. UML represents the software from the preliminary design to the coding, and the book gives numbered steps: the use case model first, then activity and sequence diagrams, then class diagrams (L8; book p129)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "Use case scenario is a diagram is represented by a rectangle divided into the following areas",
     "o": [
      [
       "header and footer",
       "The steps performed are missing, and they are the main part of the scenario."
      ],
      [
       "steps and footer",
       "The header is missing. It has the name of the case, the area, the actor and the triggering event."
      ],
      [
       "header, steps and footer",
       "Correct. The three main areas are a header area, the steps performed and a footer area (L8, Use case scenario)."
      ],
      [
       "header and footer (printed twice on the paper)",
       "The paper prints this choice twice. It is wrong for the same reason: the steps are missing."
      ]
     ],
     "a": 2,
     "src": "Exam 2021/22"
    },
    {
     "q": "The order of UML diagrams is not important",
     "o": [
      [
       "True",
       "Each diagram is built from the one before it, so changing the order would leave the later ones without their input."
      ],
      [
       "False",
       "Correct. UML goes from the preliminary design to the coding, and the book gives numbered steps: the use case model first, then activity and sequence diagrams, then class diagrams (L8; book p129)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 9,
   "title": "UML 2: Sequence, Communication and Class Diagrams",
   "notes": [
    {
     "h": "Sequence diagram: definition and symbols",
     "pts": [
      "<b>Definition and benefits</b> (Essay 14 asks for exactly these two lines):<br>(1) Sequence diagrams can illustrate a <b>succession of interactions between classes or object instances over time</b>.<br>(2) Sequence diagrams are often used to <b>illustrate the processing described in use case scenarios</b>.",
      "<b>Time goes down.</b> The first message is at the top and the last one is at the bottom. Objects are side by side; the one that starts is on the <b>left</b>.",
      "<b>The picture of any sequence diagram:</b><pre>[ ::Class ]          [ Object::Class ]\n     :                      :\n    | |  method(Parameter) | |\n    | |-------------------&gt;| |\n    | |      return        | |\n    | |&lt; - - - - - - - - -| |\n    | |                     :\n    | | asynchronousSignal( )\n    | |-------------------&gt;| |\n    | |                    | |\n     X                      X</pre>This is Figure 5 of the book. The boxes are the objects, the dotted lines are lifelines, the double lines are bars. The arrow of the asynchronous signal has half a head and also points to the right.",
      "<b>Messages belong to the receiving class.</b> If the arrow order( ) points to Waiter, then order( ) is a <b>method of class Waiter</b>. This is how a sequence diagram becomes code.",
      "<b>Sheet MCQ 43:</b> sequence diagrams define the <b>classes of the system, and method names connecting them in order of execution</b>: classes + methods + order, all three."
     ],
     "table": [
      [
       "Part",
       "How to draw it",
       "Meaning"
      ],
      [
       "Object or class",
       "box at the top",
       "who takes part; an actor may be a stick figure"
      ],
      [
       "Lifeline",
       "dashed vertical line under the box",
       "the time from creation until destruction"
      ],
      [
       "Activation bar (focus of control)",
       "thin vertical rectangle on the lifeline",
       "the object is busy doing something"
      ],
      [
       "Message",
       "horizontal arrow with a name and ( )",
       "sender to receiver"
      ],
      [
       "Return",
       "arrow back, sometimes dashed",
       "the answer to a message"
      ],
      [
       "X",
       "at the bottom of the lifeline",
       "the object is destroyed"
      ]
     ],
     "fig": [
      "oo-seqparts"
     ],
     "figAt": {
      "oo-seqparts": 2
     },
     "figH": {
      "oo-seqparts": "The parts of a sequence diagram: tap one"
     }
    },
    {
     "h": "Names, arrows and message formats (book)",
     "pts": [
      "<b>Names in the boxes:</b><br><code>objectName:</code> a name with a colon after it represents an <b>object</b>.<br><code>:class</code> a colon with a name after it represents a <b>class</b>.<br><code>objectName:class</code> represents an <b>object in a class</b>, such as A : ATM.",
      "The exam papers and the book’s figures print <b>two colons</b>, ::Customer. Copy the name exactly as it is printed.",
      "<b>Synchronous call</b>: solid arrow head. The sender <b>waits</b> for a response. It is the most common kind.<br><b>Asynchronous call</b>: half (or open) arrow head. It is sent <b>without expecting a return</b>, for example using a menu to run a program.<br><b>Return</b>: an arrow back, sometimes with a dashed line.",
      "<b>Message formats:</b><pre>messageName()\n\nmessageName(parameter1, parameter2 ...)\n\nmessageName(parameterType:\n   parameterName(defaultValue))</pre>A message may also be a stereotype such as <b>«Create»</b>, which means that a new object is created as a result of the message.",
      "<b>Where sequence diagrams come from:</b> they are derived from use case analysis. Each use case scenario may create one sequence diagram, but they are not always created for minor scenarios. In design they are refined to derive the methods and the relationships between the classes."
     ]
    },
    {
     "h": "Example 1: the ATM sequence diagram",
     "pts": [
      "<b>Four boxes from left to right:</b> C : customer, A : ATM, Accnt : Account, CKA : Checking Account. The last box is drawn <b>lower</b>, beside message 8, because it takes part only later.",
      "The slide numbers its 19 messages. The table gives each one: draw 19 horizontal arrows, one under the other, from the sender’s bar to the receiver’s bar.",
      "<b>Read it as a story:</b> 1 to 3 the card and the PIN; 4 and 5 the ATM asks the Account to verify the PIN; 6 to 9 the option and the amount; 10 to 13 the transaction goes to the Account, which withdraws from the Checking Account; 14 to 19 cash, continuation, terminate and receipt.",
      "The slide has some typing slips (Reqauest, Amoutn, Accont); the names in the table are corrected ‡."
     ],
     "table": [
      [
       "No.",
       "Message",
       "From",
       "To"
      ],
      [
       "1",
       "Insert ATM Card()",
       "customer",
       "ATM"
      ],
      [
       "2",
       "Request Pin()",
       "ATM",
       "customer"
      ],
      [
       "3",
       "Pin Entered()",
       "customer",
       "ATM"
      ],
      [
       "4",
       "verify pin()",
       "ATM",
       "Account"
      ],
      [
       "5",
       "Pin OK()",
       "Account",
       "ATM"
      ],
      [
       "6",
       "Request Option()",
       "ATM",
       "customer"
      ],
      [
       "7",
       "Option Entered()",
       "customer",
       "ATM"
      ],
      [
       "8",
       "Request Amount()",
       "ATM",
       "customer"
      ],
      [
       "9",
       "Amount Entered()",
       "customer",
       "ATM"
      ],
      [
       "10",
       "Process Transaction()",
       "ATM",
       "Account"
      ],
      [
       "11",
       "withdraw checking account()",
       "Account",
       "Checking Account"
      ],
      [
       "12",
       "withdraw successful()",
       "Checking Account",
       "Account"
      ],
      [
       "13",
       "Transaction Successful()",
       "Account",
       "ATM"
      ],
      [
       "14",
       "Dispense Cash()",
       "ATM",
       "customer"
      ],
      [
       "15",
       "Request take cash()",
       "ATM",
       "customer"
      ],
      [
       "16",
       "take cash()",
       "customer",
       "ATM"
      ],
      [
       "17",
       "Request Continuation()",
       "ATM",
       "customer"
      ],
      [
       "18",
       "Terminate()",
       "customer",
       "ATM"
      ],
      [
       "19",
       "Print Receipt()",
       "ATM",
       "customer"
      ]
     ],
     "fig": [
      "oo-atmseq"
     ],
     "figAt": {
      "oo-atmseq": 2
     },
     "figH": {
      "oo-atmseq": "The ATM: 19 messages, one at a time"
     }
    },
    {
     "h": "How to build a sequence diagram from a story",
     "pts": [
      "<b>The story (ours):</b> \"A driver presses the button of a parking gate. The gate asks the parking system to find a place. The system answers with the place number. The gate prints a ticket for the driver.\"",
      "<b>Step 1. Objects:</b> ::Driver, ::Gate, ::ParkingSystem. Put the one who starts at the left, and neighbours who talk to each other side by side.",
      "<b>Step 2. Write each sentence as: sender, message, receiver.</b><br>(1) Driver → pressButton( ) → Gate<br>(2) Gate → findPlace( ) → ParkingSystem<br>(3) ParkingSystem → placeNumber( ) → Gate<br>(4) Gate → printTicket( ) → Driver",
      "<b>Step 3. Draw</b> the boxes, the dashed lifelines and the arrows from top to bottom. Put a bar where an object is working and an X at the end of each lifeline.<pre>[::Driver]    [::Gate] [::ParkingSystem]\n    |             |             |\n    |pressButton()|             |\n    |------------&gt;|             |\n    |             | findPlace() |\n    |             |------------&gt;|\n    |             |placeNumber()|\n    |             |&lt;------------|\n    |printTicket()|             |\n    |&lt;------------|             |\n    X             X             X</pre>",
      "<b>Check:</b> every arrow touches exactly two lifelines, has a name with ( ), and each one is <b>lower</b> than the one before it."
     ]
    },
    {
     "h": "Communication diagram: definition and parts",
     "pts": [
      "<b>Definition (lecture):</b> a <b>simplified version of sequence diagram</b>. It is an <b>extension of sequence diagram</b> that shows the <b>objects along with the messages that travel from one to another</b>. In addition to the <b>associations among objects</b>, it shows the messages the objects send each other.",
      "<b>Three parts</b> (book): (1) <b>objects</b>, also called participants; (2) the communication <b>links</b>; (3) the <b>messages</b> that can be passed along those links. It is also known as a <b>collaboration diagram</b>.",
      "<b>How to draw it:</b> each object is a box drawn <b>once</b>, anywhere on the page. A line (link) joins two objects that talk. On the link write each message as <b>number: name( )</b> with a small arrow for its direction.",
      "<b>Why the numbers?</b> There is no top and bottom here, so the <b>sequence number</b> is the only thing that shows the time order. A communication diagram without numbers is incomplete.",
      "<b>Same information, different emphasis:</b> the communication diagram emphasizes the <b>organization of objects</b>; the sequence diagram emphasizes the <b>time ordering of messages</b>. Some UML software converts one to the other with the click of a button."
     ],
     "table": [
      [
       "",
       "Sequence diagram",
       "Communication diagram"
      ],
      [
       "Objects",
       "in a row at the top",
       "anywhere, each once"
      ],
      [
       "Order shown by",
       "position: top to bottom",
       "numbers on the messages"
      ],
      [
       "Lifelines, bars, X",
       "yes",
       "no"
      ],
      [
       "Link between objects",
       "no line, only arrows",
       "one line for each pair that talks"
      ],
      [
       "Emphasis",
       "time ordering",
       "organization of objects"
      ]
     ]
    },
    {
     "h": "Example 2: Client and Transaction (slide), student admission (book)",
     "pts": [
      "<b>Slide, left side (sequence):</b> three boxes : Client, : Transaction, p : ODBCProxy. The Transaction box is lower, because message 1 creates it.<pre>1: &lt;&lt;create&gt;&gt;\n   Client -&gt; Transaction   (dashed)\n2: operation(a, d, o)\n   Client -&gt; Transaction\n2.1: setValues(p1 = d, p2 = 3.4)\n   Transaction -&gt; ODBCProxy\n2.2: setValues(p1 = a, p2 = CO)\n   Transaction -&gt; ODBCProxy\n2.3: committed\n   Transaction -&gt; Client   (dashed)\n3: &lt;&lt;destroy&gt;&gt;\n   Client -&gt; Transaction, then X</pre>",
      "<b>Slide, right side (the same, as communication):</b> only <b>two links</b>.<pre>[ : Client ]\n     |   down: 1 &lt;&lt;create&gt;&gt;,\n     |         2 operation(a, d, o),\n     |         3 &lt;&lt;destroy&gt;&gt;\n     |   up:   2.3 committed\n[ : Transaction ]\n     |   right: 2.1 setValues(...),\n     |          2.2 setValues(...)\n[ p : ODBCProxy ]</pre>On the slide the ODBCProxy box is to the right of Transaction. Client and ODBCProxy have no link: they never talk directly.",
      "<b>The red labels of the slide:</b> Object (the boxes), Time (an arrow going down), Focus of Control (Activation) (the bars), Link (the line) and Messages. Numbers such as <b>2.1</b> mean \"inside message 2\" ‡.",
      "<b>Book, Figure 6 (sequence, student admission):</b> ::newStudentUserInterface, ::Student, ::dorm, ::program.<pre>UserInterface -&gt; Student: initialize( )\nStudent -&gt; UserInterface:\n              return studentNumber\nUserInterface -&gt; dorm: selectDorm( )\ndorm -&gt; UserInterface:\n              return dormRoom\nUserInterface -&gt; program:\n              selectProgram( )\nprogram -&gt; UserInterface:\n              return programAdvisor\nUserInterface -&gt; Student:\n              studentComplete( )</pre>Returns are dashed. Each lifeline ends with X; dorm and program end earlier than the other two.",
      "<b>Book, Figure 7 (the same as communication):</b> the user interface is in the middle with links to the other three: 1:initialize( ) and 4:studentComplete( ) to student, 2:selectDorm( ) to dorm, 3:selectProgram( ) to program. This figure leaves out the returns. The book says return values <b>may</b> be included and numbered; in the exam number <b>every</b> arrow that is drawn."
     ]
    },
    {
     "h": "Sequence to communication, step by step (Essay 8)",
     "pts": [
      "<b>This question came in 4 of the 5 finals</b> (the fifth asked for the opposite). The method is always the same.",
      "<b>Step 1. Number the arrows from top to bottom</b> on the question paper: 1, 2, 3... Include the returns. If two arrows look level, compare where they <b>start</b>.",
      "<b>Step 2. Write each arrow as: number, sender, receiver, name.</b> For Essay 8 (::Library Customer, ::Client, ::DataBase, ::Printer) this is the table above.",
      "<b>Step 3. List the pairs that talk:</b> Customer and Client (1, 6); Client and DataBase (2, 3, 4, 5); Customer and Printer (7). Three pairs = <b>three links</b>.",
      "<b>Step 4. Draw each object once</b>, join the pairs, and write the numbered messages with arrows. No lifelines, no bars, no X.<pre>[:: Library Customer]\n   |  1- search( )      -&gt; Client\n   |  6- result_list( ) &lt;- Client\n[:: Client]\n   |  2- search( )       -&gt; DataBase\n   |  3- book_list( )    &lt;- DataBase\n   |  4- check_\n   |     availability( ) -&gt; DataBase\n   |  5- available_\n   |     books( )        &lt;- DataBase\n[:: DataBase]\n\n[:: Library Customer]\n   |  7- print_result_list( ) -&gt; Printer\n[:: Printer]</pre>In the sheet the four boxes are at the corners: Library Customer top left, Client top right, DataBase under Client, Printer under Library Customer. The Customer box is written twice here only because this is text.",
      "<b>Link or arrows?</b> The slide draws one line per pair with small arrows beside it. The sheet draws a separate long arrow for each message. Both show the same thing; the numbers and directions are what matter.",
      "<b>Check:</b> the number of messages before and after must be equal (7 and 7), and every number appears once."
     ],
     "table": [
      [
       "No.",
       "From",
       "To",
       "Message"
      ],
      [
       "1",
       "Library Customer",
       "Client",
       "search( )"
      ],
      [
       "2",
       "Client",
       "DataBase",
       "search( )"
      ],
      [
       "3",
       "DataBase",
       "Client",
       "book_list( )"
      ],
      [
       "4",
       "Client",
       "DataBase",
       "check_availability( )"
      ],
      [
       "5",
       "DataBase",
       "Client",
       "available_books( )"
      ],
      [
       "6",
       "Client",
       "Library Customer",
       "result_list( )"
      ],
      [
       "7",
       "Library Customer",
       "Printer",
       "print_result_list( )"
      ]
     ],
     "fig": [
      "oo-turn"
     ],
     "figAt": {
      "oo-turn": 4
     },
     "figH": {
      "oo-turn": "The finals: sequence to communication, message by message"
     }
    },
    {
     "h": "Communication to sequence, step by step (Essay 17)",
     "pts": [
      "<b>Given:</b> ::Event Request Window, ::Event Request, ::Calendar, ::Email Alert, with 1- renderForm( ) Window → Request; 2- checkDate( ) Request → Calendar; 3- available( ) Calendar → Request; 4- addEvent( ) Request → Calendar; 5- sendMail( ) Calendar → Email Alert.",
      "<b>Step 1.</b> Find the sender of message 1: he is the leftmost box. Order the other boxes by when they first appear: Window, Event Request, Calendar, Email Alert.",
      "<b>Step 2.</b> Draw a dashed lifeline under each box.",
      "<b>Step 3.</b> Draw the messages by number, each one <b>below</b> the one before. <b>Step 4.</b> Add the bars and the X at the end of each lifeline. The numbers may be left out now, because the position shows the time.<pre>Window     Request    Calendar   Email\n  |           |          |         |\n  |renderForm |          |         |\n  |----------&gt;|          |         |\n  |           |checkDate |         |\n  |           |---------&gt;|         |\n  |           |available |         |\n  |           |&lt;---------|         |\n  |           | addEvent |         |\n  |           |---------&gt;|         |\n  |           |          |sendMail |\n  |           |          |--------&gt;|\n  X           X          X         X</pre>Write the full names in the boxes and ( ) after each message.",
      "<b>In the sheet’s solution</b> the bars of Window and Event Request start at the top, the Calendar bar starts a little before checkDate( ), and the Email Alert bar starts only just before sendMail( ).",
      "<b>Common mistakes:</b> reversing an arrow (available( ) goes <b>back</b> to Event Request); drawing messages in the order of the picture instead of the numbers; forgetting X or the lifelines."
     ]
    },
    {
     "h": "Class diagram: definition, the box and the signs",
     "pts": [
      "<b>Definition (lecture):</b> class diagrams show the <b>static features</b> of the system and <b>do not represent any particular processing</b>. A class diagram also shows the <b>nature of the relationships between classes</b>.",
      "<b>The box has three parts:</b> class name at the top, <b>attributes</b> in the middle, <b>methods</b> at the bottom. The name is centered.<pre>+--------------------------+\n|        Class Name        |\n+--------------------------+\n|        Attributes        |\n+--------------------------+\n|        Methods           |\n+--------------------------+</pre>",
      "<b>Signs before each member:</b> public <b>+</b>, private <b>-</b>, protected <b>#</b>, default (friendly) <b>no sign</b>. \"Access modifiers can be represented in class diagrams using some signs such as + and #\" is <b>True</b>. There is no ^ sign.",
      "<b>Writing an attribute:</b> sign, name, colon, type: <code>+ age : double</code>. The book adds an initial value after an equal sign, <code>creditsCompleted: Decimal=0.0</code>, and allowed values in curly brackets, <code>studentType:char{F,P,N}</code>.",
      "<b>Writing a method:</b> sign, return type, name and parameter types, as the sheet does: <code># void printData( )</code>, <code>double getRectArea(float, float)</code>, <code>+ static void main(String [ ])</code>. Standard UML writes the return type at the end, <code># printData( ) : void</code> ‡; follow the sheet.",
      "<b>Public class:</b> in Essay 16 the sheet also writes + before the class name, \"+ Person\". In Essay 9 it does not. Both forms appear in the doctors’ own solutions.",
      "<b>Book:</b> attributes are usually <b>private</b> and methods are often <b>public</b>; reaching the data only through methods is <b>encapsulation</b> (information hiding). Showing only the class name is allowed when the diagram is very complex."
     ],
     "table": [
      [
       "Modifier",
       "Sign",
       "Example"
      ],
      [
       "public",
       "+",
       "+ salary : double"
      ],
      [
       "private",
       "-",
       "- volume : double"
      ],
      [
       "protected",
       "#",
       "# void printData( )"
      ],
      [
       "default (friendly)",
       "none",
       "name : String"
      ]
     ]
    },
    {
     "h": "Relationships: inheritance, association, aggregation, composition",
     "pts": [
      "<b>Inheritance, as the lecture draws it:</b> a line leaves the top of the Parent Class, turns, and ends in a <b>triangle on top of the Child Class</b>. The sheet’s solution (Human and Student) is drawn the same way.<pre>     ______________________\n    |                     /_\\\n+--------------+   +--------------+\n| Parent Class |   | Child Class  |\n+--------------+   +--------------+\n|              |   |              |\n+--------------+   +--------------+\n|              |   |              |\n+--------------+   +--------------+</pre>",
      "<b>Standard UML ‡</b> puts the hollow triangle at the <b>parent</b>, and the ATM class diagram on the next slide does that too (triangle under Account). In the exam use the lecture’s symbol, as the doctors’ solutions do, and <b>write the words Parent and Child</b> (or \"extends\") beside the boxes so that nobody can misread it.",
      "<b>Association</b> (book): the simplest relationship, a <b>plain line</b>. Each end is labelled with its <b>multiplicity</b>, and the line usually has a descriptive name.",
      "<b>How to read it:</b> read one end at a time. Course <b>1</b> ---- <b>1..*</b> Textbook means: one course has one or more textbooks, and each textbook belongs to one course.",
      "<b>Aggregation</b>: \"has a\", a <b>weaker</b> whole/part relationship. A line with an <b>empty diamond at the whole</b>. The part can live without the whole: the department may be removed and the course may still exist.",
      "<b>Composition</b>: a <b>stronger</b> whole/part relationship, the whole is responsible for the part. A line with a <b>filled diamond at the whole</b>. If the whole is deleted, all parts are deleted: a course with its assignments and exams.",
      "<b>Other relationships in the book:</b> <b>collection</b> (a whole and its members, a library with books, a weak association); <b>association class</b> (breaks up a many-to-many relationship: Section between Student and Course, joined by a dotted line); <b>reflexive association</b> (a class joined to itself: an employee supervises another employee)."
     ],
     "table": [
      [
       "Notation",
       "Meaning"
      ],
      [
       "0",
       "none"
      ],
      [
       "1",
       "one and only one"
      ],
      [
       "*",
       "many"
      ],
      [
       "0..1",
       "from zero to one"
      ],
      [
       "1..*",
       "from one to many"
      ],
      [
       "5..*",
       "at least five"
      ],
      [
       "1..10",
       "from 1 to 10"
      ],
      [
       "2, 3, 4",
       "one of these values"
      ]
     ],
     "fig": [
      "oo-relations"
     ],
     "figAt": {
      "oo-relations": 5
     },
     "figH": {
      "oo-relations": "Four relationships: delete the whole and see"
     }
    },
    {
     "h": "Example 3: the ATM class diagram",
     "pts": [
      "<b>Seven classes:</b> Bank, ATM, Customer, Account, ATM Transactions, Current Account, Saving Account. Their attributes and methods are in the table. Every member has a <b>+</b> except <code>createTransaction()</code> in Account, which has no sign, so it is default.",
      "<b>Where the boxes are:</b> Bank at the top middle, ATM to its right, Customer on the left, Account in the centre under Bank, ATM Transactions on the far right, Current Account bottom left, Saving Account bottom right.",
      "<b>Inheritance:</b> an empty triangle under <b>Account</b>, and a line that splits to <b>Current Account</b> and <b>Saving Account</b>. Account is the parent of both. Here the triangle is at the parent (standard UML).",
      "<b>Aggregation (empty diamonds at Bank):</b> Bank ◇---- ATM and Bank ◇---- Account. The bank has ATMs and has accounts.",
      "<b>Associations:</b><pre>Customer 1 ------- 1,2 Account\n   (name: Has)\nCustomer ---------&gt; ATM\n   (no name)\nAccount ---------- ATM Transactions\n   (name: Account Transaction)\nCurrent Account 1 --- 1 Saving Account\n   (name: Savings-Checking)</pre>One customer has 1 or 2 accounts. The line from Customer to ATM ends with a filled arrow head at ATM: the customer uses the ATM.",
      "<b>A slip in the slide ‡:</b> on the Account Transaction line both labels, <b>*</b> and <b>1</b>, are printed at the Account end. The sensible reading is: <b>1</b> at Account and <b>*</b> at ATM Transactions, because one account has many transactions.",
      "The attributes here are all public to keep the picture simple. In a good design balance and pin would be private (-), because of encapsulation ‡."
     ],
     "table": [
      [
       "Class",
       "Attributes",
       "Methods"
      ],
      [
       "Bank",
       "+code, +address",
       "+manages(), +maintains()"
      ],
      [
       "ATM",
       "+location, +managedby",
       "+identifies(), +transactions()"
      ],
      [
       "Customer",
       "+name, +address, +dob, +card number, +pin",
       "+verifyPassword()"
      ],
      [
       "Account",
       "+number, +balance",
       "+deposit(), +withdraw(), createTransaction()"
      ],
      [
       "ATM Transactions",
       "+transaction id, +date, +type, +amount, +post balance",
       "+modifies()"
      ],
      [
       "Current Account",
       "+account no., +balance",
       "+withdraw()"
      ],
      [
       "Saving Account",
       "+account no., +balance",
       "none (empty part)"
      ]
     ],
     "fig": [
      "oo-atmclass"
     ],
     "figAt": {
      "oo-atmclass": 4
     },
     "figH": {
      "oo-atmclass": "The ATM class diagram, class by class"
     }
    },
    {
     "h": "From Java code to a class diagram",
     "pts": [
      "<b>Steps:</b> (1) correct the code first; (2) one box for each class; (3) copy each attribute as sign, name : type; (4) copy each method as sign, return type, name(parameter types); (5) <code>extends</code> → inheritance symbol; no extends → no line of inheritance.",
      "<b>Essay 2 of the sheet (Shapes):</b><pre>class Shapes {\n  float width, height, radius;\n  double area;\n  String name;\n\n  double getRectArea(float w, float h) {\n    return w * h;\n  }\n}</pre><pre>+------------------------------------+\n|               Shapes               |\n+------------------------------------+\n|  width : float                     |\n|  height : float                    |\n|  radius : float                    |\n|  area : double                     |\n|  name : String                     |\n+------------------------------------+\n|  double getRectArea(float, float)  |\n+------------------------------------+</pre>No signs, because nothing has a modifier: all default. We ran it with 4 and 5: it returns 20.0.",
      "The sheet’s own code writes <code>string name</code> (it must be <code>String</code>) and <code>float area</code>, while the question asks for double ‡.",
      "<b>Essay 9 of the sheet, after correction (Human and Student):</b><pre>+---------------------+\n|        Human        |   Parent\n+---------------------+\n|   name : String     |\n| + age : double      |\n+---------------------+\n| + Human( )          |\n+---------------------+\n           |\n          /_\\\n+---------------------+\n|       Student       |   Child\n+---------------------+\n| + Level : String    |\n+---------------------+\n|   void Student( )   |\n| + static void       |\n|     main(String [ ])|\n+---------------------+</pre>Because of <code>void</code>, Student( ) is a regular method, so it is written with void. Output of the corrected code: Name = Tom, Level = null, age = 20.0.",
      "The sheet’s drawing leaves out the constructor Human( ). Writing constructors in the methods part is safer and never wrong ‡. In the sheet the two boxes are side by side with the triangle on top of Student.",
      "<b>Essay 16 (Person and Customer):</b> Customer only <b>creates</b> a Person object inside main; it does not extend it. So the sheet draws two separate boxes with <b>no inheritance symbol</b>. Person: + name : String, + age : double, # void printData( ). Customer: + salary : double, + static void main(String [ ])."
     ],
     "fig": [
      "oo-code2uml"
     ],
     "figAt": {
      "oo-code2uml": 0
     },
     "figH": {
      "oo-code2uml": "Change the code, watch the class diagram"
     }
    },
    {
     "h": "From a class diagram (or a sequence diagram) to Java code",
     "pts": [
      "<b>Read each line back:</b> sign → modifier, name : type → <code>type name;</code>, method line → method with a body. Triangle → <code>extends</code> in the <b>child</b>. The table is the full dictionary.",
      "<b>Example (the Account family of the ATM diagram):</b><pre>class Account {\n  public int number;\n  public double balance;\n\n  public void deposit(double amount) {\n    balance = balance + amount;\n  }\n  public void withdraw(double amount) {\n    balance = balance - amount;\n  }\n  void createTransaction() { }\n}\n\nclass CurrentAccount extends Account {\n  public int accountNo;\n  @Override\n  public void withdraw(double amount) {\n    super.withdraw(amount);\n  }\n}\n\nclass SavingAccount extends Account {\n  public int accountNo;\n}</pre>The diagram gives only names; the types, parameters and bodies are our choice ‡. We compiled it: deposit 500 then withdraw 200 leaves 300.0.",
      "<b>What the code shows:</b> withdraw() is written again under Current Account, so it is <b>overriding</b>. balance is also repeated in the two children on the slide, but it is already inherited, so the code does not repeat it.",
      "<b>From a sequence diagram:</b> an arrow order( ) from Customer to Waiter means: class Waiter has a method <code>order()</code>, and Customer calls it.<pre>class Waiter {\n  void order() {\n    Chef chef = new Chef();\n    chef.cook();\n  }\n}\nclass Chef {\n  void cook() { }\n}\nclass Customer {\n  public static void main(String[] a) {\n    Waiter w = new Waiter();\n    w.order();\n  }\n}</pre>"
     ],
     "table": [
      [
       "In the diagram",
       "In Java"
      ],
      [
       "class name in the top part",
       "<code>class Name { }</code>"
      ],
      [
       "+ x : int",
       "<code>public int x;</code>"
      ],
      [
       "- x : int",
       "<code>private int x;</code>"
      ],
      [
       "# x : int",
       "<code>protected int x;</code>"
      ],
      [
       "x : int (no sign)",
       "<code>int x;</code>"
      ],
      [
       "+ double getArea(float)",
       "<code>public double getArea(float r) { }</code> with a return"
      ],
      [
       "inheritance triangle",
       "<code>class Child extends Parent</code>"
      ],
      [
       "empty diamond at Bank, line to ATM",
       "Bank has an attribute of type ATM, or an array of them"
      ],
      [
       "filled diamond at Car, line to Engine",
       "Car creates its own Engine: <code>private Engine e = new Engine();</code>"
      ]
     ]
    },
    {
     "h": "Book extras: types of classes, courses diagram, enhanced diagrams",
     "pts": [
      "<b>Four types of classes:</b><br><b>Entity</b>: represents real-world items such as people and things (Student, Course).<br><b>Boundary, or interface</b>: lets users (or other systems) work with the system: window, Web form, menu.<br><b>Abstract</b>: cannot be directly instantiated; its name is usually in italics.<br><b>Control</b>, or active: controls the flow of activities, a coordinator.",
      "\"Interface class\" here means a <b>screen or form</b>, not the Java keyword <code>interface</code> ‡.",
      "<b>Rule for sequence diagrams:</b> every interface class and every entity class must be connected to a <b>control</b> class; an interface class is <b>never connected directly to an entity class</b>.",
      "<b>Symbols (stereotypes):</b> boundary = circle with a side line shaped like T on the left; control = circle with a small arrow head on its top; entity = circle standing on a line.",
      "<b>Figure 8, courses:</b> all attributes are private (-) and all methods public (+).<pre>Department ◇------ Course\n   (empty diamond: has a / is for a)\nCourse 1 ------- 1..* Textbook\nCourse ◆------ Assignment\nCourse ◆------ Exam\n   (filled: consists of / is a part of)</pre>Course has courseNumber, courseDescription, numberOfCredits, departmentNumber and addCourse( ), changeCourse( ), findCourse( ).",
      "<b>Figure 9, Student with types and initial values:</b> studentNumber: Integer, lastName: String, firstName: String, creditsCompleted: Decimal=0.0, gradePointAverage: Decimal=0.0, currentStudent: Boolean=Y, dateEnrolled: Date=. Methods: new( ), changeStudent( ), viewStudent( ). <b>Standard</b> methods are things all classes know how to do (new); <b>custom</b> methods are designed for a specific class.",
      "<b>Enhancing a sequence diagram, 7 steps:</b> (1) include the actor from the use case diagram; (2) one or more interface classes for each actor; (3) prototype Web pages for all human interfaces; (4) each use case has one control class; (5) include the entity classes; (6) expect to modify it again in detailed design; (7) for more reuse, consider moving methods from a control class to an entity class.",
      "<b>Figure 10</b> applies this to a student viewing two Web pages: Student (actor), :View Student User Interface (boundary), :View Student Interface Controller (control), :Student, :Section and :Course (entities), :Calculate Grade Point Average (control). First half: userLogon, logon( ), getStudent( ), and the data return the same way back to the screen. Second half: the next button, studentNumber( ), getSection( ), calculateGPA( ), then the course page returns.<br><b>Figure 11</b> draws the same classes with links only.",
      "<b>Three ways to store and retransmit data from a Web page:</b> in the <b>URL</b> (easy, but anyone can read it), in a <b>cookie</b> (a small file on the client, it persists after the browser session), or in <b>hidden form fields</b> (not saved from one session to another)."
     ]
    }
   ],
   "cards": [
    [
     "Benefits of the sequence diagram",
     "1. It can illustrate a succession of interactions between classes or object instances over time.\n2. It is often used to illustrate the processing described in use case scenarios."
    ],
    [
     "Parts of a sequence diagram",
     "Boxes (objects or classes) at the top, dashed lifelines, activation bars, horizontal message arrows, X at the end."
    ],
    [
     "How is time shown in a sequence diagram?",
     "From top to bottom: the first message is at the top, the last one at the bottom."
    ],
    [
     "What is the lifeline, and what does the X mean?",
     "Lifeline: the time from when the object is created until it is destroyed.\nX: the object is destroyed."
    ],
    [
     "What is the activation bar?",
     "A thin vertical rectangle on the lifeline: the focus of control, when the object is busy doing things."
    ],
    [
     "objectName: and :class and objectName:class",
     "Colon after the name: an object.\nColon before the name: a class.\nBoth names: an object in a class."
    ],
    [
     "Synchronous and asynchronous messages",
     "Synchronous: solid arrow head, the sender waits for a response.\nAsynchronous: half or open arrow head, no return is expected."
    ],
    [
     "A message arrow points to class Waiter. Whose method is it?",
     "It is a method of Waiter. Messages belong to the receiving class."
    ],
    [
     "Definition of the communication diagram",
     "A simplified version of the sequence diagram that shows the objects along with the messages that travel from one to another, in addition to the associations among objects."
    ],
    [
     "Three parts of a communication diagram",
     "Objects (participants), communication links, and numbered messages."
    ],
    [
     "Sequence to communication in 4 steps",
     "1. Number the arrows from top to bottom.\n2. List sender, receiver, name.\n3. Find the pairs that talk (links).\n4. Draw each object once and write the numbered messages with arrows."
    ],
    [
     "Communication to sequence in 4 steps",
     "1. The sender of message 1 is the leftmost box.\n2. Draw dashed lifelines.\n3. Draw the messages by number from top to bottom.\n4. Add the bars and the X."
    ],
    [
     "What do class diagrams show?",
     "The static features of the system, without any particular processing, and the nature of the relationships between classes."
    ],
    [
     "The 3 parts of a class box",
     "Class name at the top, attributes in the middle, methods at the bottom."
    ],
    [
     "Signs of the access modifiers in a class diagram",
     "+ public\n- private\n# protected\nno sign: default (friendly)"
    ],
    [
     "Inheritance symbol: lecture and standard UML",
     "Lecture and sheet: a line from the parent that ends in a triangle at the child.\nStandard UML (and the ATM slide): the triangle is at the parent. ‡"
    ],
    [
     "Aggregation and composition symbols",
     "Aggregation: empty diamond at the whole, weak, the part can stay without the whole.\nComposition: filled diamond at the whole, strong, deleting the whole deletes the parts."
    ],
    [
     "Read the multiplicity: 1, *, 0..1, 1..*",
     "1: one and only one.\n*: many.\n0..1: from zero to one.\n1..*: from one to many."
    ],
    [
     "Four types of classes (book)",
     "Entity, boundary (interface), abstract, control."
    ]
   ],
   "qa": [
    [
     "What are the benefits of the sequence diagram in UML?",
     "1. Sequence diagrams can illustrate a succession of interactions between classes or object instances over time.\n2. Sequence diagrams are often used to illustrate the processing described in use case scenarios.",
     "Revision sheet"
    ],
    [
     "Transform the following sequence diagram into the equivalent communication diagram: ::Library Customer, ::Client, ::DataBase, ::Printer. Messages from top to bottom: search( ) Customer to Client; search( ) Client to DataBase; book_list( ) DataBase to Client; check_availability( ) Client to DataBase; available_books( ) DataBase to Client; result_list( ) Client to Customer; print_result_list( ) Customer to Printer.",
     "Four boxes and three links:\n\nLibrary Customer and Client:\n  1- search( )  -> Client\n  6- result_list( )  -> Library Customer\n\nClient and DataBase:\n  2- search( )  -> DataBase\n  3- book_list( )  -> Client\n  4- check_availability( )  -> DataBase\n  5- available_books( )  -> Client\n\nLibrary Customer and Printer:\n  7- print_result_list( )  -> Printer\n\nClient and Printer have no link, and DataBase and Printer have no link. No lifelines, bars or X.",
     "Revision sheet"
    ],
    [
     "Transform the following communication diagram into its corresponding sequence diagram: 1- renderForm( ) ::Event Request Window to ::Event Request; 2- checkDate( ) ::Event Request to ::Calendar; 3- available( ) ::Calendar to ::Event Request; 4- addEvent( ) ::Event Request to ::Calendar; 5- sendMail( ) ::Calendar to ::Email Alert.",
     "Boxes from left to right: ::Event Request Window, ::Event Request, ::Calendar, ::Email Alert. Under each one a dashed lifeline with a bar and an X at the end.\n\nArrows from top to bottom:\nrenderForm( ): Window -> Event Request (to the right)\ncheckDate( ): Event Request -> Calendar (right)\navailable( ): Calendar -> Event Request (left)\naddEvent( ): Event Request -> Calendar (right)\nsendMail( ): Calendar -> Email Alert (right)\n\nThe position replaces the numbers.",
     "Revision sheet"
    ],
    [
     "In Java code, create a class called Shapes that might use to represent an geometric shapes. A Shape object should include a width (type float), height (type float), radius (type float), area (double) and name (String). You should provide a method named getRectArea that calculates the area of a rectangle (i.e., multiplies width by height), then returns the result as a double value. Draw the class diagram of your code.",
     "class Shapes {\n  float width;\n  float height;\n  float radius;\n  double area;\n  String name;\n\n  double getRectArea(float w, float h) {\n    return w * h;\n  }\n}\n\nClass diagram, one box with three parts:\nTop: Shapes\nMiddle: width : float, height : float, radius : float, area : double, name : String\nBottom: double getRectArea(float, float)\n\nNo signs, because all members have the default modifier. For width 4 and height 5 the method returns 20.0.",
     "Revision sheet"
    ],
    [
     "Draw the class diagram of this code:\n\nclass Animal {\n  protected String name;\n  private int age;\n  public Animal(String name, int age) {...}\n  public void eat() {...}\n  int getAge() {...}\n}\nclass Cat extends Animal {\n  public String color;\n  public Cat(String name, int age,\n             String color) {...}\n  private void sleep() {...}\n}",
     "Box 1: Animal (parent)\nAttributes:\n  # name : String\n  - age : int\nMethods:\n  + Animal(String, int)\n  + void eat( )\n    int getAge( )   (no sign: default)\n\nBox 2: Cat (child)\nAttributes:\n  + color : String\nMethods:\n  + Cat(String, int, String)\n  - void sleep( )\n\nCat extends Animal, so join them with the inheritance symbol: as the lecture draws it, the triangle is on top of Cat, the child."
    ],
    [
     "Compare the sequence diagram and the communication diagram.",
     "Both show the same information: objects and the messages between them.\n\nSequence: objects in a row at the top, lifelines, bars and X; time goes from top to bottom; it emphasizes the time ordering of messages.\n\nCommunication: a simplified version; each object is drawn once anywhere, joined by links; the order is shown by numbers; it emphasizes the organization of objects."
    ],
    [
     "Draw the sequence diagram of this story, then its communication diagram: a driver presses the button of a parking gate, the gate asks the parking system to find a place, the system answers with the place number, and the gate prints a ticket for the driver.",
     "Boxes: ::Driver, ::Gate, ::ParkingSystem.\n\nSequence, top to bottom:\npressButton( ): Driver -> Gate\nfindPlace( ): Gate -> ParkingSystem\nplaceNumber( ): ParkingSystem -> Gate\nprintTicket( ): Gate -> Driver\nLifelines dashed, bars, X at the end.\n\nCommunication: two links.\nDriver and Gate: 1: pressButton( ) -> Gate, 4: printTicket( ) -> Driver\nGate and ParkingSystem: 2: findPlace( ) -> ParkingSystem, 3: placeNumber( ) -> Gate"
    ],
    [
     "Explain the symbols of association, aggregation, composition and inheritance in a class diagram, with an example of each.",
     "Association: a plain line with multiplicities. Course 1 to 1..* Textbook.\nAggregation: an empty diamond at the whole, a weak relationship. Bank and ATM.\nComposition: a filled diamond at the whole, a strong relationship; deleting the whole deletes the parts. Course and Exam.\nInheritance: a triangle. The lecture draws it at the child; standard UML draws it at the parent (‡). Account with Current Account and Saving Account."
    ]
   ],
   "quiz": [
    {
     "q": "The following is a simplified version of sequence diagram",
     "o": [
      [
       "use case diagram",
       "It shows actors and cases without how, and has no messages between objects."
      ],
      [
       "use case scenario",
       "It is a written form with header, steps and footer. The sequence diagram often illustrates it."
      ],
      [
       "communication diagram",
       "Correct. The lecture defines it as a simplified version of the sequence diagram."
      ],
      [
       "activity diagram",
       "It shows the flow of activities and decisions in lanes, not messages between objects."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "In class diagrams, access modifiers can be symbolized as",
     "o": [
      [
       "+ for public and – for private modifiers",
       "True but incomplete: # for the protected modifier is also right."
      ],
      [
       "# for protected modifier",
       "True but incomplete: + for public and – for private are also right."
      ],
      [
       "^ for default modifier",
       "There is no ^ sign. The default (friendly) modifier has no sign at all."
      ],
      [
       "+ for public, – for private and # for protected (a and b are correct)",
       "Correct. These are the three signs on the slide, and default has none."
      ]
     ],
     "a": 3,
     "src": "Revision sheet"
    },
    {
     "q": "Sequence diagrams define",
     "o": [
      [
       "classes of the system, methods names connecting them in order of execution",
       "Correct. It has all three: the classes, the methods between them and the order."
      ],
      [
       "classes of the system without methods",
       "The arrows between the classes are methods, so it does show methods."
      ],
      [
       "methods names of the system and order of execution",
       "This leaves out the classes, the boxes at the top that send and receive the messages."
      ],
      [
       "none of the mentioned",
       "One of the choices is complete: classes, method names and order of execution."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Access modifiers can be represented in class diagrams using some signs such as + and #",
     "o": [
      [
       "True",
       "Correct. + is public, - is private, # is protected, and the default has no sign."
      ],
      [
       "False",
       "The slide Symbols of Class Diagram lists these signs, so the sentence cannot be false."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2021/22 · Revision sheet"
    },
    {
     "q": "Class diagrams show the static features of the system and represent the processing step by step.",
     "o": [
      [
       "True",
       "The first half is right, but the lecture says they do not represent any particular processing."
      ],
      [
       "False",
       "Correct. They show static features and relationships; steps belong to the activity and sequence diagrams."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a sequence diagram, an arrow named cook( ) goes from ::Waiter to ::Chef. In the Java code, cook( ) is",
     "o": [
      [
       "a method of class Waiter",
       "The waiter only calls it. Messages belong to the receiving class."
      ],
      [
       "a method of class Chef",
       "Correct. The arrow points at Chef, so Chef must have the method cook( )."
      ],
      [
       "an attribute of class Chef",
       "A name with parentheses is a method call, not stored data."
      ],
      [
       "a constructor of class Waiter",
       "A constructor has the name of its class, and the receiver here is Chef."
      ]
     ],
     "a": 1
    },
    {
     "q": "What does the X at the bottom of a lifeline mean?",
     "o": [
      [
       "The message was not delivered",
       "Messages are the horizontal arrows. The X belongs to the object itself."
      ],
      [
       "The object waits for a response",
       "Waiting is part of a synchronous call and has no X."
      ],
      [
       "The object is busy",
       "Being busy is shown by the activation bar, the thin rectangle on the lifeline."
      ],
      [
       "The object is destroyed",
       "Correct. The lifeline goes from creation to destruction, and the X marks its end."
      ]
     ],
     "a": 3
    },
    {
     "q": "In a communication diagram, the time order of the messages is known from",
     "o": [
      [
       "their position from top to bottom",
       "This is how a sequence diagram shows time. Here boxes may be placed anywhere."
      ],
      [
       "the lengths of the links",
       "The length of a line has no meaning in this diagram."
      ],
      [
       "the numbers written before them",
       "Correct. The sequence numbers are the only sign of time in this diagram."
      ],
      [
       "the lifelines under the boxes",
       "A communication diagram has no lifelines; they belong to the sequence diagram."
      ]
     ],
     "a": 2
    },
    {
     "q": "Messages from top to bottom: a( ) X to Y, b( ) Y to Z, c( ) Z to Y, d( ) Y to X. How many links does the communication diagram have?",
     "o": [
      [
       "1",
       "There are two pairs that talk: X with Y, and Y with Z."
      ],
      [
       "2",
       "Correct. Link X and Y carries 1 and 4; link Y and Z carries 2 and 3."
      ],
      [
       "3",
       "3 is the number of objects. X and Z never talk, so they have no link."
      ],
      [
       "4",
       "4 is the number of messages. Several messages share one link."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which Java line matches <code>- balance : double</code> in a class diagram?",
     "o": [
      [
       "<code>private double balance;</code>",
       "Correct. The minus sign is private, and in Java the type comes before the name."
      ],
      [
       "<code>protected double balance;</code>",
       "Protected is written with the sign #, not with a minus."
      ],
      [
       "<code>double balance;</code>",
       "Without a modifier it is default, which has no sign in the diagram."
      ],
      [
       "<code>private balance double;</code>",
       "The modifier is right, but Java needs the type first, so this does not compile."
      ]
     ],
     "a": 0
    },
    {
     "q": "How is <code>protected void printData( )</code> written in the class diagram, as in the sheet?",
     "o": [
      [
       "+ void printData( )",
       "The plus sign is for public methods, and this one is protected."
      ],
      [
       "- void printData( )",
       "The minus sign is for private methods, and this one is protected."
      ],
      [
       "# void printData( )",
       "Correct. # stands for protected, and the sheet writes the return type before the name."
      ],
      [
       "void printData( )",
       "No sign means the default modifier, not protected."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the lecture’s ATM class diagram, the empty diamonds at Bank mean that",
     "o": [
      [
       "ATM and Account inherit from Bank",
       "Inheritance is drawn with a triangle, and here it joins Account with its two children."
      ],
      [
       "Bank is the whole, and ATM and Account are its parts",
       "Correct. An empty diamond is aggregation, and it is drawn at the whole."
      ],
      [
       "Bank is a part of ATM and of Account",
       "The direction is reversed: the diamond sits at the whole, not at the part."
      ],
      [
       "deleting Bank deletes ATM and Account in all cases",
       "That is composition, which has a filled diamond."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the lecture’s ATM class diagram, \"1\" at Customer and \"1,2\" at Account on the line Has mean",
     "o": [
      [
       "one account belongs to 1 or 2 customers",
       "The ends are reversed: the 1 is at Customer, so an account has one customer."
      ],
      [
       "the customer has exactly 12 accounts",
       "The comma separates two allowed values, 1 and 2."
      ],
      [
       "a customer may have no account",
       "Zero is not listed. The smallest allowed value is 1."
      ],
      [
       "one customer has one or two accounts",
       "Correct. Read the number at the far end of the line: 1 or 2 accounts for each customer."
      ]
     ],
     "a": 3
    },
    {
     "q": "Class Customer has a main method that contains <code>Person p1 = new Person( );</code> and does not use extends. In the class diagram",
     "o": [
      [
       "no inheritance symbol is drawn between them",
       "Correct. Creating an object is not inheritance; the sheet draws two separate boxes."
      ],
      [
       "the triangle is drawn on Customer",
       "That would mean Customer extends Person, which the code does not say."
      ],
      [
       "the triangle is drawn on Person",
       "That would also be inheritance, and there is no extends in the code."
      ],
      [
       "Customer is written inside the box of Person",
       "Each class has its own box with three parts."
      ]
     ],
     "a": 0
    },
    {
     "q": "Arrows from top to bottom: 1 ask( ) A to B, 2 check( ) B to C, 3 ok( ) C to B, 4 answer( ) B to A. Which text is right for the link between A and B?",
     "o": [
      [
       "1: ask( ) and 2: check( )",
       "check( ) goes from B to C, so it is on the other link."
      ],
      [
       "1: ask( ) and 3: ok( )",
       "ok( ) goes from C to B, so it is on the link between B and C."
      ],
      [
       "1: ask( ) and 4: answer( )",
       "Correct. These are the only two messages between A and B, one in each direction."
      ],
      [
       "1: ask( ) only",
       "It forgets the last message, which returns from B to A."
      ]
     ],
     "a": 2
    },
    {
     "q": "In a sequence diagram, a solid arrow head represents",
     "o": [
      [
       "an asynchronous call",
       "An asynchronous call has a half or open arrow head, because no return is expected."
      ],
      [
       "a synchronous call, where the sender waits",
       "Correct. It is the most common kind: control returns when the receiver finishes."
      ],
      [
       "the destruction of an object",
       "Destruction is an X at the bottom of the lifeline."
      ],
      [
       "the inheritance between two classes",
       "Inheritance belongs to the class diagram and is drawn with a triangle."
      ]
     ],
     "a": 1
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2024/2025",
   "meta": "Second term · 2 hours · 60 marks · CS103 · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from two sets of photos of the same paper. No official key exists for this paper; the answers follow the lectures and the doctors’ printed revision sheet, where most of these questions appear with a key. Every program was compiled and run. In options such as \"a and b\" we added the names of the two choices. The paper prints \"Level = \" in both print lines and \"import pack1\" with a small p.",
   "sections": [
    {
     "title": "Question One I · Choose the correct answer",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "Constructors cannot be:",
       "o": [
        "overloaded",
        "overridden",
        "overloaded and overridden (a and b)",
        "none of the mentioned"
       ],
       "a": 1,
       "why": "A constructor has the name of its own class, and it is not inherited, so a child class cannot override it. It can be overloaded (L3, Constructor Overloading; sheet Essay 1: constructor is not inherited).",
       "ow": [
        "Constructors can be overloaded: the lecture gives Human( ) and Human(String s) in one class.",
        null,
        "Only overriding is impossible. Overloading constructors is a slide of its own in L3.",
        "Overridden is a correct choice, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "An action done by a user such as mouse click or button press",
       "o": [
        "interface",
        "class",
        "event",
        "object"
       ],
       "a": 2,
       "why": "An event is an action done by the user which needs a response from the running application (L7, What is an event?).",
       "ow": [
        "An interface is a blueprint with methods that have no body. It is what we implement to handle the event, not the click itself.",
        "A class stands for a family of objects with common properties. A mouse click is something that happens, not a class.",
        null,
        "An object is an instance of a class. The button is an object, but pressing it is the event."
       ]
      },
      {
       "type": "mcq",
       "q": "When an object of a child class is created, the ……… is called first",
       "o": [
        "constructor of the child",
        "println( )",
        "constructor of the parent",
        "none of the mentioned"
       ],
       "a": 2,
       "why": "The constructor of the parent is called automatically before the body of the child constructor (L4, Mobiles example: \"Constructor of the parent is called automatically\"; sheet MCQ 23).",
       "ow": [
        "The child constructor starts by calling the parent constructor, so its own statements run second.",
        "println( ) only prints text. It runs only if you write it, and it does not create objects.",
        null,
        "The constructor of the parent is a correct choice, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Activity diagram defines:",
       "o": [
        "external actors",
        "participants of a case",
        "functions of the participants of a case",
        "participants of a case and functions of the participants (b and c)"
       ],
       "a": 3,
       "why": "The benefits of the activity diagram include: define participants of the system and responsibilities of each, and define the functions for each of the participants (L8, Activity Diagram; sheet MCQ 41).",
       "ow": [
        "External actors are defined by the use case diagram: what to do without how, and external actors.",
        "True but not complete: the diagram also defines the function of each participant.",
        "True but not complete: the diagram also defines who the participants are (the lanes).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The ability of different objects of different classes to communicate is called…..",
       "o": [
        "association",
        "polymorphism",
        "inheritance",
        "abstraction"
       ],
       "a": 0,
       "why": "Association is the relation between two separate classes through their objects: an object communicates with another object to use its functionality and services (L2, Association).",
       "ow": [
        null,
        "Polymorphism is different objects answering the same request each in its own way. The sentence speaks about communicating.",
        "Inheritance gives a child class the members of its parent. It is a parent and child relation, not objects talking to each other.",
        "Abstraction filters out the extraneous properties of an object. It says nothing about two classes."
       ]
      },
      {
       "type": "mcq",
       "q": "The method int mine( ) can be overloaded by the following",
       "o": [
        "int mine( )",
        "int mine( String s )",
        "int mine_over( )",
        "none of the mentioned"
       ],
       "a": 1,
       "why": "Overloading needs the same name with different parameters in the same class. Only int mine( String s ) has the same name and another parameter list (L3, Method Overloading; sheet MCQ 29).",
       "ow": [
        "Same name and same parameters: in one class this is a repeated method and a compile error. In a child class it would be overriding.",
        null,
        "The name is different (mine_over), so it is simply another method, not an overload of mine.",
        "int mine( String s ) is a correct overload, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "The following method is called to show or hide a frame:",
       "o": [
        "show( )",
        "view( )",
        "setBounds( )",
        "setVisible( )"
       ],
       "a": 3,
       "why": "setVisible(true) shows the frame and setVisible(false) hides it. The course GUI code calls setVisible(true) in the constructor (L7, GUITest example).",
       "ow": [
        "show( ) is an old method that only shows the window (the book uses it in ButtonTest). It cannot hide it, and Java marks it as deprecated ‡.",
        "There is no view( ) method for a frame in Java, and the course never uses this name.",
        "setBounds( ) sets the position and the dimensions of the frame: setBounds(0,0,500,400).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In use case scenario, the ……. area contains pre-conditions and post-conditions of a specific case",
       "o": [
        "header",
        "steps",
        "footer",
        "all of the mentioned"
       ],
       "a": 2,
       "why": "The footer area contains preconditions, assumptions, questions and other information (L8, Use case scenario). The example shows Preconditions and Postconditions in the last part.",
       "ow": [
        "The header contains case identifiers and initiators: use case name, area, actor, description, triggering event.",
        "The middle area lists the steps performed and the information for each step, not the conditions.",
        null,
        "Only one area holds the conditions. The header and the steps have other content."
       ]
      },
      {
       "type": "mcq",
       "q": "When a method is named with the same name of the class and with a void return type, this is called",
       "o": [
        "regular method",
        "constructor",
        "class",
        "none of the mentioned"
       ],
       "a": 0,
       "why": "A constructor cannot have a return type. If a return type is used, even void, it becomes an ordinary method (L3, Usages of Constructors; the doctors’ revision sheet MCQ 13 marks regular method).",
       "ow": [
        null,
        "A constructor has the class name and no return type at all. The word void removes that role.",
        "A class is declared with the keyword class. This is a method inside it.",
        "The first choice is right: Java accepts it as a regular method, so there is a correct answer here."
       ]
      },
      {
       "type": "mcq",
       "q": "When an interface is implemented, ……… methods predefined within the interface must be ………",
       "o": [
        "all - overloaded",
        "all - overridden",
        "only needed - overloaded",
        "only needed - overridden"
       ],
       "a": 1,
       "why": "The lecture’s step 2 says: override ALL methods predefined in the implemented interface (L7, How to Handle an Event in Java). If one is missing, the class does not compile.",
       "ow": [
        "All is right, but overloading means different parameters. The method must keep the same name and parameters, so it is overriding.",
        null,
        "Both words are wrong: leaving a method out is a compile error, and the methods are overridden, not overloaded.",
        "Overriding is right, but not only the needed ones. We tried it: a class that skips one method of the interface gives a compile error."
       ]
      }
     ]
    },
    {
     "title": "Question One II · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "In the header area of the use case scenario, actor and area can be the same",
       "a": 0,
       "why": "Nothing forbids it: the header has two separate fields, the area (which part of the system) and the actor (who starts the case). In the lecture example they are different, Student System and Student, so they are not required to be the same, but they can be. The 2022/23 paper asks the opposite sentence with <b>must</b>, and that one is False. No official key exists for this paper.",
       "ow": [
        null,
        "False would need a rule that forbids equal names, and the lecture has no such rule. What is wrong is the word must, used in the other years."
       ]
      },
      {
       "type": "tf",
       "q": "Constructors can be private",
       "a": 1,
       "why": "The course answer is False: the doctors’ revision sheet marks False, and its error table says \"Constructors cannot be private\". In real Java a private constructor does compile, it only stops other classes from calling it ‡, so answer by the course.",
       "ow": [
        "In the course a private constructor is an error to be corrected to public, because the other class cannot create the object or call it as the parent constructor.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The keyword implements is used in order to use the ActionListener interface",
       "a": 0,
       "why": "ActionListener is an interface, and a class uses an interface with implements: class Test extends Frame implements ActionListener (L7; sheet TF 13).",
       "ow": [
        null,
        "It would be false with the word extends, which is for classes. For an interface the keyword is implements."
       ]
      },
      {
       "type": "tf",
       "q": "Access modifiers can be represented in class diagrams using some signs such as + and #",
       "a": 0,
       "why": "In the class diagram + is public, - is private, # is protected and the default has no sign (L9, Symbols of Class Diagram).",
       "ow": [
        null,
        "The signs are listed on the slide itself, so the sentence cannot be false. Only the default (friendly) modifier has no sign."
       ]
      },
      {
       "type": "tf",
       "q": "static methods can be overridden by static or non-static methods",
       "a": 1,
       "why": "The lecture says static methods can be overridden by static methods only (L6). Changing static to non-static in the child is a compile error.",
       "ow": [
        "The part about static is accepted by the lecture, but the part about non-static is not: javac answers \"s() in B cannot override s() in A\".",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Encapsulation does not guarantee to protect data of the class",
       "a": 1,
       "why": "Protecting data is exactly the aim of encapsulation: no direct access is granted to the data, it is hidden (L2, Encapsulation; the printed midterm key and the revision sheet both say False).",
       "ow": [
        "The word not makes it wrong. With private attributes the data cannot be changed from outside the class, so it is protected.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Method overloading is an example of inheritance",
       "a": 1,
       "why": "Method overloading is the lecture’s example of polymorphism (L2, Polymorphism; sheet MCQ 3 and 10). It happens inside one class and needs no parent.",
       "ow": [
        "Inheritance is shown with the keyword extends. Overloading works in a single class without any parent class.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Calling actionPerformed( ) method is done automatically by using a listener",
       "a": 0,
       "why": "After addActionListener(this), Java itself calls actionPerformed each time the button is pressed (L7, step 3; book p117: when a button is clicked, actionPerformed is invoked in each listener).",
       "ow": [
        null,
        "The programmer writes (overrides) the method but never calls it in main. The listener makes the call when the event happens."
       ]
      },
      {
       "type": "tf",
       "q": "When we need to create a class with default access modifier, we write the keyword friendly",
       "a": 1,
       "why": "Default (friendly) means that no access modifier is specified at all (L5, The default (friendly) Access Modifier; sheet TF 17). friendly is not a Java keyword.",
       "ow": [
        "Friendly is only another name for the default level. If you type it before class, the compiler gives an error.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A constructor does not return a value, but it returns an object",
       "a": 0,
       "why": "The constructor has no return type, but new with the constructor gives back the created object (L3, Usages of Constructors: create an object; the doctors’ revision sheet marks True and says it returns the current instance).",
       "ow": [
        null,
        "It would be false only if a constructor had a return type like int or void, and the lecture says it can NOT have one. The object is what new gives you."
       ]
      }
     ]
    },
    {
     "title": "Question Two",
     "marks": "40 marks",
     "items": [
      {
       "type": "written",
       "q": "a- Consider the following code. Find, justify and correct errors, then state the output and draw the class diagram of the code after correction. (12 marks)<br><b>First file:</b><pre>package Pack1;\npublic class Human\n{\n  String name;\n  public double age;\n  void Human( )\n  {\n    name = \"Tom\";\n    age = 20;\n  }\n}</pre><b>Second file:</b><pre>package Pack2;\nimport pack1.*;\nstatic class Student extends Human\n{ public String Level;\n  Student( ) { name = \"Emily\"; Level=\"one\"; }\n  public static void main(String args [ ])\n  { Student s1 = new Student( );\n    System.out.println(\"Level = \" + s1.Level);\n    System.out.println(\"Level = \" + s1.age);\n  }\n}</pre>",
       "ans": "<b>Errors (three):</b><br>(1) <code>static class Student</code><br>Reason: a class cannot be static (a top level class can only be public, final, abstract or default).<br>Correction: <code>class Student</code> or <code>public class Student</code>.<br>(2) <code>name = \"Emily\";</code> in Student<br>Reason: <code>String name;</code> has the default access modifier, so it is seen only inside Pack1. Student is in Pack2, and even a child class cannot reach it from another package.<br>Correction: <code>public String name;</code> in Human (protected also works).<br>(3) <code>import pack1.*;</code><br>Reason: Java is case sensitive and the package is Pack1. This may be only a printing slip in the paper, but write it.<br>Correction: <code>import Pack1.*;</code><br><br><b>Not an error:</b> <code>void Human( )</code> compiles. With void it is a regular method, not a constructor, so nobody calls it and age keeps its default value 0.0. This is the trick of the question. In the doctors’ solved sheet (Essay 9) the same trick, void Student( ), was left as it is.<br><br><b>Output after correction (we ran it):</b><pre>Level = one\nLevel = 0.0</pre><b>Class diagram:</b><pre>+-----------------------------+\n|          + Human            |\n+-----------------------------+\n| + name : String             |\n| + age : double              |\n+-----------------------------+\n|   void Human( )             |\n+-----------------------------+\n              |\n              | inheritance\n             /_\\\n+-----------------------------+\n|           Student           |\n+-----------------------------+\n| + Level : String            |\n+-----------------------------+\n|   Student( )                |\n| + static void               |\n|     main(String [ ])        |\n+-----------------------------+</pre>The lecture draws the triangle at the child class, so it is drawn so here. In standard UML the triangle is at the parent ‡.<br><b>If you also turn void Human( ) into a constructor,</b> it must be <code>public Human( )</code> because the child is in another package, and the second line becomes <code>Level = 20.0</code>. Say clearly which version you corrected."
      },
      {
       "type": "written",
       "q": "b- Define <b>an object</b> and <b>polymorphism</b> in object oriented programming, give Java code examples. (7 marks)",
       "ans": "<b>Object:</b> it is an instance of a class. It has its own copy of the attributes and can use the methods of the class.<pre>class Vehicle {\n  int serial;\n  public static void main(String args[]) {\n    Vehicle v = new Vehicle( );\n    v.serial = 3273;\n    System.out.println(v.serial);\n  }\n}</pre><b>Polymorphism:</b> it is the ability of two different objects to respond to the same request message in their own unique way. Example: method overloading.<pre>class Vehicles {\n  double calc_acceleration(double d) {\n    return d * 100;\n  }\n  double calc_acceleration(double d,\n                           double s) {\n    return d * s * 100;\n  }\n  public static void main(String args[]) {\n    Vehicles truck = new Vehicles( );\n    Vehicles car = new Vehicles( );\n    System.out.println(\n      truck.calc_acceleration(120));\n    System.out.println(\n      car.calc_acceleration(120, 30));\n  }\n}</pre>It prints 12000.0 for the truck and 360000.0 for the car: the same message calc_acceleration, two different answers. (L2, Object and Polymorphism)"
      },
      {
       "type": "written",
       "q": "c- Describe types of inheritance. Write code examples in Java. (7 marks)",
       "ans": "<b>(1) Single inheritance:</b> a class extends only one class.<pre>class Test extends Parent</pre><b>(2) Multiple inheritance:</b> a class extends only one class and implements one or more interfaces. Java does not allow <code>extends</code> with two classes, so interfaces give the multiple form.<pre>class Test extends Parent\n           implements ActionListener</pre><b>Full example:</b><pre>class Parent {\n  void hello( ) {\n    System.out.println(\"Parent\");\n  }\n}\ninterface Printable { void print( ); }\ninterface Showable { void show( ); }\n\nclass Child1 extends Parent { }   // single\n\nclass Child2 extends Parent       // multiple\n      implements Printable, Showable {\n  public void print( ) {\n    System.out.println(\"print\");\n  }\n  public void show( ) {\n    System.out.println(\"show\");\n  }\n  public static void main(String args[]) {\n    new Child1( ).hello( );\n    Child2 c = new Child2( );\n    c.hello( ); c.print( ); c.show( );\n  }\n}</pre>(L7, Types of Inheritance.) The course book (p74) also lists, on the basis of class: single, multilevel (Dog extends Mammal, Mammal extends Animal) and hierarchical (Mammal and Reptile both extend Animal), and says multiple is supported through interfaces only. The two lecture types are the expected answer; add the others in one line."
      },
      {
       "type": "written",
       "q": "d- In an online shopping system, a customer is able to create account, view items, add/remove items to cart, choose payment method, view items in cart and view order status. A salesperson is able to receive orders, verify payment, send order to warehouse, view shopping cart of a customer and view order status of a customer. Draw a use case diagram of this system. What does a use case diagram generally describe? (7 marks)",
       "ans": "<b>Actors (stick figures outside the box):</b> Customer on the left, Salesperson on the right.<br><b>Use cases (ovals inside the box \"Online Shopping System\"):</b><pre>Customer ---- ( Create account )\nCustomer ---- ( View items )\nCustomer ---- ( Add / remove items )\nCustomer ---- ( Choose payment )\n\nCustomer ---- ( View cart ) ---- Salesperson\nCustomer ---- ( View order\n                status )    ---- Salesperson\n\nSalesperson - ( Receive orders )\nSalesperson - ( Verify payment )\nSalesperson - ( Send order to\n                warehouse )</pre><b>How to draw it:</b> one rectangle for the system, 9 ovals inside it, a straight line from each actor to each of his cases. \"View cart\" and \"View order status\" are done by both actors, so draw each one once and join it to both.<br><b>A use case diagram describes</b> (L8): (1) what the system does without how, and (2) the external actors."
      },
      {
       "type": "written",
       "q": "e- Transform the following sequence diagram into the equivalent communication diagram. (7 marks)<br><b>The diagram:</b> four objects from left to right: :: Library Counter, :: Controller, :: Book Register, :: Book DB. Messages from top to bottom: member( ) from Library Counter to Controller; register( ) from Controller to Book Register; findBook( ) from Book Register to Book DB; reserve( ) from Book DB to Book Register; produce( ) from Book DB to Controller; update( ) from Controller to Book DB; display( ) from Controller to Library Counter.",
       "ans": "<b>Step 1:</b> number the messages from top to bottom. <b>Step 2:</b> draw each object once as a box. <b>Step 3:</b> join the objects that talk to each other and write each numbered message with its arrow on the link.<pre>[:: Library Counter]\n   |  1: member( )    -&gt; Controller\n   |  7: display( )   &lt;- Controller\n[:: Controller]\n   |  2: register( )  -&gt; Book Register\n   |  5: produce( )   &lt;- Book DB\n   |  6: update( )    -&gt; Book DB\n[:: Book Register]\n   |  3: findBook( )  -&gt; Book DB\n   |  4: reserve( )   &lt;- Book DB\n[:: Book DB]</pre><b>The four links:</b> Library Counter and Controller (1, 7); Controller and Book Register (2); Book Register and Book DB (3, 4); Controller and Book DB (5, 6).<br><b>Order of 6 and 7:</b> update( ) and display( ) are almost on the same height in the paper. The update( ) arrow leaves the Controller a little higher, so it is 6 and display( ) is 7. (L9, Communication Diagram)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "Second term · 2 hours · 60 marks · CS103 · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from three scans of the same paper, one of them clean. The year is cut at the edge of the photos, but the lower half of 2023-2024 can be read. The pen marks on two copies are a student’s and some are wrong, so they were not used as a key. The code of Question Two (a) is printed with its solution in the doctors’ revision sheet. Every program was compiled and run. In options such as \"a and b\" we added the names of the two choices.",
   "sections": [
    {
     "title": "Question One I · Choose the correct answer",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "The relation among objects of class Cars and class Engine is:",
       "o": [
        "Abstraction",
        "Polymorphism",
        "Composition",
        "Aggregation"
       ],
       "a": 2,
       "why": "Car and Engine is the lecture’s own code for composition: the Car constructor creates its Engine, so the car owns it (L2, Composition; the doctors’ revision sheet MCQ 6 marks the same).",
       "ow": [
        "Abstraction is choosing the needed properties of one object. It is not a relation between objects of two classes.",
        "Polymorphism is one request answered in different ways, for example overloading. It does not join a car to its engine.",
        null,
        "Aggregation is the weak form, where the part lives without the whole, as in Team and Player or Doctors and Student. The course gives the engine as an owned part."
       ]
      },
      {
       "type": "mcq",
       "q": "Constructors cannot be",
       "o": [
        "overridden",
        "overloaded",
        "overridden and overloaded (a and b)",
        "none of the mentioned"
       ],
       "a": 0,
       "why": "A constructor has the name of its own class, and it is not inherited, so a child class cannot override it. It can be overloaded (L3, Constructor Overloading; sheet Essay 1).",
       "ow": [
        null,
        "Constructors can be overloaded: the lecture gives Human( ) and Human(String s) in one class. A pen mark on one photo chooses this, and it is wrong.",
        "Only overriding is impossible. Overloading constructors is a slide of its own in L3.",
        "Overridden is a correct choice, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "The following class cannot be extended",
       "o": [
        "public class Parent{ }",
        "final class Parent{ }",
        "default class Parent{ }",
        "none of the mentioned"
       ],
       "a": 1,
       "why": "final classes can NOT be inherited (L6, Overriding with respect to Access Modifiers). javac says \"cannot inherit from final\".",
       "ow": [
        "A public class can be extended from any package, it is the widest access.",
        null,
        "A class with default access can be extended by any class of the same package. (The word default is only a name here: in real code nothing is written.)",
        "The final class is a correct choice, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Weak dependency among different object is also called……………",
       "o": [
        "polymorphism",
        "aggregation",
        "composition",
        "abstraction"
       ],
       "a": 1,
       "why": "Aggregation is the weak association: both objects can exist independently, as in Team and Player (L2, Aggregation; sheet MCQ 30).",
       "ow": [
        "Polymorphism is about answering the same request in different ways, not about how strongly objects depend on each other.",
        null,
        "Composition is the strong type: the part cannot exist without its owner, as in Human and heart.",
        "Abstraction is filtering out the extraneous properties of an object. It is not a relation between objects."
       ]
      },
      {
       "type": "mcq",
       "q": "In class Exam, a constructor can be in the following form:",
       "o": [
        "public Exam( ){}",
        "Exam ( int i ){}",
        "public void Exam( ){}",
        "public Exam( ){} and Exam ( int i ){} (a and b)"
       ],
       "a": 3,
       "why": "A constructor has the class name and no return type, and it can receive none or any number of parameters. Both a and b fit (L3, What is a constructor?).",
       "ow": [
        "This is a correct constructor, but the form with the parameter int i is correct too.",
        "This is a correct constructor with a parameter, but the empty public form is correct too.",
        "The word void is a return type, so this is an ordinary method that only shares the name of the class.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The method int mine( ) can be overridden by the following:",
       "o": [
        "int mine( )",
        "protected int mine( )",
        "public int mine( )",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "int mine( ) has default access. Default can be overridden by default, protected and public (L6, Overriding with respect to Access Modifiers), so all three forms are accepted. The compiler confirms it.",
       "ow": [
        "This is correct (default by default), but it is not the only one: protected and public also work.",
        "This is correct (default to protected is wider), but the default and public forms work too.",
        "This is correct (public is the widest), but the default and protected forms work too.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "When an interface is implemented, ……… methods predefined within the interface must be ………",
       "o": [
        "all, overloaded",
        "all, overridden",
        "only needed, overloaded",
        "only needed, overridden"
       ],
       "a": 1,
       "why": "The lecture’s step 2 says: override ALL methods predefined in the implemented interface (L7, How to Handle an Event in Java). If one is missing, the class does not compile.",
       "ow": [
        "All is right, but overloading means different parameters. The method must keep the same name and parameters, so it is overriding.",
        null,
        "Both words are wrong: leaving a method out is a compile error, and the methods are overridden, not overloaded.",
        "Overriding is right, but not only the needed ones. We tried it: a class that skips one method of the interface gives a compile error."
       ]
      },
      {
       "type": "mcq",
       "q": "The following UML diagram describes the detailed steps of each case in the use case diagram",
       "o": [
        "use case scenario",
        "class diagram",
        "communication diagram",
        "activity diagram"
       ],
       "a": 0,
       "why": "The use case scenario has a middle area with the steps performed for one use case (L8). The book says it describes in words the steps that are normally performed.",
       "ow": [
        null,
        "The class diagram shows the static features of the system and does not represent any particular processing, so it has no steps.",
        "It shows objects and the messages between them, not the written steps of a use case.",
        "It shows the sequence of activities and decisions, and its stated benefits are the participants and their functions. The one written for each case with its steps is the scenario."
       ]
      },
      {
       "type": "mcq",
       "q": "protected class Person{ }",
       "o": [
        "compiles correctly",
        "a compilation error",
        "must have a constructor",
        "none of the mentioned"
       ],
       "a": 1,
       "why": "The protected access modifier cannot be applied to a class (L5, The protected Access Modifier). javac says \"modifier protected not allowed here\".",
       "ow": [
        "It does not compile. Protected is given only to variables, methods and constructors.",
        null,
        "No class must have a written constructor, because Java creates one automatically. The problem here is the word protected.",
        "A compilation error is the right description, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "You can specify the dimensions of a frame using the following method:",
       "o": [
        "setDimensions( )",
        "setFrame( )",
        "setBounds( )",
        "setFrameDimensions( )"
       ],
       "a": 2,
       "why": "setBounds(x, y, width, height) sets the place and the size: the course code writes setBounds(0,0,500,400), a frame of 500 by 400 (L7, GUITest).",
       "ow": [
        "There is no setDimensions( ) method in a Java frame. The name only looks logical.",
        "A Frame object has no setFrame( ) method, and the course code never uses it.",
        null,
        "This name does not exist in Java. The dimensions are given by setBounds( )."
       ]
      }
     ]
    },
    {
     "title": "Question One II · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "A constructor does not return a value, but it returns an object",
       "a": 0,
       "why": "The constructor has no return type, but new with the constructor gives back the created object (L3, Usages of Constructors: create an object; the doctors’ revision sheet marks True and says it returns the current instance).",
       "ow": [
        null,
        "It would be false only if a constructor had a return type like int or void, and the lecture says it can NOT have one. The object is what new gives you."
       ]
      },
      {
       "type": "tf",
       "q": "Classes can never be final",
       "a": 1,
       "why": "A class can be final, and then it cannot be inherited (L6: final classes can NOT be inherited).",
       "ow": [
        "Classes can be public, default or final. What a class can never be, in this course, is private, protected or static.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The keyword extends is used in order to use the ActionListener interface",
       "a": 1,
       "why": "ActionListener is an interface, so the keyword is implements (L7: class Test extends Frame implements ActionListener).",
       "ow": [
        "extends is for one parent class such as Frame. javac refuses a class that extends an interface: \"no interface expected here\".",
        null
       ]
      },
      {
       "type": "tf",
       "q": "In the header area of the use case scenario, actor and area must be the same",
       "a": 1,
       "why": "They are two separate fields. In the lecture example the area is Student System and the actor is Student, so they do not have to be the same (L8, Use case Scenario example; the 2022/23 solved copy also says False).",
       "ow": [
        "The word must is the mistake. The area is the part of the system, and the actor is the one who starts the case.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "final methods must be overridden by final methods only",
       "a": 1,
       "why": "final methods can not be overridden at all. They can only be overloaded, by final or non-final methods (L6).",
       "ow": [
        "Mixing it with the static rule is the trap: static is overridden by static only, but final is never overridden, not even by a final method.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Strong association is a dependency relationship among objects of different classes",
       "a": 0,
       "why": "Strong association is composition: the part cannot exist without its owner, so it depends on it (L2, Composition; sheet TF 1 marks True).",
       "ow": [
        null,
        "Weak association (aggregation) is the independent one. The strong one is built on dependency, so False does not fit."
       ]
      },
      {
       "type": "tf",
       "q": "Method overloading is an example of polymorphism",
       "a": 0,
       "why": "The lecture gives method overloading as the example of polymorphism, with two versions of calc_acceleration (L2, Polymorphism; sheet MCQ 3).",
       "ow": [
        null,
        "The same method name answers in different ways by its parameters, which is what polymorphism means, so it cannot be False."
       ]
      },
      {
       "type": "tf",
       "q": "After overriding the method actionPerformed( ), you must call it in main method",
       "a": 1,
       "why": "You never call it yourself. Java calls it when the event happens, because the listener was added with addActionListener(this) (L7, step 3; the GUITest main only creates the object).",
       "ow": [
        "In the course code the main method contains one line, new GUITest( ), and no call to actionPerformed. The listener makes the call.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Constructor overloading allows creation of objects of the same class with different initializations",
       "a": 0,
       "why": "Human( ) starts name with X and Human(String s) starts it with the passed name, so each object begins with different values (L3, Constructor Overloading; sheet TF 12).",
       "ow": [
        null,
        "This is exactly the use of having more than one constructor. The two Human objects on the slide start with X and Hassan."
       ]
      },
      {
       "type": "tf",
       "q": "public modifier can be overridden only by public modifier",
       "a": 0,
       "why": "The overriding method cannot have a narrower access, and public is the widest (L6: private -> default -> protected -> public; sheet TF 18).",
       "ow": [
        null,
        "Overriding a public method with protected or default is a compile error, so only public is left. A pen mark on one photo says False, and it is wrong."
       ]
      }
     ]
    },
    {
     "title": "Question Two",
     "marks": "40 marks",
     "items": [
      {
       "type": "written",
       "q": "a- Consider the following code. Find, justify and correct errors, then state the output and draw the class diagram of the code after correction. (12 marks)<br><b>First file:</b><pre>package Pack;\nclass Human\n{\n  String name;\n  private double age;\n  private Human( )\n  {\n    name = \"Tom\";\n    age = 20;\n  }\n}</pre><b>Second file:</b><pre>package Pack;\npublic class Student extends Human\n{ public String Level;\n  void Student( ) { name = \"Emily\"; Level=\"one\"; }\n  public static void main(String args [ ])\n  { Student s1 = new Student( );\n    System.out.println(\"Name = \" + s1.name);\n    System.out.println(\"Level = \" + s1.Level);\n    System.out.println(\"age = \" + s1.age);\n  }\n}</pre>",
       "ans": "<b>Errors (two):</b><br>(1) <code>private Human( )</code><br>Reason: the constructor cannot be private, because Student must call the constructor of its parent.<br>Correction: <code>public Human( )</code><br>(2) <code>System.out.println(\"age = \" + s1.age);</code><br>Reason: age has the private access modifier, so it cannot be accessed by class Student.<br>Correction: <code>public double age;</code> in Human.<br><br><b>Not an error:</b> <code>void Student( )</code> is a regular method because of void. Nobody calls it, so Emily and one are never stored. <code>name</code> has default access and both classes are in the same package, so it is fine.<br><br><b>Output after correction (we ran it):</b><pre>Name = Tom\nLevel = null\nage = 20.0</pre>The doctors’ solution of this same code in the revision sheet (Essay 9) writes age = 20. Java prints a double as 20.0.<br><br><b>Class diagram:</b><pre>+-----------------------------+\n|            Human            |\n+-----------------------------+\n|   name : String             |\n| + age : double              |\n+-----------------------------+\n| + Human( )                  |\n+-----------------------------+\n              |\n              | inheritance\n             /_\\\n+-----------------------------+\n|          + Student          |\n+-----------------------------+\n| + Level : String            |\n+-----------------------------+\n|   void Student( )           |\n| + static void               |\n|     main(String [ ])        |\n+-----------------------------+</pre>The triangle is at the child, as the lecture and the doctors’ solution draw it. In standard UML it is at the parent ‡.",
       "key": "The revision sheet prints this code with a solution: private Human( ) and s1.age are the two errors; output Name = Tom, Level = null, age = 20."
      },
      {
       "type": "written",
       "q": "b- Define <b>abstraction</b> and <b>encapsulation</b> in object oriented programming, give code examples. (7 marks)",
       "ans": "<b>Abstraction:</b> filtering out the extraneous properties of objects, so the class keeps only the properties the program needs.<pre>class Student {\n  String name;\n  int id, level;\n  double GPA;\n}</pre><b>Encapsulation:</b> no direct access is granted to the data; instead, it is hidden. If you want to gain access to the data, you have to interact with the object responsible for the data. It is also done with access modifiers, which grant certain privileges on attributes and methods.<pre>class Vehicle {\n  private int serial;      // hidden data\n  protected double speed;\n  public void setSerial(int s) {\n    serial = s;\n  }\n  public int getSerial( ) {\n    return serial;\n  }\n}\nclass Test {\n  public static void main(String args[]) {\n    Vehicle v = new Vehicle( );\n    v.setSerial(3273);\n    System.out.println(v.getSerial( ));\n  }\n}</pre>It prints 3273. (L2, Abstraction and Encapsulation; the get and set methods are in the course book, p99.)"
      },
      {
       "type": "written",
       "q": "c- What is an event? State the basic steps required to handle an event showing code statements in java. (7 marks)",
       "ans": "<b>Event:</b> an action done by the user which needs a response from the running application, such as a mouse click, double click, right click, keyboard stroke or screen swipe.<br><b>Steps:</b><br>(1) Implement the appropriate interface:<pre>class Test extends Frame\n           implements ActionListener</pre>(2) Override ALL methods predefined in the implemented interface:<pre>public void actionPerformed(ActionEvent e)\n{\n  // my code\n}</pre>(3) Add the appropriate listener to the component that responds to the user:<pre>button1.addActionListener(this);</pre><b>The three steps in one class:</b><pre>import java.awt.*;\nimport java.awt.event.*;\n\nclass Test extends Frame\n           implements ActionListener {   //1\n  Button button1 = new Button(\"Print\");\n  Test( ) {\n    setLayout(null);\n    setBounds(0, 0, 500, 400);\n    button1.setBounds(100, 100, 50, 40);\n    add(button1);\n    button1.addActionListener(this);     //3\n    setVisible(true);\n  }\n  public void actionPerformed(ActionEvent e) {\n    System.out.println(\"Welcome\");       //2\n  }\n  public static void main(String args[]) {\n    new Test( );\n  }\n}</pre>(L7, How to Handle an Event in Java; the doctors’ sheet, Essay 10)"
      },
      {
       "type": "written",
       "q": "d- In a library system, a client is able to fill data form, borrow books, use the internet service and photocopy books. A librarian is required to arrange books by field, follow up borrowed books, prepare a report of damaged books and photocopy books for clients. Draw the use case diagram describing this system. (7 marks)",
       "ans": "<b>Actors:</b> Client on the left, Librarian on the right. <b>System box:</b> \"Library System\" with 7 ovals.<pre>Client ---- ( Fill data form )\nClient ---- ( Borrow books )\nClient ---- ( Use the internet\n              service )\n\nClient ---- ( Photocopy books ) ---- Librarian\n\nLibrarian - ( Arrange books by field )\nLibrarian - ( Follow up borrowed books )\nLibrarian - ( Prepare a report of\n              damaged books )</pre><b>The point to notice:</b> both actors appear in \"photocopy books\", so it is drawn once and joined to both of them. (L8, Use Case Diagram; the ATM example joins each case to more than one actor in the same way.)"
      },
      {
       "type": "written",
       "q": "e- Transform the following sequence diagram into the equivalent communication diagram. Also, state the benefits of the activity diagram in UML? (7 marks)<br><b>The diagram:</b> three objects from left to right: :: Manager, :: Employee, :: Order. Messages from top to bottom: getStatus( ) from Manager to Employee; status( ) from Employee to Manager; create( ) from Employee to Order; orderId( ) from Order to Employee; closeShop( ) from Manager to Employee; close( ) from Employee to Order.",
       "ans": "<b>Communication diagram</b> (number the messages from top to bottom, draw each object once, write the messages on the links):<pre>[:: Manager]\n   |  1: getStatus( )  -&gt; Employee\n   |  2: status( )     &lt;- Employee\n   |  5: closeShop( )  -&gt; Employee\n[:: Employee]\n   |  3: create( )     -&gt; Order\n   |  4: orderId( )    &lt;- Order\n   |  6: close( )      -&gt; Order\n[:: Order]</pre>Manager and Order are not linked, because they send nothing to each other.<br><br><b>Benefits of activity diagrams</b> (L8):<br>(1) Define locations of possible errors and how to handle them.<br>(2) Define participants of the system and responsibilities of each.<br>(3) Define the functions for each of the participants to be implemented in code."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2023/2024 · Form A",
   "meta": "Second term · 1 hour · 20 marks · CS103 · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from the text of the PDF \"Answers of Midterm Exam\", which holds the questions with the printed answers. The printed answers are quoted under \"key\" and agree with ours. In options such as \"a and b\" we added the names of the two choices. Every program was compiled and run.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "6 marks",
     "items": [
      {
       "type": "written",
       "q": "Question 1: In Java code, create a class called Student, any student should have a name and a department (string), a GPA and age (double). For any student, GPA can be calculated by a method called get_GPA, it should return the result of dividing number of hours over number of subjects. Also, create two constructors, the default constructor should set the value of department to “CS”, and the other constructor should receive a parameter (string) which is used to set student’s name. In main method, create two objects using both constructors. (6 marks)",
       "ans": "<pre>class Student {\n  String name, department;\n  double GPA, age;\n\n  Student( ) { department = \"CS\"; }\n  Student(String s) { name = s; }\n\n  double get_GPA(double hours,\n                 double subjects) {\n    return hours / subjects;\n  }\n  public static void main(String args[]) {\n    Student s1 = new Student( );\n    Student s2 = new Student(\"Ahmed\");\n    s1.GPA = s1.get_GPA(18, 5);\n    System.out.println(s1.department);\n    System.out.println(s2.name);\n    System.out.println(s1.GPA);\n  }\n}</pre><b>Output:</b> CS, Ahmed, 3.6 (the three print lines and the call are extra, to show that it works).<br><b>Better than the printed key:</b> the key uses int hours and int subjects. Then 18 / 5 is an integer division and gives 3.0 instead of 3.6, so take the parameters as double.<br><b>Where the marks are:</b> the four attributes with their types, the method with return, the two constructors without a return type, and the two objects in main. (L3, Constructor Overloading)",
       "key": "Printed key: the same class, but get_GPA(int hours, int subjects)."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "4 marks",
     "items": [
      {
       "type": "written",
       "q": "Question 2: Define method overloading. Give examples in Java. (4 marks)",
       "ans": "<b>Method overloading:</b> two or more methods within the same class, with the same name but different parameters (type, number or both).<pre>class Shapes {\n  double getArea(double r) {\n    return 3.14 * r * r;\n  }\n  double getArea(double length,\n                 double width) {\n    return length * width;\n  }\n  public static void main(String args[]) {\n    Shapes s = new Shapes( );\n    System.out.println(s.getArea(10));\n    System.out.println(s.getArea(4, 5));\n  }\n}</pre><b>Constructors can be overloaded too:</b><pre>class Test {\n  Test( ) { }\n  Test(int x) { }\n  Test(int x, String s) { }\n}</pre>It prints 314.0 and 20.0. Changing only the return type is not overloading, it is a compile error. The printed key writes the parameter as radius but uses r inside, which does not compile; use one name. (L3, What is Method Overloading?)",
       "key": "Printed key: \"Two or more methods within same class, with same name but different parameters\", with two getArea methods."
      }
     ]
    },
    {
     "title": "Question 3 · Choose the correct answer",
     "marks": "6 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "A constructor cannot be:",
       "o": [
        "overloaded",
        "overridden",
        "overloaded and overridden (a and b)",
        "None"
       ],
       "a": 1,
       "why": "A constructor has the name of its own class and is not inherited, so a child class cannot override it. It can be overloaded (L3, Constructor Overloading; printed key).",
       "ow": [
        "Constructors can be overloaded: the lecture gives Human( ) and Human(String s) in one class.",
        null,
        "Only overriding is impossible. Overloading constructors is a slide of its own in L3.",
        "Overridden is a correct choice, so None is wrong."
       ],
       "key": "Printed key: b) overridden"
      },
      {
       "type": "mcq",
       "q": "To create an object of class Cars, do the following:",
       "o": [
        "Cars c = Cars( );",
        "Cars c = new Cars;",
        "Cars c = new Cars ( );",
        "None"
       ],
       "a": 2,
       "why": "An object is created with the keyword new followed by the constructor and its parentheses (L1, Human h1 = new Human( ); L2, Object).",
       "ow": [
        "The keyword new is missing, so Java looks for a method with this name and does not find it: compile error.",
        "The parentheses are missing. A constructor call always needs them, so this line does not compile.",
        null,
        "One of the lines is complete and correct (new, the constructor name and the parentheses), so None is wrong."
       ],
       "key": "Printed key: c"
      },
      {
       "type": "mcq",
       "q": "All of the following are examples of abstraction except:",
       "o": [
        "String name;",
        "double salary;",
        "int id;",
        "student1.GPA=3;"
       ],
       "a": 3,
       "why": "Abstraction is choosing the needed attributes, so declarations like String name; are its examples (L2, Abstraction). student1.GPA=3; gives a value to an attribute through an object (printed key).",
       "ow": [
        "String name; is the lecture’s own example of abstraction, written on the slide.",
        "double salary; declares a needed property of the class, exactly like double age; on the slide.",
        "int id; also declares a property that the class needs, so it is abstraction.",
        null
       ],
       "key": "Printed key: d"
      },
      {
       "type": "mcq",
       "q": "The following keyword is used to apply inheritance",
       "o": [
        "static",
        "final",
        "abstract",
        "extends"
       ],
       "a": 3,
       "why": "You use the keyword extends to identify the class that your subclass extends (L4, What is Inheritance?; printed key).",
       "ow": [
        "static gives a shared memory location to all objects and lets us call main without an object.",
        "final does the opposite: a final class can not be inherited.",
        "abstract marks a class that cannot be instantiated or a method without a body. The inheriting itself is written with extends.",
        null
       ],
       "key": "Printed key: d"
      },
      {
       "type": "mcq",
       "q": "Strong dependency among different object is also called……………",
       "o": [
        "polymorphism",
        "aggregation",
        "composition",
        "abstraction"
       ],
       "a": 2,
       "why": "Composition is the strong type of association: an object owns another object, which cannot exist without its owner (L2, Composition; printed key).",
       "ow": [
        "Polymorphism is about answering the same request in different ways, not about objects depending on each other.",
        "Aggregation is the weak association, where both objects can exist independently.",
        null,
        "Abstraction is filtering out the extraneous properties of an object. It is not a relation between objects."
       ],
       "key": "Printed key: c"
      },
      {
       "type": "mcq",
       "q": "main method in java must be",
       "o": [
        "public",
        "static",
        "public and static (a and b)",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "main is written public static void main(String args[ ]). It is static so that it runs without an object (L6), and public so that Java can call it from outside (course book p110; printed key).",
       "ow": [
        "True but not complete: without static Java would need an object before the program starts.",
        "True but not complete: without public Java cannot call it from outside the class.",
        null,
        "public and static are both needed, so there is a correct choice."
       ],
       "key": "Printed key: c"
      }
     ]
    },
    {
     "title": "Question 4 · True or False",
     "marks": "4 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "Inheritance allows child class to get a copy of all attributes and methods of parent class",
       "a": 1,
       "why": "Private attributes and methods of the parent are not inherited, so the word all is wrong (L5, private: accessible only within the class; course book p75: all the properties except the private ones; printed key).",
       "ow": [
        "The child inherits the public, protected and (in the same package) default members, but never the private ones, so all makes it False.",
        null
       ],
       "key": "Printed key: F"
      },
      {
       "type": "tf",
       "q": "Any class contains only shared properties of a family of objects",
       "a": 1,
       "why": "A class holds both attributes (properties) and methods (L1, Classes in OOP; the printed key says False). The word only makes the sentence wrong.",
       "ow": [
        "The class does contain shared properties, but not only them: it also contains shared methods of the family.",
        null
       ],
       "key": "Printed key: F"
      },
      {
       "type": "tf",
       "q": "When you create a class, it is your choice to create a constructor or not",
       "a": 0,
       "why": "The constructor is created automatically even when it is not written, so writing one is your choice (L3, What is a constructor?; printed key).",
       "ow": [
        null,
        "Nothing forces you to write a constructor. If you write none, Java makes the default one."
       ],
       "key": "Printed key: T"
      },
      {
       "type": "tf",
       "q": "Encapsulation makes sure that data is protected",
       "a": 0,
       "why": "Encapsulation gives no direct access to the data, it is hidden behind its object and the access modifiers (L2, Encapsulation; printed key).",
       "ow": [
        null,
        "Protecting the data is the target of encapsulation, so the sentence is the definition itself."
       ],
       "key": "Printed key: T"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2023/2024 · Form B",
   "meta": "Second term · 1 hour · 20 marks · CS103 · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from the text of the same PDF as Form A, with its printed answers, quoted under \"key\". They agree with ours except MCQ 2, where the underline is under the line without parentheses (a slip, it does not compile). True or False 1 is marked T here although a similar sentence with the word \"all\" is marked F in Form A. In options such as \"b and c\" we added the names of the choices. Every program was compiled and run.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "4 marks",
     "items": [
      {
       "type": "written",
       "q": "Question 1: Define method overloading. Give examples in Java. (4 marks)",
       "ans": "<b>Method overloading:</b> two or more methods within the same class, with the same name but different parameters (type, number or both).<pre>class Shapes {\n  double getArea(double r) {\n    return 3.14 * r * r;\n  }\n  double getArea(double length,\n                 double width) {\n    return length * width;\n  }\n  public static void main(String args[]) {\n    Shapes s = new Shapes( );\n    System.out.println(s.getArea(10));\n    System.out.println(s.getArea(4, 5));\n  }\n}</pre><b>Constructors can be overloaded too:</b><pre>class Test {\n  Test( ) { }\n  Test(int x) { }\n  Test(int x, String s) { }\n}</pre>It prints 314.0 and 20.0. Changing only the return type is not overloading, it is a compile error. The printed key writes the parameter as radius but uses r inside, which does not compile; use one name. (L3, What is Method Overloading?)",
       "key": "Printed key: \"Two or more methods within same class, with same name but different parameters\", with two getArea methods."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "6 marks",
     "items": [
      {
       "type": "written",
       "q": "Question 2: In Java code, create a class called Books, any book should have a title, an id and an author (strings), and price (double). For any book, total price can be calculated by a method called get_price, it should return the result of adding cost of delivery to book price. Also, create two constructors, the default constructor should set the value of title to “Science”, and the other constructor should receive a parameter (string) which is used to set author’s name. In main method, create two objects using both constructors. (6 marks)",
       "ans": "<pre>class Books {\n  String title, id, author;\n  double price;\n\n  Books( ) { title = \"Science\"; }\n  Books(String s) { author = s; }\n\n  double get_price(double delivery,\n                   double price) {\n    return delivery + price;\n  }\n  public static void main(String args[]) {\n    Books b1 = new Books( );\n    Books b2 = new Books(\"Ahmed\");\n    b1.price = 100;\n    System.out.println(b1.title);\n    System.out.println(b2.author);\n    System.out.println(\n      b1.get_price(20, b1.price));\n  }\n}</pre><b>Output:</b> Science, Ahmed, 120.0 (the print lines and the price are extra, to show that it works).<br><b>Another accepted form:</b> <code>double get_price(double delivery) { return delivery + price; }</code>, because price is already an attribute of the book.<br><b>Where the marks are:</b> the attributes, the method with return, the two constructors without a return type, and the two objects in main. (L3, Constructor Overloading)",
       "key": "Printed key: the same class, with get_price(double del_cost, double price)."
      }
     ]
    },
    {
     "title": "Question 3 · Choose the correct answer",
     "marks": "6 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "Initialization of attributes internally is the responsibility of……..",
       "o": [
        "constructors",
        "programmer",
        "user",
        "network"
       ],
       "a": 0,
       "why": "One of the two purposes of a constructor is to initialize attributes of objects (L3, Usages of Constructors; printed key).",
       "ow": [
        null,
        "The programmer writes the code, but inside the class the work is done by the constructor when the object is created.",
        "The user gives values from outside the program, for example by typing. That is not internal initialization.",
        "A network has no role in giving first values to the attributes of an object."
       ],
       "key": "Printed key: a"
      },
      {
       "type": "mcq",
       "q": "To create an object of type Bird, do the following:",
       "o": [
        "Bird b = Bird( );",
        "Bird b = new Bird;",
        "Bird b = new Bird ( );",
        "None"
       ],
       "a": 2,
       "why": "An object is created with the keyword new followed by the constructor and its parentheses (L1, Human h1 = new Human( ); L2, Object). The printed key of this form underlines the version without parentheses, which is a slip: javac refuses it.",
       "ow": [
        "The keyword new is missing, so Java looks for a method with this name and does not find it: compile error.",
        "The parentheses are missing. A constructor call always needs them, so this line does not compile.",
        null,
        "One of the lines is complete and correct (new, the constructor name and the parentheses), so None is wrong."
       ],
       "key": "Printed key: the underline is under b) Bird b = new Bird; and that is a slip, because the line does not compile. The same question is answered new Bird ( ) in the 2022/23 key and in the revision sheet."
      },
      {
       "type": "mcq",
       "q": "The following is an example of abstraction:",
       "o": [
        "String name;",
        "double salary;",
        "int id;",
        "All of the mentioned (the three lines)"
       ],
       "a": 3,
       "why": "Abstraction is filtering the properties an object needs, and its example on the slide is String name; double age; (L2, Abstraction). All three lines declare such properties (printed key).",
       "ow": [
        "This is the lecture’s own example, but the other two lines are declarations of properties too.",
        "This is correct, but String name; and int id; are examples of abstraction too.",
        "This is correct, but String name; and double salary; are examples of abstraction too.",
        null
       ],
       "key": "Printed key: d"
      },
      {
       "type": "mcq",
       "q": "The keyword extends is used to apply the following:",
       "o": [
        "abstraction",
        "inheritance",
        "overloading",
        "None"
       ],
       "a": 1,
       "why": "You use the keyword extends to identify the class that your subclass extends (L4, What is Inheritance?; printed key).",
       "ow": [
        "Abstraction is shown by the attributes we choose, for example String name; It has no keyword extends.",
        null,
        "Overloading is written by repeating a method with other parameters in one class. No keyword is needed.",
        "Inheritance is a correct choice, so None is wrong."
       ],
       "key": "Printed key: b"
      },
      {
       "type": "mcq",
       "q": "Aggregation is",
       "o": [
        "weak inheritance",
        "strong association",
        "weak association",
        "weak abstraction"
       ],
       "a": 2,
       "why": "Aggregation is a weak association: both objects can exist independently (L2, Aggregation; printed key).",
       "ow": [
        "Aggregation is one of the two forms of association. It has no parent, no child and no extends, so it is not inheritance.",
        "The strong association is composition, where the part cannot exist without its owner.",
        null,
        "Abstraction is filtering properties of one object and has no weak or strong type."
       ],
       "key": "Printed key: c"
      },
      {
       "type": "mcq",
       "q": "main method in java must be",
       "o": [
        "super( );",
        "public",
        "static",
        "public and static (b and c)"
       ],
       "a": 3,
       "why": "main is written public static void main(String args[ ]). It is static so that it runs without an object (L6), and public so that Java can call it from outside (course book p110; printed key).",
       "ow": [
        "super( ) calls the constructor of the parent class. It is not a modifier of main.",
        "True but not complete: without static Java would need an object before the program starts.",
        "True but not complete: without public Java cannot call it from outside the class.",
        null
       ],
       "key": "Printed key: d"
      }
     ]
    },
    {
     "title": "Question 4 · True or False",
     "marks": "4 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "Inheritance allows the child class to get a copy of methods and properties of the parent class",
       "a": 0,
       "why": "The child class gets the attributes and methods of its parent (L4, What is Inheritance?). The printed key marks this wording True, because it does not say <b>all</b>. With the word all it is False, since private members are not inherited.",
       "ow": [
        null,
        "Read the wording carefully: the doctors make it False only when the sentence says ALL methods and properties."
       ],
       "key": "Printed key: T"
      },
      {
       "type": "tf",
       "q": "Any class contains shared attributes and methods of a family of objects",
       "a": 0,
       "why": "A class stands for a family of objects that have a property or more in common, and it holds attributes and methods (L1, Classes in OOP; L2, Class; printed key).",
       "ow": [
        null,
        "The False versions of this sentence say only attributes or only methods. Here both are named, so it is complete."
       ],
       "key": "Printed key: T"
      },
      {
       "type": "tf",
       "q": "In order to create a class, you must create the constructor",
       "a": 1,
       "why": "The constructor is created automatically even when it is not written (L3, What is a constructor?; printed key).",
       "ow": [
        "You may leave it out: Java then makes the default constructor by itself, and new Test( ) still works.",
        null
       ],
       "key": "Printed key: F"
      },
      {
       "type": "tf",
       "q": "Overriding is defining two methods with parent and child classes with same name and different parameters",
       "a": 1,
       "why": "In overriding the parameter types, number and arrangement must be the same (L4, Overloading vs. Overriding; printed key).",
       "ow": [
        "The parent and child part is right, but the word different spoils it: different parameters belong to overloading.",
        null
       ],
       "key": "Printed key: F"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · Second Term",
   "meta": "Second term · 2 hours · 60 marks · CS103 · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from a clean scan and checked against other copies of the same paper. No official key exists. One copy has a student’s hand-written solution and another has pen marks; both were read only as a hint and they disagree with each other in places. Every program was compiled and run. In options such as \"a and c\" we added the names of the two choices.",
   "sections": [
    {
     "title": "Question One I · Choose the correct answer",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "The statement <code>student.grade = doctor.setGrade( );</code> is an example of:",
       "o": [
        "inheritance",
        "association",
        "abstraction",
        "polymorphism"
       ],
       "a": 1,
       "why": "An object of one class (doctor) is used to give a value to an object of another class (student). Objects of different classes communicate, and that is association (L2, Association).",
       "ow": [
        "Inheritance needs a parent class and the keyword extends. A doctor is not the parent class of a student.",
        null,
        "Abstraction is choosing the attributes, for example String name; The sheet uses student1.GPA=3; as the example that is not abstraction.",
        "Polymorphism is the same request answered in different ways. Here there is one call to one method."
       ]
      },
      {
       "type": "mcq",
       "q": "main method is static because main method:",
       "o": [
        "has fixed size",
        "is inherited",
        "does not require an object to run",
        "is abstract"
       ],
       "a": 2,
       "why": "main is static because it can be called without the creation of an object, or before the creation of an object of the class (L6, static Access Modifier).",
       "ow": [
        "static has nothing to do with size. It gives a shared memory location to all objects.",
        "Being inherited is not the reason. static members belong to the class and are called without an object.",
        null,
        "An abstract method has no body, and main always has a body with the program in it."
       ]
      },
      {
       "type": "mcq",
       "q": "The following class can be extended",
       "o": [
        "public class Parent{ }",
        "final class Parent{ }",
        "default class Parent{ }",
        "public class Parent{ } and default class Parent{ } (a and c)"
       ],
       "a": 3,
       "why": "Only the final class cannot be inherited (L6). Public and default classes can both be parents, the default one inside its own package (L5).",
       "ow": [
        "This is correct, but the class with default access can be extended too, inside the same package.",
        "final classes can NOT be inherited: javac says \"cannot inherit from final\".",
        "This is correct, but the public class can be extended too. (default is only the name of the level, the word is not written in the code.)",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Strong dependency among different objects is also called……………",
       "o": [
        "polymorphism",
        "aggregation",
        "composition",
        "abstraction"
       ],
       "a": 2,
       "why": "Composition is the strong type of association: an object owns another object, which cannot exist without its owner (L2, Composition; sheet MCQ 32).",
       "ow": [
        "Polymorphism is about answering the same request in different ways, not about objects depending on each other.",
        "Aggregation is the weak association, where both objects can exist independently.",
        null,
        "Abstraction is filtering out the extraneous properties of an object. It is not a relation between objects."
       ]
      },
      {
       "type": "mcq",
       "q": "In class Test, a constructor can be in the following form:",
       "o": [
        "public Test( ){}",
        "public void Test( ){}",
        "public Test(int i){}",
        "public Test( ){} and public Test(int i){} (a and c)"
       ],
       "a": 3,
       "why": "A constructor has the class name and no return type, and can receive none or any number of parameters. Both a and c fit (L3, What is a constructor?).",
       "ow": [
        "This is a correct constructor, but the form with the parameter int i is correct too.",
        "The word void is a return type, so this is an ordinary method that only shares the name of the class.",
        "This is a correct constructor with a parameter, but the empty form is correct too.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "When an object is created of a child class, the ……… is called first",
       "o": [
        "constructor of the child",
        "constructor of the parent",
        "println( )",
        "main method"
       ],
       "a": 1,
       "why": "The constructor of the parent is called automatically before the body of the child constructor (L4, Mobiles example; sheet MCQ 23).",
       "ow": [
        "The child constructor starts by calling the parent constructor, so its own statements run second.",
        null,
        "println( ) only prints text. It runs only if you write it, and it does not create objects.",
        "main is where the program starts and where new is written. Creating the object itself calls constructors, not main."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of these methods can be used to get the name of the pressed button?",
       "o": [
        "getButton( )",
        "getName( )",
        "getPressed( )",
        "getSource( )"
       ],
       "a": 3,
       "why": "In the course code, actionPerformed finds which button was pressed with getSource( ): if(ae.getSource( )==b1) (L7, GUITest). The book says the same: getSource( ) finds out the source of the event. Strictly, it gives the button object itself, not a text name ‡.",
       "ow": [
        "getButton( ) is not a method of ActionEvent. (It exists for mouse events and tells which mouse button was used ‡.)",
        "getName( ) exists for components, but it returns the internal name you gave a component, and it does not tell which one was pressed ‡. A student copy chose it; the course teaches getSource( ).",
        "There is no getPressed( ) method in Java events, and the course never mentions it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The following UML diagram defines external actors and what the system does without how",
       "o": [
        "use case diagram",
        "use case scenario",
        "communication diagram",
        "activity diagram"
       ],
       "a": 0,
       "why": "The use case diagram is used to define what to do without how, and the external actors (L8, Use Case Diagram; sheet MCQ 38).",
       "ow": [
        null,
        "The scenario goes further and writes the steps performed for one case, so it does describe how the case runs.",
        "The communication diagram shows objects and the numbered messages they send each other.",
        "The activity diagram shows the sequence of activities, the decisions and the participants."
       ]
      },
      {
       "type": "mcq",
       "q": "final class Person{ }",
       "o": [
        "compilation error",
        "compiles correctly",
        "must have a constructor",
        "compiles correctly and must have a constructor (b and c)"
       ],
       "a": 1,
       "why": "final is allowed for a class. It only prevents other classes from inheriting it (L6). We compiled the line and it passes.",
       "ow": [
        "Only extending this class gives an error. The declaration itself is correct.",
        null,
        "A constructor is created automatically even when it is not written (L3), so you do not have to write one.",
        "The first part is right, but the class does not have to contain a written constructor."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of these methods are used to register a mouse listener?",
       "o": [
        "addMouse( )",
        "addListener( )",
        "addMouseListener( )",
        "eventMouseListener( )"
       ],
       "a": 2,
       "why": "Listeners are added with add + the name of the listener: addActionListener for ActionListener in the lecture (L7, step 3), and addMouseListener for MouseListener in the same way.",
       "ow": [
        "There is no addMouse( ) method. The name of the listener type must be complete.",
        "Java has no general addListener( ) for components. (The book writes a method of its own with this name inside ButtonPanel.)",
        null,
        "Registering always starts with the word add. No method has this name."
       ]
      }
     ]
    },
    {
     "title": "Question One II · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "In order to create an object, you must create a constructor",
       "a": 1,
       "why": "You do not have to write one: the constructor is created automatically even when it is not written (L3). You must call a constructor with new, but you need not create it.",
       "ow": [
        "Compare the two sentences: \"you must <b>call</b> the constructor\" is True in the 2022/23 midterm, but \"you must <b>create</b> a constructor\" is False.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Classes can never be private",
       "a": 0,
       "why": "Top level classes can not be declared as private, because private means only visible within the enclosing class (L5, private Access Modifier). A class written inside another class may be private ‡, but the course speaks of normal classes.",
       "ow": [
        null,
        "A private class could not be used by anything, so Java refuses it: \"modifier private not allowed here\". Public, default and final are allowed."
       ]
      },
      {
       "type": "tf",
       "q": "When an interface is implemented, you override only the methods you need",
       "a": 1,
       "why": "ALL methods predefined in the implemented interface must be overridden (L7, step 2; sheet TF 19).",
       "ow": [
        "If you leave one method without a body, javac gives an error. In the book, a WindowListener class writes all 7 methods, six of them empty.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "In activity diagrams, for a given case, participants and their functions are defined as lanes",
       "a": 0,
       "why": "The ATM activity diagram has vertical lanes, one for each participant, and the activities inside a lane are his functions (L8, Activity Diagram Example; the book calls them swimlanes).",
       "ow": [
        null,
        "The lanes are exactly how the diagram shows who does what, and defining participants and their functions is one of its benefits."
       ]
      },
      {
       "type": "tf",
       "q": "static methods can be overridden by static and non-static methods",
       "a": 1,
       "why": "The lecture says static methods can be overridden by static methods only (L6). Changing static to non-static in the child is a compile error.",
       "ow": [
        "The part about static is accepted by the lecture, but the part about non-static is not: javac answers \"s() in B cannot override s() in A\".",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Weak association is a dependency relationship among objects of different classes",
       "a": 1,
       "why": "Weak association is aggregation, where both objects can exist independently. The dependency relationship is the strong one, composition (L2; sheet TF 7 marks False).",
       "ow": [
        "A player can exist without a team, so there is no dependency. A heart cannot exist without a human, and that is the strong type.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Encapsulation means data protection",
       "a": 0,
       "why": "Encapsulation hides the data and gives no direct access to it (L2, Encapsulation; sheet MCQ 7: data protection is the target of encapsulation).",
       "ow": [
        null,
        "Hiding data behind the object and the access modifiers is protection. This is the aim given in the lecture and in the sheet."
       ]
      },
      {
       "type": "tf",
       "q": "Method actionPerformed( ) must be overridden and called by the programmer in order to run",
       "a": 1,
       "why": "It must be overridden by the programmer, but it is called automatically by Java when the event happens, through the listener (L7).",
       "ow": [
        "Half of the sentence is right (overridden). The part \"called by the programmer\" is wrong, because the listener calls it.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A constructor does not return a value, but it returns an object",
       "a": 0,
       "why": "The constructor has no return type, but new with the constructor gives back the created object (L3, Usages of Constructors: create an object; the doctors’ revision sheet marks True and says it returns the current instance).",
       "ow": [
        null,
        "It would be false only if a constructor had a return type like int or void, and the lecture says it can NOT have one. The object is what new gives you."
       ]
      },
      {
       "type": "tf",
       "q": "final methods can be overloaded by final and non-final methods",
       "a": 0,
       "why": "final methods can not be overridden, but can be overloaded by final or non-final methods (L6). We compiled such a class and it passes.",
       "ow": [
        null,
        "final stops overriding in a child class only. Writing another method with the same name and other parameters is still allowed."
       ]
      }
     ]
    },
    {
     "title": "Question Two",
     "marks": "40 marks",
     "items": [
      {
       "type": "written",
       "q": "a- Consider the following code. Find, justify and correct errors, then state the output and draw the class diagram of the code after correction. (12 marks)<br><b>First file:</b><pre>package Pack;\npublic class Person\n{\n  String name;\n  public double age;\n  Person( )\n  {\n    name = \"Rose\";\n    age = 25;\n  }\n}</pre><b>Second file:</b><pre>package Pack1;\nimport Pack.*;\nprotected class Customer extends Person\n{\n  public double salary;\n  void Customer( ) { Salary = 1000; name = \"Sam\"; }\n  public static void main(String args [ ])\n  {\n    Customer c1=new Customer( );\n    System.out.println(\"salary = \" + c1.salary);\n    System.out.println(\"Name = \" + c1.name);\n  }\n}</pre>",
       "ans": "<b>Errors (four):</b><br>(1) <code>protected class Customer</code><br>Reason: a class cannot be protected.<br>Correction: <code>class Customer</code> or <code>public class Customer</code>.<br>(2) <code>name = \"Sam\";</code> and <code>c1.name</code><br>Reason: name has default access and Customer is in another package.<br>Correction: <code>public String name;</code> in Person.<br>(3) <code>Person( )</code> has default access<br>Reason: creating a Customer calls the parent constructor, and it is not visible in Pack1. javac: \"Person( ) is not public in Person; cannot be accessed from outside package\".<br>Correction: <code>public Person( )</code><br>(4) <code>Salary = 1000;</code><br>Reason: Java is case sensitive and the attribute is salary.<br>Correction: <code>salary = 1000;</code><br><br><b>Not an error:</b> <code>void Customer( )</code> is a regular method, so nobody calls it.<br><br><b>Output after correction (we ran it):</b><pre>salary = 0.0\nName = Rose</pre><b>If you also remove void</b> to make it a constructor, the output is salary = 1000.0 and Name = Sam. The hand-written student solution in the class Drive does this. In the doctors’ printed solution of the similar code (sheet Essay 9) the void method stays as it is, so the first output is the better answer. Write clearly what you corrected.<br><br><b>Class diagram:</b><pre>+-----------------------------+\n|          + Person           |\n+-----------------------------+\n| + name : String             |\n| + age : double              |\n+-----------------------------+\n| + Person( )                 |\n+-----------------------------+\n              |\n              | inheritance\n             /_\\\n+-----------------------------+\n|          Customer           |\n+-----------------------------+\n| + salary : double           |\n+-----------------------------+\n|   void Customer( )          |\n| + static void               |\n|     main(String [ ])        |\n+-----------------------------+</pre>The triangle is at the child, as the lecture draws it. In standard UML it is at the parent ‡."
      },
      {
       "type": "written",
       "q": "b- Define <b>object</b> and <b>polymorphism</b> in object oriented programming, give code examples. (7 marks)",
       "ans": "<b>Object:</b> it is an instance of a class.<pre>Vehicle v = new Vehicle( );</pre><b>Polymorphism:</b> it is the ability of two different objects to respond to the same request message in their own unique way. Example: method overloading.<pre>class Shapes {\n  double getArea(double r) {\n    return 3.14 * r * r;\n  }\n  double getArea(double w, double h) {\n    return w * h;\n  }\n  public static void main(String args[]) {\n    Shapes circle = new Shapes( );\n    Shapes rect = new Shapes( );\n    System.out.println(circle.getArea(10));\n    System.out.println(rect.getArea(4, 5));\n  }\n}</pre>circle and rect are two objects. Both receive the same request, getArea, and each one answers in its own way: 314.0 and 20.0. (L2, Object and Polymorphism)"
      },
      {
       "type": "written",
       "q": "c- State types of inheritance, show examples of each type. (6 marks)",
       "ans": "<b>(1) Single inheritance:</b> the class extends only one class.<pre>class Test extends Parent</pre><b>(2) Multiple inheritance:</b> the class extends only one class and implements one or more interfaces.<pre>class Test extends Parent\n           implements ActionListener</pre><b>Small complete example:</b><pre>class Parent {\n  int x = 5;\n}\ninterface Printable { void print( ); }\n\nclass Single extends Parent { }\n\nclass Multi extends Parent\n            implements Printable {\n  public void print( ) {\n    System.out.println(\"x = \" + x);\n  }\n  public static void main(String args[]) {\n    new Multi( ).print( );\n  }\n}</pre><code>class Test extends A, B</code> with two classes is an error in Java. (L7, Types of Inheritance.) The book also names multilevel and hierarchical inheritance."
      },
      {
       "type": "written",
       "q": "d- Define, with java code examples, method overriding. (6 marks)",
       "ans": "<b>Method overriding:</b> two or more methods within a class and its parent class, having the same name, parameter types, number and arrangement, and also the same return type. The child class redefines the method of its parent.<pre>class Animal {\n  void move( ) {\n    System.out.println(\"I can move\");\n  }\n}\nclass Bird extends Animal {\n  void move( ) {          // overriding\n    System.out.println(\"I can move and fly\");\n  }\n  public static void main(String args[]) {\n    Animal a1 = new Animal( );\n    a1.move( );\n    Bird b1 = new Bird( );\n    b1.move( );\n  }\n}</pre><b>Rules to add:</b> the access of the child method cannot be narrower than the parent’s, final methods cannot be overridden, and static methods are overridden by static methods only. (L4, Method Overriding; L6)"
      },
      {
       "type": "written",
       "q": "e- In a student attendance system, a student is able to login, view attendance, apply sick leave and apply a complaint. A staff member is able to add student, add attendance, modify attendance and view attendance of a student. Draw the use case diagram. (5 marks)",
       "ans": "<b>Actors:</b> Student on the left, Staff member on the right. <b>System box:</b> \"Student Attendance System\" with 7 ovals.<pre>Student ---- ( Login )\nStudent ---- ( Apply sick leave )\nStudent ---- ( Apply a complaint )\n\nStudent ---- ( View attendance ) ---- Staff\n\nStaff ------ ( Add student )\nStaff ------ ( Add attendance )\nStaff ------ ( Modify attendance )</pre>\"View attendance\" is done by both actors, so draw it once and join it to both. (L8, Use Case Diagram)"
      },
      {
       "type": "written",
       "q": "f- Transform the following sequence diagram into the equivalent communication diagram. (4 marks)<br><b>The diagram:</b> four objects from left to right: ::customer, ::login screen, ::security management, ::users. Messages from top to bottom: Login( ) from customer to login screen; Verify( ) from login screen to security management; validate( ) from security management to users; validated( ) from users to security management; validated( ) from security management to login screen; Results( ) from login screen to customer.",
       "ans": "Number the messages from top to bottom, draw each object once, and write the messages on the links:<pre>[::customer]\n   |  1: Login( )     -&gt; login screen\n   |  6: Results( )   &lt;- login screen\n[::login screen]\n   |  2: Verify( )    -&gt; security mgmt\n   |  5: validated( ) &lt;- security mgmt\n[::security management]\n   |  3: validate( )  -&gt; users\n   |  4: validated( ) &lt;- users\n[::users]</pre>Each pair of neighbours has one link with two messages, one in each direction. (L9, Communication Diagram)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · First Term",
   "meta": "First term · 2 hours · 50 marks · CS204 (2nd level) · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from a clear scan. The copy has coloured marks on the MCQ and typed T / F letters; we do not know who added them, so they are only a hint. All agree with our answers except MCQ 6 (Aggregation), where the colour is on weak inheritance and the doctors’ own sheet says weak association. Parts (a) and (e) of Question Two are printed with solutions in the doctors’ revision sheet. Every program was compiled and run. In options such as \"b and c\" we added the names of the two choices.",
   "sections": [
    {
     "title": "Question One I · Choose the correct answer",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "All of the following are examples of abstraction except:",
       "o": [
        "String name;",
        "double salary;",
        "int id;",
        "student1.GPA=3;"
       ],
       "a": 3,
       "why": "Abstraction is choosing the needed attributes, so declarations like String name; are its examples (L2, Abstraction). student1.GPA=3; gives a value to an attribute through an object (sheet MCQ 11 marks it).",
       "ow": [
        "String name; is the lecture’s own example of abstraction, written on the slide.",
        "double salary; declares a needed property of the class, exactly like double age; on the slide.",
        "int id; also declares a property that the class needs, so it is abstraction.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "All of the following can be access modifiers to a class except…….",
       "o": [
        "public",
        "protected",
        "final",
        "default (no modifier)"
       ],
       "a": 1,
       "why": "The protected access modifier cannot be applied to a class (L5). public, final and default classes are all accepted.",
       "ow": [
        "public class Test{ } is the first example on the public slide.",
        null,
        "final is accepted: a final class compiles, it only cannot be inherited (L6).",
        "default means writing no modifier at all, and most classes in the lectures are written this way."
       ]
      },
      {
       "type": "mcq",
       "q": "The ability of different objects of different classes to communicate is called…..",
       "o": [
        "encapsulation",
        "polymorphism",
        "association",
        "inheritance"
       ],
       "a": 2,
       "why": "Association is the relation between two separate classes through their objects: an object communicates with another object to use its functionality and services (L2, Association).",
       "ow": [
        "Encapsulation hides the data of a class and protects it. It is not communication between classes.",
        "Polymorphism is different objects answering the same request each in its own way. The sentence speaks about communicating.",
        null,
        "Inheritance gives a child class the members of its parent. It is a parent and child relation, not objects talking to each other."
       ]
      },
      {
       "type": "mcq",
       "q": "To create an object of type Bird, do the following:",
       "o": [
        "Bird b = Bird( );",
        "Bird b = new Bird ( );",
        "Bird b = new Bird;",
        "None"
       ],
       "a": 1,
       "why": "An object is created with the keyword new followed by the constructor and its parentheses (L1, Human h1 = new Human( ); L2, Object).",
       "ow": [
        "The keyword new is missing, so Java looks for a method with this name and does not find it: compile error.",
        null,
        "The parentheses are missing. A constructor call always needs them, so this line does not compile.",
        "One of the lines is complete and correct (new, the constructor name and the parentheses), so None is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "The method protected void method( ) can be overridden by the following:",
       "o": [
        "protected void method(int i)",
        "public void method( )",
        "protected void method( )",
        "public void method( ) and protected void method( ) (b and c)"
       ],
       "a": 3,
       "why": "protected can be overridden by protected and public, with the same parameters (L6; sheet MCQ 26 marks b and c).",
       "ow": [
        "The parameter int i makes it a different parameter list, so this is overloading, not overriding.",
        "This is correct (public is wider), but protected void method( ) is correct too.",
        "This is correct (same access), but public void method( ) is correct too.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Aggregation is…………",
       "o": [
        "weak inheritance",
        "strong association",
        "weak association",
        "weak abstraction"
       ],
       "a": 2,
       "why": "Aggregation is a weak association: both objects can exist independently (L2, Aggregation; the doctors’ sheet MCQ 30 underlines weak association). A coloured mark on this copy (we do not know whose) chooses weak inheritance; that is wrong.",
       "ow": [
        "Aggregation is one of the two forms of association. It has no parent, no child and no extends, so it is not inheritance.",
        "The strong association is composition, where the part cannot exist without its owner.",
        null,
        "Abstraction is filtering properties of one object and has no weak or strong type."
       ]
      },
      {
       "type": "mcq",
       "q": "The keyword implements is used in order to use the following:",
       "o": [
        "ActionListener interface",
        "Frame class",
        "ActionListener interface and Frame class (a and b)",
        "none of the mentioned"
       ],
       "a": 0,
       "why": "implements is used with interfaces: class Test extends Frame implements ActionListener (L7).",
       "ow": [
        null,
        "Frame is a class, so it is used with the keyword extends, as in the same line of the lecture.",
        "Only the interface takes implements. The Frame class takes extends.",
        "The ActionListener interface is a correct choice, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Initialization of attributes internally is the responsibility of……..",
       "o": [
        "constructor",
        "programmer",
        "user",
        "network"
       ],
       "a": 0,
       "why": "One of the two purposes of a constructor is to initialize attributes of objects (L3, Usages of Constructors; sheet MCQ 17).",
       "ow": [
        null,
        "The programmer writes the code, but inside the class the work is done by the constructor when the object is created.",
        "The user gives values from outside the program, for example by typing. That is not internal initialization.",
        "A network has no role in giving first values to the attributes of an object."
       ]
      },
      {
       "type": "mcq",
       "q": "protected int x;",
       "o": [
        "causes a compilation error",
        "compiles correctly",
        "initializes x to zero",
        "none of the mentioned"
       ],
       "a": 1,
       "why": "protected can be given to variables, methods and constructors (L5), so the line compiles. As an attribute, x also starts at 0, but that comes from Java’s default values and not from the word protected.",
       "ow": [
        "Only a class cannot be protected. An attribute can, and the line passes the compiler.",
        null,
        "x does hold 0 in a new object, like any int attribute, but the statement asks about the modifier: the point is that it compiles. The marked copy chooses compiles correctly too.",
        "Compiles correctly is right, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "When we implement an interface, the following is done to the methods predefined in it:",
       "o": [
        "override only the methods we need",
        "overload all methods",
        "override all methods",
        "overload all methods and override all methods (b and c)"
       ],
       "a": 2,
       "why": "Step 2 of event handling: override ALL methods predefined in the implemented interface (L7).",
       "ow": [
        "Leaving out one method gives a compile error, even when the program does not need it.",
        "Overloading would change the parameters. The method must keep the same name and parameters.",
        null,
        "Only overriding is required. Overloading is not part of implementing an interface."
       ]
      }
     ]
    },
    {
     "title": "Question One II · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "Actor and area defined in the header of use case scenario must be the same",
       "a": 1,
       "why": "They are two separate fields. In the lecture example the area is Student System and the actor is Student (L8, Use case Scenario example).",
       "ow": [
        "The word must is the mistake. The area is the part of the system, and the actor is the one who starts the case.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "final attributes must be initialized",
       "a": 0,
       "why": "The slide says final attributes must be initialized and can not be modified: final int x=100; is correct and final int x; is an error (L6).",
       "ow": [
        null,
        "Without a value the compiler refuses the attribute, because nothing can change it later."
       ]
      },
      {
       "type": "tf",
       "q": "An interface in java is extended for multiple inheritance",
       "a": 1,
       "why": "For multiple inheritance a class <b>implements</b> interfaces: class Class1 extends only_one_class implements interface1, interface2 (L7, Types of Inheritance).",
       "ow": [
        "The word extended is wrong here. A class cannot extend an interface: javac says \"no interface expected here\".",
        null
       ]
      },
      {
       "type": "tf",
       "q": "When you create a class in java, you must create the default constructor",
       "a": 1,
       "why": "The constructor is created automatically even when it is not written (L3, What is a constructor?).",
       "ow": [
        "Nothing forces you to write it. Java makes the default constructor itself when the class has no constructor.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Vertical lanes in activity diagrams define participants of a task and functions of each participant",
       "a": 0,
       "why": "Each vertical lane belongs to one participant, and the activities drawn inside it are his functions (L8, Activity Diagram Example, with three lanes: Account Holder, ATM and Bank Server, printed \"Book\" on the slide).",
       "ow": [
        null,
        "Defining the participants and their functions is one of the benefits of the diagram, and the lanes are how it is shown."
       ]
      },
      {
       "type": "tf",
       "q": "private access modifier can be used in declaration of classes, methods, constructors and attributes",
       "a": 1,
       "why": "Top level classes can not be declared as private (L5, private Access Modifier). One wrong item in the list makes the sentence False.",
       "ow": [
        "private is fine for methods and attributes, but not for classes. (The doctors also mark \"constructors can be private\" as False.)",
        null
       ]
      },
      {
       "type": "tf",
       "q": "When an object of a child class is created, constructor of parent class must be called first",
       "a": 0,
       "why": "The constructor of the parent is called automatically first, then the body of the child constructor runs (L4, Mobiles example; sheet MCQ 23).",
       "ow": [
        null,
        "The child needs the inherited attributes ready before its own statements, so the order cannot be reversed."
       ]
      },
      {
       "type": "tf",
       "q": "In UML, the order of diagrams is not important",
       "a": 1,
       "why": "UML represents the software from the preliminary design to the coding, and the book gives numbered steps: the use case model first, then activity and sequence diagrams, then class diagrams (L8; book p129).",
       "ow": [
        "Each diagram is built from the one before it, for example the scenario describes one case of the use case diagram, so the order matters.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Constructor is a method with the same name of class, it may receive parameters and with void return type",
       "a": 1,
       "why": "The first two parts are right, but a constructor can NOT have a return type, and void counts as one (L3, Usages of Constructors; sheet TF 8).",
       "ow": [
        "The words \"with void return type\" spoil it. With void the method becomes an ordinary one.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "No object is needed to call the main method, so main method must be static",
       "a": 0,
       "why": "main is static because it can be called without the creation of an object of the class, or before it (L6, static Access Modifier).",
       "ow": [
        null,
        "If main were not static, Java would need an object before the program starts, and nothing could create it."
       ]
      }
     ]
    },
    {
     "title": "Question Two",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "a- Consider the following code:<br>(i) find, justify and correct errors, then draw the class diagram of the code after correction (8 marks)<br>(ii) State the output of the code after correction. (2 marks)<br><b>First file:</b><pre>package Pack;\npublic class Person\n{\n  private String name;\n  public double age;\n  Person( )\n  {\n    name = \"Rose\";\n    age = 25;\n  }\n  protected void printData( )\n  { System.out.println(\"Name: \" +name +\"Age: \" +age);\n  }\n}</pre><b>Second file:</b><pre>package Pack;\nprotected class Customer\n{\n  public static double salary;\n  public static void main(String args [ ])\n  {\n    Person p1 = new Person ( );\n    p1.name=\"Jane\";\n    System.out.println(\"age = \" + p1.age);\n    Customer c1=new Customer( );\n    c1.salary = 1000;\n    Customer c2=new Customer( );\n    c2.salary = 2000;\n    System.out.println(\"salary = \" + c1.salary);\n    System.out.println(\"salary = \" + c2.salary);\n  }\n}</pre>",
       "ans": "<b>(i) Errors (two):</b><br>(1) <code>protected class Customer</code><br>Reason: classes cannot be protected.<br>Correction: <code>class Customer</code> or <code>public class Customer</code>.<br>(2) <code>p1.name=\"Jane\";</code> in Customer<br>Reason: name is private in Person, so another class cannot access it.<br>Correction: <code>public String name;</code> in Person.<br><br><b>Class diagram:</b><pre>+-----------------------------+\n|          + Person           |\n+-----------------------------+\n| + name : String             |\n| + age : double              |\n+-----------------------------+\n|   Person( )                 |\n| # void printData( )         |\n+-----------------------------+\n\n+-----------------------------+\n|         + Customer          |\n+-----------------------------+\n| + salary : double           |\n+-----------------------------+\n| + static void               |\n|     main(String [ ])        |\n+-----------------------------+</pre>There is no triangle between them, because Customer does not extend Person.<br><br><b>(ii) Output (we ran it):</b><pre>age = 25.0\nsalary = 2000.0\nsalary = 2000.0</pre><b>Why 2000 twice:</b> salary is static, so all objects share one memory location. c2.salary = 2000 also changes what c1 sees. printData( ) is never called, so Rose or Jane is not printed. The doctors’ solution writes 25, 2000, 2000; Java prints a double with .0.<br>The revision sheet (Essay 16) also asks for all ways to override printData( ): <code>protected void printData( ) { }</code> and <code>public void printData( ) { }</code>.",
       "key": "The revision sheet prints this code with a solution (Essay 16): the same two errors, and the output 25, 2000, 2000."
      },
      {
       "type": "written",
       "q": "b- Define <b>polymorphism</b> and <b>abstraction</b> in object oriented programming, give code examples. (6 marks)",
       "ans": "<b>Polymorphism:</b> it is the ability of two different objects to respond to the same request message in their own unique way. Example: method overloading.<pre>class Vehicles {\n  double calc_acceleration(double d) {\n    return d * 100;\n  }\n  double calc_acceleration(double d,\n                           double s) {\n    return d * s * 100;\n  }\n  public static void main(String args[]) {\n    Vehicles truck = new Vehicles( );\n    Vehicles car = new Vehicles( );\n    System.out.println(\n      truck.calc_acceleration(120));\n    System.out.println(\n      car.calc_acceleration(120, 30));\n  }\n}</pre><b>Abstraction:</b> filtering out the extraneous properties of objects. We keep only the properties that the program needs.<pre>class Student {\n  String name;\n  double age;\n  int id;\n}</pre>(L2, Polymorphism and Abstraction)"
      },
      {
       "type": "written",
       "q": "c- In an online shopping system, a customer is able to create account, view items, add/remove items to cart, choose payment method, view items in cart and view order status. A salesperson is able to receive orders, verify payment, send order to warehouse, view shopping cart of a customer and view order status of a customer. Draw a use case diagram of this system. What does a use case diagram generally describe? (6 marks)",
       "ans": "<b>Actors:</b> Customer on the left, Salesperson on the right. <b>System box:</b> \"Online Shopping System\" with 9 ovals.<pre>Customer ---- ( Create account )\nCustomer ---- ( View items )\nCustomer ---- ( Add / remove items )\nCustomer ---- ( Choose payment )\n\nCustomer ---- ( View cart ) ---- Salesperson\nCustomer ---- ( View order\n                status )    ---- Salesperson\n\nSalesperson - ( Receive orders )\nSalesperson - ( Verify payment )\nSalesperson - ( Send order to\n                warehouse )</pre>\"View cart\" and \"View order status\" belong to both actors, so draw each one once and join it to both.<br><b>A use case diagram describes</b> (L8): what the system does without how, and the external actors."
      },
      {
       "type": "written",
       "q": "d- What is an event? State steps of event handling. Write java code example for each step. (5 marks)",
       "ans": "<b>Event:</b> an action done by the user which needs a response from the running application, such as a mouse click, a keyboard stroke or a screen swipe.<br><b>(1) Implement the appropriate interface:</b><pre>class Test extends Frame\n           implements ActionListener</pre><b>(2) Override ALL methods predefined in the implemented interface:</b><pre>public void actionPerformed(ActionEvent e)\n{\n  // my code\n}</pre><b>(3) Add the appropriate listener to the component:</b><pre>button1.addActionListener(this);</pre>(L7, What is an event? and How to Handle an Event in Java)"
      },
      {
       "type": "written",
       "q": "e- Transform the following communication diagram into its corresponding sequence diagram. (3 marks)<br><b>The diagram:</b> four objects: ::Event Request Window, ::Event Request, ::Calendar, ::Email Alert. Messages: 1- renderForm( ) from Event Request Window to Event Request; 2- checkDate( ) from Event Request to Calendar; 3- available( ) from Calendar to Event Request; 4- addEvent( ) from Event Request to Calendar; 5- sendMail( ) from Calendar to Email Alert.",
       "ans": "Draw the four objects in a row, give each one a dashed lifeline with a bar and an X at the end, then draw the messages from top to bottom in the order of their numbers:<pre>Window     Request    Calendar   Email\n  |           |          |         |\n  |renderForm |          |         |\n  |----------&gt;|          |         |\n  |           |checkDate |         |\n  |           |---------&gt;|         |\n  |           |available |         |\n  |           |&lt;---------|         |\n  |           | addEvent |         |\n  |           |---------&gt;|         |\n  |           |          |sendMail |\n  |           |          |--------&gt;|\n  X           X          X         X</pre>Window = ::Event Request Window, Request = ::Event Request, Calendar = ::Calendar, Email = ::Email Alert. In your drawing write the full names, put ( ) after each message, and leave the numbers out, because the order from top to bottom shows the time. (L9, Sequence Diagram; the doctors’ sheet, Essay 17, has the same drawing.)",
       "key": "The revision sheet prints this question with its sequence diagram (Essay 17)."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2022/2023 · Form A",
   "meta": "First term · 1 hour · 20 marks · CS204 (2nd level) · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from the text of the PDF \"Answers of Midterm Exam\", which holds the questions with the printed answers. The MCQ answers are underlined there, and all printed answers are quoted under \"key\"; they agree with ours. In options such as \"a and b\" we added the names of the two choices. The program was compiled and run.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "6 marks",
     "items": [
      {
       "type": "written",
       "q": "1- In Java code, create a class called Car, any Car should have a model and a color (strings), an price and horsepower (double). For any car, acceleration can be calculated by a method called calc_acc, it should return the result of dividing speed over time. Create a constructor that receives color of the car and initializes its color by the received color. (6 marks)",
       "ans": "<pre>class Car {\n  String model, color;\n  double price, horsepower;\n\n  Car( ) { }\n  Car(String s) { color = s; }\n\n  double calc_acc(double speed,\n                  double time) {\n    return speed / time;\n  }\n  public static void main(String args[]) {\n    Car c1 = new Car(\"red\");\n    System.out.println(c1.color);\n    System.out.println(\n      c1.calc_acc(100, 8));\n  }\n}</pre><b>Output:</b> red, 12.5. The main method is not asked for, it only shows that the class works.<br><b>Why Car( ) { } is written:</b> once you write a constructor with a parameter, Java no longer makes the empty one, so new Car( ) would be an error without it (course book p65).<br>(L3, Usages of Constructors)",
       "key": "Printed key: the same class without main."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "4 marks",
     "items": [
      {
       "type": "written",
       "q": "2- Define abstraction. Give examples in Java. (4 marks)",
       "ans": "<b>Abstraction:</b> filtering out the extraneous properties of objects. The class keeps only the properties that the program needs and leaves the rest.<pre>class Student {\n  String name;\n  int id, level;\n}</pre>A student also has a height and an eye colour, but a college program does not need them, so we do not write them. (L2, Abstraction)",
       "key": "Printed key: \"Filtering out the extraneous properties of objects\", with class Student { String name; int id, level; }"
      }
     ]
    },
    {
     "title": "Question 3 · Choose the correct answer",
     "marks": "6 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "A constructor can be:",
       "o": [
        "overloaded",
        "overridden",
        "overloaded and overridden (a and b)",
        "None"
       ],
       "a": 0,
       "why": "One class can have many constructors with different parameters, and that is constructor overloading (L3; printed key).",
       "ow": [
        null,
        "A constructor is not inherited and has the name of its own class, so a child class cannot override it.",
        "Only the overloading part is right. Overriding a constructor is not possible.",
        "Overloaded is a correct choice, so None is wrong."
       ],
       "key": "Printed key: a"
      },
      {
       "type": "mcq",
       "q": "An object of a class carries:",
       "o": [
        "class properties",
        "class methods",
        "class properties and class methods (a and b)",
        "None"
       ],
       "a": 2,
       "why": "An object is an instance of the class, so it carries both its attributes (properties) and its methods (L1, Classes in OOP; printed key).",
       "ow": [
        "True but not complete: the object also carries the methods, for example h1.printname( ).",
        "True but not complete: the object also carries the properties, for example h1.name.",
        null,
        "The object does carry something: the properties and the methods of its class."
       ],
       "key": "Printed key: c"
      },
      {
       "type": "mcq",
       "q": "Method overloading is an example of:",
       "o": [
        "Abstraction",
        "Polymorphism",
        "Composition",
        "Aggregation"
       ],
       "a": 1,
       "why": "The lecture gives method overloading as the example of polymorphism (L2, Polymorphism; printed key).",
       "ow": [
        "Abstraction is filtering out the extraneous properties of objects. Its examples are lines such as String name;",
        null,
        "Composition is the strong association, where an object owns another one. It has nothing to do with method names.",
        "Aggregation is the weak association between objects, as in Team and Player."
       ],
       "key": "Printed key: b"
      },
      {
       "type": "mcq",
       "q": "To create an object of class Cats, do the following:",
       "o": [
        "Cats c = Cats( );",
        "Cats c = new Cats;",
        "Cats c = new Cats ( );",
        "None"
       ],
       "a": 2,
       "why": "An object is created with the keyword new followed by the constructor and its parentheses (L1, Human h1 = new Human( ); L2, Object).",
       "ow": [
        "The keyword new is missing, so Java looks for a method with this name and does not find it: compile error.",
        "The parentheses are missing. A constructor call always needs them, so this line does not compile.",
        null,
        "One of the lines is complete and correct (new, the constructor name and the parentheses), so None is wrong."
       ],
       "key": "Printed key: c"
      },
      {
       "type": "mcq",
       "q": "The following is an example of inheritance:",
       "o": [
        "String name;",
        "double salary;",
        "int id;",
        "None of the mentioned"
       ],
       "a": 3,
       "why": "Inheritance is written with the keyword extends, as in class Child extends Parent (L4). The three lines are only declarations of attributes, which are examples of abstraction (printed key).",
       "ow": [
        "This line declares an attribute. It is the slide’s example of abstraction, not of inheritance.",
        "This line declares an attribute of type double. No parent class appears in it.",
        "This line declares an attribute of type int. Inheritance would need the word extends.",
        null
       ],
       "key": "Printed key: d"
      },
      {
       "type": "mcq",
       "q": "The relation among objects of class Cars and class Engine is:",
       "o": [
        "Composition",
        "Polymorphism",
        "Abstraction",
        "Aggregation"
       ],
       "a": 0,
       "why": "Car and Engine is the lecture’s own code for composition: the Car constructor creates its Engine, so the car owns it (L2, Composition; printed key).",
       "ow": [
        null,
        "Polymorphism is one request answered in different ways, for example overloading. It does not join a car to its engine.",
        "Abstraction is choosing the needed properties of one object. It is not a relation between objects of two classes.",
        "Aggregation is the weak form, where the part lives without the whole, as in Team and Player or Doctors and Student. The course gives the engine as an owned part."
       ],
       "key": "Printed key: a"
      }
     ]
    },
    {
     "title": "Question 4 · True or False",
     "marks": "4 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "In order to create an object, there is no need to call the constructor",
       "a": 1,
       "why": "The first purpose of a constructor is to create an object: Test t = new Test( ); calls it (L3, Usages of Constructors; printed key).",
       "ow": [
        "Every new is followed by a constructor call, so an object cannot be made without calling one. What is not needed is writing the constructor yourself.",
        null
       ],
       "key": "Printed key: False"
      },
      {
       "type": "tf",
       "q": "Any class contains only shared properties of a family of objects",
       "a": 1,
       "why": "A class holds both attributes (properties) and methods (L1, Classes in OOP; the printed key says False). The word only makes the sentence wrong.",
       "ow": [
        "The class does contain shared properties, but not only them: it also contains shared methods of the family.",
        null
       ],
       "key": "Printed key: False"
      },
      {
       "type": "tf",
       "q": "Encapsulation does not guarantee to protect data of the class",
       "a": 1,
       "why": "Protecting data is exactly the aim of encapsulation: no direct access is granted to the data, it is hidden (L2, Encapsulation; the printed midterm key and the revision sheet both say False).",
       "ow": [
        "The word not makes it wrong. With private attributes the data cannot be changed from outside the class, so it is protected.",
        null
       ],
       "key": "Printed key: False"
      },
      {
       "type": "tf",
       "q": "Inheritance is achieved in Java using extends keyword",
       "a": 0,
       "why": "You use the keyword extends to identify the class that your subclass extends (L4, What is Inheritance?; printed key).",
       "ow": [
        null,
        "class Child extends Parent is how the lecture writes it, and there is no other keyword for inheriting from a class."
       ],
       "key": "Printed key: True"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2022/2023 · Form B",
   "meta": "First term · 1 hour · 20 marks · CS204 (2nd level) · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from the text of the same PDF as Form A, with its printed answers, quoted under \"key\"; they agree with ours. The program was compiled and run. In options such as \"a and b\" we added the names of the two choices.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "4 marks",
     "items": [
      {
       "type": "written",
       "q": "1- Define encapsulation in OOP? Give examples in Java. (4 marks)",
       "ans": "<b>Encapsulation:</b> no direct access is granted to the data; instead, it is hidden. If you want to gain access to the data, you have to interact with the object responsible for the data.<br><b>Example 1, through the object</b> (as in the printed key):<pre>class Team {\n  String player;\n  public static void main(String args[]) {\n    Team t1 = new Team( );\n    t1.player = \"MSalah\";\n    System.out.println(t1.player);\n  }\n}</pre><b>Example 2, with access modifiers:</b><pre>class Account {\n  private double balance;\n  protected String owner;\n  public double getBalance( ) {\n    return balance;\n  }\n}</pre>(L2, Encapsulation)",
       "key": "Printed key: the lecture definition, with class Team and t1.player = \"MSalah\";"
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "6 marks",
     "items": [
      {
       "type": "written",
       "q": "2- In Java code, create a class called Student, any student should have a name and an address (strings), an id and level (integers). For any student, GPA can be calculated by a method called calc_GPA, it should return the result of dividing total marks over number of subjects. Create a constructor that receives student’s level and initializes his/her level by the received level. (6 marks)",
       "ans": "<pre>class Student {\n  String name, address;\n  int id, level;\n\n  Student( ) { }\n  Student(int L) { level = L; }\n\n  double calc_GPA(double marks,\n                  double num_subjects) {\n    return marks / num_subjects;\n  }\n  public static void main(String args[]) {\n    Student s1 = new Student(1);\n    System.out.println(s1.level);\n    System.out.println(\n      s1.calc_GPA(17, 5));\n  }\n}</pre><b>Output:</b> 1, 3.4. The main method is not asked for, it only shows that the class works. Double parameters keep the fraction; with int, 17 / 5 would give 3. (L3, Usages of Constructors)",
       "key": "Printed key: the same class without main."
      }
     ]
    },
    {
     "title": "Question 3 · Choose the correct answer",
     "marks": "6 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "The keyword extends is used to achieve the following:",
       "o": [
        "Encapsulation",
        "Inheritance",
        "Polymorphism",
        "Abstraction"
       ],
       "a": 1,
       "why": "You use the keyword extends to identify the class that your subclass extends (L4, What is Inheritance?; printed key).",
       "ow": [
        "Encapsulation uses access modifiers such as private and protected, not the word extends.",
        null,
        "The lecture’s example of polymorphism is method overloading, which is written without any keyword.",
        "Abstraction is shown by the attributes we choose, for example String name; and has no word extends."
       ],
       "key": "Printed key: b"
      },
      {
       "type": "mcq",
       "q": "To create an object of type Bird, do the following:",
       "o": [
        "Bird b = Bird( );",
        "Bird b = new Bird ( );",
        "Bird b = new Bird;",
        "None"
       ],
       "a": 1,
       "why": "An object is created with the keyword new followed by the constructor and its parentheses (L1, Human h1 = new Human( ); L2, Object).",
       "ow": [
        "The keyword new is missing, so Java looks for a method with this name and does not find it: compile error.",
        null,
        "The parentheses are missing. A constructor call always needs them, so this line does not compile.",
        "One of the lines is complete and correct (new, the constructor name and the parentheses), so None is wrong."
       ],
       "key": "Printed key: b"
      },
      {
       "type": "mcq",
       "q": "An object of a class carries:",
       "o": [
        "class properties",
        "class methods",
        "class properties and class methods (a and b)",
        "None"
       ],
       "a": 2,
       "why": "An object is an instance of the class, so it carries both its attributes (properties) and its methods (L1, Classes in OOP; printed key).",
       "ow": [
        "True but not complete: the object also carries the methods, for example h1.printname( ).",
        "True but not complete: the object also carries the properties, for example h1.name.",
        null,
        "The object does carry something: the properties and the methods of its class."
       ],
       "key": "Printed key: c"
      },
      {
       "type": "mcq",
       "q": "Method overloading is an example of:",
       "o": [
        "Abstraction",
        "Polymorphism",
        "Composition",
        "Aggregation"
       ],
       "a": 1,
       "why": "The lecture gives method overloading as the example of polymorphism (L2, Polymorphism; printed key).",
       "ow": [
        "Abstraction is filtering out the extraneous properties of objects. Its examples are lines such as String name;",
        null,
        "Composition is the strong association, where an object owns another one. It has nothing to do with method names.",
        "Aggregation is the weak association between objects, as in Team and Player."
       ],
       "key": "Printed key: b"
      },
      {
       "type": "mcq",
       "q": "All of the following are examples of abstraction except:",
       "o": [
        "String name;",
        "double salary;",
        "int id;",
        "student1.GPA=3;"
       ],
       "a": 3,
       "why": "Abstraction is choosing the needed attributes, so declarations like String name; are its examples (L2, Abstraction). student1.GPA=3; gives a value to an attribute through an object (printed key).",
       "ow": [
        "String name; is the lecture’s own example of abstraction, written on the slide.",
        "double salary; declares a needed property of the class, exactly like double age; on the slide.",
        "int id; also declares a property that the class needs, so it is abstraction.",
        null
       ],
       "key": "Printed key: d"
      },
      {
       "type": "mcq",
       "q": "The relation among objects of class Doctors and class Student is:",
       "o": [
        "Abstraction",
        "Polymorphism",
        "Composition",
        "Aggregation"
       ],
       "a": 3,
       "why": "A doctor and a student can each exist without the other, so the relation is the weak one, aggregation (L2, Aggregation; printed key).",
       "ow": [
        "Abstraction is choosing the needed properties of one object. It is not a relation between two classes.",
        "Polymorphism is one request answered in different ways. It does not join doctors to students.",
        "Composition means one owns the other and the part cannot exist alone. A student is not a part of a doctor.",
        null
       ],
       "key": "Printed key: d"
      }
     ]
    },
    {
     "title": "Question 4 · True or False",
     "marks": "4 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "Inheritance allows the child class to inherit all methods and properties of the parent class",
       "a": 1,
       "why": "Private attributes and methods of the parent are not inherited, so the word all is wrong (L5, private: accessible only within the class; course book p75: all the properties except the private ones; printed key).",
       "ow": [
        "The child inherits the public, protected and (in the same package) default members, but never the private ones, so all makes it False.",
        null
       ],
       "key": "Printed key: False"
      },
      {
       "type": "tf",
       "q": "Any class contains shared attributes and methods of a family of objects",
       "a": 0,
       "why": "A class stands for a family of objects that have a property or more in common, and it holds attributes and methods (L1, Classes in OOP; L2, Class; printed key).",
       "ow": [
        null,
        "The False versions of this sentence say only attributes or only methods. Here both are named, so it is complete."
       ],
       "key": "Printed key: True"
      },
      {
       "type": "tf",
       "q": "In order to create an object, you must call the constructor",
       "a": 0,
       "why": "An object is created by new followed by the constructor: Test t = new Test( ); (L3, Usages of Constructors; printed key).",
       "ow": [
        null,
        "You may not have written the constructor yourself, but it is always called when the object is created."
       ],
       "key": "Printed key: True"
      },
      {
       "type": "tf",
       "q": "Encapsulation does not guarantee to protect data of the class",
       "a": 1,
       "why": "Protecting data is exactly the aim of encapsulation: no direct access is granted to the data, it is hidden (L2, Encapsulation; the printed midterm key and the revision sheet both say False).",
       "ow": [
        "The word not makes it wrong. With private attributes the data cannot be changed from outside the class, so it is protected.",
        null
       ],
       "key": "Printed key: False"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2022/2023 · Form C",
   "meta": "First term · 1 hour · 20 marks · CS204 (2nd level) · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from the text of the PDF (the file is named REDO). It has the questions only, with no printed answers, so all answers are ours, from the lectures and the doctors’ revision sheet. Every program was compiled and run. In options such as \"a and b\" we added the names of the two choices.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "6 marks",
     "items": [
      {
       "type": "written",
       "q": "Question 1: In Java code, create a class called Employee, an Employee should have a name and a department (strings), salary and overtime (double). For any employee, overtime can be calculated by a method called calc_over, it should return the result of multiplying number of overtime hours by salary per hour. Create another class which is a child of Employee called Manager, a manager should have a constructor that receives his department as a parameter and initializes the department attribute by the received parameter. (6 marks)",
       "ans": "<pre>class Employee {\n  String name, department;\n  double salary, overtime;\n\n  double calc_over(double hours,\n                   double salary_hour) {\n    return hours * salary_hour;\n  }\n}\n\nclass Manager extends Employee {\n  Manager(String d) { department = d; }\n\n  public static void main(String args[]) {\n    Manager m1 = new Manager(\"Sales\");\n    m1.overtime = m1.calc_over(10, 50);\n    System.out.println(m1.department);\n    System.out.println(m1.overtime);\n  }\n}</pre><b>Output:</b> Sales, 500.0. The main method is not asked for, it only shows that the classes work.<br><b>Notice:</b> department and calc_over are written once in Employee, and Manager uses them by inheritance. (L4, Inheritance; L3, Constructors)"
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "4 marks",
     "items": [
      {
       "type": "written",
       "q": "Question 2: Define aggregation. Give examples in Java. (4 marks)",
       "ans": "<b>Aggregation:</b> it is a weak association. An association is said to be aggregation if both objects can exist independently. For example a Team object and a Player object: the team contains multiple players, but a player can exist without a team. It is a \"has-a\" relation.<pre>class Player {\n  String name;\n}\nclass Team {\n  // players can be 0 or more\n  private List&lt;Player&gt; players;\n  public Team( ) {\n    players = new ArrayList&lt;Player&gt;( );\n  }\n  void add(Player p) { players.add(p); }\n\n  public static void main(String args[]) {\n    Player p1 = new Player( );\n    p1.name = \"MSalah\";\n    Team t1 = new Team( );\n    t1.add(p1);\n    t1 = null;    // the team is gone\n    System.out.println(p1.name);\n  }\n}</pre>(At the top of the file write <code>import java.util.*;</code>.) The program still prints MSalah after the team is gone, so the player does not depend on the team. The opposite is composition, as in Human and heart. (L2, Aggregation)"
      }
     ]
    },
    {
     "title": "Question 3 · Choose the correct answer",
     "marks": "6 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "All of the following can be access modifiers to a main method except",
       "o": [
        "static",
        "final",
        "public",
        "void"
       ],
       "a": 3,
       "why": "void is a return type, not a modifier. main is written public static void main, and it may also be final: we compiled public static final void main and it ran (L6, static and final Access Modifiers).",
       "ow": [
        "static is one of the words the course calls access modifiers, and main must have it.",
        "final is allowed for methods: it only stops overriding (L6). main still runs with it.",
        "public is an access modifier and main must have it, so that Java can call it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which feature of OOP indicates code data protection?",
       "o": [
        "Encapsulation",
        "Inheritance",
        "Polymorphism",
        "Abstraction"
       ],
       "a": 0,
       "why": "Encapsulation grants no direct access to the data, it is hidden (L2, Encapsulation; the revision sheet MCQ 7: data protection is the target of encapsulation).",
       "ow": [
        null,
        "Inheritance is about code reusability: a child class uses the members of its parent.",
        "Polymorphism lets objects answer the same request in different ways. It protects nothing.",
        "Abstraction filters out the extraneous properties. It decides what to write in the class, not who may access it."
       ]
      },
      {
       "type": "mcq",
       "q": "Two methods with the same name and different parameters defined in the same class, this is:",
       "o": [
        "abstraction",
        "method overloading",
        "method overriding",
        "none of the mentioned"
       ],
       "a": 1,
       "why": "This is the definition of method overloading: same name, different parameters, same class (L3, What is Method Overloading?; sheet MCQ 14).",
       "ow": [
        "Abstraction is filtering out the extraneous properties of objects. It has nothing to do with two methods.",
        null,
        "Overriding needs a parent and a child class and the same parameters.",
        "Method overloading is a correct choice, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Constructors are used to do the following",
       "o": [
        "create object",
        "initialize attributes",
        "create object and initialize attributes (a and b)",
        "none of the mentioned"
       ],
       "a": 2,
       "why": "The lecture gives two purposes: create an object, and initialize attributes of objects (L3, Usages of Constructors; sheet MCQ 15).",
       "ow": [
        "True but not complete: the constructor also gives the attributes their first values.",
        "True but not complete: the constructor is also what creates the object with new.",
        null,
        "Both purposes are on the slide, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "final int x;",
       "o": [
        "a compilation error",
        "compiles correctly",
        "initializes x to zero",
        "none of the mentioned"
       ],
       "a": 0,
       "why": "final attributes must be initialized. The slide shows final int x=100; (Correct) and final int x; (error) (L6, final Access Modifier).",
       "ow": [
        null,
        "The compiler stops with \"variable x not initialized\", so the line does not pass.",
        "Normal int attributes start at 0, but a final attribute gets no default: you must give it a value yourself.",
        "There is a correct choice: the lecture itself writes final int x; (error)."
       ]
      },
      {
       "type": "mcq",
       "q": "The method int mine( ) can be overridden by the following:",
       "o": [
        "int mine( )",
        "protected int mine( )",
        "public int mine( )",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "int mine( ) has default access. Default can be overridden by default, protected and public (L6, Overriding with respect to Access Modifiers), so all three forms are accepted. The compiler confirms it.",
       "ow": [
        "This is correct (default by default), but it is not the only one: protected and public also work.",
        "This is correct (default to protected is wider), but the default and public forms work too.",
        "This is correct (public is the widest), but the default and protected forms work too.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 4 · True or False",
     "marks": "4 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "Strong association is a dependency relationship among objects of different classes",
       "a": 0,
       "why": "Strong association is composition: the part cannot exist without its owner, so it depends on it (L2, Composition; sheet TF 1 marks True).",
       "ow": [
        null,
        "Weak association (aggregation) is the independent one. The strong one is built on dependency, so False does not fit."
       ]
      },
      {
       "type": "tf",
       "q": "Protected attributes and methods must exist within a protected class",
       "a": 1,
       "why": "A class cannot be protected at all (L5, The protected Access Modifier; sheet TF 16). In the lecture example the protected method display( ) is inside a public class A.",
       "ow": [
        "If the class had to be protected, no protected member could ever exist, because the compiler refuses a protected class.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Constructors can be overridden",
       "a": 1,
       "why": "A constructor has the name of its own class and is not inherited, so a child class cannot override it (L3; sheet Essay 1: constructor is not inherited).",
       "ow": [
        "The word that fits constructors is overloaded: several constructors with different parameters in one class.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Any class contains only shared methods of a family of objects",
       "a": 1,
       "why": "A class holds both attributes (properties) and methods (L1, Classes in OOP; the printed key says False). The word only makes the sentence wrong.",
       "ow": [
        "The class does contain shared methods, but not only them: it also contains shared attributes of the family.",
        null
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2021/2022",
   "meta": "First term · 2 hours · 50 marks · CS204 (2nd level) · Dr. Lamiaa Hassaan, Dr. Ahmed Ibrahim",
   "note": "Transcribed from a scan whose file also holds a solution made by a student (tables, code and coloured marks). It is not an official key and was used only as a hint; it agrees with our answers. The code was compiled with javac. MCQ 14 prints \"header and footer\" twice, as choices a and d. In options such as \"b and c\" we added the names of the two choices.",
   "sections": [
    {
     "title": "Question One",
     "marks": "30 marks, 6 each",
     "items": [
      {
       "type": "written",
       "q": "a- Consider the following code, find, justify and correct errors:<br><b>First file:</b><pre>package Pack;\nfinal class Employee\n{\n  String name;\n  public double age;\n  protected void print_name( )\n  {\n    System.out.println(name);\n  }\n}</pre><b>Second file:</b><pre>package Pack;\nclass Manager extends Employee\n{\n  public double salary;\n  @override\n  private void print_name( )\n  {\n    System.out.println(name);\n  }\n}</pre>",
       "ans": "<b>Errors:</b><br>(1) <code>final class Employee</code><br>Reason: Manager extends Employee, and a final class can NOT be inherited.<br>Correction: <code>class Employee</code> or <code>public class Employee</code>.<br>(2) <code>private void print_name( )</code> in Manager<br>Reason: the method in the parent is protected. protected can be overridden only by protected or public, never by the narrower private.<br>Correction: <code>protected void print_name( )</code> or <code>public void print_name( )</code>.<br>(3) <code>@override</code> (spelling)<br>Reason: Java is case sensitive and the annotation is written with a capital O. javac: \"cannot find symbol\". It may be only a printing slip, so write it last.<br>Correction: <code>@Override</code><br><br><b>After correction</b> (compiled without errors):<pre>class Employee\n{\n  String name;\n  public double age;\n  protected void print_name( )\n  { System.out.println(name); }\n}\nclass Manager extends Employee\n{\n  public double salary;\n  @Override\n  protected void print_name( )\n  { System.out.println(name); }\n}</pre>There is no main method, so there is no output. (L6, Overriding with respect to Access Modifiers and final)"
      },
      {
       "type": "written",
       "q": "b- In Java code, create a class named Shapes. A Shape object should include a width (type float), height (type float), radius (type float), area (type double), and name (type String). You should provide a protected method named getRectArea that calculates the area of a rectangle (i.e., multiplies width by height), then returns the result as a double value. Create a child class named 3DShape that has volume as a private attribute of type double. Draw the class diagram of your code.",
       "ans": "<b>Note:</b> a Java name cannot start with a digit, so <code>class 3DShape</code> does not compile. We write <code>Shape3D</code> in the code and mention the reason.<pre>class Shapes {\n  float width, height, radius;\n  double area;\n  String name;\n\n  protected double getRectArea(float width,\n                               float height) {\n    return width * height;\n  }\n}\n\nclass Shape3D extends Shapes {\n  private double volume;\n}</pre><b>Class diagram:</b><pre>+-----------------------------+\n|           Shapes            |\n+-----------------------------+\n|   width : float             |\n|   height : float            |\n|   radius : float            |\n|   area : double             |\n|   name : String             |\n+-----------------------------+\n| # double getRectArea        |\n|       (float, float)        |\n+-----------------------------+\n              |\n              | inheritance\n             /_\\\n+-----------------------------+\n|     3DShape (Shape3D)       |\n+-----------------------------+\n| - volume : double           |\n+-----------------------------+\n|                             |\n+-----------------------------+</pre>The signs: # protected, - private, and no sign for default. The triangle is at the child, as the lecture draws it (standard UML puts it at the parent ‡). We checked the method with 4 and 5: it returns 20.0. (L9, Symbols of Class Diagram)"
      },
      {
       "type": "written",
       "q": "c- In a library system, a client is able to fill data form, borrow books, use the internet service and photocopy books. A librarian is required to arrange books by field, follow up borrowed books, prepare a report of damaged books and photocopy books for clients. Draw the use case diagram describing this system.",
       "ans": "<b>Actors:</b> Client on the left, Librarian on the right. <b>System box:</b> \"Library System\" with 7 ovals.<pre>Client ---- ( Fill data form )\nClient ---- ( Borrow books )\nClient ---- ( Use the internet\n              service )\n\nClient ---- ( Photocopy books ) ---- Librarian\n\nLibrarian - ( Arrange books by field )\nLibrarian - ( Follow up borrowed books )\nLibrarian - ( Prepare a report of\n              damaged books )</pre>\"Photocopy books\" is shared, so it is drawn once and joined to both actors. (L8, Use Case Diagram)"
      },
      {
       "type": "written",
       "q": "d- Define <b>an object</b> and <b>encapsulation</b> in object oriented programming, give code examples.",
       "ans": "<b>Object:</b> it is an instance of a class.<pre>Vehicle v = new Vehicle( );</pre><b>Encapsulation:</b> no direct access is granted to the data; instead, it is hidden. If you want to gain access to the data, you have to interact with the object responsible for the data. Access modifiers are also used to grant certain privileges on attributes and methods.<pre>class Vehicle {\n  int serial;\n  private int x;\n  protected double y;\n  public void setX(int n) { x = n; }\n  public int getX( ) { return x; }\n}\nclass Test {\n  public static void main(String args[]) {\n    Vehicle v = new Vehicle( );\n    v.serial = 3273;   // through the object\n    v.setX(5);         // x is private\n    System.out.println(v.serial);\n    System.out.println(v.getX( ));\n  }\n}</pre>(L2, Object and Encapsulation; set and get methods are in the course book, p99.)"
      },
      {
       "type": "written",
       "q": "e- Transform the following sequence diagram into its corresponding communication diagram:<br><b>The diagram:</b> three objects from left to right: ::Customer, ::Waiter, ::Chef. Messages from top to bottom: order( ) from Customer to Waiter; order( ) from Waiter to Chef; serveDrinks( ) from Waiter to Customer; pickUp( ) from Chef to Waiter; serveFood( ) from Waiter to Customer; pay( ) from Customer to Waiter.",
       "ans": "Number the messages from top to bottom, draw each object once, and write the messages on the links:<pre>[::Customer]\n   |  1: order( )        -&gt; Waiter\n   |  3: serveDrinks( )  &lt;- Waiter\n   |  5: serveFood( )    &lt;- Waiter\n   |  6: pay( )          -&gt; Waiter\n[::Waiter]\n   |  2: order( )        -&gt; Chef\n   |  4: pickUp( )       &lt;- Chef\n[::Chef]</pre>Customer and Chef are not linked. The order to the Chef is drawn higher than serveDrinks( ), so it is message 2. (L9, Communication Diagram)"
      }
     ]
    },
    {
     "title": "Question Two I · Choose the correct answer",
     "marks": "15 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "The relation among objects of class Cars and class Engine is:",
       "o": [
        "Abstraction",
        "Polymorphism",
        "Composition",
        "Aggregation"
       ],
       "a": 2,
       "why": "Car and Engine is the lecture’s own code for composition: the Car constructor creates its Engine, so the car owns it (L2, Composition; the doctors’ revision sheet MCQ 6 marks the same).",
       "ow": [
        "Abstraction is choosing the needed properties of one object. It is not a relation between objects of two classes.",
        "Polymorphism is one request answered in different ways, for example overloading. It does not join a car to its engine.",
        null,
        "Aggregation is the weak form, where the part lives without the whole, as in Team and Player or Doctors and Student. The course gives the engine as an owned part."
       ]
      },
      {
       "type": "mcq",
       "q": "To create an object of type Bird, do the following:",
       "o": [
        "Bird b = Bird( );",
        "Bird b = new Bird ( );",
        "Bird b = new Bird;",
        "None"
       ],
       "a": 1,
       "why": "An object is created with the keyword new followed by the constructor and its parentheses (L1, Human h1 = new Human( ); L2, Object).",
       "ow": [
        "The keyword new is missing, so Java looks for a method with this name and does not find it: compile error.",
        null,
        "The parentheses are missing. A constructor call always needs them, so this line does not compile.",
        "One of the lines is complete and correct (new, the constructor name and the parentheses), so None is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "A method is named with the same name of the class and with a void return type, this is a….",
       "o": [
        "regular method",
        "constructor",
        "class",
        "None of these"
       ],
       "a": 0,
       "why": "A constructor cannot have a return type. If a return type is used, even void, it becomes an ordinary method (L3, Usages of Constructors; the doctors’ revision sheet MCQ 13 marks regular method).",
       "ow": [
        null,
        "A constructor has the class name and no return type at all. The word void removes that role.",
        "A class is declared with the keyword class. This is a method inside it.",
        "The first choice is right: Java accepts it as a regular method, so there is a correct answer here."
       ]
      },
      {
       "type": "mcq",
       "q": "The following keyword is used to apply inheritance",
       "o": [
        "static",
        "final",
        "abstract",
        "extends"
       ],
       "a": 3,
       "why": "You use the keyword extends to identify the class that your subclass extends (L4, What is Inheritance?; sheet MCQ 21).",
       "ow": [
        "static gives a shared memory location to all objects and lets us call main without an object.",
        "final does the opposite: a final class can not be inherited.",
        "abstract marks a class that cannot be instantiated or a method without a body. The inheriting itself is written with extends.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which feature of OOP indicates code reusability?",
       "o": [
        "Encapsulation",
        "Inheritance",
        "Polymorphism",
        "Abstraction"
       ],
       "a": 1,
       "why": "The first benefit of inheritance is frequent use of code written once, i.e. code reusability (L4, Benefits of Inheritance; sheet MCQ 1).",
       "ow": [
        "Encapsulation is about hiding and protecting data, not about using the same code again.",
        null,
        "Polymorphism lets objects answer the same request in different ways. Reusability is listed under inheritance.",
        "Abstraction is filtering out the extraneous properties of objects, so nothing is reused by it."
       ]
      },
      {
       "type": "mcq",
       "q": "Two methods with the same name and different parameters defined in parent and child classes, this is…….",
       "o": [
        "abstraction",
        "method overloading",
        "method overriding",
        "none of the mentioned"
       ],
       "a": 3,
       "why": "By the course definitions it is neither: overloading must be within the same class, and overriding needs the same parameters (L4, Overloading vs. Overriding). So none of the mentioned. In real Java the child does get an overloaded version, because it inherits the parent method ‡, so ask the doctors if you want to argue for overloading.",
       "ow": [
        "Abstraction is filtering out the extraneous properties of objects. It has nothing to do with two methods.",
        "The parameters fit overloading, but the lecture says the methods are defined within the same class. Here they are in two classes. (Java itself calls this an overload in the child ‡.)",
        "The two classes fit overriding, but the parameters must be the same. The 2023/24 midterm key also marks the sentence with different parameters False.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "………………… is a method to call the constructor of the parent class",
       "o": [
        "extends( )",
        "implements( )",
        "main ( )",
        "super ( )"
       ],
       "a": 3,
       "why": "super( ) calls the constructor of the parent class and is written as the first line of the child constructor (L4; course book, super keyword and Rectangle example: super(a, b);).",
       "ow": [
        "extends is a keyword written after the class name. It is not a method and has no parentheses.",
        "implements is a keyword used with interfaces. It is not a method either.",
        "main is where the program starts. It does not call the parent constructor by itself.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "All of the following can be access modifiers to a class except",
       "o": [
        "static",
        "final",
        "public",
        "default (no keyword)"
       ],
       "a": 0,
       "why": "static is given to methods and attributes only (L6, static Access Modifier; sheet MCQ 24). javac says \"modifier static not allowed here\" for a normal class.",
       "ow": [
        null,
        "A class can be final. Then it can not be inherited.",
        "public class Test{ } is the first example of the public modifier.",
        "default means no keyword, and most classes in the lectures are written so."
       ]
      },
      {
       "type": "mcq",
       "q": "main method is static because",
       "o": [
        "each object needs its own main",
        "no object is required to execute main",
        "it returns an object",
        "main method is not static"
       ],
       "a": 1,
       "why": "main can be called without the creation of an object, or before the creation of an object of the class (L6, static Access Modifier).",
       "ow": [
        "static means the opposite: one shared copy for the class, not a copy for each object.",
        null,
        "main returns nothing: its return type is void.",
        "main is written public static void main, so it is static."
       ]
      },
      {
       "type": "mcq",
       "q": "final int x;",
       "o": [
        "causes a compilation error",
        "compiles correctly",
        "initializes x to zero",
        "none of the mentioned"
       ],
       "a": 0,
       "why": "final attributes must be initialized. The slide shows final int x=100; (Correct) and final int x; (error) (L6, final Access Modifier).",
       "ow": [
        null,
        "The compiler stops with \"variable x not initialized\", so the line does not pass.",
        "Normal int attributes start at 0, but a final attribute gets no default: you must give it a value yourself.",
        "There is a correct choice: the lecture itself writes final int x; (error)."
       ]
      },
      {
       "type": "mcq",
       "q": "Encapsulation makes sure that……..",
       "o": [
        "inheritance is achieved",
        "overloading is applied",
        "data is protected",
        "overriding is applied"
       ],
       "a": 2,
       "why": "No direct access is granted to the data, it is hidden (L2, Encapsulation; sheet MCQ 31: data is protected).",
       "ow": [
        "Inheritance is achieved with the keyword extends. It does not come from hiding data.",
        "Overloading is an example of polymorphism, a different characteristic.",
        null,
        "Overriding is redefining a parent method in a child class. It needs inheritance, not encapsulation."
       ]
      },
      {
       "type": "mcq",
       "q": "Use case diagram defines the following",
       "o": [
        "what the system does in details",
        "external actors",
        "what the system does without details",
        "external actors and what the system does without details (b and c)"
       ],
       "a": 3,
       "why": "The use case diagram defines what to do without how, and the external actors (L8, Use Case Diagram; sheet MCQ 38).",
       "ow": [
        "Details are what it leaves out. The steps are written in the use case scenario.",
        "True but not complete: it also shows what the system does.",
        "True but not complete: it also shows the external actors.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "An interface in java",
       "o": [
        "extended for single inheritance",
        "implemented for single inheritance",
        "implemented for multi inheritance",
        "none of the mentioned"
       ],
       "a": 2,
       "why": "Multiple inheritance in the lecture is: class Class1 extends only_one_class implements interface1, interface2 (L7, Types of Inheritance).",
       "ow": [
        "Single inheritance is extending one class. A class does not extend an interface.",
        "The word implemented is right, but the lecture puts interfaces under multiple inheritance, not single.",
        null,
        "Implemented for multi inheritance is a correct choice, so none of the mentioned is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Use case scenario is a diagram is represented by a rectangle divided into the following areas",
       "o": [
        "header and footer",
        "steps and footer",
        "header, steps and footer",
        "header and footer (printed twice on the paper)"
       ],
       "a": 2,
       "why": "The three main areas are a header area, the steps performed and a footer area (L8, Use case scenario).",
       "ow": [
        "The steps performed are missing, and they are the main part of the scenario.",
        "The header is missing. It has the name of the case, the area, the actor and the triggering event.",
        null,
        "The paper prints this choice twice. It is wrong for the same reason: the steps are missing."
       ]
      },
      {
       "type": "mcq",
       "q": "An action done by a user such as mouse click or button press",
       "o": [
        "interface",
        "class",
        "event",
        "object"
       ],
       "a": 2,
       "why": "An event is an action done by the user which needs a response from the running application (L7, What is an event?).",
       "ow": [
        "An interface is a blueprint with methods that have no body. It is what we implement to handle the event, not the click itself.",
        "A class stands for a family of objects with common properties. A mouse click is something that happens, not a class.",
        null,
        "An object is an instance of a class. The button is an object, but pressing it is the event."
       ]
      }
     ]
    },
    {
     "title": "Question Two II · True or False",
     "marks": "5 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "public classes cannot be inherited",
       "a": 1,
       "why": "A public class can be extended from any package. The class that cannot be inherited is the final class (L5, public; L6, final).",
       "ow": [
        "In the lecture example A is a public class in p1 and class B in p2 extends it, so public classes are inherited all the time.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Two methods with same name and parameters defined in the same class is method overiding",
       "a": 1,
       "why": "Overriding is between a class and its parent class (L4). Two methods with the same name and the same parameters in one class are a compile error.",
       "ow": [
        "The same name and parameters fit overriding, but the place is wrong: it must be a parent and a child, not the same class.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Access modifiers can be represented in class diagrams using some signs such as + and #",
       "a": 0,
       "why": "In the class diagram + is public, - is private, # is protected and the default has no sign (L9, Symbols of Class Diagram).",
       "ow": [
        null,
        "The signs are listed on the slide itself, so the sentence cannot be false. Only the default (friendly) modifier has no sign."
       ]
      },
      {
       "type": "tf",
       "q": "Constructors can be private",
       "a": 1,
       "why": "The course answer is False: the doctors’ revision sheet marks False, and its error table says \"Constructors cannot be private\". In real Java a private constructor does compile, it only stops other classes from calling it ‡, so answer by the course.",
       "ow": [
        "In the course a private constructor is an error to be corrected to public, because the other class cannot create the object or call it as the parent constructor.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The order of UML diagrams is not important",
       "a": 1,
       "why": "UML goes from the preliminary design to the coding, and the book gives numbered steps: the use case model first, then activity and sequence diagrams, then class diagrams (L8; book p129).",
       "ow": [
        "Each diagram is built from the one before it, so changing the order would leave the later ones without their input.",
        null
       ]
      }
     ]
    }
   ]
  }
 ]
};
