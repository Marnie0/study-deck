// Egyptian Arabic for File Processing, aligned item by item with fp.js and extra/fp.js.
window.AR = window.AR || {};
AR.fp = {
 "lectures": {
  "1": {
   "notes": [
    {
     "h": "الفرق بين الـ data structure والـ file structure",
     "pts": [
      "الاتنين فيهم <b>طريقة تمثيل للداتا</b> + <b>عمليات للوصول للداتا</b>.",
      "الفرق: الـ data structures بتتعامل مع الداتا اللي في الـ <b>main memory</b>، أما الـ file structures فبتتعامل مع الداتا اللي على الـ <b>secondary storage</b> (يعني الـ files)."
     ]
    },
    {
     "h": "مراجع المادة وخطة المحاضرة",
     "pts": [
      "مراجع المادة (slide 3):<br>• كتاب <bdi dir=\"ltr\"><i>File Structures: An Object-Oriented Approach with C++</i></bdi> بتاع Folk و Zoellick و Riccardi، وده <b>المرجع الأساسي</b>.<br>• كتاب <bdi dir=\"ltr\"><i>File Organization and Processing</i></bdi> بتاع Alan L. Tharp.<br>• كتاب <bdi dir=\"ltr\"><i>Database Management Systems</i></bdi> بتاع Ramakrishnan و Gehrke.<br>• كتاب <bdi dir=\"ltr\"><i>Operating System Concepts</i></bdi> بتاع Silberschatz و Galvin و Gagne.<br>• والـ lecture notes بتاعة Prof Lucia Moura.",
      "المحاضرة جزئين (slides 5 و 6 و 18):<br>• الـ <b>Part (1)</b> مقدمة عن الـ file management والـ organization، وفيه:<br>(1) الـ data processing<br>(2) الـ file والـ computer storage<br>(3) الـ file structures<br>(4) الـ file organization<br>(5) الـ file management<br>(6) الـ file managers<br>• الـ <b>Part (2)</b> العمليات الأساسية على الـ files في <bdi dir=\"ltr\">C/C++</bdi>، وفيه: الـ physical file والـ logical file، وفتح وقفل الـ files، والقراية والكتابة، وبرنامج مثال، والـ full methods، وquiz."
     ]
    },
    {
     "h": "(1) الـ Data processing",
     "pts": [
      "الـ <b>Data processing</b> (slide 7):<br>• الـ <b>Storage of data</b>: الداتا بتتحفظ جوه files، والـ files بتتحفظ على storage devices.<br>• الـ <b>Organization of data</b>: إزاي ننظم الـ files على الـ primary storage والـ secondary storage.<br>• الـ <b>Access of data</b>: يا sequential يا direct access.<br>• الـ <b>Processing of data</b>: معالجة الداتا بعد الـ storage والـ organization والـ access.",
      "الداتا بتتحفظ في files، والـ files بتتحفظ على primary storage (الـ RAM) أو secondary storage (الـ hard disk). والتنظيم يا إما <b>sequential</b> access يا إما <b>direct</b> access."
     ]
    },
    {
     "h": "(2) الـ Files والـ computer storage",
     "pts": [
      "الـ <b>File</b> هو مجموعة داتا متحطوطة على storage <b>secondary و non-volatile</b> (يعني مش بتضيع لما الكهربا تقطع)، زي الـ hard disk والـ magnetic tape والـ optical media.",
      "الـ computer storage ممكن يبقى secondary storage أو main memory.<br>تخزين الـ files بطيء عشان فيه <b>أجزاء كتير بتتحرك</b> (moving parts).",
      "رسمة (slide 9، اسمها Computer Storage):<br>• الـ <b>Main memory (RAM)</b>: هنا الداتا بتتعالج (manipulated)، وهي سريعة وصغيرة وغالية و volatile.<br>• الـ <b>Secondary storage</b> (disk عليه files زي A.mp3 و first.java و mo.flv): هنا الداتا بتتخزن، وهو بطيء وكبير ورخيص و stable. أمثلة: الـ disk والـ tape والـ CD-ROM.<br>• الداتا بتتنقل بين الاتنين. والتعليقات اللي على الرسمة: «Files will store here» على الـ secondary storage، و«Why is file storage so slow?»، و«File storage systems have many moving parts».",
      "ليه محتاجين files؟<br>• لإنها الطريقة الوحيدة المناسبة لتخزين كمية معلومات كبيرة (صور، مزيكا، فيديو).<br>• والـ operating systems أكبر من إنها تدخل كلها في الـ memory.<br>• والـ databases موجودة في كل حتة.<br>• وكمان عشان الـ backup والـ archiving."
     ],
     "figH": {
      "fp-storage": "الـ computer storage: الـ main memory قصاد الـ secondary storage"
     }
    },
    {
     "h": "(3) الـ File structures",
     "pts": [
      "الـ <b>Logical structure</b>: الـ programmer شايف الـ file إزاي (زي text أو image أو data file…).<br>الـ <b>Physical structure</b>: الـ file متخزن إزاي فعلًا على الـ secondary storage."
     ]
    },
    {
     "h": "(4) الـ File organization",
     "pts": [
      "رسمة (slide 12، اسمها File Organization): كومة كتب مكركبة مكتوب عليها <b>Unorganized</b>، وجنبها كتب مترتبة على الرفوف مكتوب عليها <b>Organized</b>.",
      "• <b>طرق الـ logical organization</b>: الـ heap والـ indexing والـ hashing.<br>• <b>طرق الـ physical organization</b>: إننا ننظم الـ tracks بالـ <b>sectors</b> أو بالـ <b>blocks</b>.",
      "طرق تنظيم الـ file لازم توفر <b>access time سريع</b> و<b>استغلال كويس للمساحة</b> (good space utilization)."
     ],
     "figH": {
      "fp-file-org": "الـ file organization: من كومة مكركبة لرفوف مترتبة"
     }
    },
    {
     "h": "(5) الـ File management و(6) الـ file managers",
     "pts": [
      "الـ <b>File management</b> بيشمل:<br>• تجهيز/عمل format للـ storage media<br>• حجز مساحة التخزين والـ addressing<br>• وإدارة المساحة الفاضية (free space).",
      "الـ <b>File managers</b> (دي system software): الـ <b>OS</b> والـ <b>DBMS</b>.",
      "أهداف المادة:<br>• نجيب المعلومة بـ <b>أقل عدد ممكن من الـ disk accesses</b>.<br>• ونجمّع المعلومات اللي ليها علاقة ببعض عشان أي طلب يحتاج <b>رحلة واحدة بس للـ disk</b>."
     ]
    },
    {
     "h": "الـ Physical file مقابل الـ logical file",
     "pts": [
      "رسمة (slide 20، اسمها Physical File vs. Logical File): فيه hard disk عليه 6 physical files هما A.txt و b.txt و aa.txt و aa.mp3 و a.doc و z.mp3. برنامج <bdi dir=\"ltr\">C/C++</bdi> بيتعامل مع الـ physical file اللي اسمه b.txt عن طريق الـ logical name <b>infile</b>، وبرنامج تاني بيتعامل مع aa.txt عن طريق logical name بتاعه هو كمان اسمه <b>infile</b>.",
      "تعريف الـ logical name (slide 22):<br>• في C بنكتب:<pre>FILE * outfile;</pre>• وفي <bdi dir=\"ltr\">C++</bdi> الـ logical name بيبقى object من الـ class اللي اسمها <code>fstream</code>، وبنكتب:<pre>fstream outfile;</pre>وفي اللغتين الـ logical name اللي هو outfile بيتربط بالـ physical file اللي هو myfile.txt وقت <b>فتح</b> الـ file."
     ],
     "figH": {
      "fp-log-phys": "الـ physical files اللي على الـ disk والـ logical names اللي البرامج بتستخدمها"
     }
    },
    {
     "h": "فتح الـ files",
     "pts": [
      "الـ Opening بيجهز الـ file للاستخدام: يا إما تفتح file موجود يا إما تعمل file جديد. بعد ما تفتح بتكون واقف في <b>أول</b> الـ file.",
      "رسمة (slide 23، اسمها Opening Files in C):<pre>FILE *outFile;\noutFile = fopen(\"A.txt\", \"w\");</pre>وعليها labels:<br>• الـ <b>outFile</b> هو الـ logical name.<br>• والـ <b>fopen</b> هي الـ method اللي بتفتح الـ file.<br>• و<bdi dir=\"ltr\">\"A.txt\"</bdi> هو الـ physical file.<br>• و<bdi dir=\"ltr\">\"w\"</bdi> هو الـ mode.<br>وجنبها فقاعة فيها الـ modes:<span class=\"ltr\">r (reading), w (writing), a (append), r+ w+ a+, rb wb ab, rb+ wb+ ab+</span>",
      "في <bdi dir=\"ltr\">C++</bdi> بنكتب:<pre>fstream outfile;\noutfile.open(\"myfile.txt\",\n             ios::out);</pre>والـ argument التاني <b>integer</b> بيحدد الـ mode، وقيمته بتتعمل بـ bitwise OR (الـ operator <code>|</code>) بين constants متعرّفة في الـ class اللي اسمها <code>ios</code>.",
      "الـ modes في C:<br>• الـ <b>\"r\"</b> يفتح file موجود للقراية.<br>• الـ <b>\"w\"</b> يعمل file جديد أو يفضّي (truncate) الموجود للـ output.<br>• الـ <b>\"a\"</b> يعمل file جديد أو يزوّد (append) على الموجود للـ output.<br>• الـ <b>\"r+\"</b> file موجود للـ input والـ output.<br>• الـ <b>\"w+\"</b> يعمل/يفضّي للـ input والـ output.<br>• الـ <b>\"a+\"</b> يعمل/يعمل append للـ input والـ output.<br>• ولو زوّدت <b>b</b> (زي rb و wb و ab و r+b…) يبقى معناها <b>binary mode</b>.",
      "الـ flags في <bdi dir=\"ltr\">C++</bdi>:<br>• الـ <code>ios::in</code> للـ input.<br>• الـ <code>ios::out</code> للـ output.<br>• الـ <code>ios::app</code> يعمل seek للآخر قبل كل write.<br>• الـ <code>ios::ate</code> يبدأ وهو واقف في الآخر.<br>• الـ <code>ios::trunc</code> دايمًا يعمل file جديد (truncate).<br>• الـ <code>ios::binary</code> للـ binary mode."
     ],
     "figH": {
      "fp-fopen-parts": "أجزاء الـ fopen call"
     }
    },
    {
     "h": "الـ C mode ↔ الـ <bdi dir=\"ltr\">C++ flags</bdi>",
     "figH": {
      "fp-modes": "جرّب كل mode للفتح على file، ومعاه الـ C++ flags بتاعته"
     }
    },
    {
     "h": "قفل الـ files",
     "pts": [
      "الـ Closing بيحرر الـ logical name عشان يتربط بـ physical file تاني، \"زي ما بتقفل السكة بعد ما تخلص المكالمة\".",
      "الـ bytes مش بتتبعت واحدة واحدة. بتتجمع في <b>buffer</b> وتتبعت مرة واحدة كـ <b>block</b>.",
      "لو مقفلتش الـ file، الـ OS هيقفله في آخر البرنامج. بس لو البرنامج <b>وقع فجأة (terminated abnormally) ممكن الداتا تضيع</b>.",
      "قفل الـ file في الكود (slide 28):<br>• في C بنكتب:<pre>fclose(outfile);</pre>• وفي <bdi dir=\"ltr\">C++</bdi> بنكتب:<pre>outfile.close();</pre>"
     ],
     "figH": {
      "fp-buffer": "الـ buffer: الـ close بيعمل إيه، والـ crash بيضيّع إيه"
     }
    },
    {
     "h": "القراية والكتابة",
     "pts": [
      "العمليات العامة (slides 29 و 33):<br>• الـ Read شكلها:<span class=\"ltr\">Read(Source_file, Destination_addr, Size)</span>الـ Source_file هو الـ logical file name اللي البرنامج بيقرا منه، والـ Destination_addr هو أول عنوان في الـ memory block اللي عايزين نقرا الداتا فيه، والـ Size هو كمية المعلومات اللي جاية من الـ file (عدد الـ bytes).<br>• والـ Write شكلها:<span class=\"ltr\">Write(Destination_file, Source_addr, Size)</span>الـ Destination_file هو الـ logical file name اللي الداتا هتتكتب فيه، والـ Source_addr هو أول عنوان في الـ memory block اللي فيه الداتا اللي هتتكتب، والـ Size هو عدد الـ bytes اللي هتتكتب.",
      "• الـ <code>fgetc(fp)</code> بتقرا character واحد.<br>• والـ fgets:<span class=\"ltr\">fgets(str, n, fp)</span>بتقرا string (‡ أقصى حاجة n-1 characters).<br>• والـ fscanf:<span class=\"ltr\">fscanf(fp, \"fmt\", vars)</span>بتقرا formatted text.<br>• والـ fread:<span class=\"ltr\">fread(&amp;blk, size, count, fp)</span>بتقرا <bdi dir=\"ltr\">record/block</bdi>.",
      "الـ arguments بتاعة <bdi dir=\"ltr\">fread/fwrite</bdi>:<br>(1) عنوان الـ variable<br>(2) حجم العنصر بالـ bytes<br>(3) عدد العناصر<br>(4) الـ logical file name.",
      "القراية في C (slide 31، «أو في <bdi dir=\"ltr\">C++</bdi> باستخدام الـ C streams»):<pre>char c;\nchar a[100];\nFILE * infile;\ninfile = fopen(\"myfile.txt\",\"r\");\nfread(&amp;c,1,1,infile);\n/* reads one character */\nfread(a,1,10,infile);\n/* reads 10 characters */</pre>والـ slide كاتبة جنب c إنه «a character» وجنب a إنها «an array with 100 characters». والـ <b>char</b> بياخد 1 byte، عشان كده الـ element size بيساوي 1.",
      "الكتابة في C (slide 34):<pre>char c;\nchar a[100];\nFILE * outfile;\noutfile = fopen(\"mynew.txt\",\"w\");\n/* omitted initialization\n   of c and a */\nfwrite(&amp;c,1,1,outfile);\nfwrite(a,1,10,outfile);</pre>والـ slide بتكتب نفس الـ 4 arguments بتوع fread، وبتسمي أول واحد «destination address (address of variable c)». ‡ في الحقيقة أول argument في fwrite هو الـ <b>source</b> address، يعني الـ memory اللي الداتا بتتكتب منها.",
      "القراية في <bdi dir=\"ltr\">C++</bdi> (slide 32):<pre>char c;\nchar a[100];\nfstream infile;\ninfile.open(\"myfile.txt\",ios::in);\ninfile &gt;&gt; c;\ninfile.read(&amp;c,1);\ninfile.read(a,10);</pre>الـ <bdi dir=\"ltr\">infile&nbsp;&gt;&gt;&nbsp;c;</bdi> بتقرا character واحد، والـ <bdi dir=\"ltr\">infile.read(&amp;c,1);</bdi> طريقة تانية لقراية character واحد، والـ <bdi dir=\"ltr\">infile.read(a,10);</bdi> بتقرا 10 bytes.<br>والكتابة في <bdi dir=\"ltr\">C++</bdi> (slide 35):<pre>char c;\nchar a[100];\nfstream outfile;\noutfile.open(\"mynew.txt\",\n             ios::out);\n/* omitted initialization\n   of c and a */\noutfile &lt;&lt; c;\noutfile.write(&amp;c,1);\noutfile.write(a,10);</pre>",
      "في <bdi dir=\"ltr\">C++</bdi> (slides 32 و 35) الـ operator <code>&gt;&gt;</code> بيوصّل نفس المعلومة بس على مستوى أعلى: بما إن c متغير char، فمفهوم ضمنيًا إن 1 byte بس هيتنقل. والـ fstream في <bdi dir=\"ltr\">C++</bdi> فيها كمان الـ method اللي اسمها <b>read</b>، وهي المقابل لـ fread في C (والـ <b>write</b> المقابل لـ fwrite). والفتح للكتابة بيبقى:<pre>outfile.open(\"mynew.txt\",\n             ios::out);</pre>",
      "اكتشاف آخر الـ file (EOF) (slide 36):<br>• في C بنشوف الـ <code>fread</code> رجّعت <b>0</b> ولا لأ:<pre>int i;\ni = fread(&amp;c,1,1,infile);\n  (attempted to read)\nif (i==0)\n  (true if file has ended) …</pre>• في <bdi dir=\"ltr\">C++</bdi> بنشوف الـ <code>infile.fail()</code> بترجع true ولا لأ:<pre>infile &gt;&gt; c;\n  (attempted to read)\nif (infile.fail())\n  (true if file has ended) …</pre>• أو بدل كده بنشوف الـ <code>infile.eof()</code> بترجع true ولا لأ."
     ],
     "figH": {
      "fp-rw-args": "الـ Read والـ Write العامين، والـ arguments بتوع الـ fread والـ fwrite",
      "fp-read-sim": "قراية file في C و C++ لحد ما الـ file يخلص"
     }
    },
    {
     "h": "الـ methods اللي بنقرا بيها من الـ files (في C)",
     "pts": [
      "الـ slide 30 بتدي 4 methods للقراية من الـ files، ولكل واحدة اسمها المختصر والاستخدام والـ syntax ومثال (الجدول اللي فوق)."
     ],
     "figH": {
      "fp-read-methods": "الـ 4 طرق للقراية من file في C"
     }
    },
    {
     "h": "الـ logical names بتاعة الـ <bdi dir=\"ltr\">Standard I/O</bdi>",
     "pts": [
      "الـ streams دي مش محتاجة نفتحها ولا نقفلها في البرنامج (slide 37)."
     ]
    },
    {
     "h": "مثال: قراية employee records (بـ C)",
     "pts": [
      "المطلوب (slide 38): برنامج C يعرض محتوى file على الشاشة. والـ algorithm:<span class=\"ltr\">open the file for input → while there are characters/records, read one and write it to the screen → close the file</span>",
      "التعليقات اللي على الكود (slides 39 و 40):<br>• الـ <bdi dir=\"ltr\">struct&nbsp;employee</bdi>: بنعمل الـ employee struct.<br>• الـ <code>fopen(...)</code>: بنفتح الـ file اللي اسمه emp.txt.<br>• الـ <bdi dir=\"ltr\">if(my_file&nbsp;==&nbsp;NULL)</bdi>: بنختبر الـ file اتفتح ولا لأ.<br>• الـ <bdi dir=\"ltr\">while(!feof(my_file))</bdi>: بنستخدم while loop نقرا بيها من الـ file لحد آخره.<br>• جوه الـ loop: بنقرا من الـ file بـ fread، ونطبع على الشاشة بـ printf، ونقفل الـ while loop بـ }.<br>• الـ <bdi dir=\"ltr\">fclose(my_file);</bdi>: بنقفل الـ logical file.",
      "‡ نصيحة: الـ <code>while(!feof())</code> مش بتبقى true غير <i>بعد</i> ما قراية تفشل، فممكن آخر record يتطبع مرتين. والأأمن إنك تشيك على <bdi dir=\"ltr\">fread(...)&nbsp;==&nbsp;1</bdi>.<br>وكمان الكود اللي في الـ slides (39 و 40):<br>• بيطبع <code>%f</code> للـ salary وهي int (استخدم <code>%d</code> زي الكود اللي فوق)<br>• وفيه <code>\"</code> زيادة بعد emp.sal<br>• وبيكتب <code>==</code> على شكل <code>= =</code><br>• وبيستخدم <bdi dir=\"ltr\">void&nbsp;main()</bdi>، وبيخلص بـ <code>getch();</code>."
     ],
     "figH": {
      "fp-sample-run": "تشغيل البرنامج المثال: ليه الـ while(!feof) بتطبع آخر record مرتين"
     }
    },
    {
     "h": "الـ Full methods (slides 41 لـ 54)",
     "pts": [
      "الـ <b>Method (1) <code>writeC()</code></b> (slides 41 و 42): بتطلب من الـ user يدخل character واحد من الـ keyboard، وبعدين تكتبه في الـ physical file اللي اسمه alphabet.txt (بـ <code>getche()</code> وبعدين <code>fputc(ch,fp)</code>).",
      "الـ <b>Method (2) <code>readC()</code></b> (slides 43 و 44): بتقرا character واحد من alphabet.txt وتطبعه على الشاشة، بالكود:<pre>ch = fgetc(fp);\nputchar(ch);</pre>",
      "الـ <b>Method (3) <code>writeS()</code></b> (slides 45 و 46): بتطلب من الـ user يدخل strings من الـ keyboard لحد ما يدوس Enter على سطر فاضي، وكل string بتتكتب في std.txt (بـ <code>gets(string)</code>، وبتقف لما <bdi dir=\"ltr\">strlen(string)==0</bdi>، وإلا <bdi dir=\"ltr\">fputs(string,my_file)</bdi>).",
      "الـ <b>Method (4) <code>readS()</code></b> (slides 47 و 48، واسمها في الـ slide <code>read()</code>): بتقرا strings من std.txt وتطبعها (بـ <bdi dir=\"ltr\">fgets(string,80,my_file)</bdi>، وبتقف لما الـ <code>feof</code> يبقى مش صفر، وإلا <code>puts(string)</code>).",
      "الـ <b>Method (5) <code>writeASCII()</code></b> (slides 49 و 50): بتكتب جزء من جدول الـ ASCII (من character رقم 32 لحد 127) في ascii.txt باستخدام <code>fprintf</code>: سطر عناوين «Letter Decimal Hexadecimal»، وبعدين كل character بـ %c و %d و %x.",
      "الـ <b>Method (6) <code>readASCII()</code></b> (slides 51 لـ 53، واسمها في الـ slide <code>read()</code>): بتقرا ascii.txt تاني: سطر العناوين بـ <code>fgets</code> و <code>puts</code>، وبعدين كل سطر بـ:<span class=\"ltr\">fscanf(my_file,\"%c %d %x\",...)</span>لحد ما ترجع <code>EOF</code>، وبتطبع كل سطر بـ printf.",
      "الـ <b>Activity (1)</b> أو الـ <b>Quiz (1)</b> في slide 54: أعد كتابة كل أمثلة برامج C اللي فاتت، من slide 38 لحد slide 53، كبرامج <bdi dir=\"ltr\">C++</bdi>."
     ],
     "figH": {
      "fp-ascii": "جدول الـ ASCII اللي الـ writeASCII بتكتبه والـ readASCII بتقراه"
     }
    }
   ],
   "cards": [
    "مجموعة داتا متحطوطة على secondary storage (يعني non-volatile).",
    "الـ DS: داتا في الـ main memory. الـ FS: داتا في الـ secondary storage.",
    "الـ Logical: الـ programmer شايف الـ file إزاي. الـ Physical: الـ file متخزن إزاي على الـ disk.",
    "الـ Heap والـ indexing والـ hashing.",
    "تنظيم الـ tracks بالـ sectors أو بالـ blocks.",
    "الـ access time سريع، والـ space utilization كويس، يعني استغلال كويس للمساحة.",
    "الـ OS والـ DBMS.",
    "مجموعة bytes على الـ disk ليها physical name (A.txt)؛ بتستخدم مرة واحدة بس، وقت الـ open.",
    "الـ variable في البرنامج (زي fp أو infile) بيمثل channel للـ physical file؛ بيستخدم مرات كتير.",
    "يعمل file جديد أو يفضّي (truncate) الموجود، للـ input والـ output.",
    "يعمل file جديد أو يعمل append على الموجود، للـ output.",
    "الـ app: يعمل seek للآخر قبل <b>كل</b> write. الـ ate: بيبدأ وهو واقف في الآخر بس.",
    "في C: الـ fread بترجع 0. في <bdi dir=\"ltr\">C++</bdi>: الـ <code>infile.fail()</code> أو <code>infile.eof()</code> بترجع true.",
    "بيحرر الـ logical name، وبيعمل flush للـ buffer؛ ولو البرنامج وقع فجأة ممكن الداتا تضيع."
   ],
   "qa": [
    "الـ Physical file هو مجموعة bytes على الـ disk ليها physical name (A.txt)، وبتستخدم مرة واحدة وقت الـ opening.<br>والـ Logical file هو channel بيوصل البرنامج بالـ physical file، والـ logical name بتاعه variable في البرنامج (زي infile أو fp)، وبيستخدم مرات كتير في الـ open والـ read والـ write والـ append والـ close.",
    "لإنها الطريقة الوحيدة المناسبة لتخزين كمية معلومات كبيرة زي الصور والمزيكا والفيديو؛ والـ operating systems أكبر من إنها تتحمل كلها في الـ memory؛ والـ databases في كل حتة؛ وكمان عشان الـ backup والـ archiving.",
    "تجهيز/عمل format للـ storage media، وحجز مساحة التخزين والـ addressing، وإدارة الـ free space.",
    "الـ OS هيقفله في آخر التنفيذ، بس لو البرنامج وقع فجأة (terminated abnormally) الداتا اللي في الـ buffer ممكن تضيع.",
    "الحل:<pre>void writeC(){\n  FILE *fp;\n  fp = fopen(\"c:\\\\alphabet.txt\",\n             \"w\");\n  if(fp==NULL){\n    printf(\"Error in opening file\");\n    exit(1);\n  }\n  char ch;\n  ch = getche();\n  fputc(ch,fp);\n  fclose(fp);\n}</pre>‡ الـ slide كاتبة Printf و Exit بحروف capital، والـ C بتفرق بين الـ capital والـ small، فلازم يبقوا printf و exit.",
    "الحل:<pre>void read(){\n  FILE *my_file;\n  int result;\n  my_file=fopen(\"c:\\\\std.txt\",\"r\");\n  if(my_file==NULL){\n    printf(\"Error in opening file\");\n    exit(1);\n  }\n  char string[80];\n  while(1){\n    fgets(string,80,my_file);\n    result = feof(my_file);\n    if(result !=0) break;\n    puts(string);\n  }\n  fclose(my_file);\n}</pre>والـ slide بتسمي الـ method <code>read()</code> بدل <code>readS()</code>.",
    "الحل:<pre>void readC(){\n  FILE *fp;\n  fp = fopen(\"c:\\\\alphabet.txt\",\n             \"r\");\n  if(fp==NULL){\n    printf(\"Error in opening file\");\n    exit(1);\n  }\n  char ch;\n  ch = fgetc(fp);\n  putchar(ch);\n  fclose(fp);\n}</pre>",
    "الحل:<pre>void writeS(){\n  FILE *my_file;\n  my_file=fopen(\"c:\\\\std.txt\",\"w\");\n  if(my_file==NULL){\n    printf(\"Error in opening file\");\n    exit(1);\n  }\n  char string[80];\n  while(1){\n    gets(string);\n    if(strlen(string)==0) break;\n    fputs(string,my_file);\n  }\n  fclose(my_file);\n}</pre>‡ الـ <code>gets()</code> اتشالت من C11 عشان مبتقدرش تحدد طول الـ input، والاختيار الآمن هو <bdi dir=\"ltr\">fgets(string,80,stdin)</bdi>.",
    "الحل:<pre>void writeASCII(){\n  FILE *my_file;\n  char ch;\n  my_file=fopen(\"ascii.txt\",\"w\");\n  if(my_file==NULL){\n    printf(\"Error in opening file\");\n    exit(1);\n  }\n  fprintf(my_file,\n    \"Letter\\t Decimal \\t \"\n    \"Hexadecimal \\n\");\n  for(ch = 32; ch&lt;=127; ch++)\n    fprintf(my_file,\n      \"%c \\t%d \\t %x \\n\",\n      ch, ch, ch);\n  fclose(my_file);\n}</pre>‡ الـ slide ناقصها علامة \" في أول الـ format string التانية. وكمان لو الـ char كان signed، الشرط <bdi dir=\"ltr\">ch&lt;=127</bdi> هيفضل true على طول والـ loop مش هتخلص، فاستخدم counter نوعه int.",
    "الحل:<pre>void readASCII(){\n  FILE *my_file;\n  char string[80];\n  int ch, num, hex;\n  int result;\n  my_file=fopen(\"ascii.txt\",\"r\");\n  if(my_file==NULL){\n    printf(\"Error in opening file\");\n    exit(1);\n  }\n  fgets(string,80,my_file);\n  puts(string);\n  while(1){\n    result = fscanf(my_file,\n      \"%c %d %x\",ch,num,hex);\n    if(result==EOF) break;\n    printf(\"%c \\t%d \\t %x \\n\",\n      ch, num, hex);\n  }\n  fclose(my_file);\n}</pre>‡ الـ slide بتسميها <code>read()</code> وبتبعت ch و num و hex لـ fscanf، بس الـ fscanf محتاجة العناوين بتاعتهم (<bdi dir=\"ltr\">&amp;ch,&nbsp;&amp;num,&nbsp;&amp;hex</bdi>)، والـ %c محتاجة متغير نوعه char."
   ],
   "quiz": [
    [
     "دي نص الإجابة بس: الـ OS فعلاً من اللي بيديروا الـ files، بس الـ DBMS كمان بيدير files، فالإجابة الكاملة \"Both a and b\" (L1, File managers).",
     "دي نص الإجابة بس: الـ DBMS فعلاً بيدير files، بس الـ OS كمان بيديرها، فالإجابة الكاملة \"Both a and b\" (L1, File managers).",
     "الـ MIS ده information system، مش file manager.",
     "صح. الـ files بيديرها الـ OS والـ DBMS."
    ],
    [
     "صح. المحاضرة بتقول إن الـ file organization methods لازم توفر fast access time و good space utilization، يعني disk accesses قليلة ومساحة مهدرة قليلة (L1, File organization).",
     "تجهيز الـ storage media (الـ formatting) ده متحط تحت الـ file MANAGEMENT، مش من اللي الـ organization method لازم توفره (الـ fast access والـ good space use)، والمرجع <bdi dir=\"ltr\">(L1, File management)</bdi>.",
     "الـ allocating للـ storage space والـ addressing دي مهمة من مهام الـ file MANAGEMENT؛ الـ organization methods لازم توفر fast access time و good space utilization (L1).",
     "إدارة الـ free space دي تالت مهمة من مهام الـ file MANAGEMENT؛ الـ organization methods بنحكم عليها بالـ fast access time والـ good space utilization (L1)."
    ],
    [
     "مجموعة bytes متخزنة على disk ده تعريف الـ PHYSICAL file؛ الـ logical file هو القناة اللي البرنامج بيوصل بيها للـ physical file (L1, Physical vs logical file).",
     "صح. وبيتسمى بـ variable في البرنامج زي fp أو infile.",
     "اسم على الـ disk زي A.txt ده الـ physical name بتاع الـ physical file؛ الـ logical name هو variable في البرنامج زي fp أو infile (L1).",
     "المادة عمرها ما عرّفت الـ logical file إنه backup؛ هو القناة (variable في البرنامج) اللي بتربط البرنامج بالـ physical file (L1)."
    ],
    [
     "صح. الـ fopen بتاخد اسم الـ file والـ mode وبترجع <bdi dir=\"ltr\">FILE*</bdi>.",
     "الـ fopen محتاجة two arguments: اسم الـ file والـ mode string (<bdi dir=\"ltr\">\"r\",&nbsp;\"w\",&nbsp;\"a\"…</bdi>)؛ من غير الـ mode الـ file مش هيتفتح <bdi dir=\"ltr\">(L1, Opening files)</bdi>.",
     "الـ function بتاعة مكتبة C اسمها fopen مش open؛ والمادة بتكتبها كده:<span class=\"ltr\">outFile = fopen(\"A.txt\", \"w\")</span>وبترجع <bdi dir=\"ltr\">FILE* (L1, Opening files)</bdi>.",
     "غلط في كل حتة: الـ function اسمها fopen، وبترجع pointer يعني <bdi dir=\"ltr\">FILE*</bdi>، وبتاخد اسم الـ file والـ mode الاتنين <bdi dir=\"ltr\">(L1, Opening files)</bdi>."
    ],
    [
     "ده الـ <bdi dir=\"ltr\">mode \"w\"</bdi>: بيعمل <bdi dir=\"ltr\">create/truncate</bdi> للـ OUTPUT بس. الـ + بتضيف الـ input، فالـ <bdi dir=\"ltr\">\"w+\"</bdi> بيسمح بالقراية والكتابة مع بعض <bdi dir=\"ltr\">(L1, C modes)</bdi>.",
     "صح. الـ w+ معناه إنه يعمل file جديد أو يفضّي الموجود، للـ input والـ output.",
     "إنك تحتفظ بالمحتوى القديم وانت بتكتب ده \"a\" (append). الـ \"w+\" بيعمل truncate للـ file الموجود، فبيمسح محتواه (L1, C modes).",
     "الـ update مع الاحتفاظ بالمحتوى ده <bdi dir=\"ltr\">\"a+\"</bdi> (<bdi dir=\"ltr\">create/append</bdi> للـ input والـ output). الـ <bdi dir=\"ltr\">\"w+\"</bdi> بيعمل truncate، فالمحتوى القديم بيضيع <bdi dir=\"ltr\">(L1, C modes)</bdi>."
    ],
    [
     "الـ text mode هو الـ default لما مفيش b؛ لما تضيف b (زي rb و wb و ab و r+b) بتقلب على الـ binary mode (L1, C modes).",
     "مفيش حاجة اسمها \"big text\" mode؛ المعنى الوحيد لحرف b في الـ mode string هو binary (L1, C modes).",
     "صح. لما تضيف b بعد حرف الـ mode (زي rb و wb و ab و r+b) الـ file بيتفتح binary mode؛ والمقابل في <bdi dir=\"ltr\">C++</bdi> هو | <code>ios::binary</code> <bdi dir=\"ltr\">(L1, C modes)</bdi>.",
     "كلمة <bdi dir=\"ltr\">\"Blueprint\"</bdi> مش file mode أصلاً؛ الـ b في mode string زي <bdi dir=\"ltr\">\"rb\"</bdi> معناها <bdi dir=\"ltr\">binary mode (L1, C modes)</bdi>."
    ],
    [
     "الـ ofstream ده file stream للـ OUTPUT بس (الـ default بتاعه <code>ios::out</code>)، فمينفعش يتستخدم للـ input والـ output مع بعض <bdi dir=\"ltr\">(L1, C++ file streams)</bdi>.",
     "الـ ifstream ده file stream للـ INPUT بس (الـ default بتاعه <code>ios::in</code>)، فمبيكتبش؛ اللي بيعمل الاتنين هو <bdi dir=\"ltr\">fstream (L1, C++ file streams)</bdi>.",
     "الـ iostream ده الـ <bdi dir=\"ltr\">header/class</bdi> بتاع الـ <bdi dir=\"ltr\">console I/O</bdi> (زي cin و cout)؛ الـ file streams اللي بتعمل input و output جاية من <bdi dir=\"ltr\">fstream (L1, C++ file streams)</bdi>.",
     "صح. الـ fstream ينفع يتفتح للـ input والـ output مع بعض، مثلاً:<span class=\"ltr\">open(\"f.txt\", ios::in | ios::out)</span>الـ ifstream للـ input بس والـ ofstream للـ output بس <bdi dir=\"ltr\">(L1, Opening files)</bdi>."
    ],
    [
     "صح. الـ ifstream هو الـ input file stream، فلما متديهوش mode بيفتح بـ <code>ios::in</code> (قراية) <bdi dir=\"ltr\">(L1, C++ file streams)</bdi>.",
     "الـ <code>ios::out</code> ده الـ default بتاع ofstream (الـ output stream)؛ الـ ifstream معمول للـ input، فالـ default بتاعه <code>ios::in</code> <bdi dir=\"ltr\">(L1)</bdi>.",
     "الـ <code>ios::app</code> (يروح لآخر الـ file قبل كل write) ده output flag لازم تطلبه صراحة؛ مش default لأي stream، والـ ifstream الـ default بتاعه <code>ios::in</code> <bdi dir=\"ltr\">(L1)</bdi>.",
     "الـ <code>ios::trunc</code> (دايماً يعمل file جديد فاضي) ده output flag؛ ملوش معنى في القراية، والـ default بتاع ifstream هو <code>ios::in</code> <bdi dir=\"ltr\">(L1)</bdi>."
    ],
    [
     "صح. الـ origins هي <code>ios::beg</code> و<code>ios::cur</code> و<code>ios::end</code>. مفيش حاجة اسمها <code>ios::set</code>.",
     "الـ <code>ios::end</code> ده seek origin صحيح: الـ offset بيتحسب من آخر الـ file. اللي مش موجود هو <code>ios::set</code> <bdi dir=\"ltr\">(L1, Summary MCQ)</bdi>.",
     "الـ <code>ios::cur</code> ده seek origin صحيح: الـ offset بيتحسب من الـ position الحالي. اللي مش صحيح هو <code>ios::set</code> <bdi dir=\"ltr\">(L1, Summary MCQ)</bdi>.",
     "الـ <code>ios::beg</code> ده seek origin صحيح: الـ offset بيتحسب من أول الـ file. الـ <code>ios::set</code> ده مش موجود أصلاً <bdi dir=\"ltr\">(L1, Summary MCQ)</bdi>."
    ],
    [
     "إن fread ترجع 0 دي طريقة اكتشاف الـ end of file في C مش <bdi dir=\"ltr\">C++</bdi>؛ في <bdi dir=\"ltr\">C++</bdi> الـ <code>infile.fail()</code> أو <code>infile.eof()</code> بترجع <bdi dir=\"ltr\">true (L1, Reading and writing)</bdi>.",
     "صح. المحاضرة بتقول إن في <bdi dir=\"ltr\">C++</bdi> الـ end of file بيتعرف لما <code>infile.fail()</code> ترجع true، أو <code>infile.eof()</code> ترجع true؛ وفي C الـ fread بترجع <bdi dir=\"ltr\">0 (L1, Reading and writing)</bdi>.",
     "الـ <code>close()</code> بتحرر الـ logical name وبتعمل flush للـ buffer بس؛ مبتقولكش إنك وصلت للـ end of file. استخدم <code>infile.fail()</code> أو <code>infile.eof()</code> <bdi dir=\"ltr\">(L1)</bdi>.",
     "الـ cout بيكتب على الشاشة بس؛ مبيكتشفش أي حاجة. الـ EOF في <bdi dir=\"ltr\">C++</bdi> بيتعرف بـ <code>infile.fail()</code> أو <code>infile.eof()</code> <bdi dir=\"ltr\">(L1)</bdi>."
    ],
    [
     "الـ <code>fget()</code> مش function في مكتبة C؛ والـ function اللي بتقرا string هي:<span class=\"ltr\">fgets(str, n, fp)</span>والـ fgetc بتقرا character واحد <bdi dir=\"ltr\">(L1, Reading)</bdi>.",
     "صح. الـ <bdi dir=\"ltr\">fgets(str,&nbsp;n,&nbsp;fp)</bdi> بتقرا لحد n-1 characters وبتحط '\\0' في الآخر.",
     "الـ <code>fput()</code> مش standard function، وأي حاجة اسمها put بتكتب مش بتقرا؛ اللي بتقرا هي <code>fgets()</code> <bdi dir=\"ltr\">(L1)</bdi>.",
     "الـ <code>fputs()</code> بتكتب string في الـ file؛ السؤال عن قراية n−1 characters بالكتير، ودي <code>fgets()</code> <bdi dir=\"ltr\">(L1)</bdi>."
    ],
    [
     "الـ stdout ده الـ logical name في C للـ standard output (الشاشة)، مش الـ <bdi dir=\"ltr\">standard error (L1, Standard I/O names)</bdi>.",
     "الـ stdin ده الـ logical name في C للـ standard input (الـ keyboard)، مش الـ <bdi dir=\"ltr\">standard error (L1, Standard I/O names)</bdi>.",
     "صح. في جدول الـ <bdi dir=\"ltr\">standard I/O</bdi>، الـ standard error (الـ console أو الشاشة) اسمه stderr في C و cerr في <bdi dir=\"ltr\">C++ (L1, Standard I/O names)</bdi>.",
     "الـ cerr فعلاً standard error، بس ده الـ logical name في <bdi dir=\"ltr\">C++</bdi>؛ السؤال عن C، واسمه <bdi dir=\"ltr\">stderr (L1, Standard I/O names)</bdi>."
    ]
   ],
   "extra": [
    [
     "صح. الـ \"a\" بيفتح file موجود (أو يعمل واحد جديد) للـ output ويعمل append في الآخر.",
     "ده اللي \"w\" بيعمله: بيفضّي (truncate) الـ file الموجود قبل الكتابة.",
     "ده يبقى \"r+\" مع الكتابة من الأول. الـ \"a\" عمره ما بيكتب فوق الداتا الموجودة.",
     "الـ \"a\" ده output mode (create أو append)، فالـ 20 bytes هيتكتبوا في آخر الـ file. القراية بس ده الـ mode \"r\" (L1, C modes)."
    ],
    [
     "الـ <code>ios::in</code> لوحده input بس، يعني المقابل لـ <bdi dir=\"ltr\">\"r\"</bdi>. الـ <bdi dir=\"ltr\">\"r+\"</bdi> محتاج input و output، يعني:<span class=\"ltr\">ios::out | ios::in</span>المرجع: <bdi dir=\"ltr\">(L1, C mode ↔ C++ flags)</bdi>.",
     "صح. الـ \"r+\" بيفتح file موجود للـ input والـ output.",
     "لو زوّدت trunc يبقى \"w+\"، وده بيمسح المحتوى الموجود.",
     "الـ <bdi dir=\"ltr\">ios::out&nbsp;|&nbsp;ios::app</bdi> ده شكل <bdi dir=\"ltr\">C++</bdi> لـ <bdi dir=\"ltr\">\"a\"</bdi> (output بس مع append)، من غير input؛ الـ <bdi dir=\"ltr\">\"r+\"</bdi> هو <bdi dir=\"ltr\">ios::out&nbsp;|&nbsp;ios::in (L1, C mode ↔ C++ flags)</bdi>."
    ],
    [
     "الـ w+ بيعمل file جديد أو يفضّي الموجود، فكل الـ records الموجودة هتضيع.",
     "الـ \"a\" ده output بس، وكل write بتروح للآخر، فمش هتقدر تقرا ولا تكتب فوق records.",
     "صح. الـ r+ بيفتح file موجود للـ input والـ output، والـ b بتخليه binary. والمثال اللي في السلايدز بيستخدم الـ mode ده.",
     "الـ \"r\" ده input بس، فمش هتقدر تكتب فوق الـ records."
    ],
    [
     "حجم العنصر هو الـ argument التاني، <bdi dir=\"ltr\">sizeof(blk)</bdi>.",
     "الـ fread مفيهاش offset argument. تحديد المكان بيتعمل بالـ fseek.",
     "الـ logical file name هو الـ argument الرابع، fp.",
     "صح. الـ arguments هي: عنوان الـ variable، حجم العنصر، عدد العناصر، الـ logical file name."
    ],
    [
     "ده وصف <code>ios::app</code>. الـ <code>ios::ate</code> بيحطك في الآخر مرة واحدة بس، وقت ما الـ file يتفتح.",
     "صح. الـ <code>ios::ate</code> = بيبدأ وهو واقف في الآخر؛ الـ <code>ios::app</code> = يعمل seek للآخر قبل كل write."
    ],
    [
     "صح. الـ logical file هو الـ variable اللي في البرنامج (الـ channel)؛ والـ physical file هو الاسم اللي على الـ disk.",
     "معكوسة. الـ physical name هو الاسم المتخزن على الـ disk.",
     "الـ outfile ده variable في البرنامج، يبقى logical name.",
     "الـ <code>ios::out</code> ده الـ opening mode (output)، مش اسم؛ الـ logical name هو outfile والـ physical name هو <bdi dir=\"ltr\">\"myfile.txt\" (L1, Opening files)</bdi>."
    ],
    [
     "الـ Heap طريقة LOGICAL organization (هي والـ indexing والـ hashing)؛ الطرق الـ physical بتنظم الـ tracks بالـ sectors أو بالـ blocks (L1).",
     "صح. الطرق الـ physical بتنظم الـ tracks بالـ sectors أو بالـ blocks.",
     "الـ Indexing طريقة LOGICAL organization؛ الـ physical organization بتتكلم عن الـ tracks المتنظمة بالـ sectors أو بالـ blocks (L1).",
     "الـ Hashing طريقة LOGICAL organization (هي والـ heap والـ indexing)؛ الطرق الـ physical بتنظم الـ tracks بالـ sectors أو بالـ blocks (L1)."
    ],
    [
     "أول fread بتقرا record 1 عادي؛ مفيش حاجة بتتنط.",
     "الـ feof فعلًا بتبقى true أول ما قراية توصل للآخر، فالـ loop بتخلص.",
     "صح. الـ feof مش بتبقى true غير <b>بعد</b> ما قراية تفشل، فبيحصل iteration زيادة بيطبع المحتوى القديم بتاع emp تاني. الأأمن إنك تشيك على <bdi dir=\"ltr\">fread(...)&nbsp;==&nbsp;1</bdi>.",
     "في آخر الـ file الـ fread بترجع 0 (عدد الـ elements اللي اتقرت)، مش 1. الـ 0 ده هو الـ EOF check اللي تعتمد عليه في C (L1, Reading and writing)."
    ],
    [
     "السلايدز بتقول إن الـ bytes مش بتتبعت واحدة واحدة.",
     "صح. الـ bytes بتتجمع في buffer وتتبعت كـ block، وعشان كده لو البرنامج وقع فجأة قبل الـ close ممكن الداتا تضيع."
    ],
    [
     "الـ cout ده الـ standard output في <bdi dir=\"ltr\">C++</bdi>، ومتوصل بالـ console أو الشاشة، مش الـ <bdi dir=\"ltr\">keyboard (L1, Standard I/O names)</bdi>.",
     "الـ cerr ده الـ standard error في <bdi dir=\"ltr\">C++</bdi>، وبرضه متوصل بالـ console أو الشاشة؛ الـ keyboard هو الـ standard input يعني <bdi dir=\"ltr\">cin (L1, Standard I/O names)</bdi>.",
     "الـ stdin ده الاسم بتاع C للـ standard input، مش بتاع <bdi dir=\"ltr\">C++</bdi>.",
     "صح. الـ standard input (الكيبورد) اسمه stdin في C وcin في <bdi dir=\"ltr\">C++</bdi>."
    ],
    [
     "الـ data structures بتتعامل مع الداتا اللي في الـ main memory، مش الـ secondary storage.",
     "الـ file managers (الـ OS والـ DBMS) هي system software بتدير الـ files، لكن اللي بيتعامل مع الداتا على الـ secondary storage اسمه file structures.",
     "صح. الـ file structures بتتعامل مع الداتا اللي على الـ secondary storage، والـ data structures مع الداتا اللي في الـ main memory.",
     "الـ main memory هي المكان اللي الـ data structures بتحط فيه الداتا، يعني مستوى تخزين مش نوع structure."
    ],
    [
     "صح. الاتنين فيهم تمثيل للداتا وعمليات للوصول ليها، والفرق بس في مكان الداتا: الـ main memory ولا الـ secondary storage.",
     "غلط، الاتنين فيهم الجزئين دول، والفرق الوحيد إن الـ data structures في الـ main memory والـ file structures على الـ secondary storage."
    ],
    [
     "الـ RAM بتبقى volatile وهي المكان اللي الداتا بتتعالج فيه، لكن الـ file بيتحط على secondary storage من النوع الـ non-volatile.",
     "صح. الـ file مجموعة داتا متحطة على secondary storage من النوع الـ non-volatile زي الـ hard disk أو الـ tape أو الـ optical media.",
     "الـ buffer مكان في الـ memory الـ bytes بتتجمع فيه قبل ما تتبعت block، مش المكان اللي الـ file بيتحفظ فيه.",
     "الـ logical file قناة بين البرنامج والـ physical file، مش المكان اللي الداتا متخزنة فيه."
    ],
    [
     "دي صفات الـ main memory (RAM) اللي الداتا بتتعالج فيها.",
     "الـ secondary storage بطيء و stable، مش سريع و volatile.",
     "الـ secondary storage كبير ورخيص، أما صغير وغالي فدي صفات الـ main memory.",
     "صح. الـ secondary storage هو اللي الداتا بتتخزن عليه، وهو بطيء وكبير ورخيص و stable."
    ],
    [
     "الـ physical structure هو الـ file متخزن إزاي فعلًا على الـ secondary storage.",
     "صح. الـ logical structure هو شكل الـ file عند الـ programmer، والـ physical structure هو متخزن إزاي.",
     "الـ file organization هي الطرق اللي بننظم بيها الـ files (زي الـ heap والـ indexing والـ hashing والـ sectors والـ blocks).",
     "الـ file management هي عمل format للـ media وحجز المساحة وإدارة الـ free space."
    ],
    [
     "صح. طرق الـ logical organization هي الـ heap والـ indexing والـ hashing.",
     "طرق الـ physical organization بتنظم الـ tracks بالـ sectors أو بالـ blocks.",
     "الـ file management فيها الـ format وحجز المساحة والـ addressing وإدارة الـ free space.",
     "الـ access في المحاضرة يا sequential يا direct، أما الـ hashing فمذكور كطريقة organization."
    ],
    [
     "دي مهمة من مهام الـ file management.",
     "دي مهمة من مهام الـ file management.",
     "دي مهمة من مهام الـ file management.",
     "صح. ده المطلوب من طرق الـ file organization، مش مهمة من مهام الـ file management."
    ],
    [
     "غلط، الـ physical name بيتستخدم مرة واحدة بس وقت الفتح، والقراية والكتابة بتستخدم الـ logical name.",
     "صح. الـ physical name بيتستخدم مرة وقت الفتح، وبعد كده البرنامج بيستخدم الـ logical name مرات كتير."
    ],
    [
     "القراية بتستخدم logical name مربوط أصلًا بالـ physical file.",
     "صح. الـ logical name (زي outfile) بيترتبط بالـ physical file (زي myfile.txt) وقت فتح الـ file.",
     "الـ closing بيعمل العكس، بيفضّي الـ logical name عشان يتربط بـ physical file تاني.",
     "الـ declaration بيعمل الـ logical name بس، ولسه مش مربوط بأي file."
    ],
    [
     "الـ FILE ده الـ type بتاع C للـ logical name، مش الـ class بتاعة <bdi dir=\"ltr\">C++</bdi>.",
     "الـ ios هي الـ class اللي فيها الـ constants اللي بنعمل منها الـ mode زي <code>ios::in</code>.",
     "صح. في <bdi dir=\"ltr\">C++</bdi> الـ logical name بيبقى object من الـ class اللي اسمها fstream.",
     "الـ stdout هو الـ logical name بتاع الـ standard output في C، مش class."
    ],
    [
     "الـ logical name هو fp، الـ variable اللي بياخد نتيجة fopen.",
     "الـ physical file هو <bdi dir=\"ltr\">\"data.txt\"</bdi>.",
     "الـ method هي fopen.",
     "صح. الـ argument التاني هو الـ mode، والـ <bdi dir=\"ltr\">\"a\"</bdi> بيعمل file جديد أو يعمل append على الموجود للـ output."
    ],
    [
     "الـ 350 تطلع لو الـ mode كان <bdi dir=\"ltr\">\"a\"</bdi> (append)، لكن <bdi dir=\"ltr\">\"w\"</bdi> بيمسح المحتوى القديم.",
     "صح. الـ <bdi dir=\"ltr\">\"w\"</bdi> بيعمل truncate للـ file الموجود، فبيفضل الـ 50 byte الجداد بس.",
     "الـ 300 معناها إن الحجم القديم فضل والـ 50 الأولانيين اتكتب عليهم زي <bdi dir=\"ltr\">\"r+\"</bdi>، لكن <bdi dir=\"ltr\">\"w\"</bdi> بيعمل truncate.",
     "الـ file بيتفضّى الأول، بس الـ 50 byte اللي اتكتبوا بعد كده بيفضلوا فيه."
    ],
    [
     "الـ <bdi dir=\"ltr\">out&nbsp;|&nbsp;app</bdi> ده الـ mode <bdi dir=\"ltr\">\"a\"</bdi> (append للـ output بس).",
     "ده الـ mode <bdi dir=\"ltr\">\"w+\"</bdi>.",
     "صح. الـ <bdi dir=\"ltr\">\"a+\"</bdi> بيساوي out و in و app، يعني create أو append للـ input والـ output.",
     "الـ <code>ios::in</code> لوحده هو الـ mode <bdi dir=\"ltr\">\"r\"</bdi>."
    ],
    [
     "صح. الـ <bdi dir=\"ltr\">\"w\"</bdi> بيساوي out و trunc، والـ b بتزود binary.",
     "ده الـ mode <bdi dir=\"ltr\">\"rb\"</bdi>.",
     "ده الـ mode <bdi dir=\"ltr\">\"ab\"</bdi>.",
     "ده الـ mode <bdi dir=\"ltr\">\"r+b\"</bdi>."
    ],
    [
     "غلط، الـ argument التاني في <bdi dir=\"ltr\">C++</bdi> بيبقى integer معمول بـ bitwise OR بين constants الـ ios، أما الـ strings زي <bdi dir=\"ltr\">\"w\"</bdi> فدي modes الـ fopen في C.",
     "صح. هو integer قيمته بتتعمل بـ bitwise OR بين constants متعرّفة في الـ class اللي اسمها ios، زي <code>ios::out</code>."
    ],
    [
     "صح. الـ closing بيفضّي الـ logical name عشان يتستخدم مع physical file تاني، زي ما تقفل التليفون بعد المكالمة.",
     "الـ closing مش بيمسح حاجة، والـ physical file بيفضل على الـ disk.",
     "الـ truncate بيعمله الـ mode <bdi dir=\"ltr\">\"w\"</bdi> أو <code>ios::trunc</code> وقت الفتح، مش الـ closing.",
     "الربط بيحصل وقت الفتح، والـ closing بيشيله."
    ],
    [
     "صح. الـ bytes بتستنى في buffer وتتبعت block، فلو البرنامج وقع ممكن الداتا اللي في الـ buffer تضيع.",
     "غلط، المحاضرة بتقول كده بالظبط: الـ OS بيقفله في الآخر، بس لو البرنامج وقع ممكن الداتا تضيع."
    ],
    [
     "ده الـ Source_file.",
     "ده الـ Size.",
     "صح. الـ Destination_addr هو أول عنوان في الـ memory block اللي عايزين نقرا الداتا فيه.",
     "الـ Read بتشتغل بالـ logical name، والـ Destination_addr عنوان في الـ memory مش اسم file."
    ],
    [
     "العنوان هو أول argument، يعني a.",
     "عدد العناصر هو الـ argument التالت، يعني 10.",
     "الـ logical file name هو الـ argument الرابع، يعني infile.",
     "صح. الـ argument التاني هو حجم العنصر، والـ char بياخد 1 byte فبيبقى 1."
    ],
    [
     "صح. الـ fread (File Read) بتقرا record، زي ما في المثال بتاع emp.",
     "الـ fgetc (File Get Character) بتقرا character واحد.",
     "الـ fgets (File Get String) بتقرا string.",
     "الـ fscanf (File Scan Format) بتقرا formatted text."
    ],
    [
     "الـ File Get String ده الـ fgets.",
     "الـ File Get Character ده الـ fgetc.",
     "صح. الـ fscanf يعني File Scan Format، وبتقرا formatted text من الـ file.",
     "الـ File Read ده الـ fread."
    ],
    [
     "صح. لو الـ fread رجّعت 0 بعد محاولة القراية يبقى الـ file خلص.",
     "غلط، دي طريقة C في slide 36، وطريقة <bdi dir=\"ltr\">C++</bdi> هي <code>infile.fail()</code> أو <code>infile.eof()</code>."
    ],
    [
     "غلط، الـ operator <bdi dir=\"ltr\">&gt;&gt;</bdi> شغال بمستوى أعلى، وبما إن c نوعه char فمفهوم إنه byte واحد بس.",
     "صح. عشان c نوعه char فالـ <bdi dir=\"ltr\">&gt;&gt;</bdi> بينقل 1 byte لوحده، وعدد الـ bytes بنكتبه بس مع read أو fread."
    ],
    [
     "غلط، الـ standard input والـ output والـ error مش محتاجين open ولا close في البرنامج.",
     "صح. الـ streams دي مش محتاجة open ولا close، وهي:<span class=\"ltr\">stdout/cout, stdin/cin, stderr/cerr</span>"
    ],
    [
     "صح. الـ fopen بترجع NULL لو الـ file مافتحش، فالبرنامج يطبع error ويخرج.",
     "نهاية الـ file بنختبرها بالـ feof جوه الـ while.",
     "ده الاختبار الأأمن إن الـ fread ترجّع 1، مش اختبار الـ NULL.",
     "تفضية الـ logical name بتحصل بالـ fclose."
    ],
    [
     "الـ putchar بتطبع الـ character على الشاشة، ومستخدمة في readC.",
     "صح. الـ writeC بتاخد الـ character بـ getche وبتكتبه بـ fputc.",
     "الـ fputs بتكتب strings، ومستخدمة في writeS.",
     "الـ fprintf بتكتب formatted text، ومستخدمة في writeASCII."
    ],
    [
     "الـ 0 ده اللي الـ fread بترجّعه في نهاية الـ file، مش الـ fscanf في الـ method دي.",
     "الـ NULL ده اللي الـ fopen بترجّعه لو الـ file مافتحش.",
     "الـ 1 معناه قراية ناجحة عادي، والـ loop بيقف عند EOF.",
     "صح. الـ loop بيقف لما الـ result يساوي EOF."
    ],
    [
     "صح. في رسمة slide 20 برنامج بيوصل لـ b.txt وبرنامج تاني بيوصل لـ aa.txt، والاتنين بـ logical name اسمه infile.",
     "غلط، رسمة slide 20 بتوضح كده بالظبط: برنامجين كل واحد عنده infile خاص بيه، واحد لـ b.txt والتاني لـ aa.txt."
    ]
   ]
  },
  "2": {
   "notes": [
    {
     "h": "أجهزة الـ Secondary storage",
     "pts": [
      "الـ secondary storage مختلف عن الـ main memory، فلازم نفهم <b>هو بيشتغل إزاي عشان نعمل file design كويس</b>. وفيه نوعين أساسيين من الـ secondary storage:<br>(1) الـ Direct Access Storage Devices (<b>DASD</b>)<br>(2) الـ Serial Access Storage Devices (<b>SASD</b>)",
      "الـ <b>DASD</b> (Direct Access Storage Devices):<br>• الـ <b>magnetic disks</b> زي الـ hard disk والـ floppy disk.<br>• الـ <b>optical disks</b>، وهما:<span class=\"ltr\">CD-ROM (Compact Disk – Read Only Memory), CD-R (Compact Disk – Recordable), CD-RW (Compact Disk – ReWritable), DVD (Digital Video Disk)</span>",
      "الـ <b>SASD</b> (Serial Access Storage Devices): الـ <b>magnetic tape</b>."
     ],
     "figH": {
      "fp-storage-types": "الـ DASD ولا الـ SASD؟ صنّف أجهزة الـ secondary storage"
     }
    },
    {
     "h": "مكونات الـ Disk",
     "pts": [
      "ممكن نقول <b>disks</b> أو <b>HDD</b> ونقصد بيها الـ hard disks. والـ components المهمة في الـ disk هي:<br>(1) الـ platters<br>(2) الـ <bdi dir=\"ltr\">read/write heads</bdi><br>(3) الـ arm assembly<br>(4) الـ spindle<br>(5) الـ arms",
      "رسمة (slide 5، الـ hard disk من جوه ومن بره): فيها الـ drive من غير الغطا، وعليه labels للأجزاء دي:<span class=\"ltr\">base casting, spindle, slider (and head), actuator arm, actuator axis, actuator, platters, cover mounting holes (cover not shown), case mounting holes, ribbon cable (attaches heads to logic board), SCSI interface connector, jumper pins, jumper, power connector, tape seal</span>",
      "رسمة (slides 6 و 16 و 19، وفيها drive مفتوح): فيه أسهم بتشاور على الـ <b>platters</b> والـ <b>spindle</b> والـ <b><bdi dir=\"ltr\">read/write heads</bdi></b> والـ <b>arm</b> والـ <b>arm assembly</b>.",
      "<b>(1) الـ Platter</b>: هو الـ <b>disk الدايرية</b> اللي الداتا الـ magnetic بتتخزن عليها جوه الـ hard disk drive. وممكن يخزن معلومات على <b>الوشين (surfaces)</b> لـ platter واحد أو أكتر؛ وكل الـ surfaces فيها <b>نفس الـ components في نفس المكان</b>، والـ platters متصممة عشان تسهّل <b>تخزين الداتا واسترجاعها</b>.<br>• كل platter متقسم لدواير جوه بعض اسمها <b>tracks</b>: فيه آلاف الـ tracks في كل platter، وشكلها زي الحلقات، والمعلومات بتتخزن في tracks ورا بعض على سطح الـ disk.<br>• وكل track متقسم لعدد من الـ <b>sectors</b>."
     ]
    },
    {
     "h": "تقسيم الـ platter: الـ tracks والـ sectors والـ clusters والـ cylinders",
     "pts": [
      "رسمة (slides 8 و 15 و 18، وفيها disk drive فيه 4 platters و 8 surfaces): منظر من الجنب للـ platters على الـ <b>spindle</b>؛ وفيه <b><bdi dir=\"ltr\">read/write head</bdi></b> على كل surface من الـ 8، وكل الـ heads متشالة على الـ <b>boom</b> اللي بيتحرك لجوه ولبره (سهمين). وفي slide 8 بس فيه كمان منظر من فوق: حلقة مكتوب عليها <b>Track</b>، ومعاها <b>Track 0</b> و <b>Track 1</b>.",
      "رسمة (slide 9): فيها platters فوق بعض؛ وعلى الـ platter اللي فوق فيه حلقة مكتوب عليها <b>Track</b>، وحتة صغيرة من الحلقة دي مكتوب عليها <b>Sector</b>.",
      "مثال (slide 10): فيه platter عليه 1000 track، وكل track فيه 33 sector. الـ track capacity بتساوي عدد الـ sectors في الـ track مضروب في الـ bytes في الـ sector:<span class=\"ltr\">33 × 512 = <b>16,896 bytes</b></span>",
      "الـ <b>sector</b> هو <b>أصغر جزء ليه address</b> في الـ disk، وغالبًا حجمه <b>512 bytes</b>.",
      "فيه طريقة تانية نشوف بيها تنظيم الـ sectors، وهي اللي الـ <b>OS file manager</b> ماشي بيها: بيشوف الـ file كأنه سلسلة من <b>clusters</b> من الـ sectors. والـ <b>cluster</b> هو عدد ثابت من الـ <b>sectors اللي ورا بعض</b> (contiguous).",
      "مثال (slide 11): حجم الـ sector بـ 512 bytes والـ cluster فيه 3 sectors، يبقى حجم الـ cluster هو:<span class=\"ltr\">3 × 512 = <b>1536 bytes</b></span>والـ slide فيها رسمتين:<br>• رسمة لـ disk على سطحه اللي فوق حتة غامقة صغيرة من حلقة مكتوب عليها <bdi dir=\"ltr\">\"Sector\"</bdi>، وحتة غامقة أطول مكتوب عليها <bdi dir=\"ltr\">\"Cluster of 3 Sectors\"</bdi>.<br>• ورسمة لـ 4 platters فوق بعض، وعلى الـ platter اللي فوق حتة صفرا صغيرة مكتوب عليها <bdi dir=\"ltr\">\"Cluster\"</bdi>.",
      "رسمة (slide 12): سطح disk فيه tracks دواير جوه بعض.<br>• حرف <b>A</b> هو الـ track (حلقة واحدة).<br>• حرف <b>B</b> هو الـ geometrical sector (شريحة زي حتة الكيكة معدية على كل الـ tracks).<br>• حرف <b>C</b> هو الـ track sector (جزء الشريحة اللي على track واحد).<br>• حرف <b>D</b> هو الـ cluster (sectors جنب بعض على نفس الـ track).",
      "الـ <b>cylinder</b> هو مجموعة الـ tracks اللي فوق وتحت بعض بالظبط. كل الداتا اللي على cylinder واحد تتقري <b>من غير ما الـ arm يتحرك</b>. عدد الـ cylinders بيساوي عدد الـ tracks في كل surface.",
      "رسمة (slide 13، الـ cylinder): فيها 4 platters فوق بعض، ونفس الحلقة الصفرا متعلّمة على كل platter، ومكتوب عليها <b>Cylinder</b>.",
      "يعني الـ platter ليه 4 مكونات: الـ <b>sector</b> والـ <b>cluster</b> والـ <b>track</b> والـ <b>cylinder</b> (رسمة slide 14 فيها 4 مجموعات platters، وكل مجموعة متعلّم فيها واحد منهم)."
     ],
     "figH": {
      "fp-platter-parts": "الـ track والـ geometrical sector والـ track sector والـ cluster والـ cylinder على الـ platter"
     }
    },
    {
     "h": "الـ <bdi dir=\"ltr\">read/write heads</bdi> والـ arm assembly والـ spindle والـ arms",
     "pts": [
      "<b>(2) الـ <bdi dir=\"ltr\">Read/write heads</bdi></b>: هي الجزء الصغير في الـ disk اللي بيتحرك فوق الـ platter. الـ heads بتطير فوق سطح الـ platter بمسافة ممكن توصل لـ <b>3 nanometers</b> بس. والـ <bdi dir=\"ltr\">read/write head</bdi> <b>بيروح للـ track اللي فيه الداتا</b> اللي هتتنقل. وكل surface ليه الـ <bdi dir=\"ltr\">read/write head</bdi> بتاعه.",
      "<b>(3) الـ Arm assembly</b>: مجموعة components جوه الـ hard disk فيها الـ arms، والـ arms دي شايلة الـ <bdi dir=\"ltr\">read/write heads</bdi>. ودوره إنه <b>يقرا ويكتب المعلومات</b> من مجموعة platters متغطية بطبقة magnetic رفيعة. ولو الـ arm assembly وقف عن الشغل، الـ drive كله بيبوظ.<br>ولما نقرا byte معين، الـ OS بيلاقي الـ platter والـ track والـ sector الصح، ويقرا <b>الـ sector كله في buffer</b> (مكان مخصوص في الـ memory)، وبعدين يلاقي الـ byte المطلوب جوه الـ buffer ده.",
      "<b>(4) الـ Spindle</b> بيمسك الـ platters في <b>مكان ثابت</b>، ومع <b>مسافة كفاية للـ <bdi dir=\"ltr\">read/write arms</bdi></b> عشان توصل للداتا اللي على الـ disks، و<b>بيلفّها</b>، فيجيب الـ sector تحت الـ head.",
      "<b>(5) الـ Arms</b> بتشيل الـ heads وتوجهها وتحركها. تحريك الـ arm اسمه <b>seeking</b>، وده غالبًا <b>أبطأ</b> جزء.",
      "رسمة (slide 20): فيها 3 <b>platters</b> على <b>spindle</b> واحد، وفيه سهم للـ <b>rotation</b>. وكل platter عليه حلقة متقسمة لحتت صغيرة: الحلقة اللي على الـ platter اللي فوق اسمها <b>track t</b>، وحتة واحدة من الحلقة (على الـ platter اللي في النص) اسمها <b>sector s</b>؛ ونفس الـ track على كل الـ platters، متوصلة بخطوط متقطعة، هي الـ <b>cylinder c</b>. وكل platter عليه <b>read-write head</b> (مربع غامق) في آخر <b>arm</b>، وكل الـ arms متثبتة في الـ <b>arm assembly</b>."
     ],
     "figH": {
      "fp-disk-parts": "مكونات الـ hard disk واحد ورا التاني (slide 20)"
     }
    },
    {
     "h": "قوانين الـ Capacity",
     "figH": {
      "fp-capacity": "حاسبة الـ capacity: الـ sector والـ cluster والـ track والـ cylinder والـ drive"
     }
    },
    {
     "h": "مسألة محلولة (سلايدز <bdi dir=\"ltr\">22–26</bdi>)",
     "pts": [
      "المعطيات:<br>• فيه 90,000 record طولهم ثابت 256 B.<br>• الـ sector فيه 512 B.<br>• الـ track فيه 60 sectors.<br>• الـ cylinder height هو 14 tracks.<br>• كل surface فيه 5000 tracks.<br>• الـ cluster فيه 4 sectors.",
      "• عدد الـ platters هو<span class=\"ltr\">14/2 = <b>7</b></span>• وعدد الـ sides هو <b>14</b>.<br>• وحجم الـ track هو<span class=\"ltr\">60×512 = <b>30,720 B</b></span>• وعدد الـ cylinders هو <b>5000</b>.",
      "• حجم الـ cylinder هو<span class=\"ltr\">14 × 30,720 = <b>430,080 B</b></span>• وعدد الـ sectors في الـ cylinder هو<span class=\"ltr\">430,080/512 = <b>840</b></span>",
      "• حجم الـ file هو<span class=\"ltr\">90,000 × 256 = <b>23,040,000 B</b></span>• وعدد الـ records في الـ sector هو<span class=\"ltr\">512/256 = <b>2</b></span>• وعدد الـ records في الـ track هو<span class=\"ltr\">30,720/256 = <b>120</b></span>• وعدد الـ records في الـ cylinder هو<span class=\"ltr\">430,080/256 = <b>1680</b></span>",
      "• الـ sectors اللي الـ file محتاجها هي<span class=\"ltr\">23,040,000/512 = <b>45,000</b></span>• والـ tracks هي<span class=\"ltr\">23,040,000/30,720 = <b>750</b></span>• والـ cylinders هي<span class=\"ltr\">23,040,000/430,080 = <b>53.57</b></span>وده معناه 54 cylinder كاملين (‡).",
      "الـ capacity بتاعة الـ drive هي<span class=\"ltr\">5000 × 430,080 = <b>2,150,400,000 B</b></span>"
     ],
     "figH": {
      "fp-worked-problem": "المسألة المحلولة خطوة خطوة: الـ file محتاج قد إيه من الـ disk"
     }
    },
    {
     "h": "تنظيم الـ tracks بالـ sectors مقابل بالـ blocks",
     "pts": [
      "<b>بالـ sectors</b>: بيستخدمها الـ <b>OS</b>.<br>وفيها <b>access بطيء</b> أو <b>fragmentation</b> لما نتعامل مع file فيه records.<br>والـ fragmentation هو مساحة بتضيع جوه الـ sector، عشان الـ records مش جاية مظبوطة عليه (مثلًا الـ sector حجمه 512 B والـ record حجمه 300 B).<br>وبعض الـ OSs بتسمح للـ <b>system administrator إنه يستخدم clusters</b>.",
      "<b>بالـ blocks</b>: بيستخدمها الـ <b>DBMS</b>. الـ tracks ممكن تتقسم لـ <b>blocks (pages) الـ user هو اللي بيحددها</b> بدل الـ sectors. والـ block غالبًا بيتنظم بحيث يبقى فيه <b>عدد صحيح من الـ logical records</b>.",
      "الـ <b>Blocking factor</b> هو عدد الـ records اللي متخزنة في كل block. مفيش internal fragmentation ومفيش record بيتقسم على 2 blocks.",
      "في الـ block addressing، كل block فيه داتا بيبقى معاه <b>sub-block</b> واحد أو أكتر فيهم معلومات زيادة عن الـ block. والـ block عادةً فيه:<br>• الـ <b>count sub-block</b>: عدد الـ bytes في الـ block.<br>• الـ <b>key sub-block</b> (اختياري): فيه الـ key بتاع آخر record في الـ data sub-block، عشان الـ disk controller يقدر يدوّر على key من غير ما يحمّل الـ block في الـ main memory.<br>• الـ <b>data sub-block</b>: فيه الـ data records.",
      "رسمة (slide 29، الـ sub-blocks): فيها block واحد مترسوم كقوس من track، ومتكون من <b>key sub-block</b> و <b>count sub-block</b> والـ <b>data sub-block</b>، وبعده <b>gap</b> قبل الـ block اللي بعده.",
      "رسمة (slide 30، الـ pages والـ blocks): سطح disk والـ tracks اللي عليه متقطعة لـ sectors وبينها gaps. وتحتها track واحد مترسوم كصف:<span class=\"ltr\">sector 1, gap, sector 2, gap, sector 3, gap, sector 4, gap, …</span>وفيه قوس بيوضح إن <b>الـ <bdi dir=\"ltr\">page/block</bdi> الواحد بيساوي 4 sectors</b>."
     ],
     "figH": {
      "fp-sectors-blocks": "الـ sectors والـ blocks والـ sub-blocks: الـ track بيتنظم إزاي"
     }
    },
    {
     "h": "الـ Non-data overhead",
     "pts": [
      "مساحة مستخدمة لحاجات غير الداتا.",
      "في التنظيم بالـ sectors: الـ sector address والـ track address والـ condition (هل هو بايظ؟) في أول كل sector، وكمان الـ gaps اللي بين الـ sectors.",
      "في التنظيم بالـ blocks: الـ sub-blocks والـ inter-block gaps، فبيبقى فيه non-data overhead <b>أكتر</b> من الـ sector addressing.",
      "<b>تمرين</b> (slides <bdi dir=\"ltr\">32–34</bdi>): عندنا disk بيتعمل له <b>block addressing</b>، حجم الـ track فيه 20,000 B، والـ non-data overhead لكل block بـ 300 B، والـ record حجمه 100 B. كام record ممكن يتخزن في الـ track لو الـ blocking factor بـ (a) 10 أو (b) 60؟<br>لو الـ BF بـ 10:<span class=\"ltr\">data sub-block = 1000; block = 1000 + 300 = 1300; ⌊20,000/1300⌋ = ⌊15.38⌋ = 15 blocks</span>يعني <b><bdi dir=\"ltr\">150 records/track</bdi></b>.<br>ولو الـ BF بـ 60:<span class=\"ltr\">data sub-block = 6000; block = 6000 + 300 = 6300; ⌊20,000/6300⌋ = ⌊3.17⌋ = 3 blocks</span>يعني <b><bdi dir=\"ltr\">180 records/track</bdi></b>."
     ],
     "figH": {
      "fp-records-track": "عدد الـ records في الـ track مع الـ blocking factor والـ non-data overhead"
     }
    },
    {
     "h": "تكلفة الـ disk access",
     "pts": [
      "الوقت اللي بناخده عشان نوصل لـ sector في track على surface بيتقسم لـ <b>3 أجزاء</b>: الـ <b>seek time</b> والـ <b>rotational delay</b> والـ <b>transfer time</b>.",
      "رسمة (slide 35): فيها disk والـ arm ماددة فوقه. والـ labels بتوضح الـ <b>seek time</b> (الـ arm وهي رايحة للـ track)، والـ <b>rotational latency</b> (الـ disk وهو بيلف لحد ما الـ sector ييجي عند الـ head)، والـ <b>transmission time</b> (الـ sector وهو بيعدي تحت الـ head).",
      "الـ <b>Seek time</b>: الوقت اللي الـ arm محتاجه عشان يروح للـ cylinder الصح. وده <b>أكبر</b> تكلفة. والقيم المعتادة:<br>• حوالي 5 ms عشان ينقل من track للي جنبه (track-to-track).<br>• وأقصاه 50 ms (من أجوّا track لأبرّا track).<br>• وفي المتوسط 30 ms (من track عشوائي لـ track عشوائي تاني).",
      "الـ <b>Rotational delay (latency)</b>: الوقت اللي الـ disk محتاجه عشان يلف لحد ما الـ sector اللي عايزينه ييجي تحت الـ <bdi dir=\"ltr\">read/write head</bdi>.<br>والـ hard disks عادةً بتلف حوالي 5000 rpm، يعني لفة كل 12 ms.<br>• أقل latency بصفر.<br>• وأكبر latency هي وقت لفة كاملة.<br>• والـ <b>average latency (r)</b> هي:<span class=\"ltr\">(min + max)/2 = max/2 = ½ revolution = ½ × (60 × 1000)/RPM ms</span>وفي العادة المتوسط بيبقى <bdi dir=\"ltr\">6–8</bdi> ms.",
      "الـ <b>Transfer time</b>: الوقت اللي الـ <bdi dir=\"ltr\">read/write head</bdi> بياخده وهو بيعدي على <b>block</b>. والـ formula بتاعته:<span class=\"ltr\">Transfer time = (bytes transferred / bytes on a track) × rotation time = revolution time / sectors per track</span>مثلًا لو فيه 63 sector في الـ track، نقل sector واحد بياخد <bdi dir=\"ltr\">1/63</bdi> من اللفة."
     ],
     "figH": {
      "fp-access-steps": "الـ disk access في 3 خطوات: الـ seek والـ rotational latency والـ transfer (slide 35)"
     }
    },
    {
     "h": "مثال 1 ومثال 2",
     "pts": [
      "<b>مثال 1</b>: الـ average seek بـ 8 ms، والـ average rotational delay بـ 3 ms، والـ maximum rotational delay بـ 6 ms، والـ spindle speed بـ 10,000 rpm، وفيه 170 sector في الـ track، والـ sector بـ 512 B. المطلوب متوسط وقت قراية sector واحد. الـ transfer بيساوي وقت اللفة على عدد الـ sectors:<span class=\"ltr\">(1/10,000 min)/170 = (60/10,000 s)/170 = 6/170,000 s = 6/170 ms ≈ <b>0.035 ms</b></span>والـ total هو:<span class=\"ltr\">8 + 3 + 0.035 = <b>11.035 ms</b></span>",
      "<b>مثال 2</b> (disk حقيقي، Seagate ST3200822A): الـ capacity بـ 200 GB؛ والـ transfer rate أقصاه <bdi dir=\"ltr\">683 Mbits/sec</bdi> جوّه و <bdi dir=\"ltr\">100 Mbytes/sec</bdi> بره؛ وفيه 2 discs و 4 heads؛ والـ sector بـ 512 bytes؛ والـ spindle speed بـ 7200 rpm؛ والـ average seek بـ 8.5 ms؛ والـ average latency بـ 4.16 ms؛ وفيه 170 sector في الـ track. المطلوب متوسط وقت قراية sector واحد:<span class=\"ltr\">Transfer = (1/7200 min)/170 = (60/7200 s)/170 = 6/(720 × 170) = 6/122,400 ≈ <b>0.05 ms</b></span><span class=\"ltr\">Total = 8.5 + 4.16 + 0.05 = <b>12.71 ms</b></span>"
     ],
     "figH": {
      "fp-access-time": "متوسط وقت قراية sector واحد: مثال 1 ومثال 2، وتقدر تغيّر القيم"
     }
    },
    {
     "h": "الـ Disk كـ bottleneck",
     "pts": [
      "الـ processes كتير بتبقى <b>disk-bound</b>: يعني الـ network والـ CPU بيستنوا الـ disk وقت طويل. الحلول:",
      "<b>(1) الـ Multiprocessing</b>: الـ CPU يشتغل على jobs تانية وهو مستني الـ disk.",
      "<b>(2) الـ Disk striping</b>: نحط blocks مختلفة من الـ file على drives مختلفة، عشان الـ processes المستقلة متعطلش بعض (parallelism).",
      "<b>(3) الـ RAID</b>، اختصار لـ Redundant Array of Independent Disks.",
      "<b>(4) الـ RAM disk</b> (memory disk): جزء من الـ main memory بيعمل نفسه disk (سرعة مقابل إن الداتا volatile).",
      "<b>(5) الـ Disk cache</b>: حتة كبيرة من الـ memory شايلة pages من الـ disk. بنشيك على الـ cache الأول، ولو مش موجودة (miss) نروح للـ disk."
     ]
    },
    {
     "h": "حل الـ Quiz (2)",
     "pts": [
      "المعطيات:<br>• عدد الـ surfaces هو 20<br>• وفي كل surface عندنا 800 tracks<br>• وفي كل track عندنا 25 sectors<br>• والـ sector حجمه 512 B<br>• والسرعة 3600 rpm<br>• والـ seek: 7 ms من track للي جنبه، و 28 ms متوسط، و 50 ms بحد أقصى.",
      "<b>(أ) الـ average latency</b>:<span class=\"ltr\">60000 / 3600 = 16.67 ms<br>0.5 × 16.67 = 8.3 ms</span>",
      "<b>(ب) الـ capacity</b>:<span class=\"ltr\">20 × 800 × 25 × 512 = 204,800,000 bytes ≈ 195.3 MB</span>‡ الـ model answer كاتب \"1.6 GB\". الضرب صح، بس الرقم ده 1.6 giga<b>bit</b> مش gigabyte. اكتب الضرب والناتج بالـ bytes.",
      "<b>(ج) قراية الـ disk كله، cylinder ورا cylinder</b> (من الـ model answer):<span class=\"ltr\">one cylinder transfer = 16.67 × 20 = 333.4 ms<br>one cylinder total = 28 + 8.3 + 333.4 = 369.7 ms<br>disk transfer = 333.4 × 800 = 266,720 ms<br>disk total = 50 + 8.3 + 266,720 ≈ 266.8 s ≈ 4.4 min</span>",
      "التبسيط المكتوب في الـ model answer: القراية <b>متواصلة</b>، فالـ average latency بتتحسب <b>مرة واحدة</b>، وبنستخدم الـ <b>average</b> seek للـ cylinder الواحد والـ <b>max</b> seek للـ disk كله. من غير التبسيط ده (7 ms قبل كل cylinder و latency مع كل track) الإجمالي حوالي 405.6 ثانية، فاكتب الافتراض بتاعك."
     ]
    }
   ],
   "cards": [
    "الـ magnetic disks (زي الـ hard والـ floppy) والـ optical disks (زي الـ CD-ROM والـ CD-R والـ CD-RW والـ DVD).",
    "الـ Magnetic tape.",
    "أصغر جزء ليه address في الـ disk، وغالبًا 512 bytes.",
    "عدد ثابت من الـ sectors اللي ورا بعض (ده اللي الـ OS file manager شايفه).",
    "الـ tracks اللي فوق/تحت بعض بالظبط؛ تتقري من غير ما الـ arm يتحرك.",
    "عدد الـ tracks في كل surface.",
    "تحريك الـ arm؛ وغالبًا ده أبطأ جزء في الـ disk access.",
    "الـ arms.",
    "بيمسك الـ platters في مكان ثابت ويلفّها.",
    "عدد الـ records اللي متخزنة في كل block.",
    "الـ Count (عدد الـ bytes في الـ block)، والـ Key (اختياري، الـ key بتاع آخر record)، والـ Data.",
    "مساحة بتضيع جوا الـ sector عشان الـ records مش جاية مظبوطة عليه.",
    "القانون:<span class=\"ltr\">½ × (60 × 1000 / RPM) ms</span>",
    "وقت اللفة / عدد الـ sectors في الـ track.",
    "مجموع الـ seek والـ rotational delay والـ transfer.",
    "الـ Multiprocessing، والـ disk striping، والـ RAID، والـ RAM disk، والـ disk cache."
   ],
   "qa": [
    "الـ Seek time: الوقت اللي الـ <bdi dir=\"ltr\">read/write arm</bdi> بياخده عشان يروح للـ cylinder الصح (وده أكبر تكلفة). الـ Rotational delay (latency): الوقت اللي الـ disk بياخده عشان يلف لحد ما الـ sector المطلوب ييجي تحت الـ head (المتوسط = نص لفة). الـ Transfer time: أول ما الـ head يبقى فوق الداتا، ده الوقت اللي بياخده عشان ينقلها (وقت اللفة / عدد الـ sectors في الـ track، لكل sector).",
    "الـ Multiprocessing (الـ CPU يعمل jobs تانية وهو مستني)؛ الـ disk striping (blocks على drives مختلفة بالتوازي)؛ الـ RAID؛ الـ RAM disk (الـ memory بتعمل نفسها disk)؛ الـ disk cache (الـ memory شايلة pages من الـ disk، ولو حصل miss نروح للـ disk).",
    "الـ Sectors: بيستخدمها الـ OS؛ وحدات ثابتة 512 B؛ بتعمل fragmentation وبطء في الـ access لـ files الـ records. الـ Blocks: بيستخدمها الـ DBMS؛ حجمها بيحدده الـ user وفيها عدد صحيح من الـ records (الـ blocking factor)؛ مفيش internal fragmentation، ومفيش record بيتقسم على 2 blocks؛ بس الـ sub-blocks بتزود الـ non-data overhead.",
    "اللفة بتاخد:<span class=\"ltr\">60,000/6000 = 10 ms</span>يبقى الـ average latency بـ 5 ms.",
    "الحساب:<span class=\"ltr\">3 × 512 = 1536 bytes</span>",
    "الحساب:<span class=\"ltr\">33 × 512 = 16,896 bytes</span>وعدد الـ tracks مالوش دعوة بالـ track capacity.",
    "الجزء (a): حجم الـ data sub-block بيبقى:<span class=\"ltr\">10 × 100 = 1000 B</span>فالـ block بيبقى:<span class=\"ltr\">1000 + 300 = 1300 B</span>وعدد الـ blocks في الـ track:<span class=\"ltr\">⌊20,000/1300⌋ = ⌊15.38⌋ = 15</span>يبقى الـ records في الـ track هي:<span class=\"ltr\">15 × 10 = <b>150</b></span>الجزء (b): الـ data sub-block بـ 6000 B والـ block بـ 6300 B، وعدد الـ blocks:<span class=\"ltr\">⌊20,000/6300⌋ = ⌊3.17⌋ = 3</span>يبقى الـ records في الـ track هي:<span class=\"ltr\">3 × 60 = <b>180</b></span>",
    "الحل:<span class=\"ltr\">(a) 60000 / 3600 = 16.67 ; ½ × 16.67 = 8.3 ms<br>(b) 20 × 800 × 25 × 512 = 204,800,000 B<br>(c) 333.4 × 800 = 266,720 ms<br>50 + 8.3 + 266,720 ≈ 266.8 s ≈ 4.4 min</span>"
   ],
   "quiz": [
    [
     "صح. الـ arms هي اللي بتشيل وتوجه وتحرك الـ <bdi dir=\"ltr\">read/write heads</bdi>؛ وتحريكها اسمه seeking، وغالباً ده أبطأ جزء في الـ <bdi dir=\"ltr\">access (L2, Disk components)</bdi>.",
     "الـ arm assembly هو المجموعة الداخلية كلها اللي فيها الـ arms.",
     "الـ platters هي الـ disks الدايرية اللي بتخزن الـ magnetic data على الوشين؛ مبتحركش الـ heads (L2, Disk components).",
     "الـ spindle بيمسك الـ platters في مكانها وبيلفّها عشان يجيب الـ sector تحت الـ head؛ اللي بيحرك الـ heads هي الـ arms (L2, Disk components)."
    ],
    [
     "الـ transfer time هو الوقت اللي الـ head بياخده عشان يعدي على الـ data بعد ما يكون اتظبط في مكانه، مش وقت تحريك الـ arm (L2, Cost of a disk access).",
     "الـ latency (rotational delay) هو الانتظار لحد ما الـ disk يلف ويجيب الـ sector تحت الـ head، بعد ما الـ arm يكون في مكانه خلاص (L2).",
     "اللف بيعمله الـ spindle وبيدينا الـ rotational delay؛ تحريك الـ arm للـ cylinder الصح اسمه seek time (L2).",
     "صح. الـ seek time هو وقت تحريك الـ <bdi dir=\"ltr\">read/write arm</bdi> للـ cylinder الصح؛ وده أكبر جزء في الـ access cost، والـ average النموذجي بتاعه <bdi dir=\"ltr\">30 ms (L2, Cost of a disk access)</bdi>."
    ],
    [
     "الـ spindle عمره ما بيحتاج \"يتحرك\": هو بيلف الـ platters طول الوقت. اللي بيفضل ثابت وانت على cylinder واحد هو الـ arm assembly (L2, Cylinder).",
     "صح. الـ cylinder هو كل الـ tracks اللي تحت الـ heads عند وضع واحد للـ arm.",
     "لسه محتاجين اللف عشان نجيب الـ sectors تحت الـ head.",
     "الـ Seeking يعني تحريك الـ arm، وهي نفس الفكرة، بس الإجابة النموذجية هي (b)."
    ],
    [
     "الرقم 32,768 هو:<span class=\"ltr\">64 × 512 = 32,768</span>ودي سعة الـ TRACK (sectors per track × bytes per sector)؛ الـ cluster هو 4 sectors بس <bdi dir=\"ltr\">(L2, Capacity formulas)</bdi>.",
     "صح. الحساب هو:<span class=\"ltr\">4 × 512 = 2048</span>وعدد الـ sectors في الـ track ده مجرد تشتيت.",
     "الرقم 128 جاي من <bdi dir=\"ltr\">512&nbsp;/&nbsp;4</bdi>، يعني إنك قسمت بدل ما تضرب. والصح:<span class=\"ltr\">cluster capacity = sectors per cluster × bytes per sector</span>المرجع: <bdi dir=\"ltr\">(L2)</bdi>.",
     "الـ 8 bytes مش طالعة من أي formula (لا <bdi dir=\"ltr\">4&nbsp;×&nbsp;512</bdi> ولا <bdi dir=\"ltr\">64&nbsp;×&nbsp;512</bdi>)؛ الـ cluster اللي فيه 4 sectors بيشيل:<span class=\"ltr\">4 × 512 = 2048 B</span>المرجع: <bdi dir=\"ltr\">(L2)</bdi>."
    ],
    [
     "الـ 12 ms دي لفة كاملة:<span class=\"ltr\">60,000 / 5000 = 12 ms</span>والـ average latency نص لفة، يعني <bdi dir=\"ltr\">6 ms (L2, Cost of a disk access)</bdi>.",
     "صح. الـ revolution بتاخد:<span class=\"ltr\">60 × 1000 / 5000 = 12 ms</span>والـ average latency بتبقى:<span class=\"ltr\">½ × 12 = 6 ms</span>المرجع: <bdi dir=\"ltr\">(L2, Cost of a disk access)</bdi>.",
     "الـ 3 ms دي ربع لفة (<bdi dir=\"ltr\">12&nbsp;/&nbsp;4</bdi>)؛ ومتوسط الانتظار نص لفة:<span class=\"ltr\">½ × 12 = 6 ms</span>المرجع: <bdi dir=\"ltr\">(L2)</bdi>.",
     "الـ 0.012 دي لفة واحدة بالـ SECONDS (<bdi dir=\"ltr\">60&nbsp;/&nbsp;5000</bdi>)، ومكتوبة ms غلط ومتقسمتش على 2؛ والإجابة:<span class=\"ltr\">½ × 12 ms = 6 ms</span>المرجع: <bdi dir=\"ltr\">(L2)</bdi>."
    ],
    [
     "الرقم 200 جاي من <bdi dir=\"ltr\">20,000&nbsp;/&nbsp;100</bdi>، وده بيتجاهل الـ 300 B overhead بتاع كل block وقاعدة إن الـ blocks الكاملة بس هي اللي بتدخل؛ والعدد الصح:<span class=\"ltr\">3 blocks × 60 = 180</span>المرجع: <bdi dir=\"ltr\">(L2, Non-data overhead)</bdi>.",
     "صح. الحساب:<span class=\"ltr\">Block = 6300 B</span><span class=\"ltr\">⌊20,000/6300⌋ = 3 blocks</span><span class=\"ltr\">3 blocks × 60 = 180</span>",
     "الـ 190 ≈ 3.17 blocks × 60 بتحسب block ناقص؛ اللي بيدخل هو:<span class=\"ltr\">⌊20,000 / 6300⌋ = 3 blocks</span>كاملين بس، يعني <bdi dir=\"ltr\">180 (L2)</bdi>.",
     "الـ 150 دي إجابة السلايد لما الـ blocking factor بـ 10 (block بـ 1300 B، و 15 blocks × 10)؛ ومع BF بـ 60 الإجابة <bdi dir=\"ltr\">180 (L2, Non-data overhead)</bdi>."
    ],
    [
     "الـ track ده حلقة كاملة على السطح ومتقسم لـ sectors كتير، فمش أصغر addressable unit (L2, Disk components).",
     "الـ cluster ده عدد ثابت من الـ sectors المتجاورة (من وجهة نظر الـ OS)، فهو أكبر من الـ sector (L2, Disk components).",
     "صح. الـ sector هو أصغر addressable portion في الـ disk، وغالباً 512 bytes؛ والـ tracks والـ clusters والـ cylinders كلها معمولة من sectors (L2, Disk components).",
     "الـ cylinder هو مجموعة الـ tracks اللي فوق/تحت بعض على كل الـ surfaces، وده أكبر وحدة فيهم (L2, Disk components)."
    ],
    [
     "الـ hard disk ده magnetic disk، والمحاضرة حاطاه تحت الـ DASD (direct access)، مش serial access (L2, Secondary storage devices).",
     "الـ CD-ROM ده optical disk، ومتحط تحت الـ DASD (direct access)؛ المثال الوحيد للـ SASD هو الـ magnetic tape (L2).",
     "صح. المحاضرة بتحط الـ magnetic tape كـ Serial Access Storage Device (SASD)؛ والـ magnetic والـ optical disks دول DASD (L2, Secondary storage devices).",
     "الـ DVD ده optical disk فهو DASD (direct access)؛ مثال الـ SASD هو الـ magnetic tape (L2)."
    ],
    [
     "عدد الـ bytes اللي في الـ block موجود في الـ COUNT sub-block؛ الـ key sub-block فيه الـ key بتاع آخر record (L2, Sub-blocks).",
     "صح. بيخلي الـ controller يدوّر من غير ما يحمّل الـ block في الـ memory.",
     "الـ records نفسها موجودة في الـ DATA sub-block؛ الـ key sub-block فيه key آخر record بس (L2, Sub-blocks).",
     "الـ sector address ده non-data overhead بتاع الـ tracks المتنظمة بالـ sectors؛ مش واحد من الـ sub-blocks بتاعة الـ block (L2, Non-data overhead)."
    ],
    [
     "لما الـ cylinder height بـ 14 يبقى فيه 14 tracks في الـ cylinder، يعني 14 surface (وش). كل platter ليه 2 surfaces، فالـ platters عددها <bdi dir=\"ltr\">7 (L2)</bdi>.",
     "صح. الـ cylinder height بيساوي عدد الـ surfaces، يعني 14، وكل platter ليه وشين، فالـ platters:<span class=\"ltr\">platters = 14 / 2 = 7</span>المرجع: <bdi dir=\"ltr\">(L2, Worked problem)</bdi>.",
     "الـ 28 جاية من <bdi dir=\"ltr\">14&nbsp;×&nbsp;2</bdi>، يعني ضربت بدل ما تقسم. والصح:<span class=\"ltr\">platters = cylinder height / 2 = 7</span>المرجع: <bdi dir=\"ltr\">(L2, Capacity formulas)</bdi>.",
     "ده عدد الـ cylinders في مثال السلايدز."
    ],
    [
     "الـ RAM disk ده جزء من الـ main memory بيمثّل إنه disk؛ مبيوزعش الـ blocks بتاعة الـ file على كذا drive (L2, Disk bottleneck).",
     "الـ disk cache ده block كبير من الـ memory شايل pages من الـ disk، وبيتشيك عليه قبل الـ disk؛ وبيستخدم drive واحد (L2, Disk bottleneck).",
     "صح. الـ disk striping بيحط blocks مختلفة من الـ file على drives مختلفة، فالـ processes المستقلة تقدر تشتغل بالتوازي من غير ما تعطل بعض (L2, Disk bottleneck).",
     "الـ multiprocessing بيخلي الـ CPU يشتغل على jobs تانية وهو مستني الـ disk؛ مبيحطش blocks على drives (L2, Disk bottleneck)."
    ],
    [
     "الـ 8.33 ms جاية من <bdi dir=\"ltr\">60,000&nbsp;/&nbsp;7200</bdi>، ودي لفة كاملة، يعني وقت transfer لـ track كامل، مش sector واحد <bdi dir=\"ltr\">(L2, Example 2)</bdi>.",
     "الـ 4.16 ms دي نص لفة، يعني الـ average latency في Example 2، مش الـ transfer time (L2).",
     "صح. الـ revolution بتاخد:<span class=\"ltr\">60,000 / 7200 = 8.33 ms</span>والـ sector الواحد:<span class=\"ltr\">8.33 / 170 ≈ 0.049 ≈ 0.05 ms</span>المرجع: <bdi dir=\"ltr\">(L2, Example 2)</bdi>.",
     "الـ 170 ده عدد الـ sectors في الـ track، مش وقت؛ والـ transfer لـ sector واحد:<span class=\"ltr\">revolution / 170 ≈ 0.05 ms</span>المرجع: <bdi dir=\"ltr\">(L2)</bdi>."
    ]
   ],
   "extra": [
    [
     "ده <bdi dir=\"ltr\">2000&nbsp;×&nbsp;40&nbsp;×&nbsp;512</bdi>، يعني capacity بتاعة surface واحد بس. نسيت تضرب في الـ 8 tracks اللي في الـ cylinder.",
     "صح. الحساب:<span class=\"ltr\">Track = 40 × 512 = 20,480 B</span><span class=\"ltr\">cylinder = 8 × 20,480 = 163,840 B</span><span class=\"ltr\">2000 cylinder × 163,840 = 327,680,000 B</span>",
     "هنا استخدمت 4 (عدد الـ platters) بدل 8 surfaces. الـ cylinder height بيعد الـ surfaces.",
     "ده حجم cylinder واحد، مش الـ drive كله."
    ],
    [
     "هنا استخدمت لفة كاملة (15 ms) كـ latency بدل نص لفة.",
     "هنا نقلت sector واحد بس (0.3 ms) بدل خمسة.",
     "صح. الحساب:<span class=\"ltr\">revolution = 60,000/4000 = 15 ms</span><span class=\"ltr\">latency = 7.5 ms</span><span class=\"ltr\">transfer = 5 × 15/50 = 1.5 ms</span><span class=\"ltr\">total = 9 + 7.5 + 1.5 = 18 ms</span>",
     "هنا سبت الـ rotational delay (seek + transfer بس)."
    ],
    [
     "ده <bdi dir=\"ltr\">12,288/150</bdi>، وده متجاهل الـ blocks والـ overhead.",
     "هنا تجاهلت الـ 400 B overhead (الـ block بـ 2400 B بيدي 5 blocks).",
     "هنا استخدمت 4.39 blocks. مينفعش نخزن block ناقص، فخد الـ floor الأول.",
     "صح. الحساب:<span class=\"ltr\">Track = 24 × 512 = 12,288 B</span><span class=\"ltr\">block = 16 × 150 + 400 = 2800 B</span><span class=\"ltr\">⌊12,288/2800⌋ = 4 blocks</span><span class=\"ltr\">4 × 16 = 64 record</span>"
    ],
    [
     "صح. الحساب:<span class=\"ltr\">File = 30,000 × 128 = 3,840,000 B</span><span class=\"ltr\">track = 40 × 512 = 20,480 B</span><span class=\"ltr\">3,840,000/20,480 = 187.5</span>نقرّبها لفوق لـ 188.",
     "قرّبت لتحت. الـ track الناقص لازم يتحجز برضه، فقرّب لفوق.",
     "ده عدد الـ SECTORS (<bdi dir=\"ltr\">3,840,000/512</bdi>).",
     "ده عدد الـ CYLINDERS، يعني:<span class=\"ltr\">3,840,000/163,840 = 23.4</span>متقربة لفوق."
    ],
    [
     "الـ sector هو أصغر وحدة ليها address، فمينفعش تقرا byte لوحده.",
     "صح. الـ OS بيلاقي الـ platter والـ track والـ sector، ويقرا الـ sector كله في buffer، وبعدين يلاقي الـ byte.",
     "الـ track أكبر من أصغر وحدة ليها address؛ والسلايدز بتقول إن اللي بيتقري هو sector.",
     "الـ cylinder مجموعة tracks؛ مش هو وحدة القراية."
    ],
    [
     "الـ Striping بيحط blocks الـ file على drives مختلفة.",
     "الـ disk cache شايل pages متنسخة من الـ disk؛ مش بيشتغل هو نفسه كـ disk.",
     "صح. الـ RAM disk (memory disk) بيعمل disk في الـ main memory: سريع بس volatile.",
     "الـ Multiprocessing بيخلي الـ CPU يعمل jobs تانية وهو مستني الـ disk."
    ],
    [
     "الـ blocks بتزود sub-blocks (زي الـ count والـ key) و inter-block gaps، وده بيزود الـ overhead.",
     "صح. السلايدز بتقول إن التنظيم بالـ blocks فيه non-data overhead <b>أكتر</b> من الـ sector addressing."
    ],
    [
     "الـ seeking هو تحريك الـ arm للـ cylinder الصح؛ ملوش علاقة بالمساحة اللي مش مستخدمة جوه الـ sector (L2).",
     "الـ blocking factor هو عدد الـ records في كل block، وده في التنظيم بالـ blocks.",
     "الـ disk striping بيوزع الـ blocks بتاعة الـ file على كذا drive عشان الـ parallelism؛ مبيوصفش الـ bytes المهدرة في الـ sector (L2).",
     "صح. الـ Fragmentation هو ضياع مساحة جوا الـ sector لما الـ records متجيش مظبوطة عليه."
    ],
    [
     "صح. كل cylinder هو مجموعة الـ tracks عند وضع واحد للـ arm، يعني track واحد من كل surface، فبيبقى فيه cylinder لكل مكان track.",
     "السلايدز قايلة القاعدة دي صريحة: عدد الـ cylinders بيساوي عدد الـ tracks في كل surface."
    ],
    [
     "صح. تحريك الـ arm للـ cylinder الصح غالبًا هو أبطأ جزء.",
     "الـ Transfer بتاع sector واحد جزء صغير جدًا من اللفة (مثلًا 0.05 ms).",
     "الـ Latency عادةً <bdi dir=\"ltr\">6–8</bdi> ms، وده أقل من الـ average seek المعتاد 30 ms.",
     "ده جزء من الـ transfer، مش أكبر تكلفة."
    ],
    [
     "الـ spindle بيمسك الـ platters ويلفّها، ومش بيخزن داتا.",
     "الـ track حلقة واحدة على الـ platter، مش الـ disk كله.",
     "صح. الـ platter هو الـ disk الدايرية اللي بتخزن الداتا الـ magnetic على الوشين.",
     "الـ cylinder هو مجموعة الـ tracks اللي فوق وتحت بعض في كل الـ platters."
    ],
    [
     "الـ arms بتشيل الـ heads وتوجهها وتحركها.",
     "الـ arm assembly هو المجموعة اللي جواها الـ arms والـ heads.",
     "الـ head بيقرا ويكتب وهو بيعدي على الـ track، ومش بيلف الـ platters.",
     "صح. الـ spindle بيثبّت الـ platters ويسيب مسافة للـ arms، وبيلفّها."
    ],
    [
     "غلط، الـ CD-RW ده optical disk يعني DASD، ومثال الـ SASD في المحاضرة هو الـ magnetic tape.",
     "صح. الـ CD-RW ده optical disk من الـ Direct Access Storage Devices، والـ SASD هو الـ magnetic tape."
    ],
    [
     "الـ track حلقة كاملة متقسمة لـ sectors.",
     "الـ block (page) الـ user بيحدده والـ DBMS بيستخدمه، وفيه عدد صحيح من الـ records.",
     "الـ cylinder هو الـ tracks اللي فوق وتحت بعض.",
     "صح. الـ OS file manager بيشوف الـ file كسلسلة clusters، وكل cluster عدد ثابت من الـ sectors ورا بعض."
    ],
    [
     "الـ track sector (حرف C) هو جزء الشريحة اللي على track واحد بس.",
     "صح. حرف B هو الـ geometrical sector، شريحة معدية على كل الـ tracks.",
     "الـ cluster (حرف D) هو sectors جنب بعض على نفس الـ track.",
     "الـ track (حرف A) حلقة واحدة."
    ],
    [
     "الـ OS بينظم الـ tracks بالـ sectors.",
     "صح. التنظيم بالـ blocks بيستخدمه الـ DBMS، والتنظيم بالـ sectors بيستخدمه الـ OS.",
     "الـ spindle hardware بيلف الـ platters، ومش بينظم الـ tracks.",
     "الـ disk cache حتة memory شايلة pages من الـ disk، وده حل للـ bottleneck."
    ],
    [
     "صح. الـ count sub-block فيه عدد الـ bytes اللي في الـ block.",
     "الـ key sub-block (اختياري) فيه الـ key بتاع آخر record في الـ data sub-block.",
     "الـ data sub-block فيه الـ records نفسها.",
     "الـ gap مساحة فاضية بين الـ blocks وهي جزء من الـ non-data overhead."
    ],
    [
     "غلط، الـ block فيه عدد صحيح من الـ records، فمفيش record بيتقسم على 2 blocks ومفيش internal fragmentation.",
     "صح. مع الـ blocking factor كل block فيه عدد صحيح من الـ records، فمفيش record بيتقسم على 2 blocks."
    ],
    [
     "الـ seek time هو تحريك الـ arm للـ cylinder الصح.",
     "الـ transfer time هو وقت مرور الـ head على الداتا بعد ما يوصل.",
     "صح. الـ rotational delay (latency) هو الوقت لحد ما الـ sector ييجي تحت الـ head.",
     "الـ access time هو المجموع كله، يعني الـ seek والـ rotational delay والـ transfer."
    ],
    [
     "صح. وعشان كده الـ average latency بتساوي نص لفة.",
     "غلط، دي قيم المحاضرة بالظبط: الأقل صفر، والأكبر لفة كاملة، والمتوسط نص لفة."
    ],
    [
     "ده الـ RAM disk، وده حل تاني.",
     "صح. بنشيك على الـ cache الأول، ولو miss بنروح للـ disk.",
     "ده الـ multiprocessing.",
     "توزيع الـ blocks على drives مختلفة ده الـ disk striping."
    ],
    [
     "الـ 5 ms هي الـ seek من track للي جنبه.",
     "الـ 30 ms هي متوسط الـ seek من track عشوائي لـ track عشوائي.",
     "صح. الـ 50 ms هي أقصى seek، من أجوّا track لأبرّا track.",
     "الـ 12 ms دي وقت لفة عند 5000 rpm، يعني rotation مش seek."
    ],
    [
     "صح. في الـ drive اللي فيه 4 platters و 8 surfaces فيه <bdi dir=\"ltr\">read/write head</bdi> على كل surface من الـ 8.",
     "غلط، المحاضرة بتقول إن كل surface ليه الـ head بتاعه (8 heads لـ 8 surfaces)."
    ],
    [
     "صح. الـ RAID اختصار لـ Redundant Array of Independent Disks.",
     "غلط، ده بالظبط معنى الـ RAID في المحاضرة."
    ],
    [
     "صح. الـ track capacity بتساوي:<span class=\"ltr\">48 × 512 = 24,576 B</span>",
     "الـ 49,152 دي ضعف عدد الـ sectors، والـ track فيه 48 بس.",
     "الـ 12,288 دي نص عدد الـ sectors بس.",
     "الـ 560 جمع مش ضرب، والصح نضرب عدد الـ sectors في حجم الـ sector."
    ],
    [
     "صح. الحساب:<span class=\"ltr\">64 × 512 = 32,768 B</span>",
     "غلط، الـ track capacity فعلًا:<span class=\"ltr\">64 × 512 = 32,768 B</span>"
    ],
    [
     "الـ 40,960 دي الـ track capacity، والـ cluster فيه 8 sectors بس.",
     "الـ 64 قسمة مش ضرب.",
     "الـ 640 ضربت عددين الـ sectors في بعض ونسيت الـ 512 B.",
     "صح. الـ cluster بيساوي:<span class=\"ltr\">8 × 512 = 4096 B</span>"
    ],
    [
     "الـ 8 ms دي لفة كاملة، يعني أكبر latency.",
     "الـ 2 ms ربع لفة، والمتوسط نص لفة.",
     "صح. الحساب:<span class=\"ltr\">revolution = 60 × 1000 / 7500 = 8 ms, average = ½ × 8 = 4 ms</span>",
     "الـ 0.008 دي لفة كاملة بالـ seconds، مش بالـ ms."
    ],
    [
     "غلط، الـ 15 ms دي لفة كاملة (الـ maximum)، والمتوسط نصها يعني 7.5 ms.",
     "صح. الحساب:<span class=\"ltr\">revolution = 60,000/4000 = 15 ms, average = ½ × 15 = 7.5 ms</span>"
    ],
    [
     "صح. الـ cylinder height بيساوي عدد الـ surfaces:<span class=\"ltr\">2 × 6 = 12</span>",
     "الـ 6 دي عدد الـ platters، وكل platter ليه وشين وكل وش عليه track في الـ cylinder.",
     "الـ 3 قسمة مش ضرب.",
     "الـ 24 كأن كل platter فيه 4 tracks في الـ cylinder، لكن هو ليه وشين بس."
    ],
    [
     "صح. عدد الـ cylinders بيساوي عدد الـ tracks في الـ surface، يعني 3000.",
     "الـ 30,000 دي عدد الـ tracks كلها في الـ disk.",
     "الـ 300 قسمة غلط، وعدد الـ surfaces بيدينا الـ tracks في الـ cylinder مش بيقلل الـ cylinders.",
     "الـ 10 دي الـ cylinder height (الـ tracks في الـ cylinder)، مش عدد الـ cylinders."
    ],
    [
     "الـ 25,600 دي track واحد، والـ cylinder فيه 12 track.",
     "صح. الحساب:<span class=\"ltr\">track = 50 × 512 = 25,600 B, cylinder = 12 × 25,600 = 307,200 B</span>",
     "الـ 153,600 استخدمت عدد الـ platters (6)، لكن الـ cylinder height بيعد الـ surfaces (12).",
     "الـ 600 دي عدد الـ sectors في الـ cylinder، مش bytes."
    ],
    [
     "الـ 102,400,000 نسيت الـ cylinder height اللي هو 12.",
     "الـ 614,400,000 استخدمت 6 platters بدل 12 surface في الـ cylinder.",
     "الرقم ده ضرب في الـ cylinder height مرتين.",
     "صح. الحساب:<span class=\"ltr\">cylinder = 12 × 50 × 512 = 307,200 B</span><span class=\"ltr\">drive = 4000 × 307,200 = 1,228,800,000 B</span>"
    ],
    [
     "الـ 200 دي الـ records في الـ track الواحد.",
     "الـ 4 دي الـ records في الـ sector.",
     "صح. الحساب:<span class=\"ltr\">records/cylinder = 307,200/128 = 2400</span>",
     "الـ 1200 تطلع لو الـ record حجمه 256 B."
    ],
    [
     "صح. الحساب:<span class=\"ltr\">file = 40,000 × 128 = 5,120,000 B, sectors = 5,120,000/512 = 10,000</span>",
     "الـ 40,000 كأن كل record واخد sector لوحده، لكن 4 records بيدخلوا في الـ sector.",
     "الـ 160,000 ضربت في عدد الـ records في الـ sector بدل ما تقسم.",
     "الـ 5,120,000 دي حجم الـ file بالـ bytes، مش عدد sectors."
    ],
    [
     "الناتج 277.78، ولو قرّبنا لتحت جزء من الـ file مش هيلاقي track.",
     "صح. الحساب:<span class=\"ltr\">file = 20,000 × 256 = 5,120,000 B, track = 36 × 512 = 18,432 B</span><span class=\"ltr\">5,120,000/18,432 = 277.78 → 278 tracks</span>",
     "الـ 556 كأن كل sector فيه record واحد، لكن 2 records بيدخلوا في الـ sector.",
     "الـ 10,000 دي عدد الـ sectors."
    ],
    [
     "الناتج 34.72، و 34 cylinder مش هيكفوا الـ file كله، فلازم نقرّب لفوق.",
     "الـ 278 دي عدد الـ tracks.",
     "الـ 70 استخدمت 4 tracks في الـ cylinder (عدد الـ platters)، لكن الـ cylinder فيه 8 tracks.",
     "صح. الحساب:<span class=\"ltr\">cylinder = 8 × 18,432 = 147,456 B, 5,120,000/147,456 = 34.72 → 35</span>"
    ],
    [
     "الـ 300 نسيت الـ overhead بتاع كل block (200 B).",
     "الـ 250 استخدمت نص block، والـ blocks في الـ track لازم تتقرّب لتحت لـ 12.",
     "صح. الحساب:<span class=\"ltr\">block = 20 × 50 + 200 = 1200 B</span><span class=\"ltr\">⌊15,000/1200⌋ = ⌊12.5⌋ = 12 blocks, 12 × 20 = 240 records</span>",
     "الـ 12 دي عدد الـ blocks في الـ track، مش الـ records."
    ],
    [
     "صح. الحساب:<span class=\"ltr\">block = 50 × 50 + 200 = 2700 B</span><span class=\"ltr\">⌊15,000/2700⌋ = ⌊5.56⌋ = 5 blocks, 5 × 50 = 250 records</span>",
     "الـ 278 خلت جزء من block، والـ block مينفعش يتقسم فلازم floor.",
     "الـ 300 نسيت الـ overhead.",
     "الـ 5 دي عدد الـ blocks في الـ track."
    ],
    [
     "الـ 10 ms دي لفة كاملة.",
     "الـ 5 ms دي الـ average latency (نص لفة)، مش الـ transfer.",
     "الـ 0.05 ms قسمت الـ transfer على 2، والنص ده بتاع الـ latency بس.",
     "صح. الحساب:<span class=\"ltr\">revolution = 60,000/6000 = 10 ms, transfer = 10/100 = 0.1 ms</span>"
    ],
    [
     "الـ 20.1 حسبت الـ latency لفة كاملة، والمتوسط نص لفة يعني 5 ms.",
     "صح. الحساب:<span class=\"ltr\">latency = ½ × 10 = 5 ms, transfer = 10/100 = 0.1 ms</span><span class=\"ltr\">total = 10 + 5 + 0.1 = 15.1 ms</span>",
     "الـ 10.1 نسيت الـ rotational delay.",
     "الـ 15 نسيت الـ transfer time (0.1 ms)."
    ],
    [
     "الـ 16.25 حسبت transfer لـ sector واحد بس (0.25 ms)، والـ 2 sectors محتاجين 0.5 ms.",
     "الـ 20.5 استخدمت لفة كاملة (8 ms)، لكن الـ average rotational delay مدّيه 4 ms.",
     "صح. الحساب:<span class=\"ltr\">revolution = 60,000/7500 = 8 ms, transfer = 2 × 8/32 = 0.5 ms</span><span class=\"ltr\">total = 12 + 4 + 0.5 = 16.5 ms</span>",
     "الـ 12.5 نسيت الـ rotational delay."
    ],
    [
     "الـ 20 ms دي لفة كاملة، يعني وقت نقل الـ track كله.",
     "الـ 10 ms دي الـ average latency (نص لفة).",
     "الـ 0.25 دي نسبة من الـ track مش وقت، ولازم نضربها في وقت اللفة.",
     "صح. الحساب:<span class=\"ltr\">revolution = 60,000/3000 = 20 ms, transfer = (6000/24,000) × 20 = 5 ms</span>"
    ],
    [
     "صح. الحساب:<span class=\"ltr\">12 × 2000 × 30 × 512 = 368,640,000 B</span>",
     "الـ 30,720,000 دي surface واحد بس.",
     "الـ 184,320,000 استخدمت 6 (عدد الـ platters) بدل 12 surface.",
     "الـ 737,280,000 حسبت 24 surface، يعني ضاعفت الـ 12 surface."
    ],
    [
     "الـ 12,000 اعتبرت الـ 5 ms لفة كاملة، وهي نص لفة بس.",
     "صح. الـ average latency نص لفة، يعني:<span class=\"ltr\">revolution = 10 ms, RPM = 60,000/10 = 6000</span>",
     "الـ 3000 rpm بتدي لفة 20 ms و average latency بـ 10 ms.",
     "الـ 5000 rpm بتدي لفة 12 ms و average latency بـ 6 ms."
    ],
    [
     "الـ 312 كأن الـ sector فيه record واحد، لكن 2 records حجم كل واحد 200 B بيدخلوا.",
     "الـ 512 مش من مضاعفات الـ 200، فلازم فيه مساحة بتضيع، ودي الـ fragmentation.",
     "صح. الحساب:<span class=\"ltr\">⌊512/200⌋ = 2 records = 400 B, 512 − 400 = 112 B</span>",
     "الـ 212 B دي الهدر لو الـ record حجمه 300 B (مثال المحاضرة)، مش 200 B."
    ]
   ]
  },
  "3": {
   "notes": [
    {
     "h": "الـ File input والـ output",
     "pts": [
      "الـ <b>Text file</b>: سلسلة من الـ characters (زي الـ source code بتاع C)، وتقدر تشوفه في أي text editor.",
      "الـ <b>Binary file</b>: سلسلة من الـ bytes (زي فيلم أو مزيكا)، ومحتاج برنامج مخصوص.",
      "الـ files ممكن تبقى <b>input</b> files (البرنامج بيقرا منها) أو <b>output</b> files (البرنامج بيكتب فيها)."
     ]
    },
    {
     "h": "الـ File of records",
     "pts": [
      "الـ logical view: الداتا عبارة عن مجموعة <b>records</b>.",
      "الـ <b>Record</b>: مجموعة fields بتكوّن وحدة logical واحدة.",
      "الـ <b>Field</b>: قيمة داتا، وهو أصغر وحدة داتا ليها معنى logical. الـ fields ليها أسماء وأنواع (types) وأطوال وقيم.",
      "فيه 3 file structures: الـ <b>stream</b> والـ <b>field</b> والـ <b>record</b> structures."
     ],
     "figH": {
      "fp-file-records": "الـ logical view: الـ file عبارة عن records، والـ record عبارة عن fields"
     }
    },
    {
     "h": "(1) الـ Stream files",
     "pts": [
      "المعلومات بتتكتب كـ stream من الـ bytes <b>من غير أي معلومات زيادة</b>.",
      "مثال:<span class=\"ltr\">AmesMary123 MapleStillwaterOK74075MasonAlan90 EastgateAdaOK74820</span>",
      "المشكلة: <b>مفيش أي طريقة نرجّع بيها المعلومات</b> بشكل الـ record المنظم."
     ],
     "figH": {
      "fp-stream-file": "الـ stream file، يعني bytes من غير أي معلومات زيادة"
     }
    },
    {
     "h": "(2) الـ Field structures (4 طرق)",
     "pts": [
      "الـ <b>Fixed length</b>: مثلًا الأطوال 5 و 7 و 25:<pre>87358CARROLLALICE IN WONDERLAND\n03818FOLK   FILE STRUCTURES</pre>",
      "الـ <b>Length indicator</b> في أول كل field:<span class=\"ltr\">058735907CARROLL19ALICE IN WONDERLAND</span>",
      "كل field بيتكتب على شكل <b><bdi dir=\"ltr\">keyword&nbsp;=&nbsp;value</bdi></b>، زي كده:<span class=\"ltr\">ISBN=87359 AU=CARROLL TI=ALICE IN WONDERLAND</span>",
      "الـ <b>Delimiter</b> في آخر كل field:<span class=\"ltr\">87359|CARROLL|ALICE IN WONDERLAND|</span>"
     ],
     "figH": {
      "fp-field-structs": "الـ 4 field structures byte ورا byte، عدّل الـ fields واقراها تاني"
     }
    },
    {
     "h": "الـ Field structures: المميزات والعيوب"
    },
    {
     "h": "(3) الـ Record structures",
     "pts": [
      "الـ record هو مجموعة fields بتنتمي لبعض في مستوى تنظيم أعلى. هو أداة conceptual وفكرة logical مهمة في structure الـ file.",
      "الطرق:<br>(1) الـ <b>fixed-length records بـ fixed-length fields</b><br>(2) الـ <b>fixed-length records بـ variable-length fields</b> (fields بـ delimiters أو بـ length indicators، ونعمل padding لحد ما الـ record يوصل للحجم الثابت)<br>(3) <b>كل record بيبدأ بـ length indicator</b> (عدد الـ bytes)، مثلًا:<span class=\"ltr\">3387359|CARROLL|ALICE IN WONDERLAND</span>"
     ],
     "figH": {
      "fp-record-structs": "الـ 3 record structures، وإزاي ننط للـ record رقم i"
     }
    },
    {
     "h": "الـ Record structures: المميزات والعيوب"
    },
    {
     "h": "إدارة files الـ records",
     "pts": [
      "الـ <b>Primary key</b>: بيميّز الـ record بشكل unique ومش بيتغير.<br>الـ <b>Secondary key</b>: بنستخدمه في البحث بس عادةً مش بيميّز الـ record بشكل unique.",
      "الـ <b>Sequential search</b>: نقرا الـ records بالترتيب لحد ما نلاقي اللي عايزينه، والـ cost بتاعه <b><bdi dir=\"ltr\">O(n)</bdi></b>. وده مناسب للـ pattern matching أو للـ files اللي فيها records قليلة.",
      "الـ <b>Direct access</b>: نعمل seek على طول لأول الـ record. <b><bdi dir=\"ltr\">O(1)</bdi></b>. ينفع لما نكون عارفين الـ <b>RRN</b> (Relative Record Number: أول record الـ RRN بتاعه 0، اللي بعده RRN 1…)."
     ],
     "figH": {
      "fp-access": "الـ sequential search بـ O(n) قصاد الـ direct access بـ O(1) عن طريق الـ RRN"
     }
    },
    {
     "h": "الـ Seeking",
     "pts": [
      "بشكل عام:<span class=\"ltr\">Seek(Source_File, Offset)</span>مثلًا <bdi dir=\"ltr\">Seek(infile,&nbsp;3030)</bdi> بتنقلك للـ byte رقم 3030.",
      "في C:<pre>int fseek(FILE *stream,\n          long offset,\n          int origin)</pre>والـ origin قيمته:<br>• <b>0</b>: البداية<br>• <b>1</b>: المكان الحالي<br>• <b>2</b>: النهاية<br>• الـ <bdi dir=\"ltr\">fseek(infile,0L,0)</bdi> بيروح للبداية<br>• الـ <bdi dir=\"ltr\">fseek(infile,0L,2)</bdi> بيروح للنهاية<br>• الـ <bdi dir=\"ltr\">fseek(infile,-10L,1)</bdi> بيرجع 10 bytes لورا.",
      "في <bdi dir=\"ltr\">C++</bdi>: الـ fstream ليه pointer-ين. الـ <code>seekg</code> بيحرك الـ <b>get</b> pointer (القراية) والـ <code>seekp</code> بيحرك الـ <b>put</b> pointer (الكتابة). والـ origins هي <code>ios::beg</code> و <code>ios::cur</code> و <code>ios::end</code>. أمثلة:<pre>infile.seekg(0, ios::beg);\ninfile.seekg(0, ios::end);\ninfile.seekg(-10, ios::cur);</pre>"
     ],
     "figH": {
      "fp-seek": "الـ seeking: الـ fseek في C، والـ seekg والـ seekp في C++"
     }
    },
    {
     "h": "السؤال الأول في الـ Quiz (3): انسخ file من غير loops",
     "pts": [
      "الفكرة: تعمل <code>seekg</code> للآخر والـ <code>tellg</code> تديك الحجم، وبعدين <code>read</code> واحدة و<code>write</code> واحدة بالحجم ده."
     ],
     "figH": {
      "fp-copy-file": "نسخ file كامل بـ read واحدة و write واحدة"
     }
    },
    {
     "h": "السؤال التاني في الـ Quiz (3): عدّل record بالـ RRN",
     "pts": [
      "الـ fields والـ records الـ fixed-length معناها إن كل record ليه نفس الحجم، فالـ byte offset بيبقى بالظبط <b>RRN × record size</b>."
     ],
     "figH": {
      "fp-update-rrn": "تعديل record مكانه: الـ seekp لحد RRN × record size، وبعدين write"
     }
    }
   ],
   "cards": [
    "الـ Text: سلسلة characters (تقدر تعدّلها). الـ Binary: سلسلة bytes (محتاج برنامج مخصوص).",
    "أصغر وحدة داتا ليها معنى logical.",
    "مجموعة fields بتكوّن وحدة logical واحدة.",
    "مفيش معلومات زيادة، فمنقدرش نرجّع الـ records بشكل منظم.",
    "الـ Fixed length، والـ length indicator، والـ <bdi dir=\"ltr\">keyword = value</bdi>، والـ delimiter.",
    "+ سهل في القراية والتخزين؛ − بيضيع مساحة في الـ padding.",
    "+ ممكن يضيع مساحة أقل؛ − لازم تشيك كل byte وتقارنه بالـ delimiter.",
    "+ بيوصف نفسه (self-describing)، وبيسمح إن fields تبقى ناقصة؛ − الـ keywords بتضيع مساحة.",
    "+ سهل تنط لآخر الـ field؛ − الـ fields الطويلة محتاجة أكتر من byte للطول.",
    "الـ Fixed: سهل تنط للـ record رقم i بس بيضيع مساحة في الـ padding. الـ Variable: بيوفر مساحة بس محتاج index عشان تنط.",
    "اختصار لـ Relative Record Number، وأول record رقمه 0. والـ offset بيتحسب كده:<span class=\"ltr\">offset = RRN × record size</span>",
    "الـ 0 معناها البداية، والـ 1 معناها المكان الحالي، والـ 2 معناها النهاية.",
    "الـ seekg بيحرك الـ get pointer (القراية)؛ الـ seekp بيحرك الـ put pointer (الكتابة).",
    "الـ Sequential بـ <bdi dir=\"ltr\">O(n)</bdi>؛ الـ direct بـ <bdi dir=\"ltr\">O(1)</bdi>."
   ],
   "qa": [
    "الـ Fixed length (+ سهل في القراية والتخزين، − بيضيع مساحة في الـ padding)؛ الـ length indicator (+ سهل تنط لآخر الـ field، − الـ fields الطويلة محتاجة أكتر من byte واحد للطول)؛ الـ delimited (+ ممكن يضيع مساحة أقل، − لازم تشيك كل byte على الـ delimiter)؛ الـ <bdi dir=\"ltr\">keyword = value</bdi> (+ بيوصف نفسه وبيسمح إن fields تبقى ناقصة، − الـ keywords بتضيع مساحة).",
    "الحل:<pre>void UpdateRecord(fstream &amp;file,\n    Item &amp;newItem, int RRN){\n  file.seekp(RRN*sizeof(newItem),\n             ios::beg);\n  file.write((char*)&amp;newItem,\n             sizeof(newItem));\n}</pre>",
    "في الـ pattern matching أو الـ files اللي فيها records قليلة. غير كده هو <bdi dir=\"ltr\">O(n)</bdi>، فالـ direct access (<bdi dir=\"ltr\">O(1)</bdi> بالـ RRN) أحسن.",
    "الـ primary key بيميّز الـ record بشكل unique ومش بيتغير. الـ secondary key بنستخدمه في البحث بس عادةً مش بيميّز الـ record بشكل unique."
   ],
   "quiz": [
    [
     "صح. وعشان كده منقدرش نرجّع الـ records.",
     "ممكن يبقى فيه مسافات جوا الداتا؛ بس ده مش التعريف.",
     "المعلومات الزيادة (زي الـ delimiters والـ lengths) دي اللي الـ field structures بتضيفها.",
     "الـ \"Space\" مش جزء من التعريف؛ الـ stream file هو stream of bytes من غير أي معلومات زيادة، وعشان كده مبنقدرش نرجّع الـ records (L3, Stream files)."
    ],
    [
     "المكان هو اللي بيحدد الـ field؛ والـ fields الناقصة بتسيب padding.",
     "الـ length indicator بيقول الـ field فيه كام byte بس؛ مبيسميش الـ field، فمش self-describing (L3, Field structures).",
     "الـ delimited fields بيفصلها رمز زي |، بس مفيش حاجة بتسمي كل field، والـ field الناقص لسه محتاج الـ delimiter بتاعه (L3, Field structures).",
     "صح. كل field بيقول اسمه (<bdi dir=\"ltr\">ISBN=…,&nbsp;AU=…</bdi>)."
    ],
    [
     "إهدار المساحة بالـ padding ده عيب الـ FIXED-length fields؛ الـ delimiters عيبها بدل كده إنك بتشيك byte by byte (L3, Field structures table).",
     "صح. لما يبقى فيه delimiter في آخر كل field، البرنامج لازم يقارن كل byte في الـ field بالـ delimiter عشان يعرف الـ field بيخلص فين (L3, Field structures table).",
     "إهدار المساحة بالـ keywords ده عيب الـ <bdi dir=\"ltr\">KEYWORD = VALUE</bdi> fields، اللي ميزتها إنها self-describing (L3, Field structures table).",
     "إن الأطوال الكبيرة تحتاج أكتر من byte ده عيب الـ LENGTH-INDICATOR fields (لما الـ max size يبقى <bdi dir=\"ltr\">&gt;&nbsp;256</bdi>)، مش الـ <bdi dir=\"ltr\">delimited (L3)</bdi>."
    ],
    [
     "الـ padding المهدر ده عيب الـ FIXED-length records؛ الـ variable-length records بالعكس بتوفر مساحة لما الأحجام تبقى مختلفة (L3, Record structures table).",
     "صح. عشان الـ records أحجامها مختلفة، مبتقدرش تحسب record رقم i بيبدأ فين، فمتقدرش تنط له من غير index file (L3, Record structures table).",
     "الـ variable-length records تقدر تشيل أي data ومنها text (زي <bdi dir=\"ltr\">87359|CARROLL|ALICE…</bdi>)؛ عيبها إنك متقدرش تنط مباشرة لـ record رقم <bdi dir=\"ltr\">i (L3)</bdi>.",
     "الـ variable-length records عادةً بتستخدم variable fields (delimiters أو length indicators)؛ الـ fixed fields مش شرط (L3, Record structures)."
    ],
    [
     "الـ <bdi dir=\"ltr\">O(n)</bdi> ده الـ SEQUENTIAL search، اللي بيقرا الـ records بالترتيب لحد ما يلاقي match؛ الـ direct access بيعمل seek على الـ record على طول <bdi dir=\"ltr\">(L3, Managing files of records)</bdi>.",
     "صح. الـ direct access بيعمل seek على طول لبداية الـ record (الـ offset معروف من الـ RRN بتاعه)، فالـ cost مش معتمد على n، وبيبقى <bdi dir=\"ltr\">O(1) (L3, Managing files of records)</bdi>.",
     "الـ log n ده cost الـ BINARY search على file متترتب؛ الـ direct access محتاج seek واحد، <bdi dir=\"ltr\">O(1) (L3–L4)</bdi>.",
     "التلات costs دول بتوع methods مختلفة: <bdi dir=\"ltr\">O(n)</bdi> للـ sequential، و log n للـ binary search، و <bdi dir=\"ltr\">O(1)</bdi> للـ direct access، فمينفعش يبقوا كلهم صح <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "صح. الـ sequential search بيقرا الـ records بالترتيب لحد ما يلاقي match، فأسوأ حالة بيقرا الـ n records كلهم: <bdi dir=\"ltr\">O(n) (L3, Managing files of records)</bdi>.",
     "الـ <bdi dir=\"ltr\">O(1)</bdi> ده الـ DIRECT access بالـ RRN (seek واحد)؛ الـ sequential access ممكن يضطر يقرا كل <bdi dir=\"ltr\">record (L3)</bdi>.",
     "الـ log n ده الـ BINARY search على file متترتب بالـ key؛ الـ sequential search هو <bdi dir=\"ltr\">O(n) (L3–L4)</bdi>.",
     "الـ <bdi dir=\"ltr\">O(n)</bdi> بس هو اللي بيوصف الـ sequential access؛ الـ <bdi dir=\"ltr\">O(1)</bdi> ده direct access والـ log n ده <bdi dir=\"ltr\">binary search (L3)</bdi>."
    ],
    [
     "الـ <bdi dir=\"ltr\">O(n)</bdi> ده الـ linear (sequential) search، اللي بيقرا الـ records واحد واحد؛ الـ binary search بيقسم الـ range نصين كل خطوة <bdi dir=\"ltr\">(L4, Ordered files)</bdi>.",
     "الـ <bdi dir=\"ltr\">O(1)</bdi> ده direct access بالـ RRN بـ seek واحد؛ الـ binary search محتاج حوالي <bdi dir=\"ltr\">log₂ n probes (L3)</bdi>.",
     "صح. الـ binary search بيقارن الـ key بالـ record اللي في النص وبيرمي نص الـ range الباقي كل خطوة، فمحتاج حوالي log₂ n accesses (L4, Ordered files).",
     "الـ <bdi dir=\"ltr\">O(n²)</bdi> ده هيبقى أبطأ حتى من الـ sequential search؛ الـ binary search على file متترتب هو <bdi dir=\"ltr\">O(log₂&nbsp;n) (L4)</bdi>."
    ],
    [
     "الـ Origin 1 معناه CURRENT (المكان الحالي)، والـ offset سالب.",
     "صح. في الـ call:<span class=\"ltr\">fseek(stream, offset, origin)</span>الـ origin رقم 1 معناه الـ current position، والـ offset −10L بيرجع 10 bytes لورا من هناك <bdi dir=\"ltr\">(L3, Seeking)</bdi>.",
     "لو عايز 10 bytes قبل الآخر هتكتب:<span class=\"ltr\">fseek(infile, -10L, 2)</span>الـ origin 2 هو الـ end، بس الـ call ده بيستخدم origin 1 (current) <bdi dir=\"ltr\">(L3, Seeking)</bdi>.",
     "الـ fseek بتحرك الـ file pointer بس؛ قفل الـ file بيتعمل بـ fclose (L3, Seeking)."
    ],
    [
     "الـ seekg بتحرك الـ GET (read) pointer؛ الـ put (write) pointer بيتحرك بـ seekp (L3, Seeking).",
     "صح. الـ fstream ليه two pointers: الـ seekg بتحرك الـ get (read) pointer والـ seekp بتحرك الـ put (write) pointer (L3, Seeking).",
     "الـ tellg بتقولك الـ get (read) position الحالي بس، مثلاً عشان تعرف حجم الـ file؛ مبتحركش حاجة (L3, Quiz 3).",
     "الـ fseek دي function في C لتحريك الـ file pointer؛ السؤال عن function الـ put pointer في <bdi dir=\"ltr\">C++</bdi>، يعني <bdi dir=\"ltr\">seekp (L3)</bdi>."
    ],
    [
     "الـ 5 ده الـ RRN نفسه. والـ byte offset الصح:<span class=\"ltr\">byte offset = RRN × record size = 5 × 40 = 200</span>المرجع: <bdi dir=\"ltr\">(L3, Direct access)</bdi>.",
     "صح. الـ RRNs بتبدأ من 0، فالـ byte offset:<span class=\"ltr\">byte offset = RRN × record size = 5 × 40 = 200</span>المرجع: <bdi dir=\"ltr\">(L3, Direct access)</bdi>.",
     "الـ 240 جاية من <bdi dir=\"ltr\">6&nbsp;×&nbsp;40</bdi>، وده بيعامل الـ RRN كأنه بيبدأ من 1؛ أول record الـ RRN بتاعه 0، فالـ offset:<span class=\"ltr\">offset = 5 × 40 = 200</span>المرجع: <bdi dir=\"ltr\">(L3)</bdi>.",
     "الـ 45 جاية من <bdi dir=\"ltr\">5&nbsp;+&nbsp;40</bdi>، يعني جمعت بدل ما تضرب. والصح:<span class=\"ltr\">offset = RRN × record size = 200</span>المرجع: <bdi dir=\"ltr\">(L3)</bdi>."
    ]
   ],
   "extra": [
    [
     "دي طريقة الـ delimiter، مش الـ length indicators.",
     "الطريقة اللي فيها <bdi dir=\"ltr\">ISBN=… AU=… TI=…</bdi> هي الـ <bdi dir=\"ltr\">keyword = value</bdi>؛ الـ length indicators بتحط طول الـ field قبل كل field (05 52814…) (L3).",
     "صح. كل field قبله طوله:<span class=\"ltr\">05 + 52814, 05 + KNUTH, 07 + SORTING</span>",
     "كلمة SORTING فيها 7 characters مش 6. الطول اتعد غلط."
    ],
    [
     "هنا عدّيت characters الداتا بس وسبت الـ 2 delimiters (<code>|</code>).",
     "هنا زوّدت delimiter في الآخر والـ record مفيهوش.",
     "ده عدد الـ fields، مش عدد الـ bytes.",
     "صح. الحساب:<span class=\"ltr\">5 + 1 + 5 + 1 + 7 = 19 byte</span>زي ما السلايد بيعد:<span class=\"ltr\">5 + 1 + 7 + 1 + 19 = 33</span>"
    ],
    [
     "صح. الحساب:<span class=\"ltr\">record size = 24 + 4 + 4 = 32 B</span><span class=\"ltr\">offset = RRN × record size = 12 × 32 = 384</span>",
     "ده <bdi dir=\"ltr\">13&nbsp;×&nbsp;32</bdi>، وده بيعامل الـ RRNs كأنها بتبدأ من 1. أول record الـ RRN بتاعه 0.",
     "ده <bdi dir=\"ltr\">11&nbsp;×&nbsp;32</bdi>، غلطة بواحد في الاتجاه التاني.",
     "الـ 12 ده الـ RRN، مش الـ byte offset. والصح:<span class=\"ltr\">offset = RRN × record size = 12 × 32 = 384</span>المرجع: <bdi dir=\"ltr\">(L3, Direct access)</bdi>."
    ],
    [
     "الـ seekg بيحرك الـ GET pointer (القراية). الكتابة بتستخدم الـ put pointer.",
     "صح. الـ seekp بيحرك الـ put pointer (الكتابة)، والمكان هو <bdi dir=\"ltr\">7&nbsp;×&nbsp;50&nbsp;=&nbsp;350 byte</bdi> من البداية.",
     "الـ 400 جاية من <bdi dir=\"ltr\">8 × 50</bdi>، وده بيعامل الـ RRN كأنه بيبدأ من 1 فبيقع على الـ record اللي بعده.",
     "الـ offset لازم يتحسب من البداية (<code>ios::beg</code>)، مش من النهاية."
    ],
    [
     "الـ Origin 2 معناه نهاية الـ file، مش البداية.",
     "آخر record بيبدأ قبل النهاية بـ 20 byte، مش 60.",
     "صح. الـ Origin 2 معناه النهاية؛ والرجوع 60 byte معناه 3 records كل واحد 20 byte، فالقراية بتبدأ من تالت record من الآخر.",
     "تاني record من الآخر بيبدأ قبل الآخر بـ <bdi dir=\"ltr\">2&nbsp;×&nbsp;20&nbsp;=&nbsp;40 byte</bdi>، يعني:<span class=\"ltr\">fseek(fp, -40L, 2)</span>والـ −60L بتوصل للتالت من الآخر <bdi dir=\"ltr\">(L3)</bdi>."
    ],
    [
     "ده تعريف الـ PRIMARY key؛ الـ secondary key بيتستخدم في البحث وعادةً مبيميزش الـ record بشكل unique (L3).",
     "صح. الـ secondary key بنستخدمه في البحث بس عادةً مش بيميّز الـ record بشكل unique."
    ],
    [
     "دي ميزة الـ variable-length records.",
     "دي ميزة الـ <bdi dir=\"ltr\">keyword = value</bdi> fields.",
     "الـ fixed-length records بتضيع مساحة في الـ padding؛ ده عيبها.",
     "صح. كل record ليه نفس الحجم، فالـ offset بيتحسب كده:<span class=\"ltr\">offset = RRN × record size</span>"
    ],
    [
     "صح. الطول المتخزن في الأول بيقولك بالظبط تنط كام byte.",
     "مع الـ delimiters لازم تشيك كل byte لحد ما توصل للـ delimiter.",
     "ميزته إنه بيوصف نفسه وبيسمح إن fields تبقى ناقصة.",
     "الـ stream file مبيضيفش أي معلومات خالص، فمفيش حدود fields تنط لها؛ اللي بيديك كده هو الـ length indicator (L3, Stream files)."
    ],
    [
     "الـ Text files (زي الـ source code بتاع C) تقدر تشوفها في text editor؛ المزيكا لأ.",
     "صح. السلايدز بتدي الأفلام والمزيكا كأمثلة على الـ binary files.",
     "الـ <bdi dir=\"ltr\">\"Stream\"</bdi> ده logical file structure، مش تصنيف <bdi dir=\"ltr\">text/binary</bdi>.",
     "كون الـ file input أو output بيعتمد على البرنامج بيستخدمه إزاي."
    ],
    [
     "صح. الـ get pointer واقف في الآخر، فمكانه بيساوي عدد الـ bytes؛ وبعدين read واحدة وwrite واحدة بالحجم ده بينسخوا الـ file.",
     "الـ tellg بتقولك مكان الـ get الحالي، وفي آخر الـ file المكان ده هو حجم الـ file."
    ],
    [
     "صح. الـ field قيمة داتا وهو أصغر وحدة ليها معنى logical.",
     "الـ record مجموعة fields، يعني أكبر من الـ field.",
     "الـ stream سلسلة bytes من غير معلومات زيادة، مش وحدة logical.",
     "الـ primary key بيميّز الـ record، مش تعريف أصغر وحدة داتا."
    ],
    [
     "الـ stream file مفيهوش أي معلومات زيادة فمش بيجمع fields.",
     "صح. الـ record مجموعة fields بتكوّن وحدة logical واحدة.",
     "الـ binary file سلسلة bytes زي فيلم أو مزيكا.",
     "الـ delimiter علامة في آخر الـ field، مش مجموعة fields."
    ],
    [
     "ده تعريف الـ binary file، مش الـ text file.",
     "صح. الـ text file سلسلة characters (زي الـ source code بتاع C) وبيتشاف في text editor، أما الكلام ده فهو الـ binary file."
    ],
    [
     "الـ text والـ binary أنواع files، مش الـ 3 structures.",
     "دول طرق الـ field structure، مش الـ 3 file structures.",
     "صح. الـ 3 هم الـ stream والـ field والـ record structures.",
     "الـ input والـ output بيوصفوا البرنامج بيستخدم الـ file إزاي، والـ index file بيتستخدم مع الـ variable-length records."
    ],
    [
     "ده عيب الـ <bdi dir=\"ltr\">keyword&nbsp;=&nbsp;value</bdi>، والـ stream file مش بيضيف حاجة.",
     "الـ padding ده عيب الـ fixed-length fields والـ records.",
     "ده عيب الـ delimited fields، والـ stream file مفيهوش delimiters.",
     "صح. مفيش أي معلومات زيادة، فمش هنقدر نرجّع الـ records بشكلها المنظم."
    ],
    [
     "الـ stream file مش بيضيف أي فواصل ولا أي معلومات بين الـ fields.",
     "صح. الـ stream file مفيهوش معلومات زيادة، فمفيش طريقة نرجّع بيها الـ records منظمة."
    ],
    [
     "صح. كل field مكتوب على شكل <bdi dir=\"ltr\">keyword=value</bdi> فهو بيوصف نفسه.",
     "الـ length indicator كان هيحط طول الـ field قبل كل قيمة.",
     "الـ delimiter بيحط علامة زي | في آخر كل field ومن غير keywords.",
     "الـ fixed length كان هيعمل padding لأطوال ثابتة ومن غير keywords."
    ],
    [
     "الـ fixed-length fields مفيهاش أرقام قدامها، بيتعملها padding لأطوال ثابتة.",
     "مفيش delimiter زي | بين الـ fields.",
     "صح. الأرقام <bdi dir=\"ltr\">05</bdi> و <bdi dir=\"ltr\">05</bdi> و <bdi dir=\"ltr\">07</bdi> بتقول طول الـ field اللي بعدها.",
     "مفيش keywords زي <bdi dir=\"ltr\">ISBN=</bdi> في الـ record."
    ],
    [
     "إن الـ fields بتوصف نفسها دي ميزة الـ <bdi dir=\"ltr\">keyword&nbsp;=&nbsp;value</bdi>.",
     "دي ميزة الـ delimited fields.",
     "دي ميزة الـ length indicator.",
     "صح. الـ fixed-length fields سهلة في القراية والتخزين، بس بتضيّع مساحة في الـ padding."
    ],
    [
     "عيب الـ delimited إنها لازم تقارن كل byte بالـ delimiter، ومفيهاش keywords.",
     "صح. كتابة keyword مع كل field بتضيّع مساحة.",
     "الـ fixed-length بتضيّع مساحة في الـ padding مش الـ keywords.",
     "عيبها إن الـ fields الطويلة محتاجة أكتر من byte للطول."
    ],
    [
     "صح. ده عيب الـ length indicator، الـ fields الطويلة محتاجة أكتر من byte واحد للطول.",
     "الكلام صح، byte واحد مش كفاية لطول الـ fields الطويلة دي."
    ],
    [
     "صح. دي ميزة الـ delimited fields، والتمن إننا نقارن كل byte بالـ delimiter.",
     "الكلام صح، والمحاضرة بتقول إنها ميزة الـ delimited fields."
    ],
    [
     "الرقم ده ناقص 2، والمجموع <bdi dir=\"ltr\">5+7+25</bdi> يساوي 37.",
     "الـ 25 ده طول الـ title بس.",
     "صح. الحسبة:<span class=\"ltr\">5 + 7 + 25 = 37 bytes</span>",
     "الـ 3 ده عدد الـ fields مش عدد الـ bytes."
    ],
    [
     "الـ 4 ده طول FOLK نفسه مش الـ padding.",
     "الـ 7 ده حجم الـ field كله.",
     "الـ FOLK أقصر من 7 فلازم يتعمله padding.",
     "صح. الحسبة:<span class=\"ltr\">7 − 4 = 3</span>"
    ],
    [
     "صح. الحسبة:<span class=\"ltr\">4 + 1 + 10 = 15</span>",
     "الـ 14 نسي يعد الـ space، وهو جزء من الـ field.",
     "ده delimited field مش length indicator.",
     "ده <bdi dir=\"ltr\">keyword&nbsp;=&nbsp;value</bdi> مش length indicator."
    ],
    [
     "الـ 24 نسي الـ delimiters الاتنين.",
     "صح. الحسبة:<span class=\"ltr\">5 + 1 + 4 + 1 + 15 = 26</span>",
     "الـ 37 ده حجم الـ fixed-length record مش الـ record ده.",
     "الـ 33 ده طول record الـ CARROLL في الـ slide."
    ],
    [
     "هنا الـ fields بـ delimiters يعني variable-length.",
     "في الطريقة دي حجم الـ record بيتغير وبيتكتب في أوله.",
     "صح. fields بـ delimiters أو length indicators وبنعمل padding لحد الحجم الثابت.",
     "الـ stream file مفيهوش delimiters ولا padding."
    ],
    [
     "الـ ISBN هو 87359 اللي بعد الـ 33.",
     "الـ RRN رقم مكان الـ record ومش مكتوب في أوله.",
     "الـ record فيه 3 fields بس.",
     "صح. كل record بيبدأ بـ length indicator بيقول عدد الـ bytes بتاعته."
    ],
    [
     "صح. دي ميزة الـ variable-length records، وعيبها إننا محتاجين index file عشان ننط للـ record رقم i.",
     "الكلام صح، ودي الميزة اللي المحاضرة بتقولها للـ variable-length records."
    ],
    [
     "ده عيب الـ variable-length records مش الـ fixed-length.",
     "صح. الـ fixed-length records سهل ننط فيها للـ record رقم i، والـ index file محتاجينه مع الـ variable-length."
    ],
    [
     "الـ secondary key للبحث بس ومش unique عادةً.",
     "صح. الـ primary key بيميّز الـ record بشكل unique ومش بيتغير.",
     "الـ RRN رقم مكان الـ record، مش key.",
     "الـ length indicator بيخزن حجم الـ field أو الـ record."
    ],
    [
     "صح. الـ sequential search <bdi dir=\"ltr\">O(n)</bdi> فمناسب للـ pattern matching أو الـ files الصغيرة.",
     "لو عارفين الـ RRN بنستخدم الـ direct access وده <bdi dir=\"ltr\">O(1)</bdi>.",
     "النط لـ record بيتعمل بالـ direct access بالـ offset.",
     "مع الـ index file نقدر ننط على طول من غير ما نقرا كل الـ records."
    ],
    [
     "صح. الـ direct access بيعمل seek على طول لأول الـ record لما نكون عارفين الـ RRN.",
     "الكلام صح، معرفة الـ RRN هي اللي بتخلي الـ direct access ممكن."
    ],
    [
     "العد بيبدأ من 0، فالـ RRN 1 ده تاني record.",
     "الـ record size بيستخدم في حساب الـ offset مش الـ RRN.",
     "صح. أول record الـ RRN بتاعه 0 واللي بعده 1.",
     "الـ primary key بيميّز محتوى الـ record، أما الـ RRN فهو مكانه وبيبدأ من 0."
    ],
    [
     "الـ 124 ده <bdi dir=\"ltr\">31×4</bdi>، يعني الـ desc بس مش الـ record كله.",
     "الـ 195 ده <bdi dir=\"ltr\">39×5</bdi> وده offset الـ RRN 5.",
     "الـ 39 ده حجم record واحد.",
     "صح. الحسبة:<span class=\"ltr\">size = 31 + 4 + 4 = 39, offset = 4 × 39 = 156</span>"
    ],
    [
     "صح. الحسبة:<span class=\"ltr\">RRN = 1200 / 60 = 20</span>",
     "الـ 21 ده لو بدأنا العد من 1، هو الـ record رقم 21 بس الـ RRN بتاعه 20.",
     "الـ 1140 ده offset الـ record اللي قبله.",
     "الـ 72000 ده ضرب بدل القسمة."
    ],
    [
     "الـ 0 معناه البداية.",
     "الـ 1 معناه المكان الحالي.",
     "صح. الـ 0 للبداية والـ 1 للمكان الحالي والـ 2 للنهاية.",
     "مفيش origin رقمه 3، الـ origins هما 0 و 1 و 2 بس."
    ],
    [
     "الـ origin 2 هو النهاية فده بيروح للآخر.",
     "صح. offset 0 من الـ origin 0 يعني بداية الـ file.",
     "الـ origin 1 هو المكان الحالي، فده مش بيتحرك.",
     "ده بيرجع 10 bytes من المكان الحالي."
    ],
    [
     "الـ <code>ios::beg</code> يقابل الـ origin 0 يعني البداية.",
     "الـ <code>ios::end</code> يقابل الـ origin 2 يعني النهاية.",
     "ده بيحرك الـ put pointer لقدام 10 مش لورا.",
     "صح. الـ origin 1 هو <code>ios::cur</code> والـ <bdi dir=\"ltr\">−10</bdi> بيرجع 10 bytes."
    ],
    [
     "الـ seekg بيحرك الـ get pointer، والـ put بيحركه الـ seekp.",
     "صح. الـ seekg بيحرك الـ get pointer (القراية) والـ seekp بيحرك الـ put pointer (الكتابة)."
    ],
    [
     "الـ 25 ده حجم الـ record مش عددهم.",
     "الـ 19 ده آخر RRN، لكن العدد 20.",
     "صح. الـ tellg في الآخر بيدي حجم الـ file، والحسبة:<span class=\"ltr\">500 / 25 = 20</span>",
     "الـ 12500 ده ضرب بدل القسمة."
    ],
    [
     "صح. بعد ما نروح للآخر وناخد الحجم بنرجّع الـ get pointer للبداية، وبعدين read واحدة و write واحدة.",
     "الكلام صح، من غيرها الـ read هتبدأ من آخر الـ file."
    ],
    [
     "الـ seekg بيحرك الـ get pointer وبيحدد المكان بس، مش بيكتب.",
     "صح. بعد ما الـ seekp يحط الـ put pointer عند الـ offset، الـ write بيكتب فوق الـ record القديم.",
     "الـ seekp بيحرك الـ put pointer للـ record بس، مش بيكتب حاجة.",
     "الـ tellg بيقول مكان الـ get pointer بس."
    ],
    [
     "الـ file اللي البرنامج بيكتب فيه اسمه output file.",
     "صح. الـ input files البرنامج بيقرا منها، والـ output files بيكتب فيها."
    ],
    [
     "صح. الـ Seek بشكل عام بينقلك للـ byte offset اللي بتديهوله.",
     "الكلام صح، ده مثال المحاضرة نفسه."
    ]
   ]
  },
  "4": {
   "notes": [
    {
     "h": "الـ file organizations الأساسية",
     "pts": [
      "طريقة الـ file organization بتحدد <b>استراتيجية مكان الـ record</b> (record placement strategy) والعلاقة بين <b>الـ key value</b> بتاع الـ record والـ <b>relative address</b> بتاعه.",
      "الهدف: <b>retrieve</b> بكفاءة (الجار الـ logical، الـ records اللي بتحقق شرط، record عشوائي) و<b>update</b> بكفاءة (الـ insert والـ delete والـ modify).",
      "الكفاءة بتتقاس بـ <b>عدد الـ disk accesses</b>: كل ما يقل كل ما يبقى أحسن.",
      "استراتيجيات الـ access:<br>• الـ <b>sequential search</b> بطيء وبـ <bdi dir=\"ltr\">O(n)</bdi><br>• الـ <b>direct access</b> بيجيب الـ record في read واحدة، <bdi dir=\"ltr\">O(1)</bdi>.",
      "الطرق هي الـ <b>unordered (heap) file</b> والـ <b>ordered (sequential) file</b> والـ <b>indexing</b> والـ <b>hashing</b>."
     ],
     "figH": {
      "fp-access-strat": "الـ sequential search قصاد الـ direct access: بنعدّ الـ disk accesses"
     }
    },
    {
     "h": "الـ Unordered file أو الـ heap file",
     "pts": [
      "مجموعة records <b>مش مترتبة</b> متخزنة <b>بترتيب دخولها</b>، بغض النظر عن الـ key. وبيتسمى كمان unordered sequential file أو <b>pile</b> file.",
      "بيدعم الـ <bdi dir=\"ltr\">create/destroy</bdi> والـ <bdi dir=\"ltr\">open/close</bdi> والـ <bdi dir=\"ltr\">insert/delete</bdi>. والـ records بتتعرف بـ <b>record id (rid)</b>.",
      "الـ <b>Retrieve</b>: بالـ <b>linear search</b> بس.",
      "الـ <b>Insert في الآخر</b>: بسيط وكفء، access واحد عشان تقرا آخر page وواحد عشان تكتبها تاني.<br>بس فيه عيب كبير: <b>بيسمح بـ records متكررة (duplicates)</b> (مثلًا لو عملت insert للـ record <bdi dir=\"ltr\">(4, Ali, CS)</bdi> عند offset 80).",
      "الـ <b>Delete</b>: تلاقي الـ record، تمسحه <b>physically أو logically</b>، وتكتبه تاني."
     ]
    },
    {
     "h": "مثال heap file (records حجمها 20 byte)",
     "figH": {
      "fp-heap-file": "الـ heap file: الـ insert في الآخر والـ duplicates والـ delete"
     }
    },
    {
     "h": "الـ cost model",
     "pts": [
      "• الـ <b>B</b> هو عدد الـ data pages (والـ page هنا هي الـ block)<br>• الـ <b>R</b> هو عدد الـ records في كل page<br>• الـ <b>D</b> هو متوسط الوقت عشان تقرا/تكتب disk page<br>• الـ <b>C</b> هو متوسط الوقت عشان تعالج record.",
      "العمليات:<br>• الـ <b>Scan</b> (تجيب كل الـ records)<br>• الـ <b>equality search</b> (<bdi dir=\"ltr\">\"sid&nbsp;=&nbsp;23\"</bdi>)<br>• الـ <b>range search</b> (<bdi dir=\"ltr\">\"name after Smith\"</bdi>)<br>• الـ <b>Insert</b><br>• الـ <b>Delete</b> (بالـ rid)."
     ]
    },
    {
     "h": "تكاليف الـ Heap file",
     "pts": [
      "الـ <b>Scan</b> تكلفته:<span class=\"ltr\">B(D + RC)</span>لأنك بتقرا B pages، وتعالج R records في كل واحدة.",
      "الـ <b>Equality search</b>: <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC)</bdi>. في المتوسط بتعمل scan لنص الـ file. ولو مفيش حاجة مطابقة، بتعمل scan للـ file كله.",
      "الـ <b>Range search</b> تكلفته:<span class=\"ltr\">B(D + RC)</span>لأن الـ records المطابقة ممكن تبقى في أي حتة، فلازم تعمل scan للـ file كله.",
      "الـ <b>Insert</b> تكلفته <b><bdi dir=\"ltr\">2D&nbsp;+&nbsp;C</bdi></b>. تجيب آخر page، تضيف الـ record، وتكتبها تاني.",
      "الـ <b>Delete</b> تكلفته:<span class=\"ltr\">search cost + C + D</span>"
     ]
    },
    {
     "h": "الـ Ordered file أو الـ sequential file",
     "pts": [
      "مجموعة records <b>مترتبة</b> متخزنة بترتيب الـ <b>key value</b>. والـ records بيتعملها access بالتسلسل من الأول للآخر.",
      "الـ Insert: الـ record الجديد بيروح لمكان محدد بالظبط، فـ <b>كل الـ records اللي الـ key بتاعها أكبر بتتحرك مكان واحد ناحية الآخر</b>. والـ delete والـ update محتاجين العكس.",
      "مثال: لو عملت insert للـ record <bdi dir=\"ltr\">(4, Ali, CS)</bdi> في الـ records <bdi dir=\"ltr\">1, 2, 3, 5</bdi> هيتحط عند offset 60، والـ record بتاع Ahmed (5) هيتزق لـ 80."
     ],
     "figH": {
      "fp-sorted-insert": "الـ insert في الـ ordered file: كل key أكبر بيتزق"
     }
    },
    {
     "h": "تكاليف الـ Sorted file",
     "pts": [
      "الـ <b>Scan</b> تكلفته:<span class=\"ltr\">B(D + RC)</span>",
      "الـ <b>Equality search</b> تكلفته:<span class=\"ltr\"><b>D·log₂B + C·log₂R</b></span>يعني binary search على الـ pages، وبعدين binary search جوا الـ page.",
      "الـ <b>Range search</b> تكلفته هي الـ search cost + تكلفة إنك تجيب الـ records المطابقة.",
      "الـ <b>Insert</b>:<span class=\"ltr\">search cost + 2 × (0.5B(D + RC)) = search + B(D + RC)</span>بتقرا وتكتب تاني نص الـ file في المتوسط.",
      "الـ <b>Delete</b>: زي الـ insert بالظبط: <bdi dir=\"ltr\">search + B(D&nbsp;+&nbsp;RC)</bdi>."
     ],
     "figH": {
      "fp-search-compare": "الـ equality search: خطي في الـ heap file وثنائي (binary) في الـ sorted file"
     }
    },
    {
     "h": "جدول مقارنة التكاليف",
     "figH": {
      "fp-cost-calc": "حاسبة تكلفة الـ heap والـ sorted والـ hashed files"
     }
    },
    {
     "h": "إزاي تقرا اختيارات الامتحان",
     "pts": [
      "الامتحانات بتفك كلمة \"search +\" لـ formulas.<br>• الـ delete في الـ sorted file تكلفته:<span class=\"ltr\"><b>Dlog₂B + Clog₂R + B(D+RC)</b></span><br>• الـ delete في الـ hashed file تكلفته:<span class=\"ltr\"><b>1.25B(D+RC) + C + D</b></span>وده في الإجابة النموذجية (بتستخدم الـ hashed scan cost كـ \"search\").",
      "الـ hashed scan بيبقى <b><bdi dir=\"ltr\">1.25B(D+RC)</bdi></b> لإن الـ hash buckets عادةً بتتساب مليانة حوالي 80%، فبيبقى فيه pages أكتر بـ 1.25 مرة."
     ]
    }
   ],
   "cards": [
    "استراتيجية مكان الـ record + العلاقة بين الـ key value والـ relative address.",
    "عدد الـ disk accesses (كل ما يقل أحسن).",
    "الـ records مش مترتبة، متخزنة بترتيب دخولها؛ وبيتسمى كمان pile file.",
    "الـ Linear search بس.",
    "بيسمح بـ records متكررة (duplicates).",
    "عدد الـ Pages، الـ <bdi dir=\"ltr\">records/page</bdi>، وقت قراية/كتابة الـ page، وقت معالجة الـ record.",
    "<span class=\"ltr\">B(D + RC)</span>",
    "<span class=\"ltr\">0.5B(D + RC)</span>",
    "<span class=\"ltr\">2D + C</span>",
    "<span class=\"ltr\">D·log₂B + C·log₂R</span>",
    "<span class=\"ltr\">search + 2·(0.5B(D + RC)) = search + B(D + RC)</span>",
    "<span class=\"ltr\">1.25B(D + RC)</span>",
    "<span class=\"ltr\">H + D + 0.5RC</span>",
    "كل الـ records اللي الـ key بتاعها أكبر لازم تتزق مكان واحد ناحية الآخر."
   ],
   "qa": [
    "الـ record بيتضاف في آخر page: تقرا آخر page (D)، تضيف الـ record (C) وتكتبها تاني (D)، يبقى 2D + C. والعيب إنه بيسمح بـ records متكررة.",
    "بعد ما تلاقي المكان، كل الـ records اللي بعده بتتزق خطوة. في المتوسط نص الـ file (0.5B pages) لازم يتقري ويتكتب تاني، يبقى <bdi dir=\"ltr\">2 × 0.5B(D+RC)</bdi>.",
    "في المتوسط الـ record بيتلاقي بعد ما تعمل scan لنص الـ pages. كل page بتكلف D عشان تتقري + RC عشان تشيك على الـ R records بتوعها. ولو مفيش record مطابق، بتعمل scan للـ file كله <bdi dir=\"ltr\">B(D+RC)</bdi>.",
    "الحساب:<span class=\"ltr\">B(D+RC) = 100 × (15 + 50×0.1) = 100 × 20 = 2000 ms</span>"
   ],
   "quiz": [
    [
     "ده الـ <bdi dir=\"ltr\">insert/delete</bdi> بتاع الـ SORTED file، يعني binary search تكلفته <bdi dir=\"ltr\">Dlog₂B + Clog₂R</bdi>، وبعدين إعادة كتابة نص الـ file مرتين بتكلفة <bdi dir=\"ltr\">B(D + RC)</bdi>. الـ heap insert بيعمل append وخلاص <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
     "دي لازقة الـ search cost بتاع الـ sorted file في الـ heap insert 2D + C؛ مفيش operation في الـ cost table ليها الـ formula دي. الـ heap insert مش محتاج search (L4).",
     "الـ <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan بتاع الـ HASHED file (الـ buckets مليانة ~80%)؛ الـ heap insert بيلمس آخر page بس: <bdi dir=\"ltr\">2D + C (L4, Cost table)</bdi>.",
     "صح. تقرا آخر page، تضيف الـ record، وتكتبها تاني."
    ],
    [
     "ده الـ <bdi dir=\"ltr\">insert/delete cost</bdi> بتاع الـ SORTED file (binary search + تزحيق نص الـ file)؛ الـ hashed scan بيقرا كل الـ <bdi dir=\"ltr\">bucket pages (L4, Cost table)</bdi>.",
     "دي خالطة الـ sorted search مع الـ heap insert 2D + C؛ مش موجودة في الـ cost table، والـ hashed scan فيها <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC) (L4)</bdi>.",
     "صح. الـ Buckets مليانة ~80%، فالـ pages بتبقى 1.25×.",
     "الـ <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan cost بتاع الـ HEAP والـ SORTED files؛ الـ hashed pages مليانة ~80% بس، فالـ hashed scan بيبقى 1.25 مضروبة في ده <bdi dir=\"ltr\">(L4, Cost table)</bdi>."
    ],
    [
     "الـ 2D + C ده الـ insert بتاع الـ HEAP file (تقرا آخر page، تضيف، تكتبها تاني)؛ الـ sorted delete لازم يعمل search ويزحّق records (L4, Cost table).",
     "ده الـ scan cost بس؛ جزء الـ search ناقص.",
     "الـ <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan بتاع الـ HASHED file؛ الـ sorted delete هو <bdi dir=\"ltr\">binary search + B(D&nbsp;+&nbsp;RC) (L4, Cost table)</bdi>.",
     "صح. الأول search (binary)، وبعدين تزق نص الـ file (قراية وكتابة)."
    ],
    [
     "الـ 2D + C ده الـ INSERT cost بتاع الـ heap؛ الـ equality search لازم يعمل scan على الـ pages لحد ما يلاقي الـ match (L4, Heap file costs).",
     "صح. الـ heap file ملوش ترتيب، فبيتعمله scan linear؛ وفي المتوسط الـ match بيتلاقى بعد نص الـ file: <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC) (L4, Heap file costs)</bdi>.",
     "الـ <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC) + C + D</bdi> ده الـ delete بتاع الـ HASHED file في الـ model answer، مش <bdi dir=\"ltr\">heap search (L4, Reading the exam choices)</bdi>.",
     "الـ Dlog₂B + Clog₂R ده binary search، يعني الـ equality search بتاع الـ SORTED file؛ الـ heap file ملوش ترتيب فمينفعش يستخدمه (L4, Cost table)."
    ],
    [
     "الـ Dlog₂B + Clog₂R ده الـ EQUALITY search بتاع الـ sorted file؛ الـ scan لازم يجيب كل record، يعني يقرا الـ B pages كلها (L4, Sorted file costs).",
     "صح. الـ scan بيجيب كل record، فبيقرا كل الـ B pages (D لكل واحدة) ويعالج R records في كل page (RC): <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi>، زي الـ heap scan بالظبط <bdi dir=\"ltr\">(L4, Sorted file costs)</bdi>.",
     "الـ <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan بتاع الـ HASHED file (الـ pages مليانة ~80%)؛ الـ sorted file فيه B pages مليانة، فهو <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC) (L4)</bdi>.",
     "الـ <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC)</bdi> ده الـ equality search بتاع الـ HEAP file (نص الـ file في المتوسط)؛ الـ scan بيقرا الـ file كله <bdi dir=\"ltr\">(L4)</bdi>."
    ],
    [
     "الـ Dlog₂B + Clog₂R ده الـ equality search بتاع الـ SORTED file، مش hashed delete (L4, Cost table).",
     "الـ <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi> ده الـ SCAN cost بتاع الـ <bdi dir=\"ltr\">heap/sorted</bdi>؛ الـ hashed delete في الـ model answer هو <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC) + C + D (L4, Reading the exam choices)</bdi>.",
     "صح حسب الإجابة النموذجية: search + C + D.",
     "الـ <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC)</bdi> ده الـ equality search بتاع الـ HEAP file؛ الـ hashed delete هو search + C + D، ومكتوب في الـ <bdi dir=\"ltr\">model answer 1.25B(D&nbsp;+&nbsp;RC) + C + D (L4)</bdi>."
    ],
    [
     "الـ binary search محتاج الـ records تبقى مترتبة بالـ key، بس الـ heap file بيخزنها بترتيب دخولها، فمينفعش (L4, Heap file).",
     "صح. الـ records بتتخزن بترتيب دخولها بغض النظر عن الـ key، فالمحاضرة بتقول إن الـ retrieval في الـ heap file بيبقى بالـ linear search بس (L4, Heap file).",
     "الـ hashing محتاج hashed file العناوين فيه بتتحسب من الـ key؛ الـ heap file بيخزن الـ records بترتيب الدخول وخلاص (L4).",
     "الـ B-tree index ده indexing structure منفصل؛ الـ heap file العادي ملوش index، فالـ linear search بس هو الممكن (L4)."
    ],
    [
     "الـ append سريع: قراية واحدة لآخر page وكتابة واحدة، 2D + C. العيب الخطير بتاعه إنه بيسمح بالـ duplicates (L4, Heap file).",
     "صح. الـ append عمره ما بيشيك على الـ keys الموجودة، فنفس الـ key ممكن يدخل مرتين (زي record تاني <bdi dir=\"ltr\">4, Ali, CS</bdi> عند offset 80) (L4, Heap file).",
     "تزحيق الـ records اللي الـ key بتاعها أكبر ناحية الآخر ده بيحصل في الـ SORTED (sequential) file، مش الـ heap file (L4, Ordered file).",
     "الـ hash function بتاعة الـ hashed files؛ الـ heap file بيعمل append في الآخر من غير ما يحسب أي address (L4)."
    ],
    [
     "الـ append في الآخر ده الـ insert بتاع الـ heap file؛ في الـ sorted file هيبوّظ ترتيب الـ keys، فلازم الـ records تتزحّق (L4, Ordered file).",
     "صح. الـ record الجديد بيروح لمكانه بالظبط حسب الـ key، فكل الـ records اللي الـ key بتاعها أكبر بتتنقل location واحد ناحية الآخر (زي 4 بيروح offset 60 و 5 بيتزحّق لـ 80) (L4, Ordered file).",
     "الـ hash table بتاع الـ hashed files؛ الـ sequential file بيحافظ على ترتيب الـ keys وبيزحّق الـ records في الـ insert (L4).",
     "ترتيب الـ keys لازم يتحافظ عليه، فالـ record بيروح لمكان محدد وكل الـ keys الأكبر بتتزحّق ناحية الآخر (L4, Ordered file)."
    ],
    [
     "الـ 4000 ms دي:<span class=\"ltr\">200 × (10 + 10) = 4000 ms</span>ودي الـ SCAN الكامل <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi>؛ الـ equality search بيعمل scan على نص الـ file في المتوسط <bdi dir=\"ltr\">(L4, Heap file costs)</bdi>.",
     "صح. الـ equality search تكلفته <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC)</bdi>، يعني:<span class=\"ltr\">0.5 × 200 × (10 + 10 × 1) = 100 × 20 = 2000 ms</span>المرجع: <bdi dir=\"ltr\">(L4, Heap file costs)</bdi>.",
     "الـ 21 ms جاية من <bdi dir=\"ltr\">2&nbsp;×&nbsp;10&nbsp;+&nbsp;1</bdi>، ودي الـ INSERT cost بتاع الـ heap يعني <bdi dir=\"ltr\">2D&nbsp;+&nbsp;C</bdi>، مش الـ <bdi dir=\"ltr\">equality search (L4)</bdi>.",
     "الـ 1000 ms جاية من <bdi dir=\"ltr\">0.5&nbsp;×&nbsp;200&nbsp;×&nbsp;10</bdi>، يعني شالت الـ RC term (10 records × 1 ms لكل page)؛ والقيمة الصح:<span class=\"ltr\">0.5 × 200 × 20 = 2000 ms</span>المرجع: <bdi dir=\"ltr\">(L4)</bdi>."
    ]
   ],
   "extra": [
    [
     "الـ 8800 ms دي:<span class=\"ltr\">400 × (12 + 20 × 0.5) = 8800 ms</span>ودي الـ SCAN cost يعني <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi>؛ الـ insert بيقرا آخر page ويكتبها تاني بس <bdi dir=\"ltr\">(L4)</bdi>.",
     "ده الـ equality-search cost، <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC)</bdi>.",
     "هنا عدّيت D واحدة بس. آخر page لازم تتقري <b>وكمان</b> تتكتب تاني.",
     "صح. الحساب:<span class=\"ltr\">Insert = 2D + C = 2 × 12 + 0.5 = 24.5 ms</span>"
    ],
    [
     "صح. الحساب:<span class=\"ltr\">D·log₂B + C·log₂R = 10 × 8 + 1 × 4 = 84 ms</span>",
     "بدّلت الـ logs، فحسبت:<span class=\"ltr\">D·log₂R + C·log₂B = 40 + 8</span>",
     "هنا استخدمت log₂B في الاتنين (<bdi dir=\"ltr\">80&nbsp;+&nbsp;8</bdi>). الجزء بتاع الـ record بيستخدم log₂R.",
     "ده الـ equality search بتاع الـ HEAP، <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC)</bdi>."
    ],
    [
     "ده <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi> بس. نسيت تزود الـ search cost.",
     "صح. الحساب:<span class=\"ltr\">Search + 2 × 0.5B(D + RC) = 84 + 256 × (10 + 16) = 84 + 6656 = 6740 ms</span>",
     "هنا زقيت نص الـ file مرة واحدة بس (<bdi dir=\"ltr\">84&nbsp;+&nbsp;3328</bdi>). نص الـ file لازم يتقري <b>ويتكتب</b>:<span class=\"ltr\">2 × 0.5B(D + RC)</span>",
     "ده الـ search cost بس؛ متجاهل تزقيق الـ records اللي بعده."
    ],
    [
     "ده الـ search cost بس. نسيت + C + D.",
     "هنا استخدمت الـ full scan (6656) كـ search. في المتوسط بتعمل scan لنص الـ file بس.",
     "صح. الحساب:<span class=\"ltr\">Search = 0.5 × 256 × (10 + 16) = 3328</span><span class=\"ltr\">delete = 3328 + 1 + 10 = 3339 ms</span>",
     "الـ 21 ms جاية من <bdi dir=\"ltr\">2&nbsp;×&nbsp;10&nbsp;+&nbsp;1</bdi>، ودي الـ INSERT cost بتاع الـ heap يعني <bdi dir=\"ltr\">2D&nbsp;+&nbsp;C</bdi>؛ الـ delete لازم الأول يعمل search على نص الـ file، وبعدين يضيف <bdi dir=\"ltr\">C&nbsp;+&nbsp;D (L4)</bdi>."
    ],
    [
     "ده الـ heap file، اللي الـ record بيتضاف فيه في الآخر ومن غير ما نهتم بالترتيب.",
     "الـ records 4 و6 <b>و</b>7 كلهم الـ key بتاعهم أكبر، فالتلاتة بيتحركوا.",
     "الـ records 1 و2 الـ key بتاعهم أصغر، فبيفضلوا مكانهم.",
     "صح. كل الـ records اللي الـ key بتاعها أكبر (<bdi dir=\"ltr\">4,&nbsp;6,&nbsp;7</bdi>) بتتحرك مكان واحد ناحية الآخر، والـ key 3 بيدخل عند offset 40."
    ],
    [
     "صح. ده التعريف اللي في السلايدز.",
     "تجهيز وformatting الـ storage media دي مهمة من مهام الـ file MANAGEMENT (L1)؛ الـ organization method بيحدد مكان الـ records والعلاقة بين الـ key والـ address (L4).",
     "الـ sectors per cluster ده إعداد physical للـ disk من L2؛ الـ file organization method بيحدد مكان الـ records والعلاقة بين الـ key والـ address (L4).",
     "ده عن الـ file managers، مش طرق الـ organization."
    ],
    [
     "حجم الـ record بيأثر على المساحة، بس السلايدز بتقيس الكفاءة بطريقة تانية.",
     "صح. كل ما الـ disk accesses تقل، كل ما الـ organization يبقى أكفأ.",
     "ده تفصيلة في الـ logical design، مش مقياس الكفاءة.",
     "وقت الـ CPU صغير جنب الـ disk access؛ السلايدز بتعد الـ disk accesses."
    ],
    [
     "صح. الـ records المطابقة ممكن تبقى في أي حتة في file مش مترتب، فلازم كل page تتقري.",
     "الـ heap file مفيهوش ترتيب نستفيد منه، فالـ range search تكلفته <bdi dir=\"ltr\">B(D + RC)</bdi>، زي الـ scan بالظبط."
    ],
    [
     "الـ indexing ده organization method منفصل (هو والـ heap والـ sequential والـ hashing)؛ الاسم التاني للـ heap file هو pile file (L4).",
     "الـ sorted file هو الـ file المترتب (ORDERED أو sequential).",
     "صح. الـ heap file بيتسمى كمان unordered sequential file أو pile file.",
     "الـ hashed file بيحسب address كل record بـ hash function."
    ],
    [
     "نص الـ file ده المتوسط لما الـ record يكون موجود. لو مفيش تطابق مش هتقدر توقف بدري.",
     "صح. لو مفيش record مطابق، لازم تعمل scan للـ file كله، <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi>."
    ]
   ]
  },
  "5": {
   "notes": [
    {
     "h": "ليه الـ hashing؟",
     "pts": [
      "الـ Hashing تقنية بحث مفيدة في عمل الـ indexes. والدافع الأساسي ليها إنها <b>تحسّن وقت البحث</b>.",
      "وقت البحث:<br>• الـ simple indexes مع binary search بـ <b><bdi dir=\"ltr\">O(log<sub>2</sub>&nbsp;N)</bdi></b><br>• الـ B-trees بـ <b><bdi dir=\"ltr\">O(log<sub>k</sub>&nbsp;N)</bdi></b><br>• الـ hashing بـ <b><bdi dir=\"ltr\">O(1)</bdi></b>."
     ],
     "figH": {
      "fp-search-time": "وقت البحث: الـ binary search قصاد الـ B-tree قصاد الـ hashing"
     }
    },
    {
     "h": "يعني إيه hashing؟",
     "pts": [
      "إنك تعرف مكان الـ key بمجرد ما تبص على الـ key نفسه. وعشان كده بنصمم <b>hash function</b>.",
      "الـ hash function <b><bdi dir=\"ltr\">h(k)</bdi></b> بتحوّل الـ <b>key</b> لـ <b>address</b>. والـ address space بيتحدد من الأول، مثلًا 1000 address متاحين، فالـ h بتحوّل كل الـ keys الممكنة U لـ <bdi dir=\"ltr\">{0, 1, …, 999}</bdi>.",
      "الـ Hashing <b>شبه الـ indexing</b> في إنه بيربط الـ key بـ <b>relative record address</b>. بس فيه فرقين مهمين: في الـ hashing <b>مفيش علاقة واضحة بين الـ key والمكان</b> (randomizing)، وممكن 2 keys مختلفين <b>يتحوّلوا لنفس الـ address</b> (collision).",
      "الـ address بتاع كل record بيتحدد بـ algorithm رياضي. وده اسمه <b>hashed</b> file organization.",
      "الـ <b>bucket</b> هو وحدة تخزين تقدر تشيل record واحد أو أكتر في الـ hash file."
     ]
    },
    {
     "h": "أول hash function: اضرب أول حرفين (slides 8 و 9 و 23 و 24)",
     "pts": [
      "عندنا 1000 address: بناخد الـ ASCII codes بتاعة <b>أول حرفين</b>، ونضربهم، وناخد <b>آخر 3 أرقام</b>:<span class=\"ltr\">h(key) = product mod 1000</span>",
      "الإجابة بتترسم كجدول \"RAM addresses\": بتكتب العناوين من 000 لـ 999 على الشمال وقصاد كل عنوان الـ key بتاعه:<span class=\"ltr\">293 COLE, 692 DEAN, 934 EVANS</span>",
      "الـ function دي مش كويسة: بتستخدم حرفين بس، وفيه حروف بتتكرر كتير في بداية الأسامي (أسامي كتير بتبدأ بـ \"JO\" وقليل بـ \"XZ\")، فالـ records بتتجمع حوالين عناوين معينة."
     ]
    },
    {
     "h": "الـ Collisions",
     "pts": [
      "ممكن 2 keys مختلفين يتحوّلوا لـ <b>نفس الـ address</b>. وده اسمه <b>collision</b>.",
      "الـ keys اللي بيحصل بينهم collision اسمهم <b>synonyms</b>. مع الـ function بتاعة الحرفين، أي كلمة أول حرفين فيها L و O هيتخبطوا:<span class=\"ltr\">h(LOWELL) = h(LOCK) = h(OLIVER) = 4</span>",
      "إنك تمنع الـ collisions خالص <b>صعب جدًا</b>، فلازم يبقى عندنا طرق نتعامل بيها معاهم."
     ],
     "figH": {
      "fp-collisions": "الـ collisions والـ synonyms: بنعمل hash للـ keys في 10 addresses"
     }
    },
    {
     "h": "3 طرق نقلل بيهم الـ collisions",
     "pts": [
      "<b>1. نفرّق الـ records</b> بإننا نختار hash function كويسة توزّعهم بشكل شبه عشوائي. الأحسن (Best): كل record ليه address لوحده. الأسوأ (Worst): كلهم على address واحد. المقبول (Acceptable): شوية بس بيتخبطوا.",
      "<b>2. نستخدم ذاكرة زيادة</b>: نكبّر الـ address space، مثلًا نحجز 5000 address بدل 1000. العيب: مساحة ضايعة. لو 75 record في 1000 address يبقى 7.5% بس مستخدم و 92.5% ضايع.",
      "<b>3. نحط أكتر من record عند نفس الـ address</b>: يعني <b>buckets</b>. لو الـ record حجمه 80 byte والـ physical record حجمه 512:<span class=\"ltr\">⌊512 / 80⌋ = 6 records</span>فكل address يستحمل خمس synonyms."
     ]
    },
    {
     "h": "الـ packing density",
     "pts": [
      "بتقيس الـ file مليان قد إيه. الـ N عدد الـ addresses، والـ b عدد الـ records في كل address (حجم الـ bucket)، والـ r عدد الـ records في الـ file:<span class=\"ltr\">Packing density = r / (b × N)</span>",
      "مثال السلايد فيه 750 record:<br>• في 1000 مكان كل واحد بيشيل record:<span class=\"ltr\">750 / 1000 = 75%</span>• في 500 مكان والـ bucket بيشيل 2:<span class=\"ltr\">750 / (2 × 500) = 75%</span>يعني نفس الـ density.",
      "لما الـ packing density تبقى <b>أكبر من 1</b> لازم يبقى فيه <b>overflow area</b>."
     ],
     "figH": {
      "fp-packing": "الـ packing density: نفس الـ records بأشكال مختلفة"
     }
    },
    {
     "h": "طرق الـ hashing: 1. الـ simple hashing algorithm (fold and add)",
     "pts": [
      "<b>الخطوة 1</b>: نحوّل الـ key لأرقام (ASCII codes). عدد الـ characters لازم يبقى <b>زوجي</b> (6 أو 8 أو 10 أو 12 أو أكتر)، ونكمّله بـ <b>spaces</b> (الكود 32).",
      "<b>الخطوة 2، الـ fold and add</b>: نقطّع الرقم لحتت (كل كودين جنب بعض)، ونجمعهم، وناخد الباقي على عدد prime وهو <b>19937</b>.",
      "<b>الخطوة 3</b>: نقسم على حجم الـ address space (<b>يفضّل يبقى prime</b>، والسلايدز بتستخدم 101) والباقي هو الـ home address.",
      "مثال كامل على LOWELL بـ 12 character:<span class=\"ltr\">7679 + 8769 + 7676 + 3232 + 3232 + 3232 = 33820<br>33820 mod 19937 = 13883<br>13883 mod 101 = <b>46</b></span>"
     ],
     "figH": {
      "fp-fold": "الـ fold and add خطوة بخطوة على الـ 4 keys بتوع السلايدز"
     }
    },
    {
     "h": "الـ simple hash function بالـ C++ (Midterm Model A)",
     "pts": [
      "دي الـ \"Implementation (1)\" في السلايدز. الـ loop بتاخد الحروف اتنين اتنين، والـ % 19937 بتخلي المجموع محدود، والـ % maxAddress بتديك الـ home address.",
      "‡ خلي بالك: الكود ده <b>بيضرب</b> كل حرفين في بعض (68 في 69)، لكن المثال اليدوي <b>بيحطهم جنب بعض</b> (6869). عشان الكود يطابق المثال السطر يبقى:<pre>sum = sum + 100*key[j]\n          + key[j+1];</pre>امشي على السؤال: لو قال اكتب الـ function اكتب الكود ده، ولو قال احسب H(DEAN) امشي بخطوات الـ fold and add.",
      "‡ الـ \"Implementation (2)\" في slide 22 مكتوب فيها:<pre>sum = (sum * 100 * key[j]\n       * key[j+1]) % 19937;</pre>بالشكل ده النتيجة دايمًا 0، لأن الـ sum بيبدأ بـ 0 وبيتضرب بس. الصح إنه جمع:<pre>sum = (sum + 100*key[j]\n       + key[j+1]) % 19937;</pre>وفيها الـ mod جوه الـ loop."
     ],
     "figH": {
      "fp-hash-fn": "الـ hash function خطوة بخطوة: من الـ key لحد الـ home address بتاعه"
     }
    },
    {
     "h": "طرق hashing تانية: الـ mid-square والـ radix transformation",
     "pts": [
      "لما ميبقاش فيه فرق طبيعي بين الـ keys، بنجرب <b>randomization</b>.",
      "<b>2. الـ mid-square method</b>: نربّع الـ key وناخد النص. مثال على 453:<span class=\"ltr\">453² = 205209 → 52</span>والـ address ده بين 00 و 99.",
      "<b>3. الـ radix transformation</b>: نحوّل الرقم لـ base تاني وبعدين نقسم على أكبر address. الـ addresses من 0 لـ 99 والـ key هو 453:<span class=\"ltr\">453 = 3×121 + 8×11 + 2 = (382)₁₁<br>382 mod 99 = 85</span>"
     ]
    },
    {
     "h": "حل الـ collision 1: الـ progressive overflow (linear probing)",
     "pts": [
      "<b>نضيف key</b>: نروح للـ home address بتاعه <bdi dir=\"ltr\">h(k)</bdi>. لو فاضي نحطه فيه. لو مشغول نجرب اللي بعده لحد ما نلاقي مكان فاضي. واللي بعد آخر مكان هو 0 (<b>wrap around</b>).",
      "مثال السلايد، الـ table حجمه 23:<span class=\"ltr\">COLE 20, BATES 21, ADAMS 21, DEAN 22, EVANS 20</span>النتيجة:<span class=\"ltr\">20 COLE, 21 BATES, 22 ADAMS, 0 DEAN, 1 EVANS</span>",
      "<b>ندوّر على key</b>: نروح <bdi dir=\"ltr\">h(k)</bdi>، لو موجود خلاص. لو لأ نكمل على اللي بعده لحد ما نلاقيه أو نقابل <b>مكان فاضي</b> (يبقى مش موجود):<span class=\"ltr\">EVANS: 20, 21, 22, 0, 1 → found<br>MOURA (h = 22): 22, 0, 1, 2 → not found<br>SMITH (h = 19): 19 → not found</span>",
      "الميزة: <b>البساطة</b>. العيب: لو فيه collisions كتير بتتكوّن <b>clusters</b> من الـ records، زي المثال ده."
     ],
     "figH": {
      "fp-probe": "الـ progressive overflow: نضيف، وبعدين ندوّر"
     }
    },
    {
     "h": "الـ search length",
     "pts": [
      "الـ <b>search length</b> = عدد الـ accesses اللي محتاجينها عشان نجيب record.<span class=\"ltr\">average = (sum of search lengths) / (number of records)</span>",
      "في المثال:<span class=\"ltr\">COLE 1, BATES 1, ADAMS 2, DEAN 2, EVANS 5<br>(1 + 1 + 2 + 2 + 5) / 5 = 2.2</span>"
     ]
    },
    {
     "h": "حل الـ collision 2 و 3: الـ chaining والـ separate overflow area",
     "pts": [
      "<b>2. الـ chained progressive overflow</b>: زي الـ progressive overflow، بس الـ synonyms <b>مربوطين ببعض بـ pointers</b>. الهدف نقلل الـ search length للـ records اللي جوه الـ clusters.",
      "مثال:<span class=\"ltr\">ADAMS 20, BATES 21, COLES 20, DEAN 21, EVANS 24, FLINT 20</span>في الطريقتين الـ records قاعدة من 20 لـ 25. والـ next بالترتيب:<span class=\"ltr\">22, 23, 25, −1, −1, −1</span>والـ −1 يعني آخر الـ chain. الـ average search length:<span class=\"ltr\">progressive: 15 / 6 = 2.5<br>chained: 10 / 6 ≈ 1.7</span>",
      "<b>3. الـ chained with a separate overflow area</b>: الـ records الزيادة بتروح منطقة لوحدها. الـ linked list بتبدأ من الـ home address في الـ <b>primary data area</b> وبتكمل في الـ <b>overflow area</b>. نفس الـ keys:<span class=\"ltr\">primary: 20 ADAMS → 0, 21 BATES → 1, 24 EVANS −1<br>overflow: 0 COLES → 2, 1 DEAN −1, 2 FLINT −1</span>",
      "مع الـ buckets نفس الفكرة (slide 16): كل main bucket بيشيل كذا record ومعاه record pointer. لما يتملي، الـ pointer بيوديك لـ overflow bucket، والـ NULL هو آخر الـ list."
     ],
     "figH": {
      "fp-chain": "الـ 3 طرق على نفس الـ 6 keys"
     }
    },
    {
     "h": "تكاليف الـ Hashed file",
     "pts": [
      "الـ <b>Scan</b>: الـ pages بتتساب مليانة حوالي <b>80%</b> عشان نسيب مكان للإضافات الجاية ونقلل الـ overflow pages، فعدد الـ pages 1.25 مرة قد الـ unordered file.",
      "الـ <b>Equality search</b>: تحديد الـ page بيكلّف H، ولو الـ bucket عبارة عن <b>page واحدة</b> (من غير overflow pages) قرايتها بـ D، وبنشيّك على نص الـ records في المتوسط.",
      "الـ <b>Insert</b> والـ <b>delete</b>: لازم نلاقي الـ page ونعدّلها ونكتبها تاني: تكلفة الـ search زائد C + D."
     ],
     "figH": {
      "fp-hash-costs": "تكاليف الـ hashed file: الـ scan والـ buckets مليانة 80%، والـ equality search"
     }
    }
   ],
   "cards": [
    "بتحوّل الـ key لـ address.",
    "لما 2 keys مختلفين بيطلعوا نفس الـ address بعد الـ hash.",
    "الـ keys اللي بيحصل بينهم collision (نفس الـ address).",
    "وحدة تخزين بتشيل record واحد أو أكتر في الـ hash file.",
    "بالترتيب:<span class=\"ltr\">O(log N) / O(log_k N) / O(1)</span>",
    "<span class=\"ltr\">H + D + 0.5RC</span>",
    "الـ Hashing بيبوّظ ترتيب الـ keys، فلازم تعمل scan للـ file كله (1.25B pages).",
    "الـ address بتاع كل record بيتحدد بـ algorithm رياضي.",
    "نفرّق الـ records بـ hash function كويسة، ونستخدم ذاكرة زيادة، ونحط أكتر من record في الـ address (buckets).",
    "القانون:<span class=\"ltr\">r / (b × N)</span>",
    "نحوّل لـ ASCII (عدد زوجي ونكمّل بـ spaces)، نجمع الـ pairs وناخد mod 19937، وبعدين mod حجم الـ address space.",
    "نربّع وناخد النص:<span class=\"ltr\">453² = 205209 → 52</span>",
    "لو الـ home address مشغول نجرب اللي بعده (وبنلف من الآخر للأول) لحد ما نلاقي مكان فاضي.",
    "لما نلاقي الـ key، أو عند أول مكان فاضي (يبقى مش موجود).",
    "مجموع الـ search lengths على عدد الـ records.",
    "لما الـ packing density تبقى أكبر من 1."
   ],
   "qa": [
    "الحل:<pre>int Hash(char key[12],\n         int maxAddress){\n  int sum=0;\n  for(int j=0;j&lt;12;j+=2)\n    sum += key[j]*key[j+1];\n  sum %= 19937;\n  return sum % maxAddress;\n}</pre>",
    "الـ collision بيحصل لما 2 keys مختلفين يطلعوا نفس الـ address. والـ keys دول اسمهم synonyms.",
    "الـ hash function بتحسب الـ address على طول من الـ key، فبيبقى <bdi dir=\"ltr\">O(1)</bdi>. أما الـ simple index فمحتاج binary search بـ <bdi dir=\"ltr\">O(log&nbsp;N)</bdi>، والـ B-tree محتاج <bdi dir=\"ltr\">O(log_k&nbsp;N)</bdi>.",
    "الحل:<span class=\"ltr\">DEAN: 23143 mod 19937 = 3206; mod 101 = 75<br>EVANS: 28360 mod 19937 = 8423; mod 101 = 40<br>COLE: 24144 mod 19937 = 4207; mod 101 = 66</span>",
    "أولًا نفرّق الـ records بـ hash function كويسة. ثانيًا نستخدم ذاكرة زيادة (نكبّر الـ address space) وعيبها المساحة الضايعة. ثالثًا نحط أكتر من record عند نفس الـ address، يعني buckets.",
    "الجدول:<span class=\"ltr\">20 COLE, 21 BATES, 22 ADAMS, 0 DEAN, 1 EVANS</span>الـ search lengths والمتوسط:<span class=\"ltr\">(1 + 1 + 2 + 2 + 5) / 5 = 2.2</span>",
    "الـ progressive overflow: الـ synonym بيروح أول مكان فاضي؛ بسيطة بس بتعمل clusters والبحث بيطول. الـ chained: نفس الأماكن بس الـ synonyms مربوطين بـ pointers، فالبحث بيزور الـ synonyms بس. الـ separate overflow area: أول record بس في الـ primary area والباقي في منطقة لوحدها في linked list، ولازمة لما الـ packing density تعدّي 1."
   ],
   "quiz": [
    [
     "الـ sequential (ordered) file بيحط الـ records بترتيب قيمة الـ key؛ مفيش algorithm بيحسب الـ address بتاع كل record (L4, Ordered file).",
     "الـ indexed file بيلاقي الـ records عن طريق index (lookup) structure منفصل، مش بإنه يحسب الـ address بـ formula (L5, Why hashing?).",
     "صح. في الـ hashed file organization الـ <bdi dir=\"ltr\">hash function h(k)</bdi>، وهي mathematical algorithm، بتحسب الـ address بتاع كل record من الـ key بتاعه <bdi dir=\"ltr\">(L5, What is hashing?)</bdi>.",
     "الـ <bdi dir=\"ltr\">\"None\"</bdi> غلط لأن المحاضرة مسمية الـ organization دي بالظبط: hashed، واللي فيها <bdi dir=\"ltr\">h(k)</bdi> بتحسب الـ <bdi dir=\"ltr\">address (L5)</bdi>."
    ],
    [
     "صح. المحاضرة بتعرّف الـ bucket إنه unit of storage تقدر تشيل record واحد أو أكتر في الـ hash file (L5, What is hashing?).",
     "مصطلح تخزين عام، مش مصطلح الـ hashing.",
     "الـ blocks دي الطريقة اللي الـ DBMS بينظم بيها الـ tracks physically (L2)؛ في الـ hash file وحدة التخزين اسمها bucket (L5).",
     "الـ nodes بتاعة الـ trees والـ linked lists (زي الـ B-trees)؛ وحدة التخزين في الـ hash file هي الـ bucket (L5)."
    ],
    [
     "ليها علاقة، بس الحدث نفسه اسمه collision.",
     "صح. لما two keys مختلفين يتحولوا بالـ <bdi dir=\"ltr\">h(k)</bdi> لنفس الـ address، الحدث ده اسمه collision؛ والـ keys نفسهم اسمهم <bdi dir=\"ltr\">synonyms (L5, Collisions)</bdi>.",
     "الـ synonyms دي الـ KEYS اللي بتعمل collision (بيطلعوا نفس الـ address)؛ الحدث نفسه اسمه collision (L5, Collisions).",
     "الـ fragmentation هي المساحة المهدرة جوه الـ sector لما الـ records متقعدش فيه بالظبط (L2)؛ ملهاش علاقة بإن two keys ياخدوا نفس الـ address (L5)."
    ],
    [
     "الـ <bdi dir=\"ltr\">O(n)</bdi> ده الـ sequential search، اللي بيقرا الـ records واحد واحد؛ الـ hashing بيحسب الـ address على طول <bdi dir=\"ltr\">(L3, L5)</bdi>.",
     "الـ <bdi dir=\"ltr\">O(log&nbsp;N)</bdi> ده simple index بندور فيه بالـ binary search؛ الـ hashing أسرع، <bdi dir=\"ltr\">O(1) (L5, Why hashing?)</bdi>.",
     "الـ <bdi dir=\"ltr\">O(log_k&nbsp;N)</bdi> ده search time بتاع الـ B-trees؛ الـ hashing بيروح للـ address على طول، <bdi dir=\"ltr\">O(1) (L5, Why hashing?)</bdi>.",
     "صح. الـ <bdi dir=\"ltr\">h(k)</bdi> بتحسب address الـ record مباشرة من الـ key، فالـ search time مبيزيدش مع N، وبيبقى <bdi dir=\"ltr\">O(1)</bdi>، مقابل <bdi dir=\"ltr\">O(log&nbsp;N)</bdi> للـ index و <bdi dir=\"ltr\">O(log_k&nbsp;N)</bdi> للـ <bdi dir=\"ltr\">B-tree (L5, Why hashing?)</bdi>."
    ],
    [
     "الـ hashing مبيرتبش حاجة؛ بالعكس هو بيبوّظ ترتيب الـ keys (وعشان كده الـ range search في الـ hashed file بيعمل scan على الـ file كله) (L5).",
     "صح. القسمة على الـ prime 19937 بتخلي الـ folded sum محدود فمبيعملش overflow؛ وبعدين الـ % maxAddress في الآخر بتحوله للـ home address (L5, Simple hash function).",
     "الـ function بتحسب address بس؛ الـ synonyms مجرد keys صادف إنهم أخدوا نفس الـ address، والـ % 19937 مبتدورش عليهم (L5).",
     "الـ hashing هنا للـ addressing، مش للـ security."
    ],
    [
     "صح. تحسب الـ hash (H)، تقرا page واحدة (D)، وتعمل scan لنص الـ page في المتوسط.",
     "الـ <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC)</bdi> ده الـ equality search بتاع الـ HEAP file (scan على نص الـ file)؛ الـ hashing بيقرا page واحدة بس <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
     "الـ D·log₂B + C·log₂R ده binary search، يعني الـ equality search بتاع الـ SORTED file؛ الـ hashing بيحسب الـ page على طول (L4, Cost table).",
     "الـ 2D + C ده الـ insert بتاع الـ HEAP file (تقرا آخر page وتكتبها تاني)، مش search (L4, Cost table)."
    ]
   ],
   "extra": [
    [
     "صح. الحساب:<span class=\"ltr\">65 × 66 = 4290; 67 × 68 = 4556; sum = 8846</span><span class=\"ltr\">8846 % 19937 = 8846; 8846 % 100 = 46</span>",
     "هنا نطيت آخر خطوة % maxAddress. الـ address لازم يبقى في 0..99.",
     "هنا جمعت الـ 4 codes (266) بدل ما تضرب كل 2 في بعض.",
     "الـ 90 جاية من <bdi dir=\"ltr\">4290&nbsp;%&nbsp;100</bdi>، يعني استخدمت أول pair بس (<bdi dir=\"ltr\">65&nbsp;×&nbsp;66</bdi>)؛ لازم تضيف التاني:<span class=\"ltr\">67 × 68 = 4556</span>والنتيجة:<span class=\"ltr\">8846 % 100 = 46</span>المرجع: <bdi dir=\"ltr\">(L5)</bdi>."
    ],
    [
     "الـ addresses مختلفة:<span class=\"ltr\">30 mod 13 = 4, 44 mod 13 = 5</span>",
     "صح. الحساب:<span class=\"ltr\">27 mod 13 = 1, 53 mod 13 = 1</span>يعني الاتنين بيطلعوا نفس الـ address، فبيحصل بينهم collision ويبقوا synonyms.",
     "الـ addresses مختلفة:<span class=\"ltr\">19 mod 13 = 6, 33 mod 13 = 7</span>",
     "الـ addresses مختلفة:<span class=\"ltr\">40 mod 13 = 1, 64 mod 13 = 12</span>"
    ],
    [
     "ده خارج القسمة (<bdi dir=\"ltr\">1234&nbsp;/&nbsp;101&nbsp;≈&nbsp;12</bdi>)، مش الباقي.",
     "هنا استخدمت آخر رقمين، مش باقي القسمة على 101.",
     "صح. الحساب:<span class=\"ltr\">101 × 12 = 1212, 1234 - 1212 = 22</span>",
     "الـ addresses من 0 لـ 100، فالـ 101 برا الـ address space."
    ],
    [
     "هنا عملت scan للـ page كلها (<bdi dir=\"ltr\">RC&nbsp;=&nbsp;10</bdi>) بدل نصها في المتوسط.",
     "هنا سبت H، اللي هو وقت حساب الـ hash.",
     "هنا سبت الجزء 0.5RC بتاع إنك تشيك على الـ records اللي في الـ page.",
     "صح. الحساب:<span class=\"ltr\">1 + 10 + 0.5 × 20 × 0.5 = 1 + 10 + 5 = 16 ms</span>"
    ],
    [
     "المحاضرة بتقول العكس: في الـ hashing مفيش علاقة واضحة بين الـ key والـ location؛ الـ <bdi dir=\"ltr\">h(k)</bdi> هي اللي بتحسبه <bdi dir=\"ltr\">(L5, What is hashing?)</bdi>.",
     "صح. الـ hash function هي اللي بتحسب الـ address، ومفيش علاقة واضحة بين الـ key والمكان."
    ],
    [
     "صح. الـ records اللي في الـ range ممكن تبقى في أي bucket، فلازم كل page تتقري.",
     "مينفعش تنط أي pages؛ كل الـ 1.25B pages بتتقري.",
     "الـ 1.25 ده عن عدد الـ pages، مش عدد مرات حساب الـ hash.",
     "الـ Binary search محتاج records مترتبة، والـ hashed file مش كده."
    ],
    [
     "عدد الـ data pages ده اسمه B في الـ cost model؛ الـ H هو الوقت اللي بياخده حساب الـ hash function (L4–L5, Cost model).",
     "صح. تحسب <bdi dir=\"ltr\">h(k)</bdi> (الـ H)، تقرا الـ page الواحدة (D)، وتشيك على نص الـ records بتاعتها في المتوسط (0.5RC).",
     "الـ Cylinder height ده مصطلح من هندسة الـ disk في Lecture 2.",
     "الـ collisions مش موجودة في الـ formula؛ الـ H هو وقت حساب <bdi dir=\"ltr\">h(k)</bdi>، والـ D قراية page واحدة، والـ 0.5RC تشييك نص الـ records اللي فيها <bdi dir=\"ltr\">(L5)</bdi>."
    ],
    [
     "ده شغل sum % 19937 (القسمة على الـ prime).",
     "دمج الـ characters كـ pairs ده سطر الـ folding:<span class=\"ltr\">sum += key[j] * key[j+1]</span>والسطر الأخير بيحوّل الـ sum لجوه الـ <bdi dir=\"ltr\">address space (L5)</bdi>.",
     "صح. باقي القسمة على حجم الـ address space هو الـ home address.",
     "الـ function بتحسب address بس؛ مش بتكتشف الـ collisions."
    ],
    [
     "صح. الـ address space بيتحدد من الأول، والـ h بتحوّل كل الـ keys الممكنة جواه.",
     "السلايدز بتستخدم المثال ده بالظبط: 1000 address، فالـ h بتحوّل الـ keys لـ 0..999."
    ],
    [
     "كل page بتتقري مرة واحدة؛ التكلفة الزيادة جاية من إن الـ pages أكتر.",
     "الـ scan بيقرا كل page ورا التانية وعمره ما بيحسب <bdi dir=\"ltr\">h(k)</bdi>؛ الـ 0.25 الزيادة جاية من إن الـ pages مليانة ~80% بس <bdi dir=\"ltr\">(L5)</bdi>.",
     "الـ hashing مبيرتبش الـ file؛ بيبعتر الـ records حسب <bdi dir=\"ltr\">h(k)</bdi>. الـ factor 1.25 جاي من إن الـ buckets مليانة ~80% <bdi dir=\"ltr\">(L5)</bdi>.",
     "صح. لأن <bdi dir=\"ltr\">1 / 0.8 = 1.25</bdi>، فبيبقى فيه 1.25B pages لازم تتقري."
    ]
   ]
  },
  "6": {
   "notes": [
    {
     "h": "يعني إيه index؟",
     "pts": [
      "الـ <b>index</b> جدول فيه list من الـ <b>keys</b>، وكل key معاه <b>reference field</b> بيشاور على الـ record اللي فيه المعلومة. يعني باختصار أزواج <b>مترتبة بالـ key</b>:<span class=\"ltr\">(key, reference)</span>",
      "الـ <b>key</b> ممكن يبقى primary أو secondary. والـ <b>reference</b> يا إما relative record address يا إما block address.",
      "بنستخدمه ليه؟<br>• بيخليك <b>ترتب الـ file من غير ما تحرّك الـ records بتاعته</b><br>• بيديك <b>direct access للـ files اللي فيها variable-length records</b><br>• <b>مش محتاج تعيد تنظيم الـ file أو ترتّبه</b>."
     ]
    },
    {
     "h": "أنواع الـ index",
     "pts": [
      "فيه 3 أنواع: الـ <b>simple / primary</b> index، والـ <b>multiple / secondary</b> indexes، والـ <b>clustering</b> index.",
      "ومن ناحية الحجم فيه نوعين: الـ <b>sparse</b> فيه <b>بعض</b> الـ search-key values بس، والـ <b>dense</b> فيه entry لـ <b>كل</b> search-key value.",
      "الـ <b>index entry</b> عبارة عن search-key value ومعاها pointers على record واحد أو أكتر ليهم نفس القيمة."
     ]
    },
    {
     "h": "الـ clustered والـ unclustered",
     "pts": [
      "<b>الـ clustered</b>: ترتيب الـ data records <b>هو نفسه أو قريب من</b> ترتيب الـ data entries في الـ index. في الرسمة الأسهم مش بتقاطع بعض.",
      "<b>الـ unclustered</b>: ترتيب الـ records عشوائي وبيتحدد بمكانها الفعلي بس، ومفيش طريقة معقولة نرتب بيها الـ entries زيه. في الرسمة الأسهم داخلة في بعض.",
      "الـ file بيترتب بترتيب واحد بس، فمفيش غير <b>clustering index واحد لكل file</b> بحد أقصى."
     ]
    },
    {
     "h": "الـ dense والـ sparse",
     "pts": [
      "الـ index يبقى <b>dense</b> لو فيه entry واحد على الأقل لكل search-key value موجودة في الـ file. والـ sparse عادةً <b>أصغر بكتير</b> من الـ dense.",
      "<b>مينفعش تعمل sparse index إلا لو clustered</b>. وعشان كده فيه <b>sparse index واحد بس</b> بحد أقصى لكل file.",
      "ومن ناحية تانية فيه optimization techniques مفيدة جدًا بتعتمد على إن الـ index يبقى dense.",
      "مثال slide 9: الـ file مترتب بالاسم في 3 blocks. الـ <b>sparse</b> على الاسم فيه أول اسم في كل block بس:<span class=\"ltr\">Ashby, Cass, Smith</span>والـ <b>dense</b> على السن فيه entry لكل record:<span class=\"ltr\">22, 25, 30, 33, 40, 44, 44, 50</span>"
     ],
     "figH": {
      "fp-dense": "الـ sparse على الاسم والـ dense على السن: دوس على أي entry"
     }
    },
    {
     "h": "الـ primary index",
     "pts": [
      "فيه الـ primary key ومعاه pointer على الـ record في الـ file. وكل entry <b>بيحدد record واحد بس</b>.",
      "الـ binary search على الـ data file المترتب بياخد <bdi dir=\"ltr\"><b>log₂ b</b></bdi> block accesses. لكن لو الـ index حجمه b<sub>i</sub> blocks بس، بندوّر فيه وبعدين نقرا الـ data block:<span class=\"ltr\">log₂ b<sub>i</sub> + 1</span>"
     ]
    },
    {
     "h": "الـ clustering index",
     "pts": [
      "بيتعمل على data file مترتب، بس مترتب على <b>non-key field</b>، عكس الـ primary index اللي لازم الـ ordering field بتاعه يبقى ليه <b>قيمة مختلفة لكل record</b>.",
      "فيه <b>entry لكل قيمة مختلفة</b>، والـ entry بيشاور على <b>أول data block</b> فيه records بالقيمة دي.",
      "ده مثال تاني على الـ <b>nondense</b> index، والـ insertion والـ deletion معاه سهلين نسبيًا.",
      "مثال slide 14: الـ file مترتب بالـ DEPTNUMBER:<span class=\"ltr\">1 1 1 2 | 2 3 3 3 | 3 3 4 4 | 5 5 5 5 | 6 6 6 6 | 6 8 8 8</span>والـ index فيه:<span class=\"ltr\">1, 2, 3, 4, 5, 6, 8</span>الـ entry بتاع 2 بيشاور على أول block لأن أول 2 موجودة فيه."
     ]
    },
    {
     "h": "الـ secondary index",
     "pts": [
      "الـ secondary key ممكن يحدد <b>أكتر من record</b>. مثال slide 15 على الـ GPA:<span class=\"ltr\">3.1 → 15, 3.0 → 25, 3.0 → 75, 2.5 → 0, 2.2 → 45</span>وعلى الـ St-name:<span class=\"ltr\">Adam 15, Ahmed 0, Ali 45, Mona 25, Omer 75</span>",
      "عادةً محتاج <b>مساحة أكبر ووقت بحث أطول</b> من الـ primary index، لأن <b>عدد الـ entries أكبر</b>.",
      "بس <b>التحسين</b> مع الـ secondary أكبر بكتير: من غيره هنعمل <b>linear search</b> على الـ data file، أما من غير الـ primary index لسه نقدر نعمل binary search على الـ file الأساسي."
     ]
    },
    {
     "h": "إزاي تحل مسألة index",
     "pts": [
      "الفرق الوحيد بين المسألتين هو <b>عدد الـ entries</b> (blocks ولا records) وهتقارن بإيه (binary ولا linear search). والباقي كله زي بعضه.",
      "الـ blocking factor بنقرّبه <b>لتحت</b> (الـ record مش بيتقسم على 2 blocks)، وعدد الـ blocks أو الـ accesses بنقرّبه <b>لفوق</b>."
     ],
     "figH": {
      "fp-index-acc": "المثالين بتوع السلايدز، ومعاهم أحجام تانية تجربها"
     }
    },
    {
     "h": "مثال 1: primary index",
     "pts": [
      "المعطيات:<span class=\"ltr\">N = 30,000 records, block = 1024 B, R = 100 B<br>V = 9 B, P = 6 B</span>والمطلوب: وفّرنا كام block access؟",
      "من غير index:<span class=\"ltr\">Bfr = ⌊1024 / 100⌋ = 10<br>b = 30000 / 10 = 3000 blocks<br>⌈log₂ 3000⌉ = 12 block accesses</span>",
      "بالـ index:<span class=\"ltr\">entry = 9 + 6 = 15 B<br>Bfr(i) = ⌊1024 / 15⌋ = 68<br>entries = #blocks = 3000<br>b(i) = ⌈3000 / 68⌉ = 45 blocks<br>⌈log₂ 45⌉ + 1 = 6 + 1 = 7</span>",
      "اللي وفّرناه:<span class=\"ltr\">12 − 7 = 5 block accesses</span>"
     ]
    },
    {
     "h": "مثال 2: secondary index",
     "pts": [
      "نفس الـ file. من غير index بنعمل linear search:<span class=\"ltr\">b / 2 = 3000 / 2 = 1500 block accesses</span>",
      "بالـ index:<span class=\"ltr\">entries = #records = 30000<br>b(i) = ⌈30000 / 68⌉ = 442 blocks<br>⌈log₂ 442⌉ + 1 = 9 + 1 = 10</span>",
      "اللي وفّرناه:<span class=\"ltr\">1500 − 10 = 1490 block accesses</span>الـ index هنا أكبر (442 block قصاد 45) بس المكسب أكبر بكتير."
     ]
    },
    {
     "h": "العمليات الأساسية على الـ simple index",
     "pts": [
      "<b>1. نعمل الـ files</b>: الأول نعمل الـ data file بالداتا بتاعته، وبعدين index file فاضي بـ primary key. الـ primary key ممكن يبقى الـ record ID لوحده أو تركيبة من أكتر من field.",
      "<b>2. نحمّل الـ index في الـ memory قبل ما نستخدمه</b>: بيبقى <b>array of records</b>، وبنحمّله sequentially وبنقرا عدد كبير من الـ index records القصيرة مرة واحدة.",
      "<b>3. نكتب الـ index تاني من الـ memory بعد ما نخلص</b>: لو الـ index اتغير لازم الداتا الجديدة تتكتب.",
      "<b>4. نضيف records</b>: بنعدّل الـ files الاتنين. في الـ data file الـ record يروح <b>أي مكان</b>، بس لازم نحفظ الـ <b>byte offset</b> بتاعه. الـ index مترتب، فمكانه هناك مهم: بنزق كل الـ entries اللي بعده.",
      "<b>5. نمسح records</b>: بنمسح الـ entry من الـ index ونحطه في الـ <b>AVAIL LIST</b> (index للـ records المتاحة). والداتا نفسها بتفضل: <b>logical deletion</b>.",
      "<b>6. نعدّل الـ index حسب تغييرات الـ data file</b>:<br>• لو التغيير في الـ <b>key field</b>: نعتبره <b>مسح وبعده إضافة</b><br>• لو مش في الـ key: لو حجم الـ record زي ما هو نعدّل الـ record بس، ولو الحجم اتغير نعمل delete وبعدها insert."
     ],
     "figH": {
      "fp-index-ops": "مسح وإضافة مع الـ index والـ AVAIL LIST"
     }
    },
    {
     "h": "الـ multikey file organization: الـ inverted file",
     "pts": [
      "الـ <b>multikey file organization</b> معناها إن الـ records بنوصلها بـ <b>أكتر من key</b>. مثلًا في البنك صاحب الحساب بيدوّر برقم الحساب، وموظف القروض عايز الحسابات اللي ليها overdue limit معين. الـ file متخزن sequentially بالـ primary key، وفيه أكتر من index على keys مختلفة. وفيه طريقتين: <b>inverted file</b> و <b>multi-list</b>.",
      "<b>1. الـ inverted file</b>: الـ inversion index فيه <b>كل</b> القيم اللي الـ key واخدها في الـ file دلوقتي، وكل entry بيشاور على <b>كل الـ records</b> اللي ليها القيمة دي. وبنقول إن الـ file <b>inverted على الـ key ده</b>.",
      "مترتب بالـ inversion index، فينفع <b>binary search</b>. وكل ما نضيف record في الـ data file لازم نضيف الـ entry بتاعه في الـ inverted file.",
      "أهم خصائص الـ inverted list: الـ attributes بيتعملها index، و index واحد لكل نوع key (في الـ database كل field ليه index). <b>الميزة</b>: بحث سريع. <b>العيب</b>: محتاج مساحة كبيرة.",
      "مثال slide 32 (الـ records من A لـ E):<span class=\"ltr\">E#: 510 B, 620 E, 750 D, 800 A, 950 C<br>Occupation: Analyst → B, C ; Programmer → A, D, E<br>Gender: female → B, C, D ; male → A, E<br>Salary: 9000 E, 10000 A, 12000 C, D, 15000 B</span>"
     ]
    },
    {
     "h": "الـ multi-list file organization",
     "pts": [
      "<b>2. الـ multi-list</b>: الـ index فيه كل قيم الـ secondary key زي الـ inverted، بس الـ entry بيشاور على <b>أول</b> record بس. والـ record ده فيه pointer على اللي بعده، وهكذا: يعني <b>linked list من الـ records</b> لكل قيمة.",
      "الـ chains عادةً <b>bidirectional</b> وأحيانًا <b>circular</b> عشان نحسّن الـ update.",
      "مثال slide 35، كل entry فيه value و length و pointer:<span class=\"ltr\">Occupation: analyst 2 B ; programmer 3 E<br>Sex: female 3 B ; male 2 E<br>Salary: ≤9000 1 E ; ≤12000 3 D ; ≤15000 1 B<br>E# (max in list): 700 2 B ; 900 2 D ; 1100 1 C</span>",
      "ولو مشينا ورا الـ chains:<span class=\"ltr\">programmer: E → D → A<br>female: B → D → C<br>salary ≤12000: D → A → C<br>E# ≤700: B → E</span>والـ link اللي قيمته 0 هو آخر الـ chain."
     ],
     "figH": {
      "fp-multikey": "نفس السؤال بالـ inverted file وبالـ multi-list"
     }
    },
    {
     "h": "الـ multi-list قصاد الـ inverted list",
     "pts": [
      "<b>أوجه الشبه</b>: الـ index ممكن يبقى جدول أو tree، والـ entries ممكن تبقى مترتبة أو لأ.",
      "<b>الاختلافات</b> في الجدول. والـ query response بتاع الـ inverted file <b>أحسن</b> من الـ multi-list."
     ]
    },
    {
     "h": "مصطلحات من الـ revision بتاعة الدكاترة",
     "pts": [
      "الـ <b>clustered index</b>: الـ search key بتاعه هو اللي مرتب الـ file (وبيتسمى كمان primary). والـ <b>nonclustered هو نفسه الـ secondary</b>: ترتيبه مختلف عن ترتيب الـ file.",
      "الـ <b>multilevel index</b>: index فيه مستويين أو أكتر (index على الـ index)، وبنستخدمه لما الـ index نفسه يبقى كبير.",
      "الـ <b>composite search key</b>: الـ search key اللي فيه أكتر من attribute.",
      "الـ <b>bulk loading</b>: إضافة عدد كبير من الـ entries في الـ index مرة واحدة.",
      "لو ضفنا record والـ search-key value بتاعته مش موجودة في الـ index: الـ system بيضيف <b>index entry بالقيمة دي في مكانها المناسب</b>."
     ]
    }
   ],
   "cards": [
    "جدول من الأزواج، مترتب بالـ key:<span class=\"ltr\">(key, reference)</span>",
    "ترتيب من غير ما نحرّك الـ file، و direct access للـ variable-length records، ومش محتاجين نعيد ترتيب الـ file.",
    "فيه entry لكل search-key value في الـ file.",
    "فيه بعض القيم بس، ولازم يبقى clustered، وواحد بس لكل file، والـ entries بتشاور على blocks.",
    "ترتيب الـ records زي ترتيب الـ index entries أو قريب منه.",
    "على file مترتب بـ non-key field، و entry لكل قيمة مختلفة بيشاور على أول block فيه القيمة.",
    "واحد لكل data block، يعني عددهم = عدد الـ blocks.",
    "واحد لكل record، يعني عددهم = عدد الـ records.",
    "القانون:<span class=\"ltr\">⌈log₂ b(i)⌉ + 1</span>والـ 1 لقراية الـ data block.",
    "بالترتيب:<span class=\"ltr\">⌈log₂ b⌉ / b/2</span>",
    "الـ index بتاع الـ records الممسوحة (المتاحة)، وبنستخدمه في الـ logical deletion.",
    "نعتبره مسح وبعده إضافة.",
    "كل entry بيشاور على كل الـ records اللي ليها القيمة (طوله متغير).",
    "كل entry بيشاور على أول record بس، والباقي chain (طوله ثابت).",
    "index فيه مستويين أو أكتر.",
    "search key فيه أكتر من attribute.",
    "إضافة عدد كبير من الـ entries مرة واحدة."
   ],
   "qa": [
    "الـ index جدول فيه keys وكل key معاه reference على مكان الـ record. مميزاته: ترتيب من غير ما نحرّك الـ file، و direct access للـ variable-length records، ومش محتاجين نعيد تنظيم أو ترتيب الـ file.",
    "الـ dense: فيه entry لكل قيمة، أكبر، وفيه optimization techniques بتحتاجه، وينفع clustered أو لأ. الـ sparse: entries لبعض القيم بس، أصغر بكتير، ولازم clustered، فواحد بس لكل file.",
    "الحل:<span class=\"ltr\">Bfr = 10 ; b = 3000 ; ⌈log₂ 3000⌉ = 12<br>entry = 15 ; Bfr(i) = 68 ; b(i) = ⌈3000 / 68⌉ = 45<br>⌈log₂ 45⌉ + 1 = 7<br>saved = 12 − 7 = 5</span>",
    "الحل:<span class=\"ltr\">without = 3000 / 2 = 1500<br>b(i) = ⌈30000 / 68⌉ = 442<br>⌈log₂ 442⌉ + 1 = 10<br>saved = 1500 − 10 = 1490</span>",
    "لأن الـ entries أكتر (واحد لكل record بدل واحد لكل block)، فبيبقى أكبر والبحث فيه أطول. بس من غيره هنعمل linear search، أما من غير الـ primary لسه فيه binary search، فالمكسب أكبر بكتير (1490 قصاد 5 في المثال).",
    "الستة بالترتيب: نعمل الـ files، نحمّل الـ index في الـ memory، نكتبه تاني بعد الاستخدام، نضيف records، نمسح records، نعدّل الـ index حسب التغييرات.",
    "الشبه: الـ index جدول أو tree، والـ entries مترتبة أو لأ. الفرق: الـ multi-list بيشاور على أول record بس والباقي chain، والـ inverted بيشاور على كل record. الـ multi-list طول الـ entry ثابت والـ inverted متغير. والـ inverted أسرع في الـ query."
   ],
   "quiz": [],
   "extra": []
  },
  "7": {
   "notes": [
    {
     "h": "ليه trees؟ الـ binary tree بتبقى عالية زيادة",
     "pts": [
      "الـ tree-structured indexing فيه الـ <b>ISAM</b> (Indexed Sequential Access Method) والـ <b>B-tree / B+ tree</b>. الـ nodes اللي فوق اسمها <b>non-leaf pages</b>، والمستوى اللي تحت خالص هو الـ <b>leaf pages</b>.",
      "الـ <b>binary tree</b> ليها 2 children بحد أقصى. مع الـ files الكبيرة بتبقى <b>عالية زيادة</b>، لأن الـ children محدودة والـ keys في كل record قليلة."
     ]
    },
    {
     "h": "الـ ISAM: tree ثابتة",
     "pts": [
      "كل node في الـ tree هي <b>disk page</b>. وكل الداتا قاعدة في الـ <b>leaf pages</b>. وممكن نحط الـ data records في file لوحدها ونخزّن في الـ leaf pages أزواج:<span class=\"ltr\">&lt;key, rid&gt;</span>",
      "الـ index entry شكله:<span class=\"ltr\">&lt;search key value, page id&gt;</span>وشغلته يوجّه البحث للـ data entries اللي في الـ leaves.",
      "هي <b>static structure</b>: الـ leaf nodes بس اللي بتتغير، والـ index اللي فوق لأ. أحسن من الـ binary search على الـ sequential files، ومناسبة للـ files الصغيرة أو اللي تعديلها قليل.",
      "مشكلتها الـ <b>overflow</b> لما المساحة المحجوزة تخلص. وعشان كده بنعملها ونسيب حوالي <b>20% فاضي</b> في الـ leaf pages. الـ overflow pages بتقلل الكفاءة لأننا بنعمل لها sequential scan أو نرتبها تاني مع كل insert.",
      "<b>الـ concurrency</b>: في العادي أي page بيتعملها lock لما transaction تستخدمها. في الـ ISAM <b>الـ index pages مش محتاجة lock</b>، ودي ميزة على الـ dynamic structures."
     ]
    },
    {
     "h": "عمليات الـ ISAM",
     "pts": [
      "<b>الـ search</b>: نبدأ من الـ root وننزل في الـ sub-trees حسب الـ search key. ووقت الـ range بيختلف حسب تنظيم الـ file اللي تحت.",
      "<b>الـ insert</b>: نلاقي الـ page زي الـ search ونضيف الـ record. لو مليانة نضيف <b>overflow page</b> مربوطة بـ pointer بالـ primary page.",
      "<b>الـ delete</b>: نلاقي الـ record ونمسحه. الـ <b>overflow page</b> لو فضيت بتتشال، لكن الـ <b>leaf page</b> لو فضيت بتفضل للإضافات الجاية. وممكن قيمة تفضل في الـ index وهي مش في الـ leaves، ودي مش مشكلة.",
      "مثال السلايد (كل node فيها 2 entries). نضيف 23 و 48 و 41 و 42:<span class=\"ltr\">[20 27] → {23}<br>[40 46] → {48 41} → {42}</span>وبعدين نمسح 42 و 51 و 97: الـ 51 لسه ظاهرة في الـ index بس <b>مش موجودة في الـ leaf</b>."
     ],
     "figH": {
      "fp-isam": "الـ ISAM tree بتاعة السلايدز: إضافة ومسح"
     }
    },
    {
     "h": "الـ ISAM: المميزات والعيوب",
     "pts": [
      "المميزات:<br>• أحسن من الـ binary search على الـ sequential files<br>• كويسة للـ files الصغيرة أو اللي تعديلها قليل<br>• مناسبة للـ static structure<br>• الـ leaf nodes بس اللي بتتغير<br>• الـ index pages مش محتاجة lock، فبتسمح بالـ concurrency<br>• كويسة في الـ equality والـ range searches لأن الـ leaf pages متخزنة sequentially.",
      "العيوب:<br>• الـ overflow pages بتقلل الكفاءة لأنها محتاجة sequential scan<br>• الـ tree بتتعمل وفيها حوالي 20% مساحة فاضية في الـ leaf pages."
     ]
    },
    {
     "h": "الـ B-tree: التعريف والخصائص",
     "pts": [
      "الـ B-tree هي tree <b>متوازنة</b> وكل الفروع <b>طولها واحد</b>. الـ node ممكن يبقى ليها <b>children كتير</b> حسب الـ disk block، فهي عملية أكتر للـ indexing: بتحافظ على التوازن بسهولة وبتشيل keys كتير في records قليلة.",
      "أحسن حاجة للـ <b>files الكبيرة أو اللي بتتعدل كتير</b>، والـ overflow مش مشكلة بسبب التوازن. والتمن شوية <b>overhead</b> في صيانة الـ tree.",
      "<b>التعريف الرسمي للـ B-tree من order m</b>:<br>• كل page ليها <b>m children بحد أقصى</b><br>• كل page غير الـ root والـ leaves ليها على الأقل <b><bdi dir=\"ltr\">⌈m/2⌉</bdi></b> children<br>• الـ root ليها <b>2</b> children على الأقل (إلا لو هي leaf)<br>• كل الـ leaves على <b>نفس الـ level</b><br>• مستوى الـ leaves بيعمل index كامل ومترتب للـ data file.",
      "‡ في slide 17 (\"B-tree of order 5\"):<span class=\"ltr\">[10 20 30 64]<br>[1 3 4 7 10] [12 13 15 20]<br>[21 22 23 24 30]<br>[32 33 35 47 64]</span>هنا كل key في الـ parent هو <b>أكبر key في الـ child</b> ومتكرر في الـ leaf، والـ leaf بتشيل لحد 5. لكن سلايدز الـ insertion والسبورة بيستخدموا الشكل المعتاد: <b>4 keys بحد أقصى</b> والـ key اللي بيطلع مش بيتكرر. في الامتحان امشي على شكل السبورة."
     ]
    },
    {
     "h": "أسوأ عمق للبحث",
     "pts": [
      "أسوأ حالة إن كل node فيها <b>الحد الأدنى</b> من الـ children:<span class=\"ltr\">level 1 (root): 2<br>level 2: 2·⌈m/2⌉<br>level 3: 2·⌈m/2⌉²<br>level d: 2·⌈m/2⌉<sup>d−1</sup></span>",
      "لو عندنا N من الـ keys في الـ leaves:<span class=\"ltr\">N ≥ 2·(m/2)<sup>d−1</sup><br>d ≤ 1 + log<sub>m/2</sub>(N/2)</span>ودي العلاقة المطلوبة في Quiz 3 و Quiz 5.",
      "مثال السلايد:<span class=\"ltr\">N = 1,000,000 ; m = 512<br>d ≤ 1 + log<sub>256</sub>(500000) = 3.37 → 3 levels</span>",
      "مثال الـ Quiz:<span class=\"ltr\">N = 10,000 ; m = 128<br>d ≤ 1 + log<sub>64</sub>(5000) = 3.05 → 3 levels</span>"
     ],
     "figH": {
      "fp-depth": "أقل عدد keys في كل level، وأعمق tree ممكنة"
     }
    },
    {
     "h": "الإضافة في الـ B-tree",
     "pts": [
      "<b>الحالة 1</b>: فيه مكان فاضي. نحط الـ key في ترتيبه، ولو مفيش node عدّت سعتها يبقى خلصنا.",
      "<b>الحالة 2</b>: مفيش مكان (<b>overflow</b>). نقسم الـ node اتنين، و <b>نطلّع الـ middle key</b> للـ parent. ولو الـ parent مليان بيتقسم هو كمان، وممكن نفضل طالعين لحد الـ root.",
      "مثال السبورة، نضيف 80:<span class=\"ltr\">[40 50 60 70] + 80 → [60] / [40 50] [70 80]</span>مثال السلايد، نضيف X:<span class=\"ltr\">[U W Y Z] + X → [T X] / [U W] [Y Z]</span>"
     ],
     "figH": {
      "fp-btree-ins": "الإضافة في الـ B-tree: مثال السبورة، وبعده 8 و 23 من السلايدز"
     }
    },
    {
     "h": "الـ B+ tree",
     "pts": [
      "الـ <b>B+ tree</b> هي B-tree بس الـ <b>data records كلها في الـ leaf nodes</b>، والـ sequential access فيها أسرع لأن الـ leaves مربوطة في <b>linked list</b>.",
      "الـ node اللي بتشاور على node تانية اسمها <b>internal node</b>. والـ search بـ <bdi dir=\"ltr\"><b>O(log<sub>m</sub>&nbsp;N)</b></bdi>.",
      "لو الـ node فيها <b>n pointers</b>:<span class=\"ltr\">leaf: at most n − 1 values, at least ⌈(n − 1)/2⌉<br>non-leaf: at most n pointers, at least ⌈n/2⌉</span>",
      "لو الـ <b>order هو d</b> (زي أمثلة السلايدز و Quiz 5): كل node فيها من <b>d لـ 2d</b> entries:<span class=\"ltr\">d = 1: 1 to 2 entries<br>d = 2: 2 to 4 entries</span>",
      "‡ خلي بالك من تعريف الـ order في السؤال. الـ \"order m\" بيعدّ الـ <b>children</b> (يعني 5 معناها 4 keys)، والـ \"order d\" بيعدّ <b>أقل عدد entries</b> (يعني 2 معناها 4 keys). و Quiz 3 كاتب \"d = 4\" على نفس الـ tree اللي الـ model answer بتاع Quiz 5 بيقول عليها \"d = 2\"، والاتنين معناهم 4 entries بحد أقصى."
     ]
    },
    {
     "h": "الإضافة في الـ B+ tree: copy up و push up",
     "pts": [
      "نلاقي الـ leaf المناسبة ونحط الـ entry فيها. لو فيها مكان خلاص.",
      "لو لأ <b>نقسم الـ leaf</b> لـ L و L2: نوزّع الـ entries بالتساوي، ونحط الـ middle key في L2، ونعمل له <b>copy up</b> للـ parent مع pointer على L2. الـ key <b>بيفضل في الـ leaf</b>.",
      "لو هنقسم <b>index node</b> بنوزّع بالتساوي بس بنعمل <b>push up</b> للـ middle key: بيظهر <b>مرة واحدة بس</b> في الـ index. وممكن يتكرر لفوق.",
      "الـ splits بتكبّر الـ tree: يا بتوسع، يا بتزيد <b>level</b> لما الـ root يتقسم.",
      "مثال السلايد، نضيف 16 و 8 والـ root هو:<span class=\"ltr\">[13 17 24 30]</span>الـ 16 فيه مكان ليها. الـ 8 بتقسم أول leaf (copy up للـ 5) وبعدين الـ root (push up للـ 17):<span class=\"ltr\">[17]<br>[5 13] [24 30]<br>[2 3] [5 7 8] [14 15 16] [19 20 22] [24 27 29] [33 34 38 39]</span>"
     ],
     "figH": {
      "fp-bplus-ins": "الإضافة في الـ B+ tree: 16 و 8 من السلايدز، ومثال السبورة"
     }
    },
    {
     "h": "المسح من الـ B+ tree",
     "pts": [
      "نبدأ من الـ root ونلاقي الـ leaf ونمسح منها. لو لسه <b>نصها مليان على الأقل</b> خلاص.",
      "لو بقى فيها d − 1 بس (<b>underflow</b>): الأول نجرب <b>redistribution</b>، يعني نستلف من sibling (node جنبها ليها <b>نفس الـ parent</b>)، والـ middle key الجديد بيتعمله copy up.",
      "لو منفعش، نعمل <b>merge</b> للـ L والـ sibling ونمسح الـ entry بتاعها من الـ parent. وممكن الـ merge يطلع لحد الـ root و <b>الارتفاع يقل</b>. ولما ندمج index pages بنعمل <b>pull down</b> للـ key بتاع الـ parent.",
      "مثال السلايد: 19 سهلة، والـ 20 بنستلف 24 ونعمل copy up للـ 27، والـ 24 بنعمل merge ونشيل الـ 27 وبعدين merge للـ index و pull down للـ 17:<span class=\"ltr\">[5 13 17 30]<br>[2 3] [5 7 8] [14 16] [22 27 29] [33 34 38 39]</span>",
      "ملخص السبورة للاتنين: الحالة 1 الحجم لسه <bdi dir=\"ltr\">m/2</bdi> أو أكتر، خلاص. الحالة 2 underflow: (أ) نستلف من الـ sibling، أو (ب) نعمل merge.",
      "‡ فيه غلطتين كتابة في السلايدز دي: الـ leaf اللي فيها <bdi dir=\"ltr\">14 15</bdi> بقت <bdi dir=\"ltr\">14 16</bdi> بين سلايدز الـ insertion والـ deletion، وبعد إضافة 16 مرسومة من غير الـ 16. مش بيغيّروا في الطريقة."
     ],
     "figH": {
      "fp-bplus-del": "المسح من الـ B+ tree: 19 و 20 و 24، ومثال السبورة"
     }
    },
    {
     "h": "الـ B-tree قصاد الـ B+ tree",
     "pts": [
      "الـ B-tree <b>بتلغي التكرار</b> بس محتاجة <b>pointers زيادة</b> عشان تعمل كده، والـ B+ tree <b>بتخزن search-key values متكررة</b>."
     ]
    },
    {
     "h": "Quiz 3 و Quiz 5، التمرين 1: الأسامي و3 pointers في الـ node",
     "pts": [
      "نضيف Sundin و Fleury و Bure و Lindros و Federov، وبعدين Yashin، وبعدين نمسح Fleury. الـ 3 pointers معناهم إن الـ node بتشيل <b>2 keys بحد أقصى</b>.",
      "الـ model answer راسم الـ B+ tree، والـ B-tree اللي جنبها حلنا إحنا."
     ],
     "figH": {
      "fp-quiz-names": "الـ B+ tree بتاعة الـ model answer، ومعاها الـ B-tree"
     }
    },
    {
     "h": "Quiz 3 و Quiz 5، التمرين 2: B+ tree بـ d = 2",
     "pts": [
      "كل جزء بيبدأ من الـ <b>tree الأصلية</b> من أول وجديد. الأجزاء من 1 لـ 4 زي الـ model answer. الـ model answer لاغي الأجزاء من 6 لـ 8 ومفيهوش حل الجزء 5، وكلهم محلولين في الـ Past papers ومكتوب إنهم حلنا.",
      "الجزء 2 بيسأل كمان على التكلفة: إضافة 3 بتاخد <b>5 page writes و 4 page reads و 2 new pages</b> (من الـ model answer)."
     ],
     "figH": {
      "fp-quiz-bplus": "الأجزاء من 1 لـ 5 خطوة بخطوة"
     }
    }
   ],
   "cards": [
    "ليها 2 children بحد أقصى فبتبقى عالية زيادة.",
    "tree ثابتة: الـ leaf pages بس اللي بتتغير، ومعاها overflow pages.",
    "الـ index pages مش محتاجة lock، فبتسمح بالـ concurrency.",
    "حوالي 20%.",
    "بحد أقصى m، وبحد أدنى نصها (غير الـ root والـ leaves)، والـ root على الأقل 2.",
    "كلهم على نفس الـ level.",
    "القانون:<span class=\"ltr\">d ≤ 1 + log<sub>m/2</sub>(N/2)</span>",
    "في الـ leaf split بتاع الـ B+ tree: الـ middle key بيطلع للـ parent وبيفضل في الـ leaf.",
    "في الـ index split: الـ middle key بيطلع وبيظهر مرة واحدة بس.",
    "لما الـ root يتقسم.",
    "نستلف من الـ sibling الأول (redistribution)، ولو منفعش نعمل merge.",
    "node جنبها ليها نفس الـ parent.",
    "في كل الـ levels في الـ B-tree، وفي الـ leaves بس في الـ B+ tree.",
    "الـ linked list.",
    "من d لـ 2d، والـ root من 1.",
    "<span class=\"ltr\">O(log<sub>m</sub> N)</span>"
   ],
   "qa": [
    "المميزات: أحسن من الـ binary search على الـ sequential files، وكويسة للـ files الصغيرة أو قليلة التعديل، ومناسبة للـ static structure، والـ leaf nodes بس بتتغير، والـ index pages من غير lock، وكويسة في الـ equality والـ range. العيوب: الـ overflow pages بتتقرا sequentially فبتبطّأ، وحوالي 20% مساحة فاضية.",
    "كل page ليها m children بحد أقصى، وكل page غير الـ root والـ leaves ليها نص m على الأقل، والـ root ليها 2 على الأقل إلا لو leaf، وكل الـ leaves على نفس الـ level، ومستوى الـ leaves index كامل ومترتب للـ data file.",
    "في أسوأ حالة كل node فيها الحد الأدنى من الـ children:<span class=\"ltr\">N ≥ 2·(m/2)<sup>d−1</sup><br>d ≤ 1 + log<sub>m/2</sub>(N/2)<br>d ≤ 1 + log<sub>64</sub>(5000) = 3.05 → 3 levels</span>",
    "الـ B-tree: الـ pointers للداتا في كل الـ levels، ومفيش keys متكررة بس محتاجة pointers زيادة. الـ B+ tree: الـ pointers للداتا في الـ leaves بس، والـ keys متكررة، والـ leaves مربوطة فالـ sequential access أسرع. وفي الـ leaf split الـ key بيتنقل لفوق في الـ B-tree وبيتنسخ في الـ B+.",
    "الـ copy up بيحصل لما leaf في الـ B+ tree تتقسم: الـ middle key بيتحط في الـ parent وبيفضل في الـ leaf، لأن كل الـ data entries لازم تفضل في الـ leaves. الـ push up بيحصل لما index node تتقسم: الـ key بيطلع وبيظهر مرة واحدة بس.",
    "نبدأ من الـ root ونلاقي الـ leaf ونمسح الـ entry. لو نصها مليان على الأقل خلاص. لو بقت d − 1 نجرب نستلف من sibling ليها نفس الـ parent، ولو منفعش نعمل merge ونمسح الـ entry من الـ parent. وممكن الـ merge يوصل للـ root والارتفاع يقل."
   ],
   "quiz": [],
   "extra": []
  }
 },
 "exams": [
  {
   "sections": [
    {
     "items": [
      {
       "why": "الـ Arms هي اللي بتشيل الـ heads وتوجهها وتحركها (وتحريكها اسمه seeking). الـ arm assembly هو المجموعة كلها؛ الـ platters بتخزن الداتا؛ والـ spindle بيلف.",
       "ow": [
        null,
        "الـ arm assembly هو المجموعة الداخلية كلها اللي شايلة الـ arms والـ heads؛ الجزء اللي بيشيل الـ heads ويحركها هو الـ arms (L2, Disk components).",
        "الـ platters هي الـ disks الدايرية اللي بتخزن الـ data على الوشين؛ مبتشيلش الـ heads (L2).",
        "الـ spindle بيمسك الـ platters وبيلفها تحت الـ heads؛ مبيحركش الـ heads (L2)."
       ]
      },
      {
       "why": "الـ Seek معناه حركة الـ arm. والـ <bdi dir=\"ltr\">Latency/rotation</bdi> معناها نستنى الـ platter يلف. والـ Transfer معناه قراية الـ bytes.",
       "ow": [
        "الـ transfer time هو وقت مرور الـ head على الـ data بعد ما يتظبط في مكانه، مش حركة الـ arm (L2, Cost of a disk access).",
        "الـ latency (rotational delay) هو الانتظار لحد ما الـ sector يلف ويجي تحت الـ head، بعد ما الـ arm يكون في مكانه خلاص (L2).",
        "اللف بيعمله الـ spindle وبيسبب الـ rotational delay؛ تحريك الـ arm اسمه seeking (L2).",
        null
       ]
      },
      {
       "why": "الـ sequential search بيقرا الـ records بالترتيب لحد ما يلاقي match، فأسوأ حالة بيقرا الـ n records كلهم: <bdi dir=\"ltr\">O(n) (L3, Managing files of records)</bdi>.",
       "ow": [
        null,
        "الـ <bdi dir=\"ltr\">O(1)</bdi> ده direct access بالـ RRN (seek واحد)، مش <bdi dir=\"ltr\">sequential access (L3)</bdi>.",
        "الـ log n ده binary search على file متترتب بالـ key، مش sequential access (L3–L4).",
        "التلاتة دول بتوع methods مختلفة، فمش كلهم صح (L3):<span class=\"ltr\">sequential O(n), binary log n, direct O(1)</span>"
       ]
      },
      {
       "why": "حجم الـ Cluster:<span class=\"ltr\">Cluster = 4 × 512 = 2048 B</span>أما 32768 فده:<span class=\"ltr\">64 × 512 = 32768</span>ودي حجم الـ track (مجرد تشتيت).",
       "ow": [
        "الرقم 32768 هو <bdi dir=\"ltr\">64&nbsp;×&nbsp;512</bdi>، ودي سعة الـ TRACK؛ الـ cluster هو 4 sectors بس، يعني <bdi dir=\"ltr\">4&nbsp;×&nbsp;512 (L2, Capacity formulas)</bdi>.",
        null,
        "الرقم 128 جاي من إنك قسمت 512 على 4 بدل ما تضرب. والصح (L2):<span class=\"ltr\">cluster = sectors per cluster × bytes per sector</span>",
        "الـ 8 bytes مش طالعة من أي formula؛ الـ cluster اللي فيه 4 sectors بيشيل:<span class=\"ltr\">4 × 512 = 2048 B</span>المرجع: <bdi dir=\"ltr\">(L2)</bdi>."
       ]
      },
      {
       "why": "تقرا آخر page (D)، تضيف الـ record (C)، وتكتبها تاني (D).",
       "ow": [
        "ده الـ <bdi dir=\"ltr\">insert/delete</bdi> بتاع الـ sorted file، يعني binary search وتزحيق نص الـ file، وتكلفته <bdi dir=\"ltr\">B(D + RC) (L4, Cost table)</bdi>.",
        "الـ sorted search مضاف على 2D + C مش مطابق لأي حاجة في الـ cost table؛ الـ heap insert مش محتاج search (L4).",
        "الـ <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan بتاع الـ hashed file (الـ pages مليانة ~80%)، مش <bdi dir=\"ltr\">heap insert (L4)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ Hashed pages مليانة ~80%، فبيبقى فيه 1.25B pages تعملها scan.",
       "ow": [
        "ده الـ <bdi dir=\"ltr\">insert/delete cost</bdi> بتاع الـ sorted file (binary search + تزحيق نص الـ file)، مش <bdi dir=\"ltr\">scan (L4)</bdi>.",
        "الـ sorted search زائد الـ heap insert 2D + C مش formula من الـ table؛ الـ hashed scan هو <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC) (L4)</bdi>.",
        null,
        "الـ <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan بتاع الـ <bdi dir=\"ltr\">heap/sorted</bdi>؛ الـ hashed pages مليانة ~80%، فبتقرا pages أكتر بـ 1.25 مرة <bdi dir=\"ltr\">(L4)</bdi>."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "بنعمل fold لكل 2 characters، ونحدد الـ sum بـ modulus عدد prime، وبعدين ناخد الـ mod على حجم الـ address space عشان يطلع الـ home address.",
       "ans": "<pre>int Hash(char key[12], int maxAddress)\n{\n    int sum = 0;\n    for (int j = 0; j &lt; 12; j = j + 2)\n        sum = sum + key[j] * key[j+1];\n    sum = sum % 19937;\n    return sum % maxAddress;\n}</pre>"
      }
     ]
    },
    {
     "items": [
      {
       "why": "الجدول بتاع Lecture 3.",
       "ans": "<table><tr><th>النوع</th><th>الميزة</th><th>العيب</th></tr><tr><td dir=\"ltr\">Fixed</td><td>سهل في القراية والتخزين</td><td>بيضيع مساحة في الـ padding</td></tr><tr><td dir=\"ltr\">With length indicator</td><td>سهل تنط لآخر الـ field</td><td>الـ fields الطويلة محتاجة أكتر من byte واحد عشان تخزن الطول (الـ max size &gt; 256)</td></tr><tr><td dir=\"ltr\">Delimited fields</td><td>ممكن يضيع مساحة أقل من الطريقة اللي بالطول</td><td>لازم تشيك كل byte في الـ field وتقارنه بالـ delimiter</td></tr><tr><td dir=\"ltr\">Keyword</td><td>الـ fields بتوصف نفسها؛ وبيسمح إن fields تبقى ناقصة</td><td>بيضيع مساحة في الـ keywords</td></tr></table>"
      },
      {
       "why": "اللفة الواحدة بتاخد:<span class=\"ltr\">60,000/5000 = 12 ms</span>ونصها 6 ms.",
       "ans": "الـ Average latency هي وقت ½ لفة:<span class=\"ltr\">(0.5 × 1000 × 60) / 5000 = <b>6 ms</b></span>"
      },
      {
       "why": "دايمًا زوّد الـ overhead على كل block وخد الـ floor، عشان الـ block مينفعش يتقسم على tracks.",
       "ans": "الحساب:<span class=\"ltr\">Track capacity = 20 × 512 = 10,240 B</span><span class=\"ltr\">Block size = 128 × 20 + 500 = 3060 B</span><span class=\"ltr\">Blocks/track = ⌊10,240 / 3060⌋ = ⌊3.35⌋ = 3 blocks</span><span class=\"ltr\">Records/track = 3 × 20 = <b>60 record</b></span>"
      },
      {
       "why": "الـ Cylinder فيه 12 track وعدد الـ cylinders هو 500. والتحويل:<span class=\"ltr\">61,440,000 / 1,048,576 ≈ 58.6 MB</span>",
       "ans": "الـ disk capacity بتتحسب كده:<span class=\"ltr\">track capacity × cylinder height × tracks/surface</span><span class=\"ltr\">= 10,240 × 12 × 500 = <b>61,440,000 B ≈ 58.6 MB</b></span>"
      },
      {
       "why": "كل sector بياخد <bdi dir=\"ltr\">1/20</bdi> من اللفة. والإجابة النموذجية كاتباها:<span class=\"ltr\">[(3×60)/5000]/20</span>وهي نفس الحاجة.",
       "ans": "اللفة:<span class=\"ltr\">60,000 / 5000 = 12 ms</span>الـ transfer لـ 3 sectors:<span class=\"ltr\">3 × 12 / 20 = <b>1.8 ms</b></span>والـ average total:<span class=\"ltr\">seek 7 + latency 6 + transfer 1.8 = <b>14.8 ms</b></span>"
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
       "why": "الـ cylinder هو كل الـ tracks اللي تحت الـ heads عند وضع واحد للـ arm، فمش محتاج تحرك الـ arm. بس الـ rotation لسه مطلوب.",
       "ow": [
        "الـ spindle عمره ما بيبطل يلف الـ platters؛ اللي بيفضل ثابت وانت بتقرا cylinder واحد هو الـ arm assembly (L2).",
        null,
        "الـ rotation لسه مطلوب عشان يجيب كل sector تحت الـ head؛ اللي بنستغنى عنه هو حركة الـ arm بس (L2).",
        "الـ seeking (تحريك الـ arm) هو نفس الفكرة، بس الـ model answer هو (b)، الـ arm assembly، عشان يطابق كلام السلايد \"without moving the arm\" (L2)."
       ]
      },
      {
       "why": "الـ direct access بيعمل seek على طول للـ byte offset بتاع الـ record (<bdi dir=\"ltr\">RRN × record size</bdi>) في access واحد، فالـ cost مش معتمد على n، وبيبقى <bdi dir=\"ltr\">O(1)</bdi> (L3, Managing files of records).",
       "ow": [
        "الـ <bdi dir=\"ltr\">O(n)</bdi> ده الـ sequential search، اللي بيقرا الـ records بالترتيب لحد ما يلاقي <bdi dir=\"ltr\">match (L3)</bdi>.",
        null,
        "الـ log n ده binary search على file متترتب؛ الـ direct access محتاج seek واحد (L3–L4).",
        "الـ <bdi dir=\"ltr\">O(1)</bdi> بس هو اللي بيوصف الـ direct access؛ الـ <bdi dir=\"ltr\">O(n)</bdi> ده sequential والـ log n ده <bdi dir=\"ltr\">binary search (L3)</bdi>."
       ]
      },
      {
       "why": "التلاتة التانيين دول تقنيات file MANAGEMENT.",
       "ow": [
        null,
        "تجهيز الـ storage media (الـ formatting) دي مهمة file MANAGEMENT، مش اللي الـ organization methods لازم توفره <bdi dir=\"ltr\">(L1)</bdi>.",
        "الـ allocating للـ storage space والـ addressing دي مهمة file MANAGEMENT (L1).",
        "إدارة الـ free space دي مهمة file MANAGEMENT؛ الـ organization لازم تدي fast access و good space use (L1)."
       ]
      },
      {
       "why": "في الـ hashed file organization الـ <bdi dir=\"ltr\">hash function h(k)</bdi>، وهي mathematical algorithm، بتحول الـ key بتاع كل record للـ address بتاعه <bdi dir=\"ltr\">(L5, What is hashing?)</bdi>.",
       "ow": [
        "الـ sequential file بيخزن الـ records بترتيب الـ key؛ مفيش algorithm بيحسب كل address (L4).",
        "الـ indexed file بيلاقي الـ records عن طريق index structure منفصل، مش formula (L5).",
        null,
        "غلط لأن المحاضرة مسمية الـ organization دي: hashed، واللي فيها <bdi dir=\"ltr\">h(k)</bdi> بتحسب الـ <bdi dir=\"ltr\">address (L5)</bdi>."
       ]
      },
      {
       "why": "تعمل binary search عشان تلاقيه (<bdi dir=\"ltr\">Dlog₂B&nbsp;+&nbsp;Clog₂R</bdi>)، وبعدين تزق نص الـ file:<span class=\"ltr\">2 × 0.5B(D+RC) = B(D+RC)</span>",
       "ow": [
        "الـ 2D + C ده الـ insert بتاع الـ heap file (تقرا آخر page، تضيف، تكتبها تاني)، مش sorted delete (L4).",
        "الـ <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi> ده جزء التزحيق بس (أو scan)؛ ناقص الـ search term يعني <bdi dir=\"ltr\">Dlog₂B + Clog₂R (L4)</bdi>.",
        "الـ <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan بتاع الـ hashed file، مش <bdi dir=\"ltr\">sorted delete (L4)</bdi>.",
        null
       ]
      },
      {
       "why": "الـ hashed scan بيقرا كل bucket page؛ الـ buckets بتتساب مليانة حوالي 80%، فالـ data بتاخد <bdi dir=\"ltr\">1/0.8&nbsp;=&nbsp;1.25</bdi> مرة pages أكتر، يعني <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC) (L4, Cost table)</bdi>.",
       "ow": [
        "ده binary-search term زائد D + C، ومش مطابق لأي scan formula؛ الـ scan لازم يقرا كل الـ pages (L4).",
        "الـ <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan بتاع الـ <bdi dir=\"ltr\">heap/sorted</bdi>؛ الـ hashed pages مليانة ~80% بس، فهو أكبر بـ 1.25 مرة <bdi dir=\"ltr\">(L4)</bdi>.",
        null,
        "الـ <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC) + D + C</bdi> ده الـ hashed DELETE في الـ model answer (search + C + D)، مش الـ <bdi dir=\"ltr\">scan (L4)</bdi>."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "تعمل seekg للآخر، والـ tellg تديك الحجم، وبعدين read واحدة وwrite واحدة بدل الـ loop.",
       "ans": "<pre>#include &lt;iostream&gt;\n#include &lt;fstream&gt;\nusing namespace std;\nint main() {\n    ifstream infile(\"d:\\\\src.txt\", ios::binary);\n    ofstream outfile(\"d:\\\\dest.txt\", ios::binary);\n    infile.seekg(0, infile.end);\n    long size = infile.tellg();\n    infile.seekg(0);\n    char* buffer = new char[size];\n    infile.read(buffer, size);\n    outfile.write(buffer, size);\n    delete[] buffer;\n    outfile.close(); infile.close();\n    return 0;\n}</pre>"
      }
     ]
    },
    {
     "items": [
      {
       "why": "من Lecture 2، جزء \"Disk as a bottleneck\". أي أربعة منهم ياخدوا الدرجة.",
       "ans": "(1) <b>الـ Multiprocessing</b>: الـ CPU يشتغل على jobs تانية وهو مستني الـ disk.<br>(2) <b>الـ Disk striping</b>، يعني blocks مختلفة من الـ file على drives مختلفة، عشان الـ processes المستقلة متعطلش بعض (parallelism).<br>(3) <b>الـ RAID</b>، اختصار لـ Redundant Array of Independent Disks.<br>(4) <b>الـ RAM disk</b>: جزء من الـ main memory بيعمل نفسه disk (سرعة مقابل volatility).<br>(5) <b>الـ Disk cache</b>: الـ memory شايلة pages من الـ disk؛ تشيك على الـ cache الأول وتروح للـ disk لو حصل miss."
      },
      {
       "why": "الـ Track حجمه 15,360 B، واضربه × 10 tracks في الـ cylinder.",
       "ans": "الحساب:<span class=\"ltr\">Cylinder size = 30 × 512 × 10 = <b>153,600 B = 150 KB</b></span>والـ Records في الـ cylinder:<span class=\"ltr\">153,600 / 128 = 1200 record</span>"
      },
      {
       "why": "قرّب لفوق: الـ track الناقص لازم يتحجز برضه.",
       "ans": "الحساب:<span class=\"ltr\">File = 10,000 × 128 = 1,280,000 B = 1250 KB</span><span class=\"ltr\">Track = 30 × 512 = 15,360 B = 15 KB</span><span class=\"ltr\">Tracks = 1250 / 15 = 83.3</span>يبقى <b>84 track</b>"
      },
      {
       "why": "عدد الـ cylinders بيساوي عدد الـ tracks في كل surface، يعني 1000.",
       "ans": "الـ Cylinder size مضروب في عدد الـ tracks في كل surface:<span class=\"ltr\">150 KB × 1000 = 150,000 KB ≈ <b>146.5 MB</b></span>"
      },
      {
       "why": "الإجابة النموذجية بتحسب:<span class=\"ltr\">(2/1000)×60 = 120 ms</span>وتقسم على 30. ده بيدي نفس الـ 4 ms، بس الطريقة الأوضح إنك تاخد لفة واحدة:<span class=\"ltr\">(60 ms) × 2/30</span>والـ average rotational delay (5 ms) معطى، فمتحسبوش تاني من الـ rpm.",
       "ans": "اللفة:<span class=\"ltr\">60,000 / 1000 = 60 ms</span>الـ transfer لـ 2 sectors:<span class=\"ltr\">2 × 60 / 30 = <b>4 ms</b></span>والـ total:<span class=\"ltr\">seek 10 + rotational delay 5 + transfer 4 = <b>19 ms</b></span>"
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
       "why": "وعشان كده منقدرش نرجّع الـ records من الـ stream file.",
       "ow": [
        null,
        "الـ \"No space\" مش هو التعريف؛ الفكرة إن مفيش أي added information بتتكتب، زي الـ delimiters والـ lengths (L3, Stream files).",
        "الـ added information، زي الـ delimiters والـ length indicators والـ keywords، دي اللي الـ field structures بتضيفها؛ والـ stream مفيهوش منها حاجة (L3).",
        "الـ \"Space\" مش هو التعريف؛ الـ stream file مفيهوش أي added information (L3)."
       ]
      },
      {
       "why": "الـ binary search على file متترتب بيقارن الـ key بالـ record اللي في النص وبيرمي نص الـ range الباقي كل خطوة، فمحتاج حوالي log₂ n accesses (L4, Sorted file).",
       "ow": [
        "الـ <bdi dir=\"ltr\">O(n)</bdi> ده الـ linear (sequential) search، اللي بيقرا الـ records واحد واحد <bdi dir=\"ltr\">(L3)</bdi>.",
        "الـ <bdi dir=\"ltr\">O(1)</bdi> ده direct access بالـ RRN بـ seek واحد <bdi dir=\"ltr\">(L3)</bdi>.",
        null,
        "الـ <bdi dir=\"ltr\">O(n²)</bdi> ده هيبقى أبطأ حتى من الـ sequential search؛ الـ binary search هو <bdi dir=\"ltr\">O(log₂&nbsp;n) (L4)</bdi>."
       ]
      },
      {
       "why": "المحاضرة بتسمي two file managers (system software): الـ operating system والـ DBMS، فـ both a and b صح (L1, File managers).",
       "ow": [
        "الـ OS فعلاً file manager، بس الـ DBMS كمان، فدي نص الإجابة بس (L1).",
        "الـ DBMS فعلاً file manager، بس الـ OS كمان، فدي نص الإجابة بس (L1).",
        "الـ MIS ده management information system، مش واحد من الـ file managers اللي المحاضرة سمّتهم، وهما الـ OS والـ DBMS (L1).",
        null
       ]
      },
      {
       "why": "المحاضرة بتعرّف الـ bucket إنه الـ unit of storage اللي تقدر تشيل record واحد أو أكتر في الـ hash file organization (L5, What is hashing?).",
       "ow": [
        null,
        "الـ disk page مصطلح تخزين عام، والـ page في الـ cost model هي الـ block؛ أما المصطلح بتاع الـ hashing فهو bucket (L5).",
        "الـ blocks دي الطريقة اللي الـ DBMS بينظم بيها الـ tracks physically (L2)؛ في الـ hashing الوحدة اسمها bucket (L5).",
        "الـ nodes بتاعة الـ trees والـ linked lists، مش الـ hash file organization (L5)."
       ]
      },
      {
       "why": "الـ heap file مش مترتب، فالـ equality search بيبقى linear؛ وفي المتوسط الـ match بيتلاقى بعد scan لنص الـ file: <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC) (L4, Heap file costs)</bdi>.",
       "ow": [
        "الـ 2D + C ده الـ INSERT cost بتاع الـ heap (تقرا آخر page وتكتبها تاني)، مش search (L4).",
        null,
        "الـ <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC) + C + D</bdi> ده الـ delete بتاع الـ hashed file في الـ <bdi dir=\"ltr\">model answer (L4)</bdi>.",
        "الـ Dlog₂B + Clog₂R ده binary search، يعني الـ equality search بتاع الـ SORTED file؛ الـ heap file مش مترتب (L4)."
       ]
      },
      {
       "why": "الإجابة النموذجية: search + C + D، ومستخدمة <bdi dir=\"ltr\">1.25B(D+RC)</bdi> كـ search.",
       "ow": [
        "الـ Dlog₂B + Clog₂R ده الـ equality search بتاع الـ sorted file، مش hashed delete (L4).",
        "الـ <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan cost بتاع الـ <bdi dir=\"ltr\">heap/sorted (L4)</bdi>.",
        null,
        "الـ <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC)</bdi> ده الـ equality search بتاع الـ <bdi dir=\"ltr\">heap file (L4)</bdi>."
       ]
      },
      {
       "why": "الـ scan بيجيب كل record، فكل الـ B pages بتتقري (D لكل واحدة) والـ R records اللي في كل page بتتعالج (RC): <bdi dir=\"ltr\">B(D&nbsp;+&nbsp;RC)</bdi>، زي الـ heap scan بالظبط <bdi dir=\"ltr\">(L4, Sorted file costs)</bdi>.",
       "ow": [
        "الـ Dlog₂B + Clog₂R ده الـ equality search بتاع الـ sorted file (binary search)، مش full scan (L4).",
        null,
        "الـ <bdi dir=\"ltr\">1.25B(D&nbsp;+&nbsp;RC)</bdi> ده الـ scan بتاع الـ hashed file، اللي الـ pages فيه مليانة ~80% بس <bdi dir=\"ltr\">(L4)</bdi>.",
        "الـ <bdi dir=\"ltr\">0.5B(D&nbsp;+&nbsp;RC)</bdi> ده الـ equality search بتاع الـ heap file (نص الـ file في المتوسط) <bdi dir=\"ltr\">(L4)</bdi>."
       ]
      }
     ]
    },
    {
     "items": [
      {
       "why": "الأحجام الثابتة معناها إن الـ offset بيتحسب كده:<span class=\"ltr\">offset = RRN × record size</span>والـ seekp بيحط الـ put pointer في مكانه، والـ write بتكتب فوق الـ record.",
       "ans": "<pre>struct Item {\n    char desc[31];\n    int qty;\n    float price;\n};\n\nvoid UpdateRecord(fstream &amp;file, Item &amp;newItem, int RRN)\n{\n    // newItem contains the new record to overwrite the old one\n    file.seekp(RRN * sizeof(newItem), ios::beg);\n    file.write((char *) &amp;newItem, sizeof(newItem));\n}</pre>"
      }
     ]
    },
    {
     "items": [
      {
       "why": "الجداول بتاعة Lecture 1 وLecture 2.",
       "ans": "الجزء <b>(i)</b>: الـ Physical file هو مجموعة bytes على الـ disk؛ ليه physical name (A.txt)؛ بيستخدم مرة واحدة وقت الـ opening. الـ Logical file هو channel بيوصل البرنامج بالـ physical file؛ الـ logical name بتاعه variable في البرنامج (زي infile و fp)؛ بيستخدم أي عدد مرات محتاجه (في الـ open والـ read والـ write والـ append والـ close).<br>الجزء <b>(ii)</b>: الـ Seek time هو الوقت اللي الـ <bdi dir=\"ltr\">read/write arm</bdi> بياخده عشان يروح للـ cylinder الصح. الـ Rotational delay (latency): الوقت اللي الـ disk بياخده عشان يلف ويجيب الـ sector المطلوب تحت الـ head. الـ Transfer time: أول ما الـ head يبقى فوق الداتا، ده الوقت اللي بياخده عشان ينقلها."
      },
      {
       "why": "الإجابة النموذجية بتوري الـ cylinder size بس. كمّل بالقسمة على حجم الـ record.",
       "ans": "الحساب:<span class=\"ltr\">Cylinder size = 30 × 512 × 10 = 153,600 B</span><span class=\"ltr\">Records/cylinder = 153,600 / 128 = <b>1200 record</b></span>"
      },
      {
       "why": "الإجابة النموذجية كاتبة على السطر ده \"tracks\" بالغلط، بس القيمة دي sectors.",
       "ans": "الحساب:<span class=\"ltr\">File = 10,000 × 128 = 1,280,000 B</span><span class=\"ltr\">Sectors = 1,280,000 / 512 = <b>2500 sector</b></span>"
      },
      {
       "why": "الـ Cylinder size × عدد الـ cylinders.",
       "ans": "الحساب:<span class=\"ltr\">150 KB × 1000 = 150,000 KB ≈ <b>146.5 MB</b></span>"
      },
      {
       "why": "الـ Total هو الـ Seek + الـ rotational delay المعطى + الـ transfer.",
       "ans": "اللفة بتاخد 60 ms.<span class=\"ltr\">Transfer = 4 × 60 / 30 = <b>8 ms</b></span><span class=\"ltr\">Total = 10 + 5 + 8 = <b>23 ms</b></span>"
      }
     ]
    }
   ]
  }
 ]
};
// Midterm 2026/2027 (papers/fp.js): Arabic for the exam and for its copies in the lecture quizzes, in the same order.
AR.fp.exams.push({
 "sections": [
  {
   "items": [
    {
     "why": "جدول التكلفة في L4: الـ delete في الـ sorted file = <bdi dir=\"ltr\">search + 2·(0.5B(D+RC))</bdi>. الـ search هو binary search <bdi dir=\"ltr\">D·log₂B + C·log₂R</bdi>؛ وبعدها كل الـ records اللي بعده بتتزق مكان، فبنقرا نص الملف في المتوسط <bdi dir=\"ltr\">(0.5B pages)</bdi> ونكتبه تاني (×2).",
     "ow": [
      "<bdi dir=\"ltr\">2D + C</bdi> دي الـ insert في الـ HEAP file: نقرا آخر page ونضيف الـ record ونكتبها تاني <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
      "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file (الـ buckets مليانة ~80%) <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
      null,
      "دي لازقة الـ sorted search على الـ heap insert <bdi dir=\"ltr\">2D + C</bdi>؛ مفيش operation في الجدول ليها التكلفة دي، وناقصها إزاحة نص الملف <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "الـ EOF ده integer constant متعرّف في stdio.h وقيمته −1. الـ loop بتاع readASCII() في L1 بيعمل <bdi dir=\"ltr\">result = fscanf(...)</bdi> ويقف لما <bdi dir=\"ltr\">result == EOF</bdi>؛ والـ fgetc والـ fscanf بيرجّعوا EOF (−1) في آخر الملف أو لو حصل error. (المحاضرات بتستخدم EOF في الكود بس مش بتكتب قيمته؛ −1 هي القيمة الـ standard في C.)",
     "ow": [
      "الـ NULL ده null POINTER: اللي fopen بترجّعه لو الملف مفتحش <bdi dir=\"ltr\">(if (my_file == NULL))</bdi>، مش الـ integer EOF <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ 0 ده اللي fread بترجّعه في آخر الملف (قرت صفر عناصر)؛ ده عدد، مش الـ EOF constant <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "الـ 1 عدد طبيعي لقراية ناجحة (زي fread قرت record واحد)؛ مش معناه آخر الملف <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "في L2 «Disk as a bottleneck»: الـ network والـ CPU بيستنوا الـ disk. الحلول: (1) multiprocessing، (2) disk striping، (3) RAID، (4) RAM disk، (5) disk cache. السؤال بيقول «various techniques»، و«Both A and B» بتغطي أكتر عدد منهم: striping + distributed processing (multiprocessing) + RAID.",
     "ow": [
      "الـ disk striping والـ distributed processing (multiprocessing) حلول فعلًا، بس ناقصين: الـ RAID حل كمان، فـ «Both A and B» أكمل <bdi dir=\"ltr\">(L2, Disk bottleneck)</bdi>.",
      "الـ RAID حل واحد بس؛ الـ striping والـ multiprocessing كمان موجودين في السلايد، فـ «Both A and B» أكمل <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "الـ disk cache حل حقيقي (رقم 5 في السلايد)، بس هو واحد بس؛ و«Both A and B» بتجمع حلول أكتر من السلايد <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "جدول الـ field structures في L3: في الـ length indicator كل field بيبدأ بطوله (مثلًا <bdi dir=\"ltr\">05 87359 07 CARROLL …</bdi>)، فالبرنامج بيقرا الطول ويقفز على طول لآخر الـ field. العيب: الـ fields الطويلة محتاجة أكتر من byte عشان تخزّن الطول.",
     "ow": [
      null,
      "ميزة الـ keyword = value إن الـ fields بتوصف نفسها ومسموح تبقى ناقصة؛ مفيهاش طول نقفز بيه <bdi dir=\"ltr\">(L3)</bdi>.",
      "ميزة الـ fixed fields إنها «سهلة في القراية والتخزين»؛ ميزة القفز لآخر الـ field مكتوبة للـ length indicator <bdi dir=\"ltr\">(L3)</bdi>.",
      "الـ delimiter عكسها: لازم تراجع كل byte عشان تلاقي الـ delimiter، فمينفعش تقفز <bdi dir=\"ltr\">(L3)</bdi>."
     ]
    },
    {
     "why": "مكونات الـ disk في L2: الـ ARMS هي اللي بتشيل وتوجّه وتحرّك الـ read/write heads؛ وتحريكها للـ track الصح اسمه seeking (نفس السؤال والإجابة في Midterm 2022/23 Model A).",
     "ow": [
      "الـ spindles بتشيل الـ platters وتلفّها تحت الـ heads؛ مش بتحرّك الـ heads <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ platters هي الأسطوانات اللي بتخزّن الـ data على الوشّين <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ arm assembly هي الوحدة الداخلية كلها اللي فيها الـ arms والـ heads؛ الجزء اللي بيشيل ويحرّك الـ heads بالتحديد هو الـ arms <bdi dir=\"ltr\">(L2)</bdi>.",
      null
     ]
    },
    {
     "why": "جدول الـ field structures في L3: في الـ FIXED-length كل field ليه حجم ثابت، فالقيمة القصيرة (اسم 3 حروف في field حجمه 10 bytes) بتتملا بمسافات (padding)، والـ padding ده مساحة ضايعة. الميزة: سهل في القراية والتخزين.",
     "ow": [
      "عيب الـ length indicator إن الـ fields الطويلة محتاجة أكتر من byte للطول؛ مفيش padding <bdi dir=\"ltr\">(L3)</bdi>.",
      "عيب الـ delimiter إننا لازم نراجع كل byte عشان الـ delimiter؛ وممكن يضيّع مساحة أقل <bdi dir=\"ltr\">(L3)</bdi>.",
      null,
      "عيب الـ keyword هو المساحة اللي الـ keywords نفسها بتاخدها؛ مفيش padding <bdi dir=\"ltr\">(L3)</bdi>."
     ]
    },
    {
     "why": "جدول الـ field structures في L3: في الـ keyword = value (زي <bdi dir=\"ltr\">last=Ames|first=Mary|city=Stillwater|</bdi>) كل field معاه اسمه، فالـ fields بتوصف نفسها، والـ field اللي ملوش قيمة ممكن ببساطة يتشال. العيب: الـ keywords بتضيّع مساحة.",
     "ow": [
      "الـ fixed fields بتتعرف بمكانها بس: مش بتوصف نفسها، والـ field الناقص برضه بياخد مساحته بالـ padding <bdi dir=\"ltr\">(L3)</bdi>.",
      null,
      "الـ length indicator بيقول الـ field كام byte، مش هو أنهي field <bdi dir=\"ltr\">(L3)</bdi>.",
      "الـ delimited fields مفصولة برمز ومعروفة بترتيبها بس، فمش بتوصف نفسها <bdi dir=\"ltr\">(L3)</bdi>."
     ]
    },
    {
     "why": "جدول التكلفة في L4: الـ equality search في الـ sorted file = <bdi dir=\"ltr\">D·log₂B + C·log₂R</bdi>: binary search على الـ B pages (D لكل page بنقراها)، وبعدين binary search على الـ R records جوّا الـ page (C لكل مقارنة).",
     "ow": [
      null,
      "دي تكلفة الـ INSERT/DELETE في الـ sorted file: search + إزاحة نص الملف مرتين؛ الـ search مش بيزق حاجة <bdi dir=\"ltr\">(L4)</bdi>.",
      "<bdi dir=\"ltr\">2D + C</bdi> دي الـ insert في الـ HEAP file <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
      "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file <bdi dir=\"ltr\">(L4, Cost table)</bdi>."
     ]
    },
    {
     "why": "في L2: الـ read/write heads هي «الجزء الصغير من الـ disk اللي بيتحرك فوق الـ platter». بتطير فوق السطح (المسافة ممكن تبقى 3 nm بس) وبتتحرك للـ track اللي فيه الـ data؛ وكل surface ليه head.",
     "ow": [
      "الـ platter هو الأسطوانة الـ magnetic اللي بتخزّن الـ data؛ والـ head بيتحرك فوقه <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ arm بيشيل ويوجّه ويحرّك الـ head؛ مش هو الجزء الصغير اللي بيقرا ويكتب فوق السطح <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ spindle بيشيل الـ platters ويلفّها؛ مش بيتحرك فوقها <bdi dir=\"ltr\">(L2)</bdi>.",
      null
     ]
    },
    {
     "why": "في L1 «(3) File structures»: الملف ليه LOGICAL structure (إزاي المبرمج شايفه: text أو image أو data file…) وPHYSICAL structure (إزاي متخزّن على الـ secondary storage). اختيار «Both A and B» مترقّم غلط في الكويز: قصده physical (a) وlogical (d).",
     "ow": [
      "الـ physical structure لوحده نص الإجابة بس: الـ logical structure هو التاني <bdi dir=\"ltr\">(L1, File structures)</bdi>.",
      null,
      "الـ stream واحدة من طرق تنظيم الـ data جوّا الملف في L3 (stream وfield وrecord)، مش واحد من الـ structures الاتنين بتوع الملف <bdi dir=\"ltr\">(L3)</bdi>.",
      "الـ logical structure لوحده نص الإجابة بس: الـ physical structure هو التاني <bdi dir=\"ltr\">(L1, File structures)</bdi>."
     ]
    },
    {
     "why": "في L2: الـ platter هو «الأسطوانة اللي الـ magnetic data بتتخزّن عليها في الـ hard disk». متغطّي بطبقة magnetic رفيعة وبيخزّن على الوشّين.",
     "ow": [
      "الـ spindle هو العمود اللي بيشيل الـ platters ويلفّها؛ مش بيخزّن حاجة <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ arm assembly فيها الـ arms والـ heads اللي بتقرا وتكتب على الـ platters؛ مش بتخزّن data <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "الـ arm بيشيل ويوجّه ويحرّك الـ read/write head <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "جدول التكلفة في L4: الـ heap file ملوش ترتيب، فالـ record الجديد دايمًا بيروح في الآخر: D نقرا آخر page + C نضيف الـ record + D نكتب الـ page تاني = <bdi dir=\"ltr\">2D + C</bdi>، من غير أي search.",
     "ow": [
      "دي الـ insert/delete في الـ SORTED file: binary search + إزاحة نص الملف <bdi dir=\"ltr\">2·0.5B(D+RC) = B(D+RC)</bdi> <bdi dir=\"ltr\">(L4)</bdi>.",
      "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
      "دي حاطة الـ sorted search قبل الـ heap insert؛ الـ heap insert مش محتاج search، ومفيش operation في الجدول ليها التكلفة دي <bdi dir=\"ltr\">(L4)</bdi>.",
      null
     ]
    },
    {
     "why": "دوال الملفات في C في L1: <bdi dir=\"ltr\">fputs(str, fp)</bdi> بتكتب string (سطر) في الملف: f = file، put = اكتب، s = string.",
     "ow": [
      null,
      "قراية حرف واحد دي <bdi dir=\"ltr\">fgetc(fp)</bdi> <bdi dir=\"ltr\">(L1)</bdi>.",
      "قراية سطر دي <bdi dir=\"ltr\">fgets(str, n, fp)</bdi>، وهي اللي بتقرا عكس fputs <bdi dir=\"ltr\">(L1)</bdi>.",
      "كتابة حرف واحد دي <bdi dir=\"ltr\">fputc(ch, fp)</bdi> <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "جدول التكلفة في L4: الـ scan (جلب كل الـ records) في الـ sorted file تكلفته <bdi dir=\"ltr\">B(D + RC)</bdi>، زي الـ heap file بالظبط: نقرا الـ B pages كلها (D لكل واحدة) ونعالج الـ R records في كل page (C لكل واحد).",
     "ow": [
      "دي لازقة الـ sorted search على الـ heap insert؛ مفيش operation في الجدول ليها المعادلة دي <bdi dir=\"ltr\">(L4)</bdi>.",
      "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file (الـ buckets مليانة ~80%، فالـ pages أكتر 1.25 مرة)؛ الـ sorted file مليان على الآخر <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "<bdi dir=\"ltr\">2D + C</bdi> دي الـ insert في الـ HEAP file، مش scan <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "تكلفة الـ disk access في L2: «وقت الوصول لـ sector في track على surface بيتقسم لـ 3 components»: seek time (نحرّك الـ arm للـ track)، وrotational delay (نستنى الـ sector ييجي تحت الـ head)، وtransfer time (الـ head يعدّي على الـ block).",
     "ow": [
      null,
      "الأربعة دي عدد مكونات الـ platter (sector وcluster وtrack وcylinder)، ودي قايمة تانية في نفس المحاضرة <bdi dir=\"ltr\">(L2)</bdi>.",
      "المحاضرة بتقسم وقت الوصول لتلات أجزاء منفصلة، مش جزء واحد <bdi dir=\"ltr\">(L2)</bdi>.",
      "اتنين ناقصين واحد من التلاتة (غالبًا الـ transfer time) <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "جدول التكلفة في L4: الـ equality search في الـ heap file = <bdi dir=\"ltr\">0.5B(D + RC)</bdi>. الملف ملوش ترتيب، فبنقرا الـ pages واحدة واحدة؛ وفي المتوسط بنلاقي الـ record في النص، بعد <bdi dir=\"ltr\">0.5B</bdi> pages (ولو مفيش تطابق، بنعدّي على الملف كله).",
     "ow": [
      "دي الـ DELETE في الـ heap باستخدام scan كامل كـ search (نلاقيه، وبعدين <bdi dir=\"ltr\">C + D</bdi> نشيله ونكتب الـ page)؛ الـ search بيقرا نص الملف بس في المتوسط ومش بيكتب حاجة <bdi dir=\"ltr\">(L4)</bdi>.",
      "<bdi dir=\"ltr\">2D + C</bdi> دي الـ INSERT في الـ heap: نقرا آخر page ونضيف ونكتبها <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file <bdi dir=\"ltr\">(L4, Cost table)</bdi>."
     ]
    },
    {
     "why": "في L2: الـ rotational delay (latency) هو الوقت اللي الـ disk بياخده عشان يلف لحد ما الـ sector اللي عايزينه ييجي تحت الـ read/write head. أقل حاجة 0، وأقصاه لفة كاملة، والمتوسط نص لفة.",
     "ow": [
      null,
      "الـ transfer time هو إن الـ head يعدّي على الـ block، بعد ما الـ sector بقى تحته خلاص <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ seek time هو تحريك الـ ARM للـ track/cylinder الصح: حركة arm مش لفّ <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ revolution time هو لفة كاملة (زي 12 ms عند 5000 rpm)، ودي أقصى latency بس <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "تنظيم الـ tracks في L2: بالـ SECTORS (بيستخدمها الـ OS، والـ file manager بتاعه شايف الملف كسلسلة clusters) أو بالـ BLOCKS (بيستخدمها الـ DBMS: الـ tracks بتتقسم لـ blocks/pages يحددها المستخدم، وكل block غالبًا فيه عدد صحيح من الـ logical records). يبقى الـ DBMS شايف blocks.",
     "ow": [
      null,
      "الـ clusters (مجموعات ثابتة من sectors ورا بعض) دي نظرة الـ OS file manager، مش الـ DBMS <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ tracks حلقات physical على الـ platter، جزء من شكل الـ disk، مش نظرة file manager للملف <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ bytes دي نظرة الـ stream في L3 (الملف كـ stream of bytes)، مش نظرة الـ DBMS <bdi dir=\"ltr\">(L3)</bdi>."
     ]
    },
    {
     "why": "جدول الـ field structures في L3: في الـ DELIMITED الـ fields مفصولة بحرف مخصوص <bdi dir=\"ltr\">(87359|CARROLL|ALICE IN WONDERLAND|)</bdi>، فعشان البرنامج يعرف آخر الـ field لازم يراجع كل byte لحد ما يلاقي الـ delimiter. الميزة: ممكن يضيّع مساحة أقل (مفيش padding).",
     "ow": [
      "عيب الـ keyword المساحة اللي الـ keywords بتاخدها؛ وميزته إن الـ fields بتوصف نفسها <bdi dir=\"ltr\">(L3)</bdi>.",
      "عيب الـ fixed الـ padding الضايع؛ ونهاية الـ fields في أماكن معروفة، فمفيش مراجعة bytes <bdi dir=\"ltr\">(L3)</bdi>.",
      null,
      "عيب الـ length indicator إن الـ fields الطويلة محتاجة أكتر من byte للطول؛ وميزته عكس السؤال: القفز على طول لآخر الـ field <bdi dir=\"ltr\">(L3)</bdi>."
     ]
    },
    {
     "why": "الـ C++ file I/O في L1: <bdi dir=\"ltr\">seekg()</bdi> («seek get») بتحرّك الـ read file pointer، مثلًا <bdi dir=\"ltr\">infile.seekg(0, infile.end)</bdi> بتقفز لآخر الملف و<bdi dir=\"ltr\">tellg()</bdi> بعدها بتدّي الحجم. واللي بتحرّك الـ write pointer هي <bdi dir=\"ltr\">seekp()</bdi>؛ واللي زيها في C هي <bdi dir=\"ltr\">fseek()</bdi>.",
     "ow": [
      "<bdi dir=\"ltr\">changep()</bdi> مش دالة ملفات في C ولا C++ <bdi dir=\"ltr\">(L1)</bdi>.",
      "<bdi dir=\"ltr\">moveg()</bdi> مش موجودة؛ بس بتقلّد حرف الـ g بتاع seekg <bdi dir=\"ltr\">(L1)</bdi>.",
      "<bdi dir=\"ltr\">go_p()</bdi> مش موجودة <bdi dir=\"ltr\">(L1)</bdi>.",
      null
     ]
    },
    {
     "why": "في L4 «Ordered and Unordered (Heap / Sequential) Files»: الملفات اللي الـ records بتاعتها مش مترتبة اسمها heap (pile) files. الـ records بتتحط بترتيب الإدخال: الـ record الجديد بيروح في الآخر <bdi dir=\"ltr\">(2D + C)</bdi>، والـ search بيعدّي على الملف <bdi dir=\"ltr\">(0.5B(D + RC))</bdi> في المتوسط.",
     "ow": [
      "«None of these» غلط لأن heap files هو مصطلح المحاضرة <bdi dir=\"ltr\">(L4)</bdi>.",
      "«Stored files» مش نوع تنظيم ملفات في المحاضرة؛ كل ملف متخزّن في مكان ما <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "الـ hash files متنظّمة بـ hash function على key بتحدد الـ bucket بتاع كل record: ده تنظيم تالت، مش unordered <bdi dir=\"ltr\">(L4–L5)</bdi>."
     ]
    },
    {
     "why": "جدول التكلفة في L4: الـ scan في الـ heap file = <bdi dir=\"ltr\">B(D + RC)</bdi>: نقرا الـ B pages كلها (D لكل واحدة) ونعالج الـ R records في كل page (C لكل واحد)، زي الـ sorted file بالظبط.",
     "ow": [
      "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED (الـ buckets مليانة ~80%، فالـ pages أكتر 1.25 مرة)؛ الـ heap file مليان على الآخر <bdi dir=\"ltr\">(L4)</bdi>.",
      "<bdi dir=\"ltr\">2D + C</bdi> دي الـ INSERT في الـ heap، مش scan <bdi dir=\"ltr\">(L4)</bdi>.",
      null,
      "دي الـ insert/delete في الـ SORTED file: binary search + إزاحة نص الملف <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    },
    {
     "why": "في L2: الـ transfer time هو الوقت اللي الـ read/write head بياخده عشان يعدّي على block. <bdi dir=\"ltr\">Transfer time = (bytes transferred / bytes on a track) × rotation time</bdi>، أو <bdi dir=\"ltr\">revolution time / sectors per track</bdi>.",
     "ow": [
      null,
      "الـ seek time هو تحريك الـ ARM للـ track الصح؛ بيحصل قبل ما الـ head يوصل للـ block <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ rotational delay هو انتظار الـ sector لحد ما يلف ويبقى تحت الـ head، قبل ما يعدّي عليه <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ revolution time لفة كاملة؛ والـ transfer time هو الجزء من اللفة اللي الـ block واخده بس <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "في L2: كل SURFACE ليه read/write head خاص بيه (الـ drive اللي في السلايد فيه 4 platters و8 surfaces و8 heads). يبقى 20 surface ← 20 head.",
     "ow": [
      null,
      "الـ 5 قسمة على 4 من غير سبب: لا هي عدد الـ platters (10) ولا عدد الـ heads <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ 10 هو عدد الـ PLATTERS (كل واحد ليه وشّين)؛ الـ heads بتتعد لكل surface مش لكل platter <bdi dir=\"ltr\">(L2)</bdi>.",
      "كل surface محتاج head لوحده؛ كلهم بيتحركوا مع بعض على الـ arm assembly، بس برضه عددهم 20 <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "في L2: الـ cylinder هو مجموعة الـ tracks اللي فوق وتحت بعض، كلها تحت الـ heads في وضع واحد للـ arm، فالـ data بتاعته تتقري من غير ما نحرّك الـ arm. نفس السؤال في Midterm 2022/23 Model B، والـ model answer «moving the arm assembly».",
     "ow": [
      "الـ spindle عمره ما «بيتحرك»: هو بس بيلف الـ platters طول الوقت <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ rotation لسه مطلوبة عشان كل sector ييجي تحت الـ head؛ اللي بنتجنّبه حركة الـ arm بس <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "الـ seeking معناها تحريك الـ arm، نفس الفكرة، بس الـ model answer (Model B) هو «moving the arm assembly»، زي كلام السلايد «without moving the arm» <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "في L1: في C بنفتح الملف بـ fopen، اللي بتاخد اسم الملف والـ mode (<bdi dir=\"ltr\">\"r\", \"w\", \"a\", \"rb\", \"wb\"…</bdi>) وبترجّع pointer من نوع <bdi dir=\"ltr\">FILE *</bdi> (أو NULL لو فشلت)، زي <bdi dir=\"ltr\">my_file = fopen(\"ascii.txt\",\"r\")</bdi>. الـ prototype الحقيقي <bdi dir=\"ltr\">FILE *fopen(const char *filename, const char *mode)</bdi>؛ الكويز شال «char» من أول argument، بس (a) هي الوحيدة اللي فيها الاسم الصح والـ argumentين والـ return type الصح.",
     "ow": [
      null,
      "مفيش MODE: الـ fopen لازم ياخد mode عشان يعرف هيقرا ولا يكتب ولا يعمل append <bdi dir=\"ltr\">(L1)</bdi>.",
      "الاسم غلط: دالة الـ C library اسمها fopen؛ الـ open دي method في الـ C++ streams <bdi dir=\"ltr\">(infile.open(...))</bdi> أو system call low-level، والاتنين مش بيرجّعوا <bdi dir=\"ltr\">FILE *</bdi> <bdi dir=\"ltr\">(L1)</bdi>.",
      "الاسم غلط، ومفيش mode، وبترجّع FILE كقيمة بدل pointer <bdi dir=\"ltr\">FILE *</bdi> <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "في L2: الـ arm assembly هي «مجموعة داخلية من مكونات الـ hard disk فيها الـ arms، والـ arms فيها الـ read/write heads». دورها إنها تقرا وتكتب على الـ platters؛ ولو وقفت، الـ drive بيبوظ.",
     "ow": [
      "الـ track حلقة على سطح الـ platter بتتخزّن فيها الـ data، جزء من التقسيم، مش مجموعة مكونات <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "الـ spindle بيشيل الـ platters ويلفّها <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ platter هو الأسطوانة الـ magnetic اللي بتخزّن الـ data <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "في L2: الـ seek time هو الوقت اللي بناخده عشان نحرّك الـ read/write arm للـ cylinder الصح. ده أول component من التلاتة بتوع وقت الوصول، وغالبًا أبطأهم.",
     "ow": [
      "الـ revolution time لفة كاملة للـ disk (زي 12 ms عند 5000 rpm)؛ مفيهاش حركة arm <bdi dir=\"ltr\">(L2)</bdi>.",
      "الـ transfer time هو إن الـ head يعدّي على الـ block، بعد ما الـ arm وصل والـ sector جه <bdi dir=\"ltr\">(L2)</bdi>.",
      null,
      "الـ rotational delay هو انتظار الـ disk يلف لحد ما الـ sector ييجي تحت الـ head، بعد الـ seek <bdi dir=\"ltr\">(L2)</bdi>."
     ]
    },
    {
     "why": "بالمعنى الحرفي الأربعة flags بنمرّرها وإحنا بنفتح C++ stream (الـ L1 فيها ios::in وout وapp وate وtrunc وbinary). السؤال جاي من بنك أسئلة C++ مشهور إجابته ios::trunc: لأنه مش بيحدد إزاي هنتعامل مع الملف (قراية، كتابة، binary، مكان البداية)؛ هو بس بيفضّي الملف الموجود لطول صفر وقت الفتح («always create new»).",
     "ow": [
      "الـ ios::in بيفتح الملف للـ input (القراية): ده opening mode <bdi dir=\"ltr\">(L1)</bdi>.",
      null,
      "الـ ios::binary بيفتح الملف binary بدل text: ده opening mode <bdi dir=\"ltr\">(L1)</bdi>.",
      "الـ ios::ate بيفتح الملف والـ pointer في الآخر: ده opening mode <bdi dir=\"ltr\">(L1)</bdi>."
     ]
    },
    {
     "why": "جدول التكلفة في L4: الـ insert في الـ sorted file = الـ delete = <bdi dir=\"ltr\">search + 2·(0.5B(D+RC))</bdi>. binary search على المكان <bdi dir=\"ltr\">(D·log₂B + C·log₂R)</bdi>، وبعدين كل record الـ key بتاعه أكبر بيتزق مكان ناحية الآخر: نقرا نص الملف ونكتبه تاني في المتوسط.",
     "ow": [
      null,
      "دي حاطة الـ sorted search قبل الـ heap insert؛ ناقصها إزاحة نص الملف، ومفيش operation في الجدول ليها التكلفة دي <bdi dir=\"ltr\">(L4)</bdi>.",
      "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
      "<bdi dir=\"ltr\">2D + C</bdi> دي الـ insert في الـ HEAP: الـ heap بيضيف في الآخر وخلاص، لكن الـ sorted file لازم يحافظ على ترتيبه <bdi dir=\"ltr\">(L4)</bdi>."
     ]
    }
   ]
  }
 ]
});
AR.fp.lectures[1].quiz.push(...[
 [
  "الـ NULL ده null POINTER: اللي fopen بترجّعه لو الملف مفتحش <bdi dir=\"ltr\">(if (my_file == NULL))</bdi>، مش الـ integer EOF <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ 0 ده اللي fread بترجّعه في آخر الملف (قرت صفر عناصر)؛ ده عدد، مش الـ EOF constant <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ EOF ده integer constant متعرّف في stdio.h وقيمته −1. الـ loop بتاع readASCII() في L1 بيعمل <bdi dir=\"ltr\">result = fscanf(...)</bdi> ويقف لما <bdi dir=\"ltr\">result == EOF</bdi>؛ والـ fgetc والـ fscanf بيرجّعوا EOF (−1) في آخر الملف أو لو حصل error. (المحاضرات بتستخدم EOF في الكود بس مش بتكتب قيمته؛ −1 هي القيمة الـ standard في C.)",
  "الـ 1 عدد طبيعي لقراية ناجحة (زي fread قرت record واحد)؛ مش معناه آخر الملف <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ physical structure لوحده نص الإجابة بس: الـ logical structure هو التاني <bdi dir=\"ltr\">(L1, File structures)</bdi>.",
  "صح. في L1 «(3) File structures»: الملف ليه LOGICAL structure (إزاي المبرمج شايفه: text أو image أو data file…) وPHYSICAL structure (إزاي متخزّن على الـ secondary storage). اختيار «Both A and B» مترقّم غلط في الكويز: قصده physical (a) وlogical (d).",
  "الـ stream واحدة من طرق تنظيم الـ data جوّا الملف في L3 (stream وfield وrecord)، مش واحد من الـ structures الاتنين بتوع الملف <bdi dir=\"ltr\">(L3)</bdi>.",
  "الـ logical structure لوحده نص الإجابة بس: الـ physical structure هو التاني <bdi dir=\"ltr\">(L1, File structures)</bdi>."
 ],
 [
  "صح. دوال الملفات في C في L1: <bdi dir=\"ltr\">fputs(str, fp)</bdi> بتكتب string (سطر) في الملف: f = file، put = اكتب، s = string.",
  "قراية حرف واحد دي <bdi dir=\"ltr\">fgetc(fp)</bdi> <bdi dir=\"ltr\">(L1)</bdi>.",
  "قراية سطر دي <bdi dir=\"ltr\">fgets(str, n, fp)</bdi>، وهي اللي بتقرا عكس fputs <bdi dir=\"ltr\">(L1)</bdi>.",
  "كتابة حرف واحد دي <bdi dir=\"ltr\">fputc(ch, fp)</bdi> <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "<bdi dir=\"ltr\">changep()</bdi> مش دالة ملفات في C ولا C++ <bdi dir=\"ltr\">(L1)</bdi>.",
  "<bdi dir=\"ltr\">moveg()</bdi> مش موجودة؛ بس بتقلّد حرف الـ g بتاع seekg <bdi dir=\"ltr\">(L1)</bdi>.",
  "<bdi dir=\"ltr\">go_p()</bdi> مش موجودة <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. الـ C++ file I/O في L1: <bdi dir=\"ltr\">seekg()</bdi> («seek get») بتحرّك الـ read file pointer، مثلًا <bdi dir=\"ltr\">infile.seekg(0, infile.end)</bdi> بتقفز لآخر الملف و<bdi dir=\"ltr\">tellg()</bdi> بعدها بتدّي الحجم. واللي بتحرّك الـ write pointer هي <bdi dir=\"ltr\">seekp()</bdi>؛ واللي زيها في C هي <bdi dir=\"ltr\">fseek()</bdi>."
 ],
 [
  "صح. في L1: في C بنفتح الملف بـ fopen، اللي بتاخد اسم الملف والـ mode (<bdi dir=\"ltr\">\"r\", \"w\", \"a\", \"rb\", \"wb\"…</bdi>) وبترجّع pointer من نوع <bdi dir=\"ltr\">FILE *</bdi> (أو NULL لو فشلت)، زي <bdi dir=\"ltr\">my_file = fopen(\"ascii.txt\",\"r\")</bdi>. الـ prototype الحقيقي <bdi dir=\"ltr\">FILE *fopen(const char *filename, const char *mode)</bdi>؛ الكويز شال «char» من أول argument، بس (a) هي الوحيدة اللي فيها الاسم الصح والـ argumentين والـ return type الصح.",
  "مفيش MODE: الـ fopen لازم ياخد mode عشان يعرف هيقرا ولا يكتب ولا يعمل append <bdi dir=\"ltr\">(L1)</bdi>.",
  "الاسم غلط: دالة الـ C library اسمها fopen؛ الـ open دي method في الـ C++ streams <bdi dir=\"ltr\">(infile.open(...))</bdi> أو system call low-level، والاتنين مش بيرجّعوا <bdi dir=\"ltr\">FILE *</bdi> <bdi dir=\"ltr\">(L1)</bdi>.",
  "الاسم غلط، ومفيش mode، وبترجّع FILE كقيمة بدل pointer <bdi dir=\"ltr\">FILE *</bdi> <bdi dir=\"ltr\">(L1)</bdi>."
 ],
 [
  "الـ ios::in بيفتح الملف للـ input (القراية): ده opening mode <bdi dir=\"ltr\">(L1)</bdi>.",
  "صح. بالمعنى الحرفي الأربعة flags بنمرّرها وإحنا بنفتح C++ stream (الـ L1 فيها ios::in وout وapp وate وtrunc وbinary). السؤال جاي من بنك أسئلة C++ مشهور إجابته ios::trunc: لأنه مش بيحدد إزاي هنتعامل مع الملف (قراية، كتابة، binary، مكان البداية)؛ هو بس بيفضّي الملف الموجود لطول صفر وقت الفتح («always create new»).",
  "الـ ios::binary بيفتح الملف binary بدل text: ده opening mode <bdi dir=\"ltr\">(L1)</bdi>.",
  "الـ ios::ate بيفتح الملف والـ pointer في الآخر: ده opening mode <bdi dir=\"ltr\">(L1)</bdi>."
 ]
]);
AR.fp.lectures[2].quiz.push(...[
 [
  "الـ disk striping والـ distributed processing (multiprocessing) حلول فعلًا، بس ناقصين: الـ RAID حل كمان، فـ «Both A and B» أكمل <bdi dir=\"ltr\">(L2, Disk bottleneck)</bdi>.",
  "الـ RAID حل واحد بس؛ الـ striping والـ multiprocessing كمان موجودين في السلايد، فـ «Both A and B» أكمل <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. في L2 «Disk as a bottleneck»: الـ network والـ CPU بيستنوا الـ disk. الحلول: (1) multiprocessing، (2) disk striping، (3) RAID، (4) RAM disk، (5) disk cache. السؤال بيقول «various techniques»، و«Both A and B» بتغطي أكتر عدد منهم: striping + distributed processing (multiprocessing) + RAID.",
  "الـ disk cache حل حقيقي (رقم 5 في السلايد)، بس هو واحد بس؛ و«Both A and B» بتجمع حلول أكتر من السلايد <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الـ spindles بتشيل الـ platters وتلفّها تحت الـ heads؛ مش بتحرّك الـ heads <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ platters هي الأسطوانات اللي بتخزّن الـ data على الوشّين <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ arm assembly هي الوحدة الداخلية كلها اللي فيها الـ arms والـ heads؛ الجزء اللي بيشيل ويحرّك الـ heads بالتحديد هو الـ arms <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. مكونات الـ disk في L2: الـ ARMS هي اللي بتشيل وتوجّه وتحرّك الـ read/write heads؛ وتحريكها للـ track الصح اسمه seeking (نفس السؤال والإجابة في Midterm 2022/23 Model A)."
 ],
 [
  "الـ platter هو الأسطوانة الـ magnetic اللي بتخزّن الـ data؛ والـ head بيتحرك فوقه <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ arm بيشيل ويوجّه ويحرّك الـ head؛ مش هو الجزء الصغير اللي بيقرا ويكتب فوق السطح <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ spindle بيشيل الـ platters ويلفّها؛ مش بيتحرك فوقها <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. في L2: الـ read/write heads هي «الجزء الصغير من الـ disk اللي بيتحرك فوق الـ platter». بتطير فوق السطح (المسافة ممكن تبقى 3 nm بس) وبتتحرك للـ track اللي فيه الـ data؛ وكل surface ليه head."
 ],
 [
  "الـ spindle هو العمود اللي بيشيل الـ platters ويلفّها؛ مش بيخزّن حاجة <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ arm assembly فيها الـ arms والـ heads اللي بتقرا وتكتب على الـ platters؛ مش بتخزّن data <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. في L2: الـ platter هو «الأسطوانة اللي الـ magnetic data بتتخزّن عليها في الـ hard disk». متغطّي بطبقة magnetic رفيعة وبيخزّن على الوشّين.",
  "الـ arm بيشيل ويوجّه ويحرّك الـ read/write head <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "صح. تكلفة الـ disk access في L2: «وقت الوصول لـ sector في track على surface بيتقسم لـ 3 components»: seek time (نحرّك الـ arm للـ track)، وrotational delay (نستنى الـ sector ييجي تحت الـ head)، وtransfer time (الـ head يعدّي على الـ block).",
  "الأربعة دي عدد مكونات الـ platter (sector وcluster وtrack وcylinder)، ودي قايمة تانية في نفس المحاضرة <bdi dir=\"ltr\">(L2)</bdi>.",
  "المحاضرة بتقسم وقت الوصول لتلات أجزاء منفصلة، مش جزء واحد <bdi dir=\"ltr\">(L2)</bdi>.",
  "اتنين ناقصين واحد من التلاتة (غالبًا الـ transfer time) <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "صح. في L2: الـ rotational delay (latency) هو الوقت اللي الـ disk بياخده عشان يلف لحد ما الـ sector اللي عايزينه ييجي تحت الـ read/write head. أقل حاجة 0، وأقصاه لفة كاملة، والمتوسط نص لفة.",
  "الـ transfer time هو إن الـ head يعدّي على الـ block، بعد ما الـ sector بقى تحته خلاص <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ seek time هو تحريك الـ ARM للـ track/cylinder الصح: حركة arm مش لفّ <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ revolution time هو لفة كاملة (زي 12 ms عند 5000 rpm)، ودي أقصى latency بس <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "صح. تنظيم الـ tracks في L2: بالـ SECTORS (بيستخدمها الـ OS، والـ file manager بتاعه شايف الملف كسلسلة clusters) أو بالـ BLOCKS (بيستخدمها الـ DBMS: الـ tracks بتتقسم لـ blocks/pages يحددها المستخدم، وكل block غالبًا فيه عدد صحيح من الـ logical records). يبقى الـ DBMS شايف blocks.",
  "الـ clusters (مجموعات ثابتة من sectors ورا بعض) دي نظرة الـ OS file manager، مش الـ DBMS <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ tracks حلقات physical على الـ platter، جزء من شكل الـ disk، مش نظرة file manager للملف <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ bytes دي نظرة الـ stream في L3 (الملف كـ stream of bytes)، مش نظرة الـ DBMS <bdi dir=\"ltr\">(L3)</bdi>."
 ],
 [
  "صح. في L2: الـ transfer time هو الوقت اللي الـ read/write head بياخده عشان يعدّي على block. <bdi dir=\"ltr\">Transfer time = (bytes transferred / bytes on a track) × rotation time</bdi>، أو <bdi dir=\"ltr\">revolution time / sectors per track</bdi>.",
  "الـ seek time هو تحريك الـ ARM للـ track الصح؛ بيحصل قبل ما الـ head يوصل للـ block <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ rotational delay هو انتظار الـ sector لحد ما يلف ويبقى تحت الـ head، قبل ما يعدّي عليه <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ revolution time لفة كاملة؛ والـ transfer time هو الجزء من اللفة اللي الـ block واخده بس <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "صح. في L2: كل SURFACE ليه read/write head خاص بيه (الـ drive اللي في السلايد فيه 4 platters و8 surfaces و8 heads). يبقى 20 surface ← 20 head.",
  "الـ 5 قسمة على 4 من غير سبب: لا هي عدد الـ platters (10) ولا عدد الـ heads <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ 10 هو عدد الـ PLATTERS (كل واحد ليه وشّين)؛ الـ heads بتتعد لكل surface مش لكل platter <bdi dir=\"ltr\">(L2)</bdi>.",
  "كل surface محتاج head لوحده؛ كلهم بيتحركوا مع بعض على الـ arm assembly، بس برضه عددهم 20 <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الـ spindle عمره ما «بيتحرك»: هو بس بيلف الـ platters طول الوقت <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ rotation لسه مطلوبة عشان كل sector ييجي تحت الـ head؛ اللي بنتجنّبه حركة الـ arm بس <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. في L2: الـ cylinder هو مجموعة الـ tracks اللي فوق وتحت بعض، كلها تحت الـ heads في وضع واحد للـ arm، فالـ data بتاعته تتقري من غير ما نحرّك الـ arm. نفس السؤال في Midterm 2022/23 Model B، والـ model answer «moving the arm assembly».",
  "الـ seeking معناها تحريك الـ arm، نفس الفكرة، بس الـ model answer (Model B) هو «moving the arm assembly»، زي كلام السلايد «without moving the arm» <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الـ track حلقة على سطح الـ platter بتتخزّن فيها الـ data، جزء من التقسيم، مش مجموعة مكونات <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. في L2: الـ arm assembly هي «مجموعة داخلية من مكونات الـ hard disk فيها الـ arms، والـ arms فيها الـ read/write heads». دورها إنها تقرا وتكتب على الـ platters؛ ولو وقفت، الـ drive بيبوظ.",
  "الـ spindle بيشيل الـ platters ويلفّها <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ platter هو الأسطوانة الـ magnetic اللي بتخزّن الـ data <bdi dir=\"ltr\">(L2)</bdi>."
 ],
 [
  "الـ revolution time لفة كاملة للـ disk (زي 12 ms عند 5000 rpm)؛ مفيهاش حركة arm <bdi dir=\"ltr\">(L2)</bdi>.",
  "الـ transfer time هو إن الـ head يعدّي على الـ block، بعد ما الـ arm وصل والـ sector جه <bdi dir=\"ltr\">(L2)</bdi>.",
  "صح. في L2: الـ seek time هو الوقت اللي بناخده عشان نحرّك الـ read/write arm للـ cylinder الصح. ده أول component من التلاتة بتوع وقت الوصول، وغالبًا أبطأهم.",
  "الـ rotational delay هو انتظار الـ disk يلف لحد ما الـ sector ييجي تحت الـ head، بعد الـ seek <bdi dir=\"ltr\">(L2)</bdi>."
 ]
]);
AR.fp.lectures[3].quiz.push(...[
 [
  "صح. جدول الـ field structures في L3: في الـ length indicator كل field بيبدأ بطوله (مثلًا <bdi dir=\"ltr\">05 87359 07 CARROLL …</bdi>)، فالبرنامج بيقرا الطول ويقفز على طول لآخر الـ field. العيب: الـ fields الطويلة محتاجة أكتر من byte عشان تخزّن الطول.",
  "ميزة الـ keyword = value إن الـ fields بتوصف نفسها ومسموح تبقى ناقصة؛ مفيهاش طول نقفز بيه <bdi dir=\"ltr\">(L3)</bdi>.",
  "ميزة الـ fixed fields إنها «سهلة في القراية والتخزين»؛ ميزة القفز لآخر الـ field مكتوبة للـ length indicator <bdi dir=\"ltr\">(L3)</bdi>.",
  "الـ delimiter عكسها: لازم تراجع كل byte عشان تلاقي الـ delimiter، فمينفعش تقفز <bdi dir=\"ltr\">(L3)</bdi>."
 ],
 [
  "عيب الـ length indicator إن الـ fields الطويلة محتاجة أكتر من byte للطول؛ مفيش padding <bdi dir=\"ltr\">(L3)</bdi>.",
  "عيب الـ delimiter إننا لازم نراجع كل byte عشان الـ delimiter؛ وممكن يضيّع مساحة أقل <bdi dir=\"ltr\">(L3)</bdi>.",
  "صح. جدول الـ field structures في L3: في الـ FIXED-length كل field ليه حجم ثابت، فالقيمة القصيرة (اسم 3 حروف في field حجمه 10 bytes) بتتملا بمسافات (padding)، والـ padding ده مساحة ضايعة. الميزة: سهل في القراية والتخزين.",
  "عيب الـ keyword هو المساحة اللي الـ keywords نفسها بتاخدها؛ مفيش padding <bdi dir=\"ltr\">(L3)</bdi>."
 ],
 [
  "الـ fixed fields بتتعرف بمكانها بس: مش بتوصف نفسها، والـ field الناقص برضه بياخد مساحته بالـ padding <bdi dir=\"ltr\">(L3)</bdi>.",
  "صح. جدول الـ field structures في L3: في الـ keyword = value (زي <bdi dir=\"ltr\">last=Ames|first=Mary|city=Stillwater|</bdi>) كل field معاه اسمه، فالـ fields بتوصف نفسها، والـ field اللي ملوش قيمة ممكن ببساطة يتشال. العيب: الـ keywords بتضيّع مساحة.",
  "الـ length indicator بيقول الـ field كام byte، مش هو أنهي field <bdi dir=\"ltr\">(L3)</bdi>.",
  "الـ delimited fields مفصولة برمز ومعروفة بترتيبها بس، فمش بتوصف نفسها <bdi dir=\"ltr\">(L3)</bdi>."
 ],
 [
  "عيب الـ keyword المساحة اللي الـ keywords بتاخدها؛ وميزته إن الـ fields بتوصف نفسها <bdi dir=\"ltr\">(L3)</bdi>.",
  "عيب الـ fixed الـ padding الضايع؛ ونهاية الـ fields في أماكن معروفة، فمفيش مراجعة bytes <bdi dir=\"ltr\">(L3)</bdi>.",
  "صح. جدول الـ field structures في L3: في الـ DELIMITED الـ fields مفصولة بحرف مخصوص <bdi dir=\"ltr\">(87359|CARROLL|ALICE IN WONDERLAND|)</bdi>، فعشان البرنامج يعرف آخر الـ field لازم يراجع كل byte لحد ما يلاقي الـ delimiter. الميزة: ممكن يضيّع مساحة أقل (مفيش padding).",
  "عيب الـ length indicator إن الـ fields الطويلة محتاجة أكتر من byte للطول؛ وميزته عكس السؤال: القفز على طول لآخر الـ field <bdi dir=\"ltr\">(L3)</bdi>."
 ]
]);
AR.fp.lectures[4].quiz.push(...[
 [
  "<bdi dir=\"ltr\">2D + C</bdi> دي الـ insert في الـ HEAP file: نقرا آخر page ونضيف الـ record ونكتبها تاني <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
  "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file (الـ buckets مليانة ~80%) <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
  "صح. جدول التكلفة في L4: الـ delete في الـ sorted file = <bdi dir=\"ltr\">search + 2·(0.5B(D+RC))</bdi>. الـ search هو binary search <bdi dir=\"ltr\">D·log₂B + C·log₂R</bdi>؛ وبعدها كل الـ records اللي بعده بتتزق مكان، فبنقرا نص الملف في المتوسط <bdi dir=\"ltr\">(0.5B pages)</bdi> ونكتبه تاني (×2).",
  "دي لازقة الـ sorted search على الـ heap insert <bdi dir=\"ltr\">2D + C</bdi>؛ مفيش operation في الجدول ليها التكلفة دي، وناقصها إزاحة نص الملف <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "صح. جدول التكلفة في L4: الـ equality search في الـ sorted file = <bdi dir=\"ltr\">D·log₂B + C·log₂R</bdi>: binary search على الـ B pages (D لكل page بنقراها)، وبعدين binary search على الـ R records جوّا الـ page (C لكل مقارنة).",
  "دي تكلفة الـ INSERT/DELETE في الـ sorted file: search + إزاحة نص الملف مرتين؛ الـ search مش بيزق حاجة <bdi dir=\"ltr\">(L4)</bdi>.",
  "<bdi dir=\"ltr\">2D + C</bdi> دي الـ insert في الـ HEAP file <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
  "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file <bdi dir=\"ltr\">(L4, Cost table)</bdi>."
 ],
 [
  "دي الـ insert/delete في الـ SORTED file: binary search + إزاحة نص الملف <bdi dir=\"ltr\">2·0.5B(D+RC) = B(D+RC)</bdi> <bdi dir=\"ltr\">(L4)</bdi>.",
  "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
  "دي حاطة الـ sorted search قبل الـ heap insert؛ الـ heap insert مش محتاج search، ومفيش operation في الجدول ليها التكلفة دي <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. جدول التكلفة في L4: الـ heap file ملوش ترتيب، فالـ record الجديد دايمًا بيروح في الآخر: D نقرا آخر page + C نضيف الـ record + D نكتب الـ page تاني = <bdi dir=\"ltr\">2D + C</bdi>، من غير أي search."
 ],
 [
  "دي لازقة الـ sorted search على الـ heap insert؛ مفيش operation في الجدول ليها المعادلة دي <bdi dir=\"ltr\">(L4)</bdi>.",
  "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file (الـ buckets مليانة ~80%، فالـ pages أكتر 1.25 مرة)؛ الـ sorted file مليان على الآخر <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. جدول التكلفة في L4: الـ scan (جلب كل الـ records) في الـ sorted file تكلفته <bdi dir=\"ltr\">B(D + RC)</bdi>، زي الـ heap file بالظبط: نقرا الـ B pages كلها (D لكل واحدة) ونعالج الـ R records في كل page (C لكل واحد).",
  "<bdi dir=\"ltr\">2D + C</bdi> دي الـ insert في الـ HEAP file، مش scan <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "دي الـ DELETE في الـ heap باستخدام scan كامل كـ search (نلاقيه، وبعدين <bdi dir=\"ltr\">C + D</bdi> نشيله ونكتب الـ page)؛ الـ search بيقرا نص الملف بس في المتوسط ومش بيكتب حاجة <bdi dir=\"ltr\">(L4)</bdi>.",
  "<bdi dir=\"ltr\">2D + C</bdi> دي الـ INSERT في الـ heap: نقرا آخر page ونضيف ونكتبها <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. جدول التكلفة في L4: الـ equality search في الـ heap file = <bdi dir=\"ltr\">0.5B(D + RC)</bdi>. الملف ملوش ترتيب، فبنقرا الـ pages واحدة واحدة؛ وفي المتوسط بنلاقي الـ record في النص، بعد <bdi dir=\"ltr\">0.5B</bdi> pages (ولو مفيش تطابق، بنعدّي على الملف كله).",
  "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file <bdi dir=\"ltr\">(L4, Cost table)</bdi>."
 ],
 [
  "«None of these» غلط لأن heap files هو مصطلح المحاضرة <bdi dir=\"ltr\">(L4)</bdi>.",
  "«Stored files» مش نوع تنظيم ملفات في المحاضرة؛ كل ملف متخزّن في مكان ما <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. في L4 «Ordered and Unordered (Heap / Sequential) Files»: الملفات اللي الـ records بتاعتها مش مترتبة اسمها heap (pile) files. الـ records بتتحط بترتيب الإدخال: الـ record الجديد بيروح في الآخر <bdi dir=\"ltr\">(2D + C)</bdi>، والـ search بيعدّي على الملف <bdi dir=\"ltr\">(0.5B(D + RC))</bdi> في المتوسط.",
  "الـ hash files متنظّمة بـ hash function على key بتحدد الـ bucket بتاع كل record: ده تنظيم تالت، مش unordered <bdi dir=\"ltr\">(L4–L5)</bdi>."
 ],
 [
  "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED (الـ buckets مليانة ~80%، فالـ pages أكتر 1.25 مرة)؛ الـ heap file مليان على الآخر <bdi dir=\"ltr\">(L4)</bdi>.",
  "<bdi dir=\"ltr\">2D + C</bdi> دي الـ INSERT في الـ heap، مش scan <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. جدول التكلفة في L4: الـ scan في الـ heap file = <bdi dir=\"ltr\">B(D + RC)</bdi>: نقرا الـ B pages كلها (D لكل واحدة) ونعالج الـ R records في كل page (C لكل واحد)، زي الـ sorted file بالظبط.",
  "دي الـ insert/delete في الـ SORTED file: binary search + إزاحة نص الملف <bdi dir=\"ltr\">(L4)</bdi>."
 ],
 [
  "صح. جدول التكلفة في L4: الـ insert في الـ sorted file = الـ delete = <bdi dir=\"ltr\">search + 2·(0.5B(D+RC))</bdi>. binary search على المكان <bdi dir=\"ltr\">(D·log₂B + C·log₂R)</bdi>، وبعدين كل record الـ key بتاعه أكبر بيتزق مكان ناحية الآخر: نقرا نص الملف ونكتبه تاني في المتوسط.",
  "دي حاطة الـ sorted search قبل الـ heap insert؛ ناقصها إزاحة نص الملف، ومفيش operation في الجدول ليها التكلفة دي <bdi dir=\"ltr\">(L4)</bdi>.",
  "<bdi dir=\"ltr\">1.25B(D + RC)</bdi> دي الـ scan في الـ HASHED file <bdi dir=\"ltr\">(L4, Cost table)</bdi>.",
  "<bdi dir=\"ltr\">2D + C</bdi> دي الـ insert في الـ HEAP: الـ heap بيضيف في الآخر وخلاص، لكن الـ sorted file لازم يحافظ على ترتيبه <bdi dir=\"ltr\">(L4)</bdi>."
 ]
]);

// Final revision practice questions (Arabic whys), appended in the same order as extra/fp.js
AR.fp.lectures["5"].extra = (AR.fp.lectures["5"].extra || []).concat([
 [
  "صح. المحاضرة بتقول إن الـ hashing تكنيك search لتنفيذ الـ indexes، والهدف الأساسي منه <b>تحسين الـ search time</b> <bdi dir=\"ltr\">(L5, Why hashing?)</bdi>.",
  "الـ hashing بيعمل العكس: بيبوّظ ترتيب الـ keys، وعشان كده الـ hashed range search بيعدّي على الملف كله <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ hashed file بياخد pages <b>أكتر</b> مش أقل، لأن الـ buckets بتبقى مليانة حوالي 80%، فمحتاج <bdi dir=\"ltr\">1.25B</bdi> page <bdi dir=\"ltr\">(L5)</bdi>.",
  "السماح بالتكرار ده العيب الكبير بتاع الـ heap file <bdi dir=\"ltr\">(L4)</bdi>، مش هدف للـ hashing."
 ],
 [
  "الـ hashing بيوزّع الـ records حسب <bdi dir=\"ltr\">h(k)</bdi>، مش بيرتبها، وكمان بيبوّظ ترتيب الـ keys <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. المحاضرة بتقول إن الـ hashing تكنيك search مفيد لتنفيذ الـ <b>indexes</b> <bdi dir=\"ltr\">(L5, Why hashing?)</bdi>.",
  "مفيش أي compression في المحاضرة؛ الـ hashing بيحسب address من الـ key <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ hash function هنا للـ addressing مش للـ security؛ بتحوّل الـ key لـ address <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "ده الترتيب من الأسرع للأبطأ، يعني مقلوب.",
  "لما الـ k أكبر من 2 الـ <bdi dir=\"ltr\">log_k N</bdi> بيبقى أصغر من الـ <bdi dir=\"ltr\">log₂ N</bdi>، فالـ B-tree أسرع من الـ simple index بالـ binary search مش أبطأ <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. الترتيب:<span class=\"ltr\">simple index O(log N) → B-tree O(log_k N) → hashing O(1)</span>والـ hashing بيحسب الـ address على طول <bdi dir=\"ltr\">(L5, Why hashing?)</bdi>.",
  "الـ <bdi dir=\"ltr\">O(1)</bdi> مش بيكبر مع الـ N خالص، فالـ hashing هو الأسرع مش في النص <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "الـ 20 تقريبًا هي <bdi dir=\"ltr\">log₂ 1,000,000</bdi>، ودي بتاعة الـ simple index بالـ binary search <bdi dir=\"ltr\">O(log N)</bdi>، مش الـ B-tree <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ 6 هي <bdi dir=\"ltr\">log₁₀ 1,000,000</bdi>، يعني استخدمت base 10 بدل الـ <bdi dir=\"ltr\">k = 100</bdi>.",
  "الـ 1 دي حالة الـ hashing <bdi dir=\"ltr\">O(1)</bdi> اللي بيحسب الـ address على طول؛ الـ B-tree لسه بيمشي على الـ levels <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. الحساب:<span class=\"ltr\">1,000,000 = 100³ → log₁₀₀ 1,000,000 = 3</span>"
 ],
 [
  "بالعكس: الـ input هو الـ key والـ output هو الـ address <bdi dir=\"ltr\">(L5, What is hashing?)</bdi>.",
  "صح. الـ <bdi dir=\"ltr\">h(k)</bdi> بتحوّل الـ <b>key</b> لـ <b>address</b> جوه الـ address space اللي اتحدد من الأول <bdi dir=\"ltr\">(L5)</bdi>.",
  "حجم الـ bucket ده خاصية تخزين؛ الـ <bdi dir=\"ltr\">h(k)</bdi> بتطلّع address من الـ key <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ pages بنعدها بالـ B في الـ cost model؛ والـ <bdi dir=\"ltr\">h(k)</bdi> بتروح من key لـ address، مش من page لـ key <bdi dir=\"ltr\">(L4, L5)</bdi>."
 ],
 [
  "غلط بواحد: الـ addresses بتبدأ من 0، فالـ 500 address هم <bdi dir=\"ltr\">0..499</bdi>، زي مثال الـ slide اللي فيه 1000 address يبقوا <bdi dir=\"ltr\">{0, …, 999}</bdi>.",
  "صح. الـ h بتحوّل أي key لـ <bdi dir=\"ltr\">{0, 1, …, 499}</bdi>، وباقي القسمة على 500 أكبر حاجة فيه <bdi dir=\"ltr\">499</bdi>.",
  "الـ <bdi dir=\"ltr\">19936</bdi> ده أكبر باقي لـ <bdi dir=\"ltr\">% 19937</bdi> بتاعة منع الـ overflow؛ وآخر خطوة <bdi dir=\"ltr\">% 500</bdi> بترجّعه لـ <bdi dir=\"ltr\">0..499 (L5)</bdi>.",
  "الـ 1 معناها إن عندنا 2 address بس؛ لكن باقي القسمة على 500 ممكن يبقى أي رقم من 0 لـ 499."
 ],
 [
  "هنا نطيت <bdi dir=\"ltr\">sum % 19937</bdi>:<span class=\"ltr\">23496 % 1000 = 496</span>والـ sum أكبر من 19937، فخطوة الـ prime بتغيّره <bdi dir=\"ltr\">(L5)</bdi>.",
  "هنا نطيت آخر خطوة <bdi dir=\"ltr\">% maxAddress</bdi>، والـ <bdi dir=\"ltr\">3559</bdi> برا الـ address space <bdi dir=\"ltr\">0..999</bdi>.",
  "هنا استخدمت أول pair بس:<span class=\"ltr\">88 × 89 = 7832 ; 7832 % 1000 = 832</span>ولازم تجمع الـ 3 pairs.",
  "صح. الحساب:<span class=\"ltr\">88 × 89 = 7832 ; 3 × 7832 = 23496</span><span class=\"ltr\">23496 % 19937 = 3559 ; 3559 % 1000 = 559</span>"
 ],
 [
  "صح. الحساب:<span class=\"ltr\">45000 % 19937 = 45000 − 39874 = 5126</span><span class=\"ltr\">5126 % 101 = 5126 − 5050 = 76</span>",
  "هنا نطيت خطوة الـ prime:<span class=\"ltr\">45000 % 101 = 55</span>والكورس بيقسم على 19937 الأول <bdi dir=\"ltr\">(L5, Simple hash function)</bdi>.",
  "هنا وقفت بعد <bdi dir=\"ltr\">% 19937</bdi>؛ ولسه محتاج <bdi dir=\"ltr\">% maxAddress</bdi> عشان يطلع address في <bdi dir=\"ltr\">0..100</bdi>.",
  "الـ 50 ده خارج القسمة <bdi dir=\"ltr\">5126 / 101 ≈ 50</bdi>، مش الباقي؛ والـ home address هو الباقي."
 ],
 [
  "القسمة على حجم الـ address space هي <b>آخر</b> خطوة لأنها بتدي الـ home address <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. Step 1 تحويل كل pair من الـ characters لرقم، وStep 2 الـ fold and add مع <bdi dir=\"ltr\">% 19937</bdi> ضد الـ overflow، وStep 3 الباقي هو الـ home address <bdi dir=\"ltr\">(L5)</bdi>.",
  "مينفعش تعمل fold and add للـ characters قبل ما تحولها لأرقام، وآخر خطوة قسمة على حجم الـ address space مش على 19937 <bdi dir=\"ltr\">(L5)</bdi>.",
  "القسمة على الـ prime بتيجي قبل القسمة على الـ address space؛ لو قسمت على 19937 في الآخر ممكن يطلع address برا الـ address space <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "صح. الـ j بتاخد <bdi dir=\"ltr\">0, 2, 4, 6, 8, 10</bdi>، يعني 6 pairs من <bdi dir=\"ltr\">key[j], key[j+1]</bdi> وكل character بيتستخدم مرة واحدة.",
  "لو الخطوة 1 الـ pairs هتتداخل (<bdi dir=\"ltr\">0-1, 1-2, …</bdi>)، وعند <bdi dir=\"ltr\">j = 11</bdi> هتقرا <bdi dir=\"ltr\">key[12]</bdi> اللي بعد آخر الـ array.",
  "الـ <bdi dir=\"ltr\">j = 12</bdi> خطوة زيادة: هتقرا <bdi dir=\"ltr\">key[12]</bdi> و <bdi dir=\"ltr\">key[13]</bdi> وهما برا <bdi dir=\"ltr\">char key[12]</bdi>.",
  "دي بتقف عند <bdi dir=\"ltr\">j = 4</bdi>، فبتدمج أول 6 characters بس (3 pairs) من الـ 12."
 ],
 [
  "صح. الحساب:<span class=\"ltr\">45 mod 7 = 3 ; 52 mod 7 = 3</span>نفس الـ address، فالـ 2 keys بيعملوا collision ويبقوا synonyms.",
  "الحساب:<span class=\"ltr\">49 mod 7 = 0</span>يعني address صفر. كونه من مضاعفات 7 مش فارق؛ اللي بيعمل collision هو تساوي الباقي بس.",
  "الحساب:<span class=\"ltr\">46 mod 7 = 4</span>الـ keys الجيران عادةً بيطلعوا addresses مختلفة، لأن مفيش علاقة واضحة بين الـ key والـ location <bdi dir=\"ltr\">(L5)</bdi>.",
  "الحساب:<span class=\"ltr\">35 mod 7 = 0</span>يعني address صفر مش 3."
 ],
 [
  "الـ 3 دي عدّت كل الـ keys اللي بتروح لـ address 12 (<bdi dir=\"ltr\">12, 25, 38</bdi>)، بس أول واحد، الـ 12، نزل في address فاضي فمش collision.",
  "الـ 25 والـ 38 الاتنين بيخبطوا في address 12 بعد ما الـ 12 اتخزن، يعني 2 collisions مش واحد.",
  "صح. الحساب:<span class=\"ltr\">12 → 12 (empty) ; 25 → 12 (collision)</span><span class=\"ltr\">38 → 12 (collision) ; 40 → 1 (empty)</span>",
  "الـ 12 والـ 25 والـ 38 باقي قسمتهم على 13 هو 12، فالـ collisions بتحصل فعلًا."
 ],
 [
  "غلط، الإجابة الصح False: الـ <b>keys</b> اللي بتعمل collision اسمها synonyms، والـ collision هو الحدث نفسه إن two keys مختلفين ياخدوا نفس الـ address <bdi dir=\"ltr\">(L5, Collisions)</bdi>.",
  "صح. الـ collision هو الحدث (two keys مختلفين اتحولوا لنفس الـ address)، والـ keys نفسهم اسمهم synonyms."
 ],
 [
  "غلط، الإجابة الصح False: المحاضرة بتعرّف الـ bucket إنه unit of storage بتشيل record <b>واحد أو أكتر</b> <bdi dir=\"ltr\">(L5, What is hashing?)</bdi>.",
  "صح. الـ bucket هو unit of storage في الـ hash file بتشيل record واحد أو أكتر."
 ],
 [
  "الـ 1600 هي <bdi dir=\"ltr\">B(D + RC) = 80 × 20</bdi>، يعني scan الـ heap أو الـ sorted. الـ hashed scan بيتضرب في 1.25 لأن الـ buckets مليانة حوالي 80%.",
  "صح. الحساب:<span class=\"ltr\">1.25 × 80 × (10 + 20 × 0.5) = 1.25 × 80 × 20 = 2000 ms</span>",
  "الـ 800 هي <bdi dir=\"ltr\">0.5B(D + RC)</bdi>، يعني الـ heap equality search (نص الملف)؛ والـ scan بيقرا كل الـ pages.",
  "الـ 1010 جاية من:<span class=\"ltr\">1.25 × 80 × 10 + 20 × 0.5</span>يعني جمعت الـ RC مرة واحدة بدل ما تضربه في عدد الـ pages."
 ],
 [
  "الـ 320 هي <bdi dir=\"ltr\">400 × 0.8</bdi>: الضرب في 80% بيصغّر الملف، مع إن الـ buckets اللي مش مليانة محتاجة pages <b>أكتر</b>.",
  "الـ 480 هي <bdi dir=\"ltr\">400 × 1.2</bdi> يعني زودت 20%؛ والمعامل الصح هو <bdi dir=\"ltr\">1 / 0.8 = 1.25</bdi>.",
  "الـ 400 معناها إن الـ buckets مليانة على الآخر؛ لكنها بتبقى حوالي 80% بس، فمحتاج pages أكتر.",
  "صح. الحساب:<span class=\"ltr\">400 / 0.8 = 400 × 1.25 = 500 pages</span>ومن هنا جاية الـ <bdi dir=\"ltr\">1.25B</bdi> في الـ hashed scan."
 ],
 [
  "الـ equality search بيقرا page واحدة:<span class=\"ltr\">H + D + 0.5RC</span>المرجع: <bdi dir=\"ltr\">(L5, Hashed file costs)</bdi>.",
  "الـ insert تكلفته <bdi dir=\"ltr\">search + C + D</bdi>: تلاقي الـ bucket وتضيف الـ record وتكتب الـ page تاني <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. الـ hashing مش بيحافظ على ترتيب الـ keys، فالـ records اللي في الـ range ممكن تبقى في أي bucket ولازم تقرا كل الـ pages:<span class=\"ltr\">1.25B(D + RC)</span>",
  "الـ delete تكلفته <bdi dir=\"ltr\">search + C + D</bdi> زي الـ insert <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "الـ 20.5 هي <bdi dir=\"ltr\">2D + C</bdi>، يعني الـ <b>heap</b> insert (تقرا آخر page وتضيف وتكتبها)؛ لكن الـ hashed insert بيحسب <bdi dir=\"ltr\">h(k)</bdi> الأول ويدوّر في الـ bucket.",
  "الـ 16 دي الـ search بس <bdi dir=\"ltr\">(1 + 10 + 5)</bdi>؛ ناقصها الـ C عشان تضيف الـ record والـ D عشان تكتب الـ page تاني.",
  "صح. الحساب:<span class=\"ltr\">search = 1 + 10 + 0.5 × 20 × 0.5 = 16</span><span class=\"ltr\">insert = 16 + 0.5 + 10 = 26.5 ms</span>",
  "الـ 36.5 جمعت D مرتين بعد الـ search <bdi dir=\"ltr\">(16 + 0.5 + 20)</bdi>؛ الـ page اتقرت خلاص في الـ search، فمحتاج D واحدة بس عشان تكتبها."
 ],
 [
  "صح. تلاقي الـ bucket بتاع الـ record (الـ search)، وتضيفه (الـ C)، وتكتب الـ page تاني (الـ D)، نفس شكل الـ heap delete <bdi dir=\"ltr\">(L4–L5)</bdi>.",
  "ده الـ heap insert <bdi dir=\"ltr\">2D + C</bdi>: الـ heap بيضيف في الآخر، لكن الـ hashed record لازم يروح للـ bucket اللي الـ <bdi dir=\"ltr\">h(k)</bdi> اختاره <bdi dir=\"ltr\">(L4)</bdi>.",
  "ده الـ sorted insert:<span class=\"ltr\">search + 2 × 0.5B(D + RC)</span>المرجع: <bdi dir=\"ltr\">(L4)</bdi>.",
  "الـ scan والـ range search بس هما اللي بيقروا كل الـ pages؛ الـ insert بيروح على bucket واحد على طول <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "الـ 104 هي الـ sorted equality search:<span class=\"ltr\">10 × log₂1024 + 1 × log₂16 = 100 + 4 = 104 ms</span>أرخص من الـ heap بس مش الأرخص.",
  "الـ 13,312 هي الـ heap equality search:<span class=\"ltr\">0.5 × 1024 × (10 + 16) = 13312 ms</span>ودي أغلى واحدة في التلاتة.",
  "الـ 1 دي الـ H بس، يعني وقت حساب الـ hash؛ ناقصها قراية الـ page (الـ D) والتشييك على الـ records (الـ 0.5RC).",
  "صح. الحساب:<span class=\"ltr\">H + D + 0.5RC = 1 + 10 + 0.5 × 16 × 1 = 19 ms</span>قصاد <bdi dir=\"ltr\">104 ms</bdi> للـ sorted و <bdi dir=\"ltr\">13,312 ms</bdi> للـ heap."
 ],
 [
  "الـ binary search على الـ pages ده الـ sorted file <bdi dir=\"ltr\">(D·log₂B)</bdi>؛ الـ hashed file مش بيدوّر في الـ pages خالص <bdi dir=\"ltr\">(L4)</bdi>.",
  "صح. الـ <bdi dir=\"ltr\">h(k)</bdi> بتدي الـ bucket على طول، فبنقرا الـ page دي بس (الـ D) ونشيك على نص الـ records فيها في المتوسط (الـ 0.5RC).",
  "قراية الملف كله دي الـ scan <bdi dir=\"ltr\">1.25B(D + RC)</bdi>، والـ equality search بيتجنبها <bdi dir=\"ltr\">(L5)</bdi>.",
  "الـ hashed file فيه <bdi dir=\"ltr\">1.25B</bdi> page؛ الـ search بس بيروح على واحدة منهم على طول <bdi dir=\"ltr\">(L5)</bdi>."
 ],
 [
  "غلط، الإجابة الصح False: الـ hashing بيبوّظ ترتيب الـ keys، فالـ hashed range search لازم يعدّي على الملف كله <bdi dir=\"ltr\">1.25B(D + RC) (L5)</bdi>.",
  "صح. مفيش ترتيب للـ keys، فالـ records اللي في الـ range ممكن تبقى في أي bucket، ولازم تقرا كل page."
 ],
 [
  "غلط، الإجابة الصح False: الـ search time في الـ hashing <bdi dir=\"ltr\">O(1)</bdi> ومش بيكبر مع الـ N. اللي بيتضاعف مع الـ N هو الـ sequential search <bdi dir=\"ltr\">O(n) (L3, L5)</bdi>.",
  "صح. الـ <bdi dir=\"ltr\">h(k)</bdi> بتحسب الـ address على طول، فالـ search time بيفضل <bdi dir=\"ltr\">O(1)</bdi> مهما كان عدد الـ records."
 ],
 [
  "الـ 1011 جاية من:<span class=\"ltr\">1.25 × 40 × 20 + 1 + 10 = 1011</span>ودي صيغة الـ model answer بتاع Model C اللي بتحط الـ hashed <b>scan</b> مكان الـ search؛ والسؤال هنا طالب الـ equality search.",
  "الـ 16 دي الـ search بس <bdi dir=\"ltr\">(1 + 10 + 5)</bdi>؛ ناقصها مسح الـ record (الـ C) وكتابة الـ page تاني (الـ D).",
  "صح. الحساب:<span class=\"ltr\">search = 1 + 10 + 0.5 × 10 × 1 = 16</span><span class=\"ltr\">delete = 16 + 1 + 10 = 27 ms</span>",
  "الـ 21 هي <bdi dir=\"ltr\">2D + C</bdi>، يعني الـ heap insert مش الـ hashed delete."
 ],
 [
  "الـ hashing عمره ما بيرتب الملف؛ بيوزّع الـ records حسب <bdi dir=\"ltr\">h(k)</bdi> <bdi dir=\"ltr\">(L5)</bdi>.",
  "صح. في الـ heap مفيش ترتيب، فبنضيف في آخر page <bdi dir=\"ltr\">(2D + C)</bdi>. لكن في الـ hashed لازم نحسب <bdi dir=\"ltr\">h(k)</bdi> ونقرا الـ bucket ده (الـ search)، وبعدين <bdi dir=\"ltr\">C + D</bdi>.",
  "ولا formula من الاتنين بتعمل scan للملف وقت الـ insert، والـ heap أصلًا بيسمح بالتكرار <bdi dir=\"ltr\">(L4)</bdi>.",
  "الجدول بيدي تكلفتين مختلفتين: الـ heap <bdi dir=\"ltr\">2D + C</bdi> والـ hashed <bdi dir=\"ltr\">search + C + D (L4–L5)</bdi>."
 ]
]);
// The doctors' index sheet, revision sheet and Quizzes 2, 3 and 5, and their questions filed under Lectures 5 to 7.
AR.fp.exams.push(...[
 {
  "sections": [
   {
    "items": [
     {
      "why": "الـ hashing بيحسب الـ address من الـ key على طول، فبيروح للـ record مباشرة: <bdi dir=\"ltr\">O(1) (L5)</bdi>.",
      "ow": [
       "الـ binary search بيقسم المدى نصين كل مرة: <bdi dir=\"ltr\">O(log₂ N)</bdi>، مش direct.",
       "الـ linear search بيقرا الـ records واحد ورا التاني: <bdi dir=\"ltr\">O(n) (L4)</bdi>.",
       "الـ tree search بينزل في الـ levels: <bdi dir=\"ltr\">O(log_k N) (L7)</bdi>.",
       null
      ]
     },
     {
      "why": "الـ internal (non-leaf) nodes فيها keys و pointers على nodes تانية، وشغلتها توجّه البحث بس (L7).",
      "ow": [
       "الـ leaf nodes فيها الـ data entries و pointers على الـ records، مش على child nodes (L7).",
       "الـ external node اسم تاني للـ leaf، ومالهاش children.",
       "الـ final node مش مصطلح موجود في المحاضرات.",
       null
      ]
     },
     {
      "why": "ده تعريف الـ index entry، يعني الزوج <bdi dir=\"ltr\">(key, reference)</bdi> بتاع المحاضرة (L6).",
      "ow": [
       null,
       "مش مصطلح: الـ hashing بيستخدم <bdi dir=\"ltr\">h(k)</bdi> مش key متخزن ومعاه pointer.",
       "الـ cluster بيوصف ترتيب أو تجميع الـ records، مش صف في الـ index.",
       "مش مصطلح مستخدم في المحاضرات."
      ]
     },
     {
      "why": "وقت البحث بالـ hashing هو <bdi dir=\"ltr\">O(1)</bdi>: حسبة واحدة بتدّيك الـ address مهما كان N (L5).",
      "ow": [
       "الـ linear search بـ <bdi dir=\"ltr\">O(n) (L4)</bdi>.",
       "الـ binary search بـ <bdi dir=\"ltr\">O(log₂ N) (L5)</bdi>.",
       null,
       "الـ B-tree بـ <bdi dir=\"ltr\">O(log_k N) (L5, L7)</bdi>."
      ]
     },
     {
      "why": "الـ hash function بتبعتر الـ records: مفيش علاقة واضحة بين الـ key والمكان (\"randomizing\"، L5).",
      "ow": [
       "الـ consecutive ده الـ sequential file (L4).",
       null,
       "الـ simultaneous كلمة عن الوقت، مش ترتيب الـ records.",
       "الـ line by line طريقة قراية text file، مش طريقة تخزين hash file."
      ]
     },
     {
      "why": "الـ leaves في الـ B+ tree مربوطة في linked list، وده بيخلي الـ sequential access أسرع (L7، ملخص السبورة).",
      "ow": [
       "الـ stack يعني last-in first-out، والـ leaves بتتقرا بترتيب الـ keys.",
       "الـ queue يعني first-in first-out، مش طريقة ربط الـ leaves.",
       null,
       "السبورة كاتباها بالنص:<span class=\"ltr\">\"linked list and all keys reside in the leaf nodes\"</span>"
      ]
     },
     {
      "why": "المحاضرة ذاكرة التلات أنواع دول بالظبط: الـ primary والـ secondary والـ clustering (L6).",
      "ow": [
       "صح بس ده نوع واحد من التلاتة.",
       "صح بس ده نوع واحد من التلاتة.",
       "صح بس ده نوع واحد من التلاتة.",
       null
      ]
     },
     {
      "why": "الـ sparse index فيه entry لكل block (أول record فيه)، فكل item بيشاور على block (L6).",
      "ow": [
       "الـ index كله تبع file واحد، والـ items بتشاور جوه الـ file.",
       "لو بيشاور على كل record يبقى dense index.",
       null,
       "السلايد رقم 9 راسم الأسهم: الـ Ashby والـ Cass والـ Smith كل واحد بيشاور على block."
      ]
     },
     {
      "why": "الـ EOF ده integer constant في stdio.h وقيمته −1، والـ fgetc والـ fscanf بيرجّعوه في آخر الملف (L1).",
      "ow": [
       "الـ 1 عدد طبيعي، زي fread قرت record واحد (L1).",
       "الـ 0 اللي fread بترجّعه لو مقرتش حاجة؛ ده عدد مش EOF (L1).",
       null,
       "الـ NULL هو الـ pointer اللي fopen بترجّعه لو الملف مفتحش (L1)."
      ]
     },
     {
      "why": "الـ fopen بتاخد اسم الملف والـ mode وبترجّع pointer من نوع <bdi dir=\"ltr\">FILE *</bdi>، أو NULL لو فشلت (L1).",
      "ow": [
       null,
       "ناقص الـ mode (L1).",
       "الـ function في C اسمها fopen مش open (L1).",
       "الاسم غلط، ومفيش mode، وبترجّع FILE مش <bdi dir=\"ltr\">FILE * (L1)</bdi>."
      ]
     },
     {
      "why": "الـ fputs بتكتب string (سطر) في الملف: \"put string\" (L1).",
      "ow": [
       "دي الـ fgets (L1).",
       "دي الـ fgetc (L1).",
       "دي الـ fputc (L1).",
       null
      ]
     },
     {
      "why": "دي الإجابة اللي الدكاترة أكدوها لنفس السؤال في Midterm 2026/27. الأربعة موجودين في محاضرة 1، فاختارها لأنها الـ key.",
      "ow": [
       null,
       "الـ <bdi dir=\"ltr\">ios::binary</bdi> بتفتح الملف binary (L1).",
       "الـ <bdi dir=\"ltr\">ios::in</bdi> بتفتح الملف للقراية (L1).",
       "الـ <bdi dir=\"ltr\">ios::ate</bdi> بتفتح الملف وتروح لآخره (L1)."
      ]
     },
     {
      "why": "الـ <bdi dir=\"ltr\">seekg()</bdi> بتحرّك الـ read pointer، والـ <bdi dir=\"ltr\">seekp()</bdi> بتحرّك الـ write pointer (L1, L3).",
      "ow": [
       "مفيش function بالاسم ده في C++.",
       null,
       "مفيش function بالاسم ده في C++.",
       "مفيش function بالاسم ده في C++."
      ]
     },
     {
      "why": "الـ heap file (أو pile) مجموعة records مش مترتبة، متخزنة بترتيب دخولها (L4).",
      "ow": [
       "مش نوع organization في المحاضرات.",
       "في الـ hash file فيه function بتحدد address كل record (L5).",
       null,
       "الاسم الصح هو heap files."
      ]
     },
     {
      "why": "نقرا آخر page (D)، نضيف الـ record (C)، ونكتب الـ page تاني (D) (L4).",
      "ow": [
       "دي الـ insert أو الـ delete في الـ sorted file (L4).",
       "مفيش operation في الجدول بالـ formula دي.",
       "دي الـ scan في الـ hashed file (L4, L5).",
       null
      ]
     },
     {
      "why": "الـ buckets مليانة حوالي 80%، فعدد الـ pages 1.25 مرة أكتر (L5).",
      "ow": [
       "دي الـ insert أو الـ delete في الـ sorted file (L4).",
       "مفيش operation في الجدول بالـ formula دي.",
       null,
       "دي الـ scan في الـ heap أو الـ sorted file (L4)."
      ]
     },
     {
      "why": "الحساب:<span class=\"ltr\">4 × 512 = 2048 bytes</span>والـ 64 مجرد تشتيت (L2).",
      "ow": [
       "دي سعة الـ track:<span class=\"ltr\">64 × 512 = 32768</span>",
       null,
       "هنا قسمت 512 على 4 بدل ما تضرب.",
       "مفيش formula بتطلّع 8 bytes."
      ]
     },
     {
      "why": "الـ tracks بتاعة الـ cylinder فوق بعض بالظبط، فكل الـ heads بتوصلها من غير ما الـ arm يتحرك (L2).",
      "ow": [
       "الـ spindle بيلف طول الوقت، والـ sectors لازم تعدّي تحت الـ heads (L2).",
       null,
       "اللف لسه محتاجينه عشان الـ sectors تيجي تحت الـ heads (L2).",
       "الـ seeking هو حركة الـ arm، يعني نفس الفكرة؛ بس كلام السلايد \"without moving the arm\"، والـ key في الـ midterm هو (b)."
      ]
     },
     {
      "why": "دول الهدفين بتوع الـ file organization (L1).",
      "ow": [
       null,
       "دي من شغل الـ file management (L1).",
       "دي من شغل الـ file management (L1).",
       "دي من شغل الـ file management (L1)."
      ]
     },
     {
      "why": "كل خطوة بننزل level، وكل node ليها لحد m children، فعدد الـ levels بيزيد زي <bdi dir=\"ltr\">log_m N (L5, L7)</bdi>.",
      "ow": [
       "الـ <bdi dir=\"ltr\">O(1)</bdi> ده الـ hashing (L5).",
       null,
       "الـ <bdi dir=\"ltr\">log₂ N</bdi> ده الـ binary search أو الـ binary tree اللي ليها 2 children (L5, L7).",
       "الـ <bdi dir=\"ltr\">O(N)</bdi> ده الـ sequential search (L3)."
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
      "why": "الـ clustered معناه إن ترتيب الـ records زي ترتيب الـ index entries (أو قريب منه)، وبيتسمى كمان primary (L6).",
      "ow": [
       null,
       "مش نوع index في المحاضرة.",
       "مش نوع index في المحاضرة.",
       "الـ nonclustered ترتيبه مختلف عن ترتيب الـ file (L6)."
      ]
     },
     {
      "why": "الـ nonclustered والـ secondary اسمين لنفس الحاجة (L6).",
      "ow": [
       "صح، بس الـ secondary صح كمان، فاختار الاتنين.",
       "صح، بس الـ nonclustered صح كمان، فاختار الاتنين.",
       null,
       "الاسمين صح."
      ]
     },
     {
      "why": "ده تعريف الـ index entry، والـ pointer عبارة عن رقم الـ disk block ومكان جواه (L6).",
      "ow": [
       null,
       "مش مصطلح في الـ indexes.",
       "الـ cluster عن ترتيب الـ data records.",
       "مش مصطلح في الـ indexes."
      ]
     },
     {
      "why": "الـ dense clustering index فيه record لكل search-key value بيشاور على أول data record ليها، والباقي بييجي وراه في الـ file. (السلايد رقم 13 في L6 بيسمي الـ clustering index \"nondense\" لأن فيه entry لكل قيمة مختلفة مش لكل record. لكن في السؤال ده الـ key هو Dense.)",
      "ow": [
       null,
       "الـ sparse فيه entries لبعض القيم بس (L6).",
       "مش نوع index.",
       "مش نوع index."
      ]
     },
     {
      "why": "ده تعريف الـ sparse في المحاضرة: فيه بعض الـ search-key values بس (L6).",
      "ow": [
       "الـ dense فيه entry لكل search-key value (L6).",
       null,
       "مش نوع index.",
       "مش نوع index."
      ]
     },
     {
      "why": "يعني index على الـ index: مستويين أو أكتر اسمهم multilevel index (L6).",
      "ow": [
       "مش نوع index.",
       "ده مستوى واحد مترتب، مش index على index.",
       null,
       "الـ multiple indexes يعني كذا secondary index على keys مختلفة (L6)."
      ]
     },
     {
      "why": "الـ composite يعني الـ search key عبارة عن list من الـ attributes، وتركيب الـ index زي ما هو (L6).",
      "ow": [
       "الـ simple ليه attribute واحد.",
       null,
       "شبهها في المعنى، بس المصطلح الصح composite.",
       "الـ secondary عن الترتيب بالنسبة للـ file، مش عدد الـ attributes."
      ]
     },
     {
      "why": "الـ internal nodes هي اللي بتشاور على nodes تانية (L7).",
      "ow": [
       "الـ leaf nodes بتشاور على الـ data records (L7).",
       "الـ external node هي الـ leaf.",
       "مش مصطلح في الـ trees.",
       null
      ]
     },
     {
      "why": "المصطلح هو bulk loading، وبيحسّن الكفاءة (L6).",
      "ow": [
       "كلمة loading لوحدها مش معناها عدد كبير مرة واحدة.",
       "الفكرة صح بس المصطلح هو bulk loading.",
       null,
       "مش مصطلح."
      ]
     },
     {
      "why": "القيمة جديدة، فبيتعمل entry جديد في مكانه المترتب (L6).",
      "ow": [
       "ده بيحصل لو القيمة موجودة أصلًا والـ entry فيه pointers على كل الـ records.",
       "مفيش records تانية بالقيمة دي أصلًا.",
       null,
       "الاختيار التالت صح."
      ]
     }
    ]
   },
   {
    "items": [
     {
      "why": "كل key من الباقيين ممكن يقع على نفس الـ address باحتمال <bdi dir=\"ltr\">1/m</bdi>، فالمتوقع:<span class=\"ltr\">(n − 1) / m &lt; 1</span>لأن n أصغر من أو يساوي m.",
      "ow": [
       null,
       "صح بس مش دقيق: القيمة دايمًا أقل من 1.",
       "صح بس مش دقيق: القيمة دايمًا أقل من 1.",
       "الحسبة <bdi dir=\"ltr\">(n − 1)/m</bdi> مش بتوصل لده."
      ]
     },
     {
      "why": "الـ hashing بيروح على طول للـ address المحسوب (L5).",
      "ow": [
       "خطوة خطوة:<span class=\"ltr\">O(log₂ N)</span>",
       "واحد ورا التاني:<span class=\"ltr\">O(n)</span>",
       "مستوى ورا مستوى:<span class=\"ltr\">O(log_k N)</span>",
       null
      ]
     },
     {
      "why": "الـ hashing بـ <bdi dir=\"ltr\">O(1) (L5)</bdi>.",
      "ow": [
       "الـ linear بـ <bdi dir=\"ltr\">O(n)</bdi>.",
       "الـ binary بـ <bdi dir=\"ltr\">O(log₂ N)</bdi>.",
       null,
       "الـ tree بـ <bdi dir=\"ltr\">O(log_k N)</bdi>."
      ]
     },
     {
      "why": "الهدف من الـ hashing إن وقت البحث يبقى <bdi dir=\"ltr\">O(1) (L5)</bdi>.",
      "ow": [
       null,
       "أسوأ من إنك تقرا الـ file كله.",
       "ده الـ binary search على index (L5).",
       "دي تكلفة الـ sorting الكويس، مش search."
      ]
     },
     {
      "why": "الحل بالـ linear probing (L5):<span class=\"ltr\">h(1) = 7 mod 7 = 0<br>h(3) = 13 mod 7 = 6<br>h(8) = 28 mod 7 = 0 → 1<br>h(10) = 34 mod 7 = 6 → 0 → 1 → 2</span>",
      "ow": [
       "هنا ضاع 1 و 3: الـ collision عمره ما بيشيل key موجود.",
       null,
       "هنا ضاع 8 و 10: لازم يروحوا أول مكان فاضي.",
       "الترتيب غلط: الـ 8 دخلت الأول فأخدت مكان 1، والـ 10 أخدت مكان 2."
      ]
     },
     {
      "why": "الـ record هيقف عند 2 لو بيته واحد من دول (الباقيين مشغولين فبيلف لحد ما يوصل 2):<span class=\"ltr\">2, 1, 7, 8, 9, 10 → 6 / 10 = 0.6</span>",
      "ow": [
       "ده بيعد البيت رقم 2 بس.",
       null,
       "ده بيعد 1 و 2 بس وناسي الـ wrap around من 7 و 8 و 9 و 10.",
       "ناقص واحد من الستة:<span class=\"ltr\">1, 2, 7, 8, 9, 10</span>"
      ]
     },
     {
      "why": "الـ hash table بيخزن كل value في الـ address المحسوب من الـ key، فهو مبني على أزواج key و value.",
      "ow": [
       null,
       "الـ heap file مجرد records بترتيب الدخول، من غير key يحدد المكان (L4).",
       "الـ heaps مش متنظمة بـ key و value.",
       "الـ skip list عبارة عن linked list مترتبة، ومش في المحاضرات."
      ]
     },
     {
      "why": "المحاضرة بتقول لما 2 keys مختلفين يطلعوا نفس الـ address يبقى فيه collision (L5).",
      "ow": [
       "باقي الداتا ملهاش علاقة؛ الـ collision عن الـ hash value بتاعة الـ keys.",
       "نفس الـ key مرتين ده duplicate مش collision.",
       null,
       "مستحيل: نفس الـ key دايمًا بيدّي نفس الـ address."
      ]
     },
     {
      "why": "لو كلهم ليهم نفس الـ home address، الـ key رقم i محتاج i probes، فالمتوسط حوالي نص n: يعني linear (L5).",
      "ow": [
       null,
       "كل key في بيته: access واحد، <bdi dir=\"ltr\">O(1)</bdi>.",
       "الأرقام الزوجية ممكن تبقى مختلفة، فده لوحده مش معناه بحث طويل.",
       "كل البيوت مختلفة، فكل بحث access واحد."
      ]
     },
     {
      "why": "الـ BFS بيمشي على الـ graph مستوى مستوى. السؤال ده من الـ data structures مش من الـ 7 محاضرات، بس مكتوب في ورقة الـ revision.",
      "ow": [
       "ممكن تمشي على tree بالطريقة دي، بس هي معمولة للـ graphs والـ key هو Graphs.",
       "الـ BFS بيستخدم queue، مش stacks.",
       null,
       "وجود الـ stacks بيخلّيها غلط."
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
      "ans": "الحل:<span class=\"ltr\">60000 / 3600 = 16.67 ms<br>0.5 × 16.67 = 8.3 ms</span>"
     },
     {
      "ans": "الحل:<span class=\"ltr\">20 × 800 × 25 × 512 = 204,800,000 B ≈ 195.3 MB</span>",
      "why": "الـ model answer كاتب \"1.6 GB\". الضرب صح بس الوحدة لأ: الرقم ده 1.6 gigabit مش gigabyte."
     },
     {
      "ans": "الحل:<span class=\"ltr\">one cylinder: 16.67 × 20 = 333.4 ms<br>28 + 8.3 + 333.4 = 369.7 ms<br>disk: 333.4 × 800 = 266,720 ms<br>50 + 8.3 + 266,720 = 266.8 s = 4.4 min</span>",
      "why": "الملاحظة اللي في الـ model answer: القراية متواصلة فالـ average latency بتتحسب مرة واحدة، وبنستخدم الـ average seek للـ cylinder الواحد والـ max seek للـ disk كله."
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
      "ans": "الـ 3 pointers معناهم 2 keys بحد أقصى. نبدأ بـ Fleury و Sundin في node واحدة، وبعدين Bure بيعمل overflow و Fleury بيطلع لفوق، وبعدين Lindros، وبعدين Federov جنب Bure. في الـ B+ tree الـ key اللي بيطلع بيفضل في الـ leaf، وفي الـ B-tree لأ.",
      "why": "الـ model answer راسم الـ B+ tree بس. في الـ B+ tree إضافة Lindros بتقسم الـ leaf. في الـ B-tree الـ Fleury مش في الـ leaf أصلًا، فـ Lindros ليه مكان جنب Sundin."
     },
     {
      "ans": "في الـ B+ tree: الـ leaf بتتقسم و Sundin بيتعمله copy up، والـ root بيعمل overflow فـ Lindros بيتعمله push up والـ tree بتزيد level. في الـ B-tree: الـ node بتتقسم و Sundin بيطلع بس.",
      "why": "الـ B+ tree زادت level لأن الـ root اتقسم، والـ B-tree لسه فيها مكان في الـ root."
     },
     {
      "ans": "في الـ B+ tree: الـ leaf بتاعة Fleury فضيت، فبتستلف Federov من الـ sibling الشمال والـ key في الـ parent بيتغير. في الـ B-tree: الـ Fleury في الـ root، فبنبدله بأكبر key على شماله. وبعد كده الـ model answer بيمسح Federov كمان: merge للـ leaves و merge للـ index و pull down لـ Lindros.",
      "why": "بنجرب الـ redistribution قبل الـ merge."
     },
     {
      "ans": "أسوأ حالة إن كل node فيها الحد الأدنى من الـ children:<span class=\"ltr\">N ≥ 2·(m/2)<sup>d−1</sup><br>d ≤ 1 + log<sub>m/2</sub>(N/2)<br>d ≤ 1 + log<sub>64</sub>(5000) = 3.05 → 3 levels</span>",
      "why": "الـ model answer بيقول ارجع لـ slides 18 و 19 في محاضرة 7. على الآلة الحاسبة:<span class=\"ltr\">ln 5000 / ln 64 = 8.517 / 4.159 = 2.05</span>"
     },
     {
      "ans": "الـ B-tree: الـ data pointers في كل الـ levels، ومفيش keys متكررة بس محتاجة pointers زيادة. الـ B+ tree: الـ data pointers في الـ leaves بس، والـ keys متكررة، والـ leaves في linked list فالـ sequential access أسرع.",
      "why": "من سلايد المقارنة في محاضرة 7 وملخص السبورة."
     }
    ]
   },
   {
    "items": [
     {
      "ans": "الـ 9 بتروح الـ leaf التانية وفيها مكان، فخلاص."
     },
     {
      "ans": "أول leaf مليانة فبتتقسم والـ 3 بيتعملها copy up، وبعدين الـ index page بتعمل overflow والـ 18 بيتعملها push up. التكلفة: 5 page writes و 4 page reads و 2 new pages.",
      "why": "الـ 5 writes هم الـ leaves الاتنين والـ index pages الاتنين والـ root. الـ key مش مفصّل الـ reads: الطريق من الـ root للـ leaf بـ 3، وتفسيرنا للرابعة إنها الـ leaf اللي جنبها عشان الـ link بتاعها."
     },
     {
      "ans": "الـ leaf فضل فيها 10 بس. الـ sibling الشمال عنده زيادة، فبنستلف 6 منه والـ key في الـ parent بيبقى 6."
     },
     {
      "ans": "الـ sibling اليمين على الحد الأدنى، فبنعمل merge ونمسح الـ 18 من الـ parent."
     },
     {
      "ans": "الـ 46 ليها مكان. مسح الـ 52 بيسيب 58 بس، فبنعمل merge مع الـ sibling ونشيل الـ 73. الـ index page بتعمل underflow فبتستلف عن طريق الـ root: الـ 50 بتنزل والـ 40 بتطلع.",
      "why": "ده حلنا: الـ model answer مفيهوش حل الجزء 5. واتأكدنا منه ببرنامج بيطلّع نفس حل الأجزاء من 1 لـ 4."
     },
     {
      "ans": "الـ leaf فضل فيها 99 بس، فبنعمل merge مع اللي على شمالها ونشيل الـ 85، وبعدين الـ index page بتستلف عن طريق الـ root.",
      "why": "ده حلنا: الـ model answer لاغي الجزء ده. واتأكدنا منه ببرنامج بيطلّع نفس حل الأجزاء من 1 لـ 4."
     },
     {
      "ans": "الـ 59 ليها مكان، وبعدين نفس خطوات الجزء 6.",
      "why": "ده حلنا: الـ model answer لاغي الجزء ده. واتأكدنا منه ببرنامج بيطلّع نفس حل الأجزاء من 1 لـ 4."
     },
     {
      "ans": "نمسح 32: merge ونشيل 32. الـ 39 سهلة. الـ 41: merge ونشيل 40. الـ 45 سهلة. الـ 73: merge للـ leaf، والـ index page بقى فيها key واحد والـ sibling على الحد الأدنى، فبنعمل merge للـ index و pull down للـ 50 والـ tree بتقصر level. ممكن تعمل الـ merge مع اليمين أو الشمال والاتنين صح.",
      "why": "ده حلنا: الـ model answer لاغي الجزء ده. واتأكدنا منه ببرنامج بيطلّع نفس حل الأجزاء من 1 لـ 4."
     }
    ]
   }
  ]
 }
]);
AR.fp.lectures[5].quiz.push(...[
 [
  "الـ binary search بيقسم المدى نصين كل مرة: <bdi dir=\"ltr\">O(log₂ N)</bdi>، مش direct.",
  "الـ linear search بيقرا الـ records واحد ورا التاني: <bdi dir=\"ltr\">O(n) (L4)</bdi>.",
  "الـ tree search بينزل في الـ levels: <bdi dir=\"ltr\">O(log_k N) (L7)</bdi>.",
  "صح. الـ hashing بيحسب الـ address من الـ key على طول، فبيروح للـ record مباشرة: <bdi dir=\"ltr\">O(1) (L5)</bdi>."
 ],
 [
  "الـ linear search بـ <bdi dir=\"ltr\">O(n) (L4)</bdi>.",
  "الـ binary search بـ <bdi dir=\"ltr\">O(log₂ N) (L5)</bdi>.",
  "صح. وقت البحث بالـ hashing هو <bdi dir=\"ltr\">O(1)</bdi>: حسبة واحدة بتدّيك الـ address مهما كان N (L5).",
  "الـ B-tree بـ <bdi dir=\"ltr\">O(log_k N) (L5, L7)</bdi>."
 ],
 [
  "الـ consecutive ده الـ sequential file (L4).",
  "صح. الـ hash function بتبعتر الـ records: مفيش علاقة واضحة بين الـ key والمكان (\"randomizing\"، L5).",
  "الـ simultaneous كلمة عن الوقت، مش ترتيب الـ records.",
  "الـ line by line طريقة قراية text file، مش طريقة تخزين hash file."
 ],
 [
  "صح. كل key من الباقيين ممكن يقع على نفس الـ address باحتمال <bdi dir=\"ltr\">1/m</bdi>، فالمتوقع:<span class=\"ltr\">(n − 1) / m &lt; 1</span>لأن n أصغر من أو يساوي m.",
  "صح بس مش دقيق: القيمة دايمًا أقل من 1.",
  "صح بس مش دقيق: القيمة دايمًا أقل من 1.",
  "الحسبة <bdi dir=\"ltr\">(n − 1)/m</bdi> مش بتوصل لده."
 ],
 [
  "صح. الهدف من الـ hashing إن وقت البحث يبقى <bdi dir=\"ltr\">O(1) (L5)</bdi>.",
  "أسوأ من إنك تقرا الـ file كله.",
  "ده الـ binary search على index (L5).",
  "دي تكلفة الـ sorting الكويس، مش search."
 ],
 [
  "هنا ضاع 1 و 3: الـ collision عمره ما بيشيل key موجود.",
  "صح. الحل بالـ linear probing (L5):<span class=\"ltr\">h(1) = 7 mod 7 = 0<br>h(3) = 13 mod 7 = 6<br>h(8) = 28 mod 7 = 0 → 1<br>h(10) = 34 mod 7 = 6 → 0 → 1 → 2</span>",
  "هنا ضاع 8 و 10: لازم يروحوا أول مكان فاضي.",
  "الترتيب غلط: الـ 8 دخلت الأول فأخدت مكان 1، والـ 10 أخدت مكان 2."
 ],
 [
  "ده بيعد البيت رقم 2 بس.",
  "صح. الـ record هيقف عند 2 لو بيته واحد من دول (الباقيين مشغولين فبيلف لحد ما يوصل 2):<span class=\"ltr\">2, 1, 7, 8, 9, 10 → 6 / 10 = 0.6</span>",
  "ده بيعد 1 و 2 بس وناسي الـ wrap around من 7 و 8 و 9 و 10.",
  "ناقص واحد من الستة:<span class=\"ltr\">1, 2, 7, 8, 9, 10</span>"
 ],
 [
  "صح. الـ hash table بيخزن كل value في الـ address المحسوب من الـ key، فهو مبني على أزواج key و value.",
  "الـ heap file مجرد records بترتيب الدخول، من غير key يحدد المكان (L4).",
  "الـ heaps مش متنظمة بـ key و value.",
  "الـ skip list عبارة عن linked list مترتبة، ومش في المحاضرات."
 ],
 [
  "باقي الداتا ملهاش علاقة؛ الـ collision عن الـ hash value بتاعة الـ keys.",
  "نفس الـ key مرتين ده duplicate مش collision.",
  "صح. المحاضرة بتقول لما 2 keys مختلفين يطلعوا نفس الـ address يبقى فيه collision (L5).",
  "مستحيل: نفس الـ key دايمًا بيدّي نفس الـ address."
 ],
 [
  "صح. لو كلهم ليهم نفس الـ home address، الـ key رقم i محتاج i probes، فالمتوسط حوالي نص n: يعني linear (L5).",
  "كل key في بيته: access واحد، <bdi dir=\"ltr\">O(1)</bdi>.",
  "الأرقام الزوجية ممكن تبقى مختلفة، فده لوحده مش معناه بحث طويل.",
  "كل البيوت مختلفة، فكل بحث access واحد."
 ]
]);
AR.fp.lectures[6].quiz.push(...[
 [
  "صح. ده تعريف الـ index entry، يعني الزوج <bdi dir=\"ltr\">(key, reference)</bdi> بتاع المحاضرة (L6).",
  "مش مصطلح: الـ hashing بيستخدم <bdi dir=\"ltr\">h(k)</bdi> مش key متخزن ومعاه pointer.",
  "الـ cluster بيوصف ترتيب أو تجميع الـ records، مش صف في الـ index.",
  "مش مصطلح مستخدم في المحاضرات."
 ],
 [
  "صح بس ده نوع واحد من التلاتة.",
  "صح بس ده نوع واحد من التلاتة.",
  "صح بس ده نوع واحد من التلاتة.",
  "صح. المحاضرة ذاكرة التلات أنواع دول بالظبط: الـ primary والـ secondary والـ clustering (L6)."
 ],
 [
  "الـ index كله تبع file واحد، والـ items بتشاور جوه الـ file.",
  "لو بيشاور على كل record يبقى dense index.",
  "صح. الـ sparse index فيه entry لكل block (أول record فيه)، فكل item بيشاور على block (L6).",
  "السلايد رقم 9 راسم الأسهم: الـ Ashby والـ Cass والـ Smith كل واحد بيشاور على block."
 ],
 [
  "صح. الـ clustered معناه إن ترتيب الـ records زي ترتيب الـ index entries (أو قريب منه)، وبيتسمى كمان primary (L6).",
  "مش نوع index في المحاضرة.",
  "مش نوع index في المحاضرة.",
  "الـ nonclustered ترتيبه مختلف عن ترتيب الـ file (L6)."
 ],
 [
  "صح، بس الـ secondary صح كمان، فاختار الاتنين.",
  "صح، بس الـ nonclustered صح كمان، فاختار الاتنين.",
  "صح. الـ nonclustered والـ secondary اسمين لنفس الحاجة (L6).",
  "الاسمين صح."
 ],
 [
  "صح. الـ dense clustering index فيه record لكل search-key value بيشاور على أول data record ليها، والباقي بييجي وراه في الـ file. (السلايد رقم 13 في L6 بيسمي الـ clustering index \"nondense\" لأن فيه entry لكل قيمة مختلفة مش لكل record. لكن في السؤال ده الـ key هو Dense.)",
  "الـ sparse فيه entries لبعض القيم بس (L6).",
  "مش نوع index.",
  "مش نوع index."
 ],
 [
  "الـ dense فيه entry لكل search-key value (L6).",
  "صح. ده تعريف الـ sparse في المحاضرة: فيه بعض الـ search-key values بس (L6).",
  "مش نوع index.",
  "مش نوع index."
 ],
 [
  "مش نوع index.",
  "ده مستوى واحد مترتب، مش index على index.",
  "صح. يعني index على الـ index: مستويين أو أكتر اسمهم multilevel index (L6).",
  "الـ multiple indexes يعني كذا secondary index على keys مختلفة (L6)."
 ],
 [
  "الـ simple ليه attribute واحد.",
  "صح. الـ composite يعني الـ search key عبارة عن list من الـ attributes، وتركيب الـ index زي ما هو (L6).",
  "شبهها في المعنى، بس المصطلح الصح composite.",
  "الـ secondary عن الترتيب بالنسبة للـ file، مش عدد الـ attributes."
 ],
 [
  "كلمة loading لوحدها مش معناها عدد كبير مرة واحدة.",
  "الفكرة صح بس المصطلح هو bulk loading.",
  "صح. المصطلح هو bulk loading، وبيحسّن الكفاءة (L6).",
  "مش مصطلح."
 ],
 [
  "ده بيحصل لو القيمة موجودة أصلًا والـ entry فيه pointers على كل الـ records.",
  "مفيش records تانية بالقيمة دي أصلًا.",
  "صح. القيمة جديدة، فبيتعمل entry جديد في مكانه المترتب (L6).",
  "الاختيار التالت صح."
 ]
]);
AR.fp.lectures[7].quiz.push(...[
 [
  "الـ leaf nodes فيها الـ data entries و pointers على الـ records، مش على child nodes (L7).",
  "الـ external node اسم تاني للـ leaf، ومالهاش children.",
  "الـ final node مش مصطلح موجود في المحاضرات.",
  "صح. الـ internal (non-leaf) nodes فيها keys و pointers على nodes تانية، وشغلتها توجّه البحث بس (L7)."
 ],
 [
  "الـ stack يعني last-in first-out، والـ leaves بتتقرا بترتيب الـ keys.",
  "الـ queue يعني first-in first-out، مش طريقة ربط الـ leaves.",
  "صح. الـ leaves في الـ B+ tree مربوطة في linked list، وده بيخلي الـ sequential access أسرع (L7، ملخص السبورة).",
  "السبورة كاتباها بالنص:<span class=\"ltr\">\"linked list and all keys reside in the leaf nodes\"</span>"
 ],
 [
  "الـ <bdi dir=\"ltr\">O(1)</bdi> ده الـ hashing (L5).",
  "صح. كل خطوة بننزل level، وكل node ليها لحد m children، فعدد الـ levels بيزيد زي <bdi dir=\"ltr\">log_m N (L5, L7)</bdi>.",
  "الـ <bdi dir=\"ltr\">log₂ N</bdi> ده الـ binary search أو الـ binary tree اللي ليها 2 children (L5, L7).",
  "الـ <bdi dir=\"ltr\">O(N)</bdi> ده الـ sequential search (L3)."
 ]
]);
AR.fp.lectures[5].extra.push(...[
 [
  "هنا نسيت الـ mod على 19937.",
  "صح. الحساب (ده DEAN في السلايدز):<span class=\"ltr\">23143 mod 19937 = 3206<br>3206 mod 101 = 75</span>",
  "هنا وقفت بعد أول mod، وناقص الـ mod على 101.",
  "ده خارج القسمة على 101، مش الباقي."
 ],
 [
  "صح. الحساب:<span class=\"ltr\">600 / (2 × 400) = 75%</span>والـ overflow area لازمة لما الـ density تعدّي 1.",
  "هنا نسيت حجم الـ bucket:<span class=\"ltr\">600 / 400</span>",
  "الـ density صح بس هي أقل من 1.",
  "هنا قلبت القسمة."
 ],
 [
  "دول أول رقمين.",
  "دول آخر رقمين.",
  "صح. بناخد الرقمين اللي في النص:<span class=\"ltr\">10 | 04 | 89 → 04</span>",
  "دول مش النص: الرقم التالت والرابع هم 0 و 4."
 ],
 [
  "هنا نسيت تحويل الـ base.",
  "صح. الحساب:<span class=\"ltr\">200 = 1×121 + 7×11 + 2 = (172)₁₁<br>172 mod 99 = 73</span>",
  "الباقي الصح:<span class=\"ltr\">172 − 99 = 73</span>",
  "ده الرقم بـ base 11، وناقص القسمة على 99."
 ],
 [
  "الـ table من 0 لـ 9، وبعد الـ 9 بييجي 0.",
  "صح. الـ 8 مشغول والـ 9 مشغول، وبعدين بنلف للـ 0 وهو فاضي:<span class=\"ltr\">8 → 9 → 0 : 3 accesses</span>",
  "لازم تعد الـ home address كمان.",
  "الـ probing بيمشي لقدام مش لورا."
 ],
 [
  "صح. الحساب:<span class=\"ltr\">15 / 6 = 2.5</span>ده مثال الـ progressive overflow في السلايدز.",
  "المجموع 15 مش 18.",
  "ده أطول بحث مش المتوسط.",
  "ده نفس الـ file بالـ chained:<span class=\"ltr\">10 / 6 ≈ 1.7</span>"
 ],
 [
  "الـ collisions لسه موجودة، البحث بس اللي قصر.",
  "صح. السلايد بيقولها بالنص: الـ records في نفس الأماكن، بس البحث بيزور الـ synonyms بتوعه بس.",
  "الـ hashing عمره ما بيحافظ على الترتيب.",
  "لسه محتاجين <bdi dir=\"ltr\">h(k)</bdi> عشان الـ home address."
 ]
]);
AR.fp.lectures[6].extra.push(...[
 [
  "الاتنين معكوسين.",
  "الـ secondary محتاج entry لكل record.",
  "صح. الـ primary: entry لكل block. والـ secondary: entry لكل record.",
  "الـ primary محتاج entry لكل block بس."
 ],
 [
  "هنا نسيت الـ pointer.",
  "صح. الحساب:<span class=\"ltr\">12 + 4 = 16 B<br>⌊1024 / 16⌋ = 64</span>",
  "هنا استخدمت الـ pointer بس.",
  "دي حجم الـ entry بالـ bytes."
 ],
 [
  "هنا نسيت الـ access بتاع الـ data file.",
  "صح. الحساب:<span class=\"ltr\">⌈log₂ 100⌉ + 1 = 7 + 1 = 8</span>",
  "ده linear search في الـ index.",
  "ده كأنك بتقرا الـ index كله."
 ],
 [
  "ده binary search، ومحتاج الـ file يبقى مترتب على الـ field ده.",
  "دي أسوأ حالة، مش المتوسط.",
  "صح. الـ file مش مترتب على الـ field ده، فبيبقى linear search:<span class=\"ltr\">b / 2 = 2000</span>",
  "ده direct access أو hashing."
 ],
 [
  "بالعكس، عادةً أصغر بكتير من الـ dense.",
  "صح. الـ sparse بينط قيم، فلازم الـ file يبقى مترتب بالـ key بتاعه، والـ file ليه ترتيب واحد بس.",
  "الـ entries بتاعته بتشاور على blocks.",
  "ده وصف الـ dense."
 ],
 [
  "الـ primary لازم قيمة مختلفة لكل record.",
  "صح. الـ file مترتب والـ field مش key يبقى clustering index: entry لكل قيمة مختلفة بيشاور على أول block فيه القيمة.",
  "الـ secondary على field مش هو اللي مرتب الـ file.",
  "الـ clustering index من النوع nondense."
 ],
 [
  "ده يكفي بس لو الـ key متغيرش والحجم زي ما هو.",
  "صح. الـ entry لازم يروح مكانه المترتب الجديد، فبنمسح القديم ونضيف الجديد.",
  "فيه entry واحد بس غلط، مش الـ index كله.",
  "الـ index لازم دايمًا يعكس الـ data file."
 ],
 [
  "الاتنين معكوسين.",
  "صح. الـ index هو اللي بيعمل الترتيب، فالـ data file مش لازم يترتب: بنحفظ الـ byte offset وبنزق الـ entries في الـ index.",
  "كده الـ index ملوش لازمة.",
  "كده الـ index مش هيبقى مترتب والـ binary search هيفشل."
 ],
 [
  "ده الـ inverted file.",
  "صح. باقي الـ records بنوصلها من الـ links اللي جواها، فطول الـ entry ثابت.",
  "الـ entry فيه قيمة الـ key و references، مش fields تانية.",
  "الطول موجود، بس من غير pointer مش هنلاقي الـ records."
 ],
 [
  "السلايدز بتقول إن الـ inverted أحسن في الـ query response.",
  "صح. الـ entry في الـ inverted بيكبر مع عدد الـ records، وفي الـ multi-list دايمًا قيمة وطول و pointer واحد.",
  "الـ multi-list بس اللي كده.",
  "الـ inversion index مترتب، فينفع binary search."
 ]
]);
AR.fp.lectures[7].extra.push(...[
 [
  "ده الـ B+ tree.",
  "صح. الـ ISAM ثابتة: مستوى الـ leaves بس اللي بيتغير، فالـ entry بيروح overflow page.",
  "الـ index اللي فوق مبيتغيرش في الـ ISAM.",
  "الـ overflow pages معمولة للحالة دي بالظبط."
 ],
 [
  "الـ index pages مبتتغيرش مع المسح.",
  "صح. بعد المسح ممكن قيم تفضل في الـ index وهي مش في الـ leaves، ودي مش مشكلة.",
  "الـ overflow pages للإضافة مش للمسح.",
  "الـ ISAM عمرها ما بتعمل merge."
 ],
 [
  "التقريب بيبقى لفوق.",
  "صح. الحد الأقصى m والحد الأدنى:<span class=\"ltr\">⌈7 / 2⌉ = ⌈3.5⌉ = 4</span>",
  "دي أعداد الـ keys، مش الـ children.",
  "دي قاعدة الـ order d."
 ],
 [
  "هنا الـ 25 اختفت من الـ leaves، وده تقسيم الـ B-tree.",
  "صح. بالترتيب:<span class=\"ltr\">10 20 25 30 40</span>الـ middle key هو 25، بيروح الـ leaf اليمين وبيتعمله copy up.",
  "الـ middle key بيتحط في L2 اللي هي اليمين.",
  "التوزيع لازم يبقى بالتساوي."
 ],
 [
  "صح. في الـ B-tree الـ middle key بيتنقل لفوق ومبيتكررش.",
  "ده الـ B+ tree: الـ 25 متكررة في الـ leaf.",
  "الـ middle key هو 25 مش 30.",
  "الـ middle key هو 25 مش 20."
 ],
 [
  "ده الـ leaf split.",
  "صح. الـ copy up للـ leaves (لأن الـ data entries لازم تفضل هناك)، والـ push up للـ index nodes.",
  "لسه محتاجينه كفاصل في الـ parent.",
  "في الـ split الـ keys بتطلع لفوق."
 ],
 [
  "كده الـ sibling هو اللي هيعمل underflow.",
  "صح. الـ sibling على الحد الأدنى فمينفعش يسلّف: نعمل merge وتبقى leaf واحدة فيها 3 entries.",
  "الحد الأدنى هنا 2 entries.",
  "الـ overflow pages بتاعة الـ ISAM."
 ],
 [
  "الـ redistribution عدد الـ pages فيه ثابت.",
  "صح. الـ merge ممكن يطلع لحد الـ root، ولما يفضى الارتفاع بيقل level.",
  "لما الـ root يتقسم الارتفاع بيزيد.",
  "دي الـ ISAM، وارتفاعها مبيتغيرش."
 ],
 [
  "ناقص الـ 1 اللي في أول القانون.",
  "صح. الحساب:<span class=\"ltr\">d ≤ 1 + log<sub>100</sub>(20000 / 2) = 1 + 2 = 3</span>",
  "الحد الأقصى 3.",
  "دي الـ base، مش العمق."
 ],
 [
  "صح في الاتنين.",
  "صح. في الـ B+ tree كل الـ pointers للداتا في الـ leaves بس.",
  "صح في الاتنين.",
  "صح في الاتنين."
 ],
 [
  "الـ n pointers بيفصلوا بين n − 1 values.",
  "صح. مع n pointers الـ node بتشيل بحد أقصى:<span class=\"ltr\">n − 1 = 3 − 1 = 2</span>",
  "دي محتاجة 5 pointers.",
  "ده الحد الأدنى هنا."
 ]
]);
