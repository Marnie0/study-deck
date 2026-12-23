// Introduction to Information Systems: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.is = {
 "id": "is",
 "name": "Introduction to Information Systems",
 "short": "Intro to IS",
 "code": "CS104",
 "by": "Dr. Mohamed Awad, Dr. Mona Samir",
 "lectures": [
  {
   "n": 1,
   "title": "Chapter 1 (part 1): Data, Information and Information Systems",
   "notes": [
    {
     "h": "The course, the marks and why we study information systems",
     "pts": [
      "The marks add up to 100: attendance and participation 5, midterm 20, lab 10, assignment 5, final 60.",
      "You study from four sources: (1) the textbook, \"Principles of Information Systems\" by Ralph Stair and George Reynolds, (2) the course presentation, (3) the class's own <b>lecture notes book</b> (2023/24, Chapters 1 to 5, built on the 2018 thirteenth edition), (4) your own notes. The slide says Sixth Edition, but later slides carry the name of the Tenth Edition: the ideas are the same.",
      "The outline has two parts. <b>Part 1, Information Systems in Perspective:</b> an introduction to information systems in organizations, then business information systems (electronic and mobile commerce and enterprise systems; information and decision support systems; knowledge management and specialized information systems; systems development). <b>Part 2, Technology:</b> hardware, software, database systems with data centers and business intelligence, and telecommunications with the Internet, intranets and extranets.",
      "Chapter numbers: the outline slide calls hardware Chapter 2, but the sheets and the exams call it Chapter 3 (software 4, databases 5, networks 6). Use the numbers of the sheets. ‡",
      "<b>Who uses information systems?</b> Sales representatives, managers and financial advisors.",
      "<b>Why learn about them?</b> They are <b>indispensable tools to help you achieve your career goals</b>. Indispensable means you cannot do without them.",
      "<b>What do businesses gain?</b> Businesses can use information systems to <b>increase revenues and reduce costs</b>."
     ]
    },
    {
     "h": "Data, information, process and knowledge",
     "pts": [
      "<b>Information</b> is one of an organization's most valuable resources, and it is often confused with the term <b>data</b>.",
      "<b>Data:</b> raw facts. The lab adds \"raw unorganized facts\", and the model answer of a midterm adds that they represent a person, place, object or event.",
      "<b>Information:</b> a collection of facts organized in such a way that they have <b>value beyond the facts themselves</b>.",
      "<b>Process:</b> a set of logically related tasks. The sheet and the exam add \"performed to achieve a defined outcome\".",
      "<b>Knowledge:</b> awareness and understanding of a set of information.",
      "<b>Example.</b> The scores 35, 42, 29, 18 are data. Processing: (35 + 42 + 29 + 18) / 4 = 124 / 4 = 31. \"The average test score is 31\" is information. A teacher who sees the average, understands that the class is weak in one topic and knows what to repeat has knowledge. ‡",
      "<b>Knowledge base</b> (lab): the collection of data, rules, procedures, and relationships that must be followed to achieve value or the proper outcome."
     ],
     "table": [
      [
       "Point",
       "Data",
       "Information",
       "Knowledge"
      ],
      [
       "Meaning",
       "Raw facts",
       "Facts organized so that they have value beyond the facts themselves",
       "Awareness and understanding of a set of information"
      ],
      [
       "Place in the process",
       "Goes in",
       "Comes out",
       "Is in the mind of the person who understands it, and guides the process ‡"
      ],
      [
       "Example",
       "35, 42, 29, 18",
       "The average score is 31",
       "Knowing what the average means and what to do about it ‡"
      ]
     ],
     "fig": [
      "is-scores"
     ],
     "figAt": {
      "is-scores": 5
     },
     "figH": {
      "is-scores": "Four scores become information"
     }
    },
    {
     "h": "Types of data (Table 1.1)",
     "pts": [
      "There are four types in the table: <b>alphanumeric, image, audio and video</b>. Learn each one with what represents it.",
      "Examples: a student name or an ID is alphanumeric data, a scanned photo is image data, a recorded call is audio data, and a security camera film is video data. ‡"
     ],
     "table": [
      [
       "Data",
       "Represented by"
      ],
      [
       "Alphanumeric data",
       "Numbers, letters, and other characters"
      ],
      [
       "Image data",
       "Graphic images and pictures"
      ],
      [
       "Audio data",
       "Sound, noise, or tones"
      ],
      [
       "Video data",
       "Moving images or pictures"
      ]
     ]
    },
    {
     "h": "From data to information (Figures 1.1 and 1.2)",
     "pts": [
      "<b>Figure 1.1: defining and organizing relationships among data creates information.</b> It shows pieces of rail track: in (a) they make one simple oval, in (b) they make two loops with a tunnel where they cross.",
      "The idea of the figure: the pieces of track are like data. One piece alone has little value; the way you arrange the pieces, and new pieces such as the tunnel, give a new result with a new value. ‡",
      "<b>Figure 1.2: the process of transforming data into information.</b> Data enters the transformation process, and information comes out.",
      "The transformation process means <b>applying knowledge by selecting, organizing, and manipulating data</b>. So turning data into information is a <b>process</b>."
     ],
     "code": "  Data\n   |\n   v\n  Transformation process\n  (applying knowledge by\n   selecting, organizing, and\n   manipulating data)\n   |\n   v\n  Information",
     "fig": [
      "is-track"
     ],
     "figAt": {
      "is-track": 1
     },
     "figH": {
      "is-track": "Figure 1.1: same pieces, new value"
     }
    },
    {
     "h": "Characteristics of valuable information (Table 1.2) and the value of information",
     "pts": [
      "If an organization's information is <b>not accurate or complete</b>, people can make <b>poor decisions</b>, costing thousands, or even millions, of dollars.",
      "Depending on the type of data you need, <b>some characteristics become more important than others</b>. For accounting data about company assets (cash, inventory, equipment) the critical two are <b>accuracy and completeness</b>.",
      "There are <b>11 characteristics</b>: accessible, accurate, complete, economical, flexible, relevant, reliable, secure, simple, timely, verifiable. \"Complex\" is not one of them; it is the opposite of simple. The summary slide at the end of the chapter gives the same 11 as one sentence: \"To be valuable, information must be: accurate, complete, <b>economical to produce</b>, flexible, reliable, relevant, <b>simple to understand</b>, timely, verifiable, accessible, and secure\".",
      "<b>GIGO</b> = garbage in, garbage out: inaccurate data goes into the transformation process, so inaccurate information comes out.",
      "<b>Information overload:</b> a decision maker has too much information and is unable to determine what is really important. This is why information should be simple.",
      "<b>Pairs that students mix up.</b> Accurate = has no errors; complete = nothing important is missing. Accessible = authorized users can reach it; secure = unauthorized users cannot. Reliable = the source or the collection method can be trusted; verifiable = you can check it yourself.",
      "The value of information is <b>directly linked to how it helps decision makers achieve their organization's goals</b>.",
      "Valuable information can help people and their organizations perform tasks <b>more efficiently and effectively</b>.",
      "Efficient = the task takes less time, money or effort. Effective = the task reaches the right goal. ‡"
     ],
     "table": [
      [
       "Characteristic",
       "Definition"
      ],
      [
       "Accessible",
       "Information should be easily accessible by authorized users so they can obtain it in the right format and at the right time to meet their needs."
      ],
      [
       "Accurate",
       "Accurate information is error free. In some cases, inaccurate information is generated because inaccurate data is fed into the transformation process. (This is commonly called garbage in, garbage out [GIGO].)"
      ],
      [
       "Complete",
       "Complete information contains all the important facts. For example, an investment report that does not include all important costs is not complete."
      ],
      [
       "Economical",
       "Information should also be relatively economical to produce. Decision makers must always balance the value of information with the cost of producing it."
      ],
      [
       "Flexible",
       "Flexible information can be used for a variety of purposes. For example, information on how much inventory is on hand for a particular part can be used by a sales representative in closing a sale, by a production manager to determine whether more inventory is needed, and by a financial executive to determine the total value the company has invested in inventory."
      ],
      [
       "Relevant",
       "Relevant information is important to the decision maker. Information showing that lumber prices might drop might not be relevant to a computer chip manufacturer."
      ],
      [
       "Reliable",
       "Reliable information can be trusted by users. In many cases, the reliability of the information depends on the reliability of the data-collection method. In other instances, reliability depends on the source of the information. A rumor from an unknown source that oil prices might go up might not be reliable."
      ],
      [
       "Secure",
       "Information should be secure from access by unauthorized users."
      ],
      [
       "Simple",
       "Information should be simple, not overly complex. Sophisticated and detailed information might not be needed. In fact, too much information can cause information overload, whereby a decision maker has too much information and is unable to determine what is really important."
      ],
      [
       "Timely",
       "Timely information is delivered when it is needed. Knowing last week's weather conditions will not help when trying to decide what coat to wear today."
      ],
      [
       "Verifiable",
       "Information should be verifiable. This means that you can check it to make sure it is correct, perhaps by checking many sources for the same information."
      ]
     ],
     "fig": [
      "is-report",
      "is-gigo"
     ],
     "figAt": {
      "is-report": 2,
      "is-gigo": 3
     },
     "figH": {
      "is-report": "One report, 11 characteristics: spoil it",
      "is-gigo": "Garbage in, garbage out"
     }
    },
    {
     "h": "What is an information system?",
     "pts": [
      "<b>System</b> (lab): a set of elements or components that <b>interact to accomplish goals</b>.",
      "<b>Information system (IS):</b> a set of interrelated components that collect, manipulate, and disseminate data and information, and provide feedback to meet an objective.",
      "The second slide gives the same definition as a list. An IS is a set of interrelated elements that: (1) <b>collect</b> (input), (2) <b>manipulate</b> (process), (3) <b>store</b>, (4) <b>disseminate</b> (output) data and information, (5) provide a <b>corrective reaction</b> (feedback mechanism) to meet an objective.",
      "The first definition does not mention storing, but the second one and the lab do. Write all <b>five activities</b> in the exam.",
      "<b>Examples from the slide:</b> ATMs, airline reservation systems, course reservation systems.",
      "<b>The lab has two more wordings.</b> One says the feedback mechanism is there \"to monitor performance\". The other says: an organized combination of people, hardware, software, communications networks, and data resources that collects data, transforms it, and disseminates information."
     ]
    },
    {
     "h": "Input, processing, storage, output and feedback (Figure 1.5)",
     "pts": [
      "<b>Input:</b> the activity of gathering and capturing raw data.",
      "<b>Processing:</b> converting data into useful outputs.",
      "<b>Storage:</b> keeping data in an organized manner (fields, records, files, databases) so that it can be used later.",
      "<b>Output:</b> production of useful information, usually in the form of documents and reports.",
      "<b>Feedback:</b> information from the system that is used to <b>make changes to input or processing activities</b>.",
      "<b>Figure 1.5, the components of an information system:</b> three boxes, Input, Processing, Output, with an arrow from each box to the next. The feedback arrow leaves Output and goes back to <b>both Input and Processing</b>. Its caption: \"Feedback is critical to the successful operation of a system.\"",
      "The slide figure has no storage box. When the question asks for five activities, add Storage under Processing, as in the drawing here. ‡",
      "<b>Example of feedback:</b> a factory system alerts the manager when productivity decreases, so the manager takes corrective action."
     ],
     "code": "  +---------- Feedback ---------+\n  |             |               |\n  v             v               |\nInput --> Processing --> Output +\n                ^\n                |\n                v\n             Storage",
     "fig": [
      "is-fig15"
     ],
     "figAt": {
      "is-fig15": 6
     },
     "figH": {
      "is-fig15": "Draw Figure 1.5 box by box"
     }
    },
    {
     "h": "Worked example: the five activities in an electronics company",
     "pts": [
      "The exam asks: a company sells computers and electronic devices, show how the five activities are done, and draw the diagram. Write the definition of an IS, then the five steps with one example each, then the drawing of Figure 1.5.",
      "<b>1. Input:</b> a customer buys 2 laptops at 20,000 pounds each. The salesperson enters the product code, the quantity, the price and the customer's details.",
      "<b>2. Processing:</b> the system calculates 2 × 20,000 = 40,000, takes off a 10% discount (4,000), so the customer pays 36,000 pounds. It also subtracts 2 from the stock: 15 - 2 = 13.",
      "<b>3. Storage:</b> the sale, the payment and the new stock quantity (13) are saved in the databases.",
      "<b>4. Output:</b> the customer gets a receipt, and the manager gets the sales and inventory reports.",
      "<b>5. Feedback:</b> the report shows that laptop sales fell by 20%, or that the stock is below the minimum, so the manager changes the price or orders new stock. This changes the next input and processing."
     ],
     "fig": [
      "is-shop"
     ],
     "figAt": {
      "is-shop": 5
     },
     "figH": {
      "is-shop": "The laptop shop with numbers you can move"
     }
    },
    {
     "h": "Information system activities in detail (lab)",
     "pts": [
      "The lab lists three activities: (1) input of data resources, (2) process data into information, (3) output of information. It then explains storage and control on the slide of output.",
      "<b>Input:</b> data entry, editing, machine readable data, source documents and the user interface.",
      "<b>Source document:</b> a formal record of a transaction. Example: a signed sales order form. ‡",
      "<b>User interface:</b> how users interact with the information system: optical scanning, menus, prompts, fill in the blanks.",
      "<b>Processing verbs:</b> calculate, compare, sort, classify, summarize.",
      "The quality of the data must be maintained by a <b>continual process of correcting and updating</b> activities.",
      "<b>Output:</b> transmit information to users by display, paper or audio.",
      "<b>Storage of data:</b> data are retained in an organized manner: fields, records, files, databases.",
      "<b>Control of system performance:</b> feedback must be monitored and evaluated to determine if the information system is meeting <b>established performance standards</b>."
     ]
    },
    {
     "h": "Manual and computerized information systems",
     "pts": [
      "An information system can be <b>manual or computerized</b>. So a computer is not a condition for being an IS.",
      "<b>Manual example:</b> investment analysts manually draw charts and trend lines to assist them in making investment decisions.",
      "<b>Computerized example:</b> computerized information systems follow stock indexes and markets and suggest when large blocks of stocks should be purchased or sold."
     ]
    },
    {
     "h": "Computer-based information systems (CBIS): the six components",
     "pts": [
      "<b>CBIS:</b> a single set of <b>hardware, software, databases, telecommunications, people, and procedures</b> that are configured to collect, manipulate, store, and process data into information.",
      "<b>Technology infrastructure:</b> includes all the hardware, software, databases, telecommunications, people, and procedures configured to collect, manipulate, store, and process data into information.",
      "<b>Figure 1.4</b> draws the six components as pieces of one jigsaw puzzle: if one piece is missing, the system is not complete.",
      "<b>People</b> are the most important element in most computer-based information systems.",
      "<b>Procedures</b> include strategies, policies, methods, and rules for using the CBIS. A newer class slide adds that using a CBIS involves setting and following many procedures, including those for the <b>operation, maintenance, and security</b> of the system.",
      "Common mistake: forgetting procedures and writing five components only. Count six."
     ],
     "table": [
      [
       "Component",
       "Definition from the slides"
      ],
      [
       "Hardware",
       "Consists of computer equipment used to perform input, processing, and output activities"
      ],
      [
       "Software",
       "Consists of the computer programs that govern the operation of the computer"
      ],
      [
       "Database",
       "Organized collection of facts and information, typically consisting of two or more related data files"
      ],
      [
       "Telecommunications",
       "The electronic transmission of signals for communications"
      ],
      [
       "People",
       "The most important element in most computer-based information systems"
      ],
      [
       "Procedures",
       "Include strategies, policies, methods, and rules for using the CBIS"
      ]
     ],
     "fig": [
      "is-puzzle"
     ],
     "figAt": {
      "is-puzzle": 2
     },
     "figH": {
      "is-puzzle": "Figure 1.4: six pieces of one puzzle"
     }
    },
    {
     "h": "Networks, Internet, intranet and extranet",
     "pts": [
      "<b>Networks</b> connect computers and equipment to enable electronic communication.",
      "<b>Internet:</b> the world's largest computer network, consisting of thousands of interconnected networks, all freely exchanging information.",
      "<b>Intranet:</b> an <b>internal</b> network that allows people <b>within</b> an organization to exchange information and work on projects.",
      "<b>Extranet:</b> a network that allows <b>selected outsiders</b>, such as business partners and customers, to access <b>authorized resources</b> of a company's <b>intranet</b>. The exams add \"based on Web technologies\".",
      "<b>How they are used.</b> Intranet: internal news, shared files, forms, teamwork on a project. Extranet: a supplier checks the stock level, a customer follows an order. ‡",
      "<b>Exam trap:</b> a True/False item swapped the two words. \"Selected outsiders\" always means extranet."
     ],
     "table": [
      [
       "Point",
       "Internet",
       "Intranet",
       "Extranet"
      ],
      [
       "Who uses it",
       "Everyone",
       "People within the organization",
       "Selected outsiders, such as business partners and customers"
      ],
      [
       "What they reach",
       "Information exchanged freely",
       "The internal information and projects of the organization",
       "Only the authorized resources of the intranet"
      ]
     ],
     "fig": [
      "is-nets"
     ],
     "figAt": {
      "is-nets": 3
     },
     "figH": {
      "is-nets": "Who can reach what?"
     }
    },
    {
     "h": "Three fundamental types: personal, group, enterprise IS",
     "pts": [
      "This comes from a newer class slide than the lecture file. Information systems can be divided into <b>three types</b>.",
      "<b>Personal IS:</b> includes information systems that improve the <b>productivity of individual users</b>.",
      "<b>Group IS:</b> includes information systems that improve communications and support <b>collaboration among members of a workgroup</b>.",
      "<b>Enterprise IS:</b> includes information systems that organizations use to define <b>structured interactions</b> among their own employees and/or external customers, suppliers, government agencies, etc.",
      "Quick test: one person = personal; one team = group; the whole organization and the outside parties it deals with = enterprise.",
      "<b>Organizational complements</b> are what the organization must have beside the technology to get the benefit: <b>well-trained workers, better teamwork, redesigned processes, new decision rights</b>. A personal IS gives partial benefits without them, a group IS needs at least some of them when it starts, and an enterprise IS needs <b>all of them</b> in place (lecture notes book 2023/24)."
     ],
     "table": [
      [
       "Type",
       "Examples",
       "Main benefit"
      ],
      [
       "Personal IS",
       "Word processing, spreadsheet, presentation software",
       "Improved productivity"
      ],
      [
       "Group IS",
       "Email, instant messaging, Web conferencing, project management software",
       "Increased collaboration"
      ],
      [
       "Enterprise IS",
       "Transaction processing, enterprise and interorganizational systems",
       "Standardization and the ability to monitor work"
      ]
     ],
     "fig": [
      "is-types"
     ],
     "figAt": {
      "is-types": 3
     },
     "figH": {
      "is-types": "One person, one team, the whole organization"
     }
    },
    {
     "h": "IS versus IT, and the extra terms of Sheet 1",
     "pts": [
      "The lecture slides do not cover these questions. The class's lecture notes book (2023/24) explains big data, cloud computing, IoT and IoE; only the parts marked ‡ come from general knowledge of the field.",
      "<b>IS</b> is the whole system: technology plus <b>people and procedures</b>, working to meet an objective. <b>IT</b> is the technology part: hardware, software, databases and networks used to store, process and move data. ‡",
      "IS can be manual or computerized; IT always means technology such as computers and networks. Example: the servers and the network of a university are IT; the course registration system with its students, employees, rules and reports is an IS. ‡",
      "<b>Big data:</b> data collections <b>so enormous</b> (petabytes, terabytes or larger) <b>and complex</b> (from sensor data to social media data) that traditional data management software, hardware and analysis processes are <b>incapable of dealing with them</b>. Its three characteristics: <b>volume, velocity, variety</b>.",
      "<b>Cloud computing</b> (hardware lecture): uses a giant cluster of computers, that serves as a host, to run applications that require high-performance computing. In simple words: you use computing and storage over the Internet from a provider, such as saving files on Google Drive.",
      "<b>Public cloud computing</b> (lecture notes book 2023/24): a service provider organization <b>owns and manages</b> the hardware, software, networking and storage devices, and the cloud user organizations, called <b>tenants</b>, access slices of the shared resources <b>via the Internet</b>. It suits an organization whose computing needs vary greatly.",
      "<b>Internet of Things (IoT):</b> a network of <b>physical objects or things</b> embedded with sensors, processors, software and network connectivity, so they can exchange data with the manufacturer, device operators and other connected devices. <b>Internet of Everything (IoE):</b> wider; it covers not only <b>machine-to-machine</b> but also <b>people-to-people and people-to-machine</b> connections. So IoT is a part of IoE.",
      "<b>Computer security</b> (sheet question): cyberterrorism is a growing concern, information systems give cybercriminals a new and profitable venue, security must be balanced against other business needs, and <b>educating end users is a key part</b> of any security program.",
      "The lab overview also defines MIS, DSS, artificial intelligence, expert systems and virtual reality. They are the subject of Lecture 2."
     ]
    }
   ],
   "cards": [
    [
     "Data",
     "Raw facts."
    ],
    [
     "Information",
     "A collection of facts organized in such a way that they have value beyond the facts themselves."
    ],
    [
     "Process",
     "A set of logically related tasks (performed to achieve a defined outcome)."
    ],
    [
     "Knowledge",
     "Awareness and understanding of a set of information."
    ],
    [
     "The four types of data (Table 1.1)",
     "Alphanumeric (numbers, letters, and other characters); image (graphic images and pictures); audio (sound, noise, or tones); video (moving images or pictures)."
    ],
    [
     "Transformation process (Figure 1.2)",
     "Applying knowledge by selecting, organizing, and manipulating data, so that data becomes information."
    ],
    [
     "The 11 characteristics of valuable information",
     "Accessible, accurate, complete, economical, flexible, relevant, reliable, secure, simple, timely, verifiable."
    ],
    [
     "GIGO",
     "Garbage in, garbage out: inaccurate data fed into the transformation process gives inaccurate information."
    ],
    [
     "Information overload",
     "A decision maker has too much information and is unable to determine what is really important."
    ],
    [
     "What is the value of information linked to?",
     "It is directly linked to how it helps decision makers achieve their organization's goals."
    ],
    [
     "Information system (IS)",
     "A set of interrelated components that collect, manipulate, store and disseminate data and information, and provide a feedback mechanism to meet an objective."
    ],
    [
     "Input and processing",
     "Input: the activity of gathering and capturing raw data. Processing: converting data into useful outputs."
    ],
    [
     "Output",
     "Production of useful information, usually in the form of documents and reports."
    ],
    [
     "Feedback",
     "Information from the system that is used to make changes to input or processing activities."
    ],
    [
     "CBIS",
     "A single set of hardware, software, databases, telecommunications, people, and procedures that are configured to collect, manipulate, store, and process data into information."
    ],
    [
     "Hardware, software, database",
     "Hardware: computer equipment used to perform input, processing, and output activities. Software: the computer programs that govern the operation of the computer. Database: an organized collection of facts and information, typically consisting of two or more related data files."
    ],
    [
     "People and procedures in a CBIS",
     "People: the most important element in most computer-based information systems. Procedures: strategies, policies, methods, and rules for using the CBIS."
    ],
    [
     "Telecommunications and networks",
     "Telecommunications: the electronic transmission of signals for communications. Networks: connect computers and equipment to enable electronic communication."
    ],
    [
     "Internet",
     "The world's largest computer network, consisting of thousands of interconnected networks, all freely exchanging information."
    ],
    [
     "Intranet versus extranet",
     "Intranet: internal network that allows people within an organization to exchange information and work on projects. Extranet: network that allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet."
    ],
    [
     "Three fundamental types of IS",
     "Personal IS: improves the productivity of individual users. Group IS: improves communications and supports collaboration in a workgroup. Enterprise IS: defines structured interactions among employees and/or external customers, suppliers, government agencies."
    ],
    [
     "Processing verbs and source document (lab)",
     "Processing: calculate, compare, sort, classify, summarize. Source document: formal record of a transaction."
    ]
   ],
   "qa": [
    [
     "How is data different from information? How is information different from knowledge?",
     "Data is raw facts. Information is a collection of facts organized in such a way that they have value beyond the facts themselves. The difference: data goes into a process (selecting, organizing and manipulating), and information comes out of it with added value.\nKnowledge is the awareness and understanding of a set of information. The difference: information is the organized facts; knowledge is what a person understands from them and can use.\nExample: 35, 42, 29, 18 are data. \"The average score is 31\" is information. Understanding that the class is weak and knowing what to explain again is knowledge ‡.",
     "Sheet 1"
    ],
    [
     "Identify and briefly define six characteristics that describe the quality of data.",
     "Any six of the 11 in Table 1.2 are right. A good choice:\n1. Accurate: it is error free.\n2. Complete: it contains all the important facts.\n3. Relevant: it is important to the decision maker.\n4. Reliable: it can be trusted by users; this depends on the data-collection method or on the source.\n5. Timely: it is delivered when it is needed.\n6. Secure: it is protected from access by unauthorized users.\nThe others are accessible, economical, flexible, simple and verifiable.\nNote: the students' solution file lists consistency, validity and uniqueness. These words are not in the lecture table, so answer from the table.",
     "Sheet 1"
    ],
    [
     "What is an information system? What is the role of feedback in a system?",
     "An information system (IS) is a set of interrelated elements that collect (input), manipulate (process), store, and disseminate (output) data and information, and provide a corrective reaction (feedback mechanism) to meet an objective. Examples: ATMs, airline reservation systems, course reservation systems.\nFeedback is information from the system that is used to make changes to input or processing activities. Its role is to find errors and problems and correct them, so the system keeps meeting its objective. It is critical to the successful operation of a system.\nExample: a factory system alerts the manager when productivity decreases, so that the manager takes corrective action.\nDraw Figure 1.5: Input, Processing, Output, with the feedback arrow from Output back to Input and Processing.",
     "Sheet 1"
    ],
    [
     "What is the difference between Information System (IS) and Information Technology (IT)?",
     "Information system: a set of interrelated components that collect, manipulate, store and disseminate data and information, and provide feedback to meet an objective. A computer-based IS has hardware, software, databases, telecommunications, people and procedures.\nInformation technology: the technology itself, that is the hardware, software, databases and networks used to store, process and move data ‡.\nDifferences:\n1. Scope: IT is a part of the IS; the IS adds people and procedures ‡.\n2. Focus: IS is about using information to reach the goals of the organization; IT is about building, running and maintaining the tools ‡.\n3. An IS can be manual or computerized; IT always means technology ‡.\nExample: the servers and network of a university are IT; the course registration system with its students, employees, rules and reports is an IS ‡.",
     "Sheet 1"
    ],
    [
     "Identify the six basic components of any computer-based information system.",
     "1. Hardware: computer equipment used to perform input, processing, and output activities.\n2. Software: the computer programs that govern the operation of the computer.\n3. Databases: an organized collection of facts and information, typically consisting of two or more related data files.\n4. Telecommunications, networks and the Internet: the electronic transmission of signals for communications; networks connect computers and equipment to enable electronic communication.\n5. People: the most important element in most computer-based information systems.\n6. Procedures: strategies, policies, methods, and rules for using the CBIS.\nNote: the students' solution file lists only five and forgets procedures.",
     "Sheet 1"
    ],
    [
     "Compare between intranet and extranet and how they are used.",
     "Intranet: an internal network that allows people within an organization to exchange information and work on projects.\nExtranet: a network that allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.\nUsers: intranet, people within the organization; extranet, selected outsiders.\nWhat they reach: intranet, internal information and projects; extranet, only the authorized resources.\nUse: on the intranet employees share files, news and project work; on the extranet a supplier checks the stock level or a customer follows an order ‡.\nBoth are based on Web technologies.",
     "Sheet 1"
    ],
    [
     "Define the term \"big data.\"",
     "Big data is a term for data collections that are so large and complex that traditional data management software, hardware, and analysis processes cannot deal with them. It is often described by three features: volume (huge amount), velocity (it arrives fast) and variety (text, images, audio, video). Example: the posts, photos and clicks of a social network in one day.",
     "Sheet 1 (extra question)"
    ],
    [
     "What is cloud computing?",
     "The hardware lecture says that cloud computing uses a giant cluster of computers, that serves as a host, to run applications that require high-performance computing; it supports a wider variety of applications than grid computing; and it pools computing resources so they can be managed primarily by software rather than people.\nIn simple words, computing power, storage and programs are provided over the Internet, so the user does not need to own them. Example: storing files online on Google Drive.",
     "Sheet 1 (extra question)"
    ],
    [
     "How is the Internet of Everything different from the Internet of Things?",
     "The Internet of Things (IoT) is a network of physical objects embedded with sensors, processors, software and network connectivity, so they can exchange data with other connected devices. It connects machines with machines.\nThe Internet of Everything (IoE) is wider: it covers not only machine-to-machine but also people-to-people and people-to-machine connections.\nSo the IoT is one part of the IoE. Example: a smart watch that sends the heart rate to a server is IoT; the watch, the patient and the nurse connected together are IoE.",
     "Sheet 1 (extra question)"
    ],
    [
     "Show how input, processing, storage, output and feedback are represented in a company that sells computers and electronic devices. Draw a diagram.",
     "Input: the salesperson enters the product code, the quantity, the price and the customer's details for a sale of 2 laptops.\nProcessing: the system calculates 2 x 20,000 = 40,000 pounds, takes off the discount, and subtracts 2 from the stock.\nStorage: the sale, the payment and the new stock quantity are saved in the databases.\nOutput: a receipt for the customer, and sales and inventory reports for the manager.\nFeedback: the report shows that laptop sales fell by 20%, or that the stock is below the minimum, so the manager changes the price or orders new stock.\nDiagram: Input -> Processing -> Output, Storage connected to Processing, and a feedback arrow from Output back to Input and to Processing.",
     "Midterm 2026/27 · Form A"
    ]
   ],
   "quiz": [
    {
     "q": "Turning data into information is a ________, or a set of logically related tasks performed to achieve a defined outcome.",
     "o": [
      [
       "process",
       "Correct. A process is defined as a set of logically related tasks, and changing data into information is one."
      ],
      [
       "feedback",
       "Feedback is information from the system used to change input or processing; it is not the set of tasks itself."
      ],
      [
       "database",
       "A database is an organized collection of facts; it stores data but does not name a set of tasks."
      ],
      [
       "knowledge",
       "Knowledge is awareness and understanding of information; it guides the work but is not a set of tasks."
      ]
     ],
     "a": 0,
     "src": "Sheet 1"
    },
    {
     "q": "Technology infrastructure includes all the hardware, software, ________, networks, people, and procedures that are configured to collect, manipulate, store, and process data into information.",
     "o": [
      [
       "customers",
       "Customers may use the system, but they are not one of the listed parts of the infrastructure."
      ],
      [
       "feedback",
       "Feedback is an activity of an information system, not one of its six components."
      ],
      [
       "databases",
       "Correct. The six parts are hardware, software, databases, telecommunications (networks), people and procedures."
      ],
      [
       "documents",
       "Documents and reports are forms of output; they are produced by the system and are not part of the infrastructure list."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "________ is a collection of raw facts organized and processed so that it has additional value beyond the value of the individual facts.",
     "o": [
      [
       "Data",
       "Data is the raw facts themselves, before anything is organized; it is what goes into the process."
      ],
      [
       "Information",
       "Correct. Information is a collection of facts organized in such a way that they have value beyond the facts themselves."
      ],
      [
       "Knowledge",
       "Knowledge is the awareness and understanding of a set of information; it is in the mind of a person, not a collection of facts."
      ],
      [
       "Expertise",
       "Expertise is the skill of a person in a field; the lecture does not define it as organized facts."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model A · Sheet 1"
    },
    {
     "q": "Two quality characteristics that are critical for data used in accounting for the management of company assets, such as cash, inventory, and equipment are:",
     "o": [
      [
       "flexibility and accuracy",
       "Accuracy is right, but flexibility means use for many purposes, and it does not make the asset accounts correct."
      ],
      [
       "security and relevancy",
       "Both are useful characteristics, but accounts that are secure and relevant can still have wrong or missing amounts."
      ],
      [
       "accuracy and completeness",
       "Correct. The amounts must be error free and nothing important may be missing, or people make poor and costly decisions."
      ],
      [
       "relevancy and economical",
       "Being important to the decision maker and cheap to produce does not make sure that the cash and inventory figures are right."
      ]
     ],
     "a": 2,
     "src": "Midterm 2022/23 Model B · Sheet 1"
    },
    {
     "q": "Which of the following statements about computer security is not true?",
     "o": [
      [
       "Cyberterrorism is an increasing concern for organizations and countries around the globe.",
       "This statement is true: attacks on systems worry both companies and governments, so it is not the one to choose."
      ],
      [
       "Information systems provide a new and highly profitable venue for cybercriminals.",
       "This statement is true: criminals can make money by attacking systems, so it is not the one to choose."
      ],
      [
       "The need for computer security must be balanced against other business needs.",
       "This statement is true: security has a cost and can slow work, so it is balanced with other needs."
      ],
      [
       "Educating end users about the risks involved and the actions they must take to prevent a security incident is a not key part of any security program.",
       "Correct. This is the false statement: educating end users is a key part of any security program, and the word \"not\" spoils it."
      ]
     ],
     "a": 3,
     "src": "Sheet 1"
    },
    {
     "q": "In Figure 1.5, the feedback arrow leaves the output and goes back to:",
     "o": [
      [
       "the storage only",
       "The slide figure has no storage box at all, so the arrow cannot end there."
      ],
      [
       "the input and the processing",
       "Correct. Feedback is used to make changes to input or processing activities, and the figure draws an arrow to each."
      ],
      [
       "the input only",
       "The figure has a second arrow going down to processing, so input alone is half of the answer."
      ],
      [
       "the processing only",
       "The figure also takes the arrow back to input, for example to correct wrong data that was entered."
      ]
     ],
     "a": 1
    },
    {
     "q": "An investment report leaves out some of the important costs. Which characteristic of valuable information is missing?",
     "o": [
      [
       "Secure",
       "Secure is about keeping unauthorized users away; nothing in the case says that a stranger read the report."
      ],
      [
       "Accessible",
       "Accessible means authorized users can obtain it easily; here the report was obtained, but parts are absent."
      ],
      [
       "Economical",
       "Economical is about the cost of producing the information, not about the costs written inside the report."
      ],
      [
       "Complete",
       "Correct. Complete information contains all the important facts, and this is the example of Table 1.2."
      ]
     ],
     "a": 3
    },
    {
     "q": "A manager receives 200 pages of details and cannot tell what is really important. This problem is called:",
     "o": [
      [
       "garbage in, garbage out",
       "That is wrong data giving wrong information; here the details may all be right, there are simply too many."
      ],
      [
       "information overload",
       "Correct. Too much information makes the decision maker unable to determine what is really important."
      ],
      [
       "data entry",
       "Data entry is an input activity in which data is put into the system; it is not a problem of the reader."
      ],
      [
       "systems control",
       "Control means monitoring and evaluating feedback against performance standards, which is not the case here."
      ]
     ],
     "a": 1
    },
    {
     "q": "A bank records its phone calls with customers. According to Table 1.1, these recordings are:",
     "o": [
      [
       "alphanumeric data",
       "Alphanumeric data is numbers, letters and other characters; a written copy of the call would be that type."
      ],
      [
       "image data",
       "Image data is graphic images and pictures; a sound recording has no picture in it."
      ],
      [
       "audio data",
       "Correct. Audio data is represented by sound, noise, or tones, and a recorded call is sound."
      ],
      [
       "video data",
       "Video data is moving images or pictures; a phone call recording has sound only."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which element is the most important in most computer-based information systems?",
     "o": [
      [
       "People",
       "Correct. The slide says that people are the most important element in most computer-based information systems."
      ],
      [
       "Hardware",
       "Hardware performs input, processing and output, but it does nothing useful unless people run and use it."
      ],
      [
       "Software",
       "Software governs the operation of the computer, but the slides do not call it the most important element."
      ],
      [
       "Databases",
       "Databases hold the facts and information; they are one of the six parts, but not the one named as most important."
      ]
     ],
     "a": 0
    },
    {
     "q": "An information system must use a computer; otherwise it is not an information system.",
     "o": [
      [
       "True",
       "An information system can be manual: investment analysts who draw charts and trend lines by hand are the slide example."
      ],
      [
       "False",
       "Correct. The slide says an information system can be manual or computerized, so a computer is not a condition."
      ]
     ],
     "a": 1
    },
    {
     "q": "A college writes the rules for who may change a grade and how to do it. In its CBIS, these rules belong to:",
     "o": [
      [
       "software",
       "Software is the programs that govern the computer; a program may apply the rules, but the rules are not a program."
      ],
      [
       "procedures",
       "Correct. Procedures are the strategies, policies, methods, and rules for using the CBIS."
      ],
      [
       "telecommunications",
       "Telecommunications is the electronic transmission of signals; it carries data and sets no rules for people."
      ],
      [
       "feedback",
       "Feedback is information that returns to change input or processing; it is an activity, not a component."
      ]
     ],
     "a": 1
    },
    {
     "q": "A payroll system multiplies 40 working hours by 50 pounds an hour and gets 2,000 pounds. This multiplication is:",
     "o": [
      [
       "input",
       "Input was the gathering of the two raw numbers, 40 and 50, before any calculation."
      ],
      [
       "output",
       "Output is showing the result to the user, for example on a printed pay slip, after the calculation."
      ],
      [
       "processing",
       "Correct. Processing converts data into useful outputs, and \"calculate\" is the first processing verb in the lab."
      ],
      [
       "feedback",
       "Feedback would be a report that shows an error in the hours, so that the hours are corrected."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the lab slides, a \"formal record of a transaction\" is called:",
     "o": [
      [
       "a source document",
       "Correct. The lab lists source documents under input and defines them as a formal record of a transaction."
      ],
      [
       "a user interface",
       "The user interface is how users interact with the information system, such as menus, prompts and optical scanning."
      ],
      [
       "a knowledge base",
       "A knowledge base is a collection of data, rules, procedures and relationships that must be followed for the proper outcome."
      ],
      [
       "a data file",
       "A file is a level of organized storage that holds many records; it is not the formal paper of one transaction."
      ]
     ],
     "a": 0
    },
    {
     "q": "Six colleagues use a shared calendar and chat tool to work together on one project. This is best described as:",
     "o": [
      [
       "a personal IS",
       "A personal IS improves the productivity of one individual user; here the benefit is in working together."
      ],
      [
       "an enterprise IS",
       "An enterprise IS defines structured interactions across the organization and with outside parties, not in one small team."
      ],
      [
       "a manual IS",
       "A calendar and chat tool is software on computers or phones, so the system is not manual."
      ],
      [
       "a group IS",
       "Correct. A group IS improves communications and supports collaboration among members of a workgroup."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which network consists of thousands of interconnected networks, all freely exchanging information?",
     "o": [
      [
       "An intranet",
       "An intranet is one internal network for people within an organization, so it is closed to the outside."
      ],
      [
       "An extranet",
       "An extranet gives selected outsiders access to authorized resources only, so the exchange is not free for all."
      ],
      [
       "A group IS",
       "A group IS is a type of information system for a workgroup; it is not a worldwide network of networks."
      ],
      [
       "The Internet",
       "Correct. The Internet is the world's largest computer network and this is its definition on the slide."
      ]
     ],
     "a": 3
    },
    {
     "q": "The value of information is directly linked to how it helps decision makers achieve their organization's goals.",
     "o": [
      [
       "True",
       "Correct. This is the sentence of the slide \"The Value of Information\", and the lab repeats it."
      ],
      [
       "False",
       "It would be false only if value came from the amount or the cost of the information, and the slides do not say that."
      ]
     ],
     "a": 0
    },
    {
     "q": "For someone who is choosing a coat to wear today, last week's weather report is a good example of timely information.",
     "o": [
      [
       "True",
       "Timely means delivered when it is needed; an old report arrives too late to help with the decision of today."
      ],
      [
       "False",
       "Correct. Table 1.2 uses this very case to show information that is not timely, because it does not help today."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the main purpose of an Information System?",
     "o": [
      [
       "to manufacture computer hardware",
       "Manufacturing hardware is the work of a factory; an IS uses hardware as one of its components."
      ],
      [
       "To provide electricity to computers",
       "Electricity is a utility that any device needs; it is not an activity of an information system."
      ],
      [
       "to collect, process, store, and distribute information",
       "Correct. An information system collects, manipulates, stores and disseminates data and information, with feedback, to meet an objective (L1, What is an Information System?)."
      ],
      [
       "to replace all employees",
       "People are the most important element of a CBIS, so the purpose is to help employees, not to replace all of them."
      ]
     ],
     "a": 2,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "The main purpose of an information system is to:",
     "o": [
      [
       "store and retrieve data only",
       "Storage is only one of the activities; the word 'only' leaves out input, processing, output and feedback."
      ],
      [
       "eliminate human decision-making",
       "An IS supports decision makers with information; the decision itself stays with people."
      ],
      [
       "process data into useful information",
       "Correct. Processing is converting data into useful outputs, and an IS exists to turn data into information that helps people reach the goals of the organization (L1)."
      ],
      [
       "produce software programs",
       "Producing programs is software development; software is only a component of the IS."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which of the following is <i>not</i> a characteristic of good information?",
     "o": [
      [
       "accuracy",
       "Accurate (error free) is in the table of characteristics of valuable information."
      ],
      [
       "relevance",
       "Relevant (important to the decision maker) is in the table of characteristics."
      ],
      [
       "timeliness",
       "Timely (delivered when it is needed) is in the table of characteristics."
      ],
      [
       "complexity",
       "Correct. Valuable information must be simple, not overly complex; too much detail causes information overload (L1, Table 1.2, Characteristics of Valuable Information). So complexity is not a good characteristic."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which of the following is an example of information rather than data?",
     "o": [
      [
       "“average test score is 31”",
       "Correct. An average is the result of processing raw scores, so it has value beyond the facts themselves (L1). Check: (35 + 42 + 29 + 18) / 4 = 31."
      ],
      [
       "“35, 42, 29, 18”",
       "These are raw scores with no processing; they are the data from which the average is calculated."
      ],
      [
       "“student id: 25462”",
       "An ID number is a single raw fact that identifies a student; nothing has been organized or processed."
      ],
      [
       "“Invoice #1775”",
       "An invoice number is a raw fact, only a label for a document."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Data are raw facts that describe the characteristics of an event or object.",
     "o": [
      [
       "True",
       "Correct. Data is raw facts (L1); the model answer of the 2022/2023 midterm adds that it represents a person, place, object or event."
      ],
      [
       "False",
       "It would be false only if the sentence said organized facts with added value, which is information."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The database stores the data used by an information system.",
     "o": [
      [
       "True",
       "Correct. The database is the organized collection of facts and information of the CBIS (L1, Computer-Based Information Systems), so it is where the data of the system is stored."
      ],
      [
       "False",
       "Databases are one of the six components of a CBIS, and storing its data is exactly their role."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "An intranet is a network based on web technologies that allows selected outsider such as business partners and customers to access authorized resources of company s’ extranet.",
     "o": [
      [
       "True",
       "'Selected outsiders' is the mark of the extranet, so the sentence cannot describe an intranet."
      ],
      [
       "False",
       "Correct. The two words are swapped. The extranet allows selected outsiders to access authorized resources of the company's intranet; the intranet is for people within the organization (L1)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "An example of the feedback is a factory information system that is programmed to alert the manager if there is any decrease in productivity so the manager can take corrective action steps to improve productivity.",
     "o": [
      [
       "True",
       "Correct. Feedback is information from the system that is used to make changes to input or processing, a corrective reaction to meet an objective (L1). The alert leads to a corrective action, so it is feedback."
      ],
      [
       "False",
       "The alert is an output that is used to correct the work, and that is exactly the role of feedback; nothing in the example is wrong."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "A set of logically related tasks performed to achieve a defined outcome.",
     "o": [
      [
       "Process",
       "Correct. A process is a set of logically related tasks (L1, Data, Information, and Knowledge); it turns data into information."
      ],
      [
       "information",
       "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here."
      ],
      [
       "field",
       "A field is a name, number or combination of characters that describes an aspect of a business object; it is part of a record, not a set of tasks."
      ],
      [
       "knowledge",
       "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "A manager studies organized sales reports and develops an understanding of customer demand. Which concept describes this understanding?",
     "o": [
      [
       "Data",
       "Data is raw facts that have not been organized yet, so it has no added value or understanding in it."
      ],
      [
       "Output device",
       "An output device, such as a printer, only shows the report; it does not understand it."
      ],
      [
       "Knowledge",
       "Correct. Knowledge is the awareness and understanding of a set of information (L1). The reports are information; the understanding built from them is knowledge."
      ],
      [
       "Telecommunications",
       "Telecommunications is the electronic transmission of signals for communications, not a level of understanding."
      ]
     ],
     "a": 2,
     "src": "Midterm 2026/27 Form A"
    },
    {
     "q": "A supplier is given access to selected authorized resources on a company’s internal network. Which network arrangement is this?",
     "o": [
      [
       "Internet",
       "The Internet is public and open to all; here the access is private and authorized."
      ],
      [
       "Standalone computer",
       "A standalone computer is not connected to any network, so nobody outside can access it."
      ],
      [
       "Intranet restricted to employees",
       "An intranet restricted to employees would keep the supplier out, because he is not an employee."
      ],
      [
       "Extranet",
       "Correct. An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet (L1, Computer-Based Information Systems). The supplier is such an outsider."
      ]
     ],
     "a": 3,
     "src": "Midterm 2026/27 Form B"
    },
    {
     "q": "Fill the table with the correct term: <i>Is internal network that enables communication, collaboration, search functions, and information sharing between the members of an organization’s team.</i>",
     "o": [
      [
       "Knowledge",
       "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question."
      ],
      [
       "CPU",
       "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition."
      ],
      [
       "CBIS",
       "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information."
      ],
      [
       "MIS",
       "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described."
      ],
      [
       "Intranet",
       "Correct. An intranet is the internal network that allows people within an organization to exchange information and work on projects (L1, Computer-Based Information Systems). The key word is 'internal'."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question."
      ],
      [
       "Grid computing",
       "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
      ],
      [
       "1GB",
       "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
      ]
     ],
     "a": 4,
     "src": "Midterm 2023/24 Model A"
    },
    {
     "q": "Fill the table with the correct term: <i>Single set of hardware, software, people, databases, telecommunications, and procedures: That are configured to collect, manipulate, store, and process data into information.</i>",
     "o": [
      [
       "Knowledge",
       "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question."
      ],
      [
       "CPU",
       "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition."
      ],
      [
       "CBIS",
       "Correct. A computer-based information system (CBIS) is the single set of hardware, software, databases, telecommunications, people, and procedures configured to turn data into information (L1, Computer-Based Information Systems)."
      ],
      [
       "MIS",
       "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described."
      ],
      [
       "Intranet",
       "An intranet is the internal network for people within the organization only, used to exchange information and work on projects."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question."
      ],
      [
       "Grid computing",
       "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
      ],
      [
       "1GB",
       "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
      ]
     ],
     "a": 2,
     "src": "Midterm 2023/24 Model A"
    },
    {
     "q": "Fill the table with the correct term: <i>Awareness and understanding of a set of information.</i>",
     "o": [
      [
       "Knowledge",
       "Correct. Knowledge is the awareness and understanding of a set of information (L1, Data, Information, and Knowledge)."
      ],
      [
       "CPU",
       "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition."
      ],
      [
       "CBIS",
       "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information."
      ],
      [
       "MIS",
       "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described."
      ],
      [
       "Intranet",
       "An intranet is the internal network for people within the organization only, used to exchange information and work on projects."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question."
      ],
      [
       "Grid computing",
       "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
      ],
      [
       "1GB",
       "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 Model A"
    },
    {
     "q": "Fill the table with the correct term: <i>is a network based on Web technologies that allows selected outsiders, such as business partners and customers, to access authorized resources of a company’s intranet.</i>",
     "o": [
      [
       "Information",
       "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here."
      ],
      [
       "TPS",
       "A TPS records completed business transactions such as sales and payroll; it does not have the job described here."
      ],
      [
       "Control unit",
       "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here."
      ],
      [
       "Extranet",
       "Correct. An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet (L1, Computer-Based Information Systems)."
      ],
      [
       "Source data automation",
       "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer."
      ],
      [
       "Expert system",
       "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
      ],
      [
       "Parallel Computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "Cache memory",
       "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
      ],
      [
       "1TB",
       "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined."
      ],
      [
       "Process",
       "A process is a set of logically related tasks, so it is not the thing defined in this question."
      ]
     ],
     "a": 3,
     "src": "Midterm 2023/24 Model B"
    },
    {
     "q": "Fill the table with the correct term: <i>Set of logically related tasks.</i>",
     "o": [
      [
       "Information",
       "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here."
      ],
      [
       "TPS",
       "A TPS records completed business transactions such as sales and payroll; it does not have the job described here."
      ],
      [
       "Control unit",
       "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here."
      ],
      [
       "Extranet",
       "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet."
      ],
      [
       "Source data automation",
       "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer."
      ],
      [
       "Expert system",
       "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
      ],
      [
       "Parallel Computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "Cache memory",
       "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
      ],
      [
       "1TB",
       "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined."
      ],
      [
       "Process",
       "Correct. A process is a set of logically related tasks (L1, Data, Information, and Knowledge); it turns data into information."
      ]
     ],
     "a": 9,
     "src": "Midterm 2023/24 Model B"
    },
    {
     "q": "Fill the table with the correct term: <i>Collection of facts organized in such a way that they have value beyond the facts themselves.</i>",
     "o": [
      [
       "Information",
       "Correct. Information is a collection of facts organized in such a way that they have value beyond the facts themselves (L1, Data, Information, and Knowledge)."
      ],
      [
       "TPS",
       "A TPS records completed business transactions such as sales and payroll; it does not have the job described here."
      ],
      [
       "Control unit",
       "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here."
      ],
      [
       "Extranet",
       "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet."
      ],
      [
       "Source data automation",
       "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer."
      ],
      [
       "Expert system",
       "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
      ],
      [
       "Parallel Computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "Cache memory",
       "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
      ],
      [
       "1TB",
       "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined."
      ],
      [
       "Process",
       "A process is a set of logically related tasks, so it is not the thing defined in this question."
      ]
     ],
     "a": 0,
     "src": "Midterm 2023/24 Model B"
    }
   ]
  },
  {
   "n": 2,
   "title": "Chapter 1 (part 2): Business Information Systems and Systems Development",
   "notes": [
    {
     "h": "Business information systems: the map of the lecture",
     "pts": [
      "<b>Most common types of information systems</b> in business: those designed for <b>electronic and mobile commerce</b>, <b>transaction processing</b>, <b>management information</b>, and <b>decision support</b>.",
      "Some organizations also employ <b>special-purpose systems</b>, such as <b>virtual reality</b>, that not every organization uses.",
      "<b>The pyramid figure (Business Information Systems), from the base up:</b> (1) base: enterprise systems, e-commerce and m-commerce; (2) middle: management information systems and decision support systems; (3) top: knowledge management and special-purpose business information systems. The slide numbers it Figure 1.5, the same number it gives to the feedback figure of Lecture 1 ‡, so refer to it by its title.",
      "The caption of the pyramid: business information systems are <b>often integrated in one product</b> and can be <b>delivered by the same software package</b>. So one program may contain several of these types.",
      "<b>The timeline figure (Figure 1.6, The Development of Important Business Information Systems):</b> the arrow runs from the 1950s to 2000 and beyond. TPS came first, then MIS, then DSS, then specialized systems with electronic and mobile commerce. The table reads the figure.",
      "Every system below is described with the same opening words: \"organized collection of <b>people, procedures, software, databases, and devices</b>\". Only the ending changes, so learn the ending. The exception is <b>ERP</b>, which is \"a set of integrated programs\"."
     ],
     "table": [
      [
       "System",
       "Place on the timeline (Figure 1.6)"
      ],
      [
       "TPS",
       "1950s"
      ],
      [
       "MIS",
       "1960s"
      ],
      [
       "DSS",
       "between the 1970s and the 1980s"
      ],
      [
       "Specialized business information systems, electronic and mobile commerce",
       "1990s to 2000 and beyond"
      ]
     ],
     "fig": [
      "is-pyramid",
      "is-timeline"
     ],
     "figAt": {
      "is-pyramid": 3,
      "is-timeline": 4
     },
     "figH": {
      "is-pyramid": "The pyramid, from the base up",
      "is-timeline": "Which system came first?"
     }
    },
    {
     "h": "E-commerce and m-commerce",
     "pts": [
      "<b>E-commerce:</b> any business transaction <b>executed electronically</b> between the parties in the table. The slide lists <b>five</b> cases, and three of them have short names: B2B, B2C, C2C.",
      "<b>The sheet's longer definition (asked word for word in exams):</b> e-commerce involves the <b>exchange of money for goods and services over electronic networks</b>, and it encompasses many of an organization's <b>outward-facing processes</b> such as sales, marketing, order taking, delivery, procurement of goods and services, and customer service that touch customers, suppliers, and other business partners.",
      "<b>Mobile commerce (m-commerce):</b> the use of <b>mobile, wireless devices</b> to place orders and conduct business.",
      "<b>Effect:</b> e-commerce can <b>enhance a company's stock prices and market value</b>. This is a benefit, not the definition: do not write it alone when you are asked to define e-commerce.",
      "To choose the type, ask two questions: who <b>sells</b>, and who <b>buys</b>? A company to a company is B2B, a company to a person is B2C, a person to a person is C2C, even if a website of a third company hosts the deal."
     ],
     "table": [
      [
       "Between",
       "Name",
       "Our example"
      ],
      [
       "Companies",
       "B2B, business-to-business",
       "A car factory orders tires from a tire company online"
      ],
      [
       "Companies and consumers",
       "B2C, business-to-consumer",
       "You buy shoes from a store's website"
      ],
      [
       "Consumers and other consumers",
       "C2C, consumer-to-consumer",
       "You sell your old bicycle to a person through an online marketplace"
      ],
      [
       "Business and the public sector",
       "no short name on the slide",
       "A company pays its taxes on a government website"
      ],
      [
       "Consumers and the public sector",
       "no short name on the slide",
       "You renew your driving licence on a government website"
      ]
     ],
     "fig": [
      "is-ecommerce"
     ],
     "figAt": {
      "is-ecommerce": 4
     },
     "figH": {
      "is-ecommerce": "Pick the two sides: which case is it?"
     }
    },
    {
     "h": "E-business, and how it differs from e-commerce",
     "pts": [
      "<b>Electronic business (e-business):</b> uses information systems and the Internet to perform <b>all business-related tasks and functions</b>.",
      "<b>Figure 1.8 caption:</b> e-business <b>goes beyond e-commerce</b> to include using information systems and the Internet to perform all business-related tasks and functions, such as <b>accounting, finance, marketing, manufacturing, and human resources</b> activities.",
      "<b>Figure 1.8, how to draw it:</b> \"Management\" is on top, with an arrow down to each of three boxes. The boxes are joined from left to right: <b>Suppliers (e-procurement)</b> → <b>Organization and its partners</b> → <b>Customers (e-commerce)</b>.<pre>          E-BUSINESS\n          Management\n     ┌────────┼────────┐\n     ↓        ↓        ↓\n Suppliers → Organ- → Customers\n E-procure-  ization  E-commerce\n ment        and its\n             partners</pre>",
      "<b>E-procurement</b> is buying what the organization needs from its suppliers electronically ‡. It sits on the supplier side of the figure, and e-commerce sits on the customer side.",
      "<b>Relation:</b> e-commerce is <b>one part</b> of e-business. Selling a phone on the shop's website is e-commerce. When the shop also runs its accounts, stock and employees through information systems and the Internet, that is e-business."
     ],
     "table": [
      [
       "Point",
       "E-commerce",
       "E-business"
      ],
      [
       "Definition",
       "Any business transaction executed electronically",
       "Uses information systems and the Internet to perform all business-related tasks and functions"
      ],
      [
       "Scope",
       "Narrower: transactions, money for goods and services",
       "Broader: goes beyond e-commerce"
      ],
      [
       "Faces",
       "Outward: customers, suppliers, partners",
       "Outward and inside the organization"
      ],
      [
       "Activities",
       "Sales, marketing, order taking, delivery, procurement, customer service",
       "All of these plus accounting, finance, manufacturing, human resources"
      ],
      [
       "Example",
       "Buying a phone from an online shop",
       "The shop runs its sales, accounts, stock and staff online"
      ]
     ],
     "fig": [
      "is-ebusiness"
     ],
     "figAt": {
      "is-ebusiness": 2
     },
     "figH": {
      "is-ebusiness": "Draw Figure 1.8 box by box"
     }
    },
    {
     "h": "Transactions and the TPS",
     "pts": [
      "<b>Transaction:</b> any <b>business-related exchange</b>, such as <b>payments to employees</b> and <b>sales to customers</b>.",
      "<b>Transaction processing system (TPS):</b> an organized collection of people, procedures, software, databases, and devices used to <b>record completed business transactions</b>.",
      "<b>Figure 1.9, a payroll TPS:</b> the <b>inputs</b> (numbers of employee <b>hours worked</b> and <b>pay rates</b>) go through a <b>transformation process</b> (payroll transaction processing) to produce the <b>outputs</b> (<b>paychecks</b>).<pre> Hours worked ─┐\n               ↓\n         Payroll\n         transaction → Payroll\n         processing    checks\n               ↑\n Pay rate ─────┘</pre>",
      "<b>Our example with numbers:</b> an employee worked 40 hours at 50 pounds an hour. Inputs: 40 and 50. Process: 40 × 50. Output: a paycheck of 2,000 pounds, before any deductions, and the payment is recorded.",
      "A TPS supports the <b>routine, daily</b> operations. It does not advise managers. Its recorded data is used <b>later</b> by the management information systems."
     ],
     "fig": [
      "is-payroll"
     ],
     "figAt": {
      "is-payroll": 3
     },
     "figH": {
      "is-payroll": "A payroll TPS: move the inputs"
     }
    },
    {
     "h": "Enterprise resource planning (ERP)",
     "pts": [
      "<b>Enterprise resource planning (ERP):</b> a <b>set of integrated programs</b> that <b>manages the vital business operations</b> for an <b>entire multisite, global organization</b>.",
      "Three parts to write in the exam: (1) set of integrated programs, (2) manages the vital business operations, (3) for an entire multisite, global organization.",
      "<b>Meaning:</b> instead of a separate program for each department, sales, accounting, inventory and human resources work through one connected system. A company that links these departments with one system is using an ERP.",
      "TPS and ERP are taught together under the title <b>Enterprise Systems</b>, the base of the pyramid. MIS and DSS come under <b>Information and Decision Support Systems</b>, the middle.",
      "<b>Information silo</b> (lecture notes book 2023/24): an isolated information system that is <b>not easily capable of exchanging information</b> with other systems. ERP removes the silos, because its modules share one database: supply chain, customer relationship, product lifecycle, maintenance and repair, accounting, and human resource management."
     ]
    },
    {
     "h": "Management information system (MIS)",
     "pts": [
      "<b>Management information system (MIS):</b> an organized collection of people, procedures, software, databases, and devices that <b>provides routine information to managers and decision makers</b>.",
      "<b>Figure 1.10:</b> a <b>common database</b> is in the middle. The <b>TPS</b> feeds it with a <b>one-way arrow</b> going in. Around it are four functional systems with two-way arrows: <b>marketing MIS, manufacturing MIS, financial MIS, and other MISs</b>.<pre> Marketing      Manufacturing\n    MIS              MIS\n       ↘↖          ↗↙\n        Common database\n       ↗↙          ↘↖\n Financial        Other\n    MIS            MISs\n             ↑\n            TPS</pre>",
      "<b>Caption of the figure:</b> functional management information systems <b>draw data from the organization's transaction processing system</b>.",
      "<b>Example (ours):</b> the TPS records every sale of the month. The marketing MIS turns these records into a monthly sales report for the marketing manager.",
      "<b>Sheet 1 trap (C4):</b> \"provides routine information to managers and decision makers\" is the <b>MIS</b>. A student solution that goes around marks ERP: that is wrong, the sentence is the lecture's MIS definition word for word.",
      "<b>Kinds of MIS reports</b> (lecture notes book 2023/24): <b>periodic</b> (every day, week or month), <b>exception</b> (only what is unusual), <b>summary</b>, <b>drill-down</b> (more and more detail) and <b>on-demand</b> (when a manager asks)."
     ],
     "fig": [
      "is-mis"
     ],
     "figAt": {
      "is-mis": 2
     },
     "figH": {
      "is-mis": "Where the MIS gets its data"
     }
    },
    {
     "h": "TPS, MIS and ERP side by side",
     "pts": [
      "This comparison is Sheet 1 question 8 and a written final question. Write the three definitions first, then the differences in the table.",
      "<b>In one line:</b> the TPS <b>records</b>, the MIS <b>reports</b>, the ERP <b>integrates</b> the whole organization.",
      "<b>How they connect:</b> transactions are recorded by the TPS, the data goes to the common database, and the MIS draws on it to inform managers."
     ],
     "table": [
      [
       "Point",
       "TPS",
       "MIS",
       "ERP"
      ],
      [
       "Purpose",
       "Record completed business transactions",
       "Provide routine information",
       "Manage the vital business operations"
      ],
      [
       "Serves",
       "Daily operations and the employees who run them ‡",
       "Managers and decision makers",
       "The entire multisite, global organization"
      ],
      [
       "Input",
       "Transactions, such as sales and payments to employees",
       "Data drawn from the TPS through the common database",
       "Data of all departments ‡"
      ],
      [
       "Output",
       "Records, paychecks",
       "Routine reports",
       "One integrated picture of the business ‡"
      ],
      [
       "Example",
       "Payroll system",
       "Monthly sales report",
       "One system for sales, accounts, stock and staff"
      ]
     ]
    },
    {
     "h": "Decision support system (DSS): definition and components",
     "pts": [
      "<b>Decision support system (DSS):</b> an organized collection of people, procedures, software, databases, and devices that <b>support problem-specific decision making</b>.",
      "<b>Component 1, model base:</b> a collection of <b>models</b> used to support a decision maker or user. A model is a calculation or representation of the problem, such as a profit forecast ‡.",
      "<b>Component 2, database:</b> a collection of <b>facts and information</b> to assist in decision making.",
      "<b>Component 3, user interface or dialogue manager:</b> <b>systems and procedures</b> that help decision makers and other users <b>interact</b> with the DSS.",
      "<b>The DSS supports the decision, the person takes it.</b> It does not replace the decision maker.",
      "<b>Sheet 1 C5:</b> over time, decision support systems, executive information systems, online analytical processing, business intelligence, and business analytics gained capabilities, but they have all had the same goal: <b>deriving the most value out of the data available</b>."
     ]
    },
    {
     "h": "DSS: the diagram and the operation",
     "pts": [
      "<b>Figure 1.11, Essential DSS Elements.</b> In the center are two joined boxes: <b>DBMS</b> (database management system) and <b>MMS</b> (model management system). All arrows are two-way.<pre>  Database       Model base\n      ↕              ↕\n  ┌───────┬───────┐\n  │ DBMS  │  MMS  │\n  └───────┴───────┘\n   ↕       ↕       ↕\n  [1]     [2]     [3]\n   ↕       ↕       ↕\n Other   Decision  External\n systems maker     database</pre><b>[1]</b> Access to the Internet, corporate intranets, extranets, networks, and other computer systems. <b>[2]</b> User interface / dialogue manager. <b>[3]</b> External database access.",
      "<b>Who manages what:</b> the <b>DBMS</b> manages the database, and the <b>MMS</b> manages the model base.",
      "<b>Operation, step by step</b> (read from the figure): (1) the decision maker enters a question about a specific problem through the user interface. (2) The DBMS brings the needed facts from the database, and from an external database or other networks if needed. (3) The MMS runs a suitable model from the model base on these facts. (4) The result returns through the user interface. (5) The user may change the assumptions, try again, and then decides.",
      "<b>Example (ours):</b> \"should we open a branch in city X?\" Facts: rent 20,000 pounds a month, profit per customer 50 pounds. Model: customers needed = rent ÷ profit per customer = 20,000 ÷ 50 = <b>400 customers a month</b> to cover the rent. If the rent rises to 25,000, the model gives 500. The manager compares and decides.",
      "<b>DSS versus MIS:</b> the MIS gives <b>routine</b> information. The DSS works on a <b>specific</b> problem, uses <b>models</b>, and can use <b>external</b> data as well as internal data. Such problems are called <b>unstructured</b>: no fixed routine solves them ‡.",
      "<b>Management level:</b> the lecture names no level for the DSS. The system made for top executives is the <b>executive support system (ESS)</b> ‡, so \"a DSS is most commonly used by the executive level\" is false."
     ],
     "fig": [
      "is-dss",
      "is-dss-run"
     ],
     "figAt": {
      "is-dss": 1,
      "is-dss-run": 3
     },
     "figH": {
      "is-dss": "Draw the DSS part by part",
      "is-dss-run": "Run the DSS: should we open the branch?"
     }
    },
    {
     "h": "Knowledge management systems (KMS)",
     "pts": [
      "<b>Knowledge management system (KMS), lecture:</b> an organized collection of people, procedures, software, databases, and devices to <b>create, store, share, and use the organization's knowledge and experience</b>.",
      "<b>Sheet 1 B4 wording:</b> an organized collection of people, procedures, software, databases, and devices that <b>stores and retrieves knowledge, improves collaboration, locates knowledge sources, and captures and uses knowledge</b>. Both sentences describe the same system.",
      "<b>How might it be used?</b> (Sheet 1 question 9) The lecture notes book (2023/24) gives two examples: consulting firms capture the <b>collective knowledge of their consultants</b>, so nobody has to \"re-invent the wheel\" for a new client; NASA documents the knowledge of employees <b>before they retire</b>. More uses ‡: a searchable store of solutions to old customer problems, and a directory of who is an expert in what.",
      "In the pyramid, knowledge management sits at the <b>top</b> with the special-purpose systems."
     ]
    },
    {
     "h": "AI, expert systems, virtual reality and multimedia",
     "pts": [
      "<b>Artificial intelligence (AI):</b> the computer system <b>takes on characteristics of human intelligence</b>.",
      "<b>Figure 1.12, the major elements of AI (six):</b> (1) robotics, (2) vision systems, (3) natural language processing, (4) learning systems, (5) neural networks, (6) expert systems.",
      "<b>Expert systems:</b> give the computer the ability to <b>make suggestions and function like an expert in a particular field</b>.",
      "Expert systems are <b>one element of AI</b>, not a separate family. Example ‡: a medical program that asks about symptoms and suggests a diagnosis.",
      "<b>Virtual reality:</b> simulation of a <b>real or imagined environment</b> that can be experienced <b>visually in three dimensions</b>.",
      "<b>Multimedia:</b> can include <b>photos and images, the manipulation of sound, and special 3D effects</b>.",
      "Do not mix them: virtual reality puts you <b>inside a simulated environment</b>, while multimedia <b>combines media</b> such as images and sound. Example ‡: a pilot training in a simulated cockpit is virtual reality, and a product video with sound and effects is multimedia.",
      "Virtual reality is the lecture's example of a <b>special-purpose system</b> that not every organization uses."
     ],
     "table": [
      [
       "Element of AI (Figure 1.12)",
       "What it does ‡"
      ],
      [
       "Robotics",
       "Machines that perform physical tasks"
      ],
      [
       "Vision systems",
       "Let the computer capture and understand pictures"
      ],
      [
       "Natural language processing",
       "Lets the computer understand and react to human language"
      ],
      [
       "Learning systems",
       "Let the computer improve from experience"
      ],
      [
       "Neural networks",
       "Imitate the way the human brain works to find patterns"
      ],
      [
       "Expert systems",
       "Make suggestions like an expert in a particular field (lecture)"
      ]
     ]
    },
    {
     "h": "Systems development and outsourcing",
     "pts": [
      "<b>Systems development:</b> the activity of <b>creating or modifying existing business systems</b>. So a change to a system that already works is also systems development, not only building a new one.",
      "<b>Outsourcing:</b> allows a company to <b>focus on what it does best</b> and <b>delegate other functions to companies with expertise in systems development</b>.",
      "Outsourcing is an <b>option, not a rule</b>. A company can also develop its systems with its own staff ‡. A statement that projects should <b>always</b> be outsourced is false.",
      "<b>Example (ours):</b> a bakery hires a software company to build its ordering website, and keeps its own effort for baking."
     ]
    },
    {
     "h": "The five stages of systems development",
     "pts": [
      "The stages in order: <b>investigation, analysis, design, implementation, maintenance and review</b>. The systems development life cycle question in the midterm asks for these same phases.",
      "<b>1. Systems investigation:</b> its goal is to gain a <b>clear understanding of the problem to be solved or opportunity to be addressed</b>.",
      "<b>2. Systems analysis:</b> <b>defines the problems and opportunities of the existing system</b>.",
      "<b>3. Systems design:</b> determines <b>how the new system will work</b> to meet the business needs defined during systems analysis.",
      "<b>4. Systems implementation:</b> <b>acquiring</b> the various system components defined in the design step, <b>assembling</b> them, and <b>putting the new system into operation</b>.",
      "<b>5. Systems maintenance and review:</b> <b>checks and modifies</b> the system so that it continues to meet <b>changing business needs</b>.",
      "<b>Figure 1.14, An Overview of Systems Development:</b> five boxes from top to bottom joined by down arrows. After every box, an arrow also goes <b>back up</b> on the left side, so the team can return to earlier stages, and after the last stage the work can start again.<pre>┌→ SYSTEMS INVESTIGATION\n│  Understand problem\n│            ↓\n├← SYSTEMS ANALYSIS\n│  Understand solutions\n│            ↓\n├← SYSTEMS DESIGN\n│  Select and plan best solution\n│            ↓\n├← SYSTEMS IMPLEMENTATION\n│  Place solution into effect\n│            ↓\n└← SYSTEMS MAINTENANCE AND REVIEW\n   Evaluate results of solution</pre>",
      "<b>Worked example (ours), a clinic with paper appointments:</b> (1) investigation: patients wait too long, and online booking is an opportunity. (2) Analysis: the paper book allows double bookings. (3) Design: plan the screens, the database and the booking rules. (4) Implementation: buy the computers, install the program, start using it. (5) Maintenance and review: after three months, add SMS reminders because patients ask for them."
     ],
     "table": [
      [
       "Stage",
       "Short line in Figure 1.14"
      ],
      [
       "1. Systems investigation",
       "Understand problem"
      ],
      [
       "2. Systems analysis",
       "Understand solutions"
      ],
      [
       "3. Systems design",
       "Select and plan best solution"
      ],
      [
       "4. Systems implementation",
       "Place solution into effect"
      ],
      [
       "5. Systems maintenance and review",
       "Evaluate results of solution"
      ]
     ],
     "fig": [
      "is-stages"
     ],
     "figAt": {
      "is-stages": 6
     },
     "figH": {
      "is-stages": "The five stages and the return arrows"
     }
    },
    {
     "h": "Chapter 1 summary slide",
     "pts": [
      "<b>Data:</b> raw facts.",
      "<b>To be valuable, information must be:</b> accurate, complete, economical to produce, flexible, reliable, relevant, simple to understand, timely, verifiable, accessible, and secure. These are the 11 characteristics of Lecture 1.",
      "<b>Types of systems used within organizations:</b> e-commerce and m-commerce, TPS and ERP, MIS and DSS, and specialized business information systems.",
      "<b>Systems development:</b> the activity of creating or modifying existing business systems."
     ]
    }
   ],
   "cards": [
    [
     "E-commerce",
     "Any business transaction executed electronically between: companies (B2B), companies and consumers (B2C), consumers and other consumers (C2C), business and the public sector, consumers and the public sector."
    ],
    [
     "E-commerce, the exam sentence (Sheet 1 B3)",
     "Involves the exchange of money for goods and services over electronic networks. It covers outward-facing processes: sales, marketing, order taking, delivery, procurement of goods and services, and customer service."
    ],
    [
     "M-commerce (mobile commerce)",
     "The use of mobile, wireless devices to place orders and conduct business."
    ],
    [
     "What can e-commerce do for a company's value?",
     "It can enhance a company's stock prices and market value."
    ],
    [
     "E-business (electronic business)",
     "Uses information systems and the Internet to perform all business-related tasks and functions, such as accounting, finance, marketing, manufacturing, and human resources."
    ],
    [
     "Figure 1.8: the four boxes of e-business",
     "Management on top. Below it: Suppliers (e-procurement), Organization and its partners, Customers (e-commerce)."
    ],
    [
     "Transaction",
     "Any business-related exchange, such as payments to employees and sales to customers."
    ],
    [
     "TPS (transaction processing system)",
     "An organized collection of people, procedures, software, databases, and devices used to record completed business transactions."
    ],
    [
     "Payroll TPS: inputs, process, output",
     "Inputs: hours worked and pay rate. Process: payroll transaction processing. Output: payroll checks."
    ],
    [
     "ERP (enterprise resource planning)",
     "A set of integrated programs that manages the vital business operations for an entire multisite, global organization."
    ],
    [
     "MIS (management information system)",
     "An organized collection of people, procedures, software, databases, and devices that provides routine information to managers and decision makers."
    ],
    [
     "Figure 1.10: where do the MISs get their data?",
     "From a common database fed by the TPS. Around it: marketing, manufacturing, financial, and other management information systems."
    ],
    [
     "DSS (decision support system)",
     "An organized collection of people, procedures, software, databases, and devices that support problem-specific decision making."
    ],
    [
     "The three components of a DSS",
     "1. Model base: models that support a decision maker or user. 2. Database: facts and information to assist in decision making. 3. User interface (dialogue manager): systems and procedures that help users interact with the DSS."
    ],
    [
     "DBMS and MMS in the DSS figure",
     "DBMS (database management system) manages the database. MMS (model management system) manages the model base. They are joined in the center of Figure 1.11."
    ],
    [
     "KMS (knowledge management system)",
     "An organized collection of people, procedures, software, databases, and devices to create, store, share, and use the organization's knowledge and experience."
    ],
    [
     "Artificial intelligence and its six major elements",
     "The computer system takes on characteristics of human intelligence. Elements: robotics, vision systems, natural language processing, learning systems, neural networks, expert systems."
    ],
    [
     "Expert systems",
     "Give the computer the ability to make suggestions and function like an expert in a particular field."
    ],
    [
     "Virtual reality versus multimedia",
     "Virtual reality: simulation of a real or imagined environment that can be experienced visually in three dimensions. Multimedia: can include photos and images, the manipulation of sound, and special 3D effects."
    ],
    [
     "Systems development and outsourcing",
     "Systems development: the activity of creating or modifying existing business systems. Outsourcing: allows a company to focus on what it does best and delegate other functions to companies with expertise in systems development."
    ],
    [
     "The five stages of systems development",
     "1. Investigation: understand problem. 2. Analysis: understand solutions. 3. Design: select and plan best solution. 4. Implementation: place solution into effect. 5. Maintenance and review: evaluate results of solution."
    ],
    [
     "Order of the systems on the timeline (Figure 1.6)",
     "TPS (1950s), MIS (1960s), DSS (between the 1970s and the 1980s), then specialized systems with electronic and mobile commerce (1990s to 2000 and beyond)."
    ]
   ],
   "qa": [
    [
     "How would you distinguish between e-commerce and e-business?",
     "E-commerce: any business transaction executed electronically between companies (B2B), companies and consumers (B2C), consumers and other consumers (C2C), business and the public sector, or consumers and the public sector. It involves the exchange of money for goods and services over electronic networks. E-business: uses information systems and the Internet to perform all business-related tasks and functions. Differences: (1) Scope: e-commerce is narrower, e-business goes beyond it. (2) Activities: e-commerce covers outward-facing work such as sales, marketing, order taking, delivery, procurement and customer service. E-business adds inside work such as accounting, finance, manufacturing and human resources. (3) Relation: e-commerce is a part of e-business. Example: buying a phone online is e-commerce. The shop running its sales, accounts, stock and staff online is e-business.",
     "Sheet 1"
    ],
    [
     "Briefly describe the differences among transaction processing systems, management information systems, and enterprise resource planning systems.",
     "TPS: an organized collection of people, procedures, software, databases, and devices used to record completed business transactions. Example: payroll. MIS: an organized collection of people, procedures, software, databases, and devices that provides routine information to managers and decision makers. Example: a monthly sales report. ERP: a set of integrated programs that manages the vital business operations for an entire multisite, global organization. Example: one system for sales, accounting, stock and staff. Differences: the TPS records, the MIS reports, and the ERP integrates the whole organization. The MIS draws its data from the TPS through a common database.",
     "Sheet 1"
    ],
    [
     "What is knowledge management? How might it be used?",
     "Knowledge management is creating, storing, sharing, and using the organization's knowledge and experience. It is done through a knowledge management system (KMS): an organized collection of people, procedures, software, databases, and devices to create, store, share, and use the organization's knowledge and experience. Uses: a consulting firm shares the knowledge of all its consultants, so that similar problems are not solved again from the beginning; an organization documents the knowledge of employees before they retire; a company keeps solutions of old customer problems in a searchable store; new employees are trained faster.",
     "Sheet 1"
    ],
    [
     "What is a decision support system? Explain its components and operation.",
     "Definition: an organized collection of people, procedures, software, databases, and devices that support problem-specific decision making. Components: (1) Model base: a collection of models used to support a decision maker or user. (2) Database: a collection of facts and information to assist in decision making. (3) User interface or dialogue manager: systems and procedures that help decision makers and other users interact with the DSS. In the figure, the DBMS manages the database and the MMS manages the model base, and the DSS can reach external databases and networks. Operation: the user enters a question through the user interface, the DBMS brings the facts, the MMS runs a suitable model on them, the result returns to the user, and the user may change the assumptions and then decides. Draw Figure 1.11 with the answer.",
     "Sheet 1"
    ],
    [
     "What is meant by system development? State and explain its stages.",
     "Systems development is the activity of creating or modifying existing business systems. Stages: (1) Systems investigation: gain a clear understanding of the problem to be solved or opportunity to be addressed. (2) Systems analysis: defines the problems and opportunities of the existing system. (3) Systems design: determines how the new system will work to meet the business needs defined during systems analysis. (4) Systems implementation: acquiring the various system components defined in the design step, assembling them, and putting the new system into operation. (5) Systems maintenance and review: checks and modifies the system so that it continues to meet changing business needs. The figure has five boxes from top to bottom with arrows that also return to earlier stages.",
     "Sheet 1"
    ],
    [
     "Complete: (B3) ........ involves the exchange of money for goods and services over electronic networks. (B4) A collection of people, procedures, software, databases, and devices that stores and retrieves knowledge, improves collaboration, locates knowledge sources, and captures and uses knowledge is called a ........",
     "(B3) E-commerce. The key words are exchange of money and outward-facing processes. (B4) Knowledge management system (KMS). Every verb in the sentence works on knowledge.",
     "Sheet 1"
    ],
    [
     "(C4) Which system provides routine information to managers and decision makers: TPS, MIS, ERP or supply chain management? (C5) What goal have DSS, executive information systems, OLAP, business intelligence and business analytics always shared?",
     "(C4) MIS, choice b. It is the lecture's definition word for word. A student solution marks ERP, which is wrong: ERP is a set of integrated programs that manages the vital business operations. (C5) Deriving the most value out of the data available, choice b. Processing transactions fast is the goal of the TPS, and routine information is the job of the MIS.",
     "Sheet 1"
    ],
    [
     "Explain with a figure how a management information system gets its data.",
     "The TPS records completed transactions and feeds a common database (one-way arrow). Functional management information systems, namely marketing, manufacturing, financial and others, are connected to this common database by two-way arrows. Each one draws the data it needs and gives its managers routine information. Draw the database in the middle, the TPS under it, and the four systems around it."
    ],
    [
     "What is artificial intelligence? List its major elements and define an expert system.",
     "Artificial intelligence: the computer system takes on characteristics of human intelligence. Major elements: robotics, vision systems, natural language processing, learning systems, neural networks, and expert systems. An expert system gives the computer the ability to make suggestions and function like an expert in a particular field."
    ],
    [
     "What is outsourcing? Should a company always outsource its systems development projects?",
     "Outsourcing allows a company to focus on what it does best and delegate other functions to companies with expertise in systems development. It is not right for every case: it is an option, and a company with its own skilled staff can develop its systems itself ‡. So the word always is wrong."
    ]
   ],
   "quiz": [
    {
     "q": "An organized collection of people, procedures, software, databases, and devices that stores and retrieves knowledge, improves collaboration, locates knowledge sources, and captures and uses knowledge is called a:",
     "o": [
      [
       "transaction processing system",
       "It is described with the same opening words, but its job is to record completed business transactions, not to handle knowledge."
      ],
      [
       "decision support system",
       "A DSS supports problem-specific decisions with models and data. Locating and sharing knowledge is not its purpose."
      ],
      [
       "knowledge management system",
       "Correct. Every verb in the sentence works on knowledge: store, retrieve, locate, capture, use. That is the KMS."
      ],
      [
       "management information system",
       "An MIS gives routine information, such as periodic reports, to managers. The sentence speaks of knowledge, not routine reports."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    },
    {
     "q": "A cement company orders new trucks from a vehicle manufacturer through the manufacturer's website. This e-commerce is:",
     "o": [
      [
       "B2B",
       "Correct. Both sides are companies, so it is business-to-business, even though a website is used."
      ],
      [
       "B2C",
       "B2C needs a consumer as the buyer. Here the buyer is a cement company, not a person buying for himself."
      ],
      [
       "C2C",
       "C2C is between two consumers, like selling a used item to another person. No consumer appears here."
      ],
      [
       "Business and the public sector",
       "The public sector means government bodies. The vehicle manufacturer in the question is a company."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which case is e-commerce between consumers and the public sector?",
     "o": [
      [
       "A company pays customs duties online",
       "The payer is a company, so this is business and the public sector, not a consumer case."
      ],
      [
       "A person books a hotel room online",
       "The seller is a private company and the buyer is a person, so this is B2C."
      ],
      [
       "A person sells a used camera to a neighbor online",
       "Both sides are consumers, so this is C2C. No government body takes part."
      ],
      [
       "A person pays a traffic fine online",
       "Correct. A consumer deals electronically with a government body, which is the public sector."
      ]
     ],
     "a": 3
    },
    {
     "q": "Placing an order for goods using a phone over a wireless connection is the best example of:",
     "o": [
      [
       "e-procurement",
       "E-procurement is an organization buying what it needs from its suppliers. The question describes any order placed from a phone."
      ],
      [
       "m-commerce",
       "Correct. M-commerce is the use of mobile, wireless devices to place orders and conduct business."
      ],
      [
       "an expert system",
       "An expert system makes suggestions like a specialist in a field. Placing an order needs no expert advice."
      ],
      [
       "virtual reality",
       "Virtual reality simulates a three-dimensional environment. Ordering from a phone simulates nothing."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the e-business figure (Figure 1.8), e-procurement is connected with:",
     "o": [
      [
       "customers",
       "Customers are the box of e-commerce, on the selling side of the figure."
      ],
      [
       "management",
       "Management is the box on top, with arrows to the three boxes below. It has no e-procurement label."
      ],
      [
       "suppliers",
       "Correct. The box reads \"Suppliers, E-procurement\", because the organization buys from its suppliers electronically."
      ],
      [
       "human resources",
       "Human resources is one of the activities in the caption of the figure, not a box in the drawing."
      ]
     ],
     "a": 2
    },
    {
     "q": "In a payroll TPS, which of these is an input?",
     "o": [
      [
       "Pay rate",
       "Correct. Hours worked and pay rate are the two inputs of the payroll figure."
      ],
      [
       "Payroll checks",
       "Payroll checks are the output: they come out after the processing is done."
      ],
      [
       "Payroll transaction processing",
       "This is the transformation process in the middle, which turns the inputs into checks."
      ],
      [
       "Marketing reports",
       "A marketing report is routine information produced by an MIS. It is not part of the payroll figure."
      ]
     ],
     "a": 0
    },
    {
     "q": "By the lecture's definition, which of these is a transaction?",
     "o": [
      [
       "A manager thinking about a new product",
       "Thinking is not a business exchange. Nothing is given or received, so there is nothing to record."
      ],
      [
       "A payment to an employee",
       "Correct. A transaction is any business-related exchange, such as payments to employees and sales to customers."
      ],
      [
       "A model that forecasts profit",
       "A model belongs to the model base of a DSS. It is a tool for decisions, not an exchange."
      ],
      [
       "A 3D tour of a planned building",
       "That is virtual reality: a simulation of an environment, with no business exchange in it."
      ]
     ],
     "a": 1
    },
    {
     "q": "Figure 1.10 shows the functional MISs around a common database. What feeds this database with a one-way arrow?",
     "o": [
      [
       "The DSS",
       "The DSS does not appear in this figure. It has its own figure with the DBMS, the MMS and the user interface."
      ],
      [
       "The financial MIS",
       "The financial MIS is one of the four systems around the database, and its arrow is two-way."
      ],
      [
       "The expert system",
       "Expert systems belong to the artificial intelligence figure, not to the MIS figure."
      ],
      [
       "The TPS",
       "Correct. The caption says functional MISs draw data from the organization's transaction processing system."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which phrase belongs to the definition of ERP only?",
     "o": [
      [
       "Provides routine information to managers",
       "This is the ending of the MIS definition, which exams often put beside ERP as a trap."
      ],
      [
       "Records completed business transactions",
       "This is the ending of the TPS definition. A TPS records, it does not integrate the whole organization."
      ],
      [
       "A set of integrated programs",
       "Correct. ERP is a set of integrated programs that manages the vital business operations for an entire multisite, global organization."
      ],
      [
       "Supports problem-specific decisions",
       "This is the ending of the DSS definition, where models help solve one specific problem."
      ]
     ],
     "a": 2
    },
    {
     "q": "A collection of facts and information to assist in decision making is which part of a DSS?",
     "o": [
      [
       "Model base",
       "The model base is a collection of models, meaning calculations and representations, not the facts themselves."
      ],
      [
       "Database",
       "Correct. The lecture defines the database of a DSS as a collection of facts and information to assist in decision making."
      ],
      [
       "Dialogue manager",
       "The dialogue manager is the user interface that lets people interact with the DSS. It does not hold the facts."
      ],
      [
       "MMS",
       "The MMS is the software that manages the model base, on the other half of the center box."
      ]
     ],
     "a": 1
    },
    {
     "q": "The dialogue manager of a DSS is another name for the:",
     "o": [
      [
       "user interface",
       "Correct. The lecture writes \"user interface or dialogue manager\": it helps decision makers and other users interact with the DSS."
      ],
      [
       "database management system",
       "The DBMS manages the database. It is in the center of the figure, not between the user and the system."
      ],
      [
       "department manager",
       "It is a part of the system, not a job title. The word manager here means software that handles the dialogue."
      ],
      [
       "external database access",
       "This is a separate box that connects the DSS to databases outside the organization."
      ]
     ],
     "a": 0
    },
    {
     "q": "A program asks a farmer about the color of the leaves, then suggests a disease and a treatment as an agronomist would. It is:",
     "o": [
      [
       "a transaction processing system",
       "No completed business exchange is recorded here. The program gives advice, which a TPS does not do."
      ],
      [
       "an ERP system",
       "ERP manages the vital operations of a whole organization with integrated programs, not one kind of diagnosis."
      ],
      [
       "multimedia",
       "Multimedia combines photos, sound and special effects. It does not give suggestions like a specialist."
      ],
      [
       "an expert system",
       "Correct. It makes suggestions and functions like an expert in a particular field, here plant diseases."
      ]
     ],
     "a": 3
    },
    {
     "q": "Virtual reality is a simulation of:",
     "o": [
      [
       "real environments only",
       "The definition says real or imagined. An invented city can also be shown in virtual reality."
      ],
      [
       "a real or imagined environment",
       "Correct. It is experienced visually in three dimensions, and the environment may be real or imagined."
      ],
      [
       "human intelligence",
       "Taking on characteristics of human intelligence is artificial intelligence, a different specialized system."
      ],
      [
       "business transactions",
       "Transactions are recorded by a TPS. Virtual reality shows environments, it does not handle payments."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which stage of systems development defines the problems and opportunities of the existing system?",
     "o": [
      [
       "Systems design",
       "Design looks at the new system: how it will work to meet the needs that were already defined."
      ],
      [
       "Systems implementation",
       "Implementation acquires and assembles the components and puts the new system into operation."
      ],
      [
       "Systems analysis",
       "Correct. The key words are \"existing system\": analysis defines its problems and opportunities."
      ],
      [
       "Systems maintenance and review",
       "Maintenance and review checks a system that is already running so it keeps meeting changing needs."
      ]
     ],
     "a": 2
    },
    {
     "q": "Systems development means only building completely new systems, not changing the ones that exist.",
     "o": [
      [
       "True",
       "The definition has two verbs, creating or modifying. The word \"only\" removes the second one."
      ],
      [
       "False",
       "Correct. Systems development is the activity of creating or modifying existing business systems."
      ]
     ],
     "a": 1
    },
    {
     "q": "E-commerce can enhance a company's stock prices and market value.",
     "o": [
      [
       "True",
       "Correct. This is the lecture's sentence about the effect of e-commerce on the company."
      ],
      [
       "False",
       "The lecture states this effect directly. It is a benefit of e-commerce, though it is not its definition."
      ]
     ],
     "a": 0
    },
    {
     "q": "Involves the exchange of money for goods and services over electronic networks, and it encompasses many of an organization’s outward-facing processes such as sales, marketing, order taking, delivery, procurement of goods and services, and customer service that touch customers, suppliers, and other business partners.",
     "o": [
      [
       "Process",
       "A process is a set of logically related tasks, so it is not the thing defined in this question."
      ],
      [
       "information",
       "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here."
      ],
      [
       "E-commerce",
       "Correct. This is e-commerce (Sheet 1, group B, question 3; L2). The clues are 'exchange of money' and 'outward-facing processes'. E-business is wider and also covers the internal work."
      ],
      [
       "E-business",
       "E-business is wider: it uses information systems and the Internet for ALL business-related tasks, such as accounting and human resources, not only the money-for-goods exchange with outside partners."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24, Exam 2022/23 · Sheet 1"
    },
    {
     "q": "An organized collection of people, procedures, software, databases, and devices that provides routine information to managers and decision makers.",
     "o": [
      [
       "transaction processing system (TPS)",
       "A TPS records completed business transactions such as sales and payroll; it does not have the job described here."
      ],
      [
       "management information system (MIS)",
       "Correct. A management information system (MIS) provides routine information to managers and decision makers (L2, Information and Decision Support Systems). The key word is 'routine'."
      ],
      [
       "enterprise resource planning (ERP) system",
       "ERP is a set of integrated programs that manages the vital business operations of an entire multisite, global organization, not a source of routine reports for managers."
      ],
      [
       "supply chain management system",
       "A supply chain management system follows goods from raw materials to customer delivery; routine reports for managers are not its purpose."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2022/23, Midterm 2022/23 Model B · Sheet 1"
    },
    {
     "q": "Over time, decision support systems, executive information systems, online analytical processing, business intelligence, and business analytics have gained in capabilities and expanded in scope to add new functionality, but they have all had the goal of:",
     "o": [
      [
       "processing business transactions as rapidly and accurately as possible",
       "Fast and accurate processing of transactions is the goal of a TPS, which is not in the list."
      ],
      [
       "deriving the most value out of the data available",
       "Correct. All these tools analyze data to help decisions, so their common goal is to derive the most value out of the data available (Sheet 1, group C, question 5; L2)."
      ],
      [
       "providing routine information to managers",
       "Routine information for managers is the job of the MIS; the listed tools go beyond routine reports."
      ],
      [
       "enabling the sharing of information across organizations units",
       "Sharing information across units is what integrated enterprise systems such as ERP give."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model A · Sheet 1"
    },
    {
     "q": "Which information system supports routine daily business transactions?",
     "o": [
      [
       "TPS",
       "Correct. A transaction processing system (TPS) records the completed business transactions of every day, such as sales and payroll (L2, Enterprise Systems)."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "ESS",
       "An executive support system (ESS) helps senior managers with top-level decisions ‡; it does not process daily operations."
      ],
      [
       "Expert System",
       "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
      ]
     ],
     "a": 0,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "What does E-Commerce mean?",
     "o": [
      [
       "Electronic communication only",
       "Sending e-mails or messages is communication; without a business transaction it is not commerce."
      ],
      [
       "Buying and selling products and services electronically",
       "Correct. E-commerce is any business transaction executed electronically, so it means buying and selling products and services electronically (L2, Electronic and Mobile Commerce)."
      ],
      [
       "Electronic manufacturing",
       "Manufacturing is making goods; the online management of it would belong to e-business, not e-commerce."
      ],
      [
       "Computer programming",
       "Programming is writing instructions for a computer; it is not a trade between two parties."
      ]
     ],
     "a": 1,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "What is the main purpose of a Management Information System (MIS)?",
     "o": [
      [
       "Support routine transaction processing only",
       "Processing routine transactions is the job of the TPS; the word 'routine' in the MIS definition describes the information, not transactions."
      ],
      [
       "Provide reports and information to managers",
       "Correct. An MIS provides routine information (reports) to managers and decision makers (L2, Information and Decision Support Systems)."
      ],
      [
       "Manufacture computers",
       "Manufacturing computers is an industry, not something an information system for managers does."
      ],
      [
       "Replace database systems",
       "An MIS uses databases as one of its parts (people, procedures, software, databases, devices), so it cannot replace them."
      ]
     ],
     "a": 1,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "A company introduces an Information System that connects its sales, accounting, inventory, and human resources departments. What type of system is this?",
     "o": [
      [
       "TPS",
       "A TPS records completed transactions, usually of one area such as payroll or sales; it does not integrate all the departments."
      ],
      [
       "ERP",
       "Correct. Enterprise resource planning (ERP) is a set of integrated programs that manages the vital business operations of the entire organization (L2, Enterprise Systems). The word 'connects' several departments is the clue."
      ],
      [
       "Word Processor",
       "A word processor is personal application software for writing documents."
      ],
      [
       "Operating System",
       "An operating system controls the computer hardware; it does not manage business departments."
      ]
     ],
     "a": 1,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "A Decision Support System is primarily used to:",
     "o": [
      [
       "process payroll transactions",
       "Payroll is routine processing done by a TPS (L2, Figure 1.9, A Payroll Transaction Processing System)."
      ],
      [
       "support unstructured decision-making",
       "Correct. A DSS supports problem-specific decision making (L2). Such problems are unstructured: there is no fixed routine to solve them, so models and data are used to help the manager."
      ],
      [
       "replace all human decisions",
       "The system supports the decision maker; the word 'support' in its name means the person still decides."
      ],
      [
       "Store operational data",
       "Operational data is stored by the TPS and its database; the DSS only uses data to help with a decision."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "A payroll system is an example of:",
     "o": [
      [
       "decision support system",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "transaction processing system",
       "Correct. Payroll is the lecture's own example of a TPS: hours worked and pay rate go in, payroll checks come out (L2, Figure 1.9)."
      ],
      [
       "executive support system",
       "An executive support system (ESS) helps senior managers with top-level decisions ‡; it does not process daily operations."
      ],
      [
       "expert system",
       "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "A decision support system differs from a management information system mainly because DSS:",
     "o": [
      [
       "is used by lower-level employees",
       "A DSS is for decision makers and managers; lower-level employees mostly work with the TPS."
      ],
      [
       "uses data from external as well as internal sources",
       "Correct. The DSS figure shows external database access and access to the Internet and other systems beside the internal database (L2, Figure 1.11). An MIS mainly summarizes the organization's own data into routine reports."
      ],
      [
       "produces only routine reports",
       "Routine reports are what the MIS produces, so this describes the other system."
      ],
      [
       "Does not require user input",
       "A DSS needs the user: the dialogue manager exists so that decision makers can interact with it."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Decision Support Systems use analytical models and data to assist decisions.",
     "o": [
      [
       "True",
       "Correct. A DSS includes a model base (models) and a database (facts and information) to support the decision maker (L2, Information and Decision Support Systems)."
      ],
      [
       "False",
       "The two parts named, models and data, are really the model base and the database of a DSS."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Fill the table with the correct term: <i>involves the exchange of money for goods and services over electronic networks.</i>",
     "o": [
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ],
      [
       "parallel computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "SRAM",
       "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches."
      ],
      [
       "Reengineering",
       "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service."
      ],
      [
       "outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Virtual memory",
       "Virtual memory swaps parts of programs and data between memory and magnetic disks."
      ],
      [
       "Middleware",
       "Middleware provides messaging services so that different applications can communicate and exchange data."
      ],
      [
       "Data Mining",
       "Data mining is the automated discovery of patterns and relationships in a data warehouse."
      ],
      [
       "E-commerce",
       "Correct. E-commerce involves the exchange of money for goods and services over electronic networks (L2, Electronic and Mobile Commerce; Sheet 1, group B)."
      ]
     ],
     "a": 9,
     "src": "Exam 2024/25"
    },
    {
     "q": "Fill the table with the correct term: <i>Allows a company to focus on what it does best and delegate other functions to companies with expertise in systems development</i>",
     "o": [
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ],
      [
       "parallel computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "SRAM",
       "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches."
      ],
      [
       "Reengineering",
       "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service."
      ],
      [
       "outsourcing",
       "Correct. Outsourcing allows a company to focus on what it does best and delegate other functions to companies with expertise in systems development (L2, Systems Development)."
      ],
      [
       "Virtual memory",
       "Virtual memory swaps parts of programs and data between memory and magnetic disks."
      ],
      [
       "Middleware",
       "Middleware provides messaging services so that different applications can communicate and exchange data."
      ],
      [
       "Data Mining",
       "Data mining is the automated discovery of patterns and relationships in a data warehouse."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ]
     ],
     "a": 5,
     "src": "Exam 2024/25"
    },
    {
     "q": "When a customer buys product using the company s’ website, it results in transactions that are recorded for later use by management information system.",
     "o": [
      [
       "True",
       "Correct. The purchase is a transaction that the TPS records, and the common database fed by the TPS is then used by the management information systems (L2, Figure 1.10). The statement does not say that the MIS does the recording, only that it uses the data later."
      ],
      [
       "False",
       "It would be false only if it said that the MIS itself records the transactions; recording is the job of the TPS."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "A DSS is most commonly used by the executive management level of an organization.",
     "o": [
      [
       "True",
       "The executive level has its own system, the ESS or executive information system ‡; the DSS is mostly linked with middle managers and analysts ‡."
      ],
      [
       "False",
       "Correct. A DSS supports problem-specific decisions of managers and decision makers in general (L2). The system made for the executive level is the executive support system (ESS) ‡. The lectures do not name a management level for the DSS, so this answer is by the usual classification."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "E-business goes beyond E-commerce and procurement by using information systems and internet to perform business related tasks and functions",
     "o": [
      [
       "True",
       "Correct. E-business uses information systems and the Internet to perform all business-related tasks and functions, so it goes beyond e-commerce to accounting, finance, manufacturing and human resources (L2, Figure 1.8)."
      ],
      [
       "False",
       "It is the lecture's own caption: e-business goes beyond e-commerce. The reverse, e-commerce being wider, would be false."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "System development projects should always be outsourced in order to allow an organization to focus on what it does best.",
     "o": [
      [
       "True",
       "The reason given is a real benefit of outsourcing, but 'should always' goes further than the lecture, which says 'allows'."
      ],
      [
       "False",
       "Correct. Outsourcing allows a company to focus on what it does best (L2), but it is an option, not a rule: many systems are developed in-house. The word 'always' makes the statement false."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Fill the table with the correct term: <i>Give computer ability to make suggestions and function like an expert in a particular field.</i>",
     "o": [
      [
       "TPS",
       "A TPS records completed business transactions such as sales and payroll; it does not have the job described here."
      ],
      [
       "Control unit",
       "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here."
      ],
      [
       "Extranet",
       "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet."
      ],
      [
       "Source data automation",
       "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer."
      ],
      [
       "Expert system",
       "Correct. Expert systems give the computer the ability to make suggestions and function like an expert in a particular field (L2, Specialized Business Information Systems). The key words are 'suggestions' and 'expert'."
      ],
      [
       "Parallel Computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "Cache memory",
       "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
      ]
     ],
     "a": 4,
     "src": "Midterm 2026/27 Form A, Midterm 2023/24 Model B"
    },
    {
     "q": "Fill the table with the correct term: <i>Is a system used to record completed business transactions.</i>",
     "o": [
      [
       "TPS",
       "Correct. A transaction processing system (TPS) is used to record completed business transactions (L2, Enterprise Systems). The key words are 'record' and 'completed'."
      ],
      [
       "Control unit",
       "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here."
      ],
      [
       "Extranet",
       "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet."
      ],
      [
       "Source data automation",
       "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer."
      ],
      [
       "Expert system",
       "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
      ],
      [
       "Parallel Computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "Cache memory",
       "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
      ]
     ],
     "a": 0,
     "src": "Midterm 2026/27 Form A, Midterm 2023/24 Model B"
    },
    {
     "q": "A consumer sells a used computer to another consumer through an online marketplace. Which e-commerce category applies?",
     "o": [
      [
       "B2B",
       "B2B is between two companies; here no company sells or buys."
      ],
      [
       "B2C",
       "B2C needs a company as the seller; the marketplace is only the place where the two consumers meet."
      ],
      [
       "Business to public sector",
       "Business to public sector is a company dealing with the government; neither side here is one."
      ],
      [
       "C2C",
       "Correct. Consumer-to-consumer (C2C): both the seller and the buyer are consumers (L2, Electronic and Mobile Commerce)."
      ]
     ],
     "a": 3,
     "src": "Midterm 2026/27 Form A"
    },
    {
     "q": "Fill the table with the correct term: <i>Is any business transaction executed electronically between two companies, either company to consumer or consumer to consumer.</i>",
     "o": [
      [
       "CPU",
       "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition."
      ],
      [
       "CBIS",
       "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information."
      ],
      [
       "MIS",
       "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described."
      ],
      [
       "E-commerce",
       "Correct. E-commerce is any business transaction executed electronically between companies (B2B), companies and consumers (B2C), or consumers and other consumers (C2C) (L2, Electronic and Mobile Commerce)."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question."
      ],
      [
       "Grid computing",
       "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
      ]
     ],
     "a": 3,
     "src": "Midterm 2026/27 Form B, Midterm 2023/24 Model A"
    },
    {
     "q": "Fill the table with the correct term: <i>Is a system used to support problem-specific decision making.</i>",
     "o": [
      [
       "CPU",
       "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition."
      ],
      [
       "CBIS",
       "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information."
      ],
      [
       "MIS",
       "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ],
      [
       "DSS",
       "Correct. A decision support system (DSS) supports problem-specific decision making (L2, Information and Decision Support Systems). 'Problem-specific' separates it from the MIS, which gives routine information."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question."
      ],
      [
       "Grid computing",
       "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
      ]
     ],
     "a": 4,
     "src": "Midterm 2026/27 Form B, Midterm 2023/24 Model A"
    },
    {
     "q": "Fill the table with the correct term: <i>Is a system used to provide routine information to managers and decision makers.</i>",
     "o": [
      [
       "CPU",
       "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition."
      ],
      [
       "CBIS",
       "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information."
      ],
      [
       "MIS",
       "Correct. A management information system (MIS) provides routine information to managers and decision makers (L2, Information and Decision Support Systems). The key word is 'routine'."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question."
      ],
      [
       "Grid computing",
       "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
      ]
     ],
     "a": 2,
     "src": "Midterm 2026/27 Form B, Midterm 2023/24 Model A"
    },
    {
     "q": "Which system should record completed customer payments?",
     "o": [
      [
       "Transaction processing system",
       "Correct. A transaction processing system (TPS) is used to record completed business transactions (L2, Enterprise Systems). The key words are 'record' and 'completed'."
      ],
      [
       "Decision support system",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Knowledge management system",
       "A KMS creates, stores, shares and uses the organization's knowledge and experience, not its payments."
      ],
      [
       "Virtual reality system",
       "Virtual reality simulates a real or imagined environment in three dimensions; it records no payments."
      ]
     ],
     "a": 0,
     "src": "Midterm 2026/27 Form B"
    }
   ]
  },
  {
   "n": 3,
   "title": "Chapter 2: Information Systems in Organizations",
   "notes": [
    {
     "h": "Read this first: where this chapter comes from, and what the exams asked",
     "pts": [
      "<b>This term's slides have no file for Chapter 2 of the textbook</b> (Information Systems in Organizations), and there is no sheet for it. But the class's own <b>lecture notes book of 2023/24 has the whole chapter</b>, and <b>the final exams have asked about it in every paper since 2024/25</b>. No earlier paper and no midterm asks it.",
      "This lecture is built from: (1) the exam sentences and their answers, (2) Chapter 2 of the class lecture notes book 2023/24, (3) the students' list of points stressed before the 2026/2027 exam, (4) the supply chain figure in the software lecture (Lecture 7, Figure 4.15).",
      "<b>The mark ‡ means the fact is not in the files of the course</b>: it comes from general knowledge of the subject. Everything without the mark is in the lecture notes book, in an exam or in a class file. The book is from 2023/24, so if a slide of this term says something else, follow the slide.",
      "The students' list names two points for this chapter: <b>organizational culture</b> and <b>competitive advantage</b>. The table shows everything the papers have asked so far."
     ],
     "table": [
      [
       "Paper",
       "What it asked from this chapter"
      ],
      [
       "Final 2024/25",
       "Written, 5 marks: activities encompassed by supply chain management. Matching table: reengineering. True/False: definition of the value chain"
      ],
      [
       "Final 2025/26",
       "Choice: reengineering. True/False: IS can give a competitive advantage; only large corporations use IS; IS has no impact on customer service; definition of the value chain; the five primary activities"
      ],
      [
       "Summer 2026/27",
       "Choices: relationship between IS and organizations; organizational culture; an example of a competitive advantage through IS"
      ]
     ]
    },
    {
     "h": "Organizations and information systems",
     "pts": [
      "<b>Organization:</b> a <b>group of people</b> that is <b>structured and managed</b> to meet its <b>mission or set of group goals</b>. \"Structured\" means there are defined relationships between the members, with roles, responsibilities and authority. The main goal of an organization is to <b>provide value to a stakeholder</b>: a customer, supplier, partner, shareholder or employee.",
      "<b>General model of an organization (Figure 2.1):</b> an organization is an <b>open system</b>: it affects its environment and is affected by it.<br>(1) <b>Inputs</b>: capital, equipment, facilities, materials, supplies, labor, knowledge.<br>(2) <b>Transformation process</b>: alteration, manufacture, transportation, storage.<br>(3) <b>Outputs</b>: goods, services.<br>(4) <b>Monitoring and control</b> takes <b>feedback</b> data and sends back <b>corrective actions</b>.<br>(5) <b>Environment</b> around it: customers, suppliers, technology, competition, shareholders, governments, the economy, business partners, the industry.",
      "<b>Relationship between IS and organizations (Summer 2026/27):</b> organizations <b>use information systems to improve business operations</b>. The first lecture says it as: businesses can use information systems to increase revenues and reduce costs.",
      "<b>IS and customer service:</b> information systems improve it, for example by online ordering, order tracking and faster answers. So \"IS usage has <b>no</b> impact on customer service\" is <b>false</b> (Exam 2025/26).",
      "<b>Who uses them:</b> organizations of <b>every size</b>, and individuals too. \"<b>Only</b> large corporations use information systems\" is <b>false</b> (Exam 2025/26).",
      "<b>Two views of the role of an IS:</b> in the <b>traditional</b> view the IS is <b>external</b> to the process and serves to monitor or control it; in the <b>contemporary</b> view the IS is so intimately involved that it is <b>part of the process itself</b>: it provides input, aids the transformation, or produces output.",
      "<b>Efficiency</b> is output compared with the resources consumed; <b>effectiveness</b> is how far the system achieves its goals ‡.",
      "<b>Virtual team:</b> a group of individuals whose members are <b>distributed geographically</b>, but who <b>collaborate and complete work through information systems</b>. The members can be from one organization or from several. Example: a design team in three countries that meets by video and shares files online."
     ],
     "fig": [
      "is-org-system"
     ],
     "figAt": {
      "is-org-system": 5
     },
     "figH": {
      "is-org-system": "The organization as a system: is the IS outside or inside?"
     }
    },
    {
     "h": "The value chain",
     "pts": [
      "<b>Value chain:</b> a series of activities that an organization performs to transform inputs into outputs in such a way that <b>the value of the input is increased</b> (word for word in the finals of 2024/25 and 2025/26: True). It was first described by <b>Michael Porter</b> in a 1985 Harvard Business Review article.",
      "The key words are <b>series of activities</b>, <b>inputs into outputs</b> and <b>value increased</b>. If a sentence says the value is decreased or only kept the same, it is false.",
      "<b>Primary activities</b> (five), with the details of Figure 2.2:<br>(1) <b>inbound logistics</b>: suppliers, raw material, transportation, storage<br>(2) <b>operations</b>: receiving, storage, manufacturing<br>(3) <b>outbound logistics</b>: storage, shipping<br>(4) <b>marketing and sales</b>: advertising, promoting, selling<br>(5) <b>service</b>: customer service.<br>They are directly concerned with the <b>creation and/or delivery</b> of the product or service.",
      "<b>Support activities</b> (four) help the primary ones: (1) <b>technology infrastructure</b> (research and development, plus the IS hardware, software, databases and networks), (2) <b>human resource management</b>, (3) <b>accounting and finance</b>, (4) <b>procurement</b>. Other textbooks write \"firm infrastructure\" and \"technology development\" ‡; use the names of the class book.",
      "<b>Example (a bakery) ‡:</b> flour worth little becomes bread worth more, because each step (receiving, baking, delivering, selling, serving the customer) adds something the customer pays for. The book's own example is a gift wrapped by the shop: the customer pays more for it. The value chain also fits <b>service companies</b>, such as restaurants, tax preparers, publishers and law firms.",
      "<b>IS along the chain ‡:</b> the table gives one system for each primary activity."
     ],
     "table": [
      [
       "Primary activity",
       "What happens",
       "IS example ‡"
      ],
      [
       "Inbound logistics",
       "Receiving and storing the materials",
       "Inventory tracking"
      ],
      [
       "Operations",
       "Turning the materials into products",
       "Production and machine control"
      ],
      [
       "Outbound logistics",
       "Storing finished products and delivering them",
       "Shipment planning and tracking"
      ],
      [
       "Marketing and sales",
       "Making customers want the product and selling it",
       "Web site and online ordering"
      ],
      [
       "Service",
       "Helping the customer after the sale",
       "Customer relationship management (CRM)"
      ]
     ],
     "fig": [
      "is-value-chain"
     ],
     "figAt": {
      "is-value-chain": 4
     },
     "figH": {
      "is-value-chain": "From flour to bread: the value grows at every step"
     }
    },
    {
     "h": "Supply chain management (the 5-mark question)",
     "pts": [
      "<b>Supply chain management (SCM)</b> encompasses <b>all the activities required to get the right product into the right consumer's hands, in the right quantity, at the right time and at the right cost</b>, from the identification of suppliers and the acquisition of raw materials through manufacture and customer delivery.",
      "<b>Two flows link the organizations of a supply chain:</b><br>(1) <b>physical flows</b>: the transformation, movement and storage of supplies and raw materials<br>(2) <b>information flows</b>: they let the members communicate their plans, coordinate their work, and manage the flow of goods up and down the chain.<br>Example (Figure 2.3): a car maker's suppliers can see its inventory system and send new parts automatically.",
      "<b>The figure to draw</b> (Lecture 7, Figure 4.15, Use of Integrated Supply Chain Management Software) has <b>eight boxes joined by arrows, in this order</b>. The figure's caption is \"Integrated Enterprise Software to Support Supply Chain Management\".",
      "<b>Eight steps or five activities?</b> Both are right. The exam of 2025/26 gives the short list: inbound logistics, operations, outbound logistics, marketing and sales, and service. The table shows how the eight boxes fit into the five.",
      "<b>What SCM decides ‡:</b> (1) which supplies are required, (2) what quantities are needed to meet customer demand, (3) how the supplies are processed into finished goods and services, (4) how the shipment of supplies and products to customers is scheduled, monitored and controlled.",
      "<b>Upstream</b> is the side of the raw materials and inbound logistics; <b>downstream</b> is the side of the finished product, from its storage to the customer ‡.",
      "<b>Supply chain or value chain?</b> The value chain looks at how each activity <b>adds value</b> inside an organization; the supply chain looks at the <b>flow of the goods</b> and usually crosses several companies: suppliers, manufacturer, distributors ‡. The lecture notes book says that in a manufacturing organization the supply chain is a <b>key value chain</b> with these five primary activities, so the exam's sentence \"primary activities of supply chain management include inbound logistics, ...\" is <b>true</b>.",
      "<b>Customer relationship management (CRM)</b> programs help a company manage all aspects of its dealings with customers: marketing, sales, service, and collecting feedback to improve products ‡."
     ],
     "formula": [
      "Raw materials",
      "-> Inbound logistics",
      "-> Warehouse and storage",
      "-> Production",
      "-> Finished product storage",
      "-> Outbound logistics",
      "-> Marketing and sales",
      "-> Customer service"
     ],
     "table": [
      [
       "Short list (Exam 2025/26)",
       "Boxes of Figure 4.15"
      ],
      [
       "Inbound logistics",
       "Raw materials, inbound logistics, warehouse and storage"
      ],
      [
       "Operations",
       "Production"
      ],
      [
       "Outbound logistics",
       "Finished product storage, outbound logistics"
      ],
      [
       "Marketing and sales",
       "Marketing and sales"
      ],
      [
       "Service",
       "Customer service"
      ]
     ],
     "fig": [
      "is-supply-chain"
     ],
     "figAt": {
      "is-supply-chain": 2
     },
     "figH": {
      "is-supply-chain": "Draw it box by box: the eight boxes"
     }
    },
    {
     "h": "Organizational culture, structure and change",
     "pts": [
      "<b>Culture</b> is a set of major understandings and assumptions <b>shared by a group</b>. <b>Organizational culture:</b> the <b>major understandings and assumptions</b> for a business or organization; the students' list before the 2026/27 exam adds \"that <b>influence its information systems</b>\". It can include common beliefs, values and approaches to decision making, and it is often <b>not stated or documented</b>.",
      "The summer paper of 2026/27 words it as <b>shared values, beliefs, and behaviors within an organization</b>. Both wordings mean the same thing, so recognise either one.",
      "Culture is <b>not</b> equipment, financial reports or the number of employees: those were the wrong choices in the exam.",
      "<b>Why it matters to an IS ‡:</b> if employees are used to paper and distrust computers, a good new system can still fail; if they share the habit of using data, the same system succeeds.",
      "<b>Organizational structure ‡:</b> the organizational subunits and the way they relate to the overall organization. Types: <b>traditional</b> (hierarchical, by function), <b>project</b> (around products or services), <b>team</b> (work groups) and <b>virtual</b> (people or units in different places linked by technology). A <b>flat</b> structure has fewer levels of management.",
      "<b>Organizational change:</b> how organizations <b>successfully plan for, implement and handle change</b>. The causes can be <b>internal</b> (such as the employees) or <b>external</b> (competitors, stockholders, laws, community regulations, natural disasters, the economy). A change succeeds only when people <b>accept the need for it</b> and believe that it helps them work or serves customers better; otherwise they resist the new system.<br>A well-known change model has three stages ‡: <b>unfreezing</b> (leaving old habits), <b>moving</b> (learning new methods), <b>refreezing</b> (making the new way normal).",
      "<b>Innovation:</b> the application of <b>new ideas</b> to the products, processes and activities of a firm, leading to <b>increased value</b>. It may be sustaining or disruptive. <b>Sustaining</b> innovation improves an existing product; <b>disruptive</b> innovation starts simpler or weaker, improves, and can replace the old product (digital cameras replaced film) ‡.",
      "<b>Organizational learning:</b> with time, organizations <b>adapt to new conditions or alter their practices</b>. The changes can be small and continuous (continuous improvement) or radical (reengineering)."
     ],
     "fig": [
      "is-structures",
      "is-change"
     ],
     "figAt": {
      "is-structures": 4,
      "is-change": 5
     },
     "figH": {
      "is-structures": "Four structures: how the people are connected",
      "is-change": "Unfreezing, moving, refreezing"
     }
    },
    {
     "h": "Reengineering and continuous improvement",
     "pts": [
      "<b>Reengineering</b> (business process redesign, business process reengineering): the <b>fundamental rethinking and radical redesign of business processes</b> to achieve improvements in <b>cost, quality, speed and service</b> (asked in the finals of 2024/25 and 2025/26).",
      "<b>The book's wording of reengineering</b> (also called process redesign or business process reengineering, BPR): it involves the <b>radical redesign of business processes, organizational structures, information systems, and values of the organization</b> to achieve a <b>breakthrough in business results</b>. Figure 2.5 joins these four things by two-way arrows. It can reduce delivery time, increase quality and customer satisfaction, and raise revenues. The exam uses the sentence above; both are right.",
      "The key words are <b>fundamental</b>, <b>radical</b> and <b>redesign</b>. The four targets are cost, quality, speed, service.",
      "<b>Continuous improvement</b> (<b>Kaizen</b>, a Japanese word): a form of innovation that <b>constantly seeks ways to improve business processes and add value to products and services</b>. The change is small, gradual and never stops.",
      "<b>How to choose in an exam:</b> \"radical\", \"rethinking\", \"from the beginning\" point to reengineering; \"constantly\", \"gradual\", \"small steps\" point to continuous improvement ‡.",
      "<b>Example ‡:</b> a university cancels the paper registration queue and builds online registration with new steps: reengineering. The same university shortens one form every term: continuous improvement.",
      "<b>Quality ‡</b> is the ability of a product or service to meet or exceed customer expectations. <b>Total quality management (TQM)</b> is a commitment to quality across the whole organization; <b>Six Sigma</b> is a statistical method that aims at almost no defects."
     ],
     "table": [
      [
       "Point ‡",
       "Reengineering",
       "Continuous improvement"
      ],
      [
       "Size of the change",
       "Radical: often designed again from the beginning",
       "Small steps that improve the existing process"
      ],
      [
       "Who drives it",
       "Top-down: needs the senior managers",
       "Can start bottom-up, from the workers"
      ],
      [
       "Scope",
       "Broad, across departments",
       "Narrower, one process or area"
      ],
      [
       "Goal",
       "A major breakthrough",
       "Continuous, gradual gains"
      ]
     ],
     "fig": [
      "is-reengineering"
     ],
     "figAt": {
      "is-reengineering": 4
     },
     "figH": {
      "is-reengineering": "One big jump or many small steps?"
     }
    },
    {
     "h": "Outsourcing, on-demand computing and downsizing",
     "pts": [
      "<b>Outsourcing:</b> a <b>long-term business arrangement</b> in which a company <b>contracts for services with an outside organization that has expertise</b> in providing a specific function. It lets the company <b>focus on its core business</b>, on what it does best (Lecture 2 says the same for systems development). Often outsourced: call centers, payroll, IS operations, computer support, security.",
      "<b>Benefits:</b> focus on the core business, and the work can be done <b>better, faster and cheaper</b> by experts. <b>Risks ‡:</b> less control, less flexibility, loss of in-house knowledge.<br><b>Offshore outsourcing:</b> the organization that provides the service is in a <b>different country</b>.",
      "Outsourcing is an <b>option</b>, not a rule: \"system development projects should <b>always</b> be outsourced\" is <b>false</b> (Exam 2024/25, filed under Lecture 2).",
      "<b>On-demand computing ‡</b> (on-demand business, utility computing): contracting for computer resources so that the company can respond quickly as its need for them varies. It pays for what it uses, as with electricity.",
      "<b>Downsizing</b> (rightsizing): <b>reducing the number of employees to cut costs</b>. Side effects can be lower quality and low morale among the employees who stay.",
      "<b>Do not mix them ‡:</b> outsourcing moves the <b>work</b> outside, on-demand computing rents <b>computer power</b>, downsizing cuts <b>jobs</b>, reengineering changes the <b>process</b>."
     ],
     "fig": [
      "is-four-words"
     ],
     "figAt": {
      "is-four-words": 5
     },
     "figH": {
      "is-four-words": "Four words that get mixed up, on one company"
     }
    },
    {
     "h": "Competitive advantage and the five forces",
     "pts": [
      "<b>Competitive advantage:</b> a <b>long-term, significant benefit</b> to a company <b>over its competitors</b> (the students' list before the 2026/27 exam).",
      "<b>Example through an IS (Summer 2026/27):</b> improving customer service and reducing costs. Delays, less communication between departments and more paperwork are the opposite. \"IS can provide organizations with a competitive advantage\" is <b>true</b> (Exam 2025/26).",
      "The software lecture (Lecture 7) gives another case: <b>proprietary software</b> can give a company a competitive advantage by providing services or solving problems in a unique manner.",
      "<b>What influences it (students' list):</b> (1) competitive rivalry, (2) threat of new entrants, (3) bargaining power of customers. Porter's <b>five forces</b> model adds (4) threat of substitute products and services and (5) bargaining power of suppliers ‡.",
      "If an exam asks for the factors, write all five and start with the three of the list. The table explains each force.",
      "<b>Strategies to reach the advantage ‡:</b> cost leadership (lowest cost), differentiation (a different product), niche strategy (one small market), altering the industry structure (such as alliances), creating new products and services, improving existing ones.",
      "Many advantages through IS do not last by themselves: competitors can copy a system, so the company must keep improving it ‡."
     ],
     "table": [
      [
       "Force",
       "Question it asks",
       "Example ‡"
      ],
      [
       "Rivalry among existing competitors",
       "How strong is the fight today?",
       "Two food delivery apps cut prices"
      ],
      [
       "Threat of new entrants",
       "How easily can a new company enter?",
       "A new online shop opens at low cost"
      ],
      [
       "Bargaining power of customers (buyers)",
       "Can customers force better prices or service?",
       "They compare prices online and leave"
      ],
      [
       "Threat of substitutes ‡",
       "Can another kind of product do the same job?",
       "Streaming replaces DVD rental"
      ],
      [
       "Bargaining power of suppliers ‡",
       "Can suppliers raise prices or limit supply?",
       "One maker of a needed chip"
      ]
     ],
     "fig": [
      "is-five-forces"
     ],
     "figAt": {
      "is-five-forces": 4
     },
     "figH": {
      "is-five-forces": "The five forces: tap each one"
     }
    },
    {
     "h": "Measuring the value of an IS, and careers",
     "pts": [
      "<b>Productivity ‡:</b> a measure of the output achieved divided by the input required. Example: a consultant is paid for 40 hours a week and bills 30 of them to customers: 30 / 40 × 100% = <b>75%</b>.",
      "<b>Return on investment (ROI) ‡:</b> the additional profits or benefits generated as a percentage of the investment in IS technology. Example: a system costs 100,000 and brings 20,000 additional profit: 20,000 / 100,000 × 100% = <b>20%</b>.",
      "<b>Total cost of ownership (TCO) ‡:</b> the sum of all costs over the life of the information system, not only the price: hardware, software, support, training. Example: purchase 50,000 + training 10,000 + support 8,000 a year for 5 years = 50,000 + 10,000 + 40,000 = <b>100,000</b>.",
      "<b>Other measures ‡:</b> growth in earnings, market share, customer awareness and satisfaction.",
      "<b>The IS department has three main functions</b> (Figure 2.14):<br>(1) <b>operations</b>: running the equipment<br>(2) <b>development</b>: building and maintaining systems<br>(3) <b>support</b>: helping users and looking after the data.<br>The <b>CIO</b> is above all three, with the <b>CTO</b> under the CIO. The table shows who works where.",
      "<b>Two senior jobs:</b> the <b>chief information officer (CIO)</b> uses the IS department's equipment and personnel to help the organization attain its goals. The <b>chief technology officer (CTO)</b> works under the CIO and looks after the networks and related equipment.",
      "<b>Shadow IT:</b> information systems and solutions <b>built and used by departments other than the IS department</b>. Example: a sales team that starts using an online tool without telling the IS department.<br><b>Certification:</b> a process for testing skills and knowledge that ends with a statement by the certifying authority that the person can perform certain tasks. Examples: CISSP for security, and the Oracle certificates."
     ],
     "formula": [
      "Productivity = (Output / Input) x 100% ‡",
      "ROI = (Additional profit / Investment)",
      "      x 100% ‡",
      "TCO = sum of all costs over the",
      "      life of the system ‡"
     ],
     "table": [
      [
       "Function",
       "Jobs in Figure 2.14"
      ],
      [
       "Operations",
       "Data center manager, system operator, IS security analyst, LAN administrator (sets up and manages the local network)"
      ],
      [
       "Development",
       "Software developer, systems analyst (studies the needs and designs), programmer (writes the programs), Web developer"
      ],
      [
       "Support",
       "Database administrator (looks after the databases), help desk or system support specialist"
      ]
     ],
     "fig": [
      "is-measures"
     ],
     "figAt": {
      "is-measures": 2
     },
     "figH": {
      "is-measures": "Productivity, ROI and TCO: move the numbers"
     }
    }
   ],
   "cards": [
    [
     "Value chain",
     "A series of activities that an organization performs to transform inputs into outputs in such a way that the value of the input is increased."
    ],
    [
     "Five primary activities, in order",
     "Inbound logistics, operations, outbound logistics, marketing and sales, service."
    ],
    [
     "Support activities of the value chain",
     "Technology infrastructure (R&D, IS hardware, software, databases, networks), human resource management, accounting and finance, procurement."
    ],
    [
     "Supply chain management (SCM)",
     "All the activities required to get the right product into the right consumer's hands, in the right quantity, at the right time and at the right cost, from finding suppliers to customer delivery."
    ],
    [
     "The eight boxes of the supply chain figure",
     "Raw materials, inbound logistics, warehouse and storage, production, finished product storage, outbound logistics, marketing and sales, customer service."
    ],
    [
     "Organizational culture",
     "The major understandings and assumptions within an organization that influence its information systems; shared values, beliefs and behaviors."
    ],
    [
     "Reengineering",
     "The fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service."
    ],
    [
     "Continuous improvement",
     "Constantly seeking ways to improve business processes and add value to products and services"
    ],
    [
     "Competitive advantage",
     "A long-term, significant benefit to a company over its competitors."
    ],
    [
     "Three influences on competitive advantage in the students' list",
     "Competitive rivalry, threat of new entrants, bargaining power of customers."
    ],
    [
     "The two forces that complete Porter's five",
     "Threat of substitute products and services, and bargaining power of suppliers ‡"
    ],
    [
     "Relationship between IS and organizations",
     "Organizations use information systems to improve business operations."
    ],
    [
     "Outsourcing",
     "A long-term arrangement: a company contracts for services with an outside organization that has expertise in a specific function, and focuses on its core business."
    ],
    [
     "On-demand computing",
     "Contracting for computer resources so the company can respond quickly as its need for them varies; also called utility computing ‡"
    ],
    [
     "Downsizing",
     "Reducing the number of employees to cut costs"
    ],
    [
     "Organization",
     "A group of people that is structured and managed to meet its mission or set of group goals."
    ],
    [
     "Productivity",
     "Output achieved divided by input required, times 100% ‡"
    ],
    [
     "ROI",
     "Additional profits or benefits as a percentage of the investment in IS technology ‡"
    ],
    [
     "TCO",
     "Total cost of ownership: the sum of all costs over the life of the information system ‡"
    ],
    [
     "CIO",
     "Chief information officer: uses the IS department's equipment and personnel to help the organization attain its goals"
    ],
    [
     "Virtual team",
     "People in different places who collaborate and complete work through information systems."
    ],
    [
     "Traditional view and contemporary view of an IS",
     "Traditional: the IS is outside the process and monitors or controls it. Contemporary: the IS is part of the process itself."
    ],
    [
     "Three functions of the IS department",
     "Operations, development, support."
    ]
   ],
   "qa": [
    [
     "What are activities encompassed by supply chain management?",
     "SCM encompasses all the activities required to get the right product into the right consumer's hands, in the right quantity, at the right time and at the right cost, from the identification of suppliers and the acquisition of raw materials through manufacture and customer delivery. The activities in order are: 1) raw materials, 2) inbound logistics (receiving materials), 3) warehouse and storage, 4) production (operations), 5) finished product storage, 6) outbound logistics (delivery), 7) marketing and sales, 8) customer service. In short, the five primary activities are inbound logistics, operations, outbound logistics, marketing and sales, and service. Draw the eight boxes with arrows between them.",
     "Exam 2024/25"
    ],
    [
     "Define the value chain and list its primary and support activities.",
     "A value chain is a series of activities that an organization performs to transform inputs into outputs in such a way that the value of the input is increased. Primary activities: inbound logistics, operations, outbound logistics, marketing and sales, service. Support activities: technology infrastructure (including research and development), human resource management, accounting and finance, procurement."
    ],
    [
     "What is organizational culture, and why does it matter to an information system?",
     "Organizational culture is the major understandings and assumptions within an organization that influence its information systems. In other words, it is the shared values, beliefs and behaviors of its people. It matters because people decide whether a system is really used: a system that goes against the habits of the employees meets resistance, and one that fits the culture is accepted more easily ‡."
    ],
    [
     "Define competitive advantage. What influences it, and how can an information system provide it?",
     "Competitive advantage is a long-term, significant benefit to a company over its competitors. It is influenced by competitive rivalry, the threat of new entrants and the bargaining power of customers; the full five forces model adds the threat of substitutes and the bargaining power of suppliers ‡. An information system can provide it by improving customer service and reducing costs, for example with online ordering and order tracking."
    ],
    [
     "What is reengineering? Compare it with continuous improvement.",
     "Reengineering is the fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service. Continuous improvement is constantly seeking ways to improve business processes and add value to products and services; it is also called Kaizen. Reengineering is a radical change, driven from the top, broad across departments, and aims at a major breakthrough; continuous improvement is a series of small changes, often driven by the workers, narrow in scope, and aims at gradual gains ‡."
    ],
    [
     "How do organizations benefit from information systems? Is this only for large corporations?",
     "Organizations use information systems to improve business operations: to increase revenues, reduce costs, improve productivity and give better service to customers. This is not only for large corporations: small businesses and individuals use information systems too, for example a small shop that records its sales and stock."
    ],
    [
     "Differentiate between outsourcing, on-demand computing and downsizing.",
     "Outsourcing is a long-term arrangement in which a company contracts for services with an outside organization that has the expertise, so that it can focus on its core business. On-demand computing is contracting for computer resources that grow and shrink with the company's needs ‡. Downsizing is reducing the number of employees to cut costs. The first moves work outside, the second rents computer power, the third cuts jobs."
    ],
    [
     "A company pays 200,000 for a new information system and earns 30,000 additional profit from it. Calculate the ROI. Why is the purchase price alone not enough to judge the cost?",
     "ROI = additional profit / investment x 100% = 30,000 / 200,000 x 100% = 15% ‡. The purchase price is only a part of the cost: the total cost of ownership (TCO) is the sum of all costs over the life of the system, such as support, training, software and upgrades ‡."
    ],
    [
     "Describe the general model of an organization. What is the difference between the traditional and the contemporary view of the role of an information system in it?",
     "An organization is an open system: inputs (capital, equipment, facilities, materials, supplies, labor, knowledge) go through a transformation process (alteration, manufacture, transportation, storage) and become outputs (goods and services). A monitoring and control part receives feedback and sends corrective actions, and the environment (customers, suppliers, competition, governments, the economy) surrounds everything. In the traditional view the information system is external to the process and only monitors or controls it. In the contemporary view it is part of the process itself: it provides input, aids the transformation or produces output."
    ]
   ],
   "quiz": [
    {
     "q": "In a value chain, what should happen to the inputs as they pass through the activities?",
     "o": [
      [
       "Their value is reduced by the cost of each activity",
       "Each activity does cost money, but the definition says the value of the input is increased, not reduced."
      ],
      [
       "They are stored without any change",
       "Storage is only one step; a value chain transforms the inputs into outputs."
      ],
      [
       "Their value is increased",
       "Correct. The activities transform inputs into outputs in such a way that the value of the input is increased."
      ],
      [
       "They are sent to a competitor",
       "Competitors belong to the topic of competitive advantage; they are not a step of the value chain."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the supply chain figure, which step comes immediately after Production?",
     "o": [
      [
       "Outbound logistics",
       "Outbound logistics comes one step later, after the finished products have been stored."
      ],
      [
       "Finished product storage",
       "Correct. The figure goes from production to finished product storage, then to outbound logistics."
      ],
      [
       "Warehouse and storage",
       "This storage is for the incoming materials, so it comes just before production, not after it."
      ],
      [
       "Inbound logistics",
       "Inbound logistics brings the raw materials in, two steps before production."
      ]
     ],
     "a": 1
    },
    {
     "q": "Receiving raw materials from suppliers belongs to which primary activity?",
     "o": [
      [
       "Inbound logistics",
       "Correct. Inbound means coming in: the materials enter the company and are received."
      ],
      [
       "Outbound logistics",
       "Outbound logistics is the opposite direction: finished products leave for the customers."
      ],
      [
       "Operations",
       "Operations start after the materials have arrived, and turn them into products."
      ],
      [
       "Marketing and sales",
       "Marketing and sales deal with customers who buy the product, not with suppliers who send materials."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which of the following is a support activity, not a primary activity?",
     "o": [
      [
       "Outbound logistics",
       "Delivering the products is one of the five primary activities."
      ],
      [
       "Service",
       "Helping customers after the sale is the last of the five primary activities."
      ],
      [
       "Operations",
       "Operations, which turn the materials into products, are a primary activity."
      ],
      [
       "Human resource management",
       "Correct. Hiring and training staff supports all the primary activities; it is not one of the five."
      ]
     ],
     "a": 3
    },
    {
     "q": "Reengineering aims at improvements in cost, quality, speed and:",
     "o": [
      [
       "culture",
       "Culture may affect how reengineering succeeds, but it is not one of the four targets in the definition."
      ],
      [
       "service",
       "Correct. The four targets of the definition are cost, quality, speed and service."
      ],
      [
       "storage",
       "Storage is a step of the supply chain or an activity of an IS, not a target of reengineering."
      ],
      [
       "rivalry",
       "Rivalry is one of the forces that influence competitive advantage, not a target of redesign."
      ]
     ],
     "a": 1
    },
    {
     "q": "A company asks its workers to suggest one small improvement to their process every week. This is an example of:",
     "o": [
      [
       "reengineering",
       "Reengineering is a radical redesign from the beginning; small weekly steps are the opposite style."
      ],
      [
       "downsizing",
       "Downsizing reduces the number of employees; nobody loses a job in this example."
      ],
      [
       "continuous improvement",
       "Correct. Constant, small, gradual improvements that come from the workers are continuous improvement."
      ],
      [
       "outsourcing",
       "Outsourcing gives the work to an outside company; here the company's own workers improve it."
      ]
     ],
     "a": 2
    },
    {
     "q": "A company lets a specialized firm run its payroll so that it can focus on what it does best. This is:",
     "o": [
      [
       "outsourcing",
       "Correct. Delegating a function to a company with the expertise, to focus on your own strength, is outsourcing."
      ],
      [
       "reengineering",
       "The process may stay exactly the same; only who does the work has changed, so nothing was radically redesigned."
      ],
      [
       "supply chain management",
       "SCM follows goods from raw materials to the customer; payroll is not a flow of goods."
      ],
      [
       "organizational culture",
       "Culture is shared values and beliefs, not a contract with another company."
      ]
     ],
     "a": 0
    },
    {
     "q": "True or false: A short discount that raises sales for one week is a competitive advantage according to the definition.",
     "o": [
      [
       "True",
       "One week is not long-term, and competitors can copy a discount at once, so two parts of the definition are missing."
      ],
      [
       "False",
       "Correct. A competitive advantage is a long-term and significant benefit over competitors, not a temporary rise."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which group contains only factors that influence competitive advantage in the students' list for the exam?",
     "o": [
      [
       "Input, processing, output",
       "These are activities of an information system, not pressures from the market."
      ],
      [
       "Values, beliefs, behaviors",
       "These three describe organizational culture, which is the other point of the list."
      ],
      [
       "Cost, quality, speed",
       "These are targets of reengineering (with service), not forces in the market."
      ],
      [
       "Competitive rivalry, threat of new entrants, bargaining power of customers",
       "Correct. These are exactly the three influences that the list gives."
      ]
     ],
     "a": 3
    },
    {
     "q": "New online shops can open in your market quickly and at low cost. Which force is strong here?",
     "o": [
      [
       "Bargaining power of suppliers",
       "Suppliers sell to you; the shops here are new competitors that enter the market."
      ],
      [
       "Bargaining power of customers",
       "This force is customers pressing for better prices; the example speaks about new companies."
      ],
      [
       "Threat of new entrants",
       "Correct. Easy and cheap entry means that new competitors can appear at any time."
      ],
      [
       "Threat of substitutes",
       "A substitute is a different kind of product that does the same job; these are the same kind of shops."
      ]
     ],
     "a": 2
    },
    {
     "q": "Employees of a hospital believe that paper files are safer, so they avoid the new system. The problem comes mainly from:",
     "o": [
      [
       "total cost of ownership",
       "TCO is the sum of the costs of a system over its life; nothing here is about money."
      ],
      [
       "organizational culture",
       "Correct. A shared belief of the employees influences how the information system is used."
      ],
      [
       "the value chain",
       "The value chain is a series of activities that add value, not the beliefs of the staff."
      ],
      [
       "on-demand computing",
       "On-demand computing is renting computer resources as needed; it does not explain the behavior of people."
      ]
     ],
     "a": 1
    },
    {
     "q": "A system cost 80,000 and brought 20,000 of additional profit. What is its return on investment (ROI)?",
     "o": [
      [
       "25%",
       "Correct. ROI = additional profit / investment = 20,000 / 80,000 × 100% = 25% ‡."
      ],
      [
       "400%",
       "This divides upside down: 80,000 / 20,000. The investment belongs in the denominator."
      ],
      [
       "20%",
       "This divides by the sum 100,000 (80,000 + 20,000) instead of by the investment only."
      ],
      [
       "75%",
       "This is (80,000 - 20,000) / 80,000, the part of the cost not yet covered, not the return."
      ]
     ],
     "a": 0
    },
    {
     "q": "A small bakery uses a simple program to record sales and order flour. Which statement is right?",
     "o": [
      [
       "It is too small to have an information system",
       "Size does not matter: organizations of every size use information systems."
      ],
      [
       "It has hardware but no information system",
       "It collects data, processes it and uses the result to order flour, and that is an information system."
      ],
      [
       "It uses an information system to improve its operations",
       "Correct. Recording sales and ordering stock with a system is using an IS to improve business operations."
      ],
      [
       "It uses the program only to manufacture hardware",
       "Manufacturing computer hardware is not the purpose of any information system, and a bakery makes bread."
      ]
     ],
     "a": 2
    },
    {
     "q": "True or false: In the supply chain figure, Marketing and Sales comes before Customer Service.",
     "o": [
      [
       "True",
       "Correct. The last three boxes are outbound logistics, marketing and sales, and customer service."
      ],
      [
       "False",
       "The figure ends with customer service; the arrow goes from marketing and sales to it, not the other way."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which list gives the four support activities of the value chain in the class lecture notes book?",
     "o": [
      [
       "Inbound logistics, operations, outbound logistics, service",
       "These are four of the five primary activities; only marketing and sales is missing."
      ],
      [
       "Technology infrastructure, human resource management, accounting and finance, procurement",
       "Correct. These four support the primary activities but do not make or deliver the product themselves."
      ],
      [
       "Operations, development, support, management",
       "Operations, development and support are the three functions of the IS department, not of the value chain."
      ],
      [
       "Cost, quality, speed, service",
       "These are the four targets of reengineering in the exam sentence, not activities."
      ]
     ],
     "a": 1
    },
    {
     "q": "Five people in five cities write one report together, using video meetings and shared online files. They are a:",
     "o": [
      [
       "shadow IT department",
       "Shadow IT means systems built by departments other than the IS department; it is not a kind of team."
      ],
      [
       "value chain",
       "A value chain is a series of activities that increases the value of an input, not a group of people."
      ],
      [
       "downsized organization",
       "Downsizing reduces the number of employees; nobody is dismissed here."
      ],
      [
       "virtual team",
       "Correct. The members are distributed geographically and complete the work through information systems."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the relationship between Information Systems and organizations?",
     "o": [
      [
       "Information systems have no effect on organizations.",
       "Information systems increase revenues, reduce costs and support decisions, so they clearly affect the organization."
      ],
      [
       "organizations use information systems to improve business operations.",
       "Correct. Businesses can use information systems to increase revenues and reduce costs (L1, Introduction), so organizations use them to improve business operations. The topic belongs to Chapter 2 (L3)."
      ],
      [
       "Information systems only support computer technicians.",
       "They are used by sales representatives, managers, financial advisors and many others, not only by technicians."
      ],
      [
       "organizations cannot operate without the Internet.",
       "This is an exaggeration and it speaks about the Internet, not about information systems; an IS can even be manual."
      ]
     ],
     "a": 1,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "What is organizational culture?",
     "o": [
      [
       "shared values, beliefs, and behaviors within an organization",
       "Correct. Organizational culture is the set of major understandings and assumptions shared within an organization, which influences its information systems (exam revision points for Chapter 2; L3). Shared values, beliefs and behaviors express the same idea."
      ],
      [
       "the computer equipment used by employees",
       "Computer equipment is hardware, a physical component of a CBIS, not a set of shared ideas."
      ],
      [
       "the organization's financial reports",
       "Financial reports are an output of an information system, not the values of the people."
      ],
      [
       "The number of employees in a company",
       "The number of employees measures the size of the company and says nothing about how people think and behave."
      ]
     ],
     "a": 0,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Which of the following is an example of a competitive advantage provided by Information Systems?",
     "o": [
      [
       "increasing processing delays",
       "Longer delays make the service worse, so they help the competitors."
      ],
      [
       "reducing communication between departments",
       "Information systems should improve communication between departments; reducing it is a disadvantage."
      ],
      [
       "increasing manual paperwork",
       "More manual paperwork means more time, cost and errors, the problem that an IS removes."
      ],
      [
       "improving customer service and reducing costs",
       "Correct. A competitive advantage is a significant, long-term benefit to a company over its competitors (Chapter 2; L3). Better customer service at lower cost gives exactly that."
      ]
     ],
     "a": 3,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service is called:",
     "o": [
      [
       "Outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Reengineering",
       "Correct. Reengineering (business process redesign) is the fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service (L3). The lecture notes book of 2023/24 says it as the radical redesign of business processes, organizational structures, information systems and values to achieve a breakthrough in business results. The key words are 'radical redesign'."
      ],
      [
       "supply chain",
       "The supply chain is the path of goods from raw materials to the customer; it is what may be redesigned, not the redesign itself."
      ],
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Information systems can provide organizations with a competitive advantage.",
     "o": [
      [
       "True",
       "Correct. An information system can increase revenues, reduce costs and improve service, which can give a long-term benefit over competitors (L1, Introduction; Chapter 2, L3). The software lecture says the same about proprietary software."
      ],
      [
       "False",
       "The course says the opposite: better service and lower cost through an IS are the examples of competitive advantage."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Only large corporations use information systems.",
     "o": [
      [
       "True",
       "A small shop that records its sales already uses an information system, and an IS can even be manual."
      ],
      [
       "False",
       "Correct. Information systems are used by people and organizations of every size: sales representatives, managers, financial advisors, ATMs, course reservation systems (L1). The word 'Only' makes it false."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "IS usage has no impact on customer service.",
     "o": [
      [
       "True",
       "Online ordering, order tracking and extranets for customers all change the service, so 'no impact' cannot be right."
      ],
      [
       "False",
       "Correct. Information systems can improve productivity and provide better service (L4, Why Learn About Hardware?), and better customer service is a typical benefit of an IS."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Value chain is a series of activities that an organization performs to transform inputs into outputs in such a way that the value of the input is increased.",
     "o": [
      [
       "True",
       "Correct. This is, word for word, the definition of the value chain in the lecture notes book of 2023/24 (Chapter 2, L3): each activity adds value to the input until it becomes the output."
      ],
      [
       "False",
       "Nothing in the sentence was changed from the definition: a series of activities, inputs to outputs, and value increased."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2024/25"
    },
    {
     "q": "Primary activities of supply chain management include inbound logistics, operations, outbound logistics, marketing and sales, and service.",
     "o": [
      [
       "True",
       "Correct. These are the five primary activities (Chapter 2, L3). The lecture notes book of 2023/24 says that in a manufacturing organization the supply chain is a key value chain with exactly these primary activities, and the software lecture's supply chain figure shows the same steps. Some books attach the list to the value chain, but the statement is still true."
      ],
      [
       "False",
       "All five names are correct; support activities, such as procurement and human resource management, are not in the list."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Fill the table with the correct term: <i>Fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service.</i>",
     "o": [
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ],
      [
       "parallel computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "SRAM",
       "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches."
      ],
      [
       "Reengineering",
       "Correct. Reengineering (business process redesign) is the fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service (L3). The lecture notes book of 2023/24 says it as the radical redesign of business processes, organizational structures, information systems and values to achieve a breakthrough in business results. The key words are 'radical redesign'."
      ],
      [
       "outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Virtual memory",
       "Virtual memory swaps parts of programs and data between memory and magnetic disks."
      ],
      [
       "Middleware",
       "Middleware provides messaging services so that different applications can communicate and exchange data."
      ],
      [
       "Data Mining",
       "Data mining is the automated discovery of patterns and relationships in a data warehouse."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ]
     ],
     "a": 4,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 4,
   "title": "Chapter 3 (part 1): CPU, Memory and Processing",
   "notes": [
    {
     "h": "Why learn about hardware, and what hardware is",
     "pts": [
      "<b>Why learn about hardware?</b> It can improve productivity, increase revenue, reduce costs, and provide better service.",
      "<b>Managers are expected to know about hardware</b> for two reasons: (1) to help define business needs, (2) to ask questions and evaluate options when buying equipment.",
      "<b>Hardware</b> (definition): any machinery (most of which use digital circuits) that assists in the <b>input, processing, storage, and output</b> activities of an information system.",
      "When making hardware decisions, businesses must consider how the hardware can support: (1) the <b>objectives of the information system</b>, (2) the <b>goals of the organization</b>.",
      "<b>Computer systems: integrating the power of technology.</b> Choosing the right computer hardware requires understanding its relationship to the information system and the needs of the organization.",
      "Hardware objectives are <b>subordinate to, but supportive of</b>, the information system and the current and future needs of the organization. In plain words: the needs come first, and the hardware is chosen to serve them."
     ]
    },
    {
     "h": "The six hardware components and Figure 3.1",
     "pts": [
      "The lecture lists <b>six</b> hardware components: (1) central processing unit (CPU), (2) input devices, (3) output devices, (4) communications devices, (5) primary storage devices, (6) secondary storage devices.",
      "<b>Figure 3.1</b>: the <b>processing device</b> is the box in the middle. Inside it are the control unit and the arithmetic/logic unit side by side, the register storage area under them, and the memory (primary storage) in its own box. Four boxes surround it, each joined to it by a <b>two-way arrow</b>: communications devices, input devices, output devices and secondary storage.<pre>        Communications devices\n                  ↕\n        ┌──────────────────┐\n        │Processing device │\n        │┌───────┬────────┐│\n Input  ││Control│ Arith. ││ Output\ndevices↔││ unit  │ /logic ││↔devices\n        │├───────┴────────┤│\n        ││ Register area  ││\n        │└────────────────┘│\n        │┌────────────────┐│\n        ││Memory (primary)││\n        │└────────────────┘│\n        └──────────────────┘\n                  ↕\n          Secondary storage</pre>",
      "<b>Four fundamental components of every computer</b> (Sheet 2, B1): CPU, memory, bus, and input/output devices.",
      "<b>Computer bus</b> (Sheet 2, B2): the set of electronic circuits used to route data and instructions to and from the various components of a computer. The slides name the bus only inside \"massively parallel processing\"; this definition is from the solved sheet."
     ],
     "fig": [
      "is-fig31"
     ],
     "figAt": {
      "is-fig31": 1
     },
     "figH": {
      "is-fig31": "Build Figure 3.1: six components, two-way arrows"
     }
    },
    {
     "h": "Inside the CPU: ALU, control unit, registers",
     "pts": [
      "<b>Central processing unit (CPU)</b>: the part of the computer that <b>sequences and executes instructions</b> (Sheet 2 and the midterms). It consists of the arithmetic/logic unit, the control unit, and the register areas.",
      "<b>Arithmetic/logic unit (ALU)</b>: performs <b>mathematical calculations</b> and makes <b>logical comparisons</b>. Example: adding two prices, or testing whether one price is greater than another.",
      "<b>Control unit</b> (learn it word for word): <b>sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices.</b>",
      "<b>Registers</b>: high-speed storage areas (inside the CPU).",
      "<b>Primary storage</b> (main memory): closely associated with the CPU. It holds program instructions and data immediately before or after the registers (solved sheet).",
      "<b>Exam trap</b>: \"decodes\" or \"coordinates\" means <b>control unit</b>; \"calculates\" or \"compares\" means <b>ALU</b>."
     ]
    },
    {
     "h": "The machine instruction cycle (with the diagram)",
     "pts": [
      "An instruction is executed in <b>four steps</b>: <b>Step 1: Fetch instruction. Step 2: Decode instruction. Step 3: Execute instruction. Step 4: Store results.</b>",
      "<b>Instruction phase (I-time) = steps 1 and 2.</b> The program's instructions and any necessary data are read into the processor (1). Then the instruction is decoded so the central processor can understand what to do (2).",
      "<b>Execution phase (E-time) = steps 3 and 4.</b> The ALU does what it is instructed to do, making either an arithmetic computation or a logical comparison (3). Then the results are stored in the registers or in memory (4).",
      "The instruction and execution phases together make up <b>one machine cycle</b>. Then the CPU repeats it for the next instruction.",
      "<b>Figure 3.2 (draw it in the exam)</b>: the control unit holds (2) Decode and I-time; the ALU holds (3) Execute and E-time; under them the registers, with (1) Fetch on the left and (4) Store on the right; the memory is below. The arrows make a circle: up from memory on the fetch side, down to memory on the store side.<pre>┌─────── Processing device ──────┐\n│ ┌─────────────┬──────────────┐ │\n│ │Control unit │     ALU      │ │\n│ │(2) Decode   │ (3) Execute  │ │\n│ │   I-Time    │   E-Time     │ │\n│ ├─────────────┴──────────────┤ │\n│ │(1) Fetch Registers (4)Store│ │\n│ └──↑─────────────────────↓───┘ │\n│ ┌──┴─────────────────────┴───┐ │\n│ │           Memory           │ │\n│ └────────────────────────────┘ │\n└────────────────────────────────┘</pre>",
      "The second figure (\"Machine Cycle\") says the same: Step 1 fetch instruction from memory, Step 2 (control unit) decode instructions into commands, Step 3 (ALU) execute commands, Step 4 store results in memory.",
      "<b>Example: total = price + tax.</b> (1) Fetch the \"add\" instruction and the two values from memory. (2) The control unit decodes it: \"this is an addition\". (3) The ALU adds. (4) The total is stored in a register or in memory."
     ],
     "fig": [
      "is-cycle"
     ],
     "figAt": {
      "is-cycle": 6
     },
     "figH": {
      "is-cycle": "One machine cycle, step by step: total = price + tax"
     }
    },
    {
     "h": "System unit and machine cycle time",
     "pts": [
      "<b>System unit</b>: houses the components responsible for processing (<b>the CPU and memory</b>). All other computer system devices are linked either directly or indirectly into the system unit housing.",
      "<b>Machine cycle time is measured in</b>: nanoseconds, picoseconds, or MIPS (millions of instructions per second).",
      "A nanosecond and a picosecond measure the <b>time</b> of a cycle, so <b>smaller is faster</b>. MIPS counts how many instructions are done in a second, so it is a <b>rate</b> and <b>larger is faster</b> ‡.",
      "1 nanosecond = 1,000 picoseconds ‡. So a cycle of 500 picoseconds (0.5 ns) is shorter, and faster, than a cycle of 2 nanoseconds."
     ],
     "table": [
      [
       "Unit",
       "Meaning"
      ],
      [
       "Nanosecond (ns)",
       "1 billionth of a second"
      ],
      [
       "Picosecond (ps)",
       "1 trillionth of a second"
      ],
      [
       "MIPS",
       "Millions of instructions per second"
      ]
     ]
    },
    {
     "h": "Clock speed and microcode",
     "pts": [
      "<b>Clock speed</b>: a series of electronic pulses produced at a predetermined rate that affects machine cycle time.",
      "It is often measured in <b>megahertz (MHz): millions of cycles per second</b>, or <b>gigahertz (GHz): billions of cycles per second</b>.",
      "<b>Lecture example</b>: a CPU with a clock speed of 3.2 GHz executes <b>3.2 billion cycles per second</b>.",
      "The slide adds: the clock rate (clock speed) typically refers to the frequency at which the <b>clock generator</b> of a processor can generate pulses, which are used to <b>synchronize the operations of its components</b>, and is used as an indicator of the processor's speed.",
      "<b>How it governs execution</b> (Sheet 2, B3): the steps of an instruction are completed on these pulses. The higher the clock speed, the shorter the interval between pulses, and the faster instructions can be completed.",
      "<b>Time of one clock cycle = 1 / clock speed</b> ‡. For 3.2 GHz: 1 / 3.2 = 0.3125 ns, about 312.5 ps. For 2 GHz: 0.5 ns = 500 ps.",
      "<b>Microcode</b>: predefined, elementary circuits and logical operations that the processor performs when it executes an instruction."
     ],
     "fig": [
      "is-clock"
     ],
     "figAt": {
      "is-clock": 5
     },
     "figH": {
      "is-clock": "Raise the clock speed and watch the cycle shrink"
     }
    },
    {
     "h": "Main memory, bits and bytes, storage units (Table 3.1)",
     "pts": [
      "<b>Main memory</b>: located physically close to the CPU, <b>but not on the CPU chip itself</b>. It rapidly provides data and instructions to the CPU.",
      "A <b>bit</b> is a <b>binary digit</b> (Exam 2025/26), 0 or 1. <b>Eight bits together form a byte (B).</b> Each unit in the table is <b>1,024 times</b> the one before it, because 2<sup>10</sup> = 1,024.",
      "Order from small to large: byte, KB, MB, GB, TB, PB, EB. So a <b>petabyte</b> is larger than a terabyte, which is larger than a gigabyte (Sheet 2, B6).",
      "Exam form: \"a unit equal to 1024 MB\" is <b>1 GB</b>; \"a unit equal to 1024 GB\" is <b>1 TB</b>.",
      "<b>Converting</b>: going to a smaller unit, multiply by 1,024 for each step; going to a larger unit, divide. 4 GB = 4 × 1,024 = 4,096 MB. 6,144 MB = 6,144 / 1,024 = 6 GB. 3 KB = 3 × 1,024 = 3,072 bytes = 3,072 × 8 = 24,576 bits.",
      "<b>Slide slip</b> ‡: Table 3.1 writes \"2<sup>10</sup> or <i>approximately</i> 1,024 bytes\" for the kilobyte. 2<sup>10</sup> is <b>exactly</b> 1,024; it is approximately 1,000."
     ],
     "table": [
      [
       "Name",
       "Abbreviation",
       "Number of bytes"
      ],
      [
       "Byte",
       "B",
       "1"
      ],
      [
       "Kilobyte",
       "KB",
       "2<sup>10</sup> = 1,024 bytes"
      ],
      [
       "Megabyte",
       "MB",
       "2<sup>20</sup> or 1,024 kilobytes (about 1 million)"
      ],
      [
       "Gigabyte",
       "GB",
       "2<sup>30</sup> or 1,024 megabytes (about 1 billion)"
      ],
      [
       "Terabyte",
       "TB",
       "2<sup>40</sup> or 1,024 gigabytes (about 1 trillion)"
      ],
      [
       "Petabyte",
       "PB",
       "2<sup>50</sup> or 1,024 terabytes (about 1 quadrillion)"
      ],
      [
       "Exabyte",
       "EB",
       "2<sup>60</sup> or 1,024 petabytes (about 1 billion billion, or 1 quintillion)"
      ]
     ],
     "fig": [
      "is-units"
     ],
     "figAt": {
      "is-units": 4
     },
     "figH": {
      "is-units": "Unit converter: multiply or divide by 1,024"
     }
    },
    {
     "h": "RAM and its types (both versions of the slides)",
     "pts": [
      "<b>Random access memory (RAM)</b>: <b>temporary and volatile</b>. Volatile means the contents are lost when the power goes off. It holds the programs and data being used now.",
      "<b>Two versions of the slides exist.</b> The lecture file lists <b>EDO, DRAM, SDRAM</b>. The newer class slides list <b>SRAM, DRAM, DDR SDRAM</b>, with definitions, and the exams quote these. In a written answer give the newer three with their definitions, then add SDRAM and EDO.",
      "<b>SRAM</b> and <b>DRAM</b> have almost the same sentence. Only the use differs: SRAM for <b>registers and caches</b>, DRAM for the <b>main memory</b>.",
      "The newer slide expands DDR SDRAM as \"double rate synchronous DRAM\"; the full name is <b>double data rate</b> synchronous DRAM."
     ],
     "table": [
      [
       "Type",
       "Name",
       "What it is",
       "Where it is listed"
      ],
      [
       "SRAM",
       "Static RAM",
       "Byte-addressable storage used for high-speed registers and caches",
       "Newer slides"
      ],
      [
       "DRAM",
       "Dynamic RAM",
       "Byte-addressable storage used for the main memory in a computer",
       "Both"
      ],
      [
       "SDRAM",
       "Synchronous DRAM",
       "DRAM that works in step with the clock ‡",
       "Both figures"
      ],
      [
       "DDR SDRAM",
       "Double data rate synchronous DRAM",
       "An improved form of DRAM that effectively doubles the rate at which data can be moved in and out of main memory",
       "Newer slides"
      ],
      [
       "EDO",
       "Extended Data Out",
       "An older type of DRAM ‡",
       "Lecture file"
      ]
     ]
    },
    {
     "h": "ROM and its types; RAM versus ROM (Figure 3.4)",
     "pts": [
      "<b>Read-only memory (ROM)</b>: <b>permanent and nonvolatile</b>. The contents stay when the power goes off.",
      "<b>Types of nonvolatile memory</b>: (1) <b>ROM</b> (read-only memory), (2) <b>PROM</b> (programmable read-only memory), (3) <b>EPROM</b> (erasable programmable read-only memory). The lecture notes book (2023/24) adds <b>EEPROM</b> (electrically erasable): the user can change it, one byte at a time.",
      "What the names mean ‡: ROM is written when it is made; PROM can be programmed once by the user; EPROM can be erased (with ultraviolet light) and programmed again.",
      "<b>Figure 3.4, basic types of memory chips</b>: memory types split into volatile (RAM) and nonvolatile (ROM). In the newer version of the figure SRAM takes the place of EDO.<pre>           Memory types\n        ┌───────┴────────┐\n     Volatile       Nonvolatile\n        │                │\n       RAM              ROM\n   ┌────┼────┐       ┌───┴───┐\n SDRAM DRAM EDO     PROM   EPROM\n         (newer: SRAM)</pre>",
      "<b>Fundamental difference</b> (Sheet 2, B7): RAM is volatile and stores data <b>temporarily</b>; ROM is nonvolatile and stores data <b>permanently</b>.",
      "A student note on one copy of the newer figure hangs \"cache memory\" from the nonvolatile branch. That is wrong ‡: cache is built from SRAM, so it is volatile."
     ],
     "table": [
      [
       "Point",
       "RAM",
       "ROM"
      ],
      [
       "Full name",
       "Random access memory",
       "Read-only memory"
      ],
      [
       "Nature",
       "Temporary and volatile",
       "Permanent and nonvolatile"
      ],
      [
       "Power off",
       "Contents are lost",
       "Contents stay"
      ],
      [
       "Operation",
       "Read and write ‡",
       "Read only in normal use ‡"
      ],
      [
       "Use",
       "Programs and data in use now",
       "Fixed instructions, such as the start-up instructions"
      ],
      [
       "Types",
       "SRAM, DRAM, DDR SDRAM (lecture file: EDO, DRAM, SDRAM)",
       "ROM, PROM, EPROM"
      ]
     ],
     "fig": [
      "is-ramrom"
     ],
     "figAt": {
      "is-ramrom": 3
     },
     "figH": {
      "is-ramrom": "Pull the plug: what happens to RAM and ROM?"
     }
    },
    {
     "h": "Cache memory and Figure 3.5",
     "pts": [
      "<b>Cache memory</b>: high-speed memory that a processor can access <b>more rapidly than main memory</b>.",
      "<b>How it is used</b> (Sheet 2, B8): frequently used data is kept in the cache instead of slower memory such as RAM. The cache holds less data, so the CPU finds the needed data and instructions more quickly, and the overall performance improves.",
      "<b>Figure 3.5</b>: the CPU, the cache controller, the cache memory and the main memory are connected. The <b>cache controller</b> checks the request. <b>Hit</b>: the data is in the cache and is taken from there. <b>Miss</b>: it is not there, so it is brought from main memory.",
      "The figure writes \"typically 256 KB or more\" for the cache and \"typically 4 MB\" for main memory. These sizes are old; today's are much larger ‡. The idea to keep: <b>cache is smaller and faster than main memory</b>.",
      "<b>L1</b> is the fastest type of cache memory built into a computer, faster even than DDR4 SDRAM memory (Sheet 2, A4: True).",
      "Speed order, fastest first ‡: registers, cache memory, main memory (RAM), secondary storage. If an exam asks for the fastest and lists cache, hard disk, ROM and RAM, choose <b>cache</b>.",
      "The newer slides count <b>three types of memory</b>: 1. RAM, 2. ROM, 3. cache memory."
     ],
     "fig": [
      "is-cache"
     ],
     "figAt": {
      "is-cache": 2
     },
     "figH": {
      "is-cache": "Hit or miss? Try the cache controller"
     }
    },
    {
     "h": "Multiprocessing, coprocessors and multicore",
     "pts": [
      "<b>Multiprocessing</b>: simultaneous execution of <b>two or more instructions at the same time</b>. The newer slides add: the use of two or more central processing units within a single computer system.",
      "<b>Multiprocessing using coprocessors.</b> A <b>coprocessor</b> speeds processing by executing <b>specific types of instructions while the CPU works on another processing activity</b>.",
      "Coprocessors can be internal or external to the CPU and can have different clock speeds than the CPU. Each type performs a specific function: a <b>math coprocessor</b> chip speeds mathematical calculations, while a <b>graphics coprocessor</b> chip decreases the time it takes to manipulate graphics.",
      "Its operations (Sheet 2, A12) may be floating-point arithmetic, graphics, signal processing, string processing or cryptography.",
      "<b>Multicore microprocessor</b>: combines two or more <b>independent processors into a single computer</b>. Newer slides: it has two or more independent processing units, called <b>cores</b>, capable of sequencing and executing instructions; the cores run multiple instructions at the same time, increasing the amount of processing that can be completed in a given amount of time.",
      "The figure of the newer slides shows three CPUs, each with its own register and cache, all joined to one shared memory.",
      "<b>Multitasking versus multiprocessing</b> (Exam 2023/24): multitasking means more than one <b>program</b> running at the same time on a computer, managed by the operating system (Lecture 6). Multiprocessing means two or more <b>instructions</b> at the same time and needs more than one processor, core or coprocessor."
     ],
     "fig": [
      "is-coproc"
     ],
     "figAt": {
      "is-coproc": 4
     },
     "figH": {
      "is-coproc": "One CPU, a coprocessor, or two cores"
     }
    },
    {
     "h": "Parallel computing and massively parallel processing",
     "pts": [
      "<b>Parallel computing</b>: simultaneous execution of the <b>same task on multiple processors</b> to obtain results faster.",
      "Large problems can often be divided into smaller ones, which can then be solved at the same time. The figure of the newer slides shows one problem cut into four parts, each part a stream of instructions going to its own processor.",
      "The most frequent uses of parallel computing include <b>modeling, simulation, and analyzing large amounts of data</b> (class summary).",
      "<b>Massively parallel processing</b>: speeds processing by linking <b>hundreds or thousands of processors</b> to operate at the same time, or in parallel. Each processor has <b>its own bus, memory, disks, copy of the operating system, and applications</b>.",
      "<b>Two approaches to parallel computing</b>: (1) <b>SIMD</b>: single instruction/multiple data parallel processors, (2) <b>MIMD</b>: multiple instruction/multiple data parallel processors.",
      "Meaning ‡: in SIMD all processors do the <b>same</b> instruction at the same time on different data (brighten every pixel of a photo). In MIMD the processors do <b>different</b> instructions on different data at the same time."
     ],
     "fig": [
      "is-simd"
     ],
     "figAt": {
      "is-simd": 5
     },
     "figH": {
      "is-simd": "SIMD and MIMD on four pixels"
     }
    },
    {
     "h": "Grid computing and cloud computing",
     "pts": [
      "<b>Grid computing</b> (in all five finals): use of a <b>collection of computers, often owned by multiple individuals or organizations</b>, to work in a coordinated manner to solve a <b>common problem</b>.",
      "The figure of the newer slides, \"How Grid Computing Works\", shows users' PCs reaching a <b>control node</b> through the network; the control node shares the work among servers in different places.",
      "<b>Cloud computing</b>: (1) uses a <b>giant cluster of computers, that serves as a host</b>, to run applications that require high-performance computing; (2) supports a <b>wider variety of applications than grid computing</b>; (3) pools computing resources so they can be <b>managed primarily by software rather than people</b>.",
      "<b>Three types of cloud services</b> (Sheet 2, A14): infrastructure service, platform service, and application service. Example of cloud computing (Exam 2026/27): using <b>Google Drive</b> to store files online.",
      "The newer slides draw the cloud (servers, virtual desktop, software platform, application, storage data) connected by the Internet, through a router and a switch, to end users: mobile, laptop, printer, desktops.",
      "<b>Four terms, four key words</b> (see the table): find the key word in the question first, then choose."
     ],
     "table": [
      [
       "Term",
       "Key words",
       "Where the processors are"
      ],
      [
       "Multiprocessing",
       "Two or more instructions at the same time",
       "Inside one computer system"
      ],
      [
       "Parallel computing",
       "Same task, multiple processors, faster results",
       "Many processors on one task"
      ],
      [
       "Grid computing",
       "Collection of computers, multiple owners, common problem",
       "Separate computers with different owners"
      ],
      [
       "Cloud computing",
       "Giant cluster, host, wider variety of applications",
       "A host reached over the Internet"
      ]
     ],
     "fig": [
      "is-four"
     ],
     "figAt": {
      "is-four": 5
     },
     "figH": {
      "is-four": "Four look-alike terms, four pictures"
     }
    }
   ],
   "cards": [
    [
     "Hardware",
     "Any machinery (most of which use digital circuits) that assists in the input, processing, storage, and output activities of an information system."
    ],
    [
     "The six hardware components",
     "CPU, input devices, output devices, communications devices, primary storage devices, secondary storage devices."
    ],
    [
     "CPU: definition and three parts",
     "The part of the computer that sequences and executes instructions. Parts: arithmetic/logic unit (ALU), control unit, register areas."
    ],
    [
     "Arithmetic/logic unit (ALU)",
     "Performs mathematical calculations and makes logical comparisons."
    ],
    [
     "Control unit",
     "Sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices."
    ],
    [
     "The four steps of the machine cycle",
     "1 Fetch instruction, 2 Decode instruction, 3 Execute instruction, 4 Store results."
    ],
    [
     "I-time and E-time",
     "I-time = instruction phase (fetch and decode). E-time = execution phase (execute and store). Together they make one machine cycle."
    ],
    [
     "Units of machine cycle time",
     "Nanoseconds (1 billionth of a second), picoseconds (1 trillionth of a second), MIPS (millions of instructions per second)."
    ],
    [
     "Clock speed and its units",
     "A series of electronic pulses produced at a predetermined rate that affects machine cycle time. MHz = millions of cycles per second, GHz = billions of cycles per second."
    ],
    [
     "Microcode",
     "Predefined, elementary circuits and logical operations that the processor performs when it executes an instruction."
    ],
    [
     "Computer bus",
     "The set of electronic circuits used to route data and instructions to and from the various components of a computer."
    ],
    [
     "KB, MB, GB, TB, PB, EB as powers of 2",
     "KB 2^10 bytes, MB 2^20, GB 2^30, TB 2^40, PB 2^50, EB 2^60. Each is 1,024 times the one before."
    ],
    [
     "RAM versus ROM in one line",
     "RAM is temporary and volatile (lost when power goes off). ROM is permanent and nonvolatile (stays)."
    ],
    [
     "Types of RAM",
     "Newer slides: SRAM, DRAM, DDR SDRAM. Lecture file: EDO, DRAM, SDRAM."
    ],
    [
     "SRAM, DRAM, DDR SDRAM: uses",
     "SRAM: high-speed registers and caches. DRAM: the main memory. DDR SDRAM: improved DRAM that doubles the rate at which data moves in and out of main memory."
    ],
    [
     "Types of ROM",
     "ROM (read-only memory), PROM (programmable read-only memory), EPROM (erasable programmable read-only memory)."
    ],
    [
     "Cache memory",
     "High-speed memory that a processor can access more rapidly than main memory. Hit = found in cache, miss = fetched from main memory."
    ],
    [
     "Multiprocessing",
     "Simultaneous execution of two or more instructions at the same time."
    ],
    [
     "Coprocessor",
     "Speeds processing by executing specific types of instructions while the CPU works on another processing activity."
    ],
    [
     "Parallel computing; SIMD and MIMD",
     "Simultaneous execution of the same task on multiple processors to obtain results faster. SIMD = single instruction/multiple data, MIMD = multiple instruction/multiple data."
    ],
    [
     "Grid computing",
     "Use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem."
    ],
    [
     "Cloud computing: three points and three services",
     "Giant cluster of computers serving as a host for high-performance applications; wider variety of applications than grid; resources managed primarily by software rather than people. Services: infrastructure, platform, application."
    ]
   ],
   "qa": [
    [
     "Identify four fundamental components of every computer.",
     "The four are: (1) the CPU, which sequences and executes instructions; (2) memory, which holds the instructions and data in use; (3) the bus, the electronic circuits that carry data and instructions between the components; (4) input/output devices, which let people give data to the computer and receive results from it.",
     "Sheet 2"
    ],
    [
     "What is the purpose of the computer bus?",
     "The bus is the set of electronic circuits used to route data and instructions to and from the various components of a computer, for example between the CPU and the memory.",
     "Sheet 2"
    ],
    [
     "How does clock speed govern the execution of instructions by a computer?",
     "Each processor produces a series of electronic pulses at a predetermined rate, called the clock speed, and the steps of the machine cycle are completed in time with these pulses. Clock speed is measured in MHz (millions of cycles per second) or GHz (billions of cycles per second). The higher the clock speed, the shorter the interval between pulses, and the faster instructions can be completed. Example: a 3.2 GHz CPU executes 3.2 billion cycles per second.",
     "Sheet 2"
    ],
    [
     "What is a multicore processor?",
     "A multicore processor is a microprocessor that combines two or more independent processing units, called cores, in a single computer. Each core is capable of sequencing and executing instructions. The cores can run multiple instructions at the same time, which increases the amount of processing that can be completed in a given amount of time. It is a form of multiprocessing.",
     "Sheet 2"
    ],
    [
     "Which is the largest amount of memory: a gigabyte, petabyte, or terabyte?",
     "The petabyte. 1 petabyte = 1,024 terabytes (2^50 bytes), 1 terabyte = 1,024 gigabytes (2^40 bytes), and 1 gigabyte = 1,024 megabytes (2^30 bytes).",
     "Sheet 2"
    ],
    [
     "Identify and briefly discuss the fundamental characteristic that distinguishes RAM from ROM memory.",
     "The characteristic is volatility. RAM is volatile: it stores data temporarily and loses its contents when the power goes off. It holds the programs and data in use. Its types are SRAM, DRAM and DDR SDRAM (the lecture file lists EDO, DRAM, SDRAM). ROM is nonvolatile: it stores data permanently and keeps its contents without power. Its types are ROM, PROM and EPROM.",
     "Sheet 2"
    ],
    [
     "What is cache memory and how is it used?",
     "Cache memory is high-speed memory that a processor can access more rapidly than main memory. Frequently used data is stored in the cache instead of slower memory such as RAM. The cache controller checks each request: if the data is in the cache (a hit) it is taken from there at once; if not (a miss) it is brought from main memory. Because the cache is small and fast, the CPU gets data and instructions more quickly, so overall performance improves.",
     "Sheet 2"
    ],
    [
     "Explain, with a diagram, how a machine instruction is executed. Say what to write and what to draw.",
     "Write: the machine cycle has four steps in two phases. Instruction phase (I-time): Step 1 Fetch, the instruction and any necessary data are read from memory into the processor; Step 2 Decode, the control unit decodes the instruction so the processor understands what to do. Execution phase (E-time): Step 3 Execute, the ALU makes an arithmetic computation or a logical comparison; Step 4 Store, the results are stored in the registers or in memory. The two phases together are one machine cycle. Draw: a processing device box; inside it, control unit (2 Decode, I-time) beside ALU (3 Execute, E-time), registers under both (1 Fetch on the left, 4 Store on the right), and memory at the bottom, with an arrow up from memory at Fetch and an arrow down to memory at Store."
    ],
    [
     "Define and distinguish multiprocessing, parallel computing and grid computing.",
     "Multiprocessing: simultaneous execution of two or more instructions at the same time, using coprocessors or multicore processors inside one computer system. Parallel computing: simultaneous execution of the same task on multiple processors to obtain results faster; the large problem is divided into smaller ones. Grid computing: use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem. Difference: multiprocessing speaks about instructions in one computer, parallel about one task shared by many processors, grid about separate computers with different owners."
    ],
    [
     "What is cloud computing, and how does it differ from grid computing?",
     "Cloud computing uses a giant cluster of computers, that serves as a host, to run applications that require high-performance computing. It pools computing resources so they can be managed primarily by software rather than people, and it offers three types of services: infrastructure, platform and application. Differences: the cloud supports a wider variety of applications than grid computing; the grid is a collection of computers, often with many owners, that work together on one common problem. Example of cloud: storing files on Google Drive."
    ]
   ],
   "quiz": [
    {
     "q": "The ---------------- is the part of the computer that sequences and executes instructions.",
     "o": [
      [
       "CPU",
       "Correct. The central processing unit is the part that sequences and executes instructions, using its control unit, ALU and registers."
      ],
      [
       "memory",
       "Memory only holds the instructions and data and provides them to the CPU; it does not execute anything."
      ],
      [
       "bus",
       "The bus only routes data and instructions between the components; it is the road, not the worker."
      ],
      [
       "input/output devices",
       "These let people enter data and receive results; instructions are executed in the CPU, not in them."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "Clock speed which is measured in GHz represents:",
     "o": [
      [
       "millions of instructions per second",
       "That is MIPS, which counts instructions. Clock speed counts cycles."
      ],
      [
       "millions of cycles per second",
       "That is megahertz (MHz). Giga means billions, a thousand times more."
      ],
      [
       "billions of cycles per second",
       "Correct. 1 GHz is one billion cycles per second, so 3.2 GHz is 3.2 billion cycles per second."
      ],
      [
       "millions of floating point instructions per second",
       "That describes a floating-point rate (MFLOPS ‡), a measure of calculations, not of clock cycles."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "The use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem is called:",
     "o": [
      [
       "parallel computing",
       "Parallel computing runs the same task on multiple processors; its definition says nothing about computers with many owners."
      ],
      [
       "massively parallel processing",
       "This links hundreds or thousands of processors, each with its own bus, memory and disks; different owners are not part of it."
      ],
      [
       "multicore processing",
       "Multicore puts two or more cores inside one single computer, not a collection of separate computers."
      ],
      [
       "grid computing",
       "Correct. \"Collection of computers\", \"multiple owners\" and \"common problem\" are the key words of grid computing."
      ]
     ],
     "a": 3,
     "src": "Exam 2026/27 Summer, Exam 2025/26, Exam 2023/24, Exam 2022/23 · Sheet 2"
    },
    {
     "q": "L1 is the fastest type of cache memory built into a computer, faster even than DDR4 SDRAM memory.",
     "o": [
      [
       "True",
       "Correct. Cache is accessed more rapidly than main memory, and DDR4 SDRAM is main memory; L1 is the fastest cache level."
      ],
      [
       "False",
       "This would mean main memory (DDR4 SDRAM) is as fast as cache or faster, which goes against the definition of cache memory."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "Sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices",
     "o": [
      [
       "ALU",
       "The ALU calculates and compares; the sentence itself says data flows in and out of the ALU, so it is something else."
      ],
      [
       "router",
       "A router is a network device that passes data between networks; it does not decode program instructions."
      ],
      [
       "control unit",
       "Correct. Accessing instructions in sequence, decoding and coordinating are the three jobs of the control unit."
      ],
      [
       "workstation",
       "A workstation is a whole computer used by a person, not a unit inside the CPU."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23, Midterm 2023/24 Model B, Midterm 2022/23 Model A · Sheet 2"
    },
    {
     "q": "high-speed memory that a processor can access more rapidly than main memory",
     "o": [
      [
       "ROM",
       "ROM is defined by being permanent and nonvolatile, not by being faster than main memory."
      ],
      [
       "RAM",
       "RAM is the main memory itself, so it cannot be faster than main memory."
      ],
      [
       "SDRAM",
       "SDRAM is a type of RAM used as main memory; it is the thing the cache is faster than."
      ],
      [
       "Cache memory",
       "Correct. This is the lecture's definition of cache memory, word for word."
      ]
     ],
     "a": 3,
     "src": "Midterm 2022/23 Model B · Sheet 2"
    },
    {
     "q": "simultaneous execution of two or more instructions at the same time",
     "o": [
      [
       "parallel computing",
       "Its definition speaks of the same task on multiple processors, not of two or more instructions."
      ],
      [
       "massively parallel processing",
       "This means linking hundreds or thousands of processors, a special large case and a different sentence."
      ],
      [
       "Multiprocessing",
       "Correct. \"Two or more instructions\" is the key phrase of the definition of multiprocessing."
      ],
      [
       "distributed computing",
       "Distributed computing spreads work over separate computers joined by a network ‡; it is not defined by simultaneous instructions."
      ]
     ],
     "a": 2,
     "src": "Midterm 2022/23 Model A · Sheet 2"
    },
    {
     "q": "speeds processing by executing specific types of instructions while the CPU works on another. Operations performed by it may be floating-point arithmetic, graphics, signal processing, string processing, cryptography processing activity",
     "o": [
      [
       "parallel computing",
       "Parallel computing is a way of running one task on many processors, not a helper that takes special instructions."
      ],
      [
       "coprocessor",
       "Correct. A coprocessor takes specific types of instructions (math, graphics) while the CPU does other work."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the general idea of two or more instructions at once; the coprocessor is one device used to achieve it."
      ],
      [
       "parallel processing",
       "Parallel processing splits one task over several processors; it does not name a chip with a special job."
      ]
     ],
     "a": 1,
     "src": "Exam 2026/27 Summer, Exam 2025/26, Exam 2023/24, Exam 2022/23 · Sheet 2"
    },
    {
     "q": "simultaneous execution of the same task on multiple processors to obtain results faster",
     "o": [
      [
       "parallel computing",
       "Correct. \"Same task\" on \"multiple processors\" is the lecture's definition of parallel computing."
      ],
      [
       "distributed computing",
       "This uses separate computers over a network ‡; the lecture never gives it this definition."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is defined by two or more instructions at the same time, not by one task shared by processors."
      ],
      [
       "parallel processing",
       "Close in meaning, but the term that the lecture defines with this sentence is \"parallel computing\"; choose the lecture's term."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "the system which uses giant cluster of computers and offering 3 types of services which are infrastructure service, platforms service, and application service is called:",
     "o": [
      [
       "parallel computing",
       "Parallel computing is about one task on many processors; it does not offer services to users."
      ],
      [
       "distributed computing",
       "A general name for work spread over networked computers ‡; the giant cluster and the three services point to another term."
      ],
      [
       "cloud computing",
       "Correct. A giant cluster serving as a host, with infrastructure, platform and application services, is cloud computing."
      ],
      [
       "parallel processing",
       "This describes running the parts of a task at the same time; no host and no services are involved."
      ]
     ],
     "a": 2,
     "src": "Sheet 2"
    },
    {
     "q": "Which list gives the steps of the machine cycle in the right order?",
     "o": [
      [
       "Decode, fetch, execute, store",
       "An instruction cannot be decoded before it has been fetched from memory."
      ],
      [
       "Fetch, decode, execute, store",
       "Correct. Fetch and decode are the instruction phase; execute and store are the execution phase."
      ],
      [
       "Fetch, execute, decode, store",
       "The ALU cannot execute an instruction the control unit has not decoded yet."
      ],
      [
       "Fetch, decode, store, execute",
       "There is no result to store before the instruction is executed."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which two steps form the instruction phase (I-time)?",
     "o": [
      [
       "Execute and store",
       "These two are steps 3 and 4, which form the execution phase (E-time)."
      ],
      [
       "Decode and execute",
       "Decode belongs to I-time, but execute is the first step of E-time."
      ],
      [
       "Fetch and store",
       "Fetch is in I-time, but storing the results is the last step of E-time."
      ],
      [
       "Fetch and decode",
       "Correct. The instruction is read into the processor and then decoded; this is the instruction phase."
      ]
     ],
     "a": 3
    },
    {
     "q": "A laptop has 16 GB of main memory. How many megabytes is that?",
     "o": [
      [
       "16,384 MB",
       "Correct. 1 GB = 1,024 MB, so 16 × 1,024 = 16,384 MB."
      ],
      [
       "16,000 MB",
       "This uses 1,000 instead of 1,024. In Table 3.1 each unit is 1,024 times the one before."
      ],
      [
       "128 MB",
       "This is 16 × 8, the factor between bytes and bits, not between GB and MB."
      ],
      [
       "16,777,216 MB",
       "This multiplies by 1,024 twice, so it is the number of kilobytes, not megabytes."
      ]
     ],
     "a": 0
    },
    {
     "q": "A processor runs at 2.5 GHz. How many cycles does it complete in one second?",
     "o": [
      [
       "2.5 million",
       "That is 2.5 MHz. Mega is millions; giga is billions."
      ],
      [
       "250 million",
       "That would be 250 MHz, ten times less than 2.5 GHz."
      ],
      [
       "2.5 billion",
       "Correct. 1 GHz = 1 billion cycles per second, so 2.5 GHz = 2.5 billion cycles per second."
      ],
      [
       "2.5 trillion",
       "Trillion belongs to tera, one step above giga. (A picosecond is one trillionth of a second.)"
      ]
     ],
     "a": 2
    },
    {
     "q": "The computer is switched off suddenly. Which statement is right?",
     "o": [
      [
       "Both RAM and ROM lose their contents",
       "ROM is permanent and nonvolatile, so it keeps its contents without power."
      ],
      [
       "RAM loses its contents and ROM keeps them",
       "Correct. RAM is temporary and volatile; ROM is permanent and nonvolatile."
      ],
      [
       "ROM loses its contents and RAM keeps them",
       "This swaps the two: volatile is the word for RAM, not for ROM."
      ],
      [
       "Neither of them loses its contents",
       "RAM is volatile, so everything in it is gone when the power goes off."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which memory type is an improved form of DRAM that effectively doubles the rate at which data moves in and out of main memory?",
     "o": [
      [
       "SRAM",
       "SRAM is static RAM, used for high-speed registers and caches; it is not a form of DRAM."
      ],
      [
       "EPROM",
       "EPROM is erasable programmable read-only memory, a nonvolatile type of ROM."
      ],
      [
       "Cache memory",
       "Cache is a separate small, fast memory beside the CPU; it is not a form of the main memory chips."
      ],
      [
       "DDR SDRAM",
       "Correct. DDR stands for double data rate: data moves at twice the rate."
      ]
     ],
     "a": 3
    },
    {
     "q": "In Figure 3.5, what does a cache \"miss\" mean?",
     "o": [
      [
       "The data is not in the cache, so it is fetched from main memory",
       "Correct. In the figure the \"miss\" arrow goes from the cache controller to the main memory."
      ],
      [
       "The data was found in the cache and is sent quickly to the CPU",
       "That is a \"hit\", the arrow that goes from the controller to the cache memory."
      ],
      [
       "The cache has lost its contents because the power went off",
       "That is volatility. A miss happens in normal work with the power on."
      ],
      [
       "The CPU has decoded an instruction in the wrong way",
       "Decoding is the control unit's work in the machine cycle and has nothing to do with a miss."
      ]
     ],
     "a": 0
    },
    {
     "q": "In massively parallel processing, each processor has its own:",
     "o": [
      [
       "control node that shares the work among owners",
       "A control node is part of the grid computing figure, not something that every processor owns."
      ],
      [
       "bus, memory, disks, and copy of the operating system and applications",
       "Correct. This is the lecture's list, and it is what makes each processor independent."
      ],
      [
       "registers only, while the memory and the disks are shared by all",
       "Here memory and disks are not shared: the lecture gives each processor its own."
      ],
      [
       "clock speed, set by the user for each program",
       "The lecture says nothing like this; the clock speed is a predetermined rate of the processor."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which component houses the CPU and memory?",
     "o": [
      [
       "Control unit",
       "The control unit is a part inside the CPU; it does not contain the memory."
      ],
      [
       "Register area",
       "Registers are small high-speed storage areas in the CPU, not a housing."
      ],
      [
       "System unit",
       "Correct. The system unit houses the components responsible for processing: the CPU and memory."
      ],
      [
       "Secondary storage",
       "Secondary storage is another device linked to the system unit; it stores data and houses nothing."
      ]
     ],
     "a": 2
    },
    {
     "q": "The main memory is located on the CPU chip itself.",
     "o": [
      [
       "True",
       "The lecture says the opposite: main memory is close to the CPU but not on its chip. Registers are the storage inside the CPU."
      ],
      [
       "False",
       "Correct. Main memory is located physically close to the CPU, but not on the CPU chip itself."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of the following is an example of cloud computing?",
     "o": [
      [
       "Saving all files only on a local hard disk",
       "A local hard disk is attached storage inside your own computer, the opposite of using the cloud."
      ],
      [
       "Using Google Drive to store files online",
       "Correct. Cloud computing uses giant clusters of computers that serve as a host and are reached over the Internet (L4, Cloud computing). Google Drive stores your files on such servers (storage as a service)."
      ],
      [
       "Printing documents",
       "Printing is an output operation on a local device; no remote computing resources are used."
      ],
      [
       "Installing RAM",
       "Installing RAM upgrades the hardware of one computer; it does not provide a service over the Internet."
      ]
     ],
     "a": 1,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Which type of memory provides the fastest access time?",
     "o": [
      [
       "cache memory",
       "Correct. Cache memory is high-speed memory that a processor can access more rapidly than main memory (L4, Types of Memory)."
      ],
      [
       "hard disk",
       "A hard disk is secondary storage with moving parts, the slowest of the four."
      ],
      [
       "ROM",
       "ROM holds fixed instructions and is made to be permanent, not fast; cache is much faster."
      ],
      [
       "RAM",
       "RAM is the main memory, and the definition of cache is that it is reached faster than main memory."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which statement best describes parallel processing?",
     "o": [
      [
       "tasks are processed one after another",
       "One after another is serial (sequential) processing, the opposite of parallel."
      ],
      [
       "a single processor performs tasks in serial order",
       "Parallel processing needs multiple processors; one processor in serial order cannot work in parallel."
      ],
      [
       "multiple processors handle different parts of a task simultaneously",
       "Correct. Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster (L4, Parallel Computing): the task is divided and its parts are solved at the same time."
      ],
      [
       "Tasks are stored temporarily in cache memory",
       "This describes storing data in fast memory, not executing a task on several processors."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Fill the table with the correct term: <i>is byte-addressable storage used for high-speed registers and caches.</i>",
     "o": [
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ],
      [
       "parallel computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "SRAM",
       "Correct. SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches (L4, Types of RAM in the class slides). DRAM is the one used for main memory."
      ],
      [
       "Reengineering",
       "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service."
      ],
      [
       "outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Virtual memory",
       "Virtual memory swaps parts of programs and data between memory and magnetic disks."
      ],
      [
       "Middleware",
       "Middleware provides messaging services so that different applications can communicate and exchange data."
      ],
      [
       "Data Mining",
       "Data mining is the automated discovery of patterns and relationships in a data warehouse."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25"
    },
    {
     "q": "Fill the table with the correct term: <i>Simultaneous execution of the same task on multiple processors to obtain results faster.</i>",
     "o": [
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ],
      [
       "parallel computing",
       "Correct. Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster (L4, Parallel Computing). The key words are 'same task' and 'multiple processors'."
      ],
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "SRAM",
       "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches."
      ],
      [
       "Reengineering",
       "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service."
      ],
      [
       "outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Virtual memory",
       "Virtual memory swaps parts of programs and data between memory and magnetic disks."
      ],
      [
       "Middleware",
       "Middleware provides messaging services so that different applications can communicate and exchange data."
      ],
      [
       "Data Mining",
       "Data mining is the automated discovery of patterns and relationships in a data warehouse."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Midterm 2026/27 Form A, Midterm 2023/24 Model B"
    },
    {
     "q": "The use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem is called cloud computing.",
     "o": [
      [
       "True",
       "The definition is correct but the name is wrong: many owners working together means grid, one provider's cluster means cloud."
      ],
      [
       "False",
       "Correct. This is the definition of grid computing (L4, Grid computing). Cloud computing uses a giant cluster of computers that serves as a host to run applications."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Control unit function is to access program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices",
     "o": [
      [
       "True",
       "Correct. This is the lecture's definition of the control unit (L4, Hardware Components)."
      ],
      [
       "False",
       "It would be false if it named the ALU, which only calculates and compares; decoding and coordinating belong to the control unit."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Fill the table with the correct term: <i>Is high-speed memory that a processor can access more rapidly than main memory.</i>",
     "o": [
      [
       "TPS",
       "A TPS records completed business transactions such as sales and payroll; it does not have the job described here."
      ],
      [
       "Control unit",
       "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here."
      ],
      [
       "Extranet",
       "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet."
      ],
      [
       "Source data automation",
       "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer."
      ],
      [
       "Expert system",
       "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
      ],
      [
       "Parallel Computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "Cache memory",
       "Correct. Cache memory is high-speed memory that a processor can access more rapidly than main memory (L4, Types of Memory)."
      ]
     ],
     "a": 6,
     "src": "Midterm 2026/27 Form A, Midterm 2023/24 Model B"
    },
    {
     "q": "Which CPU component decodes instructions and coordinates the movement of data?",
     "o": [
      [
       "Cache memory",
       "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
      ],
      [
       "Arithmetic/logic unit",
       "The ALU performs mathematical calculations and makes logical comparisons; it does not fetch, decode or coordinate."
      ],
      [
       "Control unit",
       "Correct. The control unit sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices (L4, Hardware Components)."
      ],
      [
       "Magnetic disk",
       "A magnetic disk is secondary storage outside the CPU; it only keeps data."
      ]
     ],
     "a": 2,
     "src": "Midterm 2026/27 Form A"
    },
    {
     "q": "Fill the table with the correct term: <i>Is simultaneous execution of two or more instructions at the same time.</i>",
     "o": [
      [
       "CPU",
       "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition."
      ],
      [
       "CBIS",
       "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information."
      ],
      [
       "MIS",
       "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Multiprocessing",
       "Correct. Multiprocessing is the simultaneous execution of two or more instructions at the same time (L4, Multiprocessing). The key word is 'instructions'; parallel computing speaks about one 'task'."
      ],
      [
       "Grid computing",
       "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
      ]
     ],
     "a": 5,
     "src": "Midterm 2026/27 Form B, Midterm 2023/24 Model A"
    },
    {
     "q": "Fill the table with the correct term: <i>Is the part of the computer that sequences and executes instructions.</i>",
     "o": [
      [
       "CPU",
       "Correct. The CPU is the part of the computer that sequences and executes instructions (L4, Hardware Components; Sheet 2, question 1). It contains the ALU, the control unit and the registers."
      ],
      [
       "CBIS",
       "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information."
      ],
      [
       "MIS",
       "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question."
      ],
      [
       "Grid computing",
       "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
      ]
     ],
     "a": 0,
     "src": "Midterm 2026/27 Form B, Midterm 2023/24 Model A"
    },
    {
     "q": "During instruction execution, which CPU component performs a comparison between two values?",
     "o": [
      [
       "Control unit",
       "The control unit decodes the instruction and directs the work, but the comparison itself is done by the ALU."
      ],
      [
       "Register",
       "A register only holds the two values while the ALU compares them."
      ],
      [
       "Arithmetic/logic unit",
       "Correct. The arithmetic/logic unit (ALU) performs mathematical calculations and makes logical comparisons (L4, Hardware Components)."
      ],
      [
       "Secondary storage",
       "Secondary storage is outside the CPU and only keeps data and programs for the long term."
      ]
     ],
     "a": 2,
     "src": "Midterm 2026/27 Form B"
    },
    {
     "q": "A program needs data held in memory that the processor can access more rapidly than main memory. Which memory meets this need?",
     "o": [
      [
       "ROM",
       "ROM is nonvolatile read-only memory that keeps fixed instructions; it is not made for speed and is slower than cache."
      ],
      [
       "Cache memory",
       "Correct. Cache memory is high-speed memory that a processor can access more rapidly than main memory (L4, Types of Memory)."
      ],
      [
       "Magnetic tape",
       "Magnetic tape is sequential secondary storage for backups, one of the slowest media."
      ],
      [
       "DVD",
       "A DVD is optical secondary storage, far slower than main memory."
      ]
     ],
     "a": 1,
     "src": "Midterm 2026/27 Form B"
    },
    {
     "q": "Fill the table with the correct term: <i>Is the use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem.</i>",
     "o": [
      [
       "Knowledge",
       "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question."
      ],
      [
       "CPU",
       "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition."
      ],
      [
       "CBIS",
       "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information."
      ],
      [
       "MIS",
       "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described."
      ],
      [
       "Intranet",
       "An intranet is the internal network for people within the organization only, used to exchange information and work on projects."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question."
      ],
      [
       "Grid computing",
       "Correct. Grid computing is the use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem (L4, Grid computing)."
      ],
      [
       "1GB",
       "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
      ]
     ],
     "a": 8,
     "src": "Midterm 2023/24 Model A"
    },
    {
     "q": "Fill the table with the correct term: <i>Is a unit of storage capacity that equal 1024 MB.</i>",
     "o": [
      [
       "Knowledge",
       "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question."
      ],
      [
       "CPU",
       "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition."
      ],
      [
       "CBIS",
       "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information."
      ],
      [
       "MIS",
       "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described."
      ],
      [
       "Intranet",
       "An intranet is the internal network for people within the organization only, used to exchange information and work on projects."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ],
      [
       "DSS",
       "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions."
      ],
      [
       "Multiprocessing",
       "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question."
      ],
      [
       "Grid computing",
       "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
      ],
      [
       "1GB",
       "Correct. One gigabyte equals 1,024 megabytes (2 to the power 30 bytes) (L4, Table 3.1, Computer Storage Units)."
      ]
     ],
     "a": 9,
     "src": "Midterm 2023/24 Model A"
    },
    {
     "q": "Fill the table with the correct term: <i>Is a unit of storage capacity equal 1024 GB</i>",
     "o": [
      [
       "Information",
       "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here."
      ],
      [
       "TPS",
       "A TPS records completed business transactions such as sales and payroll; it does not have the job described here."
      ],
      [
       "Control unit",
       "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here."
      ],
      [
       "Extranet",
       "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet."
      ],
      [
       "Source data automation",
       "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer."
      ],
      [
       "Expert system",
       "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
      ],
      [
       "Parallel Computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "Cache memory",
       "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
      ],
      [
       "1TB",
       "Correct. One terabyte equals 1,024 gigabytes (2 to the power 40 bytes) (L4, Table 3.1, Computer Storage Units)."
      ],
      [
       "Process",
       "A process is a set of logically related tasks, so it is not the thing defined in this question."
      ]
     ],
     "a": 8,
     "src": "Midterm 2023/24 Model B"
    }
   ]
  },
  {
   "n": 5,
   "title": "Chapter 3 (part 2): Storage, Input and Output Devices, Computer Types",
   "notes": [
    {
     "h": "Secondary storage: what it is and why we need it",
     "pts": [
      "<b>Secondary storage</b> keeps programs and data for a long time, outside main memory, until they are needed.",
      "Slide sentence to memorise: \"Compared with memory, offers the advantages of <b>nonvolatility</b>, <b>greater capacity</b>, and <b>greater economy</b>\".<br>(1) <b>Nonvolatility</b>: the data stays when the power goes off.<br>(2) <b>Greater capacity</b>: it stores much more than main memory.<br>(3) <b>Greater economy</b>: each megabyte costs much less.",
      "<b>How to choose it</b>: the <b>access methods</b>, <b>storage capacities</b> and <b>portability</b> required are determined by the <b>information system's objectives</b>.",
      "Example: a company that only keeps a yearly backup can use slow, cheap tape. An ATM system needs any customer's record at once, so it needs disks ‡."
     ]
    },
    {
     "h": "Primary versus secondary storage (5-mark question)",
     "pts": [
      "The Summer Exam 2026/2027 asked for exactly this comparison: function, typical speed, effect of power loss, and examples of each type. The same comparison is in the students' list of points stressed before that exam.",
      "Primary storage (main memory) sits <b>close to the CPU</b> and feeds it with the instructions and data it is using <b>now</b>. Secondary storage keeps everything else for <b>later</b>.",
      "Careful with one word: only <b>RAM</b> (and cache) is volatile. <b>ROM</b> is primary storage too, but it is nonvolatile. So do not write \"all primary storage loses its data\".",
      "<b>Example</b>: you type a report and the power goes off before you save. The text was only in RAM, so it is lost. The version you saved yesterday on the hard disk is still there."
     ],
     "table": [
      [
       "Point",
       "Primary storage (main memory)",
       "Secondary storage"
      ],
      [
       "Function",
       "Holds the instructions and data in use now and gives them to the CPU rapidly",
       "Keeps programs and data for a long time, until needed"
      ],
      [
       "Typical speed",
       "Very fast: nanoseconds, billionths of a second ‡",
       "Slower: milliseconds for a hard disk; flash is faster than a hard disk; tape is the slowest to reach a record ‡"
      ],
      [
       "Power loss",
       "RAM is volatile: contents lost. ROM is nonvolatile: contents stay",
       "Nonvolatile: contents stay"
      ],
      [
       "Capacity",
       "Smaller",
       "Greater"
      ],
      [
       "Cost per megabyte",
       "Higher",
       "Lower (greater economy)"
      ],
      [
       "Place",
       "Closely associated with the CPU",
       "Outside main memory, inside or outside the computer"
      ],
      [
       "Examples",
       "RAM, ROM, cache memory",
       "Magnetic tapes and disks, RAID, CD, DVD, flash memory, memory cards"
      ]
     ],
     "fig": [
      "is-power"
     ],
     "figAt": {
      "is-power": 3
     },
     "figH": {
      "is-power": "The power goes off: what survives?"
     }
    },
    {
     "h": "Access methods: sequential and direct",
     "pts": [
      "<b>Sequential access</b>: records must be retrieved <b>in order</b>. The devices used are called <b>sequential access storage devices (SASDs)</b>, such as <b>magnetic tape</b>.",
      "<b>Direct access</b>: records can be retrieved <b>in any order</b>. The devices used are called <b>direct access storage devices (DASDs)</b>, such as the <b>hard disk drive (HDD)</b>.",
      "<b>Worked example</b>: a file has 100 records and you want record 10.<br>• On tape (SASD): the device passes records 1, 2, ... 9 first, then reads record 10.<br>• On a hard disk (DASD): it goes straight to record 10.",
      "<b>Which one when?</b> Sequential suits jobs that read everything from start to end, such as a backup. Direct suits jobs that ask for one record at any moment, such as finding one student's result ‡.",
      "CDs, DVDs, flash drives and memory cards are direct access too ‡. In this lecture the only sequential medium is <b>tape</b>."
     ],
     "fig": [
      "is-access"
     ],
     "figAt": {
      "is-access": 2
     },
     "figH": {
      "is-access": "Find record 10: tape against hard disk"
     }
    },
    {
     "h": "Devices 1: magnetic secondary storage (tape, HDD, RAID, virtual tape)",
     "pts": [
      "The newer class slides sort the devices <b>by technology</b> into three types: <b>(1) magnetic, (2) optical, (3) solid state</b>. Final 2024/2025 asked for the access methods and these types together (5 marks).",
      "<b>Magnetic tape</b>: a type of <b>sequential</b> secondary storage medium, now used primarily for storing <b>backups</b> of critical organizational data in the event of a disaster.",
      "<b>Hard disk drive (HDD)</b>: a <b>direct access</b> storage device used to store and retrieve data from <b>rapidly rotating disks coated with magnetic material</b>.",
      "<b>RAID</b> = Redundant Array of Independent (or Inexpensive) Disks. The two versions of the slides describe it in two ways:<br>• a way of storing the <b>same data in different places</b> on multiple hard disks or solid-state drives (SSDs) to <b>protect data in the case of a drive failure</b><br>• a method of storing data that generates <b>extra bits</b> of data from existing data, allowing the system to create a <b>\"reconstruction map\"</b> so that if a hard drive fails, the system can <b>rebuild lost data</b>.",
      "<b>Simple picture of the reconstruction map</b> ‡: disk A holds 7, disk B holds 5, and the extra disk holds their sum 12. Disk B fails. The system computes 12 - 7 = 5, so B is rebuilt. (Real RAID uses bits, not decimal sums.)",
      "<b>Virtual tape</b>: named on the slide without a definition. The lecture notes book (2023/24) defines it: a storage technology for <b>less frequently needed data</b>, in which the data <b>appears</b> to be stored entirely on tape cartridges, although some parts might actually be on faster hard disks."
     ],
     "fig": [
      "is-raid"
     ],
     "figAt": {
      "is-raid": 4
     },
     "figH": {
      "is-raid": "RAID: break a disk and get its data back"
     }
    },
    {
     "h": "Devices 2: optical secondary storage (CD, DVD, HVD)",
     "pts": [
      "<b>Optical secondary storage devices</b>: a form of data storage that uses <b>lasers</b> to read and write data.",
      "<b>CD-ROM</b> (compact disc read-only memory): a common form of optical disc on which data <b>cannot be modified once it has been recorded</b>.",
      "<b>CD-recordable (CD-R)</b> and <b>CD-rewritable (CD-RW)</b> are the two most common types of drives that can write CDs: <b>once</b> in the case of CD-R, <b>repeatedly</b> in the case of CD-RW.",
      "<b>DVD</b> (digital video disc): a form of optical disc storage that <b>looks like a CD</b> but can <b>store more data and access it more quickly</b>.",
      "<b>HVD</b> (holographic versatile disc): an optical disc; the slide gives a capacity of up to 200 GB. It stayed a research technology and never became a common product ‡.",
      "<b>Slide number to correct</b>: the slide writes 740 MB for CD-R and CD-RW, but a standard disc holds about 700 MB ‡. If a question quotes the slide, its number is 740 MB.",
      "<b>Compare the sizes</b> with the slide's numbers: 4.7 GB is about 4,700 MB (disc makers count 1 GB as 1,000 MB ‡), and 4,700 / 740 = 6.35, so one DVD holds more than 6 CDs. And 200 / 4.7 = 42.6, so one HVD holds more than 42 DVDs."
     ],
     "table": [
      [
       "Disc",
       "Written how often?",
       "Capacity on the slide"
      ],
      [
       "CD-ROM",
       "Already recorded; cannot be modified",
       "not given"
      ],
      [
       "CD-R",
       "Once",
       "740 MB (about 700 MB ‡)"
      ],
      [
       "CD-RW",
       "Repeatedly",
       "740 MB (about 700 MB ‡)"
      ],
      [
       "DVD",
       "Depends on the disc type ‡",
       "4.7 GB"
      ],
      [
       "HVD",
       "not given",
       "up to 200 GB"
      ]
     ],
     "fig": [
      "is-discs"
     ],
     "figAt": {
      "is-discs": 6
     },
     "figH": {
      "is-discs": "Write on three CDs, and compare the sizes"
     }
    },
    {
     "h": "Devices 3: solid state storage, flash memory and memory cards",
     "pts": [
      "<b>Solid state secondary storage device (SSD)</b>: a storage device that stores data in <b>memory chips</b> rather than on hard disk drives or optical media.",
      "A <b>universal serial bus (USB) flash drive</b> is one example of a commonly used SSD. USB flash drives are <b>external</b> to the computer and are <b>removable</b> and <b>rewritable</b>.",
      "The slide lists <b>memory cards</b> and <b>flash memory</b>. Memory cards are the small cards used in cameras and phones ‡. Both keep data without power, so flash memory is <b>nonvolatile</b> although it is made of chips. Do not confuse it with RAM.",
      "The pictures (a to f) show USB flash drives built into everyday objects: a pocket knife, a watch, pens, and small sticks. The message is <b>portability</b>.",
      "No moving parts, so solid state devices are faster and resist shocks better than hard disks, but each gigabyte usually costs more ‡."
     ]
    },
    {
     "h": "Enterprise storage options (attached, NAS, SAN, storage as a service)",
     "pts": [
      "<b>Attached storage</b>: storage devices like tapes and hard disks are <b>connected directly to a single computer</b>.",
      "<b>Network-attached storage (NAS)</b>: storage devices that are connected to a <b>network instead of a single computer</b>. Common applications for NAS include Internet and e-commerce.",
      "<b>Storage area network (SAN)</b>: provides <b>high-speed connections</b> between data storage devices and computers over the network.<br>Full definition in Sheet 2 and Midterm 2022/2023: a <b>high-speed, special-purpose network</b> that integrates different types of data storage devices into a <b>single storage system</b> and connects them to computing resources across an entire organization.",
      "<b>Figure 3.9 (Storage Area Network)</b>: three computers on the left, a box \"Storage area network\" in the middle, and three different storage devices on the right. Two-way arrows join every computer and every device to the box, so <b>any computer can reach any storage device</b> through the SAN.",
      "<b>Storage as a service</b>: a data storage model in which a data storage service provider <b>rents space</b> to people and organizations. Users access their rented data storage <b>via the Internet</b>. Example: Google Drive (a student's note on the slide).",
      "<b>NAS or SAN?</b> NAS is storage <b>devices</b> plugged into the network. SAN is itself a <b>special network</b> made only for storage. The older slides list three options (attached, NAS, SAN); the newer ones add storage as a service."
     ],
     "formula": [
      "Computer 1 <-> +-----+ <-> Device 1",
      "Computer 2 <-> | SAN | <-> Device 2",
      "Computer 3 <-> +-----+ <-> Device 3"
     ],
     "fig": [
      "is-enterprise"
     ],
     "figAt": {
      "is-enterprise": 4
     },
     "figH": {
      "is-enterprise": "Four storage options, with Figure 3.9"
     }
    },
    {
     "h": "Input and output devices; data entry, data input, source data automation",
     "pts": [
      "Input and output devices are \"<b>the gateway to computer systems</b>\": through them people <b>provide data and instructions</b> to the computer and <b>receive results</b> from it.",
      "<b>Selection</b> of input and output devices depends on <b>organizational goals</b> and <b>IS objectives</b>.",
      "Data can be <b>human-readable</b> (people can read it, such as a handwritten form) or <b>machine-readable</b> (a device can read it, such as a bar code).",
      "<b>Data entry</b>: converts <b>human-readable data into machine-readable form</b>, that is, transferring data from manual form to digital form. It means entering any kind of data into an electronic medium such as a computer, and it helps to compile raw data into useful information.",
      "<b>Data input</b>: <b>transfers machine-readable data into the system</b>. It is the data provided to any computer or software program, by anyone who wants an output. This process could be automated or outsourced.",
      "<b>Source data automation</b>: capturing and editing data <b>where it is originally created</b> and in a form that can be <b>directly entered into a computer</b>, to ensure <b>accuracy and timeliness</b>. (The slide says \"initially created\"; Sheet 2 and the midterms say \"originally created\".)",
      "<b>Example of the slides</b>: salespeople enter sales orders into the computer <b>at the time and place they take the orders</b>. Nothing is written on paper and typed again later, so there are fewer mistakes and no delay."
     ],
     "fig": [
      "is-entry"
     ],
     "figAt": {
      "is-entry": 6
     },
     "figH": {
      "is-entry": "Data entry, data input, or source data automation?"
     }
    },
    {
     "h": "Input devices 1: keyboard, mouse, speech, cameras, terminals",
     "pts": [
      "The full list of input devices in the slides, in order:<br>(1) personal computer input devices: keyboard, mouse<br>(2) speech-recognition technology<br>(3) digital cameras<br>(4) terminals<br>(5) scanning devices<br>(6) optical data readers<br>(7) magnetic ink character recognition (MICR) devices<br>(8) magnetic stripe card<br>(9) point-of-sale (POS) devices<br>(10) automated teller machine (ATM) devices<br>(11) pen input devices<br>(12) touch-sensitive screens<br>(13) bar-code scanners<br>(14) Radio Frequency Identification (RFID).",
      "<b>Personal computer input devices</b>: the <b>keyboard</b> and the <b>mouse</b>.",
      "<b>Speech-recognition technology</b>: input devices that <b>recognize human speech</b> (you talk into a microphone).",
      "<b>Digital cameras</b>: an input device used with a PC to <b>record and store images or video in digital form</b>.",
      "<b>Terminals</b>: input and display devices that perform <b>data entry and data input at the same time</b>. They have both sides: you type, and you see the result on the screen.",
      "The class picture also shows other pointing and input devices: graphic tablet, joystick, scanner and microphone."
     ]
    },
    {
     "h": "Input devices 2: scanning devices, MICR, magnetic stripe, POS",
     "pts": [
      "<b>Scanning devices</b> capture printed text and images and turn them into digital data. This is the device \"used to enter printed text into a computer\" (Summer Exam 2026/2027).",
      "<b>Optical data reader</b>: a device found within most computer scanners that <b>captures visual information and translates the image into digital information</b> the computer is capable of understanding and displaying.",
      "<b>Magnetic ink character recognition (MICR)</b>: a technique that enables <b>special characters printed in magnetic ink</b> to be read and input rapidly to a computer. Example: the numbers on the bottom of a <b>check</b>, which represent the <b>bank ID, account number and check number</b>.",
      "<b>Magnetic stripe card</b>: a card embedded with magnetic technology that allows <b>personal information to be read when swept through a card reader</b>. The information can include the cardholder's name, address, account number and account balances.",
      "<b>Chip cards (Sheet 2, question 7)</b>: after October 1, 2015, merchants who still accept payment through a chip card's <b>magnetic stripe</b> may do so, but they must <b>accept responsibility for any fraudulent purchases</b>. The statement is <b>True</b>. Reason: stripe data is easy to copy, while the chip makes a new code for each payment ‡. (This date is the rule in the United States ‡.)",
      "<b>Point-of-sale (POS) device</b>: a <b>terminal used in retail operations</b> to enter <b>sale information</b> into computer systems."
     ],
     "fig": [
      "is-check"
     ],
     "figAt": {
      "is-check": 3
     },
     "figH": {
      "is-check": "What the machine reads on a check and a card"
     }
    },
    {
     "h": "Input devices 3: ATM, pen, touch screen, bar code, RFID",
     "pts": [
      "<b>Automated teller machine (ATM)</b>: an electronic banking outlet that allows customers to complete <b>basic transactions without the aid of a branch representative or teller</b>.",
      "<b>Pen input</b>: the way Windows lets you <b>interact directly with a computer using a pen</b> (the slide's words; other systems have it too ‡).",
      "<b>Touch-sensitive screen</b>: a touch screen digitizer is a <b>glass layer</b> designed to <b>convert physical interactions</b> (like touching the screen with a finger) <b>into digital signals</b>.",
      "<b>Bar-code scanner</b>: a <b>hand-held or stationary</b> input device used to <b>capture and read information contained in a bar code</b>, as at a supermarket checkout.",
      "<b>Radio Frequency Identification (RFID)</b>: a device that reads information contained in a <b>\"tag\" from a distance without making any physical contact or requiring a line of sight</b>. The technique employs a <b>microchip with an antenna</b> that broadcasts its unique identifier and location to a receiver.",
      "<b>Three practical uses of RFID</b> (Sheet 2 B, question 9; the slides give no uses, these three are from the solved sheet ‡):<br>(1) <b>Inventory</b>: chips on retail items and readers on the shelves show when to restock.<br>(2) <b>Tracing animals</b>: chips on sheep give a \"farm to fork\" traceability system.<br>(3) <b>Asset tracking</b>: knowing where a company's equipment is.<br>One more: door access cards ‡.",
      "<b>Figure 3.12 (RFID tag)</b>: a paper label peeled back to show a small dark tag under it. The caption: an RFID tag is <b>small compared to current bar-code labels</b> used to identify items.<br><b>Bar code or RFID?</b> A bar code must be seen by the scanner; an RFID tag is read by radio, even inside a box ‡."
     ],
     "fig": [
      "is-rfid"
     ],
     "figAt": {
      "is-rfid": 6
     },
     "figH": {
      "is-rfid": "Hide the label: bar code or RFID?"
     }
    },
    {
     "h": "Output devices and special-purpose devices",
     "pts": [
      "<b>The slide's list of output devices</b>:<br>(1) display monitors<br>(2) plasma displays<br>(3) liquid crystal displays (LCDs)<br>(4) organic light-emitting diodes (OLEDs)<br>(5) printers and plotters<br>(6) digital audio player.",
      "The slide gives only names. In one line each, from the lecture notes book (2023/24):<br>• <b>Plasma</b>: tiny cells of gas light up to make the picture.<br>• <b>LCD</b>: liquid crystals control the light of a lamp behind the screen.<br>• <b>OLED</b>: each point gives its own light, so no lamp is needed and the screen is thinner.<br>• <b>Plotter</b>: draws large designs such as maps and building plans.<br>• <b>Digital audio player</b>: stores and plays music files.",
      "The newer class slide adds a picture \"Common Output Devices of Computer\": monitor, printer, speakers, headphones, projector, touchscreen, plotter, GPS.",
      "<b>Trap</b>: a touch screen is in <b>both</b> lists. It takes your touch (input) and shows the picture (output). A <b>printer</b> is output only, and it was the answer to \"input devices include all of the following except\" (Final 2025/2026).",
      "<b>Special-purpose input and output devices</b>:<br>(1) <b>Multiple function printers</b>: one machine that prints, copies, scans and faxes.<br>(2) <b>E-books</b>: the <b>digital media equivalent of a conventional printed book</b>.<br>(3) <b>Computer-based navigation systems</b>, such as GPS in a car.<br>(4) <b>Eyebud screens</b>: <b>portable media devices that display video in front of one eye</b>.",
      "The slide prints \"E-books - Computer-based navigation systems\" on one line. They are two different things: the definition under that line (\"digital media equivalent of a conventional printed book\") belongs to <b>e-books</b> ‡."
     ]
    },
    {
     "h": "Computer system types",
     "pts": [
      "By purpose:<br>• <b>Special-purpose computers</b>: used for <b>limited applications</b> by <b>military and scientific research groups</b>, e.g. NASA.<br>• <b>General-purpose computers</b>: used for a <b>wide variety of applications</b>.",
      "<b>The types in the slides, in order</b>: handheld computers, portable computers, thin client, desktop computers, workstations, servers, mainframe computers, supercomputers. The slides show names and pictures only; the descriptions in the table are from the class lecture notes book (2023/24) and Sheet 2.",
      "<b>Thin client</b> (Sheet 2, question 8): a <b>low-cost, centrally managed computer with no internal or external attached drives</b> for data storage. It depends on a server for programs and storage.",
      "<b>Smartphones</b> are the primary device type used by people around the world to communicate, go online, and access and share information (Sheet 1, group C, question 3; Midterm 2022/2023). They are handheld computers.",
      "The first five types normally serve <b>one user</b> at a time. Servers, mainframes and supercomputers serve <b>many users</b> or very big jobs.",
      "<b>Scalability of servers</b> (lecture notes book 2023/24): the ability to increase the processing capability so that the system handles more users, data or transactions. <b>Scaling up</b> adds more powerful processors; <b>scaling out</b> adds many processors."
     ],
     "table": [
      [
       "Type",
       "What it is",
       "Picture on the slide"
      ],
      [
       "Handheld",
       "Fits in the hand; small and easy to carry",
       "Smartphones and tablets"
      ],
      [
       "Portable",
       "Small enough to carry easily, such as a laptop",
       "A thin laptop"
      ],
      [
       "Thin client",
       "Low-cost, centrally managed, no attached drives; gets data and software from the network. Example: Chromebook",
       "No separate picture"
      ],
      [
       "Desktop",
       "Single-user, versatile; enough power for most business tasks",
       "Monitor, case, keyboard, mouse"
      ],
      [
       "Workstation",
       "More powerful than a PC; for engineering, computer-aided design and video editing",
       "A user in front of several large screens"
      ],
      [
       "Server",
       "Used by many users to do a specific task, such as running network or Internet applications",
       "A tower case with a screen"
      ],
      [
       "Mainframe",
       "Large, powerful computer shared by dozens or hundreds of concurrent users over a network",
       "Large black cabinets (IBM System z10)"
      ],
      [
       "Supercomputer",
       "The most powerful, with the fastest processing; speed is measured in FLOPS. For weather forecasting and simulations",
       "A hall full of cabinets"
      ]
     ],
     "fig": [
      "is-comptypes"
     ],
     "figAt": {
      "is-comptypes": 4
     },
     "figH": {
      "is-comptypes": "Eight computer types, from the hand to the hall"
     }
    },
    {
     "h": "Selecting and upgrading; chapter summary",
     "pts": [
      "<b>Selecting and upgrading computer systems</b>:<br>• <b>Dispose of old equipment properly</b>.<br>• <b>Consider factors such as speed, cost, and performance</b> when upgrading: the <b>hard drive</b>, <b>main memory</b>, <b>printer</b> and <b>DVD burners</b>.",
      "\"Properly\" means: erase your data first, then recycle, because old equipment contains harmful materials ‡.",
      "<b>Hardware</b>: machinery that assists in the <b>input, processing, storage, and output</b> activities of an information system.",
      "<b>Hardware components</b>: central processing unit (CPU), input and output devices, communications devices, primary storage devices, and secondary storage devices.",
      "<b>From Lecture 4</b>: RAM is temporary and volatile. ROM (read-only memory) is nonvolatile. Multiprocessing is the simultaneous execution of two or more instructions at the same time.",
      "<b>From this lecture</b>: sequential access (in order) and direct access (in any order); secondary storage such as magnetic tapes and disks, DVDs and memory cards; enterprise storage options: attached storage, NAS and SAN; computers are either special-purpose or general-purpose."
     ]
    }
   ],
   "cards": [
    [
     "Secondary storage: three advantages over memory",
     "Nonvolatility, greater capacity, and greater economy."
    ],
    [
     "What decides the access method, capacity and portability of storage?",
     "The information system's objectives."
    ],
    [
     "Sequential access",
     "Records must be retrieved in order. Devices: sequential access storage devices (SASDs), such as magnetic tape."
    ],
    [
     "Direct access",
     "Records can be retrieved in any order. Devices: direct access storage devices (DASDs), such as the hard disk drive (HDD)."
    ],
    [
     "Types of secondary storage by technology",
     "1. Magnetic (tape, HDD, RAID). 2. Optical (CD, DVD). 3. Solid state (USB flash drive, memory card)."
    ],
    [
     "Magnetic tape",
     "A type of sequential secondary storage medium, now used primarily for storing backups of critical organizational data in the event of a disaster."
    ],
    [
     "Hard disk drive (HDD)",
     "A direct access storage device used to store and retrieve data from rapidly rotating disks coated with magnetic material."
    ],
    [
     "RAID",
     "Redundant Array of Independent (Inexpensive) Disks: stores extra bits or copies of the data on several disks, so if one drive fails the system can rebuild the lost data."
    ],
    [
     "CD-ROM, CD-R, CD-RW",
     "CD-ROM: data cannot be modified once recorded. CD-R: written once. CD-RW: written repeatedly."
    ],
    [
     "DVD",
     "An optical disc that looks like a CD but can store more data and access it more quickly (4.7 GB on the slide)."
    ],
    [
     "Solid state storage",
     "Stores data in memory chips rather than on hard disk drives or optical media. Example: USB flash drive, which is external, removable and rewritable."
    ],
    [
     "Attached storage versus NAS",
     "Attached storage: devices connected directly to a single computer. NAS: devices connected to a network instead of a single computer."
    ],
    [
     "Storage area network (SAN)",
     "A high-speed, special-purpose network that integrates different types of data storage devices into a single storage system and connects them to computing resources across an entire organization."
    ],
    [
     "Storage as a service",
     "A data storage model in which a provider rents space to people and organizations, who access it via the Internet."
    ],
    [
     "Data entry versus data input",
     "Data entry converts human-readable data into machine-readable form. Data input transfers machine-readable data into the system."
    ],
    [
     "Source data automation",
     "Capturing and editing data where it is originally created and in a form that can be directly entered into a computer, to ensure accuracy and timeliness."
    ],
    [
     "MICR",
     "Magnetic ink character recognition: special characters printed in magnetic ink are read and input rapidly to a computer, e.g. the numbers on the bottom of a check."
    ],
    [
     "Point-of-sale (POS) device",
     "A terminal used in retail operations to enter sale information into computer systems."
    ],
    [
     "RFID",
     "Radio Frequency Identification: reads information in a tag from a distance, without physical contact or a line of sight. The tag is a microchip with an antenna."
    ],
    [
     "Output devices on the slide",
     "Display monitors, plasma displays, LCDs, OLEDs, printers and plotters, digital audio player."
    ],
    [
     "Thin client",
     "A low-cost, centrally managed computer with no internal or external attached drives for data storage."
    ],
    [
     "Special-purpose versus general-purpose computers",
     "Special-purpose: limited applications, by military and scientific research groups. General-purpose: a wide variety of applications."
    ]
   ],
   "qa": [
    [
     "How does the role of main memory differ from the role of secondary storage?",
     "Main memory (primary storage) is closely associated with the CPU. It holds the program instructions and data being used now and gives them to the CPU rapidly. RAM is volatile, so its contents are lost when the power goes off.\nSecondary storage keeps programs and data for a long time, until they are needed. Compared with memory it offers nonvolatility, greater capacity and greater economy (a lower cost per megabyte), but it is slower.\nExamples: main memory is RAM and ROM; secondary storage is magnetic tape, hard disk, CD, DVD and flash memory.",
     "Sheet 2"
    ],
    [
     "What is RFID technology? Identify three practical uses for this technology.",
     "RFID (Radio Frequency Identification) reads the information contained in a tag from a distance, without making any physical contact or requiring a line of sight. It employs a microchip with an antenna that broadcasts its unique identifier and location to a receiver.\nThree uses (from the solved sheet, not in the slides ‡):\n1. Inventory: chips on retail items and readers in the store show when shelves should be restocked.\n2. Tracing animals: chips on sheep give a farm to fork traceability system.\n3. Asset tracking: following a company's equipment.",
     "Sheet 2"
    ],
    [
     "Mention and explain the accessing of records in secondary storage devices.",
     "There are two access methods.\n1. Sequential access: records must be retrieved in order. To reach record 10 the device passes records 1 to 9. The devices are called sequential access storage devices (SASDs), such as magnetic tape.\n2. Direct access: records can be retrieved in any order, without passing the ones before. The devices are called direct access storage devices (DASDs), such as the hard disk drive (HDD).",
     "Sheet 2"
    ],
    [
     "Classify secondary storage devices by the technology used and explain each type with examples.",
     "1. Magnetic: magnetic tape (sequential, used for backups), hard disk drive (direct access, rapidly rotating disks coated with magnetic material) and RAID (several disks, so lost data can be rebuilt).\n2. Optical: uses lasers to read and write data. CD-ROM cannot be modified once recorded, CD-R is written once, CD-RW is written repeatedly, and DVD looks like a CD but stores more data and accesses it more quickly.\n3. Solid state: stores data in memory chips rather than on hard disks or optical media, such as the USB flash drive (external, removable, rewritable) and memory cards."
    ],
    [
     "Explain the enterprise storage options, and draw the storage area network.",
     "1. Attached storage: devices like tapes and hard disks are connected directly to a single computer.\n2. Network-attached storage (NAS): storage devices connected to a network instead of a single computer; common in Internet and e-commerce applications.\n3. Storage area network (SAN): a high-speed, special-purpose network that joins different storage devices into a single storage system and connects them to the computers of the whole organization.\n4. Storage as a service: a provider rents storage space, and users access it via the Internet.\nDrawing: computers 1, 2 and 3 on the left, a box called storage area network in the middle, storage devices 1, 2 and 3 on the right, with two-way arrows between the box and every computer and device."
    ],
    [
     "Differentiate between data entry, data input and source data automation. Give an example.",
     "Data entry converts human-readable data into machine-readable form, such as typing a paper form.\nData input transfers machine-readable data into the system.\nSource data automation captures and edits data where it is originally created and in a form that can be directly entered into a computer, to ensure accuracy and timeliness. Example: salespeople enter sales orders into the computer at the time and place they take the orders."
    ],
    [
     "Explain these input devices: MICR, magnetic stripe card, POS device, touch-sensitive screen.",
     "MICR: a technique that enables special characters printed in magnetic ink to be read and input rapidly to a computer, such as the bank ID, account number and check number on a check.\nMagnetic stripe card: a card embedded with magnetic technology; personal information is read when it is swept through a card reader.\nPOS device: a terminal used in retail operations to enter sale information into computer systems.\nTouch-sensitive screen: a glass layer converts physical interactions, like touching with a finger, into digital signals."
    ],
    [
     "What are special-purpose input and output devices? List them with a short explanation.",
     "They are devices made for a particular need.\n1. Multiple function printers: one machine that prints, copies, scans and faxes.\n2. E-books: the digital media equivalent of a conventional printed book.\n3. Computer-based navigation systems, such as GPS in a car.\n4. Eyebud screens: portable media devices that display video in front of one eye."
    ],
    [
     "Differentiate between special-purpose and general-purpose computers, then list the computer system types.",
     "Special-purpose computers are used for limited applications by military and scientific research groups, e.g. NASA. General-purpose computers are used for a wide variety of applications.\nTypes in the slides: handheld computers, portable computers, thin clients, desktop computers, workstations, servers, mainframe computers and supercomputers."
    ]
   ],
   "quiz": [
    {
     "q": "After October 1, 2015, merchants who accept payments made via a chip card's magnetic stripe can continue to do so; however, they must accept responsibility for any fraudulent purchases. True or False?",
     "o": [
      [
       "True",
       "Correct. From that date the merchant who still reads the stripe instead of the chip carries the cost of fraud, because a stripe is easy to copy ‡."
      ],
      [
       "False",
       "Using the stripe was not forbidden and the merchant was not protected; the responsibility for fraud moved to the merchant ‡."
      ]
     ],
     "a": 0,
     "src": "Sheet 2"
    },
    {
     "q": "A ------------------ is a low-cost, centrally managed computer with no internal or external attached drives for data storage.",
     "o": [
      [
       "tablet",
       "A tablet is a handheld computer with its own internal storage, and it is not centrally managed by definition."
      ],
      [
       "thin client",
       "Correct. No attached drives, low cost and central management are the three marks of a thin client."
      ],
      [
       "nettop computer",
       "A nettop is a small, cheap desktop computer, but it still has its own drive for storage ‡."
      ],
      [
       "workstation",
       "A workstation is a powerful and expensive computer for engineering and design work, with its own drives ‡."
      ]
     ],
     "a": 1,
     "src": "Sheet 2"
    },
    {
     "q": "Compared with memory, which three advantages does secondary storage offer?",
     "o": [
      [
       "Higher speed, greater capacity and closeness to the CPU",
       "Speed and closeness to the CPU are advantages of main memory; only the capacity part is right."
      ],
      [
       "Volatility, portability and direct access",
       "Volatility is a weakness of RAM, not an advantage, and tape does not give direct access."
      ],
      [
       "Nonvolatility, greater capacity and greater economy",
       "Correct. These are the three words of the slide: data stays, more space, lower cost."
      ],
      [
       "Nonvolatility, higher speed and greater economy",
       "Two are right, but secondary storage is slower than memory, not faster. The missing one is capacity."
      ]
     ],
     "a": 2
    },
    {
     "q": "A magnetic tape holds 80 records and the program needs record 50. What must the device do?",
     "o": [
      [
       "Jump straight to record 50",
       "That is direct access, which a hard disk offers. A tape is a sequential device and cannot jump."
      ],
      [
       "Read the records backwards from 80 to 50",
       "Sequential access goes in order from the beginning, so it does not start from the last record."
      ],
      [
       "Copy all 80 records to ROM first",
       "ROM is read-only memory; nothing is copied into it to read a tape, and the lecture has no such step."
      ],
      [
       "Pass records 1 to 49, then read record 50",
       "Correct. Sequential access means the records are retrieved in order, so 49 records come first."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which optical disc lets you write data on it repeatedly?",
     "o": [
      [
       "CD-RW",
       "Correct. RW means rewritable: the drive can write the disc again and again."
      ],
      [
       "CD-R",
       "R means recordable: the data is written one time only and then stays as it is."
      ],
      [
       "CD-ROM",
       "ROM means read-only: the data cannot be modified once it has been recorded."
      ],
      [
       "Magnetic tape",
       "Tape can be rewritten, but it is a magnetic medium and not an optical disc read by a laser."
      ]
     ],
     "a": 0
    },
    {
     "q": "A server uses RAID and one of its hard drives fails. What does RAID allow the system to do?",
     "o": [
      [
       "Send the data to a storage provider over the Internet",
       "Renting space from a provider over the Internet is storage as a service, a different idea."
      ],
      [
       "Repair the broken drive automatically",
       "RAID protects the data, not the device; the failed drive must still be replaced by a new one ‡."
      ],
      [
       "Rebuild the lost data from the extra bits on the other drives",
       "Correct. The extra bits form a reconstruction map from which the lost data is rebuilt."
      ],
      [
       "Read the lost data from ROM",
       "ROM holds fixed instructions for the computer; it does not keep a copy of the files on the drives."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which description fits a USB flash drive?",
     "o": [
      [
       "Stores data on rotating disks coated with magnetic material",
       "That is the definition of a hard disk drive; a flash drive has no rotating parts."
      ],
      [
       "Stores data in memory chips; external, removable and rewritable",
       "Correct. It is the slide's example of a solid state storage device, with these three properties."
      ],
      [
       "Stores data with a laser and can be written only once",
       "A laser and one-time writing describe a CD-R, which is an optical disc."
      ],
      [
       "Loses its contents when it is unplugged",
       "Losing data without power describes RAM. Flash memory is nonvolatile, so files stay on it."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a small office, a hard disk is connected directly to the only computer. Which storage option is this?",
     "o": [
      [
       "Storage area network",
       "A SAN is a high-speed network joining many storage devices with many computers; here there is no network."
      ],
      [
       "Network-attached storage",
       "NAS devices are connected to a network instead of a single computer, the opposite of this case."
      ],
      [
       "Storage as a service",
       "That means renting space from a provider and reaching it over the Internet, not owning a local disk."
      ],
      [
       "Attached storage",
       "Correct. In attached storage the device is connected directly to a single computer."
      ]
     ],
     "a": 3
    },
    {
     "q": "A company pays a monthly rent for storage space and its employees reach their files via the Internet. Which model is it?",
     "o": [
      [
       "Storage as a service",
       "Correct. A provider rents space to people and organizations, who use it via the Internet."
      ],
      [
       "RAID",
       "RAID is a way of storing data on several disks to survive a drive failure; nobody rents anything."
      ],
      [
       "Attached storage",
       "Attached storage is a device plugged into one computer, such as an internal hard disk."
      ],
      [
       "Storage area network",
       "A SAN connects the storage devices and computers inside an organization; it is not rented online space."
      ]
     ],
     "a": 0
    },
    {
     "q": "A clerk types handwritten application forms into the computer. By the definitions of the lecture, this converts human-readable data into machine-readable form. It is called:",
     "o": [
      [
       "source data automation",
       "Here the data was first written on paper and typed later, so it is not captured in digital form at its source."
      ],
      [
       "data entry",
       "Correct. Data entry transfers data from manual form to digital form, which is the clerk's job."
      ],
      [
       "data input",
       "Data input is the next step: moving data that is already machine-readable into the system."
      ],
      [
       "data mining",
       "Data mining looks for hidden patterns in stored data; it is a Chapter 5 topic, not a way to enter data."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which technique reads the bank ID, account number and check number at the bottom of a check?",
     "o": [
      [
       "Radio Frequency Identification",
       "RFID reads a tag with a microchip and antenna by radio; a check carries printed characters."
      ],
      [
       "Speech recognition",
       "Speech recognition devices understand human speech and read nothing from paper."
      ],
      [
       "Magnetic ink character recognition",
       "Correct. The characters are printed in magnetic ink and read rapidly into the computer."
      ],
      [
       "Magnetic stripe card reading",
       "A magnetic stripe is on a plastic card that is swept through a reader; the check uses magnetic ink."
      ]
     ],
     "a": 2
    },
    {
     "q": "A terminal used in retail operations to enter sale information into computer systems is a:",
     "o": [
      [
       "workstation",
       "A workstation is a powerful computer for one technical user, such as an engineer."
      ],
      [
       "ATM device",
       "An ATM serves bank customers who want basic banking transactions, not shop sales."
      ],
      [
       "plotter",
       "A plotter is an output device that draws large designs; it enters no information."
      ],
      [
       "point-of-sale device",
       "Correct. POS devices stand where the sale happens and enter its data into the system."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which one is an output device?",
     "o": [
      [
       "Bar-code scanner",
       "It captures and reads the information in a bar code, so data goes into the computer: input."
      ],
      [
       "Plotter",
       "Correct. The slide lists printers and plotters among the output devices."
      ],
      [
       "Optical data reader",
       "It captures visual information and translates it into digital information, which is an input job."
      ],
      [
       "Digital camera",
       "The slides define it as an input device that records images or video in digital form."
      ]
     ],
     "a": 1
    },
    {
     "q": "Portable media devices that display video in front of one eye are called:",
     "o": [
      [
       "eyebud screens",
       "Correct. This is the slide's definition, under special-purpose input and output devices."
      ],
      [
       "e-books",
       "An e-book is the digital media equivalent of a conventional printed book, not a video screen."
      ],
      [
       "plasma displays",
       "Plasma displays are ordinary large screens that a whole room can watch, not worn at one eye."
      ],
      [
       "digital audio players",
       "A digital audio player gives sound; the definition here speaks about video."
      ]
     ],
     "a": 0
    },
    {
     "q": "Special-purpose computers are used for:",
     "o": [
      [
       "a wide variety of applications in homes and offices",
       "A wide variety of applications is exactly the definition of general-purpose computers."
      ],
      [
       "storing backups of critical data in the event of a disaster",
       "Keeping backups is the main job of magnetic tape, which is a storage medium and not a computer type."
      ],
      [
       "limited applications by military and scientific research groups",
       "Correct. The newer slide adds NASA as an example."
      ],
      [
       "communicating and going online by most people in the world",
       "That describes smartphones, which are general-purpose handheld computers."
      ]
     ],
     "a": 2
    },
    {
     "q": "Secondary storage is faster than main memory, and that is why the CPU takes its instructions directly from it. True or False?",
     "o": [
      [
       "True",
       "The two parts are both wrong: main memory is the faster one, and it is the one that feeds the CPU."
      ],
      [
       "False",
       "Correct. Secondary storage is slower; programs are first loaded into main memory, which gives them to the CPU rapidly."
      ]
     ],
     "a": 1
    },
    {
     "q": "A high-speed, special-purpose network that integrates different types of data storage devices into a single storage system and connects them to computing resources across an entire organization is called:",
     "o": [
      [
       "network-attached storage",
       "NAS is a group of storage devices plugged into a network instead of one computer; it is not itself a special-purpose network."
      ],
      [
       "storage area network",
       "Correct. The sentence describes a network made only for storage, and that is the SAN of Figure 3.9."
      ],
      [
       "storage as a service",
       "This is storage space rented from a provider and used via the Internet, not a network inside the organization."
      ],
      [
       "enterprise data storage solution",
       "This is only a general name that covers attached storage, NAS and SAN; the sentence defines one of them."
      ]
     ],
     "a": 1,
     "src": "Midterm 2022/23 Model B · Sheet 2"
    },
    {
     "q": "the operation that involves capturing and editing data where it is originally created and in a form that can be directly entered into a computer to ensure accuracy and timeliness is called:",
     "o": [
      [
       "data entry",
       "Data entry converts human-readable data into machine-readable form, and it can happen later, far from the source."
      ],
      [
       "data input",
       "Data input transfers data that is already machine-readable into the system; it does not speak about where the data was created."
      ],
      [
       "Source data automation",
       "Correct. \"Where it is originally created\" and \"directly entered\" are the key words of source data automation."
      ],
      [
       "enterprise data storage solution",
       "This is about keeping the data of an organization, not about capturing it at its source."
      ]
     ],
     "a": 2,
     "src": "Midterm 2022/23 Model A · Sheet 2"
    },
    {
     "q": "are the primary device type used by people around the world to communicate, go online, and access and share information.",
     "o": [
      [
       "Personal computers",
       "A desktop personal computer stays in one place, so it is no longer the main way to communicate and go online."
      ],
      [
       "Laptops",
       "A laptop is a portable computer, used mostly for work and study; far fewer people have one with them all day."
      ],
      [
       "Smartphones",
       "Correct. The model answer of the 2022/2023 midterm is smartphones; they are handheld computers that people carry all day."
      ],
      [
       "Tablets",
       "A tablet is a handheld computer too, but many fewer people use one than a smartphone."
      ]
     ],
     "a": 2,
     "src": "Midterm 2022/23 Model B · Sheet 1"
    },
    {
     "q": "Which technology allows computers to identify objects using radio waves?",
     "o": [
      [
       "GPS",
       "GPS uses satellite signals to find a location; it does not identify a tagged object ‡."
      ],
      [
       "OCR",
       "OCR (optical character recognition) reads printed characters with light, so it needs to see the text."
      ],
      [
       "RFID",
       "Correct. RFID stands for Radio Frequency Identification: a tag on the object sends its identifier by radio to a reader, with no contact and no line of sight (L5, Input Devices)."
      ],
      [
       "MICR",
       "MICR reads characters printed in magnetic ink, such as the numbers at the bottom of a bank check."
      ]
     ],
     "a": 2,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Which device is primarily used to enter printed text into a computer?",
     "o": [
      [
       "monitor",
       "A monitor is an output device: it displays information from the computer to the user."
      ],
      [
       "printer",
       "A printer works in the opposite direction: it puts text from the computer onto paper."
      ],
      [
       "speaker",
       "A speaker is an output device for sound and has nothing to do with printed text."
      ],
      [
       "scanner",
       "Correct. Scanning devices are input devices that capture printed text and images and turn them into digital data (L5, Input Devices)."
      ]
     ],
     "a": 3,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Which storage device uses laser technology to read and write data?",
     "o": [
      [
       "Magnetic disk",
       "A magnetic disk stores data on rotating disks coated with magnetic material, using magnetism and not light."
      ],
      [
       "Optical disk",
       "Correct. Optical storage devices (CD, DVD) use lasers to read and write data (L5, Optical Secondary Storage Devices)."
      ],
      [
       "RAM",
       "RAM is a set of electronic memory chips; it is primary storage and is volatile."
      ],
      [
       "Flash memory",
       "Flash memory is solid state: it stores data in memory chips with no laser and no moving parts."
      ]
     ],
     "a": 1,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Which device is commonly used at supermarket checkout counters to read product codes?",
     "o": [
      [
       "Barcode scanner",
       "Correct. A bar-code scanner is an input device that captures and reads the information contained in a bar code (L5, Input Devices), as at a supermarket checkout."
      ],
      [
       "Plotter",
       "A plotter is an output device that draws large designs and maps on paper."
      ],
      [
       "Joystick",
       "A joystick is an input device for moving objects on the screen, mostly in games; it reads no codes ‡."
      ],
      [
       "Microphone",
       "A microphone captures sound for speech recognition, not printed product codes."
      ]
     ],
     "a": 0,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Input devices include all of the following <b>except</b>:",
     "o": [
      [
       "mouse",
       "A mouse is a personal computer input device, so it does belong to the list."
      ],
      [
       "keyboard",
       "A keyboard is the basic personal computer input device, so it is not the exception."
      ],
      [
       "scanner",
       "Scanning devices capture text and images into the computer, so they are input devices."
      ],
      [
       "Printer",
       "Correct. A printer is an output device (L5, Output Devices: printers and plotters)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "Fill the table with the correct term: <i>Is the operation that involves capturing and editing data where it is originally created and in a form that can be directly entered into a computer to ensure accuracy and timeliness.</i>",
     "o": [
      [
       "TPS",
       "A TPS records completed business transactions such as sales and payroll; it does not have the job described here."
      ],
      [
       "Control unit",
       "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here."
      ],
      [
       "Extranet",
       "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet."
      ],
      [
       "Source data automation",
       "Correct. Source data automation is capturing and editing data where it is originally created, in a form that can be directly entered into a computer, to ensure accuracy and timeliness (L5, Input devices; Sheet 2, question 6)."
      ],
      [
       "Expert system",
       "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
      ],
      [
       "Parallel Computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "Cache memory",
       "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
      ]
     ],
     "a": 3,
     "src": "Midterm 2026/27 Form A, Midterm 2023/24 Model B"
    },
    {
     "q": "An organization wants a nonvolatile medium for backups that retrieves records in sequence. Which choice fits?",
     "o": [
      [
       "Magnetic tape",
       "Correct. Magnetic tape is a nonvolatile sequential access medium used mainly for backup (L5, Access Methods; Devices)."
      ],
      [
       "RAM",
       "RAM is volatile, so the backup would be lost when the power goes off, and its access is random, not sequential."
      ],
      [
       "CPU registers",
       "Registers are tiny, volatile storage areas inside the CPU, impossible for backups."
      ],
      [
       "Cache memory",
       "Cache is small, volatile high-speed memory for the processor, not a backup medium."
      ]
     ],
     "a": 0,
     "src": "Midterm 2026/27 Form A"
    },
    {
     "q": "A warehouse must read tags without physical contact or a line of sight. Which input technology should it choose?",
     "o": [
      [
       "OCR",
       "OCR reads printed characters optically, so it needs to see them: a line of sight ‡."
      ],
      [
       "MICR",
       "MICR reads characters printed in magnetic ink, such as bank checks, which pass through the reader."
      ],
      [
       "Magnetic stripe reader",
       "A magnetic stripe card must be swept through the card reader, which is physical contact."
      ],
      [
       "RFID",
       "Correct. An RFID reader reads the information in a tag from a distance, without physical contact or a line of sight (L5, Input Devices, Radio Frequency Identification)."
      ]
     ],
     "a": 3,
     "src": "Midterm 2026/27 Form A"
    },
    {
     "q": "A file system must retrieve records in any order. Which device and access method fit this requirement?",
     "o": [
      [
       "Magnetic tape with sequential access",
       "Tape with sequential access is a real pair, but it returns records only in order."
      ],
      [
       "Magnetic tape with direct access",
       "Magnetic tape cannot offer direct access; it is a sequential access storage device (SASD)."
      ],
      [
       "HDD with sequential access",
       "The device is right, but sequential access means in order, which breaks the 'any order' requirement."
      ],
      [
       "HDD with direct access",
       "Correct. Direct access means that records can be retrieved in any order, and the hard disk drive (HDD) is a direct access storage device (L5, Access Methods)."
      ]
     ],
     "a": 3,
     "src": "Midterm 2026/27 Form B"
    }
   ]
  },
  {
   "n": 6,
   "title": "Chapter 4 (part 1): Systems Software and Operating Systems",
   "notes": [
    {
     "h": "Why learn about software: programs and documentation",
     "pts": [
      "Software is <b>indispensable</b> for any computer system and for the people using it. Hardware without software does nothing.",
      "<b>Computer programs:</b> sequences of instructions for the computer.",
      "<b>Documentation:</b> describes the program functions. It is written for people, to help them understand and use the program; the computer does not execute it.",
      "<b>Types of software</b> (first view in the lecture): <b>systems software</b> is needed to input data from the keyboard, do the calculations and print the results as output; <b>application software</b> helps users to achieve career goals and enrich their life.",
      "<b>Examples of application software:</b> stock trading, scientific, accounting, taxes."
     ]
    },
    {
     "h": "System software versus application software",
     "pts": [
      "<b>System software:</b> programs that <b>control the hardware</b>. It coordinates the activities of hardware and programs. It has three types: <b>operating systems, utility programs, middleware</b>.",
      "<b>Application software:</b> programs that help <b>user needs</b>: they help users solve particular problems.",
      "<b>Where application software is kept:</b> in most cases it resides on the computer's hard disk. It can also be stored on CDs, DVDs, and flash or keychain storage devices.",
      "<b>Computer system platform:</b> the combination of a <b>hardware configuration and systems software</b>. Example: a PC with an Intel processor that runs Windows ‡.",
      "Exam trap: utilities and middleware are <b>system</b> software. The two main categories are <b>application and system</b>, not \"operating system and application\"."
     ],
     "table": [
      [
       "Point",
       "System software",
       "Application software"
      ],
      [
       "Job",
       "Controls the hardware; coordinates hardware and programs",
       "Helps users solve problems and do specific tasks"
      ],
      [
       "Serves",
       "The computer",
       "The user"
      ],
      [
       "Talks to",
       "The hardware and the applications",
       "The system software, which then directs the hardware"
      ],
      [
       "Types",
       "Operating systems, utility programs, middleware",
       "Proprietary, off-the-shelf (Lecture 7)"
      ],
      [
       "Examples",
       "Windows, Linux, Mac OS X",
       "Word processing, spreadsheet, payroll, taxes"
      ]
     ]
    },
    {
     "h": "Spheres of influence and Table 4.1",
     "pts": [
      "<b>Sphere of influence:</b> the scope of problems and opportunities addressed by a particular organization. For most companies the spheres are <b>personal, workgroup and enterprise</b>.",
      "<b>1. Personal:</b> serves the needs of an <b>individual user</b>; the software helps users improve their effectiveness.",
      "<b>2. Workgroup:</b> serves the needs of a <b>workgroup</b>; the software helps the workgroup attain its common goals.",
      "<b>3. Enterprise:</b> serves the needs of the <b>whole organization</b> in its interaction with its environment ‡ (the slide dropped the words \"needs of the organization\"); the software helps the enterprise to input data and process all transactions.",
      "Table 4.1 crosses the two types of software with the three spheres. Read it by row: systems software grows from PC operating systems to mainframe operating systems; application software grows from Word-like programs to payroll."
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
     ],
     "fig": [
      "is-spheres-soft"
     ],
     "figAt": {
      "is-spheres-soft": 4
     },
     "figH": {
      "is-spheres-soft": "Table 4.1: from one user to the whole company"
     }
    },
    {
     "h": "The operating system: definition, Figure 4.4 and the kernel",
     "pts": [
      "<b>Operating system (OS):</b> a set of programs that <b>control the hardware and act as an interface with applications</b>.",
      "<b>Figure 4.4 (draw it when the exam asks for a diagram):</b> the role of the operating system and other systems software is as an <b>interface or buffer between application software and hardware</b>. The arrows go both ways: requests go down to the hardware and results come back up to the user.",
      "Another slide draws the same idea as stacked layers: <b>users</b>, application software, system software, <b>hardware</b>. The two software layers are in the middle. A third picture shows rings: <b>hardware in the centre</b>, then the operating system, then application programs, then the user outside.",
      "<b>Kernel:</b> ties all components of the OS together and regulates other programs. It is the <b>heart of the operating system</b> and controls its most critical processes (Sheet 3, question 3)."
     ],
     "formula": [
      "Users",
      "  <->  Application software",
      "  <->  Operating system and",
      "       systems software",
      "  <->  Hardware"
     ],
     "fig": [
      "is-os-layers"
     ],
     "figAt": {
      "is-os-layers": 1
     },
     "figH": {
      "is-os-layers": "Figure 4.4: what happens when you press Print"
     }
    },
    {
     "h": "The eight activities of the operating system",
     "pts": [
      "<b>1. Control</b> (newer class slide: perform) <b>common computer hardware functions.</b>",
      "<b>2. Provide a user interface and input/output management.</b>",
      "<b>3. Provide a degree of hardware independence.</b>",
      "<b>4. Manage system memory.</b>",
      "<b>5. Manage processing tasks.</b>",
      "<b>6. Provide networking capability.</b>",
      "<b>7. Control access to system resources.</b>",
      "<b>8. Manage files.</b>",
      "The picture on this slide puts the <b>operating system in the centre</b> with two-way arrows to four things: the <b>user</b>, the <b>files</b>, the <b>hardware</b> and the <b>application programs</b>.",
      "The detail slides of the older file number memory management as 3 and hardware independence as 4. The order does not matter in an answer; the eight names do."
     ],
     "fig": [
      "is-os-hub"
     ],
     "figAt": {
      "is-os-hub": 8
     },
     "figH": {
      "is-os-hub": "The OS in the centre: its eight activities"
     }
    },
    {
     "h": "Activities 1 and 2: hardware functions and the user interface",
     "pts": [
      "<b>Common hardware functions (four):</b> get input from the keyboard or some other input device; retrieve data from disks; store data on disks; display information on a monitor or printer.",
      "<b>User interface:</b> allows individuals to <b>access and command</b> the computer system.",
      "<b>a. Command-based user interface:</b> uses <b>text commands</b>; you give text commands to the computer to perform basic activities. Example: the Command Prompt window, MS-DOS.",
      "<b>b. Graphical user interface (GUI):</b> uses <b>icons and menus</b> displayed on screen to send commands to the computer system. Example: a Windows folder window.",
      "Sheet 3 asks for <b>five</b> user interfaces but the slides teach only these two. The lecture notes book (2023/24) completes the answer: <b>speech recognition interface</b>, you speak commands; <b>touch (natural or multitouch) interface</b>, you touch the screen; <b>sight interface</b>, the computer acts depending on where a person is looking on the screen."
     ],
     "fig": [
      "is-two-faces"
     ],
     "figAt": {
      "is-two-faces": 3
     },
     "figH": {
      "is-two-faces": "One job, two interfaces: delete a file"
     }
    },
    {
     "h": "Memory management and virtual memory",
     "pts": [
      "<b>Memory management:</b> control how memory is accessed and <b>maximize available memory and storage</b>.",
      "<b>Virtual memory:</b> swapping parts of programs and data between memory and magnetic disks (these are the words of Exam 2024/25). The newer class slide: it <b>allocates space on the hard disk to supplement the functional memory capacity of RAM</b>, and it works by swapping programs or parts of programs between memory and one or more disk devices, a concept called <b>paging</b>.",
      "<b>How it works:</b> the OS uses part of the disk as if it were extra RAM. Parts that are needed now stay in RAM; parts that are not needed now wait on the disk; when one of them is needed it is swapped in.",
      "<b>Example:</b> RAM is 4 GB and the open programs need 6 GB. At least 2 GB of their parts must wait on the disk, and the programs still run ‡.",
      "<b>Advantage:</b> you can run more or larger programs than RAM alone allows; it reduces the idle time of the CPU and increases the number of jobs that can run. <b>Price:</b> the disk is much slower than RAM, so too much swapping makes the computer slow ‡."
     ],
     "fig": [
      "is-virtual-memory"
     ],
     "figAt": {
      "is-virtual-memory": 3
     },
     "figH": {
      "is-virtual-memory": "Virtual memory: 6 GB of programs in 4 GB of RAM"
     }
    },
    {
     "h": "Hardware independence and the API (Figure 4.6)",
     "pts": [
      "<b>Hardware independence:</b> the ability of a software program to run on <b>any platform</b>, without concern for the specific underlying hardware (newer class slide).",
      "<b>Application program interface (API):</b> allows applications to <b>make use of the operating system</b>.",
      "Fuller definition (newer class slide): an API is a <b>set of programming instructions and standards</b> that enable one software program to access and use the services of another software program.",
      "<b>Figure 4.6:</b> the application software is on top, the operating system below it, the computer system hardware at the bottom. The <b>API is the link between the application software and the operating system</b>, not between the OS and the hardware.",
      "<b>Purpose:</b> applications request services from the OS through the API, so the programmer does not write separate code for every kind of disk or printer ‡. Example: a program asks the OS to save a file and the OS handles the disk ‡."
     ],
     "formula": [
      "Application software",
      "   ||  API  ||",
      "Operating system",
      "Computer system hardware"
     ],
     "fig": [
      "is-api-link"
     ],
     "figAt": {
      "is-api-link": 3
     },
     "figH": {
      "is-api-link": "Figure 4.6: change the device, keep the program"
     }
    },
    {
     "h": "Processing tasks: multitasking, time-sharing, multiprocessing, scalability",
     "pts": [
      "Operating systems use basic approaches to task management to <b>increase the amount of processing</b> that can be accomplished in a given amount of time.",
      "<b>Multitasking:</b> more than one <b>program</b> running at the same time. On one CPU the OS switches between them so fast that they only <b>seem</b> simultaneous ‡.",
      "<b>Time-sharing (multi-user):</b> more than one <b>person</b> using a computer system at the same time.",
      "<b>Multiprocessing:</b> supports running a program on <b>more than one CPU</b> (newer class slide). Chapter 3 defines it as the simultaneous execution of <b>two or more instructions</b> at the same time (Lecture 4). Both wordings are correct.",
      "<b>Scalability:</b> the ability to handle an <b>increasing number of concurrent users smoothly</b>. It is an ability of the system, not one more way of running tasks.",
      "Sheet 3 asks for <b>five</b> approaches: multiuser (time-sharing), multiprocessing, multitasking, plus two that only the lecture notes book (2023/24) explains: <b>multithreading</b>, different threads of a <b>single program</b> run concurrently, and <b>real time</b>, the system <b>responds to input instantly</b> (jet engines, air bags, antilock brakes). A thread is a set of instructions that is independent of other threads.",
      "<b>Tell them apart by one word:</b> programs = multitasking; persons = time-sharing; CPUs = multiprocessing; growing number of users = scalability."
     ],
     "fig": [
      "is-task-words"
     ],
     "figAt": {
      "is-task-words": 4
     },
     "figH": {
      "is-task-words": "Programs, persons, CPUs, growth: four words"
     }
    },
    {
     "h": "Activities 6, 7 and 8: networking, access control, files",
     "pts": [
      "<b>Networking capability:</b> features that aid users in connecting to a computer network. It allows computers in a network to <b>send and receive data and share computing resources</b>.",
      "<b>Control access to system resources:</b> protection against unauthorized access, by <b>logons and passwords</b>.",
      "<b>File management:</b> ensures that files in <b>secondary storage</b> are (a) available when needed and (b) protected from access by unauthorized users.",
      "Do not mix them: activity 7 decides <b>who may use the system</b> and its resources; activity 8 looks after the <b>files on the disk</b>, and protects them too."
     ]
    },
    {
     "h": "Current operating systems: Microsoft, Apple, Linux",
     "pts": [
      "<b>Microsoft PC operating systems, the old ones:</b> <b>PC-DOS and MS-DOS</b>, early, command-driven OSs.",
      "<b>Windows XP:</b> greatly improved stability and security over previous versions of Windows. <b>Windows XP N:</b> for the European market. <b>Windows XP Professional X64:</b> for computers with newer 64-bit capabilities. <b>Windows XP Media Center Edition:</b> incorporates additional multimedia features.",
      "Then <b>Vista</b>, and <b>Windows 11, version 22H2</b>, which the slide calls the latest version of Windows. Newer releases came out after the slide was written ‡.",
      "<b>Apple operating systems:</b> often provide cutting-edge tools in <b>graphics and music</b> not available from Microsoft. Mac OS X versions: Jaguar (OS X.2), Panther (OS X.3), <b>Tiger (OS X.4): support for 64-bit computing, Dashboard, Spotlight</b>, etc. The slide calls Mac OS 12 (Monterey) the latest; newer ones exist now ‡.",
      "<b>Linux:</b> developed by <b>Linus Torvalds in 1991</b>; an <b>open-source</b> product; it is <b>only the kernel</b> of an OS.",
      "Several <b>distributions</b> add capabilities and applications that form a <b>complete OS</b>. Examples: Red Hat Linux, Caldera Open Linux. The slide writes \"Kali Linux 2022.2: latest version of Linux\"; correctly, Kali is one <b>distribution</b>, not a version of Linux itself ‡."
     ]
    },
    {
     "h": "Table 4.2: operating systems by sphere; workgroup, enterprise, small and embedded",
     "pts": [
      "<b>Linux</b> is the only name in Table 4.2 that stands in <b>all three columns</b>, so it is the OS that can run in all three spheres of influence (Sheet 3 and two finals). Windows needs a different product, Windows Server, outside the personal sphere.",
      "<b>Workgroup operating systems</b> (slide list): Windows Server, UNIX, NetWare, Red Hat Linux, Mac OS X Server.",
      "<b>Enterprise operating systems</b> (slide list): <b>z/OS</b>, IBM's first 64-bit enterprise OS; <b>MPE/iX</b>; <b>HP-UX</b>, a robust UNIX-based OS from Hewlett-Packard; <b>Linux</b>.",
      "Table 4.2 also puts z/OS and HP-UX under workgroup. They are never personal operating systems.",
      "<b>Virtual server</b> (Sheet 3, question 6; not in the slides): a server that <b>simulates a computer's hardware architecture in software</b>, so that a single server can run operating systems and software designed for other architectures, or run several operating systems simultaneously on one system.",
      "For <b>small computers, embedded computers and special-purpose devices</b> the lecture lists three operating systems: <b>Palm OS, Windows Embedded, Windows Mobile</b>. The slide shows a handheld (pocket) computer.",
      "<b>Embedded system</b> (asked in Sheet 3): a computer system, including some sort of processor, that is <b>implanted in and dedicated to the control of another device</b> (lecture notes book 2023/24).",
      "Examples: a digital watch, a digital camera, a calculator, a washing machine, the engine controller of a car."
     ],
     "table": [
      [
       "Personal",
       "Workgroup",
       "Enterprise"
      ],
      [
       "Microsoft Windows",
       "Microsoft Windows Server",
       "Microsoft Windows Server"
      ],
      [
       "Mac OS X, iOS",
       "Mac OS X Server",
       "(none)"
      ],
      [
       "Linux",
       "Linux",
       "Linux"
      ],
      [
       "Google Android, Chrome OS",
       "UNIX",
       "UNIX"
      ],
      [
       "HP webOS",
       "IBM i and z/OS",
       "IBM i and z/OS"
      ],
      [
       "(none)",
       "HP-UX",
       "HP-UX"
      ]
     ],
     "fig": [
      "is-os-table42"
     ],
     "figAt": {
      "is-os-table42": 0
     },
     "figH": {
      "is-os-table42": "Table 4.2: which one runs in all three spheres?"
     }
    },
    {
     "h": "Utility programs and Table 4.3",
     "pts": [
      "<b>Utility program:</b> a program that helps to <b>perform maintenance or correct problems</b> with a computer system.",
      "<b>Types (seven):</b> 1. hardware utilities; 2. virus-detection and recovery utilities; 3. file-compression utilities; 4. spam and pop-up blocker utilities; 5. network and Internet utilities; 6. server and mainframe utilities; 7. other utilities.",
      "<b>Other utilities</b> do four jobs: manage and protect corporate documents; help people with visual disabilities use the Internet; monitor employees; search for files and documents.",
      "<b>One example for each type</b> (the exam asks for this): hardware: a disk checking or defragmenting tool ‡; virus: antivirus and antispyware software; compression: WinZip ‡; spam and pop-up: the pop-up blocker of a browser ‡; network: the <code>ping</code> command ‡; server and mainframe: software that reports the status of a computer job; other: a screen reader ‡.",
      "Table 4.3 gives nine utilities, three for each sphere. The personal ones are the easiest to remember: compress data, screen saver, antivirus and antispyware.",
      "<b>OS versus utility:</b> both are system software. The OS runs and manages the whole computer all the time; a utility does one maintenance or repair job when it is needed ‡."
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
       "Software that manages an uninterruptible power supply to do a controlled shutdown of the workgroup computer in the event of a loss of power",
       "Software that compares the content of one file with another and identifies any differences"
      ],
      [
       "Antivirus and antispyware software",
       "Software that reports unsuccessful user logon attempts",
       "Software that reports the status of a particular computer job"
      ]
     ]
    },
    {
     "h": "Middleware and enterprise application integration (EAI)",
     "pts": [
      "<b>Middleware:</b> software that provides <b>messaging services</b> that allow <b>different applications to communicate and exchange data</b>.",
      "The use of middleware is known as <b>enterprise application integration (EAI)</b>. It is implemented to address situations in which a company <b>acquires different types of information systems</b> (newer class slide).",
      "Middleware can also be used as an <b>interface between the Internet and older legacy systems</b>. A legacy system is an old system that the company still uses ‡.",
      "<b>Example:</b> a company buys another company; the sales program and the stock program are different, and middleware carries messages between them ‡.",
      "Do not mix it with the API: the <b>API</b> links an application to the <b>operating system</b> (Figure 4.6); <b>middleware</b> links <b>different applications</b> to each other."
     ],
     "fig": [
      "is-middleware"
     ],
     "figAt": {
      "is-middleware": 3
     },
     "figH": {
      "is-middleware": "Middleware joins two programs that cannot talk"
     }
    }
   ],
   "cards": [
    [
     "Computer programs",
     "Sequences of instructions for the computer."
    ],
    [
     "System software and its three types",
     "Programs that control the hardware and coordinate the activities of hardware and programs. Types: operating systems, utility programs, middleware."
    ],
    [
     "Application software",
     "Programs that help users solve particular problems and perform specific tasks. Examples: stock trading, scientific, accounting, taxes."
    ],
    [
     "Computer system platform",
     "The combination of a hardware configuration and systems software."
    ],
    [
     "Sphere of influence",
     "The scope of problems and opportunities addressed by a particular organization: personal, workgroup and enterprise."
    ],
    [
     "Operating system (OS)",
     "A set of programs that control the hardware and act as an interface with applications."
    ],
    [
     "Role of the OS in Figure 4.4",
     "An interface or buffer between application software and hardware. Order: users, application software, operating and systems software, hardware."
    ],
    [
     "Kernel",
     "Ties all components of the OS together and regulates other programs. It is the heart of the OS and controls its most critical processes."
    ],
    [
     "The eight activities of the OS",
     "1. Control common computer hardware functions. 2. Provide a user interface and input/output management. 3. Provide a degree of hardware independence. 4. Manage system memory. 5. Manage processing tasks. 6. Provide networking capability. 7. Control access to system resources. 8. Manage files."
    ],
    [
     "Four common hardware functions",
     "Get input from the keyboard or some other input device. Retrieve data from disks. Store data on disks. Display information on a monitor or printer."
    ],
    [
     "Command-based interface versus GUI",
     "Command-based: uses text commands. GUI: uses icons and menus to send commands to the computer system."
    ],
    [
     "Virtual memory",
     "Swapping parts of programs and data between memory and magnetic disks, so the computer can work as if it had more memory than its RAM."
    ],
    [
     "API",
     "Application program interface: allows applications to make use of the operating system. It is a set of programming instructions and standards that enable one program to access and use the services of another."
    ],
    [
     "Hardware independence",
     "The ability of a software program to run on any platform, without concern for the specific underlying hardware."
    ],
    [
     "Multitasking versus time-sharing",
     "Multitasking: more than one program running at the same time. Time-sharing: more than one person using a computer system at the same time."
    ],
    [
     "Multiprocessing (as an OS approach)",
     "Supports running a program on more than one CPU."
    ],
    [
     "Scalability",
     "The ability to handle an increasing number of concurrent users smoothly."
    ],
    [
     "Linux: four facts",
     "Developed by Linus Torvalds in 1991. Open-source product. Only the kernel of an OS. Distributions such as Red Hat Linux add what forms a complete OS. It runs in all three spheres."
    ],
    [
     "Utility program",
     "A program that helps to perform maintenance or correct problems with a computer system."
    ],
    [
     "The seven types of utility programs",
     "Hardware; virus-detection and recovery; file-compression; spam and pop-up blocker; network and Internet; server and mainframe; other utilities."
    ],
    [
     "Middleware",
     "Software that provides messaging services that allow different applications to communicate and exchange data. It can also be an interface between the Internet and older legacy systems."
    ],
    [
     "Enterprise application integration (EAI)",
     "The name for the use of middleware. It is implemented when a company acquires different types of information systems."
    ]
   ],
   "qa": [
    [
     "Identify and briefly discuss the three spheres of influence used to identify the scope of problems and opportunities that software addresses.",
     "A sphere of influence is the scope of problems and opportunities addressed by a particular organization.\n1. Personal: serves the needs of an individual user. The software helps users improve their effectiveness. Example: word processing, spreadsheet.\n2. Workgroup: serves the needs of a workgroup. The software helps the workgroup attain its common goals. Example: electronic mail, group scheduling, shared work.\n3. Enterprise: serves the needs of the organization in its interaction with its environment. The software helps the enterprise to input data and process all transactions. Example: general ledger, order entry, payroll, human resources.",
     "Sheet 3"
    ],
    [
     "What is the role of the computer operating system? Identify several activities performed by this key piece of software.",
     "Role: the operating system is a set of programs that control the hardware and act as an interface with applications. It stands as an interface or buffer between application software and hardware (draw Figure 4.4: users, application software, operating and systems software, hardware, with two-way arrows).\nActivities:\n1. Control common computer hardware functions.\n2. Provide a user interface and input/output management.\n3. Provide a degree of hardware independence.\n4. Manage system memory.\n5. Manage processing tasks.\n6. Provide networking capability.\n7. Control access to system resources.\n8. Manage files.",
     "Sheet 3"
    ],
    [
     "What is an application programming interface (API)? What purpose does it serve?",
     "An API is a set of programming instructions and standards that enable one software program to access and use the services of another software program.\nPurpose: it allows applications to make use of the operating system. In Figure 4.6 it links the application software to the operating system, which controls the hardware. This gives a degree of hardware independence: the application can run without concern for the specific underlying hardware.",
     "Sheet 3"
    ],
    [
     "What is the kernel of the operating system?",
     "The kernel is the heart of the operating system. It ties all components of the OS together, regulates other programs, and controls the most critical processes. Example: Linux by itself is only the kernel of an OS; distributions such as Red Hat Linux add the rest.",
     "Sheet 3"
    ],
    [
     "Identify and briefly discuss five types of operating system user interfaces.",
     "A user interface allows individuals to access and command the computer system.\n1. Command-based: the user types text commands to perform basic activities (MS-DOS, Command Prompt).\n2. Graphical user interface (GUI): the user sends commands with icons and menus displayed on screen (Windows).\nThe slides teach only these two. To complete five:\n3. Speech (voice) interface: the user speaks the commands.\n4. Touch interface: the user touches the screen.\n5. Sight interface: a camera follows where the user is looking on the screen.",
     "Sheet 3"
    ],
    [
     "Identify and briefly describe the five basic approaches to task management employed in operating systems.",
     "These approaches increase the amount of processing that can be accomplished in a given amount of time.\n1. Multiuser (time-sharing): more than one person using a computer system at the same time.\n2. Multiprocessing: supports running a program on more than one CPU.\n3. Multitasking: more than one program running at the same time.\n4. Multithreading: different threads of a single program run concurrently.\n5. Real time: the system responds to input instantly.\nThe first three are in the class slides; all five are in the lecture notes book (2023/24).",
     "Sheet 3"
    ],
    [
     "What is an embedded system? Give three examples of such a system.",
     "An embedded system is a computer system, including some sort of processor, that is implanted in and dedicated to the control of another device.\nThree examples: a digital watch, a digital camera, a washing machine.\nOperating systems that the lecture lists for small, embedded and special-purpose devices: Palm OS, Windows Embedded, Windows Mobile.",
     "Sheet 3"
    ],
    [
     "What is middleware?",
     "Middleware is software that provides messaging services that allow different applications to communicate and exchange data.\nIts use is known as enterprise application integration (EAI), implemented when a company acquires different types of information systems.\nIt can also be used as an interface between the Internet and older legacy systems.",
     "Sheet 3"
    ],
    [
     "Compare the three types of system software: operating systems, utility programs and middleware.",
     "All three are system software, so they work between the hardware and the user's applications.\nOperating system: a set of programs that control the hardware and act as an interface with applications. Example: Windows, Linux.\nUtility program: a program that helps to perform maintenance or correct problems with a computer system. Example: antivirus software, a file-compression program.\nMiddleware: software that provides messaging services that allow different applications to communicate and exchange data. Example: a link between a Web site and an older legacy system."
    ],
    [
     "What is virtual memory? Why does the operating system use it, and what is its disadvantage?",
     "Virtual memory allocates space on the hard disk to supplement the memory capacity of RAM: it swaps programs or parts of programs between memory and disk, which is called paging. It belongs to the OS activity \"manage system memory\".\nWhy: the computer works as if it had more memory than its RAM, so more or larger programs can run and the CPU is idle less. Example: with 4 GB of RAM and programs that need 6 GB, at least 2 GB waits on the disk.\nDisadvantage: a disk is much slower than RAM, so too much swapping slows the computer ‡."
    ]
   ],
   "quiz": [
    {
     "q": "The heart of the operating system that controls its most critical processes is called the ____.",
     "o": [
      [
       "utility program",
       "A utility performs maintenance or corrects problems with the computer; it does not tie the OS together."
      ],
      [
       "user interface",
       "The user interface lets people access and command the computer; it is what the user sees, not the core."
      ],
      [
       "kernel",
       "Correct. The kernel ties all components of the OS together and regulates other programs."
      ],
      [
       "application program interface",
       "The API lets applications make use of the OS; it is the link to the OS, not its heart."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "____ server simulates a computer's hardware architecture in software so that a single server can run operating systems and software designed for other architectures, or run several operating systems simultaneously on one system.",
     "o": [
      [
       "A Web",
       "A Web server sends Web pages to browsers; it does not imitate the hardware of another computer."
      ],
      [
       "A virtual",
       "Correct. A virtual server is hardware imitated by software, so one machine can run several operating systems."
      ],
      [
       "A time-sharing",
       "Time-sharing lets more than one person use one computer system; it does not simulate a hardware architecture."
      ],
      [
       "A scalable",
       "Scalable describes a system that handles an increasing number of concurrent users smoothly, nothing about simulation."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "Which list contains exactly the three types of systems software?",
     "o": [
      [
       "Operating systems, spreadsheets, middleware",
       "A spreadsheet solves a user's problem, so it is application software; utility programs are missing."
      ],
      [
       "Personal, workgroup, enterprise",
       "These are the three spheres of influence, not types of systems software."
      ],
      [
       "Operating systems, utility programs, databases",
       "Database programs appear as application software in Table 4.1; the third type is middleware."
      ],
      [
       "Operating systems, utility programs, middleware",
       "Correct. The lecture lists these three under system software."
      ]
     ],
     "a": 3
    },
    {
     "q": "The combination of a hardware configuration and systems software is called a ____.",
     "o": [
      [
       "computer system platform",
       "Correct. The platform is the hardware together with the systems software that runs on it."
      ],
      [
       "sphere of influence of the organization",
       "A sphere of influence is the scope of problems and opportunities addressed by an organization."
      ],
      [
       "distribution of the operating system",
       "A distribution is the Linux kernel plus added capabilities and applications that form a complete OS."
      ],
      [
       "application program interface (API)",
       "An API is instructions and standards that let programs use the OS; it contains no hardware."
      ]
     ],
     "a": 0
    },
    {
     "q": "In Figure 4.4, what is the correct order from the person to the machine?",
     "o": [
      [
       "Users, operating and systems software, application software, hardware",
       "The two software layers are swapped: users work with applications, and the OS is next to the hardware."
      ],
      [
       "Users, application software, operating and systems software, hardware",
       "Correct. The OS is the buffer between application software and hardware."
      ],
      [
       "Users, hardware, application software, operating and systems software",
       "Hardware is at the far end of the figure; the user reaches it only through the software layers."
      ],
      [
       "Application software, users, operating and systems software, hardware",
       "Users stand at the start of the figure, before the application software, not inside the software."
      ]
     ],
     "a": 1
    },
    {
     "q": "Documentation is the sequence of instructions that the computer executes.",
     "o": [
      [
       "True",
       "A sequence of instructions for the computer is the definition of a computer program, not of documentation."
      ],
      [
       "False",
       "Correct. Documentation describes the program functions; the instructions themselves are the computer program."
      ]
     ],
     "a": 1
    },
    {
     "q": "According to Table 4.1, payroll and order entry are examples of ____.",
     "o": [
      [
       "personal application software",
       "Personal application software is word processing, spreadsheet, database and graphics."
      ],
      [
       "workgroup application software",
       "Workgroup application software is electronic mail, group scheduling and shared work."
      ],
      [
       "enterprise application software",
       "Correct. General ledger, order entry, payroll and human resources serve the whole organization."
      ],
      [
       "enterprise systems software",
       "Systems software in the enterprise sphere means midrange computer and mainframe operating systems; payroll solves a business problem."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of the following is NOT one of the eight activities of the operating system?",
     "o": [
      [
       "Convert source code into machine-language instructions",
       "Correct. That is the job of a compiler (Lecture 7), so it is the one that is not in the list."
      ],
      [
       "Provide a degree of hardware independence",
       "This is activity 3, done through the application program interface."
      ],
      [
       "Control access to system resources by logons",
       "This is activity 7: protection against unauthorized access, by logons and passwords."
      ],
      [
       "Manage the processing tasks of the computer",
       "This is activity 5, which includes multitasking and time-sharing."
      ]
     ],
     "a": 0
    },
    {
     "q": "A user deletes a file by opening a menu and clicking an icon. Which interface is being used?",
     "o": [
      [
       "Command-based user interface",
       "In a command-based interface the user types text commands, such as in MS-DOS."
      ],
      [
       "Application program interface",
       "An API connects a program with the operating system; a person does not click on it."
      ],
      [
       "Middleware interface",
       "Middleware passes messages between applications; it is not how a person commands the computer."
      ],
      [
       "Graphical user interface",
       "Correct. A GUI uses icons and menus to send commands to the computer system."
      ]
     ],
     "a": 3
    },
    {
     "q": "Thirty employees are logged on to one computer system and all of them use it at the same time. This is ____.",
     "o": [
      [
       "multitasking",
       "Multitasking counts programs: more than one program running at the same time. Here the point is many persons."
      ],
      [
       "virtual memory",
       "Virtual memory swaps parts of programs and data between memory and disk; it does not count users."
      ],
      [
       "time-sharing",
       "Correct. Time-sharing means more than one person using a computer system at the same time."
      ],
      [
       "file management",
       "File management keeps files in secondary storage available and protected; it is not about sharing the computer."
      ]
     ],
     "a": 2
    },
    {
     "q": "A Web site grows from 100 to 10,000 users at the same time and still works smoothly. Which ability of the operating system does this show?",
     "o": [
      [
       "Scalability",
       "Correct. Scalability is the ability to handle an increasing number of concurrent users smoothly."
      ],
      [
       "Hardware independence",
       "Hardware independence means that a program can run on any platform; the question is about more users."
      ],
      [
       "File compression",
       "File compression is a utility that makes files smaller; it does not serve more users."
      ],
      [
       "Multitasking",
       "Multitasking is several programs at the same time; it says nothing about a growing number of users."
      ]
     ],
     "a": 0
    },
    {
     "q": "The ability of a software program to run on any platform, without concern for the specific underlying hardware, is called ____.",
     "o": [
      [
       "computer system platform",
       "A platform is the hardware configuration plus the systems software; the question describes an ability of a program."
      ],
      [
       "hardware independence",
       "Correct. This is the definition on the class slide; the OS provides it through the API."
      ],
      [
       "access control",
       "Access control protects system resources from unauthorized users by logons and passwords."
      ],
      [
       "scalability of the system",
       "Scalability is about an increasing number of concurrent users, not about different hardware."
      ]
     ],
     "a": 1
    },
    {
     "q": "File management ensures that files in secondary storage are ____.",
     "o": [
      [
       "compressed and free of viruses",
       "Compression and virus detection are done by utility programs, not by the file management of the lecture."
      ],
      [
       "copied from the disk to the main memory",
       "Moving parts between disk and memory belongs to memory management, not to file management."
      ],
      [
       "open to every user of the network",
       "It is the opposite: files are protected from access by unauthorized users."
      ],
      [
       "available when needed and protected from unauthorized users",
       "Correct. These are the two points the lecture gives for file management."
      ]
     ],
     "a": 3
    },
    {
     "q": "Linux by itself, without a distribution, is a complete operating system.",
     "o": [
      [
       "True",
       "The lecture says Linux is only the kernel of an OS; the distributions add the rest."
      ],
      [
       "False",
       "Correct. Linux is only the kernel; distributions such as Red Hat Linux form a complete OS."
      ]
     ],
     "a": 1
    },
    {
     "q": "A new web shop must exchange orders with a 25-year-old stock system in the same company. Which software fits best?",
     "o": [
      [
       "A hardware utility",
       "A hardware utility checks or maintains devices; it does not pass data between two applications."
      ],
      [
       "A graphical user interface",
       "A GUI helps a person give commands; here two systems must talk to each other."
      ],
      [
       "Middleware",
       "Correct. Middleware can be an interface between the Internet and older legacy systems."
      ],
      [
       "The kernel",
       "The kernel ties the parts of one operating system together; it does not connect business applications."
      ]
     ],
     "a": 2
    },
    {
     "q": "Virtual memory means adding more RAM chips to the computer.",
     "o": [
      [
       "True",
       "Adding chips increases the real (physical) RAM; virtual memory adds no chips and uses the disk."
      ],
      [
       "False",
       "Correct. It is swapping parts of programs and data between memory and magnetic disks."
      ]
     ],
     "a": 1
    },
    {
     "q": "The two main categories of software are:",
     "o": [
      [
       "enterprise and workgroup",
       "These are two of the three spheres of influence; they say whom the software serves, not its category."
      ],
      [
       "operating system and application",
       "The operating system is only one type of system software; utility programs and middleware would have no place."
      ],
      [
       "application and system",
       "Correct. The lecture divides software into system software and application software."
      ],
      [
       "utilities and operating system",
       "Both of these belong to system software, so application software is missing completely."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24, Exam 2022/23 · Sheet 3"
    },
    {
     "q": "Software applications use the OS by requesting services through.",
     "o": [
      [
       "integrated development environment",
       "An IDE is a program in which programmers write and test code; a finished application does not ask it for services."
      ],
      [
       "application program interface",
       "Correct. The API allows applications to make use of the operating system (Figure 4.6)."
      ],
      [
       "utility program",
       "A utility performs maintenance or corrects problems with the computer; it is not the link between applications and the OS."
      ],
      [
       "software development kit",
       "An SDK is a set of tools used to build software; the running application talks to the OS through something else."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23 · Sheet 3"
    },
    {
     "q": "The operating system that can run in all three spheres of influence is:",
     "o": [
      [
       "IBM z/os",
       "Table 4.2 puts z/OS under workgroup and enterprise only; it is never a personal operating system."
      ],
      [
       "Windows 10",
       "Windows 10 is for personal computers; the workgroup and enterprise columns have Windows Server, another product."
      ],
      [
       "MAC iOS",
       "iOS is in the personal column only, and no Apple system is in the enterprise column of Table 4.2."
      ],
      [
       "Linux",
       "Correct. Linux is the only name that stands in all three columns of Table 4.2."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "The software that manages the computer’s basic functions is known as:",
     "o": [
      [
       "application software",
       "Application software helps users with their own tasks and depends on system software to reach the hardware."
      ],
      [
       "database software",
       "Database software manages stored data; it does not run the basic functions of the computer."
      ],
      [
       "system software",
       "Correct. System software controls the hardware and the common computer functions; the operating system is its main part (L6, Overview of Software)."
      ],
      [
       "utility software",
       "Utilities are only the maintenance part of system software; they fix and protect, they do not manage the basic functions."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Fill the table with the correct term: <i>Task management approach that allows for several tasks to be performed in a seemingly simultaneous fashion.</i>",
     "o": [
      [
       "Multitasking",
       "Correct. Multitasking lets more than one program or task run at the same time; the OS switches between them so they seem simultaneous (L6, Operating Systems, Processing tasks)."
      ],
      [
       "parallel computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "SRAM",
       "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches."
      ],
      [
       "Reengineering",
       "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service."
      ],
      [
       "outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Virtual memory",
       "Virtual memory swaps parts of programs and data between memory and magnetic disks."
      ],
      [
       "Middleware",
       "Middleware provides messaging services so that different applications can communicate and exchange data."
      ],
      [
       "Data Mining",
       "Data mining is the automated discovery of patterns and relationships in a data warehouse."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Fill the table with the correct term: <i>Swapping parts of programs and data between memory and magnetic disks</i>",
     "o": [
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ],
      [
       "parallel computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "SRAM",
       "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches."
      ],
      [
       "Reengineering",
       "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service."
      ],
      [
       "outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Virtual memory",
       "Correct. Virtual memory swaps parts of programs and data between memory and magnetic disks, so the computer can work as if it had more memory. The newer Chapter 4 slides explain it: it allocates space on the hard disk to supplement the RAM, and the swapping is called paging (L6, memory management)."
      ],
      [
       "Middleware",
       "Middleware provides messaging services so that different applications can communicate and exchange data."
      ],
      [
       "Data Mining",
       "Data mining is the automated discovery of patterns and relationships in a data warehouse."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ]
     ],
     "a": 6,
     "src": "Exam 2024/25"
    },
    {
     "q": "Fill the table with the correct term: <i>A program that helps to perform maintenance or correct problems with a computer system.</i>",
     "o": [
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ],
      [
       "parallel computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "utility program",
       "Correct. A utility program helps to perform maintenance or correct problems with a computer system (L6, Utility Programs)."
      ],
      [
       "SRAM",
       "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches."
      ],
      [
       "Reengineering",
       "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service."
      ],
      [
       "outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Virtual memory",
       "Virtual memory swaps parts of programs and data between memory and magnetic disks."
      ],
      [
       "Middleware",
       "Middleware provides messaging services so that different applications can communicate and exchange data."
      ],
      [
       "Data Mining",
       "Data mining is the automated discovery of patterns and relationships in a data warehouse."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "Fill the table with the correct term: <i>Is software that provides messaging services that allow different applications to communicate and exchange data.</i>",
     "o": [
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ],
      [
       "parallel computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "SRAM",
       "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches."
      ],
      [
       "Reengineering",
       "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service."
      ],
      [
       "outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Virtual memory",
       "Virtual memory swaps parts of programs and data between memory and magnetic disks."
      ],
      [
       "Middleware",
       "Correct. Middleware is software that provides messaging services that allow different applications to communicate and exchange data (L6, Middleware)."
      ],
      [
       "Data Mining",
       "Data mining is the automated discovery of patterns and relationships in a data warehouse."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ]
     ],
     "a": 7,
     "src": "Exam 2024/25"
    },
    {
     "q": "is an operating system that can run in all three spheres of influence.",
     "o": [
      [
       "IBM z/os",
       "z/OS is IBM's 64-bit operating system for large computers. The lecture's table lists it for the workgroup and enterprise spheres, never for the personal one."
      ],
      [
       "Windows 10",
       "Windows 10 is a personal computer operating system; workgroups use Windows Server, a different product."
      ],
      [
       "MAC iOS",
       "No Apple system is in the enterprise column of the lecture's table, so Apple does not cover all three spheres."
      ],
      [
       "Linux",
       "Correct. Linux appears for personal computers, for workgroups (Red Hat Linux) and in the enterprise list (L6, Current Operating Systems; Workgroup and Enterprise Operating Systems), so it covers all three spheres."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24, Exam 2022/23"
    }
   ]
  },
  {
   "n": 7,
   "title": "Chapter 4 (part 2): Application Software, Languages and Licenses",
   "notes": [
    {
     "h": "Application software: what it is for",
     "pts": [
      "<b>Primary function</b>: to <b>apply the power of the computer</b> to give <b>individuals, workgroups, and the entire enterprise</b> the ability to <b>solve problems and perform specific tasks</b>.",
      "<b>How it works with the rest</b>: application programs interact with <b>systems software</b>; systems software then directs computer <b>hardware</b> to perform the necessary tasks. The application never drives the hardware by itself.",
      "<b>In the summary slide</b>: application software helps users solve particular problems, while systems software coordinates the activities of hardware and programs.",
      "Application software can be classified in <b>two ways</b>: (1) by <b>who it is made for and who owns it</b>: proprietary or off-the-shelf (Figure 4.13); (2) by <b>sphere of influence</b>: personal, workgroup, enterprise (the application row of Table 4.1, below)."
     ],
     "table": [
      [
       "Sphere",
       "Application software examples (Table 4.1)"
      ],
      [
       "Personal",
       "Word processing, spreadsheet, database, graphics"
      ],
      [
       "Workgroup",
       "Electronic mail, group scheduling, shared work"
      ],
      [
       "Enterprise",
       "General ledger, order entry, payroll, human resources"
      ]
     ]
    },
    {
     "h": "Proprietary and off-the-shelf software (Figure 4.13)",
     "pts": [
      "<b>Figure 4.13, Types of Application Software</b>: a box \"Application software\" on top, with two branches: \"Proprietary software\" on the left and \"Off-the-shelf software\" on the right. Draw it if you are asked for the types.",
      "<b>Proprietary software</b>: is <b>one-of-a-kind</b> software designed for a <b>specific application</b> and <b>owned by the company, organization, or person that uses it</b>. It can give a company a <b>competitive advantage</b> by providing services or solving problems in a unique manner.",
      "<b>Off-the-shelf software</b>: is <b>produced by software vendors</b> to address <b>needs that are common</b> across businesses, organizations, or individuals.",
      "<b>More on off-the-shelf</b>: any software solution, usually a commercial one, developed for the <b>mass market</b>. It is a <b>ready-made</b> product that you can buy freely, but it is <b>not created specifically for your needs</b>.",
      "<b>Best example (class slides), both types in one company</b>: Amazon.com uses the same <b>off-the-shelf payroll software</b> as many businesses, but on its Web site it uses <b>custom-designed proprietary software</b>, which allows visitors to more easily find items to purchase.",
      "<b>Other lecture examples of off-the-shelf</b>: Gmail (Google), Yahoo Mail, Hotmail (Microsoft), and <b>anti-virus software</b> (developed to protect computer systems from malicious software programs).",
      "<b>Watch out, a second meaning</b>: one slide also defines proprietary software as software whose <b>source code is not publicly available, so only the company that created it can modify it</b>, with the examples Windows, macOS, Internet Explorer, Google Earth. This is the \"closed source\" meaning, the opposite of open source. Those products are sold or given to everybody, so by the first definition they are off-the-shelf ‡.",
      "<b>Which one to write?</b> If the question compares proprietary with off-the-shelf, use the first definition (one-of-a-kind, owned by its user) and the Amazon.com example. The newer class slides dropped the Windows and macOS examples and use Amazon.com."
     ],
     "fig": [
      "is-one-many"
     ],
     "figAt": {
      "is-one-many": 4
     },
     "figH": {
      "is-one-many": "Figure 4.13: one owner or many buyers"
     }
    },
    {
     "h": "Advantages and disadvantages (Table 4.7)",
     "pts": [
      "<b>Proprietary in one line</b>: exactly what you need and under your control, but slow and costly to build, and its support is your problem.",
      "<b>Off-the-shelf in one line</b>: cheaper to start, can be examined before buying, tested by many customers, but it may have features you never use, lack features you need, or not match how you work.",
      "<b>Why customizing off-the-shelf software hurts</b>: the customization can be very expensive, and because users will eventually be required to adopt future releases of the software, the customization work <b>might need to be repeated</b>."
     ],
     "table": [
      [
       "Type",
       "Advantages",
       "Disadvantages"
      ],
      [
       "Proprietary",
       "1. You can get exactly what you need in terms of features, reports, and so on.",
       "1. It can take a long time and a significant amount of resources to develop required features."
      ],
      [
       "Proprietary",
       "2. Being involved in the development offers more control over the results.",
       "2. In-house system development staff may be hard-pressed to provide the required level of ongoing support and maintenance because of pressure to move on to other new projects."
      ],
      [
       "Proprietary",
       "3. You can more easily modify the software and add features that you might need to counteract an initiative by competitors or to meet new supplier or customer demands.",
       "3. The features and performance of the delivered software may fail to meet evolving business and end user needs."
      ],
      [
       "Off-the-shelf",
       "1. The initial cost is lower because the software firm can spread the development costs across many customers.",
       "1. An organization might have to pay for features that it does not require and never uses."
      ],
      [
       "Off-the-shelf",
       "2. The software is likely to meet the basic business needs. Users have the opportunity to more fully analyze existing features and the performance of the package before purchasing.",
       "2. The software might lack important features, thus requiring future modification or customization, which can be very expensive, and the customization might need to be repeated with future releases."
      ],
      [
       "Off-the-shelf",
       "3. The software is likely to be of high quality because many customer firms have tested the software and helped identify its bugs.",
       "3. The software might not match current work processes and data standards."
      ]
     ],
     "fig": [
      "is-spread-cost"
     ],
     "figAt": {
      "is-spread-cost": 1
     },
     "figH": {
      "is-spread-cost": "Why ready-made is cheaper to start: share the cost"
     }
    },
    {
     "h": "Personal application software (Table 4.8, Figures 4.9 to 4.12)",
     "pts": [
      "<b>Personal application software</b>: serves the needs of an <b>individual user</b>. It includes <b>personal productivity software</b>, which enables users to <b>improve their personal effectiveness</b> (Sheet 3 adds: increasing the amount of work they can do and its quality).",
      "<b>Word processing (Figure 4.9)</b>: can be used to write letters, holiday greeting cards, work reports, and term papers. The slide shows a document in Microsoft Word.",
      "<b>Spreadsheet (Figure 4.10)</b>: should be considered <b>when calculations are required</b>. The slide shows a book warehouse inventory in Excel: price × current inventory = current inventory value, for example $29.95 × 4,320 = $129,384.00.",
      "<b>Database (Figure 4.11)</b>: once entered into a database application, information can be <b>manipulated and used to produce reports and documents</b>. The slide shows a \"Contacts by US State\" report in Microsoft Access.",
      "<b>Graphics (Figure 4.12)</b>: can help you make a presentation at school or work, and develop attractive brochures, illustrations, drawings, and maps.",
      "The table has <b>eight types</b>. The last four are the ones students forget: personal information management, project management, financial management, desktop publishing."
     ],
     "table": [
      [
       "Type of software",
       "Use",
       "Examples"
      ],
      [
       "Word processing",
       "Create, edit, and print text documents",
       "Apache OpenOffice Writer, Apple Pages, Corel Write, Google Docs, Microsoft Word, WordPerfect"
      ],
      [
       "Spreadsheet",
       "Perform statistical, financial, logical, database, graphics, and date and time calculations using a wide range of built-in functions",
       "Apache OpenOffice Calc, Apple Numbers, Google Sheets, IBM Lotus 1-2-3, Microsoft Excel"
      ],
      [
       "Database",
       "Store, manipulate, and retrieve data",
       "Apache OpenOffice Base, Microsoft Access, IBM Lotus Approach"
      ],
      [
       "Graphics",
       "Develop graphs, illustrations, drawings, and presentations",
       "Adobe FreeHand, Adobe Illustrator, Apache OpenOffice Impress, Microsoft PowerPoint"
      ],
      [
       "Personal information management",
       "Helps people, groups, and organizations store useful information, such as a list of tasks to complete or a set of names and addresses",
       "Google Calendar, Microsoft Calendar, Microsoft Outlook, One Note"
      ],
      [
       "Project management",
       "Plan, schedule, allocate, and control people and resources (money, time, and technology) needed to complete a project according to schedule",
       "Microsoft Project, Scitor Project Scheduler"
      ],
      [
       "Financial management",
       "Track income and expenses and create reports to create and monitor budgets (some programs also have investment portfolio management features)",
       "GnuCash, Intuit Mint, Intuit Quicken, Moneydance, You Need a Budget (YNAB)"
      ],
      [
       "Desktop publishing (DTP)",
       "Use with personal computers and high-resolution printers to create high-quality printed output, including text and graphics; various styles of pages can be laid out; art and text files from other programs can also be integrated into published pages",
       "Adobe InDesign, Apple Pages, Corel Ventura Publisher, Microsoft Publisher, QuarkXpress"
      ]
     ],
     "fig": [
      "is-eight-types"
     ],
     "figAt": {
      "is-eight-types": 5
     },
     "figH": {
      "is-eight-types": "Table 4.8: tap each of the eight types"
     }
    },
    {
     "h": "Software suites and integrated packages",
     "pts": [
      "<b>Software suite</b>: a <b>collection of programs packaged together and sold in a bundle</b>. It might include a word processor, a spreadsheet program, a database management system, a graphics program, and communications software.",
      "<b>Why a suite is useful</b>: its programs have been designed to <b>work similarly</b>, so after you learn the basics for one application, the other applications are easy to learn and use. Example: <b>Microsoft Office</b>.",
      "<b>Integrated application packages</b>: offer a <b>range of capabilities for less money than software suites</b>. Example: <b>Microsoft Works</b>.",
      "<b>The slides disagree here</b>: the newer class slides describe integrated software as \"a collection of programs that work similarly\" and give Microsoft Office as the example. Microsoft Office is really a suite, as the slide before it says; Microsoft Works is the correct example of an integrated package ‡.",
      "<b>Reading the table (Table 4.9, Major components of leading software suites)</b>: a dash means that the table lists no database program for that suite. The slides also give the number 4.9 to the table of language generations, so go by the title, not the number."
     ],
     "table": [
      [
       "Function",
       "Microsoft Office",
       "Corel WordPerfect Office",
       "Apache OpenOffice",
       "Apple iWork",
       "Google Apps"
      ],
      [
       "Word processing",
       "Word",
       "WordPerfect",
       "Writer",
       "Pages",
       "Docs"
      ],
      [
       "Spreadsheet",
       "Excel",
       "Quattro Pro",
       "Calc",
       "Numbers",
       "Spreadsheet"
      ],
      [
       "Presentation graphics",
       "PowerPoint",
       "Presentations",
       "Impress and Draw",
       "Keynote",
       "Presentation"
      ],
      [
       "Database",
       "Access",
       "-",
       "Base",
       "-",
       "-"
      ]
     ]
    },
    {
     "h": "Workgroup application software and groupware",
     "pts": [
      "<b>Workgroup application software</b>: <b>supports teamwork</b>, whether people are in the <b>same location or dispersed around the world</b>. It lets a group work together and share resources to reach a <b>common goal</b>. Examples from Table 4.1: electronic mail, group scheduling, shared work.",
      "<b>Groupware</b>: software that helps <b>groups of people work together more efficiently and effectively</b>. Example: <b>Microsoft Exchange Server</b>, which has groupware and email features.",
      "<b>The difference (asked in 2026/2027)</b>: workgroup application software is the <b>wide category</b>; groupware is the part of it <b>made specifically for communication and collaboration</b> between the members, even when they are in different places. So groupware is workgroup software, but not every workgroup program is groupware.",
      "<b>Honest note</b>: the lecture gives only the two definitions and does not list differences. The comparison table is built from those definitions and from the students' exam summary; other examples you may write: Microsoft Teams, Google Workspace ‡."
     ],
     "table": [
      [
       "Point",
       "Workgroup application software",
       "Groupware"
      ],
      [
       "Scope",
       "Wide: any application that serves a workgroup",
       "Narrower: made to support collaboration and communication"
      ],
      [
       "Focus",
       "Working together and sharing resources to reach a common goal",
       "People communicating and working together, even from different locations"
      ],
      [
       "Examples",
       "Electronic mail, group scheduling, shared work",
       "Microsoft Exchange Server"
      ]
     ],
     "fig": [
      "is-groupware"
     ],
     "figAt": {
      "is-groupware": 2
     },
     "figH": {
      "is-groupware": "Groupware lives inside workgroup software"
     }
    },
    {
     "h": "Enterprise application software and ERP",
     "pts": [
      "<b>Enterprise application software</b>: software that <b>benefits an entire organization</b>.",
      "<b>Enterprise resource planning (ERP) software</b>: a <b>set of integrated programs</b> that manage a company's <b>vital business operations</b> for an <b>entire multisite, global organization</b>.",
      "<b>Figure 4.15, Use of Integrated Supply Chain Management Software</b>: eight stages joined by arrows, from raw materials to customer service. One integrated enterprise software supports the whole chain. The order is written below.",
      "<b>Categories of enterprise software (24 in the slide)</b>: the table lists them all. Remember a few for examples: payroll, order entry, invoicing, inventory control, human resource management, general ledger."
     ],
     "formula": [
      "Raw Materials -> Inbound Logistics",
      "-> Warehouse and Storage -> Production",
      "-> Finished Product Storage",
      "-> Outbound Logistics",
      "-> Marketing and Sales",
      "-> Customer Service"
     ],
     "table": [
      [
       "Examples (first column of the slide)",
       "Examples (second column)"
      ],
      [
       "Accounts payable",
       "Invoicing"
      ],
      [
       "Accounts receivable",
       "Manufacturing control"
      ],
      [
       "Airline industry operations",
       "Order entry"
      ],
      [
       "Automatic teller systems",
       "Payroll"
      ],
      [
       "Cash-flow analysis",
       "Receiving"
      ],
      [
       "Check processing",
       "Restaurant management"
      ],
      [
       "Credit and charge card administration",
       "Retail operations"
      ],
      [
       "Distribution control",
       "Sales ordering"
      ],
      [
       "Fixed asset accounting",
       "Savings and time deposits"
      ],
      [
       "General ledger",
       "Shipping"
      ],
      [
       "Human resource management",
       "Stock and bond management"
      ],
      [
       "Inventory control",
       "Tax planning and preparation"
      ]
     ],
     "fig": [
      "is-chain-eight"
     ],
     "figAt": {
      "is-chain-eight": 2
     },
     "figH": {
      "is-chain-eight": "Figure 4.15: follow one chair through eight stages"
     }
    },
    {
     "h": "Software for information, decision support, and specialized purposes",
     "pts": [
      "<b>Specialized application software</b> for information, decision support, and other purposes is <b>available in every industry</b>.",
      "<b>Three examples</b>: (1) genetic researchers use software to <b>visualize and analyze the human genome</b>; (2) music executives use decision support software to <b>help pick the next hit</b>; (3) decision support software is used to <b>increase the cure rate for cancer</b>."
     ]
    },
    {
     "h": "Software as a service (SaaS) and cloud computing (Sheet 3)",
     "pts": [
      "These two are asked in <b>Sheet 3</b> but have <b>no slide in Chapter 4</b>. The answers here come from the sheet, the cloud slide of Chapter 3, and the class lecture notes book (2023/24), which explains both.",
      "<b>Software as a service (SaaS)</b>: a service that allows organizations to <b>subscribe to Web-delivered application software</b>. In most cases the company pays a <b>monthly service charge or a per-use fee</b>, instead of buying and installing the software.",
      "<b>Cloud computing (Sheet 3 wording)</b>: refers to the use of computing resources, <b>including software and data storage, on the Internet, rather than on local computers</b>. Example: Google Drive.",
      "<b>Pros:</b> easy <b>collaboration</b> by sharing documents on the Internet; <b>cost savings</b>, because the provider pays the high initial cost of hardware and applications and you pay a small monthly or per-use fee; easy to <b>scale up or down</b> with the demand; files and programs are reachable from any connected device.",
      "<b>Cons (risks):</b> sensitive information could be compromised by <b>unauthorized access</b> by employees or hackers; the provider might not keep its computers <b>up and running</b>, or a disaster could stop its data center; it can be hard to <b>integrate</b> SaaS with the existing software; it needs an Internet connection ‡.",
      "<b>SaaS and cloud together</b>: SaaS is one way to use the cloud: what you rent over the Internet is a complete application.",
      "<b>Other cloud names</b> (lecture notes book 2023/24): <b>PaaS</b> (platform as a service), <b>IaaS</b> (infrastructure as a service), <b>HaaS</b> (hardware as a service)."
     ]
    },
    {
     "h": "Programming languages, syntax, and the generations (Table 4.9)",
     "pts": [
      "<b>Programming languages</b>: are <b>sets of keywords, commands, symbols, and rules</b> for constructing statements that people can use to <b>communicate instructions to a computer</b>.",
      "<b>Program code</b>: is the <b>set of instructions</b> that signal the CPU to perform <b>circuit-switching operations</b>. Different languages have different characteristics.",
      "<b>Syntax</b>: a <b>set of rules</b> associated with a programming language. Three finals asked it: \"Each programming language has its own set of rules, called the ______ of the language\" gives <b>syntax</b>.",
      "<b>Do not mix them</b>: program <b>code</b> is instructions (what to do); <b>syntax</b> is rules (how to write it correctly).",
      "Languages developed through <b>generations</b>. The higher the generation, the closer the statements are to human language and the farther from the machine ‡.",
      "<b>How to recognise a sample</b>: only 0 and 1 is machine language; a short code such as MVC is assembly; READ SALES is high-level; a request such as PRINT ... IF is a query language; an almost normal English sentence is a natural language.",
      "<b>Slip in the table</b>: the last sample says \"IF gross pay is greater than 40, THEN pay the employee overtime pay\". The 40 only makes sense for <b>hours worked</b>, not gross pay ‡.",
      "<b>Easier languages</b>: visual, object-oriented, and artificial intelligence languages are <b>easier for nonprogrammers to use</b> than older generation languages."
     ],
     "table": [
      [
       "Generation",
       "Language",
       "Approximate date",
       "Sample statement or action"
      ],
      [
       "First",
       "Machine language",
       "1940s",
       "00010101"
      ],
      [
       "Second",
       "Assembly language",
       "1950s",
       "MVC"
      ],
      [
       "Third",
       "High-level language",
       "1960s",
       "READ SALES"
      ],
      [
       "Fourth",
       "Query and database languages",
       "1970s",
       "PRINT EMPLOYEE NUMBER IF GROSS PAY&gt;1000"
      ],
      [
       "Beyond fourth",
       "Natural and intelligent languages",
       "1980s",
       "IF gross pay is greater than 40, THEN pay the employee overtime pay."
      ]
     ],
     "fig": [
      "is-generations"
     ],
     "figAt": {
      "is-generations": 5
     },
     "figH": {
      "is-generations": "Five generations: recognise the sample"
     }
    },
    {
     "h": "Visual and object-oriented languages, and the compiler",
     "pts": [
      "<b>Visual languages</b>: use a <b>graphical or visual interface</b> for program development.",
      "<b>Object-oriented programming languages</b>: are <b>based on objects</b>.",
      "<b>Figure 4.21, Reusable Code in Object-Oriented Programming</b>: existing objects (commercial objects and internally designed objects) + new objects (commercial and internally designed) give a <b>new object-oriented program</b>. The point: ready objects are used again instead of writing everything from zero.",
      "<b>Compiler</b>: a <b>special software program</b> that converts the programmer's <b>source code</b> into <b>machine-language instructions consisting of binary digits</b>.",
      "<b>Figure 4.23, How a Compiler Works</b>, has two stages, shown below. Stage 1 <b>converts</b> the program; stage 2 <b>executes</b> it. The compiler works only in stage 1: what runs is the machine language program."
     ],
     "formula": [
      "Stage 1: Convert program",
      "  Computer program -> Compiler",
      "  -> Machine language program",
      "Stage 2: Execute program",
      "  Machine language program",
      "  -> Program execution"
     ],
     "fig": [
      "is-compiler-stages"
     ],
     "figAt": {
      "is-compiler-stages": 4
     },
     "figH": {
      "is-compiler-stages": "Figure 4.23: convert first, then execute"
     }
    },
    {
     "h": "Software issues: bugs, copyrights, and licenses (Table 4.12)",
     "pts": [
      "<b>Major software issues and trends in the slide</b>: software bugs, copyright, software licensing, open-source software, shareware and public domain software, multiorganizational software development, software upgrades, and global software support. (Multiorganizational development is only named; it has no slide of its own.)",
      "<b>Software bug</b>: a <b>defect</b> in a computer program that <b>keeps it from performing as it is designed to perform</b>.",
      "<b>Four tips for reducing the impact of bugs</b>: (1) <b>register</b> all software so that you can receive bug alerts, fixes, and patches; (2) check the <b>manual or read-me files</b> for work-arounds; (3) access the <b>support area of the manufacturer's Web site</b> for patches; (4) <b>install the latest</b> software updates.",
      "<b>Copyrights and licenses</b>: most software products are <b>protected by law</b> using copyright or licensing provisions. In some cases you get <b>unlimited use on one or two computers</b>; in other cases you <b>pay for your usage</b>: if you use the software more, you pay more. Some software now requires that you <b>register or activate</b> it before it can be fully used.",
      "<b>The license table has three families</b>: single-user (5 subtypes), individual/multiuser (2), network/multiuser (3). Quick keys: perpetual = forever; subscription = for a period; volume = a certain number of computers; site = one location; per server = counted by CALs; per seat = each client machine; per processor = unlimited users.",
      "<b>Example</b>: a server has 20 CALs and the company owns 50 devices. With per server licensing, at most <b>20 devices</b> can legally access that server at the same time."
     ],
     "table": [
      [
       "License",
       "Subtype",
       "Description"
      ],
      [
       "Single-user",
       "General",
       "Allows the program to be installed and used on one CPU that is not accessed by other users over a network. The software can be used only on a single computer, and other users cannot access or run it while connected to your computer."
      ],
      [
       "Single-user",
       "Perpetual license",
       "Allows the customer to install and use the software indefinitely. Technical support is included for a limited term, usually 90 days."
      ],
      [
       "Single-user",
       "Subscription license",
       "Allows the user to use the software for a specified time period. Usually includes technical support and access to upgrades and patches released during the term. At the end of the term the user can: (1) renew the subscription, (2) purchase a perpetual license at a discounted cost, or (3) remove the software from the computer."
      ],
      [
       "Single-user",
       "Freeware license",
       "Offered as freeware by the author and does not require paying any fee for use."
      ],
      [
       "Single-user",
       "Shareware license",
       "A license to use software for a limited trial period. If you want to continue to use the software after the trial period, you must pay a shareware fee."
      ],
      [
       "Individual/multiuser",
       "Volume licenses",
       "Allows the licensee to install the software on a certain number of computers. The licensee has to satisfy a minimum purchase requirement to receive a reduced price. Usually comes with one copy of the media and documentation, with the option of purchasing more."
      ],
      [
       "Individual/multiuser",
       "Site/enterprise",
       "Provides access to software at a single location. Typically, these licenses are individually negotiated with the publisher and vary widely in their provisions."
      ],
      [
       "Network/multiuser",
       "Per server (network)",
       "Requires a single copy of the software residing on a file server. A specified number of client access licenses (CALs) are associated with a particular server. The number of devices that can legally access that server simultaneously is limited to the number of CALs purchased for it."
      ],
      [
       "Network/multiuser",
       "Per seat (machine)",
       "Requires that you purchase a license for each client computer and/or device that needs to access the software. Typically used in conjunction with a network license."
      ],
      [
       "Network/multiuser",
       "Per processor",
       "You acquire a processor license for each processor in the server on which the software is running. Usually includes access for an unlimited number of users to connect. You do not need to purchase additional server licenses, CALs, or Internet connector licenses."
      ]
     ],
     "fig": [
      "is-server-cals"
     ],
     "figAt": {
      "is-server-cals": 5
     },
     "figH": {
      "is-server-cals": "50 devices, 20 CALs: who gets in?"
     }
    },
    {
     "h": "Open source, freeware, shareware, and public domain",
     "pts": [
      "<b>Open-source software</b>: software <b>freely available to anyone in a form that can be easily modified</b>. Sheet 3 says the same: it makes its <b>source code available so that others may modify it</b>.",
      "<b>Widely used packages</b>: Linux OS, FreeBSD, Apache, Sendmail, Perl.",
      "<b>Benefits</b>: it is often <b>more reliable and secure than commercial software</b>, and it is free to get and can be changed to fit the business. <b>Drawback</b>: it can contain <b>hidden costs</b>, particularly for <b>user support</b> or <b>solving problems</b> with the software.",
      "<b>Shareware and freeware</b>: software that is <b>very inexpensive or free, but whose source code cannot be modified</b>. Freeware needs <b>no fee</b>; shareware is for a <b>limited trial period</b>, then you must <b>pay a shareware fee</b>.",
      "<b>Public domain software</b>: shareware and freeware that is <b>in the public domain</b> (slide wording). In the strict legal sense, public domain means that nobody holds a copyright on it ‡.",
      "<b>Freeware examples (Table 4.13)</b>: Adobe Reader (viewing Adobe PDF documents), AVG Anti-Virus (antivirus security), IrfanView (photo editing), Pidgin (instant messaging), Thunderbird (email, news, and chat), WinPatrol (anti-malware).",
      "<b>Careful with Thunderbird</b>: Table 4.13 lists it as freeware, but Table 4.10 lists it as open source. Its source code is open, and so is Pidgin's ‡, so for a safe freeware example write Adobe Reader or AVG Anti-Virus.",
      "<b>The trap the exams use</b>: \"Freeware makes its source code available so that others may modify it\" is <b>False</b>. That sentence belongs to open source. Free of charge does not mean free to modify."
     ],
     "table": [
      [
       "Open-source software type",
       "Example (Tables 4.10 and 4.14)"
      ],
      [
       "Operating system",
       "Linux"
      ],
      [
       "Application software",
       "Apache OpenOffice"
      ],
      [
       "Database software",
       "MySQL"
      ],
      [
       "Internet browser",
       "Mozilla Firefox"
      ],
      [
       "Photo editing",
       "Gimp"
      ],
      [
       "Project management",
       "OpenProj (4.10), ProjectLibre Open Project (4.14)"
      ],
      [
       "Personal accounting",
       "Grisbi"
      ],
      [
       "E-mail",
       "Thunderbird (4.10 only)"
      ],
      [
       "Web publishing",
       "Drupal (4.14 only)"
      ]
     ],
     "fig": [
      "is-free-days"
     ],
     "figAt": {
      "is-free-days": 3
     },
     "figH": {
      "is-free-days": "Free of charge or free to modify?"
     }
    },
    {
     "h": "Software upgrades and global software support",
     "pts": [
      "<b>Software upgrades</b>: software companies <b>revise their programs and sell new versions periodically</b>. Upgrades usually cost <b>much less than the original purchase price</b>.",
      "<b>Two warnings</b>: revised software <b>may or may not</b> offer any major additional capabilities, and it <b>can contain bugs or errors</b>.",
      "<b>Advantages of frequent upgrades (Sheet 3)</b>: an important source of <b>increased revenue for software manufacturers</b>, and <b>useful new functionality and improved quality for users</b>; the latest updates also bring bug fixes.",
      "<b>Disadvantages</b>: money is paid again even when little is new; new versions can bring new bugs; time is needed to install, test, and learn them ‡; customized features may have to be redone (Table 4.7).",
      "<b>Global software support</b>: vendors face the challenge of providing <b>adequate support for their software customers in all locations of the world</b>. The trend is <b>outsourcing global support to one or more third-party distributors</b>."
     ]
    }
   ],
   "cards": [
    [
     "Primary function of application software",
     "To apply the power of the computer to give individuals, workgroups, and the entire enterprise the ability to solve problems and perform specific tasks."
    ],
    [
     "Proprietary software",
     "One-of-a-kind software designed for a specific application and owned by the company, organization, or person that uses it. It can give a company a competitive advantage. Example: the custom software of the Amazon.com Web site."
    ],
    [
     "Off-the-shelf software",
     "Software produced by software vendors to address needs that are common across businesses, organizations, or individuals. Ready-made for the mass market. Examples: a payroll package, anti-virus software, Gmail."
    ],
    [
     "Three advantages of proprietary software (Table 4.7)",
     "(1) You get exactly what you need in features and reports. (2) Being involved in the development offers more control over the results. (3) You can more easily modify it and add features to face competitors or new supplier or customer demands."
    ],
    [
     "Three advantages of off-the-shelf software (Table 4.7)",
     "(1) Lower initial cost, because development costs are spread across many customers. (2) Likely to meet basic business needs, and can be analyzed before purchasing. (3) Likely high quality, because many customer firms have tested it and helped identify its bugs."
    ],
    [
     "Personal application software",
     "Software that serves the needs of an individual user. It includes personal productivity software, which enables users to improve their personal effectiveness."
    ],
    [
     "Eight types of personal application software (Table 4.8)",
     "Word processing, spreadsheet, database, graphics, personal information management, project management, financial management, desktop publishing (DTP)."
    ],
    [
     "Software suite",
     "A collection of programs packaged together and sold in a bundle, designed to work similarly so that learning one makes the others easy. Example: Microsoft Office."
    ],
    [
     "Integrated application package",
     "Offers a range of capabilities for less money than software suites. Example: Microsoft Works."
    ],
    [
     "Workgroup application software versus groupware",
     "Workgroup application software supports teamwork, whether people are in the same location or dispersed around the world. Groupware helps groups of people work together more efficiently and effectively, for example Microsoft Exchange Server. Groupware is the communication and collaboration part of workgroup software."
    ],
    [
     "Enterprise resource planning (ERP) software",
     "A set of integrated programs that manage a company's vital business operations for an entire multisite, global organization."
    ],
    [
     "Programming languages",
     "Sets of keywords, commands, symbols, and rules for constructing statements that people can use to communicate instructions to a computer."
    ],
    [
     "Syntax and program code",
     "Syntax: a set of rules associated with a programming language. Program code: the set of instructions that signal the CPU to perform circuit-switching operations."
    ],
    [
     "The generations of programming languages (Table 4.9)",
     "First: machine language, 1940s. Second: assembly language, 1950s. Third: high-level language, 1960s. Fourth: query and database languages, 1970s. Beyond fourth: natural and intelligent languages, 1980s."
    ],
    [
     "Compiler",
     "A special software program that converts the programmer's source code into machine-language instructions consisting of binary digits."
    ],
    [
     "Software bug",
     "A defect in a computer program that keeps it from performing as it is designed to perform."
    ],
    [
     "Four tips for reducing the impact of software bugs",
     "(1) Register all software to receive bug alerts, fixes, and patches. (2) Check the manual or read-me files for work-arounds. (3) Access the support area of the manufacturer's Web site for patches. (4) Install the latest software updates."
    ],
    [
     "Perpetual license versus subscription license",
     "Perpetual: install and use the software indefinitely, with technical support for a limited term, usually 90 days. Subscription: use it for a specified time period, usually with technical support, upgrades, and patches during the term."
    ],
    [
     "Per server, per seat, per processor licenses",
     "Per server: devices accessing the server at the same time are limited to the number of CALs purchased. Per seat: a license for each client computer or device. Per processor: a license for each processor in the server, usually with an unlimited number of users."
    ],
    [
     "Open-source software",
     "Software freely available to anyone in a form that can be easily modified. Examples: Linux OS, FreeBSD, Apache, Sendmail, Perl. Often more reliable and secure than commercial software, but can contain hidden costs, particularly for user support."
    ],
    [
     "Freeware versus shareware",
     "In both, the source code cannot be modified. Freeware: no fee at all, for example Adobe Reader. Shareware: free only for a limited trial period, then you must pay a shareware fee."
    ],
    [
     "Software as a service (SaaS)",
     "A service that allows organizations to subscribe to Web-delivered application software, usually for a monthly service charge or a per-use fee."
    ]
   ],
   "qa": [
    [
     "Distinguish between proprietary software and off-the-shelf software.",
     "Proprietary software is one-of-a-kind software designed for a specific application and owned by the company, organization, or person that uses it. Off-the-shelf software is produced by software vendors to address needs that are common across businesses, organizations, or individuals. Fit: proprietary gives exactly the needed features and is easier to modify; off-the-shelf may lack important features or include features never used. Cost and time: proprietary takes a long time and significant resources; off-the-shelf has a lower initial cost because the vendor spreads the development cost across many customers. Support and quality: in-house staff may be hard-pressed to support proprietary software; off-the-shelf software is likely to be of high quality because many customers have tested it. Example: Amazon.com uses an off-the-shelf payroll package, but custom proprietary software on its Web site to help visitors find items.",
     "Sheet 3"
    ],
    [
     "What is software as a service (SaaS)?",
     "SaaS is a service that allows organizations to subscribe to Web-delivered application software. In most cases, the company pays a monthly service charge or a per-use fee instead of buying and installing the software.",
     "Sheet 3"
    ],
    [
     "What is cloud computing? What are some pros and cons of cloud computing?",
     "Cloud computing refers to the use of computing resources, including software and data storage, on the Internet, rather than on local computers. Pros: it is easy to collaborate with others by sharing documents on the Internet; it saves cost, because the provider pays the high initial cost and the user pays a small monthly or per-use fee; the service is easy to scale up or down. Cons: sensitive information could be compromised by unauthorized employees or hackers; the provider may have downtime or a disaster; it can be difficult to integrate with existing software.",
     "Sheet 3"
    ],
    [
     "What is open-source software? What are the benefits and drawbacks for a business that uses open-source software?",
     "Open-source software is software freely available to anyone in a form that can be easily modified, so its source code is available. Examples: Linux, Apache, MySQL, Mozilla Firefox. Benefits: it is free to get, the business can modify it to suit its needs, and it is often more reliable and secure than commercial software. Drawbacks: it can contain hidden costs, particularly for user support or solving problems with the software.",
     "Sheet 3"
    ],
    [
     "Briefly discuss the advantages and disadvantages of frequent software upgrades.",
     "Advantages: upgrades are an important source of increased revenue for software manufacturers, and they can provide useful new functionality and improved quality for software users. They usually cost much less than the original purchase price. Disadvantages: revised software may not offer any major additional capabilities, it can contain bugs or errors, it costs money again, and it takes time to install, test, and learn ‡.",
     "Sheet 3"
    ],
    [
     "What is the difference between freeware and open-source software?",
     "Freeware is offered by its author without any fee for use, but its source code cannot be modified. Open-source software is also freely available, but in a form that can be easily modified, because its source code is available to anyone. So the difference is not the price; it is the right and the ability to change the source code. Examples: Adobe Reader is freeware; Linux is open source.",
     "Sheet 3"
    ],
    [
     "Compare open-source software, shareware, and freeware by price and by the right to modify the source code.",
     "Open source: freely available, and the source code can be modified. Freeware: no fee for use, but the source code cannot be modified. Shareware: may be used for a limited trial period only, then a shareware fee must be paid, and the source code cannot be modified. Examples: Linux is open source and Adobe Reader is freeware."
    ],
    [
     "Classify application software by sphere of influence, with a definition and an example for each class.",
     "Personal application software serves the needs of an individual user, for example word processing or a spreadsheet. Workgroup application software supports teamwork, whether people are in the same location or dispersed around the world, for example electronic mail and group scheduling. Enterprise application software benefits an entire organization, for example payroll, order entry, and ERP software."
    ],
    [
     "What is a compiler? Explain the two stages of how a compiled program works (Figure 4.23).",
     "A compiler is a special software program that converts the programmer's source code into machine-language instructions consisting of binary digits. Stage 1, convert program: the computer program goes into the compiler, which produces a machine language program. Stage 2, execute program: the machine language program runs on the computer, which gives the program execution."
    ],
    [
     "List the generations of programming languages with the date and a sample statement of each.",
     "First: machine language, 1940s, 00010101. Second: assembly language, 1950s, MVC. Third: high-level language, 1960s, READ SALES. Fourth: query and database languages, 1970s, PRINT EMPLOYEE NUMBER IF GROSS PAY > 1000. Beyond fourth: natural and intelligent languages, 1980s, an English-like rule such as IF ... THEN pay the employee overtime pay."
    ]
   ],
   "quiz": [
    {
     "q": "--------------- software is one-of-a-kind software designed for a specific application and owned by the company, organization, or person that uses it.",
     "o": [
      [
       "Off-the-shelf",
       "Off-the-shelf software is produced by vendors for needs shared by many customers, so it is neither one-of-a-kind nor owned by its user."
      ],
      [
       "Proprietary",
       "Correct. One-of-a-kind, made for a specific application, and owned by its user is the lecture definition of proprietary software."
      ],
      [
       "Open-source",
       "Open-source software is freely available to anyone in a form that can be modified, so no single user owns it as a one-off product."
      ],
      [
       "Shareware",
       "Shareware is distributed to the public for a limited trial period, after which a fee is paid; it is not designed for one owner."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "---------------- computing refers to the use of computing resources, including software and data storage, on the Internet, rather than on local computers.",
     "o": [
      [
       "Parallel",
       "Parallel computing runs a problem on several processors at the same time; it says nothing about using resources over the Internet."
      ],
      [
       "Grid",
       "Grid computing uses computers of many owners in a coordinated manner to solve a common problem, not to store your files and software online."
      ],
      [
       "Cloud",
       "Correct. Using software and data storage on the Internet instead of on local computers is the sheet's definition of cloud computing."
      ],
      [
       "Personal",
       "Personal computing means working on your own local machine, which is the opposite of what the sentence describes."
      ]
     ],
     "a": 2,
     "src": "Sheet 3"
    },
    {
     "q": "Software that enables users to improve their personal effectiveness, increasing the amount of work they can do and its quality, is called:",
     "o": [
      [
       "workgroup software",
       "Workgroup software supports the teamwork of a group, while the sentence is about the effectiveness of one person."
      ],
      [
       "enterprise software",
       "Enterprise software benefits an entire organization, such as payroll or ERP, not the personal effectiveness of a user."
      ],
      [
       "utility software",
       "Utility software maintains the computer or corrects its problems; it belongs to systems software."
      ],
      [
       "personal application software",
       "Correct. It serves an individual user and includes personal productivity software, which improves personal effectiveness."
      ]
     ],
     "a": 3,
     "src": "Sheet 3"
    },
    {
     "q": "Each programming language has its own set of rules, called -------------- the of the language.",
     "o": [
      [
       "syntax",
       "Correct. Syntax is the set of rules associated with a programming language."
      ],
      [
       "compiler",
       "A compiler is a program that converts source code to machine language; it applies the rules but is not their name."
      ],
      [
       "program code",
       "Program code is the set of instructions given to the CPU; those instructions are written following the rules."
      ],
      [
       "kernel",
       "The kernel is the heart of the operating system that controls its most critical processes, not a part of a language."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23 · Sheet 3"
    },
    {
     "q": "The software that makes its source code available so that others may modify it. Is called:",
     "o": [
      [
       "Freeware",
       "Freeware has no fee, but its source code cannot be modified; price and the right to modify are two different things."
      ],
      [
       "Off-the-shelf software",
       "Off-the-shelf software is a ready-made product for common needs; buying it does not give you its source code."
      ],
      [
       "Open-source software",
       "Correct. Open-source software is freely available to anyone in a form that can be easily modified, which requires open source code."
      ],
      [
       "Software in the public domain",
       "The lecture defines this as shareware and freeware in the public domain; available source code for modification is the mark of open source."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26, Exam 2023/24, Exam 2022/23 · Sheet 3"
    },
    {
     "q": "Software ------ are an important source of increased revenue for software manufacturers and can provide useful new functionality and improved quality for software users.",
     "o": [
      [
       "bugs",
       "Bugs are defects that keep a program from performing as designed; they lower quality and bring no new functionality."
      ],
      [
       "upgrades",
       "Correct. New versions are sold periodically: revenue for the maker, and new functionality and better quality for the user."
      ],
      [
       "open source licenses",
       "Open-source software is freely available, so its licenses are not a main way to increase a manufacturer's revenue."
      ],
      [
       "third-party distributors",
       "These are the companies to which vendors outsource global support; they do not add functionality to the software."
      ]
     ],
     "a": 1,
     "src": "Sheet 3"
    },
    {
     "q": "According to Table 4.7, which one is an advantage of <b>proprietary</b> software?",
     "o": [
      [
       "The initial cost is lower",
       "This is an advantage of off-the-shelf software, whose development costs are spread across many customers."
      ],
      [
       "Many customer firms have already tested it",
       "This belongs to off-the-shelf software. One-of-a-kind software has only one customer to test it."
      ],
      [
       "Its performance can be analyzed before purchasing the package",
       "Only a ready-made package exists before you buy it; proprietary software has yet to be developed."
      ],
      [
       "Being involved in development gives more control",
       "Correct. Table 4.7: being involved in the development offers more control over the results."
      ]
     ],
     "a": 3
    },
    {
     "q": "A student needs to perform statistical and financial calculations using built-in functions. Which type of personal application software fits?",
     "o": [
      [
       "Word processing",
       "Word processing is for creating, editing, and printing text documents, not for calculations with functions."
      ],
      [
       "Spreadsheet",
       "Correct. Table 4.8 gives spreadsheets for statistical, financial, logical and other calculations with built-in functions."
      ],
      [
       "Desktop publishing",
       "Desktop publishing creates high-quality printed output with text and graphics; it does not calculate."
      ],
      [
       "Personal information management",
       "This type stores useful information such as task lists, names, and addresses, not statistical calculations."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which product type offers a range of capabilities for <b>less money than software suites</b>?",
     "o": [
      [
       "Integrated application packages",
       "Correct. This is the lecture definition, with Microsoft Works as the example."
      ],
      [
       "Enterprise resource planning software",
       "ERP manages the vital operations of a whole global organization; it is far from a cheap alternative to a suite."
      ],
      [
       "Proprietary software",
       "Proprietary software is built for one owner and takes significant resources, so low price is not its feature."
      ],
      [
       "Workgroup application software",
       "Workgroup software is defined by supporting teamwork, not by being cheaper than a suite."
      ]
     ],
     "a": 0
    },
    {
     "q": "A set of integrated programs that manage a company's vital business operations for an entire multisite, global organization is:",
     "o": [
      [
       "a software suite",
       "A suite is a bundle of productivity programs, such as Word and Excel, sold together to users."
      ],
      [
       "groupware",
       "Groupware helps groups of people work together; it does not manage the vital operations of the whole company."
      ],
      [
       "ERP software",
       "Correct. This is the definition of enterprise resource planning (ERP) software, word for word."
      ],
      [
       "middleware",
       "Middleware provides messaging services that let different applications communicate and exchange data."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which one is an example of <b>enterprise</b> application software?",
     "o": [
      [
       "Group scheduling",
       "Table 4.1 lists group scheduling under workgroup application software, because it serves a team."
      ],
      [
       "Desktop publishing",
       "Desktop publishing is in Table 4.8, the types of personal application software."
      ],
      [
       "Word processing",
       "Word processing serves an individual user, so it is personal application software."
      ],
      [
       "Payroll",
       "Correct. Payroll appears in the enterprise column of Table 4.1 and in the list of enterprise software examples."
      ]
     ],
     "a": 3
    },
    {
     "q": "The sample statement <code>READ SALES</code> in Table 4.9 belongs to which generation?",
     "o": [
      [
       "First generation",
       "First-generation machine language is written only in binary digits, such as 00010101."
      ],
      [
       "Second generation",
       "Second-generation assembly language uses short codes; the sample of the table is MVC."
      ],
      [
       "Third generation",
       "Correct. READ SALES is the sample of the high-level languages of the third generation (1960s)."
      ],
      [
       "Fourth generation",
       "The fourth generation is query and database languages; its sample is PRINT EMPLOYEE NUMBER IF GROSS PAY&gt;1000."
      ]
     ],
     "a": 2
    },
    {
     "q": "A special software program that converts the programmer's source code into machine-language instructions is a:",
     "o": [
      [
       "compiler",
       "Correct. A compiler produces machine-language instructions consisting of binary digits from the source code."
      ],
      [
       "visual language",
       "A visual language gives a graphical interface for developing a program; it is a language, not a converter."
      ],
      [
       "word processor",
       "A word processor creates, edits, and prints text documents; it does not translate programs."
      ],
      [
       "software suite",
       "A software suite is a bundle of application programs sold together, such as Microsoft Office."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which license lets the customer install and use the software <b>indefinitely</b>, with technical support for a limited term?",
     "o": [
      [
       "Subscription license",
       "A subscription gives use for a specified time period only, and then it must be renewed or the software removed."
      ],
      [
       "Perpetual license",
       "Correct. Perpetual means use without an end date, with support usually for 90 days."
      ],
      [
       "Shareware license",
       "Shareware is for a limited trial period; to continue you must pay the shareware fee."
      ],
      [
       "Volume license",
       "A volume license is about the number of computers and a reduced price, not about unlimited time of use."
      ]
     ],
     "a": 1
    },
    {
     "q": "A server runs software for a very large and changing number of users, and the company does not want to buy CALs. Which license fits best?",
     "o": [
      [
       "Per processor",
       "Correct. You license each processor in the server, usually with an unlimited number of users and no additional CALs."
      ],
      [
       "Per server (network)",
       "Per server licensing limits simultaneous devices to the number of CALs purchased, which the company wants to avoid."
      ],
      [
       "Per seat (machine)",
       "Per seat needs a license for each client computer or device, which is costly and awkward for a changing number."
      ],
      [
       "General single-user",
       "A general single-user license is for one computer that other users cannot access over a network."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which one is <b>not</b> one of the lecture's tips for reducing the impact of software bugs?",
     "o": [
      [
       "Register all software you use",
       "This is the first tip of the lecture: registering lets you receive bug alerts, fixes, and patches."
      ],
      [
       "Check the read-me files for work-arounds",
       "This is a tip of the lecture: the manual or read-me files may describe a way around the bug."
      ],
      [
       "Buy a site license for the software",
       "Correct. A site license gives access at one location; it has nothing to do with finding or fixing defects."
      ],
      [
       "Install the latest software updates",
       "This is a tip of the lecture: the latest updates contain corrections of known bugs."
      ]
     ],
     "a": 2
    },
    {
     "q": "Open-source systems can contain hidden costs, particularly for user support or solving problems with the software.",
     "o": [
      [
       "True",
       "Correct. The lecture says it word for word: getting it is free, but support and problem solving can cost money."
      ],
      [
       "False",
       "Free to obtain does not mean free to run; the lecture names user support as a hidden cost."
      ]
     ],
     "a": 0
    },
    {
     "q": "Software upgrades usually cost more than the original purchase price.",
     "o": [
      [
       "True",
       "This reverses the lecture, which says upgrades usually cost much less than the original purchase price."
      ],
      [
       "False",
       "Correct. Upgrades usually cost much less than the original purchase price."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of the following is an example of application software?",
     "o": [
      [
       "Linux",
       "Linux is an operating system, so it is system software."
      ],
      [
       "Device driver",
       "A device driver lets the operating system control a piece of hardware, so it belongs to system software."
      ],
      [
       "Microsoft Excel",
       "Correct. Microsoft Excel is a spreadsheet program, one of the personal application software examples (L7, Table 4.8): it helps the user to do a task."
      ],
      [
       "BIOS",
       "BIOS is the built-in start-up program kept in ROM that prepares the hardware, so it is system-level software ‡."
      ]
     ],
     "a": 2,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Which software allows multiple users to communicate and collaborate?",
     "o": [
      [
       "Groupware",
       "Correct. Groupware is software that helps groups of people work together more efficiently and effectively (L7, Workgroup Application Software)."
      ],
      [
       "BIOS",
       "BIOS only starts the computer and prepares its hardware ‡; no users communicate through it."
      ],
      [
       "Compiler",
       "A compiler converts a programmer's source code into machine-language instructions; it is not for teamwork."
      ],
      [
       "Antivirus only",
       "An antivirus is a utility that detects and removes viruses; it protects a computer, it does not connect people."
      ]
     ],
     "a": 0,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Freeware is the software that makes its source code available so that others may modify it.",
     "o": [
      [
       "True",
       "Free to use does not mean free to modify; the lecture says the source code of freeware cannot be modified."
      ],
      [
       "False",
       "Correct. That is open-source software. Freeware is free of charge, but its source code cannot be modified (L7, Shareware, Freeware, and Public Domain Software)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Software that is designed for a specific application and owned by the company, organization, or person that uses it is called:",
     "o": [
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "software development kit",
       "A software development kit (SDK) is a set of tools that programmers use to write software; it is not what the question describes."
      ],
      [
       "Proprietary",
       "Correct. Proprietary software is one-of-a-kind software designed for a specific application and owned by the company, organization, or person that uses it (L7, Overview of Application Software)."
      ],
      [
       "cloud",
       "Cloud is where the software runs (on servers over the Internet), not a kind of ownership by one company for its own use."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24, Exam 2022/23"
    }
   ]
  },
  {
   "n": 8,
   "title": "Chapter 5 (part 1): Database Systems and the Relational Model",
   "notes": [
    {
     "h": "Why learn about database systems?",
     "pts": [
      "<b>Data management:</b> without data and the ability to process it, an organization could not successfully complete most business activities.",
      "<b>Data consists of raw facts.</b> To transform data into useful <b>information</b>, it must first be <b>organized in a meaningful way</b>.",
      "<b>Database:</b> an organized collection of data or related data.",
      "<b>Database management system (DBMS):</b> a <b>group of programs</b> that (1) manipulate the database and (2) provide an <b>interface</b> between the database and its users and other application programs.",
      "<b>Database administrator (DBA):</b> a skilled IS professional who <b>directs all activities related to an organization’s database</b>.",
      "<b>Database versus DBMS (asked again and again):</b> the database is <b>the data itself</b>; the DBMS is <b>the software</b> that manages it. Example: the students’ records are the database; Microsoft Access or Oracle is the DBMS.",
      "<b>Basic functions of a DBMS</b> (chapter summary): (1) providing user views, (2) creating and modifying the database, (3) storing and retrieving data, (4) manipulating data and generating reports. The last sections of this lecture take them one by one."
     ]
    },
    {
     "h": "The hierarchy of data (Figure 5.1)",
     "pts": [
      "<b>Order to memorise:</b> bits, characters, fields, records, files, and databases. Each level is a collection of the level before it.",
      "<b>Bit</b>: on or off. <b>Byte</b>: typically eight bits. <b>Character</b>: basic building block of information. <b>Field</b>: describes one aspect of a business object or activity. <b>Record</b>: collection of related data fields. <b>File</b>: collection of related records. <b>Database</b>: collection of integrated and related files.",
      "<b>How a character is stored:</b> by <b>encoding</b>, which gives every character a pattern of bits. The figure shows the letter F in ASCII as 1000110. That is 7 bits because ASCII is a 7-bit code; it is stored in a byte of 8 bits as 01000110 ‡.",
      "<b>Read the figure from the bottom up:</b> the letter F is one character of the field “Fiske”; that field with the SSN, first name and hire date makes one record; three such records make the personnel file; the personnel, department and payroll files together make the project database."
     ],
     "table": [
      [
       "Level (small to large)",
       "Definition",
       "Example in Figure 5.1"
      ],
      [
       "Bit",
       "A binary digit: a circuit that is either on or off",
       "One 0 or 1 inside 1000110"
      ],
      [
       "Byte",
       "Typically made up of eight bits",
       "Holds one character"
      ],
      [
       "Character",
       "Basic building block of information",
       "The letter F, 1000110 in ASCII"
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
       "Personnel file: the records of Fiske, Buckley and Johns"
      ],
      [
       "Database",
       "Collection of integrated and related files",
       "Project database: personnel file + department file + payroll file"
      ]
     ],
     "fig": [
      "is-hierarchy"
     ],
     "figAt": {
      "is-hierarchy": 3
     },
     "figH": {
      "is-hierarchy": "Figure 5.1: from one bit to a whole database"
     }
    },
    {
     "h": "Entities, attributes, data items and keys (Figure 5.2)",
     "pts": [
      "<b>Entity:</b> a generalized class of people, places, or things (objects) for which data is collected, stored, and maintained. Example: Employee. In the figure each <b>row (record)</b> holds the data of one entity.",
      "<b>Attribute:</b> a characteristic of an entity. In the table it is a <b>column (field)</b>. Example: last name, first name, hire date, department number.",
      "<b>Data item:</b> the specific value of an attribute. It is what is written in one cell. Example: “Johns” is a data item of the attribute Last name; 257 is a data item of Dept. number.",
      "<b>Attribute versus data item:</b> the attribute is the name of the property and is the same for all records; the data item is its value and changes from one record to the next.",
      "<b>Key:</b> a field or set of fields in a record that is used to <b>identify</b> the record.",
      "<b>Primary key:</b> a field or set of fields that <b>uniquely identifies</b> the record. In the figure it is the employee number: no two employees have the same one. Last name is not suitable, because two employees can share it."
     ],
     "table": [
      [
       "Employee # (key field)",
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
      "is-table-parts"
     ],
     "figAt": {
      "is-table-parts": 5
     },
     "figH": {
      "is-table-parts": "Tap the table: entity, attribute, data item, key"
     }
    },
    {
     "h": "Traditional approach versus database approach (Figure 5.4)",
     "pts": [
      "<b>Traditional approach to data management:</b> each distinct operational system used <b>data files dedicated to that system</b>. Payroll has its own files, invoicing has its own files, and nothing is shared.",
      "<b>Database approach to data management:</b> a <b>pool of related data is shared by multiple application programs</b>. This is the key concept of the approach.",
      "<b>Figure 5.4, draw it like this:</b><pre>Database (payroll, inventory,\n          invoicing, other data)\n              ↕\nDBMS         (the interface)\n              ↓\nApplication programs\n  payroll program\n  invoicing program\n  inventory control program\n  management inquiries\n              ↓\nReports      (the users)</pre>",
      "<b>What the figure says:</b> the database holds the payroll, inventory, invoicing and other data together. The programs never go to the data directly: the <b>DBMS is the interface</b> between the database and the application programs, and each program produces reports for its users.",
      "<b>Problem of the traditional files</b> (chapter summary): they are often characterized by <b>program-data dependence</b>, that is, the program is tied to the way its own files are organized ‡."
     ],
     "fig": [
      "is-db-approach"
     ],
     "figAt": {
      "is-db-approach": 3
     },
     "figH": {
      "is-db-approach": "Figure 5.4, built step by step"
     }
    },
    {
     "h": "Advantages and disadvantages of the database approach (Tables 5.1 and 5.2)",
     "pts": [
      "<b>One word for each of the ten:</b> strategic use, redundancy (less), integrity, updating, independence, access, standardization, framework, protection, sharing.",
      "<b>Redundancy and integrity are linked:</b> if an address is kept in two files and only one is updated, the two copies disagree. One stored copy uses less space (reduced redundancy) and cannot disagree with itself (integrity).",
      "<b>Disadvantage 1, more complexity:</b> DBMSs can be difficult to set up and operate. Many decisions must be made correctly for the DBMS to work effectively. In addition, users have to learn new procedures to take full advantage of a DBMS.",
      "<b>Disadvantage 2, more difficult to recover from a failure:</b> with the traditional approach to file management, a failure of a file affects only a single program. With a DBMS, a failure can shut down the entire database.",
      "<b>Disadvantage 3, more expensive:</b> DBMSs can be more expensive to purchase and operate than traditional file management. The expense includes the cost of the database and specialized personnel, such as a database administrator, who is needed to design and operate the database. Additional hardware might also be required."
     ],
     "table": [
      [
       "Advantage (Table 5.1)",
       "Explanation"
      ],
      [
       "1. Improved strategic use of corporate data",
       "Accurate, complete, up-to-date data can be made available to decision makers where, when, and in the form they need it. It can also give greater visibility to the organization’s data resources."
      ],
      [
       "2. Reduced data redundancy",
       "Data is organized by the DBMS and stored in only one location. This results in a more efficient use of system storage space."
      ],
      [
       "3. Improved data integrity",
       "With the traditional approach, some changes to data were not reflected in all copies of the data. The database approach prevents this because no separate files are maintained."
      ],
      [
       "4. Easier modification and updating",
       "The DBMS coordinates data modifications and updates. Programmers and users do not have to know where the data is physically stored. Data is stored and modified once."
      ],
      [
       "5. Data and program independence",
       "The DBMS organizes the data independently of the application program, so the program is not affected by the location or type of data. New data types not relevant to an application do not require rewriting it."
      ],
      [
       "6. Better access to data and information",
       "Most DBMSs have software that makes it easy to access and retrieve data; users give simple commands. Relationships between records can be more easily investigated and exploited, and applications can be more easily combined."
      ],
      [
       "7. Standardization of data access",
       "A standardized, uniform approach means that all application programs use the same overall procedures to retrieve data and information."
      ],
      [
       "8. A framework for program development",
       "Programs go through the DBMS, so standardized access gives a consistent framework for program development. Each program need address only the DBMS, not the actual data files, reducing development time."
      ],
      [
       "9. Better overall protection of the data",
       "Centrally located data is easier to monitor and control. Security codes and passwords can ensure that only authorized people have access, thus ensuring privacy."
      ],
      [
       "10. Shared data and information resources",
       "The cost of hardware, software, and personnel can be spread over many applications and users. This is a primary feature of a DBMS."
      ]
     ],
     "fig": [
      "is-one-address"
     ],
     "figAt": {
      "is-one-address": 1
     },
     "figH": {
      "is-one-address": "One address, two files: watch integrity break"
     }
    },
    {
     "h": "Building a database: four questions, data center, two designs",
     "pts": [
      "When building a database, an organization must consider <b>four characteristics</b>:<br><b>Content:</b> What data should be collected and at what cost?<br><b>Access:</b> What data should be provided to which users and when?<br><b>Logical structure:</b> How should data be arranged so that it makes sense to a given user?<br><b>Physical organization:</b> Where should data be physically located?",
      "<b>Six questions, not four:</b> the lecture notes book (2023/24) adds two characteristics to consider when building a database: <b>archiving</b> (how long must the data be stored?) and <b>security</b> (how can the data be protected?). The slide of this term has the four above, so write the four first.",
      "<b>Data center:</b> a <b>climate-controlled</b> building or set of buildings that house <b>database servers</b> and the systems that deliver <b>mission-critical</b> information and services.",
      "<b>Traditional data centers</b> consist of warehouses filled with row upon row of <b>server racks</b> and powerful <b>cooling systems</b>.",
      "Building a database requires <b>two types of designs</b>. <b>Logical design:</b> an abstract model of how data should be structured and arranged to meet an organization’s information needs.",
      "<b>Physical design:</b> starts from the logical database design and <b>fine-tunes it for performance and cost</b> considerations.",
      "<b>Planned data redundancy:</b> done to improve system performance so that user reports or queries can be created more quickly. Here the repetition is <b>on purpose</b>, unlike the unwanted redundancy of traditional files."
     ]
    },
    {
     "h": "Data models and ER diagrams (Figure 5.7)",
     "pts": [
      "<b>Data model:</b> a diagram of data entities and their relationships.",
      "<b>Enterprise data modeling:</b> starts by investigating the general data and information needs of the organization at the <b>strategic level</b>. The <b>enterprise data model</b> provides an organizational level roadmap for building databases and information systems by creating a single definition and format for data (Sheet 4).",
      "<b>Entity-relationship (ER) diagrams:</b> data models that use basic graphical symbols to show the organization of and relationships between data.",
      "<b>Purpose:</b> development of ER diagrams helps ensure that the logical structure of application programs is <b>consistent with the data relationships</b> in the database.",
      "<b>How to read Figure 5.7</b> (a customer order database): boxes are entities, the word on the line is the relationship, and the <b>three-branched end (crow’s foot) means “many”</b>. An end with no branches means “one”.",
      "<b>Figure 5.9, the simplified version for our three tables:</b> Manager <b>supervises</b> Department, and Department <b>performs</b> Project. The branches are at Department and at Project, so one department can perform many projects."
     ],
     "table": [
      [
       "Entity",
       "Relationship",
       "Entity",
       "Reading"
      ],
      [
       "Salesperson",
       "Serves",
       "Customer",
       "One salesperson serves many customers"
      ],
      [
       "Customer",
       "Places",
       "Orders",
       "One customer places many orders"
      ],
      [
       "Orders",
       "Includes",
       "Line items",
       "One order includes many line items"
      ],
      [
       "Product",
       "Specifies",
       "Line items",
       "One product can appear in many line items"
      ],
      [
       "Orders",
       "Generates",
       "Invoice",
       "One order generates one invoice"
      ]
     ],
     "fig": [
      "is-er-orders"
     ],
     "figAt": {
      "is-er-orders": 4
     },
     "figH": {
      "is-er-orders": "Figure 5.7: read the ER diagram line by line"
     }
    },
    {
     "h": "The relational database model (Figure 5.8)",
     "pts": [
      "<b>Relational model:</b> describes data using a <b>standard tabular format</b>. All data elements are placed in <b>two-dimensional tables, called relations</b>.",
      "<b>Each row</b> of a table represents a data entity (<b>record</b>). <b>Columns</b> of the table represent attributes (<b>fields</b>).",
      "<b>Domain:</b> the <b>allowable values</b> for data attributes. Example: the domain for gender would be male or female.",
      "<b>Figure 5.8, Data Table 1, Project table:</b><pre>Project  Description   Dept. number\n155      Payroll       257\n498      Widgets       632\n226      Sales manual  598</pre>",
      "<b>Data Table 2, Department table:</b><pre>Dept.  Dept. name     Manager SSN\n257    Accounting     005-10-6321\n632    Manufacturing  549-77-1001\n598    Marketing      098-40-1370</pre>",
      "<b>Data Table 3, Manager table</b> is the table of this section (SSN, last name, first name, hire date, department number).",
      "<b>Common elements:</b> the department number is in all three tables, and the manager’s SSN is in tables 2 and 3. As long as the tables share at least one common element, they <b>can be linked to output useful information</b>."
     ],
     "table": [
      [
       "SSN",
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
     ]
    },
    {
     "h": "Manipulating data 1: selecting and projecting",
     "pts": [
      "These are the <b>four basic data manipulations</b> of a relational database. Learn the table of this section in this order; it was a full written question (Final 2025/2026).",
      "<b>Worked example, selecting.</b> From the Manager table keep only managers hired before 1990. Check the rows one by one: Johns 1997 no, Buckley 1979 yes, Fiske 1985 yes. One row is eliminated and <b>all the columns stay</b>:<pre>SSN, Last name, First name,\n    Hire date, Dept. number\n549-77-1001, Buckley, Bill,\n    02-17-1979, 632\n098-40-1370, Fiske, Steven,\n    01-05-1985, 598</pre>",
      "<b>Worked example, projecting.</b> From the Manager table keep only the columns Last name and Hire date. Three columns are eliminated (SSN, First name, Dept. number) and <b>all three rows stay</b>:<pre>Last name   Hire date\nJohns       10-07-1997\nBuckley     02-17-1979\nFiske       01-05-1985</pre>",
      "<b>Both together:</b> “last name and hire date of the managers hired before 1990” = select the rows, then project the columns:<pre>Last name   Hire date\nBuckley     02-17-1979\nFiske       01-05-1985</pre>",
      "<b>Quick size check:</b> selecting changes the number of rows only; projecting changes the number of columns only. The 3 × 5 Manager table becomes 2 × 5 after this select, 3 × 2 after this project, and 2 × 2 after both."
     ],
     "table": [
      [
       "Operation",
       "What it does",
       "Works on"
      ],
      [
       "Selecting",
       "Eliminates rows according to certain criteria",
       "One table, rows"
      ],
      [
       "Projecting",
       "Eliminates columns in a table",
       "One table, columns"
      ],
      [
       "Joining",
       "Combines two or more tables",
       "Two or more tables"
      ],
      [
       "Linking",
       "Manipulates two or more tables that share at least one common data attribute",
       "Two or more tables with a common attribute"
      ]
     ],
     "fig": [
      "is-select-project"
     ],
     "figAt": {
      "is-select-project": 4
     },
     "figH": {
      "is-select-project": "Select rows, project columns: try it"
     }
    },
    {
     "h": "Manipulating data 2: joining and linking (Figure 5.10)",
     "pts": [
      "<b>Worked example, joining:</b> combines two or more tables. The table of this section is the Project table combined with the Department table: each project row is put beside the row of its department. 3 columns + 3 columns = 6 columns, and the department number appears twice.",
      "<b>Linking:</b> manipulating two or more tables that <b>share at least one common data attribute</b>. In the textbook’s words it combines the tables <b>through common data attributes to form a new table with only the unique data attributes</b> (Sheet 4), so nothing is repeated.",
      "<b>Worked example, linking to answer an inquiry (Figure 5.10).</b> Question: what are the name and hire date of the manager working on the sales manual project? No single table has the answer, so follow the common attributes:<pre>Project table\n  Sales manual → Dept. 598\nDepartment table\n  Dept. 598 → SSN 098-40-1370\nManager table\n  SSN 098-40-1370\n      → Fiske, 01-05-1985</pre><b>Answer: Fiske, hired 01-05-1985.</b>",
      "<b>Same method, the other two projects:</b> Payroll → 257 → 005-10-6321 → Johns, 10-07-1997. Widgets → 632 → 549-77-1001 → Buckley, 02-17-1979.",
      "<b>A new table made by linking all three</b> (then keeping three useful columns):<pre>Description   Dept. name     Manager\nPayroll       Accounting     Johns\nWidgets       Manufacturing  Buckley\nSales manual  Marketing      Fiske</pre>",
      "<b>Joining or linking in the exam?</b> If the sentence says only “combines two or more tables”, it is <b>joining</b>. If it mentions <b>common data attributes</b>, it is <b>linking</b>."
     ],
     "table": [
      [
       "Project",
       "Description",
       "Dept. number",
       "Dept.",
       "Dept. name",
       "Manager SSN"
      ],
      [
       "155",
       "Payroll",
       "257",
       "257",
       "Accounting",
       "005-10-6321"
      ],
      [
       "498",
       "Widgets",
       "632",
       "632",
       "Manufacturing",
       "549-77-1001"
      ],
      [
       "226",
       "Sales manual",
       "598",
       "598",
       "Marketing",
       "098-40-1370"
      ]
     ],
     "fig": [
      "is-link-tables"
     ],
     "figAt": {
      "is-link-tables": 3
     },
     "figH": {
      "is-link-tables": "Figure 5.10: follow the link through three tables"
     }
    },
    {
     "h": "Data cleanup and data anomalies (Tables 5.3, 5.4, 5.5)",
     "pts": [
      "<b>Data cleanup:</b> the process of looking for and fixing inconsistencies to ensure that data is <b>accurate and complete</b>.",
      "Sheet 4 words it as “detecting and then correcting or deleting incomplete, incorrect, inaccurate, or irrelevant records that reside in a database”. The same process is also called <b>data cleansing</b>, data cleaning or data scrubbing.",
      "<b>Data anomalies</b> often result in incorrect information, causing database users to be <b>misinformed about actual conditions</b>. They <b>must be corrected</b>. Bottom line: <b>bad data causes problems!</b>",
      "<b>Worked example, Table 5.3 (Fitness Center Dues):</b> the table of this section keeps everything in one place. Thomas, S. appears twice with <b>two different phone numbers</b>. Which is right? Are they one member or two? The table cannot tell us: that is an anomaly.",
      "<b>The fix, step 1, Table 5.4 (Fitness Center Members):</b> give every member a unique <b>Member No.</b> and store the personal data once, with the one phone number that was kept (468-5238 for Thomas):<pre>Member  Name       Phone     Gender\nSN123   Brown, A.  468-3342  Female\nSN656   Thomas, S. 468-5238  Male</pre>",
      "<b>The fix, step 2, Table 5.5 (Dues Paid):</b> keep the payments in their own table and refer to the member by number:<pre>Member  Dues  Date paid\nSN123   $30   September 15\nSN656   $15   September 15\nSN656   $15   September 25</pre>",
      "<b>Result:</b> each phone number is stored in one place, so it cannot disagree with itself, and the two tables can still be linked through Member No. Thomas paid 15 + 15 = $30 in two payments, and Brown paid $30 in one."
     ],
     "table": [
      [
       "Name",
       "Phone",
       "Gender",
       "Dues Paid",
       "Date Paid"
      ],
      [
       "Brown, A.",
       "468-3342",
       "Female",
       "$30",
       "September 15"
      ],
      [
       "Thomas, S.",
       "468-8788",
       "Male",
       "$15",
       "September 15"
      ],
      [
       "Thomas, S.",
       "468-5238",
       "Male",
       "$15",
       "September 25"
      ]
     ],
     "fig": [
      "is-anomaly"
     ],
     "figAt": {
      "is-anomaly": 6
     },
     "figH": {
      "is-anomaly": "The fitness center: find the anomaly, then fix it"
     }
    },
    {
     "h": "Database management systems: overview of database types",
     "pts": [
      "Creating and implementing the <b>right database system</b> ensures that the database will support both business activities and goals. Capabilities and types of database systems vary considerably.",
      "<b>Flat file:</b> no relationship between the records. <b>Single user:</b> one person at a time. <b>Multiple users:</b> dozens or hundreds at the same time.",
      "Two of the slide’s examples need care ‡: IBM is a company, and its best known DBMS is DB2; InfoPath was a Microsoft program for designing and filling in forms, not a full DBMS. In the exam, write the examples as the slide gives them."
     ],
     "table": [
      [
       "Type",
       "Description",
       "Examples"
      ],
      [
       "Flat file",
       "Simple database program whose records have no relationship to one another",
       "(none on the slide)"
      ],
      [
       "Single user",
       "Only one person can use the database at a time",
       "Access, FileMaker Pro, and InfoPath"
      ],
      [
       "Multiple users",
       "Allow dozens or hundreds of people to access the same database system at the same time",
       "Oracle, Sybase, and IBM"
      ]
     ]
    },
    {
     "h": "Providing a user view and creating the database: schema, DDL, data dictionary",
     "pts": [
      "<b>Schema:</b> used to <b>describe the entire database</b>. It can be part of the database or a separate schema file. (In all five finals.)",
      "<b>How the schema is used:</b> the DBMS can <b>reference a schema</b> to find where to access the requested data in relation to another piece of data.",
      "<b>Exam wording:</b> one of the first steps in installing and using a relational database is “telling” the DBMS the logical and physical structure of the data and the relationships among the data. That description of the entire database is the <b>schema</b>.",
      "<b>Data definition language (DDL):</b> a collection of instructions and commands used to <b>define and describe data and relationships</b> in a specific database. It allows the database’s creator to describe the data and relationships that are to be contained in the schema.",
      "<b>Figure 5.13, using a DDL to define a schema.</b> It has five parts: schema, file, area, record and set description (XXXX = a value you fill in):<pre>SCHEMA DESCRIPTION\n SCHEMA NAME IS XXXX\n AUTHOR XXXX\n DATE XXXX\nFILE DESCRIPTION\n FILE NAME IS XXXX\n  ASSIGN XXXX\n FILE NAME IS XXXX\n  ASSIGN XXXX\nAREA DESCRIPTION\n AREA NAME IS XXXX\nRECORD DESCRIPTION\n RECORD NAME IS XXXX\n RECORD ID IS XXXX\n LOCATION MODE IS XXXX\n WITHIN XXXX AREA\n  FROM XXXX THRU XXXX\nSET DESCRIPTION\n SET NAME IS XXXX\n ORDER IS XXXX\n MODE IS XXXX\n MEMBER IS XXXX\n ...</pre>",
      "<b>Data dictionary:</b> a <b>detailed description of all the data</b> used in the database. The table of this section is one typical entry: it describes one data element, PARTNO.",
      "<b>Schema versus data dictionary:</b> the schema describes the <b>whole database</b> and its structure; the data dictionary describes <b>each data element</b> in detail (name, description, value range, type). By the entry above, a part number of 4500 is allowed and 5400 is not."
     ],
     "table": [
      [
       "Data dictionary entry (Figure 5.14)",
       "Value"
      ],
      [
       "Company",
       "Northwestern Manufacturing"
      ],
      [
       "Prepared by, date",
       "D. Bordwell, 04 August 2010"
      ],
      [
       "Approved by, date",
       "J. Edwards, 13 October 2010"
      ],
      [
       "Version, page",
       "3.1, page 1 of 1"
      ],
      [
       "Data element name",
       "PARTNO"
      ],
      [
       "Description",
       "Inventory part number"
      ],
      [
       "Other names",
       "PTNO"
      ],
      [
       "Value range",
       "100 to 5000"
      ],
      [
       "Data type",
       "Numeric"
      ],
      [
       "Positions",
       "4 positions or columns"
      ]
     ]
    },
    {
     "h": "Storing, retrieving and manipulating data: access paths, concurrency control, DML, SQL",
     "pts": [
      "When an application program needs data, it <b>requests the data through the DBMS</b>.",
      "<b>Figure 5.15, logical and physical access paths:</b><pre>Data on storage device\n      ↕  physical access path (PAP)\n     DBMS\n      ↕  logical access path (LAP)\nManagement inquiries\nOther software\nApplication programs</pre>",
      "<b>Logical access path (LAP):</b> between the DBMS and whoever asks (management inquiries, other software, application programs). <b>Physical access path (PAP):</b> between the DBMS and the data on the storage device.",
      "<b>Concurrency control:</b> a method of dealing with a situation in which <b>two or more users or applications need to access the same record at the same time</b>.",
      "<b>Why it is important:</b> without it updates can be lost. Example: the stock is 10. Clerk A and clerk B both read 10. A sells 3 and writes 7; B sells 4 and writes 6. The record says 6, but the true stock is 10 - 3 - 4 = 3. With concurrency control, for example locking the record until A finishes, B reads 7 and writes 3.",
      "<b>Data manipulation language (DML):</b> commands that <b>manipulate the data</b> in a database.",
      "<b>Structured query language (SQL):</b> adopted by the <b>American National Standards Institute (ANSI)</b> as the <b>standard query language for relational databases</b>.",
      "<b>DDL versus DML:</b> DDL <b>describes</b> the data and relationships (the schema). DML <b>works on</b> the data that is already there.",
      "<b>Small SQL example ‡</b> on the Manager table:<pre>SELECT LastName, HireDate\nFROM Manager\nWHERE DeptNumber = 598;</pre>It returns one row: Fiske, 01-05-1985. The WHERE line does the selecting (rows) and the list after SELECT does the projecting (columns), so do not let the word SELECT confuse you.",
      "Once a database has been set up and loaded with data, it can produce <b>reports, documents, and other outputs</b>."
     ],
     "fig": [
      "is-lost-update"
     ],
     "figAt": {
      "is-lost-update": 4
     },
     "figH": {
      "is-lost-update": "Two clerks, one record: the lost update"
     }
    }
   ],
   "cards": [
    [
     "Database",
     "An organized collection of data or related data. In the hierarchy of data: a collection of integrated and related files."
    ],
    [
     "Database management system (DBMS)",
     "A group of programs that manipulate the database and provide an interface between the database and its users and other application programs."
    ],
    [
     "Database administrator (DBA)",
     "A skilled IS professional who directs all activities related to an organization’s database."
    ],
    [
     "Hierarchy of data, from small to large",
     "Bits, characters (bytes), fields, records, files, and databases."
    ],
    [
     "Field, record, file",
     "Field: a name, number, or combination of characters that describes an aspect of a business object or activity. Record: a collection of related data fields. File: a collection of related records."
    ],
    [
     "Entity",
     "A generalized class of people, places, or things (objects) for which data is collected, stored, and maintained."
    ],
    [
     "Attribute versus data item",
     "Attribute: a characteristic of an entity (a column), e.g. Last name. Data item: the specific value of an attribute (one cell), e.g. Johns."
    ],
    [
     "Key and primary key",
     "Key: a field or set of fields in a record that is used to identify the record. Primary key: a field or set of fields that uniquely identifies the record."
    ],
    [
     "Traditional approach versus database approach",
     "Traditional: each distinct operational system used data files dedicated to that system. Database approach: a pool of related data is shared by multiple application programs."
    ],
    [
     "The ten advantages of the database approach",
     "(1) improved strategic use of corporate data, (2) reduced data redundancy, (3) improved data integrity, (4) easier modification and updating, (5) data and program independence, (6) better access to data and information, (7) standardization of data access, (8) a framework for program development, (9) better overall protection of the data, (10) shared data and information resources."
    ],
    [
     "The three disadvantages of the database approach",
     "More complexity, more difficult to recover from a failure, more expensive."
    ],
    [
     "Four things to consider when building a database",
     "Content (what data, at what cost), Access (which users and when), Logical structure (arranged so that it makes sense to a given user), Physical organization (where the data is physically located)."
    ],
    [
     "Logical design versus physical design",
     "Logical: an abstract model of how data should be structured and arranged to meet an organization’s information needs. Physical: starts from the logical design and fine-tunes it for performance and cost considerations."
    ],
    [
     "Planned data redundancy",
     "Repeating data on purpose, done to improve system performance so that user reports or queries can be created more quickly."
    ],
    [
     "ER diagram",
     "A data model that uses basic graphical symbols to show the organization of and relationships between data."
    ],
    [
     "Relational model",
     "Describes data using a standard tabular format: two-dimensional tables called relations. Each row is a data entity (record); columns are attributes (fields)."
    ],
    [
     "Domain of an attribute",
     "The allowable values for a data attribute. Example: the domain for gender would be male or female."
    ],
    [
     "Selecting, projecting, joining, linking",
     "Selecting: eliminates rows according to certain criteria. Projecting: eliminates columns in a table. Joining: combines two or more tables. Linking: manipulates two or more tables that share at least one common data attribute."
    ],
    [
     "Data cleanup",
     "The process of looking for and fixing inconsistencies to ensure that data is accurate and complete. Data anomalies must be corrected."
    ],
    [
     "Flat file, single user, multiple users",
     "Flat file: a simple database program whose records have no relationship to one another. Single user: only one person at a time (Access, FileMaker Pro, InfoPath). Multiple users: dozens or hundreds at the same time (Oracle, Sybase, IBM)."
    ],
    [
     "Schema versus data dictionary",
     "Schema: used to describe the entire database; it can be part of the database or a separate schema file. Data dictionary: a detailed description of all the data used in the database."
    ],
    [
     "DDL, DML, SQL, concurrency control",
     "DDL: instructions and commands used to define and describe data and relationships in a specific database. DML: commands that manipulate the data in a database. SQL: adopted by ANSI as the standard query language for relational databases. Concurrency control: a method of dealing with two or more users or applications needing the same record at the same time."
    ]
   ],
   "qa": [
    [
     "How would you define the term “database”? How would you define the term “database management system”?",
     "Database: an organized collection of data or related data (a collection of integrated and related files).\nDatabase management system (DBMS): a group of programs that manipulate the database and provide an interface between the database and its users and other application programs.\nDifference: the database is the data; the DBMS is the software that manages it. Example: the students’ records are the database, and Microsoft Access or Oracle is the DBMS.\nIf a diagram is asked: Database <-> DBMS (interface) -> application programs -> reports for users.",
     "Sheet 4, review question 1"
    ],
    [
     "In the hierarchy of data, what is the difference between a data attribute and a data item? What is the domain of an attribute?",
     "Data attribute: a characteristic of an entity (a field, a column). Example: Last name.\nData item: the specific value of an attribute (one cell). Example: Johns.\nThe attribute is the same for all records; the data item changes from one record to the next.\nDomain: the allowable values for a data attribute. Example: the domain for gender would be male or female.",
     "Sheet 4, review question 2"
    ],
    [
     "What is meant by the database approach to data management?",
     "The database approach means that a pool of related data is shared by multiple application programs (multiple information systems share access to it) through the DBMS.\nIt replaces the traditional approach, in which each distinct operational system used data files dedicated to that system.\nMain benefits: reduced data redundancy, improved data integrity, easier modification and updating, and data and program independence.",
     "Sheet 4, review question 3"
    ],
    [
     "What is an entity-relationship diagram, and what is its purpose?",
     "An entity-relationship (ER) diagram is a data model that uses basic graphical symbols to show the organization of and relationships between data.\nPurpose: it helps ensure that the logical structure of application programs is consistent with the data relationships in the database.\nExample (customer order database): a salesperson serves customers, a customer places orders, an order includes line items, a product is specified in line items, and an order generates an invoice.",
     "Sheet 4, review question 4"
    ],
    [
     "Identify four basic data manipulations performed on a relational database using SQL.",
     "(1) Selecting: eliminates rows according to certain criteria. Example: only managers hired before 1990.\n(2) Projecting: eliminates columns in a table. Example: only the last name and hire date.\n(3) Joining: combines two or more tables. Example: the Project table with the Department table.\n(4) Linking: manipulates two or more tables that share at least one common data attribute. Example: use the department number, then the manager’s SSN, to find who manages the sales manual project.",
     "Sheet 4, review question 5"
    ],
    [
     "What is a schema, and how is it used?",
     "A schema is used to describe the entire database. It can be part of the database or a separate schema file.\nHow it is used: the database’s creator writes it with a data definition language (DDL), which describes the data and relationships the schema contains. Then the DBMS references the schema to find where to access the requested data in relation to another piece of data.",
     "Sheet 4, review question 7"
    ],
    [
     "What is concurrency control? Why is it important?",
     "Concurrency control is a method of dealing with a situation in which two or more users or applications need to access the same record at the same time.\nImportance: without it, one update can overwrite another and the data becomes incorrect. Example: the stock is 10; two clerks both read 10; one sells 3 and writes 7, the other sells 4 and writes 6. The record says 6, but the correct value is 3.",
     "Sheet 4, review question 8"
    ],
    [
     "List the advantages and the disadvantages of the database approach.",
     "Advantages: (1) improved strategic use of corporate data; (2) reduced data redundancy; (3) improved data integrity; (4) easier modification and updating; (5) data and program independence; (6) better access to data and information; (7) standardization of data access; (8) a framework for program development; (9) better overall protection of the data; (10) shared data and information resources.\nDisadvantages: (1) more complexity: difficult to set up and operate; (2) more difficult to recover from a failure: a failure can shut down the entire database; (3) more expensive: the database, specialized personnel such as a DBA, and perhaps additional hardware."
    ],
    [
     "Compare logical design and physical design, and explain planned data redundancy.",
     "Logical design: an abstract model of how data should be structured and arranged to meet an organization’s information needs.\nPhysical design: starts from the logical database design and fine-tunes it for performance and cost considerations.\nPlanned data redundancy: repeating some data on purpose to improve system performance, so that user reports or queries can be created more quickly."
    ],
    [
     "Using the Project, Department and Manager tables, find the name and hire date of the manager working on the sales manual project. Which operation do you use, and what are the steps?",
     "Operation: linking, because the tables share common data attributes.\nStep 1, Project table: Sales manual -> Dept. number 598.\nStep 2, Department table: 598 -> Manager SSN 098-40-1370 (Marketing department).\nStep 3, Manager table: 098-40-1370 -> Fiske, Steven, hired 01-05-1985.\nAnswer: Fiske, 01-05-1985.",
     "Lecture example, Figure 5.10"
    ]
   ],
   "quiz": [
    {
     "q": "Provides an organizational level roadmap for building databases and information systems by creating a single definition and format for data.",
     "o": [
      [
       "database",
       "A database is the organized collection of data itself; it is what gets built, not the roadmap for building it."
      ],
      [
       "enterprise data model",
       "Correct. Enterprise data modeling works at the level of the whole organization and gives one definition and format for data."
      ],
      [
       "entity relationship diagram",
       "An ER diagram uses graphical symbols to show relationships between data; the sentence describes an organization-wide roadmap."
      ],
      [
       "database management system",
       "A DBMS is the group of programs that manipulates the database after it is designed; it is software, not a roadmap."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "The ---------------- model is a simple but highly useful way to organize data into collections of two-dimensional tables called relations.",
     "o": [
      [
       "physical",
       "Physical design fine-tunes the logical design for performance and cost; it does not name the table-based way of organizing data."
      ],
      [
       "flat file",
       "In a flat file the records have no relationship to one another, so there is no collection of related tables."
      ],
      [
       "relational",
       "Correct. The relational model places data in two-dimensional tables, and each table is called a relation."
      ],
      [
       "enterprise data",
       "An enterprise data model is a roadmap for the whole organization, not a way of storing data in tables."
      ]
     ],
     "a": 2,
     "src": "Sheet 4"
    },
    {
     "q": "The process of detecting and then correcting or deleting incomplete, incorrect, inaccurate, or irrelevant records that reside in a database is called ---------------------.",
     "o": [
      [
       "data cleanup (data cleansing)",
       "Correct. The lecture calls it data cleanup: looking for and fixing inconsistencies so that data is accurate and complete."
      ],
      [
       "concurrency control",
       "Concurrency control handles two or more users needing the same record at the same time; it does not search for bad records."
      ],
      [
       "planned data redundancy",
       "Planned data redundancy repeats data on purpose for speed; it corrects nothing in the records."
      ],
      [
       "data definition",
       "Data definition (with a DDL) describes data and relationships in the schema; it does not detect wrong records."
      ]
     ],
     "a": 0,
     "src": "Sheet 4"
    },
    {
     "q": "In the Employee table of Figure 5.2, the word “Buckley” in the Last name column is:",
     "o": [
      [
       "an entity",
       "The entity is the class for which data is kept, here Employee. Buckley is only one value stored about one employee."
      ],
      [
       "an attribute",
       "The attribute is the characteristic, Last name, which is the heading of the column and not the value inside it."
      ],
      [
       "a primary key",
       "The key field of this table is the employee number; a last name can repeat, so it does not uniquely identify a record."
      ],
      [
       "a data item",
       "Correct. A data item is the specific value of an attribute, and Buckley is the value of Last name in one record."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which list goes from the smallest level of the hierarchy of data to the largest?",
     "o": [
      [
       "character, record, field, file, database",
       "Record and field are swapped: a record is a collection of related data fields, so the field comes first."
      ],
      [
       "character, field, record, file, database",
       "Correct. Each level is a collection of the one before it: characters make fields, fields make records, records make files."
      ],
      [
       "field, character, record, database, file",
       "A field is built from characters, so it cannot come first, and a database is a collection of files, so it comes last."
      ],
      [
       "character, field, file, record, database",
       "File and record are swapped: a file is a collection of related records, so the record is the smaller one."
      ]
     ],
     "a": 1
    },
    {
     "q": "A company’s payroll system keeps its own employee file, and its training system keeps a second, separate employee file. This is an example of:",
     "o": [
      [
       "the traditional approach to data management",
       "Correct. Each distinct operational system uses data files dedicated to that system, so the same data is kept twice."
      ],
      [
       "the database approach to data management",
       "In the database approach both programs would share one pool of related data through the DBMS."
      ],
      [
       "planned data redundancy to improve performance",
       "Planned redundancy is a deliberate choice in database design to speed up reports; here the files are simply separate."
      ],
      [
       "a linking operation on two related tables",
       "Linking uses a common attribute to answer an inquiry; the two systems here never work together."
      ]
     ],
     "a": 0
    },
    {
     "q": "One disk error stops the payroll, invoicing and inventory programs together, because all of them use the same database. Which disadvantage in Table 5.2 is this?",
     "o": [
      [
       "More complexity",
       "Complexity is about difficult set-up, many decisions and new procedures to learn, not about what a failure stops."
      ],
      [
       "More expensive",
       "The expense disadvantage covers the price of the database, specialized personnel and extra hardware."
      ],
      [
       "More difficult to recover from a failure",
       "Correct. With a DBMS a failure can shut down the entire database, while a failed file affects only a single program."
      ],
      [
       "Data and program independence",
       "This is an advantage in Table 5.1: programs are not affected by the location or type of the data."
      ]
     ],
     "a": 2
    },
    {
     "q": "Fine-tuning the database plan so that it runs faster and costs less is the job of:",
     "o": [
      [
       "the logical design",
       "The logical design is the abstract model of how data is arranged to meet information needs; it comes before the tuning."
      ],
      [
       "the enterprise data model",
       "Enterprise data modeling studies the general data needs of the organization at the strategic level, not speed or cost."
      ],
      [
       "the data dictionary",
       "The data dictionary only describes the data used in the database in detail; it tunes nothing."
      ],
      [
       "the physical design",
       "Correct. It starts from the logical database design and fine-tunes it for performance and cost considerations."
      ]
     ],
     "a": 3
    },
    {
     "q": "Use the Manager table (Johns 10-07-1997, Buckley 02-17-1979, Fiske 01-05-1985). You select the managers hired after 1980. Which rows remain?",
     "o": [
      [
       "Buckley and Fiske",
       "These two are the managers hired before 1990; Buckley was hired in 1979, which is not after 1980."
      ],
      [
       "Johns and Fiske",
       "Correct. 1997 and 1985 are both after 1980, while Buckley (1979) does not meet the criteria and is eliminated."
      ],
      [
       "Johns only",
       "Fiske was hired in 1985, which is also after 1980, so his row must stay too."
      ],
      [
       "Buckley only",
       "Buckley (1979) is the row that is eliminated; this answer keeps what the criteria remove."
      ]
     ],
     "a": 1
    },
    {
     "q": "A Student table has 200 rows and 8 columns. You select the 50 students of level 1, then project 3 columns. What is the size of the result?",
     "o": [
      [
       "50 rows and 8 columns",
       "This is the result after selecting only; projecting then eliminates 5 of the 8 columns."
      ],
      [
       "200 rows and 3 columns",
       "This is projecting without selecting; the 150 students who are not in level 1 must be eliminated."
      ],
      [
       "50 rows and 3 columns",
       "Correct. Selecting reduces 200 rows to 50, and projecting reduces 8 columns to 3."
      ],
      [
       "150 rows and 5 columns",
       "These are the eliminated parts (200 - 50 and 8 - 3), not the parts that remain."
      ]
     ],
     "a": 2
    },
    {
     "q": "Use the Project and Department tables of Figure 5.8. Which department performs project 498 (Widgets)?",
     "o": [
      [
       "Manufacturing",
       "Correct. Project 498 has department number 632, and in the Department table 632 is Manufacturing."
      ],
      [
       "Accounting",
       "Accounting is department 257, which belongs to project 155 (Payroll), not to Widgets."
      ],
      [
       "Marketing",
       "Marketing is department 598, which belongs to project 226 (Sales manual)."
      ],
      [
       "Buckley",
       "Buckley is the manager of department 632, a person in the Manager table, not a department name."
      ]
     ],
     "a": 0
    },
    {
     "q": "The domain of an attribute is the specific value stored for that attribute in one record.",
     "o": [
      [
       "True",
       "The specific value of an attribute is called a data item. The domain is the whole set of values that are allowed."
      ],
      [
       "False",
       "Correct. The statement defines a data item. The domain is the allowable values, for example male or female for gender."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the data dictionary entry of Figure 5.14, PARTNO is numeric, has a value range of 100 to 5000 and 4 positions. Which value is acceptable?",
     "o": [
      [
       "95",
       "95 is below the smallest value of the range, which is 100, so it is refused."
      ],
      [
       "5400",
       "5400 has 4 digits, but it is above 5000, the largest value of the range."
      ],
      [
       "4500",
       "Correct. It is numeric, uses 4 positions and lies between 100 and 5000."
      ],
      [
       "A450",
       "It contains a letter, while the entry says the data type is numeric."
      ]
     ],
     "a": 2
    },
    {
     "q": "Two bank employees open the same customer’s record at the same moment to change the balance. What deals with this situation?",
     "o": [
      [
       "Data cleanup",
       "Data cleanup finds and fixes inconsistencies already in the data; it does not manage simultaneous access."
      ],
      [
       "Projecting",
       "Projecting eliminates columns in a table and has nothing to do with how many users are working."
      ],
      [
       "A data definition language",
       "A DDL defines and describes data and relationships in the schema, not the timing of access."
      ],
      [
       "Concurrency control",
       "Correct. It is the method of dealing with two or more users or applications that need the same record at the same time."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which of these does the lecture give as an example of a multiple-user database system?",
     "o": [
      [
       "Oracle",
       "Correct. Oracle, Sybase and IBM are the examples of systems that dozens or hundreds of people use at the same time."
      ],
      [
       "FileMaker Pro",
       "The lecture lists FileMaker Pro with the single-user databases: only one person at a time."
      ],
      [
       "Microsoft Access",
       "Access is the first example in the single-user group of the lecture."
      ],
      [
       "InfoPath",
       "InfoPath is listed in the single-user group, together with Access and FileMaker Pro."
      ]
     ],
     "a": 0
    },
    {
     "q": "SQL was adopted by ANSI as:",
     "o": [
      [
       "the standard format of a schema file",
       "A schema can be part of the database or a separate file; the lecture gives no ANSI format for it."
      ],
      [
       "the standard query language for relational databases",
       "Correct. The American National Standards Institute adopted structured query language for exactly this purpose."
      ],
      [
       "the standard way to draw entity-relationship diagrams on paper",
       "ER diagrams use basic graphical symbols; SQL is a language of commands, not a set of drawing symbols."
      ],
      [
       "the standard code for storing characters as bits",
       "Storing characters as bits is encoding, and the lecture’s example for it is ASCII, not SQL."
      ]
     ],
     "a": 1
    },
    {
     "q": "A field or set of fields that uniquely identifies a record in a database is called :",
     "o": [
      [
       "attribute",
       "An attribute is a characteristic of an entity, such as last name; most attributes can repeat, so they do not single out one record."
      ],
      [
       "data item",
       "A data item is the specific value of an attribute, such as Johns, not the field that identifies the record."
      ],
      [
       "record",
       "The record is the whole collection of related data fields; the question asks for the part that identifies it."
      ],
      [
       "primary key",
       "Correct. “Uniquely identifies” is the lecture’s definition of a primary key, for example the employee number in Figure 5.2."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24, Exam 2022/23 · Sheet 4"
    },
    {
     "q": "The key concept of the database approach to data management is that:",
     "o": [
      [
       "all records in the database are stored in a two dimensional table",
       "Two-dimensional tables describe the relational model, one way to organize data, not the idea of the database approach."
      ],
      [
       "multiple information systems share access to a pool of related data",
       "Correct. A pool of related data is shared by multiple application programs, instead of separate files for each system."
      ],
      [
       "only authorized users can access the data",
       "Limiting access to authorized people is one advantage (better protection of the data), not the key concept."
      ],
      [
       "a database administrator “owns” the data",
       "The DBA directs the activities related to the database; the data belongs to the organization, not to him."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2022/23 · Sheet 4"
    },
    {
     "q": "The ability to combine two or more tables through common data attributes to form a new table with only the unique data attributes is called ------------------------.",
     "o": [
      [
       "joining",
       "The lecture defines joining only as combining two or more tables, with no mention of common data attributes."
      ],
      [
       "linking",
       "Correct. Linking works on two or more tables that share at least one common data attribute; “common data attributes” is the clue."
      ],
      [
       "selection",
       "Selecting eliminates rows according to certain criteria; it does not combine tables with each other."
      ],
      [
       "projection",
       "Projecting eliminates columns in a table; it does not combine tables with each other."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24, Exam 2022/23 · Sheet 4"
    },
    {
     "q": "Because the DBMS is responsible for providing access to a database, one of the first steps in installing and using a relational database involves “telling” the DBMS the logical and physical structure of the data and relationships among the data in the database. This description of an entire database is called ----------------------.",
     "o": [
      [
       "schema",
       "Correct. A schema is used to describe the entire database, and the DBMS references it to find the requested data."
      ],
      [
       "data dictionary",
       "A data dictionary describes in detail each data element used (name, value range, type); the entire structure is the schema."
      ],
      [
       "data description",
       "This is not a term that the lecture defines; the description of the entire database has its own name."
      ],
      [
       "database administration",
       "This is the work of the DBA, who directs the activities related to the database; it is a job, not a description."
      ]
     ],
     "a": 0,
     "src": "Exam 2026/27 Summer, Exam 2023/24, Exam 2022/23 · Sheet 4"
    },
    {
     "q": "What is the main function of a Database Management System (DBMS)?",
     "o": [
      [
       "Manage and organize data",
       "Correct. A DBMS is a group of programs that manipulate the database and provide an interface between it and its users and application programs (L8), so its main function is to manage and organize data."
      ],
      [
       "Design computer hardware",
       "Designing hardware is engineering work; the DBMS is software and works only on data."
      ],
      [
       "Increase monitor resolution",
       "Monitor resolution depends on the display and its settings, not on the DBMS."
      ],
      [
       "Control electrical power",
       "Electrical power is controlled by the power supply hardware, not by data management software."
      ]
     ],
     "a": 0,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "Which of the following is a primary key?",
     "o": [
      [
       "An attribute that contains duplicate values",
       "Duplicate values make it impossible to know which record is meant, the exact opposite of a key."
      ],
      [
       "A field containing only images",
       "The type of content does not make a key; an image field does not identify records."
      ],
      [
       "An attribute that uniquely identifies each record",
       "Correct. A primary key is a field or set of fields that uniquely identifies the record (L8, Data Entities, Attributes, and Keys)."
      ],
      [
       "A field that stores temporary data",
       "A key must be stable and stay with the record; temporary data cannot identify it."
      ]
     ],
     "a": 2,
     "src": "Exam 2026/27 Summer"
    },
    {
     "q": "What does “bit” stand for?",
     "o": [
      [
       "binary item",
       "It is a made-up expansion; the second word is 'digit' because a bit is 0 or 1."
      ],
      [
       "binary digit",
       "Correct. A bit is a binary digit: a circuit that is either on or off (L8, The Hierarchy of Data)."
      ],
      [
       "binary information type.",
       "A bit is not a type of information; it is the smallest unit, one binary digit."
      ],
      [
       "Basic Integer Term",
       "An invented phrase: a bit is not an integer term, and the B stands for binary, not basic."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    }
   ]
  },
  {
   "n": 9,
   "title": "Chapter 5 (part 2): Data Warehouses and Business Intelligence",
   "notes": [
    {
     "h": "Database administration: DBA and data administrator",
     "pts": [
      "A company database is shared by many people and programs, so someone must be responsible for it. The lecture names two jobs: the <b>DBA</b> (database administrator) and the <b>data administrator</b>.",
      "<b>The DBA works with users</b> to decide the content of the database.",
      "<b>The DBA works with programmers</b> as they build applications, to ensure that their programs comply with database management system standards and conventions.",
      "<b>The data administrator</b> is responsible for defining and implementing consistent principles for a variety of data issues.",
      "Easy way to separate them: the DBA is close to the database itself, its users and its programs. The data administrator sets the general rules for data, for example that \"customer\" means the same thing in every department."
     ],
     "table": [
      [
       "Job",
       "What the lecture says"
      ],
      [
       "DBA",
       "Works with users (content of the database) and with programmers (programs comply with DBMS standards and conventions)"
      ],
      [
       "Data administrator",
       "Defines and implements consistent principles for a variety of data issues"
      ]
     ]
    },
    {
     "h": "Popular DBMSs and Database as a Service (DaaS)",
     "pts": [
      "<b>Popular DBMSs for end users</b>: Microsoft's <b>Access</b>, and <b>FileMaker Pro</b> (a different company's product ‡). The slide marks them in red as <b>small scale</b>.",
      "<b>Database as a Service (DaaS)</b>, in the lecture's words:<br>(1) an emerging database system<br>(2) database administration is provided by the service provider<br>(3) the database is stored on a service provider's servers and accessed by the client over a network.",
      "Sheet 4 says the same and adds that the network is <b>the Internet</b>. \"Emerging\" was true when the book was written; today DaaS is very common ‡. Example: Amazon RDS (lecture notes book 2023/24).",
      "<b>Advantages</b> ‡ (Sheet 4 asks for them, but no slide lists them):<br>• no need to buy, install and maintain your own servers and DBMS<br>• lower hardware, software and staff cost<br>• the provider does the administration, updates and backups<br>• storage can grow or shrink with need<br>• users can reach it from any place that has a connection.",
      "<b>Disadvantages</b> ‡:<br>• your data sits on another company's servers, so security and privacy depend on that company<br>• less control over the database<br>• no connection means no access, and a slow connection means slow work<br>• you depend on the provider (its price, its failures), and moving to another one is hard."
     ],
     "fig": [
      "is-daas"
     ],
     "figAt": {
      "is-daas": 1
     },
     "figH": {
      "is-daas": "Where does the database live? Then cut the connection"
     }
    },
    {
     "h": "Special-purpose database systems",
     "pts": [
      "Some specialized database packages are used for <b>specific purposes or in specific industries</b>.",
      "Example 1: <b>Rex-Book from Urbanspoon</b>. It was a system for restaurant reservations; its real name was Rezbook, so the slide's spelling is a slip ‡.",
      "Example 2: <b>Morphbank</b> (www.morphbank.net). It allows researchers to continually update and expand a library of more than <b>96,000 biological images</b>."
     ]
    },
    {
     "h": "Selecting a database management system",
     "pts": [
      "The lecture lists <b>six important characteristics</b> of databases to consider. Learn them in order: size, cost, concurrent users, performance, integration, vendor.",
      "<b>Concurrent users</b> means how many people use the database at the same time. It is linked to concurrency control in Lecture 8, the method that deals with users who need the same record at the same time.",
      "The slide gives only the six names. The questions in the table are our simple explanation ‡."
     ],
     "table": [
      [
       "Characteristic",
       "Question to ask ‡"
      ],
      [
       "Database size",
       "How much data must it hold, now and later?"
      ],
      [
       "Database cost",
       "What do buying and running it cost?"
      ],
      [
       "Concurrent users",
       "How many people will use it at the same time?"
      ],
      [
       "Performance",
       "How fast does it answer and update?"
      ],
      [
       "Integration",
       "Does it work with our other programs and databases?"
      ],
      [
       "Vendor",
       "Is the seller stable, with good support?"
      ]
     ]
    },
    {
     "h": "Front-end, back-end and database applications",
     "pts": [
      "<b>DBMSs can act as front-end or back-end applications.</b>",
      "<b>Front-end applications interact directly with people.</b> Example: a clerk types an order in a form on the screen ‡.",
      "<b>Back-end applications interact with other programs or applications.</b> Example: a shop's website asks the database for the price; the customer never sees the database ‡.",
      "<b>Database applications</b>: today's database applications manipulate the content of a database to produce <b>useful information</b>.",
      "<b>Common manipulations</b>: <b>searching, filtering, synthesizing, and assimilating</b> data contained in a database, using a number of database applications."
     ],
     "fig": [
      "is-frontback"
     ],
     "figAt": {
      "is-frontback": 2
     },
     "figH": {
      "is-frontback": "Who does the DBMS talk to?"
     }
    },
    {
     "h": "Linking databases to the Internet: the Semantic Web",
     "pts": [
      "<b>Semantic Web</b>: developing a <b>seamless integration of traditional databases with the Internet</b>.",
      "It provides <b>metadata with all Web content</b>, using a technology called the <b>Resource Description Framework (RDF)</b>.",
      "<b>Metadata</b> is data about data ‡. For a photo, the metadata can be who took it, when and where. With it, programs can understand what a page is about, not only show it ‡.",
      "The slide also gives a link titled <b>\"HTML 5 and the Semantic Web\"</b>. It is a link only, with no text to learn. HTML 5 is the version of the Web page language that has tags with a meaning, such as <code>&lt;article&gt;</code> and <code>&lt;nav&gt;</code> ‡."
     ]
    },
    {
     "h": "Data warehouse and data mart (Figure 5.22)",
     "pts": [
      "<b>Data warehouse</b>: a database that holds <b>business information from many sources in the enterprise</b>.",
      "The chapter summary adds the purpose: data warehouses are relational database management systems <b>specifically designed to support management decision making</b>.",
      "<b>Data mart</b>: a <b>subset of a data warehouse</b>. Example: only the sales part, for the sales department.",
      "<b>Figure 5.22, Elements of a Data Warehouse</b>. On the left are the three kinds of <b>sources</b>: relational databases, flat files, and spreadsheets. A big arrow takes their data to the steps below.",
      "The steps: (1) <b>data extraction process</b>: take the data out of the sources. (2) <b>Data cleanup process</b>: correct or delete bad data (see Lecture 8). (3) Store it in the <b>data warehouse</b>. (4) <b>Query and analysis tools</b> work on it. (5) <b>End-user access</b>: the user sees the result on a computer.",
      "Notice the order: <b>cleanup comes before storing</b> in the warehouse, and the user reaches the warehouse through the query and analysis tools.",
      "<b>How data enters the warehouse, ETL</b> (lecture notes book 2023/24): <b>extract</b> the raw data from many sources, <b>transform</b> it into a format that supports the analysis, <b>load</b> it into the data warehouse.<br><b>Data lake</b> (enterprise data hub): takes a \"<b>store everything</b>\" approach to big data and saves all the data in its <b>raw and unaltered form</b>."
     ],
     "formula": [
      "Relational databases",
      "Flat files",
      "Spreadsheets",
      "        |",
      "        v",
      "Data extraction process",
      "        |",
      "        v",
      "Data cleanup process",
      "        |",
      "        v",
      "DATA WAREHOUSE",
      "        |",
      "        v",
      "Query and analysis tools",
      "        |",
      "        v",
      "End-user access"
     ],
     "fig": [
      "is-warehouse"
     ],
     "figAt": {
      "is-warehouse": 4
     },
     "figH": {
      "is-warehouse": "Draw Figure 5.22 box by box"
     }
    },
    {
     "h": "Data mining",
     "pts": [
      "<b>Data mining</b>: an <b>information-analysis tool that involves the automated discovery of patterns and relationships in a data warehouse</b>. This is the sentence to write in the exam.",
      "The key word is <b>automated</b>: the tool finds the pattern itself. The user did not have to guess it first.",
      "The exam also describes it as: data in a data warehouse is analyzed to reveal <b>hidden patterns and trends</b> (Final 2024/2025).",
      "Do not mix the three terms: the <b>warehouse</b> is the big store, the <b>mart</b> is a part of it, and <b>mining</b> is the search for patterns inside it."
     ],
     "fig": [
      "is-mining"
     ],
     "figAt": {
      "is-mining": 1
     },
     "figH": {
      "is-mining": "Eight receipts: let the tool find the pattern"
     }
    },
    {
     "h": "Common data-mining applications (Table 5.8)",
     "pts": [
      "The table has <b>seven applications</b>. Learn each one with its key word: map, switch, respond, illegal, same time, group, over time.",
      "Common mix-up 1: <b>direct marketing</b> picks the people most likely to <b>respond to a campaign</b>; <b>market segmentation</b> only <b>groups</b> customers by who they are or what they prefer.",
      "Common mix-up 2: <b>customer churn</b> is about current customers who may <b>leave for a competitor</b>; <b>branding and positioning</b> is about where competitors stand in the market."
     ],
     "table": [
      [
       "Application",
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
      "is-dmapps"
     ],
     "figAt": {
      "is-dmapps": 0
     },
     "figH": {
      "is-dmapps": "Table 5.8: seven applications, seven pictures (ours)"
     }
    },
    {
     "h": "Predictive analysis",
     "pts": [
      "<b>Predictive analysis</b>: a <b>form of data mining</b> that combines <b>historical data</b> with <b>assumptions about future conditions</b> to <b>predict outcomes of events</b>.",
      "Used by <b>retailers</b> to upgrade <b>occasional customers into frequent purchasers</b>.",
      "Software can be used to analyze a company's <b>customer list and a year's worth of sales data</b> to find <b>new market segments</b>."
     ],
     "formula": [
      "historical data",
      "  + assumptions about future conditions",
      "  -> predicted outcomes of events"
     ],
     "fig": [
      "is-predict"
     ],
     "figAt": {
      "is-predict": 0
     },
     "figH": {
      "is-predict": "Same history, another assumption"
     }
    },
    {
     "h": "Business intelligence, competitive intelligence, counterintelligence, DLP",
     "pts": [
      "<b>Business intelligence (BI)</b>: involves gathering <b>enough of the right information</b>, in a <b>timely manner and usable form</b>, and <b>analyzing</b> it to have a <b>positive impact on business strategy, tactics, or operations</b>.",
      "<b>Competitive intelligence</b>: <b>limited to information about competitors</b> and the ways that knowledge affects strategy, tactics, and operations. So it is one part of BI ‡.",
      "<b>Counterintelligence</b>: the steps an organization takes to <b>protect information sought by \"hostile\" intelligence gatherers</b>. It is the opposite direction: others want our information and we protect it.",
      "<b>Data loss prevention (DLP)</b>: systems designed to <b>lock down data within an organization</b>. It is a powerful tool for counterintelligence, and a necessity in complying with government regulations that require companies to safeguard private customer data.",
      "From Sheet 1 (Chapter 1): BI, business analytics, OLAP, decision support systems and executive information systems all have the same goal, <b>deriving the most value out of the data available</b> (Midterm 2022/2023)."
     ],
     "table": [
      [
       "Term",
       "Direction",
       "Key words"
      ],
      [
       "Business intelligence",
       "Collect and analyze",
       "enough of the right information, timely, usable"
      ],
      [
       "Competitive intelligence",
       "Collect about others",
       "limited to competitors"
      ],
      [
       "Counterintelligence",
       "Protect ourselves",
       "\"hostile\" intelligence gatherers"
      ],
      [
       "DLP",
       "Protect ourselves",
       "systems that lock down data"
      ]
     ],
     "fig": [
      "is-intel"
     ],
     "figAt": {
      "is-intel": 3
     },
     "figH": {
      "is-intel": "Four terms: which way does the arrow go?"
     }
    },
    {
     "h": "Distributed and replicated databases (Figure 5.23)",
     "pts": [
      "<b>Distributed database</b>: a database in which the data may be <b>spread across several smaller databases connected via telecommunications devices</b>.",
      "It gives corporations <b>more flexibility</b> in how databases are organized and used.",
      "<b>Replicated database</b>: holds a <b>duplicate set of frequently used data</b>. A copy near the user means faster access, but the copies must be kept up to date ‡.",
      "<b>Figure 5.23, The Use of a Distributed Database</b>: a clothing manufacturer has computers at (1) corporate <b>headquarters</b>, (2) the <b>research and development</b> center, (3) the <b>warehouse</b>, and (4) a company-owned <b>retail store</b>. In the drawing, headquarters is in the middle with two-way arrows to the other three, and the user request goes to computer 1.",
      "The message of the figure: telecommunications systems link the computers, so users at <b>all locations can access the same distributed database, no matter where the data is actually stored</b>.",
      "Watch the word \"warehouse\": in Figure 5.23 it is a real building for goods. A <b>data warehouse</b> is a database."
     ],
     "table": [
      [
       "",
       "Distributed",
       "Replicated"
      ],
      [
       "What it holds",
       "Data spread across several smaller databases",
       "A duplicate set of frequently used data"
      ],
      [
       "Key word",
       "spread, connected",
       "duplicate, copy"
      ]
     ],
     "fig": [
      "is-distributed"
     ],
     "figAt": {
      "is-distributed": 4
     },
     "figH": {
      "is-distributed": "Figure 5.23: move the user, move the data"
     }
    },
    {
     "h": "OLAP, and OLAP versus data mining (Table 5.9)",
     "pts": [
      "<b>Online analytical processing (OLAP)</b>: software that allows users to <b>explore data from a number of different perspectives</b>.",
      "It provides <b>top-down, query-driven</b> data analysis.",
      "It requires <b>repetitive testing of user-originated theories</b>, and a great deal of <b>human ingenuity and interaction</b> with the database to find information.",
      "Example ‡: a sales manager thinks that sales fell because of one city. He looks at sales by city, then by month, then by product, until the theory is proved or dropped. That is OLAP. If a tool finds alone that two products are sold together, that is data mining.",
      "Table 5.9 compares the two. The <b>purpose is the same</b>: both support data analysis and decision making. The difference is in the <b>type of analysis</b> and the <b>skills required of the user</b>."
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
      "is-olap"
     ],
     "figAt": {
      "is-olap": 3
     },
     "figH": {
      "is-olap": "Be the sales manager: test the theory"
     }
    },
    {
     "h": "Other database systems, related topics and chapter summary",
     "pts": [
      "<b>Object-oriented database</b>: stores <b>both data and its processing instructions</b>. It uses an object-oriented database management system (<b>OODBMS</b>) to provide a user interface and connections to other programs.",
      "<b>Object-relational database management system (ORDBMS)</b>: provides the ability for <b>third parties to add new data types and operations</b> to the database.",
      "<b>Visual databases</b>: can be stored in some object-relational databases or special-purpose database systems.",
      "<b>Virtual database systems</b>: allow different databases to <b>work together as a unified database system</b>.",
      "<b>Spatial data technology</b>: using a database to store and access data <b>according to the locations it describes</b>.",
      "<b>Related data topics:</b> the slide gives only three links, NoSQL, Big Data and Hadoop. The lecture notes book (2023/24) explains them:<br>• <b>NoSQL database</b>: stores and retrieves data modelled by means <b>other than two-dimensional tables</b>; four types: key-value, document, graph, column<br>• <b>Big data</b>: data so enormous and complex that traditional tools cannot deal with it<br>• <b>Hadoop</b>: open-source framework that stores and processes extremely large data sets on many servers; its two parts are <b>MapReduce</b> (processing) and <b>HDFS</b> (file storage).<br>• <b>In-memory database</b>: keeps the entire database in RAM, for speed.",
      "<b>Chapter summary, ideas from Lecture 8</b>:<br>• <b>Data</b>: one of the most valuable resources that a firm possesses<br>• <b>Entity</b>: generalized class of objects for which data is collected, stored, and maintained<br>• <b>Traditional file-oriented applications</b>: often characterized by program-data dependence<br>• <b>Relational model</b>: places data in two-dimensional tables.",
      "<b>DBMS</b>: a group of programs used as an interface between a database and its users and other application programs. Its <b>four basic functions</b>: providing user views, creating and modifying the database, storing and retrieving data, manipulating data and generating reports.",
      "<b>Chapter summary, ideas from this lecture</b>: data warehouses support management decision making; data mining is the automated discovery of patterns and relationships in a data warehouse; business intelligence is the process of getting enough of the right information in a timely manner and usable form."
     ]
    }
   ],
   "cards": [
    [
     "DBA: whom does the DBA work with, and why?",
     "With users, to decide the content of the database. With programmers, to ensure that their programs comply with database management system standards and conventions."
    ],
    [
     "Data administrator",
     "Responsible for defining and implementing consistent principles for a variety of data issues."
    ],
    [
     "Database as a Service (DaaS)",
     "The database is stored on a service provider's servers and accessed by the client over a network, and database administration is provided by the service provider."
    ],
    [
     "Six characteristics to consider when selecting a DBMS",
     "Database size, database cost, concurrent users, performance, integration, vendor."
    ],
    [
     "Front-end versus back-end applications",
     "Front-end applications interact directly with people. Back-end applications interact with other programs or applications."
    ],
    [
     "Common manipulations of database applications",
     "Searching, filtering, synthesizing, and assimilating data contained in a database."
    ],
    [
     "Semantic Web",
     "Developing a seamless integration of traditional databases with the Internet. It provides metadata with all Web content using the Resource Description Framework (RDF)."
    ],
    [
     "Data warehouse",
     "A database that holds business information from many sources in the enterprise. It is designed to support management decision making."
    ],
    [
     "Data mart",
     "A subset of a data warehouse."
    ],
    [
     "Elements of a data warehouse (Figure 5.22), in order",
     "Sources (relational databases, flat files, spreadsheets) -> data extraction process -> data cleanup process -> data warehouse -> query and analysis tools -> end-user access."
    ],
    [
     "Data mining",
     "An information-analysis tool that involves the automated discovery of patterns and relationships in a data warehouse."
    ],
    [
     "Seven common data-mining applications (Table 5.8)",
     "Branding and positioning of products and services, customer churn, direct marketing, fraud detection, market basket analysis, market segmentation, trend analysis."
    ],
    [
     "Customer churn versus market basket analysis",
     "Customer churn: predict current customers who are likely to switch to a competitor. Market basket analysis: identify products and services most commonly purchased at the same time."
    ],
    [
     "Predictive analysis",
     "A form of data mining that combines historical data with assumptions about future conditions to predict outcomes of events."
    ],
    [
     "Business intelligence",
     "Gathering enough of the right information in a timely manner and usable form, and analyzing it to have a positive impact on business strategy, tactics, or operations."
    ],
    [
     "Competitive intelligence versus counterintelligence",
     "Competitive intelligence: limited to information about competitors and how that knowledge affects strategy, tactics, and operations. Counterintelligence: the steps an organization takes to protect information sought by \"hostile\" intelligence gatherers."
    ],
    [
     "Data loss prevention (DLP)",
     "Systems designed to lock down data within an organization. A powerful tool for counterintelligence and a necessity for complying with regulations that protect private customer data."
    ],
    [
     "Distributed database",
     "A database in which the data may be spread across several smaller databases connected via telecommunications devices."
    ],
    [
     "Replicated database",
     "A database that holds a duplicate set of frequently used data."
    ],
    [
     "OLAP (online analytical processing)",
     "Software that allows users to explore data from a number of different perspectives. It provides top-down, query-driven data analysis."
    ],
    [
     "OLAP versus data mining (Table 5.9)",
     "Same purpose: support data analysis and decision making. OLAP is top-down and query-driven, and the user must know the data and its business context very well. Data mining is bottom-up and discovery-driven, and the user must trust the tools to uncover valid and worthwhile hypotheses."
    ],
    [
     "Object-oriented database, ORDBMS, virtual and spatial",
     "Object-oriented database: stores both data and its processing instructions. ORDBMS: third parties can add new data types and operations. Virtual: different databases work together as a unified system. Spatial: store and access data according to the locations it describes."
    ]
   ],
   "qa": [
    [
     "What is database as a service (DaaS)? What are the advantages and disadvantages of using the DaaS approach?",
     "DaaS is a database system in which the database is stored on a service provider's servers and accessed by the client over a network (usually the Internet), and the database administration is provided by the service provider.\nThe lecture gives this definition only; the two lists are general facts ‡.\nAdvantages ‡: (1) no need to buy, install and maintain your own servers and DBMS; (2) lower hardware, software and staff cost; (3) the provider does the administration, updates and backups; (4) storage can grow or shrink with need; (5) access from any place that has a connection.\nDisadvantages ‡: (1) the data is on another company's servers, so its security and privacy depend on that company; (2) less control over the database; (3) no access when the connection or the provider fails; (4) you depend on one provider, and moving to another is hard.",
     "Sheet 4"
    ],
    [
     "Define OLAP.",
     "Online analytical processing (OLAP) is software that allows users to explore data from a number of different perspectives. It provides top-down, query-driven data analysis. It requires repetitive testing of user-originated theories, and a great deal of human ingenuity and interaction with the database to find information.",
     "Exam 2023/24"
    ],
    [
     "Define data mining.",
     "Data mining is an information-analysis tool that involves the automated discovery of patterns and relationships in a data warehouse. Example: market basket analysis, which identifies products most commonly purchased at the same time, such as nail polish and lipstick.",
     "Exam 2022/23"
    ],
    [
     "Compare OLAP and data mining.",
     "Purpose: the same for both. They support data analysis and decision making.\nType of analysis: OLAP is top-down, query-driven data analysis. Data mining is bottom-up, discovery-driven data analysis.\nSkills required of the user: with OLAP the user must be very knowledgeable of the data and its business context. With data mining the user must trust in data-mining tools to uncover valid and worthwhile hypotheses."
    ],
    [
     "What is a data warehouse? What is a data mart? Explain the elements of a data warehouse with a diagram.",
     "A data warehouse is a database that holds business information from many sources in the enterprise. A data mart is a subset of a data warehouse.\nElements (Figure 5.22): the sources are relational databases, flat files and spreadsheets. Their data goes through (1) the data extraction process, then (2) the data cleanup process, and is stored in (3) the data warehouse. Then (4) query and analysis tools work on it and give (5) end-user access.\nDiagram: sources -> data extraction -> data cleanup -> DATA WAREHOUSE -> query and analysis tools -> end user."
    ],
    [
     "What are the common applications of data mining? Describe each one.",
     "Seven applications (Table 5.8).\n(1) Branding and positioning of products and services: visualize the positions of competitors in a market, using data on dozens of key features condensed into a perceptual map of two or three dimensions.\n(2) Customer churn: predict current customers who are likely to switch to a competitor.\n(3) Direct marketing: identify prospects most likely to respond to a direct marketing campaign.\n(4) Fraud detection: highlight transactions most likely to be deceptive or illegal.\n(5) Market basket analysis: identify products and services most commonly purchased at the same time.\n(6) Market segmentation: group customers based on who they are or what they prefer.\n(7) Trend analysis: analyze how key variables vary over time."
    ],
    [
     "What is the difference between a distributed database and a replicated database? Give an example of using a distributed database.",
     "Distributed database: the data may be spread across several smaller databases connected via telecommunications devices. It gives corporations more flexibility in how databases are organized and used.\nReplicated database: holds a duplicate set of frequently used data.\nExample (Figure 5.23): a clothing manufacturer has computers at headquarters, in the research and development center, in the warehouse and in a company-owned retail store. Telecommunications systems link them, so users at all locations can access the same distributed database, no matter where the data is actually stored."
    ],
    [
     "Define business intelligence, competitive intelligence, counterintelligence and data loss prevention (DLP).",
     "Business intelligence: gathering enough of the right information in a timely manner and usable form, and analyzing it to have a positive impact on business strategy, tactics, or operations.\nCompetitive intelligence: limited to information about competitors and the ways that knowledge affects strategy, tactics, and operations.\nCounterintelligence: the steps an organization takes to protect information sought by \"hostile\" intelligence gatherers.\nDLP: systems designed to lock down data within an organization. It is a powerful tool for counterintelligence and a necessity in complying with government regulations that require companies to safeguard private customer data."
    ],
    [
     "What is the difference between a DBA and a data administrator? What characteristics should be considered when selecting a DBMS?",
     "The DBA works with users to decide the content of the database, and works with programmers as they build applications to ensure that their programs comply with DBMS standards and conventions. The data administrator is responsible for defining and implementing consistent principles for a variety of data issues.\nCharacteristics to consider: database size, database cost, concurrent users, performance, integration, and vendor."
    ]
   ],
   "quiz": [
    {
     "q": "With ---------------------, the database is stored on a service provider's servers and accessed by the service subscriber over the Internet, with the database administration handled by the service provider.",
     "o": [
      [
       "a distributed database",
       "A distributed database spreads data over several smaller databases of the company; it says nothing about a service provider doing the administration."
      ],
      [
       "database as a service (DaaS)",
       "Correct. Provider's servers, access over the Internet and administration by the provider are the three marks of DaaS."
      ],
      [
       "a data warehouse",
       "A data warehouse is defined by its content, business information from many sources, not by who hosts and administers it."
      ],
      [
       "a replicated database",
       "A replicated database is a duplicate set of frequently used data, which can be on the company's own servers."
      ]
     ],
     "a": 1,
     "src": "Sheet 4"
    },
    {
     "q": "Why does the DBA work with programmers while they build applications?",
     "o": [
      [
       "To decide together what content the database will hold",
       "Deciding the content of the database is what the DBA does with the users, not the reason for working with programmers."
      ],
      [
       "To define consistent principles for all the company's data issues",
       "Defining and implementing consistent principles for data issues is the job of the data administrator."
      ],
      [
       "To make sure their programs comply with DBMS standards",
       "Correct. The lecture says the DBA ensures that programs comply with DBMS standards and conventions."
      ],
      [
       "To find customers who may switch to a competitor",
       "Predicting customers who may switch is customer churn, an application of data mining and not a DBA task."
      ]
     ],
     "a": 2
    },
    {
     "q": "A bank finds that each department has its own rules for naming and protecting data. Who is responsible for defining and implementing consistent principles for such issues?",
     "o": [
      [
       "The data administrator",
       "Correct. Defining and implementing consistent principles for a variety of data issues is exactly this job."
      ],
      [
       "The database administrator (DBA)",
       "The DBA decides the content with users and checks that programs follow DBMS standards; general data principles belong to another job."
      ],
      [
       "The DBMS vendor",
       "The vendor sells and supports the DBMS software; it does not set the bank's internal data principles."
      ],
      [
       "The end user",
       "End users take part in deciding the content, but the lecture does not make them responsible for data principles."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which item is NOT one of the six characteristics to consider when selecting a DBMS?",
     "o": [
      [
       "Concurrent users",
       "This is in the list: the number of people who use the database at the same time matters when choosing."
      ],
      [
       "Integration",
       "This is in the list: the DBMS has to work with the company's other programs and databases."
      ],
      [
       "Vendor",
       "This is in the list: the company that sells and supports the DBMS is one of the six points."
      ],
      [
       "Web page design",
       "Correct. It is not in the list, which is size, cost, concurrent users, performance, integration and vendor."
      ]
     ],
     "a": 3
    },
    {
     "q": "At a shop, the cashier types each sale directly into a form made by the DBMS. Here the DBMS acts as a:",
     "o": [
      [
       "front-end application",
       "Correct. Front-end applications interact directly with people, and the cashier is using the form directly."
      ],
      [
       "back-end application",
       "A back-end application interacts with other programs or applications; here a person is using it directly."
      ],
      [
       "data mart",
       "A data mart is a subset of a data warehouse used for analysis, not a way of talking to people."
      ],
      [
       "virtual database system",
       "A virtual database system makes different databases work together as one; the question has a single database and a form."
      ]
     ],
     "a": 0
    },
    {
     "q": "The Semantic Web provides metadata with all Web content using a technology called:",
     "o": [
      [
       "Structured Query Language (SQL)",
       "SQL is the standard query language for relational databases; it does not describe Web content."
      ],
      [
       "Online Analytical Processing (OLAP)",
       "OLAP is software for exploring data from different perspectives, not a technology for Web metadata."
      ],
      [
       "Resource Description Framework (RDF)",
       "Correct. The lecture names RDF as the technology that provides metadata with all Web content."
      ],
      [
       "Data Loss Prevention (DLP)",
       "DLP systems lock down data within an organization; the Semantic Web is about describing and connecting content."
      ]
     ],
     "a": 2
    },
    {
     "q": "According to Figure 5.22, what happens to the data right after it is extracted from the sources?",
     "o": [
      [
       "It goes straight into the data warehouse",
       "This skips a step. In the figure, the cleanup process stands between extraction and the warehouse."
      ],
      [
       "It goes through the data cleanup process",
       "Correct. The order is extraction, cleanup, data warehouse, then query and analysis tools."
      ],
      [
       "It is opened by the query and analysis tools",
       "Query and analysis tools come after the data warehouse, so they never work on data that was only extracted."
      ],
      [
       "It is copied back to the spreadsheets",
       "Spreadsheets are one of the sources in the figure; data moves from them and not back to them."
      ]
     ],
     "a": 1
    },
    {
     "q": "A company has one large data warehouse. The marketing team gets only the marketing part of it as its own subset. This part is called a:",
     "o": [
      [
       "distributed database",
       "A distributed database is data spread over connected smaller databases, not a subset cut from a warehouse."
      ],
      [
       "flat file",
       "A flat file has records with no relationship to one another; in Figure 5.22 it is a source of the warehouse."
      ],
      [
       "spatial database",
       "A spatial database stores data according to the locations it describes, and no locations are used here."
      ],
      [
       "data mart",
       "Correct. A data mart is a subset of a data warehouse, here the part for one team."
      ]
     ],
     "a": 3
    },
    {
     "q": "A mobile phone company uses data mining to list the current customers who will probably move to another company. Which application is this?",
     "o": [
      [
       "Market segmentation",
       "Segmentation groups customers by who they are or what they prefer; it does not predict who will leave."
      ],
      [
       "Trend analysis",
       "Trend analysis studies how key variables such as sales vary over time, not which customers will switch."
      ],
      [
       "Customer churn",
       "Correct. Customer churn predicts current customers who are likely to switch to a competitor."
      ],
      [
       "Direct marketing",
       "Direct marketing finds prospects likely to respond to a campaign; the question is about customers leaving."
      ]
     ],
     "a": 2
    },
    {
     "q": "A supermarket studies its receipts and discovers that tea and biscuits are usually bought together. This is an example of:",
     "o": [
      [
       "market basket analysis",
       "Correct. It identifies products that are most commonly purchased at the same time."
      ],
      [
       "branding and positioning of products and services",
       "Branding and positioning draws a perceptual map of competitors in a market, not of items in one receipt."
      ],
      [
       "fraud detection in the supermarket's transactions",
       "Fraud detection highlights deceptive or illegal transactions; buying tea with biscuits is a normal purchase."
      ],
      [
       "counterintelligence against other supermarkets",
       "Counterintelligence protects our information from hostile gatherers; here we study our own sales."
      ]
     ],
     "a": 0
    },
    {
     "q": "Predictive analysis predicts outcomes of events by combining historical data with:",
     "o": [
      [
       "a duplicate set of frequently used data",
       "A duplicate set of frequently used data describes a replicated database, which predicts nothing."
      ],
      [
       "assumptions about future conditions",
       "Correct. Historical data plus assumptions about future conditions gives the predicted outcomes."
      ],
      [
       "metadata for all the content of the Web",
       "Metadata with all Web content is part of the Semantic Web, not the second input of predictive analysis."
      ],
      [
       "secret information taken from its competitors",
       "The definition does not mention competitors; information about them is competitive intelligence."
      ]
     ],
     "a": 1
    },
    {
     "q": "Competitive intelligence covers every kind of information that helps a business, not only information about competitors.",
     "o": [
      [
       "True",
       "This describes business intelligence. The lecture says competitive intelligence is limited to information about competitors."
      ],
      [
       "False",
       "Correct. Competitive intelligence is limited to information about competitors; the wider term is business intelligence."
      ]
     ],
     "a": 1
    },
    {
     "q": "A hospital must obey a law that protects patients' private data, so it installs systems that lock down data inside the hospital. What are these systems called?",
     "o": [
      [
       "Object-relational database management system (ORDBMS)",
       "An ORDBMS lets third parties add new data types and operations; it is not a system for locking data down."
      ],
      [
       "Business intelligence (BI)",
       "Business intelligence gathers and analyzes information to improve the business; it does not stop data from leaving."
      ],
      [
       "Online analytical processing (OLAP)",
       "OLAP lets users explore data from different perspectives, which is analysis and not protection."
      ],
      [
       "Data loss prevention (DLP)",
       "Correct. DLP locks down data within an organization and is needed to comply with such regulations."
      ]
     ],
     "a": 3
    },
    {
     "q": "In Figure 5.23, a user at headquarters asks for data that is stored on the computer of the retail store. What does the figure say?",
     "o": [
      [
       "He can access it, no matter where it is actually stored",
       "Correct. All locations use the same distributed database through telecommunications links."
      ],
      [
       "He must first travel to the store, because each computer works alone",
       "The computers are linked by telecommunications systems, so no computer in the figure works alone."
      ],
      [
       "He can access it only if the service provider agrees to it",
       "A service provider belongs to DaaS; the computers in the figure belong to the clothing manufacturer."
      ],
      [
       "He can see only the data stored at headquarters",
       "That would be separate databases; the point of the figure is one distributed database for all locations."
      ]
     ],
     "a": 0
    },
    {
     "q": "A manager thinks sales fell because of one product. He asks one query after another, by region, by month and by branch, to test his idea. Which tool fits this work?",
     "o": [
      [
       "Data mining",
       "Data mining is discovery-driven: the tool finds patterns itself, without starting from the manager's own theory."
      ],
      [
       "OLAP",
       "Correct. OLAP is query-driven and requires repetitive testing of user-originated theories, from different perspectives."
      ],
      [
       "Data cleanup",
       "Data cleanup detects and corrects or deletes bad records; it does not test ideas about sales."
      ],
      [
       "Semantic Web",
       "The Semantic Web integrates databases with the Internet using metadata; it is not a sales-analysis tool."
      ]
     ],
     "a": 1
    },
    {
     "q": "OLAP supports bottom-up, discovery-driven data analysis.",
     "o": [
      [
       "True",
       "The two rows are swapped here: bottom-up and discovery-driven describe data mining in Table 5.9."
      ],
      [
       "False",
       "Correct. OLAP supports top-down, query-driven analysis; the sentence describes data mining."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which system provides the ability for third parties to add new data types and operations to the database?",
     "o": [
      [
       "Replicated database",
       "A replicated database holds a duplicate set of frequently used data and says nothing about new data types."
      ],
      [
       "Data warehouse",
       "A data warehouse holds business information from many sources; adding data types by third parties is not its definition."
      ],
      [
       "ORDBMS",
       "Correct. This is the lecture's sentence for the object-relational database management system."
      ],
      [
       "Flat file database program",
       "A flat file is a simple program whose records have no relationship to one another, with no such ability."
      ]
     ],
     "a": 2
    },
    {
     "q": "Two merged companies want their different databases to work together as one unified database system. Which system does this?",
     "o": [
      [
       "Spatial data technology",
       "Spatial technology stores and accesses data according to locations; it does not unify different databases."
      ],
      [
       "Object-oriented database",
       "An object-oriented database stores data together with its processing instructions; joining several databases is another idea."
      ],
      [
       "Data mart",
       "A data mart is a subset of a data warehouse, so it is a smaller part and not a union of databases."
      ],
      [
       "Virtual database system",
       "Correct. Virtual database systems allow different databases to work together as a unified database system."
      ]
     ],
     "a": 3
    },
    {
     "q": "Fill the table with the correct term: <i>Data in data warehouse are analyzed to reveal hidden patterns and trends</i>",
     "o": [
      [
       "Multitasking",
       "Multitasking means more than one program running at the same time on a computer."
      ],
      [
       "parallel computing",
       "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different."
      ],
      [
       "utility program",
       "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression."
      ],
      [
       "SRAM",
       "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches."
      ],
      [
       "Reengineering",
       "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service."
      ],
      [
       "outsourcing",
       "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best."
      ],
      [
       "Virtual memory",
       "Virtual memory swaps parts of programs and data between memory and magnetic disks."
      ],
      [
       "Middleware",
       "Middleware provides messaging services so that different applications can communicate and exchange data."
      ],
      [
       "Data Mining",
       "Correct. Data mining is the automated discovery of patterns and relationships in a data warehouse (L9, Data Warehouses, Data Marts, and Data Mining). 'Hidden patterns and trends' is the clue."
      ],
      [
       "E-commerce",
       "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
      ]
     ],
     "a": 8,
     "src": "Exam 2024/25"
    }
   ]
  },
  {
   "n": 10,
   "title": "Chapter 6: Telecommunications and Networks",
   "notes": [
    {
     "h": "Communication and telecommunications (Figures 6.1 to 6.3)",
     "pts": [
      "<b>Communications</b>: any process that permits information to pass from a <b>sender</b> to one or more <b>receivers</b>.",
      "<b>Telecommunications</b> (Chapter 1): the <b>electronic transmission of signals for communications</b>.",
      "<b>Figure 6.1</b>: the message (data and information) is communicated via the <b>signal</b>. The <b>transmission medium</b> \"carries\" the signal from the sender to the receiver.",
      "<b>Figure 6.2</b> compares the two. In <b>human speech</b> the sender transmits a signal through the medium of the <b>air</b>. In <b>telecommunication</b> the sender transmits a signal through a <b>cable or other telecommunication medium</b>.",
      "<b>Figure 6.3, elements of a telecommunications system</b>, in order: (1) sending computer system and equipment, (2) signal, (3) telecommunications device, (4) medium, (5) telecommunications device at the other end, (6) receiving computer system and equipment.",
      "<b>Telecommunications devices</b> relay signals between computer systems and transmission media.",
      "<b>Components of a data communication system</b> (newer class slide, five parts): <b>message, sender, receiver, medium, protocol</b>. The <b>protocol</b> is drawn as a set of rules (Rule 1, Rule 2, ... Rule n) that both the sender and the receiver follow.<pre>  Protocol         Protocol\n  (rules)          (rules)\n    │                │\n  Sender ─ Message → Receiver\n  ═════════ Medium ═════════</pre>"
     ]
    },
    {
     "h": "Computer network fundamentals",
     "pts": [
      "<b>Computer network</b>: consists of <b>communications media, devices, and software</b> connecting <b>two or more</b> computer systems or devices.",
      "<b>Communications media</b>: any <b>material substance that carries an electronic signal</b> to support communications between a sending and a receiving device.",
      "<b>Network nodes</b>: the computers and devices on the network.",
      "What a network is for (the figure on the class slide): <b>facilitate communications, share hardware, share data and information, share software, transfer funds</b>.",
      "Why it matters (chapter principles): effective communication is <b>essential to organizational success</b>, and the effective use of telecommunications and networks can turn a company into an <b>agile, powerful, and creative organization</b>, giving it a <b>long-term competitive advantage</b>.",
      "The trend: more people are able to send and receive <b>all forms of information</b> over <b>greater distances</b> at a <b>faster rate</b>."
     ]
    },
    {
     "h": "Channel types: simplex, half-duplex, full-duplex",
     "pts": [
      "<b>Simplex channel</b>: data moves in <b>one direction only</b>. Class slide figure: a mainframe sends to a monitor.",
      "<b>Half-duplex channel</b>: data moves in <b>both directions, but not at the same time</b>. Figure: one direction at time 1, the other direction at time 2. Example: walkie-talkie ‡.",
      "<b>Full-duplex channel</b>: data moves in <b>both directions at the same time</b> (\"direction of data all the time\"). Example: a telephone call ‡."
     ],
     "table": [
      [
       "Channel",
       "Directions",
       "At the same time?",
       "Example"
      ],
      [
       "Simplex",
       "One",
       "No, only one direction exists",
       "Mainframe to monitor (slide)"
      ],
      [
       "Half-duplex",
       "Two",
       "No, they take turns",
       "Walkie-talkie ‡"
      ],
      [
       "Full-duplex",
       "Two",
       "Yes",
       "Telephone call ‡"
      ]
     ],
     "fig": [
      "is-channels"
     ],
     "figAt": {
      "is-channels": 2
     },
     "figH": {
      "is-channels": "Press send on both sides: who may talk?"
     }
    },
    {
     "h": "Bandwidth, narrowband, broadband, and Shannon's law",
     "pts": [
      "<b>Bandwidth</b> (class slide): the <b>amount of data that can travel over a communication channel</b>. It involves the transmission <b>speed or capacity</b> of the transmission media.",
      "<b>Bandwidth</b> (technical definition in the lecture): the <b>range of frequencies</b> that an electronic signal occupies on a given transmission medium. It is used colloquially to mean <b>data rate</b> (the capacity at which a network can transmit data).",
      "<b>Channel bandwidth</b>: the <b>rate at which data is exchanged</b>, usually measured in <b>bits per second (bps)</b>. The broader the bandwidth, the more information can be exchanged at one time.",
      "A channel can be <b>wired or wireless</b>, but each channel is different from the other in terms of bandwidth.",
      "The two types of bandwidth: <b>narrowband</b> and <b>broadband</b>. The slides name narrowband without defining it: it is a narrow frequency band with a low data rate, such as dial-up on a phone line ‡.",
      "<b>Broadband</b>: transmission sent over a <b>wide frequency band</b>; used colloquially to mean a <b>very high data transmission rate</b>. <b>Broadband communications</b>, in the context of Internet access: any <b>high-speed Internet access that is always on and faster than traditional dial-up access</b>.",
      "<b>Shannon's fundamental law of information theory</b>: the information carrying capacity of a channel is <b>directly proportional to its bandwidth</b>. The broader the bandwidth, the more information can be carried.",
      "<b>Why it is important</b> (exam question): it decides how much information the channel can carry at one time, and most organizations need <b>high bandwidth to accommodate the transaction volume and transmission speed</b> required to carry out their daily functions.",
      "Worked example ‡: a file of 5,600,000 bits on a 56 Kbps phone line (1 Kbps = 1,000 bps) needs 5,600,000 / 56,000 = <b>100 seconds</b>. On a T1 line (1.544 Mbps) it needs 5,600,000 / 1,544,000 = about <b>3.6 seconds</b>."
     ],
     "formula": [
      "time (seconds) = file size (bits) / bandwidth (bps)",
      "1 Kbps = 1,000 bps     1 Mbps = 1,000,000 bps"
     ],
     "fig": [
      "is-race"
     ],
     "figAt": {
      "is-race": 8
     },
     "figH": {
      "is-race": "One file on three lines: how long do you wait?"
     }
    },
    {
     "h": "Communications media 1: guided (wired)",
     "pts": [
      "Transmission media are divided into <b>two broad categories: guided and wireless</b>.",
      "<b>Guided (also called wired)</b>: communications signals are <b>guided along a solid medium</b>.",
      "<b>Wireless</b>: the communications signal is <b>broadcast over airwaves</b> as a form of <b>electromagnetic radiation</b>.",
      "The three guided types: <b>twisted-pair, coaxial cable, fiber-optic cable</b>.",
      "<b>Twisted-pair wire cable</b> (Figure 6.4): pairs of insulated copper wires inside one jacket; the figure shows one pair, red and green. The wires are twisted together to reduce interference; it is cheap and widely used for telephones and LANs ‡.",
      "<b>Coaxial cable</b> (Figure 6.5): an inner conductor wire, then insulation, then a metal shield, then an outer jacket. It carries more data than ordinary twisted-pair and is known from cable TV ‡.",
      "<b>Fiber-optic cable</b> (Figure 6.6): many very thin strands of glass or plastic that carry the signal as <b>light</b>. It has the highest bandwidth of the three, is not affected by electrical interference, and costs more ‡."
     ]
    },
    {
     "h": "Communications media 2: wireless, microwave, satellite, cellular",
     "pts": [
      "<b>Wireless communication</b>: the transfer of information between <b>two or more points that are not connected by an electrical conductor</b>.",
      "All wireless signals are sent within a range of frequencies of the <b>electromagnetic spectrum</b>, which represents the entire range of light that exists, <b>from long waves to gamma rays</b>.",
      "The signals used in wireless networks are broadcast in one of <b>three frequency ranges: microwave, radio, and infrared</b>.",
      "<b>Microwave</b> (Figure 6.7): a <b>line-of-sight</b> transmission. Dishes must be placed in relatively <b>high locations</b> such as atop mountains, towers, and tall buildings. The figure shows <b>relay stations</b>, with a line-of-sight path of <b>about 30 miles</b>.",
      "<b>Satellite</b> (Figure 6.8): communications satellites are <b>relay stations that receive signals from one earth station and rebroadcast them to another</b>. The satellite is <b>approximately 22,000 miles</b> above the earth.",
      "<b>Cellular</b> (Figure 6.9): the area is divided into <b>cells</b>. Steps of a call from a car phone: (1) the caller dials the number; (2) the signal goes from the car's antenna to the <b>low-powered cellular antenna in that cell</b>; (3) it goes to the regional cellular phone switching office, the <b>MTSO</b>; (4) it is switched to the <b>local telephone company switching station</b> nearest the call destination; (5) the call is automatically switched to the number dialed, without operator assistance.",
      "Slide slip: Figure 6.9 writes MTSO as \"mobile telephone subscriber office\". The standard name is <b>mobile telephone switching office</b> ‡."
     ],
     "fig": [
      "is-cell"
     ],
     "figAt": {
      "is-cell": 5
     },
     "figH": {
      "is-cell": "Figure 6.9: follow a call from a car phone"
     }
    },
    {
     "h": "Telecommunications devices: modem, multiplexer, front-end processor",
     "pts": [
      "The slide's list: <b>modems (analog, digital), special-purpose modems, multiplexers, front-end processors</b>.",
      "<b>Modem</b> (from \"modulator/demodulator\"): any of a class of electronic devices that <b>convert digital data signals into modulated analog signals</b> suitable for transmission over analog telecommunications circuits <b>and vice versa</b>.",
      "<b>How a modem works</b> (Figure 6.10): the sending modem <b>modulates</b> digital signals into analog signals, which can be carried over existing phone lines. The receiving modem <b>demodulates</b> them back into digital signals.<pre> PC ─digital─ Modem\n               │ analog\n               │ (phone line)\n PC ─digital─ Modem</pre>",
      "<b>Special-purpose modems</b> ‡: modems made for one kind of connection, such as cable modems, cellular modems, and fax modems.",
      "<b>Multiplexer</b>: a device that <b>encodes data from two or more data sources onto a single communication channel</b>. Figure 6.11: three computers feed a multiplexer, one communications link leaves it, then the front-end processor, then the host computer.<pre> PC ─┐\n PC ─┼ Multiplexer ─ FEP ─ Host\n PC ─┘        (one link)</pre>",
      "<b>Front-end processor (FEP)</b>, or <b>communications processor</b>: a <b>small-sized computer which interfaces to the host computer</b> a number of networks, or a number of peripheral devices such as terminals, disk units, printers, and tape units.",
      "<b>Its benefit</b> (Figure 6.12): it <b>takes the burden of communications management away from the main system processor</b>. The figure shows it handling incoming and outgoing jobs 1 to 4 for the main system."
     ],
     "fig": [
      "is-modem",
      "is-mux"
     ],
     "figAt": {
      "is-modem": 2,
      "is-mux": 6
     },
     "figH": {
      "is-modem": "Figure 6.10: from digital to analog and back",
      "is-mux": "Three computers, one link, and a helper for the host"
     }
    },
    {
     "h": "Carriers and services (Table 6.1) and ISDN",
     "pts": [
      "The slide's list: <b>common carriers, value-added carriers, switched and dedicated lines, private branch exchange (PBX), wide-area telecommunications service (WATS), phone and dialing services, digital subscriber line (DSL), T1 carrier</b>.",
      "The slide gives names only. Short meanings ‡: a <b>common carrier</b> is a telephone company that serves the public; a <b>value-added carrier</b> adds extra services over the lines and sells them for a fee.",
      "Also ‡: a <b>switched line</b> is set up for each call, a <b>dedicated line</b> is a constant connection between two points; a <b>PBX</b> is a private telephone switching system inside an organization; <b>WATS</b> is a billing plan for heavy users of long-distance calls.",
      "<b>DSL</b>: fast service that comes <b>over standard phone lines</b>. <b>T1</b>: a very fast line of 1.544 Mbps, typically used by <b>corporations and universities</b>.",
      "<b>ISDN and telecommunications convergence</b> (Figure 6.13, ISDN network switching): a <b>local switching center</b> sits in the middle and joins two kinds of access. <b>ISDN basic access</b> serves facsimile, telephone, and terminals. <b>ISDN primary access</b> goes through a <b>PBX</b> to a multimedia computer, slow-motion video, telephones, and facsimile.",
      "Services on the other side of the switching center in Figure 6.13: long-distance carriers, video services, voice services, express mail, information and database services, security services, utility meter reading, catalog shopping. The figure has no written definition: <b>ISDN</b> = Integrated Services Digital Network, digital service that carries voice, video, and data over phone lines; <b>convergence</b> = voice, video, and data sharing one network ‡.",
      "Reading Table 6.1: standard phone is the cheapest and slowest; T1 is the most expensive. Speeds and prices are the book's old figures (early 2000s) ‡, so learn the comparison, not the prices.",
      "Slide slip: the cable modem row says \"receive at up to 500 Kbps and send at speeds up to 1.544 Mbps\". The two are swapped: a cable modem <b>receives faster than it sends</b> ‡."
     ],
     "table": [
      [
       "Line/Service",
       "Speed",
       "Cost per month",
       "Advantages",
       "Disadvantages"
      ],
      [
       "Standard phone service",
       "56 Kbps",
       "$10–$40",
       "Low cost and broadly available",
       "Too slow for video and downloads of large files"
      ],
      [
       "ISDN",
       "64 Kbps–128 Kbps",
       "$50–$150",
       "Fast for video and other applications",
       "Higher costs and not available everywhere"
      ],
      [
       "DSL",
       "500 Kbps–1.544 Mbps",
       "$20–$120 in addition to standard phone service",
       "Fast, and the service comes over standard phone lines",
       "Slightly higher costs and not available everywhere"
      ],
      [
       "Cable modem",
       "Receive up to 1.544 Mbps, send up to 500 Kbps ‡ (the slide swaps them)",
       "$20–$120",
       "Fast and uses existing cable that comes into the home",
       "Slightly higher costs and not available everywhere"
      ],
      [
       "T1",
       "1.544 Mbps",
       "$600–$1,200",
       "Very fast broadband service, typically used by corporations and universities",
       "Very expensive, high installation fee, and users pay a monthly fee based on distance"
      ],
      [
       "Satellite",
       "300–800 Kbps downstream; 60–300 Kbps upstream",
       "$30–$120",
       "Can be used where cable and DSL are not available; data services can come bundled with TV service",
       "Installation fees can be several hundred dollars"
      ]
     ]
    },
    {
     "h": "Network topology: star, bus, mesh, ring, hierarchical, hybrid",
     "pts": [
      "<b>Network topology</b>: the <b>shape or structure of a network, including the arrangement of the communication links and hardware devices</b> on the network. The three most common in use today are the <b>star, bus, and mesh</b>.",
      "<b>Star network</b>: all network devices connect to one another through a <b>single central device called the hub node</b>. A failure in any link isolates <b>only the device connected to that link</b>. If the <b>hub fails, all devices on the entire network will be unable to communicate</b>. The 2025/26 final describes the central device as \"commonly a switch\": the answer is still the star.<pre> Star   PC    PC\n          \\  /\n    PC ── HUB ── PC\n          /  \\\n        PC    PC</pre>",
      "<b>Bus network</b>: all network devices are connected to a <b>common backbone</b> that serves as a shared communications medium. A device sends a <b>broadcast message</b>; all devices can \"see\" it, but <b>only the intended recipient actually accepts and processes it</b>. It is easy to install, but a fault or break in the bus cable <b>stops all transmission</b>.<pre> Bus   PC    PC    PC\n       │     │     │\n   ════╧══╤══╧══╤══╧═══ backbone\n          │     │\n          PC    PC</pre>",
      "<b>Mesh network</b>: uses <b>multiple access points</b> to link a series of devices that speak to each other to form a network connection <b>across a large area</b>. Communications are routed by allowing continuous connections and by <b>bypassing blocked paths by \"hopping\"</b> from node to node until a connection can be established.<pre> Mesh   PC ──── PC\n        │ \\   / │\n        │   ╳   │\n        │ /   \\ │\n        PC ──── PC</pre>",
      "Mesh networks are <b>very robust</b>: if one node fails, all the other nodes can still communicate, directly or through one or more <b>intermediate nodes</b>. The price: a <b>great amount of cabling</b> and many <b>I/O ports</b>.",
      "In a <b>fully connected mesh</b> every device has a link to every other device, so n devices need n(n − 1)/2 links ‡. The class figure has 5 devices: 5 × 4 / 2 = <b>10 links</b>.",
      "<b>Ring network</b>: the devices are connected in a closed circle, each with a repeater in the class figure. It is relatively <b>easy to install and reconfigure</b>. However, <b>unidirectional traffic</b> can be a disadvantage: a <b>break in the ring can disable the entire network</b>.<pre> Ring   PC ──→ PC\n        ↑      ↓\n        PC ←── PC</pre>",
      "<b>Hierarchical network</b>: devices arranged in <b>levels like a tree</b>. The lecture figure shows one computer on top, three below it, and one under each of the three.",
      "<b>Hybrid network</b>: a <b>combination of two or more topologies</b> ‡. The lecture figure looks like a star with an extra direct link between two of the outer computers.",
      "Two lists, do not mix them: the older lecture lists <b>five</b> (ring, bus, hierarchical, star, hybrid); the newer class slides name the <b>three most common</b> (star, bus, mesh). If the question says \"three common topologies in use today\", write star, bus, mesh."
     ],
     "table": [
      [
       "Topology",
       "Shape",
       "Good",
       "Weak point"
      ],
      [
       "Star",
       "All devices through one hub node",
       "A broken link affects only its own device",
       "If the hub fails, the whole network stops"
      ],
      [
       "Bus",
       "All devices on one common backbone",
       "Easy to install",
       "A break in the bus cable stops all transmission"
      ],
      [
       "Mesh",
       "Many paths between the nodes",
       "Very robust",
       "A lot of cabling and I/O ports"
      ],
      [
       "Ring",
       "Closed circle",
       "Easy to install and reconfigure",
       "A break can disable the entire network"
      ]
     ],
     "fig": [
      "is-topology"
     ],
     "figAt": {
      "is-topology": 6
     },
     "figH": {
      "is-topology": "Break the network: who can still communicate?"
     }
    },
    {
     "h": "Network types by distance: PAN, LAN, MAN, WAN",
     "pts": [
      "A network can be classified as personal area, local area, metropolitan, or wide area depending on the <b>physical distance between the nodes</b> on the network and the <b>communications and services it provides</b>.",
      "<b>1. Personal area network (PAN)</b>: a <b>wireless network that connects information technology devices close to one person</b>. With a PAN you can connect a laptop, digital camera, and portable printer <b>without cables</b>.",
      "<b>2. Local area network (LAN)</b>: a network that connects computer systems and devices <b>within a small area, such as an office, home, or several floors in a building</b>.",
      "<b>3. Metropolitan area network (MAN)</b>: a network that connects users and their computers in a geographical area that <b>spans a campus or city</b>.",
      "<b>4. Wide area network (WAN)</b>: a network that connects <b>large geographic regions</b>.",
      "The nested-ovals figure puts PAN inside LAN inside MAN inside WAN. It writes \"campus\" under LAN (up to 1 km), while the MAN definition says \"campus or city\": for a definition question, use the written definition.",
      "<b>Figure 6.15, a typical LAN in a bus topology</b>: all users within an office building connect to each other's devices for rapid communication. A user in research and development sends a document from her computer to be printed at a printer in the desktop publishing center.",
      "<b>Figure 6.16, a WAN</b>: the basic long-distance network used by organizations and individuals around the world. The connections between sites may be any combination of <b>satellites, microwave, or cabling</b>. When you make a <b>long-distance telephone call, you are using a WAN</b>.",
      "The older lecture lists: <b>LAN, WAN, international networks</b> (they link systems between countries ‡), and <b>home and small business networks</b>.",
      "<b>Figure 6.17, a home network</b>, in order: Internet service provider, drop wire or entrance cable, network interface device/router, hub, Category 5 copper wiring, RJ-45 jacks, computers."
     ],
     "table": [
      [
       "Type",
       "Distance on the figure",
       "Covers"
      ],
      [
       "PAN",
       "Square meter",
       "Around one person"
      ],
      [
       "LAN",
       "10 m, 100 m, 1 km",
       "Room, building, campus"
      ],
      [
       "MAN",
       "10 km",
       "City"
      ],
      [
       "WAN",
       "100 km, 1,000 km",
       "Country, continent"
      ]
     ],
     "fig": [
      "is-distance"
     ],
     "figAt": {
      "is-distance": 5
     },
     "figH": {
      "is-distance": "Move the distance: PAN, LAN, MAN or WAN?"
     }
    },
    {
     "h": "Processing strategies and network architecture: client/server and peer-to-peer",
     "pts": [
      "<b>Basic processing strategies</b>: <b>centralized, decentralized, distributed</b>. The slide gives the names only. Meanings ‡: <b>centralized</b> = all processing in one location; <b>decentralized</b> = separate devices at different locations that are not connected to each other; <b>distributed</b> = computers at different locations connected by a network that share the work.",
      "<b>Network architecture</b>: how <b>hardware, software, connectivity, communication protocols, and modes of transmission combine to form a network</b>. It is important because it plays an important role in <b>connectivity</b>.",
      "The <b>two categories</b> of network architecture: <b>peer-to-peer</b> and <b>client/server</b>.",
      "<b>Client/server</b>: multiple computer platforms, called <b>servers</b>, are <b>dedicated to special functions</b>: database management, data storage, printing, communications, network security, and program execution. <b>Each server is accessible by all computers on the network</b>.<pre> Client ──┐\n Client ──┼── Network ── Server\n Client ──┘</pre>",
      "Roles (Figure 6.20): the <b>server</b> distributes programs and data files to the clients as they request them. The <b>client</b> requests services from the servers, provides a user interface, and presents results to the user. Once data is moved to the client, it <b>may be processed on the client</b>.",
      "<b>Peer-to-peer (P2P)</b>: <b>each device in the network serves as both a client and a server</b>. The class figure draws five nodes linked directly to each other, with no separate server.<pre> Node 1 ───── Node 2\n   │   \\   /   │\n   │     ╳     │\n   │   /   \\   │\n Node 3 ───── Node 4\n (each one = client + server)</pre>",
      "Other ways to connect (older lecture): <b>terminal-to-host</b> (Figure 6.18): a \"dumb\" terminal connected to a host computer; the host does all the processing ‡.",
      "<b>File server</b> (Figure 6.19): the file server sends the user the <b>entire file</b> that contains the data requested. The downloaded data can then be analyzed, manipulated, formatted, and displayed by a program that runs on the <b>user's personal computer</b>. The slide's objectives ask for <b>three distributed processing alternatives</b>: they are terminal-to-host, file server and client/server ‡."
     ],
     "table": [
      [
       "",
       "Client/server",
       "Peer-to-peer"
      ],
      [
       "Roles",
       "Servers are dedicated to special functions; clients request services",
       "Every device is both a client and a server"
      ],
      [
       "Dedicated server?",
       "Yes",
       "No"
      ],
      [
       "Suits ‡",
       "Larger networks that need central control and security",
       "Small networks with few computers"
      ],
      [
       "Weak point ‡",
       "The server costs money, and its failure affects all clients",
       "Hard to manage and secure when it grows"
      ]
     ],
     "fig": [
      "is-architecture"
     ],
     "figAt": {
      "is-architecture": 7
     },
     "figH": {
      "is-architecture": "Four ways to connect: who does the work?"
     }
    },
    {
     "h": "Network software and protocols, and the seven OSI layers",
     "pts": [
      "<b>Network software</b>: <b>network operating systems (NOS)</b> and <b>network management software</b>. A NOS controls the computers and devices on a network and lets them communicate; network management software lets a manager monitor and protect the network from one place ‡.",
      "<b>Protocol</b>: the set of rules that the sender and the receiver follow.",
      "The slide's list of <b>network protocols</b>: Open Systems Interconnection (<b>OSI</b>) model, Transmission Control Protocol/Internet Protocol (<b>TCP/IP</b>), Systems Network Architecture (<b>SNA</b>), <b>Ethernet</b>, Asynchronous Transfer Mode (<b>ATM</b>), <b>Bluetooth</b>.",
      "Slide slip: the slide abbreviates Asynchronous Transfer Mode as \"(TM)\"; the correct abbreviation is <b>ATM</b> ‡. It is not the bank machine, which has the same letters.",
      "<b>Ethernet</b>: the <b>most widely installed local area network (LAN) technology</b> (lecture summary). TCP/IP is the protocol of the Internet, SNA is IBM's architecture, and Bluetooth is short-range wireless, as in a PAN ‡.",
      "<b>OSI model</b> (Figure 6.21): designed to permit communication among <b>different computers from different manufacturers using different operating systems</b>, as long as each conforms to the OSI model. It has <b>seven layers</b>.",
      "Layers from top to bottom: Application, Presentation, Session, Transport, Network, Data Link, Physical. Memory line for 7 to 1 ‡: \"<b>A</b>ll <b>P</b>eople <b>S</b>eem <b>T</b>o <b>N</b>eed <b>D</b>ata <b>P</b>rocessing\".",
      "The easy confusions: <b>Session</b> starts and ends the conversation, <b>Transport</b> matches fast and slow devices, <b>Data Link</b> makes the frame and detects errors, <b>Physical</b> only transmits."
     ],
     "table": [
      [
       "No.",
       "Layer",
       "What it does (text of Figure 6.21)"
      ],
      [
       "7",
       "Application",
       "Controls user input from the terminal and executes the user's application program in the host computer"
      ],
      [
       "6",
       "Presentation",
       "Formats the data so that it can be presented to the user or the host, e.g. the correct number of lines per screen and characters per line"
      ],
      [
       "5",
       "Session",
       "Initiates, maintains, and ends each session. A session is all the frames that make up a particular activity plus the signals that identify the beginning and end"
      ],
      [
       "4",
       "Transport",
       "Enables the user and host nodes to communicate with each other; synchronizes fast- and slow-speed devices and avoids overburdening a device with too much output"
      ],
      [
       "3",
       "Network",
       "Causes the physical layer to transfer the frames from node to node"
      ],
      [
       "2",
       "Data Link",
       "Formats the data into a record called a frame and performs error detection"
      ],
      [
       "1",
       "Physical",
       "Transmits the data from one node to another"
      ]
     ]
    },
    {
     "h": "Connecting networks: bridges, routers, gateways (Figure 6.22)",
     "pts": [
      "Figure 6.22 draws four machines, each with the seven OSI layers, and a box between each two machines. The box shows <b>the OSI layer at which the two sides are joined</b>.",
      "<b>Bridge</b> (between machines 1 and 2): joins at layer 2, <b>Data Link</b>. It connects two networks that use the same protocols ‡.",
      "<b>Router</b> (between machines 2 and 3): joins at layer 3, <b>Network</b>. It chooses the path that sends data on toward its destination ‡.",
      "<b>Gateway</b> (between machines 3 and 4): the figure draws the joining arrow at layer 4, <b>Transport</b>. It connects networks that use different protocols ‡.",
      "The caption: <b>a switch can perform the role of either a router or a gateway</b>. The boxes are labelled \"Switch or Router Box\" and \"Switch or Gateway Box\"."
     ],
     "table": [
      [
       "Device",
       "Joins at OSI layer",
       "Use ‡"
      ],
      [
       "Bridge",
       "2, Data Link",
       "Same protocols on both sides"
      ],
      [
       "Router (or switch)",
       "3, Network",
       "Chooses the path between networks"
      ],
      [
       "Gateway (or switch)",
       "4, Transport (the arrow in the figure)",
       "Different protocols on the two sides"
      ]
     ],
     "fig": [
      "is-joins"
     ],
     "figAt": {
      "is-joins": 3
     },
     "figH": {
      "is-joins": "Figure 6.22: at which layer are they joined?"
     }
    },
    {
     "h": "Telecommunications applications and chapter summary",
     "pts": [
      "The slide's five applications: <b>voice mail, electronic software distribution (ESD), telecommuting, videoconferencing, electronic data interchange (EDI)</b>.",
      "The slide gives names for the first three; meanings ‡: <b>voice mail</b> = users leave, receive, and store verbal messages; <b>ESD</b> = installing or updating software over the network instead of from disks; <b>telecommuting</b> = employees work away from the office using computers and networks.",
      "<b>Videoconferencing</b> (Figure 6.23): allows participants to conduct <b>long-distance meetings \"face to face\"</b> while <b>eliminating the need for costly travel</b>.",
      "<b>EDI</b> (Figure 6.24): the direct computer-to-computer exchange of business documents, such as orders and invoices ‡. Many organizations now <b>insist that their suppliers operate using EDI systems</b>.",
      "<b>Two approaches to EDI</b>: (a) a <b>direct</b> EDI link between vendor and customer; (b) the link is provided by a <b>third-party clearinghouse</b>, which provides <b>data conversion and other services</b> for the participants.",
      "<b>Public network services</b> (Figure 6.25): provide users with the <b>latest information required to remain competitive</b>. Example: Yahoo lets registered users obtain up-to-the-minute stock quotes.",
      "<b>Lecture summary</b>: communications pass information from a sender to one or more receivers; the media are twisted-pair, coaxial, and fiber-optic cable; modems convert digital to analog for transmission, then back to digital; Ethernet is the most widely installed LAN technology."
     ]
    },
    {
     "h": "Sheet 5, part 1: network software, Bluetooth, satellites, SDN",
     "pts": [
      "<b>Sheet 5 is the sheet of this chapter</b>: 19 review questions and 12 choices. Some of them ask about Internet topics that <b>no slide of the course explains</b>, so those answers carry the mark ‡. Questions 1 to 4 are answered in the sections above: network, topology, client/server, channel bandwidth.",
      "<b>Network operating system (NOS)</b> (sheet, choice 5): systems software that <b>controls the computer systems and devices on a network and allows them to communicate with one another</b>. For the network it does what an operating system does for one computer ‡. <b>Network-management software</b> is different: with it a manager watches the network from one place ‡.",
      "<b>Bluetooth</b>: a <b>short-range wireless</b> technology that connects devices close to each other, as in a PAN ‡. Example: wireless headphones with a phone, or a keyboard with a laptop ‡.",
      "<b>Satellite or terrestrial microwave?</b> A microwave link needs a <b>line of sight</b>, with a station about every 30 miles. A satellite is about 22,000 miles above the earth, so it covers a very wide area in one step, over seas, mountains and remote places where no towers can be built ‡.",
      "<b>Software-defined networking (SDN)</b> ‡: the network is <b>controlled from one central program</b> (a controller), instead of setting every device by hand. Advantages: new services are added faster, traffic is directed automatically, and fewer people and special devices are needed, so the cost falls."
     ]
    },
    {
     "h": "Sheet 5, part 2: the Internet, the Web and the cloud",
     "pts": [
      "<b>Internet backbone</b> ‡: the Internet's high-speed, long-distance communications links, most of them fiber-optic cables, run by large telecommunications companies.",
      "<b>Internet Protocol (IP)</b> (sheet, choice 6): the Internet transmits data in <b>packets</b> from one computer to another using this set of communications conventions. <b>IP address</b> (choice 7): every computer on the Internet has an assigned address for easy identification. Example ‡: 192.0.2.10.",
      "<b>Uniform Resource Locator (URL)</b> (choice 8): a <b>Web address that specifies the exact location of a Web page</b>, using letters and words that map to an IP address and the location on the host.",
      "<b>HTML, CSS, XML</b> (choice 9): a Web site can use <b>CSS</b> (cascading style sheets) to define the <b>design and layout</b> of its pages, <b>XML</b> (extensible markup language) to define the <b>content</b>, and <b>HTML</b> to <b>join the content with the design</b>.",
      "<b>Web services</b> ‡: standards and tools that let programs on different Web sites <b>communicate and exchange data</b> without a person in the middle. Example: a travel site asks the airlines' systems for their prices. <b>Enterprise 2.0</b> ‡: using social tools such as blogs, wikis and social networks <b>inside a company</b>, so that employees share knowledge and work together.",
      "<b>Internet censorship</b> ‡: the control or suppression of what people can publish or read on the Internet. It is a major issue in countries such as China, North Korea and Iran.",
      "<b>IoT</b> (questions 17, choices 11 and 12): physical things with sensors, processors, software and connectivity that exchange data (Lecture 1). Two problems in the sheet: sensor data can <b>lack time stamps</b> or have <b>missing data</b>, and <b>security</b> must be built in <b>from the start</b>.",
      "<b>Three approaches to deploying cloud computing</b>: (1) <b>public</b>: a provider owns and manages the resources, and tenants share them via the Internet (lecture notes book 2023/24); (2) <b>private</b> ‡: the cloud serves one organization only; (3) <b>hybrid</b> ‡: public and private together.",
      "<b>Autonomic computing</b> ‡: the ability of systems to <b>manage themselves</b> and adapt to changes: they configure, protect, repair and tune themselves. It helps the cloud, because a cloud has too many machines to manage by hand."
     ]
    }
   ],
   "cards": [
    [
     "Communications",
     "Any process that permits information to pass from a sender to one or more receivers."
    ],
    [
     "Five components of a data communication system",
     "Message, sender, receiver, medium, protocol."
    ],
    [
     "Computer network",
     "Communications media, devices, and software connecting two or more computer systems or devices."
    ],
    [
     "Communications media, and network nodes",
     "Media: any material substance that carries an electronic signal to support communications between a sending and a receiving device. Nodes: the computers and devices on the network."
    ],
    [
     "Simplex, half-duplex, full-duplex",
     "Simplex: one direction only. Half-duplex: both directions, but not at the same time. Full-duplex: both directions at the same time."
    ],
    [
     "Channel bandwidth",
     "The rate at which data is exchanged over a channel, usually measured in bits per second (bps). The broader the bandwidth, the more information can be exchanged at one time."
    ],
    [
     "Bandwidth, the technical definition",
     "The range of frequencies that an electronic signal occupies on a given transmission medium."
    ],
    [
     "Two types of bandwidth",
     "Narrowband and broadband. Broadband communications: high-speed Internet access that is always on and faster than traditional dial-up."
    ],
    [
     "Shannon's law",
     "The information carrying capacity of a channel is directly proportional to its bandwidth."
    ],
    [
     "Guided media versus wireless media",
     "Guided (wired): signals are guided along a solid medium (twisted-pair, coaxial, fiber-optic). Wireless: the signal is broadcast over airwaves as electromagnetic radiation (microwave, radio, infrared)."
    ],
    [
     "Modem",
     "From modulator/demodulator. Converts digital data signals into modulated analog signals for analog circuits, and vice versa."
    ],
    [
     "Multiplexer",
     "A device that encodes data from two or more data sources onto a single communication channel."
    ],
    [
     "Front-end processor (FEP)",
     "A small-sized computer that interfaces networks or peripheral devices to the host computer. It takes the burden of communications management away from the main system processor."
    ],
    [
     "Network topology",
     "The shape or structure of a network, including the arrangement of the communication links and hardware devices on the network."
    ],
    [
     "Star network",
     "All devices connect through a single central device called the hub node. A failed link isolates only its device; if the hub fails, no device can communicate."
    ],
    [
     "Bus network",
     "All devices are connected to a common backbone (shared medium). A message is broadcast; all devices see it, only the intended recipient accepts and processes it."
    ],
    [
     "Mesh network",
     "Multiple access points link devices that speak to each other across a large area. Messages hop from node to node around blocked paths. Very robust: if one node fails, the others can still communicate."
    ],
    [
     "PAN, LAN, MAN, WAN",
     "PAN: wireless, devices close to one person. LAN: small area such as an office, home, or several floors in a building. MAN: campus or city. WAN: large geographic regions."
    ],
    [
     "Network architecture and its two categories",
     "How hardware, software, connectivity, communication protocols, and modes of transmission combine to form a network. Categories: peer-to-peer and client/server."
    ],
    [
     "Client/server versus peer-to-peer",
     "Client/server: multiple platforms called servers are dedicated to special functions and are accessible by all computers on the network. Peer-to-peer: each device serves as both a client and a server."
    ],
    [
     "The seven OSI layers, top to bottom",
     "Application, Presentation, Session, Transport, Network, Data Link, Physical."
    ],
    [
     "Two approaches to EDI",
     "(a) Direct link between vendor and customer. (b) Link through a third-party clearinghouse that provides data conversion and other services."
    ],
    [
     "CSS, XML, HTML on a Web site",
     "CSS defines the design and layout, XML defines the content, HTML joins the content with the design."
    ],
    [
     "URL and IP address",
     "URL: a Web address in letters and words that gives the exact location of a Web page. IP address: the assigned address of a computer on the Internet."
    ],
    [
     "Network operating system (NOS)",
     "Systems software that controls the computer systems and devices on a network and allows them to communicate with one another."
    ],
    [
     "Three approaches to deploying cloud computing",
     "Public, private, hybrid."
    ]
   ],
   "qa": [
    [
     "Compare star, bus and mesh networks: how the devices are connected, and what happens when something fails.",
     "Star: all devices connect through a single central device, the hub node. If a link fails, only the device on that link is isolated; if the hub fails, all devices on the entire network are unable to communicate.\nBus: all devices are connected to a common backbone that serves as a shared medium. Messages are broadcast; all devices see them, only the intended recipient accepts and processes them. A break in the bus cable stops all transmission.\nMesh: multiple access points link devices across a large area, and messages hop from node to node around blocked paths. It is very robust: if one node fails, the others still communicate directly or through intermediate nodes. It needs a great amount of cabling and I/O ports.\nDraw one small diagram for each."
    ],
    [
     "How are networks classified by distance? Define each type and give its coverage.",
     "A network is classified by the physical distance between its nodes and the communications and services it provides.\n1. PAN (personal area network): a wireless network that connects IT devices close to one person, for example a laptop, digital camera and portable printer without cables.\n2. LAN (local area network): connects computer systems and devices within a small area, such as an office, home, or several floors in a building.\n3. MAN (metropolitan area network): connects users and their computers in an area that spans a campus or city.\n4. WAN (wide area network): connects large geographic regions, such as countries and continents."
    ],
    [
     "Define network architecture and compare client/server with peer-to-peer.",
     "Network architecture refers to how hardware, software, connectivity, communication protocols and modes of transmission combine to form a network. It is important because it plays an important role in connectivity.\nClient/server: multiple computer platforms called servers are dedicated to special functions such as database management, printing, communications and program execution. Each server is accessible by all computers on the network. The client requests services, provides the user interface and presents the results.\nPeer-to-peer: there is no dedicated server; each device in the network serves as both a client and a server.\nDraw both: clients connected through the network to a server, and nodes connected directly to each other."
    ],
    [
     "What is bandwidth? State Shannon's law and explain narrowband and broadband.",
     "Bandwidth is the amount of data that can travel over a communication channel; it involves the transmission speed or capacity of the media and is usually measured in bits per second (bps). Technically it is the range of frequencies that an electronic signal occupies on a given transmission medium.\nShannon's law: the information carrying capacity of a channel is directly proportional to its bandwidth; the broader the bandwidth, the more information can be carried.\nTypes: narrowband (a narrow frequency band with a low data rate, such as dial-up ‡) and broadband (a wide frequency band with a very high data rate; in Internet access, any high-speed access that is always on and faster than traditional dial-up)."
    ],
    [
     "What are the two broad categories of communications media? Give the types in each.",
     "1. Guided (also called wired): communications signals are guided along a solid medium. Types: twisted-pair, coaxial cable, fiber-optic cable.\n2. Wireless: the communications signal is broadcast over airwaves as a form of electromagnetic radiation, between points that are not connected by an electrical conductor. The signals are broadcast in one of three frequency ranges: microwave, radio, and infrared. Satellite and cellular transmission are examples of its use."
    ],
    [
     "What are simplex, half-duplex and full-duplex channels? Give an example of each.",
     "Simplex: data moves in one direction only, for example from a mainframe to a monitor.\nHalf-duplex: data moves in both directions, but not at the same time, for example a walkie-talkie ‡.\nFull-duplex: data moves in both directions at the same time, for example a telephone call ‡."
    ],
    [
     "Explain the role of the modem, the multiplexer and the front-end processor.",
     "Modem (modulator/demodulator): converts digital data signals into modulated analog signals suitable for analog telecommunications circuits, and vice versa.\nMultiplexer: encodes data from two or more data sources onto a single communication channel.\nFront-end processor (communications processor): a small-sized computer that interfaces networks or peripheral devices (terminals, disk units, printers, tape units) to the host computer. It takes the burden of communications management away from the main system processor."
    ],
    [
     "List the seven layers of the OSI model with the job of each. Why was it designed?",
     "It was designed to permit communication among different computers from different manufacturers using different operating systems, as long as each conforms to the model.\n7 Application: controls user input and executes the user's application program in the host.\n6 Presentation: formats the data so it can be presented to the user or the host.\n5 Session: initiates, maintains, and ends each session.\n4 Transport: lets user and host nodes communicate, synchronizes fast- and slow-speed devices.\n3 Network: causes the physical layer to transfer the frames from node to node.\n2 Data Link: formats the data into a frame and performs error detection.\n1 Physical: transmits the data from one node to another."
    ],
    [
     "List the telecommunications applications in the lecture and explain the two approaches to EDI.",
     "Applications: voice mail, electronic software distribution (ESD), telecommuting, videoconferencing, electronic data interchange (EDI).\nEDI approaches: (a) the connection is made directly between vendor and customer; (b) the link is provided by a third-party clearinghouse, which provides data conversion and other services for the participants."
    ],
    [
     "Define the term \"computer network.\"",
     "A computer network consists of the communications media, devices, and software connecting two or more computer systems or devices. It is used to communicate and to share hardware, software and data.",
     "Sheet 5"
    ],
    [
     "Identify the names of the three primary frequency ranges used for wireless communications.",
     "Microwave, radio, and infrared.",
     "Sheet 5"
    ],
    [
     "What is Bluetooth wireless communication? Give an example of the use of this technology.",
     "Bluetooth is a short-range wireless technology that connects devices close to each other, as in a personal area network (PAN) ‡. Example: wireless headphones connected to a phone, or a keyboard connected to a laptop.",
     "Sheet 5"
    ],
    [
     "What advantage does a communications satellite have over a terrestrial microwave system?",
     "A terrestrial microwave system needs a line of sight between stations, with a relay station about every 30 miles. A satellite is a relay station about 22,000 miles above the earth, so one satellite covers a very wide area and reaches seas, mountains and remote places where towers cannot be built ‡.",
     "Sheet 5"
    ],
    [
     "What role does a network operating system play?",
     "A network operating system (NOS) is systems software that controls the computer systems and devices on a network and allows them to communicate with one another. It does for the network what an operating system does for one computer ‡.",
     "Sheet 5"
    ],
    [
     "What is software-defined networking (SDN), and what advantages does it offer?",
     "SDN is an approach in which the network is controlled from a central program (a controller) instead of setting every device by hand ‡. Advantages ‡: (1) new services and changes are made faster; (2) traffic is directed automatically; (3) lower cost, because less manual work and fewer special devices are needed.",
     "Sheet 5"
    ],
    [
     "What is Internet censorship? Identify some countries in which this is a major issue.",
     "Internet censorship is the control or suppression of the publishing or accessing of information on the Internet ‡. Countries in which it is a major issue include China, North Korea and Iran ‡.",
     "Sheet 5"
    ],
    [
     "What comprises the Internet backbone?",
     "The Internet backbone is made of the high-speed, long-distance communications links of the Internet, most of them fiber-optic cables, run by large telecommunications companies ‡.",
     "Sheet 5"
    ],
    [
     "What is an IP address? What is a Uniform Resource Locator, and how is it used?",
     "An IP address is the address assigned to every computer on the Internet for easy identification, for example 192.0.2.10. A Uniform Resource Locator (URL) is a Web address that specifies the exact location of a Web page, using letters and words that map to an IP address and the location on the host. The user types it in the browser or clicks a link that contains it.",
     "Sheet 5"
    ],
    [
     "What is XML, and how is it used?",
     "XML (extensible markup language) is a markup language used to define the content of a Web page, that is, what the data means. Tags such as price or author can be created by the developer ‡. It is also used to exchange data between programs ‡.",
     "Sheet 5"
    ],
    [
     "What are CSS, and how are they used?",
     "CSS (cascading style sheets) define the design and layout of Web pages: fonts, colors, spacing. One style file can be used by many pages, so changing it changes the look of the whole site ‡.",
     "Sheet 5"
    ],
    [
     "What are Web services? Give an example of a Web service.",
     "Web services are standards and tools that let programs on different Web sites communicate and exchange data without a person in the middle ‡. Example ‡: a travel site that gets the prices from the systems of the airlines, or a shop site that uses a map service.",
     "Sheet 5"
    ],
    [
     "What is Enterprise 2.0 and how is it used?",
     "Enterprise 2.0 is the use of Web 2.0 technologies and social media, such as blogs, wikis and social networks, inside an organization ‡. It is used to improve communication and collaboration between employees, customers and partners, and to share knowledge ‡.",
     "Sheet 5"
    ],
    [
     "What is the Internet of Things (IoT), and how is it used?",
     "The IoT is a network of physical objects or things embedded with sensors, processors, software, and network connectivity, so that they can exchange data with the manufacturer, device operators, and other connected devices. Uses: machines that report a fault before they stop, homes with connected lights and thermostats, farms with soil sensors ‡.",
     "Sheet 5"
    ],
    [
     "What is cloud computing? Identify three approaches to deploying cloud computing.",
     "Cloud computing is the use of computing resources, including software and data storage, on the Internet rather than on local computers. Three approaches: (1) public cloud: a service provider owns and manages the resources, and many organizations (tenants) share them via the Internet; (2) private cloud: the cloud serves one organization only ‡; (3) hybrid cloud: a combination of public and private ‡.",
     "Sheet 5"
    ],
    [
     "What is autonomic computing, and how does it benefit cloud computing?",
     "Autonomic computing is the ability of IT systems to manage themselves and adapt to changes in the environment: they configure, protect, repair and tune themselves ‡. A cloud has a huge number of machines and changing demand, so self-management keeps it running with fewer people and fewer errors ‡.",
     "Sheet 5"
    ]
   ],
   "quiz": [
    {
     "q": "In a star network, one of the links breaks. What happens?",
     "o": [
      [
       "All transmission on the network stops",
       "This is what happens when a bus cable breaks, or when the hub of the star fails, not one link."
      ],
      [
       "Only the device on that link is isolated",
       "Correct. Each device has its own link to the hub node, so the other devices keep communicating."
      ],
      [
       "Messages hop to the device through other nodes",
       "Hopping around a blocked path is how a mesh network works; a star device has only one path."
      ],
      [
       "The hub node stops and must be replaced",
       "A broken link does not damage the hub; the hub continues to serve the other devices."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a bus network, device A sends a message to device C. Which statement is right?",
     "o": [
      [
       "Only device C can see the message on the backbone",
       "The message is broadcast on the shared medium, so every device sees it, not only C."
      ],
      [
       "The hub node reads the message and forwards it to C",
       "A central hub node belongs to the star topology; a bus has only the common backbone."
      ],
      [
       "Every device accepts and processes the message",
       "All devices see the message, but devices other than the recipient ignore it."
      ],
      [
       "Every device sees it, but only C accepts it",
       "Correct. It is a broadcast message and only the intended recipient accepts and processes it."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which network topology is described as <b>very robust</b>, because the other nodes can still communicate when one node fails?",
     "o": [
      [
       "Mesh",
       "Correct. The nodes reach each other directly or through one or more intermediate nodes."
      ],
      [
       "Star",
       "A star depends on one central point: if the hub node fails, the whole network stops."
      ],
      [
       "Bus",
       "A bus depends on one shared cable, and a break in it stops all transmission."
      ],
      [
       "Ring",
       "A break in the ring can disable the entire network, so it is not called robust."
      ]
     ],
     "a": 0
    },
    {
     "q": "Your laptop, digital camera and portable printer are connected without cables at your desk. This is a:",
     "o": [
      [
       "Local area network (LAN)",
       "A LAN connects systems in an office, home, or several floors, not only the devices close to one person."
      ],
      [
       "Metropolitan area network (MAN)",
       "A MAN spans a campus or a city, which is far larger than one desk."
      ],
      [
       "Personal area network (PAN)",
       "Correct. This is the slide's own example: a wireless network of IT devices close to one person."
      ],
      [
       "Wide area network (WAN)",
       "A WAN connects large geographic regions, such as countries, over long distances."
      ]
     ],
     "a": 2
    },
    {
     "q": "A university connects its users and computers across one whole city. By the slide definition, this network is a:",
     "o": [
      [
       "PAN",
       "A PAN covers only the devices close to one person, about a square meter in the figure."
      ],
      [
       "MAN",
       "Correct. A metropolitan area network spans a campus or city."
      ],
      [
       "LAN",
       "A LAN stays within a small area such as an office, home, or several floors in a building."
      ],
      [
       "WAN",
       "A WAN connects large geographic regions, such as countries and continents, not one city."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a peer-to-peer network, each device:",
     "o": [
      [
       "is a dumb terminal that depends on one host",
       "A dumb terminal with a host is the terminal-to-host connection of Figure 6.18."
      ],
      [
       "is a server dedicated to one special function",
       "Servers dedicated to special functions are the mark of client/server architecture."
      ],
      [
       "serves as both a client and a server",
       "Correct. There is no separate dedicated server; the devices serve each other."
      ],
      [
       "receives entire files from one file server",
       "Sending the entire file to the user's computer describes a file server connection (Figure 6.19)."
      ]
     ],
     "a": 2
    },
    {
     "q": "In client/server architecture, which job belongs to the <b>client</b>?",
     "o": [
      [
       "Requesting services and presenting results",
       "Correct. The client requests services, provides a user interface and presents results to the user."
      ],
      [
       "Distributing programs and data files on request",
       "This is the server's job: it distributes programs and files to clients as they request them."
      ],
      [
       "Being dedicated to database management for all",
       "A platform dedicated to a special function such as database management is a server."
      ],
      [
       "Converting digital signals to analog signals",
       "Converting between digital and analog signals is the job of a modem, not of a client."
      ]
     ],
     "a": 0
    },
    {
     "q": "Channel bandwidth is usually measured in:",
     "o": [
      [
       "bytes",
       "Bytes measure an amount of stored data, with no time in it; bandwidth is a rate."
      ],
      [
       "miles",
       "Miles measure distance, such as the 30 miles between microwave relay stations."
      ],
      [
       "instructions per second",
       "Millions of instructions per second (MIPS) measure processor speed, not a channel."
      ],
      [
       "bits per second",
       "Correct. Channel bandwidth is the rate at which data is exchanged, in bits per second (bps)."
      ]
     ],
     "a": 3
    },
    {
     "q": "Shannon's law says that the information carrying capacity of a channel is inversely proportional to its bandwidth.",
     "o": [
      [
       "True",
       "The relation is direct, not inverse: more bandwidth means more information can be carried."
      ],
      [
       "False",
       "Correct. Capacity is <b>directly</b> proportional to bandwidth: the broader, the more information."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of these is a <b>guided</b> transmission medium?",
     "o": [
      [
       "Infrared",
       "Infrared is one of the three wireless frequency ranges: microwave, radio, and infrared."
      ],
      [
       "Microwave",
       "Microwave is a line-of-sight wireless transmission between dishes, with no solid medium."
      ],
      [
       "Coaxial cable",
       "Correct. The signal is guided along a solid medium, the cable itself."
      ],
      [
       "Satellite",
       "A satellite receives signals and rebroadcasts them through the air, so it is wireless."
      ]
     ],
     "a": 2
    },
    {
     "q": "Two stations can both send, but one must wait while the other is sending. The channel is:",
     "o": [
      [
       "half-duplex",
       "Correct. Data moves in both directions, but not at the same time."
      ],
      [
       "full-duplex",
       "In full-duplex both stations send at the same time, so nobody waits."
      ],
      [
       "simplex",
       "In simplex only one direction exists, so the second station could never send."
      ],
      [
       "broadband",
       "Broadband describes a very high data rate, not the directions in which data moves."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which device encodes data from two or more data sources onto a <b>single</b> communication channel?",
     "o": [
      [
       "Modem",
       "A modem converts signals between digital and analog; it does not combine several sources."
      ],
      [
       "Multiplexer",
       "Correct. In Figure 6.11 three computers share one communications link through it."
      ],
      [
       "Front-end processor",
       "The front-end processor manages communications for the host; it is a small computer."
      ],
      [
       "Router",
       "A router joins networks at the Network layer and chooses the path for the data."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which OSI layer formats the data into a <b>frame</b> and performs error detection?",
     "o": [
      [
       "Physical",
       "The Physical layer only transmits the data from one node to another."
      ],
      [
       "Session",
       "The Session layer initiates, maintains, and ends each session."
      ],
      [
       "Presentation",
       "The Presentation layer formats data for display to the user or host, not into frames."
      ],
      [
       "Data Link",
       "Correct. This is the text of layer 2 in Figure 6.21."
      ]
     ],
     "a": 3
    },
    {
     "q": "Ethernet is the most widely installed local area network (LAN) technology.",
     "o": [
      [
       "True",
       "Correct. This is the last point of the lecture summary, word for word."
      ],
      [
       "False",
       "The lecture summary states exactly this about Ethernet, so the sentence is not false."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement matches <b>broadband communications</b> in the context of Internet access?",
     "o": [
      [
       "Access through a dial-up call over a phone line",
       "Traditional dial-up is what broadband is faster than; dial-up is narrowband."
      ],
      [
       "High-speed access that is always on",
       "Correct. It is any high-speed Internet access that is always on and faster than traditional dial-up."
      ],
      [
       "Any connection that uses no cables at all",
       "That is wireless; broadband can be wired, for example DSL over standard phone lines."
      ],
      [
       "A message that all devices on a bus can see",
       "That is a broadcast message; the words look alike but the meaning is different."
      ]
     ],
     "a": 1
    },
    {
     "q": "What does network <b>topology</b> describe?",
     "o": [
      [
       "The rules that the sender and receiver follow",
       "A set of communication rules is a protocol, not a topology."
      ],
      [
       "The rate at which data is exchanged in the network",
       "The rate at which data is exchanged is the channel bandwidth."
      ],
      [
       "The programs that manage the devices on a network",
       "Programs that manage network devices are network software, such as a network operating system."
      ],
      [
       "The shape of the network and arrangement of its links",
       "Correct. Topology is the shape or structure, including the arrangement of links and hardware devices."
      ]
     ],
     "a": 3
    },
    {
     "q": "Communications media can be divided into two broad categories.",
     "o": [
      [
       "infrared and microwave",
       "Infrared and microwave are both frequency ranges of wireless communication, so guided media are missing."
      ],
      [
       "fiber optic and cable",
       "Fiber optic and cable are both guided media, so the wireless category is missing."
      ],
      [
       "packet switching and circuit switching",
       "These are ways of moving data through a network, not kinds of media ‡."
      ],
      [
       "guided and wireless",
       "Correct. Guided signals travel along a solid medium; wireless signals are broadcast over airwaves."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 · Sheet 5"
    },
    {
     "q": "____ refers to the rate at which data can be exchanged and is measured in bits per second.",
     "o": [
      [
       "Communications frequency",
       "Frequency is measured in hertz: the number of cycles of a signal in a second, not the bits exchanged."
      ],
      [
       "Channel bandwidth",
       "Correct. This is the definition of channel bandwidth, usually measured in bits per second (bps)."
      ],
      [
       "Communications wavelength",
       "Wavelength is a distance, the length of one cycle of the signal, so its unit is not bps ‡."
      ],
      [
       "Broadband",
       "Broadband is a type of access with a very high data rate; it is not the name of the rate itself."
      ]
     ],
     "a": 1,
     "src": "Sheet 5"
    },
    {
     "q": "____ indicates how the communications links and hardware devices of the network are arranged.",
     "o": [
      [
       "Communications protocol",
       "A protocol is the set of rules that the sender and the receiver follow, not the arrangement of links."
      ],
      [
       "Transmission media",
       "Media are the materials that carry the signal, such as cables or airwaves, not the shape of the network."
      ],
      [
       "Network topology",
       "Correct. Topology is the shape of a network, including the arrangement of the links and hardware devices."
      ],
      [
       "None of the above",
       "One of the choices is right: arrangement of links and devices is the definition of topology."
      ]
     ],
     "a": 2,
     "src": "Sheet 5"
    },
    {
     "q": "True or false: Twisted-pair wire, cable, coaxial cable, and fiber optic cable are all examples of guided communications media.",
     "o": [
      [
       "True",
       "Correct. In all of them the signal travels along a solid medium, which is the meaning of guided."
      ],
      [
       "False",
       "None of the examples is wireless; microwave, radio and infrared would make the sentence false."
      ]
     ],
     "a": 0,
     "src": "Sheet 5"
    },
    {
     "q": "Systems software that controls the computer systems and devices on a network and allows them to communicate with one another is called:",
     "o": [
      [
       "network operating system",
       "Correct. The key words are \"controls the devices on a network\" and \"allows them to communicate\"."
      ],
      [
       "mobile device management software",
       "This software manages and secures the phones and tablets of the employees of a company, not the whole network ‡."
      ],
      [
       "network-management software",
       "It lets a manager monitor the network and find its problems; it is not the software that runs the devices ‡."
      ],
      [
       "software-defined networking",
       "SDN is an approach to controlling a network from a central program; it is not the systems software itself ‡."
      ]
     ],
     "a": 0,
     "src": "Sheet 5"
    },
    {
     "q": "The Internet transmits data in packets from one computer to another using a set of communications conventions called the:",
     "o": [
      [
       "Uniform Resource Locator",
       "A URL is the address of a Web page; it says where the page is, not how data is transmitted."
      ],
      [
       "Extensible Markup Language",
       "XML defines the content of a page; it is a language for data, not a set of transmission rules."
      ],
      [
       "Internet Protocol (IP)",
       "Correct. A protocol is a set of conventions, and IP is the one that moves packets on the Internet."
      ],
      [
       "network operating system",
       "A NOS is software that controls the devices on a network, not a set of communications conventions."
      ]
     ],
     "a": 2,
     "src": "Sheet 5"
    },
    {
     "q": "True or false: Every computer on the Internet has an assigned IP address for easy identification.",
     "o": [
      [
       "True",
       "Correct. The IP address identifies the computer, so packets can reach the right destination."
      ],
      [
       "False",
       "Without an address the packets could not be delivered to the computer, so each one has an address."
      ]
     ],
     "a": 0,
     "src": "Sheet 5"
    },
    {
     "q": "A ____ is a Web address that specifies the exact location of a Web page using letters and words that map to an IP address and the location on the host.",
     "o": [
      [
       "Universal Resource Locator",
       "Only the first word is wrong: the U in URL stands for Uniform, not Universal."
      ],
      [
       "Uniform Reference Locator",
       "Only the middle word is wrong: the R in URL stands for Resource, not Reference."
      ],
      [
       "Universal Web address",
       "This is not a standard term; the definition in the sentence belongs to the URL."
      ],
      [
       "Uniform Resource Locator",
       "Correct. URL = Uniform Resource Locator, the exact address of a page on the Web."
      ]
     ],
     "a": 3,
     "src": "Sheet 5"
    },
    {
     "q": "True or false: Many Web sites use CSS to define the design and layout of Web pages, and XML to define the content, and HTML to join the content with the design.",
     "o": [
      [
       "True",
       "Correct. CSS is for the look, XML is for the content, and HTML joins the two in the page."
      ],
      [
       "False",
       "The three roles in the sentence are in their right places; swapping CSS and XML would make it false."
      ]
     ],
     "a": 0,
     "src": "Sheet 5"
    },
    {
     "q": "A(n) ____ is an internal corporate network built using Internet and World Wide Web standards and products.",
     "o": [
      [
       "extranet",
       "An extranet also uses Web technologies, but it opens some resources to selected outsiders."
      ],
      [
       "intranet",
       "Correct. \"Internal\" is the key word: the intranet is for the people inside the organization."
      ],
      [
       "Internet",
       "The Internet is the public network of the whole world, not one internal corporate network."
      ],
      [
       "metropolitan area network",
       "A MAN is defined by its distance, a campus or city, not by the use of Web standards."
      ]
     ],
     "a": 1,
     "src": "Sheet 5"
    },
    {
     "q": "There can be many issues with simply receiving and recognizing usable sensor data, resulting in sensor data lacking time stamps indicating when the reading occurred or in ____ data.",
     "o": [
      [
       "encrypted",
       "Encryption protects the data on purpose; it is not a fault in receiving the readings."
      ],
      [
       "redundant",
       "Redundant data means repeated data; the sentence speaks about readings that are not received."
      ],
      [
       "alphanumeric",
       "Alphanumeric is a normal type of data, made of numbers and letters, not a problem."
      ],
      [
       "missing",
       "Correct. When a reading is not received or not recognized, there is a gap: the data is missing."
      ]
     ],
     "a": 3,
     "src": "Sheet 5"
    },
    {
     "q": "One of the first things developers of IoT applications should focus on is building in ____ from the start.",
     "o": [
      [
       "redundancy and backup",
       "Copies of the data are useful, but the sheet stresses protection, since every connected thing can be attacked ‡."
      ],
      [
       "cost controls",
       "Cost is watched in every project; it is not what has to be built into the devices first ‡."
      ],
      [
       "security",
       "Correct. Each connected device is a possible way in for an attacker, so protection cannot be added last ‡."
      ],
      [
       "disaster recovery",
       "Recovery comes after something goes wrong; protection has to be designed in before that ‡."
      ]
     ],
     "a": 2,
     "src": "Sheet 5"
    },
    {
     "q": "Which topology connects all devices to a central device, commonly a switch?",
     "o": [
      [
       "bus",
       "In a bus all devices share one common backbone cable; there is no central device."
      ],
      [
       "ring",
       "In a ring each device connects to the next one in a closed circle, with no center."
      ],
      [
       "star",
       "Correct. In a star network all network devices connect to one another through a single central device, called the hub node (L10, Network Topology)."
      ],
      [
       "mesh",
       "In a mesh the devices are linked to each other by many paths, not through one device."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which of the following best describes a LAN?",
     "o": [
      [
       "A network spanning multiple countries",
       "Connecting large geographic regions or countries is a WAN (wide area network)."
      ],
      [
       "A network that connects devices within a limited area like a building",
       "Correct. A local area network connects computer systems and devices within a small area, such as an office, home, or several floors in a building (L10, Network Types)."
      ],
      [
       "A personal short-range network between wearable devices",
       "A short-range network close to one person is a PAN (personal area network)."
      ],
      [
       "A satellite-based network",
       "Satellite is a transmission medium used mostly for long distances (WAN); it does not define a LAN."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    }
   ]
  },
  {
   "n": 11,
   "title": "Lab 1: Word, PowerPoint and Excel",
   "notes": [
    {
     "h": "What Labs 1 to 4 are, and Microsoft Word",
     "pts": [
      "<b>Be honest about the marks:</b> not one of the past papers we have (midterms and finals) asks anything from the labs. The labs carry their own <b>10 lab marks</b> out of 100 (attendance 5, midterm 20, lab 10, assignment 5, final 60). So learn this lecture <b>with your hands on the keyboard</b>, and give your written revision time to the chapters.",
      "This lecture covers Lab 1 (Word), Lab 2 (PowerPoint), Lab 3 (Excel) and Lab 4 (Excel formulas). All of them use Microsoft Office 2010 in the text; many screenshots are from newer or older versions, so a button can look a little different on your computer.",
      "<b>Word processing</b> is the use of computer software to enter and edit text. You can easily create and edit documents such as letters, reports, and newsletters with pictures and graphics.",
      "<b>Microsoft Word</b> allows you to create and edit personal and business documents, such as letters, reports, invoices, emails and books.",
      "By default, documents saved in Word 2010 are saved with the <b>.docx</b> extension.",
      "<b>Word can be used for these purposes:</b> (1) to create business documents having various graphics including pictures, charts, and diagrams; (2) to store and reuse readymade content and formatted elements such as cover pages and sidebars; (3) to create letters and letterheads for personal and business purpose; (4) to design different documents such as resumes or invitation cards; (5) to create a range of correspondence from a simple office memo to legal copies and reference documents.",
      "<b>Starting Word (Windows, Office 2010):</b> (1) click the <b>Start</b> button on the taskbar; (2) click <b>All Programs</b> on the Start menu; (3) click the Microsoft Office folder; (4) click Microsoft Office Word 2010.",
      "<b>The start screen:</b> recently opened files are listed on the <b>left</b>, click one to open it. If the file is not listed, click <b>Open Other Documents</b>. <b>Templates</b> (preformatted documents) are listed on the <b>right</b>."
     ]
    },
    {
     "h": "Parts of the Word window",
     "pts": [
      "The <b>Ribbon</b> provides access to all functions. Its <b>tabs</b> (Home, Insert, Design, Layout, References, ...) run along the top.",
      "The <b>File</b> tab provides a menu of basic functions: Save, New, Print. The <b>scroll bar</b> is on the right; the status bar, the view buttons and the zoom are along the bottom.",
      "The <b>zoom slider</b> changes only how big the page looks on the screen. It does not change the font size or the printed page ‡.",
      "Sometimes the Ribbon cannot display all available options. Then you need to access <b>drop down menus</b> and <b>dialog boxes</b> (the small arrow in the corner of a group opens its dialog box ‡).",
      "<b>To display the rulers:</b> click the <b>View</b> tab, then tick the <b>Ruler</b> checkbox. You get one ruler across the top and one down the left side."
     ],
     "table": [
      [
       "Element",
       "Function"
      ],
      [
       "Ribbon",
       "Contains commands for working with the document, organized by tabs."
      ],
      [
       "Quick Access Toolbar",
       "Contains buttons (icons) for common commands (the slide shows Save, Undo, Redo)."
      ],
      [
       "Insertion point",
       "Shows where text will appear when you begin typing."
      ],
      [
       "Status bar",
       "Displays information about the current document and process."
      ],
      [
       "View buttons",
       "Allows you to change views quickly."
      ],
      [
       "Zoom slider",
       "Allows you to increase or decrease the size of the document on-screen."
      ]
     ],
     "fig": [
      "is-lab-window"
     ],
     "figAt": {
      "is-lab-window": 1
     },
     "figH": {
      "is-lab-window": "The Word window: tap any part"
     }
    },
    {
     "h": "Document views in Word",
     "pts": [
      "A view changes how you <b>see</b> the document, not what is in it. Pictures that disappear in Draft view are still in the file ‡.",
      "<b>How to remember them:</b> paper = Print Layout, reading without the Ribbon = Full Screen Reading, browser = Web Layout, headings and structure = Outline, text only = Draft."
     ],
     "table": [
      [
       "View",
       "Description"
      ],
      [
       "Print Layout",
       "Shows how a document will look when it is printed"
      ],
      [
       "Full Screen Reading",
       "Shows text on the screen in a format that is easy to read and hides the Ribbon"
      ],
      [
       "Web Layout",
       "Simulates the way a document will look when it is viewed as a Web page; text and graphics appear the way they would in a Web browser"
      ],
      [
       "Outline",
       "Displays headings and text in outline form so you can see the structure of your document and reorganize easily"
      ],
      [
       "Draft",
       "Displays only the text of a document without showing the arrangement of the text; if your document includes any pictures, they would not appear"
      ]
     ],
     "fig": [
      "is-lab-views"
     ],
     "figAt": {
      "is-lab-views": 1
     },
     "figH": {
      "is-lab-views": "One document in five views"
     }
    },
    {
     "h": "New document, saving and printing in Word",
     "pts": [
      "<b>New document:</b> click the <b>File</b> tab, then click <b>New</b> to display the templates. You can search the web for more templates by entering descriptive text and clicking the magnifying glass icon.",
      "When creating a new document, <b>Word makes a lot of assumptions</b>: font type and size, one inch margins, and multiple line spacing. These can all be controlled from the Ribbon.",
      "<b>Save, be careful where you put it!</b> The default is to save to the computer you are working at. In the lab, you will leave and it will be erased, because there is a <b>nightly refresh</b> on lab machines.",
      "<b>Steps to save:</b> (1) click File then <b>Save As</b>; (2) specify a location (in the labs: your flash drive); (3) specify a meaningful name; (4) if needed choose another format: the document can also be saved as <b>pdf, txt, rtf, html</b>; (5) click Save; (6) go out to your flash drive and verify the document is there.",
      "<b>Printing:</b> click File then <b>Print</b>. Always check the <b>print preview</b> before you print: it will save you a lot of paper.",
      "<b>Printing options:</b> multiple copies; the printer (in the lab you must specify it); specific pages, for example <code>1,4,6-9</code>; change to landscape; change paper size (legal, envelope); multiple pages per sheet.",
      "<b>Worked example:</b> <code>1,4,6-9</code> prints pages 1, 4, 6, 7, 8 and 9 = <b>6 pages</b>. The comma separates items, and the dash means a range with both ends included."
     ]
    },
    {
     "h": "Formatting in Word: margins, spacing, alignment, tabs",
     "pts": [
      "<b>Margins:</b> change to the <b>Layout</b> ribbon (called Page Layout in Word 2010 ‡) and click the <b>Margins</b> arrow to show the drop down menu. Select predefined margins (table) or define your own with <b>Custom Margins</b>.",
      "It is best to specify margins <b>first</b>. The slide says they can be specified for the entire document, a paragraph, or selected text. In the <b>Page Setup</b> dialog (Layout, Margins button, Custom Margins) the <b>Apply to</b> list offers: whole document, this point forward, or selected text (one paragraph alone is moved in or out with indents, not margins ‡).",
      "<b>Paragraph dialog box</b> (screenshot): choose the spacing Before and After the paragraph (the example uses 0 pt and 6 pt) and the <b>Line spacing</b> (the example uses 1.5 lines), then click OK.",
      "<b>Alignment:</b> text can be <b>left aligned (default)</b>, <b>right aligned</b>, <b>centered</b> or <b>justified</b> (spread to both edges ‡). Easiest way: select the text and, on the <b>Home</b> ribbon, click the <b>Paragraph</b> group's buttons.",
      "<b>Tabs</b> are good for aligning columnar info. Types: left, right, center. <b>Default: a left tab every half inch.</b>",
      "<b>Creating tabs (before entering text):</b> (1) select the tab type from the tab alignment selector, at the left end of the ruler; (2) click on the ruler where you want it.",
      "<b>Slide example:</b> One, Two, Three are typed under a left tab, a center tab and a right tab. Under the left tab the words start at the same place, under the center tab they are centered on it, and under the right tab they end at the same place."
     ],
     "table": [
      [
       "Predefined margins",
       "Top and bottom",
       "Left and right"
      ],
      [
       "Normal",
       "1\"",
       "1\""
      ],
      [
       "Narrow",
       "0.5\"",
       "0.5\""
      ],
      [
       "Moderate",
       "1\"",
       "0.75\""
      ],
      [
       "Wide",
       "1\"",
       "2\""
      ],
      [
       "Mirrored",
       "1\"",
       "Inside 1.25\", outside 1\""
      ],
      [
       "Office 2003 Default",
       "1\"",
       "1.25\""
      ]
     ],
     "fig": [
      "is-lab-margins"
     ],
     "figAt": {
      "is-lab-margins": 1
     },
     "figH": {
      "is-lab-margins": "The six predefined margins, to scale"
     }
    },
    {
     "h": "Keyboard shortcuts for moving the insertion point",
     "pts": [
      "<b>The pattern:</b> Ctrl makes the jump bigger. An arrow moves one character, Ctrl + arrow moves one word. Home and End work on the <b>line</b>, Ctrl + Home and Ctrl + End work on the <b>whole document</b>."
     ],
     "table": [
      [
       "Press",
       "To move the insertion point"
      ],
      [
       "Right arrow",
       "Right one character"
      ],
      [
       "Left arrow",
       "Left one character"
      ],
      [
       "Down arrow",
       "To the next line"
      ],
      [
       "Up arrow",
       "To the previous line"
      ],
      [
       "End",
       "To the end of the line"
      ],
      [
       "Home",
       "To the beginning of the line"
      ],
      [
       "Page Down",
       "To the next page"
      ],
      [
       "Page Up",
       "To the previous page"
      ],
      [
       "Ctrl + right arrow",
       "To the beginning of the next word"
      ],
      [
       "Ctrl + left arrow",
       "To the beginning of the previous word"
      ],
      [
       "Ctrl + End",
       "To the end of the document"
      ],
      [
       "Ctrl + Home",
       "To the beginning of the document"
      ]
     ],
     "fig": [
      "is-lab-keys"
     ],
     "figAt": {
      "is-lab-keys": 0
     },
     "figH": {
      "is-lab-keys": "Press the keys, move the insertion point"
     }
    },
    {
     "h": "PowerPoint: start, save, add slides, insert objects",
     "pts": [
      "<b>PowerPoint</b> is a closed source commercial presentation program developed by Microsoft. It is a <b>presentation program</b> that allows you to create dynamic slide presentations, which can include animation, narration, images, videos, and much more.",
      "<b>The Ribbon</b> is the strip of buttons across the top of the main window. Users can access anything the program has to offer through the Ribbon.",
      "<b>New presentation:</b> File then New, shortcut <b>Ctrl + N</b>. <b>Open</b> an existing one: File then Open, shortcut <b>Ctrl + O</b>.",
      "<b>Saving:</b> File then Save As. Shortcut: press <b>F12</b> to save the file with a new name.",
      "<b>Add a slide:</b> go to the <b>Home</b> ribbon and select the <b>New Slide</b> button, or select the slide pane (the thumbnails on the left) and press <b>Enter</b>.",
      "<b>Resize a picture:</b> click on the picture to surround it with a blue box, then drag the <b>corner dot</b> away from the center to make it larger, or toward the center to make it smaller.",
      "<b>Format fonts:</b> go to the <b>Home</b> ribbon and change the font size and style of the text.",
      "<b>Remember for the table:</b> everything you add to a slide (picture, clip art, header, link, table, chart) is on the <b>Insert</b> ribbon. In the screenshot of the table tool the chosen size is 3x5: 3 columns and 5 rows."
     ],
     "table": [
      [
       "To insert",
       "Steps"
      ],
      [
       "Picture from a file",
       "Insert ribbon, Picture; locate the image file in its folder; select Insert in the dialog box"
      ],
      [
       "Clip Art",
       "Insert ribbon, Clip Art; enter search terms in the Clip Art search pane on the right; select the image"
      ],
      [
       "Header and Footer",
       "Insert, Header and Footer; this dialog box allows you to add a date and time on the slide"
      ],
      [
       "Hyperlink",
       "Insert ribbon, Links, Hyperlink; copy and paste the link from the website into the link box (labelled Address in the screenshot)"
      ],
      [
       "Table",
       "Insert ribbon, Table; move the mouse over the table illustration to select the size"
      ],
      [
       "Chart",
       "Insert ribbon, Chart button; choose from Area, Bar, Line, Pie and several other chart options"
      ]
     ]
    },
    {
     "h": "PowerPoint: themes, transitions, order, preview, printing",
     "pts": [
      "<b>Slide theme:</b> go to the <b>Design</b> ribbon and select a design theme from the Themes toolbar.",
      "<b>Slide transitions:</b> go to the <b>Transitions</b> ribbon and select the desired transition (None, Cut, Fade, Push, Wipe, Split, ...). A transition is the effect when moving from one slide to the next; an animation moves things inside a slide ‡.",
      "<b>Rearrange slides:</b> click on the slide thumbnail in the left column, then drag and drop it at the desired location.",
      "<b>Move consecutive slides at one time:</b> click and hold the <b>Shift</b> key as you select the slides, then drag and drop them.",
      "<b>Preview a presentation:</b> go to the <b>Slide Show</b> ribbon and select the point to begin from: <b>From Beginning</b> or <b>From Current Slide</b>. The shortcut key is <b>F5</b> (it starts from the beginning; Shift + F5 starts from the current slide ‡).",
      "<b>Slides vs. Outline:</b> the default view is <b>Slides</b>. The second option is <b>Outline</b> view, to show the slide show as outline notes.",
      "<b>Print handouts:</b> select File then Print. You can change the printer and select the number of copies. You can also select to print <b>handouts</b> of the slideshow (several slides on one page; the screenshot shows 4 slides on a page)."
     ]
    },
    {
     "h": "Excel: the workspace, worksheets, entering data",
     "pts": [
      "Spreadsheets are displayed in a <b>grid layout</b>. <b>Column headings are letters</b> and <b>rows are numbers</b>. To highlight an entire column, click on its letter.",
      "The exact numbers are <b>1,048,576 rows</b> and <b>16,384 columns</b> (that is 2<sup>20</sup> rows and 2<sup>14</sup> columns ‡).",
      "<b>A cell</b> is a letter combined with a number: column B with row 5 gives cell <b>B5</b>. The letter always comes first.",
      "<b>Managing worksheets:</b> insert, move, rename, delete. By default the worksheets are named <b>Sheet1, Sheet2 and Sheet3</b> (Excel 2010; newer versions start with one sheet ‡). To rename: (1) right click on the sheet tab of Sheet1; (2) choose <b>Rename</b>.",
      "<b>Entering text and numbers:</b> in A1 type the word Numbers and hit <b>Enter</b>; the active cell moves <b>down</b> one, to A2. Type 3 and hit Enter again, and so on. The picture ends with Numbers, 3, 6, 9 in A1 to A4 and the active cell at A5.",
      "<b>Data types:</b> text and numbers. <b>Apply a number format</b> to distinguish between different types of numbers, like currency, percentages, or dates: (1) select the cells; (2) click the <b>Home</b> tab, then click the arrow in the <b>General</b> box; (3) pick a number format.",
      "A number format changes only how the value <b>looks</b>: 80% is stored as 0.8 ‡.",
      "<b>AutoFill</b> (slide example My Chocolate Addiction): type Monday in B3. When you see the AutoFill cursor (a black cross at the bottom right corner of the cell), hold down the left mouse button, drag to H3, then let go. Excel completes the days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
      "The same slide names <b>auto complete</b> (Excel offers to finish a word you already typed in that column ‡) and <b>auto correct</b> (it fixes common typing mistakes ‡)."
     ]
    },
    {
     "h": "Excel: formatting, fitting, insert and delete, sort, conditional formatting",
     "pts": [
      "The slide on formatting also shows the buttons <b>Top Align</b> and <b>Align Text Left</b> in the same Alignment group. Merging keeps only the upper left cell's content ‡.",
      "<b>Deleting a cell or a range of cells:</b> the Delete dialog box asks what to do: <b>Shift cells left, Shift cells up, Entire row, or Entire column</b>.",
      "<b>Deleting rows or columns:</b> other rows or columns automatically shift <b>up</b> or to the <b>left</b>.",
      "<b>Sort</b> puts the rows in order (the dialog has Sort by a column, Sort On values, Order A to Z, and the box My data has headers). <b>Filter</b> shows only the rows that match and hides the others ‡.",
      "<b>Conditional formatting</b> changes a cell's look when its value meets a rule. The lab uses: Colour Scales, More Rules; Clear Rules, From Entire Sheet (removes the rules); and Format only cells that contain.",
      "<b>Lab example, colour the values less than 50:</b> New Formatting Rule, Format only cells that contain, Cell Value, less than, 50; click the <b>Format</b> button; open the <b>Fill</b> tab and choose a colour; OK.",
      "<b>Careful:</b> the slide's text says less than 50, but its picture uses between 0 and 50. They are not the same: <b>between includes both ends</b>, so 50 is coloured by the picture's rule and not by the text's rule, and a negative number is coloured only by less than 50 ‡."
     ],
     "table": [
      [
       "Task",
       "Where"
      ],
      [
       "Center a number",
       "Home, Alignment group"
      ],
      [
       "Font color",
       "Home, Font group"
      ],
      [
       "Merge cells",
       "Home, Alignment, Merge and Center"
      ],
      [
       "Rotate text",
       "Home, Alignment, Orientation, then the rotation option"
      ],
      [
       "Long text on several lines in one cell",
       "Home, Alignment, Wrap Text"
      ],
      [
       "Justify",
       "Alignment tab, drop-down box under Horizontal, Justify"
      ],
      [
       "Column width to fit",
       "Home, Cells group, Format, Cell Size, AutoFit Column Width"
      ],
      [
       "Row height to fit",
       "Select the rows; Home, Cells, Format, Cell Size, AutoFit Row Height"
      ],
      [
       "Insert rows",
       "Home, Cells, Insert, Insert Sheet Rows"
      ],
      [
       "Delete",
       "Home, Cells, Delete: Delete Cells or Delete Sheet Rows"
      ],
      [
       "Sort, Filter",
       "Data tab, Sort &amp; Filter panel"
      ],
      [
       "Conditional formatting",
       "Home, Styles group"
      ]
     ],
     "fig": [
      "is-lab-condfmt"
     ],
     "figAt": {
      "is-lab-condfmt": 6
     },
     "figH": {
      "is-lab-condfmt": "Less than 50, or between 0 and 50?"
     }
    },
    {
     "h": "Excel formulas",
     "pts": [
      "<b>Types of data in a cell:</b> (1) <b>Label</b>: anything that is just text, with no numerical value (Name, Wage, Days). (2) <b>Constant</b>: any number (5, 3.75, -7.4). (3) <b>Formula</b>: a math equation used to calculate (<code>=5+3</code>, <code>=8*5+3</code>).",
      "<b>Formulas</b> are math equations that calculate a value to be displayed. You must have an <b>equals sign (=) as the first character</b> in a cell that contains a formula: it tells Excel that the contents of the cell is a formula.",
      "<b>Without the = sign</b> the formula will not calculate anything. It will simply display the text: typing <code>5+3</code> shows 5+3, typing <code>=5+3</code> shows <b>8</b>, and <code>=8*5+3</code> shows <b>43</b>.",
      "<b>Explicit values and cell references:</b> only cell references <code>=a1*b1</code>; only literal values <code>=100/27</code> (about 3.7037); both <code>=a1/100</code> (with A1 = 5 it gives 0.05). Capital or small letters make no difference ‡.",
      "<b>Why use references?</b> When the number in A1 changes, every formula that refers to A1 recalculates by itself ‡.",
      "<b>Order of operations</b> ‡: brackets first, then * and /, then + and -. So <code>=2+3*4</code> gives <b>14</b>, and <code>=(2+3)*4</code> gives <b>20</b>. With A1 = 12 and B1 = 4: <code>=A1+B1/2</code> gives 14, <code>=(A1+B1)/2</code> gives 8."
     ],
     "table": [
      [
       "Operation",
       "Symbol",
       "Formula",
       "Answer when A1 = 5 and B1 = 5"
      ],
      [
       "Multiply",
       "*",
       "=A1*B1",
       "25"
      ],
      [
       "Divide",
       "/",
       "=A1/B1",
       "1"
      ],
      [
       "Add",
       "+",
       "=A1+B1",
       "10"
      ],
      [
       "Subtract",
       "-",
       "=A1-B1",
       "0"
      ]
     ],
     "fig": [
      "is-lab-formula"
     ],
     "figAt": {
      "is-lab-formula": 5
     },
     "figH": {
      "is-lab-formula": "Type it in a cell: what does Excel show?"
     }
    },
    {
     "h": "Relative and absolute references",
     "pts": [
      "By default, all cell references are <b>relative references</b>. When copied across multiple cells, they change based on the relative position of rows and columns.",
      "<b>Lecture example:</b> if you copy <code>=A1+B1</code> from row 1 to row 2, the formula becomes <code>=A2+B2</code>. Relative references are convenient whenever you need to <b>repeat the same calculation</b> across multiple rows or columns.",
      "<b>Absolute references</b> do not change when copied or filled. Use one to keep referring to the <b>same cell</b>. It is marked by the <b>dollar sign ($)</b>.",
      "<b>Read the $ like this:</b> it locks what comes right <b>after</b> it. In <code>A$2</code> it is before the 2, so the row is locked. In <code>$A2</code> it is before the A, so the column is locked.",
      "<b>Worked example (ours):</b> prices in B2 = 200, B3 = 350, B4 = 80, tax rate 14% in E1. In C2 type <code>=B2*$E$1</code> and copy down. C2 = 200 x 0.14 = <b>28</b>; C3 becomes <code>=B3*$E$1</code> = 350 x 0.14 = <b>49</b>; C4 becomes <code>=B4*$E$1</code> = 80 x 0.14 = <b>11.2</b>.",
      "<b>The usual mistake:</b> typing <code>=B2*E1</code> without $. Copied to C3 it becomes <code>=B3*E2</code>; E2 is empty, so the answer is <b>0</b>.",
      "<b>Mixed example (ours):</b> copy <code>=A$1+$B1</code> from C1 to D3 (one column right, two rows down). A$1: the column moves to B, the row stays 1. $B1: the column stays B, the row becomes 3. Result: <code>=B$1+$B3</code>."
     ],
     "table": [
      [
       "Written",
       "What happens when copied"
      ],
      [
       "A2",
       "The column and the row can both change (relative)"
      ],
      [
       "$A$2",
       "The column and the row do not change when copied"
      ],
      [
       "A$2",
       "The row does not change when copied"
      ],
      [
       "$A2",
       "The column does not change when copied"
      ]
     ],
     "fig": [
      "is-lab-copy",
      "is-lab-tax"
     ],
     "figAt": {
      "is-lab-copy": 3,
      "is-lab-tax": 5
     },
     "figH": {
      "is-lab-copy": "Copy one formula over nine cells",
      "is-lab-tax": "The tax example, with and without $"
     }
    },
    {
     "h": "Excel functions: SUM, AVERAGE, COUNT, MAX, MIN",
     "pts": [
      "A <b>formula</b> is an expression which calculates the value of a cell. <b>Functions</b> are predefined formulas and are already available in Excel. Most often used: SUM, AVERAGE, COUNT, MAX, MIN.",
      "<b>A1:A8</b> is a range: all the cells from A1 to A8. The numbers in the table are the ones in the lab's AVERAGE screenshot: 9 + 7 + 6 + 7 + 8 + 4 + 3 + 9 = 53, and 53 / 8 = <b>6.625</b>.",
      "<b>Entering a function, way 1:</b> next to the formula bar there is an <b>fx</b> button (the lab calls it the Formula Wizard). Click it and the <b>Insert Function</b> dialogue box appears. Choose the function (AVERAGE), click OK, then in <b>Function Arguments</b> type the range A1:A8 in Number1. The box shows the result before you click OK.",
      "<b>Way 2, the Ribbon:</b> click the cell for the answer, click the <b>Formulas</b> menu, and find the <b>Function Library</b> panel, where functions are split into categories. The easiest way for Average is the down arrow on <b>AutoSum</b>: Sum, Average, Count Numbers, Max, Min.",
      "The slide's text puts the average of A1 to A8 in cell <b>B9</b>, but its pictures show cell <b>A9</b>. Both work, because the range is typed inside the function ‡.",
      "<b>MAX and MIN</b> return the maximum and minimum number from an array or table.",
      "<b>Text and empty cells</b> ‡: SUM, AVERAGE and COUNT skip them. If A1:A4 holds 10, absent, 20, 30 then COUNT gives <b>3</b>, SUM gives <b>60</b> and AVERAGE gives 60 / 3 = <b>20</b>, not 15."
     ],
     "table": [
      [
       "Function",
       "What it returns",
       "Result for A1:A8 = 9, 7, 6, 7, 8, 4, 3, 9"
      ],
      [
       "=SUM(A1:A8)",
       "The total",
       "53"
      ],
      [
       "=AVERAGE(A1:A8)",
       "The arithmetic mean",
       "6.625"
      ],
      [
       "=COUNT(A1:A8)",
       "How many cells contain numbers",
       "8"
      ],
      [
       "=MAX(A1:A8)",
       "The maximum number",
       "9"
      ],
      [
       "=MIN(A1:A8)",
       "The minimum number",
       "3"
      ]
     ],
     "fig": [
      "is-lab-functions"
     ],
     "figAt": {
      "is-lab-functions": 1
     },
     "figH": {
      "is-lab-functions": "Five functions on the lab's eight numbers"
     }
    },
    {
     "h": "TRUE, FALSE and the IF function",
     "pts": [
      "<b>Boolean logic</b> allows us to understand if a statement is true or false. Type a logical expression into a cell as a formula and Excel will return either <b>TRUE</b> or <b>FALSE</b>.",
      "<code>=A1=B1</code>: if the cells contain the same value the result is TRUE, if they contain different values it is FALSE. The first = starts the formula, the second = is the comparison.",
      "<b>The IF function</b> allows you to make logical comparisons between a value and what you expect: <b>IF(Something is True, then do something, otherwise do something else)</b>. It can have two results: the first if your comparison is True, the second if it is False.",
      "<b>Practice 1, the bonus:</b> if the value in the % Change column is bigger than 0, the salesperson gets a bonus. Type <code>=L2&gt;0</code>, push Enter, TRUE or FALSE appears; copy the formula down the column. With our numbers 5%, 0%, -3%, 12% the results are <b>TRUE, FALSE, FALSE, TRUE</b>.",
      "<b>Practice 2, pass or fail:</b> if the actual score is bigger than 60, the student passed. (1) click into <b>E2</b>; (2) choose the IF function from the function wizard; (3) Logical test: <code>B2&gt;60</code>; (4) Value if true = Pass, Value if false = Fail; (5) copy the formula down the column.",
      "Typed by hand, the same formula is <code>=IF(B2&gt;60,\"Pass\",\"Fail\")</code>. Text needs <b>double quotes</b>; the wizard adds them for you ‡. On some computers the regional settings want ; instead of the comma ‡.",
      "<b>Our numbers:</b> scores 75, 60, 48, 61 give <b>Pass, Fail, Fail, Pass</b>. A score of exactly 60 fails, because 60 is not bigger than 60. To let 60 pass, use <code>&gt;=</code> ‡.",
      "The lab file <b>Practice 4</b> (the percentage change table and the students scores table) is not among the material we have, so the numbers above are ours; the formulas and steps are the lab's."
     ],
     "table": [
      [
       "Expression",
       "Formula",
       "Result"
      ],
      [
       "2=2",
       "=(2=2)",
       "TRUE"
      ],
      [
       "1&gt;0",
       "=(1&gt;0)",
       "TRUE"
      ],
      [
       "\"a\"=\"b\"",
       "=(\"a\"=\"b\")",
       "FALSE"
      ],
      [
       "(1+1)=(2+1)",
       "=(1+1)=(2+1)",
       "FALSE"
      ],
      [
       "(1+1)=(3-1)",
       "=(1+1)=(3-1)",
       "TRUE"
      ]
     ],
     "fig": [
      "is-lab-if"
     ],
     "figAt": {
      "is-lab-if": 6
     },
     "figH": {
      "is-lab-if": "The route of the IF function"
     }
    }
   ],
   "cards": [
    [
     "Word processing",
     "The use of computer software to enter and edit text."
    ],
    [
     "Default file extension of Word 2010",
     ".docx"
    ],
    [
     "Ribbon",
     "Contains commands for working with the document, organized by tabs. It provides access to all functions."
    ],
    [
     "Insertion point versus status bar",
     "Insertion point: shows where text will appear when you begin typing. Status bar: displays information about the current document and process."
    ],
    [
     "The five document views in Word",
     "Print Layout, Full Screen Reading, Web Layout, Outline, Draft."
    ],
    [
     "What Word assumes in a new document",
     "Font type and size, one inch margins, multiple line spacing. All can be controlled from the Ribbon."
    ],
    [
     "Four text alignments (and the default)",
     "Left aligned (default), right aligned, centered, justified."
    ],
    [
     "Default tab stops in Word",
     "A left tab every half inch."
    ],
    [
     "Home, End, Ctrl + Home, Ctrl + End",
     "Home: beginning of the line. End: end of the line. Ctrl + Home: beginning of the document. Ctrl + End: end of the document."
    ],
    [
     "PowerPoint",
     "A closed source commercial presentation program developed by Microsoft; it creates dynamic slide presentations with animation, narration, images, videos and more."
    ],
    [
     "PowerPoint shortcuts: new, open, save as, start show",
     "Ctrl + N new, Ctrl + O open, F12 save with a new name, F5 start the slide show."
    ],
    [
     "PowerPoint: which ribbon for theme, transition, table, new slide?",
     "Theme: Design. Transition: Transitions. Table, picture, chart, hyperlink: Insert. New slide: Home."
    ],
    [
     "Cell (Excel)",
     "A letter combined with a number: column B and row 5 give cell B5."
    ],
    [
     "Size of an Excel worksheet",
     "1,048,576 rows and 16,384 columns."
    ],
    [
     "Label, constant, formula",
     "Label: anything that is just text. Constant: any number. Formula: a math equation, it starts with =."
    ],
    [
     "Relative reference",
     "The default. It changes when copied, based on the relative position of rows and columns: =A1+B1 copied one row down becomes =A2+B2."
    ],
    [
     "Absolute reference",
     "Does not change when copied or filled. Marked by the dollar sign: $A$2 locks both, A$2 locks the row, $A2 locks the column."
    ],
    [
     "Function (Excel)",
     "A predefined formula already available in Excel. Most used: SUM, AVERAGE, COUNT, MAX, MIN."
    ],
    [
     "AutoFill",
     "Drag the corner of a cell and Excel continues the series: Monday in B3 dragged to H3 gives Monday to Sunday."
    ],
    [
     "Conditional formatting",
     "Formatting that is applied only to cells that meet a rule, for example a red fill for values less than 50."
    ],
    [
     "IF function",
     "=IF(logical test, value if true, value if false). Example: =IF(B2>60,\"Pass\",\"Fail\")."
    ],
    [
     "=A1=B1",
     "Gives TRUE if the two cells contain the same value, FALSE if they contain different values."
    ]
   ],
   "qa": [
    [
     "Explain the IF function and write the formula that shows Pass when the score in B2 is bigger than 60 and Fail otherwise.",
     "The IF function makes a logical comparison between a value and what you expect: IF(something is true, then do something, otherwise do something else). It has two results, the first if the comparison is true and the second if it is false.\nFormula in E2: =IF(B2>60,\"Pass\",\"Fail\"), then copy it down the column. A score of 75 gives Pass. A score of 60 gives Fail, because 60 is not bigger than 60.",
     "Lab 4 practice"
    ],
    [
     "Explain the difference between relative and absolute references, with an example.",
     "Relative reference: the default. When the formula is copied, the reference changes based on the relative position of rows and columns. Example: =A1+B1 copied from row 1 to row 2 becomes =A2+B2. It is convenient for repeating the same calculation across rows or columns.\nAbsolute reference: does not change when copied or filled, so it keeps referring to the same cell. It is marked by the dollar sign. $A$2: column and row do not change; A$2: the row does not change; $A2: the column does not change. Example: =B2*$E$1 copied one row down becomes =B3*$E$1."
    ],
    [
     "What are the three types of data a cell can contain? Give an example of each.",
     "(1) Label: anything that is just text, with no numerical value, such as Name, Wage or Days. (2) Constant: any number, such as 5, 3.75 or -7.4. (3) Formula: a math equation used to calculate, such as =5+3 (shows 8) or =8*5+3 (shows 43). A formula must begin with the equals sign; without it Excel simply displays the text."
    ],
    [
     "What is a function in Excel, and what are the two ways to enter one?",
     "A function is a predefined formula that is already available in Excel, such as SUM, AVERAGE, COUNT, MAX and MIN.\nWay 1: click the fx button next to the formula bar; the Insert Function dialogue box appears; choose the function and give it the range.\nWay 2: on the Ribbon click Formulas, find the Function Library panel and choose from the categories; the easiest for Average is the down arrow on AutoSum."
    ],
    [
     "Name the five document views in Word and say what each one shows.",
     "(1) Print Layout: how the document will look when it is printed. (2) Full Screen Reading: text in a format that is easy to read, and it hides the Ribbon. (3) Web Layout: simulates how the document will look as a Web page. (4) Outline: headings and text in outline form, so you can see the structure and reorganize easily. (5) Draft: only the text, without its arrangement; pictures do not appear."
    ],
    [
     "You finish a Word document in the lab. How do you save it safely, and why does the place matter?",
     "Click File, then Save As. Choose your flash drive as the location, give the file a meaningful name, choose another format if needed (pdf, txt, rtf, html) and click Save. Then open the flash drive and verify that the document is there. The place matters because the default is to save on the computer you are working at, and lab machines are refreshed every night, so the file would be erased."
    ],
    [
     "In PowerPoint, how do you add a slide, apply a theme, add a transition, and start the show?",
     "Add a slide: Home ribbon, New Slide button (or select the slide pane and press Enter). Theme: Design ribbon, select a theme. Transition: Transitions ribbon, select the transition. Start the show: Slide Show ribbon, From Beginning or From Current Slide; the shortcut key is F5."
    ],
    [
     "A1:A8 contains 9, 7, 6, 7, 8, 4, 3, 9. Write the formulas and the results for the total, average, count, largest and smallest value.",
     "=SUM(A1:A8) gives 53. =AVERAGE(A1:A8) gives 53 / 8 = 6.625. =COUNT(A1:A8) gives 8. =MAX(A1:A8) gives 9. =MIN(A1:A8) gives 3."
    ]
   ],
   "quiz": [
    {
     "q": "If you copy the formula <code>=A1+B1</code> from row 1 to row 2, the formula will become:",
     "o": [
      [
       "<code>=A1+B1</code>",
       "This would happen only with absolute references such as $A$1+$B$1; without $ the references move."
      ],
      [
       "<code>=B1+C1</code>",
       "This is the result of copying one column to the right, not one row down."
      ],
      [
       "<code>=A2+B2</code>",
       "Correct. Relative references change with the row they are copied to, so both row numbers become 2."
      ],
      [
       "<code>=A2+B1</code>",
       "Both references are relative, so both row numbers change, not only the first one."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "What does Excel return for <code>=(1+1)=(2+1)</code>?",
     "o": [
      [
       "TRUE",
       "This would need equal sides; here the left side is 2 and the right side is 3."
      ],
      [
       "FALSE",
       "Correct. The comparison is 2 = 3, the two sides are different, so Excel returns FALSE."
      ],
      [
       "5",
       "Nothing adds the two brackets; the second = compares them, so the answer is logical, not a sum."
      ],
      [
       "The text (1+1)=(2+1)",
       "The entry begins with =, so Excel evaluates it as a formula instead of showing it as text."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "A salesperson gets a bonus if the value in the % Change column (column L) is bigger than 0. Which formula, typed in row 2, shows TRUE or FALSE for this?",
     "o": [
      [
       "<code>L2&gt;0</code>",
       "There is no = at the beginning, so Excel displays the text L2&gt;0 and calculates nothing."
      ],
      [
       "<code>=L2&lt;0</code>",
       "The sign is reversed: this is TRUE for the salespeople whose change is negative."
      ],
      [
       "<code>=SUM(L2)</code>",
       "SUM returns a number, the value of L2 itself; it does not compare it with 0."
      ],
      [
       "<code>=L2&gt;0</code>",
       "Correct. It compares L2 with 0 and returns TRUE when the change is bigger than 0, otherwise FALSE."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "If the actual score in B2 is bigger than 60 the student passed. Which formula is right?",
     "o": [
      [
       "<code>=IF(B2&gt;60,\"Pass\",\"Fail\")</code>",
       "Correct. The order is logical test, value if true, value if false, and the text is in double quotes."
      ],
      [
       "<code>=IF(B2&gt;60,\"Fail\",\"Pass\")</code>",
       "The two results are swapped: a student with 75 would get Fail."
      ],
      [
       "<code>=IF(\"Pass\",\"Fail\",B2&gt;60)</code>",
       "The logical test must come first; here it is in the place of the value if false."
      ],
      [
       "<code>=B2&gt;60,\"Pass\",\"Fail\"</code>",
       "The name IF and its brackets are missing, so Excel does not accept it as a formula."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Cells A1 to A8 contain 9, 7, 6, 7, 8, 4, 3, 9. What is the result of <code>=AVERAGE(A1:A8)</code>?",
     "o": [
      [
       "53",
       "This is the SUM of the eight numbers; the average still has to divide it by 8."
      ],
      [
       "6.625",
       "Correct. The sum is 53 and there are 8 numbers: 53 / 8 = 6.625, the value in the lab's screenshot."
      ],
      [
       "7",
       "This is the middle value (the median) of the numbers, not their arithmetic mean."
      ],
      [
       "6",
       "This is (9 + 3) / 2, the middle of the largest and smallest only; AVERAGE uses all eight numbers."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "With A1 = 5 and B1 = 5, which formula gives the answer 1?",
     "o": [
      [
       "<code>=A1*B1</code>",
       "Multiplying gives 5 x 5 = 25, the first row of the lecture's table."
      ],
      [
       "<code>=A1-B1</code>",
       "Subtracting gives 5 - 5 = 0, the last row of the lecture's table."
      ],
      [
       "<code>=A1/B1</code>",
       "Correct. The slash is division, and 5 / 5 = 1."
      ],
      [
       "<code>=A1+B1</code>",
       "Adding gives 5 + 5 = 10, the third row of the lecture's table."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "By default, a document saved in Word 2010 has the extension:",
     "o": [
      [
       ".txt",
       "This is plain text without formatting; Word can save it, but only if you choose that format."
      ],
      [
       ".docx",
       "Correct. Documents saved in Word 2010 are saved with .docx unless you choose another format."
      ],
      [
       ".pdf",
       "Word can also save as pdf, but you must choose it in the Save As dialog box."
      ],
      [
       ".html",
       "This is the Web page format; it is available in Save As but it is not the default."
      ]
     ],
     "a": 1
    },
    {
     "q": "In which Word view do pictures <b>not</b> appear?",
     "o": [
      [
       "Print Layout",
       "It shows how the document will look when it is printed, so the pictures are there."
      ],
      [
       "Web Layout",
       "Text and graphics appear the way they would in a Web browser, so pictures are shown."
      ],
      [
       "Full Screen Reading",
       "What it hides is the Ribbon, to make reading easier, not the pictures."
      ],
      [
       "Draft",
       "Correct. Draft displays only the text of the document; if it includes pictures, they do not appear."
      ]
     ],
     "a": 3
    },
    {
     "q": "You type <code>8*5+3</code> in a cell and press Enter. What does the cell show?",
     "o": [
      [
       "8*5+3",
       "Correct. There is no equals sign at the start, so Excel simply displays the text."
      ],
      [
       "43",
       "This is the result of =8*5+3; without the = sign nothing is calculated."
      ],
      [
       "64",
       "This would be =8*(5+3), with both an equals sign and brackets that are not there."
      ],
      [
       "FALSE",
       "FALSE comes from a comparison such as =(1+1)=(2+1); there is no comparison here."
      ]
     ],
     "a": 0
    },
    {
     "q": "A1 to A4 contain 4, 10, 6, 8. What is <code>=SUM(A1:A3)</code>?",
     "o": [
      [
       "10",
       "This adds only A1 and A3 (4 + 6). The colon means all the cells from A1 to A3."
      ],
      [
       "28",
       "This adds all four cells; A4 is outside the range A1:A3."
      ],
      [
       "20",
       "Correct. The range A1:A3 holds 4, 10 and 6, and 4 + 10 + 6 = 20."
      ],
      [
       "3",
       "This is COUNT(A1:A3), the number of cells, not their total."
      ]
     ],
     "a": 2
    },
    {
     "q": "By default, cell references in Excel formulas are absolute references.",
     "o": [
      [
       "True",
       "Absolute references need the dollar sign, which you must add yourself, for example $A$2."
      ],
      [
       "False",
       "Correct. By default all cell references are relative references; $ makes them absolute."
      ]
     ],
     "a": 1
    },
    {
     "q": "In PowerPoint, which key saves the file with a new name (Save As)?",
     "o": [
      [
       "F5",
       "F5 is the shortcut that starts the slide show, not one for saving."
      ],
      [
       "Ctrl + O",
       "Ctrl + O opens an existing presentation; it does not save the current one."
      ],
      [
       "Ctrl + N",
       "Ctrl + N creates a new presentation; the current file is not saved by it."
      ],
      [
       "F12",
       "Correct. F12 is the shortcut for Save As, which saves the file with a new name."
      ]
     ],
     "a": 3
    },
    {
     "q": "Why should you save your work on a flash drive in the lab?",
     "o": [
      [
       "Lab computers are refreshed every night",
       "Correct. The default is to save on the computer you are working at, and the nightly refresh erases it."
      ],
      [
       "Word cannot save files on the computer's own hard disk",
       "It can, and that is even the default; the problem is that the file will not stay there."
      ],
      [
       "The .docx format opens only from flash drives",
       "The format has nothing to do with the place; a .docx file opens from any drive."
      ],
      [
       "Printing works only from a flash drive",
       "You print with File then Print from any open document; in the lab you only have to specify the printer."
      ]
     ],
     "a": 0
    },
    {
     "q": "In PowerPoint, where do you choose a theme for the slides?",
     "o": [
      [
       "Home ribbon",
       "Home has New Slide and the font size and style, but not the themes."
      ],
      [
       "Insert ribbon",
       "Insert adds objects such as pictures, tables, charts and hyperlinks."
      ],
      [
       "Design ribbon",
       "Correct. Go to the Design ribbon and select a design theme from the Themes toolbar."
      ],
      [
       "Slide Show ribbon",
       "Slide Show starts the presentation from the beginning or from the current slide."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which statement about an Excel worksheet is right?",
     "o": [
      [
       "It has 16,384 rows and 1,048,576 columns",
       "The two numbers are swapped: the bigger number belongs to the rows."
      ],
      [
       "It has 1,048,576 rows and 16,384 columns",
       "Correct. These are the exact numbers given in the lab."
      ],
      [
       "Its rows are letters and its columns are numbers",
       "It is the other way round: column headings are letters and rows are numbers."
      ],
      [
       "Column B and row 5 meet in the cell called 5B",
       "The letter comes first, so the name of this cell is B5."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 12,
   "title": "Lab 2: ER Diagrams and Microsoft Access",
   "notes": [
    {
     "h": "Where the marks are, and what a database, a DBMS and Access are (Lab 4)",
     "pts": [
      "<b>Be honest about the weight</b>: no final or midterm paper we have asks for an ERD drawing or for Access steps. These labs (4 to 9) carry the <b>separate lab mark and the assignment</b>. Learn them by doing them on Access, not by heart.",
      "What does come in the finals is the theory next to it, the definitions of <b>database</b>, <b>DBMS</b> and <b>primary key</b> (Lecture 8). The lab wording below is a good second version of those definitions.",
      "<b>Database</b>: describes a collection of data organized in a manner that allows <b>access, retrieval, and use</b> of that data.",
      "<b>Database Management System (DBMS)</b>: software that allows you to use a computer to: (1) <b>create</b> a database; (2) <b>add, change, and delete</b> data in the database; (3) <b>ask and answer questions</b> concerning the data in the database; (4) <b>create forms and reports</b> using the data in the database.",
      "<b>Microsoft Access</b> is a Database Management Program. It uses a <b>rows and columns</b> format and lets us manage our information in <b>one database file</b>. It is a powerful program to create and manage our database, with many built-in features to help construct and view the information.",
      "Inside Access there are <b>four major objects</b>: Tables, Queries, Forms and Reports (table below)."
     ],
     "table": [
      [
       "Object",
       "What it does (slide wording)"
      ],
      [
       "Tables",
       "store your data in your database"
      ],
      [
       "Queries",
       "ask questions about information stored in your tables"
      ],
      [
       "Forms",
       "allow you to view data stored in your tables"
      ],
      [
       "Reports",
       "allow you to print data based on queries/tables that you have created"
      ]
     ]
    },
    {
     "h": "ERD: what it is, its eight elements and their symbols (Lab 5)",
     "pts": [
      "<b>Entity Relationship Diagram</b>, also known as <b>ERD, ER Diagram or ER model</b>, is a type of <b>structural diagram</b> for use in <b>database design</b>.",
      "It helps database designers <b>review and verify links between tables</b> in a database.",
      "It contains different <b>symbols and connectors</b> that visualize two important kinds of information: <b>the major entities within the system scope</b>, and <b>the inter-relationships among these entities</b>.",
      "An ERD shows a visual representation of <b>primary and foreign keys</b>, which are the columns used to link tables.",
      "The slide's circle of <b>eight elements</b>: entity, attribute, relationship, weak entity, multivalued attribute, derived attribute, weak relationship, recursive relationship. The slide colours the first three (entity, attribute, relationship): they are the basic ones.",
      "The last three rows of the table are drawn in the solved example of Lab 7 but no slide defines them, so their meaning is marked ‡. A <b>recursive relationship</b> is a normal diamond joined twice to the same entity ‡."
     ],
     "table": [
      [
       "Element",
       "Symbol"
      ],
      [
       "Entity",
       "rectangle, named with a singular noun"
      ],
      [
       "Attribute",
       "ellipse joined to its entity by a line"
      ],
      [
       "Composite attribute",
       "ellipse with smaller ellipses joined to it"
      ],
      [
       "Multivalued attribute",
       "double ellipse"
      ],
      [
       "Key attribute",
       "ellipse with the name underlined"
      ],
      [
       "Derived attribute",
       "dashed ellipse"
      ],
      [
       "Relationship",
       "diamond, named with a verb phrase"
      ],
      [
       "Weak entity (needs another entity to be identified) ‡",
       "double rectangle"
      ],
      [
       "Weak relationship (joins a weak entity to its owner) ‡",
       "double diamond"
      ],
      [
       "Total participation (every one must take part) ‡",
       "double line"
      ]
     ],
     "fig": [
      "is-lab-symbols"
     ],
     "figAt": {
      "is-lab-symbols": 5
     },
     "figH": {
      "is-lab-symbols": "Ten symbols: tap one to read it"
     }
    },
    {
     "h": "Entities and attributes: definitions and the CAR example",
     "pts": [
      "<b>Entity</b>: a \"thing\" in the real world with an <b>independent existence</b> (e.g. department, employee, project). It can be a <b>person, place, event, or object</b> that is relevant to a given system. The slide's picture adds: \"person, place, object, event <b>or concept</b> about which data is to be maintained\".",
      "Example: a school system may include students, teachers, major courses, subjects, fees, and other items. Entities are drawn as a <b>rectangle</b> and named using <b>singular nouns</b> (STUDENT, not STUDENTS).",
      "<b>Attribute</b>: a <b>property or characteristic</b> of the entity that holds it. It has a <b>name</b> that describes the property and a <b>type</b> that describes the kind of attribute, such as <code>varchar</code> for a string and <code>int</code> for an integer. Slide examples: color of the Car entity, name of the Student entity.",
      "<b>Composite</b> attribute (the overview slide writes \"composed\"): can be <b>subdivided into smaller subparts</b>. In the CAR diagram, Registration splits into State and Number.",
      "<b>Multivalued</b> attribute: can take a (possibly specified) <b>number of values</b>. A car can have some number of colors, so Color is a double ellipse.",
      "<b>Key</b> attribute: its value <b>uniquely identifies each entity</b>; the name is underlined. The car has two keys: Registration (unique) and VIN, the vehicle number (unique).",
      "<b>Derived</b> attribute: its value <b>can be computed</b>. The car's Age is computed from its Year, so Age is a dashed ellipse.",
      "<b>The full CAR diagram in words</b>: rectangle CAR; simple ellipses Make, Year, Model; double ellipse Color; underlined VIN; underlined Registration with two small ellipses State and Number; dashed ellipse Age.",
      "Quick test: can it be split? Composite. Can one entity have several? Multivalued. Is it never repeated? Key. Can I calculate it? Derived."
     ],
     "fig": [
      "is-lab-car"
     ],
     "figAt": {
      "is-lab-car": 7
     },
     "figH": {
      "is-lab-car": "The CAR diagram, one attribute type at a time"
     }
    },
    {
     "h": "Relationships and the three types",
     "pts": [
      "<b>Relationship</b>: an <b>association between two or more entities</b>. It is drawn as a <b>diamond</b> connected to the participating entities and named with a <b>verb phrase</b>. The slide's picture words it \"association between the instances of <b>one or more</b> entity types\"; \"one\" covers the recursive case ‡. Slide example: Blue Car <i>belongs to</i> Student Jack.",
      "<b>One-to-one (1:1)</b>: a single entity instance in one entity class is related to a single entity instance in another entity class. One department is managed by only one employee; one employee can manage only one department. Drawing: Employee, 1, <i>manage</i>, 1, Department.",
      "<b>One-to-many (1:N)</b>: a single entity instance in one entity class is related to many entity instances in another entity class. One teacher can teach many sections; one section is taught by only one teacher. Drawing: Teacher, 1, <i>teaches</i>, N, Section.",
      "<b>Many-to-many (N:M)</b>: many entity instances in one entity class are related to many entity instances in another entity class. One student can register for many sections; one section can be registered for by many students. Drawing: Student, N, <i>register_for</i>, M, Section.",
      "<b>How to find the type</b>: ask the question twice, once from each side. \"ONE teacher teaches how many sections?\" Many, so write N <b>next to Section</b>. \"ONE section has how many teachers?\" One, so write 1 <b>next to Teacher</b>.",
      "So the number beside an entity says how many of <b>that</b> entity go with one of the <b>other</b>. Writing it on the wrong side is the most common mistake in the lab."
     ],
     "table": [
      [
       "Type",
       "From side A",
       "From side B",
       "Slide example"
      ],
      [
       "1:1",
       "one A has one B",
       "one B has one A",
       "Employee manages Department"
      ],
      [
       "1:N",
       "one A has many B",
       "one B has one A",
       "Teacher teaches Section"
      ],
      [
       "N:M",
       "one A has many B",
       "one B has many A",
       "Student registers for Section"
      ]
     ],
     "fig": [
      "is-lab-howmany"
     ],
     "figAt": {
      "is-lab-howmany": 5
     },
     "figH": {
      "is-lab-howmany": "ONE ... how many? Ask from both sides"
     }
    },
    {
     "h": "A method for drawing any ERD from a description",
     "pts": [
      "This is our working order for the lab exercises; the slides give the exercise and its solution pictures. Work through the text with a pencil, one step at a time.",
      "<b>Step 1, entities</b>: underline the nouns we keep <b>several facts</b> about. Each becomes a rectangle with a singular name. The company itself is not an entity: there is only one of it.",
      "<b>Step 2, attributes</b>: the facts themselves (name, date, salary) are ellipses on their entity.",
      "<b>Step 3, attribute types</b>: \"unique\" means key (underline); \"several\" or \"many\" of a simple fact means multivalued (double ellipse); parts in brackets such as (first, last, MI) mean composite; something calculated means derived (dashed).",
      "<b>Step 4, relationships</b>: the verbs that join two entities (manages, controls, works on) are diamonds. If an attribute is really the name of another entity (Manager, Department, Project), <b>replace it by a relationship</b>.",
      "<b>Step 5, cardinality</b>: ask the \"ONE ... how many ...?\" question from both sides and write 1, N or M.",
      "<b>Step 6, facts about the pair</b>: a fact that belongs to the two together goes on the diamond. Hours per week belongs to one employee <b>on one project</b>, so it hangs on WORKS_ON; the start date hangs on MANAGES.",
      "<b>Step 7, special cases</b>: an entity with no key of its own is weak (double rectangle and double diamond) ‡; an entity related to itself is recursive (write the two roles on the lines).",
      "<b>Step 8, check</b>: every sentence of the text must be findable on the drawing; every strong entity has an underlined key; every diamond has two numbers. Write your assumptions beside the drawing."
     ]
    },
    {
     "h": "Solved company ERD, part 1: the four entities (Lab 5, Lab 6, Lab 7)",
     "pts": [
      "This is <b>the</b> lab exercise: it is repeated in Labs 5, 6 and 7. The text is below in pieces, each with the entity it gives. The solution first writes <b>every</b> fact as an attribute.",
      "<b>Text 1</b>: \"Each department has a unique name, a unique number, and a particular employee who manages the department. We keep track of the start date when that employee began managing the department. A department may have several locations.\"<br><b>DEPARTMENT</b>: Name (key), Number (key), Location (<b>multivalued</b>, double ellipse), Manager, Manager_Start_Date.",
      "<b>Text 2</b>: \"A department controls a number of projects, each of which has a unique name, a unique number, and a single location.\"<br><b>PROJECT</b>: Name (key), Number (key), Location (<b>simple</b>: \"a single location\"), Controlling_Department.",
      "<b>Text 3</b>: \"We store each employee's name (first, last, MI), Social Security number (SSN), street address, salary, sex (gender), and birth date. An employee is assigned to one department, but may work on several projects, which are not necessarily controlled by the same department. We keep track of the current number of hours per week that an employee works on each project. We also keep track of the direct supervisor of each employee (who is another employee).\"",
      "<b>EMPLOYEE</b>: SSN (key), Name (<b>composite</b>: FName, MI, LName), Address, Salary, Sex, Birthdate, Department, Supervisor, and Works_On, which is <b>multivalued and composite</b> (a double ellipse with Project and Hours), because one employee has several project and hours pairs.",
      "<b>Text 4</b>: \"We want to keep track of the dependents of each employee for insurance purposes. We keep each dependent's first name, sex, birth date, and relationship to the employee.\" (The slides print this sentence twice; it is one requirement.)<br><b>DEPENDENT</b>: Employee, DName, Sex, DBirthdate, Relationship.",
      "DEPENDENT has <b>no key in this first picture</b>: two employees can both have a child with the same first name. That is why it becomes a <b>weak entity</b> in the next step ‡."
     ],
     "fig": [
      "is-lab-read"
     ],
     "figAt": {
      "is-lab-read": 6
     },
     "figH": {
      "is-lab-read": "Read a phrase, draw a shape"
     }
    },
    {
     "h": "Solved company ERD, part 2: the relationships and the full diagram",
     "pts": [
      "Now the attributes that are really other entities (Manager, Controlling_Department, Department, Supervisor, Works_On, Employee) are <b>removed and drawn as diamonds</b>. The slide does it in three pictures.",
      "<b>Picture 1</b>, EMPLOYEE and DEPENDENT: DEPENDENT is a <b>double rectangle</b> (weak), joined by the <b>double diamond</b> DEPENDENT_OF to EMPLOYEE; 1 at EMPLOYEE, N at DEPENDENT, with a double line on the DEPENDENT side. DName has a <b>dashed underline</b>: it is only a partial key, unique inside one employee ‡.",
      "In the same picture, <b>Supervision</b> is a <b>recursive</b> relationship: both lines go to EMPLOYEE. The line marked 1 is the role <b>Supervisor</b>, the line marked N is the role <b>Supervisee</b>: one supervisor has many supervisees, one employee has one direct supervisor.",
      "<b>Picture 2</b>, PROJECT and DEPARTMENT: diamond CONTROLS; 1 at DEPARTMENT, N at PROJECT, with a double line on the PROJECT side (every project must be controlled by a department ‡).",
      "<b>Picture 3</b> joins PROJECT, EMPLOYEE and DEPARTMENT with their keys and all five diamonds (table). Other EMPLOYEE attributes and DEPENDENT are left out only to save space; a complete answer puts them in.",
      "Look at the two places an attribute moved to a diamond: <b>Hours</b> is on WORKS_ON and <b>Start_Date</b> is on MANAGES. The slide draws no double line from EMPLOYEE to WORKS_ON, so an employee may have no project yet ‡.",
      "Check with the question method, WORKS_ON: ONE employee works on several projects, so N beside PROJECT; ONE project has many employees, so M beside EMPLOYEE. Many-to-many."
     ],
     "table": [
      [
       "Relationship",
       "Between (number at each side)",
       "Double line at",
       "Own attribute"
      ],
      [
       "Manages",
       "EMPLOYEE 1, DEPARTMENT 1",
       "DEPARTMENT",
       "Start_Date"
      ],
      [
       "Works_For",
       "EMPLOYEE N, DEPARTMENT 1",
       "both sides",
       "none"
      ],
      [
       "CONTROLS",
       "DEPARTMENT 1, PROJECT N",
       "PROJECT",
       "none"
      ],
      [
       "WORKS_ON",
       "EMPLOYEE M, PROJECT N",
       "PROJECT",
       "Hours"
      ],
      [
       "Supervision",
       "EMPLOYEE 1 (Supervisor), EMPLOYEE N (Supervisee)",
       "none",
       "none"
      ],
      [
       "DEPENDENT_OF (weak)",
       "EMPLOYEE 1, DEPENDENT N",
       "DEPENDENT",
       "none"
      ]
     ],
     "fig": [
      "is-lab-company"
     ],
     "figAt": {
      "is-lab-company": 6
     },
     "figH": {
      "is-lab-company": "The company ERD, one diamond at a time"
     }
    },
    {
     "h": "The Online Sales System ERD, and turning an ERD into tables",
     "pts": [
      "Labs 7 and 8 show a second style of ERD, <b>tables with PK and FK</b>. <b>PK</b> = primary key, <b>FK</b> = foreign key (a column that holds the primary key of another table). The table below lists the four boxes.",
      "Reading the line ends ‡: a <b>crow's foot</b> (three toes) means many, a <b>bar</b> means one, a <b>circle</b> means zero is allowed.",
      "<b>Customer to Order</b>: one customer has zero or many orders; an order has exactly one customer. <b>Store to Order</b>: the same, one store, zero or many orders. <b>Order to Product</b>: an order has one or many products; a product row belongs to zero or one order.",
      "Two slips on that slide: the box title is written \"Cutomer\" (Customer), and because Product holds a single OrderID, the same product row can never be in two orders. The Lab 8 query uses the opposite, more natural design: Orders holds ProductId, so one product can be in many orders ‡.",
      "<b>From ERD to Access tables</b> ‡ (needed because the assignment says \"using this ERD to implement this example in Access\"): (1) every entity becomes a table and its key the primary key; (2) composite attribute: one field per part; (3) derived: do not store it, calculate it.",
      "(4) <b>1:N</b>: put the key of the 1 side as a foreign key in the table of the <b>N side</b>; (5) <b>N:M</b>: make a <b>new table</b> holding both keys plus the attributes of the diamond; (6) <b>1:1</b>: a foreign key in one of the two tables; (7) multivalued attribute: its own table with the owner's key. The Lab 9 slides do exactly this last one with a table named <code>depart_location</code>."
     ],
     "table": [
      [
       "Table",
       "PK",
       "FK",
       "Other fields"
      ],
      [
       "Product",
       "ProductID",
       "OrderID",
       "DepartmentID, Product Name, Price"
      ],
      [
       "Order",
       "OrderID",
       "CustomerID, StoreID",
       "Sales Amount, Date, Time"
      ],
      [
       "Customer",
       "CustomerID",
       "none",
       "Full Name"
      ],
      [
       "Store",
       "StoreID",
       "none",
       "Store Name"
      ]
     ],
     "formula": [
      "Company ERD as tables (our mapping, following the rules above):",
      "DEPARTMENT(d_number PK, d_name, manager_ssn FK, start_date)",
      "DEPART_LOCATION(d_number PK FK, location PK)",
      "PROJECT(p_number PK, p_name, location, d_number FK)",
      "EMPLOYEE(ssn PK, fname, mi, lname, address, salary,",
      "         sex, birthdate, d_number FK, supervisor_ssn FK)",
      "WORKS_ON(ssn PK FK, p_number PK FK, hours)",
      "DEPENDENT(ssn PK FK, dname PK, sex, birthdate, relationship)"
     ],
     "fig": [
      "is-lab-sales",
      "is-lab-totables"
     ],
     "figAt": {
      "is-lab-sales": 3,
      "is-lab-totables": 5
     },
     "figH": {
      "is-lab-sales": "Online Sales System: read the line ends",
      "is-lab-totables": "From the drawing to tables: pick a rule"
     }
    },
    {
     "h": "Access: the database, tables, fields and relationships (Lab 4, Lab 6)",
     "pts": [
      "<b>Create a database</b>: (1) Start Access. (2) Click on <b>Blank desktop database</b>. (3) Under <b>File Name</b> type a name for the database (the slide uses Database4). (4) To change the location where the database is stored, click the <b>folder icon</b> and select a location. (5) Click <b>Create</b>.",
      "A window opens; Access <b>automatically creates a table</b> (Table1) and <b>generates a key attribute \"ID\"</b>.",
      "<b>Add a field</b>: click <b>Click to Add</b> in the next column, choose the type from the list, then rename the field (for example \"name\"). The list on the slide: Short Text, Number, Currency, Date &amp; Time, Yes/No, Lookup &amp; Relationship, Rich Text, Long Text, Attachment, Hyperlink, Calculated Field, Paste as Fields.",
      "<b>Add another table</b>: Create tab, then <b>Table</b>. Again Access makes the table and its ID; add the fields the same way (the slide's second table has \"name1\").",
      "<b>Two views for tables</b>. <b>Design View</b> is used to set the data types, insert or delete fields, and set the <b>Primary Key</b>. <b>Datasheet View</b> is used to enter and view the data for the records.",
      "<b>Switching</b>: click the <b>View</b> arrow on the <b>Home</b> tab and click on either Datasheet View or Design View.",
      "Which type for which field in the company example ‡: names Short Text; dates Date/Time; salary Currency; hours Number; SSN and phone numbers Short Text, because nobody adds them up and leading zeros must stay.",
      "<b>Make a relationship between two tables</b> (Lab 6): (1) <b>Database Tools</b>, then <b>Relationships</b>. (2) In the window that appears choose the tables and click <b>Add</b>; they appear as boxes with their attributes. (3) Click <b>Edit Relationships</b>. (4) Click <b>Create New</b>. (5) Fill the <b>left table name, right table name, left column name, right column name</b>. (6) Click <b>OK</b> (then Create ‡). A line now joins the two tables.",
      "The slide joins ID to ID, two primary keys, which gives a one-to-one link. For one-to-many, join the primary key of the 1 side to the <b>foreign key</b> of the N side; both fields must have matching types (an AutoNumber ID matches a Number field) ‡. Tick <b>Enforce Referential Integrity</b> and Access draws <b>1</b> and <b>∞</b> on the line and refuses a foreign key value that does not exist ‡."
     ]
    },
    {
     "h": "Forms: the wizard, the views and the controls (Lab 7)",
     "pts": [
      "<b>Forms</b> in Access are like <b>display cases in stores</b> that make it easier to view or get the items that you want. They are objects through which you or other users can <b>add, edit, or display</b> the data stored in your Access desktop database, so the design of the form is important.",
      "<b>Create a form</b>: (1) <b>Create &gt; Form Wizard</b> on the Ribbon. (2) Choose the <b>table</b> (you can choose from more than one table or query). (3) Move the columns you want from Available Fields to Selected Fields: <code>&gt;</code> moves one, <code>&gt;&gt;</code> moves all. (4) Next. (5) Choose the layout: Columnar, Tabular, Datasheet or Justified; Next. (6) Type the form name and click <b>Finish</b>.",
      "The slide says \"click on next\" on the last page too, but in its own picture Next is grey there: the button to press is <b>Finish</b> ‡.",
      "The new form shows its name in the left pane under Forms, with a label for each column (ID, name, manager, date). Slide example: type a new department (ID 2, name \"modern\", a manager, date 11/10/2021) in the form and the new row <b>appears in the department table</b>.",
      "<b>Form views</b> (Home &gt; View): Form View to use it, <b>Layout View</b> and Design View to change it. In Layout View the <b>Design</b> tab shows the <b>control types</b>.",
      "<b>Properties</b>: to change the background, font, width and so on, select the control and open the <b>Property Sheet</b> (Design tab, or Alt+Enter). It shows all the properties of the control: visible, width, height, back color, border, font name and size, padding, and others."
     ],
     "table": [
      [
       "Control type",
       "Notes (slide wording, shortened)"
      ],
      [
       "Text Box",
       "Displays text, numbers, dates, times, and memo fields. Can be bound to a field of an underlying table or query: a new value typed in it changes the field. Can also display calculated values."
      ],
      [
       "Labels",
       "Contain fixed text. Controls that can display data have a label automatically attached; you can also create stand-alone labels for headings and instructions."
      ],
      [
       "Button",
       "Usually used to interact with the data or objects within your database."
      ],
      [
       "Tab Controls",
       "Create a series of tab pages on your form; each page can contain a number of other controls. Clicking a tab displays the controls contained on that tab."
      ],
      [
       "Hyperlink",
       "Creates a hyperlink on your form to something else: a web page or another object or place within your database."
      ]
     ]
    },
    {
     "h": "Form buttons: every button of Lab 7",
     "pts": [
      "<b>One recipe for all of them</b>: (1) <b>Design &gt; Controls &gt; Button</b>, and draw it on the form. (2) The <b>Command Button Wizard</b> opens: choose the <b>category</b>, then the <b>action</b>. (3) Next: choose <b>Text</b> or <b>Picture</b> and type the button name. (4) Next, then Finish.",
      "The wizard's six categories: <b>Record Navigation, Record Operations, Form Operations, Report Operations, Application, Miscellaneous</b>.",
      "<b>New record</b>: fill in the data in the form and click Add Record; the slide's table gains ID 4, \"modern2\". <b>Save record</b>: writes the changes of the record you are on.",
      "<b>Delete record</b>: go to the record (its ID) and click Delete Record. Access warns \"You are about to delete 1 record(s)... you won't be able to undo\"; after Yes the row shows <code>#Deleted</code> in the open table.",
      "<b>Duplicate record</b>: copies the current record into a new one with a <b>new ID</b>. Slide: record 3 (\"jxb\") is duplicated and appears again as record 5. The key is never copied, because it must stay unique.",
      "<b>Print record</b>: opens the Print window with \"Selected Record(s)\" chosen, so only the current record prints.",
      "<b>Find record</b>: select the value, click Find Record; the <b>Find and Replace</b> window opens; click Find Next there and the form moves to the match. <b>Find next</b>: jumps to the next record with the same value (slide: from ID 3 to ID 8, both \"yyy\").",
      "<b>First, last, next and previous record</b>: the four \"Go To\" buttons move between records and change no data.",
      "<b>Close form</b>: choose Close Form in the wizard, <b>or</b> right-click the button, choose <b>Build Event</b>, and set the action CloseWindow: Object Type (table, query, form, ...) and Object Name (department).",
      "Slide slip: the \"Delete Button\" slide shows the Add Record picture by mistake; follow its text (choose Delete Record) ‡. The list of tasks also names <b>undo record</b>, which has no slide of its own."
     ],
     "table": [
      [
       "Category",
       "Buttons in it"
      ],
      [
       "Record Navigation",
       "Find Next, Find Record, Go To First, Last, Next and Previous Record"
      ],
      [
       "Record Operations ‡",
       "Add New, Delete, Duplicate, Print, Save, Undo Record"
      ],
      [
       "Form Operations ‡",
       "Close Form"
      ],
      [
       "Miscellaneous",
       "Auto Dialer, Print Table, Run Macro, Run Query"
      ]
     ],
     "fig": [
      "is-lab-form"
     ],
     "figAt": {
      "is-lab-form": 7
     },
     "figH": {
      "is-lab-form": "Press the form buttons, watch the table"
     }
    },
    {
     "h": "Queries: creating a select query and writing criteria (Lab 8)",
     "pts": [
      "A <b>query</b> is a <b>request for data results, and for action on data</b>. You can use a query to answer a simple question, to perform calculations, to combine data from different tables, or even to add, change, or delete table data.",
      "<b>Create a query</b>: (1) <b>Create &gt; Query Design</b>. (2) Choose the tables to include and click Add. (3) Choose the <b>fields</b> to include and adjust the <b>criteria</b>. (4) Click <b>Run</b> (the red !) or switch to Datasheet View. (5) The results are displayed. (6) To save: right-click the query tab, click <b>Save</b>, and name it at the prompt.",
      "The <b>design grid</b> rows are: Field, Table, Sort, Show (tick = the column appears), Criteria, or.",
      "<b>Slide example</b>: tables Customers, Orders, Products, joined 1 to ∞ from Customers to Orders and from Products to Orders. Fields CustomerId, FirstName, LastName, ProductName, Price. The result has 12 rows: one per order, so customers 1, 6 and 10 appear twice.",
      "<b>Modifying the query</b>: go back and forth between Datasheet view and Design view. Design view lets you specify the exact criteria, e.g. only the products of a certain company, or the users who have spent over a certain amount.",
      "In the slide's modified query (\"Customer Orders\") the Criteria row of <b>Price</b> says <code>&gt;80000</code>. 5 rows are left, all priced 82,000.00 or 190,000.99. The same query as SQL is in the box ‡.",
      "Dates are written between two <b>#</b> signs. <code>Date()</code> is today; <code>Date()-1</code> yesterday; <code>Date()+1</code> tomorrow. <b>Between</b> includes both ends ‡.",
      "Every date in the table is a sample: write your own. The signs &lt; and &gt; alone leave the date itself out; use &lt;= or &gt;= to include it ‡."
     ],
     "table": [
      [
       "Criteria",
       "Description"
      ],
      [
       "Is Not Null",
       "Filter for non-null values"
      ],
      [
       "Is Null",
       "Filter for null (or missing) values"
      ],
      [
       "Date()",
       "Contain today's date"
      ],
      [
       "Date()-1",
       "Contain yesterday's date"
      ],
      [
       "Date() + 1",
       "Contain tomorrow's date"
      ],
      [
       "#2/2/2012#",
       "Exactly match a date, such as 2/2/2012"
      ],
      [
       "not #2/2/2012#",
       "Do not match a date, such as 2/2/2012"
      ],
      [
       "&lt; #2/2/2012#",
       "Contain values before a certain date, such as 2/2/2012"
      ],
      [
       "&gt; #2/2/2012#",
       "Contain values after a certain date, such as 2/2/2012"
      ],
      [
       "&lt;#2/2/2012# or &gt;#2/4/2012#",
       "Contain dates outside a range"
      ],
      [
       "Between 1 and 100",
       "Display a list that has number from 1 to 100"
      ]
     ],
     "code": "SELECT Customers.CustomerId, FirstName,\n  LastName, ProductName, Price\nFROM Products INNER JOIN (Customers\n  INNER JOIN Orders\n  ON Customers.CustomerId = Orders.CustomerId)\n  ON Products.ProductId = Orders.ProductId\nWHERE Price > 80000;",
     "fig": [
      "is-lab-query"
     ],
     "figAt": {
      "is-lab-query": 5
     },
     "figH": {
      "is-lab-query": "Change the criteria, count the rows"
     }
    },
    {
     "h": "Append, delete and update queries, SQL view, and a query button (Labs 8 and 9)",
     "pts": [
      "These three <b>change the data</b>. They start like any query (Create &gt; Query Design, add the table), then you press the <b>query type</b> on the Design tab: Append, Delete or Update.",
      "<b>Append</b> = add rows to another table: choose Append; choose the <b>other table</b> (the target); choose the fields, and in the row <b>Append To</b> choose the target field; adjust the criteria; Run.",
      "Append example: customer_id of table customer is appended to customer_id of table order. Access asks \"You are about to append 6 row(s)\". After Yes, order has six new rows, order_id 6 to 11, with customer_id 1 to 6 and product_id and price 0 (nothing was sent to them).",
      "<b>Delete</b> = remove rows: choose Delete; choose the fields; the <b>Delete</b> row says <b>Where</b>; write the criteria; Run. Example: field price, table order, Delete: Where, Criteria: =1. The message \"about to delete 0 row(s)\" means no row matched. The next slide picture shows a row marked <code>#Deleted</code>, so it comes from a run where a row did match ‡. <b>Without a criterion every row of the table is deleted</b> ‡.",
      "<b>Update</b> = change values in rows that exist: choose Update; choose the field; put the new value in the <b>Update To</b> row and the old one in Criteria; Run. Example: field d_name, Update To 'mmm', Criteria 'modern'. Result: department 3 becomes mmm; \"modern2\" stays, because it is not equal to 'modern'.",
      "<b>SQL view</b>: choose SQL (View arrow) to see the query as SQL. The slide's picture shows <code>UPDATE department SET WHERE (((department.d_name)='mmm'));</code>, which is incomplete: nothing is written after SET. The correct statement for the example is in the box ‡.",
      "<b>Run or Datasheet view?</b> The slides say \"Run (or just switch to Datasheet view)\" for all types. For append, delete and update, Datasheet view only <b>previews</b> the rows; the change happens only with <b>Run</b> and Yes, and it cannot be undone ‡.",
      "<b>Put a query on a form button</b>, way 1: right-click the button, <b>Build Event</b>, action <b>OpenQuery</b>, Query Name: department Query. Way 2: a new button, category <b>Miscellaneous</b>, action <b>Run Query</b>, choose the query, then picture or text."
     ],
     "code": "UPDATE department\nSET d_name = 'mmm'\nWHERE d_name = 'modern';\n\nDELETE FROM [order]\nWHERE price = 1;\n\nINSERT INTO [order] (customer_id)\nSELECT customer_id FROM customer;",
     "fig": [
      "is-lab-action"
     ],
     "figAt": {
      "is-lab-action": 6
     },
     "figH": {
      "is-lab-action": "Datasheet View or Run? Try both"
     }
    },
    {
     "h": "Reports, and the lab assignments",
     "pts": [
      "<b>Report</b>: select the table or query, then click <b>Create &gt; Report</b> on the Ribbon. Reports allow you to print data based on queries or tables that you have created.",
      "Slide example: report depart_location, with the date and time at the top, the columns ID, location and d_number, five rows, a count (5) under the ID column and \"Page 1 of 1\".",
      "<b>Form or report?</b> A form is for working on the screen (add, edit, display); a report is for printing.",
      "<b>Assignment of Labs 6 and 7</b>: draw the company ERD (department, project, employee, dependent) and implement it in Access. Sections 6, 7 and 8 above are the full solution.",
      "<b>Assignment of Lab 8, the registrar's office</b>: \"A university registrar's office maintains data about the following entities: (a) courses, including number, title, credits, syllabus, and prerequisites; (b) course offerings, including course number, year, semester, section number, instructor(s), timings, and classroom; (c) students, including student-id, name, and program; and (d) instructors, including identification number, name, department, and title.\" Also: \"the enrollment of students in courses and grades awarded to students in each course they are enrolled for must be appropriately modeled. ... Document all assumptions that you make about the mapping constraints.\"",
      "Suggested solution (ours, no model answer on the slides): entities <b>COURSE, OFFERING</b> (weak, depends on COURSE), <b>STUDENT, INSTRUCTOR</b>. Relationships: OFFERED_AS 1:N, TEACHES N:M (\"instructor(s)\"), ENROLLS N:M with the attribute <b>grade</b>, PREREQUISITE N:M recursive on COURSE. Full text in Q&amp;A.",
      "<b>Assignment of Lab 9</b>: search for how an Air Reservation System works and draw its ERD. It is open, so any reasonable model with stated assumptions is acceptable; a suggested one is in Q&amp;A.",
      "<b>Lab checklist</b>: create a database; three or more tables with right types; a primary key in each; a one-to-many relationship; a form with working buttons; one select, one append, one delete and one update query; a query button; a report."
     ]
    }
   ],
   "cards": [
    [
     "Database (lab definition)",
     "A collection of data organized in a manner that allows access, retrieval, and use of that data."
    ],
    [
     "DBMS: what does it let you do?",
     "Create a database; add, change, and delete data; ask and answer questions concerning the data; create forms and reports using the data."
    ],
    [
     "The four major objects of Access",
     "Tables (store data), Queries (ask questions), Forms (view data), Reports (print data)."
    ],
    [
     "ERD",
     "Entity Relationship Diagram: a structural diagram for use in database design. It shows the major entities within the system scope and the inter-relationships among them."
    ],
    [
     "The eight elements of an ER diagram",
     "Entity, attribute, relationship, weak entity, multivalued attribute, derived attribute, weak relationship, recursive relationship."
    ],
    [
     "Entity: definition and symbol",
     "A thing in the real world with an independent existence: a person, place, event, or object relevant to the system. Rectangle, singular noun."
    ],
    [
     "Attribute: definition and symbol",
     "A property or characteristic of the entity that holds it. Ellipse. It has a name and a type (varchar, int)."
    ],
    [
     "Composite attribute",
     "Can be subdivided into smaller subparts. Ellipse with smaller ellipses, e.g. Registration into State and Number."
    ],
    [
     "Multivalued attribute",
     "Can take a number of values for one entity. Double ellipse, e.g. Color of a car, Location of a department."
    ],
    [
     "Key attribute",
     "Its value uniquely identifies each entity. The name is underlined, e.g. VIN, SSN."
    ],
    [
     "Derived attribute",
     "Its value can be computed. Dashed ellipse, e.g. Age computed from Year."
    ],
    [
     "Relationship: definition and symbol",
     "An association between two or more entities. Diamond, named with a verb phrase."
    ],
    [
     "1:1, 1:N, N:M with the lab examples",
     "1:1 Employee manages Department. 1:N Teacher teaches Section. N:M Student registers for Section."
    ],
    [
     "Recursive relationship",
     "An entity related to itself, e.g. Supervision on EMPLOYEE: 1 Supervisor, N Supervisees."
    ],
    [
     "Weak entity ‡",
     "An entity that cannot be identified by its own attributes and needs its owner. Double rectangle, e.g. DEPENDENT of EMPLOYEE."
    ],
    [
     "Where does a foreign key go in 1:N, and what happens in N:M? ‡",
     "1:N: the key of the 1 side goes into the table of the N side. N:M: a new table with both keys and the attributes of the relationship."
    ],
    [
     "Design View and Datasheet View of a table",
     "Design View: set data types, insert or delete fields, set the primary key. Datasheet View: enter and view the data for the records."
    ],
    [
     "Steps to make a relationship in Access",
     "Database Tools > Relationships > Add the tables > Edit Relationships > Create New > left and right table and column names > OK."
    ],
    [
     "Steps to create a query in Access",
     "Create > Query Design > add the tables > choose the fields and criteria > Run."
    ],
    [
     "Append, delete and update query",
     "Append adds rows to another table (Append To row). Delete removes rows (Delete: Where). Update changes values (Update To row)."
    ],
    [
     "Text box and label",
     "A text box displays data, can be bound to a field, and can show calculated values. A label contains fixed text."
    ],
    [
     "Criteria: Is Null, Date()-1, #2/2/2012#",
     "Missing values; yesterday's date; exactly the date 2/2/2012. Dates go between # signs."
    ]
   ],
   "qa": [
    [
     "What is an entity-relationship diagram, and what is its purpose?",
     "An entity-relationship diagram (ERD, ER diagram or ER model) is a type of structural diagram for use in database design. It uses symbols and connectors to show the major entities within the system scope and the inter-relationships among them: rectangles for entities, ellipses for attributes, diamonds for relationships.\nPurpose: it helps database designers review and verify the links between the tables of a database before building it, and it shows the primary and foreign keys used to link tables.",
     "Sheet 4"
    ],
    [
     "Draw an ERD: Each department has a unique name, a unique number, and a particular employee who manages the department. We keep track of the start date when that employee began managing the department. A department may have several locations.",
     "Lab answer, one entity:\nDEPARTMENT (rectangle) with five ellipses: Name (underlined, key), Number (underlined, key), Location (double ellipse, multivalued because \"several locations\"), Manager, Manager_Start_Date.\nBetter once EMPLOYEE is in the diagram: remove Manager and Manager_Start_Date and draw the diamond MANAGES between EMPLOYEE (1) and DEPARTMENT (1), with the ellipse Start_Date on the diamond and a double line on the DEPARTMENT side (every department has a manager).",
     "Lab sheet 5"
    ],
    [
     "Draw the complete company ERD (departments, projects, employees and dependents): list the entities, attributes, keys, relationships and cardinalities.",
     "Entities:\nDEPARTMENT: Name (key), Number (key), Location (multivalued).\nPROJECT: Name (key), Number (key), Location (simple).\nEMPLOYEE: SSN (key), Name (composite: FName, MI, LName), Address, Salary, Sex, Birthdate.\nDEPENDENT (weak): DName (partial key), Sex, DBirthdate, Relationship.\nRelationships:\nMANAGES: EMPLOYEE 1, DEPARTMENT 1; attribute Start_Date.\nWORKS_FOR: EMPLOYEE N, DEPARTMENT 1.\nCONTROLS: DEPARTMENT 1, PROJECT N.\nWORKS_ON: EMPLOYEE M, PROJECT N; attribute Hours.\nSUPERVISION (recursive): EMPLOYEE 1 as Supervisor, EMPLOYEE N as Supervisee.\nDEPENDENT_OF (weak, double diamond): EMPLOYEE 1, DEPENDENT N.",
     "Lab sheet 6"
    ],
    [
     "Construct an ERD for a university registrar's office (courses, course offerings, students, instructors, enrollment and grades), and state your assumptions.",
     "Suggested solution (ours ‡; the slides give no answer):\nCOURSE: number (key), title, credits, syllabus.\nOFFERING (weak, owner COURSE): year, semester, section number (together the partial key), timings, classroom.\nSTUDENT: student-id (key), name, program.\nINSTRUCTOR: identification number (key), name, department, title.\nRelationships:\nOFFERED_AS (weak): COURSE 1, OFFERING N.\nENROLLS: STUDENT N, OFFERING M; attribute grade.\nTEACHES: INSTRUCTOR N, OFFERING M, because the text says instructor(s).\nPREREQUISITE (recursive): COURSE N, COURSE M; roles main course and prerequisite.\nAssumptions: an offering belongs to exactly one course; a student takes many offerings and gets one grade in each; an offering may have more than one instructor; a course can have several prerequisites and be a prerequisite of several courses.",
     "Lab sheet 8"
    ],
    [
     "Draw an ERD for an Air Reservation System.",
     "Suggested solution (ours ‡; the exercise is open):\nPASSENGER: passenger_id (key), name (composite: first, last), phone (multivalued), passport_no.\nFLIGHT: flight_id (key), departure date and time, arrival date and time, duration (derived).\nAIRPORT: airport_code (key), name, city, country.\nAIRCRAFT: aircraft_id (key), model, capacity.\nRESERVATION: reservation_no (key), booking_date, seat_no, price, status.\nRelationships:\nMAKES: PASSENGER 1, RESERVATION N.\nFOR: FLIGHT 1, RESERVATION N.\nDEPARTS_FROM: AIRPORT 1, FLIGHT N.\nARRIVES_AT: AIRPORT 1, FLIGHT N.\nUSES: AIRCRAFT 1, FLIGHT N.\nAssumptions: one reservation is for one passenger on one flight; FLIGHT means a flight on a given date.",
     "Lab sheet 9"
    ],
    [
     "List the steps to create a new database with a table in Microsoft Access.",
     "1. Start Access.\n2. Click on Blank desktop database.\n3. Under File Name type a name for the database.\n4. To change where it is stored, click the folder icon and select a location.\n5. Click Create.\n6. Access opens Table1 with a key field ID. Click \"Click to Add\", choose the type of the new field and rename it; repeat for every field.\n7. For another table: Create > Table.\nUse Design View to set the types and the primary key, and Datasheet View to enter the records."
    ],
    [
     "How do you create a form for the table department and add a button that deletes a record?",
     "1. Create > Form Wizard.\n2. Choose the table department and move the columns (ID, name, manager, date) to Selected Fields; Next.\n3. Choose the layout (Columnar); Next. Type the form name; Finish.\n4. Home > View > Layout View (or Design View).\n5. Design > Controls > Button, and draw it on the form.\n6. In the Command Button Wizard choose Record Operations, then Delete Record; Next.\n7. Choose Text and type the button name; Next; Finish.\n8. Return to Form View, go to the record you want to delete, click the button and confirm with Yes. It cannot be undone."
    ],
    [
     "Compare select, append, delete and update queries.",
     "Select (the \"create\" slides): displays the fields you choose for the rows that meet the criteria; changes nothing.\nAppend: adds rows to another table; the extra design row is Append To.\nDelete: removes the rows that meet the criteria; the extra design row is Delete: Where.\nUpdate: changes the value of a field in existing rows; the extra design row is Update To.\nAll begin with Create > Query Design and end with Run. The last three change the data: Access shows a warning with the number of rows, and the change cannot be undone."
    ],
    [
     "Write the design and the SQL of a query that changes the department name \"modern\" to \"mmm\".",
     "Create > Query Design > add department > Design tab > Update.\nField: d_name; Table: department; Update To: 'mmm'; Criteria: 'modern'. Click Run, then Yes.\nSQL: UPDATE department SET d_name = 'mmm' WHERE d_name = 'modern';\nOnly rows equal to 'modern' change; 'modern2' stays. (The SQL picture on the slide is incomplete: it has nothing after SET ‡.)",
     "Lab sheet 9"
    ]
   ],
   "quiz": [
    {
     "q": "In an ER diagram, which symbol represents an entity?",
     "o": [
      [
       "Ellipse",
       "An ellipse is the symbol of an attribute, a property of the entity, not of the entity itself."
      ],
      [
       "Diamond",
       "A diamond is the symbol of a relationship, the association between entities."
      ],
      [
       "Rectangle",
       "Correct. Entities are represented by a rectangle and named using singular nouns."
      ],
      [
       "Dashed ellipse",
       "A dashed ellipse marks a derived attribute, one whose value can be computed."
      ]
     ],
     "a": 2
    },
    {
     "q": "A department may have several locations. In the ERD, Location of DEPARTMENT is drawn as:",
     "o": [
      [
       "a double ellipse",
       "Correct. Several values for one department means a multivalued attribute, drawn as a double ellipse."
      ],
      [
       "an ellipse with the name underlined",
       "Underlining marks a key; two departments can share a location, so it does not identify a department."
      ],
      [
       "a dashed ellipse",
       "A dashed ellipse is for a value that is computed; a location is stored, not calculated."
      ],
      [
       "a double rectangle with its own key",
       "A double rectangle is a weak entity; the lab solution keeps Location as an attribute."
      ]
     ],
     "a": 0
    },
    {
     "q": "The age of a car, worked out from its year, is what type of attribute?",
     "o": [
      [
       "Key",
       "A key uniquely identifies each entity; many cars have the same age."
      ],
      [
       "Composite",
       "A composite attribute splits into subparts, as Registration splits into State and Number; age does not split."
      ],
      [
       "Multivalued",
       "A multivalued attribute has several values at once, as Color does; a car has one age."
      ],
      [
       "Derived",
       "Correct. Its value can be computed from another attribute, so it is drawn with a dashed ellipse."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the company description, employee name is given as (first, last, MI). Name is therefore:",
     "o": [
      [
       "a multivalued attribute",
       "Multivalued means several values of the same kind; here there is one name with three different parts."
      ],
      [
       "a composite attribute",
       "Correct. It is subdivided into the smaller subparts FName, MI and LName."
      ],
      [
       "a derived attribute",
       "The name is stored as given; it is not computed from other data."
      ],
      [
       "a key attribute",
       "Two employees can have the same name; the key of EMPLOYEE is SSN."
      ]
     ],
     "a": 1
    },
    {
     "q": "One student can register for many sections, and one section can be registered for by many students. The relationship is:",
     "o": [
      [
       "one-to-one",
       "One-to-one needs a single instance on each side, as in employee manages department."
      ],
      [
       "one-to-many",
       "That would need one of the two questions to answer \"only one\", as with a section and its single teacher."
      ],
      [
       "many-to-many",
       "Correct. The answer is \"many\" from both sides, so N is written on one side and M on the other."
      ],
      [
       "recursive",
       "A recursive relationship links an entity to itself; student and section are two different entities."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the ERD for \"Teacher teaches Section\" (one teacher, many sections), where is the N written?",
     "o": [
      [
       "Beside Teacher",
       "The number beside Teacher says how many teachers one section has, and that is only one."
      ],
      [
       "Beside Section",
       "Correct. One teacher has many sections, so N is written next to Section and 1 next to Teacher."
      ],
      [
       "On both sides",
       "N on both sides would mean a section can have many teachers, which the slide denies."
      ],
      [
       "Inside the diamond",
       "The diamond holds the verb \"teaches\"; the numbers go on the lines beside the entities."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the full company ERD, the attribute Hours is drawn on:",
     "o": [
      [
       "EMPLOYEE",
       "One employee has different hours in each project, so one Hours value on EMPLOYEE is not enough."
      ],
      [
       "PROJECT",
       "One project has many employees with different hours, so it cannot sit on PROJECT."
      ],
      [
       "CONTROLS",
       "CONTROLS joins a department to its projects; it has nothing to do with the work of one employee."
      ],
      [
       "WORKS_ON",
       "Correct. The hours belong to one employee on one project, so they are an attribute of the relationship."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the company ERD, Supervision is an example of:",
     "o": [
      [
       "a recursive relationship",
       "Correct. Both lines go to EMPLOYEE: 1 for the role Supervisor and N for the role Supervisee."
      ],
      [
       "a weak relationship",
       "The weak relationship in this diagram is DEPENDENT_OF, drawn as a double diamond."
      ],
      [
       "a many-to-many relationship",
       "Each employee has one direct supervisor, so it is one-to-many, not many-to-many."
      ],
      [
       "a multivalued attribute",
       "It is a diamond with two roles; the multivalued attribute of the first EMPLOYEE picture was Works_On."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which Access object allows you to print data based on tables or queries that you have created?",
     "o": [
      [
       "Form",
       "A form allows you to view, add and edit data on the screen; printing in an organized page is not its job."
      ],
      [
       "Report",
       "Correct. Reports allow you to print data based on the queries or tables you have created."
      ],
      [
       "Table",
       "A table stores the data; the printed page is built from it."
      ],
      [
       "Query",
       "A query asks questions about the stored data; its result can then be the source of a report."
      ]
     ],
     "a": 1
    },
    {
     "q": "To set the data types and the primary key of a table, open it in:",
     "o": [
      [
       "Datasheet View",
       "Datasheet View is used to enter and view the data for the records."
      ],
      [
       "Form View",
       "Form View is a view of a form, where the user works with records; it cannot change a table's design."
      ],
      [
       "Design View",
       "Correct. Design View is used to set the data types, insert or delete fields, and set the primary key."
      ],
      [
       "Layout View",
       "Layout View is used on a form (or report) to change its look and add controls."
      ]
     ],
     "a": 2
    },
    {
     "q": "When you create a blank desktop database, Access automatically creates:",
     "o": [
      [
       "a table with a key field named ID",
       "Correct. It opens Table1 with the generated key attribute ID, and you add the other fields."
      ],
      [
       "a form for each table",
       "Forms are made by you with Create > Form Wizard after the table exists."
      ],
      [
       "a relationship between two tables",
       "There is only one table at first; relationships are added from Database Tools."
      ],
      [
       "a query named Query1",
       "A query appears only after you use Create > Query Design."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which path opens the window for linking two tables in Access?",
     "o": [
      [
       "Home > View",
       "Home > View switches between Datasheet View and Design View of the open object."
      ],
      [
       "Create > Query Design",
       "This starts a new query; it uses the relationships but is not where they are defined in the lab."
      ],
      [
       "Create > Form Wizard",
       "The Form Wizard builds a form from the columns you choose."
      ],
      [
       "Database Tools > Relationships",
       "Correct. There you add the tables, then Edit Relationships and Create New."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which control should you use for a heading that never changes on a form?",
     "o": [
      [
       "Text box",
       "A text box is for displaying data of a field or a calculated value, which changes from record to record."
      ],
      [
       "Label",
       "Correct. Labels contain fixed text and are used for headings and instructions."
      ],
      [
       "Button",
       "A button is used to interact with the data or objects, for example to delete a record."
      ],
      [
       "Tab control",
       "A tab control creates a series of tab pages that hold other controls."
      ]
     ],
     "a": 1
    },
    {
     "q": "What does the criterion <code>Date()-1</code> select?",
     "o": [
      [
       "Tomorrow's date",
       "Tomorrow is Date()+1; the minus sign goes back one day."
      ],
      [
       "All dates except today",
       "Excluding a date is written with not, for example not Date()."
      ],
      [
       "Yesterday's date",
       "Correct. Date() is today, and subtracting 1 gives yesterday."
      ],
      [
       "Records with no date",
       "Missing values are found with Is Null; Date()-1 looks for one real date."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which query type changes the value of a field in rows that already exist?",
     "o": [
      [
       "Update",
       "Correct. You put the new value in the Update To row and the condition in Criteria."
      ],
      [
       "Append",
       "Append adds new rows to another table; it does not edit the old ones."
      ],
      [
       "Delete",
       "Delete removes whole rows that match the criteria; it does not change one field."
      ],
      [
       "Select",
       "A select query only displays data; nothing stored is changed."
      ]
     ],
     "a": 0
    },
    {
     "q": "An ERD shows primary and foreign keys, which are the columns used to link tables.",
     "o": [
      [
       "True",
       "Correct. The ERD lab states this: the keys are the columns that link one table to another."
      ],
      [
       "False",
       "The statement is the slide's own sentence; the Online Sales ERD marks these columns PK and FK."
      ]
     ],
     "a": 0
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Summer Exam 2026/2027",
   "meta": "1st term · 2 hours · 60 marks · CS104 · Dr. Mohamed Awad, Dr. Mona Lagosha",
   "note": "Typed from a retyped PDF, not from a photo of the printed sheet, so there is no exam-office stamp to confirm it. The header, the four questions, the marks (10 + 15 + 15 + 20 = 60) and three questions repeated word for word from older finals fit a real paper. The header says both '1st Term' and 'Summer written Exam'. No official key: the students' summary in the same file is only a list of important points. All answers are ours, from the lectures.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> A company sells electronic devices to customers. Explain how the five basic activities of an Information System (Input, Processing, Storage, Output, and Feedback) are performed in this company. Support your answer with a labeled diagram. <i>(5 marks)</i>",
       "ans": "<b>Definition.</b> An information system (IS) is a set of interrelated components that collect (input), manipulate (process), store and disseminate (output) data and information, and provide feedback to meet an objective (L1, What is an Information System?).<br><br><b>The five activities in a company that sells electronic devices:</b><br><b>1. Input</b> (gathering and capturing raw data): a customer buys two laptops. The salesperson, or the website form, enters the product code, the quantity, the price and the customer's details.<br><b>2. Processing</b> (converting data into useful outputs): the system calculates the total price, adds tax or discount, and subtracts two units from the stock.<br><b>3. Storage</b> (keeping data and information for later use): the sale, the invoice number, the payment and the new stock quantity are saved in the sales and inventory databases.<br><b>4. Output</b> (producing useful information, usually documents and reports): a receipt for the customer, and sales and inventory reports for the managers.<br><b>5. Feedback</b> (information from the system used to make changes to input or processing): the monthly report shows that laptop sales fell by 20%, or that the stock is below the minimum, so the manager changes the price or orders new stock.<br><br><b>Labelled diagram</b> (Figure 1.5, with storage added):<pre>   ┌─────── Feedback ───────┐\n   ↓            ↓           │\n Input ──→ Processing ──→ Output\n                ↕\n             Storage</pre>Feedback goes from the output back to the input and to the processing."
      },
      {
       "type": "written",
       "q": "<b>b.</b> What is decision support system (DSS)? Explain with a diagram its components and operation. <i>(5 marks)</i>",
       "ans": "<b>Definition.</b> A decision support system (DSS) is an organized collection of people, procedures, software, databases, and devices that support <b>problem-specific decision making</b> (L2, Information and Decision Support Systems).<br><br><b>Components:</b><br><b>1. Model base:</b> a collection of models used to support a decision maker or user.<br><b>2. Database:</b> a collection of facts and information to assist in decision making.<br><b>3. User interface (dialogue manager):</b> systems and procedures that help decision makers and other users interact with the DSS.<br>Figure 1.11 also shows the software in the middle, the <b>DBMS</b> (manages the database) and the <b>MMS</b>, model management system (manages the model base), plus access to external databases and to the Internet, corporate intranets, extranets and networks.<br><br><b>Operation:</b><br>1. The decision maker asks about a specific problem through the user interface (dialogue manager).<br>2. The DBMS brings the needed facts from the internal database and, if required, from external databases or networks.<br>3. The MMS runs a suitable model from the model base on these facts, for example a what-if calculation.<br>4. The result goes back through the user interface. The user can change the assumptions and try again. The DSS supports the decision; the person takes it.<br><br><b>Diagram</b> (Figure 1.11, Essential DSS Elements):<pre>   Database       Model base\n       ↕              ↕\n ┌────────────┬────────────┐\n │    DBMS    │    MMS     │\n └────────────┴────────────┘\n    ↕            ↕         ↕\n   [A]          [B]       [C]\n [A] access to Internet,\n     networks, other systems\n [B] user interface (dialogue\n     manager) ↔ decision maker\n [C] external database access\n     ↔ external database</pre>"
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> What is an operating system? Draw a diagram showing its relationship to application software and hardware. Explain three operating system functions. <i>(5 marks)</i>",
       "ans": "<b>Definition.</b> An operating system (OS) is a set of programs that control the hardware and act as an interface with applications (L6, Systems Software: Operating Systems).<br><br><b>Diagram</b> (Figure 4.4: the OS and other systems software is an interface or buffer between application software and hardware):<pre>        Users\n          ↕\n  Application software\n          ↕   (API)\n    Operating system\n  (and systems software)\n          ↕\n       Hardware</pre>The user works with the application software. The application asks the OS for services through the application program interface (API), and the OS directs the hardware. The results return the same way.<br><br><b>Three functions, explained</b> (any three of the eight):<br><b>1. Memory management:</b> controls how memory is accessed and maximizes available memory and storage.<br><b>2. Managing processing tasks:</b> multitasking (more than one program running at the same time), time-sharing (more than one person using a computer system at the same time), multiprocessing (running a program on more than one CPU) and scalability (handling an increasing number of concurrent users smoothly).<br><b>3. File management:</b> ensures that files in secondary storage are available when needed and protected from access by unauthorized users.<br><br><b>The full list:</b> control common computer hardware functions; provide a user interface and input/output management; provide a degree of hardware independence; manage system memory; manage processing tasks; provide networking capability; control access to system resources; manage files."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Explain the difference between Groupware and Workgroup Application Software. Support your answer with examples for each one. <i>(5 marks)</i>",
       "ans": "<b>Workgroup application software</b> is software that supports teamwork, whether people are in the same location or dispersed around the world. <b>Groupware</b> is software that helps groups of people work together more efficiently and effectively (L7, Workgroup Application Software).<br><br><b>The difference:</b><br>• <b>Scope:</b> workgroup application software is the wide category: any application that serves the workgroup sphere of influence and lets its members share work and resources to reach common goals. Groupware is the part of it made specifically for communication and collaboration between the members.<br>• <b>Focus:</b> workgroup software focuses on the shared task and shared resources. Groupware focuses on the people: messages, meetings, calendars and shared discussion, even when they are in different places.<br>• <b>Relation:</b> every groupware product is workgroup application software, but not every workgroup application is groupware.<br><br><b>Examples:</b><br>• Workgroup application software: electronic mail, group scheduling and shared work (Table 4.1); a shared document or project file on the team's server ‡.<br>• Groupware: Microsoft Exchange Server, which has groupware and e-mail features (lecture example); Microsoft Teams, Google Workspace ‡.<br><br>Note: the lecture defines the two terms side by side and does not list differences, so this comparison is built from the two definitions."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Compare between primary and secondary storage in terms of function, typical speed, and the effect of power loss. Give examples of each type. <i>(5 marks)</i>",
       "ans": "<b>Primary storage (main memory):</b><br>• <b>Function:</b> closely associated with the CPU. It holds the program instructions and data being used now, and rapidly provides them to the CPU (L4, Memory Characteristics and Functions).<br>• <b>Typical speed:</b> very fast; access takes nanoseconds (billionths of a second) ‡.<br>• <b>Effect of power loss:</b> RAM is temporary and volatile, so its contents are lost. ROM is nonvolatile and keeps its contents.<br>• <b>Examples:</b> RAM (SRAM, DRAM, SDRAM), ROM (PROM, EPROM), cache memory.<br><br><b>Secondary storage:</b><br>• <b>Function:</b> keeps programs and data for a long time, until they are needed. Compared with memory it offers nonvolatility, greater capacity and greater economy (L5, Secondary Storage).<br>• <b>Typical speed:</b> much slower; milliseconds for a hard disk ‡, faster for flash and solid state devices, slowest for magnetic tape because access is sequential.<br>• <b>Effect of power loss:</b> none. It is nonvolatile, so the data stays.<br>• <b>Examples:</b> magnetic tapes, magnetic disks (hard disk), RAID, optical disks (CD-R, CD-RW, DVD), flash memory and memory cards.<br><br><b>In one line:</b> primary storage is small, fast and (RAM) volatile, for the work of now; secondary storage is large, cheap, slower and nonvolatile, for keeping."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> How would you define the terms: database - database management system. Draw a diagram showing a relationship between database, applications software and users. <i>(5 marks)</i>",
       "ans": "<b>Database:</b> an organized collection of data or related data (in the hierarchy of data: a collection of integrated and related files).<br><b>Database management system (DBMS):</b> a group of programs that manipulate the database and provide an interface between the database and its users and other application programs (L8, Why Learn About Database Systems).<br><br><b>Diagram</b> (Figure 5.4, The Database Approach to Data Management):<pre>  ┌──────────┐\n  │ Database │\n  └──────────┘\n       ↕\n  ┌──────────┐\n  │   DBMS   │  (interface)\n  └──────────┘\n       ↕\n  Application programs\n  (payroll, invoicing,\n   inventory control)\n       ↕\n  Users (reports)</pre><b>Reading it:</b> users work with application programs. The programs never touch the data files directly: they request the data through the DBMS, and the DBMS stores, finds and returns it. One pool of related data is shared by many programs.<br><b>Example:</b> the students' data is the database; Microsoft Access or Oracle is the DBMS."
      },
      {
       "type": "written",
       "q": "<b>b.</b> In the hierarchy of data, what is the difference between a data attribute and a data item? Give examples of each one. <i>(5 marks)</i>",
       "ans": "<b>Data attribute:</b> a characteristic of an entity (it is the field, the column of the table).<br><b>Data item:</b> the specific value of an attribute (what is written in one cell) (L8, Data Entities, Attributes, and Keys).<br><br><b>Difference:</b> the attribute is the name of the property and is the same for all the records; the data item is its value for one record and changes from one record to the next.<br><br><b>Examples</b> (Figure 5.2, the Employee entity):<br>• Attribute: Last name. Data items: Johns, Buckley, Fiske.<br>• Attribute: Hire date. Data items: 10-07-1997, 02-17-1979, 01-05-1985.<br>• Attribute: Dept. number. Data items: 257, 632, 598."
      },
      {
       "type": "written",
       "q": "<b>c.</b> What is meant by network topology. Briefly discuss its types. <i>(5 marks)</i>",
       "ans": "<b>Network topology</b> is the shape or structure of a network, including the arrangement of the communication links and hardware devices on the network (L10, Network Topology).<br><br><b>Types.</b> The three most common topologies in use today are star, bus and mesh:<br><br><b>1. Star:</b> all network devices connect to one another through a single central device called the <b>hub node</b>. A failure in any link isolates only the device on that link. If the hub fails, no device on the network can communicate.<pre> Star     PC   PC\n            \\ /\n      PC ── HUB ── PC\n            / \\\n          PC   PC</pre><b>2. Bus:</b> all network devices are connected to a common <b>backbone</b> that serves as a shared communications medium. A device sends a broadcast message; all devices can see it, but only the intended recipient accepts and processes it. A break in the bus cable stops all transmission.<pre> Bus   PC    PC    PC\n       │     │     │\n   ════╧══╤══╧══╤══╧════ backbone\n          │     │\n          PC    PC</pre><b>3. Mesh:</b> uses multiple access points to link devices that speak to each other across a large area. Messages can go around a blocked path by hopping from node to node. It is very robust: if one node fails, the others can still communicate.<pre> Mesh   PC ──── PC\n        │ \\   / │\n        │   ╳   │\n        │ /   \\ │\n        PC ──── PC</pre><b>Also in the lecture slides</b> (Network Topologies and Types: ring, bus, hierarchical, star, hybrid):<br><b>4. Ring:</b> the devices form a closed circle and data travels in one direction; a break in the ring can disable the entire network.<pre> Ring   PC ──→ PC\n        ↑      ↓\n        PC ←── PC</pre><b>5. Hierarchical (tree):</b> the devices are arranged in levels, like the branches of a tree. <b>6. Hybrid:</b> a combination of two or more topologies ‡."
      }
     ]
    },
    {
     "title": "Question 4 · Select the most appropriate answer",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "What is the main purpose of an Information System?",
       "o": [
        "to manufacture computer hardware",
        "To provide electricity to computers",
        "to collect, process, store, and distribute information",
        "to replace all employees"
       ],
       "a": 2,
       "why": "An information system collects, manipulates, stores and disseminates data and information, with feedback, to meet an objective (L1, What is an Information System?).",
       "ow": [
        "Manufacturing hardware is the work of a factory; an IS uses hardware as one of its components.",
        "Electricity is a utility that any device needs; it is not an activity of an information system.",
        null,
        "People are the most important element of a CBIS, so the purpose is to help employees, not to replace all of them."
       ]
      },
      {
       "type": "mcq",
       "q": "Which information system supports routine daily business transactions?",
       "o": [
        "TPS",
        "DSS",
        "ESS",
        "Expert System"
       ],
       "a": 0,
       "why": "A transaction processing system (TPS) records the completed business transactions of every day, such as sales and payroll (L2, Enterprise Systems).",
       "ow": [
        null,
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "An executive support system (ESS) helps senior managers with top-level decisions ‡; it does not process daily operations.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
       ]
      },
      {
       "type": "mcq",
       "q": "What does E-Commerce mean?",
       "o": [
        "Electronic communication only",
        "Buying and selling products and services electronically",
        "Electronic manufacturing",
        "Computer programming"
       ],
       "a": 1,
       "why": "E-commerce is any business transaction executed electronically, so it means buying and selling products and services electronically (L2, Electronic and Mobile Commerce).",
       "ow": [
        "Sending e-mails or messages is communication; without a business transaction it is not commerce.",
        null,
        "Manufacturing is making goods; the online management of it would belong to e-business, not e-commerce.",
        "Programming is writing instructions for a computer; it is not a trade between two parties."
       ]
      },
      {
       "type": "mcq",
       "q": "Which technology allows computers to identify objects using radio waves?",
       "o": [
        "GPS",
        "OCR",
        "RFID",
        "MICR"
       ],
       "a": 2,
       "why": "RFID stands for Radio Frequency Identification: a tag on the object sends its identifier by radio to a reader, with no contact and no line of sight (L5, Input Devices).",
       "ow": [
        "GPS uses satellite signals to find a location; it does not identify a tagged object ‡.",
        "OCR (optical character recognition) reads printed characters with light, so it needs to see the text.",
        null,
        "MICR reads characters printed in magnetic ink, such as the numbers at the bottom of a bank check."
       ]
      },
      {
       "type": "mcq",
       "q": "Which device is primarily used to enter printed text into a computer?",
       "o": [
        "monitor",
        "printer",
        "speaker",
        "scanner"
       ],
       "a": 3,
       "why": "Scanning devices are input devices that capture printed text and images and turn them into digital data (L5, Input Devices).",
       "ow": [
        "A monitor is an output device: it displays information from the computer to the user.",
        "A printer works in the opposite direction: it puts text from the computer onto paper.",
        "A speaker is an output device for sound and has nothing to do with printed text.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is an example of application software?",
       "o": [
        "Linux",
        "Device driver",
        "Microsoft Excel",
        "BIOS"
       ],
       "a": 2,
       "why": "Microsoft Excel is a spreadsheet program, one of the personal application software examples (L7, Table 4.8): it helps the user to do a task.",
       "ow": [
        "Linux is an operating system, so it is system software.",
        "A device driver lets the operating system control a piece of hardware, so it belongs to system software.",
        null,
        "BIOS is the built-in start-up program kept in ROM that prepares the hardware, so it is system-level software ‡."
       ]
      },
      {
       "type": "mcq",
       "q": "Which storage device uses laser technology to read and write data?",
       "o": [
        "Magnetic disk",
        "Optical disk",
        "RAM",
        "Flash memory"
       ],
       "a": 1,
       "why": "Optical storage devices (CD, DVD) use lasers to read and write data (L5, Optical Secondary Storage Devices).",
       "ow": [
        "A magnetic disk stores data on rotating disks coated with magnetic material, using magnetism and not light.",
        null,
        "RAM is a set of electronic memory chips; it is primary storage and is volatile.",
        "Flash memory is solid state: it stores data in memory chips with no laser and no moving parts."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main function of a Database Management System (DBMS)?",
       "o": [
        "Manage and organize data",
        "Design computer hardware",
        "Increase monitor resolution",
        "Control electrical power"
       ],
       "a": 0,
       "why": "A DBMS is a group of programs that manipulate the database and provide an interface between it and its users and application programs (L8), so its main function is to manage and organize data.",
       "ow": [
        null,
        "Designing hardware is engineering work; the DBMS is software and works only on data.",
        "Monitor resolution depends on the display and its settings, not on the DBMS.",
        "Electrical power is controlled by the power supply hardware, not by data management software."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a primary key?",
       "o": [
        "An attribute that contains duplicate values",
        "A field containing only images",
        "An attribute that uniquely identifies each record",
        "A field that stores temporary data"
       ],
       "a": 2,
       "why": "A primary key is a field or set of fields that uniquely identifies the record (L8, Data Entities, Attributes, and Keys).",
       "ow": [
        "Duplicate values make it impossible to know which record is meant, the exact opposite of a key.",
        "The type of content does not make a key; an image field does not identify records.",
        null,
        "A key must be stable and stay with the record; temporary data cannot identify it."
       ]
      },
      {
       "type": "mcq",
       "q": "Which software allows multiple users to communicate and collaborate?",
       "o": [
        "Groupware",
        "BIOS",
        "Compiler",
        "Antivirus only"
       ],
       "a": 0,
       "why": "Groupware is software that helps groups of people work together more efficiently and effectively (L7, Workgroup Application Software).",
       "ow": [
        null,
        "BIOS only starts the computer and prepares its hardware ‡; no users communicate through it.",
        "A compiler converts a programmer's source code into machine-language instructions; it is not for teamwork.",
        "An antivirus is a utility that detects and removes viruses; it protects a computer, it does not connect people."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main purpose of a Management Information System (MIS)?",
       "o": [
        "Support routine transaction processing only",
        "Provide reports and information to managers",
        "Manufacture computers",
        "Replace database systems"
       ],
       "a": 1,
       "why": "An MIS provides routine information (reports) to managers and decision makers (L2, Information and Decision Support Systems).",
       "ow": [
        "Processing routine transactions is the job of the TPS; the word 'routine' in the MIS definition describes the information, not transactions.",
        null,
        "Manufacturing computers is an industry, not something an information system for managers does.",
        "An MIS uses databases as one of its parts (people, procedures, software, databases, devices), so it cannot replace them."
       ]
      },
      {
       "type": "mcq",
       "q": "Which device is commonly used at supermarket checkout counters to read product codes?",
       "o": [
        "Barcode scanner",
        "Plotter",
        "Joystick",
        "Microphone"
       ],
       "a": 0,
       "why": "A bar-code scanner is an input device that captures and reads the information contained in a bar code (L5, Input Devices), as at a supermarket checkout.",
       "ow": [
        null,
        "A plotter is an output device that draws large designs and maps on paper.",
        "A joystick is an input device for moving objects on the screen, mostly in games; it reads no codes ‡.",
        "A microphone captures sound for speech recognition, not printed product codes."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is an example of cloud computing?",
       "o": [
        "Saving all files only on a local hard disk",
        "Using Google Drive to store files online",
        "Printing documents",
        "Installing RAM"
       ],
       "a": 1,
       "why": "Cloud computing uses giant clusters of computers that serve as a host and are reached over the Internet (L4, Cloud computing). Google Drive stores your files on such servers (storage as a service).",
       "ow": [
        "A local hard disk is attached storage inside your own computer, the opposite of using the cloud.",
        null,
        "Printing is an output operation on a local device; no remote computing resources are used.",
        "Installing RAM upgrades the hardware of one computer; it does not provide a service over the Internet."
       ]
      },
      {
       "type": "mcq",
       "q": "The use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem is called:",
       "o": [
        "parallel computing",
        "massively parallel processing",
        "multicore processing",
        "grid computing"
       ],
       "a": 3,
       "why": "Grid computing is the use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem (L4, Grid computing).",
       "ow": [
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Massively parallel processing links hundreds or thousands of processors, each with its own bus, memory, disks and OS copy, to operate in parallel; it does not match this definition.",
        "Multicore combines two or more independent processors (cores) inside one single computer, not many separate computers.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The element which speeds processing by executing specific types of instructions while the CPU works on another. Operations performed by it may be floating-point arithmetic, graphics, signal processing, string processing, cryptography processing activity is called:",
       "o": [
        "parallel computing",
        "Multiprocessing",
        "coprocessor",
        "parallel processing"
       ],
       "a": 2,
       "why": "A coprocessor speeds processing by executing specific types of instructions while the CPU works on another processing activity (L4, Multiprocessing). The question asks for an element, a chip, not a technique.",
       "ow": [
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        null,
        "Parallel processing spreads one task over multiple processors at the same time; it is a way of working, not the item described."
       ]
      },
      {
       "type": "mcq",
       "q": "Because the DBMS is responsible for providing access to a database, one of the first steps in installing and using a relational database involves “telling” the DBMS the logical and physical structure of the data and relationships among the data in the database. This description of an entire database is called:",
       "o": [
        "schema",
        "data dictionary",
        "data description",
        "database administration"
       ],
       "a": 0,
       "why": "A schema is used to describe the entire database (L8, Providing a User View). The words 'description of an entire database' point to it; a data dictionary describes each data element.",
       "ow": [
        null,
        "A data dictionary is a detailed description of all the data used in the database (each data element: name, type, value range). It documents the elements; the overall structure given to the DBMS is the schema.",
        "\"Data description\" is not a term the lectures define; the description of the entire database has its own name, schema.",
        "Database administration is the work of the DBA who directs all activities related to the database; it is a job, not a description."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the relationship between Information Systems and organizations?",
       "o": [
        "Information systems have no effect on organizations.",
        "organizations use information systems to improve business operations.",
        "Information systems only support computer technicians.",
        "organizations cannot operate without the Internet."
       ],
       "a": 1,
       "why": "Businesses can use information systems to increase revenues and reduce costs (L1, Introduction), so organizations use them to improve business operations. The topic belongs to Chapter 2 (L3).",
       "ow": [
        "Information systems increase revenues, reduce costs and support decisions, so they clearly affect the organization.",
        null,
        "They are used by sales representatives, managers, financial advisors and many others, not only by technicians.",
        "This is an exaggeration and it speaks about the Internet, not about information systems; an IS can even be manual."
       ]
      },
      {
       "type": "mcq",
       "q": "What is organizational culture?",
       "o": [
        "shared values, beliefs, and behaviors within an organization",
        "the computer equipment used by employees",
        "the organization's financial reports",
        "The number of employees in a company"
       ],
       "a": 0,
       "why": "Organizational culture is the set of major understandings and assumptions shared within an organization, which influences its information systems (exam revision points for Chapter 2; L3). Shared values, beliefs and behaviors express the same idea.",
       "ow": [
        null,
        "Computer equipment is hardware, a physical component of a CBIS, not a set of shared ideas.",
        "Financial reports are an output of an information system, not the values of the people.",
        "The number of employees measures the size of the company and says nothing about how people think and behave."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is an example of a competitive advantage provided by Information Systems?",
       "o": [
        "increasing processing delays",
        "reducing communication between departments",
        "increasing manual paperwork",
        "improving customer service and reducing costs"
       ],
       "a": 3,
       "why": "A competitive advantage is a significant, long-term benefit to a company over its competitors (Chapter 2; L3). Better customer service at lower cost gives exactly that.",
       "ow": [
        "Longer delays make the service worse, so they help the competitors.",
        "Information systems should improve communication between departments; reducing it is a disadvantage.",
        "More manual paperwork means more time, cost and errors, the problem that an IS removes.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A company introduces an Information System that connects its sales, accounting, inventory, and human resources departments. What type of system is this?",
       "o": [
        "TPS",
        "ERP",
        "Word Processor",
        "Operating System"
       ],
       "a": 1,
       "why": "Enterprise resource planning (ERP) is a set of integrated programs that manages the vital business operations of the entire organization (L2, Enterprise Systems). The word 'connects' several departments is the clue.",
       "ow": [
        "A TPS records completed transactions, usually of one area such as payroll or sales; it does not integrate all the departments.",
        null,
        "A word processor is personal application software for writing documents.",
        "An operating system controls the computer hardware; it does not manage business departments."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2025/2026",
   "meta": "1st term · 2 hours · 60 marks · CS104 · Dr. Mohamed Awad, Dr. Mona Samir",
   "note": "Typed from two clear photos of the printed paper (dated February 2026). No official key; there are faint pencil dashes near some letters that belong to a student and were not used. All answers are ours, from the lectures. Question 4, item 18 is printed without its blank ('called the of the language'); it is the question of the older papers, called ____ the of the language.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "12 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> What is the difference between Information System (IS) and Information Technology (IT)? <i>(4 marks)</i>",
       "ans": "<b>Information system (IS):</b> a set of interrelated components that collect, manipulate, store and disseminate data and information, and provide a feedback mechanism to meet an objective (L1). A computer-based IS has six components: hardware, software, databases, telecommunications (networks), <b>people</b> and <b>procedures</b>.<br><br><b>Information technology (IT):</b> the technology part: the hardware, software, databases and telecommunications (networks) used to store, process and move data ‡.<br><br><b>Differences:</b><br>• <b>Scope:</b> IT is a part of the IS. IS = IT + people + procedures ‡.<br>• <b>Focus:</b> IS is about how the organization uses information to reach its goals; IT is about building, running and maintaining the tools ‡.<br>• <b>Computer needed?</b> an IS can be manual or computerized; IT is always about computers and networks ‡.<br>• <b>Example:</b> the servers, the database software and the network of a university are IT. The course registration system, with its employees, students, rules and reports, is an IS."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Briefly describe the differences among transaction processing systems, management information systems, and enterprise resource planning systems. <i>(4 marks)</i>",
       "ans": "<b>TPS (transaction processing system):</b> an organized collection of people, procedures, software, databases, and devices used to <b>record completed business transactions</b>. Used in the daily operations. Example: a payroll system takes hours worked and pay rate and produces the pay checks.<br><br><b>MIS (management information system):</b> an organized collection of people, procedures, software, databases, and devices that <b>provides routine information to managers and decision makers</b>. Its input is mostly the data already recorded by the TPS. Example: a monthly sales report.<br><br><b>ERP (enterprise resource planning):</b> a <b>set of integrated programs that manages the vital business operations</b> for an entire multisite, global organization. Example: one system for sales, inventory, accounting and human resources (L2, Enterprise Systems).<br><br><b>Differences:</b><br>• <b>Purpose:</b> TPS records, MIS reports, ERP integrates and runs the whole business.<br>• <b>Users:</b> TPS: operational employees ‡; MIS: managers and decision makers; ERP: all the departments and sites.<br>• <b>Output:</b> TPS: records, invoices, pay checks; MIS: routine reports; ERP: one shared, up-to-date picture of the organization ‡."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Compare between E-commerce and E-business <i>(4 marks)</i>",
       "ans": "<b>E-commerce:</b> any business transaction executed electronically between companies (B2B), companies and consumers (B2C), consumers and other consumers (C2C), business and the public sector, or consumers and the public sector. It involves the exchange of money for goods and services over electronic networks.<br><br><b>E-business:</b> uses information systems and the Internet to perform <b>all</b> business-related tasks and functions (L2, Electronic and Mobile Commerce).<br><br><b>Differences:</b><br>• <b>Scope:</b> e-commerce is narrower, only buying and selling transactions. E-business is broader and goes beyond e-commerce.<br>• <b>Activities:</b> e-commerce: outward-facing work, namely sales, marketing, order taking, delivery, procurement of goods and services, customer service. E-business: all of these plus the inside work, namely accounting, finance, manufacturing and human resources (Figure 1.8).<br>• <b>Who is involved:</b> e-commerce faces outward (customers, suppliers, partners). E-business also covers the work inside the organization.<br>• <b>Relation:</b> e-commerce is a part of e-business.<br>• <b>Example:</b> buying a phone from an online shop is e-commerce. The shop managing its employees, stock and accounts online is e-business."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "12 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Explain briefly how an instruction be executed in computer. <i>(4 marks)</i>",
       "ans": "The CPU executes every instruction in a <b>machine cycle of four steps</b> (L4, Hardware Components in Action):<br><br><b>Instruction phase (I-Time):</b><br><b>Step 1: Fetch instruction.</b> The control unit gets the next instruction, and the needed data, from memory.<br><b>Step 2: Decode instruction.</b> The control unit interprets the instruction and sends the needed data and signals to the right place (registers, ALU).<br><br><b>Execution phase (E-Time):</b><br><b>Step 3: Execute instruction.</b> The ALU carries out the instruction: a mathematical calculation or a logical comparison.<br><b>Step 4: Store results.</b> The result is stored in registers or memory.<br><br>Then the cycle repeats for the next instruction. The time to do it is the machine cycle time, measured in nanoseconds or picoseconds, or as MIPS (millions of instructions per second).<pre>      Processing device (CPU)\n ┌───────────────┬──────────────┐\n │ Control unit  │     ALU      │\n │ (2) Decode    │ (3) Execute  │\n │    I-Time     │    E-Time    │\n ├───────────────┴──────────────┤\n │ (1) Fetch  Registers (4)Store│\n └───↑──────────────────────↓───┘\n ┌──────────────────────────────┐\n │            Memory            │\n └──────────────────────────────┘</pre>"
      },
      {
       "type": "written",
       "q": "<b>b.</b> What is the role of the utility programs in computer system? state types and give an example for each type. <i>(4 marks)</i>",
       "ans": "<b>Role.</b> Utility programs are systems software that help to <b>perform maintenance or correct problems</b> with a computer system (L6, Utility Programs).<br><br><b>Types, with an example of each</b> (the types are from the lecture; the products marked ‡ are common examples):<br>1. <b>Hardware utilities:</b> check and maintain the disks and other devices. Example: Windows Disk Defragmenter ‡.<br>2. <b>Virus-detection and recovery utilities:</b> find and remove viruses. Example: AVG Anti-Virus (Table 4.13).<br>3. <b>File-compression utilities:</b> reduce file size to save space and time. Example: WinZip ‡.<br>4. <b>Spam and pop-up blocker utilities:</b> stop unwanted mail and windows. Example: the pop-up blocker of a Web browser ‡.<br>5. <b>Network and Internet utilities:</b> monitor the network and test connections. Example: the ping command ‡.<br>6. <b>Server and mainframe utilities:</b> monitor and tune large computers. Example: IBM Tivoli tools ‡.<br>7. <b>Other utilities:</b> manage and protect corporate documents, help people with visual disabilities use the Internet (a screen reader ‡), monitor employees, search for files and documents (Windows Search ‡)."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Compare between Proprietary software and Off-the-shelf software and give an example for each type. <i>(4 marks)</i>",
       "ans": "<b>Proprietary software:</b> one-of-a-kind software designed for a specific application and <b>owned by the company, organization, or person that uses it</b>. It can give a company a competitive advantage by providing services or solving problems in a unique manner.<br><br><b>Off-the-shelf software:</b> software <b>produced by software vendors</b> to address needs that are common across businesses, organizations, or individuals. It is ready-made for the mass market (L7, Overview of Application Software).<br><br><b>Comparison (Table 4.7):</b><br>• <b>Fit:</b> proprietary: you get exactly what you need in features and reports, and can modify it more easily. Off-the-shelf: it may lack important features, or you may pay for features you never use.<br>• <b>Time and cost:</b> proprietary: takes a long time and significant resources to develop. Off-the-shelf: lower initial cost, because the vendor spreads the development cost across many customers.<br>• <b>Quality and support:</b> proprietary: the in-house staff may be hard-pressed to provide ongoing support. Off-the-shelf: likely to be of high quality, because many customer firms have tested it and helped identify its bugs.<br><br><b>Examples:</b> proprietary: the custom software that Amazon.com uses on its own Web site to help visitors find items. Off-the-shelf: Microsoft Office, or the ready-made payroll package that Amazon.com uses like many other businesses.<br><br><b>Note:</b> the slides also use the word proprietary in a second sense, software whose source code is not publicly available (they list Windows, macOS, Internet Explorer and Google Earth). For a comparison with off-the-shelf software use the first sense."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "8 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> State the types of operations to manipulate the data in database. <i>(4 marks)</i>",
       "ans": "The <b>four basic data manipulations</b> in the relational database model (L8, Manipulating data):<br><br><b>1. Selecting:</b> eliminates <b>rows</b> according to certain criteria. Example: show only the students of level 1.<br><b>2. Projecting:</b> eliminates <b>columns</b> in a table. Example: show only the name and phone columns.<br><b>3. Joining:</b> combines two or more tables. Example: put the Students table and the Departments table together.<br><b>4. Linking:</b> manipulates two or more tables that share <b>at least one common data attribute</b>. Example: use the department number, found in both tables, to find the manager of each project.<br><br>These operations are written with a data manipulation language (DML); the standard one is SQL."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Define each of the following terms: <b>DDL - Primary key - Domain of an attribute - Schema – Data dictionary</b> <i>(4 marks)</i>",
       "ans": "<b>DDL (data definition language):</b> a collection of instructions and commands used to <b>define and describe data and relationships</b> in a specific database. It allows the database's creator to describe the data and relationships that are to be contained in the schema.<br><br><b>Primary key:</b> a field or set of fields that <b>uniquely identifies</b> the record. Example: employee number.<br><br><b>Domain of an attribute:</b> the <b>allowable values</b> for a data attribute. Example: the domain for gender would be male or female.<br><br><b>Schema:</b> used to describe the <b>entire database</b>. It can be part of the database or a separate schema file.<br><br><b>Data dictionary:</b> a <b>detailed description of all the data</b> used in the database.<br>(L8)"
      }
     ]
    },
    {
     "title": "Question 4 · Select the most appropriate answer",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The main purpose of an information system is to:",
       "o": [
        "store and retrieve data only",
        "eliminate human decision-making",
        "process data into useful information",
        "produce software programs"
       ],
       "a": 2,
       "why": "Processing is converting data into useful outputs, and an IS exists to turn data into information that helps people reach the goals of the organization (L1).",
       "ow": [
        "Storage is only one of the activities; the word 'only' leaves out input, processing, output and feedback.",
        "An IS supports decision makers with information; the decision itself stays with people.",
        null,
        "Producing programs is software development; software is only a component of the IS."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is <i>not</i> a characteristic of good information?",
       "o": [
        "accuracy",
        "relevance",
        "timeliness",
        "complexity"
       ],
       "a": 3,
       "why": "Valuable information must be simple, not overly complex; too much detail causes information overload (L1, Table 1.2, Characteristics of Valuable Information). So complexity is not a good characteristic.",
       "ow": [
        "Accurate (error free) is in the table of characteristics of valuable information.",
        "Relevant (important to the decision maker) is in the table of characteristics.",
        "Timely (delivered when it is needed) is in the table of characteristics.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The software that manages the computer’s basic functions is known as:",
       "o": [
        "application software",
        "database software",
        "system software",
        "utility software"
       ],
       "a": 2,
       "why": "System software controls the hardware and the common computer functions; the operating system is its main part (L6, Overview of Software).",
       "ow": [
        "Application software helps users with their own tasks and depends on system software to reach the hardware.",
        "Database software manages stored data; it does not run the basic functions of the computer.",
        null,
        "Utilities are only the maintenance part of system software; they fix and protect, they do not manage the basic functions."
       ]
      },
      {
       "type": "mcq",
       "q": "A Decision Support System is primarily used to:",
       "o": [
        "process payroll transactions",
        "support unstructured decision-making",
        "replace all human decisions",
        "Store operational data"
       ],
       "a": 1,
       "why": "A DSS supports problem-specific decision making (L2). Such problems are unstructured: there is no fixed routine to solve them, so models and data are used to help the manager.",
       "ow": [
        "Payroll is routine processing done by a TPS (L2, Figure 1.9, A Payroll Transaction Processing System).",
        null,
        "The system supports the decision maker; the word 'support' in its name means the person still decides.",
        "Operational data is stored by the TPS and its database; the DSS only uses data to help with a decision."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is an example of information rather than data?",
       "o": [
        "“average test score is 31”",
        "“35, 42, 29, 18”",
        "“student id: 25462”",
        "“Invoice #1775”"
       ],
       "a": 0,
       "why": "An average is the result of processing raw scores, so it has value beyond the facts themselves (L1). Check: (35 + 42 + 29 + 18) / 4 = 31.",
       "ow": [
        null,
        "These are raw scores with no processing; they are the data from which the average is calculated.",
        "An ID number is a single raw fact that identifies a student; nothing has been organized or processed.",
        "An invoice number is a raw fact, only a label for a document."
       ]
      },
      {
       "type": "mcq",
       "q": "A payroll system is an example of:",
       "o": [
        "decision support system",
        "transaction processing system",
        "executive support system",
        "expert system"
       ],
       "a": 1,
       "why": "Payroll is the lecture's own example of a TPS: hours worked and pay rate go in, payroll checks come out (L2, Figure 1.9).",
       "ow": [
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        null,
        "An executive support system (ESS) helps senior managers with top-level decisions ‡; it does not process daily operations.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes."
       ]
      },
      {
       "type": "mcq",
       "q": "Input devices include all of the following <b>except</b>:",
       "o": [
        "mouse",
        "keyboard",
        "scanner",
        "Printer"
       ],
       "a": 3,
       "why": "A printer is an output device (L5, Output Devices: printers and plotters).",
       "ow": [
        "A mouse is a personal computer input device, so it does belong to the list.",
        "A keyboard is the basic personal computer input device, so it is not the exception.",
        "Scanning devices capture text and images into the computer, so they are input devices.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What does “bit” stand for?",
       "o": [
        "binary item",
        "binary digit",
        "binary information type.",
        "Basic Integer Term"
       ],
       "a": 1,
       "why": "A bit is a binary digit: a circuit that is either on or off (L8, The Hierarchy of Data).",
       "ow": [
        "It is a made-up expansion; the second word is 'digit' because a bit is 0 or 1.",
        null,
        "A bit is not a type of information; it is the smallest unit, one binary digit.",
        "An invented phrase: a bit is not an integer term, and the B stands for binary, not basic."
       ]
      },
      {
       "type": "mcq",
       "q": "Which type of memory provides the fastest access time?",
       "o": [
        "cache memory",
        "hard disk",
        "ROM",
        "RAM"
       ],
       "a": 0,
       "why": "Cache memory is high-speed memory that a processor can access more rapidly than main memory (L4, Types of Memory).",
       "ow": [
        null,
        "A hard disk is secondary storage with moving parts, the slowest of the four.",
        "ROM holds fixed instructions and is made to be permanent, not fast; cache is much faster.",
        "RAM is the main memory, and the definition of cache is that it is reached faster than main memory."
       ]
      },
      {
       "type": "mcq",
       "q": "Which statement best describes parallel processing?",
       "o": [
        "tasks are processed one after another",
        "a single processor performs tasks in serial order",
        "multiple processors handle different parts of a task simultaneously",
        "Tasks are stored temporarily in cache memory"
       ],
       "a": 2,
       "why": "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster (L4, Parallel Computing): the task is divided and its parts are solved at the same time.",
       "ow": [
        "One after another is serial (sequential) processing, the opposite of parallel.",
        "Parallel processing needs multiple processors; one processor in serial order cannot work in parallel.",
        null,
        "This describes storing data in fast memory, not executing a task on several processors."
       ]
      },
      {
       "type": "mcq",
       "q": "A decision support system differs from a management information system mainly because DSS:",
       "o": [
        "is used by lower-level employees",
        "uses data from external as well as internal sources",
        "produces only routine reports",
        "Does not require user input"
       ],
       "a": 1,
       "why": "The DSS figure shows external database access and access to the Internet and other systems beside the internal database (L2, Figure 1.11). An MIS mainly summarizes the organization's own data into routine reports.",
       "ow": [
        "A DSS is for decision makers and managers; lower-level employees mostly work with the TPS.",
        null,
        "Routine reports are what the MIS produces, so this describes the other system.",
        "A DSS needs the user: the dialogue manager exists so that decision makers can interact with it."
       ]
      },
      {
       "type": "mcq",
       "q": "The use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem is called:",
       "o": [
        "parallel computing",
        "massively parallel processing",
        "multicore processing",
        "grid computing"
       ],
       "a": 3,
       "why": "Grid computing is the use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem (L4, Grid computing).",
       "ow": [
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Massively parallel processing links hundreds or thousands of processors, each with its own bus, memory, disks and OS copy, to operate in parallel; it does not match this definition.",
        "Multicore combines two or more independent processors (cores) inside one single computer, not many separate computers.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices",
       "o": [
        "ALU",
        "router",
        "control unit",
        "workstation"
       ],
       "a": 2,
       "why": "The control unit sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices (L4, Hardware Components).",
       "ow": [
        "The ALU performs mathematical calculations and makes logical comparisons; it does not fetch, decode or coordinate.",
        "A router is a network device that connects networks; it is not a part of the CPU at all.",
        null,
        "A workstation is a type of computer system, not a unit inside the CPU that decodes instructions."
       ]
      },
      {
       "type": "mcq",
       "q": "The element which speeds processing by executing specific types of instructions while the CPU works on another. Operations performed by it may be floating-point arithmetic, graphics, signal processing, string processing, cryptography processing activity is called:",
       "o": [
        "parallel computing",
        "coprocessor",
        "Multiprocessing",
        "parallel processing"
       ],
       "a": 1,
       "why": "A coprocessor speeds processing by executing specific types of instructions while the CPU works on another processing activity (L4, Multiprocessing). The question asks for an element, a chip, not a technique.",
       "ow": [
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        null,
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Parallel processing spreads one task over multiple processors at the same time; it is a way of working, not the item described."
       ]
      },
      {
       "type": "mcq",
       "q": "Software applications use the OS by requesting services through.",
       "o": [
        "integrated development environment",
        "software development kit",
        "utility program",
        "application program interface"
       ],
       "a": 3,
       "why": "The application program interface (API) allows applications to make use of the operating system (L6, Hardware independence, Figure 4.6).",
       "ow": [
        "An integrated development environment (IDE) is a program for writing, testing and debugging code; a finished application does not request OS services through it.",
        "A software development kit (SDK) is a set of tools that programmers use to write software; it is not what the question describes.",
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service is called:",
       "o": [
        "Outsourcing",
        "Reengineering",
        "supply chain",
        "Multitasking"
       ],
       "a": 1,
       "why": "Reengineering (business process redesign) is the fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service (L3). The lecture notes book of 2023/24 says it as the radical redesign of business processes, organizational structures, information systems and values to achieve a breakthrough in business results. The key words are 'radical redesign'.",
       "ow": [
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        null,
        "The supply chain is the path of goods from raw materials to the customer; it is what may be redesigned, not the redesign itself.",
        "Multitasking means more than one program running at the same time on a computer."
       ]
      },
      {
       "type": "mcq",
       "q": "The software that makes its source code available so that others may modify it.",
       "o": [
        "Freeware",
        "Off-the-shelf software",
        "Open-source software",
        "Software in the public domain"
       ],
       "a": 2,
       "why": "Open-source software is freely available to anyone in a form that can be easily modified, so its source code is available (L7, Open-Source Software).",
       "ow": [
        "Freeware costs nothing, but its source code cannot be modified, so free of charge does not mean open.",
        "Off-the-shelf software is a ready-made product that vendors sell for common needs; its source code is not given to the buyer.",
        null,
        "In the lecture, public domain software is shareware and freeware that is in the public domain; the category defined by available, modifiable source code is open-source software."
       ]
      },
      {
       "type": "mcq",
       "q": "Each programming language has its own set of rules, called the of the language.",
       "o": [
        "semantics",
        "virtual",
        "kernel",
        "Syntax"
       ],
       "a": 3,
       "why": "Syntax is a set of rules associated with a programming language (L7, Programming Languages).",
       "ow": [
        "Semantics is the meaning of the statements in a language ‡, not its set of rules.",
        "\"Virtual\" describes something simulated in software, such as a virtual server; it is not a name for language rules.",
        "The kernel is the heart of the operating system: it ties all components of the OS together; it has nothing to do with language rules.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which topology connects all devices to a central device, commonly a switch?",
       "o": [
        "bus",
        "ring",
        "star",
        "mesh"
       ],
       "a": 2,
       "why": "In a star network all network devices connect to one another through a single central device, called the hub node (L10, Network Topology).",
       "ow": [
        "In a bus all devices share one common backbone cable; there is no central device.",
        "In a ring each device connects to the next one in a closed circle, with no center.",
        null,
        "In a mesh the devices are linked to each other by many paths, not through one device."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following best describes a LAN?",
       "o": [
        "A network spanning multiple countries",
        "A network that connects devices within a limited area like a building",
        "A personal short-range network between wearable devices",
        "A satellite-based network"
       ],
       "a": 1,
       "why": "A local area network connects computer systems and devices within a small area, such as an office, home, or several floors in a building (L10, Network Types).",
       "ow": [
        "Connecting large geographic regions or countries is a WAN (wide area network).",
        null,
        "A short-range network close to one person is a PAN (personal area network).",
        "Satellite is a transmission medium used mostly for long distances (WAN); it does not define a LAN."
       ]
      }
     ]
    },
    {
     "title": "Question 5 · True or False",
     "marks": "8 marks",
     "items": [
      {
       "type": "tf",
       "q": "Data are raw facts that describe the characteristics of an event or object.",
       "a": 0,
       "why": "Data is raw facts (L1); the model answer of the 2022/2023 midterm adds that it represents a person, place, object or event.",
       "ow": [
        null,
        "It would be false only if the sentence said organized facts with added value, which is information."
       ]
      },
      {
       "type": "tf",
       "q": "The database stores the data used by an information system.",
       "a": 0,
       "why": "The database is the organized collection of facts and information of the CBIS (L1, Computer-Based Information Systems), so it is where the data of the system is stored.",
       "ow": [
        null,
        "Databases are one of the six components of a CBIS, and storing its data is exactly their role."
       ]
      },
      {
       "type": "tf",
       "q": "Decision Support Systems use analytical models and data to assist decisions.",
       "a": 0,
       "why": "A DSS includes a model base (models) and a database (facts and information) to support the decision maker (L2, Information and Decision Support Systems).",
       "ow": [
        null,
        "The two parts named, models and data, are really the model base and the database of a DSS."
       ]
      },
      {
       "type": "tf",
       "q": "Information systems can provide organizations with a competitive advantage.",
       "a": 0,
       "why": "An information system can increase revenues, reduce costs and improve service, which can give a long-term benefit over competitors (L1, Introduction; Chapter 2, L3). The software lecture says the same about proprietary software.",
       "ow": [
        null,
        "The course says the opposite: better service and lower cost through an IS are the examples of competitive advantage."
       ]
      },
      {
       "type": "tf",
       "q": "Only large corporations use information systems.",
       "a": 1,
       "why": "Information systems are used by people and organizations of every size: sales representatives, managers, financial advisors, ATMs, course reservation systems (L1). The word 'Only' makes it false.",
       "ow": [
        "A small shop that records its sales already uses an information system, and an IS can even be manual.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "IS usage has no impact on customer service.",
       "a": 1,
       "why": "Information systems can improve productivity and provide better service (L4, Why Learn About Hardware?), and better customer service is a typical benefit of an IS.",
       "ow": [
        "Online ordering, order tracking and extranets for customers all change the service, so 'no impact' cannot be right.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Value chain is a series of activities that an organization performs to transform inputs into outputs in such a way that the value of the input is increased.",
       "a": 0,
       "why": "This is, word for word, the definition of the value chain in the lecture notes book of 2023/24 (Chapter 2, L3): each activity adds value to the input until it becomes the output.",
       "ow": [
        null,
        "Nothing in the sentence was changed from the definition: a series of activities, inputs to outputs, and value increased."
       ]
      },
      {
       "type": "tf",
       "q": "Primary activities of supply chain management include inbound logistics, operations, outbound logistics, marketing and sales, and service.",
       "a": 0,
       "why": "These are the five primary activities (Chapter 2, L3). The lecture notes book of 2023/24 says that in a manufacturing organization the supply chain is a key value chain with exactly these primary activities, and the software lecture's supply chain figure shows the same steps. Some books attach the list to the value chain, but the statement is still true.",
       "ow": [
        null,
        "All five names are correct; support activities, such as procurement and human resource management, are not in the list."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2024/2025",
   "meta": "1st term · 2 hours · 60 marks · CS104 · Dr. Mohamed Awad, Dr. Mona Samir",
   "note": "Typed from two clear photos of the printed, stamped paper. No official key: all answers are ours, from the lectures. The table of Question 4 is shown as one question per row with the whole word list as choices; each word is used once. Chapter 2 terms (value chain, supply chain, reengineering) have no slides this term; the answers were checked against the class's lecture notes book of 2023/24, and virtual memory against the newer Chapter 4 slides.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Identify the six basic components of any computer-based information system (CBIS). <i>(5 marks)</i>",
       "ans": "A computer-based information system (CBIS) is a single set of hardware, software, databases, telecommunications, people, and procedures that are configured to collect, manipulate, store, and process data into information. Its <b>six components</b> (L1, Figure 1.4):<br><br><b>1. Hardware:</b> computer equipment used to perform input, processing, and output activities.<br><b>2. Software:</b> the computer programs that govern the operation of the computer.<br><b>3. Databases:</b> an organized collection of facts and information, typically consisting of two or more related data files.<br><b>4. Telecommunications (networks and the Internet):</b> the electronic transmission of signals for communications; networks connect computers and equipment to enable electronic communication.<br><b>5. People:</b> the most important element in most computer-based information systems.<br><b>6. Procedures:</b> the strategies, policies, methods, and rules for using the CBIS."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Define each of the following terms: <b>MIS, TPS, IS, ERP, E-business</b>. <i>(5 marks)</i>",
       "ans": "<b>MIS (management information system):</b> an organized collection of people, procedures, software, databases, and devices that provides routine information to managers and decision makers.<br><br><b>TPS (transaction processing system):</b> an organized collection of people, procedures, software, databases, and devices used to record completed business transactions.<br><br><b>IS (information system):</b> a set of interrelated components that collect, manipulate, and disseminate data and information, and provide feedback to meet an objective.<br><br><b>ERP (enterprise resource planning):</b> a set of integrated programs that manages the vital business operations for an entire multisite, global organization.<br><br><b>E-business (electronic business):</b> uses information systems and the Internet to perform all business-related tasks and functions.<br>(L1, Introduction; L2, Business Information Systems)"
      },
      {
       "type": "written",
       "q": "<b>c.</b> What are activities encompassed by supply chain management? <i>(5 marks)</i>",
       "ans": "<b>Supply chain management (SCM)</b> encompasses all the activities required to get the right product into the right consumer's hands, in the right quantity, at the right time and at the right cost, from the identification of suppliers and the acquisition of raw materials through manufacture and customer delivery (lecture notes book 2023/24, Chapter 2).<br><br><b>Its activities, in order</b> (the software lecture, L7, figure Use of Integrated Supply Chain Management Software):<br>1. Raw materials.<br>2. <b>Inbound logistics:</b> receiving the materials.<br>3. Warehouse and storage.<br>4. <b>Production (operations):</b> turning the materials into products.<br>5. Finished product storage.<br>6. <b>Outbound logistics:</b> delivering the products.<br>7. <b>Marketing and sales.</b><br>8. <b>Customer service.</b><br><br><b>In short, the five primary activities:</b> inbound logistics, operations, outbound logistics, marketing and sales, and service (the final exam of 2025/2026 states this list). The book adds four <b>support activities</b>: technology infrastructure (including research and development), human resource management, accounting and finance, and procurement."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Mention and explain the accessing methods of records in secondary storage devices and state its types with regard to technology used. <i>(5 marks)</i>",
       "ans": "<b>Accessing methods for records in secondary storage</b> (L5, Access Methods):<br><b>1. Sequential access:</b> records must be retrieved <b>in order</b>. To reach record 10 you pass records 1 to 9. The devices are called sequential access storage devices (<b>SASDs</b>), such as magnetic tape.<br><b>2. Direct access:</b> records can be retrieved <b>in any order</b>, without reading the ones before. The devices are called direct access storage devices (<b>DASDs</b>), such as the hard disk drive (HDD), CD and DVD.<br><br><b>Types of secondary storage by the technology used:</b><br><b>1. Magnetic:</b> magnetic tape (sequential, for backup), magnetic disk / HDD (direct), RAID.<br><b>2. Optical:</b> uses lasers to read and write data: CD-ROM, CD-R, CD-RW, DVD (and holographic discs, HVD).<br><b>3. Solid state:</b> stores data in memory chips: USB flash drives, memory cards, SSD."
      },
      {
       "type": "written",
       "q": "<b>b.</b> What are the Application software types? Explain each of them. <i>(5 marks)</i>",
       "ans": "Application software applies the power of the computer to give individuals, workgroups and the entire enterprise the ability to solve problems and perform specific tasks. Its two types (L7, Figure 4.13, Types of Application Software) are:<br><br><b>1. Proprietary software:</b> one-of-a-kind software designed for a specific application and owned by the company, organization, or person that uses it. It can give the company a competitive advantage. Advantages: exactly the needed features, easy to modify. Disadvantages: long time and significant resources to develop, and support is the company's job. Example: the custom software that Amazon.com uses on its own Web site.<br><br><b>2. Off-the-shelf software:</b> produced by software vendors to address needs that are common across businesses, organizations, or individuals. Advantages: lower initial cost, tested by many customers. Disadvantages: may miss important features or include features that are never used. Example: Microsoft Office.<br><br><b>By sphere of influence</b> application software is also classified as:<br>• <b>Personal:</b> serves the needs of an individual user (word processing, spreadsheet, database, graphics).<br>• <b>Workgroup:</b> supports teamwork (electronic mail, group scheduling, groupware).<br>• <b>Enterprise:</b> benefits the entire organization (payroll, order entry, ERP)."
      },
      {
       "type": "written",
       "q": "<b>c.</b> What is the role of the computer operating system? Identify several activities performed by this key piece of software. <i>(5 marks)</i>",
       "ans": "<b>Role.</b> The operating system (OS) is a set of programs that control the computer hardware and act as an <b>interface or buffer between application software and hardware</b> (L6, Figure 4.4). Applications request services from the OS, and the OS directs the hardware to do the work.<pre>        Users\n          ↕\n  Application software\n          ↕   (API)\n    Operating system\n  (and systems software)\n          ↕\n       Hardware</pre><b>Activities performed by the operating system:</b><br>1. <b>Control common computer hardware functions:</b> get input from the keyboard or another input device, retrieve data from disks, store data on disks, display information on a monitor or printer.<br>2. <b>Provide a user interface and input/output management:</b> command-based (text commands) or graphical, GUI (icons and menus).<br>3. <b>Provide a degree of hardware independence:</b> through the application program interface (API), which allows applications to make use of the operating system.<br>4. <b>Manage system memory:</b> control how memory is accessed and maximize available memory and storage.<br>5. <b>Manage processing tasks:</b> multitasking, time-sharing, multiprocessing (running a program on more than one CPU), scalability.<br>6. <b>Provide networking capability:</b> features that aid users in connecting to a computer network.<br>7. <b>Control access to system resources:</b> protection against unauthorized access, logons and passwords.<br>8. <b>Manage files:</b> files in secondary storage are available when needed and protected from unauthorized users."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> How database is different from database management system? <i>(5 marks)</i>",
       "ans": "<b>The database is the data; the DBMS is the software that manages it.</b><br><br><b>Database:</b> an organized collection of data or related data. It is a collection of integrated and related files made of records and fields. It cannot search, update or protect itself ‡.<br><br><b>Database management system (DBMS):</b> a group of programs that manipulate the database and provide an interface between the database and its users and other application programs (L8).<br><br><b>What the DBMS does for the database:</b> provides user views, creates and modifies the database (DDL, schema, data dictionary), stores and retrieves data (with concurrency control), manipulates data and generates reports (DML, SQL).<br><br><b>Relation:</b><pre>  ┌──────────┐\n  │ Database │\n  └──────────┘\n       ↕\n  ┌──────────┐\n  │   DBMS   │  (interface)\n  └──────────┘\n       ↕\n  Application programs\n  (payroll, invoicing,\n   inventory control)\n       ↕\n  Users (reports)</pre><b>Example:</b> the table of students and their grades is the database; Microsoft Access, Oracle or Sybase is the DBMS."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Define each of the following terms: <b>Primary key - Domain of an attribute - Schema – Record - Data dictionary</b> <i>(5 marks)</i>",
       "ans": "<b>Primary key:</b> a field or set of fields that <b>uniquely identifies</b> the record. Example: employee number.<br><br><b>Domain of an attribute:</b> the <b>allowable values</b> for a data attribute. Example: the domain for gender would be male or female.<br><br><b>Schema:</b> used to describe the <b>entire database</b>. It can be part of the database or a separate schema file.<br><br><b>Record:</b> a <b>collection of related data fields</b>. Example: all the fields of one employee, one row of the table.<br><br><b>Data dictionary:</b> a <b>detailed description of all the data</b> used in the database.<br>(L8)"
      }
     ]
    },
    {
     "title": "Question 4 · Rewrite the table with the appropriate answer",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>involves the exchange of money for goods and services over electronic networks.</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 9,
       "why": "E-commerce involves the exchange of money for goods and services over electronic networks (L2, Electronic and Mobile Commerce; Sheet 1, group B).",
       "ow": [
        "Multitasking means more than one program running at the same time on a computer.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches.",
        "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service.",
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        "Virtual memory swaps parts of programs and data between memory and magnetic disks.",
        "Middleware provides messaging services so that different applications can communicate and exchange data.",
        "Data mining is the automated discovery of patterns and relationships in a data warehouse.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Data in data warehouse are analyzed to reveal hidden patterns and trends</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 8,
       "why": "Data mining is the automated discovery of patterns and relationships in a data warehouse (L9, Data Warehouses, Data Marts, and Data Mining). 'Hidden patterns and trends' is the clue.",
       "ow": [
        "Multitasking means more than one program running at the same time on a computer.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches.",
        "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service.",
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        "Virtual memory swaps parts of programs and data between memory and magnetic disks.",
        "Middleware provides messaging services so that different applications can communicate and exchange data.",
        null,
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
       ]
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Task management approach that allows for several tasks to be performed in a seemingly simultaneous fashion.</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 0,
       "why": "Multitasking lets more than one program or task run at the same time; the OS switches between them so they seem simultaneous (L6, Operating Systems, Processing tasks).",
       "ow": [
        null,
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches.",
        "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service.",
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        "Virtual memory swaps parts of programs and data between memory and magnetic disks.",
        "Middleware provides messaging services so that different applications can communicate and exchange data.",
        "Data mining is the automated discovery of patterns and relationships in a data warehouse.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
       ]
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Swapping parts of programs and data between memory and magnetic disks</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 6,
       "why": "Virtual memory swaps parts of programs and data between memory and magnetic disks, so the computer can work as if it had more memory. The newer Chapter 4 slides explain it: it allocates space on the hard disk to supplement the RAM, and the swapping is called paging (L6, memory management).",
       "ow": [
        "Multitasking means more than one program running at the same time on a computer.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches.",
        "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service.",
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        null,
        "Middleware provides messaging services so that different applications can communicate and exchange data.",
        "Data mining is the automated discovery of patterns and relationships in a data warehouse.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
       ]
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>is byte-addressable storage used for high-speed registers and caches.</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 3,
       "why": "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches (L4, Types of RAM in the class slides). DRAM is the one used for main memory.",
       "ow": [
        "Multitasking means more than one program running at the same time on a computer.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        null,
        "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service.",
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        "Virtual memory swaps parts of programs and data between memory and magnetic disks.",
        "Middleware provides messaging services so that different applications can communicate and exchange data.",
        "Data mining is the automated discovery of patterns and relationships in a data warehouse.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
       ]
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service.</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 4,
       "why": "Reengineering (business process redesign) is the fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service (L3). The lecture notes book of 2023/24 says it as the radical redesign of business processes, organizational structures, information systems and values to achieve a breakthrough in business results. The key words are 'radical redesign'.",
       "ow": [
        "Multitasking means more than one program running at the same time on a computer.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches.",
        null,
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        "Virtual memory swaps parts of programs and data between memory and magnetic disks.",
        "Middleware provides messaging services so that different applications can communicate and exchange data.",
        "Data mining is the automated discovery of patterns and relationships in a data warehouse.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
       ]
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Simultaneous execution of the same task on multiple processors to obtain results faster.</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 1,
       "why": "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster (L4, Parallel Computing). The key words are 'same task' and 'multiple processors'.",
       "ow": [
        "Multitasking means more than one program running at the same time on a computer.",
        null,
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches.",
        "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service.",
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        "Virtual memory swaps parts of programs and data between memory and magnetic disks.",
        "Middleware provides messaging services so that different applications can communicate and exchange data.",
        "Data mining is the automated discovery of patterns and relationships in a data warehouse.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
       ]
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>A program that helps to perform maintenance or correct problems with a computer system.</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 2,
       "why": "A utility program helps to perform maintenance or correct problems with a computer system (L6, Utility Programs).",
       "ow": [
        "Multitasking means more than one program running at the same time on a computer.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        null,
        "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches.",
        "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service.",
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        "Virtual memory swaps parts of programs and data between memory and magnetic disks.",
        "Middleware provides messaging services so that different applications can communicate and exchange data.",
        "Data mining is the automated discovery of patterns and relationships in a data warehouse.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
       ]
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is software that provides messaging services that allow different applications to communicate and exchange data.</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 7,
       "why": "Middleware is software that provides messaging services that allow different applications to communicate and exchange data (L6, Middleware).",
       "ow": [
        "Multitasking means more than one program running at the same time on a computer.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches.",
        "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service.",
        "Outsourcing delegates functions to other companies with the expertise, so the company focuses on what it does best.",
        "Virtual memory swaps parts of programs and data between memory and magnetic disks.",
        null,
        "Data mining is the automated discovery of patterns and relationships in a data warehouse.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
       ]
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Allows a company to focus on what it does best and delegate other functions to companies with expertise in systems development</i>",
       "o": [
        "Multitasking",
        "parallel computing",
        "utility program",
        "SRAM",
        "Reengineering",
        "outsourcing",
        "Virtual memory",
        "Middleware",
        "Data Mining",
        "E-commerce"
       ],
       "a": 5,
       "why": "Outsourcing allows a company to focus on what it does best and delegate other functions to companies with expertise in systems development (L2, Systems Development).",
       "ow": [
        "Multitasking means more than one program running at the same time on a computer.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "SRAM (static RAM) is byte-addressable storage used for high-speed registers and caches.",
        "Reengineering is the radical redesign of business processes to improve cost, quality, speed and service.",
        null,
        "Virtual memory swaps parts of programs and data between memory and magnetic disks.",
        "Middleware provides messaging services so that different applications can communicate and exchange data.",
        "Data mining is the automated discovery of patterns and relationships in a data warehouse.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here."
       ]
      }
     ]
    },
    {
     "title": "Question 5 · True / False",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "When a customer buys product using the company s’ website, it results in transactions that are recorded for later use by management information system.",
       "a": 0,
       "why": "The purchase is a transaction that the TPS records, and the common database fed by the TPS is then used by the management information systems (L2, Figure 1.10). The statement does not say that the MIS does the recording, only that it uses the data later.",
       "ow": [
        null,
        "It would be false only if it said that the MIS itself records the transactions; recording is the job of the TPS."
       ]
      },
      {
       "type": "tf",
       "q": "A DSS is most commonly used by the executive management level of an organization.",
       "a": 1,
       "why": "A DSS supports problem-specific decisions of managers and decision makers in general (L2). The system made for the executive level is the executive support system (ESS) ‡. The lectures do not name a management level for the DSS, so this answer is by the usual classification.",
       "ow": [
        "The executive level has its own system, the ESS or executive information system ‡; the DSS is mostly linked with middle managers and analysts ‡.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "E-business goes beyond E-commerce and procurement by using information systems and internet to perform business related tasks and functions",
       "a": 0,
       "why": "E-business uses information systems and the Internet to perform all business-related tasks and functions, so it goes beyond e-commerce to accounting, finance, manufacturing and human resources (L2, Figure 1.8).",
       "ow": [
        null,
        "It is the lecture's own caption: e-business goes beyond e-commerce. The reverse, e-commerce being wider, would be false."
       ]
      },
      {
       "type": "tf",
       "q": "System development projects should always be outsourced in order to allow an organization to focus on what it does best.",
       "a": 1,
       "why": "Outsourcing allows a company to focus on what it does best (L2), but it is an option, not a rule: many systems are developed in-house. The word 'always' makes the statement false.",
       "ow": [
        "The reason given is a real benefit of outsourcing, but 'should always' goes further than the lecture, which says 'allows'.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "An intranet is a network based on web technologies that allows selected outsider such as business partners and customers to access authorized resources of company s’ extranet.",
       "a": 1,
       "why": "The two words are swapped. The extranet allows selected outsiders to access authorized resources of the company's intranet; the intranet is for people within the organization (L1).",
       "ow": [
        "'Selected outsiders' is the mark of the extranet, so the sentence cannot describe an intranet.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "An example of the feedback is a factory information system that is programmed to alert the manager if there is any decrease in productivity so the manager can take corrective action steps to improve productivity.",
       "a": 0,
       "why": "Feedback is information from the system that is used to make changes to input or processing, a corrective reaction to meet an objective (L1). The alert leads to a corrective action, so it is feedback.",
       "ow": [
        null,
        "The alert is an output that is used to correct the work, and that is exactly the role of feedback; nothing in the example is wrong."
       ]
      },
      {
       "type": "tf",
       "q": "Value chain is a series of activities that an organization performs to transform inputs into outputs in such a way that the value of the input is increased.",
       "a": 0,
       "why": "This is, word for word, the definition of the value chain in the lecture notes book of 2023/24 (Chapter 2, L3): each activity adds value to the input until it becomes the output.",
       "ow": [
        null,
        "Nothing in the sentence was changed from the definition: a series of activities, inputs to outputs, and value increased."
       ]
      },
      {
       "type": "tf",
       "q": "The use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem is called cloud computing.",
       "a": 1,
       "why": "This is the definition of grid computing (L4, Grid computing). Cloud computing uses a giant cluster of computers that serves as a host to run applications.",
       "ow": [
        "The definition is correct but the name is wrong: many owners working together means grid, one provider's cluster means cloud.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Control unit function is to access program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices",
       "a": 0,
       "why": "This is the lecture's definition of the control unit (L4, Hardware Components).",
       "ow": [
        null,
        "It would be false if it named the ALU, which only calculates and compares; decoding and coordinating belong to the control unit."
       ]
      },
      {
       "type": "tf",
       "q": "Freeware is the software that makes its source code available so that others may modify it.",
       "a": 1,
       "why": "That is open-source software. Freeware is free of charge, but its source code cannot be modified (L7, Shareware, Freeware, and Public Domain Software).",
       "ow": [
        "Free to use does not mean free to modify; the lecture says the source code of freeware cannot be modified.",
        null
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "1st term · 2 hours · 60 marks · CS104 · Dr. Mohamed Awad, Dr. Mohamed Abd El Fatah",
   "note": "Typed from two clear photos of the printed, stamped paper. No official key: all answers are ours, from the lectures. The printed 'Sate the types each of them' means 'State the types of each of them'. Question 4, item 16 can be argued between joining and linking; see its explanation.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "12 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> How would you distinguish between E-commerce and E-business? <i>(4 marks)</i>",
       "ans": "<b>E-commerce:</b> any business transaction executed electronically between companies (B2B), companies and consumers (B2C), consumers and other consumers (C2C), business and the public sector, or consumers and the public sector. It involves the exchange of money for goods and services over electronic networks.<br><br><b>E-business:</b> uses information systems and the Internet to perform <b>all</b> business-related tasks and functions (L2, Electronic and Mobile Commerce).<br><br><b>Differences:</b><br>• <b>Scope:</b> e-commerce is narrower, only buying and selling transactions. E-business is broader and goes beyond e-commerce.<br>• <b>Activities:</b> e-commerce: outward-facing work, namely sales, marketing, order taking, delivery, procurement of goods and services, customer service. E-business: all of these plus the inside work, namely accounting, finance, manufacturing and human resources (Figure 1.8).<br>• <b>Who is involved:</b> e-commerce faces outward (customers, suppliers, partners). E-business also covers the work inside the organization.<br>• <b>Relation:</b> e-commerce is a part of e-business.<br>• <b>Example:</b> buying a phone from an online shop is e-commerce. The shop managing its employees, stock and accounts online is e-business."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Compare between intranet and extranet and how they are used? <i>(4 marks)</i>",
       "ans": "<b>Intranet:</b> an internal network that allows people <b>within</b> an organization to exchange information and work on projects.<br><b>Extranet:</b> a network that allows <b>selected outsiders</b>, such as business partners and customers, to access <b>authorized resources</b> of a company's intranet (L1, Computer-Based Information Systems).<br><br><b>Comparison:</b><br>• <b>Users:</b> intranet: employees only. Extranet: employees plus selected partners, suppliers and customers.<br>• <b>What can be reached:</b> intranet: the organization's internal resources. Extranet: only the part that outsiders are authorized to see.<br>• <b>Both</b> are based on Web technologies and are private, unlike the Internet, which is the world's largest network and is open to all.<br><br><b>How they are used:</b><br>• Intranet: internal news, sharing files, collaboration and project work, employee forms.<br>• Extranet: a supplier checks the stock level, a customer follows an order, a partner shares project documents."
      },
      {
       "type": "written",
       "q": "<b>c.</b> What is decision support system (DSS)? explain its components and operation. <i>(4 marks)</i>",
       "ans": "<b>Definition.</b> A decision support system (DSS) is an organized collection of people, procedures, software, databases, and devices that support <b>problem-specific decision making</b> (L2, Information and Decision Support Systems).<br><br><b>Components:</b><br><b>1. Model base:</b> a collection of models used to support a decision maker or user.<br><b>2. Database:</b> a collection of facts and information to assist in decision making.<br><b>3. User interface (dialogue manager):</b> systems and procedures that help decision makers and other users interact with the DSS.<br>Figure 1.11 also shows the software in the middle, the <b>DBMS</b> (manages the database) and the <b>MMS</b>, model management system (manages the model base), plus access to external databases and to the Internet, corporate intranets, extranets and networks.<br><br><b>Operation:</b><br>1. The decision maker asks about a specific problem through the user interface (dialogue manager).<br>2. The DBMS brings the needed facts from the internal database and, if required, from external databases or networks.<br>3. The MMS runs a suitable model from the model base on these facts, for example a what-if calculation.<br>4. The result goes back through the user interface. The user can change the assumptions and try again. The DSS supports the decision; the person takes it.<br><br><b>Diagram</b> (Figure 1.11, Essential DSS Elements):<pre>   Database       Model base\n       ↕              ↕\n ┌────────────┬────────────┐\n │    DBMS    │    MMS     │\n └────────────┴────────────┘\n    ↕            ↕         ↕\n   [A]          [B]       [C]\n [A] access to Internet,\n     networks, other systems\n [B] user interface (dialogue\n     manager) ↔ decision maker\n [C] external database access\n     ↔ external database</pre>"
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "16 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> How would you distinguish between the two types of memory ROM and RAM. State the types of each of them. <i>(4 marks)</i>",
       "ans": "<b>RAM (random access memory):</b> <b>temporary and volatile</b>: its contents are lost when the power goes off. It holds the programs and data in use, and can be read from and written to.<br><b>Types of RAM:</b><br>• SRAM (static RAM): used for high-speed registers and caches.<br>• DRAM (dynamic RAM): used for the main memory in a computer.<br>• SDRAM (synchronous DRAM), and its improved form DDR SDRAM, which doubles the rate at which data moves in and out of main memory.<br>• EDO (Extended Data Out).<br><br><b>ROM (read-only memory):</b> <b>permanent and nonvolatile</b>: its contents stay when the power goes off. It is used mainly for reading fixed instructions, such as the start-up (boot) instructions.<br><b>Types of ROM:</b><br>• ROM (read-only memory).<br>• PROM (programmable read-only memory).<br>• EPROM (erasable programmable read-only memory).<br><br><b>Main differences:</b><br>• Power loss: RAM loses its data, ROM keeps it.<br>• Operation: RAM read and write; ROM read only in normal use.<br>• Use: RAM for the current work; ROM for fixed start-up instructions.<br>• Speed and size: RAM is faster and usually larger ‡.<br>(L4, Types of Memory)"
      },
      {
       "type": "written",
       "q": "<b>b.</b> How would you define the terms “Multitasking - Multiprocessing”? <i>(4 marks)</i>",
       "ans": "<b>Multitasking:</b> more than one <b>program</b> running at the same time on a computer. It is a way the <b>operating system</b> manages processing tasks (L6, Operating Systems, Processing tasks). Example: writing in Word while music plays and a file downloads.<br><br><b>Multiprocessing:</b> the simultaneous execution of two or more <b>instructions</b> at the same time; the use of two or more central processing units (or cores) within a single computer system (L4, Multiprocessing). Example: a multicore processor or a graphics coprocessor.<br><br><b>Difference:</b> multitasking is about programs and is possible even with one CPU, because the OS switches between them very quickly so they seem simultaneous ‡. Multiprocessing is about hardware: it needs more than one processor, core or coprocessor and is truly simultaneous."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Distinguish between system software and application software. <i>(4 marks)</i>",
       "ans": "<b>System software:</b> programs that control the hardware and coordinate the activities of hardware and programs. It works between the hardware and the applications.<br>Types: <b>operating systems, utility programs, middleware</b>.<br>Examples: Windows, Linux, Mac OS X.<br><br><b>Application software:</b> programs that help users solve particular problems and perform specific tasks (individuals, workgroups and the enterprise).<br>Types: <b>proprietary</b> and <b>off-the-shelf</b>.<br>Examples: Word, Excel, payroll, accounting and tax programs.<br><br><b>Differences:</b><br>• <b>Serves:</b> system software serves the computer; application software serves the user's needs.<br>• <b>Interaction:</b> application programs interact with systems software; systems software then directs the computer hardware to perform the necessary tasks.<br>• <b>Dependence:</b> the computer can run without a given application, but no application runs without system software ‡.<br>(L6, Overview of Software; L7, Application Software)"
      },
      {
       "type": "written",
       "q": "<b>d.</b> Distinguish between open source, Shareware license and freeware license software. <i>(4 marks)</i>",
       "ans": "<b>Open-source software:</b> software freely available to anyone <b>in a form that can be easily modified</b>: the source code is available. Examples: Linux, Apache, MySQL, Mozilla Firefox. It is often more reliable and secure than commercial software, but can have hidden costs, such as user support.<br><br><b>Shareware license:</b> a license to use software for a <b>limited trial period</b>. If you want to continue to use it after the trial period, you must <b>pay a shareware fee</b>. The source code cannot be modified.<br><br><b>Freeware license:</b> offered as freeware by the author and <b>does not require paying any fee</b> for use. The source code cannot be modified. Examples: Adobe Reader, AVG Anti-Virus.<br><br><b>Difference in one line:</b> open source: free and modifiable. Freeware: free, not modifiable. Shareware: free for a trial, then paid, not modifiable.<br>(L7, Open-Source Software; Shareware, Freeware; Table 4.12, Software licenses)"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "16 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> How would you define the terms: database - database management system. <i>(4 marks)</i>",
       "ans": "<b>Database:</b> an organized collection of data or related data (in the hierarchy of data: a collection of integrated and related files).<br><b>Database management system (DBMS):</b> a group of programs that manipulate the database and provide an interface between the database and its users and other application programs (L8, Why Learn About Database Systems).<br><br>The DBMS is the software and the database is the data. Its basic functions: providing user views, creating and modifying the database, storing and retrieving data, manipulating data and generating reports (L9, Summary).<br><b>Example:</b> a university's student records are the database; Microsoft Access, Oracle or Sybase is the DBMS."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Define each of the following: <b>Domain of an attribute - Schema – Data dictionary – OLAP</b> <i>(4 marks)</i>",
       "ans": "<b>Domain of an attribute:</b> the allowable values for a data attribute. Example: the domain for gender would be male or female (L8).<br><br><b>Schema:</b> used to describe the entire database. It can be part of the database or a separate schema file (L8).<br><br><b>Data dictionary:</b> a detailed description of all the data used in the database, for example each data element's name, description, value range and type (L8, Figure 5.14).<br><br><b>OLAP (online analytical processing):</b> software that allows users to explore data from a number of different perspectives. It provides top-down, query-driven data analysis, requires repetitive testing of user-originated theories, and requires a great deal of human ingenuity and interaction with the database to find information (L9)."
      },
      {
       "type": "written",
       "q": "<b>c.</b> There are two types of network architecture. explain each one supporting your answer with a diagram for each type. <i>(4 marks)</i>",
       "ans": "<b>Network architecture</b> refers to how hardware, software, connectivity, communication protocols and modes of transmission combine to form a network. Its two categories are <b>client/server</b> and <b>peer-to-peer</b> (L10, Network Architecture).<br><br><b>1. Client/server:</b> multiple computer platforms, called <b>servers</b>, are dedicated to special functions such as database management, printing, communications and program execution. Each server is accessible by all the computers on the network. The <b>client</b> requests a service, provides the user interface and presents the results.<pre> Client ──┐\n Client ──┼── Network ── Server\n Client ──┘</pre><b>2. Peer-to-peer (P2P):</b> there is no dedicated server. <b>Each device in the network serves as both a client and a server</b>, and the devices share resources directly with each other.<pre>  Node 1 ─────── Node 2\n    │   \\     /   │\n    │     \\ /     │\n    │     / \\     │\n    │   /     \\   │\n  Node 3 ─────── Node 4\n (each node = client + server)</pre><b>Comparison</b> ‡: client/server is centrally managed, more secure and suits large networks, but the server costs money and its failure affects all. Peer-to-peer is cheap and simple and suits a few computers, but is harder to manage and secure."
      },
      {
       "type": "written",
       "q": "<b>d.</b> Define the term “channel bandwidth.” Why is this an important characteristic of a communication channel? <i>(4 marks)</i>",
       "ans": "<b>Channel bandwidth</b> refers to the rate at which data is exchanged over a communication channel, usually measured in <b>bits per second (bps)</b>. In other words: the amount of data that can travel over the channel. (The lecture's technical definition: the range of frequencies that an electronic signal occupies on a given transmission medium.) (L10, Basic Media Characteristics; Bandwidth)<br><br><b>Why it is important:</b><br>• By Shannon's law, the information carrying capacity of a channel is <b>directly proportional to its bandwidth</b>: the broader the bandwidth, the more information can be exchanged at one time.<br>• It decides how fast files, pages, voice and video arrive, and so which applications are possible ‡.<br>• Most organizations need high bandwidth to accommodate the transaction volume and transmission speed required to carry out their daily functions.<br><br><b>Types:</b> narrowband and <b>broadband</b> (high-speed access that is always on and faster than traditional dial-up)."
      }
     ]
    },
    {
     "title": "Question 4 · Select the most appropriate answer",
     "marks": "16 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Communications media can be divided into two broad categories.",
       "o": [
        "infrared and microwave",
        "fiber optic and cable",
        "packet switching and circuit switching",
        "guided and wireless"
       ],
       "a": 3,
       "why": "Transmission media are divided into guided (wired), where the signal travels along a solid medium, and wireless, where it is broadcast over airwaves (L10, Communications Media).",
       "ow": [
        "Infrared and microwave are both frequency ranges used in wireless communication, so guided media are missing.",
        "Fiber optic and cable (twisted-pair, coaxial) are both guided media, so wireless is missing.",
        "Packet and circuit switching are methods of moving data through a network, not kinds of media ‡.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "An organized collection of people, procedures, software, databases, and devices that provides routine information to managers and decision makers.",
       "o": [
        "transaction processing system (TPS)",
        "management information system (MIS)",
        "enterprise resource planning (ERP) system",
        "supply chain management system"
       ],
       "a": 1,
       "why": "A management information system (MIS) provides routine information to managers and decision makers (L2, Information and Decision Support Systems). The key word is 'routine'.",
       "ow": [
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        null,
        "ERP is a set of integrated programs that manages the vital business operations of an entire multisite, global organization, not a source of routine reports for managers.",
        "A supply chain management system follows goods from raw materials to customer delivery; routine reports for managers are not its purpose."
       ]
      },
      {
       "type": "mcq",
       "q": "Involves the exchange of money for goods and services over electronic networks, and it encompasses many of an organization’s outward-facing processes such as sales, marketing, order taking, delivery, procurement of goods and services, and customer service that touch customers, suppliers, and other business partners.",
       "o": [
        "Process",
        "information",
        "E-commerce",
        "E-business"
       ],
       "a": 2,
       "why": "This is e-commerce (Sheet 1, group B, question 3; L2). The clues are 'exchange of money' and 'outward-facing processes'. E-business is wider and also covers the internal work.",
       "ow": [
        "A process is a set of logically related tasks, so it is not the thing defined in this question.",
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        null,
        "E-business is wider: it uses information systems and the Internet for ALL business-related tasks, such as accounting and human resources, not only the money-for-goods exchange with outside partners."
       ]
      },
      {
       "type": "mcq",
       "q": "The use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem is called:",
       "o": [
        "parallel computing",
        "massively parallel processing",
        "multicore processing",
        "grid computing"
       ],
       "a": 3,
       "why": "Grid computing is the use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem (L4, Grid computing).",
       "ow": [
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Massively parallel processing links hundreds or thousands of processors, each with its own bus, memory, disks and OS copy, to operate in parallel; it does not match this definition.",
        "Multicore combines two or more independent processors (cores) inside one single computer, not many separate computers.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices",
       "o": [
        "ALU",
        "router",
        "control unit",
        "workstation"
       ],
       "a": 2,
       "why": "The control unit sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices (L4, Hardware Components).",
       "ow": [
        "The ALU performs mathematical calculations and makes logical comparisons; it does not fetch, decode or coordinate.",
        "A router is a network device that connects networks; it is not a part of the CPU at all.",
        null,
        "A workstation is a type of computer system, not a unit inside the CPU that decodes instructions."
       ]
      },
      {
       "type": "mcq",
       "q": "The element which speeds processing by executing specific types of instructions while the CPU works on another. Operations performed by it may be floating-point arithmetic, graphics, signal processing, string processing, cryptography processing activity is called:",
       "o": [
        "parallel computing",
        "coprocessor",
        "Multiprocessing",
        "parallel processing"
       ],
       "a": 1,
       "why": "A coprocessor speeds processing by executing specific types of instructions while the CPU works on another processing activity (L4, Multiprocessing). The question asks for an element, a chip, not a technique.",
       "ow": [
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        null,
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Parallel processing spreads one task over multiple processors at the same time; it is a way of working, not the item described."
       ]
      },
      {
       "type": "mcq",
       "q": "The two main categories of software are:",
       "o": [
        "enterprise and workgroup",
        "operating system and application",
        "application and system",
        "utilities and operating system"
       ],
       "a": 2,
       "why": "Software is divided into system software and application software (L6, Overview of Software).",
       "ow": [
        "Enterprise and workgroup are two of the three spheres of influence (personal, workgroup, enterprise), not the two categories of software.",
        "The operating system is only one part of system software; utility programs and middleware would be left out.",
        null,
        "Utilities and operating systems are both inside system software, so application software is missing."
       ]
      },
      {
       "type": "mcq",
       "q": "Software applications use the OS by requesting services through.",
       "o": [
        "integrated development environment",
        "application program interface",
        "utility program",
        "software development kit"
       ],
       "a": 1,
       "why": "The application program interface (API) allows applications to make use of the operating system (L6, Hardware independence, Figure 4.6).",
       "ow": [
        "An integrated development environment (IDE) is a program for writing, testing and debugging code; a finished application does not request OS services through it.",
        null,
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "A software development kit (SDK) is a set of tools that programmers use to write software; it is not what the question describes."
       ]
      },
      {
       "type": "mcq",
       "q": "is an operating system that can run in all three spheres of influence.",
       "o": [
        "IBM z/os",
        "Windows 10",
        "MAC iOS",
        "Linux"
       ],
       "a": 3,
       "why": "Linux appears for personal computers, for workgroups (Red Hat Linux) and in the enterprise list (L6, Current Operating Systems; Workgroup and Enterprise Operating Systems), so it covers all three spheres.",
       "ow": [
        "z/OS is IBM's 64-bit operating system for large computers. The lecture's table lists it for the workgroup and enterprise spheres, never for the personal one.",
        "Windows 10 is a personal computer operating system; workgroups use Windows Server, a different product.",
        "No Apple system is in the enterprise column of the lecture's table, so Apple does not cover all three spheres.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Software that is designed for a specific application and owned by the company, organization, or person that uses it is called:",
       "o": [
        "utility program",
        "software development kit",
        "Proprietary",
        "cloud"
       ],
       "a": 2,
       "why": "Proprietary software is one-of-a-kind software designed for a specific application and owned by the company, organization, or person that uses it (L7, Overview of Application Software).",
       "ow": [
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "A software development kit (SDK) is a set of tools that programmers use to write software; it is not what the question describes.",
        null,
        "Cloud is where the software runs (on servers over the Internet), not a kind of ownership by one company for its own use."
       ]
      },
      {
       "type": "mcq",
       "q": "The software that makes its source code available so that others may modify it.",
       "o": [
        "Freeware",
        "Off-the-shelf software",
        "Open-source software",
        "Software in the public domain"
       ],
       "a": 2,
       "why": "Open-source software is freely available to anyone in a form that can be easily modified, so its source code is available (L7, Open-Source Software).",
       "ow": [
        "Freeware costs nothing, but its source code cannot be modified, so free of charge does not mean open.",
        "Off-the-shelf software is a ready-made product that vendors sell for common needs; its source code is not given to the buyer.",
        null,
        "In the lecture, public domain software is shareware and freeware that is in the public domain; the category defined by available, modifiable source code is open-source software."
       ]
      },
      {
       "type": "mcq",
       "q": "Each programming language has its own set of rules, called ________ the of the language.",
       "o": [
        "Syntax",
        "semantics",
        "virtual",
        "kernel"
       ],
       "a": 0,
       "why": "Syntax is a set of rules associated with a programming language (L7, Programming Languages).",
       "ow": [
        null,
        "Semantics is the meaning of the statements in a language ‡, not its set of rules.",
        "\"Virtual\" describes something simulated in software, such as a virtual server; it is not a name for language rules.",
        "The kernel is the heart of the operating system: it ties all components of the OS together; it has nothing to do with language rules."
       ]
      },
      {
       "type": "mcq",
       "q": "The key concept of the database approach to data management is that:",
       "o": [
        "all records in the database are stored in a two dimensional table",
        "multiple information systems share access to a pool of related data",
        "only authorized users can access the data",
        "a database administrator “owns” the data"
       ],
       "a": 1,
       "why": "In the database approach a pool of related data is shared by multiple application programs (L8, The Database Approach). The traditional approach gave each system its own files.",
       "ow": [
        "Two-dimensional tables describe the relational model, which is one way to organize a database, not the idea of the database approach.",
        null,
        "Limiting access to authorized users is a protection feature that a DBMS offers, not the key concept of the approach.",
        "The DBA directs the activities related to the database but does not own the data; it belongs to the organization."
       ]
      },
      {
       "type": "mcq",
       "q": "A field or set of fields that uniquely identifies a record in a database is called",
       "o": [
        "attribute",
        "data item",
        "record",
        "primary key"
       ],
       "a": 3,
       "why": "A primary key is a field or set of fields that uniquely identifies the record (L8, Data Entities, Attributes, and Keys).",
       "ow": [
        "An attribute is any characteristic of an entity, such as last name; most attributes can repeat, so they do not identify a record.",
        "A data item is the specific value of an attribute, such as 'Johns', not the field that identifies the record.",
        "A record is the whole collection of related data fields; the key is only the part that identifies it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Because the DBMS is responsible for providing access to a database, one of the first steps in installing and using a relational database involves “telling” the DBMS the logical and physical structure of the data and relationships among the data in the database. This description of an entire database is called:",
       "o": [
        "schema",
        "data dictionary",
        "data description",
        "database administration"
       ],
       "a": 0,
       "why": "A schema is used to describe the entire database (L8, Providing a User View). The words 'description of an entire database' point to it; a data dictionary describes each data element.",
       "ow": [
        null,
        "A data dictionary is a detailed description of all the data used in the database (each data element: name, type, value range). It documents the elements; the overall structure given to the DBMS is the schema.",
        "\"Data description\" is not a term the lectures define; the description of the entire database has its own name, schema.",
        "Database administration is the work of the DBA who directs all activities related to the database; it is a job, not a description."
       ]
      },
      {
       "type": "mcq",
       "q": "The ability to combine two or more tables through common data attributes to form a new table with only the unique data attributes is called:",
       "o": [
        "joining",
        "linking",
        "selection",
        "projection"
       ],
       "a": 1,
       "why": "Linking. The lecture says that linking works on two or more tables that share at least one common data attribute (L8, Manipulating data), and this sentence is the definition of linking in the lecture notes book of 2023/24. Joining is close, but the lecture defines it only as combining two or more tables, without the common attribute, so choose linking.",
       "ow": [
        "Joining only 'combines two or more tables' in the lecture; the wording 'through common data attributes ... with only the unique data attributes' is the definition of linking in the lecture notes book.",
        null,
        "Selecting eliminates rows according to certain criteria in a table; it does not combine tables.",
        "Projecting eliminates columns in a table; it does not combine tables."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023",
   "meta": "1st term · 2 hours · 60 marks · CS104 · Dr. Mohamed Awad, Dr. Mohamed El Gaml",
   "note": "Typed from two photos of the printed, stamped paper; every word is readable. No official key: all answers are ours, from the lectures. Questions 2 to 16 of the choice part are the same as in 2023/2024 (item 16 with its first two options swapped). Item 16 can be argued between joining and linking; see its explanation.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "12 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> What is the difference between Information System (IS) and Information Technology (IT)? <i>(4 marks)</i>",
       "ans": "<b>Information system (IS):</b> a set of interrelated components that collect, manipulate, store and disseminate data and information, and provide a feedback mechanism to meet an objective (L1). A computer-based IS has six components: hardware, software, databases, telecommunications (networks), <b>people</b> and <b>procedures</b>.<br><br><b>Information technology (IT):</b> the technology part: the hardware, software, databases and telecommunications (networks) used to store, process and move data ‡.<br><br><b>Differences:</b><br>• <b>Scope:</b> IT is a part of the IS. IS = IT + people + procedures ‡.<br>• <b>Focus:</b> IS is about how the organization uses information to reach its goals; IT is about building, running and maintaining the tools ‡.<br>• <b>Computer needed?</b> an IS can be manual or computerized; IT is always about computers and networks ‡.<br>• <b>Example:</b> the servers, the database software and the network of a university are IT. The course registration system, with its employees, students, rules and reports, is an IS."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Briefly describe the differences among transaction processing systems, management information systems, and enterprise resource planning systems. <i>(4 marks)</i>",
       "ans": "<b>TPS (transaction processing system):</b> an organized collection of people, procedures, software, databases, and devices used to <b>record completed business transactions</b>. Used in the daily operations. Example: a payroll system takes hours worked and pay rate and produces the pay checks.<br><br><b>MIS (management information system):</b> an organized collection of people, procedures, software, databases, and devices that <b>provides routine information to managers and decision makers</b>. Its input is mostly the data already recorded by the TPS. Example: a monthly sales report.<br><br><b>ERP (enterprise resource planning):</b> a <b>set of integrated programs that manages the vital business operations</b> for an entire multisite, global organization. Example: one system for sales, inventory, accounting and human resources (L2, Enterprise Systems).<br><br><b>Differences:</b><br>• <b>Purpose:</b> TPS records, MIS reports, ERP integrates and runs the whole business.<br>• <b>Users:</b> TPS: operational employees ‡; MIS: managers and decision makers; ERP: all the departments and sites.<br>• <b>Output:</b> TPS: records, invoices, pay checks; MIS: routine reports; ERP: one shared, up-to-date picture of the organization ‡."
      },
      {
       "type": "written",
       "q": "<b>c.</b> What is decision support system (DSS)? explain its components and operation. <i>(4 marks)</i>",
       "ans": "<b>Definition.</b> A decision support system (DSS) is an organized collection of people, procedures, software, databases, and devices that support <b>problem-specific decision making</b> (L2, Information and Decision Support Systems).<br><br><b>Components:</b><br><b>1. Model base:</b> a collection of models used to support a decision maker or user.<br><b>2. Database:</b> a collection of facts and information to assist in decision making.<br><b>3. User interface (dialogue manager):</b> systems and procedures that help decision makers and other users interact with the DSS.<br>Figure 1.11 also shows the software in the middle, the <b>DBMS</b> (manages the database) and the <b>MMS</b>, model management system (manages the model base), plus access to external databases and to the Internet, corporate intranets, extranets and networks.<br><br><b>Operation:</b><br>1. The decision maker asks about a specific problem through the user interface (dialogue manager).<br>2. The DBMS brings the needed facts from the internal database and, if required, from external databases or networks.<br>3. The MMS runs a suitable model from the model base on these facts, for example a what-if calculation.<br>4. The result goes back through the user interface. The user can change the assumptions and try again. The DSS supports the decision; the person takes it.<br><br><b>Diagram</b> (Figure 1.11, Essential DSS Elements):<pre>   Database       Model base\n       ↕              ↕\n ┌────────────┬────────────┐\n │    DBMS    │    MMS     │\n └────────────┴────────────┘\n    ↕            ↕         ↕\n   [A]          [B]       [C]\n [A] access to Internet,\n     networks, other systems\n [B] user interface (dialogue\n     manager) ↔ decision maker\n [C] external database access\n     ↔ external database</pre>"
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "16 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> Explain the machine instruction cycle. <i>(4 marks)</i>",
       "ans": "The CPU executes every instruction in a <b>machine cycle of four steps</b> (L4, Hardware Components in Action):<br><br><b>Instruction phase (I-Time):</b><br><b>Step 1: Fetch instruction.</b> The control unit gets the next instruction, and the needed data, from memory.<br><b>Step 2: Decode instruction.</b> The control unit interprets the instruction and sends the needed data and signals to the right place (registers, ALU).<br><br><b>Execution phase (E-Time):</b><br><b>Step 3: Execute instruction.</b> The ALU carries out the instruction: a mathematical calculation or a logical comparison.<br><b>Step 4: Store results.</b> The result is stored in registers or memory.<br><br>Then the cycle repeats for the next instruction. The time to do it is the machine cycle time, measured in nanoseconds or picoseconds, or as MIPS (millions of instructions per second).<pre>      Processing device (CPU)\n ┌───────────────┬──────────────┐\n │ Control unit  │     ALU      │\n │ (2) Decode    │ (3) Execute  │\n │    I-Time     │    E-Time    │\n ├───────────────┴──────────────┤\n │ (1) Fetch  Registers (4)Store│\n └───↑──────────────────────↓───┘\n ┌──────────────────────────────┐\n │            Memory            │\n └──────────────────────────────┘</pre>"
      },
      {
       "type": "written",
       "q": "<b>b.</b> How would you define the terms “<b>Grid computing - Parallel computing - multiprocessing</b>”? <i>(4 marks)</i>",
       "ans": "<b>Grid computing:</b> the use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem.<br><br><b>Parallel computing:</b> the simultaneous execution of the <b>same task on multiple processors</b> to obtain results faster. A large problem is divided into smaller ones that are solved at the same time.<br><br><b>Multiprocessing:</b> the simultaneous execution of <b>two or more instructions at the same time</b>, for example with coprocessors or a multicore processor (L4, Multiprocessing; Parallel Computing).<br><br><b>To tell them apart:</b> multiprocessing: more than one instruction, inside one computer system. Parallel: one task shared by many processors. Grid: many separate computers with different owners."
      },
      {
       "type": "written",
       "q": "<b>c.</b> What is the difference between operating system and utility programs. <i>(4 marks)</i>",
       "ans": "<b>Operating system (OS):</b> a set of programs that <b>control the hardware and act as an interface with applications</b>. It manages memory, processing tasks, files, access to resources, networking and the user interface.<br><br><b>Utility programs:</b> programs that help to <b>perform maintenance or correct problems</b> with a computer system. Types: hardware utilities, virus-detection and recovery, file-compression, spam and pop-up blocker, network and Internet, server and mainframe, and other utilities (L6).<br><br><b>Differences:</b><br>• <b>Kind:</b> both are systems software, together with middleware.<br>• <b>Necessity:</b> the computer cannot run applications without an OS; it can work without a given utility ‡.<br>• <b>Job:</b> the OS manages the whole computer all the time; a utility does one limited job when it is needed.<br>• <b>Examples:</b> OS: Windows, Linux, Mac OS X, UNIX. Utilities: an antivirus program (AVG Anti-Virus), a file-compression program (WinZip ‡)."
      },
      {
       "type": "written",
       "q": "<b>d.</b> Distinguish between proprietary software and off-the-shelf software. <i>(4 marks)</i>",
       "ans": "<b>Proprietary software:</b> one-of-a-kind software designed for a specific application and <b>owned by the company, organization, or person that uses it</b>. It can give a company a competitive advantage by providing services or solving problems in a unique manner.<br><br><b>Off-the-shelf software:</b> software <b>produced by software vendors</b> to address needs that are common across businesses, organizations, or individuals. It is ready-made for the mass market (L7, Overview of Application Software).<br><br><b>Comparison (Table 4.7):</b><br>• <b>Fit:</b> proprietary: you get exactly what you need in features and reports, and can modify it more easily. Off-the-shelf: it may lack important features, or you may pay for features you never use.<br>• <b>Time and cost:</b> proprietary: takes a long time and significant resources to develop. Off-the-shelf: lower initial cost, because the vendor spreads the development cost across many customers.<br>• <b>Quality and support:</b> proprietary: the in-house staff may be hard-pressed to provide ongoing support. Off-the-shelf: likely to be of high quality, because many customer firms have tested it and helped identify its bugs.<br><br><b>Examples:</b> proprietary: the custom software that Amazon.com uses on its own Web site to help visitors find items. Off-the-shelf: Microsoft Office, or the ready-made payroll package that Amazon.com uses like many other businesses.<br><br><b>Note:</b> the slides also use the word proprietary in a second sense, software whose source code is not publicly available (they list Windows, macOS, Internet Explorer and Google Earth). For a comparison with off-the-shelf software use the first sense."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "16 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> How would you define the terms: database - database management system - data attribute - data item. <i>(4 marks)</i>",
       "ans": "<b>Database:</b> an organized collection of data or related data (in the hierarchy of data: a collection of integrated and related files).<br><b>Database management system (DBMS):</b> a group of programs that manipulate the database and provide an interface between the database and its users and other application programs (L8, Why Learn About Database Systems).<br><b>Data attribute:</b> a characteristic of an entity (a field, a column of the table). Example: Last name.<br><b>Data item:</b> the specific value of an attribute. Example: 'Johns' is a data item of the attribute Last name (L8, Data Entities, Attributes, and Keys)."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Define each of the following: <b>schema - domain of an attribute – datamining</b> <i>(4 marks)</i>",
       "ans": "<b>Schema:</b> used to describe the <b>entire database</b>. It can be part of the database or a separate schema file. The DBMS references it to find where to access the requested data (L8, Providing a User View).<br><br><b>Domain of an attribute:</b> the <b>allowable values</b> for a data attribute. Example: the domain for gender would be male or female (L8, The Relational Database Model).<br><br><b>Data mining:</b> an information-analysis tool that involves the <b>automated discovery of patterns and relationships</b> in a data warehouse. Example: market basket analysis, which finds the products most commonly purchased at the same time (L9, Data Warehouses, Data Marts, and Data Mining)."
      },
      {
       "type": "written",
       "q": "<b>c.</b> Define the term “network topology,” and identify three common network topologies in use today. <i>(4 marks)</i>",
       "ans": "<b>Network topology</b> is the shape or structure of a network, including the arrangement of the communication links and hardware devices on the network (L10, Network Topology).<br><br><b>Three common topologies in use today:</b><br><b>1. Star network:</b> all network devices connect to one another through a single central device called the hub node. A failure in any link isolates only the device connected to that link; should the hub fail, all devices will be unable to communicate.<pre> Star     PC   PC\n            \\ /\n      PC ── HUB ── PC\n            / \\\n          PC   PC</pre><b>2. Bus network:</b> all network devices are connected to a common backbone that serves as a shared communications medium. A device sends a broadcast message; all devices see it, but only the intended recipient accepts and processes it.<pre> Bus   PC    PC    PC\n       │     │     │\n   ════╧══╤══╧══╤══╧════ backbone\n          │     │\n          PC    PC</pre><b>3. Mesh network:</b> uses multiple access points to link a series of devices that speak to each other across a large area. It is very robust: if one node fails, the other nodes can still communicate directly or through intermediate nodes.<pre> Mesh   PC ──── PC\n        │ \\   / │\n        │   ╳   │\n        │ /   \\ │\n        PC ──── PC</pre>(The lecture slides also show ring, hierarchical and hybrid.)"
      },
      {
       "type": "written",
       "q": "<b>d.</b> Define the term “channel bandwidth.” Why is this an important characteristic of a communication channel? <i>(4 marks)</i>",
       "ans": "<b>Channel bandwidth</b> refers to the rate at which data is exchanged over a communication channel, usually measured in <b>bits per second (bps)</b>. In other words: the amount of data that can travel over the channel. (The lecture's technical definition: the range of frequencies that an electronic signal occupies on a given transmission medium.) (L10, Basic Media Characteristics; Bandwidth)<br><br><b>Why it is important:</b><br>• By Shannon's law, the information carrying capacity of a channel is <b>directly proportional to its bandwidth</b>: the broader the bandwidth, the more information can be exchanged at one time.<br>• It decides how fast files, pages, voice and video arrive, and so which applications are possible ‡.<br>• Most organizations need high bandwidth to accommodate the transaction volume and transmission speed required to carry out their daily functions.<br><br><b>Types:</b> narrowband and <b>broadband</b> (high-speed access that is always on and faster than traditional dial-up)."
      }
     ]
    },
    {
     "title": "Question 4 · Select the most appropriate answer",
     "marks": "16 marks",
     "items": [
      {
       "type": "mcq",
       "q": "A set of logically related tasks performed to achieve a defined outcome.",
       "o": [
        "Process",
        "information",
        "field",
        "knowledge"
       ],
       "a": 0,
       "why": "A process is a set of logically related tasks (L1, Data, Information, and Knowledge); it turns data into information.",
       "ow": [
        null,
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        "A field is a name, number or combination of characters that describes an aspect of a business object; it is part of a record, not a set of tasks.",
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question."
       ]
      },
      {
       "type": "mcq",
       "q": "An organized collection of people, procedures, software, databases, and devices that provides routine information to managers and decision makers.",
       "o": [
        "transaction processing system (TPS)",
        "management information system (MIS)",
        "enterprise resource planning (ERP) system",
        "supply chain management system"
       ],
       "a": 1,
       "why": "A management information system (MIS) provides routine information to managers and decision makers (L2, Information and Decision Support Systems). The key word is 'routine'.",
       "ow": [
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        null,
        "ERP is a set of integrated programs that manages the vital business operations of an entire multisite, global organization, not a source of routine reports for managers.",
        "A supply chain management system follows goods from raw materials to customer delivery; routine reports for managers are not its purpose."
       ]
      },
      {
       "type": "mcq",
       "q": "Involves the exchange of money for goods and services over electronic networks, and it encompasses many of an organization’s outward-facing processes such as sales, marketing, order taking, delivery, procurement of goods and services, and customer service that touch customers, suppliers, and other business partners.",
       "o": [
        "Process",
        "information",
        "E-commerce",
        "E-business"
       ],
       "a": 2,
       "why": "This is e-commerce (Sheet 1, group B, question 3; L2). The clues are 'exchange of money' and 'outward-facing processes'. E-business is wider and also covers the internal work.",
       "ow": [
        "A process is a set of logically related tasks, so it is not the thing defined in this question.",
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        null,
        "E-business is wider: it uses information systems and the Internet for ALL business-related tasks, such as accounting and human resources, not only the money-for-goods exchange with outside partners."
       ]
      },
      {
       "type": "mcq",
       "q": "The use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem is called:",
       "o": [
        "parallel computing",
        "massively parallel processing",
        "multicore processing",
        "grid computing"
       ],
       "a": 3,
       "why": "Grid computing is the use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem (L4, Grid computing).",
       "ow": [
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Massively parallel processing links hundreds or thousands of processors, each with its own bus, memory, disks and OS copy, to operate in parallel; it does not match this definition.",
        "Multicore combines two or more independent processors (cores) inside one single computer, not many separate computers.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices",
       "o": [
        "ALU",
        "router",
        "control unit",
        "workstation"
       ],
       "a": 2,
       "why": "The control unit sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices (L4, Hardware Components).",
       "ow": [
        "The ALU performs mathematical calculations and makes logical comparisons; it does not fetch, decode or coordinate.",
        "A router is a network device that connects networks; it is not a part of the CPU at all.",
        null,
        "A workstation is a type of computer system, not a unit inside the CPU that decodes instructions."
       ]
      },
      {
       "type": "mcq",
       "q": "The element which speeds processing by executing specific types of instructions while the CPU works on another. Operations performed by it may be floating-point arithmetic, graphics, signal processing, string processing, cryptography processing activity is called:",
       "o": [
        "parallel computing",
        "coprocessor",
        "Multiprocessing",
        "parallel processing"
       ],
       "a": 1,
       "why": "A coprocessor speeds processing by executing specific types of instructions while the CPU works on another processing activity (L4, Multiprocessing). The question asks for an element, a chip, not a technique.",
       "ow": [
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        null,
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Parallel processing spreads one task over multiple processors at the same time; it is a way of working, not the item described."
       ]
      },
      {
       "type": "mcq",
       "q": "The two main categories of software are:",
       "o": [
        "enterprise and workgroup",
        "operating system and application",
        "application and system",
        "utilities and operating system"
       ],
       "a": 2,
       "why": "Software is divided into system software and application software (L6, Overview of Software).",
       "ow": [
        "Enterprise and workgroup are two of the three spheres of influence (personal, workgroup, enterprise), not the two categories of software.",
        "The operating system is only one part of system software; utility programs and middleware would be left out.",
        null,
        "Utilities and operating systems are both inside system software, so application software is missing."
       ]
      },
      {
       "type": "mcq",
       "q": "Software applications use the OS by requesting services through.",
       "o": [
        "integrated development environment",
        "application program interface",
        "utility program",
        "software development kit"
       ],
       "a": 1,
       "why": "The application program interface (API) allows applications to make use of the operating system (L6, Hardware independence, Figure 4.6).",
       "ow": [
        "An integrated development environment (IDE) is a program for writing, testing and debugging code; a finished application does not request OS services through it.",
        null,
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "A software development kit (SDK) is a set of tools that programmers use to write software; it is not what the question describes."
       ]
      },
      {
       "type": "mcq",
       "q": "is an operating system that can run in all three spheres of influence.",
       "o": [
        "IBM z/os",
        "Windows 10",
        "MAC iOS",
        "Linux"
       ],
       "a": 3,
       "why": "Linux appears for personal computers, for workgroups (Red Hat Linux) and in the enterprise list (L6, Current Operating Systems; Workgroup and Enterprise Operating Systems), so it covers all three spheres.",
       "ow": [
        "z/OS is IBM's 64-bit operating system for large computers. The lecture's table lists it for the workgroup and enterprise spheres, never for the personal one.",
        "Windows 10 is a personal computer operating system; workgroups use Windows Server, a different product.",
        "No Apple system is in the enterprise column of the lecture's table, so Apple does not cover all three spheres.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Software that is designed for a specific application and owned by the company, organization, or person that uses it is called:",
       "o": [
        "utility program",
        "software development kit",
        "Proprietary",
        "cloud"
       ],
       "a": 2,
       "why": "Proprietary software is one-of-a-kind software designed for a specific application and owned by the company, organization, or person that uses it (L7, Overview of Application Software).",
       "ow": [
        "A utility program helps to perform maintenance or correct problems with a computer system, such as virus detection or file compression.",
        "A software development kit (SDK) is a set of tools that programmers use to write software; it is not what the question describes.",
        null,
        "Cloud is where the software runs (on servers over the Internet), not a kind of ownership by one company for its own use."
       ]
      },
      {
       "type": "mcq",
       "q": "The software that makes its source code available so that others may modify it.",
       "o": [
        "Freeware",
        "Off-the-shelf software",
        "Open-source software",
        "Software in the public domain"
       ],
       "a": 2,
       "why": "Open-source software is freely available to anyone in a form that can be easily modified, so its source code is available (L7, Open-Source Software).",
       "ow": [
        "Freeware costs nothing, but its source code cannot be modified, so free of charge does not mean open.",
        "Off-the-shelf software is a ready-made product that vendors sell for common needs; its source code is not given to the buyer.",
        null,
        "In the lecture, public domain software is shareware and freeware that is in the public domain; the category defined by available, modifiable source code is open-source software."
       ]
      },
      {
       "type": "mcq",
       "q": "Each programming language has its own set of rules, called ________ the of the language.",
       "o": [
        "Syntax",
        "semantics",
        "virtual",
        "kernel"
       ],
       "a": 0,
       "why": "Syntax is a set of rules associated with a programming language (L7, Programming Languages).",
       "ow": [
        null,
        "Semantics is the meaning of the statements in a language ‡, not its set of rules.",
        "\"Virtual\" describes something simulated in software, such as a virtual server; it is not a name for language rules.",
        "The kernel is the heart of the operating system: it ties all components of the OS together; it has nothing to do with language rules."
       ]
      },
      {
       "type": "mcq",
       "q": "The key concept of the database approach to data management is that:",
       "o": [
        "all records in the database are stored in a two dimensional table",
        "multiple information systems share access to a pool of related data",
        "only authorized users can access the data",
        "a database administrator “owns” the data"
       ],
       "a": 1,
       "why": "In the database approach a pool of related data is shared by multiple application programs (L8, The Database Approach). The traditional approach gave each system its own files.",
       "ow": [
        "Two-dimensional tables describe the relational model, which is one way to organize a database, not the idea of the database approach.",
        null,
        "Limiting access to authorized users is a protection feature that a DBMS offers, not the key concept of the approach.",
        "The DBA directs the activities related to the database but does not own the data; it belongs to the organization."
       ]
      },
      {
       "type": "mcq",
       "q": "A field or set of fields that uniquely identifies a record in a database is called",
       "o": [
        "attribute",
        "data item",
        "record",
        "primary key"
       ],
       "a": 3,
       "why": "A primary key is a field or set of fields that uniquely identifies the record (L8, Data Entities, Attributes, and Keys).",
       "ow": [
        "An attribute is any characteristic of an entity, such as last name; most attributes can repeat, so they do not identify a record.",
        "A data item is the specific value of an attribute, such as 'Johns', not the field that identifies the record.",
        "A record is the whole collection of related data fields; the key is only the part that identifies it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Because the DBMS is responsible for providing access to a database, one of the first steps in installing and using a relational database involves “telling” the DBMS the logical and physical structure of the data and relationships among the data in the database. This description of an entire database is called:",
       "o": [
        "schema",
        "data dictionary",
        "data description",
        "database administration"
       ],
       "a": 0,
       "why": "A schema is used to describe the entire database (L8, Providing a User View). The words 'description of an entire database' point to it; a data dictionary describes each data element.",
       "ow": [
        null,
        "A data dictionary is a detailed description of all the data used in the database (each data element: name, type, value range). It documents the elements; the overall structure given to the DBMS is the schema.",
        "\"Data description\" is not a term the lectures define; the description of the entire database has its own name, schema.",
        "Database administration is the work of the DBA who directs all activities related to the database; it is a job, not a description."
       ]
      },
      {
       "type": "mcq",
       "q": "The ability to combine two or more tables through common data attributes to form a new table with only the unique data attributes is called:",
       "o": [
        "linking",
        "joining",
        "selection",
        "projection"
       ],
       "a": 0,
       "why": "Linking. The lecture says that linking works on two or more tables that share at least one common data attribute (L8, Manipulating data), and this sentence is the definition of linking in the lecture notes book of 2023/24. Joining is close, but the lecture defines it only as combining two or more tables, without the common attribute, so choose linking.",
       "ow": [
        null,
        "Joining only 'combines two or more tables' in the lecture; the wording 'through common data attributes ... with only the unique data attributes' is the definition of linking in the lecture notes book.",
        "Selecting eliminates rows according to certain criteria in a table; it does not combine tables.",
        "Projecting eliminates columns in a table; it does not combine tables."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2026/2027 · Form A",
   "meta": "1st term · 1 hour · 20 marks · CS104",
   "note": "Typed from a PDF that a student channel laid out again, with a 'model answer' whose origin is not stated, so it is not an official key. We checked every answer of it against the lectures: all the choices agree. The file does not print a form letter on this one; the other paper in the same file is Form B. The table is shown as one question per row with the whole word list (two words are not used).",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a.</b> We have five activities: input, processing, storing, output, and feedback in any information system. Show how these activities are represented in a company that sells computers and electronic devices. Draw a diagram indicating these activities. <i>(5 marks)</i>",
       "ans": "<b>Definition.</b> An information system (IS) is a set of interrelated components that collect (input), manipulate (process), store and disseminate (output) data and information, and provide feedback to meet an objective (L1, What is an Information System?).<br><br><b>The five activities in a company that sells electronic devices:</b><br><b>1. Input</b> (gathering and capturing raw data): a customer buys two laptops. The salesperson, or the website form, enters the product code, the quantity, the price and the customer's details.<br><b>2. Processing</b> (converting data into useful outputs): the system calculates the total price, adds tax or discount, and subtracts two units from the stock.<br><b>3. Storage</b> (keeping data and information for later use): the sale, the invoice number, the payment and the new stock quantity are saved in the sales and inventory databases.<br><b>4. Output</b> (producing useful information, usually documents and reports): a receipt for the customer, and sales and inventory reports for the managers.<br><b>5. Feedback</b> (information from the system used to make changes to input or processing): the monthly report shows that laptop sales fell by 20%, or that the stock is below the minimum, so the manager changes the price or orders new stock.<br><br><b>Labelled diagram</b> (Figure 1.5, with storage added):<pre>   ┌─────── Feedback ───────┐\n   ↓            ↓           │\n Input ──→ Processing ──→ Output\n                ↕\n             Storage</pre>Feedback goes from the output back to the input and to the processing.",
       "key": "The file's answer uses the same five steps and example (two laptops, sales down by 20%)."
      },
      {
       "type": "written",
       "q": "<b>b.</b> Compare between ROM and RAM memory types, use and characteristics of each one. <i>(5 marks)</i>",
       "ans": "<b>RAM (random access memory):</b> <b>temporary and volatile</b>: its contents are lost when the power goes off. It holds the programs and data in use, and can be read from and written to.<br><b>Types of RAM:</b><br>• SRAM (static RAM): used for high-speed registers and caches.<br>• DRAM (dynamic RAM): used for the main memory in a computer.<br>• SDRAM (synchronous DRAM), and its improved form DDR SDRAM, which doubles the rate at which data moves in and out of main memory.<br>• EDO (Extended Data Out).<br><br><b>ROM (read-only memory):</b> <b>permanent and nonvolatile</b>: its contents stay when the power goes off. It is used mainly for reading fixed instructions, such as the start-up (boot) instructions.<br><b>Types of ROM:</b><br>• ROM (read-only memory).<br>• PROM (programmable read-only memory).<br>• EPROM (erasable programmable read-only memory).<br><br><b>Main differences:</b><br>• Power loss: RAM loses its data, ROM keeps it.<br>• Operation: RAM read and write; ROM read only in normal use.<br>• Use: RAM for the current work; ROM for fixed start-up instructions.<br>• Speed and size: RAM is faster and usually larger ‡.<br>(L4, Types of Memory)",
       "key": "The file's answer agrees (volatile / nonvolatile, SRAM and DRAM, ROM and PROM); it leaves out SDRAM and EPROM."
      }
     ]
    },
    {
     "title": "Question 2 (a) · Fill the table with the correct answer",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Give computer ability to make suggestions and function like an expert in a particular field.</i>",
       "o": [
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory"
       ],
       "a": 4,
       "why": "Expert systems give the computer the ability to make suggestions and function like an expert in a particular field (L2, Specialized Business Information Systems). The key words are 'suggestions' and 'expert'.",
       "ow": [
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        null,
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
       ],
       "key": "Key in the file: Expert system"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is the operation that involves capturing and editing data where it is originally created and in a form that can be directly entered into a computer to ensure accuracy and timeliness.</i>",
       "o": [
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory"
       ],
       "a": 3,
       "why": "Source data automation is capturing and editing data where it is originally created, in a form that can be directly entered into a computer, to ensure accuracy and timeliness (L5, Input devices; Sheet 2, question 6).",
       "ow": [
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        null,
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
       ],
       "key": "Key in the file: Source data automation"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Simultaneous execution of the same task on multiple processors to obtain results faster.</i>",
       "o": [
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory"
       ],
       "a": 5,
       "why": "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster (L4, Parallel Computing). The key words are 'same task' and 'multiple processors'.",
       "ow": [
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        null,
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
       ],
       "key": "Key in the file: Parallel Computing"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is high-speed memory that a processor can access more rapidly than main memory.</i>",
       "o": [
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory"
       ],
       "a": 6,
       "why": "Cache memory is high-speed memory that a processor can access more rapidly than main memory (L4, Types of Memory).",
       "ow": [
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        null
       ],
       "key": "Key in the file: Cache memory"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is a system used to record completed business transactions.</i>",
       "o": [
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory"
       ],
       "a": 0,
       "why": "A transaction processing system (TPS) is used to record completed business transactions (L2, Enterprise Systems). The key words are 'record' and 'completed'.",
       "ow": [
        null,
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here."
       ],
       "key": "Key in the file: TPS"
      }
     ]
    },
    {
     "title": "Question 2 (b) · Select the most appropriate answer",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "A manager studies organized sales reports and develops an understanding of customer demand. Which concept describes this understanding?",
       "o": [
        "Data",
        "Output device",
        "Knowledge",
        "Telecommunications"
       ],
       "a": 2,
       "why": "Knowledge is the awareness and understanding of a set of information (L1). The reports are information; the understanding built from them is knowledge.",
       "ow": [
        "Data is raw facts that have not been organized yet, so it has no added value or understanding in it.",
        "An output device, such as a printer, only shows the report; it does not understand it.",
        null,
        "Telecommunications is the electronic transmission of signals for communications, not a level of understanding."
       ],
       "key": "Key in the file: C"
      },
      {
       "type": "mcq",
       "q": "A consumer sells a used computer to another consumer through an online marketplace. Which e-commerce category applies?",
       "o": [
        "B2B",
        "B2C",
        "Business to public sector",
        "C2C"
       ],
       "a": 3,
       "why": "Consumer-to-consumer (C2C): both the seller and the buyer are consumers (L2, Electronic and Mobile Commerce).",
       "ow": [
        "B2B is between two companies; here no company sells or buys.",
        "B2C needs a company as the seller; the marketplace is only the place where the two consumers meet.",
        "Business to public sector is a company dealing with the government; neither side here is one.",
        null
       ],
       "key": "Key in the file: D"
      },
      {
       "type": "mcq",
       "q": "Which CPU component decodes instructions and coordinates the movement of data?",
       "o": [
        "Cache memory",
        "Arithmetic/logic unit",
        "Control unit",
        "Magnetic disk"
       ],
       "a": 2,
       "why": "The control unit sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices (L4, Hardware Components).",
       "ow": [
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        "The ALU performs mathematical calculations and makes logical comparisons; it does not fetch, decode or coordinate.",
        null,
        "A magnetic disk is secondary storage outside the CPU; it only keeps data."
       ],
       "key": "Key in the file: C"
      },
      {
       "type": "mcq",
       "q": "An organization wants a nonvolatile medium for backups that retrieves records in sequence. Which choice fits?",
       "o": [
        "Magnetic tape",
        "RAM",
        "CPU registers",
        "Cache memory"
       ],
       "a": 0,
       "why": "Magnetic tape is a nonvolatile sequential access medium used mainly for backup (L5, Access Methods; Devices).",
       "ow": [
        null,
        "RAM is volatile, so the backup would be lost when the power goes off, and its access is random, not sequential.",
        "Registers are tiny, volatile storage areas inside the CPU, impossible for backups.",
        "Cache is small, volatile high-speed memory for the processor, not a backup medium."
       ],
       "key": "Key in the file: A"
      },
      {
       "type": "mcq",
       "q": "A warehouse must read tags without physical contact or a line of sight. Which input technology should it choose?",
       "o": [
        "OCR",
        "MICR",
        "Magnetic stripe reader",
        "RFID"
       ],
       "a": 3,
       "why": "An RFID reader reads the information in a tag from a distance, without physical contact or a line of sight (L5, Input Devices, Radio Frequency Identification).",
       "ow": [
        "OCR reads printed characters optically, so it needs to see them: a line of sight ‡.",
        "MICR reads characters printed in magnetic ink, such as bank checks, which pass through the reader.",
        "A magnetic stripe card must be swept through the card reader, which is physical contact.",
        null
       ],
       "key": "Key in the file: D"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2026/2027 · Form B",
   "meta": "1st term · 1 hour · 20 marks · CS104",
   "note": "Typed from a PDF that a student channel laid out again, with a 'model answer' whose origin is not stated, so it is not an official key. We checked every answer of it against the lectures: all the choices agree. The table is shown as one question per row with the whole word list (two words are not used).",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a)</b> What is meant by system development? Using a diagram explain all its stages. <i>(5 marks)</i>",
       "ans": "<b>Systems development</b> is the activity of creating or modifying existing business systems (L2, Systems Development).<br><br><b>Its five stages:</b><br><b>1. Systems investigation</b> (understand the problem): to gain a clear understanding of the problem to be solved or opportunity to be addressed.<br><b>2. Systems analysis</b> (understand solutions): defines the problems and opportunities of the existing system.<br><b>3. Systems design</b> (select and plan the best solution): determines how the new system will work to meet the business needs defined during systems analysis.<br><b>4. Systems implementation</b> (place the solution into effect): acquiring the various system components defined in the design step, assembling them, and putting the new system into operation.<br><b>5. Systems maintenance and review</b> (evaluate the results of the solution): checks and modifies the system so that it continues to meet changing business needs.<pre> 1 SYSTEMS INVESTIGATION\n   Understand problem\n          ↓\n 2 SYSTEMS ANALYSIS\n   Understand solutions\n          ↓\n 3 SYSTEMS DESIGN\n   Select and plan best solution\n          ↓\n 4 SYSTEMS IMPLEMENTATION\n   Place solution into effect\n          ↓\n 5 SYSTEMS MAINTENANCE & REVIEW\n   Evaluate results of solution\n (arrows also go back from each\n  stage to the earlier ones)</pre>",
       "key": "The file's answer agrees: the lecture definition and the five-stage figure."
      },
      {
       "type": "written",
       "q": "<b>b)</b> State and explain with a diagram how a machine instruction cycle be executed. <i>(5 marks)</i>",
       "ans": "The CPU executes every instruction in a <b>machine cycle of four steps</b> (L4, Hardware Components in Action):<br><br><b>Instruction phase (I-Time):</b><br><b>Step 1: Fetch instruction.</b> The control unit gets the next instruction, and the needed data, from memory.<br><b>Step 2: Decode instruction.</b> The control unit interprets the instruction and sends the needed data and signals to the right place (registers, ALU).<br><br><b>Execution phase (E-Time):</b><br><b>Step 3: Execute instruction.</b> The ALU carries out the instruction: a mathematical calculation or a logical comparison.<br><b>Step 4: Store results.</b> The result is stored in registers or memory.<br><br>Then the cycle repeats for the next instruction. The time to do it is the machine cycle time, measured in nanoseconds or picoseconds, or as MIPS (millions of instructions per second).<pre>      Processing device (CPU)\n ┌───────────────┬──────────────┐\n │ Control unit  │     ALU      │\n │ (2) Decode    │ (3) Execute  │\n │    I-Time     │    E-Time    │\n ├───────────────┴──────────────┤\n │ (1) Fetch  Registers (4)Store│\n └───↑──────────────────────↓───┘\n ┌──────────────────────────────┐\n │            Memory            │\n └──────────────────────────────┘</pre>",
       "key": "The file's answer agrees: fetch, decode, execute, store, with the same figure."
      }
     ]
    },
    {
     "title": "Question 2 (a) · Fill the table with the correct answer",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is any business transaction executed electronically between two companies, either company to consumer or consumer to consumer.</i>",
       "o": [
        "CPU",
        "CBIS",
        "MIS",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing"
       ],
       "a": 3,
       "why": "E-commerce is any business transaction executed electronically between companies (B2B), companies and consumers (B2C), or consumers and other consumers (C2C) (L2, Electronic and Mobile Commerce).",
       "ow": [
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        null,
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
       ],
       "key": "Key in the file: E-commerce"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is a system used to support problem-specific decision making.</i>",
       "o": [
        "CPU",
        "CBIS",
        "MIS",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing"
       ],
       "a": 4,
       "why": "A decision support system (DSS) supports problem-specific decision making (L2, Information and Decision Support Systems). 'Problem-specific' separates it from the MIS, which gives routine information.",
       "ow": [
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        null,
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
       ],
       "key": "Key in the file: DSS"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is simultaneous execution of two or more instructions at the same time.</i>",
       "o": [
        "CPU",
        "CBIS",
        "MIS",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing"
       ],
       "a": 5,
       "why": "Multiprocessing is the simultaneous execution of two or more instructions at the same time (L4, Multiprocessing). The key word is 'instructions'; parallel computing speaks about one 'task'.",
       "ow": [
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        null,
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
       ],
       "key": "Key in the file: Multiprocessing"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is a system used to provide routine information to managers and decision makers.</i>",
       "o": [
        "CPU",
        "CBIS",
        "MIS",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing"
       ],
       "a": 2,
       "why": "A management information system (MIS) provides routine information to managers and decision makers (L2, Information and Decision Support Systems). The key word is 'routine'.",
       "ow": [
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        null,
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
       ],
       "key": "Key in the file: MIS"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is the part of the computer that sequences and executes instructions.</i>",
       "o": [
        "CPU",
        "CBIS",
        "MIS",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing"
       ],
       "a": 0,
       "why": "The CPU is the part of the computer that sequences and executes instructions (L4, Hardware Components; Sheet 2, question 1). It contains the ALU, the control unit and the registers.",
       "ow": [
        null,
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem."
       ],
       "key": "Key in the file: CPU"
      }
     ]
    },
    {
     "title": "Question 2 (b) · Select the most appropriate answer",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Which system should record completed customer payments?",
       "o": [
        "Transaction processing system",
        "Decision support system",
        "Knowledge management system",
        "Virtual reality system"
       ],
       "a": 0,
       "why": "A transaction processing system (TPS) is used to record completed business transactions (L2, Enterprise Systems). The key words are 'record' and 'completed'.",
       "ow": [
        null,
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "A KMS creates, stores, shares and uses the organization's knowledge and experience, not its payments.",
        "Virtual reality simulates a real or imagined environment in three dimensions; it records no payments."
       ],
       "key": "Key in the file: A"
      },
      {
       "type": "mcq",
       "q": "A supplier is given access to selected authorized resources on a company’s internal network. Which network arrangement is this?",
       "o": [
        "Internet",
        "Standalone computer",
        "Intranet restricted to employees",
        "Extranet"
       ],
       "a": 3,
       "why": "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet (L1, Computer-Based Information Systems). The supplier is such an outsider.",
       "ow": [
        "The Internet is public and open to all; here the access is private and authorized.",
        "A standalone computer is not connected to any network, so nobody outside can access it.",
        "An intranet restricted to employees would keep the supplier out, because he is not an employee.",
        null
       ],
       "key": "Key in the file: D"
      },
      {
       "type": "mcq",
       "q": "During instruction execution, which CPU component performs a comparison between two values?",
       "o": [
        "Control unit",
        "Register",
        "Arithmetic/logic unit",
        "Secondary storage"
       ],
       "a": 2,
       "why": "The arithmetic/logic unit (ALU) performs mathematical calculations and makes logical comparisons (L4, Hardware Components).",
       "ow": [
        "The control unit decodes the instruction and directs the work, but the comparison itself is done by the ALU.",
        "A register only holds the two values while the ALU compares them.",
        null,
        "Secondary storage is outside the CPU and only keeps data and programs for the long term."
       ],
       "key": "Key in the file: C"
      },
      {
       "type": "mcq",
       "q": "A program needs data held in memory that the processor can access more rapidly than main memory. Which memory meets this need?",
       "o": [
        "ROM",
        "Cache memory",
        "Magnetic tape",
        "DVD"
       ],
       "a": 1,
       "why": "Cache memory is high-speed memory that a processor can access more rapidly than main memory (L4, Types of Memory).",
       "ow": [
        "ROM is nonvolatile read-only memory that keeps fixed instructions; it is not made for speed and is slower than cache.",
        null,
        "Magnetic tape is sequential secondary storage for backups, one of the slowest media.",
        "A DVD is optical secondary storage, far slower than main memory."
       ],
       "key": "Key in the file: B"
      },
      {
       "type": "mcq",
       "q": "A file system must retrieve records in any order. Which device and access method fit this requirement?",
       "o": [
        "Magnetic tape with sequential access",
        "Magnetic tape with direct access",
        "HDD with sequential access",
        "HDD with direct access"
       ],
       "a": 3,
       "why": "Direct access means that records can be retrieved in any order, and the hard disk drive (HDD) is a direct access storage device (L5, Access Methods).",
       "ow": [
        "Tape with sequential access is a real pair, but it returns records only in order.",
        "Magnetic tape cannot offer direct access; it is a sequential access storage device (SASD).",
        "The device is right, but sequential access means in order, which breaks the 'any order' requirement.",
        null
       ],
       "key": "Key in the file: D"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2023/2024 · Model A",
   "meta": "1st term · 1 hour · 20 marks · CS104 · Examination Board",
   "note": "Typed from the academy's own typed file, which has the exam and a 'Model answer' for each form. We checked the key against the lectures and it is right in every row. The table is shown as one question per row with the whole word list; each word is used once.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a)</b> What is meant by system development? Using a diagram explain all its stages. <i>(5 marks)</i>",
       "ans": "<b>Systems development</b> is the activity of creating or modifying existing business systems (L2, Systems Development).<br><br><b>Its five stages:</b><br><b>1. Systems investigation</b> (understand the problem): to gain a clear understanding of the problem to be solved or opportunity to be addressed.<br><b>2. Systems analysis</b> (understand solutions): defines the problems and opportunities of the existing system.<br><b>3. Systems design</b> (select and plan the best solution): determines how the new system will work to meet the business needs defined during systems analysis.<br><b>4. Systems implementation</b> (place the solution into effect): acquiring the various system components defined in the design step, assembling them, and putting the new system into operation.<br><b>5. Systems maintenance and review</b> (evaluate the results of the solution): checks and modifies the system so that it continues to meet changing business needs.<pre> 1 SYSTEMS INVESTIGATION\n   Understand problem\n          ↓\n 2 SYSTEMS ANALYSIS\n   Understand solutions\n          ↓\n 3 SYSTEMS DESIGN\n   Select and plan best solution\n          ↓\n 4 SYSTEMS IMPLEMENTATION\n   Place solution into effect\n          ↓\n 5 SYSTEMS MAINTENANCE & REVIEW\n   Evaluate results of solution\n (arrows also go back from each\n  stage to the earlier ones)</pre>",
       "key": "Model answer: the definition and the five-stage figure. Our answer adds the explanation of each stage."
      },
      {
       "type": "written",
       "q": "<b>b)</b> Explain with a diagram the machine instruction cycle. <i>(5 marks)</i>",
       "ans": "The CPU executes every instruction in a <b>machine cycle of four steps</b> (L4, Hardware Components in Action):<br><br><b>Instruction phase (I-Time):</b><br><b>Step 1: Fetch instruction.</b> The control unit gets the next instruction, and the needed data, from memory.<br><b>Step 2: Decode instruction.</b> The control unit interprets the instruction and sends the needed data and signals to the right place (registers, ALU).<br><br><b>Execution phase (E-Time):</b><br><b>Step 3: Execute instruction.</b> The ALU carries out the instruction: a mathematical calculation or a logical comparison.<br><b>Step 4: Store results.</b> The result is stored in registers or memory.<br><br>Then the cycle repeats for the next instruction. The time to do it is the machine cycle time, measured in nanoseconds or picoseconds, or as MIPS (millions of instructions per second).<pre>      Processing device (CPU)\n ┌───────────────┬──────────────┐\n │ Control unit  │     ALU      │\n │ (2) Decode    │ (3) Execute  │\n │    I-Time     │    E-Time    │\n ├───────────────┴──────────────┤\n │ (1) Fetch  Registers (4)Store│\n └───↑──────────────────────↓───┘\n ┌──────────────────────────────┐\n │            Memory            │\n └──────────────────────────────┘</pre>",
       "key": "Model answer: fetch from memory, decode, execute, store results in registers or memory, with the figure."
      }
     ]
    },
    {
     "title": "Question 2 · Fill the table with the correct answer",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is internal network that enables communication, collaboration, search functions, and information sharing between the members of an organization’s team.</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 4,
       "why": "An intranet is the internal network that allows people within an organization to exchange information and work on projects (L1, Computer-Based Information Systems). The key word is 'internal'.",
       "ow": [
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        null,
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem.",
        "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
       ],
       "key": "Model answer: Intranet"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is any business transaction executed electronically between two companies, either company to consumer or consumer to consumer.</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 5,
       "why": "E-commerce is any business transaction executed electronically between companies (B2B), companies and consumers (B2C), or consumers and other consumers (C2C) (L2, Electronic and Mobile Commerce).",
       "ow": [
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "An intranet is the internal network for people within the organization only, used to exchange information and work on projects.",
        null,
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem.",
        "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
       ],
       "key": "Model answer: E-commerce"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is a system used to support problem specific decision making.</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 6,
       "why": "A decision support system (DSS) supports problem-specific decision making (L2, Information and Decision Support Systems). 'Problem-specific' separates it from the MIS, which gives routine information.",
       "ow": [
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "An intranet is the internal network for people within the organization only, used to exchange information and work on projects.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        null,
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem.",
        "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
       ],
       "key": "Model answer: DSS"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is simultaneous execution of two or more instructions at the same time.</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 7,
       "why": "Multiprocessing is the simultaneous execution of two or more instructions at the same time (L4, Multiprocessing). The key word is 'instructions'; parallel computing speaks about one 'task'.",
       "ow": [
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "An intranet is the internal network for people within the organization only, used to exchange information and work on projects.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        null,
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem.",
        "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
       ],
       "key": "Model answer: Multiprocessing"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is the use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem.</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 8,
       "why": "Grid computing is the use of a collection of computers, often owned by multiple individuals or organizations, to work in a coordinated manner to solve a common problem (L4, Grid computing).",
       "ow": [
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "An intranet is the internal network for people within the organization only, used to exchange information and work on projects.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        null,
        "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
       ],
       "key": "Model answer: Grid computing"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Single set of hardware, software, people, databases, telecommunications, and procedures: That are configured to collect, manipulate, store, and process data into information.</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 2,
       "why": "A computer-based information system (CBIS) is the single set of hardware, software, databases, telecommunications, people, and procedures configured to turn data into information (L1, Computer-Based Information Systems).",
       "ow": [
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        null,
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "An intranet is the internal network for people within the organization only, used to exchange information and work on projects.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem.",
        "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
       ],
       "key": "Model answer: CBIS"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is a unit of storage capacity that equal 1024 MB.</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 9,
       "why": "One gigabyte equals 1,024 megabytes (2 to the power 30 bytes) (L4, Table 3.1, Computer Storage Units).",
       "ow": [
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "An intranet is the internal network for people within the organization only, used to exchange information and work on projects.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem.",
        null
       ],
       "key": "Model answer: 1GB"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is a system used to provide routine information to managers and decision makers.</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 3,
       "why": "A management information system (MIS) provides routine information to managers and decision makers (L2, Information and Decision Support Systems). The key word is 'routine'.",
       "ow": [
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        null,
        "An intranet is the internal network for people within the organization only, used to exchange information and work on projects.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem.",
        "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
       ],
       "key": "Model answer: MIS"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Awareness and understanding of a set of information.</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 0,
       "why": "Knowledge is the awareness and understanding of a set of information (L1, Data, Information, and Knowledge).",
       "ow": [
        null,
        "The CPU is the part of the computer that sequences and executes instructions, so it does not fit this definition.",
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "An intranet is the internal network for people within the organization only, used to exchange information and work on projects.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem.",
        "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
       ],
       "key": "Model answer: Knowledge"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is the part of the computer that sequences and executes instructions</i>",
       "o": [
        "Knowledge",
        "CPU",
        "CBIS",
        "MIS",
        "Intranet",
        "E-commerce",
        "DSS",
        "Multiprocessing",
        "Grid computing",
        "1GB"
       ],
       "a": 1,
       "why": "The CPU is the part of the computer that sequences and executes instructions (L4, Hardware Components; Sheet 2, question 1). It contains the ALU, the control unit and the registers.",
       "ow": [
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        null,
        "A CBIS is the single set of hardware, software, databases, telecommunications, people and procedures that turns data into information.",
        "An MIS gives routine information (scheduled reports) to managers and decision makers; that is a different job from the one described.",
        "An intranet is the internal network for people within the organization only, used to exchange information and work on projects.",
        "E-commerce is a business transaction executed electronically (exchange of money for goods and services over networks), not what is described here.",
        "A DSS supports problem-specific decision making with models and data; it does not record or run daily transactions.",
        "Multiprocessing is the simultaneous execution of two or more instructions at the same time; it is the general technique, not the thing described in the question.",
        "Grid computing uses a collection of computers, often owned by multiple individuals or organizations, in a coordinated manner to solve a common problem.",
        "1GB is a storage capacity unit (1,024 MB), not a system, a device or a concept like the one defined."
       ],
       "key": "Model answer: CPU"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2023/2024 · Model B",
   "meta": "1st term · 1 hour · 20 marks · CS104 · Examination Board",
   "note": "Typed from the academy's own typed file, which has the exam and a 'Model answer' for each form. We checked the key against the lectures and it is right in every row. The table is shown as one question per row with the whole word list; each word is used once.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a)</b> What is decision support system (DSS)? Explain with a diagram its components and operation. <i>(5 marks)</i>",
       "ans": "<b>Definition.</b> A decision support system (DSS) is an organized collection of people, procedures, software, databases, and devices that support <b>problem-specific decision making</b> (L2, Information and Decision Support Systems).<br><br><b>Components:</b><br><b>1. Model base:</b> a collection of models used to support a decision maker or user.<br><b>2. Database:</b> a collection of facts and information to assist in decision making.<br><b>3. User interface (dialogue manager):</b> systems and procedures that help decision makers and other users interact with the DSS.<br>Figure 1.11 also shows the software in the middle, the <b>DBMS</b> (manages the database) and the <b>MMS</b>, model management system (manages the model base), plus access to external databases and to the Internet, corporate intranets, extranets and networks.<br><br><b>Operation:</b><br>1. The decision maker asks about a specific problem through the user interface (dialogue manager).<br>2. The DBMS brings the needed facts from the internal database and, if required, from external databases or networks.<br>3. The MMS runs a suitable model from the model base on these facts, for example a what-if calculation.<br>4. The result goes back through the user interface. The user can change the assumptions and try again. The DSS supports the decision; the person takes it.<br><br><b>Diagram</b> (Figure 1.11, Essential DSS Elements):<pre>   Database       Model base\n       ↕              ↕\n ┌────────────┬────────────┐\n │    DBMS    │    MMS     │\n └────────────┴────────────┘\n    ↕            ↕         ↕\n   [A]          [B]       [C]\n [A] access to Internet,\n     networks, other systems\n [B] user interface (dialogue\n     manager) ↔ decision maker\n [C] external database access\n     ↔ external database</pre>",
       "key": "Model answer: the lecture definition, the three components and Figure 1.11. Our answer adds the operation, which the question asks for."
      },
      {
       "type": "written",
       "q": "<b>b)</b> Compare between ROM and RAM and state the types of each one. <i>(5 marks)</i>",
       "ans": "<b>RAM (random access memory):</b> <b>temporary and volatile</b>: its contents are lost when the power goes off. It holds the programs and data in use, and can be read from and written to.<br><b>Types of RAM:</b><br>• SRAM (static RAM): used for high-speed registers and caches.<br>• DRAM (dynamic RAM): used for the main memory in a computer.<br>• SDRAM (synchronous DRAM), and its improved form DDR SDRAM, which doubles the rate at which data moves in and out of main memory.<br>• EDO (Extended Data Out).<br><br><b>ROM (read-only memory):</b> <b>permanent and nonvolatile</b>: its contents stay when the power goes off. It is used mainly for reading fixed instructions, such as the start-up (boot) instructions.<br><b>Types of ROM:</b><br>• ROM (read-only memory).<br>• PROM (programmable read-only memory).<br>• EPROM (erasable programmable read-only memory).<br><br><b>Main differences:</b><br>• Power loss: RAM loses its data, ROM keeps it.<br>• Operation: RAM read and write; ROM read only in normal use.<br>• Use: RAM for the current work; ROM for fixed start-up instructions.<br>• Speed and size: RAM is faster and usually larger ‡.<br>(L4, Types of Memory)",
       "key": "Model answer: RAM is temporary and volatile (SRAM, DRAM, DDR SDRAM); ROM is persistent and nonvolatile (ROM, PROM, EPROM)."
      }
     ]
    },
    {
     "title": "Question 2 · Fill the table with the correct answer",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Give computer ability to make suggestions and function like an expert in a particular field.</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 5,
       "why": "Expert systems give the computer the ability to make suggestions and function like an expert in a particular field (L2, Specialized Business Information Systems). The key words are 'suggestions' and 'expert'.",
       "ow": [
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        null,
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined.",
        "A process is a set of logically related tasks, so it is not the thing defined in this question."
       ],
       "key": "Model answer: Expert system"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>is a network based on Web technologies that allows selected outsiders, such as business partners and customers, to access authorized resources of a company’s intranet.</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 3,
       "why": "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet (L1, Computer-Based Information Systems).",
       "ow": [
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        null,
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined.",
        "A process is a set of logically related tasks, so it is not the thing defined in this question."
       ],
       "key": "Model answer: Extranet"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is the operation that involves capturing and editing data where it is originally created and in a form that can be directly entered into a computer to ensure accuracy and timeliness</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 4,
       "why": "Source data automation is capturing and editing data where it is originally created, in a form that can be directly entered into a computer, to ensure accuracy and timeliness (L5, Input devices; Sheet 2, question 6).",
       "ow": [
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        null,
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined.",
        "A process is a set of logically related tasks, so it is not the thing defined in this question."
       ],
       "key": "Model answer: Source data automation"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Simultaneous execution of the same task on multiple processors to obtain results faster.</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 6,
       "why": "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster (L4, Parallel Computing). The key words are 'same task' and 'multiple processors'.",
       "ow": [
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        null,
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined.",
        "A process is a set of logically related tasks, so it is not the thing defined in this question."
       ],
       "key": "Model answer: Parallel Computing"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is a unit of storage capacity equal 1024 GB</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 8,
       "why": "One terabyte equals 1,024 gigabytes (2 to the power 40 bytes) (L4, Table 3.1, Computer Storage Units).",
       "ow": [
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        null,
        "A process is a set of logically related tasks, so it is not the thing defined in this question."
       ],
       "key": "Model answer: 1TB"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is high-speed memory that a processor can access more rapidly than main memory</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 7,
       "why": "Cache memory is high-speed memory that a processor can access more rapidly than main memory (L4, Types of Memory).",
       "ow": [
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        null,
        "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined.",
        "A process is a set of logically related tasks, so it is not the thing defined in this question."
       ],
       "key": "Model answer: Cache memory"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Set of logically related tasks.</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 9,
       "why": "A process is a set of logically related tasks (L1, Data, Information, and Knowledge); it turns data into information.",
       "ow": [
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined.",
        null
       ],
       "key": "Model answer: Process"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Is a system used to record completed business transactions.</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 1,
       "why": "A transaction processing system (TPS) is used to record completed business transactions (L2, Enterprise Systems). The key words are 'record' and 'completed'.",
       "ow": [
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        null,
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined.",
        "A process is a set of logically related tasks, so it is not the thing defined in this question."
       ],
       "key": "Model answer: TPS"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 2,
       "why": "The control unit sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices (L4, Hardware Components).",
       "ow": [
        "Information is a collection of facts organized so that they have value beyond the facts themselves, not what is defined here.",
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        null,
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined.",
        "A process is a set of logically related tasks, so it is not the thing defined in this question."
       ],
       "key": "Model answer: Control unit"
      },
      {
       "type": "mcq",
       "q": "Fill the table with the correct term: <i>Collection of facts organized in such a way that they have value beyond the facts themselves.</i>",
       "o": [
        "Information",
        "TPS",
        "Control unit",
        "Extranet",
        "Source data automation",
        "Expert system",
        "Parallel Computing",
        "Cache memory",
        "1TB",
        "Process"
       ],
       "a": 0,
       "why": "Information is a collection of facts organized in such a way that they have value beyond the facts themselves (L1, Data, Information, and Knowledge).",
       "ow": [
        null,
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        "The control unit accesses instructions in sequence, decodes them and coordinates the flow of data; that is not what is described here.",
        "An extranet allows selected outsiders, such as business partners and customers, to access authorized resources of a company's intranet.",
        "Source data automation captures and edits data where it is originally created, in a form that goes directly into the computer.",
        "An expert system makes suggestions and functions like an expert in a particular field; that is not what the question describes.",
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        "Cache memory is high-speed memory that a processor can access more rapidly than main memory; it is a store, so it does not fit here.",
        "1TB is a storage capacity unit (1,024 GB), not a system, a device or a concept like the one defined.",
        "A process is a set of logically related tasks, so it is not the thing defined in this question."
       ],
       "key": "Model answer: Information"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023 · Model A",
   "meta": "1st term · 1 hour · 20 marks · CS104 · Examination Board",
   "note": "Typed from the academy's own typed file, which has the exam and a 'Model answer' for each form. We checked the key against the lectures and it is right. In Question 2, item 2 the printed options are broken ('Multiprocessing processing' and 'massively parallel'); the word 'processing' belongs to option c and we put it back.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a)</b> What is an information system? What is the role of feedback in a system? <i>(5 marks)</i>",
       "ans": "<b>Information system (IS):</b> a set of interrelated elements that:<br>• collect (<b>input</b>)<br>• manipulate (<b>process</b>)<br>• <b>store</b><br>• disseminate (<b>output</b>) data and information<br>• provide a corrective reaction (<b>feedback</b> mechanism) to meet an objective (L1, What is an Information System?).<br>Examples: ATMs, airline reservation systems, course reservation systems.<br><br><b>Role of feedback:</b> feedback is information from the system that is used to <b>make changes to input or processing activities</b>. It corrects errors and keeps the system moving toward its objective, so it is critical to the successful operation of a system. Example: a report shows that an employee worked 400 hours in one week instead of 40 ‡; the error is found and the input is corrected.<pre>   ┌─────── Feedback ───────┐\n   ↓            ↓           │\n Input ──→ Processing ──→ Output\n                ↕\n             Storage</pre>",
       "key": "Model answer: the five elements (collect, manipulate, store, disseminate, feedback as a corrective reaction to meet an objective)."
      },
      {
       "type": "written",
       "q": "<b>b)</b> What is meant by the system development life cycle and state its phases? <i>(5 marks)</i>",
       "ans": "<b>Systems development</b> is the activity of creating or modifying existing business systems (L2, Systems Development).<br><br><b>Its five stages:</b><br><b>1. Systems investigation</b> (understand the problem): to gain a clear understanding of the problem to be solved or opportunity to be addressed.<br><b>2. Systems analysis</b> (understand solutions): defines the problems and opportunities of the existing system.<br><b>3. Systems design</b> (select and plan the best solution): determines how the new system will work to meet the business needs defined during systems analysis.<br><b>4. Systems implementation</b> (place the solution into effect): acquiring the various system components defined in the design step, assembling them, and putting the new system into operation.<br><b>5. Systems maintenance and review</b> (evaluate the results of the solution): checks and modifies the system so that it continues to meet changing business needs.<pre> 1 SYSTEMS INVESTIGATION\n   Understand problem\n          ↓\n 2 SYSTEMS ANALYSIS\n   Understand solutions\n          ↓\n 3 SYSTEMS DESIGN\n   Select and plan best solution\n          ↓\n 4 SYSTEMS IMPLEMENTATION\n   Place solution into effect\n          ↓\n 5 SYSTEMS MAINTENANCE & REVIEW\n   Evaluate results of solution\n (arrows also go back from each\n  stage to the earlier ones)</pre>",
       "key": "Model answer: the definition, the figure and the five phases with the lecture's sentences."
      },
      {
       "type": "written",
       "q": "<b>c)</b> Compare between ROM and RAM. <i>(5 marks)</i>",
       "ans": "<b>RAM (random access memory):</b> <b>temporary and volatile</b>: its contents are lost when the power goes off. It holds the programs and data in use, and can be read from and written to.<br><b>Types of RAM:</b><br>• SRAM (static RAM): used for high-speed registers and caches.<br>• DRAM (dynamic RAM): used for the main memory in a computer.<br>• SDRAM (synchronous DRAM), and its improved form DDR SDRAM, which doubles the rate at which data moves in and out of main memory.<br>• EDO (Extended Data Out).<br><br><b>ROM (read-only memory):</b> <b>permanent and nonvolatile</b>: its contents stay when the power goes off. It is used mainly for reading fixed instructions, such as the start-up (boot) instructions.<br><b>Types of ROM:</b><br>• ROM (read-only memory).<br>• PROM (programmable read-only memory).<br>• EPROM (erasable programmable read-only memory).<br><br><b>Main differences:</b><br>• Power loss: RAM loses its data, ROM keeps it.<br>• Operation: RAM read and write; ROM read only in normal use.<br>• Use: RAM for the current work; ROM for fixed start-up instructions.<br>• Speed and size: RAM is faster and usually larger ‡.<br>(L4, Types of Memory)",
       "key": "Model answer: RAM is temporary and volatile (EDO, DRAM, SDRAM); ROM is persistent and nonvolatile (ROM, PROM, EPROM). The 2023/2024 key lists the RAM types as SRAM, DRAM, DDR SDRAM."
      }
     ]
    },
    {
     "title": "Question 2 · Select the most appropriate answer",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "is a collection of raw facts organized and processed so that it has additional value beyond the value of the individual facts.",
       "o": [
        "Data",
        "Knowledge",
        "Information",
        "Expertise"
       ],
       "a": 2,
       "why": "Information is a collection of facts organized in such a way that they have value beyond the facts themselves (L1, Data, Information, and Knowledge).",
       "ow": [
        "Data is raw facts that have not been organized yet, so it has no added value or understanding in it.",
        "Knowledge is the awareness and understanding of a set of information; that is not the thing defined in this question.",
        null,
        "Expertise is the skill a person has in a field; the lectures do not define it as organized facts."
       ],
       "key": "Model answer: (c)"
      },
      {
       "type": "mcq",
       "q": "simultaneous execution of two or more instructions at the same time",
       "o": [
        "parallel computing",
        "Multiprocessing",
        "massively parallel processing",
        "distributed computing"
       ],
       "a": 1,
       "why": "Multiprocessing is the simultaneous execution of two or more instructions at the same time (L4, Multiprocessing). The key word is 'instructions'; parallel computing speaks about one 'task'.",
       "ow": [
        "Parallel computing is the simultaneous execution of the same task on multiple processors to obtain results faster; the wording in the question is different.",
        null,
        "Massively parallel processing links hundreds or thousands of processors, each with its own bus, memory, disks and OS copy, to operate in parallel; it does not match this definition.",
        "Distributed computing spreads work over separate computers connected by a network ‡; it is not the execution of two or more instructions at the same time."
       ],
       "key": "Model answer: (b)"
      },
      {
       "type": "mcq",
       "q": "Sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices",
       "o": [
        "control unit",
        "router",
        "registers",
        "workstation"
       ],
       "a": 0,
       "why": "The control unit sequentially accesses program instructions, decodes them, and coordinates the flow of data in and out of the ALU, registers, primary storage, and even secondary storage and various output devices (L4, Hardware Components).",
       "ow": [
        null,
        "A router is a network device that connects networks; it is not a part of the CPU at all.",
        "Registers are high-speed storage areas inside the CPU; they hold data and instructions but do not coordinate or compute.",
        "A workstation is a type of computer system, not a unit inside the CPU that decodes instructions."
       ],
       "key": "Model answer: (a)"
      },
      {
       "type": "mcq",
       "q": "the operation that involves capturing and editing data where it is originally created and in a form that can be directly entered into a computer to ensure accuracy and timeliness is called:",
       "o": [
        "data entry",
        "Source data automation",
        "data input",
        "enterprise data storage solution"
       ],
       "a": 1,
       "why": "Source data automation is capturing and editing data where it is originally created, in a form that can be directly entered into a computer, to ensure accuracy and timeliness (L5, Input devices; Sheet 2, question 6).",
       "ow": [
        "Data entry only converts human-readable data into machine-readable form; it can happen later and far from where the data was created.",
        null,
        "Data input transfers machine-readable data into the system; it says nothing about capturing the data at its source.",
        "An enterprise data storage solution is a general name for storing an organization's data (attached storage, NAS or SAN), not the specific thing defined."
       ],
       "key": "Model answer: (b)"
      },
      {
       "type": "mcq",
       "q": "Over time, decision support systems, executive information systems, online analytical processing, business intelligence, and business analytics have gained in capabilities and expanded in scope to add new functionality, but they have all had the goal of:",
       "o": [
        "processing business transactions as rapidly and accurately as possible",
        "providing routine information to managers",
        "deriving the most value out of the data available",
        "enabling the sharing of information across organizations units"
       ],
       "a": 2,
       "why": "All these tools analyze data to help decisions, so their common goal is to derive the most value out of the data available (Sheet 1, group C, question 5; L2).",
       "ow": [
        "Fast and accurate processing of transactions is the goal of a TPS, which is not in the list.",
        "Routine information for managers is the job of the MIS; the listed tools go beyond routine reports.",
        null,
        "Sharing information across units is what integrated enterprise systems such as ERP give."
       ],
       "key": "Model answer: (c)"
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2022/2023 · Model B",
   "meta": "1st term · 1 hour · 20 marks · CS104 · Examination Board",
   "note": "Typed from the academy's own typed file, which has the exam and a 'Model answer' for each form. We checked the key against the lectures and it is right.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>a)</b> Compare between Data and Information. <i>(5 marks)</i>",
       "ans": "<b>Data:</b> raw facts that represent a person, place, object or event. They are not organized and have little value beyond themselves.<br><b>Information:</b> a collection of facts organized in such a way that they have value beyond the facts themselves (L1, Data, Information, and Knowledge).<br><br><b>Comparison:</b><br>• <b>State:</b> data is raw; information is organized and processed.<br>• <b>Role:</b> data is the input; information is the output of the transformation process (a set of logically related tasks: selecting, organizing and manipulating data, using knowledge).<br>• <b>Value:</b> information helps in decision making; data alone does not.<br>• <b>Example:</b> 35, 42, 29, 18 are data. 'The average test score is 31' is information, because (35 + 42 + 29 + 18) / 4 = 124 / 4 = 31.",
       "key": "Model answer: raw facts that represent data of a person, place, object or event / a collection of facts organized so that they have value beyond the facts themselves."
      },
      {
       "type": "written",
       "q": "<b>b)</b> Explain the machine instruction cycle. <i>(5 marks)</i>",
       "ans": "The CPU executes every instruction in a <b>machine cycle of four steps</b> (L4, Hardware Components in Action):<br><br><b>Instruction phase (I-Time):</b><br><b>Step 1: Fetch instruction.</b> The control unit gets the next instruction, and the needed data, from memory.<br><b>Step 2: Decode instruction.</b> The control unit interprets the instruction and sends the needed data and signals to the right place (registers, ALU).<br><br><b>Execution phase (E-Time):</b><br><b>Step 3: Execute instruction.</b> The ALU carries out the instruction: a mathematical calculation or a logical comparison.<br><b>Step 4: Store results.</b> The result is stored in registers or memory.<br><br>Then the cycle repeats for the next instruction. The time to do it is the machine cycle time, measured in nanoseconds or picoseconds, or as MIPS (millions of instructions per second).<pre>      Processing device (CPU)\n ┌───────────────┬──────────────┐\n │ Control unit  │     ALU      │\n │ (2) Decode    │ (3) Execute  │\n │    I-Time     │    E-Time    │\n ├───────────────┴──────────────┤\n │ (1) Fetch  Registers (4)Store│\n └───↑──────────────────────↓───┘\n ┌──────────────────────────────┐\n │            Memory            │\n └──────────────────────────────┘</pre>",
       "key": "Model answer: fetch from memory, decode, execute, store results in registers or memory, with the figure."
      },
      {
       "type": "written",
       "q": "<b>c)</b> Compare between intranet and extranet and how they are used? <i>(5 marks)</i>",
       "ans": "<b>Intranet:</b> an internal network that allows people <b>within</b> an organization to exchange information and work on projects.<br><b>Extranet:</b> a network that allows <b>selected outsiders</b>, such as business partners and customers, to access <b>authorized resources</b> of a company's intranet (L1, Computer-Based Information Systems).<br><br><b>Comparison:</b><br>• <b>Users:</b> intranet: employees only. Extranet: employees plus selected partners, suppliers and customers.<br>• <b>What can be reached:</b> intranet: the organization's internal resources. Extranet: only the part that outsiders are authorized to see.<br>• <b>Both</b> are based on Web technologies and are private, unlike the Internet, which is the world's largest network and is open to all.<br><br><b>How they are used:</b><br>• Intranet: internal news, sharing files, collaboration and project work, employee forms.<br>• Extranet: a supplier checks the stock level, a customer follows an order, a partner shares project documents.",
       "key": "Model answer: the two lecture definitions."
      }
     ]
    },
    {
     "title": "Question 2 · Select the most appropriate answer",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Two quality characteristics that are critical for data used in accounting for the management of company assets, such as cash, inventory, and equipment are.",
       "o": [
        "flexibility and accuracy",
        "security and relevancy",
        "accuracy and completeness",
        "relevancy and economical"
       ],
       "a": 2,
       "why": "If information is not accurate or complete, people make poor decisions that cost thousands or millions (L1, The Characteristics of Valuable Information). Accounts for cash, inventory and equipment must have no errors and leave nothing out.",
       "ow": [
        "Accuracy is right, but flexibility means use for many purposes, which is not critical for accounts.",
        "Security and relevancy are useful, but an account can be secure and relevant and still be wrong or incomplete.",
        null,
        "Economical is about the cost of producing the information; cheap but wrong accounts are useless."
       ],
       "key": "Model answer: (c)"
      },
      {
       "type": "mcq",
       "q": "high-speed memory that a processor can access more rapidly than main memory",
       "o": [
        "ROM",
        "RAM",
        "SDRAM",
        "Cache memory"
       ],
       "a": 3,
       "why": "Cache memory is high-speed memory that a processor can access more rapidly than main memory (L4, Types of Memory).",
       "ow": [
        "ROM is nonvolatile read-only memory that keeps fixed instructions; it is not made for speed and is slower than cache.",
        "RAM is the temporary, volatile main memory itself; cache is the one that is faster than it.",
        "SDRAM (Synchronous DRAM) is one type of RAM used as main memory, so it is not faster than main memory.",
        null
       ],
       "key": "Model answer: (d)"
      },
      {
       "type": "mcq",
       "q": "are the primary device type used by people around the world to communicate, go online, and access and share information.",
       "o": [
        "Smartphones",
        "Laptops",
        "Personal computers",
        "Tablets"
       ],
       "a": 0,
       "why": "Smartphones are the most used device for communicating and going online around the world (Sheet 1, group C, question 3). They belong to the handheld computers (L5, Computer System Types).",
       "ow": [
        null,
        "Laptops are portable computers used mainly for work and study; far fewer people carry one all day.",
        "Personal computers were the main device in the past, but they stay in one place and have been passed by phones.",
        "Tablets are used by fewer people than phones, and mostly for viewing content."
       ],
       "key": "Model answer: (a)"
      },
      {
       "type": "mcq",
       "q": "is an organized collection of people, procedures, software, databases, and devices that provides routine information to managers and decision makers.",
       "o": [
        "transaction processing system (TPS)",
        "management information system (MIS)",
        "enterprise resource planning (ERP) system",
        "supply chain management system"
       ],
       "a": 1,
       "why": "A management information system (MIS) provides routine information to managers and decision makers (L2, Information and Decision Support Systems). The key word is 'routine'.",
       "ow": [
        "A TPS records completed business transactions such as sales and payroll; it does not have the job described here.",
        null,
        "ERP is a set of integrated programs that manages the vital business operations of an entire multisite, global organization, not a source of routine reports for managers.",
        "A supply chain management system follows goods from raw materials to customer delivery; routine reports for managers are not its purpose."
       ],
       "key": "Model answer: (b)"
      },
      {
       "type": "mcq",
       "q": "A high-speed, special-purpose network that integrates different types of data storage devices into a single storage system and connects them to computing resources across an entire organization is called:",
       "o": [
        "network-attached storage",
        "storage as a service",
        "storage area network",
        "enterprise data storage solution"
       ],
       "a": 2,
       "why": "A storage area network (SAN) is a special-purpose network that provides high-speed connections between data storage devices and computers (L5, Enterprise Storage Options, Figure 3.9).",
       "ow": [
        "NAS is storage devices attached to a network instead of to a single computer; it is not itself a special-purpose high-speed network.",
        "Storage as a service means renting space from a data storage provider and reaching it through the Internet.",
        null,
        "An enterprise data storage solution is a general name for storing an organization's data (attached storage, NAS or SAN), not the specific thing defined."
       ],
       "key": "Model answer: (c)"
      }
     ]
    }
   ]
  }
 ]
};
