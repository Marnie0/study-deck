// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.oop = {
 "1": [
  {
   "q": "How many objects does this code create?<pre>Cat a;\nCat b = new Cat( );\nCat c = new Cat( );\nb.name = \"Lulu\";</pre>",
   "o": [
    [
     "1",
     "There are two new statements, and each one creates its own object."
    ],
    [
     "2",
     "Correct. Only new creates objects, and it is used twice. Cat a; only declares a variable."
    ],
    [
     "3",
     "Cat a; is a declaration without new, so it does not create a third object."
    ],
    [
     "4",
     "Lines are not objects: the first line only declares and the last line only writes an attribute."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is printed?<pre>public class Test {\n  public static void main(String args[ ]) {\n    for (int x = 0; x &lt; 3; x++) {\n      int y = 2;\n      y = y * 3;\n      System.out.print(y + \" \");\n    }\n  }\n}</pre>",
   "o": [
    [
     "2 6 18",
     "That would need y to keep its value between iterations, but y is created again inside the block each time."
    ],
    [
     "6 18 54",
     "y does not continue from 6: the line int y = 2 runs again in every iteration."
    ],
    [
     "0 6 12",
     "y does not depend on x at all; x only counts the three iterations."
    ],
    [
     "6 6 6",
     "Correct. y is a local variable of the block: each time it starts at 2 and becomes 6."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the right order inside a Java source file?",
   "o": [
    [
     "package, import, class",
     "Correct. The package statement is first, and imports are between it and the class declaration."
    ],
    [
     "import, package, class",
     "If there is a package statement it must be the first statement in the file, before any import."
    ],
    [
     "class, package, import",
     "The class declaration comes last; both statements are written above it."
    ],
    [
     "package, class, import",
     "Import statements must be written before the class declaration, not after it."
    ]
   ],
   "a": 0
  },
  {
   "q": "A file contains <code>public class Student</code>. What must the file name be?",
   "o": [
    [
     "student.java",
     "Java is case sensitive, so student with a small s does not match the class name Student."
    ],
    [
     "Student.class",
     "The .class file is the byte code that javac produces, not the source file that you write."
    ],
    [
     "Student.java",
     "Correct. The source file has exactly the name of its public class, with .java at the end."
    ],
    [
     "Main.java",
     "The file is named after its public class, and here that class is Student, even if it contains main."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is wrong in this program?<pre>class Pen {\n  String color;\n  public static void main(String args[ ]) {\n    color = \"blue\";\n    System.out.println(color);\n  }\n}</pre>",
   "o": [
    [
     "String must be written string",
     "String is a class and its name starts with a capital S, so the declaration is right."
    ],
    [
     "color has no default value",
     "color is an instance variable, so it does have a default value, null. The problem is how it is reached."
    ],
    [
     "The file has no public class",
     "A source file can have only non public classes; this is allowed."
    ],
    [
     "color is used in static main without an object",
     "Correct. main is static, so write Pen p = new Pen( ); and then p.color = \"blue\";."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is printed?<pre>public class Test {\n  public static void main(String args[ ]) {\n    int x = 25;\n    do {\n      System.out.print(x + \" \");\n      x++;\n    } while (x &lt; 20);\n  }\n}</pre>",
   "o": [
    [
     "Nothing",
     "That is the result of a while loop. do...while tests the condition at the end, after running the body once."
    ],
    [
     "25",
     "Correct. The body runs once and prints 25; then x is 26 and 26 &lt; 20 is false, so the loop stops."
    ],
    [
     "25 26",
     "After the first iteration the condition is checked with x = 26. It is false, so there is no second iteration."
    ],
    [
     "It repeats forever",
     "The condition x &lt; 20 is false from the first check, so the loop ends immediately after one pass."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is printed?<pre>public class Test {\n  public static void main(String args[ ]) {\n    int[ ] n = {4, 7, 10, 3, 8};\n    int sum = 0;\n    for (int x : n) {\n      if (x == 7) { continue; }\n      if (x == 3) { break; }\n      sum = sum + x;\n    }\n    System.out.println(sum);\n  }\n}</pre>",
   "o": [
    [
     "14",
     "Correct. 4 is added, 7 is skipped by continue, 10 is added, and 3 stops the loop: 4 + 10 = 14."
    ],
    [
     "22",
     "This also adds the 8, but break ends the whole loop at 3, so 8 is never reached."
    ],
    [
     "21",
     "This adds the 7, but continue jumps to the next element before the sum line."
    ],
    [
     "4",
     "continue does not stop the loop: it only skips the 7, and the 10 is still added."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is printed?<pre>public class Test {\n  public static void main(String args[ ]) {\n    String s = \"programming\";\n    System.out.println(s.substring(3, 7));\n  }\n}</pre>",
   "o": [
    [
     "gramm",
     "substring(3, 7) ends at index 6, because the end index 7 itself is not included. That gives 4 letters, not 5."
    ],
    [
     "ogra",
     "This starts from index 2. Counting begins at 0: p 0, r 1, o 2, g 3."
    ],
    [
     "gram",
     "Correct. Index 3 is g, and the letters at 3, 4, 5, 6 are g, r, a, m."
    ],
    [
     "ram",
     "This starts from index 4 and has three letters; substring(3, 7) returns 7 - 3 = 4 letters."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is printed?<pre>public class Test {\n  public static void main(String args[ ]) {\n    char g = 'B';\n    switch (g) {\n      case 'A': System.out.print(\"1 \");\n      case 'B': System.out.print(\"2 \");\n      case 'C': System.out.print(\"3 \");\n                break;\n      default:  System.out.print(\"4 \");\n    }\n  }\n}</pre>",
   "o": [
    [
     "2",
     "case 'B' has no break after it, so the control falls through to case 'C' and prints again."
    ],
    [
     "1 2 3",
     "The switch jumps directly to the matching case 'B'; case 'A' above it is not executed."
    ],
    [
     "2 3 4",
     "The break after printing 3 ends the switch, so the default part does not run."
    ],
    [
     "2 3",
     "Correct. It starts at case 'B', falls through to case 'C', and the break there stops it."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is printed?<pre>class Wallet {\n  int money;\n  void add(int m) { money = money + m; }\n  public static void main(String args[ ]) {\n    Wallet w1 = new Wallet( );\n    Wallet w2 = new Wallet( );\n    w1.add(50);\n    w2.add(20);\n    w1.add(10);\n    System.out.println(w1.money + \" \"\n        + w2.money);\n  }\n}</pre>",
   "o": [
    [
     "80 80",
     "money is not static, so there is no shared total: w1 and w2 each have their own money."
    ],
    [
     "10 20",
     "add increases the money that is already there: the second call on w1 adds 10 to 50, it does not replace it."
    ],
    [
     "60 20",
     "Correct. w1 gets 50 + 10 = 60 and w2 gets 20. The method works on the object that called it."
    ],
    [
     "50 20",
     "The third call w1.add(10) is also executed before the print statement, so 50 becomes 60."
    ]
   ],
   "a": 2
  },
  {
   "q": "In this class, which statement stops the compilation?<pre>public class Test {\n  int a;\n  void show( ) {\n    int b;\n    System.out.println(a);\n    System.out.println(b);\n  }\n}</pre>",
   "o": [
    [
     "int a;",
     "a is an instance variable. It is legal to leave it without a value, because it gets the default 0."
    ],
    [
     "int b;",
     "Declaring a local variable without a value is allowed. The error appears only when it is used."
    ],
    [
     "System.out.println(a);",
     "show( ) is not static, so it can use a by its name, and a has the default value 0."
    ],
    [
     "System.out.println(b);",
     "Correct. b is a local variable with no default value: variable b might not have been initialized."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which reason does the lecture give for OOP being more reusable and flexible than structured programming?",
   "o": [
    [
     "OOP programs are always shorter",
     "The lecture never compares the length of programs; a small Java program can be longer than the C++ one."
    ],
    [
     "Structured languages have more function dependency",
     "Correct. When functions depend on each other it is hard to reuse one of them alone."
    ],
    [
     "OOP does not use functions",
     "OOP uses functions too: they are written inside the class and are called methods."
    ],
    [
     "Structured languages have no loops",
     "Loops (while and for) are among the main constructs of structured programming."
    ]
   ],
   "a": 1
  }
 ],
 "2": [
  {
   "q": "What is printed?<pre>class Course {\n  String title;\n}\nclass Student {\n  Course course;\n}\nclass Test {\n  public static void main(String args[ ]) {\n    Course c = new Course( );\n    c.title = \"OOP\";\n    Student s1 = new Student( );\n    Student s2 = new Student( );\n    s1.course = c;\n    s2.course = c;\n    c.title = \"Java\";\n    s1 = null;\n    System.out.println(s2.course.title);\n  }\n}</pre>",
   "o": [
    [
     "OOP",
     "The title was changed to Java through c, and s2.course refers to the same Course object."
    ],
    [
     "null",
     "Only s1 was set to null. The Course object and s2 are not affected by that."
    ],
    [
     "Java",
     "Correct. Both students share one independent Course object, so s2 sees the new title even after s1 is gone."
    ],
    [
     "The program stops with an error",
     "An error would come only from using s1 after s1 = null. The last line uses s2."
    ]
   ],
   "a": 2
  },
  {
   "q": "What happens with this program?<pre>class Box {\n  private int size;\n  public int getSize( ) { return size; }\n}\nclass Test {\n  public static void main(String args[ ]) {\n    Box b = new Box( );\n    b.size = 7;\n    System.out.println(b.getSize( ));\n  }\n}</pre>",
   "o": [
    [
     "It prints 7",
     "The line b.size = 7 is in another class and size is private, so the program never gets to run."
    ],
    [
     "It prints 0",
     "0 is the default value of size, but the program does not compile, so nothing is printed."
    ],
    [
     "It compiles, and then stops while running",
     "Access modifiers are checked by the compiler, so the error appears before running."
    ],
    [
     "It does not compile: size has private access",
     "Correct. The class needs a public setter, for example setSize(int n), to let Test change the value."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is printed?<pre>class Shape {\n  int sides = 0;\n  String color = \"red\";\n}\nclass Square extends Shape {\n  Square( ) { sides = 4; }\n}\nclass Test {\n  public static void main(String args[ ]) {\n    Shape s = new Shape( );\n    Square q = new Square( );\n    s.color = \"blue\";\n    System.out.println(q.sides + \" \"\n        + q.color);\n  }\n}</pre>",
   "o": [
    [
     "4 red",
     "Correct. The Square constructor sets its own sides to 4, and color is inherited with the value red. Changing s does not change q."
    ],
    [
     "4 blue",
     "blue was stored in the object s only. q is another object with its own inherited color."
    ],
    [
     "0 red",
     "sides starts at 0 from the parent, and then the Square constructor changes it to 4."
    ],
    [
     "It does not compile: Square has no color",
     "Square extends Shape, so it inherits color without writing it again."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is printed?<pre>class Animal { }\nclass Mammal extends Animal { }\nclass Reptile extends Animal { }\nclass Test {\n  public static void main(String args[ ]) {\n    Animal a = new Mammal( );\n    System.out.println(\n        (a instanceof Animal) + \" \"\n        + (a instanceof Mammal) + \" \"\n        + (a instanceof Reptile));\n  }\n}</pre>",
   "o": [
    [
     "true false false",
     "instanceof looks at the real object, a Mammal, not at the type of the variable a."
    ],
    [
     "true true false",
     "Correct. The object is a Mammal, a Mammal IS-A Animal, but it is not a Reptile."
    ],
    [
     "true true true",
     "Mammal and Reptile have the same parent, but neither of them is a kind of the other."
    ],
    [
     "false true false",
     "A child object always passes the IS-A test for its parent class, so the first one is true."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is printed?<pre>class Operation {\n  int square(int n) { return n * n; }\n}\nclass Circle {\n  Operation op;\n  double pi = 3.14;\n  double area(int radius) {\n    op = new Operation( );\n    return pi * op.square(radius);\n  }\n  public static void main(String args[ ]) {\n    Circle c = new Circle( );\n    System.out.println(c.area(10));\n  }\n}</pre>",
   "o": [
    [
     "31.4",
     "This is 3.14 * 10: the radius was not squared by the Operation object."
    ],
    [
     "62.8",
     "This is 2 * 3.14 * 10, the circumference of the circle, not the area in the code."
    ],
    [
     "100.0",
     "op.square(10) gives 100, but the result is then multiplied by pi before it is returned."
    ],
    [
     "314.0",
     "Correct. op.square(10) = 100 and 3.14 * 100 = 314.0. Circle asks the Operation object to do the squaring."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is printed?<pre>class Lamp {\n  private int level = 3;\n  public void setLevel(int n) {\n    if (n &lt;= 10) { level = n; }\n  }\n  public int getLevel( ) { return level; }\n}\nclass Test {\n  public static void main(String args[ ]) {\n    Lamp a = new Lamp( );\n    Lamp b = new Lamp( );\n    a.setLevel(8);\n    a.setLevel(20);\n    System.out.println(a.getLevel( ) + \" \"\n        + b.getLevel( ));\n  }\n}</pre>",
   "o": [
    [
     "20 3",
     "setLevel(20) fails the condition n &lt;= 10, so the value 20 is never stored."
    ],
    [
     "8 8",
     "a and b are two objects, each with its own level. b was never changed from 3."
    ],
    [
     "8 3",
     "Correct. 8 is accepted, 20 is refused, and b keeps its first value 3."
    ],
    [
     "3 3",
     "The first call a.setLevel(8) passes the condition, so the level of a becomes 8."
    ]
   ],
   "a": 2
  },
  {
   "q": "How do you make the field <code>private int age;</code> <b>read-only</b> for the other classes?",
   "o": [
    [
     "Write getAge( ) and setAge(int a), both public",
     "With a public setter the other classes can also change the value, so it is not read-only."
    ],
    [
     "Write a public getAge( ) and no setter",
     "Correct. The others can read the value through the getter, and there is no method to change it."
    ],
    [
     "Write a public setAge(int a) and no getter",
     "This is the opposite: the field becomes write-only, because nobody outside can read it."
    ],
    [
     "Change private to public",
     "A public field can be read and changed directly by any class, which removes the encapsulation."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which constructor shows composition, as the lecture writes it for Car and Engine?",
   "o": [
    [
     "Library(Book b) { book = b; }",
     "The book is created outside and passed in, so it exists without the library: aggregation."
    ],
    [
     "Hand( ) { finger = new Finger( ); }",
     "Correct. The owner creates its part inside its own constructor, like engine = new Engine( ); in Car."
    ],
    [
     "Van( ) { speed = 60; }",
     "This only gives a number to an attribute. No object of another class is created here."
    ],
    [
     "Team( ) { }",
     "An empty constructor creates no part, so it shows no relation with another class."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the slide's figure of association, which ellipse is the innermost?",
   "o": [
    [
     "Association",
     "Association is the outer ellipse: it is the general relation that contains the two forms."
    ],
    [
     "Aggregation",
     "Aggregation is the middle ellipse, inside association and around composition."
    ],
    [
     "Inheritance",
     "Inheritance does not appear in this figure; it is a separate characteristic."
    ],
    [
     "Composition",
     "Correct. The figure puts composition inside aggregation, and aggregation inside association."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which statement compares inheritance and aggregation correctly?",
   "o": [
    [
     "Inheritance is IS-A and aggregation is HAS-A",
     "Correct. Dog IS-A Animal (extends), while Employee HAS-A Address (a reference to another class)."
    ],
    [
     "Inheritance is HAS-A and aggregation is IS-A",
     "The two are swapped: a class with a reference to another class has it, it is not a kind of it."
    ],
    [
     "Both are made with the keyword extends",
     "Only inheritance uses extends. Aggregation is made by declaring an attribute whose type is another class."
    ],
    [
     "Both are forms of association",
     "The two forms of association are composition and aggregation; inheritance is a separate characteristic."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement about <code>Animal a = new Deer( );</code> is right, if Deer extends Animal?",
   "o": [
    [
     "It is an error, because the two types are different",
     "A parent reference may refer to a child object. This is the most common use of polymorphism in the book."
    ],
    [
     "It creates two objects, an Animal and a Deer",
     "new is used once, so there is one object, a Deer, and a is only a reference to it."
    ],
    [
     "It is legal, because a Deer IS-A Animal",
     "Correct. A reference variable can refer to any object of its declared type or any subtype of it."
    ],
    [
     "a can later refer only to Deer objects",
     "The type of a is Animal, so it can be reassigned to any Animal or any other child of Animal."
    ]
   ],
   "a": 2
  },
  {
   "q": "A programmer writes a class Patient for a hospital and leaves out the patient's favorite color and shoe size. Which characteristic is this?",
   "o": [
    [
     "Encapsulation",
     "Encapsulation hides data that is in the class. Here the properties are not written in the class at all."
    ],
    [
     "Polymorphism",
     "Nothing here answers the same request in different ways; the question is about which properties to keep."
    ],
    [
     "Aggregation",
     "Aggregation is a relation between objects of two classes, and only the class Patient is described."
    ],
    [
     "Abstraction",
     "Correct. The extraneous properties are filtered out and only what the hospital needs is kept."
    ]
   ],
   "a": 3
  }
 ],
 "3": [
  {
   "q": "A student wrote this method and called it with a total of 25 and 4 subjects. What is printed?<pre>class Grade {\n  double get_avg(int total, int n) {\n    return total / n;\n  }\n  public static void main(String args[]) {\n    Grade g = new Grade( );\n    System.out.println(g.get_avg(25, 4));\n  }\n}</pre>",
   "o": [
    [
     "6.25",
     "This is the real average, but both parameters are int, so the fraction is lost before return."
    ],
    [
     "6.0",
     "Correct. 25 / 4 is an integer division = 6, then it is returned as a double and prints 6.0."
    ],
    [
     "6",
     "The return type is double, so the int result 6 becomes 6.0 when it is returned."
    ],
    [
     "Compile error",
     "Returning an int from a double method is allowed, because int is widened to double."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the output of this program?<pre>class Num {\n  void f(double x)\n  { System.out.print(\"double \" + x); }\n  void f(String x)\n  { System.out.print(\"String \" + x); }\n  public static void main(String args[]) {\n    new Num( ).f(9);\n  }\n}</pre>",
   "o": [
    [
     "String 9",
     "Java never turns a number into a String to match a parameter. Quotes would be needed."
    ],
    [
     "double 9",
     "The right method is chosen, but the parameter x is a double, so it is printed as 9.0."
    ],
    [
     "Compile error, no f(int)",
     "An exact match is not needed: an int can be widened to double."
    ],
    [
     "double 9.0",
     "Correct. The int 9 is widened to the double 9.0, so f(double x) is used."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which line is the error in this code?<pre>class Animal {\n  String kind;           // line 1\n  animal( )              // line 2\n  { kind = \"cat\"; }      // line 3\n  Animal(String k)       // line 4\n  { kind = k; }          // line 5\n}</pre>",
   "o": [
    [
     "Line 2",
     "Correct. animal is not the class name Animal, so Java reads a method with no return type: \"return type required\"."
    ],
    [
     "Line 1",
     "Declaring a String attribute is right. String is written with a capital S here."
    ],
    [
     "Line 3",
     "Giving a text value to a String attribute is right, and the quotes are correct."
    ],
    [
     "Line 4",
     "This is a correct constructor with one parameter: the exact class name and no return type."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the output of this program?<pre>class City {\n  String name;\n  City(String name) { name = name; }\n  public static void main(String args[]) {\n    City c = new City(\"Cairo\");\n    System.out.println(c.name);\n  }\n}</pre>",
   "o": [
    [
     "Cairo",
     "It would be Cairo with this.name = name; Here the line copies the parameter into itself."
    ],
    [
     "name",
     "The program prints the value of the attribute, not the word name, which has no quotes."
    ],
    [
     "null",
     "Correct. Inside the constructor, name means the parameter, so the attribute keeps its default null ‡."
    ],
    [
     "Compile error",
     "The same name for a parameter and an attribute is allowed. It is a mistake in logic, not in syntax."
    ]
   ],
   "a": 2
  },
  {
   "q": "Class Test has two constructors, <code>Test(int x)</code> and <code>Test(String s)</code>. How many constructors does Java add automatically?",
   "o": [
    [
     "0",
     "Correct. The default constructor is created only if there is no constructor in the class."
    ],
    [
     "1, the one without parameters",
     "This happens only in a class where you wrote no constructor at all."
    ],
    [
     "2, one for each written constructor",
     "Java does not copy written constructors. It can add one empty constructor at most."
    ],
    [
     "1, but it can be called only once",
     "There is no such limit in Java, and here no default constructor is made."
    ]
   ],
   "a": 0
  },
  {
   "q": "How many times does the word made appear in the output?<pre>class Cup {\n  Cup( ) { System.out.print(\"made \"); }\n  Cup(int n) { System.out.print(\"made \"); }\n  public static void main(String args[]) {\n    Cup a = new Cup( );\n    Cup b = new Cup(3);\n    Cup c;\n    Cup d = a;\n  }\n}</pre>",
   "o": [
    [
     "1",
     "Both constructors print the word, and new is used once with each of them."
    ],
    [
     "2",
     "Correct. A constructor runs once for each new. c has no object and d points to the object of a."
    ],
    [
     "3",
     "d = a does not create an object: it is a second name for the same object."
    ],
    [
     "4",
     "Declaring a variable does not run a constructor. Only new does, and there are two of them."
    ]
   ],
   "a": 1
  },
  {
   "q": "When can the memory of an object be reclaimed by garbage collection?",
   "o": [
    [
     "As soon as the constructor finishes",
     "After the constructor the object is just ready to be used, so it is still needed."
    ],
    [
     "When the programmer writes delete",
     "delete is the C++ way. Java has no delete operator and frees memory automatically."
    ],
    [
     "Exactly when finalize( ) is called by main",
     "finalize( ) is called by the Java run time just before collection. It is not the reason for it."
    ],
    [
     "When no references to it exist",
     "Correct. Then the object is assumed to be no longer needed, and the GC may reclaim it at some time."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the output of this program?<pre>class Rec {\n  void go(int n) {\n    if (n == 0) return;\n    System.out.print(n + \" \");\n    go(n - 1);\n    System.out.print(n + \" \");\n  }\n  public static void main(String args[]) {\n    new Rec( ).go(3);\n  }\n}</pre>",
   "o": [
    [
     "3 2 1",
     "This is only the printing before each call. After each call returns, n is printed again."
    ],
    [
     "3 2 1 0 1 2 3",
     "With n == 0 the method returns before any print, so 0 never appears."
    ],
    [
     "3 2 1 1 2 3",
     "Correct. The numbers go down while calling, then up again while the calls return."
    ],
    [
     "3 3 2 2 1 1",
     "This needs both prints before the next call, but the call is between the two prints."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which set of methods in one class is legal overloading?",
   "o": [
    [
     "<code>int g(int a)</code> and <code>void g(int b)</code>",
     "Return type and parameter name differ, but the parameter list is (int) in both: compile error."
    ],
    [
     "<code>int g(int a, double b)</code> and <code>int g(double a, int b)</code>",
     "Correct. The order (arrangement) of the types is different, so the parameter lists are different."
    ],
    [
     "<code>int g(int a)</code> and <code>int G(int a, int b)</code>",
     "Java distinguishes g from G, so these are two methods with different names, not overloading."
    ],
    [
     "<code>int g(int a, int b)</code> and <code>int g(int b, int a)</code>",
     "Only the names moved. Both lists are (int, int), so the class does not compile."
    ]
   ],
   "a": 1
  },
  {
   "q": "This method is in class Printer, and p is an object of Printer: <code>void print(String s)</code>. Which use of it is correct?",
   "o": [
    [
     "<code>p.print(\"Hi\");</code>",
     "Correct. A call to a void method must be a statement ending with a semicolon."
    ],
    [
     "<code>String r = p.print(\"Hi\");</code>",
     "A void method returns nothing, so there is no value to put in r: compile error."
    ],
    [
     "<code>p.print( );</code>",
     "The method needs one String argument, and no version without parameters is written."
    ],
    [
     "<code>System.out.println(p.print(\"Hi\"));</code>",
     "println needs a value to print, and a void method gives none: compile error."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the output of this program?<pre>class Sum {\n  static int add(int... v) {\n    int s = v.length;\n    for (int i = 0; i &lt; v.length; i++)\n      s = s + v[i];\n    return s;\n  }\n  public static void main(String args[]) {\n    System.out.println(add( )+\" \"+add(4, 6));\n  }\n}</pre>",
   "o": [
    [
     "0 10",
     "The sum 4 + 6 is 10, but s starts with v.length = 2, so 2 more is added."
    ],
    [
     "Compile error",
     "A varargs method may be called with no arguments at all. The array is then empty."
    ],
    [
     "1 12",
     "With no arguments the array is empty, so v.length is 0 and not 1."
    ],
    [
     "0 12",
     "Correct. The first call has length 0 and nothing to add. The second gives 2 + 4 + 6 = 12."
    ]
   ],
   "a": 3
  },
  {
   "q": "A class must have a constructor that receives the price (double) of a Ticket and puts it in the attribute price. Which one is correct?",
   "o": [
    [
     "<code>void Ticket(double p) { price = p; }</code>",
     "With void this is a regular method, so new Ticket(50) would not find a constructor."
    ],
    [
     "<code>Ticket(double p) { p = price; }</code>",
     "The assignment is reversed: it puts the attribute into the parameter, so price stays 0.0."
    ],
    [
     "<code>Ticket(double p) { price = p; }</code>",
     "Correct. The class name, no return type, one double parameter, and the attribute takes its value."
    ],
    [
     "<code>double Ticket(double p) { return p; }</code>",
     "A return type makes it a regular method, and the attribute price is never changed."
    ]
   ],
   "a": 2
  }
 ],
 "4": [
  {
   "q": "What is the output of this program?<pre>class A {\n  A( ) { System.out.print(\"1 \"); }\n  A(int x) { System.out.print(\"2 \"); }\n}\nclass B extends A {\n  B( ) { System.out.print(\"3 \"); }\n  B(int x) {\n    super(x);\n    System.out.print(\"4 \");\n  }\n  public static void main(String args[]) {\n    new B(5);\n    new B( );\n  }\n}</pre>",
   "o": [
    [
     "1 4 1 3",
     "B(int x) starts with super(x), so it calls A(int x) and not the empty constructor."
    ],
    [
     "2 4 1 3",
     "Correct. super(x) prints 2 and then 4. B( ) has no super line, so A( ) is called: 1 then 3."
    ],
    [
     "4 2 3 1",
     "The parent constructor always comes before the body of the child constructor."
    ],
    [
     "1 2 4 1 3",
     "Only one parent constructor runs for each object, the one chosen by super."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the output of this program?<pre>class Game {\n  void play( ) {\n    start( );\n    System.out.print(\"play \");\n  }\n  void start( )\n  { System.out.print(\"start \"); }\n}\nclass Chess extends Game {\n  void start( )\n  { System.out.print(\"white \"); }\n  public static void main(String args[]) {\n    new Chess( ).play( );\n  }\n}</pre>",
   "o": [
    [
     "white play",
     "Correct. play( ) is inherited, but the object is a Chess, so its own start( ) is called inside it."
    ],
    [
     "start play",
     "play( ) is written in Game, but the call start( ) depends on the type of the object, which is Chess."
    ],
    [
     "white",
     "After start( ) returns, play( ) continues and prints its own word."
    ],
    [
     "start white play",
     "The overriding version replaces the parent version. Both run only if super.start( ) is written."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the result of compiling this code?<pre>class Lock {\n  final void open( ) { }\n}\nclass SafeLock extends Lock {\n  void open( ) { }\n}</pre>",
   "o": [
    [
     "It compiles, SafeLock overrides open( )",
     "The signature fits, but final in the parent forbids overriding."
    ],
    [
     "Error: a class with a final method cannot be extended",
     "Only a final class cannot be extended. A final method is inherited normally."
    ],
    [
     "Error: final must be written in the child too",
     "Writing final in the child does not help. The parent method still cannot be overridden."
    ],
    [
     "Error: open( ) in SafeLock cannot override a final method",
     "Correct. A method declared final cannot be overridden (rule 5 in the book)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which line of <code>main</code> does not compile, if <code>class Dog extends Animal</code> and both have empty constructors?",
   "o": [
    [
     "<code>Animal a = new Animal( );</code>",
     "The reference and the object have the same type, so the line is right."
    ],
    [
     "<code>Animal b = new Dog( );</code>",
     "A superclass reference can refer to a subclass object, so this line is right."
    ],
    [
     "<code>Dog c = new Animal( );</code>",
     "Correct. An Animal is not always a Dog, so a child reference cannot take a parent object."
    ],
    [
     "<code>Object d = new Dog( );</code>",
     "Object is the root parent of all classes, so it can refer to a Dog object."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the output of this program?<pre>class Base {\n  void f(int x)\n  { System.out.print(\"B\" + x + \" \"); }\n}\nclass Sub extends Base {\n  void f(int x) {\n    super.f(x + 1);\n    System.out.print(\"S\" + x + \" \");\n  }\n  public static void main(String args[]) {\n    Base b = new Sub( );\n    b.f(3);\n    new Base( ).f(3);\n  }\n}</pre>",
   "o": [
    [
     "B4 S3 B3",
     "Correct. Sub.f(3) sends 4 to the parent (B4), prints S3, and then a plain Base prints B3."
    ],
    [
     "B3 B3",
     "The object b refers to is a Sub, so the overriding version runs in the first call."
    ],
    [
     "S3 B4 B3",
     "super.f(x + 1) is the first statement, so the parent prints before the S."
    ],
    [
     "B4 S4 B3",
     "x + 1 is only sent to the parent. The x of Sub stays 3."
    ]
   ],
   "a": 0
  },
  {
   "q": "How many lines are printed when <code>new Son( )</code> is executed twice, if Grand, Father extends Grand, and Son extends Father each have one constructor that prints one line?",
   "o": [
    [
     "2",
     "This counts only the constructor of Son. The two parents are called for each object too."
    ],
    [
     "6",
     "Correct. Each object runs 3 constructors (Grand, Father, Son), and 2 * 3 = 6."
    ],
    [
     "4",
     "Grand is also called, because Father itself has a parent whose constructor runs first."
    ],
    [
     "3",
     "The parent constructors run again for every new object, not only the first time."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which relationship and code fit \"a Car has an Engine\"?",
   "o": [
    [
     "IS-A: <code>class Car extends Engine { }</code>",
     "This says that a car is a type of engine, which is not true."
    ],
    [
     "IS-A: <code>class Engine extends Car { }</code>",
     "This says that an engine is a type of car and would inherit the color and model of a car."
    ],
    [
     "HAS-A: <code>class Car implements Engine { }</code>",
     "implements gives an IS-A relationship with an interface, not HAS-A."
    ],
    [
     "HAS-A: <code>class Car { Engine e; }</code>",
     "Correct. An attribute whose type is another class is an entity reference, so Car HAS-A Engine."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the output of this program?<pre>class Room {\n  int beds = 1;\n  String kind;\n  Room( ) { kind = \"plain\"; }\n  Room(String k) { kind = k; beds = 2; }\n}\nclass Suite extends Room {\n  Suite( ) { beds = beds + 3; }\n  Suite(String k) { super(k); }\n  public static void main(String args[]) {\n    Suite a = new Suite( );\n    Suite b = new Suite(\"royal\");\n    System.out.println(a.kind + a.beds);\n    System.out.println(b.kind + b.beds);\n  }\n}</pre>",
   "o": [
    [
     "null4 and royal2",
     "The empty constructor of Suite still calls Room( ), which sets kind to plain."
    ],
    [
     "plain4 and royal5",
     "The + 3 is in Suite( ) only. Suite(String k) only calls the parent, which gives 2 beds."
    ],
    [
     "plain4 and royal2",
     "Correct. a: Room( ) then 1 + 3 = 4. b: super(k) runs Room(String k), so 2 beds."
    ],
    [
     "plain3 and royal2",
     "beds starts from 1, so beds + 3 is 4 and not 3."
    ]
   ],
   "a": 2
  },
  {
   "q": "According to the book, when is the version of an overridden method chosen?",
   "o": [
    [
     "At run time, by the type of the object",
     "Correct. This is dynamic method dispatch, the way Java implements run-time polymorphism."
    ],
    [
     "At compile time, by the type of the object",
     "At compile time Java checks only the reference type. The object exists only while the program runs."
    ],
    [
     "At run time, by the type of the reference variable",
     "If the reference type decided, the book example would print the version of A three times."
    ],
    [
     "At compile time, by the order of the classes in the file",
     "The order of the classes in the file has no effect on which method is called."
    ]
   ],
   "a": 0
  },
  {
   "q": "Find the line with the error.<pre>class Staff {\n  private int id;            // line 1\n  String name;               // line 2\n}\nclass Nurse extends Staff {\n  Nurse(String n, int i) {\n    name = n;                // line 3\n    id = i;                  // line 4\n  }\n}</pre>",
   "o": [
    [
     "Line 1",
     "A private attribute is allowed. The problem is only where it is used outside the class."
    ],
    [
     "Line 2",
     "name has the default access, so the child in the same package can use it."
    ],
    [
     "Line 3",
     "name is inherited from Staff, so the child constructor may give it a value."
    ],
    [
     "Line 4",
     "Correct. id is private in Staff, so it is not inherited and Nurse cannot access it."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which class header is legal in Java, if Animal and Mammal are classes and Runner and Swimmer are interfaces?",
   "o": [
    [
     "<code>class Dog extends Animal, Mammal</code>",
     "A class cannot extend more than one class. This is multiple inheritance by classes."
    ],
    [
     "<code>class Dog extends Mammal implements Runner, Swimmer</code>",
     "Correct. One class after extends, and one or more interfaces after implements."
    ],
    [
     "<code>class Dog implements Mammal</code>",
     "Mammal is a class. implements is used only with interfaces."
    ],
    [
     "<code>class Dog extends Runner</code>",
     "Runner is an interface, and an interface is never extended by a class."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the output of this program?<pre>class Item {\n  double price = 100;\n  double total(int n) { return price * n; }\n}\nclass Offer extends Item {\n  Offer( ) { price = 80; }\n  double total(int n) {\n    if (n &gt; 2)\n      return super.total(n) - 40;\n    return super.total(n);\n  }\n  public static void main(String args[]) {\n    Offer f = new Offer( );\n    System.out.println(f.total(2));\n    System.out.println(f.total(3));\n  }\n}</pre>",
   "o": [
    [
     "200.0 and 260.0",
     "The child constructor changes the inherited price to 80, so the parent method uses 80 and not 100."
    ],
    [
     "160.0 and 240.0",
     "For n = 3 the condition n > 2 is true, so 40 is subtracted from 240."
    ],
    [
     "160.0 and 200.0",
     "Correct. 80 * 2 = 160 without a discount, and 80 * 3 = 240, minus 40 gives 200."
    ],
    [
     "120.0 and 200.0",
     "With n = 2 the condition n > 2 is false, so nothing is subtracted."
    ]
   ],
   "a": 2
  }
 ],
 "5": [
  {
   "q": "How many of the four println lines cause a compile error?<pre>package Pack;\nclass A\n{\n  public int a = 1;\n  protected int b = 2;\n  int c = 3;\n  private int d = 4;\n}\nclass T\n{\n  public static void main(String args[])\n  {\n    A obj = new A( );\n    System.out.println(obj.a);\n    System.out.println(obj.b);\n    System.out.println(obj.c);\n    System.out.println(obj.d);\n  }\n}</pre>",
   "o": [
    [
     "0",
     "obj.d is used in class T, and d is private in A, so at least one line is refused."
    ],
    [
     "1",
     "Correct. Both classes are in Pack, so public, protected and default are open. Only obj.d (private) is refused."
    ],
    [
     "2",
     "This counts protected b as closed because T is not a child. In the same package protected is open to all classes."
    ],
    [
     "3",
     "This would be the answer if T were an unrelated class in another package."
    ]
   ],
   "a": 1
  },
  {
   "q": "How many of the four println lines cause a compile error?<b>First file:</b><pre>package p1;\npublic class A\n{\n  public int a = 1;\n  protected int b = 2;\n  int c = 3;\n  private int d = 4;\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*;\nclass T\n{\n  public static void main(String args[])\n  {\n    A obj = new A( );\n    System.out.println(obj.a);\n    System.out.println(obj.b);\n    System.out.println(obj.c);\n    System.out.println(obj.d);\n  }\n}</pre>",
   "o": [
    [
     "1",
     "Only d would fail if T were in the same package. T is in p2, so more members are closed."
    ],
    [
     "2",
     "This would be right if T extended A and used its own object: then protected b opens. T is not a child."
    ],
    [
     "4",
     "a is public in a public class, so obj.a is accepted from any package."
    ],
    [
     "3",
     "Correct. An unrelated class of another package sees only public members, so b, c and d are refused."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which numbered lines do not compile?<b>First file:</b><pre>package p1;\npublic class A\n{\n  public int a = 1;\n  protected int b = 2;\n  int c = 3;\n  private int d = 4;\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*;\nclass C extends A\n{\n  void sum( )\n  {\n    int s = a + b;   // line 1\n    s = s + c;       // line 2\n    s = s + d;       // line 3\n  }\n}</pre>",
   "o": [
    [
     "line 1 and line 3",
     "Line 1 uses public a and protected b, and C is a subclass, so both are open there."
    ],
    [
     "line 3 only",
     "Line 2 fails as well: c has default access and C is in another package."
    ],
    [
     "line 2 and line 3",
     "Correct. c is default (closed outside p1) and d is private (closed outside A). a and b are open for a subclass."
    ],
    [
     "all three lines",
     "A subclass in another package still inherits public and protected members, so line 1 is fine."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does the compiler say?<b>First file:</b><pre>package p1;\npublic class A\n{\n  protected int x = 5;\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*;\nclass B extends A\n{\n  public static void main(String args[])\n  {\n    B b = new B( );\n    b.x = 7;      // line 1\n    A a = new A( );\n    a.x = 9;      // line 2\n  }\n}</pre>",
   "o": [
    [
     "Line 2 is an error",
     "Correct. In another package a protected member is reached through the child's object (b), not through an object of the parent (a)."
    ],
    [
     "Line 1 is an error",
     "b is an object of the child B, and we are inside B, so b.x is allowed."
    ],
    [
     "Both lines are errors",
     "Only the object of the parent type is refused. The child does inherit x."
    ],
    [
     "Both lines compile",
     "This would be true if A and B were in the same package."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the output?<pre>public class Book\n{\n  public String title;\n  public int pages;\n  void Book( )\n  { title = \"Java\"; pages = 300; }\n  public static void main(String args[])\n  {\n    Book b = new Book( );\n    System.out.println(b.title);\n    System.out.println(b.pages);\n  }\n}</pre>",
   "o": [
    [
     "Java<br>300",
     "These values are inside void Book( ), a regular method that main never calls."
    ],
    [
     "a compile error, because a constructor cannot have void",
     "Java accepts it: with void it is simply a method that has the same name as the class."
    ],
    [
     "null<br>0",
     "Correct. No constructor is written, so Java's ready one runs and the attributes keep their default values."
    ],
    [
     "null<br>300",
     "pages would be 300 only if the method ran, and then title would be Java as well."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the output?<pre>package Pack;\nclass Vehicle\n{\n  String name;\n  public double speed;\n  Vehicle( )\n  { name = \"bus\"; speed = 60; }\n}\nclass Car extends Vehicle\n{\n  public int doors;\n  Car( ) { name = \"car\"; doors = 4; }\n  public static void main(String args[])\n  {\n    Car c = new Car( );\n    System.out.println(c.name);\n    System.out.println(c.speed);\n    System.out.println(c.doors);\n  }\n}</pre>",
   "o": [
    [
     "bus<br>60.0<br>4",
     "The Vehicle constructor stores bus first, but then the Car constructor changes name to car."
    ],
    [
     "car<br>0.0<br>4",
     "speed is not empty: creating a Car runs Vehicle( ) first, and it stores 60."
    ],
    [
     "a compile error, because name has default access",
     "Car and Vehicle are in the same package Pack, so default access is enough."
    ],
    [
     "car<br>60.0<br>4",
     "Correct. The parent constructor runs first (bus, 60), then the child constructor sets name = car and doors = 4."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why does the second file not compile?<b>First file:</b><pre>package Pack1;\npublic class Human\n{\n  public String name;\n}</pre><b>Second file:</b><pre>package Pack2;\nimport pack1.*;\nclass Student extends Human\n{\n  public int level;\n}</pre>",
   "o": [
    [
     "A class cannot extend a class of another package",
     "It can, when the parent class is public and imported. The lecture's protected example does exactly this."
    ],
    [
     "The package is Pack1, but the import says pack1",
     "Correct. Java is case sensitive: \"package pack1 does not exist\", so Human is not found either."
    ],
    [
     "name must be private",
     "A public attribute is legal. Private is a design choice for encapsulation, not a rule of the compiler."
    ],
    [
     "class Student must be public",
     "A child may have default access. Nobody outside Pack2 uses Student here."
    ]
   ],
   "a": 1
  },
  {
   "q": "A class diagram shows a public class Room with the members <code>- price : double</code>, <code># floor : int</code>, <code>beds : int</code> and <code>+ show( )</code>. Which members can an <b>unrelated class in another package</b> use?",
   "o": [
    [
     "show( ) only",
     "Correct. + is public. The other three are private (-), protected (#) and default (no sign), all closed for an unrelated class outside."
    ],
    [
     "show( ) and floor",
     "# means protected. From another package it needs a subclass, and this class is unrelated."
    ],
    [
     "show( ) and beds",
     "No sign means default, and default is accessible only within the same package."
    ],
    [
     "show( ), floor and beds",
     "This is what a class of the same package sees: everything except the private price."
    ]
   ],
   "a": 0
  },
  {
   "q": "javac says: <code>rate is not public in Bank; cannot be accessed from outside package</code>. How was rate declared in Bank?",
   "o": [
    [
     "<code>private double rate;</code>",
     "For private the message is \"rate has private access in Bank\"."
    ],
    [
     "<code>protected double rate;</code>",
     "For protected the message is \"rate has protected access in Bank\"."
    ],
    [
     "<code>double rate;</code>",
     "Correct. This is the message for default access used from another package."
    ],
    [
     "<code>public double rate;</code>",
     "A public attribute in a visible class never gives an access error."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the correct way to fix this program?<pre>class T\n{\n  public int x;\n  public static void main(String args[])\n  {\n    x = 10;\n    System.out.println(x);\n  }\n}</pre>",
   "o": [
    [
     "Write private int x; instead of public int x;",
     "The access modifier is not the problem: main is in the same class T, so it sees x at any level."
    ],
    [
     "Create an object: <code>T t = new T( ); t.x = 10;</code> and print t.x",
     "Correct. main is static and has no object, so x needs one. We ran the corrected code and it prints 10."
    ],
    [
     "Add import T;",
     "import brings classes of other packages. x is an attribute in the same file."
    ],
    [
     "Write <code>void T( )</code> before main",
     "That only adds a regular method called T. x would still be used without an object."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is printed?<pre>class Printer\n{\n  private void line( )\n  { System.out.print(\"--\"); }\n  public void print( )\n  {\n    line( );\n    System.out.print(\"Hi\");\n    line( );\n  }\n}\nclass T\n{\n  public static void main(String args[])\n  {\n    Printer p = new Printer( );\n    p.print( );\n  }\n}</pre>",
   "o": [
    [
     "Hi",
     "print( ) calls line( ) before and after Hi, so the dashes are printed too."
    ],
    [
     "a compile error, because line( ) is private",
     "line( ) is called inside its own class Printer, where private is open. main only calls the public print( )."
    ],
    [
     "--Hi",
     "The second line( ) call after Hi prints two more dashes."
    ],
    [
     "--Hi--",
     "Correct. A private method works normally inside its class, so print( ) uses it twice."
    ]
   ],
   "a": 3
  },
  {
   "q": "The program below should create a Circle. What must be corrected?<b>First file:</b><pre>package p1;\npublic class Shape\n{\n  public String color;\n  Shape( ) { color = \"red\"; }\n}</pre><b>Second file:</b><pre>package p2;\nimport p1.*;\nclass Circle extends Shape\n{\n  public static void main(String args[])\n  {\n    Circle c = new Circle( );\n    System.out.println(c.color);\n  }\n}</pre>",
   "o": [
    [
     "<code>Shape( )</code> must become <code>public Shape( )</code>",
     "Correct. Creating a Circle calls the parent constructor, and a default constructor is closed for package p2. protected would also be accepted."
    ],
    [
     "<code>public String color;</code> must become private",
     "Then c.color would be refused too. The attribute is fine as it is."
    ],
    [
     "<code>class Circle</code> must become protected",
     "A class cannot be protected. Default access is fine for Circle."
    ],
    [
     "Nothing, it prints red",
     "It would print red only after the parent constructor is made visible to p2."
    ]
   ],
   "a": 0
  }
 ],
 "6": [
  {
   "q": "What is the output?<pre>class T\n{\n  static int n = 2;\n  static { n = n * 5; }\n  T( ) { n = n + 1; }\n  public static void main(String args[])\n  {\n    T x = new T( );\n    T y = new T( );\n    System.out.println(T.n);\n  }\n}</pre>",
   "o": [
    [
     "10",
     "This stops after the static block and forgets the two constructor calls."
    ],
    [
     "11",
     "Two objects are created, so the constructor adds 1 twice to the shared n."
    ],
    [
     "12",
     "Correct. The static block makes n = 10 once, then each constructor adds 1 to the same n."
    ],
    [
     "60",
     "60 is 12 multiplied by 5, as if the static block ran again after the constructors. It runs only once, at the start."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which line causes a compile error?<pre>class Parent\n{\n  final void a( ) { }\n  static void b( ) { }\n  void c( ) { }\n}\nclass Child extends Parent\n{\n  final void a(int x) { }   // line 1\n  static void b( ) { }      // line 2\n  static void c( ) { }      // line 3\n}</pre>",
   "o": [
    [
     "line 1",
     "The parent's a( ) is final, but a(int x) has different parameters, so it is overloading."
    ],
    [
     "line 2",
     "static b( ) is overridden by a static method, exactly what the rule asks for."
    ],
    [
     "lines 1 and 2",
     "Both follow the rules: overloading of a final method, and static by static."
    ],
    [
     "line 3",
     "Correct. c( ) is non static in the parent, so a static method cannot override it."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the output? (real Java)<pre>class A\n{\n  private void show( )\n  { System.out.println(\"A\"); }\n  void call( ) { show( ); }\n}\nclass B extends A\n{\n  public void show( )\n  { System.out.println(\"B\"); }\n}\nclass T\n{\n  public static void main(String args[])\n  {\n    B b = new B( );\n    b.show( );\n    b.call( );\n  }\n}</pre>",
   "o": [
    [
     "B<br>A",
     "Correct. The private show( ) of A is not inherited, so B has a new show( ). call( ) is inside A and uses A's own private method ‡."
    ],
    [
     "B<br>B",
     "This would happen if show( ) in A were not private: then B's version would replace it in call( )."
    ],
    [
     "A<br>A",
     "b.show( ) is called on an object of B from outside, so B's public method runs."
    ],
    [
     "a compile error",
     "A new method with the same name is allowed, because the child does not see the private one."
    ]
   ],
   "a": 0
  },
  {
   "q": "The abstract class Parent has <code>abstract public void my_fun( );</code>. Child extends Parent and writes <code>protected void my_fun( ) { }</code>. What is the problem?",
   "o": [
    [
     "An abstract method must not be overridden",
     "It is the opposite: a child class must override it or be abstract itself."
    ],
    [
     "A public method can not be overridden by a protected method",
     "Correct. The child must write public void my_fun( )."
    ],
    [
     "my_fun must have no body in the child",
     "The child gives the body. Only the abstract version ends with a semicolon."
    ],
    [
     "Nothing, it compiles",
     "The access goes from public to protected, which is narrower, so javac refuses it."
    ]
   ],
   "a": 1
  },
  {
   "q": "What does the compiler say about this program?<pre>class Circle\n{\n  static final double PI = 3.14;\n  static double area(double r)\n  { return PI * r * r; }\n  public static void main(String args[])\n  {\n    PI = 3.1416;\n    System.out.println(area(10));\n  }\n}</pre>",
   "o": [
    [
     "area must not be static",
     "main calls area(10) without an object, so static is exactly what is needed."
    ],
    [
     "PI cannot be used inside a static method",
     "PI is static, so a static method can use it."
    ],
    [
     "PI = 3.1416; is an error, because PI is final",
     "Correct. javac: cannot assign a value to static final variable PI."
    ],
    [
     "It compiles and uses 3.1416",
     "A final attribute keeps its first value. The assignment stops the compilation."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the output?<pre>class Circle\n{\n  static final double PI = 3.14;\n  static double area(double r)\n  { return PI * r * r; }\n  public static void main(String args[])\n  {\n    System.out.println(Circle.area(10));\n  }\n}</pre>",
   "o": [
    [
     "314.0",
     "Correct. 3.14 * 10 * 10 = 314, returned as a double. area is static, so the class name is enough."
    ],
    [
     "31.4",
     "This multiplies by r only once. The method returns PI * r * r."
    ],
    [
     "314",
     "The number is right, but the method returns a double, so .0 is printed."
    ],
    [
     "a compile error, because no object of Circle exists",
     "A static method does not need an object. Circle.area(10) is the normal way."
    ]
   ],
   "a": 0
  },
  {
   "q": "Why does this code not compile?<pre>abstract class Shape\n{\n  abstract double area( );\n}\nclass Square extends Shape\n{\n  double side = 3;\n}</pre>",
   "o": [
    [
     "An abstract class cannot be extended",
     "Extending is the purpose of an abstract class. Only a final class cannot be extended."
    ],
    [
     "area( ) in Shape needs a body",
     "An abstract method has no body; the semicolon is correct."
    ],
    [
     "side must be final",
     "side is a normal attribute with a value, and nothing in the rules asks for final here."
    ],
    [
     "Square does not override area( ) and is not abstract",
     "Correct. The child must override the abstract method or declare itself abstract."
    ]
   ],
   "a": 3
  },
  {
   "q": "A parent has <code>void f( )</code> and <code>protected void g( )</code>. Counting only the access modifier, how many ways are there to override f, and how many for g?",
   "o": [
    [
     "4 for f and 3 for g",
     "4 would include private for f and 3 would include default for g; both are narrower than the parent."
    ],
    [
     "3 for f and 2 for g",
     "Correct. f: default, protected, public. g: protected, public."
    ],
    [
     "2 for f and 1 for g",
     "This forgets that the child may keep the same access as the parent."
    ],
    [
     "1 for f and 2 for g",
     "f has default access, not public, so it has more than one way."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the error in this class?<pre>class T\n{\n  int x;\n  static void set(int v)\n  { this.x = v; }\n}</pre>",
   "o": [
    [
     "x must be initialized",
     "x is not final. An int attribute starts at 0 by itself."
    ],
    [
     "set must return an int",
     "The method is void on purpose; it only tries to store a value."
    ],
    [
     "A static method cannot refer to this",
     "Correct. this is the current object, and a static method works without an object."
    ],
    [
     "A parameter cannot be called v",
     "Any legal name can be used for a parameter."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which sentence about an abstract class is right?",
   "o": [
    [
     "It may contain concrete methods with bodies",
     "Correct. The book example has callmetoo( ), a concrete method, next to the abstract callme( )."
    ],
    [
     "Objects are created from it with new",
     "It cannot be instantiated: javac says A is abstract; cannot be instantiated."
    ],
    [
     "It cannot have a constructor",
     "The abstract Employee of the book has a constructor, and the child calls it with super."
    ],
    [
     "All of its methods must be abstract",
     "That is the course's description of an interface. An abstract class may mix both kinds."
    ]
   ],
   "a": 0
  },
  {
   "q": "What does <code>static final double weeks = 9.5;</code> declare?",
   "o": [
    [
     "A separate changeable value in every object",
     "static means one shared copy, and final means it does not change."
    ],
    [
     "A method that returns 9.5",
     "There are no parentheses and no body, so it is an attribute."
    ],
    [
     "A shared value that may be changed by one object for all",
     "This describes static alone. The word final forbids any later change by any object."
    ],
    [
     "One constant value shared by all objects",
     "Correct. static gives the shared location, and final makes the value constant."
    ]
   ],
   "a": 3
  },
  {
   "q": "A method is declared inside a <code>final class</code> without the word final. What does the book say about it?",
   "o": [
    [
     "It must be abstract",
     "A final class cannot be abstract, so it cannot hold abstract methods."
    ],
    [
     "It is implicitly final too",
     "Correct. Declaring a class as final implicitly declares all of its methods as final."
    ],
    [
     "It must be static",
     "static decides whether an object is needed. A final class has normal methods as well."
    ],
    [
     "It can be overridden in a child class",
     "There can be no child class: final classes can not be inherited."
    ]
   ],
   "a": 1
  }
 ],
 "7": [
  {
   "q": "What is the output?<pre>abstract class Figure {\n  double d1, d2;\n  Figure(double a, double b)\n  { d1 = a; d2 = b; }\n  abstract double area( );\n}\nclass Rectangle extends Figure {\n  Rectangle(double a, double b)\n  { super(a, b); }\n  double area( ) { return d1 * d2; }\n}\nclass Triangle extends Figure {\n  Triangle(double a, double b)\n  { super(a, b); }\n  double area( ) { return d1 * d2 / 2; }\n}\n// in main:\nFigure f = new Triangle(6, 7);\ndouble sum = f.area( );\nf = new Rectangle(3, 5);\nsum = sum + f.area( );\nSystem.out.println(sum);</pre>",
   "o": [
    [
     "<code>57.0</code>",
     "This is 42 + 15: the division by 2 in the area( ) of Triangle was forgotten."
    ],
    [
     "<code>36.0</code>",
     "Correct. The triangle gives 6 * 7 / 2 = 21.0, the rectangle gives 3 * 5 = 15.0, and the sum is 36.0."
    ],
    [
     "<code>28.5</code>",
     "This is 21 + 7.5: the Triangle version was used twice, but f refers to a Rectangle the second time."
    ],
    [
     "Compile error, because Figure is abstract",
     "Only new Figure(...) is forbidden. A reference of type Figure to an object of a child class is allowed."
    ]
   ],
   "a": 1
  },
  {
   "q": "<code>Figure</code> is an abstract class and <code>Rectangle</code> is a complete child of it. Which statement does <b>not</b> compile?",
   "o": [
    [
     "<code>Figure f;</code>",
     "This declares a reference only and creates no object, so it is allowed for an abstract class."
    ],
    [
     "<code>Figure f = new Rectangle(9, 5);</code>",
     "The object is a Rectangle; a reference of the abstract parent type can refer to it."
    ],
    [
     "<code>Rectangle r = new Rectangle(9, 5);</code>",
     "Rectangle overrides all the abstract methods, so it is a normal class and can be instantiated."
    ],
    [
     "<code>Figure f = new Figure(9, 5);</code>",
     "Correct. This line does not compile: Figure is abstract; cannot be instantiated."
    ]
   ],
   "a": 3
  },
  {
   "q": "An interface has 5 methods. The abstract class <code>B</code> implements it and writes 2 of them. The class <code>M</code> extends <code>B</code>, and we want to create objects of M. How many methods <b>must</b> M write?",
   "o": [
    [
     "0",
     "M would then still have methods without bodies, so it would have to be abstract and could not be instantiated."
    ],
    [
     "2",
     "These two are already written in B, and M inherits them. It must write the ones that B left."
    ],
    [
     "3",
     "Correct. 5 - 2 = 3 methods are still without a body, and a class that is not abstract must complete them."
    ],
    [
     "5",
     "M inherits the two bodies that B wrote, so writing all five again is allowed but not required."
    ]
   ],
   "a": 2
  },
  {
   "q": "A class implements <code>WindowListener</code> and writes only <code>windowClosing</code>. What is the result?",
   "o": [
    [
     "A compile error: the other six methods are missing",
     "Correct. WindowListener has seven methods and all of them must be overridden, even with an empty body."
    ],
    [
     "It works, because only the needed method is written",
     "Java does not know which methods you need. A class that is not abstract must have a body for each one."
    ],
    [
     "It works, but the window cannot be minimized",
     "The program does not reach that point, because the class does not compile at all."
    ],
    [
     "A run-time error when the window is opened",
     "The missing methods are discovered by the compiler, before the program runs."
    ]
   ],
   "a": 0
  },
  {
   "q": "Two panels have three buttons each, and each panel listens to all six buttons. Why does the book use the ActionCommand and not getSource( )?",
   "o": [
    [
     "getSource( ) works only with one button",
     "The previous book example uses getSource( ) with three buttons in one panel, and GUITest does the same."
    ],
    [
     "A panel has no reference to the buttons of the other panel",
     "Correct. It cannot compare the source with buttons it does not know, but it can read their command text."
    ],
    [
     "ActionCommand makes the program faster",
     "The book never mentions speed. The reason is only which buttons each panel can refer to."
    ],
    [
     "getSource( ) returns the text of the button",
     "getSource( ) returns the object that caused the event. The text is what getActionCommand( ) returns."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the book's two panel program, <code>p.addListener(q)</code> makes q a listener for the three buttons of panel p. The frame writes only these three lines:<pre>b1.addListener(b1);\nb1.addListener(b2);\nb2.addListener(b2);</pre>The user presses <b>Red</b> in panel b2. What becomes red?",
   "o": [
    [
     "Both panels",
     "That needs the fourth line, b2.addListener(b1), so that b1 also listens to the buttons of b2."
    ],
    [
     "Only panel b1",
     "b1 listens to its own buttons only. The pressed button belongs to b2, whose only listener is b2."
    ],
    [
     "Neither of them",
     "The line b2.addListener(b2) registers b2 as a listener for its own buttons, so it does respond."
    ],
    [
     "Only panel b2",
     "Correct. The buttons of b2 have one listener, b2 itself, so only its background changes."
    ]
   ],
   "a": 3
  },
  {
   "q": "In CheckBoxPanel the user ticks Blue, ticks Red, then clicks <b>Blue again</b> (removes its tick). What is the background now?",
   "o": [
    [
     "green",
     "Green needs both boxes to be selected at the time of the last click, and Blue is no longer selected."
    ],
    [
     "blue",
     "The last clicked box is Blue, but its state is now not selected. The method checks the state, not the click."
    ],
    [
     "red",
     "Correct. Only redBox is still selected, so only the second if is true."
    ],
    [
     "It returns to the first colour",
     "No statement restores the first colour. The method picks a colour from the boxes that are selected."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the output?<pre>interface Greeting {\n  int TIMES = 2;\n  void greet( );\n}\nclass En implements Greeting {\n  public void greet( ) {\n    for (int i = 0; i &lt; TIMES; i++)\n      System.out.println(\"Hi\");\n  }\n}\n// in main:\nGreeting g = new En( );\ng.greet( );\nSystem.out.println(Greeting.TIMES * 3);</pre>",
   "o": [
    [
     "<code>Hi</code>, <code>Hi</code>, <code>6</code>",
     "Correct. TIMES is a constant equal to 2, so the loop prints Hi twice, and 2 * 3 = 6."
    ],
    [
     "<code>Hi</code>, <code>Hi</code>, <code>Hi</code>, <code>6</code>",
     "The loop runs for i = 0 and i = 1 only, because the condition is i less than 2."
    ],
    [
     "<code>Hi</code>, <code>6</code>",
     "The method is called once, but the loop inside it prints twice."
    ],
    [
     "Compile error, because g has an interface type",
     "A reference of an interface type is allowed. Only new Greeting( ) is forbidden."
    ]
   ],
   "a": 0
  },
  {
   "q": "In GUITest the user presses, in this order: Print, Color, Print, Exit. What is on the console at the end?",
   "o": [
    [
     "Welcom printed once",
     "actionPerformed is called at every press, so the second press of Print prints the word again."
    ],
    [
     "Welcom printed twice",
     "Correct. Only Print writes on the console, and it was pressed two times. Color and Exit print nothing."
    ],
    [
     "Welcom, then BLUE, then Welcom",
     "The Color button changes the background of the frame. It does not print the name of the colour."
    ],
    [
     "Nothing, because Exit clears the console",
     "System.exit(0) ends the program. It does not remove what was already printed."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is wrong in this class?<pre>class Test extends Frame\n    implements ActionListener {\n  public void actionPerformed( ) {\n    System.out.println(\"Hi\");\n  }\n}</pre>",
   "o": [
    [
     "Frame must come after implements",
     "Frame is a class, so it correctly comes after extends."
    ],
    [
     "actionPerformed must be private",
     "It must be public, because the methods of an interface are public by default."
    ],
    [
     "actionPerformed must be called in main",
     "The programmer never calls it. The listener makes the call when the button is pressed."
    ],
    [
     "The parameter ActionEvent e is missing",
     "Correct. Without the parameter it is a different method, so the interface method is not overridden and the class does not compile."
    ]
   ],
   "a": 3
  },
  {
   "q": "According to the course book, which of these can an abstract class have but an interface cannot?",
   "o": [
    [
     "abstract methods",
     "Both can have abstract methods; in the interface they are the only kind of method."
    ],
    [
     "static and final variables",
     "Both can have them. In an interface these are the only variables allowed."
    ],
    [
     "a constructor",
     "Correct. Row 4 of the comparison: static methods, main method and constructor are for the abstract class only."
    ],
    [
     "a reference variable of its type",
     "References are allowed for both, such as Figure figref and A a = new M( )."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the book's ButtonFrame, the body of <code>windowClosing</code> is made empty. The user closes the window. What happens?",
   "o": [
    [
     "The window disappears but the program keeps running",
     "Correct. The frame is deleted, but nothing calls System.exit(0), so the Java program continues invisibly."
    ],
    [
     "The program ends normally",
     "It was System.exit(0) inside windowClosing that ended the program, and it has been removed."
    ],
    [
     "The class no longer compiles",
     "An empty body { } is still a body, so the interface is fully implemented. The other six methods are also empty."
    ],
    [
     "The background becomes red and the window stays",
     "The red colour comes from the button in ButtonPanel. It has nothing to do with closing the window."
    ]
   ],
   "a": 0
  }
 ],
 "8": [
  {
   "q": "\"In a cinema system, a customer is able to view movies, book a ticket and cancel a booking. A cashier is able to book a ticket for customers, cancel a booking and close the day. Payment for a ticket is confirmed by the bank through the case Book ticket.\" How many lines join actors to ovals?",
   "o": [
    [
     "4",
     "4 is the number of ovals: View movies, Book ticket, Cancel booking and Close the day."
    ],
    [
     "6",
     "This forgets the bank, which is joined to Book ticket."
    ],
    [
     "7",
     "Correct. Customer 3, cashier 3 (Book, Cancel, Close the day), bank 1."
    ],
    [
     "12",
     "This joins each of the 3 actors to each of the 4 ovals, but an actor is joined only to his own cases."
    ]
   ],
   "a": 2
  },
  {
   "q": "In Figure 2 of the book, the arrow between Purchase Textbook and Enroll in Class is",
   "o": [
    [
     "dashed, labelled extend, pointing to Enroll in Class",
     "Correct. The extending case points to the case it adds to."
    ],
    [
     "dashed, labelled include, pointing to Purchase Textbook",
     "Enrolling does not always need a purchase, so it is not include, and the direction is reversed."
    ],
    [
     "solid, with no label and no arrow head",
     "A solid plain line joins an actor to a case, not two cases."
    ],
    [
     "dashed, labelled extend, pointing to Purchase Textbook",
     "The label is right but the direction is reversed: the arrow goes to the extended case."
    ]
   ],
   "a": 0
  },
  {
   "q": "Four cases in Figure 2 of the book include the same case. Which one?",
   "o": [
    [
     "Transfer Credits",
     "It has only plain lines to Student and Department, no dashed arrows."
    ],
    [
     "Add Student",
     "It is one of the four that include another case; its arrow leaves it."
    ],
    [
     "Enroll in Class",
     "It includes the shared case too, and it is extended by Purchase Textbook."
    ],
    [
     "Verify Identity",
     "Correct. Add Student, Enroll in Class, Change and View Student Information all include it."
    ]
   ],
   "a": 3
  },
  {
   "q": "A student draws \"Enter card number\" and \"Type the password\" as ovals in a shop’s use case diagram. What is the main mistake?",
   "o": [
    [
     "The names should be nouns, not verbs",
     "Case names are verb phrases such as Withdraw Cash, so the verbs are fine."
    ],
    [
     "They describe how, while the diagram shows only what",
     "Correct. They are steps of a case and belong to the scenario."
    ],
    [
     "They should be drawn as actors outside the box",
     "They are actions, not people or systems that use the shop."
    ],
    [
     "They should be joined by a dashed line to every actor",
     "Dashed arrows join two cases (include, extend), never a case and an actor."
    ]
   ],
   "a": 1
  },
  {
   "q": "A report case starts by itself at midnight every day. In the header of its scenario the trigger type is",
   "o": [
    [
     "External",
     "An external trigger comes from someone outside, such as a student clicking Submit."
    ],
    [
     "Precondition",
     "A precondition is a field of the footer, not a trigger type."
    ],
    [
     "Temporal",
     "Correct. The form has two types, External and Temporal, and here time starts the case."
    ],
    [
     "Outstanding",
     "Outstanding Issues is a footer field for open questions."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the scenario Change Student Information, which step comes directly after \"Changes are validated on the Web server\"?",
   "o": [
    [
     "Change Student Journal record is written.",
     "Correct. It is step 6, between validating (5) and updating the record (7)."
    ],
    [
     "Student record is updated on the Student Master.",
     "This is step 7; the journal record is written before it."
    ],
    [
     "Confirmation Web page is sent to the student.",
     "This is step 8, the last one of the main path."
    ],
    [
     "Student record is read and password is verified.",
     "This is step 2, near the beginning of the case."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement about the main path of a scenario is right?",
   "o": [
    [
     "It lists every error and how to handle it",
     "Handling errors is shown well by an activity diagram; the main path has none."
    ],
    [
     "It contains the steps of all the cases of the system",
     "A scenario describes one case only, not the whole system."
    ],
    [
     "It is written in the footer area after the assumptions",
     "The steps are the middle area, between the header and the footer."
    ],
    [
     "It has the steps performed as long as no errors are encountered",
     "Correct. These are the book’s words for the second area."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many diamonds and how many activities are in the lecture’s ATM activity diagram?",
   "o": [
    [
     "3 diamonds and 10 activities",
     "The number of activities is right, but 3 is the number of bars, not diamonds."
    ],
    [
     "2 diamonds and 10 activities",
     "Correct. The PIN and the funds are checked; the lanes hold 5, 2 and 3 activities."
    ],
    [
     "2 diamonds and 5 activities",
     "5 is only the Account Holder’s lane. The ATM has 2 more and the server 3 more."
    ],
    [
     "4 diamonds and 8 activities",
     "4 is the number of guards on the arrows: valid, invalid, sufficient, insufficient."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the book’s activity diagram of Change Student Information, which two activities run in parallel?",
   "o": [
    [
     "Logon System and Receive Web Form",
     "They are sequential: the form is received after the student logs on."
    ],
    [
     "Validate Changes and Display Error Message",
     "The message comes after the validation, and only when the data are invalid."
    ],
    [
     "Update Student Record and Create Change Student Journal Record",
     "Correct. They are between the fork bar and the join bar in the Mainframe lane."
    ],
    [
     "Enter Changes and Display Confirmation",
     "Entering is before the validation and the confirmation is the last activity."
    ]
   ],
   "a": 2
  },
  {
   "q": "When does the book say an activity diagram is NOT needed?",
   "o": [
    [
     "When the use case is simple",
     "Correct. It is also not needed when the change of state has to be modeled."
    ],
    [
     "When the flow of control is complex",
     "This is one of the four reasons to use it."
    ],
    [
     "When all scenarios need to be shown",
     "This is a reason to use it: each path through the decisions is a scenario."
    ],
    [
     "When there is a need to model workflow",
     "This is one of the four reasons to use it."
    ]
   ],
   "a": 0
  },
  {
   "q": "A diamond has three arrows going in and one going out. In the book’s words it is",
   "o": [
    [
     "a decision (branch)",
     "A decision has one arrow going in and several going out."
    ],
    [
     "a merge",
     "Correct. Merges show several events combining to form one event."
    ],
    [
     "a fork",
     "A fork is a bar, not a diamond, and it splits one event into several."
    ],
    [
     "a final state",
     "The final state is a black circle inside another circle."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a pharmacy activity diagram the lanes are Client, Pharmacist and Stock System. Where is \"Check quantity in the database\" drawn if the pharmacist only presses Search?",
   "o": [
    [
     "In the Client lane, because the client asked first",
     "A lane holds what its participant does, and the client does not check the quantity."
    ],
    [
     "On the border between two lanes",
     "An activity has one responsible participant, so it is inside one lane; only arrows cross."
    ],
    [
     "In the Pharmacist lane, next to Press Search",
     "The pharmacist’s activity is pressing Search; the check itself is done by the system."
    ],
    [
     "In the Stock System lane",
     "Correct. The system performs this function, so it will be coded there."
    ]
   ],
   "a": 3
  }
 ],
 "9": [
  {
   "q": "Messages from top to bottom: 1 open( ) User to App, 2 load( ) App to Server, 3 read( ) Server to Disk, 4 data( ) Disk to Server, 5 page( ) Server to App, 6 show( ) App to User, 7 log( ) App to Disk. How many links are in the communication diagram?",
   "o": [
    [
     "2",
     "There are more pairs than that: the App alone talks to three different objects."
    ],
    [
     "3",
     "This misses message 7: App and Disk talk directly, so they need their own link."
    ],
    [
     "7",
     "7 is the number of messages. Messages 1 and 6, for example, share one link."
    ],
    [
     "4",
     "Correct. User and App, App and Server, Server and Disk, App and Disk."
    ]
   ],
   "a": 3
  },
  {
   "q": "A communication diagram has 3: pay( ) Client to Shop, 1: order( ) Client to Shop, 2: price( ) Shop to Client. What is the order of the arrows in the sequence diagram from top to bottom?",
   "o": [
    [
     "order( ), price( ), pay( )",
     "Correct. The numbers 1, 2, 3 give the order, whatever the place in the picture."
    ],
    [
     "pay( ), order( ), price( )",
     "This is the order in which they are listed, not the order of their numbers."
    ],
    [
     "order( ), pay( ), price( )",
     "This puts the two arrows of the Client first, but price( ) is number 2."
    ],
    [
     "price( ), order( ), pay( )",
     "price( ) is the answer to order( ), and its number is 2, not 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "<pre>class A { protected int x; void f() { } }\nclass B extends A {\n  private int y;\n  public void f() { }\n}</pre>Which diagram of class B is right?",
   "o": [
    [
     "# x : int in the attributes, + void f( ) in the methods",
     "x is declared in A. B inherits it, but it is written in the box of A only, and y is missing."
    ],
    [
     "- y : int in the attributes, void f( ) in the methods",
     "f( ) in B is written with public, so it needs the plus sign."
    ],
    [
     "- y : int in the attributes, + void f( ) in the methods",
     "Correct. y is private, and the f( ) of B is public."
    ],
    [
     "+ y : int in the attributes, - void f( ) in the methods",
     "The two signs are exchanged: private is minus and public is plus."
    ]
   ],
   "a": 2
  },
  {
   "q": "A class box contains <code># code : int</code> in the middle and <code>int getCode( )</code> at the bottom. Which Java class matches?",
   "o": [
    [
     "<code>class P { private int code; int getCode( ) { return code; } }</code>",
     "The sign # is protected; private would be written with a minus."
    ],
    [
     "<code>class P { protected int code; int getCode( ) { return code; } }</code>",
     "Correct. # is protected, and the method has no sign, so it is default."
    ],
    [
     "<code>class P { protected int code; public int getCode( ) { return code; } }</code>",
     "A public method would have a plus sign in the box."
    ],
    [
     "<code>class P { int code; protected int getCode( ) { return code; } }</code>",
     "The modifiers are exchanged: # stands before the attribute, not the method."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the lecture’s ATM sequence diagram, which message goes from Account to Checking Account?",
   "o": [
    [
     "verify pin()",
     "This is message 4, and it goes from the ATM to the Account."
    ],
    [
     "Process Transaction()",
     "This is message 10, from the ATM to the Account."
    ],
    [
     "withdraw successful()",
     "This is the answer, message 12, from Checking Account back to Account."
    ],
    [
     "withdraw checking account()",
     "Correct. It is message 11, and the answer to it is message 12."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why is the box of : Transaction drawn lower than : Client in the slide’s sequence diagram?",
   "o": [
    [
     "It is created by message 1, so it does not exist before it",
     "Correct. The create arrow points at the box itself."
    ],
    [
     "It is less important than the client",
     "Height means time in this diagram, not importance."
    ],
    [
     "It is the parent class of the client",
     "A sequence diagram does not show inheritance; the class diagram does."
    ],
    [
     "It is destroyed before the client starts",
     "The destroy message is the last one, number 3, and it comes from the client."
    ]
   ],
   "a": 0
  },
  {
   "q": "Course and Exam are joined by a line with a filled diamond at Course. If the course is deleted",
   "o": [
    [
     "its exams stay and join another course",
     "That independence belongs to aggregation, the empty diamond."
    ],
    [
     "its exams are deleted too",
     "Correct. Filled diamond is composition: if the whole is deleted, all parts are deleted."
    ],
    [
     "the course is deleted only after its exams become parents",
     "Parents belong to inheritance, which is a triangle and not a diamond."
    ],
    [
     "nothing can be known from the diagram",
     "The filled diamond tells exactly this: the whole is responsible for the parts."
    ]
   ],
   "a": 1
  },
  {
   "q": "On an association line, Student has 1..* and Club has 0..1 at its end. Which sentence is right?",
   "o": [
    [
     "Each student has at least one club",
     "The end at Club is 0..1, so a student may have none."
    ],
    [
     "Each club has at most one student",
     "The end at Student is 1..*, so a club may have many."
    ],
    [
     "Each club has at least one student",
     "Correct. 1..* at the Student end means one or more students for each club."
    ],
    [
     "A student can have many clubs",
     "The largest value at the Club end is 1, so two clubs are not allowed."
    ]
   ],
   "a": 2
  },
  {
   "q": "According to the book, which connection is NOT allowed in a sequence diagram with class types?",
   "o": [
    [
     "Interface class directly to entity class",
     "Correct. Both must be connected through a control class."
    ],
    [
     "Interface class to control class",
     "This is required: all interface classes must be connected to a control class."
    ],
    [
     "Control class to entity class",
     "This is required too: entity classes are connected to a control class."
    ],
    [
     "Actor to interface class",
     "The actor uses the system through the interface class, so it is normal."
    ]
   ],
   "a": 0
  },
  {
   "q": "A window that contains a Web form for the user is, in the book’s types of classes,",
   "o": [
    [
     "an entity class",
     "An entity represents a real-world item such as a student or a course."
    ],
    [
     "a control class",
     "A control class coordinates the others; it is not what the user sees."
    ],
    [
     "an abstract class",
     "An abstract class is one that cannot be directly instantiated."
    ],
    [
     "a boundary (interface) class",
     "Correct. It is the means for users to work with the system."
    ]
   ],
   "a": 3
  },
  {
   "q": "Book Figure 9 writes <code>creditsCompleted: Decimal=0.0</code>. What is 0.0?",
   "o": [
    [
     "The multiplicity of the attribute",
     "Multiplicity is written at the ends of association lines."
    ],
    [
     "The return type of a method",
     "It is in the attributes part, and there are no parentheses."
    ],
    [
     "The initial value of the attribute",
     "Correct. The equal sign after the type gives the initial value."
    ],
    [
     "The only value the attribute can take",
     "Allowed values are written in curly brackets, such as {F,P,N}."
    ]
   ],
   "a": 2
  },
  {
   "q": "A student converts a sequence diagram of 6 messages and gets 5 numbers in the communication diagram. The likely mistake is that",
   "o": [
    [
     "he drew each object once",
     "Drawing each object once is the correct rule and does not lose messages."
    ],
    [
     "he did not number a return arrow",
     "Correct. In the exam every drawn arrow becomes one numbered message, returns included."
    ],
    [
     "he removed the lifelines and the X",
     "They must be removed; a communication diagram does not have them."
    ],
    [
     "he put two messages on one link",
     "Two or more messages may share a link, and each keeps its own number."
    ]
   ],
   "a": 1
  }
 ]
};
