// Computer Programming: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.cp = {
 "id": "cp",
 "name": "Computer Programming",
 "short": "Programming",
 "code": "CS102",
 "by": "Dr. Mona Lackousha, Prof. Dr. Sherif Mohram",
 "lectures": [
  {
   "n": 1,
   "title": "Computer Systems, Flowcharts and Pseudocode",
   "notes": [
    {
     "h": "Computer systems: input, process, output",
     "pts": [
      "A <b>computer</b> is a device that receives <b>input</b>, does <b>processing</b> on that input and then produces the <b>output</b>. The slide draws it as three boxes: Input → Process → Output.",
      "Every computer system is composed of multiple pieces of <b>hardware</b> and <b>software</b>.",
      "<b>Hardware</b> is the equipment, or the physical devices that make up a computer system. Hardware can be either <b>External</b> or <b>Internal</b>. For example: keyboard, hard disk, speakers.",
      "Of the slide's three examples, the keyboard and the speakers are external and the hard disk is internal ‡.",
      "Devices pictured on the slide: hard drive, monitor, keyboard, processor chip, mouse, CPU (the picture shows the whole case), speakers, CD-ROM drive, scanner, printer, DVD drive, floppy disk drive, zip drive, microphone, PC camera.",
      "<b>Software</b> is programs that control the computer system. It is a sequence of instructions, written to perform a specified task with a computer, written by various programming languages.",
      "There are <b>two types of software</b>: <b>System</b> and <b>Application</b> (table above). A common trap: the <b>compiler</b> is <b>system</b> software in this lecture."
     ],
     "table": [
      [
       "Type",
       "What it does",
       "Examples on the slide"
      ],
      [
       "System software",
       "Programs that allow the user to communicate with the computer",
       "O.S, device driver, compiler"
      ],
      [
       "Application software",
       "Programs that allow the user to do specific tasks",
       "Word / Excel / PowerPoint, photo editing software, video editing software"
      ]
     ]
    },
    {
     "h": "Programming languages: keywords, syntax and the three types",
     "pts": [
      "Programmers write programs in different languages. Some programmers work exclusively in one language; others know several and use the one that is best suited to the task at hand.",
      "Each programming language has a unique set of <b>keywords</b> (words that it understands) and <b>rules</b> for organizing program instructions.",
      "The instructions written using a programming language are called <b>program code</b> or <b>source program</b>. The rules are called <b>syntax</b>. Mistakes in a language's usage are <b>syntax errors</b>.",
      "Computer languages are divided into <b>three general types</b>: machine languages, assembly languages and high-level languages. Machine and assembly are <b>low-level</b> programming.",
      "<b>Assembler</b>: used to convert assembly language programs into machine code. The computer cannot understand assembly language directly. Slide figure: an assembly source file holding <code>add 2, 3, result</code> goes through the assembler and comes out as a machine-code file holding <code>1101101010011010</code>.",
      "High-level instructions are called <b>statements</b>. Their translation into machine code is done by another programming tool called an <b>interpreter</b> or <b>compiler</b>. Difference: a compiler translates the whole program before it runs; an interpreter translates and runs it statement by statement ‡.",
      "Popular high-level languages pictured under the title \"8 Easiest Programming Language\": C, C++, Java, PHP, Python, C#, HTML, JavaScript. (HTML is really a markup language that describes web pages, not a programming language ‡, but the slide lists it.)",
      "The picture comparing low and high level shows rows of 0s and 1s with a \"processing time\" bar near <b>fast</b> for low level, and readable code (<code>if (sale_price &gt; 2) { discount = 0.1 }</code>) with a bar near <b>slow</b> for high level. Low level suits the machine; high level suits the human."
     ],
     "table": [
      [
       "Type",
       "Level",
       "Key facts",
       "Turned into machine code by"
      ],
      [
       "Machine language",
       "Low",
       "Instructions are in the form of binary code (zeros and ones); the only language the computer knows",
       "Nothing needed"
      ],
      [
       "Assembly language",
       "Low",
       "Developed to make programming easy; the computer cannot understand it",
       "Assembler"
      ],
      [
       "High-level language",
       "High",
       "English-like, easy to learn and program; its instructions are called statements",
       "Compiler or interpreter"
      ]
     ]
    },
    {
     "h": "Worked example: the same instructions in assembly and in machine code",
     "pts": [
      "The slide shows two assembly instructions:<pre>add $s0, $s1, $s2\nsub $t0, $t3, $t5</pre>The first adds the values in s1 and s2 and puts the result in s0. The second subtracts t5 from t3 and puts the result in t0 ‡.",
      "Each one becomes a row of <b>32 bits</b> cut into six fields: op (6 bits), rs (5), rt (5), rd (5), shamt (5), funct (6). Check: 6 + 5 + 5 + 5 + 5 + 6 = 32.",
      "Read the fields: rs and rt are the two inputs, rd is where the result goes, and funct says which operation (<code>100000</code> = add, <code>100010</code> = sub) ‡.",
      "<b>Slide error ‡:</b> the slide prints the first row as rs <code>11110</code>, rt <code>01100</code>, rd <code>10010</code>, but its own hex value 0x02328020 gives rs <code>10001</code> (17 = s1), rt <code>10010</code> (18 = s2), rd <code>10000</code> (16 = s0). The table here has the correct bits. The second row is right.",
      "The lesson: nobody wants to write the 0s and 1s by hand. The assembler does it for assembly, and the compiler or interpreter does it for a high-level language."
     ],
     "table": [
      [
       "Instruction",
       "op",
       "rs",
       "rt",
       "rd",
       "shamt",
       "funct",
       "Hex"
      ],
      [
       "add $s0, $s1, $s2",
       "000000",
       "10001",
       "10010",
       "10000",
       "00000",
       "100000",
       "0x02328020"
      ],
      [
       "sub $t0, $t3, $t5",
       "000000",
       "01011",
       "01101",
       "01000",
       "00000",
       "100010",
       "0x016D4022"
      ]
     ]
    },
    {
     "h": "The seven programming steps",
     "pts": [
      "The slide draws them as a <b>circle</b>, so after maintenance the work starts again from understanding:<pre>1 Understand the problem\n2 Plan the logic\n3 Write the program (code)\n4 Translate the program into\n  machine language\n5 Test the program\n6 Put the program into production\n7 Maintain the program\n  (then back to 1)</pre>",
      "<b>1. Understand the problem.</b> The programmer writes programs to satisfy others' needs and provides services to users, so first understand what users want. A <b>well designed program</b>: steps might involve a <b>short</b> meeting. A <b>poorly designed program</b>: steps might take <b>many</b> meeting hours.",
      "<b>2. Plan the logic.</b> The programmer plans the program steps that lead from the available input to the desired output, using the logic tools: <b>flowcharts</b> and <b>pseudocode</b>. Language syntax is <b>not</b> a concern here.",
      "<b>3. Write the code.</b> Examples: C++, Java, Python, C#, C, FORTRAN, Pascal, Basic, etc. <b>Syntax</b> (correct spelling and punctuation) becomes a concern once the language is chosen. Experienced programmers combine planning and program coding in one step.",
      "<b>4. Translate the code.</b> There are many programming languages but the computer knows one: its machine language, consisting of many 1s and 0s. <b>Translator programs</b> (compilers or interpreters) change English-like high-level programming into low-level machine language. A <b>syntax error</b> appears when the translator cannot translate the code, and must be corrected to allow compilation to complete.",
      "<b>5. Test the program (simulation).</b> Requires entering of <b>sample data</b>. Select test data carefully. Error discovery may require changes to the <b>program logic</b> or to the actual object design.",
      "<b>6. Put the program into production.</b> The program is ready for organizational use. Time to implement can be short or long (depends on the program nature and size). Here you see whether it meets the user needs or not.",
      "<b>7. Maintain the program.</b> Maintenance is the process of making required changes. Reason: additional requirements of the end user that were not included in the original output specifications."
     ],
     "fig": [
      "cp-steps"
     ],
     "figAt": {
      "cp-steps": 0
     },
     "figH": {
      "cp-steps": "The seven steps go round in a circle"
     }
    },
    {
     "h": "Syntax errors and logic errors (asked in the finals)",
     "pts": [
      "<b>Syntax error</b>: a mistake in the language's usage (spelling or punctuation). The translator finds it in step 4, reports it, and the program does not compile until you fix it.",
      "<b>Logic error</b>: the steps themselves are wrong, so the program compiles and runs but gives a wrong result ‡. You discover it in step 5 by testing with sample data and comparing the output with the answer you worked out by hand.",
      "So logic errors are <b>harder</b> to find than syntax errors: nothing points at them. This is a True/False in the 2024/25 and 2025/26 finals.",
      "Example (ours): the average of 4, 8 and 9 is 21 / 3 = 7. Writing <code>num1 + num2 + num3 / 3</code> without parentheses divides only num3 and gives 4 + 8 + 3 = 15. No error message appears, because the syntax is fine."
     ],
     "table": [
      [
       "",
       "Syntax error",
       "Logic error ‡"
      ],
      [
       "What is wrong",
       "The spelling or punctuation of the language",
       "The plan: wrong formula, order or condition"
      ],
      [
       "Found by",
       "The translator (compiler or interpreter)",
       "You, by testing with sample data"
      ],
      [
       "Step",
       "4 Translate",
       "5 Test"
      ],
      [
       "Does it run?",
       "No, compilation cannot complete",
       "Yes, but the output is wrong"
      ],
      [
       "Easier to find?",
       "Yes",
       "No"
      ]
     ],
     "fig": [
      "cp-errors"
     ],
     "figAt": {
      "cp-errors": 3
     },
     "figH": {
      "cp-errors": "Three versions of one line: who catches the mistake?"
     }
    },
    {
     "h": "Flowchart: definition and symbols",
     "pts": [
      "A <b>flowchart</b> is a <b>graphical representation of an algorithm</b> with the help of different symbols, shapes and arrows. Programmers often use it as a <b>program-planning tool</b> to solve a problem. Its symbols are connected among them to indicate the flow of information and processing.",
      "An <b>algorithm</b> is a sequence of <b>unambiguous instructions</b> for solving a problem, that is, for obtaining a required output for any legitimate input in a <b>finite amount of time</b> (the course's lecture notes book).",
      "Learn the six symbols of the table by shape. Memory hook: <b>oval</b> opens and closes, <b>parallelogram</b> talks to the user, <b>rectangle</b> calculates, <b>diamond</b> asks.",
      "The lab chart shows the same six (named Direction of Flow, Start/Stop, Generic input/output, Process, Decision, Connector) and <b>two more</b>: <b>Document</b> (a rectangle with a wavy bottom edge) and <b>Permanent Database or file</b> (a box with curved sides).",
      "How we write shapes in the text charts below: <code>( )</code> oval, <code>/ /</code> parallelogram, <code>[ ]</code> rectangle, <code>&lt; &gt;</code> diamond. In the exam draw the real shapes.",
      "The general flowchart on the definition slide:<pre>        ( Start )\n            |\n            v\n        / Input /\n            |\n            v\n    [ Process Input ]\n            |\n +---------&gt;v\n |   &lt; Processed? &gt;-Yes-&gt;( End )\n |          | No\n |          v\n +---/ Manual Input /</pre>It takes input, processes it, then asks \"Processed?\". Yes ends. No asks for <b>manual input</b> (a box with a sloping top) and goes back to the question."
     ],
     "table": [
      [
       "Symbol",
       "Purpose",
       "Description"
      ],
      [
       "Arrow",
       "Flow line",
       "Used to indicate the flow of logic by connecting symbols"
      ],
      [
       "Oval",
       "Terminal (Stop/Start)",
       "Indicates the beginning and the end of processing"
      ],
      [
       "Parallelogram",
       "Input / Output",
       "Used for input (obtain new data) and output (record the result) operation"
      ],
      [
       "Rectangle",
       "Processing",
       "Used for arithmetic operations and data-manipulations"
      ],
      [
       "Diamond (exits yes and no)",
       "Decision",
       "Used to represent the operation in which there are two alternatives, true and false"
      ],
      [
       "Circle",
       "On-page connector",
       "Used to join different flow lines"
      ]
     ],
     "fig": [
      "cp-symbols"
     ],
     "figAt": {
      "cp-symbols": 2
     },
     "figH": {
      "cp-symbols": "Tap a shape: its name and its job"
     }
    },
    {
     "h": "Structure 1: sequence, with four flowcharts",
     "pts": [
      "The \"structured\" part of a flowchart contains three structures: <b>sequence, selection, repetition</b>. In <b>sequence</b> it is assumed that step n cannot be started until step n - 1 is completed.<pre>     ( Start )\n         |\n         v\n   [ Do Step A ]\n         |\n         v\n   [ Do Step B ]\n         |\n         v\n   [ Do Step C ]\n         |\n         v\n      ( End )</pre>",
      "<b>Example 1 (lecture and lab):</b> read two numbers from the user and print the addition of those numbers.<pre>       ( Start )\n           |\n           v\n     / Read n1, n2 /\n           |\n           v\n    [ Sum = n1 + n2 ]\n           |\n           v\n      / Print sum /\n           |\n           v\n        ( End )</pre>Trace: 2 and 3 print 5.",
      "<b>Example 2:</b> read the side of a square from the user and print the area.<pre>           ( Start )\n               |\n               v\n     / Output \"Enter the side\n        length of a square\" /\n               |\n               v\n         / Input Side /\n               |\n               v\n     [ Area = side * side ]\n               |\n               v\n         / Print area /\n               |\n               v\n            ( End )</pre>Trace: side 5 prints 25.",
      "<b>Example 3 (lecture and lab):</b> read three numbers from the user and print their average.<pre>           ( Start )\n               |\n               v\n / Output \"Enter three numbers\" /\n               |\n               v\n    / Input num1, num2, num3 /\n               |\n               v\n          [ average =\n      (num1+num2+num3)/3 ]\n               |\n               v\n        / Print average /\n               |\n               v\n            ( End )</pre>Keep the parentheses: without them only num3 is divided. Trace: 4, 8, 9 give 21 / 3 = 7.",
      "<b>Example 4:</b> input hours, minutes and seconds from the user and print the total duration in seconds (1 min is 60 sec, and 1 hr is 60 min, or 3600 sec).<pre>           ( Start )\n               |\n               v\n   / Output \"Enter hours,\n       minutes, and seconds\" /\n               |\n               v\n / Input hours, minutes, seconds /\n               |\n               v\n       [ Total seconds =\n         (hours*3600)\n       + (minutes*60)\n       + seconds ]\n               |\n               v\n     / Print Total seconds /\n               |\n               v\n            ( End )</pre>Trace: 1 h, 2 min, 3 s give 3600 + 120 + 3 = 3723.",
      "Same skeleton every time: Start, message, input, calculation, output, End. Messages, input and printing go in parallelograms; only the calculation goes in a rectangle."
     ],
     "fig": [
      "cp-seq"
     ],
     "figAt": {
      "cp-seq": 5
     },
     "figH": {
      "cp-seq": "Run the four sequence flowcharts with your own numbers"
     }
    },
    {
     "h": "Structure 2: selection",
     "pts": [
      "<b>Selection</b> is the choice of alternate paths (branches) depending on a possibility that may arise in the logical flow of the algorithm.<pre>           ( Start )\n               |\n               v\n  +-Yes--&lt; Condition? &gt;--No-+\n  |                         |\n  v                         v\n[ Process 1 ]     [ Process 2 ]\n  |                         |\n  +------------+------------+\n               |\n               v\n            ( End )</pre>",
      "Only <b>one</b> of the two processes runs, then both paths join again before the next step. Write Yes and No (or True and False) on the two exits, or the diamond has no meaning.",
      "<b>Bigger of two numbers.</b> The slides give this one only as pseudocode; this is our drawing of it:<pre>           ( Start )\n               |\n               v\n         / Read x, y /\n               |\n               v\n  +--Yes---&lt; x &gt; y? &gt;---No--+\n  |                         |\n  v                         v\n[ max = x ]         [ max = y ]\n  |                         |\n  +------------+------------+\n               |\n               v\n         / Print max /\n               |\n               v\n            ( End )</pre>Trace: 9 and 4 print 9; 4 and 9 print 9; 5 and 5 take the No path and print 5, which is still right.",
      "<b>More than two choices</b> (a grade, a day, a course name): use a <b>chain of diamonds</b>. Each No goes down to the next question, and the last No is the \"invalid\" message:<pre>&lt; = 1? &gt; Yes: / Output \"Math\" /\n   No: down\n&lt; = 2? &gt; Yes: / Output \"Physics\" /\n   No: down\n   ...\nlast No: / Output \"Invalid\" /\nall outputs join, then ( End )</pre>"
     ],
     "fig": [
      "cp-max"
     ],
     "figAt": {
      "cp-max": 2
     },
     "figH": {
      "cp-max": "Bigger of two numbers: which branch runs?"
     }
    },
    {
     "h": "Structure 3: repetition and the three loop flowcharts",
     "pts": [
      "<b>Repetition (looping)</b> is a piece of code that repeats again and again until some condition, called an <b>exit condition</b>, is met. It provides for repeated execution of part of the algorithm. Methods to implement loops: <b>For, While and Do While</b>.",
      "<b>While loop</b>: the question comes <b>first</b>.<pre>        ( Start )\n            |\n +---------&gt;v\n |   &lt; Condition? &gt;-False--+\n |          | True         |\n |          v              |\n |     [ Do Task ]         |\n |          |              |\n +----------+              v\n                        ( End )</pre>If the condition is False at the start, the task never runs (0 times).",
      "<b>Do While loop</b>: the task comes first and the question <b>last</b>, so the task runs <b>at least once</b>.<pre>        ( Start )\n            |\n +---------&gt;v\n |     [ Do Task ]\n |          |\n |          v\n +-True-&lt; Condition? &gt;\n            | False\n            v\n         ( End )</pre>",
      "<b>For loop</b>: initialization once, then test, body, update, and back to the <b>test</b> (not to the initialization).<pre>            |\n            v\n[ Initialization Expression ]\n            |\n +---------&gt;v\n | &lt; Test Condition &gt;-false-+\n |          | true          |\n |          v               |\n |   [ for Loop Body ]      |\n |          |               |\n |          v               |\n |  [ Update Expression ]   |\n |          |               |\n +----------+               v\n                Loop Terminates</pre>",
      "In all three drawings <b>true repeats and false leaves</b>. A loop always has an arrow going back up; a selection never does."
     ],
     "table": [
      [
       "Loop",
       "Where is the test?",
       "Fewest runs of the body"
      ],
      [
       "While",
       "Top, before the task",
       "0"
      ],
      [
       "Do While",
       "Bottom, after the task",
       "1"
      ],
      [
       "For",
       "Top, after the initialization",
       "0"
      ]
     ],
     "fig": [
      "cp-loops"
     ],
     "figAt": {
      "cp-loops": 4
     },
     "figH": {
      "cp-loops": "While, Do While, For: how many times does the body run?"
     }
    },
    {
     "h": "Worked example: the passenger survey flowchart",
     "pts": [
      "<b>Question:</b> design a flowchart for a program that reads the type of passenger for a survey: S for Senior, A for Adult, C for Child. All other values are ignored, apart from Z which ends the process. (It came back as a whole midterm Question 1, with the C++ program.)",
      "<b>The slide's flowchart, step by step</b> (the arrow ← means \"takes the value\"):<pre>(1) ( START )\n(2) [ Senior ← 0\n      Adult  ← 0\n      Child  ← 0 ]\n(3) / INPUT Type /\n(4) &lt; Is Type = \"S\" ? &gt;\n     Yes: [ Senior ← Senior + 1 ]\n          back to (3)\n     No:  down to (5)\n(5) &lt; Is Type = \"A\" ? &gt;\n     Yes: [ Adult ← Adult + 1 ]\n          back to (3)\n     No:  down to (6)\n(6) &lt; Is Type = \"C\" ? &gt;\n     Yes: [ Child ← Child + 1 ]\n          back to (3)\n     No:  down to (7)\n(7) &lt; Is Type = \"Z\" ? &gt;\n     No:  back to (3)\n     Yes: down to (8)\n(8) / OUTPUT \"Seniors \", Senior\n      OUTPUT \"Adults \", Adult\n      OUTPUT \"Children \", Child /\n(9) ( END )</pre>",
      "<b>Three things to notice:</b> (1) the counters start at 0 <b>before</b> the loop; (2) every path except Z = Yes goes back to INPUT Type, so a new value is read each time; (3) the output is after the loop, so it prints once.",
      "<b>Trace</b> (table) with inputs S, A, x, S, Z: the x fails all four questions and is ignored. Output: Seniors 2, Adults 1, Children 0."
     ],
     "table": [
      [
       "Input",
       "Goes to",
       "Senior",
       "Adult",
       "Child"
      ],
      [
       "(start)",
       "counters set",
       "0",
       "0",
       "0"
      ],
      [
       "S",
       "Senior + 1",
       "1",
       "0",
       "0"
      ],
      [
       "A",
       "Adult + 1",
       "1",
       "1",
       "0"
      ],
      [
       "x",
       "ignored",
       "1",
       "1",
       "0"
      ],
      [
       "S",
       "Senior + 1",
       "2",
       "1",
       "0"
      ],
      [
       "Z",
       "output, End",
       "2",
       "1",
       "0"
      ]
     ],
     "fig": [
      "cp-survey"
     ],
     "figAt": {
      "cp-survey": 3
     },
     "figH": {
      "cp-survey": "Run the passenger survey letter by letter"
     }
    },
    {
     "h": "A method that works for every flowchart question",
     "pts": [
      "Every midterm Question 1 so far asks for a flowchart plus the C++ program (10 of 20 marks). We built this method from the lecture's examples; use it in this order.",
      "<b>Step 1. Underline three things</b> in the question: what comes in (reads, inputs, takes), what goes out (prints, displays, outputs) and the rule between them. Give each value a variable name.",
      "<b>Step 2. Choose the structure</b> from the words. Only a formula: <b>sequence</b>. \"If\", \"greater than\", \"according to the table\", \"error message\": <b>selection</b>. \"50 numbers\", \"until\", \"ends the process\", \"try again\": <b>repetition</b>. Many questions mix them.",
      "<b>Step 3. If there is a counter or a sum</b>, set it to 0 in a rectangle before the loop.",
      "<b>Step 4. Draw top to bottom</b>: oval Start; parallelogram for each message and input; rectangle for each calculation; diamond for each question, with Yes and No written on its two exits; parallelogram for the result; oval End.",
      "<b>Step 5. Test it with a trace table</b>: one normal value, one on the boundary (175, 50, 0) and one invalid. Every path must reach End, and every loop must change something so it can stop.",
      "<b>Step 6. Copy it to code</b>, one shape at a time, with the table above. The C++ words are explained in Lectures 2, 4 and 5.",
      "<b>Practice (ours):</b> read marks until -1 is entered and print how many are 50 or more. In: mark. Out: count. Words \"until\" and \"50 or more\": repetition with a selection inside.<pre>(1) ( Start )\n(2) [ count = 0 ]\n(3) / Input mark /\n(4) &lt; mark = -1 ? &gt;\n     Yes: go to (7)\n     No:  down to (5)\n(5) &lt; mark &gt;= 50 ? &gt;\n     Yes: [ count = count + 1 ]\n          then to (6)\n     No:  straight to (6)\n(6) go back to (3)\n(7) / Print count /\n(8) ( End )</pre>",
      "The same plan as <b>pseudocode</b>:<pre>Step 1: Begin\nStep 2: SET count = 0\nStep 3: READ mark\nStep 4: WHILE mark is not -1 DO\n          IF mark &gt;= 50 THEN\n            INCREMENT count\n          ENDIF\n          READ mark\n        ENDWHILE\nStep 5: PRINT count\nStep 6: Stop</pre>Trace 70, 50, 20, -1: count goes 1, 2, 2, then the loop stops and prints <b>2</b>. The boundary value 50 is counted because the test is &gt;=."
     ],
     "table": [
      [
       "Shape",
       "Pseudocode",
       "C++"
      ],
      [
       "Oval",
       "Begin / Stop",
       "int main() { ... return 0; }"
      ],
      [
       "Parallelogram, input",
       "READ x",
       "cin &gt;&gt; x;"
      ],
      [
       "Parallelogram, output",
       "PRINT x",
       "cout &lt;&lt; x;"
      ],
      [
       "Rectangle",
       "SET, COMPUTE",
       "sum = a + b;"
      ],
      [
       "Diamond, paths join below",
       "IF ... THEN ... ELSE ... ENDIF",
       "if (...) ... else ..."
      ],
      [
       "Diamond, arrow back up",
       "WHILE ... ENDWHILE",
       "while (...) { ... }"
      ]
     ],
     "fig": [
      "cp-views"
     ],
     "figAt": {
      "cp-views": 8
     },
     "figH": {
      "cp-views": "One plan, three languages: tap a shape and find its line"
     }
    },
    {
     "h": "Pseudocode: definition, guidelines and sequence examples",
     "pts": [
      "<b>Pseudocode</b> (pronounced sue-doe-code) is an English-like representation used by programmers to plan the logical steps for solving a programming problem. It is a methodology that allows the programmer to represent the implementation of an algorithm. Lab wording: a kind of structured English for describing algorithms.",
      "<b>Pseudo</b> is a prefix that means <b>FALSE</b>, and to code a program means to put it in a programming language, so pseudocode simply means <b>false code</b>. It has <b>no syntax</b> like any of the programming languages and thus <b>can't be compiled or interpreted</b> by the computer.",
      "<b>Basic guidelines:</b> (1) Do not use language specific commands in your statements. (2) Write only one task/statement per line. (3) Capitalize keywords.",
      "<b>Sequence</b> in pseudocode: write one action after another, each action on a line by itself, and all actions aligned with the same indent. The table has the common action keywords.",
      "<b>Sum of two numbers.</b> Lecture version:<pre>Start\nRead n1,n2\nSet sum=n1+n2\nPrint sum\nEnd</pre>Lab version, with numbered steps:<pre>Step1: Begin\nStep2: Set variables n1, n2\nStep3: Read n1,n2\nStep4: Compute sum= n1+n2\nStep5: Print sum\nStep6: End</pre>",
      "<b>Area of a square:</b><pre>Step 1: Begin\nStep 2: Declare variable side.\nStep 3: Read variable side.\nStep 4: area= side * side.\nStep 5: print area\nStep 6: Stop</pre>",
      "<b>Average of 3 numbers:</b><pre>Step 1: Begin\nStep 2: Declare variables\n        num1, num2, num3.\nStep 3: Read variables\n        num1, num2, num3.\nStep 4: sum= num1+ num2+ num3\nStep 5: avg=sum/3.0\nStep 6: print avg\nStep 7: Stop</pre>The lab writes the same steps with \"Set variables\", \"Calculate\" and \"End\". Why 3.0 and not 3: in C++ a whole number divided by 3 loses the fraction (Lecture 3).",
      "<b>Total duration in seconds:</b><pre>Step 1: Begin\nStep 2: DECLARE Hours, Minutes,\n        Seconds, TotalSeconds\nStep 3: OUTPUT \"Enter the number\n        of hours:\"\nStep 4: INPUT Hours\nStep 5: OUTPUT \"Enter the number\n        of minutes:\"\nStep 6: INPUT Minutes\nStep 7: OUTPUT \"Enter the number\n        of seconds:\"\nStep 8: INPUT Seconds\nStep 9: TotalSeconds &lt;-\n        (Hours * 3600)\n        + (Minutes * 60) + Seconds\nStep 10: OUTPUT \"Total number of\n         seconds is \", TotalSeconds\nStep 11: Stop</pre>Each input has its own message before it. The sign <code>&lt;-</code> means \"takes the value\"."
     ],
     "table": [
      [
       "Job",
       "Keywords"
      ],
      [
       "Input",
       "READ, OBTAIN, GET"
      ],
      [
       "Output",
       "PRINT, DISPLAY, SHOW"
      ],
      [
       "Compute",
       "COMPUTE, CALCULATE, DETERMINE"
      ],
      [
       "Initialize",
       "SET, INIT"
      ],
      [
       "Add one",
       "INCREMENT"
      ]
     ]
    },
    {
     "h": "Pseudocode for selection: IF-THEN-ELSE and CASE",
     "pts": [
      "<b>IF-THEN-ELSE</b> is a decision (selection) in which a choice is made between <b>two</b> alternative courses of action by the use of four keywords: IF, THEN, ELSE and ENDIF.<pre>IF condition THEN\n  sequence 1\nELSE\n  sequence 2\nENDIF</pre>",
      "The ELSE keyword and \"sequence 2\" are <b>optional</b>. If the condition is true, sequence 1 is performed, otherwise sequence 2 is performed.",
      "<b>Example: bigger of two numbers.</b> Clean version:<pre>Step 1: Begin\nStep 2: Declare variables x,y,max.\nStep 3: Read variables x,y.\nStep 4: IF x &gt; y THEN\n          max = x\n        ELSE\n          max = y\n        ENDIF\n        Print max\nStep 5: Stop</pre><b>Slide error ‡:</b> the slide also writes \"print max\" inside the first branch, and again after the IF, so when x &gt; y it prints the answer <b>twice</b> (x = 9, y = 4 prints 9 and 9). Print once, after the IF.",
      "<b>CASE</b> indicates a <b>multiway branch</b> based on conditions that are <b>mutually exclusive</b> (only one of them can be true). Four keywords: CASE, OF, OTHERS and ENDCASE, and conditions are used to indicate the various alternatives.",
      "The general form of CASE:<pre>CASE expression OF\n  condition 1 : sequence 1\n  condition 2 : sequence 2\n  ...\n  condition n : sequence n\n  OTHERS:\n    default sequence\nENDCASE</pre>The OTHERS sentence with its default sequence is <b>optional</b>. Conditions are normally <b>numbers or characters</b> indicating the value of \"expression\".",
      "<b>Example: course name.</b> Take a course number and output the corresponding course name (1 Math, 2 Physics, 3 Biology, 4 Chemistry, 5 English):<pre>Step 1: Begin\nStep 2: Output \"Enter the course\n        number\".\nStep 3: Input Courseno.\nStep 4: case Courseno of\n          1: output \"Math\"\n          2: output \"Physics\"\n          3: output \"Biology\"\n          4: output \"Chemistry\"\n          5: output \"English\"\n          Otherwise\n            Output \"Invalid course\n                    number\"\n        Endcase\nStep 5: Stop</pre>Trace: 3 prints Biology; 8 prints Invalid course number. The slide writes Otherwise here where the general form says OTHERS: same job.",
      "<b>IF or CASE?</b> Ranges and comparisons (height &gt;= 175) need IF. One variable compared with a list of exact values (1, 2, 3 or S, A, C) suits CASE."
     ]
    },
    {
     "h": "Pseudocode for repetition: WHILE, REPEAT-UNTIL and FOR",
     "pts": [
      "<b>WHILE</b> specifies a loop with a test at the <b>top</b>. Its beginning and ending are indicated by two keywords, WHILE and ENDWHILE.<pre>WHILE condition\n  sequence\nENDWHILE</pre>The loop is entered only if the condition is true. The sequence is performed for each iteration. At the conclusion of each iteration the condition is evaluated, and the loop continues as long as the condition is <b>true</b>.",
      "<b>REPEAT-UNTIL</b> is similar to the WHILE loop except that the test is performed at the <b>bottom</b> of the loop instead of at the top. Two keywords, REPEAT and UNTIL.<pre>REPEAT\n  sequence\nUNTIL condition</pre>So the sequence runs at least once, and the loop <b>stops when the condition becomes true</b> ‡ (the opposite of WHILE).",
      "<b>Slide error ‡:</b> the newer slides say REPEAT-UNTIL differs from \"DO.. WHILE\" by testing at the bottom. DO WHILE also tests at the bottom (see its flowchart); the comparison is with <b>WHILE</b>, as the 2023-2024 slides write. The real difference from do while: do while repeats while true, REPEAT repeats until true.",
      "<b>FOR</b> is a specialized construct for iterating a <b>specific number of times</b>, often called a <b>\"counting\" loop</b>. Two keywords, FOR and ENDFOR.<pre>FOR iteration bounds\n  sequence\nENDFOR</pre>",
      "The same job in all three (ours), printing 1 2 3:<pre>SET n = 1\nWHILE n &lt;= 3\n  PRINT n\n  INCREMENT n\nENDWHILE</pre><pre>SET n = 1\nREPEAT\n  PRINT n\n  INCREMENT n\nUNTIL n &gt; 3</pre><pre>FOR n = 1 TO 3\n  PRINT n\nENDFOR</pre>WHILE and UNTIL carry <b>opposite</b> conditions: n &lt;= 3 and n &gt; 3.",
      "<b>Example: Tall or Short.</b> Take the height from the user; display Tall if it is greater than or equal to 175 and Short if less than 175. Height can't be zero or less.<pre>Step 1: Begin\nStep 2: DECLARE Height\nStep 3: OUTPUT \"Enter the height\"\nStep 4: INPUT Height\nStep 5: WHILE Height &lt;= 0 DO\n          OUTPUT \"Invalid Height.\n                  Try again.\"\n          INPUT Height\n        ENDWHILE\nStep 6: IF Height &gt;= 175 THEN\n          OUTPUT \"Tall\"\n        ELSE\n          OUTPUT \"Short\"\n        ENDIF\nStep 7: Stop</pre>",
      "This is the <b>validation pattern</b>: WHILE the value is wrong, show a message and read again. Trace 0, -5, 175: two \"Invalid Height. Try again.\" messages, then Tall (175 is on the boundary and counts as Tall).",
      "INPUT Height <b>inside</b> the loop is essential. Without it Height never changes, the condition stays true and the loop never ends."
     ],
     "fig": [
      "cp-height"
     ],
     "figAt": {
      "cp-height": 6
     },
     "figH": {
      "cp-height": "Tall or Short: follow the pseudocode line by line"
     }
    },
    {
     "h": "From the lecture notes book: two more symbols, PERFORM, and why high-level",
     "pts": [
      "The course also has a printed <b>lecture notes book</b> (2023/2024). Most of it repeats the slides. This part and the next one hold what it adds to this lecture. None of the papers we have asks for it directly, but its exercises look like the midterm's Question 1.",
      "The book lists <b>seven</b> flowchart symbols. Five are the slides' own shapes; the <b>two new</b> ones are the off-page connector and the predefined process (table). It does not count the arrow as a symbol.",
      "General rule: a flowchart has a <b>single entry</b> and a <b>single exit</b> point. Program logic has three patterns: <b>sequence, decision and repetition</b>.",
      "If the arrows would cross, use <b>connectors in numbered pairs</b>: the logic flows into a small circle marked 3 and continues from the other circle marked 3.",
      "<b>Careful with the words:</b> the book calls the loop that tests <b>first</b> \"do while\" and the loop that tests <b>after</b> the body \"do until\" (performed at least once). In <b>C++</b>, <code>do…while</code> tests at the <b>end</b>. In the exam follow the C++ meaning from Lecture 5.",
      "More pseudocode words: <code>READ data FROM source</code> and <code>WRITE data TO destination</code>. A block of steps that repeats gets one name and is called with <b>PERFORM</b>:<pre>IF hours_worked &gt; 40 THEN\n  PERFORM overtime_pay\nELSE\n  PERFORM regular_pay\nENDIF</pre>You may pass it parameters: <code>PERFORM randomizer USING RANGE 0, 100</code>. This is the idea of functions (Lecture 8).",
      "The purpose of pseudocode: a <b>bridge</b> between the logic of the design and the real program. It is the text form of a flowchart.",
      "Assembly has two problems: even a simple goal needs <b>a great many instructions</b>, and the instructions <b>differ from one processor to another</b>. High-level languages solve both: the compiler writes the machine instructions, and the language is <b>independent of the hardware</b>."
     ],
     "table": [
      [
       "New symbol",
       "Shape",
       "Purpose"
      ],
      [
       "Off-page connector",
       "A small box with a pointed bottom",
       "The logic continues on a <b>different page</b> (the circle continues on the same page)"
      ],
      [
       "Predefined process",
       "A rectangle with a double line on each side",
       "A predefined process or subroutine, such as a function"
      ]
     ]
    },
    {
     "h": "Worked problems from the lecture notes book: sorting, maximum and minimum",
     "pts": [
      "<b>Swap two values:</b> you need a third box, <code>temp</code>. Without it the first value is lost.<pre>temp = a\na = b\nb = temp</pre>",
      "<b>Example 1: sort three numbers in ascending order.</b> Copy them to a, b, c, then compare neighbours: a with b, b with c, then a with b <b>again</b>.<pre>READ x, y, z\na = x\nb = y\nc = z\nIF a &gt; b THEN\n  swap a and b\nENDIF\nIF b &gt; c THEN\n  swap b and c\nENDIF\nIF a &gt; b THEN\n  swap a and b\nENDIF\nDISPLAY a, b, c</pre>",
      "<b>Trace</b> with 9, 4, 7 is in the table. After the second IF the <b>largest</b> is in c. The third IF is needed when the smallest came last: 9, 7, 4 becomes 7, 9, 4, then 7, 4, 9, then 4, 7, 9.",
      "In the flowchart each IF is a <b>diamond</b>: True goes to a rectangle with the three swap lines and comes back to the main line, False goes straight down. The book's drawing repeats the first swap (A and B) in all three boxes and displays only A and B; the pseudocode above is the correct version ‡.",
      "<b>Example 3: sort four numbers</b> A, B, C, D. Five comparisons in this order, each followed by a swap if true:<pre>IF A &gt; B THEN swap A, B\nIF C &gt; D THEN swap C, D\nIF A &gt; C THEN swap A, C\nIF B &gt; D THEN swap B, D\nIF B &gt; C THEN swap B, C\nDISPLAY A, B, C, D</pre>After the first four, A is the smallest and D is the largest; the last one orders the middle pair. With 8, 3, 6, 1: 3 8 6 1, then 3 8 1 6, then 1 8 3 6, then 1 6 3 8, then <b>1 3 6 8</b>.",
      "<b>Examples 4 and 5: maximum (A) and minimum (B) of X, Y, Z</b> with nested IF:<pre>READ X, Y, Z\nIF X &gt; Y THEN\n  IF Y &gt; Z THEN\n    A = X : B = Z\n  ELSE\n    IF X &gt; Z THEN\n      A = X : B = Y\n    ELSE\n      A = Z : B = Y\n    ENDIF\n  ENDIF\nELSE\n  IF X &gt; Z THEN\n    A = Y : B = Z\n  ELSE\n    IF Y &gt; Z THEN\n      A = Y : B = X\n    ELSE\n      A = Z : B = X\n    ENDIF\n  ENDIF\nENDIF\nDISPLAY A, B</pre>",
      "<b>Trace</b> with 5, 2, 9: 5 &gt; 2 true; 2 &gt; 9 false; 5 &gt; 9 false, so A = 9 and B = 2. We tried all the orders, equal numbers included, for the three algorithms and every result was right."
     ],
     "table": [
      [
       "Step",
       "a",
       "b",
       "c"
      ],
      [
       "Start: 9, 4, 7",
       "9",
       "4",
       "7"
      ],
      [
       "a &gt; b? 9 &gt; 4 true, swap",
       "4",
       "9",
       "7"
      ],
      [
       "b &gt; c? 9 &gt; 7 true, swap",
       "4",
       "7",
       "9"
      ],
      [
       "a &gt; b? 4 &gt; 7 false",
       "4",
       "7",
       "9"
      ]
     ]
    }
   ],
   "cards": [
    [
     "What is a computer?",
     "A device that receives input, does processing on that input and then produces the output."
    ],
    [
     "Hardware: definition and its two kinds",
     "The equipment, or the physical devices that make up a computer system. It can be external or internal. Examples: keyboard, hard disk, speakers."
    ],
    [
     "Software: definition",
     "Programs that control the computer system: a sequence of instructions, written to perform a specified task with a computer, in various programming languages."
    ],
    [
     "System software versus application software",
     "System: allows the user to communicate with the computer (O.S, device driver, compiler). Application: allows the user to do specific tasks (Word, Excel, PowerPoint, photo and video editing)."
    ],
    [
     "Keywords, syntax, source program, syntax error",
     "Keywords: words the language understands. Syntax: its rules for organizing instructions. Source program (program code): the instructions written in the language. Syntax error: a mistake in the language's usage."
    ],
    [
     "The three general types of computer languages",
     "Machine languages and assembly languages (low level), and high-level languages."
    ],
    [
     "Machine language",
     "Instructions are in the form of binary code (zeros and ones). It is the only language the computer knows."
    ],
    [
     "Assembler",
     "Converts assembly language programs into machine code, because the computer cannot understand assembly language."
    ],
    [
     "High-level language",
     "English-like, easy to learn and program. Its instructions are called statements. A compiler or an interpreter translates it into machine code."
    ],
    [
     "The seven programming steps in order",
     "1 Understand the problem, 2 Plan the logic, 3 Write the code, 4 Translate the code, 5 Test the program, 6 Put the program into production, 7 Maintain the program."
    ],
    [
     "The two logic planning tools",
     "Flowcharts and pseudocode. Language syntax is not a concern while planning."
    ],
    [
     "Syntax error versus logic error",
     "Syntax error: wrong use of the language; the translator reports it and compilation cannot complete. Logic error: the program runs but the result is wrong; you find it only by testing with sample data, so it is harder to find. ‡"
    ],
    [
     "Maintenance: what and why",
     "The process of making required changes, due to additional requirements of the end user that were not included in the original output specifications."
    ],
    [
     "Flowchart: definition",
     "A graphical representation of an algorithm with the help of different symbols, shapes and arrows. Used as a program-planning tool."
    ],
    [
     "The six flowchart symbols",
     "Arrow = flow line. Oval = terminal (start/stop). Parallelogram = input/output. Rectangle = processing. Diamond = decision. Circle = on-page connector."
    ],
    [
     "The three structures of flowcharts and pseudocode",
     "Sequence (one step after another), selection (choice of alternate paths), repetition (looping until an exit condition is met)."
    ],
    [
     "While, do while, for: where is the test?",
     "While: test at the top, body may run 0 times. Do while: test at the bottom, body runs at least once. For: initialization once, then test, body, update, and back to the test."
    ],
    [
     "Pseudocode: definition",
     "An English-like representation used by programmers to plan the logical steps for solving a programming problem. Pseudo means false, so it is false code: no syntax, cannot be compiled or interpreted."
    ],
    [
     "The three basic guidelines for pseudocode",
     "1 Do not use language specific commands in your statements. 2 Write only one task/statement per line. 3 Capitalize keywords."
    ],
    [
     "Common action keywords of pseudocode",
     "Input: READ, OBTAIN, GET. Output: PRINT, DISPLAY, SHOW. Compute: COMPUTE, CALCULATE, DETERMINE. Initialize: SET, INIT. Add one: INCREMENT."
    ],
    [
     "IF-THEN-ELSE versus CASE",
     "IF: a choice between two alternatives (IF, THEN, ELSE, ENDIF; ELSE is optional). CASE: a multiway branch on mutually exclusive conditions, normally numbers or characters (CASE, OF, OTHERS, ENDCASE; OTHERS is optional)."
    ],
    [
     "WHILE, REPEAT-UNTIL and FOR in pseudocode",
     "WHILE ... ENDWHILE: test at the top, continues while the condition is true. REPEAT ... UNTIL: test at the bottom, stops when the condition is true. FOR ... ENDFOR: a counting loop, a specific number of times."
    ],
    [
     "Algorithm (lecture notes book)",
     "A sequence of unambiguous instructions for solving a problem: it obtains a required output for any legitimate input in a finite amount of time."
    ],
    [
     "Predefined process and off-page connector",
     "Predefined process: a rectangle with double side lines, for a ready process or subroutine. Off-page connector: a small box with a pointed bottom, the logic continues on a different page."
    ]
   ],
   "qa": [
    [
     "Design a Flowchart, Pseudo code and C++ Code to calculate the area of square and rectangle. Given: Area of Square = Length*Length, Area of Rectangle = Length*Width.",
     "We read the side of the square and the length and width of the rectangle as separate inputs. (The Lab 2 solution reads only Length and Width and uses Length as the side of the square; both are right.) Flowchart from top to bottom: (1) oval Start; (2) parallelogram Input side; (3) rectangle squareArea = side * side; (4) parallelogram Input length, width; (5) rectangle rectArea = length * width; (6) parallelogram Print squareArea, rectArea; (7) oval End. Pseudocode: Step 1: Begin. Step 2: DECLARE side, length, width, squareArea, rectArea. Step 3: READ side. Step 4: COMPUTE squareArea = side * side. Step 5: READ length, width. Step 6: COMPUTE rectArea = length * width. Step 7: PRINT squareArea, rectArea. Step 8: Stop. Trace: side 4, length 5, width 3 print 16 and 15. The C++ program for this assignment is in Lecture 2.",
     "Lab 1 assignment"
    ],
    [
     "Design a flowchart and pseudocode for a program that reads two numbers from user and print the addition of those numbers.",
     "Flowchart: oval Start, parallelogram Read n1, n2, rectangle Sum = n1 + n2, parallelogram Print sum, oval End, joined by arrows. Pseudocode: Step 1: Begin. Step 2: Set variables n1, n2. Step 3: Read n1, n2. Step 4: Compute sum = n1 + n2. Step 5: Print sum. Step 6: End. It is a pure sequence: no diamond, because there is no question to ask. Trace: 2 and 3 print 5.",
     "Lecture example and Lab 1"
    ],
    [
     "Write a pseudocode, which takes a course number as input and outputs the corresponding course name (1 Math, 2 Physics, 3 Biology, 4 Chemistry, 5 English).",
     "Step 1: Begin. Step 2: OUTPUT \"Enter the course number\". Step 3: INPUT Courseno. Step 4: CASE Courseno OF, 1: OUTPUT \"Math\", 2: OUTPUT \"Physics\", 3: OUTPUT \"Biology\", 4: OUTPUT \"Chemistry\", 5: OUTPUT \"English\", OTHERS: OUTPUT \"Invalid course number\", ENDCASE. Step 5: Stop. Write each condition on its own line. CASE fits because one variable is compared with a list of exact values and only one can match. Trace: 2 prints Physics, 9 prints Invalid course number.",
     "Lecture example"
    ],
    [
     "Write a pseudocode to take height from the user and the program displays Tall if the height is greater than or equal to 175 and Short if less than 175. Height can't be zero or less.",
     "Step 1: Begin. Step 2: DECLARE Height. Step 3: OUTPUT \"Enter the height\". Step 4: INPUT Height. Step 5: WHILE Height <= 0 DO, OUTPUT \"Invalid Height. Try again.\", INPUT Height, ENDWHILE. Step 6: IF Height >= 175 THEN OUTPUT \"Tall\" ELSE OUTPUT \"Short\" ENDIF. Step 7: Stop. The loop checks the input (repetition), then the IF decides (selection). Trace: 0 gives the invalid message, then 160 prints Short; 175 prints Tall.",
     "Lecture example"
    ],
    [
     "List the seven programming steps and say what happens in each.",
     "1 Understand the problem: find out what the users want. 2 Plan the logic: plan the steps from the available input to the desired output with flowcharts and pseudocode; syntax is not a concern. 3 Write the code in a chosen language, with correct syntax. 4 Translate the code into machine language with a compiler or an interpreter; syntax errors must be corrected here. 5 Test the program with carefully selected sample data; errors may require changes to the program logic. 6 Put the program into production: it is ready for organizational use. 7 Maintain the program: make required changes due to additional requirements of the end user."
    ],
    [
     "Compare machine, assembly and high-level languages.",
     "Machine language: instructions in binary code (zeros and ones); low level; the only language the computer knows, so it needs no translation. Assembly language: developed to make programming easy, for example add $s0, $s1, $s2; low level; the computer cannot understand it, so an assembler converts it into machine code. High-level language: English-like, easy to learn and program, for example C++, Java and Python; its instructions are called statements; a compiler or an interpreter translates it into machine code."
    ],
    [
     "Draw and explain the six flowchart symbols.",
     "Flow line (arrow): indicates the flow of logic by connecting symbols. Terminal (oval): indicates the beginning and the end of processing. Input/Output (parallelogram): used for input (obtain new data) and output (record the result). Processing (rectangle): used for arithmetic operations and data manipulations. Decision (diamond): represents the operation in which there are two alternatives, true and false. On-page connector (circle): used to join different flow lines."
    ],
    [
     "What are the three structures of an algorithm? Explain each one.",
     "Sequence: step n cannot be started until step n - 1 is completed. Selection: the choice of alternate paths (branches) depending on a possibility that may arise in the logical flow of the algorithm; IF-THEN-ELSE for two alternatives, CASE for many. Repetition (looping): a piece of code that repeats again and again until some condition, called an exit condition, is met; For, While and Do While."
    ],
    [
     "Why are logic errors harder to find than syntax errors? Give an example.",
     "A syntax error stops the translation, and the compiler or interpreter reports it, so you know that it exists. A program with a logic error is translated and runs normally, but its result is wrong; nothing reports it, so you must test with sample data and compare with a hand calculation ‡. Example: the average written as num1 + num2 + num3 / 3 gives 15 for 4, 8 and 9 instead of 7, with no error message."
    ],
    [
     "Compare WHILE, REPEAT-UNTIL and FOR in pseudocode.",
     "WHILE ... ENDWHILE: the test is at the top; the loop continues as long as the condition is true; the body may run zero times. REPEAT ... UNTIL: the test is at the bottom; the body runs at least once; the loop stops when the condition becomes true ‡. FOR ... ENDFOR: iterates a specific number of times and is often called a counting loop. Example for printing 1 to 3: WHILE n <= 3, or REPEAT ... UNTIL n > 3, or FOR n = 1 TO 3."
    ],
    [
     "Explain two benefits of higher-level programming languages over assembler code.",
     "1. Fewer instructions: one high-level statement does the work of many assembly instructions, because the compiler writes the machine instructions for us.\n2. Independence of the hardware: the same program can be compiled for different processors, while assembly must be rewritten for each processor.\nThey are also closer to human language, so they are easier to read and correct.",
     "Lecture notes book, Chapter 1 exercise 1"
    ],
    [
     "Draw a flowchart and write pseudocode that finds the sum of a finite arithmetic series for a given number. Example: reads 5, output is 15 (5+4+3+2+1).",
     "Pseudocode:\nSET sum = 0\nREAD n\nWHILE n > 0\n  sum = sum + n\n  n = n - 1\nENDWHILE\nPRINT sum\nFlowchart: oval Start; rectangle sum = 0; parallelogram Read n; diamond n > 0; Yes goes to the rectangle sum = sum + n, n = n - 1 and back to the diamond; No goes to the parallelogram Print sum, then oval End.\nTrace for 5: 5, 9, 12, 14, 15.",
     "Lecture notes book, Chapter 1 exercise 4a"
    ],
    [
     "Using S = 7z^4 + z^2 - 1, write an algorithm that reads the value of z and finds S.",
     "Pseudocode:\nREAD z\nS = 7*z*z*z*z + z*z - 1\nPRINT S\nFlowchart: Start (oval), Read z (parallelogram), S = 7*z*z*z*z + z*z - 1 (rectangle), Print S (parallelogram), End (oval). It is a pure sequence, with no diamond.\nExample: z = 2 gives 7*16 + 4 - 1 = 115.",
     "Lecture notes book, Chapter 1 exercise 4b"
    ],
    [
     "Write pseudocode that performs n multiplications of a given number. Example: number = 2, n = 5, output 32 (2 x 2 x 2 x 2 x 2).",
     "READ number, n\nSET result = 1\nFOR i = 1 TO n\n  result = result * number\nENDFOR\nPRINT result\nThe result must start from 1, not 0: anything multiplied by 0 stays 0. Trace: 2, 4, 8, 16, 32.",
     "Lecture notes book, Chapter 1 exercise 4c"
    ],
    [
     "Find the biggest and the smallest value from a series of numbers, for example 2, 70, 14, 15, -1, 70.",
     "READ count\nREAD x\nbig = x\nsmall = x\nFOR i = 2 TO count\n  READ x\n  IF x > big THEN big = x ENDIF\n  IF x < small THEN small = x ENDIF\nENDFOR\nPRINT small, big\nFor the example: smallest = -1, biggest = 70. Start big and small from the first number, not from 0: a series of only negative numbers would give a wrong biggest value.",
     "Lecture notes book, Chapter 1 exercise 4d"
    ]
   ],
   "quiz": [
    {
     "q": "Which of these is <b>system</b> software?",
     "o": [
      [
       "Microsoft Word",
       "Word lets the user do a specific task (writing documents), so the lecture lists it under application software."
      ],
      [
       "A photo editing program",
       "Photo editing software is one of the slide's examples of application software, because it does one specific task."
      ],
      [
       "A compiler",
       "Correct. The slide lists O.S, device driver and compiler as system software."
      ],
      [
       "A video editing program",
       "Video editing software helps the user finish a specific task, so it is application software on the slide."
      ]
     ],
     "a": 2
    },
    {
     "q": "The rules for organizing program instructions in a programming language are called:",
     "o": [
      [
       "Syntax",
       "Correct. The lecture calls these rules syntax, and breaking them gives a syntax error."
      ],
      [
       "Source program",
       "The source program is the set of instructions you write with the language, not the rules that they follow."
      ],
      [
       "Statements",
       "Statements are the individual instructions of a high-level language; the rules decide how to write them."
      ],
      [
       "Keywords",
       "Keywords are the words that the language understands. They are a separate part from the rules."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which tool converts an assembly language program into machine code?",
     "o": [
      [
       "Interpreter",
       "An interpreter translates high-level languages. The slides use it only for English-like programs."
      ],
      [
       "Compiler",
       "A compiler translates a high-level language into machine code; assembly has its own translator."
      ],
      [
       "Device driver",
       "A device driver is system software that lets the computer work with a device; it does not translate programs."
      ],
      [
       "Assembler",
       "Correct. The assembler takes the assembly source file and produces the machine-code file."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which programming step comes directly after \"Write the code\"?",
     "o": [
      [
       "Test the program",
       "Testing is step 5. The program must be translated first, otherwise there is nothing that can run."
      ],
      [
       "Translate the code into machine language",
       "Correct. The order is 3 write, 4 translate, 5 test."
      ],
      [
       "Plan the logic",
       "Planning is step 2, before the code is written, using flowcharts and pseudocode."
      ],
      [
       "Put the program into production",
       "Production is step 6, after the program has been translated and tested."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which symbol holds the step <code>average = (num1+num2+num3)/3</code>?",
     "o": [
      [
       "Parallelogram",
       "The parallelogram is for input and output, such as Input num1, num2, num3 or Print average."
      ],
      [
       "Diamond",
       "The diamond asks a question with two answers. This step asks nothing, it calculates."
      ],
      [
       "Rectangle",
       "Correct. The rectangle is the processing symbol, used for arithmetic operations and data manipulations."
      ],
      [
       "Oval",
       "The oval is the terminal symbol: it only marks the start and the end of processing."
      ]
     ],
     "a": 2
    },
    {
     "q": "Pseudocode can be compiled if its keywords are written in capital letters.",
     "o": [
      [
       "True",
       "Capitalizing keywords is a writing guideline for humans; no compiler accepts pseudocode, whatever its letters are."
      ],
      [
       "False",
       "Correct. Capital keywords only make it easier to read. Pseudocode has no syntax, so the computer cannot compile or interpret it."
      ]
     ],
     "a": 1
    },
    {
     "q": "The total-seconds flowchart is given hours = 2, minutes = 5, seconds = 30. What does it print?",
     "o": [
      [
       "7235",
       "This is 7200 + 5 + 30: the minutes were added without multiplying them by 60."
      ],
      [
       "7530",
       "Correct. 2*3600 + 5*60 + 30 = 7200 + 300 + 30 = 7530."
      ],
      [
       "25230",
       "This is 7200 + 18000 + 30: the minutes were multiplied by 3600 instead of 60."
      ],
      [
       "450",
       "This is 120 + 300 + 30: the hours were multiplied by 60 instead of 3600."
      ]
     ],
     "a": 1
    },
    {
     "q": "A decision symbol in a flowchart has two alternatives, true and false.",
     "o": [
      [
       "True",
       "Correct. The table describes the diamond as the operation in which there are two alternatives, true and false."
      ],
      [
       "False",
       "The diamond always leaves by one of two labelled exits. A choice among many values is drawn as several diamonds in a chain."
      ]
     ],
     "a": 0
    },
    {
     "q": "The passenger survey flowchart reads: A, S, K, A, C, A, Z. What does it output?",
     "o": [
      [
       "Seniors 1, Adults 2, Children 1",
       "There are three A values in the list (first, fourth and sixth), so Adults cannot be 2."
      ],
      [
       "Seniors 1, Adults 3, Children 2",
       "Children would be 2 only if K were counted as C, but K fails every question and is ignored."
      ],
      [
       "Seniors 0, Adults 3, Children 1",
       "The second value is S, so Senior is increased once and cannot stay 0."
      ],
      [
       "Seniors 1, Adults 3, Children 1",
       "Correct. One S, three A, one C; K is ignored and Z ends the loop."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which structure always runs its task <b>at least once</b>?",
     "o": [
      [
       "While loop",
       "The while loop tests before the task, so a false condition at the start means zero runs."
      ],
      [
       "Do while loop",
       "Correct. In its flowchart Do Task comes before the condition, so the task runs once before any question."
      ],
      [
       "For loop",
       "The for loop tests right after the initialization, so its body can be skipped completely."
      ],
      [
       "Selection (one branch)",
       "A branch runs only when the question leads to it, so a given branch may not run at all."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which pseudocode keyword means \"add one\"?",
     "o": [
      [
       "INCREMENT",
       "Correct. The slide lists \"Add one: INCREMENT\"."
      ],
      [
       "DETERMINE",
       "DETERMINE belongs to the compute group with COMPUTE and CALCULATE, for any calculation."
      ],
      [
       "INIT",
       "INIT, like SET, gives a variable its first value; it does not add anything."
      ],
      [
       "OBTAIN",
       "OBTAIN is an input keyword with READ and GET; it brings a new value from the user."
      ]
     ],
     "a": 0
    },
    {
     "q": "The Tall/Short pseudocode receives the heights 0, -5, 175 in this order. What appears, apart from the first prompt?",
     "o": [
      [
       "One invalid message, then Short",
       "Both 0 and -5 are zero or less, so the message appears for each of them; and 175 is not less than 175."
      ],
      [
       "Two invalid messages, then Short",
       "The messages are right, but the test is Height &gt;= 175 and 175 is equal to 175, so the answer is not Short."
      ],
      [
       "Two invalid messages, then Tall",
       "Correct. 0 and -5 fail the check one after the other, then 175 &gt;= 175 is true."
      ],
      [
       "Three invalid messages",
       "The loop stops as soon as the height is above zero, and 175 is above zero, so there is no third message."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is printed for x = 9 and y = 4?<pre>READ x, y\nIF x &gt; y THEN\n  max = x\n  PRINT max\nELSE\n  max = y\nENDIF\nPRINT max</pre>",
     "o": [
      [
       "9 twice",
       "Correct. The first PRINT is inside the true branch and the second is after ENDIF, so both run."
      ],
      [
       "9 once",
       "This would need only one PRINT on the true path, but there is another PRINT after ENDIF that always runs."
      ],
      [
       "9 then 4",
       "max = y is in the ELSE part, which is skipped because 9 &gt; 4 is true, so 4 is never printed."
      ],
      [
       "4 once",
       "This is the smaller number; it would be stored in max only if x &gt; y were false."
      ]
     ],
     "a": 0
    },
    {
     "q": "The machine instruction on the slide has the fields op 6, rs 5, rt 5, rd 5, shamt 5 and funct 6 bits. How long is one instruction?",
     "o": [
      [
       "26 bits",
       "This leaves out one of the two 6-bit fields (op or funct); both belong to the instruction."
      ],
      [
       "30 bits",
       "This treats all six fields as 5 bits, but op and funct have 6 bits each."
      ],
      [
       "32 bits",
       "Correct. 6 + 5 + 5 + 5 + 5 + 6 = 32, which is also the 8 hex digits written beside it."
      ],
      [
       "36 bits",
       "This treats all six fields as 6 bits, but the four middle fields have 5 bits each."
      ]
     ],
     "a": 2
    },
    {
     "q": "What does this pseudocode print?<pre>SET n = 1\nREPEAT\n  PRINT n\n  INCREMENT n\nUNTIL n &gt; 4</pre>",
     "o": [
      [
       "1 2 3",
       "After printing 3, n becomes 4 and 4 &gt; 4 is false, so the loop runs one more time."
      ],
      [
       "1 2 3 4",
       "Correct. After printing 4, n becomes 5; 5 &gt; 4 is true, so the loop stops."
      ],
      [
       "1 2 3 4 5",
       "n reaches 5 but the test comes before the next PRINT and ends the loop, so 5 is not printed."
      ],
      [
       "1",
       "This reads UNTIL as WHILE: 2 &gt; 4 is false, and UNTIL keeps repeating as long as its condition is false."
      ]
     ],
     "a": 1
    },
    {
     "q": "A syntax error must be corrected before the compilation can complete.",
     "o": [
      [
       "True",
       "Correct. The lecture says syntax errors appear when the translator cannot translate the code and must be corrected to allow compilation to complete."
      ],
      [
       "False",
       "The program that runs in spite of an error is the one with a logic error. With a syntax error there is no translated program to run."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which of these is <b>not</b> one of the basic guidelines for pseudocode?",
     "o": [
      [
       "Capitalize keywords",
       "This is guideline 3 on the slide, so it is a real guideline: READ, IF, ENDWHILE and so on."
      ],
      [
       "Write one task per line",
       "This is guideline 2 on the slide: write only one task or statement per line."
      ],
      [
       "Avoid language specific commands",
       "This is guideline 1 on the slide: do not use language specific commands in your statements."
      ],
      [
       "End every line with a semicolon",
       "Correct. Semicolons are syntax of languages such as C++, and pseudocode has no syntax."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the course-name pseudocode (1 Math, 2 Physics, 3 Biology, 4 Chemistry, 5 English), the user enters 6. What is the output?",
     "o": [
      [
       "English",
       "English belongs only to 5. CASE looks for the exact value; it does not take the nearest one."
      ],
      [
       "Math",
       "Math belongs to 1. CASE does not start again from the first choice after the last one."
      ],
      [
       "Nothing is printed",
       "Nothing would appear only if the optional default part were missing, but this example has Otherwise."
      ],
      [
       "Invalid course number",
       "Correct. 6 matches none of the five conditions, so the Otherwise part runs."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the lecture notes book, which flowchart symbol is a rectangle with a <b>double line on each side</b>?",
     "o": [
      [
       "Off-page connector",
       "That is a small box with a pointed bottom. It says the logic continues on a different page."
      ],
      [
       "Process",
       "A process is a plain rectangle, with single lines, for calculations and data changes."
      ],
      [
       "Terminator",
       "The terminator is the oval that marks the beginning and the end of the flowchart."
      ],
      [
       "Predefined process",
       "Correct. It stands for a process that is already defined, such as a subroutine or a function."
      ]
     ],
     "a": 3
    },
    {
     "q": "The algorithm that sorts three numbers does three checks: a &gt; b, then b &gt; c, then a &gt; b, with a swap when true. With a = 6, b = 5, c = 2, what is the order after the <b>second</b> check?",
     "o": [
      [
       "5, 2, 6",
       "Correct. The first check gives 5, 6, 2; the second swaps 6 and 2 and gives 5, 2, 6. The third check will finish the job."
      ],
      [
       "2, 5, 6",
       "This is the final result, after the third check has swapped 5 and 2."
      ],
      [
       "5, 6, 2",
       "This is the order after the first check only: b &gt; c has not been tested yet."
      ],
      [
       "6, 2, 5",
       "This swaps b and c without doing the first check, a &gt; b, before it."
      ]
     ],
     "a": 0
    },
    {
     "q": "Logic errors are easier to find than syntax errors.",
     "o": [
      [
       "True",
       "It is the opposite: the compiler points at a syntax error for you, but it says nothing about a logic error."
      ],
      [
       "False",
       "Correct. Syntax errors are found by the translator, which refuses to compile. Logic errors appear only when you test the program with sample data and study the output (L1, Programming Steps 4 and 5)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2024/25"
    },
    {
     "q": "Flow chart shows the steps representing an algorithm using various shapes of boxes.",
     "o": [
      [
       "True",
       "Correct. A flowchart is the graphical representation of an algorithm with the help of different symbols, shapes and arrows (L1, Plan the logic)."
      ],
      [
       "False",
       "This matches the lecture definition. The tool that uses English-like text instead of shapes is pseudocode."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Exam 2022/23 First Term"
    }
   ]
  },
  {
   "n": 2,
   "title": "C++ Basics: Variables, Data Types and Input / Output",
   "notes": [
    {
     "h": "Introduction to C++ programming",
     "pts": [
      "<b>Program</b>: used to describe the <b>set of written instructions created by the programmer</b>.",
      "The instructions written in the <b>high-level language</b> are <b>automatically translated by a compiler</b>.",
      "<b>Program instructions</b> are stored and processed by the computer as a sequence of <b>binary digits (1's and 0's)</b> called <b>machine code</b>.",
      "C++ is a very popular language for <b>performance-critical applications that rely on speed</b>.",
      "C++ is one of the most popular languages utilized with: <b>(1)</b> design web browsers, <b>(2)</b> medical applications, <b>(3)</b> embedded systems, <b>(4)</b> design O.S., <b>(5)</b> design compilers."
     ]
    },
    {
     "h": "The first program, line by line",
     "pts": [
      "The best way to start learning a programming language is by writing a program. The first one:<pre>// printing a line of text.\n#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\ncout &lt;&lt; \"Hello World!\";\nreturn 0;\n}</pre>Output: <code>Hello World!</code>",
      "The six parts in order: 1. Comments, 2. Load <code>&lt;iostream&gt;</code>, 3. Declare namespace, 4. main, 5. Print \"Hello World!\", 6. Exit (return 0).",
      "<b><code>return</code></b> is a way to exit a function. <b><code>return 0</code></b>, in this case, means that the program <b>terminated successfully</b>.",
      "<b>All statements must end with a semicolon ;</b> The <code>#include</code> line and the <code>int main ( )</code> line do not take one.",
      "The labs and one slide write <code>void main()</code>. Standard C++ needs <code>int main()</code>: g++ refuses the void form with the error \"::main must return int\", although Visual Studio accepts it ‡. Write <code>int main()</code> and <code>return 0;</code> in the exam."
     ],
     "table": [
      [
       "Line",
       "What it means (Lecture 2 and Lab 1)"
      ],
      [
       "<code>// printing a line of text.</code>",
       "A comment. Comments are written between /* and */ or following a //."
      ],
      [
       "<code>#include &lt;iostream&gt;</code>",
       "Includes the contents of the file &lt;iostream&gt;, which includes input/output operations (such as printing to the screen). Lines beginning with # are instructions to the compiler’s preprocessor: \"what follows is a file name, find that file and insert its contents right here\"."
      ],
      [
       "<code>using namespace std;</code>",
       "All the elements of the standard C++ library are declared within a namespace, the namespace with the name std. The lab adds: it avoids problems with other libraries which may also use these names."
      ],
      [
       "<code>int main ( )</code>",
       "main is where program execution begins. C++ programs contain one or more functions, one of which must be main. The keyword int to its left indicates that main \"returns\" an integer (whole number) value."
      ],
      [
       "<code>{   }</code>",
       "A left brace { begins the body of every function and a right brace } ends it."
      ],
      [
       "<code>cout &lt;&lt; \"Hello World!\";</code>",
       "Prints the string of characters contained between the quotation marks."
      ],
      [
       "<code>return 0;</code>",
       "Exits the function; 0 means the program terminated successfully."
      ]
     ],
     "fig": [
      "cp-firstprog"
     ],
     "figAt": {
      "cp-firstprog": 1
     },
     "figH": {
      "cp-firstprog": "The six parts of the first program"
     }
    },
    {
     "h": "Comments",
     "pts": [
      "A comment is a <b>message to everyone who reads the source program</b> and is used to <b>document source code</b>. It makes the program more readable and eye catching.",
      "It is a <b>non executable statement</b> in C++ and is <b>always neglected by the compiler</b>. So a commented <code>cout</code> line prints <b>nothing</b>.",
      "Comments can be written <b>anywhere and any number of times</b>, and they <b>do not increase the size of the executable file</b>.",
      "If you write comments <b>without</b> the characters <code>//</code>, <code>/*</code> or <code>*/</code>, the compiler takes them as if they were C++ expressions, most likely causing one or several error messages when you compile.",
      "<b>1. Single line comment</b>: starts with <code>//</code> and the <b>end of the line</b> is the end of the comment.",
      "<b>2. Multiple line comment (block comment)</b>: starts with <code>/*</code> and ends with <code>*/</code>. If you forget <code>*/</code>, g++ stops with \"unterminated comment\" ‡.",
      "Slide example with both kinds:<pre>/* my second program in C++\nwith more comments */\n#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\ncout &lt;&lt; \"Hello World! \";\n// prints Hello World!\ncout &lt;&lt; \"I'm a C++ program\";\n// prints I'm a C++ program\nreturn 0;\n}</pre>Output on one line, because nothing asks for a new line: <code>Hello World! I'm a C++ program</code>",
      "The other slide example is a screenshot from an old compiler (Turbo C++): <code>// Input two numbers</code> is its single line comment and the three lines \"Enter two number / add these number / and store in sum\" between <code>/*</code> and <code>*/</code> are its multi line comment. Its <code>iostream.h</code>, <code>conio.h</code>, <code>clrscr()</code> and <code>getch()</code> are old style; do not copy them into a modern program ‡."
     ]
    },
    {
     "h": "Variables and the 6 naming rules",
     "pts": [
      "<b>Variable</b> is a <b>name given to a memory location whose contents can be changed during program execution</b>. It holds one value at a time: a new value replaces the old one.",
      "Each variable should be given a <b>unique name called identifier</b>.",
      "The slide figure: memory cells with addresses such as 0x127e and 0x130e. The variable names are <code>num1</code> (holds 65) and <code>num2</code> (holds 100). The <b>L-value</b> is the memory address; the <b>R-value</b> is the value within the memory (65).",
      "<b>Rule 1.</b> C++ is a <b>\"case sensitive\"</b> language: an identifier written in capital letters is not equivalent to another one with the same name but written in small letters. <code>Sum</code> and <code>sum</code> are two variables.",
      "<b>Rule 2.</b> Variable names must be <b>one word</b>. The name can contain letters, digits and single underscores <code>_</code> only.",
      "<b>Rule 3.</b> Variable names <b>don't contain spaces or special characters</b>: (#, *, ?, -, @, !, $, %, &amp;).",
      "<b>Rule 4.</b> Variable names must <b>begin with a letter</b>. They can also begin with an <b>underscore</b> <code>_</code>. Never a digit.",
      "<b>Rule 5.</b> Variable names can't be one of the <b>reserved key words</b>.",
      "<b>Rule 6.</b> Variable names should have some <b>appropriate meaning</b>."
     ]
    },
    {
     "h": "Reserved words, and the valid / not valid exercise",
     "pts": [
      "Reserved words examples on the slide (24): <code>int</code>, <code>float</code>, <code>double</code>, <code>string</code>, <code>short</code>, <code>long</code>, <code>for</code>, <code>while</code>, <code>if</code>, <code>break</code>, <code>default</code>, <code>do</code>, <code>case</code>, <code>return</code>, <code>cout</code>, <code>continue</code>, <code>goto</code>, <code>char</code>, <code>const</code>, <code>void</code>, <code>false</code>, <code>class</code>, <code>cin</code>, <code>new</code>.",
      "The slide exercise is solved in the table: <b>7 valid names and 7 not valid</b>. For each not valid name, write the rule it breaks.",
      "Strictly, <code>cin</code>, <code>cout</code> and <code>string</code> are names from the standard library, not keywords of the language ‡. The course lists them as reserved, so answer <b>not valid</b> for <code>cin</code>."
     ],
     "table": [
      [
       "Name",
       "Valid or not",
       "Why"
      ],
      [
       "<code>area</code>",
       "Valid",
       "letters only"
      ],
      [
       "<code>Modern_Acadmy</code>",
       "Valid",
       "letters and an underscore"
      ],
      [
       "<code>w234</code>",
       "Valid",
       "begins with a letter, then digits"
      ],
      [
       "<code>Ahmed</code>",
       "Valid",
       "a capital letter is allowed"
      ],
      [
       "<code>A3</code>",
       "Valid",
       "begins with a letter"
      ],
      [
       "<code>A_3</code>",
       "Valid",
       "letter, underscore, digit"
      ],
      [
       "<code>Temp?</code>",
       "Not valid",
       "special character ?"
      ],
      [
       "<code>10rate</code>",
       "Not valid",
       "begins with a digit"
      ],
      [
       "<code>ModernAcadmy</code>",
       "Valid",
       "one word, letters only"
      ],
      [
       "<code>W#d</code>",
       "Not valid",
       "special character #"
      ],
      [
       "<code>1233</code>",
       "Not valid",
       "begins with a digit (it is a number)"
      ],
      [
       "<code>cin</code>",
       "Not valid",
       "reserved word in the course list"
      ],
      [
       "<code>Modern-Acadmy</code>",
       "Not valid",
       "special character - (the minus sign)"
      ],
      [
       "<code>int</code>",
       "Not valid",
       "reserved word"
      ]
     ],
     "fig": [
      "cp-namecheck"
     ],
     "figAt": {
      "cp-namecheck": 1
     },
     "figH": {
      "cp-namecheck": "Check any name against the rules"
     }
    },
    {
     "h": "Declaring and initializing variables",
     "pts": [
      "A <b>declaration</b> is a statement that provides the <b>name of the variable and its data type</b>. General form: <code>Data_type Variable_name;</code> for example <code>int a;</code>.",
      "<b>Optionally</b> you can <b>initialize</b> the variable (give it a first value) in the same line: <code>int a = 2;</code>.",
      "If you do not initialize it, the variable contains an <b>unknown value</b> until it is assigned a value. This unknown value is commonly called <b>garbage</b>.",
      "The RAM figure. <b>Step 1</b>, declaring two variables: <code>int a;</code> <code>int b;</code> and the RAM table shows \"Memory reserved\" beside a and b. <b>Step 2</b>, assigning values: <code>a=2;</code> <code>b=3;</code> and the table shows 2 and 3.",
      "Several variables of one type go in one statement, separated by <b>commas</b>: <code>int n1, n2, sum;</code>. Writing <code>int n1; n2;</code> is an error, because the first semicolon ends the declaration and n2 is never declared.",
      "A variable must be declared before it is used, and with exactly the same letters: after <code>int Total = 9;</code> the line <code>cout &lt;&lt; total;</code> does not compile."
     ],
     "fig": [
      "cp-ram"
     ],
     "figAt": {
      "cp-ram": 3
     },
     "figH": {
      "cp-ram": "What happens in the RAM, line by line"
     }
    },
    {
     "h": "Basic C++ data types",
     "pts": [
      "The lecture lists six types: <code>int</code>, <code>char</code>, <code>bool</code>, <code>float</code>, <code>double</code>, <code>string</code>. Learn the description, the range and one example of each from the table.",
      "<b>char takes single quotes, string takes double quotes</b>: <code>char ch = 'a';</code> but <code>string s = \"white\";</code>. Swapping them does not compile.",
      "<b>bool</b> has only two values: <b>1 (true)</b> or <b>0 (false)</b>. <code>cout</code> prints them as 1 and 0.",
      "For a number with a fraction use <code>float</code> (about 7 digits) or <code>double</code> (about 15 digits). Both are <b>floating</b> types. An <code>int</code> drops the fraction: <code>int a = 3.99;</code> stores 3 ‡.",
      "Types do <b>not</b> all take the same storage. On our computers: char and bool 1 byte, int and float 4 bytes, double 8 bytes ‡.",
      "The lab table says the same in other words. <b>String</b>: alphanumeric characters (hello world, Alice, Bob123). <b>Integer</b>: whole numbers (7, 12, 999). <b>Float</b>: number with a decimal point (3.15, 9.06, 00.13). <b>Character</b>: encoding text numerically (97 in ASCII is a lower case 'a'). <b>Boolean</b>: representing logical values (TRUE, FALSE). In C++ code write them small: <code>true</code>, <code>false</code> ‡."
     ],
     "table": [
      [
       "Keyword",
       "Description",
       "Range"
      ],
      [
       "<code>int</code>",
       "Integer number. Example: <code>int raduis;</code>",
       "signed: -2147483648 to 2147483647; unsigned: 0 to 4294967295"
      ],
      [
       "<code>char</code>",
       "Single character such as 'a', 'A', '$'. Example: <code>char ch = 'a';</code>",
       "(no range on the slide)"
      ],
      [
       "<code>bool</code>",
       "Boolean value. It can take one of two integer values: 1 (true) or 0 (false). Example: <code>bool status;</code>",
       "true or false"
      ],
      [
       "<code>float</code>",
       "Real number that has a fractional part. Example: <code>float PI = 3.14;</code>",
       "+/- 3.4e +/- 38 (~7 digits)"
      ],
      [
       "<code>double</code>",
       "Double precision floating point number.",
       "+/- 1.7e +/- 308 (~15 digits)"
      ],
      [
       "<code>string</code>",
       "Sequence of characters, such as words or sentences. Example: <code>string sentence = \"this is string\";</code>",
       "(no range on the slide)"
      ]
     ],
     "fig": [
      "cp-sixtypes"
     ],
     "figAt": {
      "cp-sixtypes": 0
     },
     "figH": {
      "cp-sixtypes": "Tap a type: example, size and range"
     }
    },
    {
     "h": "Scope of variables: global and local",
     "pts": [
      "A variable can be either of <b>global</b> or <b>local</b> scope.",
      "<b>Global variable</b>: a variable declared in the <b>main body of the source code, outside all functions</b>.",
      "<b>Local variable</b>: one declared <b>within the body of a function or a block</b>. A block is the code between { and }.",
      "Example ‡:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint g = 5;     // global\nint main()\n{\nint x = 2;     // local to main\ncout &lt;&lt; g + x; // prints 7\nreturn 0;\n}</pre>g is global because it is written above main; x is local because it is inside main.",
      "A local variable is known only inside its own block. <code>{ int k = 3; } cout &lt;&lt; k;</code> gives the error \"k was not declared in this scope\" ‡."
     ],
     "fig": [
      "cp-globloc"
     ],
     "figAt": {
      "cp-globloc": 3
     },
     "figH": {
      "cp-globloc": "Which variables are known on this line?"
     }
    },
    {
     "h": "Constants with const",
     "pts": [
      "<b>Constants</b> refer to <b>fixed values that the program may not alter</b>.",
      "The <code>const</code> keyword declares a constant with a specific data type:<pre>const Data_type Constant_name\n      = Constant_value;</pre>",
      "<b>A constant must be initialized in its declaration</b>, and nothing can be assigned to it later.",
      "The slide's wrong program:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ()\n{\nconst int x; // Error 1\nx = 7;       // Error 2\nreturn 0;\n}</pre>It has <b>2 errors</b>: (1) x must be initialized; (2) cannot modify a const object. Correct: <code>const int x = 7;</code>. The final 2020/21 asked this same mistake."
     ],
     "table": [
      [
       "Declaration",
       "Right or wrong"
      ],
      [
       "<code>const int a = 10;</code>",
       "Right. Declares a constant named a of type int."
      ],
      [
       "<code>const float PI = 3.14;</code>",
       "Right. Declares a constant named PI of type float."
      ],
      [
       "<code>const string name = \"Ahmed\";</code>",
       "Right. Declares a constant named name of type string. (The slide forgets the semicolon ‡.)"
      ],
      [
       "<code>const int var;</code>",
       "Wrong: no value is given."
      ],
      [
       "<code>const int var; var = 5;</code>",
       "Wrong: the value comes too late."
      ],
      [
       "<code>const int var = 5;</code>",
       "Right."
      ]
     ]
    },
    {
     "h": "Escape sequences",
     "pts": [
      "Escape sequences are used to <b>represent certain special characters</b>. They consist of <b>two or more characters</b>: the first is the backslash <code>\\</code>, called the <b>\"Escape character\"</b>, and the remaining characters determine the interpretation.",
      "Two are examined almost every year: <code>\\n</code> goes to a new line, <code>\\t</code> is the horizontal tab that moves the cursor by a number of spaces.",
      "The compiler reads the backslash with the next character, even in the middle of a word. <code>cout &lt;&lt; \"Red\\nGreen\\tBlue\";</code> prints Red on the first line, then Green, a tab, and Blue on the second.",
      "To print a real backslash write it twice: <code>cout &lt;&lt; \"C:\\\\new\\\\table\";</code> prints <code>C:\\new\\table</code>. With single backslashes, <code>\\n</code> and <code>\\t</code> would eat the letters n and t.",
      "The slide's long example (the text is one long line in the program):<pre>cout &lt;&lt; \"This will be followed by\n a newline \\n and after this I want\n a horizontal tab \\t. Now here I want\n a backslash \\\\ and I want to write\n this word in \\\" double quotes \\\" and\n this in \\' single quotes \\'. Let us\n see if all this works correctly \\?\n Okay\\by\";</pre>Screen: a new line after \"newline\", a wide gap at the tab, then one \\, the quotes and the ?. The end <code>Okay\\by</code> shows <b>Okay</b>: <code>\\b</code> moves the cursor back one place, onto the y, and the new y is written over it.",
      "Slide mistake ‡: that program ends with <code>Return 0;</code> with a capital R, which does not compile. It must be <code>return 0;</code>.",
      "The exams also show two that are not on the slide: <code>\\r</code> returns to the start of the same line and <code>\\a</code> makes an alert (beep) sound ‡. Neither makes a new line."
     ],
     "table": [
      [
       "Escape",
       "Description of action"
      ],
      [
       "<code>\\b</code>",
       "Backspace."
      ],
      [
       "<code>\\n</code>",
       "New line. Words on the right of \"\\n\" go to next line."
      ],
      [
       "<code>\\t</code>",
       "Horizontal tab, it moves the cursor by a number of spaces."
      ],
      [
       "<code>\\\\</code>",
       "Backslash. Displays a backslash character (\\)."
      ],
      [
       "<code>\\'</code>",
       "Displays a single-quote character (')."
      ],
      [
       "<code>\\\"</code>",
       "Displays a double-quote character (\")."
      ],
      [
       "<code>\\?</code>",
       "Displays a question mark (?)."
      ]
     ],
     "fig": [
      "cp-cursor"
     ],
     "figAt": {
      "cp-cursor": 3
     },
     "figH": {
      "cp-cursor": "Follow the cursor on the screen"
     }
    },
    {
     "h": "Basic input and output: streams, cin and cout",
     "pts": [
      "In C++ input and output are performed in the form of a <b>sequence of bytes</b>, more commonly known as <b>streams</b>.",
      "<b>Input stream</b>: the direction of flow of bytes is <b>from the device</b> (for example, keyboard) <b>to the main memory</b>. This process is called input.",
      "<b>Output stream</b>: the direction is opposite, <b>from main memory to the device</b> (display screen). This process is called output.",
      "<b>iostream</b> stands for <b>standard input-output stream</b>. This header file contains the definitions of <code>cin</code> and <code>cout</code>. To use them one <b>must include the header file iostream</b>. (The slide calls them \"functions\"; they are objects ‡, and the next slide line itself says \"instances\".)",
      "<b><code>cout &lt;&lt;</code></b> prints output; <b><code>cin &gt;&gt;</code></b> takes input. The arrows show the direction the data moves. <code>cin &lt;&lt; x;</code> and <code>cout &gt;&gt; x;</code> are errors.",
      "<b>Text in double quotes is printed as it is; a name without quotes prints its value.</b> With x = 25, <code>cout &lt;&lt; \"x = \" &lt;&lt; x;</code> prints <code>x = 25</code>.",
      "<code>cin &gt;&gt; a &gt;&gt; b;</code> fills the variables <b>in the order written</b>. A new <code>cout</code> does not start a new line: use <code>\"\\n\"</code> or <code>endl</code> (Lab 1: \"endl or \\n starts a new line\").",
      "<b>getline</b> (not in the slides; the lecture notes book uses it: \"reads a line from a stream\"; asked in the final 2025/26): <code>cin &gt;&gt; name;</code> stops at the first space, while <code>getline(cin, name);</code> reads a <b>full line including spaces</b>.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\nstring name;\ngetline(cin, name);\ncout &lt;&lt; name;\nreturn 0;\n}</pre>Typing Ali Hassan prints Ali Hassan; with cin &gt;&gt; name it prints only Ali."
     ],
     "fig": [
      "cp-streams"
     ],
     "figAt": {
      "cp-streams": 7
     },
     "figH": {
      "cp-streams": "From the keyboard to memory, from memory to the screen"
     }
    },
    {
     "h": "Lecture program: the percentage",
     "pts": [
      "<b>Task:</b> write a program that inputs a student mark and the exam full mark. The program should output the percentage.",
      "Corrected program:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\nfloat mark, fullexam, percentage;\ncout &lt;&lt; \"Please enter a mark: \";\ncin &gt;&gt; mark;\ncout &lt;&lt; \"Please enter a full exam: \";\ncin &gt;&gt; fullexam;\npercentage = mark/fullexam * 100;\ncout &lt;&lt; \"The percentage is: \";\ncout &lt;&lt; percentage;\nreturn 0;\n}</pre>",
      "Slide run: mark 25, full exam 100, <b>The percentage is: 25</b>. Another run: 45 out of 60 gives 45 / 60 = 0.75, times 100 = <b>75</b>.",
      "Slide mistake ‡: it writes <code>mark/fullexam *100%;</code>. The <code>%</code> there is a syntax error (in C++ % is the modulus operator, Lecture 3). Write <code>* 100;</code>.",
      "Why <code>float</code>? If mark and fullexam were <code>int</code>, 45/60 would be 0 (integer division, Lecture 3) and the program would print <b>0</b>. That is a logic error: it compiles, but the answer is wrong."
     ],
     "fig": [
      "cp-percent"
     ],
     "figAt": {
      "cp-percent": 4
     },
     "figH": {
      "cp-percent": "Run the percentage with float, then with int"
     }
    },
    {
     "h": "Lab 1: Visual Studio, Hello World and the sum",
     "pts": [
      "<b>New project in Visual Studio:</b> File → New → Project → select Visual C++ from the left menu → choose Win32 Console Application → write the project name → OK → Next → check Empty Project → Finish. Then right click the project name in Solution Explorer → Add → New item → C++ File → write the file name → Add.",
      "<b>General notes:</b> the project name should reflect the role it plays. If a menu does not appear, open the <b>View</b> menu; you will need Solution Explorer, Error List and Start Page.",
      "<b>First program</b> (run it with <b>Ctrl+F5</b>):<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\ncout &lt;&lt; \"Hello World \\n \" &lt;&lt; endl;\nreturn 0;\n}</pre>It prints Hello World, then goes down <b>two</b> lines: one for <code>\\n</code> and one for <code>endl</code>. The lab writes <code>void main()</code> and asks you to try printing your name.",
      "<b>Example 1:</b> read two numbers from the user and print their addition.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\nint n1, n2, sum;\ncin &gt;&gt; n1;\ncin &gt;&gt; n2;\nsum = n1 + n2;\ncout &lt;&lt; sum;\nreturn 0;\n}</pre>Input 12 and 30, output <b>42</b>."
     ]
    },
    {
     "h": "Lab 2: areas, square root and total seconds",
     "pts": [
      "<b>Assignment: area of square and rectangle.</b> Given: Area of Square = Length*Length, Area of Rectangle = Length*Width. <b>Flowchart:</b> Start → Output \"Enter Length and Width\" → Input Length, Width → Calculate Area of Square → Calculate Area of Rectangle → Print Area of Square → Print Area of Rectangle → End. (Input and output in parallelograms, calculations in rectangles, Start and End in ovals.)",
      "<b>Pseudocode:</b> 1 Begin. 2 Declare Length, Width. 3 Read variables Length, Width. 4 Calculate area of Square = Length * Length. 5 Calculate area of Rectangle = Length * Width. 6 Print area of Square. 7 Print area of Rectangle. 8 Stop.",
      "<b>C++ code:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\nfloat length, width;\nfloat sqrArea, rectArea;\ncout &lt;&lt; \"Please enter length \\n\";\ncin &gt;&gt; length;\ncout &lt;&lt; \"Please enter width \\n\";\ncin &gt;&gt; width;\nsqrArea = length*length;\nrectArea = length*width;\ncout &lt;&lt; \"The area of the Square = \"\n     &lt;&lt; sqrArea &lt;&lt; \"\\n\";\ncout &lt;&lt; \"The area of the Rectangle = \"\n     &lt;&lt; rectArea &lt;&lt; \"\\n\";\nreturn 0;\n}</pre>Input 5 and 3: The area of the Square = <b>25</b>, The area of the Rectangle = <b>15</b>.",
      "<b>Task 1: square root of a given number.</b> Flowchart: Start → Output \"Enter the Number\" → Input Num → Calculate SquareRoot = sqrt(num) → Print SquareRoot → End. Pseudocode: Begin; Declare num; Read num; Calculate Square Root = sqrt(num); Print Square Root; Stop.",
      "<code>sqrt</code> needs the maths header:<pre>#include &lt;iostream&gt;\n#include &lt;math.h&gt;\nusing namespace std;\nint main()\n{\nfloat number, root;\ncout &lt;&lt; \"Enter number whose root\"\n     &lt;&lt; \" is to be found : \";\ncin &gt;&gt; number;\nroot = sqrt(number);\ncout &lt;&lt; \"Square root of \" &lt;&lt; number\n     &lt;&lt; \" is \" &lt;&lt; root;\nreturn 0;\n}</pre>Input 1296 gives: Square root of 1296 is <b>36</b> (36 × 36 = 1296).",
      "Slide mistakes in Task 1 ‡: <code>Using</code> and <code>Void</code> are written with capital letters, and the quotes are curly. C++ needs <code>using</code>, <code>int main()</code> and straight quotes <code>\"</code>.",
      "<b>Task 2: total seconds.</b> Input hours, minutes and seconds, then print the total duration in seconds (1 min is 60 sec, and 1 hr is 60 min, or 3600 sec). The flowchart is again a sequence: Start → Output → Input → Total seconds = (hours*3600)+(minutes*60)+seconds → Print → End.",
      "<b>Pseudocode:</b> 1 Begin. 2 DECLARE Hours, Minutes, Seconds, TotalSeconds. 3 OUTPUT \"Enter the number of hours:\". 4 INPUT Hours. 5 OUTPUT \"Enter the number of minutes:\". 6 INPUT Minutes. 7 OUTPUT \"Enter the number of seconds:\". 8 INPUT Seconds. 9 TotalSeconds = (Hours * 3600) + (Minutes * 60) + Seconds. 10 OUTPUT \"Total number of seconds is \", TotalSeconds. 11 Stop.",
      "<b>C++ code:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\nint hours, mins, seconds;\nint totalSeconds;\ncout &lt;&lt; \"Enter number of hours \\n\";\ncin &gt;&gt; hours;\ncout &lt;&lt; \"Enter number of minutes \\n\";\ncin &gt;&gt; mins;\ncout &lt;&lt; \"Enter number of Seconds \\n\";\ncin &gt;&gt; seconds;\ntotalSeconds = (hours*3600)\n             + (mins*60) + seconds;\ncout &lt;&lt; \"The Total Seconds = \"\n     &lt;&lt; totalSeconds &lt;&lt; \"\\n\";\nreturn 0;\n}</pre>Input 2, 15, 30: 2*3600 = 7200, 15*60 = 900, 7200 + 900 + 30 = <b>8130</b>."
     ],
     "fig": [
      "cp-labruns"
     ],
     "figAt": {
      "cp-labruns": 8
     },
     "figH": {
      "cp-labruns": "Run the lab programs with your own numbers"
     }
    },
    {
     "h": "Find the errors: practice for the final",
     "pts": [
      "Four finals give a code and ask for its errors with corrections. Check in this order: (1) semicolons, (2) small and capital letters, (3) every variable declared, with commas between names, (4) <code>cout &lt;&lt;</code> and <code>cin &gt;&gt;</code>, (5) quotes closed and of the right kind, (6) const has a value, (7) the calculation itself.",
      "<b>Syntax error</b>: breaks the language rules, so the program does not compile. <b>Logic error</b>: the program runs but the result is wrong. The final 2025/26 asks for the type too.",
      "<b>Practice A.</b> This program should print the sum of two numbers. Find five errors:<pre>#include &lt;iostream&gt;\nusing namespace std\nint main() {\nint n1, n2; sum;\ncout &gt;&gt; \"Enter two numbers\";\ncin &gt;&gt; n1 &gt;&gt; n2;\nsum = n1 + n2;\ncout &lt;&lt; \"Sum = &lt;&lt; sum;\nReturn 0;\n}</pre>",
      "<b>Answer A</b> (all syntax errors): (1) semicolon missing after <code>std</code>. (2) <code>n2; sum;</code> must be <code>n2, sum;</code>. (3) <code>cout &gt;&gt;</code> must be <code>cout &lt;&lt;</code>. (4) The closing quote is missing: <code>\"Sum = \"</code>. (5) <code>Return</code> must be <code>return</code>.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\nint n1, n2, sum;\ncout &lt;&lt; \"Enter two numbers\";\ncin &gt;&gt; n1 &gt;&gt; n2;\nsum = n1 + n2;\ncout &lt;&lt; \"Sum = \" &lt;&lt; sum;\nreturn 0;\n}</pre>Input 12 30 prints Sum = 42.",
      "<b>Practice B.</b> The exam is out of 60. The program should print the exact percentage. Find five errors:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\nconst float full;\nfull = 60;\nint mark, percentage;\ncin &lt;&lt; mark;\npercentage = mark/full * 100%;\ncout &lt;&lt; Percentage;\nreturn 0;\n}</pre>",
      "<b>Answer B:</b> (1) syntax: the constant has no value and is changed later; write <code>const float full = 60;</code> (the compiler reports both lines, but one correction fixes them, so we count one error here). (2) syntax: <code>cin &lt;&lt; mark;</code> must be <code>cin &gt;&gt; mark;</code>. (3) syntax: <code>100%</code> must be <code>100</code>. (4) syntax: <code>Percentage</code> is not declared; the variable is <code>percentage</code>. (5) logic: <code>int percentage</code> loses the fraction, use <code>float</code>.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\nconst float full = 60;\nfloat mark, percentage;\ncin &gt;&gt; mark;\npercentage = mark/full * 100;\ncout &lt;&lt; percentage;\nreturn 0;\n}</pre>Input 50 prints 83.3333; with int it would print 83.",
      "The table gives one-line mistakes to practise on: cover the right column and correct each line yourself."
     ],
     "table": [
      [
       "Wrong",
       "Error",
       "Right"
      ],
      [
       "<code>Cout &lt;&lt; \"Hi\";</code>",
       "syntax: capital C, C++ is case sensitive",
       "<code>cout &lt;&lt; \"Hi\";</code>"
      ],
      [
       "<code>cout &lt;&lt; Hi there;</code>",
       "syntax: text without double quotes",
       "<code>cout &lt;&lt; \"Hi there\";</code>"
      ],
      [
       "<code>char ch = \"a\";</code>",
       "syntax: a char takes single quotes",
       "<code>char ch = 'a';</code>"
      ],
      [
       "<code>string s = 'white';</code>",
       "syntax: a string takes double quotes",
       "<code>string s = \"white\";</code>"
      ],
      [
       "<code>int 10rate = 3;</code>",
       "syntax: a name cannot begin with a digit",
       "<code>int rate10 = 3;</code>"
      ],
      [
       "<code>float num1; num2;</code>",
       "syntax: num2 is not declared",
       "<code>float num1, num2;</code>"
      ],
      [
       "<code>const float PI; PI = 3.14;</code>",
       "syntax: a constant must be initialized",
       "<code>const float PI = 3.14;</code>"
      ],
      [
       "<code>cout &lt;&lt; \"C:\\new\";</code>",
       "logic: it compiles, but \\n starts a new line",
       "<code>cout &lt;&lt; \"C:\\\\new\";</code>"
      ]
     ],
     "fig": [
      "cp-fivebugs"
     ],
     "figAt": {
      "cp-fivebugs": 2
     },
     "figH": {
      "cp-fivebugs": "Tap the five errors"
     }
    },
    {
     "h": "From Lab 3 and the lecture notes book: integer sizes, ASCII bits, and how a program is built",
     "pts": [
      "Lab 3 opens with a table of <b>data types, sizes and ranges</b>. It adds <code>short</code> and <code>long int</code> to the slides' types, and the lecture notes book adds the <code>unsigned</code> ones (table).",
      "A <b>signed</b> type uses the most significant (leftmost) bit for the sign. An <b>unsigned</b> type has no sign bit, so it starts from 0 and reaches twice as far.",
      "<b>How a char is stored:</b> one char takes <b>1 byte = 8 bits</b>, and what is stored is its <b>ASCII code</b>. The bit values from left to right are 128, 64, 32, 16, 8, 4, 2, 1.",
      "<b>'A'</b> is ASCII 65 = 64 + 1, stored as <code>01000001</code>. The lab leaves <b>'a'</b> as a question: 97 = 64 + 32 + 1, stored as <code>01100001</code>.",
      "A <code>float</code> keeps 1 bit for the sign, 8 bits for the exponent and 23 bits for the fraction part, which is why it has only about 7 correct digits.",
      "<b>From source code to a running program</b> (lecture notes book): (1) <b>Edit</b>: write the program in a text file. (2) <b>Compile</b>: the compiler translates it into machine language called <b>object code</b> and reports the syntax errors. (3) <b>Link</b>: the <b>linker</b> joins the object code with the ready library routines and creates the <b>executable</b>. (4) <b>Execute</b>: the program is loaded from the disk to memory and the CPU runs it one instruction at a time. Correcting logical errors is called <b>debugging</b>.",
      "Lines that begin with <code>#</code> are instructions to the compiler's <b>preprocessor</b>: <code>#include</code> puts the contents of the named file in that place.",
      "Blank lines, spaces and tabs are <b>ignored</b> by the compiler, except inside a string between quotation marks. They only make the program easier to read."
     ],
     "table": [
      [
       "Type",
       "Size",
       "Range"
      ],
      [
       "<code>char</code>",
       "1 byte",
       "-128 to 127"
      ],
      [
       "<code>short</code>",
       "2 bytes",
       "-32768 to 32767"
      ],
      [
       "<code>unsigned short</code>",
       "2 bytes",
       "0 to 65535"
      ],
      [
       "<code>int</code>",
       "4 bytes",
       "-2147483648 to 2147483647"
      ],
      [
       "<code>unsigned</code>",
       "4 bytes",
       "0 to 4294967295"
      ],
      [
       "<code>long int</code> (lab), <code>long long</code> (book)",
       "8 bytes. In Visual Studio only <code>long long</code> is 8, <code>long</code> is 4 ‡",
       "-9223372036854775808 to 9223372036854775807"
      ],
      [
       "<code>float</code>",
       "4 bytes",
       "about ±3.4 × 10<sup>38</sup>, 7 digits"
      ],
      [
       "<code>double</code>",
       "8 bytes",
       "about ±1.7 × 10<sup>308</sup>, 15 digits"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Program (definition)",
     "The set of written instructions created by the programmer."
    ],
    [
     "Machine code",
     "Program instructions stored and processed by the computer as a sequence of binary digits (1's and 0's)."
    ],
    [
     "C++ is popular with (5 uses)",
     "1 Design web browsers. 2 Medical applications. 3 Embedded systems. 4 Design O.S. 5 Design compilers."
    ],
    [
     "#include <iostream>",
     "Includes the contents of the file iostream, which has the input/output operations. Needed for cin and cout. No semicolon at the end."
    ],
    [
     "using namespace std;",
     "All the elements of the standard C++ library are declared within the namespace named std."
    ],
    [
     "main",
     "Where program execution begins. A C++ program has one or more functions, one of which must be main."
    ],
    [
     "return 0;",
     "return is a way to exit a function; 0 means the program terminated successfully."
    ],
    [
     "Comment",
     "A message to everyone who reads the source program, used to document source code. Non executable, always neglected by the compiler, does not increase the size of the executable file."
    ],
    [
     "Two kinds of comments",
     "Single line: starts with // and ends with the line. Multiple line (block): starts with /* and ends with */."
    ],
    [
     "Variable",
     "A name given to a memory location whose contents can be changed during program execution."
    ],
    [
     "Identifier",
     "The unique name given to a variable."
    ],
    [
     "Six rules of variable names",
     "1 C++ is case sensitive. 2 One word: letters, digits and underscores only. 3 No spaces or special characters. 4 Begin with a letter (or an underscore). 5 Not a reserved word. 6 Appropriate meaning."
    ],
    [
     "Declaration",
     "A statement that provides the name of the variable and its data type: Data_type Variable_name;"
    ],
    [
     "Garbage",
     "The unknown value inside a variable that has not been initialized or assigned a value yet."
    ],
    [
     "int: range",
     "Signed: -2147483648 to 2147483647. Unsigned: 0 to 4294967295."
    ],
    [
     "float and double: digits and range",
     "float: about 7 digits, +/- 3.4e +/- 38. double: about 15 digits, +/- 1.7e +/- 308."
    ],
    [
     "bool",
     "Takes one of two integer values: 1 (true) or 0 (false)."
    ],
    [
     "char and string",
     "char: a single character in single quotes, 'a'. string: a sequence of characters in double quotes, \"this is string\"."
    ],
    [
     "Global and local variables",
     "Global: declared in the main body of the source code, outside all functions. Local: declared within the body of a function or a block."
    ],
    [
     "Constant",
     "A fixed value the program may not alter: const Data_type Name = value; It must be initialized in the declaration."
    ],
    [
     "Escape sequences (7)",
     "\\b backspace, \\n new line, \\t horizontal tab, \\\\ backslash, \\' single quote, \\\" double quote, \\? question mark."
    ],
    [
     "Input stream and output stream",
     "Input: bytes flow from the device (keyboard) to the main memory. Output: bytes flow from main memory to the device (display screen)."
    ],
    [
     "What does the linker do?",
     "It joins the object code made by the compiler with the ready library routines (such as input / output) and creates the executable file."
    ],
    [
     "How is 'A' stored in memory?",
     "As its ASCII code 65 in one byte: 01000001. The letter 'a' is 97: 01100001."
    ]
   ],
   "qa": [
    [
     "Which of the following variable names are valid / not valid, and why if not? area, Modern_Acadmy, w234, Ahmed, A3, A_3, Temp?, 10rate, ModernAcadmy, W#d, 1233, cin, Modern-Acadmy, int",
     "Valid (7): area, Modern_Acadmy, w234, Ahmed, A3, A_3, ModernAcadmy.\nNot valid (7):\nTemp? : has the special character ?\n10rate : begins with a digit\nW#d : has the special character #\n1233 : begins with a digit\ncin : reserved word in the course list\nModern-Acadmy : has the special character -\nint : reserved word",
     "Lecture exercise"
    ],
    [
     "Write a program that inputs a student mark and the exam full mark. The program should output the percentage.",
     "#include <iostream>\nusing namespace std;\nint main ( )\n{\nfloat mark, fullexam, percentage;\ncout << \"Please enter a mark: \";\ncin >> mark;\ncout << \"Please enter a full exam: \";\ncin >> fullexam;\npercentage = mark / fullexam * 100;\ncout << \"The percentage is: \" << percentage;\nreturn 0;\n}\n\nMark 25 and full exam 100 print: The percentage is: 25",
     "Lecture example"
    ],
    [
     "Design pseudocode and C++ code to calculate the area of a square and a rectangle.",
     "Pseudocode:\nStep 1: Begin\nStep 2: Declare Length, Width.\nStep 3: Read variables Length, Width.\nStep 4: Calculate area of Square = Length * Length.\nStep 5: Calculate area of Rectangle = Length * Width.\nStep 6: Print area of Square\nStep 7: Print area of Rectangle\nStep 8: Stop\n\nC++:\n#include <iostream>\nusing namespace std;\nint main()\n{\nfloat length, width, sqrArea, rectArea;\ncout << \"Please enter length \\n\";\ncin >> length;\ncout << \"Please enter width \\n\";\ncin >> width;\nsqrArea = length * length;\nrectArea = length * width;\ncout << \"The area of the Square = \" << sqrArea << \"\\n\";\ncout << \"The area of the Rectangle = \" << rectArea << \"\\n\";\nreturn 0;\n}\n\nInput 5 and 3 gives 25 and 15.",
     "Lab 2 assignment"
    ],
    [
     "Write C++ code to calculate the square root of a given number. Example: 1296 gives 36.",
     "#include <iostream>\n#include <math.h>\nusing namespace std;\nint main()\n{\nfloat number, root;\ncout << \"Enter number whose root is to be found : \";\ncin >> number;\nroot = sqrt(number);\ncout << \"Square root of \" << number << \" is \" << root;\nreturn 0;\n}\n\nFor 1296 it prints: Square root of 1296 is 36",
     "Lab 2 Task 1"
    ],
    [
     "Write a program that inputs hours, minutes and seconds and prints the total duration in seconds.",
     "#include <iostream>\nusing namespace std;\nint main()\n{\nint hours, mins, seconds, totalSeconds;\ncout << \"Please enter number of hours \\n\";\ncin >> hours;\ncout << \"Please enter number of minutes \\n\";\ncin >> mins;\ncout << \"Please enter number of Seconds \\n\";\ncin >> seconds;\ntotalSeconds = (hours*3600) + (mins*60) + seconds;\ncout << \"The Total Seconds = \" << totalSeconds << \"\\n\";\nreturn 0;\n}\n\nCheck: 1 hour, 20 minutes, 45 seconds = 3600 + 1200 + 45 = 4845.",
     "Lab 2 Task 2"
    ],
    [
     "This program should read a radius and print the area of a circle. Find the five errors, give their types and correct them.\n\n#include <iostream>\nusing namespace std;\nint main() {\nconst float PI;\nfloat radius, area\ncin << radius;\narea = PI * radius;\ncout << 'Area = ' << area;\nreturn 0;\n}",
     "1. const float PI; Syntax error: a constant must be initialized. Correct: const float PI = 3.14;\n2. float radius, area Syntax error: the semicolon is missing. Correct: float radius, area;\n3. cin << radius; Syntax error: input uses >>. Correct: cin >> radius;\n4. area = PI * radius; Logic error: it compiles, but the area is PI * radius * radius.\n5. 'Area = ' Syntax error: text takes double quotes. Correct: \"Area = \"\n\nCorrected program:\n#include <iostream>\nusing namespace std;\nint main() {\nconst float PI = 3.14;\nfloat radius, area;\ncin >> radius;\narea = PI * radius * radius;\ncout << \"Area = \" << area;\nreturn 0;\n}\nRadius 2 prints Area = 12.56"
    ],
    [
     "Explain the line cout << \"C:\\new\"; What prints, and how do you print the path C:\\new correctly?",
     "The compiler reads \\n as the new line escape sequence. So it prints C: and then ew on the next line. It is a logic error, because the program still compiles. To print a real backslash write it twice: cout << \"C:\\\\new\"; prints C:\\new"
    ],
    [
     "Compare global and local variables, and give an example of each.",
     "A global variable is declared in the main body of the source code, outside all functions. A local variable is declared within the body of a function or a block, and is known only there.\n\nint g = 5;     // global: above main\nint main()\n{\nint x = 2;     // local: inside main\ncout << g + x; // prints 7\nreturn 0;\n}"
    ],
    [
     "What is an input stream and what is an output stream? Which object and operator does each use in C++?",
     "C++ performs input and output as a sequence of bytes, called streams.\nInput stream: the bytes flow from the device (for example, keyboard) to the main memory. We use cin with >> , for example cin >> x;\nOutput stream: the bytes flow from main memory to the device (display screen). We use cout with << , for example cout << x;\nBoth need #include <iostream>."
    ]
   ],
   "quiz": [
    {
     "q": "Which of the following variable names is valid?",
     "o": [
      [
       "<code>10rate</code>",
       "It begins with the digit 1; a name must begin with a letter or an underscore."
      ],
      [
       "<code>W#d</code>",
       "The character # is one of the special characters that are not allowed in names."
      ],
      [
       "<code>A_3</code>",
       "Correct. It begins with a letter and contains only a letter, an underscore and a digit."
      ],
      [
       "<code>Modern-Acadmy</code>",
       "The - is a special character (the compiler reads it as minus). An underscore would be fine."
      ]
     ],
     "a": 2,
     "src": "Lecture exercise"
    },
    {
     "q": "In the lecture exercise, why is <code>int</code> not valid as a variable name?",
     "o": [
      [
       "It has fewer than four letters",
       "There is no minimum length for a name: a and x are valid variable names."
      ],
      [
       "It is a reserved key word",
       "Correct. int is the name of a data type in C++, so it cannot be used as an identifier."
      ],
      [
       "It is written in small letters",
       "Small letters are allowed in names. area is all small letters and it is valid."
      ],
      [
       "It does not contain a digit",
       "Digits are optional in a name. Ahmed has no digit and it is valid."
      ]
     ],
     "a": 1,
     "src": "Lecture exercise"
    },
    {
     "q": "Which declaration of a constant is right?",
     "o": [
      [
       "<code>const int var;</code>",
       "No value is given. A constant must be initialized in its declaration."
      ],
      [
       "<code>const int var; var = 5;</code>",
       "The value comes too late: the first statement is an error, and a const cannot be assigned afterwards."
      ],
      [
       "<code>const var = 5;</code>",
       "The data type is missing. The form is const Data_type Constant_name = Constant_value;"
      ],
      [
       "<code>const int var = 5;</code>",
       "Correct. It has const, the data type, the name and the value in one statement."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Comments increase the size of the executable file.",
     "o": [
      [
       "True",
       "The compiler always neglects comments, so nothing from them reaches the executable file."
      ],
      [
       "False",
       "Correct. The lecture says comments do not increase the size of the executable file."
      ]
     ],
     "a": 1
    },
    {
     "q": "What prints?<pre>cout &lt;&lt; \"One \";\n/* cout &lt;&lt; \"Two \";\ncout &lt;&lt; \"Three \"; */\ncout &lt;&lt; \"Four\";</pre>",
     "o": [
      [
       "One Four",
       "Correct. Everything between /* and */ is a comment, so only the first and last statements run."
      ],
      [
       "One Three Four",
       "The block comment does not end with the line; it continues to */, so Three is also hidden."
      ],
      [
       "One Two Three Four",
       "This would print if the comment marks were removed. Commented statements are not executed."
      ],
      [
       "Nothing prints",
       "Only the middle part is commented. The first and last cout are normal statements."
      ]
     ],
     "a": 0
    },
    {
     "q": "What prints?<pre>cout &lt;&lt; \"Hello\";\ncout &lt;&lt; \"World\";</pre>",
     "o": [
      [
       "Hello and World on two lines",
       "A second cout does not start a new line; that needs \\n or endl."
      ],
      [
       "HelloWorld",
       "Correct. Output continues from the same place, and no space or new line was written."
      ],
      [
       "Hello World",
       "There is no space inside either pair of quotes, so none is printed between the words."
      ],
      [
       "World",
       "The second cout does not erase the first one; both texts stay on the screen."
      ]
     ],
     "a": 1
    },
    {
     "q": "What prints?<pre>cout &lt;&lt; \"C:\\\\new\\\\table\";</pre>",
     "o": [
      [
       "C:\\\\new\\\\table",
       "Each \\\\ in the code is one escape sequence and prints only one backslash."
      ],
      [
       "C:newtable",
       "The backslashes do not disappear: \\\\ is exactly the way to display one."
      ],
      [
       "C: then ew, a tab and able",
       "That is the output with single backslashes, where \\n and \\t would be read as escapes."
      ],
      [
       "C:\\new\\table",
       "Correct. Each pair \\\\ displays one backslash, and new and table are printed as normal letters."
      ]
     ],
     "a": 3
    },
    {
     "q": "What does the variable x contain after <code>int x;</code> and before any assignment?",
     "o": [
      [
       "Always 0",
       "A local variable is not set to 0 automatically; you must write int x = 0; to be sure of it."
      ],
      [
       "Nothing, no memory is reserved yet",
       "The declaration does reserve a memory location; only its value is still unknown."
      ],
      [
       "An unknown value called garbage",
       "Correct. Without initialization the variable contains an unknown value until it is assigned one."
      ],
      [
       "The letter x",
       "x is the name of the location, not its contents, and an int holds a number."
      ]
     ],
     "a": 2
    },
    {
     "q": "The total-seconds program of Lab 2 is run with hours = 3, mins = 5 and seconds = 10. What total does it print?",
     "o": [
      [
       "11110",
       "Correct. 3*3600 + 5*60 + 10 = 10800 + 300 + 10 = 11110."
      ],
      [
       "490",
       "This multiplies the hours by 60 instead of 3600: 180 + 300 + 10."
      ],
      [
       "10815",
       "This forgets to multiply the minutes by 60: 10800 + 5 + 10."
      ],
      [
       "11100",
       "This leaves out the 10 seconds at the end: 10800 + 300 only."
      ]
     ],
     "a": 0
    },
    {
     "q": "The user types <code>7 4</code> for this code. What prints?<pre>int a, b;\ncin &gt;&gt; b &gt;&gt; a;\ncout &lt;&lt; a - b;</pre>",
     "o": [
      [
       "3",
       "This puts 7 in a and 4 in b, but cin fills the variables in the order written: b first."
      ],
      [
       "-3",
       "Correct. b takes 7 and a takes 4, so a - b = 4 - 7 = -3."
      ],
      [
       "11",
       "11 is the sum of the two numbers; the statement subtracts them."
      ],
      [
       "a - b",
       "The expression is not between quotes, so its value is printed, not its letters."
      ]
     ],
     "a": 1
    },
    {
     "q": "Where is a global variable declared?",
     "o": [
      [
       "Inside the body of main",
       "main is a function, so a variable declared inside it is local to main."
      ],
      [
       "Inside any block { }",
       "A variable declared inside a block is local to that block and unknown outside it."
      ],
      [
       "In the file iostream",
       "iostream holds the definitions for input and output, not the variables of your program."
      ],
      [
       "Outside all functions",
       "Correct. It is declared in the main body of the source code, outside all functions."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which type can store the value 3000000000 exactly?",
     "o": [
      [
       "<code>int</code> (signed)",
       "The largest signed int is 2147483647, which is smaller than 3000000000."
      ],
      [
       "<code>bool</code>",
       "A bool has only two values, 1 (true) and 0 (false)."
      ],
      [
       "<code>unsigned int</code>",
       "Correct. Its range is 0 to 4294967295, and 3000000000 is inside it."
      ],
      [
       "<code>char</code>",
       "A char holds a single character such as 'a', so it is far too small for this number."
      ]
     ],
     "a": 2
    },
    {
     "q": "The flow of bytes from the keyboard to the main memory is called ...",
     "o": [
      [
       "an input stream",
       "Correct. Bytes going from the device to the main memory are input, and cin reads them."
      ],
      [
       "an output stream",
       "Output is the opposite direction: from main memory to a device such as the display screen."
      ],
      [
       "an escape sequence",
       "An escape sequence is a backslash with characters after it inside text, such as \\n."
      ],
      [
       "a namespace",
       "A namespace is where names are declared, such as std for the standard library."
      ]
     ],
     "a": 0
    },
    {
     "q": "How many errors stop this program from compiling?<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\nint a, b;\ncin &gt;&gt; a &gt;&gt; B;\ncout &lt;&lt; \"Sum = \" &lt;&lt; a + b\nreturn 0;\n}</pre>",
     "o": [
      [
       "1",
       "There are two: the capital B is easy to miss, and so is the missing semicolon."
      ],
      [
       "2",
       "Correct. B is not declared (C++ is case sensitive), and the cout line has no semicolon."
      ],
      [
       "3",
       "Only two lines are wrong. The declaration int a, b; and the arrows of cin and cout are right."
      ],
      [
       "0",
       "The program does not compile: B was never declared and a semicolon is missing."
      ]
     ],
     "a": 1
    },
    {
     "q": "What prints?<pre>int price = 10;\nprice = 25;\ncout &lt;&lt; \"price\" &lt;&lt; price;</pre>",
     "o": [
      [
       "price10",
       "The second statement replaced 10 by 25; a variable keeps only its last value."
      ],
      [
       "2525",
       "The first price is between quotes, so it is printed as text, not as a value."
      ],
      [
       "price = 25",
       "No equals sign or space is written inside the quotes, so none is printed."
      ],
      [
       "price25",
       "Correct. The quoted text prints as it is, then the current value 25 follows directly."
      ]
     ],
     "a": 3
    },
    {
     "q": "The percentage program of the lecture (all variables float, <code>mark / fullexam * 100</code>) is run with mark 18 and full exam 24. What percentage is printed?",
     "o": [
      [
       "0.75",
       "This is 18/24 only; the program then multiplies it by 100."
      ],
      [
       "133.333",
       "This divides the full exam by the mark (24/18), which is upside down."
      ],
      [
       "75",
       "Correct. 18 / 24 = 0.75 and 0.75 * 100 = 75."
      ],
      [
       "0",
       "This would happen with int variables, because 18/24 is 0 in integer division. Here they are float."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which tool joins the object code with the standard library routines and creates the executable file?",
     "o": [
      [
       "The preprocessor",
       "It works before the compiler and carries out the lines that begin with #, such as #include."
      ],
      [
       "The linker",
       "Correct. The compiler makes the object code; the linker adds the library routines and makes the executable."
      ],
      [
       "The compiler",
       "It translates the C++ program into object code, which is not yet a complete executable."
      ],
      [
       "The text editor",
       "It is used only to write and correct the source program in the first phase."
      ]
     ],
     "a": 1
    },
    {
     "q": "The character 'C' has the ASCII code 67. How is it stored in one byte?",
     "o": [
      [
       "<code>01100011</code>",
       "This is 64 + 32 + 2 + 1 = 99, the code of the small letter c."
      ],
      [
       "<code>01000001</code>",
       "This is 64 + 1 = 65, the code of the letter A."
      ],
      [
       "<code>01000011</code>",
       "Correct. 67 = 64 + 2 + 1, so the bits of 64, 2 and 1 are on."
      ],
      [
       "<code>01000101</code>",
       "This is 64 + 4 + 1 = 69, the code of the letter E."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is <code>getline()</code> used for?",
     "o": [
      [
       "Read a single word",
       "Reading one word is what <code>cin &gt;&gt; s</code> does, because it stops at the first space ‡."
      ],
      [
       "Read a full line including spaces",
       "Correct. <code>getline(cin, s);</code> reads everything the user types up to Enter, spaces included, into a string. It is not in the slides; the lecture notes book uses it and says it \"reads a line from a stream\"."
      ],
      [
       "print text",
       "Printing is done with cout. getline takes input from the keyboard."
      ],
      [
       "Read integer only",
       "It stores text in a string; integers are read with cin &gt;&gt; into an int variable ‡."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Comments can be written anywhere and any number of times.",
     "o": [
      [
       "True",
       "Correct. The lecture says a comment \"can be written anywhere and any number of times\", and the compiler always neglects it (L2, Comment)."
      ],
      [
       "False",
       "There is no limit on comments: they are ignored by the compiler and do not increase the size of the executable file."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Variable names may contain spaces or special character (#,*,&amp;,.....).",
     "o": [
      [
       "True",
       "Names such as W#d or Modern-Acadmy are the lecture examples of not valid names for exactly this reason."
      ],
      [
       "False",
       "Correct. Variable names do not contain spaces or special characters; only letters, digits and the underscore are allowed (L2, rules of variable names)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "A variable can store only one value at a time.",
     "o": [
      [
       "True",
       "Correct. A variable is a name for one memory location; assigning a new value replaces the old one (L2, Variables; L3, assignment example a = 10 then a = b)."
      ],
      [
       "False",
       "To keep many values together you need an array. A single variable loses the old value when a new one is assigned."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Using which of the following data type can 19.54 be represented?",
     "o": [
      [
       "void",
       "void means no value. It is used for functions that return nothing, not for storing numbers."
      ],
      [
       "double",
       "Correct. double is a floating point type, so it keeps the fraction .54 (L2, Data Types)."
      ],
      [
       "int",
       "int holds whole numbers only, so 19.54 would be cut to 19."
      ],
      [
       "none",
       "double (and float) can hold it, so \"none\" is not right."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "To move the cursor by a number of spaces in C++ program, which one of the following can be used?",
     "o": [
      [
       "\\r",
       "\\r returns the cursor to the start of the same line; it does not add spaces ‡."
      ],
      [
       "\\n",
       "\\n moves to a new line; it does not move the cursor by spaces on the same line."
      ],
      [
       "\\a",
       "\\a makes an alert (beep) sound and does not move the cursor ‡."
      ],
      [
       "\\t",
       "Correct. \\t is the horizontal tab: \"it moves the cursor by a number of spaces\" (L2, Escape Sequences)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    },
    {
     "q": "The characters // are added to the beginning of line when commenting multiple lines.",
     "o": [
      [
       "True",
       "The sentence gives // the job of the block comment. With one // only the first line is a comment and the next lines are compiled."
      ],
      [
       "False",
       "Correct. // is the <b>single line</b> comment and ends with the line. Multiple lines are commented with /* at the start and */ at the end (L2, Comment). Repeating // on every line also works, but the lecture gives // for single line comments only."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Variable is a name given to a memory location whose contents can't be changed during program execution.",
     "o": [
      [
       "True",
       "A location whose value cannot be changed is a constant, declared with const, not a variable."
      ],
      [
       "False",
       "Correct. The definition says the contents <b>can</b> be changed during program execution (L2, Variables)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "There are only two possible values for the bool data type.",
     "o": [
      [
       "True",
       "Correct. A bool takes one of two values: 1 (true) or 0 (false) (L2, Data Types)."
      ],
      [
       "False",
       "The lecture table gives bool exactly two values, true (1) and false (0); there is no third value to make this false."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Exam 2022/23 First Term, Exam 2021/22"
    },
    {
     "q": "Variables in C++ are case sensitive.",
     "o": [
      [
       "True",
       "Correct. C++ is a \"case sensitive\" language: an identifier in capital letters is not equivalent to the same name in small letters (L2, rules of variable names)."
      ],
      [
       "False",
       "If it were false, Sum and sum would be one variable. In C++ they are two different names."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Which of the following is a correct variable in C++?",
     "o": [
      [
       "num_1234",
       "Correct. num_1234 starts with a letter and contains only letters, an underscore and digits, so it follows all the rules (L2, rules of variable names)."
      ],
      [
       "$num",
       "It starts with $, one of the special characters the lecture forbids in variable names (#, *, ?, -, @, !, $, %, &amp;)."
      ],
      [
       "7num",
       "7num starts with the digit 7; a name must begin with a letter or an underscore."
      ],
      [
       "7num_var",
       "7num_var also starts with the digit 7. The underscore inside it is fine, but the first character is not."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "For inserting a new line in C++ program, which one of the following statements can be used?",
     "o": [
      [
       "\\r",
       "\\r is carriage return: the cursor goes back to the start of the same line, no new line is made ‡."
      ],
      [
       "\\n",
       "Correct. \\n is the new line escape sequence: words on its right go to the next line (L2, Escape Sequences)."
      ],
      [
       "\\a",
       "\\a makes an alert (beep) sound and moves nothing on the screen ‡."
      ],
      [
       "None of the above",
       "One of the choices is right: \\n is in the lecture table of escape sequences as \"New line\"."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2022/23 First Term"
    },
    {
     "q": "A program must have a main function.",
     "o": [
      [
       "True",
       "Correct. C++ programs contain one or more functions, one of which must be main (L2, first program)."
      ],
      [
       "False",
       "Without main there is no place for execution to start: the system calls main first (L8, Function)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "All data types take up the same amount of storage.",
     "o": [
      [
       "True",
       "If all types used the same storage, float and double would have the same precision, but the lecture table gives them 7 and 15 digits."
      ],
      [
       "False",
       "Correct. Types have different sizes and ranges: the lecture shows int with a range of about ±2 billion, float with about 7 digits and double with about 15 (L2, Data Types). For example char takes 1 byte, int 4 and double 8 ‡."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term, Exam 2021/22"
    },
    {
     "q": "Variable must start with a letter or an underscore.",
     "o": [
      [
       "True",
       "Correct. Variable names must begin with a letter, and they can also begin with an underscore \"_\" (L2, rules of variable names)."
      ],
      [
       "False",
       "The only other possible beginnings are a digit or a special character, and both are not allowed (10rate and W#d are not valid)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term, Exam 2021/22"
    },
    {
     "q": "Names in C++ are case sensitive.",
     "o": [
      [
       "True",
       "Correct. C++ is a \"case sensitive\" language: an identifier in capital letters is not equivalent to the same name in small letters (L2, rules of variable names)."
      ],
      [
       "False",
       "If it were false, Sum and sum would be one variable. In C++ they are two different names."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term, Exam 2022/23 First Term"
    },
    {
     "q": "Operator &gt;&gt; is used for output.",
     "o": [
      [
       "True",
       "The arrows show the direction: cin &gt;&gt; x moves data into x, and cout &lt;&lt; x sends data to the screen."
      ],
      [
       "False",
       "Correct. <code>&gt;&gt;</code> is used with cin for input. Output uses <code>&lt;&lt;</code> with cout (L2, Basic Input / Output in C++)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Which of the following is used for comments in C++?",
     "o": [
      [
       "/* comment */",
       "Correct form, but it is only one of the two ways; // is also used, so d is the complete answer."
      ],
      [
       "// comment */",
       "This mixes the two styles. The comment starts with // and ends with the line, so */ has no meaning there."
      ],
      [
       "// comment",
       "Correct form, but it is only one of the two ways; /* */ is also used, so d is the complete answer."
      ],
      [
       "both // comment or /* comment */",
       "Correct. C++ supports two ways to insert comments: single line with // and multiple line (block) between /* and */ (L2, Comment)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 Second Term, Exam 2021/22"
    },
    {
     "q": "Which of the following is the correct syntax to print the message in C++ language?",
     "o": [
      [
       "Out &lt;&lt;\"Hello world!;",
       "Out is not a C++ output object, and the closing double quote of the text is missing."
      ],
      [
       "cout &lt;&lt;\"Hello world!\";",
       "Correct. <code>cout</code> in small letters, then <code>&lt;&lt;</code>, then the text between two double quotes, then a semicolon (L2, first program)."
      ],
      [
       "Cout &lt;&lt; Hello world! ;",
       "C++ is case sensitive, so Cout is unknown, and the text has no quotation marks around it."
      ],
      [
       "None of the above",
       "Choice b is a complete correct statement: cout, the operator, quoted text and a semicolon."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term, Exam 2022/23 First Term"
    },
    {
     "q": "Comments are statements in C++.",
     "o": [
      [
       "True",
       "Correct. The lecture calls a comment a \"Non executable <b>statement</b> in the C++\" (L2, Comment) and the lecture notes book writes \"comment statements\", so our answer is True. <b>But the typed key of this paper says False</b>, which is also the strict C++ rule ‡. If it comes again, ask the doctors which one they mark."
      ],
      [
       "False",
       "The typed key chooses this, and in strict C++ a comment is not a statement ‡. The slide and the lecture notes book both use the word statement for it."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "Which of the following is a correct variable in C++?",
     "o": [
      [
       "VAR_1234",
       "Correct. VAR_1234 starts with a letter and contains only letters, an underscore and digits, so it follows all the rules (L2, rules of variable names)."
      ],
      [
       "$var_name",
       "It starts with $, one of the special characters the lecture forbids in variable names (#, *, ?, -, @, !, $, %, &amp;)."
      ],
      [
       "7VARNAME",
       "7VARNAME starts with the digit 7; a name must begin with a letter or an underscore."
      ],
      [
       "7var_name",
       "7var_name also starts with the digit 7. The underscore inside it is fine, but the first character is not."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term, Exam 2021/22"
    },
    {
     "q": "The computer will carry out the instructions that follow the symbol //.",
     "o": [
      [
       "True",
       "Anything after // on that line is ignored, so an instruction written there never runs."
      ],
      [
       "False",
       "Correct. Text after // is a comment: a non executable statement, always neglected by the compiler (L2, Comment)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "To use cin and cout the program must include the header file iostream.",
     "o": [
      [
       "True",
       "Correct. \"To use cin and cout in C++ one must include the header file iostream in the program\" (L2, Basic Input / Output in C++)."
      ],
      [
       "False",
       "The other headers do different jobs: iomanip formats output and cmath has math functions. cin and cout are in iostream."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    },
    {
     "q": "Which one is not a correct variable type in C++?",
     "o": [
      [
       "[unclear]",
       "This choice is lost in the paper fold. The answer does not need it, because real is certainly not a C++ type."
      ],
      [
       "real",
       "Correct. The basic types in the lecture are int, char, bool, float, double (and string). There is no type called real in C++ (L2, Data Types)."
      ],
      [
       "int",
       "int is the C++ type for integer numbers, so it is a correct type."
      ],
      [
       "double",
       "double is the C++ type for double precision floating point numbers, so it is correct."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    },
    {
     "q": "A C++ code line ends with......",
     "o": [
      [
       "A Semicolon (;)",
       "Correct. \"All statements must end with a semicolon\" (L2, first program)."
      ],
      [
       "A Full stop (.)",
       "A full stop ends an English sentence. In C++ it appears inside numbers such as 3.14."
      ],
      [
       "A Comma (,)",
       "A comma separates items, for example variables in one declaration: int a, b;"
      ],
      [
       "A Slash (/)",
       "A slash is the division operator, and two slashes start a comment."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    },
    {
     "q": "Float and double are related to ........ data type.",
     "o": [
      [
       "Void",
       "void means no value and is used for functions that return nothing."
      ],
      [
       "Floating",
       "Correct. float is a real number with a fractional part and double is a double precision floating point number (L2, Data Types)."
      ],
      [
       "Fixed",
       "C++ has no basic type called fixed. (fixed is only a way to format output ‡.)"
      ],
      [
       "Integral",
       "Integral types hold whole numbers, such as int and char; they have no fraction."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    },
    {
     "q": "The statement int A; b; is invalid because ........",
     "o": [
      [
       "Variables should be separated by Comma.",
       "Correct. The first semicolon ends the declaration, so b; stands alone and is not declared. The correct form is int A, b; (L2, Variables Declaration; like int a, b; in L3)."
      ],
      [
       "Capital A is not allowed.",
       "Capital letters are allowed in names; C++ only treats A and a as different names."
      ],
      [
       "Only one variable should be given.",
       "Many variables can be declared in one statement: float mark, fullexam, percentage; in L2."
      ],
      [
       "All of these.",
       "Two of the reasons are false, so \"all\" is not possible."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    },
    {
     "q": "Which of the following statements is correct?",
     "o": [
      [
       "float num1; num2;",
       "The semicolon after num1 ends the declaration, so num2 is not declared."
      ],
      [
       "int day, night;",
       "Correct. Several variables of one type are separated by commas and the statement ends with a semicolon (L2, Variables Declaration). Choice C is a doubtful one: the compiler accepts it, but it puts a real number in an int, so B is the best answer."
      ],
      [
       "int blue = 5.0;",
       "5.0 is a real number and int is for whole numbers. C++ converts it to 5 instead of giving an error ‡, but the type does not match the value."
      ],
      [
       "string black = 'white';",
       "A string needs double quotes: \"white\". Single quotes are for one character only, so this does not compile."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 3,
   "title": "Operators",
   "notes": [
    {
     "h": "Assignment operator (=): lvalue, rvalue and a full trace",
     "pts": [
      "An <b>assignment operator (=)</b> is the operator used to <b>assign a new value to a variable</b>.",
      "The part at the left of = is the <b>lvalue</b> (left value) and the part at the right is the <b>rvalue</b> (right value). The lvalue <b>has to be a variable</b>. The rvalue can be a <b>constant</b>, a <b>variable</b>, the <b>result of an operation</b>, or any combination of these.",
      "So <code>5 = a;</code> and <code>a + b = 9;</code> are compilation errors: the left side is not a variable.",
      "The four examples of the lecture:<pre>a = 5;        // constant\na = b;        // copy of b\na = 2+(b=5);  // b = 5; a = 2 + b;\na = b = c = 5;</pre>In the third, b becomes 5 first and then a becomes 2 + 5 = <b>7</b>. In the fourth, all three variables become 5 (the assignments are done from right to left ‡).",
      "Lecture program. The comments show the values after each line (? = not known yet, a garbage value):<pre>// assignment operator\n#include &lt;iostream&gt;\nusing namespace std;\nint main ()\n{\n  int a, b;   // a:?,  b:?\n  a = 10;     // a:10, b:?\n  b = 4;      // a:10, b:4\n  a = b;      // a:4,  b:4\n  b = 7;      // a:4,  b:7\n  cout &lt;&lt; \"a:\";\n  cout &lt;&lt; a;\n  cout &lt;&lt; \" b:\";\n  cout &lt;&lt; b;\n  return 0;\n}</pre><b>Output: a:4 b:7</b>",
      "Important idea: <code>a = b;</code> <b>copies</b> the value of b at that moment. When b becomes 7 later, a stays 4. The old value of a (10) is lost."
     ],
     "fig": [
      "cp-assign"
     ],
     "figAt": {
      "cp-assign": 5
     },
     "figH": {
      "cp-assign": "Follow a and b line by line: = copies once"
     }
    },
    {
     "h": "Arithmetic operators, integer division and modulus",
     "pts": [
      "The <b>five</b> arithmetical operations supported by C++ are addition, subtraction, multiplication, division and modulus (table). With x = 17 and y = 5: x+y is 22, x-y is 12, x*y is 85, x/y is 3 and x%y is 2.",
      "<b>Integer division:</b> when both sides of / are integers, the result is an integer. The fraction is <b>cut off, not rounded</b>: 31/3 = 10, 19/10 = 1, 3/6 = 0, 2/4 = 0.",
      "<b>Modulus %</b> gives the <b>remainder</b> of the division: 31 = 3 * 10 + 1, so 31%3 = 1. If the first number is smaller, it is the remainder itself: 3%6 = 3.",
      "Lecture example:<pre>float a = 31/3;\nfloat b = 31%3;\nint   c = 31/3;\nint   d = 31%3;</pre>Real values: <b>a = 10, b = 1, c = 10, d = 1</b>. The slide writes a = 10.3 and b = 1.00. That is wrong for a: 31 and 3 are both integers, so the division gives 10 <b>before</b> it is stored in the float. And cout prints b as 1, not 1.00 ‡",
      "To keep the fraction, make one side a decimal number: <code>float a = 31.0/3;</code> prints 10.3333 ‡",
      "% works with <b>integers only</b>. With a float or double operand the program does not compile ‡",
      "Three uses that come back in later programs: <code>n % 2</code> is 0 for an even number and not 0 for an odd one; <code>n % 10</code> is the last digit (472%10 = 2); <code>n / 10</code> removes the last digit (472/10 = 47).",
      "A calculation is printed as a number only <b>outside</b> the quotes. With x = 7, <code>cout &lt;&lt; x+x;</code> prints 14, but <code>cout &lt;&lt; \"x+x\";</code> prints the text x+x."
     ],
     "table": [
      [
       "Operator",
       "Symbol",
       "Action",
       "Example"
      ],
      [
       "Addition",
       "+",
       "Adds operands",
       "X + Y"
      ],
      [
       "Subtraction",
       "-",
       "Subtracts second from first",
       "X - Y"
      ],
      [
       "Multiplication",
       "*",
       "Multiplies operands",
       "X * Y"
      ],
      [
       "Division",
       "/",
       "Divides first by second",
       "X / Y"
      ],
      [
       "Modulus",
       "%",
       "Remainder of divide operation",
       "X % Y"
      ]
     ],
     "fig": [
      "cp-divmod"
     ],
     "figAt": {
      "cp-divmod": 2
     },
     "figH": {
      "cp-divmod": "Division counts the full groups, % is what is left"
     }
    },
    {
     "h": "Lecture program: following the value of sum",
     "pts": [
      "The lecture asks \"What is the output?\" for a program that changes <code>sum</code> five times. The rule: the right side is calculated with the <b>old</b> value, then the result replaces it.",
      "Corrected program (with int):<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main( )\n{ int sum = 0;\n  cout &lt;&lt; \" the value of sum is\"\n       &lt;&lt; \" initially set to \"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum + 98;\n  cout &lt;&lt; \"sum is now: \"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum - 70;\n  cout &lt;&lt; \" sum is now: \"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum * 20;\n  cout &lt;&lt; \"sum is now : \"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum / 6;\n  cout &lt;&lt; \"sum is now:\"\n       &lt;&lt; sum &lt;&lt; endl;\n  sum = sum % 3;\n  cout &lt;&lt; \"sum is now:\"\n       &lt;&lt; sum &lt;&lt; endl;\n  return 0; }</pre>",
      "Output:<pre> the value of sum is initially\n set to 0\nsum is now: 98\n sum is now: 28\nsum is now : 560\nsum is now:93\nsum is now:0</pre>(the first message is one line on the screen).",
      "The slide declares <code>float sum</code> and then writes <code>sum % 3</code>: this <b>does not compile</b>, because % needs integers. Use int as here, or the function fmod of the cmath library. The slide also misses the \")\" in <code>int main(</code> and uses curly quotes; the code needs straight quotes ‡",
      "With float, the first five values are 0, 98, 28, 560 and <b>93.3333</b>: the division keeps the fraction because sum is a float."
     ],
     "table": [
      [
       "Statement",
       "Calculation",
       "sum (int)",
       "sum (float)"
      ],
      [
       "sum = 0",
       "",
       "0",
       "0"
      ],
      [
       "sum = sum + 98",
       "0 + 98",
       "98",
       "98"
      ],
      [
       "sum = sum - 70",
       "98 - 70",
       "28",
       "28"
      ],
      [
       "sum = sum * 20",
       "28 * 20",
       "560",
       "560"
      ],
      [
       "sum = sum / 6",
       "560 / 6",
       "93",
       "93.3333"
      ],
      [
       "sum = sum % 3",
       "93 % 3",
       "0",
       "does not compile"
      ]
     ],
     "fig": [
      "cp-sumrun"
     ],
     "figAt": {
      "cp-sumrun": 4
     },
     "figH": {
      "cp-sumrun": "The same five lines with int and with float"
     }
    },
    {
     "h": "Operator precedence: which operation is done first",
     "pts": [
      "<b>Rules of operator precedence</b> (table): parentheses first, then * / %, then + -. Operators on the <b>same level</b> are evaluated from <b>left to right</b>.",
      "Same level, left to right: 10 - 4 - 3 = 6 - 3 = <b>3</b> (not 9), and 24 / 4 * 2 = 6 * 2 = <b>12</b> (not 3). Multiplication is <b>not</b> done before division, and addition is <b>not</b> done before subtraction.",
      "Nested parentheses, innermost first: 2 * (3 + (8 - 2) / 2) = 2 * (3 + 6 / 2) = 2 * (3 + 3) = 2 * 6 = <b>12</b>.",
      "Lecture example with circled numbers. Algebra: z = pr % q + w/x - y. In C++ the multiplication must be written:<pre>z = p * r % q + w / x - y;\n  6   1   2   4   3   5</pre>(1) p*r, (2) % q, (3) w/x, (4) +, (5) -, (6) the assignment = is <b>last</b>.",
      "The same line with numbers p=7, r=3, q=4, w=20, x=5, y=2: 7*3 = 21, then 21%4 = 1, then 20/5 = 4, then 1+4 = 5, then 5-2 = 3, so <b>z = 3</b>.",
      "The slide's table has only the arithmetic operators. The order of all the operators of this lecture, highest first ‡:<pre>1   ( )\n2   ++  --  !\n3   *  /  %\n4   +  -\n5   &lt;&lt;  &gt;&gt;   (cout, cin)\n6   &lt;  &lt;=  &gt;  &gt;=\n7   ==  !=\n8   &amp;&amp;\n9   ||\n10  ? :  =  +=  -=  ...</pre>"
     ],
     "table": [
      [
       "Operators",
       "Operations",
       "Order of evaluation"
      ],
      [
       "( )",
       "Parenthesis",
       "Evaluated first. If the parentheses are nested, the expression in the innermost pair is evaluated first. If there are several pairs on the same level (not nested), they are evaluated left to right."
      ],
      [
       "* , / , %",
       "Multiplication, Division, Modulus",
       "Evaluated second. If there are several, they are evaluated left to right."
      ],
      [
       "+ , -",
       "Addition, Subtraction",
       "Evaluated last. If there are several, they are evaluated left to right."
      ]
     ],
     "fig": [
      "cp-precedence"
     ],
     "figAt": {
      "cp-precedence": 4
     },
     "figH": {
      "cp-precedence": "One operation at a time: use the lecture's lines or type your own"
     }
    },
    {
     "h": "Precedence in programs: four outputs and the average of three numbers",
     "pts": [
      "Lecture example, \"What is the output?\":<pre>#include&lt;iostream&gt;\nusing namespace std;\nint main( )\n{\n  float a, b, c, d;\n  a = 8 + 2 * 3;\n  b = ( 5 * 2 - 3 ) / 6;\n  c = 5 * 2 - 3 / 6;\n  d = 4 + 2 / 4 * 8;\n  cout &lt;&lt; \"a=\" &lt;&lt; a &lt;&lt; endl\n       &lt;&lt; \"b=\" &lt;&lt; b &lt;&lt; endl;\n  cout &lt;&lt; \"c=\" &lt;&lt; c &lt;&lt; endl\n       &lt;&lt; \"d=\" &lt;&lt; d &lt;&lt; endl;\n  return 0; }</pre>",
      "<b>Output: a=14, b=1, c=10, d=4</b>, each on its own line. The steps are in the table. The variables are float, but all the numbers in the expressions are int, so every / is an integer division.",
      "Parentheses change the result: b and c have the same numbers, but b = 7/6 = 1 and c = 10 - 0 = 10. With 6.0 instead of 6, b would be 1.16667 ‡",
      "<b>Average of three numbers.</b> With grades 8.5, 12.0 and 9.0, this line is <b>false</b> (wrong):<pre>avg = grade1 + grade2\n      + grade3 / 3.0;</pre>Only grade3 is divided: 8.5 + 12 + 3 = <b>23.5</b>.",
      "The <b>true</b> (correct) line needs parentheses, so that the sum is done first: (8.5 + 12 + 9) / 3.0 = 29.5 / 3.0 = <b>9.83333</b>.<pre>#include&lt;iostream&gt;\nusing namespace std;\nint main( )\n{\n  float avg;\n  float grade1, grade2, grade3;\n  grade1 = 8.5;\n  grade2 = 12.0;\n  grade3 = 9.0;\n  avg = (grade1 + grade2\n         + grade3) / 3.0;\n  cout &lt;&lt; \"the average is \"\n       &lt;&lt; avg;\n  return 0; }</pre>"
     ],
     "table": [
      [
       "Expression",
       "Steps",
       "Result"
      ],
      [
       "a = 8 + 2 * 3",
       "2*3 = 6, 8+6 = 14",
       "14"
      ],
      [
       "b = (5*2 - 3) / 6",
       "10 - 3 = 7, 7/6 = 1",
       "1"
      ],
      [
       "c = 5*2 - 3/6",
       "10, 3/6 = 0, 10 - 0 = 10",
       "10"
      ],
      [
       "d = 4 + 2/4*8",
       "2/4 = 0, 0*8 = 0, 4 + 0 = 4",
       "4"
      ]
     ]
    },
    {
     "h": "Accumulation operators (compound assignment)",
     "pts": [
      "When we want to modify the value of a variable by <b>performing an operation on the value currently stored in that variable</b>, we can use <b>compound assignment operators</b>. The slides call them accumulation operators.",
      "Lecture example:<pre>// compound assignment operators\n#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\n  int a, b = 3;\n  a = b;\n  a += 2;  // same as a = a+2\n  cout &lt;&lt; a;\n  return 0;\n}</pre><b>Output: 5</b> (a takes 3, then 3 + 2).",
      "Traced example with all five operators:<pre>int x = 20;\nx += 4;   // 24\nx /= 5;   // 4  (24/5)\nx *= 3;   // 12\nx %= 7;   // 5\nx -= 8;   // -3\ncout &lt;&lt; x;</pre><b>Output: -3</b>. Note 24/5 = 4 (integer division) and 12%7 = 5.",
      "The right side is calculated completely first: <code>x *= 2 + 3;</code> means <code>x = x * (2 + 3);</code>, so x = 5 becomes 25, not 13 ‡",
      "Write the two characters together and in this order. <code>x + = 2</code> (with a space) does not compile, and <code>a =+ 15;</code> is only <code>a = 15;</code>: the old value is lost ‡",
      "The slide's table mixes <code>Sum</code> and <code>sum</code>. C++ is case sensitive, so in a program use one spelling."
     ],
     "table": [
      [
       "Operator",
       "Expression",
       "Alternative"
      ],
      [
       "+=",
       "sum = sum + 10;",
       "sum += 10;"
      ],
      [
       "-=",
       "score = score - 22;",
       "score -= 22;"
      ],
      [
       "*=",
       "x = x * z;",
       "x *= z;"
      ],
      [
       "/=",
       "x = x / y;",
       "x /= y;"
      ],
      [
       "%=",
       "x = x % y;",
       "x %= y;"
      ]
     ]
    },
    {
     "h": "Increment and decrement: prefix and postfix",
     "pts": [
      "The <b>increase operator (++)</b> and the <b>decrease operator (--)</b> increase or reduce <b>by one</b> the value stored in a variable. They are equivalent to <b>+=1</b> and <b>-=1</b>.",
      "These three are all equivalent in functionality, each increases C by one:<pre>C++;\nC += 1;\nC = C + 1;</pre>",
      "It can be used as a <b>prefix</b>, before the variable identifier (++a), or as a <b>suffix</b>, after it (a++). The suffix form is also called <b>postfix</b> ‡",
      "<b>Prefix (++a):</b> the value is increased <b>before</b> the result of the expression is evaluated. Change first, then use.",
      "<b>Suffix (a++):</b> the (old) value is used in the expression, <b>then</b> the variable is increased. Use first, then change.",
      "Lecture examples:<pre>// Example 1    // Example 2\nB = 3;          B = 3;\nA = ++B;        A = B++;\n// A=4, B=4     // A=3, B=4</pre>In Example 1, B is increased before its value is copied to A. In Example 2, the value of B is copied to A and then B is increased. <b>B ends as 4 in both</b>; only A is different.",
      "If the operator stands alone on its line, <code>a++;</code> and <code>++a;</code> do the same thing. The difference appears only when the value is used in the same statement ‡"
     ],
     "fig": [
      "cp-prepost"
     ],
     "figAt": {
      "cp-prepost": 5
     },
     "figH": {
      "cp-prepost": "Change first or use first? Build the exam line yourself"
     }
    },
    {
     "h": "Tracing ++ and -- in exam lines",
     "pts": [
      "<b>How to trace:</b> (1) if the operator is before the name, change the variable now; (2) calculate the line with the current value; (3) if the operator is after the name, change the variable at the end. The table starts every line again with <b>a = 8</b>.",
      "Printing works the same way:<pre>int n = 4;\ncout &lt;&lt; n++ &lt;&lt; endl; // prints 4\ncout &lt;&lt; n &lt;&lt; endl;   // prints 5\ncout &lt;&lt; --n &lt;&lt; endl; // prints 4</pre>",
      "<b>The midterm line.</b> With x = 6:<pre>cout &lt;&lt; x++ &lt;&lt; --x;</pre>x++ prints the old value 6 and x becomes 7; then --x makes it 6 again and prints 6. The screen shows <b>66</b>, with no space, because nothing between them prints a space.",
      "Why we warn about it: this line changes x twice in one statement. The left to right order is guaranteed only since C++17; in older C++ the result is not defined. The exams use it and expect the left to right answer, and g++ gives the same ‡",
      "In your own programs, change a variable only once in a statement and use two lines:<pre>cout &lt;&lt; x++ &lt;&lt; endl;\ncout &lt;&lt; --x;</pre>"
     ],
     "table": [
      [
       "Statement (a = 8)",
       "Steps",
       "c",
       "a after"
      ],
      [
       "c = a++ + 2;",
       "8 + 2, then a + 1",
       "10",
       "9"
      ],
      [
       "c = ++a + 2;",
       "a = 9, then 9 + 2",
       "11",
       "9"
      ],
      [
       "c = a-- * 2;",
       "8 * 2, then a - 1",
       "16",
       "7"
      ],
      [
       "c = --a * 2;",
       "a = 7, then 7 * 2",
       "14",
       "7"
      ],
      [
       "c = a++ / 3;",
       "8/3 = 2, then a + 1",
       "2",
       "9"
      ],
      [
       "c = ++a / 3;",
       "a = 9, then 9/3",
       "3",
       "9"
      ]
     ]
    },
    {
     "h": "Equality and relational operators",
     "pts": [
      "To evaluate a comparison between two expressions we use the <b>relational and equality operators</b>. The result is a <b>Boolean value</b> that can only be <b>true</b> or <b>false</b>.",
      "There are four relational operators (&gt;, &lt;, &gt;=, &lt;=) and two equality operators (==, !=). The two characters are written without a space between them.",
      "Examples with numbers:<pre>(7 == 5)   // false\n(5 &gt; 4)    // true\n(3 != 2)   // true\n(6 &gt;= 6)   // true (equal is ok)\n(5 &lt; 5)    // false</pre>",
      "Any valid expression can be used. With <b>a = 2, b = 3, c = 6</b>:<pre>(a == 5)      // false: 2 is not 5\n(a*b &gt;= c)    // true:  6 &gt;= 6\n(b+4 &gt; a*c)   // false: 7 &gt; 12\n((b=2) == a)  // true:  2 == 2</pre>",
      "In the last one, <code>(b=2)</code> is an <b>assignment</b>: b becomes 2, and then 2 is compared with a. After this line b is 2, not 3.",
      "Arithmetic is done <b>before</b> comparison, so <code>b+4 &gt; a*c</code> compares 7 with 12. cout shows true as <b>1</b> and false as <b>0</b>, and the comparison must be in parentheses: <code>cout &lt;&lt; (a &gt; b);</code> ‡"
     ],
     "table": [
      [
       "Operator",
       "Kind",
       "Example",
       "Meaning"
      ],
      [
       "&gt;",
       "Relational",
       "X &gt; Y",
       "X is greater than Y"
      ],
      [
       "&lt;",
       "Relational",
       "X &lt; Y",
       "X is less than Y"
      ],
      [
       "&gt;=",
       "Relational",
       "X &gt;= Y",
       "X is greater than or equal to Y"
      ],
      [
       "&lt;=",
       "Relational",
       "X &lt;= Y",
       "X is less than or equal to Y"
      ],
      [
       "==",
       "Equality",
       "X == Y",
       "X is equal to Y"
      ],
      [
       "!=",
       "Equality",
       "X != Y",
       "X is not equal to Y"
      ]
     ]
    },
    {
     "h": "Lecture program: comparing two integers",
     "pts": [
      "The program reads two integers and tests them with the six operators, one <code>if</code> for each:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\n  int num1, num2;\n  cout &lt;&lt; \"Enter two integers, \"\n       &lt;&lt; \"and I will tell you \\n\"\n       &lt;&lt; \"the relationships \"\n       &lt;&lt; \"they satisfy: \";\n  cin &gt;&gt; num1 &gt;&gt; num2;\n  if ( num1 == num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is equal to \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 != num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is not equal to \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 &lt; num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is less than \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 &gt; num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is greater than \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 &lt;= num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is less than or\"\n         &lt;&lt; \" equal to \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  if ( num1 &gt;= num2 )\n    cout &lt;&lt; num1\n         &lt;&lt; \" is greater than or\"\n         &lt;&lt; \" equal to \"\n         &lt;&lt; num2 &lt;&lt; endl;\n  return 0; // program ends\n}</pre>",
      "The <b>if statement</b> tests the truth of the condition. If it is <b>true</b>, the body of the if statement is <b>executed</b>. If not, the body is <b>skipped</b>. To include several statements in a body, put them between <b>braces { }</b>.",
      "The three runs are in the table. Every run prints <b>exactly three lines</b>, because for any two numbers three of the six conditions are true.",
      "On the slide, \" is less than\" and \" is greater than\" have no space at the end, so the real output would be \"3 is less than7\". The space is added here ‡"
     ],
     "table": [
      [
       "Input",
       "Lines printed"
      ],
      [
       "3 7",
       "3 is not equal to 7<br>3 is less than 7<br>3 is less than or equal to 7"
      ],
      [
       "22 12",
       "22 is not equal to 12<br>22 is greater than 12<br>22 is greater than or equal to 12"
      ],
      [
       "7 7",
       "7 is equal to 7<br>7 is less than or equal to 7<br>7 is greater than or equal to 7"
      ]
     ],
     "fig": [
      "cp-sixtests"
     ],
     "figAt": {
      "cp-sixtests": 2
     },
     "figH": {
      "cp-sixtests": "Two numbers, six tests, always three lines"
     }
    },
    {
     "h": "Confusing equality (==) with assignment (=)",
     "pts": [
      "<b>= (one equal sign)</b> is the <b>assignment</b> operator: it assigns the value at its right to the variable at its left. <b>== (two equal signs)</b> is the <b>equality</b> operator: it compares whether the expressions on its two sides are equal to each other.",
      "Correct test:<pre>if ( payCode == 4 )\n  cout &lt;&lt; \"You get a bonus!\"\n       &lt;&lt; endl;</pre>It <b>checks</b> whether the value of payCode is 4. The bonus is printed only then, and payCode does not change.",
      "Wrong test:<pre>if ( payCode = 4 )\n  cout &lt;&lt; \"You get a bonus!\"\n       &lt;&lt; endl;</pre>It <b>sets</b> payCode to 4, and 4 is <b>nonzero</b>, so the expression is <b>true</b>. The bonus is <b>always</b> printed, even if payCode was 1, and the old value is lost.",
      "A number used as a condition is true if it is nonzero and false if it is zero. So <code>if ( n = 0 )</code> is always false ‡",
      "It is not a syntax error: the program compiles (g++ -Wall gives only a warning), so it is a <b>logic</b> error that you must find yourself ‡"
     ],
     "fig": [
      "cp-bonus"
     ],
     "figAt": {
      "cp-bonus": 3
     },
     "figH": {
      "cp-bonus": "One = or two? See who gets the bonus"
     }
    },
    {
     "h": "Logical operators: &amp;&amp; (AND), || (OR), ! (NOT)",
     "pts": [
      "<b>Logical operators</b> are used to <b>combine two or more conditions</b>, or to <b>complement</b> the evaluation of the original condition. The result is a Boolean value, either true or false.",
      "The three operators with the lecture's examples:<pre>&amp;&amp;  AND   if (x&gt;y &amp;&amp; x&lt;=20)\n||  OR    if (x&gt;y || x&lt;30)\n!   NOT   if (!x)</pre>",
      "<b>&amp;&amp; (AND)</b> results true if <b>both</b> its operands are true, and false otherwise.",
      "<b>|| (OR)</b> results true if <b>either one</b> of its two operands is true. It is false <b>only when both</b> operands are false.",
      "<b>! (NOT)</b> <b>reverses</b> the truth or falsity of its condition: it returns true when its condition is false.",
      "The slides also draw the logic gates: NOT turns A into Ā (A with a bar), AND gives AB, OR gives A+B.",
      "To test a range, write two conditions: <code>(0 &lt; i) &amp;&amp; (i &lt; 5)</code>. The mathematical form <code>0 &lt; i &lt; 5</code> compiles but gives a wrong test ‡"
     ],
     "table": [
      [
       "a",
       "b",
       "a &amp;&amp; b",
       "a || b",
       "!a"
      ],
      [
       "True",
       "True",
       "True",
       "True",
       "False"
      ],
      [
       "True",
       "False",
       "False",
       "True",
       "False"
      ],
      [
       "False",
       "True",
       "False",
       "True",
       "True"
      ],
      [
       "False",
       "False",
       "False",
       "False",
       "True"
      ]
     ],
     "fig": [
      "cp-logicgate"
     ],
     "figAt": {
      "cp-logicgate": 5
     },
     "figH": {
      "cp-logicgate": "Switch a and b: the gate and its truth table"
     }
    },
    {
     "h": "Solved: evaluating logical expressions",
     "pts": [
      "Order of work: parentheses, then arithmetic, then comparisons, then &amp;&amp;, then || ‡. The table solves the eight exercises of the lecture with <b>i = 3, k = 5, j = 0, m = -2</b>.",
      "In the last one, 4/5 is integer division = 0, so 3*3 - 0 = 9, and 9 &lt; 2 is false.",
      "<b>What is the output? (1)</b> Given int i = 4:<pre>cout &lt;&lt; (14+4*4 &lt; 5*(4+3)- ++i);\n14+16 &lt; 5*7 - ++i\n30    &lt; 35 - 5\n30    &lt; 30     // false</pre><b>Output: 0</b>. The prefix makes i = 5 before it is used.",
      "<b>What is the output? (2)</b> Given int i = 4 again:<pre>cout &lt;&lt; (14+4*4 &gt;\n         5*(4+3) - i++ - 1);\n14+16 &gt; 5*7 - i++ - 1\n30    &gt; 35 - 4 - 1\n30    &gt; 30     // false</pre><b>Output: 0</b>. The postfix uses the old value 4; i becomes 5 afterwards. The slide stops at 30 &gt; 30 and misses the semicolon.",
      "30 is not less than 30 and not greater than 30, so both lines print 0. With &lt;= or &gt;= they would print 1."
     ],
     "table": [
      [
       "Expression",
       "Steps",
       "Result"
      ],
      [
       "(0 &lt; i) &amp;&amp; (i &lt; 5)",
       "true &amp;&amp; true",
       "true"
      ],
      [
       "(i &gt; k) || (j &lt; i)",
       "false || true",
       "true"
      ],
      [
       "!(k &gt; 0)",
       "!(true)",
       "false"
      ],
      [
       "i+j &lt; k",
       "3 &lt; 5",
       "true"
      ],
      [
       "(i &lt; 0) &amp;&amp; (j &lt; 7)",
       "false &amp;&amp; true",
       "false"
      ],
      [
       "(i &lt; k) || (j &lt; 7)",
       "true || true",
       "true"
      ],
      [
       "(m &gt; k) || (j &gt; 0)",
       "false || false",
       "false"
      ],
      [
       "3*i - 4/k &lt; 2",
       "9 - 0 = 9, 9 &lt; 2",
       "false"
      ]
     ],
     "fig": [
      "cp-logexp"
     ],
     "figAt": {
      "cp-logexp": 1
     },
     "figH": {
      "cp-logexp": "The eight exercises and the two outputs, step by step"
     }
    },
    {
     "h": "Conditional operator ( ? : )",
     "pts": [
      "The <b>conditional operator</b> evaluates an expression, returning <b>one value if the expression is true</b> and <b>a different one if it is false</b>. Its format:<pre>condition ? result1 : result2</pre>If the condition is true it returns <b>result1</b>; if not, it returns <b>result2</b>.",
      "Lecture examples:<pre>7==5 ? 4 : 3    // 3\n7==5+2 ? 4 : 3  // 4\n5&gt;3 ? a : b     // value of a\na&gt;b ? a : b     // the greater</pre>(1) 7 is not equal to 5, so 3. (2) 7 is equal to 5+2, so 4. (3) 5 is greater than 3, so the value of a. (4) Returns whichever is greater, a or b.",
      "Lecture program (the greater of two numbers):<pre>// conditional operator\n#include &lt;iostream&gt;\nusing namespace std;\nint main ( )\n{\n  int a, b, c;\n  a = 2;\n  b = 7;\n  c = (a &gt; b) ? a : b;\n  cout &lt;&lt; c;\n  return 0;\n}</pre><b>Output: 7</b>. 2 &gt; 7 is false, so c takes b.",
      "<b>Midterm style.</b> With m = 3:<pre>cout &lt;&lt; (m&lt;=3 ? m-8 : m+8);</pre>3 &lt;= 3 is true, so m-8 is printed: <b>-5</b>. Watch the case where the two numbers are <b>equal</b>: &gt; and &lt; are then false, &gt;= and &lt;= are true.",
      "Inside cout, keep the parentheses around the whole expression. Without them <code>cout &lt;&lt; m&lt;4 ? m+1 : m-1;</code> does not compile, because &lt;&lt; is done before &lt; ‡",
      "It does the work of a short if and else in one line. Lecture 4 writes the same choice with if…else."
     ],
     "fig": [
      "cp-ternary"
     ],
     "figAt": {
      "cp-ternary": 3
     },
     "figH": {
      "cp-ternary": "Condition true or false: which result is printed?"
     }
    },
    {
     "h": "From the lecture notes book: mixed types, casting, and &amp;&amp; / || rules",
     "pts": [
      "<b>Mixed types:</b> when an int and a float meet in one expression, the int is <b>promoted</b>: a float copy of it is used for the calculation. The int variable itself does not change in memory.",
      "<b>Casting</b> tells the compiler to convert a value: <code>static_cast&lt;float&gt;(count)</code>. Use it when two ints must give a fraction. The older C form is <code>(float) count</code>.",
      "Both ideas in one program:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int i = 13, j = 4;\n  float x = 1.5, wrong, right;\n  x = (x * i) + 23;\n  wrong = i / j;\n  right = static_cast&lt;float&gt;(i) / j;\n  cout &lt;&lt; x &lt;&lt; endl;\n  cout &lt;&lt; wrong &lt;&lt; endl;\n  cout &lt;&lt; right &lt;&lt; endl;\n  return 0;\n}</pre><b>Output:</b> 42.5, then 3, then 3.25. In the first line i becomes 13.0: 1.5 × 13 + 23 = 42.5. The second is an integer division, although the result goes into a float. In the third only i is cast, and j is promoted to 4.0.",
      "Cast <b>before</b> dividing: <code>static_cast&lt;float&gt;(i / j)</code> is too late, the fraction is already lost and it gives 3 ‡.",
      "<b>Small traps in the book's table:</b> <code>4+2*3</code> is 10 and <code>(4+2)*3</code> is 18; <code>0.5 (a+b)</code> is <b>illegal</b> because the * is missing; <code>(a+b)/2</code> is the true average only if a and b are <b>float</b>.",
      "<b>&amp;&amp; and || stop early</b> (computed \"lazily\"): as soon as the result is known, the rest is <b>not evaluated</b>. If the left side of &amp;&amp; is false the answer is false; if the left side of || is true the answer is true.",
      "This protects a division: in <code>if (n != 0 &amp;&amp; sum / n &gt; 50)</code> the division is never done when n is 0.",
      "<b>De Morgan's law</b>, to negate a condition: put ! on each part and <b>exchange &amp;&amp; and ||</b>.<pre>!(a &amp;&amp; b)   is   !a || !b\n!(a || b)   is   !a &amp;&amp; !b</pre>Example: a valid mark is <code>m &gt;= 0 &amp;&amp; m &lt;= 100</code>, so a <b>wrong</b> mark is <code>m &lt; 0 || m &gt; 100</code>. This is the validation condition used in the finals' programs."
     ]
    }
   ],
   "cards": [
    [
     "Assignment operator (=)",
     "The operator used to assign a new value to a variable: the value at its right is stored in the variable at its left."
    ],
    [
     "lvalue and rvalue",
     "lvalue = the part at the left of =; it has to be a variable. rvalue = the part at the right; a constant, a variable, the result of an operation, or any combination."
    ],
    [
     "a = 2+(b=5); means?",
     "b = 5; then a = 2 + b; so b is 5 and a is 7."
    ],
    [
     "The five arithmetic operators",
     "+ addition, - subtraction, * multiplication, / division, % modulus (remainder of the division)."
    ],
    [
     "Integer division",
     "int / int gives an int; the fraction is cut off, not rounded. 31/3 = 10, 3/6 = 0."
    ],
    [
     "Modulus (%)",
     "The remainder of a division, for integers only. 31%3 = 1, 3%6 = 3."
    ],
    [
     "float a = 31/3; what is stored?",
     "10, because 31/3 is an integer division done before storing. Write 31.0/3 to get 10.3333. (The slide writes 10.3.) ‡"
    ],
    [
     "Order of arithmetic operators",
     "(1) parentheses, innermost first (2) * / % from left to right (3) + - from left to right."
    ],
    [
     "Order in z = p * r % q + w / x - y;",
     "* then % then / then + then - and = is last (sixth)."
    ],
    [
     "Average of three numbers: correct line",
     "avg = (grade1 + grade2 + grade3) / 3.0; Without the parentheses only grade3 is divided."
    ],
    [
     "Compound assignment (accumulation) operators",
     "+=  -=  *=  /=  %=  They perform an operation on the value currently stored in the variable: x *= z means x = x * z."
    ],
    [
     "++ and --",
     "Increase or reduce by one the value stored in a variable. Equivalent to +=1 and -=1."
    ],
    [
     "Prefix ++a",
     "The value is increased before the result of the expression is evaluated. B = 3; A = ++B; gives A = 4, B = 4."
    ],
    [
     "Suffix (postfix) a++",
     "The old value is used in the expression, then the variable is increased. B = 3; A = B++; gives A = 3, B = 4."
    ],
    [
     "x = 6; cout << x++ << --x;",
     "66: prints 6, x becomes 7, then back to 6 and prints 6. No space. (Order guaranteed only since C++17 ‡)"
    ],
    [
     "Relational operators",
     ">  <  >=  <=  The result is a Boolean value: true or false."
    ],
    [
     "Equality operators",
     "==  (equal to) and  !=  (not equal to)."
    ],
    [
     "= versus ==",
     "= assigns the right value to the left variable. == compares whether both sides are equal."
    ],
    [
     "if ( payCode = 4 )",
     "Sets payCode to 4. 4 is nonzero, so the condition is always true."
    ],
    [
     "Logical operators",
     "&& AND: true if both are true. || OR: true if either one is true. ! NOT: reverses the condition."
    ],
    [
     "When is a || b false?",
     "Only when both operands are false."
    ],
    [
     "Conditional operator",
     "condition ? result1 : result2  Returns result1 if the condition is true, result2 if it is false."
    ],
    [
     "What does static_cast<float>(count) do?",
     "It converts the value of count to a float for this calculation (casting). With int count = 3 and N = 100, static_cast<float>(count)/N is 0.03, while count/N is 0."
    ],
    [
     "De Morgan's law",
     "!(a && b) is !a || !b, and !(a || b) is !a && !b: negate each part and exchange && with ||."
    ]
   ],
   "qa": [
    [
     "Given int i = 3, k = 5, j = 0, m = -2, evaluate: (1) (0 < i) && (i < 5)  (2) (i > k) || (j < i)  (3) !(k > 0)  (4) i+j < k  (5) (i < 0) && (j < 7)  (6) (i < k) || (j < 7)  (7) (m > k) || (j > 0)  (8) 3*i - 4/k < 2",
     "(1) true: 0 < 3 and 3 < 5. (2) true: 3 > 5 is false but 0 < 3 is true. (3) false: 5 > 0 is true and ! reverses it. (4) true: 3 + 0 = 3 < 5. (5) false: 3 < 0 is false. (6) true: 3 < 5. (7) false: -2 > 5 and 0 > 0 are both false. (8) false: 4/5 = 0, so 9 - 0 = 9, and 9 is not less than 2.",
     "Lecture example"
    ],
    [
     "Given int i = 4, what is the output of (a) cout << (14+4*4 < 5*(4+3) - ++i); and (b) with i = 4 again, cout << (14+4*4 > 5*(4+3) - i++ - 1);",
     "(a) Left side: 14 + 16 = 30. Right side: ++i makes i = 5, so 35 - 5 = 30. 30 < 30 is false, so it prints 0. (b) Left side: 30. Right side: i++ uses the old value 4, so 35 - 4 - 1 = 30. 30 > 30 is false, so it prints 0. In both cases i is 5 afterwards.",
     "Lecture example"
    ],
    [
     "float a, b, c, d; a = 8+2*3; b = (5*2-3)/6; c = 5*2-3/6; d = 4+2/4*8; What are the values printed for a, b, c and d?",
     "a = 8 + 6 = 14. b = (10 - 3)/6 = 7/6 = 1 (integer division). c = 10 - 3/6 = 10 - 0 = 10. d = 4 + (2/4)*8 = 4 + 0*8 = 4. The variables are float, but the numbers are integers, so the fractions are lost before the result is stored.",
     "Lecture example"
    ],
    [
     "sum starts at 0. The program then does: sum = sum + 98; sum = sum - 70; sum = sum * 20; sum = sum / 6; sum = sum % 3; and prints sum after each step. What is the output, and what is wrong if sum is a float?",
     "With int sum: 0, 98, 28, 560, 93 (560/6 without the fraction), 0 (93 = 3 * 31, remainder 0). With float sum, the division gives 93.3333, and the line sum = sum % 3 does not compile, because % works with integers only. Use int, or fmod from cmath. ‡",
     "Lecture example"
    ],
    [
     "What is the difference between the prefix form (++a) and the suffix form (a++)? Give an example.",
     "Both increase a by one. As a prefix (++a), the value is increased before the result of the expression is evaluated. As a suffix (a++), the old value is used in the expression and then the variable is increased. Example: B = 3; A = ++B; gives A = 4 and B = 4, while B = 3; A = B++; gives A = 3 and B = 4."
    ],
    [
     "What is the difference between the operators = and ==? What happens in: if (payCode = 4) cout << \"You get a bonus!\";",
     "= is the assignment operator: it assigns the value at its right to the variable at its left. == is the equality operator: it compares whether both sides are equal. The statement if (payCode = 4) sets payCode to 4; 4 is nonzero, so the condition is true and the message is always printed. The correct test is if (payCode == 4)."
    ],
    [
     "State the rules of operator precedence for the arithmetic operators, then give the order of the operators in z = p * r % q + w / x - y;",
     "(1) Parentheses are evaluated first; if nested, the innermost pair first; pairs on the same level from left to right. (2) *, / and % are evaluated second, from left to right. (3) + and - are evaluated last, from left to right. In the statement: p * r, then % q, then w / x, then the +, then the -, and finally the assignment to z."
    ],
    [
     "int a = 5, b, c; b = a++; c = ++a; What are a, b and c?",
     "b = a++ copies 5 to b, then a becomes 6. c = ++a makes a = 7 first and then copies it, so c = 7. Final values: a = 7, b = 5, c = 7."
    ],
    [
     "Write a C++ program that reads two integers and prints the greater one using the conditional operator.",
     "#include <iostream> using namespace std; int main() { int a, b; cin >> a >> b; int max = (a > b) ? a : b; cout << \"Max = \" << max; return 0; } If a > b is true, max takes a; otherwise it takes b. For the input 4 9 it prints Max = 9."
    ]
   ],
   "quiz": [
    {
     "q": "What is the output?<pre>int a, b;\na = 10; b = 4;\na = b;  b = 7;\ncout &lt;&lt; \"a:\" &lt;&lt; a &lt;&lt; \" b:\" &lt;&lt; b;</pre>",
     "o": [
      [
       "a:7 b:7",
       "This treats a = b as a permanent link. It only copies the value once, so changing b to 7 later does not touch a."
      ],
      [
       "a:10 b:7",
       "This forgets the line a = b, which replaced the 10 in a with the value 4."
      ],
      [
       "a:4 b:4",
       "These are the values after a = b, but the last assignment changes b to 7 before printing."
      ],
      [
       "a:4 b:7",
       "Correct. a takes a copy of b while b is 4, and only b changes to 7 afterwards."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "After <code>a = 2+(b=5);</code> what are the values of a and b?",
     "o": [
      [
       "a = 5, b = 7",
       "The two values are exchanged here: 5 is stored in b by the inner assignment, and the sum goes to a."
      ],
      [
       "a = 7, b = 5",
       "Correct. The statement is equivalent to b = 5; a = 2 + b; so a = 2 + 5 = 7."
      ],
      [
       "a = 2, b = 5",
       "The inner assignment also gives a value (5) that is added to 2, so a cannot stay 2."
      ],
      [
       "a = 7, b = 7",
       "Only the result 7 goes to a. Nothing stores 7 in b, whose value is set inside the parentheses to 5."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "What is stored in d after <code>int d = 31%3;</code>?",
     "o": [
      [
       "1",
       "Correct. 31 = 3 * 10 + 1, and % returns the remainder, which is 1."
      ],
      [
       "10",
       "10 is the quotient, the result of 31/3. The operator here is %, which gives the remainder."
      ],
      [
       "10.3",
       "This is an approximate real division of 31 by 3. The % operator does not divide into a decimal value."
      ],
      [
       "0",
       "The remainder is 0 only when the number divides exactly, such as 30%3. 31 leaves 1."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "What is the last value printed?<pre>int sum = 0;\nsum = sum + 98;\nsum = sum - 70;\nsum = sum * 20;\ncout &lt;&lt; sum;</pre>",
     "o": [
      [
       "-1302",
       "This comes from writing everything as one line, 98 - 70*20. Here each statement is finished and stored before the next one."
      ],
      [
       "1960",
       "This is 98 * 20, which skips the statement that subtracts 70 from sum."
      ],
      [
       "560",
       "Correct. sum goes 0, 98, 28, and then 28 * 20 = 560."
      ],
      [
       "28",
       "28 is the value after the subtraction. The multiplication by 20 comes after it."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "In <code>z = p * r % q + w / x - y;</code> which operator is applied <b>second</b>?",
     "o": [
      [
       "<code>/</code>",
       "The division is the third step: it is on the same level as * and %, but it stands to the right of both."
      ],
      [
       "<code>+</code>",
       "The addition is the fourth step. It waits until all of *, % and / are finished."
      ],
      [
       "<code>*</code>",
       "The multiplication is the first step, because it is the leftmost operator of the highest level here."
      ],
      [
       "<code>%</code>",
       "Correct. *, / and % have the same level and go from left to right, so % comes just after p * r."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "What does this print?<pre>float b;\nb = ( 5 * 2 - 3 ) / 6;\ncout &lt;&lt; b;</pre>",
     "o": [
      [
       "1.16667",
       "This would be the result with 6.0. Both 7 and 6 are integers, so the fraction is lost before storing in b."
      ],
      [
       "1",
       "Correct. The parentheses give 10 - 3 = 7, and 7 / 6 is an integer division that gives 1."
      ],
      [
       "10",
       "This ignores the parentheses: 5*2 - 3/6 = 10 - 0 = 10, which is the value of c in the lecture example."
      ],
      [
       "0",
       "The quotient would be 0 only if the top were smaller than 6. Here it is 7."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "What is the value of <code>4 + 2 / 4 * 8</code> in C++?",
     "o": [
      [
       "4",
       "Correct. 2/4 = 0 (integer division), then 0*8 = 0, then 4 + 0 = 4."
      ],
      [
       "8",
       "This uses the real value 2/4 = 0.5, so 4 + 4. In C++ 2/4 between integers is 0."
      ],
      [
       "12",
       "This works from left to right without precedence, with decimals: 6/4 = 1.5 and 1.5*8 = 12."
      ],
      [
       "4.0625",
       "This does 4*8 before the division, 2/32. Operators * and / are on the same level and go from left to right."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "With grade1 = 8.5, grade2 = 12.0 and grade3 = 9.0 (all float), what does this store in avg?<pre>avg = grade1 + grade2\n      + grade3 / 3.0;</pre>",
     "o": [
      [
       "9.83333",
       "This is the true average, but it needs parentheses around the sum: (grade1 + grade2 + grade3) / 3.0."
      ],
      [
       "29.5",
       "This is the sum of the three grades with no division at all, but grade3 is divided by 3.0."
      ],
      [
       "23.5",
       "Correct. The division is done first: 9.0 / 3.0 = 3, then 8.5 + 12 + 3 = 23.5."
      ],
      [
       "12.5",
       "This divides grade2 instead: 8.5 + 12/3.0 = 12.5, and leaves grade3 out of the sum."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "After <code>B = 3; A = B++;</code> what are the values of A and B?",
     "o": [
      [
       "A = 4, B = 4",
       "This is the result of the prefix form A = ++B, where B is increased before it is copied."
      ],
      [
       "A = 3, B = 4",
       "Correct. The value of B (3) is copied to A, and then B is increased to 4."
      ],
      [
       "A = 3, B = 3",
       "The copy is right, but B++ still increases B after the copy, so B cannot stay 3."
      ],
      [
       "A = 4, B = 3",
       "It is reversed: ++ changes B itself, not A, and A receives the old value of B."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Suppose a = 2, b = 3 and c = 6. Which condition evaluates to <b>true</b>?",
     "o": [
      [
       "<code>(a == 5)</code>",
       "a holds 2, which is not equal to 5, so this condition is false."
      ],
      [
       "<code>(b+4 &gt; a*c)</code>",
       "The arithmetic comes first: 3+4 = 7 and 2*6 = 12, and 7 &gt; 12 is false."
      ],
      [
       "<code>(a*b != c)</code>",
       "a*b is 6 and c is 6. They are equal, so \"not equal\" is false."
      ],
      [
       "<code>(a*b &gt;= c)</code>",
       "Correct. 2*3 = 6, and 6 &gt;= 6 is true because &gt;= accepts equality."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "payCode holds 1. The statement <code>if ( payCode = 4 )</code> followed by a cout prints the message only if payCode was already 4.",
     "o": [
      [
       "True",
       "That is what == does. A single = stores 4 in payCode, so the old value 1 is not tested at all."
      ],
      [
       "False",
       "Correct. The single = sets payCode to 4; 4 is nonzero, so the condition is true and the message is printed."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Given int i = 3, k = 5, j = 0, m = -2. Which expression is <b>true</b>?",
     "o": [
      [
       "<code>(i &gt; k) || (j &lt; i)</code>",
       "Correct. 3 &gt; 5 is false, but 0 &lt; 3 is true, and OR needs only one true operand."
      ],
      [
       "<code>!(k &gt; 0)</code>",
       "k &gt; 0 is true because k is 5, and the operator ! reverses it to false."
      ],
      [
       "<code>(i &lt; 0) &amp;&amp; (j &lt; 7)</code>",
       "j &lt; 7 is true, but 3 &lt; 0 is false, and AND needs both operands to be true."
      ],
      [
       "<code>(m &gt; k) || (j &gt; 0)</code>",
       "-2 &gt; 5 is false and 0 &gt; 0 is false. OR is false when both operands are false."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Given int i = 4, what is the output?<pre>cout &lt;&lt; (14+4*4 &lt;\n         5*(4+3) - ++i);</pre>",
     "o": [
      [
       "1",
       "This is what you get with the postfix i++, which would compare 30 with 35 - 4 = 31. The prefix makes i = 5 first."
      ],
      [
       "30",
       "30 is the value of each side. The operator &lt; compares them, and cout prints the result of the comparison."
      ],
      [
       "0",
       "Correct. Left side 14 + 16 = 30, right side 35 - 5 = 30, and 30 &lt; 30 is false, printed as 0."
      ],
      [
       "false",
       "The comparison is false, but cout prints a Boolean value as the number 0, not as a word ‡"
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "What value does <code>7==5+2 ? 4 : 3</code> return?",
     "o": [
      [
       "3",
       "This would be right if the condition were false, as in 7==5. Here 5+2 is calculated first and equals 7."
      ],
      [
       "7",
       "7 is only one side of the comparison. The operator returns one of the two results, 4 or 3."
      ],
      [
       "1",
       "1 is the value of the comparison 7==5+2 alone. The conditional operator uses it to choose between 4 and 3."
      ],
      [
       "4",
       "Correct. + is done before ==, so 7 == 7 is true and the first result, 4, is returned."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "What does <code>float a = 31/3; cout &lt;&lt; a;</code> really print?",
     "o": [
      [
       "10",
       "Correct. 31 and 3 are integers, so the division gives 10 before the value is stored in the float."
      ],
      [
       "10.3",
       "The lecture slide writes this, but the fraction is already lost. You need 31.0/3 to keep it ‡"
      ],
      [
       "10.3333",
       "This is the output of 31.0/3, where one side is a decimal number. Here both sides are integers."
      ],
      [
       "1",
       "1 is the remainder, the result of 31%3. The operator in this line is /."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the output?<pre>int x = 17;\nx %= 5;\nx *= 4;\nx -= 3;\ncout &lt;&lt; x;</pre>",
     "o": [
      [
       "9",
       "This uses 17/5 = 3 in the first step, then 12 - 3 = 9. The operator is %=, which keeps the remainder 2."
      ],
      [
       "5",
       "Correct. 17%5 = 2, then 2*4 = 8, then 8 - 3 = 5."
      ],
      [
       "8",
       "8 is the value after x *= 4. The last statement still subtracts 3 from it."
      ],
      [
       "2",
       "2 is only the value after the first statement; two more operations are applied to x."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the output, with a = 6 and b = 3?<pre>cout &lt;&lt; \"a*b=\" &lt;&lt; a*b;</pre>",
     "o": [
      [
       "18=18",
       "The text inside the quotes is never calculated. It is printed exactly as it is written."
      ],
      [
       "a*b=a*b",
       "The second a*b is outside the quotes, so it is an expression and its value is printed."
      ],
      [
       "a*b=18",
       "Correct. The quoted part is printed as text, and a*b outside the quotes is calculated: 6*3 = 18."
      ],
      [
       "18",
       "This drops the quoted text. cout prints both parts one after the other, text first."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the output?<pre>int k = 4;\ncout &lt;&lt; k++ &lt;&lt; \" \";\ncout &lt;&lt; k;</pre>",
     "o": [
      [
       "5 5",
       "This is the output with the prefix ++k. The postfix prints the old value first."
      ],
      [
       "4 4",
       "k really changes after the first cout, so the second cout must show the new value."
      ],
      [
       "5 4",
       "It is reversed. k++ gives the old value 4 and then k becomes 5; it never goes back to 4."
      ],
      [
       "4 5",
       "Correct. The postfix prints 4, then k becomes 5, and the second cout prints 5."
      ]
     ],
     "a": 3
    },
    {
     "q": "The expression <code>a || b</code> is false only when both a and b are false.",
     "o": [
      [
       "True",
       "Correct. OR is true if either one of its operands is true, so the only false row of its table is false with false."
      ],
      [
       "False",
       "The truth table of || has three true rows and one false row, and that false row has both operands false."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the output?<pre>int count = 7, n = 2;\nfloat r = count / n;\ncout &lt;&lt; r &lt;&lt; \" \"\n     &lt;&lt; static_cast&lt;float&gt;(count) / n;</pre>",
     "o": [
      [
       "3.5 3.5",
       "The first division is between two ints, so its fraction is lost before the value goes into r."
      ],
      [
       "3 3.5",
       "Correct. 7 / 2 is an integer division, 3. With the cast it is 7.0 / 2 = 3.5."
      ],
      [
       "3 3",
       "The cast makes the first operand 7.0, so the second result keeps its fraction."
      ],
      [
       "3.5 3",
       "This is the wrong way round: the cast is in the second expression, not in the first."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which condition is the exact opposite of <code>x &gt;= 1 &amp;&amp; x &lt;= 10</code>?",
     "o": [
      [
       "<code>x &lt; 1 &amp;&amp; x &gt; 10</code>",
       "The parts are negated but && was not exchanged. No number is below 1 and above 10 at once, so it is always false."
      ],
      [
       "<code>x &lt;= 1 || x &gt;= 10</code>",
       "This also rejects 1 and 10, which the original condition accepts."
      ],
      [
       "<code>x &gt; 1 || x &lt; 10</code>",
       "The comparisons are not negated correctly; this is true for every number."
      ],
      [
       "<code>x &lt; 1 || x &gt; 10</code>",
       "Correct. De Morgan: negate each comparison and exchange && with ||."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the output?<pre>int a = 7, b = 4;\ncout &lt;&lt; (a &lt; b ? a : b);</pre>",
     "o": [
      [
       "7",
       "7 is a, the result after the question mark. It is returned only if the condition is true, and 7 &lt; 4 is false."
      ],
      [
       "4",
       "Correct. Is 7 &lt; 4? No, the condition is false, so the operator returns the second result, b = 4 (L3, Conditional Operator). We ran it: 4."
      ],
      [
       "0",
       "0 would be printed for the comparison (a &lt; b) alone. Here the operator returns a or b, not the truth value."
      ],
      [
       "error",
       "The syntax condition ? result1 : result2 is complete and correct, so it compiles and runs."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "When a=19, c= ++a/2, what will be the value of c?",
     "o": [
      [
       "19",
       "19 is the old value of a. It was increased to 20 and then divided by 2."
      ],
      [
       "10",
       "Correct. Prefix <code>++a</code> comes first: a = 20. Then c = 20 / 2 = 10 (L3, Incremental / Decremental Operators). We ran it: 10."
      ],
      [
       "21",
       "21 would mean adding 2 to a. The expression adds 1 and then divides by 2."
      ],
      [
       "18",
       "18 comes from decreasing a; the operator here is ++ and there is a division as well."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The decrement operator (--) decrements by two the value stored in a variable.",
     "o": [
      [
       "True",
       "To decrease by two you write x -= 2. The two minus signs are one operator that subtracts only 1."
      ],
      [
       "False",
       "Correct. The operator -- reduces the value by <b>one</b>; it is equivalent to -=1 (L3, Incremental / Decremental Operators)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "If an expression contains more than one operator having the same priority, those operators are evaluated from right to left.",
     "o": [
      [
       "True",
       "Right to left would make 10 - 4 - 3 equal 9, but C++ gives 3 because it works from the left."
      ],
      [
       "False",
       "Correct. Operators of the same level, such as * / % or + -, are evaluated from <b>left to right</b> (L3, Operator Precedence)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "When a=20, c= --a, what will be the value of c?",
     "o": [
      [
       "19",
       "Correct. Prefix <code>--a</code> decreases a first, then its new value is used: a becomes 19, so c = 19 (L3, Incremental / Decremental Operators)."
      ],
      [
       "20",
       "20 is the old value. It would be the answer for the postfix form c = a--."
      ],
      [
       "21",
       "21 comes from increasing a; the operator here is -- not ++."
      ],
      [
       "18",
       "18 means subtracting 2, but -- subtracts only 1."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which of the following is an example of compound assignment statement in C++?",
     "o": [
      [
       "a+=10;",
       "Correct. A compound assignment joins an operation with the assignment: a+=10 means a = a + 10 (L3, Accumulation Operators)."
      ],
      [
       "a=+15;",
       "This is a simple assignment of the value +15 to a; the operator =+ does not exist."
      ],
      [
       "a=b;",
       "This is the ordinary assignment operator: it only copies b into a."
      ],
      [
       "a==5;",
       "This is the equality operator: it compares a with 5 and assigns nothing."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "To add a value 1 to variable x, you write:",
     "o": [
      [
       "x=x+1;",
       "Correct. <code>x = x + 1;</code> takes the value of x, adds 1 and stores the result back in x. It equals <code>x += 1;</code> and <code>x++;</code> (L3, Incremental / Decremental Operators)."
      ],
      [
       "1+x=x;",
       "The left side of = must be a variable (lvalue). 1+x is an expression, so this is a compilation error."
      ],
      [
       "x:=1;",
       ":= is not a C++ operator (Pascal uses it for assignment), so this does not compile."
      ],
      [
       "x=+1;",
       "This stores +1 in x, so the old value is lost. The compound operator is +=, not =+."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Exam 2022/23 First Term"
    },
    {
     "q": "When a=15, c= --a, what will be the value of c?",
     "o": [
      [
       "6",
       "6 has no relation to a = 15; decreasing by one gives 14."
      ],
      [
       "7",
       "7 looks like half of 15, but there is no division in the statement."
      ],
      [
       "8",
       "8 is not reached by decreasing 15 once; the result is 14."
      ],
      [
       "14",
       "Correct. Prefix <code>--a</code> decreases a first, then its new value is used: a becomes 14, so c = 14 (L3, Incremental / Decremental Operators)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "Which operator has highest precedence?",
     "o": [
      [
       "( )",
       "Correct. Parentheses are \"evaluated first\" in the rules of operator precedence (L3, Operator Precedence)."
      ],
      [
       "=",
       "Assignment is applied last, after the whole right side is calculated (number 6 in the lecture example)."
      ],
      [
       "*",
       "Multiplication is evaluated second, after the parentheses."
      ],
      [
       "++",
       "Increment is applied before * and +, but an expression in parentheses is evaluated first."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "When a=12, c= --a, what will be the value of c?",
     "o": [
      [
       "13",
       "13 would come from ++a, which increases the value."
      ],
      [
       "11",
       "Correct. Prefix <code>--a</code> decreases a first, then its new value is used: a becomes 11, so c = 11 (L3, Incremental / Decremental Operators)."
      ],
      [
       "12",
       "12 is the old value; it would be the answer for the postfix c = a--."
      ],
      [
       "10",
       "10 means subtracting 2, but -- subtracts only 1."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "When a=10, c= --a, what will be the value of c?",
     "o": [
      [
       "6",
       "6 would need four decreases; -- is applied only once."
      ],
      [
       "7",
       "7 would need three decreases; -- is applied only once."
      ],
      [
       "8",
       "8 means subtracting 2, but -- subtracts only 1."
      ],
      [
       "9",
       "Correct. Prefix <code>--a</code> decreases a first, then its new value is used: a becomes 9, so c = 9 (L3, Incremental / Decremental Operators)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "In C++ addition is always evaluated before subtraction.",
     "o": [
      [
       "True",
       "In 10 - 4 + 3 the subtraction is done first, because it is on the left, and the result is 9."
      ],
      [
       "False",
       "Correct. + and - have the same level; if there are several they are evaluated from left to right (L3, Operator Precedence)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "When a=7, c= a++, what will be the value of c?",
     "o": [
      [
       "6",
       "6 would come from decreasing a before the copy, but the operator is ++."
      ],
      [
       "7",
       "Correct. Postfix: the value of a is used first, so c = 7, and then a becomes 8 (L3, Example 2: B = 3; A = B++)."
      ],
      [
       "8",
       "8 is the new value of a, not c. c would be 8 with the prefix form ++a."
      ],
      [
       "9",
       "9 would need adding 2; the operator adds only 1, and to a, after the copy."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "The operators AND (&amp;&amp;) and Logical OR (||) are............operators.",
     "o": [
      [
       "Logical",
       "Correct. Logical operators combine two or more conditions: &amp;&amp; is AND, || is OR, ! is NOT (L3, Logical Operators)."
      ],
      [
       "Equality",
       "The equality operators are == and !=; they compare two values."
      ],
      [
       "Class member",
       "Class member operators such as the dot reach the members of an object ‡; they do not combine conditions."
      ],
      [
       "Comma",
       "The comma operator separates expressions, for example inside a for header (L5)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "............is the increment Operator in C++.",
     "o": [
      [
       "++",
       "Correct. The increase operator ++ increases by one the value stored in a variable (L3, Incremental / Decremental Operators)."
      ],
      [
       "+*",
       "+* is not a C++ operator.  It is two different operators written side by side."
      ],
      [
       "*+",
       "*+ is not a C++ operator either, and it increases nothing."
      ],
      [
       "-",
       "The minus sign subtracts. It is also the sign used in the decrement operator --."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "Which operation is used as Logical 'AND'?",
     "o": [
      [
       "Operator &amp;",
       "A single &amp; is the address (and reference) operator, not the logical AND."
      ],
      [
       "Operator ||",
       "|| is the logical OR: true if either one of the two operands is true."
      ],
      [
       "Operator &amp;&amp;",
       "Correct. The operator &amp;&amp; corresponds to the Boolean logical operation AND; it is true only if both operands are true (L3, Logical Operators)."
      ],
      [
       "Operator +",
       "+ adds two numbers; it does not combine conditions."
      ]
     ],
     "a": 2,
     "src": "Exam 2020/21"
    },
    {
     "q": "When a=6, c= ++a, what will be the value of c?",
     "o": [
      [
       "6",
       "6 would be the answer for the postfix form c = a++."
      ],
      [
       "7",
       "Correct. Prefix: a is increased first to 7 and then copied, so c = 7 (L3, Example 1: B = 3; A = ++B)."
      ],
      [
       "8",
       "8 means adding 2; the operator ++ adds only 1."
      ],
      [
       "9",
       "9 means adding 3; the operator ++ adds only 1."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    },
    {
     "q": "What is the value of x after the following statement? double x = 5; x += 2.0 * 3.0; x -= 2.0;",
     "o": [
      [
       "5.75",
       "5.75 does not come from any step here: there is no division in the statements."
      ],
      [
       "9.0",
       "Correct. 2.0 * 3.0 = 6.0 first, then x = 5 + 6 = 11, then x = 11 - 2 = 9 (L3, Accumulation Operators). cout would print it as 9."
      ],
      [
       "True",
       "True is a Boolean value. These statements are arithmetic, not a comparison."
      ],
      [
       "3",
       "3 would come from ignoring the addition: 5 - 2 = 3."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 4,
   "title": "Selection: if, if…else and switch",
   "notes": [
    {
     "h": "The three selection statements",
     "table": [
      [
       "Statement",
       "The slides call it",
       "What it does"
      ],
      [
       "<code>if</code>",
       "single-selection statement",
       "Either performs (selects) an action if a condition is true, or skips the action if the condition is false"
      ],
      [
       "<code>if…else</code>",
       "double-selection statement",
       "Performs an action if a condition is true, or performs a different action if the condition is false"
      ],
      [
       "<code>switch</code>",
       "multiple-selection statement",
       "Performs one of many different actions, depending on the value of an integer expression"
      ]
     ],
     "pts": [
      "<b>C++ provides three types of selection statements</b>: <code>if</code>, <code>if…else</code> and <code>switch</code>. A selection statement lets the program choose which statements run.",
      "The words single, double and multiple count the <b>different actions</b> to choose from: one action that is selected or ignored, two different actions, or many different actions.",
      "The lab says it this way: when we need to execute a block of statements <b>only when a given condition is true</b>, we use an if statement OR switch case."
     ]
    },
    {
     "h": "The if statement: syntax, block, flowchart, pseudocode",
     "pts": [
      "<code>if</code> is a <b>single-selection statement</b> because it selects or ignores an action. The action is either a single statement or a group of statements within braces <code>{ }</code>.",
      "<b>Syntax in C++</b>, two forms:<pre>if (condition) statement\n\nif (condition) {\n  // block of code to be executed\n  // if the condition is true\n}</pre>",
      "<b>One statement:</b> this prints <code>x is 100</code> only if the value stored in x is 100:<pre>if (x == 100)\n  cout &lt;&lt; \"x is 100\";</pre>",
      "<b>More than a single statement:</b> specify a <b>block</b> using braces:<pre>if (x == 100)\n{\n  cout &lt;&lt; \"x is \";\n  cout &lt;&lt; x;\n}</pre>",
      "<b>Without the braces only the first statement belongs to the if.</b> The next one always runs, even if it is written further to the right. ‡ Example: with x = 3 this prints only <code>B</code>:<pre>if (x &gt; 5)\n  cout &lt;&lt; \"A\";\n  cout &lt;&lt; \"B\";</pre>",
      "<b>Flowchart of if:</b> an arrow enters a diamond \"Test expression\". <b>True</b> goes down to the rectangle \"Body of if\" and then to \"Statement just below if\". <b>False</b> goes around the body, straight to \"Statement just below if\".",
      "<b>Pseudocode of if:</b><pre>If Expression\n   Action</pre>",
      "<b>Example of the slide:</b> print passed only if the grade is greater than or equal to 60.<br>C++:<pre>if (grade &gt;= 60)\n  cout &lt;&lt; \"passed\";</pre>Pseudocode:<pre>if student's grade is greater than or equal to 60\n   print \"passed\"</pre>Flowchart: diamond <code>grade &gt;= 60</code>; true goes to \"print Passed\" and joins the exit; false goes straight to the exit. With 60 it prints passed, with 59 it prints nothing."
     ],
     "fig": [
      "cp-if-braces"
     ],
     "figAt": {
      "cp-if-braces": 4
     },
     "figH": {
      "cp-if-braces": "Which lines belong to the if?"
     }
    },
    {
     "h": "if programs: positive number, sorting two numbers, absolute value",
     "pts": [
      "<b>1. Print a positive number entered by the user; a negative number is skipped.</b><pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number;\n  cout &lt;&lt; \"Enter an integer: \";\n  cin &gt;&gt; number;\n  // checks if the number is positive\n  if (number &gt; 0) {\n    cout &lt;&lt; \"You entered a positive integer: \"\n         &lt;&lt; number &lt;&lt; endl;\n  }\n  cout &lt;&lt; \"This statement is always executed.\";\n  return 0;\n}</pre>",
      "<b>Run 1:</b><pre>Enter an integer: 5\nYou entered a positive integer: 5\nThis statement is always executed.</pre><b>Run 2:</b><pre>Enter an integer: -5\nThis statement is always executed.</pre>The last line is outside the if, so it is always executed. (The slide's sample output says \"positive number\" where its code prints \"positive integer\". ‡)",
      "<b>2. Sorting two numbers.</b> If the first is bigger than the second, swap them using a third variable:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  cout &lt;&lt; \"Enter two integers: \";\n  int Value1, Value2, RememberValue1;\n  cin &gt;&gt; Value1 &gt;&gt; Value2;\n  if (Value1 &gt; Value2) {\n    RememberValue1 = Value1;\n    Value1 = Value2;\n    Value2 = RememberValue1;\n  }\n  cout &lt;&lt; \"The input in sorted order: \"\n       &lt;&lt; Value1 &lt;&lt; \" \" &lt;&lt; Value2 &lt;&lt; endl;\n  return 0;\n}</pre>",
      "<b>Trace with input 9 4</b> (<code>9 &gt; 4</code> is true):<pre>step                        V1  V2  Remember\nstart                        9   4   -\nRememberValue1 = Value1      9   4   9\nValue1 = Value2              4   4   9\nValue2 = RememberValue1      4   9   9</pre>Output: <code>The input in sorted order: 4 9</code>. With input 4 9 the condition is false, nothing moves, and the output is the same.",
      "<b>Its flowchart:</b> diamond <code>value2 &lt; value1</code> (\"Are the numbers out of order?\"). True: a rectangle with the three swap statements (\"rearranged into the proper order\"). False: go around it (\"the numbers were initially in order\"). Both paths meet: \"The numbers are in order\".",
      "<b>3. Absolute value of a negative number:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int value;\n  cout &lt;&lt; \"Input the number: \";\n  cin &gt;&gt; value;\n  /* check whether the number is negative */\n  if (value &lt; 0) {\n    /* if it is negative, make it positive */\n    value = -value;\n    cout &lt;&lt; \"The absolute number is: \"\n         &lt;&lt; value &lt;&lt; endl;\n  }\n  return 0;\n}</pre>",
      "Input -8: <code>value = -(-8) = 8</code>, output <code>The absolute number is: 8</code>. Input 8: the condition is false and, because the <code>cout</code> is inside the braces, nothing is printed after the prompt.",
      "<b>Its flowchart:</b> diamond <code>Value &lt; 0</code> (\"Is our number negative?\"). True: <code>Value = -Value</code> (its additive inverse). False: \"our number is fine as is\". After they meet, the number is definitely nonnegative."
     ],
     "fig": [
      "cp-if-swap"
     ],
     "figAt": {
      "cp-if-swap": 3
     },
     "figH": {
      "cp-if-swap": "Sorting two numbers: why the third variable?"
     }
    },
    {
     "h": "The if…else statement",
     "pts": [
      "<code>if…else</code> is a <b>double-selection statement</b> because it selects between <b>two different actions</b> (or groups of actions).",
      "If the test expression is <b>true</b>, it executes the body of <code>if</code> and skips the body of <code>else</code>. If it is <b>false</b>, it skips the body of <code>if</code> and executes the body of <code>else</code>. Never both.",
      "<b>Syntax:</b><pre>if (Expression)\n  Action1\nelse\n  Action2</pre>For more than a single statement we must group them in a block by enclosing them in braces <code>{ }</code>.",
      "<b>Example:</b> prints <code>x is 100</code> if x is 100; if it has not, and only if not, prints <code>x is not 100</code>:<pre>if (x == 100)\n  cout &lt;&lt; \"x is 100\";\nelse\n  cout &lt;&lt; \"x is not 100\";</pre>",
      "<b>Flowchart:</b> one diamond \"Test expression\" with two exits: True to \"Body of if\", False to \"Body of else\". Both join before \"Statement just below if..else\".<br><b>Pseudocode:</b><pre>If Expression\n   Action1\nelse\n   Action2</pre>",
      "<b>Passed or failed, two ways.</b> With if…else:<pre>if (grade &gt;= 60)\n  cout &lt;&lt; \"passed\";\nelse\n  cout &lt;&lt; \"failed\";</pre>With the <b>conditional operator</b>:<pre>cout &lt;&lt; (grade &gt;= 60 ? \"Passed\" : \"Failed\");</pre>Pseudocode: if student's grade is greater than or equal to 60, print \"Passed\", else print \"Failed\". Flowchart: diamond <code>Grade &gt;= 60</code>, false to Print \"failed\", true to Print \"passed\".",
      "<b>Every else needs an if, but an if does not need an else.</b> <code>else</code> is optional."
     ],
     "fig": [
      "cp-if-else"
     ],
     "figAt": {
      "cp-if-else": 5
     },
     "figH": {
      "cp-if-else": "if, if…else and ? : with your own grade"
     }
    },
    {
     "h": "if…else programs",
     "pts": [
      "<b>1. Guess a secret number</b> (the secret is a constant, 10):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int n;\n  const int secret = 10;\n  cout &lt;&lt; \"Enter a number: \";\n  cin &gt;&gt; n;\n  if (n == secret)\n    cout &lt;&lt; \"You guessed right.\";\n  else\n    cout &lt;&lt; \"Try again, your guess is wrong.\";\n  return 0;\n}</pre>10 prints <code>You guessed right.</code>; 7 prints <code>Try again, your guess is wrong.</code>",
      "<b>2. Print a number squared if it is not greater than 100:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int n, squared;\n  cout &lt;&lt; \"Enter a number: \" &lt;&lt; endl;\n  cin &gt;&gt; n;\n  if (n &lt;= 100) {\n    squared = n * n;\n    cout &lt;&lt; squared;\n  }\n  else\n    cout &lt;&lt; \"Your number is greater than 100\";\n  return 0;\n}</pre>12 prints 144; 100 prints 10000; 101 prints <code>Your number is greater than 100</code>. The slide's title says \"less than 100\", but its condition <code>n &lt;= 100</code> includes 100. ‡",
      "<b>3. Finding the maximum of two numbers:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int Value1;\n  int Value2;\n  int Max;\n  cout &lt;&lt; \"Enter two integers: \" &lt;&lt; endl;\n  cin &gt;&gt; Value1 &gt;&gt; Value2;\n  if (Value1 &lt; Value2) {\n    Max = Value2;\n  }\n  else {\n    Max = Value1;\n  }\n  cout &lt;&lt; \"Maximum of inputs is: \" &lt;&lt; Max &lt;&lt; endl;\n  return 0;\n}</pre>Input 14 25: <code>14 &lt; 25</code> is true, Max = 25. Input 25 14: false, Max = 25. Input 6 6: false, Max = 6, which is still right.",
      "<b>Its flowchart:</b> diamond <code>Value1 &lt; Value2</code>. True: <code>Max = Value2</code>. False: <code>Max = Value1</code> (Value1 is at least as large as Value2). \"Either case, Max is set correctly.\"",
      "<b>4. Positive or negative (0 counts as positive here):</b><pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number;\n  cout &lt;&lt; \"Enter an integer: \";\n  cin &gt;&gt; number;\n  if (number &gt;= 0) {\n    cout &lt;&lt; \"You entered a positive integer: \"\n         &lt;&lt; number &lt;&lt; endl;\n  }\n  else {\n    cout &lt;&lt; \"You entered a negative integer: \"\n         &lt;&lt; number &lt;&lt; endl;\n  }\n  cout &lt;&lt; \"This line is always printed.\";\n  return 0;\n}</pre><pre>Enter an integer: -4\nYou entered a negative integer: -4\nThis line is always printed.</pre>",
      "<b>The lab's version</b> tests <code>Num &gt; 0</code>. Its pseudocode:<pre>Step1: START\nStep2: PRINT \"Enter a Number\"\nStep3: READ Num\nStep4: IF Num&gt;0\n       THEN PRINT \"Number is Positive\"\n       ELSE PRINT \"Number is Negative\"\n       END IF\nStep5: END</pre>General form in the lab: <code>IF condition THEN sequence 1 ELSE sequence 2 ENDIF</code>.",
      "<b>The lab's flowchart:</b> oval Start; parallelogram Print \"Enter a Number\"; parallelogram Read Num; diamond <code>Num&gt;0</code>; Yes to parallelogram Print positive, No to parallelogram Print negative; both to oval End.",
      "<b>Watch 0 in the lab's version:</b> <code>0 &gt; 0</code> is false, so it prints Number is Negative, which is wrong. That is why the lab exercise asks you to add: if the number equals zero, print \"Number is Zero\". The next section solves it."
     ]
    },
    {
     "h": "Nested if…else (else if): more than two conditions",
     "pts": [
      "<b>The nested if…else statement</b> allows you to check for multiple test expressions and execute different codes for more than two conditions.",
      "<b>Syntax:</b><pre>if (testExpression1) {\n  // runs if testExpression1 is true\n}\nelse if (testExpression2) {\n  // runs if testExpression1 is false\n  // and testExpression2 is true\n}\nelse if (testExpression3) {\n  // runs if 1 and 2 are false\n  // and testExpression3 is true\n}\n.\n.\nelse {\n  // runs if all test expressions are false\n}</pre>",
      "<b>Pseudocode:</b><pre>If Expression1\n   Action1\nelseif Expression2\n   Action2\nelseif Expression3\n   Action3\nelseif Expression4\n   Action4\n   .\n   .</pre>",
      "<b>Flowchart:</b> Start; diamond \"If Condition\": True to \"If Body\"; False to a second diamond \"Nested If Condition\": True to \"Nested If Body\", False to \"Nested Else Body\". All bodies join at \"Statement just below if\", then Exit.",
      "<b>Positive, negative or zero</b> (this is also the answer to the lab exercise \"add zero\"):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number;\n  cout &lt;&lt; \"Enter an integer: \";\n  cin &gt;&gt; number;\n  if (number &gt; 0) {\n    cout &lt;&lt; \"You entered a positive integer: \"\n         &lt;&lt; number &lt;&lt; endl;\n  }\n  else if (number &lt; 0) {\n    cout &lt;&lt; \"You entered a negative integer: \"\n         &lt;&lt; number &lt;&lt; endl;\n  }\n  else {\n    cout &lt;&lt; \"You entered 0.\" &lt;&lt; endl;\n  }\n  cout &lt;&lt; \"This line is always printed.\";\n  return 0;\n}</pre><pre>Enter an integer: 0\nYou entered 0.\nThis line is always printed.</pre>",
      "<b>The lab's three traces</b> use the chain <code>number &gt; 0</code>, then <code>number == 0</code>, then else. (1) number = 2: the 1st condition is true, its code runs, then jump to the code after the if. (2) number = 0: the 1st is false, the 2nd is true. (3) number = -2: all conditions are false, so the else code runs. In all three the program continues at \"code after if\".",
      "<b>An if inside an if</b> (outer and inner) solves the same problem:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int num;\n  cout &lt;&lt; \"Enter an integer: \";\n  cin &gt;&gt; num;\n  // outer if condition\n  if (num != 0) {\n    // inner if condition\n    if (num &gt; 0) {\n      cout &lt;&lt; \"The number is positive.\" &lt;&lt; endl;\n    }\n    // inner else condition\n    else {\n      cout &lt;&lt; \"The number is negative.\" &lt;&lt; endl;\n    }\n  }\n  // outer else condition\n  else {\n    cout &lt;&lt; \"The number is 0 and it is neither \"\n         &lt;&lt; \"positive nor negative.\" &lt;&lt; endl;\n  }\n  cout &lt;&lt; \"This line is always printed.\" &lt;&lt; endl;\n  return 0;\n}</pre>5 prints The number is positive; -5 prints The number is negative; 0 goes to the outer else. The last line is always printed.",
      "<b>An else belongs to the nearest if before it that has no else</b>, whatever the indentation. Use braces to say what you mean. ‡"
     ],
     "fig": [
      "cp-if-sign"
     ],
     "figAt": {
      "cp-if-sign": 6
     },
     "figH": {
      "cp-if-sign": "Positive, negative or zero: three versions, line by line"
     }
    },
    {
     "h": "Degree to grade with else if",
     "table": [
      [
       "Grade",
       "Condition",
       "Message"
      ],
      [
       "A",
       "Degree is greater than or equal to 90",
       "Excellent....Your grade is A"
      ],
      [
       "B",
       "Degree is greater than or equal to 80",
       "Very Good....Your grade is B"
      ],
      [
       "C",
       "Degree is greater than or equal to 70",
       "Good....Your grade is C"
      ],
      [
       "Fail",
       "Degree is less than 70",
       "You Fail"
      ]
     ],
     "pts": [
      "<b>The program</b> first checks that the degree is in the range 0 to 100, then finds the grade:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int degree;\n  cout &lt;&lt; \"Please enter your degree, it should be \"\n       &lt;&lt; \"in the range from 0 to 100 \";\n  cin &gt;&gt; degree;\n  if (degree &gt;= 0 &amp;&amp; degree &lt;= 100) {\n    if (degree &gt;= 90)\n      cout &lt;&lt; \"Excellent....Your grade is A\";\n    else if (degree &gt;= 80)\n      cout &lt;&lt; \"Very Good....Your grade is B\";\n    else if (degree &gt;= 70)\n      cout &lt;&lt; \"Good....Your grade is C\";\n    else\n      cout &lt;&lt; \"You Fail\";\n  }\n  else\n    cout &lt;&lt; \"You enter a wrong degree, you should \"\n         &lt;&lt; \"enter a number between 0 and 100\";\n  return 0;\n}</pre>",
      "<b>Traces:</b> 95 gives A. 90 gives A (<code>&gt;=</code> includes 90). 89 gives B. 70 gives C. 69 gives You Fail. 101 and -1 give the wrong degree message.",
      "<b>Why <code>else if (degree &gt;= 80)</code> does not need <code>&amp;&amp; degree &lt; 90</code>:</b> we reach it only when <code>degree &gt;= 90</code> was false.",
      "<b>The order matters.</b> Test the highest limit first. If <code>degree &gt;= 70</code> came first, a 95 would print grade C, because the first true condition wins.",
      "<b>As the slide wrote it, it does not compile:</b> it uses <code>&gt; =</code> and <code>&lt; =</code> with a space (the two characters must touch), curly quotes “ ” instead of <code>\"</code>, <code>void main</code>, and no <code>using namespace std;</code>. The version above is corrected. ‡"
     ],
     "fig": [
      "cp-if-grade"
     ],
     "figAt": {
      "cp-if-grade": 3
     },
     "figH": {
      "cp-if-grade": "From degree to grade: the first true condition wins"
     }
    },
    {
     "h": "The switch statement: how it works",
     "pts": [
      "<code>switch</code> is a <b>multiple-selection statement</b> because it selects among many different actions (or groups of actions). It performs one of many different actions, depending on the value of an <b>integer expression</b> (<code>int</code> or <code>char</code>, not <code>float</code>).",
      "<b>When to use it:</b> <code>if..else..if</code> executes a block of code among many alternatives. If you are checking on the value of a <b>single variable</b>, it is better to use <code>switch</code>. It is often <b>faster</b> than if...else, and its syntax is <b>clearer and easier to understand</b>.",
      "<b>C++ syntax:</b><pre>switch (n)\n{\n  case constant1:\n    // runs if n is equal to constant1\n    break;\n  case constant2:\n    // runs if n is equal to constant2\n    break;\n    .\n    .\n  default:\n    // runs if n doesn't match any constant\n}</pre>",
      "<b>Controlling expression:</b> when the flow of control reaches the switch, the program evaluates the expression in the parentheses following keyword switch. The switch compares its value with <b>each case label</b>.",
      "<b>When a case constant matches</b>, control passes to the block of code of that case. It runs until the <b>end of the switch block</b> or until a <b>break</b> is encountered.",
      "<b>default:</b> if no match occurs between the controlling expression's value and a case label, the default case executes. <b>Provide a default case in switch statements.</b>",
      "Each case can have <b>multiple statements</b>. The switch <b>does not require braces</b> around multiple statements in each case.",
      "<b>break</b> terminates the switch after processing the case, and prevents the code running into the next case.",
      "<b>If break is not used, all cases after the correct case are executed</b>, without comparing again. Example with n = 2:<pre>switch (n) {\n  case 1: cout &lt;&lt; \"One \";\n  case 2: cout &lt;&lt; \"Two \";\n  case 3: cout &lt;&lt; \"Three \";\n  default: cout &lt;&lt; \"Other\";\n}</pre>It prints <code>Two Three Other</code>.",
      "<b>Flowchart of switch:</b> a rectangle \"single expression\", then diamonds one under the other: \"equals to case constant1?\", \"constant2?\", \"constant3?\". Each Yes goes to its code block and then to the exit line; each No goes down to the next diamond; the last No goes to \"Default code\"."
     ],
     "fig": [
      "cp-sw-break"
     ],
     "figAt": {
      "cp-sw-break": 8
     },
     "figH": {
      "cp-sw-break": "Take the breaks out and watch the switch fall through"
     }
    },
    {
     "h": "Pseudocode of switch: the CASE statement (lab)",
     "pts": [
      "Four keywords, <b>CASE, OF, OTHERS, and ENDCASE</b>, and conditions are used to indicate the various alternatives.",
      "<b>The general form is:</b><pre>CASE expression OF\n  condition 1 : sequence 1\n  condition 2 : sequence 2\n  ...\n  condition n : sequence n\n  OTHERS:\n  default sequence\nENDCASE</pre>",
      "The <b>OTHERS</b> sentence with its default sequence is <b>optional</b>. Conditions are normally <b>numbers or characters</b> indicating the value of \"expression\".",
      "<b>Example:</b> use a CASE statement to display the day of the week if the variable DAY has the value 1 to 7 and an error otherwise.<pre>CASE Day OF\n  1 : OUTPUT \"Monday\"\n  2 : OUTPUT \"Tuesday\"\n  3 : OUTPUT \"Wednesday\"\n  4 : OUTPUT \"Thursday\"\n  5 : OUTPUT \"Friday\"\n  6 : OUTPUT \"Saturday\"\n  7 : OUTPUT \"Sunday\"\n  OTHERWISE OUTPUT \"Day invalid\"\nENDCASE</pre>The rule says OTHERS and the example writes OTHERWISE; both mean \"any other value\".",
      "<b>The same in C++</b> (inside main, after <code>int Day; cin &gt;&gt; Day;</code>):<pre>switch (Day) {\n  case 1: cout &lt;&lt; \"Monday\"; break;\n  case 2: cout &lt;&lt; \"Tuesday\"; break;\n  case 3: cout &lt;&lt; \"Wednesday\"; break;\n  case 4: cout &lt;&lt; \"Thursday\"; break;\n  case 5: cout &lt;&lt; \"Friday\"; break;\n  case 6: cout &lt;&lt; \"Saturday\"; break;\n  case 7: cout &lt;&lt; \"Sunday\"; break;\n  default: cout &lt;&lt; \"Day invalid\";\n}</pre>1 prints Monday, 7 prints Sunday, 8 prints Day invalid."
     ],
     "fig": [
      "cp-sw-case"
     ],
     "figAt": {
      "cp-sw-case": 4
     },
     "figH": {
      "cp-sw-case": "CASE in pseudocode, switch in C++: part by part"
     }
    },
    {
     "h": "switch program 1: simple calculator",
     "pts": [
      "<b>The program</b> reads an operator (a <code>char</code>) and two <code>float</code> operands:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  char operation;\n  float num1, num2;\n  cout &lt;&lt; \"Enter an operator (+, -, *, /): \";\n  cin &gt;&gt; operation;\n  cout &lt;&lt; \"Enter two operands: \";\n  cin &gt;&gt; num1 &gt;&gt; num2;\n  switch (operation) {\n    case '+':\n      cout &lt;&lt; num1 &lt;&lt; \" + \" &lt;&lt; num2 &lt;&lt; \" = \"\n           &lt;&lt; num1 + num2;\n      break;\n    case '-':\n      cout &lt;&lt; num1 &lt;&lt; \" - \" &lt;&lt; num2 &lt;&lt; \" = \"\n           &lt;&lt; num1 - num2;\n      break;\n    case '*':\n      cout &lt;&lt; num1 &lt;&lt; \" * \" &lt;&lt; num2 &lt;&lt; \" = \"\n           &lt;&lt; num1 * num2;\n      break;\n    case '/':\n      cout &lt;&lt; num1 &lt;&lt; \" / \" &lt;&lt; num2 &lt;&lt; \" = \"\n           &lt;&lt; num1 / num2;\n      break;\n    default:  // no case constant matches\n      cout &lt;&lt; \"Error! operator is not correct\";\n      break;\n  }\n  return 0;\n}</pre>",
      "<b>The run of the slide:</b><pre>Enter an operator (+, -, *, /): -\nEnter two operands: 2.3 4.5\n2.3 - 4.5 = -2.2</pre><code>-</code> is stored in operation, 2.3 and 4.5 in num1 and num2. Control jumps to <code>case '-'</code>, prints, then the break ends the switch.",
      "<b>If all the breaks are removed,</b> the same input also runs <code>*</code>, <code>/</code> and default after it (all cases after the correct case). It does not run <code>+</code>, which is above it.",
      "<b>Other runs:</b> <code>/</code> with 9 2 prints <code>9 / 2 = 4.5</code> (float division). <code>%</code> with 5 2 prints <code>Error! operator is not correct</code>, because no case matches.",
      "<b>The lab's flowchart:</b> Start; declare float result, num1, num2 and char op; read num1, num2, op; then four diamonds: op = '*'?, op = '/'?, op = '+'?, op = '-'?. Each Yes computes result; No goes to the next. The last No prints \"Bad op\" and ends. The four Yes paths join, print result, and end.",
      "<b>Division by zero:</b> neither the slide nor the lab checks it. A careful answer tests <code>num2 != 0</code> inside <code>case '/'</code> before dividing. ‡"
     ],
     "fig": [
      "cp-sw-calc"
     ],
     "figAt": {
      "cp-sw-calc": 4
     },
     "figH": {
      "cp-sw-calc": "Run the lab's calculator flowchart"
     }
    },
    {
     "h": "switch program 2: degree to grade",
     "table": [
      [
       "Degree",
       "temp = degree / 10",
       "Prints"
      ],
      [
       "100",
       "10",
       "Excellent....Your grade is A"
      ],
      [
       "90 to 99",
       "9",
       "Excellent....Your grade is A"
      ],
      [
       "80 to 89",
       "8",
       "Very Good....Your grade is B"
      ],
      [
       "70 to 79",
       "7",
       "Good....Your grade is C"
      ],
      [
       "0 to 69",
       "0 to 6",
       "You Fail"
      ],
      [
       "110 or more",
       "11 or more",
       "the wrong degree message"
      ]
     ],
     "pts": [
      "<b>The idea:</b> a case label is one constant, not a range like \"80 to 89\". Integer division by 10 turns each range into one number: <code>85 / 10 = 8</code>, <code>89 / 10 = 8</code>.",
      "<b>The program:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int degree, temp;\n  cout &lt;&lt; \"Please enter your degree, it should be \"\n       &lt;&lt; \"in the range from 0 to 100 \";\n  cin &gt;&gt; degree;\n  temp = degree / 10;\n  switch (temp) {\n    case 10:\n    case 9:\n      cout &lt;&lt; \"Excellent....Your grade is A\";\n      break;\n    case 8:\n      cout &lt;&lt; \"Very Good....Your grade is B\";\n      break;\n    case 7:\n      cout &lt;&lt; \"Good....Your grade is C\";\n      break;\n    case 6: case 5: case 4: case 3:\n    case 2: case 1: case 0:\n      cout &lt;&lt; \"You Fail\";\n      break;\n    default:\n      cout &lt;&lt; \"You enter a wrong degree, you should \"\n           &lt;&lt; \"enter a number between 0 and 100\";\n      break;\n  }\n  return 0;\n}</pre>",
      "<b>Grouped cases:</b> <code>case 10: case 9:</code> is a useful use of a missing break. Control falls from 10 into 9, so both print grade A.",
      "<b>Trace 85:</b> temp = 8, case 8, prints Very Good....Your grade is B, break. <b>Trace 69:</b> temp = 6, prints You Fail.",
      "<b>A mistake in this program:</b> the range is not checked, and division cuts the fraction. 105 gives 10, so it prints grade A, and -5 gives 0, so it prints You Fail. 101 to 109 and -9 to -1 are wrong. Cure: put the switch inside <code>if (degree &gt;= 0 &amp;&amp; degree &lt;= 100)</code>. ‡"
     ],
     "fig": [
      "cp-sw-ten"
     ],
     "figAt": {
      "cp-sw-ten": 4
     },
     "figH": {
      "cp-sw-ten": "degree / 10 picks the case (and fools it at 105)"
     }
    },
    {
     "h": "switch program 3: number of days in a month",
     "table": [
      [
       "Months",
       "Days"
      ],
      [
       "1, 3, 5, 7, 8, 10, 12",
       "31"
      ],
      [
       "4, 6, 9, 11",
       "30"
      ],
      [
       "2",
       "28, or 29 in a leap year"
      ],
      [
       "anything else",
       "default: The month number should be in the range from 1 to 12"
      ]
     ],
     "pts": [
      "<b>The program</b> groups the months that have the same number of days, and has an if…else inside <code>case 2</code>:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int month, year;\n  cout &lt;&lt; \"Please enter the number of the month \";\n  cin &gt;&gt; month;\n  switch (month) {\n    case 1: case 3: case 5: case 7:\n    case 8: case 10: case 12:\n      cout &lt;&lt; \"The number of days in this month is \"\n           &lt;&lt; \"31 days\" &lt;&lt; endl;\n      break;\n    case 4: case 6: case 9: case 11:\n      cout &lt;&lt; \"The number of days in this month is \"\n           &lt;&lt; \"30 days\" &lt;&lt; endl;\n      break;\n    case 2:\n      cout &lt;&lt; \"Please enter the year:\";\n      cin &gt;&gt; year;\n      if ((year % 4 == 0 &amp;&amp; year % 100 != 0)\n          || year % 400 == 0)\n        cout &lt;&lt; \"The number of days in this month is \"\n             &lt;&lt; \"29 days\" &lt;&lt; endl;\n      else\n        cout &lt;&lt; \"The number of days in this month is \"\n             &lt;&lt; \"28 days\" &lt;&lt; endl;\n      break;\n    default:\n      cout &lt;&lt; \"The month number should be in the \"\n           &lt;&lt; \"range from 1 to 12\";\n  }\n  return 0;\n}</pre>",
      "<b>The slide's leap year test is incomplete.</b> It wrote only <code>if (year % 400 == 0)</code>, so it gives 28 days for February 2024, which is wrong. A leap year is divisible by 4 and not by 100, or divisible by 400. The program above uses the full rule. ‡",
      "<b>Runs:</b> month 1 gives 31 days; 4 gives 30 days; 2 with 2024 gives 29; 2 with 2023 gives 28; 2 with 1900 gives 28; 2 with 2000 gives 29; month 13 gives the default message.",
      "The year is asked only in <code>case 2</code>: for the other months the program never reaches that <code>cin</code>."
     ],
     "fig": [
      "cp-sw-month"
     ],
     "figAt": {
      "cp-sw-month": 3
     },
     "figH": {
      "cp-sw-month": "Days in a month: the slide's test and the full leap rule"
     }
    },
    {
     "h": "Lab exercises solved",
     "pts": [
      "<b>Exercise 1: T-shirt.</b> Reserve the T-shirt for each player except number 10, because it is reserved.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int tshirt;\n  cout &lt;&lt; \"Enter the T shirt number:\" &lt;&lt; endl;\n  cin &gt;&gt; tshirt;\n  if (tshirt != 10) {\n    cout &lt;&lt; \"Okay you have chosen the tshirt number:\"\n         &lt;&lt; tshirt &lt;&lt; endl;\n  }\n  else {\n    cout &lt;&lt; \"This t shirt is reserved!\" &lt;&lt; endl;\n  }\n  return 0;\n}</pre>7 prints <code>Okay you have chosen the tshirt number:7</code>; 10 prints <code>This t shirt is reserved!</code> (The spelling of the lab's messages is corrected here and in exercise 3.)",
      "<b>Exercise 2: even or odd</b> (it is also the assignment of Labs 2 and 3, and an exam question).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number;\n  cout &lt;&lt; \"Enter the number you want to check:\" &lt;&lt; endl;\n  cin &gt;&gt; number;\n  if (number % 2 == 0) {\n    cout &lt;&lt; \"Even\" &lt;&lt; endl;\n  }\n  else {\n    cout &lt;&lt; \"ODD\" &lt;&lt; endl;\n  }\n  return 0;\n}</pre>8 prints Even, 7 prints ODD, 0 prints Even.",
      "<b>Exercise 3: product rating.</b> 1 bad, 2 good, 3 very good, 4 excellent.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int rate;\n  cout &lt;&lt; \"Enter your rating 1,2,3,4:\" &lt;&lt; endl;\n  cin &gt;&gt; rate;\n  switch (rate) {\n    case 1: cout &lt;&lt; \"Bad\" &lt;&lt; endl; break;\n    case 2: cout &lt;&lt; \"Good\" &lt;&lt; endl; break;\n    case 3: cout &lt;&lt; \"Very Good\" &lt;&lt; endl; break;\n    case 4: cout &lt;&lt; \"Excellent\" &lt;&lt; endl; break;\n    default: cout &lt;&lt; \"wrong number\" &lt;&lt; endl; break;\n  }\n  return 0;\n}</pre>1 prints Bad, 4 prints Excellent, 9 prints wrong number.",
      "<b>Exercise 4: scholarship.</b> Accepted if the person is between the ages of 18 and 30.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int age;\n  cout &lt;&lt; \"Enter your age:\" &lt;&lt; endl;\n  cin &gt;&gt; age;\n  if (age &gt;= 18 &amp;&amp; age &lt;= 30) {\n    cout &lt;&lt; \"Accepted to our scholarship\" &lt;&lt; endl;\n  }\n  else {\n    cout &lt;&lt; \"Not Accepted\" &lt;&lt; endl;\n  }\n  return 0;\n}</pre>17 Not Accepted, 18 Accepted, 30 Accepted, 31 Not Accepted. The printed answer uses <code>age&gt;18 &amp;&amp; age&lt;30</code>, which refuses exactly 18 and exactly 30; with <code>&gt;=</code> and <code>&lt;=</code> the ends are included. ‡",
      "<b>Another solution of exercise 4 uses nested if:</b><pre>if (age &gt;= 18) {\n  if (age &lt;= 30) {\n    cout &lt;&lt; \"Accepted to our scholarship\" &lt;&lt; endl;\n  }\n  else {\n    cout &lt;&lt; \"Not Accepted\" &lt;&lt; endl;\n  }\n}\nelse {\n  cout &lt;&lt; \"Not Accepted\" &lt;&lt; endl;\n}</pre>",
      "<b>Exercise 5: describe the grade letter.</b> A: 85 to 100, B: 75 to 84, C: 60 to 74, F: 50 to 59, D: 0 to 49 (as the exercise lists them).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  char grade;\n  cout &lt;&lt; \"Enter the Grade Letter:\" &lt;&lt; endl;\n  cin &gt;&gt; grade;\n  if (grade == 'A' || grade == 'a')\n    cout &lt;&lt; \"Grade from 85 to 100\" &lt;&lt; endl;\n  else if (grade == 'B' || grade == 'b')\n    cout &lt;&lt; \"Grade from 75 to 84\" &lt;&lt; endl;\n  else if (grade == 'C' || grade == 'c')\n    cout &lt;&lt; \"Grade from 60 to 74\" &lt;&lt; endl;\n  else if (grade == 'F' || grade == 'f')\n    cout &lt;&lt; \"Grade from 50 to 59\" &lt;&lt; endl;\n  else if (grade == 'D' || grade == 'd')\n    cout &lt;&lt; \"Grade from 0 to 49\" &lt;&lt; endl;\n  else\n    cout &lt;&lt; \"Wrong letter\" &lt;&lt; endl;\n  return 0;\n}</pre>a prints Grade from 85 to 100, F prints Grade from 50 to 59, x prints Wrong letter. The printed answer swaps D and F (D: 50 to 59, F: 0 to 49), which does not match the exercise text. ‡",
      "<b>Lab 3 assignment: grade of a student.</b> Enter the marks of five subjects, calculate the average (out of 100), then: &gt;= 90 A, &gt;= 80 B, &gt;= 70 C, &gt;= 60 D.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  float m1, m2, m3, m4, m5, avg;\n  cout &lt;&lt; \"Enter the marks of five subjects: \";\n  cin &gt;&gt; m1 &gt;&gt; m2 &gt;&gt; m3 &gt;&gt; m4 &gt;&gt; m5;\n  avg = (m1 + m2 + m3 + m4 + m5) / 5;\n  cout &lt;&lt; \"Average = \" &lt;&lt; avg &lt;&lt; endl;\n  if (avg &gt;= 90)\n    cout &lt;&lt; \"Grade A\" &lt;&lt; endl;\n  else if (avg &gt;= 80)\n    cout &lt;&lt; \"Grade B\" &lt;&lt; endl;\n  else if (avg &gt;= 70)\n    cout &lt;&lt; \"Grade C\" &lt;&lt; endl;\n  else if (avg &gt;= 60)\n    cout &lt;&lt; \"Grade D\" &lt;&lt; endl;\n  else\n    cout &lt;&lt; \"Grade F\" &lt;&lt; endl;\n  return 0;\n}</pre>Marks 95 88 76 90 81: sum 430, average 86, Grade B. Marks 50 60 55 40 65: sum 270, average 54. The sheet gives no letter below 60; Grade F here is our addition. ‡"
     ]
    },
    {
     "h": "Find the error",
     "table": [
      [
       "Wrong",
       "What happens",
       "Right"
      ],
      [
       "<code>if (x =&gt; 60)</code>",
       "Compile error: there is no operator =&gt;",
       "<code>if (x &gt;= 60)</code>"
      ],
      [
       "<code>if (x &gt; = 60)</code>",
       "Compile error: a space inside the operator",
       "<code>if (x &gt;= 60)</code>"
      ],
      [
       "<code>if (x = 100)</code>",
       "Compiles, but stores 100 in x, so the condition is always true",
       "<code>if (x == 100)</code>"
      ],
      [
       "<code>if (x &gt; 5);</code>",
       "Compiles, but the if ends at the semicolon, so the next statement always runs ‡",
       "<code>if (x &gt; 5)</code>"
      ],
      [
       "<code>else (x &lt; 0)</code>",
       "else takes no condition",
       "<code>else if (x &lt; 0)</code>"
      ],
      [
       "two statements after if without { }, then else",
       "Compile error: else has no if before it",
       "put the two statements inside <code>{ }</code>"
      ],
      [
       "<code>if (0 &lt;= d &lt;= 100)</code>",
       "Compiles, but it is always true ‡",
       "<code>if (d &gt;= 0 &amp;&amp; d &lt;= 100)</code>"
      ],
      [
       "<code>If</code>, <code>Else</code>, <code>Switch</code>",
       "Compile error: C++ is case sensitive, keywords are small letters",
       "<code>if</code>, <code>else</code>, <code>switch</code>"
      ],
      [
       "<code>case 1;</code>",
       "Compile error: a colon is needed",
       "<code>case 1:</code>"
      ],
      [
       "<code>case d &gt; 90:</code>",
       "Compile error: a case label must be a constant",
       "use <code>else if</code>, or <code>d / 10</code>"
      ],
      [
       "<code>switch (f)</code> with float f",
       "Compile error: the expression must be an integer",
       "use <code>int</code> or <code>char</code>"
      ],
      [
       "a case without <code>break;</code>",
       "Compiles, but the next cases also run",
       "end each case with <code>break;</code>"
      ]
     ],
     "pts": [
      "<b>Two kinds of mistakes:</b> some stop the compiler (compile errors); others compile and give a wrong result: <code>=</code> for <code>==</code>, a semicolon after the if, <code>0 &lt;= d &lt;= 100</code>, and a missing break. The second kind is harder to see.",
      "<b>Practice: find five errors</b> (cover the answer below):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int mark\n  cout &lt;&lt; \"Enter the mark: \";\n  cin &lt;&lt; mark;\n  if (mark =&gt; 50)\n    cout &lt;&lt; \"Pass \";\n    cout &lt;&lt; \"well done\";\n  Else\n    cout &lt;&lt; \"Fail\";\n  return 0;\n}</pre>",
      "<b>Answer:</b> (1) <code>int mark</code> misses its semicolon. (2) <code>cin &lt;&lt; mark</code> must be <code>cin &gt;&gt; mark</code>. (3) <code>=&gt;</code> must be <code>&gt;=</code>. (4) The if has two statements, so they need braces. (5) <code>Else</code> must be <code>else</code>. Corrected:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int mark;\n  cout &lt;&lt; \"Enter the mark: \";\n  cin &gt;&gt; mark;\n  if (mark &gt;= 50) {\n    cout &lt;&lt; \"Pass \";\n    cout &lt;&lt; \"well done\";\n  }\n  else\n    cout &lt;&lt; \"Fail\";\n  return 0;\n}</pre>70 prints <code>Pass well done</code>, 40 prints <code>Fail</code>.",
      "<b>About the slides' code:</b> <code>void main()</code> and <code># include &lt;iostream.h&gt;</code> belong to old compilers. In standard C++ write <code>#include &lt;iostream&gt;</code>, <code>using namespace std;</code> and <code>int main()</code>. ‡"
     ]
    },
    {
     "h": "Lab 4 assignment and the lecture notes book exercises",
     "pts": [
      "<b>Lab 4 assignment:</b> create the <b>flowchart and pseudocode</b> of three lab programs (T-shirt, product rating, scholarship). The C++ code of each is in \"Lab exercises solved\".",
      "<b>1. T-shirt, using if.</b><pre>START\nREAD tshirt\nIF tshirt != 10 THEN\n  PRINT \"Okay\", tshirt\nELSE\n  PRINT \"This t shirt is reserved\"\nENDIF\nEND</pre>Flowchart: Start (oval), Read tshirt (parallelogram), <code>tshirt != 10?</code> (diamond), Yes and No each go to a Print (parallelogram), both arrows join, End (oval).",
      "<b>2. Product rating, using switch.</b><pre>START\nREAD rate\nCASE rate OF\n  1 : PRINT \"Bad\"\n  2 : PRINT \"Good\"\n  3 : PRINT \"Very Good\"\n  4 : PRINT \"Excellent\"\n  OTHERS : PRINT \"wrong number\"\nENDCASE\nEND</pre>Flowchart: a chain of four diamonds, <code>rate = 1?</code> to <code>rate = 4?</code>. Each Yes goes to its own Print, each No goes down to the next diamond, and the last No goes to Print \"wrong number\". All the prints join before End.",
      "<b>3. Scholarship, using if.</b><pre>START\nREAD age\nIF age &gt;= 18 AND age &lt;= 30 THEN\n  PRINT \"Accepted\"\nELSE\n  PRINT \"Not Accepted\"\nENDIF\nEND</pre>Flowchart: the same shape as number 1, with <code>age &gt;= 18 AND age &lt;= 30?</code> in the diamond.",
      "<b>Smallest of three numbers</b> (book exercise 3.3). Suppose the first is the smallest, then correct it:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int a, b, c, small;\n  cout &lt;&lt; \"Enter 3 numbers: \";\n  cin &gt;&gt; a &gt;&gt; b &gt;&gt; c;\n  small = a;\n  if (b &lt; small)\n    small = b;\n  if (c &lt; small)\n    small = c;\n  cout &lt;&lt; \"Smallest = \" &lt;&lt; small &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> 7 2 5 prints <code>Smallest = 2</code>. Two separate ifs, not else if: both numbers must be checked.",
      "<b>Order of the conditions</b> (book summary): with several if/else if, start from one end of the ranges. If <code>mark &gt;= 50</code> came first, a mark of 90 would also stop there and print pass."
     ]
    }
   ],
   "cards": [
    [
     "Name the three types of selection statements in C++.",
     "if, if…else, and switch."
    ],
    [
     "What does the if selection statement do?",
     "It either performs (selects) an action if a condition is true, or skips the action if the condition is false."
    ],
    [
     "What does the if…else selection statement do?",
     "It performs an action if a condition is true, or performs a different action if the condition is false."
    ],
    [
     "What does the switch selection statement do?",
     "It performs one of many different actions, depending on the value of an integer expression."
    ],
    [
     "Single-, double- and multiple-selection: which is which?",
     "Single-selection: if. Double-selection: if…else. Multiple-selection: switch."
    ],
    [
     "When are braces { } needed after if or else?",
     "When more than a single statement must be executed: the statements are grouped in a block. For one statement they are optional."
    ],
    [
     "Is else required after every if?",
     "No. else is optional, but every else must belong to an if."
    ],
    [
     "Write if…else with the conditional operator: print Passed if grade >= 60, otherwise Failed.",
     "cout << (grade >= 60 ? \"Passed\" : \"Failed\");"
    ],
    [
     "Which body runs in an if / else if / else chain?",
     "Only the body of the first condition that is true. If all are false, the else body."
    ],
    [
     "Pseudocode of IF in the lab (general form)",
     "IF condition THEN sequence 1 ELSE sequence 2 ENDIF"
    ],
    [
     "What is the controlling expression of a switch?",
     "The expression in the parentheses following the keyword switch. Its value is compared with each case label."
    ],
    [
     "When does the default case execute?",
     "When no match occurs between the controlling expression's value and a case label."
    ],
    [
     "What does break do in a switch?",
     "It terminates the switch after processing the case and prevents the code running into the next case."
    ],
    [
     "What happens in a switch if break is not used?",
     "All cases after the matching case are executed too, until a break or the end of the switch."
    ],
    [
     "When is switch better than if..else..if?",
     "When you check the value of a single variable against constants. It is often faster, and its syntax is clearer and easier to understand."
    ],
    [
     "Pseudocode keywords for switch (lab)",
     "CASE, OF, OTHERS, ENDCASE. The OTHERS part with its default sequence is optional."
    ],
    [
     "How do you swap Value1 and Value2?",
     "RememberValue1 = Value1; Value1 = Value2; Value2 = RememberValue1;"
    ],
    [
     "How do you turn a degree into one switch value for each grade?",
     "temp = degree / 10; with int variables. Cases 10 and 9 give A, 8 gives B, 7 gives C, 6 to 0 fail."
    ],
    [
     "Even or odd: what is the condition?",
     "number % 2 == 0 means even; otherwise the number is odd."
    ],
    [
     "When is a year a leap year?",
     "When it is divisible by 4 and not by 100, or divisible by 400. ‡"
    ]
   ],
   "qa": [
    [
     "Design a program that takes two numbers as input and performs any of the basic operation (+, -, *, /).",
     "Read the operator as a char and the two numbers as float, then switch on the operator. The default case gives the error message.\n\n#include <iostream>\nusing namespace std;\n\nint main() {\n  char op;\n  float num1, num2;\n  cout << \"Enter an operator (+, -, *, /): \";\n  cin >> op;\n  cout << \"Enter two numbers: \";\n  cin >> num1 >> num2;\n  switch (op) {\n    case '+': cout << num1 + num2 << endl; break;\n    case '-': cout << num1 - num2 << endl; break;\n    case '*': cout << num1 * num2 << endl; break;\n    case '/':\n      if (num2 != 0)\n        cout << num1 / num2 << endl;\n      else\n        cout << \"Cannot divide by zero\" << endl;\n      break;\n    default: cout << \"Wrong operator\" << endl;\n  }\n  return 0;\n}\n\nRuns: / with 7 2 prints 3.5; / with 7 0 prints Cannot divide by zero; * with 3 4 prints 12.\nFlowchart: Start; input op, num1, num2; four diamonds (op = '+'?, '-'?, '*'?, '/'?), each Yes prints its result (on the / path, first a diamond num2 = 0? to print Cannot divide by zero) and each No goes to the next; the last No prints Wrong operator; End.",
     "Sheet 1"
    ],
    [
     "Design a program that inputs a student's class year and outputs the corresponding class name according to the following: 10 Fresh man, 11 Junior, 12 Senior.",
     "One integer variable is compared with three constants, so a switch fits.\n\n#include <iostream>\nusing namespace std;\n\nint main() {\n  int year;\n  cout << \"Enter the class year: \";\n  cin >> year;\n  switch (year) {\n    case 10: cout << \"Fresh man\" << endl; break;\n    case 11: cout << \"Junior\" << endl; break;\n    case 12: cout << \"Senior\" << endl; break;\n    default: cout << \"Invalid class year\" << endl;\n  }\n  return 0;\n}\n\nRuns: 10 prints Fresh man, 11 prints Junior, 12 prints Senior, 9 prints Invalid class year.\nFlowchart: Start; input year; diamond year = 10? Yes: output Fresh man; No: diamond year = 11? Yes: output Junior; No: diamond year = 12? Yes: output Senior; No: output Invalid class year; End.",
     "Sheet 18"
    ],
    [
     "Design a flowchart, Pseudo code and C++ Code that takes a number from user and checks if this number is even or odd.",
     "Flowchart: oval Start; parallelogram Print \"Enter a Number\"; parallelogram Read number; diamond number % 2 = 0?; Yes: parallelogram Print \"Even\"; No: parallelogram Print \"ODD\"; both to oval End.\n\nPseudocode:\nStep1: START\nStep2: PRINT \"Enter a Number\"\nStep3: READ number\nStep4: IF number % 2 = 0\n       THEN PRINT \"Even\"\n       ELSE PRINT \"ODD\"\n       END IF\nStep5: END\n\nC++:\n#include <iostream>\nusing namespace std;\n\nint main() {\n  int number;\n  cout << \"Enter the number you want to check:\" << endl;\n  cin >> number;\n  if (number % 2 == 0) {\n    cout << \"Even\" << endl;\n  }\n  else {\n    cout << \"ODD\" << endl;\n  }\n  return 0;\n}\n\nRuns: 8 prints Even, 7 prints ODD.",
     "Lab 2 assignment"
    ],
    [
     "Add to the previous program (positive or negative): if the number equals to zero, print \"Number is Zero\". When must we put brackets { } to an if statement?",
     "Use three cases with else if:\n\nif (Num > 0)\n  cout << \"Number is Positive \\n\";\nelse if (Num < 0)\n  cout << \"Number is Negative \\n\";\nelse\n  cout << \"Number is Zero \\n\";\n\nWithout this change 0 would print Number is Negative, because 0 > 0 is false.\nBrackets { } are needed when the if (or else) controls more than one statement. For a single statement they are optional.",
     "Lab 2 exercise"
    ],
    [
     "Write a program in C++ to find the grade of a student. Enter marks of five subjects, calculate the average (out of 100), then apply: >= 90 A, >= 80 B, >= 70 C, >= 60 D.",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  float m1, m2, m3, m4, m5, avg;\n  cout << \"Enter the marks of five subjects: \";\n  cin >> m1 >> m2 >> m3 >> m4 >> m5;\n  avg = (m1 + m2 + m3 + m4 + m5) / 5;\n  cout << \"Average = \" << avg << endl;\n  if (avg >= 90)\n    cout << \"Grade A\" << endl;\n  else if (avg >= 80)\n    cout << \"Grade B\" << endl;\n  else if (avg >= 70)\n    cout << \"Grade C\" << endl;\n  else if (avg >= 60)\n    cout << \"Grade D\" << endl;\n  else\n    cout << \"Grade F\" << endl;\n  return 0;\n}\n\nRun: 95 88 76 90 81 has the sum 430, average 430 / 5 = 86, so it prints Grade B.\nThe brackets around the sum are needed, because / is done before +. The sheet gives no letter below 60; Grade F is our addition. ‡",
     "Lab 3 assignment"
    ],
    [
     "Write a program to facilitate the scholarship process. The condition for accepting the scholarship is that the person is between the ages of 18 and 30.",
     "#include <iostream>\nusing namespace std;\n\nint main() {\n  int age;\n  cout << \"Enter your age:\" << endl;\n  cin >> age;\n  if (age >= 18 && age <= 30) {\n    cout << \"Accepted to our scholarship\" << endl;\n  }\n  else {\n    cout << \"Not Accepted\" << endl;\n  }\n  return 0;\n}\n\nRuns: 17 Not Accepted, 18 Accepted, 25 Accepted, 30 Accepted, 31 Not Accepted.\nThe printed lab answer uses age>18 && age<30, which refuses 18 and 30 themselves. A second solution puts if (age <= 30) inside if (age >= 18), with an else for each.",
     "Lab 4, Exercise 4"
    ],
    [
     "Compare the three selection statements.",
     "if is single-selection: it performs an action if the condition is true, or skips it if it is false. if…else is double-selection: it performs one action if the condition is true and a different action if it is false. switch is multiple-selection: it performs one of many different actions depending on the value of an integer expression, which it compares with constant case labels."
    ],
    [
     "What is the role of break and default in a switch? What happens if break is removed?",
     "break terminates the switch after processing a case, so the code does not run into the next case. default executes if no case label matches the value of the controlling expression, for example to print an error message. If break is removed, all the cases after the matching one are executed as well, including default, until another break or the end of the switch."
    ],
    [
     "When should you use switch and when if..else..if? Give an example of each.",
     "Use switch when you check the value of a single integer or char variable against constant values, for example a month number or an operator: it is often faster and clearer. Use if..else..if for ranges, for float values, or when the conditions use different variables, for example degree >= 90 or average > 10000."
    ],
    [
     "Write a program that prints the letter grade using a switch, and explain why temp = degree / 10 is used. What is its weak point?",
     "A case label is one constant, not a range. Integer division by 10 turns 80 to 89 into 8, so one case covers the whole range.\n\nint temp = degree / 10;\nswitch (temp) {\n  case 10:\n  case 9: cout << \"A\"; break;\n  case 8: cout << \"B\"; break;\n  case 7: cout << \"C\"; break;\n  case 6: case 5: case 4: case 3:\n  case 2: case 1: case 0: cout << \"Fail\"; break;\n  default: cout << \"Wrong degree\";\n}\n\nWeak point: 101 to 109 also give 10, so they print A, and -9 to -1 give 0, so they print Fail. Check degree >= 0 && degree <= 100 with an if before the switch. ‡"
    ],
    [
     "Design a program starting with the flowchart and ending with C++ code to read the grade of a college student and print \"excellent\" or \"very good\" or \"good\", etc.",
     "Flowchart: Start; Read mark; diamond mark < 0 or mark > 100? Yes: Print Wrong mark; No: diamond mark >= 85? Yes: Print excellent; No: mark >= 75? Yes: very good; No: mark >= 65? Yes: good; No: mark >= 50? Yes: pass; No: fail. All the prints join, then End.\nC++ code:\n#include <iostream>\nusing namespace std;\nint main() {\n  float mark;\n  cout << \"Enter the mark: \";\n  cin >> mark;\n  if (mark < 0 || mark > 100)\n    cout << \"Wrong mark\";\n  else if (mark >= 85)\n    cout << \"excellent\";\n  else if (mark >= 75)\n    cout << \"very good\";\n  else if (mark >= 65)\n    cout << \"good\";\n  else if (mark >= 50)\n    cout << \"pass\";\n  else\n    cout << \"fail\";\n  return 0;\n}\nThe book does not give the limits; 85, 75, 65 and 50 are our choice, so use the ones in your question.\nTested: 85 excellent, 84 very good, 65 good, 50 pass, 49 fail, 101 Wrong mark.",
     "Lecture notes book, exercise 3.4"
    ]
   ],
   "quiz": [
    {
     "q": "The lecture program \"print positive number\" has <code>if (number &gt; 0)</code> with braces around one <code>cout</code>, and then <code>cout &lt;&lt; \"This statement is always executed.\";</code> after the block. The user enters -5. What is printed after the prompt?",
     "o": [
      [
       "You entered a positive integer: -5",
       "This line is inside the if, and -5 &gt; 0 is false, so the block is skipped."
      ],
      [
       "This statement is always executed.",
       "Correct. The if block is skipped, and the statement after it is outside the if, so it runs for every input."
      ],
      [
       "Nothing",
       "Only the block belongs to the if. The last cout is outside the braces, so it still runs."
      ],
      [
       "Both lines",
       "Both lines appear only when the number is greater than 0, for example 5."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "In the lecture's calculator (switch on the operator, a break in every case), the user enters <code>-</code> and then <code>2.3 4.5</code>. What result line is printed?",
     "o": [
      [
       "2.3 + 4.5 = 6.8",
       "That is case '+', which runs only when the operator entered is +."
      ],
      [
       "Error! operator is not correct",
       "That is the default case. It runs only when no case matches, and here case '-' matches."
      ],
      [
       "2.3 - 4.5 = -2.2",
       "Correct. Control jumps to case '-', prints num1 - num2 = -2.2, and the break ends the switch."
      ],
      [
       "2.3 - 4.5 = 2.2",
       "The sign is lost here. 2.3 is smaller than 4.5, so 2.3 minus 4.5 is negative."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The lecture program tests <code>if (number &gt; 0)</code>, then <code>else if (number &lt; 0)</code>, then <code>else</code>. The user enters 0. Which part runs?",
     "o": [
      [
       "The if part",
       "0 &gt; 0 is false, because 0 is equal to 0 and not greater than it."
      ],
      [
       "The else if part",
       "0 &lt; 0 is false too, so the second body is also skipped."
      ],
      [
       "No part",
       "A chain that ends with else always runs exactly one of its parts."
      ],
      [
       "The else part",
       "Correct. Both conditions are false, so the else body runs and prints You entered 0."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "When must we put brackets <code>{ }</code> to an if statement?",
     "o": [
      [
       "When the if controls more than one statement",
       "Correct. Without brackets only the first statement belongs to the if, so a group must be enclosed in { }."
      ],
      [
       "Always, or the program does not compile",
       "A single statement after the condition needs no brackets: if (x == 100) cout &lt;&lt; \"x is 100\"; is complete."
      ],
      [
       "Only when there is an else",
       "else has nothing to do with it. if (c) A else B needs no brackets when A and B are single statements."
      ],
      [
       "Only when the condition has &amp;&amp; or ||",
       "The condition goes in round brackets ( ). The curly ones are for the statements, not the condition."
      ]
     ],
     "a": 0,
     "src": "Lab sheet 2"
    },
    {
     "q": "In the lab's CASE pseudocode, 1 is Monday and 7 is Sunday. What does it output when Day = 4?",
     "o": [
      [
       "Wednesday",
       "Wednesday is condition 3 when the list starts with 1 : Monday."
      ],
      [
       "Thursday",
       "Correct. The order is 1 Monday, 2 Tuesday, 3 Wednesday, 4 Thursday."
      ],
      [
       "Thursday, Friday, Saturday, Sunday",
       "CASE pseudocode runs only the sequence of the matching condition. Running on is what a C++ switch without break does."
      ],
      [
       "Day invalid",
       "That is the OTHERWISE part, for a value outside 1 to 7."
      ]
     ],
     "a": 1
    },
    {
     "q": "Why is <code>if</code> (without else) called a single-selection statement?",
     "o": [
      [
       "Because it can be used only once in a program",
       "A program may contain as many if statements as it needs. The name is about actions, not about how often it is used."
      ],
      [
       "Because its body can hold only one statement",
       "The body may be a group of statements within braces, and it is still single selection."
      ],
      [
       "Because it selects or ignores one action",
       "Correct. There is one action (a statement or a block): it is performed if the condition is true and skipped if it is false."
      ],
      [
       "Because it tests the value of a single variable",
       "The condition may use several variables, such as a &gt; b. Checking one variable is the advice for when to use switch."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the <b>controlling expression</b> of a switch?",
     "o": [
      [
       "The expression in the parentheses after the word switch",
       "Correct. The program evaluates it when control reaches the switch, and then compares its value with each case label."
      ],
      [
       "The constant written after the word case",
       "That is a case label: the value the controlling expression is compared with."
      ],
      [
       "The code under default",
       "default holds the statements for the no-match situation. It is not an expression that is evaluated first."
      ],
      [
       "The condition that makes break run",
       "break has no condition. When control reaches it, the switch ends."
      ]
     ],
     "a": 0
    },
    {
     "q": "The \"sorting two numbers\" program runs with input <code>12 5</code>. What are Value1, Value2 and RememberValue1 at the end?",
     "o": [
      [
       "12, 5, 12",
       "The condition 12 &gt; 5 is true, so the swap happens and Value1 cannot stay 12."
      ],
      [
       "5, 5, 12",
       "This is the state after the second statement. The third one still puts 12 into Value2."
      ],
      [
       "5, 12, 5",
       "RememberValue1 takes the old Value1, which is 12, and it is not changed after that."
      ],
      [
       "5, 12, 12",
       "Correct. RememberValue1 = 12, then Value1 = 5, then Value2 = 12."
      ]
     ],
     "a": 3
    },
    {
     "q": "What does this code print?<pre>int x = 3;\nif (x &gt; 5)\n  cout &lt;&lt; \"A\";\n  cout &lt;&lt; \"B\";</pre>",
     "o": [
      [
       "AB",
       "x &gt; 5 is false, so the statement that belongs to the if is skipped and A is not printed."
      ],
      [
       "B",
       "Correct. Without braces only cout &lt;&lt; \"A\" belongs to the if. The second cout always runs."
      ],
      [
       "Nothing",
       "This would be right if both lines were inside { }. Indentation alone does not put B in the if."
      ],
      [
       "A",
       "A needs x &gt; 5, which is false for 3, and B does not depend on the condition."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the else-if grade program (A from 90, B from 80, C from 70), what is printed for the degree 80?",
     "o": [
      [
       "Very Good....Your grade is B",
       "Correct. 80 &gt;= 90 is false and 80 &gt;= 80 is true, so the B message is printed and the rest is skipped."
      ],
      [
       "Good....Your grade is C",
       "C is tested after B. 80 already satisfies degree &gt;= 80, so the chain stops there."
      ],
      [
       "Excellent....Your grade is A",
       "A needs 90 or more, and 80 is less than 90."
      ],
      [
       "The B message, then the C message",
       "In an else-if chain only the first true condition runs. Printing both needs separate if statements."
      ]
     ],
     "a": 0
    },
    {
     "q": "What does this code print?<pre>int n = 2;\nswitch (n) {\n  case 1: cout &lt;&lt; \"A\";\n  case 2: cout &lt;&lt; \"B\";\n  case 3: cout &lt;&lt; \"C\"; break;\n  default: cout &lt;&lt; \"D\";\n}</pre>",
     "o": [
      [
       "B",
       "This would be right if case 2 ended with break. It does not, so control runs into case 3."
      ],
      [
       "BCD",
       "The break after C ends the switch, so default is not reached."
      ],
      [
       "BC",
       "Correct. Control enters at case 2, prints B, falls into case 3, prints C, and then break ends the switch."
      ],
      [
       "ABC",
       "case 1 is above the matching case. Execution starts at case 2 and never goes back up."
      ]
     ],
     "a": 2
    },
    {
     "q": "What does this code print?<pre>int x = 5;\nif (x = 0)\n  cout &lt;&lt; \"zero \";\nelse\n  cout &lt;&lt; \"not zero \";\ncout &lt;&lt; x;</pre>",
     "o": [
      [
       "not zero 5",
       "x is no longer 5: the condition uses =, which stores 0 in x."
      ],
      [
       "zero 0",
       "x does become 0, but the value of the condition is 0, which means false, so the else part runs."
      ],
      [
       "zero 5",
       "Both parts are wrong: = does not compare, and it changes x."
      ],
      [
       "not zero 0",
       "Correct. x = 0 stores 0 and its value 0 is false, so else runs; then x is printed as 0."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which line does the same as this code?<pre>if (a &gt; b)\n  cout &lt;&lt; a;\nelse\n  cout &lt;&lt; b;</pre>",
     "o": [
      [
       "<code>cout &lt;&lt; (a &gt; b ? a : b);</code>",
       "Correct. The value before the colon is used when the condition is true, and the value after it when it is false."
      ],
      [
       "<code>cout &lt;&lt; (a &gt; b ? b : a);</code>",
       "The two values are swapped, so this prints the smaller number, not the larger one."
      ],
      [
       "<code>cout &lt;&lt; (a &gt; b : a ? b);</code>",
       "The two symbols are in the wrong places. The question mark comes first, then the colon."
      ],
      [
       "<code>cout &lt;&lt; (a &gt; b);</code>",
       "This prints the value of the comparison, 1 or 0, and not a or b."
      ]
     ],
     "a": 0
    },
    {
     "q": "The switch grade program computes <code>temp = degree / 10;</code> with int variables. For degree 79, what are temp and the output?",
     "o": [
      [
       "7.9 and Good....Your grade is C",
       "Both operands are integers, so the division gives an integer. A switch could not test 7.9 anyway."
      ],
      [
       "7 and Good....Your grade is C",
       "Correct. 79 / 10 is integer division and gives 7, so case 7 runs."
      ],
      [
       "8 and Very Good....Your grade is B",
       "Integer division cuts the fraction, it does not round 7.9 up to 8."
      ],
      [
       "9 and Excellent....Your grade is A",
       "9 is the remainder 79 % 10, not the result of the division."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a switch, several statements inside one case must be enclosed in braces <code>{ }</code>.",
     "o": [
      [
       "True",
       "That is the rule for if and else. The switch does not require braces around multiple statements in each case."
      ],
      [
       "False",
       "Correct. Each case can have multiple statements without braces; they run until break or the end of the switch."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which variable cannot be the controlling expression of a switch?",
     "o": [
      [
       "<code>int month;</code>",
       "month is an integer, and the days-in-a-month program switches on it."
      ],
      [
       "<code>char operation;</code>",
       "A char is allowed: the calculator switches on operation with cases such as '+'."
      ],
      [
       "<code>float average;</code>",
       "Correct. The switch needs an integer expression, and a float is not one, so this does not compile."
      ],
      [
       "<code>int temp;</code>",
       "temp is an integer, and the grade program switches on it after dividing the degree by 10."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which decision can be written directly as a switch, with one case for each choice?",
     "o": [
      [
       "Rating 1, 2, 3 or 4 gives a different word",
       "Correct. One integer variable is compared with a few constant values, which is exactly what case labels do."
      ],
      [
       "Average salary above 10000 or not",
       "This tests a range with &gt;. A case label is a constant value, so use if…else."
      ],
      [
       "The larger of two numbers entered by the user",
       "It compares two variables with each other, while a case label must be a constant."
      ],
      [
       "Whether a float is positive or negative",
       "It is a range test, and a float cannot be the controlling expression."
      ]
     ],
     "a": 0
    },
    {
     "q": "A scholarship accepts ages from 18 to 30, both included. Which condition is right?",
     "o": [
      [
       "<code>age &gt; 18 &amp;&amp; age &lt; 30</code>",
       "It refuses exactly 18 and exactly 30, because the equal sign is missing on both sides."
      ],
      [
       "<code>age &gt;= 18 || age &lt;= 30</code>",
       "With || every age passes: any number is at least 18 or at most 30."
      ],
      [
       "<code>18 &lt;= age &lt;= 30</code>",
       "It compiles but does not test a range: 18 &lt;= age gives 0 or 1, and that is always &lt;= 30."
      ],
      [
       "<code>age &gt;= 18 &amp;&amp; age &lt;= 30</code>",
       "Correct. Both conditions must be true together, and the equal signs include 18 and 30."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the flowchart of an <code>if</code> without else, where does the False arrow go?",
     "o": [
      [
       "To the body of if",
       "The body of if is on the True arrow. The False arrow must avoid it."
      ],
      [
       "Straight to the statement just below the if",
       "Correct. The body is skipped, and the program continues with the next statement."
      ],
      [
       "Back to the test expression",
       "An arrow that goes back to the condition makes a loop, not a selection."
      ],
      [
       "To the body of else",
       "There is no else here. A box on the False arrow belongs to the if…else flowchart."
      ]
     ],
     "a": 1
    },
    {
     "q": "What does this code print when a = 4, b = 1, c = 3?<pre>small = a;\nif (b &lt; small)\n  small = b;\nelse if (c &lt; small)\n  small = c;\ncout &lt;&lt; small;</pre>And for which case does the <code>else</code> make it <b>wrong</b>?",
     "o": [
      [
       "It prints 3; it is wrong when a is the smallest",
       "b is smaller than a, so small becomes 1 and the else part is skipped. When a is smallest nothing changes and the result is right."
      ],
      [
       "It prints 1; it is wrong when c &lt; b &lt; a",
       "Correct. After small = b the else skips the test of c, so 4, 3, 1 would print 3 instead of 1."
      ],
      [
       "It prints 1; it is never wrong",
       "It does print 1 here, but try 4, 3, 1: b replaces a, c is never tested, and it prints 3."
      ],
      [
       "It prints 4; it is wrong for every input",
       "small starts at 4, but 1 &lt; 4 is true, so it changes to 1 before the printing."
      ]
     ],
     "a": 1
    },
    {
     "q": "The conditional operator? : can be used as an alternative to if-else statements.",
     "o": [
      [
       "True",
       "Correct. <code>cout &lt;&lt; (grade &gt;= 60 ? \"Passed\" : \"Failed\");</code> is shown beside the if...else that does the same thing (L4, if…else example; L3, Conditional Operator)."
      ],
      [
       "False",
       "The lecture writes the same pass or fail program both ways, once with if...else and once with the conditional operator."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Every if statement must have a corresponding else.",
     "o": [
      [
       "True",
       "The lecture example that prints \"passed\" has if (grade &gt;= 60) with no else and it is a complete statement."
      ],
      [
       "False",
       "Correct. The if statement alone is a single-selection statement: it performs an action or skips it. else is optional (L4, if Selection Statement)."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 5,
   "title": "Repetition: for, while, do…while, break and continue",
   "notes": [
    {
     "h": "Repetition statements: three types and when to use each",
     "pts": [
      "A <b>repetition statement</b> (looping statement) performs the same action, or group of actions, repeatedly <b>while a condition remains true</b>. That condition is called the <b>loop-continuation condition</b>.",
      "C++ provides <b>three types</b> of repetition statements: <b>for</b>, <b>while</b> and <b>do…while</b>.",
      "<b>for</b>: executes a block of statements repeatedly, controlled by a counter and a condition. (The slide says \"until a particular condition is satisfied\"; precisely, it repeats <b>as long as</b> the condition is true and stops when it becomes false ‡.)",
      "<b>while</b>: simply repeats the statement while the condition is true. The condition is checked <b>before</b> the body.",
      "<b>do…while</b>: exactly the same as while, except that the condition is evaluated <b>after</b> the execution of the statement instead of before, granting <b>at least one execution</b> even if the condition is never fulfilled.",
      "<b>How many times can the body run?</b> while and for: <b>zero or more</b> times. do…while: <b>at least once</b> (one or more). If the condition is false at the very beginning, the body of for and while does not execute at all.",
      "<b>Which one to choose?</b> When you know exactly how many times you want to loop, use <b>for</b> instead of while. When you do not know the precise number of times, use <b>while</b> (Lab 5). When the body must run once before any check, use <b>do…while</b>.",
      "<b>Why loops at all?</b> Lab 5 starts with a program that writes the same line <code>cout &lt;&lt; \" Good morning \\n\";</code> five times. One loop with a counter prints the same five lines."
     ],
     "table": [
      [
       "",
       "for",
       "while",
       "do…while"
      ],
      [
       "Condition is checked",
       "before the body",
       "before the body",
       "after the body"
      ],
      [
       "Also called",
       "pre tested ‡",
       "pre tested, entry control",
       "post tested, exit control"
      ],
      [
       "Fewest runs of the body",
       "0",
       "0",
       "1"
      ],
      [
       "Best when",
       "the number of iterations is known",
       "the number is not known",
       "the body must run at least once"
      ],
      [
       "Semicolon after the condition",
       "inside the header, two of them",
       "no",
       "yes: <code>while (condition);</code>"
      ]
     ]
    },
    {
     "h": "The for statement: syntax, 4 steps, header and flowchart",
     "pts": [
      "<b>Syntax:</b><pre>for (initialization; condition;\n     increase/decrease)\n{\n  statement1;\n  statement2;\n  // ...\n}</pre>With a single statement the braces can be left out.",
      "<b>How it works, 4 steps:</b> (1) <b>Initialization</b> is executed: it sets a starting value for a counter variable. This is executed <b>only once</b>. (2) The <b>condition</b> is checked: if it is true the loop continues, otherwise the loop ends and the statement is skipped. (3) The <b>statement</b> is executed: a single statement or a block in braces { }. (4) The <b>increase</b> field is executed and the loop goes back to step 2.",
      "<b>In the words of Lab 5:</b> the condition is verified <b>before</b> entering the loop block; the loop runs a <b>specified number of times</b>; a <b>loop variable</b> is first initialized, then checked against its limit, and finally updated.",
      "<b>Header components</b> of <code>for (int counter = 1; counter &lt;= 10; counter++)</code>: the <b>for keyword</b>; the <b>control variable name</b> (counter); the <b>initial value</b> of the control variable (1); a <b>required semicolon separator</b>; the <b>loop-continuation condition</b> (counter &lt;= 10), which holds the <b>final value</b> for which the condition is true (10); a second <b>required semicolon</b>; the <b>increment</b> of the control variable (counter++).",
      "<b>Flowchart:</b> rectangle <b>ForInit</b> (evaluated once at the beginning) → diamond <b>ForExpr</b> (evaluated at the start of each iteration). <b>true</b> → rectangle <b>Action</b> → rectangle <b>PostExpr</b> (evaluated after the action has completed) → arrow back to the diamond. <b>false</b> → the program continues with the next statement after the loop.",
      "<b>Counting iterations:</b> <code>for (int i = 1; i &lt;= n; i++)</code> runs <b>n</b> times and so does <code>for (int i = 0; i &lt; n; i++)</code>. But <code>i = 0; i &lt;= n</code> runs <b>n + 1</b> times. When the loop ends, i holds the first value that made the condition <b>false</b>.",
      "<b>Comma operator ( , ):</b> an expression separator. It puts more than one expression in a field where only one is generally expected, for example two initializations:<pre>int n, i;\nfor (n = 0, i = 100; n != i; n++, i--)\n{\n  // whatever here...\n}\ncout &lt;&lt; n &lt;&lt; \" \" &lt;&lt; i;</pre>n starts at 0 and i at 100. n goes up by one and i goes down by one, so the condition n != i becomes false after the <b>50th</b> loop, when both are <b>50</b>. It prints 50 50.",
      "<b>Scope:</b> a counter declared in the header, <code>for (int i = 0; ...)</code>, exists <b>only inside the loop</b> ‡. If you need its value after the loop, declare it before the loop, as the lecture's break example does with <code>int count;</code>.",
      "<b>Trap:</b> <code>for (int i = 1; i &lt;= 5; i++);</code> The semicolon at the end makes the body <b>empty</b>. The block that follows runs only once ‡."
     ],
     "fig": [
      "cp-forsteps"
     ],
     "figAt": {
      "cp-forsteps": 1
     },
     "figH": {
      "cp-forsteps": "The four steps of for: which one runs now, and how many times?"
     }
    },
    {
     "h": "for programs: countdown, sums, first n numbers",
     "pts": [
      "<b>Countdown</b> (lecture):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  for (int n = 10; n &gt; 0; n--)\n  {\n    cout &lt;&lt; n &lt;&lt; \", \";\n  }\n  cout &lt;&lt; \"FIRE!\\n\";\n  return 0;\n}</pre><b>Output:</b> 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, FIRE!<br>The loop runs 10 times. When n becomes 0 the condition n &gt; 0 is false, so 0 is not printed.",
      "<b>Sum the numbers from 0 to 10</b> (lecture):<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int sum = 0;\n  for (int i = 0; i &lt;= 10; i++)\n  {\n    sum = sum + i;\n  }\n  cout &lt;&lt; \"Summation = \" &lt;&lt; sum;\n  return 0;\n}</pre><b>Output:</b> Summation = 55. <code>sum</code> must start at 0, because an uninitialized variable holds a garbage value.",
      "<b>Sum the even numbers from 0 to 100</b> (lecture): the same program with <code>for (int i = 0; i &lt;= 100; i += 2)</code>. <b>Output:</b> Summation = <b>2550</b>.",
      "<b>Sum the odd numbers from 0 to 100</b> (lecture): start at 1, <code>for (int i = 1; i &lt;= 100; i += 2)</code>. <b>Output:</b> Summation = <b>2500</b>. The last value added is 99; the next one, 101, makes the condition false.",
      "<b>Display numbers from 1 to 5</b> (Lab 5, Example 1):<pre>for (int i = 1; i &lt;= 5; ++i) {\n  cout &lt;&lt; i &lt;&lt; \" \";\n}</pre><b>Output:</b> 1 2 3 4 5 (the lab slide shows 12345, but the program prints a space after each number ‡). In the header, ++i and i++ give the same loop.",
      "<b>Sum of the first n natural numbers</b> (Lab 5, Example 2):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int num, sum;\n  sum = 0;\n  cout &lt;&lt; \"Enter a positive integer: \";\n  cin &gt;&gt; num;\n  for (int i = 1; i &lt;= num; ++i) {\n    sum += i;\n  }\n  cout &lt;&lt; \"Sum = \" &lt;&lt; sum &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> Enter a positive integer: 10 → Sum = 55.",
      "The slides write <code>void main()</code>, <code>&lt; =</code> with a space and curly quotes. In your answer write <code>int main()</code> with <code>return 0;</code>, <code>&lt;=</code> without a space, and straight quotes ‡.",
      "<b>Trace table</b> of the sum with num = 4 is below: one row per check of the condition. The last row is the check that fails."
     ],
     "table": [
      [
       "i",
       "i &lt;= 4 ?",
       "sum += i",
       "i after ++i"
      ],
      [
       "1",
       "true",
       "0 + 1 = 1",
       "2"
      ],
      [
       "2",
       "true",
       "1 + 2 = 3",
       "3"
      ],
      [
       "3",
       "true",
       "3 + 3 = 6",
       "4"
      ],
      [
       "4",
       "true",
       "6 + 4 = 10",
       "5"
      ],
      [
       "5",
       "false",
       "loop ends, sum = 10",
       ""
      ]
     ],
     "fig": [
      "cp-sums"
     ],
     "figAt": {
      "cp-sums": 3
     },
     "figH": {
      "cp-sums": "Three sums, pass by pass"
     }
    },
    {
     "h": "Nested loops and the time tables program",
     "pts": [
      "A <b>nested loop</b> is a loop inside the body of another loop. For <b>every single pass</b> of the outer loop, the inner loop runs <b>completely</b> from its start.",
      "<b>Time tables</b> (lecture):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int x, i, j;\n  cout &lt;&lt; \"enter x: \";\n  cin &gt;&gt; x;\n  cout &lt;&lt; \"\\n\\n\";\n  for (i = 1; i &lt;= x; i++)\n  {\n    for (j = 1; j &lt;= x; j++)\n      cout &lt;&lt; i &lt;&lt; \"*\" &lt;&lt; j &lt;&lt; \"=\"\n           &lt;&lt; i * j &lt;&lt; endl;\n    cout &lt;&lt; \"=============\" &lt;&lt; endl;\n  }\n  return 0;\n}</pre>",
      "<b>Output for x = 5</b> starts with 1*1=1, 1*2=2, 1*3=3, 1*4=4, 1*5=5, then the line of = signs, then 2*1=2, 2*2=4 … and ends with 5*5=25 and the last line.",
      "<b>How many times?</b> With x = 5 the inner cout runs 5 × 5 = <b>25</b> times and the separator line is printed <b>5</b> times, because it belongs to the outer loop.",
      "<b>Braces matter:</b> the inner for has no braces, so its body is only the <b>first statement</b> after it. The separator line is outside the inner loop even though it is written under it.",
      "<b>Trace</b> of the nested loops for x = 2 is in the table above."
     ],
     "table": [
      [
       "i",
       "j",
       "What is printed"
      ],
      [
       "1",
       "1",
       "1*1=1"
      ],
      [
       "1",
       "2",
       "1*2=2"
      ],
      [
       "1",
       "3: condition false",
       "the = line, then i becomes 2"
      ],
      [
       "2",
       "1 (starts again)",
       "2*1=2"
      ],
      [
       "2",
       "2",
       "2*2=4"
      ],
      [
       "2",
       "3: condition false",
       "the = line, then i becomes 3"
      ],
      [
       "3",
       "not reached",
       "outer condition false, end"
      ]
     ],
     "fig": [
      "cp-timetables"
     ],
     "figAt": {
      "cp-timetables": 3
     },
     "figH": {
      "cp-timetables": "The time tables: the inner loop restarts for every i"
     }
    },
    {
     "h": "Printing shapes with nested loops",
     "pts": [
      "<b>The recipe:</b> the <b>outer</b> loop counts the <b>rows</b>; the <b>inner</b> loop prints what is <b>inside one row</b>; <code>cout &lt;&lt; endl;</code> after the inner loop ends the row.",
      "<b>Numbers triangle</b> (lecture): row r prints the number r, r times.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  for (int row = 1; row &lt;= 5; row++)\n  {\n    for (int num = 1; num &lt;= row; num++)\n      cout &lt;&lt; row &lt;&lt; \" \";\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre><b>Output:</b><pre>1\n2 2\n3 3 3\n4 4 4 4\n5 5 5 5 5</pre>",
      "<b>Star triangle</b> (lecture), n read from the user:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int n;\n  cout &lt;&lt; \"enter the number of rows \\n\";\n  cin &gt;&gt; n;\n  for (int row = 1; row &lt;= n; row++)\n  {\n    for (int star = 1; star &lt;= row; star++)\n      cout &lt;&lt; \"* \";\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre><b>Output for n = 5:</b><pre>*\n* *\n* * *\n* * * *\n* * * * *</pre>",
      "<b>Assignment: the star shape upside down</b> (5, 4, 3, 2, 1 stars). The lecture's general solution uses the inner condition <code>Stars &lt;= (N+1-Row)</code>:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int N;\n  cout &lt;&lt; \"Enter the Number of Rows \\n\";\n  cin &gt;&gt; N;\n  for (int Row = 1; Row &lt;= N; Row++) {\n    for (int Stars = 1;\n         Stars &lt;= (N + 1 - Row); Stars++)\n      cout &lt;&lt; \"*\";\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre>For N = 5: row 1 gives 5 + 1 - 1 = 5 stars, row 5 gives 5 + 1 - 5 = 1 star.",
      "<b>The other version on the slides</b> counts down: <code>for (int star = 5; star &gt;= row; star--)</code>. It is right <b>only for n = 5</b>: with n = 3 it prints 5, 4, 3 stars, and with n = 7 the last two rows are empty. Write <code>star = n</code> instead of 5 and it works for every n ‡.",
      "<b>How many stars in all?</b> The triangle with n rows prints 1 + 2 + … + n = n(n + 1)/2 stars. For n = 5 that is 15.",
      "The table shows how one small change gives each shape (all checked by running, with 4 rows). Rows 1 to 3 are the lecture's shapes; the last three are extra practice ‡."
     ],
     "table": [
      [
       "Inner loop (n = 4)",
       "It prints",
       "Shape, row by row"
      ],
      [
       "<code>j = 1; j &lt;= row</code>",
       "<code>row</code>",
       "1 / 2 2 / 3 3 3 / 4 4 4 4"
      ],
      [
       "<code>j = 1; j &lt;= row</code>",
       "<code>\"*\"</code>",
       "* / ** / *** / ****"
      ],
      [
       "<code>j = 1; j &lt;= n + 1 - row</code>",
       "<code>\"*\"</code>",
       "**** / *** / ** / *"
      ],
      [
       "<code>j = 1; j &lt;= row</code>",
       "<code>j</code>",
       "1 / 1 2 / 1 2 3 / 1 2 3 4"
      ],
      [
       "<code>j = 1; j &lt;= n</code>",
       "<code>\"*\"</code>",
       "**** / **** / **** / ****"
      ],
      [
       "<code>j = 1; j &lt;= n + 1 - row</code>",
       "<code>j</code>",
       "1 2 3 4 / 1 2 3 / 1 2 / 1"
      ]
     ],
     "fig": [
      "cp-shapes"
     ],
     "figAt": {
      "cp-shapes": 5
     },
     "figH": {
      "cp-shapes": "Shape builder: change the inner loop, see the shape"
     }
    },
    {
     "h": "The while statement: pre tested loop",
     "pts": [
      "A <b>while</b> loop executes a statement block repeatedly according to the given condition. The condition is at the <b>beginning</b>, so it is called a <b>pre tested</b> or <b>entry control</b> loop.",
      "The condition is checked first. As long as it remains true the block executes; as soon as it is false the execution of the block stops.",
      "<b>Syntax:</b><pre>initialization;\nwhile (loopContinuationCondition)\n{\n  statement;\n  increment;\n}</pre>There is no semicolon after the condition.",
      "<b>Flow on the slide, 7 numbered steps:</b> (1) control reaches while; (2) it goes to the condition; (3.a) if true, go to (4) the body; (3.b) if false, go to (7); (4) the body is executed; (5) the updation (update of the variable) is executed; (6) control goes back to the condition; (7) the statements outside the loop. As a flowchart (Lab 5): the diamond Test Condition comes first; true goes to the loop body and back to the diamond, false means the loop terminates.",
      "<b>Series of natural numbers</b> (lecture):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int num = 1;\n  while (num &lt;= 5)\n  {\n    cout &lt;&lt; num &lt;&lt; \"\\n\";\n    num++;\n  }\n  return 0;\n}</pre><b>Output:</b> 1, 2, 3, 4, 5, each on its own line. The slide forgets the closing <code>}</code> of the loop before <code>return 0;</code>; without it the program does not compile ‡.",
      "<b>Its flowchart:</b> Start → rectangle num = 1 → diamond num &lt;= 5. <b>T</b> → parallelogram Write: num → rectangle num = num + 1 → back to the diamond. <b>F</b> → Stop.",
      "<b>Good morning</b> (Lab 5):<pre>int i = 0;            // initialization\nwhile (i &lt; 5)         // test\n{\n  cout &lt;&lt; \"Good morning\\n\";\n  i++;                // update\n}</pre><b>Output:</b> Good morning, printed on 5 lines (i = 0, 1, 2, 3, 4).",
      "<b>Numbers from 1 to 5</b> (Lab 5):<pre>int i = 1;\nwhile (i &lt;= 5) {\n  cout &lt;&lt; i &lt;&lt; \" \";\n  ++i;\n}</pre><b>Output:</b> 1 2 3 4 5.",
      "<b>Every for can be written as while</b> and the reverse: move the initialization before the loop and the increase to the end of the body ‡. The one difference is with continue, see its section."
     ]
    },
    {
     "h": "while programs: factorial and decimal to binary",
     "pts": [
      "<b>Factorial of a given number</b> (lecture). n! = 1 × 2 × 3 × … × n.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int num = 1, c = 1, res = 1;\n  cout &lt;&lt; \"Enter a number: \";\n  cin &gt;&gt; num;\n  while (c &lt;= num)\n  {\n    res = res * c;\n    c++;\n  }\n  cout &lt;&lt; \"Factorial = \" &lt;&lt; res;\n  return 0;\n}</pre><b>Run:</b> Enter a number: 3 → Factorial = 6. res starts at <b>1</b>, not 0, because anything times 0 is 0.",
      "<b>Flowchart 1:</b> Start → rectangle num, c = 1, res = 1 → parallelogram Read: num → diamond c &lt;= num. <b>T</b> → res = res * c → c = c + 1 → back to the diamond. <b>F</b> → parallelogram Write: res → Stop.",
      "<b>Flowchart 2 (another solution):</b> it multiplies from N down to 1. Start → Read N → Fact = 1 → diamond → Yes: Fact = Fact * N and N = N - 1, back to the diamond. No: Print Fact → End.",
      "<b>Slide error:</b> the diamond of flowchart 2 asks \"Is Fact &gt;= 1\". The correct question is <b>N &gt;= 1</b>. With the slide's test and N = 3, Fact becomes 3, 6, 6, then N = 0 makes Fact 0, so it would print 0 instead of 6 ‡. In C++:<pre>int N, Fact = 1;\ncin &gt;&gt; N;\nwhile (N &gt;= 1)\n{\n  Fact = Fact * N;\n  N = N - 1;\n}\ncout &lt;&lt; Fact;</pre>",
      "<b>Convert decimal to binary</b> (lecture): divide by 2 again and again; the remainders are the bits.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int num, bin;\n  cout &lt;&lt; \"Enter a decimal number: \";\n  cin &gt;&gt; num;\n  cout &lt;&lt; \"The binary equivalent of \"\n       &lt;&lt; num &lt;&lt; \" is \";\n  while (num != 0)\n  {\n    bin = num % 2;\n    cout &lt;&lt; bin;\n    num = num / 2;\n  }\n  return 0;\n}</pre>",
      "<b>Two slide errors here ‡.</b> (1) The slide writes <code>num /2;</code>, which calculates and throws the result away, so num never changes and the loop is <b>infinite</b>. It must be <code>num = num / 2;</code>. (2) The remainders come out from the last bit to the first, so for 52 the program prints <b>001011</b>, not the 110100 shown in the slide's output. Read the printed bits <b>from right to left</b> to get 110100.",
      "<b>To print the bits in the right order</b> ‡, build the answer as a decimal-looking number, one place further left each time (for small numbers, up to 511, so that it fits in int):<pre>int num, result = 0, place = 1;\ncin &gt;&gt; num;\nwhile (num != 0)\n{\n  result = result + (num % 2) * place;\n  place = place * 10;\n  num = num / 2;\n}\ncout &lt;&lt; result;</pre><b>Run:</b> 52 gives 110100.",
      "<b>Trace</b> for 52 is in the table: the remainders, read from the bottom to the top, are 110100."
     ],
     "table": [
      [
       "num",
       "bin = num % 2",
       "num = num / 2"
      ],
      [
       "52",
       "0",
       "26"
      ],
      [
       "26",
       "0",
       "13"
      ],
      [
       "13",
       "1",
       "6"
      ],
      [
       "6",
       "0",
       "3"
      ],
      [
       "3",
       "1",
       "1"
      ],
      [
       "1",
       "1",
       "0, the loop ends"
      ]
     ],
     "fig": [
      "cp-factorial",
      "cp-tobinary"
     ],
     "figAt": {
      "cp-factorial": 3,
      "cp-tobinary": 5
     },
     "figH": {
      "cp-factorial": "Run both factorial flowcharts, and the slide's mistake",
      "cp-tobinary": "Decimal to binary: where the bits come from"
     }
    },
    {
     "h": "Loops that stop on the input: sentinel, digits, validation, counters",
     "pts": [
      "<b>Sum of positive numbers only</b> (Lab 5, Example 2): if the user enters a negative number, the loop ends and the negative number is <b>not</b> added.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number;\n  int sum = 0;\n  cout &lt;&lt; \"Enter a number: \";\n  cin &gt;&gt; number;\n  while (number &gt;= 0) {\n    sum += number;\n    cout &lt;&lt; \"Enter a number: \";\n    cin &gt;&gt; number;\n  }\n  cout &lt;&lt; \"\\nThe sum is \" &lt;&lt; sum &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> 6, 12, 7, 0, -2 → The sum is 25.",
      "<b>The pattern:</b> read once <b>before</b> the loop, then process, then read again at the <b>end</b> of the body. So every new value meets the condition before it is used, and the stop value is never processed.",
      "A special value that ends the input is called a <b>sentinel</b> ‡. Examples in exams: the number 999 (<code>while (number != 999)</code>) and the letter Z (<code>while (type != 'Z')</code>, capital Z, because C++ is case sensitive).",
      "<b>Taking a number apart:</b> <code>n % 10</code> is the last digit and <code>n / 10</code> removes it. Repeat while n &gt; 0. For 472: 2, then 7, then 4, so the sum of digits is 13.<pre>int n = 472, sum = 0;\nwhile (n &gt; 0) {\n  sum = sum + n % 10;\n  n = n / 10;\n}\ncout &lt;&lt; sum;</pre>",
      "<b>Validation loop:</b> repeat the reading <b>as long as the value is wrong</b>. A mark is valid from 0 to 100, so it is wrong when it is below 0 <b>or</b> above 100:<pre>int mark, invalid = 0;\ncin &gt;&gt; mark;\nwhile (mark &lt; 0 || mark &gt; 100) {\n  invalid++;\n  cin &gt;&gt; mark;\n}\ncout &lt;&lt; mark &lt;&lt; \" \" &lt;&lt; invalid;</pre><b>Run:</b> 130, -4, 88 prints 88 2: the accepted mark, and 2 wrong entries.",
      "<b>Trap:</b> <code>mark &lt; 0 &amp;&amp; mark &gt; 100</code> is always false (no number is both), so nothing is ever rejected.",
      "<b>Counter, accumulator, average:</b> a counter starts at 0 and gets +1 (<code>count++</code>); an accumulator starts at 0 and gets + value (<code>sum += x</code>). Average = sum / count of the <b>same</b> group. Make sum a float so the fraction is kept, and check that count is not 0 before dividing ‡.",
      "<b>Trace</b> of the lab program with 6, 12, 7, 0, -2 is in the table."
     ],
     "table": [
      [
       "number",
       "number &gt;= 0 ?",
       "sum after the body"
      ],
      [
       "6",
       "true",
       "6"
      ],
      [
       "12",
       "true",
       "18"
      ],
      [
       "7",
       "true",
       "25"
      ],
      [
       "0",
       "true",
       "25"
      ],
      [
       "-2",
       "false",
       "loop ends, sum = 25"
      ]
     ],
     "fig": [
      "cp-inputloops"
     ],
     "figAt": {
      "cp-inputloops": 5
     },
     "figH": {
      "cp-inputloops": "Loops that stop on the input, line by line"
     }
    },
    {
     "h": "The do…while statement: post tested loop",
     "pts": [
      "A <b>do…while</b> loop executes a statement block repeatedly according to a condition given <b>after</b> the block is executed once. The condition is at the <b>end</b>, so it is called a <b>post tested</b> or <b>exit control</b> loop.",
      "Even if the condition is false the first time, the statement block is executed <b>at least once</b>.",
      "<b>Syntax:</b><pre>do\n{\n  statement;\n} while (condition);</pre>The semicolon at the end is <b>required</b>.",
      "<b>Flow on the slide:</b> (1) control reaches do; (2) the body is executed; (3) the updation is executed; (4) control goes to the condition; (5.a) if true, (6) go back to the beginning of the body; (5.b) if false, go to the statements outside the loop. As a flowchart (Lab 5): the <b>body</b> comes first, then the diamond Test Condition; true goes back up to the body, false means the loop terminates.",
      "<b>Series 1 to 10</b> (lecture):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int counter = 1; // initialize counter\n  do\n  {\n    cout &lt;&lt; counter &lt;&lt; \" \";\n    ++counter;     // increment counter\n  } while (counter &lt;= 10);\n  cout &lt;&lt; endl;\n  return 0;\n}</pre><b>Output:</b> 1 2 3 4 5 6 7 8 9 10",
      "<b>UML activity diagram</b> of this program: solid circle (start) → action \"Display the counter value\" (cout &lt;&lt; counter &lt;&lt; \" \";) → action \"Increment the control variable\" (counter++) → small diamond \"Determine whether looping should continue\". <b>[counter &lt;= 10]</b> goes back to the first action; <b>[counter &gt; 10]</b> goes to the final circle (a dot inside a ring).",
      "<b>Runs once although the condition is false</b> (Lab 5):<pre>int i = 2;\ndo\n{\n  cout &lt;&lt; \"Good morning\\n\";\n  i++;\n} while (i &lt; 1);</pre><b>Output:</b> Good morning (one line). The same loop written with while would print nothing.",
      "<b>Numbers from 1 to 5</b> (Lab 5, Example 1):<pre>int i = 1;\ndo {\n  cout &lt;&lt; i &lt;&lt; \" \";\n  ++i;\n}\nwhile (i &lt;= 5);</pre><b>Output:</b> 1 2 3 4 5.",
      "<b>Sum of positive numbers with do…while</b> (Lab 5, Example 2):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number = 0;\n  int sum = 0;\n  do {\n    sum += number;\n    cout &lt;&lt; \"Enter a number: \";\n    cin &gt;&gt; number;\n  }\n  while (number &gt;= 0);\n  cout &lt;&lt; \"\\nThe sum is \" &lt;&lt; sum &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> 6, 12, 7, 0, -2 → The sum is 25. The trick: number starts at <b>0</b> and the adding comes <b>before</b> the reading, so the first pass adds 0 and the negative number is never added."
     ],
     "fig": [
      "cp-whiledo"
     ],
     "figAt": {
      "cp-whiledo": 6
     },
     "figH": {
      "cp-whiledo": "Condition false from the start: while against do…while"
     }
    },
    {
     "h": "Pseudocode of the three loops, and infinite loops",
     "pts": [
      "<b>WHILE</b> (Lab 5): WHILE condition, sequence, ENDWHILE. <b>Print 0 to 4:</b><pre>Step1: Start\nStep2: Init i = 0\nStep3: WHILE i &lt; 5 DO\n         Output i\n         Compute i++\n       ENDWHILE\nStep4: END</pre>",
      "<b>FOR</b> (Lab 5): FOR iteration bounds, sequence, ENDFOR. <b>Print 0 to 4:</b><pre>Step1: Start\nStep2: Init i\nStep3: FOR i = 0 to i &lt; 5 DO\n         Output i\n         Compute i++\n       ENDFOR\nStep4: END</pre>",
      "<b>REPEAT … UNTIL</b> (Lab 5): REPEAT, sequence, UNTIL condition. <b>Print 0 to 4:</b><pre>Step1: Start\nStep2: Init i = 0\nStep3: REPEAT\n         Output i\n         Compute i++\n       UNTIL i &gt;= 5\nStep4: END</pre>",
      "<b>Lab slide error:</b> it writes UNTIL i &lt; 5. UNTIL gives the condition that <b>stops</b> the loop, so it must be <b>UNTIL i &gt;= 5</b> ‡. With i &lt; 5 the loop prints only 0 and stops.",
      "<b>REPEAT…UNTIL versus do…while:</b> both test at the end, but UNTIL stops when its condition is <b>true</b>, while do…while continues when its condition is <b>true</b>. So one condition is the opposite of the other: UNTIL i &gt;= 5 is <code>while (i &lt; 5);</code>.",
      "<b>Infinite loop:</b> a loop whose condition never becomes false. Lab 5 shows one of each kind:<pre>while (true) {\n  // body of the loop\n}\n\nint count = 1;\ndo {\n  // body of loop\n} while (count == 1);\n\nfor (int i = 1; i &gt; 0; i++) {\n  // block of code\n}</pre>",
      "<b>Usual causes:</b> forgetting the update (<code>i++</code>); updating in the wrong direction; a statement that does not store its result (<code>num / 2;</code>); <code>=</code> instead of <code>==</code> in the condition ‡; a semicolon after <code>while (condition)</code> ‡.",
      "An infinite loop is sometimes written <b>on purpose</b>, with a <b>break</b> inside to leave it. See the next section."
     ]
    },
    {
     "h": "The break statement",
     "pts": [
      "<b>break</b>, when executed in a <b>while, for, do…while or switch</b>, causes <b>immediate exit</b> from that statement. Execution continues with the <b>first statement after</b> the structure.",
      "<b>Common uses:</b> (1) escape early from a loop; (2) skip the remainder of a switch structure.",
      "<b>Example 1</b> (lecture):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int count; // also used after the loop\n  for (count = 1; count &lt;= 10; ++count)\n  {\n    if (count == 5)\n      break;   // only if count is 5\n    cout &lt;&lt; count &lt;&lt; \" \";\n  }\n  cout &lt;&lt; \"\\nBroke out of loop at count = \"\n       &lt;&lt; count &lt;&lt; endl;\n  return 0;\n}</pre><b>Output:</b><pre>1 2 3 4\nBroke out of loop at count = 5</pre>",
      "When the if detects that count is 5, break terminates the for, and the program proceeds to the statement right after it. The for <b>fully executes its body only four times</b> instead of 10. count is still 5, because the increment is <b>not</b> executed after break.",
      "<b>Example 2</b> (lecture): add up to 10 numbers, 0 to exit.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int sum = 0, num;\n  // up to 10 numbers\n  for (int count = 0; count &lt; 10; ++count) {\n    cout &lt;&lt; \"Enter a number to add, \"\n         &lt;&lt; \"or 0 to exit: \";\n    cin &gt;&gt; num;\n    // exit loop if user enters 0\n    if (num == 0)\n      break;\n    // otherwise add number to our sum\n    sum += num;\n  }\n  cout &lt;&lt; \"The sum of all the numbers \"\n       &lt;&lt; \"you entered is \" &lt;&lt; sum &lt;&lt; \"\\n\";\n  return 0;\n}</pre><b>Run:</b> 5, 8, 2, 0 → The sum of all the numbers you entered is 15. The loop ends in one of two ways: after 10 numbers, or at the first 0.",
      "<b>Example 3</b> (lecture): break out of an infinite loop.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int num;\n  while (true)      // infinite loop\n  {\n    cout &lt;&lt; \"Enter 0 to exit or \"\n         &lt;&lt; \"anything else to continue: \";\n    cin &gt;&gt; num;\n    if (num == 0)\n      break;\n  }\n  cout &lt;&lt; \"We're out!\\n\";\n  return 0;\n}</pre><b>Run:</b> 4, 7, 0 asks three times, then prints We're out!",
      "<b>In nested loops</b> break leaves only the <b>innermost</b> loop that contains it; the outer loop continues ‡."
     ]
    },
    {
     "h": "The continue statement",
     "pts": [
      "<b>continue</b>, when executed in a while, for or do…while, <b>skips the remaining statements in the body</b> and proceeds with the <b>next iteration</b> of the loop. It does not end the loop.",
      "<b>What happens right after it?</b> In <b>while</b> and <b>do…while</b>: the loop-continuation <b>test</b> evaluates immediately. In <b>for</b>: the <b>increment</b> expression executes, then the test evaluates.",
      "<b>Example 1</b> (lecture):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  for (int count = 1; count &lt;= 10; ++count)\n  {\n    if (count == 5)\n      continue; // skip remaining code\n    cout &lt;&lt; count &lt;&lt; \" \";\n  }\n  cout &lt;&lt; \"\\nUsed continue to \"\n       &lt;&lt; \"skip printing 5\" &lt;&lt; endl;\n  return 0;\n}</pre><b>Output:</b><pre>1 2 3 4 6 7 8 9 10\nUsed continue to skip printing 5</pre>When count is 5 the cout is skipped, control goes to the increment in the header, and the loop goes on <b>five more times</b>.",
      "<b>Example 2</b> (lecture): all the numbers from 0 to 20 that are not divisible by 4.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int count;\n  for (count = 0; count &lt;= 20; ++count) {\n    // divisible by 4: skip this iteration\n    if ((count % 4) == 0)\n      continue;\n    // not divisible by 4: keep going\n    cout &lt;&lt; count &lt;&lt; endl;\n  }\n  return 0;\n}</pre><b>Output</b> (one per line): 1 2 3 5 6 7 9 10 11 13 14 15 17 18 19. That is 15 numbers; 0, 4, 8, 12, 16, 20 are skipped (0 % 4 is 0).",
      "<b>The danger in while:</b> continue jumps straight to the test, so an update written <b>after</b> it is skipped too. This loop prints 1 2 3 4 and then never ends, because i stays 5 ‡:<pre>int i = 1;\nwhile (i &lt;= 10) {\n  if (i == 5)\n    continue;   // i++ is never reached\n  cout &lt;&lt; i &lt;&lt; \" \";\n  i++;\n}</pre><b>Cure:</b> do the update <b>before</b> the continue.",
      "<b>Sheet 17:</b> use a while loop and continue to print 11 12 13 16 18 19 20. The missing numbers are 14, 15 and 17:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int i = 10;\n  while (i &lt; 20) {\n    i++;            // update first\n    if (i == 14 || i == 15 || i == 17)\n      continue;\n    cout &lt;&lt; i &lt;&lt; \" \";\n  }\n  return 0;\n}</pre><b>Output:</b> 11 12 13 16 18 19 20",
      "<b>Remember:</b> break = leave the loop; continue = leave this iteration only. Both almost always stand inside an if."
     ],
     "table": [
      [
       "count",
       "count == 5 ?",
       "with break",
       "with continue"
      ],
      [
       "1 to 4",
       "false",
       "printed",
       "printed"
      ],
      [
       "5",
       "true",
       "the loop ends here",
       "not printed, go to ++count"
      ],
      [
       "6 to 10",
       "false",
       "never reached",
       "printed"
      ],
      [
       "Printed in all",
       "",
       "1 2 3 4",
       "1 2 3 4 6 7 8 9 10"
      ]
     ],
     "fig": [
      "cp-breakcontinue"
     ],
     "figAt": {
      "cp-breakcontinue": 4
     },
     "figH": {
      "cp-breakcontinue": "break or continue: what happens to each number?"
     }
    },
    {
     "h": "Find the error: loop mistakes the exams use",
     "pts": [
      "<b>How to answer:</b> write the wrong line, say why it is wrong, write the correct line. Check five places in every loop: the <b>starting values</b>, the <b>condition</b>, the <b>update</b>, the <b>assignment direction</b>, and the <b>line after the loop</b>.",
      "<b>Practice.</b> This program should read 20 prices and print their average. It has <b>five</b> errors:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  float total, price;\n  int count = 0;\n  do {\n    cout &lt;&lt; \"Enter a price: \";\n    cin &lt;&lt; price;\n    total = total + price;\n    count = count - 1;\n  } while (count &lt; 20)\n  cout &lt;&lt; \"Average = \" &lt;&lt; total * count;\n  return 0;\n}</pre>",
      "<b>Error 1:</b> <code>float total, price;</code> total has no starting value, so it holds garbage. Correct: <code>float total = 0, price;</code>",
      "<b>Error 2:</b> <code>cin &lt;&lt; price;</code> The input operator is &gt;&gt;. Correct: <code>cin &gt;&gt; price;</code>",
      "<b>Error 3:</b> <code>count = count - 1;</code> The counter moves away from 20. Correct: <code>count = count + 1;</code>",
      "<b>Error 4:</b> <code>} while (count &lt; 20)</code> The semicolon of do…while is missing. Correct: <code>} while (count &lt; 20);</code>",
      "<b>Error 5:</b> <code>total * count</code> The average is a division. Correct: <code>total / count</code>",
      "<b>Corrected program:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  float total = 0, price;\n  int count = 0;\n  do {\n    cout &lt;&lt; \"Enter a price: \";\n    cin &gt;&gt; price;\n    total = total + price;\n    count = count + 1;\n  } while (count &lt; 20);\n  cout &lt;&lt; \"Average = \" &lt;&lt; total / count;\n  return 0;\n}</pre><b>Run</b> with the prices 1 to 20: Average = 10.5.",
      "The table collects the other loop mistakes: some stop the compiler, others give a wrong result silently."
     ],
     "table": [
      [
       "Wrong",
       "What happens",
       "Correct"
      ],
      [
       "<code>for (i = 0, i &lt; 5, i++)</code>",
       "does not compile: commas instead of semicolons",
       "<code>for (i = 0; i &lt; 5; i++)</code>"
      ],
      [
       "<code>for (i = 1; i &lt;= 5; i++);</code>",
       "empty body, the block below runs once ‡",
       "no semicolon after )"
      ],
      [
       "<code>Do { ... } While (x);</code>",
       "does not compile: C++ is case sensitive",
       "<code>do { ... } while (x);</code>"
      ],
      [
       "<code>total + n = total;</code>",
       "does not compile: the left side must be a variable",
       "<code>total = total + n;</code>"
      ],
      [
       "<code>while (i = 5)</code>",
       "assigns 5, always true: infinite loop ‡",
       "<code>while (i == 5)</code>"
      ],
      [
       "<code>num / 2;</code>",
       "result is lost, num never changes: infinite loop",
       "<code>num = num / 2;</code>"
      ],
      [
       "<code>int fact = 0;</code>",
       "every product is 0",
       "<code>int fact = 1;</code>"
      ],
      [
       "<code>i &lt; = 5</code>",
       "does not compile: space inside &lt;=",
       "<code>i &lt;= 5</code>"
      ]
     ],
     "fig": [
      "cp-fixloop"
     ],
     "figAt": {
      "cp-fixloop": 1
     },
     "figH": {
      "cp-fixloop": "Tap the five wrong lines"
     }
    },
    {
     "h": "Sheet programs: read many values, validate, count and average",
     "pts": [
      "Most loop programs in the sheet and the exams have the <b>same skeleton</b>: (1) set counters and sums to 0; (2) a for loop for the known number of values; (3) read one value; (4) a while loop that repeats the reading while the value is invalid; (5) if / else to count or add; (6) <b>after</b> the loop, print the results.",
      "<b>Sheet 12</b>: 50 weights, valid from 10 to 300 inclusive; the average of the weights below 80 kg; the number of people heavier than 100 kg.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  float weight, sum = 0;\n  int light = 0, heavy = 0;\n  for (int i = 1; i &lt;= 50; i++) {\n    cout &lt;&lt; \"Enter weight \" &lt;&lt; i &lt;&lt; \": \";\n    cin &gt;&gt; weight;\n    while (weight &lt; 10 || weight &gt; 300) {\n      cout &lt;&lt; \"Invalid, enter again: \";\n      cin &gt;&gt; weight;\n    }\n    if (weight &lt; 80) {\n      sum += weight;\n      light++;\n    }\n    if (weight &gt; 100)\n      heavy++;\n  }\n  if (light &gt; 0)\n    cout &lt;&lt; \"Average below 80 = \"\n         &lt;&lt; sum / light &lt;&lt; endl;\n  cout &lt;&lt; \"Heavier than 100 = \"\n       &lt;&lt; heavy &lt;&lt; endl;\n  return 0;\n}</pre><b>Run</b> (5 and 301 are refused, then 20 weights of 60, ten of 71, one 80, one 100, 18 of 120): Average below 80 = 63.6667, Heavier than 100 = 18.",
      "<b>\"Inclusive\"</b> means the ends are valid, so the invalid test uses &lt; and &gt; without =: <code>weight &lt; 10 || weight &gt; 300</code>.",
      "<b>Sheet 14</b>: only the header, the validation and the if change: 150 ages, valid from 1 to 80, accepted if <code>age &gt; 12</code> (\"above 12\", so 12 is rejected). <b>Sheet 16</b>: 50 marks from 0 to 100, one sum for all of them, then <code>if (average &gt;= 70)</code> after the loop. Full programs are in the Q&amp;A of this lecture.",
      "<b>These programs need no array</b>, because each value is used once and then forgotten. An array (Lecture 6) is needed only when the values are used again after they are all read."
     ]
    },
    {
     "h": "From the lecture notes book: off-by-one, mean and variance",
     "pts": [
      "<b>Off-by-one error</b>: the loop runs one time more or one time less than it should. It compiles, so it is a logic error.",
      "<b>Real example from an exam key:</b> for the five-errors question of the final 2022/23 first term, a typed solution writes <code>counter = 0</code> with <code>while (counter &lt;= 50)</code>. After 50 numbers the counter is 50 and the condition is still true, so it reads <b>51</b> numbers. Correct: <code>while (counter &lt; 50)</code>.",
      "Check the ends by hand: <code>i = 0; i &lt; N</code> runs N times, <code>i = 1; i &lt;= N</code> runs N times, <code>i = 0; i &lt;= N</code> runs N + 1 times.",
      "<b>Mean and variance</b> of up to 10 numbers: a while loop for the validation, then a for loop that keeps two sums.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int N = 0;\n  float number, sum = 0, sumSq = 0;\n  float mean, variance;\n  while (N &lt; 1 || N &gt; 10) {\n    cout &lt;&lt; \"Number of entries (1-10): \";\n    cin &gt;&gt; N;\n  }\n  for (int i = 1; i &lt;= N; i++) {\n    cin &gt;&gt; number;\n    sum = sum + number;\n    sumSq = sumSq + number * number;\n  }\n  mean = sum / N;\n  variance = sumSq / N - mean * mean;\n  cout &lt;&lt; \"Mean = \" &lt;&lt; mean &lt;&lt; endl;\n  cout &lt;&lt; \"Variance = \" &lt;&lt; variance;\n  return 0;\n}</pre><b>Run:</b> N = 0 is refused, then N = 3 and 2, 4, 6 give Mean = 4 and Variance = 2.66667.",
      "By hand: mean = 12 / 3 = 4; squares 4 + 16 + 36 = 56; variance = 56 / 3 - 4 × 4 = 18.6667 - 16 = 2.66667."
     ],
     "table": [
      [
       "Header with N = 5",
       "Values of i",
       "Times"
      ],
      [
       "<code>i = 0; i &lt; 5</code>",
       "0 1 2 3 4",
       "5"
      ],
      [
       "<code>i = 1; i &lt;= 5</code>",
       "1 2 3 4 5",
       "5"
      ],
      [
       "<code>i = 0; i &lt;= 5</code>",
       "0 1 2 3 4 5",
       "6: one too many"
      ],
      [
       "<code>i = 1; i &lt; 5</code>",
       "1 2 3 4",
       "4: one too few"
      ]
     ]
    }
   ],
   "cards": [
    [
     "What is a repetition statement, and what is the loop-continuation condition?",
     "A statement that performs an action (or group of actions) repeatedly while a condition remains true. That condition is the loop-continuation condition."
    ],
    [
     "The three types of repetition statements in C++",
     "for, while, do…while."
    ],
    [
     "How many times can the body of each loop run?",
     "for and while: zero or more times. do…while: at least once."
    ],
    [
     "Which loop when the number of iterations is known? And when it is not?",
     "Known: for. Not known: while. Body must run once first: do…while."
    ],
    [
     "Syntax of the for statement",
     "for (initialization; condition; increase/decrease) { statements }. Two semicolons in the header, none after the )."
    ],
    [
     "The 4 steps of a for loop",
     "1. Initialization, once only. 2. Check the condition: true continues, false ends the loop. 3. Execute the statement. 4. Execute the increase, then go back to step 2."
    ],
    [
     "What does the comma operator do in a for header?",
     "It separates more than one expression where only one is expected: for (n = 0, i = 100; n != i; n++, i--). This loop runs 50 times and ends with n = i = 50."
    ],
    [
     "Pre tested (entry control) loop",
     "while: the condition is at the beginning and is checked before the body."
    ],
    [
     "Post tested (exit control) loop",
     "do…while: the condition is at the end, so the body is executed at least once."
    ],
    [
     "Syntax of do…while",
     "do { statement; } while (condition); The last semicolon is required."
    ],
    [
     "What does break do?",
     "When executed in a while, for, do…while or switch, it causes immediate exit from that statement. The program continues with the first statement after it."
    ],
    [
     "Two common uses of break",
     "1. Escape early from a loop. 2. Skip the remainder of a switch structure."
    ],
    [
     "What does continue do?",
     "It skips the remaining statements in the body and proceeds with the next iteration of the loop. The loop does not end."
    ],
    [
     "What is executed right after continue in for, and in while / do…while?",
     "In for: the increment, then the test. In while and do…while: the test immediately."
    ],
    [
     "Starting value of a sum, a counter and a product (factorial)",
     "Sum = 0, counter = 0, product = 1."
    ],
    [
     "Get the last digit of n, and remove it",
     "n % 10 is the last digit; n = n / 10 removes it (n is an int)."
    ],
    [
     "Decimal to binary with a loop",
     "While num != 0: bin = num % 2, print bin, num = num / 2. The bits come out in reverse order (52 prints 001011, the binary is 110100)."
    ],
    [
     "Nested loops: outer and inner job when drawing a shape",
     "Outer loop: the rows. Inner loop: what is printed in one row. Then cout << endl; to end the row."
    ],
    [
     "Inner condition for a triangle, and for the same triangle upside down (n rows)",
     "Triangle: star <= row. Upside down: star <= n + 1 - row."
    ],
    [
     "REPEAT … UNTIL versus do…while",
     "Both test at the end. UNTIL stops when its condition is true; do…while continues when its condition is true. UNTIL i >= 5 is while (i < 5);"
    ],
    [
     "What is an infinite loop? Give one example",
     "A loop whose condition never becomes false, for example while (true) { }. It can be left only with break (or return ‡)."
    ],
    [
     "Test that repeats the input while a mark is not from 0 to 100",
     "while (mark < 0 || mark > 100) { cin >> mark; }  Use || (OR), not &&."
    ]
   ],
   "qa": [
    [
     "Write a program that reads from the user 50 weights. Valid weights are between 10 and 300 inclusive. Display the average weight of people who are lighter than 80 kg, and the number of people who are heavier than 100 kg.",
     "Use for because the count is known (50). Validate each weight with while. Keep a sum and a counter for the weights below 80, and another counter for the weights above 100.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  float weight, sum = 0;\n  int light = 0, heavy = 0;\n  for (int i = 1; i <= 50; i++) {\n    cout << \"Enter weight \" << i << \": \";\n    cin >> weight;\n    while (weight < 10 || weight > 300) {\n      cout << \"Invalid, enter again: \";\n      cin >> weight;\n    }\n    if (weight < 80) {\n      sum += weight;\n      light++;\n    }\n    if (weight > 100)\n      heavy++;\n  }\n  if (light > 0)\n    cout << \"Average below 80 = \" << sum / light << endl;\n  cout << \"Heavier than 100 = \" << heavy << endl;\n  return 0;\n}\n\nNotes: divide by the count of the light people, not by 50. The if before the average protects from dividing by zero. A weight of exactly 80 or 100 enters neither group.",
     "Sheet 12"
    ],
    [
     "A game is only permitted for ages above 12. Write a program that takes 150 ages from the user. The program should output the number of people accepted and the number of people rejected to play the game. Valid ages are from 1 to 80 inclusive.",
     "Two counters start at 0. An invalid age is asked again and is not counted in either group.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  int age, accepted = 0, rejected = 0;\n  for (int i = 1; i <= 150; i++) {\n    cout << \"Enter age: \";\n    cin >> age;\n    while (age < 1 || age > 80) {\n      cout << \"Invalid age, enter again: \";\n      cin >> age;\n    }\n    if (age > 12)\n      accepted++;\n    else\n      rejected++;\n  }\n  cout << \"Accepted = \" << accepted << endl;\n  cout << \"Rejected = \" << rejected << endl;\n  return 0;\n}\n\nRun with 60 ages of 12 and 90 ages of 13 (after two refused entries, 0 and 81): Accepted = 90, Rejected = 60. Age 12 is rejected because the game needs ages above 12.",
     "Sheet 14"
    ],
    [
     "Design a program that takes from the user 50 marks of a CS quiz (out of 100). If the class average is greater than or equal to 70 then output Good performance. If the class average is below 70 then output Bad performance. Don't forget to validate the marks.",
     "Validate each mark (0 to 100), add it to the sum, and calculate the average after the loop.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  float mark, sum = 0, average;\n  for (int i = 1; i <= 50; i++) {\n    cout << \"Enter mark \" << i << \": \";\n    cin >> mark;\n    while (mark < 0 || mark > 100) {\n      cout << \"Invalid mark, enter again: \";\n      cin >> mark;\n    }\n    sum += mark;\n  }\n  average = sum / 50;\n  if (average >= 70)\n    cout << \"Good performance\" << endl;\n  else\n    cout << \"Bad performance\" << endl;\n  return 0;\n}\n\nRun with 25 marks of 60 and 25 of 80: the average is exactly 70, so it prints Good performance.",
     "Sheet 16"
    ],
    [
     "Write C++ program using while loop and continue command to print the following statement: 11 12 13 16 18 19 20",
     "The numbers go from 11 to 20 and three are missing: 14, 15 and 17. Increase i at the start of the body, before continue, so the update is never skipped.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  int i = 10;\n  while (i < 20) {\n    i++;\n    if (i == 14 || i == 15 || i == 17)\n      continue;\n    cout << i << \" \";\n  }\n  return 0;\n}\n\nIf i++ were written after the continue, i would stay 14 and the loop would never end.",
     "Sheet 17"
    ],
    [
     "Compare while and do…while.",
     "while: the condition is at the beginning, so it is called a pre tested or entry control loop. Its body runs zero or more times. No semicolon after the condition.\n\ndo…while: the condition is at the end, so it is called a post tested or exit control loop. Its body runs at least once, even if the condition is false the first time. A semicolon after the condition is required.\n\nExample: with int i = 2 and the condition i < 1, while prints nothing, and do…while runs its body once."
    ],
    [
     "Explain break and continue, with the output of a loop from 1 to 10 when each is executed at count == 5.",
     "break causes immediate exit from the while, for, do…while or switch, and the program continues with the first statement after it. The loop prints 1 2 3 4.\n\ncontinue skips the remaining statements in the body and goes to the next iteration (in for, the increment executes and then the test). The loop prints 1 2 3 4 6 7 8 9 10."
    ],
    [
     "Explain the four steps of the for statement.",
     "1. Initialization is executed, once only; it usually sets the counter.\n2. The condition is checked. If it is true the loop continues; otherwise it ends and the statement is skipped.\n3. The statement (or the block in braces) is executed.\n4. The increase field is executed, and the loop goes back to step 2."
    ],
    [
     "Rewrite this loop with while and with do…while: for (int i = 3; i <= 15; i += 4) cout << i << \" \";",
     "while:\nint i = 3;\nwhile (i <= 15) {\n  cout << i << \" \";\n  i += 4;\n}\n\ndo…while:\nint i = 3;\ndo {\n  cout << i << \" \";\n  i += 4;\n} while (i <= 15);\n\nAll three print 3 7 11 15. The do…while version gives the same result only because the condition is true at the start."
    ],
    [
     "Write a program that reads n and prints a number triangle that starts with 1 2 3 … n and loses one number in each row.",
     "The outer loop counts the rows. Row number \"row\" has n + 1 - row numbers, and we print the inner counter.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  int n;\n  cout << \"Enter the number of rows: \";\n  cin >> n;\n  for (int row = 1; row <= n; row++) {\n    for (int num = 1; num <= n + 1 - row; num++)\n      cout << num << \" \";\n    cout << endl;\n  }\n  return 0;\n}\n\nRun with n = 4:\n1 2 3 4\n1 2 3\n1 2\n1"
    ],
    [
     "Differentiate between for loop and do..while loop.",
     "1. Place of the test: for tests before the body (pre tested); do…while tests after it (post tested).\n2. Least number of runs: for may run 0 times; do…while always runs at least once.\n3. Use: for when the number of repetitions is known; do…while when the body must be executed at least once, like showing a menu or reading a value.\n4. Form: for puts the start, the condition and the step in its header; in do…while the start is written before the loop and the step inside the body, and it ends with a semicolon after while (condition).",
     "Lecture notes book, exercise 3.1"
    ],
    [
     "Write C++ programs for these book problems: (a) the sum 5+4+3+2+1 for a given number, (b) number multiplied n times, e.g. 2 and 5 give 32.",
     "(a)\n#include <iostream>\nusing namespace std;\nint main() {\n  int n, sum = 0;\n  cin >> n;\n  for (int i = n; i >= 1; i--)\n    sum = sum + i;\n  cout << sum;\n  return 0;\n}\nInput 5 prints 15.\n(b)\n#include <iostream>\nusing namespace std;\nint main() {\n  int number, n, result = 1;\n  cin >> number >> n;\n  for (int i = 1; i <= n; i++)\n    result = result * number;\n  cout << result;\n  return 0;\n}\nInput 2 5 prints 32. The result starts from 1 because it is a product.",
     "Lecture notes book, Chapter 1 exercise 4"
    ],
    [
     "Write a C++ program that finds the biggest and the smallest value in a series of numbers, e.g. 2, 70, 14, 15, -1, 70.",
     "#include <iostream>\nusing namespace std;\nint main() {\n  int count, x, big, small;\n  cout << \"How many numbers? \";\n  cin >> count;\n  cin >> x;\n  big = x;\n  small = x;\n  for (int i = 2; i <= count; i++) {\n    cin >> x;\n    if (x > big)\n      big = x;\n    if (x < small)\n      small = x;\n  }\n  cout << \"Smallest = \" << small << endl;\n  cout << \"Biggest = \" << big << endl;\n  return 0;\n}\nInput 6 then the six numbers prints Smallest = -1 and Biggest = 70. big and small start from the first number, so negative numbers also work.",
     "Lecture notes book, Chapter 1 exercise 4d"
    ]
   ],
   "quiz": [
    {
     "q": "What is the output of the lecture's break example?<pre>int count;\nfor (count = 1; count &lt;= 10;\n     ++count) {\n  if (count == 5)\n    break;\n  cout &lt;&lt; count &lt;&lt; \" \";\n}\ncout &lt;&lt; \"\\nBroke out of loop\"\n     &lt;&lt; \" at count = \"\n     &lt;&lt; count &lt;&lt; endl;</pre>",
     "o": [
      [
       "1 2 3 4 5<br>Broke out of loop at count = 5",
       "The if with break comes before the cout, so the loop is left before 5 can be printed."
      ],
      [
       "1 2 3 4<br>Broke out of loop at count = 4",
       "4 is the last value printed, but the increment then made count 5, and that value caused the break."
      ],
      [
       "1 2 3 4<br>Broke out of loop at count = 5",
       "Correct. When count is 5, break leaves the for immediately; the increment is not executed, so count is still 5."
      ],
      [
       "1 2 3 4 6 7 8 9 10<br>Broke out of loop at count = 11",
       "This is what continue would do: skip only 5 and finish the loop, leaving count at 11."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "This program prints the numbers from 0 to 20 that are not divisible by 4. How many numbers are printed?<pre>int count;\nfor (count = 0; count &lt;= 20;\n     ++count) {\n  if ((count % 4) == 0)\n    continue;\n  cout &lt;&lt; count &lt;&lt; endl;\n}</pre>",
     "o": [
      [
       "15",
       "Correct. There are 21 numbers from 0 to 20, and six are skipped: 0, 4, 8, 12, 16, 20. So 21 - 6 = 15."
      ],
      [
       "16",
       "This forgets that 0 is skipped too: 0 % 4 is 0, so the condition is true for count = 0."
      ],
      [
       "6",
       "6 is the number of values that are skipped by continue, not the number printed."
      ],
      [
       "20",
       "That would be all the numbers except one. continue is executed for every multiple of 4, not once."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "How many times does the body of this loop run?<pre>int n, i;\nfor (n = 0, i = 100; n != i;\n     n++, i--)\n{\n  // whatever here...\n}</pre>",
     "o": [
      [
       "100 times",
       "100 is the starting value of i. Because both variables move, the distance closes by 2 each time, not by 1."
      ],
      [
       "50 times",
       "Correct. n goes up by one and i goes down by one, so after the 50th loop both are equal to 50 and n != i is false."
      ],
      [
       "51 times",
       "When both are 50 the condition is already false, so there is no extra pass."
      ],
      [
       "It never ends",
       "The distance between them is 100, an even number, so they do meet exactly and the condition becomes false."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Write C++ program using while loop and continue command to print the following statement, 11 12 13 16 18 19 20. Which if must stand before <code>continue;</code>, when i goes from 11 to 20?",
     "o": [
      [
       "<code>if (i == 14 &amp;&amp; i == 15 &amp;&amp; i == 17)</code>",
       "i cannot be equal to three values at once, so this is always false and nothing is skipped."
      ],
      [
       "<code>if (i &gt;= 14 &amp;&amp; i &lt;= 17)</code>",
       "This skips 16 as well, but 16 is in the required output."
      ],
      [
       "<code>if (i != 14 || i != 15 || i != 17)</code>",
       "Every number differs from at least two of the three, so this is always true and nothing is printed."
      ],
      [
       "<code>if (i == 14 || i == 15 || i == 17)</code>",
       "Correct. 14, 15 and 17 are the missing numbers, and || skips i when it equals any one of them."
      ]
     ],
     "a": 3,
     "src": "Sheet 17"
    },
    {
     "q": "How many times is Good morning printed?<pre>int i = 2;\ndo\n{\n  cout &lt;&lt; \" Good morning\\n\";\n  i++;\n} while (i &lt; 1);</pre>",
     "o": [
      [
       "Not at all",
       "That is the result of a while loop with this condition. do…while runs the body before it looks at the condition."
      ],
      [
       "Twice",
       "After the first pass i is 3, and 3 &lt; 1 is false, so there is no second pass."
      ],
      [
       "Once",
       "Correct. The body is executed first, then the condition 3 &lt; 1 is false and the loop ends."
      ],
      [
       "It is printed forever",
       "An infinite loop needs a condition that stays true; here it is false at the first check."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 5"
    },
    {
     "q": "With <code>num = num / 2;</code> written correctly, what does this loop print for num = 52?<pre>int num = 52, bin;\nwhile (num != 0) {\n  bin = num % 2;\n  cout &lt;&lt; bin;\n  num = num / 2;\n}</pre>",
     "o": [
      [
       "001011",
       "Correct. The remainders are 0, 0, 1, 0, 1, 1 in this order, from the last bit to the first. The binary number itself is 110100."
      ],
      [
       "110100",
       "This is the correct binary of 52, but the program prints the remainders in the reverse order."
      ],
      [
       "26136310",
       "These digits are the values of num after each division; the program prints bin, not num."
      ],
      [
       "00101",
       "One remainder is missing. When num is 1 the condition num != 0 is still true, so the last 1 is printed too."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "In a for statement, the initialization is executed again at the start of every iteration.",
     "o": [
      [
       "True",
       "Only the condition is checked at the start of each iteration. If the initialization ran again, the counter would never advance."
      ],
      [
       "False",
       "Correct. The initialization is executed only once, before the first check; after the increase the loop goes back to the condition."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which loop is also called a post tested or exit control loop?",
     "o": [
      [
       "for",
       "The for condition is checked before each iteration, so it is not tested at the exit."
      ],
      [
       "while",
       "while has its condition at the beginning, so it is called pre tested or entry control."
      ],
      [
       "A nested for",
       "Nesting only puts one loop in another; each for still tests its condition first."
      ],
      [
       "do…while",
       "Correct. Its condition is at the end of the loop, after the body has been executed."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is printed?<pre>int i = 1, s = 0;\nwhile (i &lt; 20) {\n  s += i;\n  i *= 3;\n}\ncout &lt;&lt; s &lt;&lt; \" \" &lt;&lt; i;</pre>",
     "o": [
      [
       "13 9",
       "The sum is right, but after adding 9, i is multiplied once more and becomes 27 before the test fails."
      ],
      [
       "13 27",
       "Correct. i takes 1, 3, 9 inside the body, so s = 1 + 3 + 9 = 13, and i = 27 makes the condition false."
      ],
      [
       "40 27",
       "40 includes 27, but 27 &lt; 20 is false, so the body is not executed for it."
      ],
      [
       "4 9",
       "This stops one pass too early. 9 &lt; 20 is true, so 9 is added too."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the output?<pre>for (int i = 1; i &lt;= 3; i++)\n  for (int j = 1; j &lt;= i; j++)\n    cout &lt;&lt; i * j &lt;&lt; \" \";</pre>",
     "o": [
      [
       "1 2 3 2 4 6 3 6 9",
       "This is the full 3 by 3 table, which needs j &lt;= 3. Here j stops at i."
      ],
      [
       "1 1 2 1 2 3",
       "These are the values of j alone. The cout prints the product i * j."
      ],
      [
       "1 2 4 3 6 9",
       "Correct. i = 1 gives 1; i = 2 gives 2 4; i = 3 gives 3 6 9."
      ],
      [
       "1 2 2 3 3 3",
       "These are the values of i, as in the lecture's number triangle. The cout prints i * j."
      ]
     ],
     "a": 2
    },
    {
     "q": "How many times is Hi printed?<pre>for (int i = 1; i &lt;= 4; i++);\n{\n  cout &lt;&lt; \"Hi \";\n}</pre>",
     "o": [
      [
       "4 times",
       "It would be 4 without the semicolon after the header. That semicolon is the whole body of the loop."
      ],
      [
       "5 times",
       "The header alone gives 4 passes, and the block is not part of the loop at all."
      ],
      [
       "0 times",
       "The block after the loop is an ordinary block, so it is still executed after the empty loop finishes."
      ],
      [
       "1 time",
       "Correct. The semicolon makes the loop body empty; the block in braces runs once after the loop ends."
      ]
     ],
     "a": 3
    },
    {
     "q": "Valid weights are between 10 and 300 inclusive. Which loop asks again as long as the weight is not valid?",
     "o": [
      [
       "<code>while (weight &lt; 10 || weight &gt; 300)</code>",
       "Correct. A weight is invalid when it is under 10 or over 300, and the reading is repeated while this is true."
      ],
      [
       "<code>while (weight &lt; 10 &amp;&amp; weight &gt; 300)</code>",
       "No number is under 10 and over 300 at the same time, so the loop never runs and bad values pass."
      ],
      [
       "<code>while (weight &gt;= 10 &amp;&amp; weight &lt;= 300)</code>",
       "This is the test of a valid weight. It would keep asking as long as the user enters right values."
      ],
      [
       "<code>while (weight &lt;= 10 || weight &gt;= 300)</code>",
       "The = signs refuse 10 and 300 themselves, but \"inclusive\" means both ends are valid."
      ]
     ],
     "a": 0,
     "src": "Sheet 12"
    },
    {
     "q": "In while and do…while statements, the loop-continuation test evaluates immediately after the continue statement executes.",
     "o": [
      [
       "True",
       "Correct. These loops have no increment field in a header, so control goes straight to the condition."
      ],
      [
       "False",
       "The extra step before the test, executing the increment, exists only in the for statement."
      ]
     ],
     "a": 0
    },
    {
     "q": "What happens when this code runs?<pre>int i = 1;\nwhile (i &lt;= 10) {\n  if (i == 5)\n    continue;\n  cout &lt;&lt; i &lt;&lt; \" \";\n  i++;\n}</pre>",
     "o": [
      [
       "It prints 1 2 3 4 6 7 8 9 10 and ends",
       "That needs the increment to be executed after continue, as in a for loop. Here i++ is in the body and is skipped."
      ],
      [
       "It prints 1 2 3 4 and then never ends",
       "Correct. At i = 5, continue skips i++ and returns to the test; i stays 5, so 5 &lt;= 10 is true forever."
      ],
      [
       "It prints 1 2 3 4 and ends normally",
       "That is what break would do. continue does not leave the loop, it goes back to the condition."
      ],
      [
       "It does not compile, because continue is only for for loops",
       "continue is allowed in while, for and do…while, so the compiler accepts this code."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the output?<pre>int n = 10;\ndo {\n  cout &lt;&lt; n &lt;&lt; \" \";\n  n -= 3;\n} while (n &gt; 3);</pre>",
     "o": [
      [
       "10 7",
       "After printing 7, n becomes 4, and 4 &gt; 3 is true, so there is one more pass."
      ],
      [
       "10 7 4 1",
       "After printing 4, n becomes 1 and 1 &gt; 3 is false, so 1 is never printed."
      ],
      [
       "10 7 4",
       "Correct. n is printed as 10, 7 and 4; then n = 1 makes the condition false."
      ],
      [
       "7 4 1",
       "This prints after subtracting. In the body the cout comes before n -= 3."
      ]
     ],
     "a": 2
    },
    {
     "q": "A program must print n rows of stars: n stars in the first row and one star in the last row, for any n. The outer loop is <code>for (int row = 1; row &lt;= n; row++)</code>. Which inner loop is right?",
     "o": [
      [
       "<code>for (int s = 1; s &lt;= row; s++)</code>",
       "This prints 1 star in the first row and n in the last, the triangle the other way up."
      ],
      [
       "<code>for (int s = 1; s &lt;= n - row; s++)</code>",
       "Row 1 gets only n - 1 stars and the last row gets none. The + 1 is missing."
      ],
      [
       "<code>for (int s = 5; s &gt;= row; s--)</code>",
       "This version from the slides starts from 5, so it gives the right shape only when n is 5."
      ],
      [
       "<code>for (int s = 1; s &lt;= n + 1 - row; s++)</code>",
       "Correct. Row 1 has n + 1 - 1 = n stars and row n has n + 1 - n = 1 star."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is printed?<pre>int sum = 0;\nfor (int i = 0; i &lt;= 20; i += 2)\n  sum = sum + i;\ncout &lt;&lt; sum;</pre>",
     "o": [
      [
       "100",
       "100 is the sum of the odd numbers 1 to 19, which needs the loop to start at 1."
      ],
      [
       "110",
       "Correct. 0 + 2 + 4 + … + 20 = 2 × (1 + 2 + … + 10) = 2 × 55 = 110."
      ],
      [
       "210",
       "210 is the sum of all the numbers from 0 to 20, which needs i++ and not i += 2."
      ],
      [
       "90",
       "90 leaves out the last value. The condition is &lt;=, so 20 itself is added."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the factorial program (<code>c = 1, res = 1; while (c &lt;= num) { res = res * c; c++; }</code>) the user enters 5. What are res and c just after the <b>third</b> pass?",
     "o": [
      [
       "res = 6, c = 4",
       "Correct. The passes give res = 1, 2, 6 and c = 2, 3, 4."
      ],
      [
       "res = 6, c = 3",
       "c was 3 during the multiplication, but c++ is executed at the end of the same pass."
      ],
      [
       "res = 24, c = 5",
       "These are the values after the fourth pass, when res is multiplied by 4."
      ],
      [
       "res = 120, c = 6",
       "These are the final values when the loop ends, after five passes."
      ]
     ],
     "a": 0
    },
    {
     "q": "How many numbers does this loop read?<pre>int counter = 0;\ndo {\n  cin &gt;&gt; number;\n  counter = counter + 1;\n} while (counter &lt;= 20);</pre>",
     "o": [
      [
       "19",
       "The loop stops only when counter is 21, so it cannot stop before 20 numbers were read."
      ],
      [
       "20",
       "This would need counter &lt; 20. With &lt;= the loop still goes on when counter is 20."
      ],
      [
       "22",
       "After 21 readings counter is 21 and 21 &lt;= 20 is false, so there is no reading number 22."
      ],
      [
       "21",
       "Correct. When counter is 20 the condition is still true, so one more number is read: an off-by-one error if 20 were wanted."
      ]
     ],
     "a": 3
    },
    {
     "q": "continue terminates the whole program.",
     "o": [
      [
       "True",
       "continue does not even end the loop. Leaving the loop is the job of break, and ending main is the job of return."
      ],
      [
       "False",
       "Correct. continue only skips the remaining statements in the loop body and goes to the next iteration (L5, break and continue Statements)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Nested loops are allowed in C++.",
     "o": [
      [
       "True",
       "Correct. A loop can be written inside another loop, as in the time tables and star shapes examples (L5, for Repetition Statement)."
      ],
      [
       "False",
       "The star shapes and the reading of every 2D array in the lectures use a for inside a for, so nesting is allowed."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "for(int i=0; i&lt;5; i++) loop executes 6 times.",
     "o": [
      [
       "True",
       "Six times would need i&lt;=5 or i&lt;6. Here the value 5 makes the condition false, so it is not executed."
      ],
      [
       "False",
       "Correct. i takes 0, 1, 2, 3, 4, so the body runs 5 times and the loop stops when i = 5 (L5, for Repetition Statement)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which loop is best when number of iterations is known?",
     "o": [
      [
       "while",
       "while suits the case when we do not know the number of times in advance (Lab 5, While Loop)."
      ],
      [
       "do-while",
       "do-while is chosen when the body must run at least once, not because the count is known."
      ],
      [
       "for",
       "Correct. \"When you know exactly how many times you want to loop through a block of code, use the for loop instead of a while loop\" (L5, Repetition Statements)."
      ],
      [
       "infinite loop",
       "An infinite loop never stops by itself, so it cannot run a known number of times."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which of the following loops is best when we know the number of iterations?",
     "o": [
      [
       "while loop",
       "while is used when we do not know the precise number of times (Lab 5, While Loop)."
      ],
      [
       "Do while",
       "Do while is for a body that must be executed at least once; the count is not its advantage."
      ],
      [
       "For loop",
       "Correct. \"When you know exactly how many times you want to loop through a block of code, use the for loop instead of a while loop\" (L5, Repetition Statements)."
      ],
      [
       "All the above",
       "All of them can work, but the question asks for the best and the lecture names only for."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "While is a loop that will iterate at least once.",
     "o": [
      [
       "True",
       "The sentence describes do…while. If the while condition is false at the start, the body is skipped completely."
      ],
      [
       "False",
       "Correct. while checks the condition first (pre tested), so its body may run zero times. The loop that runs at least once is do…while (L5, while and do…while Repetition Statement)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "What is correct syntax of for loop??",
     "o": [
      [
       "for (initialization; condition; increment/decrement)",
       "Correct. The header order is initialization; condition; increase/decrease, separated by two semicolons (L5, for Repetition Statement)."
      ],
      [
       "for(increment/decrement; initialization; condition)",
       "The order is wrong: the initialization must come first and the increment last."
      ],
      [
       "for(initialization, condition, increment/decrement",
       "Commas are used instead of semicolons, and the closing parenthesis is missing."
      ],
      [
       "None of the above",
       "The first choice is exactly the lecture syntax, so there is a right answer."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Do...While is a loop that will iterate at least once.",
     "o": [
      [
       "True",
       "Correct. The condition is checked after the body, so the statement block is executed at least once even if the condition is false (L5, do…while Repetition Statement)."
      ],
      [
       "False",
       "The condition stands at the end (post tested), so the first pass always happens before any check."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "The body of a while loop always executes at least once.",
     "o": [
      [
       "True",
       "The loop that always executes at least once is do…while, because its condition is at the end."
      ],
      [
       "False",
       "Correct. while checks the condition first; if it is false at the beginning the body does not execute at all (L5, Repetition Statements)."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    },
    {
     "q": "Loops are used when we need our program to make a choice between two or more items.",
     "o": [
      [
       "True",
       "The sentence describes selection. Repetition means executing the same block again while a condition is true."
      ],
      [
       "False",
       "Correct. Making a choice is the job of selection statements (if, if…else, switch). Loops repeat statements (L4, Selection Statements; L5, Repetition Statements)."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 6,
   "title": "One-Dimensional Arrays",
   "notes": [
    {
     "h": "What an array is",
     "pts": [
      "<b>Data structures</b> are collections of related data items. C++ provides a data structure, the <b>array</b>, which stores a <b>fixed-size sequential collection of elements of the same type</b>.",
      "An array is used to store a collection of data, but it is often more useful to think of it as <b>a collection of variables of the same type</b>.",
      "Why we need it: instead of declaring 100 separate variables <code>number0</code>, <code>number1</code>, ..., <code>number99</code>, you declare one array <code>numbers</code> and use <code>numbers[0]</code>, <code>numbers[1]</code>, ..., <code>numbers[99]</code>. Lab example: a class has 27 students, so one array stores the 27 grades instead of 27 variables.",
      "All arrays consist of <b>adjacent memory locations</b> that can be individually referenced by adding an <b>index</b> to a unique identifier. The <b>lowest address</b> corresponds to the <b>first element</b> and the <b>highest address</b> to the <b>last element</b>.",
      "<b>Advantages</b> (Lab 6): (1) code optimization (less code); (2) random access; (3) easy to traverse data; (4) easy to manipulate data; (5) easy to sort data.",
      "<b>Disadvantage</b> (Lab 6): <b>fixed size</b>. The number of elements cannot change after the declaration.",
      "There are <b>2 types</b> of arrays in C++: <b>single dimensional</b> (this lecture) and <b>multidimensional</b> (Lecture 7)."
     ]
    },
    {
     "h": "Index (subscript): naming one element",
     "table": [
      [
       "Element",
       "Value",
       "Element",
       "Value"
      ],
      [
       "c[0]",
       "-45",
       "c[6]",
       "0"
      ],
      [
       "c[1]",
       "6",
       "c[7]",
       "62"
      ],
      [
       "c[2]",
       "0",
       "c[8]",
       "-3"
      ],
      [
       "c[3]",
       "72",
       "c[9]",
       "1"
      ],
      [
       "c[4]",
       "1543",
       "c[10]",
       "6453"
      ],
      [
       "c[5]",
       "-89",
       "c[11]",
       "78"
      ]
     ],
     "pts": [
      "The table is the lecture figure: an integer array called <code>c</code> with <b>12 elements</b>, <code>c[0]</code> to <code>c[11]</code>. You refer to any element by giving the <b>array name followed by the position number in square brackets [ ]</b>.",
      "The position number is more formally called a <b>subscript</b> or <b>index</b>. It specifies the <b>number of elements from the beginning</b> of the array.",
      "The <b>first element has subscript 0</b> (base index) and is sometimes called the <b>zeroth element</b>. The elements are <code>c[0]</code> (pronounced \"c sub zero\"), <code>c[1]</code>, <code>c[2]</code> and so on.",
      "The <b>highest subscript is 1 less than the number of elements</b>: 12 elements, so the highest is 11. In general, if the size is n, the last element is stored at index <b>n-1</b>. Lab example: in <code>int x[6] = {19, 10, 8, 17, 9, 15};</code> the first element x[0] is 19 and the last element x[5] is 15.",
      "Array names follow the same conventions (rules) as other variable names.",
      "Do not mix the <b>index</b> (where) with the <b>value</b> (what is stored there): the index of <code>c[4]</code> is 4 and its value is 1543.",
      "Print the sum of the first three elements:<pre>cout &lt;&lt; c[0] + c[1] + c[2] &lt;&lt; endl;</pre>It prints -45 + 6 + 0 = <b>-39</b>.",
      "Divide the value of <code>c[6]</code> by 2 and assign the result to <code>x</code>: <code>x = c[6] / 2;</code> Here <code>c[6]</code> is 0, so x becomes 0. An element is used exactly like an ordinary variable."
     ],
     "fig": [
      "cp-arrbox"
     ],
     "figAt": {
      "cp-arrbox": 5
     },
     "figH": {
      "cp-arrbox": "Tap a box: its index, its value and its order"
     }
    },
    {
     "h": "Subscript expressions, and \"fourth element\" versus \"array element 4\"",
     "table": [
      [
       "Element",
       "Index",
       "Value",
       "In order"
      ],
      [
       "arr[0]",
       "0",
       "78",
       "first"
      ],
      [
       "arr[1]",
       "1",
       "91",
       "second"
      ],
      [
       "arr[2]",
       "2",
       "202",
       "third"
      ],
      [
       "arr[3]",
       "3",
       "7",
       "fourth"
      ],
      [
       "arr[4]",
       "4",
       "19",
       "fifth"
      ]
     ],
     "pts": [
      "A subscript must be an <b>integer or an integer expression</b> (using any integral type).",
      "If a program uses an expression as a subscript, the program <b>evaluates the expression first</b> to determine the subscript.",
      "Lecture example: a is 5 and b is 6. The statement <code>C[a+b] = 2;</code> places the value 2 in array element <code>C[11]</code>, because 5 + 6 = 11.",
      "The subscript can be another element: in <code>list[list[2]]</code> find <code>list[2]</code> first, then use its value as the index. Always work <b>from the inside to the outside</b>.",
      "C++ does <b>not check</b> that the index is inside the array ‡. With 10 elements, <code>a[10]</code> compiles but reads or writes memory outside the array, so the result is unpredictable.",
      "The table is the lecture figure of an array <code>arr</code> of size 5. The two phrases look the same but point to different places, and an exam question on them comes almost every year.",
      "The \"<b>fourth element of the array</b>\" has a <b>subscript of 3</b>: <code>arr[3] = 7</code>. You count first, second, third, fourth = 0, 1, 2, 3.",
      "The \"<b>array element 4</b>\" has a <b>subscript of 4</b> and is actually the <b>fifth element</b> of the array: <code>arr[4] = 19</code>.",
      "Rule: \"the <b>n-th</b> element\" has subscript <b>n - 1</b>; \"array element <b>n</b>\" has subscript <b>n</b> and is element number n + 1 in order.",
      "More examples: \"the seventh element\" is <code>[6]</code>; \"array element 7\" is <code>[7]</code>, which is the eighth element."
     ],
     "fig": [
      "cp-arrnth"
     ],
     "figAt": {
      "cp-arrnth": 7
     },
     "figH": {
      "cp-arrnth": "\"The fourth element\" and \"array element 4\" are two different boxes"
     }
    },
    {
     "h": "Declaring arrays",
     "pts": [
      "To declare an array you specify the <b>type</b> of the elements, the <b>name</b> of the array and the <b>number</b> of elements:<pre>type arrayName[arraySize];</pre>",
      "Examples: <code>double balance[10];</code> declares a 10-element array called balance of type double. From the lab: <code>double grade[27];</code> and <code>int x[6];</code>",
      "This is called a <b>single-dimension array</b>. The arraySize must be an <b>integer constant greater than zero</b>, and type can be <b>any valid C++ data type</b>.",
      "Several arrays of the same type can be declared together: <code>int b[100], x[27];</code>",
      "A <b>constant variable</b> is the clean way to give the size. Change one line and the whole program follows:<pre>const int arraySize = 10;\nint s[arraySize];</pre>",
      "The compiler <b>reserves the appropriate amount of memory</b> at the declaration: size × bytes of one element. <code>int c[10]</code> takes 10 × 4 = 40 bytes; <code>double balance[10]</code> takes 10 × 8 = 80 bytes.",
      "So memory depends on the <b>type and the declared size</b>, <b>not</b> on how many elements have data stored in them. An <code>int c[10]</code> with only 2 filled elements still takes 40 bytes."
     ]
    },
    {
     "h": "Initializing arrays",
     "table": [
      [
       "Statement",
       "Result"
      ],
      [
       "int a[4] = {3, 5, 7, 9};",
       "3, 5, 7, 9"
      ],
      [
       "int a[4] = {3, 5};",
       "3, 5, 0, 0"
      ],
      [
       "int a[4] = {0};",
       "0, 0, 0, 0"
      ],
      [
       "int a[4] = {};",
       "0, 0, 0, 0"
      ],
      [
       "int a[] = {3, 5, 7};",
       "3 elements: 3, 5, 7"
      ],
      [
       "int a[2] = {3, 5, 7};",
       "compilation error"
      ],
      [
       "int a[];",
       "error: no size and no list ‡"
      ]
     ],
     "pts": [
      "<b>One by one</b> (after the declaration):<pre>double balance[5];\nbalance[0] = 1000.0;\nbalance[1] = 2.0;\nbalance[2] = 3.4;\nbalance[3] = 7.0;\nbalance[4] = 50.0;</pre>The slide writes <code>double balance[0]=1000.0;</code> with the type repeated on every line. That does not compile: with the type in front it is a new declaration, not an assignment ‡.",
      "<b>In a single statement</b>, with an initializer list between braces { }:<pre>double balance[5] =\n  {1000.0, 2.0, 3.4, 7.0, 50.0};</pre>(On the slide the fourth value is 17.0 in the statement and 7.0 in the figure; it is a typing slip ‡.) From the lab: <code>int x[6] = {19, 10, 8, 17, 9, 15};</code>",
      "<b>All zeros</b>: <code>double balance[5] = {0};</code> or <code>int n[10] = {};</code>",
      "<b>Fewer initializers than elements</b>: the remaining (rightmost) elements are initialized to <b>zero</b>. <code>int n[5] = {4, 9};</code> gives 4, 9, 0, 0, 0. So <code>int n[5] = {1};</code> gives 1, 0, 0, 0, 0 and <b>not</b> five ones.",
      "<b>More initializers than elements</b>: a <b>compilation (syntax) error</b>. <code>int n[5] = {32, 27, 64, 18, 95, 14};</code> is wrong because there are six initializers and only five elements. The number of initializers must be <b>less than or equal to</b> the array size.",
      "<b>Omitted size</b>: the compiler sizes the array to the number of elements in the list. <code>double balance[] = {1000.0, 2.0, 3.4, 17.0, 50.0};</code> creates a 5-element array. n initializers create n elements.",
      "<b>No initialization at all</b>: inside a function, <code>int a[5];</code> leaves the elements with <b>garbage values</b> ‡, exactly like an ordinary local variable. Fill the array before you read from it."
     ],
     "fig": [
      "cp-arrinit"
     ],
     "figAt": {
      "cp-arrinit": 5
     },
     "figH": {
      "cp-arrinit": "Eight declarations: what is in memory after each one?"
     }
    },
    {
     "h": "Accessing elements; reading and printing with a loop",
     "pts": [
      "An element is accessed by <b>indexing the array name</b>: place the index of the element within square brackets after the name of the array.",
      "<code>double salary = balance[9];</code> takes the <b>10th element</b> and assigns its value to the variable salary. In the other direction, <code>balance[4] = 50.0;</code> assigns 50.0 to the <b>5th</b> element.",
      "The three concepts used in every array program: <b>(1) declaration, (2) assignment, (3) accessing arrays</b>.",
      "Arrays go with the <b>for</b> loop, because the number of elements is known. The standard header is <code>for (int i = 0; i &lt; size; i++)</code>: start at <b>0</b> and use <b>&lt;</b>, not &lt;=.",
      "Lab: traverse (visit every element of) an array.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\n  int arr[5] = {10, 0, 20, 0, 30};\n  // traversing array\n  for (int i = 0; i &lt; 5; i++)\n  {\n    cout &lt;&lt; arr[i] &lt;&lt; \"\\n\";\n  }\n}</pre>Output: 10, 0, 20, 0, 30, each on its own line.",
      "Lab Example 1: take 5 integer inputs from the user and store them in an array.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int numbers[5];\n  cout &lt;&lt; \"Enter 5 numbers: \" &lt;&lt; endl;\n  // store input from user to array\n  for (int i = 0; i &lt; 5; ++i) {\n    cin &gt;&gt; numbers[i];\n  }\n  cout &lt;&lt; \"The numbers are: \";\n  // print array elements\n  for (int n = 0; n &lt; 5; ++n) {\n    cout &lt;&lt; numbers[n] &lt;&lt; \" \";\n  }\n  return 0;\n}</pre>With the inputs 11 12 13 14 15 it prints <b>The numbers are: 11 12 13 14 15</b>.",
      "You cannot read or print a whole number array in one step. <code>cin &gt;&gt; numbers;</code> is an error, and <code>cout &lt;&lt; numbers;</code> prints an address, not the elements (see the section on addresses)."
     ],
     "fig": [
      "cp-arrloop"
     ],
     "figAt": {
      "cp-arrloop": 4
     },
     "figH": {
      "cp-arrloop": "Three loop headers: only one visits every element once"
     }
    },
    {
     "h": "Lecture programs: printing an array as a table",
     "pts": [
      "<code>setw(n)</code> comes from <code>#include &lt;iomanip&gt;</code>. It prints the <b>next item only</b> in a field of n columns, pushed to the right. <code>setw(13)</code> before \"Value\" leaves 8 spaces and then the 5 letters.",
      "<b>Program 1</b>: initialize in the declaration, then print index and value.<pre>#include &lt;iostream&gt;\n#include &lt;iomanip&gt;\nusing namespace std;\nint main() {\n  int n[10] = {32, 27, 64, 18, 95,\n               14, 90, 70, 60, 37};\n  cout &lt;&lt; \"Element\" &lt;&lt; setw(13)\n       &lt;&lt; \"Value\" &lt;&lt; endl;\n  for (int i = 0; i &lt; 10; ++i)\n    cout &lt;&lt; setw(7) &lt;&lt; i &lt;&lt; setw(13)\n         &lt;&lt; n[i] &lt;&lt; endl;\n}</pre>",
      "Its output:<pre>Element        Value\n      0           32\n      1           27\n      2           64\n      3           18\n      4           95\n      5           14\n      6           90\n      7           70\n      8           60\n      9           37</pre>",
      "<b>Program 2</b>: fill the array with a loop, <code>n[i] = i + 100</code>.<pre>#include &lt;iostream&gt;\n#include &lt;iomanip&gt;\nusing namespace std;\nint main() {\n  int n[10]; // an array of 10 integers\n  for (int i = 0; i &lt; 10; i++) {\n    n[i] = i + 100;\n  }\n  cout &lt;&lt; \"Element\" &lt;&lt; setw(13)\n       &lt;&lt; \"Value\" &lt;&lt; endl;\n  for (int j = 0; j &lt; 10; j++) {\n    cout &lt;&lt; setw(7) &lt;&lt; j &lt;&lt; setw(13)\n         &lt;&lt; n[j] &lt;&lt; endl;\n  }\n  return 0;\n}</pre>The values printed are 100, 101, 102, ..., 109 beside the elements 0 to 9. (The slide's comment says \"initialize elements to 0\", but the code sets each one to i + 100 ‡.)",
      "<b>Program 3</b>: set array s to the even integers from 2 to 20, with a constant size.<pre>#include &lt;iostream&gt;\n#include &lt;iomanip&gt;\nusing namespace std;\nint main() {\n  const int arraySize = 10;\n  int s[arraySize]; // 10 elements\n  for (int i = 0; i &lt; arraySize; ++i)\n    s[i] = 2 + 2 * i;\n  cout &lt;&lt; \"Element\" &lt;&lt; setw(13)\n       &lt;&lt; \"Value\" &lt;&lt; endl;\n  for (int j = 0; j &lt; arraySize; ++j)\n    cout &lt;&lt; setw(7) &lt;&lt; j &lt;&lt; setw(13)\n         &lt;&lt; s[j] &lt;&lt; endl;\n}</pre>The values are 2, 4, 6, 8, 10, 12, 14, 16, 18, 20.",
      "To print with a fixed number of decimals ‡ (asked in the 2020/21 final): <code>cout &lt;&lt; fixed &lt;&lt; setprecision(2);</code> also needs <code>&lt;iomanip&gt;</code>. After it 1.667 prints as 1.67 and 3.333 as 3.33. Unlike setw, it stays active for all the numbers after it."
     ],
     "fig": [
      "cp-arrfill"
     ],
     "figAt": {
      "cp-arrfill": 4
     },
     "figH": {
      "cp-arrfill": "Three loops that fill an array (the third is Exercise 1)"
     }
    },
    {
     "h": "Trace exercises on indexes",
     "table": [
      [
       "h",
       "2*h+1",
       "h+2",
       "Effect"
      ],
      [
       "0",
       "1",
       "2",
       "list[1] = 2"
      ],
      [
       "1",
       "3",
       "3",
       "list[3] = 3"
      ],
      [
       "2",
       "5",
       "4",
       "list[5] = 4"
      ],
      [
       "3",
       "7",
       "5",
       "list[7] = 5"
      ],
      [
       "4",
       "9",
       "6",
       "list[9] = 6"
      ]
     ],
     "pts": [
      "<b>Exercise 1.</b> What is the output?<pre>int list[10] = {0};\nint h;\nfor (h = 0; h &lt; 5; h++)\n  list[2 * h + 1] = h + 2;\nfor (h = 0; h &lt; 10; h++)\n  cout &lt;&lt; list[h];</pre>The table traces the first loop: h = 0 to 4 fills the <b>odd</b> places 1, 3, 5, 7, 9 with 2, 3, 4, 5, 6. The even places keep 0. Output: <b>0203040506</b>.",
      "<b>Exercise 2.</b> Index inside index:<pre>int list[10] =\n  {2, 1, 2, 1, 1, 2, 3, 2, 1, 2};\ncout &lt;&lt; list[2];\ncout &lt;&lt; list[list[2]];\ncout &lt;&lt; list[list[2] + list[3]];\ncout &lt;&lt; list[list[list[2]]];</pre>(1) list[2] = <b>2</b>. (2) list[list[2]] = list[2] = <b>2</b>. (3) list[2 + 1] = list[3] = <b>1</b>. (4) list[list[list[2]]] = list[list[2]] = list[2] = <b>2</b>. The screen shows <b>2212</b> (the slide writes it with spaces).",
      "<b>Exercise 3.</b> Reversed copy:<pre>int list[10] =\n  {2, 1, 2, 4, 1, 2, 0, 2, 1, 2};\nint line[10];\nfor (int h = 0; h &lt; 10; h++)\n  line[h] = list[9 - h];</pre><code>line[0]</code> takes <code>list[9]</code>, <code>line[1]</code> takes <code>list[8]</code>, ..., <code>line[9]</code> takes <code>list[0]</code>. In general the opposite index is <b>size - 1 - h</b>.",
      "The slide shows the result as two lines: list = <b>2124120212</b> and line = <b>2120214212</b>. To get exactly these two lines, print each array in its own loop with an endl between them.",
      "‡ Two slips on that slide: the line inside the first loop misses its semicolon, and its printing loop is <code>cout &lt;&lt; list[k] &lt;&lt; endl &lt;&lt; line[k];</code>, which really prints 11 short lines: 2, 21, 12, 24, 01, 22, 10, 42, 21, 12, 2.",
      "The slides of these exercises use <code>void main()</code>. Standard C++ needs <code>int main()</code> ‡."
     ],
     "fig": [
      "cp-arrnest",
      "cp-arrmirror"
     ],
     "figAt": {
      "cp-arrnest": 1,
      "cp-arrmirror": 2
     },
     "figH": {
      "cp-arrnest": "Index inside index: open it from the inside out",
      "cp-arrmirror": "The reversed copy, element by element"
     }
    },
    {
     "h": "Addresses, the array name, and sizeof",
     "table": [
      [
       "Element",
       "Value",
       "Address"
      ],
      [
       "a[0]",
       "1",
       "0x9ffde0"
      ],
      [
       "a[1]",
       "44",
       "0x9ffde4"
      ],
      [
       "a[2]",
       "63",
       "0x9ffde8"
      ],
      [
       "a[3]",
       "-66",
       "0x9ffdec"
      ],
      [
       "a[4]",
       "8",
       "0x9ffdf0"
      ],
      [
       "a[5]",
       "79",
       "0x9ffdf4"
      ],
      [
       "a (the name)",
       "",
       "0x9ffde0"
      ]
     ],
     "pts": [
      "The <b>address operator is &amp;</b>. <code>&amp;a[j]</code> is the address in memory of element a[j], while <code>a[j]</code> is its value.",
      "The lecture program reads the size and the elements, then prints every value with its address (shortened):<pre>#include &lt;iostream&gt;\n#include &lt;iomanip&gt;\nusing namespace std;\nint main() {\n  int arraySize;\n  cout &lt;&lt; \"Enter size of the array \"\n       &lt;&lt; endl;\n  cin &gt;&gt; arraySize;\n  int a[arraySize];\n  cout &lt;&lt; \"Enter \" &lt;&lt; arraySize\n       &lt;&lt; \" integers\" &lt;&lt; endl;\n  for (int i = 0; i &lt; arraySize; i++)\n    cin &gt;&gt; a[i];\n  for (int j = 0; j &lt; arraySize; j++)\n    cout &lt;&lt; \"a[\" &lt;&lt; j &lt;&lt; \"] =\"\n         &lt;&lt; setw(4) &lt;&lt; a[j]\n         &lt;&lt; \"  address \" &lt;&lt; &amp;a[j]\n         &lt;&lt; endl;\n  cout &lt;&lt; a &lt;&lt; endl;\n  return 0;\n}</pre>",
      "The table is the slide's output for 1, 44, 63, -66, 8, 79. The addresses grow by <b>4</b> each time, because an int takes 4 bytes: the elements really are adjacent. (Addresses are in hexadecimal and change from run to run ‡.)",
      "<b>The name of the array is the address of the first element</b>: <code>cout &lt;&lt; a;</code> prints 0x9ffde0, the same as <code>&amp;a[0]</code>. The slide says: \"Name of the array is a pointer to the address of the first element\".",
      "So <code>a[0]</code> is a <b>value</b>, <code>&amp;a[0]</code> and <code>a</code> are the <b>address</b> of the first element.",
      "<b>sizeof</b> gives a size in bytes:<pre>#include &lt;iostream&gt;\n#include &lt;iomanip&gt;\nusing namespace std;\nint main() {\n  const int arraySize1 = 10;\n  int c[arraySize1] = {12, 24, 94, 300,\n             83, 18, 85, -1, 50, 87};\n  for (int i = 0;\n       i &lt; (sizeof c) / (sizeof c[0]);\n       ++i)\n    cout &lt;&lt; \"c[\" &lt;&lt; setw(3) &lt;&lt; i\n         &lt;&lt; setw(3) &lt;&lt; \"]\" &lt;&lt; \"=\"\n         &lt;&lt; c[i] &lt;&lt; endl;\n  cout &lt;&lt; \"size of array c in bytes = \"\n       &lt;&lt; sizeof c &lt;&lt; endl;\n  cout &lt;&lt; \"size of int in bytes= \"\n       &lt;&lt; sizeof c[0] &lt;&lt; endl;\n  cout &lt;&lt; \"number of elements= \"\n       &lt;&lt; (sizeof c) / sizeof c[0]\n       &lt;&lt; endl;\n  return 0;\n}</pre>",
      "It prints the 10 values, then: size of array c in bytes = <b>40</b>, size of int in bytes = <b>4</b>, number of elements = <b>10</b>.",
      "<b>Number of elements = sizeof(array) / sizeof(array[0])</b> = 40 / 4 = 10.",
      "‡ Corrections to these slides: the sizeof program has <code>&lt;&lt; &lt;&lt;</code> twice in a row and misses a <code>&lt;&lt;</code> before the last expression, and it needs an endl to print one element per line as its output shows. The first program takes the size from the user (<code>int a[arraySize];</code> with a non-constant): g++ accepts it, but the rule of the lecture and standard C++ want a <b>constant</b> size."
     ],
     "fig": [
      "cp-arraddr"
     ],
     "figAt": {
      "cp-arraddr": 4
     },
     "figH": {
      "cp-arraddr": "Value, address or size? Tap an expression"
     }
    },
    {
     "h": "More initializer programs: expressions, zeros, omitted size",
     "table": [
      [
       "Element",
       "Expression",
       "Value",
       "n after it"
      ],
      [
       "c[0]",
       "2*3",
       "6",
       "6.5"
      ],
      [
       "c[1]",
       "1+4",
       "5",
       "6.5"
      ],
      [
       "c[2]",
       "5%4",
       "1",
       "6.5"
      ],
      [
       "c[3]",
       "3*n",
       "19.5",
       "6.5"
      ],
      [
       "c[4]",
       "n++",
       "6.5",
       "7.5"
      ],
      [
       "c[5]",
       "n--",
       "7.5",
       "6.5"
      ],
      [
       "c[6]",
       "n+=2",
       "8.5",
       "8.5"
      ],
      [
       "c[7] to c[9]",
       "none",
       "0",
       "8.5"
      ]
     ],
     "pts": [
      "<b>Expressions in the list.</b> A float array of 10 with 7 initializers:<pre>#include &lt;iostream&gt;\n#include &lt;iomanip&gt;\nusing namespace std;\nint main() {\n  float n = 6.5;\n  const int arraySize1 = 10;\n  float c[arraySize1] = {2*3, 1+4, 5%4,\n                 3*n, n++, n--, n+=2};\n  for (int i = 0;\n       i &lt; (sizeof c) / (sizeof c[0]);\n       ++i)\n    cout &lt;&lt; \"c[\" &lt;&lt; setw(3) &lt;&lt; i &lt;&lt; \"]\"\n         &lt;&lt; \"=\" &lt;&lt; c[i] &lt;&lt; endl;\n  return 0;\n}</pre>",
      "The values are computed from left to right, and n changes on the way (see the table). Elements 7, 8, 9 have no initializer, so they are 0. Output: <b>6, 5, 1, 19.5, 6.5, 7.5, 8.5, 0, 0, 0</b>.",
      "Remember Lecture 3: <code>n++</code> and <code>n--</code> give the <b>old</b> value first, then change n. <code>n += 2</code> gives the <b>new</b> value.",
      "<b>Zeros.</b> <code>int c[10] = {};</code> followed by the same printing loop shows ten zeros, c[0] to c[9].",
      "<b>Omitted size.</b> The lecture declares <code>int c[] = {12, 24, 94, 300, ..., 7, 8, 9};</code> with a long list and lets sizeof find the count. The list has <b>43</b> values, so the output runs from <b>c[0] = 12 to c[42] = 9</b> (43 × 4 = 172 bytes).",
      "‡ In two of these slides the size is an ordinary <code>int arraySize1 = 10;</code>. Write <code>const int</code>: the size must be constant."
     ],
     "fig": [
      "cp-arrexpr"
     ],
     "figAt": {
      "cp-arrexpr": 1
     },
     "figH": {
      "cp-arrexpr": "Watch n change while the list is computed"
     }
    },
    {
     "h": "Sum, average, maximum and its index (Lab 6)",
     "pts": [
      "<b>Example 2: sum and average</b> of 7, 5, 6, 12, 35, 27.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\n  cout &lt;&lt; \"Please Enter six numbers\"\n       &lt;&lt; endl;\n  double numbers[6];\n  for (int i = 0; i &lt; 6; i++) {\n    cin &gt;&gt; numbers[i];\n  }\n  double sum = 0;\n  double count = 0;\n  double average;\n  cout &lt;&lt; \"The numbers are: \";\n  for (int i = 0; i &lt; 6; i++) {\n    cout &lt;&lt; numbers[i] &lt;&lt; \" \";\n    sum += numbers[i];\n    ++count;\n  }\n  cout &lt;&lt; \"\\nTheir Sum = \" &lt;&lt; sum\n       &lt;&lt; endl;\n  average = sum / count;\n  cout &lt;&lt; \"Their Average = \" &lt;&lt; average\n       &lt;&lt; endl;\n  return 0;\n}</pre>",
      "Trace of sum: 7, 12, 18, 30, 65, <b>92</b>. Average = 92 / 6 = <b>15.3333</b>. The variables are double, so the fraction is kept; with int / int it would be 15.",
      "<b>Example 3: the maximum and its index</b> in 5, 7, 9, 12, 20 (corrected).<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main()\n{\n  int mylist[5] = {5, 7, 9, 12, 20};\n  int max = mylist[0];\n  int indexOfMax = 0;\n  for (int i = 1; i &lt; 5; i++)\n  {\n    if (mylist[i] &gt; max) {\n      max = mylist[i];\n      indexOfMax = i;\n    }\n  }\n  cout &lt;&lt; \" Maximum: \" &lt;&lt; max &lt;&lt; endl;\n  cout &lt;&lt; \" Index: \" &lt;&lt; indexOfMax\n       &lt;&lt; endl;\n  return 0;\n}</pre>Output: Maximum: 20, Index: 4.",
      "‡ The lab slide has <b>no braces after the if</b>. Then only <code>max = mylist[i];</code> belongs to the if, and <code>indexOfMax = i;</code> runs every time, so the index is always 4. It looks right only because 20 is the last element: with {5, 20, 9, 12, 7} the slide's code prints Maximum 20 but Index 4 instead of 1.",
      "Start <code>max</code> from the <b>first element</b>, not from 0. If all the numbers are negative (temperatures), starting from 0 gives the wrong answer 0. For the <b>minimum</b>, change &gt; to &lt;.",
      "<b>Names with the highest mark</b> (exam pattern): two <b>parallel arrays</b>, where the same index belongs to the same person. Find the highest first, then print <b>every</b> name that has it.<pre>#include &lt;iostream&gt;\n#include &lt;string&gt;\nusing namespace std;\nint main() {\n  string names[4] = {\"Mona\", \"Omar\",\n                     \"Sara\", \"Ziad\"};\n  float marks[4] = {31, 46, 28, 46};\n  float highest = marks[0];\n  for (int i = 1; i &lt; 4; i++)\n    if (marks[i] &gt; highest)\n      highest = marks[i];\n  for (int i = 0; i &lt; 4; i++)\n    if (marks[i] == highest)\n      cout &lt;&lt; names[i] &lt;&lt; endl;\n  return 0;\n}</pre>Output: Omar and Ziad (both 46)."
     ],
     "fig": [
      "cp-arrmax"
     ],
     "figAt": {
      "cp-arrmax": 3
     },
     "figH": {
      "cp-arrmax": "Sum, maximum, and what the missing braces do"
     }
    },
    {
     "h": "Program patterns from the sheet and the lab assignment",
     "table": [
      [
       "Task",
       "Before the loop",
       "Inside the loop"
      ],
      [
       "Sum",
       "sum = 0",
       "sum += a[i];"
      ],
      [
       "Count",
       "count = 0",
       "if (condition) count++;"
      ],
      [
       "Maximum",
       "max = a[0]",
       "if (a[i] &gt; max) max = a[i];"
      ],
      [
       "Minimum",
       "min = a[0]",
       "if (a[i] &lt; min) min = a[i];"
      ],
      [
       "Reverse print",
       "",
       "i from size-1 down to 0"
      ],
      [
       "Copy",
       "",
       "b[i] = a[i];"
      ]
     ],
     "pts": [
      "Almost every array program is: <b>store in one loop, then use the stored values in another loop</b>. Only the middle line changes, as the table shows. Counters and sums start from 0 <b>before</b> the loop, and results are printed <b>after</b> it.",
      "<b>Count</b> (Sheet 7, ages older than 18): \"older than 18\" is <code>&gt; 18</code>, so 18 itself is not counted. \"18 or older\" would be <code>&gt;= 18</code>.",
      "<b>Pass and fail</b> (Sheet 13, out of 25, pass at 13 or higher): one if…else with two counters; the condition is <code>marks[i] &gt;= 13</code>.",
      "<b>Reverse order</b> (Sheet 15): read forward, print backward from the last index 4 down to 0.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int a[5];\n  cout &lt;&lt; \"Enter 5 numbers: \";\n  for (int i = 0; i &lt; 5; i++)\n    cin &gt;&gt; a[i];\n  cout &lt;&lt; \"In reverse order: \";\n  for (int i = 4; i &gt;= 0; i--)\n    cout &lt;&lt; a[i] &lt;&lt; \" \";\n  return 0;\n}</pre>With 3 8 1 9 4 it prints 4 9 1 8 3.",
      "<b>Even or odd</b> elements: <code>if (a[i] % 2 == 0) even++; else odd++;</code> Test the <b>element</b> a[i], not the index i.",
      "<b>Validation</b>: after reading an element, a while loop repeats the input until it is in range:<pre>cin &gt;&gt; marks[i];\nwhile (marks[i] &lt; 0 ||\n       marks[i] &gt; 50) {\n  cout &lt;&lt; \"Invalid, try again: \";\n  cin &gt;&gt; marks[i];\n}</pre>",
      "<b>Lab 6 assignment</b>: (1) take four student grades and print them; (2) grocery store: take the number of items and the price of each, then print the most expensive item and the total. Both are solved in the Q&amp;A of this lecture."
     ]
    },
    {
     "h": "Find the error: practice",
     "table": [
      [
       "Wrong",
       "Why",
       "Correct"
      ],
      [
       "int a(5);",
       "round brackets do not make an array",
       "int a[5];"
      ],
      [
       "int a[5] = 1,2,3;",
       "the braces are missing",
       "int a[5] = {1,2,3};"
      ],
      [
       "for (i = 0; i &lt;= 5; i++)",
       "with size 5 it also uses a[5], outside",
       "i &lt; 5"
      ],
      [
       "for (i = 0; i &lt; 5; i--)",
       "i never reaches the end",
       "i++"
      ],
      [
       "sum += a;",
       "a alone is an address",
       "sum += a[i];"
      ],
      [
       "b = a;",
       "an array cannot be assigned to an array ‡",
       "copy element by element in a loop"
      ],
      [
       "average = sum / 0;",
       "division by zero",
       "sum / size"
      ]
     ],
     "pts": [
      "The finals often give a short array program with five errors. Check in this order: (1) header and semicolons, (2) array size against the list, (3) loop start, condition and step, (4) starting value of sum or max, (5) the element <code>a[i]</code> written fully, (6) braces, (7) &lt;&lt; with cout and &gt;&gt; with cin, (8) the division.",
      "<b>Practice.</b> This code should print the average of 4 marks. Find five errors:<pre>int main() {\n  int marks[3] = {10, 15, 20, 12};\n  double sum = 1;\n  for (int i = 0; i &lt;= 4; i++)\n    sum + marks[i] = sum;\n  cout &lt;&lt; \"Average = \" &gt;&gt; sum / 4;\n  return 0;\n}</pre>",
      "<b>Answer.</b> (1) Size 3 with four initializers: syntax error, use <code>marks[4]</code>. (2) <code>sum = 1</code>: logic error, start from 0. (3) <code>i &lt;= 4</code> reads marks[4], outside the array: use <code>i &lt; 4</code>. (4) <code>sum + marks[i] = sum</code>: syntax error, write <code>sum = sum + marks[i];</code>. (5) <code>&gt;&gt;</code> with cout: write <code>&lt;&lt;</code>. The corrected program prints <b>Average = 14.25</b> (57 / 4).",
      "Name the <b>type</b> of each error too: a <b>syntax</b> error stops the compilation; a <b>logic</b> error compiles but gives a wrong result; dividing an int by 0 is a <b>run-time</b> error ‡."
     ]
    },
    {
     "h": "Char arrays and \\0 ‡ (short extra)",
     "pts": [
      "This part is not in the slides, but the 2020/21 final asked one question on it ‡. A text can be stored in an array of <code>char</code>, one letter in each element.",
      "The text must end with the <b>null character \\0</b>, which tells C++ where the text stops ‡.",
      "With <b>double quotes</b> the \\0 is added automatically ‡: <code>char plant[] = \"Tree\";</code> has <b>5</b> elements: T, r, e, e, \\0.",
      "With <b>single letters</b> you must write it yourself ‡:<pre>char p[] = {'T','r','e','e','\\0'};</pre>Without the '\\0' it is only an array of 4 characters, not a proper string, and printing it with cout reads past its end.",
      "<code>char plant[80] = \"Tree\";</code> is fine: the rest of the elements become 0. <code>char plant[4] = \"Tree\";</code> is a compilation error, because there is no place for \\0 ‡.",
      "For a char array, <code>cout &lt;&lt; plant;</code> prints the <b>text</b>, not the address ‡. This is the exception to the \"array name = address\" rule."
     ]
    },
    {
     "h": "From the lecture notes book: more on arrays",
     "pts": [
      "The brackets <code>[ ]</code> have <b>two uses</b>. In a declaration they give the <b>size</b>: <code>int billy[5];</code>. Anywhere else they give the <b>index</b> of one element: <code>billy[2] = 75;</code>. The type is written only in the declaration.",
      "The size must be a <b>constant value</b>, known before the program runs.",
      "<b>Starting values:</b> a <b>local</b> array that is not initialized holds undetermined values. A <b>global</b> (or static) array is filled with <b>zeros</b> automatically.",
      "<code>billy[5]</code> of an array with 5 elements is a sixth element that does not exist. It gives <b>no compilation error</b>, but it can cause errors when the program runs.",
      "The subscript has the highest precedence, so <code>a[2]++</code> increases the <b>value</b> stored at index 2, and <code>a[1] * a[2]</code> multiplies the two elements.",
      "<b>An element can be an index too.</b> Trace this program:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int billy[5] = {16, 2, 77, 40, 1};\n  int a = 1, b;\n  billy[0] = a;\n  billy[a] = 75;\n  b = billy[a + 2];\n  billy[billy[0]] = billy[2] + 5;\n  billy[4]++;\n  cout &lt;&lt; b &lt;&lt; endl;\n  for (int i = 0; i &lt; 5; i++)\n    cout &lt;&lt; billy[i] &lt;&lt; \" \";\n  return 0;\n}</pre><b>Output:</b> 40, then <code>1 82 77 40 2</code>. b = billy[3] = 40. billy[0] is 1, so <code>billy[billy[0]]</code> is billy[1] = 77 + 5 = 82. Last, billy[4]++ makes 1 into 2.",
      "The book's sum example: 16 + 2 + 77 + 40 + 12071 = <b>12206</b>, with <code>result += billy[n];</code> in a for loop.",
      "<b>Uses of arrays:</b> mathematical vectors and matrices, tables, strings, and other data structures such as stacks, queues and heaps. <b>Good:</b> fast access when the index is known. <b>Bad:</b> fixed size, slow search and slow deletion."
     ]
    }
   ],
   "cards": [
    [
     "What is an array?",
     "A data structure that stores a fixed-size sequential collection of elements of the same type."
    ],
    [
     "What are data structures?",
     "Collections of related data items."
    ],
    [
     "How are array elements placed in memory?",
     "In adjacent memory locations: the lowest address is the first element, the highest address is the last element."
    ],
    [
     "What is a subscript (index)?",
     "The position number in square brackets after the array name. It is the number of elements from the beginning of the array."
    ],
    [
     "Subscript of the first element, and its other name?",
     "0 (base index). It is sometimes called the zeroth element."
    ],
    [
     "Index of the last element in an array of size n?",
     "n - 1. For 12 elements it is 11."
    ],
    [
     "\"The fourth element of the array\" has subscript...",
     "3, for example arr[3]."
    ],
    [
     "\"Array element 4\" has subscript...",
     "4, and it is actually the fifth element of the array."
    ],
    [
     "General form of an array declaration?",
     "type arrayName[arraySize];"
    ],
    [
     "What must arraySize be?",
     "An integer constant greater than zero."
    ],
    [
     "What can a subscript be?",
     "An integer or an integer expression. The program evaluates the expression first, so C[a+b] with a = 5 and b = 6 is C[11]."
    ],
    [
     "Fewer initializers than elements: what happens?",
     "The remaining (rightmost) elements are initialized to zero."
    ],
    [
     "More initializers than elements: what happens?",
     "A compilation (syntax) error."
    ],
    [
     "int a[] = {4, 7, 9}; how many elements?",
     "3. When the size is omitted, the compiler counts the initializers."
    ],
    [
     "Two ways to set all elements to zero in the declaration?",
     "int n[10] = {0}; or int n[10] = {};"
    ],
    [
     "What decides the memory used by an array?",
     "Its data type and its declared size, not how many elements have data in them. int c[10] takes 40 bytes."
    ],
    [
     "How do you find the number of elements with sizeof?",
     "sizeof(a) / sizeof(a[0]), for example 40 / 4 = 10."
    ],
    [
     "What is the address operator, and what is &a[2]?",
     "The operator is &. &a[2] is the address in memory of the third element, a[2]."
    ],
    [
     "What does the array name alone mean (int array a)?",
     "The address of the first element: a is the same address as &a[0]."
    ],
    [
     "5 advantages and 1 disadvantage of arrays (lab)?",
     "Advantages: code optimization (less code), random access, easy to traverse data, easy to manipulate data, easy to sort data. Disadvantage: fixed size."
    ],
    [
     "Steps to find the maximum of an array?",
     "Set max = a[0]. Loop from i = 1 to the end. If a[i] > max, set max = a[i] (and save i if the index is needed). Print after the loop."
    ],
    [
     "What must end a text stored in a char array? ‡",
     "The null character \\0. Double quotes add it automatically, so char w[] = \"Tree\"; has 5 elements ‡."
    ],
    [
     "Global array and local array without initial values",
     "A global (or static) array is filled with zeros automatically. A local array holds undetermined (garbage) values."
    ]
   ],
   "qa": [
    [
     "Write one or more statements for an array called fractions: (a) define a constant integer variable arraySize initialized to 10; (b) declare an array with arraySize elements of type double and initialize the elements to 0; (c) name the fourth element; (d) refer to array element 4; (e) assign 1.667 to array element 9; (f) assign 3.333 to the seventh element; (i) print all the elements using a for statement with control variable i, and show the output.",
     "a. const int arraySize = 10;\nb. double fractions[arraySize] = {0};\nc. fractions[3]\nd. fractions[4]\ne. fractions[9] = 1.667;\nf. fractions[6] = 3.333;\ni. The for loop at the end of this program:\n\n#include <iostream>\nusing namespace std;\nint main() {\n  const int arraySize = 10;       // a\n  double fractions[arraySize] = {0}; //b\n  // c. fourth element: fractions[3]\n  // d. array element 4: fractions[4]\n  fractions[9] = 1.667;           // e\n  fractions[6] = 3.333;           // f\n  for (int i = 0; i < arraySize; i++)\n    cout << \"fractions[\" << i << \"] = \"\n         << fractions[i] << endl;\n  return 0;\n}\n\nOutput: ten lines. fractions[0] to fractions[5] are 0, fractions[6] = 3.333, fractions[7] = 0, fractions[8] = 0, fractions[9] = 1.667.",
     "Sheet 2"
    ],
    [
     "Input the names and marks of 10 students in a CS exam (out of 50). Calculate the average mark of the class. Display the name(s) of the student(s) who scored the highest mark.",
     "Idea: two parallel arrays, so index i is the same student in both. Read with validation (0 to 50) and add to the sum, divide by 10, find the highest mark, then print every name whose mark equals it.\n\n#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n  const int SIZE = 10;\n  string names[SIZE];\n  float marks[SIZE];\n  float sum = 0;\n  for (int i = 0; i < SIZE; i++) {\n    cout << \"Name: \";\n    cin >> names[i];\n    cout << \"Mark (0 to 50): \";\n    cin >> marks[i];\n    while (marks[i] < 0 ||\n           marks[i] > 50) {\n      cout << \"Invalid, try again: \";\n      cin >> marks[i];\n    }\n    sum += marks[i];\n  }\n  cout << \"Average = \" << sum / SIZE\n       << endl;\n  float highest = marks[0];\n  for (int i = 1; i < SIZE; i++)\n    if (marks[i] > highest)\n      highest = marks[i];\n  cout << \"Highest mark scored by:\"\n       << endl;\n  for (int i = 0; i < SIZE; i++)\n    if (marks[i] == highest)\n      cout << names[i] << endl;\n  return 0;\n}\n\nCheck: marks 30, 45, 20, 45, 10, 25, 40, 35, 50, 50 give Average = 35, and the last two names are printed.",
     "Sheet 3"
    ],
    [
     "Design a program that takes from the user the ages of 100 students and stores them. Then use the stored values to find the count of students who are older than 18 years.",
     "Store in the first loop, count in the second. \"Older than 18\" means > 18, so an age of exactly 18 is not counted.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  const int SIZE = 100;\n  int ages[SIZE];\n  int count = 0;\n  for (int i = 0; i < SIZE; i++) {\n    cout << \"Enter age \" << i + 1\n         << \": \";\n    cin >> ages[i];\n  }\n  for (int i = 0; i < SIZE; i++) {\n    if (ages[i] > 18)\n      count++;\n  }\n  cout << \"Older than 18: \" << count\n       << endl;\n  return 0;\n}\n\nCheck: with the ages 1 to 100 it prints Older than 18: 82 (19 to 100).",
     "Sheet 7"
    ],
    [
     "Task 1: read and store the mark of 100 students in an exam out of 25. Task 2: calculate and display the average mark of all students. Task 3: display the number of students who passed and the number who failed (you pass by scoring 13 or higher).",
     "One array, one sum and two counters. The pass condition is marks[i] >= 13, so 13 passes.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  const int SIZE = 100;\n  float marks[SIZE];\n  float sum = 0;\n  int passed = 0, failed = 0;\n  // Task 1: read and store\n  for (int i = 0; i < SIZE; i++) {\n    cout << \"Mark (0 to 25): \";\n    cin >> marks[i];\n    while (marks[i] < 0 ||\n           marks[i] > 25) {\n      cout << \"Invalid, try again: \";\n      cin >> marks[i];\n    }\n  }\n  for (int i = 0; i < SIZE; i++) {\n    sum += marks[i];       // Task 2\n    if (marks[i] >= 13)    // Task 3\n      passed++;\n    else\n      failed++;\n  }\n  cout << \"Average = \" << sum / SIZE\n       << endl;\n  cout << \"Passed = \" << passed << endl;\n  cout << \"Failed = \" << failed << endl;\n  return 0;\n}\n\nCheck: for 100 marks that repeat 1, 2, ..., 25, 0 the program prints Average = 12.28, Passed = 49, Failed = 51.",
     "Sheet 13"
    ],
    [
     "Design a program that reads from the user 5 numbers and prints them in reverse order.",
     "Read forward into a[0] to a[4], then print with a loop that starts at the last index (4) and goes down to 0.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  int a[5];\n  cout << \"Enter 5 numbers: \";\n  for (int i = 0; i < 5; i++)\n    cin >> a[i];\n  cout << \"In reverse order: \";\n  for (int i = 4; i >= 0; i--)\n    cout << a[i] << \" \";\n  return 0;\n}\n\nRun: 3 8 1 9 4 gives In reverse order: 4 9 1 8 3",
     "Sheet 15"
    ],
    [
     "Student Grades: write a program in C++ that takes four student grades and prints them, using arrays.",
     "One array of 4, one loop to read and one loop to print.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  float grades[4];\n  for (int i = 0; i < 4; i++) {\n    cout << \"Enter grade \" << i + 1\n         << \": \";\n    cin >> grades[i];\n  }\n  cout << \"The grades are: \";\n  for (int i = 0; i < 4; i++)\n    cout << grades[i] << \" \";\n  return 0;\n}\n\nRun: 80 75.5 90 66 gives The grades are: 80 75.5 90 66",
     "Lab 6 assignment"
    ],
    [
     "Grocery Store: write a program that takes the number of items and the price of every item, then prints the most expensive item and the total price of all the items.",
     "The size of an array must be a constant, so declare a large array (100) and use only the first n places. Save the index of the maximum, because it gives both the item number (index + 1) and the price.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  const int MAX = 100;\n  double price[MAX];\n  int n;\n  cout << \"Number of items (1-100): \";\n  cin >> n;\n  while (n < 1 || n > MAX) {\n    cout << \"Invalid, try again: \";\n    cin >> n;\n  }\n  double total = 0;\n  for (int i = 0; i < n; i++) {\n    cout << \"Price of item \" << i + 1\n         << \": \";\n    cin >> price[i];\n    total += price[i];\n  }\n  int m = 0;   // index of the maximum\n  for (int i = 1; i < n; i++)\n    if (price[i] > price[m])\n      m = i;\n  cout << \"Most expensive: item \"\n       << m + 1 << \", price \"\n       << price[m] << endl;\n  cout << \"Total = \" << total << endl;\n  return 0;\n}\n\nRun: n = 4 with prices 25.5, 120, 60, 14.5 gives Most expensive: item 2, price 120 and Total = 220.",
     "Lab 6 assignment"
    ],
    [
     "Define an array and state its advantages and its disadvantage.",
     "An array is a data structure that stores a fixed-size sequential collection of elements of the same type in adjacent memory locations. Each element is accessed by the array name and an index that starts from 0.\nAdvantages: (1) code optimization (less code), (2) random access, (3) easy to traverse data, (4) easy to manipulate data, (5) easy to sort data.\nDisadvantage: fixed size."
    ],
    [
     "Explain the different ways to initialize an array, and what happens when the number of initializers is smaller or larger than the size.",
     "1) One by one after the declaration: balance[0] = 1000.0; balance[1] = 2.0; and so on.\n2) In one statement: double balance[5] = {1000.0, 2.0, 3.4, 7.0, 50.0};\n3) All zeros: double balance[5] = {0}; or int n[10] = {};\n4) Without a size: int x[] = {19, 10, 8, 17, 9, 15}; the compiler counts the values, so x has 6 elements.\nFewer initializers than elements: the remaining elements become 0.\nMore initializers than elements: a compilation (syntax) error."
    ],
    [
     "What do a[0], &a[0] and a mean for an int array a, and how do you get the number of its elements?",
     "a[0] is the value stored in the first element. &a[0] is the address of the first element, because & is the address operator. The name a alone is also the address of the first element, so cout << a; prints the same address as cout << &a[0];\nNumber of elements = sizeof(a) / sizeof(a[0]). For int a[10] this is 40 / 4 = 10."
    ],
    [
     "For an array of 10 integers nums = {5,4,2,7,6,8,5,2,8,14}, write code to: square each number, add a random number between zero and 10 to each number, add to each number the number that follows it, and calculate the sum of all the numbers.",
     "Each task works on the original array:\nint nums[10] = {5,4,2,7,6,8,5,2,8,14};\n1. Square:\nfor (int i = 0; i < 10; i++)\n  nums[i] = nums[i] * nums[i];\nResult: 25 16 4 49 36 64 25 4 64 196\n2. Random number from 0 to 10 (needs <cstdlib>):\nfor (int i = 0; i < 10; i++)\n  nums[i] += rand() % 11;\n3. Add the next number. Stop before the last element, because nothing follows it:\nfor (int i = 0; i < 9; i++)\n  nums[i] += nums[i + 1];\nResult: 9 6 9 13 14 13 7 10 22 14\n4. Sum:\nint sum = 0;\nfor (int i = 0; i < 10; i++)\n  sum += nums[i];\nResult: 61\nThe printed answer uses int[] nums, nums.length and random(10): that is not C++ and does not compile ‡.",
     "Lecture notes book, exercise 4.1"
    ],
    [
     "Write a program that asks the user to type 10 integers of an array. The program must compute and write the number of integers greater or equal to 10.",
     "#include <iostream>\nusing namespace std;\nint main() {\n  const int N = 10;\n  int t[N], nb = 0;\n  for (int i = 0; i < N; i++) {\n    cout << \"Type an integer: \";\n    cin >> t[i];\n    if (t[i] >= 10)\n      nb++;\n  }\n  cout << \"Count = \" << nb << endl;\n  return 0;\n}\nRun: 3 10 12 9 40 1 2 10 8 11 prints Count = 5. The book writes nb += (t[i] >= 10); which gives the same result, because true counts as 1 and false as 0.",
     "Lecture notes book, exercise 4.2"
    ],
    [
     "Write code to find the maximum and minimum elements of the array { 10, 55, 9, 4, 234, 20, 30, 40, 22, 34 }.",
     "#include <iostream>\nusing namespace std;\nint main() {\n  int a[10] = {10, 55, 9, 4, 234,\n               20, 30, 40, 22, 34};\n  int max = a[0], min = a[0];\n  for (int i = 1; i < 10; i++) {\n    if (a[i] > max)\n      max = a[i];\n    if (a[i] < min)\n      min = a[i];\n  }\n  cout << \"Maximum = \" << max << endl;\n  cout << \"Minimum = \" << min << endl;\n  return 0;\n}\nOutput: Maximum = 234, Minimum = 4. max and min both start from a[0].",
     "Lecture notes book, exercise 4.3"
    ]
   ],
   "quiz": [
    {
     "q": "For an array called <b>fractions</b> (arraySize is a constant equal to 10): declare an array with arraySize elements of type double, and initialize the elements to 0.",
     "o": [
      [
       "<code>double fractions[arraySize] = {0};</code>",
       "Correct. The form is type, name, size in square brackets; {0} sets the first element to 0 and the remaining nine become 0 too."
      ],
      [
       "<code>double fractions[] = {0};</code>",
       "The size is omitted, so the compiler counts one initializer and creates an array of one element, not ten."
      ],
      [
       "<code>double fractions(arraySize) = {0};</code>",
       "The size must be in square brackets [ ]. Round brackets do not declare an array, and this line does not compile."
      ],
      [
       "<code>double fractions = {0};</code>",
       "There are no square brackets, so this declares one ordinary double variable equal to 0."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "For the array <b>fractions</b> of 10 elements: name the fourth element of the array.",
     "o": [
      [
       "<code>fractions[4]</code>",
       "This is \"array element 4\", which is actually the fifth element of the array."
      ],
      [
       "<code>fractions[3]</code>",
       "Correct. Counting starts at 0 (0, 1, 2, 3), so the fourth element has a subscript of 3."
      ],
      [
       "<code>fractions[5]</code>",
       "One was added instead of subtracted: subscript 5 belongs to the sixth element."
      ],
      [
       "<code>fractions(4)</code>",
       "Round brackets mean a function call; an element is always written with square brackets."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "For the array <b>fractions</b> of 10 elements: assign the value 1.667 to array element 9.",
     "o": [
      [
       "<code>fractions[8] = 1.667;</code>",
       "Subscript 8 is the ninth element in order. \"Array element 9\" means the subscript itself is 9."
      ],
      [
       "<code>fractions[10] = 1.667;</code>",
       "With 10 elements the last subscript is 9, so index 10 is already outside the array."
      ],
      [
       "<code>fractions[9] = 1.667;</code>",
       "Correct. \"Array element 9\" has a subscript of 9; here it is also the last element of the array."
      ],
      [
       "<code>fractions = 1.667;</code>",
       "No element is chosen. An array name alone cannot receive a value, so this is a compilation error."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "For the array <b>fractions</b> of 10 elements: assign the value 3.333 to the seventh element of the array.",
     "o": [
      [
       "<code>fractions[7] = 3.333;</code>",
       "Subscript 7 is \"array element 7\", which is the eighth element in order."
      ],
      [
       "<code>fractions[8] = 3.333;</code>",
       "Subscript 8 belongs to the ninth element, two places after the required one."
      ],
      [
       "<code>3.333 = fractions[6];</code>",
       "The place is right but the assignment is reversed: the left side of = must be the variable, not a number."
      ],
      [
       "<code>fractions[6] = 3.333;</code>",
       "Correct. The seventh element has subscript 7 - 1 = 6, and the element is on the left of the assignment."
      ]
     ],
     "a": 3,
     "src": "Sheet 2"
    },
    {
     "q": "Design a program that reads from the user 5 numbers and prints them in reverse order. After reading them into <code>a[0]</code> to <code>a[4]</code>, which loop does the printing?",
     "o": [
      [
       "<code>for (int i = 5; i &gt; 0; i--) cout &lt;&lt; a[i];</code>",
       "It starts at a[5], which is outside the array, and stops before a[0], so the first number is never printed."
      ],
      [
       "<code>for (int i = 4; i &gt;= 0; i--) cout &lt;&lt; a[i];</code>",
       "Correct. It starts at the last index 4, goes down by 1 and includes index 0, so all five are printed backward."
      ],
      [
       "<code>for (int i = 4; i &gt; 0; i--) cout &lt;&lt; a[i];</code>",
       "The condition i &gt; 0 stops before index 0, so the first number entered is missing from the output."
      ],
      [
       "<code>for (int i = 0; i &lt; 5; i++) cout &lt;&lt; a[i];</code>",
       "This prints from a[0] to a[4], which is the same order in which the numbers were entered."
      ]
     ],
     "a": 1,
     "src": "Sheet 15"
    },
    {
     "q": "The ages of 100 students are stored in <code>ages</code>. Use the stored values to find the count of students who are <b>older than 18</b> years. Which statement goes inside the loop?",
     "o": [
      [
       "<code>if (ages[i] &gt;= 18) count++;</code>",
       "This also counts students who are exactly 18, but they are not older than 18."
      ],
      [
       "<code>if (i &gt; 18) count++;</code>",
       "This tests the position i, not the age. It counts the places 19 to 99 whatever the ages are."
      ],
      [
       "<code>if (ages[i] &gt; 18) count++;</code>",
       "Correct. It tests the stored age of student i, and \"older than 18\" is a strict greater than."
      ],
      [
       "<code>if (ages &gt; 18) count++;</code>",
       "ages without an index is the address of the first element, not an age, so it cannot be compared with 18."
      ]
     ],
     "a": 2,
     "src": "Sheet 7"
    },
    {
     "q": "The marks of 100 students (out of 25) are stored in <code>marks</code>. You pass this exam by scoring 13 or higher. Which condition counts a student who <b>passed</b>?",
     "o": [
      [
       "<code>marks[i] &gt;= 13</code>",
       "Correct. \"13 or higher\" includes 13 itself, so the operator is greater than or equal."
      ],
      [
       "<code>marks[i] &gt; 13</code>",
       "A student with exactly 13 would be counted as failed, although 13 is a passing mark."
      ],
      [
       "<code>marks[i] &lt;= 13</code>",
       "The direction is reversed: this selects the marks from 0 to 13, mostly students who failed."
      ],
      [
       "<code>marks[13] &gt;= i</code>",
       "The index and the value are swapped: it always tests one student (index 13) and compares the mark with the counter."
      ]
     ],
     "a": 0,
     "src": "Sheet 13"
    },
    {
     "q": "What is the output of this code?<pre>int list[10] = {0};\nint h;\nfor (h = 0; h &lt; 5; h++)\n  list[2 * h + 1] = h + 2;\nfor (h = 0; h &lt; 10; h++)\n  cout &lt;&lt; list[h];</pre>",
     "o": [
      [
       "2030405060",
       "This puts the values in the even places 0, 2, 4, 6, 8, as if the subscript were 2*h without the + 1."
      ],
      [
       "0102030405",
       "The places are right but the values are h + 1; the statement stores h + 2, so they start from 2."
      ],
      [
       "23456",
       "The zeros are missing: the second loop prints all ten elements, including the five that kept 0."
      ],
      [
       "0203040506",
       "Correct. Places 1, 3, 5, 7, 9 receive 2, 3, 4, 5, 6 and the even places keep the initial 0."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "What is the output of this code?<pre>int list[10] =\n  {2, 1, 2, 1, 1, 2, 3, 2, 1, 2};\ncout &lt;&lt; list[2];\ncout &lt;&lt; list[list[2]];\ncout &lt;&lt; list[list[2] + list[3]];\ncout &lt;&lt; list[list[list[2]]];</pre>",
     "o": [
      [
       "2232",
       "In the third line 3 is only the index (2 + 1). The program prints the element there, list[3] = 1."
      ],
      [
       "2212",
       "Correct. list[2] = 2; list[2] again = 2; list[2 + 1] = list[3] = 1; the last one ends at list[2] = 2."
      ],
      [
       "1221",
       "This counts the places from 1 instead of 0, so list[2] was read as the second value, 1."
      ],
      [
       "2122",
       "The second and third results are swapped: list[list[2]] is list[2] = 2, and the third line gives 1."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "In the lecture figure <code>c[0]</code> is -45, <code>c[1]</code> is 6 and <code>c[2]</code> is 0. What does <code>cout &lt;&lt; c[0] + c[1] + c[2] &lt;&lt; endl;</code> print?",
     "o": [
      [
       "-4560",
       "This is the three values written side by side. The + signs add them before anything is printed."
      ],
      [
       "3",
       "This adds the subscripts 0 + 1 + 2. The statement adds the values stored at these places."
      ],
      [
       "-39",
       "Correct. It prints the sum of the values in the first three elements: -45 + 6 + 0 = -39."
      ],
      [
       "51",
       "The minus sign of -45 was lost: 45 + 6 + 0 = 51, but c[0] is negative."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Assume a is equal to 5 and b is equal to 6. What does the statement <code>C[a+b] = 2;</code> do?",
     "o": [
      [
       "It places the value 2 in array element C[11]",
       "Correct. The subscript expression is evaluated first, 5 + 6 = 11, and the value 2 is stored there."
      ],
      [
       "It places the value 11 in array element C[2]",
       "The index and the value are swapped: what is inside the brackets is the place, not the stored value."
      ],
      [
       "It places the value 2 in the 11th element of the array",
       "C[11] is the 12th element in order, because the first one is C[0]. The 11th element is C[10]."
      ],
      [
       "It places the value 2 in both C[5] and C[6]",
       "a + b is one expression with one result, 11, so only one element is changed."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "What is the result of <code>int n[5] = {32, 27, 64, 18, 95, 14};</code> ?",
     "o": [
      [
       "The sixth value 14 is ignored",
       "C++ does not drop extra values silently; the compiler refuses the line."
      ],
      [
       "The array becomes 6 elements",
       "The size changes with the list only when the brackets are empty, n[ ]. Here it is fixed at 5."
      ],
      [
       "14 replaces the first value 32",
       "Values never go around to the start of the array; the line does not compile at all."
      ],
      [
       "A compilation error",
       "Correct. There are six initializers and only five array elements, which is a syntax error."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "What value is stored in <code>c[6]</code>?<pre>float n = 6.5;\nfloat c[10] = {2*3, 1+4, 5%4,\n        3*n, n++, n--, n+=2};</pre>",
     "o": [
      [
       "6.5",
       "This is n before the last expression. n += 2 adds 2 first and then gives the new value."
      ],
      [
       "8.5",
       "Correct. n++ makes n 7.5, n-- returns it to 6.5, then n += 2 gives 8.5, which is stored in c[6]."
      ],
      [
       "9.5",
       "The n-- step was forgotten: 6.5 + 1 + 2 = 9.5, but n went back to 6.5 before the last expression."
      ],
      [
       "0",
       "Only elements without an initializer become 0. The list has 7 values, so c[7], c[8] and c[9] are 0, not c[6]."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The braces of the if are missing. What does this code print?<pre>int a[5] = {5, 20, 9, 12, 7};\nint max = a[0], pos = 0;\nfor (int i = 1; i &lt; 5; i++)\n{\n  if (a[i] &gt; max)\n    max = a[i];\n    pos = i;\n}\ncout &lt;&lt; max &lt;&lt; \" \" &lt;&lt; pos;</pre>",
     "o": [
      [
       "20 1",
       "This is what the correct program prints. Without braces, pos = i; does not belong to the if."
      ],
      [
       "7 4",
       "The position is right, but max changes only when a bigger value is found, so it stays 20."
      ],
      [
       "20 4",
       "Correct. Only the first statement belongs to the if; pos = i; runs in every step and ends at 4."
      ],
      [
       "5 0",
       "These are the starting values. The loop changes both of them, because 20 is greater than 5."
      ]
     ],
     "a": 2
    },
    {
     "q": "The program declares <code>double price[20];</code> and stores only 5 prices. How many bytes does the array use (a double takes 8 bytes)?",
     "o": [
      [
       "160",
       "Correct. Memory is reserved for the declared size: 20 × 8 = 160 bytes, whatever number of elements is filled."
      ],
      [
       "40",
       "This is 5 × 8, only the filled elements. The compiler reserved all 20 places at the declaration."
      ],
      [
       "80",
       "This is 20 × 4, using the size of an int. A double takes 8 bytes."
      ],
      [
       "20",
       "This is the number of elements, not the number of bytes."
      ]
     ],
     "a": 0
    },
    {
     "q": "The statement <code>int n[10] = {5};</code> stores the value 5 in all ten elements.",
     "o": [
      [
       "True",
       "It works for zero only because the missing values become 0. Here the first element is 5 and the other nine are 0."
      ],
      [
       "False",
       "Correct. Only n[0] is 5. The remaining elements have no initializer, so they become 0."
      ]
     ],
     "a": 1
    },
    {
     "q": "If a is an int array of 5 elements, <code>cout &lt;&lt; a;</code> prints its five values.",
     "o": [
      [
       "True",
       "The elements are printed only with a loop over a[i]. The name alone does not mean \"all the elements\"."
      ],
      [
       "False",
       "Correct. The name of the array is the address of its first element, so an address is printed."
      ]
     ],
     "a": 1
    },
    {
     "q": "What does this code print?<pre>int a[5] = {3, 1, 4, 1, 5};\nfor (int i = 0; i &lt; 4; i++)\n  a[i] = a[i + 1];\nfor (int i = 0; i &lt; 5; i++)\n  cout &lt;&lt; a[i] &lt;&lt; \" \";</pre>",
     "o": [
      [
       "1 4 1 5 3",
       "The first value 3 is not moved to the end; it is overwritten by a[1] in the first step and lost."
      ],
      [
       "1 4 1 5 0",
       "Nothing writes 0 in the last place. a[4] is never changed, so it keeps 5."
      ],
      [
       "3 3 1 4 1",
       "This is a shift to the right. a[i] = a[i + 1] copies the next element back, which is a shift to the left."
      ],
      [
       "1 4 1 5 5",
       "Correct. Each place takes the value of the next one, and a[4] stays 5 because the loop stops at i = 3."
      ]
     ],
     "a": 3
    },
    {
     "q": "The array is declared <code>int a[8];</code>. Which of these is <b>outside</b> the array?",
     "o": [
      [
       "<code>a[0]</code>",
       "This is the first element. Every array starts at subscript 0."
      ],
      [
       "<code>a[3 * 2]</code>",
       "The subscript is evaluated to 6, which is between 0 and 7, so it is inside the array."
      ],
      [
       "<code>a[8]</code>",
       "Correct. The valid subscripts are 0 to 7; index 8 would be a ninth element that does not exist."
      ],
      [
       "<code>a[10 - 3]</code>",
       "The subscript is evaluated to 7, which is the last valid element of the array."
      ]
     ],
     "a": 2
    },
    {
     "q": "<code>int a[4] = {2, 0, 3, 1};</code> What does <code>cout &lt;&lt; a[a[2]];</code> print?",
     "o": [
      [
       "3",
       "This is a[2] itself, the inner element. Its value must be used as the index of the outer one."
      ],
      [
       "0",
       "This is a[1], so 3 was not used as the index."
      ],
      [
       "1",
       "Correct. a[2] is 3, so the expression is a[3], and its value is 1."
      ],
      [
       "A compilation error",
       "An element of an int array is an int, so it may be used as an index like any other int expression."
      ]
     ],
     "a": 2
    },
    {
     "q": "sizeof(arr)/sizeof(arr[0]) gives the number of elements in an array.",
     "o": [
      [
       "True",
       "Correct. Size of the whole array in bytes divided by the size of one element gives the number of elements, for example 40 / 4 = 10 (L6, Examples using Arrays)."
      ],
      [
       "False",
       "The lecture program uses exactly this expression and prints 10 for an array of 10 ints, so it cannot be false."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which is the correct way to declare an array?",
     "o": [
      [
       "int arr;",
       "This declares one ordinary int variable. There are no square brackets, so it is not an array."
      ],
      [
       "array int arr[5];",
       "array is not a word used in the declaration; the square brackets already make it an array."
      ],
      [
       "int arr[5];",
       "Correct. The form is type arrayName[arraySize]; (L6, Declaring Arrays)."
      ],
      [
       "arr int[5];",
       "The order is wrong: the type int must come first, then the name with the size after it."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "If we stored six elements in an array, what will be the index number of the fourth element?",
     "o": [
      [
       "2",
       "Index 2 belongs to the third element, one place before the required one."
      ],
      [
       "3",
       "Correct. Counting starts from 0: first = 0, second = 1, third = 2, fourth = 3 (L6: the \"fourth element of the array\" has a subscript of 3)."
      ],
      [
       "4",
       "Index 4 is \"array element 4\", which is actually the fifth element."
      ],
      [
       "6",
       "Six is the number of elements. The largest valid index here is 5."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which of the following is correct to initialize an array?",
     "o": [
      [
       "int a[] = {1,2,3,4};",
       "Correct. The values are written between braces, and if the size is omitted the compiler counts them, so a has 4 elements (L6, Initializing Arrays)."
      ],
      [
       "int a[4] = 1,2,3,4;",
       "The braces { } around the values are missing, so the compiler gives an error."
      ],
      [
       "int a(4) = {1,2,3,4};",
       "The size goes between square brackets [ ], not round brackets ( )."
      ],
      [
       "int a{} = 1,2,3,4;",
       "The size brackets must be [ ] and the values must be inside { }; here the two are wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "All arrays consist of adjacent memory locations that can be individually referenced by adding an index.",
     "o": [
      [
       "True",
       "Correct. Lecture wording: \"All arrays consist of adjacent memory locations that can be individually referenced by adding an index to a unique identifier\" (L6, Arrays)."
      ],
      [
       "False",
       "The address example shows the elements 4 bytes apart, one after the other, so the locations really are adjacent."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which of the following gives the 4th element of the array?",
     "o": [
      [
       "array[0];",
       "array[0] is the first element, also called the zeroth element."
      ],
      [
       "array[3];",
       "Correct. The fourth element has a subscript of 3, because the first is 0 (L6, \"fourth element\" versus \"array element 4\")."
      ],
      [
       "array[4];",
       "array[4] is \"array element 4\", which is actually the fifth element."
      ],
      [
       "array[2];",
       "array[2] is the third element, one place before the required one."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which of the following is the correct syntax for printing the address of the first element?",
     "o": [
      [
       "cou&lt;&lt;array;",
       "Correct. The array name alone is the address of its first element, so cout&lt;&lt;array; prints it (L6, Examples using Arrays). The paper prints \"cou\", a missing letter in the printing; the intended word is cout."
      ],
      [
       "cout&lt;&lt;array[0];",
       "This prints the value stored in the first element, not its address."
      ],
      [
       "cout&lt;&lt;array[1];",
       "This prints the value of the second element, not an address."
      ],
      [
       "nothing",
       "One of the choices is right: printing the array name gives the address."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which of the following is the address operator?",
     "o": [
      [
       "@",
       "@ is not a C++ operator at all; the lecture even lists it among the special characters a variable name cannot contain."
      ],
      [
       "#",
       "# starts a preprocessor line such as #include. It does not work on variables and gives no address."
      ],
      [
       "&amp;",
       "Correct. <code>&amp;</code> in front of a variable gives its address in memory: the array example prints <code>&amp;a[j]</code> as \"its address in memory\" (L6, Examples using Arrays). In a parameter list the same sign marks pass by reference (L9)."
      ],
      [
       "%",
       "% is the modulus operator: it gives the remainder of an integer division, not an address."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25, Exam 2023/24, Exam 2022/23 Second Term, Exam 2022/23 First Term, Exam 2021/22"
    },
    {
     "q": "If we stored ten elements in an array, what will be the index number of the array's last data item?",
     "o": [
      [
       "8",
       "Index 8 exists, but it is element number 9 in order, not the last of the 10 elements."
      ],
      [
       "5",
       "Index 5 exists, but it is element number 6 in order, not the last of the 10 elements."
      ],
      [
       "9",
       "Correct. The first index is 0, so the last index is always size - 1 = 10 - 1 = 9 (L6: \"The highest subscript is 1 less than the number of elements\")."
      ],
      [
       "6",
       "Index 6 exists, but it is element number 7 in order, not the last of the 10 elements."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25, Exam 2023/24"
    },
    {
     "q": "Number of elements in an array can be evaluated by:",
     "o": [
      [
       "sizeof(a);",
       "sizeof(a) alone gives the size of the array in bytes, for example 40, not the count."
      ],
      [
       "sizeof(a)/ sizeof(a[0]);",
       "Correct. Whole size divided by the size of one element: 40 / 4 = 10 in the lecture example (L6, Examples using Arrays)."
      ],
      [
       "sizeof (a[0])/ sizeof(a);",
       "The division is upside down: 4 / 40 is 0 in integer division."
      ],
      [
       "10 * sizeof(a);",
       "Multiplying the total size by 10 has no meaning; it gives 400 for an array of 10 ints."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The amount of memory used by an array depends upon the array's data type and how many elements in the array currently have data stored in them.",
     "o": [
      [
       "True",
       "The first half (data type) is right, but the second half is wrong: an array of 10 ints takes 40 bytes even if only 2 elements were given values."
      ],
      [
       "False",
       "Correct. The memory depends on the data type and the <b>declared size</b>, not on how many elements were filled. The compiler reserves the whole amount at the declaration, and <code>int c[10]</code> takes 40 bytes = 10 × 4 (L6, Declaring Arrays; sizeof example). A typed key of the 2022/23 first term paper marks the same sentence True; the lecture and sizeof show it is False."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2022/23 Second Term, Exam 2022/23 First Term"
    },
    {
     "q": "Each individual element of an array can be accessed by the array name and an element number, called a subscript.",
     "o": [
      [
       "True",
       "Correct. You give the array name followed by the position number in square brackets; that number is called a subscript or index (L6, Arrays)."
      ],
      [
       "False",
       "It cannot be false: c[4] is exactly this, the array name c with the subscript 4."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Exam 2022/23 First Term"
    },
    {
     "q": "In the array called a, \"array element 6\" has a subscript of",
     "o": [
      [
       "5",
       "Subscript 5 belongs to \"the sixth element of the array\", a different phrase."
      ],
      [
       "4",
       "Subscript 4 is array element 4, two places before the required one."
      ],
      [
       "6",
       "Correct. \"Array element 6\" means subscript 6, and it is actually the seventh element, because counting starts at 0. Only \"the sixth element\" would have subscript 5 (L6, the difference between \"fourth element\" and \"array element 4\")."
      ],
      [
       "7",
       "Element 6 is the seventh in order, but its subscript is 6. The order was confused with the subscript."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "The memory address of the first element in array is",
     "o": [
      [
       "array[0];",
       "array[0] is the value stored in the first element, not its address. Its address would be &amp;array[0]."
      ],
      [
       "array(2);",
       "Round brackets mean a function call, so array(2) is a syntax error for an array."
      ],
      [
       "array[1];",
       "array[1] is the value of the second element; it is neither an address nor the first element."
      ],
      [
       "array;",
       "Correct. The name of the array alone is the address of its first element. The lecture program prints it with cout &lt;&lt; a and its output says \"Name of the array is a pointer to the address of the first element\" (L6, Examples using Arrays)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24, Exam 2022/23 Second Term"
    },
    {
     "q": "In the array called c, \"array element 5\" has a subscript of",
     "o": [
      [
       "5",
       "Correct. \"Array element 5\" means subscript 5, and it is actually the sixth element, because counting starts at 0. Only \"the fifth element\" would have subscript 4 (L6, the difference between \"fourth element\" and \"array element 4\")."
      ],
      [
       "4",
       "Subscript 4 belongs to \"the fifth element of the array\", which is a different phrase."
      ],
      [
       "6",
       "It is the sixth element in order, but the sixth element has subscript 5."
      ],
      [
       "None of the above",
       "The right value 5 is among the choices, so this cannot be the answer."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term, Exam 2022/23 First Term"
    },
    {
     "q": "If we stored five elements in an array, what will be the index number of the array's last data item?",
     "o": [
      [
       "3",
       "Index 3 exists, but it is element number 4 in order, not the last of the 5 elements."
      ],
      [
       "5",
       "5 is the number of elements. Counting starts from 0, so index 5 is already outside the array."
      ],
      [
       "4",
       "Correct. The first index is 0, so the last index is always size - 1 = 5 - 1 = 4 (L6: \"The highest subscript is 1 less than the number of elements\")."
      ],
      [
       "88",
       "88 is far outside the array: the valid indexes here are only 0 to 4."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 Second Term, Exam 2022/23 First Term, Exam 2021/22"
    },
    {
     "q": "Elements of a one-dimensional array are numbered as 0,1,2,3,4,5, and so on; these numbers are known as:",
     "o": [
      [
       "Subscript of Array",
       "True but incomplete: the same number is also called an index, which is choice C, so D covers both."
      ],
      [
       "Members of Array",
       "The members (elements) are the stored values themselves, such as -45 or 6, not the numbers that locate them."
      ],
      [
       "Index values",
       "True but incomplete: the same number is also called a subscript, which is choice A, so D covers both."
      ],
      [
       "Both A and C",
       "Correct. The position number is \"more formally called a subscript or index\" (L6, Arrays), so A and C are two names for the same thing and D is the complete answer."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 First Term, Exam 2021/22"
    },
    {
     "q": "How many types of elements can an array store?",
     "o": [
      [
       "Same types of elements",
       "Correct. An array stores a fixed-size sequential collection of elements of the <b>same type</b> (L6, Introduction)."
      ],
      [
       "Only char types",
       "An array can be of any valid C++ type (int, double, string...), not only char."
      ],
      [
       "Char and int type",
       "One array cannot mix char and int; it is declared with a single type."
      ],
      [
       "All of the above",
       "Choices b and c are wrong, so \"all of the above\" is wrong too."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "The first element of an array has <b>subscript 0</b> and is sometimes called the <b>zeroth element</b>.",
     "o": [
      [
       "True",
       "Correct. \"The first element has subscript 0 (base index) and is sometimes called the zeroth element\" (L6, Arrays)."
      ],
      [
       "False",
       "It is the lecture sentence itself. Subscript 1 belongs to the second element."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "In the array called c, \"array element 5\" has a subscript of 6 and is actually the sixth element of the array a[6].",
     "o": [
      [
       "True",
       "Only \"the sixth element\" is right in the sentence. The subscript 6 belongs to the seventh element."
      ],
      [
       "False",
       "Correct. \"Array element 5\" has a subscript of <b>5</b>. It is the sixth element, and it is written c[5] (L6, \"fourth element\" versus \"array element 4\")."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "Which of the following correctly declares an array in C++?",
     "o": [
      [
       "array{10};",
       "There is no data type, and the size must be in square brackets, not braces."
      ],
      [
       "array array[10];",
       "The first word must be a data type such as int; \"array\" is not a type here."
      ],
      [
       "int array;",
       "This declares one int variable called array; without [ ] there is no array."
      ],
      [
       "int array[10];",
       "Correct. The form is type arrayName[arraySize]; so int array[10]; declares 10 integers (L6, Declaring Arrays)."
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    },
    {
     "q": "Which of the following refers to characteristics of an array?",
     "o": [
      [
       "An array is a set of similar data items",
       "Correct. An array is a collection of variables of the same type (L6, Arrays), so its items are similar."
      ],
      [
       "An array is a set of distinct data items",
       "\"Distinct\" would mean items of different kinds; array elements all share one type (and values may repeat)."
      ],
      [
       "An array can hold different types of datatypes",
       "One array has one declared type, so it cannot mix data types."
      ],
      [
       "None of the above",
       "The first choice is the lecture definition, so there is a right answer."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The array stores a fixed-size sequential collection of elements of the different type.",
     "o": [
      [
       "True",
       "Everything is right except the last words: one array is declared with one type for all its elements."
      ],
      [
       "False",
       "Correct. The elements are of the <b>same</b> type (L6, Introduction)."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    },
    {
     "q": "In the array called a, \"array element 4\" has a subscript of 3 and is actually the fourth element of the array a[3].",
     "o": [
      [
       "True",
       "The sentence describes \"the fourth element of the array\", not \"array element 4\". The two phrases differ by one place."
      ],
      [
       "False",
       "Correct. \"Array element 4\" has a subscript of <b>4</b> and is actually the fifth element, a[4]. The one with subscript 3 is \"the fourth element of the array\" (L6, the difference between the two phrases)."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    },
    {
     "q": "Which is an incorrect initialization?",
     "o": [
      [
       "char plant[] = \"Tree\";",
       "Double quotes add \\0 automatically ‡, so the array has 5 characters and is a correct string."
      ],
      [
       "char plant[] = {'T','R','E','E'};",
       "Correct. A text stored in a char array must end with the null character \\0 ‡. Choice B has the four letters only, so it is not a correct string and printing it reads past its end. All four lines do compile; B is the only one that does not make a proper string. Char strings are not explained in the current lectures."
      ],
      [
       "char plant[80] = \"Tree\";",
       "The array is larger than the text. That is allowed: the remaining elements become 0 (L6, Initializing Arrays)."
      ],
      [
       "char plant[] = {'T','R','E','E','\\0'};",
       "The null character is written by hand at the end, so this is a correct string ‡."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 7,
   "title": "Two-Dimensional Arrays",
   "notes": [
    {
     "h": "Multidimensional arrays",
     "table": [
      [
       "Figure",
       "Shape",
       "Elements",
       "Subscripts needed",
       "C++ form"
      ],
      [
       "1D: 7 2 9 10",
       "(4)",
       "4",
       "1",
       "<code>x[4]</code>"
      ],
      [
       "2D: 5.2 3.0 4.5 / 9.1 0.1 0.3",
       "(2, 3)",
       "2 × 3 = 6",
       "2",
       "<code>x[2][3]</code>"
      ],
      [
       "3D: a box of numbers",
       "(4, 3, 2)",
       "4 × 3 × 2 = 24",
       "3",
       "<code>x[4][3][2]</code>"
      ]
     ],
     "pts": [
      "C++ allows <b>multidimensional arrays</b>. The general form of the declaration is <code>type name[size1][size2]...[sizeN];</code>",
      "Arrays with <b>two or more dimensions</b> are known as multidimensional arrays, and they can have more than two dimensions.",
      "Example: <code>int threedim[3][3][3];</code> creates a three-dimensional 3 × 3 × 3 integer array. It has 3 × 3 × 3 = <b>27 elements</b>.",
      "<b>The 3D figure:</b> three tables placed one behind the other (Array 1, Array 2, Array 3), each with 3 rows and 3 columns. The number in a box is array, row, column: 231 means Array 2, Row 3, Column 1. The figure counts from 1, but <b>C++ subscripts count from 0</b>, so that box is <code>threedim[1][2][0]</code>.",
      "<b>The 1D, 2D and 3D figure:</b> each new dimension adds one more direction (axis) and one more subscript. See the table."
     ],
     "fig": [
      "cp-2d-box3"
     ],
     "figAt": {
      "cp-2d-box3": 3
     },
     "figH": {
      "cp-2d-box3": "Tap a box: from the figure's 231 to threedim[1][2][0]"
     }
    },
    {
     "h": "Two-dimensional arrays: rows and columns",
     "pts": [
      "The <b>simplest form</b> of the multidimensional array is the <b>two-dimensional array</b>.",
      "A two-dimensional array is a <b>list of one-dimensional arrays</b>. The lab says the same thing: it can be visualized as an <b>array of arrays</b>.",
      "It often represents <b>tables of values</b>: information arranged in <b>rows and columns</b>.",
      "An array with m rows and n columns is called an <b>m-by-n array</b>. It has m × n elements.",
      "<b>Declaration:</b> <code>type arrayName[x][y];</code> where <b>type</b> is any valid C++ data type, <b>arrayName</b> is a valid C++ identifier, <b>x</b> is the number of rows and <b>y</b> is the number of columns. The lab writes it as <code>dataType arrayName[row][column];</code>",
      "Examples: <code>int a[3][4];</code> is 3 rows, 4 columns, 12 elements. <code>double arr[4][2];</code> is 4 rows, 2 columns, 8 elements.",
      "All elements have the <b>same type</b>, because only one type is written in the declaration.",
      "Memory size = rows × columns × size of one element. <code>int a[3][4]</code> takes 12 × 4 = 48 bytes when an int is 4 bytes. ‡"
     ]
    },
    {
     "h": "Row and column subscripts",
     "table": [
      [
       "",
       "Column 0",
       "Column 1",
       "Column 2",
       "Column 3"
      ],
      [
       "Row 0",
       "<code>a[0][0]</code>",
       "<code>a[0][1]</code>",
       "<code>a[0][2]</code>",
       "<code>a[0][3]</code>"
      ],
      [
       "Row 1",
       "<code>a[1][0]</code>",
       "<code>a[1][1]</code>",
       "<code>a[1][2]</code>",
       "<code>a[1][3]</code>"
      ],
      [
       "Row 2",
       "<code>a[2][0]</code>",
       "<code>a[2][1]</code>",
       "<code>a[2][2]</code>",
       "<code>a[2][3]</code>"
      ]
     ],
     "pts": [
      "To identify one table element we must specify <b>two subscripts</b>. By convention, the <b>first identifies the row</b> and the <b>second identifies the column</b>.",
      "The table shows <code>int a[3][4];</code> (the lecture figure). In <code>a[2][1]</code>: <b>a</b> is the array name, <b>2</b> is the row subscript and <b>1</b> is the column subscript.",
      "Subscripts start at <b>0</b>. Rows are 0 to rows − 1 and columns are 0 to columns − 1, so the first element is <code>a[0][0]</code> and the <b>last is</b> <code>a[2][3]</code>, not <code>a[3][4]</code>.",
      "<code>cout &lt;&lt; a[0][1];</code> takes the <b>2nd element from the 1st row</b> of the array.",
      "The lab figure labels the rows Row1, Row2, ... and the columns Col1, Col2, ..., but the box at Row1, Col1 is <code>Arr[0][0]</code>. The \"nth row\" is row subscript n − 1.",
      "<b>You cannot access with commas:</b> <code>cout &lt;&lt; a(0, 1);</code> will try to <b>call a function a</b>, causing a syntax error. Our compiler says: <code>'a' cannot be used as a function</code>.",
      "<code>a[0, 1]</code> is wrong too: it does not mean row 0, column 1. Each subscript needs its own pair of brackets. ‡"
     ],
     "fig": [
      "cp-2d-index"
     ],
     "figAt": {
      "cp-2d-index": 2
     },
     "figH": {
      "cp-2d-index": "Choose the size, tap an element: which row, which column?"
     }
    },
    {
     "h": "Initializing a two-dimensional array",
     "pts": [
      "A multidimensional array can be <b>initialized in its declaration</b> much like a one-dimensional array, by specifying <b>bracketed values for each row</b>.",
      "<b>Full list:</b> <code>int b[2][2] = { {1, 2}, {3, 4} };</code> sets b[0][0] to 1, b[0][1] to 2, b[1][0] to 3 and b[1][1] to 4.",
      "<b>Missing values become 0:</b> <code>int b[2][2] = { {1}, {3, 4} };</code> sets b[0][0] to 1, <b>b[0][1] to 0</b>, b[1][0] to 3 and b[1][1] to 4.",
      "<b>3 rows of 4 columns:</b><pre>int a[3][4] = {\n  {0, 1, 2, 3},    // row 0\n  {4, 5, 6, 7},    // row 1\n  {8, 9, 10, 11}   // row 2\n};</pre>",
      "<b>The nested braces are optional.</b> They indicate the intended row. This is equivalent to the previous example, because the values fill the array <b>row by row</b>:<pre>int a[3][4] =\n  {0,1,2,3,4,5,6,7,8,9,10,11};</pre>",
      "Lab example, both forms give the same 4-by-2 array:<pre>int arr[4][2] = { {1234,56}, {1212,33},\n                  {1434,80}, {1312,78} };\nint arr[4][2] = { 1234,56, 1212,33,\n                  1434,80, 1312,78 };</pre>",
      "<b>With missing values the braces matter.</b> <code>int t[2][3] = { {1}, {2, 3} };</code> gives rows 1 0 0 and 2 3 0. <code>int t[2][3] = { 1, 2, 3 };</code> gives rows 1 2 3 and 0 0 0.",
      "<b>Too many values is a compilation error:</b> <code>int b[2][2] = { {1, 2, 3}, {4} };</code> gives \"too many initializers\".",
      "Only the <b>first</b> size may be left empty when there is an initializer list: <code>int b[][2] = { {1, 2}, {3, 4} };</code> is accepted, <code>int b[2][] = ...</code> is not. ‡"
     ],
     "fig": [
      "cp-2d-init"
     ],
     "figAt": {
      "cp-2d-init": 7
     },
     "figH": {
      "cp-2d-init": "Where does each value of the list go?"
     }
    },
    {
     "h": "Nested loops: visiting every element",
     "table": [
      [
       "Step",
       "i",
       "j",
       "Element",
       "Value"
      ],
      [
       "1",
       "0",
       "0",
       "<code>a[0][0]</code>",
       "4"
      ],
      [
       "2",
       "0",
       "1",
       "<code>a[0][1]</code>",
       "7"
      ],
      [
       "3",
       "0",
       "2",
       "<code>a[0][2]</code>",
       "1"
      ],
      [
       "4",
       "1",
       "0",
       "<code>a[1][0]</code>",
       "5"
      ],
      [
       "5",
       "1",
       "1",
       "<code>a[1][1]</code>",
       "2"
      ],
      [
       "6",
       "1",
       "2",
       "<code>a[1][2]</code>",
       "9"
      ]
     ],
     "pts": [
      "A 2D array needs <b>two nested for loops</b>: the outer loop (i) goes over the <b>rows</b>, the inner loop (j) goes over the <b>columns</b>.",
      "For each value of i, the inner loop runs completely. So the elements are visited row by row.",
      "<b>Lecture example</b>, an array with 5 rows and 2 columns, output each element:<pre>// array example\n#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  // 5 rows and 2 columns\n  int a[5][2] = { {0,0}, {1,2}, {2,4},\n                  {3,6}, {4,8} };\n  // output each element's value\n  for (int i = 0; i &lt; 5; i++)\n    for (int j = 0; j &lt; 2; j++) {\n      cout &lt;&lt; \"a[\" &lt;&lt; i &lt;&lt; \"][\" &lt;&lt; j &lt;&lt; \"]: \";\n      cout &lt;&lt; a[i][j] &lt;&lt; endl;\n    }\n  return 0;\n}</pre>",
      "<b>Output:</b><pre>a[0][0]: 0\na[0][1]: 0\na[1][0]: 1\na[1][1]: 2\na[2][0]: 2\na[2][1]: 4\na[3][0]: 3\na[3][1]: 6\na[4][0]: 4\na[4][1]: 8</pre>",
      "<b>Read the cout piece by piece:</b> <code>\"a[\"</code> then the value of i, then <code>\"][\"</code>, then the value of j, then <code>\"]: \"</code>. The text is in quotes; i and j are outside the quotes.",
      "<b>Index trace</b> (see the table): for <code>int a[2][3] = { {4, 7, 1}, {5, 2, 9} };</code> the inner statement runs 2 × 3 = 6 times. j goes back to 0 every time i changes."
     ],
     "fig": [
      "cp-2d-loop"
     ],
     "figAt": {
      "cp-2d-loop": 5
     },
     "figH": {
      "cp-2d-loop": "Run the two loops line by line"
     }
    },
    {
     "h": "Printing in rows and columns",
     "pts": [
      "<b>Lab example.</b> Create, initialize and print a 4-by-2 array as a table (going over all the elements is called <b>traversing</b> the array):<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int arr[4][2] = { {10,11}, {20,21},\n                    {30,31}, {40,41} };\n  cout &lt;&lt; \"Print 2-D Array : \\n\";\n  for (int i = 0; i &lt; 4; i++) {\n    for (int j = 0; j &lt; 2; j++)\n      cout &lt;&lt; arr[i][j] &lt;&lt; \"\\t\";\n    cout &lt;&lt; endl;   // after the inner loop\n  }\n  return 0;\n}</pre>",
      "<b>Output:</b><pre>Print 2-D Array :\n10      11\n20      21\n30      31\n40      41</pre>",
      "<code>\"\\t\"</code> after each element makes the columns line up. <code>cout &lt;&lt; endl;</code> comes <b>after the inner loop</b>, so a new line starts only when a row is finished.",
      "<b>Where you put endl changes the output.</b> For { {1, 2}, {3, 4} }: inside the inner loop, every element is on its own line; after the inner loop, you get 2 lines (1 2 and 3 4); with no endl, everything is on one line.",
      "The outer loop needs <b>braces { }</b> here, because it contains two statements: the inner loop and the <code>cout &lt;&lt; endl;</code>"
     ],
     "fig": [
      "cp-2d-endl"
     ],
     "figAt": {
      "cp-2d-endl": 3
     },
     "figH": {
      "cp-2d-endl": "One endl, three places, three outputs"
     }
    },
    {
     "h": "Reading from the user (Lab 7, Example 1)",
     "pts": [
      "<b>Task:</b> take inputs from the user and store them in an array. Use the same two loops with <code>cin &gt;&gt; num[i][j];</code>",
      "<b>Correct program:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int num[2][2];\n  cout &lt;&lt; \"2-D Array Input: \" &lt;&lt; endl;\n  // store input from user to array\n  for (int i = 0; i &lt; 2; i++) {\n    for (int j = 0; j &lt; 2; j++) {\n      cout &lt;&lt; \"num[\" &lt;&lt; i &lt;&lt; \"][\"\n           &lt;&lt; j &lt;&lt; \"] = \";\n      cin &gt;&gt; num[i][j];\n    }\n  }\n  cout &lt;&lt; \"The 2-D Array: \" &lt;&lt; endl;\n  // print array elements\n  for (int n = 0; n &lt; 2; n++) {\n    for (int j = 0; j &lt; 2; j++)\n      cout &lt;&lt; \"\\t\" &lt;&lt; num[n][j];\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre>",
      "<b>Run</b> (the user types 1, 12, 20, 40):<pre>2-D Array Input:\nnum[0][0] = 1\nnum[0][1] = 12\nnum[1][0] = 20\nnum[1][1] = 40\nThe 2-D Array:\n        1       12\n        20      40</pre>",
      "<b>Errors on the lab slide ‡</b>: the quote after <code>num[</code> is missing in the prompt; <code>n++ {</code> misses the closing <code>)</code>; a closing brace is missing; endl is inside the inner loop, which would print each element on its own line and not the 2-by-2 table shown. The sample run also writes num[0][1] twice: the last one is <b>num[1][1]</b>."
     ]
    },
    {
     "h": "Adding two matrices",
     "pts": [
      "<b>Rule:</b> both matrices must have the <b>same size</b>, and each result is the sum of the two elements in the <b>same position</b>: <code>C[i][j] = A[i][j] + B[i][j];</code>",
      "<b>Lecture program</b> for two 3-by-5 integer matrices:<pre>// adding two matrices\n#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int A[3][5], B[3][5], C[3][5];\n  for (int i = 0; i &lt; 3; i++)\n    for (int j = 0; j &lt; 5; j++)\n      cin &gt;&gt; A[i][j];\n  for (int i = 0; i &lt; 3; i++)\n    for (int j = 0; j &lt; 5; j++)\n      cin &gt;&gt; B[i][j];\n  for (int i = 0; i &lt; 3; i++) {\n    for (int j = 0; j &lt; 5; j++) {\n      C[i][j] = A[i][j] + B[i][j];\n      cout &lt;&lt; C[i][j] &lt;&lt; \"\\t\";\n    }\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre>",
      "<b>Run</b> with A = 1 to 15 and B = 10, 20, ..., 150 entered row by row:<pre>11      22      33      44      55\n66      77      88      99      110\n121     132     143     154     165</pre>Check: C[1][2] = A[1][2] + B[1][2] = 8 + 80 = 88.",
      "The slide prints <code>cout &lt;&lt; C[i][j];</code> with no space and no endl, so all 15 numbers would be stuck together. We added <code>\"\\t\"</code> and <code>endl</code>. The slides also use <code>void main</code>; standard C++ needs <code>int main</code>. ‡",
      "<b>Lab 7, Example 2:</b> sum two 2D arrays whose <b>size comes from the user</b>. The arrays are declared 5 by 5 (the maximum), and the loops stop at r and c, not at 5:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int m1[5][5], m2[5][5], m3[5][5];\n  int i, j, r, c;\n  cout &lt;&lt; \"Rows (max 5): \";\n  cin &gt;&gt; r;\n  cout &lt;&lt; \"Columns (max 5): \";\n  cin &gt;&gt; c;\n  cout &lt;&lt; \"1st Matrix Input:\\n\";\n  for (i = 0; i &lt; r; i++)\n    for (j = 0; j &lt; c; j++) {\n      cout &lt;&lt; \"matrix1[\" &lt;&lt; i &lt;&lt; \"][\"\n           &lt;&lt; j &lt;&lt; \"]= \";\n      cin &gt;&gt; m1[i][j];\n    }\n  cout &lt;&lt; \"2nd Matrix Input:\\n\";\n  for (i = 0; i &lt; r; i++)\n    for (j = 0; j &lt; c; j++) {\n      cout &lt;&lt; \"matrix2[\" &lt;&lt; i &lt;&lt; \"][\"\n           &lt;&lt; j &lt;&lt; \"]= \";\n      cin &gt;&gt; m2[i][j];\n    }\n  cout &lt;&lt; \"Adding Matrices...\\n\";\n  for (i = 0; i &lt; r; i++)\n    for (j = 0; j &lt; c; j++)\n      m3[i][j] = m1[i][j] + m2[i][j];\n  cout &lt;&lt; \"The resultant Matrix is:\\n\";\n  for (i = 0; i &lt; r; i++) {\n    for (j = 0; j &lt; c; j++)\n      cout &lt;&lt; \"\\t\" &lt;&lt; m3[i][j];\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre>",
      "<b>Run</b> with 2 rows, 2 columns and every element = 1:<pre>Adding Matrices...\nThe resultant Matrix is:\n        2       2\n        2       2</pre>If the user enters more than 5 the loops go outside the arrays, so a safe program checks r and c first. ‡"
     ],
     "fig": [
      "cp-mat-add"
     ],
     "figAt": {
      "cp-mat-add": 2
     },
     "figH": {
      "cp-mat-add": "Adding: same position, same position, result"
     }
    },
    {
     "h": "Multiplying two matrices",
     "pts": [
      "<b>Rule:</b> A (n × m) times B (m × k) gives C (<b>n × k</b>). The number of <b>columns of A must equal the number of rows of B</b>.",
      "C[i][j] = <b>row i of A times column j of B</b>: multiply the pairs and add them. It is <b>not</b> multiplying the elements in the same position.",
      "<b>Worked example.</b> A is 2 × 3, B is 3 × 2, so C is 2 × 2:<pre>A = 1 2 3     B =  7  8\n    4 5 6          9 10\n                  11 12\n\nC[0][0] = 1*7 + 2*9 + 3*11 = 58\nC[0][1] = 1*8 + 2*10 + 3*12 = 64\nC[1][0] = 4*7 + 5*9 + 6*11 = 139\nC[1][1] = 4*8 + 5*10 + 6*12 = 154</pre>",
      "<b>Three nested loops:</b> i over the rows of A, j over the columns of B, and k over the shared size. k is the column in A and the row in B: <code>A[i][k] * B[k][j]</code>.",
      "<b>Lecture program (corrected)</b>, A is 4 × 5, B is 5 × 7, C is 4 × 7:<pre>// multiply two matrices\n#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  float A[4][5], B[5][7], C[4][7];\n  for (int i = 0; i &lt; 4; i++)\n    for (int j = 0; j &lt; 5; j++)\n      cin &gt;&gt; A[i][j];\n  for (int i = 0; i &lt; 5; i++)\n    for (int j = 0; j &lt; 7; j++)\n      cin &gt;&gt; B[i][j];\n  for (int i = 0; i &lt; 4; i++) {\n    for (int j = 0; j &lt; 7; j++) {\n      C[i][j] = 0;\n      for (int k = 0; k &lt; 5; k++)   // k++\n        C[i][j] = C[i][j]\n                + A[i][k] * B[k][j];\n      cout &lt;&lt; C[i][j] &lt;&lt; \"\\t\";\n    }\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre>",
      "<b>Trace of k for C[0][0]</b> in the worked example: start 0; k = 0 adds 1*7, sum 7; k = 1 adds 2*9, sum 25; k = 2 adds 3*11, sum 58.",
      "<code>C[i][j] = 0;</code> must come <b>before the k loop</b>, inside the j loop. Without it the sum starts from a garbage value.",
      "<b>Error on the slide ‡</b>: the third loop is written <code>for (int k = 0; k &lt; 5; j++)</code>. It must be <b>k++</b>. With j++, k stays 0, the condition k &lt; 5 is always true and the loop does not end, while j runs outside the arrays. The slide also never prints C, and its comment says \"add\" instead of \"multiply\".",
      "<b>General version (Sheet 4):</b> read n, m and k from the user. The loop variable is called x here because k is a size:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int A[10][10], B[10][10], C[10][10];\n  int n, m, k;\n  cout &lt;&lt; \"Enter n, m, k (max 10): \";\n  cin &gt;&gt; n &gt;&gt; m &gt;&gt; k;\n  cout &lt;&lt; \"First array:\\n\";\n  for (int i = 0; i &lt; n; i++)\n    for (int j = 0; j &lt; m; j++)\n      cin &gt;&gt; A[i][j];\n  cout &lt;&lt; \"Second array:\\n\";\n  for (int i = 0; i &lt; m; i++)\n    for (int j = 0; j &lt; k; j++)\n      cin &gt;&gt; B[i][j];\n  cout &lt;&lt; \"Product:\\n\";\n  for (int i = 0; i &lt; n; i++) {\n    for (int j = 0; j &lt; k; j++) {\n      C[i][j] = 0;\n      for (int x = 0; x &lt; m; x++)\n        C[i][j] += A[i][x] * B[x][j];\n      cout &lt;&lt; C[i][j] &lt;&lt; \"\\t\";\n    }\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre>"
     ],
     "fig": [
      "cp-mat-mul"
     ],
     "figAt": {
      "cp-mat-mul": 5
     },
     "figH": {
      "cp-mat-mul": "Multiplying: a row of A meets a column of B"
     }
    },
    {
     "h": "Sum of all the elements",
     "pts": [
      "<b>Lecture program:</b> read a 5 × 5 array and sum its elements:<pre>// reads an array (5*5), sums its elements\n#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int X[5][5];\n  int total = 0;\n  for (int i = 0; i &lt; 5; i++)\n    for (int j = 0; j &lt; 5; j++)\n      cin &gt;&gt; X[i][j];\n  for (int i = 0; i &lt; 5; i++)\n    for (int j = 0; j &lt; 5; j++)\n      total = total + X[i][j];\n  cout &lt;&lt; \"The summation of the array\"\n       &lt;&lt; \" elements is \" &lt;&lt; total &lt;&lt; endl;\n  return 0;\n}</pre>",
      "<b>Run</b> with 1 to 25: <pre>The summation of the array elements is 325</pre>Check: 25 × 26 / 2 = 325.",
      "<code>total</code> must start at <b>0</b>, before the loops. The sum goes in the inner loop. The cout goes after both loops, so the answer is printed once.",
      "<b>Trace</b> for { {4, 7, 1}, {5, 2, 9} }: total = 0, 4, 11, 12, 17, 19, <b>28</b>.",
      "<b>Same idea, sum of each row</b> (Lab 7, Example 4 does it for 3 students): set the sum back to 0 at the start of every row, and print it after the inner loop:<pre>for (int i = 0; i &lt; 2; i++) {\n  int rowSum = 0;\n  for (int j = 0; j &lt; 3; j++)\n    rowSum += a[i][j];\n  cout &lt;&lt; rowSum &lt;&lt; endl;   // 12 then 16\n}</pre>"
     ],
     "fig": [
      "cp-2d-sum"
     ],
     "figAt": {
      "cp-2d-sum": 4
     },
     "figH": {
      "cp-2d-sum": "Sum of all, or sum of each row: where does the 0 go?"
     }
    },
    {
     "h": "Sum of the diagonal elements",
     "pts": [
      "The <b>diagonal</b> elements are the ones whose <b>row subscript equals the column subscript</b>: X[0][0], X[1][1], X[2][2], X[3][3], X[4][4].",
      "<b>Lecture program</b> (also Sheet 5):<pre>// reads an array (5*5), sums its diagonal\n#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int X[5][5];\n  int sumdiagonal = 0;\n  for (int i = 0; i &lt; 5; i++)\n    for (int j = 0; j &lt; 5; j++)\n      cin &gt;&gt; X[i][j];\n  for (int i = 0; i &lt; 5; i++)\n    for (int j = 0; j &lt; 5; j++)\n      if (i == j)\n        sumdiagonal = sumdiagonal + X[i][j];\n  cout &lt;&lt; \"The summation of the diagonal\"\n       &lt;&lt; \" elements is \" &lt;&lt; sumdiagonal;\n  return 0;\n}</pre>",
      "<b>Run</b> with 1 to 25 entered row by row: 1 + 7 + 13 + 19 + 25 = <b>65</b>.",
      "The test must be <b>==</b> (two signs, no space between them). <code>if (i = j)</code> assigns j to i and damages the outer loop counter. The slide shows a space between the two signs; that does not compile. ‡",
      "<b>Shorter:</b> one loop is enough, because both subscripts are the same: <code>for (int i = 0; i &lt; 5; i++) sumdiagonal += X[i][i];</code>",
      "<b>Output question style:</b> if every element is <code>a[i][j] = i + j</code> then <code>a[i][i]</code> is i + i = 2i. For a 4 × 4 array, printing the diagonal with no spaces gives <b>0246</b>.",
      "<b>The other diagonal ‡</b> (top right to bottom left) of an N × N array has <b>i + j == N − 1</b>. For 5 × 5 that is i + j == 4."
     ],
     "fig": [
      "cp-2d-diag"
     ],
     "figAt": {
      "cp-2d-diag": 6
     },
     "figH": {
      "cp-2d-diag": "Walk down the diagonal of a 5 by 5 array"
     }
    },
    {
     "h": "Worked question: the array table (Sheet 6)",
     "pts": [
      "<b>a. Declare</b> an integer array with 3 rows and 3 columns, where the constant arraySize is 3: <code>int table[arraySize][arraySize];</code>",
      "<b>b. How many elements?</b> 3 × 3 = <b>9</b>.",
      "<b>c. Set each element to the sum of its subscripts:</b><pre>for (i = 0; i &lt; arraySize; i++)\n  for (j = 0; j &lt; arraySize; j++)\n    table[i][j] = i + j;</pre>The rows become 0 1 2, then 1 2 3, then 2 3 4.",
      "<b>d. Print in tabular format</b>, with the array initialized as { { 1, 8 }, { 2, 4, 6 }, { 5 } }:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  const int arraySize = 3;\n  int table[arraySize][arraySize] =\n      { { 1, 8 }, { 2, 4, 6 }, { 5 } };\n  int i, j;\n  for (i = 0; i &lt; arraySize; i++) {\n    for (j = 0; j &lt; arraySize; j++)\n      cout &lt;&lt; table[i][j] &lt;&lt; \"\\t\";\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre>",
      "<b>Output:</b><pre>1       8       0\n2       4       6\n5       0       0</pre>Row 0 has two values, so its last element is 0. Row 2 has one value, so its last two are 0."
     ]
    },
    {
     "h": "Lab assignment: +, -, * or / on two arrays",
     "pts": [
      "<b>Task (Lab 7):</b> the user enters integers in FirstArray[3][3] and SecondArray[3][3], then a mathematical operator (+, -, *, /). Do that operation between the two arrays.",
      "<b>Our solution</b> works element by element with a switch (Lecture 4):<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int FirstArray[3][3], SecondArray[3][3];\n  char op;\n  cout &lt;&lt; \"First array (9 integers):\\n\";\n  for (int i = 0; i &lt; 3; i++)\n    for (int j = 0; j &lt; 3; j++)\n      cin &gt;&gt; FirstArray[i][j];\n  cout &lt;&lt; \"Second array (9 integers):\\n\";\n  for (int i = 0; i &lt; 3; i++)\n    for (int j = 0; j &lt; 3; j++)\n      cin &gt;&gt; SecondArray[i][j];\n  cout &lt;&lt; \"Operator (+, -, *, /): \";\n  cin &gt;&gt; op;\n  for (int i = 0; i &lt; 3; i++) {\n    for (int j = 0; j &lt; 3; j++) {\n      int a = FirstArray[i][j];\n      int b = SecondArray[i][j];\n      switch (op) {\n        case '+': cout &lt;&lt; a + b; break;\n        case '-': cout &lt;&lt; a - b; break;\n        case '*': cout &lt;&lt; a * b; break;\n        case '/':\n          if (b != 0) cout &lt;&lt; (double)a / b;\n          else cout &lt;&lt; \"div by 0\";\n          break;\n        default: cout &lt;&lt; \"wrong operator\";\n      }\n      cout &lt;&lt; \"\\t\";\n    }\n    cout &lt;&lt; endl;\n  }\n  return 0;\n}</pre>",
      "<b>Runs</b> with First = 1 to 9 and every element of Second = 2:<pre>+ :  3 4 5 / 6 7 8 / 9 10 11\n- : -1 0 1 / 2 3 4 / 5 6 7\n* :  2 4 6 / 8 10 12 / 14 16 18\n/ :  0.5 1 1.5 / 2 2.5 3 / 3.5 4 4.5</pre>(the / between groups separates the rows)",
      "<code>(double)a / b</code> is needed because int / int drops the fraction (1 / 2 would give 0). Dividing by 0 is checked first.",
      "For \"*\" the task does not say which kind. This is element by element; if you are asked for <b>matrix multiplication</b>, use the three loops with k."
     ]
    },
    {
     "h": "Find the error: practice",
     "table": [
      [
       "Wrong",
       "What is wrong",
       "Correct"
      ],
      [
       "<code>int a[3,4];</code>",
       "A comma inside one pair of brackets",
       "<code>int a[3][4];</code>"
      ],
      [
       "<code>cout &lt;&lt; a(0,1);</code>",
       "Round brackets call a function",
       "<code>cout &lt;&lt; a[0][1];</code>"
      ],
      [
       "<code>int b[2][2] = {{1,2},{3,4},{5}};</code>",
       "Three rows of values for 2 rows",
       "<code>int b[3][2] = {{1,2},{3,4},{5}};</code>"
      ],
      [
       "<code>int m[2][5]; i &lt; 5; j &lt; 2</code>",
       "Loop limits are swapped",
       "<code>i &lt; 2</code> for rows, <code>j &lt; 5</code> for columns"
      ],
      [
       "<code>for (i = 0; i &lt;= 3; i++)</code>",
       "With 3 rows, row 3 does not exist",
       "<code>for (i = 0; i &lt; 3; i++)</code>"
      ],
      [
       "<code>for (k = 0; k &lt; 5; j++)</code>",
       "k never changes, the loop does not end",
       "<code>for (k = 0; k &lt; 5; k++)</code>"
      ],
      [
       "<code>if (i = j)</code>",
       "Assignment, not comparison",
       "<code>if (i == j)</code>"
      ]
     ],
     "pts": [
      "The table lists the typical mistakes with 2D arrays. Cover the last two columns and try first.",
      "<b>Quick check, in this order:</b> (1) brackets: two pairs, no comma; (2) number of values against the size; (3) i with rows and j with columns; (4) &lt; and not &lt;=; (5) each loop increases its own variable; (6) == in the if; (7) place of endl and braces.",
      "<b>Going outside the array</b> (rows 3 and up in a 3-row array) is usually <b>not</b> reported by the compiler. The program runs and shows wrong values or crashes. ‡"
     ],
     "fig": [
      "cp-2d-limits"
     ],
     "figAt": {
      "cp-2d-limits": 2
     },
     "figH": {
      "cp-2d-limits": "Wrong loop limits: watch the loop leave the array"
     }
    },
    {
     "h": "Lab 7, Examples 3 and 4: the maximum, and the sum of each row",
     "pts": [
      "<b>Example 3: maximum of a 2 × 3 array.</b> Start <code>max</code> from the first element <code>arr[0][0]</code>, then compare every element.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int arr[2][3];\n  for (int i = 0; i &lt; 2; i++) {\n    cout &lt;&lt; \"Row \" &lt;&lt; i &lt;&lt; \" Data \\n\";\n    for (int j = 0; j &lt; 3; j++)\n      cin &gt;&gt; arr[i][j];\n  }\n  int max = arr[0][0];\n  for (int i = 0; i &lt; 2; i++)\n    for (int j = 0; j &lt; 3; j++)\n      if (max &lt; arr[i][j])\n        max = arr[i][j];\n  cout &lt;&lt; \"Max number of Array = \"\n       &lt;&lt; max;\n  return 0;\n}</pre><b>Run</b> with 1 2 3 and 10 100 4: <code>Max number of Array = 100</code>.",
      "For the <b>minimum</b>, change only the comparison: <code>if (min &gt; arr[i][j])</code>.",
      "<b>Example 4: sum of each row of a 3 × 5 array</b> (3 students, 5 marks each).<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  int arr[3][5];\n  int sum = 0;\n  for (int i = 0; i &lt; 3; i++) {\n    cout &lt;&lt; \"Student \" &lt;&lt; i + 1\n         &lt;&lt; \" Data \\n\";\n    for (int j = 0; j &lt; 5; j++)\n      cin &gt;&gt; arr[i][j];\n  }\n  for (int i = 0; i &lt; 3; i++) {\n    for (int j = 0; j &lt; 5; j++)\n      sum += arr[i][j];\n    cout &lt;&lt; \"Marks of Student \"\n         &lt;&lt; i + 1 &lt;&lt; \" = \"\n         &lt;&lt; sum &lt;&lt; endl;\n    sum = 0;\n  }\n  return 0;\n}</pre><b>Run</b> with the lab's marks: 280, 411 and 434 (table).",
      "<b>The line that matters is <code>sum = 0;</code></b> after each row is printed. Without it the second student would get 280 + 411 = 691.",
      "The cout is inside the outer loop and after the inner loop, so it runs once for each row. For the sum of each <b>column</b>, make j the outer loop and i the inner one."
     ],
     "table": [
      [
       "Student",
       "Marks",
       "Sum"
      ],
      [
       "1",
       "100, 30, 50, 90, 10",
       "280"
      ],
      [
       "2",
       "71, 95, 80, 65, 100",
       "411"
      ],
      [
       "3",
       "73, 84, 83, 94, 100",
       "434"
      ]
     ]
    },
    {
     "h": "From the lecture notes book: a 2D array as one line, struct, union and enum",
     "pts": [
      "This part is only in the lecture notes book, not in the slides, and none of our papers asks about it. Know the definitions.",
      "<b>A 2D array can be written as a 1D array:</b> <code>int jimmy[3][5]</code> holds the same as <code>int jimmy[15]</code>, and element <code>[n][m]</code> is at index <b>n × WIDTH + m</b>. So [1][3] is at 1 × 5 + 3 = 8.",
      "<code>#define WIDTH 5</code> gives a name to a fixed value (no = and no semicolon). To enlarge the array you change one line only.",
      "Memory grows quickly with every dimension: <code>char century[100][365][24][60][60];</code> needs 3,153,600,000 bytes, more than 3 gigabytes.",
      "<b>struct</b>: a group of data elements under one name. The elements (<b>members</b>) can have <b>different types</b>, unlike an array. The struct name becomes a new type, and a member is reached with a <b>dot</b>: <code>object.member</code>.",
      "<b>Array of structures</b>, passed one by one to a function (shortened from the book):<pre>#include &lt;iostream&gt;\n#include &lt;string&gt;\nusing namespace std;\nstruct movie {\n  string title;\n  int year;\n};\nvoid printmovie(movie m) {\n  cout &lt;&lt; m.title &lt;&lt; \" (\"\n       &lt;&lt; m.year &lt;&lt; \")\" &lt;&lt; endl;\n}\nint main() {\n  movie films[2];\n  films[0].title = \"Alien\";\n  films[0].year = 1979;\n  films[1].title = \"Matrix\";\n  films[1].year = 1999;\n  for (int n = 0; n &lt; 2; n++)\n    printmovie(films[n]);\n  return 0;\n}</pre><b>Output:</b><pre>Alien (1979)\nMatrix (1999)</pre>",
      "<b>union</b>: written like a struct, but all the members share the <b>same place in memory</b>. Its size is the size of the largest member, and changing one member affects the others, so it keeps only one value at a time.<pre>union mytypes {\n  char c;\n  int i;\n  float f;\n};</pre>",
      "<b>enum</b>: a new type whose possible values are a list of names. The names are numbered from <b>0</b>, each one more than the one before, unless you give a number:<pre>enum colors {black, blue, green};\n// 0, 1, 2\nenum months {january = 1, february,\n             march};\n// 1, 2, 3</pre>"
     ],
     "table": [
      [
       "",
       "struct",
       "union",
       "enum"
      ],
      [
       "Holds",
       "Members of different types",
       "Members of different types",
       "One value from a list of names"
      ],
      [
       "Memory",
       "A place for each member",
       "One shared place, as big as the largest member",
       "An integer value"
      ],
      [
       "Example",
       "<code>apple.price</code>",
       "<code>u.i</code>",
       "<code>c = green;</code>"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Multidimensional array",
     "An array with two or more dimensions. General form: type name[size1][size2]...[sizeN];"
    ],
    [
     "Two-dimensional array",
     "The simplest form of the multidimensional array: a list of one-dimensional arrays (an array of arrays). It often represents tables of values arranged in rows and columns."
    ],
    [
     "m-by-n array",
     "An array with m rows and n columns. It has m x n elements."
    ],
    [
     "Declare a 2D array",
     "type arrayName[x][y]; where x = number of rows and y = number of columns. Example: int a[3][4];"
    ],
    [
     "What do the two subscripts mean?",
     "The first identifies the element's row, the second identifies the element's column."
    ],
    [
     "First and last element of int a[3][4]",
     "First: a[0][0]. Last: a[2][3]. Subscripts go from 0 to size - 1 in each dimension."
    ],
    [
     "cout << a[0][1];",
     "Prints the 2nd element from the 1st row of the array."
    ],
    [
     "Why is a(0, 1) wrong?",
     "It cannot be accessed with commas: C++ tries to call a function a, causing a syntax error. Write a[0][1]."
    ],
    [
     "int b[2][2] = { {1}, {3, 4} };",
     "Row 0 is 1 0 and row 1 is 3 4. The missing value becomes 0."
    ],
    [
     "Are the inner braces needed in a 2D initializer?",
     "No, they are optional. Without them the values fill the array row by row."
    ],
    [
     "int threedim[3][3][3]; has how many elements?",
     "3 x 3 x 3 = 27 integers, and each one needs three subscripts."
    ],
    [
     "Loops needed for a 2D array",
     "Two nested loops: the outer one (i) over the rows, the inner one (j) over the columns."
    ],
    [
     "Print a 2D array as a table",
     "Print each element followed by \"\\t\" in the inner loop, then cout << endl; after the inner loop."
    ],
    [
     "Matrix addition",
     "Same size matrices, two loops: C[i][j] = A[i][j] + B[i][j];"
    ],
    [
     "When can A be multiplied by B?",
     "When the columns of A equal the rows of B. (n x m) times (m x k) gives n x k."
    ],
    [
     "Matrix multiplication statement",
     "C[i][j] = 0; then in the k loop: C[i][j] = C[i][j] + A[i][k] * B[k][j];"
    ],
    [
     "Sum of all elements",
     "total = 0 before the loops, then total = total + X[i][j]; inside two nested loops."
    ],
    [
     "Diagonal elements",
     "Elements whose row equals their column: if (i == j). With one loop: sum += X[i][i];"
    ],
    [
     "What is a struct?",
     "A group of data elements under one name. The members can have different types, and each is reached with a dot: apple.price."
    ],
    [
     "What is a union?",
     "Like a struct, but all the members share the same place in memory. Its size is that of the largest member, and it keeps one value at a time."
    ],
    [
     "What is an enum?",
     "A type whose values are a list of names. They are numbered 0, 1, 2, ... unless a number is given: {january = 1, february} gives 1, 2."
    ]
   ],
   "qa": [
    [
     "Write a program that reads two arrays (n*m), (m*k) from the user and multiply them.",
     "The result has size n x k. Three loops are needed: i for the rows of A, j for the columns of B and x for the shared size m.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  int A[10][10], B[10][10], C[10][10];\n  int n, m, k;\n  cout << \"Enter n, m, k (max 10): \";\n  cin >> n >> m >> k;\n  cout << \"First array:\\n\";\n  for (int i = 0; i < n; i++)\n    for (int j = 0; j < m; j++)\n      cin >> A[i][j];\n  cout << \"Second array:\\n\";\n  for (int i = 0; i < m; i++)\n    for (int j = 0; j < k; j++)\n      cin >> B[i][j];\n  cout << \"Product:\\n\";\n  for (int i = 0; i < n; i++) {\n    for (int j = 0; j < k; j++) {\n      C[i][j] = 0;\n      for (int x = 0; x < m; x++)\n        C[i][j] += A[i][x] * B[x][j];\n      cout << C[i][j] << \"\\t\";\n    }\n    cout << endl;\n  }\n  return 0;\n}\n\nRun with n = 2, m = 3, k = 2, first array 1 to 6 and second array 7 to 12:\n58   64\n139  154",
     "Sheet 4"
    ],
    [
     "Write a program that reads an array (5*5) from the user and sum its diagonal elements.",
     "The diagonal elements have equal subscripts, so test i == j.\n\n// reads an array (5*5), sums its diagonal\n#include <iostream>\nusing namespace std;\nint main() {\n  int X[5][5];\n  int sumdiagonal = 0;\n  for (int i = 0; i < 5; i++)\n    for (int j = 0; j < 5; j++)\n      cin >> X[i][j];\n  for (int i = 0; i < 5; i++)\n    for (int j = 0; j < 5; j++)\n      if (i == j)\n        sumdiagonal = sumdiagonal + X[i][j];\n  cout << \"The summation of the diagonal\"\n       << \" elements is \" << sumdiagonal;\n  return 0;\n}\n\nRun with 1 to 25: 1 + 7 + 13 + 19 + 25 = 65.\nThe second pair of loops can be one loop: for (int i = 0; i < 5; i++) sumdiagonal += X[i][i];",
     "Sheet 5"
    ],
    [
     "Answer the following questions regarding an array called table: (a) declare it as an integer array with 3 rows and 3 columns, using the constant arraySize = 3; (b) how many elements does it contain? (c) use a for statement to initialize each element to the sum of its subscripts; (d) print it in tabular format when it was initialized with { { 1, 8 }, { 2, 4, 6 }, { 5 } }, and show the output.",
     "a. int table[arraySize][arraySize];\n\nb. 3 x 3 = 9 elements.\n\nc.\nfor (i = 0; i < arraySize; i++)\n  for (j = 0; j < arraySize; j++)\n    table[i][j] = i + j;\n\nd.\nfor (i = 0; i < arraySize; i++) {\n  for (j = 0; j < arraySize; j++)\n    cout << table[i][j] << \"\\t\";\n  cout << endl;\n}\n\nOutput:\n1  8  0\n2  4  6\n5  0  0\nThe missing values are 0.",
     "Sheet 6"
    ],
    [
     "Write a program that multiplies two dimensional arrays. Both arrays have the same number of rows and columns.",
     "Both arrays are N x N, so the product is N x N too and all three loops stop at N.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  const int N = 3;\n  int A[N][N], B[N][N], C[N][N];\n  cout << \"First array (N*N):\\n\";\n  for (int i = 0; i < N; i++)\n    for (int j = 0; j < N; j++)\n      cin >> A[i][j];\n  cout << \"Second array (N*N):\\n\";\n  for (int i = 0; i < N; i++)\n    for (int j = 0; j < N; j++)\n      cin >> B[i][j];\n  cout << \"Product:\\n\";\n  for (int i = 0; i < N; i++) {\n    for (int j = 0; j < N; j++) {\n      C[i][j] = 0;\n      for (int k = 0; k < N; k++)\n        C[i][j] += A[i][k] * B[k][j];\n      cout << C[i][j] << \"\\t\";\n    }\n    cout << endl;\n  }\n  return 0;\n}\n\nRun with first = 1 to 9 and second = 9 down to 1:\n30   24   18\n84   69   54\n138  114  90",
     "Sheet 8"
    ],
    [
     "Allow the user to enter integers in two 2-D arrays, FirstArray[3][3] and SecondArray[3][3], then enter a mathematical operator (+, -, *, /). According to the operator, make the operation between the two arrays.",
     "Read both arrays with nested loops, read the operator as a char, then use a switch for every pair of elements in the same position.\n\n#include <iostream>\nusing namespace std;\nint main() {\n  int FirstArray[3][3], SecondArray[3][3];\n  char op;\n  cout << \"First array (9 integers):\\n\";\n  for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++)\n      cin >> FirstArray[i][j];\n  cout << \"Second array (9 integers):\\n\";\n  for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++)\n      cin >> SecondArray[i][j];\n  cout << \"Operator (+, -, *, /): \";\n  cin >> op;\n  for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n      int a = FirstArray[i][j];\n      int b = SecondArray[i][j];\n      switch (op) {\n        case '+': cout << a + b; break;\n        case '-': cout << a - b; break;\n        case '*': cout << a * b; break;\n        case '/':\n          if (b != 0) cout << (double)a / b;\n          else cout << \"div by 0\";\n          break;\n        default: cout << \"wrong operator\";\n      }\n      cout << \"\\t\";\n    }\n    cout << endl;\n  }\n  return 0;\n}\n\nRun with first = 1 to 9, every element of second = 2 and the operator *:\n2   4   6\n8   10  12\n14  16  18",
     "Lab sheet 7"
    ],
    [
     "What is a two-dimensional array? How is it declared and how is an element accessed? Give an example.",
     "It is the simplest form of the multidimensional array: a list of one-dimensional arrays, often used for tables of values arranged in rows and columns.\nDeclaration: type arrayName[x][y]; where x is the number of rows and y is the number of columns. Example: int a[3][4]; is a 3-by-4 array with 12 elements.\nAccess: use two subscripts, row then column, both starting from 0. a[0][1] is the 2nd element of the 1st row. a(0, 1) is wrong because it tries to call a function a."
    ],
    [
     "Show three ways to initialize a 2D array in its declaration, and the array each one gives.",
     "1. A full list for each row: int b[2][2] = { {1, 2}, {3, 4} }; gives rows 1 2 and 3 4.\n2. Lists with missing values: int b[2][2] = { {1}, {3, 4} }; gives rows 1 0 and 3 4, because missing values become 0.\n3. No inner braces: int b[2][2] = {1, 2, 3, 4}; gives rows 1 2 and 3 4, because the values fill the array row by row."
    ],
    [
     "Find and correct the errors in this code, which should multiply A[4][5] by B[5][7]:\nfor (int i = 0; i < 4; i++)\n  for (int j = 0; j < 7; j++) {\n    for (int k = 0; k < 5; j++)\n      C[i][j] = A[i][k] * B[j][k];\n  }",
     "Four errors:\n1. C[i][j] is not set to 0. Add C[i][j] = 0; before the k loop.\n2. The k loop increases j. Write k++, otherwise the loop does not end.\n3. The products are not added. Write C[i][j] = C[i][j] + ...\n4. The subscripts of B are reversed. Write B[k][j].\n\nCorrect:\nfor (int i = 0; i < 4; i++)\n  for (int j = 0; j < 7; j++) {\n    C[i][j] = 0;\n    for (int k = 0; k < 5; k++)\n      C[i][j] = C[i][j] + A[i][k] * B[k][j];\n  }"
    ],
    [
     "Compare adding two matrices with multiplying two matrices in C++.",
     "Addition: both matrices have the same size; the result has that size too; two nested loops; C[i][j] = A[i][j] + B[i][j].\nMultiplication: the columns of A equal the rows of B; (n x m) times (m x k) gives n x k; three nested loops; C[i][j] starts at 0 and collects A[i][k] * B[k][j] for every k."
    ]
   ],
   "quiz": [
    {
     "q": "Answer the following questions regarding an array called table: declare the array to be an integer array and to have 3 rows and 3 columns. Assume that the constant variable arraySize has been defined to be 3.",
     "o": [
      [
       "<code>int table[arraySize, arraySize];</code>",
       "Both sizes are inside one pair of brackets with a comma. C++ needs a separate pair of brackets for each dimension."
      ],
      [
       "<code>int table[arraySize][arraySize];</code>",
       "Correct. The type comes first, then the name, then the number of rows and the number of columns, each in its own brackets."
      ],
      [
       "<code>int table(arraySize)(arraySize);</code>",
       "Round brackets are used for functions. The sizes of an array are written in square brackets [ ]."
      ],
      [
       "<code>int table[arraySize];</code>",
       "This declares a one-dimensional array with 3 elements, not a table with 3 rows and 3 columns."
      ]
     ],
     "a": 1,
     "src": "Sheet 6"
    },
    {
     "q": "An array called table has 3 rows and 3 columns. How many elements does the array contain?",
     "o": [
      [
       "3",
       "3 is the number of rows (or of columns) only. Each of the 3 rows holds 3 elements."
      ],
      [
       "6",
       "6 comes from adding 3 + 3. The number of elements is the product of the sizes, not their sum."
      ],
      [
       "8",
       "8 comes from counting the last element as number 8 when you start from 0. The count itself is one more."
      ],
      [
       "9",
       "Correct. The number of elements is rows × columns = 3 × 3 = 9."
      ]
     ],
     "a": 3,
     "src": "Sheet 6"
    },
    {
     "q": "Use a for statement to initialize each element of the array to the sum of its subscripts. Which statement goes inside the two nested loops over i and j?",
     "o": [
      [
       "<code>table[i][j] = i * j;</code>",
       "This stores the product of the subscripts. For table[1][1] it gives 1 instead of 2."
      ],
      [
       "<code>table[i][i] = i + j;</code>",
       "This writes only to the diagonal elements, because both subscripts are i. The other elements get no value."
      ],
      [
       "<code>table[i][j] = i + j;</code>",
       "Correct. i is the row subscript, j is the column subscript, and their sum is stored in that same element."
      ],
      [
       "<code>table[i + j] = i + j;</code>",
       "A 2D array needs two subscripts. With one subscript table[i + j] is a whole row, and a number cannot be assigned to it."
      ]
     ],
     "a": 2,
     "src": "Sheet 6"
    },
    {
     "q": "Show the output when the array is printed in tabular format with 3 rows and 3 columns:<br><code>int table[3][3] = { { 1, 8 }, { 2, 4, 6 }, { 5 } };</code>",
     "o": [
      [
       "<pre>1 8 0\n2 4 6\n5 0 0</pre>",
       "Correct. Each inner list fills its own row from the left, and the missing values at the end of a row are 0."
      ],
      [
       "<pre>1 8 2\n4 6 5\n0 0 0</pre>",
       "This would be the result without the inner braces. The braces say which row each value belongs to."
      ],
      [
       "<pre>0 1 8\n2 4 6\n0 0 5</pre>",
       "The zeros are on the wrong side. Values are placed from column 0, so the zeros come at the end of the row."
      ],
      [
       "<pre>1 2 5\n8 4 0\n0 6 0</pre>",
       "Here rows and columns are exchanged: each inner list was written down a column instead of along a row."
      ]
     ],
     "a": 0,
     "src": "Sheet 6"
    },
    {
     "q": "Write a program that reads an array (5*5) from the user and sum its diagonal elements. Which condition picks the diagonal elements inside the nested loops?",
     "o": [
      [
       "<code>if (i = j)</code>",
       "One = sign is assignment. It copies j into i and changes the row counter instead of comparing the two."
      ],
      [
       "<code>if (i &lt; j)</code>",
       "This picks the elements above the diagonal, where the column number is larger than the row number."
      ],
      [
       "<code>if (i + j == 5)</code>",
       "This picks X[1][4], X[2][3], X[3][2] and X[4][1], which are not on the diagonal."
      ],
      [
       "<code>if (i == j)</code>",
       "Correct. On the diagonal the row subscript equals the column subscript: X[0][0], X[1][1], up to X[4][4]."
      ]
     ],
     "a": 3,
     "src": "Sheet 5"
    },
    {
     "q": "Write a program that multiplies two dimensional arrays. Both arrays have the same number of rows and columns. Each C[i][j] starts at 0. Which statement goes inside the k loop?",
     "o": [
      [
       "<code>C[i][j] += A[i][k] * B[k][j];</code>",
       "Correct. Row i of A is multiplied by column j of B, and each product is added to the sum in C[i][j]."
      ],
      [
       "<code>C[i][j] = A[i][j] * B[i][j];</code>",
       "This multiplies elements in the same position. Matrix multiplication is a row times a column."
      ],
      [
       "<code>C[i][j] += A[i][k] * B[j][k];</code>",
       "The subscripts of B are reversed, so row i of A is multiplied by row j of B instead of column j."
      ],
      [
       "<code>C[i][j] = A[i][k] * B[k][j];</code>",
       "With = instead of +=, every new product replaces the old one, so only the last product stays."
      ]
     ],
     "a": 0,
     "src": "Sheet 8"
    },
    {
     "q": "Write a program that reads two arrays (n*m), (m*k) from the user and multiply them. What is the size of the result?",
     "o": [
      [
       "m * m",
       "m is the shared size. It is used up by the k loop of the multiplication and does not appear in the result."
      ],
      [
       "n * m",
       "This is the size of the first array. The result takes its columns from the second array."
      ],
      [
       "n * k",
       "Correct. The result has the rows of the first array (n) and the columns of the second array (k)."
      ],
      [
       "k * n",
       "The order is reversed. Rows come from the first array and columns come from the second."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "For <code>int a[3][4];</code> what does this statement take from the array?<br><code>cout &lt;&lt; a[ 0 ][ 1 ];</code>",
     "o": [
      [
       "The 2nd element from the 1st row",
       "Correct. Row subscript 0 is the 1st row and column subscript 1 is the 2nd element in it."
      ],
      [
       "The 1st element from the 2nd row",
       "That element is a[1][0]. Here the two subscripts were read in the wrong order."
      ],
      [
       "The 1st element from the 1st row",
       "That element is a[0][0]. Column subscript 1 is the second column, because counting starts from 0."
      ],
      [
       "The 2nd element from the 2nd row",
       "That element is a[1][1]. Row subscript 0 means the first row, not the second."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "The statement <code>cout &lt;&lt; a( 0, 1 );</code> prints the element in row 0 and column 1 of the array a.",
     "o": [
      [
       "True",
       "Array elements cannot be accessed with commas in round brackets. The right form is a[0][1]."
      ],
      [
       "False",
       "Correct. The compiler will try to call a function named a, which causes a syntax error."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "After <code>int b[ 2 ][ 2 ] = { { 1 }, { 3, 4 } };</code> what is the value of <code>b[0][1]</code>?",
     "o": [
      [
       "3",
       "3 belongs to the second inner list, so it is b[1][0]. The inner braces stop it from moving up to row 0."
      ],
      [
       "1",
       "1 is b[0][0], the first element of row 0. The question asks for the second element of that row."
      ],
      [
       "0",
       "Correct. Row 0 was given only one value, so its remaining element is set to 0."
      ],
      [
       "A garbage value",
       "Garbage appears only when there is no initializer list at all. With a list, missing elements become 0."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "How many integers can be stored in <code>int threedim[3][3][3];</code>?",
     "o": [
      [
       "9",
       "9 is 3 × 3 or 3 + 3 + 3. It counts only one of the three tables that make up the 3D array."
      ],
      [
       "27",
       "Correct. Multiply the three sizes: 3 × 3 × 3 = 27 elements."
      ],
      [
       "3",
       "3 is the number of subscripts each element needs, not the number of elements."
      ],
      [
       "18",
       "18 is 2 × 3 × 3, which leaves out one table. Subscripts 0, 1 and 2 make three tables."
      ]
     ],
     "a": 1
    },
    {
     "q": "For a 3-by-4 array, <code>{0,1,2,3,4,5,6,7,8,9,10,11}</code> gives the same contents as <code>{ {0,1,2,3}, {4,5,6,7}, {8,9,10,11} }</code>.",
     "o": [
      [
       "True",
       "Correct. The nested braces are optional, and the values fill the array row by row, 4 values in each row."
      ],
      [
       "False",
       "The inner braces only indicate the intended row. When no value is missing, leaving them out changes nothing."
      ]
     ],
     "a": 0
    },
    {
     "q": "Given:<pre>int a[3][4] = { {5,10,15,20},\n  {25,30,35,40}, {45,50,55,60} };\ncout &lt;&lt; a[0][3] + a[2][1];</pre>What is printed?",
     "o": [
      [
       "55",
       "55 is 20 + 35. The second element was read as a[1][2], with row and column exchanged."
      ],
      [
       "40",
       "40 is 15 + 25. It comes from counting rows and columns from 1 instead of 0."
      ],
      [
       "2050",
       "The + between the two elements adds them. They would be printed side by side only with &lt;&lt; between them."
      ],
      [
       "70",
       "Correct. a[0][3] is 20 (row 0, column 3) and a[2][1] is 50 (row 2, column 1), so the sum is 70."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is wrong with this code?<pre>int m[2][5] = { {1,2,3,4,5},\n                {6,7,8,9,10} };\nfor (int i = 0; i &lt; 5; i++)\n  for (int j = 0; j &lt; 2; j++)\n    cout &lt;&lt; m[i][j] &lt;&lt; \" \";</pre>",
     "o": [
      [
       "A cout statement is not allowed inside two nested loops",
       "Printing inside nested loops is the normal way to show a 2D array, as in the lecture example."
      ],
      [
       "The element should be written m(i, j) and not m[i][j]",
       "m[i][j] is the right form. Round brackets with a comma would try to call a function m."
      ],
      [
       "The limits of the two loops are swapped",
       "Correct. There are 2 rows and 5 columns, so i must stop at 2 and j at 5. Here i reaches rows 2, 3 and 4, which do not exist."
      ],
      [
       "Both loop counters should start from 1 and not from 0",
       "Subscripts start at 0. Starting from 1 would skip the first row and the first column."
      ]
     ],
     "a": 2
    },
    {
     "q": "Given:<pre>int a[2][3] = { {3,8,5}, {6,1,4} };\nint s = 0;\nfor (int i = 0; i &lt; 2; i++)\n  for (int j = 0; j &lt; 3; j++)\n    if (a[i][j] % 2 == 0)\n      s = s + a[i][j];\ncout &lt;&lt; s;</pre>What is printed?",
     "o": [
      [
       "18",
       "Correct. The even elements are 8, 6 and 4, and 8 + 6 + 4 = 18."
      ],
      [
       "27",
       "27 is the sum of all six elements. The if statement allows only the even ones to be added."
      ],
      [
       "9",
       "9 is 3 + 5 + 1, the sum of the odd elements. The condition % 2 == 0 selects the even ones."
      ],
      [
       "3",
       "3 is how many even elements there are. The code adds their values and does not count them."
      ]
     ],
     "a": 0
    },
    {
     "q": "In a matrix multiplication program the third loop is written <code>for (int k = 0; k &lt; 5; j++)</code>. What is the problem?",
     "o": [
      [
       "It does not compile, because j belongs to an outer loop",
       "An outer loop variable can be used and changed inside the inner loops, so the compiler accepts the line."
      ],
      [
       "k never changes, so the condition is always true",
       "Correct. k stays 0 and the loop does not end, while j grows past the last column. It must be k++."
      ],
      [
       "The body is skipped, because k starts from 0",
       "The condition 0 &lt; 5 is true at the start, so the body does run. The trouble is that it never stops."
      ],
      [
       "There is no problem, it repeats exactly 5 times",
       "It would repeat 5 times only if k increased. Here the statement at the end of the loop increases j."
      ]
     ],
     "a": 1
    },
    {
     "q": "Given:<pre>int a[2][2] = { {1,2}, {3,4} };\nfor (int i = 0; i &lt; 2; i++)\n  for (int j = 0; j &lt; 2; j++) {\n    cout &lt;&lt; a[i][j] &lt;&lt; \" \";\n    cout &lt;&lt; endl;\n  }</pre>What is printed?",
     "o": [
      [
       "<pre>1 2\n3 4</pre>",
       "This needs the endl after the inner loop. Here the braces put it inside, so it runs after every element."
      ],
      [
       "<pre>1 2 3 4</pre>",
       "This would be the output with no endl at all. The code has one, and it runs four times."
      ],
      [
       "<pre>1 3\n2 4</pre>",
       "This prints column by column. The outer loop is over the rows, so 1 and 2 come before 3."
      ],
      [
       "<pre>1\n2\n3\n4</pre>",
       "Correct. The endl is inside the inner loop, so a new line starts after each element."
      ]
     ],
     "a": 3
    },
    {
     "q": "C = A × B (matrix multiplication), where A has the rows {2, 0}, {1, 3} and B has the rows {4, 1}, {5, 2}. What is <code>C[1][0]</code>?",
     "o": [
      [
       "19",
       "Correct. Row 1 of A is 1 3 and column 0 of B is 4 5, so 1*4 + 3*5 = 4 + 15 = 19."
      ],
      [
       "15",
       "15 is only the last product, 3*5. The first product, 1*4, was not added."
      ],
      [
       "5",
       "5 is A[1][0] * B[1][0], the product of the elements in the same position. That is not matrix multiplication."
      ],
      [
       "2",
       "2 is C[0][1] = 2*1 + 0*2. The row and column subscripts were exchanged."
      ]
     ],
     "a": 0
    },
    {
     "q": "A 2 × 4 array holds {3, 1, 2, 2} and {5, 0, 1, 1}. The program prints the sum after each row but <b>forgets</b> <code>sum = 0;</code>. What does it print?",
     "o": [
      [
       "8 15",
       "Correct. The first row is 8; without the reset the second row is added to it: 8 + 7 = 15."
      ],
      [
       "8 7",
       "This is the right program, where the sum returns to 0 before each new row."
      ],
      [
       "15 15",
       "The cout is after each row, so the first printing happens when only the first row was added."
      ],
      [
       "0 7",
       "The sum starts at 0 but the four elements of the first row are added before it is printed."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the difference between a <code>struct</code> and an <code>array</code>?",
     "o": [
      [
       "A struct can hold only numbers",
       "Members may be of any type, for example a string title and an int year."
      ],
      [
       "A struct is reached by an index from 0",
       "That is the array. A member of a struct is reached by its name after a dot."
      ],
      [
       "The members of a struct may have different types",
       "Correct. An array holds elements of one type, while a struct groups data of different types under one name."
      ],
      [
       "All the members of a struct share one place in memory",
       "That describes a union. In a struct every member has its own place."
      ]
     ],
     "a": 2
    },
    {
     "q": "All elements in a 2D array must be of the same data type.",
     "o": [
      [
       "True",
       "Correct. An array stores elements of the same type, and a 2D array is a list of one-dimensional arrays declared with one type: type arrayName[x][y] (L6, Introduction; L7)."
      ],
      [
       "False",
       "The declaration has only one type written before the name, so there is no way to give some elements another type."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The declaration <code>int arr[3][4];</code> creates 3 rows and 4 columns.",
     "o": [
      [
       "True",
       "Correct. The first number is the rows and the second is the columns: int a[3][4] is a 3-by-4 array (L7, Two Dimensional Arrays)."
      ],
      [
       "False",
       "It would be false only if the order were columns then rows, but the lecture says the first subscript identifies the row."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "A one-dimensional array can be initialized at the time it is defined, but a two-dimensional array cannot be.",
     "o": [
      [
       "True",
       "The second half is wrong: a 2D array is initialized in its declaration with a list of values for each row, in braces."
      ],
      [
       "False",
       "Correct. Both can. For example <code>int b[2][2] = { {1, 2}, {3, 4} };</code> (L7, Two Dimensional Arrays: \"can be initialized in its declaration much like a one-dimensional array\")."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2022/23 First Term"
    },
    {
     "q": "What would be printed by the following statements?<pre>int y[3][3] =\n  {1, 2, 3, 4, 5, 6, 7, 8, 9};\ncout &lt;&lt; y[1][2];</pre>",
     "o": [
      [
       "5",
       "5 is y[1][1], the element in the middle of the array: column 1, not column 2."
      ],
      [
       "6",
       "Correct. Without inner braces the values fill the array row by row: row 0 = 1 2 3, row 1 = 4 5 6, row 2 = 7 8 9. y[1][2] is row 1, column 2 = 6 (L7, Two Dimensional Arrays). We ran it: 6."
      ],
      [
       "2",
       "2 is y[0][1]. It comes from counting rows and columns from 1 instead of 0."
      ],
      [
       "4",
       "4 is y[1][0], the first element of row 1."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 8,
   "title": "Functions: Library and User-Defined",
   "notes": [
    {
     "h": "Why functions, and the two types",
     "pts": [
      "<b>What is a function</b> (lab): a large program is divided into many <b>subprograms</b>, and a subprogram is called a <b>function</b>. A function is a group of statements that together perform <b>one single task</b>.",
      "Any program has <b>at least one function</b>: the <code>main()</code> function.",
      "<b>A function takes input (parameters), performs a single task (function body) and returns an output (return value).</b> The lab figure shows it as a machine: x = 4 goes in, the rule is y = 2x + 3, and y = 11 comes out.",
      "Functions allow you to <b>modularize</b> a program by separating its tasks into <b>self-contained units</b>.",
      "Dividing a program into meaningful functions makes the program <b>easier to debug and maintain</b>.",
      "To promote <b>software reusability</b>, every function should be limited to performing a <b>single, well-defined task</b>, and the <b>name</b> of the function should express that task effectively.",
      "The statements in function bodies are <b>written only once</b>, are <b>reused</b> from perhaps several locations in a program and are <b>hidden</b> from other functions.",
      "<b>Types of functions in C++</b> (figure): <b>Predefined</b> and <b>User defined</b>. Programs are written by combining the new functions you write (<b>user-defined</b> or <b>programmer-defined</b> functions) with the \"prepackaged\" functions of the <b>C++ Standard Library</b>.",
      "The C++ Standard Library provides a rich collection of functions for common <b>mathematical</b> calculations, <b>string</b> manipulations, <b>character</b> manipulations, <b>input/output</b>, <b>error checking</b> and many other useful operations."
     ],
     "fig": [
      "cp-fn-machine"
     ],
     "figAt": {
      "cp-fn-machine": 2
     },
     "figH": {
      "cp-fn-machine": "A function is a machine: put a value in"
     }
    },
    {
     "h": "Standard Library headers",
     "table": [
      [
       "Header",
       "What it contains",
       "Examples"
      ],
      [
       "&lt;iostream&gt;",
       "Function prototypes for the C++ standard input and standard output functions",
       "cin, cout"
      ],
      [
       "&lt;iomanip&gt;",
       "Function prototypes for stream manipulators that format streams of data",
       "setfill, setw, setprecision"
      ],
      [
       "&lt;cmath&gt;",
       "Function prototypes for math library functions (common mathematical calculations)",
       "sqrt, pow, cos, log10, abs"
      ],
      [
       "&lt;cstdlib&gt;",
       "Function prototypes for conversions of numbers to text and text to numbers, memory allocation, random numbers and various other utility functions",
       "rand, srand"
      ],
      [
       "&lt;ctime&gt;",
       "Function prototypes and types for manipulating the time and date",
       "time"
      ]
     ],
     "pts": [
      "Built-in functions are already defined by the C++ language. <b>When you include the header file, its functions are available for use.</b>",
      "The function <b>prototypes (declarations)</b> for global functions are placed in headers, so that the global functions can be <b>reused in any program that includes the header</b>.",
      "<b>The exam trap, nearly every year:</b> \"to use cos(x), sqrt(x), log<sub>10</sub>(x) or abs(x) include iomanip\" is <b>False</b>. Math needs <code>&lt;cmath&gt;</code>. <code>&lt;iomanip&gt;</code> only formats the output, and <code>cin</code> / <code>cout</code> come from <code>&lt;iostream&gt;</code>.",
      "The lab programs write <code>#include &lt;math.h&gt;</code>. That is the older C name of the same math header; <code>&lt;cmath&gt;</code> is the C++ one ‡."
     ]
    },
    {
     "h": "Math library functions",
     "table": [
      [
       "Function",
       "Description",
       "Example"
      ],
      [
       "pow(x, y)",
       "x raised to power y (x<sup>y</sup>)",
       "pow(2, 7) is 128<br>pow(9, .5) is 3"
      ],
      [
       "sin(x)",
       "trigonometric sine of x (x in radians)",
       "sin(0.0) is 0"
      ],
      [
       "sqrt(x)",
       "square root of x (where x is a nonnegative value)",
       "sqrt(9.0) is 3.0"
      ],
      [
       "tan(x)",
       "trigonometric tangent of x (x in radians)",
       "tan(0.0) is 0"
      ],
      [
       "ceil(x)",
       "rounds x to the smallest integer not less than x",
       "ceil(9.2) is 10.0<br>ceil(-9.8) is -9.0"
      ],
      [
       "cos(x)",
       "trigonometric cosine of x (x in radians)",
       "cos(0.0) is 1.0"
      ],
      [
       "exp(x)",
       "exponential function e<sup>x</sup>",
       "exp(1.0) is 2.718282<br>exp(2.0) is 7.389056"
      ],
      [
       "fabs(x)",
       "absolute value of x",
       "fabs(5.1) is 5.1<br>fabs(0.0) is 0.0<br>fabs(-8.76) is 8.76"
      ],
      [
       "floor(x)",
       "rounds x to the largest integer not greater than x",
       "floor(9.2) is 9.0<br>floor(-9.8) is -10.0"
      ],
      [
       "fmod(x, y)",
       "remainder of x/y as a floating-point number",
       "fmod(2.6, 1.2) is 0.2"
      ],
      [
       "log(x)",
       "natural logarithm of x (base e)",
       "log(2.718282) is 1.0<br>log(7.389056) is 2.0"
      ],
      [
       "log10(x)",
       "logarithm of x (base 10)",
       "log10(10.0) is 1.0<br>log10(100.0) is 2.0"
      ]
     ],
     "pts": [
      "All functions in <code>&lt;cmath&gt;</code> are <b>global functions</b>: they do not belong to a particular program. Each is called simply by the <b>name</b> of the function followed by <b>parentheses</b> containing the function's <b>arguments</b>.",
      "<b>Function arguments may be:</b> (1) constants: <code>sqrt(4)</code>, (2) variables: <code>sqrt(x)</code>, (3) complex expressions: <code>sqrt(sqrt(x))</code>, <code>sqrt(3 - 6 * x)</code>. The slide writes 3 - 6x, but C++ needs the * sign ‡.",
      "Prototypes in the math library take <b>double</b> arguments and return a <b>double</b> result:<pre>double pow(double base, double exponent);\ndouble cos(double x);\ndouble sqrt(double x);\ndouble log10(double x);\ndouble abs(double x);</pre>",
      "<b>Every parameter needs its own type:</b> declaring parameters as <code>double x, y</code> instead of <code>double x, double y</code> is a <b>syntax error</b>. (The short form is fine only when you declare ordinary variables.)",
      "<b>Worked example:</b> <code>sqrt(900.0)</code> is evaluated as 30.0. If c = 13.0, d = 3.0 and f = 4.0, then <code>cout &lt;&lt; sqrt(c + d * f) &lt;&lt; endl;</code> computes 3.0 * 4.0 = 12.0 first, then 13.0 + 12.0 = 25.0, and displays <b>5</b> (the value 5.0; cout drops the .0 ‡).",
      "<b>Negative numbers:</b> ceil always goes <b>up</b> and floor always goes <b>down</b> on the number line, so ceil(-9.8) = -9 and floor(-9.8) = -10.",
      "<b>A return value goes where the call is written</b> (lab): in <code>int result = pow(num1, num2);</code> with num1 = 2 and num2 = 3, <code>pow</code> is what the lab figure labels \"calling function\" (strictly, it is the called function ‡), num1 and num2 are its parameters, and 8 is the return value stored in <code>result</code>. Output: <b>8</b>.",
      "C++ has <b>no power operator</b>: write x<sup>2</sup> as <code>x * x</code> or <code>pow(x, 2)</code>. The symbol ^ is not a power in C++ ‡. Example: the balance of a savings account is <code>B = ib * pow(1 + p / 100.0, n);</code> With ib = 2000, p = 10, n = 3: 2000 × 1.1<sup>3</sup> = 2000 × 1.331 = <b>2662</b>."
     ],
     "fig": [
      "cp-fn-ceilfloor"
     ],
     "figAt": {
      "cp-fn-ceilfloor": 5
     },
     "figH": {
      "cp-fn-ceilfloor": "ceil goes up, floor goes down"
     }
    },
    {
     "h": "The three parts of a function and how control moves",
     "pts": [
      "A function in a C++ program has the following parts: (1) <b>Function Prototype</b> (declaration), (2) <b>Function Call</b>, (3) <b>Function Definition</b>.",
      "The three parts in one program:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint square(int);          // 1 prototype\n\nint main() {\n  cout &lt;&lt; square(6);      // 2 call\n  return 0;\n}\n\nint square(int y) {       // 3 definition\n  return y * y;\n}</pre>Output: <b>36</b>.",
      "<b>Step 1:</b> when a program begins running, the system <b>calls the main() function</b>; that is, the system starts executing code from main().",
      "<b>Step 2:</b> when control of the program reaches <code>function_name()</code> inside main(), it moves to <code>void function_name()</code> and all the code inside it is executed.",
      "<b>Step 3:</b> then control moves back to the main function, where the code <b>after the call</b> is executed. The figure shows one arrow from the call up to the function, and one from its closing brace back to the line after the call.",
      "<b>Trace:</b><pre>void show() { cout &lt;&lt; \"2 \"; }\n\nint main() {\n  cout &lt;&lt; \"1 \";\n  show();\n  cout &lt;&lt; \"3 \";\n  show();\n  return 0;\n}</pre>Output: <b>1 2 3 2</b>. The function runs every time it is called, and not at the place where it is written.",
      "Any function can call other functions, not only main. A function <b>definition</b> cannot be written inside another function definition ‡.",
      "<b>Compilation errors</b> occur if the function prototype, header and calls do not all agree in the <b>number, type and order</b> of arguments and parameters, and in the <b>return type</b>.",
      "Two details from practice: sending an int to a double parameter is allowed, because C++ converts it, as in <code>sqrt(4)</code> ‡. And if two parameters have the same type, swapping them in the call gives no error, only a wrong result ‡."
     ],
     "fig": [
      "cp-fn-jump",
      "cp-fn-agree"
     ],
     "figAt": {
      "cp-fn-jump": 5,
      "cp-fn-agree": 7
     },
     "figH": {
      "cp-fn-jump": "Follow control into the function and back",
      "cp-fn-agree": "Break the program: what does the compiler say?"
     }
    },
    {
     "h": "Function prototype, and when it is needed",
     "formula": [
      "return_type function_name(type1, type2, ...);",
      "float findArea(float, float);"
     ],
     "pts": [
      "A function prototype (also called a <b>function declaration</b>) tells the compiler: (1) the <b>name</b> of the function and the <b>type of data it returns</b>, (2) the <b>number</b> of parameters it expects to receive, (3) the <b>types</b> of those parameters, (4) the <b>order</b> of those parameters.",
      "It <b>ends with a semicolon</b>, and parameter names are optional in it: <code>int max(int, int);</code> and <code>int max(int num1, int num2);</code> are both used in the lecture examples.",
      "Function prototypes are <b>required</b> in the case of user-defined functions (when they are defined after the call).",
      "For library functions use <code>#include</code> to obtain the prototypes from the header of the library: the prototype for sqrt is in header <code>&lt;cmath&gt;</code>.",
      "If a function is <b>defined before</b> it is invoked, its definition <b>also serves as the function's prototype</b>, so a separate prototype is <b>unnecessary</b>. The lab programs do this: the function first, then main.",
      "If a function is <b>invoked before it is defined</b> and has <b>no prototype</b>, a <b>compilation error</b> occurs."
     ]
    },
    {
     "h": "Function definition: its four parts",
     "formula": [
      "return_type function_name(parameter list) {",
      "  body of the function",
      "}"
     ],
     "pts": [
      "A definition consists of a <b>function header</b> and a <b>function body</b>. The slide's example:<pre>int square(int y)   // header\n{\n  return y * y;     // body\n}</pre>",
      "<b>1. Return Type:</b> the data type of the value the function returns. Some functions perform the desired operations <b>without returning a value</b>; then the return type is the keyword <b><code>void</code></b>.",
      "<b>2. Function Name:</b> the actual name of the function. The function name and the parameter list together constitute the <b>function signature</b>.",
      "<b>3. Parameters:</b> when a function is invoked, you pass a value to the parameter. The parameter list refers to the <b>type, order, and number</b> of the parameters. Parameters are <b>optional</b>; a function may contain no parameters.",
      "<b>4. Function Body:</b> a collection of statements that define what the function does.",
      "A <b>void</b> function cannot return a value: <code>return 5;</code> inside it is an error. A function can have no parameters <b>and</b> no return value together, like <code>void draw_line(void)</code>. Writing <code>void</code> inside the parentheses means \"no parameters\", the same as leaving them empty ‡.",
      "<b>return ends the function</b>: it sends the value back to the caller, and no statement after it is executed ‡. A <b>non-void</b> function must reach a <code>return</code> with a value on every path ‡.",
      "<b>Parameter or argument?</b> The <b>parameters</b> are the variables in the header (<code>int y</code>). The <b>arguments</b> are the values you send in the call (<code>square(6)</code> sends 6).",
      "Variables declared inside a function are <b>local</b>: a variable x inside a function is a different variable from an x in main."
     ]
    },
    {
     "h": "Function signature, and the maximum of three numbers",
     "pts": [
      "The portion of a function prototype that includes the <b>name of the function</b> and the <b>types of its arguments</b> is called the <b>function signature</b>, or simply the signature. It <b>does not specify the return type</b>.",
      "<b>Scope of a function</b>: the region of a program in which the function is known and accessible. Functions in the same scope must have <b>unique signatures</b>.",
      "It is a <b>compilation error</b> if two functions in the same scope have the <b>same signature but different return types</b>. Example: <code>int calc(int);</code> and <code>double calc(int);</code> together.",
      "<b>Example: function definitions with multiple parameters</b> (the slide shows the parts; here is the whole program):<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint maximum(int, int, int);   // prototype\n\nint main() {\n  int grade1, grade2, grade3, maximumGrade;\n  cin &gt;&gt; grade1 &gt;&gt; grade2 &gt;&gt; grade3;\n  maximumGrade = maximum(grade1, grade2, grade3);\n  cout &lt;&lt; \"Maximum = \" &lt;&lt; maximumGrade &lt;&lt; endl;\n  return 0;\n}\n\n// returns the maximum of its three integer parameters\nint maximum(int x, int y, int z) {\n  int maximumValue = x;  // assume x is the largest\n  if (y &gt; maximumValue)\n    maximumValue = y;    // make y the new maximumValue\n  if (z &gt; maximumValue)\n    maximumValue = z;    // make z the new maximumValue\n  return maximumValue;\n}</pre>",
      "<b>Trace</b> with 70 95 88: maximumValue = 70; 95 &gt; 70, so it becomes 95; 88 &gt; 95 is false. It returns 95 and the output is <b>Maximum = 95</b>.",
      "If the prototype had been written <code>void maximum(int, int, int);</code> the compiler would report an <b>error</b>, because the void return type in the prototype would <b>differ from the int</b> return type in the function header.",
      "A function is <b>invoked by a function call</b>. When the called function completes its task, it either <b>returns a result</b> or simply <b>returns control to the caller</b>."
     ],
     "fig": [
      "cp-fn-maximum"
     ],
     "figAt": {
      "cp-fn-maximum": 4
     },
     "figH": {
      "cp-fn-maximum": "maximum(x, y, z) line by line"
     }
    },
    {
     "h": "Lecture programs 1 to 3: sqrt, square, max",
     "pts": [
      "<b>Library functions</b> are the built-in functions in C++ programming. The programmer can use a library function by <b>invoking it directly</b>; there is no need to write it.",
      "<b>Example 1: square root</b><pre>#include &lt;iostream&gt;\n#include &lt;cmath&gt;\nusing namespace std;\nint main() {\n  double number, squareRoot;\n  cout &lt;&lt; \"Enter a number: \";\n  cin &gt;&gt; number;\n  // sqrt() is a library function\n  squareRoot = sqrt(number);\n  cout &lt;&lt; \"Square root of \" &lt;&lt; number\n       &lt;&lt; \" = \" &lt;&lt; squareRoot;\n  return 0;\n}</pre><b>Run:</b> input 26 gives <b>Square root of 26 = 5.09902</b>.",
      "<b>Example 2: square of 1 to 10</b><pre>// Creating and using a programmer-defined function\n#include &lt;iostream&gt;\nusing namespace std;\n\nint square(int);      // function prototype\n\nint main() {\n  for (int x = 1; x &lt;= 10; x++)\n    cout &lt;&lt; square(x) &lt;&lt; \"  \";   // function call\n  cout &lt;&lt; endl;\n  return 0;\n}\n\n// function definition\nint square(int y) {\n  return y * y;\n}</pre><b>Output:</b> 1 4 9 16 25 36 49 64 81 100",
      "<b>Example 3: maximum of two integers</b><pre>#include &lt;iostream&gt;\nusing namespace std;\nint max(int num1, int num2);  // declaration\nint main() {\n  int a = 100;\n  int b = 200;\n  int ret;\n  ret = max(a, b);            // call\n  cout &lt;&lt; \"Max value is : \" &lt;&lt; ret &lt;&lt; endl;\n  return 0;\n}\nint max(int num1, int num2) { // definition\n  int result;                 // local variable\n  if (num1 &gt; num2)\n    result = num1;\n  else\n    result = num2;\n  return result;\n}</pre><b>Output:</b> Max value is : 200",
      "<b>Trace of example 3:</b> num1 = 100 and num2 = 200; 100 &gt; 200 is false, so the else runs: result = 200; return 200; ret = 200."
     ]
    },
    {
     "h": "Lecture programs 4 to 6: room area, product and quotient, Fahrenheit",
     "pts": [
      "<b>Example 4: area of a rectangular room</b> (corrected)<pre>#include &lt;iostream&gt;\nusing namespace std;\nfloat findArea(float, float);   // prototype\nint main() {\n  float roomL, roomW, roomArea;\n  cout &lt;&lt; \"Please enter the room width : \";\n  cin &gt;&gt; roomW;\n  cout &lt;&lt; \"Please enter the room length : \";\n  cin &gt;&gt; roomL;\n  roomArea = findArea(roomW, roomL);  // call\n  cout &lt;&lt; \"the area of your room is: \"\n       &lt;&lt; roomArea &lt;&lt; \" square unit\";\n  return 0;\n}\nfloat findArea(float W, float L) { // definition\n  float area;\n  area = L * W;\n  return area;\n}</pre><b>Run:</b> width 4, length 5: <b>the area of your room is: 20 square unit</b>.",
      "<b>Slide errors in example 4</b> (good find-the-error practice): variable names with a space (<code>room L</code>, <code>room W</code>, <code>room Area</code>); no semicolon after the call; <code>findarea</code> in the prototype and call but <code>findArea</code> in the definition; curly quotes instead of straight ones; <code>void main</code> instead of <code>int main</code> ‡.",
      "<b>Example 5: product and quotient of two numbers</b> (corrected)<pre>#include &lt;iostream&gt;\nusing namespace std;\nfloat Product(float, float);\nfloat Quotient(float, float);\nint main() {\n  float a, b;\n  cout &lt;&lt; \"Please enter two numbers \";\n  cin &gt;&gt; a &gt;&gt; b;\n  cout &lt;&lt; \"the product of them is \"\n       &lt;&lt; Product(a, b) &lt;&lt; endl;\n  if (b != 0)\n    cout &lt;&lt; \"the division is \"\n         &lt;&lt; Quotient(a, b) &lt;&lt; endl;\n  else\n    cout &lt;&lt; \"You couldn't divide by zero.\";\n  return 0;\n}\nfloat Product(float a, float b) {\n  return a * b;\n}\nfloat Quotient(float a, float b) {\n  return a / b;\n}</pre><b>Run:</b> 8 2 gives product <b>16</b> and division <b>4</b>. 8 0 gives product 0 and the message.",
      "<b>Slide error in example 5:</b> the slide tests b inside Quotient and only prints \"You couldn't divide by zero.\" in the else, so for b = 0 the float function <b>returns nothing</b> and main prints a meaningless value. We test b in main. Also <code>! =</code> with a space does not compile; write <code>!=</code> ‡.",
      "<b>Example 6: Fahrenheit to Celsius temperature converter</b> (corrected)<pre>// Fahrenheit to Celsius Temperature Converter\n#include &lt;iostream&gt;\nusing namespace std;\n\nfloat convert(float);          // prototype\n\nint main() {\n  float Temp_Fah, Temp_Cen;\n  cout &lt;&lt; \"Please enter the temperature in fahrenheit \";\n  cin &gt;&gt; Temp_Fah;\n  Temp_Cen = convert(Temp_Fah);   // function call\n  cout &lt;&lt; \"The temperature in centigrade is: \"\n       &lt;&lt; Temp_Cen;\n  return 0;\n}\n\nfloat convert(float Fah) {     // function definition\n  float Cen;\n  Cen = (Fah - 32) * (5.0 / 9);  // 5.0, not 5\n  return Cen;\n}</pre><b>Run:</b> 100 gives (100 - 32) × 5/9 = <b>37.7778</b>; 212 gives <b>100</b>.",
      "<b>Slide errors in example 6:</b> the slide writes <code>(Fah - 32) * (5 / 9)</code>. Here 5 / 9 is <b>integer division = 0</b>, so the answer is <b>always 0</b>. Write <code>5.0 / 9</code>. The names also differ: <code>convert</code> in the prototype and call, <code>covert</code> in the definition ‡."
     ],
     "fig": [
      "cp-fn-ninths"
     ],
     "figAt": {
      "cp-fn-ninths": 5
     },
     "figH": {
      "cp-fn-ninths": "Why the slide's converter always prints 0"
     }
    },
    {
     "h": "Lecture programs 7 to 9: void functions",
     "pts": [
      "<b>Example 7: odd or even</b> (corrected)<pre>#include &lt;iostream&gt;\nusing namespace std;\nvoid odd_even(int);        // prototype\nint main() {\n  int number;\n  cout &lt;&lt; \"Please enter a number: \";\n  cin &gt;&gt; number;\n  odd_even(number);        // call\n  return 0;\n}\nvoid odd_even(int number) {\n  if (number % 2 == 0)\n    cout &lt;&lt; \"your number is even\";\n  else\n    cout &lt;&lt; \"your number is odd\";\n}</pre><b>Run:</b> 7 gives <b>your number is odd</b>. The slide writes <code>= =</code> with a space, which does not compile; write <code>==</code> ‡.",
      "<b>Example 8: draw the following pattern</b><pre>// Draw the following Pattern\n#include &lt;iostream&gt;\nusing namespace std;\n\nvoid draw_line(void);       // prototype\n\nint main() {\n  draw_line();              // function call\n  draw_line();\n  cout &lt;&lt; \"Welcome\" &lt;&lt; endl;\n  draw_line();\n  cout &lt;&lt; \"First Year\" &lt;&lt; endl;\n  draw_line();\n  draw_line();\n  return 0;\n}\n\nvoid draw_line(void) {      // function definition\n  for (int i = 0; i &lt; 5; i++) {\n    cout &lt;&lt; \"* \";\n  }\n  cout &lt;&lt; endl;\n}</pre><b>Output:</b><pre>* * * * *\n* * * * *\nWelcome\n* * * * *\nFirst Year\n* * * * *\n* * * * *</pre>",
      "<code>draw_line</code> takes nothing and returns nothing, and it is still called with empty parentheses: <code>draw_line();</code>. Without the parentheses the function is not called ‡.",
      "<b>Example 9: positive or negative</b> (with the zero case added ‡)<pre>#include &lt;iostream&gt;\nusing namespace std;\nvoid positive_negative(int);\nint main() {\n  int number;\n  cout &lt;&lt; \"Please enter a number: \";\n  cin &gt;&gt; number;\n  positive_negative(number);\n  return 0;\n}\nvoid positive_negative(int number) {\n  if (number &gt; 0)\n    cout &lt;&lt; \"your number is positive\";\n  else if (number &lt; 0)\n    cout &lt;&lt; \"your number is negative\";\n  else\n    cout &lt;&lt; \"your number is zero\";\n}</pre><b>Run:</b> -3 gives negative; 0 gives zero. The slide has only if (number &gt; 0) and else, so it calls 0 \"negative\" ‡.",
      "<b>void or value?</b> If the function <b>prints</b> the answer itself, make it void and call it alone on a line. If main needs the answer, <b>return</b> it and use the call inside cout, an assignment or an expression.",
      "<code>cout &lt;&lt; odd_even(7);</code> is an error, because a void function gives no value to print ‡."
     ],
     "fig": [
      "cp-fn-drawline"
     ],
     "figAt": {
      "cp-fn-drawline": 1
     },
     "figH": {
      "cp-fn-drawline": "Written once, called five times"
     }
    },
    {
     "h": "Lab: add three numbers, four operations, even or odd",
     "pts": [
      "<b>Add function, way 1:</b> the three numbers come from main.<pre>int add(int x, int y, int z) {\n  int result = x + y + z;\n  return result;\n}\nint main() {\n  cout &lt;&lt; add(5, 6, 7);\n}</pre><b>Output:</b> 18",
      "<b>Way 2:</b> the three numbers come from the user; the function does not change, only main:<pre>int main() {\n  int a, b, c;\n  cin &gt;&gt; a &gt;&gt; b &gt;&gt; c;\n  cout &lt;&lt; add(a, b, c);\n}</pre><b>Run:</b> 1 2 3 gives 6.",
      "<b>Way 3, void:</b> the function prints the sum and does not return a value.<pre>void add(int x, int y, int z) {\n  int result = x + y + z;\n  cout &lt;&lt; result;\n}\nint main() {\n  int a, b, c;\n  cin &gt;&gt; a &gt;&gt; b &gt;&gt; c;\n  add(a, b, c);\n}</pre><b>Run:</b> 1 2 3 gives 6. Note the call: no cout around it.",
      "The lab slides type <code>Int</code> and <code>Cin</code> with capitals. C++ is case sensitive, so they must be <code>int</code> and <code>cin</code> ‡.",
      "<b>Practice: apply Subtraction, Multiplication and Divide functions</b><pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint add(int x, int y)    { int result = x + y; return result; }\nint sub(int x, int y)    { int result = x - y; return result; }\nint multi(int x, int y)  { int result = x * y; return result; }\nint divide(int x, int y) { int result = x / y; return result; }\n\nint main() {\n  int z, w;\n  cout &lt;&lt; \"Enter Numbers \\n\";\n  cin &gt;&gt; z &gt;&gt; w;\n  cout &lt;&lt; \"The Summation = \" &lt;&lt; add(z, w) &lt;&lt; endl;\n  cout &lt;&lt; \"The Subtraction = \" &lt;&lt; sub(z, w) &lt;&lt; endl;\n  cout &lt;&lt; \"The Multiplication = \" &lt;&lt; multi(z, w) &lt;&lt; endl;\n  cout &lt;&lt; \"The Division = \" &lt;&lt; divide(z, w) &lt;&lt; endl;\n  return 0;\n}</pre><b>Run</b> with 3 and 4:<pre>The Summation = 7\nThe Subtraction = -1\nThe Multiplication = 12\nThe Division = 0</pre>",
      "Why is the division 0? Both parameters are int, so 3 / 4 is integer division. With <code>double divide(double x, double y)</code> it gives 0.75. Dividing by 0 must be prevented with an if ‡.",
      "<b>Even or odd function</b> (lab version): <code>void EvenOrOdd(int x)</code> with <code>if (x % 2 == 0)</code>. Run: 10 gives \"The number is Even\". The slide has <code>void main()</code> together with <code>return 0;</code>, which contradict each other; use <code>int main()</code> ‡."
     ]
    },
    {
     "h": "Lab: sort, quadratic equation, palindrome",
     "pts": [
      "<b>Sort an array of 5 elements with a built-in function</b><pre>#include &lt;iostream&gt;\n#include &lt;algorithm&gt;\nusing namespace std;\nint main() {\n  const int size = 5;\n  int arr[size];\n  cout &lt;&lt; \"Enter Elements: \";\n  for (int i = 0; i &lt; size; i++)\n    cin &gt;&gt; arr[i];\n  sort(arr, arr + size);\n  cout &lt;&lt; \"Sorted Elements: \";\n  for (int i = 0; i &lt; size; i++)\n    cout &lt;&lt; arr[i] &lt;&lt; \"  \";\n  cout &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> 1 7 6 8 0 gives <b>0 1 6 7 8</b>.",
      "<code>sort(arr, arr + size)</code> takes the start of the array and the position just after its last element. The array name is the address of its first element.",
      "<b>Math example:</b> for a quadratic equation ax<sup>2</sup> + bx + c = 0, read a, b and c and evaluate x:\\[x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\]",
      "The program:<pre>#include &lt;iostream&gt;\n#include &lt;cmath&gt;\nusing namespace std;\nint main() {\n  float a, b, c;\n  cout &lt;&lt; \"Enter a: \";\n  cin &gt;&gt; a;\n  cout &lt;&lt; \"Enter b: \";\n  cin &gt;&gt; b;\n  cout &lt;&lt; \"Enter c: \";\n  cin &gt;&gt; c;\n  float bSquare = pow(b, 2);\n  float sqrtVal = sqrt(bSquare - (4 * a * c));\n  float x1 = (-b + sqrtVal) / (2 * a);\n  float x2 = (-b - sqrtVal) / (2 * a);\n  cout &lt;&lt; \"x1 = \" &lt;&lt; x1 &lt;&lt; \" ,x2 = \" &lt;&lt; x2 &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> 1, -4, 3 gives <b>x1 = 3 ,x2 = 1</b>.",
      "<b>By hand:</b> b<sup>2</sup> = 16; 16 - 4×1×3 = 4; sqrt(4) = 2; x1 = (4 + 2) / 2 = 3; x2 = (4 - 2) / 2 = 1. If b<sup>2</sup> - 4ac is negative there is no real root, and sqrt of a negative number is not a valid result (it prints nan or -nan) ‡.",
      "<b>Palindrome:</b> a string is a palindrome if its <b>reverse is equal to the original</b> string. abcba is a palindrome; abab is not (its reverse is baba).",
      "<b>The lab's built-in functions:</b> <code>strcpy(str2, str1)</code> copies str1 into str2; <code>_strrev(str2)</code> reverses the string itself in place; <code>strcmp(str1, str2)</code> compares two strings and returns <b>0 if identical</b>, otherwise a nonzero value.",
      "<b>Slide errors ‡:</b> the hint says strcpy_s(destination, source) copies \"from destination to source\"; it is the opposite: <b>source into destination</b>. Also <code>_strrev</code> and <code>strcpy_s</code> work only in Visual Studio.",
      "A version that works on every compiler, with the reverse done by a loop ‡:<pre>#include &lt;iostream&gt;\n#include &lt;cstring&gt;\nusing namespace std;\nint main() {\n  char str1[10], str2[10];\n  cout &lt;&lt; \"Enter string: \";\n  cin &gt;&gt; str1;\n  int n = strlen(str1);      // number of characters\n  for (int i = 0; i &lt; n; i++)\n    str2[i] = str1[n - 1 - i];   // reversed copy\n  str2[n] = '\\0';            // end of the text\n  int compareVal = strcmp(str1, str2);\n  if (compareVal == 0)\n    cout &lt;&lt; \"String is Palindrome\" &lt;&lt; endl;\n  else\n    cout &lt;&lt; \"String is not Palindrome\" &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> abcba gives \"String is Palindrome\"; abab gives \"String is not Palindrome\". The array of 10 holds at most 9 characters, because the last place is for \\0."
     ]
    },
    {
     "h": "Sheets 10 and 11: call traces, and recursion",
     "pts": [
      "<b>Sheet 10:</b> write functions <code>double perimeter(float r);</code> and <code>double area(float r);</code> that compute the area and the perimeter of the circle c.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\ndouble perimeter(float r);\ndouble area(float r);\n\nint main() {\n  float c;\n  cout &lt;&lt; \"Enter the radius: \";\n  cin &gt;&gt; c;\n  cout &lt;&lt; \"Perimeter = \" &lt;&lt; perimeter(c) &lt;&lt; endl;\n  cout &lt;&lt; \"Area = \" &lt;&lt; area(c) &lt;&lt; endl;\n  return 0;\n}\n\ndouble perimeter(float r) {\n  return 2 * 3.14159 * r;\n}\n\ndouble area(float r) {\n  return 3.14159 * r * r;\n}</pre><b>Run:</b> radius 5 gives Perimeter = <b>31.4159</b> and Area = <b>78.5397</b>.",
      "<b>Sheet 11:</b> consider these functions:<pre>double k(double x) { return 2 * (x + 1); }\ndouble h(double x) {\n  return x * x + k(x) - 1;\n}\ndouble g(double x) { return 4 * h(x); }\ndouble f(double x) {\n  return g(x) + sqrt(h(x));\n}</pre><b>Method:</b> start from the innermost function and go outwards, writing each value down once.",
      "<b>a. f(2):</b> k(2) = 2 × 3 = 6; h(2) = 4 + 6 - 1 = 9; g(2) = 4 × 9 = 36; f(2) = 36 + sqrt(9) = 36 + 3 = <b>39</b>.",
      "<b>b. g(h(2)):</b> h(2) = 9, so we need g(9): k(9) = 2 × 10 = 20; h(9) = 81 + 20 - 1 = 100; g(9) = 4 × 100 = <b>400</b>.",
      "<b>c. k(g(2) + h(2)):</b> 36 + 9 = 45; k(45) = 2 × 46 = <b>92</b>.",
      "<b>Recursion</b> (not in the current slides or lab, asked once, in Exam 2021/22): a function that <b>calls itself</b> is <b>direct recursion</b>. <b>Indirect recursion</b> is when a function calls another function and that function calls the calling function: A calls B, and B calls A ‡.",
      "Every recursion needs a <b>base case</b> that stops the calls; without it the calls never end and the program crashes ‡. Factorial:<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint fact(int n) {\n  if (n &lt;= 1)\n    return 1;               // base case: stop\n  return n * fact(n - 1);   // calls itself\n}\n\nint main() {\n  cout &lt;&lt; fact(4) &lt;&lt; endl;\n  return 0;\n}</pre><b>Output:</b> 24",
      "<b>Trace of fact(4)</b>: fact(4) = 4 × fact(3); fact(3) = 3 × fact(2); fact(2) = 2 × fact(1); fact(1) = 1. Going back: 2 × 1 = 2; 3 × 2 = 6; 4 × 6 = <b>24</b> ‡."
     ],
     "fig": [
      "cp-fn-sheet11",
      "cp-fn-factorial"
     ],
     "figAt": {
      "cp-fn-sheet11": 4,
      "cp-fn-factorial": 7
     },
     "figH": {
      "cp-fn-sheet11": "Sheet 11: work from the inside out",
      "cp-fn-factorial": "fact(n): down to the base case, then back up"
     }
    },
    {
     "h": "Find the error, and writing a function in the exam",
     "pts": [
      "<b>Practice (ours):</b> this program should print the average of 5 and 8. It has <b>five errors</b>:<pre>1  #include &lt;iostream&gt;\n2  using namespace std;\n3  double average(double, double)\n4  int main() {\n5    double a = 5, b = 8;\n6    cout &lt;&lt; Average(a, b) &lt;&lt; endl;\n7    return 0;\n8  }\n9  void average(double x, y) {\n10   double r = x + y / 2;\n11   return r;\n12 }</pre>",
      "<b>Answers:</b> (1) line 3: missing <b>;</b> after the prototype. (2) line 6: <code>Average</code> must be <code>average</code> (case sensitive). (3) line 9: return type <code>void</code> must be <code>double</code>, because the function returns r. (4) line 9: <code>double x, y</code> must be <code>double x, double y</code>. (5) line 10: logic error; write <code>(x + y) / 2</code>.",
      "The corrected program prints <b>6.5</b>. Errors 1 to 4 are syntax / compilation errors. Error 5 is a <b>logic error</b>: with it the program would run and print 5 + 4 = 9.",
      "<b>Checklist for function errors:</b> (1) the semicolon after the prototype, and none after the header of the definition; (2) the same name, letter by letter, in the three places; (3) the same return type, number, types and order; (4) a type before every parameter; (5) a return with a value if not void, none if void; (6) the right header for library functions.",
      "<b>How to write a function in the exam:</b> take the <b>exact name</b> from the question; decide what goes in (parameters) and what comes out (return type, or void if it prints); write the prototype, then main (read, call, print), then the definition.",
      "<b>A function that answers yes or no</b> returns 1 or 0. Example, prime check:<pre>int isPrime(int n) {\n  if (n &lt; 2)\n    return 0;\n  for (int i = 2; i &lt; n; i++)\n    if (n % i == 0)\n      return 0;   // a divisor was found\n  return 1;       // after the loop\n}</pre>",
      "<b>Trace:</b> isPrime(25): 25 % 2 = 1, 25 % 3 = 1, 25 % 4 = 1, 25 % 5 = 0, so it returns 0. isPrime(13): no remainder is 0, so it returns 1. The common mistake is <code>else return 1;</code> inside the loop: it answers after testing only i = 2."
     ],
     "fig": [
      "cp-fn-prime"
     ],
     "figAt": {
      "cp-fn-prime": 6
     },
     "figH": {
      "cp-fn-prime": "The prime check, right and wrong"
     }
    },
    {
     "h": "From the lecture notes book: a full example, random numbers, and useful terms",
     "pts": [
      "<b>A function is a black box:</b> you use <code>sqrt</code> without knowing how it works inside. You need only its name, what it takes and what it returns.",
      "<b>Factorial with a function</b> (shortened). The three parts are marked:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint Factorial(int M);  // prototype\nint main() {\n  int number = 0, result;\n  while (number &lt; 1 || number &gt; 10) {\n    cout &lt;&lt; \"Integer (1-10) = \";\n    cin &gt;&gt; number;\n  }\n  result = Factorial(number); // call\n  cout &lt;&lt; \"Factorial = \" &lt;&lt; result;\n  return 0;\n}\nint Factorial(int M) { // definition\n  int factorial = 1;\n  for (int i = 1; i &lt;= M; i++)\n    factorial = factorial * i;\n  return factorial;\n}</pre><b>Run:</b> 0 is refused and asked again, then 5 prints <code>Factorial = 120</code>.",
      "What happens at the call: a <b>copy</b> of number goes into M, the memory for M, factorial and i is reserved, the body runs, <code>return</code> sends 120 back into result, then that memory is released.",
      "An argument can be a constant, an expression or another call: <code>Factorial(4)</code> is 24, and the binomial coefficient is<pre>Factorial(n) /\n  (Factorial(k) * Factorial(n - k))</pre>",
      "<b>Random numbers:</b> <code>rand()</code> from <code>&lt;cstdlib&gt;</code> gives a random integer from 0 up. First give a <b>seed</b> once with <code>srand(time(0));</code> (<code>time</code> is in <code>&lt;ctime&gt;</code>); each seed gives a different sequence. The book writes <code>random()</code> and <code>srandom()</code>, which exist only on Linux and similar systems, not in Visual Studio ‡.",
      "<b>A number in a range:</b> <code>rand() % 6</code> is 0 to 5, so <code>1 + rand() % 6</code> is a die from 1 to 6. The book rolls the die N times and prints the fraction of sixes:<pre>#include &lt;iostream&gt;\n#include &lt;cstdlib&gt;\n#include &lt;ctime&gt;\nusing namespace std;\nint RollDie();\nint main() {\n  int N = 1000, six = 0;\n  srand(time(0));\n  for (int i = 0; i &lt; N; i++)\n    if (RollDie() == 6)\n      six++;\n  cout &lt;&lt; static_cast&lt;float&gt;(six) / N;\n  return 0;\n}\nint RollDie() {\n  return 1 + rand() % 6;\n}</pre>The output changes with every run and is near 1/6 = 0.167.",
      "<b>Terms:</b> a <b>procedure</b> is a function that does actions and returns nothing (<code>void</code>). A <b>predicate function</b> returns a bool. A <b>side effect</b> is anything the function changes outside itself, other than returning a value. <b>Stepwise refinement</b> means dividing a big task into smaller and smaller ones."
     ]
    }
   ],
   "cards": [
    [
     "What is a function?",
     "A group of statements that together perform ONE SINGLE task. A large program is divided into subprograms, and a subprogram is called a function."
    ],
    [
     "The two types of functions in C++",
     "Predefined (library, built-in) functions and user-defined (programmer-defined) functions."
    ],
    [
     "Four reasons to use functions",
     "They modularize the program into self-contained units; make it easier to debug and maintain; promote software reusability; their statements are written only once and are hidden from other functions."
    ],
    [
     "<iostream>",
     "Function prototypes for the C++ standard input (cin) and standard output (cout) functions."
    ],
    [
     "<iomanip>",
     "Function prototypes for stream manipulators that format streams of data: setfill, setw, setprecision. No math functions."
    ],
    [
     "<cmath>",
     "Function prototypes for math library functions: sqrt, pow, sin, cos, tan, exp, log, log10, fabs, abs, ceil, floor, fmod."
    ],
    [
     "<cstdlib> and <ctime>",
     "cstdlib: conversions of numbers to text and text to numbers, memory allocation, random numbers, other utilities. ctime: manipulating the time and date."
    ],
    [
     "ceil(x) and floor(x)",
     "ceil: the smallest integer not less than x, ceil(9.2) = 10, ceil(-9.8) = -9. floor: the largest integer not greater than x, floor(9.2) = 9, floor(-9.8) = -10."
    ],
    [
     "pow(x, y)",
     "x raised to the power y. pow(2, 7) = 128, pow(9, .5) = 3. The base comes first."
    ],
    [
     "log(x) and log10(x)",
     "log is the natural logarithm (base e); log10 is the logarithm of base 10. log10(100.0) = 2."
    ],
    [
     "fabs(x) and fmod(x, y)",
     "fabs: absolute value, fabs(-8.76) = 8.76. fmod: remainder of x/y as a floating-point number, fmod(2.6, 1.2) = 0.2."
    ],
    [
     "What may a function argument be?",
     "1. A constant: sqrt(4)  2. A variable: sqrt(x)  3. A complex expression: sqrt(sqrt(x)) or sqrt(3 - 6 * x)"
    ],
    [
     "The three parts of a function in a program",
     "Function prototype (declaration), function call, function definition."
    ],
    [
     "What does a prototype tell the compiler?",
     "The name of the function and the type of data it returns, the number of parameters, their types, and their order."
    ],
    [
     "When is a prototype unnecessary?",
     "When the function is defined before it is invoked: the definition also serves as the prototype. If it is invoked first with no prototype, a compilation error occurs."
    ],
    [
     "The four parts of a function definition",
     "Return type, function name, parameters, function body."
    ],
    [
     "void",
     "The return type of a function that performs its operations without returning a value."
    ],
    [
     "Function signature",
     "The name of the function and the types of its arguments. It does not specify the return type."
    ],
    [
     "Same signature, different return types, same scope",
     "A compilation error. Functions in the same scope must have unique signatures."
    ],
    [
     "What must agree between prototype, header and calls?",
     "The number, type and order of arguments and parameters, and the return type. Otherwise compilation errors occur."
    ],
    [
     "int f(double x, y): what is wrong?",
     "Syntax error: every parameter needs its own type. Write int f(double x, double y)."
    ],
    [
     "Direct and indirect recursion",
     "Direct: a function calls itself. Indirect: a function calls another function, and that function calls the calling function. ‡"
    ],
    [
     "How do you get a random number from 1 to 6?",
     "1 + rand() % 6, with <cstdlib>. Call srand(time(0)); once at the start (time needs <ctime>) so that each run gives different numbers."
    ]
   ],
   "qa": [
    [
     "Write functions double perimeter(float r); and double area(float r); that compute the area and the perimeter of the circle c.",
     "The perimeter is 2 * pi * r and the area is pi * r * r. Both return a double.\n\ndouble perimeter(float r) {\n  return 2 * 3.14159 * r;\n}\ndouble area(float r) {\n  return 3.14159 * r * r;\n}\nint main() {\n  float c;\n  cout << \"Enter the radius: \";\n  cin >> c;\n  cout << \"Perimeter = \" << perimeter(c) << endl;\n  cout << \"Area = \" << area(c) << endl;\n  return 0;\n}\n\nBefore them write #include <iostream> and using namespace std;. The functions are defined before main, so no prototypes are needed. Run: radius 5 gives Perimeter = 31.4159 and Area = 78.5397.",
     "Sheet 10"
    ],
    [
     "Consider these functions: k(x) = 2 * (x + 1), h(x) = x * x + k(x) - 1, g(x) = 4 * h(x), f(x) = g(x) + sqrt(h(x)). Determine: a. f(2)   b. g(h(2))   c. k(g(2) + h(2))",
     "Start from the innermost function.\nk(2) = 2 * 3 = 6\nh(2) = 4 + 6 - 1 = 9\ng(2) = 4 * 9 = 36\n\na. f(2) = 36 + sqrt(9) = 36 + 3 = 39\nb. g(h(2)) = g(9): k(9) = 20, h(9) = 81 + 20 - 1 = 100, g(9) = 400\nc. k(36 + 9) = k(45) = 2 * 46 = 92\n\nSo x1 = 39, x2 = 400, x3 = 92.",
     "Sheet 11"
    ],
    [
     "Apply addition, subtraction, multiplication and divide functions on two numbers taken from the user.",
     "Write one function for each operation; each takes two ints and returns the result.\n\nint add(int x, int y) { return x + y; }\nint sub(int x, int y) { return x - y; }\nint multi(int x, int y) { return x * y; }\nint divide(int x, int y) { return x / y; }\n\nIn main: read z and w, then print add(z, w), sub(z, w), multi(z, w) and divide(z, w).\n\nRun with 3 and 4: Summation = 7, Subtraction = -1, Multiplication = 12, Division = 0. The division is 0 because it is integer division; use double to get 0.75, and check that the second number is not 0.",
     "Lab: Functions"
    ],
    [
     "Write a program that checks whether the input array of char is a palindrome string or not.",
     "A string is a palindrome if its reverse is equal to the original string.\nSteps:\n1. Read str1.\n2. Copy it: strcpy(str2, str1); copies str1 into str2.\n3. Reverse the copy: _strrev(str2); (Visual Studio only; on another compiler reverse it with a loop).\n4. Compare: strcmp(str1, str2) returns 0 if they are identical.\n5. If the result is 0 print \"String is Palindrome\", else print \"String is not Palindrome\".\n\nRun: abcba is a palindrome. abab is not, because its reverse is baba.",
     "Lab: Functions"
    ],
    [
     "What is a function prototype? What does it tell the compiler, and when is it unnecessary?",
     "A function prototype, also called a function declaration, tells the compiler:\n1. the name of the function and the type of data it returns\n2. the number of parameters it expects to receive\n3. the types of those parameters\n4. the order of those parameters\n\nExample: int square(int);\n\nIt is unnecessary when the function is defined before it is invoked, because the definition also serves as the prototype. If a function is invoked before it is defined and has no prototype, a compilation error occurs."
    ],
    [
     "List and explain the parts of a function definition.",
     "A definition has a function header and a function body. Its parts are:\n1. Return type: the data type of the value the function returns, or void if it returns no value.\n2. Function name: the actual name of the function. With the parameter list it constitutes the function signature.\n3. Parameters: the type, order and number of the values passed to the function. They are optional.\n4. Function body: a collection of statements that define what the function does.\n\nExample: int square(int y) { return y * y; } has return type int, name square, one parameter int y, and the body return y * y;"
    ],
    [
     "Explain how control moves when a program calls a function.",
     "1. When the program begins running, the system calls main(), so execution starts there.\n2. When control reaches function_name() inside main, it moves to that function and all the code inside it is executed.\n3. Then control moves back to main, and the code after the call is executed.\n\nIf the function has a return value, that value takes the place of the call. If it is void, only control returns to the caller."
    ],
    [
     "What is the function signature? Can two functions in the same scope have the same signature?",
     "The signature is the portion of the prototype that includes the name of the function and the types of its arguments. It does not specify the return type.\n\nNo. Functions in the same scope must have unique signatures. It is a compilation error if two functions in the same scope have the same signature but different return types, for example int calc(int); and double calc(int);"
    ],
    [
     "Find and correct the errors:\n#include <iostream>\nusing namespace std;\nfloat convert(float)\nint main() {\n  cout << convert(100);\n  return 0;\n}\nvoid covert(float Fah) {\n  return (Fah - 32) * (5 / 9);\n}",
     "1. The prototype needs a semicolon: float convert(float);\n2. The definition is named covert; it must be convert, the same as in the prototype and the call.\n3. The return type void must be float, because the function returns a value.\n4. Logic error: 5 / 9 is integer division and equals 0, so the answer is always 0. Write 5.0 / 9.\n\nAfter the corrections the program prints 37.7778."
    ],
    [
     "Write a C++ program (a) to add three float numbers and (b) to find the minimum of three integer numbers, using functions.",
     "#include <iostream>\nusing namespace std;\nfloat add(float a, float b, float c);\nint minimum(int a, int b, int c);\nint main() {\n  cout << add(1.5, 2.25, 3) << endl;\n  cout << minimum(8, 3, 5) << endl;\n  return 0;\n}\nfloat add(float a, float b, float c) {\n  return a + b + c;\n}\nint minimum(int a, int b, int c) {\n  int small = a;\n  if (b < small)\n    small = b;\n  if (c < small)\n    small = c;\n  return small;\n}\nOutput: 6.75 then 3.",
     "Lecture notes book, exercises 5.1 and 5.2"
    ]
   ],
   "quiz": [
    {
     "q": "Consider these functions:<pre>double k(double x) { return 2 * (x + 1); }\ndouble h(double x) { return x * x + k(x) - 1; }\ndouble g(double x) { return 4 * h(x); }\ndouble f(double x) { return g(x) + sqrt(h(x)); }</pre>Determine the results of the following function call: <code>double x1 = f(2);</code>",
     "o": [
      [
       "36",
       "This is only g(2) = 4 × 9. The function f also adds sqrt(h(2)) = 3."
      ],
      [
       "45",
       "This adds h(2) = 9 itself instead of its square root: 36 + 9."
      ],
      [
       "39",
       "Correct. k(2) = 6, h(2) = 4 + 6 - 1 = 9, g(2) = 36, and f(2) = 36 + sqrt(9) = 39."
      ],
      [
       "12",
       "This is h(2) + sqrt(h(2)) = 9 + 3. It forgets that g multiplies h by 4."
      ]
     ],
     "a": 2,
     "src": "Sheet 11"
    },
    {
     "q": "Consider these functions:<pre>double k(double x) { return 2 * (x + 1); }\ndouble h(double x) { return x * x + k(x) - 1; }\ndouble g(double x) { return 4 * h(x); }\ndouble f(double x) { return g(x) + sqrt(h(x)); }</pre>Determine the results of the following function call: <code>double x2 = g(h(2));</code>",
     "o": [
      [
       "400",
       "Correct. h(2) = 9 becomes the argument of g: h(9) = 81 + 20 - 1 = 100, and g(9) = 4 × 100 = 400."
      ],
      [
       "36",
       "This is g(2). The argument of g here is h(2) = 9, not 2."
      ],
      [
       "324",
       "This multiplies g(2) by h(2), 36 × 9. Writing g(h(2)) means a call inside a call, not a product."
      ],
      [
       "100",
       "This is h(9). The last step is missing: g multiplies it by 4."
      ]
     ],
     "a": 0,
     "src": "Sheet 11"
    },
    {
     "q": "Consider these functions:<pre>double k(double x) { return 2 * (x + 1); }\ndouble h(double x) { return x * x + k(x) - 1; }\ndouble g(double x) { return 4 * h(x); }\ndouble f(double x) { return g(x) + sqrt(h(x)); }</pre>Determine the results of the following function call: <code>double x3 = k(g(2) + h(2));</code>",
     "o": [
      [
       "90",
       "This is 2 × 45. The function k adds 1 before it multiplies: 2 × (45 + 1)."
      ],
      [
       "91",
       "This is 2 × 45 + 1. The parentheses in 2 * (x + 1) mean the 1 is added first and doubled too."
      ],
      [
       "650",
       "This multiplies g(2) by h(2) to get 324 and then applies k. The argument is a sum, 36 + 9."
      ],
      [
       "92",
       "Correct. g(2) + h(2) = 36 + 9 = 45, and k(45) = 2 × (45 + 1) = 92."
      ]
     ],
     "a": 3,
     "src": "Sheet 11"
    },
    {
     "q": "Write functions <code>double perimeter(float r);</code> and <code>double area(float r);</code> that compute the area and the perimeter of the circle c. Which definition of <b>perimeter</b> is right?",
     "o": [
      [
       "<code>double perimeter(float r) { return 3.14159 * r * r; }</code>",
       "This computes the area, πr<sup>2</sup>. The perimeter of a circle is 2πr."
      ],
      [
       "<code>double perimeter(float r) { return 2 * 3.14159 * r; }</code>",
       "Correct. The header matches the prototype and the body returns 2πr as a double."
      ],
      [
       "<code>void perimeter(float r) { return 2 * 3.14159 * r; }</code>",
       "The return type differs from the prototype, and a void function cannot return a value."
      ],
      [
       "<code>double perimeter(float r) { cout &lt;&lt; 2 * 3.14159 * r; }</code>",
       "It prints but never returns, although the return type double promises a value to the caller."
      ]
     ],
     "a": 1,
     "src": "Sheet 10"
    },
    {
     "q": "If c = 13.0, d = 3.0 and f = 4.0, what does <code>cout &lt;&lt; sqrt(c + d * f) &lt;&lt; endl;</code> display?",
     "o": [
      [
       "8",
       "This adds first: (13 + 3) × 4 = 64 and sqrt(64) = 8. Multiplication comes before addition."
      ],
      [
       "5",
       "Correct. 3 × 4 = 12, 13 + 12 = 25, and the square root of 25 is 5."
      ],
      [
       "25",
       "This is the value of the argument. The function still has to take its square root."
      ],
      [
       "15.6056",
       "This is sqrt(13) + 12. The whole expression is inside the parentheses, so it is evaluated before sqrt."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "What is the value of <code>ceil(-9.8)</code>?",
     "o": [
      [
       "-10.0",
       "This is floor(-9.8), the largest integer not greater than -9.8. ceil goes the other way."
      ],
      [
       "9.8",
       "This is fabs(-9.8), the absolute value. ceil rounds to an integer and keeps the sign."
      ],
      [
       "-9.0",
       "Correct. ceil rounds to the smallest integer not less than x, and -9 is the first integer above -9.8."
      ],
      [
       "10.0",
       "This is ceil(9.8) for the positive number. The minus sign cannot be dropped."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "What does this program print?<pre>int square(int);\nint main() {\n  for (int x = 1; x &lt;= 10; x++)\n    cout &lt;&lt; square(x) &lt;&lt; \"  \";\n  cout &lt;&lt; endl;\n  return 0;\n}\nint square(int y) {\n  return y * y;\n}</pre>",
     "o": [
      [
       "1 2 3 4 5 6 7 8 9 10",
       "These are the values of x, the arguments. The program prints what square returns, not x."
      ],
      [
       "2 4 6 8 10 12 14 16 18 20",
       "This doubles each number. The body returns y * y, which is y times itself, not y times 2."
      ],
      [
       "1 4 9 16 25 36 49 64 81",
       "This stops at x = 9. The condition x &lt;= 10 includes 10, so 100 is printed too."
      ],
      [
       "1 4 9 16 25 36 49 64 81 100",
       "Correct. The loop calls square ten times, with x from 1 to 10, and prints every returned value."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "The program defines <code>int divide(int x, int y) { int result = x / y; return result; }</code> and the user enters 3 then 4 for z and w. What is printed after \"The Division = \" by <code>cout &lt;&lt; divide(z, w);</code>?",
     "o": [
      [
       "0",
       "Correct. Both operands are int, so 3 / 4 is integer division and the fraction is lost."
      ],
      [
       "0.75",
       "This is the mathematical answer. It needs double parameters and a double return type."
      ],
      [
       "1",
       "C++ does not round integer division; it cuts the fraction, so 0.75 becomes 0 and not 1."
      ],
      [
       "1.33333",
       "This is 4 / 3, the arguments in the wrong order. x receives z = 3 and y receives w = 4."
      ]
     ],
     "a": 0,
     "src": "Lab sheet: Functions"
    },
    {
     "q": "The quadratic equation program reads a = 1, b = -4 and c = 3. What are x1 and x2?",
     "o": [
      [
       "x1 = -1, x2 = -3",
       "This uses b instead of -b at the start of the rule. Here -b is +4."
      ],
      [
       "x1 = 3, x2 = 1",
       "Correct. sqrt(16 - 12) = 2, so x1 = (4 + 2) / 2 = 3 and x2 = (4 - 2) / 2 = 1."
      ],
      [
       "x1 = 6, x2 = 2",
       "These are 4 + 2 and 4 - 2. The division by 2a was forgotten."
      ],
      [
       "x1 = 4, x2 = 0",
       "This uses 16 - 12 = 4 without taking its square root: (4 + 4) / 2 and (4 - 4) / 2."
      ]
     ],
     "a": 1,
     "src": "Lab sheet: Functions"
    },
    {
     "q": "What makes up the <b>function signature</b>?",
     "o": [
      [
       "The return type and the name of the function",
       "The signature does not specify the return type, and here the parameter types are missing."
      ],
      [
       "The function header together with the function body",
       "These two parts make the function definition, not the signature."
      ],
      [
       "The function name and the types of its arguments",
       "Correct. The signature is the name plus the parameter list; the return type is not part of it."
      ],
      [
       "The return type and the types of its arguments",
       "The name is missing, and the return type does not belong to the signature."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of these does a function prototype <b>not</b> tell the compiler?",
     "o": [
      [
       "The type of data the function returns",
       "The prototype starts with the return type, so the compiler does know it."
      ],
      [
       "The number of parameters the function expects",
       "The list inside the parentheses shows how many parameters there are."
      ],
      [
       "The order of the parameters",
       "The types are listed in order, so the compiler checks the call against that order."
      ],
      [
       "The statements that the function executes",
       "Correct. The statements are in the function body, which is part of the definition only."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is printed?<pre>int calc(int a) {\n  return a * 2 + 1;\n}\nint main() {\n  cout &lt;&lt; calc(calc(3));\n  return 0;\n}</pre>",
     "o": [
      [
       "7",
       "This is calc(3) only. Its result is sent to calc a second time."
      ],
      [
       "15",
       "Correct. The inner call returns 3 × 2 + 1 = 7, and the outer call returns 7 × 2 + 1 = 15."
      ],
      [
       "14",
       "This adds 7 + 7. The outer call must apply the whole rule a * 2 + 1 to 7."
      ],
      [
       "49",
       "This is 7 × 7. A call inside a call is not multiplication of the two results."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the value of <code>floor(-4.3) + ceil(4.3) + fabs(-2.5)</code>?",
     "o": [
      [
       "2.5",
       "Correct. floor(-4.3) = -5, ceil(4.3) = 5 and fabs(-2.5) = 2.5, so the sum is 2.5."
      ],
      [
       "3.5",
       "This takes floor(-4.3) as -4. floor goes down on the number line, so it is -5."
      ],
      [
       "1.5",
       "This takes ceil(4.3) as 4. ceil goes up, so it is 5."
      ],
      [
       "-2.5",
       "This keeps the minus sign of -2.5. fabs returns the absolute value, 2.5."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which header contains function prototypes for conversions of numbers to text, memory allocation and random numbers?",
     "o": [
      [
       "<code>&lt;cmath&gt;</code>",
       "This header has the math library functions such as sqrt, pow and cos."
      ],
      [
       "<code>&lt;ctime&gt;</code>",
       "This header has the prototypes and types for manipulating the time and date."
      ],
      [
       "<code>&lt;cstdlib&gt;</code>",
       "Correct. The headers table gives cstdlib these jobs and \"various other utility functions\"."
      ],
      [
       "<code>&lt;iomanip&gt;</code>",
       "This header has the stream manipulators that format data, such as setw and setprecision."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is printed?<pre>void show() {\n  cout &lt;&lt; \"B \";\n}\nint main() {\n  cout &lt;&lt; \"A \";\n  show();\n  cout &lt;&lt; \"C \";\n  show();\n  return 0;\n}</pre>",
     "o": [
      [
       "A B C B",
       "Correct. Execution starts in main, and control returns to the line after each call."
      ],
      [
       "B A B C B",
       "This runs show first because it is written first. A function runs only when it is called."
      ],
      [
       "A C B B",
       "This leaves the calls to the end. Each call is executed at the place where it is written in main."
      ],
      [
       "A B C",
       "This runs the function once. There are two calls, so B is printed two times."
      ]
     ],
     "a": 0
    },
    {
     "q": "A user-defined function is <b>called in main</b> but <b>defined after main</b>, and there is no prototype. What happens?",
     "o": [
      [
       "It works, because the compiler looks for the definition further down",
       "The compiler reads from top to bottom, so at the call it does not know the function yet."
      ],
      [
       "It works only if the function is void",
       "The return type does not matter here. Any function must be known before it is called."
      ],
      [
       "The program runs but the call is skipped",
       "C++ never skips an unknown call silently. The program is not even built."
      ],
      [
       "A compilation error occurs",
       "Correct. A function invoked before it is defined needs a prototype, or a compilation error occurs."
      ]
     ],
     "a": 3
    },
    {
     "q": "With <code>float Fah = 212;</code>, what is the value of <code>(Fah - 32) * (5 / 9)</code>?",
     "o": [
      [
       "100",
       "This is the right temperature, but it needs 5.0 / 9. Here both 5 and 9 are int."
      ],
      [
       "0",
       "Correct. 5 / 9 is integer division and gives 0, and 180 × 0 = 0."
      ],
      [
       "180",
       "This is Fah - 32 with 5 / 9 rounded up to 1. Integer division cuts the fraction, it never rounds."
      ],
      [
       "900",
       "This is 180 × 5 without the division by 9. The parentheses make 5 / 9 be computed first."
      ]
     ],
     "a": 1
    },
    {
     "q": "If a function is defined before it is invoked, a separate function prototype is unnecessary.",
     "o": [
      [
       "True",
       "Correct. The definition written first also serves as the function's prototype."
      ],
      [
       "False",
       "A prototype is needed only when the call comes before the definition in the file."
      ]
     ],
     "a": 0
    },
    {
     "q": "Two functions in the same scope may have the same signature if their return types are different.",
     "o": [
      [
       "True",
       "The return type is not part of the signature, so the compiler sees two functions it cannot tell apart."
      ],
      [
       "False",
       "Correct. It is a compilation error: functions in the same scope must have unique signatures."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which expression gives a random integer from <b>5 to 10</b>, both included?",
     "o": [
      [
       "<code>5 + rand() % 6</code>",
       "Correct. rand() % 6 gives 0 to 5, and adding 5 gives 5 to 10: six possible values."
      ],
      [
       "<code>5 + rand() % 10</code>",
       "rand() % 10 gives 0 to 9, so the result goes from 5 to 14."
      ],
      [
       "<code>rand() % 10</code>",
       "This gives 0 to 9: it starts too low and never reaches 10."
      ],
      [
       "<code>5 + rand() % 5</code>",
       "rand() % 5 gives 0 to 4, so the result stops at 9 and 10 never comes."
      ]
     ],
     "a": 0
    },
    {
     "q": "Functions cannot call other functions.",
     "o": [
      [
       "True",
       "main itself is a function and it calls sqrt, square, max and others, so the sentence is wrong."
      ],
      [
       "False",
       "Correct. Any function can call another one: main calls user-defined functions in every example (L8, Function), and sheet question 11 has f calling g, and g calling h."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "A function is used to:",
     "o": [
      [
       "Increase memory",
       "A function is written to organize and reuse code. Using more memory is never its purpose."
      ],
      [
       "Reduce code repetition",
       "Correct. The statements in a function body are written only once and reused from several places in the program (L8, Introduction)."
      ],
      [
       "Stop program",
       "A call runs the function and then control returns to the caller, so the program continues."
      ],
      [
       "Declare variables only",
       "The body can hold any statements (calculation, loops, output), not only declarations."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which is a correct function declaration?",
     "o": [
      [
       "int fun",
       "Without parentheses this is just an int variable named fun, not a function."
      ],
      [
       "fun(int)",
       "The return type is missing. A prototype must tell the compiler the type of the returned data."
      ],
      [
       "int fun(int)",
       "Correct. A prototype gives the return type, the name and the parameter types: int fun(int), like int square(int); in the lecture (L8, Function Prototype). In a program it ends with a semicolon."
      ],
      [
       "function int fun",
       "C++ has no keyword called function, and the parentheses are missing too."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Function without return value uses:",
     "o": [
      [
       "int",
       "int as a return type means the function returns a whole number."
      ],
      [
       "float",
       "float as a return type means the function returns a number with a fractional part."
      ],
      [
       "void",
       "Correct. If a function performs its operations without returning a value, its return type is the keyword void (L8, Function Definition)."
      ],
      [
       "char",
       "char as a return type means the function returns a single character."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "&lt;iomanip&gt;: contains function prototypes for input function (cin) and output function (cout).",
     "o": [
      [
       "True",
       "It gives iomanip the description of iostream. A program that includes only iomanip is not the way to get cin and cout."
      ],
      [
       "False",
       "Correct. That is &lt;iostream&gt;. &lt;iomanip&gt; has the stream manipulators that format data: setfill, setw, setprecision (L8, C++ standard library header file)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Declaring function parameters of the same type as double x, y instead of double x, double y is a syntax error.",
     "o": [
      [
       "True",
       "Correct. Every parameter needs its own type, so (double x, y) is a syntax error (L8, Math Library Functions)."
      ],
      [
       "False",
       "The short form is allowed only when declaring variables, as in double x, y; and not inside a parameter list."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Where does the execution of the program start in C++ language?",
     "o": [
      [
       "User-defined function",
       "A user-defined function runs only when it is called, and the first call comes from main."
      ],
      [
       "Void function.",
       "void is only a return type. A void function also waits to be called."
      ],
      [
       "Main function",
       "Correct. \"When a program begins running, the system calls the main( ) function\" (L8, Function)."
      ],
      [
       "None of the above.",
       "The main function is among the choices and it is the right one."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "Which of the following is not return value of functions in C++?",
     "o": [
      [
       "void",
       "Correct. void is the keyword used when the function returns no value (L8, Function Definition, Return Type)."
      ],
      [
       "int",
       "int is a real returned type, as in int square(int y) which returns y * y."
      ],
      [
       "char",
       "char is a data type, so a function can return a single character."
      ],
      [
       "float",
       "float is a data type, as in float Product(float, float) in the lecture."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "To use cos(x) and sqrt(x) the program must include the header file iomanip.",
     "o": [
      [
       "True",
       "It names the wrong header: iomanip only formats the output (setfill, setw, setprecision) and has no math functions."
      ],
      [
       "False",
       "Correct. Math functions come from <code>&lt;cmath&gt;</code>. <code>&lt;iomanip&gt;</code> is for stream manipulators such as setw and setprecision (L8, C++ standard library header file)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "To use log<sub>10</sub>(x) and abs(x) the program must include the header file iomanip.",
     "o": [
      [
       "True",
       "It names the wrong header: iomanip only formats the output (setfill, setw, setprecision) and has no math functions."
      ],
      [
       "False",
       "Correct. Math functions come from <code>&lt;cmath&gt;</code>. <code>&lt;iomanip&gt;</code> is for stream manipulators such as setw and setprecision (L8, C++ standard library header file)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First Term"
    },
    {
     "q": "To use sin(x) and sqrt(x) the program must include the header file iomanip.",
     "o": [
      [
       "True",
       "It names the wrong header: iomanip only formats the output (setfill, setw, setprecision) and has no math functions."
      ],
      [
       "False",
       "Correct. Math functions come from <code>&lt;cmath&gt;</code>. <code>&lt;iomanip&gt;</code> is for stream manipulators such as setw and setprecision (L8, C++ standard library header file)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "<b>Indirect recursion</b>, When function calls another function and that function calls the calling function.",
     "o": [
      [
       "True",
       "Correct. Indirect recursion: function A calls B, and B calls A again. Direct recursion is when a function calls itself ‡. Recursion is not in the current lecture files; the paper is from an older version of the course."
      ],
      [
       "False",
       "A function that calls itself directly would be direct recursion ‡. Here the call returns through another function, so it is indirect."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "It is possible to have a function that has no parameters and no return value.",
     "o": [
      [
       "True",
       "Correct. void draw_line(void) in the lecture takes nothing and returns nothing (L8, Draw the following Pattern)."
      ],
      [
       "False",
       "Parameters are optional and the return type can be void, so both can be missing together."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    },
    {
     "q": "A void function cannot have a return value.",
     "o": [
      [
       "True",
       "Correct. void is the return type of functions that perform their operations without returning a value (L8, Function Definition)."
      ],
      [
       "False",
       "Writing return 5; inside a void function is an error, so it really cannot return a value."
      ]
     ],
     "a": 0,
     "src": "Exam 2020/21"
    },
    {
     "q": "A function definition can contain another function definition.",
     "o": [
      [
       "True",
       "Calling a function inside another is allowed, but defining it there gives a compilation error ‡."
      ],
      [
       "False",
       "Correct. A function definition cannot be written inside another one; every definition stands alone ‡. In all the lecture programs the functions are written outside main (L8, Examples). A function can <b>call</b> another function inside its body."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    }
   ]
  },
  {
   "n": 9,
   "title": "Passing Arguments, Default Values and Overloading",
   "notes": [
    {
     "h": "Two ways to pass arguments: by value and by reference",
     "pts": [
      "Two ways to pass arguments to functions in many programming languages are <b>pass-by-value</b> and <b>pass-by-reference</b>.",
      "<b>Arguments passed by value</b>: when calling a function with parameters, <b>a copy of the argument's value</b> is made and passed to the called function. Changes to the copy <b>do not affect</b> the original variable's value in the caller.",
      "<b>Arguments passed by reference</b>: when calling a function with parameters, <b>the variable itself</b> is passed to the called function, and the original variable <b>can be modified directly</b> by the called function.",
      "Two names to keep apart: the <b>argument</b> is what you write in the call (x and y in <code>addition(x, y)</code>); the <b>parameter</b> is the variable in the function header (a and b). An exam sentence may say \"<b>formal parameters</b>\": it means the parameters in the header.",
      "<b>Exam trap:</b> the papers swap the two definitions. If the sentence says \"copy\" it must be about <b>value</b>; if it says \"the variable itself\" it must be about <b>reference</b>."
     ],
     "table": [
      [
       "",
       "Pass by value",
       "Pass by reference"
      ],
      [
       "What is passed",
       "A copy of the value",
       "The variable itself"
      ],
      [
       "How to write the parameter",
       "<code>int a</code>",
       "<code>int&amp; a</code>"
      ],
      [
       "Change inside the function",
       "Changes the copy only",
       "Changes the original variable"
      ],
      [
       "What the call may contain",
       "A variable, a number or an expression ‡",
       "A variable of the same type ‡"
      ],
      [
       "Lecture example",
       "addition",
       "duplicate, prevnext"
      ]
     ]
    },
    {
     "h": "Pass by value: the addition example",
     "pts": [
      "The lecture program:<pre>// function example\n#include &lt;iostream&gt;\nusing namespace std;\nint addition (int a, int b)\n{\n  int r;\n  r = a + b;\n  return (r);\n}\nint main ( )\n{\n  int x=5, y=3, z;\n  z = addition (x,y);\n  cout &lt;&lt; \"The result is \" &lt;&lt; z;\n  return 0;\n}</pre><b>Output:</b> The result is 8",
      "When addition is called, its local variables <b>a and b become 5 and 3</b>. Any modification to a or b inside addition has <b>no effect on x and y</b>, because x and y were not themselves passed, only <b>copies of their values</b>.",
      "The slide's arrows: <b>going in</b>, 5 is copied up into a and 3 into b. <b>Coming back</b>, <code>return (r)</code> finishes the function, gives control back to the function that called it, and the value <b>8</b> takes the place of the call, so z = 8."
     ],
     "fig": [
      "cp-argcopy"
     ],
     "figAt": {
      "cp-argcopy": 2
     },
     "figH": {
      "cp-argcopy": "addition: the values go in, one value comes back"
     }
    },
    {
     "h": "Memory trace: call by value",
     "pts": [
      "To see that the original is safe, change the copies on purpose (our example):<pre>void change(int a, int b)\n{\n  a = a + 10;\n  b = b * a;\n  cout &lt;&lt; \"inside: \" &lt;&lt; a &lt;&lt; \" \" &lt;&lt; b &lt;&lt; endl;\n}\nint main()\n{\n  int x = 2, y = 3;\n  change(x, y);\n  cout &lt;&lt; \"main: \" &lt;&lt; x &lt;&lt; \" \" &lt;&lt; y &lt;&lt; endl;\n  return 0;\n}</pre><b>Output:</b><pre>inside: 12 36\nmain: 2 3</pre>",
      "Read the table row by row: there are <b>four boxes</b> in memory. x and y belong to main; a and b belong to change. No line of change ever touches the boxes of x and y.",
      "When the function ends, its local boxes a and b <b>disappear</b>. If you need a result, either <b>return</b> it or use a <b>reference</b> parameter."
     ],
     "table": [
      [
       "Step",
       "x",
       "y",
       "a",
       "b"
      ],
      [
       "<code>int x = 2, y = 3;</code>",
       "2",
       "3",
       "-",
       "-"
      ],
      [
       "call: copy x to a, y to b",
       "2",
       "3",
       "2",
       "3"
      ],
      [
       "<code>a = a + 10;</code>",
       "2",
       "3",
       "<b>12</b>",
       "3"
      ],
      [
       "<code>b = b * a;</code>",
       "2",
       "3",
       "12",
       "<b>36</b>"
      ],
      [
       "back in main",
       "2",
       "3",
       "gone",
       "gone"
      ]
     ],
     "fig": [
      "cp-memval"
     ],
     "figAt": {
      "cp-memval": 1
     },
     "figH": {
      "cp-memval": "Four boxes: change the copies, watch x and y"
     }
    },
    {
     "h": "Pass by reference: the ampersand sign and the duplicate example",
     "pts": [
      "When a variable is passed <b>by reference</b> we are <b>not passing a copy</b> of its value; we are somehow passing <b>the variable itself</b>, and any modification we do to the local variables <b>has an effect in their counterpart variables</b> passed as arguments in the call.",
      "In the function definition we write the <b>ampersand sign (&amp;) after the type</b> of each parameter: <code>int&amp; a</code>. This ampersand is what specifies that the argument is passed by reference instead of by value.",
      "The lecture program:<pre>// passing parameters by reference\n#include &lt;iostream&gt;\nusing namespace std;\nvoid duplicate (int&amp; a, int&amp; b, int&amp; c)\n{\n  a*=2;\n  b*=2;\n  c*=2;\n}\nint main ()\n{\n  int x=1, y=3, z=7;\n  duplicate (x, y, z);\n  cout &lt;&lt; \"x=\" &lt;&lt; x &lt;&lt; \", y=\" &lt;&lt; y\n       &lt;&lt; \", z=\" &lt;&lt; z;\n  return 0;\n}</pre><b>Output:</b> x=2, y=6, z=14",
      "The &amp; goes in the <b>prototype and the definition</b>, not in the call: the call is just <code>duplicate (x, y, z);</code> ‡",
      "<b>Slide note:</b> on the duplicate slide the braces are drawn the wrong way round (<code>}</code> where a body opens and <code>{</code> where it closes). The code above is the correct form ‡"
     ]
    },
    {
     "h": "Memory trace: call by reference, and the version without the ampersand",
     "pts": [
      "We associate <b>a with x, b with y, c with z</b>. Each pair is <b>one box with two names</b>, so any change to a is a change to x outside, and the same for b with y and c with z (the double arrows on the slide).",
      "<b>If we remove the &amp;:</b> <code>void duplicate (int a, int b, int c)</code> receives copies. The program still compiles and runs, but it prints the values <b>without having been modified</b>: <b>x=1, y=3, z=7</b>.",
      "<b>Swap</b>, the classic use of reference (our example). Same body, two headers:<pre>void swapV(int a, int b)     // by value\n{ int t = a; a = b; b = t; }\n\nvoid swapR(int&amp; a, int&amp; b)   // by reference\n{ int t = a; a = b; b = t; }\n\nint main()\n{\n  int x = 8, y = 3;\n  swapV(x, y);\n  cout &lt;&lt; x &lt;&lt; \" \" &lt;&lt; y &lt;&lt; endl;\n  swapR(x, y);\n  cout &lt;&lt; x &lt;&lt; \" \" &lt;&lt; y &lt;&lt; endl;\n  return 0;\n}</pre><b>Output:</b><pre>8 3\n3 8</pre>swapV swaps two copies, so main sees nothing. swapR swaps x and y themselves: t = 8, x = 3, y = 8.",
      "<b>One function can mix both kinds</b> (our example): in <code>void mix(int a, int&amp; b)</code> only b is tied to the caller. With x = 4, y = 5 and the body <code>a = a + b; b = a * 2;</code> we get a = 9, b = 18, so after <code>mix(x, y)</code>: <b>x = 4, y = 18</b>."
     ],
     "table": [
      [
       "duplicate, line by line",
       "x (also a)",
       "y (also b)",
       "z (also c)"
      ],
      [
       "<code>int x=1, y=3, z=7;</code>",
       "1",
       "3",
       "7"
      ],
      [
       "call: a, b, c become second names",
       "1",
       "3",
       "7"
      ],
      [
       "<code>a*=2;</code>",
       "<b>2</b>",
       "3",
       "7"
      ],
      [
       "<code>b*=2;</code>",
       "2",
       "<b>6</b>",
       "7"
      ],
      [
       "<code>c*=2;</code>",
       "2",
       "6",
       "<b>14</b>"
      ],
      [
       "back in main",
       "2",
       "6",
       "14"
      ]
     ],
     "fig": [
      "cp-dupref",
      "cp-swapref"
     ],
     "figAt": {
      "cp-dupref": 1,
      "cp-swapref": 3
     },
     "figH": {
      "cp-dupref": "duplicate with the & and without it",
      "cp-swapref": "swapV, swapR and mix, box by box"
     }
    },
    {
     "h": "More than one returned value: prevnext",
     "pts": [
      "A <code>return</code> gives back <b>one</b> value. Passing by reference lets a function give back <b>more than one value</b>: each reference parameter carries one result out.",
      "The lecture program:<pre>// more than one returning value\n#include &lt;iostream&gt;\nusing namespace std;\nvoid prevnext (int x, int&amp; prev, int&amp; next)\n{\n  prev = x-1;\n  next = x+1;\n}\nint main ()\n{\n  int x=100, y, z;\n  prevnext (x, y, z);\n  cout &lt;&lt; \"Previous=\" &lt;&lt; y &lt;&lt; \", Next=\" &lt;&lt; z;\n  return 0;\n}</pre><b>Output:</b> Previous=99, Next=101",
      "<b>Trace:</b> main's x (100) is copied into the function's own x. prev is y, so <code>prev = x-1</code> stores 99 in y. next is z, so <code>next = x+1</code> stores 101 in z. y and z had no value before the call, and that is fine because the function only writes into them.",
      "<b>Rule of thumb:</b> inputs by value, results by reference. Here x is an input; prev and next are results."
     ],
     "fig": [
      "cp-prevnext"
     ],
     "figAt": {
      "cp-prevnext": 2
     },
     "figH": {
      "cp-prevnext": "Two results from one void function"
     }
    },
    {
     "h": "Default values in parameters",
     "pts": [
      "When declaring a function we can specify a <b>default value for each of the last parameters</b>. We use the <b>assignment operator (=)</b> and a value in the function declaration: <code>int divide (int a, int b=2)</code>.",
      "(1) If a value for that parameter is <b>not passed</b> when the function is called, <b>the default value is used</b>.<br>(2) If a value <b>is specified</b>, the default value is <b>ignored</b> and the passed value is used instead.",
      "The lecture program:<pre>// default values in functions\n#include &lt;iostream&gt;\nusing namespace std;\nint divide (int a, int b=2)\n{\n  int r;\n  r=a/b;\n  return (r);\n}\nint main ()\n{\n  cout &lt;&lt; divide (12);\n  cout &lt;&lt; endl;\n  cout &lt;&lt; divide (20,4);\n  return 0;\n}</pre><b>Output:</b><pre>6\n5</pre>",
      "<b>First call</b> <code>divide (12)</code>: one argument only, but the function allows up to two, so b takes 2 and the result is <b>12/2 = 6</b>. <b>Second call</b> <code>divide (20,4)</code>: the default b=2 is ignored, b takes 4 and the result is <b>20/4 = 5</b>.",
      "<b>\"The last parameters\" means from the right.</b> <code>int f(int a, int b=2, int c=3)</code> is legal; <code>int f(int a=1, int b)</code> is a compile error, because b after it has no default ‡",
      "Arguments fill the parameters <b>from left to right</b>. With <code>int vol(int l, int w=2, int h=3)</code> returning l*w*h: vol(4) = 4*2*3 = <b>24</b>, vol(4,5) = 4*5*3 = <b>60</b>, vol(4,5,6) = <b>120</b>. You cannot skip w and give only h ‡",
      "If the function has a prototype, write the default <b>once, in the prototype</b>, and not again in the definition below main ‡"
     ],
     "fig": [
      "cp-defaults"
     ],
     "figAt": {
      "cp-defaults": 5
     },
     "figH": {
      "cp-defaults": "Who fills each parameter: the call or the default?"
     }
    },
    {
     "h": "Function overloading: definition and rules",
     "pts": [
      "In C++ two different functions can have the <b>same name</b> if their <b>parameter types or number are different</b> (different signatures). You can give the same name to more than one function if they have either <b>a different number of parameters</b> or <b>different types in their parameters</b>. This is called <b>function overloading</b>.",
      "Function overloading is used to create several functions of the same name that perform <b>similar tasks, but on different data types</b>.",
      "The C++ compiler selects the proper function to call by examining the <b>number, types and order</b> of the arguments in the call.",
      "For example, many functions in the <b>math library</b> are overloaded for different numeric types. The C++ standard requires <b>float, double and long double</b> overloaded versions of the math library functions.",
      "<b>The return type does not count.</b> The signature is the name and the parameter types only (Lecture 8), so two functions that differ only in the return type have the same signature: compilation error."
     ],
     "table": [
      [
       "Pair of functions",
       "Legal overloading?",
       "Reason"
      ],
      [
       "<code>int f(int)</code><br><code>int f(int, int)</code>",
       "Yes",
       "Different number"
      ],
      [
       "<code>int f(int)</code><br><code>double f(double)</code>",
       "Yes",
       "Different types"
      ],
      [
       "<code>void f(int, double)</code><br><code>void f(double, int)</code>",
       "Yes",
       "Different order of types"
      ],
      [
       "<code>int f(int)</code><br><code>double f(int)</code>",
       "No",
       "Only the return type differs"
      ],
      [
       "<code>int f(int a)</code><br><code>int f(int b)</code>",
       "No",
       "Only the parameter name differs ‡"
      ]
     ],
     "fig": [
      "cp-sigcheck"
     ],
     "figAt": {
      "cp-sigcheck": 4
     },
     "figH": {
      "cp-sigcheck": "Legal overloading or compile error? You judge"
     }
    },
    {
     "h": "Overloading examples: square and operate",
     "pts": [
      "<b>square</b>, one version for int and one for double:<pre>// overloaded function\n#include &lt;iostream&gt;\nusing namespace std;\nint square (int x)\n{\n  cout &lt;&lt; \"square of integer \" &lt;&lt; x &lt;&lt; \" is \";\n  return (x * x);\n}\ndouble square (double y)\n{\n  cout &lt;&lt; \"square of double \" &lt;&lt; y &lt;&lt; \" is \";\n  return (y * y);\n}\nint main ( ) {\n  cout &lt;&lt; square (7);     // calls int version\n  cout &lt;&lt; \"\\n\";\n  cout &lt;&lt; square (7.5);   // calls double version\n  cout &lt;&lt; \"\\n\";\n  return 0;\n}</pre><b>Output:</b><pre>square of integer 7 is 49\nsquare of double 7.5 is 56.25</pre>",
      "The function prints its sentence <b>first</b>, then returns the value that main prints. <b>Slide note:</b> the slide writes the texts without the spaces, so its code would really print \"square of integer7is49\"; the spaces above are needed to get the output it shows ‡",
      "<b>operate</b>, same name but the two bodies do different work:<pre>// overloaded function\n#include &lt;iostream&gt;\nusing namespace std;\nint operate (int a, int b)\n{\n  return (a*b);\n}\nfloat operate (float a, float b)\n{\n  return (a/b);\n}\nint main () {\n  int x=5,y=2;\n  float n=5.0,m=2.0;\n  cout &lt;&lt; operate (x,y);\n  cout &lt;&lt; \"\\n\";\n  cout &lt;&lt; operate (n,m);\n  cout &lt;&lt; \"\\n\";\n  return 0;\n}</pre><b>Output:</b><pre>10\n2.5</pre>",
      "Called with <b>two ints</b>, it calls the function that has two int parameters: 5*2 = 10 (multiply). Called with <b>two floats</b>, it calls the one with two float parameters: 5.0/2.0 = 2.5 (divide).",
      "<b>char and text in overloading</b> (Exam 2023/24 idea): with only an int and a string version of a function, <code>'a'</code> in single quotes is a char and goes to the <b>int</b> version as its ASCII code (a = 97, b = 98), while <code>\"a\"</code> in double quotes goes to the <b>string</b> version, where + joins the texts ‡",
      "<b>Ambiguous call:</b> <code>operate(5, 2.5f)</code> mixes int and float. Neither version fits better, so the compiler reports an error (\"ambiguous\"). <code>operate(5.0, 2.0)</code> fails too, because 5.0 written directly is a double, not a float ‡"
     ],
     "fig": [
      "cp-overpick"
     ],
     "figAt": {
      "cp-overpick": 5
     },
     "figH": {
      "cp-overpick": "Tap a call: which version does the compiler choose?"
     }
    },
    {
     "h": "Lab program: area of square, rectangle and circle",
     "pts": [
      "<b>Task:</b> write a program that calculates the area of a square, a rectangle and a circle. One name, <b>cal_area</b>, three versions:<pre>#include &lt;iostream&gt;\n#include &lt;iomanip&gt;\nusing namespace std;\nint cal_area(int);          // square\nint cal_area(int, int);     // rectangle\ndouble cal_area(double);    // circle\nint main() {\n  float rad = 0;\n  cout &lt;&lt; \"Enter Radius of circle \\n\";\n  cin &gt;&gt; rad;\n  cout &lt;&lt; \"Circle Area = \\t\"\n       &lt;&lt; cal_area(rad) &lt;&lt; endl;\n  cout &lt;&lt; \"Area of Rectangle = \" &lt;&lt; setw(20)\n       &lt;&lt; cal_area(8, 4) &lt;&lt; endl;\n  cout &lt;&lt; \"Area of Square = \\t\" &lt;&lt; setw(20)\n       &lt;&lt; cal_area(12) &lt;&lt; endl;\n  return 0;\n}\n// Calculate area of Square\nint cal_area(int l)\n{ return l*l; }\n// Calculate area of Rectangle\nint cal_area(int L, int W)\n{ return L*W; }\n// Calculate area of Circle\ndouble cal_area(double radius)\n{\n  double pi = 3.14;\n  double area = pi * radius * radius;\n  return area;\n}</pre><b>Run with radius 5:</b> circle <b>78.5</b>, rectangle <b>32</b>, square <b>144</b>.",
      "<b>How each call is matched:</b> cal_area(12) has one int, so square: 12*12 = 144. cal_area(8, 4) has two ints, so rectangle: 8*4 = 32. cal_area(rad) has one float; it goes to the <b>double</b> version (float widens to double ‡), so circle: 3.14*5*5 = 78.5.",
      "The lab adds a <b>fourth version that returns through a reference</b>:<pre>void cal_area(double r, double pi, double&amp; area)\n{ area = pi*r*r; }</pre>It is legal overloading (three parameters). It returns nothing; the result comes out in the third argument: <code>double s; cal_area(5, 3.14, s);</code> makes s = 78.5. The lab never calls it.",
      "<b>Lab slide errors</b> (corrected above): <code>Flaot</code> must be float, <code>Cout</code> must be cout, the curly quotes must be straight, and <code>void main()</code> must be int main() in standard C++ ‡"
     ],
     "fig": [
      "cp-calarea"
     ],
     "figAt": {
      "cp-calarea": 1
     },
     "figH": {
      "cp-calarea": "The lab program: three calls, three versions"
     }
    },
    {
     "h": "Exam program: two areas with overloading",
     "pts": [
      "Three finals asked for the area of a <b>circle with a rectangle or a triangle \"using function overloading\"</b>. The marks are in: the same name twice, different parameter lists, the right formulas, and both calls in main. This pattern answers all of them (our version).",
      "<pre>#include &lt;iostream&gt;\nusing namespace std;\ndouble area(double r)              // circle\n{ return 3.14 * r * r; }\n\ndouble area(double l, double w)    // rectangle\n{ return l * w; }\n\nint main() {\n  double r, l, w;\n  cout &lt;&lt; \"Enter r, l and w: \";\n  cin &gt;&gt; r &gt;&gt; l &gt;&gt; w;\n  cout &lt;&lt; \"Circle = \" &lt;&lt; area(r) &lt;&lt; endl;\n  cout &lt;&lt; \"Rectangle = \" &lt;&lt; area(l, w) &lt;&lt; endl;\n  return 0;\n}</pre><b>Run</b> with 3, 4 and 2.5: Circle = 28.26, Rectangle = 10 (3.14*3*3 and 4*2.5).",
      "For a <b>triangle</b>, change the second body to <code>return 0.5 * b * h;</code>. Never write 1/2*b*h: 1/2 is integer division and gives 0.",
      "<b>Trap:</b> rectangle and triangle both take <b>two doubles</b>, so they cannot both be called area in the same program: the same signature twice is a compile error. Give one of them another name."
     ]
    },
    {
     "h": "Function template minimum (Sheet 9)",
     "pts": [
      "Templates are <b>not in the slides</b>; only Sheet 9 asks: \"write a program that uses a function template called minimum to determine the smaller of two arguments\". Learn this one program.",
      "A <b>function template</b> is one function written for a general type <b>T</b>. The compiler puts the real type (int, double, char) in place of T according to the arguments in the call ‡",
      "<pre>#include &lt;iostream&gt;\nusing namespace std;\ntemplate &lt;class T&gt;\nT minimum(T a, T b)\n{\n  if (a &lt; b)\n    return a;\n  else\n    return b;\n}\nint main() {\n  cout &lt;&lt; minimum(7, 3) &lt;&lt; endl;\n  cout &lt;&lt; minimum(2.5, 4.1) &lt;&lt; endl;\n  cout &lt;&lt; minimum('d', 'b') &lt;&lt; endl;\n  return 0;\n}</pre><b>Output:</b><pre>3\n2.5\nb</pre>T is int, then double, then char (b comes before d in ASCII) ‡",
      "<b>Line by line:</b> <code>template &lt;class T&gt;</code> comes directly before the function and has no semicolon. Then T is used as the return type and as the type of both parameters. <code>template &lt;typename T&gt;</code> means the same ‡",
      "<b>Both arguments must have the same type:</b> <code>minimum(3, 4.5)</code> does not compile, because T cannot be int and double together. Write <code>minimum(3.0, 4.5)</code> ‡",
      "<b>Overloading versus template:</b> overloading = you write several functions with one name, and the bodies may differ. Template = you write one body, and it works for many types ‡"
     ],
     "fig": [
      "cp-minimum"
     ],
     "figAt": {
      "cp-minimum": 2
     },
     "figH": {
      "cp-minimum": "One template: watch T turn into a real type"
     }
    },
    {
     "h": "Find the error: the usual mistakes",
     "pts": [
      "Every row in the table was compiled. <b>Two kinds</b> of mistake: the compiler stops you (compile error), or the program runs and gives a <b>wrong result</b> (logic error), like the forgotten &amp;. Rows with no slide behind them are standard C++ ‡",
      "<b>Practice (our question, exam style):</b> this program has five errors. twice() must double x in main, and rect(3) should use a default height of 2.<pre>int area(int side)\n{ return side * side; }\ndouble area(int r)\n{ return 3.14 * r * r; }\nint rect(int w = 2, int h)\n{ return w * h; }\nvoid twice(int n)\n{ n = n * 2; }\nint main() {\n  int x = 5;\n  twice(10);\n  cout &lt;&lt; area(x) &lt;&lt; endl;\n  cout &lt;&lt; area(2.0) &lt;&lt; endl;\n  cout &lt;&lt; rect() &lt;&lt; endl;\n  return 0;\n}</pre>",
      "<b>The five corrections:</b><br>(1) <code>double area(int r)</code> has the same signature as the first area: write <code>double area(double r)</code>.<br>(2) <code>int w = 2, int h</code>: the default must be on the last parameter: <code>int w, int h = 2</code>.<br>(3) <code>twice(int n)</code> changes a copy: write <code>int&amp; n</code>.<br>(4) <code>twice(10)</code>: a reference needs a variable: <code>twice(x)</code>.<br>(5) <code>rect()</code>: w has no default, so it must be passed: <code>rect(3)</code>.",
      "<b>Corrected program and run:</b><pre>int area(int side)\n{ return side * side; }\ndouble area(double r)\n{ return 3.14 * r * r; }\nint rect(int w, int h = 2)\n{ return w * h; }\nvoid twice(int&amp; n)\n{ n = n * 2; }\nint main() {\n  int x = 5;\n  twice(x);\n  cout &lt;&lt; area(x) &lt;&lt; endl;\n  cout &lt;&lt; area(2.0) &lt;&lt; endl;\n  cout &lt;&lt; rect(3) &lt;&lt; endl;\n  return 0;\n}</pre><b>Output:</b><pre>100\n12.56\n6</pre>x becomes 10, so area(10) = 100; area(2.0) = 3.14*2*2 = 12.56; rect(3) = 3*2 = 6."
     ],
     "table": [
      [
       "Wrong code",
       "What happens",
       "Correction"
      ],
      [
       "<code>void duplicate(int a)</code><br>to change x",
       "Runs, but x is unchanged",
       "<code>void duplicate(int&amp; a)</code>"
      ],
      [
       "<code>duplicate(5)</code><br>with <code>int&amp; a</code>",
       "Compile error: 5 is not a variable",
       "<code>duplicate(x)</code>"
      ],
      [
       "<code>duplicate(x)</code><br>x is double, <code>int&amp; a</code>",
       "Compile error: types must match",
       "Declare x as int"
      ],
      [
       "<code>duplicate(&amp;x)</code>",
       "Compile error",
       "<code>duplicate(x)</code>"
      ],
      [
       "<code>int f(int a=1, int b)</code>",
       "Compile error: b has no default",
       "<code>int f(int a, int b=1)</code>"
      ],
      [
       "<code>divide()</code><br>with <code>int a, int b=2</code>",
       "Compile error: too few arguments",
       "<code>divide(12)</code>"
      ],
      [
       "Default in the prototype and again in the definition",
       "Compile error",
       "Keep it in the prototype only"
      ],
      [
       "<code>int f(int a)</code><br><code>double f(int a)</code>",
       "Compile error: same signature",
       "Change a parameter type or the number"
      ],
      [
       "<code>int f(int a)</code><br><code>int f(int a, int b=2)</code><br>then <code>f(5)</code>",
       "Compile error: ambiguous call",
       "Remove the default or one version"
      ],
      [
       "<code>&amp;</code> in the prototype but not in the definition",
       "Build error: the prototype has no matching definition",
       "Same header in both"
      ],
      [
       "<code>cout &lt;&lt; duplicate(x);</code><br>void function",
       "Compile error: void has no value",
       "<code>duplicate(x); cout &lt;&lt; x;</code>"
      ]
     ]
    },
    {
     "h": "From the lecture notes book: passing arrays to functions, and swap",
     "pts": [
      "The slides stop at single variables. The course's lecture notes book adds arrays as arguments, and the practice exercises 5.4 and 5.5 need them.",
      "<b>In the function:</b> write the type, a name and <b>empty brackets</b>: <code>int arg[]</code>. Add a second parameter for the length, because the function cannot know it.<br><b>In the call:</b> write the array name <b>without brackets</b>.<pre>#include &lt;iostream&gt;\nusing namespace std;\nvoid printarray(int arg[], int length) {\n  for (int n = 0; n &lt; length; n++)\n    cout &lt;&lt; arg[n] &lt;&lt; \" \";\n  cout &lt;&lt; \"\\n\";\n}\nint main() {\n  int first[] = {5, 10, 15};\n  int second[] = {2, 4, 6, 8, 10};\n  printarray(first, 3);\n  printarray(second, 5);\n  return 0;\n}</pre><b>Output:</b><pre>5 10 15\n2 4 6 8 10</pre>",
      "<b>What is really passed is the address of the first element</b> (the array name, Lecture 6). C++ does not copy the whole array. So, as with pass by reference, the function <b>can change the original elements</b>, and no &amp; is needed.",
      "<b>One element</b> such as <code>m[2]</code> is an ordinary value: it is passed <b>by value</b>, so the original is safe. Compare both:<pre>#include &lt;iostream&gt;\nusing namespace std;\nvoid addOne(int a[], int size) {\n  for (int i = 0; i &lt; size; i++)\n    a[i]++;\n}\nvoid change(int x) { x = 100; }\nint main() {\n  int m[3] = {7, 8, 9};\n  addOne(m, 3);\n  change(m[2]);\n  cout &lt;&lt; m[0] &lt;&lt; \" \" &lt;&lt; m[1]\n       &lt;&lt; \" \" &lt;&lt; m[2];\n  return 0;\n}</pre><b>Output:</b> <code>8 9 10</code>. addOne changed the whole array 7 8 9; change(m[2]) changed only a copy.",
      "<b>2D arrays:</b> only the <b>first</b> brackets may be empty; the other sizes must be written: <code>void f(int a[][4])</code>, <code>void g(int b[][3][4])</code>. The compiler needs them to find the elements.",
      "<b>Sort two numbers with swap by reference</b> (the book's example):<pre>void swap(float &amp;x, float &amp;y)\n{\n  float temp;\n  temp = x;\n  x = y;\n  y = temp;\n}\n// in main:\nif (a &gt; b)\n  swap(a, b);</pre>With a = 9 and b = 4 the output of a and b is 4 9. Without the &amp; signs nothing would change.",
      "<b>Which way to choose?</b> By value is the safe default: a function cannot damage the caller's variables, but it can return only one value. Use by reference when the function must change an argument or give back more than one value."
     ]
    }
   ],
   "cards": [
    [
     "What are the two ways to pass arguments to a function?",
     "Pass-by-value and pass-by-reference."
    ],
    [
     "Pass by value (definition)",
     "When calling a function with parameters, a copy of the argument's value is made and passed to the called function. Changes to the copy do not affect the original variable's value in the caller."
    ],
    [
     "Pass by reference (definition)",
     "When calling a function with parameters, the variable itself is passed to the called function, and the original variable can be modified directly by the called function."
    ],
    [
     "Which sign makes a parameter pass by reference, and where is it written?",
     "The ampersand sign &, after the type of the parameter: int& a."
    ],
    [
     "Argument versus (formal) parameter",
     "Argument: the value or variable written in the call. Parameter (formal parameter): the variable declared in the function header."
    ],
    [
     "duplicate(int& a, int& b, int& c) doubles each one. x=1, y=3, z=7. What is printed after the call?",
     "x=2, y=6, z=14"
    ],
    [
     "Same duplicate program without the & signs: what is printed?",
     "x=1, y=3, z=7. Only copies were doubled; the program still compiles."
    ],
    [
     "How can a function give back more than one value?",
     "Use reference parameters: each one carries a result out. Example: void prevnext(int x, int& prev, int& next)."
    ],
    [
     "prevnext(100, y, z): what are y and z?",
     "y = 99 and z = 101."
    ],
    [
     "Default value in a parameter: what is it and how is it written?",
     "A value used when that argument is not passed. Written with the assignment operator in the declaration: int divide(int a, int b=2)."
    ],
    [
     "What happens to the default value if the call passes a value?",
     "The default value is ignored and the passed value is used instead."
    ],
    [
     "Which parameters may have default values?",
     "The last parameters (from the right). After a parameter with a default, every parameter must have a default."
    ],
    [
     "int divide(int a, int b=2) returns a/b. Results of divide(12) and divide(20,4)?",
     "6 (12/2, default used) and 5 (20/4, default ignored)."
    ],
    [
     "Function overloading (definition)",
     "Two or more functions with the same name but a different number of parameters or different types in their parameters (different signatures)."
    ],
    [
     "What is function overloading used for?",
     "To create several functions of the same name that perform similar tasks, but on different data types."
    ],
    [
     "How does the C++ compiler choose between overloaded functions?",
     "By examining the number, types and order of the arguments in the call."
    ],
    [
     "Can two functions differ only in the return type?",
     "No. The return type is not part of the signature, so it is a compilation error."
    ],
    [
     "Overloaded versions of the math library functions required by the C++ standard",
     "float, double and long double."
    ],
    [
     "operate(int,int) returns a*b and operate(float,float) returns a/b. Outputs for ints 5,2 and floats 5.0,2.0?",
     "10 and 2.5"
    ],
    [
     "Header of the function template minimum (Sheet 9)",
     "template <class T>\nT minimum(T a, T b)\nIt returns a if a < b, else b."
    ],
    [
     "How do you pass an array to a function?",
     "Parameter: type, name and empty brackets, plus the size: void f(int a[], int size). Call: f(m, 3); with the array name only."
    ],
    [
     "Can a function change the elements of an array passed to it?",
     "Yes. The array name is the address of the first element, so the function works on the original array. One element, like f(a[2]), is passed by value and stays unchanged."
    ]
   ],
   "qa": [
    [
     "Consider function Template minimum; write a program that uses a function template called minimum to determine the smaller of two arguments.",
     "#include <iostream>\nusing namespace std;\ntemplate <class T>\nT minimum(T a, T b)\n{\n  if (a < b)\n    return a;\n  else\n    return b;\n}\nint main()\n{\n  int x, y;\n  cout << \"Enter two integers: \";\n  cin >> x >> y;\n  cout << \"Minimum = \" << minimum(x, y) << endl;\n  cout << \"Minimum = \" << minimum(2.5, 1.5) << endl;\n  return 0;\n}\n\nRun with 9 and 4: Minimum = 4, then Minimum = 1.5.\nT is replaced by int in the first call and by double in the second. Both arguments of one call must have the same type.",
     "Sheet 9"
    ],
    [
     "Write a program that calculates the area of a square, a rectangle and a circle (use one function name, cal_area).",
     "#include <iostream>\nusing namespace std;\nint cal_area(int l)              // square\n{ return l * l; }\nint cal_area(int L, int W)       // rectangle\n{ return L * W; }\ndouble cal_area(double radius)   // circle\n{ return 3.14 * radius * radius; }\nint main()\n{\n  double rad;\n  cout << \"Enter Radius of circle\\n\";\n  cin >> rad;\n  cout << \"Circle Area = \" << cal_area(rad) << endl;\n  cout << \"Area of Rectangle = \" << cal_area(8, 4) << endl;\n  cout << \"Area of Square = \" << cal_area(12) << endl;\n  return 0;\n}\n\nRun with radius 5: 78.5, 32 and 144.\nThe compiler chooses by the arguments: one double = circle, two ints = rectangle, one int = square.",
     "Lab sheet"
    ],
    [
     "What is the difference between passing arguments by value and by reference? Give one example of each.",
     "By value: a copy of the argument's value is made and passed to the called function. Changes to the copy do not affect the original variable. Example: int addition(int a, int b).\n\nBy reference: the variable itself is passed, and the original variable can be modified directly by the called function. The ampersand sign & is written after the type of the parameter. Example: void duplicate(int& a, int& b, int& c), which changes x=1, y=3, z=7 into x=2, y=6, z=14."
    ],
    [
     "In the duplicate program, what happens if the & signs are removed? Explain.",
     "The header becomes void duplicate (int a, int b, int c), so a, b and c receive copies of x, y and z. The function doubles the copies only. The program compiles and runs, but the output is x=1, y=3, z=7: the values without having been modified."
    ],
    [
     "A return statement gives back one value only. Write a function that gives back two results: the sum and the average of three integers. Show a run.",
     "#include <iostream>\nusing namespace std;\nvoid stats(int a, int b, int c, int& sum, double& avg)\n{\n  sum = a + b + c;\n  avg = sum / 3.0;\n}\nint main()\n{\n  int s;\n  double v;\n  stats(4, 7, 10, s, v);\n  cout << \"Sum = \" << s << \", Average = \" << v;\n  return 0;\n}\n\nOutput: Sum = 21, Average = 7.\nThe three numbers are inputs (by value); sum and avg are results (by reference). Divide by 3.0, not 3, to avoid integer division."
    ],
    [
     "Explain default values in parameters using int divide (int a, int b=2). What do divide(12) and divide(20,4) return?",
     "When declaring a function we can give a default value to each of the last parameters, using the assignment operator. If no value is passed for that parameter, the default value is used; if a value is passed, the default is ignored.\n\ndivide(12): only a is given, so b = 2 and the result is 12/2 = 6.\ndivide(20,4): b takes 4 instead of the default, so the result is 20/4 = 5."
    ],
    [
     "What is function overloading? When is it allowed, and how does the compiler choose the right function?",
     "Function overloading means that two or more different functions have the same name. It is allowed if their signatures are different: a different number of parameters or different types in their parameters. A different return type alone is not enough (compilation error).\n\nIt is used to create several functions of the same name that perform similar tasks, but on different data types.\n\nThe compiler selects the proper function by examining the number, types and order of the arguments in the call. Example: square(7) calls int square(int), and square(7.5) calls double square(double)."
    ],
    [
     "Trace this function and give the output: void mix(int a, int& b) { a = a + b; b = a * 2; } called as mix(x, y) with x = 4 and y = 5, then x and y are printed.",
     "a is a copy of x, so a = 4. b is another name for y, so b = 5.\na = 4 + 5 = 9 (only the copy changes).\nb = 9 * 2 = 18 (this is y itself).\nAfter the call: x = 4 and y = 18, so the output is 4 18."
    ],
    [
     "Write C++ code to read an array of ten names and ages, telling if the person has reached the age of 21. Use functions.",
     "#include <iostream>\n#include <string>\nusing namespace std;\nconst int SIZE = 10;\nvoid readData(string n[], int a[]) {\n  for (int i = 0; i < SIZE; i++) {\n    cout << \"Name and age: \";\n    cin >> n[i] >> a[i];\n  }\n}\nvoid check(string n[], int a[]) {\n  for (int i = 0; i < SIZE; i++) {\n    cout << n[i];\n    if (a[i] >= 21)\n      cout << \" has reached 21\\n\";\n    else\n      cout << \" has not reached 21\\n\";\n  }\n}\nint main() {\n  string names[SIZE];\n  int ages[SIZE];\n  readData(names, ages);\n  check(names, ages);\n  return 0;\n}\nA person of exactly 21 has reached 21, so the test is >=. The arrays filled in readData are the original ones in main, so check sees the values.",
     "Lecture notes book, exercise 5.4"
    ],
    [
     "Write a C++ program to read 50 integers, calculate the summation and print it. Use arrays and functions.",
     "#include <iostream>\nusing namespace std;\nconst int SIZE = 50;\nvoid readAll(int a[], int size) {\n  for (int i = 0; i < size; i++)\n    cin >> a[i];\n}\nint sumAll(int a[], int size) {\n  int sum = 0;\n  for (int i = 0; i < size; i++)\n    sum += a[i];\n  return sum;\n}\nint main() {\n  int nums[SIZE];\n  readAll(nums, SIZE);\n  cout << \"Sum = \" << sumAll(nums, SIZE);\n  return 0;\n}\nWith the numbers 1 to 50 it prints Sum = 1275.",
     "Lecture notes book, exercise 5.5"
    ]
   ],
   "quiz": [
    {
     "q": "What is the output of the lecture program?<pre>void duplicate (int&amp; a, int&amp; b, int&amp; c)\n{\n  a*=2;\n  b*=2;\n  c*=2;\n}\nint main ()\n{\n  int x=1, y=3, z=7;\n  duplicate (x, y, z);\n  cout &lt;&lt; \"x=\" &lt;&lt; x &lt;&lt; \", y=\" &lt;&lt; y\n       &lt;&lt; \", z=\" &lt;&lt; z;\n  return 0;\n}</pre>",
     "o": [
      [
       "x=1, y=3, z=7",
       "This is the output without the &amp; signs, when the function doubles copies only."
      ],
      [
       "x=2, y=6, z=14",
       "Correct. a, b and c are the variables x, y and z themselves, so each one is doubled."
      ],
      [
       "x=2, y=3, z=7",
       "All three parameters have the &amp; sign, not only the first, so y and z change too."
      ],
      [
       "x=1, y=9, z=49",
       "These are squares. The operator *=2 multiplies by 2, it does not raise to the power 2."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "If the function had been declared as <code>void duplicate (int a, int b, int c)</code> and called with x=1, y=3, z=7, what would the program print for x, y and z?",
     "o": [
      [
       "x=1, y=3, z=7",
       "Correct. Without the ampersand signs only copies are passed, so the values are printed without having been modified."
      ],
      [
       "x=2, y=6, z=14",
       "This needs the &amp; signs. Doubling a copy never reaches x, y and z in main."
      ],
      [
       "Nothing, a compilation error occurs",
       "Passing by value is legal C++; the program compiles, it only stops changing the originals."
      ],
      [
       "x=0, y=0, z=0",
       "Copying a variable does not clear it; the originals keep the values they had before the call."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "What does this lecture program print?<pre>void prevnext (int x, int&amp; prev, int&amp; next)\n{\n  prev = x-1;\n  next = x+1;\n}\nint main ()\n{\n  int x=100, y, z;\n  prevnext (x, y, z);\n  cout &lt;&lt; \"Previous=\" &lt;&lt; y &lt;&lt; \", Next=\" &lt;&lt; z;\n  return 0;\n}</pre>",
     "o": [
      [
       "Previous=100, Next=100",
       "y and z do not receive x itself; they receive x-1 and x+1 through the reference parameters."
      ],
      [
       "Previous=101, Next=99",
       "The order is reversed: prev is tied to y and gets x-1, next is tied to z and gets x+1."
      ],
      [
       "An error, because a void function cannot give back values",
       "It has no return value, but its two reference parameters carry the results out."
      ],
      [
       "Previous=99, Next=101",
       "Correct. prev is y itself and next is z itself, so 100-1 and 100+1 are stored in them."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "What is the output of the lecture program?<pre>int divide (int a, int b=2)\n{\n  int r;\n  r=a/b;\n  return (r);\n}\nint main ()\n{\n  cout &lt;&lt; divide (12);\n  cout &lt;&lt; endl;\n  cout &lt;&lt; divide (20,4);\n  return 0;\n}</pre>",
     "o": [
      [
       "6 then 10",
       "10 is 20/2. The default b=2 is ignored in the second call because 4 was passed."
      ],
      [
       "12 then 5",
       "divide(12) still divides: b takes its default value 2, so the result is 6, not 12."
      ],
      [
       "6 then 5",
       "Correct. The first call uses the default: 12/2 = 6. The second uses the passed value: 20/4 = 5."
      ],
      [
       "A compilation error in divide (12)",
       "One argument is enough here, because the second parameter has a default value."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "What is the output of the lecture program?<pre>int operate (int a, int b)\n{\n  return (a*b);\n}\nfloat operate (float a, float b)\n{\n  return (a/b);\n}\nint main () {\n  int x=5,y=2;\n  float n=5.0,m=2.0;\n  cout &lt;&lt; operate (x,y);\n  cout &lt;&lt; \"\\n\";\n  cout &lt;&lt; operate (n,m);\n  cout &lt;&lt; \"\\n\";\n  return 0;\n}</pre>",
     "o": [
      [
       "10 then 10",
       "The second call passes floats, so it runs the float version, which divides instead of multiplying."
      ],
      [
       "10 then 2.5",
       "Correct. Two ints call the multiplying version, 5*2 = 10; two floats call the dividing version, 5.0/2.0 = 2.5."
      ],
      [
       "2.5 then 10",
       "The versions are swapped here: the int version multiplies and the float version divides."
      ],
      [
       "10 then 2",
       "2 would be integer division, but n and m are floats, so the fraction is kept."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Consider function Template minimum; write a program that uses a function template called minimum to determine the smaller of two arguments. Which function is correct for this program?",
     "o": [
      [
       "<pre>template &lt;class T&gt;\nT minimum(T a, T b)\n{ if (a &lt; b) return a;\n  else return b; }</pre>",
       "Correct. T is the general type of both parameters and of the result, and the smaller argument is returned."
      ],
      [
       "<pre>T minimum(T a, T b)\n{ if (a &lt; b) return a;\n  else return b; }</pre>",
       "The line template &lt;class T&gt; is missing, so the compiler does not know what T is."
      ],
      [
       "<pre>template &lt;class T&gt;\nT minimum(T a, T b)\n{ if (a &gt; b) return a;\n  else return b; }</pre>",
       "The comparison is reversed: this returns the larger argument, so it is a maximum function."
      ],
      [
       "<pre>int minimum(int a, int b)\n{ if (a &lt; b) return a;\n  else return b; }</pre>",
       "This finds the smaller of two ints, but it is an ordinary function, not a function template."
      ]
     ],
     "a": 0,
     "src": "Sheet 9"
    },
    {
     "q": "In the lab program, cal_area has the versions <code>int cal_area(int)</code>, <code>int cal_area(int, int)</code> and <code>double cal_area(double)</code> for the square, the rectangle and the circle (pi = 3.14). The user enters the radius 5 into a float variable rad. What are <code>cal_area(rad)</code>, <code>cal_area(8, 4)</code> and <code>cal_area(12)</code>?",
     "o": [
      [
       "25, 32, 144",
       "25 is the square version. rad is a float, so it goes to the double version, the circle."
      ],
      [
       "78.5, 32, 452.16",
       "452.16 is a circle of radius 12, but 12 is an int, so the square version runs."
      ],
      [
       "78.5, 12, 144",
       "12 is 8+4. The rectangle version multiplies the two sides: 8*4 = 32."
      ],
      [
       "78.5, 32, 144",
       "Correct. Circle: 3.14*5*5 = 78.5. Rectangle: 8*4 = 32. Square: 12*12 = 144."
      ]
     ],
     "a": 3,
     "src": "Lab sheet"
    },
    {
     "q": "What is the output?<pre>void f(int a, int b)\n{\n  a = a - 3;\n  b = a * b;\n  cout &lt;&lt; a &lt;&lt; \" \" &lt;&lt; b &lt;&lt; \" \";\n}\nint main()\n{\n  int x = 9, y = 4;\n  f(x, y);\n  cout &lt;&lt; x &lt;&lt; \" \" &lt;&lt; y;\n  return 0;\n}</pre>",
     "o": [
      [
       "6 24 6 24",
       "This is the result with int&amp; parameters. Here x and y were copied, so main keeps 9 and 4."
      ],
      [
       "9 4 9 4",
       "Inside the function the copies do change: a becomes 6 and b becomes 24 before they are printed."
      ],
      [
       "6 24 9 4",
       "Correct. The copies become 9-3 = 6 and 6*4 = 24; x and y in main are not affected."
      ],
      [
       "6 36 9 4",
       "36 uses the old a (9*4). The line a = a - 3 runs first, so b = 6*4 = 24."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the output?<pre>void mix(int&amp; a, int b)\n{\n  b = b + 1;\n  a = a * b;\n}\nint main()\n{\n  int x = 6, y = 2;\n  mix(x, y);\n  cout &lt;&lt; x &lt;&lt; \" \" &lt;&lt; y;\n  return 0;\n}</pre>",
     "o": [
      [
       "18 2",
       "Correct. b is a copy, 2+1 = 3; a is x itself, 6*3 = 18. So x changes and y stays 2."
      ],
      [
       "18 3",
       "The parameter b has no &amp; sign, so adding 1 changes a copy and y stays 2."
      ],
      [
       "12 2",
       "12 is 6*2. The line b = b + 1 runs first, so the multiplication uses 3."
      ],
      [
       "6 2",
       "x does change, because the parameter a is declared with the &amp; sign."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the output?<pre>void swapNum(int&amp; a, int&amp; b)\n{\n  int t = a;\n  a = b;\n  b = t;\n}\nint main()\n{\n  int m = 15, n = 40;\n  swapNum(m, n);\n  cout &lt;&lt; m &lt;&lt; \" \" &lt;&lt; n;\n  return 0;\n}</pre>",
     "o": [
      [
       "15 40",
       "This happens when the parameters are passed by value; here both have the &amp; sign."
      ],
      [
       "40 40",
       "This is swapping without the temporary variable. Here t keeps 15 before a is overwritten."
      ],
      [
       "15 15",
       "The value 40 is not lost: a = b stores it in m before n receives t."
      ],
      [
       "40 15",
       "Correct. t = 15, then m becomes 40, then n becomes 15. The originals are swapped."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which parameter list is legal in C++?",
     "o": [
      [
       "<code>int f(int a = 1, int b, int c)</code>",
       "b and c come after a default but have no default themselves, so this is a compile error."
      ],
      [
       "<code>int f(int a, int b = 2, int c = 3)</code>",
       "Correct. The defaults are given to the last parameters, starting from the right."
      ],
      [
       "<code>int f(int a = 1, int b = 2, int c)</code>",
       "The last parameter c has no default although parameters before it do, so it does not compile."
      ],
      [
       "<code>int f(int a, int b = 2, int c)</code>",
       "After b receives a default, c must have one too; the default cannot sit in the middle."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the output?<pre>int box(int l, int w = 3, int h = 2)\n{\n  return l * w * h;\n}\nint main()\n{\n  cout &lt;&lt; box(5) &lt;&lt; \" \" &lt;&lt; box(5, 4)\n       &lt;&lt; \" \" &lt;&lt; box(5, 4, 1);\n  return 0;\n}</pre>",
     "o": [
      [
       "30 60 20",
       "60 is 5*3*4, putting 4 in h. Arguments fill from left to right, so 4 goes to w: 5*4*2 = 40."
      ],
      [
       "5 20 20",
       "The missing parameters are not ignored; they take their default values 3 and 2."
      ],
      [
       "30 40 20",
       "Correct. 5*3*2 = 30, then 5*4*2 = 40, then 5*4*1 = 20 with no default used."
      ],
      [
       "30 30 30",
       "A passed value replaces the default, so the second and third results are different."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which pair of functions <b>cannot</b> be in the same program?",
     "o": [
      [
       "<code>int f(int)</code> and <code>double f(int)</code>",
       "Correct. The parameters are identical and only the return type differs, so they have the same signature."
      ],
      [
       "<code>int f(int)</code> and <code>int f(int, int)</code>",
       "The number of parameters is different, so this is legal overloading."
      ],
      [
       "<code>int f(int)</code> and <code>int f(double)</code>",
       "The parameter types are different, which is enough even with the same return type."
      ],
      [
       "<code>void f(int, double)</code> and <code>void f(double, int)</code>",
       "The order of the types is different, so the compiler can tell the two calls apart."
      ]
     ],
     "a": 0
    },
    {
     "q": "What does the C++ compiler examine to select the proper overloaded function?",
     "o": [
      [
       "The return type and the name of the variable that receives the result",
       "The return type is not part of the signature, and the receiving variable plays no role in the choice."
      ],
      [
       "The names of the parameters in the function definition",
       "Parameter names are only local names inside the function; two versions may use the same ones."
      ],
      [
       "The order in which the functions are written",
       "Writing one version first does not give it priority; the arguments of the call decide."
      ],
      [
       "The number, types and order of the arguments",
       "Correct. This is the lecture rule: the arguments in the call decide which version runs."
      ]
     ],
     "a": 3
    },
    {
     "q": "The function is <code>void duplicate (int&amp; a, int&amp; b, int&amp; c)</code> and x, y, z are int variables. Which call does <b>not</b> compile?",
     "o": [
      [
       "<code>duplicate (x, y, z);</code>",
       "This is the lecture call: three int variables for three int references."
      ],
      [
       "<code>duplicate (2, y, z);</code>",
       "Correct. 2 is a number, not a variable, so there is nothing for the reference a to change."
      ],
      [
       "<code>duplicate (z, y, x);</code>",
       "The order of the variables may change; a is then tied to z and c to x."
      ],
      [
       "<code>duplicate (x, x, x);</code>",
       "It is legal to pass one variable three times; a, b and c are then all names for x."
      ]
     ],
     "a": 1
    },
    {
     "q": "To pass the variable x by reference, the &amp; sign must be written in front of x in the function call.",
     "o": [
      [
       "True",
       "Writing &amp;x in the call passes the address of x and does not match an int&amp; parameter, so it does not compile."
      ],
      [
       "False",
       "Correct. The &amp; is written after the type of the parameter in the function header; the call is just f(x)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Reference parameters allow one function to give back more than one value to its caller.",
     "o": [
      [
       "True",
       "Correct. The lecture shows it with prevnext, which fills both prev and next in one call."
      ],
      [
       "False",
       "A return statement gives one value, but each reference parameter can carry another result out."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the output?<pre>void f(int a[], int n) {\n  for (int i = 0; i &lt; n; i++)\n    a[i] = a[i] * 2;\n}\nint main() {\n  int m[3] = {1, 2, 3};\n  f(m, 2);\n  cout &lt;&lt; m[0] &lt;&lt; m[1] &lt;&lt; m[2];\n}</pre>",
     "o": [
      [
       "123",
       "This would be right if the array were copied. The function receives the address and changes the original elements."
      ],
      [
       "246",
       "The size sent is 2, so the loop stops before m[2], which stays 3."
      ],
      [
       "243",
       "Correct. The function works on the original array, but only on the first two elements."
      ],
      [
       "A compilation error: &amp; is missing",
       "No &amp; is needed for an array parameter: its name is already an address."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which header can receive the array <code>int t[3][4]</code>?",
     "o": [
      [
       "<code>void show(int a[][])</code>",
       "Two empty brackets do not compile: the compiler does not know how long a row is."
      ],
      [
       "<code>void show(int a[3][])</code>",
       "The empty bracket is in the wrong place. Only the first one may be empty."
      ],
      [
       "<code>void show(int a)</code>",
       "This takes one int, not an array, so the call show(t) does not compile."
      ],
      [
       "<code>void show(int a[][4])</code>",
       "Correct. The first size may be left empty, and the row length 4 is given."
      ]
     ],
     "a": 3
    },
    {
     "q": "Function overloading allows multiple functions with same name but different data type or number of parameter.",
     "o": [
      [
       "True",
       "Correct. Two functions can have the same name if their parameter types or number are different (L9, Function Overloading)."
      ],
      [
       "False",
       "This is the definition from the lecture. It would be false only if the functions had the same parameters and differed in return type alone."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Arguments passed by reference to the functions: this means that when calling a function with parameters, the variable itself passed to the called function.",
     "o": [
      [
       "True",
       "Correct. Lecture wording: \"the variable itself passed to the called function. And the original variable can be modified directly\" (L9, two ways to pass arguments)."
      ],
      [
       "False",
       "Passing a copy instead of the variable itself is pass by value; the sentence describes pass by reference correctly."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Arguments passed by value to the functions means that when calling a function with parameters, the variable itself passed to the called function.",
     "o": [
      [
       "True",
       "Passing the variable itself is the definition of pass by reference, which needs the ampersand sign &amp;."
      ],
      [
       "False",
       "Correct. In pass by value a <b>copy</b> of the argument's value is made and passed (L9, two ways to pass arguments)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Function overloading is used to create the same name to more than one function if they have either a different number of parameters or different types in their parameters.",
     "o": [
      [
       "True",
       "Correct. \"You can give the same name to more than one function if they have either a different number of parameters or different types in their parameters\" (L9, Function Overloading)."
      ],
      [
       "False",
       "This is the lecture condition itself. Only a different return type would not be enough."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Function overloading is used to create several functions of the same name that perform similar tasks, but on different data types.",
     "o": [
      [
       "True",
       "Correct. This is the lecture sentence word for word (L9, Function Overloading). The functions must have different signatures."
      ],
      [
       "False",
       "Nothing in the sentence is wrong: C++ allows one name for several functions if the number or types of parameters differ."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term, Exam 2022/23 First Term, Exam 2021/22"
    },
    {
     "q": "Arguments passed by reference to the functions: this means that when calling a function with parameters, a copy of the argument's value is made and passed to the called function.",
     "o": [
      [
       "True",
       "The two definitions are swapped here. With a copy, the function could not change the original variable."
      ],
      [
       "False",
       "Correct. Making a copy is pass by <b>value</b>. In pass by reference the variable itself is passed (L9, two ways to pass arguments)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "Can we overload functions in C++?",
     "o": [
      [
       "Yes",
       "Correct. Two different functions can have the same name if their parameter types or number are different (L9, Function Overloading)."
      ],
      [
       "No",
       "The lecture overloads square and operate, and both programs work."
      ],
      [
       "Compilation Error",
       "An error appears only if the two functions have the same signature, not because of overloading itself."
      ],
      [
       "Runtime Error",
       "The compiler chooses the function at compile time, so overloading causes no run-time error."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second Term"
    },
    {
     "q": "In a function with call-by-value parameters, any changes to the formal parameters will change the arguments passed to the function.",
     "o": [
      [
       "True",
       "Changing the original argument happens only with call by reference, which uses the &amp; sign."
      ],
      [
       "False",
       "Correct. \"Changes to the copy do not affect the original variable's value in the caller\" (L9, Arguments Passed by Value)."
      ]
     ],
     "a": 1,
     "src": "Exam 2020/21"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2025/2026",
   "meta": "First term · 2 hours · 60 marks · CS102 · Dr. Mona Lackousha, Prof. Dr. Sherif Mohram",
   "note": "Transcribed from two photos (pages 1 and 2). No official key exists; every answer is ours, taken from the lectures, and every program was compiled and run. Some words at the right edge of page 2 are cut and were completed from the sentence (\"using function\", \"with an initial balance\", \"The total and average of\"). getline() is not in any lecture or lab file, so its answer is marked ‡.",
   "sections": [
    {
     "title": "Question 1 A · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "continue terminates the whole program.",
       "a": 1,
       "why": "continue only skips the remaining statements in the loop body and goes to the next iteration (L5, break and continue Statements).",
       "ow": [
        "continue does not even end the loop. Leaving the loop is the job of break, and ending main is the job of return.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "sizeof(arr)/sizeof(arr[0]) gives the number of elements in an array.",
       "a": 0,
       "why": "Size of the whole array in bytes divided by the size of one element gives the number of elements, for example 40 / 4 = 10 (L6, Examples using Arrays).",
       "ow": [
        null,
        "The lecture program uses exactly this expression and prints 10 for an array of 10 ints, so it cannot be false."
       ]
      },
      {
       "type": "tf",
       "q": "Nested loops are allowed in C++.",
       "a": 0,
       "why": "A loop can be written inside another loop, as in the time tables and star shapes examples (L5, for Repetition Statement).",
       "ow": [
        null,
        "The star shapes and the reading of every 2D array in the lectures use a for inside a for, so nesting is allowed."
       ]
      },
      {
       "type": "tf",
       "q": "All elements in a 2D array must be of the same data type.",
       "a": 0,
       "why": "An array stores elements of the same type, and a 2D array is a list of one-dimensional arrays declared with one type: type arrayName[x][y] (L6, Introduction; L7).",
       "ow": [
        null,
        "The declaration has only one type written before the name, so there is no way to give some elements another type."
       ]
      },
      {
       "type": "tf",
       "q": "Function overloading allows multiple functions with same name but different data type or number of parameter.",
       "a": 0,
       "why": "Two functions can have the same name if their parameter types or number are different (L9, Function Overloading).",
       "ow": [
        null,
        "This is the definition from the lecture. It would be false only if the functions had the same parameters and differed in return type alone."
       ]
      },
      {
       "type": "tf",
       "q": "Functions cannot call other functions.",
       "a": 1,
       "why": "Any function can call another one: main calls user-defined functions in every example (L8, Function), and sheet question 11 has f calling g, and g calling h.",
       "ow": [
        "main itself is a function and it calls sqrt, square, max and others, so the sentence is wrong.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The declaration <code>int arr[3][4];</code> creates 3 rows and 4 columns.",
       "a": 0,
       "why": "The first number is the rows and the second is the columns: int a[3][4] is a 3-by-4 array (L7, Two Dimensional Arrays).",
       "ow": [
        null,
        "It would be false only if the order were columns then rows, but the lecture says the first subscript identifies the row."
       ]
      },
      {
       "type": "tf",
       "q": "The conditional operator? : can be used as an alternative to if-else statements.",
       "a": 0,
       "why": "<code>cout &lt;&lt; (grade &gt;= 60 ? \"Passed\" : \"Failed\");</code> is shown beside the if...else that does the same thing (L4, if…else example; L3, Conditional Operator).",
       "ow": [
        null,
        "The lecture writes the same pass or fail program both ways, once with if...else and once with the conditional operator."
       ]
      },
      {
       "type": "tf",
       "q": "Logic errors are easier to find than syntax errors.",
       "a": 1,
       "why": "Syntax errors are found by the translator, which refuses to compile. Logic errors appear only when you test the program with sample data and study the output (L1, Programming Steps 4 and 5).",
       "ow": [
        "It is the opposite: the compiler points at a syntax error for you, but it says nothing about a logic error.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "for(int i=0; i&lt;5; i++) loop executes 6 times.",
       "a": 1,
       "why": "i takes 0, 1, 2, 3, 4, so the body runs 5 times and the loop stops when i = 5 (L5, for Repetition Statement).",
       "ow": [
        "Six times would need i&lt;=5 or i&lt;6. Here the value 5 makes the condition false, so it is not executed.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 1 B · Multiple choice",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "A function is used to:",
       "o": [
        "Increase memory",
        "Reduce code repetition",
        "Stop program",
        "Declare variables only"
       ],
       "a": 1,
       "why": "The statements in a function body are written only once and reused from several places in the program (L8, Introduction).",
       "ow": [
        "A function is written to organize and reuse code. Using more memory is never its purpose.",
        null,
        "A call runs the function and then control returns to the caller, so the program continues.",
        "The body can hold any statements (calculation, loops, output), not only declarations."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the output?<pre>int a = 7, b = 4;\ncout &lt;&lt; (a &lt; b ? a : b);</pre>",
       "o": [
        "7",
        "4",
        "0",
        "error"
       ],
       "a": 1,
       "why": "Is 7 &lt; 4? No, the condition is false, so the operator returns the second result, b = 4 (L3, Conditional Operator). We ran it: 4.",
       "ow": [
        "7 is a, the result after the question mark. It is returned only if the condition is true, and 7 &lt; 4 is false.",
        null,
        "0 would be printed for the comparison (a &lt; b) alone. Here the operator returns a or b, not the truth value.",
        "The syntax condition ? result1 : result2 is complete and correct, so it compiles and runs."
       ]
      },
      {
       "type": "mcq",
       "q": "Which is the correct way to declare an array?",
       "o": [
        "int arr;",
        "array int arr[5];",
        "int arr[5];",
        "arr int[5];"
       ],
       "a": 2,
       "why": "The form is type arrayName[arraySize]; (L6, Declaring Arrays).",
       "ow": [
        "This declares one ordinary int variable. There are no square brackets, so it is not an array.",
        "array is not a word used in the declaration; the square brackets already make it an array.",
        null,
        "The order is wrong: the type int must come first, then the name with the size after it."
       ]
      },
      {
       "type": "mcq",
       "q": "Which loop is best when number of iterations is known?",
       "o": [
        "while",
        "do-while",
        "for",
        "infinite loop"
       ],
       "a": 2,
       "why": "\"When you know exactly how many times you want to loop through a block of code, use the for loop instead of a while loop\" (L5, Repetition Statements).",
       "ow": [
        "while suits the case when we do not know the number of times in advance (Lab 5, While Loop).",
        "do-while is chosen when the body must run at least once, not because the count is known.",
        null,
        "An infinite loop never stops by itself, so it cannot run a known number of times."
       ]
      },
      {
       "type": "mcq",
       "q": "When a=19, c= ++a/2, what will be the value of c?",
       "o": [
        "19",
        "10",
        "21",
        "18"
       ],
       "a": 1,
       "why": "Prefix <code>++a</code> comes first: a = 20. Then c = 20 / 2 = 10 (L3, Incremental / Decremental Operators). We ran it: 10.",
       "ow": [
        "19 is the old value of a. It was increased to 20 and then divided by 2.",
        null,
        "21 would mean adding 2 to a. The expression adds 1 and then divides by 2.",
        "18 comes from decreasing a; the operator here is ++ and there is a division as well."
       ]
      },
      {
       "type": "mcq",
       "q": "Which is a correct function declaration?",
       "o": [
        "int fun",
        "fun(int)",
        "int fun(int)",
        "function int fun"
       ],
       "a": 2,
       "why": "A prototype gives the return type, the name and the parameter types: int fun(int), like int square(int); in the lecture (L8, Function Prototype). In a program it ends with a semicolon.",
       "ow": [
        "Without parentheses this is just an int variable named fun, not a function.",
        "The return type is missing. A prototype must tell the compiler the type of the returned data.",
        null,
        "C++ has no keyword called function, and the parentheses are missing too."
       ]
      },
      {
       "type": "mcq",
       "q": "If we stored six elements in an array, what will be the index number of the fourth element?",
       "o": [
        "2",
        "3",
        "4",
        "6"
       ],
       "a": 1,
       "why": "Counting starts from 0: first = 0, second = 1, third = 2, fourth = 3 (L6: the \"fourth element of the array\" has a subscript of 3).",
       "ow": [
        "Index 2 belongs to the third element, one place before the required one.",
        null,
        "Index 4 is \"array element 4\", which is actually the fifth element.",
        "Six is the number of elements. The largest valid index here is 5."
       ]
      },
      {
       "type": "mcq",
       "q": "What is <code>getline()</code> used for?",
       "o": [
        "Read a single word",
        "Read a full line including spaces",
        "print text",
        "Read integer only"
       ],
       "a": 1,
       "why": "<code>getline(cin, s);</code> reads everything the user types up to Enter, spaces included, into a string. It is not in the slides; the lecture notes book uses it and says it \"reads a line from a stream\".",
       "ow": [
        "Reading one word is what <code>cin &gt;&gt; s</code> does, because it stops at the first space ‡.",
        null,
        "Printing is done with cout. getline takes input from the keyboard.",
        "It stores text in a string; integers are read with cin &gt;&gt; into an int variable ‡."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is correct to initialize an array?",
       "o": [
        "int a[] = {1,2,3,4};",
        "int a[4] = 1,2,3,4;",
        "int a(4) = {1,2,3,4};",
        "int a{} = 1,2,3,4;"
       ],
       "a": 0,
       "why": "The values are written between braces, and if the size is omitted the compiler counts them, so a has 4 elements (L6, Initializing Arrays).",
       "ow": [
        null,
        "The braces { } around the values are missing, so the compiler gives an error.",
        "The size goes between square brackets [ ], not round brackets ( ).",
        "The size brackets must be [ ] and the values must be inside { }; here the two are wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "Function without return value uses:",
       "o": [
        "int",
        "float",
        "void",
        "char"
       ],
       "a": 2,
       "why": "If a function performs its operations without returning a value, its return type is the keyword void (L8, Function Definition).",
       "ow": [
        "int as a return type means the function returns a whole number.",
        "float as a return type means the function returns a number with a fractional part.",
        null,
        "char as a return type means the function returns a single character."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Design a C++ program that checks if the given integer value is prime or not using function. The function should return 1 if the number is prime and 0 if not. (10 marks)",
       "ans": "A prime number is greater than 1 and divides only by 1 and itself. So we try every i from 2 to n - 1: if any remainder is 0, the number is not prime.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint isPrime(int n) {\n  if (n &lt; 2)\n    return 0;            // 0, 1 and negatives\n  for (int i = 2; i &lt; n; i++) {\n    if (n % i == 0)\n      return 0;          // found a divisor\n  }\n  return 1;              // no divisor found\n}\n\nint main() {\n  int num;\n  cout &lt;&lt; \"Enter an integer: \";\n  cin &gt;&gt; num;\n  if (isPrime(num) == 1)\n    cout &lt;&lt; num &lt;&lt; \" is prime\" &lt;&lt; endl;\n  else\n    cout &lt;&lt; num &lt;&lt; \" is not prime\" &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> 2 is prime, 13 is prime, 9 is not prime (9 % 3 = 0), 1 is not prime.<br><b>Where the marks are:</b> int return type, the case n &lt; 2, the loop with %, return 0 inside the loop, return 1 <b>after</b> the loop, and the call in main."
      },
      {
       "type": "written",
       "q": "B. Design a C++ program that takes from the user 100 numbers and store them. Then use the stored values to count and print the number of <b>even and odd</b> elements. (10 marks)",
       "ans": "\"Store them\" means an array of 100 integers. One loop reads, a second loop uses the stored values: remainder of division by 2 equal to 0 means even.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  const int SIZE = 100;\n  int numbers[SIZE];\n  int even = 0, odd = 0;\n\n  // 1) read and store\n  for (int i = 0; i &lt; SIZE; i++) {\n    cout &lt;&lt; \"Enter number \" &lt;&lt; i + 1 &lt;&lt; \": \";\n    cin &gt;&gt; numbers[i];\n  }\n  // 2) use the stored values\n  for (int i = 0; i &lt; SIZE; i++) {\n    if (numbers[i] % 2 == 0)\n      even++;\n    else\n      odd++;\n  }\n  cout &lt;&lt; \"Even elements = \" &lt;&lt; even &lt;&lt; endl;\n  cout &lt;&lt; \"Odd elements = \" &lt;&lt; odd &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> with the numbers 1 to 100 it prints Even elements = 50 and Odd elements = 50.<br><b>Where the marks are:</b> array of 100, reading loop, counters starting at 0, the % 2 test on the array element, printing both counters after the loop."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Design a C++ program that computes and prints the value of savings account with an initial balance of <b>ib</b> after <b>n</b> years. If the interest rate is <b>p</b> percent, then the balance after n years is: \\[B = ib \\times \\left(1 + \\frac{p}{100.0}\\right)^{n}\\] (10 marks)",
       "ans": "The power is written with <code>pow(base, exponent)</code> from <code>&lt;cmath&gt;</code> (L8, Math Library Functions). C++ has no ^ operator for powers.<pre>#include &lt;iostream&gt;\n#include &lt;cmath&gt;\nusing namespace std;\n\nint main() {\n  double ib, p, B;\n  int n;\n  cout &lt;&lt; \"Enter the initial balance: \";\n  cin &gt;&gt; ib;\n  cout &lt;&lt; \"Enter the interest rate (percent): \";\n  cin &gt;&gt; p;\n  cout &lt;&lt; \"Enter the number of years: \";\n  cin &gt;&gt; n;\n  B = ib * pow(1 + p / 100.0, n);\n  cout &lt;&lt; \"Balance after \" &lt;&lt; n\n       &lt;&lt; \" years = \" &lt;&lt; B &lt;&lt; endl;\n  return 0;\n}</pre><b>Check by hand:</b> ib = 1000, p = 5, n = 2: 1 + 5/100.0 = 1.05, 1.05 × 1.05 = 1.1025, B = 1000 × 1.1025 = 1102.5. The program prints 1102.5.<br><b>Without pow:</b> start with B = ib and repeat <code>B = B * (1 + p / 100.0);</code> n times in a for loop."
      },
      {
       "type": "written",
       "q": "B. This section of program code asks for 50 numbers to be entered. The total and average of the numbers are calculated.<pre>#include &lt;iostream&gt;;\nusing namespace std;\nint main ( ) {\nint number[50];\n int total =1, average;\nfor(int i=0;i&lt;50;i++)\n{cout&lt;&lt; \" Enter a number\";\n cin&gt;&gt; number[i];\n total + number[i] = total;}\naverage = total/0;\ncout&lt;&lt; \"The average is: \" &gt;&gt; average;\n return 0;}</pre>There are five errors in this code. Define these errors and types. Then suggest code corrections to remove each error. (10 marks; 2 for each)",
       "ans": "<b>1.</b> <code>#include &lt;iostream&gt;;</code> Syntax error: a preprocessor line does not end with a semicolon. Correct: <code>#include &lt;iostream&gt;</code>. (g++ gives only a warning for it ‡.)<br><b>2.</b> <code>int total =1</code> Logic error: the total must start from 0, or the result is always 1 too big. Correct: <code>int total = 0</code>.<br><b>3.</b> <code>total + number[i] = total;</code> Syntax error: the left side of = must be a variable (lvalue). Correct: <code>total = total + number[i];</code>.<br><b>4.</b> <code>average = total/0;</code> Run-time error: division by zero, the program crashes. Correct: <code>average = total/50;</code>.<br><b>5.</b> <code>cout&lt;&lt; \"The average is: \" &gt;&gt; average;</code> Syntax error: output uses <code>&lt;&lt;</code>. Correct: <code>cout&lt;&lt; \"The average is: \" &lt;&lt; average;</code>.<br><b>Corrected program:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ( ) {\nint number[50];\nint total = 0;\nfloat average;\nfor(int i=0;i&lt;50;i++)\n{cout&lt;&lt; \" Enter a number\";\n cin&gt;&gt; number[i];\n total = total + number[i];}\naverage = total/50.0;\ncout&lt;&lt; \"The total is: \" &lt;&lt; total &lt;&lt; endl;\ncout&lt;&lt; \"The average is: \" &lt;&lt; average;\nreturn 0;}</pre><b>Run</b> with 1 to 50: total 1275, average 25.5.<br><b>Extra:</b> we also made average a float and divided by 50.0, because int / int drops the fraction (it would print 25), and printed the total. These are improvements, not one of the five errors."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2024/2025",
   "meta": "First term · 2 hours · 60 marks · CS102 · Dr. Mona Lackousha, Prof. Dr. Sherif Mohram",
   "note": "Transcribed from two photos (pages 1 and 2). No official key exists; the answers are ours, taken from the lectures, and every program was compiled and run. In MCQ 2 the paper prints \"cou&lt;&lt;array;\", a printing slip for \"cout&lt;&lt;array;\".",
   "sections": [
    {
     "title": "Question 1 A · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "Comments can be written anywhere and any number of times.",
       "a": 0,
       "why": "The lecture says a comment \"can be written anywhere and any number of times\", and the compiler always neglects it (L2, Comment).",
       "ow": [
        null,
        "There is no limit on comments: they are ignored by the compiler and do not increase the size of the executable file."
       ]
      },
      {
       "type": "tf",
       "q": "Variable names may contain spaces or special character (#,*,&amp;,.....).",
       "a": 1,
       "why": "Variable names do not contain spaces or special characters; only letters, digits and the underscore are allowed (L2, rules of variable names).",
       "ow": [
        "Names such as W#d or Modern-Acadmy are the lecture examples of not valid names for exactly this reason.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The decrement operator (--) decrements by two the value stored in a variable.",
       "a": 1,
       "why": "The operator -- reduces the value by <b>one</b>; it is equivalent to -=1 (L3, Incremental / Decremental Operators).",
       "ow": [
        "To decrease by two you write x -= 2. The two minus signs are one operator that subtracts only 1.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "&lt;iomanip&gt;: contains function prototypes for input function (cin) and output function (cout).",
       "a": 1,
       "why": "That is &lt;iostream&gt;. &lt;iomanip&gt; has the stream manipulators that format data: setfill, setw, setprecision (L8, C++ standard library header file).",
       "ow": [
        "It gives iomanip the description of iostream. A program that includes only iomanip is not the way to get cin and cout.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Arguments passed by reference to the functions: this means that when calling a function with parameters, the variable itself passed to the called function.",
       "a": 0,
       "why": "Lecture wording: \"the variable itself passed to the called function. And the original variable can be modified directly\" (L9, two ways to pass arguments).",
       "ow": [
        null,
        "Passing a copy instead of the variable itself is pass by value; the sentence describes pass by reference correctly."
       ]
      },
      {
       "type": "tf",
       "q": "Declaring function parameters of the same type as double x, y instead of double x, double y is a syntax error.",
       "a": 0,
       "why": "Every parameter needs its own type, so (double x, y) is a syntax error (L8, Math Library Functions).",
       "ow": [
        null,
        "The short form is allowed only when declaring variables, as in double x, y; and not inside a parameter list."
       ]
      },
      {
       "type": "tf",
       "q": "All arrays consist of adjacent memory locations that can be individually referenced by adding an index.",
       "a": 0,
       "why": "Lecture wording: \"All arrays consist of adjacent memory locations that can be individually referenced by adding an index to a unique identifier\" (L6, Arrays).",
       "ow": [
        null,
        "The address example shows the elements 4 bytes apart, one after the other, so the locations really are adjacent."
       ]
      },
      {
       "type": "tf",
       "q": "A variable can store only one value at a time.",
       "a": 0,
       "why": "A variable is a name for one memory location; assigning a new value replaces the old one (L2, Variables; L3, assignment example a = 10 then a = b).",
       "ow": [
        null,
        "To keep many values together you need an array. A single variable loses the old value when a new one is assigned."
       ]
      },
      {
       "type": "tf",
       "q": "Logic errors are easier to find than syntax errors.",
       "a": 1,
       "why": "The translator reports syntax errors and stops the compilation, but logic errors are discovered only by testing the program with sample data (L1, Programming Steps 4 and 5).",
       "ow": [
        "A program with a logic error compiles and runs normally and only the result is wrong, which makes it harder to find.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If an expression contains more than one operator having the same priority, those operators are evaluated from right to left.",
       "a": 1,
       "why": "Operators of the same level, such as * / % or + -, are evaluated from <b>left to right</b> (L3, Operator Precedence).",
       "ow": [
        "Right to left would make 10 - 4 - 3 equal 9, but C++ gives 3 because it works from the left.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 1 B · Multiple choice",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "Which of the following gives the 4th element of the array?",
       "o": [
        "array[0];",
        "array[3];",
        "array[4];",
        "array[2];"
       ],
       "a": 1,
       "why": "The fourth element has a subscript of 3, because the first is 0 (L6, \"fourth element\" versus \"array element 4\").",
       "ow": [
        "array[0] is the first element, also called the zeroth element.",
        null,
        "array[4] is \"array element 4\", which is actually the fifth element.",
        "array[2] is the third element, one place before the required one."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is the correct syntax for printing the address of the first element?",
       "o": [
        "cou&lt;&lt;array;",
        "cout&lt;&lt;array[0];",
        "cout&lt;&lt;array[1];",
        "nothing"
       ],
       "a": 0,
       "why": "The array name alone is the address of its first element, so cout&lt;&lt;array; prints it (L6, Examples using Arrays). The paper prints \"cou\", a missing letter in the printing; the intended word is cout.",
       "ow": [
        null,
        "This prints the value stored in the first element, not its address.",
        "This prints the value of the second element, not an address.",
        "One of the choices is right: printing the array name gives the address."
       ]
      },
      {
       "type": "mcq",
       "q": "Using which of the following data type can 19.54 be represented?",
       "o": [
        "void",
        "double",
        "int",
        "none"
       ],
       "a": 1,
       "why": "double is a floating point type, so it keeps the fraction .54 (L2, Data Types).",
       "ow": [
        "void means no value. It is used for functions that return nothing, not for storing numbers.",
        null,
        "int holds whole numbers only, so 19.54 would be cut to 19.",
        "double (and float) can hold it, so \"none\" is not right."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is the address operator?",
       "o": [
        "@",
        "#",
        "&amp;",
        "%"
       ],
       "a": 2,
       "why": "<code>&amp;</code> in front of a variable gives its address in memory: the array example prints <code>&amp;a[j]</code> as \"its address in memory\" (L6, Examples using Arrays). In a parameter list the same sign marks pass by reference (L9).",
       "ow": [
        "@ is not a C++ operator at all; the lecture even lists it among the special characters a variable name cannot contain.",
        "# starts a preprocessor line such as #include. It does not work on variables and gives no address.",
        null,
        "% is the modulus operator: it gives the remainder of an integer division, not an address."
       ]
      },
      {
       "type": "mcq",
       "q": "When a=20, c= --a, what will be the value of c?",
       "o": [
        "19",
        "20",
        "21",
        "18"
       ],
       "a": 0,
       "why": "Prefix <code>--a</code> decreases a first, then its new value is used: a becomes 19, so c = 19 (L3, Incremental / Decremental Operators).",
       "ow": [
        null,
        "20 is the old value. It would be the answer for the postfix form c = a--.",
        "21 comes from increasing a; the operator here is -- not ++.",
        "18 means subtracting 2, but -- subtracts only 1."
       ]
      },
      {
       "type": "mcq",
       "q": "To move the cursor by a number of spaces in C++ program, which one of the following can be used?",
       "o": [
        "\\r",
        "\\n",
        "\\a",
        "\\t"
       ],
       "a": 3,
       "why": "\\t is the horizontal tab: \"it moves the cursor by a number of spaces\" (L2, Escape Sequences).",
       "ow": [
        "\\r returns the cursor to the start of the same line; it does not add spaces ‡.",
        "\\n moves to a new line; it does not move the cursor by spaces on the same line.",
        "\\a makes an alert (beep) sound and does not move the cursor ‡.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "If we stored ten elements in an array, what will be the index number of the array's last data item?",
       "o": [
        "8",
        "5",
        "9",
        "6"
       ],
       "a": 2,
       "why": "The first index is 0, so the last index is always size - 1 = 10 - 1 = 9 (L6: \"The highest subscript is 1 less than the number of elements\").",
       "ow": [
        "Index 8 exists, but it is element number 9 in order, not the last of the 10 elements.",
        "Index 5 exists, but it is element number 6 in order, not the last of the 10 elements.",
        null,
        "Index 6 exists, but it is element number 7 in order, not the last of the 10 elements."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following loops is best when we know the number of iterations?",
       "o": [
        "while loop",
        "Do while",
        "For loop",
        "All the above"
       ],
       "a": 2,
       "why": "\"When you know exactly how many times you want to loop through a block of code, use the for loop instead of a while loop\" (L5, Repetition Statements).",
       "ow": [
        "while is used when we do not know the precise number of times (Lab 5, While Loop).",
        "Do while is for a body that must be executed at least once; the count is not its advantage.",
        null,
        "All of them can work, but the question asks for the best and the lecture names only for."
       ]
      },
      {
       "type": "mcq",
       "q": "Number of elements in an array can be evaluated by:",
       "o": [
        "sizeof(a);",
        "sizeof(a)/ sizeof(a[0]);",
        "sizeof (a[0])/ sizeof(a);",
        "10 * sizeof(a);"
       ],
       "a": 1,
       "why": "Whole size divided by the size of one element: 40 / 4 = 10 in the lecture example (L6, Examples using Arrays).",
       "ow": [
        "sizeof(a) alone gives the size of the array in bytes, for example 40, not the count.",
        null,
        "The division is upside down: 4 / 40 is 0 in integer division.",
        "Multiplying the total size by 10 has no meaning; it gives 400 for an array of 10 ints."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is an example of compound assignment statement in C++?",
       "o": [
        "a+=10;",
        "a=+15;",
        "a=b;",
        "a==5;"
       ],
       "a": 0,
       "why": "A compound assignment joins an operation with the assignment: a+=10 means a = a + 10 (L3, Accumulation Operators).",
       "ow": [
        null,
        "This is a simple assignment of the value +15 to a; the operator =+ does not exist.",
        "This is the ordinary assignment operator: it only copies b into a.",
        "This is the equality operator: it compares a with 5 and assigns nothing."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Design a C++ program that reads from the user number then find the sum of all digits in this number. The output should be something like this:<br><i>Please enter number 125<br>The sum =8</i> (10 marks)",
       "ans": "<code>number % 10</code> gives the last digit and <code>number / 10</code> removes it. Repeat until nothing is left. We do not know how many digits there are, so while is suitable.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number, sum = 0;\n  cout &lt;&lt; \"Please enter number \";\n  cin &gt;&gt; number;\n  if (number &lt; 0)\n    number = -number;    // ignore the sign\n  while (number &gt; 0) {\n    sum = sum + number % 10;  // last digit\n    number = number / 10;     // drop it\n  }\n  cout &lt;&lt; \"The sum =\" &lt;&lt; sum &lt;&lt; endl;\n  return 0;\n}</pre><b>Trace for 125:</b><br>125 % 10 = 5, sum = 5, number = 12<br>12 % 10 = 2, sum = 7, number = 1<br>1 % 10 = 1, sum = 8, number = 0, stop.<br><b>Run:</b> The sum =8."
      },
      {
       "type": "written",
       "q": "B. Consider the following arrays that stores student names and their grades respectively (i.e Ahmed has grade 15 and Ali has grade 17)<pre>string names[5] = {\"Ahmed\", \"Ali\",\n  \"Doaa\", \"Mohamed\", \"Osama\"};\nfloat grades[5] = {15,17,10,12,16};</pre>i. Write code segment to read a name from user and find and print his/her grade.<br>ii. Write code segment to print the name of the student with the highest grade. (10 marks)",
       "ans": "The two arrays are parallel: the same index belongs to the same student. A full program with both segments:<pre>#include &lt;iostream&gt;\n#include &lt;string&gt;\nusing namespace std;\n\nint main() {\n  string names[5] = {\"Ahmed\", \"Ali\", \"Doaa\",\n                     \"Mohamed\", \"Osama\"};\n  float grades[5] = {15, 17, 10, 12, 16};\n\n  // i. find the grade of a given name\n  string name;\n  bool found = false;\n  cout &lt;&lt; \"Enter a name: \";\n  cin &gt;&gt; name;\n  for (int i = 0; i &lt; 5; i++) {\n    if (names[i] == name) {\n      cout &lt;&lt; \"Grade = \" &lt;&lt; grades[i] &lt;&lt; endl;\n      found = true;\n    }\n  }\n  if (found == false)\n    cout &lt;&lt; \"Name not found\" &lt;&lt; endl;\n\n  // ii. name of the highest grade\n  int maxIndex = 0;\n  for (int i = 1; i &lt; 5; i++) {\n    if (grades[i] &gt; grades[maxIndex])\n      maxIndex = i;\n  }\n  cout &lt;&lt; \"Highest grade: \" &lt;&lt; names[maxIndex]\n       &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> Ali prints Grade = 17; the highest grade is 17, so part ii prints Ali.<br><b>Idea of ii:</b> keep the <b>index</b> of the largest grade, not only the grade, because the same index gives the name."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Consider the following program:<pre>int a[5][5];\nint i,j;\nfor(i=0;i&lt;5;i++)\n     for(j=0;j&lt;5;j++)\n          a[i][j]=i+j;\n\nfor(i=0;i&lt;5;i++)\n     cout&lt;&lt; a[i][i];</pre>What will this program display? (10 marks)",
       "ans": "<b>Output: 02468</b><br>The nested loop stores i + j in every element. The second loop prints only the diagonal elements a[i][i], and each equals i + i = 2i:<br>a[0][0] = 0, a[1][1] = 2, a[2][2] = 4, a[3][3] = 6, a[4][4] = 8.<br>There is no space and no endl in the cout, so the digits come out stuck together on one line. We ran it: 02468."
      },
      {
       "type": "written",
       "q": "B. Write a C++ Program that compute the area of triangle and the area of the circle. Using function overloading. (Area of circle=3.14*r*r, area of triangle=0.5*b*h) (10 marks)",
       "ans": "Two functions named <b>area</b>: one parameter for the circle, two for the triangle. The number of arguments in the call decides which one runs (L9, Function Overloading).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\ndouble area(double r) {            // circle\n  return 3.14 * r * r;\n}\ndouble area(double b, double h) {  // triangle\n  return 0.5 * b * h;\n}\n\nint main() {\n  double r, b, h;\n  cout &lt;&lt; \"Enter the radius of the circle: \";\n  cin &gt;&gt; r;\n  cout &lt;&lt; \"Enter base and height of triangle: \";\n  cin &gt;&gt; b &gt;&gt; h;\n  cout &lt;&lt; \"Area of circle = \" &lt;&lt; area(r) &lt;&lt; endl;\n  cout &lt;&lt; \"Area of triangle = \" &lt;&lt; area(b, h)\n       &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> r = 5, b = 6, h = 7 prints 78.5 and 21.<br><b>Note:</b> write 0.5, not 1/2, because 1/2 is integer division and gives 0."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam, undated · Set 1",
   "meta": "Midterm · year not shown (scanned November 2024) · Question 2 is 10 marks · Computer Programming",
   "note": "Two cropped screenshots from a five-page scan, with a printed solution. The header is missing. The text of Question 1 is cut off: only the words \"The count of negative n...\" and the solution code can be seen, so the question was rebuilt from that code and is marked so. We joined the pages into two sets by their order in the file.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "not shown",
     "items": [
      {
       "type": "written",
       "q": "[Question text cut off in the photo; rebuilt from the solution code] Design a flowchart then write C++ program that inputs 50 numbers and outputs the average of the positive numbers and the count of negative numbers.",
       "ans": "<b>Flowchart, in order:</b> (1) Start; (2) rectangle counterp = 0, countern = 0, sum = 0, i = 1; (3) diamond i &lt;= 50?; (4) Yes: Input number; (5) diamond number &gt;= 0?, Yes: sum = sum + number and counterp = counterp + 1, No: countern = countern + 1; (6) i = i + 1 and back to step 3; (7) No from step 3: Output sum / counterp and countern; (8) End.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number, counterp = 0, countern = 0;\n  float sum = 0;\n  for (int i = 1; i &lt;= 50; i++) {\n    cout &lt;&lt; \"Please enter number: \";\n    cin &gt;&gt; number;\n    if (number &gt;= 0) {\n      sum = sum + number;\n      counterp++;\n    }\n    else\n      countern++;\n  }\n  if (counterp &gt; 0)\n    cout &lt;&lt; \"Average of positive numbers = \"\n         &lt;&lt; sum / counterp &lt;&lt; endl;\n  cout &lt;&lt; \"Count of negative numbers = \"\n       &lt;&lt; countern &lt;&lt; endl;\n  return 0;\n}</pre><b>Run</b> with -10 to 39: average 19.5, negatives 10.<br><b>Better than the printed solution:</b> it keeps sum as int, so sum/counterp loses the fraction, and it divides by zero if all numbers are negative. The solution counts 0 with the positive numbers, and we kept that.",
       "key": "The printed solution is the same loop with int sum and prints sum/counterp then countern."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "B-i. What prints? (Assume that m=5)<pre>cout &lt;&lt; (m&lt;4 ? m+10:m-10);</pre>",
       "ans": "<b>Output: -5</b><br>5 &lt; 4 is false, so the second result is printed: 5 - 10 = -5 (L3, Conditional Operator).",
       "key": "Printed solution: -5."
      },
      {
       "type": "written",
       "q": "B-ii. What prints?<pre>for (int count=1; count&lt;=10; ++count)\n{if (count ==5)\ncontinue;\ncout&lt;&lt; count;}</pre>",
       "ans": "<b>Output: 1234678910</b><br>When count is 5, continue skips the cout and the loop goes on with 6. There are no spaces, so the numbers are stuck together (L5, continue Statement).",
       "key": "Printed solution: 1234678910."
      },
      {
       "type": "written",
       "q": "B-iii. What prints? If nothing prints, answer \"nothing\".<pre>// cout &lt;&lt; \"x+y=\\t\"&lt;&lt;x+y;</pre>",
       "ans": "<b>Output: nothing</b><br>The line starts with //, so the whole statement is a comment and the compiler neglects it (L2, Comment).",
       "key": "Printed solution: nothing."
      },
      {
       "type": "written",
       "q": "B-iv. What prints? If nothing prints, answer \"nothing\".<pre>cin &lt;&lt; x &lt;&lt; y;</pre>",
       "ans": "<b>Output: nothing</b><br>cin is an input stream, so it prints nothing. The statement is also wrong: input uses <code>&gt;&gt;</code>, so this line gives a compilation error. Correct: <code>cin &gt;&gt; x &gt;&gt; y;</code> (L2, Basic Input / Output in C++).",
       "key": "Printed solution: nothing."
      },
      {
       "type": "written",
       "q": "B-v. What prints? (Assume x=9)<pre>cout&lt;&lt; x++ &lt;&lt; -- x;</pre>",
       "ans": "<b>Output: 99</b><br>x++ prints the old value 9, then x becomes 10. --x decreases it back to 9 and prints 9. There is no space between the two numbers. (In compilers older than C++17 the order inside one cout is not fixed ‡; we ran it with g++ and got 99.)",
       "key": "Printed solution: 99."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam, undated · Set 2",
   "meta": "Midterm · year not shown (scanned November 2024) · Question 2 is 10 marks · Computer Programming",
   "note": "Three cropped screenshots from the same five-page scan as Set 1, with a printed solution (flowchart and code). The header is missing and the right edge of Question 1 is cut after \"Output the num\"; it was completed as \"number of\". The printed code compares with a small 'z', but the question uses capital Z; our answer corrects this.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "not shown",
     "items": [
      {
       "type": "written",
       "q": "Design a flowchart then write C++ program that inputs the type of passenger for a survey: <b>S</b> for Senior, <b>A</b> for Adult, <b>C</b> for Child other values are ignored, apart from <b>Z</b> which ends the process. Output the number of Senior, Adult and Child.",
       "ans": "<b>Flowchart (as printed, the same as in L1), in order:</b> (1) Start; (2) rectangle Senior ← 0, Adult ← 0, Child ← 0; (3) parallelogram INPUT Type; (4) diamond Is Type = \"S\"?, Yes: Senior ← Senior + 1 and back to step 3; (5) No: diamond \"A\"?, Yes: Adult ← Adult + 1 and back; (6) No: diamond \"C\"?, Yes: Child ← Child + 1 and back; (7) No: diamond \"Z\"?, No: back to step 3 (value ignored), Yes: OUTPUT the three counters; (8) End.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  char type;\n  int senior = 0, adult = 0, child = 0;\n  cout &lt;&lt; \"Please enter type of passenger: \";\n  cin &gt;&gt; type;\n  while (type != 'Z') {\n    if (type == 'S')\n      senior = senior + 1;\n    else if (type == 'A')\n      adult = adult + 1;\n    else if (type == 'C')\n      child = child + 1;\n    cout &lt;&lt; \"Please enter type of passenger: \";\n    cin &gt;&gt; type;\n  }\n  cout &lt;&lt; \"Seniors \" &lt;&lt; senior &lt;&lt; endl;\n  cout &lt;&lt; \"Adults \" &lt;&lt; adult &lt;&lt; endl;\n  cout &lt;&lt; \"Children \" &lt;&lt; child &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> S A x C S Z prints Seniors 2, Adults 1, Children 1. The x is ignored.<br><b>Correction:</b> the printed solution writes <code>while (type != 'z')</code> with a small z. C++ is case sensitive, so entering Z would never stop it.",
       "key": "The printed solution has the same flowchart and loop, but it tests type != 'z' (small letter) and prints the three counters without labels."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "B-i. What prints? (Assume that m=9)<pre>cout &lt;&lt; (m&gt;10 ? m+12:m-12);</pre>",
       "ans": "<b>Output: -3</b><br>9 &gt; 10 is false, so the second result is printed: 9 - 12 = -3 (L3, Conditional Operator).",
       "key": "Printed solution: -3."
      },
      {
       "type": "written",
       "q": "B-ii. What prints?<pre>for (int count=1; count&lt;=10; ++count)\n{if (count ==5)\nbreak;\ncout&lt;&lt; count;}</pre>",
       "ans": "<b>Output: 1234</b><br>When count is 5, break ends the whole loop before the cout, so 5 and everything after it are not printed (L5, break Statement).",
       "key": "Printed solution: 1234."
      },
      {
       "type": "written",
       "q": "B-iii. What prints? If nothing prints, answer \"nothing\".<pre>// cout &lt;&lt; \"x+y=\\t\"&lt;&lt;x+y;</pre>",
       "ans": "<b>Output: nothing</b><br>The line starts with //, so the whole statement is a comment and the compiler neglects it (L2, Comment).",
       "key": "Printed solution: nothing."
      },
      {
       "type": "written",
       "q": "B-iv. What prints? If nothing prints, answer \"nothing\".<pre>cin &lt;&lt; x &lt;&lt; y;</pre>",
       "ans": "<b>Output: nothing</b><br>cin is an input stream, so it prints nothing. The statement is also wrong: input uses <code>&gt;&gt;</code>, so this line gives a compilation error. Correct: <code>cin &gt;&gt; x &gt;&gt; y;</code> (L2, Basic Input / Output in C++).",
       "key": "Printed solution: nothing."
      },
      {
       "type": "written",
       "q": "B-v. What prints? (Assume x=5)<pre>cout&lt;&lt; x++ &lt;&lt; -- x;</pre>",
       "ans": "<b>Output: 55</b><br>x++ prints the old value 5, then x becomes 6. --x decreases it back to 5 and prints 5. There is no space between the two numbers. (In compilers older than C++17 the order inside one cout is not fixed ‡; we ran it with g++ and got 55.)",
       "key": "Printed solution: 55."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "First term · 2 hours · 60 marks · CS102 · Dr. Mona Lackousha, Prof. Dr. Sherif Mohram",
   "note": "Transcribed from a two-page scan. The pen marks on it are a student's answers, not an official key, and several are wrong; they are quoted under \"key\" and our answer follows the lectures. In Question 2 B the paper prints both (10 marks) and (5 marks); 5 fits the total of 20.",
   "sections": [
    {
     "title": "Question 1 A · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "The characters // are added to the beginning of line when commenting multiple lines.",
       "a": 1,
       "why": "// is the <b>single line</b> comment and ends with the line. Multiple lines are commented with /* at the start and */ at the end (L2, Comment). Repeating // on every line also works, but the lecture gives // for single line comments only.",
       "ow": [
        "The sentence gives // the job of the block comment. With one // only the first line is a comment and the next lines are compiled.",
        null
       ],
       "key": "Student's mark: true. The lecture supports false."
      },
      {
       "type": "tf",
       "q": "Variable is a name given to a memory location whose contents can't be changed during program execution.",
       "a": 1,
       "why": "The definition says the contents <b>can</b> be changed during program execution (L2, Variables).",
       "ow": [
        "A location whose value cannot be changed is a constant, declared with const, not a variable.",
        null
       ],
       "key": "Student's mark: false."
      },
      {
       "type": "tf",
       "q": "Flow chart shows the steps representing an algorithm using various shapes of boxes.",
       "a": 0,
       "why": "A flowchart is the graphical representation of an algorithm with the help of different symbols, shapes and arrows (L1, Plan the logic).",
       "ow": [
        null,
        "This matches the lecture definition. The tool that uses English-like text instead of shapes is pseudocode."
       ],
       "key": "Student's mark: true."
      },
      {
       "type": "tf",
       "q": "The amount of memory used by an array depends upon the array's data type and how many elements in the array currently have data stored in them.",
       "a": 1,
       "why": "The memory depends on the data type and the <b>declared size</b>, not on how many elements were filled. The compiler reserves the whole amount at the declaration, and <code>int c[10]</code> takes 40 bytes = 10 × 4 (L6, Declaring Arrays; sizeof example). A typed key of the 2022/23 first term paper marks the same sentence True; the lecture and sizeof show it is False.",
       "ow": [
        "The first half (data type) is right, but the second half is wrong: an array of 10 ints takes 40 bytes even if only 2 elements were given values.",
        null
       ],
       "key": "Student's mark: true. The lecture supports false: the declared size decides."
      },
      {
       "type": "tf",
       "q": "There are only two possible values for the bool data type.",
       "a": 0,
       "why": "A bool takes one of two values: 1 (true) or 0 (false) (L2, Data Types).",
       "ow": [
        null,
        "The lecture table gives bool exactly two values, true (1) and false (0); there is no third value to make this false."
       ],
       "key": "Student's mark: true."
      },
      {
       "type": "tf",
       "q": "Arguments passed by value to the functions means that when calling a function with parameters, the variable itself passed to the called function.",
       "a": 1,
       "why": "In pass by value a <b>copy</b> of the argument's value is made and passed (L9, two ways to pass arguments).",
       "ow": [
        "Passing the variable itself is the definition of pass by reference, which needs the ampersand sign &amp;.",
        null
       ],
       "key": "Student's mark: false."
      },
      {
       "type": "tf",
       "q": "Variables in C++ are case sensitive.",
       "a": 0,
       "why": "C++ is a \"case sensitive\" language: an identifier in capital letters is not equivalent to the same name in small letters (L2, rules of variable names).",
       "ow": [
        null,
        "If it were false, Sum and sum would be one variable. In C++ they are two different names."
       ],
       "key": "Student's mark: false. The lecture supports true."
      },
      {
       "type": "tf",
       "q": "Function overloading is used to create the same name to more than one function if they have either a different number of parameters or different types in their parameters.",
       "a": 0,
       "why": "\"You can give the same name to more than one function if they have either a different number of parameters or different types in their parameters\" (L9, Function Overloading).",
       "ow": [
        null,
        "This is the lecture condition itself. Only a different return type would not be enough."
       ],
       "key": "Student's mark: true."
      },
      {
       "type": "tf",
       "q": "Each individual element of an array can be accessed by the array name and an element number, called a subscript.",
       "a": 0,
       "why": "You give the array name followed by the position number in square brackets; that number is called a subscript or index (L6, Arrays).",
       "ow": [
        null,
        "It cannot be false: c[4] is exactly this, the array name c with the subscript 4."
       ],
       "key": "Student's mark: true."
      },
      {
       "type": "tf",
       "q": "A one-dimensional array can be initialized at the time it is defined, but a two-dimensional array cannot be.",
       "a": 1,
       "why": "Both can. For example <code>int b[2][2] = { {1, 2}, {3, 4} };</code> (L7, Two Dimensional Arrays: \"can be initialized in its declaration much like a one-dimensional array\").",
       "ow": [
        "The second half is wrong: a 2D array is initialized in its declaration with a list of values for each row, in braces.",
        null
       ],
       "key": "Student's mark: false."
      }
     ]
    },
    {
     "title": "Question 1 B · Multiple choice",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "In the array called a, \"array element 6\" has a subscript of",
       "o": [
        "5",
        "4",
        "6",
        "7"
       ],
       "a": 2,
       "why": "\"Array element 6\" means subscript 6, and it is actually the seventh element, because counting starts at 0. Only \"the sixth element\" would have subscript 5 (L6, the difference between \"fourth element\" and \"array element 4\").",
       "ow": [
        "Subscript 5 belongs to \"the sixth element of the array\", a different phrase.",
        "Subscript 4 is array element 4, two places before the required one.",
        null,
        "Element 6 is the seventh in order, but its subscript is 6. The order was confused with the subscript."
       ],
       "key": "Student's mark: 7. The lecture supports 6."
      },
      {
       "type": "mcq",
       "q": "Which of the following is a correct variable in C++?",
       "o": [
        "num_1234",
        "$num",
        "7num",
        "7num_var"
       ],
       "a": 0,
       "why": "num_1234 starts with a letter and contains only letters, an underscore and digits, so it follows all the rules (L2, rules of variable names).",
       "ow": [
        null,
        "It starts with $, one of the special characters the lecture forbids in variable names (#, *, ?, -, @, !, $, %, &amp;).",
        "7num starts with the digit 7; a name must begin with a letter or an underscore.",
        "7num_var also starts with the digit 7. The underscore inside it is fine, but the first character is not."
       ],
       "key": "Student's mark: num_1234."
      },
      {
       "type": "mcq",
       "q": "To add a value 1 to variable x, you write:",
       "o": [
        "x=x+1;",
        "1+x=x;",
        "x:=1;",
        "x=+1;"
       ],
       "a": 0,
       "why": "<code>x = x + 1;</code> takes the value of x, adds 1 and stores the result back in x. It equals <code>x += 1;</code> and <code>x++;</code> (L3, Incremental / Decremental Operators).",
       "ow": [
        null,
        "The left side of = must be a variable (lvalue). 1+x is an expression, so this is a compilation error.",
        ":= is not a C++ operator (Pascal uses it for assignment), so this does not compile.",
        "This stores +1 in x, so the old value is lost. The compound operator is +=, not =+."
       ],
       "key": "Student's mark: x=x+1;"
      },
      {
       "type": "mcq",
       "q": "Which of the following is the address operator?",
       "o": [
        "@",
        "#",
        "&amp;",
        "%"
       ],
       "a": 2,
       "why": "<code>&amp;</code> in front of a variable gives its address in memory: the array example prints <code>&amp;a[j]</code> as \"its address in memory\" (L6, Examples using Arrays). In a parameter list the same sign marks pass by reference (L9).",
       "ow": [
        "@ is not a C++ operator at all; the lecture even lists it among the special characters a variable name cannot contain.",
        "# starts a preprocessor line such as #include. It does not work on variables and gives no address.",
        null,
        "% is the modulus operator: it gives the remainder of an integer division, not an address."
       ],
       "key": "Student's mark: &amp;"
      },
      {
       "type": "mcq",
       "q": "When a=15, c= --a, what will be the value of c?",
       "o": [
        "6",
        "7",
        "8",
        "14"
       ],
       "a": 3,
       "why": "Prefix <code>--a</code> decreases a first, then its new value is used: a becomes 14, so c = 14 (L3, Incremental / Decremental Operators).",
       "ow": [
        "6 has no relation to a = 15; decreasing by one gives 14.",
        "7 looks like half of 15, but there is no division in the statement.",
        "8 is not reached by decreasing 15 once; the result is 14.",
        null
       ],
       "key": "Student's mark: 14."
      },
      {
       "type": "mcq",
       "q": "For inserting a new line in C++ program, which one of the following statements can be used?",
       "o": [
        "\\r",
        "\\n",
        "\\a",
        "None of the above"
       ],
       "a": 1,
       "why": "\\n is the new line escape sequence: words on its right go to the next line (L2, Escape Sequences).",
       "ow": [
        "\\r is carriage return: the cursor goes back to the start of the same line, no new line is made ‡.",
        null,
        "\\a makes an alert (beep) sound and moves nothing on the screen ‡.",
        "One of the choices is right: \\n is in the lecture table of escape sequences as \"New line\"."
       ],
       "key": "Student's mark: \\n"
      },
      {
       "type": "mcq",
       "q": "If we stored ten elements in an array, what will be the index number of the array's last data item?",
       "o": [
        "8",
        "10",
        "9",
        "99"
       ],
       "a": 2,
       "why": "The first index is 0, so the last index is always size - 1 = 10 - 1 = 9 (L6: \"The highest subscript is 1 less than the number of elements\").",
       "ow": [
        "Index 8 exists, but it is element number 9 in order, not the last of the 10 elements.",
        "10 is the number of elements. Counting starts from 0, so index 10 is already outside the array.",
        null,
        "99 is far outside the array: the valid indexes here are only 0 to 9."
       ],
       "key": "Student's mark: 9."
      },
      {
       "type": "mcq",
       "q": "The memory address of the first element in array is",
       "o": [
        "array[0];",
        "array(2);",
        "array[1];",
        "array;"
       ],
       "a": 3,
       "why": "The name of the array alone is the address of its first element. The lecture program prints it with cout &lt;&lt; a and its output says \"Name of the array is a pointer to the address of the first element\" (L6, Examples using Arrays).",
       "ow": [
        "array[0] is the value stored in the first element, not its address. Its address would be &amp;array[0].",
        "Round brackets mean a function call, so array(2) is a syntax error for an array.",
        "array[1] is the value of the second element; it is neither an address nor the first element.",
        null
       ],
       "key": "Student's mark: array[0]; The lecture supports array; because array[0] is a value."
      },
      {
       "type": "mcq",
       "q": "Where does the execution of the program start in C++ language?",
       "o": [
        "User-defined function",
        "Void function.",
        "Main function",
        "None of the above."
       ],
       "a": 2,
       "why": "\"When a program begins running, the system calls the main( ) function\" (L8, Function).",
       "ow": [
        "A user-defined function runs only when it is called, and the first call comes from main.",
        "void is only a return type. A void function also waits to be called.",
        null,
        "The main function is among the choices and it is the right one."
       ],
       "key": "Student's mark: User-defined function. The lecture supports main."
      },
      {
       "type": "mcq",
       "q": "Which of the following is not return value of functions in C++?",
       "o": [
        "void",
        "int",
        "char",
        "float"
       ],
       "a": 0,
       "why": "void is the keyword used when the function returns no value (L8, Function Definition, Return Type).",
       "ow": [
        null,
        "int is a real returned type, as in int square(int y) which returns y * y.",
        "char is a data type, so a function can return a single character.",
        "float is a data type, as in float Product(float, float) in the lecture."
       ],
       "key": "Student's mark: void."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Input the names and marks of 10 students in a CS exam. (The exam is out of 50). Calculate the average mark of the class. Display the name(s) of the student(s) who scored the highest mark. (15 marks)",
       "ans": "Two parallel arrays: names (string) and marks (float). \"Name(s)\" means several students can share the highest mark, so first find the highest, then print <b>every</b> student who has it. This is Sheet question 3.<pre>#include &lt;iostream&gt;\n#include &lt;string&gt;\nusing namespace std;\n\nint main() {\n  const int SIZE = 10;\n  string names[SIZE];\n  float marks[SIZE];\n  float sum = 0, average, highest;\n\n  // input (the exam is out of 50)\n  for (int i = 0; i &lt; SIZE; i++) {\n    cout &lt;&lt; \"Enter name \" &lt;&lt; i + 1 &lt;&lt; \": \";\n    cin &gt;&gt; names[i];\n    cout &lt;&lt; \"Enter mark (0 to 50): \";\n    cin &gt;&gt; marks[i];\n    while (marks[i] &lt; 0 || marks[i] &gt; 50) {\n      cout &lt;&lt; \"Invalid mark, try again: \";\n      cin &gt;&gt; marks[i];\n    }\n    sum = sum + marks[i];\n  }\n  average = sum / SIZE;\n  cout &lt;&lt; \"Average mark = \" &lt;&lt; average &lt;&lt; endl;\n\n  // highest mark\n  highest = marks[0];\n  for (int i = 1; i &lt; SIZE; i++) {\n    if (marks[i] &gt; highest)\n      highest = marks[i];\n  }\n  // everyone who has it\n  cout &lt;&lt; \"Highest mark scored by:\" &lt;&lt; endl;\n  for (int i = 0; i &lt; SIZE; i++) {\n    if (marks[i] == highest)\n      cout &lt;&lt; names[i] &lt;&lt; endl;\n  }\n  return 0;\n}</pre><b>Where the marks are:</b> two arrays, reading with validation (0 to 50), sum and average, highest mark, second loop for the names."
      },
      {
       "type": "written",
       "q": "B. Write a C++ Program to calculate area of circle and area of rectangle using function overloading. (Area of rectangle=length*width, Area of circle=π*r*r) (5 marks)",
       "ans": "Two functions have the same name <b>area</b> but a different number of parameters, so the compiler picks the right one from the call (L9, Function Overloading).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nconst double PI = 3.14159;\n\ndouble area(double r) {              // circle\n  return PI * r * r;\n}\ndouble area(double length, double width) {\n  return length * width;             // rectangle\n}\n\nint main() {\n  double r, length, width;\n  cout &lt;&lt; \"Enter the radius of the circle: \";\n  cin &gt;&gt; r;\n  cout &lt;&lt; \"Enter length and width: \";\n  cin &gt;&gt; length &gt;&gt; width;\n  cout &lt;&lt; \"Area of circle = \" &lt;&lt; area(r) &lt;&lt; endl;\n  cout &lt;&lt; \"Area of rectangle = \"\n       &lt;&lt; area(length, width) &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> r = 2, length = 3, width = 4 prints Area of circle = 12.5664 and Area of rectangle = 12.<br><b>Where the marks are:</b> same name, different parameter lists, both formulas, both calls in main."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Write a program that reads an array (5*5) from the user and sum its diagonal elements. (10 marks)",
       "ans": "The diagonal elements are those with equal subscripts: X[0][0], X[1][1], X[2][2], X[3][3], X[4][4] (L7, Two dimensional Arrays Examples; Sheet question 5).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int X[5][5];\n  int sumdiagonal = 0;\n  for (int i = 0; i &lt; 5; i++) {\n    for (int j = 0; j &lt; 5; j++) {\n      cout &lt;&lt; \"Enter X[\" &lt;&lt; i &lt;&lt; \"][\" &lt;&lt; j &lt;&lt; \"]: \";\n      cin &gt;&gt; X[i][j];\n    }\n  }\n  for (int i = 0; i &lt; 5; i++) {\n    for (int j = 0; j &lt; 5; j++) {\n      if (i == j)\n        sumdiagonal = sumdiagonal + X[i][j];\n    }\n  }\n  cout &lt;&lt; \"Sum of the diagonal elements = \"\n       &lt;&lt; sumdiagonal &lt;&lt; endl;\n  return 0;\n}</pre><b>Run</b> with 1 to 25 entered row by row: 1 + 7 + 13 + 19 + 25 = 65.<br><b>Shorter:</b> one loop is enough for the sum: <code>for (int i = 0; i &lt; 5; i++) sumdiagonal += X[i][i];</code>"
      },
      {
       "type": "written",
       "q": "B. What is the output of this program:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint sum (int x, int y) {\nreturn x+ y;}\nstring sum (string x, string y) {\nreturn x+ y;}\n\nint main () {\ncout&lt;&lt;\"the result is:\\t \"&lt;&lt;sum(3,4)&lt;&lt;endl;\ncout&lt;&lt;\"the result is:\\t\"&lt;&lt;sum('a', 'b')&lt;&lt;endl;\ncout&lt;&lt;\"the result is:\\t\"&lt;&lt;sum(\"a\",\"b\")&lt;&lt;endl;\nreturn 0;\n}</pre>Note: ASCII Code: a=97, b=98 (10 marks)",
       "ans": "<b>Output:</b><pre>the result is:   7\nthe result is:  195\nthe result is:  ab</pre>(after \"is:\" each line has a tab; the first line has one extra space because of \"\\t \" in the code)<br><b>1.</b> sum(3,4): two ints, so the int version runs: 3 + 4 = 7.<br><b>2.</b> sum('a','b'): two chars. There is no char version, and a char converts to int by its ASCII code, so the int version runs: 97 + 98 = 195.<br><b>3.</b> sum(\"a\",\"b\"): text in double quotes goes to the string version, where + joins the texts: ab.<br>The student's pen answers on the paper (7, 195, ab) are the same. We compiled and ran it.",
       "key": "Student's pen marks: 7, 195, ab (all correct)."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2023/2024 · Form A",
   "meta": "First term · 1 hour · 20 marks · CS102 · Dr. Mona Lackousha",
   "note": "Transcribed from the text of the PDF, which includes a printed solution; it is quoted under \"key\". That solution starts the days from Monday although the question says Day1 = Sunday, so our answer corrects it. The flowchart is not drawn in the file, so it is described here in steps.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Design a flowchart then write C++ program that takes a number between 1 and 7 and outputs the day name (Day1= Sunday). An error message should be displayed if the user enters invalid day number.",
       "ans": "<b>Flowchart, in order:</b> (1) oval Start; (2) parallelogram Input dayNumber; (3) diamond \"dayNumber = 1?\", Yes goes to parallelogram Output \"Sunday\"; No goes to the next diamond \"= 2?\" with Output \"Monday\", and so on up to \"= 7?\" with Output \"Saturday\"; (4) No from the last diamond goes to Output \"Invalid day number\"; (5) all outputs join and go to oval End.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int dayNumber;\n  cout &lt;&lt; \"Enter the day number (1-7): \";\n  cin &gt;&gt; dayNumber;\n  switch (dayNumber) {\n    case 1: cout &lt;&lt; \"Sunday\" &lt;&lt; endl; break;\n    case 2: cout &lt;&lt; \"Monday\" &lt;&lt; endl; break;\n    case 3: cout &lt;&lt; \"Tuesday\" &lt;&lt; endl; break;\n    case 4: cout &lt;&lt; \"Wednesday\" &lt;&lt; endl; break;\n    case 5: cout &lt;&lt; \"Thursday\" &lt;&lt; endl; break;\n    case 6: cout &lt;&lt; \"Friday\" &lt;&lt; endl; break;\n    case 7: cout &lt;&lt; \"Saturday\" &lt;&lt; endl; break;\n    default:\n      cout &lt;&lt; \"Invalid day number\" &lt;&lt; endl;\n  }\n  return 0;\n}</pre><b>Run:</b> 1 prints Sunday, 7 prints Saturday, 9 prints Invalid day number. The break after each case stops the next cases from running.",
       "key": "The printed solution uses the same switch but gives 1 = Monday ... 7 = Sunday, which does not match \"Day1= Sunday\" in the question."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "B-i. What prints? (Assume that m=10)<pre>cout &lt;&lt; (m&gt;10 ? m+12:m-12);</pre>",
       "ans": "<b>Output: -2</b><br>10 &gt; 10 is false (equal, not greater), so the second result is printed: 10 - 12 = -2 (L3, Conditional Operator).",
       "key": "Printed solution: -2."
      },
      {
       "type": "written",
       "q": "B-ii. What prints? (Assume x=7)<pre>cout &lt;&lt; x+x;</pre>",
       "ans": "<b>Output: 14</b><br>7 + 7 = 14 (L3, Arithmetic Operators). The paper prints a full stop at the end of this line instead of a semicolon.",
       "key": "Printed solution: 14."
      },
      {
       "type": "written",
       "q": "B-iii. What prints? If nothing prints, answer \"nothing\".<pre>// cout &lt;&lt; \"x+y=\\t\"&lt;&lt;x+y;</pre>",
       "ans": "<b>Output: nothing</b><br>The line starts with //, so the whole statement is a comment and the compiler neglects it (L2, Comment).",
       "key": "Printed solution: nothing."
      },
      {
       "type": "written",
       "q": "B-iv. What prints?<pre>cout &lt;&lt; \" one\\two\\three\";</pre>",
       "ans": "<b>Output: one, tab, wo, tab, hree</b><br>The text contains \\t twice, and \\t is one escape sequence (horizontal tab). It takes the letter t of \"two\" and \"three\", so the screen shows:<pre> one    wo      hree</pre>To print a real backslash you must write \\\\ (L2, Escape Sequences).",
       "key": "Printed solution: one wo hree (with tabs)."
      },
      {
       "type": "written",
       "q": "B-v. What prints? (Assume x=7)<pre>cout&lt;&lt; x++ &lt;&lt; -- x;</pre>",
       "ans": "<b>Output: 77</b><br>x++ prints the old value 7, then x becomes 8. --x decreases it back to 7 and prints 7. There is no space between the two numbers. (In compilers older than C++17 the order inside one cout is not fixed ‡; we ran it with g++ and got 77.)",
       "key": "Printed solution: 77."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2023/2024 · Form B",
   "meta": "First term · 1 hour · 20 marks · CS102 · Dr. Mona Lackousha",
   "note": "Transcribed from the text of the same PDF as Form A, with its printed solution (quoted under \"key\"). The flowchart is not drawn in the file, so it is described here in steps.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Design a flowchart then write C++ program that reads from the user the course number and outputs the course name according to the following:<br>Course Number 1: CS<br>Course Number 2: Math<br>Course Number 3: Physics<br>Course Number 4: ICT",
       "ans": "<b>Flowchart, in order:</b> (1) oval Start; (2) parallelogram Input courseNumber; (3) diamond \"= 1?\", Yes: Output \"CS\"; No: diamond \"= 2?\", Yes: Output \"Math\"; No: diamond \"= 3?\", Yes: Output \"Physics\"; No: diamond \"= 4?\", Yes: Output \"ICT\"; (4) No from the last diamond: Output \"Invalid course number\"; (5) all paths join at oval End.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int courseNumber;\n  cout &lt;&lt; \"Enter the course number: \";\n  cin &gt;&gt; courseNumber;\n  switch (courseNumber) {\n    case 1: cout &lt;&lt; \"CS\" &lt;&lt; endl; break;\n    case 2: cout &lt;&lt; \"Math\" &lt;&lt; endl; break;\n    case 3: cout &lt;&lt; \"Physics\" &lt;&lt; endl; break;\n    case 4: cout &lt;&lt; \"ICT\" &lt;&lt; endl; break;\n    default:\n      cout &lt;&lt; \"Invalid course number\" &lt;&lt; endl;\n  }\n  return 0;\n}</pre><b>Run:</b> 1 prints CS, 7 prints Invalid course number. The question does not ask for the invalid message, but the lecture says to provide a default case (L4, switch).",
       "key": "The printed solution is the same switch with a default message."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "B-i. What prints? (Assume that m=11)<pre>cout &lt;&lt; (m&gt;11 ? m+12:m-12);</pre>",
       "ans": "<b>Output: -1</b><br>11 &gt; 11 is false, so the second result is printed: 11 - 12 = -1 (L3, Conditional Operator).",
       "key": "Printed solution: -1."
      },
      {
       "type": "written",
       "q": "B-ii. What prints? (Assume x=3)<pre>cout &lt;&lt; x*x;</pre>",
       "ans": "<b>Output: 9</b><br>3 * 3 = 9 (L3, Arithmetic Operators). The paper prints a full stop at the end of this line instead of a semicolon.",
       "key": "Printed solution: 9."
      },
      {
       "type": "written",
       "q": "B-iii. What prints? If nothing prints, answer \"nothing\".<pre>// cout &lt;&lt; \"x+y=\\t\"&lt;&lt;x+y;</pre>",
       "ans": "<b>Output: nothing</b><br>The line starts with //, so the whole statement is a comment and the compiler neglects it (L2, Comment).",
       "key": "Printed solution: nothing."
      },
      {
       "type": "written",
       "q": "B-iv. What prints?<pre>cout &lt;&lt; \" one\\two\\three\";</pre>",
       "ans": "<b>Output: one, tab, wo, tab, hree</b><br>The text contains \\t twice, and \\t is one escape sequence (horizontal tab). It takes the letter t of \"two\" and \"three\", so the screen shows:<pre> one    wo      hree</pre>To print a real backslash you must write \\\\ (L2, Escape Sequences).",
       "key": "Printed solution: one wo hree (with tabs)."
      },
      {
       "type": "written",
       "q": "B-v. What prints? (Assume x=10)<pre>cout&lt;&lt; x++ &lt;&lt; -- x;</pre>",
       "ans": "<b>Output: 1010</b><br>x++ prints the old value 10, then x becomes 11. --x decreases it back to 10 and prints 10. There is no space between the two numbers. (In compilers older than C++17 the order inside one cout is not fixed ‡; we ran it with g++ and got 1010.)",
       "key": "Printed solution: 1010."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · Second Term",
   "meta": "Second term · 2 hours · 60 marks · CS102 · Dr. Mona Lackousha, Prof. Dr. Sherif Mohram",
   "note": "Transcribed from a two-page scan. The small pen ticks on it are a student's and do not show clear answers, so they are not quoted; there is no official key. Question 2 is lettered A then C on the paper. Question 3 B has a problem in the paper itself: the loop reads one element outside the array (see the answer).",
   "sections": [
    {
     "title": "Question 1 A · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "While is a loop that will iterate at least once.",
       "a": 1,
       "why": "while checks the condition first (pre tested), so its body may run zero times. The loop that runs at least once is do…while (L5, while and do…while Repetition Statement).",
       "ow": [
        "The sentence describes do…while. If the while condition is false at the start, the body is skipped completely.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "To use cos(x) and sqrt(x) the program must include the header file iomanip.",
       "a": 1,
       "why": "Math functions come from <code>&lt;cmath&gt;</code>. <code>&lt;iomanip&gt;</code> is for stream manipulators such as setw and setprecision (L8, C++ standard library header file).",
       "ow": [
        "It names the wrong header: iomanip only formats the output (setfill, setw, setprecision) and has no math functions.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A program must have a main function.",
       "a": 0,
       "why": "C++ programs contain one or more functions, one of which must be main (L2, first program).",
       "ow": [
        null,
        "Without main there is no place for execution to start: the system calls main first (L8, Function)."
       ]
      },
      {
       "type": "tf",
       "q": "The amount of memory used by an array depends upon the array's data type and how many elements in the array currently have data stored in them.",
       "a": 1,
       "why": "The memory depends on the data type and the <b>declared size</b>, not on how many elements were filled. The compiler reserves the whole amount at the declaration, and <code>int c[10]</code> takes 40 bytes = 10 × 4 (L6, Declaring Arrays; sizeof example). A typed key of the 2022/23 first term paper marks the same sentence True; the lecture and sizeof show it is False.",
       "ow": [
        "The first half (data type) is right, but the second half is wrong: an array of 10 ints takes 40 bytes even if only 2 elements were given values.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "All data types take up the same amount of storage.",
       "a": 1,
       "why": "Types have different sizes and ranges: the lecture shows int with a range of about ±2 billion, float with about 7 digits and double with about 15 (L2, Data Types). For example char takes 1 byte, int 4 and double 8 ‡.",
       "ow": [
        "If all types used the same storage, float and double would have the same precision, but the lecture table gives them 7 and 15 digits.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Variable must start with a letter or an underscore.",
       "a": 0,
       "why": "Variable names must begin with a letter, and they can also begin with an underscore \"_\" (L2, rules of variable names).",
       "ow": [
        null,
        "The only other possible beginnings are a digit or a special character, and both are not allowed (10rate and W#d are not valid)."
       ]
      },
      {
       "type": "tf",
       "q": "Names in C++ are case sensitive.",
       "a": 0,
       "why": "C++ is a \"case sensitive\" language: an identifier in capital letters is not equivalent to the same name in small letters (L2, rules of variable names).",
       "ow": [
        null,
        "If it were false, Sum and sum would be one variable. In C++ they are two different names."
       ]
      },
      {
       "type": "tf",
       "q": "Function overloading is used to create several functions of the same name that perform similar tasks, but on different data types.",
       "a": 0,
       "why": "This is the lecture sentence word for word (L9, Function Overloading). The functions must have different signatures.",
       "ow": [
        null,
        "Nothing in the sentence is wrong: C++ allows one name for several functions if the number or types of parameters differ."
       ]
      },
      {
       "type": "tf",
       "q": "Arguments passed by reference to the functions: this means that when calling a function with parameters, a copy of the argument's value is made and passed to the called function.",
       "a": 1,
       "why": "Making a copy is pass by <b>value</b>. In pass by reference the variable itself is passed (L9, two ways to pass arguments).",
       "ow": [
        "The two definitions are swapped here. With a copy, the function could not change the original variable.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Operator &gt;&gt; is used for output.",
       "a": 1,
       "why": "<code>&gt;&gt;</code> is used with cin for input. Output uses <code>&lt;&lt;</code> with cout (L2, Basic Input / Output in C++).",
       "ow": [
        "The arrows show the direction: cin &gt;&gt; x moves data into x, and cout &lt;&lt; x sends data to the screen.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 1 B · Multiple choice",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "In the array called c, \"array element 5\" has a subscript of",
       "o": [
        "5",
        "4",
        "6",
        "None of the above"
       ],
       "a": 0,
       "why": "\"Array element 5\" means subscript 5, and it is actually the sixth element, because counting starts at 0. Only \"the fifth element\" would have subscript 4 (L6, the difference between \"fourth element\" and \"array element 4\").",
       "ow": [
        null,
        "Subscript 4 belongs to \"the fifth element of the array\", which is a different phrase.",
        "It is the sixth element in order, but the sixth element has subscript 5.",
        "The right value 5 is among the choices, so this cannot be the answer."
       ]
      },
      {
       "type": "mcq",
       "q": "Which operator has highest precedence?",
       "o": [
        "( )",
        "=",
        "*",
        "++"
       ],
       "a": 0,
       "why": "Parentheses are \"evaluated first\" in the rules of operator precedence (L3, Operator Precedence).",
       "ow": [
        null,
        "Assignment is applied last, after the whole right side is calculated (number 6 in the lecture example).",
        "Multiplication is evaluated second, after the parentheses.",
        "Increment is applied before * and +, but an expression in parentheses is evaluated first."
       ]
      },
      {
       "type": "mcq",
       "q": "Can we overload functions in C++?",
       "o": [
        "Yes",
        "No",
        "Compilation Error",
        "Runtime Error"
       ],
       "a": 0,
       "why": "Two different functions can have the same name if their parameter types or number are different (L9, Function Overloading).",
       "ow": [
        null,
        "The lecture overloads square and operate, and both programs work.",
        "An error appears only if the two functions have the same signature, not because of overloading itself.",
        "The compiler chooses the function at compile time, so overloading causes no run-time error."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is the address operator?",
       "o": [
        "@",
        "#",
        "&amp;",
        "%"
       ],
       "a": 2,
       "why": "<code>&amp;</code> in front of a variable gives its address in memory: the array example prints <code>&amp;a[j]</code> as \"its address in memory\" (L6, Examples using Arrays). In a parameter list the same sign marks pass by reference (L9).",
       "ow": [
        "@ is not a C++ operator at all; the lecture even lists it among the special characters a variable name cannot contain.",
        "# starts a preprocessor line such as #include. It does not work on variables and gives no address.",
        null,
        "% is the modulus operator: it gives the remainder of an integer division, not an address."
       ]
      },
      {
       "type": "mcq",
       "q": "When a=12, c= --a, what will be the value of c?",
       "o": [
        "13",
        "11",
        "12",
        "10"
       ],
       "a": 1,
       "why": "Prefix <code>--a</code> decreases a first, then its new value is used: a becomes 11, so c = 11 (L3, Incremental / Decremental Operators).",
       "ow": [
        "13 would come from ++a, which increases the value.",
        null,
        "12 is the old value; it would be the answer for the postfix c = a--.",
        "10 means subtracting 2, but -- subtracts only 1."
       ]
      },
      {
       "type": "mcq",
       "q": "What is correct syntax of for loop??",
       "o": [
        "for (initialization; condition; increment/decrement)",
        "for(increment/decrement; initialization; condition)",
        "for(initialization, condition, increment/decrement",
        "None of the above"
       ],
       "a": 0,
       "why": "The header order is initialization; condition; increase/decrease, separated by two semicolons (L5, for Repetition Statement).",
       "ow": [
        null,
        "The order is wrong: the initialization must come first and the increment last.",
        "Commas are used instead of semicolons, and the closing parenthesis is missing.",
        "The first choice is exactly the lecture syntax, so there is a right answer."
       ]
      },
      {
       "type": "mcq",
       "q": "If we stored five elements in an array, what will be the index number of the array's last data item?",
       "o": [
        "3",
        "5",
        "4",
        "88"
       ],
       "a": 2,
       "why": "The first index is 0, so the last index is always size - 1 = 5 - 1 = 4 (L6: \"The highest subscript is 1 less than the number of elements\").",
       "ow": [
        "Index 3 exists, but it is element number 4 in order, not the last of the 5 elements.",
        "5 is the number of elements. Counting starts from 0, so index 5 is already outside the array.",
        null,
        "88 is far outside the array: the valid indexes here are only 0 to 4."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is used for comments in C++?",
       "o": [
        "/* comment */",
        "// comment */",
        "// comment",
        "both // comment or /* comment */"
       ],
       "a": 3,
       "why": "C++ supports two ways to insert comments: single line with // and multiple line (block) between /* and */ (L2, Comment).",
       "ow": [
        "Correct form, but it is only one of the two ways; // is also used, so d is the complete answer.",
        "This mixes the two styles. The comment starts with // and ends with the line, so */ has no meaning there.",
        "Correct form, but it is only one of the two ways; /* */ is also used, so d is the complete answer.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is the correct syntax to print the message in C++ language?",
       "o": [
        "Out &lt;&lt;\"Hello world!;",
        "cout &lt;&lt;\"Hello world!\";",
        "Cout &lt;&lt; Hello world! ;",
        "None of the above"
       ],
       "a": 1,
       "why": "<code>cout</code> in small letters, then <code>&lt;&lt;</code>, then the text between two double quotes, then a semicolon (L2, first program).",
       "ow": [
        "Out is not a C++ output object, and the closing double quote of the text is missing.",
        null,
        "C++ is case sensitive, so Cout is unknown, and the text has no quotation marks around it.",
        "Choice b is a complete correct statement: cout, the operator, quoted text and a semicolon."
       ]
      },
      {
       "type": "mcq",
       "q": "The memory address of the first element in array is",
       "o": [
        "array[0];",
        "array(2);",
        "array[1];",
        "array;"
       ],
       "a": 3,
       "why": "The name of the array alone is the address of its first element. The lecture program prints it with cout &lt;&lt; a and its output says \"Name of the array is a pointer to the address of the first element\" (L6, Examples using Arrays).",
       "ow": [
        "array[0] is the value stored in the first element, not its address. Its address would be &amp;array[0].",
        "Round brackets mean a function call, so array(2) is a syntax error for an array.",
        "array[1] is the value of the second element; it is neither an address nor the first element.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Write a C++ program that takes from the user a mark. If the mark is greater than 50 then print passed, otherwise display failed (Quiz is out of 100). Count how many times the user entered invalid data. (10 marks)",
       "ans": "Valid marks are 0 to 100. A while loop repeats the reading as long as the mark is invalid and counts every wrong entry.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  float mark;\n  int invalid = 0;\n  cout &lt;&lt; \"Enter the mark (0 to 100): \";\n  cin &gt;&gt; mark;\n  while (mark &lt; 0 || mark &gt; 100) {\n    invalid++;             // count the bad entry\n    cout &lt;&lt; \"Invalid mark, enter again: \";\n    cin &gt;&gt; mark;\n  }\n  if (mark &gt; 50)\n    cout &lt;&lt; \"Passed\" &lt;&lt; endl;\n  else\n    cout &lt;&lt; \"Failed\" &lt;&lt; endl;\n  cout &lt;&lt; \"Invalid entries = \" &lt;&lt; invalid &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> 120, -3, 51 prints Passed and Invalid entries = 2. A mark of exactly 50 prints Failed, because the question says \"greater than 50\"."
      },
      {
       "type": "written",
       "q": "C. Write a C++ Program to calculate area of circle and area of rectangle using function overloading. (Area of rectangle=length*width, Area of circle=π*r*r) (10 marks)",
       "ans": "Two functions have the same name <b>area</b> but a different number of parameters, so the compiler picks the right one from the call (L9, Function Overloading).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nconst double PI = 3.14159;\n\ndouble area(double r) {              // circle\n  return PI * r * r;\n}\ndouble area(double length, double width) {\n  return length * width;             // rectangle\n}\n\nint main() {\n  double r, length, width;\n  cout &lt;&lt; \"Enter the radius of the circle: \";\n  cin &gt;&gt; r;\n  cout &lt;&lt; \"Enter length and width: \";\n  cin &gt;&gt; length &gt;&gt; width;\n  cout &lt;&lt; \"Area of circle = \" &lt;&lt; area(r) &lt;&lt; endl;\n  cout &lt;&lt; \"Area of rectangle = \"\n       &lt;&lt; area(length, width) &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> r = 2, length = 3, width = 4 prints Area of circle = 12.5664 and Area of rectangle = 12.<br><b>Where the marks are:</b> same name, different parameter lists, both formulas, both calls in main."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Write a C++ program that inputs and stores one temperature per day for a year (365 days). Display the maximum temperature in the first 20 days. (10 marks)",
       "ans": "Store all 365 values, but search only the first 20: indexes 0 to 19.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  const int DAYS = 365;\n  float temp[DAYS];\n  for (int i = 0; i &lt; DAYS; i++) {\n    cout &lt;&lt; \"Temperature of day \" &lt;&lt; i + 1 &lt;&lt; \": \";\n    cin &gt;&gt; temp[i];\n  }\n  float max = temp[0];\n  for (int i = 1; i &lt; 20; i++) {  // days 1 to 20\n    if (temp[i] &gt; max)\n      max = temp[i];\n  }\n  cout &lt;&lt; \"Maximum in the first 20 days = \"\n       &lt;&lt; max &lt;&lt; endl;\n  return 0;\n}</pre><b>Where the marks are:</b> array of 365, reading loop, max starts from temp[0] (not from 0, because temperatures can be negative), the search loop stops at i &lt; 20."
      },
      {
       "type": "written",
       "q": "B. What is the output of this program:<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ( ) {\nint array[] = {0, 2, 4, 6, 7, 5, 3};\nint n, result = 0;\nfor (n = 0 ;n &lt; 8 ;n++) {\nresult += array[n];\n}\ncout &lt;&lt; result;\nreturn 0;}</pre>(10 marks)",
       "ans": "<b>Expected answer: 27</b>, the sum of the elements: 0 + 2 + 4 + 6 + 7 + 5 + 3 = 27.<br><b>But the code has a mistake you should mention.</b> The array has 7 elements, so the valid indexes are 0 to 6. The condition n &lt; 8 also reads array[7], which is outside the array and holds an unknown (garbage) value. So the real output is 27 + garbage and is not predictable: our runs printed 32120 and then 28998. With n &lt; 7 the program prints exactly 27.<br><b>Trace of result:</b> 0, 2, 6, 12, 19, 24, 27, then + array[7] (unknown).<br><b>Write in the exam:</b> \"The sum of the 7 elements is 27. The loop also reads array[7], which is out of the array, so an unknown value is added; the condition should be n &lt; 7.\""
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · First Term",
   "meta": "First term · 2 hours · 60 marks · CS102 · Dr. Mona Lackousha, Prof. Dr. Hesham Mohamed",
   "note": "Transcribed from a two-page scan and checked against a typed copy of the same paper with a printed solution. We do not know who typed that solution, so we call it the typed key. It gives the same answer as ours in 18 of the 20 short questions; the two differences (True or False 4 and 6) are explained at the question. Its programs do not all compile, and its corrected code for Question 3 B still has two mistakes, so our programs were compiled and run and the differences are written under each one.",
   "sections": [
    {
     "title": "Question 1 A · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "Do...While is a loop that will iterate at least once.",
       "a": 0,
       "why": "The condition is checked after the body, so the statement block is executed at least once even if the condition is false (L5, do…while Repetition Statement).",
       "ow": [
        null,
        "The condition stands at the end (post tested), so the first pass always happens before any check."
       ]
      },
      {
       "type": "tf",
       "q": "To use log<sub>10</sub>(x) and abs(x) the program must include the header file iomanip.",
       "a": 1,
       "why": "Math functions come from <code>&lt;cmath&gt;</code>. <code>&lt;iomanip&gt;</code> is for stream manipulators such as setw and setprecision (L8, C++ standard library header file).",
       "ow": [
        "It names the wrong header: iomanip only formats the output (setfill, setw, setprecision) and has no math functions.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Flow chart shows the steps representing an algorithm using various shapes of boxes.",
       "a": 0,
       "why": "A flowchart is the graphical representation of an algorithm with the help of different symbols, shapes and arrows (L1, Plan the logic).",
       "ow": [
        null,
        "This matches the lecture definition. The tool that uses English-like text instead of shapes is pseudocode."
       ]
      },
      {
       "type": "tf",
       "q": "The amount of memory used by an array depends upon the array's data type and how many elements in the array currently have data stored in them.",
       "a": 1,
       "why": "The memory depends on the data type and the <b>declared size</b>, not on how many elements were filled. The compiler reserves the whole amount at the declaration, and <code>int c[10]</code> takes 40 bytes = 10 × 4 (L6, Declaring Arrays; sizeof example). The typed key of this paper marks it True; the lecture and sizeof show it is False.",
       "ow": [
        "The first half (data type) is right, but the second half is wrong: an array of 10 ints takes 40 bytes even if only 2 elements were given values.",
        null
       ],
       "key": "Typed key: True. The lecture supports False: the declared size decides."
      },
      {
       "type": "tf",
       "q": "There are only two possible values for the bool data type.",
       "a": 0,
       "why": "A bool takes one of two values: 1 (true) or 0 (false) (L2, Data Types).",
       "ow": [
        null,
        "The lecture table gives bool exactly two values, true (1) and false (0); there is no third value to make this false."
       ]
      },
      {
       "type": "tf",
       "q": "Comments are statements in C++.",
       "a": 0,
       "why": "The lecture calls a comment a \"Non executable <b>statement</b> in the C++\" (L2, Comment) and the lecture notes book writes \"comment statements\", so our answer is True. <b>But the typed key of this paper says False</b>, which is also the strict C++ rule ‡. If it comes again, ask the doctors which one they mark.",
       "ow": [
        null,
        "The typed key chooses this, and in strict C++ a comment is not a statement ‡. The slide and the lecture notes book both use the word statement for it."
       ],
       "key": "Typed key: False. The slide wording supports True."
      },
      {
       "type": "tf",
       "q": "Names in C++ are case sensitive.",
       "a": 0,
       "why": "C++ is a \"case sensitive\" language: an identifier in capital letters is not equivalent to the same name in small letters (L2, rules of variable names).",
       "ow": [
        null,
        "If it were false, Sum and sum would be one variable. In C++ they are two different names."
       ]
      },
      {
       "type": "tf",
       "q": "Function overloading is used to create several functions of the same name that perform similar tasks, but on different data types.",
       "a": 0,
       "why": "This is the lecture sentence word for word (L9, Function Overloading). The functions must have different signatures.",
       "ow": [
        null,
        "Nothing in the sentence is wrong: C++ allows one name for several functions if the number or types of parameters differ."
       ]
      },
      {
       "type": "tf",
       "q": "Each individual element of an array can be accessed by the array name and an element number, called a subscript.",
       "a": 0,
       "why": "You give the array name followed by the position number in square brackets; that number is called a subscript or index (L6, Arrays).",
       "ow": [
        null,
        "It cannot be false: c[4] is exactly this, the array name c with the subscript 4."
       ]
      },
      {
       "type": "tf",
       "q": "A one-dimensional array can be initialized at the time it is defined, but a two-dimensional array cannot be.",
       "a": 1,
       "why": "Both can. For example <code>int b[2][2] = { {1, 2}, {3, 4} };</code> (L7, Two Dimensional Arrays: \"can be initialized in its declaration much like a one-dimensional array\").",
       "ow": [
        "The second half is wrong: a 2D array is initialized in its declaration with a list of values for each row, in braces.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 1 B · Multiple choice",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "In the array called c, \"array element 5\" has a subscript of",
       "o": [
        "5",
        "4",
        "6",
        "None of the above"
       ],
       "a": 0,
       "why": "\"Array element 5\" means subscript 5, and it is actually the sixth element, because counting starts at 0. Only \"the fifth element\" would have subscript 4 (L6, the difference between \"fourth element\" and \"array element 4\").",
       "ow": [
        null,
        "Subscript 4 belongs to \"the fifth element of the array\", which is a different phrase.",
        "It is the sixth element in order, but the sixth element has subscript 5.",
        "The right value 5 is among the choices, so this cannot be the answer."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a correct variable in C++?",
       "o": [
        "VAR_1234",
        "$var_name",
        "7VARNAME",
        "7var_name"
       ],
       "a": 0,
       "why": "VAR_1234 starts with a letter and contains only letters, an underscore and digits, so it follows all the rules (L2, rules of variable names).",
       "ow": [
        null,
        "It starts with $, one of the special characters the lecture forbids in variable names (#, *, ?, -, @, !, $, %, &amp;).",
        "7VARNAME starts with the digit 7; a name must begin with a letter or an underscore.",
        "7var_name also starts with the digit 7. The underscore inside it is fine, but the first character is not."
       ]
      },
      {
       "type": "mcq",
       "q": "To add a value 1 to variable x, you write:",
       "o": [
        "x=x+1;",
        "1+x=x;",
        "x:=1;",
        "x=+1;"
       ],
       "a": 0,
       "why": "<code>x = x + 1;</code> takes the value of x, adds 1 and stores the result back in x. It equals <code>x += 1;</code> and <code>x++;</code> (L3, Incremental / Decremental Operators).",
       "ow": [
        null,
        "The left side of = must be a variable (lvalue). 1+x is an expression, so this is a compilation error.",
        ":= is not a C++ operator (Pascal uses it for assignment), so this does not compile.",
        "This stores +1 in x, so the old value is lost. The compound operator is +=, not =+."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is the address operator?",
       "o": [
        "@",
        "#",
        "&amp;",
        "%"
       ],
       "a": 2,
       "why": "<code>&amp;</code> in front of a variable gives its address in memory: the array example prints <code>&amp;a[j]</code> as \"its address in memory\" (L6, Examples using Arrays). In a parameter list the same sign marks pass by reference (L9).",
       "ow": [
        "@ is not a C++ operator at all; the lecture even lists it among the special characters a variable name cannot contain.",
        "# starts a preprocessor line such as #include. It does not work on variables and gives no address.",
        null,
        "% is the modulus operator: it gives the remainder of an integer division, not an address."
       ]
      },
      {
       "type": "mcq",
       "q": "When a=10, c= --a, what will be the value of c?",
       "o": [
        "6",
        "7",
        "8",
        "9"
       ],
       "a": 3,
       "why": "Prefix <code>--a</code> decreases a first, then its new value is used: a becomes 9, so c = 9 (L3, Incremental / Decremental Operators).",
       "ow": [
        "6 would need four decreases; -- is applied only once.",
        "7 would need three decreases; -- is applied only once.",
        "8 means subtracting 2, but -- subtracts only 1.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "For inserting a new line in C++ program, which one of the following statements can be used?",
       "o": [
        "\\r",
        "\\n",
        "\\a",
        "None of the above"
       ],
       "a": 1,
       "why": "\\n is the new line escape sequence: words on its right go to the next line (L2, Escape Sequences).",
       "ow": [
        "\\r is carriage return: the cursor goes back to the start of the same line, no new line is made ‡.",
        null,
        "\\a makes an alert (beep) sound and moves nothing on the screen ‡.",
        "One of the choices is right: \\n is in the lecture table of escape sequences as \"New line\"."
       ]
      },
      {
       "type": "mcq",
       "q": "If we stored five elements in an array, what will be the index number of the array's last data item?",
       "o": [
        "3",
        "5",
        "4",
        "88"
       ],
       "a": 2,
       "why": "The first index is 0, so the last index is always size - 1 = 5 - 1 = 4 (L6: \"The highest subscript is 1 less than the number of elements\").",
       "ow": [
        "Index 3 exists, but it is element number 4 in order, not the last of the 5 elements.",
        "5 is the number of elements. Counting starts from 0, so index 5 is already outside the array.",
        null,
        "88 is far outside the array: the valid indexes here are only 0 to 4."
       ]
      },
      {
       "type": "mcq",
       "q": "Elements of a one-dimensional array are numbered as 0,1,2,3,4,5, and so on; these numbers are known as:",
       "o": [
        "Subscript of Array",
        "Members of Array",
        "Index values",
        "Both A and C"
       ],
       "a": 3,
       "why": "The position number is \"more formally called a subscript or index\" (L6, Arrays), so A and C are two names for the same thing and D is the complete answer.",
       "ow": [
        "True but incomplete: the same number is also called an index, which is choice C, so D covers both.",
        "The members (elements) are the stored values themselves, such as -45 or 6, not the numbers that locate them.",
        "True but incomplete: the same number is also called a subscript, which is choice A, so D covers both.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is the correct syntax to print the message in C++ language?",
       "o": [
        "Out &lt;&lt;\"Hello world!;",
        "cout &lt;&lt;\"Hello world!\";",
        "Cout &lt;&lt; Hello world! ;",
        "None of the above"
       ],
       "a": 1,
       "why": "<code>cout</code> in small letters, then <code>&lt;&lt;</code>, then the text between two double quotes, then a semicolon (L2, first program).",
       "ow": [
        "Out is not a C++ output object, and the closing double quote of the text is missing.",
        null,
        "C++ is case sensitive, so Cout is unknown, and the text has no quotation marks around it.",
        "Choice b is a complete correct statement: cout, the operator, quoted text and a semicolon."
       ]
      },
      {
       "type": "mcq",
       "q": "How many types of elements can an array store?",
       "o": [
        "Same types of elements",
        "Only char types",
        "Char and int type",
        "All of the above"
       ],
       "a": 0,
       "why": "An array stores a fixed-size sequential collection of elements of the <b>same type</b> (L6, Introduction).",
       "ow": [
        null,
        "An array can be of any valid C++ type (int, double, string...), not only char.",
        "One array cannot mix char and int; it is declared with a single type.",
        "Choices b and c are wrong, so \"all of the above\" is wrong too."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Write a C++ program that reads some numbers and print out any numbers that are greater than or equal to 100. The number 999 stops the program. (10 marks)",
       "ans": "We do not know how many numbers will come, so use while with the stop value 999.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number;\n  cout &lt;&lt; \"Enter a number (999 to stop): \";\n  cin &gt;&gt; number;\n  while (number != 999) {\n    if (number &gt;= 100)\n      cout &lt;&lt; number &lt;&lt; endl;\n    cout &lt;&lt; \"Enter a number (999 to stop): \";\n    cin &gt;&gt; number;\n  }\n  return 0;\n}</pre><b>Run:</b> 5, 100, 250, 99, 999 prints 100 and 250.<br><b>Important:</b> 999 itself is bigger than 100 but must not be printed; reading before the loop and at its end guarantees that the condition checks it first.<br><b>The typed key:</b> the same program; it prints \"the number is:\" before each number.",
       "key": "Same loop as ours."
      },
      {
       "type": "written",
       "q": "B. Write a program that the user inputs an integer number and passes it to function is Even_odd, which uses the modulus operator (%) to determine whether an integer is even. The function should take an integer argument and print \"Even\" if the integer is even and \"odd\" otherwise. (10 marks)",
       "ans": "The function only prints, so its return type is <b>void</b>. A number is even when the remainder of dividing by 2 is 0 (L8, odd or even example).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nvoid Even_odd(int);        // prototype\n\nint main() {\n  int number;\n  cout &lt;&lt; \"Enter an integer number: \";\n  cin &gt;&gt; number;\n  Even_odd(number);        // function call\n  return 0;\n}\n\nvoid Even_odd(int n) {     // definition\n  if (n % 2 == 0)\n    cout &lt;&lt; \"Even\" &lt;&lt; endl;\n  else\n    cout &lt;&lt; \"odd\" &lt;&lt; endl;\n}</pre><b>Run:</b> 4 prints Even, 7 prints odd.<br><b>The typed key:</b> the same idea, but it writes <code>void main ( )</code> and <code>= =</code> with a space, and neither compiles in g++. Write <code>int main()</code> and <code>==</code>. It also prints \"you number is even\" where the question asks for Even or odd.",
       "key": "Same idea, with void main and \"= =\"."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Write a C++ program that input and store the names of 500 employees in a company. Also, input and store their salaries. The program should display the name(s) of the employee who had the maximum salary. (Minimum salary is 1000 and Maximum salary is 40000) (10 marks)",
       "ans": "Two parallel arrays of 500. The range 1000 to 40000 is the validation rule for the input. First find the maximum, then print every employee who has it.<pre>#include &lt;iostream&gt;\n#include &lt;string&gt;\nusing namespace std;\n\nint main() {\n  const int SIZE = 500;\n  string names[SIZE];\n  float salary[SIZE];\n  float max;\n\n  for (int i = 0; i &lt; SIZE; i++) {\n    cout &lt;&lt; \"Enter employee name: \";\n    cin &gt;&gt; names[i];\n    cout &lt;&lt; \"Enter salary (1000 to 40000): \";\n    cin &gt;&gt; salary[i];\n    while (salary[i] &lt; 1000 || salary[i] &gt; 40000) {\n      cout &lt;&lt; \"Invalid salary, enter again: \";\n      cin &gt;&gt; salary[i];\n    }\n  }\n  max = salary[0];\n  for (int i = 1; i &lt; SIZE; i++) {\n    if (salary[i] &gt; max)\n      max = salary[i];\n  }\n  cout &lt;&lt; \"Maximum salary is earned by:\" &lt;&lt; endl;\n  for (int i = 0; i &lt; SIZE; i++) {\n    if (salary[i] == max)\n      cout &lt;&lt; names[i] &lt;&lt; endl;\n  }\n  return 0;\n}</pre><b>Where the marks are:</b> two arrays, reading loop, validation with ||, finding the maximum, printing all names that equal it.<br><b>The typed key:</b> no validation of the salary, so the limits 1000 and 40000 are only information there, and max starts from -1, which also works because every salary is larger. As printed it does not compile: i is never declared, and Max and Cout have capital letters.",
       "key": "Two arrays, max = -1, no validation; does not compile as printed."
      },
      {
       "type": "written",
       "q": "B. This section of program code asks for 50 numbers to be entered. The total and average of the numbers are calculated.<pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ( ) {\n int total =0, counter =50, average, number;\n cout&lt;&lt; \"Enter 50 numbers, one at a time\";\n Do\n {cout&lt;&lt; \" Enter a number\";\n  cin&gt;&gt; number;\n  total + number = total;\n  number = number + 1;}\n  while (counter &gt;50);\naverage = number + counter;\ncout&lt;&lt; \"The average is: \" &lt;&lt; average;\n return 0;}</pre>There are five errors in this code. Locate these errors and suggest code corrections to remove each error. (10 marks; 2 for each)",
       "ans": "<b>1.</b> <code>counter =50</code> The counter must start from 0. Correct: <code>counter = 0</code>.<br><b>2.</b> <code>total + number = total;</code> The left side of = must be a variable. Correct: <code>total = total + number;</code>.<br><b>3.</b> <code>number = number + 1;</code> It increases the entered number instead of the counter. Correct: <code>counter = counter + 1;</code>.<br><b>4.</b> <code>while (counter &gt;50);</code> The loop must continue while fewer than 50 numbers were read. Correct: <code>while (counter &lt; 50);</code>.<br><b>5.</b> <code>average = number + counter;</code> The average is the total divided by the count. Correct: <code>average = total / counter;</code>.<br><b>Also:</b> <code>Do</code> with a capital D does not compile, because C++ is case sensitive; it must be <code>do</code>. That makes six corrections. It is probably a typing slip of the paper, so write it as an extra line under the five.<br><b>Corrected program:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\nint main ( ) {\n int total = 0, counter = 0, average, number;\n cout&lt;&lt; \"Enter 50 numbers, one at a time\";\n do\n {cout&lt;&lt; \" Enter a number\";\n  cin&gt;&gt; number;\n  total = total + number;\n  counter = counter + 1;}\n while (counter &lt; 50);\naverage = total / counter;\ncout&lt;&lt; \"The average is: \" &lt;&lt; average;\n return 0;}</pre><b>Run</b> with 1 to 50: total = 1275 and it prints 25. The exact average is 25.5; int / int drops the fraction, so declare average as float and write (float) total / counter if you want 25.5 ‡.<br><b>The typed key:</b> the same first three corrections, but its last two are wrong. <code>while (counter &lt;=50)</code> with a counter from 0 reads <b>51</b> numbers, and <code>average = total / number</code> divides by the last number entered, not by the count. Keep <code>counter &lt; 50</code> and <code>total / counter</code>.",
       "key": "counter = 0; total = total + number; counter = counter + 1; while (counter <= 50) [wrong: 51 numbers]; average = total / number [wrong]."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2022/2023 · Form B",
   "meta": "First term · 1 hour · 20 marks · CS102 · Dr. Mona Lackousha",
   "note": "Transcribed from the Word file (shared twice, the two copies are identical), which includes a printed solution, quoted under \"key\". The solution shows some spaces that the program does not print; our outputs are from running the code. Form A of this midterm is not in the shared files.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Design a flowchart then write C++ program that takes the salary of 3 months as input and outputs the financial status according to the following table:<br>Average salary of 3 months &gt;10000: Rich<br>2000-10000: Moderate<br>&lt;2000: Poor",
       "ans": "<b>Flowchart, in order:</b> (1) oval Start; (2) parallelogram Input sal1, sal2, sal3; (3) rectangle avg = (sal1+sal2+sal3)/3; (4) diamond avg &gt; 10000?, Yes: Output \"Rich\"; (5) No: diamond avg &gt;= 2000?, Yes: Output \"Moderate\", No: Output \"Poor\"; (6) all join at oval End.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  float sal1, sal2, sal3, avg;\n  cout &lt;&lt; \"Please enter 3 salaries: \";\n  cin &gt;&gt; sal1 &gt;&gt; sal2 &gt;&gt; sal3;\n  avg = (sal1 + sal2 + sal3) / 3;\n  if (avg &gt; 10000)\n    cout &lt;&lt; \"Rich\" &lt;&lt; endl;\n  else if (avg &gt;= 2000)\n    cout &lt;&lt; \"Moderate\" &lt;&lt; endl;\n  else\n    cout &lt;&lt; \"Poor\" &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> 2000, 2000, 2000 prints Moderate (2000 is inside the range); 1, 2, 3 prints Poor.<br><b>Why float:</b> the printed solution uses int, so an average of 10000.33 is cut to 10000 and gives Moderate instead of Rich. float is more exact.",
       "key": "The printed solution is the same if / else if / else with int variables and the condition avg &gt;=2000 &amp;&amp; avg&lt;=10000."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "A-i. What, if anything, prints? Assume int m=16, int x=4 and int y=10.<pre>cout &lt;&lt; (m&lt;10 ? m+12:m-12);</pre>",
       "ans": "<b>Output: 4</b><br>16 &lt; 10 is false, so the second result is printed: 16 - 12 = 4 (L3, Conditional Operator).",
       "key": "Printed solution: 4."
      },
      {
       "type": "written",
       "q": "A-ii. What, if anything, prints? Assume x=4 and y=10.<pre>cout &lt;&lt; x * y &lt;&lt; \" = \" &lt;&lt; y * x;</pre>",
       "ans": "<b>Output: 40 = 40</b><br>4 * 10 = 40, then the text \" = \" with a space on each side, then 10 * 4 = 40.",
       "key": "Printed solution: 40=40 (it leaves out the two spaces)."
      },
      {
       "type": "written",
       "q": "A-iii. What, if anything, prints? Assume x=4 and y=10.<pre>cout &lt;&lt; \"x+y=\\t\"&lt;&lt;x+y;</pre>",
       "ans": "<b>Output: x+y=, tab, 14</b><br>The part in quotes is printed as it is, \\t makes a tab, and x+y outside the quotes is calculated: 4 + 10 = 14.<pre>x+y=    14</pre>",
       "key": "Printed solution: x+y= 14."
      },
      {
       "type": "written",
       "q": "A-iv. What, if anything, prints? Assume y=10.<pre>cout &lt;&lt; \"y = \" &lt;&lt; y;</pre>",
       "ans": "<b>Output: y = 10</b><br>The text y = is printed from the quotes, then the value of the variable y.",
       "key": "Printed solution: y= 10."
      },
      {
       "type": "written",
       "q": "A-v. What, if anything, prints? Assume y=10.<pre>cout&lt;&lt; y++ &lt;&lt; -- y;</pre>",
       "ans": "<b>Output: 1010</b><br>y++ prints 10 and then y becomes 11; --y makes it 10 again and prints 10. Nothing separates them, so the screen shows 1010. (In compilers older than C++17 the order inside one cout is not fixed ‡; we ran it with g++.)",
       "key": "Printed solution: 10 10 (the program prints no space)."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2021/2022",
   "meta": "Second term · 2 hours · 50 marks · CS102 (named Fundamentals of Structured Programming) · Dr. Mona Lackousha, Dr. Lamiaa Hassaan",
   "note": "Transcribed from a clear two-page scan without any answers on it; no official key exists. In True or False 4 (indirect recursion) the topic is not in the current lectures, so the answer is marked ‡. In MCQ 10 choice d is printed as one long dash; it is written here as \"-\".",
   "sections": [
    {
     "title": "Question 1 A · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "To use sin(x) and sqrt(x) the program must include the header file iomanip.",
       "a": 1,
       "why": "Math functions come from <code>&lt;cmath&gt;</code>. <code>&lt;iomanip&gt;</code> is for stream manipulators such as setw and setprecision (L8, C++ standard library header file).",
       "ow": [
        "It names the wrong header: iomanip only formats the output (setfill, setw, setprecision) and has no math functions.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The computer will carry out the instructions that follow the symbol //.",
       "a": 1,
       "why": "Text after // is a comment: a non executable statement, always neglected by the compiler (L2, Comment).",
       "ow": [
        "Anything after // on that line is ignored, so an instruction written there never runs.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A variable must start with a letter or an underscore.",
       "a": 0,
       "why": "Variable names must begin with a letter, and they can also begin with an underscore \"_\" (L2, rules of variable names).",
       "ow": [
        null,
        "The only other possible beginnings are a digit or a special character, and both are not allowed (10rate and W#d are not valid)."
       ]
      },
      {
       "type": "tf",
       "q": "<b>Indirect recursion</b>, When function calls another function and that function calls the calling function.",
       "a": 0,
       "why": "Indirect recursion: function A calls B, and B calls A again. Direct recursion is when a function calls itself ‡. Recursion is not in the current lecture files; the paper is from an older version of the course.",
       "ow": [
        null,
        "A function that calls itself directly would be direct recursion ‡. Here the call returns through another function, so it is indirect."
       ]
      },
      {
       "type": "tf",
       "q": "There are only two possible values for the bool data type.",
       "a": 0,
       "why": "A bool takes one of two values: 1 (true) or 0 (false) (L2, Data Types).",
       "ow": [
        null,
        "The lecture table gives bool exactly two values, true (1) and false (0); there is no third value to make this false."
       ]
      },
      {
       "type": "tf",
       "q": "All data types take up the same amount of storage.",
       "a": 1,
       "why": "Types have different sizes and ranges: the lecture shows int with a range of about ±2 billion, float with about 7 digits and double with about 15 (L2, Data Types). For example char takes 1 byte, int 4 and double 8 ‡.",
       "ow": [
        "If all types used the same storage, float and double would have the same precision, but the lecture table gives them 7 and 15 digits.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "In C++ addition is always evaluated before subtraction.",
       "a": 1,
       "why": "+ and - have the same level; if there are several they are evaluated from left to right (L3, Operator Precedence).",
       "ow": [
        "In 10 - 4 + 3 the subtraction is done first, because it is on the left, and the result is 9.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Function overloading is used to create several functions of the same name that perform similar tasks, but on different data types.",
       "a": 0,
       "why": "This is the lecture sentence word for word (L9, Function Overloading). The functions must have different signatures.",
       "ow": [
        null,
        "Nothing in the sentence is wrong: C++ allows one name for several functions if the number or types of parameters differ."
       ]
      },
      {
       "type": "tf",
       "q": "The first element of an array has <b>subscript 0</b> and is sometimes called the <b>zeroth element</b>.",
       "a": 0,
       "why": "\"The first element has subscript 0 (base index) and is sometimes called the zeroth element\" (L6, Arrays).",
       "ow": [
        null,
        "It is the lecture sentence itself. Subscript 1 belongs to the second element."
       ]
      },
      {
       "type": "tf",
       "q": "In the array called c, \"array element 5\" has a subscript of 6 and is actually the sixth element of the array a[6].",
       "a": 1,
       "why": "\"Array element 5\" has a subscript of <b>5</b>. It is the sixth element, and it is written c[5] (L6, \"fourth element\" versus \"array element 4\").",
       "ow": [
        "Only \"the sixth element\" is right in the sentence. The subscript 6 belongs to the seventh element.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 1 B · Multiple choice",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "Which of the following is used for comments in C++?",
       "o": [
        "/* comment */",
        "// comment */",
        "// comment",
        "both // comment or /* comment */"
       ],
       "a": 3,
       "why": "C++ supports two ways to insert comments: single line with // and multiple line (block) between /* and */ (L2, Comment).",
       "ow": [
        "Correct form, but it is only one of the two ways; // is also used, so d is the complete answer.",
        "This mixes the two styles. The comment starts with // and ends with the line, so */ has no meaning there.",
        "Correct form, but it is only one of the two ways; /* */ is also used, so d is the complete answer.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a correct variable in C++?",
       "o": [
        "VAR_1234",
        "$var_name",
        "7VARNAME",
        "7var_name"
       ],
       "a": 0,
       "why": "VAR_1234 starts with a letter and contains only letters, an underscore and digits, so it follows all the rules (L2, rules of variable names).",
       "ow": [
        null,
        "It starts with $, one of the special characters the lecture forbids in variable names (#, *, ?, -, @, !, $, %, &amp;).",
        "7VARNAME starts with the digit 7; a name must begin with a letter or an underscore.",
        "7var_name also starts with the digit 7. The underscore inside it is fine, but the first character is not."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following correctly declares an array in C++?",
       "o": [
        "array{10};",
        "array array[10];",
        "int array;",
        "int array[10];"
       ],
       "a": 3,
       "why": "The form is type arrayName[arraySize]; so int array[10]; declares 10 integers (L6, Declaring Arrays).",
       "ow": [
        "There is no data type, and the size must be in square brackets, not braces.",
        "The first word must be a data type such as int; \"array\" is not a type here.",
        "This declares one int variable called array; without [ ] there is no array.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is the address operator?",
       "o": [
        "@",
        "#",
        "&amp;",
        "%"
       ],
       "a": 2,
       "why": "<code>&amp;</code> in front of a variable gives its address in memory: the array example prints <code>&amp;a[j]</code> as \"its address in memory\" (L6, Examples using Arrays). In a parameter list the same sign marks pass by reference (L9).",
       "ow": [
        "@ is not a C++ operator at all; the lecture even lists it among the special characters a variable name cannot contain.",
        "# starts a preprocessor line such as #include. It does not work on variables and gives no address.",
        null,
        "% is the modulus operator: it gives the remainder of an integer division, not an address."
       ]
      },
      {
       "type": "mcq",
       "q": "When a=7, c= a++, what will be the value of c?",
       "o": [
        "6",
        "7",
        "8",
        "9"
       ],
       "a": 1,
       "why": "Postfix: the value of a is used first, so c = 7, and then a becomes 8 (L3, Example 2: B = 3; A = B++).",
       "ow": [
        "6 would come from decreasing a before the copy, but the operator is ++.",
        null,
        "8 is the new value of a, not c. c would be 8 with the prefix form ++a.",
        "9 would need adding 2; the operator adds only 1, and to a, after the copy."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following refers to characteristics of an array?",
       "o": [
        "An array is a set of similar data items",
        "An array is a set of distinct data items",
        "An array can hold different types of datatypes",
        "None of the above"
       ],
       "a": 0,
       "why": "An array is a collection of variables of the same type (L6, Arrays), so its items are similar.",
       "ow": [
        null,
        "\"Distinct\" would mean items of different kinds; array elements all share one type (and values may repeat).",
        "One array has one declared type, so it cannot mix data types.",
        "The first choice is the lecture definition, so there is a right answer."
       ]
      },
      {
       "type": "mcq",
       "q": "If we stored five elements in an array, what will be the index number of the array's last data item?",
       "o": [
        "3",
        "5",
        "4",
        "88"
       ],
       "a": 2,
       "why": "The first index is 0, so the last index is always size - 1 = 5 - 1 = 4 (L6: \"The highest subscript is 1 less than the number of elements\").",
       "ow": [
        "Index 3 exists, but it is element number 4 in order, not the last of the 5 elements.",
        "5 is the number of elements. Counting starts from 0, so index 5 is already outside the array.",
        null,
        "88 is far outside the array: the valid indexes here are only 0 to 4."
       ]
      },
      {
       "type": "mcq",
       "q": "Elements of a one-dimensional array are numbered as 0,1,2,3,4,5, and so on; these numbers are known as:",
       "o": [
        "Subscript of Array",
        "Members of Array",
        "Index values",
        "Both A and C"
       ],
       "a": 3,
       "why": "The position number is \"more formally called a subscript or index\" (L6, Arrays), so A and C are two names for the same thing and D is the complete answer.",
       "ow": [
        "True but incomplete: the same number is also called an index, which is choice C, so D covers both.",
        "The members (elements) are the stored values themselves, such as -45 or 6, not the numbers that locate them.",
        "True but incomplete: the same number is also called a subscript, which is choice A, so D covers both.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The operators AND (&amp;&amp;) and Logical OR (||) are............operators.",
       "o": [
        "Logical",
        "Equality",
        "Class member",
        "Comma"
       ],
       "a": 0,
       "why": "Logical operators combine two or more conditions: &amp;&amp; is AND, || is OR, ! is NOT (L3, Logical Operators).",
       "ow": [
        null,
        "The equality operators are == and !=; they compare two values.",
        "Class member operators such as the dot reach the members of an object ‡; they do not combine conditions.",
        "The comma operator separates expressions, for example inside a for header (L5)."
       ]
      },
      {
       "type": "mcq",
       "q": "............is the increment Operator in C++.",
       "o": [
        "++",
        "+*",
        "*+",
        "-"
       ],
       "a": 0,
       "why": "The increase operator ++ increases by one the value stored in a variable (L3, Incremental / Decremental Operators).",
       "ow": [
        null,
        "+* is not a C++ operator.  It is two different operators written side by side.",
        "*+ is not a C++ operator either, and it increases nothing.",
        "The minus sign subtracts. It is also the sign used in the decrement operator --."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Write a C++ program that reads and stores the daily temperature in Cairo over a year (1 year is 365 days). Valid temperatures are between -25 to 100 inclusive.<br>i. Find and display the highest temperature in the year.<br>ii. Display the day numbers with temperatures greater than 30. (10 marks)",
       "ans": "\"Inclusive\" means -25 and 100 are accepted, so only values below -25 or above 100 are refused. The day number is the index + 1.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  const int DAYS = 365;\n  float temp[DAYS];\n  for (int i = 0; i &lt; DAYS; i++) {\n    cout &lt;&lt; \"Temperature of day \" &lt;&lt; i + 1 &lt;&lt; \": \";\n    cin &gt;&gt; temp[i];\n    while (temp[i] &lt; -25 || temp[i] &gt; 100) {\n      cout &lt;&lt; \"Invalid, enter again: \";\n      cin &gt;&gt; temp[i];\n    }\n  }\n  // i. highest temperature in the year\n  float max = temp[0];\n  for (int i = 1; i &lt; DAYS; i++) {\n    if (temp[i] &gt; max)\n      max = temp[i];\n  }\n  cout &lt;&lt; \"Highest temperature = \" &lt;&lt; max &lt;&lt; endl;\n\n  // ii. day numbers above 30\n  cout &lt;&lt; \"Days with temperature above 30:\" &lt;&lt; endl;\n  for (int i = 0; i &lt; DAYS; i++) {\n    if (temp[i] &gt; 30)\n      cout &lt;&lt; i + 1 &lt;&lt; endl;\n  }\n  return 0;\n}</pre><b>Where the marks are:</b> array of 365, validation loop, maximum starting from temp[0], printing i + 1 for the days above 30."
      },
      {
       "type": "written",
       "q": "B. Write a program that the user inputs an integer number and passes it to function is Even_odd, which uses the modulus operator (%) to determine whether an integer is even. The function should take an integer argument and print \"Even\" if the integer is even and \"odd\" otherwise. (5 marks)",
       "ans": "The function only prints, so its return type is <b>void</b>. A number is even when the remainder of dividing by 2 is 0 (L8, odd or even example).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nvoid Even_odd(int);        // prototype\n\nint main() {\n  int number;\n  cout &lt;&lt; \"Enter an integer number: \";\n  cin &gt;&gt; number;\n  Even_odd(number);        // function call\n  return 0;\n}\n\nvoid Even_odd(int n) {     // definition\n  if (n % 2 == 0)\n    cout &lt;&lt; \"Even\" &lt;&lt; endl;\n  else\n    cout &lt;&lt; \"odd\" &lt;&lt; endl;\n}</pre><b>Run:</b> 4 prints Even, 7 prints odd."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Answer the following questions regarding an array called \"table\": (10 marks)<br>a. Declare the array to be an integer array and to have 3 rows and 3 columns. Assume that the constant variable arraySize has been defined to be 3. (1 mark)<br>b. How many elements does the array contain? (1 mark)<br>c. Use a for statement to initialize each element of the array to the sum of its subscripts. Assume that the integer variables i and j are declared as control variables. (4 marks)<br>d. Write a program segment to print the values of each element of array \"table\" in tabular format with 3 rows and 3 columns. (4 marks)",
       "ans": "<b>a.</b> <code>int table[arraySize][arraySize];</code><br><b>b.</b> 3 × 3 = <b>9 elements</b>.<br><b>c.</b><pre>for (i = 0; i &lt; arraySize; i++)\n  for (j = 0; j &lt; arraySize; j++)\n    table[i][j] = i + j;</pre><b>d.</b><pre>for (i = 0; i &lt; arraySize; i++) {\n  for (j = 0; j &lt; arraySize; j++)\n    cout &lt;&lt; table[i][j] &lt;&lt; \"\\t\";\n  cout &lt;&lt; endl;\n}</pre><b>Output</b> (we ran it):<pre>0  1  2\n1  2  3\n2  3  4</pre>The <code>cout &lt;&lt; endl;</code> is after the inner loop, so a new line starts only when a row is finished. (Sheet question 6.)"
      },
      {
       "type": "written",
       "q": "B. Read this section of C++ program code that should display Sum and Average of Array Elements Using for Loop:<pre>#include &lt;iostream&gt;\nusing namespace std\nint main() {\n double numbers[5] = {7, 5, 6, 12, 35, 27};\n double sum = 0;\n double average;\n for (int i=0; i&lt;5; i--) {\n  sum += n;\n cout &lt;&lt; \"Their Sum = \" &lt;&lt; sum &lt;&lt; endl;\n average = sum / 5;\n cout &lt;&lt; \"Their Average = \" &lt;&lt; average &lt;&lt; endl;\n return 0;}</pre>There are five errors in this code. Locate these errors and suggest code corrections to remove each error. (5 marks; 1 for each)",
       "ans": "<b>1.</b> <code>using namespace std</code> The semicolon is missing. Correct: <code>using namespace std;</code><br><b>2.</b> <code>double numbers[5]</code> There are six initializers and only five elements, which is a compilation error. Correct: <code>double numbers[6]</code> (the loop then needs i &lt; 6 and the average sum / 6).<br><b>3.</b> <code>i--</code> i goes 0, -1, -2 and never reaches the end. Correct: <code>i++</code><br><b>4.</b> <code>sum += n;</code> n is not declared. Correct: <code>sum += numbers[i];</code><br><b>5.</b> The closing brace } of the for loop is missing before the first cout. Add it after the sum line.<br><b>Corrected program:</b><pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n double numbers[6] = {7, 5, 6, 12, 35, 27};\n double sum = 0;\n double average;\n for (int i=0; i&lt;6; i++) {\n  sum += numbers[i];\n }\n cout &lt;&lt; \"Their Sum = \" &lt;&lt; sum &lt;&lt; endl;\n average = sum / 6;\n cout &lt;&lt; \"Their Average = \" &lt;&lt; average &lt;&lt; endl;\n return 0;}</pre><b>Run:</b> Their Sum = 92, Their Average = 15.3333. (Check: 7 + 5 + 6 + 12 + 35 + 27 = 92 and 92 / 6 = 15.3333, the same output as Lab 6.)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2020/2021",
   "meta": "Second term · 2 hours · 50 marks · CS102 (named Fundamentals of Structured Programming) · Dr. Mona Lackousha, Dr. Lamiaa Hassaan",
   "note": "Transcribed from two small, partly blurred photos. The right edge is cut, so a few last words were completed from the sentence (\"will change the\", \"of the array\", \"show the\", \"for the loop\"). In MCQ 1 choice A is lost in the paper fold and is written [unclear]; the answer does not depend on it. The pen marks are a student's answers, not an official key; several are wrong and are quoted under \"key\".",
   "sections": [
    {
     "title": "Question 1 A · True or False",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "To use cin and cout the program must include the header file iostream.",
       "a": 0,
       "why": "\"To use cin and cout in C++ one must include the header file iostream in the program\" (L2, Basic Input / Output in C++).",
       "ow": [
        null,
        "The other headers do different jobs: iomanip formats output and cmath has math functions. cin and cout are in iostream."
       ],
       "key": "Student's mark: true."
      },
      {
       "type": "tf",
       "q": "Every if statement must have a corresponding else.",
       "a": 1,
       "why": "The if statement alone is a single-selection statement: it performs an action or skips it. else is optional (L4, if Selection Statement).",
       "ow": [
        "The lecture example that prints \"passed\" has if (grade &gt;= 60) with no else and it is a complete statement.",
        null
       ],
       "key": "Student's mark: false."
      },
      {
       "type": "tf",
       "q": "It is possible to have a function that has no parameters and no return value.",
       "a": 0,
       "why": "void draw_line(void) in the lecture takes nothing and returns nothing (L8, Draw the following Pattern).",
       "ow": [
        null,
        "Parameters are optional and the return type can be void, so both can be missing together."
       ],
       "key": "Student's mark: true."
      },
      {
       "type": "tf",
       "q": "A void function cannot have a return value.",
       "a": 0,
       "why": "void is the return type of functions that perform their operations without returning a value (L8, Function Definition).",
       "ow": [
        null,
        "Writing return 5; inside a void function is an error, so it really cannot return a value."
       ],
       "key": "Student's mark: true."
      },
      {
       "type": "tf",
       "q": "The body of a while loop always executes at least once.",
       "a": 1,
       "why": "while checks the condition first; if it is false at the beginning the body does not execute at all (L5, Repetition Statements).",
       "ow": [
        "The loop that always executes at least once is do…while, because its condition is at the end.",
        null
       ],
       "key": "Student's mark: false."
      },
      {
       "type": "tf",
       "q": "A function definition can contain another function definition.",
       "a": 1,
       "why": "A function definition cannot be written inside another one; every definition stands alone ‡. In all the lecture programs the functions are written outside main (L8, Examples). A function can <b>call</b> another function inside its body.",
       "ow": [
        "Calling a function inside another is allowed, but defining it there gives a compilation error ‡.",
        null
       ],
       "key": "Student's mark: true. The answer is false: C++ does not allow nested function definitions."
      },
      {
       "type": "tf",
       "q": "In a function with call-by-value parameters, any changes to the formal parameters will change the arguments passed to the function.",
       "a": 1,
       "why": "\"Changes to the copy do not affect the original variable's value in the caller\" (L9, Arguments Passed by Value).",
       "ow": [
        "Changing the original argument happens only with call by reference, which uses the &amp; sign.",
        null
       ],
       "key": "Student's mark: false."
      },
      {
       "type": "tf",
       "q": "Loops are used when we need our program to make a choice between two or more items.",
       "a": 1,
       "why": "Making a choice is the job of selection statements (if, if…else, switch). Loops repeat statements (L4, Selection Statements; L5, Repetition Statements).",
       "ow": [
        "The sentence describes selection. Repetition means executing the same block again while a condition is true.",
        null
       ],
       "key": "Student's mark: false."
      },
      {
       "type": "tf",
       "q": "The array stores a fixed-size sequential collection of elements of the different type.",
       "a": 1,
       "why": "The elements are of the <b>same</b> type (L6, Introduction).",
       "ow": [
        "Everything is right except the last words: one array is declared with one type for all its elements.",
        null
       ],
       "key": "Student's mark: false."
      },
      {
       "type": "tf",
       "q": "In the array called a, \"array element 4\" has a subscript of 3 and is actually the fourth element of the array a[3].",
       "a": 1,
       "why": "\"Array element 4\" has a subscript of <b>4</b> and is actually the fifth element, a[4]. The one with subscript 3 is \"the fourth element of the array\" (L6, the difference between the two phrases).",
       "ow": [
        "The sentence describes \"the fourth element of the array\", not \"array element 4\". The two phrases differ by one place.",
        null
       ],
       "key": "Student's mark: true. The lecture supports false."
      }
     ]
    },
    {
     "title": "Question 1 B · Multiple choice",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "Which one is not a correct variable type in C++?",
       "o": [
        "[unclear]",
        "real",
        "int",
        "double"
       ],
       "a": 1,
       "why": "The basic types in the lecture are int, char, bool, float, double (and string). There is no type called real in C++ (L2, Data Types).",
       "ow": [
        "This choice is lost in the paper fold. The answer does not need it, because real is certainly not a C++ type.",
        null,
        "int is the C++ type for integer numbers, so it is a correct type.",
        "double is the C++ type for double precision floating point numbers, so it is correct."
       ],
       "key": "Student's mark: real."
      },
      {
       "type": "mcq",
       "q": "Which operation is used as Logical 'AND'?",
       "o": [
        "Operator &amp;",
        "Operator ||",
        "Operator &amp;&amp;",
        "Operator +"
       ],
       "a": 2,
       "why": "The operator &amp;&amp; corresponds to the Boolean logical operation AND; it is true only if both operands are true (L3, Logical Operators).",
       "ow": [
        "A single &amp; is the address (and reference) operator, not the logical AND.",
        "|| is the logical OR: true if either one of the two operands is true.",
        null,
        "+ adds two numbers; it does not combine conditions."
       ],
       "key": "Student's mark: &amp;&amp;"
      },
      {
       "type": "mcq",
       "q": "A C++ code line ends with......",
       "o": [
        "A Semicolon (;)",
        "A Full stop (.)",
        "A Comma (,)",
        "A Slash (/)"
       ],
       "a": 0,
       "why": "\"All statements must end with a semicolon\" (L2, first program).",
       "ow": [
        null,
        "A full stop ends an English sentence. In C++ it appears inside numbers such as 3.14.",
        "A comma separates items, for example variables in one declaration: int a, b;",
        "A slash is the division operator, and two slashes start a comment."
       ],
       "key": "Student's mark: A Semicolon."
      },
      {
       "type": "mcq",
       "q": "Float and double are related to ........ data type.",
       "o": [
        "Void",
        "Floating",
        "Fixed",
        "Integral"
       ],
       "a": 1,
       "why": "float is a real number with a fractional part and double is a double precision floating point number (L2, Data Types).",
       "ow": [
        "void means no value and is used for functions that return nothing.",
        null,
        "C++ has no basic type called fixed. (fixed is only a way to format output ‡.)",
        "Integral types hold whole numbers, such as int and char; they have no fraction."
       ],
       "key": "Student's mark: Floating."
      },
      {
       "type": "mcq",
       "q": "When a=6, c= ++a, what will be the value of c?",
       "o": [
        "6",
        "7",
        "8",
        "9"
       ],
       "a": 1,
       "why": "Prefix: a is increased first to 7 and then copied, so c = 7 (L3, Example 1: B = 3; A = ++B).",
       "ow": [
        "6 would be the answer for the postfix form c = a++.",
        null,
        "8 means adding 2; the operator ++ adds only 1.",
        "9 means adding 3; the operator ++ adds only 1."
       ],
       "key": "Student's mark: 7."
      },
      {
       "type": "mcq",
       "q": "The statement int A; b; is invalid because ........",
       "o": [
        "Variables should be separated by Comma.",
        "Capital A is not allowed.",
        "Only one variable should be given.",
        "All of these."
       ],
       "a": 0,
       "why": "The first semicolon ends the declaration, so b; stands alone and is not declared. The correct form is int A, b; (L2, Variables Declaration; like int a, b; in L3).",
       "ow": [
        null,
        "Capital letters are allowed in names; C++ only treats A and a as different names.",
        "Many variables can be declared in one statement: float mark, fullexam, percentage; in L2.",
        "Two of the reasons are false, so \"all\" is not possible."
       ],
       "key": "Student's mark: Variables should be separated by Comma."
      },
      {
       "type": "mcq",
       "q": "What would be printed by the following statements?<pre>int y[3][3] =\n  {1, 2, 3, 4, 5, 6, 7, 8, 9};\ncout &lt;&lt; y[1][2];</pre>",
       "o": [
        "5",
        "6",
        "2",
        "4"
       ],
       "a": 1,
       "why": "Without inner braces the values fill the array row by row: row 0 = 1 2 3, row 1 = 4 5 6, row 2 = 7 8 9. y[1][2] is row 1, column 2 = 6 (L7, Two Dimensional Arrays). We ran it: 6.",
       "ow": [
        "5 is y[1][1], the element in the middle of the array: column 1, not column 2.",
        null,
        "2 is y[0][1]. It comes from counting rows and columns from 1 instead of 0.",
        "4 is y[1][0], the first element of row 1."
       ],
       "key": "Student's mark: 2. The correct value is 6."
      },
      {
       "type": "mcq",
       "q": "Which of the following statements is correct?",
       "o": [
        "float num1; num2;",
        "int day, night;",
        "int blue = 5.0;",
        "string black = 'white';"
       ],
       "a": 1,
       "why": "Several variables of one type are separated by commas and the statement ends with a semicolon (L2, Variables Declaration). Choice C is a doubtful one: the compiler accepts it, but it puts a real number in an int, so B is the best answer.",
       "ow": [
        "The semicolon after num1 ends the declaration, so num2 is not declared.",
        null,
        "5.0 is a real number and int is for whole numbers. C++ converts it to 5 instead of giving an error ‡, but the type does not match the value.",
        "A string needs double quotes: \"white\". Single quotes are for one character only, so this does not compile."
       ],
       "key": "Student's mark: string black = 'white'; The lecture supports int day, night;"
      },
      {
       "type": "mcq",
       "q": "Which is an incorrect initialization?",
       "o": [
        "char plant[] = \"Tree\";",
        "char plant[] = {'T','R','E','E'};",
        "char plant[80] = \"Tree\";",
        "char plant[] = {'T','R','E','E','\\0'};"
       ],
       "a": 1,
       "why": "A text stored in a char array must end with the null character \\0 ‡. Choice B has the four letters only, so it is not a correct string and printing it reads past its end. All four lines do compile; B is the only one that does not make a proper string. Char strings are not explained in the current lectures.",
       "ow": [
        "Double quotes add \\0 automatically ‡, so the array has 5 characters and is a correct string.",
        null,
        "The array is larger than the text. That is allowed: the remaining elements become 0 (L6, Initializing Arrays).",
        "The null character is written by hand at the end, so this is a correct string ‡."
       ],
       "key": "Student's mark: choice B."
      },
      {
       "type": "mcq",
       "q": "What is the value of x after the following statement? double x = 5; x += 2.0 * 3.0; x -= 2.0;",
       "o": [
        "5.75",
        "9.0",
        "True",
        "3"
       ],
       "a": 1,
       "why": "2.0 * 3.0 = 6.0 first, then x = 5 + 6 = 11, then x = 11 - 2 = 9 (L3, Accumulation Operators). cout would print it as 9.",
       "ow": [
        "5.75 does not come from any step here: there is no division in the statements.",
        null,
        "True is a Boolean value. These statements are arithmetic, not a comparison.",
        "3 would come from ignoring the addition: 5 - 2 = 3."
       ],
       "key": "Student's mark: A and B are both marked. The correct value is 9.0."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "A. Write C++ program that reads an integer and determines and prints whether it is odd or even. (5 marks)",
       "ans": "If the remainder of dividing by 2 is 0, the number is even; otherwise it is odd.<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  int number;\n  cout &lt;&lt; \"Enter an integer: \";\n  cin &gt;&gt; number;\n  if (number % 2 == 0)\n    cout &lt;&lt; number &lt;&lt; \" is even\" &lt;&lt; endl;\n  else\n    cout &lt;&lt; number &lt;&lt; \" is odd\" &lt;&lt; endl;\n  return 0;\n}</pre><b>Run:</b> 3 prints 3 is odd."
      },
      {
       "type": "written",
       "q": "B. Write a C++ program that prompts the user for the radius of a circle, and then calls function <b>circleArea</b> to calculate the area of that circle. (Area = π r<sup>2</sup>) (5 marks)",
       "ans": "Write the function with exactly the name circleArea. C++ has no r<sup>2</sup>, so use r * r (or pow(r, 2)).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\ndouble circleArea(double);        // prototype\n\nint main() {\n  double radius;\n  cout &lt;&lt; \"Enter the radius of the circle: \";\n  cin &gt;&gt; radius;\n  cout &lt;&lt; \"Area = \" &lt;&lt; circleArea(radius) &lt;&lt; endl;\n  return 0;\n}\n\ndouble circleArea(double r) {     // definition\n  const double PI = 3.14159;\n  return PI * r * r;\n}</pre><b>Run:</b> radius 2 gives 3.14159 × 4 = 12.5664."
      },
      {
       "type": "written",
       "q": "C. Using <b>continue</b> command to print the following statement:<br>5 10 15 20 30 35 40 50 (5 marks)",
       "ans": "The numbers go from 5 to 50 in steps of 5, and two are missing: 25 and 45. continue skips the printing for them (L5, continue Statement).<pre>#include &lt;iostream&gt;\nusing namespace std;\n\nint main() {\n  for (int i = 5; i &lt;= 50; i += 5) {\n    if (i == 25 || i == 45)\n      continue;          // skip 25 and 45\n    cout &lt;&lt; i &lt;&lt; \" \";\n  }\n  return 0;\n}</pre><b>Run:</b> 5 10 15 20 30 35 40 50"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "A. (Write C++ Statements) Write one or more statements that perform the following tasks for an array called fractions: (10 marks)<br>1- Define a constant integer variable arraySize initialized to 10. (1 mark)<br>2- Declare an array a with arraySize elements of type double, and initialize the elements to 0. (2 marks)<br>3- Name the fourth element of the array and array element 4. (2 marks)<br>4- Assign the value 1.667 to array element 9 and the value 3.333 to the seventh element of the array. (1 mark)<br>5- Print array elements 6 and 9 with two digits of precision to the right of the decimal point, and show the output that is actually displayed on the screen. (2 marks)<br>6- Print all the array elements using a for statement. Define the integer variable i as a control variable for the loop. Show the output. (2 marks)",
       "ans": "<b>1.</b> <code>const int arraySize = 10;</code><br><b>2.</b> <code>double fractions[arraySize] = {0};</code> (This line of the paper says \"an array a\", but the question names the array fractions, so keep that name everywhere.)<br><b>3.</b> Fourth element: <code>fractions[3]</code>. Array element 4: <code>fractions[4]</code>.<br><b>4.</b> <code>fractions[9] = 1.667;</code> and <code>fractions[6] = 3.333;</code> (the seventh element has subscript 6).<br><b>5.</b><pre>cout &lt;&lt; fixed &lt;&lt; setprecision(2);\ncout &lt;&lt; fractions[6] &lt;&lt; \" \"\n     &lt;&lt; fractions[9] &lt;&lt; endl;</pre>Output: <b>3.33 1.67</b>. This needs <code>#include &lt;iomanip&gt;</code> (setprecision is in L8; fixed is ‡).<br><b>6.</b><pre>for (int i = 0; i &lt; arraySize; i++)\n  cout &lt;&lt; \"fractions[\" &lt;&lt; i &lt;&lt; \"] = \"\n       &lt;&lt; fractions[i] &lt;&lt; endl;</pre>Output, with the two digits set in part 5:<pre>fractions[0] = 0.00\nfractions[1] = 0.00\nfractions[2] = 0.00\nfractions[3] = 0.00\nfractions[4] = 0.00\nfractions[5] = 0.00\nfractions[6] = 3.33\nfractions[7] = 0.00\nfractions[8] = 0.00\nfractions[9] = 1.67</pre>Without part 5 the same loop prints 0, 3.333 and 1.667."
      },
      {
       "type": "written",
       "q": "B. Identify and correct the error(s) in each of the following: (5 marks; 1 for each)<br><b>a)</b><pre>int arrayB[4][3]={ {1},{2,3},{4},{5,6},{7} };\nfor(int i=0;i&lt;3;i++)\n{ for(int j=0;j&lt;4;j++)\n    cout&lt;&lt; arrayB[i][j];\n  cout&lt;&lt;endl; }</pre><b>b)</b><pre>int main ()\n{int y;\n const int x;\n x = 7;\n y = x +2\n cout&lt;&lt;y; }</pre><b>c)</b><pre>void odd_even ( int ) ;\nvoid main ( )\n{ int number,x ;\n cout &lt;&lt; \" Please enter a number: \" ;\n cin &gt;&gt; number ;\n x = odd_even ( number ) }</pre><b>d)</b><pre>if ( age &gt;= 65 );\ncout &gt;&gt; \"Age is greater than or equal to 65\" &lt;&lt; endl;\nelse\ncout &gt;&gt; \"Age is less than 65 &lt;&lt; endl\";</pre><b>e)</b><pre>if ( c =&gt; 7 )\ncout &lt;&lt; \" c is less than 7\\n \";</pre>",
       "ans": "<b>a)</b> The list has five rows but the array has only 4, a compilation error (too many initializers). The loops are also swapped: rows must use i and columns j. Correct:<pre>int arrayB[5][3]=\n { {1},{2,3},{4},{5,6},{7} };\nfor(int i=0;i&lt;5;i++)\n{ for(int j=0;j&lt;3;j++)\n    cout&lt;&lt; arrayB[i][j];\n  cout&lt;&lt;endl; }</pre>(or keep [4][3], delete the row {7} and use i&lt;4, j&lt;3)<br><b>b)</b> A constant must be initialized when it is declared and cannot be assigned later; a semicolon is missing after x +2. Correct:<pre>const int x = 7;\ny = x + 2;\ncout&lt;&lt;y;</pre>It prints 9.<br><b>c)</b> odd_even is void, so it returns nothing and cannot be assigned to x; the semicolon is also missing. Correct: <code>odd_even ( number ) ;</code> and delete x. (In standard C++ main must be int main, not void main ‡, although the lecture slides use void main.)<br><b>d)</b> Three mistakes: the semicolon after the if condition ends the if, so else has no if; cout needs &lt;&lt; not &gt;&gt;; the closing quote is in the wrong place, so &lt;&lt; endl became part of the text. Correct:<pre>if ( age &gt;= 65 )\n cout &lt;&lt; \"Age is greater than \"\n      &lt;&lt; \"or equal to 65\" &lt;&lt; endl;\nelse\n cout &lt;&lt; \"Age is less than 65\" &lt;&lt; endl;</pre><b>e)</b> The operator is written &gt;=, not =&gt;. The message also does not match the condition. Correct:<pre>if ( c &gt;= 7 )\n cout &lt;&lt; \"c is greater than \"\n      &lt;&lt; \"or equal to 7\\n\";</pre>or, to keep the message, <code>if ( c &lt; 7 )</code>."
      }
     ]
    }
   ]
  }
 ]
};
