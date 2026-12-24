// Introduction to Database: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.db = {
 "id": "db",
 "name": "Introduction to Database",
 "short": "Database",
 "code": "CS123",
 "by": "Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
 "lectures": [
  {
   "n": 1,
   "title": "Chapter 1: Databases and Database Users",
   "notes": [
    {
     "h": "Where databases are used",
     "pts": [
      "You meet a database many times a day: bank deposits, hotel and airline reservations, a library catalog, online shopping, and the supermarket stock.",
      "The table gives the five kinds of applications on the slides. Learn the pair: <b>kind</b> and <b>what it stores or does</b>."
     ],
     "table": [
      [
       "Kind of application",
       "What it stores or does"
      ],
      [
       "Traditional database applications",
       "Store textual or numeric data"
      ],
      [
       "Multimedia databases",
       "Store images, audio clips, and video streams digitally"
      ],
      [
       "Geographic information systems (GIS)",
       "Store and analyze maps, weather data, and satellite images"
      ],
      [
       "Data warehouses and online analytical processing (OLAP) systems",
       "Extract and analyze useful business information from very large databases; support decision making"
      ],
      [
       "Real-time and active database technology",
       "Control industrial and manufacturing processes"
      ]
     ]
    },
    {
     "h": "What is a database?",
     "pts": [
      "<b>Database:</b> a collection of <b>related data</b>. <b>Data</b> means known facts that can be recorded and that have implicit meaning (example: the names, phone numbers and addresses of the people you know).",
      "<b>Three properties of a database:</b><br>(1) It <b>represents some aspect of the real world</b>, called the <b>miniworld</b> or <b>Universe of Discourse (UoD)</b>. Changes in the miniworld are reflected in the database.<br>(2) It is a <b>logically coherent collection of data with inherent meaning</b>. A random assortment of data is not a database.<br>(3) It is <b>designed, built and populated for a specific purpose</b>, for an intended group of users.",
      "<b>Example of a large commercial database: Amazon.com.</b> The course book gives: over 20 million items (books, CDs, videos, games and others), over 2 terabytes, stored on 200 computers (servers), about 15 million visitors a day, and about 100 people who keep it up to date.",
      "<b>A database can be of any size</b>, and it can be manual (a library card catalog) or computerized. Book example of size: 100 million taxpayers × 5 forms × 400 characters = 2 × 10<sup>11</sup> bytes; keeping four years of returns makes 8 × 10<sup>11</sup> bytes = 800 gigabytes.",
      "<b>Lab 1, field and record.</b> <b>Field:</b> the smallest unit of information in a database, a collection of related characters (numeric or alphabetic) that defines a characteristic of an entity. A field holds the <b>same type</b> of data. <b>Record:</b> a collection of related (logically connected) fields, so it holds <b>different types</b> of data. In a table a field is a column (id, name, address, email, age) and a record is a row.",
      "<b>Lab 1, four types of databases:</b> relational, hierarchical, network, and object-oriented database systems. A relational (SQL) database is a collection of structured tables: each row is a data entity and each column defines a specific information field.",
      "<b>Lab 1, the purpose of a database:</b> easy access, fast queries, less room for error, multiple users at the same time, and flexibility (each team sees the data it needs)."
     ]
    },
    {
     "h": "The DBMS and what it does",
     "pts": [
      "<b>Database management system (DBMS):</b> a <b>collection of programs</b> that <b>enables users to create and maintain a database</b>. It is general-purpose software: the same DBMS can serve a university, a bank or a company.",
      "<b>Defining</b> a database: specify the <b>data types, structures, and constraints</b> of the data to be stored.",
      "<b>Constructing</b> a database: the process of <b>storing the data</b> on some storage medium that is controlled by the DBMS (this one is in the course book).",
      "<b>Manipulating</b> a database: <b>query and update</b> the database, and <b>generate reports</b>.",
      "<b>Sharing</b> a database: allow <b>multiple users and programs</b> to access the database <b>simultaneously</b>.",
      "<b>Meta-data:</b> the <b>database definition or descriptive information</b>. It is stored by the DBMS in the form of a database <b>catalog</b> or <b>dictionary</b>. In short: data about the data, such as the name and type of each column.",
      "<b>Application program:</b> accesses the database by <b>sending queries to the DBMS</b>. <b>Query:</b> causes some data to be <b>retrieved</b>. <b>Transaction:</b> may cause some data to be <b>read</b> and some data to be <b>written</b> into the database.",
      "<b>Database system = the database + the DBMS software.</b> Figure 1.1 (slide 9), from top to bottom: users/programmers → application programs/queries → DBMS software (software to process queries/programs, then software to access stored data) → two stores: the <b>stored database definition (meta-data)</b> and the <b>stored database</b>."
     ],
     "fig": [
      "db-figure11"
     ],
     "figAt": {
      "db-figure11": 7
     },
     "figH": {
      "db-figure11": "Figure 1.1: follow one query down and back"
     }
    },
    {
     "h": "Protecting and maintaining the database",
     "pts": [
      "Protection includes <b>two kinds</b>. Asked in two midterms, so learn the exact words in the table.",
      "<b>How to tell them apart:</b> system protection guards against <b>failures</b>; security protection guards against <b>people</b> without permission.",
      "<b>Maintaining the database system:</b> allow the system to <b>evolve as requirements change over time</b>. A large database can live for many years."
     ],
     "table": [
      [
       "",
       "System protection",
       "Security protection"
      ],
      [
       "Protects against",
       "Hardware or software malfunction (or crashes)",
       "Unauthorized or malicious access"
      ],
      [
       "Example",
       "The power fails in the middle of an update",
       "A student tries to change a grade"
      ],
      [
       "What helps",
       "Backup and recovery subsystem",
       "Security and authorization subsystem: accounts, passwords, privileges"
      ]
     ]
    },
    {
     "h": "The UNIVERSITY example: five files",
     "pts": [
      "The UNIVERSITY database keeps information about <b>students, courses, and grades</b>. It is organized as <b>five files</b>, and each file stores data records of the same type: <b>STUDENT, COURSE, SECTION, GRADE_REPORT, PREREQUISITE</b>. The table shows the sample data of the course book (Figure 1.2).",
      "<b>To define it</b>, specify the structure of the records of each file by giving a <b>data type for each data element</b>: string of alphabetic characters (Name), integer (Class), and so on. Class uses codes: 1 freshman, 2 sophomore, 3 junior, 4 senior, 5 graduate student.",
      "<b>To construct it</b>, store data to represent each student, course, section, grade report, and prerequisite as a <b>record in the appropriate file</b>.",
      "<b>Relationships among the records:</b> the record of Smith (number 17) is related to <b>two</b> GRADE_REPORT records, and Brown (number 8) to <b>four</b>. Each PREREQUISITE record relates <b>two courses</b>: the course and the one that must be taken before it."
     ],
     "table": [
      [
       "File",
       "Fields",
       "Records"
      ],
      [
       "STUDENT",
       "Name, Student_number, Class, Major",
       "Smith, 17, 1, CS<br>Brown, 8, 2, CS"
      ],
      [
       "COURSE",
       "Course_name, Course_number, Credit_hours, Department",
       "Intro to Computer Science, CS1310, 4, CS<br>Data Structures, CS3320, 4, CS<br>Discrete Mathematics, MATH2410, 3, MATH<br>Database, CS3380, 3, CS"
      ],
      [
       "SECTION",
       "Section_identifier, Course_number, Semester, Year, Instructor",
       "85, MATH2410, Fall, 07, King<br>92, CS1310, Fall, 07, Anderson<br>102, CS3320, Spring, 08, Knuth<br>112, MATH2410, Fall, 08, Chang<br>119, CS1310, Fall, 08, Anderson<br>135, CS3380, Fall, 08, Stone"
      ],
      [
       "GRADE_REPORT",
       "Student_number, Section_identifier, Grade",
       "17, 112, B<br>17, 119, C<br>8, 85, A<br>8, 92, A<br>8, 102, B<br>8, 135, A"
      ],
      [
       "PREREQUISITE",
       "Course_number, Prerequisite_number",
       "CS3380, CS3320<br>CS3380, MATH2410<br>CS3320, CS1310"
      ]
     ]
    },
    {
     "h": "Working with UNIVERSITY: queries and updates",
     "pts": [
      "<b>Manipulation involves querying and updating.</b> A query only reads; an update changes the stored data.",
      "<b>Query 1: retrieve the transcript</b> (all courses and grades of a student). Smith: number 17 → sections 112 and 119 → MATH2410 grade B, CS1310 grade C.",
      "<b>Query 2: list the names of students who took the section of the Database course offered in fall 2008 and their grades in that section.</b> Steps: Database is CS3380 (COURSE) → its fall 08 section is 135 (SECTION) → section 135 has student 8 with grade A (GRADE_REPORT) → student 8 is Brown (STUDENT). Answer: <b>Brown, A</b>.",
      "<b>Query 3: list the prerequisites of the Database course.</b> CS3380 appears twice in PREREQUISITE: <b>CS3320 (Data Structures)</b> and <b>MATH2410 (Discrete Mathematics)</b>.",
      "<b>Examples of updates:</b> (1) change the class of Smith to sophomore (Class 1 → 2); (2) create a new section for the Database course for this semester (new SECTION record); (3) enter a grade of A for Smith in the Database section of last semester (GRADE_REPORT).",
      "These sentences are informal. They must be written <b>precisely in the query language of the DBMS</b> (SQL, Lectures 5 and 6) before they can be processed."
     ],
     "fig": [
      "db-query-trace"
     ],
     "figAt": {
      "db-query-trace": 3
     },
     "figH": {
      "db-query-trace": "Three queries, from file to file"
     }
    },
    {
     "h": "Phases for designing a database",
     "pts": [
      "<b>The most asked question of this lecture</b> (five papers). Learn the <b>four phases in order</b>: requirements specification and analysis → conceptual design → logical design → physical design.",
      "<b>(1) Requirements specification and analysis:</b> find out what the users need and document it in detail.",
      "<b>(2) Conceptual design:</b> build the <b>conceptual representation</b> of the database, which includes <b>identification of the important entities and relationships (what?)</b>. It does <b>not</b> include details of how data is stored or how operations are implemented. The result is the <b>ER diagram</b>.",
      "<b>(3) Logical design:</b> <b>translate</b> the conceptual representation to the <b>logical structure</b> of the database, which includes <b>designing the relations</b> (tables). The result is the <b>schema</b>.",
      "<b>(4) Physical design:</b> allow the designer to decide <b>how</b> the logical structure is to be <b>physically implemented on the target DBMS</b> (specifications for storing and accessing the data).",
      "After the phases, the database is implemented, filled with actual data, and maintained to reflect the miniworld.",
      "<b>Common mistake:</b> mixing (2) and (3). Entities and relationships belong to conceptual design; relations (tables) belong to logical design."
     ],
     "table": [
      [
       "Phase",
       "Question it answers",
       "Result"
      ],
      [
       "Requirements specification and analysis",
       "What do the users need?",
       "Documented requirements"
      ],
      [
       "Conceptual design",
       "What entities and relationships?",
       "ER diagram"
      ],
      [
       "Logical design",
       "Which relations (tables)?",
       "Schema"
      ],
      [
       "Physical design",
       "How is it implemented on the target DBMS?",
       "Storage and access choices"
      ]
     ],
     "fig": [
      "db-design-phases"
     ],
     "figAt": {
      "db-design-phases": 4
     },
     "figH": {
      "db-design-phases": "One wish through the four phases"
     }
    },
    {
     "h": "The database approach and data abstraction",
     "pts": [
      "<b>File processing (the older way):</b> each user group defines its own files inside its own programs. This repeats data, wastes storage space and duplicates effort. <b>Database approach:</b> one repository; data is defined <b>once</b> and then accessed by many users.",
      "<b>Four main characteristics of the database approach (book):</b> (1) self-describing nature of a database system; (2) insulation between programs and data, and data abstraction; (3) support of multiple views of the data; (4) sharing of data and multiuser transaction processing.",
      "<b>Self-describing:</b> the system contains the database <b>and</b> a complete definition of its structure and constraints (the meta-data in the catalog). Example of catalog rows: Name, Character(30), belongs to STUDENT; Class, Integer(1), belongs to STUDENT.",
      "<b>Data abstraction:</b> the characteristic that allows <b>program-data independence</b> and <b>program-operation independence</b>.",
      "<b>Program-data independence:</b> the structure of the files is stored in the catalog, separately from the programs. Example: to add Birth_date to STUDENT, change only the description in the catalog; <b>no programs are changed</b>.",
      "<b>Program-operation independence:</b> programs call an operation by its name and arguments (its <b>interface</b>), regardless of how it is <b>implemented</b>. Example: CALCULATE_GPA.",
      "<b>Conceptual representation of data:</b> does not include details of how data is stored or how operations are implemented. <b>Data model:</b> a type of data abstraction used to provide this conceptual representation.",
      "<b>Three levels of abstraction (study guide):</b> <b>physical</b> = how data is stored; <b>logical</b> = what data is stored and its relationships; <b>view</b> = the tailored subset a user sees. Lecture 2 names them internal, conceptual and external."
     ],
     "fig": [
      "db-file-chaos"
     ],
     "figAt": {
      "db-file-chaos": 0
     },
     "figH": {
      "db-file-chaos": "Three files against one database"
     }
    },
    {
     "h": "Support of multiple views of the data",
     "pts": [
      "<b>View:</b> a <b>subset of the database</b>; or it contains <b>virtual data</b> that is <b>derived from the database files but is not explicitly stored</b>.",
      "<b>Multiuser DBMS:</b> its users have a <b>variety of distinct applications</b>, so it <b>must provide facilities for defining multiple views</b>.",
      "<b>Example 1, the TRANSCRIPT view</b> (Figure 1.5a) for a user who prints transcripts: Student_name, Course_number, Grade, Semester, Year, Section_id. It is derived from STUDENT, GRADE_REPORT and SECTION.",
      "<b>Example 2, the COURSE_PREREQUISITES view</b> (Figure 1.5b) for a user who checks registrations: Database CS3380 → CS3320, MATH2410; Data Structures CS3320 → CS1310."
     ],
     "fig": [
      "db-views"
     ],
     "figAt": {
      "db-views": 3
     },
     "figH": {
      "db-views": "A view is derived, not stored"
     }
    },
    {
     "h": "Sharing of data, transactions, isolation and atomicity",
     "pts": [
      "A multiuser DBMS must <b>allow multiple users to access the database at the same time</b>.",
      "<b>Concurrency control software:</b> ensures that several users trying to update the same data do so in a <b>controlled manner</b>, so that the <b>result of the updates is correct</b>. Example: each airline seat can be accessed by only one agent at a time.",
      "Applications of this kind (reservations, banking) are called <b>online transaction processing (OLTP)</b> applications. Do not confuse OLTP (many daily transactions) with OLAP (analysis for decisions).",
      "<b>Transaction:</b> an <b>executing program or process that includes one or more database accesses</b>, such as reading or updating database records. It is central to many database applications. (The slide loses the last word and writes \"one or more database\" ‡; the course book has the full sentence.)",
      "<b>Isolation property:</b> each transaction <b>appears to execute in isolation from other transactions</b>, even when hundreds run at the same time. Example: two agents book on one flight; the result is as if one finished before the other started, so the last seat is not sold twice.",
      "<b>Atomicity property:</b> either <b>all</b> the database operations in a transaction are executed <b>or none</b> are. Example: transfer 100 from account A (500) to account B (200). Result: 400 and 300. If the system crashes after taking 100 from A, the first step is undone: 500 and 200 again, never 400 and 200.",
      "<b>ACID</b> (study guide, not on the slides): <b>A</b>tomicity all or none; <b>C</b>onsistency the rules are followed; <b>I</b>solation no interference; <b>D</b>urability once done, it stays done. The exam asked only isolation and atomicity (Final 2023/2024)."
     ],
     "fig": [
      "db-seat-race",
      "db-atomic"
     ],
     "figAt": {
      "db-seat-race": 4,
      "db-atomic": 5
     },
     "figH": {
      "db-seat-race": "Two agents, one last seat",
      "db-atomic": "A crash in the middle of a transfer"
     }
    },
    {
     "h": "Actors on the scene",
     "pts": [
      "<b>Actors on the scene:</b> the people whose jobs involve the <b>day-to-day use</b> of a large database: DBAs, database designers, end users, system analysts, application programmers.",
      "<b>Database administrators (DBA)</b> are responsible for: (1) <b>authorizing access</b> to the database; (2) <b>coordinating and monitoring</b> its use; (3) <b>acquiring software and hardware</b> resources.",
      "<b>Database designers</b> are responsible for: (1) <b>identifying the data to be stored</b>; (2) <b>choosing appropriate structures</b> to represent and store this data.",
      "<b>End users:</b> people whose jobs require access to the database (querying, updating, generating reports). The table gives the <b>four kinds</b>.",
      "<b>System analysts:</b> <b>determine the requirements</b> of end users. <b>Application programmers:</b> <b>implement these specifications as programs</b> (then test and maintain them). Analyst = what is needed; programmer = the code."
     ],
     "table": [
      [
       "End user",
       "Description",
       "Example"
      ],
      [
       "Casual",
       "Occasionally access the database; may need different information each time",
       "A manager"
      ],
      [
       "Naive or parametric",
       "A sizable portion of end users; repeat standard queries and updates (canned transactions)",
       "Bank tellers, airline reservation agents"
      ],
      [
       "Sophisticated",
       "Thoroughly familiarize themselves with the facilities of the DBMS to implement their own applications for complex requirements",
       "Engineers, scientists, business analysts"
      ],
      [
       "Standalone",
       "Use ready-made program packages for a personal database",
       "User of a tax package"
      ]
     ]
    },
    {
     "h": "Workers behind the scene",
     "pts": [
      "They design, develop and operate the DBMS software and its environment, but they are typically <b>not interested in the database contents</b>.",
      "<b>(1) DBMS system designers and implementers:</b> design and implement the DBMS modules and interfaces as a <b>software package</b>.",
      "<b>(2) Tool developers:</b> design and implement <b>tools</b> (optional packages for database design, performance monitoring, interfaces and so on).",
      "<b>(3) Operators and maintenance personnel:</b> responsible for <b>running and maintenance of the hardware and software environment</b> of the database system.",
      "<b>Trap:</b> the <b>database</b> designer (actor) designs one database; the <b>DBMS</b> designer (worker) builds the DBMS software itself."
     ]
    },
    {
     "h": "Advantages of using the DBMS approach",
     "pts": [
      "Asked in <b>four papers</b>. The slides give <b>seven headings</b>; learn them with the details in the table. The doctors' own midterm answer lists four: <b>reduction of redundancies, sharing of data, data integrity, data security</b>.",
      "<b>Redundancy</b> = storing the same data more than once. It causes duplicated effort, wasted storage, and <b>inconsistent</b> data. <b>Data normalization</b> stores each logical data item in only one place. <b>Denormalization</b> is <b>controlled redundancy</b>, sometimes necessary to <b>improve the performance of queries</b>.",
      "<b>Worked example (Figure 1.6):</b> suppose Student_name is also stored in GRADE_REPORT. A record says number 17, name Brown, section 112, MATH2410, B. Check with STUDENT: number 17 is <b>Smith</b>, not Brown. So the record is <b>inconsistent</b>. The DBMS can prevent this by checking number and name against STUDENT.",
      "<b>Integrity constraints:</b> <b>referential integrity</b>: every section record must be related to a course record. <b>Key or uniqueness</b>: every course record must have a unique value for Course_number. <b>Business rules</b>: other rules of the application. <b>Inherent rules</b> of the data model: assumed automatically, for example a relationship must involve at least two entities.",
      "<b>Additional implications of using the database approach (4):</b> (1) <b>reduced application development time</b>; (2) <b>flexibility</b> (the structure can change); (3) <b>availability of up-to-date information</b>; (4) <b>economies of scale</b>. The course book adds the potential for enforcing standards.",
      "<b>Also in the course book, not on the slides:</b> providing persistent storage for program objects, and permitting inferencing and actions using rules (for example a <b>trigger</b>: a rule activated by updates to a table)."
     ],
     "table": [
      [
       "Advantage",
       "Details to write"
      ],
      [
       "Controlling redundancy",
       "Data normalization; denormalization (controlled redundancy)"
      ],
      [
       "Restricting unauthorized access",
       "Security and authorization subsystem; privileged software"
      ],
      [
       "Providing storage structures and search techniques for efficient query processing",
       "Indexes; buffering and caching; query processing and optimization"
      ],
      [
       "Providing backup and recovery",
       "The backup and recovery subsystem of the DBMS is responsible for recovery"
      ],
      [
       "Providing multiple user interfaces",
       "Graphical user interfaces (GUIs)"
      ],
      [
       "Representing complex relationships among data",
       "Many varieties of data, interrelated in many ways"
      ],
      [
       "Enforcing integrity constraints",
       "Referential integrity, key or uniqueness, business rules, inherent rules"
      ]
     ]
    },
    {
     "h": "Disadvantages, and when not to use a DBMS",
     "pts": [
      "<b>When not to use a DBMS</b> (slide 25, asked in Midterm 2021/2022 B). It is more desirable to use <b>regular files</b> for:<br>(1) <b>simple, well-defined</b> database applications <b>not expected to change at all</b>;<br>(2) <b>real-time requirements</b> that may not be met because of <b>DBMS overhead</b>;<br>(3) <b>embedded systems</b> with <b>limited storage capacity</b>;<br>(4) <b>no multiple-user access</b> to data.",
      "<b>Disadvantages, the doctors' model answer</b> (Midterm 2022/2023 CS123 A; not on the slides):<br>(1) a DBMS needs computers, so we must <b>invest a good amount</b> in hardware, software, installation facilities and training of users;<br>(2) we have to keep <b>regular backups</b>, because a failure can occur at any time;<br>(3) if someone can <b>bypass the security system</b>, the database becomes open to any kind of mishandling.",
      "<b>Other lists agree:</b> the study guide writes complexity, cost, and performance overhead; the student summary writes high cost of creating, high cost of maintenance, and complexity of use without training.",
      "<b>Do not mix the two questions:</b> \"disadvantages\" asks what is bad about a DBMS; \"when not to use\" asks for the four cases where files are better."
     ],
     "table": [
      [
       "Feature",
       "File system",
       "DBMS"
      ],
      [
       "Redundancy",
       "High",
       "Controlled"
      ],
      [
       "Integrity",
       "Manual",
       "Automatic"
      ],
      [
       "Concurrency",
       "Difficult",
       "Built-in"
      ],
      [
       "Recovery",
       "Manual",
       "Built-in"
      ],
      [
       "Security",
       "OS-based",
       "Role-based"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Database",
     "A logically coherent collection of related data with inherent meaning. It represents some aspect of the real world and is built for a specific purpose."
    ],
    [
     "Data",
     "Known facts that can be recorded and that have implicit meaning."
    ],
    [
     "Miniworld, or Universe of Discourse (UoD)",
     "The aspect of the real world that the database represents."
    ],
    [
     "DBMS",
     "Database management system: a collection of programs that enables users to create and maintain a database."
    ],
    [
     "Defining, constructing, manipulating, sharing",
     "Defining: specify data types, structures and constraints. Constructing: store the data. Manipulating: query, update, generate reports. Sharing: many users and programs access it simultaneously."
    ],
    [
     "Meta-data, and where it is stored",
     "The database definition or descriptive information. The DBMS stores it in the database catalog (dictionary)."
    ],
    [
     "Query vs transaction",
     "Query: causes some data to be retrieved. Transaction: may cause some data to be read and some data to be written."
    ],
    [
     "System protection vs security protection",
     "System: against hardware or software malfunction (or crashes). Security: against unauthorized or malicious access."
    ],
    [
     "Four phases for designing a database",
     "1. Requirements specification and analysis. 2. Conceptual design. 3. Logical design. 4. Physical design."
    ],
    [
     "Conceptual vs logical vs physical design",
     "Conceptual: identify entities and relationships (ER diagram). Logical: design the relations (schema). Physical: decide how it is implemented on the target DBMS."
    ],
    [
     "Data abstraction",
     "The characteristic that allows program-data independence and program-operation independence. It hides how data is stored and how operations are implemented."
    ],
    [
     "View",
     "A subset of the database, or virtual data derived from the database files but not explicitly stored."
    ],
    [
     "Concurrency control",
     "Software that ensures several users updating the same data do so in a controlled manner, so the result of the updates is correct."
    ],
    [
     "Transaction",
     "An executing program or process that includes one or more database accesses, such as reading or updating records."
    ],
    [
     "Isolation property",
     "Each transaction appears to execute in isolation from other transactions."
    ],
    [
     "Atomicity property",
     "Either all the database operations in a transaction are executed or none are."
    ],
    [
     "Three jobs of the DBA",
     "Authorizing access to the database; coordinating and monitoring its use; acquiring software and hardware resources."
    ],
    [
     "Four kinds of end users",
     "Casual, naive or parametric, sophisticated, standalone."
    ],
    [
     "Workers behind the scene",
     "1. DBMS system designers and implementers. 2. Tool developers. 3. Operators and maintenance personnel."
    ],
    [
     "Seven advantages of the DBMS approach",
     "Controlling redundancy; restricting unauthorized access; storage structures and search techniques for efficient queries; backup and recovery; multiple user interfaces; complex relationships; integrity constraints."
    ],
    [
     "Normalization vs denormalization",
     "Normalization: store each data item in only one place. Denormalization: controlled redundancy to improve the performance of queries."
    ],
    [
     "When not to use a DBMS",
     "1. Simple, well-defined applications not expected to change. 2. Real-time requirements that DBMS overhead may break. 3. Embedded systems with limited storage. 4. No multiple-user access."
    ]
   ],
   "qa": [
    [
     "What are the phases for designing a database? Describe each one.",
     "1. Requirements specification and analysis: find out and document what the users need. 2. Conceptual design: build the conceptual representation of the database, which includes identification of the important entities and relationships (what?). It does not include details of how data is stored or how operations are implemented. The result is the ER diagram. 3. Logical design: translate the conceptual representation to the logical structure of the database, which includes designing the relations. The result is the schema. 4. Physical design: allow the designer to decide how the logical structure is to be physically implemented on the target DBMS.",
     "Revision sheet, Topic 01"
    ],
    [
     "What are the advantages and disadvantages of a DBMS?",
     "Advantages (start with the four of the model answer): 1. Reduction of redundancy: each data item is stored in one place (normalization). 2. Sharing of data between many users at the same time (concurrency control). 3. Data integrity: referential, key and business rules are enforced. 4. Data security: unauthorized access is restricted. 5. Backup and recovery. 6. Efficient query processing by indexes, buffering and optimization. 7. Multiple user interfaces and complex relationships among data. Disadvantages (the model answer): 1. We have to invest a good amount in hardware, software, installation facilities and training of users. 2. We have to keep regular backups because a failure can occur at any time. 3. If someone can bypass the security system, the database becomes open to any kind of mishandling.",
     "Revision sheet, Topic 01"
    ],
    [
     "Differentiate between system protection and security protection.",
     "System protection includes protection against hardware or software malfunction (or crashes). Example: the power fails in the middle of an update and the DBMS restores a correct database. Security protection includes protection against unauthorized or malicious access. Example: a user without permission tries to read salaries and is refused.",
     "Revision sheet, Topic 01"
    ],
    [
     "Describe the transaction isolation and atomicity properties.",
     "A transaction is an executing program or process that includes one or more database accesses. Isolation: each transaction appears to execute in isolation from other transactions, even if many run at the same time. Example: two agents cannot both sell the last seat. Atomicity: either all the database operations in a transaction are executed or none are. Example: in a money transfer, if the system fails after subtracting from the first account, the subtraction is undone.",
     "Revision sheet, Topic 01"
    ],
    [
     "What are the actors on the scene?",
     "1. Database administrators (DBA): authorize access to the database, coordinate and monitor its use, and acquire software and hardware resources. 2. Database designers: identify the data to be stored and choose appropriate structures to represent and store it. 3. End users: people whose jobs require access to the database: casual, naive or parametric, sophisticated, and standalone. 4. System analysts: determine the requirements of end users. 5. Application programmers: implement these specifications as programs.",
     "Revision sheet, Topic 01"
    ],
    [
     "When should you not use a DBMS?",
     "It is more desirable to use regular files for: 1. Simple, well-defined database applications not expected to change at all. 2. Real-time requirements that may not be met because of DBMS overhead. 3. Embedded systems with limited storage capacity. 4. No multiple-user access to data.",
     "Revision sheet, Topic 01"
    ],
    [
     "What is a DBMS, and what is the meta-data?",
     "A database management system (DBMS) is a collection of programs that enables users to create and maintain a database. Meta-data is the database definition or descriptive information, such as the name, type and constraints of each data item. The DBMS stores it in the form of a database catalog or dictionary.",
     "Revision sheet, Topic 01"
    ],
    [
     "Describe the application program, the query and the transaction.",
     "An application program accesses the database by sending queries to the DBMS. A query causes some data to be retrieved. A transaction may cause some data to be read and some data to be written into the database.",
     "Book, exercise 1.8.12"
    ],
    [
     "List and describe some of the problems of the traditional file environment.",
     "1. Redundancy: each user group keeps its own files, so the same data is stored many times. 2. Duplication of effort: one logical update must be entered several times. 3. Wasted storage space. 4. Inconsistency: an update may reach some files and not others. 5. Program-data dependence: the file structure is inside the programs, so changing the structure may require changing all programs that access the file. The database approach defines data once in the catalog and lets many users share it.",
     "Book, exercise 1.8.2"
    ],
    [
     "Describe how indexes and key fields enable a program to access specific records in a file.",
     "A key field has a unique value for every record, for example Course_number in COURSE, so its value identifies exactly one record. An index is an auxiliary file, usually a tree or hash structure, that speeds up the disk search. The program gives the key value, the index tells the DBMS where the record is on disk ‡, and that record is read directly instead of reading the whole file.",
     "Book, exercise 1.8.1"
    ],
    [
     "What is a Management System?",
     "In this course the management system is the Database Management System (DBMS): a collection of programs that enables users to create and maintain a database. It is general-purpose software that helps in defining, constructing, manipulating and sharing databases among users and applications.",
     "Book, exercise 1.8.6"
    ],
    [
     "State the three views of data.",
     "1. External view: the part of the database that one group of users is interested in; the rest is hidden. 2. Conceptual view: the structure of the whole database for all the users (entities, data types, relationships, constraints). 3. Internal view: how the data is physically stored and the access paths to it. Lecture 2 calls them the external, conceptual and internal levels of the three-schema architecture.",
     "Book, exercise 1.8.7"
    ],
    [
     "Name and briefly describe the three components of a DBMS.",
     "1. Data definition language (DDL): defines the structure of the database, its data types and constraints. 2. Data manipulation language (DML): retrieves, inserts, deletes and modifies the data. 3. Data dictionary (the catalog): stores the definitions, the meta-data. The book asks for three components but does not list them; this is the usual textbook list ‡",
     "Book, exercise 1.8.8"
    ]
   ],
   "quiz": [
    {
     "q": "Which of these is NOT a property of a transaction?",
     "o": [
      [
       "Atomicity",
       "Atomicity is a property of a transaction: all its operations are executed or none are."
      ],
      [
       "Security",
       "Correct. The transaction properties are atomicity, consistency, isolation and durability. Security is a kind of protection of the whole database."
      ],
      [
       "Isolation",
       "Isolation is a property of a transaction: it appears to run alone, apart from other transactions."
      ],
      [
       "Durability",
       "Durability is the D of ACID: once a transaction is done, its effect stays done."
      ]
     ],
     "a": 1,
     "src": "Student summary, Chapter 1 study guide"
    },
    {
     "q": "A view in a database is:",
     "o": [
      [
       "Physical copy",
       "A view is not explicitly stored, so it is not a second physical copy of the data."
      ],
      [
       "Memory Data",
       "A view is defined over the database files; it is not the data that happens to be in main memory."
      ],
      [
       "Virtual Table",
       "Correct. A view contains virtual data that is derived from the database files but not explicitly stored."
      ],
      [
       "Index",
       "An index is an auxiliary file that speeds up the search for records; it does not present data to a user group."
      ]
     ],
     "a": 2,
     "src": "Student summary, Chapter 1 study guide"
    },
    {
     "q": "Who defines DB structure?",
     "o": [
      [
       "DBA",
       "The DBA authorizes access, monitors the use of the database and acquires resources; choosing structures is not in this list."
      ],
      [
       "End User",
       "End users query and update the database in their daily jobs; they do not choose how it is structured."
      ],
      [
       "Designer",
       "Correct. Database designers identify the data to be stored and choose appropriate structures to represent and store it."
      ],
      [
       "Programmer",
       "Application programmers implement the specifications as programs that use the structure already designed."
      ]
     ],
     "a": 2,
     "src": "Student summary, Chapter 1 study guide"
    },
    {
     "q": "What is a database management system (DBMS)?",
     "o": [
      [
       "A collection of programs that enables users to create and maintain a database",
       "Correct. This is the definition of the slides, word for word."
      ],
      [
       "A collection of related data with an inherent meaning",
       "This is the definition of a database, not of the software that manages it."
      ],
      [
       "The descriptive information stored in the catalog",
       "This is the meta-data, which the DBMS stores and uses."
      ],
      [
       "The people who authorize and monitor access to the data",
       "These are the database administrators (DBA), who are people and not programs."
      ]
     ],
     "a": 0,
     "src": "Revision sheet, Topic 01"
    },
    {
     "q": "What is the meta-data?",
     "o": [
      [
       "The backup copy of the stored database",
       "A backup copy contains the data itself for recovery; meta-data only describes the data."
      ],
      [
       "The data that users retrieve with a query",
       "A normal query returns stored data such as names and grades, not the definition of the database."
      ],
      [
       "The real-world facts of the miniworld",
       "These facts are the data; the meta-data tells their names, types and constraints."
      ],
      [
       "The database definition or descriptive information",
       "Correct. The DBMS stores it in the form of a catalog or dictionary."
      ]
     ],
     "a": 3,
     "src": "Revision sheet, Topic 01"
    },
    {
     "q": "A disk failure happens in the middle of an update and the DBMS restores a correct database. Which kind of protection is this?",
     "o": [
      [
       "System protection",
       "Correct. It guards against hardware or software malfunction or crashes, and a disk failure is a hardware malfunction."
      ],
      [
       "Security protection",
       "Security protection is against unauthorized or malicious access; nobody attacked the database here."
      ],
      [
       "Program-data independence",
       "This means programs do not change when the file structure changes; it does not recover lost data."
      ],
      [
       "Controlled redundancy",
       "This is denormalization to speed up queries; it is not the protection against crashes."
      ]
     ],
     "a": 0
    },
    {
     "q": "Your team has identified the entities STUDENT and COURSE and the relationship between them, but no tables yet. Which phase are you in?",
     "o": [
      [
       "Requirements specification and analysis",
       "That phase documents what the users need; identifying entities and relationships comes after it."
      ],
      [
       "Conceptual design",
       "Correct. Conceptual design identifies the important entities and relationships, without storage details."
      ],
      [
       "Logical design",
       "Logical design would translate this into relations (tables), and the question says there are no tables yet."
      ],
      [
       "Physical design",
       "Physical design decides how the structure is implemented on the target DBMS, which is the last phase."
      ]
     ],
     "a": 1
    },
    {
     "q": "Translating the ER diagram into a set of relations is done in the:",
     "o": [
      [
       "requirements analysis phase",
       "Requirements analysis collects user needs before any ER diagram exists."
      ],
      [
       "conceptual design phase",
       "Conceptual design produces the ER diagram; translating it is the next phase."
      ],
      [
       "logical design phase",
       "Correct. Logical design translates the conceptual representation to the logical structure, which includes designing the relations."
      ],
      [
       "physical design phase",
       "Physical design starts from the finished relations and decides how to implement them on the DBMS."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the UNIVERSITY sample data, which student took the Database section of fall 2008, and with what grade?",
     "o": [
      [
       "Smith, B",
       "Smith has a B in section 112, which is MATH2410 (Discrete Mathematics), not Database."
      ],
      [
       "Smith, C",
       "Smith has a C in section 119, which is CS1310 (Intro to Computer Science)."
      ],
      [
       "Brown, B",
       "Brown has a B in section 102, which is CS3320 (Data Structures) in spring 08."
      ],
      [
       "Brown, A",
       "Correct. Database is CS3380, its fall 08 section is 135, and section 135 has student 8 (Brown) with grade A."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which two kinds of independence does data abstraction allow?",
     "o": [
      [
       "Program-data and program-operation independence",
       "Correct. These are the two that the slide of data abstraction names."
      ],
      [
       "Isolation independence and atomicity independence",
       "Isolation and atomicity are properties of a transaction, not kinds of independence."
      ],
      [
       "Hardware independence and network independence",
       "The slide does not name these; data abstraction is about hiding storage and operation details from programs."
      ],
      [
       "System independence and security independence",
       "System and security are the two kinds of protection, not of independence."
      ]
     ],
     "a": 0
    },
    {
     "q": "A program subtracts 200 from account X (900) and must add 200 to account Y (100). The system crashes after the subtraction. After recovery, atomicity requires:",
     "o": [
      [
       "X = 700 and Y = 100",
       "This is half of the transfer: 200 has disappeared. Atomicity forbids a partly executed transaction."
      ],
      [
       "X = 900 and Y = 100",
       "Correct. Not all operations were executed, so none may remain: both accounts return to the values before the transaction."
      ],
      [
       "X = 900 and Y = 300",
       "Here the addition is kept without the subtraction, which is also a partly executed transaction."
      ],
      [
       "X = 700 and Y = 500",
       "The transfer adds 200 to Y, so even a complete transaction gives 300, not 500."
      ]
     ],
     "a": 1
    },
    {
     "q": "A bank teller repeats the same standard deposit and withdrawal operations all day. The teller is a:",
     "o": [
      [
       "casual end user",
       "A casual user accesses the database occasionally and may need different information each time."
      ],
      [
       "parametric end user",
       "Correct. Bank tellers are the example on the slide of naive or parametric end users."
      ],
      [
       "sophisticated end user",
       "Sophisticated users are engineers, scientists and analysts who implement their own applications."
      ],
      [
       "standalone user",
       "A standalone user keeps a personal database with a ready-made package, not the shared database of a bank."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which task belongs to the database administrator (DBA)?",
     "o": [
      [
       "Determining the requirements of end users",
       "This is the task of the system analysts, who write the specifications."
      ],
      [
       "Implementing the specifications as programs",
       "This is the task of the application programmers."
      ],
      [
       "Designing the modules of the DBMS software",
       "This is done by DBMS system designers and implementers, who work behind the scene."
      ],
      [
       "Authorizing access to the database",
       "Correct. The DBA authorizes access, coordinates and monitors use, and acquires software and hardware."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which group works <b>behind</b> the scene?",
     "o": [
      [
       "Tool developers",
       "Correct. Tool developers, DBMS system designers and implementers, and operators and maintenance personnel work behind the scene."
      ],
      [
       "Database designers",
       "They design one specific database and are listed with the actors on the scene. Do not confuse them with DBMS designers."
      ],
      [
       "Application programmers",
       "They write the programs that use the database and are listed as actors on the scene."
      ],
      [
       "Standalone end users",
       "All end users are actors on the scene, because they use the database contents."
      ]
     ],
     "a": 0
    },
    {
     "q": "\"Every section record must be related to a course record\" is an example of:",
     "o": [
      [
       "a key or uniqueness constraint",
       "A key constraint would say that a value, such as Course_number, must be unique in its file."
      ],
      [
       "controlled redundancy",
       "Controlled redundancy means storing some data twice on purpose; this sentence relates two files."
      ],
      [
       "a referential integrity constraint",
       "Correct. A record in one file must be related to a record in another file."
      ],
      [
       "an inherent rule of the data model",
       "An inherent rule comes with the model itself, such as a relationship involving at least two entities."
      ]
     ],
     "a": 2
    },
    {
     "q": "True or False: a view always stores a second copy of the data it shows.",
     "o": [
      [
       "True",
       "The definition says the opposite: a view may contain virtual data that is derived but not explicitly stored."
      ],
      [
       "False",
       "Correct. A view is a subset of the database or virtual data derived from the files and not explicitly stored."
      ]
     ],
     "a": 1
    },
    {
     "q": "For which system are regular files more desirable than a DBMS?",
     "o": [
      [
       "A reservation system used by hundreds of agents at once",
       "Many users update the same data, so concurrency control of a DBMS is needed."
      ],
      [
       "A bank with strict rules on who may see each account",
       "Restricting unauthorized access is an advantage of the DBMS, so this is a reason to use one."
      ],
      [
       "A small embedded device with very limited storage",
       "Correct. Embedded systems with limited storage capacity are one of the four cases of not using a DBMS."
      ],
      [
       "A university whose data has many relationships",
       "Representing complex relationships among data is an advantage of the DBMS approach."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which pair of kind and use is right?",
     "o": [
      [
       "GIS: control industrial processes",
       "Controlling industrial and manufacturing processes belongs to real-time and active database technology."
      ],
      [
       "Multimedia databases: support decision making",
       "Decision making is supported by data warehouses and OLAP; multimedia databases store images, audio and video."
      ],
      [
       "Traditional databases: store satellite images",
       "Satellite images belong to GIS; traditional applications store textual or numeric data."
      ],
      [
       "OLAP: analyze business information",
       "Correct. Data warehouses and OLAP extract and analyze useful business information from very large databases."
      ]
     ],
     "a": 3
    },
    {
     "q": "Database systems Protection includes:",
     "o": [
      [
       "system protection.",
       "This is true but only half of the answer: it covers hardware and software crashes, and leaves out unauthorized access."
      ],
      [
       "security protection.",
       "This is true but only half of the answer: it covers unauthorized or malicious access, and leaves out crashes."
      ],
      [
       "system protection and security protection.",
       "Correct. Protection includes both kinds: system protection against hardware or software malfunction, and security protection against unauthorized or malicious access (L1, Introduction: protection)."
      ],
      [
       "none of the mentioned",
       "Two of the choices are named on the slide as kinds of protection, so this cannot be right."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "Phases for designing a database",
     "o": [
      [
       "Conceptual design",
       "It is one of the phases (entities and relationships, the ER diagram), but the logical and physical designs are phases too."
      ],
      [
       "Logical design",
       "It is one of the phases (designing the relations), but the conceptual and physical designs are phases too."
      ],
      [
       "Physical design",
       "It is one of the phases (how the design is implemented on the DBMS), but the conceptual and logical designs are phases too."
      ],
      [
       "all of the mentioned",
       "Correct. All three are phases. The full list is: requirements specification and analysis, conceptual design, logical design, physical design (L1, Phases for designing a database)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    },
    {
     "q": "Advantages of Using the DBMS Approach",
     "o": [
      [
       "Controlling redundancy",
       "It is an advantage (data normalization), but backup and recovery and restricting access are advantages as well."
      ],
      [
       "Providing backup and recovery",
       "It is an advantage (the backup and recovery subsystem), but the other two are advantages as well."
      ],
      [
       "Restricting unauthorized access",
       "It is an advantage (the security and authorization subsystem), but the other two are advantages as well."
      ],
      [
       "all of the mentioned",
       "Correct. Each of the three is a heading in the slides Advantages of Using the DBMS Approach (L1)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 2,
   "title": "Chapter 2: Database System Concepts and Architecture",
   "notes": [
    {
     "h": "Data abstraction and data models",
     "pts": [
      "<b>Data abstraction:</b> (1) <b>suppression of details</b> of data organization and storage; (2) <b>highlighting of the essential features</b> for an improved understanding of data.",
      "<b>Data model:</b> a <b>collection of concepts that describe the structure of a database</b>. Structure means <b>data types, relationships, and constraints</b>. The data model provides the means to achieve data abstraction.",
      "<b>Basic operations:</b> specify <b>retrievals and updates</b> on the database (insert, delete, modify, retrieve).",
      "<b>Dynamic aspect or behavior</b> of a database application: allows the database designer to specify a set of <b>valid operations allowed on database objects</b>. Book example: COMPUTE_GPA, applied to a STUDENT object.",
      "<b>A map of this lecture:</b> data models → schemas and states → three-schema architecture and data independence → languages and interfaces → modules, utilities and tools → centralized, two-tier and three-tier architectures. (The outline slide also names \"classification of DBMSs\", but no slide explains it.)"
     ]
    },
    {
     "h": "Categories of data models",
     "pts": [
      "Asked in Final 2023/2024. There are <b>three categories</b>, from close to people to close to the disk: <b>high-level (conceptual)</b>, <b>representational</b>, <b>low-level (physical)</b>.",
      "<b>(1) High-level or conceptual data models (ERD):</b> close to the way many users perceive data. They use three concepts:<br><b>Entity</b>: represents a real-world object or concept, such as an employee.<br><b>Attribute</b>: represents some property of interest that further describes an entity, such as the employee's name or salary.<br><b>Relationship among two or more entities</b>: represents an association among them, for example a works-on relationship between an employee and a project.",
      "<b>(2) Representational data models:</b> easily understood by end users; hide many details of data storage on disk, but <b>can be implemented on a computer system directly</b>. Used <b>most frequently in traditional commercial DBMSs</b>. They include:<br>the <b>relational</b> data model (tables);<br>the <b>network and hierarchical</b> models, widely used in the past, called <b>legacy</b> data models;<br>the <b>object</b> data model: a new family of higher-level implementation models, closer to conceptual models.",
      "<b>Slide error ‡:</b> slide 6 writes \"Relational data model: called legacy data models\". The word <b>legacy belongs to the network and hierarchical models</b>, as the course book says. The relational model is the one in wide use today.",
      "<b>(3) Low-level or physical data models:</b> describe the details of <b>how data is stored as files</b> in the computer, by representing <b>record formats, record orderings, and access paths</b>. They are meant for computer specialists, not end users.",
      "<b>Access path:</b> a structure that makes the <b>search for particular database records efficient</b>. Example: an <b>index</b>, which allows direct access to data using an index term or a keyword."
     ],
     "table": [
      [
       "Category",
       "Close to",
       "Concepts or examples"
      ],
      [
       "High-level (conceptual)",
       "The way users perceive data",
       "Entity, attribute, relationship (ERD)"
      ],
      [
       "Representational",
       "Users and computer both",
       "Relational; network and hierarchical (legacy); object"
      ],
      [
       "Low-level (physical)",
       "Storage on the disk",
       "Record formats, record orderings, access paths (index)"
      ]
     ]
    },
    {
     "h": "Schema, schema diagram and database state",
     "pts": [
      "<b>Database schema:</b> the <b>description of a database</b>. It is specified during database design and is <b>not expected to change frequently</b>.",
      "<b>Schema diagram:</b> displays the <b>structure of each record type but not the actual instances</b> of records. <b>Schema construct:</b> each object in the schema, such as STUDENT or COURSE.",
      "The table is the schema diagram of UNIVERSITY (slide 8). It has five constructs, only field names, and <b>no student and no grade</b>. It also does not show data types or how the files are related.",
      "<b>Database state or snapshot:</b> the <b>data in the database at a particular moment in time</b>; also called the current set of <b>occurrences or instances</b>. It changes with every insert, delete or modification.",
      "<b>Remember:</b> schema = the empty form; state = what is written in the forms now. The book also calls the schema the <b>intension</b> and the state the <b>extension</b>."
     ],
     "table": [
      [
       "Construct",
       "Structure of the record"
      ],
      [
       "STUDENT",
       "Name, Student_number, Class, Major"
      ],
      [
       "COURSE",
       "Course_name, Course_number, Credit_hours, Department"
      ],
      [
       "PREREQUISITE",
       "Course_number, Prerequisite_number"
      ],
      [
       "SECTION",
       "Section_identifier, Course_number, Semester, Year, Instructor"
      ],
      [
       "GRADE_REPORT",
       "Student_number, Section_identifier, Grade"
      ]
     ]
    },
    {
     "h": "Initial state, valid state and schema evolution",
     "pts": [
      "<b>Define a new database:</b> specify the <b>database schema to the DBMS</b>. At this point the state is the <b>empty state</b> (no data).",
      "<b>Initial state:</b> the database is <b>populated or loaded with the initial data</b>.",
      "<b>Valid state:</b> a state that <b>satisfies the structure and constraints specified in the schema</b>. The DBMS is partly responsible for keeping every state valid.",
      "<b>Schema evolution:</b> <b>changes applied to the schema</b> as application requirements change. Example: adding Date_of_birth to STUDENT.",
      "<b>Worked example:</b> (1) we define STUDENT and the other four files: empty state. (2) We load Smith and Brown: initial state. (3) We insert a third student: a new state, same schema. (4) We add the field Date_of_birth: the schema itself changed, so this is schema evolution. (5) Suppose the schema says Class is from 1 to 5; storing Class = 9 would give a state that is <b>not valid</b>."
     ],
     "fig": [
      "db-schema-state"
     ],
     "figAt": {
      "db-schema-state": 4
     },
     "figH": {
      "db-schema-state": "One schema, many states"
     }
    },
    {
     "h": "The three-schema architecture",
     "pts": [
      "<b>Goal:</b> separate the user applications from the physical database. Schemas are defined at <b>three levels</b>.",
      "<b>Internal level:</b> has an internal schema that describes the <b>physical storage structure</b> of the database (it uses a physical data model).",
      "<b>Conceptual level:</b> has a conceptual schema that describes the <b>structure of the whole database for a community of users</b>. It hides storage details and describes entities, data types, relationships, user operations, and constraints.",
      "<b>External or view level:</b> has several external schemas or user views; each describes the <b>part of the database that a particular user group is interested in</b> and hides the rest.",
      "<b>The figure (slide 11), from top to bottom:</b> end users → external views → <b>external/conceptual mapping</b> → conceptual schema → <b>conceptual/internal mapping</b> → internal schema → stored database. There are many external views, but one conceptual schema and one internal schema.",
      "<b>Mappings:</b> the processes of <b>transforming requests and results between levels</b>. The three schemas are only descriptions; the real data exists at the physical level only.",
      "<b>Example:</b> external: a TRANSCRIPT view for one office. Conceptual: STUDENT, COURSE, SECTION, GRADE_REPORT, PREREQUISITE. Internal: the files on disk, their record lengths and an index on Student_number."
     ],
     "table": [
      [
       "Level",
       "What it describes",
       "Who it is for"
      ],
      [
       "External or view",
       "Part of the database",
       "One user group"
      ],
      [
       "Conceptual",
       "Structure of the whole database",
       "The community of users"
      ],
      [
       "Internal",
       "Physical storage structure",
       "The system and its specialists"
      ]
     ],
     "fig": [
      "db-three-schema"
     ],
     "figAt": {
      "db-three-schema": 5
     },
     "figH": {
      "db-three-schema": "A request goes down through the mappings"
     }
    },
    {
     "h": "Data independence",
     "pts": [
      "<b>Data independence:</b> the capacity to <b>change the schema at one level</b> of a database system <b>without having to change the schema at the next higher level</b>. It has <b>two types</b>.",
      "<b>Logical data independence:</b> the capacity to change the <b>conceptual schema</b> without having to change <b>external schemas or application programs</b>. Example: add a new record type, or add a field to GRADE_REPORT; the TRANSCRIPT view and its programs stay the same.",
      "<b>Physical data independence:</b> the capacity to change the <b>internal schema</b> without having to change the <b>conceptual schema</b> (so the external schemas do not change either). Example: create an index on Semester and Year to find sections faster; the query \"list all sections offered in fall 2008\" is not rewritten.",
      "<b>How it works:</b> in a multiple-level DBMS the <b>catalog is expanded</b> to include information on how to <b>map requests and data among the levels</b>. When the schema is changed at some level, the schema at the next higher level remains unchanged; <b>only the mapping between the two levels is changed</b>.",
      "<b>Which is harder?</b> Logical data independence is harder to achieve, because the structure and constraints change without touching the application programs.",
      "<b>Cost of the mappings (book):</b> two levels of mapping add overhead, so few DBMSs implement the full three-schema architecture."
     ],
     "table": [
      [
       "Type",
       "What changes",
       "What stays the same"
      ],
      [
       "Logical",
       "Conceptual schema",
       "External schemas and application programs"
      ],
      [
       "Physical",
       "Internal schema",
       "Conceptual schema (and external schemas)"
      ]
     ],
     "fig": [
      "db-independence"
     ],
     "figAt": {
      "db-independence": 3
     },
     "figH": {
      "db-independence": "A change that does not travel up"
     }
    },
    {
     "h": "DBMS languages",
     "pts": [
      "<b>DDL (data definition language):</b> used by the DBA and database designers to <b>define both schemas</b> (conceptual and internal, when no strict separation is kept). The DDL compiler stores the description in the catalog.",
      "<b>DML (data manipulation language):</b> allows <b>retrieval, insertion, deletion, modification</b> of the data.",
      "<b>High-level or nonprocedural:</b> can be used <b>on its own</b> to specify complex database operations <b>concisely</b>; <b>set-at-a-time or set-oriented</b> (one statement handles many records). It says <b>what</b> to retrieve, not how. Example: SQL.",
      "<b>Low-level or procedural:</b> <b>must be embedded in a general-purpose programming language</b>; <b>record-at-a-time</b> (needs loops to process each record).",
      "<b>Slide error ‡:</b> slide 13 writes \"High-level or nonprocedural <b>DDL</b>\" and \"Low-level or procedural <b>DML</b>\". In the course book <b>both high-level and low-level are types of DML</b>; the DDL is a separate language that defines the schemas. SQL contains both: CREATE TABLE is DDL, SELECT and INSERT are DML.",
      "<b>Also in the book:</b> SDL (storage definition language) specifies the internal schema; VDL (view definition language) specifies user views and their mappings to the conceptual schema. <b>Host language</b>: the programming language in which DML is embedded."
     ],
     "table": [
      [
       "Point",
       "High-level DML",
       "Low-level DML"
      ],
      [
       "Other name",
       "Nonprocedural, declarative",
       "Procedural"
      ],
      [
       "Use",
       "On its own (or embedded)",
       "Must be embedded in a programming language"
      ],
      [
       "Works on",
       "Set-at-a-time",
       "Record-at-a-time"
      ],
      [
       "Says",
       "What to retrieve",
       "Also how to retrieve it"
      ]
     ],
     "fig": [
      "db-dml-sets"
     ],
     "figAt": {
      "db-dml-sets": 3
     },
     "figH": {
      "db-dml-sets": "The whole set, or record by record"
     }
    },
    {
     "h": "DBMS interfaces",
     "pts": [
      "The slide lists <b>seven</b> interfaces: (1) menu-based interfaces for Web clients or browsing, (2) forms-based interfaces, (3) graphical user interfaces, (4) natural language interfaces, (5) speech input and output, (6) interfaces for parametric users, (7) interfaces for the DBA.",
      "The slide gives only the names; the explanations in the table are from the course book."
     ],
     "table": [
      [
       "Interface",
       "How it works"
      ],
      [
       "Menu-based",
       "Lists of options lead the user step by step; no need to memorize commands"
      ],
      [
       "Forms-based",
       "The user fills in a form to insert new data or to retrieve matching data"
      ],
      [
       "Graphical (GUI)",
       "Shows the schema as a diagram; the user manipulates it, usually with a mouse"
      ],
      [
       "Natural language",
       "Accepts requests written in English or another language and tries to understand them"
      ],
      [
       "Speech input and output",
       "Limited vocabulary: telephone directory, flight arrival and departure, credit card information"
      ],
      [
       "For parametric users",
       "A small set of repeated operations with few keystrokes, such as function keys for a bank teller"
      ],
      [
       "For the DBA",
       "Privileged commands: create accounts, set parameters, grant authorization, change a schema, reorganize storage"
      ]
     ]
    },
    {
     "h": "Component modules of a DBMS",
     "pts": [
      "This part is only in the class Drive edition of the slides (15 to 17) and in the course book. The figure has <b>two parts</b>: the top part shows the <b>users and their interfaces</b>; the lower part shows the internals responsible for <b>storage of data and processing of transactions</b>.",
      "<b>DBA staff:</b> define the database and tune it using the <b>DDL</b> and privileged commands. The DDL compiler stores the descriptions of the schemas (meta-data) in the <b>catalog</b>: names and sizes of files, names and data types of data items, mapping information among schemas, and constraints.",
      "<b>Casual users:</b> interactive query → <b>query compiler</b> (parses and validates it) → <b>query optimizer</b> (rearranges and reorders the operations) → runtime database processor.",
      "<b>Application programmers:</b> write programs in a host language such as Java → <b>precompiler</b> takes the DML commands out → <b>DML compiler</b> compiles them; the rest goes to the host language compiler → <b>compiled (canned) transactions</b>.",
      "<b>Parametric users:</b> simply supply the <b>parameters</b> to the transactions. Example: a withdrawal transaction where the account number and the amount are the parameters. Each execution is a <b>separate transaction</b>.",
      "<b>Runtime database processor</b> executes (1) the privileged commands, (2) the executable query plans, (3) the canned transactions with runtime parameters, and (4) handles other aspects of data transfer, such as management of buffers in main memory.",
      "<b>Stored data manager:</b> uses basic operating system services for low-level input/output (read/write) operations <b>between the disk and main memory</b>. <b>Concurrency control and backup and recovery systems</b> are integrated into the runtime database processor for transaction management.",
      "The DBMS also interacts with the <b>operating system</b> for disk accesses, with compilers, and, through the network interface, with application servers and client programs on other machines."
     ],
     "fig": [
      "db-modules"
     ],
     "figAt": {
      "db-modules": 6
     },
     "figH": {
      "db-modules": "Four users, four roads through the DBMS"
     }
    },
    {
     "h": "Utilities, tools and communications",
     "pts": [
      "<b>Database system utilities</b> help the DBA manage the system. The slides give <b>four</b>; \"Describe the database system utilities\" is on the revision sheet.",
      "<b>(1) Loading:</b> load existing data files into the database. The utility reformats the data from the source format to the target structure.",
      "<b>(2) Backup:</b> creates a <b>backup copy</b> of the database. <b>Incremental backups</b> are also often used, where <b>only changes since the previous backup</b> are recorded (more complex, but saves storage space).",
      "<b>Worked example:</b> a full backup of 200 GB on Friday and changes of 5 GB on each of the next 6 days. Six incremental backups need 6 × 5 = <b>30 GB</b>; six more full backups would need at least 6 × 200 = <b>1200 GB</b>.",
      "<b>(3) Database storage reorganization:</b> reorganize a set of database files into different <b>file organizations</b> (to improve performance).",
      "<b>(4) Performance monitoring:</b> monitors database usage and provides <b>statistics to the DBA</b>, who uses them in decisions such as whether or not to reorganize files.",
      "<b>Tools:</b> <b>data dictionary (data repository) system</b> stores usage standards, application descriptions, and user information; it is accessed mainly by <b>users</b> rather than by the DBMS. (Slide 16 loses the word \"users\" ‡.)",
      "<b>Application development environments:</b> an environment for developing database applications, including database design, GUI development, querying and updating, and application program development. <b>Communications software:</b> allows users at <b>locations remote</b> from the database system site to access the database through terminals, workstations, or personal computers."
     ]
    },
    {
     "h": "Centralized DBMSs architecture",
     "pts": [
      "Asked in two midterms of 2022/2023. Write three points and the drawing.",
      "<b>(1)</b> All <b>DBMS functionality, application program execution, and user interface processing</b> are carried out on <b>one machine</b> (mainframe computers).",
      "<b>(2)</b> As <b>prices of hardware declined</b>, most users replaced their terminals with <b>PCs and workstations</b>.",
      "<b>(3)</b> Gradually, DBMS systems started to <b>exploit the available processing power at the user side</b>, which led to <b>client/server DBMS architectures</b>.",
      "<b>The figure (slide 18), \"a physical centralized architecture\":</b> several terminals (display monitors) connected by a network to one computer. In that computer, the <b>software</b> is application programs, terminal display control, text editors, DBMS, and compilers; under it the operating system; then the <b>hardware</b>: CPU, memory, disk, and I/O devices such as printers and tape drives, with controllers on a system bus.",
      "A <b>terminal</b> only displays; it has no processing of its own for the application."
     ]
    },
    {
     "h": "Basic client/server architecture",
     "pts": [
      "Asked in two midterms of 2022/2023. <b>Idea:</b> specialized <b>servers with specific functionalities</b>, and many <b>client machines</b> that use them through a network.",
      "<b>Servers with specific functionalities:</b><br><b>File server</b>: connects a number of PCs as clients to a server that <b>maintains the files</b> of the client machines.<br><b>Printer server</b>: connected to various printers; <b>all print requests</b> by the clients are forwarded to this machine.<br><b>Web servers or e-mail servers</b>. The model answers also name <b>database servers</b>.",
      "<b>Client machines</b> provide the user with: (1) <b>appropriate interfaces</b> to utilize these servers; (2) <b>local processing power</b> to run local applications.",
      "<b>Client (definition):</b> a user machine that provides <b>user interface capabilities and local processing</b>. It runs on a user workstation or personal computer, handles user interaction, and provides user-friendly interfaces such as forms- or menu-based GUIs.",
      "<b>Server (definition):</b> a system containing <b>both hardware and software</b> that <b>provides services to the client machines</b>, such as file access, printing, archiving, or database access. It handles data storage, access, search, and other functions.",
      "<b>The figures (slide 20):</b> <b>logical</b> two-tier: clients on one side of a network; print server, file server and DBMS server on the other. <b>Physical</b> two-tier: sites joined by a communication network: a diskless client, a client with disk, a server, and one site that is both server and client."
     ]
    },
    {
     "h": "Two-tier client/server architecture for DBMSs",
     "pts": [
      "Asked in Final 2022/2023 (second term) and two midterms. The work is divided between <b>two</b> layers: client and server.",
      "<b>Server handles:</b> <b>query and transaction functionality related to SQL processing</b>.",
      "<b>Client handles:</b> <b>user interface programs and application programs</b>.",
      "Once the <b>connection</b> is created, the client program can communicate with the DBMS.",
      "<b>Open Database Connectivity (ODBC):</b> provides an <b>application programming interface (API)</b> that allows <b>client-side programs to call the DBMS</b>. Both client and server machines must have the necessary software installed.",
      "<b>JDBC:</b> allows <b>Java client programs</b> to access one or more DBMSs through a <b>standard interface</b> (used in Lecture 8).",
      "<b>The drawing:</b><br>Client: user interface + application programs<br>↕ network (ODBC / JDBC)<br>Server: DBMS + database (SQL processing)"
     ],
     "fig": [
      "db-two-tier"
     ],
     "figAt": {
      "db-two-tier": 5
     },
     "figH": {
      "db-two-tier": "Where does the work happen?"
     }
    },
    {
     "h": "Three-tier and n-tier architectures for Web applications",
     "pts": [
      "Asked in <b>four papers</b>. The change from two-tier: an <b>application server or Web server</b> is an <b>intermediate layer between the client and the database server</b>. It <b>runs application programs and stores business rules</b>. The doctors' model answer starts: <b>\"The three tiers are: user interface, application rules, and data access.\"</b>",
      "<b>(1) Presentation layer</b> (client): <b>displays information to the user and allows data entry</b>.",
      "<b>(2) Business logic layer</b> (application server or Web server): <b>handles intermediate rules and constraints</b> before data is passed <b>up to the user or down to the DBMS</b>.",
      "The middle layer can also act as a <b>Web server</b>: it <b>retrieves query results from the database server and formats them into dynamic Web pages</b> that are viewed by the Web browser at the client side.",
      "<b>(3) Bottom layer</b> (database services layer, database server): <b>includes all data management services</b>.",
      "<b>N-tier:</b> <b>divide the layers between the user and the stored data further into finer components</b>.",
      "<b>Worked example (a student opens the results page):</b> (1) the browser shows the page and takes the student number: presentation. (2) The Web server checks that the student may see the result and prepares the query: business logic. (3) The database server runs the query and returns the grades: database services. (4) The Web server formats the grades into a Web page, and the browser displays it.",
      "<b>Slide note:</b> the slide titled \"Two-tier\" (23) already describes the application server and n-tier. That intermediate layer belongs to the <b>three-tier</b> answer."
     ],
     "table": [
      [
       "Tier",
       "Common names (slide 24)",
       "Layer"
      ],
      [
       "Client",
       "GUI, Web interface",
       "Presentation layer"
      ],
      [
       "Application server or Web server",
       "Application programs, Web pages",
       "Business logic layer"
      ],
      [
       "Database server",
       "Database management system",
       "Database services layer"
      ]
     ],
     "fig": [
      "db-three-tier"
     ],
     "figAt": {
      "db-three-tier": 6
     },
     "figH": {
      "db-three-tier": "A student opens the results page"
     }
    }
   ],
   "cards": [
    [
     "Data model",
     "A collection of concepts that describe the structure of a database: data types, relationships, and constraints."
    ],
    [
     "Three categories of data models",
     "1. High-level or conceptual. 2. Representational. 3. Low-level or physical."
    ],
    [
     "Entity, attribute, relationship",
     "Entity: a real-world object or concept (employee). Attribute: a property that describes an entity (salary). Relationship: an association among two or more entities (works-on)."
    ],
    [
     "Representational data models: which ones?",
     "Relational (widely used), network and hierarchical (legacy models), and the object data model."
    ],
    [
     "Access path",
     "A structure that makes the search for particular database records efficient. Example: an index."
    ],
    [
     "Database schema",
     "The description of a database, specified during database design and not expected to change frequently."
    ],
    [
     "Database state or snapshot",
     "The data in the database at a particular moment in time: the current set of occurrences or instances."
    ],
    [
     "Schema diagram and schema construct",
     "Diagram: displays the structure of each record type but not the actual instances. Construct: each object in the schema, such as STUDENT."
    ],
    [
     "Initial state, valid state, schema evolution",
     "Initial: loaded with the initial data. Valid: satisfies the structure and constraints of the schema. Evolution: changes applied to the schema as requirements change."
    ],
    [
     "Three levels of the three-schema architecture",
     "Internal: physical storage structure. Conceptual: structure of the whole database for a community of users. External or view: the part a particular user group is interested in."
    ],
    [
     "Mapping",
     "Transforming requests and results between two levels: external/conceptual and conceptual/internal."
    ],
    [
     "Logical data independence",
     "The capacity to change the conceptual schema without having to change external schemas or application programs."
    ],
    [
     "Physical data independence",
     "The capacity to change the internal schema without having to change the conceptual schema."
    ],
    [
     "DDL vs DML",
     "DDL defines the schemas. DML allows retrieval, insertion, deletion and modification of data."
    ],
    [
     "High-level vs low-level DML",
     "High-level (nonprocedural): used on its own, set-at-a-time. Low-level (procedural): must be embedded in a programming language, record-at-a-time."
    ],
    [
     "Seven DBMS interfaces",
     "Menu-based, forms-based, graphical, natural language, speech input and output, for parametric users, for the DBA."
    ],
    [
     "Four database system utilities",
     "Loading, backup, database storage reorganization, performance monitoring."
    ],
    [
     "Incremental backup",
     "A backup where only changes since the previous backup are recorded."
    ],
    [
     "Centralized DBMS architecture",
     "All DBMS functionality, application program execution, and user interface processing are carried out on one machine (mainframe)."
    ],
    [
     "Client and server",
     "Client: a user machine that provides user interface capabilities and local processing. Server: hardware and software that provides services to the client machines."
    ],
    [
     "ODBC vs JDBC",
     "ODBC: provides an API that allows client-side programs to call the DBMS. JDBC: allows Java client programs to access one or more DBMSs through a standard interface."
    ],
    [
     "Layers of the three-tier architecture",
     "Presentation layer (client), business logic layer (application or Web server), database services layer (database server)."
    ]
   ],
   "qa": [
    [
     "Describe the three-tier architectures for Web applications.",
     "An application server or Web server is an intermediate layer between the client and the database server. 1. Presentation layer (client: GUI, Web browser): displays information to the user and allows data entry. 2. Business logic layer (application server or Web server): handles intermediate rules and constraints before data is passed up to the user or down to the DBMS. It runs application programs and stores business rules. It can also act as a Web server, which retrieves query results from the database server and formats them into dynamic Web pages that are viewed by the Web browser at the client side. 3. Bottom layer, database services (database server): includes all data management services. Draw three boxes one under the other with two-way arrows between them. If the layers are divided further into finer components, the architecture is called n-tier.",
     "Revision sheet, Topic 02"
    ],
    [
     "Describe the two-tier client/server architectures for DBMSs.",
     "The work is divided between a client and a server connected by a network. The server handles query and transaction functionality related to SQL processing. The client handles user interface programs and application programs. Once the connection is created, the client program can communicate with the DBMS. Open Database Connectivity (ODBC) provides an application programming interface (API) that allows client-side programs to call the DBMS; both client and server machines must have the necessary software installed. JDBC allows Java client programs to access one or more DBMSs through a standard interface.",
     "Revision sheet, Topic 02"
    ],
    [
     "Describe the centralized DBMSs architecture.",
     "1. All DBMS functionality, application program execution, and user interface processing are carried out on one machine (mainframe computers). Users work on terminals connected to it by a network. 2. As prices of hardware declined, most users replaced their terminals with PCs and workstations. 3. Gradually, DBMS systems started to exploit the available processing power at the user side, which led to client/server DBMS architectures.",
     "Revision sheet, Topic 02"
    ],
    [
     "Describe the client/server architecture.",
     "Specialized servers offer specific functionalities to many client machines through a network. File server: maintains the files of the client machines. Printer server: connected to various printers, and all print requests by the clients are forwarded to it. Web servers or e-mail servers. Client machines provide the user with appropriate interfaces to utilize these servers and with local processing power to run local applications. A client is a user machine that provides user interface capabilities and local processing. A server is a system containing both hardware and software that provides services to the client machines, such as file access, printing, archiving, or database access.",
     "Revision sheet, Topic 02"
    ],
    [
     "Describe the categories of data models.",
     "1. High-level or conceptual data models (ERD): close to the way many users perceive data. They use entities (real-world objects or concepts, such as an employee), attributes (properties that further describe an entity, such as name or salary) and relationships (associations among two or more entities, such as works-on). 2. Representational data models: easily understood by end users; they hide many details of data storage on disk but can be implemented on a computer system directly. They are used most frequently in traditional commercial DBMSs: the relational model, the legacy network and hierarchical models, and the object data model. 3. Low-level or physical data models: describe how data is stored as files in the computer: record formats, record orderings and access paths. An access path, such as an index, makes the search for particular records efficient.",
     "Revision sheet, Topic 02"
    ],
    [
     "Describe the three-schema architecture.",
     "Its goal is to separate the user applications from the physical database. 1. Internal level: describes the physical storage structure of the database. 2. Conceptual level: describes the structure of the whole database for a community of users. 3. External or view level: describes the part of the database that a particular user group is interested in. Mappings (external/conceptual and conceptual/internal) transform requests and results between the levels. Draw: end users, external views, conceptual schema, internal schema, stored database.",
     "Revision sheet, Topic 02"
    ],
    [
     "Data independence can be classified into two types. Describe them.",
     "Data independence is the capacity to change the schema at one level of a database system without having to change the schema at the next higher level. 1. Logical data independence: the capacity to change the conceptual schema without having to change external schemas or application programs. Example: adding a field to a file. 2. Physical data independence: the capacity to change the internal schema without having to change the conceptual schema. Example: creating an index. When the schema is changed at some level, the next higher level remains unchanged; only the mapping between the two levels is changed.",
     "Revision sheet, Topic 02"
    ],
    [
     "Describe the database system utilities.",
     "1. Loading: loads existing data files into the database. 2. Backup: creates a backup copy of the database. Incremental backups are also often used, where only changes since the previous backup are recorded. 3. Database storage reorganization: reorganizes a set of database files into different file organizations. 4. Performance monitoring: monitors database usage and provides statistics to the DBA, who uses them in making decisions such as whether or not to reorganize files.",
     "Revision sheet, Topic 02"
    ],
    [
     "Differentiate between DDL and DML.",
     "DDL (data definition language) is used by the DBA and database designers to define the schemas; its descriptions are stored in the catalog. Example in SQL: CREATE TABLE. DML (data manipulation language) is used to retrieve, insert, delete and modify the data. Examples in SQL: SELECT, INSERT, DELETE, UPDATE. A DML can be high-level (nonprocedural, set-at-a-time, usable on its own) or low-level (procedural, record-at-a-time, embedded in a programming language).",
     "Book, exercise 2.6.1"
    ]
   ],
   "quiz": [
    {
     "q": "Which data model category is closest to the way many users perceive data?",
     "o": [
      [
       "High-level or conceptual",
       "Correct. Conceptual data models use entities, attributes and relationships, which are close to how users think."
      ],
      [
       "Low-level or physical",
       "Physical models describe record formats, orderings and access paths, which are meant for computer specialists."
      ],
      [
       "Hierarchical",
       "The hierarchical model is one legacy representational model, not the category closest to the users."
      ],
      [
       "Representational",
       "It is easily understood by end users, but it stands between the users and the storage; the closest one is conceptual."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which data models does the course book call <b>legacy</b> data models?",
     "o": [
      [
       "Relational and object",
       "The relational model is widely used today, and the object model is a new family of implementation models."
      ],
      [
       "Conceptual and physical",
       "These are two categories of data models, not old implementation models."
      ],
      [
       "Network and hierarchical",
       "Correct. They have been widely used in the past, so they are called legacy models. Slide 6 puts the word beside relational by mistake."
      ],
      [
       "Entity and relationship",
       "Entity and relationship are concepts inside the conceptual (ER) model, not models of their own."
      ]
     ],
     "a": 2
    },
    {
     "q": "In \"an employee works on a project and has a salary\", the <b>salary</b> is:",
     "o": [
      [
       "an entity",
       "The entities here are employee and project, which are real-world objects; salary only describes one of them."
      ],
      [
       "an attribute",
       "Correct. It is a property of interest that further describes the entity employee."
      ],
      [
       "a relationship",
       "The relationship is works-on, the association between employee and project."
      ],
      [
       "an access path",
       "An access path is a storage structure for fast search, such as an index."
      ]
     ],
     "a": 1
    },
    {
     "q": "The description of a database, specified during design and not expected to change frequently, is the:",
     "o": [
      [
       "database state",
       "The state is the data at one moment, and it changes with every update."
      ],
      [
       "database snapshot",
       "Snapshot is another name for the database state, so it is the data and not the description."
      ],
      [
       "database utility",
       "A utility is a program that helps the DBA, such as backup or performance monitoring."
      ],
      [
       "database schema",
       "Correct. The schema describes the database and is stored as meta-data in the catalog."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: a schema diagram displays the actual records of every file.",
     "o": [
      [
       "True",
       "It shows the structure of each record type, for example the four fields of STUDENT, but no students."
      ],
      [
       "False",
       "Correct. It displays the structure of each record type but not the actual instances of records."
      ]
     ],
     "a": 1
    },
    {
     "q": "We insert a new student into STUDENT. What changed?",
     "o": [
      [
       "The database state only",
       "Correct. The data at this moment changed, while the description of STUDENT stayed the same."
      ],
      [
       "The database schema only",
       "The schema changes when the structure changes, for example when a field is added."
      ],
      [
       "Both the schema and the state",
       "The structure of STUDENT is still the same four fields, so the schema did not change."
      ],
      [
       "The internal schema and the mappings",
       "These describe how files are stored and connected to the conceptual level; one more record does not change them."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which level describes the structure of the <b>whole</b> database for a community of users?",
     "o": [
      [
       "Internal level",
       "The internal level describes the physical storage structure of the database."
      ],
      [
       "External level",
       "The external level describes only the part that a particular user group is interested in."
      ],
      [
       "Conceptual level",
       "Correct. It describes entities, data types, relationships and constraints of the whole database, without storage details."
      ],
      [
       "View level",
       "View level is another name for the external level, so it shows only one part."
      ]
     ],
     "a": 2
    },
    {
     "q": "The DBA creates an index to make searching faster, and no other schema is changed. This is an example of:",
     "o": [
      [
       "logical data independence",
       "Logical independence is about changing the conceptual schema; an index belongs to the internal schema."
      ],
      [
       "schema evolution of the external level",
       "The views of the users are not changed at all here; only the storage is."
      ],
      [
       "program-operation independence",
       "That one is about calling operations by their interface, not about storage structures."
      ],
      [
       "physical data independence",
       "Correct. The internal schema changed and the conceptual schema did not have to change."
      ]
     ],
     "a": 3
    },
    {
     "q": "When the schema is changed at some level in a multiple-level DBMS, what else must change?",
     "o": [
      [
       "All application programs that use the database",
       "Avoiding this is the purpose of data independence; the programs refer to the higher level."
      ],
      [
       "Only the mapping between the two levels",
       "Correct. The schema at the next higher level remains unchanged; only the mapping between the two levels is changed."
      ],
      [
       "The schemas of all higher levels",
       "The definition says the next higher level does not have to change, so nothing above it changes either."
      ],
      [
       "Nothing, not even in the catalog",
       "The mapping information in the catalog must be updated, or requests would reach the wrong structure."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which statement describes a <b>high-level (nonprocedural)</b> DML?",
     "o": [
      [
       "It is set-at-a-time and can be used on its own",
       "Correct. One statement specifies a complex operation concisely on a set of records, as in SQL."
      ],
      [
       "It is record-at-a-time and needs loops",
       "This describes a low-level or procedural DML, which processes each record separately."
      ],
      [
       "It must be embedded in a programming language",
       "This is the condition of the low-level DML; a high-level one may be embedded but does not have to be."
      ],
      [
       "It defines the storage structures of the files",
       "Defining storage belongs to a storage definition language (SDL), not to data manipulation."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which interface uses few keystrokes for a small set of repeated operations, such as function keys for a bank teller?",
     "o": [
      [
       "Natural language interface",
       "It accepts sentences in English or another language, which needs more typing, not less."
      ],
      [
       "Interface for the DBA",
       "It gives privileged commands such as creating accounts, not repeated bank operations."
      ],
      [
       "Interface for parametric users",
       "Correct. Parametric users repeat a few operations, so the interface minimizes the number of keystrokes."
      ],
      [
       "Menu-based interface for browsing",
       "Menus lead the user step by step through lists of options; they are not made for the fastest repetition."
      ]
     ],
     "a": 2
    },
    {
     "q": "A utility records only the changes since the previous backup. This is:",
     "o": [
      [
       "loading",
       "Loading puts existing data files into the database; it does not copy the database out."
      ],
      [
       "performance monitoring",
       "Monitoring gives statistics on database usage to the DBA; it keeps no copy of the data."
      ],
      [
       "a full backup of the database",
       "A full backup copies the entire database every time, not only the changes."
      ],
      [
       "an incremental backup",
       "Correct. Incremental backups record only changes since the previous backup, which saves storage space."
      ]
     ],
     "a": 3
    },
    {
     "q": "In a <b>centralized</b> DBMS architecture, where do the application programs run?",
     "o": [
      [
       "On the terminals of the users",
       "Terminals only display; they have no processing of their own for the application."
      ],
      [
       "On the one central machine",
       "Correct. DBMS functionality, application program execution and user interface processing are all carried out there."
      ],
      [
       "On a separate application server",
       "A separate application server appears in the three-tier architecture, not in the centralized one."
      ],
      [
       "On the PC of each user",
       "Running programs on the user PC is the idea of client/server, which came after the centralized systems."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the <b>two-tier</b> architecture for DBMSs, what does the server handle?",
     "o": [
      [
       "Query and transaction functionality related to SQL",
       "Correct. The server does the SQL processing; the client keeps the interface and application programs."
      ],
      [
       "User interface programs and application programs",
       "These two are handled by the client side in the two-tier architecture."
      ],
      [
       "Only printing and e-mail for the clients",
       "These are jobs of printer and e-mail servers; the question is about the DBMS server."
      ],
      [
       "Displaying dynamic Web pages to the user",
       "Pages are displayed by the browser at the client side, and they are prepared by a middle tier."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which standard allows <b>Java</b> client programs to access one or more DBMSs through a standard interface?",
     "o": [
      [
       "ODBC",
       "ODBC provides an API for client-side programs in general; the one made for Java programs is JDBC."
      ],
      [
       "DDL",
       "DDL is the language that defines the schemas; it does not connect programs to a DBMS."
      ],
      [
       "JDBC",
       "Correct. JDBC allows Java client programs to access one or more DBMSs through a standard interface."
      ],
      [
       "GUI",
       "A GUI is a graphical interface for people, not a connection standard for programs."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the three-tier architecture, which layer handles the rules and constraints before data is passed up to the user or down to the DBMS?",
     "o": [
      [
       "Presentation layer",
       "It displays information to the user and allows data entry at the client side."
      ],
      [
       "Database services layer",
       "It is the bottom layer and includes the data management services."
      ],
      [
       "Internal schema level",
       "This is a level of the three-schema architecture, which describes data and not machines."
      ],
      [
       "Business logic layer",
       "Correct. It is the middle layer, on the application server or Web server, and it stores the business rules."
      ]
     ],
     "a": 3
    }
   ]
  },
  {
   "n": 3,
   "title": "Chapter 3 (part 1): The Relational Model and its Constraints",
   "notes": [
    {
     "h": "The relational model: relation, tuple, attribute",
     "pts": [
      "The relational model <b>represents the database as a collection of relations</b>. Each relation looks like a <b>table of values</b>.",
      "<b>Row:</b> represents a collection of related data values. It represents a <b>fact</b> that typically corresponds to a real-world entity or relationship. In the formal language a row is called a <b>tuple</b>.",
      "<b>Table name and column names</b> help to interpret the meaning of the values in each row. In the formal language a column is called an <b>attribute</b>.",
      "<b>Three names for the same things:</b> table = relation, row = tuple, column = attribute. In an exam answer use the formal names.",
      "<b>Figure, relation STUDENT</b> (table above): the relation name is STUDENT, the seven column headers are the attributes, and the five rows are the tuples. NULL appears where a student has no known value, for example the Office_phone of Benjamin Bayer and the Home_phone of Dick Davidson."
     ],
     "table": [
      [
       "Name",
       "Ssn",
       "Home_phone",
       "Address",
       "Office_phone",
       "Age",
       "Gpa"
      ],
      [
       "Benjamin Bayer",
       "305-61-2435",
       "(817)373-1616",
       "2918 Bluebonnet Lane",
       "NULL",
       "19",
       "3.21"
      ],
      [
       "Chung-cha Kim",
       "381-62-1245",
       "(817)375-4409",
       "125 Kirby Road",
       "NULL",
       "18",
       "2.89"
      ],
      [
       "Dick Davidson",
       "422-11-2320",
       "NULL",
       "3452 Elgin Road",
       "(817)749-1253",
       "25",
       "3.53"
      ],
      [
       "Rohan Panchal",
       "489-22-1100",
       "(817)376-9821",
       "265 Lark Lane",
       "(817)749-6492",
       "28",
       "3.93"
      ],
      [
       "Barbara Benson",
       "533-69-1238",
       "(817)839-8461",
       "7384 Fontana Lane",
       "NULL",
       "19",
       "3.25"
      ]
     ]
    },
    {
     "h": "Domains, relation schema, degree and relation state",
     "pts": [
      "<b>Domain D:</b> a set of valid values. <b>Names:</b> the set of character strings that represent names. <b>Ages:</b> each must be an integer value between 15 and 80.",
      "<b>Atomic:</b> each value in the domain is <b>indivisible</b>: the model does not split it into parts.",
      "<b>Relation schema R:</b> denoted by R(A1, A2, ..., An). It is made up of a relation name R and a list of attributes A1, A2, ..., An.",
      "<b>Degree (or arity) of a relation:</b> the number of attributes n of its relation schema. It counts <b>columns</b>, not rows.",
      "<b>A relation of degree seven:</b> STUDENT(Name, Ssn, Home_phone, Address, Office_phone, Age, Gpa).",
      "<b>With the data type of each attribute:</b> STUDENT(Name: string, Ssn: string, Home_phone: string, Address: string, Office_phone: string, Age: integer, Gpa: real).",
      "<b>Relation state r of R:</b> a set of n-tuples r = {t1, t2, ..., tm}. Each n-tuple t is an ordered list of n values t = &lt;v1, v2, ..., vn&gt;, and each value vi, 1 ≤ i ≤ n, is an element of <b>dom(Ai)</b> or is a <b>NULL</b> value. (The slide forgets the closing &gt; ‡.)",
      "<b>dom(Ai)</b> means \"the domain of attribute Ai\". Example: if dom(Age) is the integers from 15 to 80, then 19 is allowed, 12 is not, and NULL is allowed unless a constraint forbids it.",
      "<b>Schema or state?</b> The schema (the description) rarely changes; the state changes with every insert, delete or update. In the figure n = 7 attributes and m = 5 tuples."
     ],
     "formula": [
      "R(A1, A2, ..., An)          relation schema, degree n",
      "r = {t1, t2, ..., tm}       relation state, m tuples",
      "t = <v1, v2, ..., vn>       each vi in dom(Ai) or NULL"
     ],
     "fig": [
      "db-relation-parts"
     ],
     "figAt": {
      "db-relation-parts": 8
     },
     "figH": {
      "db-relation-parts": "The STUDENT relation, one name at a time"
     }
    },
    {
     "h": "Characteristics of relations: order, atomic values, NULL",
     "pts": [
      "<b>Ordering of tuples:</b> a relation is defined as a <b>set</b> of tuples, and the elements of a set have <b>no order</b> among them. The slide shows STUDENT again with its five rows in another order (Davidson, Benson, Panchal, Kim, Bayer): it is the <b>same relation</b>.",
      "<b>Ordering of values within a tuple:</b> the order of attributes and values is not that important, <b>as long as the correspondence between attributes and values is maintained</b>.",
      "<b>Alternative definition of a relation:</b> a tuple is considered as a <b>set of (&lt;attribute&gt;, &lt;value&gt;) pairs</b>, for example {(Name, Dick Davidson), (Age, 25)}. Each value carries its attribute name, so order does not matter at all.",
      "<b>The course uses the first definition:</b> the attributes, and the values within tuples, <b>are ordered</b>.",
      "<b>Values in tuples:</b> each value in a tuple is <b>atomic (indivisible)</b>. This is called the <b>flat relational model</b>: composite and multivalued attributes are <b>not allowed</b>.",
      "<b>Multivalued attributes</b> must be represented by <b>separate relations</b>. Example: the locations of a department are in the relation DEPT_LOCATIONS, one row for each location.",
      "<b>Composite attributes</b> are represented only by their <b>simple component attributes</b> in the basic relational model. Example: Name of an employee becomes Fname, Minit and Lname.",
      "<b>NULL values</b> are used for attributes that may be unknown or may not apply to a tuple. <b>Three meanings:</b> (1) value unknown; (2) value exists but is not available; (3) attribute does not apply to this tuple (also known as value undefined).",
      "<b>Examples from the course book:</b> does not apply: Apartment_number of a single-family home, College_degrees of a person with no degree. Exists but is missing: the Height of a person. Not known whether it exists: the Home_phone of a person.",
      "NULL is <b>not</b> zero and <b>not</b> an empty string: it means that there is no value ‡."
     ]
    },
    {
     "h": "Relational model notation",
     "pts": [
      "<b>STUDENT</b> alone (the name of a relation schema) also indicates the <b>current set of tuples</b> in that relation, which is its state.",
      "<b>STUDENT(Name, Ssn, ...)</b> refers <b>only to the relation schema</b>.",
      "<b>R.A</b>, the dot notation: attribute A qualified with the relation R. Example: STUDENT.Name, EMPLOYEE.Ssn. It is needed when two relations have an attribute with the same name, such as DEPARTMENT.Dnumber and DEPT_LOCATIONS.Dnumber.",
      "<b>t = &lt;v1, v2, ..., vn&gt;</b> is an n-tuple t in a relation r(R), where vi is the value corresponding to attribute Ai.",
      "<b>t[Ai]</b> and <b>t.Ai</b> both refer to the value vi in t for attribute Ai.",
      "<b>t[Au, Aw, ..., Az]</b> and <b>t.(Au, Aw, ..., Az)</b> refer to the <b>subtuple</b> of values &lt;vu, vw, ..., vz&gt; from t.",
      "<b>Worked example</b> ‡ with the figure. Take t = &lt;'Dick Davidson', '422-11-2320', NULL, '3452 Elgin Road', '(817)749-1253', 25, 3.53&gt;. Then t[Name] = &lt;'Dick Davidson'&gt;, t.Age = 25, and t[Ssn, Gpa, Age] = &lt;'422-11-2320', 3.53, 25&gt;. The values come in the order <b>you wrote</b> the attributes."
     ]
    },
    {
     "h": "Relational model constraints: three categories, and domain constraints",
     "pts": [
      "<b>Constraints</b> are restrictions on the actual values in a database state. They are derived from the rules in the <b>miniworld</b> that the database represents.",
      "<b>1. Model-based (implicit) constraints:</b> inherent in the data model itself. Example: a relation is a set, so it has no duplicate tuples ‡.",
      "<b>2. Schema-based (explicit) constraints:</b> can be directly expressed in the schemas of the data model, by specifying them in the <b>DDL</b>. These are the domain, key, NOT NULL, entity integrity and referential integrity constraints.",
      "<b>3. Application-based constraints (semantic constraints, or business rules):</b> cannot be directly expressed in the schemas. They are expressed and enforced by the <b>application program</b>.",
      "<b>Domain constraints:</b> each value must come from the domain of its attribute. The data types of domains typically include: numeric data types for integers and real numbers; characters; Booleans; fixed-length strings; variable-length strings; date and time; a subrange of values; other special data types.",
      "<b>Example of a violation:</b> Age = 'ten' (wrong type), or Age = 12 when the domain is the subrange 15 to 80."
     ],
     "table": [
      [
       "Category",
       "Other name",
       "Where it lives",
       "Example"
      ],
      [
       "Model-based",
       "Implicit",
       "Inherent in the data model",
       "No duplicate tuples in a relation ‡"
      ],
      [
       "Schema-based",
       "Explicit",
       "Specified in the DDL",
       "PRIMARY KEY, FOREIGN KEY"
      ],
      [
       "Application-based",
       "Semantic, business rules",
       "Application program",
       "Salary not above the supervisor's salary"
      ]
     ]
    },
    {
     "h": "Key constraints: superkey, key, candidate key, primary key",
     "pts": [
      "<b>Superkey (SK):</b> a set of attributes such that <b>no two distinct tuples have the same value for SK</b>. It may contain extra attributes that are not needed. The set of all attributes is always a superkey ‡.",
      "<b>Key:</b> satisfies <b>two properties</b>. (1) Two distinct tuples in any state of the relation cannot have identical values for (all) the attributes in the key. (2) It is a <b>minimal superkey</b>: we cannot remove any attribute and still have the uniqueness constraint in condition 1 hold.",
      "<b>Candidate key:</b> a relation schema may have more than one key. Each of the keys is called a candidate key.",
      "<b>Primary key (PK):</b> the one <b>designated among the candidate keys</b> to identify the tuples of the relation. Its attributes are <b>underlined</b>. The other candidate keys are called unique (or alternate) keys ‡.",
      "<b>Composite key</b> (course book): several attributes together form a key; the <b>combination</b> of values must be distinct, and the key must be minimal. Example: {Essn, Pno} of WORKS_ON. In the book's CAR entity, Registration is a composite key made of State and Number; neither of the two is a key on its own.",
      "<b>Figure, relation CAR</b> (table above): it has <b>two candidate keys</b>, License_number and Engine_serial_number. License_number is underlined, so it is the primary key.",
      "<b>Test it on CAR:</b> {License_number, Make} is a superkey but <b>not a key</b>: remove Make and License_number is still unique. {Make} is not even a superkey: Oldsmobile appears twice. {Year} is not one either: 04 appears twice.",
      "<b>A key is a property of the schema, not of one state.</b> In this state no two cars have the same Model, but Model is not a key: tomorrow a second Camry may be inserted.",
      "<b>Chain to remember:</b> every primary key is a candidate key, every candidate key is a superkey, but not every superkey is a key."
     ],
     "table": [
      [
       "License_number (PK)",
       "Engine_serial_number",
       "Make",
       "Model",
       "Year"
      ],
      [
       "Texas ABC-739",
       "A69352",
       "Ford",
       "Mustang",
       "02"
      ],
      [
       "Florida TVP-347",
       "B43696",
       "Oldsmobile",
       "Cutlass",
       "05"
      ],
      [
       "New York MPO-22",
       "X83554",
       "Oldsmobile",
       "Delta",
       "01"
      ],
      [
       "California 432-TFY",
       "C43742",
       "Mercedes",
       "190-D",
       "99"
      ],
      [
       "California RSK-629",
       "Y82935",
       "Toyota",
       "Camry",
       "04"
      ],
      [
       "Texas RSK-629",
       "U028365",
       "Jaguar",
       "XJS",
       "04"
      ]
     ],
     "fig": [
      "db-car-keys"
     ],
     "figAt": {
      "db-car-keys": 7
     },
     "figH": {
      "db-car-keys": "Superkey, candidate key, or neither? Test it on CAR"
     }
    },
    {
     "h": "Relational database schema and state",
     "pts": [
      "<b>Relational database schema S:</b> a set of relation schemas S = {R1, R2, ..., Rm} <b>and</b> a set of integrity constraints IC.",
      "<b>Relational database state:</b> a set of relation states DB = {r1, r2, ..., rm}. Each ri is a state of Ri, and the ri relation states satisfy the integrity constraints specified in IC.",
      "<b>Invalid state:</b> does <b>not obey all</b> the integrity constraints. One broken constraint is enough.",
      "<b>Valid state:</b> satisfies <b>all</b> the integrity constraints.",
      "<b>COMPANY</b> has m = 6 relation schemas: EMPLOYEE, DEPARTMENT, DEPT_LOCATIONS, PROJECT, WORKS_ON and DEPENDENT."
     ],
     "formula": [
      "S  = {R1, R2, ..., Rm} and IC     schema",
      "DB = {r1, r2, ..., rm}            state",
      "valid state   = all constraints in IC hold",
      "invalid state = at least one is broken"
     ]
    },
    {
     "h": "Entity integrity, referential integrity and foreign keys",
     "pts": [
      "<b>Entity integrity constraint:</b> <b>no primary key value can be NULL</b>. Reason: the primary key identifies each tuple, and a tuple with a NULL key could not be identified ‡. In a composite primary key no part can be NULL ‡.",
      "<b>Referential integrity constraint:</b> specified <b>between two relations</b>; it maintains the <b>consistency among tuples</b> in the two relations.",
      "<b>Foreign key (FK):</b> a set of attributes in the referencing relation R1 that refers to the primary key PK of the referenced relation R2.",
      "<b>Foreign key rule 1:</b> the attributes in FK have the <b>same domain(s)</b> as the primary key attributes PK.",
      "<b>Foreign key rule 2:</b> the value of FK in a tuple t1 of the current state r1(R1) <b>either occurs as a value of PK</b> for some tuple t2 in the current state r2(R2), <b>or is NULL</b>.",
      "<b>Example, Dno of EMPLOYEE refers to Dnumber of DEPARTMENT.</b> The departments are 5, 4 and 1, so Dno = 5 is legal and Dno = 7 is a violation. NULL would obey rule 2, unless Dno is declared NOT NULL.",
      "<b>A foreign key can refer to its own relation:</b> Super_ssn of EMPLOYEE refers to Ssn of EMPLOYEE. James Borg has Super_ssn = NULL because he has no supervisor.",
      "<b>Diagram:</b> referential integrity constraints are displayed by a <b>directed arc (arrow) from each foreign key to the relation it references</b>.",
      "All integrity constraints should be specified on the relational database schema."
     ]
    },
    {
     "h": "Other types of constraints",
     "pts": [
      "<b>Semantic integrity constraints:</b> for example, the salary of an employee should not exceed the salary of the employee's supervisor. They can be specified with <b>triggers and assertions</b>, but it is more common to check these types of constraints <b>within the application programs</b>.",
      "<b>Functional dependency constraint:</b> establishes a functional relationship among two sets of attributes X and Y. The value of X determines a <b>unique</b> value of Y. It is written X → Y. Example ‡: Ssn → Lname.",
      "<b>State constraints:</b> define the constraints that a <b>valid state</b> of the database must satisfy. Keys, entity integrity and referential integrity are state constraints ‡.",
      "<b>Transition constraints:</b> defined to deal with <b>state changes</b> in the database. Example: the salary of an employee can only increase. To check it you must compare the old state with the new state.",
      "<b>State or transition?</b> \"Salary must be more than 0\" looks at one state: state constraint. \"Salary can only increase\" compares two states: transition constraint ‡."
     ],
     "fig": [
      "db-salary-rules"
     ],
     "figAt": {
      "db-salary-rules": 4
     },
     "figH": {
      "db-salary-rules": "One new salary, three rules"
     }
    },
    {
     "h": "The COMPANY database state (the figures used all term)",
     "pts": [
      "The two slides show <b>one possible database state</b> for the COMPANY schema. The table above is <b>EMPLOYEE</b> (8 tuples, degree 10, primary key Ssn). Every example in the next sections uses these values.",
      "<b>DEPARTMENT</b> (primary key Dnumber):<pre>Dname          Dnumber Mgr_ssn\nResearch       5       333445555\nAdministration 4       987654321\nHeadquarters   1       888665555</pre>The fourth column, Mgr_start_date, is 1988-05-22, 1995-01-01 and 1981-06-19 in the same order.",
      "<b>DEPT_LOCATIONS</b> (primary key {Dnumber, Dlocation}): (1, Houston), (4, Stafford), (5, Bellaire), (5, Sugarland), (5, Houston). Department 5 has three locations, so Dnumber alone repeats and cannot be the key.",
      "<b>PROJECT</b> (primary key Pnumber):<pre>Pname           Pnumber Plocation Dnum\nProductX        1       Bellaire  5\nProductY        2       Sugarland 5\nProductZ        3       Houston   5\nComputerization 10      Stafford  4\nReorganization  20      Houston   1\nNewbenefits     30      Stafford  4</pre>",
      "<b>WORKS_ON</b> (primary key {Essn, Pno}), 16 tuples:<pre>Essn      Pno Hours\n123456789 1   32.5\n123456789 2   7.5\n666884444 3   40.0\n453453453 1   20.0\n453453453 2   20.0\n333445555 2   10.0\n333445555 3   10.0\n333445555 10  10.0\n333445555 20  10.0\n999887777 30  30.0\n999887777 10  10.0\n987987987 10  35.0\n987987987 30  5.0\n987654321 30  20.0\n987654321 20  15.0\n888665555 20  NULL</pre>The last Hours value is NULL, so in this state NULL is permitted for Hours (the CREATE TABLE of Lecture 5 says NOT NULL: the two slides disagree ‡).",
      "<b>DEPENDENT</b> (primary key {Essn, Dependent_name}), 7 tuples:<pre>Essn      Dependent_name Relationship\n333445555 Alice          Daughter\n333445555 Theodore       Son\n333445555 Joy            Spouse\n987654321 Abner          Spouse\n123456789 Michael        Son\n123456789 Alice          Daughter\n123456789 Elizabeth      Spouse</pre>The slide also has the columns Sex and Bdate. Alice appears twice, with two different employees, so the name alone is not a key."
     ],
     "table": [
      [
       "Fname",
       "Minit",
       "Lname",
       "Ssn (PK)",
       "Bdate",
       "Address",
       "Sex",
       "Salary",
       "Super_ssn",
       "Dno"
      ],
      [
       "John",
       "B",
       "Smith",
       "123456789",
       "1965-01-09",
       "731 Fondren, Houston, TX",
       "M",
       "30000",
       "333445555",
       "5"
      ],
      [
       "Franklin",
       "T",
       "Wong",
       "333445555",
       "1955-12-08",
       "638 Voss, Houston, TX",
       "M",
       "40000",
       "888665555",
       "5"
      ],
      [
       "Alicia",
       "J",
       "Zelaya",
       "999887777",
       "1968-01-19",
       "3321 Castle, Spring, TX",
       "F",
       "25000",
       "987654321",
       "4"
      ],
      [
       "Jennifer",
       "S",
       "Wallace",
       "987654321",
       "1941-06-20",
       "291 Berry, Bellaire, TX",
       "F",
       "43000",
       "888665555",
       "4"
      ],
      [
       "Ramesh",
       "K",
       "Narayan",
       "666884444",
       "1962-09-15",
       "975 Fire Oak, Humble, TX",
       "M",
       "38000",
       "333445555",
       "5"
      ],
      [
       "Joyce",
       "A",
       "English",
       "453453453",
       "1972-07-31",
       "5631 Rice, Houston, TX",
       "F",
       "25000",
       "333445555",
       "5"
      ],
      [
       "Ahmad",
       "V",
       "Jabbar",
       "987987987",
       "1969-03-29",
       "980 Dallas, Houston, TX",
       "M",
       "25000",
       "987654321",
       "4"
      ],
      [
       "James",
       "E",
       "Borg",
       "888665555",
       "1937-11-10",
       "450 Stone, Houston, TX",
       "M",
       "55000",
       "NULL",
       "1"
      ]
     ],
     "fig": [
      "db-company-follow"
     ],
     "figAt": {
      "db-company-follow": 5
     },
     "figH": {
      "db-company-follow": "Follow one employee through the six relations"
     }
    },
    {
     "h": "Referential integrity arrows of COMPANY",
     "pts": [
      "The figure draws each relation as a row of boxes, underlines the primary key, and draws <b>one arrow for each foreign key</b>, from the foreign key to the primary key it refers to. This is the \"referential constraints schema\" that the exams ask you to draw.",
      "There are <b>8 arrows</b>: four of them end at EMPLOYEE.Ssn, three at DEPARTMENT.Dnumber and one at PROJECT.Pnumber (table above).",
      "<b>The names may differ:</b> Dno, Dnum and Dnumber are three names, but all hold department numbers. The domain must be the same, not the name.",
      "<b>A foreign key may be part of a primary key:</b> Essn and Pno in WORKS_ON, Essn in DEPENDENT, Dnumber in DEPT_LOCATIONS. Such a foreign key can never be NULL, because of entity integrity."
     ],
     "table": [
      [
       "Foreign key",
       "Refers to",
       "Meaning"
      ],
      [
       "EMPLOYEE.Super_ssn",
       "EMPLOYEE.Ssn",
       "supervisor of the employee"
      ],
      [
       "EMPLOYEE.Dno",
       "DEPARTMENT.Dnumber",
       "department of the employee"
      ],
      [
       "DEPARTMENT.Mgr_ssn",
       "EMPLOYEE.Ssn",
       "manager of the department"
      ],
      [
       "DEPT_LOCATIONS.Dnumber",
       "DEPARTMENT.Dnumber",
       "department of the location"
      ],
      [
       "PROJECT.Dnum",
       "DEPARTMENT.Dnumber",
       "controlling department"
      ],
      [
       "WORKS_ON.Essn",
       "EMPLOYEE.Ssn",
       "employee who works"
      ],
      [
       "WORKS_ON.Pno",
       "PROJECT.Pnumber",
       "project worked on"
      ],
      [
       "DEPENDENT.Essn",
       "EMPLOYEE.Ssn",
       "employee of the dependent"
      ]
     ],
     "fig": [
      "db-fk-arrows"
     ],
     "figAt": {
      "db-fk-arrows": 1
     },
     "figH": {
      "db-fk-arrows": "The eight arrows, drawn one by one"
     }
    },
    {
     "h": "Update operations and the Insert operation",
     "pts": [
      "Operations of the relational model are categorized into <b>retrievals</b> and <b>updates</b>. A retrieval only reads; it does not change the state.",
      "<b>Three basic operations change the states of relations:</b> <b>Insert</b>, <b>Delete</b>, and <b>Update (or Modify)</b>.",
      "<b>Insert</b> provides a <b>list of attribute values for a new tuple t</b> that is to be inserted into a relation R.",
      "If an insertion violates one or more constraints, the <b>default option is to reject the insertion</b>.",
      "<b>Insert can violate all four:</b> domain, key, entity integrity and referential integrity ‡. The table shows an insertion into EMPLOYEE for each case, on the COMPANY state above."
     ],
     "table": [
      [
       "New EMPLOYEE tuple (part)",
       "Result",
       "Why"
      ],
      [
       "Ssn 677678989, Dno 4, Super_ssn NULL",
       "Accepted",
       "New key, department 4 exists, no supervisor"
      ],
      [
       "Ssn 999887777, Dno 4",
       "Rejected",
       "Key constraint: Alicia Zelaya has this Ssn"
      ],
      [
       "Ssn NULL, Dno 4",
       "Rejected",
       "Entity integrity: the primary key is NULL"
      ],
      [
       "Ssn 677678989, Dno 7",
       "Rejected",
       "Referential integrity: no department 7"
      ],
      [
       "Ssn 677678989, Dno 'Research'",
       "Rejected",
       "Domain constraint: Dno must be an integer"
      ]
     ],
     "fig": [
      "db-bouncer"
     ],
     "figAt": {
      "db-bouncer": 4
     },
     "figH": {
      "db-bouncer": "The bouncer: insert, delete, update"
     }
    },
    {
     "h": "The Delete operation",
     "pts": [
      "Delete <b>can violate only referential integrity</b>: when the tuple being deleted is <b>referenced by foreign keys from other tuples</b>.",
      "<b>Restrict:</b> reject the deletion.",
      "<b>Cascade:</b> propagate the deletion by deleting the tuples that reference the tuple that is being deleted.",
      "<b>Set null or set default:</b> modify the referencing attribute values that cause the violation (to NULL, or to a default value).",
      "<b>No problem:</b> delete the WORKS_ON tuple with Essn = 999887777 and Pno = 10. Nothing refers to WORKS_ON, so the deletion is accepted.",
      "<b>Problem:</b> delete the EMPLOYEE tuple with Ssn = 999887777. Two WORKS_ON tuples refer to it. Restrict rejects the deletion; cascade also deletes the two WORKS_ON tuples (16 become 14).",
      "<b>Bigger problem:</b> delete Ssn = 333445555 (Franklin Wong). He is referenced from <b>four places</b>: Super_ssn of three employees, Mgr_ssn of department 5, four WORKS_ON tuples and three DEPENDENT tuples.",
      "<b>Set null has a limit:</b> it cannot be used if the foreign key is part of a primary key or is declared NOT NULL. WORKS_ON.Essn cannot become NULL (entity integrity) ‡."
     ],
     "table": [
      [
       "Option",
       "The referenced tuple",
       "The tuples that refer to it"
      ],
      [
       "Restrict",
       "Not deleted",
       "Not changed"
      ],
      [
       "Cascade",
       "Deleted",
       "Deleted too"
      ],
      [
       "Set null",
       "Deleted",
       "Kept, foreign key becomes NULL"
      ],
      [
       "Set default",
       "Deleted",
       "Kept, foreign key takes the default value"
      ]
     ],
     "fig": [
      "db-delete-options"
     ],
     "figAt": {
      "db-delete-options": 7
     },
     "figH": {
      "db-delete-options": "Restrict, cascade or set null: who can use it?"
     }
    },
    {
     "h": "The Update operation, transactions and OLTP",
     "pts": [
      "<b>Update (Modify)</b> changes attribute values of existing tuples. It is necessary to <b>specify a condition on attributes</b> of the relation, to select the tuple (or tuples) to be modified.",
      "<b>Attribute that is not part of a primary key nor of a foreign key:</b> usually causes no problems. Example: change the Salary of 999887777 to 28000: accepted. (The new value must still be in the domain ‡.)",
      "<b>Updating a primary key or a foreign key:</b> similar issues as with Insert and Delete. Changing a primary key is like deleting one tuple and inserting another.",
      "<b>Foreign key examples</b> for Ssn = 999887777: Dno to 1 is accepted, because department 1 exists. Dno to 7 violates referential integrity.",
      "<b>Primary key examples</b> for Ssn = 999887777: Ssn to 987654321 violates the key constraint, because Jennifer Wallace has it. Ssn to 111111111 is a new value, but WORKS_ON still refers to the old one, so it violates referential integrity unless the change is cascaded.",
      "<b>Transaction:</b> an <b>executing program</b> that includes some database operations (retrievals, insertions, deletions, updates) and <b>must leave the database in a valid or consistent state</b>.",
      "<b>Example</b> ‡: a bank transfer takes 100 from one account and adds 100 to another. Doing only the first half leaves an inconsistent state, so the two updates form one transaction.",
      "<b>OnLine Transaction Processing (OLTP) systems</b> execute transactions at rates that reach <b>several hundred per second</b>."
     ],
     "table": [
      [
       "Constraint",
       "Insert",
       "Delete",
       "Update"
      ],
      [
       "Domain",
       "can violate",
       "no",
       "can violate ‡"
      ],
      [
       "Key",
       "can violate",
       "no",
       "if the primary key changes"
      ],
      [
       "Entity integrity",
       "can violate",
       "no",
       "if the primary key becomes NULL"
      ],
      [
       "Referential integrity",
       "can violate",
       "can violate",
       "if a primary or foreign key changes"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Relational model",
     "Represents the database as a collection of relations. Each relation looks like a table of values."
    ],
    [
     "Tuple",
     "A row of a relation: a collection of related data values that represents a fact about a real-world entity or relationship."
    ],
    [
     "Attribute",
     "A column of a relation. Its name helps to interpret the meaning of the values in each row."
    ],
    [
     "Domain D",
     "A set of valid values. Example: Ages are integer values between 15 and 80."
    ],
    [
     "Atomic",
     "Each value in the domain is indivisible."
    ],
    [
     "Relation schema R(A1, A2, ..., An)",
     "A relation name R and a list of attributes A1, ..., An. It describes the relation; it has no data."
    ],
    [
     "Degree (arity) of a relation",
     "The number of attributes n of its relation schema. STUDENT has degree 7."
    ],
    [
     "Relation state",
     "A set of n-tuples r = {t1, ..., tm}. Each value vi is an element of dom(Ai) or is NULL."
    ],
    [
     "Three meanings of NULL",
     "1) Value unknown. 2) Value exists but is not available. 3) Attribute does not apply to this tuple (value undefined)."
    ],
    [
     "Flat relational model",
     "Composite and multivalued attributes are not allowed: each value in a tuple is atomic. Multivalued: a separate relation. Composite: only its simple components."
    ],
    [
     "Three categories of constraints",
     "1) Model-based or implicit: inherent in the data model. 2) Schema-based or explicit: specified in the DDL. 3) Application-based, semantic or business rules: enforced by the application program."
    ],
    [
     "Superkey",
     "A set of attributes with no two distinct tuples having the same value for it. It may contain extra attributes."
    ],
    [
     "Key: the two properties",
     "1) Two distinct tuples in any state cannot have identical values for the key. 2) It is a minimal superkey: no attribute can be removed and still keep uniqueness."
    ],
    [
     "Candidate key and primary key",
     "A relation may have more than one key; each is a candidate key. The primary key is the one designated among the candidate keys; it is underlined."
    ],
    [
     "Composite key",
     "A key made of several attributes together, such as {Essn, Pno} of WORKS_ON. It must be minimal."
    ],
    [
     "Valid and invalid state",
     "Valid state: satisfies all the integrity constraints. Invalid state: does not obey all the integrity constraints."
    ],
    [
     "Entity integrity constraint",
     "No primary key value can be NULL."
    ],
    [
     "Referential integrity constraint",
     "Specified between two relations; it maintains consistency among tuples in the two relations."
    ],
    [
     "Foreign key: the two rules",
     "1) FK has the same domain(s) as the primary key it refers to. 2) An FK value either occurs as a PK value in the referenced relation or is NULL."
    ],
    [
     "State constraint and transition constraint",
     "State: a condition that a valid state must satisfy. Transition: deals with state changes, for example the salary of an employee can only increase."
    ],
    [
     "Delete: options when the tuple is referenced",
     "Restrict: reject the deletion. Cascade: delete the referencing tuples too. Set null or set default: modify the referencing attribute values."
    ],
    [
     "Transaction and OLTP",
     "Transaction: an executing program that includes some database operations and must leave the database in a valid or consistent state. OLTP systems execute several hundred transactions per second."
    ]
   ],
   "qa": [
    [
     "Define: tuple, relation, relational database, domain, null values.",
     "Tuple: a row of a relation, a collection of related data values that represents a fact about a real-world entity or relationship.\nRelation: a table of values. Its schema R(A1, ..., An) is a name and a list of attributes; its state is a set of tuples.\nRelational database: a collection of relations. Its schema is a set of relation schemas and a set of integrity constraints.\nDomain: a set of valid (atomic) values for an attribute, for example integers between 15 and 80 for ages.\nNull values: used when a value is unknown, exists but is not available, or does not apply to the tuple.",
     "Book exercise 3.8.1"
    ],
    [
     "Define: super key, candidate key, primary key, composite key, foreign key. Give an example of each.",
     "Super key: a set of attributes that no two distinct tuples share; it may have extra attributes, e.g. {License_number, Make} of CAR.\nCandidate key: a minimal super key; a relation may have several, e.g. License_number and Engine_serial_number of CAR.\nPrimary key: the candidate key chosen to identify the tuples; it is underlined and cannot be NULL, e.g. License_number.\nComposite key: a key of several attributes together, e.g. {Essn, Pno} of WORKS_ON.\nForeign key: attributes that refer to the primary key of a relation, e.g. Dno of EMPLOYEE refers to Dnumber of DEPARTMENT. Its value must exist there or be NULL.",
     "Book exercise 3.8.1"
    ],
    [
     "State the characteristics of relations.",
     "1) Ordering of tuples: a relation is a set of tuples, so the tuples have no order.\n2) Ordering of values within a tuple: not that important as long as the correspondence between attributes and values is maintained; in the definition we use, the attributes and values are ordered.\n3) Values in tuples: each value is atomic (flat relational model); composite and multivalued attributes are not allowed.\n4) NULL values: value unknown, value exists but is not available, or attribute does not apply."
    ],
    [
     "What are the three main categories of constraints in the relational model? Give an example of each.",
     "1) Model-based or implicit constraints: inherent in the data model, e.g. a relation has no duplicate tuples.\n2) Schema-based or explicit constraints: directly expressed in the schemas and specified in the DDL, e.g. domain, key, entity integrity and referential integrity constraints.\n3) Application-based or semantic constraints, or business rules: cannot be directly expressed in the schemas; the application program enforces them, e.g. the salary of an employee should not exceed the salary of the supervisor."
    ],
    [
     "Explain the entity integrity and referential integrity constraints, and the rules of a foreign key.",
     "Entity integrity: no primary key value can be NULL, because the primary key identifies each tuple.\nReferential integrity: specified between two relations; it maintains consistency among tuples in the two relations.\nForeign key rules: (1) the attributes in FK have the same domain(s) as the primary key attributes PK; (2) a value of FK in a tuple of R1 either occurs as a value of PK for some tuple in R2 or is NULL.\nExample: Dno of EMPLOYEE refers to Dnumber of DEPARTMENT; Dno = 5 is legal, Dno = 7 is not. In a diagram, draw an arrow from each foreign key to the relation it references."
    ],
    [
     "Which constraints can each of Insert, Delete and Update violate, and what can the DBMS do?",
     "Insert can violate domain, key, entity integrity and referential integrity constraints; the default option is to reject the insertion.\nDelete can violate only referential integrity, when the tuple is referenced by foreign keys from other tuples. Options: restrict (reject), cascade (delete the referencing tuples too), set null or set default (modify the referencing values).\nUpdate of an attribute that is not part of a primary key nor of a foreign key usually causes no problems; updating a primary or foreign key raises issues similar to Insert and Delete."
    ],
    [
     "What is a transaction? What are OLTP systems?",
     "A transaction is an executing program that includes some database operations and must leave the database in a valid or consistent state. OnLine Transaction Processing (OLTP) systems execute transactions at rates that reach several hundred per second. Example: a transfer between two bank accounts is two updates that must both be done."
    ],
    [
     "Draw the referential integrity constraints of EMPLOYEE, DEPARTMENT and WORKS_ON in COMPANY.",
     "Write each relation as a row of boxes and underline its primary key:\nEMPLOYEE(Fname, Minit, Lname, Ssn, Bdate, Address, Sex, Salary, Super_ssn, Dno), key Ssn\nDEPARTMENT(Dname, Dnumber, Mgr_ssn, Mgr_start_date), key Dnumber\nWORKS_ON(Essn, Pno, Hours), key {Essn, Pno}\nThen draw one arrow for each foreign key: Super_ssn to EMPLOYEE.Ssn, Dno to DEPARTMENT.Dnumber, Mgr_ssn to EMPLOYEE.Ssn, Essn to EMPLOYEE.Ssn, Pno to PROJECT.Pnumber."
    ]
   ],
   "quiz": [
    {
     "q": "What is the degree of STUDENT(Name, Ssn, Home_phone, Address, Office_phone, Age, Gpa) if the relation state has 5 tuples?",
     "o": [
      [
       "5",
       "This is the number of tuples in the state; the degree does not count rows."
      ],
      [
       "35",
       "This multiplies rows by columns, which gives the number of cells, not the degree."
      ],
      [
       "7",
       "Correct. The degree (arity) is the number of attributes of the relation schema, and there are seven."
      ],
      [
       "12",
       "This adds the attributes and the tuples together; the degree is the attributes only."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The slide shows STUDENT twice, with the same five rows in a different order. What does this show?",
     "o": [
      [
       "The two tables are the same relation",
       "Correct. A relation is a set of tuples, and the elements of a set have no order among them."
      ],
      [
       "The second table is an invalid state",
       "A state is invalid when a constraint is broken; the order of the rows breaks no constraint."
      ],
      [
       "The schema of STUDENT has changed",
       "The schema is the name and the attributes, and they are the same in both tables."
      ],
      [
       "The degree of STUDENT has changed",
       "Both tables have seven attributes, so the degree is 7 in both."
      ]
     ],
     "a": 0
    },
    {
     "q": "In CAR, License_number and Engine_serial_number are both unique. License_number is underlined. What is Engine_serial_number?",
     "o": [
      [
       "The primary key",
       "The primary key is the underlined one, License_number; a relation has only one primary key."
      ],
      [
       "A foreign key",
       "It refers to no other relation; it is unique inside CAR itself."
      ],
      [
       "A superkey that is not minimal",
       "It is a single attribute, so nothing can be removed from it: it is minimal."
      ],
      [
       "A candidate key",
       "Correct. The slide says that CAR has two candidate keys, and one of them was designated as the primary key."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "A value of a foreign key in tuple t1 of R1 must either occur as a primary key value of some tuple in R2, or be:",
     "o": [
      [
       "Zero",
       "Zero is an ordinary value; it is legal only if a tuple of R2 has the primary key 0."
      ],
      [
       "NULL",
       "Correct. This is the second foreign key rule: the value exists in R2 or it is NULL."
      ],
      [
       "Unique in R1",
       "Foreign key values may repeat: many employees have Dno = 5."
      ],
      [
       "Greater than every primary key value in R2",
       "Such a value would not exist in R2, so it would break referential integrity."
      ]
     ],
     "a": 1
    },
    {
     "q": "\"The salary of an employee can only increase.\" What type of constraint is this?",
     "o": [
      [
       "A transition constraint",
       "Correct. It compares the value before the change with the value after it, so it deals with state changes."
      ],
      [
       "A state constraint",
       "A state constraint is checked by looking at one state only; one state cannot show that a salary increased."
      ],
      [
       "An entity integrity constraint",
       "Entity integrity is only about primary key values not being NULL."
      ],
      [
       "A referential integrity constraint",
       "Referential integrity links a foreign key of one relation to a primary key of another."
      ]
     ],
     "a": 0
    },
    {
     "q": "\"The salary of an employee should not exceed the salary of the employee's supervisor.\" Which tools does the lecture give for this constraint in the database?",
     "o": [
      [
       "Primary and foreign keys",
       "Keys control uniqueness and references; they cannot compare two salaries."
      ],
      [
       "Domains and data types",
       "A domain checks one value alone; this rule compares the values of two tuples."
      ],
      [
       "Triggers and assertions",
       "Correct. The slide names them, and adds that checking within the application programs is more common."
      ],
      [
       "Cascade and restrict",
       "These are options for a delete that breaks referential integrity, not tools for salary rules."
      ]
     ],
     "a": 2
    },
    {
     "q": "EMPLOYEE has Ssn 999887777 (Alicia). What happens if we insert a new employee with Ssn = 999887777 and Dno = 4?",
     "o": [
      [
       "Accepted, because department 4 exists",
       "The foreign key is fine, but one broken constraint is enough to reject the tuple."
      ],
      [
       "Rejected: entity integrity is violated",
       "Entity integrity is broken by a NULL primary key; here the key has a value."
      ],
      [
       "Rejected: referential integrity is violated",
       "Dno = 4 refers to an existing department, so referential integrity holds."
      ],
      [
       "Rejected: the key constraint is violated",
       "Correct. Another tuple already has this primary key value, and two tuples cannot share it."
      ]
     ],
     "a": 3
    },
    {
     "q": "The departments are 5, 4 and 1. We insert an employee with a new Ssn and Dno = 7. Which constraint is violated?",
     "o": [
      [
       "Referential integrity",
       "Correct. The foreign key value 7 does not occur as a Dnumber of any DEPARTMENT tuple and it is not NULL."
      ],
      [
       "Entity integrity",
       "The primary key Ssn has a value, so it is not NULL and entity integrity holds."
      ],
      [
       "Key constraint",
       "The Ssn is new, so no two tuples have the same primary key."
      ],
      [
       "Domain constraint",
       "7 is an integer, so it is a value of the right type; the problem is that no such department exists."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which constraint can a Delete operation violate?",
     "o": [
      [
       "Domain constraint",
       "Deleting adds no new value, so no value can fall outside its domain."
      ],
      [
       "Key constraint",
       "Removing a tuple cannot create two tuples with the same key."
      ],
      [
       "Referential integrity",
       "Correct. The deleted tuple may be referenced by foreign keys from other tuples."
      ],
      [
       "Entity integrity",
       "Deleting writes no NULL into a primary key, so entity integrity cannot be broken."
      ]
     ],
     "a": 2
    },
    {
     "q": "A tuple is deleted, and the DBMS also deletes the tuples that reference it. Which option is this?",
     "o": [
      [
       "Restrict",
       "Restrict rejects the deletion, so nothing is deleted at all."
      ],
      [
       "Cascade",
       "Correct. Cascade propagates the deletion to the tuples that reference the deleted tuple."
      ],
      [
       "Set null",
       "Set null keeps the referencing tuples and changes their foreign key to NULL."
      ],
      [
       "Set default",
       "Set default keeps the referencing tuples and gives their foreign key a default value."
      ]
     ],
     "a": 1
    },
    {
     "q": "Constraints that are directly expressed in the schemas and specified in the DDL are called:",
     "o": [
      [
       "Implicit (model-based) constraints",
       "Implicit constraints are inherent in the data model; nobody writes them in the DDL."
      ],
      [
       "Business rules",
       "Business rules are the application-based constraints, enforced by the application program."
      ],
      [
       "Transition constraints",
       "A transition constraint deals with changes between states; it is not one of the three main categories."
      ],
      [
       "Explicit (schema-based) constraints",
       "Correct. Explicit constraints, such as keys and foreign keys, are written in the DDL."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: in the flat relational model, one cell may hold the three locations of a department.",
     "o": [
      [
       "True",
       "Multivalued attributes are not allowed; each location needs its own row in the separate relation DEPT_LOCATIONS."
      ],
      [
       "False",
       "Correct. Each value in a tuple is atomic, so a multivalued attribute is represented by a separate relation."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which one is NOT one of the three meanings of NULL in the lecture?",
     "o": [
      [
       "The value is unknown",
       "This is the first meaning of NULL on the slide."
      ],
      [
       "The value exists but is not available",
       "This is the second meaning, for example a height that was never recorded."
      ],
      [
       "The value is equal to zero",
       "Correct. Zero is a real value; NULL means that there is no value at all."
      ],
      [
       "The attribute does not apply to this tuple",
       "This is the third meaning, also known as value undefined."
      ]
     ],
     "a": 2
    },
    {
     "q": "True or False: a relational database schema is a set of relation schemas only.",
     "o": [
      [
       "True",
       "The definition has two parts; the set of integrity constraints IC is missing here."
      ],
      [
       "False",
       "Correct. It is a set of relation schemas S = {R1, ..., Rm} and a set of integrity constraints IC."
      ]
     ],
     "a": 1
    },
    {
     "q": "A transaction must leave the database in:",
     "o": [
      [
       "A valid or consistent state",
       "Correct. This is part of the definition of a transaction in the lecture."
      ],
      [
       "The same state as before it started",
       "A transaction may change the state; it is only required that the new state is valid."
      ],
      [
       "An empty state",
       "Nothing in the definition says that the data is removed."
      ],
      [
       "A state with no NULL values",
       "NULL is allowed in a valid state, except in primary keys and NOT NULL attributes."
      ]
     ],
     "a": 0
    },
    {
     "q": "A domain is ______ if elements of the domain are considered to be indivisible units.",
     "o": [
      [
       "Atomic",
       "Correct. Atomic means that each value in the domain is indivisible (L3, Domains, Attributes, Tuples, and Relations)."
      ],
      [
       "Subatomic",
       "This is a word from physics; the relational model has no such term for domains."
      ],
      [
       "Substructure",
       "A substructure is a part inside something bigger, which is the opposite of a value that has no parts."
      ],
      [
       "Subset",
       "A subset is a part of a set of values; it says nothing about whether one value can be divided."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The database design that consists of multiple tables that are linked together through matching data stored in each table is called a:",
     "o": [
      [
       "Hierarchical database",
       "It organizes records in a tree of parents and children joined by links, not in tables that match by values. ‡"
      ],
      [
       "Network database",
       "It joins records by links in a graph; the links are pointers, not matching values stored in tables. ‡"
      ],
      [
       "Object oriented database",
       "It stores objects with their data and operations, not plain tables linked by matching values. ‡"
      ],
      [
       "Relational database",
       "Correct. The relational model represents the database as a collection of relations (tables), and a foreign key value in one table matches a primary key value in another (L3, Relational Model Concepts and Foreign Keys)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    },
    {
     "q": "A primary key is an attribute that uniquely describes each record in the database.",
     "o": [
      [
       "True",
       "Correct. The primary key identifies each tuple of its relation uniquely: no two tuples have the same key value, and it cannot be NULL (L3, Key Constraints and Entity integrity)."
      ],
      [
       "False",
       "Two records with the same primary key value would break the key constraint, so the statement cannot be false."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Candidate key is any column that could be used as the primary key.",
     "o": [
      [
       "True",
       "Correct. A relation may have more than one key; each one is a candidate key and one of them is designated as the primary key, for example License_number and Engine_serial_number of CAR (L3, Key Constraints). A candidate key may also be a set of columns."
      ],
      [
       "False",
       "Every candidate key is unique and minimal, so any of them could be chosen; nothing in the statement contradicts that."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "In a database, primary key fields may be duplicated across records.",
     "o": [
      [
       "True",
       "Two records with one key value could not be told apart, so the DBMS rejects the second insert."
      ],
      [
       "False",
       "Correct. The key constraint says that no two distinct tuples can have the same value of the key (L3, Key Constraints)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 4,
   "title": "Chapter 3 (part 2): ER Diagrams and Mapping to a Schema",
   "notes": [
    {
     "h": "From a story to a database: the design process",
     "pts": [
      "<b>Why this lecture matters:</b> every final and every midterm gives a story and asks you to (a) draw its <b>ER model</b> and (b) draw its <b>referential constraints schema</b>. This lecture teaches a method that works on any story.",
      "<b>1. Requirements collection and analysis:</b> database designers <b>interview prospective database users</b> to understand and document data requirements. Result: a set of <b>user's requirements</b>, plus the <b>functional requirements</b> of the application (the operations or transactions users will apply: retrievals and updates).",
      "<b>2. Conceptual design:</b> creates the <b>conceptual schema</b>, a description of the data requirements. It includes detailed descriptions of the <b>entity types, relationships, and constraints</b>. The ER diagram is drawn here. It has no implementation details, so nontechnical users can understand it.",
      "<b>3. Logical design (data model mapping):</b> transforms the conceptual schema from the high-level data model into the <b>implementation data model</b>. Result: a <b>database schema</b> in the implementation data model of the DBMS (tables, for a relational DBMS).",
      "<b>4. Physical design:</b> <b>internal storage structures, file organizations, indexes, access paths</b>, and physical design parameters for the database files are specified.",
      "<b>In parallel</b> with these activities, application programs are designed and implemented as <b>database transactions</b> corresponding to the high-level transaction specifications.",
      "<b>Figure of the book (3.1):</b> the miniworld feeds the requirements step, which splits into two columns: functional requirements → functional analysis → application program design → transaction implementation; and data requirements → conceptual design → logical design → physical design. Everything up to conceptual design is <b>DBMS-independent</b>; logical design and after are <b>DBMS-specific</b>."
     ],
     "table": [
      [
       "Phase",
       "What you do",
       "Result"
      ],
      [
       "Requirements collection and analysis",
       "Interview the users",
       "Data requirements and functional requirements"
      ],
      [
       "Conceptual design",
       "Draw the ER diagram",
       "Conceptual schema"
      ],
      [
       "Logical design (mapping)",
       "Turn the ERD into tables",
       "Database schema of the DBMS"
      ],
      [
       "Physical design",
       "Storage, files, indexes, access paths",
       "Internal schema"
      ]
     ]
    },
    {
     "h": "ER model, ERD, and all the symbols",
     "pts": [
      "The <b>ER model</b> describes data as <b>entities, relationships, and attributes</b>. These three are also the components of an ERD.",
      "<b>ERD (Lab 1):</b> an <b>entity relationship diagram</b>, also known as an entity relationship model, is a graphical representation that depicts relationships among people, objects, places, concepts or events within an information technology (IT) system.",
      "<b>Importance of the ERD (Lab 1):</b> it provides a <b>visual starting point for database design</b> that can also be used to help determine information system requirements throughout an organization.",
      "<b>Read the table as pairs.</b> Double always means something special: double rectangle = weak entity, double diamond = its identifying relationship, double oval = multivalued attribute, double line = total participation. Dashed also has two uses: dashed <b>oval</b> = derived attribute, dashed <b>underline</b> = partial key.",
      "On these pages an ERD line is written like this: <code>═</code> is a double line (total), <code>─</code> is a single line (partial), and the number stands beside its entity. <code>&lt;R&gt;</code> is a diamond, <code>&lt;&lt;R&gt;&gt;</code> a double diamond, and <code>[[W]]</code> a double rectangle. In the exam, draw the real shapes.",
      "There are <b>many other alternative notations</b> for ER diagrams. Use the one of the slides in the exam."
     ],
     "table": [
      [
       "Symbol",
       "Meaning"
      ],
      [
       "Rectangle",
       "Entity (entity type)"
      ],
      [
       "Double rectangle",
       "Weak entity"
      ],
      [
       "Diamond",
       "Relationship"
      ],
      [
       "Double diamond",
       "Identifying relationship (of a weak entity)"
      ],
      [
       "Oval with a line",
       "Attribute"
      ],
      [
       "Oval, name underlined",
       "Key attribute"
      ],
      [
       "Oval, name with dashed underline",
       "Partial key of a weak entity"
      ],
      [
       "Double oval",
       "Multivalued attribute"
      ],
      [
       "Oval with smaller ovals attached",
       "Composite attribute"
      ],
      [
       "Dashed oval",
       "Derived attribute"
      ],
      [
       "Double line from E2 to R",
       "Total participation of E2 in R"
      ],
      [
       "1 and N on the two lines",
       "Cardinality ratio 1:N for E1:E2 in R"
      ],
      [
       "(min, max) on a line",
       "Structural constraint on the participation of E in R"
      ]
     ],
     "formula": [
      "EMPLOYEE ═N═ <WORKS_FOR> ═1═ DEPARTMENT",
      "EMPLOYEE ─1─ <MANAGES>   ═1═ DEPARTMENT"
     ],
     "fig": [
      "db-symbols"
     ],
     "figAt": {
      "db-symbols": 3
     },
     "figH": {
      "db-symbols": "Every symbol, one tap each"
     }
    },
    {
     "h": "Entities, entity types, and keys",
     "pts": [
      "<b>Entity:</b> a <b>thing in the real world with independent existence</b>. It may have a <b>physical existence</b> (a particular person, car, house, or employee) or a <b>conceptual existence</b> (a company, a job, or a university course).",
      "<b>Attributes:</b> particular <b>properties that describe the entity</b>. Slide example: entity e1 has Name = John Smith, Address = 2311 Kirby, Houston, Texas 77001, Age = 55, Home_phone = 713-749-2630. Entity c1 has Name = Sunco Oil, Headquarters = Houston, President = John Smith.",
      "<b>Entity type:</b> a collection (or set) of entities that have the <b>same attributes</b>, such as EMPLOYEE (Name, Age, Salary). In the ERD you draw entity <b>types</b>, never single entities.",
      "<b>Entity set (extension):</b> all the entities of one entity type in the database at any point in time, e.g. {e1, e2, e3, ...}. The entity type itself is the schema or <b>intension</b>. The set changes often, the type rarely.",
      "<b>Key attribute (uniqueness constraint):</b> an attribute whose values are <b>distinct for each individual entity</b> in the entity set. The uniqueness property must hold for <b>every</b> entity set of the entity type, not only for today's data. Its name is underlined inside the oval.",
      "<b>Two separate keys:</b> an entity type may have more than one key. DEPARTMENT has a unique Name and a unique Number, so <b>both are underlined separately</b>. The book: \"there is no concept of primary key in the ER model that we present here\"; the primary key is chosen during mapping.",
      "<b>Composite key:</b> when several attributes are unique only together, make one composite attribute and underline it. Book example: CAR has the key Registration (State, Number) and a second key Vehicle_id. The composite key must be <b>minimal</b>: no superfluous attribute in it.",
      "<b>Value set (domain of values):</b> specifies the set of values that may be assigned to an attribute for each individual entity, e.g. Age of an employee from 16 to 70. <b>Value sets are not displayed in ER diagrams.</b>"
     ]
    },
    {
     "h": "Kinds of attributes",
     "pts": [
      "<b>Composite versus simple (atomic):</b> a composite attribute can be divided into smaller parts with their own meaning; a simple one cannot. Composite attributes can form a <b>hierarchy</b>: Address → Street_address (Number, Street, Apartment_number), City, State, Zip.",
      "If users only need the attribute <b>as a whole</b>, there is no need to divide it: keep it simple. In a story, divide it only when the parts are written (\"first name, last name\").",
      "<b>Single-valued versus multivalued:</b> single-valued holds one value for an entity (Age); multivalued can hold a <b>set of values</b> for the same entity (Colors of a car, Locations of a department, several phones). It may have lower and upper bounds, e.g. one to three colors.",
      "<b>Stored versus derived:</b> a derived attribute is <b>calculated</b> from another attribute or from related entities. Age comes from Birth_date (stored). Number_of_employees of a DEPARTMENT comes from counting its employees.",
      "<b>NULL values:</b> a special value used when the value is <b>not applicable</b> (Apartment_number of a single-family home) or <b>unknown</b>. Unknown has two cases: it exists but is <b>missing</b> (Height), or it is <b>not known whether it exists</b> (Home_phone).",
      "<b>Complex attributes:</b> composite and multivalued attributes nested in each other. Write composite parts between ( ) and multivalued ones between { }, as in the line above: a person with several residences, each with an address and several phones.",
      "<b>Do not mix them up:</b> <b>one</b> address with street, city and state is composite; <b>several</b> phones of the same kind are multivalued. A thing can be both: several locations, each with city and street.",
      "Lab 1 lists <b>six</b> types: simple, composite, single valued, multi valued, derived, key. Its example entity is Student: key Roll_no; composite Address and Name; multivalued Mob_no and Email_id; derived Age from DOB (date of birth)."
     ],
     "table": [
      [
       "Kind",
       "Drawn as",
       "Example"
      ],
      [
       "Simple",
       "Oval",
       "Sex, Salary"
      ],
      [
       "Composite",
       "Oval with part ovals",
       "Name: Fname, Minit, Lname"
      ],
      [
       "Multivalued",
       "Double oval",
       "Locations, Mob_no"
      ],
      [
       "Derived",
       "Dashed oval",
       "Number_of_employees, Age"
      ],
      [
       "Key",
       "Name underlined",
       "Ssn, Roll_no"
      ]
     ],
     "formula": [
      "{Address_phone(",
      "   {Phone(Area_code, Phone_number)},",
      "   Address(Street_address(Number,",
      "      Street, Apartment_number),",
      "      City, State, Zip) )}"
     ]
    },
    {
     "h": "Relationship types, degree, roles, recursion",
     "pts": [
      "<b>Relationship:</b> exists when an <b>attribute of one entity type refers to another entity type</b>. In the first design of COMPANY, Manager of DEPARTMENT, Department and Supervisor of EMPLOYEE, and Controlling_department of PROJECT were attributes; each becomes a relationship.",
      "<b>Relationship type R</b> among n entity types E1, E2, ..., En defines a <b>set of associations</b> among entities from these types. That set is the <b>relationship set</b>.",
      "<b>Relationship instance ri:</b> each ri associates n individual entities (e1, e2, ..., en), one from each participating entity type. Slide figure of WORKS_FOR: e1, e3, e6 work for d1; e2, e4 for d2; e5, e7 for d3 (seven instances).",
      "<b>Degree of a relationship type:</b> the <b>number of participating entity types</b>. Two = <b>binary</b> (WORKS_FOR). Three = <b>ternary</b> (SUPPLY: supplier s supplies part p to project j). Any degree is possible, but binary is the most common.",
      "<b>Relationships as attributes:</b> you can think of a binary relationship as an attribute: Department inside EMPLOYEE, or a multivalued Employees inside DEPARTMENT. In the ERD draw a <b>relationship</b>, not an attribute. This idea is what becomes the foreign key later.",
      "<b>Role name:</b> signifies the role that a participating entity plays in each relationship instance. In WORKS_FOR, EMPLOYEE plays the role of employee or worker, and DEPARTMENT the role of department or employer.",
      "<b>Recursive relationship:</b> the <b>same entity type participates more than once</b> in a relationship type in <b>different roles</b>. You <b>must</b> specify the role names. Example: SUPERVISION between EMPLOYEE as supervisor (1) and EMPLOYEE as supervisee or subordinate (N).",
      "In the slide figure, 1 marks the supervisor role and 2 the subordinate role: e1 supervises e2 and e3; e4 supervises e6 and e7; e5 supervises e1 and e4. A recursive relationship still has degree <b>two</b> (two participations). ‡"
     ],
     "formula": [
      "EMPLOYEE (supervisor) ─1─ <SUPERVISION>",
      "EMPLOYEE (supervisee) ─N─ <SUPERVISION>",
      "SUPPLIER ─┐",
      "PART     ─┼─ <SUPPLY>   (ternary)",
      "PROJECT  ─┘"
     ]
    },
    {
     "h": "Cardinality ratio: 1:1, 1:N, M:N",
     "pts": [
      "<b>Cardinality ratio</b> (binary relationships): specifies the <b>maximum</b> number of relationship instances that an entity can participate in. The possible ratios are 1:1, 1:N, N:1, and M:N. N means there is <b>no maximum number</b>.",
      "<b>How to find it, two questions:</b> (1) ONE A is related to at most how many B? Write the answer <b>beside B</b>. (2) ONE B is related to at most how many A? Write it <b>beside A</b>.",
      "<b>1:1, MANAGES:</b> an employee can manage one department only, and a department can have one manager only. Lab 1: a person and a passport, a country and its capital city.",
      "<b>1:N, DEPARTMENT:EMPLOYEE in WORKS_FOR:</b> a department employs any number of employees, but an employee works for only one department. So 1 is beside DEPARTMENT and N beside EMPLOYEE. Lab 1: one salesman, many customers.",
      "<b>M:N, WORKS_ON:</b> an employee can work on several projects and a project can have several employees. Lab 1: students and doctors.",
      "<b>Letters:</b> the slides write M, N, or M on both sides (\"M:M\" in the Library example), and Lab 1 writes N:N. They all mean many to many. For 1:N the book uses N, and the model answers often use M. Any of them is understood.",
      "<b>Lab 1, slide 24:</b> Employee (EmployeeId, FirstName, LastName, PayId) is 1:1 with Pay (PayId, HourlyRate). The rate could be a column of Employee, but a separate table lets only certain users see this <b>sensitive</b> data (extra security).",
      "<b>Careful with one lab example:</b> \"One person has one name, and that name belongs to one person\" is not really 1:1: two people can share a name, which is why a name is not a key. ‡"
     ],
     "formula": [
      "EMPLOYEE   ─1─ <MANAGES>  ═1═ DEPARTMENT",
      "DEPARTMENT ═1═ <WORKS_FOR>═N═ EMPLOYEE",
      "EMPLOYEE   ═M═ <WORKS_ON> ═N═ PROJECT"
     ],
     "fig": [
      "db-pairs"
     ],
     "figAt": {
      "db-pairs": 1
     },
     "figH": {
      "db-pairs": "Join the rows yourself: does the rule still hold?"
     }
    },
    {
     "h": "Participation: total or partial",
     "pts": [
      "<b>Participation constraint:</b> specifies whether the <b>existence of an entity depends on its being related</b> to another entity through the relationship. It is the <b>minimum</b> number of instances, also called the <b>minimum cardinality constraint</b>.",
      "<b>Total participation (existence dependency):</b> <b>every</b> entity must take part in at least one instance. <b>Double line.</b> Example: every employee must work for a department, so EMPLOYEE is total in WORKS_FOR.",
      "<b>Partial participation:</b> only <b>some</b> entities take part. <b>Single line.</b> Example: not every employee manages a department, so EMPLOYEE is partial in MANAGES.",
      "<b>Structural constraints</b> of a relationship type = cardinality ratio + participation constraint, taken together.",
      "<b>The trap: the number and the double line sit on opposite sides.</b> \"Each ACCOUNT is related to exactly one BRANCH\": the <b>1</b> goes beside BRANCH, but the <b>double line</b> goes beside ACCOUNT, because it is the account that must take part.",
      "<b>(min, max) notation:</b> one pair beside E tells how many times <b>each entity of E itself</b> takes part. min = 0 is partial, min = 1 or more is total. ACCOUNT (1,1) and BRANCH (0,N) say the same as the sentence above. Here the pair describes its own entity, unlike the 1 and N.",
      "<b>If the story is silent:</b> the book says to ask the users. In the exam, make the reasonable choice and <b>write your assumption</b> beside the diagram."
     ],
     "table": [
      [
       "Words: \"Each A is related to ...\"",
       "Number beside B",
       "Line beside A"
      ],
      [
       "exactly one B",
       "1",
       "double (total)"
      ],
      [
       "at most one B",
       "1",
       "single (partial)"
      ],
      [
       "one or more / at least one B",
       "N",
       "double (total)"
      ],
      [
       "zero or more / any number of B",
       "N",
       "single (partial)"
      ]
     ],
     "fig": [
      "db-sentence"
     ],
     "figAt": {
      "db-sentence": 4
     },
     "figH": {
      "db-sentence": "Change the sentence, watch the number and the line"
     }
    },
    {
     "h": "Weak entity types",
     "pts": [
      "<b>Weak entity types</b> do <b>not have key attributes of their own</b>. They are identified by being related to specific entities from another entity type. Entity types that have a key are called <b>strong</b> (regular).",
      "<b>Owner (identifying) entity type:</b> the other entity type. <b>Identifying relationship:</b> the relationship that relates the weak entity type to its owner, drawn as a double diamond.",
      "A weak entity <b>always has a total participation constraint</b> in its identifying relationship, because it cannot be identified without an owner.",
      "<b>Partial key:</b> the attribute that uniquely identifies weak entities <b>related to the same owner</b>. Dashed or dotted underline. The full key in the table = <b>key of the owner + partial key</b>.",
      "<b>Example 1, DEPENDENT of EMPLOYEE:</b> two employees may each have a son called Omar born on the same day; they are still two different dependents. Partial key: Name (no two dependents of the same employee have the same first name).",
      "<b>Example 2 (Lab 1), PAYMENT of LOAN:</b> if a loan is not taken by a customer, its payments are not kept. Payment_number is the <b>partial key</b>; combined with Loan_number it uniquely identifies the payment.",
      "<b>Total does not mean weak:</b> a DRIVER_LICENSE cannot exist without a PERSON, but it has its own key License_number, so it is <b>not</b> weak.",
      "<b>Words that give it away:</b> \"unique <b>among</b> the ... of the same ...\", \"leg 1, leg 2 of the flight\", \"dependents of each employee\". An owner may itself be weak (weak of a weak), and a weak entity could also be written as a complex attribute when it has few attributes and no other relationships."
     ],
     "table": [
      [
       "Strong entity (Lab 1)",
       "Weak entity (Lab 1)"
      ],
      [
       "Always has its own primary key",
       "Cannot be uniquely identified using its own attributes"
      ],
      [
       "The primary key is an attribute within the entity",
       "The primary key is its partial key combined with the primary key of the strong entity"
      ],
      [
       "Its existence is independent of any other entity",
       "Its existence is dependent on the strong entity"
      ],
      [
       "Single rectangle in an ER diagram",
       "Double rectangle in an ER diagram"
      ]
     ],
     "formula": [
      "EMPLOYEE ─1─ <<DEPENDENTS_OF>> ═N═ [[DEPENDENT]]",
      "LOAN     ─1─ <<LOAN_PAYMENT>>  ═N═ [[PAYMENT]]"
     ],
     "fig": [
      "db-weak"
     ],
     "figAt": {
      "db-weak": 5
     },
     "figH": {
      "db-weak": "Payment 1... of which loan?"
     }
    },
    {
     "h": "Attributes of relationships, and good names",
     "pts": [
      "<b>A relationship can have its own attributes:</b> Hours on WORKS_ON (hours per week an employee works on a project), Start_date on MANAGES.",
      "<b>1:1:</b> the attribute can be migrated to <b>one of the two</b> entity types. Start_date can go to DEPARTMENT or EMPLOYEE.",
      "<b>1:N:</b> it can be migrated <b>only to the entity type on the N-side</b>. The date an employee started in his department goes to EMPLOYEE, because each employee has only one department.",
      "<b>M:N:</b> some attributes are determined by the <b>combination</b> of the participating entities, so they <b>must be specified as relationship attributes</b> (the slide calls it the <b>bridge</b>). Hours belongs neither to the employee alone nor to the project alone.",
      "<b>Test:</b> can you answer \"how many hours?\" knowing only the employee? No, you must ask \"on which project?\". Then the attribute belongs to the relationship.",
      "<b>Proper naming:</b> choose names that <b>convey the meanings</b> attached to the constructs. <b>Nouns</b> give entity type names, <b>verbs</b> give relationship names. Choose binary relationship names that make the diagram readable <b>from left to right and from top to bottom</b>."
     ]
    },
    {
     "h": "Method 1: from any story to an ERD",
     "pts": [
      "<b>Step 1, entities.</b> Underline the nouns. A noun with its <b>own list of properties</b>, of which many are stored, is an entity. A noun with nothing to describe it is an attribute.",
      "<b>Step 2, key.</b> Look for \"unique\", \"identified by\", \"number\", \"code\", \"ID\", \"SSN\". Underline it. If two are unique, underline both.",
      "<b>Step 3, kind of each attribute.</b> \"Several / more than one\" = double oval; written parts (first, last) = composite; \"calculate / count\" = dashed oval.",
      "<b>Step 4, weak entities.</b> Is its number unique only inside its owner? Double rectangle, double diamond, dashed underline.",
      "<b>Step 5, relationships.</b> Take every verb that joins two entities and draw a diamond: works for, manages, buys. The same entity on both sides is recursive: write the roles. Two verbs between the same two entities are <b>two</b> diamonds (WORKS_FOR and MANAGES).",
      "<b>Step 6, cardinality.</b> Ask the two \"ONE of A\" questions. <b>Step 7, participation.</b> For each side ask \"must every one take part?\": yes = double line.",
      "<b>Step 8, relationship attributes and check.</b> Put Hours, Grade, Quantity, Percent on their diamond. Then read the story again: every sentence must be visible in the drawing. <b>Never draw a foreign key as an attribute</b> (no Dno oval on EMPLOYEE): the line already says it.",
      "<b>Solved on a new story.</b> \"A training centre has trainers (unique ID, first and last name, several phones). Each course has a unique code and a title and is given by exactly one trainer; a trainer gives zero or more courses. Each course has one or more sessions; the session number is unique only inside its course; each session has a date and a room. Each trainee has a unique ID, a name, and a birth date; the age is calculated. A trainee registers in at least one course, a course has any number of trainees, and the grade is kept. A trainee may be recommended by one other trainee.\"",
      "<b>Entities:</b> TRAINER (Trainer_ID key, Name: Fname and Lname, multivalued Phone); COURSE (Code key, Title); weak SESSION (partial key Session_No; Date, Room); TRAINEE (Trainee_ID key, Name, Birth_date, derived Age). The relationships are in the lines above; Grade is on REGISTERS."
     ],
     "formula": [
      "TRAINER ─1─ <GIVES>          ═N═ COURSE",
      "COURSE  ═1═ <<HAS_SESSIONS>> ═N═ [[SESSION]]",
      "TRAINEE ═M═ <REGISTERS>      ─N─ COURSE",
      "            Grade is on REGISTERS",
      "TRAINEE (recommender) ─1─ <RECOMMENDS>",
      "TRAINEE (recommended) ─N─ <RECOMMENDS>"
     ],
     "fig": [
      "db-story",
      "db-mistake"
     ],
     "figAt": {
      "db-story": 8,
      "db-mistake": 6
     },
     "figH": {
      "db-story": "The training centre, drawn sentence by sentence",
      "db-mistake": "Find the mistake: six drawings"
     }
    },
    {
     "h": "Method 2: from the ERD to the referential constraints schema",
     "pts": [
      "The slides show the mapping by two examples (Library and COMPANY). The table above states the rules that those examples follow. Apply them <b>in this order</b> and no relationship is lost.",
      "<b>What to draw:</b> each table is a row of boxes with its name; <b>underline the primary key</b>; draw an <b>arrow from every foreign key to the primary key it references</b>. Here <code>*</code> marks a primary key column.",
      "<b>1:N, remember:</b> the foreign key goes to the <b>N side</b>. One employee has one department, so there is room for one Dno in his row. A department has many employees, so they do not fit in one cell.",
      "<b>1:1:</b> put it on the side with <b>total</b> participation: Mgr_ssn is in DEPARTMENT, because every department has a manager. In EMPLOYEE it would be NULL for nearly everyone. The attribute Start_date goes with it.",
      "<b>M:N:</b> a new table with <b>both keys together as its primary key</b>, plus the relationship attributes. WORKS_ON (Essn*, Pno*, Hours).",
      "<b>Referencing a weak entity or a two-column key:</b> take <b>all</b> the columns of the key. ACCOUNT needs (Bank_Code, Branch_No), not Branch_No alone.",
      "<b>Ternary relationship:</b> a table with the three keys, as SUPPLY (Sname*, Part_no*, Proj_name*), plus its attributes. If one side is 1, its key is a foreign key but not part of the primary key. ‡",
      "<b>Common mistakes in the solved papers:</b> underlining only one column in a multivalued or M:N table; forgetting the foreign key of a 1:N relationship, so the relationship is lost; making a table for a 1:N relationship that needs only a column; storing a derived attribute.",
      "<b>Count check:</b> tables = entity types (strong and weak) + multivalued attributes + M:N relationships + ternary ones. Training centre: 4 + 1 (Phone) + 1 (REGISTERS) = 6 tables, written above."
     ],
     "table": [
      [
       "In the ERD",
       "In the schema",
       "COMPANY example"
      ],
      [
       "Strong entity",
       "A table; its key is the primary key",
       "PROJECT"
      ],
      [
       "Composite attribute",
       "Only its simple parts become columns",
       "Fname, Minit, Lname"
      ],
      [
       "Derived attribute",
       "No column, it is calculated",
       "Number_of_employees"
      ],
      [
       "Multivalued attribute",
       "A table: owner key + the value, both are the key",
       "DEPT_LOCATIONS"
      ],
      [
       "Weak entity",
       "A table: owner key + partial key are the key",
       "DEPENDENT (Essn, Dependent_name)"
      ],
      [
       "1:N relationship",
       "Key of the 1 side is a foreign key on the N side",
       "Dno in EMPLOYEE"
      ],
      [
       "1:1 relationship",
       "Foreign key on the total side, with the attributes",
       "Mgr_ssn, Mgr_start_date"
      ],
      [
       "M:N relationship",
       "A table: both keys are the key, with the attributes",
       "WORKS_ON"
      ],
      [
       "Recursive 1:N",
       "A foreign key to the same table",
       "Super_ssn"
      ]
     ],
     "formula": [
      "TRAINER (Trainer_ID*, Fname, Lname)",
      "TRAINER_PHONE (Trainer_ID*, Phone*)",
      "  Trainer_ID → TRAINER",
      "COURSE (Code*, Title, Trainer_ID)",
      "  Trainer_ID → TRAINER",
      "SESSION (Code*, Session_No*, Date, Room)",
      "  Code → COURSE",
      "TRAINEE (Trainee_ID*, Name, Birth_date,",
      "         Recommender_ID)",
      "  Recommender_ID → TRAINEE",
      "REGISTERS (Trainee_ID*, Code*, Grade)",
      "  Trainee_ID → TRAINEE",
      "  Code → COURSE"
     ],
     "fig": [
      "db-map"
     ],
     "figAt": {
      "db-map": 0
     },
     "figH": {
      "db-map": "Ten rules: from the shape to the table"
     }
    },
    {
     "h": "Slide example 1: the Library (E-Book bookstore)",
     "pts": [
      "<b>The story:</b> Books (identified by ISBN, International Standard Book Number, with title, type, page-count and price) are recorded. Publisher (identified by Publisher-Code with name, city and phone). Author (identified by Author-ID with first-name and last-name). One publisher can publish many books; one book can only be published by one publisher; one book can be written by many authors; one author can write many books.",
      "<b>Reading it:</b> three nouns with properties = three entities. \"publish\" is 1:M, \"written\" is M:M. No sentence says \"must\", so all lines are single.",
      "<b>The schema</b> (lines above): PUBLISH is 1:M, so Publisher_ID goes into BOOK. WRITTEN is M:M, so it becomes the table BOOK_AUTHORS whose primary key is ISBN with Author_ID. Three entities + one M:M = <b>4 tables</b>, with 3 arrows.",
      "<b>Slide slips to know:</b> the story says Publisher-Code but the drawing writes Publisher-ID (same thing), and the drawing <b>forgets the publisher's Name</b>, which is in the schema. Draw the Name oval. ‡",
      "<b>The three SQL commands</b> of the slide are in the code box, corrected. The slide writes a column D_ID int where City should be, misses the last bracket, uses a hyphen in Publisher-ID (not allowed in a plain SQL name), and curly double quotes instead of single quotes. Lectures 5 and 6 explain the commands. ‡"
     ],
     "formula": [
      "PUBLISHER ─1─ <PUBLISH> ─M─ BOOK",
      "BOOK      ─M─ <WRITTEN> ─M─ AUTHOR",
      "THE SCHEMA",
      "PUBLISHER (Publisher_ID*, Name, City, Phone)",
      "BOOK (ISBN*, Title, Type, Page_Count,",
      "      Price, Publisher_ID)",
      "  Publisher_ID → PUBLISHER",
      "AUTHOR (Author_ID*, Fname, Lname)",
      "BOOK_AUTHORS (ISBN*, Author_ID*)",
      "  ISBN → BOOK",
      "  Author_ID → AUTHOR"
     ],
     "code": "CREATE TABLE Publisher\n( Publisher_ID CHAR(15)    NOT NULL,\n  Name         VARCHAR(15) NOT NULL,\n  City         VARCHAR(15) NOT NULL,\n  Phone        VARCHAR(15),\n  PRIMARY KEY (Publisher_ID) );\n\nSELECT Title, Price\nFROM   Book;\n\nINSERT INTO Publisher\nVALUES ('305', 'Pub-Company', 'Cairo', '01033344455');"
    },
    {
     "h": "Slide example 2: COMPANY, from the text to the ERD",
     "pts": [
      "<b>Requirements 1:</b> the company is organized into employees, departments, and projects. Each <b>department</b> has a unique name, a unique number, several locations and a particular employee who manages it (calculate the number of employees in each department). Keep the start date when that employee began managing. A department controls a number of <b>projects</b>, each with a unique name, a unique number, and a single location.",
      "<b>Requirements 2:</b> store each <b>employee's</b> name, Social Security number, address, salary, sex (gender), and birth date. An employee is assigned to one department, but may work on several projects; keep the hours per week on each project and the direct supervisor. Keep the <b>dependents</b> of each employee for insurance: first name, sex, birth date, and relationship to the employee.",
      "<b>First design (slide 36):</b> four entity types whose links are still attributes. DEPARTMENT: Name, Number, Locations, Manager, Manager_start_date. PROJECT: Name, Number, Location, Controlling_department. EMPLOYEE: Name (Fname, Minit, Lname), Ssn, Sex, Address, Salary, Birth_date, Department, Supervisor, Works_on (Project, Hours; multivalued composite). DEPENDENT: Employee, Dependent_name, Sex, Birth_date, Relationship.",
      "<b>Refining:</b> those attributes become the <b>six relationship types</b> of the table and are <b>removed</b> from the entities, so there is the least possible redundancy.",
      "<b>Final ovals:</b> DEPARTMENT: Name and Number (both underlined), Locations (double oval), Number_of_employees (dashed oval). PROJECT: Name and Number (both underlined), Location. EMPLOYEE: Ssn (underlined), Name (Fname, Minit, Lname), Bdate, Address, Salary, Sex. DEPENDENT (double rectangle): Name (dashed underline), Sex, Birth_date, Relationship.",
      "<b>Why these participations:</b> not every employee manages (partial), but a department must have a manager at all times (total, after asking the users). Some departments control no projects. Not every employee is a supervisor and not every one has a supervisor, so both sides are partial."
     ],
     "table": [
      [
       "Relationship",
       "Sides and ratio",
       "Participation",
       "Attribute"
      ],
      [
       "WORKS_FOR",
       "DEPARTMENT 1 : N EMPLOYEE",
       "Both total",
       ""
      ],
      [
       "MANAGES",
       "EMPLOYEE 1 : 1 DEPARTMENT",
       "EMPLOYEE partial, DEPARTMENT total",
       "Start_date"
      ],
      [
       "CONTROLS",
       "DEPARTMENT 1 : N PROJECT",
       "DEPARTMENT partial, PROJECT total",
       ""
      ],
      [
       "SUPERVISION",
       "supervisor 1 : N supervisee",
       "Both partial",
       ""
      ],
      [
       "WORKS_ON",
       "EMPLOYEE M : N PROJECT",
       "Both total",
       "Hours"
      ],
      [
       "DEPENDENTS_OF (identifying)",
       "EMPLOYEE 1 : N DEPENDENT",
       "EMPLOYEE partial, DEPENDENT total",
       ""
      ]
     ],
     "formula": [
      "EMPLOYEE   ═N═ <WORKS_FOR>  ═1═ DEPARTMENT",
      "EMPLOYEE   ─1─ <MANAGES>    ═1═ DEPARTMENT",
      "DEPARTMENT ─1─ <CONTROLS>   ═N═ PROJECT",
      "EMPLOYEE   ═M═ <WORKS_ON>   ═N═ PROJECT",
      "EMPLOYEE   ─1─ <<DEPENDENTS_OF>> ═N═",
      "                            [[DEPENDENT]]",
      "EMPLOYEE   ─1─ <SUPERVISION> ─N─ EMPLOYEE"
     ],
     "fig": [
      "db-company"
     ],
     "figAt": {
      "db-company": 3
     },
     "figH": {
      "db-company": "COMPANY: six relationships, one by one"
     }
    },
    {
     "h": "COMPANY: the referential constraints schema",
     "pts": [
      "Apply Method 2: 4 entity types + 1 multivalued attribute + 1 M:N relationship = <b>6 tables</b>. Learn this schema by heart: five of the thirteen papers use the company story, each time with something added or removed.",
      "<b>The eight arrows:</b> Super_ssn, Mgr_ssn, Essn of WORKS_ON and Essn of DEPENDENT point to EMPLOYEE(Ssn). Dno, Dnumber of DEPT_LOCATIONS and Dnum point to DEPARTMENT(Dnumber). Pno points to PROJECT(Pnumber).",
      "<b>Where did each relationship go?</b> WORKS_FOR → Dno. SUPERVISION → Super_ssn (an arrow back to the same table). MANAGES → Mgr_ssn and Mgr_start_date in DEPARTMENT. CONTROLS → Dnum in PROJECT. WORKS_ON → its own table with Hours. DEPENDENTS_OF → Essn inside DEPENDENT.",
      "<b>The foreign key may have another name</b> than the key it references (Dno, Dnum, Dnumber). What matters is the arrow. Number_of_employees has no column because it is derived.",
      "<b>If the exam changes the story, change the schema:</b> a project with several locations gets its own locations table; a department with a single location keeps Location as a column; start <b>and end</b> dates of managing are two columns in DEPARTMENT; no dependents means no DEPENDENT table.",
      "<b>The CREATE TABLE statements of the slides</b> are in the code box (Lecture 5 explains them). UNIQUE (Dname) is the second key of the ERD. Some systems refuse to create EMPLOYEE first because its Dno references DEPARTMENT, which does not exist yet; then that foreign key is added later. ‡"
     ],
     "table": [
      [
       "Table",
       "Columns (* = primary key)",
       "Foreign keys"
      ],
      [
       "EMPLOYEE",
       "Fname, Minit, Lname, Ssn*, Bdate, Address, Sex, Salary, Super_ssn, Dno",
       "Super_ssn → EMPLOYEE(Ssn); Dno → DEPARTMENT(Dnumber)"
      ],
      [
       "DEPARTMENT",
       "Dname, Dnumber*, Mgr_ssn, Mgr_start_date",
       "Mgr_ssn → EMPLOYEE(Ssn)"
      ],
      [
       "DEPT_LOCATIONS",
       "Dnumber*, Dlocation*",
       "Dnumber → DEPARTMENT(Dnumber)"
      ],
      [
       "PROJECT",
       "Pname, Pnumber*, Plocation, Dnum",
       "Dnum → DEPARTMENT(Dnumber)"
      ],
      [
       "WORKS_ON",
       "Essn*, Pno*, Hours",
       "Essn → EMPLOYEE(Ssn); Pno → PROJECT(Pnumber)"
      ],
      [
       "DEPENDENT",
       "Essn*, Dependent_name*, Sex, Bdate, Relationship",
       "Essn → EMPLOYEE(Ssn)"
      ]
     ],
     "code": "CREATE TABLE EMPLOYEE\n( Fname      VARCHAR(15)   NOT NULL,\n  Minit      CHAR,\n  Lname      VARCHAR(15)   NOT NULL,\n  Ssn        CHAR(9)       NOT NULL,\n  Bdate      DATE,\n  Address    VARCHAR(30),\n  Sex        CHAR,\n  Salary     DECIMAL(10,2),\n  Super_ssn  CHAR(9),\n  Dno        INT           NOT NULL,\n  PRIMARY KEY (Ssn),\n  FOREIGN KEY (Super_ssn) REFERENCES EMPLOYEE(Ssn),\n  FOREIGN KEY (Dno) REFERENCES DEPARTMENT(Dnumber) );\n\nCREATE TABLE DEPARTMENT\n( Dname          VARCHAR(15) NOT NULL,\n  Dnumber        INT         NOT NULL,\n  Mgr_ssn        CHAR(9)     NOT NULL,\n  Mgr_start_date DATE,\n  PRIMARY KEY (Dnumber),\n  UNIQUE (Dname),\n  FOREIGN KEY (Mgr_ssn) REFERENCES EMPLOYEE(Ssn) );\n\nCREATE TABLE DEPT_LOCATIONS\n( Dnumber    INT         NOT NULL,\n  Dlocation  VARCHAR(15) NOT NULL,\n  PRIMARY KEY (Dnumber, Dlocation),\n  FOREIGN KEY (Dnumber) REFERENCES DEPARTMENT(Dnumber) );\n\nCREATE TABLE PROJECT\n( Pname      VARCHAR(15) NOT NULL,\n  Pnumber    INT         NOT NULL,\n  Plocation  VARCHAR(15),\n  Dnum       INT         NOT NULL,\n  PRIMARY KEY (Pnumber),\n  UNIQUE (Pname),\n  FOREIGN KEY (Dnum) REFERENCES DEPARTMENT(Dnumber) );\n\nCREATE TABLE WORKS_ON\n( Essn   CHAR(9)      NOT NULL,\n  Pno    INT          NOT NULL,\n  Hours  DECIMAL(3,1) NOT NULL,\n  PRIMARY KEY (Essn, Pno),\n  FOREIGN KEY (Essn) REFERENCES EMPLOYEE(Ssn),\n  FOREIGN KEY (Pno) REFERENCES PROJECT(Pnumber) );\n\nCREATE TABLE DEPENDENT\n( Essn           CHAR(9)     NOT NULL,\n  Dependent_name VARCHAR(15) NOT NULL,\n  Sex            CHAR,\n  Bdate          DATE,\n  Relationship   VARCHAR(8),\n  PRIMARY KEY (Essn, Dependent_name),\n  FOREIGN KEY (Essn) REFERENCES EMPLOYEE(Ssn) );",
     "fig": [
      "db-arrows"
     ],
     "figAt": {
      "db-arrows": 1
     },
     "figH": {
      "db-arrows": "The eight arrows of the COMPANY schema"
     }
    }
   ],
   "cards": [
    [
     "Entity",
     "A thing in the real world with independent existence. Physical (a person, car, house, employee) or conceptual (a company, a job, a university course)."
    ],
    [
     "Entity type versus entity set",
     "Entity type: a collection of entities that have the same attributes (the schema, or intension). Entity set: all the entities of that type in the database at a point in time (the extension)."
    ],
    [
     "Key attribute",
     "An attribute whose values are distinct for each individual entity in the entity set. Its name is underlined. An entity type can have more than one key."
    ],
    [
     "Composite versus simple attribute",
     "Composite: composed of smaller parts with their own meaning (Name: Fname, Minit, Lname). Simple or atomic: cannot be divided further (Sex)."
    ],
    [
     "Single-valued versus multivalued attribute",
     "Single-valued: one value for an entity (Age). Multivalued: can take more than one value for the same entity (Locations, phones). Drawn as a double oval."
    ],
    [
     "Stored versus derived attribute",
     "Derived: can be calculated from another attribute or from related entities (Age from Birth_date, Number_of_employees by counting). Dashed oval. The value it is calculated from is stored."
    ],
    [
     "When is an attribute value NULL?",
     "When it is not applicable (Apartment_number of a house), or unknown: it exists but is missing (Height), or it is not known whether it exists (Home_phone)."
    ],
    [
     "Value set (domain)",
     "The set of values that may be assigned to an attribute for each individual entity. Value sets are not displayed in ER diagrams."
    ],
    [
     "Relationship type and relationship instance",
     "Type R: defines a set of associations among entities from its entity types. Instance ri: associates n individual entities, one from each participating type."
    ],
    [
     "Degree of a relationship type",
     "The number of participating entity types. Two: binary (WORKS_FOR). Three: ternary (SUPPLY: supplier, part, project)."
    ],
    [
     "Recursive relationship",
     "The same entity type participates more than once in a relationship type in different roles. Role names must be specified. Example: SUPERVISION (supervisor, supervisee)."
    ],
    [
     "Cardinality ratio",
     "The maximum number of relationship instances that an entity can participate in: 1:1, 1:N, N:1, M:N."
    ],
    [
     "Participation constraint: total and partial",
     "The minimum number of instances. Total (existence dependency): every entity must take part, double line. Partial: only some take part, single line."
    ],
    [
     "Structural constraints",
     "The cardinality ratio and the participation constraint of a relationship type, taken together. Another notation: (min, max)."
    ],
    [
     "Weak entity type",
     "Has no key attribute of its own. Identified by its owner entity through an identifying relationship. Double rectangle, always total participation."
    ],
    [
     "Partial key",
     "The attribute that uniquely identifies weak entities related to the same owner entity. Dashed underline. Example: Payment_number inside one loan."
    ],
    [
     "Where can a relationship attribute go?",
     "1:1: to either entity type. 1:N: only to the N side. M:N: it must stay on the relationship (Hours on WORKS_ON)."
    ],
    [
     "Map a 1:N relationship",
     "The primary key of the 1 side becomes a foreign key in the table of the N side. No new table."
    ],
    [
     "Map an M:N relationship",
     "A new table. Its primary key is the two foreign keys together, plus the attributes of the relationship."
    ],
    [
     "Map a 1:1 relationship",
     "Put the key of one side as a foreign key on the side with total participation, together with the relationship attributes (Mgr_ssn, Mgr_start_date in DEPARTMENT)."
    ],
    [
     "Map a multivalued attribute and a weak entity",
     "Multivalued: a table (owner key, value), both columns are the primary key. Weak: a table whose primary key is the owner key plus the partial key."
    ],
    [
     "Naming rules in an ERD",
     "Nouns give entity type names. Verbs give relationship names. The diagram should read from left to right and from top to bottom."
    ]
   ],
   "qa": [
    [
     "Describe the database design phase (the main phases of database design).",
     "1. Requirements collection and analysis: database designers interview prospective database users to understand and document data requirements. Result: a set of user's requirements, with the functional requirements of the application.\n2. Conceptual design: creates the conceptual schema, a description of the data requirements that includes detailed descriptions of the entity types, relationships, and constraints (the ER diagram).\n3. Logical design, or data model mapping: transforms the conceptual schema from the high-level data model into the implementation data model. Result: a database schema in the implementation data model of the DBMS.\n4. Physical design: internal storage structures, file organizations, indexes, access paths, and physical design parameters for the database files are specified.\nIn parallel, application programs are designed and implemented as database transactions corresponding to the high-level transaction specifications.",
     "Book 3.8.2"
    ],
    [
     "Project 1, College. A college database contains many departments. Each department (\"location\" and \"D_Name\" which identify a department uniquely) can offer any number of courses (C_name, duration, and the key C_ID). Many instructors (Fname, Lname, phone, and the key Instructor_ID) can work in a department. Many students have Fname, Lname, phone, and the key Student_ID. For each department there is a Head; an instructor can be head of only one department. Each instructor can take any number of courses; a course can be taken by only one instructor. A student can enroll for any number of courses; each course can have any number of students. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nDEPARTMENT: D_Name (key), Location\nCOURSE: C_ID (key), C_Name, Duration\nINSTRUCTOR: Instructor_ID (key), Name (Fname, Lname), Phone\nSTUDENT: Student_ID (key), Name (Fname, Lname), Phone\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nDEPARTMENT ─1─ <OFFERS> ─N─ COURSE\nDEPARTMENT ─1─ <HAS> ─N─ INSTRUCTOR\nDEPARTMENT ═1═ <HEADED_BY> ─1─ INSTRUCTOR\nINSTRUCTOR ─1─ <TEACHES> ─N─ COURSE\nSTUDENT ─M─ <ENROLLS> ─N─ COURSE\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nDEPARTMENT (D_Name*, Location, Head_ID)\n   FK: Head_ID → INSTRUCTOR\nINSTRUCTOR (Instructor_ID*, Fname, Lname, Phone, D_Name)\n   FK: D_Name → DEPARTMENT\nCOURSE (C_ID*, C_Name, Duration, D_Name, Instructor_ID)\n   FK: D_Name → DEPARTMENT\n   FK: Instructor_ID → INSTRUCTOR\nSTUDENT (Student_ID*, Fname, Lname, Phone)\nENROLL (Student_ID*, C_ID*)\n   FK: Student_ID → STUDENT\n   FK: C_ID → COURSE\n\nWHY\nTwo relationships join DEPARTMENT and INSTRUCTOR (works in, head of), so draw two diamonds. The sentence about the key can be read as Location with D_Name together; the model answer of the midterm with the same story underlines D_Name only, and we follow it. That answer draws single lines everywhere; \"for each department there is a Head\" allows the double line at DEPARTMENT.",
     "Lecture: projects 2024-2025, Project 1"
    ],
    [
     "Project 2, University. Professors have an SSN, a name, an age, a rank, and a research specialty. Projects have a project number, sponsor name, starting date, ending date, and budget. Graduate students have an SSN, a name, an age, and a degree program. Each project is managed by one professor (the principal investigator) and is worked on by one or more professors; professors can manage and/or work on multiple projects. Each project is worked on by one or more graduate students (research assistants). When graduate students work on a project, a professor must supervise their work on it; they can work on multiple projects, with a (potentially different) supervisor for each one. Departments have a department number, a department name, and a main office, and a professor (the chairman) who runs the department. Professors work in one or more departments, with a time percentage for each. Graduate students have one major department. Each graduate student has another, more senior graduate student (the student advisor) who advises him or her. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nPROFESSOR: SSN (key), Name, Age, Rank, Specialty\nPROJECT: P_Number (key), Sponsor_Name, Start_Date, End_Date, Budget\nGRADUATE: SSN (key), Name, Age, Degree_Program\nDEPARTMENT: D_Number (key), D_Name, Main_Office\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nPROFESSOR ─1─ <MANAGES> ═N═ PROJECT\nPROFESSOR ─M─ <WORKS_ON> ═N═ PROJECT\nPROFESSOR ─1─ <RUNS> ═1═ DEPARTMENT\nPROFESSOR ═M═ <WORKS_IN> ─N─ DEPARTMENT   (Time_Percent on WORKS_IN)\nGRADUATE ═N═ <MAJOR> ─1─ DEPARTMENT\nGRADUATE (advisor) ─1─ <ADVISES> ═N═ GRADUATE (advised)\nASSISTS is ternary: GRADUATE (M, single line), PROJECT (N, double line), PROFESSOR as supervisor (1, single line)\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nPROFESSOR (SSN*, Name, Age, Rank, Specialty)\nDEPARTMENT (D_Number*, D_Name, Main_Office, Chairman_SSN)\n   FK: Chairman_SSN → PROFESSOR\nPROJECT (P_Number*, Sponsor_Name, Start_Date, End_Date, Budget, Manager_SSN)\n   FK: Manager_SSN → PROFESSOR\nGRADUATE (SSN*, Name, Age, Degree_Program, Major_Dno, Advisor_SSN)\n   FK: Major_Dno → DEPARTMENT\n   FK: Advisor_SSN → GRADUATE\nWORKS_ON (Prof_SSN*, P_Number*)\n   FK: Prof_SSN → PROFESSOR\n   FK: P_Number → PROJECT\nWORKS_IN (Prof_SSN*, D_Number*, Time_Percent)\n   FK: Prof_SSN → PROFESSOR\n   FK: D_Number → DEPARTMENT\nASSISTS (Grad_SSN*, P_Number*, Supervisor_SSN)\n   FK: Grad_SSN → GRADUATE\n   FK: P_Number → PROJECT\n   FK: Supervisor_SSN → PROFESSOR\n\nWHY\nThe supervisor depends on the student AND the project together, so it cannot be a column of GRADUATE. One supervisor for each pair, so Supervisor_SSN is not part of the key. Assumption: a professor runs at most one department (the text does not say); if he may run several, the 1 beside DEPARTMENT becomes N and the tables do not change. The text says every student has an advisor, so the advised side is double; the most senior student has nobody above him, so allow NULL in Advisor_SSN.",
     "Lecture: projects 2024-2025, Project 2"
    ],
    [
     "Project 3, UPS shipping. Shipped items are characterized by item number (unique), weight, dimensions, insurance amount, destination, and final delivery date. Shipped items are received into the UPS system at a single retail center. Retail centers are characterized by their type, unique ID, and address. Shipped items make their way to their destination via one or more standard UPS transportation events (flights, truck deliveries). These events are characterized by a unique schedule number, a type (flight, truck), and a delivery route. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nSHIPPED_ITEM: Item_Number (key), Weight, Dimensions, Insurance_Amount, Destination, Final_Delivery_Date\nRETAIL_CENTER: Center_ID (key), Type, Address\nTRANSPORT_EVENT: Schedule_Number (key), Type, Delivery_Route\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nRETAIL_CENTER ─1─ <RECEIVES> ═N═ SHIPPED_ITEM\nSHIPPED_ITEM ═M═ <SHIPPED_VIA> ─N─ TRANSPORT_EVENT\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nRETAIL_CENTER (Center_ID*, Type, Address)\nSHIPPED_ITEM (Item_Number*, Weight, Dimensions, Insurance_Amount, Destination, Final_Delivery_Date, Center_ID)\n   FK: Center_ID → RETAIL_CENTER\nTRANSPORT_EVENT (Schedule_Number*, Type, Delivery_Route)\nSHIPPED_VIA (Item_Number*, Schedule_Number*)\n   FK: Item_Number → SHIPPED_ITEM\n   FK: Schedule_Number → TRANSPORT_EVENT\n\nWHY\n\"At a single retail center\" gives 1 beside RETAIL_CENTER and a double line beside SHIPPED_ITEM. \"Via one or more events\" gives many beside TRANSPORT_EVENT and a double line beside SHIPPED_ITEM. The text does not say how many items an event carries; a flight or a truck carries many, so the relationship is M:N. UPS itself is the whole system, not an entity.",
     "Lecture: projects 2024-2025, Project 3; Book 3.8.3 and 3.8.4"
    ],
    [
     "Project 4, E-Book bookstore. Books (identified by ISBN, with title, type, page-count and price) are recorded. Publishers are identified by Publisher-Code, with name, city and phone. Authors are identified by Author-ID, with first name and last name. One publisher can publish many books; one book can only be published by one publisher. One book can be written by many authors; one author can write many books. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nBOOK: ISBN (key), Title, Type, Page_Count, Price\nPUBLISHER: Publisher_Code (key), Name, City, Phone\nAUTHOR: Author_ID (key), Fname, Lname\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nPUBLISHER ─1─ <PUBLISH> ─M─ BOOK\nBOOK ─M─ <WRITTEN> ─M─ AUTHOR\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nPUBLISHER (Publisher_Code*, Name, City, Phone)\nBOOK (ISBN*, Title, Type, Page_Count, Price, Publisher_Code)\n   FK: Publisher_Code → PUBLISHER\nAUTHOR (Author_ID*, Fname, Lname)\nBOOK_AUTHORS (ISBN*, Author_ID*)\n   FK: ISBN → BOOK\n   FK: Author_ID → AUTHOR\n\nWHY\nThis is the Library example of the slides. The lines are single because the story gives only the maximum (\"can\"), and the slide draws them single. The bookstore is the whole system, so it is not an entity.",
     "Lecture: projects 2024-2025, Project 4; Lecture example"
    ],
    [
     "Project 5, Hospital. A hospital has patients and medical doctors. Each patient is uniquely identified by a social security number (ssn), and has a name, medical insurance, date admitted, and date checked out. Each patient is associated with a log of various tests and examinations performed by doctors. A doctor may perform many tests and each test may be performed by many doctors. A test is identified by test-id, with test name, date, time and result. Each doctor cares for many patients and a patient is cared for by many doctors. A doctor is uniquely identified by doctor social security number (dssn), with name and specialization. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nPATIENT: SSN (key), Name, Insurance, Date_Admitted, Date_Checked_Out\nDOCTOR: DSSN (key), Name, Specialization\nTEST: Test_ID (key), Test_Name, Test_Date, Test_Time, Result\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nPATIENT ─1─ <HAS_LOG> ═N═ TEST\nDOCTOR ─M─ <PERFORMS> ═N═ TEST\nDOCTOR ─M─ <CARES_FOR> ═N═ PATIENT\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nPATIENT (SSN*, Name, Insurance, Date_Admitted, Date_Checked_Out)\nDOCTOR (DSSN*, Name, Specialization)\nTEST (Test_ID*, Test_Name, Test_Date, Test_Time, Result, Patient_SSN)\n   FK: Patient_SSN → PATIENT\nPERFORMS (DSSN*, Test_ID*)\n   FK: DSSN → DOCTOR\n   FK: Test_ID → TEST\nCARES_FOR (DSSN*, Patient_SSN*)\n   FK: DSSN → DOCTOR\n   FK: Patient_SSN → PATIENT\n\nWHY\nA TEST has a date, a time and a result, so one test belongs to one patient: the log is a 1:N relationship, not an entity. The participation is our assumption (write it beside the drawing): every test has a patient and at least one doctor, every patient has a doctor, a doctor may have no test or no patient yet.",
     "Lecture: projects 2024-2025, Project 5"
    ],
    [
     "Project 6, Company. The company is organized into employees, departments, and projects. Each department has a unique name, a unique number, several locations and a particular employee who manages it; keep the start date of managing. A department controls a number of projects, each with a unique name, a unique number, and a single location. Each employee has a name, Social Security number, address, salary, sex, and birth date, is assigned to one department, and may work on several projects; keep the hours per week on each project and the direct supervisor. Keep the dependents of each employee: first name, sex, birth date, and relationship to the employee. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nEMPLOYEE: Ssn (key), Name (Fname, Minit, Lname), Address, Salary, Sex, Bdate\nDEPARTMENT: Dnumber (key), Dname (second key), Locations (multivalued)\nPROJECT: Pnumber (key), Pname (second key), Plocation\nDEPENDENT (weak): Dependent_name (partial key), Sex, Bdate, Relationship\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nEMPLOYEE ═N═ <WORKS_FOR> ═1═ DEPARTMENT\nEMPLOYEE ─1─ <MANAGES> ═1═ DEPARTMENT   (Start_date on MANAGES)\nDEPARTMENT ─1─ <CONTROLS> ═N═ PROJECT\nEMPLOYEE ═M═ <WORKS_ON> ═N═ PROJECT   (Hours on WORKS_ON)\nEMPLOYEE (supervisor) ─1─ <SUPERVISION> ─N─ EMPLOYEE (supervisee)\nEMPLOYEE ─1─ <<DEPENDENTS_OF>> ═N═ DEPENDENT   (identifying)\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nEMPLOYEE (Fname, Minit, Lname, Ssn*, Bdate, Address, Sex, Salary, Super_ssn, Dno)\n   FK: Super_ssn → EMPLOYEE\n   FK: Dno → DEPARTMENT\nDEPARTMENT (Dname, Dnumber*, Mgr_ssn, Mgr_start_date)\n   FK: Mgr_ssn → EMPLOYEE\nDEPT_LOCATIONS (Dnumber*, Dlocation*)\n   FK: Dnumber → DEPARTMENT\nPROJECT (Pname, Pnumber*, Plocation, Dnum)\n   FK: Dnum → DEPARTMENT\nWORKS_ON (Essn*, Pno*, Hours)\n   FK: Essn → EMPLOYEE\n   FK: Pno → PROJECT\nDEPENDENT (Essn*, Dependent_name*, Sex, Bdate, Relationship)\n   FK: Essn → EMPLOYEE\n\nWHY\nThis is the COMPANY example of the slides without the derived Number_of_employees (the slide text also asks to calculate the number of employees, so there you add a dashed oval).",
     "Lecture: projects 2024-2025, Project 6; Lecture example"
    ],
    [
     "Project 7, Mail order. Employees take orders for parts from customers. Each employee has a unique employee number, first and last name, and ZIP code. Each customer has a unique customer number, first and last name, and ZIP code. Each part has a unique part number, a part name, price, and quantity in stock. Each order placed by a customer is taken by an employee and is given a unique order number. Each order contains specified quantities of one or more parts. Each order has a date of receipt as well as an expected ship date; the actual ship date is also recorded. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nEMPLOYEE: Emp_No (key), Name (Fname, Lname), Zip_Code\nCUSTOMER: Cust_No (key), Name (Fname, Lname), Zip_Code\nPART: Part_No (key), Part_Name, Price, Qty_In_Stock\nORDER: Order_No (key), Receipt_Date, Expected_Ship_Date, Actual_Ship_Date\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nCUSTOMER ─1─ <PLACES> ═N═ ORDER\nEMPLOYEE ─1─ <TAKES> ═N═ ORDER\nORDER ═M═ <CONTAINS> ─N─ PART   (Quantity on CONTAINS)\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nEMPLOYEE (Emp_No*, Fname, Lname, Zip_Code)\nCUSTOMER (Cust_No*, Fname, Lname, Zip_Code)\nPART (Part_No*, Part_Name, Price, Qty_In_Stock)\nORDERS (Order_No*, Receipt_Date, Expected_Ship_Date, Actual_Ship_Date, Cust_No, Emp_No)\n   FK: Cust_No → CUSTOMER\n   FK: Emp_No → EMPLOYEE\nORDER_PART (Order_No*, Part_No*, Quantity)\n   FK: Order_No → ORDERS\n   FK: Part_No → PART\n\nWHY\nAn order has many parts, and the same part number is sold in many orders, so CONTAINS is M:N, not 1:N. There are two quantities: Qty_In_Stock belongs to the part; the ordered Quantity depends on the order and the part together, so it is on CONTAINS. We call the table ORDERS because ORDER is a reserved word in SQL (ORDER BY). ‡",
     "Lecture: projects 2024-2025, Project 7"
    ],
    [
     "Project 8, Bank. Each BANK has a unique Code, a Name and an Address, and is related to one or more BANK-BRANCHes. The Branch-No is unique among each set of BANK-BRANCHes that are related to the same BANK. Each BANK-BRANCH has an Address and Branch Name, and has zero or more LOANs and zero or more ACCTS. Each ACCOUNT has an Acct-No (unique), Balance, and Type and is related to exactly one BANK-BRANCH and to at least one CUSTOMER. Each LOAN has a Loan-No (unique), Amount, and Type and is related to exactly one BANK-BRANCH and to at least one CUSTOMER. Each CUSTOMER has an SSN (unique), Name, Phone, and Address, and is related to zero or more ACCOUNTs and to zero or more LOANs. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nBANK: Code (key), Name, Address\nBANK_BRANCH (weak): Branch_No (partial key), Branch_Name, Address\nACCOUNT: Acct_No (key), Balance, Type\nLOAN: Loan_No (key), Amount, Type\nCUSTOMER: SSN (key), Name, Phone, Address\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nBANK ═1═ <<HAS>> ═N═ BANK_BRANCH   (identifying)\nBANK_BRANCH ─1─ <ACCTS> ═N═ ACCOUNT\nBANK_BRANCH ─1─ <LOANS> ═N═ LOAN\nACCOUNT ═M═ <ACCT_CUST> ─N─ CUSTOMER\nLOAN ═M═ <LOAN_CUST> ─N─ CUSTOMER\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nBANK (Code*, Name, Address)\nBANK_BRANCH (Bank_Code*, Branch_No*, Branch_Name, Address)\n   FK: Bank_Code → BANK\nACCOUNT (Acct_No*, Balance, Type, Bank_Code, Branch_No)\n   FK: Bank_Code, Branch_No → BANK_BRANCH\nLOAN (Loan_No*, Amount, Type, Bank_Code, Branch_No)\n   FK: Bank_Code, Branch_No → BANK_BRANCH\nCUSTOMER (SSN*, Name, Phone, Address)\nACCT_CUST (Acct_No*, SSN*)\n   FK: Acct_No → ACCOUNT\n   FK: SSN → CUSTOMER\nLOAN_CUST (Loan_No*, SSN*)\n   FK: Loan_No → LOAN\n   FK: SSN → CUSTOMER\n\nWHY\nTwo finals asked this exact story. \"Unique among each set of branches related to the same bank\" = weak entity: branch 1 exists in every bank. So the branch key has two columns, and ACCOUNT and LOAN must carry both of them.",
     "Lecture: projects 2024-2025, Project 8"
    ],
    [
     "Project 9, Airline. An AIRPORT has a unique Airport Code, Name, City and State. Each FLIGHT has a unique number, the Airline, and the Weekdays on which it is scheduled. A FLIGHT is composed of one or more FLIGHT LEGs (CO1223 from New York to Los Angeles: leg 1 to Houston, leg 2 from Houston). Each FLIGHT LEG has a departure airport and scheduled departure time, and an arrival airport and scheduled arrival time. A LEG INSTANCE is an instance of a FLIGHT LEG on a specific date. The actual departure and arrival airports and times are recorded after the leg has been concluded. The number of available seats and the AIRPLANE used are also kept. The customer RESERVATIONs on each LEG INSTANCE include the customer name, phone, and seat number(s). For each AIRPLANE TYPE, the type name, manufacturing company, and maximum number of seats are kept, and the AIRPORTs in which planes of this type can land. For each AIRPLANE, the airplane ID, total number of seats, and type are kept. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nAIRPORT: Airport_Code (key), Name, City, State\nFLIGHT: Flight_No (key), Airline, Weekdays\nFLIGHT_LEG (weak, owner FLIGHT): Leg_No (partial key)\nLEG_INSTANCE (weak, owner FLIGHT_LEG): Leg_Date (partial key), Available_Seats\nRESERVATION (weak, owner LEG_INSTANCE): Seat_No (partial key), Customer_Name, Phone\nAIRPLANE_TYPE: Type_Name (key), Company, Max_Seats\nAIRPLANE: Airplane_ID (key), Total_Seats\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nFLIGHT ═1═ <<HAS_LEGS>> ═N═ FLIGHT_LEG\nFLIGHT_LEG ─1─ <<INSTANCE_OF>> ═N═ LEG_INSTANCE\nLEG_INSTANCE ─1─ <<RESERVED_ON>> ═N═ RESERVATION\nAIRPORT ─1─ <DEPARTURE_AIRPORT> ═N═ FLIGHT_LEG   (Sched_Dep_Time)\nAIRPORT ─1─ <ARRIVAL_AIRPORT> ═N═ FLIGHT_LEG   (Sched_Arr_Time)\nAIRPORT ─1─ <DEPARTS> ─N─ LEG_INSTANCE   (Actual_Dep_Time)\nAIRPORT ─1─ <ARRIVES> ─N─ LEG_INSTANCE   (Actual_Arr_Time)\nAIRPLANE ─1─ <ASSIGNED> ═N═ LEG_INSTANCE\nAIRPLANE_TYPE ─1─ <OF_TYPE> ═N═ AIRPLANE\nAIRPLANE_TYPE ─M─ <CAN_LAND> ─N─ AIRPORT\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nAIRPORT (Airport_Code*, Name, City, State)\nFLIGHT (Flight_No*, Airline, Weekdays)\nFLIGHT_LEG (Flight_No*, Leg_No*, Dep_Airport, Sched_Dep_Time, Arr_Airport, Sched_Arr_Time)\n   FK: Flight_No → FLIGHT\n   FK: Dep_Airport → AIRPORT\n   FK: Arr_Airport → AIRPORT\nAIRPLANE_TYPE (Type_Name*, Company, Max_Seats)\nAIRPLANE (Airplane_ID*, Total_Seats, Type_Name)\n   FK: Type_Name → AIRPLANE_TYPE\nLEG_INSTANCE (Flight_No*, Leg_No*, Leg_Date*, Available_Seats, Airplane_ID, Dep_Airport, Actual_Dep_Time, Arr_Airport, Actual_Arr_Time)\n   FK: Flight_No, Leg_No → FLIGHT_LEG\n   FK: Airplane_ID → AIRPLANE\n   FK: Dep_Airport → AIRPORT\n   FK: Arr_Airport → AIRPORT\nRESERVATION (Flight_No*, Leg_No*, Leg_Date*, Seat_No*, Customer_Name, Phone)\n   FK: Flight_No, Leg_No, Leg_Date → LEG_INSTANCE\nCAN_LAND (Type_Name*, Airport_Code*)\n   FK: Type_Name → AIRPLANE_TYPE\n   FK: Airport_Code → AIRPORT\n\nWHY\nLeg 1 exists in every flight and the same leg flies on many dates, so there is a chain of weak entities and the key grows by one column at each step. Leg_No comes from \"leg 1, leg 2\". The actual airports have single lines because they are recorded only after the flight. A customer who reserves two seats has two RESERVATION rows, one for each seat (our decision, because the story gives no reservation number).",
     "Lecture: projects 2024-2025, Project 9"
    ],
    [
     "Project 10, Real estate firm. The firm has a number of sales offices in several states; a sales office has Office-Number and Location. Each sales office is assigned one or more employees (Employee-ID, Employee-Name); an employee must be assigned to only one sales office. For each sales office there is always one employee assigned to manage it; an employee may manage only the office to which he or she is assigned. Property has Property-ID and Location, whose components are Address, City, State and Postcode. Each property must be listed with one (and only one) sales office; an office may have any number of properties or none. Each property has one or more owners (Owner-ID, Owner-Name); an owner may own one or more properties. An attribute of the relationship between property and owner is Percent-Owned. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nSALES_OFFICE: Office_Number (key), Location\nEMPLOYEE: Employee_ID (key), Employee_Name\nPROPERTY: Property_ID (key), Location (composite: Address, City, State, Postcode)\nOWNER: Owner_ID (key), Owner_Name\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nSALES_OFFICE ═1═ <ASSIGNED> ═N═ EMPLOYEE\nEMPLOYEE ─1─ <MANAGES> ═1═ SALES_OFFICE\nSALES_OFFICE ─1─ <LISTS> ═N═ PROPERTY\nOWNER ═M═ <OWNS> ═N═ PROPERTY   (Percent_Owned on OWNS)\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nSALES_OFFICE (Office_Number*, Location, Manager_ID)\n   FK: Manager_ID → EMPLOYEE\nEMPLOYEE (Employee_ID*, Employee_Name, Office_Number)\n   FK: Office_Number → SALES_OFFICE\nPROPERTY (Property_ID*, Address, City, State, Postcode, Office_Number)\n   FK: Office_Number → SALES_OFFICE\nOWNER (Owner_ID*, Owner_Name)\nOWNS (Owner_ID*, Property_ID*, Percent_Owned)\n   FK: Owner_ID → OWNER\n   FK: Property_ID → PROPERTY\n\nWHY\nLocation of a property is composite (one location with four parts), not multivalued: only its parts become columns. The rule \"manages only the office to which he is assigned\" cannot be drawn with these symbols: write it as a note beside the diagram. The sheet prints \"Property- D\"; we read Property-ID.",
     "Lecture: projects 2024-2025, Project 10"
    ],
    [
     "Project 11, Graduation project registration. Professors have an SSN, a name, an age, a rank, and a research specialty. Projects have a project number, sponsor name, starting date and ending date. Graduate students have an SSN, a name, phone, email, and a degree program (CS-IT). Each project is managed by one professor (the principal investigator) and is worked on by one or more professors. Professors can manage and/or work on multiple projects and can count them. Each project is worked on by one or more graduate students. When graduate students work on a project, a professor must supervise their work on the project. Draw (1) the ER model and (2) the referential constraints schema.",
     "(1) ENTITIES\nPROFESSOR: SSN (key), Name, Age, Rank, Specialty, Number_of_projects (derived)\nPROJECT: P_Number (key), Sponsor_Name, Start_Date, End_Date\nGRADUATE: SSN (key), Name, Phone, Email, Degree_Program\n\nRELATIONSHIPS (═ double line, total; ─ single line, partial)\nPROFESSOR ─1─ <MANAGES> ═N═ PROJECT\nPROFESSOR ─M─ <WORKS_ON> ═N═ PROJECT\nASSISTS is ternary: GRADUATE (M, single line), PROJECT (N, double line), PROFESSOR as supervisor (1, single line)\n\n(2) SCHEMA (* = primary key, underline it; draw an arrow for each FK)\nPROFESSOR (SSN*, Name, Age, Rank, Specialty)\nPROJECT (P_Number*, Sponsor_Name, Start_Date, End_Date, Manager_SSN)\n   FK: Manager_SSN → PROFESSOR\nGRADUATE (SSN*, Name, Phone, Email, Degree_Program)\nWORKS_ON (Prof_SSN*, P_Number*)\n   FK: Prof_SSN → PROFESSOR\n   FK: P_Number → PROJECT\nASSISTS (Grad_SSN*, P_Number*, Supervisor_SSN)\n   FK: Grad_SSN → GRADUATE\n   FK: P_Number → PROJECT\n   FK: Supervisor_SSN → PROFESSOR\n\nWHY\n\"Can count them\" = a derived attribute: dashed oval in the ERD, no column in the schema. The text does not limit a student to one project, so students and projects are M:N. If you assume one project for each student, write the assumption: then ASSISTS disappears, and P_Number and Supervisor_SSN become foreign keys in GRADUATE.",
     "Lecture: projects 2024-2025, Project 11"
    ],
    [
     "Compare a strong entity with a weak entity, and give an example of each.",
     "Strong entity: always has its own primary key, which is an attribute within the entity; its existence is independent of any other entity; drawn as a single rectangle. Example: LOAN with Loan_number.\nWeak entity: cannot be uniquely identified using its own attributes; its primary key is its partial key combined with the primary key of the strong entity; its existence is dependent on the strong entity; drawn as a double rectangle, and its relationship as a double diamond. It always has total participation. Example: PAYMENT with the partial key Payment_number, identified by (Loan_number, Payment_number).",
     "Lab 1"
    ],
    [
     "Explain the types of attributes in the ER model, with an example and the symbol of each.",
     "Simple (atomic): cannot be divided further, e.g. Sex. Plain oval.\nComposite: composed of other simple attributes, e.g. Name (Fname, Minit, Lname). Oval with smaller ovals attached.\nSingle-valued: takes only one value for a given entity, e.g. Birth_date. Plain oval.\nMultivalued: can take more than one value for a given entity, e.g. Mob_no. Double oval.\nDerived: can be derived from other attributes, e.g. Age from the date of birth. Dashed oval. The attribute it comes from is stored.\nKey: identifies an entity uniquely in the entity set, e.g. Roll_no. Its name is underlined.\nAn attribute can also be NULL when its value is not applicable or unknown.",
     "Lab 1"
    ],
    [
     "An ER diagram has: STUDENT with key ID and a multivalued Email; CLUB with key Club_No; a relationship JOINS between them, M:N, with the attribute Join_Date; and a relationship LEADS, 1:1, where every club must have one student as leader. Write the referential constraints schema and explain each step.",
     "STUDENT (ID*, Name)\nSTUDENT_EMAIL (ID*, Email*)\n   FK: ID → STUDENT\nCLUB (Club_No*, Club_Name, Leader_ID)\n   FK: Leader_ID → STUDENT\nJOINS (Student_ID*, Club_No*, Join_Date)\n   FK: Student_ID → STUDENT\n   FK: Club_No → CLUB\n\nSteps: (1) each entity type becomes a table (we add a Name column to each only to make them readable). (2) The multivalued Email becomes a table whose key is both columns. (3) LEADS is 1:1 and CLUB is the total side, so Leader_ID goes into CLUB. (4) JOINS is M:N, so it becomes a table with both keys as its primary key, and Join_Date stays with it. Four tables, four foreign keys."
    ]
   ],
   "quiz": [
    {
     "q": "In an ER diagram, a double rectangle represents:",
     "o": [
      [
       "a multivalued attribute",
       "A multivalued attribute is a double oval, not a double rectangle."
      ],
      [
       "a weak entity",
       "Correct. A weak entity type is drawn as a double rectangle and its identifying relationship as a double diamond."
      ],
      [
       "an identifying relationship",
       "The identifying relationship is the double diamond that joins the weak entity to its owner."
      ],
      [
       "total participation",
       "Total participation is a double line between the entity and the diamond."
      ]
     ],
     "a": 1
    },
    {
     "q": "\"Each department has several locations.\" How is Locations drawn in the ERD?",
     "o": [
      [
       "A dashed oval",
       "A dashed oval means derived, a value that is calculated. Locations are given, not calculated."
      ],
      [
       "An oval with smaller ovals attached",
       "That is a composite attribute: one value with parts. Here there are several values."
      ],
      [
       "A double oval",
       "Correct. Several values for the same entity make a multivalued attribute, drawn as a double oval."
      ],
      [
       "An oval with an underlined name",
       "The underline marks a key attribute. A location does not identify the department."
      ]
     ],
     "a": 2
    },
    {
     "q": "Number_of_employees of a DEPARTMENT is found by counting its employees. It is a:",
     "o": [
      [
       "derived attribute",
       "Correct. Its value is calculated from related entities, so it is drawn with a dashed oval and not stored."
      ],
      [
       "stored attribute",
       "A stored attribute is kept in the database and others are calculated from it, such as Birth_date."
      ],
      [
       "composite attribute",
       "A composite attribute is divided into parts. A count is one number with no parts."
      ],
      [
       "partial key",
       "A partial key identifies weak entities of the same owner. A count identifies nothing."
      ]
     ],
     "a": 0
    },
    {
     "q": "The degree of a relationship type is:",
     "o": [
      [
       "the maximum number of instances an entity can take part in",
       "This is the definition of the cardinality ratio, not of the degree."
      ],
      [
       "the number of attributes of the relationship",
       "Attributes such as Hours do not change the degree. WORKS_ON has one attribute but its degree is two."
      ],
      [
       "the number of tables it becomes in the schema",
       "A 1:N relationship becomes no table at all, but its degree is still two."
      ],
      [
       "the number of participating entity types",
       "Correct. Two participating types give a binary relationship and three give a ternary one."
      ]
     ],
     "a": 3
    },
    {
     "q": "Supplier s supplies part p to project j, and the three must be recorded together. SUPPLY is:",
     "o": [
      [
       "a recursive relationship",
       "Recursive means one entity type takes part twice in different roles. Here there are three different types."
      ],
      [
       "a ternary relationship",
       "Correct. Three entity types participate, SUPPLIER, PART and PROJECT, so the degree is three."
      ],
      [
       "an identifying relationship",
       "An identifying relationship joins a weak entity to its owner. None of these three is weak."
      ],
      [
       "a binary relationship with an attribute",
       "The project is an entity with its own data, so it cannot be only an attribute of a binary relationship."
      ]
     ],
     "a": 1
    },
    {
     "q": "An employee supervises other employees. What must be written on the diagram of this recursive relationship?",
     "o": [
      [
       "A dashed underline under Ssn",
       "A dashed underline is for the partial key of a weak entity. EMPLOYEE is strong and Ssn is a full key."
      ],
      [
       "A second rectangle named SUPERVISOR",
       "A supervisor is also an employee, so the same rectangle is used twice. A second one would repeat the data."
      ],
      [
       "The role names, supervisor and supervisee",
       "Correct. The same entity type takes part twice, so the role names are the only way to tell the two lines apart."
      ],
      [
       "The words binary and ternary",
       "The degree is seen from the number of lines. It is never written on the diagram."
      ]
     ],
     "a": 2
    },
    {
     "q": "\"Each project is managed by one professor. A professor can manage many projects.\" The numbers on the diagram are:",
     "o": [
      [
       "1 beside PROFESSOR and N beside PROJECT",
       "Correct. One project has one professor (1 beside PROFESSOR), and one professor has many projects (N beside PROJECT)."
      ],
      [
       "N beside PROFESSOR and 1 beside PROJECT",
       "This is reversed: it says a project has many managers and a professor manages one project only."
      ],
      [
       "M beside PROFESSOR and N beside PROJECT",
       "M:N would allow several managers for one project, but the text says one professor."
      ],
      [
       "1 beside PROFESSOR and 1 beside PROJECT",
       "1:1 would stop a professor from managing a second project, but the text allows many."
      ]
     ],
     "a": 0
    },
    {
     "q": "\"Every loan is related to exactly one branch. A branch has zero or more loans.\" Where is the double line?",
     "o": [
      [
       "Beside BRANCH only",
       "A branch may have zero loans, so not every branch takes part: its line is single."
      ],
      [
       "On both sides",
       "LOAN is total, but BRANCH is partial because of the words \"zero or more\"."
      ],
      [
       "On neither side",
       "\"Exactly one\" means every loan must take part, so one double line is needed."
      ],
      [
       "Beside LOAN only",
       "Correct. Every loan must be related to a branch (total), and a branch may have none (partial)."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which sentence describes a partial key?",
     "o": [
      [
       "It identifies weak entities that belong to the same owner entity",
       "Correct. Payment 1 is unique inside one loan, but other loans also have a payment 1."
      ],
      [
       "It is a key made of several attributes of a strong entity",
       "That is a composite key, such as Registration (State, Number) of a car."
      ],
      [
       "It is a foreign key that may be NULL",
       "A foreign key belongs to the schema, and a partial key becomes part of a primary key, so it cannot be NULL."
      ],
      [
       "It is the second key of an entity with two keys",
       "A second key is a full key and has a solid underline, such as the unique Name of DEPARTMENT."
      ]
     ],
     "a": 0
    },
    {
     "q": "A DRIVER_LICENSE cannot exist without a PERSON, and it has its own License_number. DRIVER_LICENSE is:",
     "o": [
      [
       "a weak entity, because it depends on PERSON",
       "Depending on another entity is total participation. It is weak only when it also has no key of its own."
      ],
      [
       "an attribute of PERSON, because it has no properties",
       "It has a number and other data of its own, so it can be an entity."
      ],
      [
       "a strong entity with total participation",
       "Correct. License_number is its own key, so it is strong; the need for a person is a double line only."
      ],
      [
       "an identifying relationship between two people",
       "It is a thing with a key, not a verb that joins two entities."
      ]
     ],
     "a": 2
    },
    {
     "q": "The attribute Hours (per week, for an employee on a project) belongs to:",
     "o": [
      [
       "EMPLOYEE, because the employee does the work",
       "One employee has different hours on different projects, so one column in EMPLOYEE cannot hold them."
      ],
      [
       "the relationship WORKS_ON",
       "Correct. The value depends on the employee and the project together, so in an M:N it must stay on the relationship."
      ],
      [
       "PROJECT, because the hours are spent on it",
       "One project has different hours for each of its employees, so it cannot be one column of PROJECT."
      ],
      [
       "DEPARTMENT, because it controls the project",
       "The department is not part of the sentence at all: the hours link an employee with a project."
      ]
     ],
     "a": 1
    },
    {
     "q": "<span class=\"ltr\">CUSTOMER ─1─ &lt;PLACES&gt; ═N═ ORDER</span>. How is PLACES mapped to the schema?",
     "o": [
      [
       "A new table PLACES with both keys",
       "A separate table is for M:N. In 1:N a column is enough, because each order has one customer."
      ],
      [
       "Order_No becomes a foreign key in CUSTOMER",
       "A customer has many orders, so they do not fit in one column of CUSTOMER."
      ],
      [
       "Nothing is added, the names show the link",
       "Without a foreign key the relationship is lost: nobody can tell who placed the order."
      ],
      [
       "Cust_No becomes a foreign key in ORDER",
       "Correct. The key of the 1 side goes to the N side, and each order row holds its one customer."
      ]
     ],
     "a": 3
    },
    {
     "q": "STUDENT has the key Code and a multivalued Phone. The correct tables are:",
     "o": [
      [
       "STUDENT (Code*, Name, Phone1, Phone2)",
       "This fixes the number at two and leaves empty cells for the others. A multivalued attribute gets its own table."
      ],
      [
       "STUDENT (Code*, Name) and STUDENT_PHONE (Code*, Phone*)",
       "Correct. The second table takes the key of the owner with the value, and both columns form its primary key."
      ],
      [
       "STUDENT (Code*, Name) and STUDENT_PHONE (Code*, Phone)",
       "With Code alone as the key a student could have only one row, so only one phone."
      ],
      [
       "STUDENT (Code*, Phone*, Name)",
       "The name would be repeated for every phone of the student, which is redundancy."
      ]
     ],
     "a": 1
    },
    {
     "q": "PAYMENT is a weak entity with partial key Payment_No, owned by LOAN with key Loan_No. The primary key of the PAYMENT table is:",
     "o": [
      [
       "Payment_No",
       "Payment 1 exists in every loan, so this value repeats in the table."
      ],
      [
       "Loan_No",
       "One loan has many payments, so its number repeats in many rows."
      ],
      [
       "Loan_No and Payment_No together",
       "Correct. The key of a weak entity is the key of its owner combined with its partial key."
      ],
      [
       "It has no primary key, because it is weak",
       "Weak means no key in the ERD. Every table still needs a primary key, and it borrows one from the owner."
      ]
     ],
     "a": 2
    },
    {
     "q": "MANAGES is 1:1 between EMPLOYEE (partial) and DEPARTMENT (total), with Start_date. Where do the manager and the date go?",
     "o": [
      [
       "Into DEPARTMENT, as Mgr_ssn and Mgr_start_date",
       "Correct. DEPARTMENT is the total side: every department has a manager, so the columns are always filled."
      ],
      [
       "Into EMPLOYEE, as Managed_dno and Start_date",
       "It would work, but nearly all employees manage nothing, so nearly all the cells would be NULL. The slides do not do this."
      ],
      [
       "Into a table with the primary key (Ssn, Dnumber)",
       "That key is for M:N and would let one department have many managers."
      ],
      [
       "The manager into DEPARTMENT and the date into EMPLOYEE",
       "The date describes the managing, so it must stay with the manager column in the same table."
      ]
     ],
     "a": 0
    },
    {
     "q": "How does the recursive relationship SUPERVISION (1:N) appear in the COMPANY schema?",
     "o": [
      [
       "As a table SUPERVISOR with the same columns as EMPLOYEE",
       "This repeats all the data of employees who are supervisors."
      ],
      [
       "As a foreign key Super_ssn in DEPARTMENT",
       "The supervisor belongs to each employee, not to a department. DEPARTMENT holds the manager."
      ],
      [
       "As a table with Ssn alone for all the pairs",
       "One column cannot hold a pair, and a 1:N relationship does not need a table."
      ],
      [
       "As a foreign key Super_ssn in EMPLOYEE that references EMPLOYEE(Ssn)",
       "Correct. The N side is the supervised employee, so the key of the supervisor is stored in his row and points back to the same table."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the design process, the ER diagram is the result of:",
     "o": [
      [
       "physical design",
       "Physical design decides storage structures, file organizations, indexes and access paths."
      ],
      [
       "conceptual design",
       "Correct. The conceptual schema describes entity types, relationships and constraints, and the ERD shows it."
      ],
      [
       "logical design",
       "Logical design starts from the ERD and turns it into a database schema of the DBMS."
      ],
      [
       "requirements collection",
       "This step gives the written requirements, from which the ERD is drawn later."
      ]
     ],
     "a": 1
    },
    {
     "q": "Value sets (domains) of attributes are displayed in ER diagrams.",
     "o": [
      [
       "True",
       "The diagram shows names of attributes and their kinds only. The allowed values are specified later with data types."
      ],
      [
       "False",
       "Correct. The slide says it directly: value sets are not displayed in ER diagrams."
      ]
     ],
     "a": 1
    },
    {
     "q": "What are composite attributes?",
     "o": [
      [
       "They are those attributes which cannot be further divided into other attributes",
       "This is the definition of a simple (atomic) attribute, the opposite of composite."
      ],
      [
       "They are those attributes which can further be divided into other attributes",
       "Correct. A composite attribute is composed of smaller simple attributes, for example Name into Fname, Minit and Lname (L4, Entities and Attributes: composite versus simple)."
      ],
      [
       "They are those attributes which are essentially the primary keys of the relation",
       "A primary key identifies the tuples; an attribute can be composite without being a key, such as Address."
      ],
      [
       "None of the mentioned",
       "The definition of a composite attribute is written in one of the choices, so this is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "For a binary many to many relationships, the ______ of the participating entity sets becomes the prime attribute",
     "o": [
      [
       "Intersection of primary keys",
       "The two entity types have different keys (Ssn and Pnumber), so there is nothing in common to intersect."
      ],
      [
       "Primary key of either one",
       "One key is enough only for a 1:1 relationship; here one employee repeats with many projects."
      ],
      [
       "Union of primary keys",
       "Correct. An M:N relationship becomes its own table whose primary key is both keys together, for example WORKS_ON with (Essn, Pno) (L4, COMPANY schema; L5, CREATE TABLE WORKS_ON)."
      ],
      [
       "Primary key on the many side",
       "This is the rule for 1:N. In M:N both sides are many, so one side alone cannot identify a row."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "We can specify primary key in the Entity-Relationship model",
     "o": [
      [
       "True",
       "Correct. An ER diagram shows the key attribute of each entity type as an underlined oval, such as Ssn for EMPLOYEE (L4, Key attribute, and the COMPANY ER diagram)."
      ],
      [
       "False",
       "It would be false only if keys appeared for the first time in the tables, but the ER diagram already underlines them."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Derived attributes can be directly represented in the relational data model.",
     "o": [
      [
       "True",
       "The COMPANY diagram draws Number_of_employees with a dashed oval, and the DEPARTMENT table has no such column."
      ],
      [
       "False",
       "Correct. A derived attribute is computed from other data (age from birth date, number of employees by counting), so it is not stored as a column: Number_of_employees is in the COMPANY ER diagram but not in the schema (L4, COMPANY)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Many-to-many (N:M) relationship: A relationship in which an instance can occur multiple times in each entity.",
     "o": [
      [
       "True",
       "Correct. In M:N an entity on either side can take part in many relationship instances, for example an employee works on several projects and a project has several employees (L4, Relationship types; book 3.4.3)."
      ],
      [
       "False",
       "It would be false for 1:1 or 1:N, where at least one side can take part only once."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 5,
   "title": "Chapter 4 (part 1): SQL Data Definition and Constraints",
   "notes": [
    {
     "h": "SQL: what it is, and its words for relation, tuple, attribute",
     "pts": [
      "<b>SQL</b> = <b>Structured Query Language</b>. It is considered <b>one of the major reasons for the commercial success of relational databases</b>.",
      "SQL has statements for <b>data definitions, queries, and updates</b>, so it is <b>both a DDL and a DML</b>.",
      "<b>In the words of Lab 2:</b> SQL is a standard language for storing, manipulating and retrieving data in databases. It can be used in MySQL, SQL Server, MS Access, Oracle and other database systems.",
      "<b>Terminology:</b> SQL uses <b>table, row and column</b> for the relational model terms <b>relation, tuple and attribute</b>.",
      "<b>CREATE</b> is the <b>main SQL command for data definition</b>. It creates schemas, tables, domains and views.",
      "<b>One difference from the formal model:</b> an SQL table may contain two identical rows unless it has a key, so in general it is a multiset (bag), not a set. Declare a primary key in every table."
     ],
     "table": [
      [
       "Relational model",
       "SQL"
      ],
      [
       "Relation",
       "Table"
      ],
      [
       "Tuple",
       "Row"
      ],
      [
       "Attribute",
       "Column"
      ]
     ]
    },
    {
     "h": "Schema, catalog and SQL environment",
     "pts": [
      "<b>SQL schema:</b> identified by a <b>schema name</b>. It includes an <b>authorization identifier</b> (the user or account who owns the schema) and <b>descriptors for each element</b>.",
      "<b>Schema elements include</b> tables, constraints, views, domains, and others.",
      "<b>Each statement in SQL ends with a semicolon.</b>",
      "<b>CREATE SCHEMA statement:</b><pre>CREATE SCHEMA COMPANY\n  AUTHORIZATION Jsmith;</pre>It creates a schema called COMPANY, owned by the user Jsmith. The slide writes the name between quotes; in standard SQL it is written without them ‡.",
      "<b>Catalog:</b> a <b>named collection of schemas</b> in an SQL environment.",
      "<b>SQL environment:</b> an <b>installation of an SQL-compliant RDBMS on a computer system</b>.",
      "<b>From big to small:</b> environment, then catalog, then schema, then table, then column."
     ]
    },
    {
     "h": "The CREATE TABLE command, and how to write it in the exam",
     "pts": [
      "<b>CREATE TABLE specifies a new relation:</b> provide a <b>name</b>, then specify the <b>attributes</b> and the <b>initial constraints</b>. Each attribute has a name, a data type and, if needed, a constraint such as NOT NULL.",
      "<b>We can optionally specify the schema:</b> <code>CREATE TABLE COMPANY.EMPLOYEE ...</code> or only <code>CREATE TABLE EMPLOYEE ...</code>",
      "<b>Base tables (base relations):</b> the relation and its tuples are <b>actually created and stored as a file</b> by the DBMS.",
      "<b>Virtual relations:</b> created through the <b>CREATE VIEW</b> statement; they may not correspond to a stored file.",
      "<b>Some foreign keys may cause errors,</b> because they are specified either via <b>circular references</b> (Super_ssn of EMPLOYEE refers to EMPLOYEE itself; EMPLOYEE and DEPARTMENT refer to each other) or because they <b>refer to a table that has not yet been created</b> (Dno of EMPLOYEE refers to DEPARTMENT).",
      "<b>The solution:</b> leave that foreign key out of the first CREATE TABLE and add it later with ALTER TABLE:<pre>ALTER TABLE EMPLOYEE\nADD FOREIGN KEY (Dno)\n  REFERENCES DEPARTMENT(Dnumber);</pre>",
      "<b>Method for \"Create the ... table\":</b> (1) take the relation from your schema drawing; (2) one line for each attribute: name, type, NOT NULL if it is required; (3) PRIMARY KEY (...); (4) one FOREIGN KEY ... REFERENCES ... for each arrow; (5) close with <code>);</code>.",
      "<b>Common mistakes:</b> no comma between lines, a comma after the last line, no data type, a space or a hyphen in a name (write <code>Page_Count</code>), forgetting the primary key."
     ],
     "code": "CREATE TABLE table_name (\n  column1  datatype  NOT NULL,\n  column2  datatype,\n  column3  datatype  NOT NULL,\n  PRIMARY KEY (column1),\n  FOREIGN KEY (column3)\n    REFERENCES other_table(its_key)\n);",
     "fig": [
      "db-create-order"
     ],
     "figAt": {
      "db-create-order": 5
     },
     "figH": {
      "db-create-order": "Two tables that refer to each other: create them in the right order"
     }
    },
    {
     "h": "COMPANY schema in SQL: EMPLOYEE and DEPARTMENT",
     "pts": [
      "These are the statements of the slide. Each FOREIGN KEY line is one arrow of the referential integrity figure: Super_ssn and Dno in EMPLOYEE, Mgr_ssn in DEPARTMENT.",
      "<b>Choice of types:</b> names are VARCHAR(15); Minit and Sex are CHAR (one character); Ssn is CHAR(9) because it always has 9 digits and we never calculate with it; Salary is DECIMAL(10,2): 10 digits, 2 of them after the point.",
      "<b>UNIQUE (Dname)</b> makes the department name an alternate key: two departments cannot have the same name.",
      "<b>Order problem:</b> EMPLOYEE refers to DEPARTMENT, which is not created yet, so SQL Server rejects the first statement as written. Create EMPLOYEE without the Dno foreign key, create DEPARTMENT, then add the foreign key with ALTER TABLE ‡.",
      "In the exam, writing the full statement with all its foreign keys is correct: the slides do the same."
     ],
     "code": "CREATE TABLE EMPLOYEE (\n Fname VARCHAR(15) NOT NULL,\n Minit CHAR,\n Lname VARCHAR(15) NOT NULL,\n Ssn CHAR(9) NOT NULL,\n Bdate DATE,\n Address VARCHAR(30),\n Sex CHAR,\n Salary DECIMAL(10,2),\n Super_ssn CHAR(9),\n Dno INT NOT NULL,\n PRIMARY KEY (Ssn),\n FOREIGN KEY (Super_ssn)\n  REFERENCES EMPLOYEE(Ssn),\n FOREIGN KEY (Dno)\n  REFERENCES DEPARTMENT(Dnumber)\n);\nCREATE TABLE DEPARTMENT (\n Dname VARCHAR(15) NOT NULL,\n Dnumber INT NOT NULL,\n Mgr_ssn CHAR(9) NOT NULL,\n Mgr_start_date DATE,\n PRIMARY KEY (Dnumber),\n UNIQUE (Dname),\n FOREIGN KEY (Mgr_ssn)\n  REFERENCES EMPLOYEE(Ssn)\n);",
     "fig": [
      "db-create-lines"
     ],
     "figAt": {
      "db-create-lines": 2
     },
     "figH": {
      "db-create-lines": "CREATE TABLE line by line: what each word does"
     }
    },
    {
     "h": "COMPANY schema in SQL: the other four tables",
     "pts": [
      "<b>Composite primary keys:</b> DEPT_LOCATIONS (Dnumber, Dlocation), WORKS_ON (Essn, Pno) and DEPENDENT (Essn, Dependent_name). A composite key <b>must</b> be written on its own line: PRIMARY KEY (a, b).",
      "<b>WORKS_ON has two foreign keys,</b> one for each side of the many-to-many relationship: Essn to EMPLOYEE and Pno to PROJECT.",
      "<b>The names may differ:</b> <code>FOREIGN KEY (Dnum) REFERENCES DEPARTMENT(Dnumber)</code>. In the first brackets write the column of this table, in the second the key of the other table.",
      "<b>Hours DECIMAL(3,1)</b> holds up to 99.9: three digits, one after the point.",
      "<b>A contradiction between two slides</b> ‡: here Hours is NOT NULL, but in the COMPANY state of Lecture 3 the employee 888665555 has Hours = NULL on project 20. With this statement that row would be rejected; to store it, remove NOT NULL from Hours."
     ],
     "code": "CREATE TABLE DEPT_LOCATIONS (\n Dnumber INT NOT NULL,\n Dlocation VARCHAR(15) NOT NULL,\n PRIMARY KEY (Dnumber, Dlocation),\n FOREIGN KEY (Dnumber)\n  REFERENCES DEPARTMENT(Dnumber)\n);\nCREATE TABLE PROJECT (\n Pname VARCHAR(15) NOT NULL,\n Pnumber INT NOT NULL,\n Plocation VARCHAR(15),\n Dnum INT NOT NULL,\n PRIMARY KEY (Pnumber),\n UNIQUE (Pname),\n FOREIGN KEY (Dnum)\n  REFERENCES DEPARTMENT(Dnumber)\n);\nCREATE TABLE WORKS_ON (\n Essn CHAR(9) NOT NULL,\n Pno INT NOT NULL,\n Hours DECIMAL(3,1) NOT NULL,\n PRIMARY KEY (Essn, Pno),\n FOREIGN KEY (Essn)\n  REFERENCES EMPLOYEE(Ssn),\n FOREIGN KEY (Pno)\n  REFERENCES PROJECT(Pnumber)\n);\nCREATE TABLE DEPENDENT (\n Essn CHAR(9) NOT NULL,\n Dependent_name VARCHAR(15) NOT NULL,\n Sex CHAR,\n Bdate DATE,\n Relationship VARCHAR(8),\n PRIMARY KEY (Essn, Dependent_name),\n FOREIGN KEY (Essn)\n  REFERENCES EMPLOYEE(Ssn)\n);"
    },
    {
     "h": "Data types: numeric, character, bit and Boolean",
     "pts": [
      "Every column needs a data type; the type gives the domain of its values. The table lists the types of the slide.",
      "<b>CHAR(n) or VARCHAR(n)?</b> CHAR is fixed length: a shorter string is padded with blanks on the right up to n. VARCHAR is varying length, up to n. Use CHAR for codes of one fixed length (Ssn, Sex) and VARCHAR for names and addresses.",
      "<b>Default length:</b> CHAR without a number means one character, because the default for n is 1. That is why the slides write <code>Sex CHAR</code>.",
      "<b>DECIMAL(i, j)</b> (course book; also DEC and NUMERIC): i, the precision, is the total number of digits; j, the scale, is the number of digits after the decimal point. Salary DECIMAL(10,2) has 8 digits before the point and 2 after it.",
      "<b>Text values</b> are written between single quotes and are case sensitive: 'Cairo'. A bit string is preceded by the letter B: B'10101' ‡. Numbers are written without quotes.",
      "<b>Boolean:</b> the slide gives the values TRUE or FALSE or NULL. The course book calls the third value UNKNOWN: it comes from comparisons with NULL.",
      "<b>Large values</b> (course book): CLOB for large text such as documents, BLOB for large binary values such as images."
     ],
     "table": [
      [
       "Group",
       "Types",
       "Example"
      ],
      [
       "Integer numbers",
       "INTEGER, INT, SMALLINT",
       "Dnumber INT"
      ],
      [
       "Floating-point (real) numbers",
       "FLOAT or REAL, DOUBLE PRECISION",
       "Gpa REAL"
      ],
      [
       "Formatted numbers",
       "DECIMAL(i,j), DEC(i,j), NUMERIC(i,j)",
       "Salary DECIMAL(10,2)"
      ],
      [
       "Character string, fixed length",
       "CHAR(n), CHARACTER(n)",
       "Ssn CHAR(9)"
      ],
      [
       "Character string, varying length",
       "VARCHAR(n), CHAR VARYING(n), CHARACTER VARYING(n)",
       "Fname VARCHAR(15)"
      ],
      [
       "Bit string, fixed length",
       "BIT(n)",
       "Flags BIT(8)"
      ],
      [
       "Bit string, varying length",
       "BIT VARYING(n)",
       "Mask BIT VARYING(16)"
      ],
      [
       "Boolean",
       "BOOLEAN: TRUE, FALSE or NULL",
       "Active BOOLEAN"
      ],
      [
       "Date",
       "DATE: YYYY-MM-DD",
       "Bdate DATE"
      ]
     ],
     "fig": [
      "db-type-boxes"
     ],
     "figAt": {
      "db-type-boxes": 3
     },
     "figH": {
      "db-type-boxes": "How a value sits in CHAR, VARCHAR and DECIMAL"
     }
    },
    {
     "h": "DATE, TIME, TIMESTAMP, INTERVAL and CREATE DOMAIN",
     "pts": [
      "<b>DATE:</b> <b>ten positions</b>; the components are YEAR, MONTH and DAY in the form <b>YYYY-MM-DD</b>, for example '1980-12-04' for 4 December 1980.",
      "<b>TIME</b> (course book): at least eight positions, HOUR, MINUTE and SECOND in the form HH:MM:SS.",
      "<b>TIMESTAMP:</b> includes the <b>DATE and TIME fields</b>, plus a minimum of <b>six positions for decimal fractions of seconds</b>: '2008-09-27 09:12:47.648302'.",
      "<b>INTERVAL:</b> specifies a <b>relative value</b> that can be used to <b>increment or decrement</b> an absolute value of a date, time, or timestamp. Example ‡: DATE '2026-01-01' + INTERVAL '7' DAY.",
      "<b>Domain:</b> a <b>name used with the attribute specification</b> in place of a data type:<pre>CREATE DOMAIN SSN_TYPE AS CHAR(9);</pre>",
      "<b>Two benefits:</b> it makes it <b>easier to change the data type</b> for a domain that is used by numerous attributes, and it <b>improves schema readability</b>.",
      "<b>Use:</b> SSN_TYPE can be written in place of CHAR(9) for Ssn and Super_ssn of EMPLOYEE, Mgr_ssn of DEPARTMENT, Essn of WORKS_ON, and Essn of DEPENDENT.",
      "<b>A domain with a rule</b> (course book): department numbers from 1 to 20:<pre>CREATE DOMAIN D_NUM AS INTEGER\n  CHECK (D_NUM &gt; 0\n         AND D_NUM &lt; 21);</pre>In standard SQL the word VALUE is written inside this CHECK in place of the domain name ‡."
     ]
    },
    {
     "h": "Constraints in SQL: NOT NULL, DEFAULT, CHECK",
     "pts": [
      "<b>Basic constraints that can be specified in SQL:</b> (1) key and referential integrity constraints; (2) restrictions on attribute domains and NULLs; (3) constraints on individual tuples within a relation.",
      "<b>In the words of Lab 2:</b> constraints limit the type of data that can go into a table. This ensures the <b>accuracy and reliability</b> of the data. If there is any violation, the action is <b>aborted</b>. They can be <b>column level</b> (apply to one column) or <b>table level</b> (apply to the whole table).",
      "<b>NOT NULL:</b> NULL is not permitted for a particular attribute. For the attributes of the primary key it is always implied.",
      "<b>DEFAULT &lt;value&gt;:</b> the value used for a new row when no value is given for the column: <code>Dno INT NOT NULL DEFAULT 1,</code> With no DEFAULT clause the column gets NULL, if NULL is permitted.",
      "<b>CHECK clause:</b> restricts the values of an attribute:<pre>Dnumber INT NOT NULL\n  CHECK (Dnumber &gt; 0\n         AND Dnumber &lt; 21)</pre>Here 1 and 20 are accepted; 0 and 21 are rejected.",
      "<b>CHECK on tuples:</b> written at the end of CREATE TABLE when the rule compares columns of the same row. If DEPARTMENT had an additional attribute Dept_create_date, then this makes sure that the manager's start date is later than the department creation date:<pre>CHECK (Dept_create_date\n       &lt;= Mgr_start_date)</pre>As written, the same day is also accepted ‡. It is checked for each row, whenever a row is inserted or modified.",
      "<b>CHECK and NULL:</b> if the column is NULL the result is unknown and the row is accepted. To forbid that, add NOT NULL ‡.",
      "<b>The semicolon on the slides</b> after pieces such as <code>Dname VARCHAR(15) UNIQUE;</code> is only the end of the example. Inside CREATE TABLE each piece ends with a comma, and the last one with nothing ‡."
     ],
     "table": [
      [
       "Constraint (Lab 2 list)",
       "What it does"
      ],
      [
       "NOT NULL",
       "Ensures that a column cannot have a NULL value"
      ],
      [
       "UNIQUE",
       "Ensures that all values in a column are different"
      ],
      [
       "PRIMARY KEY",
       "A combination of NOT NULL and UNIQUE; uniquely identifies each row in a table"
      ],
      [
       "FOREIGN KEY",
       "Refers to a row in another table through its primary key"
      ],
      [
       "CHECK",
       "Ensures that all values in a column satisfy a specific condition"
      ],
      [
       "DEFAULT",
       "Sets a default value for a column when no value is specified"
      ],
      [
       "INDEX",
       "Used to create and retrieve data from the database very quickly (it is an object for speed, not really a rule on the data ‡)"
      ]
     ]
    },
    {
     "h": "PRIMARY KEY, UNIQUE, FOREIGN KEY and the triggered actions",
     "pts": [
      "<b>PRIMARY KEY clause:</b> specifies <b>one or more attributes</b> that make up the primary key of a relation. For a single attribute it may follow the attribute directly: <code>Dnumber INT PRIMARY KEY</code>. A table has only one primary key.",
      "<b>UNIQUE clause:</b> specifies <b>alternate (secondary) keys</b>: <code>Dname VARCHAR(15) UNIQUE</code>. A table may have several UNIQUE clauses.",
      "<b>FOREIGN KEY clause:</b> specifies referential integrity. <b>Default operation: reject the update on violation</b> (the RESTRICT option).",
      "<b>Referential triggered action clause:</b> attached to the foreign key to choose another action. The options include <b>SET NULL, CASCADE and SET DEFAULT</b>, and each is written with <b>ON DELETE</b> or <b>ON UPDATE</b>.",
      "<b>SET NULL or SET DEFAULT:</b> the action taken by the DBMS is <b>the same for both ON DELETE and ON UPDATE</b>: the foreign key value becomes NULL, or the default value of the column.",
      "<b>CASCADE differs:</b> ON DELETE CASCADE <b>deletes</b> the referencing rows; ON UPDATE CASCADE <b>changes</b> their foreign key to the new value of the primary key.",
      "<b>CASCADE is suitable for \"relationship\" relations</b> such as WORKS_ON. The book adds relations of multivalued attributes such as DEPT_LOCATIONS, and of weak entity types such as DEPENDENT.",
      "<b>Worked example</b> (Figure 4.2 of the book, the code above, with departments 1, 4 and 5). Delete employee 333445555: the Super_ssn of the employees he supervised becomes NULL. Change his Ssn to 333000333: their Super_ssn becomes 333000333. Delete department 5: its employees move to Dno = 1, the default; its three rows in DEPT_LOCATIONS are deleted.",
      "<b>Naming a constraint:</b> <code>CONSTRAINT EMPSUPERFK FOREIGN KEY ...</code> The name is optional and must be unique in the schema. It is needed if you want to drop the constraint later."
     ],
     "code": "CREATE TABLE EMPLOYEE (\n  ...,\n  Dno INT NOT NULL DEFAULT 1,\n  CONSTRAINT EMPPK\n    PRIMARY KEY (Ssn),\n  CONSTRAINT EMPSUPERFK\n    FOREIGN KEY (Super_ssn)\n    REFERENCES EMPLOYEE(Ssn)\n    ON DELETE SET NULL\n    ON UPDATE CASCADE,\n  CONSTRAINT EMPDEPTFK\n    FOREIGN KEY (Dno)\n    REFERENCES DEPARTMENT(Dnumber)\n    ON DELETE SET DEFAULT\n    ON UPDATE CASCADE\n);\nCREATE TABLE DEPARTMENT (\n  ...,\n  Mgr_ssn CHAR(9) NOT NULL\n    DEFAULT '888665555',\n  ...,\n  CONSTRAINT DEPTPK\n    PRIMARY KEY (Dnumber),\n  CONSTRAINT DEPTSK\n    UNIQUE (Dname),\n  CONSTRAINT DEPTMGRFK\n    FOREIGN KEY (Mgr_ssn)\n    REFERENCES EMPLOYEE(Ssn)\n    ON DELETE SET DEFAULT\n    ON UPDATE CASCADE\n);\nCREATE TABLE DEPT_LOCATIONS (\n  ...,\n  PRIMARY KEY (Dnumber, Dlocation),\n  FOREIGN KEY (Dnumber)\n    REFERENCES DEPARTMENT(Dnumber)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\n);",
     "fig": [
      "db-fk-actions"
     ],
     "figAt": {
      "db-fk-actions": 5
     },
     "figH": {
      "db-fk-actions": "Play ON DELETE and ON UPDATE on real rows"
     }
    },
    {
     "h": "DDL and DML: which command belongs where",
     "pts": [
      "<b>Data Definition Language (DDL):</b> used to specify the database schema, the structure of the database. Commands of Lab 2: <b>Create, Alter, Drop and Rename</b>. The table on the next lab slide adds Truncate and Comment.",
      "<b>Data Manipulation Language (DML):</b> used to access, modify or retrieve the data. Commands: <b>Select, Insert, Update, Delete</b>. The lab table adds Merge and Call.",
      "<b>From the words of the question to the command:</b> \"retrieve\" is SELECT; \"add values\" is INSERT; \"add a column (attribute)\" is ALTER ... ADD; \"delete a row\" is DELETE; \"delete a column\" is ALTER ... DROP; \"set the value of a column to a new value\" is UPDATE.",
      "<b>A trick to remember the syntax:</b> in DDL the word TABLE comes before the table name (CREATE TABLE T, ALTER TABLE T, DROP TABLE T); in DML it does not (INSERT INTO T, UPDATE T, DELETE FROM T, SELECT ... FROM T).",
      "<b>Do not mix them:</b> DROP TABLE removes the table itself, DELETE removes rows and keeps the table; ALTER changes the columns, UPDATE changes the values."
     ],
     "table": [
      [
       "Basis for comparison",
       "DDL",
       "DML"
      ],
      [
       "Basic",
       "Used to create the database schema",
       "Used to populate and manipulate the database"
      ],
      [
       "Full form",
       "Data Definition Language",
       "Data Manipulation Language"
      ],
      [
       "Classification",
       "Not classified further",
       "Classified further as procedural and non-procedural DMLs"
      ],
      [
       "Commands",
       "CREATE, ALTER, DROP, TRUNCATE, COMMENT, RENAME",
       "SELECT, INSERT, UPDATE, DELETE, MERGE, CALL"
      ]
     ],
     "fig": [
      "db-ddl-or-dml"
     ],
     "figAt": {
      "db-ddl-or-dml": 3
     },
     "figH": {
      "db-ddl-or-dml": "From the words of the question to the command"
     }
    },
    {
     "h": "CREATE DATABASE and the DROP command",
     "pts": [
      "<b>Create a database:</b> <code>CREATE DATABASE databasename;</code>",
      "<b>Create a table</b> (Lab 2 example):<pre>CREATE TABLE students (\n  id         int,\n  Last_name  nvarchar(20),\n  username   nvarchar(20)\n);</pre>The lab slide has an extra comma after the last column: remove it ‡. nvarchar is the SQL Server type for text in any language, Arabic included ‡.",
      "<b>Drop a database or a table:</b> <code>DROP DATABASE databasename;</code> and <code>DROP TABLE table_name;</code> Example: <code>DROP TABLE students;</code>",
      "<b>DROP TABLE</b> deletes all the records <b>and removes the table definition from the catalog</b>. To delete only the records and keep the table for future use, use the DELETE command.",
      "<b>Two drop behavior options</b> (course book): <b>RESTRICT</b> drops the element only if nothing refers to it (a schema only if it has no elements); <b>CASCADE</b> also drops everything that refers to it.<pre>DROP SCHEMA COMPANY CASCADE;\nDROP TABLE DEPENDENT CASCADE;</pre>",
      "<b>DROP TABLE ... CASCADE drops constraints, not the other tables:</b> after DROP TABLE DEPARTMENT CASCADE, EMPLOYEE still exists, but its foreign key to DEPARTMENT is gone ‡."
     ]
    },
    {
     "h": "ALTER TABLE: add, drop and change a column",
     "pts": [
      "<b>ALTER TABLE changes the definition of a table that already exists.</b> The possible actions: add or drop a column, change a column definition, add or drop table constraints. It is not on the lecture slides, but both finals of 2022/2023 ask it; it comes from Lab 2 and book section 5.4.2.",
      "<b>Add a column (learn this one by heart):</b><pre>ALTER TABLE table_name\nADD column_name datatype;</pre>Lab example:<pre>ALTER TABLE students\nADD email nvarchar(20);</pre>",
      "<b>Exam example:</b> add a new attribute \"EMail\" to the Employee table:<pre>ALTER TABLE EMPLOYEE\nADD EMail VARCHAR(30);</pre>",
      "<b>ADD or ADD COLUMN?</b> The book (standard SQL) writes <code>ALTER TABLE COMPANY.EMPLOYEE ADD COLUMN Job VARCHAR(12);</code> SQL Server accepts only ADD without the word COLUMN ‡. Write ADD as in the lab.",
      "<b>What do the old rows get?</b> If no DEFAULT is specified, the new column is NULL in all the existing rows; so <b>NOT NULL is not allowed without a DEFAULT</b> when the table has rows. Fill the values later with UPDATE, one row at a time or by a condition.",
      "<b>Drop a column:</b><pre>ALTER TABLE table_name\nDROP COLUMN column_name;</pre>Example: <code>ALTER TABLE students DROP COLUMN email;</code> Here the word COLUMN is written.",
      "<b>CASCADE or RESTRICT for a column</b> (course book): <code>ALTER TABLE COMPANY.EMPLOYEE DROP COLUMN Address CASCADE;</code> CASCADE also drops the constraints and views that reference the column; RESTRICT succeeds only if none reference it.",
      "<b>Change the default of a column</b> (course book):<pre>ALTER TABLE COMPANY.DEPARTMENT\nALTER COLUMN Mgr_ssn\nDROP DEFAULT;\n\nALTER TABLE COMPANY.DEPARTMENT\nALTER COLUMN Mgr_ssn\nSET DEFAULT '333445555';</pre>"
     ],
     "code": "ALTER TABLE EMPLOYEE\nADD EMail VARCHAR(30);\n\nALTER TABLE EMPLOYEE\nDROP COLUMN EMail;",
     "fig": [
      "db-alter-before-after"
     ],
     "figAt": {
      "db-alter-before-after": 5
     },
     "figH": {
      "db-alter-before-after": "ALTER TABLE: the table before and after"
     }
    },
    {
     "h": "ALTER TABLE: add and drop constraints",
     "pts": [
      "A constraint can be added after the table was created. Use <b>ADD</b> followed by the same text that you would write inside CREATE TABLE.",
      "<b>UNIQUE:</b><pre>ALTER TABLE Persons\nADD UNIQUE (ID);</pre>",
      "<b>FOREIGN KEY</b> after table creation:<pre>ALTER TABLE Orders\nADD FOREIGN KEY (PersonID)\n  REFERENCES Persons(PersonID);</pre>",
      "<b>CHECK</b> after table creation:<pre>ALTER TABLE Persons\nADD CHECK (Age &gt;= 18);</pre>",
      "<b>DEFAULT</b> after table creation, in the SQL Server way of Lab 2, without or with a name:<pre>ALTER TABLE Orders\nADD DEFAULT 'giza' FOR City;\n\nALTER TABLE Orders\nADD CONSTRAINT df_City\nDEFAULT 'Sandnes' FOR City;</pre>The lab slide writes 'gize', and the Orders table of the lab has no City column, so the column must exist first ‡.",
      "<b>Drop a named constraint</b> (course book):<pre>ALTER TABLE COMPANY.EMPLOYEE\nDROP CONSTRAINT EMPSUPERFK CASCADE;</pre>To be dropped, a constraint must have been given a name. After that a replacement can be added with ADD.",
      "<b>The same constraints inside CREATE TABLE</b> (Lab 2), the code above: PRIMARY KEY, CHECK and DEFAULT follow the column directly. The lab writes the foreign key as <code>PersonID int FOREIGN KEY REFERENCES Persons(PersonID)</code>: this one-line form is SQL Server only. The form on its own line works everywhere ‡.",
      "<b>Test the rules</b> on Persons: Age 18 is accepted, Age 17 is rejected by CHECK, a row without LastName is rejected by NOT NULL, a row without City gets 'giza'."
     ],
     "code": "CREATE TABLE Persons (\n  PersonID  int NOT NULL PRIMARY KEY,\n  LastName  varchar(255) NOT NULL,\n  FirstName varchar(255),\n  Age       int CHECK (Age >= 18),\n  City      varchar(255) DEFAULT 'giza'\n);\nCREATE TABLE Orders (\n  OrderID     int NOT NULL PRIMARY KEY,\n  OrderNumber int NOT NULL,\n  PersonID    int,\n  FOREIGN KEY (PersonID)\n    REFERENCES Persons(PersonID)\n);",
     "fig": [
      "db-row-tester"
     ],
     "figAt": {
      "db-row-tester": 7
     },
     "figH": {
      "db-row-tester": "Will this row get into Persons?"
     }
    },
    {
     "h": "SQL Server Management Studio, and where SQL Server differs",
     "pts": [
      "<b>Server types in the connection window:</b> Database Engine, Analysis Services, Reporting Services, Integration Services.",
      "<b>Database Engine:</b> the core service for <b>storing, processing, and securing data</b>. It provides controlled access and rapid transaction processing. It is used to create relational databases, tables, and objects such as indexes, views and stored procedures. It is the component that a DBMS uses to create, read, update and delete (CRUD) data.",
      "<b>Analysis Services:</b> an analytical data engine used in <b>decision support and business analytics</b>; it feeds business reports and tools such as Power BI and Excel.",
      "<b>Reporting Services:</b> produces <b>formatted reports</b> with tables, graphs, images and charts, hosted on a server.",
      "<b>Integration Services (SSIS):</b> makes <b>data migration</b> easier; for extract, transform and load (ETL) operations used in data warehousing.",
      "<b>Create a database with the mouse:</b> right-click Databases, then New Database. <b>Write SQL:</b> right-click your database, then New Query. <b>Draw the schema:</b> open the database, right-click Database Diagrams, then New Database Diagram.",
      "<b>The lab diagram</b> shows the tables Doctor, course, student_course and student. A key icon marks the primary key of Doctor, course and student (student_course is drawn without one; its key should be the two columns course_id and student_id together ‡), and a line joins each foreign key to its table; student_course joins student and course (many to many).",
      "<b>The table above</b> lists where SQL Server differs from the standard SQL of the slides and the book ‡. On paper both forms are readable; in the lab only the SQL Server form runs."
     ],
     "table": [
      [
       "Topic",
       "Slides and book (standard SQL)",
       "SQL Server ‡"
      ],
      [
       "Add a column",
       "ADD COLUMN Job VARCHAR(12)",
       "ADD Job VARCHAR(12)"
      ],
      [
       "Boolean",
       "BOOLEAN",
       "BIT with the values 0 and 1"
      ],
      [
       "Date with time",
       "TIMESTAMP",
       "DATETIME2"
      ],
      [
       "Interval",
       "INTERVAL",
       "not available; use the function DATEADD"
      ],
      [
       "Domain",
       "CREATE DOMAIN",
       "not available; CREATE TYPE is the nearest"
      ],
      [
       "Set a default later",
       "ALTER COLUMN City SET DEFAULT 'giza'",
       "ADD DEFAULT 'giza' FOR City"
      ],
      [
       "Refuse a delete",
       "RESTRICT",
       "NO ACTION"
      ],
      [
       "Drop a table that others refer to",
       "DROP TABLE T CASCADE",
       "drop the foreign keys first, then DROP TABLE T"
      ],
      [
       "Foreign key next to its column",
       "PersonID INT REFERENCES Persons(PersonID)",
       "the words FOREIGN KEY are also allowed before REFERENCES"
      ]
     ]
    }
   ],
   "cards": [
    [
     "SQL",
     "Structured Query Language. It has statements for data definitions, queries and updates, so it is both a DDL and a DML."
    ],
    [
     "SQL words for relation, tuple, attribute",
     "Table, row, column."
    ],
    [
     "SQL schema",
     "Identified by a schema name; includes an authorization identifier (its owner) and descriptors for each element: tables, constraints, views, domains and others."
    ],
    [
     "Catalog and SQL environment",
     "Catalog: a named collection of schemas in an SQL environment. SQL environment: an installation of an SQL-compliant RDBMS on a computer system."
    ],
    [
     "CREATE TABLE: the form",
     "CREATE TABLE T (\n  col1 type NOT NULL,\n  col2 type,\n  PRIMARY KEY (col1),\n  FOREIGN KEY (col2)\n    REFERENCES T2(key2)\n);"
    ],
    [
     "Base table and virtual relation",
     "Base table: the relation and its tuples are actually created and stored as a file by the DBMS (CREATE TABLE). Virtual relation: created through CREATE VIEW."
    ],
    [
     "Why may a foreign key cause an error in CREATE TABLE?",
     "Because of a circular reference, or because it refers to a table that has not yet been created. Solution: add it later with ALTER TABLE."
    ],
    [
     "CHAR(n) and VARCHAR(n)",
     "CHAR(n): fixed length n, shorter strings are padded with blanks. VARCHAR(n): varying length, at most n characters."
    ],
    [
     "DECIMAL(10,2)",
     "10 digits in total, 2 of them after the decimal point."
    ],
    [
     "DATE data type",
     "Ten positions: YEAR, MONTH and DAY in the form YYYY-MM-DD."
    ],
    [
     "TIMESTAMP and INTERVAL",
     "TIMESTAMP: DATE and TIME fields plus at least six positions for fractions of seconds. INTERVAL: a relative value used to increment or decrement a date, time or timestamp."
    ],
    [
     "CREATE DOMAIN: example and benefits",
     "CREATE DOMAIN SSN_TYPE AS CHAR(9);\nIt makes it easier to change the data type used by numerous attributes, and it improves schema readability."
    ],
    [
     "NOT NULL, DEFAULT, CHECK",
     "NOT NULL: NULL is not permitted. DEFAULT value: used when no value is given. CHECK (condition): restricts the values, e.g. CHECK (Dnumber > 0 AND Dnumber < 21)."
    ],
    [
     "PRIMARY KEY and UNIQUE",
     "PRIMARY KEY: the attribute or attributes that make up the primary key (one per table, never NULL). UNIQUE: alternate (secondary) keys."
    ],
    [
     "Referential triggered actions",
     "Default: reject. Options: SET NULL, CASCADE, SET DEFAULT, each with ON DELETE or ON UPDATE."
    ],
    [
     "ON DELETE CASCADE and ON UPDATE CASCADE",
     "ON DELETE CASCADE: the referencing rows are deleted. ON UPDATE CASCADE: their foreign key changes to the new primary key value."
    ],
    [
     "DDL commands and DML commands",
     "DDL: CREATE, ALTER, DROP, RENAME (also TRUNCATE, COMMENT). DML: SELECT, INSERT, UPDATE, DELETE (also MERGE, CALL)."
    ],
    [
     "Add a column",
     "ALTER TABLE table_name\nADD column_name datatype;"
    ],
    [
     "Drop a column",
     "ALTER TABLE table_name\nDROP COLUMN column_name;"
    ],
    [
     "Add a foreign key or a check to an existing table",
     "ALTER TABLE Orders\nADD FOREIGN KEY (PersonID)\n  REFERENCES Persons(PersonID);\n\nALTER TABLE Persons\nADD CHECK (Age >= 18);"
    ],
    [
     "DROP TABLE and DELETE",
     "DROP TABLE removes the records and the table definition. DELETE removes records only; the table stays."
    ],
    [
     "Four SQL Server server types",
     "Database Engine, Analysis Services, Reporting Services, Integration Services."
    ]
   ],
   "qa": [
    [
     "Consider the database STUDENT(Name, Student_number, Class, Major), COURSE(Course_name, Course_number, Credit_hours, Department), PREREQUISITE(Course_number, Prerequisite_number), SECTION(Section_identifier, Course_number, Semester, Year, Instructor), GRADE_REPORT(Student_number, Section_identifier, Grade). What are the referential integrity constraints that should hold on the schema?",
     "Five foreign keys:\n1) PREREQUISITE.Course_number refers to COURSE.Course_number.\n2) PREREQUISITE.Prerequisite_number refers to COURSE.Course_number.\n3) SECTION.Course_number refers to COURSE.Course_number.\n4) GRADE_REPORT.Student_number refers to STUDENT.Student_number.\n5) GRADE_REPORT.Section_identifier refers to SECTION.Section_identifier.\nThe primary keys are Student_number, Course_number, {Course_number, Prerequisite_number}, Section_identifier and {Student_number, Section_identifier}.",
     "Book exercise 4.6.1"
    ],
    [
     "Write appropriate SQL DDL statements to define the database of the previous exercise (STUDENT, COURSE, PREREQUISITE, SECTION, GRADE_REPORT).",
     "CREATE TABLE STUDENT (\n  Name           VARCHAR(30) NOT NULL,\n  Student_number INT NOT NULL,\n  Class          INT,\n  Major          CHAR(4),\n  PRIMARY KEY (Student_number)\n);\nCREATE TABLE COURSE (\n  Course_name   VARCHAR(30) NOT NULL,\n  Course_number CHAR(8) NOT NULL,\n  Credit_hours  INT,\n  Department    CHAR(4),\n  PRIMARY KEY (Course_number)\n);\nCREATE TABLE PREREQUISITE (\n  Course_number       CHAR(8) NOT NULL,\n  Prerequisite_number CHAR(8) NOT NULL,\n  PRIMARY KEY (Course_number,\n               Prerequisite_number),\n  FOREIGN KEY (Course_number)\n    REFERENCES COURSE(Course_number),\n  FOREIGN KEY (Prerequisite_number)\n    REFERENCES COURSE(Course_number)\n);\nCREATE TABLE SECTION (\n  Section_identifier INT NOT NULL,\n  Course_number      CHAR(8) NOT NULL,\n  Semester           VARCHAR(6),\n  Year               INT,\n  Instructor         VARCHAR(15),\n  PRIMARY KEY (Section_identifier),\n  FOREIGN KEY (Course_number)\n    REFERENCES COURSE(Course_number)\n);\nCREATE TABLE GRADE_REPORT (\n  Student_number     INT NOT NULL,\n  Section_identifier INT NOT NULL,\n  Grade              CHAR(1),\n  PRIMARY KEY (Student_number,\n               Section_identifier),\n  FOREIGN KEY (Student_number)\n    REFERENCES STUDENT(Student_number),\n  FOREIGN KEY (Section_identifier)\n    REFERENCES\n      SECTION(Section_identifier)\n);\n\nThe tables that are referred to are created first, so no foreign key refers to a missing table. The types are our choice; the figure gives only the names.",
     "Book exercise 4.6.1"
    ],
    [
     "Create the table Publisher, then add the values (305, Pub-Company, Cairo, 01033344455) to it.",
     "CREATE TABLE PUBLISHER (\n  Publisher_ID INT NOT NULL,\n  Name    VARCHAR(30) NOT NULL,\n  Address VARCHAR(50),\n  Phone   VARCHAR(15),\n  PRIMARY KEY (Publisher_ID)\n);\n\nINSERT INTO PUBLISHER\nVALUES (305, 'Pub-Company',\n        'Cairo', '01033344455');\n\nPhone is text, because a number would lose the zero at the beginning. INSERT is explained in Lecture 6.",
     "Sheet (SQL hints)"
    ],
    [
     "Add a new attribute Job, a text of up to 12 characters, to the EMPLOYEE table. What value do the existing employees have for it? How do you remove it again?",
     "ALTER TABLE EMPLOYEE\nADD Job VARCHAR(12);\n\nThe existing employees have NULL in Job, because no DEFAULT was specified. The values are entered later with UPDATE. NOT NULL is not allowed here without a DEFAULT, because the old rows would break it.\n\nALTER TABLE EMPLOYEE\nDROP COLUMN Job;\n\nThe course book writes ADD COLUMN, which is standard SQL; SQL Server accepts only ADD."
    ],
    [
     "Some foreign keys may cause errors when a table is created. Why, and how is the problem solved?",
     "They are specified either via circular references (EMPLOYEE.Super_ssn refers to EMPLOYEE itself; EMPLOYEE and DEPARTMENT refer to each other), or because they refer to a table that has not yet been created (EMPLOYEE.Dno refers to DEPARTMENT).\nSolution: leave the foreign key out of the CREATE TABLE statement and add it later:\nALTER TABLE EMPLOYEE\nADD FOREIGN KEY (Dno)\n  REFERENCES DEPARTMENT(Dnumber);"
    ],
    [
     "What are the options of the referential triggered action clause? Explain each for ON DELETE and ON UPDATE.",
     "The default operation is to reject the change (RESTRICT). The options are:\nSET NULL: the foreign key of the referencing rows becomes NULL, for both ON DELETE and ON UPDATE.\nSET DEFAULT: the foreign key takes its default value, for both ON DELETE and ON UPDATE.\nCASCADE: ON DELETE deletes the referencing rows; ON UPDATE changes their foreign key to the new primary key value. It is suitable for relationship relations such as WORKS_ON.\nExample:\nFOREIGN KEY (Super_ssn)\n  REFERENCES EMPLOYEE(Ssn)\n  ON DELETE SET NULL\n  ON UPDATE CASCADE"
    ],
    [
     "Compare DDL and DML.",
     "DDL (Data Definition Language) is used to create the database schema, the structure. It is not classified further. Commands: CREATE, ALTER, DROP, TRUNCATE, COMMENT, RENAME.\nDML (Data Manipulation Language) is used to populate and manipulate the database, the data itself. It is further classified as procedural and non-procedural. Commands: SELECT, INSERT, UPDATE, DELETE, MERGE, CALL."
    ],
    [
     "List the data types available for attributes in SQL.",
     "Numeric: INTEGER or INT, SMALLINT; FLOAT or REAL, DOUBLE PRECISION; DECIMAL(i,j).\nCharacter string: fixed length CHAR(n) or CHARACTER(n); varying length VARCHAR(n), CHAR VARYING(n) or CHARACTER VARYING(n).\nBit string: fixed length BIT(n); varying length BIT VARYING(n).\nBoolean: TRUE, FALSE or NULL.\nDATE: ten positions, YYYY-MM-DD.\nAdditional: TIMESTAMP (date and time with at least six positions for fractions of seconds) and INTERVAL (a relative value to increment or decrement a date, time or timestamp)."
    ],
    [
     "Create a table COURSE(Code, Title, Hours, Dept_no): the code is 6 characters; the title is required and never repeated; the hours are from 1 to 4 and 3 if not given; Dept_no refers to DEPARTMENT(Dnumber).",
     "CREATE TABLE COURSE (\n  Code    CHAR(6) NOT NULL,\n  Title   VARCHAR(40) NOT NULL,\n  Hours   INT DEFAULT 3\n    CHECK (Hours >= 1\n           AND Hours <= 4),\n  Dept_no INT,\n  PRIMARY KEY (Code),\n  UNIQUE (Title),\n  FOREIGN KEY (Dept_no)\n    REFERENCES DEPARTMENT(Dnumber)\n);"
    ]
   ],
   "quiz": [
    {
     "q": "Which statement adds the column email to the table students?",
     "o": [
      [
       "<code>ALTER TABLE students ADD email nvarchar(20);</code>",
       "Correct. ALTER TABLE changes the structure; ADD is followed by the column name and its data type."
      ],
      [
       "<code>INSERT INTO students (email) VALUES ('nvarchar(20)');</code>",
       "INSERT adds a row of values to columns that already exist; it cannot create a column."
      ],
      [
       "<code>UPDATE students SET email = nvarchar(20);</code>",
       "UPDATE changes the values of an existing column; here email does not exist yet."
      ],
      [
       "<code>ALTER TABLE students ADD email;</code>",
       "The data type is missing; every new column needs one."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement is used to create a new relation in SQL?",
     "o": [
      [
       "<code>INSERT INTO</code>",
       "This is a DML command that adds rows to a table that already exists."
      ],
      [
       "<code>ALTER TABLE</code>",
       "This changes the definition of an existing table; it does not create one."
      ],
      [
       "<code>CREATE TABLE</code>",
       "Correct. It specifies a new relation: its name, its attributes and the initial constraints."
      ],
      [
       "<code>CREATE SCHEMA</code>",
       "This creates a schema, the container of tables, not the table itself."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of these groups contains only DDL commands?",
     "o": [
      [
       "SELECT, INSERT, UPDATE",
       "All three work on the data, so they are DML commands."
      ],
      [
       "CREATE, ALTER, DROP",
       "Correct. They define or change the structure of the database."
      ],
      [
       "CREATE, INSERT, DROP",
       "INSERT adds rows, so it is DML and spoils the group."
      ],
      [
       "ALTER, DELETE, RENAME",
       "DELETE removes rows, so it is DML; DROP is the DDL command that removes a table."
      ]
     ],
     "a": 1
    },
    {
     "q": "After <code>Dnumber INT NOT NULL CHECK (Dnumber &gt; 0 AND Dnumber &lt; 21)</code>, which value is accepted?",
     "o": [
      [
       "0",
       "0 is not greater than 0, so the first part of the condition is false."
      ],
      [
       "21",
       "21 is not less than 21, so the second part of the condition is false."
      ],
      [
       "NULL",
       "The CHECK alone would let NULL pass, but NOT NULL forbids it here."
      ],
      [
       "20",
       "Correct. 20 is greater than 0 and less than 21, so both parts are true."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the COMPANY schema, what does <code>UNIQUE (Dname)</code> specify?",
     "o": [
      [
       "An alternate (secondary) key of DEPARTMENT",
       "Correct. The primary key is Dnumber; UNIQUE states that Dname cannot repeat either."
      ],
      [
       "The primary key of DEPARTMENT",
       "The primary key is given by its own clause: PRIMARY KEY (Dnumber)."
      ],
      [
       "A foreign key that refers to another table",
       "A foreign key needs the words FOREIGN KEY and REFERENCES; Dname refers to nothing."
      ],
      [
       "That Dname must have a value",
       "That is the job of NOT NULL, which is written next to Dname separately."
      ]
     ],
     "a": 0
    },
    {
     "q": "A DATE value for 4 December 1980 is written as:",
     "o": [
      [
       "'4-12-1980'",
       "The day comes first here; the SQL form starts with the four digits of the year."
      ],
      [
       "'1980-12-04'",
       "Correct. The form is YYYY-MM-DD with ten positions, so the day is written 04."
      ],
      [
       "'1980-04-12'",
       "The month and the day are swapped: this is 12 April 1980."
      ],
      [
       "'1980-12-4'",
       "This has only nine positions; the day needs two digits."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which type is best for Ssn, which always has exactly 9 digits and is never used in calculations?",
     "o": [
      [
       "DECIMAL(9,2)",
       "This has only 7 digits before the point, and Ssn is not a quantity with decimals."
      ],
      [
       "DATE",
       "DATE holds a year, a month and a day; an Ssn is not a date."
      ],
      [
       "CHAR(9)",
       "Correct. It is a string of fixed length 9, and this is the type in the slides."
      ],
      [
       "BOOLEAN",
       "A Boolean has only the values TRUE, FALSE or NULL."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the default operation of the DBMS when a change violates a foreign key?",
     "o": [
      [
       "Set the foreign key to NULL",
       "SET NULL happens only if it is written in the foreign key clause."
      ],
      [
       "Delete the referencing rows",
       "This is ON DELETE CASCADE, which must also be written explicitly."
      ],
      [
       "Accept it and give a warning",
       "The DBMS never stores a state that breaks the constraint."
      ],
      [
       "Reject the change",
       "Correct. The slide says: default operation, reject update on violation."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: the action taken for SET NULL is the same for both ON DELETE and ON UPDATE.",
     "o": [
      [
       "True",
       "Correct. In both cases the referencing foreign key becomes NULL; the slide says the same about SET DEFAULT."
      ],
      [
       "False",
       "It is CASCADE that differs: it deletes rows on delete and changes values on update."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement creates a virtual relation?",
     "o": [
      [
       "<code>CREATE TABLE</code>",
       "It creates a base table, which is actually stored as a file by the DBMS."
      ],
      [
       "<code>CREATE DOMAIN</code>",
       "It gives a name to a data type; it creates no relation."
      ],
      [
       "<code>CREATE VIEW</code>",
       "Correct. Virtual relations are created through the CREATE VIEW statement."
      ],
      [
       "<code>CREATE DATABASE</code>",
       "It creates an empty database in which tables will be created."
      ]
     ],
     "a": 2
    },
    {
     "q": "A catalog in SQL is:",
     "o": [
      [
       "The owner of a schema",
       "The owner is given by the authorization identifier of the schema."
      ],
      [
       "A named collection of schemas in an SQL environment",
       "Correct. This is the definition on the slide."
      ],
      [
       "An installation of an SQL-compliant RDBMS",
       "This is the definition of the SQL environment, one level above the catalog."
      ],
      [
       "A named data type for many attributes",
       "This describes a domain, such as SSN_TYPE."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is wrong in this statement?<pre>CREATE TABLE BRANCH (\n  Bno   INT NOT NULL,\n  City  VARCHAR(20),\n  PRIMARY KEY (Bno),\n);</pre>",
     "o": [
      [
       "There is a comma after the last line",
       "Correct. Commas separate the lines; after the last one, only the closing bracket comes."
      ],
      [
       "City must be NOT NULL",
       "NOT NULL is needed only when a value is required; City may be left without it."
      ],
      [
       "The primary key must be written next to Bno",
       "Both places are allowed for a key of one attribute."
      ],
      [
       "INT needs a length",
       "INT is written without a length; CHAR and VARCHAR are the types with a length."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement adds a foreign key to the table Orders after it was created?",
     "o": [
      [
       "<pre>INSERT INTO Orders\nFOREIGN KEY (PersonID);</pre>",
       "INSERT is for rows; a constraint is part of the structure, so ALTER TABLE is needed."
      ],
      [
       "<pre>ALTER TABLE Persons\nADD FOREIGN KEY (PersonID)\n  REFERENCES Orders(OrderID);</pre>",
       "This changes Persons, and the reference goes in the wrong direction."
      ],
      [
       "<pre>ALTER TABLE Orders\nDROP FOREIGN KEY (PersonID);</pre>",
       "DROP removes; the question asks to add a constraint."
      ],
      [
       "<pre>ALTER TABLE Orders\nADD FOREIGN KEY (PersonID)\n  REFERENCES Persons(PersonID);</pre>",
       "Correct. The table that holds the foreign key is altered, and REFERENCES names the other table and its key."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which SQL Server server type is the core service for storing, processing and securing data?",
     "o": [
      [
       "Reporting Services",
       "It produces formatted reports with tables, graphs and charts."
      ],
      [
       "Database Engine",
       "Correct. It is the core service, and it is the one used to create tables."
      ],
      [
       "Integration Services",
       "It moves and transforms data (ETL), for example into a data warehouse."
      ],
      [
       "Analysis Services",
       "It is an analytical engine for decision support and business analytics."
      ]
     ],
     "a": 1
    },
    {
     "q": "What remains after <code>DROP TABLE students;</code>?",
     "o": [
      [
       "The table with no rows",
       "This would be the result of DELETE FROM students without a condition."
      ],
      [
       "The rows without column names",
       "Rows cannot exist outside a table; they are removed with it."
      ],
      [
       "Nothing: the rows and the table definition are both removed",
       "Correct. DROP TABLE also removes the definition from the catalog."
      ],
      [
       "Only the primary key column",
       "DROP TABLE does not keep any column; ALTER TABLE is the command for single columns."
      ]
     ],
     "a": 2
    }
   ]
  },
  {
   "n": 6,
   "title": "Chapter 4 (part 2): SQL Queries, INSERT, DELETE and UPDATE",
   "notes": [
    {
     "h": "The sample database: COMPANY",
     "table": [
      [
       "Fname",
       "Minit",
       "Lname",
       "Ssn",
       "Bdate",
       "Address",
       "Sex",
       "Salary",
       "Super_ssn",
       "Dno"
      ],
      [
       "John",
       "B",
       "Smith",
       "123456789",
       "1965-01-09",
       "731 Fondren, Houston, TX",
       "M",
       "30000",
       "333445555",
       "5"
      ],
      [
       "Franklin",
       "T",
       "Wong",
       "333445555",
       "1955-12-08",
       "638 Voss, Houston, TX",
       "M",
       "40000",
       "888665555",
       "5"
      ],
      [
       "Alicia",
       "J",
       "Zelaya",
       "999887777",
       "1968-01-19",
       "3321 Castle, Spring, TX",
       "F",
       "25000",
       "987654321",
       "4"
      ],
      [
       "Jennifer",
       "S",
       "Wallace",
       "987654321",
       "1941-06-20",
       "291 Berry, Bellaire, TX",
       "F",
       "43000",
       "888665555",
       "4"
      ],
      [
       "Ramesh",
       "K",
       "Narayan",
       "666884444",
       "1962-09-15",
       "975 Fire Oak, Humble, TX",
       "M",
       "38000",
       "333445555",
       "5"
      ],
      [
       "Joyce",
       "A",
       "English",
       "453453453",
       "1972-07-31",
       "5631 Rice, Houston, TX",
       "F",
       "25000",
       "333445555",
       "5"
      ],
      [
       "Ahmad",
       "V",
       "Jabbar",
       "987987987",
       "1969-03-29",
       "980 Dallas, Houston, TX",
       "M",
       "25000",
       "987654321",
       "4"
      ],
      [
       "James",
       "E",
       "Borg",
       "888665555",
       "1937-11-10",
       "450 Stone, Houston, TX",
       "M",
       "55000",
       "NULL",
       "1"
      ]
     ],
     "pts": [
      "The table above is <b>EMPLOYEE</b> in the COMPANY database state of the slides (Figure 3.6, book Figure 3.16). Every query of this lecture runs on this state, and every result shown here was produced by really running the statement.",
      "<b>DEPARTMENT</b> (Mgr_ssn is the Ssn of the manager):<pre>Dname           Dnumber  Mgr_ssn\nResearch        5        333445555\nAdministration  4        987654321\nHeadquarters    1        888665555</pre>It also has Mgr_start_date: 1988-05-22, 1995-01-01 and 1981-06-19.",
      "<b>PROJECT</b> (Dnum is the controlling department):<pre>Pname            Pnumber  Plocation  Dnum\nProductX         1        Bellaire   5\nProductY         2        Sugarland  5\nProductZ         3        Houston    5\nComputerization  10       Stafford   4\nReorganization   20       Houston    1\nNewbenefits      30       Stafford   4</pre>",
      "<b>WORKS_ON</b> (which employee works on which project, and how many hours): 16 rows.<pre>Essn       Pno  Hours\n123456789  1    32.5\n123456789  2    7.5\n666884444  3    40\n453453453  1    20\n453453453  2    20\n333445555  2    10\n333445555  3    10\n333445555  10   10\n333445555  20   10\n999887777  30   30\n999887777  10   10\n987987987  10   35\n987987987  30   5\n987654321  30   20\n987654321  20   15\n888665555  20   NULL</pre>",
      "The links you will join on: <code>EMPLOYEE.Dno = DEPARTMENT.Dnumber</code>, <code>DEPARTMENT.Mgr_ssn = EMPLOYEE.Ssn</code>, <code>PROJECT.Dnum = DEPARTMENT.Dnumber</code>, <code>WORKS_ON.Essn = EMPLOYEE.Ssn</code>, <code>WORKS_ON.Pno = PROJECT.Pnumber</code>, <code>EMPLOYEE.Super_ssn = EMPLOYEE.Ssn</code>. Each one is a foreign key and the key it refers to."
     ]
    },
    {
     "h": "The SELECT statement: SELECT, FROM, WHERE",
     "pts": [
      "<b>SELECT</b> is the one basic statement for <b>retrieving information from a database</b>. (It is not the same as the SELECT operation of relational algebra.) The lab adds: the data returned is stored in a result table, called the <b>result-set</b>.",
      "<b>Basic form</b> (also called a mapping, or a select-from-where block):<pre>SELECT &lt;attribute list&gt;\nFROM   &lt;table list&gt;\nWHERE  &lt;condition&gt;;</pre>",
      "<b>&lt;attribute list&gt;</b> is a list of attribute names whose values are to be retrieved by the query.",
      "<b>&lt;table list&gt;</b> is a list of the relation names required to process the query.",
      "<b>&lt;condition&gt;</b> is a conditional (Boolean) expression that identifies the tuples to be retrieved by the query.",
      "<b>Logical comparison operators:</b> <code>=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code> and <code>&lt;&gt;</code>. They are like the C++ ones, but equality is a single <code>=</code> and \"not equal\" is <code>&lt;&gt;</code> where C++ writes <code>!=</code>.",
      "<b>Projection attributes</b>: the attributes whose values are to be retrieved (the SELECT clause). <b>Selection condition</b>: the Boolean condition that must be true for any retrieved tuple (the WHERE clause).",
      "<b>SQL allows a table to have two or more tuples that are identical in all their attribute values, unlike the relational model.</b> So an SQL table is not a set of tuples but a <b>multiset or bag</b>. It is forced to be a set when it has a key, or in a result when DISTINCT is used.",
      "Text and date values go between <b>single quotes</b>: <code>'Research'</code>, <code>'1965-01-09'</code>. Numbers are written without quotes: <code>Dno = 5</code>. Every statement ends with a semicolon."
     ]
    },
    {
     "h": "Queries on one table: Query 0",
     "pts": [
      "<b>Query 0.</b> Retrieve the birth date and address of the employee(s) whose name is 'John B. Smith'.<pre>SELECT Bdate, Address\nFROM EMPLOYEE\nWHERE Fname = 'John' AND Minit = 'B'\n  AND Lname = 'Smith';</pre>Result:<pre>Bdate       Address\n1965-01-09  731 Fondren, Houston, TX</pre>",
      "<b>How it is executed:</b> think of an implicit <b>tuple variable</b> (iterator) that loops over each EMPLOYEE tuple and evaluates the WHERE condition. Only tuples whose condition evaluates to TRUE are selected, then the result is projected on Bdate and Address.",
      "<b>How to build the answer in the exam:</b> (1) underline what is asked (birth date, address): it goes after SELECT; (2) find the table that holds these columns: FROM; (3) underline the restriction (whose name is ...): WHERE. If the question says \"all\" with no restriction, there is no WHERE.",
      "<b>The usual exam retrievals</b> are this easy. \"Retrieve the title and price of all books\":<pre>SELECT Title, Price\nFROM BOOK;</pre>\"List all the names and codes of the projects at location cairo\":<pre>SELECT Name, Code\nFROM PROJECTS\nWHERE Location = 'cairo';</pre>",
      "When the story stores the name in two columns, \"the name\" means both: <code>SELECT Fname, Lname, Address FROM EMPLOYEE;</code>"
     ],
     "fig": [
      "db-select-run"
     ],
     "figAt": {
      "db-select-run": 1
     },
     "figH": {
      "db-select-run": "Run a query: FROM, then WHERE, then SELECT"
     }
    },
    {
     "h": "Queries on several tables: the join condition (Q1, Q2)",
     "pts": [
      "<b>Query 1.</b> Retrieve the name and address of all employees who work for the 'Research' department.<pre>SELECT Fname, Lname, Address\nFROM EMPLOYEE, DEPARTMENT\nWHERE Dname = 'Research'\n  AND Dnumber = Dno;</pre>Result:<pre>Fname     Lname    Address\nJohn      Smith    731 Fondren, Houston, TX\nFranklin  Wong     638 Voss, Houston, TX\nRamesh    Narayan  975 Fire Oak, Humble, TX\nJoyce     English  5631 Rice, Houston, TX</pre>",
      "<code>Dname = 'Research'</code> is a <b>selection condition</b>: it chooses the wanted tuple of DEPARTMENT. <code>Dnumber = Dno</code> is a <b>join condition</b>: it combines a DEPARTMENT tuple with an EMPLOYEE tuple whenever the two values are equal.",
      "Any number of selection and join conditions may appear in one query. A query with only selection conditions, join conditions and projection attributes is called a <b>select-project-join query</b>.",
      "<b>Query 2.</b> For every project located in 'Stafford', list the project number, the controlling department number, and the department manager's last name, address, and birth date.<pre>SELECT Pnumber, Dnum, Lname,\n       Address, Bdate\nFROM PROJECT, DEPARTMENT, EMPLOYEE\nWHERE Dnum = Dnumber\n  AND Mgr_ssn = Ssn\n  AND Plocation = 'Stafford';</pre>Result:<pre>Pnumber  Dnum  Lname    Address                  Bdate\n10       4     Wallace  291 Berry, Bellaire, TX  1941-06-20\n30       4     Wallace  291 Berry, Bellaire, TX  1941-06-20</pre>",
      "Q2 has <b>two join conditions</b>: <code>Dnum = Dnumber</code> relates a project to its controlling department, and <code>Mgr_ssn = Ssn</code> relates that department to the employee who manages it. Rule: <b>n tables need at least n - 1 join conditions</b>. ‡",
      "<b>The same pattern in a final</b> (college database): name and phone of all instructors who taught the \"database\" course. The relationship is M:N, so the table TEACHES stands between the other two:<pre>SELECT Fname, Lname, Phone\nFROM INSTRUCTOR, TEACHES, COURSE\nWHERE INSTRUCTOR.ID = TEACHES.Inst_ID\n  AND TEACHES.Course_ID = COURSE.ID\n  AND COURSE.Name = 'database';</pre>",
      "<b>A multivalued attribute has its own table</b>, so asking for it also needs a join. \"Retrieve the students' names and phones\" when phones are in STUDENT_PHONE:<pre>SELECT Fname, Lname, Phone\nFROM STUDENTS, STUDENT_PHONE\nWHERE Code = Student_code;</pre>A student with two phones appears in two rows."
     ],
     "fig": [
      "db-join-pairs"
     ],
     "figAt": {
      "db-join-pairs": 2
     },
     "figH": {
      "db-join-pairs": "A join is made of pairs of rows"
     }
    },
    {
     "h": "Ambiguous attribute names, aliases, renaming (Q1A, Q8)",
     "pts": [
      "The <b>same name can be used for two (or more) attributes, as long as the attributes are in different relations</b>. A query that uses both must <b>qualify the attribute name with the relation name</b> to prevent ambiguity: <code>relation.attribute</code>.",
      "<b>Q1A.</b> Suppose Lname and Dno of EMPLOYEE were called Name and Dnumber, and Dname of DEPARTMENT was also called Name. Then Q1 becomes:<pre>SELECT Fname, EMPLOYEE.Name, Address\nFROM EMPLOYEE, DEPARTMENT\nWHERE DEPARTMENT.Name = 'Research'\n  AND DEPARTMENT.Dnumber =\n      EMPLOYEE.Dnumber;</pre>It returns the same four employees as Q1. Writing just <code>Name</code> here is an error: the name is ambiguous.",
      "Qualified names may be used for clarity even when there is no ambiguity, for example <code>EMPLOYEE.Fname</code>.",
      "<b>Aliases (tuple variables)</b> are alternative names for a relation inside a query. Write them after <code>AS</code> or directly after the relation name: <code>EMPLOYEE AS E</code> or <code>EMPLOYEE E</code>.",
      "<b>Query 8.</b> For each employee, retrieve the employee's first and last name and the first and last name of his or her immediate supervisor. The query refers to EMPLOYEE <b>twice</b>, so the aliases are required:<pre>SELECT E.Fname, E.Lname,\n       S.Fname, S.Lname\nFROM EMPLOYEE AS E, EMPLOYEE AS S\nWHERE E.Super_ssn = S.Ssn;</pre>Result:<pre>Fname     Lname    Fname     Lname\nJohn      Smith    Franklin  Wong\nFranklin  Wong     James     Borg\nAlicia    Zelaya   Jennifer  Wallace\nJennifer  Wallace  James     Borg\nRamesh    Narayan  Franklin  Wong\nJoyce     English  Franklin  Wong\nAhmad     Jabbar   Jennifer  Wallace</pre>",
      "Think of E and S as two copies of EMPLOYEE: E in the role of supervisees (subordinates), S in the role of supervisors. The result has 7 rows, not 8: James Borg has NULL in Super_ssn, so no tuple S matches him.",
      "<b>Q1B</b>, Q1 with aliases (recommended because it is easier to read):<pre>SELECT E.Fname, E.Lname, E.Address\nFROM EMPLOYEE E, DEPARTMENT D\nWHERE D.Dname = 'Research'\n  AND D.Dnumber = E.Dno;</pre>",
      "<b>Attributes can be renamed too.</b> For the relation, all at once: <code>EMPLOYEE AS E(Fn, Mi, Ln, Ssn, Bd, Addr, Sex, Sal, Sssn, Dno)</code>, so Fn is an alias for Fname, and so on. For one column of the result: <code>SELECT Lname AS Family_name</code>."
     ]
    },
    {
     "h": "No WHERE clause, cross product, and the asterisk",
     "pts": [
      "<b>A missing WHERE clause indicates no condition on tuple selection</b>: all tuples of the relation in FROM are selected.",
      "<b>Q9.</b> Select all EMPLOYEE Ssns: <pre>SELECT Ssn\nFROM EMPLOYEE;</pre>8 rows, one for each employee.",
      "<b>Q10.</b> Two tables and no WHERE gives the <b>CROSS PRODUCT: all possible tuple combinations</b>. All combinations of EMPLOYEE Ssn and DEPARTMENT Dname:<pre>SELECT Ssn, Dname\nFROM EMPLOYEE, DEPARTMENT;</pre>8 employees × 3 departments = 24 rows, whether the employee works for the department or not.",
      "<b>It is extremely important to specify every selection and join condition.</b> If one is overlooked, incorrect and very large relations may result.",
      "<b>The asterisk (*)</b> retrieves <b>all the attribute values</b> of the selected tuples, without listing the names. <b>Q1C:</b><pre>SELECT *\nFROM EMPLOYEE\nWHERE Dno = 5;</pre>It returns all 10 columns of the 4 employees of department 5: Smith, Wong, Narayan and English.",
      "<b>Q1D:</b> all attributes of each employee of Research together with the attributes of the department:<pre>SELECT *\nFROM EMPLOYEE, DEPARTMENT\nWHERE Dname = 'Research'\n  AND Dno = Dnumber;</pre>4 rows of 10 + 4 = 14 columns.",
      "<b>Q10A:</b> <code>SELECT * FROM EMPLOYEE, DEPARTMENT;</code> specifies the whole cross product: 24 rows of 14 columns.",
      "Remember: the <b>column list</b> after SELECT cuts columns, <b>WHERE</b> cuts rows. The asterisk does not remove any condition."
     ]
    },
    {
     "h": "Tables as sets: DISTINCT, ALL, UNION, EXCEPT, INTERSECT",
     "pts": [
      "<b>SQL does not automatically eliminate duplicate tuples in query results.</b> The book gives three reasons: duplicate elimination is an expensive operation (sort, then remove); the user may want to see the duplicates; and when an aggregate function is applied we usually do not want to eliminate them.",
      "Use the keyword <b>DISTINCT</b> in the SELECT clause: <b>only distinct tuples remain in the result</b>.",
      "<b>Query 11.</b> Retrieve the salary of every employee (Q11) and all distinct salary values (Q11A).<pre>SELECT ALL Salary\nFROM EMPLOYEE;</pre>8 rows: 30000, 40000, 25000, 43000, 38000, 25000, 25000, 55000.<pre>SELECT DISTINCT Salary\nFROM EMPLOYEE;</pre>6 rows: 30000, 40000, 25000, 43000, 38000, 55000.",
      "<code>SELECT</code> with neither word is the same as <code>SELECT ALL</code>. The slide labels both queries \"Q11\"; the second one, with DISTINCT, is Q11A. ‡",
      "<b>Set operations:</b> <code>UNION</code>, <code>EXCEPT</code> (difference), <code>INTERSECT</code>. Their results are sets: duplicates are eliminated. The two results must be <b>union compatible</b>: the same attributes, in the same order.",
      "<b>Query 4.</b> Make a list of all project numbers for projects that involve an employee whose last name is 'Smith', either as a worker or as a manager of the department that controls the project. <b>Q4A:</b><pre>( SELECT DISTINCT Pnumber\n  FROM PROJECT, DEPARTMENT, EMPLOYEE\n  WHERE Dnum = Dnumber AND Mgr_ssn = Ssn\n    AND Lname = 'Smith' )\nUNION\n( SELECT DISTINCT Pnumber\n  FROM PROJECT, WORKS_ON, EMPLOYEE\n  WHERE Pnumber = Pno AND Essn = Ssn\n    AND Lname = 'Smith' );</pre>Result: 1 and 2.",
      "The first SELECT finds the projects where Smith is the manager (none, because Smith manages no department) and the second finds the projects where Smith works (1 and 2). With 'Wong' in place of 'Smith' the first gives 1, 2, 3, the second gives 2, 3, 10, 20, and the UNION is 1, 2, 3, 10, 20: the shared numbers 2 and 3 appear once.",
      "<b>Multiset operations</b> keep the duplicates: <code>UNION ALL</code>, <code>EXCEPT ALL</code>, <code>INTERSECT ALL</code>. Figure 4.5 of the book: R = (a1, a2, a2, a3) and S = (a1, a2, a4, a5).<br>UNION ALL gives a1, a1, a2, a2, a2, a3, a4, a5.<br>EXCEPT ALL gives a2, a3.<br>INTERSECT ALL gives a1, a2.<br>Without ALL: UNION gives a1, a2, a3, a4, a5; EXCEPT gives a3; INTERSECT gives a1, a2."
     ],
     "fig": [
      "db-set-ops"
     ],
     "figAt": {
      "db-set-ops": 7
     },
     "figH": {
      "db-set-ops": "UNION, EXCEPT, INTERSECT: with and without ALL"
     }
    },
    {
     "h": "LIKE, arithmetic, BETWEEN",
     "pts": [
      "<b>LIKE</b> is the comparison operator used for string <b>pattern matching</b>. Two reserved characters: <b><code>%</code> replaces an arbitrary number of zero or more characters</b>; the <b>underscore <code>_</code> replaces a single character</b>.",
      "<b>Query 12.</b> Retrieve all employees whose address is in Nasr_City:<pre>SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE Address LIKE '% Nasr_City';</pre>It finds addresses that <b>end</b> with a space and Nasr_City. No employee of our COMPANY state lives there, so the result is empty here.",
      "<b>Be careful:</b> the _ inside Nasr_City is itself the one-character wildcard, so the pattern also accepts \"Nasr City\". ‡ To mean a real underscore or %, put an escape character before it and name it with ESCAPE: <pre>WHERE Address LIKE '% Nasr\\_City'\n      ESCAPE '\\'</pre>The book's example: <code>'AB\\_CD\\%EF' ESCAPE '\\'</code> stands for the text AB_CD%EF.",
      "The book writes the same query for Houston, Texas. The addresses are stored with a space after the comma, so the pattern must have it:<pre>SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE Address LIKE '%Houston, TX%';</pre>Result:<pre>Fname     Lname\nJohn      Smith\nFranklin  Wong\nJoyce     English\nAhmad     Jabbar\nJames     Borg</pre>The book prints <code>'%Houston,TX%'</code> without the space, which matches nothing in this data. ‡",
      "<b>Query 12A.</b> Find all employees who were born during the 1950s. A date is written YYYY-MM-DD (10 characters), so the third character must be 5: two underscores, 5, seven underscores.<pre>SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE Bdate LIKE '__5_______';</pre>Result:<pre>Fname     Lname\nFranklin  Wong</pre>The slide prints spaces between the underscores to make them countable; in the real pattern there are <b>no spaces</b>. ‡",
      "An apostrophe inside a string is written as <b>two consecutive apostrophes</b>: <code>'O''Brien'</code>. The operator <code>||</code> joins two strings.",
      "<b>Arithmetic</b> <code>+ - * /</code> can be applied to numeric values and attributes. <b>Query 13.</b> Show the resulting salaries if every employee working on the 'ProductX' project is given a 10 percent raise:<pre>SELECT E.Fname, E.Lname,\n       1.1 * E.Salary AS Increased_sal\nFROM EMPLOYEE AS E, WORKS_ON AS W,\n     PROJECT AS P\nWHERE E.Ssn = W.Essn\n  AND W.Pno = P.Pnumber\n  AND P.Pname = 'ProductX';</pre>Result:<pre>Fname  Lname    Increased_sal\nJohn   Smith    33000\nJoyce  English  27500</pre>This only <b>shows</b> new salaries; the table does not change. <code>AS</code> gives the computed column a name.",
      "<b>BETWEEN</b> includes both ends. <b>Query 14.</b> Retrieve all employees in department 5 whose salary is between $30,000 and $40,000 (the book writes <code>SELECT *</code>):<pre>SELECT Fname, Lname, Salary\nFROM EMPLOYEE\nWHERE (Salary BETWEEN 30000 AND 40000)\n  AND Dno = 5;</pre>Result:<pre>Fname     Lname    Salary\nJohn      Smith    30000\nFranklin  Wong     40000\nRamesh    Narayan  38000</pre>The condition is equivalent to <code>(Salary &gt;= 30000) AND (Salary &lt;= 40000)</code>."
     ],
     "fig": [
      "db-like-test"
     ],
     "figAt": {
      "db-like-test": 4
     },
     "figH": {
      "db-like-test": "LIKE tester: write a pattern, see who matches"
     }
    },
    {
     "h": "Ordering of query results: ORDER BY",
     "pts": [
      "The <b>ORDER BY</b> clause orders the tuples in the result by the values of one or more attributes. It is written <b>last</b>, after WHERE.",
      "Keyword <b>DESC</b>: descending order of values. Keyword <b>ASC</b>: ascending order explicitly. <b>The default is ascending.</b>",
      "Example with two keys:<pre>SELECT Dno, Lname, Salary\nFROM EMPLOYEE\nORDER BY Dno DESC, Lname ASC;</pre>Result:<pre>Dno  Lname    Salary\n5    English  25000\n5    Narayan  38000\n5    Smith    30000\n5    Wong     40000\n4    Jabbar   25000\n4    Wallace  43000\n4    Zelaya   25000\n1    Borg     55000</pre>First by Dno, largest first. Lname is used only to order the rows that have the <b>same</b> Dno.",
      "<b>Query 15.</b> Retrieve a list of employees and the projects they are working on, ordered by department and, within each department, ordered alphabetically by last name, then first name:<pre>SELECT D.Dname, E.Lname, E.Fname,\n       P.Pname\nFROM DEPARTMENT D, EMPLOYEE E,\n     WORKS_ON W, PROJECT P\nWHERE D.Dnumber = E.Dno\n  AND E.Ssn = W.Essn\n  AND W.Pno = P.Pnumber\nORDER BY D.Dname, E.Lname, E.Fname;</pre>16 rows: Administration first (Jabbar, Wallace, Zelaya, two projects each), then Headquarters (Borg), then Research (English, Narayan, Smith, Wong).",
      "The slide's version <code>ORDER BY D.Dname DESC, E.Lname ASC, E.Fname ASC</code> puts Research first, then Headquarters, then Administration; inside each department the names stay in A to Z order.",
      "Each column has its own ASC or DESC. In <code>ORDER BY Dno DESC, Lname</code> only Dno is descending; Lname is ascending by default."
     ],
     "fig": [
      "db-order-play"
     ],
     "figAt": {
      "db-order-play": 2
     },
     "figH": {
      "db-order-play": "Two keys, two directions"
     }
    },
    {
     "h": "Lab 3: SELECT on the table doctor (AND, OR, IN, NOT, TOP)",
     "table": [
      [
       "id",
       "name",
       "phone",
       "email",
       "city",
       "salary"
      ],
      [
       "1",
       "ahmed",
       "010",
       "aa@a",
       "alex",
       "5000"
      ],
      [
       "2",
       "mahmoud",
       "012",
       "aa@a",
       "benha",
       "4000"
      ],
      [
       "3",
       "ali",
       "010",
       "aa@a",
       "giza",
       "3000"
      ],
      [
       "4",
       "mohamed",
       "015",
       "aa@a",
       "suez",
       "6000"
      ],
      [
       "5",
       "ibrahim",
       "016",
       "aa@a",
       "sinai",
       "7000"
      ],
      [
       "6",
       "sayed",
       "014",
       "aa@a",
       "giza",
       "4000"
      ]
     ],
     "pts": [
      "The table above is <b>doctor</b>, the lab's example. All columns: <code>select * from doctor</code>. One column: <code>select city from doctor</code> gives alex, benha, giza, suez, sinai, giza (giza twice, because there is no DISTINCT).",
      "<b>The WHERE clause is used to filter records</b>: it extracts only those records that fulfil a specified condition.<pre>select id, name, city\nfrom doctor\nwhere city = 'giza';</pre>Result:<pre>id  name   city\n3   ali    giza\n6   sayed  giza</pre>(The lab writes <code>select *</code>; three columns are shown here to save space.)",
      "<b>AND</b>: both conditions must be true. <code>where city = 'giza' and salary = 3000</code> gives only id 3.",
      "<b>OR</b>: at least one condition is true. <code>where city = 'giza' or city = 'alex'</code> gives ids 1, 3, 6. Repeat the column name in each condition: <code>city = 'giza' or 'alex'</code> is wrong. When AND and OR are mixed, AND is evaluated first, so use parentheses. ‡",
      "<b>IN</b>: the value is one of a list. <code>where city in ('giza', 'benha')</code> gives ids 2, 3, 6. It is a short way to write several ORs on the same column.",
      "<b>NOT</b>: reverses the condition. <code>where not city = 'giza'</code> gives ids 1, 2, 4, 5. <b>Not equal</b>: <code>where id &lt;&gt; 1</code> retrieves all rows except the row that has id = 1 (ids 2 to 6).",
      "<b>ORDER BY</b>: <code>select * from doctor order by city</code> gives alex, benha, giza, giza, sinai, suez (ascending by default); <code>order by city desc</code> gives suez, sinai, giza, giza, benha, alex.",
      "<b>TOP</b>: <code>select top 3 * from doctor</code> returns only the first 3 rows (ids 1, 2, 3). TOP is SQL Server syntax; MySQL writes <code>select * from doctor limit 3</code>. ‡"
     ]
    },
    {
     "h": "The INSERT command",
     "pts": [
      "Three commands modify the database: <b>INSERT, DELETE and UPDATE</b>. <b>INSERT</b> in its simplest form <b>adds a single tuple to a relation</b>: specify the relation name and a list of values for the tuple.",
      "<b>Way 1, for all columns</b> (no column names). The values must be in the <b>same order as the columns in CREATE TABLE</b>, one value for each column:<pre>INSERT INTO table_name\nVALUES (value1, value2, ...);</pre><b>U1</b> of the slides:<pre>INSERT INTO EMPLOYEE\nVALUES ('Richard', 'K', 'Marini',\n        '653298653', '1962-12-30',\n        '98 Oak Forest, Katy, TX',\n        'M', 37000, '653298653', 4);</pre>",
      "<b>Way 2, with explicit column names</b>. Useful when only a few values are known. The values follow the order of the names you wrote:<pre>INSERT INTO table_name\n  (column1, column2, ...)\nVALUES (value1, value2, ...);</pre><b>U1A:</b><pre>INSERT INTO EMPLOYEE\n  (Fname, Lname, Dno, Ssn)\nVALUES ('Richard', 'Marini',\n        4, '653298653');</pre>",
      "Attributes that are not named are set to their <b>DEFAULT or to NULL</b>. So every NOT NULL attribute with no default <b>must</b> be given a value. After U1A, Richard has NULL in Minit, Bdate, Address, Sex, Salary and Super_ssn.",
      "<b>The DBMS rejects an INSERT that breaks a constraint.</b> (book)<br>U2: <code>(Fname, Lname, Ssn, Dno)</code> with <code>('Robert', 'Hatcher', '980760540', 2)</code> is rejected: no DEPARTMENT has Dnumber = 2 (referential integrity). The book prints its label as U3 by mistake. ‡<br>U2A: <code>(Fname, Lname, Dno)</code> with <code>('Robert', 'Hatcher', 5)</code> is rejected: no Ssn is given and the primary key cannot be NULL.",
      "<b>Several tuples in one INSERT</b> are separated by commas, each in its own parentheses:<pre>INSERT INTO DEPT_LOCATIONS\nVALUES (1, 'Cairo'), (4, 'Giza');</pre>",
      "<b>Insert the result of a query.</b> U3A creates a table and U3B loads it with a SELECT in place of VALUES:<pre>CREATE TABLE WORKS_ON_INFO (\n  Emp_name       VARCHAR(15),\n  Proj_name      VARCHAR(15),\n  Hours_per_week DECIMAL(3,1)\n);</pre><pre>INSERT INTO WORKS_ON_INFO\n  (Emp_name, Proj_name,\n   Hours_per_week)\nSELECT E.Lname, P.Pname, W.Hours\nFROM PROJECT P, WORKS_ON W,\n     EMPLOYEE E\nWHERE P.Pnumber = W.Pno\n  AND W.Essn = E.Ssn;</pre>The new table gets 16 rows. It is a copy: if EMPLOYEE, PROJECT or WORKS_ON change later, WORKS_ON_INFO may become outdated. A view (Lecture 7) stays up to date.",
      "<b>Lab 3.</b> All columns:<pre>insert into doctor\nvalues (7, 'abdulrhman', '010',\n        'a@sabra', 'giza', 5000);</pre>Some columns:<pre>insert into doctor (id, name, city)\nvalues (8, 'mona', 'giza');</pre>The new row 8 has NULL in phone, email and salary. The lab slide writes <code>insert into (id,name,city) ...</code> and forgets the table name <code>doctor</code>. ‡",
      "<b>Exam habits:</b> text in single quotes; phone and SSN as text so a leading zero is not lost (<code>'01033344455'</code>); if fewer values are given than the table has columns, write the column list; <code>INSERT</code> never adds a column (that is ALTER TABLE ... ADD)."
     ]
    },
    {
     "h": "The DELETE command",
     "pts": [
      "<b>DELETE removes tuples from a relation.</b> It includes a WHERE clause to <b>select the tuples to be deleted</b>:<pre>DELETE FROM table_name\nWHERE condition;</pre>",
      "The four examples of the slide, each applied alone to the COMPANY state:<br><b>U4A</b> <code>DELETE FROM EMPLOYEE WHERE Lname = 'Brown';</code> selects 0 tuples.<br><b>U4B</b> <code>DELETE FROM EMPLOYEE WHERE Ssn = '123456789';</code> selects 1 tuple.<br><b>U4C</b> <code>DELETE FROM EMPLOYEE WHERE Dno = 5;</code> selects 4 tuples.<br><b>U4D</b> <code>DELETE FROM EMPLOYEE;</code> selects all 8 tuples.",
      "<b>A missing WHERE clause deletes all tuples; the table remains in the database as an empty table.</b> To remove the table definition too, use <code>DROP TABLE</code>.",
      "Tuples are explicitly deleted from <b>only one table at a time</b>. The deletion may <b>propagate</b> to tuples of other relations if a referential triggered action (such as ON DELETE CASCADE) is specified. Without such an action the DBMS refuses U4B, because WORKS_ON still has rows of employee 123456789. ‡",
      "<b>DELETE has no column list</b>: it removes whole rows. To empty one value, use UPDATE ... SET column = NULL. To remove a column, use ALTER TABLE ... DROP COLUMN.",
      "<b>Lab 3.</b> <code>delete from doctor</code> deletes all records from the table. Another lab slide shows the table after rows 7 and 8 were removed but not the statement; one that does it is <code>delete from doctor where id in (7, 8)</code>. ‡"
     ]
    },
    {
     "h": "The UPDATE command",
     "pts": [
      "<b>UPDATE modifies attribute values of one or more selected tuples.</b> The WHERE clause selects the tuples (from a single relation); an additional <b>SET clause specifies the attributes to be modified and their new values</b>.<pre>UPDATE table_name\nSET column1 = value1,\n    column2 = value2, ...\nWHERE condition;</pre>",
      "<b>U5.</b> Change the location and controlling department number of project number 10 to 'Bellaire' and 5:<pre>UPDATE PROJECT\nSET Plocation = 'Bellaire', Dnum = 5\nWHERE Pnumber = 10;</pre>Project 10 was (Computerization, 10, Stafford, 4) and becomes (Computerization, 10, Bellaire, 5). Two columns are changed in one SET, separated by a <b>comma, not AND</b>.",
      "<b>U6</b> (book). Give all employees in the 'Research' department (number 5) a 10 percent raise:<pre>UPDATE EMPLOYEE\nSET Salary = Salary * 1.1\nWHERE Dno = 5;</pre>Result:<pre>Lname    Salary\nSmith    33000\nWong     44000\nNarayan  41800\nEnglish  27500</pre>The Salary on the <b>right</b> is the old value before modification; the one on the <b>left</b> is the new value.",
      "<b>A missing WHERE updates every tuple</b> of the table. ‡ It is also possible to write <code>NULL</code> or <code>DEFAULT</code> as the new value.",
      "Each UPDATE refers to <b>a single relation only</b>; to modify several relations, issue several UPDATE commands. Updating a primary key value may propagate to the foreign keys that refer to it, if ON UPDATE CASCADE is specified.",
      "<b>Lab 3:</b><pre>update doctor\nset city = 'cairo', salary = 5000\nwhere id = 8 and name = 'mona';</pre>Row 8 now has city cairo and salary 5000; its phone and email are still NULL."
     ],
     "fig": [
      "db-live-table"
     ],
     "figAt": {
      "db-live-table": 5
     },
     "figH": {
      "db-live-table": "INSERT, UPDATE and DELETE on a live table"
     }
    },
    {
     "h": "Which command? From the words of the question to SQL",
     "table": [
      [
       "The question says",
       "Command",
       "Form"
      ],
      [
       "Retrieve / list",
       "SELECT",
       "<code>SELECT ... FROM ... WHERE ...</code>"
      ],
      [
       "Add values / a record / a new row",
       "INSERT",
       "<code>INSERT INTO t VALUES (...)</code>"
      ],
      [
       "Add a column / attribute",
       "ALTER",
       "<code>ALTER TABLE t ADD col type</code>"
      ],
      [
       "Delete a row / record",
       "DELETE",
       "<code>DELETE FROM t WHERE ...</code>"
      ],
      [
       "Delete a column",
       "ALTER",
       "<code>ALTER TABLE t DROP COLUMN col</code>"
      ],
      [
       "Change / set the value of a column",
       "UPDATE",
       "<code>UPDATE t SET col = v WHERE ...</code>"
      ],
      [
       "Delete the whole table",
       "DROP",
       "<code>DROP TABLE t</code>"
      ]
     ],
     "pts": [
      "The table above maps the words the exams use to the command. (The first six rows are the hints of the class SQL hints page.)",
      "<b>DDL or DML?</b> DDL commands (CREATE, ALTER, DROP) work on the structure, so the word TABLE comes before the table name: <code>ALTER TABLE EMPLOYEE</code>. DML commands (SELECT, INSERT, UPDATE, DELETE) work on the rows, so the table name comes directly: <code>DELETE FROM EMPLOYEE</code>.",
      "<b>Worked example from the hints page (library):</b> add the values (305, Pub-Company, Cairo, 01033344455) to the Publisher table. \"Add the values\" means INSERT, and the four values match the four columns ID, Name, Address, Phone:<pre>INSERT INTO PUBLISHER\nVALUES (305, 'Pub-Company',\n        'Cairo', '01033344455');</pre>",
      "<b>\"Add\" is the trap word:</b> add <b>values or a record</b> is INSERT; add <b>an attribute or column</b> is ALTER TABLE ... ADD (Lecture 5).",
      "<b>Chapter summary:</b> SQL is a comprehensive language with statements for data definition, queries, updates, constraint specification and view definition. Chapter 4 covered data definition commands for creating tables, commands for constraint specification, simple retrieval queries, and database update commands."
     ],
     "fig": [
      "db-word-sql",
      "db-write-sql"
     ],
     "figAt": {
      "db-word-sql": 0,
      "db-write-sql": 2
     },
     "figH": {
      "db-word-sql": "From the words of the question to SQL",
      "db-write-sql": "Write the statement yourself and check it"
     }
    }
   ],
   "cards": [
    [
     "Basic form of a retrieval query",
     "SELECT <attribute list>\nFROM <table list>\nWHERE <condition>;"
    ],
    [
     "What are the attribute list, the table list and the condition?",
     "Attribute list: the names of the attributes whose values are to be retrieved.\nTable list: the relation names required to process the query.\nCondition: a Boolean expression that identifies the tuples to be retrieved."
    ],
    [
     "The logical comparison operators of SQL",
     "=   <   <=   >   >=   and   <> (not equal)"
    ],
    [
     "Projection attributes and selection condition",
     "Projection attributes: attributes whose values are to be retrieved (SELECT).\nSelection condition: Boolean condition that must be true for any retrieved tuple (WHERE)."
    ],
    [
     "Why is an SQL table a multiset (bag) and not a set?",
     "SQL allows two or more tuples that are identical in all their attribute values, unlike the relational model."
    ],
    [
     "Join condition",
     "A condition that combines tuples of two relations, usually foreign key = the key it refers to, such as Dnumber = Dno."
    ],
    [
     "When must an attribute name be qualified, and how?",
     "When the same name is used in two relations of the query. Write relation.attribute, such as EMPLOYEE.Name."
    ],
    [
     "Alias (tuple variable)",
     "An alternative name for a relation in a query: EMPLOYEE AS E, or EMPLOYEE E. Needed when a query uses the same relation twice."
    ],
    [
     "A query with no WHERE clause",
     "No condition on tuple selection: all tuples are selected. With two or more tables, the CROSS PRODUCT: all possible tuple combinations."
    ],
    [
     "What does SELECT * do?",
     "Retrieves all the attribute values of the selected tuples."
    ],
    [
     "DISTINCT",
     "Keyword in the SELECT clause: only distinct tuples remain in the result. SQL does not eliminate duplicates automatically."
    ],
    [
     "Set operations and multiset operations",
     "Set: UNION, EXCEPT (difference), INTERSECT; duplicates are removed.\nMultiset: UNION ALL, EXCEPT ALL, INTERSECT ALL; duplicates are kept."
    ],
    [
     "LIKE: what do % and _ mean?",
     "% replaces an arbitrary number of zero or more characters.\n_ replaces a single character."
    ],
    [
     "Salary BETWEEN 30000 AND 40000 is equivalent to",
     "(Salary >= 30000) AND (Salary <= 40000)\nBoth ends are included."
    ],
    [
     "ORDER BY, ASC, DESC",
     "ORDER BY orders the result by one or more attributes. DESC: descending. ASC: ascending, which is the default."
    ],
    [
     "IN",
     "True if the value is one of a list:\nWHERE city IN ('giza', 'benha')\nis the same as city = 'giza' OR city = 'benha'."
    ],
    [
     "The two ways to write INSERT",
     "INSERT INTO t VALUES (v1, v2, ...);  all columns, in CREATE TABLE order.\nINSERT INTO t (c1, c2) VALUES (v1, v2);  named columns; the others get DEFAULT or NULL."
    ],
    [
     "DELETE",
     "DELETE FROM t WHERE condition;\nRemoves the selected tuples from one relation. Without WHERE all tuples are deleted but the empty table remains."
    ],
    [
     "UPDATE",
     "UPDATE t SET c1 = v1, c2 = v2 WHERE condition;\nModifies attribute values of the selected tuples of one relation."
    ],
    [
     "DELETE FROM t  compared with  DROP TABLE t",
     "DELETE removes the rows and keeps the table definition.\nDROP TABLE removes the rows and the definition."
    ],
    [
     "TOP (Lab 3)",
     "select top 3 * from doctor\nreturns only the first 3 rows (SQL Server syntax)."
    ]
   ],
   "qa": [
    [
     "Describe the SQL commands Insert, Update, Delete and Select, with the syntax and an example of each.",
     "SELECT retrieves information from a database.\n  SELECT <attribute list> FROM <table list> WHERE <condition>;\n  SELECT Lname FROM EMPLOYEE WHERE Dno = 5;\n\nINSERT adds a tuple to a relation: the relation name and a list of values.\n  INSERT INTO table_name VALUES (value1, value2, ...);\n  INSERT INTO DEPT_LOCATIONS VALUES (1, 'Cairo');\n\nUPDATE modifies attribute values of one or more selected tuples; the SET clause gives the attributes and their new values.\n  UPDATE table_name SET column1 = value1 WHERE condition;\n  UPDATE PROJECT SET Plocation = 'Bellaire', Dnum = 5 WHERE Pnumber = 10;\n\nDELETE removes tuples from a relation; the WHERE clause selects them.\n  DELETE FROM table_name WHERE condition;\n  DELETE FROM EMPLOYEE WHERE Dno = 5;",
     "Revision sheet"
    ],
    [
     "Library database: (1) Retrieve the title and price of all books. (2) Add the values (305, Pub-Company, Cairo, 01033344455) to the Publisher table.",
     "1. SELECT Title, Price\nFROM BOOK;\n\n2. INSERT INTO PUBLISHER\nVALUES (305, 'Pub-Company', 'Cairo', '01033344455');\n\nThere is no WHERE in the first because all books are wanted. The four values follow the order ID, Name, Address, Phone. The phone is text, so its first zero is kept.",
     "Lecture: sQL hints page"
    ],
    [
     "On STUDENT(Name, Student_number, Class, Major) and COURSE(Course_name, Course_number, Credit_hours, Department), write SQL update statements to: (a) insert a new student <'Johnson', 25, 1, 'MATH'>; (b) change the class of student 'Smith' to 2; (c) insert a new course <'Knowledge Engineering', 'COSC4390', 3, 'COSC'>; (d) delete the record for the student whose name is 'Smith' and student number is 17.",
     "(a) INSERT INTO STUDENT\nVALUES ('Johnson', 25, 1, 'MATH');\n\n(b) UPDATE STUDENT\nSET Class = 2\nWHERE Name = 'Smith';\n\n(c) INSERT INTO COURSE\nVALUES ('Knowledge Engineering', 'COSC4390',\n        3, 'COSC');\n\n(d) DELETE FROM STUDENT\nWHERE Name = 'Smith'\n  AND Student_number = 17;",
     "Book exercise 4.6.2"
    ],
    [
     "Create a table EMPLOYEE_BACKUP, a backup of EMPLOYEE.",
     "Create a table with the same columns as EMPLOYEE, then load it with the result of a query (as U3A and U3B do in the book):\n\nINSERT INTO EMPLOYEE_BACKUP\nSELECT * FROM EMPLOYEE;\n\nAll 8 tuples are copied. In one statement: SQL Server writes SELECT * INTO EMPLOYEE_BACKUP FROM EMPLOYEE; other systems such as MySQL write CREATE TABLE EMPLOYEE_BACKUP AS SELECT * FROM EMPLOYEE; ‡\nThe copy does not follow later changes in EMPLOYEE.",
     "Book exercise 4.6.3 (a)"
    ],
    [
     "For every project located in 'Stafford', list the project number, the controlling department number, and the department manager's last name, address, and birth date.",
     "SELECT Pnumber, Dnum, Lname, Address, Bdate\nFROM PROJECT, DEPARTMENT, EMPLOYEE\nWHERE Dnum = Dnumber\n  AND Mgr_ssn = Ssn\n  AND Plocation = 'Stafford';\n\nTwo join conditions (project to its department, department to its manager) and one selection condition (the location).\nResult: projects 10 and 30, both department 4, Wallace, 291 Berry, Bellaire, TX, 1941-06-20.",
     "Book exercise 4.6.3 (d)"
    ],
    [
     "For each employee, retrieve the employee's first and last name and the first and last name of his or her immediate supervisor. Why are aliases needed?",
     "SELECT E.Fname, E.Lname, S.Fname, S.Lname\nFROM EMPLOYEE AS E, EMPLOYEE AS S\nWHERE E.Super_ssn = S.Ssn;\n\nThe query refers to the EMPLOYEE relation twice: E is the employee (supervisee) and S is the supervisor. Without two different names every attribute would be ambiguous.\nResult: 7 rows. James Borg does not appear because his Super_ssn is NULL.",
     "Book exercise 4.6.3 (e)"
    ],
    [
     "Show the resulting salaries if every employee working on the 'ProductX' project is given a 10 percent raise. Does the query change the table?",
     "SELECT E.Fname, E.Lname,\n       1.1 * E.Salary AS Increased_sal\nFROM EMPLOYEE AS E, WORKS_ON AS W, PROJECT AS P\nWHERE E.Ssn = W.Essn\n  AND W.Pno = P.Pnumber\n  AND P.Pname = 'ProductX';\n\nResult: John Smith 33000, Joyce English 27500.\nNo. SELECT only shows computed values. To really change the salaries we would use UPDATE EMPLOYEE SET Salary = Salary * 1.1 WHERE ...",
     "Book exercise 4.6.3 (h)"
    ],
    [
     "Retrieve a list of employees and the projects they are working on, ordered by department and, within each department, ordered alphabetically by last name, then first name.",
     "SELECT D.Dname, E.Lname, E.Fname, P.Pname\nFROM DEPARTMENT D, EMPLOYEE E,\n     WORKS_ON W, PROJECT P\nWHERE D.Dnumber = E.Dno\n  AND E.Ssn = W.Essn\n  AND W.Pno = P.Pnumber\nORDER BY D.Dname, E.Lname, E.Fname;\n\nFour tables, so three join conditions. The order is ascending by default. For departments from Z to A write ORDER BY D.Dname DESC, E.Lname ASC, E.Fname ASC.",
     "Book exercise 4.6.3 (j)"
    ],
    [
     "Write queries for: (f) all employees whose address is in Houston, Texas; (g) all employees who were born during the 1950s; (i) all employees in department 5 whose salary is between $30,000 and $40,000.",
     "(f) SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE Address LIKE '%Houston, TX%';\nResult: Smith, Wong, English, Jabbar, Borg.\n\n(g) SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE Bdate LIKE '__5_______';\nResult: Franklin Wong (1955-12-08).\n\n(i) SELECT *\nFROM EMPLOYEE\nWHERE (Salary BETWEEN 30000 AND 40000)\n  AND Dno = 5;\nResult: Smith, Wong, Narayan.",
     "Book exercise 4.6.3 (f, g, i)"
    ],
    [
     "What happens when the WHERE clause is missing in SELECT, in DELETE and in UPDATE?",
     "SELECT with one table: all tuples are retrieved. With several tables: the CROSS PRODUCT, all possible tuple combinations (8 employees and 3 departments give 24 rows).\nDELETE: all tuples of the relation are deleted, but the table stays in the database as an empty table; DROP TABLE is needed to remove it.\nUPDATE: every tuple of the relation is modified."
    ]
   ],
   "quiz": [
    {
     "q": "In Query 1, <code>SELECT Fname, Lname, Address FROM EMPLOYEE, DEPARTMENT WHERE Dname = 'Research' AND Dnumber = Dno;</code>, which part is the join condition?",
     "o": [
      [
       "<code>Dname = 'Research'</code>",
       "This is the selection condition: it chooses one tuple of DEPARTMENT and does not link two tables."
      ],
      [
       "<code>Dnumber = Dno</code>",
       "Correct. It combines a DEPARTMENT tuple with an EMPLOYEE tuple when the two values are equal."
      ],
      [
       "<code>Fname, Lname, Address</code>",
       "These are the projection attributes, the columns to be retrieved, and not a condition at all."
      ],
      [
       "<code>FROM EMPLOYEE, DEPARTMENT</code>",
       "This is the table list; alone it would only give the cross product of the two tables."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Find all employees who were born during the 1950s, when Bdate is stored as YYYY-MM-DD. Which condition is right?",
     "o": [
      [
       "<code>Bdate LIKE '%5%'</code>",
       "This accepts a 5 anywhere, so 1965-01-09 and 1962-09-15 would be selected too."
      ],
      [
       "<code>Bdate LIKE '_5%'</code>",
       "This puts the 5 in the second position, but in 1955 the decade digit is the third character."
      ],
      [
       "<code>Bdate LIKE '__5_______'</code>",
       "Correct. The third of the ten characters must be 5; every underscore stands for exactly one character."
      ],
      [
       "<code>Bdate LIKE '195_'</code>",
       "This matches only strings of four characters, and a stored date has ten characters."
      ]
     ],
     "a": 2,
     "src": "Book exercise 4.6.3 (g)"
    },
    {
     "q": "Change the class of student 'Smith' to 2 in STUDENT(Name, Student_number, Class, Major).",
     "o": [
      [
       "<code>UPDATE STUDENT SET Class = 2 WHERE Name = 'Smith';</code>",
       "Correct. SET gives the attribute and its new value, WHERE selects the tuple of Smith."
      ],
      [
       "<code>INSERT INTO STUDENT (Class) VALUES (2);</code>",
       "INSERT adds a new tuple; it cannot modify the tuple of Smith that already exists."
      ],
      [
       "<code>ALTER TABLE STUDENT ADD Class = 2;</code>",
       "ALTER changes the structure of the table (its columns), not a value stored in a row."
      ],
      [
       "<code>UPDATE STUDENT WHERE Name = 'Smith' SET Class = 2;</code>",
       "The clauses are in the wrong order: SET must come before WHERE, so this is a syntax error."
      ]
     ],
     "a": 0,
     "src": "Book exercise 4.6.2 (b)"
    },
    {
     "q": "Delete the record for the student whose name is 'Smith' and student number is 17.",
     "o": [
      [
       "<code>DELETE FROM STUDENT WHERE Name = 'Smith' OR Student_number = 17;</code>",
       "OR also deletes every other student called Smith, because one true condition is enough."
      ],
      [
       "<code>DROP TABLE STUDENT WHERE Student_number = 17;</code>",
       "DROP TABLE removes the whole table and takes no WHERE clause, so this is a syntax error."
      ],
      [
       "<code>DELETE Name, Student_number FROM STUDENT WHERE Student_number = 17;</code>",
       "DELETE removes whole tuples, so no list of columns is written after it."
      ],
      [
       "<code>DELETE FROM STUDENT WHERE Name = 'Smith' AND Student_number = 17;</code>",
       "Correct. Both conditions must be true for the tuple to be deleted, so AND is used."
      ]
     ],
     "a": 3,
     "src": "Book exercise 4.6.2 (d)"
    },
    {
     "q": "The table doctor has the cities alex, benha, giza, suez, sinai, giza for ids 1 to 6. Which ids does <code>select * from Doctor where not city='giza'</code> return?",
     "o": [
      [
       "3 and 6",
       "These are the rows where city is giza; NOT reverses the condition and removes them."
      ],
      [
       "1, 2, 4 and 5",
       "Correct. All rows whose city is not giza are returned; ids 3 and 6 are left out."
      ],
      [
       "1, 2, 3, 4 and 5",
       "This removes only one giza row; the condition is tested for every row, so id 3 is removed too."
      ],
      [
       "4 and 5",
       "Rows 1 (alex) and 2 (benha) also satisfy the condition and must be in the result."
      ]
     ],
     "a": 1,
     "src": "Lab sheet 3"
    },
    {
     "q": "The table doctor has the cities alex, benha, giza, suez, sinai, giza for ids 1 to 6. How many rows does <code>select * from Doctor where city in('giza','benha')</code> return?",
     "o": [
      [
       "1",
       "Only benha appears once; the two giza rows also satisfy the IN condition."
      ],
      [
       "2",
       "This counts the values in the list, but the result counts the rows whose city is one of them."
      ],
      [
       "3",
       "Correct. Row 2 is benha and rows 3 and 6 are giza, so three rows satisfy the condition."
      ],
      [
       "0",
       "IN does not need one row to have both values; it is true if the city equals any value of the list."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 3"
    },
    {
     "q": "SQL allows a table without a key to have two tuples that are identical in all their attribute values.",
     "o": [
      [
       "True",
       "Correct. An SQL table is a multiset (bag), unlike a relation of the relational model, which is a set."
      ],
      [
       "False",
       "This is the rule of the formal relational model, where a relation is a set; SQL differs from it here."
      ]
     ],
     "a": 0
    },
    {
     "q": "EMPLOYEE has 8 rows and PROJECT has 6 rows. How many rows does <code>SELECT Ssn, Pname FROM EMPLOYEE, PROJECT;</code> return?",
     "o": [
      [
       "6",
       "This is the number of projects; each project is combined with every employee."
      ],
      [
       "14",
       "This adds the rows, but a cross product multiplies the two numbers of rows."
      ],
      [
       "16",
       "This is the number of rows of WORKS_ON, which is not used in this query."
      ],
      [
       "48",
       "Correct. With no WHERE clause all combinations are produced: 8 × 6 = 48."
      ]
     ],
     "a": 3
    },
    {
     "q": "On the COMPANY state, how many rows does <code>SELECT DISTINCT Dno FROM EMPLOYEE;</code> return?",
     "o": [
      [
       "8",
       "This would be the answer without DISTINCT, one row for each employee."
      ],
      [
       "3",
       "Correct. The values are 5, 4 and 1, and each one is kept once."
      ],
      [
       "1",
       "DISTINCT keeps one copy of each different value, not one row in total."
      ],
      [
       "5",
       "5 is one of the department numbers, not the count of different values."
      ]
     ],
     "a": 1
    },
    {
     "q": "Wong manages the department of projects 1, 2, 3 and works on projects 2, 3, 10, 20. How many project numbers does the UNION of these two queries give?",
     "o": [
      [
       "5",
       "Correct. UNION eliminates duplicates: 1, 2, 3, 10, 20."
      ],
      [
       "7",
       "This is UNION ALL, which keeps projects 2 and 3 twice."
      ],
      [
       "2",
       "This is INTERSECT: only projects 2 and 3 are in both results."
      ],
      [
       "1",
       "This is EXCEPT: only project 1 is in the first result and not in the second."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the first row of <code>SELECT Lname, Dno, Salary FROM EMPLOYEE ORDER BY Dno DESC, Salary;</code> on the COMPANY state?",
     "o": [
      [
       "Wong, 5, 40000",
       "This would need Salary DESC as well; DESC applies only to Dno."
      ],
      [
       "Borg, 1, 55000",
       "Borg is in department 1, which comes last when Dno is descending."
      ],
      [
       "English, 5, 25000",
       "Correct. Department 5 comes first, and inside it salaries ascend by default, starting with 25000."
      ],
      [
       "Zelaya, 4, 25000",
       "Department 4 comes after department 5 in descending order."
      ]
     ],
     "a": 2
    },
    {
     "q": "How many employees satisfy <code>Fname LIKE 'J____'</code> (J and four underscores)? The first names are John, Franklin, Alicia, Jennifer, Ramesh, Joyce, Ahmad, James.",
     "o": [
      [
       "4",
       "This is LIKE 'J%', any name that starts with J: John, Jennifer, Joyce, James."
      ],
      [
       "2",
       "Correct. Exactly five characters starting with J: Joyce and James."
      ],
      [
       "1",
       "John has only four characters; each underscore must be replaced by exactly one character."
      ],
      [
       "0",
       "An underscore is a wildcard for one character here, not a real underscore in the name."
      ]
     ],
     "a": 1
    },
    {
     "q": "How many of the eight salaries 30000, 40000, 25000, 43000, 38000, 25000, 25000, 55000 satisfy <code>Salary BETWEEN 25000 AND 38000</code>?",
     "o": [
      [
       "1",
       "Only 30000 is strictly inside, but BETWEEN includes both end values."
      ],
      [
       "2",
       "This leaves out the rows with 25000, although the lower end is included."
      ],
      [
       "4",
       "This leaves out 38000, although the upper end is included."
      ],
      [
       "5",
       "Correct. 30000, 38000 and three times 25000; both ends are included."
      ]
     ],
     "a": 3
    },
    {
     "q": "<code>INSERT INTO EMPLOYEE (Fname, Lname, Dno) VALUES ('Robert', 'Hatcher', 5);</code> is rejected. Why?",
     "o": [
      [
       "No value is given for Ssn, the primary key",
       "Correct. An attribute that is not listed becomes NULL, and a primary key cannot be NULL."
      ],
      [
       "There is no department with Dnumber = 5",
       "Department 5 (Research) exists, so referential integrity is satisfied here."
      ],
      [
       "INSERT must always give a value for every column",
       "Columns may be left out when they allow NULL or have a DEFAULT; the problem is only the NOT NULL one."
      ],
      [
       "The values must be in the order of CREATE TABLE",
       "With a column list the values follow the order of that list, and here they do."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is left after <code>DELETE FROM EMPLOYEE;</code> succeeds?",
     "o": [
      [
       "Nothing: the table and its definition are gone",
       "This describes DROP TABLE; DELETE never removes the table definition."
      ],
      [
       "The table with all its rows, because WHERE is missing",
       "A missing WHERE does not cancel the command; it means that every tuple is selected."
      ],
      [
       "An empty table",
       "Correct. All tuples are deleted but the table remains in the database."
      ],
      [
       "The rows whose attributes are all NOT NULL",
       "NULL values play no part here; every tuple is deleted whatever it contains."
      ]
     ],
     "a": 2
    },
    {
     "q": "Wong's salary is 40000 and he works in department 5. What is it after <code>UPDATE EMPLOYEE SET Salary = Salary * 1.1 WHERE Dno = 5;</code>?",
     "o": [
      [
       "40000",
       "The command changes the stored value; only a SELECT with arithmetic would leave it as it was."
      ],
      [
       "44000",
       "Correct. The old value on the right is multiplied: 40000 × 1.1 = 44000."
      ],
      [
       "40001.1",
       "This adds 1.1 to the salary, but the expression multiplies by 1.1."
      ],
      [
       "4000",
       "This is only the raise of 10 percent, not the new salary."
      ]
     ],
     "a": 1
    },
    {
     "q": "Both EMPLOYEE and DEPARTMENT have an attribute called Name. How do you write the employee's name in a query that uses both tables?",
     "o": [
      [
       "<code>Name</code>",
       "The name is ambiguous: the DBMS cannot know which relation is meant and gives an error."
      ],
      [
       "<code>Name.EMPLOYEE</code>",
       "The order is reversed: the relation name is written first, then a period, then the attribute."
      ],
      [
       "<code>Name AS EMPLOYEE</code>",
       "AS only renames a column of the result; it does not say which table the column comes from."
      ],
      [
       "<code>EMPLOYEE.Name</code>",
       "Correct. The attribute is qualified with the relation name, and the two are separated by a period."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which statement retrieves the phone stored in the row of doctor with id 4?",
     "o": [
      [
       "<code>select phone from doctor where id = 4</code>",
       "Correct. The wanted column follows SELECT and the restriction on the rows is in WHERE."
      ],
      [
       "<code>select id = 4 from doctor where phone</code>",
       "The column and the condition are exchanged: phone must be selected and id tested."
      ],
      [
       "<code>select phone from doctor</code>",
       "There is no condition, so the phones of all doctors are returned."
      ],
      [
       "<code>select * from phone where id = 4</code>",
       "FROM needs the name of a table; phone is a column of the table doctor."
      ]
     ],
     "a": 0
    },
    {
     "q": "Using the ______ clause retains only one copy of identical tuples",
     "o": [
      [
       "distinct",
       "Correct. SQL does not automatically eliminate duplicate tuples; with the keyword DISTINCT in the SELECT clause only distinct tuples remain in the result (L6, Tables as Sets in SQL)."
      ],
      [
       "is not null",
       "It is a condition that removes rows whose value is NULL; repeated rows that have values stay."
      ],
      [
       "no repeat",
       "There is no such keyword in SQL; the keyword that removes repeated rows has another name."
      ],
      [
       "from",
       "FROM lists the tables of the query and does not remove any row from the result."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 7,
   "title": "More SQL: Joins, Aggregates, Grouping and Views (course book)",
   "notes": [
    {
     "h": "Where this lecture comes from, and one more sample table",
     "table": [
      [
       "Essn",
       "Dependent_name",
       "Sex",
       "Bdate",
       "Relationship"
      ],
      [
       "333445555",
       "Alice",
       "F",
       "1986-04-05",
       "Daughter"
      ],
      [
       "333445555",
       "Theodore",
       "M",
       "1983-10-25",
       "Son"
      ],
      [
       "333445555",
       "Joy",
       "F",
       "1958-05-03",
       "Spouse"
      ],
      [
       "987654321",
       "Abner",
       "M",
       "1942-02-28",
       "Spouse"
      ],
      [
       "123456789",
       "Michael",
       "M",
       "1988-01-04",
       "Son"
      ],
      [
       "123456789",
       "Alice",
       "F",
       "1988-12-30",
       "Daughter"
      ],
      [
       "123456789",
       "Elizabeth",
       "F",
       "1967-05-05",
       "Spouse"
      ]
     ],
     "pts": [
      "<b>From the course book, not in the slides</b> (Chapter 5, \"More SQL\"). No past paper we have asks it, and the book itself says the instructor may skip parts of it. Study Lectures 5 and 6 first.",
      "We keep the COMPANY state of Lecture 6 (EMPLOYEE 8 rows, DEPARTMENT 3, PROJECT 6, WORKS_ON 16) and add the table above, <b>DEPENDENT</b>: Essn is the Ssn of the employee the dependent belongs to. 333445555 is Wong, 987654321 is Wallace, 123456789 is Smith.",
      "Some forms here do not exist in every DBMS. Where the test program could not run the book's form, an equivalent form was run to get the result, and the text says so.",
      "Section 5.4 of the same chapter (DROP and ALTER) is in Lecture 5, because the finals ask it."
     ]
    },
    {
     "h": "NULL and three-valued logic",
     "table": [
      [
       "A",
       "B",
       "A AND B",
       "A OR B"
      ],
      [
       "TRUE",
       "TRUE",
       "TRUE",
       "TRUE"
      ],
      [
       "TRUE",
       "FALSE",
       "FALSE",
       "TRUE"
      ],
      [
       "TRUE",
       "UNKNOWN",
       "UNKNOWN",
       "TRUE"
      ],
      [
       "FALSE",
       "FALSE",
       "FALSE",
       "FALSE"
      ],
      [
       "FALSE",
       "UNKNOWN",
       "FALSE",
       "UNKNOWN"
      ],
      [
       "UNKNOWN",
       "UNKNOWN",
       "UNKNOWN",
       "UNKNOWN"
      ]
     ],
     "pts": [
      "<b>NULL represents a missing value</b>, with three interpretations: (1) <b>unknown value</b>: a person's date of birth is not known; (2) <b>unavailable or withheld value</b>: a person has a home phone but does not want it listed; (3) <b>not applicable attribute</b>: LastCollegeDegree for a person with no college degree. SQL does not distinguish between them.",
      "Each NULL is considered different from every other NULL. A comparison with NULL gives <b>UNKNOWN</b>, so SQL uses <b>three-valued logic</b>: TRUE, FALSE, UNKNOWN. The table above is Table 5.1 for AND and OR. AND and OR give the same result in either order.",
      "<b>NOT:</b> NOT TRUE = FALSE, NOT FALSE = TRUE, <b>NOT UNKNOWN = UNKNOWN</b>.",
      "To remember: AND is FALSE as soon as one side is FALSE; OR is TRUE as soon as one side is TRUE; otherwise an UNKNOWN side makes the result UNKNOWN.",
      "<b>Only tuples for which the WHERE condition is TRUE are selected.</b> FALSE and UNKNOWN are not selected (outer joins are an exception).",
      "<b>To check for NULL use IS or IS NOT</b>, never = or &lt;&gt;. <b>Query 18.</b> Retrieve the names of all employees who do not have supervisors:<pre>SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE Super_ssn IS NULL;</pre>Result:<pre>Fname  Lname\nJames  Borg</pre><code>WHERE Super_ssn = NULL</code> returns no rows, because the comparison is UNKNOWN for every tuple."
     ],
     "fig": [
      "db-null-logic"
     ],
     "figAt": {
      "db-null-logic": 4
     },
     "figH": {
      "db-null-logic": "TRUE, FALSE, UNKNOWN: try every pair"
     }
    },
    {
     "h": "Nested queries: IN, ANY, SOME, ALL",
     "pts": [
      "A <b>nested query</b> is a complete select-from-where block within the WHERE clause of another query, which is called the <b>outer query</b>.",
      "<b>IN</b> compares a value v with a set (or multiset) of values V and is TRUE if v is one of the elements in V. <b>Q4A</b> (Query 4 of Lecture 6 with nested queries):<pre>SELECT DISTINCT Pnumber\nFROM PROJECT\nWHERE Pnumber IN\n  (SELECT Pnumber\n   FROM PROJECT, DEPARTMENT, EMPLOYEE\n   WHERE Dnum = Dnumber\n     AND Mgr_ssn = Ssn\n     AND Lname = 'Smith')\n OR Pnumber IN\n  (SELECT Pno\n   FROM WORKS_ON, EMPLOYEE\n   WHERE Essn = Ssn\n     AND Lname = 'Smith');</pre>Result: 1 and 2. The first nested query finds the projects where Smith is the manager, the second those where Smith is a worker.",
      "If a nested query returns a single attribute and a single tuple, the result is one (scalar) value and <code>=</code> may be used instead of IN. In general it returns a table.",
      "<b>An explicit set</b> may replace the nested query. <b>Query 17.</b> Retrieve the Social Security numbers of all employees who work on project numbers 1, 2, or 3:<pre>SELECT DISTINCT Essn\nFROM WORKS_ON\nWHERE Pno IN (1, 2, 3);</pre>Result:<pre>Essn\n123456789\n333445555\n453453453\n666884444</pre>",
      "<b>Tuples of values</b> can be compared by putting them in parentheses. All employees who work the same (project, hours) combination on some project that John Smith works on:<pre>SELECT DISTINCT Essn\nFROM WORKS_ON\nWHERE (Pno, Hours) IN\n  (SELECT Pno, Hours\n   FROM WORKS_ON\n   WHERE Essn = '123456789');</pre>Result: only 123456789, Smith himself. (SQL Server does not accept this form. ‡)",
      "<b>= ANY</b> (or <b>= SOME</b>, the same meaning) is TRUE if v equals some value in V: it is equivalent to IN. ANY also combines with &gt;, &gt;=, &lt;, &lt;= and &lt;&gt;.",
      "<b>v &gt; ALL V</b> is TRUE if v is greater than all the values in V. Names of employees whose salary is greater than the salary of all the employees in department 5:<pre>SELECT Lname, Fname\nFROM EMPLOYEE\nWHERE Salary &gt; ALL\n  (SELECT Salary\n   FROM EMPLOYEE\n   WHERE Dno = 5);</pre>Result: Wallace (43000) and Borg (55000), because the largest salary of department 5 is 40000. The same query can use MAX: <code>Salary &gt; (SELECT MAX(Salary) ...)</code>, and that is the form that was run."
     ],
     "fig": [
      "db-any-all"
     ],
     "figAt": {
      "db-any-all": 6
     },
     "figH": {
      "db-any-all": "Compare a value with a whole set"
     }
    },
    {
     "h": "Correlated nested queries",
     "pts": [
      "<b>Scope rule:</b> an unqualified attribute refers to the relation declared in the <b>innermost</b> nested query. To mean the outer relation, use its alias. It is like the scope of variables in nested functions. Using aliases for all tables avoids errors.",
      "<b>Correlated:</b> when a condition in the WHERE clause of a nested query references some attribute of a relation declared in the outer query. Then the nested query is evaluated <b>once for each tuple of the outer query</b>.",
      "<b>Query 16.</b> Retrieve the name of each employee who has a dependent with the same first name and the same sex as the employee:<pre>SELECT E.Fname, E.Lname\nFROM EMPLOYEE AS E\nWHERE E.Ssn IN\n  (SELECT Essn\n   FROM DEPENDENT AS D\n   WHERE E.Fname = D.Dependent_name\n     AND E.Sex = D.Sex);</pre>E.Sex must be qualified because DEPENDENT also has Sex. In our state the result is empty: no dependent has the first name of his or her employee.",
      "A query written with nested blocks and = or IN can always be written as <b>a single block</b>. <b>Q16A:</b><pre>SELECT E.Fname, E.Lname\nFROM EMPLOYEE AS E, DEPENDENT AS D\nWHERE E.Ssn = D.Essn\n  AND E.Sex = D.Sex\n  AND E.Fname = D.Dependent_name;</pre>"
     ]
    },
    {
     "h": "EXISTS, NOT EXISTS and UNIQUE",
     "pts": [
      "<b>EXISTS(Q)</b> returns TRUE if there is <b>at least one tuple</b> in the result of the nested query Q, and FALSE otherwise. <b>NOT EXISTS(Q)</b> returns TRUE if there are <b>no tuples</b> in it. They are usually used with a correlated nested query.",
      "<b>Q16B</b>, Query 16 with EXISTS:<pre>SELECT E.Fname, E.Lname\nFROM EMPLOYEE AS E\nWHERE EXISTS\n  (SELECT *\n   FROM DEPENDENT AS D\n   WHERE E.Ssn = D.Essn\n     AND E.Sex = D.Sex\n     AND E.Fname = D.Dependent_name);</pre>",
      "<b>Query 6.</b> Retrieve the names of employees who have no dependents:<pre>SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE NOT EXISTS\n  (SELECT *\n   FROM DEPENDENT\n   WHERE Ssn = Essn);</pre>Result:<pre>Fname   Lname\nAlicia  Zelaya\nRamesh  Narayan\nJoyce   English\nAhmad   Jabbar\nJames   Borg</pre>",
      "<b>Query 7.</b> List the names of managers who have at least one dependent:<pre>SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE EXISTS\n  (SELECT * FROM DEPENDENT\n   WHERE Ssn = Essn)\n AND EXISTS\n  (SELECT * FROM DEPARTMENT\n   WHERE Ssn = Mgr_ssn);</pre>Result:<pre>Fname     Lname\nFranklin  Wong\nJennifer  Wallace</pre>Borg is a manager too, but he has no dependents.",
      "<b>Query 3.</b> Retrieve the name of each employee who works on <b>all</b> the projects controlled by department number 5. <b>Q3A</b> uses (S2 EXCEPT S1) and checks that it is empty:<pre>SELECT Fname, Lname\nFROM EMPLOYEE\nWHERE NOT EXISTS\n  ( (SELECT Pnumber\n     FROM PROJECT\n     WHERE Dnum = 5)\n    EXCEPT\n    (SELECT Pno\n     FROM WORKS_ON\n     WHERE Ssn = Essn) );</pre>S2 = all projects of department 5; S1 = the projects of this employee. If nothing remains, the employee works on all of them. Result here: no rows (nobody works on 1, 2 and 3 together). With <code>Dnum = 4</code> the result is Zelaya and Jabbar.",
      "<b>Q3B</b>, the same with two levels of NOT EXISTS: select each employee such that <b>there does not exist</b> a project controlled by department 5 that the employee <b>does not</b> work on:<pre>SELECT Lname, Fname\nFROM EMPLOYEE\nWHERE NOT EXISTS\n (SELECT *\n  FROM WORKS_ON B\n  WHERE B.Pno IN\n     (SELECT Pnumber FROM PROJECT\n      WHERE Dnum = 5)\n   AND NOT EXISTS\n     (SELECT * FROM WORKS_ON C\n      WHERE C.Essn = Ssn\n        AND C.Pno = B.Pno) );</pre>It looks for the projects in WORKS_ON, so a project on which nobody works is overlooked; Q3A does not have this problem. ‡",
      "<b>UNIQUE(Q)</b> returns TRUE if there are <b>no duplicate tuples</b> in the result of Q; otherwise FALSE. It tests whether the result is a set or a multiset. (Most systems do not implement it. ‡)"
     ],
     "fig": [
      "db-correlated"
     ],
     "figAt": {
      "db-correlated": 2
     },
     "figH": {
      "db-correlated": "The nested query runs again for every employee"
     }
    },
    {
     "h": "Joined tables: JOIN, NATURAL JOIN, outer joins",
     "pts": [
      "A <b>joined table</b> is a table resulting from a join operation, written in the <b>FROM</b> clause. The join condition goes after <code>ON</code>, so it is not mixed with the selection conditions in WHERE. <b>Q1A</b> of Chapter 5 (Query 1 again):<pre>SELECT Fname, Lname, Address\nFROM (EMPLOYEE JOIN DEPARTMENT\n      ON Dno = Dnumber)\nWHERE Dname = 'Research';</pre>The same 4 employees as in Lecture 6.",
      "<b>INNER JOIN</b> (the same as JOIN, the default type): a tuple is included in the result only if a matching tuple exists in the other relation.",
      "<b>NATURAL JOIN:</b> no join condition is written; an implicit equality condition is created for each pair of attributes <b>with the same name</b>, and each such pair appears only once in the result. If the names differ, rename first (<b>Q1B</b>):<pre>SELECT Fname, Lname, Address\nFROM (EMPLOYEE NATURAL JOIN\n      (DEPARTMENT AS DEPT\n       (Dname, Dno, Mssn, Msdate)))\nWHERE Dname = 'Research';</pre>",
      "<b>LEFT OUTER JOIN:</b> every tuple in the <b>left</b> table must appear in the result; if it has no matching tuple, it is padded with NULL values for the attributes of the right table. <b>Q8B</b>, all employees with their supervisors, even those with none:<pre>SELECT E.Lname AS Employee_name,\n       S.Lname AS Supervisor_name\nFROM (EMPLOYEE AS E\n      LEFT OUTER JOIN EMPLOYEE AS S\n      ON E.Super_ssn = S.Ssn);</pre>Result:<pre>Employee_name  Supervisor_name\nSmith          Wong\nWong           Borg\nZelaya         Wallace\nWallace        Borg\nNarayan        Wong\nEnglish        Wong\nJabbar         Wallace\nBorg           NULL</pre>",
      "<b>RIGHT OUTER JOIN:</b> every tuple in the right table must appear, padded with NULL for the left. <b>FULL OUTER JOIN:</b> every tuple of both tables appears. The word OUTER may be omitted. NATURAL can be put before them (NATURAL LEFT OUTER JOIN).",
      "<b>CROSS JOIN</b> specifies the Cartesian product: all possible tuple combinations. Use it only with the utmost care.",
      "<b>Multiway join:</b> one of the tables in a join may itself be a joined table. <b>Q2A:</b><pre>SELECT Pnumber, Dnum, Lname,\n       Address, Bdate\nFROM ((PROJECT JOIN DEPARTMENT\n       ON Dnum = Dnumber)\n       JOIN EMPLOYEE\n       ON Mgr_ssn = Ssn)\nWHERE Plocation = 'Stafford';</pre>",
      "Older systems wrote outer joins with special comparison operators in WHERE: the book gives += (left), =+ (right) and +=+ (full), and says this syntax is available in Oracle. Oracle's own old sign is (+). ‡"
     ],
     "fig": [
      "db-outer-join"
     ],
     "figAt": {
      "db-outer-join": 4
     },
     "figH": {
      "db-outer-join": "INNER, LEFT, RIGHT, FULL on the same tables"
     }
    },
    {
     "h": "Aggregate functions: COUNT, SUM, MAX, MIN, AVG",
     "table": [
      [
       "Function",
       "Returns"
      ],
      [
       "COUNT",
       "the number of tuples or values"
      ],
      [
       "SUM",
       "the sum of numeric values"
      ],
      [
       "MAX",
       "the maximum value (also for non-numeric values that have an order)"
      ],
      [
       "MIN",
       "the minimum value (also for non-numeric values that have an order)"
      ],
      [
       "AVG",
       "the average (mean) of numeric values"
      ]
     ],
     "pts": [
      "<b>Aggregate functions summarize information from multiple tuples into a single-tuple summary.</b> The built-in ones are the five in the table. They can be used in the SELECT clause or in a HAVING clause.",
      "<b>Query 19.</b> Find the sum of the salaries of all employees, the maximum salary, the minimum salary, and the average salary:<pre>SELECT SUM(Salary), MAX(Salary),\n       MIN(Salary), AVG(Salary)\nFROM EMPLOYEE;</pre>One row: 281000, 55000, 25000, 35125.",
      "<b>Query 20.</b> The same for the 'Research' department. WHERE restricts the tuples before the functions are applied:<pre>SELECT SUM(Salary), MAX(Salary),\n       MIN(Salary), AVG(Salary)\nFROM (EMPLOYEE JOIN DEPARTMENT\n      ON Dno = Dnumber)\nWHERE Dname = 'Research';</pre>One row: 133000, 40000, 25000, 33250.",
      "<b>COUNT(*)</b> returns the number of rows. <b>Q21:</b> <code>SELECT COUNT(*) FROM EMPLOYEE;</code> gives 8. <b>Q22:</b> the number of employees in Research, with <code>WHERE Dno = Dnumber AND Dname = 'Research'</code>, gives 4.",
      "<b>Query 23.</b> Count the number of distinct salary values: <code>SELECT COUNT(DISTINCT Salary) FROM EMPLOYEE;</code> gives 6. <code>COUNT(Salary)</code> does not eliminate duplicates and gives 8.",
      "<b>NULL values are discarded</b> when an aggregate function is applied to a particular column. In WORKS_ON, <code>COUNT(*)</code> gives 16 but <code>COUNT(Hours)</code> gives 15, because Borg's Hours is NULL.",
      "<b>Query 5.</b> The names of all employees who have two or more dependents, with an aggregate in a correlated nested query:<pre>SELECT Lname, Fname\nFROM EMPLOYEE\nWHERE (SELECT COUNT(*)\n       FROM DEPENDENT\n       WHERE Ssn = Essn) &gt;= 2;</pre>Result:<pre>Lname  Fname\nSmith  John\nWong   Franklin</pre>"
     ]
    },
    {
     "h": "Grouping: GROUP BY and HAVING",
     "pts": [
      "<b>GROUP BY</b> partitions the relation into nonoverlapping groups; each group has the same value of the <b>grouping attribute(s)</b>. The aggregate function is then applied to each group independently.",
      "<b>Query 24.</b> For each department, retrieve the department number, the number of employees in the department, and their average salary:<pre>SELECT Dno, COUNT(*), AVG(Salary)\nFROM EMPLOYEE\nGROUP BY Dno;</pre>Result:<pre>Dno  COUNT(*)  AVG(Salary)\n1    1         55000\n4    3         31000\n5    4         33250</pre>The words <b>\"for each\"</b> in a question point to GROUP BY.",
      "The grouping attributes should also appear in the SELECT clause. The SELECT clause includes <b>only grouping attributes and aggregate functions</b>. If the grouping attribute has NULLs, a separate group is created for them.",
      "<b>Query 25.</b> For each project, retrieve the project number, the project name, and the number of employees who work on that project:<pre>SELECT Pnumber, Pname, COUNT(*)\nFROM PROJECT, WORKS_ON\nWHERE Pnumber = Pno\nGROUP BY Pnumber, Pname;</pre>The grouping happens <b>after</b> joining. Counts: ProductX 2, ProductY 3, ProductZ 2, Computerization 3, Reorganization 3, Newbenefits 3.",
      "<b>HAVING</b> gives a condition on the groups: only the groups that satisfy it are retrieved. <b>Query 26.</b> For each project on which more than two employees work, retrieve the number, the name and the number of employees:<pre>SELECT Pnumber, Pname, COUNT(*)\nFROM PROJECT, WORKS_ON\nWHERE Pnumber = Pno\nGROUP BY Pnumber, Pname\nHAVING COUNT(*) &gt; 2;</pre>Result:<pre>Pnumber  Pname            COUNT(*)\n2        ProductY         3\n10       Computerization  3\n20       Reorganization   3\n30       Newbenefits      3</pre>",
      "<b>Query 27.</b> For each project, the number, the name, and the number of employees <b>from department 5</b> who work on it:<pre>SELECT Pnumber, Pname, COUNT(*)\nFROM PROJECT, WORKS_ON, EMPLOYEE\nWHERE Pnumber = Pno\n  AND Ssn = Essn AND Dno = 5\nGROUP BY Pnumber, Pname;</pre>Counts: ProductX 2, ProductY 3, ProductZ 2, Computerization 1, Reorganization 1. Newbenefits has no employee of department 5, so it has no group."
     ],
     "fig": [
      "db-group-piles"
     ],
     "figAt": {
      "db-group-piles": 4
     },
     "figH": {
      "db-group-piles": "GROUP BY makes piles, HAVING chooses piles"
     }
    },
    {
     "h": "WHERE or HAVING, and the order of the clauses",
     "pts": [
      "<b>WHERE is executed first</b>, to select individual tuples or joined tuples. <b>HAVING is applied later</b>, to select individual groups of tuples.",
      "<b>The classic mistake.</b> Wanted: the number of employees who earn more than $40,000 in each department, but only for departments with more than five employees. This query is <b>incorrect</b>:<pre>SELECT Dname, COUNT(*)\nFROM DEPARTMENT, EMPLOYEE\nWHERE Dnumber = Dno\n  AND Salary &gt; 40000\nGROUP BY Dname\nHAVING COUNT(*) &gt; 5;</pre>WHERE has already removed the employees who earn 40000 or less, so HAVING counts only the well-paid ones: it finds departments with more than five employees <b>who each earn more than $40,000</b>.",
      "<b>Query 28</b>, correct: count the size of the department in a nested query:<pre>SELECT Dnumber, COUNT(*)\nFROM DEPARTMENT, EMPLOYEE\nWHERE Dnumber = Dno\n  AND Salary &gt; 40000\n  AND Dno IN\n    (SELECT Dno\n     FROM EMPLOYEE\n     GROUP BY Dno\n     HAVING COUNT(*) &gt; 5)\nGROUP BY Dnumber;</pre>The book prints it without <code>Dno IN</code> before the nested query and without the last GROUP BY; both are needed. ‡",
      "On our small state use \"more than two employees\" in place of five: the correct query gives department 4 with 1 employee (Wallace, 43000); the incorrect one gives no rows.",
      "<b>Order of writing.</b> SELECT and FROM are always there; the rest are optional: ‡<pre>SELECT   &lt;attribute and function list&gt;\nFROM     &lt;table list&gt;\nWHERE    &lt;condition&gt;\nGROUP BY &lt;grouping attributes&gt;\nHAVING   &lt;group condition&gt;\nORDER BY &lt;attribute list&gt;;</pre>",
      "Example with all six:<pre>SELECT Dno, COUNT(*)\nFROM EMPLOYEE\nWHERE Salary &gt; 25000\nGROUP BY Dno\nHAVING COUNT(*) &gt; 1\nORDER BY Dno;</pre>Result:<pre>Dno  COUNT(*)\n5    3</pre>WHERE leaves Smith, Wong, Narayan, Wallace and Borg; the groups are 5 (3 rows), 4 (1 row) and 1 (1 row); HAVING keeps only the group with more than one row."
     ],
     "fig": [
      "db-clause-order"
     ],
     "figAt": {
      "db-clause-order": 5
     },
     "figH": {
      "db-clause-order": "Which clause sees which rows?"
     }
    },
    {
     "h": "Assertions and triggers",
     "pts": [
      "<b>CREATE ASSERTION</b> specifies a <b>general constraint</b> that does not fit the built-in ones (primary and unique keys, entity integrity, referential integrity). It has a constraint name, the keyword CHECK and a condition that must hold true on every database state.",
      "Example: the salary of an employee must not be greater than the salary of the manager of the department that the employee works for.<pre>CREATE ASSERTION SALARY_CONSTRAINT\nCHECK ( NOT EXISTS\n  (SELECT *\n   FROM EMPLOYEE E, EMPLOYEE M,\n        DEPARTMENT D\n   WHERE E.Salary &gt; M.Salary\n     AND E.Dno = D.Dnumber\n     AND D.Mgr_ssn = M.Ssn) );</pre>",
      "<b>Technique:</b> write a query that selects the tuples that <b>violate</b> the condition and put it inside NOT EXISTS. If its result is not empty, the assertion is violated. In our state the inner query returns no rows, so the constraint is satisfied.",
      "<b>CHECK or ASSERTION?</b> CHECK on attributes, domains and tuples is checked only when tuples are inserted or updated, so it is more efficient. Use CREATE ASSERTION only where CHECK is not possible. (SQL Server and MySQL do not support CREATE ASSERTION. ‡)",
      "<b>CREATE TRIGGER</b> specifies an <b>action the DBMS performs automatically when certain events occur and certain conditions are satisfied</b>. Databases with such rules are called active databases. Example R5 (Oracle syntax): inform the supervisor when an employee's salary is greater than the supervisor's.<pre>CREATE TRIGGER SALARY_VIOLATION\nBEFORE INSERT OR UPDATE OF\n  Salary, Supervisor_ssn\n  ON EMPLOYEE\nFOR EACH ROW\nWHEN ( NEW.Salary &gt;\n  (SELECT Salary FROM EMPLOYEE\n   WHERE Ssn = NEW.Supervisor_ssn) )\n  INFORM_SUPERVISOR(\n    NEW.Supervisor_ssn, NEW.Ssn);</pre>(The column is called Super_ssn in the COMPANY tables. This example was not run. ‡)",
      "<b>A typical trigger has three components:</b><br>(1) <b>The event(s):</b> usually database update operations; here inserting an employee, changing a salary, or changing a supervisor. <b>BEFORE</b> runs the trigger before the triggering operation, <b>AFTER</b> runs it after.<br>(2) <b>The condition</b> (WHEN clause, optional): the action is executed only if it evaluates to true; with no condition the action is always executed.<br>(3) <b>The action:</b> usually a sequence of SQL statements, but it could be a database transaction or an external program; here the stored procedure INFORM_SUPERVISOR."
     ]
    },
    {
     "h": "Views: concept and creation",
     "pts": [
      "<b>A view is a single table that is derived from other tables</b>, which can be base tables or previously defined views. It is a <b>virtual table</b>: it does not necessarily exist in physical form, while the tuples of base tables are always physically stored.",
      "<b>CREATE VIEW</b> needs a view name, an optional list of attribute names, and a query. The tables in the query are the <b>defining tables</b>. <b>V1:</b><pre>CREATE VIEW WORKS_ON1\nAS SELECT Fname, Lname, Pname, Hours\n   FROM EMPLOYEE, PROJECT, WORKS_ON\n   WHERE Ssn = Essn AND Pno = Pnumber;</pre>No names are given, so the view takes them from the defining tables.",
      "<b>V2</b> gives new names, one for each item of the SELECT clause. They are needed because COUNT and SUM are functions:<pre>CREATE VIEW DEPT_INFO\n  (Dept_name, No_of_emps, Total_sal)\nAS SELECT Dname, COUNT(*), SUM(Salary)\n   FROM DEPARTMENT, EMPLOYEE\n   WHERE Dnumber = Dno\n   GROUP BY Dname;</pre>Result:<pre>Dept_name       No_of_emps  Total_sal\nAdministration  3           93000\nHeadquarters    1           55000\nResearch        4           133000</pre>",
      "<b>Query a view exactly like a table.</b> <b>QV1</b>, the employees who work on ProductX:<pre>SELECT Fname, Lname\nFROM WORKS_ON1\nWHERE Pname = 'ProductX';</pre>Result:<pre>Fname  Lname\nJohn   Smith\nJoyce  English</pre>On the base tables this query would need two joins.",
      "<b>Advantages:</b> it simplifies the specification of certain queries, and it is a <b>security and authorization mechanism</b> (Lecture 9: a user sees only the view).",
      "<b>A view is always up to date.</b> If the base tables change, the view must reflect the change; that is the responsibility of the DBMS, not the user. After a 10 percent raise in department 5, Total_sal of Research becomes 146300 by itself.",
      "<b>DROP VIEW</b> removes a view: <code>DROP VIEW WORKS_ON1;</code> The base tables are not affected."
     ],
     "fig": [
      "db-view-window"
     ],
     "figAt": {
      "db-view-window": 5
     },
     "figH": {
      "db-view-window": "A view is a window, a copy is a photo"
     }
    },
    {
     "h": "How views are implemented and updated",
     "pts": [
      "<b>Two strategies to implement a view.</b> <b>Query modification:</b> the DBMS transforms the query on the view into a query on the base tables. QV1 becomes:<pre>SELECT Fname, Lname\nFROM EMPLOYEE, PROJECT, WORKS_ON\nWHERE Ssn = Essn AND Pno = Pnumber\n  AND Pname = 'ProductX';</pre>Disadvantage: inefficient for views defined by complex, time-consuming queries, especially if several queries use the view in a short time.",
      "<b>View materialization:</b> physically create a temporary view table when the view is first queried, and keep it for the next queries. It needs an efficient way to keep the table up to date, called <b>incremental update</b>. If the view is not queried for some time, the table may be removed and recomputed later.",
      "<b>Querying a view has no limitations; updating it does.</b> An update on a view defined on a <b>single table without any aggregate functions</b> can be mapped to an update on the base table under certain conditions.",
      "<b>With joins it can be ambiguous.</b> <b>UV1:</b> change Pname of John Smith from ProductX to ProductY in WORKS_ON1.<pre>UPDATE WORKS_ON1\nSET Pname = 'ProductY'\nWHERE Lname = 'Smith'\n  AND Fname = 'John'\n  AND Pname = 'ProductX';</pre>The DBMS has two ways to do it, (a) and (b).",
      "<b>(a)</b> Relate Smith to the ProductY project instead of ProductX, the most likely intention:<pre>UPDATE WORKS_ON\nSET Pno = (SELECT Pnumber\n           FROM PROJECT\n           WHERE Pname = 'ProductY')\nWHERE Essn IN\n      (SELECT Ssn FROM EMPLOYEE\n       WHERE Lname = 'Smith'\n         AND Fname = 'John')\n  AND Pno = (SELECT Pnumber\n             FROM PROJECT\n             WHERE Pname = 'ProductX');</pre><b>(b)</b> Rename the project itself:<pre>UPDATE PROJECT\nSET Pname = 'ProductY'\nWHERE Pname = 'ProductX';</pre>(b) has a side effect: it changes all the view tuples with ProductX, so English is affected too. (In our state both would be refused: (a) because Smith already has a row for ProductY and (Essn, Pno) is the key, (b) because Pname is UNIQUE and ProductY already exists. The example only shows the idea. ‡)",
      "<b>Some view updates make no sense.</b> <b>UV2</b> sets Total_sal = 100000 for Research in DEPT_INFO, but Total_sal is a SUM: many different changes of the salaries could give it. (The book writes <code>WHERE Dname = 'Research'</code>; the column of the view is Dept_name. ‡)",
      "<b>Rule:</b> a view update is feasible when <b>only one possible update on the base relations</b> can accomplish the desired effect on the view."
     ]
    }
   ],
   "cards": [
    [
     "Three interpretations of NULL",
     "1. Unknown value.\n2. Unavailable or withheld value.\n3. Not applicable attribute.\nSQL does not distinguish between them."
    ],
    [
     "Three-valued logic: AND, OR, NOT with UNKNOWN",
     "TRUE AND UNKNOWN = UNKNOWN; FALSE AND UNKNOWN = FALSE\nTRUE OR UNKNOWN = TRUE; FALSE OR UNKNOWN = UNKNOWN\nNOT UNKNOWN = UNKNOWN"
    ],
    [
     "How do you test whether an attribute is NULL?",
     "WHERE Super_ssn IS NULL, or IS NOT NULL. Never = NULL, because that comparison is UNKNOWN."
    ],
    [
     "Nested query and outer query",
     "Nested query: a complete select-from-where block within the WHERE clause of another query.\nOuter query: that other query."
    ],
    [
     "Correlated nested query",
     "A nested query whose condition references an attribute of a relation declared in the outer query. It is evaluated once for each tuple of the outer query."
    ],
    [
     "v = ANY V, v > ALL V",
     "= ANY (or = SOME): v equals some value in V, equivalent to IN.\n> ALL: v is greater than all the values in V."
    ],
    [
     "EXISTS(Q) and NOT EXISTS(Q)",
     "EXISTS: TRUE if the result of Q has at least one tuple.\nNOT EXISTS: TRUE if the result of Q has no tuples."
    ],
    [
     "UNIQUE(Q)",
     "TRUE if there are no duplicate tuples in the result of Q; otherwise FALSE."
    ],
    [
     "INNER JOIN and NATURAL JOIN",
     "INNER JOIN (= JOIN): only pairs of tuples that match the join condition.\nNATURAL JOIN: no condition is written; it joins on the attributes with the same name, each kept once."
    ],
    [
     "LEFT, RIGHT and FULL OUTER JOIN",
     "LEFT: every tuple of the left table appears.\nRIGHT: every tuple of the right table appears.\nFULL: every tuple of both tables appears.\nMissing matches are padded with NULL."
    ],
    [
     "The five aggregate functions",
     "COUNT, SUM, MAX, MIN, AVG.\nThey summarize many tuples into one value."
    ],
    [
     "COUNT(*), COUNT(col), COUNT(DISTINCT col)",
     "COUNT(*): number of rows.\nCOUNT(col): values that are not NULL, duplicates counted.\nCOUNT(DISTINCT col): different values that are not NULL."
    ],
    [
     "GROUP BY",
     "Partitions the tuples into nonoverlapping groups with the same value of the grouping attributes, and applies the functions to each group."
    ],
    [
     "WHERE compared with HAVING",
     "WHERE is executed first and selects individual tuples.\nHAVING is applied later and selects whole groups."
    ],
    [
     "Assertion",
     "CREATE ASSERTION name CHECK (condition): a general constraint that must hold on every database state."
    ],
    [
     "The three components of a trigger",
     "1. The event(s), with BEFORE or AFTER.\n2. The condition (WHEN), optional.\n3. The action to be taken."
    ],
    [
     "View",
     "A single table derived from other tables (base tables or other views). It is a virtual table: it does not necessarily exist in physical form."
    ],
    [
     "Two strategies for implementing views",
     "Query modification: transform the query on the view into a query on the base tables.\nView materialization: physically create a temporary view table and keep it up to date."
    ]
   ],
   "qa": [
    [
     "What is a view? Give its advantages, the statement that creates it, and say when it can be updated.",
     "A view is a single table that is derived from other tables. It is a virtual table: its tuples are not necessarily stored, unlike those of base tables.\n\nCREATE VIEW WORKS_ON1\nAS SELECT Fname, Lname, Pname, Hours\n   FROM EMPLOYEE, PROJECT, WORKS_ON\n   WHERE Ssn = Essn AND Pno = Pnumber;\n\nAdvantages: it simplifies certain queries (one table in place of two joins), it is a security and authorization mechanism, and it is always up to date.\nUpdating: a view on a single table without aggregate functions can usually be updated. A view with joins is ambiguous, and a value computed by a function such as SUM cannot be updated sensibly. The rule: only when one possible update on the base relations gives the desired effect."
    ],
    [
     "Explain the difference between WHERE and HAVING with an example.",
     "WHERE is executed first and selects individual tuples. HAVING is applied after grouping and selects whole groups; it is used with GROUP BY.\n\nSELECT Dno, COUNT(*)\nFROM EMPLOYEE\nWHERE Salary > 25000\nGROUP BY Dno\nHAVING COUNT(*) > 1;\n\nOn the COMPANY state WHERE leaves 5 employees, GROUP BY makes three groups (5, 4, 1) and HAVING keeps only department 5, with 3 employees."
    ],
    [
     "On Student(snum, sname, major, level, age), Class(name, meets_at, room, fid), Enrolled(snum, cname), Faculty(fid, fname, deptid): (1) find the names of all Juniors (level = JR) who are enrolled in a class taught by I. Teach; (2) find the age of the oldest student who is either a History major or enrolled in a course taught by I. Teach.",
     "(1)\nSELECT DISTINCT S.sname\nFROM Student S, Class C, Enrolled E, Faculty F\nWHERE S.snum = E.snum AND E.cname = C.name\n  AND C.fid = F.fid\n  AND F.fname = 'I. Teach' AND S.level = 'JR';\nFour tables, three join conditions. DISTINCT, because the exercise wants no duplicates.\n\n(2)\nSELECT MAX(S.age)\nFROM Student S\nWHERE S.major = 'History'\n   OR S.snum IN\n     (SELECT E.snum\n      FROM Class C, Enrolled E, Faculty F\n      WHERE E.cname = C.name AND C.fid = F.fid\n        AND F.fname = 'I. Teach');",
     "Book exercise 5.6 (1, 2)"
    ],
    [
     "On Student(snum, sname, major, level, age), Class(name, meets_at, room, fid), Enrolled(snum, cname), Faculty(fid, fname, deptid): (3) find the names of all classes that either meet in room R128 or have five or more students enrolled; (5) find the names of all students who are enrolled in two classes that meet at the same time.",
     "(3)\nSELECT C.name\nFROM Class C\nWHERE C.room = 'R128'\n   OR C.name IN\n     (SELECT E.cname\n      FROM Enrolled E\n      GROUP BY E.cname\n      HAVING COUNT(*) >= 5);\n\n(5)\nSELECT DISTINCT S.sname\nFROM Student S\nWHERE S.snum IN\n  (SELECT E1.snum\n   FROM Enrolled E1, Enrolled E2,\n        Class C1, Class C2\n   WHERE E1.snum = E2.snum\n     AND E1.cname <> E2.cname\n     AND E1.cname = C1.name\n     AND E2.cname = C2.name\n     AND C1.meets_at = C2.meets_at);\nEnrolled and Class are each used twice: two different classes of the same student with the same time.",
     "Book exercise 5.6 (3, 5)"
    ],
    [
     "On Student(snum, sname, major, level, age), Class(name, meets_at, room, fid), Enrolled(snum, cname), Faculty(fid, fname, deptid): (6) find the names of faculty members who teach in every room in which some class is taught; (7) find the names of faculty members for whom the combined enrollment of the courses that they teach is less than five.",
     "(6)\nSELECT DISTINCT F.fname\nFROM Faculty F\nWHERE NOT EXISTS\n  (SELECT C.room FROM Class C\n   EXCEPT\n   SELECT C1.room FROM Class C1\n   WHERE C1.fid = F.fid);\nAll rooms EXCEPT the rooms of this faculty member: if nothing remains, he or she teaches in every room.\n\n(7)\nSELECT DISTINCT F.fname\nFROM Faculty F\nWHERE (SELECT COUNT(*)\n       FROM Class C, Enrolled E\n       WHERE C.name = E.cname\n         AND C.fid = F.fid) < 5;\nA faculty member with no students gets 0, which is less than five.",
     "Book exercise 5.6 (6, 7)"
    ],
    [
     "On Student(snum, sname, major, level, age), Class(name, meets_at, room, fid), Enrolled(snum, cname), Faculty(fid, fname, deptid): (8) for each level, print the level and the average age of students for that level; (9) the same for all levels except JR.",
     "(8)\nSELECT S.level, AVG(S.age)\nFROM Student S\nGROUP BY S.level;\n\n(9)\nSELECT S.level, AVG(S.age)\nFROM Student S\nWHERE S.level <> 'JR'\nGROUP BY S.level;\nThe condition is on single students, so it belongs in WHERE. HAVING S.level <> 'JR' gives the same result here, because level is the grouping attribute.",
     "Book exercise 5.6 (8, 9)"
    ],
    [
     "On Student(snum, sname, major, level, age), Class(name, meets_at, room, fid), Enrolled(snum, cname), Faculty(fid, fname, deptid): (10) for each faculty member that has taught classes only in room R128, print the faculty member's name and the total number of classes she or he has taught.",
     "SELECT F.fname, COUNT(*) AS total\nFROM Faculty F, Class C\nWHERE F.fid = C.fid\n  AND NOT EXISTS\n    (SELECT * FROM Class C1\n     WHERE C1.fid = F.fid\n       AND C1.room <> 'R128')\nGROUP BY F.fid, F.fname;\nNOT EXISTS removes everybody who has a class in another room. Grouping by fid keeps two people with the same name apart.",
     "Book exercise 5.6 (10)"
    ],
    [
     "On Student(snum, sname, major, level, age), Class(name, meets_at, room, fid), Enrolled(snum, cname), Faculty(fid, fname, deptid): (10, printed twice) find the names of students enrolled in the maximum number of classes; (11) find the names of students not enrolled in any class.",
     "(10)\nSELECT DISTINCT S.sname\nFROM Student S\nWHERE S.snum IN\n  (SELECT E.snum\n   FROM Enrolled E\n   GROUP BY E.snum\n   HAVING COUNT(*) >= ALL\n     (SELECT COUNT(*) FROM Enrolled E2\n      GROUP BY E2.snum));\n>= ALL means that no other student has a larger count.\n\n(11)\nSELECT DISTINCT S.sname\nFROM Student S\nWHERE S.snum NOT IN\n  (SELECT E.snum FROM Enrolled E);",
     "Book exercise 5.6 (10, 11)"
    ],
    [
     "On Student(snum, sname, major, level, age), Class(name, meets_at, room, fid), Enrolled(snum, cname), Faculty(fid, fname, deptid): (12) for each age value that appears in Student, find the level value that appears most often.",
     "SELECT S.age, S.level\nFROM Student S\nGROUP BY S.age, S.level\nHAVING COUNT(*) >= ALL\n  (SELECT COUNT(*) FROM Student S1\n   WHERE S1.age = S.age\n   GROUP BY S1.level);\nThe groups are (age, level). A group is kept if its count is at least as large as the count of every level at the same age. If two levels tie, both are printed.",
     "Book exercise 5.6 (12)"
    ]
   ],
   "quiz": [
    {
     "q": "What is the value of (FALSE AND UNKNOWN)?",
     "o": [
      [
       "UNKNOWN",
       "This is the value of TRUE AND UNKNOWN; here one side is already FALSE."
      ],
      [
       "FALSE",
       "Correct. AND is FALSE as soon as one side is FALSE, whatever the other side is."
      ],
      [
       "TRUE",
       "AND is TRUE only when both sides are TRUE."
      ],
      [
       "NULL",
       "The logical values are TRUE, FALSE and UNKNOWN; NULL is a missing attribute value."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Which query retrieves the employees who do not have supervisors?",
     "o": [
      [
       "<code>SELECT Lname FROM EMPLOYEE WHERE Super_ssn = NULL;</code>",
       "The comparison with NULL is UNKNOWN for every tuple, so no row is selected."
      ],
      [
       "<code>SELECT Lname FROM EMPLOYEE WHERE Super_ssn = 0;</code>",
       "A missing value is NULL and not zero; no Super_ssn equals 0."
      ],
      [
       "<code>SELECT Lname FROM EMPLOYEE WHERE NOT EXISTS Super_ssn;</code>",
       "EXISTS is applied to a nested query and not to an attribute."
      ],
      [
       "<code>SELECT Lname FROM EMPLOYEE WHERE Super_ssn IS NULL;</code>",
       "Correct. IS is the operator that checks whether an attribute value is NULL; it finds Borg."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "On the COMPANY state, how many rows does the LEFT OUTER JOIN of employees with their supervisors (Q8B) return?",
     "o": [
      [
       "7",
       "This is the inner join, which loses Borg because he has no supervisor."
      ],
      [
       "1",
       "Only one row is padded with NULL, but all the matching rows appear too."
      ],
      [
       "8",
       "Correct. Every employee of the left table appears once; Borg has NULL as supervisor."
      ],
      [
       "64",
       "This is the cross join of 8 × 8 rows, without the ON condition."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "In WORKS_ON 16 rows are stored and one of them has Hours = NULL. What does <code>SELECT COUNT(*), COUNT(Hours) FROM WORKS_ON;</code> return?",
     "o": [
      [
       "16 and 15",
       "Correct. COUNT(*) counts rows, while COUNT(Hours) discards the NULL value."
      ],
      [
       "16 and 16",
       "NULL values are discarded when a function is applied to a column."
      ],
      [
       "15 and 15",
       "COUNT(*) counts the whole row even if one of its values is NULL."
      ],
      [
       "15 and 16",
       "The two are exchanged: the asterisk counts rows and the column skips NULL."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which departments does <code>SELECT Dno FROM EMPLOYEE GROUP BY Dno HAVING COUNT(*) &gt; 2;</code> return? Department 5 has 4 employees, 4 has 3, and 1 has 1.",
     "o": [
      [
       "5 only",
       "Department 4 has 3 employees, and 3 is greater than 2 as well."
      ],
      [
       "4 and 5",
       "Correct. Both groups have more than two tuples; the group of department 1 has one."
      ],
      [
       "1, 4 and 5",
       "HAVING removes the group of department 1, which has only one tuple."
      ],
      [
       "1 only",
       "This is the group that fails the condition, not the ones that satisfy it."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is a view?",
     "o": [
      [
       "A copy of a table made for backup",
       "A backup copy does not follow later changes, while a view is always up to date."
      ],
      [
       "A base table whose tuples are always stored",
       "This describes a base table; the view is virtual in contrast to it."
      ],
      [
       "A constraint that must hold on every state",
       "This describes an assertion, created with CREATE ASSERTION."
      ],
      [
       "A virtual table derived from other tables",
       "Correct. Its contents come from the defining tables, which may be base tables or other views."
      ]
     ],
     "a": 3
    },
    {
     "q": "A nested query is called correlated when",
     "o": [
      [
       "its condition uses an attribute of the outer query",
       "Correct. It must then be evaluated once for each tuple of the outer query."
      ],
      [
       "it returns exactly one value",
       "That is a scalar result, which allows = in place of IN; it says nothing about correlation."
      ],
      [
       "it is written after the keyword IN",
       "IN may be followed by a correlated or a non-correlated query."
      ],
      [
       "it uses the same table as the outer query",
       "The same table may appear in both without any reference from inside to outside."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which employees have a salary greater than the salary of all the employees in department 5 (30000, 40000, 38000, 25000)? The others earn: Zelaya 25000, Wallace 43000, Jabbar 25000, Borg 55000.",
     "o": [
      [
       "Borg only",
       "43000 is also greater than 40000, the largest salary of department 5."
      ],
      [
       "Wong, Wallace and Borg",
       "Wong is in department 5; 40000 is not greater than itself."
      ],
      [
       "Wallace and Borg",
       "Correct. Salary &gt; ALL means above the maximum of the list, which is 40000."
      ],
      [
       "Everybody who earns more than 25000",
       "This is &gt; ANY: greater than at least one value of the list."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "NOT EXISTS(Q) returns TRUE when the result of the nested query Q contains no tuples.",
     "o": [
      [
       "True",
       "Correct. EXISTS checks for at least one tuple and NOT EXISTS for an empty result."
      ],
      [
       "False",
       "The statement is the definition; with one or more tuples NOT EXISTS would be FALSE."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which join needs no written join condition because it matches attributes with the same name?",
     "o": [
      [
       "CROSS JOIN",
       "It has no condition, but it matches nothing: it gives all possible combinations."
      ],
      [
       "NATURAL JOIN",
       "Correct. An implicit equality is created for each pair of attributes with the same name."
      ],
      [
       "LEFT OUTER JOIN",
       "It keeps all tuples of the left table and normally needs an ON condition."
      ],
      [
       "INNER JOIN",
       "Only matching pairs are kept, and the condition is written after ON."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a trigger, which component decides whether the action is executed once the event has occurred?",
     "o": [
      [
       "The word BEFORE",
       "BEFORE only says that the trigger runs before the operation, not whether it acts."
      ],
      [
       "The trigger name",
       "The name is used later to remove or deactivate the trigger."
      ],
      [
       "The condition in the WHEN clause",
       "Correct. The action is executed only if the condition is true; without a condition it always runs."
      ],
      [
       "The stored procedure",
       "This is the action itself, for example INFORM_SUPERVISOR."
      ]
     ],
     "a": 2
    },
    {
     "q": "For each project, show the number of employees from department 5 who work on it. Where does the condition <code>Dno = 5</code> go?",
     "o": [
      [
       "In WHERE, before the grouping",
       "Correct. It restricts single tuples, so they must be removed before the groups are counted."
      ],
      [
       "In HAVING, after the grouping",
       "Dno is not a grouping attribute here; HAVING chooses whole groups of the project."
      ],
      [
       "In GROUP BY, next to Pnumber",
       "GROUP BY takes a list of attributes and not a condition."
      ],
      [
       "In SELECT, inside COUNT(*)",
       "COUNT(*) counts rows and cannot hold a condition on Dno."
      ]
     ],
     "a": 0
    }
   ]
  },
  {
   "n": 8,
   "title": "Chapters 5 and 6: Database Application Development (Java and JDBC)",
   "notes": [
    {
     "h": "Why we access a database from a program: ODBC and JDBC",
     "pts": [
      "Users can write SQL directly, but we often need the flexibility of a <b>general-purpose programming language</b> in addition to SQL, for example to give the database application a graphical user interface (GUI) or to integrate it with other applications.",
      "The application runs as a <b>separate process</b> that connects to the database. Once a <b>connection</b> is established, SQL commands can insert, delete, modify and retrieve data.",
      "<b>ODBC</b> = Open DataBase Connectivity. <b>JDBC</b> = Java DataBase Connectivity. Both let a program use the database in a standardized way through an <b>API</b> (Application Programming Interface).",
      "<b>JDBC</b> is a collection of Java classes and interfaces that enables database access from programs written in Java. They are in the package <code>java.sql</code>.",
      "<b>Driver:</b> a software program that translates the ODBC or JDBC calls into DBMS-specific calls. So one compiled program can access different DBMSs <b>without recompilation</b>: only the driver changes."
     ]
    },
    {
     "h": "JDBC architecture: four components",
     "pts": [
      "JDBC has <b>four architectural components</b>: <b>application, driver manager, driver, data source</b>. The table gives the job of each one.",
      "The <b>application</b> starts and ends the connection and submits the SQL. The <b>driver manager</b> loads the driver and passes the calls to the correct driver.",
      "The <b>driver</b> does the real talking: it connects to the data source, transmits the requests, and returns and translates results and error codes. The <b>data source</b> (here SQL Server) processes the SQL statements."
     ],
     "table": [
      [
       "Component",
       "What it does"
      ],
      [
       "Application",
       "Initiates and terminates connections; submits SQL statements"
      ],
      [
       "Driver manager",
       "Loads the JDBC driver"
      ],
      [
       "Driver",
       "Connects to the data source; transmits requests; returns/translates results and error codes"
      ],
      [
       "Data source",
       "Processes SQL statements"
      ]
     ],
     "fig": [
      "db-jdbcpath"
     ],
     "figAt": {
      "db-jdbcpath": 2
     },
     "figH": {
      "db-jdbcpath": "Follow one call through the four components, and what happens when it fails"
     }
    },
    {
     "h": "Three steps to submit a database query",
     "pts": [
      "The steps to submit a database query: <b>1. Load the JDBC driver. 2. Connect to the data source. 3. Execute SQL statements.</b>",
      "<b>Step 1:</b> all drivers are managed by the <code>DriverManager</code> class. The book loads a driver explicitly with <code>Class.forName(\"...\")</code>, which takes the name of the driver class.",
      "The code of the slides has no <code>Class.forName</code>, and it is correct: with JDBC 4 drivers such as sqljdbc4.jar, DriverManager finds the driver by itself when the jar is in the project ‡",
      "<b>Step 2:</b> <code>DriverManager.getConnection(url, username, password)</code> returns a <code>Connection</code> object.",
      "<b>Step 3:</b> make a <code>Statement</code> from the connection and execute the SQL text with it. At the end, close the connection."
     ]
    },
    {
     "h": "Before the code: the steps in SQL Server and NetBeans",
     "pts": [
      "<b>SQL Server, step 1:</b> open SQL Server Management Studio and connect by <b>SQL Server Authentication</b> (a login name and a password, in the example Ahmed and abas).",
      "<b>Step 2, create the database:</b> right-click Databases, choose New Database, enter the database name (example: <code>credit_db</code>) and click OK.",
      "<b>Step 3, create the tables</b> by either: right-click on <b>Tables</b>, select <b>New Table</b> and write the structure; <b>or</b> right-click on the <b>database name</b>, select <b>New Query</b>, write the CREATE TABLE code and press <b>Execute</b>.",
      "The table of the lecture example:<pre>create table Employee (\n  id varchar(5) primary key,\n  name varchar(50),\n  salary int );</pre>",
      "The last page of the document gives three more tables to practise with (they run as written). WORKS_ON is created last, because its foreign keys need the other two:<pre>CREATE TABLE EMPLOYEE (\n  Fname  VARCHAR(15)   NOT NULL,\n  Lname  VARCHAR(15)   NOT NULL,\n  Ssn    CHAR(9)       NOT NULL,\n  Salary DECIMAL(10,2),\n  PRIMARY KEY (Ssn));\nCREATE TABLE PROJECT (\n  Pname     VARCHAR(15) NOT NULL,\n  Pnumber   INT         NOT NULL,\n  Plocation VARCHAR(15),\n  PRIMARY KEY (Pnumber),\n  UNIQUE (Pname));\nCREATE TABLE WORKS_ON (\n  Essn  CHAR(9)      NOT NULL,\n  Pno   INT          NOT NULL,\n  Hours DECIMAL(3,1) NOT NULL,\n  PRIMARY KEY (Essn, Pno),\n  FOREIGN KEY (Essn)\n    REFERENCES EMPLOYEE(Ssn),\n  FOREIGN KEY (Pno)\n    REFERENCES PROJECT(Pnumber));</pre>",
      "<b>NetBeans, step 4:</b> File, New Project, Java, Next; write the project name (Company, or credit_proj), choose the path, press Finish.",
      "<b>Step 5:</b> right-click on <b>Libraries</b>, select <b>Add JAR/Folder</b> and choose the file <b>sqljdbc4.jar</b> (downloaded from the internet). This is the JDBC driver; without it the program cannot connect to the database.",
      "<b>Step 6:</b> right-click on the project, New, <b>Java Class</b>, name the new class (Sql, or NewSqlClass), press Finish. We get an empty class in which we write the functions (the connect function and the others), then we run it."
     ]
    },
    {
     "h": "The connection code (the exam question)",
     "pts": [
      "This is the code of the slides with a <code>main</code> added so that it runs alone. Learn it by heart: only <b>three values</b> change from exam to exam, the database name, the username and the password.",
      "<b>Imports:</b> <code>java.sql.Connection</code> and <code>java.sql.DriverManager</code>. If you also run statements, add <code>java.sql.Statement</code> and <code>java.sql.SQLException</code>.",
      "<code>public static Connection con;</code> is declared <b>outside</b> the function, so that the other functions and forms can use the same connection.",
      "<b>try / catch:</b> getConnection throws an exception if it fails (wrong password, server stopped, driver not added). Then the program prints \"ERROR Connection\". If it succeeds, it prints \"CONNECTED\".",
      "<b>Checked:</b> the program compiles. Without the driver jar it prints ERROR Connection, and the exception says \"No suitable driver found for jdbc:sqlserver://localhost;databaseName=Company\" ‡",
      "<b>In the exam</b> write the steps of the previous section first, then this code with the given names. Copy the values exactly: Java strings are case sensitive."
     ],
     "code": "import java.sql.Connection;\nimport java.sql.DriverManager;\n\npublic class Sql {\n  public static Connection con;\n\n  public static void ConnectToSQL() {\n    try {\n      String url =\n        \"jdbc:sqlserver://localhost;\"\n        + \"databaseName=Company\";\n      String username = \"ahmed\";\n      String password = \"abas\";\n      con = DriverManager.getConnection(\n              url, username, password);\n      System.out.println(\"CONNECTED\");\n    } catch (Exception e) {\n      System.out.println(\n          \"ERROR Connection\");\n    }\n  }\n\n  public static void main(\n      String[] args) {\n    ConnectToSQL();\n  }\n}",
     "fig": [
      "db-fixconn"
     ],
     "figAt": {
      "db-fixconn": 5
     },
     "figH": {
      "db-fixconn": "Tap the five wrong lines of the connection code"
     }
    },
    {
     "h": "The parts of the connection URL (Lab 4)",
     "pts": [
      "General form of a JDBC URL: <code>jdbc:&lt;subprotocol&gt;:&lt;otherParameters&gt;</code>. Another example from the slides, for Oracle: <code>jdbc:oracle:www.bookstore.com:3083</code>.",
      "The full URL of Lab 4:<pre>jdbc:sqlserver://localhost:1433;\ndatabaseName=moderndb;\nintegratedSecurity=false</pre>It is one line in the program. The lab slide writes \"integritySecurity\"; the real name of the property is <b>integratedSecurity</b> ‡",
      "A <b>port number</b> is the logical address of each application or process that uses a network or the Internet to communicate. It identifies the process to which a message is forwarded when it arrives at a server. For SQL Server it is <b>1433</b>.",
      "<b>false</b> needs an SQL Server authentication username and password. <b>true</b> connects directly without them, using the Windows user; this is the case that needs the file <b>sqljdbc_auth.dll</b> ‡",
      "<b>Lab preparation:</b> download the sqljdbc package from Microsoft, check whether Windows is 32 or 64 bit, copy sqljdbc_auth.dll from <code>enu\\auth\\x64</code> or <code>enu\\auth\\x86</code>, paste it in the <code>jre\\bin</code> folder of the JDK, and add sqljdbc42.jar to the project."
     ],
     "table": [
      [
       "Part",
       "Meaning"
      ],
      [
       "jdbc:sqlserver://",
       "Protocol responsible for communicating with SQL Server"
      ],
      [
       "localhost",
       "The SQL Server is on this same computer"
      ],
      [
       "1433",
       "Port number of SQL Server"
      ],
      [
       "databaseName=moderndb",
       "The database we want to use"
      ],
      [
       "integratedSecurity=false",
       "Username and password are needed"
      ]
     ],
     "fig": [
      "db-url"
     ],
     "figAt": {
      "db-url": 1
     },
     "figH": {
      "db-url": "The connection URL taken apart"
     }
    },
    {
     "h": "ExecuteStatement: running insert, update and delete",
     "pts": [
      "The function takes the SQL text as a String, creates a <code>Statement</code> from the connection, executes the text, and returns <b>true</b> if it worked or <b>false</b> if an exception happened.",
      "<code>con.createStatement()</code> makes the object that carries the SQL to the database. <code>stmt.execute(statement)</code> sends it.",
      "<b>Two versions on the slides.</b> The first (shown in the code) opens the connection, runs and closes it <b>every time</b>. The second has no <code>ConnectToSQL()</code> and no <code>con.close()</code>: the connection is opened <b>once</b> in <code>main</code> and stays open until Exit.",
      "Do not mix them. If you use the second version without calling <code>ConnectToSQL()</code> first, <code>con</code> is null and the function prints ERROR Statement and returns false ‡",
      "<b>Always close the connection</b> when the work is finished (book). The database has a limited number of connections, and a forgotten one wastes resources until it times out."
     ],
     "code": "public static boolean ExecuteStatement(\n    String statement) {\n  try {\n    ConnectToSQL();\n    Statement stmt =\n        con.createStatement();\n    stmt.execute(statement);\n    con.close();\n    return true;\n  } catch (Exception e) {\n    System.out.println(\n        \"ERROR Statement\");\n    return false;\n  }\n}"
    },
    {
     "h": "Forms: main program, Exit, and moving between forms",
     "pts": [
      "<b>The main program</b> of the project Company connects to SQL first, then creates the main form and shows it (code above). A form is a <code>JFrame</code>; it appears only after <code>setVisible(true)</code>.",
      "Every button has a function named <b>button name + ActionPerformed</b>. NetBeans creates it, and it runs when the button is pressed.",
      "<b>Exit button:</b> close the connection, then end the program.<pre>private void ExitActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  try {\n    Sql.con.close();\n  } catch (SQLException ex) {\n    Logger.getLogger(\n      MainForm.class.getName())\n      .log(Level.SEVERE, null, ex);\n  }\n  System.exit(0);\n}</pre>",
      "<b>Button that calls the Dep form:</b> <code>this.dispose()</code> closes the current form, then the new form is created and shown.<pre>private void DepActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  this.dispose();\n  Dep d = new Dep();\n  d.setVisible(true);\n}</pre>",
      "<b>Back button</b> (return to the main form) is the same idea in the other direction.<pre>private void BackActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  this.dispose();\n  MainForm m = new MainForm();\n  m.setVisible(true);\n}</pre>",
      "<b>Text fields:</b> <code>getText()</code> reads the text and <code>setText(...)</code> writes it. This line of the slides copies field 2 into field 1: <code>jTextField1.setText(jTextField2.getText());</code>",
      "<b>Take care with names:</b> the slides call the same class Sql in one place and NewClass in another, and the same form MainForm and MAIN. In your program use one name everywhere, or it does not compile ‡"
     ],
     "code": "public class Company {\n  public static void main(String[] args) {\n    Sql.ConnectToSQL();\n    MainForm m = new MainForm();\n    m.setVisible(true);\n  }\n}"
    },
    {
     "h": "Complete example credit_db: the class NewSqlClass",
     "pts": [
      "The document \"How to create a java application to connect to SQL\" builds a full small program: database <b>credit_db</b>, project <b>credit_proj</b>, table Employee(id, name, salary), class <b>NewSqlClass</b> and form <b>Employee</b>.",
      "<b>NewSqlClass has three functions:</b><br><code>ConnectToSQL()</code> opens the connection;<br><code>Close()</code> closes it;<br><code>executeNonquary(sqlStatement)</code> runs an update, delete or insert (the spelling is the one of the document).",
      "Here the connection is opened by the <b>connect</b> button and closed by the <b>disconnect</b> button, so executeNonquary does not open or close it.",
      "<code>Logger...log(Level.SEVERE, null, ex)</code> writes the details of the error in the output window. It helps to know why the connection failed.",
      "<b>The form:</b> right-click on the project, New, <b>JFrame Form</b>, name it Employee, Finish. It has three text fields (id, name, salary) and the buttons connect, disconnect, insert, update, delete, search and Exit. (The code of the search button is left empty in the document; a search uses executeQuery, shown in the section on reading data.)",
      "<b>To call the frame</b>, write this in main():<pre>public class credit_proj {\n  public static void main(String[] args) {\n    Employee e = new Employee();\n    e.setVisible(true);\n  }\n}</pre>"
     ],
     "code": "import java.sql.*;\nimport java.util.logging.*;\n\npublic class NewSqlClass {\n  public static Connection con;\n\n  public static void ConnectToSQL() {\n    try {\n      String url =\n        \"jdbc:sqlserver://localhost;\"\n        + \"databaseName=credit_db\";\n      String username = \"Ahmed\";\n      String password = \"abas\";\n      con = DriverManager.getConnection(\n              url, username, password);\n      System.out.println(\"CONNECTED\");\n    } catch (SQLException ex) {\n      Logger.getLogger(\n        NewSqlClass.class.getName())\n        .log(Level.SEVERE, null, ex);\n      System.out.println(\n          \"Error CONNECTION\");\n    }\n  }\n\n  // closes the connection of SQL\n  public static void Close() {\n    try {\n      con.close();\n    } catch (SQLException ex) {\n      System.out.println(\n          \"ERROR Connection\");\n    }\n  }\n\n  // for update, delete, insert\n  public static boolean\n      executeNonquary(String sql) {\n    try {\n      Statement stmt =\n          con.createStatement();\n      stmt.execute(sql);\n      return true;\n    } catch (Exception e) {\n      System.out.println(e);\n      return false;\n    }\n  }\n}"
    },
    {
     "h": "The buttons: building insert, update and delete",
     "pts": [
      "The SQL text is built by joining fixed text with the values of the text fields (+). For id 12, name Mona and salary 5000 the insert button sends:<pre>insert into Employee\nvalues (12,'Mona',5000)</pre>",
      "<b>Update button:</b><pre>private void updateActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  NewSqlClass.executeNonquary(\n    \"update Employee set name ='\"\n    + name.getText() + \"', salary=\"\n    + Integer.parseInt(salary.getText())\n    + \" where id =\" + id.getText());\n  System.out.println(\"Updated\");\n}</pre><b>Delete button:</b><pre>private void deleteActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  NewSqlClass.executeNonquary(\n    \"delete from Employee where id = \"\n    + id.getText());\n  System.out.println(\"Deleted\");\n}</pre>",
      "<b>Quotes:</b> a text value needs single quotes inside the SQL, so the Java code writes <code>'\"</code> and <code>\"'</code> around name. A number needs none. <code>Integer.parseInt</code> turns the text of salary into an int, and fails if it is not a number.",
      "<b>Weak point of the example:</b> id is varchar(5) but the code writes it without quotes. It works only while ids are digits (they are converted). For id E5 the statement fails. Correct: <code>'\"+id.getText()+\"'</code> ‡",
      "Also, the buttons print \"Inserted\", \"Updated\" or \"Deleted\" <b>even when the statement failed</b>, because they ignore the returned boolean. Better: <code>if (NewSqlClass.executeNonquary(sql))</code> before printing ‡",
      "<b>The DEPARTMENT form of the slides</b> uses the same idea (four columns, the start date is Null at insert):<pre>private void InsertActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  Sql.ExecuteStatement(\n    \"insert into DEPARTMENT values ('\"\n    + D_Name.getText() + \"',\"\n    + D_Number.getText() + \",'\"\n    + D_Maneger.getText() + \"',Null)\");\n}</pre><pre>private void UpdateActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  Sql.ExecuteStatement(\n    \"UPDATE DEPARTMENT set Dname = '\"\n    + depName.getText()\n    + \"',Mgr_ssn = \" + Mgr_ssn.getText()\n    + \",Mgr_start_date = '\"\n    + Mgr_start_date.getText()\n    + \"' WHERE Dnumber = \"\n    + depNum.getText());\n}</pre>"
     ],
     "code": "private void insertActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  NewSqlClass.executeNonquary(\n    \"insert into Employee values (\"\n    + id.getText() + \",'\"\n    + name.getText() + \"',\"\n    + Integer.parseInt(salary.getText())\n    + \")\");\n  System.out.println(\"Inserted\");\n}",
     "fig": [
      "db-sqltext"
     ],
     "figAt": {
      "db-sqltext": 4
     },
     "figH": {
      "db-sqltext": "Press a button: how the SQL text is built, and what breaks it"
     }
    },
    {
     "h": "Reading data: executeQuery, ResultSet and JTable (Lab 4)",
     "pts": [
      "For a <b>SELECT</b> we use <code>stmt.executeQuery(...)</code>. It returns the rows in a <b>ResultSet</b> object, which works as a <b>cursor</b> (a pointer to one row).",
      "The cursor starts <b>before the first row</b>. <code>rs.next()</code> moves it to the next row and returns <b>true</b>, or returns <b>false</b> if there are no more rows. So <code>while (rs.next())</code> visits every row once.",
      "<code>rs.getInt(\"ID\")</code> and <code>rs.getString(\"FirstName\")</code> return the value of that column in the current row. The column can also be given by its number, starting at <b>1</b>.",
      "<b>Which get method for which SQL type (course book):</b> CHAR and VARCHAR: <code>getString()</code>; INTEGER: <code>getInt()</code>; DOUBLE and FLOAT: <code>getDouble()</code>; REAL: <code>getFloat()</code>; BIT: <code>getBoolean()</code>; DATE: <code>getDate()</code>.",
      "<b>DefaultTableModel</b> receives the data from the ResultSet with <code>addRow</code> and sends it to the table on the form. It also decides the design of the table with <code>addColumn</code>.",
      "<code>addRow</code> receives an array of <b>Object</b>. Every class in Java extends Object, so the array can hold any data type (polymorphism).",
      "The lab calls the connect function in the <b>constructor</b> of the form, after <code>initComponents()</code>, which builds the design of the frame (buttons, text fields, tables):<pre>public Databasesys() {\n  initComponents();\n  connectToSql();\n}</pre>",
      "<b>Result of the lab:</b> a window with the columns ID, FirstName, LastName, Phone and one line for each doctor. (The code above is completed from the lines on the slides; <code>jTable1</code> is the table on the form.)"
     ],
     "code": "DefaultTableModel model =\n    new DefaultTableModel();\nmodel.addColumn(\"ID\");\nmodel.addColumn(\"FirstName\");\nmodel.addColumn(\"LastName\");\nmodel.addColumn(\"Phone\");\n\nStatement stmt = con.createStatement();\nResultSet rs = stmt.executeQuery(\n    \"select * from doctor\");\nwhile (rs.next()) {\n  model.addRow(new Object[]{\n    rs.getInt(\"ID\"),\n    rs.getString(\"FirstName\"),\n    rs.getString(\"LastName\"),\n    rs.getString(\"phone\")});\n}\njTable1.setModel(model);",
     "fig": [
      "db-cursor"
     ],
     "figAt": {
      "db-cursor": 1
     },
     "figH": {
      "db-cursor": "The cursor walks over the rows and fills the table"
     }
    },
    {
     "h": "Connection settings and PreparedStatement (Drive edition)",
     "pts": [
      "We interact with a data source through sessions. <b>Each connection identifies a logical session.</b> One program can have several open connections.",
      "<b>Methods of Connection:</b><br><code>get/setTransactionIsolation</code>: isolation level of the current connection.<br><code>get/setReadOnly</code>: are the transactions read-only?<br><code>get/setAutoCommit</code>: autocommit on or off.<br><code>isClosed()</code>: checks whether the connection is still open (it returns true when it is closed ‡).",
      "<b>Autocommit:</b> if it is set, each SQL statement is its own transaction. Otherwise a transaction is committed using <code>commit()</code> or aborted using <code>rollback()</code>.<pre>con.setAutoCommit(false);\ntry {\n  Statement s = con.createStatement();\n  s.executeUpdate(\"update Account \"\n    + \"set bal = bal - 100 where no = 1\");\n  s.executeUpdate(\"update Account \"\n    + \"set bal = bal + 100 where no = 2\");\n  con.commit();\n} catch (SQLException e) {\n  con.rollback();\n}</pre>",
      "<b>Three different ways of executing SQL statements:</b><br><b>Statement</b>: both static and dynamic SQL statements.<br><b>PreparedStatement</b>: semi-static SQL statements.<br><b>CallableStatement</b>: stored procedures.",
      "<b>PreparedStatement:</b> precompiled, parametrized SQL statements. The <b>structure is fixed</b> and the <b>values of the parameters are determined at run-time</b>. Each ? is one parameter; <code>setInt</code>, <code>setString</code>, <code>setFloat</code> fill them by position, starting at 1.",
      "<code>executeUpdate()</code> returns only the <b>number of affected rows</b> (INSERT, UPDATE, DELETE). <code>executeQuery()</code> returns the <b>data</b> in a ResultSet (SELECT).",
      "<b>Why it is the safe way ‡:</b> the credit_db code joins user text into the SQL. If someone types <code>1 or 1=1</code> in the id field, delete becomes <code>delete from Employee where id = 1 or 1=1</code> and removes <b>all</b> rows (SQL injection). With ? the text stays a value, and quotes in a name such as O'Neil cause no error."
     ],
     "code": "String sql =\n  \"INSERT INTO Sailors VALUES(?,?,?,?)\";\nPreparedStatement pstmt =\n    con.prepareStatement(sql);\npstmt.clearParameters();\npstmt.setInt(1, sid);\npstmt.setString(2, sname);\npstmt.setInt(3, rating);\npstmt.setFloat(4, age);\nint numRows = pstmt.executeUpdate();",
     "fig": [
      "db-prepared"
     ],
     "figAt": {
      "db-prepared": 6
     },
     "figH": {
      "db-prepared": "Joined text or PreparedStatement: type 1 or 1=1 and see"
     }
    },
    {
     "h": "Moving in a ResultSet, exceptions and warnings (Drive edition)",
     "pts": [
      "A ResultSet is a powerful cursor. Besides <code>next()</code> it has the methods in the table. ",
      "<code>relative(-1)</code> has the same effect as <code>previous()</code>. If the cursor is on row 5, <code>relative(-2)</code> moves it to row 3, while <code>absolute(2)</code> moves it to row 2 from anywhere.",
      "These moves need a scrollable ResultSet. A plain <code>con.createStatement()</code> gives one that moves forward only ‡",
      "<b>Exceptions:</b> most of java.sql can throw an <b>SQLException</b> if an error occurs, so we use try / catch.",
      "<b>Warnings:</b> <b>SQLWarning is a subclass of SQLException</b>, but not as severe. Warnings are <b>not thrown</b>; their existence has to be <b>explicitly tested</b> with <code>getWarnings()</code> and <code>getNextWarning()</code>, and removed with <code>clearWarnings()</code>.",
      "<b>Slide corrections ‡:</b> \"EQLException\" is SQLException; catch needs brackets, <code>catch (SQLException e)</code>; <code>while</code> has a small w; and a PreparedStatement runs <code>pstmt.executeQuery()</code> with <b>no</b> SQL inside the brackets."
     ],
     "table": [
      [
       "Method",
       "What it does"
      ],
      [
       "next()",
       "Moves to the next row; false if there are no more rows"
      ],
      [
       "previous()",
       "Moves one row back"
      ],
      [
       "absolute(int num)",
       "Moves to the row with the specified number"
      ],
      [
       "relative(int num)",
       "Moves forward, or backward if num is negative"
      ],
      [
       "first() and last()",
       "Move to the first and to the last row"
      ]
     ],
     "code": "try {\n  stmt = con.createStatement();\n  warning = con.getWarnings();\n  while (warning != null) {\n    // handle the warning\n    warning = warning.getNextWarning();\n  }\n  con.clearWarnings();\n  stmt.executeUpdate(queryString);\n  warning = stmt.getWarnings();\n} catch (SQLException e) {\n  // handle the exception\n}",
     "fig": [
      "db-scroll"
     ],
     "figAt": {
      "db-scroll": 2
     },
     "figH": {
      "db-scroll": "Move the cursor yourself"
     }
    },
    {
     "h": "From the course book: embedded SQL, cursors and driver types",
     "pts": [
      "These ideas are <b>only in the book</b> (Chapter 6), and no final we have asks them.",
      "<b>Embedded SQL:</b> SQL commands used within a <b>host language</b> program such as C. Each statement starts with <code>EXEC SQL</code>, a <b>preprocessor</b> translates it before the compiler, and host variables have a colon: <code>:c_sid</code>.",
      "<b>Dynamic SQL:</b> the SQL text is created at <b>run-time</b>, with the commands <b>PREPARE</b> and <b>EXECUTE</b>. It costs run-time, so use it only when needed.",
      "<b>Impedance mismatch:</b> SQL works on <b>sets</b> of rows, but languages like C do not support a set of records. The solution is a <b>cursor</b>, which retrieves the rows <b>one at a time</b>.",
      "<b>Cursor commands in order:</b> DECLARE, OPEN (positioned just before the first row), FETCH (moves to the next row and copies it into the host variables), CLOSE. When no rows are left, SQLSTATE is 02000 (NO DATA).",
      "<b>Kinds of cursor:</b> SCROLL lets FETCH move in flexible ways; INSENSITIVE works as if on a private copy of the answer rows; FOR READ ONLY or FOR UPDATE says whether the current row can be changed (<code>WHERE CURRENT of sinfo</code>).",
      "<b>Details of an SQLException:</b> <code>getMessage()</code>, <code>getSQLState()</code> (standard code), <code>getErrorCode()</code> (vendor-specific code) and <code>getNextException()</code>. <b>Database metadata:</b> <code>con.getMetaData()</code> gives information about the database system, such as the driver name and the list of tables.",
      "<b>Embedded SQL against JDBC:</b> an embedded SQL executable works with <b>one specific DBMS</b>; one JDBC or ODBC executable can access different DBMSs without recompilation.",
      "<b>Connection pool:</b> a set of established connections. Opening a connection is costly, so a new request takes one from the pool instead of creating a new one.",
      "The table lists the four types of JDBC drivers."
     ],
     "table": [
      [
       "Driver type",
       "How it works",
       "Note"
      ],
      [
       "Type I: Bridges",
       "Translates JDBC calls into another API, e.g. a JDBC-ODBC bridge",
       "Easy to add, but slower"
      ],
      [
       "Type II: Direct translation to the native API",
       "Calls the API of one specific data source",
       "Faster than a bridge; the database driver must be installed on each computer"
      ],
      [
       "Type III: Network bridges",
       "Talks over a network to a middleware server that translates the requests",
       "The client driver is small and not DBMS-specific"
      ],
      [
       "Type IV: Direct translation over sockets",
       "A Java driver talks to the DBMS through Java sockets",
       "DBMS-specific; no intermediate layer; good performance"
      ]
     ]
    }
   ],
   "cards": [
    [
     "JDBC",
     "Java DataBase Connectivity: a collection of Java classes and interfaces (package java.sql) that enables database access from Java programs."
    ],
    [
     "Four components of the JDBC architecture",
     "1. Application. 2. Driver manager. 3. Driver. 4. Data source."
    ],
    [
     "Job of the application (JDBC)",
     "Initiates and terminates connections, and submits SQL statements."
    ],
    [
     "Job of the driver manager",
     "Loads the JDBC driver."
    ],
    [
     "Job of the driver",
     "Connects to the data source, transmits requests, returns/translates results and error codes."
    ],
    [
     "Job of the data source",
     "Processes SQL statements."
    ],
    [
     "Steps to submit a database query",
     "1. Load the JDBC driver. 2. Connect to the data source. 3. Execute SQL statements."
    ],
    [
     "URL for the database Company on this computer",
     "jdbc:sqlserver://localhost;databaseName=Company"
    ],
    [
     "Line that opens the connection",
     "con = DriverManager.getConnection(url, username, password);"
    ],
    [
     "Two imports for the connection code",
     "import java.sql.Connection; and import java.sql.DriverManager;"
    ],
    [
     "File added to Libraries in NetBeans",
     "sqljdbc4.jar (the JDBC driver): right-click Libraries, Add JAR/Folder."
    ],
    [
     "Two lines that run an insert, update or delete",
     "Statement stmt = con.createStatement(); stmt.execute(sql);"
    ],
    [
     "Port number of SQL Server",
     "1433. A port number is the logical address of each application or process that uses a network to communicate."
    ],
    [
     "integratedSecurity = false / true",
     "false: needs an SQL Server username and password. true: connects directly without them."
    ],
    [
     "ResultSet and rs.next()",
     "ResultSet holds the rows of a SELECT and works as a cursor. next() moves to the next row and returns true, or false when no rows are left."
    ],
    [
     "Three ways of executing SQL statements in JDBC",
     "Statement (static and dynamic SQL), PreparedStatement (semi-static SQL), CallableStatement (stored procedures)."
    ],
    [
     "PreparedStatement",
     "Precompiled, parametrized SQL: the structure is fixed and the values of the parameters are determined at run-time."
    ],
    [
     "executeUpdate against executeQuery",
     "executeUpdate returns the number of affected rows. executeQuery returns data in a ResultSet."
    ],
    [
     "Autocommit",
     "If set, each SQL statement is its own transaction. If not, use commit() or rollback()."
    ],
    [
     "SQLWarning",
     "A subclass of SQLException, not as severe. Warnings are not thrown; they must be explicitly tested with getWarnings()."
    ]
   ],
   "qa": [
    [
     "Write the steps and the codes to connect java to SQL Database",
     "STEPS: 1. Open SQL Server Management Studio and connect by SQL Server Authentication. 2. Create the database. 3. Create the tables. 4. Open NetBeans and create a new Java project. 5. Right-click Libraries, Add JAR/Folder, choose sqljdbc4.jar. 6. Right-click the project, New, Java Class, name it Sql. 7. Write the code and run it.\nCODE (database Company, username ahmed, password abas):\nimport java.sql.Connection;\nimport java.sql.DriverManager;\n\npublic class Sql {\n  public static Connection con;\n\n  public static void ConnectToSQL() {\n    try {\n      String url =\n        \"jdbc:sqlserver://localhost;\"\n        + \"databaseName=Company\";\n      String username = \"ahmed\";\n      String password = \"abas\";\n      con = DriverManager.getConnection(\n              url, username, password);\n      System.out.println(\"CONNECTED\");\n    } catch (Exception e) {\n      System.out.println(\n          \"ERROR Connection\");\n    }\n  }\n\n  public static void main(\n      String[] args) {\n    ConnectToSQL();\n  }\n}",
     "Revision sheet"
    ],
    [
     "Describe the four architectural components of JDBC.",
     "1. Application: initiates and terminates connections, submits SQL statements. 2. Driver manager: loads the JDBC driver. 3. Driver: connects to the data source, transmits requests, returns/translates results and error codes. 4. Data source: processes SQL statements."
    ],
    [
     "Write a Java function that executes any insert, update or delete statement and returns whether it succeeded.",
     "public static boolean ExecuteStatement(\n    String statement) {\n  try {\n    ConnectToSQL();\n    Statement stmt =\n        con.createStatement();\n    stmt.execute(statement);\n    con.close();\n    return true;\n  } catch (Exception e) {\n    System.out.println(\n        \"ERROR Statement\");\n    return false;\n  }\n}\nThis version opens and closes the connection in every call. If the connection is opened once in main, remove ConnectToSQL() and con.close()."
    ],
    [
     "Write the code of the insert, update and delete buttons for the table Employee(id, name, salary) of credit_db.",
     "private void insertActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  NewSqlClass.executeNonquary(\n    \"insert into Employee values (\"\n    + id.getText() + \",'\"\n    + name.getText() + \"',\"\n    + Integer.parseInt(salary.getText())\n    + \")\");\n  System.out.println(\"Inserted\");\n}\nprivate void updateActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  NewSqlClass.executeNonquary(\n    \"update Employee set name ='\"\n    + name.getText() + \"', salary=\"\n    + Integer.parseInt(salary.getText())\n    + \" where id =\" + id.getText());\n  System.out.println(\"Updated\");\n}\nprivate void deleteActionPerformed(\n    java.awt.event.ActionEvent evt) {\n  NewSqlClass.executeNonquary(\n    \"delete from Employee where id = \"\n    + id.getText());\n  System.out.println(\"Deleted\");\n}",
     "Lecture example"
    ],
    [
     "How do we read the rows of a table and show them in a JTable?",
     "1. Create a DefaultTableModel and add its columns with addColumn. 2. Create a Statement and call executeQuery with the SELECT; it returns a ResultSet. 3. while (rs.next()): take the values with getInt and getString and add them with model.addRow(new Object[]{...}). 4. Give the model to the table: jTable1.setModel(model).",
     "Lab sheet 4"
    ],
    [
     "Explain the following terms: Cursor, Embedded SQL, JDBC.",
     "Cursor: a mechanism that allows us to retrieve rows one at a time from a relation or a query result; it can be declared, opened, fetched and closed. Embedded SQL: the use of SQL commands within a host language program such as C; a preprocessor handles the marked SQL statements before the compiler. JDBC: a collection of Java classes and interfaces that enables database access from Java programs; the same executable can access different DBMSs through their drivers.",
     "Book exercise 6.5.1"
    ],
    [
     "Explain how the following steps are performed in JDBC: 1. Connect to a data source. 2. Start, commit, and abort transactions.",
     "1. Load the driver, then call DriverManager.getConnection(url, userId, password), which returns a Connection object. 2. Call con.setAutoCommit(false) so that the statements form one transaction; the first statement starts it. con.commit() commits all the changes and con.rollback() aborts them. If autocommit is on, each statement is its own transaction.",
     "Book exercise 6.5.2"
    ],
    [
     "Why do we need a precompiler to translate embedded SQL? Why do we not need a precompiler for JDBC?",
     "Embedded SQL statements are not part of the host language, so the compiler of C cannot understand them; a DBMS-specific preprocessor first changes them into function calls. In JDBC the SQL is an ordinary Java String passed to ordinary methods, so the Java compiler accepts it, and the driver translates the calls at run-time.",
     "Book exercise 6.5.4"
    ]
   ],
   "quiz": [
    {
     "q": "In the Employee form of credit_db, the user writes 12 in id, Mona in name and 5000 in salary, and presses insert. Which SQL text is sent?",
     "o": [
      [
       "<code>insert into Employee values (12,Mona,5000)</code>",
       "The code writes a single quote before and after the name; without them SQL would look for a column called Mona."
      ],
      [
       "<code>insert into Employee values ('12','Mona','5000')</code>",
       "The code puts quotes around the name only; id and salary are joined without any quotes."
      ],
      [
       "<code>insert into Employee values (12,'Mona',5000)</code>",
       "Correct. id is joined as it is, the name is put between single quotes, and the salary is an int."
      ],
      [
       "<code>insert into Employee values (id,'name',salary)</code>",
       "getText() returns what the user typed; the names of the text fields themselves never appear in the SQL."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "In the JDBC architecture, which component loads the JDBC driver?",
     "o": [
      [
       "Application",
       "The application initiates and terminates connections and submits SQL statements; it leaves loading to another component."
      ],
      [
       "Driver manager",
       "Correct. Its job in the four components is to load the JDBC driver."
      ],
      [
       "Data source",
       "The data source processes the SQL statements at the end of the chain; it knows nothing about Java drivers."
      ],
      [
       "Statement",
       "Statement is an object that carries an SQL command, not one of the four architectural components."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the correct order of the steps to submit a database query?",
     "o": [
      [
       "Connect, load the driver, execute",
       "The connection goes through the driver, so the driver must be loaded before we connect."
      ],
      [
       "Execute, connect, load the driver",
       "A statement is created from an open connection, so nothing can be executed first."
      ],
      [
       "Load the driver, execute, connect",
       "Executing needs a Connection object, and it does not exist until we connect to the data source."
      ],
      [
       "Load the driver, connect, execute",
       "Correct. Load the JDBC driver, connect to the data source, then execute SQL statements."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which url connects to a database named Hospital on the same computer?",
     "o": [
      [
       "<code>jdbc:sqlserver://localhost;databaseName=Hospital</code>",
       "Correct. Protocol, then the server (localhost), then a semicolon and the database name."
      ],
      [
       "<code>jdbc:sqlserver://Hospital;databaseName=localhost</code>",
       "The server and the database are exchanged: this looks for a computer called Hospital."
      ],
      [
       "<code>sqlserver:jdbc://localhost;databaseName=Hospital</code>",
       "A JDBC URL always starts with jdbc, followed by the subprotocol sqlserver."
      ],
      [
       "<code>jdbc:sqlserver://localhost;username=Hospital</code>",
       "username is given separately to getConnection; the property for the database is databaseName."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which line opens the connection correctly?",
     "o": [
      [
       "<code>con = DriverManager.getConnection(username, password, url);</code>",
       "All three are strings, so it compiles, but the order is wrong and no driver accepts a username as the url."
      ],
      [
       "<code>con = DriverManager.getConnection(url, username, password);</code>",
       "Correct. The order is the url, then the username, then the password, and it returns a Connection."
      ],
      [
       "<code>con = new Connection(url, username, password);</code>",
       "Connection is an interface, so it cannot be created with new; DriverManager returns the object."
      ],
      [
       "<code>con = Statement.getConnection(url, username, password);</code>",
       "A Statement is created from a connection; it does not open one with a url and a password."
      ]
     ],
     "a": 1
    },
    {
     "q": "The connection program of the slides is correct, but sqljdbc4.jar was not added to the project. What happens?",
     "o": [
      [
       "It does not compile",
       "The code uses only java.sql, which is part of Java, so the compiler finds no error."
      ],
      [
       "It prints CONNECTED but no table can be read",
       "CONNECTED is printed only after getConnection succeeds, and it cannot succeed without a driver."
      ],
      [
       "It runs and prints ERROR Connection",
       "Correct. No suitable driver is found, getConnection throws an exception and catch prints the message."
      ],
      [
       "It connects by using ODBC instead",
       "Nothing in the program asks for ODBC, and DriverManager does not change the technology by itself."
      ]
     ],
     "a": 2
    },
    {
     "q": "The second version of ExecuteStatement (without ConnectToSQL inside) is called before the program ever connected. What is the result?",
     "o": [
      [
       "It connects automatically and returns true",
       "Only the first version contains ConnectToSQL(); this one uses the connection as it finds it."
      ],
      [
       "The program stops with a compile error",
       "con is declared, so the code compiles; the problem appears only when it runs."
      ],
      [
       "It returns true but nothing is stored",
       "return true comes after stmt.execute, and the program never reaches that line."
      ],
      [
       "It prints ERROR Statement and returns false",
       "Correct. con is null, createStatement() throws an exception, and the catch block prints and returns false."
      ]
     ],
     "a": 3
    },
    {
     "q": "A SELECT returns 3 rows, and the program runs <code>while (rs.next()) { ... }</code>. How many times is the body executed, and how many times is next() called?",
     "o": [
      [
       "3 and 3",
       "A fourth call is needed: only when next() returns false does the loop know that the rows are finished."
      ],
      [
       "3 and 4",
       "Correct. Three calls return true, one for each row, and the fourth returns false and ends the loop."
      ],
      [
       "2 and 3",
       "The cursor starts before the first row, so the first call moves to row 1 and no row is skipped."
      ],
      [
       "4 and 4",
       "When next() returns false the body is not executed, so it cannot run a fourth time."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which code reads the rows of a SELECT?",
     "o": [
      [
       "<code>ResultSet rs = stmt.executeQuery(\"select * from doctor\");</code>",
       "Correct. executeQuery is called on a Statement and returns the rows in a ResultSet."
      ],
      [
       "<code>ResultSet rs = con.executeQuery(\"select * from doctor\");</code>",
       "A Connection has no executeQuery method; first create a Statement from it."
      ],
      [
       "<code>ResultSet rs = stmt.executeUpdate(\"select * from doctor\");</code>",
       "executeUpdate returns an int, the number of affected rows, so it does not even compile here."
      ],
      [
       "<code>int rs = stmt.executeQuery(\"select * from doctor\");</code>",
       "executeQuery returns a ResultSet object, which cannot be stored in an int variable."
      ]
     ],
     "a": 0
    },
    {
     "q": "A table has 10 rows. <code>pstmt.executeUpdate()</code> runs an UPDATE whose WHERE matches 4 of them. What does it return?",
     "o": [
      [
       "true",
       "A boolean is returned by execute(); executeUpdate returns a whole number."
      ],
      [
       "10",
       "The number of rows in the table is not counted, only the rows that the statement changed."
      ],
      [
       "4",
       "Correct. It returns only the number of affected records."
      ],
      [
       "A ResultSet with 4 rows",
       "Data comes back only from executeQuery, which is used with SELECT."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the insert button of credit_db the user writes \"abc\" in the salary field. What happens?",
     "o": [
      [
       "An exception occurs before any SQL is sent",
       "Correct. Integer.parseInt(\"abc\") throws NumberFormatException while the text is being built."
      ],
      [
       "The row is stored with salary 0",
       "parseInt does not replace a wrong text by 0; it throws an exception."
      ],
      [
       "The row is stored with salary abc",
       "The column is an int, and the text never becomes a number, so no row can be stored."
      ],
      [
       "SQL Server returns the error to the driver",
       "The statement is not finished, so nothing reaches the driver or the server."
      ]
     ],
     "a": 0
    },
    {
     "q": "A PreparedStatement is made from <code>INSERT INTO Books VALUES(?,?,?)</code> with the columns isbn, title, price. Which call gives the title?",
     "o": [
      [
       "<code>pstmt.setString(1, title);</code>",
       "Position 1 is the first question mark, which belongs to isbn."
      ],
      [
       "<code>pstmt.getString(2);</code>",
       "get methods read values from a ResultSet; a parameter is filled with a set method."
      ],
      [
       "<code>pstmt.setInt(2, title);</code>",
       "The position is right, but the title is a text, so setInt does not accept it."
      ],
      [
       "<code>pstmt.setString(2, title);</code>",
       "Correct. The title is the second parameter, positions start at 1, and it is a String."
      ]
     ],
     "a": 3
    },
    {
     "q": "SQL warnings are thrown like other exceptions, so the catch block always receives them.",
     "o": [
      [
       "True",
       "Only errors are thrown as SQLException. A warning waits silently until the program asks for it."
      ],
      [
       "False",
       "Correct. Warnings are not thrown; their existence has to be explicitly tested with getWarnings()."
      ]
     ],
     "a": 1
    },
    {
     "q": "With integratedSecurity=false in the url, the program must give an SQL Server username and password.",
     "o": [
      [
       "True",
       "Correct. The value false means SQL Server authentication, which needs both of them."
      ],
      [
       "False",
       "The case without a username and password is the value true, which connects directly."
      ]
     ],
     "a": 0
    },
    {
     "q": "What does <code>this.dispose();</code> do in the button that calls the Dep form?",
     "o": [
      [
       "It closes the connection to SQL Server",
       "That is con.close(), which is written in the Exit button."
      ],
      [
       "It closes the current form",
       "Correct. The current window is closed, then the new form is created and made visible."
      ],
      [
       "It ends the whole program",
       "That is System.exit(0), used after closing the connection in the Exit button."
      ],
      [
       "It shows the Dep form",
       "The Dep form appears because of d.setVisible(true), two lines later."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which part of <code>jdbc:sqlserver://localhost:1433;databaseName=moderndb</code> identifies the process of SQL Server on the computer?",
     "o": [
      [
       "localhost",
       "localhost says which computer to call, not which program on that computer."
      ],
      [
       "databaseName=moderndb",
       "This chooses one database inside SQL Server after the server is reached."
      ],
      [
       "1433",
       "Correct. It is the port number, the logical address of the SQL Server process on the network."
      ],
      [
       "jdbc",
       "jdbc is the protocol name at the start of every JDBC URL."
      ]
     ],
     "a": 2
    }
   ]
  },
  {
   "n": 9,
   "title": "Chapter 7: Database Security",
   "notes": [
    {
     "h": "What database security wants: three objectives",
     "pts": [
      "<b>Main objectives when designing a secure database application</b> (a favourite exam question):<br>(1) <b>Secrecy:</b> information should be <b>closed to unauthorized users</b> (the book says: not disclosed to them).<br>(2) <b>Integrity:</b> only <b>authorized</b> users should be allowed to <b>modify</b> data.<br>(3) <b>Availability:</b> authorized users should <b>not be denied access</b>.",
      "<b>One example for each (book), a grades database:</b><br>(1) Secrecy: a student should not be allowed to examine other students' grades.<br>(2) Integrity: students may see their grades, but may not modify them.<br>(3) Availability: an instructor who wishes to change a grade should be allowed to do so.",
      "<b>Security policy:</b> to reach the objectives we need a clear and consistent policy. We must determine <b>what part of the data is to be protected</b> and <b>which users get access to which portions</b> of the data. Then the security <b>mechanisms</b> of the DBMS and the operating system enforce that policy.",
      "<b>Security is needed at several levels (book).</b> A leak in the operating system or the network can go around the database security: an intruder could log on as the DBA. <b>Human factors</b> are another source: a password that is easy to guess, or an authorized user who misuses the data he may see.",
      "<b>Views as a security tool:</b> the view mechanism can be used to create a <b>'window'</b> on a collection of data that is appropriate for some group of users. Views limit access to sensitive data by giving access to a <b>restricted version</b> of the data, defined through the view, <b>rather than to the data itself</b>."
     ]
    },
    {
     "h": "Three basic concepts: authentication, authorization, access control",
     "pts": [
      "<b>1. Authentication:</b> a mechanism that determines whether a user is <b>who he or she claims to be</b>. The slide writes \"who demands to be\"; the right word is <b>claims</b> ‡. Example: checking the account id and password at login.",
      "<b>2. Authorization:</b> the <b>granting of a right or privilege</b>, which enables a subject to <b>legitimately</b> have access to a system or a system's objects. Example: <code>GRANT SELECT ON EMPLOYEE TO A3;</code>",
      "<b>3. Access control:</b> a <b>security mechanism (of a DBMS)</b> for <b>restricting access</b> to a system's objects (the database) <b>as a whole</b>. It is handled by creating <b>user accounts and passwords</b> to control the login process.",
      "<b>How not to mix them:</b> the first asks \"who are you?\", the second says \"what are you allowed to do?\", the third is the mechanism of the DBMS that keeps everybody else out. The table puts them side by side."
     ],
     "table": [
      [
       "Concept",
       "Key words of the definition",
       "Question it answers",
       "Example"
      ],
      [
       "Authentication",
       "mechanism, user is who he claims to be",
       "Who are you?",
       "Login with id and password"
      ],
      [
       "Authorization",
       "granting a right or privilege",
       "What may you do?",
       "GRANT SELECT ON EMPLOYEE TO A3"
      ],
      [
       "Access control",
       "mechanism of the DBMS, restricting access to the database as a whole",
       "Who may enter at all?",
       "User accounts and passwords"
      ]
     ],
     "fig": [
      "db-three"
     ],
     "figAt": {
      "db-three": 3
     },
     "figH": {
      "db-three": "One login, three questions: switch one off and see where it stops"
     }
    },
    {
     "h": "Threats and counter-measures",
     "pts": [
      "<b>Threat:</b> any <b>situation or event</b>, whether <b>intentional or unintentional</b>, that will <b>adversely affect a system</b> and consequently an organization. There are threats to <b>computer systems</b> and threats to <b>databases</b>.",
      "<b>Threats to databases are three:</b><br>(1) <b>Loss of integrity</b><br>(2) <b>Loss of availability</b><br>(3) <b>Loss of confidentiality</b><br>Each one is an objective that was lost: confidentiality is the same idea as secrecy.",
      "<b>Three kinds of counter-measures</b> protect the database: (1) <b>access control</b>, (2) <b>flow control</b>, (3) <b>encryption</b>.",
      "<b>Security and authorization subsystem:</b> a DBMS typically includes one. It is responsible for ensuring the security of portions of a database against <b>unauthorized access</b>.",
      "<b>Access control</b> restricts access to the database as a whole, by <b>user accounts and passwords</b> that control the login process.",
      "<b>Flow control</b> <b>prevents information from flowing</b> in such a way that it reaches unauthorized users. <b>Covert channels</b> are pathways for information to flow <b>implicitly</b> in ways that <b>violate the security policy</b> of an organization.",
      "<b>Data encryption</b> protects sensitive data (such as <b>credit card numbers</b>) that is being <b>transmitted via a communication network</b>. The data is <b>encoded</b> using some encoding algorithm. An unauthorized user who gets the encoded data has difficulty deciphering it; authorized users are given decoding or decrypting algorithms (or <b>keys</b>)."
     ]
    },
    {
     "h": "The DBA, user accounts and the audit trail",
     "pts": [
      "<b>Database administrator (DBA):</b> the <b>central authority</b> for managing a database system, responsible for its <b>overall security</b>. Responsibilities: (1) <b>granting privileges</b> to users who need to use the system, (2) <b>classifying users and data</b> in accordance with the policy of the organization.",
      "<b>DBA account:</b> sometimes called a <b>system</b> or <b>super_user</b> account. It gives powerful capabilities such as: (1) <b>account creation</b>, (2) <b>privilege granting</b>, (3) <b>privilege revocation</b>.",
      "<b>User accounts:</b> a person who needs to access the database must <b>first apply for a user account</b>. The DBA creates a new <b>account id and password</b> if there is a <b>valid need</b>. The user must <b>log in</b> with them whenever database access is needed.",
      "<b>System log:</b> the database system must keep track of <b>all operations applied by a certain user</b>. The log has an entry for each operation, which may be needed for <b>recovery</b> from a transaction failure or a system crash. For security we extend it with <b>the user who applied each update</b>.",
      "<b>Database audit:</b> if any <b>tampering</b> (hacking) is suspected, a database audit is performed. It consists of <b>reviewing the log</b> to examine all accesses and operations applied during a <b>certain time period</b>. This year's slide calls it \"database checking\"; the older slides and the slide's own title say <b>audit</b>.",
      "<b>Audit trail:</b> a database log that is used <b>mainly for security purposes</b> (the slide: \"checking trace (audit trail)\").",
      "<b>More from the book:</b> the DBA may also log <b>reads</b>, to find suspicious patterns before an intruder succeeds. If the DBMS supports mandatory control, the DBA assigns the <b>security classes</b> of objects and the <b>clearances</b> of users."
     ]
    },
    {
     "h": "GRANT and REVOKE: the syntax and the kinds of privileges",
     "pts": [
      "SQL supports access control through two commands. <b>GRANT</b> <b>gives</b> users privileges to base tables and views. <b>REVOKE</b> <b>cancels</b> (takes away) privileges. The general form of each is in the box above, then the slide's two examples. The part in square brackets is optional.",
      "<b>Say it in words:</b> GRANT <i>what</i> ON <i>which table</i> <b>TO</b> <i>whom</i>; REVOKE <i>what</i> ON <i>which table</i> <b>FROM</b> <i>whom</i>. Giving goes with TO, taking goes with FROM. Writing <code>REVOKE ... TO</code> is a common mistake.",
      "<b>The privileges (book):</b><br>(1) <b>SELECT</b>: read all columns of the table, including columns added later by ALTER TABLE.<br>(2) <b>INSERT</b>: insert rows. INSERT (column) limits it to the named column.<br>(3) <b>UPDATE</b>: change values. UPDATE (column) limits it to the named column.<br>(4) <b>DELETE</b>: delete rows.<br>(5) <b>REFERENCES</b> (column): define foreign keys, in other tables, that refer to this column.",
      "<b>Two levels of privileges (slide):</b><br>(1) <b>Account level:</b> the DBA specifies the particular privileges that each account holds <b>independently of the relations</b> in the database. Example: the right to create tables.<br>(2) <b>Relation level (or table level):</b> the DBA can control the privilege to access <b>each individual relation or view</b>. Example: SELECT on EMPLOYEE.",
      "<b>Who starts with the privileges?</b> The user who <b>creates</b> a base table is its <b>owner</b>: he automatically has all privileges on it and the right to grant them to others. Only the owner of a schema can execute CREATE, ALTER and DROP on it; this right cannot be granted or revoked (book).",
      "<b>In real systems ‡:</b> standard SQL and many products accept <b>one table per GRANT</b>, so there you write two statements for two tables. In the exam write it as the slides do, with the tables separated by a comma."
     ],
     "code": "GRANT privileges ON Tables\nTO Users [WITH GRANT OPTION];\n\nREVOKE privileges ON Tables\nFROM Users;\n\n-- examples from the slide\nGRANT INSERT, DELETE\nON EMPLOYEE, DEPARTMENT\nTO A2 WITH GRANT OPTION;\n\nREVOKE INSERT ON EMPLOYEE FROM A2;"
    },
    {
     "h": "WITH GRANT OPTION: how privileges propagate",
     "pts": [
      "<b>Why REVOKE exists:</b> sometimes we want to grant a privilege <b>temporarily</b>. The owner of a relation may grant SELECT to a user for a specific task and then revoke it once the task is completed.",
      "<b>With or without the option:</b> when the owner A of a relation R grants a privilege on R to account B, it can be given <b>with or without the GRANT OPTION</b>. <b>With</b> it, B can <b>also grant that privilege on R to other accounts</b>. <b>Without</b> it, B can use the privilege but cannot pass it on.",
      "<b>Propagation:</b> B may grant the privilege to a third account C, also with GRANT OPTION, and so on. In this way privileges on R can propagate to other accounts <b>without the knowledge of the owner</b> of R.",
      "<b>Cascading revoke:</b> if the owner A now revokes the privilege from B, <b>all the privileges that B propagated</b> based on it should <b>automatically be revoked</b> by the system. So C loses it too."
     ]
    },
    {
     "h": "The slides' example: accounts A1, A2, A3 and A4",
     "pts": [
      "<b>The tables:</b> <code>EMPLOYEE(Name, Ssn, Bdate, Address, Sex, Salary, Dno)</code> with key Ssn, and <code>DEPARTMENT(Dnumber, Dname, Mgr_ssn)</code> with key Dnumber.",
      "<b>Step 1. Only A1 may create tables.</b> The DBA creates four accounts and issues:<pre>GRANT CREATETAB TO A1;</pre>This is an <b>account level</b> privilege. In SQL2 the same effect comes from:<pre>CREATE SCHEMA EXAMPLE\nAUTHORIZATION A1;</pre>(The slide has a typing mistake, CREATE SCHAMA ‡. CREATETAB is the slide's name for the right to create tables; standard SQL has no such word ‡.) A1 can now create tables under the schema EXAMPLE.",
      "<b>Step 2. A1 creates EMPLOYEE and DEPARTMENT.</b> A1 is then the <b>owner</b> of both, and has <b>all the relation privileges</b> on each of them.",
      "<b>Step 3. A2 may insert and delete</b> in both tables, but must <b>not</b> propagate this, so there is no grant option:<pre>GRANT INSERT, DELETE\nON EMPLOYEE, DEPARTMENT TO A2;</pre>",
      "<b>Step 4. A3 may retrieve from both tables and may propagate SELECT:</b><pre>GRANT SELECT\nON EMPLOYEE, DEPARTMENT\nTO A3 WITH GRANT OPTION;</pre>",
      "<b>Step 5. A3 passes it on to A4:</b><pre>GRANT SELECT ON EMPLOYEE TO A4;</pre>A4 can read EMPLOYEE but <b>cannot propagate</b> SELECT, because the GRANT OPTION was not given to A4.",
      "<b>Step 6. A1 revokes SELECT on EMPLOYEE from A3:</b><pre>REVOKE SELECT ON EMPLOYEE FROM A3;</pre>The DBMS must now <b>automatically revoke it from A4 too</b>, because A3 granted it to A4 and A3 does not have it any more. A3 <b>still has SELECT on DEPARTMENT</b>: only EMPLOYEE was named."
     ],
     "fig": [
      "db-accounts"
     ],
     "figAt": {
      "db-accounts": 6
     },
     "figH": {
      "db-accounts": "A1, A2, A3, A4: who holds what after each command"
     }
    },
    {
     "h": "The example continued: a view for A3 and one column for A4",
     "pts": [
      "<b>Step 7. Give A3 back a limited SELECT.</b> A3 may see only <b>NAME, BDATE and ADDRESS</b>, only for employees of <b>department 5</b>, and may propagate this. A1 first creates a view:<pre>CREATE VIEW A3EMPLOYEE AS\n  SELECT NAME, BDATE, ADDRESS\n  FROM EMPLOYEE\n  WHERE DNO = 5;</pre>Then A1 grants SELECT <b>on the view</b>, not on the table:<pre>GRANT SELECT ON A3EMPLOYEE\nTO A3 WITH GRANT OPTION;</pre>",
      "<b>What A3 really sees (checked by running it):</b> if EMPLOYEE holds Ali (Dno 5), Mona (Dno 4), Sara (Dno 5) and Omar (Dno 5), then <code>SELECT * FROM A3EMPLOYEE</code> shows <b>3 rows and 3 columns</b>: Ali, Sara and Omar, without Salary or Ssn. <code>SELECT * FROM EMPLOYEE</code> by A3 is refused.",
      "<b>The two jobs of the view:</b> the SELECT list hides <b>columns</b>, and the WHERE condition hides <b>rows</b>. This is the 'window' of the first section.",
      "<b>Step 8. A4 may update only the SALARY column:</b><pre>GRANT UPDATE ON EMPLOYEE (SALARY)\nTO A4;</pre>That is how the slide writes it. The course book and standard SQL put the column after the privilege:<pre>GRANT UPDATE (SALARY) ON EMPLOYEE\nTO A4;</pre>PostgreSQL, for example, refuses the slide's order ‡. Both mean the same in an answer.",
      "<b>Which privileges can name columns?</b> The slide: <b>UPDATE or INSERT</b> can specify particular attributes; the others (<b>SELECT, DELETE</b>) are <b>not attribute specific</b>. To limit SELECT to some columns, use a view. (Newer SQL versions also allow SELECT on columns ‡; answer as the slide says.)",
      "<b>Small print from the book:</b> Leah has only <code>UPDATE (rating)</code>. She can run <code>SET rating = 8</code>. She cannot run <code>SET age = 25</code> (another column), and cannot run <code>SET rating = rating - 1</code>, because reading the old value needs <b>SELECT</b>."
     ],
     "fig": [
      "db-view"
     ],
     "figAt": {
      "db-view": 2
     },
     "figH": {
      "db-view": "The view is a window: hide columns, hide rows"
     }
    },
    {
     "h": "The exam question with three users: both sides",
     "pts": [
      "<b>The question</b> (this year's lecture revision, Finals 2022/2023 first term and 2023/2024): X is the owner and gives Y insert, delete and select on Department and Instructor. Y propagates these privileges to Z. X disables the insert privilege from Z on Instructor.",
      "<b>Command 1, executed by X.</b> Y must be able to pass the privileges on, so <b>WITH GRANT OPTION is necessary</b>:<pre>GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO Y WITH GRANT OPTION;</pre>",
      "<b>Command 2, executed by Y:</b><pre>GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO Z;</pre>",
      "<b>Command 3, executed by X: the answer the question asks for.</b><pre>REVOKE INSERT ON Instructor\nFROM Z;</pre>Name only INSERT and only Instructor. Z should keep DELETE and SELECT on Instructor, and all three on Department. <b>Write this in the exam.</b>",
      "<b>The other side ‡:</b> the slides never say who may revoke from whom. In <b>standard SQL a user can cancel only a privilege that he himself granted</b> (the book: \"a GRANT command that was previously executed by the same user\"). Z got INSERT from <b>Y</b>, not from X. We ran command 3 in PostgreSQL: it is accepted, but Z <b>still has INSERT</b>.",
      "<b>What really stops Z in standard SQL ‡.</b> X acts on the privilege he gave to Y, with CASCADE. To let Y keep INSERT but lose the right to pass it on:<pre>REVOKE GRANT OPTION FOR INSERT\nON Instructor FROM Y CASCADE;</pre>To take INSERT from both Y and Z:<pre>REVOKE INSERT ON Instructor\nFROM Y CASCADE;</pre>Or Y, who gave it, runs command 3 himself.",
      "<b>How to get full marks:</b> write the three commands, say who executes each one, and if you like add one line: \"in standard SQL X revokes from Y with CASCADE, because Y granted it\". The same question came with the names <b>A, B and C</b>; only the letters change."
     ],
     "fig": [
      "db-exam3"
     ],
     "figAt": {
      "db-exam3": 5
     },
     "figH": {
      "db-exam3": "The three-users question, command by command"
     }
    },
    {
     "h": "REVOKE in detail: CASCADE, RESTRICT and the authorization graph (book)",
     "pts": [
      "<b>Full syntax:</b> see the box. One of <b>RESTRICT</b> or <b>CASCADE</b> must be chosen in the standard. <b>GRANT OPTION FOR</b> takes away only the right to pass the privilege on; the user keeps the privilege itself.",
      "<b>CASCADE:</b> also revokes every <b>abandoned</b> privilege. A privilege is abandoned when the privilege it was derived from is revoked. Example: Joe gives SELECT with grant option to Art, Art gives it to Bob. <code>REVOKE SELECT ON Sailors FROM Art CASCADE</code> by Joe: <b>Art and Bob both lose it</b>.",
      "<b>RESTRICT:</b> the command is <b>rejected</b> if revoking from the named users would leave other privileges abandoned. In the same example nothing changes, because Bob depends on Art.",
      "<b>Two sources:</b> Joe gives SELECT to Art and also directly to Bob; Art gives it to Bob too. When Joe revokes from Art with CASCADE, <b>Bob keeps it</b>, because he also received it independently from Joe.",
      "<b>Same grantor twice:</b> if Joe granted the same privilege to Art several times, <b>one REVOKE</b> cancels it. A repeated GRANT by the same grantor has no extra effect.",
      "<b>Privilege descriptor:</b> each GRANT adds one to a table kept by the DBMS. It holds: the <b>grantor</b>, the <b>grantee</b>, the <b>privilege</b> (with the object), and whether the <b>grant option</b> is included. When a user creates a table, a descriptor with <b>system</b> as the grantor is entered.",
      "<b>Authorization graph:</b> nodes are users, and an arc from user 1 to user 2 means user 1 granted a privilege to user 2. <b>Rule:</b> a user may keep a granting arc only if there is a <b>path from the System node</b> to him in which every arc has the same privilege <b>plus the grant option</b>.",
      "<b>Book example (Figures 7.1 and 7.2),</b> all with grant option: System to Joe, Joe to Art, Art to Bob, Bob to Art, Joe to Cal, Cal to Bob.<br>(1) Joe revokes from Art with CASCADE: the arc Joe to Art goes. The path System, Joe, Cal, Bob, Art still exists, so <b>everyone still holds SELECT</b>.<br>(2) Joe then revokes from Cal too: the arcs Joe to Cal and Cal to Bob go. Art and Bob now have only each other, with no path from System, so their arcs are removed. <b>Only Joe is left.</b>",
      "<b>Note ‡:</b> this circle (Bob granting back to Art) follows the SQL-92 rule in the book. Some systems, such as PostgreSQL, refuse a grant back to your own grantor, so the circle cannot be built there."
     ],
     "code": "REVOKE [GRANT OPTION FOR] privileges\nON object FROM users\n{RESTRICT | CASCADE}",
     "fig": [
      "db-graph"
     ],
     "figAt": {
      "db-graph": 7
     },
     "figH": {
      "db-graph": "Operate the graph: grant, revoke, and see who still holds SELECT"
     }
    },
    {
     "h": "Privileges on views, foreign keys and roles (book)",
     "pts": [
      "<b>Creating a view:</b> the creator must have SELECT on <b>every underlying table</b>. He can pass SELECT on the view to others only if he has SELECT <b>with the grant option on every underlying table</b>. If the view is updatable, he also gets on it the INSERT, DELETE or UPDATE he has on the single underlying table.",
      "<b>Example:</b> Joe gave Michael SELECT on Reserves (no option) and SELECT on Sailors with the option.<br>(1) A view that joins <b>Sailors and Reserves</b> (ActiveSailors): Michael can create and read it, but <b>cannot</b> grant it.<br>(2) A view on <b>Sailors only</b> (YoungSailors, age under 18): he <b>can</b> grant it to Eric and Guppy, who then read the view but <b>not the Sailors table</b>.",
      "<b>Three rules to remember:</b><br>(1) A view may be <b>dropped</b> because SELECT is revoked from the user who created it (and views built on it are dropped too). Giving SELECT back does not bring the view back.<br>(2) If the creator of a view <b>gains</b> privileges on the underlying table, he automatically gains them on the view.<br>(3) <b>REFERENCES is not SELECT.</b>",
      "<b>REFERENCES:</b> to create a foreign key that refers to the column bid of Boats, Fred needs <b>REFERENCES (bid)</b> on Boats; SELECT is not enough. Reason: a foreign key with NO ACTION can <b>prevent the owner from deleting</b> rows of Boats, and that is more than just reading. If Fred later loses REFERENCES, the <b>foreign key constraint is dropped</b> but his table stays.",
      "<b>New columns:</b> <code>GRANT INSERT ON Sailors</code> without column names also covers columns <b>added later</b> by ALTER TABLE. If you list the columns one by one, a new column is <b>not</b> covered.",
      "<b>A leak without reading:</b> a table constraint that checks <code>maxrating &gt;= (SELECT MAX(rating) FROM Sailors)</code> lets its creator guess the highest rating by trying values. So the creator of a constraint that refers to Sailors must have <b>SELECT on Sailors</b>.",
      "<b>Roles:</b> in real life privileges belong to a <b>job or role</b>. SQL:1999 supports roles: privileges are granted to the role, and the role is granted to users and to other roles. Privileges are formally given to <b>authorization ids</b>, which can denote one user or a group."
     ]
    },
    {
     "h": "Discretionary control, its drawback, and mandatory control",
     "pts": [
      "<b>Discretionary access control (DAC)</b> is based on <b>privileges</b> and on mechanisms for giving them to users: GRANT and REVOKE. DAC policies have a <b>high degree of flexibility</b>, which makes them suitable for a <b>large variety of application domains</b>.",
      "<b>Main drawback of DAC</b> models: their <b>vulnerability to malicious attacks</b>.",
      "<b>Trojan horse example (book):</b> a student creates a table MineAllMine and gives the instructor INSERT on it. He changes a program the instructor uses, so that it reads the Grades table and writes the result into MineAllMine. Every GRANT was respected, yet the secret grades reached the student.",
      "<b>Mandatory access control (MAC)</b> is based on <b>system-wide policies that individual users cannot change</b>. Each object gets a <b>security class</b>, each user or program (subject) gets a <b>clearance</b>, and rules decide reading and writing. The SQL standard does not support it (book). Classes: <b>top secret (TS), secret (S), confidential (C), unclassified (U)</b>.",
      "<b>Bell-LaPadula model, two rules</b> for a subject S and an object O, written in the box:<br>(1) <b>Simple Security Property (reading):</b> read only at your level or below: \"no read up\" ‡.<br>(2) <b>*-Property (writing):</b> write only at your level or above: \"no write down\" ‡.",
      "<b>Example:</b> TS clearance can read a table with class C; C clearance cannot read a TS table. A user with S clearance can write only objects of class S or TS.",
      "<b>MAC stops the Trojan horse:</b> Grades has class S, the instructor has clearance S, the student has only C. So MineAllMine has at most class C. When the instructor's program (clearance S) tries to write the grades into it, class(MineAllMine) is lower than class(program), so the <b>*-Property is violated</b> and the write is refused.",
      "If both controls are used, a user needs the <b>privilege from GRANT</b> <b>and</b> must satisfy the <b>security classes</b>."
     ],
     "formula": [
      "Read:  S reads O only if class(S) >= class(O)",
      "Write: S writes O only if class(S) <= class(O)",
      "TS > S > C > U"
     ],
     "fig": [
      "db-blp"
     ],
     "figAt": {
      "db-blp": 5
     },
     "figH": {
      "db-blp": "The Bell-LaPadula gate: read or write, allowed or refused?"
     }
    },
    {
     "h": "Encryption: symmetric, asymmetric and public-key",
     "pts": [
      "<b>Encryption:</b> the <b>encoding of the data by a special algorithm</b> that renders the data <b>unreadable by any program without the decryption key</b>.",
      "<b>Symmetric cryptography:</b> sender and receiver use the <b>same key</b>. <b>Asymmetric cryptography:</b> two keys, one for encryption and one for decryption. The <b>encryption key is the public key</b> and the <b>decryption key is the private key</b>.",
      "<b>Comparison:</b> asymmetric techniques are <b>more secure but expensive in terms of computational costs</b>.",
      "<b>When it is needed (book):</b> when the normal security of the DBMS is not adequate, for example an intruder <b>steals tapes</b> with data or <b>taps a communication line</b>. The stolen data is not intelligible to him.",
      "<b>DES (Data Encryption Standard),</b> in use since 1977, is symmetric: character substitutions and permutations with one secret key. Its <b>main weakness</b>: authorized users must be <b>told the key</b>, and the way it is communicated can be attacked.",
      "<b>Public-key encryption, RSA</b> (Rivest, Shamir, Adleman): each user has a <b>public encryption key known to everyone</b> and a <b>private decryption key known only to him</b>. Anyone encrypts a message for Sam with Sam's public key; only Sam can decrypt it. The secret key is never sent, so the weakness of DES is avoided.",
      "<b>Why RSA is safe:</b> it uses a <b>one-way function</b>. Checking whether a number is prime is easy, but finding the prime factors of a very large number is extremely hard. Sam publishes limit = p times q (two large primes) and e, and keeps d secret; computing d without p and q is very hard.",
      "<b>Proving who sent a message:</b> Sam first applies <b>his private key</b> to the order, then encrypts the result with the <b>company's public key</b>. The company opens it with <b>its private key</b>, then applies <b>Sam's public key</b>. If readable text appears, only Sam could have made it, and Sam cannot deny it."
     ],
     "table": [
      [
       "",
       "Symmetric",
       "Asymmetric (public-key)"
      ],
      [
       "Keys",
       "One key, the same for both sides",
       "Two keys: public encrypts, private decrypts"
      ],
      [
       "Example (book)",
       "DES",
       "RSA"
      ],
      [
       "Strong point",
       "Cheaper to compute",
       "More secure; the private key is never sent"
      ],
      [
       "Weak point",
       "The key must be told to the other side",
       "Expensive in computational costs"
      ]
     ],
     "fig": [
      "db-keys"
     ],
     "figAt": {
      "db-keys": 7
     },
     "figH": {
      "db-keys": "One key or two: follow the message"
     }
    }
   ],
   "cards": [
    [
     "Three objectives of a secure database application",
     "Secrecy: information closed to unauthorized users. Integrity: only authorized users may modify data. Availability: authorized users are not denied access."
    ],
    [
     "Three basic concepts of database security",
     "Authentication, authorization, access control."
    ],
    [
     "Authentication",
     "A mechanism that determines whether a user is who he or she claims to be."
    ],
    [
     "Authorization",
     "The granting of a right or privilege, which enables a subject to legitimately have access to a system or a system's objects."
    ],
    [
     "Access control",
     "A security mechanism (of a DBMS) for restricting access to a system's objects (the database) as a whole."
    ],
    [
     "Threat",
     "Any situation or event, whether intentional or unintentional, that will adversely affect a system and consequently an organization."
    ],
    [
     "Threats to databases (3)",
     "Loss of integrity, loss of availability, loss of confidentiality."
    ],
    [
     "Counter-measures (3)",
     "Access control, flow control, encryption."
    ],
    [
     "Flow control and covert channels",
     "Flow control prevents information from reaching unauthorized users. Covert channels are pathways for information to flow implicitly in ways that violate the security policy."
    ],
    [
     "DBA account: three capabilities",
     "Account creation, privilege granting, privilege revocation."
    ],
    [
     "Database audit and audit trail",
     "Audit: reviewing the log to examine all accesses and operations during a certain time period. Audit trail: a database log used mainly for security purposes."
    ],
    [
     "Syntax of GRANT",
     "GRANT privileges ON Tables TO Users [WITH GRANT OPTION];"
    ],
    [
     "Syntax of REVOKE",
     "REVOKE privileges ON Tables FROM Users;"
    ],
    [
     "WITH GRANT OPTION",
     "The receiver can also grant that privilege on the relation to other accounts."
    ],
    [
     "Account level and relation level privileges",
     "Account level: held by the account independently of the relations. Relation level: access to each individual relation or view."
    ],
    [
     "CASCADE and RESTRICT",
     "CASCADE also revokes all abandoned privileges. RESTRICT rejects the command if any privilege would become abandoned."
    ],
    [
     "Privileges that can name columns (slide)",
     "UPDATE and INSERT. SELECT and DELETE are not attribute specific."
    ],
    [
     "DAC: strength and drawback",
     "High degree of flexibility, suitable for a large variety of application domains. Drawback: vulnerability to malicious attacks."
    ],
    [
     "Bell-LaPadula rules",
     "Read O only if class(S) >= class(O) (Simple Security Property). Write O only if class(S) <= class(O) (*-Property)."
    ],
    [
     "Symmetric and asymmetric cryptography",
     "Symmetric: sender and receiver use the same key. Asymmetric: public key encrypts, private key decrypts; more secure but expensive to compute."
    ]
   ],
   "qa": [
    [
     "What are the main objectives when designing a secure database application?",
     "1) Secrecy: information should be closed to unauthorized users; for example a student should not examine other students' grades. 2) Integrity: only authorized users should be allowed to modify data; for example students see their grades but cannot change them. 3) Availability: authorized users should not be denied access; for example an instructor who wishes to change a grade can do so.",
     "Lecture revision questions; Revision sheet 2022/2023"
    ],
    [
     "Describe the basic concepts of database security.",
     "1) Authentication: a mechanism that determines whether a user is who he or she claims to be (login with id and password). 2) Authorization: the granting of a right or privilege, which enables a subject to legitimately have access to a system or a system's objects (for example GRANT SELECT). 3) Access control: a security mechanism of a DBMS for restricting access to a system's objects (the database) as a whole, handled by user accounts and passwords.",
     "Lecture revision questions; Revision sheet 2022/2023"
    ],
    [
     "Explain the SQL commands GRANT and REVOKE with an example of each.",
     "GRANT gives users privileges to base tables and views: GRANT privileges ON Tables TO Users [WITH GRANT OPTION]; Example: GRANT INSERT, DELETE ON EMPLOYEE, DEPARTMENT TO A2 WITH GRANT OPTION; With the grant option A2 can also give these privileges to others. REVOKE cancels privileges: REVOKE privileges ON Tables FROM Users; Example: REVOKE INSERT ON EMPLOYEE FROM A2; If A2 had passed the revoked privilege to others, the system revokes it from them too.",
     "Lecture revision questions; Revision sheet 2022/2023"
    ],
    [
     "Users X, Y, Z. X owns the database and gives Y insert, delete and select on Department and Instructor. Y propagates these privileges to Z. X disables the insert privilege from Z for Instructor. Write the commands.",
     "1) X runs: GRANT INSERT, DELETE, SELECT ON Department, Instructor TO Y WITH GRANT OPTION; 2) Y runs: GRANT INSERT, DELETE, SELECT ON Department, Instructor TO Z; 3) X runs: REVOKE INSERT ON Instructor FROM Z; This is the form the question asks for. Note ‡: in standard SQL a user cancels only what he granted himself, and Z got the privilege from Y, so there X would run REVOKE GRANT OPTION FOR INSERT ON Instructor FROM Y CASCADE; (Y keeps INSERT, Z loses it) or REVOKE INSERT ON Instructor FROM Y CASCADE; (both lose it).",
     "Lecture revision questions"
    ],
    [
     "What is a threat, what are the threats to databases, and how do we protect against them?",
     "A threat is any situation or event, whether intentional or unintentional, that will adversely affect a system and consequently an organization. Threats to databases: loss of integrity, loss of availability, loss of confidentiality. Counter-measures: 1) access control: user accounts and passwords restrict access to the database as a whole; 2) flow control: prevents information from flowing so that it reaches unauthorized users, for example through covert channels; 3) encryption: encodes sensitive data so that only users with the key can read it."
    ],
    [
     "Explain the intuition behind the two rules of the Bell-LaPadula model, and a breach that mandatory control prevents but discretionary control does not.",
     "Rule 1, read only if class(S) >= class(O): a user must not read data more sensitive than his clearance. Rule 2, write only if class(S) <= class(O): data must not be copied down to a less sensitive object, where users with a lower clearance could read it. Breach: a student changes the instructor's program so that it copies the Grades table into the student's own table. With GRANT and REVOKE only, every step is allowed. With mandatory control, Grades has class S and the student's table has at most class C, so the program (clearance S) may not write into it.",
     "Book 7.6.1, questions 1 and 2"
    ],
    [
     "Give a policy that needs discretionary control and cannot be enforced by mandatory control only. If a DBMS supports both, is encryption still needed?",
     "Two instructors have the same clearance S, and the grades of all courses have class S, but each one may see only the grades of his own course. The classes are equal, so mandatory rules allow both; only privileges (GRANT on a view of his own course) separate them. Encryption is still needed: both controls work inside the DBMS, so they do not help when an intruder steals the tapes or taps the communication line. (The first example is ours ‡; the reason for encryption is the book's.)",
     "Book 7.6.1, questions 3 and 4"
    ],
    [
     "What is the role of the DBA with respect to security?",
     "The DBA is the central authority and is responsible for the overall security of the system. He 1) creates new accounts with an id and a password; 2) grants and revokes privileges; 3) classifies users and data according to the policy of the organization, and with mandatory control assigns the security classes and the clearances; 4) maintains the audit trail, the log of updates with the user who made each one, and reviews it when tampering is suspected; 5) helps the owners of the data to develop the security policy.",
     "Book 7.6.1, question 5"
    ],
    [
     "What is public-key encryption? How does it differ from DES, and in what ways is it better?",
     "Each user has a public encryption key, known to everyone, and a private decryption key, known only to him. A message to Sam is encrypted with Sam's public key and only Sam can decrypt it. DES uses one secret key for both encryption and decryption, so the key must be told to every authorized user, and an intruder may catch it on the way. Public-key encryption is better because the private key is never sent, and because it can also prove who sent a message. Its price is a higher computational cost.",
     "Book 7.6.1, question 6"
    ],
    [
     "You sell paintings on the Internet. How can you be sure that the buyer is really Mary, how can your messages be verified without encrypting the text, and what does SSL add?",
     "The buyer: Mary logs in with an id and a password, or signs the order with her private key; you check it with her public key. Your messages: send the readable text with a signature made with your private key; Mary checks it with your public key, so the text itself is not encrypted. For a private talk about the price, public-key encryption needs no shared secret but costs more to compute, while symmetric encryption is fast but the key must first be exchanged safely. SSL ‡ combines them: the browser uses the shop's public key to agree on a fresh symmetric key, and the card number travels encrypted with it; the certification authority signs a certificate which proves that this public key really belongs to the shop.",
     "Book 7.6.2"
    ]
   ],
   "quiz": [
    {
     "q": "A clerk types an account id and a password, and the DBMS checks that he is really that person. Which basic concept is this?",
     "o": [
      [
       "Authorization",
       "Authorization comes after this step: it decides which privileges the known user has."
      ],
      [
       "Authentication",
       "Correct. Authentication determines whether a user is who he claims to be, for example by a password."
      ],
      [
       "Flow control",
       "Flow control stops information from reaching unauthorized users; it does not check an identity."
      ],
      [
       "Database audit",
       "An audit reviews the log after the operations were done; it is not the check at login."
      ]
     ],
     "a": 1
    },
    {
     "q": "The owner of COURSE runs <code>GRANT SELECT ON COURSE TO Mona;</code>. Which basic concept does this statement carry out?",
     "o": [
      [
       "Authentication",
       "Nobody's identity is checked by GRANT; that happens at login."
      ],
      [
       "Encryption",
       "The rows of COURSE are not encoded; Mona simply receives a right to read them."
      ],
      [
       "Authorization",
       "Correct. Authorization is the granting of a right or privilege to legitimately access an object."
      ],
      [
       "Recovery",
       "Recovery uses the log after a failure or a crash; it has nothing to do with giving rights."
      ]
     ],
     "a": 2
    },
    {
     "q": "A thief copies the salaries of all the employees, without changing anything. The database stays online. Which threat happened?",
     "o": [
      [
       "Loss of confidentiality",
       "Correct. Secret data reached an unauthorized person, while the data itself is unchanged and still reachable."
      ],
      [
       "Loss of integrity",
       "Integrity is lost when data is modified by someone who is not allowed to; here nothing was changed."
      ],
      [
       "Loss of availability",
       "Availability is lost when authorized users cannot reach the data; here the database stays online."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which of these is NOT one of the three counter-measures that protect databases against threats?",
     "o": [
      [
       "Access control",
       "It is on the slide's list: accounts and passwords restrict access to the database as a whole."
      ],
      [
       "Flow control",
       "It is on the slide's list: it stops information from flowing to unauthorized users."
      ],
      [
       "Encryption",
       "It is on the slide's list: it encodes sensitive data such as credit card numbers."
      ],
      [
       "Normalization",
       "Correct. Normalization reduces redundancy in the design of tables; it does not protect against intruders."
      ]
     ],
     "a": 3
    },
    {
     "q": "What are covert channels?",
     "o": [
      [
       "Encrypted lines between two DBMSs",
       "Encrypting a line protects the data; a covert channel is a leak that breaks the policy."
      ],
      [
       "Pathways for information to flow implicitly in ways that violate the security policy",
       "Correct. This is the slide's definition, and flow control is the counter-measure against them."
      ],
      [
       "Views that show only some of the columns of a table to a group of users",
       "A view is an official, controlled window on the data; it helps the policy and does not violate it."
      ],
      [
       "Accounts that have the capabilities of the DBA",
       "Those are system or super_user accounts, which are official accounts and not leaks."
      ]
     ],
     "a": 1
    },
    {
     "q": "How does a view help to protect sensitive data?",
     "o": [
      [
       "It encrypts the hidden columns with a private key",
       "A view encodes nothing; it only selects which rows and columns are shown."
      ],
      [
       "It makes a backup of the table at another site for safety",
       "Copies at other sites are replication; a view is only a definition over the base table."
      ],
      [
       "It gives access to a restricted version of the data rather than to the data itself",
       "Correct. The view is a window that shows a group of users only what is appropriate for them."
      ],
      [
       "It asks the user for a second password",
       "Passwords belong to the login process (access control), not to the definition of a view."
      ]
     ],
     "a": 2
    },
    {
     "q": "A hacking attempt is suspected, so the log is reviewed to examine all operations applied during last week. This is called:",
     "o": [
      [
       "a database audit",
       "Correct. An audit (the slide also says \"database checking\") reviews the log for a certain time period."
      ],
      [
       "privilege revocation",
       "Revocation takes a privilege away with REVOKE; reading the log changes no privileges."
      ],
      [
       "crash recovery",
       "Recovery also uses the log, but to repair the database after a failure, not to look for an intruder."
      ],
      [
       "account creation",
       "Creating an account gives a new user an id and a password; no operations are examined."
      ]
     ],
     "a": 0
    },
    {
     "q": "<code>GRANT CREATETAB TO A1;</code> lets A1 create tables and names no table. At which level is this privilege?",
     "o": [
      [
       "Relation level",
       "A relation level privilege is about one table or view, and this statement has no ON part."
      ],
      [
       "Account level",
       "Correct. The privilege is held by the account independently of the relations in the database."
      ],
      [
       "Column level",
       "Column privileges name an attribute, such as UPDATE on SALARY; no attribute appears here."
      ],
      [
       "View level",
       "No view is mentioned; privileges on views are counted with the relation level."
      ]
     ],
     "a": 1
    },
    {
     "q": "A1 grants SELECT on EMPLOYEE and DEPARTMENT to A3 with grant option. A3 grants SELECT on EMPLOYEE to A4. Then A1 runs <code>REVOKE SELECT ON EMPLOYEE FROM A3;</code>. Which statement is true, following the slides?",
     "o": [
      [
       "A4 can still read EMPLOYEE",
       "A4 got the privilege from A3, so the system revokes it from A4 automatically."
      ],
      [
       "A3 can still read EMPLOYEE through A4",
       "A privilege does not come back from the person who received it, and A4 has lost it too."
      ],
      [
       "A3 has lost SELECT on both tables",
       "The REVOKE names only EMPLOYEE, so DEPARTMENT is not touched."
      ],
      [
       "A3 can still read DEPARTMENT",
       "Correct. Only EMPLOYEE was named in the REVOKE, so SELECT on DEPARTMENT stays with A3."
      ]
     ],
     "a": 3
    },
    {
     "q": "A2 received INSERT and DELETE on EMPLOYEE without the GRANT OPTION. A2 tries to give INSERT on EMPLOYEE to A4. What happens?",
     "o": [
      [
       "A4 receives INSERT but cannot pass it on",
       "That would be the result if A2 had the grant option and granted without it."
      ],
      [
       "A4 receives INSERT, and A2 loses it",
       "Granting never moves a privilege from one user to another; and A2 may not grant here at all."
      ],
      [
       "A4 receives nothing, because A2 may not propagate the privilege",
       "Correct. Without the GRANT OPTION, A2 can use INSERT himself but cannot give it to another account."
      ],
      [
       "A4 receives INSERT and also DELETE",
       "A2 can give neither of the two, since both were granted without the option."
      ]
     ],
     "a": 2
    },
    {
     "q": "The owner wants Mona to change only the SALARY column of EMPLOYEE. Which statement, in the form of the slides, does this?",
     "o": [
      [
       "GRANT UPDATE ON EMPLOYEE (SALARY) TO Mona;",
       "Correct. UPDATE can name particular attributes. Standard SQL writes GRANT UPDATE (SALARY) ON EMPLOYEE ‡."
      ],
      [
       "GRANT UPDATE ON EMPLOYEE TO Mona WITH GRANT OPTION;",
       "This lets Mona change every column, and even pass the privilege on to others."
      ],
      [
       "GRANT SELECT ON EMPLOYEE (SALARY) TO Mona;",
       "SELECT is for reading, not for changing; and the slide says SELECT is not attribute specific."
      ],
      [
       "REVOKE UPDATE ON EMPLOYEE (SALARY) FROM Mona;",
       "REVOKE takes the privilege away, which is the opposite of what is wanted."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement correctly takes DELETE on Course away from user B?",
     "o": [
      [
       "REVOKE DELETE ON Course TO B;",
       "TO belongs to GRANT; taking away is written with FROM."
      ],
      [
       "REVOKE DELETE FROM Course ON B;",
       "ON and FROM are swapped: the table comes after ON and the user after FROM."
      ],
      [
       "REVOKE DELETE ON Course FROM B;",
       "Correct. The form is REVOKE privileges ON tables FROM users."
      ],
      [
       "DELETE FROM Course WHERE user = B;",
       "This DML statement deletes rows of the table; it does not change any privilege."
      ]
     ],
     "a": 2
    },
    {
     "q": "A grants a privilege to B with grant option, and B grants it to C. If A revokes it from B, C keeps the privilege, because C received it from B and not from A.",
     "o": [
      [
       "True",
       "The slide says the opposite: all the privileges that B propagated based on it are automatically revoked by the system."
      ],
      [
       "False",
       "Correct. C's privilege was based on B's privilege, so when B loses it, the system revokes it from C as well."
      ]
     ],
     "a": 1
    },
    {
     "q": "In symmetric cryptography, the sender and the receiver use the same key.",
     "o": [
      [
       "True",
       "Correct. One shared key encrypts and decrypts; DES is the book's example of this kind."
      ],
      [
       "False",
       "Two different keys, public and private, are the mark of asymmetric cryptography, not of symmetric."
      ]
     ],
     "a": 0
    },
    {
     "q": "You want to send Sam a secret message with public-key encryption. Which key do you use to encrypt it?",
     "o": [
      [
       "Your own private key",
       "Everyone has your public key and could open it, so the message would not be secret."
      ],
      [
       "Sam's private key",
       "Nobody except Sam knows this key; he uses it to decrypt the message."
      ],
      [
       "Your own public key",
       "Then only you could decrypt the message with your private key, and Sam could not read it."
      ],
      [
       "Sam's public key",
       "Correct. Anyone can encrypt with Sam's public key, and only Sam's private key can decrypt it."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the main drawback of DAC models according to the slides?",
     "o": [
      [
       "They are not flexible enough for most applications",
       "Flexibility is the strong point of DAC: it suits a large variety of application domains."
      ],
      [
       "They are vulnerable to malicious attacks",
       "Correct. The book's example is the Trojan horse, where every privilege is respected and data still leaks."
      ],
      [
       "They need a security class for every object in the database",
       "Security classes and clearances belong to mandatory access control, not to DAC."
      ],
      [
       "They cannot be used from SQL",
       "SQL supports DAC directly, through the GRANT and REVOKE commands."
      ]
     ],
     "a": 1
    },
    {
     "q": "EMPLOYEE has 7 columns and 4 rows: Ali (DNO 5), Mona (DNO 4), Sara (DNO 5), Omar (DNO 5). What does <code>SELECT * FROM A3EMPLOYEE;</code> show, if the view is defined by <code>SELECT NAME, BDATE, ADDRESS FROM EMPLOYEE WHERE DNO = 5</code>?",
     "o": [
      [
       "3 rows and 3 columns",
       "Correct. The condition keeps Ali, Sara and Omar, and the SELECT list keeps NAME, BDATE and ADDRESS."
      ],
      [
       "4 rows and 3 columns",
       "This forgets the condition DNO = 5, which removes Mona from department 4."
      ],
      [
       "3 rows and 7 columns",
       "The star means all columns of the view, and the view has only three of them."
      ],
      [
       "1 row and 3 columns",
       "Only Mona is outside department 5; one row is what the opposite condition would give."
      ]
     ],
     "a": 0
    },
    {
     "q": "X gives Y INSERT, DELETE and SELECT on Instructor with grant option, and Y gives all three to Z. X then runs <code>REVOKE INSERT ON Instructor FROM Y CASCADE;</code>. What does Z hold on Instructor?",
     "o": [
      [
       "INSERT, DELETE and SELECT",
       "INSERT was derived from Y's privilege, so CASCADE takes it from Z as well."
      ],
      [
       "INSERT only",
       "INSERT is exactly the privilege that was revoked; the other two were not named."
      ],
      [
       "DELETE and SELECT",
       "Correct. Only INSERT was revoked from Y and, by CASCADE, from Z; the other two privileges stay."
      ],
      [
       "Nothing",
       "CASCADE follows the chain of users, but only for the privilege that is named, which is INSERT."
      ]
     ],
     "a": 2
    },
    {
     "q": "The main objectives when designing a secure database application (is/are):",
     "o": [
      [
       "Secrecy: Information should be closed to unauthorized users.",
       "It is one of the three objectives, but integrity and availability are objectives as well."
      ],
      [
       "Integrity: Only authorized users should be allowed to modify data.",
       "It is one of the three objectives, but secrecy and availability are objectives as well."
      ],
      [
       "Availability",
       "It is one of the three objectives (authorized users should not be denied access), but secrecy and integrity are too."
      ],
      [
       "All of the mentioned",
       "Correct. The slide lists exactly three objectives: secrecy, integrity and availability (L9, Introduction to Database Security)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    },
    {
     "q": "SQL supports access control to give users privileges using the REVOKE command.",
     "o": [
      [
       "True",
       "SQL does support access control, but the command for giving is GRANT ... TO; REVOKE ... FROM takes privileges away."
      ],
      [
       "False",
       "Correct. Privileges are given with GRANT. REVOKE cancels privileges that were given before (L9, Access Control)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 10,
   "title": "Chapter 8: Schema Refinement and Normal Forms",
   "notes": [
    {
     "h": "Redundancy and the four problems it causes",
     "pts": [
      "<b>Redundancy</b> is storing the same information redundantly, that is, <b>in more than one place within a database</b>. It is the root cause of the problems of this chapter.",
      "<b>1. Redundant storage:</b> some information is stored repeatedly (waste of space).",
      "<b>2. Update anomaly:</b> if one copy of such repeated data is updated, an inconsistency is created unless all copies are similarly updated.",
      "<b>3. Insertion anomaly:</b> it may not be possible to store some information unless some other information is stored as well.",
      "<b>4. Deletion anomaly:</b> it may not be possible to delete some information without losing some other information as well. (The slide prints this item only as \"anomalies\"; its name is <b>deletion</b>, as in the book ‡)",
      "<b>How we find them:</b> integrity constraints (IC), in particular <b>functional dependencies</b>, can be used to identify schemas with such problems and to suggest refinements.",
      "<b>How we solve them:</b> the main refinement technique is <b>decomposition</b>: replacing ABCD with, say, AB and BCD, or ACD and ABD. The full process of reaching good relations is called normalization."
     ]
    },
    {
     "h": "Functional dependency (FD) and the relation Hourly_Emps",
     "pts": [
      "A <b>functional dependency X → Y</b> is an integrity constraint: X <b>determines</b> Y. For a given value of X there is <b>only one</b> permissible value of Y. If two tuples have the same X, they must have the same Y.",
      "The example relation is Hourly_Emps(ssn, name, lot, rating, hourly_wages, hours_worked). The table shows its five tuples.",
      "The <b>key</b> is <b>ssn</b>. In addition, the hourly wages attribute is <b>determined by the rating</b> attribute: rating → hourly_wages. For a given rating there is only one permissible hourly wage: rating 8 gives 10 and rating 5 gives 7.",
      "This FD leads to redundancy: the fact \"rating 8 has wage 10\" is stored <b>three</b> times and the fact \"rating 5 has wage 7\" is stored <b>two</b> times.",
      "An FD is a rule about the <b>meaning</b> of the data, so it must hold in every instance. One table can show that an FD is <b>broken</b> (same X, different Y), but one table cannot prove that it always holds ‡",
      "An FD X → Y is called <b>trivial</b> when Y is part of X, for example (SSN, Pno) → SSN. It is always true and tells us nothing new (book exercise 8.3.2 ‡)"
     ],
     "table": [
      [
       "ssn",
       "name",
       "lot",
       "rating",
       "hourly_wages",
       "hours_worked"
      ],
      [
       "123-22-3666",
       "Attishoo",
       "48",
       "8",
       "10",
       "40"
      ],
      [
       "231-31-5368",
       "Smiley",
       "22",
       "8",
       "10",
       "30"
      ],
      [
       "131-24-3650",
       "Smethurst",
       "35",
       "5",
       "7",
       "30"
      ],
      [
       "434-26-3751",
       "Guldu",
       "35",
       "5",
       "7",
       "32"
      ],
      [
       "612-67-4134",
       "Madayan",
       "35",
       "8",
       "10",
       "40"
      ]
     ],
     "fig": [
      "db-fd-test"
     ],
     "figAt": {
      "db-fd-test": 5
     },
     "figH": {
      "db-fd-test": "Choose X and Y: does the table break X → Y?"
     }
    },
    {
     "h": "The anomalies shown on Hourly_Emps",
     "pts": [
      "<b>Redundant storage:</b> the rating value 8 corresponds to the hourly wage 10, and this association is repeated three times.",
      "<b>Update anomaly:</b> the hourly wage in the first tuple (Attishoo) could be updated without making a similar change in the second tuple (Smiley). Then rating 8 has two wages: the data is inconsistent.",
      "<b>Insertion anomaly:</b> we cannot insert a tuple for an employee unless we know the hourly wage for the employee's rating value. Also, we cannot record the wage of a new rating until there is an employee with that rating.",
      "<b>Deletion anomaly:</b> if we delete all tuples with a given rating value (the tuples for Smethurst and Guldu) we lose the association between that rating value and its hourly wage: nobody knows any more that rating 5 is paid 7.",
      "<b>Can NULL values help? (book)</b> They <b>cannot</b> help with redundant storage or update anomalies. They help with some insertion cases: a new employee can be stored with a NULL wage.",
      "But NULL is <b>not a general solution</b>: to record a wage without an employee, ssn would have to be NULL, and primary key fields cannot be NULL. The same reason stops it from solving the deletion anomaly."
     ],
     "fig": [
      "db-anomalies"
     ],
     "figAt": {
      "db-anomalies": 3
     },
     "figH": {
      "db-anomalies": "Update, insert, delete: one table against two"
     }
    },
    {
     "h": "The solution: decompose Hourly_Emps",
     "pts": [
      "<b>The essential idea:</b> many problems arising from redundancy can be addressed by replacing a relation with a collection of <b>smaller relations</b>.",
      "Hourly_Emps is decomposed into two relations. The FD rating → hourly_wages gets a relation of its own, and rating stays in the first relation to link them:<br><b>Hourly_Emps2</b>(ssn, name, lot, rating, hours_worked), key ssn<br><b>Wages</b>(rating, hourly_wages), key rating",
      "The table shows the new instance of Hourly_Emps2: the five employees without the wage column. Wages has only <b>two</b> tuples: (8, 10) and (5, 7).",
      "<b>Insertion solved:</b> we can record the hourly wage for any rating by adding a tuple to Wages, even if no employee has that rating now.",
      "<b>Update solved:</b> changing the wage of a rating means updating a <b>single</b> Wages tuple. This is more efficient than updating several tuples, and no inconsistency is possible.",
      "<b>Deletion solved:</b> deleting Smethurst and Guldu from Hourly_Emps2 leaves (5, 7) in Wages."
     ],
     "table": [
      [
       "ssn",
       "name",
       "lot",
       "rating",
       "hours_worked"
      ],
      [
       "123-22-3666",
       "Attishoo",
       "48",
       "8",
       "40"
      ],
      [
       "231-31-5368",
       "Smiley",
       "22",
       "8",
       "30"
      ],
      [
       "131-24-3650",
       "Smethurst",
       "35",
       "5",
       "30"
      ],
      [
       "434-26-3751",
       "Guldu",
       "35",
       "5",
       "32"
      ],
      [
       "612-67-4134",
       "Madayan",
       "35",
       "8",
       "40"
      ]
     ]
    },
    {
     "h": "Decomposition of a relation scheme and its problems",
     "pts": [
      "<b>Definition:</b> suppose that relation R contains attributes A1 ... An. A <b>decomposition</b> of R consists of replacing R by <b>two or more relations</b> such that:<br>(1) each new relation scheme contains a <b>proper subset</b> of the attributes of R;<br>(2) <b>every attribute of R</b> appears as an attribute of one of the new relations.",
      "Decomposing R means we will store instances of the relation schemes produced by the decomposition, <b>instead of</b> instances of R.",
      "It should be used judiciously. <b>Two questions must be asked:</b><br>(1) Do we need to decompose the relation? The <b>normal forms</b> answer this: in a normal form, certain kinds of problems cannot arise.<br>(2) What problems (if any) does the given decomposition cause?",
      "<b>Problem 1:</b> some <b>queries become more expensive</b>, because they must join the decomposed relations, e.g. find employee and department names.",
      "<b>Problem 2:</b> given instances of the decomposed relations, <b>we may not be able to reconstruct</b> the corresponding instance of the original relation.",
      "<b>Lossless-join property:</b> it enables us to recover any instance of the decomposed relation from corresponding instances of the smaller relations. A good decomposition must have it.",
      "<b>Dependency-preservation property (book):</b> it enables us to enforce any constraint on the original relation by enforcing constraints on each of the smaller relations, without joining them.",
      "<b>Tradeoff:</b> we must consider these issues versus redundancy. If the join queries are common and the performance penalty is not acceptable, we may choose to live with some redundancy and <b>not</b> decompose the relation."
     ]
    },
    {
     "h": "Lossless or not? A checked example",
     "pts": [
      "<b>Good split:</b> Hourly_Emps2 and Wages share <b>rating</b>, which is the key of Wages. The join gives back exactly the original 5 tuples.",
      "<b>Bad split:</b> keep Hourly_Emps2 but store the wage with the <b>lot</b>: LotWage(lot, hourly_wages) = (48, 10), (22, 10), (35, 7), (35, 10). Lot 35 has two wages, so lot is not a key.",
      "Now the join on lot gives 1 + 1 + 2 + 2 + 2 = <b>8 tuples</b>, not 5. The table shows the 3 wrong (spurious) ones. We have more rows but <b>less information</b>: nobody knows which wage is the real one.",
      "<b>Quick test for a split into two relations:</b> the common attributes must be a key of at least one of the two relations ‡"
     ],
     "table": [
      [
       "Spurious tuple (name)",
       "lot",
       "rating",
       "Wrong wage",
       "Real wage"
      ],
      [
       "Smethurst",
       "35",
       "5",
       "10",
       "7"
      ],
      [
       "Guldu",
       "35",
       "5",
       "10",
       "7"
      ],
      [
       "Madayan",
       "35",
       "8",
       "7",
       "10"
      ]
     ],
     "fig": [
      "db-join-play"
     ],
     "figAt": {
      "db-join-play": 3
     },
     "figH": {
      "db-join-play": "Join the pieces again: 5 tuples or 8?"
     }
    },
    {
     "h": "Normal forms: why we need them",
     "pts": [
      "The first question of schema refinement is <b>whether any refinement is needed</b>. If a relation is in a certain normal form (3NF etc.), it is known that certain kinds of problems are avoided or minimized. This helps us decide whether decomposing the relation will help.",
      "<b>Role of FDs in detecting redundancy.</b> Take R with three attributes A, B, C:<br><b>No FDs hold:</b> there is no redundancy here.<br><b>Given A → B:</b> several tuples could have the same A value, and if so, they will all have the same B value. That B value is repeated.",
      "<b>Normalization theory (book):</b> a set of concepts and rules that can help in the process of database design, to ensure the correctness of that design.",
      "The normal forms based on FDs are <b>1NF, 2NF, 3NF and BCNF</b> (Boyce-Codd). Their requirements are increasingly restrictive: every relation in BCNF is in 3NF, every relation in 3NF is in 2NF, and every relation in 2NF is in 1NF."
     ]
    },
    {
     "h": "First normal form (1NF)",
     "pts": [
      "<b>Definition:</b> a relation is said to be in 1NF <b>if and only if all attribute values are atomic</b>. Each field is an atomic value: one value that is not divided.",
      "1NF <b>disallows</b> composite attributes, multivalued attributes and <b>nested relations</b>: attributes whose values for an individual tuple are non-atomic.",
      "It is considered to be <b>part of the formal definition of a relation</b> in the basic relational model. This is what the slide means by \"All relations are in first normal form\": a table with a set inside one field is not a proper relation yet ‡",
      "<b>Example (table):</b> DEPARTMENT(Dname, Dnumber, Dmgr_ssn, Dlocations) with key Dnumber. Dnumber determines Dname and Dmgr_ssn, but the arrow to Dlocations is <b>dashed</b> in the figure: department 5 has a <b>set</b> of three locations. So it is <b>not in 1NF</b>."
     ],
     "table": [
      [
       "Dname",
       "Dnumber",
       "Dmgr_ssn",
       "Dlocations"
      ],
      [
       "Research",
       "5",
       "333445555",
       "{Bellaire, Sugarland, Houston}"
      ],
      [
       "Administration",
       "4",
       "987654321",
       "{Stafford}"
      ],
      [
       "Headquarters",
       "1",
       "888665555",
       "{Houston}"
      ]
     ]
    },
    {
     "h": "Three ways to bring DEPARTMENT to 1NF",
     "pts": [
      "<b>Way 1, separate relation:</b> remove the attribute Dlocations that violates 1NF and place it in a separate relation <b>DEPT_LOCATIONS</b> with the primary key {Dnumber, Dlocation}. There is one tuple for each location of a department. The non-1NF relation becomes two 1NF relations:<br>DEPARTMENT(Dname, Dnumber, Dmgr_ssn): 3 tuples<br>DEPT_LOCATIONS(Dnumber, Dlocation): 5 tuples (1, Houston), (4, Stafford), (5, Bellaire), (5, Sugarland), (5, Houston).",
      "<b>Way 2, expand the key:</b> keep one relation DEPARTMENT and make the primary key {Dnumber, Dlocation}, one row per location (table). It is in 1NF, but this solution <b>introduces redundancy</b>: Research and its manager are written three times.",
      "<b>Way 3, several columns:</b> if a maximum number of values is known (3 in this case), replace Dlocations by three atomic attributes Dlocation1, Dlocation2 and Dlocation3.",
      "<b>Disadvantages of way 3:</b> too many NULL values (here 4 NULLs: two for department 4 and two for department 1), spurious semantics about the ordering among the location values, and querying on this attribute becomes more difficult.",
      "<b>Way 1 is the best one:</b> no redundancy and no limit on the number of locations ‡ (it is the one printed in red on the slide)."
     ],
     "table": [
      [
       "Dname",
       "Dnumber (key)",
       "Dmgr_ssn",
       "Dlocation (key)"
      ],
      [
       "Research",
       "5",
       "333445555",
       "Bellaire"
      ],
      [
       "Research",
       "5",
       "333445555",
       "Sugarland"
      ],
      [
       "Research",
       "5",
       "333445555",
       "Houston"
      ],
      [
       "Administration",
       "4",
       "987654321",
       "Stafford"
      ],
      [
       "Headquarters",
       "1",
       "888665555",
       "Houston"
      ]
     ],
     "fig": [
      "db-first-nf"
     ],
     "figAt": {
      "db-first-nf": 4
     },
     "figH": {
      "db-first-nf": "DEPARTMENT and its three ways to 1NF"
     }
    },
    {
     "h": "Full functional dependence (FFD) and second normal form (2NF)",
     "pts": [
      "<b>Full Function Dependence (FFD):</b> an attribute Y is fully functionally dependent on attribute X <b>if and only if</b> Y is dependent on X <b>and not dependent on any proper subset of X</b>.",
      "<b>Lecture example:</b> if (SSN, PNO) → Hours and SSN → Hours, then Hours is <b>not FFD</b> on (SSN, PNO), because Hours is dependent on SSN, which is a subset of (SSN, PNO).",
      "In real life the same employee works different hours on different projects, so SSN → Hours is false and Hours <b>is</b> FFD on (SSN, Pno). That is the case in the Employee example of 3NF.",
      "<b>Second normal form:</b> a relation R is said to be in 2NF <b>if and only if all non-key attributes are FFD on the primary key</b> of the relation. (It must of course be in 1NF first.)",
      "A <b>non-key attribute</b> is an attribute that is not part of the key. A dependency on only a part of the key is called a partial dependency ‡",
      "<b>Remark:</b> any relation with a <b>simple primary key</b> (one attribute) is in 2NF. A key of one attribute has no smaller part to depend on.",
      "<b>How to fix a relation that is not in 2NF:</b> move the attributes that depend on a part of the key into a new relation with that part as its key, and keep the full key with the attributes that need all of it."
     ]
    },
    {
     "h": "Third normal form (3NF)",
     "pts": [
      "<b>Definition:</b> a relation is said to be in 3NF <b>if and only if</b>:<br>(1) all non-key attributes are <b>FFD on the primary key</b>, and<br>(2) all non-key attributes are <b>mutually independent</b> (no non-key attribute determines another one).",
      "<b>Example:</b> Employee(SSN, Name, Sex, Dno, Salary). SSN is the primary key and all employees in one department have the same salary.",
      "<b>The first constraint</b> holds: SSN → Name, SSN → Sex, SSN → Dno, SSN → Salary. The key is simple, so the relation is in 2NF.",
      "<b>The second constraint</b> fails: <b>Dno → Salary</b>. Two non-key attributes depend on each other (the figure calls it \"Mutual Dependence. So, it's not in 3rd NF\").",
      "So Employee is <b>in 2NF but not in 3NF</b>. The solution is to divide it into two relations without losing information:<br><b>R1</b>(SSN, Name, Sex, Dno) in 3NF<br><b>R2</b>(Dno, Salary) in 3NF<br>(The slide prints SNN in R1; it is SSN ‡)",
      "<b>Dno stays in R1</b> to link the two relations, and it is the key of R2. So the join on Dno gives the original relation back.",
      "The chain SSN → Dno → Salary is called a <b>transitive dependency</b> ‡. It is the usual way to recognise a relation that is 2NF but not 3NF."
     ]
    },
    {
     "h": "Full example: Employee with projects, from 1NF to 3NF",
     "pts": [
      "<b>The relation:</b> Employee(SSN, Pno, Name, Dno, Salary, Hours). The primary key is <b>(SSN, Pno)</b> because of the added Hours attribute, and all employees in one department have the same salary. (The slide forgets Pno in the list of attributes, although it is in the key ‡)",
      "<b>Step 1, write the dependencies:</b><br>(SSN, Pno) → Hours<br>SSN → Name, Dno, Salary<br>Dno → Salary",
      "<b>Step 2, check 2NF:</b> Name, Dno and Salary depend on <b>SSN alone</b>, a part of the key, so they are not FFD on (SSN, Pno). The relation is <b>not in 2NF</b> and therefore not in 3NF. (The figure draws their arrows from the whole box SSN, Pno; the real dependency starts at SSN, as the solution shows ‡)",
      "<b>Step 3, divide by the partial dependency:</b><br><b>R1</b>(SSN, Name, Dno, Salary), key SSN: in <b>2NF</b><br><b>R2</b>(SSN, Pno, Hours), key (SSN, Pno): in <b>3NF</b>",
      "<b>Step 4, check 3NF:</b> in R1, Dno → Salary holds between two non-key attributes, so R1 must be divided again:<br><b>R3</b>(SSN, Name, Dno), key SSN: in <b>3NF</b><br><b>R4</b>(Dno, Salary), key Dno: in <b>3NF</b>",
      "<b>Final answer: three relations</b>, R2, R3 and R4. R1 is not stored any more: it was replaced by R3 and R4."
     ],
     "fig": [
      "db-nf-steps"
     ],
     "figAt": {
      "db-nf-steps": 5
     },
     "figH": {
      "db-nf-steps": "From 1NF to 3NF: follow the red arrows"
     }
    },
    {
     "h": "How to solve any normal form question (new worked example)",
     "pts": [
      "<b>The question (ours):</b> Enroll(StId, CourseNo, SName, RoomNo, Building, Grade), key (StId, CourseNo). Each student has one name, each course is given in one room, each room is in one building, and a student has one grade in each course.",
      "<b>1. 1NF?</b> All values are atomic: yes.<br><b>2. Dependencies:</b> (StId, CourseNo) → Grade; StId → SName; CourseNo → RoomNo; RoomNo → Building.",
      "<b>3. 2NF?</b> No: SName depends on StId alone, and RoomNo and Building depend on CourseNo alone. Divide:<br>Student(StId, SName)<br>Course(CourseNo, RoomNo, Building)<br>Result(StId, CourseNo, Grade)",
      "<b>4. 3NF?</b> Student and Result: yes. Course: no, because RoomNo → Building. Divide Course into:<br>Course(CourseNo, RoomNo)<br>Room(RoomNo, Building)",
      "<b>Answer: 4 relations in 3NF.</b> Check: every attribute of Enroll still appears, and the join of the four gives Enroll back.",
      "The table is the whole method in one place."
     ],
     "table": [
      [
       "Form",
       "What to check",
       "If it fails"
      ],
      [
       "1NF",
       "All values atomic",
       "Move the multivalued attribute to a new relation with the key"
      ],
      [
       "2NF",
       "1NF, and every non-key attribute depends on the whole key",
       "New relation: the part of the key + what depends on it"
      ],
      [
       "3NF",
       "2NF, and non-key attributes are mutually independent",
       "New relation: the determining non-key attribute + what it determines"
      ],
      [
       "BCNF",
       "Every determinant is a candidate key",
       "New relation for the determinant that is not a candidate key"
      ]
     ],
     "fig": [
      "db-key-finder"
     ],
     "figAt": {
      "db-key-finder": 4
     },
     "figH": {
      "db-key-finder": "Key finder: what does this set determine?"
     }
    },
    {
     "h": "BCNF: Boyce-Codd normal form (course book)",
     "pts": [
      "This section is <b>only in the book</b> (8.2.7), not on the slides, and no final we have asks it. 3NF as defined above is not suitable to check a relation that has <b>more than one candidate key</b>. BCNF is suitable for any relation, regardless of the number of candidate keys.",
      "<b>Determinant:</b> any attribute (or attribute combination) on which some other attribute is fully functionally dependent.",
      "<b>Definition:</b> a relation R is in BCNF <b>if and only if every determinant is a candidate key</b>.",
      "<b>Example 1:</b> R(SSN, Name, Dno, Salary, Pno, Hours) has three determinants: (SSN, Pno), SSN and Dno. Only (SSN, Pno) is a candidate key, so R is not in BCNF.",
      "<b>Example 2:</b> WORKS(SSN, Name, Pno, Hours), where SSN is unique for each employee and Name is also unique for each employee.<br>Candidate keys: (SSN, Pno) and (Name, Pno).<br>Determinants: (SSN, Pno) → Hours; (Name, Pno) → Hours; SSN → Name; Name → SSN.",
      "SSN alone and Name alone are determinants but not candidate keys, so WORKS is <b>not in BCNF</b> and must be broken:<br>First suggestion: R1(SSN, Name) and R2(SSN, Pno, Hours).<br>Second suggestion: R1(SSN, Name) and R2(Name, Pno, Hours).",
      "<b>A special case of the book:</b> R(Dno, Dname, MSSN), where Dno and Dname are both unique. By the course definition Dname → MSSN is a dependency between non-key attributes, so the book says it is not in 3NF but needs no division. Dname is a candidate key, so R is in BCNF, and by the general definition of 3NF it is in 3NF too ‡"
     ]
    }
   ],
   "cards": [
    [
     "Redundancy",
     "Storing the same information in more than one place within a database."
    ],
    [
     "The four problems of redundancy",
     "1. Redundant storage. 2. Update anomaly. 3. Insertion anomaly. 4. Deletion anomaly."
    ],
    [
     "Update anomaly",
     "If one copy of repeated data is updated, an inconsistency is created unless all copies are similarly updated."
    ],
    [
     "Insertion anomaly",
     "It may not be possible to store some information unless some other information is stored as well."
    ],
    [
     "Deletion anomaly",
     "It may not be possible to delete some information without losing some other information as well."
    ],
    [
     "Functional dependency X → Y",
     "X determines Y: for a given value of X there is only one permissible value of Y."
    ],
    [
     "The FD in Hourly_Emps and the solution",
     "rating → hourly_wages. Decompose into Hourly_Emps2(ssn, name, lot, rating, hours_worked) and Wages(rating, hourly_wages)."
    ],
    [
     "Decomposition of a relation R",
     "Replacing R by two or more relations such that each new scheme contains a proper subset of the attributes of R, and every attribute of R appears in one of the new relations."
    ],
    [
     "Two problems of decomposition",
     "1. Some queries become more expensive (joins). 2. We may not be able to reconstruct the original instance from the decomposed relations."
    ],
    [
     "Lossless-join property",
     "We can recover any instance of the decomposed relation from corresponding instances of the smaller relations."
    ],
    [
     "Dependency-preservation property",
     "We can enforce any constraint on the original relation by enforcing constraints on each smaller relation, without joins."
    ],
    [
     "First normal form (1NF)",
     "A relation is in 1NF if and only if all attribute values are atomic."
    ],
    [
     "What does 1NF disallow?",
     "Composite attributes, multivalued attributes and nested relations."
    ],
    [
     "Full Function Dependence (FFD)",
     "Y is FFD on X if and only if Y is dependent on X and not dependent on any proper subset of X."
    ],
    [
     "Second normal form (2NF)",
     "A relation is in 2NF if and only if all non-key attributes are FFD on the primary key."
    ],
    [
     "Remark on a simple primary key",
     "Any relation with a simple (one-attribute) primary key is in 2NF."
    ],
    [
     "Third normal form (3NF)",
     "A relation is in 3NF if and only if all non-key attributes are FFD on the primary key and all non-key attributes are mutually independent."
    ],
    [
     "Three ways to put DEPARTMENT locations in 1NF",
     "1. Separate relation DEPT_LOCATIONS with key {Dnumber, Dlocation}. 2. Expand the key of DEPARTMENT with Dlocation (redundancy). 3. Columns Dlocation1, Dlocation2, Dlocation3 (NULLs, false ordering, harder queries)."
    ],
    [
     "Determinant",
     "Any attribute (or attribute combination) on which some other attribute is fully functionally dependent."
    ],
    [
     "BCNF (book)",
     "A relation is in BCNF if and only if every determinant is a candidate key."
    ]
   ],
   "qa": [
    [
     "The problems of redundancy and the solution",
     "Redundancy is storing the same information in more than one place within a database. Problems: (1) Redundant storage: some information is stored repeatedly, which wastes space. (2) Update anomaly: if one copy of repeated data is updated, an inconsistency is created unless all copies are similarly updated. (3) Insertion anomaly: it may not be possible to store some information unless some other information is stored as well. (4) Deletion anomaly: it may not be possible to delete some information without losing some other information as well. Example: in Hourly_Emps(ssn, name, lot, rating, hourly_wages, hours_worked) the rating determines the wage, so the wage is repeated with every employee. Solution: decomposition. Use the functional dependencies to find the problem and replace the relation by smaller relations: Hourly_Emps2(ssn, name, lot, rating, hours_worked) and Wages(rating, hourly_wages). Each wage is stored once, so the anomalies disappear.",
     "Revision sheet"
    ],
    [
     "Normal Forms: 1st Normal Form, 2nd Normal Form, 3rd Normal Form",
     "1NF: a relation is in 1NF if and only if all attribute values are atomic (no composite attributes, multivalued attributes or nested relations). 2NF: a relation is in 2NF if and only if all non-key attributes are FFD on the primary key; Y is FFD on X if it depends on X and not on any proper subset of X. Any relation with a simple primary key is in 2NF. 3NF: a relation is in 3NF if and only if all non-key attributes are FFD on the primary key and all non-key attributes are mutually independent. Example: Employee(SSN, Name, Sex, Dno, Salary) with Dno → Salary is in 2NF but not in 3NF; divide it into R1(SSN, Name, Sex, Dno) and R2(Dno, Salary).",
     "Revision sheet"
    ],
    [
     "Decomposition of a Relation Scheme and its problems",
     "Suppose R contains attributes A1 ... An. A decomposition of R consists of replacing R by two or more relations such that each new relation scheme contains a proper subset of the attributes of R, and every attribute of R appears as an attribute of one of the new relations. We then store instances of the new schemes instead of instances of R. Problems: (1) some queries become more expensive, e.g. find employee and department names, because a join is needed; (2) given instances of the decomposed relations, we may not be able to reconstruct the corresponding instance of the original relation (the split must have the lossless-join property). Tradeoff: we must consider these issues versus redundancy.",
     "Revision sheet"
    ],
    [
     "Define the term functional dependency.",
     "A functional dependency X → Y is an integrity constraint which says that the value of X determines the value of Y: for a given value of X there is only one permissible value of Y, so two tuples that agree on X must agree on Y. Example: rating → hourly_wages in Hourly_Emps: every employee with rating 8 has hourly wage 10.",
     "Book exercise 8.3.1"
    ],
    [
     "Why some functional dependencies are called trivial?",
     "Because the right side is already part of the left side, for example AB → A or SSN → SSN. If two tuples agree on AB they obviously agree on A, so the dependency holds in every relation and gives no information about the data. ‡",
     "Book exercise 8.3.2"
    ],
    [
     "Give a set of FDs for the relation schema R(A,B,C,D) with primary key AB: (a) under which R is in 1NF but not in 2NF, (b) under which R is in 2NF but not in 3NF.",
     "(a) AB → CD and B → C. C depends on B, a proper subset of the key, so C is not FFD on AB: 1NF but not 2NF. (b) AB → CD and C → D. No non-key attribute depends on A alone or B alone, so R is in 2NF; but the non-key attribute C determines the non-key attribute D, so R is not in 3NF. (Other correct sets exist, for example A → D for (a).)",
     "Book exercises 8.3.3 and 8.3.4"
    ],
    [
     "Consider the relation schema R(A,B,C), which has the FD B → C. If A is a candidate key for R, is it possible for R to be in BCNF? If so, under what conditions? If not, explain why not.",
     "Yes. BCNF needs every determinant to be a candidate key. B is a determinant because B → C, so R is in BCNF only if B is also a candidate key, that is, if B → A holds too. If B is not a candidate key, R is not in BCNF.",
     "Book exercise 8.3.5"
    ],
    [
     "Suppose we have a relation schema R(A,B,C) representing a relationship between two entity sets with keys A and B, and R has (among others) the FDs A → B and B → A. Explain what such a pair of dependencies means.",
     "A → B means each A entity is related to at most one B entity, and B → A means each B entity is related to at most one A entity. Together they say that the relationship is one-to-one (1:1), and both A and B are candidate keys of R. ‡",
     "Book exercise 8.3.6"
    ],
    [
     "Employee(SSN, Pno, Name, Dno, Salary, Hours) has the primary key (SSN, Pno), and all employees in one department have the same salary. Bring it to 3NF.",
     "Dependencies: (SSN, Pno) → Hours; SSN → Name, Dno, Salary; Dno → Salary. Name, Dno and Salary depend on SSN alone, so the relation is not in 2NF. Divide: R1(SSN, Name, Dno, Salary) in 2NF and R2(SSN, Pno, Hours) in 3NF. In R1, Dno → Salary, so R1 is not in 3NF. Divide it again: R3(SSN, Name, Dno) in 3NF and R4(Dno, Salary) in 3NF. Final relations: R2, R3, R4.",
     "Lecture example"
    ]
   ],
   "quiz": [
    {
     "q": "If (SSN, PNO) → Hours and SSN → Hours, then Hours is:",
     "o": [
      [
       "FFD on (SSN, PNO)",
       "Being dependent on the pair is not enough: full dependence also needs that no proper subset of the pair determines Hours."
      ],
      [
       "FFD on PNO only",
       "Nothing in the question says that PNO alone determines Hours; the given single-attribute dependency starts at SSN."
      ],
      [
       "Not FFD on (SSN, PNO)",
       "Correct. Hours is dependent on SSN, which is a proper subset of (SSN, PNO), so the dependence on the pair is not full."
      ],
      [
       "Independent of SSN",
       "The second given dependency, SSN → Hours, says exactly the opposite: SSN determines Hours."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "In Employee(SSN, Name, Sex, Dno, Salary), SSN is the primary key and all employees in one department have the same salary. The relation is in:",
     "o": [
      [
       "1NF but not 2NF",
       "The primary key SSN is one attribute, so no attribute can depend on a part of it; the relation is at least in 2NF."
      ],
      [
       "2NF but not 3NF",
       "Correct. All attributes are FFD on the simple key SSN, but Dno → Salary holds between two non-key attributes."
      ],
      [
       "3NF but not BCNF",
       "3NF needs the non-key attributes to be mutually independent, and here Dno determines Salary."
      ],
      [
       "BCNF",
       "Dno is a determinant of Salary but it is not a candidate key, so the BCNF condition fails as well."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Employee(SSN, Pno, Name, Dno, Salary, Hours) has the primary key (SSN, Pno). Why is it not in 2NF?",
     "o": [
      [
       "Because Hours depends on both SSN and Pno",
       "That is a full dependence on the whole key, which is exactly what 2NF wants, so it is not a violation."
      ],
      [
       "Because Dno determines Salary",
       "This dependency between two non-key attributes is the reason it fails 3NF; the 2NF test looks at parts of the key."
      ],
      [
       "Because the values of Name are not atomic",
       "Each field holds one value, so the relation is in 1NF; atomic values are not the problem in this example."
      ],
      [
       "Because Name, Dno and Salary depend on SSN alone",
       "Correct. SSN is a proper subset of the key (SSN, Pno), so these non-key attributes are not FFD on the primary key."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "R(A, B, C, D) has the primary key AB. Which set of FDs makes R in 1NF but not in 2NF?",
     "o": [
      [
       "AB → CD and B → C",
       "Correct. C depends on B, which is only a part of the key AB, so C is not FFD on the primary key."
      ],
      [
       "AB → CD and C → D",
       "Here both C and D need the whole key, so R is in 2NF; the dependency C → D breaks 3NF only."
      ],
      [
       "AB → CD only",
       "With only this dependency every non-key attribute is FFD on AB and nothing else holds, so R is even in 3NF."
      ],
      [
       "AB → CD and AB → A",
       "The second dependency is trivial, because A is part of AB; it changes nothing, so no 2NF violation appears."
      ]
     ],
     "a": 0,
     "src": "Book exercise 8.3.3"
    },
    {
     "q": "R(A, B, C, D) has the primary key AB. Which set of FDs makes R in 2NF but not in 3NF?",
     "o": [
      [
       "AB → CD and A → D",
       "D depends on A, a part of the key, so R is not even in 2NF. The question needs a relation that passes 2NF."
      ],
      [
       "AB → CD and B → CD",
       "Both non-key attributes depend on B alone, which is a partial dependency, so R stops at 1NF."
      ],
      [
       "AB → CD and C → D",
       "Correct. C and D are FFD on AB, so 2NF holds, but the non-key C determines the non-key D."
      ],
      [
       "AB → CD only",
       "No dependency between C and D is given, so they are mutually independent and R is in 3NF."
      ]
     ],
     "a": 2,
     "src": "Book exercise 8.3.4"
    },
    {
     "q": "In WORKS(SSN, Name, Pno, Hours) both SSN and Name are unique for each employee. What are the candidate keys?",
     "o": [
      [
       "SSN and Name",
       "Each one identifies the employee only. An employee can work on many projects, so SSN alone repeats and does not determine Hours."
      ],
      [
       "(SSN, Pno) and (Name, Pno)",
       "Correct. Either employee identifier together with the project number determines Hours and all the other attributes."
      ],
      [
       "(SSN, Name) only",
       "These two identify the same employee twice and say nothing about the project, so Hours is not determined."
      ],
      [
       "(SSN, Name, Pno) only",
       "This determines everything but it is not minimal: removing Name or SSN still leaves a key, so it is a superkey only."
      ]
     ],
     "a": 1,
     "src": "Book example"
    },
    {
     "q": "Any relation in 1NF whose primary key is one attribute is certainly in 3NF.",
     "o": [
      [
       "True",
       "A simple key guarantees 2NF only. A non-key attribute may still determine another one, as Dno determines Salary in Employee."
      ],
      [
       "False",
       "Correct. It is certainly in 2NF, but 3NF also needs the non-key attributes to be mutually independent."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the lecture's instance, rating 8 belongs to three employees. The wage of rating 8 changes from 10 to 12. How many tuples must be updated in Hourly_Emps, and how many in Wages after the decomposition?",
     "o": [
      [
       "1 and 1",
       "One updated tuple in Hourly_Emps would leave two employees of rating 8 with the old wage: this is the update anomaly itself."
      ],
      [
       "3 and 3",
       "Wages has one tuple per rating, not one per employee, so the second number cannot be three."
      ],
      [
       "5 and 2",
       "These are the total numbers of tuples in the two relations; the two employees and the wage of rating 5 do not change."
      ],
      [
       "3 and 1",
       "Correct. The wage 10 is repeated for Attishoo, Smiley and Madayan, but it is stored once in Wages."
      ]
     ],
     "a": 3
    },
    {
     "q": "In Hourly_Emps, the company fixes a wage for the new rating 10, but no employee has this rating yet, so the wage cannot be stored. This is:",
     "o": [
      [
       "An insertion anomaly",
       "Correct. The wage information cannot be stored unless other information, an employee, is stored as well."
      ],
      [
       "A deletion anomaly",
       "Nothing was deleted here. A deletion anomaly loses a fact when tuples are removed."
      ],
      [
       "An update anomaly",
       "No repeated copy is being changed. An update anomaly appears when only some copies are changed."
      ],
      [
       "A lossless join",
       "This is a good property of a decomposition, not a problem of a relation with redundancy."
      ]
     ],
     "a": 0
    },
    {
     "q": "OrderLine(OrderNo, ItemNo, ItemName, Price, Qty) has the key (OrderNo, ItemNo). ItemNo determines ItemName and Price; Qty needs both. Which design is in 3NF without losing information?",
     "o": [
      [
       "Item(ItemNo, ItemName, Price) and Orders(OrderNo, Qty)",
       "ItemNo is missing from the second relation, so nobody knows which item each quantity belongs to; the join is impossible."
      ],
      [
       "Line(OrderNo, ItemNo, ItemName) and Price(ItemNo, Price, Qty)",
       "ItemName still depends on a part of the key in Line, and Qty does not depend on ItemNo alone."
      ],
      [
       "Item(ItemNo, ItemName, Price) and Line(OrderNo, ItemNo, Qty)",
       "Correct. The partial dependency gets its own relation, the full key stays with Qty, and ItemNo links the two."
      ],
      [
       "Leave it as one relation",
       "ItemName and Price are repeated in every order of the item, so the relation is not even in 2NF."
      ]
     ],
     "a": 2
    },
    {
     "q": "Student(StId, SName, DeptNo, DeptHead) has the key StId, and each department has one head. How should it be divided to reach 3NF?",
     "o": [
      [
       "(StId, SName) and (DeptNo, DeptHead)",
       "The two relations have no common attribute, so the department of each student is lost."
      ],
      [
       "(StId, SName, DeptNo) and (DeptNo, DeptHead)",
       "Correct. DeptNo → DeptHead gets its own relation, and DeptNo stays with the student as the link."
      ],
      [
       "(StId, SName, DeptHead) and (DeptNo, DeptHead)",
       "The link is now the head. If one person heads two departments, we cannot tell the student's department."
      ],
      [
       "No division: the key is simple",
       "A simple key gives 2NF only. DeptNo and DeptHead are non-key attributes that depend on each other."
      ]
     ],
     "a": 1
    },
    {
     "q": "Four departments have 1, 2, 4 and 1 locations. The multivalued attribute is replaced by the columns Loc1, Loc2, Loc3, Loc4. How many NULL values appear?",
     "o": [
      [
       "4",
       "This is the number of columns (or departments). Count the empty cells: 16 cells minus the 8 real locations."
      ],
      [
       "16",
       "This is the number of all cells, 4 departments times 4 columns, including the ones that hold a location."
      ],
      [
       "8",
       "Correct. There are 4 × 4 = 16 cells and 1 + 2 + 4 + 1 = 8 locations, so 16 - 8 = 8 cells stay NULL."
      ],
      [
       "0",
       "Only the department with 4 locations fills all its columns; the other three leave empty cells."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the primary key of DEPT_LOCATIONS(Dnumber, Dlocation), where a department can have several locations and a location can hold several departments?",
     "o": [
      [
       "Dnumber",
       "Department 5 appears in three tuples (Bellaire, Sugarland, Houston), so Dnumber alone is not unique."
      ],
      [
       "Dlocation",
       "Houston appears with departments 1 and 5, so the location alone is not unique."
      ],
      [
       "Dmgr_ssn",
       "This attribute stays in DEPARTMENT; it is not a column of DEPT_LOCATIONS at all."
      ],
      [
       "Dnumber and Dlocation together",
       "Correct. Each pair of department and location appears once, so the key is composed of the two attributes."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which of these is NOT a valid decomposition of R(A, B, C, D)?",
     "o": [
      [
       "AB and BC",
       "Correct. Attribute D does not appear in any new relation, and every attribute of R must appear in one of them."
      ],
      [
       "AB and BCD",
       "Both contain a proper subset of the attributes and together they cover A, B, C and D. The slide uses this split."
      ],
      [
       "ACD and ABD",
       "Both are proper subsets and all four attributes appear. This is the second split written on the slide."
      ],
      [
       "AB, BC and CD",
       "Three relations are allowed (two or more), each is a proper subset and all four attributes appear."
      ]
     ],
     "a": 0
    },
    {
     "q": "A relation R(A, B, C) has the tuples (1, 5, 7), (1, 5, 8), (2, 5, 7), (3, 6, 9). Which functional dependency is NOT broken by this instance?",
     "o": [
      [
       "B → A",
       "The value B = 5 appears with A = 1 and with A = 2, so B does not determine A."
      ],
      [
       "A → B",
       "Correct. A = 1 always has B = 5, A = 2 has 5 and A = 3 has 6: each A has one B."
      ],
      [
       "A → C",
       "The value A = 1 appears with C = 7 and with C = 8, so this dependency is broken."
      ],
      [
       "B → C",
       "The value B = 5 appears with C = 7 and with C = 8, so B does not determine C."
      ]
     ],
     "a": 1
    },
    {
     "q": "If queries that need the join are very common, the designer may choose to live with some redundancy and not decompose the relation.",
     "o": [
      [
       "True",
       "Correct. The joins may cost more than we can accept, so the designer weighs the performance penalty against the redundancy."
      ],
      [
       "False",
       "The lecture allows this choice: decomposition is a tradeoff, not an order that must always be followed."
      ]
     ],
     "a": 0
    },
    {
     "q": "A relation is said to be in the (3rd NF) if and only if:",
     "o": [
      [
       "All non-key attributes are FFD on the Primary Key.",
       "Alone this is the condition of the second normal form; a dependency such as Dno → Salary could still exist."
      ],
      [
       "All non-key attributes are Mutually Independent.",
       "Alone it is not enough: a non-key attribute could still depend on only a part of the primary key."
      ],
      [
       "Both conditions: all non-key attributes are FFD on the Primary Key, and all are Mutually Independent.",
       "Correct. The definition needs both conditions together: full functional dependence on the primary key, and no dependence between non-key attributes (L10, Third Normal Form)."
      ],
      [
       "None of the mentioned",
       "The two conditions of the definition are written in the choices, so this is wrong."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "Redundancy is desired in a relational schema.",
     "o": [
      [
       "True",
       "Only a small controlled redundancy (denormalization) is accepted sometimes for performance; in general it is a problem, not a goal."
      ],
      [
       "False",
       "Correct. Redundancy wastes space and causes update, insertion and deletion anomalies; we remove it by normalization (L10, The Problems of Redundancy)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 11,
   "title": "Chapter 9: Parallel and Distributed Databases",
   "notes": [
    {
     "h": "From one computer to many sites: the definitions",
     "pts": [
      "<b>Centralized database:</b> resides on a <b>single hardware computer</b>, with its secondary storage devices such as disks. In recent years there has been a rapid trend toward distributing computer systems over <b>multiple sites connected via a communication network</b>.",
      "<b>Distributed database:</b> a <b>logically interrelated collection of shared data</b> (and a description of this data), <b>physically distributed over a computer network</b>.",
      "<b>Distributed DBMS (DDBMS):</b> the <b>software system</b> that permits the <b>management</b> of the distributed database and makes the <b>distribution transparent</b> to users.",
      "<b>In a distributed database:</b> data is stored in several <b>sites (nodes)</b>, geographically or administratively, across multiple systems, and <b>each site is running an independent DBMS</b>.",
      "<b>What do we get?</b> (1) Increased <b>availability and reliability</b>. (2) Increased <b>parallelism</b>.",
      "<b>Complications:</b><br>(1) <b>Query processing and optimization</b>: replication and fragmentation.<br>(2) <b>Increased update costs</b> and <b>concurrency control</b>: locking, deadlock, commit protocol, recovery.",
      "<b>Reliability and availability (book):</b> reliability is the probability that the system is <b>up at a particular moment</b> in time; availability is that the system is <b>continuously available during a time interval</b>. (Other books define the two the other way round ‡; use this book's words here.)"
     ]
    },
    {
     "h": "What is not a DDBMS, and the eight concepts",
     "pts": [
      "<b>What is not a DDBMS (three cases):</b><br>(1) It is not a <b>\"collection of files\"</b> that can be stored at each node of a computer network.<br>(2) A <b>multiprocessor</b> system based DBMS (<b>parallel database system</b>) is not a DDBMS.<br>(3) It is not a system wherein <b>data resides only at one node</b>.",
      "<b>Concepts, the data side:</b> (1) a collection of <b>logically-related shared data</b>; (2) data split into <b>fragments</b>; (3) fragments may be <b>replicated</b>; (4) fragments/replicas <b>allocated to sites</b>.",
      "<b>Concepts, the system side:</b> (5) sites linked by a <b>communications network</b>; (6) data at each site is <b>under control of a DBMS</b>; (7) DBMSs handle <b>local applications autonomously</b>; (8) each DBMS participates in <b>at least one global application</b>.",
      "<b>Local and global:</b> a local application uses only the data of its own site; a global application needs data from more than one site ‡. A bank branch that shows its own accounts works locally; a transfer between two branches at different sites is global."
     ]
    },
    {
     "h": "Architecture of a DDBMS",
     "pts": [
      "<b>Component architecture (slide figure):</b> two sites joined by a <b>computer network</b>. Site 1 has the full set: the <b>DDBMS</b>, the <b>DC</b>, the <b>LDBMS</b> with its own <b>DB</b>, and a copy of the <b>GDD</b>. Site 2 has the DDBMS, the DC and a GDD, but no local DB: a site may have no data of its own.",
      "<b>The three abbreviations:</b> <b>LDBMS</b> = Local DBMS component. <b>DC</b> = Data communication component. <b>GDD</b> = Global Data Dictionary, which describes the data of the whole distributed database ‡.",
      "<b>At the hardware level (book)</b> two things distinguish a DDBS from a centralized system: (1) there are <b>multiple computers, called sites or nodes</b>; (2) the sites are connected by a <b>communication network</b>. The sites can be in one building (<b>local area network</b>) or far apart (long-haul network).",
      "<b>Three software modules (book):</b><br>(1) <b>Data processor (DP):</b> responsible for <b>local data management</b> at a site, much like a centralized DBMS.<br>(2) <b>Application processor (AP):</b> responsible for most of the <b>distribution functions</b>; it reads the DDBMS catalog and processes all requests that access more than one site.<br>(3) <b>Communication software:</b> transmits commands and data among the sites.",
      "Some sites have both AP and DP, others only one. A site used mainly for the <b>DB function</b> is a <b>back-end machine</b>; a site used primarily for the <b>AP function</b> is a <b>front-end machine</b>."
     ]
    },
    {
     "h": "The ideal situation, transparency, and distributed processing",
     "pts": [
      "<b>Ideal situation:</b> a <b>single application</b> should be able to operate <b>transparently</b> on data that is: (1) spread across a variety of different <b>DBMSs</b>, (2) running on a variety of different <b>machines</b>, (3) supported by a variety of different <b>operating systems</b>, (4) connected by a variety of different <b>communication networks</b>. The distribution can be <b>geographical or local</b>.",
      "<b>Workable definition:</b> a distributed database system consists of a <b>collection of sites connected together via some kind of communications network</b>, in which:<br>(1) each site is a <b>database system site in its own right</b>;<br>(2) the sites agree to <b>work together</b>, so that a user at any site can access data anywhere in the network <b>exactly as if the data were all stored at the user's own site</b>.",
      "It is a <b>logical union of real databases</b>, a kind of <b>partnership among individual local DBMSs</b>. It is different from remote access or distributed processing systems. The slides assume <b>strict homogeneity</b> for a start.",
      "<b>Distribution transparency (book):</b> the AP hides the details of the distribution. The user writes global queries as though the database were <b>centralized</b>, <b>without specifying the sites</b> where the data resides.",
      "<b>Distributed processing:</b> a <b>centralized database that can be accessed over a computer network</b>. In the slide's figure four sites are on the network but <b>only one site has a DB</b>. In the distributed DBMS figure, <b>several sites have their own DB</b> (sites 1, 2 and 4)."
     ],
     "table": [
      [
       "System",
       "Where is the data?",
       "Key idea"
      ],
      [
       "Centralized database",
       "One computer",
       "Everything in one place"
      ],
      [
       "Distributed processing",
       "One site, reached over the network",
       "Only the access is distributed"
      ],
      [
       "Parallel DBMS",
       "One system with many processors and disks",
       "Operations run in parallel for performance"
      ],
      [
       "Distributed DBMS",
       "Several sites, each with its own DBMS",
       "Logically one database, distribution is transparent"
      ]
     ],
     "fig": [
      "db-where-data"
     ],
     "figAt": {
      "db-where-data": 4
     },
     "figH": {
      "db-where-data": "Four systems: where is the data?"
     }
    },
    {
     "h": "Parallel DBMS and its three architectures",
     "pts": [
      "<b>Parallel DBMS:</b> a DBMS running across <b>multiple processors and disks</b>, designed to execute operations <b>in parallel</b>, whenever possible, to <b>improve performance</b>.",
      "<b>Why:</b> it is based on the premise that single processor systems can no longer meet the requirements for cost-effective <b>scalability, reliability and performance</b>. It links multiple <b>smaller machines</b> to achieve the <b>same throughput as a single larger machine</b>, with greater scalability and reliability.",
      "<b>(a) Shared memory:</b> multiple CPUs are attached to an interconnection network and access a <b>common main memory</b> (and the disks). Low communication overhead and close to a normal machine, but it suits only a few tens of CPUs: <b>memory contention</b> becomes a bottleneck.",
      "<b>(b) Shared disk:</b> each CPU has a <b>private memory</b> and <b>direct access to all disks</b> through the interconnection network. Problem: large amounts of data are shipped through the network.",
      "<b>(c) Shared nothing:</b> each CPU has its <b>own memory and disk</b>; no two CPUs can access the same storage area, and all communication is through the network. The book calls it the <b>best architecture for large parallel database systems</b>, although the DBMS code needs more reorganization."
     ],
     "table": [
      [
       "Architecture",
       "Memory",
       "Disks"
      ],
      [
       "Shared memory",
       "Shared",
       "Shared"
      ],
      [
       "Shared disk",
       "Private",
       "Shared"
      ],
      [
       "Shared nothing",
       "Private",
       "Private"
      ]
     ],
     "fig": [
      "db-parallel-arch"
     ],
     "figAt": {
      "db-parallel-arch": 4
     },
     "figH": {
      "db-parallel-arch": "Three architectures and the road of one request"
     }
    },
    {
     "h": "Speed-up, scale-up and parallel queries (book)",
     "pts": [
      "<b>Interference</b> is the basic problem of shared memory and shared disk: when more CPUs are added, the existing ones are <b>slowed down</b> by contention for memory and network bandwidth. With an average slowdown of only 1 percent per additional CPU, the <b>maximum speed-up is 37</b>, and 1000 CPUs are only 4 percent as effective as a single CPU.",
      "<b>Speed-up:</b> for a <b>fixed database size</b>, more transactions are executed per second by adding CPUs. <b>Linear speed-up</b> (ideal): the time decreases in proportion to the increase in CPUs and disks. Example: 2 CPUs do 100 transactions per second, so 8 CPUs do 400.",
      "<b>Scale-up:</b> CPUs and disks are increased <b>in proportion to the amount of data</b> (or of transactions). <b>Linear scale-up</b> (ideal): the <b>performance is sustained</b>. Example: 10 GB on 2 CPUs takes 30 seconds, so 40 GB on 8 CPUs also takes 30 seconds.",
      "<b>Shared nothing gives linear speed-up and linear scale-up.</b> In Figure 9.3 the ideal curves are straight lines, and the \"sublinear\" curves show the real systems that do worse.",
      "<b>Parallelism inside one query, two kinds:</b><br>(1) <b>Pipelining:</b> the result of one operator flows into the next (a left-deep plan of joins).<br>(2) <b>Independent operations</b> run concurrently (a <b>bushy</b> plan: join A with B, and C with D, at the same time, then join the two results).",
      "<b>Quickest is not always cheapest:</b> in the bushy plan the time is the <b>longer</b> of the two first joins plus the final join, while the cost is the <b>sum</b> of all three. Example: 6 s and 4 s in parallel, then 3 s: time = 6 + 3 = 9 s, total work = 13 s. Some parameters, such as free processors and buffer space, are known only at run-time."
     ],
     "fig": [
      "db-speedup"
     ],
     "figAt": {
      "db-speedup": 3
     },
     "figH": {
      "db-speedup": "Add CPUs and watch the interference"
     }
    },
    {
     "h": "Advantages and disadvantages of DDBMSs",
     "pts": [
      "<b>Seven advantages:</b> (1) Organizational Structure, (2) Shareability and Local Autonomy, (3) Improved Availability, (4) Improved Reliability, (5) Improved Performance, (6) Economics, (7) Modular Growth. The slides give only the names; explanations 1 to 5 below follow the book.",
      "<b>Advantages 1 to 3 explained:</b><br>(1) <b>Organizational structure:</b> many applications are naturally distributed over different locations, such as bank branches.<br>(2) <b>Shareability and local autonomy:</b> each site controls its own data locally, while certain data can be accessed by other sites.<br>(3) <b>Improved availability:</b> one site may fail while the others continue in operation.",
      "<b>Advantages 4 to 7 explained:</b><br>(4) <b>Improved reliability:</b> only the data at the failed site cannot be accessed, and a replicated copy can replace it.<br>(5) <b>Improved performance:</b> each site has a smaller database and fewer transactions.<br>(6) <b>Economics:</b> several small computers can cost less than one large one ‡.<br>(7) <b>Modular growth:</b> a new site can be added without disturbing the others ‡.",
      "<b>Seven disadvantages:</b> (1) Complexity, (2) Cost, (3) Security, (4) Integrity Control More Difficult, (5) Lack of Standards, (6) Lack of Experience, (7) Database Design More Complex.",
      "<b>Disadvantages explained:</b> the software must hide distribution and keep the copies consistent (1); hardware, network and staff cost more ‡ (2); every site and the network must be secured ‡ (3); rules must be checked across sites ‡ (4); the designer must also decide fragmentation, replication and allocation (7).",
      "<b>Extra functions the DDBMS software must provide (book):</b> (1) access remote sites and transmit queries and data; (2) keep track of the distribution and replication in the catalog; (3) devise execution strategies for queries over several sites; (4) decide which copy of a replicated item to access; (5) maintain the consistency of the copies; (6) recover from site crashes and communication link failures."
     ]
    },
    {
     "h": "Types of DDBMS: homogeneous and heterogeneous",
     "pts": [
      "<b>Homogeneous DDBMS:</b> (1) all sites use the <b>same DBMS product</b>; (2) it is <b>much easier to design and manage</b>; (3) the approach provides <b>incremental growth</b> and allows <b>increased performance</b>.",
      "<b>The figure:</b> a query goes to the <b>global schema</b>; below it each site has its <b>local schema</b>, its DBMS and its DB; the DBMSs are linked by the network; one answer comes back to the user.",
      "<b>Heterogeneous DDBMS:</b> (1) sites may run <b>different DBMS products</b>; (2) it occurs when sites have <b>implemented their own databases</b> and <b>integration is considered later</b>; (3) <b>translations</b> are required; (4) the typical solution is to use <b>gateways</b>.",
      "<b>Translations are required to allow for:</b> (a) different hardware; (b) different DBMS products; (c) different hardware <b>and</b> different DBMS products. A <b>gateway</b> converts the language and data model of one DBMS into those of the other ‡.",
      "<b>The book's three factors that differentiate distributed systems:</b><br>(1) <b>Homogeneity:</b> if all DPs use identical software and all APs use the same software, the DDBMS is homogeneous; otherwise heterogeneous.<br>(2) <b>Local autonomy:</b> if all access must go through an AP there is no local autonomy; if local transactions may access a DP directly there is some.<br>(3) <b>Distribution transparency (schema integration):</b> high if the user sees one integrated schema without any information about fragmentation, replication or distribution; none if he sees them all."
     ],
     "table": [
      [
       "",
       "Homogeneous",
       "Heterogeneous"
      ],
      [
       "DBMS product",
       "Same at all sites",
       "May differ from site to site"
      ],
      [
       "How it starts",
       "Designed together",
       "Existing databases integrated later"
      ],
      [
       "Design and management",
       "Much easier",
       "Harder: translations are needed"
      ],
      [
       "Typical tool",
       "One global schema over equal DBMSs",
       "Gateways"
      ]
     ]
    },
    {
     "h": "Fragmentation: vertical, horizontal and mixed",
     "pts": [
      "<b>Distributed database design has two tools.</b> <b>Fragmentation:</b> a relation may be <b>divided into a number of sub-relations</b>, which are then distributed. <b>Replication:</b> a <b>copy of a fragment</b> may be maintained at <b>several sites</b>.",
      "<b>1. Vertical fragmentation:</b> (a) a <b>projection</b> on the relation, a subset of the <b>attributes</b>; (b) reconstruction by <b>join</b>; (c) updates require <b>no tuple migration</b>. Every vertical fragment must keep the <b>primary key</b>, otherwise the join is not lossless.",
      "<b>2. Horizontal fragmentation:</b> (a) a <b>selection</b> on the relation, a subset of the <b>tuples</b>; (b) the tuples are specified by a <b>condition on one or more attributes</b>; (c) reconstruction by <b>union</b>; (d) updates <b>may require tuple migration</b>.",
      "<b>3. Mixed fragmentation:</b> a fragment is a <b>Select-Project query</b> on the relation, so vertical and horizontal together. <b>Remark:</b> the original relation can be reconstructed by applying <b>union and outer join</b>.",
      "<b>The slide's relation</b> (call it Person ‡): (001, joe, NYC), (002, mary, NYC), (003, grace, EDI), with columns eid, name, city. <b>Horizontal by city</b> (\"local ownership\"): the two NYC rows are stored at the NYC site, and grace at the EDI site. Union of the two fragments gives the 3 rows again.",
      "<b>Vertical</b> on the same relation: V1(eid, name) and V2(eid, city), <b>3 rows each</b>. <code>V1 JOIN V2 ON V1.eid = V2.eid</code> gives the original back.",
      "<b>Mixed</b>: M1 = (eid, name) of the NYC rows, M2 = (eid, city) of the NYC rows, M3 = the whole EDI row. First join M1 with M2, then take the union with M3. We ran all three reconstructions: each returned exactly the original rows.",
      "<b>Tuple migration, example:</b> joe moves from NYC to EDI. In the horizontal design his tuple must be <b>deleted at the NYC site and inserted at the EDI site</b>. In the vertical design only the value of city changes in V2, and no tuple moves."
     ],
     "table": [
      [
       "",
       "Vertical",
       "Horizontal",
       "Mixed"
      ],
      [
       "Operation",
       "Projection",
       "Selection",
       "Select-Project"
      ],
      [
       "Subset of",
       "Attributes",
       "Tuples",
       "Both"
      ],
      [
       "Reconstruct by",
       "Join",
       "Union",
       "Union and outer join"
      ],
      [
       "Tuple migration",
       "Not required",
       "May be required",
       "May be required ‡"
      ]
     ],
     "code": "-- horizontal\nSELECT * FROM Person WHERE city = 'NYC';\nSELECT * FROM Person WHERE city = 'EDI';\n\n-- vertical (the key eid is in both)\nSELECT eid, name FROM Person;\nSELECT eid, city FROM Person;\n\n-- mixed\nSELECT eid, name FROM Person\nWHERE city = 'NYC';",
     "fig": [
      "db-fragments"
     ],
     "figAt": {
      "db-fragments": 7
     },
     "figH": {
      "db-fragments": "Cut the relation, rebuild it, then move joe"
     }
    },
    {
     "h": "Why fragment, and the disadvantages",
     "pts": [
      "<b>1. Usage:</b> applications work with <b>views rather than entire relations</b>, so a part of the relation is a natural unit.",
      "<b>2. Efficiency:</b> data is stored <b>close to where it is most frequently used</b>, and data that is <b>not needed</b> by local applications is <b>not stored</b>.",
      "<b>3. Parallelism:</b> with fragments as the unit of distribution, a transaction can be <b>divided into several subqueries that operate on fragments</b>.",
      "<b>4. Security:</b> data <b>not required</b> by local applications is not stored and so is <b>not available to unauthorized users</b>.",
      "<b>Two disadvantages:</b> (1) <b>Performance:</b> a global application that needs data from several fragments at different sites becomes slower ‡. (2) <b>Integrity:</b> integrity control is harder when the data a rule needs is in fragments at different sites ‡.",
      "<b>Do not mix:</b> performance is listed as a <b>disadvantage of fragmentation</b>, while \"improved performance\" is an <b>advantage of DDBMSs</b>. Local queries get faster; queries that must collect many fragments get slower."
     ]
    },
    {
     "h": "Replication: why, and the types of updates",
     "pts": [
      "<b>Replication:</b> fragments of a relation are replicated at <b>several sites</b>. Slide figure: R is fragmented into R1, R2, R3; <b>Site 1 holds R1 and R2, Site 2 holds R3 and R2</b>. If Site 1 fails, R2 and R3 are still available at Site 2, but R1 is not.",
      "<b>Why replication?</b><br>(1) Increase <b>availability/reliability</b>: if one site fails, another copy is there.<br>(2) Increase <b>parallelism</b>: faster query evaluation.<br>The slide lists a third line, <b>increased overhead on updates</b> (consistency): this is the <b>price</b> of replication, not a benefit.",
      "<b>Primary copy:</b> one copy is chosen as the main one. Examples: a <b>bank</b> account at the site in which it was <b>opened</b>; an <b>airline</b> flight at the site from which it <b>originates</b>.",
      "<b>1. Synchronous replication:</b> <b>all copies must be updated before the transaction commits</b>. Data distribution is <b>transparent</b> and the copies are <b>consistent</b>, but it is <b>expensive</b>.",
      "<b>2. Asynchronous replication:</b> copies are <b>periodically updated</b>. The modifying transaction may <b>commit before all copies have been changed</b>. Users are <b>aware of data distribution and consistency issues</b>. It is <b>cheaper</b>: current products follow this approach.",
      "<b>Asynchronous has two kinds:</b> (a) <b>Peer-to-peer replication:</b> several copies are <b>master copies</b>, so each of them can be updated. (b) <b>Primary site replication:</b> <b>only the primary is updateable</b>; the others follow it.",
      "<b>Worked example:</b> an account of 1000 has 3 copies, and a transaction withdraws 200. <b>Synchronous:</b> all three copies become 800, and only then the transaction commits; every reader sees 800. <b>Asynchronous (primary site):</b> the primary becomes 800 and the transaction commits; a reader of another copy may still see <b>1000</b> until the next periodic update."
     ],
     "table": [
      [
       "",
       "Synchronous",
       "Asynchronous"
      ],
      [
       "When are the copies updated?",
       "All, before the commit",
       "Periodically, may be after the commit"
      ],
      [
       "Consistency",
       "Copies always consistent",
       "Copies may differ for a while"
      ],
      [
       "Does the user notice the distribution?",
       "No, it is transparent",
       "Yes"
      ],
      [
       "Cost",
       "Expensive",
       "Cheaper, used by current products"
      ],
      [
       "Kinds on the slide",
       "None",
       "Peer-to-peer; primary site"
      ]
     ],
     "fig": [
      "db-sync-async"
     ],
     "figAt": {
      "db-sync-async": 6
     },
     "figH": {
      "db-sync-async": "Withdraw 200 from an account with three copies"
     }
    },
    {
     "h": "How much to replicate, and the COMPANY allocation example (book)",
     "pts": [
      "<b>Full replication:</b> the whole database at <b>every site</b>. The system works as long as <b>at least one site is up</b>, and global queries are answered locally. But an update must be performed on <b>every copy</b>, which slows updates drastically, and recovery is more expensive.",
      "<b>No replication (non-redundant allocation):</b> each fragment is stored at <b>exactly one site</b>. All fragments must be <b>disjoint</b>, except for the primary keys repeated among vertical (or mixed) fragments.",
      "<b>Partial replication:</b> between the two: <b>some fragments are replicated and others are not</b>. The number of copies of a fragment can range from one to the number of sites. The <b>replication schema</b> describes the replication; assigning each copy to a site is called <b>data distribution</b> (allocation).",
      "<b>The degree of replication depends on:</b> (1) the <b>performance and availability goals</b> of the system; (2) the <b>types and frequencies of transactions</b> submitted at each site.",
      "<b>COMPANY example, the sites:</b> three sites. Site 1 is the headquarters and holds everything. Site 2 is for department 5, Site 3 for department 4. Sites 2 and 3 mainly need Name, SSN, Salary and SuperSSN of their own employees, so EMPLOYEE is cut by a <b>mixed</b> fragmentation (rows of the department, some columns).",
      "<b>WORKS_ON has no department column,</b> so it is fragmented by two conditions through subqueries: the department of the <b>employee</b> and the department of the <b>project</b>. This gives 9 disjoint fragments, G1 to G9. The table shows how many of the 16 tuples fall in each (we recounted them).",
      "<b>Allocation:</b> a department's site stores the tuples of its <b>employees or its projects</b>. Site 2 stores 9 tuples (G1, G2, G3, and the empty G4, G7). Site 3 stores 7 tuples (G2, G5, G6, and the empty G4, G8). <b>G2 is at both sites</b>: an employee of department 5 on a project of department 4. So this is <b>partial replication</b>."
     ],
     "table": [
      [
       "WORKS_ON tuples",
       "Project of dept 5",
       "Project of dept 4",
       "Project of dept 1"
      ],
      [
       "Employee of dept 5",
       "G1: 7",
       "G2: 1",
       "G3: 1"
      ],
      [
       "Employee of dept 4",
       "G4: 0",
       "G5: 5",
       "G6: 1"
      ],
      [
       "Employee of dept 1",
       "G7: 0",
       "G8: 0",
       "G9: 1"
      ]
     ],
     "fig": [
      "db-site-fails"
     ],
     "figAt": {
      "db-site-fails": 2
     },
     "figH": {
      "db-site-fails": "A site fails: which fragments are left?"
     }
    },
    {
     "h": "Complicating factors, concurrency control and recovery problems",
     "pts": [
      "<b>Complicating factor 1, replicated data.</b> The DDBMS is responsible for: (a) <b>choosing one of the stored copies</b> of the requested data; (b) making sure that the <b>effect of an update is reflected on each copy</b>.",
      "<b>Complicating factor 2, consistency.</b> No site can have <b>instantaneous information</b> on the actions currently carried out at other sites, so <b>synchronizing transactions</b> at multiple sites is harder than in a centralized system. Other factors: complexity, cost, distribution of control, security.",
      "<b>Five problems of concurrency control and recovery. Problem 1, multiple copies of data items:</b> concurrency control is responsible for keeping the copies <b>consistent</b> ‡ (the sentence on the slide is cut), and the recovery method makes a copy consistent with the others if its site fails and recovers later.",
      "<b>Problem 2, failure of individual sites:</b> the DDBMS should <b>continue to operate</b> with its running sites. When a site recovers, its local database must be <b>brought up to date</b> with the other sites <b>before it rejoins</b> the system.",
      "<b>Problem 3, failure of communication links:</b> the system must deal with the failure of one or more of the links that connect the sites.",
      "<b>Problem 4, distributed commit:</b> a transaction uses databases at several sites and some sites fail <b>during the commit process</b>. The <b>two-phase commit protocol</b> is often used to deal with this problem.",
      "<b>Two-phase commit in short ‡:</b> phase 1, a coordinator asks every site \"can you commit?\" and each site writes its log and votes. Phase 2, if <b>all</b> vote yes the coordinator orders commit; if any votes no or does not answer, it orders abort.",
      "<b>Problem 5, distributed deadlock:</b> a deadlock may occur <b>among several sites</b>, so the techniques for dealing with deadlock must be extended."
     ],
     "fig": [
      "db-two-phase"
     ],
     "figAt": {
      "db-two-phase": 6
     },
     "figH": {
      "db-two-phase": "Two-phase commit: you choose the votes"
     }
    },
    {
     "h": "Lock management and distributed recovery (book)",
     "pts": [
      "<b>Three ways to distribute lock management:</b><br>(1) <b>Centralized:</b> a <b>single site</b> handles lock and unlock requests for <b>all objects</b>.<br>(2) <b>Primary copy:</b> one copy of each object is the primary; requests for any copy go to the lock manager at the <b>site of the primary copy</b>.<br>(3) <b>Fully distributed:</b> requests are handled at the <b>site where that copy is stored</b>.",
      "<b>Comparison:</b> centralized is <b>vulnerable to the failure of the single site</b>. Primary copy avoids that, but <b>reading</b> an object generally needs <b>two sites</b> (the primary copy's and the copy that is read). Fully distributed reads at one site, but a <b>write must set locks at all sites</b> where copies are modified; in the other two, a lock is set at <b>only one site</b>.",
      "<b>Which is best?</b> The <b>fully distributed</b> scheme is the most attractive if <b>reads are much more frequent than writes</b>, as is usually the case. Example: with 4 copies, a write needs locks at 4 sites in the fully distributed scheme and at 1 site in the primary copy scheme.",
      "<b>Why distributed recovery is more complicated:</b> (1) <b>new kinds of failure</b>: a communication link, or a remote site where a sub-transaction is executing; (2) <b>either all sub-transactions of a transaction commit or none does</b>, despite any combination of failures. A <b>commit protocol</b> guarantees this.",
      "<b>Is site Y down?</b> X sends a message to Y and gets no response from Y (the book writes \"from X\" by mistake ‡). Three explanations: (1) the message was <b>not delivered</b> to Y; (2) Y is <b>down</b>; (3) Y is running and <b>sent a response that was not delivered</b>. Without more messages X cannot know which one happened.",
      "<b>Before a transaction is committed,</b> every site must have recorded the local effects of the transaction <b>permanently in its local log on disk</b>, so that they cannot be lost."
     ]
    }
   ],
   "cards": [
    [
     "Distributed database",
     "A logically interrelated collection of shared data (and a description of this data), physically distributed over a computer network."
    ],
    [
     "Distributed DBMS (DDBMS)",
     "Software system that permits the management of the distributed database and makes the distribution transparent to users."
    ],
    [
     "What is not a DDBMS (3)",
     "A collection of files stored at each node; a multiprocessor based DBMS (parallel database system); a system where data resides only at one node."
    ],
    [
     "Distributed processing",
     "A centralized database that can be accessed over a computer network."
    ],
    [
     "Parallel DBMS",
     "A DBMS running across multiple processors and disks, designed to execute operations in parallel, whenever possible, to improve performance."
    ],
    [
     "Three parallel architectures",
     "Shared memory, shared disk, shared nothing."
    ],
    [
     "LDBMS, DC, GDD",
     "Local DBMS component, Data communication component, Global Data Dictionary."
    ],
    [
     "Seven advantages of DDBMSs",
     "Organizational structure; shareability and local autonomy; improved availability; improved reliability; improved performance; economics; modular growth."
    ],
    [
     "Seven disadvantages of DDBMSs",
     "Complexity; cost; security; integrity control more difficult; lack of standards; lack of experience; database design more complex."
    ],
    [
     "Homogeneous DDBMS",
     "All sites use the same DBMS product. Much easier to design and manage; incremental growth and increased performance."
    ],
    [
     "Heterogeneous DDBMS",
     "Sites may run different DBMS products, because they implemented their own databases and integration is considered later. Needs translations; typical solution: gateways."
    ],
    [
     "Fragmentation and replication",
     "Fragmentation: a relation is divided into sub-relations, which are then distributed. Replication: a copy of a fragment may be maintained at several sites."
    ],
    [
     "Vertical fragmentation",
     "Projection on the relation (subset of attributes). Reconstruction by join. Updates require no tuple migration."
    ],
    [
     "Horizontal fragmentation",
     "Selection on the relation (subset of tuples), specified by a condition on one or more attributes. Reconstruction by union. Updates may require tuple migration."
    ],
    [
     "Mixed fragmentation",
     "A fragment is a Select-Project query on the relation. Reconstruct by union and outer join."
    ],
    [
     "Why fragment? Disadvantages?",
     "Usage, efficiency, parallelism, security. Disadvantages: performance and integrity."
    ],
    [
     "Why replicate? At what price?",
     "Increased availability/reliability if one site fails, and increased parallelism (faster queries). Price: increased overhead on updates to keep consistency."
    ],
    [
     "Synchronous replication",
     "All copies must be updated before the transaction commits. Transparent and consistent, but expensive."
    ],
    [
     "Asynchronous replication",
     "Copies are periodically updated; the transaction may commit before all copies change. Cheaper. Kinds: peer-to-peer (master copies) and primary site (only the primary is updateable)."
    ],
    [
     "Two-phase commit",
     "The protocol often used for distributed commit: it makes all sites commit or none, even if some sites fail during the commit process."
    ]
   ],
   "qa": [
    [
     "Describe distributed databases.",
     "A distributed database is a logically interrelated collection of shared data (and a description of this data), physically distributed over a computer network. The DDBMS is the software system that permits its management and makes the distribution transparent to users. Data is stored at several sites, and each site is running an independent DBMS. Data is split into fragments, the fragments may be replicated, and they are allocated to sites linked by a communications network. Each DBMS handles local applications autonomously and participates in at least one global application. We gain availability, reliability and parallelism; the complications are query processing, update costs, concurrency control and recovery.",
     "Lecture revision question 1; Revision sheet 2022/2023"
    ],
    [
     "State the advantages and disadvantages of DDBMSs.",
     "Advantages: 1) organizational structure, 2) shareability and local autonomy, 3) improved availability, 4) improved reliability, 5) improved performance, 6) economics, 7) modular growth. Disadvantages: 1) complexity, 2) cost, 3) security, 4) integrity control more difficult, 5) lack of standards, 6) lack of experience, 7) database design more complex. Add a few words to each, for example: if one site fails the others continue (availability); each site has a smaller database (performance); fragmentation, replication and allocation must also be designed (design more complex).",
     "Lecture revision question 2; Book 9.13, question 4"
    ],
    [
     "Describe the types of DDBMS.",
     "Homogeneous: all sites use the same DBMS product; it is much easier to design and manage, provides incremental growth and allows increased performance. Heterogeneous: sites may run different DBMS products; it occurs when sites have implemented their own databases and integration is considered later. Translations are required to allow for different hardware, different DBMS products, or both. The typical solution is to use gateways.",
     "Lecture revision question 3; Revision sheet 2022/2023"
    ],
    [
     "Describe the types of data fragmentation, with an example.",
     "Vertical: a projection (subset of attributes), reconstruction by join, no tuple migration; the key is in every fragment. Horizontal: a selection (subset of tuples) specified by a condition on one or more attributes, reconstruction by union, updates may require tuple migration. Mixed: a Select-Project query, reconstruction by union and outer join. Example Person(eid, name, city): vertical (eid, name) and (eid, city); horizontal city = 'NYC' and city = 'EDI'; mixed: (eid, name) of the NYC rows only.",
     "Lecture revision question 4; Revision sheet 2022/2023"
    ],
    [
     "Why use fragmentation, and what are its disadvantages?",
     "1) Usage: applications work with views rather than entire relations. 2) Efficiency: data is stored close to where it is most frequently used, and data not needed by local applications is not stored. 3) Parallelism: a transaction can be divided into several subqueries that operate on fragments. 4) Security: data not required by local applications is not stored and so not available to unauthorized users. Disadvantages: performance (collecting data from several fragments is slower ‡) and integrity (rules are harder to check across sites ‡).",
     "Lecture revision question 5; Revision sheet 2022/2023"
    ],
    [
     "Why use replication, and what are the types of updates in replication?",
     "Why: it increases availability and reliability if one site fails, and increases parallelism, so query evaluation is faster. The price is a higher overhead on updates to keep the copies consistent. Types: 1) Synchronous: all copies must be updated before the transaction commits; transparent and consistent, but expensive. 2) Asynchronous: copies are periodically updated and the transaction may commit before all copies have been changed; users are aware of the distribution; cheaper, so current products follow it. It is peer-to-peer (several master copies) or primary site (only the primary is updateable).",
     "Lecture revision question 6; Revision sheet 2022/2023"
    ],
    [
     "What are the similarities and differences between parallel and distributed DBMSs?",
     "Similar: both use several processors and disks, both run parts of a query in parallel, and both aim at better performance and reliability. Different: a parallel DBMS is one DBMS on a multiprocessor system, built for performance, and its data placement follows performance only ‡. A distributed DBMS has several sites, each running an independent DBMS, connected by a communications network; data is placed also by local ownership, sites have local autonomy and continue when another site fails. The slide says that a parallel database system is not a DDBMS.",
     "Book 9.13, question 1"
    ],
    [
     "Define speed-up and scale-up. Why is a shared-nothing architecture attractive for parallel database systems?",
     "Speed-up: for a fixed database size, more CPUs give more transactions per second, or less time; it is linear if the time decreases in proportion to the added CPUs and disks. Scale-up: CPUs and disks grow in proportion to the data; it is linear if the performance is sustained. In shared memory and shared disk, added CPUs slow down the existing ones by contention (interference). In shared nothing each CPU has its own memory and disk, so there is almost no interference, and it has been shown to provide linear speed-up and linear scale-up.",
     "Book 9.13, questions 2 and 3"
    ],
    [
     "Explain global deadlock, phantom deadlock, and centralized against hierarchical deadlock detection.",
     "This goes beyond the slides and the book text ‡. Each site keeps a local waits-for graph. Global deadlock with three sites: at site 1 T1 waits for T2, at site 2 T2 waits for T3, at site 3 T3 waits for T1. No local graph has a cycle, but their union has the cycle T1, T2, T3, T1. Centralized detection sends all local graphs to one site: simple, but that site is a bottleneck and a single point of failure. Hierarchical detection groups the sites in a tree, and each parent joins the graphs of its children: nearby deadlocks are found cheaply, others take longer. A phantom deadlock is a cycle that no longer exists, seen because a graph arrived late, for example after T2 was already aborted.",
     "Book 9.13, questions 6 to 8"
    ],
    [
     "Explain the need for a commit protocol in a distributed DBMS.",
     "A transaction may run as sub-transactions at several sites. Either all of them must commit or none, even if a site or a communication link fails during the commit; otherwise money could be taken from an account at one site and never added at the other. A commit protocol guarantees this. The two-phase commit protocol is often used: first the coordinator asks all sites to prepare and vote, each site after writing its log on disk; then it orders commit only if all voted yes, otherwise abort (the details of the phases are ‡).",
     "Book 9.13, question 9"
    ]
   ],
   "quiz": [
    {
     "q": "Which sentence defines a distributed database?",
     "o": [
      [
       "Shared data that is logically interrelated and physically distributed over a computer network",
       "Correct. Logically it is one collection; physically it is spread over the sites of a network."
      ],
      [
       "Software that manages data at many sites and hides the distribution from the users",
       "This is the DDBMS, the software; the question asks about the database itself."
      ],
      [
       "Files of different types that are stored at each node of a computer network",
       "The slide says that a \"collection of files\" at each node is not a DDBMS."
      ],
      [
       "A database on one computer that has several processors and disks",
       "Several processors in one system describe a parallel DBMS, not a distributed database."
      ]
     ],
     "a": 0
    },
    {
     "q": "A company keeps its only database on a server in Cairo. The branches in Tanta and Aswan open it over the network. This is an example of:",
     "o": [
      [
       "a homogeneous DDBMS",
       "A DDBMS needs data at more than one site; here all of it is in Cairo."
      ],
      [
       "a shared-nothing parallel DBMS",
       "Shared nothing means many CPUs, each with its own memory and disk, inside one parallel system."
      ],
      [
       "distributed processing",
       "Correct. It is a centralized database that can be accessed over a computer network."
      ],
      [
       "full replication",
       "Full replication would put a copy of the whole database in Tanta and in Aswan too."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the component architecture of a DDBMS, what does GDD stand for?",
     "o": [
      [
       "General Data Distribution",
       "The figure's legend does not have this; distribution is the job of the whole DDBMS."
      ],
      [
       "Global Data Dictionary",
       "Correct. The legend gives LDBMS, DC and GDD = Global Data Dictionary."
      ],
      [
       "Group of Distributed DBMSs",
       "The local DBMS of a site is called LDBMS in the figure; GDD is a store of descriptions."
      ],
      [
       "Gateway for Different Data",
       "Gateways belong to heterogeneous systems; they are not a component in this figure."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a parallel system, every CPU has its own memory and its own disk, and the CPUs talk only through the network. Which architecture is it?",
     "o": [
      [
       "Shared memory",
       "In shared memory all the CPUs access one common main memory."
      ],
      [
       "Shared disk",
       "In shared disk the memory is private, but every CPU can access all the disks."
      ],
      [
       "Distributed processing",
       "That is a centralized database reached over a network, not an architecture of parallel DBMSs."
      ],
      [
       "Shared nothing",
       "Correct. No two CPUs can access the same storage area."
      ]
     ],
     "a": 3
    },
    {
     "q": "Two universities each built a database, one on Oracle and one on SQL Server. Later they link them into one system. Which type is it, and what is the typical solution?",
     "o": [
      [
       "Homogeneous, using fragmentation",
       "The DBMS products differ, so it is not homogeneous; and fragmentation does not translate anything."
      ],
      [
       "Heterogeneous, using gateways",
       "Correct. The products differ and integration came later, so translations through gateways are needed."
      ],
      [
       "Homogeneous, using gateways",
       "Gateways are right, but homogeneous means that all sites use the same DBMS product."
      ],
      [
       "Heterogeneous, using shared memory",
       "The type is right, but shared memory is an architecture of parallel DBMSs."
      ]
     ],
     "a": 1
    },
    {
     "q": "A bank opens a branch and simply adds a new site to its DDBMS, while the other sites go on working. Which advantage is this?",
     "o": [
      [
       "Modular growth",
       "Correct. The system grows by adding sites, without disturbing the ones that exist."
      ],
      [
       "Local autonomy",
       "Local autonomy means that each site controls its own data; here the point is growing."
      ],
      [
       "Improved reliability",
       "Reliability is about continuing after a failure, and nothing failed here."
      ],
      [
       "Integrity control",
       "Integrity control is on the list of disadvantages, because it becomes more difficult."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which of these is on the slide's list of <b>disadvantages</b> of DDBMSs?",
     "o": [
      [
       "Shareability",
       "Shareability and local autonomy are an advantage: sites can share data and still control their own."
      ],
      [
       "Economics",
       "Economics is the sixth advantage on the slide."
      ],
      [
       "Lack of experience",
       "Correct. The list has lack of standards and lack of experience."
      ],
      [
       "Organizational structure",
       "It is the first advantage: many organizations are naturally distributed."
      ]
     ],
     "a": 2
    },
    {
     "q": "Employee(ssn, name, salary, dno) is stored as <code>SELECT ssn, name FROM Employee</code> at one site and <code>SELECT ssn, salary, dno FROM Employee</code> at another. What is this?",
     "o": [
      [
       "Horizontal fragmentation",
       "Horizontal fragments are selected by a condition on rows, and there is no WHERE here."
      ],
      [
       "Mixed fragmentation",
       "Mixed needs a selection of rows as well as a projection; only columns are chosen here."
      ],
      [
       "Full replication",
       "Neither site has the whole relation, so nothing is fully replicated; only the key is repeated."
      ],
      [
       "Vertical fragmentation",
       "Correct. Each fragment is a projection, and the key ssn is in both for the join."
      ]
     ],
     "a": 3
    },
    {
     "q": "A relation is divided horizontally into two disjoint and complete fragments. Which operation gives the original relation back?",
     "o": [
      [
       "Join",
       "Join rebuilds vertical fragments, which share the primary key."
      ],
      [
       "Union",
       "Correct. The fragments hold different tuples with the same attributes, so we collect them by union."
      ],
      [
       "Projection",
       "Projection is the operation that makes vertical fragments; it does not rebuild a relation."
      ],
      [
       "Selection",
       "Selection is the operation that made these fragments, not the one that reverses it."
      ]
     ],
     "a": 1
    },
    {
     "q": "Person is fragmented by city: NYC rows at site A and EDI rows at site B. The city of employee 001 is changed from NYC to EDI. What must happen?",
     "o": [
      [
       "Nothing moves, only the value of city changes at site A",
       "Then a row with city EDI would stay in the NYC fragment and break its condition."
      ],
      [
       "The two fragments must be joined first",
       "Join is for vertical fragments; this update touches only one tuple."
      ],
      [
       "The tuple must move from site A to site B",
       "Correct. This is tuple migration: delete it at site A and insert it at site B."
      ],
      [
       "The tuple must be stored at both sites",
       "Keeping it at both sites would be replication, and site A holds only NYC rows."
      ]
     ],
     "a": 2
    },
    {
     "q": "A relation with 1000 tuples is fragmented vertically into two fragments that both contain the primary key. How many tuples does each fragment have?",
     "o": [
      [
       "1000",
       "Correct. A vertical fragment keeps every tuple, but only some of the attributes."
      ],
      [
       "500",
       "Splitting the tuples in halves would be a horizontal fragmentation."
      ],
      [
       "2000",
       "The two fragments together hold 2000 shorter tuples, but each one holds 1000."
      ],
      [
       "It depends on the condition",
       "A condition on the tuples belongs to horizontal fragmentation; a projection has none."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which reason for fragmentation says that \"applications work with views rather than entire relations\"?",
     "o": [
      [
       "Efficiency",
       "Efficiency is about storing data close to where it is most frequently used."
      ],
      [
       "Parallelism",
       "Parallelism is about dividing a transaction into subqueries that operate on fragments."
      ],
      [
       "Usage",
       "Correct. Usage is the first reason on the slide, with exactly this sentence."
      ],
      [
       "Security",
       "Security is about not storing data that local applications do not require."
      ]
     ],
     "a": 2
    },
    {
     "q": "A transaction changes a balance that is stored at 3 sites, and it may commit only after all 3 copies have the new value. Which kind of replication is it?",
     "o": [
      [
       "Asynchronous, primary site",
       "There the primary changes first and the transaction can commit before the other copies change."
      ],
      [
       "Synchronous",
       "Correct. All copies must be updated before the transaction commits."
      ],
      [
       "Asynchronous, peer-to-peer",
       "There are several master copies, but they are still updated periodically, after the commit."
      ],
      [
       "No replication",
       "With no replication a fragment is stored at exactly one site, and here there are 3 copies."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the difference between peer-to-peer and primary site replication?",
     "o": [
      [
       "Peer-to-peer is synchronous and primary site is asynchronous",
       "The slide lists both of them under asynchronous replication."
      ],
      [
       "Peer-to-peer copies whole relations, primary site copies fragments",
       "The difference is not about what is copied, but about which copy can be updated."
      ],
      [
       "In peer-to-peer nobody may update the copies",
       "It is the opposite: peer-to-peer has several master copies that can be updated."
      ],
      [
       "In peer-to-peer several copies are master copies; in primary site only the primary is updateable",
       "Correct. This is the slide's distinction inside asynchronous replication."
      ]
     ],
     "a": 3
    },
    {
     "q": "In asynchronous replication, the modifying transaction is allowed to commit before all copies have been changed.",
     "o": [
      [
       "True",
       "Correct. The copies are updated periodically, so a reader may see an old value for a while."
      ],
      [
       "False",
       "Waiting for all the copies before the commit is the rule of synchronous replication."
      ]
     ],
     "a": 0
    },
    {
     "q": "A multiprocessor system based DBMS (parallel database system) is a DDBMS.",
     "o": [
      [
       "True",
       "The slide lists it under \"What is not a DDBMS\": one system with many processors has no independent sites."
      ],
      [
       "False",
       "Correct. Many processors make a parallel system; a DDBMS has several sites, each with its own DBMS."
      ]
     ],
     "a": 1
    },
    {
     "q": "Some sites fail while a transaction that used several sites is being committed. Which technique is often used to deal with this problem?",
     "o": [
      [
       "The two-phase commit protocol",
       "Correct. It guarantees that all sites commit the transaction or none of them does."
      ],
      [
       "Vertical fragmentation",
       "It divides the attributes of a relation between sites and has nothing to do with a commit."
      ],
      [
       "A gateway",
       "A gateway translates between different DBMS products in a heterogeneous system."
      ],
      [
       "Pipelining",
       "Pipelining passes the result of one operator to the next one inside a query."
      ]
     ],
     "a": 0
    },
    {
     "q": "An airline keeps the primary copy of a flight as in the lecture's example. A flight goes from Cairo to Paris and stops in Rome. Where is its primary copy?",
     "o": [
      [
       "Paris",
       "Paris is the destination; the lecture uses the site where the flight originates."
      ],
      [
       "Rome",
       "Rome is only a stop on the way, neither the origin nor the rule of the example."
      ],
      [
       "All three cities equally",
       "Several equal master copies would be peer-to-peer; a primary copy is only one."
      ],
      [
       "Cairo",
       "Correct. The primary copy of a flight is at the site from which it originates."
      ]
     ],
     "a": 3
    },
    {
     "q": "Replication is the copy of fragment may be maintained at several sites.",
     "o": [
      [
       "True",
       "Correct. These are the words of the slide: Replication, a copy of fragment may be maintained at several sites (L11, Distributed Database Design)."
      ],
      [
       "False",
       "Dividing the relation into parts would be fragmentation; keeping copies of a part at several sites is replication, as stated."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Fragmentation is the relation which is divided into a number of sub-relations, which are then distributed.",
     "o": [
      [
       "True",
       "Correct. This is the slide's sentence: Relation may be divided into a number of sub-relations, which are then distributed (L11, Distributed Database Design)."
      ],
      [
       "False",
       "Keeping copies at several sites would be replication; dividing and distributing is fragmentation, as stated."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2024/2025",
   "meta": "2nd term · 2 hours · 60 marks · CS123 · 1st level CS · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
   "note": "Transcribed from two photos of the stamped paper (pages 1-2 and 2-2). The header adds the Arabic word مرجعي after the term. No official key exists: all answers are ours, from the lectures. In the last SQL line the paper prints \"r abas street\" (the 2021/2022 paper has \"4 abas street\"). In choice 10 the paper prints \"A and B.\"; here the two conditions are named.",
   "sections": [
    {
     "title": "Question One",
     "marks": "25 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>1.</b> Draw an Entity Relationship (ER) model for a Bank database that: Each BANK has a unique Code, a Name, and an Address. Each BANK is related to one or more BANK-BRANCHes, and the Brank-No is unique among each set of BANK-BRANCHes that are related to the same BANK. Each BANK-BRANCH has an Address and Branch Name. Each BANK-BRANCH has zero or more LOANS and zero or more ACCTS. Each ACCOUNT has an Acct-No (unique), Balance, and Type and is related to exactly one BANK-BRANCH and to at least one CUSTOMER. Each LOAN has a Loan-No (unique), Amount, and Type and is related to exactly one BANK-BRANCH and to at least one CUSTOMER. Each CUSTOMER has an SSN (unique), Name, Phone, and Address, and is related to zero or more accounts and to zero or more loans. Create an ER diagram for a database to represent this application. <i>(12 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>BANK</b>: Code (key, underlined); Name, Address.<br><b>BANK_BRANCH</b>: Branch_No (partial key, dashed underline); Branch_Name, Address. <b>Weak entity</b> (double rectangle): Branch_No is unique only among the branches of one bank, so it is a partial key (dashed underline).<br><b>ACCOUNT</b>: Acct_No (key, underlined); Balance, Type.<br><b>LOAN</b>: Loan_No (key, underlined); Amount, Type.<br><b>CUSTOMER</b>: SSN (key, underlined); Name, Phone, Address.<br><br><b>Relationships</b><br><span class=\"ltr\">BANK ═1═ &lt;&lt;HAS&gt;&gt; ═N═ BANK_BRANCH</span><br>Identifying relationship (double diamond). One or more branches for each bank; every branch belongs to one bank.<br><span class=\"ltr\">BANK_BRANCH ─1─ &lt;ACCTS&gt; ═N═ ACCOUNT</span><br>A branch has zero or more accounts (partial); an account belongs to exactly one branch (total).<br><span class=\"ltr\">BANK_BRANCH ─1─ &lt;LOANS&gt; ═N═ LOAN</span><br>A branch has zero or more loans; a loan belongs to exactly one branch.<br><span class=\"ltr\">ACCOUNT ═M═ &lt;ACCT_CUST&gt; ─N─ CUSTOMER</span><br>An account has at least one customer (total); a customer has zero or more accounts (partial).<br><span class=\"ltr\">LOAN ═M═ &lt;LOAN_CUST&gt; ─N─ CUSTOMER</span><br>A loan has at least one customer (total); a customer has zero or more loans (partial).<br><br><b>Words to look for:</b> the number goes beside the <b>other</b> entity, the line beside the entity that <b>starts</b> the sentence. \"Each ACCOUNT is related to exactly one BANK-BRANCH\": 1 beside BANK_BRANCH, double line beside ACCOUNT. \"At least one CUSTOMER\": many beside CUSTOMER, double line beside ACCOUNT. \"Each CUSTOMER is related to zero or more accounts\": many beside ACCOUNT, single line beside CUSTOMER. If you draw BANK_BRANCH as an ordinary entity you lose the sentence \"unique among each set of branches of the same bank\".<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>2.</b> Draw the Referential Constraints Schema of the previous (ERD) (the Bank database: BANK, BANK-BRANCH, ACCOUNT, LOAN, CUSTOMER). <i>(7 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>BANK</b> (<b>Code</b>*, Name, Address)<br><br><b>BANK_BRANCH</b> (<b>Bank_Code</b>*, <b>Branch_No</b>*, Branch_Name, Address)<br>FK: Bank_Code → BANK(Code)<br><br><b>ACCOUNT</b> (<b>Acct_No</b>*, Balance, Type, Bank_Code, Branch_No)<br>FK: Bank_Code, Branch_No → BANK_BRANCH(Bank_Code, Branch_No)<br><br><b>LOAN</b> (<b>Loan_No</b>*, Amount, Type, Bank_Code, Branch_No)<br>FK: Bank_Code, Branch_No → BANK_BRANCH(Bank_Code, Branch_No)<br><br><b>CUSTOMER</b> (<b>SSN</b>*, Name, Phone, Address)<br><br><b>ACCT_CUST</b> (<b>Acct_No</b>*, <b>SSN</b>*)<br>FK: Acct_No → ACCOUNT(Acct_No)<br>FK: SSN → CUSTOMER(SSN)<br><br><b>LOAN_CUST</b> (<b>Loan_No</b>*, <b>SSN</b>*)<br>FK: Loan_No → LOAN(Loan_No)<br>FK: SSN → CUSTOMER(SSN)<br><br><b>Why:</b> BANK_BRANCH is weak, so its key is the key of its owner BANK plus Branch_No. Each 1:N relationship puts the key of the 1 side as a foreign key on the N side (here the branch key has two columns). Each M:N relationship becomes a table of its own whose key is both foreign keys."
      },
      {
       "type": "written",
       "q": "<b>3.</b> Write SQL statements to answer the following questions (Bank database):<br>• Create the bank and customer tables.<br>• Retrieve the name and address of all customers.<br>• Add the values (305, nasr-city, r abas street, 1) to customer table. <i>(6 marks, 2 each)</i>",
       "ans": "<b>1. Create the two tables:</b><pre>CREATE TABLE BANK (\n  Code     INT          NOT NULL,\n  Name     VARCHAR(30)  NOT NULL,\n  Address  VARCHAR(50),\n  PRIMARY KEY (Code)\n);\nCREATE TABLE CUSTOMER (\n  SSN      CHAR(9)      NOT NULL,\n  Name     VARCHAR(30)  NOT NULL,\n  Phone    VARCHAR(15),\n  Address  VARCHAR(50),\n  PRIMARY KEY (SSN)\n);</pre><b>2. Retrieve:</b><pre>SELECT Name, Address\nFROM CUSTOMER;</pre><b>3. Insert:</b><pre>INSERT INTO CUSTOMER\n  (SSN, Name, Address, Phone)\nVALUES ('305', 'nasr-city',\n        'r abas street', '1');</pre>The paper gives four values without saying which column each one belongs to, so the column list is written: the table has four columns and the values must match them in number and order. Text values go between single quotes.<br><br>(L5, The CREATE TABLE command; L6, SELECT and INSERT)"
      }
     ]
    },
    {
     "title": "Question Two · Answer three questions only",
     "marks": "15 marks, 5 each",
     "items": [
      {
       "type": "written",
       "q": "<b>1.</b> Describe the basic concepts to database security.",
       "ans": "<b>1. Authentication:</b> a mechanism that determines whether a user is who he or she claims to be. Example: login with an account id and a password.<br><b>2. Authorization:</b> the granting of a right or privilege, which enables a subject to legitimately have access to a system or a system's objects. Example: <code>GRANT SELECT ON EMPLOYEE TO A3;</code><br><b>3. Access control:</b> a security mechanism (of a DBMS) for restricting access to a system's objects (the database) as a whole. It is handled by creating user accounts and passwords to control the login process.<br><br>(L9, Three basic concepts. The slide writes \"who demands to be\".)"
      },
      {
       "type": "written",
       "q": "<b>2.</b> What are the types of updates in replication?",
       "ans": "<b>1. Synchronous replication:</b> all copies must be updated <b>before the transaction commits</b>. Data distribution is transparent and the copies are always consistent, but it is expensive.<br><b>2. Asynchronous replication:</b> copies are <b>periodically updated</b>. The modifying transaction is allowed to commit before all copies have been changed. Users are aware of data distribution and of consistency issues. It is cheaper, so current products follow this approach. It has two kinds:<br><b>Peer-to-peer replication:</b> several copies are master copies.<br><b>Primary site replication:</b> only the primary copy is updateable.<br><br>(L11, Types of updates in replication)"
      },
      {
       "type": "written",
       "q": "<b>3.</b> State the problems of redundancy and the solution.",
       "ans": "<b>Redundancy</b> means storing the same information in more than one place within a database.<br><br><b>The problems:</b><br><b>1. Redundant storage:</b> some information is stored repeatedly, which wastes space.<br><b>2. Update anomaly:</b> if one copy of the repeated data is updated, an inconsistency is created unless all copies are similarly updated.<br><b>3. Insertion anomaly:</b> it may not be possible to store some information unless some other information is stored as well.<br><b>4. Deletion anomaly:</b> it may not be possible to delete some information without losing some other information as well.<br><br><b>Example:</b> Hourly_Emps(ssn, name, lot, rating, hourly_wages, hours_worked), where the rating determines the hourly wages. Rating 8 with wage 10 is repeated for three employees; changing it in one row only makes the data inconsistent; the wage of a new rating cannot be stored before an employee has it; deleting all employees with rating 5 loses its wage 7.<br><br><b>The solution: decomposition</b> (normalization). Use the functional dependencies to find the problem, then replace the relation with a collection of smaller relations:<br>Hourly_Emps2(ssn, name, lot, rating, hours_worked)<br>Wages(rating, hourly_wages)<br>Each wage is now stored once. Decomposition should be used judiciously: it must be possible to join the small relations back without losing information (lossless join), and some queries become more expensive.<br><br>(L10, The problems of redundancy)"
      },
      {
       "type": "written",
       "q": "<b>4.</b> Write code using java to connect to SQL Database where (databaseName=\"CS\", username =\"modern\", password =\"academy\").",
       "ans": "<b>Steps</b><br><b>1.</b> In SQL Server Management Studio, connect with SQL Server authentication, create the database <code>CS</code> and its tables.<br><b>2.</b> In NetBeans, create a new Java project.<br><b>3.</b> Right-click Libraries, choose Add JAR/Folder, and add the JDBC driver file <code>sqljdbc4.jar</code>.<br><b>4.</b> Right-click the project, choose New, Java Class, and name it <code>Sql</code>.<br><b>5.</b> Write the connection function: the url of the server and the database, the username, the password, then <code>DriverManager.getConnection</code>.<br><b>6.</b> Call it from <code>main</code> and run. It prints CONNECTED if the connection succeeds.<br><br><b>Code</b><pre>import java.sql.Connection;\nimport java.sql.DriverManager;\n\npublic class Sql {\n  public static Connection con;\n\n  public static void ConnectToSQL() {\n    try {\n      String url =\n        \"jdbc:sqlserver://localhost;\"\n        + \"databaseName=CS\";\n      String username = \"modern\";\n      String password = \"academy\";\n      con = DriverManager.getConnection(\n              url, username, password);\n      System.out.println(\"CONNECTED\");\n    } catch (Exception e) {\n      System.out.println(\n          \"ERROR Connection\");\n    }\n  }\n\n  public static void main(\n      String[] args) {\n    ConnectToSQL();\n  }\n}</pre>To run a statement after that: <code>Statement stmt = con.createStatement(); stmt.execute(sql);</code> and at the end <code>con.close();</code><br><br>(L8, Using NetBeans, and the connection class)"
      }
     ]
    },
    {
     "title": "Question Three · Part One: Choose the correct answer",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "Database systems Protection includes:",
       "o": [
        "system protection.",
        "security protection.",
        "system protection and security protection.",
        "none of the mentioned"
       ],
       "a": 2,
       "why": "Protection includes both kinds: system protection against hardware or software malfunction, and security protection against unauthorized or malicious access (L1, Introduction: protection).",
       "ow": [
        "This is true but only half of the answer: it covers hardware and software crashes, and leaves out unauthorized access.",
        "This is true but only half of the answer: it covers unauthorized or malicious access, and leaves out crashes.",
        null,
        "Two of the choices are named on the slide as kinds of protection, so this cannot be right."
       ]
      },
      {
       "type": "mcq",
       "q": "Phases for designing a database",
       "o": [
        "Conceptual design",
        "Logical design",
        "Physical design",
        "all of the mentioned"
       ],
       "a": 3,
       "why": "All three are phases. The full list is: requirements specification and analysis, conceptual design, logical design, physical design (L1, Phases for designing a database).",
       "ow": [
        "It is one of the phases (entities and relationships, the ER diagram), but the logical and physical designs are phases too.",
        "It is one of the phases (designing the relations), but the conceptual and physical designs are phases too.",
        "It is one of the phases (how the design is implemented on the DBMS), but the conceptual and logical designs are phases too.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Advantages of Using the DBMS Approach",
       "o": [
        "Controlling redundancy",
        "Providing backup and recovery",
        "Restricting unauthorized access",
        "all of the mentioned"
       ],
       "a": 3,
       "why": "Each of the three is a heading in the slides Advantages of Using the DBMS Approach (L1).",
       "ow": [
        "It is an advantage (data normalization), but backup and recovery and restricting access are advantages as well.",
        "It is an advantage (the backup and recovery subsystem), but the other two are advantages as well.",
        "It is an advantage (the security and authorization subsystem), but the other two are advantages as well.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A domain is ______ if elements of the domain are considered to be indivisible units.",
       "o": [
        "Atomic",
        "Subatomic",
        "Substructure",
        "Subset"
       ],
       "a": 0,
       "why": "Atomic means that each value in the domain is indivisible (L3, Domains, Attributes, Tuples, and Relations).",
       "ow": [
        null,
        "This is a word from physics; the relational model has no such term for domains.",
        "A substructure is a part inside something bigger, which is the opposite of a value that has no parts.",
        "A subset is a part of a set of values; it says nothing about whether one value can be divided."
       ]
      },
      {
       "type": "mcq",
       "q": "The database design that consists of multiple tables that are linked together through matching data stored in each table is called a:",
       "o": [
        "Hierarchical database",
        "Network database",
        "Object oriented database",
        "Relational database"
       ],
       "a": 3,
       "why": "The relational model represents the database as a collection of relations (tables), and a foreign key value in one table matches a primary key value in another (L3, Relational Model Concepts and Foreign Keys).",
       "ow": [
        "It organizes records in a tree of parents and children joined by links, not in tables that match by values. ‡",
        "It joins records by links in a graph; the links are pointers, not matching values stored in tables. ‡",
        "It stores objects with their data and operations, not plain tables linked by matching values. ‡",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What are composite attributes?",
       "o": [
        "They are those attributes which cannot be further divided into other attributes",
        "They are those attributes which can further be divided into other attributes",
        "They are those attributes which are essentially the primary keys of the relation",
        "None of the mentioned"
       ],
       "a": 1,
       "why": "A composite attribute is composed of smaller simple attributes, for example Name into Fname, Minit and Lname (L4, Entities and Attributes: composite versus simple).",
       "ow": [
        "This is the definition of a simple (atomic) attribute, the opposite of composite.",
        null,
        "A primary key identifies the tuples; an attribute can be composite without being a key, such as Address.",
        "The definition of a composite attribute is written in one of the choices, so this is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "For a binary many to many relationships, the ______ of the participating entity sets becomes the prime attribute",
       "o": [
        "Intersection of primary keys",
        "Primary key of either one",
        "Union of primary keys",
        "Primary key on the many side"
       ],
       "a": 2,
       "why": "An M:N relationship becomes its own table whose primary key is both keys together, for example WORKS_ON with (Essn, Pno) (L4, COMPANY schema; L5, CREATE TABLE WORKS_ON).",
       "ow": [
        "The two entity types have different keys (Ssn and Pnumber), so there is nothing in common to intersect.",
        "One key is enough only for a 1:1 relationship; here one employee repeats with many projects.",
        null,
        "This is the rule for 1:N. In M:N both sides are many, so one side alone cannot identify a row."
       ]
      },
      {
       "type": "mcq",
       "q": "Using the ______ clause retains only one copy of identical tuples",
       "o": [
        "distinct",
        "is not null",
        "no repeat",
        "from"
       ],
       "a": 0,
       "why": "SQL does not automatically eliminate duplicate tuples; with the keyword DISTINCT in the SELECT clause only distinct tuples remain in the result (L6, Tables as Sets in SQL).",
       "ow": [
        null,
        "It is a condition that removes rows whose value is NULL; repeated rows that have values stay.",
        "There is no such keyword in SQL; the keyword that removes repeated rows has another name.",
        "FROM lists the tables of the query and does not remove any row from the result."
       ]
      },
      {
       "type": "mcq",
       "q": "The main objectives when designing a secure database application (is/are):",
       "o": [
        "Secrecy: Information should be closed to unauthorized users.",
        "Integrity: Only authorized users should be allowed to modify data.",
        "Availability",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "The slide lists exactly three objectives: secrecy, integrity and availability (L9, Introduction to Database Security).",
       "ow": [
        "It is one of the three objectives, but integrity and availability are objectives as well.",
        "It is one of the three objectives, but secrecy and availability are objectives as well.",
        "It is one of the three objectives (authorized users should not be denied access), but secrecy and integrity are too.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A relation is said to be in the (3rd NF) if and only if:",
       "o": [
        "All non-key attributes are FFD on the Primary Key.",
        "All non-key attributes are Mutually Independent.",
        "Both conditions: all non-key attributes are FFD on the Primary Key, and all are Mutually Independent.",
        "None of the mentioned"
       ],
       "a": 2,
       "why": "The definition needs both conditions together: full functional dependence on the primary key, and no dependence between non-key attributes (L10, Third Normal Form).",
       "ow": [
        "Alone this is the condition of the second normal form; a dependency such as Dno → Salary could still exist.",
        "Alone it is not enough: a non-key attribute could still depend on only a part of the primary key.",
        null,
        "The two conditions of the definition are written in the choices, so this is wrong."
       ]
      }
     ]
    },
    {
     "title": "Question Three · Part Two: Write true or false",
     "marks": "10 marks, 1 each",
     "items": [
      {
       "type": "tf",
       "q": "We can specify primary key in the Entity-Relationship model",
       "a": 0,
       "why": "An ER diagram shows the key attribute of each entity type as an underlined oval, such as Ssn for EMPLOYEE (L4, Key attribute, and the COMPANY ER diagram).",
       "ow": [
        null,
        "It would be false only if keys appeared for the first time in the tables, but the ER diagram already underlines them."
       ]
      },
      {
       "type": "tf",
       "q": "A primary key is an attribute that uniquely describes each record in the database.",
       "a": 0,
       "why": "The primary key identifies each tuple of its relation uniquely: no two tuples have the same key value, and it cannot be NULL (L3, Key Constraints and Entity integrity).",
       "ow": [
        null,
        "Two records with the same primary key value would break the key constraint, so the statement cannot be false."
       ]
      },
      {
       "type": "tf",
       "q": "Derived attributes can be directly represented in the relational data model.",
       "a": 1,
       "why": "A derived attribute is computed from other data (age from birth date, number of employees by counting), so it is not stored as a column: Number_of_employees is in the COMPANY ER diagram but not in the schema (L4, COMPANY).",
       "ow": [
        "The COMPANY diagram draws Number_of_employees with a dashed oval, and the DEPARTMENT table has no such column.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Redundancy is desired in a relational schema.",
       "a": 1,
       "why": "Redundancy wastes space and causes update, insertion and deletion anomalies; we remove it by normalization (L10, The Problems of Redundancy).",
       "ow": [
        "Only a small controlled redundancy (denormalization) is accepted sometimes for performance; in general it is a problem, not a goal.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Candidate key is any column that could be used as the primary key.",
       "a": 0,
       "why": "A relation may have more than one key; each one is a candidate key and one of them is designated as the primary key, for example License_number and Engine_serial_number of CAR (L3, Key Constraints). A candidate key may also be a set of columns.",
       "ow": [
        null,
        "Every candidate key is unique and minimal, so any of them could be chosen; nothing in the statement contradicts that."
       ]
      },
      {
       "type": "tf",
       "q": "In a database, primary key fields may be duplicated across records.",
       "a": 1,
       "why": "The key constraint says that no two distinct tuples can have the same value of the key (L3, Key Constraints).",
       "ow": [
        "Two records with one key value could not be told apart, so the DBMS rejects the second insert.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Replication is the copy of fragment may be maintained at several sites.",
       "a": 0,
       "why": "These are the words of the slide: Replication, a copy of fragment may be maintained at several sites (L11, Distributed Database Design).",
       "ow": [
        null,
        "Dividing the relation into parts would be fragmentation; keeping copies of a part at several sites is replication, as stated."
       ]
      },
      {
       "type": "tf",
       "q": "Many-to-many (N:M) relationship: A relationship in which an instance can occur multiple times in each entity.",
       "a": 0,
       "why": "In M:N an entity on either side can take part in many relationship instances, for example an employee works on several projects and a project has several employees (L4, Relationship types; book 3.4.3).",
       "ow": [
        null,
        "It would be false for 1:1 or 1:N, where at least one side can take part only once."
       ]
      },
      {
       "type": "tf",
       "q": "SQL supports access control to give users privileges using the REVOKE command.",
       "a": 1,
       "why": "Privileges are given with GRANT. REVOKE cancels privileges that were given before (L9, Access Control).",
       "ow": [
        "SQL does support access control, but the command for giving is GRANT ... TO; REVOKE ... FROM takes privileges away.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Fragmentation is the relation which is divided into a number of sub-relations, which are then distributed.",
       "a": 0,
       "why": "This is the slide's sentence: Relation may be divided into a number of sub-relations, which are then distributed (L11, Distributed Database Design).",
       "ow": [
        null,
        "Keeping copies at several sites would be replication; dividing and distributing is fragmentation, as stated."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "2nd term · 2 hours · 60 marks · CS123 · 1st level CS · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
   "note": "Transcribed from a scan of the stamped one-page paper. No key exists for the final itself, but the story of Question One is the Midterm 2022/2023 CS206 Model B, whose official model answer we follow. Items a, b and d of Question Two are printed as topic titles without a verb: describe them.",
   "sections": [
    {
     "title": "Question One",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a market database that:<br>• The market is organized from employees, products, and customers.<br>• Each product contains a code, a name, a quantity and a production and expire dates.<br>• Employee stores each employee's first name, last name, social security number, address, sex (gender), and birth date.<br>• Customer stores each customer's name, social security number, and address. <i>(15 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>PRODUCT</b>: Code (key, underlined); Name, Quantity, P_Date (production), E_Date (expire).<br><b>EMPLOYEE</b>: SSN (key, underlined); Name (composite: Fname, Lname), Address, Sex, BDate.<br><b>CUSTOMER</b>: SSN (key, underlined); Name, Address.<br><br><b>Relationships</b><br><span class=\"ltr\">CUSTOMER ═M═ &lt;BUYS&gt; ═M═ PRODUCT</span><br>A customer buys many products and a product is bought by many customers.<br><span class=\"ltr\">EMPLOYEE ═M═ &lt;HANDLES&gt; ═M═ PRODUCT</span><br>An employee handles (sells) many products and a product is handled by many employees.<br><br><b>Note:</b> the question does not state the relationships. The doctors' model answer of the midterm with the same story draws PRODUCT in the middle, M:M with CUSTOMER and M:M with EMPLOYEE, all double lines (its diamonds carry the names Teach and Taken by, left from the college question; BUYS and HANDLES are our names).<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the referential constraints schema of the previous (ERD) (the market database: employees, products, customers). <i>(9 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>EMPLOYEE</b> (<b>SSN</b>*, Fname, Lname, Address, Sex, BDate)<br><br><b>PRODUCT</b> (<b>Code</b>*, Name, Quantity, P_Date, E_Date)<br><br><b>CUSTOMER</b> (<b>SSN</b>*, Name, Address)<br><br><b>PROD_EMP</b> (<b>E_SSN</b>*, <b>P_Code</b>*)<br>FK: E_SSN → EMPLOYEE(SSN)<br>FK: P_Code → PRODUCT(Code)<br><br><b>PROD_CUST</b> (<b>P_Code</b>*, <b>C_SSN</b>*)<br>FK: P_Code → PRODUCT(Code)<br>FK: C_SSN → CUSTOMER(SSN)<br><br><b>Why:</b> both relationships are M:N, so each one becomes a table whose primary key is the two foreign keys together. The composite Name of the employee is stored as its two parts."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Write the SQL Commands to (market database):<br>• Create the employee Table.<br>• Retrieve the employee's names and addresses.<br>• Add a new record for an employee whose name=\"ahmed abas\", address =\"4 maadi street\", male, id=\"12345\", and birth date=\"4-12-1980\". <i>(6 marks, 2 each)</i>",
       "ans": "<b>1. Create:</b><pre>CREATE TABLE EMPLOYEE (\n  SSN      VARCHAR(15)  NOT NULL,\n  Fname    VARCHAR(15)  NOT NULL,\n  Lname    VARCHAR(15)  NOT NULL,\n  Address  VARCHAR(30),\n  Sex      CHAR(1),\n  BDate    DATE,\n  PRIMARY KEY (SSN)\n);</pre><b>2. Retrieve:</b><pre>SELECT Fname, Lname, Address\nFROM EMPLOYEE;</pre><b>3. Insert:</b><pre>INSERT INTO EMPLOYEE\n  (SSN, Fname, Lname,\n   Address, Sex, BDate)\nVALUES ('12345', 'ahmed', 'abas',\n        '4 maadi street', 'M',\n        '1980-12-04');</pre>The full name is split over Fname and Lname. The date is read as 4 December 1980 and written in the SQL form YYYY-MM-DD (L5, DATE data type). The doctors' model answer declares sex as boolean; CHAR(1) with 'M' or 'F' is the type used in the COMPANY tables of the slides.<br><br>(L5, The CREATE TABLE command; L6, SELECT and INSERT)"
      }
     ]
    },
    {
     "title": "Question Two · Answer five questions only",
     "marks": "30 marks, 6 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Transaction Isolation &amp; Atomicity Properties",
       "ans": "A <b>transaction</b> is an executing program or process that includes one or more database accesses, such as reading or updating records.<br><b>Isolation property:</b> each transaction <b>appears</b> to execute in isolation from other transactions, even though many transactions may be executing at the same time. Example: two agents book seats on one flight at the same moment; the result is as if one booking finished before the other started, so the last seat is not sold twice.<br><b>Atomicity property:</b> either <b>all</b> the database operations in a transaction are executed or <b>none</b> are. Example: a transfer takes 100 from account A and adds 100 to account B; if the system fails after the first step, the first step is undone.<br><br>(L1, Sharing of data and multiuser transaction processing)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> Categories of Data Models",
       "ans": "A <b>data model</b> is a collection of concepts that describe the structure (data types, relationships, and constraints) of a database. The categories are:<br><b>1. High-level or conceptual data models (ERD):</b> close to the way many users perceive data. They use the concepts <b>entity</b> (a real-world object or concept, such as an employee), <b>attribute</b> (a property that further describes an entity, such as name or salary) and <b>relationship</b> (an association among two or more entities, such as works-on between an employee and a project).<br><b>2. Representational data models:</b> easily understood by end users, but they hide many details of data storage on disk and can be implemented on a computer system directly. Used most frequently in traditional commercial DBMSs. Types: the relational data model, the network and hierarchical models (widely used in the past, called legacy models), and the object data model (closer to conceptual models).<br><b>3. Low-level or physical data models:</b> describe the details of how data is stored as files in the computer: record formats, record orderings, and access paths. An access path is a structure that makes the search for particular records efficient, for example an index.<br><br>(L2, Categories of data models)"
      },
      {
       "type": "written",
       "q": "<b>c.</b> You have three users (X, Y, and Z). Write the commands to:<br>• User X is the owner of the database and gives a Privilege to user Y the insert, delete, and select properties for Department and instructor tables.<br>• User Y propagates these privileges to user Z.<br>• User X disables the insert privileges from user Z for instructor table.",
       "ans": "<b>1.</b> Executed by X (the owner). WITH GRANT OPTION is needed, because Y must be able to pass the privileges on:<pre>GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO Y WITH GRANT OPTION;</pre><b>2.</b> Executed by Y:<pre>GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO Z;</pre><b>3.</b> The insert privilege is taken away from Z on the Instructor table only:<pre>REVOKE INSERT ON Instructor\nFROM Z;</pre>After that Z still has DELETE and SELECT on Instructor and all three privileges on Department.<br><br>(L9, Access control and Propagation of privileges; the same question is in its revision questions)<br><br><b>Detail:</b> Z received the privilege from Y, not from X. In standard SQL a user can revoke only what he granted, so in a real system X works through Y. This stops Z, and Y keeps INSERT: ‡<pre>REVOKE GRANT OPTION FOR\nINSERT ON Instructor\nFROM Y CASCADE;</pre>Plain <code>REVOKE INSERT ON Instructor FROM Y CASCADE;</code> takes it from both Y and Z. ‡ The command in step 3 is the form the question asks for. Many real systems also accept only one table in each GRANT. ‡"
      },
      {
       "type": "written",
       "q": "<b>d.</b> The Problems of Redundancy and the solution",
       "ans": "<b>Redundancy</b> means storing the same information in more than one place within a database.<br><br><b>The problems:</b><br><b>1. Redundant storage:</b> some information is stored repeatedly, which wastes space.<br><b>2. Update anomaly:</b> if one copy of the repeated data is updated, an inconsistency is created unless all copies are similarly updated.<br><b>3. Insertion anomaly:</b> it may not be possible to store some information unless some other information is stored as well.<br><b>4. Deletion anomaly:</b> it may not be possible to delete some information without losing some other information as well.<br><br><b>Example:</b> Hourly_Emps(ssn, name, lot, rating, hourly_wages, hours_worked), where the rating determines the hourly wages. Rating 8 with wage 10 is repeated for three employees; changing it in one row only makes the data inconsistent; the wage of a new rating cannot be stored before an employee has it; deleting all employees with rating 5 loses its wage 7.<br><br><b>The solution: decomposition</b> (normalization). Use the functional dependencies to find the problem, then replace the relation with a collection of smaller relations:<br>Hourly_Emps2(ssn, name, lot, rating, hours_worked)<br>Wages(rating, hourly_wages)<br>Each wage is now stored once. Decomposition should be used judiciously: it must be possible to join the small relations back without losing information (lossless join), and some queries become more expensive.<br><br>(L10, The problems of redundancy)"
      },
      {
       "type": "written",
       "q": "<b>e.</b> Why using replication and what are the types of updates in replication?",
       "ans": "<b>Replication</b> means that a copy of a fragment may be maintained at several sites.<br><b>Why use it:</b><br><b>1.</b> It increases availability and reliability: if one site fails, another copy is still available.<br><b>2.</b> It increases parallelism, so query evaluation is faster (a query can be answered from a local copy).<br><b>Its price:</b> it increases the overhead on updates, because the copies must be kept consistent.<br><br><b>Types of updates in replication</b><br><b>1. Synchronous replication:</b> all copies must be updated <b>before the transaction commits</b>. Data distribution is transparent and the copies are always consistent, but it is expensive.<br><b>2. Asynchronous replication:</b> copies are <b>periodically updated</b>. The modifying transaction is allowed to commit before all copies have been changed. Users are aware of data distribution and of consistency issues. It is cheaper, so current products follow this approach. It has two kinds:<br><b>Peer-to-peer replication:</b> several copies are master copies.<br><b>Primary site replication:</b> only the primary copy is updateable.<br><br>(L11, Distributed data storage: replication, and Types of updates in replication)"
      },
      {
       "type": "written",
       "q": "<b>f.</b> Write the steps and the codes using java to connect to SQL Database where (databaseName=\"Future\", username =\"test\", password =\"password1\").",
       "ans": "<b>Steps</b><br><b>1.</b> In SQL Server Management Studio, connect with SQL Server authentication, create the database <code>Future</code> and its tables.<br><b>2.</b> In NetBeans, create a new Java project.<br><b>3.</b> Right-click Libraries, choose Add JAR/Folder, and add the JDBC driver file <code>sqljdbc4.jar</code>.<br><b>4.</b> Right-click the project, choose New, Java Class, and name it <code>Sql</code>.<br><b>5.</b> Write the connection function: the url of the server and the database, the username, the password, then <code>DriverManager.getConnection</code>.<br><b>6.</b> Call it from <code>main</code> and run. It prints CONNECTED if the connection succeeds.<br><br><b>Code</b><pre>import java.sql.Connection;\nimport java.sql.DriverManager;\n\npublic class Sql {\n  public static Connection con;\n\n  public static void ConnectToSQL() {\n    try {\n      String url =\n        \"jdbc:sqlserver://localhost;\"\n        + \"databaseName=Future\";\n      String username = \"test\";\n      String password = \"password1\";\n      con = DriverManager.getConnection(\n              url, username, password);\n      System.out.println(\"CONNECTED\");\n    } catch (Exception e) {\n      System.out.println(\n          \"ERROR Connection\");\n    }\n  }\n\n  public static void main(\n      String[] args) {\n    ConnectToSQL();\n  }\n}</pre>To run a statement after that: <code>Statement stmt = con.createStatement(); stmt.execute(sql);</code> and at the end <code>con.close();</code><br><br>(L8, Using NetBeans, and the connection class)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 (second term, CS123)",
   "meta": "2nd term · 2 hours · 60 marks · CS123 (Credit) · 1st level · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
   "note": "Transcribed from a photo of the stamped one-page paper. The pencil ticks and underlines on it are a student's and carry no answers. No official key exists: all answers are ours, and every SQL statement was run on small sample tables.",
   "sections": [
    {
     "title": "Question One",
     "marks": "35 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship Diagram (ERD) model for a college database that contains many departments. We have the following statements.<br>• Each department has (ID which identify a department uniquely, Name, and more than one Location) can offer any number of courses which contains (Name, Duration, and ID which identify key attribute)<br>• Many instructors have (First name, Last name, phone, and ID) can work in a department.<br>• Many students have (First name, Last name, Phone, and Student_ID).<br>• For each department there is a Head. An instructor can be head of only one department.<br>• Each instructor can take any number of courses and a course can be taken by more than one instructor. We have to keep track of the number of hours per week that an instructor works on each course.<br>• A student can enroll for any number of courses. <i>(15 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>DEPARTMENT</b>: ID (key, underlined); Name, Locations (multivalued, double oval).<br><b>COURSE</b>: ID (key, underlined); Name, Duration.<br><b>INSTRUCTOR</b>: ID (key, underlined); Name (composite: First name, Last name), Phone.<br><b>STUDENT</b>: Student_ID (key, underlined); Name (composite: First name, Last name), Phone.<br><br><b>Relationships</b><br><span class=\"ltr\">DEPARTMENT ─1─ &lt;OFFERS&gt; ═N═ COURSE</span><br>A department can offer any number of courses; a course is offered by one department.<br><span class=\"ltr\">INSTRUCTOR ═N═ &lt;WORKS_IN&gt; ─1─ DEPARTMENT</span><br>Many instructors can work in a department.<br><span class=\"ltr\">INSTRUCTOR ─1─ &lt;HEADS&gt; ═1═ DEPARTMENT</span><br>For each department there is a head (total); an instructor can be head of only one department, and not every instructor is a head (partial).<br><span class=\"ltr\">INSTRUCTOR ─M─ &lt;TEACHES&gt; ─N─ COURSE</span><br>An instructor takes any number of courses, and a course can be taken by more than one instructor. Attribute of the relationship: <b>Hours</b>.<br><span class=\"ltr\">STUDENT ─M─ &lt;ENROLLS&gt; ─N─ COURSE</span><br>A student can enroll for any number of courses, and a course has many students.<br><br><b>Decisions:</b> Hours belongs to TEACHES because it depends on the instructor and the course together. The paper fixes total participation only for DEPARTMENT in HEADS; the other double lines (every course has a department, every instructor works in one) are the reasonable assumption. If you draw them single, write your assumption beside the diagram.<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the referential constraints schema of the previous (ERD) (the college database). <i>(8 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>DEPARTMENT</b> (<b>ID</b>*, Name, Head_ID)<br>FK: Head_ID → INSTRUCTOR(ID)<br><br><b>DEPT_LOCATION</b> (<b>Dept_ID</b>*, <b>Location</b>*)<br>FK: Dept_ID → DEPARTMENT(ID)<br><br><b>INSTRUCTOR</b> (<b>ID</b>*, Fname, Lname, Phone, Dept_ID)<br>FK: Dept_ID → DEPARTMENT(ID)<br><br><b>COURSE</b> (<b>ID</b>*, Name, Duration, Dept_ID)<br>FK: Dept_ID → DEPARTMENT(ID)<br><br><b>STUDENT</b> (<b>Student_ID</b>*, Fname, Lname, Phone)<br><br><b>TEACHES</b> (<b>Inst_ID</b>*, <b>Course_ID</b>*, Hours)<br>FK: Inst_ID → INSTRUCTOR(ID)<br>FK: Course_ID → COURSE(ID)<br><br><b>ENROLL</b> (<b>Student_ID</b>*, <b>Course_ID</b>*)<br>FK: Student_ID → STUDENT(Student_ID)<br>FK: Course_ID → COURSE(ID)<br><br><b>Why:</b> the multivalued Locations becomes DEPT_LOCATION. OFFERS and WORKS_IN are 1:N, so the department ID goes to COURSE and INSTRUCTOR. HEADS is 1:1, so the head goes to DEPARTMENT, the side with total participation. TEACHES and ENROLLS are M:N, so each becomes a table, and Hours stays with TEACHES."
      },
      {
       "type": "written",
       "q": "<b>c.</b> From the above question (college database), write SQL statements to answer the following questions:<br><b>1.</b> Create the course, student, and instructor tables.<br><b>2.</b> Add a new attribute \"address\" to the instructor table.<br><b>3.</b> Retrieve the name and phone of all instructors who taught \"database\" course.<br><b>4.</b> Add the values (305, Mohamed, Samy, 01033344455) to student table. <i>(12 marks, 3 each)</i>",
       "ans": "<b>1. Create</b> (DEPARTMENT must exist before the tables that refer to it):<pre>CREATE TABLE INSTRUCTOR (\n  ID        INT          NOT NULL,\n  Fname     VARCHAR(15)  NOT NULL,\n  Lname     VARCHAR(15)  NOT NULL,\n  Phone     VARCHAR(15),\n  Dept_ID   INT,\n  PRIMARY KEY (ID),\n  FOREIGN KEY (Dept_ID)\n    REFERENCES DEPARTMENT(ID)\n);\nCREATE TABLE COURSE (\n  ID        INT          NOT NULL,\n  Name      VARCHAR(30)  NOT NULL,\n  Duration  INT,\n  Dept_ID   INT,\n  PRIMARY KEY (ID),\n  FOREIGN KEY (Dept_ID)\n    REFERENCES DEPARTMENT(ID)\n);\nCREATE TABLE STUDENT (\n  Student_ID  INT          NOT NULL,\n  Fname       VARCHAR(15)  NOT NULL,\n  Lname       VARCHAR(15)  NOT NULL,\n  Phone       VARCHAR(15),\n  PRIMARY KEY (Student_ID)\n);</pre><b>2. Add an attribute</b> (a column is added with ALTER, not with INSERT):<pre>ALTER TABLE INSTRUCTOR\nADD Address VARCHAR(30);</pre><b>3. Retrieve</b> (three tables, so two join conditions and one selection condition):<pre>SELECT Fname, Lname, Phone\nFROM INSTRUCTOR, TEACHES, COURSE\nWHERE INSTRUCTOR.ID = TEACHES.Inst_ID\n  AND TEACHES.Course_ID = COURSE.ID\n  AND COURSE.Name = 'database';</pre><b>4. Insert:</b><pre>INSERT INTO STUDENT\nVALUES (305, 'Mohamed', 'Samy',\n        '01033344455');</pre>The phone is a string, so that its first zero is not lost.<br><br>(L5, CREATE TABLE and ALTER; L6, SELECT with join conditions, INSERT)"
      }
     ]
    },
    {
     "title": "Question Two · Answer five questions only",
     "marks": "25 marks, 5 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> What are the phases for designing a database system?",
       "ans": "<b>1. Requirements specification and analysis:</b> collect what the users need by interviewing them, and write down the data requirements and the functional requirements.<br><b>2. Conceptual design:</b> build the conceptual representation of the database: identify the important entities and relationships (the \"what\"). It does not include details of how data is stored or how operations are implemented. Result: the ER diagram.<br><b>3. Logical design:</b> translate the conceptual representation to the logical structure of the database, which includes designing the relations (tables). Result: the relational schema.<br><b>4. Physical design:</b> decide how the logical structure is to be physically implemented on the target DBMS: storage structures, file organizations, indexes, access paths.<br><br>(L1, Phases for designing a database; L4, Using high-level conceptual data models)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> Describe the Two-Tier Client/Server Architectures for DBMS.",
       "ans": "The work is divided between a client and a server that are connected by a network.<br><b>The server handles:</b> query and transaction functionality related to SQL processing (it holds the DBMS and the data).<br><b>The client handles:</b> user interface programs and application programs. Once the connection is created, the client program can communicate with the DBMS.<br><br><b>The connection standards:</b><br><b>ODBC</b> (Open Database Connectivity) provides an application programming interface (API) that allows client-side programs to call the DBMS. Both client and server machines must have the necessary software installed.<br><b>JDBC</b> allows Java client programs to access one or more DBMSs through a standard interface.<br><br><b>Diagram:</b><pre> Client: user interface\n + application programs\n          ↕  ODBC / JDBC\n Server: DBMS, SQL queries\n and transactions, database</pre>(L2, Two-tier client/server architectures for DBMSs)"
      },
      {
       "type": "written",
       "q": "<b>c.</b> Write the steps and the codes using java to connect to SQL Database where (database Name=\"Company\", username =\"test1\", password =\"test2\").",
       "ans": "<b>Steps</b><br><b>1.</b> In SQL Server Management Studio, connect with SQL Server authentication, create the database <code>Company</code> and its tables.<br><b>2.</b> In NetBeans, create a new Java project.<br><b>3.</b> Right-click Libraries, choose Add JAR/Folder, and add the JDBC driver file <code>sqljdbc4.jar</code>.<br><b>4.</b> Right-click the project, choose New, Java Class, and name it <code>Sql</code>.<br><b>5.</b> Write the connection function: the url of the server and the database, the username, the password, then <code>DriverManager.getConnection</code>.<br><b>6.</b> Call it from <code>main</code> and run. It prints CONNECTED if the connection succeeds.<br><br><b>Code</b><pre>import java.sql.Connection;\nimport java.sql.DriverManager;\n\npublic class Sql {\n  public static Connection con;\n\n  public static void ConnectToSQL() {\n    try {\n      String url =\n        \"jdbc:sqlserver://localhost;\"\n        + \"databaseName=Company\";\n      String username = \"test1\";\n      String password = \"test2\";\n      con = DriverManager.getConnection(\n              url, username, password);\n      System.out.println(\"CONNECTED\");\n    } catch (Exception e) {\n      System.out.println(\n          \"ERROR Connection\");\n    }\n  }\n\n  public static void main(\n      String[] args) {\n    ConnectToSQL();\n  }\n}</pre>To run a statement after that: <code>Statement stmt = con.createStatement(); stmt.execute(sql);</code> and at the end <code>con.close();</code><br><br>(L8, Using NetBeans, and the connection class)"
      },
      {
       "type": "written",
       "q": "<b>d.</b> Describe the basic concepts to database security.",
       "ans": "<b>1. Authentication:</b> a mechanism that determines whether a user is who he or she claims to be. Example: login with an account id and a password.<br><b>2. Authorization:</b> the granting of a right or privilege, which enables a subject to legitimately have access to a system or a system's objects. Example: <code>GRANT SELECT ON EMPLOYEE TO A3;</code><br><b>3. Access control:</b> a security mechanism (of a DBMS) for restricting access to a system's objects (the database) as a whole. It is handled by creating user accounts and passwords to control the login process.<br><br>(L9, Three basic concepts. The slide writes \"who demands to be\".)"
      },
      {
       "type": "written",
       "q": "<b>e.</b> Describe the 1<sup>st</sup>, 2<sup>nd</sup>, and 3<sup>rd</sup> Normal Forms.",
       "ans": "<b>First normal form (1NF):</b> a relation is in 1NF if and only if <b>all attribute values are atomic</b>. No composite attributes, multivalued attributes or nested relations. Example: DEPARTMENT with several values in Dlocations is not in 1NF; move them to DEPT_LOCATIONS(Dnumber, Dlocation), with both columns as the key.<br><br><b>Full functional dependence (FFD):</b> Y is FFD on X if Y depends on X and not on any proper subset of X.<br><br><b>Second normal form (2NF):</b> a relation is in 2NF if and only if it is in 1NF and <b>all non-key attributes are FFD on the primary key</b>. Any 1NF relation with a simple (one-attribute) primary key is in 2NF. Example: Employee(SSN, Pno, Name, Dno, Salary, Hours) with key (SSN, Pno) is not in 2NF, because Name, Dno and Salary depend on SSN alone. Divide it: R1(SSN, Name, Dno, Salary) and R2(SSN, Pno, Hours).<br><br><b>Third normal form (3NF):</b> a relation is in 3NF if and only if <b>all non-key attributes are FFD on the primary key</b> and <b>all non-key attributes are mutually independent</b>. Example: in R1 all employees in one department have the same salary, so Dno → Salary, and R1 is in 2NF but not in 3NF. Divide it: R3(SSN, Name, Dno) and R4(Dno, Salary).<br><br>(L10, Normal forms)"
      },
      {
       "type": "written",
       "q": "<b>f.</b> Describe the types of Data Fragmentation.",
       "ans": "<b>Fragmentation:</b> a relation may be divided into a number of sub-relations, which are then distributed.<br><b>1. Vertical fragmentation:</b> a <b>projection</b> on the relation (a subset of the attributes). Reconstruction by <b>join</b>, so every fragment keeps the primary key. Updates require no tuple migration.<br><b>2. Horizontal fragmentation:</b> a <b>selection</b> on the relation (a subset of the tuples). The tuples that belong to a fragment are specified by a condition on one or more attributes. Reconstruction by <b>union</b>. Updates may require tuple migration.<br><b>3. Mixed fragmentation:</b> a fragment is a Select-Project query on the relation (some tuples and some attributes). The original relation is reconstructed by applying union and outer join.<br><br><b>Example</b> on Person(eid, name, city): vertical gives (eid, name) and (eid, city); horizontal gives the rows with city = 'NYC' at one site and those with city = 'EDI' at the other; mixed gives (eid, name) of the NYC rows only.<br><br>(L11, Types of data fragmentation)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023 CS123, Model A",
   "meta": "Midterm · CS123 Introduction to Database · 1st level · 20 marks (14 + 6)",
   "note": "From the doctors' typed model answer (official key; two identical copies in the Drive). The file has no header with time or names. Our answers follow it; every correction to it is stated, and every SQL statement was run.",
   "sections": [
    {
     "title": "Question One",
     "marks": "14 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a Company which organized from employees, departments, and projects.<br>• Each department has a unique number, name, single location and a particular employee who manages the department.<br>• We keep track of the start and end dates when that employee began managing the department.<br>• A department controls a number of projects, each of which has a name, a unique number, and a several locations.<br>• Each employee store employee's name, Social Security number, and address.<br>• Employee is assigned to one department, but may work on several projects.<br>• Keep track of the current number of hours per week that an employee works on each project.<br>• Keep track of the direct supervisor of each employee <i>(7 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>EMPLOYEE</b>: Ssn (key, underlined); Name (composite: Fname, Lname), Address.<br><b>DEPARTMENT</b>: Number (key, underlined); Name, Location.<br><b>PROJECT</b>: Number (key, underlined); Name, Locations (multivalued, double oval).<br><br><b>Relationships</b><br><span class=\"ltr\">EMPLOYEE ═N═ &lt;WORKS_FOR&gt; ═1═ DEPARTMENT</span><br>An employee is assigned to one department.<br><span class=\"ltr\">EMPLOYEE ─1─ &lt;MANAGES&gt; ═1═ DEPARTMENT</span><br>Every department has one manager (total); not every employee manages (partial). Attribute of the relationship: <b>Start_date, End_date</b>.<br><span class=\"ltr\">DEPARTMENT ─1─ &lt;CONTROLS&gt; ═N═ PROJECT</span><br>A department controls a number of projects.<br><span class=\"ltr\">EMPLOYEE ═M═ &lt;WORKS_ON&gt; ═N═ PROJECT</span><br>An employee works on several projects; the hours are kept for each one. Attribute of the relationship: <b>Hours</b>.<br><span class=\"ltr\">EMPLOYEE (supervisor) ─1─ &lt;SUPERVISION&gt; ─N─ EMPLOYEE (supervisee)</span><br>Recursive relationship with two role names.<br><br>Look at the difference from the slides: here the <b>project</b> has several locations and the department has one. This is the doctors' model answer.<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the Referential Constraints Schema of the previous (ERD) (the company: employees, departments, projects). <i>(4 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>EMPLOYEE</b> (<b>Ssn</b>*, Fname, Lname, Address, Dno, Supervisor)<br>FK: Dno → DEPARTMENT(D_Number)<br>FK: Supervisor → EMPLOYEE(Ssn)<br><br><b>DEPARTMENT</b> (<b>D_Number</b>*, Name, Location, Manager, Start_Date, End_Date)<br>FK: Manager → EMPLOYEE(Ssn)<br><br><b>PROJECTS</b> (<b>P_Number</b>*, Name, Dno)<br>FK: Dno → DEPARTMENT(D_Number)<br><br><b>PROJ_LOCATIONS</b> (<b>P_Number</b>*, <b>Location</b>*)<br>FK: P_Number → PROJECTS(P_Number)<br><br><b>EMP_PROJ</b> (<b>Emp_ssn</b>*, <b>P_Number</b>*, Hours)<br>FK: Emp_ssn → EMPLOYEE(Ssn)<br>FK: P_Number → PROJECTS(P_Number)<br><br><b>Why:</b> the 1:N relationship CONTROLS puts the department number in PROJECTS. MANAGES is 1:1, so the manager and the two dates go to DEPARTMENT. WORKS_ON is M:N, so it becomes EMP_PROJ with Hours.",
       "key": "The model answer's Projects table has only Name and P_Number: it forgets the department number, so its own relationship CONTROLS is lost. We add Dno, as the slides do with Dnum in PROJECT."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Write SQL Commands to (company database):<br><b>1.</b> Create table for the \"department\".<br><b>2.</b> Add new employee where his name is \"samy\", address is \"4 abas st.\", and No. is 415<br><b>3.</b> List all the names and address of the employees. <i>(3 marks, 1 each)</i>",
       "ans": "<b>1. Create:</b><pre>CREATE TABLE DEPARTMENT (\n  D_Number    INT          NOT NULL,\n  Name        VARCHAR(15)  NOT NULL,\n  Location    VARCHAR(15),\n  Manager     CHAR(9)      NOT NULL,\n  Start_Date  DATE,\n  End_Date    DATE,\n  PRIMARY KEY (D_Number),\n  FOREIGN KEY (Manager)\n    REFERENCES EMPLOYEE(Ssn)\n);</pre><b>2. Insert:</b><pre>INSERT INTO EMPLOYEE\n  (Ssn, Fname, Address)\nVALUES ('415', 'samy',\n        '4 abas st.');</pre>Only three values are known, so the columns are named. If Lname or Dno were declared NOT NULL, a value for them would be required too.<br><b>3. Retrieve:</b><pre>SELECT Fname, Lname, Address\nFROM EMPLOYEE;</pre>(L5, CREATE TABLE; L6, INSERT and SELECT)",
       "key": "The model answer writes INSERT INTO EMPLOYEE VALUES (\"samy\", \"4 abas st.\", 415). It works only if the table has exactly these three columns in this order, which is not its own schema; text values also need single quotes. It gives Dlocation the type INT, but a location is text."
      }
     ]
    },
    {
     "title": "Question Two · Describe each of the following",
     "marks": "6 marks, 3 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> The advantages and Disadvantages of Database Management System",
       "ans": "<b>Advantages of a DBMS</b><br><b>1. Reduction (control) of redundancy:</b> each fact is stored once, by data normalization, instead of being repeated in many files.<br><b>2. Sharing of data:</b> multiple users and programs access the database at the same time, under concurrency control.<br><b>3. Data integrity:</b> integrity constraints are enforced (referential integrity, key or uniqueness, business rules).<br><b>4. Data security:</b> unauthorized access is restricted by the security and authorization subsystem.<br><b>5. Backup and recovery</b> after hardware or software failure.<br><b>6. Efficient query processing:</b> storage structures and search techniques such as indexes, buffering and query optimization.<br><b>7. Multiple user interfaces</b>, and representing complex relationships among data.<br>Additional: reduced application development time, flexibility, up-to-date information, economies of scale.<br><br>(The doctors' model answer lists the first four; the rest are in L1, Advantages of using the DBMS approach)<br><br><b>Disadvantages of a DBMS</b><br><b>1.</b> As a DBMS needs computers, we have to invest a good amount in acquiring the hardware, software, installation facilities and training of users.<br><b>2.</b> We have to keep regular backups because a failure can occur at any time.<br><b>3.</b> If someone can bypass the security system then the database would become open to any kind of mishandling.<br>(This list is the doctors' own model answer; the slides give only When Not to Use a DBMS: simple applications that never change, real-time requirements, embedded systems with limited storage, no multiple-user access.)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> The Centralized DBMSs Architecture",
       "ans": "<b>1.</b> All DBMS functionality, application program execution, and user interface processing are carried out on <b>one machine</b> (mainframe computers). The users work on terminals that only display; the terminals are connected to the central computer by a network.<br><b>2.</b> As prices of hardware declined, most users replaced their terminals with PCs and workstations.<br><b>3.</b> Gradually, DBMS systems started to exploit the available processing power at the user side, which led to client/server DBMS architectures.<br><br><b>Diagram:</b><pre> Terminal  Terminal  Terminal\n     ↕         ↕         ↕\n ─────────── Network ──────────\n               ↕\n One machine (mainframe):\n user interface + application\n programs + DBMS + database</pre>(L2, Centralized DBMSs architecture)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023 CS123, Model B",
   "meta": "Midterm · CS123 Introduction to Database · 1st level · 20 marks (14 + 6)",
   "note": "From the doctors' typed model answer (official key; two identical copies in the Drive). The file has no header with time or names. Our answers follow it; every correction to it is stated, and every SQL statement was run.",
   "sections": [
    {
     "title": "Question One",
     "marks": "14 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a Company which organized from employees, departments.<br>• Each department has a unique number, name, a several locations and a particular employee who manages the department.<br>• We keep track of the start and end dates when that employee managing the department.<br>• Employee: store each employee's name, Social Security number, and address.<br>• Employee is assigned to one department,<br>• Keep track of the direct supervisor of each employee<br>• Keep track of the dependents of each employee for insurance purposes.<br>• Keep each dependent's first name, sex, birth date, and relationship to the employee. <i>(7 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>EMPLOYEE</b>: Ssn (key, underlined); Name (composite: Fname, Lname), Address.<br><b>DEPARTMENT</b>: Number (key, underlined); Name, Locations (multivalued, double oval).<br><b>DEPENDENT</b>: Name (partial key, dashed underline); Sex, Birth_date, Relationship. <b>Weak entity</b> (double rectangle): the first name is only a partial key (dashed underline).<br><br><b>Relationships</b><br><span class=\"ltr\">EMPLOYEE ═N═ &lt;WORKS_FOR&gt; ═1═ DEPARTMENT</span><br>An employee is assigned to one department.<br><span class=\"ltr\">EMPLOYEE ─1─ &lt;MANAGES&gt; ═1═ DEPARTMENT</span><br>Every department has one manager (total); not every employee manages (partial). Attribute of the relationship: <b>Start_date, End_date</b>.<br><span class=\"ltr\">EMPLOYEE (supervisor) ─1─ &lt;SUPERVISION&gt; ─N─ EMPLOYEE (supervisee)</span><br>Recursive relationship with two role names.<br><span class=\"ltr\">EMPLOYEE ─1─ &lt;&lt;DEPENDENTS_OF&gt;&gt; ═N═ DEPENDENT</span><br>Identifying relationship (double diamond): a dependent exists only with his employee.<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the Referential Constraints Schema of the previous (ERD) (the company: employees, departments, dependents). <i>(4 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>EMPLOYEE</b> (<b>Ssn</b>*, Fname, Lname, Address, Dno, Supervisor)<br>FK: Dno → DEPARTMENT(D_Number)<br>FK: Supervisor → EMPLOYEE(Ssn)<br><br><b>DEPARTMENT</b> (<b>D_Number</b>*, Name, Manager, Start_Date, End_Date)<br>FK: Manager → EMPLOYEE(Ssn)<br><br><b>DEP_LOCATION</b> (<b>D_Number</b>*, <b>Location</b>*)<br>FK: D_Number → DEPARTMENT(D_Number)<br><br><b>DEPENDENT</b> (<b>Essn</b>*, <b>Name</b>*, Sex, Bdate, Relationship)<br>FK: Essn → EMPLOYEE(Ssn)<br><br><b>Why:</b> a weak entity takes the key of its owner: the key of DEPENDENT is Essn with Name. A multivalued attribute becomes a table whose key is both columns. (L4, COMPANY schema)",
       "key": "The model answer underlines only D_Number in Dep_Location and only Essn in Dependent. One department has several locations and one employee has several dependents, so the key must contain both columns, as in the slides (Dnumber, Dlocation) and (Essn, Dependent_name)."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Write SQL command to (company database):<br><b>1.</b> Create table for the \"employees\".<br><b>2.</b> Insert a new department its name is \"CS\", location is \"cairo\", and its number is 4<br><b>3.</b> List all the names of the departments. <i>(3 marks, 1 each)</i>",
       "ans": "<b>1. Create:</b><pre>CREATE TABLE EMPLOYEE (\n  Ssn         CHAR(9)      NOT NULL,\n  Fname       VARCHAR(15)  NOT NULL,\n  Lname       VARCHAR(15)  NOT NULL,\n  Address     VARCHAR(30),\n  Dno         INT          NOT NULL,\n  Supervisor  CHAR(9),\n  PRIMARY KEY (Ssn),\n  FOREIGN KEY (Dno)\n    REFERENCES DEPARTMENT(D_Number),\n  FOREIGN KEY (Supervisor)\n    REFERENCES EMPLOYEE(Ssn)\n);</pre><b>2. Insert</b> (a department has several locations, so the location is stored in its own table):<pre>INSERT INTO DEPARTMENT\n  (D_Number, Name)\nVALUES (4, 'CS');\n\nINSERT INTO DEP_LOCATION\nVALUES (4, 'cairo');</pre>If Manager were declared NOT NULL, a manager would be required too.<br><b>3. Retrieve:</b><pre>SELECT Name\nFROM DEPARTMENT;</pre>(L5, CREATE TABLE; L6, INSERT and SELECT)",
       "key": "The model answer writes one statement, INSERT INTO DEPARTMENT VALUES (\"CS\", \"cairo\", 4). In its own schema the location is in Dep_Location, so two statements are needed; text values take single quotes."
      }
     ]
    },
    {
     "title": "Question Two · Describe each of the following",
     "marks": "6 marks, 3 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Phases for designing a database",
       "ans": "<b>1. Requirements specification and analysis:</b> collect what the users need by interviewing them, and write down the data requirements and the functional requirements.<br><b>2. Conceptual design:</b> build the conceptual representation of the database: identify the important entities and relationships (the \"what\"). It does not include details of how data is stored or how operations are implemented. Result: the ER diagram.<br><b>3. Logical design:</b> translate the conceptual representation to the logical structure of the database, which includes designing the relations (tables). Result: the relational schema.<br><b>4. Physical design:</b> decide how the logical structure is to be physically implemented on the target DBMS: storage structures, file organizations, indexes, access paths.<br><br>(L1, Phases for designing a database; L4, Using high-level conceptual data models)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> The Client Server Architecture",
       "ans": "<b>Idea:</b> define specialized servers with specific functionalities, and let many client machines use the resources these servers provide.<br><br><b>1. Servers with specific functionalities:</b><br><b>File server:</b> maintains the files of the client machines.<br><b>Printer server:</b> connected to various printers; all print requests by the clients are forwarded to it.<br><b>Web servers or e-mail servers</b>, and <b>database servers</b>.<br><b>2. Client machines</b> provide the user with the appropriate interfaces to utilize these servers, and with local processing power to run local applications.<br><br><b>Client:</b> a user machine that provides user interface capabilities (for example forms- or menu-based GUIs) and local processing.<br><b>Server:</b> a system containing both hardware and software that provides services to the client machines, such as file access, printing, archiving, or database access.<br>Some machines are client sites, with client software installed, and other machines are dedicated servers, connected by a network.<br><br>(L2, Basic client/server architectures)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 (first term, CS206)",
   "meta": "1st term · 2 hours · 50 marks · CS206 Database Management System (Credit) · 2nd level · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
   "note": "The same course under its older code CS206. Transcribed from a scan of the stamped page (it is in the Drive twice). Question One prints the letter a twice (a, a, b); here the parts are a, b, c. The ticks on the paper are a student's. No official key exists: all answers are ours, and every SQL statement was run.",
   "sections": [
    {
     "title": "Question One",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a company database that organized into Employees, departments, and projects.<br>• Each department has a unique name, a unique number, several locations and a particular employee who manages the department.<br>• We keep track of the start date when that employee began managing the department. A department controls a number of projects, each of which has a unique name, a unique number, and a single location.<br>• Employee: store each employee's name, Social Security number, address, salary, sex (gender), and birth date. Employee is assigned to one department, but may work on several projects.<br>• Keep track of the current number of hours per week that an employee works on each project. Keep track of the direct supervisor of each employee. <i>(15 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>EMPLOYEE</b>: Ssn (key, underlined); Name (composite: Fname, Lname), Address, Salary, Sex, Bdate.<br><b>DEPARTMENT</b>: Number (key, underlined); Name (unique, a second key: underline it too), Locations (multivalued, double oval).<br><b>PROJECT</b>: Number (key, underlined); Name (unique, a second key: underline it too), Location.<br><br><b>Relationships</b><br><span class=\"ltr\">EMPLOYEE ═N═ &lt;WORKS_FOR&gt; ═1═ DEPARTMENT</span><br>An employee is assigned to one department.<br><span class=\"ltr\">EMPLOYEE ─1─ &lt;MANAGES&gt; ═1═ DEPARTMENT</span><br>Every department has one particular manager (total); not every employee is a manager (partial). Attribute of the relationship: <b>Start_date</b>.<br><span class=\"ltr\">DEPARTMENT ─1─ &lt;CONTROLS&gt; ═N═ PROJECT</span><br>A department controls a number of projects.<br><span class=\"ltr\">EMPLOYEE ═M═ &lt;WORKS_ON&gt; ═N═ PROJECT</span><br>An employee may work on several projects, and the hours per week are kept for each project. Attribute of the relationship: <b>Hours</b>.<br><span class=\"ltr\">EMPLOYEE (supervisor) ─1─ &lt;SUPERVISION&gt; ─N─ EMPLOYEE (supervisee)</span><br>Recursive relationship: EMPLOYEE takes part twice, so the role names must be written.<br><br>This is the COMPANY diagram of the slides without DEPENDENT. (L4, ER diagram for the COMPANY schema)<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the Referential Constraints Schema for the previous (ERD) (the company database: employees, departments, projects). <i>(9 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>EMPLOYEE</b> (<b>Ssn</b>*, Fname, Lname, Address, Salary, Sex, Bdate, Super_ssn, Dno)<br>FK: Super_ssn → EMPLOYEE(Ssn)<br>FK: Dno → DEPARTMENT(Dnumber)<br><br><b>DEPARTMENT</b> (<b>Dnumber</b>*, Dname, Mgr_ssn, Mgr_start_date)<br>FK: Mgr_ssn → EMPLOYEE(Ssn)<br><br><b>DEPT_LOCATIONS</b> (<b>Dnumber</b>*, <b>Dlocation</b>*)<br>FK: Dnumber → DEPARTMENT(Dnumber)<br><br><b>PROJECT</b> (<b>Pnumber</b>*, Pname, Plocation, Dnum)<br>FK: Dnum → DEPARTMENT(Dnumber)<br><br><b>WORKS_ON</b> (<b>Essn</b>*, <b>Pno</b>*, Hours)<br>FK: Essn → EMPLOYEE(Ssn)<br>FK: Pno → PROJECT(Pnumber)<br><br><b>Why:</b> WORKS_FOR (N side EMPLOYEE) gives Dno, SUPERVISION gives Super_ssn, which points back to the same table, MANAGES (1:1) puts Mgr_ssn and Mgr_start_date in DEPARTMENT, CONTROLS gives Dnum in PROJECT, WORKS_ON (M:N) becomes a table with Hours, and the multivalued Locations becomes DEPT_LOCATIONS."
      },
      {
       "type": "written",
       "q": "<b>c.</b> From the above question (company database), write SQL statements to answer the following questions:<br><b>1.</b> Create the Employee table.<br><b>2.</b> Retrieve the birth date and address of the employee(s) whose name is 'John Smith'.<br><b>3.</b> Add a new attribute \"EMail\" to Employee table. <i>(6 marks, 2 each)</i>",
       "ans": "<b>1. Create:</b><pre>CREATE TABLE EMPLOYEE (\n  Ssn        CHAR(9)      NOT NULL,\n  Fname      VARCHAR(15)  NOT NULL,\n  Lname      VARCHAR(15)  NOT NULL,\n  Address    VARCHAR(30),\n  Salary     DECIMAL(10,2),\n  Sex        CHAR(1),\n  Bdate      DATE,\n  Super_ssn  CHAR(9),\n  Dno        INT          NOT NULL,\n  PRIMARY KEY (Ssn),\n  FOREIGN KEY (Super_ssn)\n    REFERENCES EMPLOYEE(Ssn),\n  FOREIGN KEY (Dno)\n    REFERENCES DEPARTMENT(Dnumber)\n);</pre>In a real system the foreign key to DEPARTMENT can be created only after DEPARTMENT exists; it can be added later with ALTER TABLE.<br><b>2. Retrieve:</b><pre>SELECT Bdate, Address\nFROM EMPLOYEE\nWHERE Fname = 'John'\n  AND Lname = 'Smith';</pre><b>3. Add a column:</b><pre>ALTER TABLE EMPLOYEE\nADD EMail VARCHAR(30);</pre>(L5, CREATE TABLE for the COMPANY schema and ALTER; L6, Query 0)"
      }
     ]
    },
    {
     "title": "Question Two · Answer five questions only",
     "marks": "20 marks, 4 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> State the main objectives when designing a secure database application.",
       "ans": "<b>1. Secrecy:</b> information should be closed to (not disclosed to) unauthorized users. Example: a student should not be allowed to examine other students' grades.<br><b>2. Integrity:</b> only authorized users should be allowed to modify data. Example: students may see their grades but may not change them.<br><b>3. Availability:</b> authorized users should not be denied access. Example: an instructor who wants to change a grade should be allowed to do so.<br><br>(L9, Main objectives; the examples follow the course book, chapter 7)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> Write the steps and the codes using java to connect to SQL Database where (databaseName=\"Market\", username =\"Modern\", password =\"modern22\").",
       "ans": "<b>Steps</b><br><b>1.</b> In SQL Server Management Studio, connect with SQL Server authentication, create the database <code>Market</code> and its tables.<br><b>2.</b> In NetBeans, create a new Java project.<br><b>3.</b> Right-click Libraries, choose Add JAR/Folder, and add the JDBC driver file <code>sqljdbc4.jar</code>.<br><b>4.</b> Right-click the project, choose New, Java Class, and name it <code>Sql</code>.<br><b>5.</b> Write the connection function: the url of the server and the database, the username, the password, then <code>DriverManager.getConnection</code>.<br><b>6.</b> Call it from <code>main</code> and run. It prints CONNECTED if the connection succeeds.<br><br><b>Code</b><pre>import java.sql.Connection;\nimport java.sql.DriverManager;\n\npublic class Sql {\n  public static Connection con;\n\n  public static void ConnectToSQL() {\n    try {\n      String url =\n        \"jdbc:sqlserver://localhost;\"\n        + \"databaseName=Market\";\n      String username = \"Modern\";\n      String password = \"modern22\";\n      con = DriverManager.getConnection(\n              url, username, password);\n      System.out.println(\"CONNECTED\");\n    } catch (Exception e) {\n      System.out.println(\n          \"ERROR Connection\");\n    }\n  }\n\n  public static void main(\n      String[] args) {\n    ConnectToSQL();\n  }\n}</pre>To run a statement after that: <code>Statement stmt = con.createStatement(); stmt.execute(sql);</code> and at the end <code>con.close();</code><br><br>(L8, Using NetBeans, and the connection class)"
      },
      {
       "type": "written",
       "q": "<b>c.</b> State the problems of redundancy and the solution.",
       "ans": "<b>Redundancy</b> means storing the same information in more than one place within a database.<br><br><b>The problems:</b><br><b>1. Redundant storage:</b> some information is stored repeatedly, which wastes space.<br><b>2. Update anomaly:</b> if one copy of the repeated data is updated, an inconsistency is created unless all copies are similarly updated.<br><b>3. Insertion anomaly:</b> it may not be possible to store some information unless some other information is stored as well.<br><b>4. Deletion anomaly:</b> it may not be possible to delete some information without losing some other information as well.<br><br><b>Example:</b> Hourly_Emps(ssn, name, lot, rating, hourly_wages, hours_worked), where the rating determines the hourly wages. Rating 8 with wage 10 is repeated for three employees; changing it in one row only makes the data inconsistent; the wage of a new rating cannot be stored before an employee has it; deleting all employees with rating 5 loses its wage 7.<br><br><b>The solution: decomposition</b> (normalization). Use the functional dependencies to find the problem, then replace the relation with a collection of smaller relations:<br>Hourly_Emps2(ssn, name, lot, rating, hours_worked)<br>Wages(rating, hourly_wages)<br>Each wage is now stored once. Decomposition should be used judiciously: it must be possible to join the small relations back without losing information (lossless join), and some queries become more expensive.<br><br>(L10, The problems of redundancy)"
      },
      {
       "type": "written",
       "q": "<b>d.</b> Describe the phases for designing a database.",
       "ans": "<b>1. Requirements specification and analysis:</b> collect what the users need by interviewing them, and write down the data requirements and the functional requirements.<br><b>2. Conceptual design:</b> build the conceptual representation of the database: identify the important entities and relationships (the \"what\"). It does not include details of how data is stored or how operations are implemented. Result: the ER diagram.<br><b>3. Logical design:</b> translate the conceptual representation to the logical structure of the database, which includes designing the relations (tables). Result: the relational schema.<br><b>4. Physical design:</b> decide how the logical structure is to be physically implemented on the target DBMS: storage structures, file organizations, indexes, access paths.<br><br>(L1, Phases for designing a database; L4, Using high-level conceptual data models)"
      },
      {
       "type": "written",
       "q": "<b>e.</b> Why using replication and what are the types of updates in replication?",
       "ans": "<b>Replication</b> means that a copy of a fragment may be maintained at several sites.<br><b>Why use it:</b><br><b>1.</b> It increases availability and reliability: if one site fails, another copy is still available.<br><b>2.</b> It increases parallelism, so query evaluation is faster (a query can be answered from a local copy).<br><b>Its price:</b> it increases the overhead on updates, because the copies must be kept consistent.<br><br><b>Types of updates in replication</b><br><b>1. Synchronous replication:</b> all copies must be updated <b>before the transaction commits</b>. Data distribution is transparent and the copies are always consistent, but it is expensive.<br><b>2. Asynchronous replication:</b> copies are <b>periodically updated</b>. The modifying transaction is allowed to commit before all copies have been changed. Users are aware of data distribution and of consistency issues. It is cheaper, so current products follow this approach. It has two kinds:<br><b>Peer-to-peer replication:</b> several copies are master copies.<br><b>Primary site replication:</b> only the primary copy is updateable.<br><br>(L11, Distributed data storage: replication, and Types of updates in replication)"
      },
      {
       "type": "written",
       "q": "<b>f.</b> Describe the Three-Tier Architectures for Web Applications",
       "ans": "The three tiers are: user interface, application rules, and data access.<br><b>1. Presentation layer</b> (client: GUI or web browser): displays information to the user and allows data entry.<br><b>2. Business logic layer</b> (application server or web server): handles the intermediate rules and constraints before data is passed up to the user or down to the DBMS. It can also act as a Web server, which retrieves query results from the database server and formats them into dynamic Web pages that are viewed by the Web browser at the client side.<br><b>3. Bottom layer, database services</b> (database server): includes all data management services.<br><br><b>Diagram:</b><pre> Client: GUI, Web browser\n (presentation layer)\n          ↕\n Application server or Web server\n (business logic layer)\n          ↕\n Database server: DBMS\n (database services layer)</pre>The middle layer runs application programs and stores business rules, and it sits between the client and the database server. If the layers are divided further, the architecture is called n-tier. (L2, Three-tier and n-tier architectures)"
      },
      {
       "type": "written",
       "q": "<b>g.</b> You have three users (A, B, and C). Write the commands to:<br>• User A is the owner of the database and gives a Privilege to user B the insert, delete, and select properties for department and instructor tables.<br>• User B propagates these privileges to user C.<br>• User A disables the insert privileges from user C for instructor table.",
       "ans": "<b>1.</b> Executed by A (the owner). WITH GRANT OPTION is needed, because B must be able to pass the privileges on:<pre>GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO B WITH GRANT OPTION;</pre><b>2.</b> Executed by B:<pre>GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO C;</pre><b>3.</b> The insert privilege is taken away from C on the Instructor table only:<pre>REVOKE INSERT ON Instructor\nFROM C;</pre>After that C still has DELETE and SELECT on Instructor and all three privileges on Department.<br><br>(L9, Access control and Propagation of privileges; the same question is in its revision questions)<br><br><b>Detail:</b> C received the privilege from B, not from A. In standard SQL a user can revoke only what he granted, so in a real system A works through B. This stops C, and B keeps INSERT: ‡<pre>REVOKE GRANT OPTION FOR\nINSERT ON Instructor\nFROM B CASCADE;</pre>Plain <code>REVOKE INSERT ON Instructor FROM B CASCADE;</code> takes it from both B and C. ‡ The command in step 3 is the form the question asks for. Many real systems also accept only one table in each GRANT. ‡"
      },
      {
       "type": "written",
       "q": "<b>h.</b> State the advantages and disadvantages of DDBMSs.",
       "ans": "A <b>DDBMS</b> is the software system that permits the management of a distributed database and makes the distribution transparent to users.<br><br><b>Advantages</b><br><b>1. Organizational structure:</b> many applications are naturally distributed over different locations.<br><b>2. Shareability and local autonomy:</b> data can be shared with remote sites while each site controls its own data.<br><b>3. Improved availability:</b> if one site fails, the others continue in operation.<br><b>4. Improved reliability:</b> replicated data can still be reached after a failure.<br><b>5. Improved performance:</b> data is near the site that uses it most, and each site has a smaller database.<br><b>6. Economics:</b> several small computers can cost less than one large one. ‡<br><b>7. Modular growth:</b> new sites can be added without disturbing the others. ‡<br><br><b>Disadvantages</b><br><b>1. Complexity:</b> distribution and replication must be hidden from the user.<br><b>2. Cost</b> of hardware, software and communication. ‡<br><b>3. Security:</b> many sites and the network must be protected. ‡<br><b>4. Integrity control is more difficult.</b><br><b>5. Lack of standards.</b><br><b>6. Lack of experience.</b><br><b>7. Database design is more complex:</b> fragmentation, replication and allocation must be decided.<br><br>(L11, Advantages of DDBMSs and Disadvantages of DDBMSs. The slides give the bold names only.)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023 CS206, Model A",
   "meta": "Midterm · 1 hour · 20 marks · CS206 Database Management System (Credit) · 2nd level · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
   "note": "From the doctors' typed paper with its answers (official model answer). Our answers follow it; every correction to it is stated in the answer, and every SQL statement was run.",
   "sections": [
    {
     "title": "Question One",
     "marks": "14 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a college database that:<br>• The college is organized from courses, instructors, and students.<br>• Each course contains (Name, Duration, and Code).<br>• Instructors contain (Name, Phone, and ID).<br>• Students contain (Fname, Lname, several phones, and Code).<br>• Know that the instructor teaches several courses and the course taught by one instructor. <i>(7 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>INSTRUCTOR</b>: ID (key, underlined); Name, Phone.<br><b>COURSE</b>: Code (key, underlined); Name, Duration.<br><b>STUDENT</b>: Code (key, underlined); Name (composite: Fname, Lname), Phone (multivalued, double oval).<br><br><b>Relationships</b><br><span class=\"ltr\">INSTRUCTOR ═1═ &lt;TEACH&gt; ═M═ COURSE</span><br>The instructor teaches several courses and a course is taught by one instructor.<br><span class=\"ltr\">COURSE ═M═ &lt;TAKEN_BY&gt; ═M═ STUDENT</span><br>Not stated in the text; the model answer takes it as many to many.<br><br>This is the doctors' model answer, which draws every line double (total).<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the referential constraints schema of the previous (ERD) (the college database: courses, instructors, students). <i>(3 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>INSTRUCTOR</b> (<b>Instructor_ID</b>*, Name, Phone)<br><br><b>COURSES</b> (<b>Code</b>*, Name, Duration, Inst_ID)<br>FK: Inst_ID → INSTRUCTOR(Instructor_ID)<br><br><b>STUDENTS</b> (<b>Code</b>*, Fname, Lname)<br><br><b>STUDENT_PHONE</b> (<b>Student_code</b>*, <b>Phone</b>*)<br>FK: Student_code → STUDENTS(Code)<br><br><b>STUDENT_COURSE</b> (<b>Course_code</b>*, <b>St_code</b>*)<br>FK: Course_code → COURSES(Code)<br>FK: St_code → STUDENTS(Code)<br><br><b>Why:</b> TEACH is 1:M, so the instructor's ID goes to COURSES. TAKEN_BY is M:M, so it becomes STUDENT_COURSE. The multivalued phone becomes STUDENT_PHONE; a student has several phones, so the key must contain both columns (the printed answer does not underline them)."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Write the Commands to (college database):<br>• Create the student's table.<br>• Retrieve the student's names and phones. <i>(4 marks, 2 each)</i>",
       "ans": "<b>1. Create:</b><pre>CREATE TABLE STUDENTS (\n  Code   VARCHAR(15)  NOT NULL,\n  Fname  VARCHAR(15)  NOT NULL,\n  Lname  VARCHAR(15)  NOT NULL,\n  PRIMARY KEY (Code)\n);</pre>The phones are not here: they are in STUDENT_PHONE.<br><b>2. Retrieve</b> (two tables, so a join condition is needed):<pre>SELECT Fname, Lname, Phone\nFROM STUDENTS, STUDENT_PHONE\nWHERE Code = Student_code;</pre>A student with two phones appears in two rows. (L5, CREATE TABLE; L6, SELECT with a join condition)",
       "key": "The model answer writes: Select Fname, Lname, Phone from student and Phones where St_code =St_Ph_code. The idea is the same join, but the word \"and\" between the tables is not valid SQL (it must be a comma), and its names differ from its own schema."
      }
     ]
    },
    {
     "title": "Question Two · Describe each of the following",
     "marks": "6 marks, 3 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Phases for designing a database.",
       "ans": "<b>1. Requirements specification and analysis:</b> collect what the users need by interviewing them, and write down the data requirements and the functional requirements.<br><b>2. Conceptual design:</b> build the conceptual representation of the database: identify the important entities and relationships (the \"what\"). It does not include details of how data is stored or how operations are implemented. Result: the ER diagram.<br><b>3. Logical design:</b> translate the conceptual representation to the logical structure of the database, which includes designing the relations (tables). Result: the relational schema.<br><b>4. Physical design:</b> decide how the logical structure is to be physically implemented on the target DBMS: storage structures, file organizations, indexes, access paths.<br><br>(L1, Phases for designing a database; L4, Using high-level conceptual data models)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> The Centralized DBMSs Architecture.",
       "ans": "<b>1.</b> All DBMS functionality, application program execution, and user interface processing are carried out on <b>one machine</b> (mainframe computers). The users work on terminals that only display; the terminals are connected to the central computer by a network.<br><b>2.</b> As prices of hardware declined, most users replaced their terminals with PCs and workstations.<br><b>3.</b> Gradually, DBMS systems started to exploit the available processing power at the user side, which led to client/server DBMS architectures.<br><br><b>Diagram:</b><pre> Terminal  Terminal  Terminal\n     ↕         ↕         ↕\n ─────────── Network ──────────\n               ↕\n One machine (mainframe):\n user interface + application\n programs + DBMS + database</pre>(L2, Centralized DBMSs architecture)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023 CS206, Model B",
   "meta": "Midterm · 1 hour · 20 marks · CS206 Database Management System (Credit) · 2nd level · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
   "note": "From the doctors' typed paper with its answers (official model answer). Our answers follow it; every correction to it is stated in the answer, and every SQL statement was run. The same market story came again in the Final 2023/2024.",
   "sections": [
    {
     "title": "Question One",
     "marks": "14 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a market database that:<br>• The market is organized from employees, products, and customers.<br>• Each product contains a code, a name, a quantity and a production and expire dates.<br>• Employee stores each employee's first name, last name, social security number, address, sex (gender), and birth date.<br>• Customer stores each customer's name, social security number, and address. <i>(7 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>PRODUCT</b>: Code (key, underlined); Name, Quantity, P_Date (production), E_Date (expire).<br><b>EMPLOYEE</b>: SSN (key, underlined); Name (composite: Fname, Lname), Address, Sex, BDate.<br><b>CUSTOMER</b>: SSN (key, underlined); Name, Address.<br><br><b>Relationships</b><br><span class=\"ltr\">CUSTOMER ═M═ &lt;BUYS&gt; ═M═ PRODUCT</span><br>A customer buys many products and a product is bought by many customers.<br><span class=\"ltr\">EMPLOYEE ═M═ &lt;HANDLES&gt; ═M═ PRODUCT</span><br>An employee handles (sells) many products and a product is handled by many employees.<br><br><b>Note:</b> the question does not state the relationships. The doctors' model answer of the midterm with the same story draws PRODUCT in the middle, M:M with CUSTOMER and M:M with EMPLOYEE, all double lines (its diamonds carry the names Teach and Taken by, left from the college question; BUYS and HANDLES are our names).<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the referential constraints schema of the previous (ERD) (the market database: employees, products, customers). <i>(3 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>EMPLOYEE</b> (<b>SSN</b>*, Fname, Lname, Address, Sex, BDate)<br><br><b>PRODUCT</b> (<b>Code</b>*, Name, Quantity, P_Date, E_Date)<br><br><b>CUSTOMER</b> (<b>SSN</b>*, Name, Address)<br><br><b>PROD_EMP</b> (<b>E_SSN</b>*, <b>P_Code</b>*)<br>FK: E_SSN → EMPLOYEE(SSN)<br>FK: P_Code → PRODUCT(Code)<br><br><b>PROD_CUST</b> (<b>P_Code</b>*, <b>C_SSN</b>*)<br>FK: P_Code → PRODUCT(Code)<br>FK: C_SSN → CUSTOMER(SSN)<br><br><b>Why:</b> both relationships are M:N, so each one becomes a table whose primary key is the two foreign keys together. The composite Name of the employee is stored as its two parts."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Write the SQL Commands to (market database):<br>• Create the employee Table.<br>• Retrieve the employee's names and addresses. <i>(4 marks, 2 each)</i>",
       "ans": "<b>1. Create:</b><pre>CREATE TABLE EMPLOYEE (\n  SSN      VARCHAR(15)  NOT NULL,\n  Fname    VARCHAR(15)  NOT NULL,\n  Lname    VARCHAR(15)  NOT NULL,\n  Address  VARCHAR(30),\n  Sex      CHAR(1),\n  BDate    DATE,\n  PRIMARY KEY (SSN)\n);</pre><b>2. Retrieve:</b><pre>SELECT Fname, Lname, Address\nFROM EMPLOYEE;</pre>There is no WHERE clause because all employees are wanted. (L5, CREATE TABLE; L6, SELECT)",
       "key": "The model answer gives sex the type boolean; SQL Server has no boolean column type (it uses BIT), and the slides use CHAR."
      }
     ]
    },
    {
     "title": "Question Two · Describe each of the following",
     "marks": "6 marks, 3 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> System &amp; Security Protection.",
       "ans": "<b>System protection:</b> includes protection against <b>hardware or software malfunction (or crashes)</b>. Example: a power failure or a disk failure in the middle of an update; the DBMS recovers the data.<br><b>Security protection:</b> includes protection against <b>unauthorized or malicious access</b>. Example: a user without permission tries to read or change grades; accounts and privileges stop him.<br><b>The difference:</b> the first guards against accidents and failures, the second against people.<br><br>(L1, Introduction: protection)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> The Client Server Architecture.",
       "ans": "<b>Idea:</b> define specialized servers with specific functionalities, and let many client machines use the resources these servers provide.<br><br><b>1. Servers with specific functionalities:</b><br><b>File server:</b> maintains the files of the client machines.<br><b>Printer server:</b> connected to various printers; all print requests by the clients are forwarded to it.<br><b>Web servers or e-mail servers</b>, and <b>database servers</b>.<br><b>2. Client machines</b> provide the user with the appropriate interfaces to utilize these servers, and with local processing power to run local applications.<br><br><b>Client:</b> a user machine that provides user interface capabilities (for example forms- or menu-based GUIs) and local processing.<br><b>Server:</b> a system containing both hardware and software that provides services to the client machines, such as file access, printing, archiving, or database access.<br>Some machines are client sites, with client software installed, and other machines are dedicated servers, connected by a network.<br><br>(L2, Basic client/server architectures)"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2021/2022 (CS206)",
   "meta": "1st term · 2 hours · 50 marks · CS206 Database Management System · 2nd level · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
   "note": "The same course under its older code CS206. Transcribed from a scan of the stamped page (it is in the Drive twice; the first page beside it is only a student's sheet of exam tips). No official key exists: all answers are ours, and every SQL statement was run.",
   "sections": [
    {
     "title": "Question One",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a Bank database that: Each BANK has a unique Code, as well as a Name and Address. Each BANK is related to one or more BANK-BRANCHes, and the Brank-No is unique among each set of BANK-BRANCHes that are related to the same BANK. Each BANK-BRANCH has an Address and Branch Name. Each BANK-BRANCH has zero or more LOANS and zero or more ACCTS. Each ACCOUNT has an Acct-No (unique), Balance, and Type and is related to exactly one BANK-BRANCH and to at least one CUSTOMER. Each LOAN has a Loan-No (unique), Amount, and Type and is related to exactly one BANK-BRANCH and to at least one CUSTOMER. Each CUSTOMER has an SSN (unique), Name, Phone, and Address, and is related to zero or more ACCOUNTs and to zero or more LOANs. Create an ER diagram for a database to represent this application. <i>(15 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>BANK</b>: Code (key, underlined); Name, Address.<br><b>BANK_BRANCH</b>: Branch_No (partial key, dashed underline); Branch_Name, Address. <b>Weak entity</b> (double rectangle): Branch_No is unique only among the branches of one bank, so it is a partial key (dashed underline).<br><b>ACCOUNT</b>: Acct_No (key, underlined); Balance, Type.<br><b>LOAN</b>: Loan_No (key, underlined); Amount, Type.<br><b>CUSTOMER</b>: SSN (key, underlined); Name, Phone, Address.<br><br><b>Relationships</b><br><span class=\"ltr\">BANK ═1═ &lt;&lt;HAS&gt;&gt; ═N═ BANK_BRANCH</span><br>Identifying relationship (double diamond). One or more branches for each bank; every branch belongs to one bank.<br><span class=\"ltr\">BANK_BRANCH ─1─ &lt;ACCTS&gt; ═N═ ACCOUNT</span><br>A branch has zero or more accounts (partial); an account belongs to exactly one branch (total).<br><span class=\"ltr\">BANK_BRANCH ─1─ &lt;LOANS&gt; ═N═ LOAN</span><br>A branch has zero or more loans; a loan belongs to exactly one branch.<br><span class=\"ltr\">ACCOUNT ═M═ &lt;ACCT_CUST&gt; ─N─ CUSTOMER</span><br>An account has at least one customer (total); a customer has zero or more accounts (partial).<br><span class=\"ltr\">LOAN ═M═ &lt;LOAN_CUST&gt; ─N─ CUSTOMER</span><br>A loan has at least one customer (total); a customer has zero or more loans (partial).<br><br><b>Words to look for:</b> the number goes beside the <b>other</b> entity, the line beside the entity that <b>starts</b> the sentence. \"Each ACCOUNT is related to exactly one BANK-BRANCH\": 1 beside BANK_BRANCH, double line beside ACCOUNT. \"At least one CUSTOMER\": many beside CUSTOMER, double line beside ACCOUNT. \"Each CUSTOMER is related to zero or more accounts\": many beside ACCOUNT, single line beside CUSTOMER. If you draw BANK_BRANCH as an ordinary entity you lose the sentence \"unique among each set of branches of the same bank\".<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the Referential Constraints Schema of the previous (ERD) (the Bank database: BANK, BANK-BRANCH, ACCOUNT, LOAN, CUSTOMER). <i>(9 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>BANK</b> (<b>Code</b>*, Name, Address)<br><br><b>BANK_BRANCH</b> (<b>Bank_Code</b>*, <b>Branch_No</b>*, Branch_Name, Address)<br>FK: Bank_Code → BANK(Code)<br><br><b>ACCOUNT</b> (<b>Acct_No</b>*, Balance, Type, Bank_Code, Branch_No)<br>FK: Bank_Code, Branch_No → BANK_BRANCH(Bank_Code, Branch_No)<br><br><b>LOAN</b> (<b>Loan_No</b>*, Amount, Type, Bank_Code, Branch_No)<br>FK: Bank_Code, Branch_No → BANK_BRANCH(Bank_Code, Branch_No)<br><br><b>CUSTOMER</b> (<b>SSN</b>*, Name, Phone, Address)<br><br><b>ACCT_CUST</b> (<b>Acct_No</b>*, <b>SSN</b>*)<br>FK: Acct_No → ACCOUNT(Acct_No)<br>FK: SSN → CUSTOMER(SSN)<br><br><b>LOAN_CUST</b> (<b>Loan_No</b>*, <b>SSN</b>*)<br>FK: Loan_No → LOAN(Loan_No)<br>FK: SSN → CUSTOMER(SSN)<br><br><b>Why:</b> BANK_BRANCH is weak, so its key is the key of its owner BANK plus Branch_No. Each 1:N relationship puts the key of the 1 side as a foreign key on the N side (here the branch key has two columns). Each M:N relationship becomes a table of its own whose key is both foreign keys."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Write SQL statements to answer the following (Bank database):<br><b>1.</b> Create the bank and customer tables.<br><b>2.</b> Retrieve the name and address of all branches.<br><b>3.</b> Add the values (305, nasr-city, 4 abas street) to customer table. <i>(6 marks, 2 each)</i>",
       "ans": "<b>1. Create the two tables:</b><pre>CREATE TABLE BANK (\n  Code     INT          NOT NULL,\n  Name     VARCHAR(30)  NOT NULL,\n  Address  VARCHAR(50),\n  PRIMARY KEY (Code)\n);\nCREATE TABLE CUSTOMER (\n  SSN      CHAR(9)      NOT NULL,\n  Name     VARCHAR(30)  NOT NULL,\n  Phone    VARCHAR(15),\n  Address  VARCHAR(50),\n  PRIMARY KEY (SSN)\n);</pre><b>2. Retrieve:</b><pre>SELECT Branch_Name, Address\nFROM BANK_BRANCH;</pre><b>3. Insert:</b><pre>INSERT INTO CUSTOMER\n  (SSN, Name, Address)\nVALUES ('305', 'nasr-city',\n        '4 abas street');</pre>CUSTOMER has four columns and the paper gives three values, so the column list is necessary; Phone is not mentioned and becomes NULL. The paper does not say which value belongs to which column; the order SSN, Name, Address is our reading.<br><br>(L5, The CREATE TABLE command; L6, SELECT and INSERT)"
      }
     ]
    },
    {
     "title": "Question Two · Answer five questions only",
     "marks": "20 marks, 4 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> What are the Basic Concepts to Database Security?",
       "ans": "<b>1. Authentication:</b> a mechanism that determines whether a user is who he or she claims to be. Example: login with an account id and a password.<br><b>2. Authorization:</b> the granting of a right or privilege, which enables a subject to legitimately have access to a system or a system's objects. Example: <code>GRANT SELECT ON EMPLOYEE TO A3;</code><br><b>3. Access control:</b> a security mechanism (of a DBMS) for restricting access to a system's objects (the database) as a whole. It is handled by creating user accounts and passwords to control the login process.<br><br>(L9, Three basic concepts. The slide writes \"who demands to be\".)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> Explain the Problems of Redundancy and the solution.",
       "ans": "<b>Redundancy</b> means storing the same information in more than one place within a database.<br><br><b>The problems:</b><br><b>1. Redundant storage:</b> some information is stored repeatedly, which wastes space.<br><b>2. Update anomaly:</b> if one copy of the repeated data is updated, an inconsistency is created unless all copies are similarly updated.<br><b>3. Insertion anomaly:</b> it may not be possible to store some information unless some other information is stored as well.<br><b>4. Deletion anomaly:</b> it may not be possible to delete some information without losing some other information as well.<br><br><b>Example:</b> Hourly_Emps(ssn, name, lot, rating, hourly_wages, hours_worked), where the rating determines the hourly wages. Rating 8 with wage 10 is repeated for three employees; changing it in one row only makes the data inconsistent; the wage of a new rating cannot be stored before an employee has it; deleting all employees with rating 5 loses its wage 7.<br><br><b>The solution: decomposition</b> (normalization). Use the functional dependencies to find the problem, then replace the relation with a collection of smaller relations:<br>Hourly_Emps2(ssn, name, lot, rating, hours_worked)<br>Wages(rating, hourly_wages)<br>Each wage is now stored once. Decomposition should be used judiciously: it must be possible to join the small relations back without losing information (lossless join), and some queries become more expensive.<br><br>(L10, The problems of redundancy)"
      },
      {
       "type": "written",
       "q": "<b>c.</b> What are the types of Data replication?",
       "ans": "<b>Replication:</b> a copy of a fragment may be maintained at several sites. The types are named by how the copies are updated:<br><b>1. Synchronous replication:</b> all copies must be updated <b>before the transaction commits</b>. Data distribution is transparent and the copies are always consistent, but it is expensive.<br><b>2. Asynchronous replication:</b> copies are <b>periodically updated</b>. The modifying transaction is allowed to commit before all copies have been changed. Users are aware of data distribution and of consistency issues. It is cheaper, so current products follow this approach. It has two kinds:<br><b>Peer-to-peer replication:</b> several copies are master copies.<br><b>Primary site replication:</b> only the primary copy is updateable.<br><br><b>By how much is copied</b> (course book, 9.7.2): <b>full replication</b> (the whole database at every site: best availability, slow updates), <b>no replication</b> (each fragment at exactly one site) and <b>partial replication</b> (some fragments are replicated and others are not).<br><br>(L11, Types of updates in replication)"
      },
      {
       "type": "written",
       "q": "<b>d.</b> Describe the Three-Tier Architectures for Web Applications.",
       "ans": "The three tiers are: user interface, application rules, and data access.<br><b>1. Presentation layer</b> (client: GUI or web browser): displays information to the user and allows data entry.<br><b>2. Business logic layer</b> (application server or web server): handles the intermediate rules and constraints before data is passed up to the user or down to the DBMS. It can also act as a Web server, which retrieves query results from the database server and formats them into dynamic Web pages that are viewed by the Web browser at the client side.<br><b>3. Bottom layer, database services</b> (database server): includes all data management services.<br><br><b>Diagram:</b><pre> Client: GUI, Web browser\n (presentation layer)\n          ↕\n Application server or Web server\n (business logic layer)\n          ↕\n Database server: DBMS\n (database services layer)</pre>The middle layer runs application programs and stores business rules, and it sits between the client and the database server. If the layers are divided further, the architecture is called n-tier. (L2, Three-tier and n-tier architectures)"
      },
      {
       "type": "written",
       "q": "<b>e.</b> Describe the 1st, 2nd, and 3rd Normal Forms.",
       "ans": "<b>First normal form (1NF):</b> a relation is in 1NF if and only if <b>all attribute values are atomic</b>. No composite attributes, multivalued attributes or nested relations. Example: DEPARTMENT with several values in Dlocations is not in 1NF; move them to DEPT_LOCATIONS(Dnumber, Dlocation), with both columns as the key.<br><br><b>Full functional dependence (FFD):</b> Y is FFD on X if Y depends on X and not on any proper subset of X.<br><br><b>Second normal form (2NF):</b> a relation is in 2NF if and only if it is in 1NF and <b>all non-key attributes are FFD on the primary key</b>. Any 1NF relation with a simple (one-attribute) primary key is in 2NF. Example: Employee(SSN, Pno, Name, Dno, Salary, Hours) with key (SSN, Pno) is not in 2NF, because Name, Dno and Salary depend on SSN alone. Divide it: R1(SSN, Name, Dno, Salary) and R2(SSN, Pno, Hours).<br><br><b>Third normal form (3NF):</b> a relation is in 3NF if and only if <b>all non-key attributes are FFD on the primary key</b> and <b>all non-key attributes are mutually independent</b>. Example: in R1 all employees in one department have the same salary, so Dno → Salary, and R1 is in 2NF but not in 3NF. Divide it: R3(SSN, Name, Dno) and R4(Dno, Salary).<br><br>(L10, Normal forms)"
      },
      {
       "type": "written",
       "q": "<b>f.</b> State the advantages and disadvantages of Distributed DBMSs.",
       "ans": "A <b>DDBMS</b> is the software system that permits the management of a distributed database and makes the distribution transparent to users.<br><br><b>Advantages</b><br><b>1. Organizational structure:</b> many applications are naturally distributed over different locations.<br><b>2. Shareability and local autonomy:</b> data can be shared with remote sites while each site controls its own data.<br><b>3. Improved availability:</b> if one site fails, the others continue in operation.<br><b>4. Improved reliability:</b> replicated data can still be reached after a failure.<br><b>5. Improved performance:</b> data is near the site that uses it most, and each site has a smaller database.<br><b>6. Economics:</b> several small computers can cost less than one large one. ‡<br><b>7. Modular growth:</b> new sites can be added without disturbing the others. ‡<br><br><b>Disadvantages</b><br><b>1. Complexity:</b> distribution and replication must be hidden from the user.<br><b>2. Cost</b> of hardware, software and communication. ‡<br><b>3. Security:</b> many sites and the network must be protected. ‡<br><b>4. Integrity control is more difficult.</b><br><b>5. Lack of standards.</b><br><b>6. Lack of experience.</b><br><b>7. Database design is more complex:</b> fragmentation, replication and allocation must be decided.<br><br>(L11, Advantages of DDBMSs and Disadvantages of DDBMSs. The slides give the bold names only.)"
      },
      {
       "type": "written",
       "q": "<b>g.</b> Write the steps and the codes using java to connect to SQL Database where: (database name=\"University\", username =\"Modern\", password =\"Academy\").",
       "ans": "<b>Steps</b><br><b>1.</b> In SQL Server Management Studio, connect with SQL Server authentication, create the database <code>University</code> and its tables.<br><b>2.</b> In NetBeans, create a new Java project.<br><b>3.</b> Right-click Libraries, choose Add JAR/Folder, and add the JDBC driver file <code>sqljdbc4.jar</code>.<br><b>4.</b> Right-click the project, choose New, Java Class, and name it <code>Sql</code>.<br><b>5.</b> Write the connection function: the url of the server and the database, the username, the password, then <code>DriverManager.getConnection</code>.<br><b>6.</b> Call it from <code>main</code> and run. It prints CONNECTED if the connection succeeds.<br><br><b>Code</b><pre>import java.sql.Connection;\nimport java.sql.DriverManager;\n\npublic class Sql {\n  public static Connection con;\n\n  public static void ConnectToSQL() {\n    try {\n      String url =\n        \"jdbc:sqlserver://localhost;\"\n        + \"databaseName=University\";\n      String username = \"Modern\";\n      String password = \"Academy\";\n      con = DriverManager.getConnection(\n              url, username, password);\n      System.out.println(\"CONNECTED\");\n    } catch (Exception e) {\n      System.out.println(\n          \"ERROR Connection\");\n    }\n  }\n\n  public static void main(\n      String[] args) {\n    ConnectToSQL();\n  }\n}</pre>To run a statement after that: <code>Statement stmt = con.createStatement(); stmt.execute(sql);</code> and at the end <code>con.close();</code><br><br>(L8, Using NetBeans, and the connection class)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2021/2022 CS206, Model A",
   "meta": "Midterm · 1st term · 20 marks (14 + 6) · CS206 Database Management Systems · 2nd level",
   "note": "From the doctors' typed paper with its answers (official key). The file has no header with time or names. Our answers follow it; every correction to it is stated, and every SQL statement was run.",
   "sections": [
    {
     "title": "Question One",
     "marks": "14 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw the Entity- Relationship Diagram (ERD) for Library with the following elements:<br>• Books (identified by ISBN (International Standard Book Number), with title, type, page-count and price).<br>• Information about publisher (identified by Publisher-Code with name, city and phone)<br>• The author (identified by Author-ID with first-name and last-name attributes).<br>• One publisher can publish many books. One book can only be published by one publisher. One book can be written by many authors. One author can write many books. <i>(7 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>BOOK</b>: ISBN (key, underlined); Title, Type, Page_Count, Price.<br><b>PUBLISHER</b>: Publisher_Code (key, underlined); Name, City, Phone.<br><b>AUTHOR</b>: Author_ID (key, underlined); Fname, Lname.<br><br><b>Relationships</b><br><span class=\"ltr\">PUBLISHER ─1─ &lt;PUBLISH&gt; ─M─ BOOK</span><br>One publisher can publish many books; one book is published by one publisher.<br><span class=\"ltr\">BOOK ─M─ &lt;WRITTEN&gt; ─M─ AUTHOR</span><br>One book can be written by many authors and one author can write many books.<br><br>The question gives no participation rule, so the lines are single, as in the doctors' answer. The same example is in the slides (L4, Library).<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key.",
       "key": "The drawing in the model answer forgets the publisher's Name; its schema has it."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the Referential Constraints SCHEMA of the previous (ERD) (Library: books, publishers, authors). <i>(3 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>PUBLISHER</b> (<b>Publisher_ID</b>*, Name, City, Phone)<br><br><b>BOOK</b> (<b>ISBN</b>*, Title, Type, Page_Count, Price, Publisher_ID)<br>FK: Publisher_ID → PUBLISHER(Publisher_ID)<br><br><b>AUTHOR</b> (<b>Author_ID</b>*, Fname, Lname)<br><br><b>BOOK_AUTHORS</b> (<b>ISBN</b>*, <b>Author_ID</b>*)<br>FK: ISBN → BOOK(ISBN)<br>FK: Author_ID → AUTHOR(Author_ID)<br><br>Publisher_ID is the Publisher-Code of the question. PUBLISH is 1:M, so it goes to BOOK as a foreign key; WRITTEN is M:M, so it becomes BOOK_AUTHORS."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Write the Commands to (Library database):<br>• Create the Book Table.<br>• Retrieve the title and price of all books <i>(4 marks, 2 each)</i>",
       "ans": "<b>1. Create:</b><pre>CREATE TABLE BOOK (\n  ISBN          VARCHAR(13)  NOT NULL,\n  Title         VARCHAR(50)  NOT NULL,\n  Type          VARCHAR(15)  NOT NULL,\n  Page_Count    INT          NOT NULL,\n  Price         INT          NOT NULL,\n  Publisher_ID  INT          NOT NULL,\n  PRIMARY KEY (ISBN),\n  FOREIGN KEY (Publisher_ID)\n    REFERENCES PUBLISHER(Publisher_ID)\n);</pre><b>2. Retrieve:</b><pre>SELECT Title, Price\nFROM BOOK;</pre>A name with a hyphen, such as Page-Count, is not allowed in SQL without quotes, so an underscore is used. ISBN is text because a 13-digit number does not fit in INT. ‡<br><br>(L5, CREATE TABLE; L6, SELECT)",
       "key": "The model answer declares ISBN as int, writes \"Forign Key\" beside Publisher-ID as well as a FOREIGN KEY line, and refers to Publisher(ID), a column its schema calls Publisher-ID."
      }
     ]
    },
    {
     "title": "Question Two · Describe each of the following",
     "marks": "6 marks, 3 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Two-Tier Client/Server Architectures for DBMSs",
       "ans": "The work is divided between a client and a server that are connected by a network.<br><b>The server handles:</b> query and transaction functionality related to SQL processing (it holds the DBMS and the data).<br><b>The client handles:</b> user interface programs and application programs. Once the connection is created, the client program can communicate with the DBMS.<br><br><b>The connection standards:</b><br><b>ODBC</b> (Open Database Connectivity) provides an application programming interface (API) that allows client-side programs to call the DBMS. Both client and server machines must have the necessary software installed.<br><b>JDBC</b> allows Java client programs to access one or more DBMSs through a standard interface.<br><br><b>Diagram:</b><pre> Client: user interface\n + application programs\n          ↕  ODBC / JDBC\n Server: DBMS, SQL queries\n and transactions, database</pre>(L2, Two-tier client/server architectures for DBMSs)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> The advantages of Database Management System",
       "ans": "<b>Advantages of a DBMS</b><br><b>1. Reduction (control) of redundancy:</b> each fact is stored once, by data normalization, instead of being repeated in many files.<br><b>2. Sharing of data:</b> multiple users and programs access the database at the same time, under concurrency control.<br><b>3. Data integrity:</b> integrity constraints are enforced (referential integrity, key or uniqueness, business rules).<br><b>4. Data security:</b> unauthorized access is restricted by the security and authorization subsystem.<br><b>5. Backup and recovery</b> after hardware or software failure.<br><b>6. Efficient query processing:</b> storage structures and search techniques such as indexes, buffering and query optimization.<br><b>7. Multiple user interfaces</b>, and representing complex relationships among data.<br>Additional: reduced application development time, flexibility, up-to-date information, economies of scale.<br><br>(The doctors' model answer lists the first four; the rest are in L1, Advantages of using the DBMS approach)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2021/2022 CS206, Model B",
   "meta": "Midterm · 1st term · 20 marks (14 + 6) · CS206 Database Management Systems · 2nd level",
   "note": "From the doctors' typed paper with its answers (official key). The file has no header with time or names. Our answers follow it; every correction to it is stated, and every SQL statement was run. In part c the paper prints \"Retrieve the title and price of all books\", a line left from Model A: the college database has no books, and the official answer retrieves the name and location of the departments.",
   "sections": [
    {
     "title": "Question One",
     "marks": "14 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a college database that contains many departments. We have the following statements.<br>• Each department (attributes are \"location\" and \"D_Name\" which identify a department uniquely) can offer any number of courses (attributes are C_name, duration, and C_ID)<br>• Many instructors (its attributes are Fname, Lname, phone , and Instructor_ID) can work in a department<br>• Many students (its attributes are Fname, Lname, phone, and Student_ID)<br>• For each department there is a Head. An instructor can be head of only one department. Each instructor can take any number of courses. A course can be taken by only one instructor. A student can enroll for any number of courses. Each course can have any number of students <i>(7 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>DEPARTMENT</b>: D_Name (key, underlined); Location.<br><b>COURSE</b>: C_ID (key, underlined); C_Name, Duration.<br><b>INSTRUCTOR</b>: Instructor_ID (key, underlined); Fname, Lname, Phone.<br><b>STUDENT</b>: Student_ID (key, underlined); Fname, Lname, Phone.<br><br><b>Relationships</b><br><span class=\"ltr\">DEPARTMENT ─1─ &lt;OFFERS&gt; ─N─ COURSE</span><br>A department can offer any number of courses.<br><span class=\"ltr\">DEPARTMENT ─1─ &lt;HEADED_BY&gt; ─1─ INSTRUCTOR</span><br>Each department has a head; an instructor can be head of only one department.<br><span class=\"ltr\">DEPARTMENT ─1─ &lt;HAS&gt; ─N─ INSTRUCTOR</span><br>Many instructors can work in a department.<br><span class=\"ltr\">COURSE ─N─ &lt;IS_TAUGHT_BY&gt; ─1─ INSTRUCTOR</span><br>An instructor takes any number of courses; a course is taken by only one instructor.<br><span class=\"ltr\">COURSE ─M─ &lt;ENROLLED_BY&gt; ─N─ STUDENT</span><br>A student enrolls for any number of courses and a course has any number of students.<br><br>This is the doctors' model answer, which uses single lines everywhere. \"For each department there is a Head\" allows a double line on the DEPARTMENT side of HEADED_BY.<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key.",
       "key": "The sentence about the department can be read as a key of two attributes (location with D_Name); the model answer underlines D_Name only, and we follow it."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the Referential Constraints SCHEMA of the previous (ERD) (the college: departments, courses, instructors, students). <i>(3 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>DEPARTMENT</b> (<b>D_Name</b>*, Location, Instructor_ID)<br>FK: Instructor_ID → INSTRUCTOR(Instructor_ID)<br><br><b>INSTRUCTOR</b> (<b>Instructor_ID</b>*, Fname, Lname, Phone, D_Name)<br>FK: D_Name → DEPARTMENT(D_Name)<br><br><b>COURSES</b> (<b>C_ID</b>*, C_Name, Duration, Instructor_ID, D_Name)<br>FK: Instructor_ID → INSTRUCTOR(Instructor_ID)<br>FK: D_Name → DEPARTMENT(D_Name)<br><br><b>STUDENT</b> (<b>Student_ID</b>*, Fname, Lname, Phone)<br><br><b>ENROLL</b> (<b>C_ID</b>*, <b>Student_ID</b>*)<br>FK: C_ID → COURSES(C_ID)<br>FK: Student_ID → STUDENT(Student_ID)<br><br>Instructor_ID in DEPARTMENT is the head. D_Name in COURSES comes from OFFERS, and Instructor_ID in COURSES from IS_TAUGHT_BY.",
       "key": "The model answer's Courses table has no department column, so its own relationship Offers is lost. We add D_Name."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Write the SQL Commands to (college database):<br>• Create the Department Table.<br>• Retrieve the title and price of all books [printed so; the official answer retrieves the name and location of all departments] <i>(4 marks, 2 each)</i>",
       "ans": "<b>1. Create:</b><pre>CREATE TABLE DEPARTMENT (\n  D_Name         VARCHAR(15)  NOT NULL,\n  Location       VARCHAR(15)  NOT NULL,\n  Instructor_ID  INT          NOT NULL,\n  PRIMARY KEY (D_Name),\n  FOREIGN KEY (Instructor_ID)\n    REFERENCES\n      INSTRUCTOR(Instructor_ID)\n);</pre><b>2. Retrieve</b> the name and location of all departments (the official answer):<pre>SELECT D_Name, Location\nFROM DEPARTMENT;</pre>The printed wording belongs to the Library paper; there it is <code>SELECT Title, Price FROM BOOK;</code><br><br>(L5, CREATE TABLE; L6, SELECT)"
      }
     ]
    },
    {
     "title": "Question Two · Describe each of the following",
     "marks": "6 marks, 3 each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> The Three-Tier Architectures for Web Applications.",
       "ans": "The three tiers are: user interface, application rules, and data access.<br><b>1. Presentation layer</b> (client: GUI or web browser): displays information to the user and allows data entry.<br><b>2. Business logic layer</b> (application server or web server): handles the intermediate rules and constraints before data is passed up to the user or down to the DBMS. It can also act as a Web server, which retrieves query results from the database server and formats them into dynamic Web pages that are viewed by the Web browser at the client side.<br><b>3. Bottom layer, database services</b> (database server): includes all data management services.<br><br><b>Diagram:</b><pre> Client: GUI, Web browser\n (presentation layer)\n          ↕\n Application server or Web server\n (business logic layer)\n          ↕\n Database server: DBMS\n (database services layer)</pre>The middle layer runs application programs and stores business rules, and it sits between the client and the database server. If the layers are divided further, the architecture is called n-tier. (L2, Three-tier and n-tier architectures)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> When Not to Use a DBMS?",
       "ans": "It is more desirable to use regular files for:<br><b>1.</b> Simple, well-defined database applications that are not expected to change at all.<br><b>2.</b> Stringent, real-time requirements that may not be met because of DBMS overhead.<br><b>3.</b> Embedded systems with limited storage capacity.<br><b>4.</b> No multiple-user access to data.<br><br>(L1, When not to use a DBMS)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2020/2021 CS206, Model A",
   "meta": "Midterm · 20 marks (4 + 10 + 6) · CS206 Database Management System (Credit) · 2nd year",
   "note": "From the doctors' typed model answer (official key). The file has no header with time or names. Our answers follow it; every correction to it is stated, and every SQL statement was run.",
   "sections": [
    {
     "title": "Question One",
     "marks": "2 marks each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> State the advantages of Database Management System",
       "ans": "<b>Advantages of a DBMS</b><br><b>1. Reduction (control) of redundancy:</b> each fact is stored once, by data normalization, instead of being repeated in many files.<br><b>2. Sharing of data:</b> multiple users and programs access the database at the same time, under concurrency control.<br><b>3. Data integrity:</b> integrity constraints are enforced (referential integrity, key or uniqueness, business rules).<br><b>4. Data security:</b> unauthorized access is restricted by the security and authorization subsystem.<br><b>5. Backup and recovery</b> after hardware or software failure.<br><b>6. Efficient query processing:</b> storage structures and search techniques such as indexes, buffering and query optimization.<br><b>7. Multiple user interfaces</b>, and representing complex relationships among data.<br>Additional: reduced application development time, flexibility, up-to-date information, economies of scale.<br><br>(The doctors' model answer lists the first four; the rest are in L1, Advantages of using the DBMS approach)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> Describe the Three-Tier Architectures for Web Applications",
       "ans": "The three tiers are: user interface, application rules, and data access.<br><b>1. Presentation layer</b> (client: GUI or web browser): displays information to the user and allows data entry.<br><b>2. Business logic layer</b> (application server or web server): handles the intermediate rules and constraints before data is passed up to the user or down to the DBMS. It can also act as a Web server, which retrieves query results from the database server and formats them into dynamic Web pages that are viewed by the Web browser at the client side.<br><b>3. Bottom layer, database services</b> (database server): includes all data management services.<br><br><b>Diagram:</b><pre> Client: GUI, Web browser\n (presentation layer)\n          ↕\n Application server or Web server\n (business logic layer)\n          ↕\n Database server: DBMS\n (database services layer)</pre>The middle layer runs application programs and stores business rules, and it sits between the client and the database server. If the layers are divided further, the architecture is called n-tier. (L2, Three-tier and n-tier architectures)"
      }
     ]
    },
    {
     "title": "Question Two",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a Company which organized from employees and projects.<br>• Each employee stores employee's name, Social Security number, more than one telephone, and address. Employee is work on several projects each of which has a name, a code, and a single location. Keep track of the number of hours per week that an employee works on project. <i>(6 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>EMPLOYEE</b>: Ssn (key, underlined); Name (composite: Fname, Lname), Address, Tel (multivalued, double oval).<br><b>PROJECT</b>: Code (key, underlined); Name, Location.<br><br><b>Relationships</b><br><span class=\"ltr\">EMPLOYEE ═M═ &lt;WORKS_ON&gt; ═N═ PROJECT</span><br>An employee works on several projects, and the hours per week are kept for each project. Attribute of the relationship: <b>Hours</b>.<br><br>Hours is an attribute of the relationship because it depends on the employee and the project together.<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the Referential Constraints Schema for the previous (ERD) (the company: employees and projects). <i>(4 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>EMPLOYEE</b> (<b>Ssn</b>*, Fname, Lname, Address)<br><br><b>E_TELEPHONE</b> (<b>Essn</b>*, <b>Tel</b>*)<br>FK: Essn → EMPLOYEE(Ssn)<br><br><b>PROJECTS</b> (<b>Code</b>*, Name, Location)<br><br><b>WORKS_ON</b> (<b>Essn</b>*, <b>P_Code</b>*, Hours)<br>FK: Essn → EMPLOYEE(Ssn)<br>FK: P_Code → PROJECTS(Code)<br><br>The multivalued telephone becomes a table, and the M:N relationship becomes WORKS_ON with Hours.",
       "key": "The model answer underlines only Essn in Works_on and in E_Telephone. An employee has several projects and several telephones, so the key must contain both columns."
      }
     ]
    },
    {
     "title": "Question Three · From question two, write SQL command to",
     "marks": "2 marks each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Create the projects table (Code, Name, Location).",
       "ans": "<pre>CREATE TABLE PROJECTS (\n  Code      CHAR(5)      NOT NULL,\n  Name      VARCHAR(15)  NOT NULL,\n  Location  VARCHAR(15)  NOT NULL,\n  PRIMARY KEY (Code)\n);</pre>(L5, CREATE TABLE)",
       "key": "The model answer uses VARCHAR(9) for the name and VARCHAR(5) for the location: cairo has exactly five letters, but a longer city would not fit."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Insert new project which its name is test, location is cairo, and code is 7",
       "ans": "<pre>INSERT INTO PROJECTS\nVALUES ('7', 'test', 'cairo');</pre>The values follow the order of the columns in the table: Code, Name, Location. (L6, INSERT)",
       "key": "The model answer writes the texts between double quotes; standard SQL and SQL Server use single quotes for text."
      },
      {
       "type": "written",
       "q": "<b>c.</b> List all the names and codes of the projects which at location cairo.",
       "ans": "<pre>SELECT Name, Code\nFROM PROJECTS\nWHERE Location = 'cairo';</pre>(L6, SELECT-FROM-WHERE)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2020/2021 CS206, Model B",
   "meta": "Midterm · 20 marks (4 + 10 + 6) · CS206 Database Management System (Credit) · 2nd year",
   "note": "From the doctors' typed model answer (official key). The file has no header with time or names. Our answers follow it; every correction to it is stated, and every SQL statement was run.",
   "sections": [
    {
     "title": "Question One · Describe each of the following",
     "marks": "2 marks each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Two-Tier Client/Server Architectures for DBMSs",
       "ans": "The work is divided between a client and a server that are connected by a network.<br><b>The server handles:</b> query and transaction functionality related to SQL processing (it holds the DBMS and the data).<br><b>The client handles:</b> user interface programs and application programs. Once the connection is created, the client program can communicate with the DBMS.<br><br><b>The connection standards:</b><br><b>ODBC</b> (Open Database Connectivity) provides an application programming interface (API) that allows client-side programs to call the DBMS. Both client and server machines must have the necessary software installed.<br><b>JDBC</b> allows Java client programs to access one or more DBMSs through a standard interface.<br><br><b>Diagram:</b><pre> Client: user interface\n + application programs\n          ↕  ODBC / JDBC\n Server: DBMS, SQL queries\n and transactions, database</pre>(L2, Two-tier client/server architectures for DBMSs)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> System &amp; Security Protection.",
       "ans": "<b>System protection:</b> includes protection against <b>hardware or software malfunction (or crashes)</b>. Example: a power failure or a disk failure in the middle of an update; the DBMS recovers the data.<br><b>Security protection:</b> includes protection against <b>unauthorized or malicious access</b>. Example: a user without permission tries to read or change grades; accounts and privileges stop him.<br><b>The difference:</b> the first guards against accidents and failures, the second against people.<br><br>(L1, Introduction: protection)"
      }
     ]
    },
    {
     "title": "Question Two",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Draw an Entity Relationship (ER) model for a Company which organized from employees and departments.<br>• Each department has a name, a code, a several locations and a particular employee who manages the department. We keep track of the start and end dates for employee managing the department. Employee: store each employee's name, Social Security number, and address. Employee is assigned to one department. <i>(6 marks)</i>",
       "ans": "<b>Entities and attributes</b><br><b>EMPLOYEE</b>: Ssn (key, underlined); Name (composite: Fname, Lname), Address.<br><b>DEPARTMENT</b>: Code (key, underlined); Name, Locations (multivalued, double oval).<br><br><b>Relationships</b><br><span class=\"ltr\">EMPLOYEE ═N═ &lt;WORKS_FOR&gt; ═1═ DEPARTMENT</span><br>An employee is assigned to one department.<br><span class=\"ltr\">EMPLOYEE ─1─ &lt;MANAGES&gt; ═1═ DEPARTMENT</span><br>Every department has one manager (total); not every employee is a manager (partial). Attribute of the relationship: <b>Start_date, End_date</b>.<br><br><b>How to read it:</b> <code>═</code> is a double line (total participation: every entity must take part), <code>─</code> is a single line (partial). The number is written beside the entity, as on the slides. Rectangle = entity, double rectangle = weak entity, diamond = relationship, oval = attribute, double oval = multivalued attribute, underlined = key."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Draw the Referential Constraints Schema for the previous (ERD) (the company: employees and departments). <i>(4 marks)</i>",
       "ans": "Each line is one table. Draw the columns as boxes in a row, underline the columns marked * (the primary key), and draw an arrow from every foreign key (FK) to the primary key it refers to.<br><br><b>EMPLOYEE</b> (<b>Ssn</b>*, Fname, Lname, Address, Dno)<br>FK: Dno → DEPARTMENT(Code)<br><br><b>DEPARTMENT</b> (<b>Code</b>*, Name, Manager, Start_Date, End_Date)<br>FK: Manager → EMPLOYEE(Ssn)<br><br><b>DEP_LOCATIONS</b> (<b>Code</b>*, <b>Location</b>*)<br>FK: Code → DEPARTMENT(Code)<br><br>WORKS_FOR is N:1, so the department code goes to EMPLOYEE as Dno. MANAGES is 1:1, so the manager and the two dates go to DEPARTMENT. The multivalued Locations becomes a table.",
       "key": "The model answer calls the second column of Dep_Locations Name and underlines only Code; the column is the location, and both columns form the key because a department has several locations."
      }
     ]
    },
    {
     "title": "Question Three · From question two, write SQL command to",
     "marks": "2 marks each",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Create the Employee table (Ssn, Fname, Lname, Address, Dno).",
       "ans": "<pre>CREATE TABLE EMPLOYEE (\n  Ssn      CHAR(9)      NOT NULL,\n  Fname    VARCHAR(20)  NOT NULL,\n  Lname    VARCHAR(20),\n  Address  VARCHAR(30),\n  Dno      VARCHAR(5)   NOT NULL,\n  PRIMARY KEY (Ssn),\n  FOREIGN KEY (Dno)\n    REFERENCES DEPARTMENT(Code)\n);</pre>DEPARTMENT must exist first because of the foreign key. (L5, CREATE TABLE)",
       "key": "The model answer refers to DEPARTMENT(Dnumber), but the key of its own Department table is called Code."
      },
      {
       "type": "written",
       "q": "<b>b.</b> List all the addresses of the employees whose first name is aly.",
       "ans": "<pre>SELECT Address\nFROM EMPLOYEE\nWHERE Fname = 'aly';</pre>(L6, SELECT-FROM-WHERE)"
      },
      {
       "type": "written",
       "q": "<b>c.</b> Insert new employee where his first name is \"aly\", address is \"4 Kordy st.\", department code is 2, and ssn is 15",
       "ans": "<pre>INSERT INTO EMPLOYEE\nVALUES ('15', 'aly', NULL,\n        '4 Kordy st.', '2');</pre>The last name is not given, so NULL is written in its place to keep the order of the columns. (L6, INSERT)"
      }
     ]
    }
   ]
  }
 ]
};
