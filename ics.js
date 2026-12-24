// Introduction to Computer Science: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.ics = {
 "id": "ics",
 "name": "Introduction to Computer Science",
 "short": "Intro to CS",
 "code": "CS 101",
 "by": "Prof. Mahmoud Gadallah, Dr. Mohamed Elnabawy, Dr. Hatem Keshk",
 "lectures": [
  {
   "n": 1,
   "title": "Computer Systems and the Digital Revolution",
   "notes": [
    {
     "h": "The digital revolution and the information age",
     "pts": [
      "<b>The Digital Revolution</b> is an <b>ongoing process</b> of social, political, and economic <b>change</b> brought about by <b>digital technology</b>, such as computers and the Internet.",
      "<b>Information Age</b> is a <b>period</b> in history when <b>information is easy to access and affects many aspects</b> of everyday life, from the economy to politics and social relationships.",
      "<b>Digitization</b> is a <b>process of converting</b> text, numbers, sound, photos, and video <b>into data</b> that can be processed by digital devices.",
      "<b>The significant advantage of digitization:</b> things as diverse as books, movies, songs, conversations, documents, and photos can all be distilled down to a <b>common set of signals</b> that <b>do not require separate devices</b>.",
      "<b>The figures (analog vs digital):</b> a pocket watch becomes a digital watch, a film camera becomes a digital camera, and an old TV becomes a flat digital TV. A second row shows music moving from the gramophone to the record player, the radio cassette and the digital music player. A third shows a pile of paper turning into folders on a computer.",
      "<b>What this chapter wants from you:</b> an overview of what computers do and how they work, the correct terms for computers and their components, and a comparison between the categories of computers. (Hardware parts are in Lecture 2, and the booting steps are in Lecture 7.)"
     ],
     "fig": [
      "ic-digitize"
     ],
     "figAt": {
      "ic-digitize": 3
     },
     "figH": {
      "ic-digitize": "Five different things, one kind of signals"
     }
    },
    {
     "h": "When it began, and its four phases",
     "pts": [
      "<b>World War II (1939 to 1945):</b> engineers built the <b>first digital computers</b> for <b>breaking codes</b> and <b>calculating missile trajectories</b>.",
      "<b>In the 1950s:</b> computers were <b>marketed for business applications</b>, such as <b>payroll</b> and <b>inventory management</b>.",
      "<b>The 1980s:</b> <b>some historians</b> mark the 1980s as the beginning of the digital revolution.",
      "<b>The four phases in order:</b> Data Processing, then Personal Computing, then Network Computing, then Cloud Computing. The table gives what the slide says about each one."
     ],
     "table": [
      [
       "Phase",
       "What the slide says"
      ],
      [
       "1. Data Processing",
       "Computers were huge, complex, and expensive devices. They existed in big corporations and government agencies."
      ],
      [
       "2. Personal Computing",
       "The personal computing model is presented. Computers were not connected to networks, so they were essentially self-contained units."
      ],
      [
       "3. Network Computing",
       "Computers became networked. Network technology allowed to connect multiple computers, and share the Internet connection."
      ],
      [
       "4. Cloud Computing",
       "Cloud computing provides access to information, applications, communication, and storage over the Internet."
      ]
     ],
     "fig": [
      "ic-phases"
     ],
     "figAt": {
      "ic-phases": 3
     },
     "figH": {
      "ic-phases": "The four phases of the digital revolution"
     }
    },
    {
     "h": "The evolution of the computer: four names",
     "pts": [
      "The slide gives four people. Learn each name with its own contribution, because the easy trap is to swap them.",
      "<b>Do not mix:</b> Lovelace <b>wrote a program</b>, Boole <b>invented a logic</b>, Turing is the <b>father</b> of the theory and of artificial intelligence, and al-Jazari built <b>robots</b>."
     ],
     "table": [
      [
       "Person",
       "Contribution (as on the slide)"
      ],
      [
       "Ismail al-Jazari",
       "Invented the first programmable humanoid robots in 1206."
      ],
      [
       "Ada Lovelace",
       "Writer of the world's first computer program."
      ],
      [
       "George Boole",
       "Invented Boolean logic, the basis of modern digital computer logic."
      ],
      [
       "Alan Turing",
       "Father of theoretical computer science and artificial intelligence."
      ]
     ]
    },
    {
     "h": "What is the computer? Definition of a computer",
     "pts": [
      "The term <b>computer</b> is derived from the word <b>compute</b>; that is, <b>to calculate</b>.",
      "<b>Definition (this year's lecture):</b> a computer is a <b>programmable, electronic device</b> that accepts data (<b>input</b>), performs operations on that data (<b>processing</b>), and stores the data (<b>storage</b>) or results (<b>output</b>) as needed. Thus, these are a computer's basic operations.",
      "<b>Definition (Lec 01, quoted in the midterm):</b> a computer is an <b>electronic device, operating under the control of instructions stored in its own memory</b> that can accept data (input), process the data according to specified rules, produce information (output), and store the information for future use.",
      "LAB 1 says the same in one line: a <b>programmable, electronic, digital device</b> that accepts data, performs operations on the data, presents the results and stores the data or results as needed. <b>Programmable</b> means that a computer will do whatever the instructions (program) tell it to do. Computers follow instructions, called <b>programs</b>, which determine the tasks the computer will perform.",
      "<b>Four primary operations (LAB 1):</b> (1) <b>Input:</b> entering data into the computer. (2) <b>Processing:</b> performing operations on the data. (3) <b>Output:</b> presenting the results. (4) <b>Storage:</b> saving data, programs or output for future use.",
      "<b>Worked example (the laptop figure):</b> input: the user types the numbers 2 and 5. Processing: the computer adds 2 and 5 (2 + 5 = 7). Output: the computer displays the result, 7. Storage: the computer saves the output (7) for future use."
     ],
     "fig": [
      "ic-ops"
     ],
     "figAt": {
      "ic-ops": 5
     },
     "figH": {
      "ic-ops": "2 and 5 go in: follow the operations"
     }
    },
    {
     "h": "Functionalities of a computer",
     "pts": [
      "Any digital computer carries out <b>five functions</b> in gross terms: (1) Takes data as <b>input</b>. (2) <b>Stores</b> the data/instructions in its memory and uses them when required. (3) <b>Processes</b> the data and converts it into useful information. (4) <b>Generates the output</b>. (5) <b>Controls</b> all the above four steps.",
      "<b>Four or five?</b> \"Primary operations\" are four (input, processing, output, storage). \"Functionalities\" are five: the same four plus <b>control</b>.",
      "<b>The figure:</b> data goes into the computer, processing happens inside it, and information comes out.<br><span class=\"ltr\">Data → Processing → Information</span>"
     ]
    },
    {
     "h": "Computer basics: CPU, memory, storage, file, program",
     "pts": [
      "In a computer, <b>most processing takes place</b> in a component called the <b>Central Processing Unit</b> or <b>CPU</b>.",
      "The CPU of most modern computers is a <b>microprocessor</b>, which is an <b>electronic component</b> that can be programmed to perform tasks based on data it receives. The figure: an unsorted list (Bowtie, Dog, Apple, Cat) enters the microprocessor and comes out sorted (Apple, Bowtie, Cat, Dog).",
      "<b>Memory</b> is an area of a computer that <b>temporarily holds data waiting to be processed, stored, or output</b>.",
      "<b>Storage</b> is the area where data can be left on a <b>permanent basis</b> when it is <b>not immediately needed for processing</b>.",
      "<b>File</b> is a <b>named collection of data</b> that exists on a <b>storage medium</b>, such as a hard disk, CD, DVD, or flash drive.",
      "<b>A computer program</b> is a <b>series of instructions</b> that tells a computer how to carry out processing tasks. These programs form the <b>software</b> that sets up a computer to do a specific task. When a computer <b>\"runs\" software</b>, it performs the instructions to carry out a task.",
      "<b>Software types (figure):</b> <b>Application software</b> is a set of computer programs that helps a person carry out a task (example: word processing). <b>System software</b> helps the computer system monitor itself in order to function efficiently (example: operating system). Lecture 2 and Lecture 7 give the details."
     ],
     "fig": [
      "ic-micro"
     ],
     "figAt": {
      "ic-micro": 3
     },
     "figH": {
      "ic-micro": "Storage, memory, CPU: a list gets sorted"
     }
    },
    {
     "h": "Computer science, the black box, and its fields",
     "pts": [
      "<b>Computer science</b> is the study of <b>computation</b> and <b>information</b>.",
      "Computer science is <b>fundamentally problem-solving</b>. We can think of problem-solving as the process of taking some <b>input (details about our problem)</b> and generating some <b>output (the solution to our problem)</b>.",
      "The <b>\"black box\"</b> in the middle is the computer science.<br><span class=\"ltr\">input → [Computer Science] → output</span>",
      "Its fields can be divided into various <b>theoretical and practical disciplines</b>. The slide shows a grid of 19 fields and one box with \"..\", which means there are more. An exercise asks for only three of them."
     ],
     "table": [
      [
       "Computer science fields",
       "",
       "",
       ""
      ],
      [
       "Programming Concepts &amp; Languages",
       "Data Structures",
       "Algorithms",
       "Databases"
      ],
      [
       "Operating Systems",
       "Computer Architecture",
       "Parallel &amp; Distributed Computation",
       "Data/Digital Communication &amp; Computer Networks"
      ],
      [
       "Computer Security &amp; Cryptography",
       "Software Engineering",
       "Human-Computer Interaction",
       "Digital Signal &amp; Image Processing"
      ],
      [
       "Computer Graphics",
       "Computer Vision",
       "Robotics",
       "Artificial Intelligence &amp; Machine Learning"
      ],
      [
       "Statistics",
       "Linear Algebra",
       "Discrete Math",
       ".."
      ]
     ]
    },
    {
     "h": "Informatics and its applied fields",
     "pts": [
      "<b>Informatics</b> is the <b>application of methods from the computer and information sciences in other fields of science</b>. The slide adds that this is not just a happy accident; it is also a <b>field in its own right</b>.",
      "<b>The names:</b> prefix the term, usually with a Greek root or two, and you get <b>bioinformatics, neuro-informatics, psycho-informatics</b> and <b>ecoinformatics</b>. All are well-established subfields responsible for many of the most exciting recent discoveries in their parent disciplines.",
      "The table has the <b>seven examples</b> of the slide with their definitions. The lecture exercise asks you to define informatics and mention <b>five</b> applied fields.",
      "<b>Health informatics</b> is a field that concerns the <b>generation, processing, storage, and use of health-related data, information, and knowledge</b>. Its sub-disciplines on the slide: <b>Bioinformatics, Biomedical Informatics, Medical Informatics, Clinical Informatics, Nursing Informatics, Pharmacy Informatics, Public Health Informatics</b> (and \"..\", more).",
      "<b>Watch the letters BI:</b> here BI means Business <b>Informatics</b>. In the database lecture (Lecture 5) the chapter title is Business <b>Intelligence</b>."
     ],
     "table": [
      [
       "Field",
       "Definition on the slide"
      ],
      [
       "Psycho-informatics",
       "An emerging [research] discipline that uses tools and techniques from the computer and information sciences to improve the acquisition, organization, and synthesis of psychological data."
      ],
      [
       "Ecoinformatics (ecological informatics)",
       "The application of computer/information science in Ecology and Environmental science."
      ],
      [
       "Business Informatics (BI)",
       "A discipline combining economics, business administration, information technology, and concepts of computer science."
      ],
      [
       "Geographic Information Science (GIScience / GISc)",
       "A discipline that studies the techniques to capture, represent, process, and analyze geographic information (using Geographic Information Systems \"GIS\", which are software tools)."
      ],
      [
       "Engineering Informatics",
       "The study of use of information and the design of information structures that facilitate the practice of engineering."
      ],
      [
       "Astroinformatics",
       "A field of study involving the combination of astronomy, data science, machine learning, informatics, and communications technologies."
      ],
      [
       "Disaster Informatics (Crisis informatics)",
       "The study of the use of information &amp; technology in the preparation, mitigation, response, and recovery phases of disasters and other emergencies."
      ]
     ]
    },
    {
     "h": "Data, information and knowledge",
     "pts": [
      "<b>Data:</b> raw, unorganized facts (can be in the form of <b>text, graphics, audio, or video</b>). Lec 02 says: <b>facts and figures which relay something specific but which are not organized in any way</b> and which provide no further information regarding patterns; <b>unstructured facts and figures</b>; symbols.",
      "<b>Information:</b> data that has been <b>processed into a meaningful form</b> (Lec 02: data that are <b>processed to be useful</b>). For data to become information, it must be <b>contextualized, categorized, calculated and condensed</b> (processing). It is <b>data with relevance and purpose</b>, and it provides answers to <b>\"who\", \"what\", \"where\", and \"when\"</b> questions.",
      "<b>Knowledge:</b> the <b>application of data and information</b>; it is closely linked to <b>doing</b> and implies <b>know-how and understanding</b>. It answers <b>\"how\"</b> questions.",
      "<b>Information processing</b> is converting data into information. The figure shows it as a box: data goes in, and information (<b>data + meaning</b>) comes out.",
      "<b>The chain:</b> processing data produces information, and processing information produces knowledge.<br><span class=\"ltr\">Data → Information → Knowledge</span>",
      "<b>The figure of Lec 02:</b> data (words, images, numbers), \"when grouped becomes\" information (purpose, meaning, process), \"when contextualized becomes\" knowledge (structure, growth, system). Note that the text puts \"contextualized\" at the step from data to information; in a definition, follow the text.",
      "<b>Our example:</b> 45, 80, 62 written on a paper is <b>data</b>. \"Three students scored 45, 80 and 62 in the CS midterm, and the average is 62.3\" is <b>information</b>. \"The student with 45 needs to practise number conversions, so give him Sheet 2 first\" is <b>knowledge</b>."
     ],
     "fig": [
      "ic-dik"
     ],
     "figAt": {
      "ic-dik": 6
     },
     "figH": {
      "ic-dik": "Move the marks: data, information, knowledge"
     }
    },
    {
     "h": "Computer classification by size and power",
     "pts": [
      "Computers can be classified by <b>size and power</b> to: (1) Personal computer (PC). (2) Workstation. (3) Minicomputer. (4) Mainframe. (5) Supercomputer.",
      "<b>Personal computer (PC):</b> a <b>small, single-user computer based on a microprocessor</b>. In addition to the microprocessor, a personal computer has a keyboard for entering data, a monitor for displaying information, and a storage device for saving data.",
      "<b>Workstation:</b> a <b>powerful, single-user computer</b>. A workstation is like a personal computer, but it has a <b>more powerful microprocessor</b> and a <b>higher-quality monitor</b>.",
      "<b>Minicomputer:</b> <b>multi-user</b> computer capable of supporting <b>from 10 to hundreds of users</b> simultaneously.",
      "<b>Mainframe:</b> <b>powerful multi-user</b> computer capable of supporting <b>many hundreds or thousands of users</b> simultaneously.",
      "<b>Supercomputer:</b> an <b>extremely fast</b> computer that can perform <b>hundreds of millions of instructions per second</b>. (This is the lecture's number, so use it in the exam; real supercomputers today are far faster ‡)",
      "<b>How to answer from one keyword:</b> single-user means PC or workstation (\"more powerful\" and \"higher-quality monitor\" means workstation). \"10 to hundreds\" means minicomputer. \"Hundreds or thousands\" means mainframe. \"Extremely fast\" means supercomputer.",
      "<b>The comparison the slide asks for</b> (price, processing speed, storage capacity, powerful, single-user or multi-user, computer size, companies size) is in the table. The slide leaves it empty: cells without a mark come from Lec 02, LAB 1 and Sheet 1, and cells with ‡ are ours."
     ],
     "table": [
      [
       "Compare",
       "PC",
       "Workstation",
       "Minicomputer",
       "Mainframe",
       "Supercomputer"
      ],
      [
       "Price",
       "Cheap",
       "More than a PC ‡",
       "Less than a mainframe",
       "Very expensive (£100,000 upwards)",
       "Most expensive (several million dollars)"
      ],
      [
       "Processing speed",
       "Lowest of the five ‡",
       "Faster than a PC ‡",
       "Between workstation and mainframe ‡",
       "Millions of instructions per second",
       "Hundreds of millions of instructions per second"
      ],
      [
       "Storage capacity",
       "Smallest ‡",
       "Larger than a PC ‡",
       "Medium ‡",
       "Very large ‡",
       "Very large ‡"
      ],
      [
       "Powerful",
       "Least powerful",
       "More powerful than a PC",
       "Does many jobs once done only by mainframes",
       "Powerful",
       "Most powerful"
      ],
      [
       "Users",
       "Single-user",
       "Single-user",
       "Multi-user: 10 to hundreds",
       "Multi-user: many hundreds or thousands",
       "Shared by many users ‡"
      ],
      [
       "Computer size",
       "Small",
       "About the size of a PC ‡",
       "Desk-sized",
       "Large, in specific rooms",
       "About 5200 square feet"
      ],
      [
       "Companies size",
       "Individuals, homes, small offices ‡",
       "Engineers and designers who need more power ‡",
       "Medium-sized organizations or departments of large companies",
       "Large organizations",
       "Very large scientific or military centres ‡"
      ]
     ],
     "fig": [
      "ic-users"
     ],
     "figAt": {
      "ic-users": 6
     },
     "figH": {
      "ic-users": "Change the clues, get the type"
     }
    },
    {
     "h": "Types of computer systems in LAB 1: Supercomputers and Mainframes",
     "pts": [
      "LAB 1 classifies computers into <b>six categories</b>, according to <b>physical size, processing power, and price</b>: (1) Supercomputers. (2) Mainframes. (3) Minicomputers (midrange servers). (4) Microcomputers (personal computers). (5) Mobile devices (portable computers). (6) Embedded computers.",
      "<b>Two lists, no contradiction:</b> Lec 02 has five types (with the workstation), and LAB 1 has six (without the workstation, with mobile and embedded). If a question says \"six basic types\", write the LAB 1 list; if it says \"by size and power\", write the Lec 02 list. The microcomputer of LAB 1 is the personal computer of Lec 02.",
      "<b>Supercomputers:</b> the <b>most powerful and most expensive</b> type of computer. Used for applications that require <b>extraordinary speed</b> and processing capabilities, such as <b>controlling missile guidance systems and satellites</b>. Operated by <b>specialists</b>. Cost: several million dollars. Accommodation: occupies about 5200 square feet.",
      "<b>Mainframes:</b> <b>large machines that carry out different tasks for several people at the same time</b>. They execute <b>millions of instructions per second</b> and are used to <b>process very large volumes of data</b>. Operated by specialists, so that ordinary users have only limited access to them. Cost: very expensive, £100,000 upwards. Accommodation: specific rooms designed for the mainframe.",
      "<b>Super or mainframe?</b> The key word of the supercomputer is <b>speed</b> for one demanding job; the key words of the mainframe are <b>many users</b> and <b>large volumes of data</b>."
     ],
     "table": [
      [
       "LAB 1",
       "Supercomputers",
       "Mainframes"
      ],
      [
       "Size",
       "Most powerful and most expensive type",
       "Large machines; different tasks for several people at the same time"
      ],
      [
       "Used for",
       "Extraordinary speed: missile guidance systems, satellites",
       "Millions of instructions per second; very large volumes of data"
      ],
      [
       "Operated by",
       "Specialists",
       "Specialists; ordinary users have limited access"
      ],
      [
       "Cost",
       "Several million dollars",
       "Very expensive, £100,000 upwards"
      ],
      [
       "Accommodation",
       "About 5200 square feet",
       "Specific rooms designed for the mainframe"
      ]
     ],
     "fig": [
      "ic-lab6"
     ],
     "figAt": {
      "ic-lab6": 0
     },
     "figH": {
      "ic-lab6": "The six types of LAB 1, one card each"
     }
    },
    {
     "h": "Minicomputers and Microcomputers, with the Sheet 1 table",
     "pts": [
      "<b>Minicomputers (midrange servers):</b> a <b>desk-sized</b> computer, used for doing powerful jobs once only done by mainframes. Operated by personnel <b>specifically trained in an application</b>. It costs <b>less than a mainframe</b> but is powerful enough to do many jobs which only mainframes could do in the past. Accommodated in an <b>office environment</b>. Users: <b>medium-sized organizations or departments of large companies</b>.",
      "<b>Microcomputer (personal computers):</b> a small computer with a central processing unit <b>based on a microprocessor</b>. The <b>least powerful but most widely used</b> type of computer. It can be designed to be used on a desk-top or carried. Operated by <b>anyone requiring modest computing facilities</b>. Cost: cheap. Usually found in a home. Users: depends on the type of task.",
      "<b>Sheet 1, Question 1</b> asks you to fill the table above. Our cells use the words of LAB 1; the solved sheet writes shorter answers with the same meaning.",
      "<b>Where the solved sheet differs from LAB 1:</b> it writes \"large volumes of data\" as the use of the minicomputer (LAB 1: powerful jobs once only done by mainframes), \"specialists\" as its operators (LAB 1: personnel trained in an application), and for the microcomputer \"depends on the type of task\" as its use and \"ordinary users\" as its users."
     ],
     "table": [
      [
       "Sheet 1, Q1",
       "Mainframes",
       "Minicomputers",
       "Microcomputer"
      ],
      [
       "Size",
       "Large machines",
       "Desk-sized",
       "Small, CPU based on a microprocessor"
      ],
      [
       "Used for",
       "Processing very large volumes of data",
       "Powerful jobs once only done by mainframes",
       "Least powerful but most widely used; on a desk-top or carried"
      ],
      [
       "Operated by",
       "Specialists",
       "Personnel specifically trained in an application",
       "Anyone requiring modest computing facilities"
      ],
      [
       "Cost",
       "Very expensive, £100,000 upwards",
       "Less than a mainframe",
       "Cheap"
      ],
      [
       "Accommodated",
       "Specific rooms designed for the mainframe",
       "An office environment",
       "Usually found in a home"
      ],
      [
       "Users",
       "Large organizations",
       "Medium-sized organizations or departments of large companies",
       "Depends on the type of task (ordinary users)"
      ]
     ]
    },
    {
     "h": "Portable computers: laptop, netbook, tablet, smartphone; and embedded computers",
     "pts": [
      "<b>Portable computers (mobile devices), LAB 1:</b> computers that are designed to be <b>carried around easily</b> (in a briefcase or pocket) depending on their size. Used by students, individuals buying a new home computer, and many businesses. Operated by individuals. Cost: LAB 1 calls them the <b>cheapest type</b> of computer. Usually found with individuals.",
      "<b>Laptop computer:</b> a <b>portable</b> personal computer that can be easily carried and used in a variety of locations. It <b>runs the same software and applications as PCs</b>.",
      "<b>Netbook computer:</b> a <b>type of laptop</b> that is designed to be <b>even more portable</b>. It is <b>cheaper and less powerful</b> than laptops or desktops, but it provides enough power for <b>email and internet access</b>, which is where the name \"netbook\" comes from.",
      "<b>Mobile device:</b> basically <b>any handheld computer</b>, designed to be <b>extremely portable</b>; some mobile devices are more powerful than others. Types: (1) <b>Tablet computers</b>. (2) <b>E-book readers</b>. (3) <b>Smartphones</b>.",
      "<b>Tablet computers:</b> designed to be portable. The most obvious difference is that they <b>don't have keyboards or touchpads</b>; instead, the <b>entire screen is touch-sensitive</b>, allowing you to type on a <b>virtual keyboard</b> and use your finger as a mouse pointer. Mostly designed for <b>consuming media</b>: web browsing, watching videos, reading e-books, and playing games.",
      "<b>Smartphones:</b> a <b>powerful mobile phone</b> designed to run a <b>variety of applications in addition to phone service</b>. <b>Internet access</b> is an important feature of smartphones (3G or 4G, Wi-Fi service).",
      "<b>\"Compare it with the tablet?\"</b> (asked on the slide): both are handheld mobile devices with touch screens and applications. The smartphone is first a phone and fits in a pocket; the tablet has a larger screen and is mostly for consuming media ‡",
      "<b>Embedded computers:</b> a <b>tiny computer embedded into a product</b> designed to perform <b>specific tasks or functions for that product</b>. Examples: household appliances such as dishwashers, microwaves, ovens and coffee makers; other objects such as answering machines, DVD players and televisions. <b>Cars</b> also use many embedded computers."
     ],
     "fig": [
      "ic-portable"
     ],
     "figAt": {
      "ic-portable": 5
     },
     "figH": {
      "ic-portable": "Which small computer is it?"
     }
    },
    {
     "h": "Characteristics of a computer",
     "pts": [
      "The <b>five characteristics</b> in order: (1) Speed. (2) Accuracy. (3) Diligence. (4) Storage Capability. (5) Versatility.",
      "<b>Speed:</b> the computer can process data very fast, at the rate of <b>millions of instructions per second</b>.",
      "<b>Accuracy:</b> the computer provides a high degree of accuracy. For example, it can accurately give the result of <b>division of any two numbers up to 10 decimal places</b>.",
      "<b>Diligence:</b> when used for a longer period of time, the computer <b>does not get tired or fatigued</b>. It can perform long and complex calculations with the <b>same speed and accuracy from the start till the end</b>.",
      "<b>Storage capability:</b> large volumes of data and information can be stored in the computer and also <b>retrieved whenever required</b>. A <b>limited amount</b> of data can be stored, <b>temporarily, in the primary memory</b>. <b>Secondary storage</b> devices like floppy disk and compact disk can store a <b>large amount of data permanently</b>.",
      "<b>Versatility:</b> the computer is versatile in nature. It can perform <b>different types of tasks with the same ease</b>. At one moment you can use the computer to prepare a letter document and in the next moment you may play music or print a document.",
      "<b>Do not mix the first three:</b> speed is how fast, accuracy is how correct, and diligence is staying fast and correct <b>for a long time</b>."
     ],
     "fig": [
      "ic-traits"
     ],
     "figAt": {
      "ic-traits": 5
     },
     "figH": {
      "ic-traits": "Five characteristics, five small experiments"
     }
    }
   ],
   "cards": [
    [
     "Digital Revolution",
     "An ongoing process of social, political, and economic change brought about by digital technology, such as computers and the Internet."
    ],
    [
     "Information Age",
     "A period in history when information is easy to access and affects many aspects of everyday life, from the economy to politics and social relationships."
    ],
    [
     "Digitization, and its significant advantage",
     "A process of converting text, numbers, sound, photos, and video into data that can be processed by digital devices. Advantage: all of them become a common set of signals that do not require separate devices."
    ],
    [
     "Four phases of the digital revolution",
     "1. Data Processing. 2. Personal Computing. 3. Network Computing. 4. Cloud Computing."
    ],
    [
     "Four names in the evolution of the computer",
     "al-Jazari: first programmable humanoid robots (1206). Ada Lovelace: first computer program. George Boole: Boolean logic. Alan Turing: father of theoretical computer science and artificial intelligence."
    ],
    [
     "Computer (full definition)",
     "An electronic device, operating under the control of instructions stored in its own memory, that can accept data (input), process the data according to specified rules, produce information (output), and store the information for future use."
    ],
    [
     "Four primary operations of a computer",
     "Input: entering data. Processing: performing operations on the data. Output: presenting the results. Storage: saving data, programs or output for future use."
    ],
    [
     "Five functionalities of a computer",
     "1. Takes data as input. 2. Stores the data/instructions in its memory. 3. Processes the data into useful information. 4. Generates the output. 5. Controls all the above four steps."
    ],
    [
     "Microprocessor",
     "An electronic component that can be programmed to perform tasks based on data it receives. It is the CPU of most modern computers."
    ],
    [
     "Memory vs storage",
     "Memory temporarily holds data waiting to be processed, stored, or output. Storage is where data can be left on a permanent basis when it is not immediately needed for processing."
    ],
    [
     "File",
     "A named collection of data that exists on a storage medium, such as a hard disk, CD, DVD, or flash drive."
    ],
    [
     "Computer science",
     "The study of computation and information. It is fundamentally problem-solving: input (details about the problem), then the \"black box\" (computer science), then output (the solution)."
    ],
    [
     "Informatics",
     "The application of methods from the computer and information sciences in other fields of science; also a field in its own right."
    ],
    [
     "Data",
     "Raw, unorganized, unstructured facts and figures (symbols). It can be in the form of text, graphics, audio, or video."
    ],
    [
     "Information",
     "Data that has been processed into a meaningful form (contextualized, categorized, calculated and condensed). It has relevance and purpose and answers who, what, where, and when."
    ],
    [
     "Knowledge",
     "The application of data and information; linked to doing, implies know-how and understanding, and answers \"how\" questions."
    ],
    [
     "PC vs workstation",
     "Both are single-user. PC: small and based on a microprocessor. Workstation: like a PC, but with a more powerful microprocessor and a higher-quality monitor."
    ],
    [
     "Minicomputer vs mainframe (number of users)",
     "Minicomputer: from 10 to hundreds of users simultaneously. Mainframe: many hundreds or thousands of users simultaneously."
    ],
    [
     "Supercomputer",
     "An extremely fast computer that can perform hundreds of millions of instructions per second. The most powerful and most expensive type; used, for example, to control missile guidance systems and satellites."
    ],
    [
     "Six types of computers (LAB 1)",
     "Supercomputers, mainframes, minicomputers (midrange servers), microcomputers (personal computers), mobile devices, embedded computers."
    ],
    [
     "Embedded computer, with examples",
     "A tiny computer embedded into a product, designed to perform specific tasks or functions for that product. Examples: dishwashers, microwaves, coffee makers, televisions, cars."
    ],
    [
     "Five characteristics of a computer",
     "Speed, Accuracy, Diligence, Storage Capability, Versatility."
    ]
   ],
   "qa": [
    [
     "What is a computer?",
     "The term computer is derived from the word compute, that is, to calculate. A computer is an electronic device, operating under the control of instructions stored in its own memory, that can accept data (input), process the data according to specified rules (processing), produce information (output), and store the information for future use (storage). It is programmable: it does whatever the instructions (the program) tell it to do.",
     "Lecture 1 exercises"
    ],
    [
     "What is Computer Science?",
     "Computer science is the study of computation and information. It is fundamentally problem-solving: the process of taking some input (details about our problem) and generating some output (the solution to our problem). The \"black box\" in the middle, between the input and the output, is the computer science.",
     "Lecture 1 exercises"
    ],
    [
     "What's the difference between data and information?",
     "Data: raw, unorganized facts and figures, in the form of text, graphics, audio, or video; on their own they give no further information regarding patterns. Information: data that has been processed into a meaningful form (contextualized, categorized, calculated and condensed); it has relevance and purpose and answers \"who\", \"what\", \"where\", and \"when\" questions. Converting data into information is called information processing. Example: 45, 80, 62 is data; \"the average mark of the three students is 62.3\" is information.",
     "Lecture 1 exercises"
    ],
    [
     "Mention 3 computer science Fields.",
     "Any three of the slide, for example: Algorithms, Databases, and Operating Systems. Others: Programming Concepts & Languages, Data Structures, Computer Architecture, Parallel & Distributed Computation, Data/Digital Communication & Computer Networks, Computer Security & Cryptography, Software Engineering, Human-Computer Interaction, Digital Signal & Image Processing, Computer Graphics, Computer Vision, Robotics, Artificial Intelligence & Machine Learning, Statistics, Linear Algebra, Discrete Math.",
     "Lecture 1 exercises"
    ],
    [
     "Define informatics and mention 5 applied fields for it.",
     "Informatics is the application of methods from the computer and information sciences in other fields of science; it is also a field in its own right. Five applied fields: (1) Psycho-informatics (psychological data). (2) Ecoinformatics (ecology and environmental science). (3) Business Informatics (economics and business administration with information technology and concepts of computer science). (4) Geographic Information Science (capturing, representing, processing and analyzing geographic information). (5) Health informatics (health-related data, information, and knowledge). Also accepted: Engineering Informatics, Astroinformatics, Disaster Informatics, Bioinformatics.",
     "Lecture 1 exercises"
    ],
    [
     "Fill the following table: Mainframes, Minicomputers, Microcomputer (size, used for, operated by, cost, accommodated, users).",
     "Mainframes: large machines; process very large volumes of data; operated by specialists; very expensive (£100,000 upwards); in specific rooms designed for the mainframe; used by large organizations.\nMinicomputers: desk-sized; powerful jobs once only done by mainframes; operated by personnel specifically trained in an application; cost less than a mainframe; in an office environment; used by medium-sized organizations or departments of large companies.\nMicrocomputer: small, with a CPU based on a microprocessor; least powerful but most widely used; operated by anyone requiring modest computing facilities; cheap; usually found in a home; users depend on the type of task (ordinary users).",
     "Sheet 1"
    ],
    [
     "Compare between the types of computers (PC, workstation, minicomputer, mainframe, supercomputer).",
     "PC: a small, single-user computer based on a microprocessor; cheap and the least powerful.\nWorkstation: a powerful single-user computer; like a PC, but with a more powerful microprocessor and a higher-quality monitor.\nMinicomputer: multi-user, from 10 to hundreds of users simultaneously; desk-sized; cheaper than a mainframe; for medium-sized organizations or departments.\nMainframe: powerful multi-user computer, many hundreds or thousands of users simultaneously; very expensive; for large organizations.\nSupercomputer: extremely fast, hundreds of millions of instructions per second; the most powerful and most expensive; missile guidance and satellites.",
     "Lecture question"
    ],
    [
     "Compare the smartphone with the tablet.",
     "Both are mobile devices: handheld, extremely portable, with a touch screen and applications. Smartphone: a powerful mobile phone designed to run a variety of applications in addition to phone service; Internet access (3G or 4G, Wi-Fi) is an important feature. Tablet: has no keyboard or touchpad, the entire screen is touch-sensitive with a virtual keyboard, and it is mostly designed for consuming media (web browsing, videos, e-books, games). The tablet screen is larger, and the smartphone fits in a pocket. ‡",
     "Lecture question"
    ],
    [
     "List and explain the five characteristics of a computer.",
     "(1) Speed: processes data very fast, at the rate of millions of instructions per second. (2) Accuracy: a high degree of accuracy, for example the division of any two numbers up to 10 decimal places. (3) Diligence: does not get tired or fatigued; same speed and accuracy from the start till the end. (4) Storage capability: large volumes of data can be stored and retrieved whenever required; limited and temporary in primary memory, large and permanent in secondary storage. (5) Versatility: performs different types of tasks with the same ease, such as preparing a letter, playing music or printing."
    ],
    [
     "List the four phases of the digital revolution and describe each one briefly.",
     "(1) Data Processing: computers were huge, complex, and expensive devices that existed in big corporations and government agencies. (2) Personal Computing: the personal computing model is presented; computers were not connected to networks, so they were essentially self-contained units. (3) Network Computing: computers became networked; multiple computers could be connected and share the Internet connection. (4) Cloud Computing: provides access to information, applications, communication, and storage over the Internet."
    ],
    [
     "What are the primary operations of a computer system?",
     "1. Input: entering data into the computer.\n2. Processing: performing operations on the data.\n3. Output: presenting the results.\n4. Storage: saving data, programs or output for future use.",
     "Midterm 2021/22"
    ],
    [
     "What are the types of computer systems according to physical size and processing power?",
     "1. Supercomputers\n2. Mainframes\n3. Minicomputers (midrange servers)\n4. Microcomputers (personal computers)\n5. Mobile computers\n6. Embedded computers",
     "Midterm 2021/22"
    ]
   ],
   "quiz": [
    {
     "q": "A computer is a programmable electronic device that accepts data and performs operations on that data.",
     "o": [
      [
       "True",
       "Correct. It matches the definition: a programmable, electronic device that accepts data (input) and performs operations on that data (processing)."
      ],
      [
       "False",
       "The sentence leaves out output and storage, but nothing in it is wrong; every word is in the lecture definition."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "----------- can be in the form of text, graphics, audio, or video.",
     "o": [
      [
       "Data",
       "Correct. The lecture defines data as raw, unorganized facts that can be in the form of text, graphics, audio, or video."
      ],
      [
       "Information",
       "Information is defined by its meaning: data that has been processed into a meaningful form. The list of forms belongs to data."
      ],
      [
       "Knowledge",
       "Knowledge is the application of data and information (know-how); it is not described by text, graphics, audio, or video."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Large Organization often use a computer system to run the company typically it is most likely to be:",
     "o": [
      [
       "Personal Computer",
       "A PC is a small, single-user computer, so it cannot run the work of a whole large organization."
      ],
      [
       "Minicomputer",
       "LAB 1 gives minicomputers to medium-sized organizations or departments of large companies, not to the whole large company."
      ],
      [
       "Mainframe Computer",
       "Correct. A mainframe serves many hundreds or thousands of users and processes very large volumes of data, which is what a large organization needs."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "The main types of computers are ……, ………. and ……..",
     "o": [
      [
       "Hardware, software and data",
       "These are components of a computer system (LAB 1), not types of computers."
      ],
      [
       "Supercomputers, mainframes and microcomputers",
       "Correct. This is the answer of the solved sheet; any of the six types of LAB 1 would fit the blanks."
      ],
      [
       "Input, processing and output",
       "These are operations that every computer performs, whatever its type is."
      ],
      [
       "Tablets, e-book readers and smartphones",
       "These are the three types of mobile devices only, which are one category of the six."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "Which of these is an example of digitization?",
     "o": [
      [
       "Printing a web page on paper",
       "This goes the other way: digital data becomes ink on paper, which a digital device cannot process directly."
      ],
      [
       "Scanning old paper photos into image files",
       "Correct. Photos are converted into data that digital devices can process, which is the definition of digitization."
      ],
      [
       "Sorting paper forms by date in a cabinet",
       "The forms are only rearranged; they stay on paper and nothing is converted into data."
      ],
      [
       "Moving a hard disk from one PC to another",
       "The content of the disk is already digital, so nothing is converted by moving it."
      ]
     ],
     "a": 1
    },
    {
     "q": "Computers were not connected to networks, so they were essentially self-contained units. Which phase of the digital revolution is this?",
     "o": [
      [
       "Personal Computing",
       "Correct. The slide describes the personal computing phase this way: a computer for a person, but with no network."
      ],
      [
       "Network Computing",
       "In this phase computers became networked and shared the Internet connection, which is the opposite of self-contained."
      ],
      [
       "Cloud Computing",
       "Cloud computing depends completely on the network: access to applications and storage is over the Internet."
      ],
      [
       "Data Processing",
       "The slide describes this phase as huge, complex, and expensive devices in big corporations and government agencies."
      ]
     ],
     "a": 0
    },
    {
     "q": "Modern digital computer logic is based on the work of which person?",
     "o": [
      [
       "Alan Turing",
       "Turing is called the father of theoretical computer science and artificial intelligence, not the inventor of this logic."
      ],
      [
       "Ada Lovelace",
       "Lovelace is on the slide as the writer of the world's first computer program."
      ],
      [
       "George Boole",
       "Correct. He invented Boolean logic, the basis of modern digital computer logic."
      ],
      [
       "Ismail al-Jazari",
       "Al-Jazari invented the first programmable humanoid robots in 1206, long before digital logic."
      ]
     ],
     "a": 2
    },
    {
     "q": "A user types 2 and 5, and the computer adds them. Then the number 7 appears on the screen. The appearance of the 7 is which operation?",
     "o": [
      [
       "Input",
       "Input happened earlier, when the user typed the numbers 2 and 5."
      ],
      [
       "Storage",
       "Storage would be saving the 7 for future use; showing it on the screen does not save it."
      ],
      [
       "Processing",
       "Processing is the addition itself (2 + 5 = 7), which took place before the result was shown."
      ],
      [
       "Output",
       "Correct. Output means presenting the results, here displaying 7 on the screen."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which one is NOT among the five functionalities of a computer in the lecture?",
     "o": [
      [
       "Taking data as input",
       "This is the first of the five functions listed, so it is among them."
      ],
      [
       "Connecting to the Internet",
       "Correct. The five are: take input, store, process, generate output, and control. A computer can work without the Internet."
      ],
      [
       "Controlling the other four steps",
       "This is the fifth function, the one that is added to the four primary operations."
      ],
      [
       "Generating the output",
       "This is the fourth of the five functions in the lecture list."
      ]
     ],
     "a": 1
    },
    {
     "q": "You want your report to stay on the computer until next week, and you do not need to process it now. Where should it be kept?",
     "o": [
      [
       "In memory",
       "Memory holds data only temporarily while it waits to be processed, stored, or output."
      ],
      [
       "In the CPU",
       "The CPU is where most processing takes place; it is not a place for keeping files."
      ],
      [
       "In storage",
       "Correct. Storage is where data can be left on a permanent basis when it is not immediately needed for processing."
      ],
      [
       "On the monitor",
       "A monitor only displays information; what it shows is gone when it is turned off."
      ]
     ],
     "a": 2
    },
    {
     "q": "A named collection of data that exists on a hard disk or a flash drive is called a",
     "o": [
      [
       "file",
       "Correct. A file is a named collection of data that exists on a storage medium."
      ],
      [
       "program",
       "A program is a series of instructions that tells the computer how to carry out tasks; the sentence describes data with a name."
      ],
      [
       "memory",
       "Memory is an area of the computer that holds data temporarily; it is a place, not a named collection."
      ],
      [
       "microprocessor",
       "A microprocessor is an electronic component that performs tasks on data; it is hardware."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the \"black box\" picture, the input is the details of our problem and the output is its solution. What is the box?",
     "o": [
      [
       "The storage medium",
       "A storage medium only keeps data; it does not turn a problem into a solution."
      ],
      [
       "The Internet connection",
       "The picture is about problem-solving and has no network in it."
      ],
      [
       "The information age",
       "The information age is a period in history, not something that solves a given problem."
      ],
      [
       "Computer science",
       "Correct. The lecture says the \"black box\" in the middle is the computer science."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which question needs knowledge, not only information, to be answered?",
     "o": [
      [
       "Who got the highest mark in the midterm?",
       "\"Who\" questions are answered by information, that is, by data that has been processed."
      ],
      [
       "When does the final exam start?",
       "\"When\" questions are answered by information; a timetable is enough."
      ],
      [
       "How can a weak student improve before the final?",
       "Correct. \"How\" questions are answered by knowledge, the application of data and information."
      ],
      [
       "Where is the exam room?",
       "\"Where\" questions are in the information list: who, what, where, and when."
      ]
     ],
     "a": 2
    },
    {
     "q": "A team uses information technology to prepare for earthquakes and to organize the response and the recovery. Which field is this?",
     "o": [
      [
       "Ecoinformatics",
       "Ecoinformatics applies computer science in ecology and environmental science; it is not about emergencies."
      ],
      [
       "Disaster informatics",
       "Correct. It studies the use of information and technology in the preparation, mitigation, response, and recovery phases of disasters."
      ],
      [
       "Geographic Information Science",
       "GIScience studies techniques to capture, process, and analyze geographic information; the phases of a disaster are not its subject."
      ],
      [
       "Engineering informatics",
       "Engineering informatics is about designing information structures that facilitate the practice of engineering."
      ]
     ],
     "a": 1
    },
    {
     "q": "A laptop needs special applications, because it cannot run the applications made for PCs.",
     "o": [
      [
       "True",
       "A laptop is itself a personal computer that is easy to carry; the lecture says it runs the same software and applications as PCs."
      ],
      [
       "False",
       "Correct. Laptops run the same software and applications as PCs; the difference is that they are portable."
      ]
     ],
     "a": 1
    },
    {
     "q": "After nine hours of calculations, a computer is still as fast and as exact as in the first minute. Which characteristic is this?",
     "o": [
      [
       "Speed",
       "Speed says only that data is processed very fast; it says nothing about keeping it up for hours."
      ],
      [
       "Accuracy",
       "Accuracy is about correct results, such as a division up to 10 decimal places, not about long working time."
      ],
      [
       "Versatility",
       "Versatility means doing different types of tasks with the same ease; here there is only one type of task."
      ],
      [
       "Diligence",
       "Correct. The computer does not get tired: the same speed and accuracy from the start till the end."
      ]
     ],
     "a": 3
    },
    {
     "q": "The first digital computers were built in the 1950s to calculate payroll.",
     "o": [
      [
       "True",
       "This mixes two dates: in the 1950s computers were marketed for business, but the first digital ones came earlier."
      ],
      [
       "False",
       "Correct. They were built during World War II (1939 to 1945) for breaking codes and calculating missile trajectories."
      ]
     ],
     "a": 1
    },
    {
     "q": "One of the most common types of home computers is the midrange server.",
     "o": [
      [
       "True",
       "Midrange server is another name for the minicomputer, a desk-sized machine of an office environment, not of a home."
      ],
      [
       "False",
       "Correct. The home computer is the microcomputer (personal computer); a midrange server is a minicomputer, used in medium-sized organizations and departments."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 1 exercises"
    },
    {
     "q": "…………. is the operation in which data is entered into the computer.",
     "o": [
      [
       "Input",
       "Correct. Input is entering data into the computer, the first of the four primary operations."
      ],
      [
       "Processing",
       "Processing is performing operations on the data after it has been entered."
      ],
      [
       "Output",
       "Output is the opposite direction: presenting the results to the user."
      ],
      [
       "Storage",
       "Storage is saving data, programs or output for future use."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 1 exercises"
    },
    {
     "q": "Which of the following is a characteristic of a supercomputer?",
     "o": [
      [
       "Low processing power",
       "It is the opposite: the supercomputer is the most powerful and most expensive type (L1, Supercomputers)."
      ],
      [
       "High processing power",
       "Correct. A supercomputer is an extremely fast computer that can perform hundreds of millions of instructions per second; it is used where extraordinary speed is required (L1, Computer classification)."
      ],
      [
       "Limited storage capacity",
       "It handles huge problems, so its storage is very large, not limited (L1, Computer classification). ‡"
      ],
      [
       "Single-user system",
       "Single-user is how the lecture describes the PC and the workstation (L1, Computer classification)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "An electronic tool that allows information to be input, processed, and output is called....",
     "o": [
      [
       "Operating system",
       "An operating system controls and manages the hardware and the running programs; that is a different job (L7, Operating systems)."
      ],
      [
       "Motherboard",
       "The motherboard is the main circuit board that the parts plug into; it does not do the processing itself (L2, Sheet 4)."
      ],
      [
       "Computer",
       "Correct. A computer is an electronic device that accepts data (input), processes it, produces information (output) and stores it (L1, What is the computer?)."
      ],
      [
       "CPU",
       "The CPU does the processing only; input and output are done by other units (L2, Computer units)."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "Multi-user computer capable of supporting hundreds of thousands of users simultaneously.",
     "o": [
      [
       "PC",
       "A PC is a small, single-user computer based on a microprocessor (L1, Computer classification)."
      ],
      [
       "Workstation",
       "A workstation is a powerful computer but for a single user (L1, Computer classification)."
      ],
      [
       "Super Computers",
       "A supercomputer is described by its extreme speed, not by its number of users (L1, Computer classification)."
      ],
      [
       "Mainframe",
       "Correct. Mainframe: a powerful multi-user computer capable of supporting many hundreds or thousands of users simultaneously (L1, Computer classification). The paper writes \"hundreds of thousands\", which is a slip from the slide's \"hundreds or thousands\"."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": ".......... is an electronic device, operating under the control of instructions stored in its own memory",
     "o": [
      [
       "Memory",
       "Memory is a part of the computer; the sentence says the device has its own memory (L1, What is the computer?)."
      ],
      [
       "Computer",
       "Correct. A computer is an electronic device, operating under the control of instructions stored in its own memory (L1, Definition of a computer)."
      ],
      [
       "Software",
       "Software means programs, instructions and data, not a physical part (L2, Software)."
      ],
      [
       "Network",
       "A network is a set of devices connected by communication links, not one device (L6, Networks)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24"
    },
    {
     "q": "Multi-user computer capable of supporting from 10 to hundreds of users simultaneously.",
     "o": [
      [
       "PC",
       "A PC is a small, single-user computer based on a microprocessor (L1, Computer classification)."
      ],
      [
       "Workstation",
       "A workstation is a powerful computer but for a single user (L1, Computer classification)."
      ],
      [
       "Mini Computer",
       "Correct. Minicomputer: multi-user computer capable of supporting from 10 to hundreds of users simultaneously (L1, Computer classification)."
      ],
      [
       "Mainframe",
       "A mainframe is a powerful multi-user computer for many hundreds or thousands of users (L1, Computer classification)."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24"
    },
    {
     "q": "Powerful multi-user computer capable of supporting many hundreds or thousands of users simultaneously.",
     "o": [
      [
       "PC",
       "A PC is a small, single-user computer based on a microprocessor (L1, Computer classification)."
      ],
      [
       "Workstation",
       "A workstation is a powerful computer but for a single user (L1, Computer classification)."
      ],
      [
       "Mini Computer",
       "A minicomputer is multi-user and supports from 10 to hundreds of users simultaneously (L1, Computer classification)."
      ],
      [
       "Mainframe",
       "Correct. Mainframe: powerful multi-user computer capable of supporting many hundreds or thousands of users simultaneously (L1, Computer classification)."
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24"
    },
    {
     "q": "Powerful, single-user computer, but it has a more powerful microprocessor and a higher-quality monitor",
     "o": [
      [
       "PC",
       "The workstation is like a PC but stronger; the words \"more powerful\" and \"higher-quality\" compare it with the PC (L1, Computer classification)."
      ],
      [
       "Workstation",
       "Correct. Workstation: a powerful, single-user computer; it is like a personal computer, but it has a more powerful microprocessor and a higher-quality monitor (L1, Computer classification)."
      ],
      [
       "Mini Computer",
       "A minicomputer is multi-user and supports from 10 to hundreds of users simultaneously (L1, Computer classification)."
      ],
      [
       "Mainframe",
       "A mainframe is a powerful multi-user computer for many hundreds or thousands of users (L1, Computer classification)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24"
    },
    {
     "q": "........... Used for the applications that requires extraordinary speed, and processing capabilities such as, controlling missile guidance systems and satellites.",
     "o": [
      [
       "Supercomputers",
       "Correct. This is the \"Used for\" line of supercomputers in the lab (L1, Supercomputers)."
      ],
      [
       "Mainframes",
       "Mainframes process very large volumes of data for many people at the same time (L1, Mainframes)."
      ],
      [
       "Minicomputers",
       "Minicomputers are desk-sized, for medium-sized organizations or departments (L1, Minicomputers)."
      ],
      [
       "Microcomputers",
       "Microcomputers are the least powerful but the most widely used type (L1, Microcomputers)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "In a computer, most processing takes place in",
     "o": [
      [
       "CPU",
       "Correct. In a computer, most processing takes place in a component called the Central Processing Unit or CPU. This is the exact sentence of the lecture (L1, Computer basics)."
      ],
      [
       "RAM",
       "RAM only holds the data temporarily while it waits to be processed (L1, Computer basics; L2, Primary memory)."
      ],
      [
       "motherboard",
       "The motherboard is the main circuit board that the parts plug into; it does not do the processing itself (L2, Sheet 4)."
      ],
      [
       "Memory",
       "Memory temporarily holds data waiting to be processed, stored, or output (L1, Computer basics)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 2,
   "title": "Hardware, CPU, Memory and Storage Units",
   "notes": [
    {
     "h": "Computer components: hardware and software",
     "pts": [
      "The computer components are two: <b>hardware</b> and <b>software</b>.",
      "<b>Hardware</b>: the collection of <b>physical elements</b> (\"tangible objects\") that constitutes a computer system: the actual machinery, wires, transistors and circuits, etc. The lab says it shorter: hardware is the <b>physical parts</b> of a computer.",
      "<b>Software</b>: computer <b>programs</b>, that is <b>instructions and data</b>. A <b>program</b> is a set of instructions written to tell a computer what to do; <b>programmers</b> are the computer professionals whose job it is to write the programs that computers use.",
      "The hardware figure of the lecture numbers seven parts: (1) monitor, (2) modem, (3) system unit, (4) mouse, (5) speaker, (6) printer, (7) keyboard.",
      "LAB 1 looks at the whole <b>computer system</b> and gives <b>five basic components</b>: (1) <b>Hardware</b>: processes data by executing instructions, provides input and output. (2) <b>Software</b>: instructions executed by the system. (3) <b>Data</b>: fundamental representation of facts and observations. (4) <b>Communications</b>: sharing data and processing among different systems. (5) <b>People ware</b>: software engineers, programmers, users, computer professionals, system analysts, etc.",
      "Do not mix the two lists: \"<b>computer components</b>\" = 2 (hardware, software); \"<b>basic components of a computer system</b>\" = 5 (hardware, software, data, communications, people ware).",
      "Difference in one line: you can touch hardware, you cannot touch software; the hardware does the work and the software tells it what to do. ‡",
      "<b>Tree figure of the lab</b>: the computer system has hardware, software, data/information, communication and people. Under hardware: input, output, processing, storage, communication. Under software: system, application."
     ],
     "fig": [
      "ic-desk"
     ],
     "figAt": {
      "ic-desk": 3
     },
     "figH": {
      "ic-desk": "The seven numbered parts of the hardware figure"
     }
    },
    {
     "h": "The five computer units",
     "pts": [
      "The <b>computer units</b> are: (1) <b>Input</b> unit, (2) <b>Central processing</b> unit, (3) <b>Primary memory</b> unit, (4) <b>Secondary storage</b> unit, (5) <b>Output</b> unit.",
      "<b>Block diagram of the lecture</b>: the CPU box holds the <b>ALU</b> and the <b>control</b> unit. Input goes into the control unit, output comes out of it. The control unit exchanges data in both directions with the ALU, the memory and the secondary storage.",
      "<b>Block diagram of the lab</b>: input → process → output, with storage connected to the process in both directions, and a <b>feedback</b> arrow from the output back to the input.",
      "The lab lists the <b>main hardware components</b> as: (1) input/output devices, (2) storage devices, (3) CPU, (4) memory: <i>short-term storage for CPU calculations</i>. The older lab version adds (5) communication devices.",
      "<b>Typical personal computer system</b> (lab figure, 16 parts): scanner, CPU (microprocessor), memory (RAM), expansion cards (graphics cards, etc.), power supply, optical disc drive, storage (hard disk or SSD), motherboard, speakers, monitor, system software, application software, keyboard, mouse, external hard disk, printer.",
      "The exam question \"hardware components, a sentence about each\" is answered with these five units, not with a list of devices."
     ],
     "fig": [
      "ic-units"
     ],
     "figAt": {
      "ic-units": 1
     },
     "figH": {
      "ic-units": "The block diagram: who talks to whom"
     }
    },
    {
     "h": "Input devices",
     "pts": [
      "<b>Input device</b>: any <b>peripheral</b> (piece of computer hardware equipment) used to <b>provide data and control signals</b> to an information processing system such as a computer or other information appliance.",
      "Input devices <b>translate</b> data from a form that <b>humans understand</b> to one that the <b>computer can work with</b>. The most common are the <b>keyboard</b> and the <b>mouse</b>.",
      "Note of the slide: the most commonly used keyboard is the <b>QWERTY</b> keyboard, and the standard keyboard generally has <b>104 keys</b>.",
      "The table above groups all the devices named on the slides (the groups are ours). The microphone is <b>input</b>; the speaker and the monitor are <b>output</b>.",
      "<b>Barcode</b>: UPC (Universal Product Code) is one of the common types of barcode, with Code 39 and POSTNET (Book, Ch. 4); the barcode reader reads it.",
      "<b>Software that works with input</b>: <b>speech recognition</b> turns spoken words into commands or text, so you dictate instead of typing. <b>OCR</b> (optical character recognition) turns a scanned page into editable text. <b>Speech synthesis</b> is the opposite direction: the computer speaks, so it is output. ‡"
     ],
     "table": [
      [
       "Group",
       "Devices in the lecture"
      ],
      [
       "Keys",
       "Keyboard, numeric keypad, MIDI keyboard"
      ],
      [
       "Pointing and playing",
       "Mouse (pointing device), touchpads, trackballs, joystick, gamepad, remote control"
      ],
      [
       "Touch and pen",
       "Touch screen, graphics tablets, pen input, light pens, electronic whiteboard"
      ],
      [
       "Sound",
       "Microphone"
      ],
      [
       "Picture and video",
       "Scanner, webcam, cameras, digital camera, video capture hardware"
      ],
      [
       "Codes",
       "Barcode reader"
      ]
     ]
    },
    {
     "h": "CPU: ALU, control unit and registers",
     "pts": [
      "<b>CPU</b> (Central Processing Unit): known as <b>microprocessor</b> or <b>processor</b>. It is <b>responsible for all functions and processes</b>. It <b>interprets and carries out the basic instructions that operate a computer</b>. It is called the <b>brain</b> of the computer. ‡",
      "The CPU is comprised of <b>three main parts</b> (lecture): (1) <b>ALU</b>, (2) <b>Control Unit (CU)</b>, (3) <b>Registers</b>.",
      "<b>ALU</b> (Arithmetic Logic Unit): executes <b>all arithmetic and logical operations</b>. Arithmetic: addition, subtraction, multiplication, division. Logical: <b>comparing</b> numbers, letters or special characters. In the lab's words: performs arithmetic and <b>Boolean logical</b> calculations.",
      "<b>Control Unit (CU)</b>: <b>controls and co-ordinates computer components</b>. In the lab's words: controls the processing of instructions and the movement of data within the CPU. It makes sure everything happens at the right time and tells the ALU and registers what to do.",
      "<b>Steps of the control unit</b>: (1) read the code for the next instruction to be executed; (2) increment the <b>program counter</b> so it points to the next instruction; (3) read whatever data the instruction requires from cells in memory; (4) provide the necessary data to an ALU or register; (5) if the instruction requires an ALU or specialized hardware to complete, instruct the hardware to perform the requested operation.",
      "<b>Registers</b>: store the <b>data that is to be executed next</b>, a \"<b>very fast storage area</b>\". They are <b>high-speed memory built into the CPU</b>, used by the CPU. A register may hold an <b>instruction</b>, a <b>storage address</b>, or any kind of <b>data</b> (such as a bit sequence or individual characters).",
      "<b>The sources list different parts.</b> Lecture: ALU, CU, registers. Newer LAB 1: ALU, CU, registers, cache memory. Older LAB 1: ALU, CU, interface unit, bus; so the key of Sheet 1 answers \"main units of CPU\" with <b>ALU, CU and interface unit</b>. In an exam write the lecture's three, and add the interface unit and the cache if there is room.",
      "<b>Trap of Sheet 1</b>: \"The processing device that performs <b>calculations and comparisons</b> is the CPU\" is keyed <b>False</b>, because the exact part is the <b>ALU</b>. The ALU is inside the CPU, so the sentence is loose; when the ALU is offered, choose it.",
      "Other units named in the exams: <b>FPU</b> (floating point unit) works beside the ALU on numbers with fractions ‡; <b>decode unit</b> translates instructions into a form the control unit can understand; <b>prefetch unit</b> gets the next instructions ahead of time. All of them are in the table \"Inside one CPU core\" near the end of this lecture."
     ]
    },
    {
     "h": "Inside the system unit: motherboard, chips, buses, ports and cache",
     "pts": [
      "The table is Sheet 4 (CPU and Memory) in its own words. Learn the pair <b>system bus = CPU and memory</b>, <b>expansion bus = CPU and peripheral devices</b>: the sheets swap them twice to make a False sentence.",
      "The other definitions of the table: the <b>motherboard</b> is the main board that carries the parts; the <b>chip</b> is the small semi-conducting piece with the circuits on it; expansion cards (e.g. graphics cards) go into an <b>expansion slot</b>; outside devices plug into a <b>port</b>.",
      "A <b>bus</b> is a pathway, on the motherboard or inside the CPU, along which <b>bits</b> can be transferred.",
      "<b>Interface unit</b> (bus interface unit): <b>moves instructions and data between the CPU and other hardware components</b>. Do not confuse it with the CU, which moves data <b>within</b> the CPU.",
      "<b>External hardware</b> is located <b>outside</b> the system unit and plugs into connectors called <b>ports</b> on the exterior of the system unit.",
      "<b>Cache memory</b> (lab): a chip-based computer component that makes retrieving data from the computer's memory <b>more efficient</b>. It is volatile, so it stores data only temporarily ‡. The exam papers misspell it \"Cash memory\".",
      "<b>Order of speed</b>, fastest first: registers, cache, RAM, hard disk. ‡",
      "<b>Key error in Sheet 4 Q4.1</b>: \"small piece of semi-conducting material on which integrated circuits are etched\" (CD / Cache / Processor) is keyed Cache, but the term is <b>chip</b>, as in Q3.1 of the same sheet and in the final 2022/23. ‡"
     ],
     "table": [
      [
       "Term",
       "Meaning"
      ],
      [
       "Motherboard",
       "The main circuit board inside the system unit"
      ],
      [
       "Chip",
       "A small piece of semi-conducting material on which integrated circuits are etched"
      ],
      [
       "Bus",
       "A bundle of wires that carry signals and power between different components"
      ],
      [
       "System bus",
       "Moves data back and forth between the CPU and memory"
      ],
      [
       "Expansion buses",
       "Connect the CPU to peripheral (typically input and output) devices"
      ],
      [
       "Expansion slot",
       "A location on the motherboard into which expansion cards are inserted"
      ],
      [
       "Port",
       "A connector on the exterior of the system unit to which a device may be attached"
      ],
      [
       "Cache memory",
       "A special group of very fast memory chips located on or close to the CPU"
      ]
     ],
     "fig": [
      "ic-buses"
     ],
     "figAt": {
      "ic-buses": 0
     },
     "figH": {
      "ic-buses": "Two buses, one exam trap"
     }
    },
    {
     "h": "The machine cycle",
     "pts": [
      "<b>Machine cycle</b>: the series of operations involved in the execution of a <b>single machine level instruction</b>.",
      "(1) <b>Fetch</b>: the program instruction is fetched.",
      "(2) <b>Decode</b>: the instructions are decoded so the control unit, ALU and FPU can understand them.",
      "(3) <b>Execute</b>: the instructions are carried out.",
      "(4) <b>Store</b>: the original data or the result from the ALU or FPU execution is stored either in the CPU's <b>registers</b> or in <b>memory</b>, depending on the instruction.",
      "<b>Example</b> ‡: the instruction \"add 5 and 7\". Fetch: the CPU gets the instruction from memory. Decode: the control unit finds out it is an addition. Execute: the ALU calculates 5 + 7 = 12. Store: 12 is put in a register or in memory.",
      "<b>Pipelining</b>: a new instruction starts its first step before the previous one has finished, so <b>multiple instructions are processed simultaneously</b>, each in a different step."
     ],
     "formula": [
      "Fetch -> Decode -> Execute -> Store"
     ],
     "fig": [
      "ic-cycle",
      "ic-pipeline"
     ],
     "figAt": {
      "ic-cycle": 5,
      "ic-pipeline": 6
     },
     "figH": {
      "ic-cycle": "One instruction through the four steps",
      "ic-pipeline": "Pipelining: 3 instructions, 12 steps or 6?"
     }
    },
    {
     "h": "Primary memory: RAM and ROM",
     "pts": [
      "<b>Primary memory</b> is <b>RAM</b> and <b>ROM</b>. Computer memory is also called <b>primary storage</b> or <b>working storage</b>. It consists of <b>bits</b>, each holding 0 or 1 (8 bits = 1 byte), and it holds both the <b>instructions and the data</b> of a computer program (the <b>stored program concept</b>).",
      "<b>RAM</b> (Random Access Memory): a memory scheme within the computer system responsible for storing data on a <b>temporary basis</b>, so that it can be <b>promptly accessed by the processor as and when needed</b>.",
      "RAM is <b>volatile</b> in nature: the data is erased once the power supply is turned off.",
      "It stores data randomly and the processor accesses it randomly. It is called \"<b>random access</b>\" because you can access <b>any memory cell directly</b> if you know the <b>row and column</b> that intersect at that cell.",
      "<b>ROM</b> (Read Only Memory): a <b>permanent</b> form of storage. It stays active whether its power supply is on or off, and ROM devices <b>do not allow the data stored on them to be modified</b>. Sheet 4: ROM is <b>nonvolatile chips located on the motherboard</b> into which data or programs have been permanently stored.",
      "<b>Volatile</b> = the content is lost when the power is removed (RAM; also cache ‡). <b>Non-volatile</b> = the content is retained (ROM, flash memory, hard disk, optical disk).",
      "<b>SRAM vs DRAM</b> (asked in the final 2024/25, not in the slides or the course book): both are volatile RAM. <b>SRAM</b> (static): a bit is kept in a flip-flop, <b>no refresh</b>, faster, more expensive, more space per bit, used for <b>cache</b>. <b>DRAM</b> (dynamic): a bit is a charge in a capacitor, <b>must be refreshed</b>, slower, cheaper, denser, used for <b>main memory</b>. ‡"
     ],
     "table": [
      [
       "",
       "RAM",
       "ROM"
      ],
      [
       "Name",
       "Random Access Memory",
       "Read Only Memory"
      ],
      [
       "Storage",
       "Temporary",
       "Permanent"
      ],
      [
       "Power off",
       "Volatile: data is erased",
       "Non-volatile: data remains"
      ],
      [
       "Changing data",
       "Read and write ‡",
       "Data stored on it cannot be modified"
      ],
      [
       "Holds",
       "The data and programs you are working with now",
       "Things that do not change, like the BIOS of the motherboard"
      ]
     ]
    },
    {
     "h": "Secondary memory: hard disk, optical disk and flash disk",
     "pts": [
      "<b>Secondary memory</b>: stores data and programs <b>permanently</b>; they are <b>retained after the power is turned off</b>. Main examples: (1) hard disk, (2) optical disk, (3) flash memory.",
      "Figure \"<b>Types of computer memory</b>\": primary memory: RAM, ROM. Secondary memory: punching device, magnetic tape, floppy disk, optical disk, hard drive, flash disk.",
      "<b>Hard disk</b> (disk drive, HDD): stores and provides relatively <b>quick access to large amounts of data</b>. It stores data on an <b>electromagnetically charged surface</b> or set of surfaces (magnetic, no laser).",
      "<b>Optical disc drive</b> (ODD): a disk drive that uses <b>laser light</b> to store data. Three main types of optical media: <b>CD, DVD, Blu-ray disc</b>.",
      "The DVD number to write is the slide's 8.4 GB; the course book writes 4.7 GB for a single-sided DVD and 8.5 GB for a double-sided one (Ch. 3).",
      "<b>Flash disk</b>: a storage module made of <b>flash memory chips</b>. It has <b>no mechanical platters or access arms</b>, but the term \"disk\" is used because the data are accessed as if they were on a hard drive. The disk storage structure is <b>emulated</b>.",
      "<b>SSD</b> (solid state drive): also stores data electronically on flash chips, with no moving parts. <b>Hybrid hard drive</b>: magnetic hard disks + <b>flash memory</b> (not optical discs). ‡",
      "<b>Cluster</b>: a disk is divided into sectors, and sectors are grouped into clusters. The <b>smallest space a file can take is one cluster</b>."
     ],
     "table": [
      [
       "Optical media",
       "Full name (slide)",
       "Capacity (slide)"
      ],
      [
       "CD",
       "Compact Disk",
       "up to 700 MB"
      ],
      [
       "DVD",
       "Digital Video Disk",
       "up to 8.4 GB"
      ],
      [
       "Blu-ray disc",
       "Blu-ray disc",
       "up to 50 GB"
      ]
     ],
     "fig": [
      "ic-discs"
     ],
     "figAt": {
      "ic-discs": 4
     },
     "figH": {
      "ic-discs": "Which disc can hold your file?"
     }
    },
    {
     "h": "RAM vs hard disk",
     "pts": [
      "This is Table 2 of the lecture: RAM as <b>main memory</b> against the hard disk as <b>secondary memory</b>.",
      "The picture to remember: RAM is your <b>desk</b> (only the work of now), the hard disk is the <b>file cabinet</b> (everything, for long).",
      "When you open a program, the <b>original stays on the hard disk</b> and a <b>temporary copy is loaded into RAM</b>. That is why unsaved work is lost if the power goes off.",
      "<b>Load</b> (LAB 1): to transfer from a <b>storage device to memory</b>. Sheet 1 Q2.9 says \"from a storage device to <b>hardware</b>\" and its key marks it True; by the lab's own definition the exact word is <b>memory</b>.",
      "The slide writes that RAM \"consists of chips (microprocessors)\". RAM is made of <b>memory chips</b>; the microprocessor is the CPU. ‡"
     ],
     "table": [
      [
       "RAM",
       "Hard disk (hard drive)"
      ],
      [
       "Memory",
       "Storage"
      ],
      [
       "Smaller amount (typically 500 MB - 6 GB)",
       "Much larger amount (typically 80 GB to 1000 GB)"
      ],
      [
       "Temporary storage of files and programs",
       "Permanent storage of files and programs"
      ],
      [
       "A little like your real desktop: has only your current work on it (which could be ruined by a spill of Coke or coffee!)",
       "Like a file cabinet: has long-term storage of work (it's safe from spills!)"
      ],
      [
       "Contents disappear when you turn off power to the computer",
       "Contents remain when you turn off the power (they don't disappear unless you purposely delete them)"
      ],
      [
       "Contents disappear when the computer crashes",
       "Contents remain when the computer crashes"
      ],
      [
       "Consists of chips",
       "Consists of hard disks (platters)"
      ],
      [
       "When you want to use a program, a temporary copy is put into RAM and that's the copy you use",
       "Holds the original copy of the program permanently"
      ]
     ],
     "fig": [
      "ic-power"
     ],
     "figAt": {
      "ic-power": 2
     },
     "figH": {
      "ic-power": "Cut the power: what is left?"
     }
    },
    {
     "h": "Output devices",
     "pts": [
      "<b>Output device</b>: any piece of computer hardware equipment used to <b>communicate the results of data processing</b> carried out by an information processing system (such as a computer).",
      "It converts the <b>electronically generated information into human-readable form</b> (the opposite of input devices).",
      "<b>Examples</b>: monitor, printers (all types), plotters, projector, LCD projection panels, Computer Output Microfilm (COM), speaker(s). The figure shows: CRT monitor, TFT monitor, laser printer, inkjet printer, dot matrix printer, speakers, plotters, multimedia projectors.",
      "<b>1. Monitor</b>: <b>LCD</b> (liquid crystal display) is the most familiar these days; <b>CRT</b> (cathode ray tube) is the other type shown.",
      "<b>2. Printer</b>: transfers data from a computer <b>onto paper</b>. Types: (1) <b>laser</b> printer, (2) <b>ink jet</b> printer, (3) <b>dot matrix</b> printer.",
      "A laser printer normally gives a <b>better image</b> than an ink-jet printer and prints faster."
     ]
    },
    {
     "h": "System software and application software",
     "pts": [
      "<b>Software</b>: a generic term for <b>organized collections of computer data and instructions</b>, often broken into two major categories: (1) <b>system</b> software, (2) <b>application</b> software.",
      "<b>System software</b>: known as <b>operating system</b>; responsible for <b>controlling, integrating and managing the individual hardware components</b> of a computer system. It takes control of the PC on start up and then plays a central role in all interactions with it. Examples: Microsoft Windows, Linux, Unix, Mac OSX, DOS.",
      "<b>Application software</b>: used to accomplish <b>specific tasks other than just running the computer system</b>.",
      "Application software <b>may consist of</b>: (1) a <b>single program</b>, such as an image viewer; (2) a small collection of programs, a <b>software package</b>, that work closely together to accomplish a task, such as a spreadsheet or text processing system; (3) a larger collection, a <b>software suite</b>, of related but independent programs and packages that have a <b>common user interface or shared data format</b>, such as Microsoft Office.",
      "From Table 3: users always <b>interact</b> with application software; system software works in the <b>background</b>. An application <b>cannot run without</b> system software, but system software <b>can run independently</b>.",
      "The \"Introduction\" cell of the slide for system software describes software in general (\"a general term primarily used for digitally stored data such as computer programs...\"). The table here uses the definition of the system software slide instead. ‡"
     ],
     "table": [
      [
       "",
       "Application software",
       "System software"
      ],
      [
       "Introduction",
       "Also known as an application or an \"app\": computer software designed to help the user to perform specific tasks",
       "Known as the operating system: controls, integrates and manages the individual hardware components"
      ],
      [
       "Examples",
       "Opera (web browser), Microsoft Word (word processing), Microsoft Excel (spreadsheet), MySQL (database), Microsoft PowerPoint (presentation), Adobe Photoshop (graphics)",
       "Microsoft Windows, Linux, Unix, Mac OSX, DOS"
      ],
      [
       "Interaction",
       "Users always interact with application software while doing different activities",
       "Generally, users do not interact with system software as it works in the background"
      ],
      [
       "Dependency",
       "Cannot run without the presence of the system software",
       "Can run independently of the application software"
      ]
     ]
    },
    {
     "h": "Storage units and size examples",
     "pts": [
      "The <b>bit</b> is the smallest unit (0 or 1). <b>8 bits = 1 byte</b>. From the byte up, each unit is <b>1024</b> (2<sup>10</sup>) times the one before it. GB is about 1 billion <b>bytes</b>, not bits.",
      "<b>Method</b>: going to a <b>smaller</b> unit, <b>multiply</b> by 1024 for each step (and by 8 for the last step, bytes to bits). Going to a <b>bigger</b> unit, <b>divide</b>.",
      "<b>Example A</b>: 10 B = 10 × 8 = <b>80 bits</b>.",
      "<b>Example B</b>: 3 MB in bits: 3 × 1024 = 3072 KB; 3072 × 1024 = 3145728 B; 3145728 × 8 = <b>25165824 bits</b>.",
      "<b>Size examples</b>: 1 bit: the answer to a yes/no question. 1 byte: a number from 0 to 255. 90 bytes: a typical line of text from a book. 4 KB: about one page of text. 120 KB: the text of a typical pocket book. 3 MB: a three minute song (128k bitrate). 650-900 MB: a CD-ROM. 1 GB: 114 minutes of uncompressed CD-quality audio at 1.4 Mbit/s. 8-16 GB: a normal flash drive.",
      "The slide's \"114 minutes\" does not fit its own rate: 1 GB at 1.4 Mbit/s is 2<sup>30</sup> × 8 / 1400000 = about 6136 seconds, or <b>about 102 minutes</b>. Know the slide's number for a definition question, the method for a calculation. ‡",
      "KB with a capital B is kilo<b>byte</b>; Kb with a small b is kilo<b>bit</b>. ‡"
     ],
     "table": [
      [
       "Unit",
       "Symbol",
       "Equals"
      ],
      [
       "Bit",
       "BIT",
       "0 or 1"
      ],
      [
       "Byte",
       "B",
       "8 bits"
      ],
      [
       "Kilobyte",
       "KB",
       "1024 bytes"
      ],
      [
       "Megabyte",
       "MB",
       "1024 kilobytes"
      ],
      [
       "Gigabyte",
       "GB",
       "1024 megabytes"
      ],
      [
       "Terabyte",
       "TB",
       "1024 gigabytes"
      ]
     ],
     "formula": [
      "1 KB = 1024 B = 8192 bits",
      "1 MB = 1024 KB = 1048576 B",
      "1 GB = 1024 MB = 1048576 KB",
      "1 TB = 1024 GB = 1048576 MB"
     ],
     "fig": [
      "ic-convert"
     ],
     "figAt": {
      "ic-convert": 3
     },
     "figH": {
      "ic-convert": "Unit converter with the steps"
     }
    },
    {
     "h": "CPU speed and what decides the performance",
     "pts": [
      "The speed of the CPU is measured in a unit called <b>Hertz (Hz)</b>. <b>1 Hz = 1 cycle per second</b>. The speed of the CPU is known as <b>computer speed</b>. CPU clock speed is given in <b>MHz</b> or <b>GHz</b>.",
      "<b>Slide error</b>: the slide writes \"1 MHz = 1 million cycles per second or <b>1000 Hz</b>\". One million cycles per second is <b>1,000,000 Hz</b> (1000 kHz). The GHz line is right: 1 GHz = 1000 MHz. ‡",
      "Speed units go by <b>1000</b>, storage units go by <b>1024</b>. Example: 2.5 GHz = 2500 MHz = 2,500,000,000 cycles per second.",
      "<b>System clock</b>: a timing mechanism within the computer system that <b>synchronizes the computer's operations</b>.",
      "<b>Word size</b>: the amount of data that a CPU can manipulate <b>at one time</b>; typically <b>32 or 64 bits</b>.",
      "<b>Factors of the performance of a microprocessor</b> (final 2024/25): the course book lists six (Ch. 2): (1) CPU clock speed, (2) CPU architecture, (3) memory, (4) word size, (5) cache memory, (6) bus width and bus speed. The printed solution of Midterm 2021/22 gives clock, word size, cache and bus.",
      "<b>How to improve performance</b> (Sheet 4): optimize software and algorithms, increase memory and storage. To make computers <b>faster and better</b>: upgrade hardware and implement new technologies such as AI.",
      "<b>Heat</b>: modern CPUs get very hot, so they need a heat sink with a fan or water cooling."
     ],
     "table": [
      [
       "Unit",
       "Cycles per second",
       "Equals"
      ],
      [
       "1 Hz",
       "1",
       "1 cycle per second"
      ],
      [
       "1 MHz",
       "1 million",
       "1000000 Hz (1000 kHz) ‡"
      ],
      [
       "1 GHz",
       "1 billion",
       "1000 MHz"
      ]
     ]
    },
    {
     "h": "How data is represented, and future trends",
     "pts": [
      "Computers represent <b>data and programs using binary code, 0s and 1s</b>, through a variety of binary-based coding schemes. Data can be in the form of <b>text, graphics, audio or video</b>.",
      "<b>Text data</b> can be represented as <b>ASCII</b>, <b>EBCDIC</b> or <b>Unicode</b>.",
      "<b>ASCII</b>: 7 bits, 2<sup>7</sup> = <b>128</b> characters (6 bits would give only 64). <b>EBCDIC</b>: 8 bits, made for IBM mainframes. <b>Unicode</b>: the newer code, a universal coding standard designed to represent text-based data written in any language (Book, Ch. 2). The numbers of bits of ASCII and EBCDIC are from outside the book ‡.",
      "<b>Graphics data</b> are often stored as a <b>bitmap</b>: a grid of hundreds of thousands of dots, called <b>pixels</b>. (AVI is a video format and MP3 is an audio format ‡.)",
      "<b>Future trends of computers</b> (Sheet 4 Q1): (1) <b>Nanotechnology</b> (\"nanotech\"): the study of manipulating matter on an <b>atomic and molecular scale</b>; it deals with materials, devices or other structures with at least one dimension sized from <b>1 to 100 nanometers</b>.",
      "(2) <b>Optical computer</b>: a computer that uses <b>light</b>, such as laser beams or infrared beams, to perform digital computations. <b>Opto-electronic</b> computers use both optical and electronic components.",
      "(3) <b>3D chips</b>: <b>layer transistors</b> to cut down on the surface area required."
     ],
     "fig": [
      "ic-bitmap"
     ],
     "figAt": {
      "ic-bitmap": 3
     },
     "figH": {
      "ic-bitmap": "Draw a bitmap, read its bits"
     }
    },
    {
     "h": "Inside one CPU core, and what the system unit holds (course book)",
     "pts": [
      "The course textbook is the lecture notes of Prof. Gadallah. Its Chapter 2 names seven parts inside a CPU core. The exam sentences about the CPU come from this table word for word.",
      "<b>CPU:</b> circuitry and components packaged together on a chip which is plugged directly into the motherboard. It does the vast majority of processing for a computer. It can have <b>multiple cores</b>: two cores = dual-core, four cores = quad-core.",
      "<b>System unit:</b> the main case of a computer. It houses the processing hardware, the disk drives, memory, the power supply and cooling fans.",
      "<b>Circuit board:</b> a thin board containing chips. <b>Motherboard (system board):</b> the main circuit board inside the system unit. <b>Expansion card</b> (also add-in board, interface card, adapter board): a circuit board that goes into an expansion slot to add functionality or attach a peripheral device.",
      "<b>Buses by name:</b> PCI and PCI Express (very common), AGP, HyperTransport, USB (very common), FireWire/IEEE 1394 (video cameras), CardBus (portable PCs). One USB port can connect many devices through a <b>hub</b>: that is the answer when you have three USB devices and only two ports.",
      "<b>Ports by name:</b> serial, parallel, network, keyboard, mouse, monitor, modem, phone, SCSI, MIDI, IrDA, game, USB, FireWire.",
      "<b>Clock ticks (book):</b> many PC system clocks run at 200 MHz and other devices run at a multiple or fraction of it. A 2 GHz CPU \"ticks\" 2000 / 200 = <b>10 times</b> during each system clock tick.",
      "<b>ROM</b> in the book: <b>non-erasable</b> chips on the motherboard into which data or programs have been permanently stored. <b>Flash memory:</b> nonvolatile memory that can be erased and reprogrammed."
     ],
     "table": [
      [
       "Part",
       "What it does (Book, Ch. 2)"
      ],
      [
       "Control unit",
       "Makes sure everything happens at the right time; instructs the ALU, FPU and registers what to do, based on instructions from the decode unit"
      ],
      [
       "Prefetch unit",
       "Requests instructions and data from cache or RAM ahead of time, in the proper order, so the other components do not have to wait"
      ],
      [
       "Decode unit",
       "Takes the instructions from the prefetch unit and translates them into a form that the control unit can understand"
      ],
      [
       "ALU and FPU",
       "Perform the arithmetic and logical operations, as directed by the control unit"
      ],
      [
       "Registers",
       "Hold the results of processing"
      ],
      [
       "Internal cache memory",
       "Stores data and instructions before and during processing"
      ],
      [
       "Bus interface unit",
       "The place where data and instructions enter or leave the core"
      ]
     ]
    },
    {
     "h": "Making a computer faster, and the future (course book)",
     "pts": [
      "<b>Improving your system today</b> (5): (1) add more memory; (2) perform system maintenance (uninstall programs properly, delete temporary files, scan for viruses and spyware); (3) buy a larger or second hard drive; (4) upgrade your Internet connection; (5) upgrade your video card.",
      "<b>Strategies of the makers</b> (4): (1) improved architecture: smaller components, faster bus speeds, multiple CPU cores; (2) improved materials; (3) <b>pipelining</b>: allows multiple instructions to be processed at one time; (4) <b>multiprocessing and parallel processing</b>: use multiple processors to speed up processing.",
      "<b>Without pipelining</b> an instruction finishes an entire machine cycle before another is started. <b>With pipelining</b> a new instruction is started when the preceding one moves to the next stage.",
      "<b>Future trends</b> (4 in the book): (1) <b>nanotechnology</b>: the science of creating tiny computers and components, less than 100 nanometers in size.",
      "(2) <b>Quantum computing:</b> applies the principles of quantum physics and quantum mechanics to computers. Atoms or nuclei work together as quantum bits (<b>qubits</b>), which act as processor and memory together and can represent more than two states. Expected use: encryption and code breaking.",
      "(3) <b>Optical computer:</b> uses light, from laser or infrared beams. (4) <b>3D chips:</b> layer transistors to cut down on the surface area. Trap of the book: a computer that processes data with <b>light</b> is optical, <b>not quantum</b>.",
      "<b>Sizes from smallest to largest</b> (book exercise): byte, KB, MB, GB, TB, <b>petabyte, exabyte, zettabyte, yottabyte</b>."
     ]
    },
    {
     "h": "Storage systems: characteristics and magnetic disks (course book)",
     "pts": [
      "Every storage system has two parts. <b>Storage medium:</b> the hardware where data is actually stored (a CD). <b>Storage device:</b> the device into which the medium is inserted (the CD drive).",
      "<b>Characteristics</b> (5): (1) medium and device, (2) portability, (3) volatility, (4) how data is accessed and represented, (5) type of storage technology. All storage media are <b>nonvolatile</b>.",
      "<b>Random (direct) access:</b> data can be retrieved from any location, in any order (disks). <b>Sequential access:</b> only in the order in which it is physically stored (tape).",
      "<b>File:</b> something stored on a storage medium, such as a program, document or image. <b>Folder:</b> a named place on a storage medium into which files can be stored. Logical representation = the user's view; physical = the actual way as the computer sees it.",
      "<b>Magnetic disk:</b> records data using <b>magnetic spots</b>; read/write heads magnetize particles one way for 0 and the other way for 1. Two types: floppy disk (3½ inches, 1.44 MB, legacy) and hard disk.",
      "<b>Tracks</b> are circles, <b>sectors</b> are pie-shaped pieces, a <b>cluster</b> is the part of a track that crosses two or more adjacent sectors: the smallest addressable unit. All files take up at least one cluster. <b>Cylinder</b> (hard disk): the tracks in the same location on all the disk surfaces.",
      "<b>Hard drives:</b> internal or external (USB). The disks are sealed, and the head does not touch the surface; a bump can cause a <b>head crash</b>. <b>Disk access time</b> = seek time + rotational delay + data movement time. <b>Disk cache:</b> a dedicated part of RAM that holds extra data to improve performance.",
      "<b>SSD</b> uses flash memory instead of magnetic technology. Against the magnetic drive: faster (nine-fold), at least 50% less power, more shock-resistant because nothing moves; but more expensive and with smaller capacities.",
      "<b>Partitioning:</b> logically divides one physical drive into separate areas (logical drives), for example to install more than one operating system. So drives C and D can be <b>one</b> physical drive. The primary hard drive is usually <b>C</b> ‡.",
      "<b>Interfaces:</b> SATA, SCSI and SAS, Fibre Channel; also USB or FireWire. <b>Removable magnetic media:</b> Zip disk (100, 250 or 750 MB) and REV disk (35 GB)."
     ]
    },
    {
     "h": "Optical, flash and other storage systems (course book)",
     "pts": [
      "<b>Optical discs</b> store data using <b>laser beams</b>, on a single grooved spiral track. <b>Burning</b> = recording data onto an optical disc. <b>Pits</b> are the spots, <b>lands</b> are the unchanged areas: a transition between a pit and a land is 1, no transition is 0.",
      "The table gives the three kinds. A CD-R <b>can be written</b> by the user, once; it cannot be erased and reused.",
      "<b>Flash memory:</b> a chip-based storage medium that represents data using <b>electrons</b>. No moving parts, very small, needs less power. <b>Flash memory cards:</b> CF, SD, SDHC, SDXC, MMC, xD, Memory Stick; read by a card reader. <b>Flash memory drives</b> (USB flash, thumb, jump or key drives) have the medium and the reader in one unit.",
      "<b>Remote storage</b> is not directly connected to the computer. (a) <b>Network storage:</b> NAS = a storage server connected to a network; SAN = a network of storage devices that serves another network of computers. (b) <b>Online or cloud storage:</b> through the Internet, for backup, transferring and sharing files.",
      "<b>RAID</b> (redundant arrays of independent disks): several hard drives work together. <b>Striping</b> splits a file among two or more drives; <b>mirroring</b> sends an identical copy to another drive. It increases performance and fault tolerance.",
      "<b>Smart card:</b> a credit card-sized piece of plastic with a processor, memory and storage (about 256 KB or less). <b>Holographic storage:</b> multiple blue laser beams store data in three dimensions. <b>Magnetic tape:</b> sequential access only, low cost per megabyte, for backup and archiving.",
      "<b>Choosing storage</b>, five factors: speed, compatibility, storage capacity, convenience, portability."
     ],
     "table": [
      [
       "Optical disc",
       "What you can do",
       "Examples and capacity (Book, Ch. 3)"
      ],
      [
       "Read-only",
       "Read only, no writing",
       "CD-ROM about 650 MB; DVD-ROM 4.7 GB single-sided, 8.5 GB double-sided"
      ],
      [
       "Recordable",
       "Write, but not erase and reuse",
       "CD-R, DVD-R, DVD+R; DVD+R DL with two layers 8.5 GB"
      ],
      [
       "Rewritable",
       "Write, erase and overwrite",
       "CD-RW, DVD-RW, DVD+RW; blue laser discs 23 GB+"
      ]
     ]
    },
    {
     "h": "Input devices in the course book",
     "pts": [
      "<b>Keyboard</b> parts: alphanumeric keys, numeric keypad, function keys, directional and special keys. <b>Pointing device:</b> moves an onscreen pointer to select objects: mouse, electronic pen (stylus), touch screen, joystick, trackball, pointing stick, touch pad. A keyboard is <b>not</b> a pointing device.",
      "<b>Source data automation:</b> capturing data directly from a source document, mostly by scanning or reading devices.",
      "<b>Scanner</b> types: flatbed, sheetfed, handheld, drum, 3D. Quality = optical resolution in dots per inch (<b>dpi</b>). Without OCR the page is one image; with OCR it is editable text.",
      "The readers have similar names, so learn the table: each one has its own use.",
      "<b>Digital cameras:</b> still and video; most still cameras store on <b>flash memory</b>; quality is measured in <b>megapixels</b>. PC video camera (webcam): sends video over the Internet.",
      "<b>Speech recognition</b>, 4 steps: (1) the user speaks into a microphone; (2) an analog-to-digital converter on the sound card turns the words into phonemes and digitizes them; (3) the software determines the words; (4) the words appear in the program."
     ],
     "table": [
      [
       "Reader",
       "What it reads and where it is used (Book, Ch. 4)"
      ],
      [
       "Barcode reader",
       "Bars that represent data: UPC, Code 39, POSTNET"
      ],
      [
       "RFID reader",
       "Tags with a tiny chip and a radio antenna: tracking inventory, animals, large assets"
      ],
      [
       "OMR (optical mark reader)",
       "Pencil marks on special forms: exams, questionnaires, ballots"
      ],
      [
       "OCR device",
       "Optical characters that humans can read too: monthly bills"
      ],
      [
       "MICR reader",
       "Magnetic ink characters: checks in banks"
      ],
      [
       "Biometric reader",
       "Fingerprint, hand, face, iris, voice, signature: access control"
      ]
     ]
    },
    {
     "h": "Output devices in the course book: displays and printers",
     "pts": [
      "<b>Soft copy</b> = output on a display device. <b>Hard copy</b> = output on paper.",
      "<b>CRT monitor:</b> an electron gun projects a beam on red, green and blue phosphor dots; large, bulky, heavy, high power. <b>Flat-panel:</b> charged chemicals or gases between thin panes of glass; less space and power, sharper images; hard to see from some angles.",
      "<b>Flat-panel types:</b> LCD (charged liquid crystals), OLED (emissive organic material, brighter and sharper), plasma (layers of gas, large displays).",
      "<b>Features of a display:</b> size (measured diagonally), screen resolution (higher = more data on the screen), video card, wired or wireless, 2D or 3D. The smallest colorable area of an image is a <b>pixel</b>.",
      "<b>Printers:</b> impact (dot-matrix, still used for multipart forms) and nonimpact (most). Quality = print resolution in <b>dpi</b>; speed = pages per minute (<b>ppm</b>).",
      "<b>Special printers:</b> photo, barcode, label, portable, plotters and wide-format; multifunction devices. <b>Voice output systems</b> produce spoken output."
     ],
     "table": [
      [
       "",
       "Laser printer",
       "Ink-jet printer"
      ],
      [
       "How",
       "Toner powder, technology like a photocopier",
       "Sprays droplets of ink"
      ],
      [
       "Prints",
       "One entire page at a time",
       "One line at a time, fairly slowly"
      ],
      [
       "Color",
       "Usually black and white; color ones exist",
       "Typically color"
      ],
      [
       "Used for",
       "The standard for business documents",
       "Often the choice for home use"
      ],
      [
       "Quality",
       "Better; 600 to 2,400 dpi",
       "Not quite as good as a laser printer"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Hardware",
     "The collection of physical elements (tangible objects) that constitutes a computer system: machinery, wires, transistors, circuits."
    ],
    [
     "Software and its two categories",
     "A generic term for organized collections of computer data and instructions. (1) System software, (2) application software."
    ],
    [
     "The five computer units",
     "(1) Input unit, (2) central processing unit, (3) primary memory unit, (4) secondary storage unit, (5) output unit."
    ],
    [
     "The five basic components of a computer system (LAB 1)",
     "Hardware, software, data, communications, people ware."
    ],
    [
     "The three main parts of the CPU",
     "(1) ALU (Arithmetic Logic Unit), (2) Control Unit (CU), (3) registers. The key of Sheet 1 writes the interface unit as the third."
    ],
    [
     "ALU",
     "Executes all arithmetic operations (addition, subtraction, multiplication, division) and logical operations (comparing numbers, letters or special characters)."
    ],
    [
     "Control Unit (CU)",
     "Controls and co-ordinates computer components; controls the processing of instructions and the movement of data within the CPU."
    ],
    [
     "Registers",
     "Very fast storage area built into the CPU that stores the data that is to be executed next. May hold an instruction, a storage address or data."
    ],
    [
     "Interface unit and bus",
     "Interface unit: moves instructions and data between the CPU and other hardware components. Bus: a bundle of wires that carry signals and power between different components."
    ],
    [
     "System bus vs expansion buses",
     "System bus: moves data between the CPU and memory. Expansion buses: connect the CPU to peripheral (typically input and output) devices."
    ],
    [
     "Machine cycle",
     "The series of operations involved in the execution of a single machine level instruction: fetch, decode, execute, store."
    ],
    [
     "RAM",
     "Random Access Memory: stores data on a temporary basis so the processor can access it promptly as and when needed. Volatile: data is erased when the power is off."
    ],
    [
     "ROM",
     "Read Only Memory: a permanent form of storage. Stays active whether the power is on or off; the data stored on it cannot be modified. Example of content: the BIOS."
    ],
    [
     "Cache memory",
     "A special group of very fast memory chips located on or close to the CPU; makes retrieving data from memory more efficient."
    ],
    [
     "SRAM vs DRAM",
     "SRAM: flip-flop, no refresh, faster, more expensive, used for cache. DRAM: capacitor, must be refreshed, slower, cheaper, used for main memory. ‡"
    ],
    [
     "Capacities of CD, DVD and Blu-ray (slide)",
     "CD: up to 700 MB. DVD: up to 8.4 GB. Blu-ray disc: up to 50 GB. All use laser light."
    ],
    [
     "Flash disk",
     "A storage module made of flash memory chips, with no mechanical platters or access arms; the disk storage structure is emulated."
    ],
    [
     "Storage units from byte to terabyte",
     "1 byte = 8 bits. 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB."
    ],
    [
     "1 Hz, 1 MHz, 1 GHz",
     "1 Hz = 1 cycle per second. 1 MHz = 1 million cycles per second = 1,000,000 Hz (the slide writes 1000 Hz by mistake ‡). 1 GHz = 1 billion cycles per second = 1000 MHz."
    ],
    [
     "Word size and system clock",
     "Word size: the amount of data a CPU can manipulate at one time, typically 32 or 64 bits. System clock: a timing mechanism that synchronizes the computer's operations."
    ],
    [
     "Text codes and bitmap",
     "Text data: ASCII, EBCDIC or Unicode. Graphics data: often a bitmap, a grid of hundreds of thousands of dots called pixels."
    ],
    [
     "Motherboard, chip, expansion slot, port",
     "Motherboard: main circuit board inside the system unit. Chip: small piece of semi-conducting material on which integrated circuits are etched. Expansion slot: place on the motherboard for expansion cards. Port: connector on the exterior of the system unit for a device."
    ],
    [
     "Prefetch unit and decode unit",
     "Prefetch: requests instructions and data from cache or RAM ahead of time. Decode: translates them into a form the control unit can understand."
    ],
    [
     "Six factors of processing speed (course book)",
     "CPU clock speed, CPU architecture, memory, word size, cache memory, bus width and bus speed."
    ],
    [
     "Storage medium and storage device",
     "Medium: where data is actually stored (a CD). Device: what the medium is inserted into (a CD drive)."
    ],
    [
     "Random access and sequential access",
     "Random: from any location, in any order (disks). Sequential: only in the order it is physically stored (tape)."
    ],
    [
     "RAID: striping and mirroring",
     "Striping: the file is split among two or more drives. Mirroring: an identical copy goes to another drive."
    ],
    [
     "OMR, OCR, MICR",
     "OMR: pencil marks on forms (exams). OCR: optical characters, scanned text to editable text. MICR: magnetic ink characters on checks."
    ]
   ],
   "qa": [
    [
     "Explain the operations of the machine cycle.",
     "Machine cycle: the series of operations involved in the execution of a single machine level instruction. (1) Fetch: the program instruction is fetched. (2) Decode: the instructions are decoded so the control unit, ALU and FPU can understand them. (3) Execute: the instructions are carried out. (4) Store: the original data or the result from the ALU or FPU execution is stored either in the CPU's registers or in memory, depending on the instruction.",
     "Sheet 4"
    ],
    [
     "How do computers represent data and programs?",
     "Computers represent data and programs using binary code, 0s and 1s, through a variety of binary-based coding schemes. Text data: ASCII, EBCDIC or Unicode. Graphics data: often a bitmap, a grid of dots called pixels.",
     "Sheet 4"
    ],
    [
     "How can you improve the performance of computers, and how can you make them faster and better?",
     "Performance: optimizing software and algorithms, and increasing memory and storage. Faster and better: upgrading hardware and implementing new technologies such as AI.",
     "Sheet 4"
    ],
    [
     "Explain the future trends of computers.",
     "(1) Nanotechnology (\"nanotech\"): the study of manipulating matter on an atomic and molecular scale; it deals with developing materials, devices or other structures possessing at least one dimension sized from 1 to 100 nanometers. (2) Optical computer: a computer that uses light, such as laser beams or infrared beams, to perform digital computations; opto-electronic computers use both optical and electronic components. (3) 3D chips: layer transistors to cut down on the surface area required.",
     "Sheet 4"
    ],
    [
     "Sheet 1 completion: what are the main units of the CPU, what moves instructions and data between the CPU and other hardware components, what does memory hold, and what are the basic components of a computer system?",
     "Main units of the CPU: ALU, CU and interface unit (the key of the sheet; the lecture's three main parts are ALU, CU and registers). The interface unit moves instructions and data between the CPU and other hardware components. Memory holds both the data and the instructions of a computer program. Basic components of a computer system: hardware, software, data, communications and people ware.",
     "Sheet 1"
    ],
    [
     "Sheet 4 completion: name the term. (a) small piece of semi-conducting material on which integrated circuits are etched, (b) main circuit board inside the system unit, (c) amount of data a CPU can manipulate at one time, (d) buses that connect the CPU to peripheral devices, (e) connectors on the exterior of the system unit, (f) units of CPU clock speed.",
     "(a) Chip. (b) Motherboard. (c) Word size, typically 32 or 64 bits. (d) Expansion buses. (e) Ports. (f) Megahertz (MHz) or gigahertz (GHz).",
     "Sheet 4"
    ],
    [
     "What are the differences between RAM as a main memory and the HDD as a secondary memory?",
     "(1) RAM is memory; the hard disk is storage. (2) RAM is a smaller amount (typically 500 MB to 6 GB); the hard disk is much larger (typically 80 GB to 1000 GB). (3) RAM stores files and programs temporarily; the hard disk permanently. (4) When the power is off or the computer crashes, RAM contents disappear; hard disk contents remain unless you delete them. (5) RAM consists of chips; the hard disk of platters. (6) RAM holds the temporary copy of the program you use; the hard disk holds the original copy.",
     "Lecture"
    ],
    [
     "3 MB is equivalent to how many bits? Show the steps.",
     "3 x 1024 = 3072 KB. 3072 x 1024 = 3145728 B. 3145728 x 8 = 25165824 bits.",
     "Lecture"
    ],
    [
     "Compare system software and application software.",
     "System software: known as the operating system; controls, integrates and manages the hardware components; works in the background, so users generally do not interact with it; can run independently of application software. Examples: Windows, Linux, Unix, Mac OSX, DOS. Application software: accomplishes specific tasks other than just running the computer system; users always interact with it; cannot run without system software. Examples: Opera, Word, Excel, MySQL, PowerPoint, Photoshop."
    ],
    [
     "List the steps carried out by the control unit.",
     "(1) Read the code for the next instruction to be executed. (2) Increment the program counter so it points to the next instruction. (3) Read whatever data the instruction requires from cells in memory. (4) Provide the necessary data to an ALU or register. (5) If the instruction requires an ALU or specialized hardware to complete, instruct the hardware to perform the requested operation."
    ],
    [
     "What are the parts of the CPU?",
     "1. ALU (arithmetic/logic unit): performs arithmetic and Boolean logical calculations.\n2. CU (control unit): controls processing of instructions and the movement of data within the CPU.\n3. Interface unit: moves instructions and data between the CPU and other hardware components.\n4. Bus: bundle of wires that carry signals and power between different components.\nThese four are the printed solution. The lecture also counts the registers, so add them in one line.",
     "Midterm 2021/22"
    ],
    [
     "What are the factors that speed up the CPU?",
     "1. CPU clock: higher clock speed = more instructions processed per second; measured in MHz or GHz.\n2. Word size: the amount of data that a CPU can manipulate at one time; typically 32 or 64 bits.\n3. Cache memory: special group of very fast memory chips located on or close to the CPU.\n4. Bus width, bus speed and bandwidth: the bus is an electronic path over which data can travel.\nThe book adds the CPU architecture and the memory.",
     "Midterm 2021/22"
    ],
    [
     "Compare laser printers and ink-jet printers.",
     "Laser: uses toner powder and technology similar to a photocopier; prints one entire page at a time; usually black and white; the standard for business documents; better quality (600 to 2,400 dpi).\nInk-jet: sprays droplets of ink; prints fairly slowly, one line at a time; typically in color; often the choice for home use; quality not quite as good as laser."
    ]
   ],
   "quiz": [
    {
     "q": "CD is a type of storage medium.",
     "o": [
      [
       "True",
       "Correct. The CD is one of the three main types of optical media and stores up to 700 MB."
      ],
      [
       "False",
       "The CD keeps data permanently and is read by laser light, which is exactly what a storage medium does."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "System bus is the bus that moves data back and forth between the CPU and peripheral devices.",
     "o": [
      [
       "True",
       "The part \"peripheral devices\" belongs to the expansion buses; the system bus goes to memory."
      ],
      [
       "False",
       "Correct. The system bus moves data between the CPU and memory; expansion buses connect the CPU to peripheral devices."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "......... moves instructions and data between the CPU and other hardware components.",
     "o": [
      [
       "Control unit",
       "The control unit directs the processing of instructions and the movement of data within the CPU, not to the outside."
      ],
      [
       "ALU",
       "The ALU only performs arithmetic and Boolean logical calculations; it does not transport data to other parts."
      ],
      [
       "Interface unit",
       "Correct. This is the definition of the interface unit in LAB 1 and in the key of the sheet."
      ],
      [
       "System clock",
       "The system clock is a timing mechanism that synchronizes operations; it carries no instructions or data."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "......... is a location on the motherboard into which expansion cards are inserted.",
     "o": [
      [
       "Expansion slot",
       "Correct. Cards such as the graphics card are inserted into an expansion slot on the motherboard."
      ],
      [
       "Port",
       "A port is a connector on the exterior of the system unit for outside devices, not a place for cards."
      ],
      [
       "Register",
       "A register is very fast memory inside the CPU; nothing can be inserted into it by hand."
      ],
      [
       "Optical disc drive",
       "This drive reads and writes discs with laser light; it does not take expansion cards."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "......... is a temporary memory that the computer uses.",
     "o": [
      [
       "RAM",
       "Correct. RAM stores data on a temporary basis and is erased when the power is turned off."
      ],
      [
       "cable",
       "A cable only connects two devices and carries signals; it does not store anything."
      ],
      [
       "processor",
       "The processor is the CPU, which carries out instructions; it is not called the temporary memory."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Which of these is NOT a permanent storage device for data and software?",
     "o": [
      [
       "Hard disk",
       "The hard disk is secondary memory: its contents remain when the power is off, so it is permanent."
      ],
      [
       "ROM",
       "ROM is a permanent form of storage that stays active whether the power is on or off."
      ],
      [
       "RAM",
       "Correct. RAM is volatile, so it keeps data and programs only while the power is on."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "......... interprets and carries out the basic instructions that operate a computer.",
     "o": [
      [
       "CPU",
       "Correct. The central processing unit interprets and carries out the basic instructions; Sheet 4 repeats this definition."
      ],
      [
       "RAM",
       "RAM only holds the instructions and data temporarily; it does not carry them out."
      ],
      [
       "Hard disk",
       "The hard disk keeps the original copy of programs permanently; it does not execute them."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "What type of software takes control of the PC on start up, and then plays a central role in all interactions with it?",
     "o": [
      [
       "Application",
       "Application software does specific tasks such as writing, and it cannot run before the system software is there."
      ],
      [
       "System",
       "Correct. System software (the operating system) takes control at start up and manages the hardware components."
      ],
      [
       "Utility",
       "A utility is a small helper program for one maintenance job; it does not control the whole PC. ‡"
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "External hardware is located inside the system unit and plug into connectors called ports located on the exterior of the system unit.",
     "o": [
      [
       "True",
       "The part about ports is right, but \"inside\" is wrong: external hardware is outside the system unit."
      ],
      [
       "False",
       "Correct. External hardware is located outside the system unit; only its connector goes into a port."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "Gigabyte (GB) is about 1 billion bits.",
     "o": [
      [
       "True",
       "The number is right but the unit is wrong: 1 billion bits is only about 1/8 of a gigabyte."
      ],
      [
       "False",
       "Correct. A gigabyte is about 1 billion bytes: 1024 x 1024 x 1024 = 1073741824 bytes."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "Flash memory is a memory that all its contents are erased when power is removed.",
     "o": [
      [
       "True",
       "That describes volatile memory such as RAM; flash memory is one of the examples of secondary memory."
      ],
      [
       "False",
       "Correct. The contents of flash memory are retained when the power is removed, which is why a USB flash drive works."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "......... is the amount of data that a CPU can manipulate at one time; typically, 32 or 64 bits.",
     "o": [
      [
       "Clock speed",
       "Clock speed is the number of cycles per second, measured in MHz or GHz, not an amount of data."
      ],
      [
       "Bitmap",
       "A bitmap is a grid of pixels used to store graphics data; it has nothing to do with the CPU width."
      ],
      [
       "Byte",
       "A byte is always 8 bits; it is a storage unit and not what the CPU handles at one time."
      ],
      [
       "Word size",
       "Correct. Word size is the amount of data manipulated at one time; bigger words mean more work per operation."
      ]
     ],
     "a": 3,
     "src": "Sheet 4"
    },
    {
     "q": "......... are the buses that connect the CPU to peripheral (typically input and output) devices.",
     "o": [
      [
       "System buses",
       "The system bus joins the CPU to memory; the sheet uses this swap as a trap."
      ],
      [
       "Expansion buses",
       "Correct. Expansion buses link the CPU to the peripheral devices, typically input and output."
      ],
      [
       "Ports",
       "A port is the connector on the outside of the system unit, the end point and not the bundle of wires."
      ],
      [
       "Registers",
       "Registers are high-speed memory inside the CPU; they store data and do not connect devices."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "Machine cycle consists of the following series of operations: .........",
     "o": [
      [
       "Fetch and decode only",
       "Fetch and decode are only the first half; the instruction still has to be executed and its result stored."
      ],
      [
       "Execute and store only",
       "An instruction cannot be executed before it is fetched and decoded, so this is only the second half."
      ],
      [
       "(a) and (b)",
       "Correct. The full cycle is fetch, decode, execute, store, so both groups are needed."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "......... is a coding system.",
     "o": [
      [
       "Unicode",
       "True but not complete: EBCDIC is a coding system for text too, so the choice with both is the answer."
      ],
      [
       "EBCDIC",
       "True but not complete: Unicode is a coding system for text too, so the choice with both is the answer."
      ],
      [
       "(a) or (b)",
       "Correct. Text data can be represented as ASCII, EBCDIC or Unicode, so both options are coding systems."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "......... memory is a special group of very fast memory chips located on or close to the CPU.",
     "o": [
      [
       "RAM",
       "RAM is the main memory, placed in modules on the motherboard; it is slower than the memory described. ‡"
      ],
      [
       "Cache",
       "Correct. Cache is on or close to the CPU and makes retrieving data from memory more efficient."
      ],
      [
       "Flash",
       "Flash memory is used for permanent storage in flash disks; it is not next to the CPU to speed it up."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "What term is used to describe memory that loses its data when the electrical current is turned off or interrupted?",
     "o": [
      [
       "Transient",
       "The word means \"short-lived\" in English, but it is not the technical term for this kind of memory."
      ],
      [
       "Volatile",
       "Correct. Volatile means the content is lost when the power is shut off, as in RAM."
      ],
      [
       "Rambus",
       "Rambus is the name of a company and of an old RAM type, not a word for losing data. ‡"
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "3MB is equivalent to how many Bits?",
     "o": [
      [
       "3145728",
       "This is the number of bytes in 3 MB; the last step, multiplying by 8, was forgotten."
      ],
      [
       "24000000",
       "This uses 1000 instead of 1024 in both steps: 3 x 1000 x 1000 x 8."
      ],
      [
       "24576",
       "This is 3 x 1024 x 8, which stops at kilobytes and treats them as bytes; one more 1024 is missing."
      ],
      [
       "25165824",
       "Correct. 3 x 1024 = 3072 KB, x 1024 = 3145728 B, x 8 = 25165824 bits."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "A processor runs at 3.2 GHz. What is its speed in MHz?",
     "o": [
      [
       "3200 MHz",
       "Correct. Speed units go by 1000: 3.2 x 1000 = 3200 MHz."
      ],
      [
       "3276.8 MHz",
       "This multiplies by 1024, which is the rule of storage units and not of speed units."
      ],
      [
       "320 MHz",
       "This multiplies by 100 only; one gigahertz is 1000 megahertz."
      ],
      [
       "0.0032 MHz",
       "This divides by 1000; going from the bigger unit GHz to the smaller MHz you must multiply."
      ]
     ],
     "a": 0
    },
    {
     "q": "You open a program that is installed on the hard disk. According to the lecture, what happens?",
     "o": [
      [
       "It moves to RAM and leaves the disk",
       "Nothing is removed from the disk: the hard disk holds the original copy of the program permanently."
      ],
      [
       "It is copied into ROM",
       "ROM does not allow the data stored on it to be modified, so programs you open are not written there."
      ],
      [
       "A temporary copy is put into RAM",
       "Correct. RAM gets a temporary copy and that is the copy you use, while the original stays on the disk."
      ],
      [
       "It runs from the disk without memory",
       "The CPU works on instructions held in memory, so the program must first be loaded from storage into RAM."
      ]
     ],
     "a": 2
    },
    {
     "q": "The physical parts of a computer are collectively known as software.",
     "o": [
      [
       "True",
       "Software is the programs, that is instructions and data; you cannot touch it."
      ],
      [
       "False",
       "Correct. The physical parts (tangible objects) are the hardware; the key of the sheet writes the word hardware."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "The processing device that performs calculations and comparisons necessary for processing is the CPU.",
     "o": [
      [
       "True",
       "The ALU is inside the CPU, so this looks right, but the key of the sheet wants the exact part that calculates and compares."
      ],
      [
       "False",
       "Correct. By the key of the sheet the answer is the ALU: it performs the arithmetic calculations and the comparisons."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "A set of instructions written to tell a computer what to do is called a program.",
     "o": [
      [
       "True",
       "Correct. This is the definition of a program; the people who write programs are the programmers."
      ],
      [
       "False",
       "Nothing in the sentence is wrong: programs are the instructions that a computer follows."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Computer memory is also called primary storage.",
     "o": [
      [
       "True",
       "Correct. LAB 1 gives memory the names primary storage, working storage and RAM."
      ],
      [
       "False",
       "The other kind is secondary storage, such as the hard disk; memory itself is the primary one."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Volatile memory is a memory that all its contents erased when power is removed.",
     "o": [
      [
       "True",
       "Correct. Volatile means that the content is lost without power, as in RAM."
      ],
      [
       "False",
       "Memory that keeps its contents without power is non-volatile, such as ROM and flash memory."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "ALU: arithmetic/logic unit performs Arithmetic and Boolean logical calculations.",
     "o": [
      [
       "True",
       "Correct. This is the sentence of LAB 1 about the ALU, word for word."
      ],
      [
       "False",
       "Both halves are right: arithmetic is the calculations, and Boolean logical is the comparisons."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Which of these is NOT a permanent storage device for data and software? (CPU, ROM or DVD)",
     "o": [
      [
       "CPU",
       "Correct. The CPU carries out instructions; it is a processor and not a storage device."
      ],
      [
       "ROM",
       "ROM is a permanent form of storage: its data stays whether the power is on or off."
      ],
      [
       "DVD",
       "A DVD is an optical disc that keeps up to 8.4 GB permanently."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "To improving the performance of a computer, add more memory.",
     "o": [
      [
       "True",
       "Correct. The sheet gives increasing memory and storage as a way to improve the performance."
      ],
      [
       "False",
       "With more RAM the computer keeps more of the running programs in fast memory, so the sentence is not false. ‡"
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "CD-ROM is a bundle of wires that carry signals and power between different components.",
     "o": [
      [
       "True",
       "A CD-ROM is an optical disc that stores data; it does not carry signals between the parts."
      ],
      [
       "False",
       "Correct. The bundle of wires that carry signals and power is the bus."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "Computers represent programs and data through a variety of binary-based coding schemes.",
     "o": [
      [
       "True",
       "Correct. Everything is stored as 0s and 1s, with codes such as ASCII, EBCDIC and Unicode for text."
      ],
      [
       "False",
       "There really is more than one scheme: text codes for letters and a bitmap for pictures, and all are binary."
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "RAM performs calculations and comparisons necessary for processing.",
     "o": [
      [
       "True",
       "RAM only holds the data and instructions temporarily; it does not calculate anything."
      ],
      [
       "False",
       "Correct. The ALU performs the calculations and comparisons, as the key of the sheet says."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "......... : the bus that moves data back and forth between the CPU and memory.",
     "o": [
      [
       "System bus",
       "Correct. The system bus is the one between the CPU and memory."
      ],
      [
       "Expansion buses",
       "Expansion buses connect the CPU to peripheral devices, typically input and output."
      ],
      [
       "None of the above",
       "The right name, system bus, is one of the choices, so this cannot be the answer."
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "Graphics data often stored as ........., a grid of hundreds of thousands of dots, called pixels",
     "o": [
      [
       "Bitmap",
       "Correct. A bitmap is a grid of dots called pixels, used for graphics data."
      ],
      [
       "avi",
       "AVI is a video file format, not the name of the grid of dots. ‡"
      ],
      [
       "MP3",
       "MP3 is an audio file format, and sound has no pixels. ‡"
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "A mouse is one common input device.",
     "o": [
      [
       "True",
       "Correct. The mouse is a common pointing device: it moves a pointer on the screen and its buttons make selections, so it gives data to the computer."
      ],
      [
       "False",
       "The mouse sends the user's movements and clicks into the computer, so it is an input device and False is wrong."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 1 exercises"
    },
    {
     "q": "Software includes all the physical equipment in a computer system.",
     "o": [
      [
       "True",
       "This is the definition of hardware with the word software put in its place."
      ],
      [
       "False",
       "Correct. The physical equipment is the hardware, the parts you can touch; software is the instructions executed by the system."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26 · Book, Ch. 1 exercises"
    },
    {
     "q": "A storage medium that can hold 256 GB can hold about 256 billion characters.",
     "o": [
      [
       "True",
       "Correct. 1 GB is about 1 billion bytes, and one byte holds one character in a code such as ASCII, so 256 GB is about 256 billion characters."
      ],
      [
       "False",
       "A gigabyte counts bytes (about 1 billion), and one character takes about one byte, so the sentence is right."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 2 exercises"
    },
    {
     "q": "The amount of data that can be transferred over a bus in a given time period determines the bus’s volatility.",
     "o": [
      [
       "True",
       "Volatility describes memory that loses its content without power; the amount of data per time is the throughput."
      ],
      [
       "False",
       "Correct. That amount is the throughput (bandwidth) of the bus, decided by its width and speed. Volatility is about losing content without power."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 2 exercises"
    },
    {
     "q": "Cache memory is typically built into a CPU.",
     "o": [
      [
       "True",
       "Correct. Cache is a special group of very fast memory chips located on or close to the CPU, and the CPU core has an internal cache memory."
      ],
      [
       "False",
       "The figure of the CPU core in the book shows the internal cache memory inside the core, so False is wrong."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 2 exercises"
    },
    {
     "q": "A bus is a pathway, such as on the motherboard or inside the CPU, along which bits can be transferred.",
     "o": [
      [
       "True",
       "Correct. The book defines the bus as an electronic path within a computer over which data travels."
      ],
      [
       "False",
       "The sentence fits both kinds of bus, on the motherboard and inside the CPU, so False is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22 · Book, Ch. 2 exercises"
    },
    {
     "q": "Computers that process data with light are referred to as quantum computers.",
     "o": [
      [
       "True",
       "A quantum computer applies quantum physics with qubits; light (laser or infrared beams) is the optical computer."
      ],
      [
       "False",
       "Correct. They are optical computers. Quantum computers use atoms or nuclei working together as qubits."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 2 exercises"
    },
    {
     "q": "Multi-core CPUs allow ………….. , in which the CPU is able to work on multiple jobs at one time.",
     "o": [
      [
       "multiprocessing",
       "Correct. The book: multiple processors are used, usually to process multiple jobs at one time faster than with a single processor."
      ],
      [
       "parallel processing",
       "Parallel processing also uses multiple processors, but usually to process a single job faster."
      ],
      [
       "multithreading",
       "Multithreading runs multiple threads of one program, so it is not about several jobs."
      ],
      [
       "spooling",
       "Spooling places items in a buffer so that a device such as a printer can take them later."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 2 exercises"
    },
    {
     "q": "A computer system with a C drive and a D drive must have two physical hard drives.",
     "o": [
      [
       "True",
       "\"Must\" is the mistake: one physical drive can be divided into two logical drives by partitioning."
      ],
      [
       "False",
       "Correct. Partitioning logically divides one physical drive into separate areas, so C and D can be two partitions of the same drive."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 3 exercises"
    },
    {
     "q": "The smallest amount of space a file on a disk can take up is one cluster.",
     "o": [
      [
       "True",
       "Correct. The cluster is the smallest addressable unit of disk storage, and all files take up at least one cluster of space on the disk."
      ],
      [
       "False",
       "A file cannot take a part of a cluster, even when it is very small, so False is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26 · Book, Ch. 3 exercises"
    },
    {
     "q": "External hard drives typically connect via a flash memory reader.",
     "o": [
      [
       "True",
       "A flash memory reader takes cards such as SD; an external hard drive plugs into a USB or FireWire port."
      ],
      [
       "False",
       "Correct. They connect to an external port, typically USB or FireWire, or by a wireless connection. A flash memory reader reads flash cards."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 3 exercises"
    },
    {
     "q": "A CD-R disc can be written to by the user.",
     "o": [
      [
       "True",
       "Correct. CD-R is a recordable disc: it can be written to, but it cannot be erased and reused."
      ],
      [
       "False",
       "The disc that the user cannot write is the CD-ROM; the R of CD-R means recordable."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 3 exercises"
    },
    {
     "q": "A hybrid hard drive contains both magnetic hard disks and optical discs.",
     "o": [
      [
       "True",
       "The magnetic half is right, but the second part is flash memory and not optical discs ‡."
      ],
      [
       "False",
       "Correct. A hybrid hard drive joins magnetic hard disks with flash memory ‡; it has no optical discs."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26 · Book, Ch. 3 exercises"
    },
    {
     "q": "Which storage method uses several hard drives working together, typically to increase performance and/or fault tolerance?",
     "o": [
      [
       "Holographic storage",
       "Holographic storage uses multiple blue laser beams to store data in three dimensions."
      ],
      [
       "RAID",
       "Correct. RAID uses striping (the file is split among drives) and mirroring (an identical copy on another drive)."
      ],
      [
       "Partitioning",
       "Partitioning does the opposite: it divides one physical drive into several logical drives."
      ],
      [
       "Magnetic tape",
       "Tape is a single medium with sequential access, used for backup and archiving."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 3 exercises"
    },
    {
     "q": "A keyboard is an example of a pointing device.",
     "o": [
      [
       "True",
       "The keyboard is an input device, but it has no pointer to move, so it is not in the group of the mouse, pen and touch pad."
      ],
      [
       "False",
       "Correct. A pointing device moves an onscreen pointer, like the mouse; the keyboard inputs letters, numbers and symbols with keys."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 4 exercises"
    },
    {
     "q": "Most digital still cameras store photos on flash memory media.",
     "o": [
      [
       "True",
       "Correct. The book says that digital still cameras typically use flash memory for storage."
      ],
      [
       "False",
       "Film belongs to old cameras; digital still cameras keep the photos on flash memory cards, so False is wrong."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 4 exercises"
    },
    {
     "q": "UPC is a type of barcode.",
     "o": [
      [
       "True",
       "Correct. The book lists three common types of barcode: Universal Product Code (UPC), Code 39 and POSTNET code."
      ],
      [
       "False",
       "UPC is the first of the three barcode types in the book, so False is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 · Book, Ch. 4 exercises"
    },
    {
     "q": "Consumer kiosks located in retail stores commonly use touch screens for input.",
     "o": [
      [
       "True",
       "Correct. Touch screen kiosks are found in retail stores, movie theaters, courthouses, fast-food restaurants and airports."
      ],
      [
       "False",
       "The book gives retail stores as the first place of touch screen kiosks, so False is wrong."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 4 exercises"
    },
    {
     "q": "An ink-jet printer normally produces a better image than a laser printer.",
     "o": [
      [
       "True",
       "Ink-jet printers are often the choice for home use because they print in color, not because their quality is better."
      ],
      [
       "False",
       "Correct. The quality of an ink-jet printer is not quite as good as a laser printer, which is the standard for business documents."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26 · Book, Ch. 4 exercises"
    },
    {
     "q": "Which reader is used primarily for banking, to sort and process checks?",
     "o": [
      [
       "OMR",
       "An optical mark reader scores forms with pencil marks, such as exams and ballots."
      ],
      [
       "RFID reader",
       "RFID reads tags by radio, for example to track inventory and animals."
      ],
      [
       "Barcode reader",
       "A barcode reader reads bars such as the UPC of a product."
      ],
      [
       "MICR reader",
       "Correct. Magnetic ink character recognition reads the special magnetic characters on checks."
      ]
     ],
     "a": 3
    },
    {
     "q": "A CPU clock runs at 3 GHz and the system clock at 200 MHz. How many times does the CPU clock tick during one system clock tick?",
     "o": [
      [
       "6",
       "600 MHz / 100 MHz has nothing to do with these numbers; 3 GHz is 3000 MHz, and 3000 / 200 is not 6."
      ],
      [
       "15",
       "Correct. 3 GHz = 3000 MHz, and 3000 / 200 = 15 ticks."
      ],
      [
       "600",
       "600 is 3 × 200: here we divide the speeds, we do not multiply them."
      ],
      [
       "1500",
       "This comes from 3000 / 2: it divides by 2 instead of 200."
      ]
     ],
     "a": 1
    },
    {
     "q": "................ Is a storage medium that records data using electronic technology.",
     "o": [
      [
       "Solid State Drive",
       "True, but not complete: flash memory also stores data electronically, so the choice that has both is better."
      ],
      [
       "Flash memory",
       "True, but not complete: a solid state drive is also electronic, with no moving parts, so the choice that has both is better."
      ],
      [
       "Both a and b",
       "Correct. A flash disk is made of memory chips with no platters or access arms (L2, Flash disk). A solid state drive uses the same flash chips, so both are electronic. (Book, Ch. 3)"
      ],
      [
       "Floppy Disk",
       "A floppy disk is a magnetic medium with a rotating disk, not an electronic one."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "......... is the unit of the CPU that makes sure everything happens at the right time and instructs the ALU, FPU, and registers what to do.",
     "o": [
      [
       "The Decode Unit",
       "The decode unit only translates instructions into a form the ALU and FPU understand; it does not direct the other units."
      ],
      [
       "The Control Unit",
       "Correct. The control unit (CU) controls and co-ordinates the computer components: it reads the next instruction, gets the data and tells the ALU or the registers what to do (L2, Control unit)."
      ],
      [
       "The Bus Interface Unit",
       "The bus interface unit only moves instructions and data between the CPU and the other hardware (L2, CPU interface unit)."
      ],
      [
       "The Pre-Fetch Unit",
       "The pre-fetch unit only orders the next instructions from cache or RAM before they are needed."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "Using ......... software, the user can issue commands and dictate text to the computer instead of typing.",
     "o": [
      [
       "Optical character recognition",
       "Optical character recognition turns a scanned page into text; it does not listen to the voice."
      ],
      [
       "Speech synthesis",
       "Speech synthesis is the opposite direction: the computer produces a spoken voice as output. ‡"
      ],
      [
       "Image processing",
       "Image processing works on pictures; it does not turn spoken words into commands or text. ‡"
      ],
      [
       "Speech recognition",
       "Correct. The book: voice input systems (speech recognition systems) \"can be used to dictate text or commands into a PC\" (Book, Ch. 4)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "........... is represented in the computer as a grid of dots, called pixels.",
     "o": [
      [
       "Program",
       "A program is stored as machine language instructions in 0s and 1s, not as a picture grid (L2, Sheet 4 Q1)."
      ],
      [
       "Audio data",
       "Audio is stored as numbers that describe the sound wave over time, not as pixels."
      ],
      [
       "Graphics data",
       "Correct. Graphics data are often stored as a bitmap, a grid of hundreds of thousands of dots, called pixels (L2, Sheet 4 Q3)."
      ],
      [
       "Text data",
       "Text is stored with a coding system: ASCII, EBCDIC or Unicode (L2, Sheet 4 Q3)."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "A Gigabyte is actually equal to ...........Megabytes.",
     "o": [
      [
       "100",
       "100 is not used anywhere in the storage units; each unit is 1024 times the one before it (L2, Storage units)."
      ],
      [
       "1024",
       "Correct. 1 gigabyte = 1024 megabytes, because 1024 = 2<sup>10</sup> (L2, Storage units)."
      ],
      [
       "1000",
       "1000 is only the rounded value; the word \"actually\" asks for the exact power of two, 1024 (L2, Storage units)."
      ],
      [
       "2048",
       "2048 MB is 2 GB, twice the right value (L2, Storage units: 1 GB = 1024 MB)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The right sequence of the machine cycle is:",
     "o": [
      [
       "Decode, Fetch, Execute, Store",
       "An instruction cannot be decoded before it is fetched from memory, so decode cannot be first (L2, Machine cycle)."
      ],
      [
       "Fetch, Decode, Execute, Store",
       "Correct. Machine cycle: fetch the instruction, decode it so the units understand it, execute it, then store the result in registers or memory (L2, Sheet 4 Q1)."
      ],
      [
       "Fetch, Execute, Decode, Store",
       "The instruction must be decoded before the ALU can execute it, so execute cannot come second (L2, Machine cycle)."
      ],
      [
       "Execute, Fetch, Decode, Store",
       "Execution needs an instruction that was already fetched and decoded, so it cannot be first (L2, Machine cycle)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "What is the function of RAM?",
     "o": [
      [
       "Long-term storage",
       "Long-term storage is the job of secondary memory such as the hard disk, which keeps its data without power (L2, Secondary memory)."
      ],
      [
       "Temporary storage for active processes",
       "Correct. RAM is responsible for storing data on a temporary basis, so that the processor can access it promptly as and when needed (L2, Primary memory)."
      ],
      [
       "Storing the BIOS",
       "The BIOS is kept in ROM, which is permanent, and only loaded from there into memory (L7, Booting step 1)."
      ],
      [
       "None of the above",
       "One of the choices is exactly the definition of RAM, so \"none\" cannot be right (L2, Primary memory)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which coding system is used to represent text-based data in most modern software programs?",
     "o": [
      [
       "ASCII",
       "ASCII is an older code with 7 bits and only 128 characters, too few for the languages of the world. ‡"
      ],
      [
       "EBCDC",
       "The paper means EBCDIC (it is misspelled): it is an 8-bit code that was made for IBM mainframe computers, not for most modern programs."
      ],
      [
       "Unicode",
       "Correct. The book calls Unicode the newer code: a \"universal coding standard designed to represent text-based data written in any language\" (Book, Ch. 2). That is why most modern programs use it."
      ],
      [
       "Binary",
       "Binary is the number system under all the codes; it is not itself a coding system for text (L3, Binary)."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "What type of storage device uses flash memory technology?",
     "o": [
      [
       "Optical disk",
       "An optical disk (CD, DVD, Blu-ray) stores data with laser light (L2, Optical disk)."
      ],
      [
       "Floppy disk",
       "A floppy disk is a magnetic disk, not a memory chip."
      ],
      [
       "USB drive",
       "Correct. A flash disk is a storage module made of flash memory chips, with no mechanical platters or access arms (L2, Flash disk). The USB drive is this device."
      ],
      [
       "Magnetic tape",
       "Magnetic tape stores data on a long magnetic strip, not on chips."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "Registers are high-speed memory built into the CPU.",
     "o": [
      [
       "True",
       "Correct. Registers: high speed memory built into the CPU, used by the CPU (L2, Registers and Sheet 4 Q2)."
      ],
      [
       "False",
       "False would fit RAM, which is outside the CPU; registers are one of the three parts of the CPU itself (L2, CPU components)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Heat dissipation is a major concern in modern CPUs, often requiring fans or water-cooling systems",
     "o": [
      [
       "True",
       "Correct. The book calls heat \"a continuing problem for CPU\": virtually all computers use fans and heat sinks, and water cooling systems are also available (Book, Ch. 2)."
      ],
      [
       "False",
       "Without cooling the CPU slows down or stops to protect itself, so heat really is a major concern. ‡"
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "A machine cycle consists of fetching, decoding, executing, and storing instructions.",
     "o": [
      [
       "True",
       "Correct. The machine cycle consists of fetch, decode, execute and store operations (L2, Sheet 4 Q1 and Q3)."
      ],
      [
       "False",
       "All four operations are named in the right order, so there is nothing false in the sentence (L2, Machine cycle)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Magnetic disk systems use lasers to read and write data.",
     "o": [
      [
       "True",
       "Laser light belongs to the optical disc drive, not to the magnetic disk (L2, Optical disk)."
      ],
      [
       "False",
       "Correct. A hard disk stores data on an electromagnetically charged surface. Lasers are used by optical discs: CD, DVD and Blu-ray (L2, Hard disk and Optical disk)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "A register is faster than a cache.",
     "o": [
      [
       "True",
       "Correct. Registers are inside the CPU and are the fastest memory of all; cache comes next, then RAM, then the hard disk (L2, Registers). ‡"
      ],
      [
       "False",
       "The cache is very fast but it still comes after the registers in speed, so False is wrong. ‡"
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Pipelining allows multiple instructions to be processed simultaneously.",
     "o": [
      [
       "True",
       "Correct. In pipelining a new instruction starts its first step before the previous one has finished, so several instructions are in different steps of the machine cycle at the same time. (Book, Ch. 2)"
      ],
      [
       "False",
       "Without pipelining the CPU finishes one instruction before starting the next; pipelining exists exactly to overlap them."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The ALU The monitor is one of the most commonly used input devices.",
     "o": [
      [
       "True",
       "The words \"The ALU\" are a printing slip, and the ALU is not an input device either: it is a part of the CPU (L2, ALU)."
      ],
      [
       "False",
       "Correct. The monitor is an output device: it shows results. The most common input devices are the keyboard and the mouse (L2, Input devices and Output devices)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2022/23"
    },
    {
     "q": "Name the brain of the computer that does the calculation, moving, and processing of information.",
     "o": [
      [
       "CPU",
       "Correct. The CPU, known as microprocessor or processor, is responsible for all functions and processes (L2, Central processing unit). That is why it is called the brain. ‡"
      ],
      [
       "RAM",
       "RAM is the temporary, volatile main memory, so it does not fit the description (L2, Primary memory)."
      ],
      [
       "Motherboard",
       "The motherboard is the main circuit board that the parts plug into; it does not do the processing itself (L2, Sheet 4)."
      ],
      [
       "Hard Drive",
       "The hard disk is secondary storage that keeps data permanently; it does not fit the description (L2, Hard disk)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "What is the name given to the computer's short-term memory that is lost when the computer is turned off?",
     "o": [
      [
       "CPU",
       "The CPU is the processor that carries out instructions; it does not match the description (L2, Central processing unit)."
      ],
      [
       "Hardware",
       "Hardware is the general name for all the physical parts, not the specific part asked about (L2, Hardware)."
      ],
      [
       "RAM",
       "Correct. RAM is volatile in nature: its data is erased once the power is turned off (L2, Primary memory)."
      ],
      [
       "Processor",
       "Processor is another name for the CPU: it processes data, it is not a memory (L2, Central processing unit)."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "One Kind of primary memory That is NOT volatile in nature is .........",
     "o": [
      [
       "RAM",
       "RAM is primary memory, but it is volatile: the data is erased when the power is off (L2, Primary memory)."
      ],
      [
       "ROM",
       "Correct. Primary memory is RAM and ROM; ROM stays active whether the power is on or off, so it is not volatile (L2, Primary memory)."
      ],
      [
       "Cash memory",
       "Cache is very fast but it is volatile too, so it loses its content without power. ‡"
      ],
      [
       "Hard disk",
       "The hard disk is non-volatile, but it is secondary memory, not primary (L2, Types of computer memory)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "One of the following is NOT an output device.",
     "o": [
      [
       "Screen",
       "The screen (monitor) is the most familiar output device (L2, Output devices examples)."
      ],
      [
       "Speakers",
       "Speakers give sound out of the computer; they are in the list of output devices (L2, Output devices examples)."
      ],
      [
       "Mic",
       "Correct. The microphone is in the list of input devices: it brings sound into the computer (L2, Example of input devices)."
      ],
      [
       "Printer",
       "The printer transfers data from the computer onto paper, which is output (L2, Printer)."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24"
    },
    {
     "q": "Cash Memory Stores data and programs.......................",
     "o": [
      [
       "Continuously",
       "The word does not describe any memory type in the lecture; memory is temporary or permanent (L2, Primary and secondary memory)."
      ],
      [
       "Temporarily",
       "Correct. Cache is a small, very fast memory close to the CPU that holds the data in use now (L2, Sheet 4), and it is volatile, so it stores temporarily. ‡"
      ],
      [
       "permanently",
       "Permanent storage is secondary memory (hard disk, optical disk, flash) and ROM, not cache (L2, Secondary memory)."
      ],
      [
       "Locally",
       "Where the memory is placed is not how long it keeps the data, which is what the sentence asks. ‡"
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The responsible part of logical operations is .......",
     "o": [
      [
       "CPU",
       "The ALU is inside the CPU, but the question asks for the part itself, not the whole unit (L2, CPU components)."
      ],
      [
       "ALU",
       "Correct. The ALU (Arithmetic Logic Unit) executes all arithmetic and logical operations, such as comparing numbers, letters or special characters (L2, ALU)."
      ],
      [
       "CU",
       "The control unit controls and co-ordinates the components; that is not what is asked (L2, Control unit)."
      ],
      [
       "Software",
       "Software means programs, instructions and data, not a physical part (L2, Software)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Midterm 2023/24"
    },
    {
     "q": "Part of a computer that allows a user to put information into the computer is called......",
     "o": [
      [
       "Output Device",
       "An output device shows results to the user; it does the opposite direction of input (L2, Output unit)."
      ],
      [
       "Software",
       "Software means programs, instructions and data, not a physical part (L2, Software)."
      ],
      [
       "Operating System",
       "An operating system controls and manages the hardware and the running programs; that is a different job (L7, Operating systems)."
      ],
      [
       "Input Device",
       "Correct. An input device is hardware equipment that provides data and control signals to the computer, such as the keyboard and the mouse (L2, Input devices)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24"
    },
    {
     "q": "Stores data and programs permanently",
     "o": [
      [
       "ALU",
       "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU)."
      ],
      [
       "Input devices",
       "Input devices bring data into the computer; they do not store or process it (L2, Input devices)."
      ],
      [
       "Cash memory",
       "Cache keeps data only while the power is on and only for a short time, so it is not permanent. ‡"
      ],
      [
       "Hard disk",
       "Correct. Secondary memory stores data and programs permanently, and the hard disk is its first example (L2, Secondary memory)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24, Midterm 2023/24"
    },
    {
     "q": "The physical parts of a computer are termed as ____________.",
     "o": [
      [
       "Hardware",
       "Correct. Computer hardware is the collection of physical elements (tangible objects) that constitutes a computer system (L2, Hardware)."
      ],
      [
       "Hard Drive",
       "The hard drive is only one of the physical parts, used for storage (L2, Hard disk)."
      ],
      [
       "Disk Drive",
       "A disk drive is one storage device, not the name of all the physical parts (L2, Hard disk)."
      ],
      [
       "Software",
       "Software means programs, instructions and data, not a physical part (L2, Software)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Used to accomplish specific tasks other than just running the computer system.",
     "o": [
      [
       "Application Software",
       "Correct. Application software is used to accomplish specific tasks other than just running the computer system. This is the exact sentence of the slide (L2, Application software)."
      ],
      [
       "System Software",
       "System software controls and manages the hardware itself, such as Windows (L2, System software)."
      ],
      [
       "Instruction",
       "An instruction is one single command inside a program, not a whole type of software (L1, Computer basics)."
      ],
      [
       "Data",
       "Data are raw, unorganized facts; they do not perform any task themselves (L1, Data and information)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24, Midterm 2023/24"
    },
    {
     "q": "Controls and co-ordinates computer components",
     "o": [
      [
       "RAM",
       "RAM is the temporary, volatile main memory, so it does not fit the description (L2, Primary memory)."
      ],
      [
       "Registers",
       "Registers are the very fast storage area that holds the data to be executed next (L2, Registers)."
      ],
      [
       "CU",
       "Correct. Control Unit (CU): controls and co-ordinates computer components (L2, Control unit)."
      ],
      [
       "ALU",
       "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU)."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24, Midterm 2023/24"
    },
    {
     "q": "Location in which data, instructions, and information are held for future use is......",
     "o": [
      [
       "ALU",
       "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU)."
      ],
      [
       "Memory",
       "Correct. Memory is the only choice that holds data and instructions; the other three are the processor and its parts (L2, Primary memory; L1, Computer basics). The word \"storage\" would be more exact for future use, but it is not offered. ‡"
      ],
      [
       "CU",
       "The control unit controls and co-ordinates the components; that is not what is asked (L2, Control unit)."
      ],
      [
       "Processor",
       "The processor works on the data; it is not the place where they are held (L2, Central processing unit)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24"
    },
    {
     "q": ".......... is the collection of physical elements",
     "o": [
      [
       "Software",
       "Software means programs, instructions and data, not a physical part (L2, Software)."
      ],
      [
       "Hardware",
       "Correct. Computer hardware is the collection of physical elements (tangible objects) that constitutes a computer system (L2, Hardware)."
      ],
      [
       "Operating System",
       "An operating system controls and manages the hardware and the running programs; that is a different job (L7, Operating systems)."
      ],
      [
       "ALU",
       "The ALU is one part of the CPU, not the whole collection of physical elements (L2, ALU)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24"
    },
    {
     "q": "One Kind of primary memory It is NOT volatile in nature is .........",
     "o": [
      [
       "RAM",
       "RAM is primary memory, but it is volatile: the data is erased when the power is off (L2, Primary memory)."
      ],
      [
       "ROM",
       "Correct. Primary memory is RAM and ROM; ROM stays active whether the power is on or off (L2, Primary memory)."
      ],
      [
       "Cash memory",
       "Cache is very fast but it is volatile too, so it loses its content without power. ‡"
      ],
      [
       "Hard-disk",
       "The hard disk is non-volatile, but it is secondary memory, not primary (L2, Types of computer memory)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24"
    },
    {
     "q": "One of the following NOT hardware Component",
     "o": [
      [
       "Input Devices",
       "Input devices are the first of the five computer units, so they are hardware (L2, Computer units)."
      ],
      [
       "Output Devices",
       "Output devices are one of the five computer units, so they are hardware (L2, Computer units)."
      ],
      [
       "Internet",
       "Correct. The hardware units are input, CPU, primary memory, secondary storage and output (L2, Computer units). The Internet is a communication system between networks, not a component of the computer (L6, The Internet)."
      ],
      [
       "CPU",
       "The CPU is the central processing unit, one of the five hardware units (L2, Computer units)."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24"
    },
    {
     "q": "Stores the data that is to be executed next.",
     "o": [
      [
       "RAM",
       "RAM stores the running programs and data in general; the data executed next is held in the registers (L2, Registers)."
      ],
      [
       "Registers",
       "Correct. Registers: stores the data that is to be executed next, \"very fast storage area\". This is the exact sentence of the slide (L2, Registers)."
      ],
      [
       "CU",
       "The control unit controls and co-ordinates the components; that is not what is asked (L2, Control unit)."
      ],
      [
       "ALU",
       "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24"
    },
    {
     "q": "One Kind of primary memory It is volatile in nature is .........",
     "o": [
      [
       "RAM",
       "Correct. RAM is volatile in nature: the data is erased once the power is turned off (L2, Primary memory)."
      ],
      [
       "ROM",
       "ROM is permanent memory: it keeps its content with the power off, so it does not fit here (L2, Primary memory)."
      ],
      [
       "Cash memory",
       "Cache is volatile too, but the lecture lists only two kinds of primary memory, RAM and ROM (L2, Types of computer memory). ‡"
      ],
      [
       "Hard-disk",
       "The hard disk is secondary storage that keeps data permanently; it does not fit the description (L2, Hard disk)."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24"
    },
    {
     "q": "Operating System represents",
     "o": [
      [
       "Application Software",
       "Application software does specific tasks for the user, such as Word or Excel (L2, Application software)."
      ],
      [
       "System Software",
       "Correct. System software: known as operating system, responsible for controlling, integrating and managing the hardware components (L2, System software)."
      ],
      [
       "Instruction",
       "An instruction is one single command inside a program, not a whole type of software (L1, Computer basics)."
      ],
      [
       "Data",
       "Data are raw, unorganized facts; they do not perform any task themselves (L1, Data and information)."
      ]
     ],
     "a": 1,
     "src": "Midterm 2023/24"
    },
    {
     "q": "................ is a small piece of semi-conducting material on which integrated circuits are etched.",
     "o": [
      [
       "CD",
       "A CD is an optical disc that stores up to 700 MB using laser light (L2, Optical disk)."
      ],
      [
       "Flash memory",
       "Flash memory is a kind of storage made of chips, not the name of the piece itself (L2, Flash disk)."
      ],
      [
       "Chip",
       "Correct. Chip: a small piece of semi-conducting material on which integrated circuits are etched (L2, Sheet 4 Q3)."
      ],
      [
       "Software",
       "Software means programs, instructions and data, not a physical part (L2, Software)."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "The physical parts of a computer are collectively known as hardware.",
     "o": [
      [
       "True",
       "Correct. Computer hardware is the collection of physical elements (tangible objects) that constitutes a computer system (L2, Hardware)."
      ],
      [
       "False",
       "Sheet 1 has the same sentence with the word software, and that one is false; here the word is hardware (L2, Sheet 1 Q2)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "System software performs specific tasks or applications.",
     "o": [
      [
       "True",
       "The sentence is the definition of application software, for example Word or Excel (L2, Application software)."
      ],
      [
       "False",
       "Correct. Specific tasks are the job of application software. System software controls, integrates and manages the hardware components (L2, System software and Application software)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "Registers is a high-speed memory built into the CPU; used by the CPU.",
     "o": [
      [
       "True",
       "Correct. This is the exact sentence of the sheet, and it is marked true there (L2, Sheet 4 Q2; Registers)."
      ],
      [
       "False",
       "Registers are one of the three main parts of the CPU, so they are inside it, not outside like RAM (L2, CPU components)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "System clock is a timing mechanism within the computer system that synchronizes the computer’s operations.",
     "o": [
      [
       "True",
       "Correct. This is the exact sentence of the sheet, and it is marked true there (L2, Sheet 4 Q2). Its speed is measured in MHz or GHz."
      ],
      [
       "False",
       "Nothing in it is wrong: the clock gives the regular beat that keeps all the operations in step (L2, Sheet 4 Q2)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "ROM (read-only memory) is erasable chips located on the motherboard.",
     "o": [
      [
       "True",
       "The location is right, but the word \"erasable\" is wrong: the data on ROM is permanent (L2, Primary memory)."
      ],
      [
       "False",
       "Correct. ROM is nonvolatile chips located on the motherboard into which data or programs have been permanently stored (L2, Sheet 4 Q3), and it does not allow the data to be modified (L2, Primary memory)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "MS Word and EXCEL are examples of application software.",
     "o": [
      [
       "True",
       "Correct. Microsoft Word (word processing) and Microsoft Excel (spreadsheet) are in the list of application software examples (L2, Application vs system software table)."
      ],
      [
       "False",
       "System software would be Windows, Linux, Unix, Mac OSX and DOS, not Word and Excel (L2, System software)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The ASCII code uses 6 bits to code 128 characters.",
     "o": [
      [
       "True",
       "The number of characters (128) is right, but 6 bits can represent only 64 different codes (L3, Sheet 2 Q3)."
      ],
      [
       "False",
       "Correct. 128 = 2<sup>7</sup>, so the ASCII code uses 7 bits. With 6 bits we get only 2<sup>6</sup> = 64 characters. ‡ The same counting rule is in Sheet 2 Q3 (L3)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "Unicode stands for (universal International coding).",
     "o": [
      [
       "True",
       "Correct. The book calls Unicode a \"universal coding standard\" (Book, Ch. 2), and its exercise calls it \"an international coding system for text-based data using any written language\", so the course reads the name this way. The word \"stands for\" is loose, because Unicode is a name and not an abbreviation ‡."
      ],
      [
       "False",
       "The phrase gives the idea behind the name: universal and international, unlike ASCII, which covers only 128 characters. ‡"
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "Motherboard is the main circuit board inside the system unit.",
     "o": [
      [
       "True",
       "Correct. This is the exact sentence of the sheet: the motherboard is the main circuit board inside the system unit (L2, Sheet 4 Q3)."
      ],
      [
       "False",
       "It is not one part among many: the CPU, the memory and the expansion slots are all on it (L2, Sheet 1 Q3)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "Examples of output devices are:",
     "o": [
      [
       "Screen.",
       "True, but the printer and the speaker are output devices too, so the answer is all of them (L2, Output devices examples)."
      ],
      [
       "Pinter.",
       "True (it means Printer), but the screen and the speaker are output devices too (L2, Output devices examples)."
      ],
      [
       "Speaker.",
       "True, but the screen and the printer are output devices too, so the answer is all of them (L2, Output devices examples)."
      ],
      [
       "All of These.",
       "Correct. Monitor, printers (all types) and speakers are all in the list of output devices (L2, Output devices examples)."
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    },
    {
     "q": "Which of the following is known as brain of computer?",
     "o": [
      [
       "Control Unit",
       "The control unit is only one part inside the CPU; the brain is the whole CPU (L2, CPU components)."
      ],
      [
       "Monitor",
       "The monitor is an output device that only shows the results (L2, Output devices examples)."
      ],
      [
       "Arithmetic and logic unit",
       "The ALU is only the part of the CPU that calculates and compares, not the whole brain (L2, ALU)."
      ],
      [
       "Central Processing Unit",
       "Correct. The CPU is responsible for all functions and processes of the computer (L2, Central processing unit), so it is called the brain. ‡"
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    },
    {
     "q": "The computer abbreviation KB usually means",
     "o": [
      [
       "Key Block",
       "This is not a unit; in storage units K is kilo and B is byte (L2, Storage units)."
      ],
      [
       "Kilo Byte",
       "Correct. KB = kilobyte = 1024 bytes (L2, Storage units)."
      ],
      [
       "Kernel Boot",
       "The kernel is loaded while booting, but KB is a unit of storage size, not a booting term (L7, Booting)."
      ],
      [
       "Kilo Bit",
       "Kilobit is written Kb with a small b; the capital B is for byte. ‡"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "1 Byte =?",
     "o": [
      [
       "7 bits",
       "7 bits is the length of a basic ASCII code, not of a byte. ‡ A byte is 8 bits (L2, Storage units)."
      ],
      [
       "8 bits",
       "Correct. 1 byte = 8 bits, enough for a number from 0 to 255 (L2, Storage units)."
      ],
      [
       "2 bits",
       "2 bits can hold only 4 different values; a byte holds the numbers from 0 to 255 (L2, Size example)."
      ],
      [
       "4 bits",
       "4 bits is a nibble, half a byte; it is one hexadecimal digit (L3, Hexadecimal). ‡"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "Which of the following is/are operating systems:",
     "o": [
      [
       "DOS",
       "DOS is an operating system, but Windows and Unix are too, so one name is not enough (L2, System software)."
      ],
      [
       "Windows",
       "Windows is an operating system, but DOS and Unix are too, so one name is not enough (L2, System software)."
      ],
      [
       "Unix",
       "Unix is an operating system, but DOS and Windows are too, so one name is not enough (L2, System software)."
      ],
      [
       "All of these",
       "Correct. The list of system software examples is Microsoft Windows, Linux, Unix, Mac OSX and DOS (L2, System software)."
      ]
     ],
     "a": 3,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 3,
   "title": "Number Systems and Conversions",
   "notes": [
    {
     "h": "Number systems: base, digits and the four systems (table)",
     "pts": [
      "A <b>number system</b> represents values with a set of symbols called <b>digits</b>.",
      "<b>Base (radix):</b> the number of digits allowed in the system. The biggest single digit is always base − 1.",
      "<b>Decimal:</b> base 10, digits 0 to 9. This is the system we use every day. Example (536)<sub>10</sub>.",
      "<b>Binary:</b> base 2, only 0 and 1. It is the only system the computer itself uses, and <b>machine language</b> is written in binary codes only. Example (110100)<sub>2</sub>.",
      "<b>Bit</b> is short for <b>binary digit</b>: one 0 or one 1. It is the smallest unit of data. 8 bits = 1 byte.",
      "<b>Octal:</b> base 8, digits 0 to 7. The digits 8 and 9 do not exist in it. Example (121)<sub>8</sub>.",
      "<b>Hexadecimal (hexa):</b> base 16. It mixes the ten decimal digits 0 to 9 with six letters: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. Example (D1CE)<sub>16</sub>.",
      "The base is written as a small number after the brackets: (101)<sub>2</sub> is five, but (101)<sub>10</sub> is one hundred and one. Always write it in the exam."
     ],
     "table": [
      [
       "System",
       "Base",
       "Digits (range)",
       "Biggest digit",
       "Bits per digit"
      ],
      [
       "Decimal",
       "10",
       "0 to 9",
       "9",
       "no fixed number ‡"
      ],
      [
       "Binary",
       "2",
       "0, 1",
       "1",
       "1"
      ],
      [
       "Octal",
       "8",
       "0 to 7",
       "7",
       "3"
      ],
      [
       "Hexadecimal",
       "16",
       "0 to 9, A to F",
       "F = 15",
       "4"
      ]
     ]
    },
    {
     "h": "Counting from 0 to 23 in the four systems",
     "pts": [
      "The rule of counting is the same in every base: when a place reaches its biggest digit, it goes back to 0 and the next place on the left grows by 1.",
      "So after 7 octal writes 10, and after F hexadecimal writes 10. (10)<sub>2</sub> = (2)<sub>10</sub>, (10)<sub>8</sub> = (8)<sub>10</sub>, (10)<sub>16</sub> = (16)<sub>10</sub>: \"10\" always means the base itself.",
      "Learn rows 0 to 15 by heart: they are the 3-bit and 4-bit tables used in every quick conversion."
     ],
     "table": [
      [
       "Decimal",
       "Binary",
       "Octal",
       "Hexadecimal"
      ],
      [
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "2",
       "10",
       "2",
       "2"
      ],
      [
       "3",
       "11",
       "3",
       "3"
      ],
      [
       "4",
       "100",
       "4",
       "4"
      ],
      [
       "5",
       "101",
       "5",
       "5"
      ],
      [
       "6",
       "110",
       "6",
       "6"
      ],
      [
       "7",
       "111",
       "7",
       "7"
      ],
      [
       "8",
       "1000",
       "10",
       "8"
      ],
      [
       "9",
       "1001",
       "11",
       "9"
      ],
      [
       "10",
       "1010",
       "12",
       "A"
      ],
      [
       "11",
       "1011",
       "13",
       "B"
      ],
      [
       "12",
       "1100",
       "14",
       "C"
      ],
      [
       "13",
       "1101",
       "15",
       "D"
      ],
      [
       "14",
       "1110",
       "16",
       "E"
      ],
      [
       "15",
       "1111",
       "17",
       "F"
      ],
      [
       "16",
       "10000",
       "20",
       "10"
      ],
      [
       "17",
       "10001",
       "21",
       "11"
      ],
      [
       "18",
       "10010",
       "22",
       "12"
      ],
      [
       "19",
       "10011",
       "23",
       "13"
      ],
      [
       "20",
       "10100",
       "24",
       "14"
      ],
      [
       "21",
       "10101",
       "25",
       "15"
      ],
      [
       "22",
       "10110",
       "26",
       "16"
      ],
      [
       "23",
       "10111",
       "27",
       "17"
      ]
     ],
     "fig": [
      "ic-count"
     ],
     "figAt": {
      "ic-count": 1
     },
     "figH": {
      "ic-count": "One counter, four systems: press +1"
     }
    },
    {
     "h": "Place value, MSB and LSB",
     "pts": [
      "In a <b>positional</b> system the value of a digit depends on its place: digit × base<sup>position</sup>. Decimal, binary, octal and hexadecimal are all positional. <b>Roman numbers are not</b> positional.",
      "Positions are counted from the point: 0, 1, 2, 3 ... going left, and −1, −2, −3 ... going right.",
      "<b>Example (deck):</b> in (1259)<sub>10</sub> the 2 is in position 2, so it is worth 2×10<sup>2</sup> = 200.",
      "<b>Same digits in another base:</b> in (1257)<sub>8</sub> the 2 is worth 2×8<sup>2</sup> = 128.",
      "<b>MSB</b> = most significant bit: the leftmost bit, with the largest place value. <b>LSB</b> = least significant bit: the rightmost bit, with the smallest place value.",
      "<b>Example (Sheet 2):</b> in 10100 the MSB is 1 and the LSB is 0.",
      "If the LSB is 1 the whole number is odd; if it is 0 the number is even."
     ],
     "table": [
      [
       "Position",
       "4",
       "3",
       "2",
       "1",
       "0",
       "−1",
       "−2",
       "−3"
      ],
      [
       "Binary",
       "16",
       "8",
       "4",
       "2",
       "1",
       "0.5",
       "0.25",
       "0.125"
      ],
      [
       "Octal",
       "4096",
       "512",
       "64",
       "8",
       "1",
       "0.125",
       "0.015625",
       "0.001953125"
      ],
      [
       "Hexadecimal",
       "65536",
       "4096",
       "256",
       "16",
       "1",
       "0.0625",
       "0.00390625",
       "0.000244140625"
      ]
     ],
     "formula": [
      "value of a digit = digit x base^position",
      "number = sum of all the digit values"
     ],
     "fig": [
      "ic-weights"
     ],
     "figAt": {
      "ic-weights": 6
     },
     "figH": {
      "ic-weights": "Switch the bits and watch the value"
     }
    },
    {
     "h": "The map: which method for which conversion",
     "pts": [
      "There are 12 conversions among the four systems but only <b>four methods</b>. First decide the method from the table, then calculate.",
      "<b>To decimal:</b> multiply by the powers of the base you come <b>from</b>. <b>From decimal:</b> divide by the base you go <b>to</b>.",
      "<b>Between binary and octal or hexadecimal:</b> no arithmetic, only groups of 3 bits (because 2<sup>3</sup> = 8) or 4 bits (because 2<sup>4</sup> = 16).",
      "<b>Between octal and hexadecimal:</b> pass through binary.",
      "Longer roads are also right: decimal to binary, then group into octal or hexadecimal; or octal to binary, then to decimal. Student notes solve many examples that way. Use one road to solve and the other to check."
     ],
     "table": [
      [
       "From",
       "To",
       "Method"
      ],
      [
       "binary, octal, hexadecimal",
       "decimal",
       "multiply each digit by its place value and add"
      ],
      [
       "decimal (whole part)",
       "binary, octal, hexadecimal",
       "divide by the new base, read remainders bottom to top"
      ],
      [
       "decimal (fraction)",
       "binary, octal, hexadecimal",
       "multiply by the new base, read whole digits top to bottom"
      ],
      [
       "binary",
       "octal / hexadecimal",
       "groups of 3 bits / 4 bits, starting at the point"
      ],
      [
       "octal / hexadecimal",
       "binary",
       "each digit becomes 3 bits / 4 bits"
      ],
      [
       "octal",
       "hexadecimal (and back)",
       "through binary"
      ]
     ],
     "fig": [
      "ic-map"
     ],
     "figAt": {
      "ic-map": 3
     },
     "figH": {
      "ic-map": "The map: choose a road, get the method"
     }
    },
    {
     "h": "Binary to decimal (whole numbers and fractions)",
     "pts": [
      "<b>Steps:</b> (1) write the place values above the bits: 1, 2, 4, 8, 16 ... from the point to the left, and 0.5, 0.25, 0.125, 0.0625 ... from the point to the right; (2) add the values that have a 1 under them.",
      "<b>Example 1 (lab):</b> (1010111)<sub>2</sub> = (87)<sub>10</sub><br>1×64 + 0×32 + 1×16 + 0×8 + 1×4 + 1×2 + 1×1<br>= 64 + 0 + 16 + 0 + 4 + 2 + 1 = 87",
      "<b>Example 2 (lab, try to solve):</b> (1011100)<sub>2</sub> = (92)<sub>10</sub><br>1×64 + 0×32 + 1×16 + 1×8 + 1×4 + 0×2 + 0×1<br>= 64 + 0 + 16 + 8 + 4 + 0 + 0 = 92",
      "<b>Example 3 (fraction):</b> (10100.101)<sub>2</sub> = (20.625)<sub>10</sub><br>1×16 + 0×8 + 1×4 + 0×2 + 0×1 + 1×0.5 + 0×0.25 + 1×0.125<br>= 16 + 0 + 4 + 0 + 0 + 0.5 + 0 + 0.125 = 20.625",
      "<b>Example 4:</b> (10110100.11)<sub>2</sub> = (180.75)<sub>10</sub><br>Whole: 128 + 32 + 16 + 4 = 180. Fraction: 0.5 + 0.25 = 0.75. The scanned student summary first writes 181 for the whole part; 180.75 is right ‡.",
      "<b>Example 5 (Sheet 2):</b> (101111.0111)<sub>2</sub> = (47.4375)<sub>10</sub><br>Whole: 32 + 8 + 4 + 2 + 1 = 47. Fraction: 0.25 + 0.125 + 0.0625 = 0.4375.",
      "<b>More, all checked:</b> (10101)<sub>2</sub> = (21)<sub>10</sub>, (11101)<sub>2</sub> = (29)<sub>10</sub>, (11011)<sub>2</sub> = (27)<sub>10</sub>, (100110)<sub>2</sub> = (38)<sub>10</sub>, (1110101)<sub>2</sub> = (117)<sub>10</sub>, (10011100)<sub>2</sub> = (156)<sub>10</sub>, (10001000)<sub>2</sub> = (136)<sub>10</sub>, (11110000.101)<sub>2</sub> = (240.625)<sub>10</sub>, (0.0111)<sub>2</sub> = (0.4375)<sub>10</sub>.",
      "<b>Common mistake:</b> reading .101 as \"one hundred and one\". The fraction bits are 0.5, 0.25, 0.125, never ordinary decimal places."
     ],
     "formula": [
      "binary place values:",
      "... 64 32 16 8 4 2 1 . 0.5 0.25 0.125 0.0625"
     ],
     "fig": [
      "ic-bin-dec"
     ],
     "figAt": {
      "ic-bin-dec": 0
     },
     "figH": {
      "ic-bin-dec": "Binary to decimal calculator"
     }
    },
    {
     "h": "Octal to decimal and hexadecimal to decimal",
     "pts": [
      "Same method as binary, only the powers change: 1, 8, 64, 512 ... for octal and 1, 16, 256, 4096 ... for hexadecimal. In hexadecimal change every letter to its number first.",
      "<b>Octal 1 (lab):</b> (723)<sub>8</sub> = (467)<sub>10</sub><br>7×64 + 2×8 + 3×1<br>= 448 + 16 + 3 = 467",
      "<b>Octal 2 (Sheet 2):</b> (675)<sub>8</sub> = (445)<sub>10</sub><br>6×64 + 7×8 + 5×1<br>= 384 + 56 + 5 = 445",
      "<b>Octal 3 (fraction):</b> (24.5)<sub>8</sub> = (20.625)<sub>10</sub><br>2×8 + 4×1 + 5×0.125<br>= 16 + 4 + 0.625 = 20.625<br>The student summary writes 0.0625 for the fraction; 5×0.125 = 0.625 is right ‡.",
      "<b>Hexadecimal 1 (lab):</b> (3A)<sub>16</sub> = (58)<sub>10</sub><br>3×16 + 10×1<br>= 48 + 10 = 58",
      "<b>Hexadecimal 2 (lab, try to solve):</b> (1BD)<sub>16</sub> = (445)<sub>10</sub><br>1×256 + 11×16 + 13×1<br>= 256 + 176 + 13 = 445",
      "<b>Hexadecimal 3 (Sheet 2):</b> (15C)<sub>16</sub> = (348)<sub>10</sub><br>1×256 + 5×16 + 12×1<br>= 256 + 80 + 12 = 348",
      "<b>Hexadecimal 4 (fraction):</b> (D5.21)<sub>16</sub> = (213.12890625)<sub>10</sub><br>13×16 + 5×1 + 2×0.0625 + 1×0.00390625<br>= 208 + 5 + 0.125 + 0.00390625 = 213.12890625<br>The first place after the point is 1/16 = 0.0625 and the second is 1/256 = 0.00390625. The student summary writes 1.25391 for the fraction, which cannot be: a fraction is always less than 1 ‡.",
      "<b>More, all checked:</b> (127)<sub>8</sub> = (87)<sub>10</sub>, (234)<sub>8</sub> = (156)<sub>10</sub>, (356)<sub>8</sub> = (238)<sub>10</sub>, (57)<sub>8</sub> = (47)<sub>10</sub>, (47.1)<sub>8</sub> = (39.125)<sub>10</sub>.",
      "<b>A zero digit still keeps its place:</b> (4056)<sub>8</sub> starts at 4×512, not 4×64."
     ],
     "formula": [
      "octal:       ... 512 64 8 1 . 0.125 0.015625",
      "hexadecimal: ... 4096 256 16 1 . 0.0625 0.00390625"
     ],
     "fig": [
      "ic-base-dec"
     ],
     "figAt": {
      "ic-base-dec": 0
     },
     "figH": {
      "ic-base-dec": "Octal and hexadecimal to decimal calculator"
     }
    },
    {
     "h": "Decimal to binary: repeated division by 2",
     "pts": [
      "<b>Steps:</b> (1) divide the number by 2; (2) write the remainder: 1 if the number is odd, 0 if it is even; (3) keep only the whole part of the result and divide again; (4) stop when the quotient is 0; (5) read the remainders <b>from bottom to top</b>.",
      "<b>Example 1 (lab):</b> (87)<sub>10</sub> = (1010111)<sub>2</sub><br><pre>87 / 2 = 43  r 1\n43 / 2 = 21  r 1\n21 / 2 = 10  r 1\n10 / 2 =  5  r 0\n 5 / 2 =  2  r 1\n 2 / 2 =  1  r 0\n 1 / 2 =  0  r 1</pre><br>Bottom to top: 1010111. Check: 64 + 16 + 4 + 2 + 1 = 87.",
      "<b>Example 2 (lab, try to solve):</b> (20)<sub>10</sub> = (10100)<sub>2</sub><br><pre>20 / 2 = 10  r 0\n10 / 2 =  5  r 0\n 5 / 2 =  2  r 1\n 2 / 2 =  1  r 0\n 1 / 2 =  0  r 1</pre><br>Check: 16 + 4 = 20.",
      "<b>Example 3:</b> (156)<sub>10</sub> = (10011100)<sub>2</sub><br><pre>156 / 2 =  78  r 0\n 78 / 2 =  39  r 0\n 39 / 2 =  19  r 1\n 19 / 2 =   9  r 1\n  9 / 2 =   4  r 1\n  4 / 2 =   2  r 0\n  2 / 2 =   1  r 0\n  1 / 2 =   0  r 1</pre><br>Check: 128 + 16 + 8 + 4 = 156.",
      "<b>Example 4:</b> (179)<sub>10</sub> = (10110011)<sub>2</sub><br><pre>179 / 2 =  89  r 1\n 89 / 2 =  44  r 1\n 44 / 2 =  22  r 0\n 22 / 2 =  11  r 0\n 11 / 2 =   5  r 1\n  5 / 2 =   2  r 1\n  2 / 2 =   1  r 0\n  1 / 2 =   0  r 1</pre><br>Check: 128 + 32 + 16 + 2 + 1 = 179.",
      "When the number becomes 1, the last line is 1 / 2 = 0 remainder 1. This last remainder is the <b>MSB</b>, so a whole number bigger than 0 always starts with 1.",
      "<b>More, all checked:</b> (17)<sub>10</sub> = (10001)<sub>2</sub>, (21)<sub>10</sub> = (10101)<sub>2</sub>, (31)<sub>10</sub> = (11111)<sub>2</sub>, (33)<sub>10</sub> = (100001)<sub>2</sub>, (49)<sub>10</sub> = (110001)<sub>2</sub>, (63)<sub>10</sub> = (111111)<sub>2</sub>.",
      "<b>Quick way ‡:</b> take away the biggest power of 2 each time: 87 = 64 + 16 + 4 + 2 + 1, so put 1 under these places and 0 under the others."
     ],
     "formula": [
      "N / 2 -> quotient and remainder",
      "repeat until the quotient is 0",
      "answer = remainders from bottom to top"
     ],
     "fig": [
      "ic-dec-bin"
     ],
     "figAt": {
      "ic-dec-bin": 0
     },
     "figH": {
      "ic-dec-bin": "Decimal to binary: divide by 2, line by line"
     }
    },
    {
     "h": "Decimal to binary with a fraction: repeated multiplication by 2",
     "pts": [
      "<b>Split the number at the point.</b> The whole part uses division. The fraction uses multiplication. Join the two answers with a point.",
      "<b>Steps for the fraction:</b> (1) multiply the fraction by 2; (2) the whole digit of the result (0 or 1) is the next binary digit; (3) keep only the new fraction and multiply again; (4) stop when the fraction is 0, or after the number of digits you need; (5) read the digits <b>from top to bottom</b>.",
      "<b>Example 1:</b> (20.625)<sub>10</sub> = (10100.101)<sub>2</sub><br>20 gives 10100, then:<br><pre>0.625 x 2 = 1.25  -&gt; 1\n0.25 x 2 = 0.5  -&gt; 0\n0.5 x 2 = 1  -&gt; 1</pre><br>Check: 0.5 + 0.125 = 0.625.",
      "<b>Example 2:</b> (55.75)<sub>10</sub> = (110111.11)<sub>2</sub><br>55 gives 110111, then:<br><pre>0.75 x 2 = 1.5  -&gt; 1\n0.5 x 2 = 1  -&gt; 1</pre>",
      "<b>Example 3:</b> (133.25)<sub>10</sub> = (10000101.01)<sub>2</sub><br>133 gives 10000101, then:<br><pre>0.25 x 2 = 0.5  -&gt; 0\n0.5 x 2 = 1  -&gt; 1</pre><br>The first digit is 0 and must be written.",
      "<b>Example 4 (never ends):</b> (42.55)<sub>10</sub> = (101010.10001100...)<sub>2</sub><br>42 gives 101010, then:<br><pre>0.55 x 2 = 1.1  -&gt; 1\n0.1 x 2 = 0.2  -&gt; 0\n0.2 x 2 = 0.4  -&gt; 0\n0.4 x 2 = 0.8  -&gt; 0\n0.8 x 2 = 1.6  -&gt; 1\n0.6 x 2 = 1.2  -&gt; 1\n0.2 x 2 = 0.4  -&gt; 0\n0.4 x 2 = 0.8  -&gt; 0</pre><br>0.2 has come back, so the digits 0011 repeat for ever. Write some digits, then three dots. The student summary puts a digit 2 inside this answer; binary has no 2 ‡.",
      "<b>Example 5 (Sheet 2):</b> (67.24)<sub>10</sub> = (1000011.0011110101...)<sub>2</sub><br>67 gives 1000011, then:<br><pre>0.24 x 2 = 0.48  -&gt; 0\n0.48 x 2 = 0.96  -&gt; 0\n0.96 x 2 = 1.92  -&gt; 1\n0.92 x 2 = 1.84  -&gt; 1\n0.84 x 2 = 1.68  -&gt; 1\n0.68 x 2 = 1.36  -&gt; 1\n0.36 x 2 = 0.72  -&gt; 0\n0.72 x 2 = 1.44  -&gt; 1\n0.44 x 2 = 0.88  -&gt; 0\n0.88 x 2 = 1.76  -&gt; 1</pre><br>The sheet solution stops after these ten digits; the fraction goes on.",
      "<b>Which direction?</b> Division: bottom to top. Multiplication: top to bottom. In both cases the digit found <b>first</b> is the one <b>nearest to the point</b> ‡."
     ],
     "formula": [
      "fraction x 2 -> whole digit + new fraction",
      "repeat until the fraction is 0",
      "answer = whole digits from top to bottom"
     ],
     "fig": [
      "ic-frac-bin"
     ],
     "figAt": {
      "ic-frac-bin": 1
     },
     "figH": {
      "ic-frac-bin": "Decimal with a fraction to binary: multiply by 2"
     }
    },
    {
     "h": "Decimal to octal and decimal to hexadecimal: whole numbers",
     "pts": [
      "Same division method: divide by <b>8</b> for octal and by <b>16</b> for hexadecimal. Read the remainders from bottom to top. A remainder from 10 to 15 is written as a letter A to F.",
      "<b>Finding the remainder, way 1:</b> 156 ÷ 8 = 19.5. Keep 19. Then 19 × 8 = 152 and 156 − 152 = 4, so the remainder is 4.",
      "<b>Finding the remainder, way 2:</b> take the decimal part of 19.5 and multiply it by the base: 0.5 × 8 = 4. Same answer.",
      "<b>Decimal to octal 1 (lab):</b> (156)<sub>10</sub> = (234)<sub>8</sub><br><pre>156 / 8 =  19  r 4\n 19 / 8 =   2  r 3\n  2 / 8 =   0  r 2</pre><br>Check: 2×64 + 3×8 + 4 = 156.",
      "<b>When the number is smaller than the base</b> it comes down as it is, as the last remainder, and the division ends. In 156 the last line is 2 / 8: the quotient is 0 and the remainder is 2.",
      "<b>Decimal to octal 2:</b> (95)<sub>10</sub> = (137)<sub>8</sub><br><pre>95 / 8 = 11  r 7\n11 / 8 =  1  r 3\n 1 / 8 =  0  r 1</pre><br>Check: 64 + 24 + 7 = 95.",
      "<b>Decimal to octal 3 (Sheet 2):</b> (159)<sub>10</sub> = (237)<sub>8</sub><br><pre>159 / 8 =  19  r 7\n 19 / 8 =   2  r 3\n  2 / 8 =   0  r 2</pre><br>Check: 128 + 24 + 7 = 159.",
      "<b>Decimal to hexadecimal 1 (lab):</b> (1000)<sub>10</sub> = (3E8)<sub>16</sub><br><pre>1000 / 16 =   62  r 8\n  62 / 16 =    3  r 14 = E\n   3 / 16 =    0  r 3</pre><br>1000 ÷ 16 = 62.5, and 0.5 × 16 = 8. Check: 3×256 + 14×16 + 8 = 1000.",
      "<b>Decimal to hexadecimal 2:</b> (1516)<sub>10</sub> = (5EC)<sub>16</sub><br><pre>1516 / 16 =   94  r 12 = C\n  94 / 16 =    5  r 14 = E\n   5 / 16 =    0  r 5</pre><br>Check: 5×256 + 14×16 + 12 = 1516.",
      "<b>Through binary (student summary):</b> (120)<sub>10</sub> = (1111000)<sub>2</sub> = (78)<sub>16</sub>. Convert to binary first, then group: 0111 1000.",
      "<b>More, all checked:</b> (39)<sub>10</sub> = (47)<sub>8</sub>, (87)<sub>10</sub> = (127)<sub>8</sub>, (155)<sub>10</sub> = (233)<sub>8</sub>, (43)<sub>10</sub> = (2B)<sub>16</sub>, (188)<sub>10</sub> = (BC)<sub>16</sub>."
     ],
     "formula": [
      "remainder = N - (whole quotient x base)",
      "remainder = (decimal part of N / base) x base"
     ],
     "fig": [
      "ic-dec-base"
     ],
     "figAt": {
      "ic-dec-base": 2
     },
     "figH": {
      "ic-dec-base": "Decimal to octal and hexadecimal: divide by 8 or 16"
     }
    },
    {
     "h": "Decimal fractions to octal and hexadecimal",
     "pts": [
      "Same multiplication method: multiply the fraction by <b>8</b> or by <b>16</b>, take the whole digit, keep the new fraction, and read from top to bottom.",
      "<b>Octal 1:</b> (39.125)<sub>10</sub> = (47.1)<sub>8</sub><br>39 gives 47, and 0.125 × 8 = 1.0, so the digit is 1.",
      "<b>Octal 2:</b> (55.75)<sub>10</sub> = (67.6)<sub>8</sub> because 0.75 × 8 = 6, and (133.25)<sub>10</sub> = (205.2)<sub>8</sub> because 0.25 × 8 = 2. For 133 the student summary writes 241; 2×64 + 0×8 + 5 = 133, so 205 is right ‡.",
      "<b>Octal 3 (never ends):</b> (35.45)<sub>10</sub> = (43.34631...)<sub>8</sub><br><pre>0.45 x 8 = 3.6  -&gt; 3\n0.6 x 8 = 4.8  -&gt; 4\n0.8 x 8 = 6.4  -&gt; 6\n0.4 x 8 = 3.2  -&gt; 3\n0.2 x 8 = 1.6  -&gt; 1</pre>",
      "<b>Octal 4 (never ends):</b> (42.55)<sub>10</sub> = (52.4314631...)<sub>8</sub><br><pre>0.55 x 8 = 4.4  -&gt; 4\n0.4 x 8 = 3.2  -&gt; 3\n0.2 x 8 = 1.6  -&gt; 1\n0.6 x 8 = 4.8  -&gt; 4\n0.8 x 8 = 6.4  -&gt; 6\n0.4 x 8 = 3.2  -&gt; 3\n0.2 x 8 = 1.6  -&gt; 1</pre><br>The student summary forgets the first digit 4 and writes 52.314631; the right answer starts with .4 ‡.",
      "<b>Hexadecimal 1:</b> (43.125)<sub>10</sub> = (2B.2)<sub>16</sub><br>43 gives 2B, and 0.125 × 16 = 2.0, so the digit is 2.",
      "<b>Hexadecimal 2 (never ends):</b> (188.342)<sub>10</sub> = (BC.578D4FD...)<sub>16</sub><br><pre>0.342 x 16 = 5.472  -&gt; 5\n0.472 x 16 = 7.552  -&gt; 7\n0.552 x 16 = 8.832  -&gt; 8\n0.832 x 16 = 13.312  -&gt; 13 = D\n0.312 x 16 = 4.992  -&gt; 4\n0.992 x 16 = 15.872  -&gt; 15 = F\n0.872 x 16 = 13.952  -&gt; 13 = D</pre>",
      "If the question does not say how many digits, write 4 to 6 digits and then three dots; if the digits repeat, say so ‡."
     ],
     "fig": [
      "ic-frac-base"
     ],
     "figAt": {
      "ic-frac-base": 0
     },
     "figH": {
      "ic-frac-base": "Fractions to octal and hexadecimal: multiply by 8 or 16"
     }
    },
    {
     "h": "Binary to octal and octal to binary (groups of 3 bits)",
     "pts": [
      "8 = 2<sup>3</sup>, so one octal digit is exactly 3 bits with the weights <b>4 2 1</b>.",
      "<b>Binary to octal, steps:</b> (1) start at the point (or at the right end) and cut groups of 3 bits going left; (2) if the last group is short, add zeros on its <b>left</b>; (3) add the weights in each group; (4) write the digits side by side, do not add them together.",
      "<b>Example 1 (lab):</b> (010110110)<sub>2</sub> = (266)<sub>8</sub><br><pre>010 110 110\n 2   6   6</pre><br>In 110: 4 + 2 = 6.",
      "<b>Example 2 (lab, try to solve):</b> (10100)<sub>2</sub> = (24)<sub>8</sub><br><pre>010 100\n 2   4</pre><br>One zero was added on the left.",
      "<b>Example 3 (fraction) ‡:</b> (10111.1011)<sub>2</sub> = (27.54)<sub>8</sub><br><pre>010 111 . 101 100\n 2   7  .  5   4</pre><br>After the point the groups go from left to right, and the missing zeros are added on the <b>right</b>.",
      "<b>Octal to binary:</b> write every digit as 3 bits, zeros included.<br><b>Example 4 (lab):</b> (375)<sub>8</sub> = (011111101)<sub>2</sub><br><pre> 3   7   5\n011 111 101</pre>",
      "<b>Example 5 (fraction):</b> (732.41)<sub>8</sub> = (111011010.100001)<sub>2</sub><br><pre> 7   3   2  .  4   1\n111 011 010 . 100 001</pre>",
      "Zeros at the far left of a whole number, or at the far right of a fraction, can be dropped at the end: (011111101)<sub>2</sub> = (11111101)<sub>2</sub>. Zeros <b>inside</b> can never be dropped: (703)<sub>8</sub> = (111000011)<sub>2</sub>.",
      "<b>More, all checked:</b> (100001)<sub>2</sub> = (41)<sub>8</sub>, (110101)<sub>2</sub> = (65)<sub>8</sub>, (247)<sub>8</sub> = (010100111)<sub>2</sub>, (453.76)<sub>8</sub> = (100101011.111110)<sub>2</sub>, (142.753)<sub>8</sub> = (001100010.111101011)<sub>2</sub>."
     ],
     "table": [
      [
       "Octal",
       "Binary (4 2 1)"
      ],
      [
       "0",
       "000"
      ],
      [
       "1",
       "001"
      ],
      [
       "2",
       "010"
      ],
      [
       "3",
       "011"
      ],
      [
       "4",
       "100"
      ],
      [
       "5",
       "101"
      ],
      [
       "6",
       "110"
      ],
      [
       "7",
       "111"
      ]
     ],
     "fig": [
      "ic-oct-groups"
     ],
     "figAt": {
      "ic-oct-groups": 1
     },
     "figH": {
      "ic-oct-groups": "Groups of 3 bits, both ways"
     }
    },
    {
     "h": "Binary to hexadecimal and hexadecimal to binary (groups of 4 bits)",
     "pts": [
      "16 = 2<sup>4</sup>, so one hexadecimal digit is exactly 4 bits with the weights <b>8 4 2 1</b>. Two hexadecimal digits make one byte.",
      "<b>Binary to hexadecimal, steps:</b> cut groups of 4 bits from the point, fill the last group with zeros on the left, add the weights, and change 10 to 15 into letters.",
      "<b>Example 1 (lab):</b> (1010110110)<sub>2</sub> = (2B6)<sub>16</sub><br><pre>0010 1011 0110\n 2    B    6</pre><br>In 1011: 8 + 2 + 1 = 11 = B.",
      "<b>Example 2 (lab, try to solve):</b> (1010101011)<sub>2</sub> = (2AB)<sub>16</sub><br><pre>0010 1010 1011\n 2    A    B</pre>",
      "<b>Example 3:</b> (1101010)<sub>2</sub> = (6A)<sub>16</sub><br><pre>0110 1010\n 6    A</pre><br>One student page writes the answer as 610. That is wrong: 10 must be written as the letter A ‡.",
      "<b>Sheet 2:</b> (1101011)<sub>2</sub> = (6B)<sub>16</sub>, (11011001)<sub>2</sub> = (D9)<sub>16</sub>, (101001101)<sub>2</sub> = (14D)<sub>16</sub>. The last one needs three added zeros: 0001 0100 1101.",
      "<b>Fraction ‡:</b> (110101.101)<sub>2</sub> = (35.A)<sub>16</sub><br><pre>0011 0101 . 1010\n 3    5   .  A</pre><br>After the point, fill with zeros on the right.",
      "<b>Hexadecimal to binary:</b> write every digit as 4 bits.<br><b>Example 4 (lab):</b> (5B)<sub>16</sub> = (01011011)<sub>2</sub><br><pre> 5    B\n0101 1011</pre>",
      "<b>Example 5 (fraction):</b> (4A7.8D)<sub>16</sub> = (010010100111.10001101)<sub>2</sub><br><pre> 4    A    7   .  8    D\n0100 1010 0111 . 1000 1101</pre>",
      "<b>More, all checked:</b> (100001)<sub>2</sub> = (21)<sub>16</sub>, (101111)<sub>2</sub> = (2F)<sub>16</sub>, (12C)<sub>16</sub> = (000100101100)<sub>2</sub>, (15C)<sub>16</sub> = (101011100)<sub>2</sub>, (1AF)<sub>16</sub> = (000110101111)<sub>2</sub>, (7BD)<sub>16</sub> = (011110111101)<sub>2</sub>."
     ],
     "table": [
      [
       "Hexadecimal",
       "Decimal",
       "Binary (8 4 2 1)"
      ],
      [
       "0",
       "0",
       "0000"
      ],
      [
       "1",
       "1",
       "0001"
      ],
      [
       "2",
       "2",
       "0010"
      ],
      [
       "3",
       "3",
       "0011"
      ],
      [
       "4",
       "4",
       "0100"
      ],
      [
       "5",
       "5",
       "0101"
      ],
      [
       "6",
       "6",
       "0110"
      ],
      [
       "7",
       "7",
       "0111"
      ],
      [
       "8",
       "8",
       "1000"
      ],
      [
       "9",
       "9",
       "1001"
      ],
      [
       "A",
       "10",
       "1010"
      ],
      [
       "B",
       "11",
       "1011"
      ],
      [
       "C",
       "12",
       "1100"
      ],
      [
       "D",
       "13",
       "1101"
      ],
      [
       "E",
       "14",
       "1110"
      ],
      [
       "F",
       "15",
       "1111"
      ]
     ],
     "fig": [
      "ic-hex-groups"
     ],
     "figAt": {
      "ic-hex-groups": 1
     },
     "figH": {
      "ic-hex-groups": "Groups of 4 bits, both ways"
     }
    },
    {
     "h": "Octal to hexadecimal and hexadecimal to octal (through binary)",
     "pts": [
      "<b>Two steps:</b> (1) change every digit to bits (3 bits for octal, 4 bits for hexadecimal); (2) join all the bits and <b>group again from the point</b> with the other size.",
      "<b>Example 1 (lab), octal to hexadecimal:</b> (753)<sub>8</sub> = (1EB)<sub>16</sub><br>Step 1:<br><pre> 7   5   3\n111 101 011</pre><br>Step 2:<br><pre>0001 1110 1011\n 1    E    B</pre>",
      "<b>Example 2 (lab, try to solve):</b> (354)<sub>8</sub> = (EC)<sub>16</sub><br>3 = 011, 5 = 101, 4 = 100. Join: 011101100.<br><pre>1110 1100\n E    C</pre><br>The zero at the far left was dropped.",
      "<b>Example 3:</b> (57)<sub>8</sub> = (101111)<sub>2</sub> = (2F)<sub>16</sub>.",
      "<b>Example 4 (lab), hexadecimal to octal:</b> (56A)<sub>16</sub> = (2552)<sub>8</sub><br>Step 1:<br><pre> 5    6    A\n0101 0110 1010</pre><br>Step 2:<br><pre>010 101 101 010\n 2   5   5   2</pre>",
      "<b>Example 5 (lab, try to solve):</b> (45)<sub>16</sub> = (105)<sub>8</sub><br>4 = 0100, 5 = 0101. Join: 01000101.<br><pre>001 000 101\n 1   0   5</pre>",
      "<b>Example 6 (fraction) ‡:</b> (3C.A)<sub>16</sub> = (74.5)<sub>8</sub><br>3 = 0011, C = 1100, A = 1010.<br><pre>111 100 . 101\n 7   4  .  5</pre><br>Group to the left and to the right of the point separately.",
      "<b>Check through decimal:</b> (753)<sub>8</sub> = (491)<sub>10</sub> and (1EB)<sub>16</sub> = (491)<sub>10</sub>. Both sides must give the same decimal value."
     ],
     "formula": [
      "octal -> 3 bits each -> groups of 4 -> hexadecimal",
      "hexadecimal -> 4 bits each -> groups of 3 -> octal"
     ],
     "fig": [
      "ic-regroup"
     ],
     "figAt": {
      "ic-regroup": 0
     },
     "figH": {
      "ic-regroup": "Octal and hexadecimal: the same bits, cut again"
     }
    },
    {
     "h": "How many values n bits can hold, base 18, and checking your answer",
     "pts": [
      "<b>n bits can represent 2<sup>n</sup> different values</b>, from 0 to 2<sup>n</sup> − 1.",
      "<b>Sheet 2:</b> 6 bits give 2<sup>6</sup> = 64 numbers. The largest is (111111)<sub>2</sub> = (63)<sub>10</sub>, not 64, because counting starts at 0.",
      "<b>One byte (8 bits):</b> 2<sup>8</sup> = 256 values, from 0 to 255. Its places run from 2<sup>0</sup> to 2<sup>7</sup>.",
      "<b>Base 18 (Sheet 2):</b> the symbols for 10 through 17 can be A, B, C, D, E, F, G, H, the same idea as hexadecimal with two more letters.",
      "<b>How many ones are there in 891? (Sheet 2)</b> The sheet solution writes the decimal number 891 in each base and counts the digit 1. Its answers: base 2 = 8, base 10 = 1, base 16 = 0. Here is why: (891)<sub>10</sub> = (1101111011)<sub>2</sub> = (37B)<sub>16</sub>: eight 1s in binary, one in 891, none in 37B.",
      "<b>Bytes in a long binary number:</b> count the bits and divide by 8. 1011 1001 0110 1110 has 16 bits, so 2 bytes.",
      "<b>Always check:</b> convert your answer back to decimal, or check that the LSB is 1 for an odd number and 0 for an even number.",
      "<b>Five mistakes that lose marks:</b> (1) reading the remainders from top to bottom; (2) grouping whole bits from the left; (3) writing 10 instead of A; (4) dropping zeros inside a number; (5) filling a fraction group with zeros on the left.",
      "<b>Is the digit allowed?</b> An octal answer never has 8 or 9, and a binary answer never has a digit bigger than 1. If you see one, go back."
     ],
     "formula": [
      "values with n bits = 2^n",
      "largest number with n bits = 2^n - 1"
     ],
     "fig": [
      "ic-nbits"
     ],
     "figAt": {
      "ic-nbits": 1
     },
     "figH": {
      "ic-nbits": "How many values can n bits hold?"
     }
    },
    {
     "h": "The Lecture 03 deck in its own words: definitions, division method, expansion method",
     "pts": [
      "<b>What is a number system?</b> It is a system for representing numeric values or quantities using different symbols (digits).",
      "<b>Base (radix):</b> the number of digits (symbols) a number system uses is called the base or radix of that number system.",
      "<b>Decimal</b> has base 10 and uses the digits 0 to 9. <b>Binary</b> has base 2 and uses the digits 0 and 1 only. A binary number is written as (1010)<sub>2</sub> because its base is 2.",
      "<b>Division method</b> (decimal to binary), 4 steps: (i) divide the number by 2; (ii) put the remainder on the right side; (iii) keep dividing the quotient until the quotient is less than 2; (iv) record the remainders from bottom to top, <b>starting with the last quotient, 1</b>.",
      "<b>Example of the deck:</b> (21)<sub>10</sub> = (10101)<sub>2</sub><pre>21 / 2 = 10  r 1\n10 / 2 =  5  r 0\n 5 / 2 =  2  r 1\n 2 / 2 =  1  r 0\nlast quotient: 1</pre>The deck stops at quotient 1 and writes it first. The other solutions divide once more, 1 / 2 = 0 remainder 1. <b>Both give the same digits</b>; do not do both, or you get an extra 1.",
      "<b>Expansion method</b> (binary to decimal): multiply each digit with its place value, then add all the products; the sum is the decimal number.<br><b>Example:</b> (11101)<sub>2</sub> = 1×16 + 1×8 + 1×4 + 0×2 + 1×1 = 16 + 8 + 4 + 0 + 1 = (29)<sub>10</sub>. The last line of that slide prints (11011)<sub>2</sub> = (29)<sub>10</sub>: a misprint, because 11011 is 27.",
      "<b>Questions of the deck:</b> Which method converts decimal to binary? The <b>division method</b>. Which method converts binary to decimal? The <b>expansion method</b>. What is the place value of 2 in 1259? 2 × 100 = 2 × 10<sup>2</sup> = <b>200</b>.",
      "<b>Activities and homework, solved:</b> 31 = (11111)<sub>2</sub>; (11011)<sub>2</sub> = 27; 63 = (111111)<sub>2</sub>; (100110)<sub>2</sub> = 32 + 4 + 2 = 38."
     ]
    },
    {
     "h": "Why binary, and the examples of the course book",
     "pts": [
      "<b>Why computers use base 2</b> (Book, Ch. 2): the circuits of a computer handle two states easily, on and off. In 1945 John von Neumann described the use of the binary number system for computers; the Mark I and the ENIAC before that worked in decimal.",
      "<b>Octal example:</b> (624)<sub>8</sub> = 6×64 + 2×8 + 4×1 = 384 + 16 + 4 = <b>(404)<sub>10</sub></b>.",
      "<b>Hexadecimal example:</b> (6704)<sub>16</sub> = 6×4096 + 7×256 + 0×16 + 4×1 = 24576 + 1792 + 0 + 4 = <b>(26372)<sub>10</sub></b>.",
      "<b>Binary examples:</b> (11010110)<sub>2</sub> = 128 + 64 + 16 + 4 + 2 = <b>214</b>; (42)<sub>10</sub> = <b>(101010)<sub>2</sub></b>.",
      "<b>Long fraction:</b> (0.101011)<sub>2</sub> = 1/2 + 1/8 + 1/32 + 1/64 = 0.5 + 0.125 + 0.03125 + 0.015625 = <b>(0.671875)<sub>10</sub></b>."
     ]
    }
   ],
   "cards": [
    [
     "What is a number system?",
     "A way of representing values using a set of symbols called digits."
    ],
    [
     "Base (radix) of a number system",
     "The number of digits allowed in the system. Biggest single digit = base - 1."
    ],
    [
     "Base and digits of the decimal and binary systems",
     "Decimal: base 10, digits 0 to 9. Binary: base 2, digits 0 and 1."
    ],
    [
     "Base and digits of the octal and hexadecimal systems",
     "Octal: base 8, digits 0 to 7. Hexadecimal: base 16, digits 0 to 9 and letters A to F."
    ],
    [
     "Values of the hexadecimal letters",
     "A = 10, B = 11, C = 12, D = 13, E = 14, F = 15"
    ],
    [
     "Bit",
     "Short for binary digit: a single 0 or 1. The smallest unit of data in a computer. 8 bits = 1 byte."
    ],
    [
     "Positional number system",
     "The value of each digit depends on its place: digit x base^position. Roman numbers are not positional."
    ],
    [
     "MSB and LSB",
     "MSB = most significant bit, the leftmost bit. LSB = least significant bit, the rightmost bit. In 10100: MSB = 1, LSB = 0."
    ],
    [
     "Any base to decimal: the method",
     "Multiply each digit by base^position and add. Positions: 0, 1, 2 ... to the left of the point and -1, -2, -3 ... to the right."
    ],
    [
     "Place values of binary fractions",
     "0.5, 0.25, 0.125, 0.0625 (that is 1/2, 1/4, 1/8, 1/16)"
    ],
    [
     "First place after the point in octal and in hexadecimal",
     "Octal: 1/8 = 0.125. Hexadecimal: 1/16 = 0.0625."
    ],
    [
     "Decimal whole number to another base",
     "Divide by the new base again and again, write the remainders, stop at quotient 0, read the remainders from bottom to top."
    ],
    [
     "Decimal fraction to another base",
     "Multiply by the new base again and again, take the whole digit each time, read from top to bottom. Stop at 0 or after enough digits."
    ],
    [
     "Two ways to get the remainder of 156 / 8 (= 19.5)",
     "Way 1: 156 - 19 x 8 = 4. Way 2: 0.5 x 8 = 4."
    ],
    [
     "Binary to octal",
     "Groups of 3 bits from the point, weights 4 2 1. Example: (10100)₂ = (24)₈"
    ],
    [
     "Binary to hexadecimal",
     "Groups of 4 bits from the point, weights 8 4 2 1, and 10 to 15 become A to F. Example: (1101010)₂ = (6A)₁₆"
    ],
    [
     "Octal to binary and hexadecimal to binary",
     "Write each octal digit as 3 bits and each hexadecimal digit as 4 bits. Example: (375)₈ = (011111101)₂, (5B)₁₆ = (01011011)₂"
    ],
    [
     "Octal to hexadecimal (and back)",
     "Go through binary, then group again from the point. Example: (753)₈ = (111101011)₂ = (1EB)₁₆"
    ],
    [
     "Where do the filling zeros go when a group is short?",
     "Whole part: on the left of the leftmost group. Fraction: on the right of the last group ‡."
    ],
    [
     "How many values can n bits represent, and what is the largest?",
     "2^n values, from 0 to 2^n - 1. Example: 6 bits give 64 values, largest 63."
    ],
    [
     "Division method and expansion method",
     "Division method: decimal to binary (divide by 2, read the remainders from bottom to top). Expansion method: binary to decimal (digit × place value, then add)."
    ],
    [
     "What is a number system? What is its base (radix)?",
     "A system for representing numeric values or quantities using different symbols (digits). The base or radix is the number of digits (symbols) it uses."
    ]
   ],
   "qa": [
    [
     "Perform the following conversions: 1) (1101011)₂ to base 16. 4) (11011001)₂ to base 16. 8) (101001101)₂ to base 16.",
     "Cut groups of 4 bits from the right and fill with zeros on the left.\n1) 0110 = 6, 1011 = B\n(1101011)₂ = (6B)₁₆\n4) 1101 = D, 1001 = 9\n(11011001)₂ = (D9)₁₆\n8) 0001 = 1, 0100 = 4, 1101 = D\n(101001101)₂ = (14D)₁₆\nCheck in decimal: (1101011)₂ = (107)₁₀, (11011001)₂ = (217)₁₀, (101001101)₂ = (333)₁₀.",
     "Sheet 2, Q1"
    ],
    [
     "Perform the following conversion: 2) (67.24)₁₀ to base 2.",
     "Whole part, divide by 2 and read bottom to top:\n67 / 2 = 33  r 1\n33 / 2 = 16  r 1\n16 / 2 =  8  r 0\n 8 / 2 =  4  r 0\n 4 / 2 =  2  r 0\n 2 / 2 =  1  r 0\n 1 / 2 =  0  r 1\n67 gives 1000011.\nFraction, multiply by 2 and read top to bottom:\n0.24 x 2 = 0.48  -> 0\n0.48 x 2 = 0.96  -> 0\n0.96 x 2 = 1.92  -> 1\n0.92 x 2 = 1.84  -> 1\n0.84 x 2 = 1.68  -> 1\n0.68 x 2 = 1.36  -> 1\n0.36 x 2 = 0.72  -> 0\n0.72 x 2 = 1.44  -> 1\n0.44 x 2 = 0.88  -> 0\n0.88 x 2 = 1.76  -> 1\nAnswer: (67.24)₁₀ = (1000011.0011110101...)₂. The fraction does not end, so we stop after some digits.",
     "Sheet 2, Q1"
    ],
    [
     "Perform the following conversions: 3) (10100.1101)₂ to base 10. 5) (101111.0111)₂ to base 10.",
     "Add the place values that have a 1.\n3) 16 + 4 = 20 and 0.5 + 0.25 + 0.0625 = 0.8125, so (10100.1101)₂ = (20.8125)₁₀.\n5) 32 + 8 + 4 + 2 + 1 = 47 and 0.25 + 0.125 + 0.0625 = 0.4375, so (101111.0111)₂ = (47.4375)₁₀.",
     "Sheet 2, Q1"
    ],
    [
     "Perform the following conversions: 6) (15C)₁₆ to base 2. 7) (675)₈ to base 10. 9) (15C)₁₆ to base 10. 10) (159)₁₀ to base 8.",
     "6) 1 = 0001, 5 = 0101, C = 1100, so (15C)₁₆ = (000101011100)₂ = (101011100)₂.\n7) 6×64 + 7×8 + 5×1 = 384 + 56 + 5 = 445, so (675)₈ = (445)₁₀.\n9) 1×256 + 5×16 + 12×1 = 256 + 80 + 12 = 348, so (15C)₁₆ = (348)₁₀.\n10)\n159 / 8 =  19  r 7\n 19 / 8 =   2  r 3\n  2 / 8 =   0  r 2\nBottom to top: (159)₁₀ = (237)₈.",
     "Sheet 2, Q1"
    ],
    [
     "If you were going to represent numbers in base 18, what symbols might you use to represent the decimal numbers 10 through 17?",
     "A, B, C, D, E, F, G, H.\nBase 18 needs 18 different symbols. The digits 0 to 9 give ten, so eight more are needed for 10 to 17: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15, G = 16, H = 17.",
     "Sheet 2, Q3"
    ],
    [
     "How many binary numbers can be represented with 6 bits? What is the decimal value of the largest binary number represented with 6 bits?",
     "Each bit has 2 choices, so 6 bits give 2^6 = 64 binary numbers.\nThe largest is (111111)₂ = (63)₁₀, because 32 + 16 + 8 + 4 + 2 + 1 = 63 (that is 2^6 - 1).",
     "Sheet 2, Q3"
    ],
    [
     "How many ones are there in 891 if it is a number in each of the following bases? a) base 2 b) base 10 c) base 16",
     "Write the decimal number 891 in each base and count the digit 1 (this is how the sheet solution answers it).\na) (891)₁₀ = (1101111011)₂: 8 ones.\nb) 891: 1 one.\nc) (891)₁₀ = (37B)₁₆: 0 ones.",
     "Sheet 2, Q3"
    ],
    [
     "Convert (213.375)₁₀ to binary, octal and hexadecimal, and check your answer.",
     "Whole part:\n213 / 2 = 106  r 1\n106 / 2 =  53  r 0\n 53 / 2 =  26  r 1\n 26 / 2 =  13  r 0\n 13 / 2 =   6  r 1\n  6 / 2 =   3  r 0\n  3 / 2 =   1  r 1\n  1 / 2 =   0  r 1\nBottom to top: 11010101.\nFraction:\n0.375 x 2 = 0.75  -> 0\n0.75 x 2 = 1.5  -> 1\n0.5 x 2 = 1  -> 1\nTop to bottom: 011.\nBinary: (213.375)₁₀ = (11010101.011)₂.\nOctal, groups of 3:\n011 = 3, 010 = 2, 101 = 5, 011 = 3\nSo (325.3)₈.\nHexadecimal, groups of 4:\n1101 = D, 0101 = 5, 0110 = 6\nSo (D5.6)₁₆.\nCheck: 3×64 + 2×8 + 5 = 213 and 3 ÷ 8 = 0.375; 13×16 + 5 = 213 and 6 ÷ 16 = 0.375."
    ],
    [
     "Explain how to convert an octal number to hexadecimal, using (527)₈ as an example.",
     "The usual way is to go through binary.\nStep 1: write every octal digit as 3 bits:\n5 = 101, 2 = 010, 7 = 111\nStep 2: join the bits and cut groups of 4 from the right, adding zeros on the left:\n0001 = 1, 0101 = 5, 0111 = 7\nAnswer: (527)₈ = (157)₁₆.\nCheck: 5×64 + 2×8 + 7 = 343 and 256 + 5×16 + 7 = 343."
    ],
    [
     "What is the difference between the way we convert the whole part and the fraction of a decimal number?",
     "Whole part: divide by the new base, write the remainders, stop when the quotient is 0, read from bottom to top. It always ends.\nFraction: multiply by the new base, take the whole digits, stop when the fraction is 0, read from top to bottom. It may never end, for example (0.55)₁₀ = (0.10001100...)₂, so we write some digits and three dots."
    ]
   ],
   "quiz": [
    {
     "q": "A byte is --------- bits.",
     "o": [
      [
       "16",
       "16 bits are two bytes, not one. A byte is a group of 8 bits."
      ],
      [
       "8",
       "Correct. One byte is a group of 8 bits, with places from 2<sup>0</sup> to 2<sup>7</sup>."
      ],
      [
       "2",
       "2 is the number of values one bit can take (0 or 1), not the number of bits in a byte."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Which of the following is not a positional number system?",
     "o": [
      [
       "Roman Number System",
       "Correct. A Roman symbol such as X is worth ten wherever it stands; there is no base and no place value."
      ],
      [
       "Binary Number System",
       "Binary is positional: every place is worth a power of 2 (1, 2, 4, 8 ...)."
      ],
      [
       "Hexadecimal Number System",
       "Hexadecimal is positional: every place is worth a power of 16 (1, 16, 256 ...)."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "A computer language that is written in binary codes only is -----------",
     "o": [
      [
       "C++",
       "C++ is a high-level language written with words and symbols, then translated to binary."
      ],
      [
       "machine language",
       "Correct. Machine language is only 0s and 1s, the one system the computer itself uses."
      ],
      [
       "pascal",
       "Pascal is a high-level language written with English-like words, not with binary codes."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "The smallest unit of data in computer is -----------",
     "o": [
      [
       "Byte",
       "A byte is 8 bits, so it can be divided into smaller units."
      ],
      [
       "Nibble",
       "A nibble is 4 bits ‡, so a single bit is still smaller than it."
      ],
      [
       "Bit",
       "Correct. A bit is one binary digit, 0 or 1, and nothing smaller can be stored."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Which of the following is the MSB bit of 10100 binary number?",
     "o": [
      [
       "1",
       "Correct. The MSB is the leftmost bit; in 10100 it is 1 and its place is worth 16."
      ],
      [
       "0",
       "0 is the rightmost bit of 10100, which is the LSB, not the MSB."
      ],
      [
       "10",
       "10 is two bits. The MSB is one single bit, the leftmost one."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "LSB bit in binary number is abbreviated as -----------?",
     "o": [
      [
       "Least significant bit",
       "Correct. It is the rightmost bit, the one with the smallest place value (1)."
      ],
      [
       "Low significant bit",
       "The L stands for \"Least\" (the smallest of all), not for \"Low\"."
      ],
      [
       "Last significant bit",
       "It is the last bit on the right, but the L stands for \"Least\", not \"Last\"."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "The 0’s and 1’s in binary number system is called",
     "o": [
      [
       "Bits",
       "Correct. Bit is short for binary digit, so each 0 or 1 is a bit."
      ],
      [
       "Numbers",
       "A number such as 10100 is built from several digits; one 0 or 1 is a digit, called a bit."
      ],
      [
       "Values",
       "A value is what the whole number is worth, for example 20; the symbols 0 and 1 are bits."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "In octal number system, the base is -----------",
     "o": [
      [
       "2",
       "2 is the base of binary, which has only the digits 0 and 1."
      ],
      [
       "8",
       "Correct. Octal has eight digits, 0 to 7, so its base is 8."
      ],
      [
       "6",
       "6 is only one of the octal digits; the system has eight digits, not six."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "In Hexadecimal number system uses ………………. digits including 6 letters (hex means six).",
     "o": [
      [
       "8",
       "8 is the number of digits in octal. Ten digits and six letters are more than 8."
      ],
      [
       "16",
       "Correct. Ten digits 0 to 9 plus the six letters A to F make 16 symbols."
      ],
      [
       "4",
       "4 is the number of bits needed for one hexadecimal digit, not the number of its digits."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "The binary equivalent of the hexadecimal number 7BD is…..",
     "o": [
      [
       "01111 0111101",
       "Correct. 7 = 0111, B = 1011, D = 1101, which joined give 011110111101."
      ],
      [
       "111010111101",
       "This is 1110 1011 1101 = EBD. The first digit was written as 1110 (E) in place of 0111 (7)."
      ],
      [
       "101110111101",
       "This is 1011 1011 1101 = BBD. The first group is B, but the number starts with 7."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "How many bytes are there in 1011 1001 0110 1110 numbers?",
     "o": [
      [
       "1",
       "One byte is only 8 bits, and here there are 16 bits."
      ],
      [
       "2",
       "Correct. Four groups of 4 bits are 16 bits, and 16 ÷ 8 = 2 bytes."
      ],
      [
       "4",
       "4 is the number of groups on the paper; each group is 4 bits, which is half a byte."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "The decimal equivalent of binary number 0.0111 is ……",
     "o": [
      [
       "4.375",
       "A number that starts with 0 and a point is less than 1, so it cannot be 4.375."
      ],
      [
       "0.4375",
       "Correct. 0.25 + 0.125 + 0.0625 = 0.4375; the first place (0.5) has a 0."
      ],
      [
       "0.5375",
       "The first place after the point is worth 0.5 but its bit is 0, so the value must be below 0.5."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Hexadecimal numbers are a mixture of …..",
     "o": [
      [
       "binary and decimal numbers",
       "Binary digits 0 and 1 are already decimal digits; this leaves out the letters A to F."
      ],
      [
       "letters and decimal digits",
       "Correct. The decimal digits 0 to 9 and the letters A to F."
      ],
      [
       "binary and octal numbers",
       "Octal digits stop at 7 and contain no letters, so 8, 9 and A to F would be missing."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "(75)<sub>10</sub> in binary is:",
     "o": [
      [
       "(1101001)<sub>2</sub>",
       "These are the right remainders read from top to bottom. It equals 105, not 75."
      ],
      [
       "(1001010)<sub>2</sub>",
       "This is 74. An odd number must end with 1, so the first remainder was written wrongly."
      ],
      [
       "(1001011)<sub>2</sub>",
       "Correct. 64 + 8 + 2 + 1 = 75, the remainders read from bottom to top."
      ],
      [
       "(1011011)<sub>2</sub>",
       "This has an extra 1 in the 16 place: 64 + 16 + 8 + 2 + 1 = 91."
      ]
     ],
     "a": 2
    },
    {
     "q": "(1101.011)<sub>2</sub> in decimal is:",
     "o": [
      [
       "13.375",
       "Correct. Whole: 8 + 4 + 1 = 13. Fraction: 0.25 + 0.125 = 0.375."
      ],
      [
       "13.3",
       "The fraction bits 011 were read as the whole number 3. After the point they are worth 0.25 + 0.125."
      ],
      [
       "13.75",
       "This uses 0.5 + 0.25, as if the fraction were .11; the first bit after the point is 0."
      ],
      [
       "11.375",
       "The whole part 1101 was read as 1011. In 1101 the bits are 8, 4 and 1, which make 13."
      ]
     ],
     "a": 0
    },
    {
     "q": "(207)<sub>8</sub> in decimal is:",
     "o": [
      [
       "23",
       "The 0 was skipped, so 2 was multiplied by 8 in place of 64: 16 + 7 = 23."
      ],
      [
       "207",
       "The digits were only copied. 207 in base 8 is not 207 in base 10."
      ],
      [
       "519",
       "The powers of 16 were used: 2×256 + 7 = 519. For octal use the powers of 8."
      ],
      [
       "135",
       "Correct. 2×64 + 0×8 + 7×1 = 128 + 7 = 135."
      ]
     ],
     "a": 3
    },
    {
     "q": "(430)<sub>10</sub> in hexadecimal is:",
     "o": [
      [
       "EA1",
       "The remainders 14, 10, 1 were read from top to bottom. They must be read from bottom to top."
      ],
      [
       "1AE",
       "Correct. 430 = 26×16 + 14, 26 = 1×16 + 10, so the digits are 1, A, E."
      ],
      [
       "11014",
       "The remainders 10 and 14 were not changed into the letters A and E."
      ],
      [
       "1BF",
       "The letters are shifted by one: 10 is A (not B) and 14 is E (not F)."
      ]
     ],
     "a": 1
    },
    {
     "q": "(1011101)<sub>2</sub> in hexadecimal is:",
     "o": [
      [
       "B5",
       "The groups were cut from the left (1011 101). For a whole number start from the right."
      ],
      [
       "135",
       "This is the octal answer: 1 011 101 in groups of 3 bits."
      ],
      [
       "5D",
       "Correct. 0101 = 5 and 1101 = 8 + 4 + 1 = 13 = D."
      ],
      [
       "513",
       "1101 is 13, but in hexadecimal 13 is one digit, D, not the two digits 1 and 3."
      ]
     ],
     "a": 2
    },
    {
     "q": "(726)<sub>8</sub> in hexadecimal is:",
     "o": [
      [
       "1D6",
       "Correct. 111 010 110 becomes 0001 1101 0110 = 1, D, 6."
      ],
      [
       "470",
       "This is the value in decimal: 7×64 + 2×8 + 6 = 470. The question asks for base 16."
      ],
      [
       "EB0",
       "The nine bits were grouped from the left: 1110 1011 0. Group from the right."
      ],
      [
       "1136",
       "The middle group is 1101 = 13, and it must be written as D, not as 13."
      ]
     ],
     "a": 0
    },
    {
     "q": "The decimal fraction 0.3 can be written exactly with a finite number of binary digits.",
     "o": [
      [
       "True",
       "Multiplying by 2 never reaches 0: 0.6, 1.2, 0.4, 0.8, 1.6, then 1.2 comes back, so the digits repeat."
      ],
      [
       "False",
       "Correct. 0.3 becomes 0.01001100110011... in binary and the digits repeat for ever."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which method is used to convert binary to decimal?",
     "o": [
      [
       "Division method",
       "The division method goes the other way: it divides a decimal number by 2 to get binary digits."
      ],
      [
       "Expansion method",
       "Correct. Each digit is multiplied by its place value and the products are added."
      ],
      [
       "2's complement method",
       "The 2's complement is used to subtract binary numbers, not to change the base."
      ],
      [
       "Grouping by 4 bits",
       "Groups of 4 bits convert binary to hexadecimal, not to decimal."
      ]
     ],
     "a": 1,
     "src": "Lecture 3"
    },
    {
     "q": "What does radix mean?",
     "o": [
      [
       "The biggest digit in a number system",
       "The biggest digit is always one less than the radix: in octal it is 7 and the radix is 8."
      ],
      [
       "The place value of the leftmost digit",
       "A place value is a power of the radix, and it changes from place to place."
      ],
      [
       "The number of digits (symbols) that a number system uses",
       "Correct. Base and radix are two names for this number: 2 for binary and 10 for decimal."
      ],
      [
       "The remainder of the division by 2",
       "That remainder is one digit of the binary answer, not the base of the system."
      ]
     ],
     "a": 2,
     "src": "Lecture 3"
    },
    {
     "q": "Machine language instructions use ........... to represent the status of a switch.",
     "o": [
      [
       "0s and 2s",
       "Binary has only the digits 0 and 1; the digit 2 does not exist in it (L3, Binary)."
      ],
      [
       "0s and 1s",
       "Correct. A bit is a circuit that is either on or off (L5, Hierarchy of data), so 1 means on and 0 means off. Machine language is written in binary codes only (L3, Sheet 2)."
      ],
      [
       "Hexadecimal",
       "Hexadecimal is only a short way for people to write binary; a switch has two states, not sixteen (L3, Hexadecimal)."
      ],
      [
       "All the previous",
       "The first and third choices are wrong, so \"all\" cannot be right (L3, Number systems)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "The hexadecimal number system has 16 characters, five of which are alphabetic characters.",
     "o": [
      [
       "True",
       "The number 16 is right, but the letters are six, not five: A = 10 up to F = 15 (L3, Hexadecimal)."
      ],
      [
       "False",
       "Correct. It has 16 characters: the ten digits 0 to 9 and <b>six</b> letters A, B, C, D, E, F (L3, Hexadecimal)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "There are two digits in the binary system.",
     "o": [
      [
       "True",
       "Correct. Binary has base 2 and only the digits 0 and 1 (L3, Binary)."
      ],
      [
       "False",
       "The base is the number of digits in the system, and the base of binary is 2 (L3, Base)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The value of base in an octal number system is:",
     "o": [
      [
       "8",
       "Correct. Octal uses the 8 digits 0 to 7, so its base is 8 (L3, Number systems table)."
      ],
      [
       "16",
       "16 is the base of the hexadecimal system, digits 0 to 9 and A to F (L3, Number systems table)."
      ],
      [
       "2",
       "2 is the base of the binary system, digits 0 and 1 (L3, Number systems table)."
      ],
      [
       "10",
       "10 is the base of the decimal system, digits 0 to 9 (L3, Number systems table)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 4,
   "title": "Binary Arithmetic and Complements",
   "notes": [
    {
     "h": "What this lecture does, and the three habits that save marks",
     "pts": [
      "The exam asks you to <b>add, subtract, multiply and divide</b> numbers without leaving their own number system: binary (base 2), octal (base 8) and hexadecimal (base 16).",
      "<b>Habit 1: line up.</b> Write the numbers under each other from the right. If there is a fraction, put <b>the point under the point</b>, and fill empty places with zeros.",
      "<b>Habit 2: remember the base.</b> A column that reaches the base gives a carry of 1. A borrowed 1 is worth <b>one whole base</b>: 2 in binary, 8 in octal, 16 in hexadecimal (not 10).",
      "<b>Habit 3: check in decimal.</b> Convert both numbers and the result to decimal and do the same operation. The final exam 2024/25 asks for this check in words: \"check your answer by converting it into a decimal\".",
      "Two kinds of question: (1) the numbers are <b>already binary</b>, so work directly; (2) the numbers are in <b>another system</b>, so convert them to binary first, then add. Example of the second kind: 122 + 60. Here 122 = 1111010 and 60 = 111100.<pre>carry 1 1 1 1\n        1 1 1 1 0 1 0\n    +     1 1 1 1 0 0\n     ----------------\n      1 0 1 1 0 1 1 0</pre>10110110 = 128 + 32 + 16 + 4 + 2 = 182, and 122 + 60 = 182."
     ]
    },
    {
     "h": "Binary addition: the rules",
     "pts": [
      "Start from the <b>rightmost</b> column and move left. Write the right digit of the column sum and <b>carry</b> the left digit to the next column.",
      "1 + 1 is two, and two in binary is <b>10</b>: write 0, carry 1. 1 + 1 + 1 is three, and three is <b>11</b>: write 1, carry 1.",
      "1 + 1 + 1 + 1 is four, and four is <b>100</b>: write 0 and carry <b>10</b> (two). You meet this only when you add more than two rows, as in multiplication.",
      "If the last column still gives a carry, it is <b>written</b> as a new digit on the left. In plain addition you never throw it away."
     ],
     "table": [
      [
       "Column",
       "Sum",
       "Write",
       "Carry"
      ],
      [
       "0 + 0",
       "0",
       "0",
       "0"
      ],
      [
       "0 + 1",
       "1",
       "1",
       "0"
      ],
      [
       "1 + 0",
       "1",
       "1",
       "0"
      ],
      [
       "1 + 1",
       "10",
       "0",
       "1"
      ],
      [
       "1 + 1 + 1",
       "11",
       "1",
       "1"
      ],
      [
       "1 + 1 + 1 + 1",
       "100",
       "0",
       "10"
      ]
     ],
     "fig": [
      "ic-column"
     ],
     "figAt": {
      "ic-column": 1
     },
     "figH": {
      "ic-column": "Why 1 + 1 is \"write 0, carry 1\": tap the digits"
     }
    },
    {
     "h": "Binary addition: worked examples",
     "pts": [
      "How to read the drawings: the top row \"carry\" shows the 1 that arrived <b>in that column</b> from the column on its right.",
      "<b>1010 + 1101 = 10111</b>. Only the leftmost column gives a carry.<pre>carry 1\n        1 0 1 0\n    +   1 1 0 1\n     ----------\n      1 0 1 1 1</pre>Check in decimal: 10 + 13 = 23.",
      "<b>1011 + 111 = 10010</b>. Column 1: 1 + 1 = 10, write 0 carry 1. Column 2: 1 + 1 + 1 = 11, write 1 carry 1. Column 3: 0 + 1 + 1 = 10, write 0 carry 1. Column 4: 1 + 1 = 10, write 0 and the carry becomes the new digit.<pre>carry 1 1 1 1\n        1 0 1 1\n    +     1 1 1\n     ----------\n      1 0 0 1 0</pre>Check in decimal: 11 + 7 = 18.",
      "<b>1011001 + 1100100 = 10111101</b>. Again one carry, at the left end.<pre>carry 1\n        1 0 1 1 0 0 1\n    +   1 1 0 0 1 0 0\n     ----------------\n      1 0 1 1 1 1 0 1</pre>Check in decimal: 89 + 100 = 189.",
      "<b>10101011 + 11001 = 11000100</b>. The carry travels through several columns.<pre>carry     1 1 1   1 1\n        1 0 1 0 1 0 1 1\n    +         1 1 0 0 1\n     ------------------\n        1 1 0 0 0 1 0 0</pre>Check in decimal: 171 + 25 = 196.",
      "<b>10101011 + 1101 = 10111000</b>. The second number is shorter: treat the empty places as 0.<pre>carry         1 1 1 1\n        1 0 1 0 1 0 1 1\n    +           1 1 0 1\n     ------------------\n        1 0 1 1 1 0 0 0</pre>Check in decimal: 171 + 13 = 184.",
      "More examples from the course notes: <b>1101 + 0111 = 10100</b> (13 + 7 = 20), <b>1101 + 1111 = 11100</b> (13 + 15 = 28), <b>11110000 + 1111 = 11111111</b> (240 + 15 = 255, no carry at all).",
      "<b>Sheet 2, Q2 (a)</b>: 1010 + 1010 = <b>10100</b> (10 + 10 = 20); 1011 + 1110 = <b>11001</b> (11 + 14 = 25); 10101 + 1000 = <b>11101</b> (21 + 8 = 29); 11101 + 1010 = <b>100111</b> (29 + 10 = 39)."
     ],
     "fig": [
      "ic-add"
     ],
     "figAt": {
      "ic-add": 0
     },
     "figH": {
      "ic-add": "Addition calculator: every column and every carry"
     }
    },
    {
     "h": "Binary addition with fractions",
     "pts": [
      "Put the point under the point. The carry <b>crosses the point</b> normally, from the first place after the point to the units place. The point of the result stays in the same column.",
      "<b>1010.11 + 111.01 = 10010.00</b>. The two fraction columns already produce a carry that enters the units column.<pre>carry 1 1 1 1 1   1\n        1 0 1 0 . 1 1\n    +     1 1 1 . 0 1\n     ----------------\n      1 0 0 1 0 . 0 0</pre>Check in decimal: 10.75 + 7.25 = 18.",
      "<b>11011.111 + 1010.010 = 100110.001</b>. The rightmost column is 1 + 0 = 1, and the carries start from the second column.<pre>carry 1 1   1 1 1   1\n        1 1 0 1 1 . 1 1 1\n    +     1 0 1 0 . 0 1 0\n     --------------------\n      1 0 0 1 1 0 . 0 0 1</pre>Check in decimal: 27.875 + 10.25 = 38.125.",
      "<b>10101.110 + 11110.111 = 110100.101</b>. Both numbers have three places after the point, so they line up at once.<pre>carry 1 1 1 1 1 1   1\n        1 0 1 0 1 . 1 1 0\n    +   1 1 1 1 0 . 1 1 1\n     --------------------\n      1 1 0 1 0 0 . 1 0 1</pre>Check in decimal: 21.75 + 30.875 = 52.625."
     ]
    },
    {
     "h": "Binary subtraction by borrowing",
     "pts": [
      "The course gives <b>three ways to subtract</b>: (1) normal subtraction with borrowing, (2) subtraction using the 1's complement, (3) subtraction using the 2's complement. If the question names a method, use that method.",
      "<b>When you meet 0 − 1</b>: borrow 1 from the next column on the left. That column becomes 0, and your 0 becomes 10, which is 2. Then 2 − 1 = 1.",
      "<b>When the next column is also 0</b>: keep going left to the first 1. That 1 becomes 0, every 0 you passed becomes 1, and your column becomes 2.",
      "In the drawings the top row \"borrow\" shows the <b>new value</b> of every digit that changed. Subtract the bottom digit from that new value.",
      "<b>1101 − 100 = 1001</b>. No borrowing is needed.<pre>       1 1 0 1\n     - 0 1 0 0\n      --------\n       1 0 0 1</pre>Check in decimal: 13 − 4 = 9.",
      "<b>10010110 − 101100 = 01101010</b>. The fourth column from the right is 0 − 1, so it takes from the 1 beside it. The sixth column is 0 − 1 too, the seventh is 0, so the borrow comes from the eighth.<pre>borrow 0 1 2 0 2\n       1 0 0 1 0 1 1 0\n     - 0 0 1 0 1 1 0 0\n      ----------------\n       0 1 1 0 1 0 1 0</pre>Check in decimal: 150 − 44 = 106.",
      "<b>1010110 − 101010 = 0101100</b>. Two separate borrows, each from the neighbour.<pre>borrow 0 2 0 2\n       1 0 1 0 1 1 0\n     - 0 1 0 1 0 1 0\n      --------------\n       0 1 0 1 1 0 0</pre>Check in decimal: 86 − 42 = 44."
     ],
     "table": [
      [
       "Column",
       "Result",
       "Borrow"
      ],
      [
       "0 − 0",
       "0",
       "no"
      ],
      [
       "1 − 0",
       "1",
       "no"
      ],
      [
       "1 − 1",
       "0",
       "no"
      ],
      [
       "0 − 1",
       "1",
       "borrow 1 from the next column"
      ]
     ],
     "fig": [
      "ic-borrow"
     ],
     "figAt": {
      "ic-borrow": 3
     },
     "figH": {
      "ic-borrow": "Subtraction calculator: watch the borrow row"
     }
    },
    {
     "h": "Binary subtraction: longer examples and fractions",
     "pts": [
      "<b>100010110 − 1111010 = 010011100</b>. Here the borrow passes over three zeros in a row, and a column that lent a 1 has to borrow again.<pre>borrow 0 1 1 1 2 2\n       1 0 0 0 1 0 1 1 0\n     - 0 0 1 1 1 1 0 1 0\n      ------------------\n       0 1 0 0 1 1 1 0 0</pre>Check in decimal: 278 − 122 = 156.",
      "<b>101101 − 100111 = 000110</b>. The third column lends to the second, becomes 0, and must then borrow from the fourth.<pre>borrow     0 2 2\n       1 0 1 1 0 1\n     - 1 0 0 1 1 1\n      ------------\n       0 0 0 1 1 0</pre>Check in decimal: 45 − 39 = 6.",
      "<b>1111011.11 − 1010101.10 = 0100110.01</b>. Same rules with the point under the point.<pre>borrow       0 2\n       1 1 1 1 0 1 1 . 1 1\n     - 1 0 1 0 1 0 1 . 1 0\n      --------------------\n       0 1 0 0 1 1 0 . 0 1</pre>Check in decimal: 123.75 − 85.5 = 38.25.",
      "<b>101100.011 − 11010.101 = 010001.110</b>. The borrow for the first fraction place comes from across the point.<pre>borrow 0 2   0 1 1   2\n       1 0 1 1 0 0 . 0 1 1\n     - 0 1 1 0 1 0 . 1 0 1\n      --------------------\n       0 1 0 0 0 1 . 1 1 0</pre>Check in decimal: 44.375 − 26.625 = 17.75.",
      "Without any borrow: 1011011 − 10010 = <b>1001001</b> (91 − 18 = 73); 1100 − 1000 = <b>0100</b> (12 − 8 = 4).",
      "<b>Sheet 2, Q2 (a)</b>: 1011 − 11 = <b>1000</b> (11 − 3 = 8); 1001 − 11 = <b>110</b> (9 − 3 = 6); 1101 − 111 = <b>110</b> (13 − 7 = 6); 1101 − 11 = <b>1010</b> (13 − 3 = 10).",
      "<b>Small number minus big number.</b> For 8 − 12 the borrowing method gets stuck: 1000 − 1100 has no 1 left to borrow from. Subtract the other way round and put a minus: 1100 − 1000 = 0100, so 1000 − 1100 = <b>−0100</b> (8 − 12 = −4). Or use a complement, which handles this by itself."
     ]
    },
    {
     "h": "Finding the 1's complement and the 2's complement",
     "pts": [
      "<b>1's complement</b> of a binary number: invert every bit, 0 becomes 1 and 1 becomes 0. Examples: 1001101 → <b>0110010</b>; 00110001 → <b>11001110</b>.",
      "<b>2's complement, way 1</b>: step 1, find the 1's complement; step 2, add 1 to it. Examples: 01011010 → 10100101, then + 1 = <b>10100110</b>. 110110 → 001001, then + 1 = <b>001010</b>.",
      "<b>2's complement, way 2 (by eye)</b>: go from the right and copy the digits as they are, <b>up to and including the first 1</b>; then invert everything to its left. Example: 01011010. Copy \"10\", invert 010110 to 101001, result <b>10100110</b>. Both ways always give the same answer.",
      "<b>With a fraction</b>, \"add 1\" means add 1 to the <b>last place on the right</b>, not to the units. 11011.10 → 00100.01, then + 0.01 = <b>00100.10</b>.",
      "<b>Count the bits first.</b> A complement depends on the number of bits, so write the zeros on the left before you invert. As 4 bits, 0101 → 1010. As 6 bits, 000101 → 111010."
     ],
     "fig": [
      "ic-complement"
     ],
     "figAt": {
      "ic-complement": 4
     },
     "figH": {
      "ic-complement": "The 1's and the 2's complement of any number"
     }
    },
    {
     "h": "Subtraction using the 1's complement",
     "pts": [
      "<b>Step 0</b>: make the two numbers the same length by adding zeros on the left (and on the right of a fraction).",
      "<b>Step 1</b>: find the 1's complement of the <b>second number only</b> (the one being subtracted). The first number stays as it is.",
      "<b>Step 2</b>: change the subtraction to an addition and add.",
      "<b>Step 3</b>: look at the final carry (the carry out of the leftmost column). <b>Carry = 1</b>: the result is <b>positive</b>; add that 1 to the result (this is called the end-around carry ‡). <b>Carry = 0</b>: the result is <b>negative</b>; take the 1's complement of the result and put a minus sign.",
      "<b>1100 − 0101 = 0111</b>. The 1's complement of 0101 is 1010. Final carry = 1, so add it back.<pre>         1 1 0 0\n       + 1 0 1 0\n        --------\n    (1)  0 1 1 0\n       +       1\n        --------\n         0 1 1 1</pre>Check in decimal: 12 − 5 = 7.",
      "<b>0101 − 1100 = −0111</b>. The 1's complement of 1100 is 0011. Final carry = 0, so complement the sum 1000 and write a minus. The scanned pages print this result as 0111 without the minus sign; the right answer is −0111 ‡.<pre>carry    1 1 1\n         0 1 0 1\n       + 0 0 1 1\n        --------\n    (0)  1 0 0 0\n1's      0 1 1 1</pre>Check in decimal: 5 − 12 = −7.",
      "<b>110101 − 100101 = 010000</b>. The 1's complement of 100101 is 011010. Adding the final carry makes a chain of carries.<pre>carry    1\n         1 1 0 1 0 1\n       + 0 1 1 0 1 0\n        ------------\n    (1)  0 0 1 1 1 1\n       +           1\n        ------------\n         0 1 0 0 0 0</pre>Check in decimal: 53 − 37 = 16.",
      "<b>101011 − 111001 = −001110</b>. The 1's complement of 111001 is 000110. No final carry, so the result is negative.<pre>carry      1 1 1\n         1 0 1 0 1 1\n       + 0 0 0 1 1 0\n        ------------\n    (0)  1 1 0 0 0 1\n1's      0 0 1 1 1 0</pre>Check in decimal: 43 − 57 = −14.",
      "<b>11001 − 1111 = 01010</b>. Lengths differ: write 01111 first. Its 1's complement is 10000.<pre>         1 1 0 0 1\n       + 1 0 0 0 0\n        ----------\n    (1)  0 1 0 0 1\n       +         1\n        ----------\n         0 1 0 1 0</pre>Check in decimal: 25 − 15 = 10.",
      "More from the course notes: 1011 − 0100 = <b>0111</b> (11 − 4 = 7); 100001 − 11101 = <b>000100</b> (33 − 29 = 4); 0110 − 1011 = <b>−0101</b> (6 − 11 = −5)."
     ],
     "fig": [
      "ic-ones"
     ],
     "figAt": {
      "ic-ones": 3
     },
     "figH": {
      "ic-ones": "Subtract with the 1's complement, step by step"
     }
    },
    {
     "h": "Subtraction using the 2's complement",
     "pts": [
      "<b>Step 0</b>: same length. <b>Step 1</b>: find the 2's complement of the <b>second number only</b>. <b>Step 2</b>: change the subtraction to an addition and add.",
      "<b>Step 3</b>, the final carry. <b>Carry = 1</b>: the result is <b>positive</b>; <b>drop the carry</b> and what remains is the answer. <b>Carry = 0</b>: the result is <b>negative</b>; take the 2's complement of the result and put a minus sign.",
      "<b>110110 − 010110 = 100000</b>. The 2's complement of 010110 is 101010. Final carry = 1: drop it.<pre>carry    1 1 1 1\n         1 1 0 1 1 0\n       + 1 0 1 0 1 0\n        ------------\n    (1)  1 0 0 0 0 0</pre>Check in decimal: 54 − 22 = 32.",
      "<b>10110 − 11010 = −00100</b>. The 2's complement of 11010 is 00110. Final carry = 0, so take the 2's complement of 11100: 00011 + 1 = 00100. The scanned pages leave the minus sign out; the right answer is −00100 ‡.<pre>carry      1 1\n         1 0 1 1 0\n       + 0 0 1 1 0\n        ----------\n    (0)  1 1 1 0 0\n2's      0 0 1 0 0</pre>Check in decimal: 22 − 26 = −4.",
      "<b>1010.11 − 1001.01 = 0001.10</b>. The 2's complement of 1001.01 is 0110.10 + 0.01 = <b>0110.11</b>. (One student summary writes 0110.10 here, which is only the 1's complement ‡.) Final carry = 1: drop it.<pre>carry    1 1   1   1\n         1 0 1 0 . 1 1\n       + 0 1 1 0 . 1 1\n        --------------\n    (1)  0 0 0 1 . 1 0</pre>Check in decimal: 10.75 − 9.25 = 1.5.",
      "<b>10100.01 − 11011.10 = −00111.01</b>. The 2's complement of 11011.10 is 00100.10. Final carry = 0: the 2's complement of 11000.11 is 00111.00 + 0.01 = 00111.01, with a minus.<pre>carry      1\n         1 0 1 0 0 . 0 1\n       + 0 0 1 0 0 . 1 0\n        ----------------\n    (0)  1 1 0 0 0 . 1 1\n2's      0 0 1 1 1 . 0 1</pre>Check in decimal: 20.25 − 27.5 = −7.25.",
      "<b>1101001 − 10110 = 1010011</b>. Different lengths (our example): 10110 becomes 0010110, and its 2's complement is 1101010.<pre>carry    1   1\n         1 1 0 1 0 0 1\n       + 1 1 0 1 0 1 0\n        --------------\n    (1)  1 0 1 0 0 1 1</pre>Check in decimal: 105 − 22 = 83."
     ],
     "fig": [
      "ic-twos"
     ],
     "figAt": {
      "ic-twos": 1
     },
     "figH": {
      "ic-twos": "Subtract with the 2's complement, step by step"
     }
    },
    {
     "h": "1's or 2's complement: which rule goes with which?",
     "pts": [
      "The sign test is the <b>same</b> in both methods: final carry 1 means positive, final carry 0 means negative. Only the last step is different.",
      "<b>Quick way to see the final carry:</b> count the digits after adding. If the sum has <b>one digit more</b> than the two numbers, the final carry is 1 (1100 + 1010 = 10110, five digits from four). If it has the <b>same</b> number of digits, the final carry is 0 (0101 + 0011 = 1000, four digits).",
      "Memory hook: in the 1's method you <b>add the 1</b>, because adding 1 was never done. In the 2's method the 1 was already added when you made the 2's complement, so you <b>drop</b> the carry.",
      "When the result is negative, use the <b>same</b> complement you started with: 1's with 1's, 2's with 2's.",
      "Equal numbers ‡: with the 2's complement, 0110 − 0110 gives 0110 + 1010 = (1) 0000, drop the carry, answer 0. With the 1's complement, 0110 + 1001 = (0) 1111, and its 1's complement is 0000, so the answer is again 0 (zero has no sign)."
     ],
     "table": [
      [
       "Step",
       "1's complement method",
       "2's complement method"
      ],
      [
       "Second number",
       "invert every bit",
       "invert every bit, then add 1"
      ],
      [
       "Then",
       "add",
       "add"
      ],
      [
       "Final carry = 1 (positive)",
       "add the 1 to the result",
       "drop the 1"
      ],
      [
       "Final carry = 0 (negative)",
       "1's complement of the result, with a minus",
       "2's complement of the result, with a minus"
      ]
     ],
     "fig": [
      "ic-final-carry"
     ],
     "figAt": {
      "ic-final-carry": 0
     },
     "figH": {
      "ic-final-carry": "The final carry decides: four endings"
     }
    },
    {
     "h": "Binary multiplication",
     "pts": [
      "Rules: 0 × 0 = 0, 1 × 0 = 0, 0 × 1 = 0, <b>1 × 1 = 1</b>. There is no carry while multiplying; carries appear only when you add the rows.",
      "Two stages, as in decimal (123 × 456 = 738 + 6150 + 49200 = 56088): <b>first multiply</b>, one row for each digit of the second number, each row shifted one place to the left; <b>then add</b> the rows.",
      "A digit 1 copies the first number; a digit 0 gives a row of zeros. You may skip the zero row, but <b>do not skip its shift</b>.",
      "<b>1011 × 101 = 110111</b>. The digits of 101 from the right are 1, 0, 1.<pre>          1 0 1 1\n    x       1 0 1\n     ------------\ncarry   1\n          1 0 1 1\n        0 0 0 0 0\n      1 0 1 1 0 0\n     ------------\n      1 1 0 1 1 1</pre>Check in decimal: 11 × 5 = 55.",
      "<b>1011 × 111 = 1001101</b>. Three equal rows, shifted 0, 1 and 2 places.<pre>            1 0 1 1\n    x         1 1 1\n     --------------\ncarry 1 1 1 1 1\n            1 0 1 1\n          1 0 1 1 0\n        1 0 1 1 0 0\n     --------------\n      1 0 0 1 1 0 1</pre>Check in decimal: 11 × 7 = 77.",
      "<b>10101 × 1101 = 100010001</b>. Four rows; the second one is all zeros.<pre>              1 0 1 0 1\n    x           1 1 0 1\n     ------------------\ncarry 1 1 1 1 1 1\n              1 0 1 0 1\n            0 0 0 0 0 0\n          1 0 1 0 1 0 0\n        1 0 1 0 1 0 0 0\n     ------------------\n      1 0 0 0 1 0 0 0 1</pre>Check in decimal: 21 × 13 = 273.",
      "More: 100 × 011 = <b>1100</b> (4 × 3 = 12); 0011 × 0101 = <b>0001111</b> (3 × 5 = 15); 111 × 11 = <b>10101</b> (7 × 3 = 21).",
      "<b>With fractions</b>: ignore the points, multiply, then count the digits after the point in <b>both</b> numbers and put the point that many places from the right. In decimal: 3.87 × 5.3 has 2 + 1 = 3 places, so 387 × 53 = 20511 becomes 20.511.",
      "<b>1011.01 × 110.1 = 1001001.001</b>. 2 + 1 = 3 places after the point. The first row under the line is the carries: one column adds to 1 + 1 + 1 + 1 = 100, so it writes 0 and carries 10.<pre>                1  0  1  1  0  1\n x                    1  1  0  1\n  ------------------------------\n    1  1  1 10  1  1  1\n                1  0  1  1  0  1\n             0  0  0  0  0  0  0\n          1  0  1  1  0  1  0  0\n       1  0  1  1  0  1  0  0  0\n  ------------------------------\n    1  0  0  1  0  0  1  0  0  1</pre>Check in decimal: 11.25 × 6.5 = 73.125.",
      "<b>Sheet 2, Q2 (a)</b>: 100 × 111 = <b>11100</b> (4 × 7 = 28); 100 × 11 = <b>1100</b> (4 × 3 = 12); 101 × 101 = <b>11001</b> (5 × 5 = 25); 101 × 110 = <b>11110</b> (5 × 6 = 30)."
     ],
     "fig": [
      "ic-multiply"
     ],
     "figAt": {
      "ic-multiply": 2
     },
     "figH": {
      "ic-multiply": "Multiplication calculator: shifted rows, then add"
     }
    },
    {
     "h": "Binary division ‡",
     "pts": [
      "Division is asked in the final 2024/25 but is not worked in the course files we have, so this section is the standard long division ‡.",
      "Method: take digits of the dividend from the left. If the divisor <b>fits</b>, write 1 above and subtract it. If it does <b>not fit</b>, write 0. Bring down the next digit and repeat. The quotient digit is only 0 or 1, so there is nothing to guess.",
      "<b>11011 ÷ 11</b>. 11 − 11 = 0; bring down 0, it does not fit: write 0; bring down 1, it does not fit: write 0; bring down 1 to get 11: write 1. Quotient <b>1001</b>.<pre>        1 0 0 1\n     ----------\n11 )  1 1 0 1 1\n      1 1\n      - -\n            1 1\n            1 1\n            - -\n              0</pre>Check in decimal: 27 ÷ 3 = 9.",
      "<b>1110 ÷ 100</b>. 111 − 100 = 11; bring down 0: 110 − 100 = 10. After the units digit there is still 10 left: put the point, bring down a zero, and continue. Quotient <b>11.1</b>.<pre>           1 1 . 1\n      ------------\n100 )  1 1 1 0 . 0\n       1 0 0\n       - - -\n         1 1 0\n         1 0 0\n         - - -\n           1 0   0\n           1 0   0\n           - -   -\n                 0</pre>Check in decimal: 14 ÷ 4 = 3.5.",
      "<b>11010 ÷ 101</b>. When the numbers do not divide exactly, stop at the units and write the remainder: <b>quotient 101, remainder 1</b>.<pre>           1 0 1\n      ----------\n101 )  1 1 0 1 0\n       1 0 1\n       - - -\n           1 1 0\n           1 0 1\n           - - -\n               1</pre>Check: 5 × 5 + 1 = 26, and 11010 = 26.",
      "Shortcut: dividing by 10, 100, 1000 in binary (2, 4, 8) moves the point 1, 2, 3 places to the <b>left</b>: 1110 ÷ 100 = 11.10 (14 ÷ 4 = 3.5)."
     ],
     "fig": [
      "ic-divide"
     ],
     "figAt": {
      "ic-divide": 1
     },
     "figH": {
      "ic-divide": "Long division calculator ‡"
     }
    },
    {
     "h": "Octal and hexadecimal addition",
     "pts": [
      "Same method as binary, with another base. Add the column in decimal. If the sum is <b>less than the base</b>, write it. If it reaches the base, <b>subtract the base</b>, write what is left and carry 1.",
      "Octal: the base is 8, digits 0 to 7. If you ever write an 8 or a 9, there is a mistake.",
      "Hexadecimal: the base is 16. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. A sum from 10 to 15 is written as a <b>letter with no carry</b>.",
      "<b>5471 + 3754 = 11445</b>. Octal. 1 + 4 = 5. 7 + 5 = 12, 12 − 8 = 4 carry 1. 4 + 7 + 1 = 12, write 4 carry 1. 5 + 3 + 1 = 9, 9 − 8 = 1 carry 1.<pre>carry 1 1 1\n        5 4 7 1\n    +   3 7 5 4\n     ----------\n      1 1 4 4 5</pre>Check in decimal: 2873 + 2028 = 4901.",
      "<b>2103 + 1162 = 3265</b>. Octal. No column reaches 8, so there is no carry.<pre>        2 1 0 3\n    +   1 1 6 2\n     ----------\n        3 2 6 5</pre>Check in decimal: 1091 + 626 = 1717.",
      "<b>5BA9 + D058 = 12C01</b>. Hexadecimal. 9 + 8 = 17, 17 − 16 = 1 carry 1. A + 5 + 1 = 16, write 0 carry 1. B + 0 + 1 = 12 = C. 5 + D = 18, 18 − 16 = 2 carry 1.<pre>carry 1   1 1\n        5 B A 9\n    +   D 0 5 8\n     ----------\n      1 2 C 0 1</pre>Check in decimal: 23465 + 53336 = 76801.",
      "<b>A10C + 8162 = 1226E</b>. Hexadecimal. C + 2 = 14 = E. 0 + 6 = 6. 1 + 1 = 2. A + 8 = 18, 18 − 16 = 2 carry 1.<pre>carry 1\n        A 1 0 C\n    +   8 1 6 2\n     ----------\n      1 2 2 6 E</pre>Check in decimal: 41228 + 33122 = 74350."
     ],
     "fig": [
      "ic-base-add"
     ],
     "figAt": {
      "ic-base-add": 2
     },
     "figH": {
      "ic-base-add": "Octal and hexadecimal addition, column by column"
     }
    },
    {
     "h": "Octal and hexadecimal subtraction",
     "pts": [
      "If the top digit is smaller, borrow 1 from the next column. The borrowed 1 is worth <b>8 in octal</b> and <b>16 in hexadecimal</b>, and the column you borrowed from goes down by 1.",
      "In these drawings the \"borrow\" row is written in decimal, so 25 means 9 + 16.",
      "<b>7403 − 1162 = 6221</b>. Octal. 3 − 2 = 1. 0 − 6: borrow, 0 + 8 = 8, 8 − 6 = 2. The 4 is now 3: 3 − 1 = 2. 7 − 1 = 6.<pre>borrow     3  8\n        7  4  0  3\n     -  1  1  6  2\n      ------------\n        6  2  2  1</pre>Check in decimal: 3843 − 626 = 3217.",
      "<b>6225 − 3276 = 2727</b>. Octal. 5 + 8 = 13, 13 − 6 = 7. The 2 is now 1: 1 + 8 = 9, 9 − 7 = 2. The next 2 is now 1: 1 + 8 = 9, 9 − 2 = 7. The 6 is now 5: 5 − 3 = 2.<pre>borrow  5  9  9 13\n        6  2  2  5\n     -  3  2  7  6\n      ------------\n        2  7  2  7</pre>Check in decimal: 3221 − 1726 = 1495.",
      "<b>A5B9 − 580D = 4DAC</b>. Hexadecimal. 9 + 16 = 25, 25 − 13 = 12 = C. B is now 10: 10 − 0 = 10 = A. 5 + 16 = 21, 21 − 8 = 13 = D. A is now 9: 9 − 5 = 4.<pre>borrow  9 21 10 25\n        A  5  B  9\n     -  5  8  0  D\n      ------------\n        4  D  A  C</pre>Check in decimal: 42425 − 22541 = 19884.",
      "<b>DF21 − 70E6 = 6E3B</b>. Hexadecimal. 1 + 16 = 17, 17 − 6 = 11 = B. The 2 is now 1: 1 + 16 = 17, 17 − 14 = 3. F is now 14: 14 − 0 = 14 = E. D − 7 = 13 − 7 = 6.<pre>borrow    14 17 17\n        D  F  2  1\n     -  7  0  E  6\n      ------------\n        6  E  3  B</pre>Check in decimal: 57121 − 28902 = 28219.",
      "Quick check without decimal: <b>result + second number = first number</b>. Example: 4DAC + 580D = A5B9 in hexadecimal."
     ],
     "fig": [
      "ic-base-sub"
     ],
     "figAt": {
      "ic-base-sub": 1
     },
     "figH": {
      "ic-base-sub": "Octal and hexadecimal subtraction, column by column"
     }
    },
    {
     "h": "Midterm 2021/22 and the course book: more arithmetic, solved",
     "pts": [
      "<b>Midterm 2021/22, Form A</b> (5 marks): (1101101)<sub>2</sub> + (0111011)<sub>2</sub> = <b>(10101000)<sub>2</sub></b>.<pre>carry   1111111\n        1101101\n      + 0111011\n       --------\n       10101000</pre>Check in decimal: 109 + 59 = 168.",
      "<b>Midterm 2021/22, Form B</b> (5 marks): (1101101)<sub>2</sub> − (1001011)<sub>2</sub> = <b>(0100010)<sub>2</sub></b>.<pre>   1101101\n - 1001011\n ---------\n   0100010</pre>Check in decimal: 109 − 75 = 34.",
      "<b>Book, addition:</b> 10110 + 10111 = <b>101101</b>. Check: 22 + 23 = 45.",
      "<b>Book, subtraction:</b> 1110101 − 1001010 = <b>101011</b>. Check: 117 − 74 = 43.",
      "<b>Book, multiplication:</b> 10110 × 1101 = <b>100011110</b>. Check: 22 × 13 = 286.<pre>        10110\n      x  1101\n    ---------\n        10110\n       00000\n      10110\n     10110\n    ---------\n    100011110</pre>",
      "<b>Book, octal subtraction:</b> (7451)<sub>8</sub> − (5643)<sub>8</sub> = <b>(1606)<sub>8</sub></b>. A borrow in octal brings <b>8</b>. Check: 3881 − 2979 = 902, and (1606)<sub>8</sub> = 512 + 384 + 0 + 6 = 902.",
      "Binary <b>division</b> is not in the course book either, so the section above stays the standard long division ‡."
     ]
    }
   ],
   "cards": [
    [
     "Binary addition: the five rules",
     "0 + 0 = 0. 0 + 1 = 1. 1 + 0 = 1. 1 + 1 = 10 (write 0, carry 1). 1 + 1 + 1 = 11 (write 1, carry 1)."
    ],
    [
     "Binary subtraction: the four rules",
     "0 − 0 = 0. 1 − 0 = 1. 1 − 1 = 0. 0 − 1 = 1 with a borrow of 1 from the next column."
    ],
    [
     "Binary multiplication: the four rules",
     "0 × 0 = 0. 1 × 0 = 0. 0 × 1 = 0. 1 × 1 = 1. No carry while multiplying, only while adding the rows."
    ],
    [
     "How much is a borrowed 1 worth?",
     "One whole base: 2 in binary, 8 in octal, 16 in hexadecimal."
    ],
    [
     "Borrowing when the next digits are zeros",
     "Go left to the first digit that is not 0 and lower it by 1. In binary every 0 you passed becomes 1, and your own digit gets + 2."
    ],
    [
     "1's complement of a binary number",
     "Invert every bit: 0 becomes 1 and 1 becomes 0. Example: 1001101 gives 0110010."
    ],
    [
     "2's complement, way 1",
     "Find the 1's complement, then add 1. Example: 01011010 gives 10100101, + 1 = 10100110."
    ],
    [
     "2's complement, way 2 (by eye)",
     "From the right, copy the digits up to and including the first 1, then invert everything to its left. Example: 01011010 gives 10100110."
    ],
    [
     "A − B using the 1's complement: the steps",
     "Same length. 1's complement of B only. Add it to A. Final carry 1: positive, add the 1 to the result. Final carry 0: negative, take the 1's complement of the result and write a minus."
    ],
    [
     "A − B using the 2's complement: the steps",
     "Same length. 2's complement of B only. Add it to A. Final carry 1: positive, drop the carry. Final carry 0: negative, take the 2's complement of the result and write a minus."
    ],
    [
     "Final carry in complement subtraction: what does it tell you?",
     "1 means the result is positive. 0 means the result is negative. This is the same in both methods."
    ],
    [
     "End-around carry",
     "Adding the final carry 1 back to the last place of the result. It is used only with the 1's complement. ‡"
    ],
    [
     "Where do you add the 1 when the number has a fraction?",
     "At the last place on the right. Example: the 2's complement of 11011.10 is 00100.01 + 0.01 = 00100.10."
    ],
    [
     "Multiplying numbers with fractions: where does the point go?",
     "Count the digits after the point in both numbers together, then count that many places from the right of the product. 1011.01 × 110.1 has 2 + 1 = 3 places: 1001001.001."
    ],
    [
     "1 + 1 + 1 + 1 in a binary column",
     "Four = 100: write 0 and carry 10 (two). It happens when adding several rows in a multiplication."
    ],
    [
     "Octal addition rule",
     "Add in decimal. If the sum is 8 or more, subtract 8, write the rest and carry 1. Example: 7 + 5 = 12, write 4 carry 1."
    ],
    [
     "Hexadecimal addition rule",
     "Add in decimal with A = 10 to F = 15. A sum of 10 to 15 is a letter with no carry. If the sum is 16 or more, subtract 16, write the rest and carry 1."
    ],
    [
     "Binary long division: what can each quotient digit be?",
     "Only 1 (the divisor fits, subtract it) or 0 (it does not fit, bring down the next digit). ‡"
    ],
    [
     "How do you check any result?",
     "Convert both numbers and the result to decimal and repeat the operation. Example: 1100 − 0101 = 0111 is 12 − 5 = 7."
    ]
   ],
   "qa": [
    [
     "Sheet 2, Q2 (a): Perform the following Binary arithmetic operations: 1) 1010 + 1010  2) 1011 + 1110  3) 10101 + 1000  4) 11101 + 1010  5) 1011 - 11  6) 1001 - 11  7) 1101 - 111  8) 1101 - 11  9) 100 × 111  10) 100 × 11  11) 101 × 101  12) 101 × 110",
     "1) 10100, because 10 + 10 = 20. 2) 11001, because 11 + 14 = 25. 3) 11101, because 21 + 8 = 29. 4) 100111, because 29 + 10 = 39. 5) 1000, because 11 − 3 = 8. 6) 110, because 9 − 3 = 6. 7) 110, because 13 − 7 = 6. 8) 1010, because 13 − 3 = 10. 9) 11100, because 4 × 7 = 28. 10) 1100, because 4 × 3 = 12. 11) 11001, because 5 × 5 = 25. 12) 11110, because 5 × 6 = 30.",
     "Sheet 2"
    ],
    [
     "Sheet 2, Q2 (b): Perform the following Octal arithmetic operations: 1) 5471 + 3754  2) 2103 + 1162  3) 7403 - 1162  4) 6225 - 3276",
     "1) 11445: 1 + 4 = 5; 7 + 5 = 12, write 4 carry 1; 4 + 7 + 1 = 12, write 4 carry 1; 5 + 3 + 1 = 9, write 1 carry 1. Check: 2873 + 2028 = 4901. 2) 3265, no carry. Check: 1091 + 626 = 1717. 3) 6221: 3 − 2 = 1; 0 + 8 − 6 = 2; 3 − 1 = 2; 7 − 1 = 6. Check: 3843 − 626 = 3217. 4) 2727: 5 + 8 − 6 = 7; 1 + 8 − 7 = 2; 1 + 8 − 2 = 7; 5 − 3 = 2. Check: 3221 − 1726 = 1495.",
     "Sheet 2"
    ],
    [
     "Sheet 2, Q2 (c): Perform the following Hexadecimal arithmetic operations: 1) 5BA9 + D058  2) A10C + 8162  3) A5B9 – 580D  4) DF21 – 70E6",
     "1) 12C01: 9 + 8 = 17, write 1 carry 1; 10 + 5 + 1 = 16, write 0 carry 1; 11 + 0 + 1 = 12 = C; 5 + 13 = 18, write 2 carry 1. Check: 23465 + 53336 = 76801. 2) 1226E: 12 + 2 = 14 = E; 0 + 6 = 6; 1 + 1 = 2; 10 + 8 = 18, write 2 carry 1. Check: 41228 + 33122 = 74350. 3) 4DAC: 9 + 16 − 13 = 12 = C; 10 − 0 = A; 5 + 16 − 8 = 13 = D; 9 − 5 = 4. Check: 42425 − 22541 = 19884. 4) 6E3B: 1 + 16 − 6 = 11 = B; 1 + 16 − 14 = 3; 14 − 0 = E; 13 − 7 = 6. Check: 57121 − 28902 = 28219.",
     "Sheet 2"
    ],
    [
     "Write the steps of binary subtraction using the 1's complement, and solve 1100 − 0101.",
     "Steps: (1) make the two numbers the same length; (2) find the 1's complement of the second number only; (3) change the subtraction to an addition and add; (4) look at the final carry: if it is 1 the result is positive and the 1 is added to the result, if it is 0 the result is negative, so take the 1's complement of the result and put a minus. Solution: the 1's complement of 0101 is 1010. 1100 + 1010 = 10110, so the final carry is 1 and the rest is 0110. 0110 + 1 = 0111. Check: 12 − 5 = 7.",
     "Lecture example"
    ],
    [
     "Solve 10110 − 11010 using the 2's complement, and explain how you know the sign.",
     "The 2's complement of 11010 is 00101 + 1 = 00110. Add: 10110 + 00110 = 11100, five digits, so the final carry is 0. No final carry means the result is negative. Take the 2's complement of 11100: 00011 + 1 = 00100. The answer is −00100, that is −100. Check: 22 − 26 = −4.",
     "Lecture example"
    ],
    [
     "Compare the 1's complement method and the 2's complement method of subtraction.",
     "Same in both: the numbers are made the same length, only the second number is complemented, the subtraction becomes an addition, final carry 1 means positive and final carry 0 means negative. Different: in the 1's method the second number is only inverted, a final carry of 1 is added to the result, and a negative result is corrected with the 1's complement. In the 2's method the second number is inverted and 1 is added, a final carry of 1 is dropped, and a negative result is corrected with the 2's complement."
    ],
    [
     "Explain two ways to find the 2's complement of 01011010 and show that they agree.",
     "Way 1: invert every bit to get the 1's complement, 10100101, then add 1: 10100110. Way 2: from the right copy the digits up to and including the first 1, which gives 10, then invert the other six digits 010110 to 101001. Together: 10100110. Both ways give 10100110. Check: a number plus its 2's complement gives 1 followed by zeros: 01011010 + 10100110 = 100000000. ‡",
     "Lecture example"
    ],
    [
     "Multiply 1011.01 × 110.1 and check the answer in decimal.",
     "Ignore the points: 101101 × 1101. The rows are 101101, then 0000000, then 10110100, then 101101000. Their sum is 1001001001. The first number has 2 digits after the point and the second has 1, so the product has 3: 1001001.001. Check: 11.25 × 6.5 = 73.125.",
     "Student summary"
    ],
    [
     "Solve 100101 ÷ 110 in binary, give the quotient and the remainder, and check in decimal. ‡",
     "110 does not fit in 100, so take 1001: 1001 − 110 = 11, write 1. Bring down 0: 110 − 110 = 0, write 1. Bring down 1: 110 does not fit in 1, write 0. The quotient is 110 and the remainder is 1. Check: 100101 = 37 and 110 = 6, and 6 × 6 + 1 = 37."
    ]
   ],
   "quiz": [
    {
     "q": "Perform the following Binary arithmetic operation: 1010 + 1010 =",
     "src": "Sheet 2",
     "a": 2,
     "o": [
      [
       "0000",
       "This writes 0 for each 1 + 1 but never carries the 1 to the next column."
      ],
      [
       "2020",
       "This is decimal addition. The digit 2 does not exist in binary; two is written 10."
      ],
      [
       "10100",
       "Correct. Both 1 + 1 columns write 0 and carry 1. Check: 10 + 10 = 20."
      ],
      [
       "10000",
       "The first carry was forgotten: the third column from the right must become 0 + 0 + 1 = 1."
      ]
     ]
    },
    {
     "q": "Perform the following Binary arithmetic operation: 1011 + 1110 =",
     "src": "Sheet 2",
     "a": 0,
     "o": [
      [
       "11001",
       "Correct. 1; then 10; then 0 + 1 + 1 = 10; then 1 + 1 + 1 = 11. Check: 11 + 14 = 25."
      ],
      [
       "1001",
       "The last carry was thrown away. In plain addition it is written as a new digit on the left."
      ],
      [
       "10001",
       "The last column is 1 + 1 + 1 = 11, so it writes 1, not 0. The incoming carry was missed there."
      ],
      [
       "0101",
       "All the carries were ignored: every 1 + 1 was written as 0 and nothing moved left."
      ]
     ]
    },
    {
     "q": "Perform the following Binary arithmetic operation: 11101 + 1010 =",
     "src": "Sheet 2",
     "a": 3,
     "o": [
      [
       "110001",
       "The shorter number was lined up from the left (as 10100). Numbers line up from the right."
      ],
      [
       "10111",
       "The carry from the 1 + 1 column was forgotten, so the result is even smaller than 11101."
      ],
      [
       "00111",
       "The columns are right but the final carry was dropped; 7 cannot be the sum of 29 and 10."
      ],
      [
       "100111",
       "Correct. 1010 is written as 01010 under 11101. Check: 29 + 10 = 39."
      ]
     ]
    },
    {
     "q": "Perform the following Binary arithmetic operation: 1011 - 11 =",
     "src": "Sheet 2",
     "a": 1,
     "o": [
      [
       "1110",
       "This is the addition 11 + 3 = 14. The question has a minus sign."
      ],
      [
       "1000",
       "Correct. Both right columns are 1 − 1 = 0 and the rest comes down. Check: 11 − 3 = 8."
      ],
      [
       "1001",
       "The rightmost column is 1 − 1 = 0, not 1. This answer is 9, but 11 − 3 = 8."
      ],
      [
       "1010",
       "The second column is also 1 − 1 = 0. Here only the first 1 of the number 11 was subtracted."
      ]
     ]
    },
    {
     "q": "Perform the following Binary arithmetic operation: 1001 - 11 =",
     "src": "Sheet 2",
     "a": 2,
     "o": [
      [
       "1010",
       "The borrow was never paid: 0 − 1 was written as 1 without changing the digits on the left."
      ],
      [
       "1100",
       "This is 9 + 3 = 12, the sum. The operation asked for is a subtraction."
      ],
      [
       "110",
       "Correct. The borrow comes from the leftmost 1, and the 0 it passes becomes 1. Check: 9 − 3 = 6."
      ],
      [
       "1110",
       "The leftmost 1 lent its value, so it must become 0. Here it stayed 1, which makes 14."
      ]
     ]
    },
    {
     "q": "Perform the following Binary arithmetic operation: 1101 - 111 =",
     "src": "Sheet 2",
     "a": 0,
     "o": [
      [
       "110",
       "Correct. The second column borrows, so the third becomes 0 and must borrow too. Check: 13 − 7 = 6."
      ],
      [
       "1010",
       "No borrow was ever taken off: each 0 − 1 or 1 − 0 was written as 1 on its own."
      ],
      [
       "1110",
       "The third column borrowed from the leftmost 1, but that 1 was not changed to 0."
      ],
      [
       "10100",
       "This is the sum 13 + 7 = 20. A difference of two positive numbers cannot be bigger than the first number."
      ]
     ]
    },
    {
     "q": "Perform the following Binary arithmetic operation: 1101 - 11 =",
     "src": "Sheet 2",
     "a": 3,
     "o": [
      [
       "1110",
       "The third column lent a 1 to the second and must drop to 0; here it was left as 1."
      ],
      [
       "110",
       "The borrow was taken from the leftmost 1. It must come from the nearest 1 on the left."
      ],
      [
       "10000",
       "This is the sum 13 + 3 = 16, not the difference."
      ],
      [
       "1010",
       "Correct. 1 − 1 = 0; borrow, 2 − 1 = 1; 0 − 0 = 0; 1. Check: 13 − 3 = 10."
      ]
     ]
    },
    {
     "q": "Perform the following Binary arithmetic operation (multiplication): 100 × 111 =",
     "src": "Sheet 2",
     "a": 1,
     "o": [
      [
       "1011",
       "This adds the numbers (4 + 7 = 11) instead of multiplying them."
      ],
      [
       "11100",
       "Correct. The rows are 100, 1000 and 10000, and they add with no carry. Check: 4 × 7 = 28."
      ],
      [
       "1110",
       "One shift is missing: this is half of the right product, 14 instead of 28."
      ],
      [
       "10100",
       "The middle row (1000) was left out, so only 4 × 5 = 20 was calculated."
      ]
     ]
    },
    {
     "q": "Perform the following Binary arithmetic operation (multiplication): 101 × 101 =",
     "src": "Sheet 2",
     "a": 2,
     "o": [
      [
       "1111",
       "The zero row was skipped together with its shift: 101 + 1010 = 1111. The third row must be 10100."
      ],
      [
       "10001",
       "The rows are right, but the carry from the column 1 + 1 was forgotten."
      ],
      [
       "11001",
       "Correct. 101 + 0000 + 10100 = 11001. Check: 5 × 5 = 25."
      ],
      [
       "1010",
       "This is 5 + 5 = 10, the sum of the two numbers, not the product."
      ]
     ]
    },
    {
     "q": "Perform the following Binary arithmetic operation (multiplication): 101 × 110 =",
     "src": "Sheet 2",
     "a": 3,
     "o": [
      [
       "1111",
       "The row of the digit 0 was skipped without its shift, so the answer is half: 15."
      ],
      [
       "1011",
       "This is the sum 5 + 6 = 11. Multiplication needs one shifted row for each digit."
      ],
      [
       "10100",
       "Only the last row was written. The row of the middle digit, 1010, must be added to it."
      ],
      [
       "11110",
       "Correct. 000 + 1010 + 10100 = 11110. Check: 5 × 6 = 30."
      ]
     ]
    },
    {
     "q": "Perform the following Octal arithmetic operation: 2103 + 1162 =",
     "src": "Sheet 2",
     "a": 0,
     "o": [
      [
       "3265",
       "Correct. No column reaches 8, so nothing is carried. Check: 1091 + 626 = 1717."
      ],
      [
       "3365",
       "A carry was taken from 0 + 6 = 6. A column carries only when it reaches 8."
      ],
      [
       "1717",
       "This is the sum written in decimal. The question works in octal, so the answer is 3265."
      ],
      [
       "721",
       "This is the difference 2103 − 1162 in octal, not the sum."
      ]
     ]
    },
    {
     "q": "Perform the following Octal arithmetic operation: 7403 - 1162 =",
     "src": "Sheet 2",
     "a": 1,
     "o": [
      [
       "6241",
       "The borrowed 1 was counted as 10. In octal it is worth 8, so 8 − 6 = 2."
      ],
      [
       "6221",
       "Correct. 3 − 2 = 1; 8 − 6 = 2; the 4 is now 3, 3 − 1 = 2; 7 − 1 = 6. Check: 3843 − 626 = 3217."
      ],
      [
       "6321",
       "The 4 lent a 1 and became 3, so its column is 3 − 1 = 2, not 3."
      ],
      [
       "6361",
       "The digits were swapped in the second column: 6 − 0 was used because 0 − 6 looked impossible."
      ]
     ]
    },
    {
     "q": "Perform the following Octal arithmetic operation: 6225 - 3276 =",
     "src": "Sheet 2",
     "a": 2,
     "o": [
      [
       "2949",
       "This is decimal subtraction. A 9 can never appear in an octal answer."
      ],
      [
       "3051",
       "In each column the smaller digit was taken from the bigger one instead of borrowing."
      ],
      [
       "2727",
       "Correct. 13 − 6 = 7; 9 − 7 = 2; 9 − 2 = 7; 5 − 3 = 2. Check: 3221 − 1726 = 1495."
      ],
      [
       "3037",
       "The columns borrowed 8 correctly, but the digits that lent a 1 were not lowered by 1."
      ]
     ]
    },
    {
     "q": "Perform the following Hexadecimal arithmetic operation: A10C + 8162 =",
     "src": "Sheet 2",
     "a": 3,
     "o": [
      [
       "226E",
       "The last carry is missing: A + 8 = 18 = 16 + 2 gives 2 and a new digit 1 on the left."
      ],
      [
       "12274",
       "C + 2 = 14 was handled in decimal (write 4, carry 1). In hexadecimal 14 is the single digit E."
      ],
      [
       "1826E",
       "18 was written as it is. It is more than 16, so subtract 16: write 2 and carry 1."
      ],
      [
       "1226E",
       "Correct. E, 6, 2, then 18 − 16 = 2 with a carry of 1. Check: 41228 + 33122 = 74350."
      ]
     ]
    },
    {
     "q": "Perform the following Hexadecimal arithmetic operation: A5B9 – 580D =",
     "src": "Sheet 2",
     "a": 1,
     "o": [
      [
       "4DBC",
       "B lent a 1 to the first column, so it is 10 there: 10 − 0 = A, not B."
      ],
      [
       "4DAC",
       "Correct. 25 − 13 = C; 10 − 0 = A; 21 − 8 = D; 9 − 5 = 4. Check: 42425 − 22541 = 19884."
      ],
      [
       "5DAC",
       "The leading A lent a 1 and became 9, so the last column is 9 − 5 = 4, not 5."
      ],
      [
       "47A6",
       "The borrowed 1 was counted as 10. In hexadecimal it is worth 16."
      ]
     ]
    },
    {
     "q": "Perform the following Hexadecimal arithmetic operation: DF21 – 70E6 =",
     "src": "Sheet 2",
     "a": 0,
     "o": [
      [
       "6E3B",
       "Correct. 17 − 6 = B; 17 − 14 = 3; 14 − 0 = E; 13 − 7 = 6. Check: 57121 − 28902 = 28219."
      ],
      [
       "6F3B",
       "F lent a 1 to the column on its right, so it becomes 14: 14 − 0 = E, not F."
      ],
      [
       "6E4B",
       "The 2 lent a 1 first and became 1, so the column is 17 − 14 = 3, not 18 − 14 = 4."
      ],
      [
       "15007",
       "This is the sum DF21 + 70E6. The question asks for the difference."
      ]
     ]
    },
    {
     "q": "Find 1's complement of the following number: 1001101",
     "src": "Lecture example",
     "a": 2,
     "o": [
      [
       "0110011",
       "This is the 2's complement: after inverting, 1 was added. The 1's complement stops at inverting."
      ],
      [
       "1011001",
       "This writes the digits in reverse order. The complement inverts each bit in its own place."
      ],
      [
       "0110010",
       "Correct. Every 1 became 0 and every 0 became 1, and the number of bits stayed 7."
      ],
      [
       "1001100",
       "Only the last bit was inverted. All seven bits must be inverted."
      ]
     ]
    },
    {
     "q": "Find 2's complement of the following number: 110110",
     "src": "Lecture example",
     "a": 1,
     "o": [
      [
       "001001",
       "This is only the 1's complement. The second step, adding 1, is missing."
      ],
      [
       "001010",
       "Correct. 110110 → 001001, then + 1 = 001010. By eye: keep the last 10, invert the rest."
      ],
      [
       "110111",
       "1 was added to the number itself, without inverting it first."
      ],
      [
       "101010",
       "The leftmost bit was left as it is. Every bit to the left of the first 1 must be inverted."
      ]
     ]
    },
    {
     "q": "Perform subtraction of the following numbers using 1's complement: 0101 - 1100",
     "src": "Lecture example",
     "a": 3,
     "o": [
      [
       "0111",
       "The size is right but the sign is missing. The final carry is 0, so the result is negative. (The scanned page also forgot the minus ‡.)"
      ],
      [
       "−1000",
       "1000 is the sum before the last step. With carry 0 you must still take its 1's complement."
      ],
      [
       "1001",
       "1 was added to the sum, but that is done only when the final carry is 1. Here it is 0."
      ],
      [
       "−0111",
       "Correct. 0101 + 0011 = 1000 with no final carry; invert it and write a minus. Check: 5 − 12 = −7."
      ]
     ]
    },
    {
     "q": "Perform subtraction of the following numbers using 2's complement: 10110 - 11010",
     "src": "Lecture example",
     "a": 0,
     "o": [
      [
       "−00100",
       "Correct. 10110 + 00110 = 11100 with no final carry; its 2's complement is 00100, with a minus. Check: 22 − 26 = −4."
      ],
      [
       "−00011",
       "The sum 11100 was only inverted. In the 2's method you must also add 1."
      ],
      [
       "11100",
       "This is the sum before the last step. A final carry of 0 means it still needs its 2's complement and a minus."
      ],
      [
       "00100",
       "The minus sign is missing: 22 − 26 cannot be positive. (The scanned page also forgot it ‡.)"
      ]
     ]
    }
   ]
  },
  {
   "n": 5,
   "title": "Database Systems and Business Intelligence",
   "notes": [
    {
     "h": "Why learn about databases? The first definitions",
     "pts": [
      "<b>Database</b>: an <b>organized collection of data</b>.",
      "<b>Database management system (DBMS)</b>: a <b>group of programs that manipulate the database</b> and <b>provide an interface</b> between the database and its users and other application programs.",
      "<b>Database administrator (DBA)</b>: a <b>skilled IS professional</b> who directs all activities related to an organization's database.",
      "<b>Data management</b>: without data and the ability to process it, an organization could not successfully complete most business activities. Data is one of the most valuable resources that a firm possesses.",
      "<b>Data consists of raw facts</b>. To transform data into useful <b>information</b>, it must first be <b>organized in a meaningful way</b>.",
      "<b>Business intelligence (BI)</b>: the process of getting <b>enough of the right information</b> in a <b>timely manner</b> and <b>usable form</b>."
     ]
    },
    {
     "h": "The hierarchy of data",
     "pts": [
      "The hierarchy, smallest to largest: <b>bits, characters, fields, records, files, and databases</b>.",
      "Each level is a collection of the level below it: related fields make a record, related records make a file, and integrated, related files make a database.",
      "Read the slide figure like this: the <b>field</b> <i>Fiske</i> is one part of the <b>record</b> of one employee (SSN, last and first name, hire date). Three such records make the <b>personnel file</b>. The personnel, department and payroll files make the <b>project database</b>.",
      "The figure writes the letter F as <code>1000110</code>, which is the 7-bit ASCII code. Stored in a full byte of 8 bits it is <code>01000110</code> (decimal 70) ‡."
     ],
     "table": [
      [
       "Level",
       "Definition",
       "Example in the slide figure"
      ],
      [
       "Bit",
       "A binary digit: a circuit that is either on or off",
       "0 or 1"
      ],
      [
       "Byte",
       "Typically made up of eight bits",
       "One byte holds one character"
      ],
      [
       "Character",
       "Basic building block of information",
       "1000110 (letter F in ASCII)"
      ],
      [
       "Field",
       "Name, number, or combination of characters that describes an aspect of a business object or activity",
       "Fiske (last name field)"
      ],
      [
       "Record",
       "Collection of related data fields",
       "098-40-1370 Fiske, Steven 01-05-1985"
      ],
      [
       "File",
       "Collection of related records",
       "Personnel file (three records)"
      ],
      [
       "Database",
       "Collection of integrated and related files",
       "Project database: personnel, department and payroll files"
      ]
     ],
     "fig": [
      "ic-levels"
     ],
     "figAt": {
      "ic-levels": 1
     },
     "figH": {
      "ic-levels": "From one bit to a whole database"
     }
    },
    {
     "h": "Data entities, attributes, and keys",
     "pts": [
      "<b>Entity</b>: a <b>generalized class of people, places, or things (objects)</b> for which data is collected, stored, and maintained. Example: Employee.",
      "<b>Attribute</b>: a <b>characteristic of an entity</b>. Example: last name, first name, hire date, department number.",
      "<b>Data item</b>: the <b>specific value of an attribute</b>. Example: <i>Buckley</i> is a data item of the attribute last name.",
      "<b>Key</b>: a field or set of fields in a record that is <b>used to identify the record</b>.",
      "<b>Primary key</b>: a field or set of fields that <b>uniquely identifies the record</b>. In the table it is the employee number: no two employees share it.",
      "In the slide figure (above): <b>columns = attributes (fields)</b>, <b>rows = entities (records)</b>, and the employee number is the <b>key field</b>."
     ],
     "table": [
      [
       "Employee #",
       "Last name",
       "First name",
       "Hire date",
       "Dept. number"
      ],
      [
       "005-10-6321",
       "Johns",
       "Francine",
       "10-07-1997",
       "257"
      ],
      [
       "549-77-1001",
       "Buckley",
       "Bill",
       "02-17-1979",
       "632"
      ],
      [
       "098-40-1370",
       "Fiske",
       "Steven",
       "01-05-1985",
       "598"
      ]
     ],
     "fig": [
      "ic-table"
     ],
     "figAt": {
      "ic-table": 4
     },
     "figH": {
      "ic-table": "The parts of a table: tap a word"
     }
    },
    {
     "h": "Traditional approach and database approach",
     "pts": [
      "<b>Traditional approach to data management</b>: <b>separate data files</b> are created and stored for <b>each application program</b>.",
      "Traditional file-oriented applications are often characterized by <b>program-data dependence</b>: programs and data developed for one application are incompatible with those of another ‡.",
      "<b>Database approach to data management</b>: a <b>pool of related data is shared by multiple application programs</b>.",
      "The slide figure, left to right: <b>Database</b> (payroll, inventory, invoicing and other data), then the <b>Interface</b> (the DBMS), then the <b>Application programs</b> (payroll program, invoicing program, inventory control program, management inquiries), then the <b>Users</b>, who get the reports.",
      "<b>Three disadvantages</b> of the database approach (table above): more complexity, more difficult to recover from a failure, more expensive.",
      "The slides do not list the advantages. The main ones are: less data redundancy (repetition), better data integrity, easier updating, data and program independence, and shared data ‡."
     ],
     "table": [
      [
       "Disadvantage of the database approach",
       "Explanation"
      ],
      [
       "More complexity",
       "DBMSs can be difficult to set up and operate. Many decisions must be made correctly for the DBMS to work effectively. In addition, users have to learn new procedures to take full advantage of a DBMS."
      ],
      [
       "More difficult to recover from a failure",
       "With the traditional approach to file management, a failure of a file affects only a single program. With a DBMS, a failure can shut down the entire database."
      ],
      [
       "More expensive",
       "DBMSs can be more expensive to purchase and operate. The expense includes the cost of the database and specialized personnel, such as a database administrator, who is needed to design and operate the database. Additional hardware might also be required."
      ]
     ],
     "fig": [
      "ic-approach"
     ],
     "figAt": {
      "ic-approach": 3
     },
     "figH": {
      "ic-approach": "Separate files or one shared database? Break it and see"
     }
    },
    {
     "h": "Data modeling and database characteristics",
     "pts": [
      "When building a database, an organization must consider <b>four things</b>:<br>(1) <b>Content</b>: what data should be collected and at what cost?<br>(2) <b>Access</b>: what data should be provided to which users and when?<br>(3) <b>Logical structure</b>: how should data be arranged so that it makes sense to a given user?<br>(4) <b>Physical organization</b>: where should data be physically located?",
      "Building a database requires <b>two types of designs</b>. <b>Logical design</b>: an <b>abstract model</b> of how data should be structured and arranged to meet an organization's information needs.",
      "<b>Physical design</b>: <b>starts from the logical</b> database design and <b>fine-tunes it for performance and cost</b> considerations.",
      "<b>Data model</b>: a <b>diagram of data entities and their relationships</b>.",
      "<b>Enterprise data modeling</b>: starts by investigating the general data and information needs of the organization at the <b>strategic level</b>.",
      "<b>Entity-relationship (ER) diagrams</b>: data models that use <b>basic graphical symbols</b> to show the organization of and relationships between data.",
      "The slide example (listed above): a salesperson <b>serves</b> customers, a customer <b>places</b> orders, an order <b>includes</b> line items, a product is <b>specified</b> by line items, and an order <b>generates</b> an invoice.",
      "The three-line fork at one end of a line (<b>crow's foot</b>) means <b>many</b> ‡. So one customer can place many orders, but there is no fork at Invoice: one order generates one invoice.",
      "Why draw it? Developing ER diagrams helps ensure that the <b>logical structure of application programs is consistent</b> with the data relationships in the database."
     ],
     "code": "ER DIAGRAM: CUSTOMER ORDER DATABASE\nSalesperson -[serves]-> Customer (many)\nCustomer -[places]-> Orders (many)\nOrders -[includes]-> Line items (many)\nLine items (many) -[specifies]-> Product\nOrders -[generates]-> Invoice (one)",
     "fig": [
      "ic-er"
     ],
     "figAt": {
      "ic-er": 7
     },
     "figH": {
      "ic-er": "The ER diagram, one relationship at a time"
     }
    },
    {
     "h": "The relational database model",
     "pts": [
      "<b>Relational model</b>: describes data using a <b>standard tabular format</b>. All data elements are placed in <b>two-dimensional tables</b>, also called <b>relations</b>.",
      "Each <b>row</b> of a table represents a <b>data entity</b>. <b>Columns</b> represent <b>attributes</b>.",
      "More exactly, the entity is the whole class (Manager) and one row is <b>one instance</b> of it (one manager) ‡. If the exam uses the slide's sentence \"each row represents a data entity\", it is true.",
      "<b>Domain</b>: the <b>allowable values</b> for data attributes. Example: the domain of a month number is 1 to 12 ‡.",
      "As long as tables share <b>at least one common element</b>, they can be <b>linked</b> to output useful information. Here (tables above) the department number is common to all three tables, and the manager's SSN is common to Department and Manager.",
      "Some organizations might use an <b>employee number instead of the Social Security number (SSN)</b> in the Department and Manager tables.",
      "The slide's simplified ER diagram of these tables: Manager <b>supervises</b> Department, Department <b>performs</b> Project. The forks are at Department and at Project: one manager can supervise many departments, and one department can perform many projects."
     ],
     "code": "PROJECT TABLE\nProject | Description  | Dept. number\n155     | Payroll      | 257\n498     | Widgets      | 632\n226     | Sales manual | 598\n\nDEPARTMENT TABLE\nDept. | Dept. name    | Manager SSN\n257   | Accounting    | 005-10-6321\n632   | Manufacturing | 549-77-1001\n598   | Marketing     | 098-40-1370\n\nMANAGER TABLE\nSSN         | Last    | First    | Hire date  | Dept.\n005-10-6321 | Johns   | Francine | 10-07-1997 | 257\n549-77-1001 | Buckley | Bill     | 02-17-1979 | 632\n098-40-1370 | Fiske   | Steven   | 01-05-1985 | 598"
    },
    {
     "h": "Manipulating data: selecting, projecting, joining, linking",
     "pts": [
      "Remember it like this: <b>selecting works on rows</b>, <b>projecting works on columns</b>, <b>joining and linking work on two or more tables</b>.",
      "<b>Worked example, linking</b>. Question: who manages the <i>Sales manual</i> project, and when was this manager hired?<br>Step 1, Project table: Sales manual has department number 598.<br>Step 2, Department table: 598 is Marketing, and its manager SSN is 098-40-1370.<br>Step 3, Manager table: 098-40-1370 is <b>Steven Fiske</b>, hired <b>01-05-1985</b>.",
      "<b>Worked example, joining</b> Project and Department on the department number gives the rows:<br>155, Payroll, 257, Accounting, 005-10-6321<br>498, Widgets, 632, Manufacturing, 549-77-1001<br>226, Sales manual, 598, Marketing, 098-40-1370",
      "<b>Data cleanup</b>: the process of <b>looking for and fixing inconsistencies</b> to ensure that data is <b>accurate and complete</b>. It eliminates <b>redundancies</b> (needless repetition) and <b>anomalies</b> (problems and irregularities in the data)."
     ],
     "table": [
      [
       "Operation",
       "What it does",
       "Example on the slide tables"
      ],
      [
       "Selecting",
       "Eliminates rows according to certain criteria",
       "Managers hired after 1980: keep Johns and Fiske, drop Buckley"
      ],
      [
       "Projecting",
       "Eliminates columns in a table",
       "Keep only last name and hire date of the managers"
      ],
      [
       "Joining",
       "Combines two or more tables",
       "Project + Department in one table"
      ],
      [
       "Linking",
       "Manipulating two or more tables that share at least one common data attribute",
       "From a project to the name of its manager"
      ]
     ],
     "fig": [
      "ic-sift",
      "ic-follow"
     ],
     "figAt": {
      "ic-sift": 0,
      "ic-follow": 1
     },
     "figH": {
      "ic-sift": "Selecting and projecting on the Manager table",
      "ic-follow": "Linking: from a project to its manager"
     }
    },
    {
     "h": "Database management systems and database types",
     "pts": [
      "Creating and implementing the <b>right</b> database system ensures that the database will support both <b>business activities and goals</b>. Capabilities and types of database systems vary considerably.",
      "<b>Three types</b> (table above): <b>flat file</b> (records not related), <b>single user</b> (one person at a time), <b>multiple user</b> (dozens or hundreds at the same time).",
      "<b>Basic functions of a DBMS</b>: (1) providing user views, (2) creating and modifying the database, (3) storing and retrieving data, (4) manipulating data and generating reports. The next two sections explain them in this order.",
      "\"IBM\" in the slide is the company; its multiple-user product is <b>DB2</b> ‡."
     ],
     "table": [
      [
       "Type",
       "Meaning",
       "Examples in the slides"
      ],
      [
       "Flat file",
       "Simple database program whose records have no relationship to one another",
       "No example in the slides"
      ],
      [
       "Single user",
       "Only one person can use the database at a time",
       "Access, FileMaker, and InfoPath (really a forms program ‡)"
      ],
      [
       "Multiple user",
       "Allows dozens or hundreds of people to access the same database system at the same time",
       "Oracle, Sybase, and IBM"
      ]
     ]
    },
    {
     "h": "User views, schema, DDL and the data dictionary",
     "pts": [
      "<b>Schema</b>: used to <b>describe the entire database</b>. It can be <b>part of the database or a separate schema file</b>.",
      "The DBMS can <b>reference a schema</b> to find where to access the requested data in relation to another piece of data.",
      "<b>Data definition language (DDL)</b>: a collection of <b>instructions and commands used to define and describe data and relationships</b> in a specific database. It allows the database's creator to describe the data and relationships that are to be contained in the schema.",
      "<b>Data dictionary</b>: a <b>detailed description of all the data used in the database</b>.",
      "The slide's example entry is above: for the element <code>PARTNO</code> it stores the description, other names, value range, data type and number of positions, plus who prepared and approved it, the dates, the version and the page.",
      "Do not mix them: the <b>schema</b> describes the whole structure, the <b>DDL</b> is the language that writes it, the <b>data dictionary</b> explains every data element."
     ],
     "code": "A TYPICAL DATA DICTIONARY ENTRY\nNORTHWESTERN MANUFACTURING\nPrepared by:       D. Bordwell\nDate:              04 August 2007\nApproved by:       J. Edwards\nDate:              13 October 2007\nVersion:           3.1\nPage:              1 of 1\nData element name: PARTNO\nDescription:       Inventory part number\nOther names:       PTNO\nValue range:       100 to 5000\nData type:         Numeric\nPositions:         4 positions or columns"
    },
    {
     "h": "Storing, retrieving and manipulating data: DML and SQL",
     "pts": [
      "When an application program needs data, it <b>requests the data through the DBMS</b>. It does not go to the storage device directly.",
      "The slide figure shows two paths. <b>Logical access path (LAP)</b>: between the <b>DBMS and what asks</b> for data (management inquiries, other software, application programs). <b>Physical access path (PAP)</b>: between the <b>DBMS and the data on the storage device</b>.",
      "<b>Concurrency control</b>: used to avoid a potential problem. The slide does not name the problem: it is <b>two or more users or programs accessing (and changing) the same record at the same time</b> ‡.",
      "<b>Data manipulation language (DML)</b>: <b>commands that manipulate the data</b> in a database.",
      "<b>Structured Query Language (SQL)</b>: adopted by the <b>American National Standards Institute (ANSI)</b> as the <b>standard query language for relational databases</b>.",
      "Once a database has been set up and loaded with data, it can produce <b>reports, documents, and other outputs</b>.",
      "A small SQL command (above) on the Manager table: <code>WHERE</code> does the <b>selecting</b> (keeps rows of department 598) and the column list after <code>SELECT</code> does the <b>projecting</b> ‡. SQL code is not in the slides; you only need the definition for the exam."
     ],
     "code": "SELECT LastName, HireDate\nFROM Manager\nWHERE DeptNumber = 598;\n\n-- Result:\n-- Fiske | 01-05-1985",
     "fig": [
      "ic-access",
      "ic-clash"
     ],
     "figAt": {
      "ic-access": 1,
      "ic-clash": 2
     },
     "figH": {
      "ic-access": "The two access paths: LAP and PAP",
      "ic-clash": "Why concurrency control? Two sellers, one record ‡"
     }
    },
    {
     "h": "Database administration, choosing a DBMS and using it",
     "pts": [
      "<b>DBA</b>: works <b>with users</b> to decide the content of the database, and <b>with programmers</b> as they build applications, to ensure that their programs comply with database management system standards and conventions.",
      "<b>Data administrator</b>: responsible for <b>defining and implementing consistent principles</b> for a variety of data issues.",
      "<b>Popular DBMSs for end users</b>: Microsoft's <b>Access</b>, and <b>FileMaker Pro</b> (a different company's product ‡).",
      "<b>Database as a Service (DaaS)</b>: an <b>emerging database system</b> in which <b>database administration is provided by the service provider</b>.",
      "<b>Special-purpose database systems</b>: specialized packages used for specific purposes or in specific industries. Slide examples: Israeli Holocaust Database (www.yadvashem.org), the <b>iTunes store</b> music and video catalog, and <b>Morphbank</b> (www.morphbank.net), which allows researchers to continually update and expand a library of over 96,000 biological images.",
      "<b>Selecting a DBMS</b>, characteristics to consider: (1) database size, (2) database cost, (3) concurrent users, (4) performance, (5) integration, (6) vendor.",
      "DBMSs can act as <b>front-end or back-end applications</b>. <b>Front-end</b> applications interact <b>directly with people or users</b>. <b>Back-end</b> applications interact with <b>other programs or applications</b>.",
      "<b>Database applications</b> manipulate the content of a database to produce useful information. Common manipulations: <b>searching, filtering, synthesizing, and assimilating</b> data.",
      "<b>Linking databases to the Internet, the Semantic Web</b>: developing a <b>seamless integration of traditional databases with the Internet</b>. It allows people to access and manipulate a number of traditional databases at the same time through the Internet."
     ]
    },
    {
     "h": "Data warehouses, data marts, and data mining",
     "pts": [
      "<b>Data warehouse</b>: a database that holds <b>business information from many sources in the enterprise</b>. Data warehouses are relational database management systems specifically designed to <b>support management decision making</b>.",
      "<b>Data mart</b>: a <b>subset of a data warehouse</b>. Example: only the sales department's part ‡.",
      "<b>Data mining</b>: an information-analysis tool that involves the <b>automated discovery of patterns and relationships</b> in a data warehouse.",
      "<b>Elements of a data warehouse</b> (slide figure), in order: sources (<b>relational databases, flat files, spreadsheets</b>), then <b>data extraction process</b>, then <b>data cleanup process</b>, then the <b>data warehouse</b>, then <b>query and analysis tools</b>, then <b>end-user access</b>.",
      "The seven applications in the table above are asked by matching: <b>churn</b> = leaving for a competitor, <b>basket</b> = bought together, <b>segmentation</b> = grouping customers, <b>trend</b> = change over time, <b>fraud</b> = deceptive or illegal transactions."
     ],
     "table": [
      [
       "Common data-mining application",
       "Description"
      ],
      [
       "Branding and positioning of products and services",
       "Enable the strategist to visualize the different positions of competitors in a given market using performance (or other) data on dozens of key features of the product and then to condense all that data into a perceptual map of only two or three dimensions."
      ],
      [
       "Customer churn",
       "Predict current customers who are likely to switch to a competitor."
      ],
      [
       "Direct marketing",
       "Identify prospects most likely to respond to a direct marketing campaign (such as a direct mailing)."
      ],
      [
       "Fraud detection",
       "Highlight transactions most likely to be deceptive or illegal."
      ],
      [
       "Market basket analysis",
       "Identify products and services that are most commonly purchased at the same time (e.g., nail polish and lipstick)."
      ],
      [
       "Market segmentation",
       "Group customers based on who they are or on what they prefer."
      ],
      [
       "Trend analysis",
       "Analyze how key variables (e.g., sales, spending, promotions) vary over time."
      ]
     ],
     "fig": [
      "ic-warehouse"
     ],
     "figAt": {
      "ic-warehouse": 3
     },
     "figH": {
      "ic-warehouse": "The six elements of a data warehouse, in order"
     }
    },
    {
     "h": "Online analytical processing (OLAP) compared with data mining",
     "pts": [
      "<b>OLAP</b>: software that allows users to <b>explore data from a number of different perspectives</b>. Example: the same sales seen by region, by month or by product ‡.",
      "<b>Leading OLAP software vendors</b>: Microsoft, Cognos, SAP, Business Objects, MicroStrategy, Applix, Infor, and Oracle.",
      "<b>Same purpose, opposite direction</b>. OLAP is <b>top-down and query-driven</b>: the user asks a question. Data mining is <b>bottom-up and discovery-driven</b>: the tool finds patterns that nobody asked about.",
      "<b>User skills</b>: the OLAP user must know the data and its business context very well. The data-mining user must trust the tools to uncover valid and worthwhile hypotheses."
     ],
     "table": [
      [
       "Characteristic",
       "OLAP",
       "Data mining"
      ],
      [
       "Purpose",
       "Supports data analysis and decision making",
       "Supports data analysis and decision making"
      ],
      [
       "Type of analysis supported",
       "Top-down, query-driven data analysis",
       "Bottom-up, discovery-driven data analysis"
      ],
      [
       "Skills required of user",
       "Must be very knowledgeable of the data and its business context",
       "Must trust in data-mining tools to uncover valid and worthwhile hypotheses"
      ]
     ],
     "fig": [
      "ic-olap"
     ],
     "figAt": {
      "ic-olap": 0
     },
     "figH": {
      "ic-olap": "OLAP: the same sales from three perspectives ‡"
     }
    },
    {
     "h": "Distributed, object-relational and other database systems",
     "pts": [
      "<b>Distributed database</b>: a database in which the data may be <b>spread across several smaller databases connected via telecommunications devices</b>. It gives corporations <b>more flexibility</b> in how databases are organized and used.",
      "<b>Slide example, a clothing manufacturer</b>: computers might be at corporate headquarters, the research and development center, the warehouse, and a company-owned retail store. Telecommunications systems link them, so users at all locations can access the same distributed database <b>no matter where the data is actually stored</b>.",
      "<b>Replicated database</b>: holds a <b>duplicate set of frequently used data</b>.",
      "<b>Object-oriented database</b>: stores <b>both data and its processing instructions</b>. It uses an <b>object-oriented database management system (OODBMS)</b> to provide a user interface and connections to other programs.",
      "<b>Object-relational database management system (ORDBMS)</b>: provides the ability for <b>third parties to add new data types and operations</b> to the database.",
      "<b>Visual databases</b>: can be stored in some object-relational databases or special-purpose database systems.",
      "<b>Virtual database systems</b>: being developed by companies such as <b>IBM</b>. They let several different databases work together as if they were one ‡.",
      "<b>Spatial data technology</b>: using a database to store and access data <b>according to the locations it describes</b>."
     ]
    }
   ],
   "cards": [
    [
     "Database",
     "An organized collection of data."
    ],
    [
     "DBMS",
     "A group of programs that manipulate the database and provide an interface between the database and its users and other application programs."
    ],
    [
     "DBA",
     "Database administrator: a skilled IS professional who directs all activities related to an organization's database."
    ],
    [
     "Hierarchy of data, smallest to largest",
     "Bits, characters, fields, records, files, databases."
    ],
    [
     "Field, record, file",
     "Field: a name, number, or combination of characters that describes an aspect of a business object or activity. Record: a collection of related data fields. File: a collection of related records."
    ],
    [
     "Entity, attribute, data item",
     "Entity: a generalized class of people, places, or things for which data is collected, stored, and maintained. Attribute: a characteristic of an entity. Data item: the specific value of an attribute."
    ],
    [
     "Key and primary key",
     "Key: a field or set of fields in a record used to identify the record. Primary key: a field or set of fields that uniquely identifies the record."
    ],
    [
     "Traditional approach and database approach",
     "Traditional: separate data files are created and stored for each application program. Database: a pool of related data is shared by multiple application programs."
    ],
    [
     "Three disadvantages of the database approach",
     "1. More complexity. 2. More difficult to recover from a failure. 3. More expensive."
    ],
    [
     "Four things to consider when building a database",
     "Content, access, logical structure, physical organization."
    ],
    [
     "Logical design and physical design",
     "Logical: an abstract model of how data should be structured and arranged to meet an organization's information needs. Physical: starts from the logical design and fine-tunes it for performance and cost."
    ],
    [
     "Data model and ER diagram",
     "Data model: a diagram of data entities and their relationships. ER diagram: a data model that uses basic graphical symbols to show the organization of and relationships between data."
    ],
    [
     "Relational model and domain",
     "Relational model: describes data using a standard tabular format; rows are entities and columns are attributes. Domain: the allowable values for data attributes."
    ],
    [
     "Select, project, join, link",
     "Select: eliminates rows according to certain criteria. Project: eliminates columns. Join: combines two or more tables. Link: manipulates two or more tables that share at least one common data attribute."
    ],
    [
     "Data cleanup",
     "The process of looking for and fixing inconsistencies to ensure that data is accurate and complete. It eliminates redundancies and anomalies."
    ],
    [
     "Schema, DDL, data dictionary",
     "Schema: describes the entire database. DDL: instructions and commands used to define and describe data and relationships in a specific database. Data dictionary: a detailed description of all the data used in the database."
    ],
    [
     "DML and SQL",
     "DML: commands that manipulate the data in a database. SQL: adopted by ANSI as the standard query language for relational databases."
    ],
    [
     "Four basic functions of a DBMS",
     "1. Providing user views. 2. Creating and modifying the database. 3. Storing and retrieving data. 4. Manipulating data and generating reports."
    ],
    [
     "Six characteristics to consider when selecting a DBMS",
     "Database size, database cost, concurrent users, performance, integration, vendor."
    ],
    [
     "Data warehouse, data mart, data mining",
     "Warehouse: a database that holds business information from many sources in the enterprise. Mart: a subset of a data warehouse. Mining: the automated discovery of patterns and relationships in a data warehouse."
    ],
    [
     "Distributed and replicated databases",
     "Distributed: data may be spread across several smaller databases connected via telecommunications devices. Replicated: holds a duplicate set of frequently used data."
    ],
    [
     "OLAP and business intelligence",
     "OLAP: software that allows users to explore data from a number of different perspectives. Business intelligence: the process of getting enough of the right information in a timely manner and usable form."
    ]
   ],
   "qa": [
    [
     "Define: database, database management system (DBMS), database administrator (DBA).",
     "Database: an organized collection of data.\nDBMS: a group of programs that manipulate the database and provide an interface between the database and its users and other application programs.\nDBA: a skilled IS professional who directs all activities related to an organization's database."
    ],
    [
     "List the hierarchy of data from smallest to largest and define each level.",
     "Bit: a binary digit, a circuit that is either on or off. (A byte is typically made up of eight bits.)\nCharacter: the basic building block of information.\nField: a name, number, or combination of characters that describes an aspect of a business object or activity.\nRecord: a collection of related data fields.\nFile: a collection of related records.\nDatabase: a collection of integrated and related files."
    ],
    [
     "Compare the traditional approach and the database approach to data management, and give three disadvantages of the database approach.",
     "Traditional approach: separate data files are created and stored for each application program. It is often characterized by program-data dependence.\nDatabase approach: a pool of related data is shared by multiple application programs, through the DBMS.\nDisadvantages of the database approach:\n1. More complexity: DBMSs can be difficult to set up and operate, and users have to learn new procedures.\n2. More difficult to recover from a failure: a failure can shut down the entire database, not only a single program.\n3. More expensive: the cost of the database, specialized personnel such as a DBA, and possibly additional hardware."
    ],
    [
     "What must an organization consider when building a database, and what are the two types of design?",
     "Four considerations:\n1. Content: what data should be collected and at what cost?\n2. Access: what data should be provided to which users and when?\n3. Logical structure: how should data be arranged so that it makes sense to a given user?\n4. Physical organization: where should data be physically located?\nTwo designs:\nLogical design: an abstract model of how data should be structured and arranged to meet an organization's information needs.\nPhysical design: starts from the logical database design and fine-tunes it for performance and cost considerations."
    ],
    [
     "Explain selecting, projecting, joining and linking. Then use the Project, Department and Manager tables to find the manager of the Payroll project.",
     "Selecting: eliminates rows according to certain criteria.\nProjecting: eliminates columns in a table.\nJoining: combines two or more tables.\nLinking: manipulating two or more tables that share at least one common data attribute.\nManager of the Payroll project:\n1. Project table: Payroll (project 155) has department number 257.\n2. Department table: 257 is Accounting, manager SSN 005-10-6321.\n3. Manager table: 005-10-6321 is Francine Johns.\nAnswer: Francine Johns."
    ],
    [
     "What are the four basic functions of a DBMS? Say where the schema, DDL, data dictionary, DML and SQL fit.",
     "1. Providing user views: a schema describes the entire database.\n2. Creating and modifying the database: the data definition language (DDL) defines and describes data and relationships; the data dictionary is a detailed description of all the data used in the database.\n3. Storing and retrieving data: application programs request data through the DBMS; concurrency control avoids problems of simultaneous access ‡.\n4. Manipulating data and generating reports: the data manipulation language (DML) manipulates the data; SQL is the standard query language for relational databases, adopted by ANSI."
    ],
    [
     "Define data warehouse, data mart and data mining, and list the elements of a data warehouse in order.",
     "Data warehouse: a database that holds business information from many sources in the enterprise; it is designed to support management decision making.\nData mart: a subset of a data warehouse.\nData mining: an information-analysis tool that involves the automated discovery of patterns and relationships in a data warehouse.\nElements in order: sources (relational databases, flat files, spreadsheets), data extraction process, data cleanup process, data warehouse, query and analysis tools, end-user access."
    ],
    [
     "Compare OLAP and data mining.",
     "Purpose: both support data analysis and decision making.\nType of analysis: OLAP is top-down, query-driven data analysis; data mining is bottom-up, discovery-driven data analysis.\nSkills required of the user: the OLAP user must be very knowledgeable of the data and its business context; the data-mining user must trust in data-mining tools to uncover valid and worthwhile hypotheses."
    ],
    [
     "Distinguish between a distributed database and a replicated database, and between an object-oriented database and an ORDBMS.",
     "Distributed database: the data may be spread across several smaller databases connected via telecommunications devices.\nReplicated database: holds a duplicate set of frequently used data.\nObject-oriented database: stores both data and its processing instructions, and uses an OODBMS.\nObject-relational DBMS (ORDBMS): provides the ability for third parties to add new data types and operations to the database."
    ]
   ],
   "quiz": [
    {
     "q": "Which one is a <b>group of programs</b> that provides an interface between the database and its users and other application programs?",
     "o": [
      [
       "Database administrator",
       "The DBA is a person, a skilled IS professional who directs database activities, not a group of programs."
      ],
      [
       "Data dictionary",
       "The data dictionary is a detailed description of all the data used in the database; it does not run or connect users to the data."
      ],
      [
       "Database management system",
       "Correct. The DBMS is defined as a group of programs that manipulate the database and provide this interface."
      ],
      [
       "Data warehouse",
       "A data warehouse is itself a database holding business information from many sources, not the interface programs."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which list gives the hierarchy of data from the <b>smallest to the largest</b>?",
     "o": [
      [
       "Bits, characters, fields, records, files, databases",
       "Correct. This is the slide order: each level is built from the level before it."
      ],
      [
       "Bits, fields, characters, records, files, databases",
       "Fields and characters are swapped: a field such as a last name is made of several characters."
      ],
      [
       "Characters, bits, fields, files, records, databases",
       "It starts with characters although a character is made of bits, and it puts files before records."
      ],
      [
       "Bits, characters, records, fields, files, databases",
       "Records and fields are swapped: a record is a collection of related fields, so the field comes first."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the personnel file, <i>098-40-1370 Fiske, Steven 01-05-1985</i> is an example of a:",
     "o": [
      [
       "Field",
       "A field is only one piece of it, such as the last name Fiske. Here there are several related fields together."
      ],
      [
       "Record",
       "Correct. It is a collection of related data fields (SSN, last and first name, hire date) about one employee."
      ],
      [
       "File",
       "A file is a collection of related records. This is the data of one employee only, so it is one line of the file."
      ],
      [
       "Database",
       "A database is a collection of integrated and related files, for example personnel, department and payroll files."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a table of employees, <i>Hire date</i> is a column heading and <i>10-07-1997</i> is written under it. These two are, in order:",
     "o": [
      [
       "An entity and an attribute",
       "The entity here is Employee, the class of people. Hire date is only one characteristic of that entity."
      ],
      [
       "A data item and an attribute",
       "The order is reversed: the heading names the characteristic and the date under it is the specific value."
      ],
      [
       "A primary key and a data item",
       "Two employees can be hired on the same day, so hire date cannot uniquely identify a record."
      ],
      [
       "An attribute and a data item",
       "Correct. An attribute is a characteristic of an entity, and a data item is the specific value of an attribute."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: A primary key is a field or set of fields that uniquely identifies the record.",
     "o": [
      [
       "True",
       "Correct. This is the slide definition; the word \"uniquely\" is what separates it from an ordinary key."
      ],
      [
       "False",
       "The sentence is the exact definition, and a set of fields together is also allowed, so nothing in it is wrong."
      ]
     ],
     "a": 0
    },
    {
     "q": "True or False: In the traditional approach to data management, a pool of related data is shared by multiple application programs.",
     "o": [
      [
       "True",
       "The sentence describes the database approach. In the traditional approach every program has its own separate files."
      ],
      [
       "False",
       "Correct. The shared pool is the database approach; the traditional approach creates separate data files for each application program."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which one is a <b>disadvantage of the database approach</b> given in the slides?",
     "o": [
      [
       "A failure of a file affects only a single program",
       "This describes the traditional approach. With a DBMS, a failure can shut down the entire database."
      ],
      [
       "It is more difficult to recover from a failure",
       "Correct. It is one of the three disadvantages, together with more complexity and more expense."
      ],
      [
       "Each program must keep its own separate files",
       "This is how the traditional approach works. The database approach shares one pool of related data."
      ],
      [
       "Users do not need to learn any new procedures",
       "The slide says the opposite: users have to learn new procedures to take full advantage of a DBMS."
      ]
     ],
     "a": 1
    },
    {
     "q": "\"What data should be provided to which users and when?\" This question belongs to which consideration in building a database?",
     "o": [
      [
       "Access",
       "Correct. Access is about which users get which data, and when they get it."
      ],
      [
       "Content",
       "Content asks what data should be collected and at what cost, not who may use it."
      ],
      [
       "Logical structure",
       "Logical structure asks how data should be arranged so that it makes sense to a given user."
      ],
      [
       "Physical organization",
       "Physical organization asks where the data should be physically located."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which operation <b>eliminates rows</b> according to certain criteria?",
     "o": [
      [
       "Projecting",
       "Projecting eliminates columns in a table; all the rows stay."
      ],
      [
       "Joining",
       "Joining combines two or more tables, so it brings data together and does not filter by criteria."
      ],
      [
       "Selecting",
       "Correct. Selecting keeps the rows that meet the criteria and eliminates the others."
      ],
      [
       "Linking",
       "Linking manipulates two or more tables through a common data attribute."
      ]
     ],
     "a": 2
    },
    {
     "q": "The Manager table has 5 columns and 3 rows (hire dates 10-07-1997, 02-17-1979, 01-05-1985). We <b>select</b> managers hired after 1980, then <b>project</b> last name and hire date. What is the size of the result?",
     "o": [
      [
       "3 rows and 2 columns",
       "The selecting step was forgotten: the manager hired in 1979 does not meet the criteria, so one row must go."
      ],
      [
       "2 rows and 5 columns",
       "The projecting step was forgotten: only two of the five columns were asked for."
      ],
      [
       "1 row and 2 columns",
       "This keeps the row that should be removed: 1979 is the only date before 1980, and two rows are after it."
      ],
      [
       "2 rows and 2 columns",
       "Correct. 1997 and 1985 are after 1980, which leaves 2 rows, and projecting keeps 2 columns."
      ]
     ],
     "a": 3
    },
    {
     "q": "Oracle, Sybase and IBM are given in the slides as examples of which type of database?",
     "o": [
      [
       "Flat file",
       "A flat file is a simple database program whose records have no relationship to one another; these are much larger systems."
      ],
      [
       "Multiple user",
       "Correct. They allow dozens or hundreds of people to access the same database system at the same time."
      ],
      [
       "Single user",
       "The single-user examples are Access, FileMaker and InfoPath, where only one person uses the database at a time."
      ],
      [
       "Special purpose",
       "Special-purpose examples in the slides are the iTunes store catalog and Morphbank, made for one specific use."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which one is used to <b>describe the entire database</b> and can be part of the database or a separate file?",
     "o": [
      [
       "Schema",
       "Correct. The DBMS references the schema to find where to access the requested data."
      ],
      [
       "Domain",
       "A domain is only the allowable values for data attributes, not a description of the whole database."
      ],
      [
       "Data mart",
       "A data mart is a subset of a data warehouse, so it holds data and does not describe a structure."
      ],
      [
       "Data item",
       "A data item is one specific value of an attribute, such as the last name Fiske."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement about <b>SQL</b> is correct?",
     "o": [
      [
       "It is a person who sets data standards for the organization",
       "That is close to the data administrator, who defines and implements consistent principles for data issues."
      ],
      [
       "It is a database whose records have no relationship to one another",
       "That is the definition of a flat file. SQL is a language, not a type of database."
      ],
      [
       "It was adopted by ANSI as the standard query language for relational databases",
       "Correct. This is the slide statement; SQL means Structured Query Language."
      ],
      [
       "It is the detailed description of all the data used in the database, element by element",
       "That is the data dictionary, which lists the name, type and value range of each data element."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which one is a <b>subset of a data warehouse</b>?",
     "o": [
      [
       "Data mining",
       "Data mining is an analysis tool that discovers patterns in the warehouse; it is not a part of the stored data."
      ],
      [
       "Replicated database",
       "A replicated database holds a duplicate set of frequently used data; the slides do not define it from a warehouse."
      ],
      [
       "Data dictionary",
       "A data dictionary describes the data used in a database; it does not hold a part of the business data."
      ],
      [
       "Data mart",
       "Correct. A data mart is defined exactly as a subset of a data warehouse."
      ]
     ],
     "a": 3
    },
    {
     "q": "True or False: OLAP supports bottom-up, discovery-driven data analysis.",
     "o": [
      [
       "True",
       "Bottom-up and discovery-driven describes data mining, where the tool finds the patterns by itself."
      ],
      [
       "False",
       "Correct. OLAP supports top-down, query-driven data analysis; the sentence describes data mining."
      ]
     ],
     "a": 1
    },
    {
     "q": "A company's data is spread across several smaller databases in its offices, connected via telecommunications devices. This is a:",
     "o": [
      [
       "Replicated database",
       "Replicated means a duplicate set of frequently used data. Here the data is spread, not copied."
      ],
      [
       "Distributed database",
       "Correct. This is the definition, and users at all locations can still access the same database."
      ],
      [
       "Object-oriented database",
       "An object-oriented database stores data together with its processing instructions; it says nothing about locations."
      ],
      [
       "Flat file database",
       "A flat file is a simple program with unrelated records, not several databases linked by a network."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 6,
   "title": "Networks and the Internet",
   "notes": [
    {
     "h": "Data communications and its five components",
     "pts": [
      "<b>Telecommunication</b> means communication at a distance.",
      "<b>Data</b> refers to information presented in whatever form is agreed upon by the parties creating and using the data.",
      "<b>Data communications</b> are the exchange of data between two devices via some form of transmission medium such as a wire cable.",
      "Figure 1.1 shows the <b>five components</b> of a data communication system: (1) <b>message</b>, (2) <b>sender</b>, (3) <b>receiver</b>, (4) <b>medium</b>, (5) <b>protocol</b>.",
      "What each one does ‡: the message is the data to be sent; the sender is the device that sends it; the receiver is the device that gets it; the medium is the physical path between them; the protocol is the set of rules both sides follow. In the figure the same list (Rule 1, Rule 2, ..., Rule n) stands at the sender and at the receiver.",
      "A <b>telecommunications system</b> is the combination of <b>hardware and software</b> that transmits information (text, data, graphics, and voice) from one location to another (Book, Ch. 7). The exam asks it in this form."
     ],
     "fig": [
      "ic-five"
     ],
     "figAt": {
      "ic-five": 4
     },
     "figH": {
      "ic-five": "Figure 1.1: the five components, one by one"
     }
    },
    {
     "h": "Data flow: simplex, half-duplex and full-duplex",
     "pts": [
      "<b>Simplex</b>: data goes in one direction only. The figure shows a mainframe sending to a monitor; the monitor never sends back.",
      "<b>Half-duplex</b>: both stations can send, but not at the same time. The figure shows one direction at time 1 and the other direction at time 2. Example ‡: a walkie-talkie.",
      "<b>Full-duplex</b>: both stations can send and receive at the same time. The figure says \"direction of data all the time\". Example ‡: a telephone call."
     ],
     "table": [
      [
       "Mode",
       "Who can send",
       "At the same time?",
       "Figure 1.2"
      ],
      [
       "Simplex",
       "One side only",
       "No",
       "Mainframe to monitor"
      ],
      [
       "Half-duplex",
       "Both sides, in turns",
       "No",
       "Time 1, then time 2"
      ],
      [
       "Full-duplex",
       "Both sides",
       "Yes",
       "All the time"
      ]
     ],
     "fig": [
      "ic-duplex"
     ],
     "figAt": {
      "ic-duplex": 2
     },
     "figH": {
      "ic-duplex": "Watch which way the data moves"
     }
    },
    {
     "h": "What a network is, and the network criteria",
     "pts": [
      "A <b>network</b> is a set of devices (often referred to as <b>nodes</b>) connected by communication <b>links</b>.",
      "A <b>node</b> can be a computer, printer, or any other device capable of sending and/or receiving data generated by other nodes on the network.",
      "A <b>link</b> can be a cable, air, optical fiber, or any medium which can transport a signal carrying information.",
      "Criterion 1, <b>performance</b>: depends on the network elements; measured in terms of <b>delay</b> and <b>throughput</b>. Delay is how long the data takes to arrive, throughput is how much data gets through per second ‡.",
      "Criterion 2, <b>reliability</b>: the failure rate of network components; measured in terms of <b>availability/robustness</b>.",
      "Criterion 3, <b>security</b>: data protection against corruption/loss of data due to <b>errors</b> and <b>malicious users</b>."
     ]
    },
    {
     "h": "Type of connection and type of transmission",
     "pts": [
      "The lecture splits the physical structure into <b>type of connection</b> and <b>physical topology</b>.",
      "<b>Point-to-point</b>: single transmitter and receiver. In the figure one link joins exactly two stations.",
      "<b>Multipoint</b>: multiple recipients of a single transmission. In the figure a mainframe and three stations share one link.",
      "<b>Physical topology</b>: the connection of devices, and the type of transmission: <b>unicast, multicast, broadcast</b>.",
      "Meaning of the three ‡: unicast = one sender to one receiver; multicast = one sender to a chosen group; broadcast = one sender to all the devices."
     ],
     "fig": [
      "ic-cast"
     ],
     "figAt": {
      "ic-cast": 4
     },
     "figH": {
      "ic-cast": "One link, one group, or everybody"
     }
    },
    {
     "h": "Topology 1 and 2: mesh and star",
     "pts": [
      "Figure 1.4 gives <b>four categories of topology: mesh, star, bus, ring</b>. A mix of them is a hybrid.",
      "<b>Mesh</b>: every device has a link to every other device. Figure 1.5 is a fully connected mesh of five devices.",
      "Mesh, advantage: it is <b>robust</b> (if one link fails, the data can go another way ‡). Disadvantage: it needs a <b>great amount of cabling</b> and a <b>number of I/O ports</b>.",
      "Counting the mesh ‡: n devices need n(n − 1)/2 links, and each device needs n − 1 ports. For the five devices of the figure: 5 × 4 / 2 = 10 links (count them in the drawing: 10) and 4 ports in each device.",
      "<b>Star</b>: every station has its own link to a central <b>hub</b>. Figure 1.6 connects four stations to one hub.",
      "Star, advantage: <b>if one link fails, only that link is affected</b>. Disadvantage: the whole topology depends on one single point, the hub. <b>If the hub goes down, the whole system is dead</b>."
     ],
     "fig": [
      "ic-mesh-count"
     ],
     "figH": {
      "ic-mesh-count": "Move n: why the mesh needs so many cables"
     }
    },
    {
     "h": "Topology 3 and 4: bus and ring, the hybrid, and all four compared",
     "pts": [
      "<b>Bus</b>: all stations share <b>one main cable</b>. In Figure 1.7 each of the three stations is joined to the cable by a <b>drop line</b> and a <b>tap</b>, and the cable has a <b>cable end</b> on each side.",
      "Bus, advantage: <b>ease of installation</b>. Disadvantage: <b>a fault or break in the bus cable stops all transmission</b>.",
      "<b>Ring</b>: the stations form a closed loop. In Figure 1.8 each of the six stations is joined to the ring through a <b>repeater</b>.",
      "Ring, advantage: <b>relatively easy to install and reconfigure</b>. Disadvantages: <b>unidirectional traffic</b>, and <b>a break in the ring can disable the entire network</b>.",
      "In many ring networks a small message called a <b>token</b> goes round the ring, and only the station holding it may send. It moves in <b>one direction</b>, not two.",
      "<b>Hybrid</b>: two or more topologies joined together. Figure 1.9: a <b>star backbone network with a bus network</b>; a line from the hub of the star goes down to a computer on the bus.",
      "Bus against star is a written exam question: compare how the devices are connected, what one break does, the weak point, and the advantage.",
      "Keywords: \"central <b>cable</b>\" is a bus, \"central <b>hub</b> or device\" is a star, \"every other device\" is a mesh, \"closed loop\" is a ring.",
      "Star usually needs more cable than bus, because each station has a separate cable to the hub ‡."
     ],
     "table": [
      [
       "Topology",
       "Connection",
       "Advantage",
       "Disadvantage"
      ],
      [
       "Mesh",
       "Every device linked to every other device",
       "Robust",
       "Great amount of cabling and many I/O ports"
      ],
      [
       "Star",
       "Each station linked to a central hub",
       "If one link fails, only that link is affected",
       "If the hub goes down, the whole system is dead"
      ],
      [
       "Bus",
       "All stations on one main cable (taps and drop lines)",
       "Ease of installation",
       "A fault or break in the cable stops all transmission"
      ],
      [
       "Ring",
       "Closed loop, each station through a repeater",
       "Relatively easy to install and reconfigure",
       "Unidirectional traffic; a break can disable the entire network"
      ]
     ],
     "fig": [
      "ic-cut"
     ],
     "figAt": {
      "ic-cut": 3
     },
     "figH": {
      "ic-cut": "Cut a cable: who can still communicate?"
     }
    },
    {
     "h": "Categories of networks: LAN, MAN and WAN",
     "pts": [
      "<b>Local Area Networks (LANs)</b>: short distances; designed to provide local interconnectivity.",
      "<b>Wide Area Networks (WANs)</b>: long distances; provide connectivity over large areas.",
      "<b>Metropolitan Area Networks (MANs)</b>: provide connectivity over areas such as a city, a campus.",
      "Figure 1.10, an isolated LAN: 12 computers connected to a <b>hub in a closet</b>. \"Isolated\" means it is not joined to any other network ‡. Each computer has its own cable to the hub, so its shape is a star.",
      "Figure 1.11 shows two kinds of WAN. <b>Switched WAN</b>: the end systems A, B and C are connected through a group of switches in the middle. <b>Point-to-point WAN</b>: one line joins two sides, for example a computer to the <b>ISP</b>, with a <b>modem</b> at each end.",
      "Figure 1.12, a <b>heterogeneous network made of four WANs and two LANs</b>: one switched WAN in the middle and three point-to-point WANs. Two of these lines have routers at both ends and lead to the two LANs (one bus, one star with a hub); the third has modems and leads to the president's computer."
     ],
     "fig": [
      "ic-hetero"
     ],
     "figAt": {
      "ic-hetero": 5
     },
     "figH": {
      "ic-hetero": "Figure 1.12, piece by piece: 4 WANs and 2 LANs"
     }
    },
    {
     "h": "PAN, LAN, MAN and WAN: the comparison table",
     "pts": [
      "This table was shown in class and came as a written question. Order by coverage: PAN, then LAN, then MAN, then WAN.",
      "To remember the five rows: definition, coverage area, examples, transmission media, speed. Write one line for each row and each network.",
      "The <b>Internet</b> is the example of a <b>WAN</b>, so \"the Internet is a LAN\" is False. The word campus appears twice: the table puts it under LAN, and the lecture slide lists \"a city, a campus\" under MAN. In a comparison question follow the table."
     ],
     "table": [
      [
       "Aspect",
       "PAN",
       "LAN",
       "MAN",
       "WAN"
      ],
      [
       "Full name",
       "Personal Area Network",
       "Local Area Network",
       "Metropolitan Area Network",
       "Wide Area Network"
      ],
      [
       "Definition",
       "Network for personal devices within a very small area",
       "Network connecting devices in a limited area, such as a home, office, or campus",
       "Network spanning a city or metropolitan area",
       "Network covering large geographical areas, often interconnecting multiple LANs and MANs"
      ],
      [
       "Coverage area",
       "Very small (e.g., a few meters)",
       "Small (e.g., building or campus)",
       "Medium (e.g., city or town)",
       "Very large (e.g., country, continent, or global)"
      ],
      [
       "Examples",
       "Bluetooth devices, smartwatches, personal hotspots",
       "Office network, school network",
       "Citywide Wi-Fi, ISP backbone for a city",
       "Internet, multinational corporate networks"
      ],
      [
       "Transmission media",
       "Wireless (Bluetooth, Infrared, Zigbee)",
       "Wired (Ethernet) or wireless (Wi-Fi)",
       "Fiber optics, coaxial cable, or wireless",
       "Fiber optics, satellite links, leased lines"
      ],
      [
       "Speed",
       "Limited (e.g., 1 Mbps - 10 Mbps)",
       "High speed (e.g., 100 Mbps - 10 Gbps)",
       "Moderate speed (e.g., 100 Mbps - 1 Gbps)",
       "Variable, depends on technologies used (e.g., 1 Mbps to 100 Gbps)"
      ]
     ],
     "fig": [
      "ic-areas"
     ],
     "figAt": {
      "ic-areas": 0
     },
     "figH": {
      "ic-areas": "PAN, LAN, MAN, WAN: area and speed"
     }
    },
    {
     "h": "Connecting devices and network architecture (exam extras)",
     "pts": [
      "The lecture draws a hub, repeater, router, modem and switched WAN but never defines them. <b>The course book does</b> (Ch. 7), and the exams ask about them and about the bridge, the gateway and the network card, so learn this table.",
      "<b>Hub or switch</b>: with 8 computers on a hub, a message from one computer is repeated to the other 7. On a switch it goes only to the computer it is addressed to.",
      "<b>Bridge or gateway</b>: a bridge joins <b>similar</b> networks (same protocol); a gateway joins <b>dissimilar</b> networks (different protocols).",
      "Networks are classed by <b>architecture</b> into <b>client-server</b> and <b>peer-to-peer</b>. Client-server: a central computer (the server) gives files and services, and the clients ask for them. Peer-to-peer: all the computers are equal, and each one can share with the others directly.",
      "Do not mix the four ways of classing: by <b>size</b> (PAN, LAN, MAN, WAN), by <b>topology</b> (mesh, star, bus, ring), by <b>architecture</b> (client-server, peer-to-peer), by <b>medium</b> (wired, wireless)."
     ],
     "table": [
      [
       "Device",
       "Job (Book, Ch. 7)"
      ],
      [
       "Network adapter / NIC",
       "Connects a PC to a network; called network interface card (NIC) when it is an expansion card"
      ],
      [
       "Hub",
       "All data goes to all devices"
      ],
      [
       "Switch",
       "Data goes to just the appropriate device"
      ],
      [
       "Router",
       "Connects devices and networks and more efficiently delivers data (it chooses the path ‡)"
      ],
      [
       "Wireless access point",
       "Connects wireless devices to a wired network"
      ],
      [
       "Bridge",
       "Connects similar networks"
      ],
      [
       "Gateway",
       "Connects dissimilar networks (it converts between their protocols ‡)"
      ],
      [
       "Repeater",
       "Amplifies signals on a network so they can travel further"
      ],
      [
       "Multiplexer / concentrator",
       "Combines transmissions from multiple devices and separates them again at the destination"
      ],
      [
       "Modem",
       "Connects a computer to the Internet: dial-up, ISDN, DSL, cable, satellite"
      ]
     ],
     "fig": [
      "ic-hub-switch"
     ],
     "figAt": {
      "ic-hub-switch": 1
     },
     "figH": {
      "ic-hub-switch": "Hub or switch: who receives the message?"
     }
    },
    {
     "h": "The Internet and ISPs",
     "pts": [
      "The Internet has revolutionized many aspects of our daily lives. It has affected the way we do business as well as the way we spend our leisure time.",
      "<b>The Internet is a communication system that has brought a wealth of information to our fingertips and organized it for our use.</b>",
      "<b>ISP</b> = <b>Internet Service Provider</b>: the company that gives people and organizations access to the Internet ‡.",
      "Figure 1.13a, structure of a national ISP: the <b>national ISP</b> is connected to several <b>regional ISPs</b>, and each regional ISP is connected to several (local) <b>ISPs</b>. The connections go through routers.",
      "Figure 1.13b, interconnection of national ISPs: national ISPs meet at a <b>NAP</b> (Network Access Point ‡), and some of them are also connected directly to each other."
     ],
     "fig": [
      "ic-isp"
     ],
     "figAt": {
      "ic-isp": 4
     },
     "figH": {
      "ic-isp": "Figure 1.13: from your ISP to the whole world"
     }
    },
    {
     "h": "Protocols: syntax, semantics and timing",
     "pts": [
      "A <b>protocol</b> is synonymous with <b>rule</b>. It consists of a <b>set of rules that govern data communications</b>.",
      "It determines <b>what</b> is communicated, <b>how</b> it is communicated and <b>when</b> it is communicated. The slide's cartoon shows a man greeting another in Chinese and the other not understanding: without a shared protocol the message arrives but means nothing.",
      "<b>Syntax</b>: the structure or format of the data; indicates how to read the bits (field delineation).",
      "<b>Semantics</b>: interprets the meaning of the bits; knows which fields define what action.",
      "<b>Timing</b>: when data should be sent and what (which data is sent at that time), and the speed at which data should be sent or the speed at which it is being received.",
      "Example ‡: a rule says \"the first 8 bits are the sender's address\". Where the address starts and ends is syntax; that these bits mean an address is semantics; that the sender must not send faster than the receiver can read is timing.",
      "Transmission timing (Book, Ch. 7): <b>synchronous</b> = sent at regular, specified intervals; <b>asynchronous</b> = sent when ready (each piece is marked with start and stop bits ‡); <b>isochronous</b> = sent at the same time as other, related, data. Synchronous was asked in Exam 2021/22."
     ]
    },
    {
     "h": "Guided media: the three cables",
     "pts": [
      "<b>Guided media</b> are those that provide a conduit from one device to another. They include <b>twisted-pair cable, coaxial cable, and fiber-optic cable</b>.",
      "<b>Twisted-pair</b>: pairs of insulated copper wires twisted around each other; the usual cable for telephone service inside homes and for many LANs.",
      "<b>Coaxial</b>: one copper core inside an insulator and a metal shield; known from cable television.",
      "<b>Fiber-optic</b>: thin glass or plastic fibers that carry data as <b>light</b>; used for high-speed communications.",
      "Wired networks use guided media. <b>Wireless</b> networks send radio waves through the air (Wi-Fi, Bluetooth); this is called unguided media. So \"wired networks use radio waves\" is False."
     ]
    },
    {
     "h": "HTTP, and URI, URL, URN",
     "pts": [
      "<b>HTTP</b> is the protocol for the transfer of various data formats between <b>server and client</b>: plaintext, hypertext, images, video, sound. <b>Meta-information</b> is also transferred (information about the data, such as its type and size ‡).",
      "It is called the <b>language of the Web</b>: the protocol used for communication between <b>web browsers and web servers</b>.",
      "It uses <b>TCP port 80</b>, and <b>443</b> for the secure version.",
      "‡ The slide writes HTTP as \"Hypertext Transport Protocol\". The official name is <b>Hypertext Transfer Protocol</b>.",
      "<b>URL</b> = Uniform Resource Locator. It identifies a resource in the WWW. It refers to an existing protocol (http:, wais:, ftp:, mailto:, gopher:, news:) and points to a document on a specific server.",
      "<b>URN</b> = Uniform Resource Name. A globally unique, persistent identifier, independent of location.",
      "<b>URI</b> = Uniform Resource Identifier. The collection of URLs and URNs, so <b>every URL is a URI</b>: URL = a URI that provides the location for a resource.",
      "Think of a book ‡: its ISBN names it wherever it is (URN); \"library, shelf 4\" tells you where to find it (URL)."
     ]
    },
    {
     "h": "The parts of a URL, with examples",
     "pts": [
      "The HTTP slide lists five parts of a URL: <b>protocol</b> (http, ftp, news), <b>host name</b> (name.domain name), <b>port</b>, <b>directory path</b> to the resource, <b>resource name</b>. The general form below adds the query string and the anchor.",
      "<b>resource_type</b>: the scheme name (protocol), which defines the namespace, syntax and remaining part of the URL.",
      "<b>domain</b>: registered domain name or IP address of the location (case-<b>in</b>sensitive).",
      "<b>port</b>: port number (optional; the default for the scheme is used). For http usually 80, but many on 8080.",
      "<b>filepathname</b>: path to the resource/file on the server (usually case-<b>sensitive</b>). It is the directory path and then the resource name.",
      "<b>querystring</b>: data submitted to the server through forms. It comes after <code>?</code>; several values are joined with <code>&amp;</code>.",
      "<b>anchor</b>: a specific location inside that document. It comes after <code>#</code>.",
      "The table takes the lecture's URLs apart. A part that is not written is optional: with no port, the default of the scheme is used (80 for http, 443 for https, 21 for ftp ‡).",
      "Two more from the slide: <code>http://www.google.com</code> has only a scheme and a domain. <code>http://www.google.com/firefox?client=firefox-a&amp;rls=org.mozilla:en-US:official</code> has path <code>/firefox</code> and two query values, <code>client</code> and <code>rls</code>.",
      "The last figure names the parts of a full URI (shown below). <b>Authority</b> = userinfo + hostname + port. The <b>path</b> is <code>/over/there/index.dtb;type=animal</code>, where <code>index</code> can be read as the filename, <code>dtb</code> as the extension and <code>type=animal</code> as a parameter.",
      "The same figure shows a URN: <code>urn:example:animal:ferret:nose</code>. It has only a <b>scheme</b> (<code>urn</code>) and a <b>path</b> (the rest): no host and no port, because a URN does not give a location.",
      "In the general form the last part is called anchor; in the URI figure the same part is called <b>fragment</b>, and the resource_type is called <b>scheme</b>."
     ],
     "formula": [
      "General form of a URL:",
      "resource_type://domain:port/filepathname",
      "              ?querystring#anchor",
      "The parts in the URI figure:",
      "foo://username:password@example.com:8042",
      "   /over/there/index.dtb;type=animal",
      "   ?name=ferret#nose",
      "scheme    foo",
      "userinfo  username:password",
      "hostname  example.com",
      "port      8042",
      "path      /over/there/index.dtb;type=animal",
      "query     name=ferret",
      "fragment  nose"
     ],
     "table": [
      [
       "URL",
       "Scheme",
       "Domain",
       "Path",
       "Other parts"
      ],
      [
       "http://xxx.myplace.com/www/index.html",
       "http",
       "xxx.myplace.com",
       "/www/index.html",
       "none"
      ],
      [
       "http://xxx.myplace.com:80/cgi-bin/t.exe",
       "http",
       "xxx.myplace.com",
       "/cgi-bin/t.exe",
       "port 80"
      ],
      [
       "ftp://ftp.opensuse.com/dist/11.1/",
       "ftp",
       "ftp.opensuse.com",
       "/dist/11.1/",
       "none"
      ],
      [
       "https://www.cs.ubbcluj.ro/~forest/HtmlFolder/ac/index.html",
       "https",
       "www.cs.ubbcluj.ro",
       "/~forest/HtmlFolder/ac/index.html",
       "none"
      ],
      [
       "http://cs.ubbcluj.ro/index.php?view=2&amp;size=default",
       "http",
       "cs.ubbcluj.ro",
       "/index.php",
       "query view=2&amp;size=default"
      ],
      [
       "http://www.java.sun.com/index.html#j2me",
       "http",
       "www.java.sun.com",
       "/index.html",
       "anchor j2me"
      ]
     ],
     "fig": [
      "ic-url"
     ],
     "figAt": {
      "ic-url": 8
     },
     "figH": {
      "ic-url": "Take any URL apart"
     }
    },
    {
     "h": "How data travels: signals, modem, bandwidth and timing (course book)",
     "pts": [
      "<b>Analog signal:</b> continuous waves that transmit information by altering the amplitude and frequency of the waves. <b>Digital signal:</b> a discrete pulse, either on or off, that conveys information in a binary form.",
      "Drawback of analog: the signal <b>attenuates</b> (weakens) over long distances. Amplifiers boost it, but they also distort it and introduce noise.",
      "<b>Modem</b> = <b>mo</b>dulator + <b>dem</b>odulator: a device which performs modulation (modifies the carrier wave) at one end and demodulation (reproduces the original signal) at the other. <b>Codec</b> (coder-decoder): converts analog signals to digital data, used mainly for voice.",
      "<b>Why digital?</b> (1) Digital signals are easier to generate; (2) less distortion and interference; (3) easier to detect and correct errors; (4) digital circuits are more reliable, more flexible and cheaper.",
      "<b>Bandwidth (throughput):</b> the amount of data that can be transmitted over a communications medium at one time. Higher bandwidth delivers data faster.",
      "<b>Serial transmission:</b> one bit at a time. <b>Parallel transmission:</b> at least one byte at a time.",
      "<b>Protocol</b> in the book: an agreed-upon standard for transmitting data between two devices. It specifies how devices physically connect, how data is packaged, how receivers acknowledge signals (<b>handshaking</b>) and how errors are handled."
     ]
    },
    {
     "h": "Uses of networks, and types by architecture and size (course book)",
     "pts": [
      "<b>Uses of computer networks</b> (6): share an Internet connection; share software, printers and other resources; facilitate VoIP, e-mail and video conferencing; work collaboratively; exchange files; connect computers and entertainment devices in a home.",
      "<b>Three ways to identify a network:</b> topology (physical arrangement), architecture (the way they are designed to communicate), size (how large an area the network services).",
      "<b>Client:</b> a PC or other device that requests and utilizes network resources. <b>Server:</b> a computer dedicated to processing client requests. <b>Peer-to-peer:</b> all computers at the same level.",
      "The size table has three more names: intranet, extranet and VPN.",
      "<b>Applications to know by name:</b> GPS (uses satellites and a receiver to find an exact location), telemedicine (medical information and services), telecommuting (work at home), video conferencing, collaborative computing, monitoring systems, satellite radio. A <b>dual-mode</b> phone works with more than one network, such as cellular and Wi-Fi ‡."
     ],
     "table": [
      [
       "Type",
       "Definition (Book, Ch. 7)"
      ],
      [
       "LAN",
       "Covers a relatively small geographical area, such as a home, office building or school"
      ],
      [
       "WAN",
       "Covers a large geographical area; may consist of two or more LANs"
      ],
      [
       "MAN",
       "Designed for a metropolitan area, typically a city or county"
      ],
      [
       "PAN",
       "Connects the personal devices of one individual"
      ],
      [
       "Intranet",
       "Private network set up by an organization for use by its employees"
      ],
      [
       "Extranet",
       "Intranet that is at least partially accessible to authorized outsiders"
      ],
      [
       "VPN",
       "Secure paths over the Internet that give authorized users access to a private network"
      ]
     ]
    },
    {
     "h": "Wireless media, protocols and standards (course book)",
     "pts": [
      "<b>Wireless media:</b> broadcast radio (short-range such as Bluetooth, medium-range such as Wi-Fi), microwave stations (earth based), communications satellites (in orbit), cellular radio (towers within cells; the call moves from tower to tower).",
      "<b>Wired media:</b> twisted-pair (telephone and network connections), coaxial (thick center wire; networks, short-run telephone, cable television), fiber-optic (glass or fiber strands through which light passes; high-speed communications).",
      "<b>Ethernet:</b> a widely used protocol for LANs, with a bus or star topology and twisted-pair or coaxial cables. The original runs at 10 Mbps, newer versions at 100 Mbps and 1 Gbps. It uses the procedure <b>CSMA/CD</b>.",
      "<b>Token Ring:</b> usually used with a ring topology. The token circulates in <b>one direction</b>; it is either free or carries a message. Each device checks if the message is addressed to it, and can grab a free token to add a message.",
      "<b>TCP/IP:</b> the protocol used for transferring data over the Internet. It uses <b>packet switching</b>: packets are sent separately and reassembled at the final destination.",
      "<b>Wi-Fi (802.11):</b> family of wireless standards for wireless LANs. <b>Bluetooth:</b> very short range, within 10 meters, devices connect automatically and form piconets of up to 8. <b>WiMAX (802.16):</b> faster and greater range than Wi-Fi, up to 30 miles. <b>WAP:</b> delivers content such as Web pages to mobile devices."
     ],
     "table": [
      [
       "Wi-Fi standard",
       "Speed",
       "Frequency"
      ],
      [
       "802.11b (original)",
       "11 Mbps",
       "2.4 GHz"
      ],
      [
       "802.11a",
       "about five times faster than b",
       "5 GHz, not compatible with b"
      ],
      [
       "802.11g",
       "54 Mbps",
       "2.4 GHz, compatible with b"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Data communications",
     "The exchange of data between two devices via some form of transmission medium such as a wire cable."
    ],
    [
     "Telecommunication, and data",
     "Telecommunication means communication at a distance. Data refers to information presented in whatever form is agreed upon by the parties creating and using the data."
    ],
    [
     "Five components of a data communication system",
     "Message, sender, receiver, medium, protocol."
    ],
    [
     "Simplex, half-duplex, full-duplex",
     "Simplex: one direction only. Half-duplex: both directions, but not at the same time. Full-duplex: both directions at the same time."
    ],
    [
     "Network, node, link",
     "A network is a set of devices (nodes) connected by communication links. A node: computer, printer or any device that can send and/or receive data. A link: cable, air, optical fiber or any medium that transports a signal."
    ],
    [
     "Three network criteria and how each is measured",
     "Performance: delay and throughput. Reliability: failure rate, availability/robustness. Security: protection against corruption/loss of data due to errors and malicious users."
    ],
    [
     "Point-to-point and multipoint",
     "Point-to-point: single transmitter and receiver. Multipoint: multiple recipients of a single transmission."
    ],
    [
     "Mesh topology",
     "Every device is linked to every other device. Robust, but needs a great amount of cabling and a number of I/O ports. Links = n(n - 1)/2 ‡."
    ],
    [
     "Star topology",
     "Every station is linked to a central hub. If one link fails, only that link is affected; if the hub goes down, the whole system is dead."
    ],
    [
     "Bus topology",
     "All stations share one main cable through drop lines and taps. Easy to install, but a fault or break in the cable stops all transmission."
    ],
    [
     "Ring topology",
     "Stations form a closed loop, each through a repeater. Relatively easy to install and reconfigure, but traffic is unidirectional and a break can disable the entire network."
    ],
    [
     "Hybrid topology",
     "Two or more topologies joined, for example a star backbone network with a bus network."
    ],
    [
     "PAN, LAN, MAN, WAN by coverage",
     "PAN: very small, a few meters. LAN: small, a building or campus. MAN: medium, a city or town. WAN: very large, a country, a continent or global."
    ],
    [
     "PAN, LAN, MAN, WAN by speed (class table)",
     "PAN 1 Mbps to 10 Mbps. LAN 100 Mbps to 10 Gbps. MAN 100 Mbps to 1 Gbps. WAN variable, 1 Mbps to 100 Gbps."
    ],
    [
     "Hub and switch",
     "A hub repeats the data to all connected devices. A switch sends the data only to the appropriate device."
    ],
    [
     "Bridge, gateway, router",
     "Bridge: connects similar networks. Gateway: connects dissimilar networks and converts between protocols. Router: connects different networks and chooses the path."
    ],
    [
     "NIC",
     "Network Interface Card: the adapter that connects a computer to a network."
    ],
    [
     "Client-server and peer-to-peer",
     "Two classes of networks by architecture. Client-server: a central server serves the clients. Peer-to-peer: all computers are equal and share directly."
    ],
    [
     "Protocol and its three key elements",
     "A set of rules that govern data communications (what, how, when). Syntax: structure or format of the data. Semantics: meaning of the bits. Timing: when to send and at what speed."
    ],
    [
     "Guided media",
     "Media that provide a conduit from one device to another: twisted-pair cable, coaxial cable, fiber-optic cable."
    ],
    [
     "HTTP and its ports",
     "The protocol used between web browsers and web servers, the language of the Web. TCP port 80 (443 secure)."
    ],
    [
     "URI, URL, URN",
     "URL (Locator): gives the location of a resource. URN (Name): globally unique, persistent, independent of location. URI (Identifier): the collection of URLs and URNs."
    ],
    [
     "Bandwidth (throughput)",
     "The amount of data that can be transmitted over a communications medium at one time. Higher bandwidth delivers data faster."
    ],
    [
     "Intranet, extranet, VPN",
     "Intranet: private network for the employees. Extranet: intranet partly open to authorized outsiders. VPN: secure paths over the Internet to a private network."
    ],
    [
     "Ethernet, Token Ring, TCP/IP",
     "Ethernet: LANs, CSMA/CD. Token Ring: a token circulates in one direction. TCP/IP: the Internet, packet switching."
    ]
   ],
   "qa": [
    [
     "Compare between PAN, LAN, WAN, and MAN.",
     "PAN (Personal Area Network): for personal devices within a very small area, a few meters; Bluetooth devices, smartwatches, personal hotspots; wireless (Bluetooth, Infrared, Zigbee); limited speed, 1 Mbps to 10 Mbps.\nLAN (Local Area Network): connects devices in a limited area such as a home, office or campus; office network, school network; wired (Ethernet) or wireless (Wi-Fi); high speed, 100 Mbps to 10 Gbps.\nMAN (Metropolitan Area Network): spans a city or metropolitan area; citywide Wi-Fi, ISP backbone for a city; fiber optics, coaxial cable or wireless; moderate speed, 100 Mbps to 1 Gbps.\nWAN (Wide Area Network): covers large geographical areas (country, continent, global), often interconnecting multiple LANs and MANs; the Internet, multinational corporate networks; fiber optics, satellite links, leased lines; variable speed, 1 Mbps to 100 Gbps.",
     "Exam 2024/25"
    ],
    [
     "Compare between bus and star topologies.",
     "Connection: in a bus all stations share one main cable through drop lines and taps; in a star each station has its own link to a central hub.\nIf one part breaks: in a bus a fault or break in the cable stops all transmission; in a star, if one link fails only that link is affected.\nWeak point: the bus depends on the main cable; the star depends on the hub, and if the hub goes down the whole system is dead.\nAdvantage: the bus is easy to install; the star keeps working when one link fails.\nCabling: the star usually needs more cable than the bus ‡.",
     "Exam 2023/24"
    ],
    [
     "Describe the types of the network topology.",
     "There are four categories: mesh, star, bus and ring.\nMesh: every device is linked to every other device. It is robust, but needs a great amount of cabling and a number of I/O ports.\nStar: every station is linked to a central hub. If one link fails, only that link is affected, but if the hub goes down the whole system is dead.\nBus: all stations share one main cable. It is easy to install, but a fault or break in the cable stops all transmission.\nRing: the stations form a closed loop through repeaters. It is relatively easy to install and reconfigure, but the traffic is unidirectional and a break can disable the entire network.\nA hybrid joins two or more of them, for example a star backbone with a bus network.",
     "Exam 2021/22"
    ],
    [
     "List the five components of a data communication system and explain each one.",
     "1. Message: the data to be communicated ‡.\n2. Sender: the device that sends the message ‡.\n3. Receiver: the device that receives the message ‡.\n4. Medium: the physical path the message travels on, such as a wire cable.\n5. Protocol: the set of rules that govern the communication; the sender and the receiver must follow the same rules."
    ],
    [
     "Compare simplex, half-duplex and full-duplex, with an example of each.",
     "Simplex: data moves in one direction only, for example a mainframe sending to a monitor.\nHalf-duplex: data moves in both directions but not at the same time, for example a walkie-talkie ‡.\nFull-duplex: data moves in both directions at the same time, for example a telephone call ‡."
    ],
    [
     "What are the three network criteria, and how is each one measured?",
     "1. Performance: depends on the network elements; measured in terms of delay and throughput.\n2. Reliability: the failure rate of network components; measured in terms of availability/robustness.\n3. Security: data protection against corruption/loss of data due to errors and malicious users."
    ],
    [
     "What is a protocol? Explain its key elements.",
     "A protocol is synonymous with rule: a set of rules that govern data communications. It determines what is communicated, how it is communicated and when it is communicated.\nSyntax: the structure or format of the data; it indicates how to read the bits (field delineation).\nSemantics: interprets the meaning of the bits; it knows which fields define what action.\nTiming: when data should be sent and what, and the speed at which it should be sent or is being received."
    ],
    [
     "A fully connected mesh has 7 devices. How many links does it need, and how many ports does each device need? What does a star need instead? ‡",
     "Mesh links = n(n - 1)/2 = 7 x 6 / 2 = 21 links.\nPorts in each device = n - 1 = 6.\nA star of 7 stations needs only 7 links, one from each station to the hub, and 1 port in each station. This is why the lecture says that a mesh needs a great amount of cabling and I/O ports."
    ],
    [
     "What is the difference between URI, URL and URN?",
     "URL (Uniform Resource Locator): refers to an existing protocol and points to a document on a specific server, so it gives the location of the resource. Example: http://www.google.com\nURN (Uniform Resource Name): a globally unique, persistent identifier, independent of location. Example: urn:example:animal:ferret:nose\nURI (Uniform Resource Identifier): the collection of URLs and URNs. Every URL is a URI, but not every URI is a URL."
    ],
    [
     "Name the parts of this URL: http://xxx.myplace.com:8080/shop/list.php?item=5&color=red#top",
     "resource_type (protocol): http\ndomain (host name): xxx.myplace.com\nport: 8080\nfilepathname: /shop/list.php (directory path /shop, resource name list.php)\nquerystring: item=5&color=red (two values sent to the server)\nanchor: top (a specific location inside the document)"
    ],
    [
     "What is a telecommunications system? Why do we prefer digital transmission?",
     "A telecommunications system is a combination of hardware and software that transmits information (text, data, graphics, and voice) from one location to another.\nWhy digital: digital signals are easier to generate; they suffer less distortion and interference; errors are easier to detect and correct; digital circuits are more reliable, more flexible and cheaper."
    ]
   ],
   "quiz": [
    {
     "q": "Which list gives the five components of a data communication system?",
     "o": [
      [
       "Input, processing, output, storage, control",
       "These are the functions of a computer, not the parts of a communication between two devices."
      ],
      [
       "Message, sender, receiver, medium, protocol",
       "Correct. These are the five labels of Figure 1.1, with the protocol at both sides."
      ],
      [
       "Hub, switch, router, bridge, gateway",
       "These are devices that connect networks; a simple system of two computers may have none of them."
      ],
      [
       "Syntax, semantics, timing, delay, throughput",
       "The first three are the elements of one component only (the protocol), and the last two measure performance."
      ]
     ],
     "a": 1
    },
    {
     "q": "A mainframe sends data to a monitor, and the monitor never sends anything back. This data flow is:",
     "o": [
      [
       "Simplex",
       "Correct. Data goes in one direction only, and this is the example drawn in Figure 1.2a."
      ],
      [
       "Half-duplex",
       "Half-duplex lets both sides send in turns, but here the monitor never gets a turn to send."
      ],
      [
       "Full-duplex",
       "Full-duplex needs data in both directions at the same time, and here there is only one direction."
      ],
      [
       "Multipoint",
       "Multipoint is a type of connection (several receivers on one link), not a direction of data flow."
      ]
     ],
     "a": 0
    },
    {
     "q": "Delay and throughput are used to measure which network criterion?",
     "o": [
      [
       "Security",
       "Security is about protecting data against corruption and loss from errors and malicious users."
      ],
      [
       "Reliability",
       "Reliability is measured by availability/robustness and the failure rate of the components."
      ],
      [
       "Performance",
       "Correct. The slide says performance is measured in terms of delay and throughput."
      ],
      [
       "Topology",
       "Topology is the way the devices are connected; it is not one of the three criteria."
      ]
     ],
     "a": 2
    },
    {
     "q": "A printer can be a node in a network, and air can be a link.",
     "o": [
      [
       "True",
       "Correct. A node is a computer, printer or any device that sends or receives data, and a link can be cable, air or optical fiber."
      ],
      [
       "False",
       "The definition on the slide names both of them: the printer as a node, and air as a link."
      ]
     ],
     "a": 0
    },
    {
     "q": "One transmission on a shared link is received by several stations. This type of connection is:",
     "o": [
      [
       "Point-to-point",
       "Point-to-point has a single transmitter and a single receiver on the link."
      ],
      [
       "Simplex",
       "Simplex tells us that data goes in one direction; it does not say how many stations share the link."
      ],
      [
       "Client-server",
       "Client-server is an architecture (who gives the service and who asks for it), not a type of connection."
      ],
      [
       "Multipoint",
       "Correct. Multipoint means multiple recipients of a single transmission."
      ]
     ],
     "a": 3
    },
    {
     "q": "How many links does a fully connected mesh of five devices have? ‡",
     "o": [
      [
       "5",
       "Five links would be enough for a ring of five or a star of five, not for a full mesh."
      ],
      [
       "10",
       "Correct. n(n − 1)/2 = 5 × 4 / 2 = 10, and Figure 1.5 shows ten lines."
      ],
      [
       "20",
       "5 × 4 = 20 counts every link twice, once from each end; divide by 2."
      ],
      [
       "25",
       "5 × 5 counts links from a device to itself as well, which do not exist."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a star of 12 computers, the cable between one computer and the hub is cut. How many computers can still use the network?",
     "o": [
      [
       "0",
       "Zero would be the result if the hub itself went down, or if a bus cable broke."
      ],
      [
       "1",
       "One is the number of computers that lose the network, not the number that keep it."
      ],
      [
       "11",
       "Correct. If one link fails, only that link is affected, so 12 − 1 = 11 continue."
      ],
      [
       "12",
       "The computer with the cut cable has no other path to the hub, so it cannot be counted."
      ]
     ],
     "a": 2
    },
    {
     "q": "In a bus topology, a break in the main cable affects only the station nearest to the break.",
     "o": [
      [
       "True",
       "This describes a cut station cable in a star; the bus cable is shared, so all the stations are affected."
      ],
      [
       "False",
       "Correct. A fault or break in the bus cable stops all transmission."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which topology is relatively easy to install and reconfigure, but has unidirectional traffic?",
     "o": [
      [
       "Mesh",
       "The mesh is robust but hard to cable: each device needs a link to every other device."
      ],
      [
       "Star",
       "The weak point of the star is the dependency on the hub, not a one-way flow of traffic."
      ],
      [
       "Bus",
       "The bus is easy to install too, but its disadvantage on the slide is a break in the shared cable."
      ],
      [
       "Ring",
       "Correct. This is the sentence of Figure 1.8; a break in the ring can also disable the entire network."
      ]
     ],
     "a": 3
    },
    {
     "q": "An ISP backbone that serves one whole city is an example of:",
     "o": [
      [
       "LAN",
       "A LAN covers a building or campus, such as an office or a school network."
      ],
      [
       "MAN",
       "Correct. The class table gives citywide Wi-Fi and the ISP backbone for a city as MAN examples."
      ],
      [
       "PAN",
       "A PAN covers only a few meters around one person, for example Bluetooth devices."
      ],
      [
       "WAN",
       "A WAN covers a country, a continent or the whole world, which is larger than one city."
      ]
     ],
     "a": 1
    },
    {
     "q": "Bluetooth, Infrared and Zigbee are the transmission media of which network?",
     "o": [
      [
       "PAN",
       "Correct. The table gives wireless media (Bluetooth, Infrared, Zigbee) for the personal area network."
      ],
      [
       "LAN",
       "The LAN row says wired (Ethernet) or wireless (Wi-Fi), not Bluetooth and Zigbee."
      ],
      [
       "MAN",
       "The MAN uses fiber optics, coaxial cable or wireless links that reach across a city."
      ],
      [
       "WAN",
       "The WAN uses fiber optics, satellite links and leased lines to cover very long distances."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which key element of a protocol interprets the meaning of the bits?",
     "o": [
      [
       "Syntax",
       "Syntax is the structure or format of the data: how to read the bits, not what they mean."
      ],
      [
       "Timing",
       "Timing says when data should be sent and at what speed; it says nothing about meaning."
      ],
      [
       "Semantics",
       "Correct. Semantics interprets the meaning of the bits and knows which fields define what action."
      ],
      [
       "Throughput",
       "Throughput is a measure of network performance and is not an element of a protocol."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of these is a guided medium?",
     "o": [
      [
       "Coaxial cable",
       "Correct. Guided media are twisted-pair, coaxial and fiber-optic cable: they provide a conduit between devices."
      ],
      [
       "Radio waves",
       "Radio waves travel freely through the air with no conduit, so they are unguided (wireless). ‡"
      ],
      [
       "Satellite link",
       "A satellite link sends signals through the air and space, so there is no cable that guides them. ‡"
      ],
      [
       "Network protocol",
       "A protocol is a set of rules, not a physical path that carries the signal."
      ]
     ],
     "a": 0
    },
    {
     "q": "By default, a web browser talks to a normal (not secure) web server on TCP port:",
     "o": [
      [
       "21",
       "Port 21 is the default of FTP, another protocol that can appear in a URL. ‡"
      ],
      [
       "443",
       "443 is the port of the secure version, the one used with https."
      ],
      [
       "8080",
       "Many servers do run on 8080, but it is not the default, so it must be written in the URL."
      ],
      [
       "80",
       "Correct. The slide gives HTTP as TCP port 80, with 443 for the secure version."
      ]
     ],
     "a": 3
    },
    {
     "q": "Every URL is a URI.",
     "o": [
      [
       "True",
       "Correct. The URI is the collection of URLs and URNs, so a URL is a URI that provides the location of the resource."
      ],
      [
       "False",
       "It would be false the other way round: not every URI is a URL, because a URN is a URI too."
      ]
     ],
     "a": 0
    },
    {
     "q": "In <code>http://www.java.sun.com/index.html#j2me</code>, what is <code>j2me</code>?",
     "o": [
      [
       "The query string",
       "A query string comes after a question mark (?), and there is none in this URL."
      ],
      [
       "The anchor",
       "Correct. The part after # is the anchor: a specific location inside that document."
      ],
      [
       "The resource name",
       "The resource name is index.html, the file that comes just before the # sign."
      ],
      [
       "The port",
       "A port is a number after the domain and a colon, for example :80."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a peer-to-peer network, all the other computers depend on one central server for files and services.",
     "o": [
      [
       "True",
       "That is the client-server architecture, where the clients ask a central server for what they need."
      ],
      [
       "False",
       "Correct. In peer-to-peer all the computers are equal and share directly with each other."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which device connects networks and chooses the path that the data takes between them? ‡",
     "o": [
      [
       "Router",
       "Correct. A router joins different networks, such as a LAN to a WAN, and chooses the path for the data. ‡"
      ],
      [
       "Hub",
       "A hub only repeats data to every device attached to it inside one network; it chooses nothing. ‡"
      ],
      [
       "Repeater",
       "A repeater only regenerates a weak signal and passes it on along the same network. ‡"
      ],
      [
       "Network interface card",
       "The card connects one computer to its network; it does not choose paths between networks. ‡"
      ]
     ],
     "a": 0
    },
    {
     "q": "GPS systems are used only by the government.",
     "o": [
      [
       "True",
       "The word \"only\" is wrong: hikers, travelers and car drivers use GPS too."
      ],
      [
       "False",
       "Correct. GPS is used by the military, hikers, travelers and others who need to know their precise location, and it is common in cars."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 7 exercises"
    },
    {
     "q": "With serial transmissions, each bit of data is sent individually.",
     "o": [
      [
       "True",
       "Correct. Serial means one bit at a time; parallel means at least one byte at a time."
      ],
      [
       "False",
       "False would describe parallel transmission, where at least one byte is sent at a time."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 7 exercises"
    },
    {
     "q": "A router is a type of modem.",
     "o": [
      [
       "True",
       "They are two different devices, although some boxes contain both."
      ],
      [
       "False",
       "Correct. A router connects devices and networks and delivers data efficiently; a modem connects a computer to the Internet."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 7 exercises"
    },
    {
     "q": "A(n) …………. is a network that transfers private information securely over the Internet or other public network.",
     "o": [
      [
       "PAN",
       "A personal area network joins the devices of one person, such as a phone and a portable PC."
      ],
      [
       "Extranet",
       "An extranet is an intranet partly open to authorized outsiders; the secure paths over the Internet are the VPN."
      ],
      [
       "VPN",
       "Correct. A virtual private network is a group of secure paths over the Internet to a private network."
      ],
      [
       "MAN",
       "A metropolitan area network is named by its size (a city), not by security."
      ]
     ],
     "a": 2,
     "src": "Book, Ch. 7 exercises"
    },
    {
     "q": "A networking protocol that uses packet switching and is the protocol used with the Internet is ………….",
     "o": [
      [
       "TCP/IP",
       "Correct. Packets are sent separately and reassembled at the final destination."
      ],
      [
       "Ethernet",
       "Ethernet is a widely used wired LAN standard that uses CSMA/CD."
      ],
      [
       "Bluetooth",
       "Bluetooth is a standard for very short-range wireless connections, within 10 meters."
      ],
      [
       "Token Ring",
       "Token Ring is a LAN protocol for ring networks where a token circulates."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 7 exercises"
    },
    {
     "q": "Telecommunication system consists of:",
     "o": [
      [
       "Hardware",
       "Hardware alone is not enough: the devices need software and rules (protocols) to communicate."
      ],
      [
       "Software",
       "Software alone cannot carry a signal; there must be devices and a medium between them."
      ],
      [
       "Wires",
       "Wires are only one kind of medium, and a link can also be air (L6, Networks), so wires are not the whole system."
      ],
      [
       "Both a) and b)",
       "Correct. The book: \"Telecommunications system: combination of hardware and software that transmits information (text, data, graphics, and voice) from one location to another\" (Book, Ch. 7)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "The network topology in which all devices connect to a central cable is:",
     "o": [
      [
       "Star",
       "In a star every device has its own link to a central hub, not this arrangement (L6, Star topology)."
      ],
      [
       "Mesh",
       "In a mesh every device is linked directly to every other device, with no central point (L6, Mesh topology)."
      ],
      [
       "Bus",
       "Correct. In a bus topology all the stations are attached with taps and drop lines to one main cable; a break in that cable stops all transmission (L6, Bus topology)."
      ],
      [
       "Ring",
       "In a ring each device is linked to its neighbours in a closed loop, with no central cable or hub (L6, Ring topology)."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "Client-server and peer to peer are the classes of the networks according to their:",
     "o": [
      [
       "Size",
       "By size or coverage area networks are PAN, LAN, MAN and WAN, not client-server and peer-to-peer (L6, Categories of networks)."
      ],
      [
       "Protocol",
       "A protocol is the set of rules that govern data communications, not a way of classing these two (L6, Protocols)."
      ],
      [
       "Topology",
       "By topology networks are mesh, star, bus and ring; this is the physical layout (L6, Categories of topology)."
      ],
      [
       "Architecture",
       "Correct. Client-server and peer-to-peer say which role each computer plays in the network (server, client, or equal peers), and this is called the network architecture. (Book, Ch. 7)"
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26, Exam 2024/25, Exam 2022/23"
    },
    {
     "q": ".............. used to connect computer to a network",
     "o": [
      [
       "Modem",
       "The book defines the modem as the device that connects a computer to the Internet, not as the network adapter (Book, Ch. 7)."
      ],
      [
       "Switch",
       "A switch sits in the middle of the network and forwards data between devices that are already attached."
      ],
      [
       "Network Interface Card",
       "Correct. The book: \"Network adapters: used to connect a PC to a network; also called network interface card (NIC) when in the form of an expansion card\" (Book, Ch. 7)."
      ],
      [
       "Router",
       "A router connects different networks together and passes data between them, for example a LAN to a WAN. ‡"
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "The Internet is an example of a LAN.",
     "o": [
      [
       "True",
       "A LAN covers a short distance such as an office or a school, and the Internet is far larger than that (L6, Categories of networks)."
      ],
      [
       "False",
       "Correct. The Internet covers the whole world, so it is an example of a WAN. The table shown in class gives the Internet as the example of a WAN (L6, PAN/LAN/MAN/WAN table)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "The Bridge is used to connect similar networks.",
     "o": [
      [
       "True",
       "Correct. A bridge connects two networks of the same type, that is networks that use the same protocol. The device for different networks is the gateway. (Book, Ch. 7)"
      ],
      [
       "False",
       "Connecting networks that are different (dissimilar) is the job of a gateway, not of a bridge."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Gateway is a device used to connect similar networks.",
     "o": [
      [
       "True",
       "Similar networks are connected with a bridge, as the sentence before this one in the paper says."
      ],
      [
       "False",
       "Correct. A gateway connects networks that are different (dissimilar), because it converts between their protocols. (Book, Ch. 7)"
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which type of network topology connects all devices to a central hub?",
     "o": [
      [
       "BUS",
       "In a bus all the devices share one main cable; there is no central hub (L6, Bus topology)."
      ],
      [
       "Ring",
       "In a ring each device is linked to its neighbours in a closed loop, with no central cable or hub (L6, Ring topology)."
      ],
      [
       "Star",
       "Correct. In a star topology every station has a link to the hub. If one link fails only that link is affected, but if the hub goes down the whole system is dead (L6, Star topology)."
      ],
      [
       "Mesh",
       "In a mesh every device is linked directly to every other device, with no central point (L6, Mesh topology)."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "Wired networks typically use radio waves to send data through the air",
     "o": [
      [
       "True",
       "Radio waves in the air describe a wireless network such as Wi-Fi, the opposite of a wired one (L6, PAN/LAN/MAN/WAN table)."
      ],
      [
       "False",
       "Correct. Wired networks use guided media: twisted-pair, coaxial and fiber-optic cables (L6, Guided media). Radio waves through the air are used by wireless networks. (Book, Ch. 7)"
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2022/23"
    },
    {
     "q": "To make data go to just the appropriate device we use:",
     "o": [
      [
       "Hub",
       "A hub repeats everything it receives to all the connected devices, not just to the right one."
      ],
      [
       "Switch",
       "Correct. The book: \"Hub: all data goes to all devices. Switch: data goes to just appropriate device\" (Book, Ch. 7)."
      ],
      [
       "Router",
       "A router sends data between different networks; choosing the device inside the network is the job of the switch. ‡"
      ],
      [
       "Network Interface Card",
       "A network interface card connects one computer to the network; it does not choose where the data goes."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "Star networks mean that all devices connect to a central device or hub.",
     "o": [
      [
       "True",
       "Correct. In a star topology each station is connected by its own link to the central hub (L6, Star topology)."
      ],
      [
       "False",
       "A central cable would be a bus, but a central device or hub is exactly the star (L6, Star topology)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "Half-duplex: data transmitted in either direction but not simultaneously.",
     "o": [
      [
       "True",
       "Correct. In half-duplex the data go in one direction at time 1 and in the other direction at time 2 (L6, Data flow)."
      ],
      [
       "False",
       "Both directions at the same time is full-duplex, and one direction only is simplex (L6, Data flow)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "In a ring network topology, token circulates in two directions.",
     "o": [
      [
       "True",
       "The lecture gives the unidirectional traffic as the disadvantage of the ring, so two directions is wrong (L6, Ring topology)."
      ],
      [
       "False",
       "Correct. The traffic in a ring is unidirectional, so the token goes around in one direction only (L6, Ring topology). (Book, Ch. 7: Token Ring)"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    },
    {
     "q": "In synchronous transmission, data is sent in blocks and the blocks are timed so that the receiving device knows when they will arrive.",
     "o": [
      [
       "True",
       "Correct. The book: synchronous transmission is sent \"at regular, specified intervals\", and asynchronous transmission is \"sent when ready\" (Book, Ch. 7). So timed blocks are synchronous."
      ],
      [
       "False",
       "Sending each piece whenever it is ready, with start and stop bits, is asynchronous transmission, not this. ‡"
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "The type of cable used inside most homes for telephone service is Twisted-pair cable.",
     "o": [
      [
       "True",
       "Correct. Twisted-pair cable is one of the three guided media (L6, Guided media), and it is the traditional telephone wire inside homes. (Book, Ch. 7)"
      ],
      [
       "False",
       "Coaxial cable is known for cable television and fiber-optic for high-speed lines, not for the phone wires in the house."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "Fiber-optic cable used for high-speed communications.",
     "o": [
      [
       "True",
       "Correct. Fiber-optic cable is one of the guided media (L6, Guided media). It carries data as light at very high speed. (Book, Ch. 7)"
      ],
      [
       "False",
       "It is the fastest of the three cables, and the class table gives it for MAN and WAN links (L6, PAN/LAN/MAN/WAN table)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "WAN stands for:",
     "o": [
      [
       "Wap Area Network.",
       "The W stands for Wide, because the network covers a wide area; \"Wap\" is not a network size (L6, Categories of networks)."
      ],
      [
       "Wireless Area Network.",
       "The W is for Wide. A wireless local network has another name, WLAN. ‡"
      ],
      [
       "Wide Area Network.",
       "Correct. WAN = Wide Area Network: long distances, provides connectivity over large areas (L6, Categories of networks)."
      ],
      [
       "Wide Array Net.",
       "The first word is right, but A is Area and N is Network (L6, Categories of networks)."
      ]
     ],
     "a": 2,
     "src": "Exam 2021/22"
    },
    {
     "q": "Which of the following is a network topology?",
     "o": [
      [
       "LAN",
       "LAN is a category of network by the area it covers (L6, Categories of networks)."
      ],
      [
       "Star",
       "Correct. The categories of topology are mesh, star, bus and ring (L6, Categories of topology)."
      ],
      [
       "WAN",
       "WAN is a category of network by the area it covers, over long distances (L6, Categories of networks)."
      ],
      [
       "MAN",
       "MAN is a category of network by the area it covers, such as a city (L6, Categories of networks)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 7,
   "title": "Software: Systems, Applications and Languages",
   "notes": [
    {
     "h": "An overview of software: the basic definitions",
     "pts": [
      "<b>Computer program</b>: sequences of <b>instructions for the computer</b>.",
      "<b>Documentation</b>: describes the <b>program functions</b>.",
      "<b>Systems software</b>: <b>coordinates the activities of hardware and programs</b>.",
      "<b>Applications software</b>: <b>helps users solve particular problems</b>.",
      "<b>Importance of software in business</b> (Figure 4.1): the figure is a balance with hardware on one side and software on the other, and the software side is heavier. Since the <b>1950s</b>, businesses have greatly increased their <b>expenditures on software as compared with hardware</b>.",
      "<b>Supporting individual, group and organizational goals</b> (Table 4.1, above): both kinds of software are classified by their sphere of influence: <b>personal, workgroup, enterprise</b>.",
      "<b>Summary slide definitions</b>: (1) <b>Software</b> consists of programs that control the workings of the computer hardware. (2) <b>Operating system</b>: set of computer programs that controls the computer hardware. (3) <b>Application</b>: software that applies the power of the computer to solve problems and perform specific tasks. (4) <b>Programming languages</b>: provide instructions to a computer to perform some processing activity."
     ],
     "table": [
      [
       "Software",
       "Personal",
       "Workgroup",
       "Enterprise"
      ],
      [
       "Systems software",
       "Personal computer and workstation operating systems",
       "Network operating systems",
       "Midrange computer and mainframe operating systems"
      ],
      [
       "Application software",
       "Word processing, spreadsheet, database, graphics",
       "Electronic mail, group scheduling, shared work",
       "General ledger, order entry, payroll, human resources"
      ]
     ]
    },
    {
     "h": "Operating systems: the seven functions and the role",
     "pts": [
      "An <b>operating system (OS)</b> is a set of computer programs that <b>controls the computer hardware</b>. In exam words: a collection of programs that <b>manage and coordinate the activities</b> in the computer system.",
      "<b>Its functions</b>: (1) Perform common hardware functions. (2) Provide a user interface. (3) Provide hardware independence. (4) Manage system memory. (5) Manage processing. (6) Control access to system resources. (7) Manage files.",
      "<b>Common hardware functions</b>: (1) accept <b>keyboard input</b>, (2) <b>store data on disks</b>, (3) <b>send data to output devices</b>.",
      "<b>The role of the operating system</b> (Figure 4.2): the operating system and other systems software act as an <b>interface or buffer between application software and hardware</b>. The chain in the figure, with arrows both ways, is: users, application software, operating and systems software, hardware.",
      "So an application never reaches the hardware alone. A computer <b>cannot run on application software only</b>, however good it is, and mobile phones and media players need an operating system too (see the consumer appliance systems below).",
      "<b>Removing viruses is not an operating system function</b>: virus detection is a utility program. This is a repeated exam trap.",
      "<b>Managing files</b> means creating, deleting, copying and moving files and folders, and backing up files on stable storage media.",
      "<b>Disk management</b> (asked in the exam, from the course book Ch. 5) has three activities: <b>free space management, storage allocation, disk scheduling</b>. Backing up files is not one of them; it belongs to file management."
     ]
    },
    {
     "h": "User interface, hardware independence, memory, processing tasks and access",
     "pts": [
      "<b>User interface</b>, two kinds: (1) <b>command-based interfaces</b>, where you type commands; (2) <b>Graphical User Interfaces (GUIs)</b>, where you use windows, icons and a mouse. Most operating systems today use a GUI, not a command line.",
      "<b>Hardware independence</b> (Figure 4.3): the <b>Application Program Interface (API)</b> links application software to the operating system. The figure stacks application software on top, then the API links, then the operating system, then the computer system hardware. The programmer writes for the API, not for one particular hardware. ‡",
      "<b>Memory management</b> slide (Figure 4.4, the operating system controlling physical access to data): (1) the user prompts the application software for specific data, \"What is the price of TIBA35?\"; (2) the operating system translates this prompt into instructions for the hardware, \"Fetch TIBA35$ from hard disk, track 1, sector 7\"; (3) the hardware finds the data; (4) the operating system relays the data back to the user via the application software.",
      "Managing memory means deciding which program and data sit in memory and where. The course book says: \"For program to be executed it must be <b>mapped to absolute addresses</b> and loaded into memory\" (Ch. 5). So the exam sentence \"Operating systems manage memory by assigning absolute addresses to programs\" is <b>True</b> (Exam 2024/25). The program itself is written with logical addresses, and gets the absolute ones when it is loaded or run ‡.",
      "<b>Multitasking</b>: <b>more than one program can run at a time using a single processor</b>.",
      "<b>Time-sharing</b>: <b>multiple users can simultaneously use the resources of a single processor</b>.",
      "<b>Scalability</b>: <b>easy adaptation to more users or tasks</b>.",
      "<b>Access to system resources</b>: (1) <b>protection against unauthorized access</b>, (2) <b>logins and passwords</b>. A <b>firewall</b> does the same job for the network: it blocks access that is not allowed.",
      "<b>Words that the exam mixes with multitasking</b> (definitions of the course book, Ch. 5): <b>multitasking</b> = work with more than one program (task) at one time; <b>multithreading</b> = run multiple threads for a program at one time; <b>multiprocessing</b> = multiple processors in a single computer, usually to process multiple jobs at one time; <b>parallel processing</b> = multiple processors, usually to process a single job faster; <b>co-processing</b> = special processors for specialized chores. Two finals printed the definition of multitasking without offering the word; the closest offered choice was multiprocessing."
     ],
     "fig": [
      "ic-os-request",
      "ic-tasking"
     ],
     "figAt": {
      "ic-os-request": 2,
      "ic-tasking": 6
     },
     "figH": {
      "ic-os-request": "Follow one question down to the hard disk and back",
      "ic-tasking": "One processor: more programs, more users, more of everything"
     }
    },
    {
     "h": "Types of operating systems: personal, workgroup, enterprise, consumer",
     "pts": [
      "The table joins the two slides \"Personal Computer Operating Systems\". Read it by column: <b>Personal, Workgroup, Enterprise, Consumer</b>. <b>Linux</b> is the only name found in all four columns.",
      "<b>Workgroup operating systems</b> (slide list): Netware, Windows NT Server 4.0, Windows 2000 Server, Unix, Red Hat Linux, Mac OS X Server.",
      "<b>Enterprise operating systems</b> (slide list): IBM's OS/390, HP's MPE/iX (Multiprogramming Executive with integrated POSIX), IBM's z/OS, Linux.",
      "<b>Consumer appliance operating systems</b> (slide list): Windows CE.NET, Mobile Linux, Windows XP Embedded, Handheld PC, Pocket PC, Palm OS. (The slide spells the second one \"Mobil Linux\". ‡)"
     ],
     "table": [
      [
       "Personal",
       "Workgroup",
       "Enterprise",
       "Consumer"
      ],
      [
       "Windows 98",
       "",
       "",
       ""
      ],
      [
       "Windows NT",
       "Windows NT Server",
       "Windows NT Server",
       ""
      ],
      [
       "Windows 2000",
       "Windows 2000 Server",
       "",
       ""
      ],
      [
       "",
       "",
       "Windows Advanced Server, Limited Edition",
       ""
      ],
      [
       "Windows ME",
       "",
       "",
       ""
      ],
      [
       "Windows XP",
       "Windows XP",
       "Windows XP",
       "Windows XP Embedded"
      ],
      [
       "MAC OS",
       "",
       "",
       ""
      ],
      [
       "MAC OS X",
       "MAC OS Server",
       "",
       ""
      ],
      [
       "Unix",
       "Unix",
       "Unix",
       ""
      ],
      [
       "Solaris",
       "Solaris",
       "Solaris",
       ""
      ],
      [
       "Linux",
       "Linux",
       "Linux",
       "Linux"
      ],
      [
       "Red Hat Linux",
       "Red Hat Linux",
       "Red Hat Linux",
       ""
      ],
      [
       "",
       "Netware",
       "",
       ""
      ],
      [
       "",
       "IBM OS/390",
       "IBM OS/390",
       ""
      ],
      [
       "",
       "IBM z/OS",
       "IBM z/OS",
       ""
      ],
      [
       "",
       "HP MPE/iX",
       "HP MPE/iX",
       ""
      ],
      [
       "",
       "",
       "",
       "Windows CE.Net"
      ],
      [
       "",
       "",
       "",
       "Pocket PC"
      ],
      [
       "",
       "",
       "",
       "Handheld PC"
      ],
      [
       "",
       "",
       "",
       "Palm OS"
      ]
     ],
     "fig": [
      "ic-os-columns"
     ],
     "figAt": {
      "ic-os-columns": 0
     },
     "figH": {
      "ic-os-columns": "Tap a system: which columns is it in?"
     }
    },
    {
     "h": "Starting the computer: the six booting steps",
     "pts": [
      "<b>The step-by-step booting process</b>: (1) The BIOS (basic input/output system) and setup program. (2) The power-on-self-test (POST). (3) The operating system loads. (4) System configuration. (5) System utilities load. (6) Users authenticated.",
      "<b>Step 1, BIOS and setup program.</b> <b>ROM (read only memory)</b>: permanent and unchanging memory. <b>BIOS</b>: the part of the system software that includes the <b>instructions that the computer uses to accept input and output</b>.",
      "<b>Load</b>: to transfer <b>from a storage device to memory</b>; ROM loads BIOS into the computer's memory. <b>Setup program</b>: a special program containing <b>settings that control the computer's hardware</b>; it can be accessed while the BIOS information is visible.",
      "<b>Step 2, POST (power-on-self-test)</b>: a series of tests conducted on the computer's <b>main memory (RAM), input/output devices, disk drives and the hard disk</b>. The BIOS conducts it to check the input/output system for operability. If there is a problem, the computer <b>beeps and an error message appears</b> on the monitor.",
      "<b>Step 3, the operating system loads</b>: the BIOS searches for the OS; settings in the <b>CMOS (complementary metal oxide semiconductor)</b> determine <b>where to look for the OS</b>; the OS's <b>kernel</b> (its core ‡) is loaded into memory; the OS takes control and begins loading system configuration information.",
      "<b>Step 4, system configuration</b>: <b>Registry</b>: a <b>database that stores information about peripherals and software</b>. <b>Peripheral</b>: a device connected to a computer. <b>Driver</b>: a <b>utility program that makes peripheral devices function properly</b>. The system is configured from the registry, and drivers are loaded into memory.",
      "<b>Step 5, system utilities load</b> into memory: (1) volume control, (2) antivirus software, (3) PC card unplugging utility.",
      "<b>Step 6, users authentication</b>: authentication or user login occurs (<b>user name and password</b>), then the user interface starts, enabling user interaction with computer programs.",
      "Sheet 1 has the statement that Load transfers \"from a storage device to <b>hardware</b>\", and the printed staff key says True. LAB 1 and the course book (Ch. 1) both say \"to <b>memory</b>\", so the statement is False by the definition."
     ],
     "fig": [
      "ic-boot"
     ],
     "figAt": {
      "ic-boot": 0
     },
     "figH": {
      "ic-boot": "Press the power button: six steps"
     }
    },
    {
     "h": "Utility programs",
     "pts": [
      "<b>Utility programs</b> are systems software that do support jobs for the computer itself, around the operating system; they are <b>not part of its core</b> (the kernel). ‡ The slide gives the examples in the table by sphere: personal, workgroup, enterprise (Table 4.3).",
      "Remember the three personal ones: <b>compress data</b> so it takes less hard disk space, <b>screen saver</b>, <b>virus detection software</b>.",
      "More utilities, from the course book (Ch. 5): an <b>uninstall utility</b> removes a program without leaving bits and pieces behind; a <b>file management</b> program creates, copies, moves, renames and deletes files and folders; <b>search tools</b> find files; <b>diagnostic programs</b> evaluate the system and recommend fixes; <b>disk management</b> programs diagnose and repair problems of the hard drive; <b>System Restore</b> returns the PC to a previous configuration."
     ],
     "table": [
      [
       "Personal",
       "Workgroup",
       "Enterprise"
      ],
      [
       "Software to compress data so that it takes less hard disk space",
       "Software to provide detailed reports of workgroup computer activity and status of user accounts",
       "Software to archive contents of a database by copying data from disk to tape"
      ],
      [
       "Screen saver",
       "Software that manages an uninterruptable power source to do a controlled shutdown of the workgroup computer in the event of a loss of power",
       "Software that compares the content of one file with another and identifies any differences"
      ],
      [
       "Virus detection software",
       "Software that reports unsuccessful user log-on attempts",
       "Software that reports the status of a particular computer job"
      ]
     ]
    },
    {
     "h": "Types of application software: proprietary, off-the-shelf, customized",
     "pts": [
      "<b>Proprietary software</b>: a <b>one-of-a-kind program for a specific application</b>.",
      "<b>Off-the-shelf software</b>: an <b>existing software program</b>.",
      "<b>Customized</b>: an <b>off-the-shelf program modified or customized</b> (in-house or externally).",
      "<b>In-house development</b>: software developed by an <b>enterprise for its own use</b>.",
      "<b>Contract software</b>: <b>proprietary software developed for a particular company</b>.",
      "<b>Sources of software</b> (Figure 4.6) is the tree below. Notice that <b>customized package</b> sits under off-the-shelf, not under proprietary."
     ],
     "formula": [
      "Application software",
      "|- Proprietary software",
      "|  |- In-house developed",
      "|  |- Contract",
      "|- Off-the-shelf software",
      "   |- Customized package",
      "   |  |- In-house customized",
      "   |  |- Contract customization",
      "   |- Standard package"
     ],
     "fig": [
      "ic-software-sources"
     ],
     "figAt": {
      "ic-software-sources": 5
     },
     "figH": {
      "ic-software-sources": "Which kind of software do you need?"
     }
    },
    {
     "h": "Personal application software",
     "pts": [
      "<b>Word processing</b> (Figure 4.9): write letters, holiday greeting cards, work reports and term papers. <b>Spreadsheet</b> (Figure 4.10): should be considered <b>when calculations are required</b>.",
      "<b>Database</b> (Figure 4.11): once entered, information can be manipulated and used to <b>produce reports and documents</b>. <b>Graphics</b> (Figure 4.12): help make a presentation, and develop attractive brochures, illustrations, drawings and maps.",
      "<b>On-line services</b> (Figure 4.13): instant access to information, such as prices of cars and trucks, travel discounts, information about companies and stock market data.",
      "The spreadsheet row of the slide says \"data and time calculations\"; the right phrase is <b>date and time</b> calculations. ‡"
     ],
     "table": [
      [
       "Type",
       "Explanation",
       "Example (vendor)"
      ],
      [
       "Word processing",
       "Create, edit and print text documents",
       "Word (Microsoft), WordPerfect (Corel)"
      ],
      [
       "Spreadsheet",
       "Provide a wide range of built-in functions for statistical, financial, logical, database, graphics, and date and time calculations",
       "Excel (Microsoft), Lotus 1-2-3 (Lotus/IBM), Quattro Pro (originally developed by Borland)"
      ],
      [
       "Database",
       "Store, manipulate and retrieve data",
       "Access (Microsoft), Approach (Lotus/IBM), FoxPro (Microsoft), dBASE (Borland)"
      ],
      [
       "On-line information services",
       "Obtain a broad range of information from commercial services",
       "America Online, CompuServe, Prodigy (each is its own vendor)"
      ],
      [
       "Graphics",
       "Develop graphs, illustrations and drawings",
       "Illustrator (Adobe), FreeHand (Macromedia)"
      ]
     ]
    },
    {
     "h": "Software suites",
     "pts": [
      "<b>Software suite</b> (Figure 4.14): a <b>collection of powerful programs</b>, including word processing, spreadsheet, database, graphics and other programs. Example: Corel WordPerfect Office 2002.",
      "The programs in a suite are <b>designed to be used together</b>; the <b>commands, icons and procedures are the same</b> for all programs in the suite.",
      "The table gives the major components of the leading suites (Table 4.6). The Sun Microsystems column has no database entry in the slide."
     ],
     "table": [
      [
       "Function",
       "Microsoft Office XP",
       "Lotus SmartSuite Millennium Edition",
       "Corel WordPerfect Office 2002",
       "Sun Microsystems"
      ],
      [
       "Word processing",
       "Word",
       "WordPro",
       "WordPerfect",
       "Writer"
      ],
      [
       "Spreadsheet",
       "Excel",
       "Lotus 1-2-3",
       "Quattro Pro",
       "Calc"
      ],
      [
       "Presentations",
       "PowerPoint",
       "Freelance Graphics",
       "Presentations",
       "Impress"
      ],
      [
       "Database",
       "Access",
       "Lotus Approach",
       "Paradox",
       ""
      ]
     ]
    },
    {
     "h": "Workgroup and enterprise application software",
     "pts": [
      "<b>Groupware</b>: allows individuals to <b>share ideas and coordinate work</b>, thus improving <b>group productivity</b>.",
      "<b>Collaborative computing software</b>: ranges from simple software such as <b>scheduling and email</b> programs to software such as <b>web boards and chat rooms</b>.",
      "<b>Enterprise application software</b> serves the whole organization. The table lists the 24 examples of the slide.",
      "<b>Integrated supply chain management software</b> (Figure 4.15) supports eight linked stages: (1) raw materials, (2) inbound logistics, (3) warehouse and storage, (4) production, (5) finished product storage, (6) outbound logistics, (7) marketing and sales, (8) customer service.",
      "<b>Selected enterprise resource planning (ERP) vendors</b> (Table 4.9): SAP, Oracle, PeopleSoft, Dun &amp; Bradstreet, J.D. Edwards, Baan, SSA, Marcam, QAD, Ross Systems."
     ],
     "table": [
      [
       "Examples of enterprise application software",
       ""
      ],
      [
       "Accounts receivable",
       "Sales ordering"
      ],
      [
       "Accounts payable",
       "Order entry"
      ],
      [
       "Airline industry operations",
       "Payroll"
      ],
      [
       "Automatic teller systems",
       "Human resource management"
      ],
      [
       "Cash-flow analysis",
       "Check processing"
      ],
      [
       "Credit and charge card administration",
       "Tax planning and preparation"
      ],
      [
       "Manufacturing control",
       "Receiving"
      ],
      [
       "Distribution control",
       "Restaurant management"
      ],
      [
       "General ledger",
       "Retail operations"
      ],
      [
       "Stock and bond management",
       "Invoicing"
      ],
      [
       "Savings and time deposits",
       "Shipping"
      ],
      [
       "Inventory control",
       "Fixed asset accounting"
      ]
     ],
     "fig": [
      "ic-supply-chain"
     ],
     "figAt": {
      "ic-supply-chain": 3
     },
     "figH": {
      "ic-supply-chain": "Eight linked stages, one chocolate bar"
     }
    },
    {
     "h": "Programming languages: low level, high level and the five generations",
     "pts": [
      "<b>Programming languages</b>: commands and statements <b>combined according to a particular syntax</b>. Different languages have different characteristics.",
      "<b>Low level language</b> (LAB 1 figure): lines of 0s and 1s; the processing time bar is near <b>fast</b>. <b>High level language</b>: readable statements such as <code>if (sale_price &gt; 2)</code>; the bar is near <b>slow</b>, because it must be translated first. ‡",
      "The high level program of that figure, traced: sale_price = 1.66, and 1.66 &gt; 2 is false, so the <code>else</code> part runs and <b>discount = 0.05</b>. (If the price were above 2, discount would be 0.1.)",
      "<b>Popular high level languages</b> (LAB 1 figure): Python, Java, Fortran, Kotlin, Swift, Ruby, JavaScript, Visual Basic, VBScript, PHP.",
      "<b>4GL idea</b>: programs tell the CPU the <b>desired results, not how to get them</b>. <b>5GL idea</b> (in this lecture): uses a <b>visual or graphical development interface</b> to create source language.",
      "The slide lists ASCII under the first generation. ASCII is a <b>character code</b>, not a programming language; the first generation is machine language. ‡ Other books keep 5GL for artificial intelligence languages; answer with the lecture's definition. ‡"
     ],
     "table": [
      [
       "Generation",
       "What the slides give",
       "Notes"
      ],
      [
       "First",
       "Machine language; ASCII (American Standard Code for Information Interchange)",
       "Binary codes only: 0s and 1s"
      ],
      [
       "Second",
       "Assembly languages; assemblers; symbolic language",
       "Needs an assembler"
      ],
      [
       "Third",
       "Figure \"How a compiler works\"",
       "High level languages such as C and Fortran ‡; need a compiler or an interpreter"
      ],
      [
       "Fourth (4GLs)",
       "Programs tell the CPU the desired results, not how to get them",
       "SQL, SAS"
      ],
      [
       "Fifth (5GLs)",
       "Uses a visual or graphical development interface to create source language",
       "Visual Basic, PC COBOL, Visual C++"
      ]
     ],
     "fig": [
      "ic-discount"
     ],
     "figAt": {
      "ic-discount": 2
     },
     "figH": {
      "ic-discount": "Change the price: which line runs?"
     }
    },
    {
     "h": "Translators: assembler, compiler and interpreter",
     "pts": [
      "<b>Language translators</b> are used to <b>convert the instructions written in one type of language into another type</b> (assembly to machine, or high level to machine). The three kinds: <b>assembler, compiler, interpreter</b>.",
      "<b>Assembler</b>: a system software that converts an <b>assembly language program into machine language</b>.",
      "<b>Compiler</b>: converts <b>high level language into machine language</b>. Its main advantage: it <b>translates the whole program at once</b>.",
      "<b>Interpreter</b>: converts <b>high level language into machine code</b>, <b>line by line, while the program is running</b>. This is the <b>main difference</b> between compiler and interpreter.",
      "<b>Source program</b> = the input of the translator (assembly or high level). <b>Object program</b> = the output, in machine language.",
      "<b>How a compiler works</b> (Figure 4.16): <b>Stage 1, convert program</b>: the compiler translates a complete program into a complete set of binary instructions. <b>Stage 2, execute program</b>: the CPU executes the converted program in its entirety.",
      "<b>Compiler vs assembler</b> (written in Final 2023/24): both are translators and both give machine language, but the source differs: high level for the compiler, assembly for the assembler. One high level statement usually becomes many machine instructions; one assembly instruction usually becomes one. ‡",
      "The programmer who writes in a high level language can use <b>either a compiler or an interpreter</b>. C++ is translated by a compiler; Python normally runs with an interpreter. ‡",
      "The interpreter figure also labels its output \"object program\". In practice an interpreter runs each line directly and does not normally save a separate object file. ‡"
     ],
     "table": [
      [
       "",
       "Assembler",
       "Compiler",
       "Interpreter"
      ],
      [
       "Input (source program)",
       "Assembly language",
       "High level language",
       "High level language"
      ],
      [
       "Output (object program)",
       "Machine language",
       "Machine language",
       "Machine language"
      ],
      [
       "How it works",
       "Converts the assembly program",
       "Translates the whole program at once",
       "Translates line by line, while the program is running"
      ]
     ],
     "fig": [
      "ic-translators"
     ],
     "figAt": {
      "ic-translators": 5
     },
     "figH": {
      "ic-translators": "Compiler, interpreter, assembler: watch them work"
     }
    },
    {
     "h": "Object-oriented programming, software issues and bugs",
     "pts": [
      "<b>Objects</b>: data and actions that can be performed on the data.",
      "<b>Encapsulation</b>: group items into an object.",
      "<b>Polymorphism</b>: one procedure can work with multiple objects.",
      "<b>Inheritance</b>: an object in a particular class gets attributes of that class.",
      "<b>Reusable code</b> (Figure 4.17): existing objects + new objects give a new object-oriented program. Objects can be <b>commercially available or designed internally</b>, so programmers develop new programs easily and efficiently.",
      "<b>Software issues and trends</b>: (1) software bugs, (2) open source software, (3) software licensing, (4) software upgrades, (5) global software support, (6) antitrust issues for software.",
      "In short: a <b>bug</b> is an error in a program; <b>open source</b> software has source code that anyone may see and change; a <b>license</b> is the permission that says how you may use the software. ‡",
      "<b>How to deal with software bugs</b> (Table 4.11): (1) Register all software so that you receive bug alerts, fixes and patches. (2) Check the manual or read-me files for workarounds. (3) Access the support area of the manufacturer's Web site for patches. (4) Install the latest software updates. (5) Before reporting a bug, make sure that you can re-create the circumstances under which it occurs. (6) Once you can re-create the bug, call the manufacturer's tech support line. (7) Avoid buying the latest release of software for several months or a year until the software bugs have been discovered and removed."
     ],
     "fig": [
      "ic-oop"
     ],
     "figAt": {
      "ic-oop": 4
     },
     "figH": {
      "ic-oop": "The object-oriented words, drawn"
     }
    },
    {
     "h": "Computer viruses and malicious software",
     "pts": [
      "<b>Virus</b>: an application program <b>designed and written to destroy other programs</b>; a small piece of software that <b>piggybacks on real programs</b>. It might attach itself to a program such as a spreadsheet program, and it has the chance to <b>reproduce by attaching to other programs</b>.",
      "<b>E-mail virus</b>: travels as an <b>attachment to e-mail messages</b>, and replicates itself by automatically <b>mailing itself to dozens of people in the victim's e-mail address book</b>.",
      "<b>Trojan horse</b>: simply a computer program that <b>claims to do one thing (it may claim to be a game) but instead does damage when you run it</b>. It does not replicate itself. ‡",
      "<b>Worm</b>: a small piece of software that uses <b>computer networks and security holes to replicate itself</b>. It scans the network for another machine that has a specific security hole.",
      "<b>How do you know if you have a virus?</b> (1) Lack of storage capability. (2) Decrease in the speed of executing programs. (3) Unexpected error messages. (4) Halting the system.",
      "<b>Tips to avoid viruses and lessen their impact</b>: (1) Delete e-mails from unknown, suspicious or untrustworthy (unreliable) sources, especially those with files attached. (2) Never open a file attached to an e-mail unless you know what it is, even if it appears to come from a friend. (3) Download files from the Internet only from legitimate and reputable sources. (4) Update your antivirus software at least every two weeks, as over 200 viruses are discovered each month. (5) Back up your files periodically.",
      "The figure of 200 viruses a month is the slide's number; today the count is far higher, but answer with the slide. ‡"
     ],
     "table": [
      [
       "Type",
       "How it travels",
       "How it replicates"
      ],
      [
       "Virus",
       "Attached to a real program",
       "Attaches itself to other programs"
      ],
      [
       "E-mail virus",
       "Attachment to e-mail messages",
       "Mails itself to people in the address book"
      ],
      [
       "Trojan horse",
       "Pretends to be useful, such as a game",
       "Does not replicate; does damage when you run it ‡"
      ],
      [
       "Worm",
       "Computer networks and security holes",
       "Finds another machine with the same hole and copies itself"
      ]
     ],
     "fig": [
      "ic-malware"
     ],
     "figAt": {
      "ic-malware": 3
     },
     "figH": {
      "ic-malware": "How does each one travel?"
     }
    },
    {
     "h": "Operating system activities and processing techniques (course book)",
     "pts": [
      "<b>Functions of an operating system</b> in the book: interfacing with users (typically via a GUI); booting the computer; configuring devices (device drivers, Plug and Play); managing and monitoring resources and jobs; file management; security (passwords, firewall, security patches).",
      "The table gives the activities of each kind of management. Exam 2025/26 asked \"all of these are disk management activities <b>except</b>\": the answer came from the file column.",
      "<b>Virtual memory:</b> memory-management technique that uses hard drive space as additional RAM. <b>Buffer:</b> area in RAM or on the hard drive designated to hold input and output on their way in or out of the system. <b>Spooling:</b> placing items in a buffer so they can be retrieved by the appropriate device (such as a printer) when needed.",
      "<b>Personal OS:</b> installed on a single PC. <b>Server OS:</b> installed on a network server and controls access to network resources; the client PCs still use a personal OS.",
      "<b>Names:</b> DOS (PC-DOS, MS-DOS; command line); Windows (Microsoft); Mac OS (Apple, based on UNIX); UNIX (1970s, midrange servers and mainframes, multiuser and multitasking); <b>Linux</b> (version of UNIX, free over the Internet, open source); NetWare (Novell, PC networks); Solaris (Sun).",
      "<b>Mobile and embedded:</b> Windows Embedded, Windows Mobile, Android (Linux-based), Palm OS, Embedded Linux, Symbian OS. <b>Large computers:</b> z/OS, OS/390 and MVS of IBM; a group of linked Linux PCs = Linux supercluster.",
      "<b>Backup:</b> a duplicate copy of data for use if the original is destroyed. <b>Compression program:</b> reduces the size of files (zip) to take less space or travel faster; the file must be unzipped. <b>Antivirus, antispyware, firewall</b> are the security programs."
     ],
     "table": [
      [
       "Memory management",
       "File management",
       "Disk management"
      ],
      [
       "Keep track of which parts of memory are used, and by whom",
       "File creation and deletion",
       "Free space management"
      ],
      [
       "Decide which processes to load when space becomes available",
       "Directory creation and deletion",
       "Storage allocation"
      ],
      [
       "Allocate and deallocate memory space as needed",
       "Support of primitives for manipulating files and directories",
       "Disk scheduling"
      ],
      [
       "",
       "File backup on stable (nonvolatile) storage media",
       ""
      ]
     ]
    },
    {
     "h": "Software ownership and the application programs (course book)",
     "pts": [
      "<b>Software license:</b> an agreement that specifies the conditions under which a buyer of the program can use it. The table gives the four kinds of ownership.",
      "<b>Installed software</b> must be installed on the PC before it can run. <b>Web-based software</b> runs directly from the Internet: free, or fee-based through an application service provider (ASP).",
      "<b>Office suite:</b> word processing, spreadsheet, database and presentation graphics software sold as one package. Microsoft Office is a software suite.",
      "<b>Editing</b> = changing the content of the document; <b>formatting</b> = changing its appearance (font size, color, margins). <b>Insertion point:</b> the current location in the document. <b>Word wrap:</b> the program moves to the next line by itself, so you do not press Enter at the end of every line.",
      "<b>Spreadsheet:</b> values and data in rows and columns. <b>Cell</b> = where a row and a column meet (B4). <b>Worksheet</b> = one spreadsheet; <b>workbook</b> = multiple worksheets in one file. A cell holds a <b>label</b> (text), a <b>constant value</b> (number), a <b>formula</b> or a <b>function</b> (named programmed formula).",
      "A formula begins with = and uses addresses: =B2+C2, <b>not</b> =600+200. <b>Relative reference</b> (B6) changes when the formula is copied; <b>absolute reference</b> ($B$6) does not. <b>What-if analysis:</b> change some numbers and see the results immediately.",
      "<b>Presentation graphic:</b> an image designed to visually enhance a presentation. <b>Transitions:</b> special effects used between slides. <b>Painting</b> programs make bit-mapped images; <b>drawing</b> programs create images with mathematical formulas. Database words are in Lecture 5."
     ],
     "table": [
      [
       "Type",
       "Copyrighted?",
       "Rule (Book, Ch. 6)"
      ],
      [
       "Commercial software",
       "Yes",
       "Developed for sale to others"
      ],
      [
       "Shareware",
       "Yes",
       "Honor system: pay for it or uninstall it after the trial period"
      ],
      [
       "Freeware",
       "Yes",
       "May be used free of charge"
      ],
      [
       "Public domain software",
       "No",
       "May be used without restriction"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Systems software vs applications software",
     "Systems software coordinates the activities of hardware and programs. Applications software helps users solve particular problems."
    ],
    [
     "The seven functions of an operating system",
     "(1) Perform common hardware functions. (2) Provide a user interface. (3) Provide hardware independence. (4) Manage system memory. (5) Manage processing. (6) Control access to system resources. (7) Manage files."
    ],
    [
     "Role of the operating system",
     "It is an interface or buffer between application software and hardware."
    ],
    [
     "API (Application Program Interface)",
     "It links application software to the operating system, and so gives hardware independence."
    ],
    [
     "Multitasking",
     "More than one program can run at a time using a single processor."
    ],
    [
     "Time-sharing",
     "Multiple users can simultaneously use the resources of a single processor."
    ],
    [
     "Scalability",
     "Easy adaptation to more users or tasks."
    ],
    [
     "The six booting steps",
     "(1) BIOS and setup program. (2) Power-on-self-test (POST). (3) The operating system loads. (4) System configuration. (5) System utilities load. (6) Users authenticated."
    ],
    [
     "BIOS (basic input/output system)",
     "The part of the system software that includes the instructions that the computer uses to accept input and output."
    ],
    [
     "POST (power-on-self-test)",
     "A series of tests conducted on the main memory (RAM), input/output devices, disk drives and the hard disk. A problem gives a beep and an error message."
    ],
    [
     "Registry",
     "A database that stores information about peripherals and software."
    ],
    [
     "Driver",
     "A utility program that makes peripheral devices function properly."
    ],
    [
     "CMOS settings (booting step 3)",
     "They determine where to look for the operating system. The BIOS then finds it and the kernel is loaded into memory."
    ],
    [
     "In-house development vs contract software",
     "In-house: software developed by an enterprise for its own use. Contract: proprietary software developed for a particular company."
    ],
    [
     "Off-the-shelf vs customized software",
     "Off-the-shelf: an existing software program. Customized: an off-the-shelf program that was modified, in-house or externally."
    ],
    [
     "Software suite",
     "A collection of programs (word processing, spreadsheet, database, graphics and others) designed to be used together, with the same commands, icons and procedures."
    ],
    [
     "Groupware",
     "Software that allows individuals to share ideas and coordinate work, thus improving group productivity."
    ],
    [
     "Language translator and its three kinds",
     "It converts the instructions written in one type of language into another type. Kinds: assembler, compiler, interpreter."
    ],
    [
     "Compiler vs interpreter (main difference)",
     "The compiler translates the whole program at once. The interpreter translates it line by line, while the program is running."
    ],
    [
     "The five generations of languages",
     "1st: machine language. 2nd: assembly (symbolic). 3rd: high level languages with a compiler. 4th: say the desired result, not how (SQL, SAS). 5th: visual or graphical interface (Visual Basic, PC COBOL, Visual C++)."
    ],
    [
     "Encapsulation, polymorphism, inheritance",
     "Encapsulation: group items into an object. Polymorphism: one procedure can work with multiple objects. Inheritance: an object in a particular class gets attributes of that class."
    ],
    [
     "Virus, e-mail virus, Trojan horse, worm",
     "Virus: attaches to real programs. E-mail virus: an attachment that mails itself to the address book. Trojan horse: claims to be one thing but does damage when run. Worm: uses networks and security holes to replicate."
    ],
    [
     "Memory management: three activities",
     "Keep track of which parts of memory are used and by whom; decide which processes to load; allocate and deallocate memory space as needed."
    ],
    [
     "Virtual memory, buffer, spooling",
     "Virtual memory: hard drive space used as additional RAM. Buffer: area that holds input and output on their way. Spooling: placing items in a buffer for a device such as a printer."
    ],
    [
     "Shareware, freeware, public domain",
     "Shareware: copyrighted, pay or uninstall after the trial. Freeware: copyrighted, free of charge. Public domain: not copyrighted, no restriction."
    ],
    [
     "Relative and absolute cell reference",
     "Relative (B6): adjusted as the formula is copied. Absolute ($B$6): not adjusted."
    ]
   ],
   "qa": [
    [
     "What are the differences between a compiler and an assembler?",
     "Both are language translators, and both produce machine language (the object program).\n(1) Source program: the compiler takes a high level language program; the assembler takes an assembly language program.\n(2) Work: the compiler translates the whole high level program at once; the assembler converts assembly instructions into machine instructions.\n(3) Generation: assemblers belong to the second generation; the compiler serves high level languages such as C++.\n(4) One high level statement usually gives many machine instructions, while one assembly instruction usually gives one. ‡",
     "Exam 2023/24"
    ],
    [
     "What is an operating system? List its functions.",
     "An operating system is a set of computer programs that controls the computer hardware; it acts as an interface or buffer between application software and hardware.\nFunctions: (1) perform common hardware functions, (2) provide a user interface, (3) provide hardware independence, (4) manage system memory, (5) manage processing, (6) control access to system resources, (7) manage files."
    ],
    [
     "Compare multitasking, time-sharing and scalability.",
     "Multitasking: more than one program can run at a time using a single processor.\nTime-sharing: multiple users can simultaneously use the resources of a single processor.\nScalability: easy adaptation to more users or tasks.\nKey words: programs, users, growth."
    ],
    [
     "Explain the six steps of starting (booting) the computer.",
     "(1) BIOS and setup program: ROM loads the BIOS into memory; the setup program holds the settings that control the hardware.\n(2) POST: the BIOS tests RAM, input/output devices, disk drives and the hard disk; a problem gives a beep and an error message.\n(3) The operating system loads: the CMOS settings say where to look, the kernel is loaded into memory and the OS takes control.\n(4) System configuration: the system is configured from the registry and drivers are loaded into memory.\n(5) System utilities load: volume control, antivirus software, PC card unplugging utility.\n(6) Users authenticated: user name and password, then the user interface starts."
    ],
    [
     "Classify application software by its source, and define each type.",
     "Two main families.\n(1) Proprietary software: a one-of-a-kind program for a specific application. It is either in-house developed (by an enterprise for its own use) or contract software (developed for a particular company).\n(2) Off-the-shelf software: an existing software program. It is either a standard package (used as it is) or a customized package (modified in-house or by contract customization)."
    ],
    [
     "Describe the five generations of programming languages with an example of each.",
     "1st: machine language, 0s and 1s.\n2nd: assembly (symbolic) languages, which need an assembler.\n3rd: high level languages that need a compiler or an interpreter, for example C or Fortran. ‡\n4th (4GLs): programs tell the CPU the desired results, not how to get them, for example SQL and SAS.\n5th (5GLs): use a visual or graphical development interface to create source language, for example Visual Basic, PC COBOL and Visual C++."
    ],
    [
     "Compare a compiler and an interpreter.",
     "Both are language translators that convert high level language into machine language.\nCompiler: translates the whole program at once (stage 1), then the CPU executes the converted program in its entirety (stage 2).\nInterpreter: translates the program line by line, while the program is running. This is the main difference."
    ],
    [
     "Differentiate between a virus, an e-mail virus, a Trojan horse and a worm.",
     "Virus: a program designed to destroy other programs; it piggybacks on real programs and reproduces by attaching to other programs.\nE-mail virus: travels as an attachment to e-mail messages and mails itself to dozens of people in the victim's address book.\nTrojan horse: a program that claims to do one thing, such as a game, but does damage when you run it.\nWorm: a small piece of software that uses computer networks and security holes to replicate itself."
    ],
    [
     "How do you know that you have a virus, and how do you avoid viruses?",
     "Signs: (1) lack of storage capability, (2) decrease in the speed of executing programs, (3) unexpected error messages, (4) halting the system.\nTips: (1) delete e-mails from unknown or suspicious sources, especially with files attached; (2) never open an attached file unless you know what it is, even if it appears to come from a friend; (3) download only from legitimate and reputable sources; (4) update your antivirus software at least every two weeks; (5) back up your files periodically."
    ],
    [
     "Mention the steps of the booting process of a computer system.",
     "1. The BIOS (basic input/output system) and setup program.\n2. The power-on-self-test (POST).\n3. The operating system loads.\n4. System configuration.\n5. System utilities load.\n6. Users authenticated.",
     "Midterm 2021/22"
    ],
    [
     "For which activities is the operating system responsible in memory, file and disk management?",
     "Memory: keep track of which parts are used and by whom; decide which processes to load; allocate and deallocate space.\nFile: create and delete files and directories; support primitives for manipulating them; back up files on stable storage media.\nDisk: free space management; storage allocation; disk scheduling."
    ]
   ],
   "quiz": [
    {
     "q": "Within the BIOS and Setup Program, the Load is used to transfer from a storage device to hardware.",
     "o": [
      [
       "True",
       "The printed sheet key says True, but the lab defines Load as a transfer from a storage device to memory, not to hardware."
      ],
      [
       "False",
       "Correct. LAB 1: Load means to transfer from a storage device to memory; ROM loads BIOS into the computer's memory. The sheet key marks True, which disagrees with the lab."
      ]
     ],
     "a": 1,
     "src": "Sheet 1"
    },
    {
     "q": "Several employees use the resources of one processor at the same moment from different terminals. Which operating system feature is this?",
     "o": [
      [
       "Multitasking",
       "Multitasking is about more than one program on a single processor; the key word in the question is several users."
      ],
      [
       "Time-sharing",
       "Correct. Time-sharing: multiple users can simultaneously use the resources of a single processor."
      ],
      [
       "Scalability",
       "Scalability is how easily the system adapts when users or tasks increase, not the sharing itself."
      ],
      [
       "Hardware independence",
       "Hardware independence comes from the API that links applications to the operating system; it is not about users."
      ]
     ],
     "a": 1
    },
    {
     "q": "You press the power button, the computer beeps and an error message appears before any operating system starts. Which booting step found the problem?",
     "o": [
      [
       "The power-on-self-test",
       "Correct. The POST checks RAM, input/output devices and disks, and produces a beep and an error message if there is a problem."
      ],
      [
       "System configuration",
       "System configuration is step 4, after the operating system has loaded; it uses the registry and loads drivers."
      ],
      [
       "System utilities load",
       "In step 5 programs such as volume control and antivirus are loaded into memory; no hardware test is done there."
      ],
      [
       "Users authentication",
       "Authentication is the last step, where a user name and a password are entered after everything has loaded."
      ]
     ],
     "a": 0
    },
    {
     "q": "In booting step 3, which settings determine where to look for the operating system?",
     "o": [
      [
       "Registry settings",
       "The registry stores information about peripherals and software and is used in step 4, after the system is found."
      ],
      [
       "Driver settings",
       "A driver makes a peripheral device function properly; it does not tell the BIOS where the system is stored."
      ],
      [
       "API settings",
       "The API links application software to the operating system while it runs; it has no part in the search for it."
      ],
      [
       "CMOS settings",
       "Correct. Settings in the CMOS (complementary metal oxide semiconductor) determine where to look for the OS."
      ]
     ],
     "a": 3
    },
    {
     "q": "What comes directly after the operating system loads in the booting process?",
     "o": [
      [
       "Power-on-self-test",
       "The POST is step 2, so it comes before the operating system loads and not after it."
      ],
      [
       "Users authenticated",
       "Authentication is step 6; system configuration and system utilities come before it."
      ],
      [
       "System configuration",
       "Correct. The order is BIOS, POST, operating system, system configuration, system utilities, users authenticated."
      ],
      [
       "System utilities load",
       "System utilities load in step 5, one step later, after the registry and drivers have been used."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which part links application software to the operating system?",
     "o": [
      [
       "The registry",
       "The registry is a database about peripherals and software; it does not connect programs to the system."
      ],
      [
       "The kernel",
       "The kernel is the core of the operating system itself, loaded in step 3; the link to programs has another name."
      ],
      [
       "The Application Program Interface",
       "Correct. Figure 4.3: the Application Program Interface (API) links application software to the operating system."
      ],
      [
       "The language translator that produces the object program",
       "A translator converts a program into machine language; it does not sit between a running program and the system."
      ]
     ],
     "a": 2
    },
    {
     "q": "The operating system acts as an interface or buffer between application software and hardware.",
     "o": [
      [
       "True",
       "Correct. This is the caption of Figure 4.2: users, application software, operating and systems software, hardware."
      ],
      [
       "False",
       "Application software does not reach the hardware directly; its requests pass through the operating system."
      ]
     ],
     "a": 0
    },
    {
     "q": "A company buys an existing accounting program and changes it to suit its needs. The result is called:",
     "o": [
      [
       "Contract software",
       "Contract software is proprietary: it is written from the start for a particular company, not an existing program that was changed."
      ],
      [
       "Customized software",
       "Correct. Customized: an off-the-shelf program that was modified or customized, in-house or externally."
      ],
      [
       "A standard package",
       "A standard package is an off-the-shelf program used as it is, without any modification for the company."
      ],
      [
       "In-house developed software",
       "In-house development means the enterprise writes the whole program itself for its own use; here the program was bought."
      ]
     ],
     "a": 1
    },
    {
     "q": "An interpreter translates the whole program at once before it runs.",
     "o": [
      [
       "True",
       "Translating the whole program at once is the main advantage of the compiler, not the way an interpreter works."
      ],
      [
       "False",
       "Correct. The interpreter translates the program line by line while the program is running; the compiler takes the whole program."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which language is an example of a fourth-generation language in the lecture?",
     "o": [
      [
       "Assembly language",
       "Assembly is the second generation: it is symbolic and needs an assembler to become machine language."
      ],
      [
       "Visual Basic",
       "The lecture puts Visual Basic with the fifth generation, together with PC COBOL and Visual C++."
      ],
      [
       "Machine language",
       "Machine language is the first generation, written in binary codes that the CPU executes directly."
      ],
      [
       "SQL",
       "Correct. 4GLs tell the CPU the desired results, not how to get them; the examples are SQL and SAS."
      ]
     ],
     "a": 3
    },
    {
     "q": "One procedure can work with multiple objects. This is the definition of:",
     "o": [
      [
       "Polymorphism",
       "Correct. Polymorphism: one procedure can work with multiple objects, as the object-oriented slide says."
      ],
      [
       "Encapsulation",
       "Encapsulation means to group items into an object, so it is about packing data and actions together."
      ],
      [
       "Inheritance",
       "Inheritance means that an object in a particular class gets the attributes of that class."
      ],
      [
       "Multitasking",
       "Multitasking is an operating system feature about running several programs, not an object-oriented idea."
      ]
     ],
     "a": 0
    },
    {
     "q": "A small program scans the network, finds a computer with a specific security hole and copies itself there. It is a:",
     "o": [
      [
       "Trojan horse",
       "A Trojan horse claims to be something useful, such as a game, and does damage when run; it does not scan networks."
      ],
      [
       "E-mail virus",
       "An e-mail virus travels as an attachment and mails itself to the address book; it does not look for security holes."
      ],
      [
       "Worm",
       "Correct. A worm uses computer networks and security holes to replicate itself."
      ],
      [
       "Driver",
       "A driver is a useful utility program that makes a peripheral device function properly; it does not copy itself."
      ]
     ],
     "a": 2
    },
    {
     "q": "You download a free game. When you run it, it deletes your files instead. What is it?",
     "o": [
      [
       "A worm",
       "A worm spreads by itself through networks and security holes; here the user ran a program that pretended to be a game."
      ],
      [
       "A Trojan horse",
       "Correct. A Trojan horse claims to do one thing (it may claim to be a game) but does damage when you run it."
      ],
      [
       "A software bug",
       "A bug is an unintended error in a program; this program was made on purpose to do damage."
      ],
      [
       "An e-mail virus",
       "An e-mail virus arrives as an attachment and mails itself to other people; nothing here was sent by e-mail."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of these is NOT in the slide list of consumer appliance operating systems?",
     "o": [
      [
       "Palm OS",
       "Palm OS is in the list; it ran on small handheld organizers, so it is a consumer appliance system. ‡"
      ],
      [
       "Pocket PC",
       "Pocket PC is in the consumer appliance list, next to Handheld PC, so it is not the exception."
      ],
      [
       "Windows CE.NET",
       "Windows CE.NET is the first name in the consumer appliance list, so it is not the exception."
      ],
      [
       "z/OS",
       "Correct. IBM's z/OS is in the enterprise list, with OS/390, MPE/iX and Linux."
      ]
     ],
     "a": 3
    },
    {
     "q": "Software that allows individuals to share ideas and coordinate work, thus improving group productivity, is called:",
     "o": [
      [
       "Groupware",
       "Correct. This is the definition of groupware in the workgroup application software slide."
      ],
      [
       "Spreadsheet software",
       "A spreadsheet is personal application software used when calculations are required."
      ],
      [
       "Utility programs",
       "Utility programs serve the computer itself, for example data compression or virus detection."
      ],
      [
       "Proprietary software",
       "Proprietary software is a one-of-a-kind program for a specific application, whatever that application does."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which input does an assembler take, and which output does it give?",
     "o": [
      [
       "High level language in, assembly out",
       "A high level source goes to a compiler or an interpreter, and the output in the lecture is machine language."
      ],
      [
       "Machine language in, assembly out",
       "This is the reverse direction; machine language is the object program, so it is the output of the translator."
      ],
      [
       "Assembly in, machine language out",
       "Correct. The assembly program is the source program and the machine language program is the object program."
      ],
      [
       "High level language in, machine language out",
       "That is the work of the compiler (whole program at once) or the interpreter (line by line)."
      ]
     ],
     "a": 2
    },
    {
     "q": "An e-mail virus replicates itself by automatically mailing itself to people in the victim's e-mail address book.",
     "o": [
      [
       "True",
       "Correct. It travels as an attachment and mails itself to dozens of people in the victim's address book."
      ],
      [
       "False",
       "The statement is the slide's own description; the kind that needs security holes in a network instead is the worm."
      ]
     ],
     "a": 0
    },
    {
     "q": "Software that archives the contents of a database by copying data from disk to tape is an example of:",
     "o": [
      [
       "A personal utility program",
       "The personal column has data compression, a screen saver and virus detection, not database archiving."
      ],
      [
       "A workgroup utility program",
       "The workgroup column has activity reports, controlled shutdown on power loss and reports of failed log-on attempts."
      ],
      [
       "A software suite",
       "A suite is a collection of application programs such as a word processor and a spreadsheet designed to work together."
      ],
      [
       "An enterprise utility program",
       "Correct. Table 4.3 puts it in the enterprise column, with file comparison and job status reports."
      ]
     ],
     "a": 3
    },
    {
     "q": "Mobile devices, such as portable digital media players and mobile phones, typically require an operating system.",
     "o": [
      [
       "True",
       "Correct. There are mobile and embedded operating systems made for them, such as Windows Mobile, Android and Symbian OS."
      ],
      [
       "False",
       "Every one of these devices runs a mobile or embedded operating system, so False is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26 · Book, Ch. 5 exercises"
    },
    {
     "q": "Windows Explorer is an operating system designed for mobile phones.",
     "o": [
      [
       "True",
       "The name is a trap: Windows Mobile is the operating system for phones, and Explorer manages files."
      ],
      [
       "False",
       "Correct. Windows Explorer is a file management program inside Windows; the system for phones is Windows Mobile."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 5 exercises"
    },
    {
     "q": "Windows Mobile is a versatile operating system designed to be used on mainframes, servers, personal computers, and mobile phones.",
     "o": [
      [
       "True",
       "A system that runs on everything from phones to mainframes would be Linux; Windows Mobile is for mobile devices."
      ],
      [
       "False",
       "Correct. Windows Mobile is designed for handheld PCs, smart phones and other mobile devices only."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 5 exercises"
    },
    {
     "q": "A memory-management technique that uses hard drive space as additional RAM is ………….",
     "o": [
      [
       "spooling",
       "Spooling places items in a buffer so that a device such as a printer can retrieve them when needed."
      ],
      [
       "cache memory",
       "Cache is very fast memory on or near the CPU, not a part of the hard drive."
      ],
      [
       "a backup",
       "A backup is a duplicate copy of data for use if the original is destroyed."
      ],
      [
       "virtual memory",
       "Correct. Part of the hard drive is used as if it were more RAM."
      ]
     ],
     "a": 3,
     "src": "Book, Ch. 5 exercises"
    },
    {
     "q": "Changing the font size in a document is an example of a formatting operation.",
     "o": [
      [
       "True",
       "Correct. Formatting changes the appearance of the document: font, size, color, spacing, margins."
      ],
      [
       "False",
       "Changing the content would be editing; font size changes only the appearance."
      ]
     ],
     "a": 0,
     "src": "Book, Ch. 6 exercises"
    },
    {
     "q": "In a word processing document, the Enter key is always pressed at the end of each screen line to move down to the next line.",
     "o": [
      [
       "True",
       "The word \"always\" is wrong, because word wrap moves to the next line without Enter."
      ],
      [
       "False",
       "Correct. Word wrap returns the insertion point to the next line automatically; Enter is for a new paragraph."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 6 exercises"
    },
    {
     "q": "The formula =A2+B2 located in cell C2 would multiply the two cells to the left of cell C2.",
     "o": [
      [
       "True",
       "The addresses are right (A2 and B2 are to the left of C2), but the sign adds and does not multiply."
      ],
      [
       "False",
       "Correct. The + sign adds the two cells; a multiplication is written =A2*B2."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 6 exercises"
    },
    {
     "q": "Copyrighted software that is distributed on the honor system, where consumers should either pay for it or uninstall it after the trial period, is ………….",
     "o": [
      [
       "freeware",
       "Freeware is copyrighted too, but it may be used free of charge with no payment after a trial."
      ],
      [
       "shareware",
       "Correct. The words \"honor system\" and \"trial period\" are its definition."
      ],
      [
       "public domain software",
       "Public domain software is not copyrighted at all and may be used without restriction."
      ],
      [
       "commercial software",
       "Commercial software is developed for sale; you pay before you use it."
      ]
     ],
     "a": 1,
     "src": "Book, Ch. 6 exercises"
    },
    {
     "q": "The programmer needs ................ To translate the programs into machine language.",
     "o": [
      [
       "the BIOS",
       "The BIOS holds the start-up instructions for accepting input and output; it does not do this job (L7, Booting step 1)."
      ],
      [
       "an operating system",
       "An operating system controls and manages the hardware and the running programs; that is a different job (L7, Operating systems)."
      ],
      [
       "a utility program",
       "A utility program does a support job such as compressing files or detecting viruses, not this one (L7, Utility programs)."
      ],
      [
       "a compiler",
       "Correct. A compiler is a language translator that converts a high level language program into machine language (L7, Compiler)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "......... is a utility program that makes peripheral devices function properly.",
     "o": [
      [
       "Driver",
       "Correct. Driver: a utility program that makes peripheral devices function properly. This is the exact sentence of the lab (L7, Booting step 4, System configuration)."
      ],
      [
       "File management",
       "File management is the job of organising files (create, copy, move, delete); it does not match the description."
      ],
      [
       "Search program",
       "A search program only finds files on the storage devices; it does not run any peripheral."
      ],
      [
       "Anti virus",
       "Antivirus software detects and removes viruses; it is a utility with a different job (L7, Utility programs)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "......... is a database that stores information about peripherals and software.",
     "o": [
      [
       "Registry",
       "Correct. Registry: a database that stores information about peripherals and software (L7, Booting step 4, System configuration). \"Cash\" is the paper's spelling of cache."
      ],
      [
       "Cash Memory",
       "Cache is a very fast memory on or close to the CPU, so it does not fit the description (L2, Sheet 4)."
      ],
      [
       "Driver",
       "A driver is a utility program that makes a peripheral device function properly, which is not what is described (L7, Booting step 4)."
      ],
      [
       "Peripheral",
       "A peripheral is a device connected to the computer, so it is hardware and not a database (L7, Booting step 4)."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "............ is the part of the system software that includes the instructions that the computer uses to accept input and output.",
     "o": [
      [
       "Operating system",
       "The operating system is loaded later, in booting step 3; the BIOS runs first and looks for it (L7, Booting)."
      ],
      [
       "Access",
       "Access is a Microsoft database program, which is application software (L7, Personal application software)."
      ],
      [
       "BIOS",
       "Correct. BIOS (basic input/output system): the part of the system software that includes the instructions that the computer uses to accept input and output (L7, Booting step 1)."
      ],
      [
       "Excel",
       "Excel is a spreadsheet program, which is application software (L7, Personal application software)."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "The ability of an operating system to work with more than one program (task) at one time is called:",
     "o": [
      [
       "Multithreading",
       "Multithreading runs several threads of one program, not several separate programs."
      ],
      [
       "Co processing",
       "Co-processing gives special work to an extra helper processor; it is not about running several programs."
      ],
      [
       "Multiprocessing",
       "Correct. The sentence is the book's definition of multitasking, word for word (Book, Ch. 5), and the paper does not offer it. Multiprocessing is the closest: \"multiple jobs at one time\", while the others are about one program or one job. No official key exists."
      ],
      [
       "Parallel processing",
       "Parallel processing splits one job over several processors to finish it faster."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "All of the following are functions of Operating Systems except ..................",
     "o": [
      [
       "File management",
       "Managing files is in the list of operating system functions, so it is not the exception (L7, Operating systems)."
      ],
      [
       "Removing viruses",
       "Correct. Virus detection is a utility program (L7, Utility programs). The operating system list has: hardware functions, user interface, hardware independence, memory, processing, access to resources, files (L7, Operating systems)."
      ],
      [
       "Security",
       "Security is an operating system function: it controls access to system resources with logins and passwords (L7, Access to system resources)."
      ],
      [
       "Interfacing with users",
       "Providing a user interface is in the list of operating system functions, so it is not the exception (L7, Operating systems)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Operating System responsible for the following activities in connection with disk management except one which is:",
     "o": [
      [
       "backup files on stable storage media",
       "Correct. Disk management means free space management, storage allocation and disk scheduling. Backing up files on stable storage media belongs to file management, so it is the exception. (Book, Ch. 5)"
      ],
      [
       "Free space management",
       "Keeping track of the free blocks of the disk is one of the three disk management activities."
      ],
      [
       "Storage allocation",
       "Deciding which disk blocks each file gets is one of the three disk management activities."
      ],
      [
       "Disk scheduling",
       "Ordering the read and write requests to the disk is one of the three disk management activities."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "................ is a collection of programs that manage and coordinate the activities in computer system.",
     "o": [
      [
       "Device Driver",
       "A driver is a utility program that makes a peripheral device function properly, which is not what is described (L7, Booting step 4)."
      ],
      [
       "Application Program",
       "An application program solves a particular problem for the user; it does not manage the system (L7, Overview of software)."
      ],
      [
       "Operating System",
       "Correct. Systems software coordinates the activities of hardware and programs, and the operating system is the set of computer programs that controls the computer hardware (L7, Overview and Summary)."
      ],
      [
       "Utility Program",
       "A utility program does a support job such as compressing files or detecting viruses, not this one (L7, Utility programs)."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "If you want to remove a program from your hard drive without leaving bits or pieces behind, you will use:",
     "o": [
      [
       "Uninstall utility",
       "Correct. An uninstall utility removes the program together with the related files and settings it left on the drive, so nothing stays behind. (Book, Ch. 5)"
      ],
      [
       "File management program",
       "A file management program only copies, moves or deletes files, so parts of the program can stay behind."
      ],
      [
       "Disk management program",
       "A disk management program looks after the drive, for example checking or optimizing it; it does not remove one program."
      ],
      [
       "Both b) and c)",
       "Neither the file management nor the disk management program removes all the traces, so both together is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "A computer can run without an operating system if it has good application software",
     "o": [
      [
       "True",
       "However good the application is, it depends on the operating system to use the hardware (L2, Dependency row)."
      ],
      [
       "False",
       "Correct. Application software cannot run without the presence of the system software (L2, Application vs system software table)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "Most operating systems today use a command line interface.",
     "o": [
      [
       "True",
       "A command line interface, where you type commands, was the normal way in old systems such as DOS, not in most systems today."
      ],
      [
       "False",
       "Correct. The two interface kinds are command-based and graphical (L7, User interface), and most operating systems today, such as Windows, use a graphical user interface (GUI). (Book, Ch. 5)"
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2022/23"
    },
    {
     "q": "What is the primary purpose of an operating system?",
     "o": [
      [
       "To perform arithmetic operations",
       "Arithmetic operations are performed by the ALU inside the CPU, which is hardware (L2, ALU)."
      ],
      [
       "To store data",
       "Storing data is the job of memory and storage devices; the operating system only organises the files (L2, Secondary memory)."
      ],
      [
       "To manage hardware and software resources",
       "Correct. The operating system performs hardware functions and manages memory, processing, files and access to system resources (L7, Operating systems)."
      ],
      [
       "To connect to the internet",
       "Connecting to the internet is one possible use, not the main purpose, and a computer works without it (L7, Operating systems)."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "What is the function of an interpreter in programming?",
     "o": [
      [
       "To execute code line by line",
       "Correct. The interpreter translates the program line by line while the program is running, and this is the main difference between it and the compiler (L7, Interpreter). Choice C is also a true sentence in the slide, but it describes the compiler too, so A is the better answer."
      ],
      [
       "To debug programs",
       "Finding and fixing errors is debugging, which the programmer does with a debugger tool. ‡"
      ],
      [
       "To translate source code into machine code",
       "True for every translator (compiler, interpreter, assembler), so it does not say what is special about the interpreter (L7, Translator)."
      ],
      [
       "To manage memory",
       "Managing the system memory is a function of the operating system (L7, Operating systems)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which of the following manages file creation and deletion?",
     "o": [
      [
       "Utility programs",
       "A utility program does a support job such as compressing files or detecting viruses, not this one (L7, Utility programs)."
      ],
      [
       "Operating system",
       "Correct. \"Manage files\" is one of the listed functions of the operating system (L7, Operating systems)."
      ],
      [
       "Antivirus software",
       "Antivirus software detects and removes viruses; it is a utility with a different job (L7, Utility programs)."
      ],
      [
       "Firewall",
       "A firewall blocks unauthorized access to the system; it does not create or delete files."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "What is the purpose of a firewall in an operating system?",
     "o": [
      [
       "Increase storage capacity",
       "Storage capacity grows only by adding storage devices or freeing space, not by a security program. ‡"
      ],
      [
       "Prevent unauthorized access to the system",
       "Correct. The book: \"Firewalls can protect against someone accessing your PC via the Internet\", and many operating systems include one (Book, Ch. 5). Protection against unauthorized access is an operating system duty (L7, Access to system resources)."
      ],
      [
       "Compress files for storage",
       "Compressing data so that it takes less disk space is the job of a utility program (L7, Utility programs)."
      ],
      [
       "Restore the system to a previous configuration",
       "Going back to an earlier configuration is the job of a system restore utility."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Operating systems manage memory by assigning absolute addresses to programs.",
     "o": [
      [
       "True",
       "Correct. The course book says it under main-memory management: \"For program to be executed it must be mapped to absolute addresses and loaded into memory\" (Book, Ch. 5), and memory management is a duty of the operating system. The program is written with logical addresses and gets the absolute ones when it is loaded or run ‡. No official key exists."
      ],
      [
       "False",
       "False would fit only if the sentence said that the programmer fixes the absolute addresses in advance ‡; the book maps the program to absolute addresses when it is loaded."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Utility programs are part of the operating system's core.",
     "o": [
      [
       "True",
       "Utilities such as compression and virus detection are added around the system, not inside its core (L7, Utility programs)."
      ],
      [
       "False",
       "Correct. The core of the operating system is the kernel (L7, Booting step 3). Utilities are separate support programs, loaded after it in booting step 5 (L7, Booting step 5)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "More than one program can run at a time using a single processor",
     "o": [
      [
       "Multitasking",
       "Correct. Multitasking: more than one program can run at a time using a single processor. This is the exact sentence of the slide (L7, Processing tasks)."
      ],
      [
       "Time-sharing",
       "Time-sharing is about users: multiple users simultaneously use the resources of a single processor (L7, Processing tasks)."
      ],
      [
       "Scalability",
       "Scalability means easy adaptation to more users or tasks (L7, Processing tasks)."
      ],
      [
       "Parallel processing",
       "Parallel processing splits one job over several processors to finish it faster."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Spreadsheet represents",
     "o": [
      [
       "Application Software",
       "Correct. A spreadsheet such as Excel is personal application software (L7, Personal application software; L2, Application software)."
      ],
      [
       "System Software",
       "System software controls and manages the hardware itself, such as Windows (L2, System software)."
      ],
      [
       "Instruction",
       "An instruction is one single command inside a program, not a whole type of software (L1, Computer basics)."
      ],
      [
       "Data",
       "Data are raw, unorganized facts; they do not perform any task themselves (L1, Data and information)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Used to convert the instructions written in one type of language into another type.",
     "o": [
      [
       "Compiler",
       "A compiler is only one kind of translator: from high level language to machine language (L7, Compiler)."
      ],
      [
       "Translator",
       "Correct. Language translators are used to convert the instructions written in one type of language into another type (L7, Translator). The other three are its kinds, so the general name is right."
      ],
      [
       "Interpreter",
       "An interpreter is only one kind of translator, the one that works line by line (L7, Interpreter)."
      ],
      [
       "Assembler",
       "An assembler is only one kind of translator: from assembly language to machine language (L7, Assembler)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "Helps users solve particular problems",
     "o": [
      [
       "Application Software",
       "Correct. Applications software: helps users solve particular problems (L7, Overview of software). The paper gives only three choices here."
      ],
      [
       "System Software",
       "Systems software coordinates the activities of hardware and programs (L7, Overview of software)."
      ],
      [
       "Utility Software",
       "Utility software serves the computer itself, such as compression or virus detection (L7, Utility programs)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24"
    },
    {
     "q": "Proprietary software developed for a particular company",
     "o": [
      [
       "In-house Development",
       "In-house development is software developed by an enterprise for its own use (L7, Proprietary application software)."
      ],
      [
       "Contract SW",
       "Correct. Contract software: proprietary software developed for a particular company (L7, Proprietary application software)."
      ],
      [
       "Proprietary SW",
       "Proprietary is the general family, a one-of-a-kind program; the sentence describes one of its two kinds (L7, Types of application software)."
      ],
      [
       "public SW",
       "Public software is not one of the types in the lecture, and it would be open to everyone, not to one company (L7, Sources of software)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    },
    {
     "q": "All of the followings are functions of Operating Systems except ..................",
     "o": [
      [
       "File management",
       "Managing files is in the list of operating system functions, so it is not the exception (L7, Operating systems)."
      ],
      [
       "Removing viruses",
       "Correct. Virus detection is a utility program (L7, Utility programs). The operating system list has: hardware functions, user interface, hardware independence, memory, processing, access to resources, files (L7, Operating systems)."
      ],
      [
       "Security",
       "Security is an operating system function: it controls access to system resources with logins and passwords (L7, Access to system resources)."
      ],
      [
       "Interfacing with users",
       "Providing a user interface is in the list of operating system functions, so it is not the exception (L7, Operating systems)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "If you want to remove a program from your hard drive without leaving bits or pieces behind, you will use:",
     "o": [
      [
       "Uninstall the utility",
       "Correct. An uninstall utility removes the program together with the related files and settings it left on the drive, so nothing stays behind. (Book, Ch. 5)"
      ],
      [
       "File management program",
       "A file management program only copies, moves or deletes files, so parts of the program can stay behind."
      ],
      [
       "Disk management program",
       "A disk management program looks after the drive, for example checking or optimizing it; it does not remove one program."
      ],
      [
       "Both b) and c)",
       "Neither the file management nor the disk management program removes all the traces, so both together is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "The programmer needs ................ to translate the programs into machine language.",
     "o": [
      [
       "a compiler",
       "True, but not complete: an interpreter also converts high level language into machine code (L7, Interpreter)."
      ],
      [
       "an Interpreter",
       "True, but not complete: a compiler also converts high level language into machine language (L7, Compiler)."
      ],
      [
       "either a or b",
       "Correct. Both the compiler and the interpreter are language translators into machine language: the first translates the whole program at once, the second line by line (L7, Translator)."
      ],
      [
       "the BIOS",
       "The BIOS holds the start-up instructions for accepting input and output; it does not do this job (L7, Booting step 1)."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23"
    },
    {
     "q": "Compiler translates C++ source code to machine code",
     "o": [
      [
       "True",
       "Correct. C++ is a high level language, and a compiler converts a high level language program (source) into machine language (object program) (L7, Compiler)."
      ],
      [
       "False",
       "Assembly language would need an assembler, but C++ is a high level language, so the compiler is right (L7, Assembler)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 8,
   "title": "Algorithms, Pseudocode and Flowcharts",
   "notes": [
    {
     "h": "Algorithm: definition, examples and properties",
     "pts": [
      "An <b>algorithm</b> is a <b>sequential solution of any problem</b>. It is <b>written in human understandable form</b> and <b>requires a clear understanding of the problem</b>.",
      "It is named after the Persian mathematician <b>Mohammad Al-Khwarizmi</b>.",
      "Sheet 3 says the same in other words: an algorithm is <b>step by step instructions used to solve a problem</b>.",
      "<b>Lecture example 1, sum of two numbers</b> (the slide's words):<pre>Step 1: Start\nStep 2: Enter two numbers in a and b\nStep 3: Add a and b and store in c\nStep 4: Display c\nStep 5: End</pre>",
      "<b>Lecture example 2, is the input number even or odd</b> (the slide's words):<pre>Step 1: Start\nStep 2: Enter a number in a\nStep 3: Check if it is even or odd\nStep 4: If even print \"even\"\n        (a mod 2 = 0)\nStep 5: Else print \"odd\"\nStep 6: End</pre><b>a mod 2</b> is the remainder of dividing a by 2.",
      "<b>Properties of an algorithm</b> (6): (1) <b>Finiteness</b> (2) <b>Properly defined</b> (3) <b>Input</b> (4) <b>Output</b> (5) <b>Effectiveness</b> (6) <b>Independent to any other programming language</b>.",
      "What they mean ‡: finiteness = it stops after a limited number of steps; properly defined = every step is clear and has one meaning; input and output = it takes data and gives a result; effectiveness = every step can really be done; independent = the same algorithm can be coded in C, Python or any other language."
     ]
    },
    {
     "h": "Programming steps and the two phases of a programming task",
     "pts": [
      "A typical programming task can be divided into <b>two phases</b>: the <b>problem solving phase</b> and the <b>implementation phase</b>.",
      "<b>Problem solving phase:</b> produce an <b>ordered sequence of steps</b> that describe the solution of the problem. This sequence of steps is called an <b>algorithm</b>.",
      "<b>Implementation phase:</b> implement the program in some <b>programming language</b>.",
      "<b>Steps in problem solving:</b> first produce a <b>general algorithm</b> (one can use pseudo code). Then <b>refine</b> it successively to get a <b>step by step detailed algorithm</b> that is very close to a computer language.",
      "<b>Programming steps</b> (LAB 1 figure, a cycle of 7): (1) Understand the problem (2) Plan the logic (3) Write the program (4) Translate the program into machine language (5) Test the program (6) Put the program into production (7) Maintaining the program. After maintaining, the arrow goes back to understanding the problem.",
      "<b>Plan the logic:</b> plans the solution by using <b>logic tools: flowcharts and pseudocode</b> (language syntax is not a concern).",
      "<b>From algorithm to code.</b> Lecture 8 shows the sum of two numbers three ways: algorithm, flowchart, then a C program (in the box above). For the inputs 5 and 6 the screen shows <b>Displayed c: 11</b>. When an algorithm is written in a programming language it becomes a <b>program</b>.",
      "The code is the slide's, except that it writes only <code>main()</code> and also uses <code>conio.h</code> and <code>getch();</code>, which belong to old compilers and only keep the window open ‡."
     ],
     "code": "#include <stdio.h>\nint main()\n{\n  int a, b, c;\n  printf(\"Enter numbers in a and b: \");\n  scanf(\"%d%d\", &a, &b);\n  c = a + b;\n  printf(\"Displayed c: %d\", c);\n}",
     "fig": [
      "ic-three-forms"
     ],
     "figAt": {
      "ic-three-forms": 6
     },
     "figH": {
      "ic-three-forms": "One problem, three forms: run them together"
     }
    },
    {
     "h": "Pseudocode, and input, process, output",
     "pts": [
      "<b>Pseudocode</b> is an <b>artificial and informal language that helps programmers develop algorithms</b>. It is very similar to everyday English.",
      "LAB 1: <b>pseudocode</b> (pronounced sue-doe-code) is an <b>English-like representation used by programmers to plan the logical steps for solving a programming problem</b>.",
      "Its benefits: it helps organize thoughts and plan programs effectively before actual coding begins. Its structure: simple English-like statements that describe program flow and logic, without specific syntax.",
      "<b>Flowchart or pseudocode?</b> A flowchart is a <b>schematic</b> description of an algorithm (a drawing), while pseudocode is a <b>textual</b> description of an algorithm.",
      "The slides write storing a value with an arrow: <span class=\"ltr\">GRADE ← (M1+M2+M3+M4)/4</span>. The lab writes = instead. Both mean: calculate the right side, then store it in the variable on the left. We use = here.",
      "The words we need: <b>Input</b> (or Read) gets values from the user, <b>Print</b> (or Output, Display) shows a result, <b>If ... then ... Else ... Endif</b> chooses, <b>While ... do ... End while</b> repeats.",
      "Before writing anything, find the <b>input(s)</b>, the <b>process(es)</b> and the <b>output(s)</b>. Example, area of a rectangle: input = width W and length L; process = A = L * W; output = A. \"Prompt for\" in a question means: print a message that asks the user, then input the value.",
      "Every algorithm is built from <b>three control structures</b> (table): <b>sequence, selection, repetition</b> (Book, Ch. 8). The printed staff solution of Sheet 3 marks \"Input, output, process\" for this question; the book lists those three as the components of the reasoning phase, not as the constructs. The answer stays sequence, selection, repetition."
     ],
     "table": [
      [
       "Construct",
       "Meaning",
       "In a flowchart"
      ],
      [
       "Sequence",
       "Steps one after the other",
       "Symbols joined by flow lines, top to bottom"
      ],
      [
       "Selection",
       "Choose one of two paths (IF)",
       "A diamond with Yes and No"
      ],
      [
       "Repetition",
       "Repeat steps (loop)",
       "A diamond and an arrow that goes back up"
      ]
     ],
     "fig": [
      "ic-constructs"
     ],
     "figAt": {
      "ic-constructs": 7
     },
     "figH": {
      "ic-constructs": "Three constructs, three drawings"
     }
    },
    {
     "h": "Flowchart: definition, merits and demerits",
     "pts": [
      "A <b>flowchart</b> is the <b>diagrammatic representation of an algorithm</b>. It is an important programming tool: solving a problem using figures, with <b>different figures having different functions</b>.",
      "LAB 1: a flowchart is the graphical representation of an algorithm with the help of different symbols, shapes and arrows.",
      "<b>Dictionary definition:</b> a schematic representation of a sequence of operations, as in a manufacturing process or computer program.",
      "<b>Technical definition:</b> a graphical representation of the sequence of operations in an <b>information system or program</b>. Different symbols are used to draw each type of flowchart.",
      "<b>Two types:</b> <b>information system flowcharts</b> show how data flows from source documents through the computer to final distribution to users. <b>Program flowcharts</b> show the sequence of instructions in a single program or subroutine.",
      "A flowchart <b>shows the logic of an algorithm</b> and <b>emphasizes individual steps and their interconnections</b>, e.g. control flow from one action to the next.",
      "<b>Merits (advantages)</b>, 6: (1) Easy to explain program logic (2) Makes coding effective and faster (3) Effective communication (4) Different symbols used (5) Serve as documentation (6) Easy to detect, locate and remove bugs in a program.",
      "<b>Demerits (disadvantages)</b>, 4: (1) Time consuming and monotonous job (2) Difficult to maintain (3) Occupies space while documentation (4) Translation to computer program is difficult."
     ]
    },
    {
     "h": "Flowchart symbols",
     "pts": [
      "The table joins the lists of Lecture 8, Lecture 9 and LAB 1. The last column is how we type each symbol in the drawings of this lecture; <b>in the exam draw the real shape</b>.",
      "<b>Output symbol:</b> Lecture 9 uses the parallelogram for input only and a <b>hybrid</b> shape (pointed on the left, round on the right) for output. Lecture 8, LAB 1 and Sheet 3 use the <b>parallelogram for both input and output</b>. We use the parallelogram for both.",
      "A <b>diamond</b> has one line in and <b>two lines out</b>. Always write Yes and No (or Y and N) on them. The program continues along <b>one</b> of the two routes.",
      "A flowchart is drawn from the <b>top to the bottom</b> of the page, and the symbols are connected with <b>arrows</b> (flow lines).",
      "LAB 1 also shows a general flowchart: Start, Input, Process Input, then the decision \"Processed?\". Yes goes to End; No goes to a <b>Manual Input</b> shape and an arrow returns to the decision. This is a loop."
     ],
     "table": [
      [
       "Symbol",
       "Function",
       "Description",
       "Typed here"
      ],
      [
       "Oval",
       "Start / End",
       "Denotes the beginning or end of the program",
       "( Start )"
      ],
      [
       "Parallelogram",
       "Input / output",
       "Input and output operations",
       "/ Input N /"
      ],
      [
       "Rectangle",
       "Processing operation",
       "A process to be carried out, e.g. addition, subtraction, division: editing and calculation of data",
       "[ C = a + b ]"
      ],
      [
       "Diamond",
       "Decision",
       "Check a logical condition; continue along one of two routes (IF/THEN/ELSE)",
       "&lt; A &gt; B ? &gt;"
      ],
      [
       "Circle",
       "Connector",
       "Indicates logical flow from one page to another",
       "(not needed)"
      ],
      [
       "Arrow / flow line",
       "Direction of logic",
       "Direction of flow of logic in the program",
       "| and lines"
      ],
      [
       "Hybrid",
       "Output (Lecture 9)",
       "Denotes an output operation",
       "/ Print C /"
      ],
      [
       "Open box with dashed line",
       "Comment",
       "Indicates any comments for explanatory notes",
       "(beside a step)"
      ]
     ],
     "fig": [
      "ic-symbols"
     ],
     "figAt": {
      "ic-symbols": 0
     },
     "figH": {
      "ic-symbols": "The real shapes: tap each one"
     }
    },
    {
     "h": "Sequence: the lecture and lab examples",
     "pts": [
      "In a <b>sequence</b> the steps run one after the other: input, calculate, print. Every algorithm below was run by a program with the test values shown.",
      "<b>Sum of two numbers</b> (Lecture 8 example 1, LAB 1 example 1).<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter two numbers\"\nStep 3: Input a, b\nStep 4: c = a + b\nStep 5: Print c\nStep 6: End</pre><b>Flowchart</b><pre>          ( Start )\n              |\n/ Print \"Enter two numbers\" /\n              |\n       / Input a, b /\n              |\n        [ c = a + b ]\n              |\n         / Print c /\n              |\n           ( End )</pre><b>Test:</b> 5, 6 gives <b>11</b>. On the slide a comment symbol beside the input says \"User can enter any two numbers\".",
      "<b>Feet to centimetres</b> (Lecture 9 example 2). Convert the length in feet (Lft) to centimetres (Lcm) by multiplying Lft with 30.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input Lft\nStep 3: Lcm = Lft * 30\nStep 4: Print Lcm\nStep 5: End</pre><b>Flowchart</b><pre>     ( Start )\n         |\n   / Input Lft /\n         |\n[ Lcm = Lft * 30 ]\n         |\n   / Print Lcm /\n         |\n      ( End )</pre><b>Test:</b> 6 gives <b>180</b>. The slide uses 30; the exact value is 1 foot = 30.48 cm ‡.",
      "<b>Area of a rectangle</b> (Lecture 9 example 3, LAB 1 example 3). Read the two sides W and L and calculate the area.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input W, L\nStep 3: A = L * W\nStep 4: Print A\nStep 5: End</pre><b>Flowchart</b><pre>   ( Start )\n       |\n/ Input W, L /\n       |\n [ A = L * W ]\n       |\n  / Print A /\n       |\n    ( End )</pre><b>Test:</b> 4, 7 gives <b>28</b>.",
      "<b>Roots of a quadratic equation</b> (Lecture 9 example 4). For <span class=\"ltr\">ax² + bx + c = 0</span>: d = sqrt(b² - 4ac), x1 = (-b + d)/2a and x2 = (-b - d)/2a.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input a, b, c\nStep 3: d = sqrt(b*b - 4*a*c)\nStep 4: x1 = (-b + d) / (2*a)\nStep 5: x2 = (-b - d) / (2*a)\nStep 6: Print x1, x2\nStep 7: End</pre><b>Flowchart</b><pre>        ( Start )\n            |\n    / Input a, b, c /\n            |\n[ d = sqrt(b*b - 4*a*c) ]\n            |\n[ x1 = (-b + d) / (2*a) ]\n            |\n[ x2 = (-b - d) / (2*a) ]\n            |\n    / Print x1, x2 /\n            |\n         ( End )</pre><b>Test:</b> 1, 5, 6 gives <b>-2 -3</b>; 1, -3, 2 gives <b>2 1</b>. With 1, 5, 6: d = sqrt(25 - 24) = 1, so x1 = -4/2 = -2 and x2 = -6/2 = -3. The method needs a ≠ 0 and b² - 4ac not negative; the slide does not check this ‡.",
      "<b>Average of three numbers</b> (LAB 1 example 2).<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input N1, N2, N3\nStep 3: Avg = (N1 + N2 + N3) / 3\nStep 4: Print Avg\nStep 5: End</pre><b>Flowchart</b><pre>          ( Start )\n              |\n    / Input N1, N2, N3 /\n              |\n[ Avg = (N1 + N2 + N3) / 3 ]\n              |\n        / Print Avg /\n              |\n           ( End )</pre><b>Test:</b> 10, 20, 60 gives <b>30</b>. The parentheses are necessary: without them only N3 is divided by 3.",
      "<b>Store the negative value of a number</b> (LAB 1 example 6). Read a number and store its negative value in another variable.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input num1\nStep 3: num2 = -num1\nStep 4: Print num2\nStep 5: End</pre><b>Flowchart</b><pre>    ( Start )\n        |\n / Input num1 /\n        |\n[ num2 = -num1 ]\n        |\n / Print num2 /\n        |\n     ( End )</pre><b>Test:</b> 7 gives <b>-7</b>; -4 gives <b>4</b>."
     ],
     "fig": [
      "ic-run-lecture"
     ],
     "figAt": {
      "ic-run-lecture": 0
     },
     "figH": {
      "ic-run-lecture": "Draw it and run it: the lecture and lab examples"
     }
    },
    {
     "h": "Sequence: Sheet 3 problems solved",
     "pts": [
      "<b>Sheet 3, Q2.1.</b> Convert an entered distance from kilometers to miles, where one mile = 1.5 kilometers. Display the result.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter distance in km\"\nStep 3: Input Km\nStep 4: Mile = Km / 1.5\nStep 5: Print Mile\nStep 6: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n/ Print \"Enter distance in km\" /\n                |\n          / Input Km /\n                |\n       [ Mile = Km / 1.5 ]\n                |\n         / Print Mile /\n                |\n             ( End )</pre><b>Test:</b> 15 gives <b>10</b>. 1 mile = 1.5 km, so we <b>divide</b>. The circulated solution multiplies (Mile = 1.5 * Kilometers), which would turn 15 km into 22.5 miles: wrong ‡. (A real mile is about 1.609 km ‡; use the number the question gives.)",
      "<b>Sheet 3, Q2.2.</b> Input the base and the height of a triangle and output its area: area = 0.5 × base × height.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter base and height\"\nStep 3: Input Base, Height\nStep 4: Area = 0.5 * Base * Height\nStep 5: Print Area\nStep 6: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n/ Print \"Enter base and height\" /\n                |\n     / Input Base, Height /\n                |\n [ Area = 0.5 * Base * Height ]\n                |\n         / Print Area /\n                |\n             ( End )</pre><b>Test:</b> 6, 5 gives <b>15</b>.",
      "<b>Sheet 3, Q2.3.</b> Input the length and the width of a rectangle; output the area and the perimeter: perimeter = 2 × (length + width), area = length × width.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter length and width\"\nStep 3: Input Length, Width\nStep 4: Area = Length * Width\nStep 5: Perim = 2 * (Length + Width)\nStep 6: Print Area, Perim\nStep 7: End</pre><b>Flowchart</b><pre>             ( Start )\n                 |\n/ Print \"Enter length and width\" /\n                 |\n      / Input Length, Width /\n                 |\n     [ Area = Length * Width ]\n                 |\n [ Perim = 2 * (Length + Width) ]\n                 |\n       / Print Area, Perim /\n                 |\n              ( End )</pre><b>Test:</b> 6, 4 gives <b>24 20</b>.",
      "<b>Sheet 3, Q2.4.</b> Take a depth in kilometers inside the earth; print the temperature there in Celsius and Fahrenheit: Celsius = 10 (depth) + 20, Fahrenheit = 1.8 (Celsius) + 32.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter depth in km\"\nStep 3: Input Depth\nStep 4: C = 10 * Depth + 20\nStep 5: F = 1.8 * C + 32\nStep 6: Print C, F\nStep 7: End</pre><b>Flowchart</b><pre>          ( Start )\n              |\n/ Print \"Enter depth in km\" /\n              |\n       / Input Depth /\n              |\n   [ C = 10 * Depth + 20 ]\n              |\n    [ F = 1.8 * C + 32 ]\n              |\n       / Print C, F /\n              |\n           ( End )</pre><b>Test:</b> 3 gives <b>50 122</b>. C must be calculated before F, because F uses it.",
      "<b>Sheet 3, Q2.5.</b> Read two integers and calculate their sum, product and average.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input N1, N2\nStep 3: Sum = N1 + N2\nStep 4: Product = N1 * N2\nStep 5: Average = Sum / 2\nStep 6: Print Sum, Product, Average\nStep 7: End</pre><b>Flowchart</b><pre>           ( Start )\n               |\n       / Input N1, N2 /\n               |\n       [ Sum = N1 + N2 ]\n               |\n     [ Product = N1 * N2 ]\n               |\n     [ Average = Sum / 2 ]\n               |\n/ Print Sum, Product, Average /\n               |\n            ( End )</pre><b>Test:</b> 6, 9 gives <b>15 54 7.5</b>.",
      "<b>Sheet 3, Q3.1.</b> Read two numbers, multiply them together and print out their product.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input N1, N2\nStep 3: Product = N1 * N2\nStep 4: Print Product\nStep 5: End</pre><b>Flowchart</b><pre>      ( Start )\n          |\n  / Input N1, N2 /\n          |\n[ Product = N1 * N2 ]\n          |\n  / Print Product /\n          |\n       ( End )</pre><b>Test:</b> 8, 7 gives <b>56</b>. The circulated solution also reads \"product\" from the user; that is not needed, because product is calculated ‡."
     ],
     "fig": [
      "ic-run-sheet"
     ],
     "figAt": {
      "ic-run-sheet": 5
     },
     "figH": {
      "ic-run-sheet": "Draw it and run it: Sheet 3"
     }
    },
    {
     "h": "Sequence: Exercise 3, questions 1 to 4, and unit conversion",
     "pts": [
      "<b>Exercise 3, Q1.</b> Receive 2 integers and calculate/display their Sum and Average.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter 2 integers\"\nStep 3: Input N1, N2\nStep 4: Sum = N1 + N2\nStep 5: Average = Sum / 2\nStep 6: Print Sum, Average\nStep 7: End</pre><b>Flowchart</b><pre>          ( Start )\n              |\n/ Print \"Enter 2 integers\" /\n              |\n      / Input N1, N2 /\n              |\n      [ Sum = N1 + N2 ]\n              |\n    [ Average = Sum / 2 ]\n              |\n   / Print Sum, Average /\n              |\n           ( End )</pre><b>Test:</b> 7, 10 gives <b>17 8.5</b>.",
      "<b>Exercise 3, Q2.</b> Receive 2 integers and calculate/display their Difference, Product and quotient.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter 2 integers\"\nStep 3: Input N1, N2\nStep 4: Diff = N1 - N2\nStep 5: Product = N1 * N2\nStep 6: Print Diff, Product\nStep 7: If N2 = 0 then\n          Print \"No quotient\"\n        Else\n          Quot = N1 / N2\n          Print Quot\n        Endif\nStep 8: End</pre><b>Flowchart</b><pre>          ( Start )\n              |\n/ Print \"Enter 2 integers\" /\n              |\n      / Input N1, N2 /\n              |\n     [ Diff = N1 - N2 ]\n              |\n    [ Product = N1 * N2 ]\n              |\n   / Print Diff, Product /\n              |\n        &lt; N2 = 0 ? &gt;-No----+\n              | Yes        |\n   / Print \"No quotient\" / |\n              |            |\n +------------+            |\n |            +&lt;-----------+\n |            |\n |   [ Quot = N1 / N2 ]\n |            |\n |     / Print Quot /\n |            |\n +-----------&gt;|\n              |\n           ( End )</pre><b>Test:</b> 20, 8 gives <b>12 160 / 2.5</b>; 7, 0 gives <b>7 0 / No quotient</b>. The circulated solution divides directly; the check for N2 = 0 is safer, as in LAB 1 example 7.",
      "<b>Exercise 3, Q3.</b> Prompt for the price of a computer and the tax rate, calculate the tax and the new price, and display them.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter computer price\"\nStep 3: Input Price\nStep 4: Print \"Enter tax rate (%)\"\nStep 5: Input Rate\nStep 6: Tax = Price * Rate / 100\nStep 7: NewPrice = Price + Tax\nStep 8: Print Tax, NewPrice\nStep 9: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n/ Print \"Enter computer price\" /\n                |\n         / Input Price /\n                |\n / Print \"Enter tax rate (%)\" /\n                |\n         / Input Rate /\n                |\n  [ Tax = Price * Rate / 100 ]\n                |\n   [ NewPrice = Price + Tax ]\n                |\n     / Print Tax, NewPrice /\n                |\n             ( End )</pre><b>Test:</b> 20000, 14 gives <b>2800 22800</b>. Here the rate is entered as a percentage (14), so we divide by 100. If the user enters it as 0.14, write Tax = Price * Rate, as the circulated solution does.",
      "<b>Exercise 3, Q4 (asked again in Exam 2024/25).</b> Prompt for the length and width of a rectangle and the radius of a circle, then calculate and display the area of the rectangle, the area of the circle and its circumference.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter length and width\"\nStep 3: Input Length, Width\nStep 4: Print \"Enter radius\"\nStep 5: Input R\nStep 6: RArea = Length * Width\nStep 7: CArea = 3.14 * R^2\nStep 8: Circum = 2 * 3.14 * R\nStep 9: Print RArea, CArea, Circum\nStep 10: End</pre><b>Flowchart</b><pre>             ( Start )\n                 |\n/ Print \"Enter length and width\" /\n                 |\n      / Input Length, Width /\n                 |\n     / Print \"Enter radius\" /\n                 |\n            / Input R /\n                 |\n    [ RArea = Length * Width ]\n                 |\n      [ CArea = 3.14 * R^2 ]\n                 |\n     [ Circum = 2 * 3.14 * R ]\n                 |\n  / Print RArea, CArea, Circum /\n                 |\n              ( End )</pre><b>Test:</b> 6, 3, 2 gives <b>18 12.56 12.56</b>; 8, 5, 5 gives <b>40 78.5 31.4</b>. Circle area = π r², circumference = 2 π r, with π = 3.14. (For r = 2 the two numbers happen to be equal.)",
      "<b>Unit conversion.</b> From a small unit to a big unit we divide, from big to small we multiply. 1 GB = 1024 MB, so <code>GB = MB / 1024</code> and <code>MB = GB * 1024</code>. Example: 5120 MB = 5 GB. The program has the same shape as feet to centimetres: input, one calculation, print. (Exam 2023/24 asked Megabyte to Gigabyte.)"
     ],
     "fig": [
      "ic-run-exercise"
     ],
     "figAt": {
      "ic-run-exercise": 4
     },
     "figH": {
      "ic-run-exercise": "Draw it and run it: Exercise 3, Q1 to Q4"
     }
    },
    {
     "h": "Decision structures: conditions, relational operators and IF-THEN-ELSE",
     "pts": [
      "The expression A&gt;B is a <b>logical expression</b>: it describes a <b>condition</b> we want to test. If A&gt;B is <b>true</b> we take the action on the left (print the value of A). If it is <b>false</b> we take the action on the right (print the value of B).",
      "There are <b>six relational operators</b> (table). In code, \"equal to\" is often written == and \"not equal to\" !=; in pseudocode = is enough.",
      "<b>IF-THEN-ELSE structure:</b><pre>If condition then\n    true alternative\nelse\n    false alternative\nendif</pre>Only <b>one</b> of the two alternatives runs. For the flowchart above: If A&gt;B then print A, else print B, endif.",
      "Be careful: A&gt;B false means A is <b>less than or equal to</b> B, not only less than. The case A = B always goes to the else side.",
      "<b>Final grade, passing or failing</b> (Lecture 9 example 1). The final grade is the average of four marks; below 50 is FAIL.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input M1, M2, M3, M4\nStep 3: GRADE = (M1+M2+M3+M4) / 4\nStep 4: If GRADE &lt; 50 then\n          Print \"FAIL\"\n        Else\n          Print \"PASS\"\n        Endif\nStep 5: End</pre><b>Flowchart</b><pre>             ( Start )\n                 |\n     / Input M1, M2, M3, M4 /\n                 |\n   [ GRADE = (M1+M2+M3+M4) / 4 ]\n                 |\n         &lt; GRADE &lt; 50 ? &gt;\n                 |\n        +--Yes---+---No---+\n        |                 |\n/ Print \"FAIL\" /  / Print \"PASS\" /\n        |                 |\n        +--------+--------+\n                 |\n              ( End )</pre><b>Test:</b> 40, 60, 55, 45 gives <b>PASS</b>; 30, 60, 50, 40 gives <b>FAIL</b>. The average 50 is not below 50, so it passes. General pseudocode on the slide: input a set of 4 marks; calculate their average by summing and dividing by 4; if average is below 50 print \"FAIL\", else print \"PASS\".",
      "<b>Even or odd</b> (Lecture 8 example 2, LAB 1 example 8, Sheet 3 Q2.8, Exam 2022/23). The number is even if N % 2 = 0; otherwise it is odd.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input N\nStep 3: If N mod 2 = 0 then\n          Print \"even\"\n        Else\n          Print \"odd\"\n        Endif\nStep 4: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n           / Input N /\n                |\n        &lt; N mod 2 = 0 ? &gt;\n                |\n        +--Yes--+---No---+\n        |                |\n/ Print \"even\" /  / Print \"odd\" /\n        |                |\n        +-------+--------+\n                |\n             ( End )</pre><b>Test:</b> 14 gives <b>even</b>; 9 gives <b>odd</b>; 0 gives <b>even</b>. mod and % both mean the remainder: 9 = 4 × 2 + 1, so 9 mod 2 = 1. The flowchart on the Lecture 8 slide writes it in two shapes: a rectangle \"Divide it by 2\", then the diamond \"Is remainder = 0 ?\" (Yes: Display even, No: Display odd)."
     ],
     "table": [
      [
       "Operator",
       "Description",
       "Example that is true"
      ],
      [
       "&gt;",
       "Greater than",
       "7 &gt; 3"
      ],
      [
       "&lt;",
       "Less than",
       "3 &lt; 7"
      ],
      [
       "=",
       "Equal to",
       "5 = 5"
      ],
      [
       "≥",
       "Greater than or equal to",
       "5 ≥ 5"
      ],
      [
       "≤",
       "Less than or equal to",
       "4 ≤ 9"
      ],
      [
       "≠",
       "Not equal to",
       "4 ≠ 9"
      ]
     ],
     "fig": [
      "ic-run-if"
     ],
     "figAt": {
      "ic-run-if": 5
     },
     "figH": {
      "ic-run-if": "Follow the diamond: Yes or No?"
     }
    },
    {
     "h": "One decision: larger value, pass or fail, division, wage, two numbers in order",
     "pts": [
      "<b>Largest of two values</b> (Lecture 9 example 5). Read two values, determine the largest and print it with an identifying message.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input VALUE1, VALUE2\nStep 3: If VALUE1 &gt; VALUE2 then\n          MAX = VALUE1\n        Else\n          MAX = VALUE2\n        Endif\nStep 4: Print \"The largest is\", MAX\nStep 5: End</pre><b>Flowchart</b><pre>             ( Start )\n                 |\n     / Input VALUE1, VALUE2 /\n                 |\n       &lt; VALUE1 &gt; VALUE2 ? &gt;\n                 |\n        +--Yes---+---No---+\n        |                 |\n[ MAX = VALUE1 ]  [ MAX = VALUE2 ]\n        |                 |\n        +--------+--------+\n                 |\n  / Print \"The largest is\", MAX /\n                 |\n              ( End )</pre><b>Test:</b> 12, 30 gives <b>The largest is 30</b>; 9, 4 gives <b>The largest is 9</b>. The slide's message is \"The largest value is\". If the values are equal, MAX = VALUE2, which is the same number.",
      "<b>Which value is larger</b> (LAB 1 example 4). The lab prints which one is the largest instead of the value itself.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input V1, V2\nStep 3: If V1 &gt; V2 then\n          Print \"The first is larger\"\n        Else\n          Print \"The second is larger\"\n        Endif\nStep 4: End</pre><b>Flowchart</b><pre>              ( Start )\n                  |\n          / Input V1, V2 /\n                  |\n            &lt; V1 &gt; V2 ? &gt;-No-------+\n                  | Yes            |\n   / Print \"The first is larger\" / |\n                  |                |\n+-----------------+                |\n|                 +&lt;---------------+\n|                 |\n| / Print \"The second is larger\" /\n|                 |\n+----------------&gt;|\n                  |\n               ( End )</pre><b>Test:</b> 8, 3 gives <b>The first is larger</b>; 3, 8 gives <b>The second is larger</b>. If V1 = V2 this prints \"The second is larger\", which is not right; a second IF would be needed for \"equal\" ‡.",
      "<b>Sheet 3, Q2.7.</b> Input a score in an exam. Display PASS if the score is greater than 50; otherwise FAIL.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter your score\"\nStep 3: Input Score\nStep 4: If Score &gt; 50 then\n          Print \"PASS\"\n        Else\n          Print \"FAIL\"\n        Endif\nStep 5: End</pre><b>Flowchart</b><pre>             ( Start )\n                 |\n   / Print \"Enter your score\" /\n                 |\n          / Input Score /\n                 |\n         &lt; Score &gt; 50 ? &gt;\n                 |\n        +--Yes---+---No---+\n        |                 |\n/ Print \"PASS\" /  / Print \"FAIL\" /\n        |                 |\n        +--------+--------+\n                 |\n              ( End )</pre><b>Test:</b> 51 gives <b>PASS</b>; 50 gives <b>FAIL</b>. Read the words: \"greater than 50\" means 50 itself is FAIL here, while in the lecture's grade example 50 is PASS.",
      "<b>Division with an error message</b> (LAB 1 example 7). Read two numbers and print the result of division; if the second number = 0 print an error message.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input N1, N2\nStep 3: If N2 = 0 then\n          Print \"Invalid\"\n        Else\n          Div = N1 / N2\n          Print Div\n        Endif\nStep 4: End</pre><b>Flowchart</b><pre>               ( Start )\n                   |\n           / Input N1, N2 /\n                   |\n             &lt; N2 = 0 ? &gt;\n                   |\n         +---Yes---+---No----+\n         |                   |\n/ Print \"Invalid\" /  [ Div = N1 / N2 ]\n         |                   |\n         |             / Print Div /\n         |                   |\n         +---------+---------+\n                   |\n                ( End )</pre><b>Test:</b> 15, 4 gives <b>3.75</b>; 15, 0 gives <b>Invalid</b>. The lab's message is \"Invalid result!\". The check must come <b>before</b> the division.",
      "<b>Sheet 3, Q2.6.</b> An employee is paid at his rate for the first 30 hours and two times the normal rate for each hour over 30. Compute the wage.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter hours and rate\"\nStep 3: Input H, Rate\nStep 4: If H &lt;= 30 then\n          Pay = H * Rate\n        Else\n          Extra = H - 30\n          Pay = 30*Rate + 2*Rate*Extra\n        Endif\nStep 5: Print Pay\nStep 6: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n/ Print \"Enter hours and rate\" /\n                |\n        / Input H, Rate /\n                |\n       &lt; H&lt;=30 ? &gt;-Y-&gt;[Pay=H*Rate]-+\n                | No               |\n          [Extra=H-30]             |\n                |                  |\n   [Pay=30*Rate+2*Rate*Extra]      |\n                |&lt;-----------------+\n                |\n          / Print Pay /\n                |\n             ( End )</pre><b>Test:</b> 25, 20 gives <b>500</b>; 30, 20 gives <b>600</b>; 36, 20 gives <b>840</b>. 36 hours at 20: 30 × 20 + 6 × 40 = 600 + 240 = 840. The circulated solution never reads the rate and has no decision, so it is wrong when hours are below 30 ‡.",
      "<b>Exercise 3, Q6.</b> Prompt for 2 numbers, accept them, sort them into ascending order and display them.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter 2 numbers\"\nStep 3: Input N1, N2\nStep 4: If N1 &gt; N2 then\n          Print N2, N1\n        Else\n          Print N1, N2\n        Endif\nStep 5: End</pre><b>Flowchart</b><pre>             ( Start )\n                 |\n    / Print \"Enter 2 numbers\" /\n                 |\n         / Input N1, N2 /\n                 |\n           &lt; N1 &gt; N2 ? &gt;\n                 |\n        +--Yes---+---No---+\n        |                 |\n/ Print N2, N1 /  / Print N1, N2 /\n        |                 |\n        +--------+--------+\n                 |\n              ( End )</pre><b>Test:</b> 9, 4 gives <b>4 9</b>; 3, 8 gives <b>3 8</b>. The circulated solution also prints \"Both are same\" when the numbers are equal; that is an optional extra."
     ],
     "fig": [
      "ic-run-one"
     ],
     "figAt": {
      "ic-run-one": 5
     },
     "figH": {
      "ic-run-one": "One diamond, six programs"
     }
    },
    {
     "h": "Nested IF: positive or negative, largest of three, colors, sorting three",
     "pts": [
      "<b>Nested IFs:</b> one of the alternatives within an IF-THEN-ELSE statement may involve a further IF-THEN-ELSE statement. We need it when there are <b>more than two cases</b>.",
      "<b>Positive or negative</b> (LAB 1 example 5).<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input Num\nStep 3: If Num &gt; 0 then\n          Print \"positive\"\n        Else\n          If Num &lt; 0 then\n            Print \"negative\"\n          Else\n            Print \"zero\"\n          Endif\n        Endif\nStep 4: End</pre><b>Flowchart</b><pre>    ( Start )\n        |\n  / Input Num /\n        |\n&lt; Num&gt;0 ? &gt;-Y-&gt;/ Print \"positive\" /-+\n        | No                        |\n&lt; Num&lt;0 ? &gt;-Y-&gt;/ Print \"negative\" /-+\n        | No                        |\n/ Print \"zero\" /                    |\n        |&lt;--------------------------+\n        |\n     ( End )</pre><b>Test:</b> 5 gives <b>positive</b>; -2 gives <b>negative</b>; 0 gives <b>zero</b>. The lab has only the first diamond and prints \"negative\" for everything else, so it calls 0 negative. Zero is neither, so we add a second IF ‡.",
      "<b>Largest of three numbers</b> (Lecture 9 example 6). Read three numbers and print the value of the largest.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input N1, N2, N3\nStep 3: If N1 &gt; N2 then\n          If N1 &gt; N3 then\n            MAX = N1\n          Else\n            MAX = N3\n          Endif\n        Else\n          If N2 &gt; N3 then\n            MAX = N2\n          Else\n            MAX = N3\n          Endif\n        Endif\nStep 4: Print \"The largest is\", MAX\nStep 5: End</pre><b>Flowchart</b><pre>           ( Start )\n               |\n     / Input N1, N2, N3 /\n               |\n         &lt; N1 &gt; N2 ? &gt;-No----+\n               | Yes         |\n         &lt; N1 &gt; N3 ? &gt;       |\n               |             |\n        +-Yes--+--No--+      |\n        |             |      |\n  [ MAX = N1 ]  [ MAX = N3 ] |\n        |             |      |\n        +------+------+      |\n               |             |\n+--------------+             |\n|              +&lt;------------+\n|              |\n|        &lt; N2 &gt; N3 ? &gt;\n|              |\n|       +-Yes--+--No--+\n|       |             |\n| [ MAX = N2 ]  [ MAX = N3 ]\n|       |             |\n|       +------+------+\n|              |\n+-------------&gt;|\n               |\n/ Print \"The largest is\", MAX /\n               |\n            ( End )</pre><b>Test:</b> 9, 4, 6 gives <b>The largest is 9</b>; 5, 2, 8 gives <b>The largest is 8</b>; 3, 7, 1 gives <b>The largest is 7</b>; 4, 6, 11 gives <b>The largest is 11</b>; 5, 5, 2 gives <b>The largest is 5</b>. The slide gives only the algorithm; the flowchart is drawn from it. First compare N1 with N2; the winner is then compared with N3.",
      "<b>Exercise 3, Q5, the short way.</b> Receive 3 numbers, then find the maximum and display it.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter 3 numbers\"\nStep 3: Input N1, N2, N3\nStep 4: MAX = N1\nStep 5: If N2 &gt; MAX then\n          MAX = N2\n        Endif\nStep 6: If N3 &gt; MAX then\n          MAX = N3\n        Endif\nStep 7: Print \"The maximum is\", MAX\nStep 8: End</pre><b>Flowchart</b><pre>           ( Start )\n               |\n  / Print \"Enter 3 numbers\" /\n               |\n     / Input N1, N2, N3 /\n               |\n         [ MAX = N1 ]\n               |\n        &lt; N2 &gt; MAX ? &gt;-No--+\n               | Yes       |\n         [ MAX = N2 ]      |\n               |           |\n               |&lt;----------+\n               |\n        &lt; N3 &gt; MAX ? &gt;-No--+\n               | Yes       |\n         [ MAX = N3 ]      |\n               |           |\n               |&lt;----------+\n               |\n/ Print \"The maximum is\", MAX /\n               |\n            ( End )</pre><b>Test:</b> 4, 9, 6 gives <b>The maximum is 9</b>; 8, 8, 3 gives <b>The maximum is 8</b>; 1, 2, 3 gives <b>The maximum is 3</b>. For four numbers add one more step: If N4 &gt; MAX then MAX = N4 (Exam 2023/24 asked four). Each extra number needs one more simple IF, while the nested way doubles in size.",
      "<b>Sheet 3, Q3.2.</b> Ask for a number. Between 0 and 10 write blue, between 10 and 20 write red, between 20 and 30 write green; any other number: write that it is not a correct color option.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter N\"\nStep 3: Input N\nStep 4: If N &lt; 0 then\n          Print \"Invalid\"\n        Else\n          If N &lt;= 10 then\n            Print \"blue\"\n          Else\n            If N &lt;= 20 then\n              Print \"red\"\n            Else\n              If N &lt;= 30 then\n                Print \"green\"\n              Else\n                Print \"Invalid\"\n              Endif\n            Endif\n          Endif\n        Endif\nStep 5: End</pre><b>Flowchart</b><pre>     ( Start )\n         |\n/ Print \"Enter N\" /\n         |\n    / Input N /\n         |\n&lt; N &lt; 0 ? &gt;-Y-&gt;/ Print \"Invalid\" /-+\n         | No                      |\n&lt; N &lt;= 10 ? &gt;-Y-&gt;/ Print \"blue\" /--+\n         | No                      |\n&lt; N &lt;= 20 ? &gt;-Y-&gt;/ Print \"red\" /---+\n         | No                      |\n&lt; N &lt;= 30 ? &gt;-Y-&gt;/ Print \"green\" /-+\n         | No                      |\n/ Print \"Invalid\" /                |\n         |&lt;------------------------+\n         |\n      ( End )</pre><b>Test:</b> 7 gives <b>blue</b>; 10 gives <b>blue</b>; 15 gives <b>red</b>; 30 gives <b>green</b>; 31 gives <b>Invalid</b>; -1 gives <b>Invalid</b>. \"Invalid\" stands for the sheet's message \"not a correct color option\". The question puts 10 and 20 in two groups; here they go to the first one (10 is blue, 20 is red).",
      "<b>Sheet 3, Q3.5.</b> Read three numbers and write them all in sorted order.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input A, B, C\nStep 3: If A &gt; B then\n          T = A\n          A = B\n          B = T\n        Endif\nStep 4: If B &gt; C then\n          T = B\n          B = C\n          C = T\n        Endif\nStep 5: If A &gt; B then\n          T = A\n          A = B\n          B = T\n        Endif\nStep 6: Print A, B, C\nStep 7: End</pre><b>Flowchart</b><pre>    ( Start )\n        |\n/ Input A, B, C /\n        |\n   &lt; A &gt; B ? &gt;-No--+\n        | Yes      |\n    [ T = A ]      |\n        |          |\n    [ A = B ]      |\n        |          |\n    [ B = T ]      |\n        |          |\n        |&lt;---------+\n        |\n   &lt; B &gt; C ? &gt;-No--+\n        | Yes      |\n    [ T = B ]      |\n        |          |\n    [ B = C ]      |\n        |          |\n    [ C = T ]      |\n        |          |\n        |&lt;---------+\n        |\n   &lt; A &gt; B ? &gt;-No--+\n        | Yes      |\n    [ T = A ]      |\n        |          |\n    [ A = B ]      |\n        |          |\n    [ B = T ]      |\n        |          |\n        |&lt;---------+\n        |\n/ Print A, B, C /\n        |\n     ( End )</pre><b>Test:</b> 9, 5, 2 gives <b>2 5 9</b>; 1, 2, 3 gives <b>1 2 3</b>; 4, 7, 4 gives <b>4 4 7</b>. T keeps a value safe during the exchange. Trace of 9, 5, 2: after step 3 it is 5, 9, 2; after step 4 it is 5, 2, 9; after step 5 it is 2, 5, 9. The circulated solution only says \"sort numbers\", which does not say how ‡."
     ],
     "fig": [
      "ic-run-nested"
     ],
     "figAt": {
      "ic-run-nested": 5
     },
     "figH": {
      "ic-run-nested": "A diamond after a diamond"
     }
    },
    {
     "h": "Grade bands and the bonus assignment",
     "pts": [
      "With several ranges, test <b>from the highest limit down with ≥</b>. When a test is reached, all higher ranges have already failed, so one limit is enough: no need for \"S ≥ 75 and S &lt; 85\".",
      "<b>Exercise 3, Q7.</b> Ask for a student score, match it to a letter grade (table) and display the grade.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter score\"\nStep 3: Input S\nStep 4: If S &gt;= 85 then\n          Print \"Ex\"\n        Else\n          If S &gt;= 75 then\n            Print \"VG\"\n          Else\n            If S &gt;= 65 then\n              Print \"G\"\n            Else\n              If S &gt;= 50 then\n                Print \"Pass\"\n              Else\n                Print \"Fail\"\n              Endif\n            Endif\n          Endif\n        Endif\nStep 5: End</pre><b>Flowchart</b><pre>       ( Start )\n           |\n/ Print \"Enter score\" /\n           |\n      / Input S /\n           |\n   &lt; S &gt;= 85 ? &gt;-Y-&gt;/ Print \"Ex\" /---+\n           | No                      |\n   &lt; S &gt;= 75 ? &gt;-Y-&gt;/ Print \"VG\" /---+\n           | No                      |\n   &lt; S &gt;= 65 ? &gt;-Y-&gt;/ Print \"G\" /----+\n           | No                      |\n   &lt; S &gt;= 50 ? &gt;-Y-&gt;/ Print \"Pass\" /-+\n           | No                      |\n   / Print \"Fail\" /                  |\n           |&lt;------------------------+\n           |\n        ( End )</pre><b>Test:</b> 85 gives <b>Ex</b>; 84.5 gives <b>VG</b>; 70 gives <b>G</b>; 50 gives <b>Pass</b>; 49 gives <b>Fail</b>. The circulated solution tests ranges such as 75 to 84 and 85 up, so 84.5 falls in no range; the ladder above gives VG ‡.",
      "<b>LAB 1 assignment.</b> Read three marks of a student and print the grade based on their average: ≥ 85 Excellent, ≥ 75 and &lt; 85 Very Good, ≥ 65 and &lt; 75 Good, ≥ 50 and &lt; 65 Pass, &lt; 50 Fail.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input X, Y, Z\nStep 3: A = (X + Y + Z) / 3\nStep 4: If A &gt;= 85 then\n          Print \"Excellent\"\n        Else\n          If A &gt;= 75 then\n            Print \"Very Good\"\n          Else\n            If A &gt;= 65 then\n              Print \"Good\"\n            Else\n              If A &gt;= 50 then\n                Print \"Pass\"\n              Else\n                Print \"Fail\"\n              Endif\n            Endif\n          Endif\n        Endif\nStep 5: End</pre><b>Flowchart</b><pre>    ( Start )\n        |\n/ Input X, Y, Z /\n        |\n  [A=(X+Y+Z)/3]\n        |\n&lt; A&gt;=85 ? &gt;-Y-&gt;/ Print \"Excellent\" /-+\n        | No                         |\n&lt; A&gt;=75 ? &gt;-Y-&gt;/ Print \"Very Good\" /-+\n        | No                         |\n&lt; A&gt;=65 ? &gt;-Y-&gt;/ Print \"Good\" /------+\n        | No                         |\n&lt; A&gt;=50 ? &gt;-Y-&gt;/ Print \"Pass\" /------+\n        | No                         |\n/ Print \"Fail\" /                     |\n        |&lt;---------------------------+\n        |\n     ( End )</pre><b>Test:</b> 80, 70, 90 gives <b>Very Good</b>; 90, 85, 95 gives <b>Excellent</b>; 60, 70, 68 gives <b>Good</b>; 30, 40, 50 gives <b>Fail</b>; 50, 60, 55 gives <b>Pass</b>. X, Y, Z are the three marks and A is their average.",
      "<b>Lecture 9 assignment.</b> Read an employee name (NAME), overtime hours worked (OVERTIME) and hours absent (ABSENT), and determine the bonus payment (PAYMENT). <b>The slide gives no bonus rule</b>, so this solution uses an assumed one ‡: X = OVERTIME - (2/3) × ABSENT; X over 40 pays 50, over 30 pays 40, over 20 pays 30, over 10 pays 20, otherwise 10.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input NAME, OVERTIME, ABSENT\nStep 3: X = OVERTIME - (2/3)*ABSENT\nStep 4: If X &gt; 40 then\n          PAYMENT = 50\n        Else\n          If X &gt; 30 then\n            PAYMENT = 40\n          Else\n            If X &gt; 20 then\n              PAYMENT = 30\n            Else\n              If X &gt; 10 then\n                PAYMENT = 20\n              Else\n                PAYMENT = 10\n              Endif\n            Endif\n          Endif\n        Endif\nStep 5: Print NAME, PAYMENT\nStep 6: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n/ Input NAME, OVERTIME, ABSENT /\n                |\n    [X=OVERTIME-(2/3)*ABSENT]\n                |\n          &lt; X&gt;40 ? &gt;-Y-&gt;[PAYMENT=50]-+\n                | No                 |\n          &lt; X&gt;30 ? &gt;-Y-&gt;[PAYMENT=40]-+\n                | No                 |\n          &lt; X&gt;20 ? &gt;-Y-&gt;[PAYMENT=30]-+\n                | No                 |\n          &lt; X&gt;10 ? &gt;-Y-&gt;[PAYMENT=20]-+\n                | No                 |\n          [PAYMENT=10]               |\n                |&lt;-------------------+\n                |\n     / Print NAME, PAYMENT /\n                |\n             ( End )</pre><b>Test:</b> Ali, 36, 9 gives <b>Ali 30</b>; Mona, 50, 3 gives <b>Mona 50</b>; Omar, 12, 6 gives <b>Omar 10</b>. Ali: X = 36 - 6 = 30, which is not over 30, so 30 is paid. If the question gives another rule, keep the shape and change the numbers."
     ],
     "table": [
      [
       "Exam score",
       "Assigned grade"
      ],
      [
       "85 and above",
       "Ex"
      ],
      [
       "75-84",
       "VG"
      ],
      [
       "65-74",
       "G"
      ],
      [
       "50-64",
       "Pass"
      ],
      [
       "Below 50",
       "Fail"
      ]
     ],
     "fig": [
      "ic-run-grades"
     ],
     "figAt": {
      "ic-run-grades": 3
     },
     "figH": {
      "ic-run-grades": "The grade ladder: where does the score stop?"
     }
    },
    {
     "h": "Loops: repeating with a counter or until a value",
     "pts": [
      "A <b>loop</b> repeats steps. It needs three things: a <b>start value</b> before the loop, a <b>condition</b> (diamond), and a <b>change</b> inside the loop. If nothing changes the condition, the loop never ends.",
      "<b>Print \"Hello World\" ten times</b> (LAB 1 example 10). The condition is tested at the <b>end</b>, and Yes goes back up.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Count = 0\nStep 3: Print \"Hello World\"\nStep 4: Count = Count + 1\nStep 5: If Count &lt; 10 go to Step 3\nStep 6: End</pre><b>Flowchart</b><pre>          ( Start )\n              |\n        [ Count = 0 ]\n              |\n+------------&gt;|\n|  / Print \"Hello World\" /\n|             |\n|   [ Count = Count + 1 ]\n|             |\n+-Yes-&lt; Count &lt; 10 ? &gt;\n              | No\n              |\n           ( End )</pre><b>Test:</b> \"Hello World\" is printed exactly <b>10</b> times: Count goes 1, 2, ... 10, and 10 &lt; 10 is false.",
      "<b>Sum of ten numbers</b> (LAB 1 example 9). Read ten numbers and print their addition.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Sum = 0\nStep 3: Count = 0\nStep 4: Input N\nStep 5: Sum = Sum + N\nStep 6: Count = Count + 1\nStep 7: If Count &lt; 10 go to Step 4\nStep 8: Print Sum\nStep 9: End</pre><b>Flowchart</b><pre>          ( Start )\n              |\n         [ Sum = 0 ]\n              |\n        [ Count = 0 ]\n              |\n+------------&gt;|\n|        / Input N /\n|             |\n|     [ Sum = Sum + N ]\n|             |\n|   [ Count = Count + 1 ]\n|             |\n+-Yes-&lt; Count &lt; 10 ? &gt;\n              | No\n              |\n        / Print Sum /\n              |\n           ( End )</pre><b>Test:</b> 4, 7, 1, 9, 3, 5, 2, 8, 6, 10 gives <b>55</b>. The lab's flowchart never sets Sum and Count to 0; both steps are necessary ‡. Trace:<pre>Count   N  Sum\n    1   4    4\n    2   7   11\n    3   1   12\n    4   9   21\n    5   3   24\n    6   5   29\n    7   2   31\n    8   8   39\n    9   6   45\n   10  10   55</pre>",
      "<b>Sheet 3, Q3.3.</b> Print all multiples of 5 between 1 and 100 (including both 1 and 100).<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Num = 5\nStep 3: While Num &lt;= 100 do\nStep 4:   Print Num\nStep 5:   Num = Num + 5\nStep 6: End while\nStep 7: End</pre><b>Flowchart</b><pre>      ( Start )\n          |\n     [ Num = 5 ]\n          |\n+--------&gt;|\n| &lt; Num &lt;= 100 ? &gt;-No--+\n|         | Yes        |\n|   / Print Num /      |\n|         |            |\n| [ Num = Num + 5 ]    |\n|         |            |\n+---------+            |\n          +&lt;-----------+\n          |\n       ( End )</pre><b>Test:</b> prints 5, 10, 15, ... 95, 100: <b>20</b> numbers. 1 is in the range but it is not a multiple of 5. The circulated solution prints 5 × 1 up to 5 × 100, that is 5 to 500: wrong ‡.",
      "<b>Sheet 3, Q3.4.</b> Count all the even numbers up to a user defined stopping point.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter stopping point\"\nStep 3: Input Stop\nStep 4: Count = 0\nStep 5: Num = 1\nStep 6: While Num &lt;= Stop do\nStep 7:   If Num mod 2 = 0 then\n            Count = Count + 1\n          Endif\nStep 8:   Num = Num + 1\nStep 9: End while\nStep 10: Print Count\nStep 11: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n/ Print \"Enter stopping point\" /\n                |\n         / Input Stop /\n                |\n          [ Count = 0 ]\n                |\n           [ Num = 1 ]\n                |\n    +----------&gt;|\n    |   &lt; Num &lt;= Stop ? &gt;-No-----+\n    |           | Yes            |\n    |  &lt; Num mod 2 = 0 ? &gt;-No--+ |\n    |           | Yes          | |\n    | [ Count = Count + 1 ]    | |\n    |           |              | |\n    |           |&lt;-------------+ |\n    |           |                |\n    |   [ Num = Num + 1 ]        |\n    |           |                |\n    +-----------+                |\n                +&lt;---------------+\n                |\n         / Print Count /\n                |\n             ( End )</pre><b>Test:</b> 7 gives <b>3</b>; 10 gives <b>5</b>; 1 gives <b>0</b>. We count from 1, so for 7 the even numbers are 2, 4, 6. The circulated solution adds the even numbers (total + number) instead of counting them ‡. Trace for Stop = 7, values at the end of each pass:<pre>Num  Count\n  2      0\n  3      1\n  4      1\n  5      2\n  6      2\n  7      3\n  8      3</pre>",
      "<b>Sheet 3, Q3.6.</b> Running sum: the user enters numbers that are added to the sum; when a negative number is encountered, stop adding and write out the final result.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Sum = 0\nStep 3: Print \"Enter a number\"\nStep 4: Input N\nStep 5: While N &gt;= 0 do\nStep 6:   Sum = Sum + N\nStep 7:   Print \"Enter a number\"\nStep 8:   Input N\nStep 9: End while\nStep 10: Print \"The sum is\", Sum\nStep 11: End</pre><b>Flowchart</b><pre>           ( Start )\n               |\n          [ Sum = 0 ]\n               |\n  / Print \"Enter a number\" /\n               |\n          / Input N /\n               |\n+-------------&gt;|\n|        &lt; N &gt;= 0 ? &gt;-No-----+\n|              | Yes         |\n|      [ Sum = Sum + N ]     |\n|              |             |\n| / Print \"Enter a number\" / |\n|              |             |\n|         / Input N /        |\n|              |             |\n+--------------+             |\n               +&lt;------------+\n               |\n  / Print \"The sum is\", Sum /\n               |\n            ( End )</pre><b>Test:</b> 5, 12, 3, -1 gives <b>The sum is 20</b>; -4 gives <b>The sum is 0</b>. N is read once before the loop and again at the <b>end</b> of each pass, so the negative number is never added. The circulated solution forgets the second read, so N never changes and the loop never ends ‡. Trace for 5, 12, 3, -1:<pre>Sum   N\n  5  12\n 17   3\n 20  -1</pre>"
     ],
     "fig": [
      "ic-run-loops"
     ],
     "figAt": {
      "ic-run-loops": 5
     },
     "figH": {
      "ic-run-loops": "Watch the loop fill the trace table"
     }
    },
    {
     "h": "Loops: Exercise 3 questions 8 to 11, and a program for N students",
     "pts": [
      "<b>Exercise 3, Q8.</b> Accept pairs of integers and calculate/display their Sum, Difference, Product and quotient. The program terminates after 5 entries.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Counter = 0\nStep 3: While Counter &lt; 5 do\nStep 4:   Print \"Enter 2 integers\"\nStep 5:   Input N1, N2\nStep 6:   Sum = N1 + N2\nStep 7:   Diff = N1 - N2\nStep 8:   Prod = N1 * N2\nStep 9:   Print Sum, Diff, Prod\nStep 10:   If N2 = 0 then\n             Print \"No quotient\"\n           Else\n             Quot = N1 / N2\n             Print Quot\n           Endif\nStep 11:   Counter = Counter + 1\nStep 12: End while\nStep 13: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n         [ Counter = 0 ]\n                |\n+--------------&gt;|\n|       &lt; Counter &lt; 5 ? &gt;-No---+\n|               | Yes          |\n| / Print \"Enter 2 integers\" / |\n|               |              |\n|       / Input N1, N2 /       |\n|               |              |\n|       [ Sum = N1 + N2 ]      |\n|               |              |\n|      [ Diff = N1 - N2 ]      |\n|               |              |\n|      [ Prod = N1 * N2 ]      |\n|               |              |\n|   / Print Sum, Diff, Prod /  |\n|               |              |\n|         &lt; N2 = 0 ? &gt;-No----+ |\n|               | Yes        | |\n|    / Print \"No quotient\" / | |\n|               |            | |\n|  +------------+            | |\n|  |            +&lt;-----------+ |\n|  |            |              |\n|  |   [ Quot = N1 / N2 ]      |\n|  |            |              |\n|  |     / Print Quot /        |\n|  |            |              |\n|  +-----------&gt;|              |\n|               |              |\n|   [ Counter = Counter + 1 ]  |\n|               |              |\n+---------------+              |\n                +&lt;-------------+\n                |\n             ( End )</pre><b>Test:</b> for the pair 6, 3 it prints 9, 3, 18 and 2; for 5, 0 it prints 5, 5, 0 and \"No quotient\"; it stops after 5 pairs. The circulated solution calculates but never prints the four results ‡.",
      "<b>Exercise 3, Q9.</b> Ask for 10 temperatures in Fahrenheit, convert each into Celsius and display it: Celsius = (Fahrenheit - 32) * 5 / 9.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Counter = 0\nStep 3: While Counter &lt; 10 do\nStep 4:   Print \"Enter Fahrenheit\"\nStep 5:   Input F\nStep 6:   C = (F - 32) * 5 / 9\nStep 7:   Print \"Celsius =\", C\nStep 8:   Counter = Counter + 1\nStep 9: End while\nStep 10: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n         [ Counter = 0 ]\n                |\n+--------------&gt;|\n|      &lt; Counter &lt; 10 ? &gt;-No---+\n|               | Yes          |\n| / Print \"Enter Fahrenheit\" / |\n|               |              |\n|          / Input F /         |\n|               |              |\n|   [ C = (F - 32) * 5 / 9 ]   |\n|               |              |\n|   / Print \"Celsius =\", C /   |\n|               |              |\n|   [ Counter = Counter + 1 ]  |\n|               |              |\n+---------------+              |\n                +&lt;-------------+\n                |\n             ( End )</pre><b>Test:</b> 32 gives 0, 212 gives 100, 50 gives 10, -40 gives -40; it stops after 10 values. The circulated solution uses ten variables a to j; it works, but a loop with one variable is the good way.",
      "<b>Exercise 3, Q10.</b> Accept pairs of numbers and calculate the sum; if it is positive display a message beside it that the sum is positive, and if negative that the sum is negative. Terminate after 10 entries.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Counter = 0\nStep 3: While Counter &lt; 10 do\nStep 4:   Print \"Enter 2 numbers\"\nStep 5:   Input N1, N2\nStep 6:   Sum = N1 + N2\nStep 7:   Print Sum\nStep 8:   If Sum &gt; 0 then\n            Print \"positive\"\n          Else\n            If Sum &lt; 0 then\n              Print \"negative\"\n            Else\n              Print \"zero\"\n            Endif\n          Endif\nStep 9:   Counter = Counter + 1\nStep 10: End while\nStep 11: End</pre><b>Flowchart</b><pre>            ( Start )\n                |\n         [ Counter = 0 ]\n                |\n+--------------&gt;|\n|      &lt; Counter &lt; 10 ? &gt;-No---+\n|               | Yes          |\n|  / Print \"Enter 2 numbers\" / |\n|               |              |\n|       / Input N1, N2 /       |\n|               |              |\n|       [ Sum = N1 + N2 ]      |\n|               |              |\n|         / Print Sum /        |\n|               |              |\n|         &lt; Sum &gt; 0 ? &gt;-No--+  |\n|               | Yes       |  |\n|     / Print \"positive\" /  |  |\n|               |           |  |\n| +-------------+           |  |\n| |             +&lt;----------+  |\n| |             |              |\n| |       &lt; Sum &lt; 0 ? &gt;-No--+  |\n| |             | Yes       |  |\n| |   / Print \"negative\" /  |  |\n| |             |           |  |\n| | +-----------+           |  |\n| | |           +&lt;----------+  |\n| | |           |              |\n| | |   / Print \"zero\" /       |\n| | |           |              |\n| | +----------&gt;|              |\n| |             |              |\n| +------------&gt;|              |\n|               |              |\n|   [ Counter = Counter + 1 ]  |\n|               |              |\n+---------------+              |\n                +&lt;-------------+\n                |\n             ( End )</pre><b>Test:</b> 3, 4 gives 7 positive; -9, 2 gives -7 negative; 5, -5 gives 0 zero; it stops after 10 pairs. In the exam write the full messages \"The sum is positive\" and \"The sum is negative\". The pseudocode of the circulated solution never calculates the sum ‡.",
      "<b>Exercise 3, Q11 (asked again in Exam 2022/23).</b> Calculate the factorial of a number and display the result: N! = 1 × 2 × 3 × ... × N.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Print \"Enter N\"\nStep 3: Input N\nStep 4: If N &lt; 0 then\n          Print \"Not defined\"\n        Else\n          Fact = 1\n          I = 1\n          While I &lt;= N do\n            Fact = Fact * I\n            I = I + 1\n          End while\n          Print Fact\n        Endif\nStep 5: End</pre><b>Flowchart</b><pre>          ( Start )\n              |\n     / Print \"Enter N\" /\n              |\n         / Input N /\n              |\n         &lt; N &lt; 0 ? &gt;-No----+\n              | Yes        |\n   / Print \"Not defined\" / |\n              |            |\n+-------------+            |\n|             +&lt;-----------+\n|             |\n|       [ Fact = 1 ]\n|             |\n|         [ I = 1 ]\n|             |\n|  +---------&gt;|\n|  |    &lt; I &lt;= N ? &gt;-No--+\n|  |          | Yes      |\n|  | [ Fact = Fact * I ] |\n|  |          |          |\n|  |    [ I = I + 1 ]    |\n|  |          |          |\n|  +----------+          |\n|             +&lt;---------+\n|             |\n|      / Print Fact /\n|             |\n+------------&gt;|\n              |\n           ( End )</pre><b>Test:</b> 5 gives <b>120</b>; 0 gives <b>1</b>; -3 gives <b>Not defined</b>. Fact must start at 1, not 0. 0! = 1, and a negative number has no factorial. The table traces N = 5; at the end I = 6 and 6 ≤ 5 is false.",
      "<b>A loop for N students</b> (built like the question of Exam 2025/26). Read N; for each student read two quizzes, print the average and Passed if it is at least 10, else Failed.<br><b>Pseudocode</b><pre>Step 1: Start\nStep 2: Input N\nStep 3: Count = 1\nStep 4: While Count &lt;= N do\nStep 5:   Input Q1, Q2\nStep 6:   Avg = (Q1 + Q2) / 2\nStep 7:   Print Avg\nStep 8:   If Avg &gt;= 10 then\n            Print \"Passed\"\n          Else\n            Print \"Failed\"\n          Endif\nStep 9:   Count = Count + 1\nStep 10: End while\nStep 11: End</pre><b>Flowchart</b><pre>         ( Start )\n             |\n        / Input N /\n             |\n       [ Count = 1 ]\n             |\n+-----------&gt;|\n|    &lt; Count &lt;= N ? &gt;-No----+\n|            | Yes          |\n|    / Input Q1, Q2 /       |\n|            |              |\n| [ Avg = (Q1 + Q2) / 2 ]   |\n|            |              |\n|      / Print Avg /        |\n|            |              |\n|     &lt; Avg &gt;= 10 ? &gt;-No--+ |\n|            | Yes        | |\n|   / Print \"Passed\" /    | |\n|            |            | |\n| +----------+            | |\n| |          +&lt;-----------+ |\n| |          |              |\n| | / Print \"Failed\" /      |\n| |          |              |\n| +---------&gt;|              |\n|            |              |\n|  [ Count = Count + 1 ]    |\n|            |              |\n+------------+              |\n             +&lt;-------------+\n             |\n          ( End )</pre><b>Test:</b> N = 3 with (12, 16), (8, 9), (10, 10) gives 14 Passed, 8.5 Failed, 10 Passed. Input, calculation, decision and print are all <b>inside</b> the loop; only Input N and Count = 1 are before it."
     ],
     "table": [
      [
       "Pass",
       "I before",
       "Fact = Fact * I",
       "I after"
      ],
      [
       "1",
       "1",
       "1 * 1 = 1",
       "2"
      ],
      [
       "2",
       "2",
       "1 * 2 = 2",
       "3"
      ],
      [
       "3",
       "3",
       "2 * 3 = 6",
       "4"
      ],
      [
       "4",
       "4",
       "6 * 4 = 24",
       "5"
      ],
      [
       "5",
       "5",
       "24 * 5 = 120",
       "6"
      ]
     ],
     "fig": [
      "ic-run-loops2"
     ],
     "figAt": {
      "ic-run-loops2": 4
     },
     "figH": {
      "ic-run-loops2": "Factorial and the counter loops, step by step"
     }
    },
    {
     "h": "Tracing, common mistakes and how to answer a design question",
     "pts": [
      "<b>Tracing</b> (testing) means following the algorithm by hand with real numbers. Make a table with a column for every variable, write a new row for every pass of the loop, and stop when the condition is false. Exam 2022/23 gave marks for it (\"Test for N = 6\").",
      "<b>Method for a design question:</b> (1) underline the inputs and outputs (2) write the formula (3) is there an \"if\"? then a diamond (4) is there \"for each\", \"N\", \"10 times\" or \"until\"? then a loop (5) write the pseudocode (6) draw the same steps, one symbol for each step (7) test with easy numbers.",
      "The question usually asks for <b>both</b> the flowchart and the pseudocode. The two must match: same steps, same order, same variable names.",
      "<b>Common drawing mistakes:</b> no Start or End; a calculation in a parallelogram or an input in a rectangle; a diamond without Yes and No; a branch that goes nowhere; missing arrows.",
      "<b>Common logic mistakes:</b> using a value before it is read or set; forgetting Sum = 0, Count = 0 or Fact = 1; forgetting to change the counter; reading the next number outside the loop; dividing by zero; testing grades from the lowest limit up.",
      "<b>First number in MAX, not 0.</b> If we start with MAX = 0 and all numbers are negative, the answer comes out 0, which was never entered. Start with MAX = N1."
     ],
     "fig": [
      "ic-mistakes",
      "ic-run-exams"
     ],
     "figAt": {
      "ic-mistakes": 3,
      "ic-run-exams": 5
     },
     "figH": {
      "ic-mistakes": "Find the 5 mistakes in this drawing",
      "ic-run-exams": "The exam questions, drawn and tested"
     }
    },
    {
     "h": "How to solve a problem: approaches and phases (course book)",
     "pts": [
      "<b>Three problem-solving approaches:</b> (1) <b>analytic</b>: used in mathematics and physics (formulas); (2) <b>algorithmic</b>: used by programmers for simple kinds of problems; (3) <b>heuristic</b>: used in the case of complex problems. The algorithmic and heuristic ones are used to develop computer programs.",
      "All three have the same <b>four steps: problem, reasoning, solution, test</b>. The table shows them.",
      "<b>Algorithm (book):</b> a sequence of <b>executable instructions</b> with three properties: no ambiguity between the instructions; no ambiguity about which instruction is to be executed next; execution ends after a finite number of steps. An executable instruction is one that can be carried out.",
      "<b>Variable (identifier):</b> a name chosen by you for a memory location where data is stored. Choose names that say what they mean (mnemonic): basesum, area. Hidden problems in software are called <b>bugs</b>.",
      "<b>Analytic example:</b> six identical computers cost $14,627.30 with $340.00 shipping and $724.00 tax. Net = 14627.30 − 340.00 − 724.00 = 13563.30, so one computer = 13563.30 / 6 = <b>$2260.55</b>. Test: 6 × 2260.55 + 340 + 724 = 14627.30. (The book prints 14,627.50 in the question but solves with 14,627.30.)"
     ],
     "table": [
      [
       "Phase",
       "What you write (Book, Ch. 8)"
      ],
      [
       "Problem",
       "The situation that requires a solution"
      ],
      [
       "Reasoning",
       "A formal statement of the problem, then the inputs, the outputs and the processes"
      ],
      [
       "Solution",
       "The algorithm, as a flowchart or as pseudocode"
      ],
      [
       "Test",
       "Desk checking: try values by hand and confirm the result"
      ]
     ]
    },
    {
     "h": "The four examples of the course book, solved and tested",
     "pts": [
      "<b>Area of a trapezoid</b> (sequence). Input: base1, base2, height. Output: area. Process: area = (base1 + base2) × height / 2.<pre>Step 1: INPUT base1, base2, height\nStep 2: basesum = base1 + base2\nStep 3: area = basesum * height / 2\nStep 4: OUTPUT area\nStep 5: STOP</pre><b>Test:</b> 10, 20, 15 gives 30 × 15 / 2 = <b>225</b>.",
      "<b>Temperature conversion</b> (selection). Input: scale (f or c) and temperature.<pre>Step 1: INPUT scale\nStep 2: INPUT temperature\nStep 3: IF scale = \"f\" THEN\n     newTemp = 5/9 * (temperature - 32)\n   ELSE\n     newTemp = 9/5 * temperature + 32\nStep 4: OUTPUT newTemp\nStep 5: STOP</pre><b>Test:</b> f, 212 gives <b>100</b>; c, 100 gives <b>212</b>.",
      "<b>Sales commission</b> (multiple selection). $8 per sale below the quota of 15, $12 per sale at the quota, $16 per sale above it.<pre>Step 1: INPUT sales\nStep 2: INPUT quota\nStep 3: IF sales &lt; quota THEN\n          rate = 8\n        ELSE IF sales = quota THEN\n          rate = 12\n        ELSE\n          rate = 16\nStep 4: commission = rate * sales\nStep 5: OUTPUT commission\nStep 6: STOP</pre><b>Test</b> with quota 15: 10 gives <b>80</b>; 15 gives <b>180</b>; 20 gives <b>320</b>. Try a value below, at and above the limit. Only one path is taken in each run (mutual exclusion).",
      "<b>Commission for the whole staff</b> (repetition). The number of repetitions is known, so the book uses LOOP ... times.<pre>Step 1: INPUT numSalespeople\nStep 2: LOOP numSalespeople times\n   a. INPUT sales\n   b. IF sales &lt; quota THEN rate = 8\n      ELSE IF sales = quota THEN\n        rate = 12\n      ELSE rate = 16\n   c. commission = rate * sales\n   d. OUTPUT commission\nStep 3: STOP</pre>The quota is 15.",
      "<b>Mistake in the book's flowchart of this example:</b> it starts with Count = 1, adds 1 at the end of each pass and repeats while Count &lt; NumSalesperson. With 3 people it handles only <b>2</b>. Write <b>Count ≤ NumSalesperson</b>, or start with Count = 0.",
      "<b>Check the input:</b> the book says all input should be tested to be reasonable, for example a negative number of sales must be refused. Exam 2021/22 asked for exactly this (a height of zero or less).",
      "The exercise list at the end of the chapter (11 problems) is the same as <b>Exercise 3</b>, solved in this lecture. Two of them came in finals: rectangle and circle (Exam 2024/25), factorial (Exam 2022/23). <b>Solve all 11.</b>"
     ]
    }
   ],
   "cards": [
    [
     "Algorithm (definition)",
     "A sequential solution of any problem, written in human understandable form. It requires a clear understanding of the problem."
    ],
    [
     "Algorithm is named after whom?",
     "The Persian mathematician Mohammad Al-Khwarizmi."
    ],
    [
     "Properties of an algorithm (6)",
     "Finiteness, properly defined, input, output, effectiveness, independent to any other programming language."
    ],
    [
     "Two phases of a programming task",
     "Problem solving phase (produce the algorithm) and implementation phase (write the program in a programming language)."
    ],
    [
     "Programming steps (7)",
     "1 Understand the problem, 2 Plan the logic, 3 Write the program, 4 Translate it into machine language, 5 Test it, 6 Put it into production, 7 Maintain it."
    ],
    [
     "Pseudocode",
     "An artificial and informal language that helps programmers develop algorithms. It is very similar to everyday English."
    ],
    [
     "Flowchart",
     "The diagrammatic (graphical) representation of an algorithm, using different symbols, shapes and arrows."
    ],
    [
     "Flowchart vs pseudocode",
     "A flowchart is a schematic description of an algorithm; pseudocode is a textual description."
    ],
    [
     "Merits of a flowchart (6)",
     "Easy to explain program logic; makes coding effective and faster; effective communication; different symbols used; serve as documentation; easy to detect, locate and remove bugs."
    ],
    [
     "Demerits of a flowchart (4)",
     "Time consuming and monotonous job; difficult to maintain; occupies space while documentation; translation to computer program is difficult."
    ],
    [
     "Oval, parallelogram, rectangle, diamond",
     "Oval = start or end. Parallelogram = input or output. Rectangle = process (calculation). Diamond = decision."
    ],
    [
     "Circle, arrow, open box with dashed line",
     "Circle = connector (flow from one page to another). Arrow = direction of logic. Open box = comment."
    ],
    [
     "Three algorithm constructs",
     "Sequence, selection (IF), repetition (loop)"
    ],
    [
     "IF-THEN-ELSE structure",
     "If condition then (true alternative) else (false alternative) endif. Only one alternative runs."
    ],
    [
     "Relational operators (6)",
     "> greater than, < less than, = equal to, ≥ greater than or equal to, ≤ less than or equal to, ≠ not equal to."
    ],
    [
     "Nested IF",
     "One of the alternatives within an IF-THEN-ELSE statement involves a further IF-THEN-ELSE. Used for more than two cases."
    ],
    [
     "Test for an even number",
     "N mod 2 = 0 (N % 2 = 0): the remainder after dividing by 2 is zero. Otherwise N is odd."
    ],
    [
     "Largest of many numbers, the short method",
     "MAX = first number. Then for every other number N: if N > MAX then MAX = N. Print MAX at the end."
    ],
    [
     "Three parts of a counter loop",
     "Start value before the loop (Count = 1), condition (Count <= N), change inside the loop (Count = Count + 1)."
    ],
    [
     "Start values: sum, counter, factorial",
     "Sum = 0, Count = 0 (or 1), Fact = 1. A product must never start with 0."
    ],
    [
     "Three problem-solving approaches",
     "Analytic: mathematics and physics (formulas). Algorithmic: simple kinds of problems, by programmers. Heuristic: complex problems."
    ],
    [
     "Four phases of algorithmic problem solving",
     "Problem, reasoning (inputs, outputs, processes), solution (flowchart or pseudocode), test (desk checking)."
    ]
   ],
   "qa": [
    [
     "An employee is paid at his rate for the first 30 hours and two times the normal rate for each hour over 30. Compute the wage of the employee.",
     "Input: hours H and Rate. Output: Pay. Steps: 1 Start. 2 Input H, Rate. 3 If H <= 30 then Pay = H * Rate, else Extra = H - 30 and Pay = 30*Rate + 2*Rate*Extra, endif. 4 Print Pay. 5 End. In the flowchart the IF is a diamond with two calculation rectangles that meet before Print. Test: H = 36, Rate = 20 gives 600 + 240 = 840; H = 25 gives 500.",
     "Sheet 3"
    ],
    [
     "Write pseudo code: ask a user to enter a number. Between 0 and 10 write blue, between 10 and 20 write red, between 20 and 30 write green; any other number is not a correct color option.",
     "1 Start. 2 Print \"Enter a number\". 3 Input N. 4 If N < 0 or N > 30 then print \"It is not a correct color option\", else if N <= 10 then print \"blue\", else if N <= 20 then print \"red\", else print \"green\", endif. 5 End. The limits 10 and 20 are in two groups in the question; here 10 is blue and 20 is red. Test: 7 blue, 15 red, 30 green, 31 not a correct option.",
     "Sheet 3"
    ],
    [
     "Write pseudo code that will count all the even numbers up to a user defined stopping point.",
     "1 Start. 2 Input Stop. 3 Count = 0. 4 Num = 1. 5 While Num <= Stop do: 6 if Num mod 2 = 0 then Count = Count + 1, endif; 7 Num = Num + 1. 8 End while. 9 Print Count. 10 End. Test: Stop = 7 gives 3 (the numbers 2, 4, 6); Stop = 10 gives 5. To count means to add 1, not to add the number itself.",
     "Sheet 3"
    ],
    [
     "Write pseudo code that will calculate a running sum. The user enters numbers that are added to the sum; when a negative number is encountered, stop and write out the final result.",
     "1 Start. 2 Sum = 0. 3 Input N. 4 While N >= 0 do: 5 Sum = Sum + N; 6 Input N. 7 End while. 8 Print Sum. 9 End. The second Input inside the loop is necessary: without it N never changes and the loop never ends. Test: 5, 12, 3, -1 gives 20; the -1 is not added.",
     "Sheet 3"
    ],
    [
     "Take a depth in kilometers inside the earth, compute and print the temperature in degrees Celsius and Fahrenheit: Celsius = 10 (depth) + 20 and Fahrenheit = 1.8 (Celsius) + 32.",
     "1 Start. 2 Input Depth. 3 C = 10 * Depth + 20. 4 F = 1.8 * C + 32. 5 Print C, F. 6 End. Flowchart: oval, parallelogram (input), two rectangles, parallelogram (print), oval. C must be calculated first because F uses it. Test: Depth = 3 gives C = 50 and F = 122.",
     "Sheet 3"
    ],
    [
     "Write pseudo code that reads in three numbers and writes them all in sorted order.",
     "1 Start. 2 Input A, B, C. 3 If A > B then exchange A and B (T = A, A = B, B = T). 4 If B > C then exchange B and C. 5 If A > B then exchange A and B again. 6 Print A, B, C. 7 End. Test: 9, 5, 2 becomes 5, 9, 2, then 5, 2, 9, then 2, 5, 9.",
     "Sheet 3"
    ],
    [
     "Explain the two phases of a programming task.",
     "Problem solving phase: produce an ordered sequence of steps that describe the solution of the problem; this sequence is called an algorithm. Start with a general algorithm (pseudocode can be used) and refine it into a detailed one. Implementation phase: implement the program in some programming language."
    ],
    [
     "Name the main flowchart symbols and the use of each.",
     "Oval: start and end. Parallelogram: input and output. Rectangle: processing, such as a calculation. Diamond: decision, with a Yes and a No route. Circle: connector from one page to another. Arrow (flow line): direction of the logic. Open box with a dashed line: comment. Lecture 9 also uses a hybrid shape for output."
    ],
    [
     "Define pseudocode and flowchart, and give the difference between them.",
     "Pseudocode is an artificial and informal language that helps programmers develop algorithms; it is similar to everyday English. A flowchart is the diagrammatic representation of an algorithm using symbols and arrows. Difference: pseudocode is a textual description, a flowchart is a schematic one. Both plan the logic before coding, so language syntax is not a concern."
    ]
   ],
   "quiz": [
    {
     "q": "In a flowchart, an input or output instruction is represented by ……………?",
     "o": [
      [
       "diamond",
       "A diamond holds a condition with Yes and No exits. It decides; it does not read or print anything."
      ],
      [
       "rectangle",
       "A rectangle holds a process such as a calculation, for example Sum = a + b."
      ],
      [
       "parallelogram",
       "Correct. The parallelogram is the input/output symbol of Lecture 8 and LAB 1."
      ],
      [
       "circle",
       "A circle is the connector: it shows that the flow continues in another place or page."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "What is an algorithm?",
     "o": [
      [
       "flowchart",
       "A flowchart is only one way to draw an algorithm; the algorithm is the solution itself."
      ],
      [
       "decision",
       "A decision is one kind of step inside an algorithm, drawn as a diamond."
      ],
      [
       "flowchart or pseudocode",
       "These are the two tools that describe an algorithm, not the definition of the algorithm."
      ],
      [
       "Step by step instructions used to solve a problem",
       "Correct. It is a sequential solution of a problem written as ordered steps."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "In a flowchart, a calculation (process) is represented by ……………?",
     "o": [
      [
       "diamond",
       "A diamond tests a condition and gives two routes; no value is calculated and stored in it."
      ],
      [
       "rectangle",
       "Correct. A rectangle denotes a process to be carried out, e.g. addition or division."
      ],
      [
       "parallelogram",
       "A parallelogram is for reading data in or printing results out, not for calculating them."
      ],
      [
       "circle",
       "A circle is the connector symbol that joins parts of a flowchart; it holds no operation."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "What is a Flowchart?",
     "o": [
      [
       "a way to design a text-based algorithm",
       "This describes pseudocode, which is text. The printed staff solution of Sheet 3 marks this choice, but Lecture 8 defines a flowchart as a diagram, so we keep the diagram."
      ],
      [
       "a diagram that represents a set of instructions",
       "Correct. Lecture 8: a flowchart is the diagrammatic representation of an algorithm."
      ],
      [
       "a specific programming language",
       "A flowchart has no language syntax; it is drawn before the program is written in a language."
      ],
      [
       "a scheme of instructions",
       "This is too vague and leaves out the main idea, that a flowchart is a drawing made of symbols."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "What are the three algorithm constructs?",
     "o": [
      [
       "Sequence, selection, repetition",
       "Correct. The course book (Ch. 8) names the three control structures of an algorithm: sequence, selection and repetition."
      ],
      [
       "Input, output, process",
       "The book lists these as the components of the reasoning phase. The printed staff solution of Sheet 3 marks this choice, which disagrees with the book."
      ],
      [
       "Input/output, decision, terminator",
       "These are names of flowchart symbols: parallelogram, diamond and oval."
      ],
      [
       "Loop, input/output, process",
       "Only the loop is a construct here; the other two are kinds of single steps."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "What shape represents the start and end of a flowchart?",
     "o": [
      [
       "Oval",
       "Correct. The oval denotes the beginning or end of the program."
      ],
      [
       "Rectangle",
       "The rectangle is used for the processing steps between the start and the end."
      ],
      [
       "Diamond",
       "The diamond is used for a decision and has two exits, while Start and End have one line only."
      ],
      [
       "Square",
       "A square is not one of the flowchart symbols of the lecture; the four-sided boxes are the rectangle and the parallelogram."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "What does this pseudocode do? print \"Hello\"",
     "o": [
      [
       "Prints the word \"Hello\" to the output",
       "Correct. Print shows the text between the quotes on the screen."
      ],
      [
       "Hello is print in pseudocode",
       "The words are reversed: print is the instruction and Hello is only the text to show."
      ],
      [
       "The code won't work",
       "Pseudocode is not run by a computer and has no strict syntax, and this line is clear to any reader."
      ],
      [
       "Nothing",
       "Print is an output instruction, so the word Hello appears as a result."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "The ……………. provides pictorial representation of given problem.",
     "o": [
      [
       "Algorithm",
       "An algorithm is the ordered steps of the solution, usually written in words."
      ],
      [
       "Pseudocode",
       "Pseudocode is an English-like text, so it describes the steps in words and not in pictures."
      ],
      [
       "Flowchart",
       "Correct. The flowchart solves the problem using figures, so it is the picture."
      ],
      [
       "All of these",
       "Two of the three are text. Only the flowchart is a drawing, so \"all\" is too much."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "…………… is a symbol used connects two symbols of flowchart.",
     "o": [
      [
       "Circle",
       "The circle joins the flow from one page to another. Between two symbols we draw a flow line."
      ],
      [
       "Rectangle",
       "The rectangle is itself one of the symbols being connected; it holds a process."
      ],
      [
       "Diamond",
       "The diamond is a decision; its two exits are drawn with the connecting symbol asked for here."
      ],
      [
       "Arrow",
       "Correct. The arrow (flow line) joins two symbols and shows the direction of the logic."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "The ……………. symbol is used to represent decision in flowchart.",
     "o": [
      [
       "diamond",
       "Correct. The diamond checks a logical condition and gives a Yes route and a No route."
      ],
      [
       "rectangle",
       "The rectangle has one exit only, so it cannot show two routes; it is for processing."
      ],
      [
       "parallelogram",
       "The parallelogram reads or prints a value and then the flow goes on in one direction."
      ],
      [
       "circle",
       "The circle only marks where the drawing continues; no condition is tested in it."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "When an algorithm is written in a programming language, it becomes a ……………….?",
     "o": [
      [
       "flowchart",
       "A flowchart is what we get when the algorithm is drawn with symbols, not coded."
      ],
      [
       "program",
       "Correct. The implementation phase turns the algorithm into a program in some programming language."
      ],
      [
       "pseudocode",
       "Pseudocode is informal and close to English; it is not a programming language."
      ],
      [
       "syntax",
       "Syntax is the set of writing rules of a language, not the thing that is written."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "A flow chart should be drawn from the …………… to the…………….. of the page",
     "o": [
      [
       "top to the bottom",
       "Correct. Start is at the top, End is at the bottom, and the arrows go down between them."
      ],
      [
       "left to the right",
       "Only the two branches of a decision spread sideways; the main flow is not drawn across the page."
      ],
      [
       "right to the left",
       "No flowchart in the lecture runs in this direction; it would be against the normal reading order."
      ],
      [
       "bottom to the top",
       "Only the return arrow of a loop goes up; the chart itself starts at the top."
      ]
     ],
     "a": 0,
     "src": "Sheet 3"
    },
    {
     "q": "What is the difference between a flowchart and a pseudocode?",
     "o": [
      [
       "A flowchart is a diagram while the pseudocode is written in a programming language",
       "The first half is true, but pseudocode is informal English-like text and not a programming language."
      ],
      [
       "A flowchart is a schematic description of an algorithm, while pseudocode is a textual description of an algorithm",
       "Correct. Both describe the same algorithm, one with a drawing and the other with text."
      ],
      [
       "A flowchart is textual but the pseudocode is a diagram",
       "The two are exchanged here: the flowchart is the diagram and the pseudocode is the text."
      ],
      [
       "A flowchart and a pseudocode are the same",
       "They can describe the same algorithm, but in different forms: symbols against sentences."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "What is printed?<pre>X = 4\nY = X * 3\nX = Y - 5\nPrint X, Y</pre>",
     "o": [
      [
       "4 12",
       "This keeps the first value of X. The third line replaces 4 by Y - 5 = 7."
      ],
      [
       "12 7",
       "The values are right but in the wrong order: Print X, Y shows X first."
      ],
      [
       "7 12",
       "Correct. Y = 4 * 3 = 12, then X = 12 - 5 = 7. Y does not change afterwards."
      ],
      [
       "7 21",
       "This recalculates Y with the new X. A stored value does not change by itself when X changes."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is printed?<pre>S = 0\nI = 1\nWhile I &lt;= 4 do\n  S = S + I * I\n  I = I + 1\nEnd while\nPrint S</pre>",
     "o": [
      [
       "14",
       "14 = 1 + 4 + 9 stops at I = 3, but the condition I ≤ 4 also lets I = 4 in."
      ],
      [
       "30",
       "Correct. 1 + 4 + 9 + 16 = 30; then I = 5 and the condition is false."
      ],
      [
       "10",
       "10 = 1 + 2 + 3 + 4 adds I itself, while the loop adds I * I."
      ],
      [
       "55",
       "55 also adds 5 * 5 = 25, but for I = 5 the condition I ≤ 4 is already false."
      ]
     ],
     "a": 1
    },
    {
     "q": "An employee is paid 15 per hour for the first 30 hours and two times the rate for each hour over 30. He worked 38 hours. What is his wage?",
     "o": [
      [
       "570",
       "38 × 15 = 570 pays all hours at the normal rate and forgets the double rate for the 8 extra hours."
      ],
      [
       "1140",
       "38 × 30 = 1140 pays every hour at the double rate, but the first 30 hours are normal."
      ],
      [
       "450",
       "30 × 15 = 450 is only the pay of the first 30 hours; the 8 extra hours are missing."
      ],
      [
       "690",
       "Correct. 30 × 15 = 450 and 8 × 30 = 240, so the total is 690."
      ]
     ],
     "a": 3
    },
    {
     "q": "The algorithm of the largest of three numbers (nested IF of the lecture) gets N1 = 4, N2 = 9, N3 = 12. Which tests are made, and what are the answers?",
     "o": [
      [
       "N1 &gt; N2: No, then N2 &gt; N3: No, so MAX = N3",
       "Correct. 4 &gt; 9 is false, so we go to the else side; 9 &gt; 12 is false, so MAX = N3 = 12."
      ],
      [
       "N1 &gt; N2: No, then N1 &gt; N3: No, so MAX = N3",
       "The result is right, but N1 &gt; N3 is tested only on the Yes side of the first diamond."
      ],
      [
       "N1 &gt; N2: No, so MAX = N2 at once",
       "After the first No we only know that N2 beats N1; N2 must still be compared with N3."
      ],
      [
       "All of N1 &gt; N2, N1 &gt; N3 and N2 &gt; N3 are tested",
       "Each run goes through one side of the first IF, so only two of the three tests are made."
      ]
     ],
     "a": 0
    },
    {
     "q": "In which phase of a programming task is the algorithm produced?",
     "o": [
      [
       "The implementation phase",
       "In this phase the algorithm already exists and is turned into a program in a programming language."
      ],
      [
       "The problem solving phase",
       "Correct. It produces an ordered sequence of steps that describe the solution, called an algorithm."
      ],
      [
       "The testing step",
       "Testing checks a program that is already written; it comes after the translation step in LAB 1."
      ],
      [
       "The maintaining step",
       "Maintaining is the last step of the cycle, when the program is already in production."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the programming steps of LAB 1, which step comes directly after \"Write the program\"?",
     "o": [
      [
       "Test the program",
       "Testing is one step later: the computer can only run the program after it is translated."
      ],
      [
       "Plan the logic",
       "Planning with flowcharts and pseudocode comes before the writing, as step 2."
      ],
      [
       "Translate the program into machine language",
       "Correct. The order is write, translate, test, put into production, maintain."
      ],
      [
       "Put the program into production",
       "Production comes only after the program has been translated and tested."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which one is a property of an algorithm in the lecture?",
     "o": [
      [
       "It is written for one programming language",
       "The opposite is listed: an algorithm is independent to any other programming language."
      ],
      [
       "It must contain a loop",
       "Many algorithms, such as the sum of two numbers, have no loop at all."
      ],
      [
       "It must be drawn with symbols",
       "Drawing belongs to the flowchart; an algorithm can be written as plain steps."
      ],
      [
       "Finiteness",
       "Correct. The six are finiteness, properly defined, input, output, effectiveness and independence of the language."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which problem-solving approach is used in the case of complex problems?",
     "o": [
      [
       "The analytic approach",
       "The analytic approach uses formulas, as in mathematics and physics problems."
      ],
      [
       "The heuristic approach",
       "Correct. The book gives the heuristic approach to complex problems."
      ],
      [
       "The algorithmic approach",
       "The algorithmic approach is for simple kinds of problems that have a normal solution."
      ],
      [
       "Desk checking",
       "Desk checking is the test phase, not an approach for solving problems."
      ]
     ],
     "a": 1
    },
    {
     "q": "A flowchart sets Count = 1, processes one person, adds 1 to Count, and repeats while Count &lt; N. For N = 3, how many people are processed?",
     "o": [
      [
       "1",
       "The loop does repeat once: after the first pass Count is 2, and 2 is less than 3."
      ],
      [
       "3",
       "Three passes need the condition Count ≤ 3, or a start from Count = 0."
      ],
      [
       "2",
       "Correct. After pass 1 Count = 2 (repeat), after pass 2 Count = 3 and 3 &lt; 3 is false."
      ],
      [
       "4",
       "The loop stops too early, not too late: it never reaches a fourth person."
      ]
     ],
     "a": 2
    },
    {
     "q": "A sequential solution of any problem",
     "o": [
      [
       "Code",
       "Code is the algorithm after it is written in a programming language (L8, Using algorithm and flowchart in coding)."
      ],
      [
       "Algorithm",
       "Correct. An algorithm is a sequential solution of any problem, written in human understandable form (L8, What is an algorithm?)."
      ],
      [
       "Flowchart",
       "A flowchart is the diagrammatic representation of an algorithm, its drawing (L8, What is flowchart?)."
      ],
      [
       "Compiler",
       "A compiler translates a high level program into machine language (L7, Compiler)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24"
    }
   ]
  },
  {
   "n": 9,
   "title": "Python 1: Basics, Strings, Numbers, Lists and Dictionaries",
   "notes": [
    {
     "h": "What Python is, and your first two programs",
     "pts": [
      "<b>Is this in the exam?</b> No paper we have (five finals and the midterms) asks a Python question. It is <b>lab work</b> (LAB 4, LAB 5, LAB 6, LAB 7), it is Chapter 9 of the course book and Python is an objective of this year's course, so it can still enter a new exam or a lab test.",
      "<b>What is Python?</b> Three points of the slides: (1) <b>Beginner-friendly</b>: its syntax resembles English, so newcomers grasp it quickly. (2) <b>Versatile</b>: from web development to AI, its applications span numerous fields. (3) <b>Community-driven</b>: a vast supportive community and extensive libraries make complex tasks simpler.",
      "<b>From flowchart to code.</b> The flowchart that prints \"Hello World!\" has three shapes joined by arrows: oval <b>START</b>, parallelogram <b>Print Hello World!</b>, oval <b>STOP</b>. In Python the whole program is one line: <code>print(\"Hello World!\")</code>",
      "<b>Your first Python program</b>, three steps: (1) Open editor. (2) Write code. (3) Run program.<pre>name = input(\"Enter your name: \")\nprint(\"Hello, \" + name + \"!\")</pre>Output:<pre>Enter your name: Mona\nHello, Mona!</pre><code>input()</code> shows a message and waits for the user, <code>=</code> stores what was typed in the variable <code>name</code>, and <code>+</code> joins strings together.",
      "<b>Pseudocode of the greeting program:</b> (1) Start. (2) Display \"Enter your name:\". (3) Get user input and store it in name, display \"Hello, name!\". (4) End.",
      "<b>Area of a square calculator.</b> The slide has three steps: Get input, Calculate, Display.<pre>side_length = float(\n    input(\"Enter side length: \"))\narea = side_length * side_length\nprint(\"Area:\", area)</pre>Output:<pre>Enter side length: 4\nArea: 16.0</pre>What comes from <code>input()</code> is always <b>text</b> ‡, so <code>float()</code> changes it to a number before we multiply. That is also why the answer is 16.0 and not 16.",
      "<b>Next steps in Python:</b> (1) <b>Learn basics</b>: variables, loops and functions. (2) <b>Practice</b>: solve coding challenges. (3) <b>Build projects</b>: small programs and applications. (4) <b>Join community</b>: engage with other learners and seek help when needed."
     ]
    },
    {
     "h": "Data types, and how to write a string",
     "pts": [
      "The labs list <b>five groups</b> of data types (table). LAB 5 covers strings, LAB 6 covers numbers, LAB 7 covers lists and dictionaries. Tuple, range, set and frozenset are only named.",
      "A <b>variable</b> is created when you assign a value to it. You do not write its type; <code>type(x)</code> tells you the type.",
      "<b>Assign a string to a variable:</b> put the text between quotes, double or single.<pre>a = \"Hello\"\nprint(a)</pre>Output:<pre>Hello</pre>",
      "<b>Multiline string:</b> use <b>three quotes</b> (single or double) at the start and at the end. The line breaks are kept (the lab's text, last word left out).<pre>a = \"\"\"Lorem ipsum dolor sit amet,\nconsectetur adipiscing elit,\nsed do eiusmod tempor incididunt\nut labore et dolore magna.\"\"\"\nprint(a)</pre>Output:<pre>Lorem ipsum dolor sit amet,\nconsectetur adipiscing elit,\nsed do eiusmod tempor incididunt\nut labore et dolore magna.</pre>",
      "<b>Access one character:</b> use square brackets with its position (index). <b>The first character has position 0</b>, so index 1 is the second character.<pre>a = \"Hello, World!\"\nprint(a[1])</pre>Output:<pre>e</pre>",
      "Every character has two indexes: from the front starting at 0, and from the back starting at -1 (the last character).<pre> H   e   l   l   o\n 0   1   2   3   4\n-5  -4  -3  -2  -1</pre>",
      "<b>Names of variables:</b> a name may contain only letters, digits and the underscore _, and it must not start with a digit. So <code>side_length</code> and <code>txt1</code> are valid, but <code>1txt</code> and <code>Modern#Academy</code> are not. The rule is the same in C++, and the final 2021/22 asked about the name Modern#Academy there ‡"
     ],
     "table": [
      [
       "Group",
       "Types"
      ],
      [
       "1. Text type",
       "str"
      ],
      [
       "2. Numeric types",
       "int, float, complex"
      ],
      [
       "3. Sequence types",
       "list, tuple, range"
      ],
      [
       "4. Mapping type",
       "dict"
      ],
      [
       "5. Set types",
       "set, frozenset"
      ]
     ]
    },
    {
     "h": "Slicing: taking a part of a string",
     "pts": [
      "The <b>slice syntax</b> returns a range of characters: write the start index and the end index separated by a colon, <code>b[start:end]</code>.",
      "<b>The start is included, the end is not.</b> <code>b[2:5]</code> takes positions 2, 3 and 4.<pre>b = \"Hello, World!\"\nprint(b[2:5])</pre>Output:<pre>llo</pre>",
      "<b>Three short forms:</b> leave out the start and the range starts at the first character; leave out the end and it goes to the end; use <b>negative indexes</b> to start the slice from the end of the string.<pre>b = \"Hello, World!\"\nprint(b[:5])\nprint(b[2:])\nprint(b[-5:-2])</pre>Output:<pre>Hello\nllo, World!\norl</pre>",
      "<b>Trace of <code>b[-5:-2]</code>.</b> Count from the back: ! is -1, d is -2, l is -3, r is -4, o is -5. Take from -5 up to but not including -2: o, r, l. So the answer is <b>orl</b>, without the d.",
      "<b>Quick check:</b> with positive indexes in order, the number of characters is end - start (while both are inside the string): 5 - 2 = 3 characters ‡"
     ],
     "fig": [
      "ic-slice"
     ],
     "figAt": {
      "ic-slice": 2
     },
     "figH": {
      "ic-slice": "The slice ruler: move the start and the end"
     }
    },
    {
     "h": "String methods",
     "pts": [
      "A <b>method</b> is called with a dot after the string: <code>txt.upper()</code>. The exception in the table is <code>len(txt)</code>, where the string goes inside the brackets.",
      "Case and replace examples of LAB 5:<pre>print(\"Hello World\".upper())\nprint(\"Hello WORLD\".lower())\nprint(\"HELLO WORLD\".isupper())\nprint(\"HELLO WORLD\".islower())\ntxt = \"I like Python\"\nprint(txt.replace(\"I\",\"WE\"))</pre>Output:<pre>HELLO WORLD\nhello world\nTrue\nFalse\nWE like Python</pre>",
      "<b>index()</b> gives the position where the value starts. In this text the w of welcome is at position 7, because H is 0 and the comma and the space are counted too.<pre>txt = \"Hello, welcome to\"\ntxt = txt + \" my world.\"\nprint(txt.index(\"welcome\"))</pre>Output:<pre>7</pre>",
      "<b>count(), len() and find()</b> (the text is \"I love apples, apple are my favorite fruit\"):<pre>txt = \"I love apples, apple are\"\ntxt = txt + \" my favorite fruit\"\nprint(txt.count(\"fruit\"))\nprint(len(txt))\nprint(txt.find(\"favorite\"))</pre>Output:<pre>1\n42\n28</pre><code>len()</code> counts everything: letters, spaces and the comma. In the same text <code>txt.count(\"apple\")</code> is 2, because \"apples\" contains \"apple\".",
      "<b>find() or index()?</b> The table describes both with the same words. The difference: if the value is not there, <code>find()</code> returns <b>-1</b>, but <code>index()</code> stops the program with a ValueError ‡",
      "<b>The original string does not change.</b> A method returns a new string, so store it (<code>x = txt.upper()</code>) if you need it later. A string cannot be edited in place: <code>a[0] = \"J\"</code> is a TypeError ‡"
     ],
     "table": [
      [
       "Method",
       "Description"
      ],
      [
       "upper()",
       "Converts a string into upper case"
      ],
      [
       "lower()",
       "Converts a string into lower case"
      ],
      [
       "isupper()",
       "Returns True if all characters in the string are upper case (only letters are checked: the space in \"HELLO WORLD\" does not matter ‡)"
      ],
      [
       "islower()",
       "Returns True if all characters in the string are lower case"
      ],
      [
       "replace()",
       "Returns a string where a specified value is replaced with a specified value"
      ],
      [
       "index()",
       "Searches the string for a specified value and returns the position of where it was found"
      ],
      [
       "count()",
       "Returns the number of times a specified value occurs in a string"
      ],
      [
       "len()",
       "Returns the number of characters in the string"
      ],
      [
       "find()",
       "Searches the string for a specified value and returns the position of where it was found"
      ]
     ],
     "fig": [
      "ic-str-methods"
     ],
     "figAt": {
      "ic-str-methods": 3
     },
     "figH": {
      "ic-str-methods": "Methods on the lab's sentence, box by box"
     }
    },
    {
     "h": "Escape characters, and the LAB 5 exercises solved",
     "pts": [
      "To insert characters that are <b>illegal in a string</b>, use an <b>escape character</b>: a backslash <code>\\ </code> followed by the character you want to insert.",
      "<b>The problem:</b> a double quote inside a string that is surrounded by double quotes. <code>txt = \"We are the so-called \"Vikings\" from the north.\"</code> gives <b>SyntaxError: invalid syntax</b>, because Python thinks the string ended before Vikings.",
      "<b>The fix</b> is <code>\\\"</code> (the lab prints the whole sentence, shortened here):<pre>txt = \"the so-called \\\"Vikings\\\"\"\nprint(txt)</pre>Output:<pre>the so-called \"Vikings\"</pre>",
      "Four codes of the table at work:<pre>print(\"one\\ntwo\")\nprint(\"a\\tb\")\nprint('It\\'s')\nprint(\"C:\\\\new\")</pre>Output:<pre>one\ntwo\na\tb\nIt's\nC:\\new</pre>",
      "<b>LAB 5 exercise 1.</b> Given \"Hello World\", print H e W o, then HeWo. The indexes are H = 0, e = 1, W = 6 (the space is 5), o = 7.<pre>txt = \"Hello World\"\nprint(txt[0],txt[1],txt[6],txt[7])\nprint(txt[0]+txt[1]+txt[6]+txt[7])</pre>Output:<pre>H e W o\nHeWo</pre>A <b>comma</b> in print puts a space between the values; <b>+</b> joins them with nothing between.",
      "<b>LAB 5 exercise 2.</b> Given \"I love python\", print I LEVE PYTHEN: replace every o with e, then change to upper case.<pre>txt = \"I love python\"\nx = txt.replace(\"o\",\"e\")\ny = x.upper()\nprint(y)</pre>Output:<pre>I LEVE PYTHEN</pre>",
      "<b>LAB 5 exercise 3.</b> From \"I LEARN\" and \"PYTHON EVERY DAY \" print learn python. After lower(), <code>x</code> is \"i learn\": i = 0, space = 1, so learn is positions 2 to 6, that is [2:7]. The word python is positions 0 to 5, that is [:6].<pre>txt1 = \"I LEARN\"\ntxt2 = \"PYTHON EVERY DAY \"\nx = txt1.lower()\ny = txt2.lower()\nprint(x[2:7],y[:6])</pre>Output:<pre>learn python</pre>"
     ],
     "table": [
      [
       "Code",
       "Result"
      ],
      [
       "\\'",
       "Single Quote"
      ],
      [
       "\\\\",
       "Backslash"
      ],
      [
       "\\n",
       "New Line"
      ],
      [
       "\\t",
       "Tab"
      ],
      [
       "\\b",
       "Backspace"
      ]
     ]
    },
    {
     "h": "Numbers: int, float, complex",
     "pts": [
      "Python has <b>three numeric types</b>: int, float, complex. Variables of numeric types are created when you assign a value to them.<pre>x = 1\ny = 2.8\nz = 1j\nprint(type(x))\nprint(type(y))\nprint(type(z))</pre>Output:<pre>&lt;class 'int'&gt;\n&lt;class 'float'&gt;\n&lt;class 'complex'&gt;</pre>",
      "<b>Int</b>, or integer, is a whole number, positive or negative, <b>without decimals, of unlimited length</b>. Lab examples: 1, 35656222554887711, -3255522.",
      "<b>Float</b>, or \"floating point number\", is a number, positive or negative, <b>containing one or more decimals</b>. Lab examples: 1.10, 1.0, -35.59. Note that 1.0 is a float, not an int.",
      "A float can also be a <b>scientific number with an \"e\"</b> to indicate the power of 10: 35e3 = 35 × 10<sup>3</sup>. Lab examples: 35e3, 12E4, -87.7e100. All three are floats, even without a decimal point.<pre>print(35e3)\nprint(12E4)\nprint(1.10)</pre>Output:<pre>35000.0\n120000.0\n1.1</pre>",
      "<b>Complex</b> numbers are written with a <b>\"j\" as the imaginary part</b>. Lab examples: 3+5j, 5j, -5j. (In mathematics the letter is usually i.)"
     ]
    },
    {
     "h": "Type conversion, and reading numbers from the user",
     "pts": [
      "Convert from one type to another with <code>int()</code>, <code>float()</code> and <code>complex()</code>:<pre>x = 1\ny = 2.8\na = float(x)\nb = int(y)\nc = complex(x)\nprint(a)\nprint(b)\nprint(c)</pre>Output:<pre>1.0\n2\n(1+0j)</pre>",
      "<b>int() cuts the decimals, it does not round:</b> int(2.8) is 2, not 3, and int(-2.8) is -2 ‡",
      "<b>Lab note:</b> you cannot convert complex numbers into another number type. <code>int(1j)</code> is a TypeError.",
      "<b>Why the labs always write float(input(...)):</b> input gives text. If the user types 5 and 3, then x + y on the texts is \"53\"; with int() or float() it is 8 or 8.0 ‡",
      "<b>LAB 6 exercise: circumference of a circle.</b> The lab solves it twice, with 3.14 and with <code>math.pi</code> (more accurate). For radius 3 (the lab spells it \"raduis\"; its messages are shortened here):<pre>import math\nr = float(input(\"Enter radius: \"))\nprint(2*3.14*r)\nprint(2*math.pi*r)</pre>Output:<pre>Enter radius: 3\n18.84\n18.84955592153876</pre>",
      "<b>LAB 6 exercise: perimeter of a rectangle</b> = 2(width + height):<pre>width = float(\n    input(\"Enter width: \"))\nheight = float(\n    input(\"Enter height: \"))\nprint(2*(width+height))</pre>Output:<pre>Enter width: 6.23\nEnter height: 4.12\n20.700000000000003</pre>By hand it is exactly 20.7. The extra ...003 is normal: a float is stored in binary, so some decimals are not exact ‡ <code>round(20.700000000000003, 2)</code> gives 20.7."
     ],
     "fig": [
      "ic-input-text"
     ],
     "figAt": {
      "ic-input-text": 3
     },
     "figH": {
      "ic-input-text": "5 and 3: is the answer 53 or 8?"
     }
    },
    {
     "h": "Built-in math functions and the math module",
     "pts": [
      "Python has <b>built-in math functions</b> that work directly, and an extensive <b>math module</b> that must be imported first. The table shows both groups.",
      "Built-in examples (min and max also accept a list):<pre>print(min(5, 10, 25))\nprint(max(5, 10, 25))\nprint(abs(-7.25))\nprint(pow(4, 3))</pre>Output:<pre>5\n25\n7.25\n64</pre>",
      "<b>round()</b> with one value gives the nearest integer; the second value is the number of decimals you want.<pre>print(round(7.5))\nprint(round(9.3))\nprint(round(6.355,2))</pre>Output:<pre>8\n9\n6.36</pre>",
      "<b>Exact halves go to the even number</b> in Python 3 ‡ So round(7.5) = 8, but round(2.5) = <b>2</b> and round(3.5) = 4. The lab only shows 7.5, where both rules give 8.",
      "<b>Importing.</b> With <code>import math</code> you write <code>math.sqrt(64)</code>. With <code>from math import*</code> you write <code>sqrt(64)</code> directly. With no import you get a NameError. The module also has constants such as <code>math.pi</code>.",
      "sqrt, floor, ceil, exp:<pre>from math import*\nprint(sqrt(64))\nprint(floor(2.7))\nprint(ceil(2.3))\nprint(exp(220))</pre>Output:<pre>8.0\n2\n3\n3.505790975238748e+95</pre>sqrt always gives a float (8.0). exp(220) is e<sup>220</sup>, written in scientific form.",
      "<b>log():</b> one value = <b>natural logarithm</b> (base e); two values = logarithm to the base you give.<pre>from math import*\nprint(log(2.7183))\nprint(log(2))\nprint(log(1))\nprint(log(8,2))\nprint(log(8))</pre>Output:<pre>1.0000066849139877\n0.6931471805599453\n0.0\n3.0\n2.0794415416798357</pre>Check: 2<sup>3</sup> = 8, so log(8,2) = 3.0. The lab's comment beside log(8) says \"log 8 to base 10\". That is wrong: 2.079 is the <b>natural</b> log. Base 10 is log10(8) = 0.903 ‡",
      "<b>What is the difference between ceil() and round()?</b> (LAB 6 question) <code>ceil()</code> always goes <b>up</b> to the next integer (the lab says \"to the highest integer\"), while <code>round()</code> goes to the <b>nearest</b> integer.<pre>from math import*\nprint(round(7.5))\nprint(round(7.3))\nprint(ceil(7.5))\nprint(ceil(7.3))</pre>Output:<pre>8\n7\n8\n8</pre>They differ at 7.3: round gives 7 and ceil gives 8. floor() always goes down."
     ],
     "table": [
      [
       "Function",
       "Description",
       "Needs import?"
      ],
      [
       "min()",
       "Find the lowest value in an iterable",
       "No"
      ],
      [
       "max()",
       "Find the highest value in an iterable",
       "No"
      ],
      [
       "round()",
       "Returns a floating point number that is a rounded version of the specified number, with the specified number of decimals (with no decimals asked, it gives an int ‡)",
       "No"
      ],
      [
       "abs()",
       "Returns the absolute (positive) value of the specified number",
       "No"
      ],
      [
       "pow()",
       "Returns the value of x to the power of y (x<sup>y</sup>)",
       "No"
      ],
      [
       "math.sqrt()",
       "Returns the square root of a number",
       "Yes"
      ],
      [
       "math.log()",
       "Returns the natural logarithm of a number, or the logarithm of number to base",
       "Yes"
      ],
      [
       "math.floor()",
       "Rounds a number down to the nearest integer",
       "Yes"
      ],
      [
       "math.ceil()",
       "Rounds a number up to the nearest integer",
       "Yes"
      ],
      [
       "math.exp()",
       "Returns E raised to the power of x",
       "Yes"
      ]
     ],
     "fig": [
      "ic-rounding"
     ],
     "figAt": {
      "ic-rounding": 7
     },
     "figH": {
      "ic-rounding": "int, round, floor and ceil on the number line"
     }
    },
    {
     "h": "Turning a formula into Python: two LAB 6 programs",
     "pts": [
      "<b>Program 1.</b> Read A, B and x, then compute \\[Y = B\\,X^{A} + \\sqrt{X^{5}}\\] \\[\\qquad + 20\\log(x) + 7e^{2x}\\] The method: compute each term in its own variable, then add them.",
      "The lab's solution (its messages \"Enter value of b: \" are shortened here):<pre>from math import*\nb = float(input(\"Enter b: \"))\na = float(input(\"Enter a: \"))\nx = float(input(\"Enter x: \"))\nc = b * pow(x, a)\nd = sqrt(pow(x,5))\ng = 20 * log(x)\nh = 7 * exp(2*x)\ny = c + d + g + h\nprint(y)</pre>Output:<pre>Enter b: 3\nEnter a: 4\nEnter x: 6\n1143295.5567531523</pre>",
      "<b>Check by hand</b> with B = 3, A = 4, x = 6: 3 × 6<sup>4</sup> = 3888; √(6<sup>5</sup>) = √7776 = 88.18; 20 ln 6 = 35.84; 7e<sup>12</sup> = 1139283.54. The sum is 1143295.56. Here log is the natural logarithm, as the lab's program uses it.",
      "The question also asks to print the received integers, and the lab's program prints only y. A full answer adds <code>print(a, b)</code> ‡",
      "<b>Program 2.</b> The quadratic formula \\[x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}\\] The ± becomes two lines, one with - and one with +. Corrected program:<pre>from cmath import*\na = float(input(\"Enter a: \"))\nb = float(input(\"Enter b: \"))\nc = float(input(\"Enter c: \"))\nd = pow(b,2) - (4*a*c)\nsol1 = (-b - sqrt(d)) / (2*a)\nsol2 = (-b + sqrt(d)) / (2*a)\nprint(sol1, sol2)</pre>Output:<pre>Enter a: 1\nEnter b: 5\nEnter c: 6\n(-3+0j) (-2+0j)</pre>The roots of x² + 5x + 6 = 0 are <b>-3 and -2</b>. Check: 9 - 15 + 6 = 0 and 4 - 10 + 6 = 0.",
      "<b>Lab error:</b> the lab's lines are <code>b = float(input(\"Enter value of a: \"))</code> and <code>a = float(input(\"Enter value of b: \"))</code>, so a and b are <b>swapped</b>. For the inputs 1, 5, 6 it solves 5x² + x + 6 = 0 and prints complex roots (-0.1 ± 1.09j) instead of -3 and -2 ‡",
      "<b>Why cmath?</b> The square root of a negative number is complex. <code>math.sqrt(-4)</code> stops with a ValueError, while <code>cmath</code> (complex math) gives an answer with j. That is why the roots print as (-3+0j) ‡"
     ],
     "formula": [
      "y = b*pow(x,a) + sqrt(pow(x,5)) + 20*log(x) + 7*exp(2*x)",
      "x = (-b - sqrt(d)) / (2*a)",
      "x = (-b + sqrt(d)) / (2*a)",
      "where d = pow(b,2) - (4*a*c)"
     ],
     "fig": [
      "ic-quadratic"
     ],
     "figAt": {
      "ic-quadratic": 6
     },
     "figH": {
      "ic-quadratic": "The quadratic program, corrected and as the lab wrote it"
     }
    },
    {
     "h": "Lists: what they are, creating and accessing",
     "pts": [
      "<b>Lists are used to store multiple items in a single variable.</b> They are written in square brackets.<pre>x = [\"apple\", \"banana\", \"cherry\"]\nprint(x)\nprint(type(x))</pre>Output:<pre>['apple', 'banana', 'cherry']\n&lt;class 'list'&gt;</pre>",
      "Lists are one of <b>4 built-in data types</b> used to store collections of data; the other 3 are <b>Tuple, Set and Dictionary</b>, all with different qualities and usage.",
      "List items are <b>ordered, changeable, and allow duplicate values</b>. <b>Ordered:</b> the items have a defined order, and that order will not change (unless you change it yourself, for example with sort() ‡). <b>Changeable:</b> we can change, add, and remove items in a list after it has been created. <b>Allow duplicates:</b> lists can have items with the same value.",
      "List items can be of <b>any data type</b>, and one list can contain <b>different data types</b> (lab example, shortened):<pre>list1 = [\"apple\", \"banana\"]\nlist2 = [1, 5, 7, 9, 3]\nlist3 = [True, False, False]\nlist4 = [\"abc\", 34, True, 40]\nprint(list1)\nprint(list2)\nprint(list3)\nprint(list4)</pre>Output:<pre>['apple', 'banana']\n[1, 5, 7, 9, 3]\n[True, False, False]\n['abc', 34, True, 40]</pre>",
      "<b>The list() constructor</b> also creates a list. Notice the <b>double round brackets</b>: list() takes one thing, here a tuple.<pre>x = list((\"apple\", \"banana\"))\nprint(x)</pre>Output:<pre>['apple', 'banana']</pre>",
      "<b>Access and range of indexes:</b> the same rules as strings. First item is 0, last is -1, and in [start:end] the end is not included (long lines are broken here to fit the screen).<pre>x = [\"apple\", \"banana\", \"cherry\",\n \"Mango\", \"Strawberry\",\n \"Watermelon\"]\nprint(x[1])\nprint(x[-1])\nprint(x[1:5])\nprint(x[-4:])\nprint(x[:5])\nprint(x[-4:-1])</pre>Output:<pre>banana\nWatermelon\n['banana', 'cherry', 'Mango',\n 'Strawberry']\n['cherry', 'Mango', 'Strawberry',\n 'Watermelon']\n['apple', 'banana', 'cherry',\n 'Mango', 'Strawberry']\n['cherry', 'Mango', 'Strawberry']</pre><code>x[:]</code> returns the whole list.",
      "<b>LAB 7 exercise: nested list</b> (a list inside a list). Which expression returns the z in baz? The lab draws three rows of boxes: x has 10, a pointer, foo; the pointer leads to 3.141, 20, a pointer; that leads to 30, baz, 2.718. Go in one step at a time:<pre>x = [10,\n  [3.141, 20, [30, 'baz', 2.718]],\n  'foo']\nprint(x[1][2])\nprint(x[1][2][1])\nprint(x[1][2][1][2])</pre>Output:<pre>[30, 'baz', 2.718]\nbaz\nz</pre>So the answer is <b>x[1][2][1][2]</b>: the inner list, its inner list, the word baz, its third letter."
     ],
     "fig": [
      "ic-nested-list"
     ],
     "figAt": {
      "ic-nested-list": 6
     },
     "figH": {
      "ic-nested-list": "Find the z in baz, one bracket at a time"
     }
    },
    {
     "h": "Lists: change, add and remove items",
     "pts": [
      "<b>Change one item:</b> refer to its index number.<pre>x = [\"apple\", \"banana\", \"cherry\"]\nx[1] = \"Mango\"\nprint(x)</pre>Output:<pre>['apple', 'Mango', 'cherry']</pre>",
      "<b>Change a range:</b> define a list with the new values and refer to the range of index numbers. [1:3] means positions 1 and 2, so banana and cherry are replaced (long lines are broken here to fit the screen).<pre>x = [\"apple\", \"banana\", \"cherry\",\n  \"orange\", \"kiwi\", \"Strawberry\"]\nx[1:3] = [\"Mango\", \"watermelon\"]\nprint(x)</pre>Output:<pre>['apple', 'Mango', 'watermelon',\n 'orange', 'kiwi', 'Strawberry']</pre>",
      "<b>append()</b> adds an item to the <b>end</b>.<pre>x = [\"apple\", \"banana\", \"cherry\"]\nx.append(\"orange\")\nprint(x)</pre>Output:<pre>['apple', 'banana', 'cherry',\n 'orange']</pre>",
      "<b>insert()</b> adds an item <b>at a specified index</b>; the items after it move one place.<pre>x = [\"apple\", \"banana\", \"cherry\"]\nx.insert(2, \"orange\")\nprint(x)</pre>Output:<pre>['apple', 'banana', 'orange',\n 'cherry']</pre>",
      "<b>extend()</b> appends the elements of another list to the current list.<pre>x = [\"apple\", \"banana\", \"cherry\"]\ny = [\"mango\", \"pineapple\",\n     \"papaya\"]\nx.extend(y)\nprint(x)</pre>Output:<pre>['apple', 'banana', 'cherry',\n 'mango', 'pineapple', 'papaya']</pre>If you used append(y) instead, the whole list y would go in as <b>one</b> item: [1, 2] with append([3, 4]) becomes [1, 2, [3, 4]] ‡",
      "<b>remove()</b> removes the specified <b>item</b> (by its value). If the value appears more than once, it removes the <b>first occurrence</b> only.<pre>x = [\"apple\", \"banana\", \"cherry\",\n     \"banana\", \"kiwi\"]\nx.remove(\"banana\")\nprint(x)</pre>Output:<pre>['apple', 'cherry', 'banana',\n 'kiwi']</pre>",
      "<b>pop()</b> removes the specified <b>index</b>. With no index it removes the <b>last</b> item.<pre>x = [\"apple\", \"banana\", \"cherry\"]\nx.pop(1)\nprint(x)\nx.pop()\nprint(x)</pre>Output:<pre>['apple', 'cherry']\n['apple']</pre>",
      "<b>del x[0]</b> also removes the specified index. <b>clear()</b> empties the list: the list still remains, but it has no content.<pre>x = [\"apple\", \"banana\", \"cherry\"]\ndel x[0]\nprint(x)\nx.clear()\nprint(x)</pre>Output:<pre>['banana', 'cherry']\n[]</pre>",
      "<b>del x</b> (no index) deletes the list <b>completely</b>. Using x afterwards is an error:<pre>x = [\"apple\", \"banana\", \"cherry\"]\ndel x\nprint(x)</pre>Output:<pre>NameError: name 'x' is not defined</pre>"
     ],
     "fig": [
      "ic-list-ops"
     ],
     "figAt": {
      "ic-list-ops": 8
     },
     "figH": {
      "ic-list-ops": "Run each line on the list and watch it change"
     }
    },
    {
     "h": "Lists: sort, reverse, all the methods, and the exercises",
     "pts": [
      "<b>sort()</b> sorts the list <b>alphanumerically, ascending, by default</b>.<pre>x = [\"orange\", \"mango\", \"kiwi\",\n     \"pineapple\", \"banana\"]\nx.sort()\nprint(x)\nprint(x[0])</pre>Output:<pre>['banana', 'kiwi', 'mango',\n 'orange', 'pineapple']\nbanana</pre>",
      "<b>To sort descending</b>, use the keyword argument <b>reverse = True</b>:<pre>x = [100, 50, 65, 82, 23]\nx.sort()\nprint(x)\nx.sort(reverse = True)\nprint(x)</pre>Output:<pre>[23, 50, 65, 82, 100]\n[100, 82, 65, 50, 23]</pre>",
      "<b>reverse()</b> turns the current order around. The lab says it \"reverses the sorting order of the elements\", but it <b>does not sort</b>: look at the output, it is only the original list read from the end ‡<pre>x = [\"orange\", \"mango\", \"kiwi\",\n     \"pineapple\", \"banana\"]\nx.reverse()\nprint(x)</pre>Output:<pre>['banana', 'pineapple', 'kiwi',\n 'mango', 'orange']</pre>",
      "<b>sort() and reverse() change the list itself</b> and return nothing. So <code>x = x.sort()</code> is a mistake: x becomes None ‡",
      "The last three methods of the table:<pre>x = [5, 8, 5, 2]\nprint(x.count(5))\nprint(x.index(5))\nprint(len(x))</pre>Output:<pre>2\n0\n4</pre>count(5) is how many 5s, index(5) is the position of the <b>first</b> 5, len(x) is the number of items.",
      "<b>LAB 7 exercise 1.</b> Print [3,7,1,6,9,2,5,8] in descending order. The lab sorts, then reverses:<pre>x = [3,7,1,6,9,2,5,8]\nx.sort()\nx.reverse()\nprint(x)</pre>Output:<pre>[9, 8, 7, 6, 5, 3, 2, 1]</pre><code>x.sort(reverse = True)</code> gives the same result in one line.",
      "<b>LAB 7 exercise 2.</b> Join two lists item by item to get My name is Kelly:<pre>x = [\"M\", \"na\", \"i\", \"Ke\"]\ny = [\"y\", \"me\", \"s\", \"lly\"]\nz = [x[0]+y[0], x[1]+y[1],\n     x[2]+y[2], x[3]+y[3]]\nprint(z)</pre>Output:<pre>['My', 'name', 'is', 'Kelly']</pre>Here + joins <b>strings</b> (x[0] and y[0]). x + y without indexes would join the two <b>lists</b> into one list of 8 items ‡",
      "<b>LAB 7 exercise 3.</b> Turn every item of a list into its square:<pre>x = [1, 2, 3, 4]\nz = [pow(x[0],2), pow(x[1],2),\n     pow(x[2],2), pow(x[3],2)]\nprint(z)</pre>Output:<pre>[1, 4, 9, 16]</pre>The lab's second solution writes x[0]*x[0] and so on. With many items you would use a loop (next lecture)."
     ],
     "table": [
      [
       "Method",
       "Description"
      ],
      [
       "append()",
       "Adds an element at the end of the list"
      ],
      [
       "insert()",
       "Adds an element at the specified position"
      ],
      [
       "extend()",
       "Add the elements of a list to the end of the current list"
      ],
      [
       "pop()",
       "Removes the element at the specified position"
      ],
      [
       "remove()",
       "Removes the item with the specified value"
      ],
      [
       "clear()",
       "Removes all the elements from the list"
      ],
      [
       "sort()",
       "Sorts the list"
      ],
      [
       "reverse()",
       "Reverses the order of the list"
      ],
      [
       "count()",
       "Returns the number of elements with the specified value"
      ],
      [
       "index()",
       "Returns the index of the first element with the specified value"
      ],
      [
       "len()",
       "Returns the number of items in a list"
      ]
     ],
     "fig": [
      "ic-sort-reverse"
     ],
     "figAt": {
      "ic-sort-reverse": 5
     },
     "figH": {
      "ic-sort-reverse": "sort() or reverse()? Make the list descending"
     }
    },
    {
     "h": "Dictionaries: key:value pairs, creating and accessing",
     "pts": [
      "<b>Dictionaries are used to store data values in key:value pairs</b>, written in curly brackets. You find a value by its <b>key</b>, not by a position (long lines are broken here to fit the screen).<pre>x = {\n  \"brand\": \"Ford\",\n  \"model\": \"Mustang\",\n  \"year\": 1964\n}\nprint(x)\nprint(type(x))</pre>Output:<pre>{'brand': 'Ford',\n 'model': 'Mustang', 'year': 1964}\n&lt;class 'dict'&gt;</pre>",
      "A dictionary is a collection which is <b>ordered*, changeable and does not allow duplicates</b>. The slide does not explain its star: dictionaries keep the insertion order from Python version 3.7 on ‡. \"No duplicates\" is about <b>keys</b>: if you write the same key twice, the last value wins ‡",
      "The <b>values</b> can be of any data type, and one dictionary can contain different data types, even a list:<pre>x = {\n  \"brand\": \"Ford\",\n  \"electric\": False,\n  \"year\": 1964,\n  \"colors\": [\"red\", \"white\"]\n}\nprint(x)</pre>Output:<pre>{'brand': 'Ford',\n 'electric': False, 'year': 1964,\n 'colors': ['red', 'white']}</pre>",
      "<b>The dict() constructor</b> also makes a dictionary. Here you write = and the keys have no quotes.<pre>x = dict(name = \"John\", age = 36,\n         country = \"Norway\")\nprint(x)</pre>Output:<pre>{'name': 'John', 'age': 36,\n 'country': 'Norway'}</pre>",
      "<b>Access a value:</b> the key name inside square brackets, or the method <b>get()</b>, which gives the same result.<pre>x = {\n  \"brand\": \"Ford\",\n  \"model\": \"Mustang\",\n  \"year\": 1964\n}\nprint(x[\"model\"])\nprint(x.get(\"model\"))</pre>Output:<pre>Mustang\nMustang</pre>",
      "The two differ only when the key is missing: <code>x[\"color\"]</code> stops with a KeyError, <code>x.get(\"color\")</code> gives None ‡",
      "<b>keys(), values(), items():</b> all the keys; all the values; each item as a <b>tuple</b> (key, value).<pre>x = {\n  \"brand\": \"Ford\",\n  \"model\": \"Mustang\",\n  \"year\": 1964\n}\nprint(x.keys())\nprint(x.values())\nprint(x.items())</pre>Output:<pre>dict_keys(['brand', 'model',\n 'year'])\ndict_values(['Ford', 'Mustang',\n 1964])\ndict_items([('brand', 'Ford'),\n ('model', 'Mustang'),\n ('year', 1964)])</pre>",
      "The lab says these three \"return a list\". The output shows dict_keys(...), which is a <b>view object</b>, not a list, in Python 3. It has no index; <code>list(x.keys())</code> makes a real list ‡ In an exam answer, the lab's wording is what the doctors expect."
     ]
    },
    {
     "h": "Dictionaries: change, add, remove, nested, all the methods",
     "pts": [
      "<b>Change a value:</b> refer to its key name, or use <b>update()</b> with a dictionary as the argument.<pre>x = {\n  \"brand\": \"Ford\",\n  \"model\": \"Mustang\",\n  \"year\": 1964\n}\nx[\"year\"] = 2018\nprint(x[\"year\"])\nx.update({\"year\": 2020})\nprint(x[\"year\"])</pre>Output:<pre>2018\n2020</pre>",
      "<b>Add an item:</b> use a <b>new</b> key and assign a value to it.<pre>x = {\n  \"brand\": \"Ford\",\n  \"model\": \"Mustang\",\n  \"year\": 1964\n}\nx[\"color\"] = \"red\"\nprint(x)</pre>Output:<pre>{'brand': 'Ford',\n 'model': 'Mustang',\n 'year': 1964, 'color': 'red'}</pre><code>x.update({\"color\": \"red\"})</code> does the same: if the item does not exist, it will be added.",
      "<b>pop(\"model\")</b> removes the item with that key name. <b>popitem()</b> removes the <b>last inserted</b> item (in versions before 3.7, a random item is removed instead).<pre>x = {\n  \"brand\": \"Ford\",\n  \"model\": \"Mustang\",\n  \"year\": 1964\n}\nx.pop(\"model\")\nprint(x)\nx.popitem()\nprint(x)</pre>Output:<pre>{'brand': 'Ford', 'year': 1964}\n{'brand': 'Ford'}</pre>",
      "<b>del</b> removes one key, <b>clear()</b> empties the dictionary, and <b>del x</b> deletes it completely, so the last print is an error.<pre>x = {\n  \"brand\": \"Ford\",\n  \"model\": \"Mustang\",\n  \"year\": 1964\n}\ndel x[\"model\"]\nprint(x)\nx.clear()\nprint(x)\ndel x\nprint(x)</pre>Output:<pre>{'brand': 'Ford', 'year': 1964}\n{}\nNameError: name 'x' is not defined</pre>",
      "<b>Nested dictionaries:</b> a dictionary can contain dictionaries. To access an item, use the names of the dictionaries <b>starting with the outer dictionary</b>.<pre>x = {\n  \"child1\": {\"name\": \"Emil\",\n             \"year\": 2004},\n  \"child2\": {\"name\": \"Tobias\",\n             \"year\": 2007},\n  \"child3\": {\"name\": \"Linus\",\n             \"year\": 2011}\n}\nprint(x[\"child2\"][\"name\"])</pre>Output:<pre>Tobias</pre>",
      "<b>LAB 7 exercise.</b> Print the value of the key history:<pre>sampleDict = {\n  \"class\": {\n    \"student\": {\n      \"name\": \"Mike\",\n      \"marks\": {\n        \"physics\": 70,\n        \"history\": 80\n      }\n    }\n  }\n}\nm = sampleDict[\"class\"][\"student\"]\nprint(m[\"marks\"][\"history\"])</pre>Output:<pre>80</pre>The lab writes it in one line: <code>print(sampleDict[\"class\"][\"student\"][\"marks\"][\"history\"])</code>. Do not skip a level: sampleDict[\"history\"] is a KeyError.",
      "<b>List or dictionary?</b> List: square brackets, access by <b>index</b>, duplicates allowed, pop() with no index removes the last item. Dictionary: curly brackets, access by <b>key</b>, no duplicate keys, popitem() removes the last inserted pair."
     ],
     "table": [
      [
       "Method",
       "Description"
      ],
      [
       "get()",
       "Returns the value of the specified key"
      ],
      [
       "keys()",
       "Returns a list containing the dictionary's keys"
      ],
      [
       "values()",
       "Returns a list of all the values in the dictionary"
      ],
      [
       "items()",
       "Returns a list containing a tuple for each key value pair"
      ],
      [
       "update()",
       "Updates the dictionary with the specified key-value pairs"
      ],
      [
       "pop()",
       "Removes the element with the specified key"
      ],
      [
       "popitem()",
       "Removes the last inserted key-value pair"
      ],
      [
       "clear()",
       "Removes all the elements from the dictionary"
      ],
      [
       "len()",
       "Returns the number of items in a dictionary"
      ]
     ],
     "fig": [
      "ic-dict-ops",
      "ic-nested-dict"
     ],
     "figAt": {
      "ic-dict-ops": 3,
      "ic-nested-dict": 5
     },
     "figH": {
      "ic-dict-ops": "One dictionary, eight lines of code",
      "ic-nested-dict": "From sampleDict down to history"
     }
    },
    {
     "h": "LAB 4: Python, variables, types and casting",
     "pts": [
      "<b>History:</b> Python was started by <b>Guido van Rossum</b> as a hobby and is now widely spread. It is open source, free and versatile.",
      "<b>Used for:</b> data science, machine learning, general software development. <b>Packages named in the lab:</b> NumPy, pandas, matplotlib, SciPy, scikit-learn, statsmodels.",
      "<b>Jupyter notebooks:</b> easy to use, web-based, and combine text and code.",
      "<b>Variables:</b> names are case sensitive and unique.<pre>firstNum = 4\nsecondNum = 5\nprint(firstNum * secondNum)\nsecondNum = 30\nprint(firstNum * secondNum)</pre>Output:<pre>20\n120</pre>",
      "You cannot do arithmetic on variables of different types. With <code>x = 10</code> and <code>y = \"20\"</code>, <code>x + y</code> stops with:<pre>TypeError: unsupported operand\ntype(s) for +: 'int' and 'str'</pre>",
      "<b>Casting</b> = converting a variable to a different type, with int(), float() and str(). <code>type(x)</code> tells the type.<pre>x = 10\ny = \"20\"\nprint(type(y))\nprint(x + int(y))</pre>Output:<pre>&lt;class 'str'&gt;\n30</pre>",
      "<b>Quick quiz of the lab:</b> both values are text, so + joins them.<pre>x = \"10\"\ny = \"20\"\nprint(x + y)</pre>Output:<pre>1020</pre>"
     ],
     "table": [
      [
       "Type",
       "Python name",
       "Example"
      ],
      [
       "Integer (no decimal point)",
       "int",
       "x = 124"
      ],
      [
       "Float (decimal point)",
       "float",
       "x = 124.56"
      ],
      [
       "String (text)",
       "str",
       "x = \"Hello world\""
      ],
      [
       "Boolean",
       "bool",
       "True or False, for conditional statements"
      ],
      [
       "None (an empty variable)",
       "NoneType",
       "x = None"
      ]
     ]
    },
    {
     "h": "LAB 4: arithmetic, precedence and strings",
     "pts": [
      "The table shows the seven arithmetic operators with x = 7 and y = 2 ‡. <code>/</code> always gives a float, <code>//</code> gives the whole part and <code>%</code> gives the remainder.",
      "<b>Order of operations:</b> parentheses, then exponents, then multiplication and division, then addition and subtraction.<pre>print(4 + 3**2)\nprint((4 + 3)**2)\nprint(16**2 / 4)</pre>Output:<pre>13\n49\n64.0</pre>",
      "<b>Strings can be added and multiplied.</b><pre>print(\"Python\" + \" \" + \"rocks\")\nx = \"This can be\"\ny = \"repeated \"\nprint(x + \" \" + y*3 + \"!\")</pre>Output:<pre>Python rocks\nThis can be repeated repeated repeated !</pre>",
      "In a notebook the last value is shown by itself, but in a <b>script</b> you must use <b>print()</b> to see a result.",
      "<b>Comments</b> begin with #. Python ignores them. Use them to explain the code, or to switch a line off for a while without deleting it."
     ],
     "table": [
      [
       "Operator",
       "Meaning",
       "7 and 2"
      ],
      [
       "+",
       "Add",
       "9"
      ],
      [
       "-",
       "Subtract",
       "5"
      ],
      [
       "*",
       "Multiply",
       "14"
      ],
      [
       "/",
       "Divide",
       "3.5"
      ],
      [
       "//",
       "Whole part of the division",
       "3"
      ],
      [
       "%",
       "Remainder",
       "1"
      ],
      [
       "**",
       "Power",
       "49"
      ]
     ]
    },
    {
     "h": "Python in the course book: strings and lists",
     "pts": [
      "<b>Variable names:</b> letters, numbers and underscores only; may start with a letter or an underscore, <b>not a number</b>; no spaces; no Python keywords; short but descriptive (student_name is better than s_n). message_1 is right, 1_message is wrong.",
      "<b>title()</b> makes each word begin with a capital letter; joining strings with + is called <b>concatenation</b>.<pre>first = \"ahmed\"\nlast = \"fathy\"\nfull = first + \" \" + last\nprint(\"Hello, \" + full.title() + \"!\")</pre>Output:<pre>Hello, Ahmed Fathy!</pre>",
      "<b>str()</b> is needed to join a number with text; without it Python stops with a TypeError.<pre>age = 25\nprint(\"Happy \" + str(age) +\n      \"th Birthday!\")</pre>Output:<pre>Happy 25th Birthday!</pre>",
      "<b>Negative index in a list:</b> -1 is the last item, -2 the one before it.<pre>colors = ['red', 'white', 'green',\n          'blue', 'yellow']\nprint(colors[0], colors[-1])\nprint(colors[-2], colors[-3])</pre>Output:<pre>red yellow\nblue green</pre>",
      "<b>insert</b> puts an item at an index, <b>del</b> removes by index, <b>remove()</b> removes by value.<pre>cars = ['honda', 'skoda']\ncars.append('fiat')\ncars.insert(0, 'bmw')\nprint(cars)\ndel cars[1]\ncars.remove('fiat')\nprint(cars)</pre>Output:<pre>['bmw', 'honda', 'skoda', 'fiat']\n['bmw', 'skoda']</pre>",
      "<b>sort()</b> changes the list permanently; <b>sorted()</b> only shows a sorted copy.<pre>cars = ['bmw', 'audi', 'toyota']\nprint(sorted(cars))\nprint(cars)\ncars.sort()\nprint(cars)</pre>Output:<pre>['audi', 'bmw', 'toyota']\n['bmw', 'audi', 'toyota']\n['audi', 'bmw', 'toyota']</pre>",
      "<b>Copy a list</b> with a full slice [:]. The copy is a separate list.<pre>mine = ['Books', 'Pens']\nfriend = mine[:]\nfriend.append('Ruler')\nprint(mine)\nprint(friend)</pre>Output:<pre>['Books', 'Pens']\n['Books', 'Pens', 'Ruler']</pre>"
     ]
    }
   ],
   "cards": [
    [
     "What is Python? (3 points)",
     "Beginner-friendly (its syntax resembles English), versatile (from web development to AI), community-driven (a vast community and extensive libraries)."
    ],
    [
     "Python data types: the five groups",
     "1. Text: str. 2. Numeric: int, float, complex. 3. Sequence: list, tuple, range. 4. Mapping: dict. 5. Set: set, frozenset."
    ],
    [
     "input() returns which type?",
     "Always text (str) ‡. Use float(input(...)) or int(input(...)) to get a number."
    ],
    [
     "Multiline string",
     "A string written between three quotes (single or double) at the start and the end. Its line breaks are kept."
    ],
    [
     "Slice b[start:end]",
     "Returns the characters from start up to but NOT including end. \"Hello, World!\"[2:5] is llo."
    ],
    [
     "b[:5], b[2:], b[-5:-2]",
     "From the first character up to index 4; from index 2 to the end; from the 5th last up to before the 2nd last. For \"Hello, World!\": Hello / llo, World! / orl."
    ],
    [
     "find() and index() on a string",
     "Both return the position where the value was found. If it is missing, find() returns -1 and index() gives a ValueError ‡."
    ],
    [
     "Escape character",
     "A backslash \\ followed by the character you want to insert. Used for characters that are illegal in a string, such as \\\" inside double quotes."
    ],
    [
     "\\'   \\\\   \\n   \\t   \\b",
     "Single quote, backslash, new line, tab, backspace."
    ],
    [
     "int, float, complex",
     "int: whole number without decimals, of unlimited length. float: a number containing one or more decimals, or written with e (35e3). complex: written with a j as the imaginary part (3+5j)."
    ],
    [
     "Type conversion",
     "int(), float(), complex(). int() cuts the decimals: int(2.8) = 2. A complex number cannot be converted into another number type."
    ],
    [
     "Built-in math functions (no import)",
     "min(), max(), round(), abs(), pow()."
    ],
    [
     "math module functions (import needed)",
     "math.sqrt(), math.log(), math.floor(), math.ceil(), math.exp(), and the constant math.pi."
    ],
    [
     "ceil(), floor(), round()",
     "ceil: up to the next integer. floor: down. round: to the nearest integer (an exact half goes to the even number ‡). For 7.3: 8, 7, 7."
    ],
    [
     "log(8) and log(8, 2)",
     "log(8) is the natural logarithm, 2.079. log(8, 2) is the logarithm to base 2, 3.0."
    ],
    [
     "List: definition and 3 properties",
     "Stores multiple items in a single variable, in square brackets. Ordered, changeable, allows duplicate values."
    ],
    [
     "append(), insert(), extend()",
     "append(v): adds at the end. insert(i, v): adds at index i. extend(list2): adds the elements of another list to the end."
    ],
    [
     "remove(), pop(), del, clear() on a list",
     "remove(value): first occurrence of the value. pop(i): the item at index i, or the last item if empty. del x[i]: index i; del x: the whole list. clear(): empties the list."
    ],
    [
     "sort() and reverse()",
     "sort(): ascending by default; sort(reverse = True): descending. reverse(): only turns the current order around, it does not sort."
    ],
    [
     "Dictionary: definition and properties",
     "Stores data values in key:value pairs, in curly brackets. Ordered (from version 3.7 ‡), changeable, no duplicate keys."
    ],
    [
     "keys(), values(), items()",
     "All the keys; all the values; each key and value pair as a tuple."
    ],
    [
     "pop(\"k\") and popitem() on a dictionary",
     "pop(\"k\") removes the item with that key name. popitem() removes the last inserted item (a random one before version 3.7)."
    ],
    [
     "Casting",
     "Converting a variable to a different type with int(), float() or str(). Example: 10 + int(\"20\") gives 30."
    ],
    [
     "sort() and sorted()",
     "sort() changes the list permanently. sorted() shows a sorted copy and leaves the list as it was."
    ]
   ],
   "qa": [
    [
     "What is the difference between ceil() and round()?",
     "ceil() always rounds the number up to the next integer, while round() rounds it to the nearest integer. Example: ceil(7.3) = 8 but round(7.3) = 7. For 7.5 both give 8. ceil() needs the math module; round() is built in.",
     "Lab sheet 6"
    ],
    [
     "Given txt1 = \"I LEARN\" and txt2 = \"PYTHON EVERY DAY \", write a program that prints: learn python",
     "Line 1: x = txt1.lower()  Line 2: y = txt2.lower()  Line 3: print(x[2:7], y[:6])  Why: x is \"i learn\", so learn is at positions 2 to 6 and the end index is 7. python is at positions 0 to 5, so [:6]. The comma in print adds the space.",
     "Lab sheet 5"
    ],
    [
     "Write a program that gets the width and height of a rectangle from the user and prints its perimeter.",
     "Line 1: width = float(input(\"Enter width of rectangle: \"))  Line 2: height = float(input(\"Enter height of rectangle: \"))  Line 3: print(2*(width+height))  With 6.23 and 4.12 Python prints 20.700000000000003; by hand it is 20.7, the small extra part comes from storing floats in binary ‡.",
     "Lab sheet 6"
    ],
    [
     "Write a program to apply the quadratic formula x = (-b ± sqrt(b^2 - 4ac)) / (2a).",
     "from cmath import*  then read a, b and c, each with float(input(...)), into the variable that its message names. Then: d = pow(b,2) - (4*a*c)  sol1 = (-b - sqrt(d))/(2*a)  sol2 = (-b + sqrt(d))/(2*a)  print(sol1, sol2). For 1, 5, 6 the roots are -3 and -2. (The lab's program stores the first value in b and the second in a, so it prints wrong roots ‡.) cmath is used so that a negative d gives complex roots instead of an error ‡.",
     "Lab sheet 6"
    ],
    [
     "Given x = [10, [3.141, 20, [30, 'baz', 2.718]], 'foo'], what is the expression that returns the 'z' in 'baz'?",
     "x[1][2][1][2]. Step by step: x[1] is the inner list [3.141, 20, [30, 'baz', 2.718]]; x[1][2] is [30, 'baz', 2.718]; x[1][2][1] is 'baz'; its character at index 2 is 'z'.",
     "Lab sheet 7"
    ],
    [
     "sampleDict holds the dictionary \"class\", which holds \"student\", which holds \"name\" and \"marks\", and \"marks\" holds \"physics\": 70 and \"history\": 80. Print the value of the key history.",
     "print(sampleDict[\"class\"][\"student\"][\"marks\"][\"history\"]) prints 80. Start with the outer dictionary and name every level on the way in.",
     "Lab sheet 7"
    ],
    [
     "Given [3,7,1,6,9,2,5,8], write a program whose output is [9, 8, 7, 6, 5, 3, 2, 1].",
     "Line 1: x = [3,7,1,6,9,2,5,8]  Line 2: x.sort()  Line 3: x.reverse()  Line 4: print(x)  Lines 2 and 3 can be one line: x.sort(reverse = True). reverse() alone is wrong: it gives [8, 5, 2, 9, 6, 1, 7, 3].",
     "Lab sheet 7"
    ],
    [
     "Explain the three properties of list items.",
     "Ordered: the items have a defined order, and that order will not change. Changeable: we can change, add, and remove items in a list after it has been created. Allow duplicates: lists can have items with the same value."
    ],
    [
     "Compare remove(), pop(), del and clear() for lists, with one example each on x = [\"a\", \"b\", \"c\"].",
     "remove(\"b\") deletes by value and leaves [\"a\", \"c\"]. pop(1) deletes by index and also leaves [\"a\", \"c\"]; pop() with no index deletes the last item and leaves [\"a\", \"b\"]. del x[0] deletes by index and leaves [\"b\", \"c\"]; del x deletes the whole list, so using x later is a NameError. clear() leaves an empty list []."
    ],
    [
     "Compare a list and a dictionary.",
     "A list stores items in square brackets, each reached by its index starting at 0, and it allows duplicates. A dictionary stores key:value pairs in curly brackets, each value reached by its key name, and it does not allow duplicate keys. Both are changeable, and both can hold values of different data types."
    ]
   ],
   "quiz": [
    {
     "q": "Given <code>txt = \"Hello World\"</code>, which statement prints <b>H e W o</b> (with spaces)?",
     "o": [
      [
       "<code>print(txt[0]+txt[1]+txt[6]+txt[7])</code>",
       "The characters are right, but + joins them with nothing between, so it prints HeWo without spaces."
      ],
      [
       "<code>print(txt[1],txt[2],txt[7],txt[8])</code>",
       "This counts from 1 instead of 0, so every character is one place too late: it prints e l o r."
      ],
      [
       "<code>print(txt[0],txt[1],txt[6],txt[7])</code>",
       "Correct. H is 0, e is 1, the space is 5, so W is 6 and o is 7, and the commas print a space between the values."
      ],
      [
       "<code>print(txt[0:2],txt[6:8])</code>",
       "The two slices take the right letters, but each slice stays together: it prints He Wo with one space only."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 5"
    },
    {
     "q": "Given <code>txt = \"I love python\"</code>, which statement prints <b>I LEVE PYTHEN</b>?",
     "o": [
      [
       "<code>print(txt.replace(\"o\",\"e\").upper())</code>",
       "Correct. First every o becomes e, then the whole string becomes upper case. The lab does the same in two lines."
      ],
      [
       "<code>print(txt.upper().replace(\"o\",\"e\"))</code>",
       "After upper() there is no small o left (only O), so replace finds nothing and it prints I LOVE PYTHON."
      ],
      [
       "<code>print(txt.replace(\"e\",\"o\").upper())</code>",
       "The two arguments are reversed: this changes e into o and prints I LOVO PYTHON."
      ],
      [
       "<code>print(txt.replace(\"o\",\"e\").lower())</code>",
       "The replacement is right, but lower() makes small letters: it prints i leve pythen."
      ]
     ],
     "a": 0,
     "src": "Lab sheet 5"
    },
    {
     "q": "Given <code>x = \"i learn\"</code> and <code>y = \"python every day \"</code>, which statement prints <b>learn python</b>?",
     "o": [
      [
       "<code>print(x[2:6],y[:5])</code>",
       "The end index is not included, so both words lose their last letter: lear pytho."
      ],
      [
       "<code>print(x[2:7]+y[:6])</code>",
       "Both slices are right, but + adds no space, so the words stick together: learnpython."
      ],
      [
       "<code>print(x[3:7],y[1:6])</code>",
       "This starts counting at 1, so each word loses its first letter: earn ython."
      ],
      [
       "<code>print(x[2:7],y[:6])</code>",
       "Correct. learn is at positions 2 to 6 (end 7 not included) and python is the first six characters."
      ]
     ],
     "a": 3,
     "src": "Lab sheet 5"
    },
    {
     "q": "What is the output?<pre>b = \"Hello, World!\"\nprint(b[-5:-2])</pre>",
     "o": [
      [
       "orld",
       "This includes the character at the end index -2, but the end of a slice is never included."
      ],
      [
       "orl",
       "Correct. -5 is o, -4 is r, -3 is l, and the end position -2 (d) is not included."
      ],
      [
       "rld",
       "This is b[-4:-1]. It treats the last character as -0, so every index is one place off."
      ],
      [
       "llo",
       "That is b[2:5], the slice with positive indexes 2 to 5 counted from the front, not from the back."
      ]
     ],
     "a": 1,
     "src": "Lab sheet 5"
    },
    {
     "q": "What is the output?<pre>from math import*\nprint(round(7.3))\nprint(ceil(7.3))</pre>",
     "o": [
      [
       "7<br>7",
       "ceil(7.3) is not 7. That would be floor(7.3), which rounds down."
      ],
      [
       "7<br>8",
       "Correct. round goes to the nearest integer, 7, while ceil always goes up to the next integer, 8."
      ],
      [
       "8<br>8",
       "This is the lab output for 7.5. For 7.3 the nearest integer is 7, so round gives 7."
      ],
      [
       "8<br>7",
       "The two functions are exchanged: ceil is the one that always goes up, round picks the nearest."
      ]
     ],
     "a": 1,
     "src": "Lab sheet 6"
    },
    {
     "q": "What is the output?<pre>y = 2.8\nb = int(y)\nprint(b)</pre>",
     "o": [
      [
       "3",
       "That is round(2.8). int() does not look for the nearest integer, it only cuts the fraction."
      ],
      [
       "2.0",
       "The result of int() is an integer, so it prints without a decimal point. 2.0 would be a float."
      ],
      [
       "2.8",
       "The variable y stays 2.8, but we print b, which holds the converted value."
      ],
      [
       "2",
       "Correct. int() keeps the whole part and cuts the decimals, so 2.8 becomes 2."
      ]
     ],
     "a": 3,
     "src": "Lab sheet 6"
    },
    {
     "q": "Consider the nested list <pre>x = [10,\n [3.141, 20, [30, 'baz', 2.718]],\n 'foo']</pre>What is the expression that returns the 'z' in 'baz'?",
     "o": [
      [
       "<code>x[1][2][1][2]</code>",
       "Correct. x[1] is the inner list, [2] its inner list, [1] is 'baz' and [2] is its third letter."
      ],
      [
       "<code>x[1][2][1][3]</code>",
       "'baz' has indexes 0, 1 and 2 only, so [3] is out of range. This counts the letters from 1."
      ],
      [
       "<code>x[1][2][1]</code>",
       "This stops one step early: it returns the whole word 'baz', not its last letter."
      ],
      [
       "<code>x[2][2]</code>",
       "x[2] is 'foo', so this returns the last o of 'foo' and never enters the inner lists."
      ]
     ],
     "a": 0,
     "src": "Lab sheet 7"
    },
    {
     "q": "<code>sampleDict</code> is the dictionary <pre>{\"class\": {\"student\":\n  {\"name\": \"Mike\",\n   \"marks\": {\"physics\": 70,\n             \"history\": 80}}}}</pre>Which expression gives the value of the key history?",
     "o": [
      [
       "<code>sampleDict[\"history\"]</code>",
       "The outer dictionary has one key only, \"class\". Python does not search the inner levels, so this is a KeyError."
      ],
      [
       "<code>sampleDict[\"class\"][\"student\"][\"history\"]</code>",
       "The level \"marks\" is missing. The student dictionary has only the keys name and marks, so this is a KeyError."
      ],
      [
       "<code>sampleDict[\"class\"][\"student\"][\"marks\"][\"history\"]</code>",
       "Correct. It starts with the outer dictionary and names every level on the way in, so it gives 80."
      ],
      [
       "<code>sampleDict[\"class\"][\"student\"][\"marks\"][1]</code>",
       "A dictionary is opened by key name, not by position, so [1] looks for a key called 1 and fails."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 7"
    },
    {
     "q": "Given <code>x = [3,7,1,6,9,2,5,8]</code>, which lines give <b>[9, 8, 7, 6, 5, 3, 2, 1]</b>?",
     "o": [
      [
       "<code>x.reverse(); x.sort()</code>",
       "The last step is the sort, so the list ends in ascending order: [1, 2, 3, 5, 6, 7, 8, 9]."
      ],
      [
       "<code>x.reverse()</code>",
       "reverse() alone does not sort. It only reads the list from its end: [8, 5, 2, 9, 6, 1, 7, 3]."
      ],
      [
       "<code>x.sort(); x.reverse()</code>",
       "Correct. sort() makes the ascending order first, and reverse() then turns it around into descending order."
      ],
      [
       "<code>x.sort()</code>",
       "sort() is ascending by default, so this gives [1, 2, 3, 5, 6, 7, 8, 9]."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 7"
    },
    {
     "q": "What is the output?<pre>x = [\"apple\", \"banana\", \"cherry\",\n     \"banana\", \"kiwi\"]\nx.remove(\"banana\")\nprint(len(x), x[1])</pre>",
     "o": [
      [
       "4 cherry",
       "Correct. Only the first banana is removed, so 4 items stay and cherry moves to index 1."
      ],
      [
       "3 cherry",
       "This removes both bananas. remove() deletes only the first occurrence of the value."
      ],
      [
       "4 banana",
       "The first banana, at index 1, is the one that is deleted. The banana that stays is now at index 2."
      ],
      [
       "5 banana",
       "This is the list before the removal. remove() changes the list itself, no assignment is needed."
      ]
     ],
     "a": 0
    },
    {
     "q": "For the lab's fruit list, what is the output?<pre>x = [\"orange\", \"mango\", \"kiwi\",\n     \"pineapple\", \"banana\"]\nx.reverse()\nprint(x[0])</pre>",
     "o": [
      [
       "pineapple",
       "That is the first item after sort(reverse = True), which sorts in descending order. Here nothing is sorted."
      ],
      [
       "orange",
       "That is x[0] before the call. reverse() changes the list itself, so orange is now the last item."
      ],
      [
       "None",
       "x.reverse() itself returns None, but here we print x[0] after the call, not the result of the call."
      ],
      [
       "banana",
       "Correct. reverse() turns the order around, so the last item, banana, becomes the first."
      ]
     ],
     "a": 3
    },
    {
     "q": "The user types 4 and then 5. What is printed on the last line?<pre>x = input(\"First: \")\ny = input(\"Second: \")\nprint(x + y)</pre>",
     "o": [
      [
       "9",
       "This would need numbers: print(int(x) + int(y)). Without conversion the values are strings."
      ],
      [
       "45",
       "Correct. input() returns text, and + joins two texts, so \"4\" + \"5\" is \"45\"."
      ],
      [
       "9.0",
       "This is the result with float(input(...)), as in the lab programs, but float() is missing here."
      ],
      [
       "4 5",
       "A space appears only with a comma, print(x, y). The + sign joins with nothing between."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the lab's quadratic program the user types 1, 5 and 6 for a, b and c, and it prints complex roots. The equation x² + 5x + 6 = 0 has the roots -3 and -2. Why?",
     "o": [
      [
       "cmath is not able to find real roots",
       "cmath prints with a j, but with the right a and b it prints (-3+0j) and (-2+0j), which are the real roots."
      ],
      [
       "The program stores the first value in b and the second in a",
       "Correct. The messages of a and b are swapped, so it really solves 5x² + x + 6 = 0, whose roots are complex."
      ],
      [
       "pow(b,2) is wrong and should be written b*2",
       "pow(b,2) is b squared, exactly what the formula needs. b*2 would be double b, which is a different number."
      ],
      [
       "The denominator should be written 2+a",
       "The formula divides by 2a, which means 2 times a, so (2*a) in the program is correct."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the output?<pre>s = \"Good day\"\nprint(len(s), s.find(\"day\"))</pre>",
     "o": [
      [
       "7 5",
       "The space is a character too, so len() counts it: 4 + 1 + 3 = 8, not 7."
      ],
      [
       "8 6",
       "This counts positions from 1. The first character has position 0, so day starts at 5."
      ],
      [
       "2 1",
       "This counts words. len() and find() work with characters, not with words."
      ],
      [
       "8 5",
       "Correct. There are 4 letters, 1 space and 3 letters, so 8. day starts after positions 0 to 4, at index 5."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the slice <code>b[2:5]</code>, the character at index 5 is part of the result.",
     "o": [
      [
       "True",
       "The end index is a stop sign: b[2:5] takes positions 2, 3 and 4 only."
      ],
      [
       "False",
       "Correct. The end index is not included, so for \"Hello, World!\" the result is llo."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which one is <b>not</b> a numeric type in Python?",
     "o": [
      [
       "double",
       "Correct. Python has int, float and complex only. double is a type of other languages such as C++."
      ],
      [
       "int",
       "int is one of the three: whole numbers, positive or negative, without decimals."
      ],
      [
       "complex",
       "complex is one of the three: numbers with a j as the imaginary part, such as 3+5j."
      ],
      [
       "float",
       "float is one of the three: numbers containing one or more decimals, such as 2.8."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the output?<pre>d = {\"name\": \"Sara\", \"age\": 18}\nprint(d.get(\"city\"))</pre>",
     "o": [
      [
       "city",
       "get() returns the value that belongs to the key, not the name of the key. Here there is no such value."
      ],
      [
       "KeyError",
       "That is what d[\"city\"] does. The square brackets need an existing key, get() does not."
      ],
      [
       "None",
       "Correct. get() does not stop the program when the key is missing, it simply returns None ‡"
      ],
      [
       "18",
       "get() never picks another pair instead. 18 belongs to the key \"age\", which was not asked for."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the output?<pre>x = [\"a\", \"b\", \"c\", \"d\", \"e\"]\nx[1:3] = [\"M\", \"N\"]\nprint(x)</pre>",
     "o": [
      [
       "['a', 'M', 'N', 'e']",
       "This also replaces d at index 3. The end index 3 is not included in the range."
      ],
      [
       "['M', 'N', 'c', 'd', 'e']",
       "This starts at index 0. The range starts at index 1, so a is not touched."
      ],
      [
       "['a', 'M', 'N', 'd', 'e']",
       "Correct. [1:3] means positions 1 and 2, so b and c are replaced and d stays."
      ],
      [
       "['a', 'M', 'N', 'b', 'c', 'd', 'e']",
       "This inserts the new values without removing the old ones. Assigning to a range replaces its items."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which line makes Python print <b>He said \"Hi\"</b>?",
     "o": [
      [
       "<code>print(\"He said \\\"Hi\\\"\")</code>",
       "Correct. The backslash before each inner double quote tells Python that the string has not ended."
      ],
      [
       "<code>print(\"He said \"Hi\"\")</code>",
       "The second double quote ends the string early, so Python stops with a SyntaxError and prints nothing."
      ],
      [
       "<code>print(\"He said \\nHi\\n\")</code>",
       "The code \\n is a new line, not a quote, so Hi goes to its own line without quotes."
      ],
      [
       "<code>print(\"He said /\"Hi/\"\")</code>",
       "The escape character is the backslash, not the forward slash /. This is still a SyntaxError."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the output?<pre>import math\nprint(math.floor(5.9),\n      math.sqrt(49))</pre>",
     "o": [
      [
       "6 7.0",
       "floor never goes up. 6 is the result of ceil(5.9) or round(5.9)."
      ],
      [
       "5 7",
       "The values are right, but sqrt returns a float, so Python prints 7.0 (the lab shows 8.0 for 64)."
      ],
      [
       "5 24.5",
       "This halves 49 instead of taking its square root. sqrt(49) is the number whose square is 49."
      ],
      [
       "5 7.0",
       "Correct. floor rounds down to 5, and sqrt always returns a float, so 7.0."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the output?<pre>x = \"10\"\ny = \"20\"\nprint(x + y)</pre>",
     "o": [
      [
       "1020",
       "Correct. Both values are strings, so + joins them one after the other."
      ],
      [
       "30",
       "30 needs numbers: print(int(x) + int(y)). Here the quotes make both values text."
      ],
      [
       "TypeError",
       "The error comes when a number and a string are added; here both are strings."
      ],
      [
       "10 20",
       "A space appears with print(x, y); the + sign adds no space."
      ]
     ],
     "a": 0,
     "src": "Lab sheet 4"
    },
    {
     "q": "What is the output?<pre>print(7 % 2, 7 // 2, 7 / 2)</pre>",
     "o": [
      [
       "3 1 3.5",
       "The first two are swapped: % is the remainder and // is the whole part."
      ],
      [
       "1 3 3",
       "The single / always gives a float in Python 3, so the last value is 3.5."
      ],
      [
       "1 3 3.5",
       "Correct. The remainder is 1, the whole part is 3, and the real division is 3.5."
      ],
      [
       "3.5 3 1",
       "These are the right three values in the opposite order."
      ]
     ],
     "a": 2
    },
    {
     "q": "Modern#Academy is a valid name for a C++ variable.",
     "o": [
      [
       "True",
       "The rest of the name is fine, but one illegal symbol (#) is enough to make it invalid; Modern_Academy would be valid. ‡"
      ],
      [
       "False",
       "Correct. A C++ variable name may contain only letters, digits and the underscore, and must not start with a digit; the symbol # is not allowed. ‡"
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 10,
   "title": "Python 2: Conditions, Loops and Functions",
   "notes": [
    {
     "h": "Conditions: the six comparison operators",
     "pts": [
      "This lecture is LAB 8 (conditions and loops) and LAB 9 (functions). <b>No past paper we have asks Python</b>: it is lab work and an objective of this year's course. The logic is the same as the flowchart and pseudocode questions of Lecture 8, which come in every final.",
      "Python supports the usual <b>logical conditions</b> from mathematics (table above). A condition is a comparison whose result is <code>True</code> or <code>False</code>.",
      "These conditions can be used in several ways, most commonly in <b>\"if statements\" and loops</b>.",
      "Do not mix <code>=</code> and <code>==</code>: one equals sign <b>stores</b> a value in a variable, two equals signs <b>ask</b> if two values are equal. Writing <code>if a = b:</code> is a syntax error ‡."
     ],
     "table": [
      [
       "Condition",
       "Python",
       "Result when a = 33 and b = 200"
      ],
      [
       "Equals",
       "a == b",
       "False"
      ],
      [
       "Not equals",
       "a != b",
       "True"
      ],
      [
       "Less than",
       "a &lt; b",
       "True"
      ],
      [
       "Less than or equal to",
       "a &lt;= b",
       "True"
      ],
      [
       "Greater than",
       "a &gt; b",
       "False"
      ],
      [
       "Greater than or equal to",
       "a &gt;= b",
       "False"
      ]
     ],
     "fig": [
      "ic-py-compare"
     ],
     "figAt": {
      "ic-py-compare": 3
     },
     "figH": {
      "ic-py-compare": "Change a and b: which comparisons are True?"
     }
    },
    {
     "h": "The if statement and indentation",
     "pts": [
      "An \"if statement\" is written by using the <code>if</code> keyword: the word <code>if</code>, a condition, a colon <code>:</code>, then the indented statement(s). They run only when the condition is true.",
      "Example 1: <code>a</code> is 33 and <code>b</code> is 200. 200 is greater than 33, so the program prints \"b is greater than a\".",
      "Python relies on <b>indentation</b> (whitespace at the beginning of a line) to define <b>scope</b> in the code. Other programming languages often use <b>curly-brackets</b> for this purpose.",
      "Example 2: an if statement <b>without indentation</b> raises an error. The slide's shell shows <code>IndentationError: expected an indented block after 'if' statement on line 3</code>.",
      "The slides indent by 2 spaces in some examples and 4 in others. Both work, but all lines of the same block must have the same indentation ‡."
     ],
     "code": "# 1) if\na = 33\nb = 200\nif b > a:\n  print(\"b is greater than a\")\n# Output: b is greater than a\n\n# 2) no indentation: error\na = 33\nb = 200\nif b > a:\nprint(\"b is greater than a\")\n# Output: IndentationError: expected an indented block after 'if' statement on line 3"
    },
    {
     "h": "elif, else and the short hand forms",
     "pts": [
      "The <code>elif</code> keyword is Python's way of saying \"if the previous conditions were not true, then try this condition\".",
      "With a = 33 and b = 33 the first condition is not true, but the <code>elif</code> condition is true, so we print \"a and b are equal\".",
      "The <code>else</code> keyword catches anything which isn't caught by the preceding conditions. With a = 200 and b = 33 both conditions are not true, so we go to <code>else</code> and print \"a is greater than b\".",
      "Only <b>one</b> branch of an if / elif / else chain runs: the first one whose condition is true. The rest are not even tested ‡.",
      "You can also have an <code>else</code> <b>without</b> the <code>elif</code>. <code>else</code> has no condition of its own.",
      "<b>Short hand if</b>: if you have only one statement to execute, you can put it on the same line as the if statement.",
      "<b>Short hand if ... else</b>: if you have only one statement for if and one for else, you can put it all on the same line. The order is: <b>statement if condition else other statement</b>. With a = 2 and b = 330 the output is B."
     ],
     "code": "# 1) elif\na = 33\nb = 33\nif b > a:\n  print(\"b is greater than a\")\nelif a == b:\n  print(\"a and b are equal\")\n# Output: a and b are equal\n\n# 2) else\na = 200\nb = 33\nif b > a:\n  print(\"b is greater than a\")\nelif a == b:\n  print(\"a and b are equal\")\nelse:\n  print(\"a is greater than b\")\n# Output: a is greater than b\n\n# 3) else without elif\na = 200\nb = 33\nif b > a:\n  print(\"b is greater than a\")\nelse:\n  print(\"b is not greater than a\")\n# Output: b is not greater than a\n\n# 4) short hand if\na = 200\nb = 33\nif a > b: print(\"a is greater than b\")\n# Output: a is greater than b\n\n# 5) short hand if ... else\na = 2\nb = 330\nprint(\"A\") if a > b else print(\"B\")\n# Output: B",
     "fig": [
      "ic-py-chain"
     ],
     "figAt": {
      "ic-py-chain": 3
     },
     "figH": {
      "ic-py-chain": "Only one branch runs: step through it"
     }
    },
    {
     "h": "and, or, not, pass and nested if",
     "pts": [
      "The <code>and</code> keyword is a logical operator, used to <b>combine conditional statements</b>. The whole condition is true only if <b>both</b> parts are true. Example: 200 &gt; 33 and 500 &gt; 200 are both true.",
      "The <code>or</code> keyword is also a logical operator, used to combine conditional statements. It is enough that <b>at least one</b> part is true. Example: 200 &gt; 33 is true, 200 &gt; 500 is false, so the result is true.",
      "The <code>not</code> keyword is a logical operator, used to <b>reverse the result</b> of the conditional statement. Example: 33 &gt; 200 is false, so <code>not a &gt; b</code> is true.",
      "<b>The pass statement</b>: if statements cannot be empty, but if you for some reason have an if statement with no content, put in the <code>pass</code> statement to avoid getting an error. The program runs and prints nothing.",
      "<b>Nested if</b>: you can have if statements inside if statements, this is called nested if statements. In the example num = 5 is greater than 0, so \"The number is positive.\" is printed and the inner if is never reached. With a negative number or 0 the program enters the outer <code>else</code>, and the inner if decides."
     ],
     "table": [
      [
       "A",
       "B",
       "A and B",
       "A or B",
       "not A"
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
     "code": "# 1) and\na = 200\nb = 33\nc = 500\nif a > b and c > a:\n  print(\"Both conditions are True\")\n# Output: Both conditions are True\n\n# 2) or\na = 200\nb = 33\nc = 500\nif a > b or a > c:\n  print(\"At least one of the conditions is True\")\n# Output: At least one of the conditions is True\n\n# 3) not\na = 33\nb = 200\nif not a > b:\n  print(\"a is NOT greater than b\")\n# Output: a is NOT greater than b\n\n# 4) pass\na = 33\nb = 200\nif b > a:\n  pass\n# Output: nothing\n\n# 5) nested if\nnum = 5\nif num > 0:\n    print(\"The number is positive.\")\nelse:\n    if num < 0:\n        print(\"The number is negative.\")\n    else:\n        print(\"The number is zero.\")\n# Output: The number is positive.",
     "fig": [
      "ic-py-logic"
     ],
     "figAt": {
      "ic-py-logic": 2
     },
     "figH": {
      "ic-py-logic": "and, or, not as switches and a lamp"
     }
    },
    {
     "h": "The while loop, traced step by step",
     "pts": [
      "Python has <b>two primitive loop commands</b>: <b>while</b> loops and <b>for</b> loops.",
      "With the <code>while</code> loop we can execute a set of statements <b>as long as a condition is true</b>.",
      "The condition is tested <b>before</b> each round. If it is false at the start, the body does not run at all ‡.",
      "<b>Note:</b> remember to increment i, or else the loop will continue forever. <code>i += 1</code> means <code>i = i + 1</code>.",
      "The table traces the example: when i becomes 6 the condition 6 &lt; 6 is false, so 6 is not printed. After the loop i is 6."
     ],
     "table": [
      [
       "i",
       "i &lt; 6 ?",
       "printed",
       "i after i += 1"
      ],
      [
       "1",
       "True",
       "1",
       "2"
      ],
      [
       "2",
       "True",
       "2",
       "3"
      ],
      [
       "3",
       "True",
       "3",
       "4"
      ],
      [
       "4",
       "True",
       "4",
       "5"
      ],
      [
       "5",
       "True",
       "5",
       "6"
      ],
      [
       "6",
       "False",
       "loop ends",
       "not executed"
      ]
     ],
     "code": "# while\ni = 1\nwhile i < 6:\n  print(i)\n  i += 1\n# Output, one per line:\n# 1 2 3 4 5",
     "fig": [
      "ic-py-while"
     ],
     "figAt": {
      "ic-py-while": 4
     },
     "figH": {
      "ic-py-while": "Run the while loop line by line"
     }
    },
    {
     "h": "while with break, continue and else",
     "pts": [
      "<b>break</b>: with the break statement we can <b>stop the loop even if the while condition is true</b>. In the example 3 is printed first, then <code>i == 3</code> is true and the loop stops: output 1 2 3.",
      "<b>continue</b>: with the continue statement we can <b>stop the current iteration, and continue with the next</b>. Only 3 is skipped: output 1 2 4 5 6.",
      "Look at the continue example: i starts at <b>0</b> and <code>i += 1</code> comes <b>before</b> the test. That is why 6 is printed, and why the loop does not get stuck. If the increment came after <code>continue</code>, i would stay 3 forever ‡.",
      "<b>else</b>: with the else statement we can run a block of code <b>once when the condition no longer is true</b>. After 5 is printed, i becomes 6, the condition is false and the message is printed.",
      "If a <code>while</code> loop is left by <code>break</code>, its <code>else</code> block is skipped, exactly as with <code>for</code> ‡."
     ],
     "code": "# 1) break\ni = 1\nwhile i < 6:\n  print(i)\n  if (i == 3):\n    break\n  i += 1\n# Output, one per line:\n# 1 2 3\n\n# 2) continue\ni = 0\nwhile i < 6:\n  i += 1\n  if i == 3:\n    continue\n  print(i)\n# Output, one per line:\n# 1 2 4 5 6\n\n# 3) else\ni = 1\nwhile i < 6:\n  print(i)\n  i += 1\nelse:\n  print(\"i is no longer less than 6\")\n# Output:\n#   1\n#   2\n#   3\n#   4\n#   5\n#   i is no longer less than 6",
     "fig": [
      "ic-py-wstop"
     ],
     "figAt": {
      "ic-py-wstop": 3
     },
     "figH": {
      "ic-py-wstop": "break, continue and else, line by line"
     }
    },
    {
     "h": "The for loop, with break and continue",
     "pts": [
      "A <code>for</code> loop is used for <b>iterating over a sequence</b> (that is either a list, a tuple, a dictionary, a set, or a string).",
      "This is less like the <code>for</code> keyword in other programming languages, and works more like an <b>iterator method</b> as found in other object-orientated programming languages.",
      "With the <code>for</code> loop we can execute a set of statements, <b>once for each item</b> in a list, tuple, set etc. No counter and no increment are needed.",
      "<b>break</b>: we can stop the loop before it has looped through all the items. If <code>print(x)</code> comes <b>before</b> the test, banana is printed: apple, banana. If the break comes <b>before the print</b>, only apple is printed.",
      "<b>continue</b>: we can stop the current iteration of the loop, and continue with the next. banana is skipped, cherry is still printed.",
      "A string is a sequence of characters, so <code>for x in \"CS\":</code> gives C and then S."
     ],
     "code": "# 1) every item\nfruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  print(x)\n# Output:\n#   apple\n#   banana\n#   cherry\n\n# 2) break after the print\nfruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  print(x)\n  if x == \"banana\":\n    break\n# Output:\n#   apple\n#   banana\n\n# 3) break before the print\nfruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  if x == \"banana\":\n    break\n  print(x)\n# Output: apple\n\n# 4) continue\nfruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  if x == \"banana\":\n    continue\n  print(x)\n# Output:\n#   apple\n#   cherry\n\n# 5) a string (our example)\nfor x in \"CS\":\n  print(x)\n# Output:\n#   C\n#   S",
     "fig": [
      "ic-py-for"
     ],
     "figAt": {
      "ic-py-for": 4
     },
     "figH": {
      "ic-py-for": "The place of break changes the output"
     }
    },
    {
     "h": "The range() function",
     "pts": [
      "To loop through a set of code <b>a specified number of times</b>, we can use the <code>range()</code> function.",
      "<code>range()</code> returns a sequence of numbers, <b>starting from 0 by default</b>, and <b>increments by 1 (by default)</b>, and ends at a specified number.",
      "<b>Note that range(6) is not the values of 0 to 6, but the values 0 to 5.</b> The end number itself is never included.",
      "Start value: <code>range(2, 6)</code> means values from 2 to 6 (but not including 6).",
      "Increment value: add a third parameter, <code>range(2, 30, 3)</code>. The last value is 29, because the next one, 32, passes 30.",
      "The increment can be negative to count down, as the star programs of LAB 8 do: <code>range(4, 0, -1)</code> gives 4 3 2 1."
     ],
     "table": [
      [
       "Call",
       "Values",
       "How many"
      ],
      [
       "range(6)",
       "0 1 2 3 4 5",
       "6"
      ],
      [
       "range(2, 6)",
       "2 3 4 5",
       "4"
      ],
      [
       "range(2, 30, 3)",
       "2 5 8 11 14 17 20 23 26 29",
       "10"
      ],
      [
       "range(4, 0, -1)",
       "4 3 2 1",
       "4"
      ],
      [
       "range(4, 0)",
       "none (empty) ‡",
       "0"
      ]
     ],
     "formula": [
      "range(stop)               0, 1, ..., stop - 1",
      "range(start, stop)        start, ..., stop - 1",
      "range(start, stop, step)  stop is never included"
     ],
     "code": "# 1)\nfor x in range(6):\n  print(x)\n# Output, one per line:\n# 0 1 2 3 4 5\n\n# 2)\nfor x in range(2, 6):\n  print(x)\n# Output, one per line:\n# 2 3 4 5\n\n# 3)\nfor x in range(2, 30, 3):\n  print(x)\n# Output, one per line:\n# 2 5 8 11 14 17 20 23 26 29",
     "fig": [
      "ic-py-range"
     ],
     "figAt": {
      "ic-py-range": 5
     },
     "figH": {
      "ic-py-range": "Build your own range()"
     }
    },
    {
     "h": "for with else, nested loops and pass",
     "pts": [
      "The <code>else</code> keyword in a for loop specifies a block of code to be executed <b>when the loop is finished</b>.",
      "<b>Note:</b> the else block will <b>NOT</b> be executed if the loop is stopped by a <b>break</b> statement. In example 2 the loop stops at 3, so only 0 1 2 are printed and \"Finally finished!\" is not.",
      "A <b>nested loop</b> is a loop inside a loop. The slide says the \"inner loop\" will be executed one time for each iteration of the \"outer loop\". Read it as: for <b>each</b> outer item, the inner loop runs <b>completely</b>, from its first item to its last.",
      "In the example the outer list has 3 items and the inner list has 3, so <code>print</code> runs 3 × 3 = 9 times.",
      "<b>pass</b>: for loops cannot be empty, but if you for some reason have a for loop with no content, put in the <code>pass</code> statement to avoid getting an error."
     ],
     "code": "# 1) for ... else\nfor x in range(6):\n  print(x)\nelse:\n  print(\"Finally finished!\")\n# Output:\n#   0\n#   1\n#   2\n#   3\n#   4\n#   5\n#   Finally finished!\n\n# 2) break skips the else\nfor x in range(6):\n  if x == 3:\n    break\n  print(x)\nelse:\n  print(\"Finally finished!\")\n# Output, one per line:\n# 0 1 2\n\n# 3) nested loops\nadj = [\"red\", \"big\", \"tasty\"]\nfruits = [\"apple\", \"banana\", \"cherry\"]\n\nfor x in adj:\n  for y in fruits:\n    print(x, y)\n# Output:\n#   red apple\n#   red banana\n#   red cherry\n#   big apple\n#   big banana\n#   big cherry\n#   tasty apple\n#   tasty banana\n#   tasty cherry\n\n# 4) pass\nfor x in [0, 1, 2]:\n  pass\n# Output: nothing",
     "fig": [
      "ic-py-more"
     ],
     "figAt": {
      "ic-py-more": 3
     },
     "figH": {
      "ic-py-more": "for with else, and a loop inside a loop"
     }
    },
    {
     "h": "LAB 8 solved: squares of a list and star shapes",
     "pts": [
      "<b>Squares</b>: turn every item of [1, 2, 3, 4] into its square using loops. Start an empty list, visit each item, <code>append</code> its square. The lab solves it with <code>for</code> (takes the item itself) and with <code>while</code> (needs an index, <code>len(x)</code> and <code>index += 1</code>). Both print [1, 4, 9, 16].",
      "<b>Every star shape</b> = an outer loop for the <b>rows</b> and an inner loop for the <b>stars of one row</b>. <code>print(\"* \", end=\"\")</code> stays on the same line, and an empty <code>print()</code> after the inner loop goes to a new line.",
      "<b>Shape 1, increasing</b>: k starts at 1 and grows by 1 after each row, so the rows have 1, 2, 3, 4 stars.",
      "<b>Shape 2, decreasing</b>: <code>range(rows, i, -1)</code> has rows - i values. For rows = 4 and i = 0, 1, 2, 3 that is 4, 3, 2, 1 stars.",
      "<b>Shape 3, decreasing and shifted right</b>: i goes 4, 3, 2, 1. The first inner loop prints rows - i spaces, the second prints i stars. Here <code>end=\" \"</code> adds one more space after each star.",
      "<b>Assignment, right star pyramid</b>: the maximum number of stars on one line is entered. The first part prints 1 up to 4 stars; the second part counts down with i - 1 stars, so 3, 2, 1 (the widest row is not repeated).",
      "The slide ends each pyramid row with <code>print(\"\\r\")</code>, and its shell shows an empty line between the rows. We use <code>print()</code>, which gives the shape the assignment asks for ‡. Its last round (i = 1) prints 0 stars, only an empty line.",
      "The slides also put a <code>;</code> at the end of the input lines. Python does not need it, so it is left out here ‡."
     ],
     "code": "# Squares with for\nx = [1, 2, 3, 4]\ny = []\nfor i in x:\n    y.append(pow(i, 2))\nprint(y)\n# Output: [1, 4, 9, 16]\n\n# Squares with while\nx = [1, 2, 3, 4]\ny = []\nindex = 0\nwhile index < len(x):\n    y.append(pow(x[index], 2))\n    index += 1\nprint(y)\n# Output: [1, 4, 9, 16]\n\n# Shape 1: increasing\nrows = int(input(\"Enter the number of rows: \"))\nk = 1\nfor i in range(rows):\n    for j in range(k):\n        print(\"* \", end=\"\")\n    k = k + 1\n    print()\n# Output:\n#   Enter the number of rows: 4\n#   *\n#   * *\n#   * * *\n#   * * * *\n\n# Shape 2: decreasing\nrows = int(input(\"Please enter the number of rows: \"))\nfor i in range(rows):\n    for j in range(rows, i, -1):\n        print(\"* \", end=\"\")\n    print()\n# Output:\n#   Please enter the number of rows: 4\n#   * * * *\n#   * * *\n#   * *\n#   *\n\n# Shape 3: decreasing, shifted right\nrows = int(input(\"Please enter the number of rows: \"))\nfor i in range(rows, 0, -1):\n    for j in range(rows-i):\n        print(end=\" \")\n    for j in range(i):\n        print(\"* \", end=\" \")\n    print()\n# Output:\n#   Please enter the number of rows: 4\n#   *  *  *  *\n#    *  *  *\n#     *  *\n#      *\n\n# Assignment: right star pyramid\nstar = int(input(\"Enter maximum stars you want display on a single line: \"))\nfor i in range(star):\n    for j in range(0, i + 1):\n        print(\"* \", end='')\n    print()\nfor i in range(star, 0, -1):\n    for j in range(0, i - 1):\n        print(\"* \", end='')\n    print()\n# Output:\n#   Enter maximum stars you want display on a single line: 4\n#   *\n#   * *\n#   * * *\n#   * * * *\n#   * * *\n#   * *\n#   *",
     "fig": [
      "ic-py-stars"
     ],
     "figAt": {
      "ic-py-stars": 6
     },
     "figH": {
      "ic-py-stars": "The star shapes, one row at a time"
     }
    },
    {
     "h": "Functions: define, call, parameters and arguments",
     "pts": [
      "A <b>function</b> is a block of code which <b>only runs when it is called</b>. You can pass data, known as <b>parameters</b>, into a function. A function can <b>return data</b> as a result.",
      "<b>Creating</b>: in Python a function is defined using the <code>def</code> keyword. The slide that only defines the function shows an empty shell: defining prints nothing.",
      "<b>Calling</b>: to call a function, use the function name followed by parenthesis: <code>my_function()</code>.",
      "<b>Arguments</b>: information can be passed into functions as arguments. They are specified after the function name, inside the parentheses. You can add as many arguments as you want, just separate them with a comma.",
      "The terms <b>parameter</b> and <b>argument</b> can be used for the same thing: information that are passed into a function. Exactly: a <b>parameter</b> is the variable listed inside the parentheses in the function <b>definition</b>; an <b>argument</b> is the value that is sent to the function when it is <b>called</b>.",
      "<b>Number of arguments</b>: by default, a function must be called with the correct number of arguments. If your function expects 2 arguments, you have to call the function with 2 arguments, not more, and not less.",
      "If you try to call it with 1 or 3 arguments, you will get an error. With 1: <code>TypeError: my_function() missing 1 required positional argument: 'lname'</code>."
     ],
     "code": "# 1) define and call\ndef my_function():\n  print(\"Hello from a function\")\nmy_function()\n# Output: Hello from a function\n\n# 2) one parameter\ndef my_function(fname):\n  print(\"Hello\" + \" \" + fname)\n\nmy_function(\"Nasser\")\nmy_function(\"Ahmed\")\nmy_function(\"Ali\")\n# Output:\n#   Hello Nasser\n#   Hello Ahmed\n#   Hello Ali\n\n# 3) two parameters\ndef my_function(fname, lname):\n  print(fname + \" \" + lname)\n\nmy_function(\"Ali\", \"Ahmed\")\n# Output: Ali Ahmed\n\n# 4) one argument is missing\ndef my_function(fname, lname):\n  print(fname + \" \" + lname)\n\nmy_function(\"Ali\")\n# Output: TypeError: my_function() missing 1 required positional argument: 'lname'\n\n# 5) three arguments (our run)\ndef my_function(fname, lname):\n  print(fname + \" \" + lname)\n\nmy_function(\"Ali\", \"Ahmed\", \"Omer\")\n# Output: TypeError: my_function() takes 2 positional arguments but 3 were given"
    },
    {
     "h": "*args, keyword arguments and default values",
     "pts": [
      "<b>Arbitrary arguments, *args</b>: if you do not know how many arguments will be passed into your function, add a <code>*</code> before the parameter name in the function definition.",
      "This way the function will receive a <b>tuple</b> of arguments, and can access the items accordingly. The index starts from 0, so <code>kids[2]</code> is the <b>third</b> argument: Ahmed.",
      "<b>Keyword arguments</b>: you can also send arguments with the <i>key = value</i> syntax. This way the <b>order of the arguments does not matter</b>. The definition lists child3 first and the call lists it last, but child3 is still \"Omer\".",
      "<b>Default parameter value</b>: if we call the function without argument, it uses the default value. <code>country = \"Egypt\"</code> is used only for the call <code>my_function()</code>."
     ],
     "code": "# 1) *args\ndef my_function(*kids):\n  print(\"The youngest child is \" + kids[2])\n\nmy_function(\"Ali\", \"Omer\", \"Ahmed\")\n# Output: The youngest child is Ahmed\n\n# 2) keyword arguments\ndef my_function(child3, child2, child1):\n  print(\"The youngest child is \" + child3)\n\nmy_function(child1 = \"Ali\", child2 = \"Ahmed\", child3 = \"Omer\")\n# Output: The youngest child is Omer\n\n# 3) default value\ndef my_function(country = \"Egypt\"):\n  print(\"I am from \" + country)\n\nmy_function(\"Sweden\")\nmy_function(\"India\")\nmy_function()\nmy_function(\"Brazil\")\n# Output:\n#   I am from Sweden\n#   I am from India\n#   I am from Egypt\n#   I am from Brazil",
     "fig": [
      "ic-py-args"
     ],
     "figAt": {
      "ic-py-args": 3
     },
     "figH": {
      "ic-py-args": "Where does each argument go?"
     }
    },
    {
     "h": "List argument, return and pass",
     "pts": [
      "<b>Passing a list</b>: you can send any data types of argument to a function (string, number, list, dictionary etc.), and it will be treated as the <b>same data type inside the function</b>. If you send a List as an argument, it will still be a List when it reaches the function, so you can loop over it.",
      "<b>Return values</b>: to let a function return a value, use the <code>return</code> statement. <code>my_function(3)</code> gives 5 * 3 = 15, then 25 and 45.",
      "<b>return is not print</b>: <code>return</code> hands the value back to the caller, who may print it, store it or use it in a sum. <code>print</code> only shows it. A function without <code>return</code> gives back <code>None</code> ‡.",
      "When Python reaches <code>return</code>, the function ends at once. Lines after it in the function do not run ‡.",
      "<b>The pass statement</b>: function definitions cannot be empty, but if you for some reason have a function definition with no content, put in the <code>pass</code> statement to avoid getting an error."
     ],
     "code": "# 1) a list as an argument\ndef my_function(food):\n  for x in food:\n    print(x)\n\nfruits = [\"apple\", \"banana\", \"cherry\"]\n\nmy_function(fruits)\n# Output:\n#   apple\n#   banana\n#   cherry\n\n# 2) return\ndef my_function(x):\n  return 5 * x\n\nprint(my_function(3))\nprint(my_function(5))\nprint(my_function(9))\n# Output:\n#   15\n#   25\n#   45\n\n# 3) pass\ndef myfunction():\n  pass\n# Output: nothing\n\n# 4) no return (our example)\ndef twice(x):\n  x * 2\n\nprint(twice(4))\n# Output: None",
     "fig": [
      "ic-py-fn"
     ],
     "figAt": {
      "ic-py-fn": 3
     },
     "figH": {
      "ic-py-fn": "Follow a call: in, run, and back"
     }
    },
    {
     "h": "LAB 9 solved, and exam problems written in Python",
     "pts": [
      "<b>Calculator</b>: receive two numbers and an operation (+, -, *, /) from the user and show the result using functions. One function per operation returns the result, and an if / elif / else chain picks the function. <code>float()</code> is why 4 and 6 are shown as 4.0 and 6.0.",
      "Any other symbol reaches <code>else</code>: \"Wrong choice! please try again\". Dividing by 0 is not handled in the lab: Python stops with <code>ZeroDivisionError</code> ‡.",
      "<b>Even numbers</b>: print the even numbers from a given list using functions. <code>n % 2 == 0</code> means the remainder of dividing by 2 is 0. The function collects the even items in a new list and <b>returns</b> it <b>after</b> the loop ends.",
      "<b>Practice from the finals.</b> The papers asked the next three as a <b>flowchart and pseudocode</b> (2021/22: flowchart and C++ code), never as Python. Writing them in Python is good practice, because the steps are the same.",
      "(1) Average of 3 quizzes for N students, \"Passed\" if the average is 20 or more, else \"Failed\" (Exam 2025/26). (2) N factorial, tested with N = 6: 720 (Exam 2022/23). (3) \"Tall\" if the height is 175 or more, \"Short\" if less, error message if it is zero or less (Exam 2021/22).",
      "In the height program the error case is tested <b>first</b>. If it came last, a height of 0 would already be caught by \"Short\"."
     ],
     "code": "# LAB 9: calculator\nnum1 = float(input(\"Enter first number: \"))\nnum2 = float(input(\"Enter second number: \"))\nop = input(\"Enter operation you want to apply: \")\ndef add(n1, n2):\n    return n1 + n2\ndef sub(n1, n2):\n    return n1 - n2\ndef mul(n1, n2):\n    return n1 * n2\ndef div(n1, n2):\n    return n1 / n2\nif (op == '+'):\n    print(num1, \"+\", num2, \"=\", add(num1, num2))\nelif (op == '-'):\n    print(num1, \"-\", num2, \"=\", sub(num1, num2))\nelif (op == '*'):\n    print(num1, \"*\", num2, \"=\", mul(num1, num2))\nelif (op == '/'):\n    print(num1, \"/\", num2, \"=\", div(num1, num2))\nelse:\n    print(\"Wrong choice! please try again\")\n# Output:\n#   Enter first number: 4\n#   Enter second number: 6\n#   Enter operation you want to apply: +\n#   4.0 + 6.0 = 10.0\n\n# LAB 9: even numbers\ndef is_even_num(x):\n    enum = []\n    for n in x:\n        if n % 2 == 0:\n            enum.append(n)\n    return enum\nprint(is_even_num([1, 2, 3, 4, 5, 6, 7, 8, 9]))\n# Output: [2, 4, 6, 8]\n\n# Quiz average (1 student here)\nn = int(input(\"Number of students: \"))\nfor i in range(n):\n    q1 = float(input(\"Quiz1: \"))\n    q2 = float(input(\"Quiz2: \"))\n    q3 = float(input(\"Quiz3: \"))\n    avg = (q1 + q2 + q3) / 3\n    print(\"Average =\", avg)\n    if avg >= 20:\n        print(\"Passed\")\n    else:\n        print(\"Failed\")\n# Output:\n#   Number of students: 1\n#   Quiz1: 18\n#   Quiz2: 20\n#   Quiz3: 25\n#   Average = 21.0\n#   Passed\n\n# Factorial\nn = int(input(\"N = \"))\nf = 1\nfor i in range(1, n + 1):\n    f = f * i\nprint(\"N! =\", f)\n# Output:\n#   N = 6\n#   N! = 720\n\n# Tall or Short\nh = float(input(\"Height in cm: \"))\nif h <= 0:\n    print(\"Error\")\nelif h >= 175:\n    print(\"Tall\")\nelse:\n    print(\"Short\")\n# Output:\n#   Height in cm: 175\n#   Tall",
     "fig": [
      "ic-py-labs"
     ],
     "figAt": {
      "ic-py-labs": 5
     },
     "figH": {
      "ic-py-labs": "The lab programs and exam problems, running"
     }
    },
    {
     "h": "The course book examples: in, range lists, prices and functions",
     "pts": [
      "<b>in</b> checks whether a value is in a list and gives True or False.<pre>top = ['mushrooms', 'onions']\nprint('mushrooms' in top)\nprint('pepperoni' in top)</pre>Output:<pre>True\nFalse</pre>",
      "<b>and</b> needs both tests True; <b>or</b> needs at least one.<pre>a = 22\nb = 18\nprint(a &gt;= 21 and b &gt;= 21)\nprint(a &gt;= 21 or b &gt;= 21)</pre>Output:<pre>False\nTrue</pre>",
      "<b>list(range())</b> makes a list of numbers; the end value is never included.<pre>print(list(range(1, 6)))\nprint(list(range(2, 11, 2)))</pre>Output:<pre>[1, 2, 3, 4, 5]\n[2, 4, 6, 8, 10]</pre>",
      "<b>List comprehension:</b> a list built in one line. It gives the same final list as a loop with append.<pre>squares = [v**2 for v in range(1, 6)]\nprint(squares)</pre>Output:<pre>[1, 4, 9, 16, 25]</pre>If <code>print</code> stays <b>inside</b> the loop, as in the book's first version, the growing list is printed in every pass: [1], then [1, 4], and so on.",
      "<b>Admission price</b> (if, elif, else). Only the first true branch runs.<pre>age = 12\nif age &lt; 4:\n    price = 0\nelif age &lt; 18:\n    price = 5\nelif age &lt; 65:\n    price = 10\nelse:\n    price = 5\nprint(\"Cost: $\" + str(price))</pre>Output:<pre>Cost: $5</pre>",
      "<b>Exercise of the book: what is the output?</b> (the list is shortened here)<pre>available = ['mushrooms', 'olives',\n             'extra cheese']\nwanted = ['mushrooms', 'french fries',\n          'extra cheese']\nfor t in wanted:\n    if t in available:\n        print(\"Adding \" + t + \".\")\n    else:\n        print(\"Sorry, we don't have\",\n              t + \".\")\nprint(\"Finished making your pizza!\")</pre>Output:<pre>Adding mushrooms.\nSorry, we don't have french fries.\nAdding extra cheese.\nFinished making your pizza!</pre>In the book the last print is indented inside else, so there the \"Finished\" line appears only once, straight after the \"Sorry\" line, <b>before</b> \"Adding extra cheese.\"",
      "<b>Functions of the book:</b> a function is a named block of code designed to do one specific job.<pre>def rectangle_area(length, width):\n    print('rectangle area =',\n          length * width)\n\nrectangle_area(100, 5)\nrectangle_area(30, 10)</pre>Output:<pre>rectangle area = 500\nrectangle area = 300</pre>",
      "<b>Returning a value:</b> the text in triple quotes is a docstring that describes the function ‡.<pre>def full_name(first, last):\n    \"\"\"Return a full name.\"\"\"\n    name = first + \" \" + last\n    return name.title()\n\nprint(full_name(\"jimi\", \"hendrix\"))</pre>Output:<pre>Jimi Hendrix</pre>"
     ]
    }
   ],
   "cards": [
    [
     "The six comparison operators in Python",
     "== equals\n!= not equals\n< less than\n<= less than or equal to\n> greater than\n>= greater than or equal to"
    ],
    [
     "= or == ?",
     "= stores a value in a variable. == asks if two values are equal, and gives True or False."
    ],
    [
     "What is indentation used for in Python?",
     "It is the whitespace at the beginning of a line. Python uses it to define scope in the code (which lines belong to the block). Other languages often use curly-brackets."
    ],
    [
     "elif",
     "Python's way of saying \"if the previous conditions were not true, then try this condition\"."
    ],
    [
     "else (after if)",
     "Catches anything which isn't caught by the preceding conditions. It has no condition and can come without elif."
    ],
    [
     "Short hand if ... else",
     "print(\"A\") if a > b else print(\"B\")\nOne statement for if and one for else, all on the same line."
    ],
    [
     "and / or / not",
     "and: true only if both conditions are true\nor: true if at least one is true\nnot: reverses the result"
    ],
    [
     "pass",
     "A statement that does nothing. Put it in an empty if, for loop or function definition to avoid getting an error."
    ],
    [
     "Nested if",
     "An if statement inside another if statement."
    ],
    [
     "The two primitive loop commands in Python",
     "while loops and for loops"
    ],
    [
     "while loop",
     "Executes a set of statements as long as a condition is true. Remember to increment i, or else the loop will continue forever."
    ],
    [
     "break",
     "Stops the whole loop, even if the while condition is true or items are left."
    ],
    [
     "continue",
     "Stops the current iteration only, and continues with the next."
    ],
    [
     "else after a loop",
     "Runs once when the loop is finished (the condition is no longer true, or all items are used). It is NOT executed if the loop is stopped by break."
    ],
    [
     "for loop",
     "Iterates over a sequence (a list, a tuple, a dictionary, a set, or a string): once for each item."
    ],
    [
     "range(start, stop, step)",
     "start is 0 by default, step is 1 by default, stop is never included.\nrange(6): 0 to 5\nrange(2, 6): 2 to 5\nrange(2, 30, 3): 2, 5, 8, ..., 29"
    ],
    [
     "Nested loop",
     "A loop inside a loop. The inner loop runs completely for each iteration of the outer loop."
    ],
    [
     "Function",
     "A block of code which only runs when it is called. It can take data (parameters) and can return data as a result. Defined using def."
    ],
    [
     "Parameter or argument?",
     "Parameter: the variable listed inside the parentheses in the function definition.\nArgument: the value that is sent to the function when it is called."
    ],
    [
     "*args",
     "A * before the parameter name: use it when you do not know how many arguments will be passed. The function receives a tuple of arguments."
    ],
    [
     "Keyword arguments and default value",
     "Keyword: my_function(child1 = \"Ali\", child2 = \"Ahmed\"), so the order does not matter.\nDefault: def my_function(country = \"Egypt\"), used when the call gives no argument."
    ],
    [
     "return",
     "Lets a function return a value to the caller: return 5 * x. print only shows a value on the screen."
    ],
    [
     "List comprehension",
     "A list built in one line: [v**2 for v in range(1, 6)] gives [1, 4, 9, 16, 25]."
    ]
   ],
   "qa": [
    [
     "Given a list of numbers, write a program to turn every item of a list into its square using loops. Given: [1, 2, 3, 4]. Expected output: [1, 4, 9, 16].",
     "With a for loop:\nx = [1, 2, 3, 4]\ny = []\nfor i in x:\n    y.append(pow(i, 2))\nprint(y)\n\nWith a while loop:\nx = [1, 2, 3, 4]\ny = []\nindex = 0\nwhile index < len(x):\n    y.append(pow(x[index], 2))\n    index += 1\nprint(y)\n\nBoth print [1, 4, 9, 16]. Start with an empty list y, then append the square of each item. pow(i, 2) is i to the power 2. In the while version you must increase index yourself.",
     "LAB 8"
    ],
    [
     "Write a program to print an increasing star triangle (1, 2, 3, 4 stars) according to the number of rows entered by the user.",
     "rows = int(input(\"Enter the number of rows: \"))\nk = 1\nfor i in range(rows):\n    for j in range(k):\n        print(\"* \", end=\"\")\n    k = k + 1\n    print()\n\nOutput for 4 rows:\nEnter the number of rows: 4\n*\n* *\n* * *\n* * * *\n\nThe outer loop makes the rows. The inner loop prints k stars on the same line (end=\"\"), then k grows by 1 and print() starts a new line.",
     "LAB 8"
    ],
    [
     "Write a program to print a decreasing star triangle (4, 3, 2, 1 stars) according to the number of rows entered by the user.",
     "rows = int(input(\"Please enter the number of rows: \"))\nfor i in range(rows):\n    for j in range(rows, i, -1):\n        print(\"* \", end=\"\")\n    print()\n\nOutput for 4 rows:\nPlease enter the number of rows: 4\n* * * *\n* * *\n* *\n*\n\nrange(rows, i, -1) counts down from rows and stops before i, so it has rows - i values: 4, 3, 2, 1 stars.",
     "LAB 8"
    ],
    [
     "Write a program to print a decreasing star shape in which every row is also shifted to the right, according to the number of rows entered by the user.",
     "rows = int(input(\"Please enter the number of rows: \"))\nfor i in range(rows, 0, -1):\n    for j in range(rows-i):\n        print(end=\" \")\n    for j in range(i):\n        print(\"* \", end=\" \")\n    print()\n\nOutput for 4 rows:\nPlease enter the number of rows: 4\n*  *  *  *\n *  *  *\n  *  *\n   *\n\ni is the number of stars: 4, 3, 2, 1. The first inner loop prints rows - i spaces (0, 1, 2, 3), the second prints i stars.",
     "LAB 8"
    ],
    [
     "Assignment: write a program to print a right star pyramid according to the maximum number of stars printed in a single line, entered by the user (for example 4).",
     "star = int(input(\"Enter maximum stars you want display on a single line: \"))\nfor i in range(star):\n    for j in range(0, i + 1):\n        print(\"* \", end='')\n    print()\nfor i in range(star, 0, -1):\n    for j in range(0, i - 1):\n        print(\"* \", end='')\n    print()\n\nOutput for 4:\nEnter maximum stars you want display on a single line: 4\n*\n* *\n* * *\n* * * *\n* * *\n* *\n*\n\nThe first part prints 1 to 4 stars. The second part prints i - 1 stars for i = 4, 3, 2, 1, that is 3, 2, 1 and 0, so the longest row is not repeated. The slide ends each row with print(\"\\r\"); print() is enough ‡.",
     "LAB 8, Assignment"
    ],
    [
     "Write a program to receive two numbers and a mathematical operation (+, -, *, /) from the user and show the result using functions.",
     "num1 = float(input(\"Enter first number: \"))\nnum2 = float(input(\"Enter second number: \"))\nop = input(\"Enter operation you want to apply: \")\ndef add(n1, n2):\n    return n1 + n2\ndef sub(n1, n2):\n    return n1 - n2\ndef mul(n1, n2):\n    return n1 * n2\ndef div(n1, n2):\n    return n1 / n2\nif (op == '+'):\n    print(num1, \"+\", num2, \"=\", add(num1, num2))\nelif (op == '-'):\n    print(num1, \"-\", num2, \"=\", sub(num1, num2))\nelif (op == '*'):\n    print(num1, \"*\", num2, \"=\", mul(num1, num2))\nelif (op == '/'):\n    print(num1, \"/\", num2, \"=\", div(num1, num2))\nelse:\n    print(\"Wrong choice! please try again\")\n\nRun with 4, 6 and +: 4.0 + 6.0 = 10.0\nEach function returns its result, and the if / elif / else chain chooses which one to call. Any other symbol gives \"Wrong choice! please try again\".",
     "LAB 9"
    ],
    [
     "Write a Python program to print the even numbers from a given list using functions.",
     "def is_even_num(x):\n    enum = []\n    for n in x:\n        if n % 2 == 0:\n            enum.append(n)\n    return enum\nprint(is_even_num([1, 2, 3, 4, 5, 6, 7, 8, 9]))\n\nOutput: [2, 4, 6, 8]\nn % 2 == 0 is true when n has no remainder after dividing by 2. The return line must be outside the for loop, so that all items are checked first.",
     "LAB 9"
    ],
    [
     "What is the difference between break and continue? Give the output of each when the loop prints 1 to 6 and the special value is 3.",
     "break stops the whole loop: nothing after it is done, even if the condition is still true. continue stops only the current iteration and goes on with the next one.\n\nIf the test i == 3 comes before the print:\nwith break the output is 1 2\nwith continue the output is 1 2 4 5 6\n\nIn the LAB 8 break example the print comes before the test, so 3 is printed too: 1 2 3."
    ],
    [
     "Explain with short examples: parameter, argument, *args, keyword argument, default parameter value.",
     "Parameter: the variable inside the parentheses in the definition, like fname in def my_function(fname).\nArgument: the value sent when the function is called, like \"Ali\" in my_function(\"Ali\").\n*args: def my_function(*kids) accepts any number of arguments and receives them as a tuple, so kids[2] is the third one.\nKeyword argument: my_function(child1 = \"Ali\", child2 = \"Ahmed\", child3 = \"Omer\"), so the order does not matter.\nDefault parameter value: def my_function(country = \"Egypt\"); the call my_function() uses \"Egypt\"."
    ],
    [
     "Write a Python program that reads a height in cm and displays \"Tall\" if it is 175 or more, \"Short\" if it is less than 175, and an error message if it is zero or less.",
     "h = float(input(\"Height in cm: \"))\nif h <= 0:\n    print(\"Error\")\nelif h >= 175:\n    print(\"Tall\")\nelse:\n    print(\"Short\")\n\n175 gives Tall, 174 gives Short, 0 gives Error. The error case is tested first, otherwise 0 would be displayed as Short.\nThe paper of 2021/22 asked this problem as a flowchart and C++ code, not in Python.",
     "Lecture: same problem as Exam 2021/22 (asked there in C++)"
    ]
   ],
   "quiz": [
    {
     "q": "What does this program print?<pre>a = 2\nb = 330\nprint(\"A\") if a &gt; b else print(\"B\")</pre>",
     "o": [
      [
       "A",
       "A is printed only when a &gt; b is true, but 2 is not greater than 330."
      ],
      [
       "B",
       "Correct. 2 &gt; 330 is false, so the statement after else runs and prints B."
      ],
      [
       "A B",
       "Only one of the two statements runs, never both: the condition chooses between them."
      ],
      [
       "An error, because the if must be on its own line",
       "The short hand if ... else is allowed when there is one statement for if and one for else."
      ]
     ],
     "a": 1,
     "src": "Lab sheet 8 example"
    },
    {
     "q": "What is printed, in order?<pre>i = 0\nwhile i &lt; 6:\n  i += 1\n  if i == 3:\n    continue\n  print(i)</pre>",
     "o": [
      [
       "1 2",
       "This is what break would give. continue skips only the round of 3 and the loop goes on."
      ],
      [
       "0 1 2 4 5",
       "i is increased before the print, so 0 is never printed, and the last round makes i equal to 6."
      ],
      [
       "1 2 4 5 6",
       "Correct. When i is 3, continue jumps to the next round before print, and the last round starts with i = 5 and prints 6."
      ],
      [
       "1 2 4 5",
       "The condition is tested when i is 5; then i becomes 6 inside the loop and is printed."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 8 example"
    },
    {
     "q": "What is printed?<pre>fruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  if x == \"banana\":\n    break\n  print(x)</pre>",
     "o": [
      [
       "apple",
       "Correct. When x is \"banana\", break leaves the loop before print(x) is reached, so only apple was printed."
      ],
      [
       "apple banana",
       "This is the output when print(x) is written before the if, as in the first break example of the lab."
      ],
      [
       "apple cherry",
       "This is the output with continue, which skips banana and still visits cherry. break stops everything."
      ],
      [
       "apple banana cherry",
       "This is the output of the loop without any break: all the items would be printed."
      ]
     ],
     "a": 0,
     "src": "Lab sheet 8 example"
    },
    {
     "q": "What is the <b>last</b> number printed by this loop?<pre>for x in range(2, 30, 3):\n  print(x)</pre>",
     "o": [
      [
       "30",
       "30 is the stop value, and range() never includes the stop value. Also, 30 is not reached by steps of 3 from 2."
      ],
      [
       "28",
       "28 is not in the sequence: starting from 2 with step 3 the values are 2, 5, 8, ..., 26, 29."
      ],
      [
       "26",
       "26 is printed, but it is not the last one: 26 + 3 = 29 is still below 30."
      ],
      [
       "29",
       "Correct. The values are 2, 5, 8, 11, 14, 17, 20, 23, 26, 29. The next one, 32, passes the stop value 30."
      ]
     ],
     "a": 3,
     "src": "Lab sheet 8 example"
    },
    {
     "q": "What is printed?<pre>for x in range(6):\n  if x == 3:\n    break\n  print(x)\nelse:\n  print(\"Finally finished!\")</pre>",
     "o": [
      [
       "0 1 2 Finally finished!",
       "The else block of a loop is not executed when the loop is stopped by a break statement."
      ],
      [
       "0 1 2",
       "Correct. The loop is stopped by break when x is 3, before print, and a break also skips the else block."
      ],
      [
       "0 1 2 3",
       "The break comes before print(x), so 3 is never printed."
      ],
      [
       "0 1 2 4 5 Finally finished!",
       "This is the output with continue instead of break: 3 is skipped and the loop finishes normally."
      ]
     ],
     "a": 1,
     "src": "Lab sheet 8 example"
    },
    {
     "q": "The program must turn [1, 2, 3, 4] into [1, 4, 9, 16]. Which line completes it?<pre>x = [1, 2, 3, 4]\ny = []\nfor i in x:\n    ________\nprint(y)</pre>",
     "o": [
      [
       "<code>y.append(i * 2)</code>",
       "This doubles each item instead of squaring it and prints [2, 4, 6, 8]."
      ],
      [
       "<code>y = pow(i, 2)</code>",
       "This replaces the list with one number each time, so at the end only 16 is printed."
      ],
      [
       "<code>y.append(pow(i, 2))</code>",
       "Correct. pow(i, 2) is the square of the item, and append adds it to the end of the list y."
      ],
      [
       "<code>y.append(pow(2, i))</code>",
       "The two numbers are swapped: this is 2 to the power i and prints [2, 4, 8, 16]."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 8"
    },
    {
     "q": "For rows = 4 the program must print rows of 4, 3, 2 and 1 stars. Which inner loop is right?<pre>for i in range(rows):\n    ________\n        print(\"* \", end=\"\")\n    print()</pre>",
     "o": [
      [
       "<code>for j in range(rows, i, -1):</code>",
       "Correct. It counts down from rows and stops before i, so it runs rows - i times: 4, 3, 2, 1."
      ],
      [
       "<code>for j in range(i):</code>",
       "This runs i times, so the rows have 0, 1, 2, 3 stars: the shape grows instead of shrinking."
      ],
      [
       "<code>for j in range(rows, 0, -1):</code>",
       "This does not depend on i, so every row has 4 stars and the shape is a square."
      ],
      [
       "<code>for j in range(i, rows, -1):</code>",
       "Start is below stop with a negative step, so the range is empty and no star is printed."
      ]
     ],
     "a": 0,
     "src": "Lab sheet 8"
    },
    {
     "q": "What is printed?<pre>def my_function(*kids):\n  print(\"The youngest child is \" + kids[2])\n\nmy_function(\"Ali\", \"Omer\", \"Ahmed\")</pre>",
     "o": [
      [
       "The youngest child is Omer",
       "Omer is kids[1]. The index of a tuple starts from 0, so index 2 is the third argument."
      ],
      [
       "The youngest child is Ali",
       "Ali is the first argument, which is kids[0], not kids[2]."
      ],
      [
       "An error, because three arguments are sent to one parameter",
       "The * before kids lets the function receive any number of arguments as one tuple."
      ],
      [
       "The youngest child is Ahmed",
       "Correct. The three arguments are received as a tuple and kids[2] is the third one, Ahmed."
      ]
     ],
     "a": 3,
     "src": "Lab sheet 9 example"
    },
    {
     "q": "What does the <b>third</b> call print?<pre>def my_function(country = \"Egypt\"):\n  print(\"I am from \" + country)\n\nmy_function(\"Sweden\")\nmy_function(\"India\")\nmy_function()\nmy_function(\"Brazil\")</pre>",
     "o": [
      [
       "I am from India",
       "The value of the previous call is not kept. Every call starts again from its own argument or the default."
      ],
      [
       "I am from Egypt",
       "Correct. The third call has no argument, so the default value written in the definition is used."
      ],
      [
       "I am from",
       "country is not empty: when the argument is missing, the default value \"Egypt\" takes its place."
      ],
      [
       "A TypeError for a missing argument",
       "That happens only when the parameter has no default value. Here the default is \"Egypt\"."
      ]
     ],
     "a": 1,
     "src": "Lab sheet 9 example"
    },
    {
     "q": "What is printed?<pre>def is_even_num(x):\n    enum = []\n    for n in x:\n        if n % 2 == 0:\n            enum.append(n)\n    return enum\nprint(is_even_num([1, 2, 3, 4, 5, 6, 7, 8, 9]))</pre>",
     "o": [
      [
       "[1, 3, 5, 7, 9]",
       "These are the odd items. They leave a remainder of 1, so the condition n % 2 == 0 is false for them."
      ],
      [
       "[2]",
       "This would happen if return were inside the if, right after enum.append(n): the function would end at the first even number."
      ],
      [
       "[2, 4, 6, 8]",
       "Correct. The items with no remainder after dividing by 2 are collected, and the list is returned after the loop."
      ],
      [
       "4",
       "4 is how many even numbers there are. The function returns the list itself, not its length."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 9"
    },
    {
     "q": "What happens when this program is run?<pre>a = 33\nb = 200\nif b &gt; a:\nprint(\"b is greater than a\")</pre>",
     "o": [
      [
       "It prints: b is greater than a",
       "The condition would be true, but the program does not even start because the block is not indented."
      ],
      [
       "It runs and prints nothing",
       "Nothing is printed only because of the error; the program is refused, it does not run silently."
      ],
      [
       "A TypeError is raised",
       "TypeError comes, for example, from calling a function with a wrong number of arguments. Here the problem is the spacing."
      ],
      [
       "An IndentationError is raised",
       "Correct. Python expects an indented block after the if line, and print starts at the beginning of the line."
      ]
     ],
     "a": 3,
     "src": "Lab sheet 8 example"
    },
    {
     "q": "What is printed for x = 80?<pre>x = 80\nif x &gt;= 50:\n  print(\"Pass\")\nelif x &gt;= 65:\n  print(\"Good\")\nelif x &gt;= 75:\n  print(\"Very good\")\nelse:\n  print(\"Fail\")</pre>",
     "o": [
      [
       "Pass",
       "Correct. 80 &gt;= 50 is true, so the first branch runs and the other conditions are not tested."
      ],
      [
       "Very good",
       "The third condition is also true for 80, but the chain already stopped at the first true condition."
      ],
      [
       "Pass Good Very good",
       "This would be the output of three separate if statements. With elif only one branch runs."
      ],
      [
       "Fail",
       "else runs only when all the conditions before it are false, and here the first one is true."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is printed?<pre>i = 1\ns = 0\nwhile i &lt; 10:\n  s += i\n  i += 3\nprint(s, i)</pre>",
     "o": [
      [
       "22 13",
       "This counts one round too many: when i is 10 the condition 10 &lt; 10 is false, so 10 is not added."
      ],
      [
       "12 10",
       "Correct. The rounds use i = 1, 4, 7, so s = 1 + 4 + 7 = 12, and i stops at 10."
      ],
      [
       "12 7",
       "s is right, but i is increased after the last addition, so it leaves the loop as 10, not 7."
      ],
      [
       "45 10",
       "45 is the sum of 1 to 9 with steps of 1. Here i grows by 3 each time."
      ]
     ],
     "a": 1
    },
    {
     "q": "What does this loop print?<pre>for n in range(10, 0, -3):\n  print(n, end=\" \")</pre>",
     "o": [
      [
       "10 7 4 1 0",
       "After 1 the next value is -2, which has passed the stop value. 0 is not produced and is never included."
      ],
      [
       "7 4 1",
       "The start value is included: the sequence begins with 10 itself."
      ],
      [
       "10 7 4 1",
       "Correct. It starts at 10, subtracts 3 each time and stops before reaching 0."
      ],
      [
       "10 7 4",
       "1 is still greater than the stop value 0, so it belongs to the sequence."
      ]
     ],
     "a": 2
    },
    {
     "q": "What is the value printed at the end?<pre>c = 0\nfor i in range(3):\n  for j in range(i, 4):\n    c += 1\nprint(c)</pre>",
     "o": [
      [
       "9",
       "Correct. The inner loop runs 4 times for i = 0, 3 times for i = 1 and 2 times for i = 2: 4 + 3 + 2 = 9."
      ],
      [
       "12",
       "12 = 3 × 4 is right only if the inner loop always starts from 0. Here it starts from i."
      ],
      [
       "10",
       "10 = 4 + 3 + 2 + 1 counts an extra round for i = 3, but range(3) stops at 2."
      ],
      [
       "6",
       "6 = 3 + 2 + 1 treats range(i, 4) as if it ended at 2; it includes 3 as well."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the code below, which statement is right?<pre>def area(side):\n  return side * side\n\nprint(area(5))</pre>",
     "o": [
      [
       "side is the argument and 5 is the parameter",
       "The two words are swapped: the variable in the definition is the parameter, the value sent is the argument."
      ],
      [
       "area is the parameter and side is the argument",
       "area is the name of the function, not data that is passed into it."
      ],
      [
       "side and 5 are both parameters",
       "5 is a value sent in the call, so it is an argument; only side is written in the definition."
      ],
      [
       "side is the parameter and 5 is the argument",
       "Correct. side is listed inside the parentheses in the definition, and 5 is the value sent when the function is called."
      ]
     ],
     "a": 3
    },
    {
     "q": "A function starts running as soon as Python reads its <code>def</code> block.",
     "o": [
      [
       "True",
       "Reading def only creates the function. The lab slide that defines my_function without calling it shows an empty shell."
      ],
      [
       "False",
       "Correct. A function is a block of code which only runs when it is called, by its name followed by parenthesis."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which line gives a syntax error?",
     "o": [
      [
       "<code>if x == 5: print(\"yes\")</code>",
       "This is a valid short hand if: one statement on the same line as the condition."
      ],
      [
       "<code>if x = 5: print(\"yes\")</code>",
       "Correct. A single = stores a value; a comparison inside if needs ==, so Python refuses this line."
      ],
      [
       "<code>if x != 5: print(\"yes\")</code>",
       "This is valid: != is the \"not equals\" operator."
      ],
      [
       "<code>if not x == 5: print(\"yes\")</code>",
       "This is valid: not reverses the result of the comparison x == 5."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the output?<pre>s = []\nfor v in range(1, 4):\n  s.append(v**2)\n  print(s)</pre>",
     "o": [
      [
       "[1, 4, 9]",
       "This is only the last line. The print is inside the loop, so it runs in every pass."
      ],
      [
       "[1], [1, 4], [1, 4, 9] on three lines",
       "Correct. The growing list is printed after each append."
      ],
      [
       "1, 4, 9 on three lines",
       "The program prints the list s, not the new item alone."
      ],
      [
       "[1, 4, 9, 16] once",
       "range(1, 4) stops before 4, so 16 is never added."
      ]
     ],
     "a": 1
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2025/2026",
   "meta": "First term 2025/2026 · 2 hours · 60 marks · CS 101 · 5 questions · calculator allowed · Prof. Mahmoud Gadallah, Dr. Mona Laqusha",
   "note": "Transcribed word for word from two clear photos (pages 1 and 2). No official key exists; every answer was solved from the course material, and facts that are in neither the slides nor the course book end with ‡. Question 1, items 14 and 20, are the same question printed twice in the paper. \"Cash Memory\" is the paper's spelling of cache memory. In item 9 the correct term (multitasking) is not among the choices. Eight of the ten True/False sentences of Question 2 are exercises of the course book, word for word (Chapters 1, 3, 4, 5 and 7).",
   "sections": [
    {
     "title": "Question 1 · Choose the correct answer",
     "marks": "20 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "The programmer needs ................ To translate the programs into machine language.",
       "o": [
        "the BIOS",
        "an operating system",
        "a utility program",
        "a compiler"
       ],
       "a": 3,
       "why": "A compiler is a language translator that converts a high level language program into machine language (L7, Compiler).",
       "ow": [
        "The BIOS holds the start-up instructions for accepting input and output; it does not do this job (L7, Booting step 1).",
        "An operating system controls and manages the hardware and the running programs; that is a different job (L7, Operating systems).",
        "A utility program does a support job such as compressing files or detecting viruses, not this one (L7, Utility programs).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "................ Is a storage medium that records data using electronic technology.",
       "o": [
        "Solid State Drive",
        "Flash memory",
        "Both a and b",
        "Floppy Disk"
       ],
       "a": 2,
       "why": "A flash disk is made of memory chips with no platters or access arms (L2, Flash disk). A solid state drive uses the same flash chips, so both are electronic. (Book, Ch. 3)",
       "ow": [
        "True, but not complete: flash memory also stores data electronically, so the choice that has both is better.",
        "True, but not complete: a solid state drive is also electronic, with no moving parts, so the choice that has both is better.",
        null,
        "A floppy disk is a magnetic medium with a rotating disk, not an electronic one."
       ]
      },
      {
       "type": "mcq",
       "q": "......... is a utility program that makes peripheral devices function properly.",
       "o": [
        "Driver",
        "File management",
        "Search program",
        "Anti virus"
       ],
       "a": 0,
       "why": "Driver: a utility program that makes peripheral devices function properly. This is the exact sentence of the lab (L7, Booting step 4, System configuration).",
       "ow": [
        null,
        "File management is the job of organising files (create, copy, move, delete); it does not match the description.",
        "A search program only finds files on the storage devices; it does not run any peripheral.",
        "Antivirus software detects and removes viruses; it is a utility with a different job (L7, Utility programs)."
       ]
      },
      {
       "type": "mcq",
       "q": "......... is a database that stores information about peripherals and software.",
       "o": [
        "Registry",
        "Cash Memory",
        "Driver",
        "Peripheral"
       ],
       "a": 0,
       "why": "Registry: a database that stores information about peripherals and software (L7, Booting step 4, System configuration). \"Cash\" is the paper's spelling of cache.",
       "ow": [
        null,
        "Cache is a very fast memory on or close to the CPU, so it does not fit the description (L2, Sheet 4).",
        "A driver is a utility program that makes a peripheral device function properly, which is not what is described (L7, Booting step 4).",
        "A peripheral is a device connected to the computer, so it is hardware and not a database (L7, Booting step 4)."
       ]
      },
      {
       "type": "mcq",
       "q": "......... is the unit of the CPU that makes sure everything happens at the right time and instructs the ALU, FPU, and registers what to do.",
       "o": [
        "The Decode Unit",
        "The Control Unit",
        "The Bus Interface Unit",
        "The Pre-Fetch Unit"
       ],
       "a": 1,
       "why": "The control unit (CU) controls and co-ordinates the computer components: it reads the next instruction, gets the data and tells the ALU or the registers what to do (L2, Control unit).",
       "ow": [
        "The decode unit only translates instructions into a form the ALU and FPU understand; it does not direct the other units.",
        null,
        "The bus interface unit only moves instructions and data between the CPU and the other hardware (L2, CPU interface unit).",
        "The pre-fetch unit only orders the next instructions from cache or RAM before they are needed."
       ]
      },
      {
       "type": "mcq",
       "q": "............ is the part of the system software that includes the instructions that the computer uses to accept input and output.",
       "o": [
        "Operating system",
        "Access",
        "BIOS",
        "Excel"
       ],
       "a": 2,
       "why": "BIOS (basic input/output system): the part of the system software that includes the instructions that the computer uses to accept input and output (L7, Booting step 1).",
       "ow": [
        "The operating system is loaded later, in booting step 3; the BIOS runs first and looks for it (L7, Booting).",
        "Access is a Microsoft database program, which is application software (L7, Personal application software).",
        null,
        "Excel is a spreadsheet program, which is application software (L7, Personal application software)."
       ]
      },
      {
       "type": "mcq",
       "q": "Telecommunication system consists of:",
       "o": [
        "Hardware",
        "Software",
        "Wires",
        "Both a) and b)"
       ],
       "a": 3,
       "why": "The book: \"Telecommunications system: combination of hardware and software that transmits information (text, data, graphics, and voice) from one location to another\" (Book, Ch. 7).",
       "ow": [
        "Hardware alone is not enough: the devices need software and rules (protocols) to communicate.",
        "Software alone cannot carry a signal; there must be devices and a medium between them.",
        "Wires are only one kind of medium, and a link can also be air (L6, Networks), so wires are not the whole system.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Using ......... software, the user can issue commands and dictate text to the computer instead of typing.",
       "o": [
        "Optical character recognition",
        "Speech synthesis",
        "Image processing",
        "Speech recognition"
       ],
       "a": 3,
       "why": "The book: voice input systems (speech recognition systems) \"can be used to dictate text or commands into a PC\" (Book, Ch. 4).",
       "ow": [
        "Optical character recognition turns a scanned page into text; it does not listen to the voice.",
        "Speech synthesis is the opposite direction: the computer produces a spoken voice as output. ‡",
        "Image processing works on pictures; it does not turn spoken words into commands or text. ‡",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The ability of an operating system to work with more than one program (task) at one time is called:",
       "o": [
        "Multithreading",
        "Co processing",
        "Multiprocessing",
        "Parallel processing"
       ],
       "a": 2,
       "why": "The sentence is the book's definition of multitasking, word for word (Book, Ch. 5), and the paper does not offer it. Multiprocessing is the closest: \"multiple jobs at one time\", while the others are about one program or one job. No official key exists.",
       "ow": [
        "Multithreading runs several threads of one program, not several separate programs.",
        "Co-processing gives special work to an extra helper processor; it is not about running several programs.",
        null,
        "Parallel processing splits one job over several processors to finish it faster."
       ]
      },
      {
       "type": "mcq",
       "q": "All of the following are functions of Operating Systems except ..................",
       "o": [
        "File management",
        "Removing viruses",
        "Security",
        "Interfacing with users"
       ],
       "a": 1,
       "why": "Virus detection is a utility program (L7, Utility programs). The operating system list has: hardware functions, user interface, hardware independence, memory, processing, access to resources, files (L7, Operating systems).",
       "ow": [
        "Managing files is in the list of operating system functions, so it is not the exception (L7, Operating systems).",
        null,
        "Security is an operating system function: it controls access to system resources with logins and passwords (L7, Access to system resources).",
        "Providing a user interface is in the list of operating system functions, so it is not the exception (L7, Operating systems)."
       ]
      },
      {
       "type": "mcq",
       "q": "Operating System responsible for the following activities in connection with disk management except one which is:",
       "o": [
        "backup files on stable storage media",
        "Free space management",
        "Storage allocation",
        "Disk scheduling"
       ],
       "a": 0,
       "why": "Disk management means free space management, storage allocation and disk scheduling. Backing up files on stable storage media belongs to file management, so it is the exception. (Book, Ch. 5)",
       "ow": [
        null,
        "Keeping track of the free blocks of the disk is one of the three disk management activities.",
        "Deciding which disk blocks each file gets is one of the three disk management activities.",
        "Ordering the read and write requests to the disk is one of the three disk management activities."
       ]
      },
      {
       "type": "mcq",
       "q": "The network topology in which all devices connect to a central cable is:",
       "o": [
        "Star",
        "Mesh",
        "Bus",
        "Ring"
       ],
       "a": 2,
       "why": "In a bus topology all the stations are attached with taps and drop lines to one main cable; a break in that cable stops all transmission (L6, Bus topology).",
       "ow": [
        "In a star every device has its own link to a central hub, not this arrangement (L6, Star topology).",
        "In a mesh every device is linked directly to every other device, with no central point (L6, Mesh topology).",
        null,
        "In a ring each device is linked to its neighbours in a closed loop, with no central cable or hub (L6, Ring topology)."
       ]
      },
      {
       "type": "mcq",
       "q": "Client-server and peer to peer are the classes of the networks according to their:",
       "o": [
        "Size",
        "Protocol",
        "Topology",
        "Architecture"
       ],
       "a": 3,
       "why": "Client-server and peer-to-peer say which role each computer plays in the network (server, client, or equal peers), and this is called the network architecture. (Book, Ch. 7)",
       "ow": [
        "By size or coverage area networks are PAN, LAN, MAN and WAN, not client-server and peer-to-peer (L6, Categories of networks).",
        "A protocol is the set of rules that govern data communications, not a way of classing these two (L6, Protocols).",
        "By topology networks are mesh, star, bus and ring; this is the physical layout (L6, Categories of topology).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": ".............. used to connect computer to a network",
       "o": [
        "Modem",
        "Switch",
        "Network Interface Card",
        "Router"
       ],
       "a": 2,
       "why": "The book: \"Network adapters: used to connect a PC to a network; also called network interface card (NIC) when in the form of an expansion card\" (Book, Ch. 7).",
       "ow": [
        "The book defines the modem as the device that connects a computer to the Internet, not as the network adapter (Book, Ch. 7).",
        "A switch sits in the middle of the network and forwards data between devices that are already attached.",
        null,
        "A router connects different networks together and passes data between them, for example a LAN to a WAN. ‡"
       ]
      },
      {
       "type": "mcq",
       "q": "........... is represented in the computer as a grid of dots, called pixels.",
       "o": [
        "Program",
        "Audio data",
        "Graphics data",
        "Text data"
       ],
       "a": 2,
       "why": "Graphics data are often stored as a bitmap, a grid of hundreds of thousands of dots, called pixels (L2, Sheet 4 Q3).",
       "ow": [
        "A program is stored as machine language instructions in 0s and 1s, not as a picture grid (L2, Sheet 4 Q1).",
        "Audio is stored as numbers that describe the sound wave over time, not as pixels.",
        null,
        "Text is stored with a coding system: ASCII, EBCDIC or Unicode (L2, Sheet 4 Q3)."
       ]
      },
      {
       "type": "mcq",
       "q": "A Gigabyte is actually equal to ...........Megabytes.",
       "o": [
        "100",
        "1024",
        "1000",
        "2048"
       ],
       "a": 1,
       "why": "1 gigabyte = 1024 megabytes, because 1024 = 2<sup>10</sup> (L2, Storage units).",
       "ow": [
        "100 is not used anywhere in the storage units; each unit is 1024 times the one before it (L2, Storage units).",
        null,
        "1000 is only the rounded value; the word \"actually\" asks for the exact power of two, 1024 (L2, Storage units).",
        "2048 MB is 2 GB, twice the right value (L2, Storage units: 1 GB = 1024 MB)."
       ]
      },
      {
       "type": "mcq",
       "q": "The right sequence of the machine cycle is:",
       "o": [
        "Decode, Fetch, Execute, Store",
        "Fetch, Decode, Execute, Store",
        "Fetch, Execute, Decode, Store",
        "Execute, Fetch, Decode, Store"
       ],
       "a": 1,
       "why": "Machine cycle: fetch the instruction, decode it so the units understand it, execute it, then store the result in registers or memory (L2, Sheet 4 Q1).",
       "ow": [
        "An instruction cannot be decoded before it is fetched from memory, so decode cannot be first (L2, Machine cycle).",
        null,
        "The instruction must be decoded before the ALU can execute it, so execute cannot come second (L2, Machine cycle).",
        "Execution needs an instruction that was already fetched and decoded, so it cannot be first (L2, Machine cycle)."
       ]
      },
      {
       "type": "mcq",
       "q": "................ is a collection of programs that manage and coordinate the activities in computer system.",
       "o": [
        "Device Driver",
        "Application Program",
        "Operating System",
        "Utility Program"
       ],
       "a": 2,
       "why": "Systems software coordinates the activities of hardware and programs, and the operating system is the set of computer programs that controls the computer hardware (L7, Overview and Summary).",
       "ow": [
        "A driver is a utility program that makes a peripheral device function properly, which is not what is described (L7, Booting step 4).",
        "An application program solves a particular problem for the user; it does not manage the system (L7, Overview of software).",
        null,
        "A utility program does a support job such as compressing files or detecting viruses, not this one (L7, Utility programs)."
       ]
      },
      {
       "type": "mcq",
       "q": "If you want to remove a program from your hard drive without leaving bits or pieces behind, you will use:",
       "o": [
        "Uninstall utility",
        "File management program",
        "Disk management program",
        "Both b) and c)"
       ],
       "a": 0,
       "why": "An uninstall utility removes the program together with the related files and settings it left on the drive, so nothing stays behind. (Book, Ch. 5)",
       "ow": [
        null,
        "A file management program only copies, moves or deletes files, so parts of the program can stay behind.",
        "A disk management program looks after the drive, for example checking or optimizing it; it does not remove one program.",
        "Neither the file management nor the disk management program removes all the traces, so both together is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": ".............. used to connect computer to a network",
       "o": [
        "Modem",
        "Switch",
        "Network Interface Card",
        "Router"
       ],
       "a": 2,
       "why": "The book: \"Network adapters: used to connect a PC to a network; also called network interface card (NIC) when in the form of an expansion card\" (Book, Ch. 7).",
       "ow": [
        "The book defines the modem as the device that connects a computer to the Internet, not as the network adapter (Book, Ch. 7).",
        "A switch sits in the middle of the network and forwards data between devices that are already attached.",
        null,
        "A router connects different networks together and passes data between them, for example a LAN to a WAN. ‡"
       ]
      }
     ]
    },
    {
     "title": "Question 2 · Decide if the following sentences are True or False",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "tf",
       "q": "Software includes all the physical equipment in a computer system.",
       "a": 1,
       "why": "The physical equipment is hardware. Software is computer programs, instructions and data (L2, Hardware and Software).",
       "ow": [
        "True would be right only for hardware, the collection of physical elements (tangible objects) (L2, Hardware).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A computer can run without an operating system if it has good application software",
       "a": 1,
       "why": "Application software cannot run without the presence of the system software (L2, Application vs system software table).",
       "ow": [
        "However good the application is, it depends on the operating system to use the hardware (L2, Dependency row).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The smallest amount of space a file on a disk can take up is one cluster.",
       "a": 0,
       "why": "The disk is divided into sectors, sectors are grouped into clusters, and the system gives a file whole clusters only, so even a tiny file uses one full cluster. (Book, Ch. 3)",
       "ow": [
        null,
        "A file cannot take part of a cluster: the rest of its last cluster stays reserved for it, so False is wrong."
       ]
      },
      {
       "type": "tf",
       "q": "A hybrid hard drive contains both magnetic hard disks and optical discs.",
       "a": 1,
       "why": "A hybrid hard drive contains magnetic hard disks and flash memory, which acts as a fast store; it has no optical discs. ‡ The sentence is an exercise of the course book (Ch. 3), which prints no answer.",
       "ow": [
        "The magnetic part is right, but the second part is flash memory and not optical discs, so the sentence is not true. ‡",
        null
       ]
      },
      {
       "type": "tf",
       "q": "An ink-jet printer normally produces a better image than a laser printer.",
       "a": 1,
       "why": "The book says that the quality of the ink-jet printer is \"not quite as good as a laser printer\" (Book, Ch. 4).",
       "ow": [
        "Ink-jet printers are popular because they are cheap and print colour, not because their normal output is better than laser.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Most operating systems today use a command line interface.",
       "a": 1,
       "why": "The two interface kinds are command-based and graphical (L7, User interface), and most operating systems today, such as Windows, use a graphical user interface (GUI). (Book, Ch. 5)",
       "ow": [
        "A command line interface, where you type commands, was the normal way in old systems such as DOS, not in most systems today.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Mobile devices, such as portable digital media players and mobile phones, typically require an operating system.",
       "a": 0,
       "why": "They have their own operating systems: the lecture lists consumer appliance systems such as Windows CE.NET, Pocket PC, Handheld PC and Palm OS (L7, Consumer appliance operating systems).",
       "ow": [
        null,
        "Small size does not remove the need for an operating system: something must still manage the hardware and the apps (L7, Operating systems)."
       ]
      },
      {
       "type": "tf",
       "q": "The Internet is an example of a LAN.",
       "a": 1,
       "why": "The Internet covers the whole world, so it is an example of a WAN. The table shown in class gives the Internet as the example of a WAN (L6, PAN/LAN/MAN/WAN table).",
       "ow": [
        "A LAN covers a short distance such as an office or a school, and the Internet is far larger than that (L6, Categories of networks).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The Bridge is used to connect similar networks.",
       "a": 0,
       "why": "A bridge connects two networks of the same type, that is networks that use the same protocol. The device for different networks is the gateway. (Book, Ch. 7)",
       "ow": [
        null,
        "Connecting networks that are different (dissimilar) is the job of a gateway, not of a bridge."
       ]
      },
      {
       "type": "tf",
       "q": "Gateway is a device used to connect similar networks.",
       "a": 1,
       "why": "A gateway connects networks that are different (dissimilar), because it converts between their protocols. (Book, Ch. 7)",
       "ow": [
        "Similar networks are connected with a bridge, as the sentence before this one in the paper says.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 3 · Perform the following transformations and calculations",
     "marks": "10 marks (2 each)",
     "items": [
      {
       "type": "written",
       "q": "(665)<sub>10</sub> = ( ? )<sub>8</sub>",
       "ans": "Divide by 8 again and again and keep the remainders (L3, Decimal to octal).<br>665 ÷ 8 = 83, remainder <b>1</b><br>83 ÷ 8 = 10, remainder <b>3</b><br>10 ÷ 8 = 1, remainder <b>2</b><br>1 ÷ 8 = 0, remainder <b>1</b><br>Read the remainders from bottom to top: <b>(665)<sub>10</sub> = (1231)<sub>8</sub></b><br>Check: 1×512 + 2×64 + 3×8 + 1 = 512 + 128 + 24 + 1 = 665."
      },
      {
       "type": "written",
       "q": "(100001.101)<sub>2</sub> = ( ? )<sub>10</sub>",
       "ans": "Multiply each bit by its place value and add (L3, Binary to decimal).<br>Whole part 100001: 32 + 0 + 0 + 0 + 0 + 1 = 33<br>Fraction .101: 1×0.5 + 0×0.25 + 1×0.125 = 0.625<br><b>(100001.101)<sub>2</sub> = (33.625)<sub>10</sub></b>"
      },
      {
       "type": "written",
       "q": "(4056)<sub>8</sub> = ( ? )<sub>10</sub>",
       "ans": "Use the powers of 8 (L3, Octal to decimal).<br>4×8<sup>3</sup> + 0×8<sup>2</sup> + 5×8<sup>1</sup> + 6×8<sup>0</sup><br>= 4×512 + 0×64 + 5×8 + 6×1<br>= 2048 + 0 + 40 + 6<br><b>(4056)<sub>8</sub> = (2094)<sub>10</sub></b>"
      },
      {
       "type": "written",
       "q": "(10101)<sub>2</sub> + (10001)<sub>2</sub> = ( ? )<sub>2</sub>",
       "ans": "Add column by column from the right; 1 + 1 = 10, so write 0 and carry 1 (L4, Binary addition).<br><pre>carry  1       1\n         1 0 1 0 1\n       + 1 0 0 0 1\n       -----------\n       1 0 0 1 1 0</pre><br><b>= (100110)<sub>2</sub></b><br>Check in decimal: 21 + 17 = 38, and (100110)<sub>2</sub> = 32 + 4 + 2 = 38."
      },
      {
       "type": "written",
       "q": "(110011)<sub>2</sub> − (10110)<sub>2</sub> = ( ? )<sub>2</sub>",
       "ans": "Subtract from the right; when it is 0 − 1, borrow 1 from the next column, so 10 − 1 = 1 (L4, Binary subtraction).<br><pre>  1 1 0 0 1 1\n- 0 1 0 1 1 0\n-------------\n  0 1 1 1 0 1</pre><br>Column by column from the right (each borrow is taken from the next column):<br><pre>bit  top bottom borrow-in result\n 0    1    0       0        1\n 1    1    1       0        0\n 2    0    1       0        1\n 3    0    0       1        1\n 4    1    1       1        1\n 5    1    0       1        0</pre><br><b>= (11101)<sub>2</sub></b><br>Check in decimal: 51 − 22 = 29, and (11101)<sub>2</sub> = 16 + 8 + 4 + 1 = 29."
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "You have the length and the width of a rectangular piece of land and you want the computer to read these variables as integer inputs, then calculates and displays the area of the land. Design the program (Pseudo code and Flow chart) that can do that.",
       "ans": "<b>Pseudo code</b> (L8, Example 3, area of a rectangle)<br><pre>Step 1: Start\nStep 2: Print \"Enter length and width\"\nStep 3: Input Length, Width (integers)\nStep 4: Area = Length * Width\nStep 5: Print \"Area = \", Area\nStep 6: End</pre><br><b>Flow chart</b><br><pre>( Start )\n    |\n/ Print \"Enter length and width\" /\n    |\n/ Input Length, Width /\n    |\n[ Area = Length * Width ]\n    |\n/ Print \"Area = \", Area /\n    |\n( End )</pre><br>Shapes: ( ) = oval, / / = parallelogram, [ ] = rectangle, &lt; &gt; = diamond.<br><b>Test:</b> Length = 20 and Width = 15 give Area = 300."
      }
     ]
    },
    {
     "title": "Question 5",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "For N students, given the 3 quiz grades of each of them, Quiz1, Quiz2 and Quiz3. Design a program (flowchart and Pseudo code) that would compute the average grade for each student, display it, and print \"Passed\" if the average grade is greater than or equal to (20), else print \"Failed\". The program should consider all the N students.",
       "ans": "We need a loop that repeats N times, with a decision inside it (L8, IF-THEN-ELSE and loops with a counter).<br><b>Pseudo code</b><br><pre>Step 1: Start\nStep 2: Input N\nStep 3: Count = 1\nStep 4: While Count &lt;= N do\nStep 5:   Input Quiz1, Quiz2, Quiz3\nStep 6:   Avg = (Quiz1+Quiz2+Quiz3)/3\nStep 7:   Print Avg\nStep 8:   If Avg &gt;= 20 then\n              Print \"Passed\"\n          Else\n              Print \"Failed\"\n          Endif\nStep 9:   Count = Count + 1\nStep 10: End while\nStep 11: End</pre><br><b>Flow chart</b><br><pre>( Start )\n    |\n/ Input N /\n    |\n[ Count = 1 ]\n    |\nA:&lt; Count &lt;= N ? &gt;--No--&gt; ( End )\n    | Yes\n/ Input Quiz1, Quiz2, Quiz3 /\n    |\n[ Avg = (Quiz1+Quiz2+Quiz3)/3 ]\n    |\n/ Print Avg /\n    |\n&lt; Avg &gt;= 20 ? &gt;\n  Yes: / Print \"Passed\" /\n  No : / Print \"Failed\" /\n    | (both branches join)\n[ Count = Count + 1 ]\n    |\n  go back to A</pre><br>Shapes: ( ) = oval, / / = parallelogram, [ ] = rectangle, &lt; &gt; = diamond.<br><b>Test:</b> N = 2. Grades 18, 22, 23 give average 21, Passed. Grades 10, 20, 15 give average 15, Failed. Then Count = 3 &gt; 2 and the program ends."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2024/2025",
   "meta": "First term 2024/2025 · 2 hours · 60 marks · CS 101 · 4 questions · no aids · Prof. Mahmoud Gadallah, Dr. Mohamed M. Elnabawy",
   "note": "Transcribed word for word from two clear photos. The sheet carries a \"Model Answer\" stamp, but no answer is marked on it, so there is no official key here; every answer was solved from the course material, and facts that are in neither the slides nor the course book end with ‡. Q2 item 9 is printed \"The ALU The monitor is one of ...\"; the first two words are a printing slip. Q1 item 7 can be argued, and Q2 item 6 follows the sentence of the course book, see their answers. \"EBCDC\" is the paper's spelling of EBCDIC.",
   "sections": [
    {
     "title": "Q1 · Choose the Correct Answers",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "What is the function of RAM?",
       "o": [
        "Long-term storage",
        "Temporary storage for active processes",
        "Storing the BIOS",
        "None of the above"
       ],
       "a": 1,
       "why": "RAM is responsible for storing data on a temporary basis, so that the processor can access it promptly as and when needed (L2, Primary memory).",
       "ow": [
        "Long-term storage is the job of secondary memory such as the hard disk, which keeps its data without power (L2, Secondary memory).",
        null,
        "The BIOS is kept in ROM, which is permanent, and only loaded from there into memory (L7, Booting step 1).",
        "One of the choices is exactly the definition of RAM, so \"none\" cannot be right (L2, Primary memory)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which coding system is used to represent text-based data in most modern software programs?",
       "o": [
        "ASCII",
        "EBCDC",
        "Unicode",
        "Binary"
       ],
       "a": 2,
       "why": "The book calls Unicode the newer code: a \"universal coding standard designed to represent text-based data written in any language\" (Book, Ch. 2). That is why most modern programs use it.",
       "ow": [
        "ASCII is an older code with 7 bits and only 128 characters, too few for the languages of the world. ‡",
        "The paper means EBCDIC (it is misspelled): it is an 8-bit code that was made for IBM mainframe computers, not for most modern programs.",
        null,
        "Binary is the number system under all the codes; it is not itself a coding system for text (L3, Binary)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which type of network topology connects all devices to a central hub?",
       "o": [
        "BUS",
        "Ring",
        "Star",
        "Mesh"
       ],
       "a": 2,
       "why": "In a star topology every station has a link to the hub. If one link fails only that link is affected, but if the hub goes down the whole system is dead (L6, Star topology).",
       "ow": [
        "In a bus all the devices share one main cable; there is no central hub (L6, Bus topology).",
        "In a ring each device is linked to its neighbours in a closed loop, with no central cable or hub (L6, Ring topology).",
        null,
        "In a mesh every device is linked directly to every other device, with no central point (L6, Mesh topology)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the primary purpose of an operating system?",
       "o": [
        "To perform arithmetic operations",
        "To store data",
        "To manage hardware and software resources",
        "To connect to the internet"
       ],
       "a": 2,
       "why": "The operating system performs hardware functions and manages memory, processing, files and access to system resources (L7, Operating systems).",
       "ow": [
        "Arithmetic operations are performed by the ALU inside the CPU, which is hardware (L2, ALU).",
        "Storing data is the job of memory and storage devices; the operating system only organises the files (L2, Secondary memory).",
        null,
        "Connecting to the internet is one possible use, not the main purpose, and a computer works without it (L7, Operating systems)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a characteristic of a supercomputer?",
       "o": [
        "Low processing power",
        "High processing power",
        "Limited storage capacity",
        "Single-user system"
       ],
       "a": 1,
       "why": "A supercomputer is an extremely fast computer that can perform hundreds of millions of instructions per second; it is used where extraordinary speed is required (L1, Computer classification).",
       "ow": [
        "It is the opposite: the supercomputer is the most powerful and most expensive type (L1, Supercomputers).",
        null,
        "It handles huge problems, so its storage is very large, not limited (L1, Computer classification). ‡",
        "Single-user is how the lecture describes the PC and the workstation (L1, Computer classification)."
       ]
      },
      {
       "type": "mcq",
       "q": "What type of storage device uses flash memory technology?",
       "o": [
        "Optical disk",
        "Floppy disk",
        "USB drive",
        "Magnetic tape"
       ],
       "a": 2,
       "why": "A flash disk is a storage module made of flash memory chips, with no mechanical platters or access arms (L2, Flash disk). The USB drive is this device.",
       "ow": [
        "An optical disk (CD, DVD, Blu-ray) stores data with laser light (L2, Optical disk).",
        "A floppy disk is a magnetic disk, not a memory chip.",
        null,
        "Magnetic tape stores data on a long magnetic strip, not on chips."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the function of an interpreter in programming?",
       "o": [
        "To execute code line by line",
        "To debug programs",
        "To translate source code into machine code",
        "To manage memory"
       ],
       "a": 0,
       "why": "The interpreter translates the program line by line while the program is running, and this is the main difference between it and the compiler (L7, Interpreter). Choice C is also a true sentence in the slide, but it describes the compiler too, so A is the better answer.",
       "ow": [
        null,
        "Finding and fixing errors is debugging, which the programmer does with a debugger tool. ‡",
        "True for every translator (compiler, interpreter, assembler), so it does not say what is special about the interpreter (L7, Translator).",
        "Managing the system memory is a function of the operating system (L7, Operating systems)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following manages file creation and deletion?",
       "o": [
        "Utility programs",
        "Operating system",
        "Antivirus software",
        "Firewall"
       ],
       "a": 1,
       "why": "\"Manage files\" is one of the listed functions of the operating system (L7, Operating systems).",
       "ow": [
        "A utility program does a support job such as compressing files or detecting viruses, not this one (L7, Utility programs).",
        null,
        "Antivirus software detects and removes viruses; it is a utility with a different job (L7, Utility programs).",
        "A firewall blocks unauthorized access to the system; it does not create or delete files."
       ]
      },
      {
       "type": "mcq",
       "q": "Client-server and peer-to-peer are the classes of the networks according to their:",
       "o": [
        "Size",
        "Architecture",
        "Topology",
        "Protocol"
       ],
       "a": 1,
       "why": "Client-server and peer-to-peer say which role each computer plays in the network (server, client, or equal peers), and this is called the network architecture. (Book, Ch. 7)",
       "ow": [
        "By size or coverage area networks are PAN, LAN, MAN and WAN, not client-server and peer-to-peer (L6, Categories of networks).",
        null,
        "By topology networks are mesh, star, bus and ring; this is the physical layout (L6, Categories of topology).",
        "A protocol is the set of rules that govern data communications, not a way of classing these two (L6, Protocols)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the purpose of a firewall in an operating system?",
       "o": [
        "Increase storage capacity",
        "Prevent unauthorized access to the system",
        "Compress files for storage",
        "Restore the system to a previous configuration"
       ],
       "a": 1,
       "why": "The book: \"Firewalls can protect against someone accessing your PC via the Internet\", and many operating systems include one (Book, Ch. 5). Protection against unauthorized access is an operating system duty (L7, Access to system resources).",
       "ow": [
        "Storage capacity grows only by adding storage devices or freeing space, not by a security program. ‡",
        null,
        "Compressing data so that it takes less disk space is the job of a utility program (L7, Utility programs).",
        "Going back to an earlier configuration is the job of a system restore utility."
       ]
      }
     ]
    },
    {
     "title": "Q2 · True or False",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "tf",
       "q": "Registers are high-speed memory built into the CPU.",
       "a": 0,
       "why": "Registers: high speed memory built into the CPU, used by the CPU (L2, Registers and Sheet 4 Q2).",
       "ow": [
        null,
        "False would fit RAM, which is outside the CPU; registers are one of the three parts of the CPU itself (L2, CPU components)."
       ]
      },
      {
       "type": "tf",
       "q": "Heat dissipation is a major concern in modern CPUs, often requiring fans or water-cooling systems",
       "a": 0,
       "why": "The book calls heat \"a continuing problem for CPU\": virtually all computers use fans and heat sinks, and water cooling systems are also available (Book, Ch. 2).",
       "ow": [
        null,
        "Without cooling the CPU slows down or stops to protect itself, so heat really is a major concern. ‡"
       ]
      },
      {
       "type": "tf",
       "q": "A machine cycle consists of fetching, decoding, executing, and storing instructions.",
       "a": 0,
       "why": "The machine cycle consists of fetch, decode, execute and store operations (L2, Sheet 4 Q1 and Q3).",
       "ow": [
        null,
        "All four operations are named in the right order, so there is nothing false in the sentence (L2, Machine cycle)."
       ]
      },
      {
       "type": "tf",
       "q": "Magnetic disk systems use lasers to read and write data.",
       "a": 1,
       "why": "A hard disk stores data on an electromagnetically charged surface. Lasers are used by optical discs: CD, DVD and Blu-ray (L2, Hard disk and Optical disk).",
       "ow": [
        "Laser light belongs to the optical disc drive, not to the magnetic disk (L2, Optical disk).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A register is faster than a cache.",
       "a": 0,
       "why": "Registers are inside the CPU and are the fastest memory of all; cache comes next, then RAM, then the hard disk (L2, Registers). ‡",
       "ow": [
        null,
        "The cache is very fast but it still comes after the registers in speed, so False is wrong. ‡"
       ]
      },
      {
       "type": "tf",
       "q": "Operating systems manage memory by assigning absolute addresses to programs.",
       "a": 0,
       "why": "The course book says it under main-memory management: \"For program to be executed it must be mapped to absolute addresses and loaded into memory\" (Book, Ch. 5), and memory management is a duty of the operating system. The program is written with logical addresses and gets the absolute ones when it is loaded or run ‡. No official key exists.",
       "ow": [
        null,
        "False would fit only if the sentence said that the programmer fixes the absolute addresses in advance ‡; the book maps the program to absolute addresses when it is loaded."
       ]
      },
      {
       "type": "tf",
       "q": "Utility programs are part of the operating system's core.",
       "a": 1,
       "why": "The core of the operating system is the kernel (L7, Booting step 3). Utilities are separate support programs, loaded after it in booting step 5 (L7, Booting step 5).",
       "ow": [
        "Utilities such as compression and virus detection are added around the system, not inside its core (L7, Utility programs).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Pipelining allows multiple instructions to be processed simultaneously.",
       "a": 0,
       "why": "In pipelining a new instruction starts its first step before the previous one has finished, so several instructions are in different steps of the machine cycle at the same time. (Book, Ch. 2)",
       "ow": [
        null,
        "Without pipelining the CPU finishes one instruction before starting the next; pipelining exists exactly to overlap them."
       ]
      },
      {
       "type": "tf",
       "q": "The ALU The monitor is one of the most commonly used input devices.",
       "a": 1,
       "why": "The monitor is an output device: it shows results. The most common input devices are the keyboard and the mouse (L2, Input devices and Output devices).",
       "ow": [
        "The words \"The ALU\" are a printing slip, and the ALU is not an input device either: it is a part of the CPU (L2, ALU).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Wired networks typically use radio waves to send data through the air",
       "a": 1,
       "why": "Wired networks use guided media: twisted-pair, coaxial and fiber-optic cables (L6, Guided media). Radio waves through the air are used by wireless networks. (Book, Ch. 7)",
       "ow": [
        "Radio waves in the air describe a wireless network such as Wi-Fi, the opposite of a wired one (L6, PAN/LAN/MAN/WAN table).",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "25 marks",
     "items": [
      {
       "type": "written",
       "q": "(A) Design a Flowchart and pseudo code that will prompt for the length and width of a rectangle and the radius of a circle, receive them, then calculate the area of the rectangle and the area of a circle and its circumference and display them to the screen. (9 marks)",
       "ans": "This is Exercise (3) Q4 (L8).<br><b>Flowchart</b><br><pre>( Start )\n    |\n/ Print \"Enter length, width\" /\n    |\n/ Input Length, Width /\n    |\n/ Print \"Enter radius\" /\n    |\n/ Input Radius /\n    |\n[ RectArea = Length * Width ]\n    |\n[ CircArea = 3.14 * Radius^2 ]\n    |\n[ Circum = 2 * 3.14 * Radius ]\n    |\n/ Print RectArea, CircArea,\n        Circum /\n    |\n( End )</pre><br>Shapes: ( ) = oval, / / = parallelogram, [ ] = rectangle, &lt; &gt; = diamond.<br><b>Pseudo code</b><br><pre>Step 1: Start\nStep 2: Print \"Enter length, width\"\nStep 3: Input Length, Width\nStep 4: Print \"Enter radius\"\nStep 5: Input Radius\nStep 6: RectArea = Length * Width\nStep 7: CircArea = 3.14 * Radius^2\nStep 8: Circum = 2 * 3.14 * Radius\nStep 9: Print RectArea, CircArea,\n              Circum\nStep 10: End</pre><br><b>Test:</b> Length = 5, Width = 4, Radius = 10 give rectangle area 20, circle area 314 and circumference 62.8."
      },
      {
       "type": "written",
       "q": "(B)(i) Perform the following arithmetic operation and check your answer by converting it into a decimal: 1101.01 × 101.1 = ............",
       "ans": "Multiply without the points, then put the point back (L4, Binary multiplication).<br><pre>        1 1 0 1 0 1\n      x     1 0 1 1\n      -------------\n        1 1 0 1 0 1\n      1 1 0 1 0 1 0\n    0 0 0 0 0 0 0 0\n  1 1 0 1 0 1 0 0 0\n-------------------\n1 0 0 1 0 0 0 1 1 1</pre><br>There are 2 + 1 = 3 digits after the points, so count 3 places from the right:<br><b>1101.01 × 101.1 = (1001000.111)<sub>2</sub></b><br><b>Check in decimal:</b> 1101.01 = 13.25 and 101.1 = 5.5; 13.25 × 5.5 = 72.875; 1001000.111 = 64 + 8 + 0.5 + 0.25 + 0.125 = 72.875."
      },
      {
       "type": "written",
       "q": "(B)(ii) (101101011)<sub>2</sub> − (11010101)<sub>2</sub> = ........ (use 2's complement method), and check your answer by converting it into a decimal.",
       "ans": "Steps from L4, Subtraction using the 2's complement.<br>1) Make both numbers the same length (9 bits): 011010101<br>2) 1's complement of the second number: 100101010<br>3) Add 1 to get the 2's complement: 100101011<br>4) Add it to the first number:<br><pre>    1 0 1 1 0 1 0 1 1\n  + 1 0 0 1 0 1 0 1 1\n  -------------------\n  1 0 1 0 0 1 0 1 1 0</pre><br>5) There is a final carry = 1, so the result is positive: drop the carry.<br><b>= (010010110)<sub>2</sub> = (10010110)<sub>2</sub></b><br><b>Check in decimal:</b> 363 − 213 = 150, and 10010110 = 128 + 16 + 4 + 2 = 150."
      },
      {
       "type": "written",
       "q": "(B)(iii) (11010111)<sub>2</sub> − (101101011)<sub>2</sub> = ........ (use 2's complement method), and check your answer by converting it into a decimal.",
       "ans": "Steps from L4, Subtraction using the 2's complement.<br>1) Same length (9 bits): the first number becomes 011010111<br>2) 1's complement of the second number 101101011: 010010100<br>3) Add 1 to get the 2's complement: 010010101<br>4) Add:<br><pre>    0 1 1 0 1 0 1 1 1\n  + 0 1 0 0 1 0 1 0 1\n  -------------------\n  0 1 0 1 1 0 1 1 0 0</pre><br>5) The final carry = 0, so the result is negative: take the 2's complement of 101101100, which is 010010011 + 1 = 010010100, and put a minus sign.<br><b>= −(10010100)<sub>2</sub></b><br><b>Check in decimal:</b> 215 − 363 = −148, and 10010100 = 128 + 16 + 4 = 148.<br>Careful: the first number here is 11010111, not the 11010101 of part (ii)."
      },
      {
       "type": "written",
       "q": "(B)(iv) (1101)<sub>2</sub> / (100)<sub>2</sub> = ........., and check your answer by converting it into a decimal.",
       "ans": "Long division, the same way as in decimal: if the divisor fits write 1 and subtract, if not write 0 (L4, Binary division). ‡<br><pre>          1 1 . 0 1\n      -------------\n100 ) 1 1 0 1 . 0 0\n      1 0 0\n      -----\n        1 0 1\n        1 0 0\n        -----\n            1   0 0\n            1   0 0\n            -------\n                  0</pre><br>110 − 100 = 10, bring down 1: 101 − 100 = 1. The quotient so far is 11 and the remainder is 1. Put the point and bring down zeros: 10 is smaller than 100, write 0; 100 − 100 = 0, write 1.<br><b>= (11.01)<sub>2</sub></b> (quotient 11 with remainder 1)<br><b>Check in decimal:</b> 13 / 4 = 3.25, and 11.01 = 2 + 1 + 0.25 = 3.25.<br>Quick way: 100 is 2<sup>2</sup>, so dividing by it moves the point 2 places to the left: 1101 becomes 11.01."
      }
     ]
    },
    {
     "title": "Question 4 · Answer the Flowing Questions",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "(A) State the factors that define the performance of a microprocessor, and then explain two of them.",
       "ans": "<b>Factors</b>, as the course book lists them (Book, Ch. 2, Processing speed):<br>1. CPU clock speed (measured in MHz or GHz)<br>2. CPU architecture<br>3. Memory<br>4. Word size (typically 32 or 64 bits)<br>5. Cache memory (level 1 is the fastest, then level 2)<br>6. Bus width and bus speed<br><b>Explanation of two:</b><br><b>CPU clock speed:</b> higher CPU clock speed = more instructions processed per second. It is measured in megahertz (MHz) or gigahertz (GHz); 1 GHz is 1 billion cycles per second.<br><b>Word size:</b> the amount of data that a CPU can manipulate at one time, typically 32 or 64 bits.<br><b>Others you can explain. Cache memory:</b> a special group of very fast memory chips located on or close to the CPU; more cache memory typically = faster processing. <b>Bus width and bus speed:</b> a bus is an electronic path over which data can travel; its width is the number of wires, and width and speed together determine the throughput of the bus.<br>The printed solution of Midterm 2021/22 gives four of them for \"factors that speed up the CPU\": CPU clock, word size, cache memory, and bus width, bus speed and bandwidth."
      },
      {
       "type": "written",
       "q": "(B) Compare between SRAM and DRAM.",
       "ans": "Both are kinds of RAM: volatile memory that loses its content when the power is off (L2, Primary memory). The details below are in neither the slides nor the course book. ‡<br><b>1. Full name:</b> SRAM = Static RAM; DRAM = Dynamic RAM. ‡<br><b>2. How a bit is stored:</b> SRAM in a flip-flop circuit (usually 6 transistors); DRAM as a charge in a capacitor with 1 transistor. ‡<br><b>3. Refresh:</b> SRAM needs no refresh; DRAM must be refreshed again and again because the charge leaks. ‡<br><b>4. Speed:</b> SRAM is faster; DRAM is slower. ‡<br><b>5. Cost and size:</b> SRAM is more expensive and takes more space per bit; DRAM is cheaper and denser. ‡<br><b>6. Used for:</b> SRAM in the cache memory; DRAM in the main memory (the RAM modules). ‡"
      },
      {
       "type": "written",
       "q": "(C) Compare between PAN, LAN, WAN, and MAN.",
       "ans": "From the comparison table shown in class (L6, PAN/LAN/MAN/WAN table).<br><b>PAN (Personal Area Network)</b><br>Definition: network for personal devices within a very small area.<br>Coverage: very small, a few meters. Examples: Bluetooth devices, smartwatches, personal hotspots.<br>Media: wireless (Bluetooth, Infrared, Zigbee). Speed: limited, 1 Mbps to 10 Mbps.<br><b>LAN (Local Area Network)</b><br>Definition: network connecting devices in a limited area, such as a home, office, or campus.<br>Coverage: small, a building or campus. Examples: office network, school network.<br>Media: wired (Ethernet) or wireless (Wi-Fi). Speed: high, 100 Mbps to 10 Gbps.<br><b>MAN (Metropolitan Area Network)</b><br>Definition: network spanning a city or metropolitan area.<br>Coverage: medium, a city or town. Examples: citywide Wi-Fi, ISP backbone for a city.<br>Media: fiber optics, coaxial cable, or wireless. Speed: moderate, 100 Mbps to 1 Gbps.<br><b>WAN (Wide Area Network)</b><br>Definition: network covering large geographical areas, often interconnecting multiple LANs and MANs.<br>Coverage: very large, a country, a continent or global. Examples: the Internet, multinational corporate networks.<br>Media: fiber optics, satellite links, leased lines. Speed: variable, 1 Mbps to 100 Gbps."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "First term 2023/2024 · 2 hours · 60 marks · CS 101 · 4 questions · no aids · Prof. Dr. Mahmoud Gadallah, Dr. Hatem Keshk",
   "note": "Transcribed word for word from a scan of two photos (the page order in the file is reversed). No official key exists. The copy has a student's small pen marks and two filled answers, which are not a key and are partly wrong: for example (532) in octal was filled as 157, but the right value is 15A. \"Cash memory\" is the paper's spelling of cache memory. In Q3 the paper prints the number 2 twice, and Q4 is numbered 6 and 7.",
   "sections": [
    {
     "title": "Q1 · Answer the Flowing Questions",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "What are Computer Components and Compare between them?",
       "ans": "The computer components are <b>hardware</b> and <b>software</b> (L2, Computer components).<br><b>1. Meaning:</b> hardware is the collection of physical elements (tangible objects) that constitutes a computer system; software is computer programs, that is instructions and data.<br><b>2. Touch:</b> hardware can be touched; software cannot. ‡<br><b>3. Examples:</b> hardware: machinery, wires, transistors, circuits, keyboard, monitor, CPU; software: Windows, Linux, Microsoft Word.<br><b>4. Types:</b> hardware units: input, central processing, primary memory, secondary storage, output; software: system software and application software.<br><b>5. Role:</b> hardware does the actual work; software tells it what to do. Neither is useful without the other. ‡"
      },
      {
       "type": "written",
       "q": "Compare between RAM and ROM.",
       "ans": "Both are primary memory (L2, Primary memory).<br><b>1. Name:</b> RAM = Random Access Memory; ROM = Read Only Memory.<br><b>2. Duration:</b> RAM stores data on a temporary basis; ROM is a permanent form of storage.<br><b>3. Power:</b> RAM is volatile, its data is erased once the power is turned off; ROM is non-volatile, it stays whether the power is on or off.<br><b>4. Changing the data:</b> RAM can be read and written; ROM does not allow the data stored on it to be modified.<br><b>5. Used for:</b> RAM holds the programs and data in use now; ROM holds things that do not change, such as the BIOS."
      },
      {
       "type": "written",
       "q": "What are the differences between Compiler and Assembler?",
       "ans": "Both are language translators and both produce machine language, the object program (L7, Translator).<br><b>1. Input (source program):</b> the compiler takes a high level language program; the assembler takes an assembly language program.<br><b>2. Work:</b> the compiler converts high level language into machine language and translates the whole program at once; the assembler converts assembly language into machine language.<br><b>3. Language generation:</b> assemblers go with the second generation (assembly, symbolic language); the compiler works with high level languages such as C++.<br><b>4. Size of the translation:</b> one high level statement usually becomes many machine instructions; one assembly instruction usually becomes one machine instruction. ‡"
      },
      {
       "type": "written",
       "q": "What is the Advantage and Disadvantage of Flowchart?",
       "ans": "<b>Advantages (merits)</b> (L8, Merits of flowchart)<br>1. Easy to explain program logic<br>2. Makes coding effective and faster<br>3. Effective communication<br>4. Different symbols used<br>5. Serve as documentation<br>6. Easy to detect, locate and remove bugs in a program<br><b>Disadvantages (demerits)</b> (L8, Demerits of flowchart)<br>1. Time consuming and monotonous job<br>2. Difficult to maintain<br>3. Occupies space while documentation<br>4. Translation to computer program is difficult"
      },
      {
       "type": "written",
       "q": "Compare Between Bus and Star Topologies.",
       "ans": "(L6, Star topology and Bus topology)<br><b>1. Connection:</b> star: every station has its own link to a central hub; bus: all stations share one main cable through taps and drop lines.<br><b>2. If one link fails:</b> star: only that link is affected; bus: a fault or break in the bus cable stops all transmission.<br><b>3. Weak point:</b> star: the hub, if it goes down the whole system is dead; bus: the main cable.<br><b>4. Advantage:</b> star: easy to find a fault and the other links keep working ‡; bus: ease of installation.<br><b>5. Cabling:</b> star needs more cable than bus, because each station has a separate cable to the hub. ‡"
      }
     ]
    },
    {
     "title": "Q2 · Choose the Correct Answers",
     "marks": "20 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "Name the brain of the computer that does the calculation, moving, and processing of information.",
       "o": [
        "CPU",
        "RAM",
        "Motherboard",
        "Hard Drive"
       ],
       "a": 0,
       "why": "The CPU, known as microprocessor or processor, is responsible for all functions and processes (L2, Central processing unit). That is why it is called the brain. ‡",
       "ow": [
        null,
        "RAM is the temporary, volatile main memory, so it does not fit the description (L2, Primary memory).",
        "The motherboard is the main circuit board that the parts plug into; it does not do the processing itself (L2, Sheet 4).",
        "The hard disk is secondary storage that keeps data permanently; it does not fit the description (L2, Hard disk)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the name given to the computer's short-term memory that is lost when the computer is turned off?",
       "o": [
        "CPU",
        "Hardware",
        "RAM",
        "Processor"
       ],
       "a": 2,
       "why": "RAM is volatile in nature: its data is erased once the power is turned off (L2, Primary memory).",
       "ow": [
        "The CPU is the processor that carries out instructions; it does not match the description (L2, Central processing unit).",
        "Hardware is the general name for all the physical parts, not the specific part asked about (L2, Hardware).",
        null,
        "Processor is another name for the CPU: it processes data, it is not a memory (L2, Central processing unit)."
       ]
      },
      {
       "type": "mcq",
       "q": "One Kind of primary memory That is NOT volatile in nature is .........",
       "o": [
        "RAM",
        "ROM",
        "Cash memory",
        "Hard disk"
       ],
       "a": 1,
       "why": "Primary memory is RAM and ROM; ROM stays active whether the power is on or off, so it is not volatile (L2, Primary memory).",
       "ow": [
        "RAM is primary memory, but it is volatile: the data is erased when the power is off (L2, Primary memory).",
        null,
        "Cache is very fast but it is volatile too, so it loses its content without power. ‡",
        "The hard disk is non-volatile, but it is secondary memory, not primary (L2, Types of computer memory)."
       ]
      },
      {
       "type": "mcq",
       "q": "One of the following is NOT an output device.",
       "o": [
        "Screen",
        "Speakers",
        "Mic",
        "Printer"
       ],
       "a": 2,
       "why": "The microphone is in the list of input devices: it brings sound into the computer (L2, Example of input devices).",
       "ow": [
        "The screen (monitor) is the most familiar output device (L2, Output devices examples).",
        "Speakers give sound out of the computer; they are in the list of output devices (L2, Output devices examples).",
        null,
        "The printer transfers data from the computer onto paper, which is output (L2, Printer)."
       ]
      },
      {
       "type": "mcq",
       "q": "Cash Memory Stores data and programs.......................",
       "o": [
        "Continuously",
        "Temporarily",
        "permanently",
        "Locally"
       ],
       "a": 1,
       "why": "Cache is a small, very fast memory close to the CPU that holds the data in use now (L2, Sheet 4), and it is volatile, so it stores temporarily. ‡",
       "ow": [
        "The word does not describe any memory type in the lecture; memory is temporary or permanent (L2, Primary and secondary memory).",
        null,
        "Permanent storage is secondary memory (hard disk, optical disk, flash) and ROM, not cache (L2, Secondary memory).",
        "Where the memory is placed is not how long it keeps the data, which is what the sentence asks. ‡"
       ]
      },
      {
       "type": "mcq",
       "q": "The responsible part of logical operations is .......",
       "o": [
        "CPU",
        "ALU",
        "CU",
        "Software"
       ],
       "a": 1,
       "why": "The ALU (Arithmetic Logic Unit) executes all arithmetic and logical operations, such as comparing numbers, letters or special characters (L2, ALU).",
       "ow": [
        "The ALU is inside the CPU, but the question asks for the part itself, not the whole unit (L2, CPU components).",
        null,
        "The control unit controls and co-ordinates the components; that is not what is asked (L2, Control unit).",
        "Software means programs, instructions and data, not a physical part (L2, Software)."
       ]
      },
      {
       "type": "mcq",
       "q": "More than one program can run at a time using a single processor",
       "o": [
        "Multitasking",
        "Time-sharing",
        "Scalability",
        "Parallel processing"
       ],
       "a": 0,
       "why": "Multitasking: more than one program can run at a time using a single processor. This is the exact sentence of the slide (L7, Processing tasks).",
       "ow": [
        null,
        "Time-sharing is about users: multiple users simultaneously use the resources of a single processor (L7, Processing tasks).",
        "Scalability means easy adaptation to more users or tasks (L7, Processing tasks).",
        "Parallel processing splits one job over several processors to finish it faster."
       ]
      },
      {
       "type": "mcq",
       "q": "Part of a computer that allows a user to put information into the computer is called......",
       "o": [
        "Output Device",
        "Software",
        "Operating System",
        "Input Device"
       ],
       "a": 3,
       "why": "An input device is hardware equipment that provides data and control signals to the computer, such as the keyboard and the mouse (L2, Input devices).",
       "ow": [
        "An output device shows results to the user; it does the opposite direction of input (L2, Output unit).",
        "Software means programs, instructions and data, not a physical part (L2, Software).",
        "An operating system controls and manages the hardware and the running programs; that is a different job (L7, Operating systems).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Stores data and programs permanently",
       "o": [
        "ALU",
        "Input devices",
        "Cash memory",
        "Hard disk"
       ],
       "a": 3,
       "why": "Secondary memory stores data and programs permanently, and the hard disk is its first example (L2, Secondary memory).",
       "ow": [
        "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU).",
        "Input devices bring data into the computer; they do not store or process it (L2, Input devices).",
        "Cache keeps data only while the power is on and only for a short time, so it is not permanent. ‡",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Spreadsheet represents",
       "o": [
        "Application Software",
        "System Software",
        "Instruction",
        "Data"
       ],
       "a": 0,
       "why": "A spreadsheet such as Excel is personal application software (L7, Personal application software; L2, Application software).",
       "ow": [
        null,
        "System software controls and manages the hardware itself, such as Windows (L2, System software).",
        "An instruction is one single command inside a program, not a whole type of software (L1, Computer basics).",
        "Data are raw, unorganized facts; they do not perform any task themselves (L1, Data and information)."
       ]
      },
      {
       "type": "mcq",
       "q": "An electronic tool that allows information to be input, processed, and output is called....",
       "o": [
        "Operating system",
        "Motherboard",
        "Computer",
        "CPU"
       ],
       "a": 2,
       "why": "A computer is an electronic device that accepts data (input), processes it, produces information (output) and stores it (L1, What is the computer?).",
       "ow": [
        "An operating system controls and manages the hardware and the running programs; that is a different job (L7, Operating systems).",
        "The motherboard is the main circuit board that the parts plug into; it does not do the processing itself (L2, Sheet 4).",
        null,
        "The CPU does the processing only; input and output are done by other units (L2, Computer units)."
       ]
      },
      {
       "type": "mcq",
       "q": "Used to convert the instructions written in one type of language into another type.",
       "o": [
        "Compiler",
        "Translator",
        "Interpreter",
        "Assembler"
       ],
       "a": 1,
       "why": "Language translators are used to convert the instructions written in one type of language into another type (L7, Translator). The other three are its kinds, so the general name is right.",
       "ow": [
        "A compiler is only one kind of translator: from high level language to machine language (L7, Compiler).",
        null,
        "An interpreter is only one kind of translator, the one that works line by line (L7, Interpreter).",
        "An assembler is only one kind of translator: from assembly language to machine language (L7, Assembler)."
       ]
      },
      {
       "type": "mcq",
       "q": "The physical parts of a computer are termed as ____________.",
       "o": [
        "Hardware",
        "Hard Drive",
        "Disk Drive",
        "Software"
       ],
       "a": 0,
       "why": "Computer hardware is the collection of physical elements (tangible objects) that constitutes a computer system (L2, Hardware).",
       "ow": [
        null,
        "The hard drive is only one of the physical parts, used for storage (L2, Hard disk).",
        "A disk drive is one storage device, not the name of all the physical parts (L2, Hard disk).",
        "Software means programs, instructions and data, not a physical part (L2, Software)."
       ]
      },
      {
       "type": "mcq",
       "q": "Multi-user computer capable of supporting hundreds of thousands of users simultaneously.",
       "o": [
        "PC",
        "Workstation",
        "Super Computers",
        "Mainframe"
       ],
       "a": 3,
       "why": "Mainframe: a powerful multi-user computer capable of supporting many hundreds or thousands of users simultaneously (L1, Computer classification). The paper writes \"hundreds of thousands\", which is a slip from the slide's \"hundreds or thousands\".",
       "ow": [
        "A PC is a small, single-user computer based on a microprocessor (L1, Computer classification).",
        "A workstation is a powerful computer but for a single user (L1, Computer classification).",
        "A supercomputer is described by its extreme speed, not by its number of users (L1, Computer classification).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Used to accomplish specific tasks other than just running the computer system.",
       "o": [
        "Application Software",
        "System Software",
        "Instruction",
        "Data"
       ],
       "a": 0,
       "why": "Application software is used to accomplish specific tasks other than just running the computer system. This is the exact sentence of the slide (L2, Application software).",
       "ow": [
        null,
        "System software controls and manages the hardware itself, such as Windows (L2, System software).",
        "An instruction is one single command inside a program, not a whole type of software (L1, Computer basics).",
        "Data are raw, unorganized facts; they do not perform any task themselves (L1, Data and information)."
       ]
      },
      {
       "type": "mcq",
       "q": "A sequential solution of any problem",
       "o": [
        "Code",
        "Algorithm",
        "Flowchart",
        "Compiler"
       ],
       "a": 1,
       "why": "An algorithm is a sequential solution of any problem, written in human understandable form (L8, What is an algorithm?).",
       "ow": [
        "Code is the algorithm after it is written in a programming language (L8, Using algorithm and flowchart in coding).",
        null,
        "A flowchart is the diagrammatic representation of an algorithm, its drawing (L8, What is flowchart?).",
        "A compiler translates a high level program into machine language (L7, Compiler)."
       ]
      },
      {
       "type": "mcq",
       "q": "Controls and co-ordinates computer components",
       "o": [
        "RAM",
        "Registers",
        "CU",
        "ALU"
       ],
       "a": 2,
       "why": "Control Unit (CU): controls and co-ordinates computer components (L2, Control unit).",
       "ow": [
        "RAM is the temporary, volatile main memory, so it does not fit the description (L2, Primary memory).",
        "Registers are the very fast storage area that holds the data to be executed next (L2, Registers).",
        null,
        "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU)."
       ]
      },
      {
       "type": "mcq",
       "q": "Helps users solve particular problems",
       "o": [
        "Application Software",
        "System Software",
        "Utility Software"
       ],
       "a": 0,
       "why": "Applications software: helps users solve particular problems (L7, Overview of software). The paper gives only three choices here.",
       "ow": [
        null,
        "Systems software coordinates the activities of hardware and programs (L7, Overview of software).",
        "Utility software serves the computer itself, such as compression or virus detection (L7, Utility programs)."
       ]
      },
      {
       "type": "mcq",
       "q": "Machine language instructions use ........... to represent the status of a switch.",
       "o": [
        "0s and 2s",
        "0s and 1s",
        "Hexadecimal",
        "All the previous"
       ],
       "a": 1,
       "why": "A bit is a circuit that is either on or off (L5, Hierarchy of data), so 1 means on and 0 means off. Machine language is written in binary codes only (L3, Sheet 2).",
       "ow": [
        "Binary has only the digits 0 and 1; the digit 2 does not exist in it (L3, Binary).",
        null,
        "Hexadecimal is only a short way for people to write binary; a switch has two states, not sixteen (L3, Hexadecimal).",
        "The first and third choices are wrong, so \"all\" cannot be right (L3, Number systems)."
       ]
      },
      {
       "type": "mcq",
       "q": "Proprietary software developed for a particular company",
       "o": [
        "In-house Development",
        "Contract SW",
        "Proprietary SW",
        "public SW"
       ],
       "a": 1,
       "why": "Contract software: proprietary software developed for a particular company (L7, Proprietary application software).",
       "ow": [
        "In-house development is software developed by an enterprise for its own use (L7, Proprietary application software).",
        null,
        "Proprietary is the general family, a one-of-a-kind program; the sentence describes one of its two kinds (L7, Types of application software).",
        "Public software is not one of the types in the lecture, and it would be open to everyone, not to one company (L7, Sources of software)."
       ]
      }
     ]
    },
    {
     "title": "Q3 · Convert the following",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "(10001111011)<sub>2</sub> to ( ______ )<sub>10</sub>",
       "ans": "Add the place values of the 1s (L3, Binary to decimal).<br>1024 + 0 + 0 + 0 + 64 + 32 + 16 + 8 + 0 + 2 + 1<br><b>= (1147)<sub>10</sub></b>"
      },
      {
       "type": "written",
       "q": "(243.50)<sub>10</sub> to ( ______ )<sub>2</sub>",
       "ans": "<b>Whole part:</b> divide 243 by 2 and keep the remainders (L3, Decimal to binary).<br><pre>243 / 2 = 121  r 1\n121 / 2 =  60  r 1\n 60 / 2 =  30  r 0\n 30 / 2 =  15  r 0\n 15 / 2 =   7  r 1\n  7 / 2 =   3  r 1\n  3 / 2 =   1  r 1\n  1 / 2 =   0  r 1</pre><br>From bottom to top: 11110011<br><b>Fraction:</b> 0.50 × 2 = 1.0, so the digit is 1 and the fraction ends.<br><b>= (11110011.1)<sub>2</sub></b><br>Check: 128+64+32+16+2+1 = 243, and .1 = 0.5."
      },
      {
       "type": "written",
       "q": "(532)<sub>8</sub> to ( ______ )<sub>16</sub>",
       "ans": "Go through binary (L3, Octal to hexadecimal).<br>Each octal digit = 3 bits: 5 = 101, 3 = 011, 2 = 010, so 101011010<br>Group in fours from the right: 0001 0101 1010<br>0001 = 1, 0101 = 5, 1010 = A<br><b>= (15A)<sub>16</sub></b><br>Check: 5×64 + 3×8 + 2 = 346, and 256 + 5×16 + 10 = 346."
      },
      {
       "type": "written",
       "q": "(BF0)<sub>16</sub> to ( ______ )<sub>2</sub>",
       "ans": "Each hexadecimal digit = 4 bits (L3, Hexadecimal to binary).<br>B = 1011, F = 1111, 0 = 0000<br><b>= (101111110000)<sub>2</sub></b><br>Check: both are 3056 in decimal."
      }
     ]
    },
    {
     "title": "Q4 · Solve the following",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "Write Pseudo code to convert the size from Megabyte to Gigabyte.",
       "ans": "1 GB = 1024 MB (L2, Storage units), so going from MB to GB we <b>divide</b> by 1024.<br><pre>Step 1: Start\nStep 2: Print \"Enter size in MB\"\nStep 3: Input MB\nStep 4: GB = MB / 1024\nStep 5: Print GB, \" GB\"\nStep 6: End</pre><br><b>Test:</b> MB = 3072 gives GB = 3. MB = 512 gives GB = 0.5."
      },
      {
       "type": "written",
       "q": "Write an algorithm and draw the flowchart that will read four numbers and prints the value of the largest number.",
       "ans": "Put the first number in MAX, then compare it with each of the others (built on Examples 5 and 6 of L8).<br><b>Algorithm</b><br><pre>Step 1: Input N1, N2, N3, N4\nStep 2: MAX = N1\nStep 3: if (N2 &gt; MAX) then\n            MAX = N2\n        endif\nStep 4: if (N3 &gt; MAX) then\n            MAX = N3\n        endif\nStep 5: if (N4 &gt; MAX) then\n            MAX = N4\n        endif\nStep 6: Print \"The largest is\", MAX</pre><br><b>Flowchart</b><br><pre>( START )\n    |\n/ Input N1, N2, N3, N4 /\n    |\n[ MAX = N1 ]\n    |\n&lt; N2 &gt; MAX ? &gt;--Y--&gt;[ MAX = N2 ]\n    | N   &lt;-----------+\n&lt; N3 &gt; MAX ? &gt;--Y--&gt;[ MAX = N3 ]\n    | N   &lt;-----------+\n&lt; N4 &gt; MAX ? &gt;--Y--&gt;[ MAX = N4 ]\n    | N   &lt;-----------+\n/ Print \"The largest is\", MAX /\n    |\n( STOP )</pre><br>Shapes: ( ) = oval, / / = parallelogram, [ ] = rectangle, &lt; &gt; = diamond.<br><b>Test:</b> 7, 12, 5, 9: MAX goes 7, 12, 12, 12, so it prints 12.<br>The nested IF of Example 6 also works for four numbers, but it is much longer."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2023/2024",
   "meta": "First term 2023/2024 · 1 hour · 20 marks · CS 101 · 3 questions · model A · Prof. Dr. Mahmoud Gadallah, Dr. Hatem Keshk",
   "note": "Two photos of the same paper (model A), one with a few faint pen ticks and one with a student's answers. Transcribed word for word from both. No official key exists: the marks on the second photo are by a student and two of them are wrong (item 8 marked Mini Computer and item 9 marked RAM; the lecture gives Mainframe and Registers). \"Cash memory\" is the paper's spelling of cache memory. The conversion numbers are very small in the photos; they were read as 11000101, 1247.20, 25 (base 8) and 360 (base 8), and both photos agree.",
   "sections": [
    {
     "title": "Q1 · Answer the Flowing Questions",
     "marks": "3 marks (1 each)",
     "items": [
      {
       "type": "written",
       "q": "What is Data, Information and Knowledge?",
       "ans": "(L1, Data, information and knowledge)<br><b>Data:</b> facts and figures which relay something specific but which are not organized in any way; unstructured facts and figures (symbols).<br><b>Information:</b> data that are processed to be useful: contextualized, categorized, calculated and condensed. It is data with relevance and purpose, and it answers \"who\", \"what\", \"where\" and \"when\" questions.<br><b>Knowledge:</b> the application of data and information; it is closely linked to doing and implies know-how and understanding. It answers \"how\" questions.<br><b>Relation:</b> processing data produces information, and processing information produces knowledge."
      },
      {
       "type": "written",
       "q": "Compare between RAM and ROM?",
       "ans": "Both are primary memory (L2, Primary memory).<br><b>1. Name:</b> RAM = Random Access Memory; ROM = Read Only Memory.<br><b>2. Duration:</b> RAM stores data on a temporary basis; ROM is a permanent form of storage.<br><b>3. Power:</b> RAM is volatile, its data is erased once the power is turned off; ROM is not volatile, it stays whether the power is on or off.<br><b>4. Changing the data:</b> RAM can be read and written; ROM does not allow the data stored on it to be modified.<br><b>5. Used for:</b> RAM holds the programs and data in use now; ROM holds things that do not change, such as the BIOS."
      },
      {
       "type": "written",
       "q": "What is Hardware Component, write a sentence about each component?",
       "ans": "Hardware is the collection of physical elements (tangible objects) that constitutes a computer system. Its five units are (L2, Computer units):<br><b>1. Input unit:</b> gives data and control signals to the computer, for example the keyboard and the mouse.<br><b>2. Central processing unit (CPU):</b> responsible for all functions and processes; it has the ALU, the control unit and the registers.<br><b>3. Primary memory unit:</b> RAM, which stores data temporarily, and ROM, which is permanent.<br><b>4. Secondary storage unit:</b> stores data and programs permanently, for example the hard disk, optical disk and flash memory.<br><b>5. Output unit:</b> converts the results into human-readable form, for example the monitor and the printer."
      }
     ]
    },
    {
     "title": "Q2 · Choose the Correct Answers",
     "marks": "15 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "Location in which data, instructions, and information are held for future use is......",
       "o": [
        "ALU",
        "Memory",
        "CU",
        "Processor"
       ],
       "a": 1,
       "why": "Memory is the only choice that holds data and instructions; the other three are the processor and its parts (L2, Primary memory; L1, Computer basics). The word \"storage\" would be more exact for future use, but it is not offered. ‡",
       "ow": [
        "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU).",
        null,
        "The control unit controls and co-ordinates the components; that is not what is asked (L2, Control unit).",
        "The processor works on the data; it is not the place where they are held (L2, Central processing unit)."
       ]
      },
      {
       "type": "mcq",
       "q": ".......... is an electronic device, operating under the control of instructions stored in its own memory",
       "o": [
        "Memory",
        "Computer",
        "Software",
        "Network"
       ],
       "a": 1,
       "why": "A computer is an electronic device, operating under the control of instructions stored in its own memory (L1, Definition of a computer).",
       "ow": [
        "Memory is a part of the computer; the sentence says the device has its own memory (L1, What is the computer?).",
        null,
        "Software means programs, instructions and data, not a physical part (L2, Software).",
        "A network is a set of devices connected by communication links, not one device (L6, Networks)."
       ]
      },
      {
       "type": "mcq",
       "q": ".......... is the collection of physical elements",
       "o": [
        "Software",
        "Hardware",
        "Operating System",
        "ALU"
       ],
       "a": 1,
       "why": "Computer hardware is the collection of physical elements (tangible objects) that constitutes a computer system (L2, Hardware).",
       "ow": [
        "Software means programs, instructions and data, not a physical part (L2, Software).",
        null,
        "An operating system controls and manages the hardware and the running programs; that is a different job (L7, Operating systems).",
        "The ALU is one part of the CPU, not the whole collection of physical elements (L2, ALU)."
       ]
      },
      {
       "type": "mcq",
       "q": "Multi-user computer capable of supporting from 10 to hundreds of users simultaneously.",
       "o": [
        "PC",
        "Workstation",
        "Mini Computer",
        "Mainframe"
       ],
       "a": 2,
       "why": "Minicomputer: multi-user computer capable of supporting from 10 to hundreds of users simultaneously (L1, Computer classification).",
       "ow": [
        "A PC is a small, single-user computer based on a microprocessor (L1, Computer classification).",
        "A workstation is a powerful computer but for a single user (L1, Computer classification).",
        null,
        "A mainframe is a powerful multi-user computer for many hundreds or thousands of users (L1, Computer classification)."
       ]
      },
      {
       "type": "mcq",
       "q": "One Kind of primary memory It is NOT volatile in nature is .........",
       "o": [
        "RAM",
        "ROM",
        "Cash memory",
        "Hard-disk"
       ],
       "a": 1,
       "why": "Primary memory is RAM and ROM; ROM stays active whether the power is on or off (L2, Primary memory).",
       "ow": [
        "RAM is primary memory, but it is volatile: the data is erased when the power is off (L2, Primary memory).",
        null,
        "Cache is very fast but it is volatile too, so it loses its content without power. ‡",
        "The hard disk is non-volatile, but it is secondary memory, not primary (L2, Types of computer memory)."
       ]
      },
      {
       "type": "mcq",
       "q": "One of the following NOT hardware Component",
       "o": [
        "Input Devices",
        "Output Devices",
        "Internet",
        "CPU"
       ],
       "a": 2,
       "why": "The hardware units are input, CPU, primary memory, secondary storage and output (L2, Computer units). The Internet is a communication system between networks, not a component of the computer (L6, The Internet).",
       "ow": [
        "Input devices are the first of the five computer units, so they are hardware (L2, Computer units).",
        "Output devices are one of the five computer units, so they are hardware (L2, Computer units).",
        null,
        "The CPU is the central processing unit, one of the five hardware units (L2, Computer units)."
       ]
      },
      {
       "type": "mcq",
       "q": "The responsible part of logical operations is .......",
       "o": [
        "CPU",
        "ALU",
        "CU",
        "Software"
       ],
       "a": 1,
       "why": "The ALU executes all arithmetic and logical operations, such as comparing numbers, letters or special characters (L2, ALU).",
       "ow": [
        "The ALU is inside the CPU, but the question asks for the part itself, not the whole unit (L2, CPU components).",
        null,
        "The control unit controls and co-ordinates the components; that is not what is asked (L2, Control unit).",
        "Software means programs, instructions and data, not a physical part (L2, Software)."
       ]
      },
      {
       "type": "mcq",
       "q": "Powerful multi-user computer capable of supporting many hundreds or thousands of users simultaneously.",
       "o": [
        "PC",
        "Workstation",
        "Mini Computer",
        "Mainframe"
       ],
       "a": 3,
       "why": "Mainframe: powerful multi-user computer capable of supporting many hundreds or thousands of users simultaneously (L1, Computer classification).",
       "ow": [
        "A PC is a small, single-user computer based on a microprocessor (L1, Computer classification).",
        "A workstation is a powerful computer but for a single user (L1, Computer classification).",
        "A minicomputer is multi-user and supports from 10 to hundreds of users simultaneously (L1, Computer classification).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Stores the data that is to be executed next.",
       "o": [
        "RAM",
        "Registers",
        "CU",
        "ALU"
       ],
       "a": 1,
       "why": "Registers: stores the data that is to be executed next, \"very fast storage area\". This is the exact sentence of the slide (L2, Registers).",
       "ow": [
        "RAM stores the running programs and data in general; the data executed next is held in the registers (L2, Registers).",
        null,
        "The control unit controls and co-ordinates the components; that is not what is asked (L2, Control unit).",
        "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU)."
       ]
      },
      {
       "type": "mcq",
       "q": "Used to accomplish specific tasks other than just running the computer system.",
       "o": [
        "Application Software",
        "System Software",
        "Instruction",
        "Data"
       ],
       "a": 0,
       "why": "Application software is used to accomplish specific tasks other than just running the computer system (L2, Application software).",
       "ow": [
        null,
        "System software controls and manages the hardware itself, such as Windows (L2, System software).",
        "An instruction is one single command inside a program, not a whole type of software (L1, Computer basics).",
        "Data are raw, unorganized facts; they do not perform any task themselves (L1, Data and information)."
       ]
      },
      {
       "type": "mcq",
       "q": "Controls and co-ordinates computer components",
       "o": [
        "RAM",
        "Registers",
        "CU",
        "ALU"
       ],
       "a": 2,
       "why": "Control Unit (CU): controls and co-ordinates computer components (L2, Control unit).",
       "ow": [
        "RAM is the temporary, volatile main memory, so it does not fit the description (L2, Primary memory).",
        "Registers are the very fast storage area that holds the data to be executed next (L2, Registers).",
        null,
        "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU)."
       ]
      },
      {
       "type": "mcq",
       "q": "One Kind of primary memory It is volatile in nature is .........",
       "o": [
        "RAM",
        "ROM",
        "Cash memory",
        "Hard-disk"
       ],
       "a": 0,
       "why": "RAM is volatile in nature: the data is erased once the power is turned off (L2, Primary memory).",
       "ow": [
        null,
        "ROM is permanent memory: it keeps its content with the power off, so it does not fit here (L2, Primary memory).",
        "Cache is volatile too, but the lecture lists only two kinds of primary memory, RAM and ROM (L2, Types of computer memory). ‡",
        "The hard disk is secondary storage that keeps data permanently; it does not fit the description (L2, Hard disk)."
       ]
      },
      {
       "type": "mcq",
       "q": "Stores data and programs permanently",
       "o": [
        "ALU",
        "Input devices",
        "Cash memory",
        "Hard-disk"
       ],
       "a": 3,
       "why": "Secondary memory stores data and programs permanently, and the hard disk is its first example (L2, Secondary memory).",
       "ow": [
        "The ALU performs arithmetic and logical operations inside the CPU; it does not do what is asked (L2, ALU).",
        "Input devices bring data into the computer; they do not store or process it (L2, Input devices).",
        "Cache keeps data only while the power is on and only for a short time, so it is not permanent. ‡",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Operating System represents",
       "o": [
        "Application Software",
        "System Software",
        "Instruction",
        "Data"
       ],
       "a": 1,
       "why": "System software: known as operating system, responsible for controlling, integrating and managing the hardware components (L2, System software).",
       "ow": [
        "Application software does specific tasks for the user, such as Word or Excel (L2, Application software).",
        null,
        "An instruction is one single command inside a program, not a whole type of software (L1, Computer basics).",
        "Data are raw, unorganized facts; they do not perform any task themselves (L1, Data and information)."
       ]
      },
      {
       "type": "mcq",
       "q": "Powerful, single-user computer, but it has a more powerful microprocessor and a higher-quality monitor",
       "o": [
        "PC",
        "Workstation",
        "Mini Computer",
        "Mainframe"
       ],
       "a": 1,
       "why": "Workstation: a powerful, single-user computer; it is like a personal computer, but it has a more powerful microprocessor and a higher-quality monitor (L1, Computer classification).",
       "ow": [
        "The workstation is like a PC but stronger; the words \"more powerful\" and \"higher-quality\" compare it with the PC (L1, Computer classification).",
        null,
        "A minicomputer is multi-user and supports from 10 to hundreds of users simultaneously (L1, Computer classification).",
        "A mainframe is a powerful multi-user computer for many hundreds or thousands of users (L1, Computer classification)."
       ]
      }
     ]
    },
    {
     "title": "Q3 · Convert the following",
     "marks": "2 marks",
     "items": [
      {
       "type": "written",
       "q": "(11000101)<sub>2</sub> to ( ____ )<sub>10</sub>",
       "ans": "Add the place values of the 1s (L3, Binary to decimal).<br>128 + 64 + 0 + 0 + 0 + 4 + 0 + 1<br><b>= (197)<sub>10</sub></b>"
      },
      {
       "type": "written",
       "q": "(1247.20)<sub>10</sub> to ( ____ )<sub>2</sub>",
       "ans": "<b>Whole part:</b> divide by 2 and keep the remainders (L3, Decimal to binary).<br><pre>1247 / 2 = 623  r 1\n 623 / 2 = 311  r 1\n 311 / 2 = 155  r 1\n 155 / 2 =  77  r 1\n  77 / 2 =  38  r 1\n  38 / 2 =  19  r 0\n  19 / 2 =   9  r 1\n   9 / 2 =   4  r 1\n   4 / 2 =   2  r 0\n   2 / 2 =   1  r 0\n   1 / 2 =   0  r 1</pre><br>From bottom to top: 10011011111<br><b>Fraction:</b> multiply by 2 and take the whole digit, from top to bottom.<br><pre>0.2 x 2 = 0.4  -&gt; 0\n0.4 x 2 = 0.8  -&gt; 0\n0.8 x 2 = 1.6  -&gt; 1\n0.6 x 2 = 1.2  -&gt; 1\n0.2 x 2 = 0.4  -&gt; repeats</pre><br>The four digits 0011 repeat for ever.<br><b>= (10011011111.00110011...)<sub>2</sub></b><br>Check: 1024+128+64+16+8+4+2+1 = 1247."
      },
      {
       "type": "written",
       "q": "(25)<sub>8</sub> to ( ____ )<sub>2</sub>",
       "ans": "Each octal digit = 3 bits (L3, Octal to binary).<br>2 = 010, 5 = 101<br><b>= (010101)<sub>2</sub> = (10101)<sub>2</sub></b><br>Check: 2×8 + 5 = 21, and 16 + 4 + 1 = 21."
      },
      {
       "type": "written",
       "q": "(360)<sub>8</sub> to ( ____ )<sub>16</sub>",
       "ans": "Go through binary (L3, Octal to hexadecimal).<br>3 = 011, 6 = 110, 0 = 000, so 011110000<br>Group in fours from the right: 0000 1111 0000<br><b>= (F0)<sub>16</sub></b><br>Check: 3×64 + 6×8 + 0 = 240, and 15×16 + 0 = 240."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023",
   "meta": "First term 2022/2023 · 2 hours · 60 marks · CS 101 · 4 questions · Prof. Mahmoud Gadallah, Assoc. Prof. Hesham Aboelsoud",
   "note": "Transcribed word for word from a scan of two photos (the page order in the file is reversed). No official key exists. The copy has faint pencil marks and calculations by a student, partly wrong, which were not used. \"Cash Memory\" is the paper's spelling of cache memory, and \"Uninstall the utility\" in item 2 means the uninstall utility. In item 13 the correct term (multitasking) is not among the choices. Several True/False sentences are exercises of the course book, word for word.",
   "sections": [
    {
     "title": "Question 1 · Choose the correct answer",
     "marks": "15 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "All of the followings are functions of Operating Systems except ..................",
       "o": [
        "File management",
        "Removing viruses",
        "Security",
        "Interfacing with users"
       ],
       "a": 1,
       "why": "Virus detection is a utility program (L7, Utility programs). The operating system list has: hardware functions, user interface, hardware independence, memory, processing, access to resources, files (L7, Operating systems).",
       "ow": [
        "Managing files is in the list of operating system functions, so it is not the exception (L7, Operating systems).",
        null,
        "Security is an operating system function: it controls access to system resources with logins and passwords (L7, Access to system resources).",
        "Providing a user interface is in the list of operating system functions, so it is not the exception (L7, Operating systems)."
       ]
      },
      {
       "type": "mcq",
       "q": "If you want to remove a program from your hard drive without leaving bits or pieces behind, you will use:",
       "o": [
        "Uninstall the utility",
        "File management program",
        "Disk management program",
        "Both b) and c)"
       ],
       "a": 0,
       "why": "An uninstall utility removes the program together with the related files and settings it left on the drive, so nothing stays behind. (Book, Ch. 5)",
       "ow": [
        null,
        "A file management program only copies, moves or deletes files, so parts of the program can stay behind.",
        "A disk management program looks after the drive, for example checking or optimizing it; it does not remove one program.",
        "Neither the file management nor the disk management program removes all the traces, so both together is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "The right sequence of the machine cycle is:",
       "o": [
        "Decode, Fetch, Execute, Store",
        "Fetch, Decode, Execute, Store",
        "Fetch, Execute, Decode, Store",
        "Execute, Fetch, Decode, Store"
       ],
       "a": 1,
       "why": "Machine cycle: fetch the instruction, decode it so the units understand it, execute it, then store the result in registers or memory (L2, Sheet 4 Q1).",
       "ow": [
        "An instruction cannot be decoded before it is fetched from memory, so decode cannot be first (L2, Machine cycle).",
        null,
        "The instruction must be decoded before the ALU can execute it, so execute cannot come second (L2, Machine cycle).",
        "Execution needs an instruction that was already fetched and decoded, so it cannot be first (L2, Machine cycle)."
       ]
      },
      {
       "type": "mcq",
       "q": "To make data go to just the appropriate device we use:",
       "o": [
        "Hub",
        "Switch",
        "Router",
        "Network Interface Card"
       ],
       "a": 1,
       "why": "The book: \"Hub: all data goes to all devices. Switch: data goes to just appropriate device\" (Book, Ch. 7).",
       "ow": [
        "A hub repeats everything it receives to all the connected devices, not just to the right one.",
        null,
        "A router sends data between different networks; choosing the device inside the network is the job of the switch. ‡",
        "A network interface card connects one computer to the network; it does not choose where the data goes."
       ]
      },
      {
       "type": "mcq",
       "q": "................ is a small piece of semi-conducting material on which integrated circuits are etched.",
       "o": [
        "CD",
        "Flash memory",
        "Chip",
        "Software"
       ],
       "a": 2,
       "why": "Chip: a small piece of semi-conducting material on which integrated circuits are etched (L2, Sheet 4 Q3).",
       "ow": [
        "A CD is an optical disc that stores up to 700 MB using laser light (L2, Optical disk).",
        "Flash memory is a kind of storage made of chips, not the name of the piece itself (L2, Flash disk).",
        null,
        "Software means programs, instructions and data, not a physical part (L2, Software)."
       ]
      },
      {
       "type": "mcq",
       "q": "......... is a utility program that makes peripheral devices function properly.",
       "o": [
        "Driver",
        "File management",
        "Search program",
        "Antivirus"
       ],
       "a": 0,
       "why": "Driver: a utility program that makes peripheral devices function properly. This is the exact sentence of the lab (L7, Booting step 4, System configuration).",
       "ow": [
        null,
        "File management is the job of organising files (create, copy, move, delete); it does not match the description.",
        "A search program only finds files on the storage devices; it does not run any peripheral.",
        "Antivirus software detects and removes viruses; it is a utility with a different job (L7, Utility programs)."
       ]
      },
      {
       "type": "mcq",
       "q": "The programmer needs ................ to translate the programs into machine language.",
       "o": [
        "a compiler",
        "an Interpreter",
        "either a or b",
        "the BIOS"
       ],
       "a": 2,
       "why": "Both the compiler and the interpreter are language translators into machine language: the first translates the whole program at once, the second line by line (L7, Translator).",
       "ow": [
        "True, but not complete: an interpreter also converts high level language into machine code (L7, Interpreter).",
        "True, but not complete: a compiler also converts high level language into machine language (L7, Compiler).",
        null,
        "The BIOS holds the start-up instructions for accepting input and output; it does not do this job (L7, Booting step 1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Client-server and peer-to-peer are the classes of the networks according to their:",
       "o": [
        "Size",
        "Architecture",
        "Topology",
        "Protocol"
       ],
       "a": 1,
       "why": "Client-server and peer-to-peer say which role each computer plays in the network (server, client, or equal peers), and this is called the network architecture. (Book, Ch. 7)",
       "ow": [
        "By size or coverage area networks are PAN, LAN, MAN and WAN, not client-server and peer-to-peer (L6, Categories of networks).",
        null,
        "By topology networks are mesh, star, bus and ring; this is the physical layout (L6, Categories of topology).",
        "A protocol is the set of rules that govern data communications, not a way of classing these two (L6, Protocols)."
       ]
      },
      {
       "type": "mcq",
       "q": "......... is a database that stores information about peripherals and software.",
       "o": [
        "Registry",
        "Cash Memory",
        "Driver",
        "Peripheral"
       ],
       "a": 0,
       "why": "Registry: a database that stores information about peripherals and software (L7, Booting step 4, System configuration). \"Cash\" is the paper's spelling of cache.",
       "ow": [
        null,
        "Cache is a very fast memory on or close to the CPU, so it does not fit the description (L2, Sheet 4).",
        "A driver is a utility program that makes a peripheral device function properly, which is not what is described (L7, Booting step 4).",
        "A peripheral is a device connected to the computer, so it is hardware and not a database (L7, Booting step 4)."
       ]
      },
      {
       "type": "mcq",
       "q": "......... is the unit of the CPU that makes sure everything happens at the right time and instructs the ALU, FPU, and registers what to do.",
       "o": [
        "The Decode Unit",
        "The Control Unit",
        "The Bus Interface Unit",
        "The Pre-Fetch Unit"
       ],
       "a": 1,
       "why": "The control unit (CU) controls and co-ordinates the computer components: it reads the next instruction, gets the data and tells the ALU or the registers what to do (L2, Control unit).",
       "ow": [
        "The decode unit only translates instructions into a form the ALU and FPU understand; it does not direct the other units.",
        null,
        "The bus interface unit only moves instructions and data between the CPU and the other hardware (L2, CPU interface unit).",
        "The pre-fetch unit only orders the next instructions from cache or RAM before they are needed."
       ]
      },
      {
       "type": "mcq",
       "q": "........................ is the part of the system software that includes the instructions that the computer uses to accept input and output.",
       "o": [
        "Kernel",
        "Access",
        "BIOS",
        "Operating system"
       ],
       "a": 2,
       "why": "BIOS (basic input/output system): the part of the system software that includes the instructions that the computer uses to accept input and output (L7, Booting step 1).",
       "ow": [
        "The kernel is the core of the operating system that is loaded into memory in booting step 3, not the BIOS part (L7).",
        "Access is a Microsoft database program, which is application software (L7, Personal application software).",
        null,
        "The operating system is loaded later, in booting step 3; the BIOS runs first and looks for it (L7, Booting)."
       ]
      },
      {
       "type": "mcq",
       "q": "Using .................... software, the user can issue commands and dictate text to the computer instead of typing.",
       "o": [
        "Optical character recognition",
        "Speech synthesis",
        "Image processing",
        "Speech recognition"
       ],
       "a": 3,
       "why": "The book: voice input systems (speech recognition systems) \"can be used to dictate text or commands into a PC\" (Book, Ch. 4).",
       "ow": [
        "Optical character recognition turns a scanned page into text; it does not listen to the voice.",
        "Speech synthesis is the opposite direction: the computer produces a spoken voice as output. ‡",
        "Image processing works on pictures; it does not turn spoken words into commands or text. ‡",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The ability of an operating system to work with more than one program (task) at one time is called:",
       "o": [
        "Multithreading",
        "Co-processing",
        "Multiprocessing",
        "Parallel processing"
       ],
       "a": 2,
       "why": "The sentence is the book's definition of multitasking, word for word (Book, Ch. 5), and the paper does not offer it. Multiprocessing is the closest: \"multiple jobs at one time\", while the others are about one program or one job. No official key exists.",
       "ow": [
        "Multithreading runs several threads of one program, not several separate programs.",
        "Co-processing gives special work to an extra helper processor; it is not about running several programs.",
        null,
        "Parallel processing splits one job over several processors to finish it faster."
       ]
      },
      {
       "type": "mcq",
       "q": "The network topology in which all devices connect to a central cable is:",
       "o": [
        "Star",
        "Mesh",
        "Bus",
        "Ring"
       ],
       "a": 2,
       "why": "In a bus topology all the stations are attached with taps and drop lines to one main cable; a break in that cable stops all transmission (L6, Bus topology).",
       "ow": [
        "In a star every device has its own link to a central hub, not this arrangement (L6, Star topology).",
        "In a mesh every device is linked directly to every other device, with no central point (L6, Mesh topology).",
        null,
        "In a ring each device is linked to its neighbours in a closed loop, with no central cable or hub (L6, Ring topology)."
       ]
      },
      {
       "type": "mcq",
       "q": ".............. used to connect a computer to a network",
       "o": [
        "Modem",
        "Switch",
        "Network Interface Card",
        "Router"
       ],
       "a": 2,
       "why": "The book: \"Network adapters: used to connect a PC to a network; also called network interface card (NIC) when in the form of an expansion card\" (Book, Ch. 7).",
       "ow": [
        "The book defines the modem as the device that connects a computer to the Internet, not as the network adapter (Book, Ch. 7).",
        "A switch sits in the middle of the network and forwards data between devices that are already attached.",
        null,
        "A router connects different networks together and passes data between them, for example a LAN to a WAN. ‡"
       ]
      }
     ]
    },
    {
     "title": "Question 2 · True or False",
     "marks": "10 marks (1 mark for each one)",
     "items": [
      {
       "type": "tf",
       "q": "Wired networks typically use radio waves to send data through the air.",
       "a": 1,
       "why": "Wired networks use guided media: twisted-pair, coaxial and fiber-optic cables (L6, Guided media). Radio waves through the air are used by wireless networks. (Book, Ch. 7)",
       "ow": [
        "Radio waves in the air describe a wireless network such as Wi-Fi, the opposite of a wired one (L6, PAN/LAN/MAN/WAN table).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The physical parts of a computer are collectively known as hardware.",
       "a": 0,
       "why": "Computer hardware is the collection of physical elements (tangible objects) that constitutes a computer system (L2, Hardware).",
       "ow": [
        null,
        "Sheet 1 has the same sentence with the word software, and that one is false; here the word is hardware (L2, Sheet 1 Q2)."
       ]
      },
      {
       "type": "tf",
       "q": "System software performs specific tasks or applications.",
       "a": 1,
       "why": "Specific tasks are the job of application software. System software controls, integrates and manages the hardware components (L2, System software and Application software).",
       "ow": [
        "The sentence is the definition of application software, for example Word or Excel (L2, Application software).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The monitor is one of the most commonly used input devices.",
       "a": 1,
       "why": "The monitor is an output device. The most common input devices are the keyboard and the mouse (L2, Input devices and Output devices).",
       "ow": [
        "The monitor shows the results to the user, so it takes data out of the computer, not into it (L2, Output unit).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Star networks mean that all devices connect to a central device or hub.",
       "a": 0,
       "why": "In a star topology each station is connected by its own link to the central hub (L6, Star topology).",
       "ow": [
        null,
        "A central cable would be a bus, but a central device or hub is exactly the star (L6, Star topology)."
       ]
      },
      {
       "type": "tf",
       "q": "Registers is a high-speed memory built into the CPU; used by the CPU.",
       "a": 0,
       "why": "This is the exact sentence of the sheet, and it is marked true there (L2, Sheet 4 Q2; Registers).",
       "ow": [
        null,
        "Registers are one of the three main parts of the CPU, so they are inside it, not outside like RAM (L2, CPU components)."
       ]
      },
      {
       "type": "tf",
       "q": "System clock is a timing mechanism within the computer system that synchronizes the computer’s operations.",
       "a": 0,
       "why": "This is the exact sentence of the sheet, and it is marked true there (L2, Sheet 4 Q2). Its speed is measured in MHz or GHz.",
       "ow": [
        null,
        "Nothing in it is wrong: the clock gives the regular beat that keeps all the operations in step (L2, Sheet 4 Q2)."
       ]
      },
      {
       "type": "tf",
       "q": "A computer can run without an operating system if it has good application software.",
       "a": 1,
       "why": "Application software cannot run without the presence of the system software (L2, Application vs system software table).",
       "ow": [
        "However good the application is, it depends on the operating system to use the hardware (L2, Dependency row).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "UPC is a type of barcode.",
       "a": 0,
       "why": "The book lists the common types of barcode: Universal Product Code (UPC), Code 39 and POSTNET code (Book, Ch. 4). The barcode reader is an input device (L2, Example of input devices).",
       "ow": [
        null,
        "It is the best known product barcode, read by the scanner at the shop counter, so False is wrong. ‡"
       ]
      },
      {
       "type": "tf",
       "q": "Most operating systems today use a command line interface.",
       "a": 1,
       "why": "The two interface kinds are command-based and graphical (L7, User interface), and most operating systems today, such as Windows, use a graphical user interface (GUI). (Book, Ch. 5)",
       "ow": [
        "A command line interface, where you type commands, was the normal way in old systems such as DOS, not in most systems today.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "I- It is required to computerize the problem of calculating the factorial of a number N which is given as: N Factorial = N! = 1×2×3×...........×N. a) For this problem, determine the input(s), the output(s), and the process(es). (3 marks)",
       "ans": "<b>Input:</b> the number N (a whole number, zero or more).<br><b>Output:</b> the factorial N! (Fact).<br><b>Process:</b> start with Fact = 1, then multiply it by 1, 2, 3, ... up to N, one after the other: Fact = Fact × I, for I = 1 to N.<br>This is the input, processing, output view of a problem (L1, What is the computer?)."
      },
      {
       "type": "written",
       "q": "I- b) Design the algorithm of the program that solves this problem (N factorial) using: i. Flow chart (5 marks) ii. Pseudocode (5 marks)",
       "ans": "This is Exercise (3) Q11 (L8).<br><b>i. Flow chart</b><br><pre>( Start )\n    |\n/ Print \"Enter N\" /\n    |\n/ Input N /\n    |\n[ Fact = 1 ]\n[ I = 1    ]\n    |\nA:&lt; I &lt;= N ? &gt;--No--&gt; / Print Fact /\n    | Yes                  |\n[ Fact = Fact * I ]     ( End )\n    |\n[ I = I + 1 ]\n    |\n  go back to A</pre><br>Shapes: ( ) = oval, / / = parallelogram, [ ] = rectangle, &lt; &gt; = diamond.<br><b>ii. Pseudocode</b><br><pre>Step 1: Start\nStep 2: Print \"Enter N\"\nStep 3: Input N\nStep 4: Fact = 1\nStep 5: I = 1\nStep 6: While I &lt;= N do\nStep 7:   Fact = Fact * I\nStep 8:   I = I + 1\nStep 9: End while\nStep 10: Print Fact\nStep 11: End</pre><br>For N = 0 the loop does not run and it prints 1, which is right because 0! = 1. For safety you may first check: if N &lt; 0 print \"Not defined\"."
      },
      {
       "type": "written",
       "q": "I- c) Test for N = 6 (2 marks)",
       "ans": "<pre>I=1  Fact = 1 * 1   = 1\nI=2  Fact = 1 * 2   = 2\nI=3  Fact = 2 * 3   = 6\nI=4  Fact = 6 * 4   = 24\nI=5  Fact = 24 * 5  = 120\nI=6  Fact = 120 * 6 = 720\nI=7  7 &lt;= 6 is false, stop</pre><br><b>Output: 6! = 720</b>"
      },
      {
       "type": "written",
       "q": "II- Design an algorithm (Flow Chart and Pseudo code) for a computer program that checks odd and even numbers (5 marks)",
       "ans": "A number is even if the remainder of dividing it by 2 is 0 (L8, algorithm to check even or odd).<br><b>Flow chart</b><br><pre>( Start )\n    |\n/ Input N /\n    |\n&lt; N mod 2 = 0 ? &gt;\n  Yes: / Print \"Even\" /\n  No : / Print \"Odd\" /\n    | (both branches join)\n( End )</pre><br>Shapes: ( ) = oval, / / = parallelogram, [ ] = rectangle, &lt; &gt; = diamond.<br><b>Pseudo code</b><br><pre>Step 1: Start\nStep 2: Input N\nStep 3: If N mod 2 = 0 then\n            Print \"Even\"\n        Else\n            Print \"Odd\"\n        Endif\nStep 4: End</pre><br><b>Test:</b> N = 8: 8 mod 2 = 0, Even. N = 7: 7 mod 2 = 1, Odd."
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "15 marks (3 marks for each one)",
     "items": [
      {
       "type": "written",
       "q": "a) Perform the following number system conversions: i. (10100.1101)<sub>2</sub> = ( ? )<sub>10</sub>",
       "ans": "(L3, Binary to decimal with a fraction; Sheet 2 Q1)<br>Whole part 10100: 16 + 4 = 20<br>Fraction .1101: 0.5 + 0.25 + 0 + 0.0625 = 0.8125<br><b>= (20.8125)<sub>10</sub></b>"
      },
      {
       "type": "written",
       "q": "a) ii. (1245)<sub>10</sub> = ( ? )<sub>16</sub>",
       "ans": "Divide by 16 and keep the remainders (L3, Decimal to hexadecimal).<br>1245 ÷ 16 = 77, remainder 13 = <b>D</b><br>77 ÷ 16 = 4, remainder 13 = <b>D</b><br>4 ÷ 16 = 0, remainder <b>4</b><br>From bottom to top: <b>(4DD)<sub>16</sub></b><br>Check: 4×256 + 13×16 + 13 = 1024 + 208 + 13 = 1245."
      },
      {
       "type": "written",
       "q": "b) Perform the following arithmetic operations: i. 1001 × 1101 =",
       "ans": "(L4, Binary multiplication)<br><pre>        1 0 0 1\n      x 1 1 0 1\n      ---------\n        1 0 0 1\n      0 0 0 0\n    1 0 0 1\n  1 0 0 1\n---------------\n  1 1 1 0 1 0 1</pre><br><b>= (1110101)<sub>2</sub></b><br>Check in decimal: 9 × 13 = 117, and 1110101 = 64 + 32 + 16 + 4 + 1 = 117."
      },
      {
       "type": "written",
       "q": "b) ii. (5471)<sub>8</sub> + (3754)<sub>8</sub> =",
       "ans": "Add in base 8: when the sum is 8 or more, subtract 8 and carry 1 (L4, Octal arithmetic; Sheet 2 Q2).<br>1 + 4 = 5<br>7 + 5 = 12 = 8 + 4, write 4 carry 1<br>4 + 7 + 1 = 12 = 8 + 4, write 4 carry 1<br>5 + 3 + 1 = 9 = 8 + 1, write 1 carry 1<br><b>= (11445)<sub>8</sub></b><br>Check in decimal: 2873 + 2028 = 4901, and (11445)<sub>8</sub> = 4901."
      },
      {
       "type": "written",
       "q": "b) iii. 5BA9 + D058 =",
       "ans": "These are hexadecimal numbers: when the sum is 16 or more, subtract 16 and carry 1 (L4, Hexadecimal arithmetic; Sheet 2 Q2).<br>9 + 8 = 17 = 16 + 1, write 1 carry 1<br>A + 5 + 1 = 10 + 5 + 1 = 16, write 0 carry 1<br>B + 0 + 1 = 11 + 0 + 1 = 12 = C, no carry<br>5 + D = 5 + 13 = 18 = 16 + 2, write 2 carry 1<br><b>= (12C01)<sub>16</sub></b><br>Check in decimal: 23465 + 53336 = 76801, and (12C01)<sub>16</sub> = 76801."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2021/2022",
   "meta": "First term 2021/2022 · 2 hours · 50 marks · CS 101 · 3 questions · Dr. Mona Lackousha, Prof. Dr. Mahmoud Gadallah",
   "note": "Transcribed from a small scan of two pages (the page order in the file is reversed). The left and right edges of the scan are cut, so a few cut words were completed from the sentence itself: \"th(e)\", \"can (be)\", \"processi(ng)\", \"a studen(t's)\", \"equal t(o)\", \"Computer (Science)\". \"Pinter\" is printed for Printer. No official key exists. At that time the course used C++; now it uses Python, so the C++ items (True/False 13 and the program in Question 3) belong to the Computer Programming course today.",
   "sections": [
    {
     "title": "Question 1 · True/False",
     "marks": "15 marks (1 each)",
     "items": [
      {
       "type": "tf",
       "q": "Half-duplex: data transmitted in either direction but not simultaneously.",
       "a": 0,
       "why": "In half-duplex the data go in one direction at time 1 and in the other direction at time 2 (L6, Data flow).",
       "ow": [
        null,
        "Both directions at the same time is full-duplex, and one direction only is simplex (L6, Data flow)."
       ]
      },
      {
       "type": "tf",
       "q": "ROM (read-only memory) is erasable chips located on the motherboard.",
       "a": 1,
       "why": "ROM is nonvolatile chips located on the motherboard into which data or programs have been permanently stored (L2, Sheet 4 Q3), and it does not allow the data to be modified (L2, Primary memory).",
       "ow": [
        "The location is right, but the word \"erasable\" is wrong: the data on ROM is permanent (L2, Primary memory).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "MS Word and EXCEL are examples of application software.",
       "a": 0,
       "why": "Microsoft Word (word processing) and Microsoft Excel (spreadsheet) are in the list of application software examples (L2, Application vs system software table).",
       "ow": [
        null,
        "System software would be Windows, Linux, Unix, Mac OSX and DOS, not Word and Excel (L2, System software)."
       ]
      },
      {
       "type": "tf",
       "q": "The hexadecimal number system has 16 characters, five of which are alphabetic characters.",
       "a": 1,
       "why": "It has 16 characters: the ten digits 0 to 9 and <b>six</b> letters A, B, C, D, E, F (L3, Hexadecimal).",
       "ow": [
        "The number 16 is right, but the letters are six, not five: A = 10 up to F = 15 (L3, Hexadecimal).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "In a ring network topology, token circulates in two directions.",
       "a": 1,
       "why": "The traffic in a ring is unidirectional, so the token goes around in one direction only (L6, Ring topology). (Book, Ch. 7: Token Ring)",
       "ow": [
        "The lecture gives the unidirectional traffic as the disadvantage of the ring, so two directions is wrong (L6, Ring topology).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "There are two digits in the binary system.",
       "a": 0,
       "why": "Binary has base 2 and only the digits 0 and 1 (L3, Binary).",
       "ow": [
        null,
        "The base is the number of digits in the system, and the base of binary is 2 (L3, Base)."
       ]
      },
      {
       "type": "tf",
       "q": "In synchronous transmission, data is sent in blocks and the blocks are timed so that the receiving device knows when they will arrive.",
       "a": 0,
       "why": "The book: synchronous transmission is sent \"at regular, specified intervals\", and asynchronous transmission is \"sent when ready\" (Book, Ch. 7). So timed blocks are synchronous.",
       "ow": [
        null,
        "Sending each piece whenever it is ready, with start and stop bits, is asynchronous transmission, not this. ‡"
       ]
      },
      {
       "type": "tf",
       "q": "The type of cable used inside most homes for telephone service is Twisted-pair cable.",
       "a": 0,
       "why": "Twisted-pair cable is one of the three guided media (L6, Guided media), and it is the traditional telephone wire inside homes. (Book, Ch. 7)",
       "ow": [
        null,
        "Coaxial cable is known for cable television and fiber-optic for high-speed lines, not for the phone wires in the house."
       ]
      },
      {
       "type": "tf",
       "q": "Compiler translates C++ source code to machine code",
       "a": 0,
       "why": "C++ is a high level language, and a compiler converts a high level language program (source) into machine language (object program) (L7, Compiler).",
       "ow": [
        null,
        "Assembly language would need an assembler, but C++ is a high level language, so the compiler is right (L7, Assembler)."
       ]
      },
      {
       "type": "tf",
       "q": "A bus is a pathway, such as on the motherboard or inside the CPU, along which bits can be transferred.",
       "a": 0,
       "why": "A bus is a bundle of wires that carry signals and power between different components (L2, CPU and Sheet 1 Q3).",
       "ow": [
        null,
        "Here \"bus\" means the computer bus, not the bus network topology, and the sentence describes it correctly (L2, Sheet 4 Q3)."
       ]
      },
      {
       "type": "tf",
       "q": "The ASCII code uses 6 bits to code 128 characters.",
       "a": 1,
       "why": "128 = 2<sup>7</sup>, so the ASCII code uses 7 bits. With 6 bits we get only 2<sup>6</sup> = 64 characters. ‡ The same counting rule is in Sheet 2 Q3 (L3).",
       "ow": [
        "The number of characters (128) is right, but 6 bits can represent only 64 different codes (L3, Sheet 2 Q3).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Fiber-optic cable used for high-speed communications.",
       "a": 0,
       "why": "Fiber-optic cable is one of the guided media (L6, Guided media). It carries data as light at very high speed. (Book, Ch. 7)",
       "ow": [
        null,
        "It is the fastest of the three cables, and the class table gives it for MAN and WAN links (L6, PAN/LAN/MAN/WAN table)."
       ]
      },
      {
       "type": "tf",
       "q": "Modern#Academy is a valid name for a C++ variable.",
       "a": 1,
       "why": "A C++ variable name may contain only letters, digits and the underscore, and must not start with a digit; the symbol # is not allowed. ‡",
       "ow": [
        "The rest of the name is fine, but one illegal symbol (#) is enough to make it invalid; Modern_Academy would be valid. ‡",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Unicode stands for (universal International coding).",
       "a": 0,
       "why": "The book calls Unicode a \"universal coding standard\" (Book, Ch. 2), and its exercise calls it \"an international coding system for text-based data using any written language\", so the course reads the name this way. The word \"stands for\" is loose, because Unicode is a name and not an abbreviation ‡.",
       "ow": [
        null,
        "The phrase gives the idea behind the name: universal and international, unlike ASCII, which covers only 128 characters. ‡"
       ]
      },
      {
       "type": "tf",
       "q": "Motherboard is the main circuit board inside the system unit.",
       "a": 0,
       "why": "This is the exact sentence of the sheet: the motherboard is the main circuit board inside the system unit (L2, Sheet 4 Q3).",
       "ow": [
        null,
        "It is not one part among many: the CPU, the memory and the expansion slots are all on it (L2, Sheet 1 Q3)."
       ]
      }
     ]
    },
    {
     "title": "Question 1 (continued) · Multiple Choice Questions",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "WAN stands for:",
       "o": [
        "Wap Area Network.",
        "Wireless Area Network.",
        "Wide Area Network.",
        "Wide Array Net."
       ],
       "a": 2,
       "why": "WAN = Wide Area Network: long distances, provides connectivity over large areas (L6, Categories of networks).",
       "ow": [
        "The W stands for Wide, because the network covers a wide area; \"Wap\" is not a network size (L6, Categories of networks).",
        "The W is for Wide. A wireless local network has another name, WLAN. ‡",
        null,
        "The first word is right, but A is Area and N is Network (L6, Categories of networks)."
       ]
      },
      {
       "type": "mcq",
       "q": "Examples of output devices are:",
       "o": [
        "Screen.",
        "Pinter.",
        "Speaker.",
        "All of These."
       ],
       "a": 3,
       "why": "Monitor, printers (all types) and speakers are all in the list of output devices (L2, Output devices examples).",
       "ow": [
        "True, but the printer and the speaker are output devices too, so the answer is all of them (L2, Output devices examples).",
        "True (it means Printer), but the screen and the speaker are output devices too (L2, Output devices examples).",
        "True, but the screen and the printer are output devices too, so the answer is all of them (L2, Output devices examples).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is known as brain of computer?",
       "o": [
        "Control Unit",
        "Monitor",
        "Arithmetic and logic unit",
        "Central Processing Unit"
       ],
       "a": 3,
       "why": "The CPU is responsible for all functions and processes of the computer (L2, Central processing unit), so it is called the brain. ‡",
       "ow": [
        "The control unit is only one part inside the CPU; the brain is the whole CPU (L2, CPU components).",
        "The monitor is an output device that only shows the results (L2, Output devices examples).",
        "The ALU is only the part of the CPU that calculates and compares, not the whole brain (L2, ALU).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The value of base in an octal number system is:",
       "o": [
        "8",
        "16",
        "2",
        "10"
       ],
       "a": 0,
       "why": "Octal uses the 8 digits 0 to 7, so its base is 8 (L3, Number systems table).",
       "ow": [
        null,
        "16 is the base of the hexadecimal system, digits 0 to 9 and A to F (L3, Number systems table).",
        "2 is the base of the binary system, digits 0 and 1 (L3, Number systems table).",
        "10 is the base of the decimal system, digits 0 to 9 (L3, Number systems table)."
       ]
      },
      {
       "type": "mcq",
       "q": "The computer abbreviation KB usually means",
       "o": [
        "Key Block",
        "Kilo Byte",
        "Kernel Boot",
        "Kilo Bit"
       ],
       "a": 1,
       "why": "KB = kilobyte = 1024 bytes (L2, Storage units).",
       "ow": [
        "This is not a unit; in storage units K is kilo and B is byte (L2, Storage units).",
        null,
        "The kernel is loaded while booting, but KB is a unit of storage size, not a booting term (L7, Booting).",
        "Kilobit is written Kb with a small b; the capital B is for byte. ‡"
       ]
      },
      {
       "type": "mcq",
       "q": "1 Byte =?",
       "o": [
        "7 bits",
        "8 bits",
        "2 bits",
        "4 bits"
       ],
       "a": 1,
       "why": "1 byte = 8 bits, enough for a number from 0 to 255 (L2, Storage units).",
       "ow": [
        "7 bits is the length of a basic ASCII code, not of a byte. ‡ A byte is 8 bits (L2, Storage units).",
        null,
        "2 bits can hold only 4 different values; a byte holds the numbers from 0 to 255 (L2, Size example).",
        "4 bits is a nibble, half a byte; it is one hexadecimal digit (L3, Hexadecimal). ‡"
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is/are operating systems:",
       "o": [
        "DOS",
        "Windows",
        "Unix",
        "All of these"
       ],
       "a": 3,
       "why": "The list of system software examples is Microsoft Windows, Linux, Unix, Mac OSX and DOS (L2, System software).",
       "ow": [
        "DOS is an operating system, but Windows and Unix are too, so one name is not enough (L2, System software).",
        "Windows is an operating system, but DOS and Unix are too, so one name is not enough (L2, System software).",
        "Unix is an operating system, but DOS and Windows are too, so one name is not enough (L2, System software).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "........... Used for the applications that requires extraordinary speed, and processing capabilities such as, controlling missile guidance systems and satellites.",
       "o": [
        "Supercomputers",
        "Mainframes",
        "Minicomputers",
        "Microcomputers"
       ],
       "a": 0,
       "why": "This is the \"Used for\" line of supercomputers in the lab (L1, Supercomputers).",
       "ow": [
        null,
        "Mainframes process very large volumes of data for many people at the same time (L1, Mainframes).",
        "Minicomputers are desk-sized, for medium-sized organizations or departments (L1, Minicomputers).",
        "Microcomputers are the least powerful but the most widely used type (L1, Microcomputers)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a network topology?",
       "o": [
        "LAN",
        "Star",
        "WAN",
        "MAN"
       ],
       "a": 1,
       "why": "The categories of topology are mesh, star, bus and ring (L6, Categories of topology).",
       "ow": [
        "LAN is a category of network by the area it covers (L6, Categories of networks).",
        null,
        "WAN is a category of network by the area it covers, over long distances (L6, Categories of networks).",
        "MAN is a category of network by the area it covers, such as a city (L6, Categories of networks)."
       ]
      },
      {
       "type": "mcq",
       "q": "In a computer, most processing takes place in",
       "o": [
        "CPU",
        "RAM",
        "motherboard",
        "Memory"
       ],
       "a": 0,
       "why": "In a computer, most processing takes place in a component called the Central Processing Unit or CPU. This is the exact sentence of the lecture (L1, Computer basics).",
       "ow": [
        null,
        "RAM only holds the data temporarily while it waits to be processed (L1, Computer basics; L2, Primary memory).",
        "The motherboard is the main circuit board that the parts plug into; it does not do the processing itself (L2, Sheet 4).",
        "Memory temporarily holds data waiting to be processed, stored, or output (L1, Computer basics)."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "Convert Hexadecimal number (ABC25)<sub>16</sub> to Octal number.",
       "ans": "Go through binary (L3, Hexadecimal to octal).<br><b>Step 1:</b> each hexadecimal digit = 4 bits:<br><pre> A    B    C    2    5\n1010 1011 1100 0010 0101</pre><br><b>Step 2:</b> group in threes from the right, adding zeros on the left:<br><pre>010 101 011 110 000 100 101\n 2   5   3   6   0   4   5</pre><br><b>(ABC25)<sub>16</sub> = (2536045)<sub>8</sub></b><br>Check: both are 703525 in decimal."
      },
      {
       "type": "written",
       "q": "Describe the types of the network topology.",
       "ans": "The topology is the way the devices are connected. The categories are mesh, star, bus and ring (L6, Categories of topology).<br><b>1. Mesh:</b> every device is connected directly to every other device. It is robust; however it needs a great amount of cabling and a number of I/O ports. For n devices the number of links is n(n − 1)/2, so 5 devices need 10 links. ‡<br><b>2. Star:</b> every station has its own link to a central hub. If one link fails, only that link is affected; however if the hub goes down, the whole system is dead.<br><b>3. Bus:</b> all stations are attached with taps and drop lines to one main cable. Its advantage is ease of installation; however a fault or break in the bus cable stops all transmission.<br><b>4. Ring:</b> the stations are connected in a closed ring through repeaters. It is relatively easy to install and reconfigure; however the traffic is unidirectional, and a break in the ring can disable the entire network.<br><b>Hybrid:</b> a mix of two or more, for example a star backbone network with a bus network.<br>Draw a small figure beside each type: it earns marks and saves words. ‡"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "Design a program, using flowchart and C++ code, which inputs from the user a student's height in cm. The program should display \"Tall\" if the height is greater than or equal to 175 and display \"Short\" if the height is less than 175. (Display an error message if the height entered is zero or less).",
       "ans": "<b>Flowchart</b> (L8, Nested IF)<br><pre>( Start )\n    |\n/ Print \"Enter height in cm: \" /\n    |\n/ Input height /\n    |\n&lt; height &lt;= 0 ? &gt;\n  Yes: / Print \"Error\" / -&gt; ( End )\n    | No\n&lt; height &gt;= 175 ? &gt;\n  Yes: / Print \"Tall\" /\n  No : / Print \"Short\" /\n    | (both branches join)\n( End )</pre><br>Shapes: ( ) = oval, / / = parallelogram, [ ] = rectangle, &lt; &gt; = diamond.<br><b>C++ code</b> (compiled and tested) ‡<br><pre>#include &lt;iostream&gt;\nusing namespace std;\nint main() {\n  float height;\n  cout &lt;&lt; \"Enter height in cm: \";\n  cin &gt;&gt; height;\n  if (height &lt;= 0)\n    cout &lt;&lt; \"Error: invalid height\";\n  else if (height &gt;= 175)\n    cout &lt;&lt; \"Tall\";\n  else\n    cout &lt;&lt; \"Short\";\n  return 0;\n}</pre><br><b>Output of the test runs:</b> 180 gives Tall, 175 gives Tall, 160.5 gives Short, 0 gives Error: invalid height, −5 gives Error: invalid height.<br>The error check must come first; without it a height of 0 or less would print \"Short\". This year the course uses Python; the same logic there is if / elif / else (L10, Conditions)."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2021/2022 · Form A",
   "meta": "First term 2021/2022 · 1 hour · 20 marks · CS 101 · 2 questions · model A · Dr. Mona Lackousha",
   "note": "Transcribed word for word from a printed copy that has the solution typed under each question. The answers here are that printed solution, completed where the question needs a step. Every answer was checked again against the lectures and the course book. Term 1, 1 hour. The header is cut at the left edge of the scan; a few cut letters were completed.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks (5 + 5 as printed)",
     "items": [
      {
       "type": "written",
       "q": "1- What are the parts of CPU?",
       "ans": "(L2, CPU; Book, Ch. 1)<br>1. <b>ALU</b> (Arithmetic Logic Unit): performs arithmetic and Boolean logical operations.<br>2. <b>CU</b> (Control Unit): controls processing of instructions, controls movement of data within the CPU.<br>3. <b>Interface Unit:</b> moves instructions and data between the CPU and other hardware components.<br>4. <b>Bus:</b> bundle of wires that carry signals and power between different components.<br>Lecture 1 counts the parts as ALU, control unit and registers. If you write the four above, add the registers in one line: very fast memory inside the CPU.",
       "key": "The printed solution gives these four: ALU, CU, Interface Unit, Bus."
      },
      {
       "type": "written",
       "q": "2- Mention steps of booting process of Computer System?",
       "ans": "(L7, Starting the computer; Book, Ch. 1)<br>1. The BIOS (basic input/output system) and setup program.<br>2. The power-on-self-test (POST).<br>3. The operating system loads.<br>4. System configuration.<br>5. System utilities load.<br>6. Users authenticated.",
       "key": "The printed solution gives these six steps in this order."
      },
      {
       "type": "written",
       "q": "3- Convert the following number: (736)<sub>10</sub> = ( ____ )<sub>8</sub>",
       "ans": "Divide by 8 and read the remainders from bottom to top (L3, Decimal to octal).<pre>736 / 8 = 92  r 0\n 92 / 8 = 11  r 4\n 11 / 8 =  1  r 3\n  1 / 8 =  0  r 1</pre><b>= (1340)<sub>8</sub></b><br>Check: 1×512 + 3×64 + 4×8 + 0 = 512 + 192 + 32 = 736.",
       "key": "(1340) base 8, with the same four steps in a table: step, operation, result, remainder."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks (5 each)",
     "items": [
      {
       "type": "written",
       "q": "1- What are the factors that speed up the CPU?",
       "ans": "(L2, CPU speed; Book, Ch. 2)<br>1. <b>CPU clock:</b> higher CPU clock speed = more instructions processed per second. CPU speed is measured in megahertz (MHz) or gigahertz (GHz).<br>2. <b>Word size:</b> the amount of data that a CPU can manipulate at one time; typically 32 or 64 bits.<br>3. <b>Cache memory:</b> special group of very fast memory chips located on or close to the CPU.<br>4. <b>Bus width, bus speed and bandwidth:</b> a bus is an electronic path over which data can travel.<br>The book also counts the CPU architecture and the memory.",
       "key": "The printed solution gives these four factors, each with one line."
      },
      {
       "type": "written",
       "q": "2- Solve the following question: (1101101)<sub>2</sub> + (0111011)<sub>2</sub> = ( ____ )<sub>2</sub>",
       "ans": "Add from the right and carry (L4, Binary addition).<pre>carries 1111111\n         1101101\n       + 0111011\n       ---------\n        10101000</pre><b>= (10101000)<sub>2</sub></b><br>Check in decimal: 109 + 59 = 168, and 128 + 32 + 8 = 168.",
       "key": "(10101000) base 2."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2021/2022 · Form B",
   "meta": "First term 2021/2022 · 1 hour · 20 marks · CS 101 · 2 questions · model B · Dr. Mona Lackousha",
   "note": "The second form of the same midterm, transcribed word for word from a printed copy that has the solution typed under each question. The answers here are that printed solution, completed where the question needs a step. Every answer was checked again against the lectures and the course book. Term 1, 1 hour. The header is cut at the left edge of the scan; a few cut letters were completed.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks (5 + 5 as printed)",
     "items": [
      {
       "type": "written",
       "q": "1- What are the primary operations of computer system?",
       "ans": "(L1, What is a computer)<br>1. <b>Input:</b> which means entering data into the computer.<br>2. <b>Processing:</b> which means performing operations on the data.<br>3. <b>Output:</b> which means presenting the results.<br>4. <b>Storage:</b> which means saving data, programs or output for future use.",
       "key": "The printed solution gives these four operations."
      },
      {
       "type": "written",
       "q": "2- What are types of Computer System according to physical size and processing power?",
       "ans": "(L1, the six types; Book, Ch. 1)<br>1. Supercomputers<br>2. Mainframes<br>3. Minicomputers<br>4. Microcomputers<br>5. Mobile computers<br>6. Embedded computers",
       "key": "The printed solution gives these six types in this order."
      },
      {
       "type": "written",
       "q": "3- Convert the following number: (756)<sub>10</sub> = ( ____ )<sub>8</sub>",
       "ans": "Divide by 8 and read the remainders from bottom to top (L3, Decimal to octal).<pre>756 / 8 = 94  r 4\n 94 / 8 = 11  r 6\n 11 / 8 =  1  r 3\n  1 / 8 =  0  r 1</pre><b>= (1364)<sub>8</sub></b><br>Check: 1×512 + 3×64 + 6×8 + 4 = 512 + 192 + 48 + 4 = 756.",
       "key": "(1364) base 8, with the same four steps in a table: step, operation, result, remainder."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks (5 each)",
     "items": [
      {
       "type": "written",
       "q": "1- What is a machine cycle?",
       "ans": "The machine cycle is the series of operations involved in the execution of a single machine level instruction (L2, The machine cycle; Book, Ch. 2). Its four steps:<br>1. <b>Fetch:</b> the program instruction is fetched.<br>2. <b>Decode:</b> the instructions are decoded so the control unit, ALU, and FPU can understand them.<br>3. <b>Execute:</b> the instructions are carried out.<br>4. <b>Store:</b> the original data or the result from the ALU or FPU execution is stored either in the CPU's registers or in memory, depending on the instruction.",
       "key": "The printed solution gives the four steps; the definition line is added from the book."
      },
      {
       "type": "written",
       "q": "2- Solve the following question: (1101101)<sub>2</sub> − (1001011)<sub>2</sub> = ( ____ )<sub>2</sub>",
       "ans": "Subtract from the right and borrow where the top digit is smaller (L4, Binary subtraction).<pre>   1101101\n - 1001011\n ---------\n   0100010</pre><b>= (0100010)<sub>2</sub> = (100010)<sub>2</sub></b><br>Check in decimal: 109 − 75 = 34, and 32 + 2 = 34.",
       "key": "(0100010) base 2."
      }
     ]
    }
   ]
  }
 ]
};
