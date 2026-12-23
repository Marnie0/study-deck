// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.cp = {
 "1": [
  {
   "q": "x = 10 before each loop. How many times does each body run?<pre>Loop A            Loop B\nWHILE x &lt; 5       REPEAT\n  PRINT x           PRINT x\nENDWHILE          UNTIL x &gt;= 5</pre>",
   "o": [
    [
     "A 1 time, B 1 time",
     "WHILE tests before the body, and 10 &lt; 5 is false, so loop A does not run even once."
    ],
    [
     "A 0 times, B 0 times",
     "REPEAT tests at the bottom, so its body has already run once before the condition is checked."
    ],
    [
     "A 0 times, B 1 time",
     "Correct. A is tested at the top and is false; B runs, then 10 &gt;= 5 is true and it stops."
    ],
    [
     "A 0 times, B without end",
     "B would continue only while its UNTIL condition is false, but 10 &gt;= 5 is true at the first check."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is printed?<pre>SET sum = 0\nSET i = 1\nWHILE i &lt;= 4\n  sum = sum + i\n  INCREMENT i\nENDWHILE\nPRINT sum</pre>",
   "o": [
    [
     "6",
     "This is 1 + 2 + 3: it stops one round early, but i = 4 still satisfies i &lt;= 4."
    ],
    [
     "10",
     "Correct. 1 + 2 + 3 + 4 = 10; then i becomes 5 and the loop stops."
    ],
    [
     "15",
     "This adds 5 too, but when i is 5 the condition i &lt;= 4 is false, so the body is not entered."
    ],
    [
     "4",
     "This is the last value of i that was added, not the total. PRINT shows sum."
    ]
   ],
   "a": 1
  },
  {
   "q": "A program reads three marks, compiles without messages, and prints their sum divided by 2 as \"average\". What kind of problem is it, and where is it found?",
   "o": [
    [
     "Logic error, found by testing",
     "Correct. The language is used properly, so only sample data compared with a hand calculation shows the wrong plan."
    ],
    [
     "Syntax error, found by the compiler",
     "The compiler gave no messages. Dividing by 2 is legal in the language; it is only the wrong formula."
    ],
    [
     "Syntax error, found while planning",
     "Syntax is not a concern while planning, and this program breaks no language rule."
    ],
    [
     "No error, because it compiled",
     "Compiling proves only that the syntax is right. The average of three marks needs division by 3."
    ]
   ],
   "a": 0
  },
  {
   "q": "Six months after a program is in use, the end user asks for a new report that was not in the original specifications. Which step handles this?",
   "o": [
    [
     "Testing the program",
     "Testing enters sample data to discover errors before production; here nothing is wrong with the program."
    ],
    [
     "Translating the code",
     "Translation turns the source program into machine language; it does not decide new features."
    ],
    [
     "Putting it into production",
     "Production already happened six months ago, when the program became ready for organizational use."
    ],
    [
     "Maintaining the program",
     "Correct. Maintenance makes required changes due to additional requirements not included in the original output specifications."
    ]
   ],
   "a": 3
  },
  {
   "q": "In <code>sub $t0, $t3, $t5</code> the rs field is <code>01011</code>. What is this binary number in decimal?",
   "o": [
    [
     "11",
     "Correct. 8 + 2 + 1 = 11, the number of register t3 ‡."
    ],
    [
     "13",
     "Decimal 13 is 01101, which is the rt field (t5) of the same instruction."
    ],
    [
     "8",
     "Decimal 8 is 01000, which is the rd field (t0), where the result goes."
    ],
    [
     "26",
     "This reads the bits from right to left as 11010; the leftmost bit has the largest weight."
    ]
   ],
   "a": 0
  },
  {
   "q": "What happens when this runs?<pre>SET n = 1\nWHILE n &lt;= 3\n  PRINT n\nENDWHILE</pre>",
   "o": [
    [
     "It prints 1 2 3",
     "That needs INCREMENT n inside the loop. Here nothing changes n."
    ],
    [
     "It prints 1 once",
     "After the first print the condition is checked again, and 1 &lt;= 3 is still true, so it repeats."
    ],
    [
     "It prints 1 without end",
     "Correct. n stays 1, so the exit condition is never met."
    ],
    [
     "It prints nothing",
     "The condition 1 &lt;= 3 is true at the start, so the loop is entered and PRINT runs."
    ]
   ],
   "a": 2
  },
  {
   "q": "For the inputs 4, 8, 9 a student computes <code>average = num1+num2+num3/3</code>. What is printed?",
   "o": [
    [
     "7",
     "This is the correct average, 21 / 3, but it needs the parentheses that the student forgot."
    ],
    [
     "15",
     "Correct. Division is done before addition, so it is 4 + 8 + (9 / 3) = 4 + 8 + 3 = 15."
    ],
    [
     "21",
     "This is the sum 4 + 8 + 9 with no division at all, but num3 is still divided by 3."
    ],
    [
     "13",
     "This is 4 + 9: num2 is still in the expression and must be added."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the Lab 1 symbol chart, which symbol is a rectangle with a <b>wavy bottom edge</b>?",
   "o": [
    [
     "Permanent database or file",
     "That symbol has curved left and right sides, like a drum lying down, and a straight bottom."
    ],
    [
     "Process",
     "Process is a plain rectangle with four straight edges, used for calculations."
    ],
    [
     "Connector",
     "The connector is a circle that joins flow lines; it has no edges at all."
    ],
    [
     "Document",
     "Correct. The chart draws Document as a rectangle whose bottom edge is a wave, like a sheet of paper."
    ]
   ],
   "a": 3
  },
  {
   "q": "A flowchart must read numbers until 0 is entered and print their sum. Where does <code>[ sum = 0 ]</code> go?",
   "o": [
    [
     "Before the loop, once",
     "Correct. Like the counters Senior, Adult and Child, it must be set once before any input is added."
    ],
    [
     "Inside the loop, before each input",
     "The sum would return to 0 in every round, so all the earlier numbers would be lost."
    ],
    [
     "After the loop, before Print",
     "The total would be erased just before printing, so the program would always print 0."
    ],
    [
     "Inside the diamond",
     "The diamond holds a question with two exits. Giving a value is processing, so it goes in a rectangle."
    ]
   ],
   "a": 0
  },
  {
   "q": "The five inputs are 3, -2, 0, 7, -1. What is printed?<pre>SET count = 0\nFOR i = 1 TO 5\n  READ x\n  IF x &gt; 0 THEN\n    INCREMENT count\n  ENDIF\nENDFOR\nPRINT count</pre>",
   "o": [
    [
     "3",
     "This counts 0 as well, but 0 &gt; 0 is false. It would be right for the condition x &gt;= 0."
    ],
    [
     "2",
     "Correct. Only 3 and 7 are greater than 0."
    ],
    [
     "5",
     "This is the number of rounds of the loop. INCREMENT is inside the IF, so it does not run every time."
    ],
    [
     "10",
     "This is 3 + 7, the sum of the positive numbers. INCREMENT adds one, not the value of x."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is printed?<pre>SET p = 1\nFOR i = 1 TO 4\n  p = p * 2\nENDFOR\nPRINT p</pre>",
   "o": [
    [
     "8",
     "This is the value after three rounds, but FOR i = 1 TO 4 runs four times."
    ],
    [
     "32",
     "This is the value after five rounds; the loop ends when i has taken 1, 2, 3 and 4."
    ],
    [
     "16",
     "Correct. p goes 1, 2, 4, 8, 16: doubled four times."
    ],
    [
     "9",
     "This is 1 + 2 + 2 + 2 + 2: it adds 2 each time instead of multiplying by 2."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which statement about CASE is right?",
   "o": [
    [
     "OTHERS must always be written",
     "The lecture says that the OTHERS sentence with its default sequence is optional."
    ],
    [
     "Two of its conditions can be true together",
     "The conditions are mutually exclusive, which means that at most one of them can match."
    ],
    [
     "It ends with the keyword ENDIF",
     "ENDIF closes an IF. The four keywords of this construct are CASE, OF, OTHERS and ENDCASE."
    ],
    [
     "It is a multiway branch",
     "Correct. CASE indicates a multiway branch based on conditions that are mutually exclusive."
    ]
   ],
   "a": 3
  }
 ],
 "2": [
  {
   "q": "What prints?<pre>int mark = 45, full = 60;\nfloat p = mark / full * 100;\ncout &lt;&lt; p;</pre>",
   "o": [
    [
     "75",
     "This is the exact percentage, but mark and full are int, so the fraction is lost before the multiplication."
    ],
    [
     "0",
     "Correct. 45 / 60 with two ints is 0, and 0 * 100 = 0. The float p receives the 0 too late."
    ],
    [
     "0.75",
     "The result is multiplied by 100, and the integer division has already removed the fraction."
    ],
    [
     "45",
     "45 is only the value of mark; the program prints the result of the whole expression."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is seen on the screen?<pre>cout &lt;&lt; \"ab\\bc\";</pre>",
   "o": [
    [
     "ac",
     "Correct. \\b moves the cursor back onto b, and then c is written over it."
    ],
    [
     "abc",
     "This ignores \\b. The cursor moved back one place before c was written."
    ],
    [
     "abbc",
     "The letter after the backslash is part of the escape sequence, so no second b is printed."
    ],
    [
     "ab and c on two lines",
     "A new line needs \\n. The sequence \\b is backspace."
    ]
   ],
   "a": 0
  },
  {
   "q": "Why does this code not compile?<pre>int main() {\n{ int k = 3; }\ncout &lt;&lt; k;\nreturn 0; }</pre>(iostream and namespace std are included.)",
   "o": [
    [
     "k is a reserved word in C++",
     "k is an ordinary valid name: one letter, and it is not in the reserved list."
    ],
    [
     "A block inside main is not allowed",
     "Blocks may be written inside a function; the inner braces are legal."
    ],
    [
     "k was declared without a value",
     "k has the value 3. Also, a missing value would not stop compilation of an int."
    ],
    [
     "k is local to the inner block",
     "Correct. It is known only between the inner { and }, so the cout line cannot see it."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which statement displays <code>He said \"Hi\"</code> with the quotation marks?",
   "o": [
    [
     "<code>cout &lt;&lt; \"He said \"Hi\"\";</code>",
     "The second double quote closes the text early, so Hi is outside it and the line does not compile."
    ],
    [
     "<code>cout &lt;&lt; 'He said \"Hi\"';</code>",
     "Single quotes are for one character only; a text needs double quotes around it."
    ],
    [
     "<code>cout &lt;&lt; \"He said \\\"Hi\\\"\";</code>",
     "Correct. Each \\\" displays a double quote without ending the text."
    ],
    [
     "<code>cout &lt;&lt; \"He said /\"Hi/\"\";</code>",
     "The escape character is the backslash \\, not the slash /. Here the text still ends too early."
    ]
   ],
   "a": 2
  },
  {
   "q": "A program uses <code>cout</code> but the line <code>#include &lt;iostream&gt;</code> was forgotten. What happens?",
   "o": [
    [
     "It runs and prints nothing",
     "The program never runs, because the compiler stops at the unknown name cout."
    ],
    [
     "The compiler reports that cout is not declared",
     "Correct. The definition of cout is in iostream, so without it the name is unknown."
    ],
    [
     "It runs because main includes it",
     "main is where execution begins; it does not bring in any library file."
    ],
    [
     "The text prints without a new line",
     "New lines depend on \\n or endl. Here the program does not even compile."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which line has a mistake?<pre>1  char ch = \"a\";\n2  bool ok = true;\n3  double d = 2.5;\n4  string s = \"cat\";</pre>",
   "o": [
    [
     "Line 1",
     "Correct. A char takes one character in single quotes: 'a'. With double quotes it is a string."
    ],
    [
     "Line 2",
     "true is one of the two values of bool, so this line is right."
    ],
    [
     "Line 3",
     "A double stores numbers with a fraction, so 2.5 fits it."
    ],
    [
     "Line 4",
     "A string takes a sequence of characters between double quotes, as written here."
    ]
   ],
   "a": 0
  },
  {
   "q": "A measurement must keep 12 significant digits. Which type is suitable?",
   "o": [
    [
     "<code>float</code>",
     "A float keeps only about 7 digits, so the last digits would be lost."
    ],
    [
     "<code>int</code>",
     "An int stores whole numbers only and cannot keep the fraction of a measurement."
    ],
    [
     "<code>bool</code>",
     "A bool can only be true or false; it cannot store a measurement."
    ],
    [
     "<code>double</code>",
     "Correct. A double keeps about 15 digits, so 12 digits are safe."
    ]
   ],
   "a": 3
  },
  {
   "q": "A student wrote <code>(hours*60) + (mins*60) + seconds</code> in the total-seconds program. What kind of mistake is it, and what prints for 2 15 30?",
   "o": [
    [
     "Syntax error, nothing prints",
     "The expression follows all the language rules, so the program compiles and runs."
    ],
    [
     "Syntax error, 8130 prints",
     "A program with a syntax error does not run at all, and 8130 needs hours*3600."
    ],
    [
     "Logic error, 1050 prints",
     "Correct. It compiles, but gives 120 + 900 + 30 = 1050 instead of 8130."
    ],
    [
     "Logic error, 8130 prints",
     "8130 is the correct result, with hours*3600. This expression multiplies hours by 60."
    ]
   ],
   "a": 2
  },
  {
   "q": "What prints?<pre>int m = 4;\ncout &lt;&lt; \"m\" &lt;&lt; m &lt;&lt; endl &lt;&lt; \"m\\n\" &lt;&lt; m;</pre>",
   "o": [
    [
     "m4, then m4, on two lines",
     "After the second m there is \\n, so the last 4 goes to a third line."
    ],
    [
     "m4, then m, then 4, on three lines",
     "Correct. endl ends the first line and \\n ends the second."
    ],
    [
     "44, then 4, then 4, on three lines",
     "An m between quotes is text, so the letter prints, not its value."
    ],
    [
     "m4m4 on one line",
     "Both endl and \\n start new lines, so the output cannot be one line."
    ]
   ],
   "a": 1
  },
  {
   "q": "In Visual Studio, which keys run the program, as given in Lab 1?",
   "o": [
    [
     "Ctrl+F5",
     "Correct. The lab says: To Run the program press Ctrl+F5."
    ],
    [
     "Ctrl+S",
     "Ctrl+S saves the open file; it does not compile or run it ‡."
    ],
    [
     "Ctrl+C",
     "Ctrl+C copies the selected text in the editor; it does not start the program ‡."
    ],
    [
     "Alt+F4",
     "Alt+F4 closes the window, so the program would not run at all ‡."
    ]
   ],
   "a": 0
  },
  {
   "q": "This program should print the sum of two numbers, but g++ reports that <code>sum</code> was not declared. Which line causes it?<pre>1  int n1, n2; sum;\n2  cin &gt;&gt; n1 &gt;&gt; n2;\n3  sum = n1 + n2;\n4  cout &lt;&lt; sum;</pre>",
   "o": [
    [
     "Line 4: sum needs double quotes",
     "With quotes the word sum would print instead of the result; it is not the reason for the error."
    ],
    [
     "Line 3: the sum must be on the right",
     "The variable that receives the result is on the left of =, so line 3 is right."
    ],
    [
     "Line 2: cin reads one variable only",
     "cin can read several variables in one statement, as in cin &gt;&gt; n1 &gt;&gt; n2;"
    ],
    [
     "Line 1: a semicolon is used instead of a comma",
     "Correct. The first ; ends the declaration, so sum never gets a type. Write int n1, n2, sum;"
    ]
   ],
   "a": 3
  },
  {
   "q": "The program declares <code>string name;</code> and the user types <code>Ali Hassan</code>. What does <code>cin &gt;&gt; name; cout &lt;&lt; name;</code> print?",
   "o": [
    [
     "Ali Hassan",
     "That needs getline(cin, name); which reads the full line including spaces ‡."
    ],
    [
     "name",
     "name is written without quotes, so its value is printed, not the word."
    ],
    [
     "Ali",
     "Correct. cin with &gt;&gt; stops reading at the first space, so only Ali is stored ‡."
    ],
    [
     "Hassan",
     "cin reads from the beginning of what was typed, so the first word is taken, not the last."
    ]
   ],
   "a": 2
  }
 ],
 "3": [
  {
   "q": "What is the output?<pre>int n = 4827;\ncout &lt;&lt; (n / 10) % 10;</pre>",
   "o": [
    [
     "7",
     "7 is n % 10, the last digit. Here the last digit is removed first by n / 10."
    ],
    [
     "8",
     "8 is the hundreds digit; you would need (n / 100) % 10 to reach it."
    ],
    [
     "482",
     "482 is the value of n / 10 alone. The % 10 then takes its last digit."
    ],
    [
     "2",
     "Correct. 4827/10 = 482, and 482%10 = 2, the tens digit."
    ]
   ],
   "a": 3
  },
  {
   "q": "int s = 17, n = 4; float avg; Which statement stores <b>4.25</b> in avg?",
   "o": [
    [
     "<code>avg = s / n;</code>",
     "Both operands are int, so 17/4 = 4 and avg becomes 4. The type of avg does not change the division."
    ],
    [
     "<code>avg = s / 4.0;</code>",
     "Correct. One operand is a decimal number, so the division keeps the fraction: 17/4.0 = 4.25."
    ],
    [
     "<code>avg = (s / n) * 1.0;</code>",
     "The parentheses do the integer division first and give 4; then 4 * 1.0 is still 4."
    ],
    [
     "<code>avg = s % n;</code>",
     "This stores the remainder of 17 divided by 4, which is 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "What are a and b after this code?<pre>int a = 5, b;\nb = a++ * 2 + 1;</pre>",
   "o": [
    [
     "a = 6, b = 11",
     "Correct. The old value 5 is used: 5*2 + 1 = 11, and then a becomes 6."
    ],
    [
     "a = 6, b = 13",
     "This is the result of the prefix ++a: 6*2 + 1 = 13. The postfix uses 5."
    ],
    [
     "a = 5, b = 11",
     "b is right, but a++ always changes a itself, so a is 6 after the statement."
    ],
    [
     "a = 6, b = 15",
     "This adds 2 + 1 before multiplying: 5*3 = 15. Multiplication comes before addition."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the value of x?<pre>int x = 4;\nx *= 3 + 2;</pre>",
   "o": [
    [
     "14",
     "This is 4*3 + 2. The right side of *= is calculated completely before the multiplication."
    ],
    [
     "9",
     "This adds everything: 4 + 3 + 2. The operator is *=, so x is multiplied by 5."
    ],
    [
     "20",
     "Correct. The right side is 3 + 2 = 5, so x = 4 * 5 = 20 ‡"
    ],
    [
     "5",
     "5 is only the right side. *= multiplies the old value of x by it instead of replacing x."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the output?<pre>int n = 5;\nif ( n = 0 )\n  cout &lt;&lt; \"zero \";\nelse\n  cout &lt;&lt; \"other \";\ncout &lt;&lt; n;</pre>",
   "o": [
    [
     "zero 0",
     "n does become 0, but the value of the assignment is 0, and 0 as a condition means false."
    ],
    [
     "other 5",
     "This would be the output with ==. The single = changes n to 0, so 5 is lost."
    ],
    [
     "zero 5",
     "The condition is false, so \"zero\" is not printed, and n no longer holds 5."
    ],
    [
     "other 0",
     "Correct. n = 0 stores 0, and 0 counts as false, so else runs; then n is printed as 0 ‡"
    ]
   ],
   "a": 3
  },
  {
   "q": "With p = 6 and q = 2, what is the output?<pre>cout &lt;&lt; ((p &gt; 4 &amp;&amp; q != 2)\n         || !(p == 6));</pre>",
   "o": [
    [
     "1",
     "p &gt; 4 is true, but q != 2 is false, so the AND is false. !(p == 6) is false too, so nothing makes the OR true."
    ],
    [
     "0",
     "Correct. true &amp;&amp; false is false, !(true) is false, and false || false is false, printed as 0."
    ],
    [
     "6",
     "Logical operators return true or false, printed as 1 or 0. They never return the value of p."
    ],
    [
     "2",
     "Two is the value of q, not a logical result. The whole expression can only be 1 or 0."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which condition is true only when x is from 10 to 20, with <b>both ends included</b>?",
   "o": [
    [
     "<code>x &gt;= 10 &amp;&amp; x &lt;= 20</code>",
     "Correct. Both comparisons must be true, and &gt;= and &lt;= accept 10 and 20 themselves."
    ],
    [
     "<code>x &gt;= 10 || x &lt;= 20</code>",
     "With OR one true part is enough, so every number passes. For example 50 is accepted because 50 &gt;= 10."
    ],
    [
     "<code>10 &lt;= x &lt;= 20</code>",
     "C++ first gets 0 or 1 from 10 &lt;= x and then compares that with 20, so it is always true ‡"
    ],
    [
     "<code>x &gt; 10 &amp;&amp; x &lt; 20</code>",
     "The two ends are excluded: for x = 10 the part x &gt; 10 is false, and the same happens at 20."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the value of <code>20 - (3 + 2 * (9 % 4)) * 2</code>?",
   "o": [
    [
     "30",
     "This does the subtraction before the last multiplication: (20 - 5) * 2. Multiplication comes first."
    ],
    [
     "6",
     "This uses 9/4 = 2 in place of 9%4 = 1, which gives 20 - 7*2 = 6."
    ],
    [
     "10",
     "Correct. 9%4 = 1, 3 + 2*1 = 5, 5*2 = 10, and 20 - 10 = 10."
    ],
    [
     "15",
     "This stops after the parentheses, 20 - 5, and forgets to multiply the parentheses by 2."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the output?<pre>int t = 15;\ncout &lt;&lt; (t % 2 == 0 ? t / 2\n                    : t * 3 + 1);</pre>",
   "o": [
    [
     "7",
     "7 is t / 2, the result for an even number. 15%2 is 1, so the condition is false."
    ],
    [
     "60",
     "This is 15 * (3 + 1). There are no parentheses, so the multiplication is done before the + 1."
    ],
    [
     "1",
     "1 is the remainder 15%2. It is used in the condition and is not the returned result."
    ],
    [
     "46",
     "Correct. 15%2 = 1, so the condition is false, and the second result is 15*3 + 1 = 46."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which statement prints the <b>result</b> of comparing a with b?",
   "o": [
    [
     "<code>cout &lt;&lt; a &gt; b;</code>",
     "&lt;&lt; is done before &gt;, so this tries to compare cout with b and does not compile ‡"
    ],
    [
     "<code>cout &lt;&lt; (a &gt; b);</code>",
     "Correct. The parentheses make the comparison happen first, and cout prints 1 or 0."
    ],
    [
     "<code>cout &lt;&lt; \"a &gt; b\";</code>",
     "Everything between quotes is text, so this prints the characters a &gt; b and compares nothing."
    ],
    [
     "<code>cout &lt;&lt; (a = b);</code>",
     "A single = copies b into a and prints the new value of a. It is not a comparison."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the output?<pre>int a = 1, b = 2, c = 3;\na = b = c;\nb = b + 1;\ncout &lt;&lt; a &lt;&lt; b &lt;&lt; c;</pre>",
   "o": [
    [
     "343",
     "Correct. b takes 3, then a takes 3; after that only b increases to 4. The values are printed with no spaces."
    ],
    [
     "243",
     "This does a = b first, with the old value 2. Assignments are done from right to left, so b becomes 3 before a."
    ],
    [
     "333",
     "This forgets the statement b = b + 1, which changes b after the chain of assignments."
    ],
    [
     "444",
     "Increasing b does not change a and c. Each variable holds its own copy of the value."
    ]
   ],
   "a": 0
  },
  {
   "q": "What happens here?<pre>double d = 7.5;\ncout &lt;&lt; d % 2;</pre>",
   "o": [
    [
     "It prints 1.5",
     "1.5 is the mathematical remainder, but the operator % does not accept a double. fmod(d, 2) would give it ‡"
    ],
    [
     "It prints 1",
     "C++ does not change 7.5 into 7 by itself for %. The program is refused before it runs."
    ],
    [
     "It does not compile",
     "Correct. The modulus operator works with integers only, and d is a double ‡"
    ],
    [
     "It prints 3.75",
     "3.75 is d / 2, the division. The operator written here is %, not /."
    ]
   ],
   "a": 2
  }
 ],
 "4": [
  {
   "q": "What does this code print?<pre>int a = 5, b = 2;\nif (a &gt; 3)\n  if (b &gt; 3)\n    cout &lt;&lt; \"X\";\n  else\n    cout &lt;&lt; \"Y\";\ncout &lt;&lt; \"Z\";</pre>",
   "o": [
    [
     "Z",
     "This would be right if the else belonged to the outer if. It belongs to the nearest if, which is b &gt; 3."
    ],
    [
     "XZ",
     "X needs b &gt; 3, and b is 2, so the inner condition is false."
    ],
    [
     "YZ",
     "Correct. a &gt; 3 is true, b &gt; 3 is false, so the else of the inner if prints Y; then Z is always printed."
    ],
    [
     "Y",
     "The last cout is not part of any if, so Z is printed as well."
    ]
   ],
   "a": 2
  },
  {
   "q": "A student wrote the grade chain in the wrong order. What is printed?<pre>int d = 95;\nif (d &gt;= 70)\n  cout &lt;&lt; \"C\";\nelse if (d &gt;= 80)\n  cout &lt;&lt; \"B\";\nelse if (d &gt;= 90)\n  cout &lt;&lt; \"A\";</pre>",
   "o": [
    [
     "C",
     "Correct. 95 &gt;= 70 is already true, so C is printed and the other conditions are never tested."
    ],
    [
     "A",
     "A would need 90 to be tested first. Here that test is last and is never reached."
    ],
    [
     "CBA",
     "That needs three separate if statements. else if stops after the first true condition."
    ],
    [
     "Nothing",
     "95 satisfies the first condition, so something is printed."
    ]
   ],
   "a": 0
  },
  {
   "q": "Here the three tests are separate if statements (no else). What is printed?<pre>int d = 85;\nif (d &gt;= 90) cout &lt;&lt; \"A\";\nif (d &gt;= 80) cout &lt;&lt; \"B\";\nif (d &gt;= 70) cout &lt;&lt; \"C\";</pre>",
   "o": [
    [
     "B",
     "This is what an else-if chain prints. Separate if statements are all tested."
    ],
    [
     "ABC",
     "85 &gt;= 90 is false, so A is not printed."
    ],
    [
     "C",
     "85 &gt;= 80 is true as well, so B is printed before C."
    ],
    [
     "BC",
     "Correct. The first test is false, and the second and third are both true, so both letters are printed."
    ]
   ],
   "a": 3
  },
  {
   "q": "The slide's days-in-a-month program tests only <code>year % 400 == 0</code> for February. For which year does it print the wrong number of days?",
   "o": [
    [
     "2000",
     "2000 % 400 is 0, so it prints 29 days, and 2000 really is a leap year."
    ],
    [
     "2024",
     "Correct. 2024 is a leap year (divisible by 4 and not by 100), but 2024 % 400 is 24, so it prints 28."
    ],
    [
     "2023",
     "2023 is not divisible by 4, so 28 is right, and the program prints 28."
    ],
    [
     "1900",
     "1900 is divisible by 100 and not by 400, so it is not a leap year and 28 is right."
    ]
   ],
   "a": 1
  },
  {
   "q": "Look at the end of the if line. What is printed?<pre>int x = 1;\nif (x &gt; 5);\n  cout &lt;&lt; \"Hi \";\ncout &lt;&lt; \"Bye\";</pre>",
   "o": [
    [
     "Bye",
     "This would be right without the semicolon. The semicolon ends the if, so Hi does not depend on it."
    ],
    [
     "Nothing, it does not compile",
     "An empty statement is allowed in C++, so the code compiles (some compilers only warn)."
    ],
    [
     "Hi Bye",
     "Correct. The semicolon is the whole body of the if, so both cout statements always run."
    ],
    [
     "Hi",
     "The last cout is also outside the if, so Bye is printed too."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does this code print?<pre>int x = 14;\nswitch (x % 4) {\n  case 0: cout &lt;&lt; \"zero\"; break;\n  case 1: cout &lt;&lt; \"one\"; break;\n  case 2: cout &lt;&lt; \"two\"; break;\n  default: cout &lt;&lt; \"other\";\n}</pre>",
   "o": [
    [
     "two",
     "Correct. 14 = 4 × 3 + 2, so x % 4 is 2 and case 2 runs."
    ],
    [
     "other",
     "default runs only when no case matches. The value compared is x % 4 = 2, not 14."
    ],
    [
     "zero",
     "That needs a multiple of 4, such as 12 or 16."
    ],
    [
     "twoother",
     "There is a break after two, so control does not run into default."
    ]
   ],
   "a": 0
  },
  {
   "q": "The slide's switch grade program uses <code>temp = degree / 10;</code> and does not check the range first. What does it print for 104?",
   "o": [
    [
     "The wrong degree message",
     "It should print this, but 104 / 10 is 10, and there is a case 10, so default is not reached."
    ],
    [
     "You Fail",
     "You Fail is for temp from 0 to 6. Here temp is 10."
    ],
    [
     "Very Good....Your grade is B",
     "B is case 8, for degrees from 80 to 89, and here temp is 10."
    ],
    [
     "Excellent....Your grade is A",
     "Correct. Integer division gives 10, and case 10 falls into case 9, which prints grade A. It is a mistake in the program."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why does this code not compile?<pre>if (x &gt;= 10)\n  cout &lt;&lt; \"big\"\nelse\n  cout &lt;&lt; \"small\";</pre>",
   "o": [
    [
     "else needs its own condition",
     "else never takes a condition. A new condition is written as else if."
    ],
    [
     "The semicolon after \"big\" is missing",
     "Correct. The statement before else must still end with a semicolon: cout &lt;&lt; \"big\";"
    ],
    [
     "The two cout statements need braces",
     "Each part has one statement only, so braces are optional."
    ],
    [
     "The operator should be written =&gt;",
     "&gt;= is the right spelling. =&gt; is the one that does not exist."
    ]
   ],
   "a": 1
  },
  {
   "q": "What does this code print?<pre>char c = 'b';\nswitch (c) {\n  case 'B': cout &lt;&lt; \"1\"; break;\n  case 'b': cout &lt;&lt; \"2\";\n  case 'c': cout &lt;&lt; \"3\"; break;\n  default: cout &lt;&lt; \"4\";\n}</pre>",
   "o": [
    [
     "1",
     "'B' and 'b' are different characters, so the first case does not match."
    ],
    [
     "2",
     "case 'b' has no break, so control also runs into case 'c'."
    ],
    [
     "23",
     "Correct. case 'b' matches and prints 2, falls into case 'c' and prints 3, then break."
    ],
    [
     "234",
     "The break after 3 ends the switch before default."
    ]
   ],
   "a": 2
  },
  {
   "q": "Trace the value of m. What is printed?<pre>int a = 4, b = 9, c = 7;\nint m = a;\nif (b &gt; m) m = b;\nif (c &gt; m) m = c;\ncout &lt;&lt; m;</pre>",
   "o": [
    [
     "4",
     "m starts as 4, but 9 &gt; 4 is true, so m changes to 9."
    ],
    [
     "9",
     "Correct. m = 4, then 9 &gt; 4 makes m = 9, then 7 &gt; 9 is false, so m stays 9: the maximum."
    ],
    [
     "7",
     "The last test compares 7 with m, which is already 9, and not with a."
    ],
    [
     "20",
     "Nothing is added here. m = b replaces the old value."
    ]
   ],
   "a": 1
  },
  {
   "q": "What does this code print?<pre>int t = 30;\nif (t &gt; 30)\n  cout &lt;&lt; \"Hot\";\nelse if (t &gt;= 20)\n  cout &lt;&lt; \"Warm\";\nelse\n  cout &lt;&lt; \"Cold\";</pre>",
   "o": [
    [
     "Warm",
     "Correct. 30 &gt; 30 is false, and 30 &gt;= 20 is true, so Warm is printed."
    ],
    [
     "Hot",
     "Hot needs more than 30. The operator is &gt; and not &gt;=, so 30 itself is not included."
    ],
    [
     "Cold",
     "Cold is for values below 20, when both conditions are false."
    ],
    [
     "HotWarm",
     "Only one part of an if / else if / else chain can run."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which switch part does the same as <code>if (n == 1 || n == 2) cout &lt;&lt; \"low\";</code>?",
   "o": [
    [
     "<code>case 1 || 2: cout &lt;&lt; \"low\"; break;</code>",
     "1 || 2 is computed first and gives 1 (true), so this matches only n = 1."
    ],
    [
     "<code>case 1: break; case 2: cout &lt;&lt; \"low\"; break;</code>",
     "For n = 1 the break comes before the cout, so nothing is printed."
    ],
    [
     "<code>case n == 1: case n == 2: cout &lt;&lt; \"low\"; break;</code>",
     "A case label must be a constant value, not a comparison that uses a variable."
    ],
    [
     "<code>case 1: case 2: cout &lt;&lt; \"low\"; break;</code>",
     "Correct. There is no break after case 1, so control falls into case 2 and both values print low."
    ]
   ],
   "a": 3
  }
 ],
 "5": [
  {
   "q": "What is the output?<pre>for (int i = 1; i &lt;= 3; i++)\n  for (int j = 1; j &lt;= 3; j++) {\n    if (j == 2)\n      break;\n    cout &lt;&lt; i &lt;&lt; j &lt;&lt; \" \";\n  }</pre>",
   "o": [
    [
     "11",
     "This treats break as leaving both loops. It leaves only the inner loop, and i goes on to 2 and 3."
    ],
    [
     "11 13 21 23 31 33",
     "This is the output with continue, which skips only j = 2 and goes on to j = 3."
    ],
    [
     "11 12 21 22 31 32",
     "The test is before the cout, so the pairs with j = 2 are never printed."
    ],
    [
     "11 21 31",
     "Correct. For each i, only j = 1 is printed, then break ends the inner loop and the outer loop continues."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is printed?<pre>int s = 0;\nfor (int i = 1; i &lt;= 10; i++) {\n  if (i % 3 == 0)\n    continue;\n  if (i &gt; 7)\n    break;\n  s += i;\n}\ncout &lt;&lt; s;</pre>",
   "o": [
    [
     "28",
     "28 is 1 + 2 + … + 7. The multiples 3 and 6 are skipped by continue, so they must not be added."
    ],
    [
     "19",
     "Correct. 1 + 2 + 4 + 5 + 7 = 19; 3 and 6 are skipped, and at i = 8 break ends the loop."
    ],
    [
     "27",
     "27 includes 8, but the break test comes before s += i, so 8 is not added."
    ],
    [
     "37",
     "37 ignores break and adds 8 and 10 as well. The loop ends at i = 8."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is printed?<pre>int n = 4307, r = 0;\nwhile (n &gt; 0) {\n  r = r * 10 + n % 10;\n  n = n / 10;\n}\ncout &lt;&lt; r;</pre>",
   "o": [
    [
     "7034",
     "Correct. r becomes 7, 70, 703, 7034: each pass moves r one place left and adds the last digit of n."
    ],
    [
     "4307",
     "The digits are taken from the right, so the first digit taken, 7, ends up first. The number is reversed."
    ],
    [
     "14",
     "14 is the sum of the digits. That needs r = r + n % 10, without multiplying r by 10."
    ],
    [
     "703",
     "This stops before the digit 4. When n is 4 the condition n &gt; 0 is still true, so 4 is added too."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the result of this code inside main, if i is declared nowhere else?<pre>for (int i = 0; i &lt; 3; i++)\n  cout &lt;&lt; i;\ncout &lt;&lt; i;</pre>",
   "o": [
    [
     "It prints 0123",
     "This would be the output if i were declared before the loop. Here i ends with the loop."
    ],
    [
     "It prints 0122",
     "i would be 3, not 2, after such a loop; and here the name i does not exist after it."
    ],
    [
     "It does not compile",
     "Correct. i is declared in the for header, so its scope is the loop only; the last line uses an undeclared name."
    ],
    [
     "It is an infinite loop",
     "The condition i &lt; 3 becomes false after three passes; there is nothing infinite here."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which do…while is written correctly?",
   "o": [
    [
     "<code>do { i++; } while (i &lt; 5)</code>",
     "The semicolon after the condition is missing, and it is required in do…while."
    ],
    [
     "<code>do { i++; } while (i &lt; 5);</code>",
     "Correct. Body in braces, then while with the condition in parentheses, then the required semicolon."
    ],
    [
     "<code>do while (i &lt; 5) { i++; }</code>",
     "The body must stand between do and while. This puts the condition before the body."
    ],
    [
     "<code>Do { i++; } While (i &lt; 5);</code>",
     "C++ is case sensitive: Do and While with capital letters are not keywords."
    ]
   ],
   "a": 1
  },
  {
   "q": "The loop <code>int x = 1; while (x = 5) { cout &lt;&lt; x; x--; }</code> prints 5 five times and then ends.",
   "o": [
    [
     "True",
     "To end, the condition must become false. x = 5 assigns 5 again at every check, and 5 counts as true."
    ],
    [
     "False",
     "Correct. = assigns, so before every pass x is 5 again and the condition is true: the loop is infinite. A comparison needs ==."
    ]
   ],
   "a": 1
  },
  {
   "q": "How many times does the body of this loop run?<pre>int k = 0;\nfor (int i = 20; i &gt; 2; i -= 4)\n  k++;\ncout &lt;&lt; k;</pre>",
   "o": [
    [
     "4",
     "This leaves out the last pass. 4 &gt; 2 is true, so the body runs for i = 4 too."
    ],
    [
     "6",
     "This counts i = 0 as well, but 0 &gt; 2 is false and the body is not executed for it."
    ],
    [
     "18",
     "18 is 20 - 2, the count for i--. Here i goes down by 4 each time."
    ],
    [
     "5",
     "Correct. i takes 20, 16, 12, 8 and 4; the next value, 0, makes the condition false."
    ]
   ],
   "a": 3
  },
  {
   "q": "Pseudocode: i starts at 0, then REPEAT, Output i, Compute i++. Which last line makes it print 0 1 2 3 4?",
   "o": [
    [
     "UNTIL i &gt;= 5",
     "Correct. UNTIL gives the stopping condition; after printing 4, i becomes 5 and the loop stops."
    ],
    [
     "UNTIL i &lt; 5",
     "After printing 0, i is 1 and 1 &lt; 5 is true, so UNTIL stops at once. Only 0 is printed."
    ],
    [
     "UNTIL i &gt;= 4",
     "After printing 3, i becomes 4 and the loop stops, so the 4 is missing from the output."
    ],
    [
     "UNTIL i &lt;= 4",
     "After the first pass i is 1, and 1 &lt;= 4 is already true, so the loop stops after printing 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "How many stars does this code print in all?<pre>for (int row = 1; row &lt;= 6; row++)\n  for (int star = 1; star &lt;= row; star++)\n    cout &lt;&lt; \"*\";</pre>",
   "o": [
    [
     "36",
     "36 is a full 6 by 6 square, which needs star &lt;= 6 in the inner loop."
    ],
    [
     "15",
     "15 is the triangle with 5 rows. The condition row &lt;= 6 gives six rows."
    ],
    [
     "21",
     "Correct. 1 + 2 + 3 + 4 + 5 + 6 = 6 × 7 / 2 = 21."
    ],
    [
     "6",
     "6 is the number of rows, or the stars in the last row only."
    ]
   ],
   "a": 2
  },
  {
   "q": "The user enters 10, 20, 999. What is printed?<pre>int n, sum = 0;\ncin &gt;&gt; n;\nwhile (n != 999) {\n  cin &gt;&gt; n;\n  sum += n;\n}\ncout &lt;&lt; sum;</pre>",
   "o": [
    [
     "30",
     "30 is the sum the programmer wanted. It needs sum += n before the second cin."
    ],
    [
     "1019",
     "Correct. The first value, 10, is lost and 999 is added before it is tested: 20 + 999 = 1019."
    ],
    [
     "1029",
     "1029 adds all three values, but 10 is overwritten by the cin in the body before anything is added."
    ],
    [
     "20",
     "20 leaves out 999. The sum is updated right after reading it, before the condition is checked again."
    ]
   ],
   "a": 1
  },
  {
   "q": "A game accepts ages above 12; valid ages are 1 to 80 inclusive, and an invalid age is asked again without being counted. The user types 12, 13, 80, 0, 81, 5. What are the accepted and rejected counts?",
   "o": [
    [
     "Accepted 3, rejected 1",
     "This accepts 12, but the rule is above 12, so 12 itself is rejected."
    ],
    [
     "Accepted 2, rejected 4",
     "This counts 0 and 81 as rejected players. They are invalid entries and are asked again."
    ],
    [
     "Accepted 3, rejected 3",
     "This counts 81 as accepted and 0 as rejected, so the validation is ignored."
    ],
    [
     "Accepted 2, rejected 2",
     "Correct. 13 and 80 are accepted; 12 and 5 are rejected; 0 and 81 are not valid ages."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is printed?<pre>int i;\nfor (i = 1; i &lt;= 10; i += 4);\ncout &lt;&lt; i;</pre>",
   "o": [
    [
     "9",
     "9 is the last value for which the condition is true. After it, i += 4 is executed once more."
    ],
    [
     "10",
     "i takes only the values 1, 5, 9, 13. It jumps over 10."
    ],
    [
     "13",
     "Correct. i goes 1, 5, 9, 13; 13 &lt;= 10 is false, so the loop ends and 13 is printed once."
    ],
    [
     "1 5 9",
     "The semicolon after the header makes the body empty, so the cout runs once, after the loop."
    ]
   ],
   "a": 2
  }
 ],
 "6": [
  {
   "q": "What is the output?<pre>int a[6] = {4, 8, 2, 9, 6, 3};\nint s = 0;\nfor (int i = 0; i &lt; 6; i += 2)\n  s += a[i];\ncout &lt;&lt; s;</pre>",
   "o": [
    [
     "32",
     "This is the sum of all six elements. The step is i += 2, so only every second element is added."
    ],
    [
     "12",
     "Correct. i takes 0, 2, 4, so the sum is a[0] + a[2] + a[4] = 4 + 2 + 6 = 12."
    ],
    [
     "20",
     "This is a[1] + a[3] + a[5] = 8 + 9 + 3, the odd places. The loop starts from 0."
    ],
    [
     "6",
     "This adds the subscripts 0 + 2 + 4. The statement adds the elements a[i], not i."
    ]
   ],
   "a": 1
  },
  {
   "q": "An int array <code>a</code> starts at address 1000 and an int takes 4 bytes. What is <code>&amp;a[6]</code>?",
   "o": [
    [
     "1006",
     "The index was added directly. Each element takes 4 bytes, so 6 elements move the address by 24."
    ],
    [
     "1020",
     "This is 5 × 4 after the start, the address of a[5], the sixth element."
    ],
    [
     "1024",
     "Correct. Six elements come before a[6], and 6 × 4 = 24 bytes, so the address is 1000 + 24."
    ],
    [
     "1028",
     "This is 7 × 4 after the start. The first element is at 1000 itself, so a[6] is only 6 steps away."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is printed?<pre>int x[5] = {7, 2};\ncout &lt;&lt; x[0] + x[1] + x[4];</pre>",
   "o": [
    [
     "9",
     "Correct. The elements without an initializer are 0, so 7 + 2 + 0 = 9."
    ],
    [
     "11",
     "This assumes the last value 2 is repeated in the rest of the array. The rest become 0."
    ],
    [
     "An unpredictable garbage value",
     "Garbage appears when there is no initializer list at all. With a list, the missing elements are set to 0."
    ],
    [
     "Nothing: it is a compilation error",
     "Fewer initializers than elements is allowed; only more initializers than elements is an error."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the output?<pre>int p[6] = {2, 5, 4, 0, 1, 3};\nint k = 0;\nfor (int i = 0; i &lt; 3; i++)\n  k = p[k];\ncout &lt;&lt; k;</pre>",
   "o": [
    [
     "2",
     "This is k after one step only (k = p[0] = 2). The loop runs three times."
    ],
    [
     "4",
     "This is k after two steps (p[2] = 4). One more step is still needed."
    ],
    [
     "5",
     "This is one step too many: after the third step k is 1, and p[1] = 5 would be a fourth step."
    ],
    [
     "1",
     "Correct. k goes 0, then p[0] = 2, then p[2] = 4, then p[4] = 1."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is printed?<pre>int a[7] = {12, 7, 18, 18, 25, 3, 19};\nint c = 0;\nfor (int i = 0; i &lt; 7; i++)\n  if (a[i] &gt; 18)\n    c++;\ncout &lt;&lt; c;</pre>",
   "o": [
    [
     "4",
     "This also counts the two values equal to 18, as if the condition were >=."
    ],
    [
     "2",
     "Correct. Only 25 and 19 are strictly greater than 18, so the counter is increased twice."
    ],
    [
     "44",
     "This is the sum 25 + 19. c++ adds 1 for each match, not the value of the element."
    ],
    [
     "5",
     "This counts the elements that do not satisfy the condition: 12, 7, 18, 18 and 3."
    ]
   ],
   "a": 1
  },
  {
   "q": "What does this wrong \"maximum\" code print?<pre>int t[4] = {-8, -3, -12, -5};\nint max = 0;\nfor (int i = 0; i &lt; 4; i++)\n  if (t[i] &gt; max)\n    max = t[i];\ncout &lt;&lt; max;</pre>",
   "o": [
    [
     "-3",
     "This is the real maximum, but the code does not find it because max started from 0, not from t[0]."
    ],
    [
     "-12",
     "This is the minimum of the array. The condition looks for greater values, so it can never choose it."
    ],
    [
     "0",
     "Correct. No element is greater than 0, so max is never changed. It must start from t[0]."
    ],
    [
     "-8",
     "This would be the first element, but max was not initialized with t[0], and -8 is not greater than 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is wrong with this code?<pre>int a[5];\nfor (int i = 0; i &lt;= 5; i++)\n  cin &gt;&gt; a[i];</pre>",
   "o": [
    [
     "The loop also stores a sixth value in a[5], outside the array",
     "Correct. i goes 0 to 5, six times, but the valid subscripts are 0 to 4. The condition must be i &lt; 5."
    ],
    [
     "The loop must start from i = 1",
     "Starting from 1 would skip a[0], the first element. The start is right; the end is wrong."
    ],
    [
     "An array cannot be filled with cin",
     "Each element is an ordinary int variable, so cin &gt;&gt; a[i] is the normal way to read it."
    ],
    [
     "The array has no initial values, so it does not compile",
     "An initializer list is optional. The array can be declared first and filled later."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which declaration breaks the rule for the array size?",
   "o": [
    [
     "<code>int a[7 + 3];</code>",
     "The size is a constant expression equal to 10, an integer greater than zero, so it is allowed."
    ],
    [
     "<code>const int N = 5; float a[N];</code>",
     "N is a constant integer variable, the way the lecture recommends to give a size."
    ],
    [
     "<code>string names[4];</code>",
     "The type can be any valid C++ data type, and string is one, so this is an array of 4 texts."
    ],
    [
     "<code>double d[2.5];</code>",
     "Correct. The size must be an integer constant greater than zero; 2.5 is not an integer, so it does not compile."
    ]
   ],
   "a": 3
  },
  {
   "q": "A student wants to reverse the array in place. What does the code print?<pre>int a[4] = {1, 2, 3, 4};\nfor (int i = 0; i &lt; 4; i++)\n  a[i] = a[3 - i];\nfor (int i = 0; i &lt; 4; i++)\n  cout &lt;&lt; a[i] &lt;&lt; \" \";</pre>",
   "o": [
    [
     "4 3 2 1",
     "This would need a second array, as in the lecture. Here the old a[0] and a[1] are lost before they are copied."
    ],
    [
     "4 3 3 4",
     "Correct. a[0] = 4, a[1] = 3, then a[2] takes the new a[1] = 3 and a[3] takes the new a[0] = 4."
    ],
    [
     "1 2 3 4",
     "The array does change: the first step already replaces a[0] by a[3] = 4."
    ],
    [
     "1 2 2 1",
     "This would happen if the loop started from the end. It starts at i = 0, so the first half is replaced first."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which code copies the 3 elements of <code>a</code> into <code>b</code>? (<code>int a[3] = {1, 2, 3}, b[3];</code>)",
   "o": [
    [
     "<code>b = a;</code>",
     "An array name is an address and cannot be assigned as a whole, so this line is a compilation error ‡."
    ],
    [
     "<code>b[3] = a[3];</code>",
     "This is one assignment, not three, and index 3 is outside both arrays (valid: 0 to 2)."
    ],
    [
     "<code>for (int i = 0; i &lt; 3; i++) b[i] = a[i];</code>",
     "Correct. The loop visits the subscripts 0, 1, 2 and copies one element each time."
    ],
    [
     "<code>for (int i = 0; i &lt; 3; i++) a[i] = b[i];</code>",
     "The direction is reversed: this copies the unknown values of b over the data in a."
    ]
   ],
   "a": 2
  },
  {
   "q": "How many elements does <code>char w[] = \"Book\";</code> have?",
   "o": [
    [
     "4",
     "These are the visible letters only. Double quotes also store the null character after them ‡."
    ],
    [
     "5",
     "Correct. Four letters plus the null character \\0 that double quotes add automatically ‡."
    ],
    [
     "1",
     "One element of type char holds one letter, so a word of four letters cannot fit in one element."
    ],
    [
     "16",
     "This is 4 × 4, using the size of an int. A char takes 1 byte, and the question asks for elements."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the output?<pre>int a[4] = {10, 20, 30, 40};\nint i = 1;\ncout &lt;&lt; a[i++] &lt;&lt; \" \";\ncout &lt;&lt; a[i];</pre>",
   "o": [
    [
     "30 30",
     "This increases i before using it, as in a[++i]. With i++ the old value 1 is used first."
    ],
    [
     "20 20",
     "After the first line i has become 2, so the second line prints a[2], not a[1] again."
    ],
    [
     "10 20",
     "This counts the places from 1. Index 1 is the second element, 20."
    ],
    [
     "20 30",
     "Correct. a[i++] uses i = 1 and prints 20, then i becomes 2 and a[2] is 30."
    ]
   ],
   "a": 3
  }
 ],
 "7": [
  {
   "q": "Given:<pre>int a[3][3] = { {1,4,2}, {3,6,5},\n                {9,8,7} };\nint s = 0;\nfor (int i = 0; i &lt; 3; i++)\n  for (int j = 0; j &lt; 3; j++)\n    if (i + j == 2)\n      s += a[i][j];\ncout &lt;&lt; s;</pre>What is printed?",
   "o": [
    [
     "14",
     "14 is 1 + 6 + 7, the diagonal where i == j. The condition here is i + j == 2."
    ],
    [
     "17",
     "Correct. The elements with i + j == 2 are a[0][2] = 2, a[1][1] = 6 and a[2][0] = 9, and their sum is 17."
    ],
    [
     "18",
     "18 is 4 + 6 + 8, the middle column. The condition is not j == 1."
    ],
    [
     "45",
     "45 is the sum of all nine elements. The if statement selects only three of them."
    ]
   ],
   "a": 1
  },
  {
   "q": "Given:<pre>int a[3][4];\nfor (int i = 0; i &lt; 3; i++)\n  for (int j = 0; j &lt; 4; j++)\n    a[i][j] = i * j;\nfor (int j = 0; j &lt; 4; j++)\n  cout &lt;&lt; a[2][j];</pre>What is printed?",
   "o": [
    [
     "2345",
     "These are the sums 2 + j. The code stores the product i * j in each element."
    ],
    [
     "0123",
     "This is row 1, where i * j = j. The last loop prints a[2][j], which is row 2."
    ],
    [
     "0246",
     "Correct. The row is fixed at 2, so the elements are 2*0, 2*1, 2*2 and 2*3, printed with no spaces."
    ],
    [
     "024",
     "This is column 2, a[i][2], which has 3 elements. The code moves along row 2, which has 4 elements."
    ]
   ],
   "a": 2
  },
  {
   "q": "Given:<pre>int a[3][3] = {1, 2, 3, 4};\ncout &lt;&lt; a[1][0] &lt;&lt; a[1][1];</pre>What is printed?",
   "o": [
    [
     "40",
     "Correct. The values fill row 0 with 1 2 3, then a[1][0] = 4. Every element after that is 0, so a[1][1] = 0."
    ],
    [
     "45",
     "The list ends at 4 and C++ does not continue counting. Elements without a value become 0."
    ],
    [
     "00",
     "Row 0 has only 3 places, so the fourth value goes to the next row. a[1][0] is 4, not 0."
    ],
    [
     "12",
     "These are a[0][0] and a[0][1]. Row subscript 1 is the second row."
    ]
   ],
   "a": 0
  },
  {
   "q": "Given:<pre>int a[3][2] = { {1}, {2}, {3} };\nfor (int i = 0; i &lt; 3; i++)\n  for (int j = 0; j &lt; 2; j++)\n    cout &lt;&lt; a[i][j];</pre>What is printed?",
   "o": [
    [
     "123000",
     "This is the result of the list {1, 2, 3} without inner braces. Here each value starts a new row."
    ],
    [
     "123",
     "The zeros are also elements and the loops print all 3 × 2 = 6 of them."
    ],
    [
     "010203",
     "Each given value goes in column 0, the start of its row, so the 0 comes after it and not before."
    ],
    [
     "102030",
     "Correct. The rows are 1 0, 2 0 and 3 0, and they are printed one after the other without spaces."
    ]
   ],
   "a": 3
  },
  {
   "q": "Given:<pre>int a[2][3] = { {4,9,2}, {7,9,5} };\nint max = a[0][0], r = 0, c = 0;\nfor (int i = 0; i &lt; 2; i++)\n  for (int j = 0; j &lt; 3; j++)\n    if (a[i][j] &gt; max) {\n      max = a[i][j];\n      r = i;\n      c = j;\n    }\ncout &lt;&lt; max &lt;&lt; \" \" &lt;&lt; r &lt;&lt; \" \" &lt;&lt; c;</pre>What is printed?",
   "o": [
    [
     "9 1 1",
     "This is the position of the second 9. The test is &gt; and not &gt;=, so an equal value does not replace the first one."
    ],
    [
     "9 0 1",
     "Correct. The first 9 is found at row 0, column 1. The second 9 is not greater than 9, so nothing changes."
    ],
    [
     "9 1 2",
     "This gives the position of the first 9 counted from 1. The program stores subscripts, which start at 0."
    ],
    [
     "9 0 0",
     "r and c are updated together with max. They stay 0 0 only if the first element is the largest."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which declaration gives a compilation error?",
   "o": [
    [
     "<code>int b[2][3] = { {1}, {4} };</code>",
     "This is accepted. Each row has one value, and the two missing values in each row become 0."
    ],
    [
     "<code>int b[2][2] = { 1, 2, 3 };</code>",
     "This is accepted. The inner braces are optional and the fourth element becomes 0."
    ],
    [
     "<code>int b[2][2] = { {1,2,3}, {4} };</code>",
     "Correct. The first row has 3 values but only 2 columns, so the compiler reports too many initializers."
    ],
    [
     "<code>int b[3][2] = { {1,2}, {3,4} };</code>",
     "This is accepted. The third row has no list, so both of its elements become 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "A 2 × 3 matrix is multiplied by a 3 × 4 matrix with three nested loops. How many times does the statement inside the k loop run?",
   "o": [
    [
     "6",
     "6 is the number of elements in the first matrix. The statement runs once for every i, j and k."
    ],
    [
     "8",
     "8 is the number of elements in the result (2 × 4). Each of them needs 3 multiplications."
    ],
    [
     "12",
     "12 is the number of elements in the second matrix. The i loop repeats that work for each of the 2 rows."
    ],
    [
     "24",
     "Correct. i takes 2 values, j takes 4 and k takes 3, so the statement runs 2 × 4 × 3 = 24 times."
    ]
   ],
   "a": 3
  },
  {
   "q": "In which case can the matrix product A × B be calculated?",
   "o": [
    [
     "A is 3 × 2 and B is 2 × 6",
     "Correct. A has 2 columns and B has 2 rows, so they match. The result is 3 × 6."
    ],
    [
     "A is 6 × 2 and B is 3 × 6",
     "A has 2 columns but B has 3 rows. Only the other order, B × A, would work here."
    ],
    [
     "A is 2 × 3 and B is 2 × 3",
     "Equal sizes are the rule for addition. For the product, 3 columns do not match 2 rows."
    ],
    [
     "A is 4 × 3 and B is 4 × 5",
     "The two row counts are equal, but the rule compares the columns of A (3) with the rows of B (4)."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which loop prints all the elements of column 1 of <code>int a[3][4];</code> and nothing else?",
   "o": [
    [
     "<code>for (int j = 0; j &lt; 4; j++) cout &lt;&lt; a[1][j];</code>",
     "Here the row is fixed at 1 and the column changes, so it prints row 1, not column 1."
    ],
    [
     "<code>for (int i = 0; i &lt; 3; i++) cout &lt;&lt; a[i][1];</code>",
     "Correct. The column subscript is fixed at 1 and i goes over the 3 rows."
    ],
    [
     "<code>for (int i = 0; i &lt; 4; i++) cout &lt;&lt; a[i][1];</code>",
     "The array has 3 rows (0 to 2). This loop also reads a[3][1], which is outside the array."
    ],
    [
     "<code>for (int i = 0; i &lt; 3; i++) cout &lt;&lt; a[i][0];</code>",
     "This prints column 0. Column 1 is the second column, because subscripts start at 0."
    ]
   ],
   "a": 1
  },
  {
   "q": "This code should print the sum of each row:<pre>int a[2][3] = { {1,2,3}, {4,5,6} };\nint sum = 0;\nfor (int i = 0; i &lt; 2; i++) {\n  for (int j = 0; j &lt; 3; j++)\n    sum += a[i][j];\n  cout &lt;&lt; sum &lt;&lt; \" \";\n}</pre>What does it really print?",
   "o": [
    [
     "6 15",
     "These are the right row sums, but the code would need sum = 0 inside the outer loop to print them."
    ],
    [
     "5 7 9",
     "These are the sums of the columns. The code adds along the rows and prints only twice."
    ],
    [
     "6 21",
     "Correct. sum is not set back to 0, so the second number is 6 + 15 = 21."
    ],
    [
     "21",
     "The cout is inside the outer loop, so it runs once for each row and prints two numbers."
    ]
   ],
   "a": 2
  },
  {
   "q": "Given:<pre>int a[2][3] = { {1,2,3}, {4,5,6} };\nint b[3][2];\nfor (int i = 0; i &lt; 2; i++)\n  for (int j = 0; j &lt; 3; j++)\n    b[j][i] = a[i][j];\ncout &lt;&lt; b[2][0] &lt;&lt; b[0][1];</pre>What is printed?",
   "o": [
    [
     "43",
     "The two digits are in the wrong order. b[2][0] is printed first and it equals a[0][2] = 3."
    ],
    [
     "62",
     "These are b[2][1] = a[1][2] = 6 and b[1][0] = a[0][1] = 2, which are not the elements asked for."
    ],
    [
     "35",
     "The 3 is right, but 5 is b[1][1]. The second element printed is b[0][1] = a[1][0]."
    ],
    [
     "34",
     "Correct. Rows and columns are exchanged: b[2][0] = a[0][2] = 3 and b[0][1] = a[1][0] = 4."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which is the last element of <code>int t[2][3][4];</code>?",
   "o": [
    [
     "<code>t[1][2][3]</code>",
     "Correct. In every dimension the last subscript is the size minus 1: 2 − 1, 3 − 1 and 4 − 1."
    ],
    [
     "<code>t[2][3][4]</code>",
     "These are the sizes. Subscripts start at 0, so each of these numbers is one past the end."
    ],
    [
     "<code>t[0][0][23]</code>",
     "There are 24 elements, but the third subscript can only be from 0 to 3. Each dimension has its own range."
    ],
    [
     "<code>t[3][2][1]</code>",
     "The order of the dimensions is reversed. The first subscript can only be 0 or 1 because the first size is 2."
    ]
   ],
   "a": 0
  }
 ],
 "8": [
  {
   "q": "What is printed?<pre>int sumTo(int n) {\n  int s = 0;\n  for (int i = 1; i &lt;= n; i++)\n    s += i;\n  return s;\n}\nint main() {\n  cout &lt;&lt; sumTo(4) + sumTo(3);\n  return 0;\n}</pre>",
   "o": [
    [
     "28",
     "This is sumTo(7). The two arguments are not joined; each call is worked out alone."
    ],
    [
     "10",
     "This is sumTo(4) only. The value of the second call, 6, is added to it."
    ],
    [
     "16",
     "Correct. sumTo(4) = 1+2+3+4 = 10 and sumTo(3) = 1+2+3 = 6, and 10 + 6 = 16."
    ],
    [
     "9",
     "This stops each loop before n: 6 + 3. The condition i &lt;= n includes n itself."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is printed?<pre>int test(int x) {\n  if (x &gt; 5)\n    return 1;\n  return 2;\n  cout &lt;&lt; \"done\";\n}\nint main() {\n  cout &lt;&lt; test(5);\n  return 0;\n}</pre>",
   "o": [
    [
     "2",
     "Correct. 5 &gt; 5 is false, so return 2 runs. It ends the function, and the cout after it never runs."
    ],
    [
     "1",
     "This needs x greater than 5. When x equals 5 the condition x &gt; 5 is false."
    ],
    [
     "2done",
     "return ends the function immediately, so no statement written after it is executed."
    ],
    [
     "done2",
     "The cout line is after return 2, so it is never reached, before or after the value is printed."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is printed?<pre>void change() {\n  int x = 10;\n  x++;\n}\nint main() {\n  int x = 3;\n  change();\n  cout &lt;&lt; x;\n  return 0;\n}</pre>",
   "o": [
    [
     "11",
     "This is the x inside change. That x is local to change and is hidden from main."
    ],
    [
     "3",
     "Correct. The two x variables are different: change works on its own local x, so x in main stays 3."
    ],
    [
     "4",
     "This adds 1 to the x of main. The statement x++ works on the local x inside change."
    ],
    [
     "10",
     "The value 10 is given to the local x inside change, not to the x of main."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the value of <code>pow(2, 3) + sqrt(16) * 2</code>?",
   "o": [
    [
     "24",
     "This adds 8 + 4 first and then multiplies by 2. The multiplication has the higher precedence."
    ],
    [
     "14",
     "This takes pow(2, 3) as 2 × 3 = 6. It is 2 × 2 × 2 = 8."
    ],
    [
     "17",
     "This swaps the arguments: 3 × 3 = 9. The base comes first in pow, then the exponent."
    ],
    [
     "16",
     "Correct. pow(2, 3) = 8 and sqrt(16) * 2 = 4 × 2 = 8, and 8 + 8 = 16."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the value of <code>fmod(7.5, 2)</code>?",
   "o": [
    [
     "1.5",
     "Correct. 2 goes into 7.5 three times, which is 6, and the remainder is 7.5 - 6 = 1.5."
    ],
    [
     "3.75",
     "This is the division 7.5 / 2. The function fmod gives the remainder, not the quotient."
    ],
    [
     "3",
     "This is how many whole times 2 goes into 7.5. The remainder is what is left after that."
    ],
    [
     "1",
     "This is 7 % 2 with integers. fmod keeps the floating-point part of the remainder."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is wrong with this function?<pre>int area(int w, int h) {\n  int a = w * h;\n}</pre>",
   "o": [
    [
     "w and h must be declared again inside the body",
     "Parameters are already declared in the header. Declaring them again in the body is itself an error."
    ],
    [
     "There must be a semicolon after the header",
     "A semicolon ends a prototype. After the header of a definition it would be a mistake."
    ],
    [
     "It never returns the result",
     "Correct. The return type is int, so the body needs return a; to send the value to the caller."
    ],
    [
     "Its two parameters cannot have the same type",
     "Many functions have parameters of one type, such as maximum(int, int, int) in the lecture."
    ]
   ],
   "a": 2
  },
  {
   "q": "Given <code>int fact(int n) { if (n &lt;= 1) return 1; return n * fact(n - 1); }</code>, what does <code>fact(5)</code> return? ‡",
   "o": [
    [
     "15",
     "This adds 5 + 4 + 3 + 2 + 1. The function multiplies n by the result of the next call."
    ],
    [
     "120",
     "Correct. fact(5) = 5 × 4 × 3 × 2 × 1 = 120. The calls stop at fact(1), which returns 1."
    ],
    [
     "20",
     "This is 5 × 4 only. The function keeps calling itself until n reaches 1."
    ],
    [
     "24",
     "This is fact(4). It still has to be multiplied by 5."
    ]
   ],
   "a": 1
  },
  {
   "q": "What happens when a recursive function has <b>no base case</b>? ‡",
   "o": [
    [
     "The compiler refuses to compile it",
     "The code is legal C++, so it compiles (at most with a warning). The problem appears at run time."
    ],
    [
     "It runs once and returns 0",
     "Nothing tells it to stop after one call, because every call makes a new call."
    ],
    [
     "It becomes indirect recursion",
     "Indirect recursion is when A calls B and B calls A. It has nothing to do with the base case."
    ],
    [
     "The calls never end and the program crashes",
     "Correct. Every call uses some memory, and with nothing to stop them the calls fill it up."
    ]
   ],
   "a": 3
  },
  {
   "q": "This function should return 1 for a prime number. What does <code>isPrime(9)</code> return, and is it right?<pre>int isPrime(int n) {\n  for (int i = 2; i &lt; n; i++) {\n    if (n % i == 0)\n      return 0;\n    else\n      return 1;\n  }\n  return 1;\n}</pre>",
   "o": [
    [
     "It returns 1, which is wrong",
     "Correct. At i = 2, 9 % 2 = 1, so the else returns 1 at once and i = 3 is never tested."
    ],
    [
     "It returns 0, which is right",
     "It would return 0 only if the loop reached i = 3, but the else ends the function at i = 2."
    ],
    [
     "It returns 0, which is wrong",
     "9 is not prime (9 = 3 × 3), so 0 would be the right answer, and the function does not give it."
    ],
    [
     "It returns 1, which is right",
     "The returned value is 1, but 9 is divisible by 3, so it is not a prime number."
    ]
   ],
   "a": 0
  },
  {
   "q": "The prototype is <code>double avg(double, double);</code>. What happens with <code>cout &lt;&lt; avg(4);</code>?",
   "o": [
    [
     "It prints 4",
     "The call is never executed, because the compiler finds that one argument is missing."
    ],
    [
     "It prints 2, because the missing value is 0",
     "C++ does not invent a value for a missing argument when no default value is given."
    ],
    [
     "A compilation error: the number of arguments does not agree",
     "Correct. The prototype expects two parameters and the call sends only one."
    ],
    [
     "A compilation error: 4 is an int and cannot be sent to a double",
     "An int argument is converted to double automatically, as in sqrt(4). The type is not the problem."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is printed?<pre>int square(int y) {\n  return y * y;\n}\nint main() {\n  square(5);\n  cout &lt;&lt; \"Done\";\n  return 0;\n}</pre>",
   "o": [
    [
     "25Done",
     "The value 25 is returned but never printed, because the call is not inside a cout."
    ],
    [
     "Done",
     "Correct. square returns 25 to main, main does not use it, and only the cout prints."
    ],
    [
     "25",
     "The function has no cout inside it, and the only output statement in main prints Done."
    ],
    [
     "Nothing, because it is a compilation error",
     "Ignoring a returned value is allowed in C++, so the program compiles and runs."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is printed?<pre>int sub(int x, int y) {\n  return x - y;\n}\nint main() {\n  int x = 4, y = 9;\n  cout &lt;&lt; sub(y, x);\n  return 0;\n}</pre>",
   "o": [
    [
     "-5",
     "This matches the names. Arguments are matched by position: the first argument, y = 9, goes to x."
    ],
    [
     "13",
     "This adds the two numbers. The body of the function subtracts them."
    ],
    [
     "A compilation error",
     "Both arguments are int and there are two of them, so the call agrees with the header."
    ],
    [
     "5",
     "Correct. The first parameter receives 9 and the second receives 4, so the result is 9 - 4 = 5."
    ]
   ],
   "a": 3
  }
 ],
 "9": [
  {
   "q": "What is the output?<pre>void f(int&amp; a, int&amp; b)\n{\n  a = a + 3;\n  b = b * 2;\n}\nint main()\n{\n  int x = 5;\n  f(x, x);\n  cout &lt;&lt; x;\n  return 0;\n}</pre>",
   "o": [
    [
     "8",
     "This counts only a = a + 3. b is also another name for x, so x is doubled as well."
    ],
    [
     "10",
     "This doubles the old value 5. By the time b is used, x has already become 8."
    ],
    [
     "5",
     "x is passed by reference twice, so its value does change."
    ],
    [
     "16",
     "Correct. a and b are both x: first 5+3 = 8, then 8*2 = 16."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the output?<pre>void add(int&amp; s, int v = 1)\n{\n  s += v;\n}\nint main()\n{\n  int s = 10;\n  add(s);\n  add(s, 5);\n  add(s);\n  cout &lt;&lt; s;\n  return 0;\n}</pre>",
   "o": [
    [
     "17",
     "Correct. s goes 10, 11, 16, 17: the default 1 is used in the first and third calls."
    ],
    [
     "10",
     "The parameter s is a reference, so every call changes the variable in main."
    ],
    [
     "15",
     "This counts only add(s, 5). The calls with one argument also add the default value 1."
    ],
    [
     "21",
     "The value 5 is not remembered: the third call goes back to the default 1, not 5."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the output?<pre>int f(int&amp; n)\n{\n  n = n + 2;\n  return n * n;\n}\nint main()\n{\n  int x = 3;\n  int y = f(x);\n  cout &lt;&lt; x &lt;&lt; \" \" &lt;&lt; y;\n  return 0;\n}</pre>",
   "o": [
    [
     "3 25",
     "n is a reference to x, so n = n + 2 also changes x from 3 to 5."
    ],
    [
     "5 9",
     "9 uses the old value 3. The return line runs after n has become 5."
    ],
    [
     "5 25",
     "Correct. x is changed through the reference to 5, and 5*5 = 25 is returned to y."
    ],
    [
     "25 25",
     "Only n + 2 is stored in n. The product n * n is returned, not stored in x."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the output?<pre>void show(int n)\n{ cout &lt;&lt; \"int \" &lt;&lt; n &lt;&lt; \" \"; }\nvoid show(double n)\n{ cout &lt;&lt; \"double \" &lt;&lt; n &lt;&lt; \" \"; }\nint main()\n{\n  show('A');\n  show(2.5);\n  return 0;\n}</pre>",
   "o": [
    [
     "char A double 2.5",
     "There is no version that prints the word char; the character must use one of the two versions."
    ],
    [
     "int 65 double 2.5",
     "Correct. A char goes to the int version as its ASCII code, 65 for A; 2.5 is a double."
    ],
    [
     "double 65 double 2.5",
     "A char is an integer type, so the int version is preferred over the double version."
    ],
    [
     "int 65 int 2",
     "2.5 is a double and a double version exists, so nothing is cut to int."
    ]
   ],
   "a": 1
  },
  {
   "q": "Given <code>int operate(int a, int b)</code> and <code>float operate(float a, float b)</code>, and variables <code>int x = 5; float m = 2.5;</code>, what happens with <code>cout &lt;&lt; operate(x, m);</code>?",
   "o": [
    [
     "It prints 10, using the int version",
     "The compiler would have to cut 2.5 to 2; it does not prefer that over changing x to float."
    ],
    [
     "It prints 2, using the float version",
     "It would need x to become a float; the compiler has no rule that prefers this version."
    ],
    [
     "It runs both versions and prints two results",
     "One call runs one function only; overloading never runs several versions together."
    ],
    [
     "A compile error: the call is ambiguous",
     "Correct. Each version matches one argument exactly and needs a conversion for the other, so neither is better."
    ]
   ],
   "a": 3
  },
  {
   "q": "The program should let the function read a number into x. The user types 9. What is printed?<pre>void readNum(int n)\n{\n  cin &gt;&gt; n;\n}\nint main()\n{\n  int x = 0;\n  readNum(x);\n  cout &lt;&lt; x;\n  return 0;\n}</pre>",
   "o": [
    [
     "0",
     "Correct. The 9 is stored in the copy n and lost. The fix is void readNum(int&amp; n)."
    ],
    [
     "9",
     "This needs the header readNum(int&amp; n). Here the 9 goes into a copy, not into x."
    ],
    [
     "A garbage value",
     "x was initialized to 0 and is never changed, so its value is known."
    ],
    [
     "Nothing, it does not compile",
     "The code is legal C++. The mistake is in the logic, so the compiler gives no error."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the output?<pre>int half(int n)\n{ return n / 2; }\ndouble half(double n)\n{ return n / 2; }\nint main()\n{\n  cout &lt;&lt; half(9) &lt;&lt; \" \" &lt;&lt; half(9.0);\n  return 0;\n}</pre>",
   "o": [
    [
     "4.5 4.5",
     "9 is an int, so the int version runs and integer division drops the fraction."
    ],
    [
     "4 4.5",
     "Correct. half(9) uses integer division, 9/2 = 4; half(9.0) uses the double version, 4.5."
    ],
    [
     "4 4",
     "9.0 is a double, so the double version runs and the .5 is kept."
    ],
    [
     "5 4.5",
     "Integer division does not round up: 9/2 is cut to 4, not rounded to 5."
    ]
   ],
   "a": 1
  },
  {
   "q": "A program has <code>int f(int a)</code> and <code>int f(int a, int b = 2)</code>. What about the call <code>f(5)</code>?",
   "o": [
    [
     "It calls the first version, because it has one parameter",
     "The second version also accepts one argument thanks to its default, and the compiler does not prefer either."
    ],
    [
     "It calls the second version with b = 2",
     "The first version matches f(5) just as well, so the compiler cannot decide for this one."
    ],
    [
     "It is a compile error, because both versions fit",
     "Correct. The default value makes both functions callable with one int, so the call is ambiguous."
    ],
    [
     "It is a run-time error, found only when f(5) is reached",
     "Overloads are chosen at compile time, so the problem appears before the program can run."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the output?<pre>void step(int&amp; a, int&amp; b)\n{\n  int t = a + b;\n  a = b;\n  b = t;\n}\nint main()\n{\n  int a = 1, b = 2;\n  for (int i = 1; i &lt;= 3; i++)\n    step(a, b);\n  cout &lt;&lt; a &lt;&lt; \" \" &lt;&lt; b;\n  return 0;\n}</pre>",
   "o": [
    [
     "1 2",
     "The parameters are references, so main's a and b change in every call."
    ],
    [
     "3 5",
     "This is after two calls. The loop runs for i = 1, 2 and 3, so there is one more."
    ],
    [
     "8 13",
     "This is after four calls, but the condition i &lt;= 3 allows only three."
    ],
    [
     "5 8",
     "Correct. The pairs are (1,2), (2,3), (3,5), (5,8) after three calls."
    ]
   ],
   "a": 3
  },
  {
   "q": "The prototype above main is <code>int divide(int a, int b = 2);</code>. How should the header of the definition below main be written?",
   "o": [
    [
     "<code>int divide(int a, int b = 2)</code>",
     "Giving the default a second time is a compile error, even when it is the same value."
    ],
    [
     "<code>int divide(int a)</code>",
     "This is a different function with one parameter; the declared one would stay without a definition."
    ],
    [
     "<code>int divide(int a, int b)</code>",
     "Correct. The default is written once, in the prototype, and the definition has the plain parameters."
    ],
    [
     "<code>int divide(int a, b = 2)</code>",
     "Every parameter needs its own type, and the default must not be repeated either."
    ]
   ],
   "a": 2
  },
  {
   "q": "With the function template <code>template &lt;class T&gt; T minimum(T a, T b)</code> that returns the smaller argument, which statement does <b>not</b> compile?",
   "o": [
    [
     "<code>cout &lt;&lt; minimum(8, 6);</code>",
     "Both arguments are int, so T is int and the result is 6."
    ],
    [
     "<code>cout &lt;&lt; minimum(3, 4.5);</code>",
     "Correct. 3 is an int and 4.5 is a double, so the compiler cannot find one type for T."
    ],
    [
     "<code>cout &lt;&lt; minimum(3.0, 4.5);</code>",
     "Both arguments are double, so T is double and the result is 3."
    ],
    [
     "<code>cout &lt;&lt; minimum('x', 'c');</code>",
     "Both arguments are char, so T is char and the result is c, which has the smaller ASCII code."
    ]
   ],
   "a": 1
  },
  {
   "q": "The program must print 25 but it does not compile. What is the error?<pre>void square(int n, int&amp; r)\n{\n  r = n * n;\n}\nint main()\n{\n  int r;\n  cout &lt;&lt; square(5, r);\n  return 0;\n}</pre>",
   "o": [
    [
     "A void function has no value to print",
     "Correct. Call square(5, r); on its own line, then cout &lt;&lt; r; which prints 25."
    ],
    [
     "The number 5 cannot be passed to n",
     "n is passed by value (no &amp;), so a number is allowed there; only r needs a variable."
    ],
    [
     "The variable r must have a value before the call",
     "The function only writes into r, so it does not need a starting value, just like y and z in prevnext."
    ],
    [
     "Two variables cannot both be called r",
     "One r is local to main and the other is a parameter of square, so the same name is allowed."
    ]
   ],
   "a": 0
  }
 ]
};
