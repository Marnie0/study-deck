// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.db = {
 "1": [
  {
   "q": "Two agents press \"book\" for the last seat on a flight at the same moment. Which part of the DBMS makes sure that only one of them gets it?",
   "o": [
    [
     "The backup and recovery subsystem",
     "Recovery restores the database after a failure; here nothing failed, two users are updating the same data."
    ],
    [
     "The concurrency control software",
     "Correct. It ensures that several users updating the same data do so in a controlled manner, so the result is correct."
    ],
    [
     "The security and authorization subsystem",
     "Both agents are authorized users; security only decides who may enter and what he may do."
    ],
    [
     "The database catalog with its meta-data",
     "The catalog describes the structure of the data; it does not control simultaneous updates."
    ]
   ],
   "a": 1
  },
  {
   "q": "We add a new field Birth_date to STUDENT, change only the description in the catalog, and the old programs still run. This shows:",
   "o": [
    [
     "program-data independence",
     "Correct. The file structure is stored in the catalog, separately from the programs, so the programs are not changed."
    ],
    [
     "program-operation independence",
     "That is about calling an operation by its interface while its implementation changes; here a data field was added."
    ],
    [
     "the atomicity property",
     "Atomicity is about executing all or none of the operations of a transaction, not about program changes."
    ],
    [
     "controlled redundancy",
     "Nothing is stored twice here; a new field was only added to the description of STUDENT."
    ]
   ],
   "a": 0
  },
  {
   "q": "GRADE_REPORT also stores Student_name. In which record is the data inconsistent with STUDENT (Smith = 17, Brown = 8)?",
   "o": [
    [
     "17, Smith, section 119, grade C",
     "Number 17 belongs to Smith in STUDENT, so number and name agree in this record."
    ],
    [
     "8, Brown, section 102, grade B",
     "Number 8 belongs to Brown in STUDENT, so this record is consistent."
    ],
    [
     "8, Brown, section 85, grade A",
     "Number 8 is Brown, and an equal number in several records is normal because he took several sections."
    ],
    [
     "8, Smith, section 92, grade A",
     "Correct. Number 8 is Brown in STUDENT, but this record gives the name Smith."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why would a designer choose denormalization?",
   "o": [
    [
     "To save storage space",
     "Denormalization stores some data more than once, so it uses more space, not less."
    ],
    [
     "To stop unauthorized access to grades",
     "Access is restricted by the security and authorization subsystem, not by repeating data."
    ],
    [
     "To improve the performance of queries",
     "Correct. Controlled redundancy avoids searching several files to collect data that is needed together."
    ],
    [
     "To store each data item in one place only",
     "Storing each item in only one place is data normalization, the opposite idea."
    ]
   ],
   "a": 2
  },
  {
   "q": "A course may not be taken before its prerequisites, and those have prerequisites too. In UNIVERSITY (CS3380 needs CS3320 and MATH2410; CS3320 needs CS1310), how many <b>different</b> courses must be passed before CS3380?",
   "o": [
    [
     "2",
     "Two are only the direct prerequisites, CS3320 and MATH2410; CS3320 itself needs CS1310."
    ],
    [
     "3",
     "Correct. CS3320 and MATH2410 directly, and CS1310 because CS3320 needs it."
    ],
    [
     "4",
     "Four would count CS3380 itself; the question asks for the courses before it."
    ],
    [
     "1",
     "One would be the answer for CS3320, which needs only CS1310; CS3380 itself has two rows in PREREQUISITE."
    ]
   ],
   "a": 1
  },
  {
   "q": "Specifying that Name is a string of 30 characters and that Class is an integer is part of:",
   "o": [
    [
     "defining the database",
     "Correct. Defining means specifying the data types, structures, and constraints of the data to be stored."
    ],
    [
     "constructing the database",
     "Constructing means storing the data itself on a medium controlled by the DBMS, after it is defined."
    ],
    [
     "manipulating the database",
     "Manipulating means querying, updating and generating reports from data that is already stored."
    ],
    [
     "sharing the database",
     "Sharing means that multiple users and programs access the database simultaneously."
    ]
   ],
   "a": 0
  },
  {
   "q": "A company keeps 2 million customers, 3 forms for each customer, and 500 characters (1 byte each) in a form. How large is this data? (1 gigabyte = 10<sup>9</sup> bytes)",
   "o": [
    [
     "1 gigabyte",
     "This is 2 million × 500 and forgets that each customer has 3 forms."
    ],
    [
     "6 gigabytes",
     "This takes 1000 characters in a form; the form has only 500."
    ],
    [
     "3 gigabytes",
     "Correct. 2,000,000 × 3 × 500 = 3,000,000,000 bytes = 3 gigabytes."
    ],
    [
     "30 gigabytes",
     "This has one zero too many: 2,000,000 × 1,500 is 3 billion, not 30 billion."
    ]
   ],
   "a": 2
  },
  {
   "q": "In Figure 1.1, what do the two stores at the bottom of the database system hold?",
   "o": [
    [
     "The application programs and the queries",
     "Programs and queries are above the DBMS software; they send requests down to it."
    ],
    [
     "The original database and its backup copy",
     "The figure does not show a backup copy; one of the stores holds the definition of the database."
    ],
    [
     "The software to process queries and the software to access data",
     "These two parts are inside the DBMS software box, not in the stores under it."
    ],
    [
     "The meta-data and the stored database",
     "Correct. One store is the stored database definition (meta-data), the other is the stored database itself."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which sentence is a disadvantage of a DBMS in the doctors' model answer?",
   "o": [
    [
     "The same data must be stored in many files",
     "This is a problem of file processing; a DBMS controls redundancy."
    ],
    [
     "We must invest in hardware, software and training",
     "Correct. The model answer says a good amount is invested in hardware, software, installation facilities and training of users."
    ],
    [
     "Only one user can work on the database at a time",
     "A multiuser DBMS allows many users at the same time; sharing is one of its advantages."
    ],
    [
     "Every new report needs a new data file",
     "New applications use the existing database, so development time is reduced."
    ]
   ],
   "a": 1
  },
  {
   "q": "True or False: a system analyst writes the programs, and an application programmer determines the requirements of end users.",
   "o": [
    [
     "True",
     "The two roles are exchanged in the sentence: analysts determine requirements, programmers implement them."
    ],
    [
     "False",
     "Correct. System analysts determine the requirements of end users; application programmers implement these specifications as programs."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a table of persons with the columns id, name, address, email and age, one complete row is a:",
   "o": [
    [
     "record",
     "Correct. A record is a collection of related fields, so it holds different types of data about one person."
    ],
    [
     "field",
     "A field is one column, such as email; it is the smallest unit and holds one type of data."
    ],
    [
     "view",
     "A view is a subset of the database or derived virtual data for some users, not one stored row."
    ],
    [
     "catalog",
     "The catalog stores the meta-data, such as the names and types of these columns."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which item is an <b>additional implication</b> of the database approach and not one of the seven advantages in the slides?",
   "o": [
    [
     "Providing multiple user interfaces",
     "This is one of the seven advantages; its detail in the slides is graphical user interfaces."
    ],
    [
     "Enforcing integrity constraints",
     "This is one of the seven advantages, with referential integrity and key constraints under it."
    ],
    [
     "Economies of scale",
     "Correct. The additional implications are reduced development time, flexibility, up-to-date information and economies of scale."
    ],
    [
     "Controlling redundancy",
     "This is the first of the seven advantages, by normalization and controlled denormalization."
    ]
   ],
   "a": 2
  }
 ],
 "2": [
  {
   "q": "Three-schema and three-tier are different ideas. Which pair is right?",
   "o": [
    [
     "Three-schema: three machines. Three-tier: three descriptions of the data",
     "The two meanings are exchanged: schemas are descriptions, tiers divide the software between machines or layers."
    ],
    [
     "Three-schema: levels of description. Three-tier: client, middle and database server",
     "Correct. Internal, conceptual and external describe the data; the tiers divide the work of the application."
    ],
    [
     "Three-schema: relational, network, hierarchical. Three-tier: file, printer, Web",
     "These are data models and kinds of servers, and neither list gives the levels or the tiers."
    ],
    [
     "Three-schema: loading, backup, monitoring. Three-tier: DDL, DML, SDL",
     "The first list is utilities and the second is languages of a DBMS."
    ]
   ],
   "a": 1
  },
  {
   "q": "We add a new record type LIBRARY_CARD to the conceptual schema. The old views and programs work without change. This shows:",
   "o": [
    [
     "logical data independence",
     "Correct. The conceptual schema changed without changing external schemas or application programs."
    ],
    [
     "physical data independence",
     "That would be a change of the internal schema, such as a new index or file organization."
    ],
    [
     "a valid database state",
     "A valid state is about data that satisfies the schema; here the schema itself was extended."
    ],
    [
     "record-at-a-time processing",
     "This is how a low-level DML works on data; it is not about changing a schema."
    ]
   ],
   "a": 0
  },
  {
   "q": "Suppose the UNIVERSITY schema says that Class is an integer from 1 to 5. Which action gives a state that is <b>not valid</b>?",
   "o": [
    [
     "Changing the Class of Smith from 1 to 2",
     "The value 2 (sophomore) is inside the range 1 to 5, so the new state is valid."
    ],
    [
     "Deleting the last record of PREREQUISITE",
     "The remaining records still satisfy the structure and the range of Class."
    ],
    [
     "Storing a student with Class = 7",
     "Correct. The value 7 breaks the constraint in the schema, so the state does not satisfy the schema."
    ],
    [
     "Adding a second student who has Class = 1",
     "Many students may be freshmen; nothing in the constraint says that Class must be unique."
    ]
   ],
   "a": 2
  },
  {
   "q": "Order these events for a new database: (a) the first data is loaded, (b) the schema is specified to the DBMS, (c) a field is added to the schema because requirements changed.",
   "o": [
    [
     "a, b, c",
     "Data cannot be loaded before the DBMS knows the schema of the files."
    ],
    [
     "b, a, c",
     "Correct. Define the schema (empty state), load the initial data (initial state), later schema evolution."
    ],
    [
     "b, c, a",
     "Evolution happens when requirements of a working database change, after the initial data is loaded."
    ],
    [
     "c, b, a",
     "A field cannot be added to a schema that has not been specified yet."
    ]
   ],
   "a": 1
  },
  {
   "q": "A user sends a query on an external view. Through which mappings does the request pass to reach the stored database?",
   "o": [
    [
     "No mapping, because views store the data",
     "External schemas are only descriptions; the stored data is at the physical level."
    ],
    [
     "Only the conceptual/internal mapping",
     "The request starts at the external level, so it must first be changed to the conceptual level."
    ],
    [
     "Conceptual/internal, then external/conceptual",
     "This is the direction of the result going up, not of the request going down."
    ],
    [
     "External/conceptual, then conceptual/internal",
     "Correct. The request goes down one level at a time, and the result returns through the same mappings."
    ]
   ],
   "a": 3
  },
  {
   "q": "A full backup is 80 GB on Sunday. Each of the next 4 days has 3 GB of changes, saved as incremental backups. How much backup storage is used in total?",
   "o": [
    [
     "83 GB",
     "This counts one incremental backup only; there are four days of changes."
    ],
    [
     "12 GB",
     "This is the four incremental backups without the full backup of Sunday."
    ],
    [
     "92 GB",
     "Correct. 80 + 4 × 3 = 92 GB, because each incremental backup records only the changes since the previous one."
    ],
    [
     "400 GB",
     "This is five full backups of 80 GB; incremental backups do not copy the whole database again."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the DBMS modules figure, which module rearranges and reorders the operations of an interactive query?",
   "o": [
    [
     "Query optimizer",
     "Correct. After the query compiler checks the query, optimization rearranges and possibly reorders its operations."
    ],
    [
     "DDL compiler",
     "It processes schema definitions and stores the meta-data in the catalog."
    ],
    [
     "Precompiler",
     "It takes the DML commands out of an application program written in a host language."
    ],
    [
     "Stored data manager",
     "It carries out low-level input and output between the disk and main memory."
    ]
   ],
   "a": 0
  },
  {
   "q": "A bank teller types an account number and an amount, and the withdrawal runs. What does the teller supply to the DBMS?",
   "o": [
    [
     "A new DML program in a host language",
     "Programs are written by application programmers; the teller only runs what they prepared."
    ],
    [
     "Parameters to a canned transaction",
     "Correct. Parametric users supply parameters, and each execution is considered a separate transaction."
    ],
    [
     "A privileged command of the DBA",
     "Privileged commands, such as creating accounts for users, belong to the DBA staff only."
    ],
    [
     "A schema definition for the catalog",
     "Schema definitions are written in the DDL by the DBA staff, not by a teller."
    ]
   ],
   "a": 1
  },
  {
   "q": "True or False: in the three-tier architecture, the Web browser retrieves the query results from the database server directly.",
   "o": [
    [
     "True",
     "The browser talks to the middle layer; that layer retrieves the results and formats them as Web pages."
    ],
    [
     "False",
     "Correct. The middle layer, acting as a Web server, retrieves the results and formats them into dynamic Web pages for the browser."
    ]
   ],
   "a": 1
  },
  {
   "q": "What caused the move from centralized systems to client/server architectures?",
   "o": [
    [
     "Mainframes stopped supporting DBMS software",
     "The slides do not say this; the central machine did run the DBMS and everything else."
    ],
    [
     "Terminals became more powerful than PCs",
     "Terminals only display; they were the ones that were replaced by PCs."
    ],
    [
     "The SQL language needed a separate printer server",
     "A printer server handles print requests and has no relation to SQL."
    ],
    [
     "Hardware prices declined and users got PCs",
     "Correct. PCs and workstations replaced terminals, and DBMSs began to use the processing power at the user side."
    ]
   ],
   "a": 3
  },
  {
   "q": "Who mainly accesses the data dictionary (data repository) system in the tools slide?",
   "o": [
    [
     "Users, rather than the DBMS",
     "Correct. It stores usage standards, application descriptions and user information, and people read it. The slide lost the word users."
    ],
    [
     "The DBMS, rather than users",
     "This is the opposite of the book sentence; the DBMS itself mainly uses its catalog."
    ],
    [
     "The printer server of the network",
     "A printer server only receives print requests from the client machines."
    ],
    [
     "The operating system only",
     "The operating system schedules disk reads and writes; it does not read application descriptions."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which SQL statement is DDL and not DML?",
   "o": [
    [
     "SELECT Name FROM STUDENT",
     "SELECT retrieves data, and retrieval is part of data manipulation (DML)."
    ],
    [
     "DELETE FROM STUDENT",
     "DELETE removes records and leaves the definition of the table, so it is DML."
    ],
    [
     "CREATE TABLE STUDENT (Name CHAR(30))",
     "Correct. It defines the structure of a table, which is the job of the data definition language."
    ],
    [
     "UPDATE STUDENT SET Class = 2",
     "UPDATE modifies values in existing records, which is data manipulation."
    ]
   ],
   "a": 2
  }
 ],
 "3": [
  {
   "q": "ENROLL(Sid, Course, Term, Grade): a student may repeat a course in another term, but takes it only once in a term. What is the primary key?",
   "o": [
    [
     "{Sid, Course}",
     "A student who repeats the course in another term gives two tuples with the same Sid and Course."
    ],
    [
     "{Sid, Course, Term}",
     "Correct. The three together are unique by the rule, and removing any one of them breaks the uniqueness."
    ],
    [
     "{Sid, Course, Term, Grade}",
     "It is unique, but not minimal: Grade can be removed, so it is only a superkey."
    ],
    [
     "{Sid}",
     "One student takes many courses, so the same Sid appears in many tuples."
    ]
   ],
   "a": 1
  },
  {
   "q": "R(A, B, C) has only one key, {A}. How many superkeys does R have?",
   "o": [
    [
     "1",
     "This counts only the key itself; adding extra attributes to a key still gives a superkey."
    ],
    [
     "3",
     "One set is missing here. The sets that contain A are {A}, {A,B}, {A,C} and {A,B,C}."
    ],
    [
     "7",
     "This counts every non-empty set of attributes, but {B}, {C} and {B,C} are not unique."
    ],
    [
     "4",
     "Correct. Every set that contains A is a superkey: {A}, {A,B}, {A,C}, {A,B,C}."
    ]
   ],
   "a": 3
  },
  {
   "q": "Let t be the STUDENT tuple of Rohan Panchal (Age 28, Gpa 3.93). What is t[Gpa, Name]?",
   "o": [
    [
     "&lt;3.93, 'Rohan Panchal'&gt;",
     "Correct. It is the subtuple with the values in the order in which the attributes were written."
    ],
    [
     "&lt;'Rohan Panchal', 3.93&gt;",
     "These are the right values, but this is t[Name, Gpa]; the order follows the list in the brackets."
    ],
    [
     "&lt;'Rohan Panchal', 28, 3.93&gt;",
     "Age was not asked for; a subtuple has only the listed attributes."
    ],
    [
     "All tuples that have a Gpa and a Name",
     "t is one tuple, so t[...] gives values from that tuple only."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the COMPANY state, project 10 is deleted and the foreign key WORKS_ON.Pno uses cascade. How many of the 16 WORKS_ON tuples remain?",
   "o": [
    [
     "16",
     "Nothing would change only if no tuple referred to project 10, but three tuples do."
    ],
    [
     "15",
     "This assumes one tuple refers to project 10; check the Pno column again."
    ],
    [
     "13",
     "Correct. The tuples of 333445555, 999887777 and 987987987 have Pno = 10, so three are deleted: 16 - 3 = 13."
    ],
    [
     "0",
     "Cascade deletes only the tuples that refer to project 10, not the whole relation."
    ]
   ],
   "a": 2
  },
  {
   "q": "Franklin Wong (333445555) is deleted after his department, project work and dependents are taken care of. Super_ssn uses set null. How many of the remaining employees have Super_ssn = NULL?",
   "o": [
    [
     "1",
     "James Borg was already NULL, but the employees supervised by Franklin change too."
    ],
    [
     "3",
     "John, Ramesh and Joyce become NULL, but James Borg was already NULL and is still counted."
    ],
    [
     "7",
     "Only the tuples that referred to 333445555 change; Alicia, Jennifer and Ahmad have other supervisors."
    ],
    [
     "4",
     "Correct. John, Ramesh and Joyce become NULL, and James Borg already had NULL."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why can the foreign key WORKS_ON.Essn not use set null when an employee is deleted?",
   "o": [
    [
     "Essn is part of the primary key of WORKS_ON",
     "Correct. A NULL there would violate entity integrity, so another option such as cascade or restrict is needed."
    ],
    [
     "Set null works only on numeric attributes",
     "Set null does not depend on the data type; Super_ssn is a string and may use it."
    ],
    [
     "Essn and Ssn have different names",
     "The names of a foreign key and its primary key may differ; only the domain must be the same."
    ],
    [
     "WORKS_ON refers to two relations",
     "Each foreign key is handled alone; having two of them does not forbid set null."
    ]
   ],
   "a": 0
  },
  {
   "q": "True or False: every superkey is a candidate key.",
   "o": [
    [
     "True",
     "A superkey may contain extra attributes, for example {License_number, Make}, so it may fail to be minimal."
    ],
    [
     "False",
     "Correct. Only minimal superkeys are candidate keys; the opposite direction is the true one."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the COMPANY diagram, where does the arrow that starts at PROJECT.Dnum end?",
   "o": [
    [
     "EMPLOYEE.Dno",
     "Dno is itself a foreign key; arrows end at the primary key of the referenced relation."
    ],
    [
     "DEPT_LOCATIONS.Dnumber",
     "Here Dnumber is only a part of the key and is itself a foreign key to DEPARTMENT."
    ],
    [
     "DEPARTMENT.Dnumber",
     "Correct. Dnum is the controlling department of the project, so it refers to the key of DEPARTMENT."
    ],
    [
     "PROJECT.Pnumber",
     "Pnumber is the primary key of PROJECT itself; the arrow from WORKS_ON.Pno ends there."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which update of the COMPANY state is accepted when every foreign key uses restrict?",
   "o": [
    [
     "Set Dno = 2 for employee 123456789",
     "There is no department 2, so this violates referential integrity."
    ],
    [
     "Set Pnumber = 4 for project 3",
     "Two WORKS_ON tuples still refer to project 3, so the change of the primary key is rejected."
    ],
    [
     "Set Ssn = NULL for employee 888665555",
     "A primary key cannot be NULL, so this violates entity integrity."
    ],
    [
     "Set Salary = 31000 for employee 123456789",
     "Correct. Salary is not part of a primary key nor of a foreign key, so the update causes no problem."
    ]
   ],
   "a": 3
  },
  {
   "q": "BOOK.Publisher_ID is a string and refers to PUBLISHER.Publisher_ID, which is an integer. What is wrong?",
   "o": [
    [
     "The two attributes must have different names",
     "The names may be the same or different; the rule says nothing about names."
    ],
    [
     "The foreign key does not have the same domain as the primary key",
     "Correct. The first foreign key rule asks for the same domain(s) in FK and PK."
    ],
    [
     "A foreign key must be unique in BOOK",
     "Many books may have the same publisher, so its value may repeat."
    ],
    [
     "The arrow must go from PUBLISHER to BOOK",
     "The arrow goes from the foreign key to the relation it references, so from BOOK to PUBLISHER."
    ]
   ],
   "a": 1
  },
  {
   "q": "STUDENT has degree 7 and 5 tuples. We insert 2 tuples and delete 1. What are the degree and the number of tuples now?",
   "o": [
    [
     "Degree 7, 6 tuples",
     "Correct. The schema did not change, so the degree is 7; the state has 5 + 2 - 1 = 6 tuples."
    ],
    [
     "Degree 8, 6 tuples",
     "Inserting tuples does not add attributes, so the degree stays the same."
    ],
    [
     "Degree 7, 7 tuples",
     "This forgets the deleted tuple: 5 + 2 - 1 is 6."
    ],
    [
     "Degree 6, 7 tuples",
     "This swaps the two ideas: insert and delete change the rows, never the columns."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the CAR figure all six values of Model are different. Is Model a candidate key?",
   "o": [
    [
     "Yes, because its values are unique in the figure",
     "A key must be unique in any state of the relation, not only in the state that we see."
    ],
    [
     "Yes, because it is a single attribute",
     "Being a single attribute makes it minimal, but it still has to be unique in every state."
    ],
    [
     "No, because the primary key was already chosen",
     "A relation may have several candidate keys besides the primary key, as Engine_serial_number shows."
    ],
    [
     "No, because two cars of the same model may exist in another state",
     "Correct. Uniqueness must hold in any state, and a second Camry can be inserted tomorrow."
    ]
   ],
   "a": 3
  }
 ],
 "4": [
  {
   "q": "An ERD has 5 strong entity types, 1 weak entity type, 2 multivalued attributes, three 1:N relationships besides the identifying one, one 1:1 relationship, and 2 binary M:N relationships. How many tables does the schema have?",
   "o": [
    [
     "8",
     "This counts the 6 entity types and the 2 M:N relationships but forgets the 2 multivalued attributes."
    ],
    [
     "14",
     "This adds a table for the 1:N and 1:1 relationships too, but those need only a foreign key."
    ],
    [
     "10",
     "Correct. 5 + 1 entity types, 2 for the multivalued attributes and 2 for the M:N relationships."
    ],
    [
     "9",
     "This leaves out the weak entity type, but it also becomes a table, with the owner key inside its key."
    ]
   ],
   "a": 2
  },
  {
   "q": "An order contains specified quantities of one or more parts, and the same part is sold in many orders. The ordered quantity is a column of:",
   "o": [
    [
     "the table ORDER_PART (Order_No*, Part_No*, Quantity)",
     "Correct. CONTAINS is M:N, and the quantity depends on the order and the part together."
    ],
    [
     "the table PART (Part_No*, Price, Quantity)",
     "That column would be the quantity in stock. The ordered quantity changes from order to order."
    ],
    [
     "the table ORDERS (Order_No*, Quantity)",
     "One order has several parts with several quantities, so one column is not enough."
    ],
    [
     "the table ORDERS (Order_No*, Part_No, Quantity)",
     "This allows only one part in each order, but the text says one or more."
    ]
   ],
   "a": 0
  },
  {
   "q": "When a graduate student works on a project, one professor supervises that work, and the student may have a different supervisor on each project. Where is Supervisor_SSN stored?",
   "o": [
    [
     "In GRADUATE, beside the major department",
     "Then a student would have one supervisor for all the projects, but the text allows a different one each time."
    ],
    [
     "In PROJECT, beside the manager",
     "Then all students on the project would share one supervisor, which the text does not say."
    ],
    [
     "In PROFESSOR, as a foreign key to itself",
     "That would mean a professor supervises another professor, as in SUPERVISION."
    ],
    [
     "In the table with the key (Grad_SSN, P_Number)",
     "Correct. The supervisor depends on the student and the project together, so it is stored with that pair."
    ]
   ],
   "a": 3
  },
  {
   "q": "FLIGHT (Flight_No) owns the weak FLIGHT_LEG (Leg_No), which owns the weak LEG_INSTANCE (Leg_Date). The primary key of LEG_INSTANCE is:",
   "o": [
    [
     "(Leg_No, Leg_Date)",
     "Leg 1 on a date exists for many flights, so the flight number is needed too."
    ],
    [
     "(Flight_No, Leg_No, Leg_Date)",
     "Correct. The owner is weak itself, so its full key (Flight_No, Leg_No) is taken and the date is added."
    ],
    [
     "(Flight_No, Leg_Date)",
     "A flight with two legs has two instances on the same date, so this pair repeats."
    ],
    [
     "(Leg_Date)",
     "Many legs fly on the same date, so the date alone identifies nothing."
    ]
   ],
   "a": 1
  },
  {
   "q": "In (min, max) notation, EMPLOYEE has (1,1) and DEPARTMENT has (4,N) in WORKS_FOR. What does it mean?",
   "o": [
    [
     "An employee works for four departments at most",
     "The pair beside DEPARTMENT describes departments. An employee has exactly one, from (1,1)."
    ],
    [
     "A department has four employees at most",
     "4 is the minimum, and N means there is no maximum."
    ],
    [
     "EMPLOYEE is partial and DEPARTMENT is total",
     "EMPLOYEE has min = 1, so it is total too. Partial needs min = 0."
    ],
    [
     "An employee has exactly one department; a department has at least four employees",
     "Correct. Each pair describes its own entity: 1 to 1 departments for an employee, 4 or more employees for a department."
    ]
   ],
   "a": 3
  },
  {
   "q": "ACCOUNT is related to exactly one BANK_BRANCH, whose primary key is (Bank_Code, Branch_No). Which ACCOUNT table is correct?",
   "o": [
    [
     "ACCOUNT (Acct_No*, Balance, Type, Bank_Code, Branch_No)",
     "Correct. The foreign key must have all the columns of the key it references, and Acct_No alone is the primary key."
    ],
    [
     "ACCOUNT (Acct_No*, Balance, Type, Branch_No)",
     "Branch 1 exists in every bank, so the number alone does not say which branch."
    ],
    [
     "ACCOUNT (Acct_No*, Balance, Type, Bank_Code)",
     "This tells the bank but not the branch, and it does not reference a full key."
    ],
    [
     "ACCOUNT (Acct_No*, Bank_Code*, Branch_No*, Balance, Type)",
     "The story says Acct-No is unique, so adding columns to the primary key makes it not minimal."
    ]
   ],
   "a": 0
  },
  {
   "q": "The Location of a property has the components Address, City, State and Postcode. In the schema it becomes:",
   "o": [
    [
     "a table PROPERTY_LOCATION with the key (Property_ID, Location)",
     "That is for a multivalued attribute. A property has one location only."
    ],
    [
     "one column Location, plus four more columns for the parts",
     "The whole is only its parts joined together, so storing both repeats the same data."
    ],
    [
     "four columns in PROPERTY: Address, City, State, Postcode",
     "Correct. A composite attribute is stored as its simple parts, inside the same table."
    ],
    [
     "an entity LOCATION in a ternary relationship",
     "The location only describes the property here, and there are not three entity types."
    ]
   ],
   "a": 2
  },
  {
   "q": "\"Each unit of property has one or more owners. An owner may own one or more units. Percent-Owned is kept.\" If Percent_Owned is put in the OWNER table, what goes wrong?",
   "o": [
    [
     "Nothing, because each owner has one percentage",
     "An owner of two properties can own 100% of one and 50% of the other: two values, one cell."
    ],
    [
     "An owner of two properties would need two values in one cell",
     "Correct. The percentage depends on the owner and the property together, so it stays in the M:N table."
    ],
    [
     "OWNER would lose its primary key",
     "Owner_ID still identifies the owner. The problem is only where the percentage is stored."
    ],
    [
     "The percentage would become a derived attribute",
     "Moving a column does not make it calculated. It is still a value that must be stored."
    ]
   ],
   "a": 1
  },
  {
   "q": "How many foreign key arrows does the full COMPANY schema of the slides have?",
   "o": [
    [
     "6",
     "6 is the number of tables (and of relationship types), not of arrows."
    ],
    [
     "7",
     "Seven is what you get when you forget Super_ssn, the arrow from EMPLOYEE back to EMPLOYEE."
    ],
    [
     "9",
     "There is no ninth link: Number_of_employees is derived and Dlocation references nothing."
    ],
    [
     "8",
     "Correct. Four point to EMPLOYEE, three to DEPARTMENT and one to PROJECT."
    ]
   ],
   "a": 3
  },
  {
   "q": "A student draws an oval Dno on EMPLOYEE in the ERD, besides the diamond WORKS_FOR. Why is this a mistake?",
   "o": [
    [
     "The relationship already shows the link; Dno appears only in the schema",
     "Correct. In the refined ERD the links are removed from the attributes, and the foreign key is made during mapping."
    ],
    [
     "Dno should be a dashed oval, because it is derived",
     "It is not calculated from anything. It is a reference to another entity."
    ],
    [
     "Dno should be on DEPARTMENT as a double oval",
     "DEPARTMENT already has its key Number, and it has one value only."
    ],
    [
     "Dno should be underlined as a second key",
     "Many employees share the same department, so Dno identifies no employee."
    ]
   ],
   "a": 0
  },
  {
   "q": "Attribute migration: BORROWS between MEMBER (1) and BOOK (N) has the attribute Due_date. Where can Due_date go?",
   "o": [
    [
     "Only to MEMBER, the 1 side",
     "One member can hold many books with different dates, so one cell in MEMBER is not enough."
    ],
    [
     "To either entity type",
     "That freedom exists only in 1:1. Here one side is N."
    ],
    [
     "Only to BOOK, the N side",
     "Correct. Each book is with one member at most, so it has one due date."
    ],
    [
     "Nowhere, it must stay on the relationship",
     "That is the rule of M:N. In a 1:N relationship it can move to the N side."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which phrase tells you that ROOM is a weak entity of HOTEL?",
   "o": [
    [
     "\"Each room has a unique room code in the whole chain\"",
     "A code that is unique everywhere is a full key, so ROOM would be strong."
    ],
    [
     "\"The room number is unique among the rooms of the same hotel\"",
     "Correct. The number is unique only inside its owner, so it is a partial key."
    ],
    [
     "\"Each hotel has many rooms\"",
     "This gives only the ratio 1:N. A strong entity can also be on the N side."
    ],
    [
     "\"Each room must belong to a hotel\"",
     "This gives total participation. A strong entity can be total too, such as DRIVER_LICENSE."
    ]
   ],
   "a": 1
  }
 ],
 "5": [
  {
   "q": "Super_ssn of EMPLOYEE is declared with ON DELETE SET NULL ON UPDATE CASCADE. Employee 333445555 supervises three employees, and his Ssn is changed to 333000333. What is the Super_ssn of the three?",
   "o": [
    [
     "NULL",
     "SET NULL is written for ON DELETE; here the key is updated, not deleted."
    ],
    [
     "333445555",
     "This value would refer to an employee that no longer exists, so the DBMS changes it."
    ],
    [
     "333000333",
     "Correct. ON UPDATE CASCADE copies the new primary key value to the referencing rows."
    ],
    [
     "The three rows are deleted",
     "Rows are deleted only by ON DELETE CASCADE after a delete."
    ]
   ],
   "a": 2
  },
  {
   "q": "Dno is declared INT NOT NULL DEFAULT 1 with ON DELETE SET DEFAULT. Department 5 has 4 employees and is deleted. What happens to them?",
   "o": [
    [
     "They move to department 1",
     "Correct. SET DEFAULT gives the foreign key its default value, which is 1."
    ],
    [
     "They are deleted",
     "This is what ON DELETE CASCADE would do."
    ],
    [
     "Their Dno becomes NULL",
     "This is what SET NULL would do, and NOT NULL would refuse it."
    ],
    [
     "Their Dno stays 5",
     "Department 5 no longer exists, so 5 would break referential integrity."
    ]
   ],
   "a": 0
  },
  {
   "q": "Table A is referred to by a foreign key in table B. In which order can both be dropped with simple DROP TABLE statements?",
   "o": [
    [
     "A first, then B",
     "B still refers to A at that moment, so dropping A is refused."
    ],
    [
     "Any order",
     "The order matters because of the foreign key from B to A."
    ],
    [
     "Neither can ever be dropped",
     "Nothing refers to B, so B can be dropped, and then A."
    ],
    [
     "B first, then A",
     "Correct. After B is gone, nothing refers to A and it can be dropped."
    ]
   ],
   "a": 3
  },
  {
   "q": "Persons has rows. Which statement is refused?",
   "o": [
    [
     "<code>ALTER TABLE Persons ADD Phone varchar(15);</code>",
     "It works: the old rows get NULL in the new column."
    ],
    [
     "<code>ALTER TABLE Persons ADD Phone varchar(15) NOT NULL;</code>",
     "Correct. The old rows would have NULL in a NOT NULL column, because there is no DEFAULT."
    ],
    [
     "<code>ALTER TABLE Persons ADD Lvl int NOT NULL DEFAULT 1;</code>",
     "It works: the old rows get the default value 1."
    ],
    [
     "<code>ALTER TABLE Persons ADD City varchar(20) DEFAULT 'giza';</code>",
     "It works: a DEFAULT is allowed with a new column."
    ]
   ],
   "a": 1
  },
  {
   "q": "Age is declared <code>Age int CHECK (Age &gt;= 18)</code>. A row is inserted without an Age. What happens?",
   "o": [
    [
     "The row is rejected, because NULL is less than 18",
     "NULL is not a number, so it is neither less than nor greater than 18."
    ],
    [
     "The row is stored with Age = 18",
     "18 is the limit of the check, not a default value."
    ],
    [
     "The row is stored with Age = NULL",
     "Correct. The check is unknown, not false, so the row passes; NOT NULL is needed to forbid it."
    ],
    [
     "The row is stored with Age = 0",
     "No clause here gives the value 0; without a DEFAULT the value is NULL."
    ]
   ],
   "a": 2
  },
  {
   "q": "How should the primary key of WORKS_ON(Essn, Pno, Hours) be declared?",
   "o": [
    [
     "<pre>Essn CHAR(9) PRIMARY KEY,\nPno  INT PRIMARY KEY</pre>",
     "A table has only one primary key; this tries to declare two."
    ],
    [
     "<pre>PRIMARY KEY (Essn),\nUNIQUE (Pno)</pre>",
     "Then each employee could work on one project only, and each project could have one employee only."
    ],
    [
     "<pre>PRIMARY KEY (Essn, Hours)</pre>",
     "Hours is not part of the key; an employee may spend 10 hours on two projects."
    ],
    [
     "<pre>PRIMARY KEY (Essn, Pno)</pre>",
     "Correct. A composite key is one clause with both attributes in the brackets."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the largest value that a column of type DECIMAL(5,2) can hold?",
   "o": [
    [
     "999.99",
     "Correct. Five digits in total and two after the point leave three before it."
    ],
    [
     "99999.99",
     "This reads 5 as the digits before the point, but 5 is the total number of digits."
    ],
    [
     "99.999",
     "This has three digits after the point; the scale here is 2."
    ],
    [
     "5.2",
     "The two numbers are the precision and the scale, not a value."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which clause makes sure that End_date is not before Start_date in the same row?",
   "o": [
    [
     "<code>End_date DATE NOT NULL</code>",
     "This only requires a value; it compares nothing."
    ],
    [
     "<code>CHECK (Start_date &lt;= End_date)</code>",
     "Correct. A CHECK at the end of CREATE TABLE compares columns of each row."
    ],
    [
     "<code>UNIQUE (Start_date, End_date)</code>",
     "This only prevents two rows with the same pair of dates."
    ],
    [
     "<code>FOREIGN KEY (End_date) REFERENCES Start_date</code>",
     "A foreign key refers to a key of a table; it cannot compare two columns."
    ]
   ],
   "a": 1
  },
  {
   "q": "EMPLOYEE.Dno refers to DEPARTMENT and DEPARTMENT.Mgr_ssn refers to EMPLOYEE. How can both tables be created?",
   "o": [
    [
     "Create both tables in any order with all their foreign keys",
     "The first table would refer to a table that does not exist yet."
    ],
    [
     "It is impossible, so one relationship must be removed",
     "The relationship is legal; only the moment of creating the key is a problem."
    ],
    [
     "Create the first without its foreign key to the second, create the second, then add the key with ALTER TABLE",
     "Correct. When the key is added, both tables exist."
    ],
    [
     "Write both tables in one CREATE TABLE statement",
     "One CREATE TABLE statement defines one table only."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which table definition matches this sentence: \"the title is required and cannot repeat, and the code identifies the book\"?",
   "o": [
    [
     "<pre>Code  INT UNIQUE,\nTitle VARCHAR(40) PRIMARY KEY</pre>",
     "The roles are swapped: the code identifies the book, so Code is the primary key."
    ],
    [
     "<pre>Code  INT PRIMARY KEY,\nTitle VARCHAR(40)</pre>",
     "Title may be NULL here and may repeat, so both rules about it are missing."
    ],
    [
     "<pre>Code  INT,\nTitle VARCHAR(40) NOT NULL</pre>",
     "There is no primary key, and the title may repeat."
    ],
    [
     "<pre>Code  INT PRIMARY KEY,\nTitle VARCHAR(40) NOT NULL UNIQUE</pre>",
     "Correct. NOT NULL means required, UNIQUE means no repetition, PRIMARY KEY identifies the row."
    ]
   ],
   "a": 3
  },
  {
   "q": "True or False: <code>DROP TABLE DEPARTMENT CASCADE;</code> also deletes the EMPLOYEE table, because EMPLOYEE has a foreign key to DEPARTMENT.",
   "o": [
    [
     "True",
     "CASCADE drops the constraints and views that refer to the table, not the other table itself."
    ],
    [
     "False",
     "Correct. Only the foreign key of EMPLOYEE to DEPARTMENT is dropped; EMPLOYEE and its rows stay."
    ]
   ],
   "a": 1
  },
  {
   "q": "SSN_TYPE is a domain used by five attributes. What is the main benefit when the length must change?",
   "o": [
    [
     "The data type is changed in one place, the domain",
     "Correct. This is why the slide says that a domain makes it easier to change the data type used by numerous attributes."
    ],
    [
     "The five attributes become foreign keys",
     "A domain only names a data type; it creates no reference between tables."
    ],
    [
     "The values become unique",
     "Uniqueness needs PRIMARY KEY or UNIQUE, not a domain."
    ],
    [
     "The tables are stored in one file",
     "A domain does not affect how the tables are stored."
    ]
   ],
   "a": 0
  }
 ],
 "6": [
  {
   "q": "A student writes <code>SELECT Lname FROM EMPLOYEE, DEPARTMENT WHERE Dname = 'Research';</code> to get the 4 employees of Research and forgets the join condition. How many rows come back on the COMPANY state?",
   "o": [
    [
     "4",
     "This is the result with the join condition Dnumber = Dno, which is missing here."
    ],
    [
     "24",
     "This is the full cross product with no WHERE at all; here one department is selected."
    ],
    [
     "8",
     "Correct. The one Research tuple is combined with every employee, so all 8 last names appear."
    ],
    [
     "0",
     "A missing join condition gives too many rows, not an empty result."
    ]
   ],
   "a": 2
  },
  {
   "q": "A query needs DEPARTMENT, EMPLOYEE, WORKS_ON and PROJECT together, as in Query 15. How many join conditions link them?",
   "o": [
    [
     "4",
     "Four is the number of tables; the first table does not need a link to a previous one."
    ],
    [
     "3",
     "Correct. Dnumber = Dno, Ssn = Essn and Pno = Pnumber: one less than the number of tables."
    ],
    [
     "2",
     "Two conditions leave one table without a link, so a cross product with it would appear."
    ],
    [
     "1",
     "One condition links only two of the four tables."
    ]
   ],
   "a": 1
  },
  {
   "q": "The phone of doctor 3 was cancelled, and the row must stay. Which statement is right?",
   "o": [
    [
     "<code>DELETE phone FROM doctor WHERE id = 3;</code>",
     "DELETE takes no column list; it can only remove whole rows."
    ],
    [
     "<code>DELETE FROM doctor WHERE id = 3;</code>",
     "This removes the whole row of the doctor, but the row must stay."
    ],
    [
     "<code>ALTER TABLE doctor DROP COLUMN phone;</code>",
     "This removes the phone column for all doctors, not one value."
    ],
    [
     "<code>UPDATE doctor SET phone = NULL WHERE id = 3;</code>",
     "Correct. UPDATE changes one value, and NULL may be given as the new value."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is wrong with <code>UPDATE PROJECT SET Plocation = 'Bellaire' AND Dnum = 5 WHERE Pnumber = 10;</code>?",
   "o": [
    [
     "The assignments in SET must be separated by a comma",
     "Correct. AND joins conditions in WHERE; a list of new values in SET uses commas."
    ],
    [
     "Only one column can be changed in one UPDATE",
     "One SET clause may change several attributes of the same relation, as U5 does."
    ],
    [
     "WHERE must be written before SET",
     "The order UPDATE, SET, WHERE is right; only the word between the assignments is wrong."
    ],
    [
     "The word TABLE is missing after UPDATE",
     "UPDATE is a DML command, so the table name follows it directly."
    ]
   ],
   "a": 0
  },
  {
   "q": "R = (a1, a2, a2, a3) and S = (a1, a2, a4, a5). What is R EXCEPT ALL S?",
   "o": [
    [
     "a3",
     "This is EXCEPT without ALL, where duplicates are removed first."
    ],
    [
     "a1, a2",
     "This is INTERSECT ALL: the tuples that are in both."
    ],
    [
     "a2, a3",
     "Correct. One a1 and one a2 are cancelled by S; the second a2 and a3 remain."
    ],
    [
     "a4, a5",
     "This is S EXCEPT ALL R, the difference in the opposite direction."
    ]
   ],
   "a": 2
  },
  {
   "q": "On the COMPANY state, how many rows does <code>SELECT Lname FROM EMPLOYEE WHERE Dno = 4 OR Dno = 5 AND Salary &gt; 30000;</code> return?",
   "o": [
    [
     "3",
     "This is the result with parentheses, (Dno = 4 OR Dno = 5) AND Salary &gt; 30000."
    ],
    [
     "5",
     "Correct. AND is evaluated first: all 3 of department 4, plus Wong and Narayan of department 5."
    ],
    [
     "7",
     "This ignores the salary condition and counts everybody in departments 4 and 5."
    ],
    [
     "2",
     "This counts only department 5 with a salary above 30000 and forgets department 4."
    ]
   ],
   "a": 1
  },
  {
   "q": "On the COMPANY state, what does this query return? <code>SELECT Lname FROM EMPLOYEE, WORKS_ON, PROJECT WHERE Ssn = Essn AND Pno = Pnumber AND Pname = 'Computerization' AND Hours &gt; 10;</code>",
   "o": [
    [
     "Wong, Zelaya and Jabbar",
     "All three work on Computerization, but Wong and Zelaya have exactly 10 hours, which is not greater than 10."
    ],
    [
     "Wong and Zelaya",
     "These two have 10 hours each, so the condition Hours &gt; 10 is false for them."
    ],
    [
     "Wallace",
     "Wallace manages the controlling department, but WORKS_ON links her only to projects 20 and 30."
    ],
    [
     "Jabbar",
     "Correct. Project 10 has Wong 10, Zelaya 10 and Jabbar 35 hours; only 35 is greater than 10."
    ]
   ],
   "a": 3
  },
  {
   "q": "Running <code>SELECT 1.1 * Salary AS New_sal FROM EMPLOYEE;</code> raises the salaries stored in EMPLOYEE by 10 percent.",
   "o": [
    [
     "True",
     "SELECT only retrieves information; the computed values appear in the result and are not stored."
    ],
    [
     "False",
     "Correct. The table is unchanged; UPDATE with SET is the command that modifies stored values."
    ]
   ],
   "a": 1
  },
  {
   "q": "CUSTOMER has the columns SSN, Name, Phone, Address in this order. Only SSN 77, name mona and address giza are known. Which INSERT is right?",
   "o": [
    [
     "<code>INSERT INTO CUSTOMER (SSN, Name, Address) VALUES ('77', 'mona', 'giza');</code>",
     "Correct. The column list tells where each value goes, and Phone becomes NULL."
    ],
    [
     "<code>INSERT INTO CUSTOMER VALUES ('77', 'mona', 'giza');</code>",
     "Without a column list a value is needed for each of the four columns, and only three are given."
    ],
    [
     "<code>INSERT INTO CUSTOMER VALUES ('77', 'mona', 'giza', NULL);</code>",
     "It runs, but giza is stored in Phone and Address is NULL, because values follow the column order."
    ],
    [
     "<code>INSERT CUSTOMER SET Name = 'mona', Address = 'giza';</code>",
     "SET belongs to UPDATE, and the key SSN is not given a value."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which condition has the same meaning as <code>city IN ('giza', 'alex')</code>?",
   "o": [
    [
     "<code>city = 'giza' AND city = 'alex'</code>",
     "One row has a single city, so both equalities can never be true together."
    ],
    [
     "<code>city = 'giza' OR 'alex'</code>",
     "The column name must be repeated: 'alex' alone is a text value and not a comparison."
    ],
    [
     "<code>city = 'giza' OR city = 'alex'</code>",
     "Correct. IN is true when the value equals at least one element of the list."
    ],
    [
     "<code>city BETWEEN 'alex' AND 'giza'</code>",
     "BETWEEN accepts everything in the alphabetical range, for example benha or cairo."
    ]
   ],
   "a": 2
  },
  {
   "q": "On the COMPANY state, what does <code>SELECT Pname, Dname FROM PROJECT, DEPARTMENT WHERE Dnum = Dnumber AND Plocation = 'Houston';</code> return?",
   "o": [
    [
     "(ProductZ, Research) and (Reorganization, Headquarters)",
     "Correct. The Houston projects are 3 (Dnum 5) and 20 (Dnum 1), joined with their own departments."
    ],
    [
     "(ProductZ, Research) only",
     "Project 20, Reorganization, is located in Houston too, so it satisfies the condition."
    ],
    [
     "Each Houston project with all three departments, 6 rows",
     "This happens only when the join condition Dnum = Dnumber is missing."
    ],
    [
     "(ProductZ, Headquarters) and (Reorganization, Research)",
     "The departments are exchanged: ProductZ has Dnum 5 and Reorganization has Dnum 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "After <code>DELETE FROM EMPLOYEE WHERE Lname = 'Brown';</code> on the COMPANY state, how many tuples of EMPLOYEE were removed?",
   "o": [
    [
     "All of them",
     "This happens only when the WHERE clause is missing, as in U4D."
    ],
    [
     "1",
     "A DELETE does not have to remove at least one tuple; it removes those that satisfy the condition."
    ],
    [
     "None, because the statement is an error",
     "A condition that no tuple satisfies is not an error; the command simply removes nothing."
    ],
    [
     "0",
     "Correct. No employee has the last name Brown, so the condition selects zero tuples and nothing changes."
    ]
   ],
   "a": 3
  }
 ],
 "7": [
  {
   "q": "What does <code>SELECT AVG(Hours) FROM WORKS_ON WHERE Pno = 20;</code> return? The hours for project 20 are 10, 15 and NULL.",
   "o": [
    [
     "8.33",
     "This divides 25 by 3 rows, but the NULL value is discarded before the average."
    ],
    [
     "12.5",
     "Correct. NULL is discarded, so the average is (10 + 15) / 2."
    ],
    [
     "25",
     "This is SUM(Hours), the total of the two known values, not their average."
    ],
    [
     "NULL",
     "A NULL in the column does not make the result NULL; it is only ignored."
    ]
   ],
   "a": 1
  },
  {
   "q": "After <code>UPDATE EMPLOYEE SET Dno = 5 WHERE Lname = 'Zelaya';</code>, what does the view DEPT_INFO (Dept_name, No_of_emps, Total_sal) show for Research? It was (Research, 4, 133000) and Zelaya earns 25000.",
   "o": [
    [
     "(Research, 4, 133000), until the view is created again",
     "A view reflects changes of the base tables automatically."
    ],
    [
     "(Research, 5, 133000)",
     "SUM(Salary) also changes, because Zelaya's salary joins the group."
    ],
    [
     "(Research, 4, 158000)",
     "COUNT(*) also grows, because the group has one more tuple."
    ],
    [
     "(Research, 5, 158000)",
     "Correct. The view is computed from the base tables: 5 employees and 133000 + 25000."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which view can most likely be updated through the view itself?",
   "o": [
    [
     "Name and address of the employees, from EMPLOYEE only",
     "Correct. It is on a single table without aggregate functions, so each change maps to one base update."
    ],
    [
     "Department name and sum of salaries",
     "The sum comes from many rows, so many different updates could give the new value."
    ],
    [
     "Employee name and project name, from three joined tables",
     "The change could be made in WORKS_ON or in PROJECT, so it is ambiguous."
    ],
    [
     "Number of employees on each project",
     "A count is not stored anywhere in the base tables, so it cannot be set."
    ]
   ],
   "a": 0
  },
  {
   "q": "The condition <code>Dno = 4 OR Salary &gt; 30000</code> is tested for an employee with Dno = 5 and Salary = NULL. What happens?",
   "o": [
    [
     "The condition is TRUE and the tuple is selected",
     "Neither side is TRUE: Dno is 5 and the comparison with NULL is UNKNOWN."
    ],
    [
     "The condition is FALSE and the tuple is not selected",
     "The tuple is indeed not selected, but FALSE OR UNKNOWN is UNKNOWN and not FALSE."
    ],
    [
     "The condition is UNKNOWN and the tuple is not selected",
     "Correct. FALSE OR UNKNOWN is UNKNOWN, and only TRUE selects a tuple."
    ],
    [
     "The DBMS reports an error",
     "Comparing with NULL is allowed; the result is simply UNKNOWN."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which query gives the names of managers who have no dependents on the COMPANY state (the answer is Borg)?",
   "o": [
    [
     "<code>... WHERE EXISTS (SELECT * FROM DEPENDENT WHERE Ssn = Essn) AND EXISTS (SELECT * FROM DEPARTMENT WHERE Ssn = Mgr_ssn)</code>",
     "This is Query 7: managers who have at least one dependent, Wong and Wallace."
    ],
    [
     "<code>... WHERE NOT EXISTS (SELECT * FROM DEPENDENT WHERE Ssn = Essn) AND EXISTS (SELECT * FROM DEPARTMENT WHERE Ssn = Mgr_ssn)</code>",
     "Correct. The first condition wants no dependents, the second wants a department managed by the employee."
    ],
    [
     "<code>... WHERE NOT EXISTS (SELECT * FROM DEPENDENT WHERE Ssn = Essn)</code>",
     "This is Query 6: all five employees with no dependents, managers or not."
    ],
    [
     "<code>... WHERE NOT EXISTS (SELECT * FROM DEPENDENT) AND EXISTS (SELECT * FROM DEPARTMENT WHERE Ssn = Mgr_ssn)</code>",
     "The first nested query is not correlated: DEPENDENT is not empty, so NOT EXISTS is FALSE for everybody."
    ]
   ],
   "a": 1
  },
  {
   "q": "On the COMPANY state, what does <code>SELECT Dname, COUNT(*) FROM DEPARTMENT JOIN PROJECT ON Dnumber = Dnum GROUP BY Dname;</code> show for Research?",
   "o": [
    [
     "1",
     "Each department appears in one row, but COUNT(*) counts the tuples of its group."
    ],
    [
     "4",
     "This is the number of employees of Research; the query joins PROJECT and not EMPLOYEE."
    ],
    [
     "6",
     "This is the number of all projects, before they are divided into groups."
    ],
    [
     "3",
     "Correct. Department 5 controls ProductX, ProductY and ProductZ, so its group has three tuples."
    ]
   ],
   "a": 3
  },
  {
   "q": "DEPARTMENT LEFT OUTER JOIN PROJECT is computed after a new department with no projects is added. How does the new department appear?",
   "o": [
    [
     "In one row, with NULL in the attributes of PROJECT",
     "Correct. Every tuple of the left table appears, padded with NULL when it has no match."
    ],
    [
     "It does not appear",
     "This is what an inner join does with a tuple that has no match."
    ],
    [
     "In six rows, one for each project",
     "This would be a cross join, which ignores the join condition."
    ],
    [
     "In one row, with 0 in the attributes of PROJECT",
     "The missing values are NULL; zero is a real value."
    ]
   ],
   "a": 0
  },
  {
   "q": "Why is this query rejected in standard SQL? <code>SELECT Dno, Lname, COUNT(*) FROM EMPLOYEE GROUP BY Dno;</code>",
   "o": [
    [
     "COUNT(*) is not allowed together with GROUP BY",
     "Aggregate functions are exactly what GROUP BY is used with."
    ],
    [
     "GROUP BY needs a HAVING clause",
     "HAVING is optional; Query 24 groups the employees without it."
    ],
    [
     "Lname is neither a grouping attribute nor inside a function",
     "Correct. A group has several last names, so there is no single value to print in its row."
    ],
    [
     "Dno must not appear in the SELECT clause",
     "The grouping attribute should appear there, to say which group each result belongs to."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does <code>SELECT COUNT(DISTINCT Super_ssn) FROM EMPLOYEE;</code> return on the COMPANY state?",
   "o": [
    [
     "8",
     "This is COUNT(*), the number of employees."
    ],
    [
     "3",
     "Correct. The supervisors are Wong, Wallace and Borg; the NULL of Borg's own row is not counted."
    ],
    [
     "7",
     "This is COUNT(Super_ssn) without DISTINCT, where repeated values are counted."
    ],
    [
     "4",
     "This counts NULL as a fourth value, but NULL is discarded."
    ]
   ],
   "a": 1
  },
  {
   "q": "The schema designer wants the rule \"Salary is greater than 0\" on EMPLOYEE. What does the book recommend?",
   "o": [
    [
     "CREATE ASSERTION, because every rule needs one",
     "Assertions are for constraints that CHECK cannot express; this rule concerns one attribute."
    ],
    [
     "A view that hides the wrong salaries",
     "A view changes what is shown; it does not stop a wrong value from being stored."
    ],
    [
     "A nested query in every INSERT",
     "The rule should be stated once in the schema and enforced by the DBMS."
    ],
    [
     "CHECK on the attribute",
     "Correct. It is tested only when tuples are inserted or updated, so the DBMS enforces it more efficiently."
    ]
   ],
   "a": 3
  },
  {
   "q": "A query on a view is transformed by the DBMS into a query on the underlying base tables. Which strategy is this?",
   "o": [
    [
     "Query modification",
     "Correct. No table is stored for the view; its definition is merged into the submitted query."
    ],
    [
     "View materialization",
     "This strategy physically creates a temporary table for the view when it is first queried."
    ],
    [
     "Incremental update",
     "This is the technique that keeps a materialized view up to date after base changes."
    ],
    [
     "Natural join",
     "This is a type of join between two relations, not a way to implement views."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which list gives the clauses in the order they are written in a query?",
   "o": [
    [
     "SELECT, FROM, GROUP BY, WHERE, HAVING, ORDER BY",
     "WHERE must come before GROUP BY, because it restricts the tuples that are grouped."
    ],
    [
     "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY",
     "Correct. Tuples are filtered, then grouped, then the groups are filtered, and ordering comes last."
    ],
    [
     "SELECT, FROM, WHERE, HAVING, GROUP BY, ORDER BY",
     "HAVING is a condition on groups, so it follows GROUP BY."
    ],
    [
     "SELECT, FROM, ORDER BY, WHERE, GROUP BY, HAVING",
     "ORDER BY sorts the final result, so it is written at the end."
    ]
   ],
   "a": 1
  }
 ],
 "8": [
  {
   "q": "In credit_db the user writes E5 in the id field and presses delete. The code sends <code>delete from Employee where id = E5</code>. What does the user see in the output?",
   "o": [
    [
     "Only the word Deleted, and row E5 is removed",
     "E5 without quotes is read as a column name, so the statement fails and no row is removed."
    ],
    [
     "Only the error message",
     "The button prints Deleted in the next line without checking the returned boolean."
    ],
    [
     "Nothing at all",
     "executeNonquary prints the exception in its catch block, and the button prints one more line."
    ],
    [
     "An error message, then the word Deleted",
     "Correct. The statement fails and returns false, but the button ignores the result and prints Deleted."
    ]
   ],
   "a": 3
  },
  {
   "q": "The table Employee has 8 rows with different ids. In the id field the user writes <code>1 or 1=1</code> and presses the delete button of credit_db. How many rows are deleted?",
   "o": [
    [
     "0",
     "The text is joined into the SQL, so it becomes a valid condition and not a strange id value."
    ],
    [
     "1",
     "This would be the result for the id 1 only, but the added part \"or 1=1\" is true for every row."
    ],
    [
     "8",
     "Correct. The condition id = 1 or 1=1 is true for every row. PreparedStatement prevents this."
    ],
    [
     "It cannot run: SQL gives a syntax error",
     "<code>where id = 1 or 1=1</code> is correct SQL, and this is exactly why it is dangerous."
    ]
   ],
   "a": 2
  },
  {
   "q": "A scrollable ResultSet has 10 rows. The program calls next() three times, then relative(2), then previous(). On which row is the cursor?",
   "o": [
    [
     "Row 4",
     "Correct. next() three times gives row 3, relative(2) gives row 5, and previous() gives row 4."
    ],
    [
     "Row 1",
     "This reads relative(2) as absolute(2): row 2, then back to row 1."
    ],
    [
     "Row 5",
     "This is the position after relative(2); the last call still moves one row back."
    ],
    [
     "Row 6",
     "previous() moves one row back from row 5, not one row forward."
    ]
   ],
   "a": 0
  },
  {
   "q": "Autocommit is off. A program subtracts 100 from account 1, then the update that adds 100 to account 2 fails, and the program calls rollback(). What is the final state?",
   "o": [
    [
     "Account 1 lost 100 and account 2 did not change",
     "This happens when autocommit is on, because then the first update is its own committed transaction."
    ],
    [
     "Neither account changed",
     "Correct. Both updates belong to one transaction, and rollback() aborts all of it."
    ],
    [
     "Both accounts changed",
     "The second update failed and nothing was committed, so its change cannot exist."
    ],
    [
     "Account 1 did not change and account 2 gained 100",
     "The failed update is the one on account 2, so it could not gain anything."
    ]
   ],
   "a": 1
  },
  {
   "q": "Five statements are executed one after the other with ExecuteStatement. How many times is a connection opened in version 1 (ConnectToSQL and close inside) and in version 2 (connected once in main)?",
   "o": [
    [
     "5 and 1",
     "Correct. Version 1 opens and closes in each call; version 2 keeps the connection of main."
    ],
    [
     "1 and 5",
     "The two versions are exchanged: ConnectToSQL() is written inside version 1."
    ],
    [
     "5 and 5",
     "In version 2 the function has no ConnectToSQL(), so it does not open any connection itself."
    ],
    [
     "1 and 1",
     "Version 1 closes the connection at the end of each call, so it must open a new one next time."
    ]
   ],
   "a": 0
  },
  {
   "q": "Your program connects to Company. The exam gives another database name, username and password on the same server. What must change in the code?",
   "o": [
    [
     "The driver jar and the import lines",
     "The DBMS is still SQL Server, so the driver and the two imports stay the same."
    ],
    [
     "Only the username and password",
     "The url also names the database, and it would still point to Company."
    ],
    [
     "The name of the class Sql",
     "The class name is our own choice and has nothing to do with the database."
    ],
    [
     "databaseName in the url, the username and the password",
     "Correct. Three values change; everything else in the program stays as it is."
    ]
   ],
   "a": 3
  },
  {
   "q": "SQL Server reports an error with its own error code. Which JDBC component translates it for the Java program?",
   "o": [
    [
     "Data source",
     "The data source produced the error in its own form; it does not know the JDBC standard."
    ],
    [
     "Driver manager",
     "It loads the driver and passes the calls to it; it does not translate results."
    ],
    [
     "Driver",
     "Correct. The driver returns and translates results and error codes."
    ],
    [
     "Application",
     "The application receives the translated error in its catch block."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which class is used to call a stored procedure?",
   "o": [
    [
     "PreparedStatement",
     "It runs precompiled SQL statements with ? parameters, called semi-static on the slide."
    ],
    [
     "CallableStatement",
     "Correct. The slide gives it as the third way of executing SQL, for stored procedures."
    ],
    [
     "Statement",
     "It is the base class, used for static and dynamic SQL texts."
    ],
    [
     "ResultSet",
     "It holds the rows that a query returned; it does not execute anything."
    ]
   ],
   "a": 1
  },
  {
   "q": "The line <code>Dep d = new Dep();</code> alone makes the form appear on the screen.",
   "o": [
    [
     "True",
     "It only creates the object. The window appears after the next line, d.setVisible(true)."
    ],
    [
     "False",
     "Correct. A JFrame is not visible until setVisible(true) is called."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the main advantage of JDBC over embedded SQL, according to the course book?",
   "o": [
    [
     "One executable can access different DBMSs without recompilation",
     "Correct. The driver does the DBMS-specific work, so the compiled program does not change."
    ],
    [
     "It does not need any SQL statements",
     "JDBC programs still send SQL texts; the book describes it as a way to execute SQL from Java."
    ],
    [
     "It can only be used with one DBMS, so it is safer",
     "Working with one specific DBMS is the limit of an embedded SQL executable, not of JDBC."
    ],
    [
     "It needs a special preprocessor before the compiler",
     "The preprocessor belongs to embedded SQL; JDBC code is normal Java."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which driver type sends the requests over a network to a middleware server?",
   "o": [
    [
     "Type I (bridge)",
     "A bridge translates JDBC calls into another API such as ODBC, usually on the same computer."
    ],
    [
     "Type II (native API)",
     "It calls the API of one data source directly, so the database driver is needed on each computer."
    ],
    [
     "Type III (network bridge)",
     "Correct. The middleware server translates the requests, so the client driver can be small."
    ],
    [
     "Type IV (sockets)",
     "It talks directly to the DBMS through Java sockets, with no intermediate layer."
    ]
   ],
   "a": 2
  },
  {
   "q": "In Lab 4, what is the job of <code>DefaultTableModel</code>?",
   "o": [
    [
     "It executes the SELECT on the server",
     "The SELECT is executed by stmt.executeQuery before the model receives any row."
    ],
    [
     "It opens the session with the database",
     "The session is the Connection object returned by DriverManager.getConnection."
    ],
    [
     "It moves the cursor to the next row",
     "The cursor is moved by rs.next() in the while condition."
    ],
    [
     "It receives the rows and gives them to the table on the form",
     "Correct. addRow receives the data, addColumn sets the columns, and the JTable shows them."
    ]
   ],
   "a": 3
  }
 ],
 "9": [
  {
   "q": "Joe owns Sailors. He grants SELECT with grant option to Art and also to Bob. Art grants SELECT to Bob too. Joe runs <code>REVOKE SELECT ON Sailors FROM Art CASCADE;</code>. Who can read Sailors now?",
   "o": [
    [
     "Joe only",
     "Bob has a second, independent source: the grant that came directly from Joe."
    ],
    [
     "Joe and Bob",
     "Correct. Art loses the privilege, and Bob keeps the one that he received directly from Joe."
    ],
    [
     "Joe, Art and Bob",
     "Art's only source was Joe's grant, and exactly that grant was revoked."
    ],
    [
     "Art and Bob",
     "Joe is the owner and always keeps his privileges; Art is the one who loses."
    ]
   ],
   "a": 1
  },
  {
   "q": "Joe grants SELECT on Sailors to Art with grant option, and Art grants it to Bob. Joe then runs <code>REVOKE SELECT ON Sailors FROM Art RESTRICT;</code>. What happens?",
   "o": [
    [
     "Art and Bob both lose SELECT",
     "That is the effect of CASCADE, which follows the chain."
    ],
    [
     "Art loses SELECT and Bob keeps it",
     "Bob's privilege would then be abandoned, and RESTRICT does not allow this."
    ],
    [
     "The command is rejected and nothing changes",
     "Correct. Bob's privilege would become abandoned, so RESTRICT refuses the whole command."
    ],
    [
     "Art keeps SELECT but loses the grant option",
     "That needs GRANT OPTION FOR in the command, and it is not written here."
    ]
   ],
   "a": 2
  },
  {
   "q": "Art has SELECT on Sailors with grant option and has given it to nobody. Joe, who granted it, runs <code>REVOKE GRANT OPTION FOR SELECT ON Sailors FROM Art CASCADE;</code>. What can Art do now?",
   "o": [
    [
     "Read Sailors, but not give SELECT to others",
     "Correct. Only the right to pass the privilege on was revoked; the privilege itself stays."
    ],
    [
     "Neither read Sailors nor give SELECT to others",
     "This would need REVOKE SELECT without the words GRANT OPTION FOR."
    ],
    [
     "Give SELECT to others, but not read Sailors",
     "It is the other way round: the right to pass on is exactly what was taken."
    ],
    [
     "Read Sailors and also give SELECT to others",
     "The command did have an effect: the grant option is gone, so he cannot pass it on."
    ]
   ],
   "a": 0
  },
  {
   "q": "All grants are SELECT with grant option: Joe (the owner) to Art, Art to Bob, Bob to Art, Joe to Cal, Cal to Bob. Joe revokes from Art with CASCADE. By the book's authorization graph, who still holds SELECT?",
   "o": [
    [
     "Joe and Cal only",
     "Bob still has a path from the System through Joe and Cal, so his privilege is justified."
    ],
    [
     "Joe, Bob and Cal only",
     "Bob also granted SELECT to Art, and that arc stays, so Art is still justified."
    ],
    [
     "Joe only",
     "This is the result after Joe revokes from Cal too; here the path through Cal is still there."
    ],
    [
     "Joe, Art, Bob and Cal",
     "Correct. The path System, Joe, Cal, Bob, Art remains, so every one of them still holds the privilege."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the same graph (Joe to Art, Art to Bob, Bob to Art, Joe to Cal, Cal to Bob), Joe revokes with CASCADE from Art and then also from Cal. Who holds SELECT at the end?",
   "o": [
    [
     "Joe, Art and Bob",
     "Art and Bob now have only each other as a source, with no path from the System node."
    ],
    [
     "Joe only",
     "Correct. Art and Bob point to each other but have no path from System, so both lose the privilege."
    ],
    [
     "Joe and Bob",
     "Bob's path went through Cal, and Cal has just lost the privilege."
    ],
    [
     "Nobody",
     "Joe created the table, so his privilege comes from the System and nobody revoked it."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the Bell-LaPadula model with TS &gt; S &gt; C &gt; U, which objects may a user with clearance S <b>read</b>?",
   "o": [
    [
     "Objects of class S only",
     "He may read lower classes as well, since the condition is class(S) greater than or equal to class(O)."
    ],
    [
     "Objects of class TS and S",
     "Those are the classes he may write to; reading TS would be reading above his clearance."
    ],
    [
     "Objects of class S, C and U",
     "Correct. The Simple Security Property allows reading at his own level and below."
    ],
    [
     "Objects of every class",
     "TS is higher than his clearance S, so reading TS objects is refused."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the same model, which objects may a program with clearance C <b>write</b>?",
   "o": [
    [
     "Objects of class C, S and TS",
     "Correct. The *-Property allows writing only at the same class or a higher one."
    ],
    [
     "Objects of class C and U",
     "That is the rule for reading; writing down to U could leak confidential data."
    ],
    [
     "Objects of class U only",
     "U is below C, and writing down is exactly what the *-Property forbids."
    ],
    [
     "Objects of class C only",
     "Writing up is allowed too, because the condition is class(S) less than or equal to class(O)."
    ]
   ],
   "a": 0
  },
  {
   "q": "A student (clearance C) tricks the instructor's program (clearance S) into copying the Grades table (class S) into the student's own table (class C). Why does mandatory access control stop it?",
   "o": [
    [
     "The program may not read a table of class S",
     "Its clearance is S, so reading a table of class S is allowed."
    ],
    [
     "The student has no INSERT privilege on his own table",
     "He created the table, so he holds all the privileges on it; privileges are not the reason here."
    ],
    [
     "The Grades table is always encrypted by the DBMS",
     "Encryption is a different counter-measure, and nothing in the scenario encrypts the table."
    ],
    [
     "The program would write into an object below its clearance",
     "Correct. Class C is lower than S, so the write violates the *-Property and is refused."
    ]
   ],
   "a": 3
  },
  {
   "q": "Michael has SELECT on Sailors with grant option and SELECT on Reserves without it. He creates a view that joins both tables. What can he do with the view?",
   "o": [
    [
     "Read it and grant SELECT on it to Eric",
     "To grant SELECT on the view he needs the grant option on every underlying table, and Reserves lacks it."
    ],
    [
     "Read it, but not grant SELECT on it to others",
     "Correct. He may read both tables, but the grant option is missing on Reserves."
    ],
    [
     "Nothing, because he does not own the two tables",
     "Creating and reading a view needs SELECT on the underlying tables; ownership is not required."
    ],
    [
     "Grant SELECT on it, but not read it himself",
     "The creator of a view always has SELECT on it, so he can certainly read it."
    ]
   ],
   "a": 1
  },
  {
   "q": "Fred has SELECT on the table Boats and nothing else on it. He wants to create Reserves with <code>FOREIGN KEY (bid) REFERENCES Boats</code>. What does he need?",
   "o": [
    [
     "Nothing more, because reading bid is enough for a foreign key",
     "A foreign key can block the owner from deleting rows, so SQL asks for more than SELECT."
    ],
    [
     "The INSERT privilege on Boats",
     "INSERT adds rows to Boats; he only wants to refer to rows that are already there."
    ],
    [
     "The REFERENCES privilege on the bid column of Boats",
     "Correct. REFERENCES is the right to define foreign keys that refer to the specified column."
    ],
    [
     "The UPDATE privilege on the bid column of Boats",
     "UPDATE changes values in Boats; defining a foreign key changes nothing there."
    ]
   ],
   "a": 2
  },
  {
   "q": "Sam wants the company to be able to prove that an order really came from him, and nobody else should read it. In the book's method, what does Sam apply to the order <b>first</b>?",
   "o": [
    [
     "His own private key",
     "Correct. Only Sam has it, so it proves the origin; then he encrypts the result with the company's public key."
    ],
    [
     "His own public key",
     "Everybody knows this key, so using it proves nothing about who sent the order."
    ],
    [
     "The company's private key",
     "Only the company knows this key; it uses it to open the order when it arrives."
    ],
    [
     "The company's public key",
     "This is his second step. Alone it hides the order, but anyone could have written it."
    ]
   ],
   "a": 0
  },
  {
   "q": "Joe runs <code>GRANT INSERT ON Sailors TO Michael;</code>. A month later he adds the column email with ALTER TABLE. What is true about Michael and the new column?",
   "o": [
    [
     "He loses INSERT on the whole table until Joe grants it again",
     "ALTER TABLE ADD does not cancel any privilege that was granted before."
    ],
    [
     "He can insert rows, but may not give a value for email",
     "This happens when the GRANT lists the old columns one by one; here no columns were listed."
    ],
    [
     "He can read email but not insert into it",
     "INSERT gives no right to read, and SELECT was never granted to him."
    ],
    [
     "He has the INSERT privilege on email too",
     "Correct. INSERT without column names covers all columns, including those added later."
    ]
   ],
   "a": 3
  }
 ],
 "10": [
  {
   "q": "Loan(MemberId, BookId, MemberName, Title, DueDate) has the key (MemberId, BookId). MemberId → MemberName and BookId → Title. How many relations are needed to reach 3NF without losing information?",
   "o": [
    [
     "1",
     "The relation is not in 2NF: MemberName depends on MemberId alone and Title on BookId alone."
    ],
    [
     "2",
     "Two relations fix only one of the two partial dependencies; the other one stays."
    ],
    [
     "3",
     "Correct. Member(MemberId, MemberName), Book(BookId, Title) and Loan(MemberId, BookId, DueDate)."
    ],
    [
     "4",
     "Three are enough: DueDate depends on the whole key, so it stays with the key and needs no other relation."
    ]
   ],
   "a": 2
  },
  {
   "q": "Flight(FlightNo, Date, Gate, Pilot, PlaneType, Seats) has the key (FlightNo, Date). FlightNo → PlaneType and PlaneType → Seats. Which set of relations is in 3NF?",
   "o": [
    [
     "(FlightNo, Date, Gate, Pilot), (FlightNo, PlaneType), (PlaneType, Seats)",
     "Correct. The partial dependency and then the dependency between non-key attributes are each moved out."
    ],
    [
     "(FlightNo, Date, Gate, Pilot), (FlightNo, PlaneType, Seats)",
     "This is the 2NF step only: in the second relation PlaneType still determines Seats."
    ],
    [
     "(FlightNo, Date, Gate, Pilot, PlaneType), (PlaneType, Seats)",
     "PlaneType still depends on FlightNo alone, a part of the key, so the first relation is not in 2NF."
    ],
    [
     "(FlightNo, PlaneType, Seats), (Date, Gate, Pilot)",
     "The two relations share no attribute, so the gate of a flight on a date cannot be found any more."
    ]
   ],
   "a": 0
  },
  {
   "q": "R(A, B, C) has the tuples (1, x, p), (2, x, q), (3, y, p). It is split into AB and BC, and the two are joined on B. How many tuples does the join give?",
   "o": [
    [
     "3",
     "That would be a lossless split. Here B = x has two tuples on each side, so extra combinations appear."
    ],
    [
     "6",
     "This adds the 3 tuples of AB and the 3 of BC. A join combines tuples with equal B; it does not add them up."
    ],
    [
     "9",
     "This is every tuple of AB with every tuple of BC (3 × 3), without the condition that B is equal."
    ],
    [
     "5",
     "Correct. B = x gives 2 × 2 = 4 tuples and B = y gives 1, so 5: two of them were not in R."
    ]
   ],
   "a": 3
  },
  {
   "q": "Car(PlateNo, Model, Maker, OwnerId) has the key PlateNo, and each model is made by one maker. Which dependency stops Car from being in 3NF?",
   "o": [
    [
     "PlateNo → Model",
     "A dependency on the whole primary key is required, not forbidden, in every normal form."
    ],
    [
     "PlateNo → OwnerId",
     "OwnerId depends on the key directly; this is the first condition of 3NF being satisfied."
    ],
    [
     "Model → Maker",
     "Correct. Model and Maker are both non-key attributes, so they are not mutually independent."
    ],
    [
     "OwnerId → PlateNo",
     "This is not given: one owner can have several cars, so OwnerId does not determine PlateNo."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which problem of Hourly_Emps can a NULL value help with?",
   "o": [
    [
     "Storing the same wage many times",
     "The wage is still written with each employee of the same rating, so redundant storage stays."
    ],
    [
     "Adding an employee whose wage is not known yet",
     "Correct. The tuple can be stored with NULL in hourly_wages, which is not a key attribute."
    ],
    [
     "Storing the wage of a rating that no employee has",
     "ssn would have to be NULL, and a primary key field cannot be NULL."
    ],
    [
     "Changing the wage of a rating in one place",
     "All the copies still have to be updated; NULL does nothing for the update anomaly."
    ]
   ],
   "a": 1
  },
  {
   "q": "Every relation in 2NF is also in 3NF.",
   "o": [
    [
     "True",
     "The order is the other way: 3NF is stricter, so every 3NF relation is in 2NF, but a 2NF relation can fail 3NF."
    ],
    [
     "False",
     "Correct. Employee(SSN, Name, Sex, Dno, Salary) with Dno → Salary is in 2NF and not in 3NF."
    ]
   ],
   "a": 1
  },
  {
   "q": "A company has 100 employees in Hourly_Emps, and only 5 different ratings are used. After the decomposition, how many wage values are saved from repeated storage?",
   "o": [
    [
     "95",
     "Correct. Before, 100 tuples each store a wage; after, Wages stores 5. The difference is 100 - 5 = 95."
    ],
    [
     "5",
     "This is the number of wage values that remain in Wages, not the number that we saved."
    ],
    [
     "20",
     "This is the average number of employees per rating (100 / 5), which is not a count of saved values."
    ],
    [
     "100",
     "Wages still has to store one wage for each of the 5 ratings, so not all values disappear."
    ]
   ],
   "a": 0
  },
  {
   "q": "R(A, B, C, D) has the key A and the dependency C → D. Which split can always be joined back without wrong tuples?",
   "o": [
    [
     "AB and CD",
     "The two relations have no common attribute, so the join gives every combination of tuples."
    ],
    [
     "ABC and BD",
     "The common attribute is B, which is not a key of either relation, so spurious tuples can appear."
    ],
    [
     "AB and BCD",
     "The common attribute is B again; it determines neither A nor C and D, so the join can be lossy."
    ],
    [
     "ABC and CD",
     "Correct. The common attribute C is the key of CD, because C → D, so each tuple finds exactly one partner."
    ]
   ],
   "a": 3
  },
  {
   "q": "The second way of fixing DEPARTMENT gives DEPARTMENT(Dname, Dnumber, Dmgr_ssn, Dlocation) with the key {Dnumber, Dlocation}. What is its highest normal form?",
   "o": [
    [
     "It is not in 1NF",
     "Every field now holds one location, so all values are atomic and 1NF is satisfied."
    ],
    [
     "1NF",
     "Correct. Dname and Dmgr_ssn depend on Dnumber alone, a part of the key, so it fails 2NF."
    ],
    [
     "2NF",
     "2NF needs Dname and Dmgr_ssn to depend on the whole key, but the location does not affect them."
    ],
    [
     "3NF",
     "A relation that is not in 2NF cannot be in 3NF, and here there is a partial dependency on Dnumber."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which relation is NOT in first normal form?",
   "o": [
    [
     "Phone(EmpId, PhoneNo), one row for each phone",
     "Each row holds one phone number, so the values are atomic. This is the usual way to fix a multivalued attribute."
    ],
    [
     "Works(SSN, Pno, Hours) with a composite key",
     "A key of several columns is allowed in 1NF; the word composite is a problem only for attribute values."
    ],
    [
     "Emp(EmpId, Phones) with the value {0101, 0122} in Phones",
     "Correct. The field holds a set of values for one tuple, so the attribute is multivalued and not atomic."
    ],
    [
     "Emp(EmpId, DeptNo, DeptName) where DeptNo gives DeptName",
     "All values are atomic, so it is in 1NF. The dependency between non-key attributes breaks 3NF only."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which functional dependency is trivial?",
   "o": [
    [
     "(StId, CourseNo) → StId",
     "Correct. The right side is already part of the left side, so it holds in every relation."
    ],
    [
     "StId → SName",
     "It states a real fact, that a student has one name; SName is not part of the left side."
    ],
    [
     "CourseNo → RoomNo",
     "It is a rule of the college (one room for a course) and it could be false elsewhere."
    ],
    [
     "(StId, CourseNo) → Grade",
     "Grade is not part of the left side; this is the useful dependency on the full key."
    ]
   ],
   "a": 0
  },
  {
   "q": "After a decomposition, every constraint of the original relation can be checked inside one of the smaller relations, with no join. Which property is this?",
   "o": [
    [
     "Lossless join",
     "That property is about recovering the original tuples by joining, not about checking constraints without a join."
    ],
    [
     "Mutual independence",
     "This is a condition of 3NF about the non-key attributes of one relation."
    ],
    [
     "Full functional dependence",
     "This describes an attribute that depends on a whole key and on no part of it."
    ],
    [
     "Dependency preservation",
     "Correct. The constraints are preserved, so each small relation can enforce its own part."
    ]
   ],
   "a": 3
  }
 ],
 "11": [
  {
   "q": "R is fragmented into R1, R2 and R3. Site 1 stores R1 and R2, and Site 2 stores R3 and R2. Site 1 fails. Which fragments can still be used?",
   "o": [
    [
     "R3 only",
     "Site 2 also has a copy of R2, and that is the benefit of replicating it."
    ],
    [
     "R2 and R3",
     "Correct. Both are at Site 2; R1 had only one copy, at the failed site."
    ],
    [
     "R1, R2 and R3",
     "R1 was stored only at Site 1, so it cannot be reached until that site recovers."
    ],
    [
     "None of them",
     "Site 2 continues in operation; the failure of one site does not stop the others."
    ]
   ],
   "a": 1
  },
  {
   "q": "In which parallel architecture does each CPU have a private memory, while every CPU can reach all the disks?",
   "o": [
    [
     "Shared memory",
     "There the main memory is common to all CPUs, not private."
    ],
    [
     "Shared nothing",
     "There the memory is private, but each disk is private as well."
    ],
    [
     "Shared disk",
     "Correct. Only the disks are shared, through the interconnection network."
    ],
    [
     "Bushy plan",
     "A bushy plan is a way to order the joins of a query, not a hardware architecture."
    ]
   ],
   "a": 2
  },
  {
   "q": "A shared-nothing system with 3 CPUs runs 150 transactions per second on a fixed database. With linear speed-up, how many does it run with 12 CPUs?",
   "o": [
    [
     "150 per second",
     "A result that stays constant is scale-up, where the data grows together with the CPUs."
    ],
    [
     "159 per second",
     "This adds the 9 new CPUs to 150; speed-up multiplies by the ratio of the CPUs."
    ],
    [
     "1800 per second",
     "This is 150 times 12, but 150 is already the result of 3 CPUs, not of one."
    ],
    [
     "600 per second",
     "Correct. The CPUs are multiplied by 12 / 3 = 4, so 150 times 4 = 600."
    ]
   ],
   "a": 3
  },
  {
   "q": "A query takes 20 seconds on 50 GB with 5 CPUs. The data grows to 200 GB and the system to 20 CPUs. With linear scale-up, the query takes:",
   "o": [
    [
     "20 seconds",
     "Correct. Data and CPUs both grew 4 times, so the performance is sustained."
    ],
    [
     "80 seconds",
     "This counts only the growth of the data and forgets that the CPUs grew 4 times too."
    ],
    [
     "5 seconds",
     "This counts only the CPUs, as in speed-up, and forgets that the data grew 4 times."
    ],
    [
     "100 seconds",
     "This multiplies 20 by the 5 old CPUs, which has no meaning here."
    ]
   ],
   "a": 0
  },
  {
   "q": "In a bushy plan, A join B takes 7 seconds and C join D takes 5 seconds at the same time. Joining the two results takes 4 seconds. What is the total time?",
   "o": [
    [
     "16 seconds",
     "This is the total work if the three joins run one after the other."
    ],
    [
     "11 seconds",
     "Correct. The time is the longer of the two parallel joins, 7, plus 4."
    ],
    [
     "9 seconds",
     "This uses the shorter join (5 + 4), but the last join must wait for both results."
    ],
    [
     "12 seconds",
     "This adds the two joins that run in parallel and forgets the final one."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which statement creates a <b>mixed</b> fragment of Student(id, name, city, gpa)?",
   "o": [
    [
     "SELECT * FROM Student WHERE city = 'Giza'",
     "It has a condition but keeps all the attributes, so it is a horizontal fragment."
    ],
    [
     "SELECT id, gpa FROM Student",
     "It keeps some attributes of all the tuples, so it is a vertical fragment."
    ],
    [
     "SELECT id, name FROM Student WHERE city = 'Giza'",
     "Correct. It selects some tuples and projects some attributes: a Select-Project query."
    ],
    [
     "SELECT * FROM Student",
     "This is the whole relation; stored at a second site it would be a copy, not a fragment."
    ]
   ],
   "a": 2
  },
  {
   "q": "An object has 5 copies at 5 sites, and a transaction <b>writes</b> it, changing all the copies. At how many sites must locks be set in the fully distributed scheme and in the primary copy scheme?",
   "o": [
    [
     "5 and 1",
     "Correct. Fully distributed locks every copy at its own site; primary copy locks only at the primary's site."
    ],
    [
     "1 and 5",
     "The two schemes are swapped: the primary copy scheme needs one lock site only."
    ],
    [
     "5 and 5",
     "In the primary copy scheme one lock manager handles the requests for all the copies."
    ],
    [
     "1 and 1",
     "One site is enough for a read in the fully distributed scheme, but a write locks every copy."
    ]
   ],
   "a": 0
  },
  {
   "q": "Under the <b>primary copy</b> locking scheme, why does reading an object generally involve two sites?",
   "o": [
    [
     "Because every read must change two copies",
     "A read changes nothing; copies are changed only by updates."
    ],
    [
     "Because one central site handles the locks of all the objects",
     "That is the centralized scheme; here each object has its own primary copy."
    ],
    [
     "Because the object is divided vertically into two parts",
     "Locking schemes concern copies of an object, not vertical fragments."
    ],
    [
     "Because the lock is asked at the primary's site, while the copy that is read may be at another site",
     "Correct. The fully distributed scheme avoids this by locking where the read copy is."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the main disadvantage of a fully replicated distributed database?",
   "o": [
    [
     "The system stops when any site fails",
     "It is the opposite: the system continues as long as at least one site is up."
    ],
    [
     "Update operations become much slower",
     "Correct. One logical update must be performed on every copy of the database."
    ],
    [
     "Global queries must always visit all the sites",
     "The result of a global query can be obtained locally, from one site."
    ],
    [
     "The original relation cannot be reconstructed",
     "Every site holds the whole database, so nothing needs to be reconstructed."
    ]
   ],
   "a": 1
  },
  {
   "q": "Employee has departments 1, 4 and 5. A designer stores only two fragments: <code>dno = 4</code> at one site and <code>dno = 5</code> at the other. What goes wrong?",
   "o": [
    [
     "The fragments are not disjoint",
     "No tuple has dno 4 and dno 5 together, so they are disjoint."
    ],
    [
     "They must be rebuilt by join, but the key is missing",
     "These are horizontal fragments with all the attributes, so the key is there and union is used."
    ],
    [
     "The union of the fragments loses the employees of department 1",
     "Correct. The conditions are not complete, so the original relation cannot be rebuilt."
    ],
    [
     "Nothing, the design is correct",
     "Every tuple must belong to some fragment, and those of department 1 belong to none."
    ]
   ],
   "a": 2
  },
  {
   "q": "Site X sends a message to site Y and receives no answer. What can X conclude without more messages?",
   "o": [
    [
     "Site Y has certainly crashed",
     "Y may be running: the message or its answer may have been lost on the way."
    ],
    [
     "The link is broken but Y is certainly running",
     "The link may be fine while Y itself is down; X cannot see the difference."
    ],
    [
     "Y received the message and refused it",
     "A refusal would be an answer; and it is not known that the message arrived."
    ],
    [
     "Nothing certain: the message or the answer was lost, or Y is down",
     "Correct. The book lists exactly these three explanations."
    ]
   ],
   "a": 3
  },
  {
   "q": "In a system, local transactions may access the data processor (DP) of their site directly, without going through an application processor (AP). What does this show?",
   "o": [
    [
     "Some degree of local autonomy",
     "Correct. If all access had to go through an AP, there would be no local autonomy."
    ],
    [
     "No distribution transparency at all",
     "Transparency depends on whether the user sees fragmentation and replication, which is not said."
    ],
    [
     "That the DDBMS is heterogeneous",
     "That depends on whether the sites use the same software, not on the way of access."
    ],
    [
     "That it is a shared-memory system",
     "Shared memory is an architecture of parallel DBMSs and concerns CPUs, not the DP and AP."
    ]
   ],
   "a": 0
  }
 ]
};
