// Software Engineering: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.se = {
 "id": "se",
 "name": "Software Engineering",
 "short": "Software Eng",
 "code": "CS315",
 "by": "Dr. Arabi Keshk, Dr. Mahmoud Gadallah, Dr. Nora Niazy, Dr. Mohamed Awad",
 "lectures": [
  {
   "n": 1,
   "title": "Introduction to Software Engineering",
   "notes": [
    {
     "h": "Software, engineering and software engineering",
     "pts": [
      "<b>Software</b> is <b>more than just code</b>. It is a collection of <b>executable programming code, associated libraries, and documentation</b>.",
      "A <b>software product</b> is software created for a <b>specific requirement</b>.",
      "<b>Engineering</b> is developing products using <b>well-defined, scientific principles and methods</b>.",
      "So <b>software engineering</b> is an <b>engineering branch</b> focused on developing software products using scientific <b>principles, methods and procedures</b>, resulting in <b>efficient and reliable</b> software.",
      "<b>IEEE definition (learn it by heart):</b> \"The application of a <b>systematic, disciplined, quantifiable</b> approach to the <b>development, operation and maintenance</b> of software.\"",
      "It can also be seen as a <b>systematic collection of past experiences</b>, arranged into <b>methodologies and guidelines</b>.",
      "<b>Small programs might not need</b> these principles. <b>Large software products absolutely require them</b> to achieve good quality <b>cost-effectively</b>.",
      "<b>Lab definition:</b> \"an area of <b>applied computer science</b> that <b>designs, develops, tests and maintains</b> software applications using defined engineering <b>processes and best practices</b>\".",
      "<b>Sommerville's definition (Chapter 1 deck):</b> an engineering discipline concerned with <b>all aspects of software production</b>, from the early stages of system specification to maintaining the system after it has gone into use.",
      "<b>Older slides, cost view:</b> that form of engineering that applies the principles of <b>computer science and mathematics</b> to achieve <b>cost-effective solutions to software problems</b>."
     ]
    },
    {
     "h": "Reducing complexity: abstraction and decomposition",
     "pts": [
      "Without software engineering, developing <b>large, complex programs</b> is difficult. It reduces programming complexity through <b>two key techniques</b>: abstraction and decomposition.",
      "<b>Abstraction</b> simplifies a problem by <b>omitting irrelevant details</b>, focusing only on the aspects <b>relevant to a specific purpose</b>.",
      "Once the simpler problem is solved, the omitted details are considered for the <b>next lower level of abstraction</b>.",
      "<b>Decomposition</b> divides a complex problem into <b>several smaller, independent problems</b>. Their solutions are then <b>combined</b>.",
      "<b>Effective decomposition minimizes interactions</b> between components, to ensure independent solutions.",
      "<b>Why they are crucial:</b> complexity and difficulty grow <b>exponentially</b> as commercial software gets larger. These two techniques manage that growth.",
      "<b>Our example (a university registration system):</b> showing a course only as \"code, name, seats\" and leaving out how it is stored is abstraction. Splitting the system into login, course list, registration and payment is decomposition."
     ],
     "fig": [
      "se-1-cut"
     ],
     "figAt": {
      "se-1-cut": 4
     },
     "figH": {
      "se-1-cut": "Omit details, or cut into parts"
     }
    },
    {
     "h": "Why software engineering is essential",
     "pts": [
      "The need arises from the <b>rapid changes in user requirements</b> and in the <b>environments</b> in which software operates. Software engineering provides a <b>scientific process</b> for managing the five challenges in the table.",
      "<b>Exam trap:</b> the list says <b>large</b> software and <b>dynamic</b> nature. \"Small software\" and \"static nature\" are the opposites and are wrong choices.",
      "<b>Lab 1 gives five reasons why it is important:</b> (1) it <b>improves software quality</b>: structured processes ensure fewer bugs and better performance; (2) it <b>manages complexity</b>; (3) it <b>saves time and cost</b>: planning, design and testing prevent expensive failures later; (4) it <b>ensures scalability and maintainability</b>: well-designed systems handle growth and future changes easily; (5) it <b>increases reliability and security</b>: fewer system crashes and vulnerabilities.",
      "<b>The Chapter 1 deck says it in one line:</b> complex systems need a <b>disciplined approach</b> for designing, developing and managing them. Virtually all countries depend on complex computer-based systems."
     ],
     "table": [
      [
       "Challenge",
       "What the slide says"
      ],
      [
       "Large software",
       "Building a house requires more than just bricks. Large software projects also demand a scientific process to manage their scale and complexity."
      ],
      [
       "Scalability",
       "Without engineering principles, scaling existing software would be harder than recreating it, leading to inefficient development cycles."
      ],
      [
       "Cost",
       "Hardware costs have decreased, but software development remains expensive without proper processes. Software engineering helps control costs."
      ],
      [
       "Dynamic nature",
       "Software constantly evolves with user environments. Engineering principles facilitate new enhancements and adaptations to existing systems."
      ],
      [
       "Quality management",
       "A structured development process ensures a better and higher-quality software product."
      ]
     ],
     "fig": [
      "se-1-essential"
     ],
     "figAt": {
      "se-1-essential": 1
     },
     "figH": {
      "se-1-essential": "Test an exam choice against the five challenges"
     }
    },
    {
     "h": "The software crisis and three famous failures",
     "pts": [
      "<b>Software development crisis: projects were</b> (1) late, (2) over budget, (3) unreliable, (4) difficult to maintain, (5) performing poorly.",
      "Errors in computer software can have <b>devastating effects</b>. The table has the three examples of the slides.",
      "<b>Remember the cause of each:</b> Ariane 5 is the <b>overflow error</b> (a 64-bit number into a 16-bit space), London Ambulance is the <b>overload</b> problem, the UK flights are a <b>glitch</b> in air traffic control.",
      "<b>Therefore:</b> a <b>well-disciplined approach</b> to software development and management is necessary. This is called <b>engineering</b>.",
      "<b>Why do bugs and failures occur in software?</b> The doctors' revision sheet answers: because of <b>both companies and developers</b>. Developers make mistakes, and companies set the plans, times and requirements ‡."
     ],
     "table": [
      [
       "Example",
       "What happened",
       "Result"
      ],
      [
       "2009, computer glitch delays flights (Saturday 3 October, London)",
       "A glitch in an air traffic control system in Scotland. The agency reverted to backup equipment and the problem was fixed a few hours later.",
       "Dozens of flights from the UK were delayed. No safety issue."
      ],
      [
       "1996, Ariane 5 explosion",
       "An overflow error: trying to store a 64-bit number into a 16-bit space. The European Space Agency had spent 10 years and $7 billion.",
       "Crash after 36.7 seconds."
      ],
      [
       "1992, London Ambulance Service (considered the largest in the world)",
       "Overloaded. It was unable to keep track of the ambulances and their statuses, sent multiple units to some locations and none to others, and generated many exception messages.",
       "46 deaths."
      ]
     ],
     "fig": [
      "se-1-overflow"
     ],
     "figAt": {
      "se-1-overflow": 2
     },
     "figH": {
      "se-1-overflow": "What happens when the number does not fit"
     }
    },
    {
     "h": "Programming versus software engineering",
     "pts": [
      "<b>Programming</b> is the activity of <b>writing computer programs</b>. When it uses recognized engineering standards in the production of software, it is a <b>proper part of</b> software engineering (older slides).",
      "In the table, read each row as <b>narrow against broad</b>: one task against the whole system and its lifecycle.",
      "The <b>timeframe</b> row is easy to ask: programming is <b>hours or days</b>, software engineering is <b>months or years</b>."
     ],
     "table": [
      [
       "Feature",
       "Programming",
       "Software engineering"
      ],
      [
       "Scope",
       "Narrow: focused on a specific task or problem",
       "Broad: focused on the entire system and its lifecycle"
      ],
      [
       "Focus",
       "Writing functional code and logic",
       "Solving problems through structured processes, architecture and teamwork"
      ],
      [
       "Primary activity",
       "Coding, debugging and testing individual components",
       "Requirements gathering, system design, testing, deployment and maintenance"
      ],
      [
       "Timeframe",
       "Short-term (hours or days to complete a script)",
       "Long-term (months or years to build and maintain a system)"
      ],
      [
       "Example",
       "Writing a specific Flutter widget for a screen, or a SQL query to fetch data",
       "Architecting a full mobile application, designing the database ERD, setting up computer network protocols, and managing versions over time"
      ]
     ]
    },
    {
     "h": "What is software? Programs, data and documentation",
     "pts": [
      "<b>Figure \"What is software?\":</b> software in the middle, joined to three parts: <b>programs</b>, <b>data</b> and <b>documentation</b>. Documentation has two kinds: <b>system documentation</b> and <b>user documentation</b>.",
      "<b>IEEE 1988 definition (older slides, asked as True or False):</b> \"computer programs, procedures, and possibly associated <b>documentation and data</b> pertaining to the <b>operation of a computer system</b>\".",
      "<b>Engineering (Shaw, 1989, older slides)</b> is the systematic application of <b>scientific knowledge</b> in creating and building <b>cost-effective solutions to practical problems</b> in the service of humankind.",
      "In the revision sheet the same idea is written as \"<b>set of programs, documentation and configuration of data</b>\". \"Set of programs\" alone is a wrong choice.",
      "<b>Output of software engineering (older slides):</b> not programs only, but <b>programs and all documentation</b> required for <b>installing, using, developing and maintaining</b> these programs.",
      "<b>System software</b> (revision sheet) is a <b>computer program</b>. It runs and manages the computer itself, for example an operating system ‡.",
      "Software is <b>developed</b>, it is <b>not manufactured</b> like other engineering products. The revision sheet marks the sentence \"can be manufactured using the same technologies used for other engineering artifacts\" <b>false</b>."
     ],
     "fig": [
      "se-1-parts"
     ],
     "figAt": {
      "se-1-parts": 3
     },
     "figH": {
      "se-1-parts": "Programs alone are not software"
     }
    },
    {
     "h": "Software products and application types",
     "pts": [
      "<b>Generic products:</b> stand-alone systems that are <b>marketed and sold to any customer</b> who wishes to buy them. Examples: PC software such as graphics programs, project management tools, CAD software, and software for specific markets such as appointments systems for dentists.",
      "<b>Customized (bespoke) products:</b> software <b>commissioned by a specific customer</b> to meet their own needs. Examples: embedded control systems, air traffic control software, traffic monitoring systems.",
      "<b>Who owns the specification?</b> Generic: the <b>software developer</b> owns it and the developer decides on changes. Customized: the <b>customer</b> owns it and the customer decides on the changes that are required.",
      "<b>Trap:</b> the dentist appointments system is <b>generic</b>. It targets a specific market, but any dentist can buy it.",
      "<b>Application types</b> are in the table. The first three are in the older lab, all eight in the older slides.",
      "Numerically, there are probably <b>more embedded systems</b> than any other type of system."
     ],
     "table": [
      [
       "Application type (older slides)",
       "Description"
      ],
      [
       "Stand-alone applications",
       "Run on a local computer such as a PC. They include all necessary functionality and do not need to be connected to a network."
      ],
      [
       "Interactive transaction-based applications",
       "Execute on a remote computer and are accessed by users from their own PCs or terminals. They include web applications such as e-commerce."
      ],
      [
       "Embedded control systems",
       "Software control systems that control and manage hardware devices."
      ],
      [
       "Batch processing systems",
       "Business systems designed to process data in large batches: large numbers of individual inputs create corresponding outputs."
      ],
      [
       "Entertainment systems",
       "Primarily for personal use, intended to entertain the user."
      ],
      [
       "Systems for modeling and simulation",
       "Developed by scientists and engineers to model physical processes or situations, which include many separate, interacting objects."
      ],
      [
       "Data collection systems",
       "Collect data from their environment using a set of sensors and send it to other systems for processing."
      ],
      [
       "Systems of systems",
       "Composed of a number of other software systems."
      ]
     ],
     "fig": [
      "se-1-owner"
     ],
     "figAt": {
      "se-1-owner": 3
     },
     "figH": {
      "se-1-owner": "A change request: who decides?"
     }
    },
    {
     "h": "Software engineering, computer science, systems engineering, computer engineering",
     "pts": [
      "<b>Against computer science:</b> computer science is <b>theory and fundamentals</b>. Software engineering is the <b>practicalities</b> of software design, development and delivery of useful software.",
      "<b>Against systems engineering:</b> systems engineering covers <b>all aspects</b> of computer-based systems: <b>hardware + software + process</b>. Software engineering deals with the software and is <b>part of</b> systems engineering. Systems engineering is also the <b>older</b> field.",
      "Systems engineering is an <b>interdisciplinary</b> field (computer, software and process engineering). It focuses on how complex engineering projects should be <b>designed and managed</b>.",
      "<b>Computer engineering (older slides)</b> generally covers the <b>architectural and design-engineering topics</b> required for the development and production of <b>computing devices and systems</b>. The sheet turns this into \"generally <b>not</b> covers\", which is false.",
      "Computer science gives <b>important foundation knowledge</b> for software engineers. Dijkstra: \"Computer science is no more about computers than astronomy is about telescopes.\""
     ],
     "table": [
      [
       "Field",
       "Concerned with"
      ],
      [
       "Computer science",
       "Theory and fundamentals: the scientific principles of information processes, structures and procedures"
      ],
      [
       "Software engineering",
       "The practicalities of designing, developing and delivering useful software"
      ],
      [
       "Systems engineering",
       "All aspects of computer-based systems: hardware, software and process engineering"
      ],
      [
       "Computer engineering",
       "Architecture and design of computing devices and systems"
      ]
     ],
     "fig": [
      "se-1-fields"
     ],
     "figAt": {
      "se-1-fields": 3
     },
     "figH": {
      "se-1-fields": "Which field is inside which?"
     }
    },
    {
     "h": "The software process: four fundamental activities",
     "pts": [
      "A <b>software process</b> is the <b>activities and results that produce a software product</b>. The four fundamental activities are in the table: <b>specification, development, validation, evolution</b>.",
      "<b>Exam question:</b> \"... is a software development activity that is not a part of software processes\": <b>Dependence</b>. The other choices were validation, specification and development.",
      "<b>Software process model:</b> a description of the software process that represents <b>one view</b> of it. Three example views: <b>workflow</b> (activities are human actions: input, output and dependencies), <b>dataflow</b> (activities are transformations of information: how input becomes output), <b>role/action</b> (the role of the people involved in each step).",
      "<b>Three general process models:</b> the <b>waterfall approach</b>, <b>iterative development</b>, and <b>component-based software engineering (CBSE)</b>, where the system is assembled from existing components. Lecture 2 explains the models.",
      "<b>The essence of software engineering practice</b> (revision sheet, true): <b>understand the problem, plan a solution, carry out the plan, examine the result for accuracy</b>.",
      "<b>Umbrella activities</b>, such as software quality assurance, are applied <b>throughout</b> the software process. The sheet's \"only during the initial phases\" is <b>false</b>."
     ],
     "table": [
      [
       "Activity",
       "Meaning",
       "The question it answers"
      ],
      [
       "Software specification",
       "Customers and engineers define the software to be produced and the constraints on its operation",
       "What does the customer need? What are the constraints?"
      ],
      [
       "Software development",
       "The software is designed and programmed",
       "Design and programming"
      ],
      [
       "Software validation",
       "The software is checked to ensure that it is what the customer requires",
       "Does it meet the requirements?"
      ],
      [
       "Software evolution",
       "The software is modified to reflect changing customer and market requirements",
       "What must change?"
      ]
     ],
     "fig": [
      "se-1-process"
     ],
     "figAt": {
      "se-1-process": 1
     },
     "figH": {
      "se-1-process": "One product through the four activities"
     }
    },
    {
     "h": "Characteristics of good software: three aspects",
     "pts": [
      "A well-engineered software product is judged by <b>what it offers and its usability</b>, across <b>three main aspects</b>: <b>operational, transitional, maintenance</b>.",
      "<b>Operational</b> = how well it performs in operation. <b>Transitional</b> = its ability to <b>move between platforms</b>. <b>Maintenance</b> = its capacity to be maintained in an <b>evolving environment</b>.",
      "<b>Easy to mix up:</b> <b>adaptability</b> is transitional, <b>flexibility</b> and <b>scalability</b> are maintenance, <b>efficiency</b> and <b>budget</b> are operational.",
      "<b>Exam 2025/2026:</b> \"Good software is satisfying criteria such as: usability, reusability, maintainability, all answers\". It is <b>all answers</b>: one item from each aspect.",
      "<b>In essence:</b> software engineering applies engineering concepts to produce <b>efficient, durable, scalable, in-budget and on-time</b> software products.",
      "In general, software succeeds only if its behaviour is consistent with the objectives of its <b>users and customers</b> ‡. The revision sheet writes \"objectives of its <b>designers</b>\" and marks it <b>false</b>."
     ],
     "table": [
      [
       "Aspect",
       "Criteria (complete list)"
      ],
      [
       "Operational",
       "budget, usability, efficiency, correctness, functionality, dependability, security, safety"
      ],
      [
       "Transitional",
       "portability, interoperability, reusability, adaptability"
      ],
      [
       "Maintenance",
       "modularity, maintainability, flexibility, scalability"
      ]
     ],
     "fig": [
      "se-1-aspects"
     ],
     "figAt": {
      "se-1-aspects": 3
     },
     "figH": {
      "se-1-aspects": "Which aspect does this criterion belong to?"
     }
    },
    {
     "h": "Essential attributes of good software",
     "pts": [
      "<b>The short answer:</b> good software should deliver the <b>required functionality and performance</b> to the user and should be <b>maintainable, dependable and usable</b>.",
      "<b>Exam choice (two papers of 2023/2024):</b> \"Attributes of good software is\": <b>Maintainability & functionality</b>. Each word alone is also offered, but the option with both is the complete one.",
      "<b>Functional attributes</b> are about performance: <b>what the system does</b>. <b>Non-functional attributes</b> are about quality: <b>how the system does it</b>.",
      "The Chapter 1 deck lists maintainability, dependability, efficiency and <b>usability</b>. The older slides and the older lab have <b>acceptability</b> in the last place. The table holds all of them.",
      "Maintainability is a <b>critical</b> attribute, because software change is an <b>inevitable requirement</b> of a changing business environment.",
      "<b>Slide activity, key items of three systems:</b> interactive game: players, score, scenes, theme. Banking system: client accounts, stocks, bonds, money transfers. Cardiac monitor in an ICU unit: heart rate, temperature, blood pressure."
     ],
     "table": [
      [
       "Attribute",
       "Description"
      ],
      [
       "Maintainability",
       "Written so that it can evolve to meet the changing needs of customers. Evolution qualities such as testability and extensibility."
      ],
      [
       "Dependability and security",
       "Reliability, security and safety. It should not cause physical or economic damage in the event of system failure. Malicious users should not be able to access or damage the system."
      ],
      [
       "Efficiency",
       "No wasteful use of system resources such as memory and processor cycles: responsiveness (response time), processing time, memory utilization."
      ],
      [
       "Usability",
       "Easy to learn by the target users, efficient to use to accomplish a task, satisfying to use by the intended users."
      ],
      [
       "Acceptability",
       "Acceptable to the type of users for which it is designed: understandable, usable and compatible with the other systems they use."
      ]
     ]
    },
    {
     "h": "Costs, methods and CASE",
     "pts": [
      "<b>Roughly 60%</b> of software costs are <b>development</b> costs and <b>40%</b> are <b>testing</b> costs. For <b>custom software, evolution costs often exceed development costs</b>.",
      "The cost depends on <b>the process used</b> and <b>the type of software being developed</b>. Each generic approach has a different profile of cost distribution.",
      "<b>The cost bars</b> (table, read from the drawing, so about): in all of them testing is a big part, and for <b>generic products system testing is the biggest</b>. In long-lifetime systems, evolution costs about <b>3 times</b> the development.",
      "<b>What are the best methods?</b> There is <b>no single best method</b>. Games should be developed using a <b>series of prototypes</b>. <b>Safety critical control systems</b> require a <b>complete and analyzable specification</b>. All projects must be professionally managed and developed.",
      "<b>CASE = Computer Aided Software Engineering:</b> programs that support <b>requirements analysis, system modeling, debugging and testing</b>.",
      "<b>Reverse engineering</b> (revision sheet) is the process of <b>generating analysis and design documents</b> from existing software. Re-engineering rebuilds the existing software itself ‡."
     ],
     "table": [
      [
       "Bar in the slides",
       "Parts, in order (about)"
      ],
      [
       "Waterfall model",
       "specification 15, design 25, development 20, integration and testing 40"
      ],
      [
       "Iterative development",
       "specification 10, iterative development 55, system testing 35"
      ],
      [
       "Component-based SE",
       "specification 15 to 20, development 30, integration and testing 50"
      ],
      [
       "Generic software",
       "specification under 10, development 30, system testing 60"
      ],
      [
       "Long-lifetime systems (development = 100)",
       "system development 100, system evolution 300"
      ]
     ],
     "fig": [
      "se-1-costs"
     ],
     "figAt": {
      "se-1-costs": 2
     },
     "figH": {
      "se-1-costs": "Where does the cost go?"
     }
    },
    {
     "h": "Challenges, and software engineering for the web",
     "pts": [
      "<b>Three key challenges:</b> heterogeneity, delivery, trust (table). In FAQ words: coping with <b>increasing diversity</b>, demands for <b>reduced delivery times</b>, and developing <b>trustworthy software</b>.",
      "The older lab lists two of them: demands for reduced delivery times, and delivering trustworthy software. It adds why software engineering matters: we need <b>reliable and trustworthy software</b> because it is intertwined with all aspects of our lives.",
      "<b>What the web changed:</b> it led to the availability of <b>software services</b> and the possibility of developing <b>highly distributed service-based systems</b>, and to advances in programming languages and <b>software reuse</b>.",
      "<b>Older slides:</b> the web is now a <b>platform for running applications</b>. <b>Web services</b> allow application functionality to be accessed over the web. <b>Cloud computing</b> is the provision of computer services where applications <b>run remotely on the cloud</b>: users do not buy the software, they <b>pay according to use</b>.",
      "Web-based systems are complex distributed systems, but the <b>fundamental principles of software engineering apply to them in the same way</b> as to any other type of system.",
      "<b>Four points of web software engineering (older slides):</b> (1) <b>software reuse</b> is the dominant approach; (2) <b>incremental and agile development</b>, because it is impractical to specify all requirements in advance; (3) <b>service-oriented systems</b>, whose components are stand-alone web services; (4) <b>rich interfaces</b> within a web browser, with technologies such as AJAX and HTML5.",
      "<b>Planning ahead for reuse</b> reduces the cost and increases the value of the systems into which the reused parts are incorporated (revision sheet, true)."
     ],
     "table": [
      [
       "Challenge",
       "Why?",
       "Software needs to"
      ],
      [
       "Heterogeneity",
       "Different computers, different platforms, different support systems",
       "Cope with this variability"
      ],
      [
       "Delivery",
       "Businesses are more responsive, so supporting software needs to evolve as rapidly",
       "Be delivered in shorter time without compromising quality"
      ],
      [
       "Trust",
       "Software is a part of many aspects of our lives (work, study, leisure)",
       "Demonstrate that it can be trusted by users"
      ]
     ]
    },
    {
     "h": "Older slides: history, urgency and the software engineer",
     "pts": [
      "<b>Origin of the term:</b> it first appeared at <b>NATO-sponsored conferences in 1968 and 1969</b> in Germany and Italy. It was meant to provoke thought about what was called the <b>software crisis</b>.",
      "Before that, producing software was a <b>largely artistic practice by creative individuals</b>, like early craftsmen before the industrial revolution. Several university professors then helped to regularize, define and automate its practice.",
      "<b>Late 1960s and 1970s:</b> advances in industry and academia to characterize better software products and to establish a business basis for large-scale software development.",
      "<b>1982, U.S. Department of Defense:</b> a joint service task force reviewed its software problems. This resulted in the <b>Software Engineering Institute (SEI)</b> at Carnegie Mellon University, the <b>STARS</b> program (Software Technology for Adaptable Reliable Systems) and the <b>Ada</b> program.",
      "<b>Industry:</b> the Software Productivity Consortium (U.S. aerospace organizations) and the software division of the Micro-Electronics and Computer Consortium (computer manufacturers). Similar initiatives exist in Europe and Japan, largely under government sponsorship.",
      "<b>Urgency, three reasons:</b> (1) new semiconductor technology; (2) national and international economies are increasingly dependent on computers; (3) the increase of software engineering cost. The solution is to use <b>documentation based on certain standards</b>, which is software engineering.",
      "<b>Another definition there:</b> the science concerned with building software systems <b>larger than would normally be tackled by a single individual</b>. It uses engineering principles and has both <b>technical and non-technical</b> aspects.",
      "<b>The software engineer must be able to:</b> communicate <b>orally and in writing</b>, <b>understand the user's problems</b> and translate them into the software domain, and understand the <b>project management problems</b> of software production.",
      "Most software projects are initiated to try to meet some <b>business need</b> (revision sheet, true)."
     ]
    }
   ],
   "cards": [
    [
     "Software (Lecture 1)",
     "A collection of executable programming code, associated libraries, and documentation. It is more than just code."
    ],
    [
     "Software (IEEE 1988, older slides)",
     "Computer programs, procedures, and possibly associated documentation and data pertaining to the operation of a computer system."
    ],
    [
     "Software engineering (IEEE)",
     "The application of a systematic, disciplined, quantifiable approach to the development, operation and maintenance of software."
    ],
    [
     "Software engineering (older slides)",
     "The form of engineering that applies the principles of computer science and mathematics to achieve cost-effective solutions to software problems."
    ],
    [
     "Abstraction",
     "Simplifies a problem by omitting irrelevant details and focusing only on aspects relevant to a specific purpose. The omitted details are considered at the next lower level."
    ],
    [
     "Decomposition",
     "Divides a complex problem into several smaller, independent problems, then combines their solutions. Good decomposition minimizes interactions between components."
    ],
    [
     "Why is software engineering essential? (5)",
     "1. Large software. 2. Scalability. 3. Cost. 4. Dynamic nature. 5. Quality management."
    ],
    [
     "Three aspects of good software",
     "Operational (performs well in operation), transitional (moves between platforms), maintenance (can be maintained in an evolving environment)."
    ],
    [
     "Operational criteria (8)",
     "Budget, usability, efficiency, correctness, functionality, dependability, security, safety."
    ],
    [
     "Transitional criteria (4)",
     "Portability, interoperability, reusability, adaptability."
    ],
    [
     "Maintenance criteria (4)",
     "Modularity, maintainability, flexibility, scalability."
    ],
    [
     "Software crisis: what was wrong with projects?",
     "They were late, over budget, unreliable, difficult to maintain, and performed poorly."
    ],
    [
     "Cause of the Ariane 5 crash (1996)",
     "An overflow error: trying to store a 64-bit number into a 16-bit space. It crashed after 36.7 seconds."
    ],
    [
     "Generic product versus customized product",
     "Generic: sold to any customer, the developer owns the specification. Customized (bespoke): commissioned by a specific customer, who owns the specification."
    ],
    [
     "Four fundamental software process activities",
     "1. Specification. 2. Development. 3. Validation. 4. Evolution."
    ],
    [
     "Software validation versus software evolution",
     "Validation: checking that the software is what the customer requires. Evolution: modifying it to reflect changing customer and market requirements."
    ],
    [
     "Attributes of good software",
     "Maintainability, dependability (and security), efficiency, usability, acceptability. It should also deliver the required functionality and performance."
    ],
    [
     "Functional versus non-functional attributes",
     "Functional: what the system does. Non-functional: the quality, how the system does it."
    ],
    [
     "Software engineering versus computer science",
     "Computer science: theory and fundamentals. Software engineering: the practicalities of developing and delivering useful software."
    ],
    [
     "Software engineering versus systems engineering",
     "Systems engineering covers hardware, software and process engineering. Software engineering is a part of it."
    ],
    [
     "CASE",
     "Computer Aided Software Engineering: programs that support requirements analysis, system modeling, debugging and testing."
    ],
    [
     "Challenges facing software engineering (3)",
     "Heterogeneity (cope with variability), delivery (shorter time without compromising quality), trust (demonstrate that it can be trusted)."
    ]
   ],
   "qa": [
    [
     "Why is software engineering essential? Explain five challenges.",
     "The need arises from the rapid changes in user requirements and in the environments in which software operates. Software engineering provides a scientific process for managing: 1. Large software: like building a house, large projects demand a scientific process to manage scale and complexity. 2. Scalability: without engineering principles, scaling existing software would be harder than recreating it. 3. Cost: hardware costs have decreased, but software development remains expensive without proper processes. 4. Dynamic nature: software constantly evolves with user environments, and engineering principles facilitate enhancements and adaptations. 5. Quality management: a structured development process ensures a better, higher-quality product."
    ],
    [
     "State the characteristics of good software under its three aspects.",
     "Operational: how well the software performs in operation, measured by budget, usability, efficiency, correctness, functionality, dependability, security and safety. Transitional: its ability to move between platforms, including portability, interoperability, reusability and adaptability. Maintenance: its capacity to be maintained in an evolving environment, encompassing modularity, maintainability, flexibility and scalability."
    ],
    [
     "How do abstraction and decomposition reduce the complexity of software?",
     "Abstraction simplifies the problem by omitting irrelevant details and focusing only on the aspects relevant to a specific purpose. After the simpler problem is solved, the omitted details are considered at the next lower level of abstraction. Decomposition divides the complex problem into several smaller, independent problems, solves each one, and combines the solutions. Effective decomposition minimizes the interactions between components. They are crucial because complexity grows exponentially with the size of the software."
    ],
    [
     "Compare programming and software engineering.",
     "Scope: programming is narrow (a specific task), software engineering is broad (the entire system and its lifecycle). Focus: functional code and logic, against structured processes, architecture and teamwork. Primary activity: coding, debugging and testing individual components, against requirements gathering, system design, testing, deployment and maintenance. Timeframe: hours or days, against months or years. Example: one Flutter widget or one SQL query, against architecting a full mobile application with its database ERD and versions."
    ],
    [
     "Describe the fundamental activities of the software process.",
     "1. Software specification: customers and engineers define the software that is to be produced and the constraints on its operation. 2. Software development: the software is designed and programmed. 3. Software validation: the software is checked to ensure that it is what the customer requires. 4. Software evolution: the software is modified to reflect changing customer and market requirements."
    ],
    [
     "Distinguish between generic and customized software products, with examples.",
     "Generic products are stand-alone systems marketed and sold to any customer who wishes to buy them, such as graphics programs, project management tools, CAD software and appointments systems for dentists. The developer owns the specification and makes the decisions on change. Customized (bespoke) products are commissioned by a specific customer to meet their own needs, such as embedded control systems, air traffic control software and traffic monitoring systems. The customer owns the specification and makes the decisions on change."
    ],
    [
     "What are the essential attributes of good software?",
     "Good software should deliver the required functionality and performance. 1. Maintainability: it can evolve to meet the changing needs of customers. 2. Dependability and security: reliability, security and safety, with no physical or economic damage in the event of failure. 3. Efficiency: no wasteful use of memory and processor cycles. 4. Acceptability: understandable, usable and compatible with the other systems of its users. The other deck writes usability here: easy to learn, efficient and satisfying to use."
    ],
    [
     "What was the software crisis, and what do the slides give as examples of failure?",
     "Projects were late, over budget, unreliable, difficult to maintain and performed poorly. Examples: 1992, the London Ambulance Service system was overloaded and lost track of the ambulances, with 46 deaths. 1996, Ariane 5 crashed after 36.7 seconds because of an overflow error, storing a 64-bit number into a 16-bit space. 2009, a glitch in an air traffic control system delayed dozens of UK flights. The answer to the crisis is a well-disciplined approach to development and management, which is called engineering."
    ],
    [
     "Compare software engineering with computer science and with systems engineering.",
     "Computer science focuses on theory and fundamentals. Software engineering is concerned with the practicalities of developing and delivering useful software. Systems engineering is concerned with all aspects of computer-based systems development, including hardware, software and process engineering. It is older than software engineering, and software engineering is part of it."
    ]
   ],
   "quiz": [
    {
     "q": "Software engineering is that form of engineering that applies the principles of computer science and mathematics to achieve cost-effective solutions to software problems.",
     "o": [
      [
       "True",
       "Correct. It is the definition in the older slides, word for word, and the revision sheet marks it true."
      ],
      [
       "False",
       "Nothing in the sentence was changed: computer science, mathematics and cost-effective solutions are all in the slide."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Computer engineering generally not covers the architectural and design-engineering topics required for the development and production of computing devices and systems.",
     "o": [
      [
       "True",
       "The word \"not\" was added. The slide says computer engineering generally covers these topics."
      ],
      [
       "False",
       "Correct. Computer engineering generally covers the architecture and design of computing devices and systems."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Software is a product and can be manufactured using the same technologies used for other engineering artifacts.",
     "o": [
      [
       "True",
       "Software is a product, but it is developed, not manufactured in a factory like a car or a bridge part."
      ],
      [
       "False",
       "Correct. Software is developed or engineered, so the technologies of manufacturing do not apply. The sheet marks it false."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Software engineering umbrella activities are only applied during the initial phases of software development projects.",
     "o": [
      [
       "True",
       "The word \"only\" breaks it. Activities such as quality assurance continue through all the phases."
      ],
      [
       "False",
       "Correct. Umbrella activities are applied throughout the software process, from the start to the end."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Planning ahead for software reuse reduces the cost and increases the value of the systems into which they are incorporated.",
     "o": [
      [
       "True",
       "Correct. Reused parts are already built and tested, so the cost goes down and the value goes up. The sheet marks it true."
      ],
      [
       "False",
       "Reuse is the dominant approach for web-based systems exactly because of this benefit, so the sentence is not false."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Most software development projects are initiated to try to meet some business need.",
     "o": [
      [
       "True",
       "Correct. A project starts because a business needs something, and the revision sheet marks it true."
      ],
      [
       "False",
       "A software product is created for a specific requirement, so projects do start from a need."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "In general, software only succeeds if its behavior is consistent with the objectives of its designers.",
     "o": [
      [
       "True",
       "The designers are not the judge. The software must meet the objectives of its users and customers."
      ],
      [
       "False",
       "Correct. The word \"designers\" is the trap: success depends on the users and the customers. The sheet marks it false."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "The essence of software engineering practice might be described as: understand the problem, plan a solution, carry out the plan, and examine the result for accuracy.",
     "o": [
      [
       "True",
       "Correct. These are the four steps in their right order, and the revision sheet marks it true."
      ],
      [
       "False",
       "The four steps are complete and in order: understand, plan, carry out, examine. Nothing is wrong in them."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Software is defined as ___________",
     "o": [
      [
       "set of programs, documentation & configuration of data",
       "Correct. It joins the three parts of the figure: programs, documentation and data."
      ],
      [
       "set of programs",
       "Software is more than just code. This choice leaves out the documentation and the data."
      ],
      [
       "documentation and configuration of data",
       "The programs themselves are missing, and they are the part that is executed."
      ],
      [
       "None of the mentioned",
       "One of the choices does match the definition of the slides, so \"none\" cannot be right."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "What is Software Engineering?",
     "o": [
      [
       "Designing a software",
       "Design is only one activity. Specification, coding, testing and maintenance are left out."
      ],
      [
       "Testing a software",
       "Testing belongs to validation, which is one of the four fundamental activities, not the whole field."
      ],
      [
       "Application of engineering principles to the design a software",
       "Correct. The key idea is applying engineering principles to software, and it is the answer in the sheet."
      ],
      [
       "None of the above",
       "The choice about applying engineering principles matches the definition, so this one is wrong."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "_______ is defined as the process of generating analysis and designing documents?",
     "o": [
      [
       "Re-engineering",
       "Re-engineering rebuilds or restructures existing software. Its aim is new software, not documents."
      ],
      [
       "Reverse engineering",
       "Correct. It goes backwards from existing software to its analysis and design documents. It is the key in the sheet."
      ],
      [
       "Software re-engineering",
       "This is the same idea as re-engineering: changing the existing software to improve it."
      ],
      [
       "Science and engineering",
       "This is a general name of fields, not the name of a process that generates documents."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Why do bugs and failures occur in software?",
     "o": [
      [
       "Because of Developers",
       "Developers do make mistakes, but they are only half of the answer in the sheet."
      ],
      [
       "Because of companies",
       "Companies share the cause, but the errors in the code itself come from developers too."
      ],
      [
       "Because of both companies and Developers",
       "Correct. Both sides cause failures, and this is the answer marked in the revision sheet."
      ],
      [
       "None of the mentioned",
       "Developers and companies are both mentioned, and both are causes, so \"none\" is wrong."
      ]
     ],
     "a": 2,
     "src": "Revision sheet"
    },
    {
     "q": "What is system software?",
     "o": [
      [
       "computer program",
       "Correct. System software is a program that runs and manages the computer. It is the answer in the sheet."
      ],
      [
       "Testing",
       "Testing is an activity that checks software. It is not a kind of software."
      ],
      [
       "AI",
       "Artificial intelligence is a field of computer science, not the meaning of system software."
      ],
      [
       "IOT",
       "The Internet of Things is a network of connected devices, not a definition of system software."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "A programmer models a bank account as only \"number, owner, balance\" and ignores how the record is stored on disk for now. This is:",
     "o": [
      [
       "decomposition",
       "Decomposition would split the problem into several smaller problems. Here nothing is split, details are hidden."
      ],
      [
       "abstraction",
       "Correct. Irrelevant details are omitted for now and handled at the next lower level."
      ],
      [
       "evolution",
       "Evolution modifies finished software when customer or market requirements change."
      ],
      [
       "validation",
       "Validation checks that the software is what the customer requires. No check happens here."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which criterion belongs to the <b>transitional</b> aspect of good software?",
     "o": [
      [
       "Efficiency",
       "Efficiency measures how well the software performs in operation, so it is operational."
      ],
      [
       "Flexibility",
       "Flexibility is on the maintenance list, with modularity, maintainability and scalability."
      ],
      [
       "Correctness",
       "Correctness is on the operational list: the software gives the right behaviour when it runs."
      ],
      [
       "Interoperability",
       "Correct. The transitional list is portability, interoperability, reusability and adaptability."
      ]
     ],
     "a": 3
    },
    {
     "q": "A hospital orders a system written only for its own needs and decides later which changes are made. The product is:",
     "o": [
      [
       "generic, and the developer owns the specification",
       "A generic product is sold to any customer. Here one hospital commissioned the software."
      ],
      [
       "generic, and the customer owns the specification",
       "Two errors: it was made for one customer, and in a generic product the developer owns the specification."
      ],
      [
       "customized, and the customer owns the specification",
       "Correct. It is commissioned by a specific customer, who owns the specification and decides on changes."
      ],
      [
       "customized, and the developer owns the specification",
       "The type is right but the owner is not. The developer owns the specification only in generic products."
      ]
     ],
     "a": 2
    },
    {
     "q": "What caused the crash of Ariane 5 in 1996?",
     "o": [
      [
       "An overflow: a 64-bit number stored into a 16-bit space",
       "Correct. The slide gives this overflow error, and the crash came after 36.7 seconds."
      ],
      [
       "An overloaded system that lost track of the vehicles",
       "That is the London Ambulance Service in 1992, which sent several units to some places and none to others."
      ],
      [
       "A glitch in an air traffic control system in Scotland",
       "That is the 2009 example, where dozens of flights from the UK were delayed."
      ],
      [
       "A shortage of money in the last year of the project",
       "The slide says $7 billion were spent over 10 years. Money was not the cause of the crash."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement about software engineering and systems engineering is right?",
     "o": [
      [
       "Systems engineering is a part of software engineering",
       "This is reversed. Software engineering is the part, and systems engineering is the more general field."
      ],
      [
       "Systems engineering also covers hardware and process engineering",
       "Correct. It deals with all aspects of computer-based systems: hardware, software and process."
      ],
      [
       "Software engineering is the older field of the two",
       "The slide says the opposite: systems engineering is older than software engineering."
      ],
      [
       "Systems engineering is only about theory and fundamentals",
       "Theory and fundamentals describe computer science, not systems engineering."
      ]
     ],
     "a": 1
    },
    {
     "q": "About what share of software costs is testing, according to the slides?",
     "o": [
      [
       "10%",
       "This is far too small. Even the smallest testing bar in the slides is more than a third."
      ],
      [
       "20%",
       "About 20% is the coding part of the waterfall bar, not the share of testing."
      ],
      [
       "40%",
       "Correct. Roughly 60% are development costs and 40% are testing costs."
      ],
      [
       "60%",
       "Roughly 60% is the share of the development costs, so the two numbers are swapped here."
      ]
     ],
     "a": 2
    },
    {
     "q": "Software Engineering is Essential for managing the challenge of",
     "o": [
      [
       "Small Software",
       "The slide says the opposite: LARGE software projects demand a scientific process; small programs might not need these principles."
      ],
      [
       "Static nature",
       "The slide says \"Dynamic Nature\": software constantly evolves with its users. Static nature is the reverse of it."
      ],
      [
       "All Answers",
       "It cannot be all answers, because small software and static nature are both the opposite of what the slide lists."
      ],
      [
       "Scalability",
       "Correct. The slide \"Why Software Engineering is Essential\" lists large software, scalability, cost, dynamic nature and quality management (L1). Only scalability is on that list."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "Good Software is satisfying criteria such as",
     "o": [
      [
       "Usability",
       "Usability is right but it is only one of the operational criteria; the other two options are criteria too."
      ],
      [
       "Reusability",
       "Reusability is right but it is only one of the transitional criteria; the other two options are criteria too."
      ],
      [
       "Maintainability",
       "Maintainability is right but it is only one of the maintenance criteria; the other two options are criteria too."
      ],
      [
       "All Answers",
       "Correct. Good software is judged on three aspects (L1, Characteristics of Good Software): operational (usability), transitional (reusability) and maintenance (maintainability). Each option comes from one aspect, so all are right."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "Attributes of good software is ____________",
     "o": [
      [
       "Development",
       "Development is an activity of the software process, not a quality of the product."
      ],
      [
       "Maintainability & functionality",
       "Correct. Good software should deliver the required functionality and be maintainable (L1). The option that joins both is the complete one."
      ],
      [
       "Functionality",
       "Functionality is a right attribute, but this answer leaves maintainability out."
      ],
      [
       "Maintainability",
       "Maintainability is a right attribute, but this answer leaves functionality out."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Spring term, Exam 2023/24 First term"
    },
    {
     "q": "_______ is a software development activity that is not a part of software processes.",
     "o": [
      [
       "Validation",
       "Validation is one of the four activities: checking that the software is what the customer requires."
      ],
      [
       "Specification",
       "Specification is one of the four activities: defining the software and its constraints."
      ],
      [
       "Development",
       "Development is one of the four activities: designing and programming the software."
      ],
      [
       "Dependence",
       "Correct. The fundamental activities are specification, development, validation and evolution (L1). Dependence is not one of them."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 First term"
    },
    {
     "q": "Software is defined as computer programs, procedures, and possibly associated documentation and data pertaining to the operation of a computer system.",
     "o": [
      [
       "True",
       "Correct. True. It is the IEEE definition on the slide (L1)."
      ],
      [
       "False",
       "False is wrong because the definition really includes documentation and data, not programs only."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 2,
   "title": "Software Life Cycle and Process Models",
   "notes": [
    {
     "h": "The life cycle model: what it is and why we need it",
     "pts": [
      "<b>Software life cycle model (also: process model):</b> a <b>descriptive and diagrammatic representation of the software life cycle</b>. SDLC = Software Development Life Cycle. Exam 2025/2026 asked this sentence (it printed \"software building\"), and the answer is <b>SDLC</b>.",
      "It outlines <b>all activities</b> required for a software product to move through its phases, <b>and the order</b> in which these activities are undertaken.",
      "It maps the activities performed on a product <b>from its inception to its retirement</b>. Different models may map the activities to phases in different ways, but <b>all models include these core activities</b>.",
      "<b>Why we need it:</b> it defines clear <b>entry and exit criteria</b> for each phase, so a phase begins only when its <b>prerequisites are met</b>.",
      "This lets project managers <b>monitor progress</b> effectively, and prevents issues like team members <b>working in isolation without coordination</b>.",
      "<b>Common life cycle models on the slide:</b> (1) classical waterfall, (2) iterative waterfall, (3) prototyping, (4) evolutionary, (5) spiral. The same lecture then adds the <b>V-model</b> and the <b>Agile model</b>."
     ]
    },
    {
     "h": "SDLC steps in Lab 1, and the three ways the material names them",
     "pts": [
      "<b>(1) Planning:</b> defining the project's goals, scope, and required resources.",
      "<b>(2) Analysis:</b> gathering user requirements and understanding exactly what the software needs to do.",
      "<b>(3) Design:</b> creating the blueprints for the software, including the user interface, architecture, and database structures.",
      "<b>(4) Implementation:</b> writing the actual code to build the software based on the design.",
      "<b>(5) Testing & Integration:</b> checking the software for bugs and ensuring all the different parts work together smoothly.",
      "<b>(6) Maintenance:</b> updating, fixing, and improving the software after it has been released to users.",
      "The table puts the names side by side. If a question asks for the <b>phases of the software life cycle</b>, write the <b>five phases</b> of the next section: that is the doctors' own answer."
     ],
     "table": [
      [
       "Lab 1 (six steps)",
       "Older lab (five steps)",
       "Older slides (five phases)"
      ],
      [
       "Planning",
       "not separate",
       "not separate"
      ],
      [
       "Analysis",
       "Requirements analysis",
       "Requirements analysis and definition"
      ],
      [
       "Design",
       "Design",
       "System and software design"
      ],
      [
       "Implementation",
       "Implementation",
       "Implementation and unit testing"
      ],
      [
       "Testing and integration",
       "Testing (unit, integration, system testing)",
       "System testing"
      ],
      [
       "Maintenance",
       "Documentation and maintenance",
       "Operation and maintenance"
      ]
     ]
    },
    {
     "h": "The five phases of the software life cycle (older slides, the classic essay)",
     "pts": [
      "The software life cycle consists of <b>five phases</b>. The revision sheet's sentence \"consists of <b>seven</b> phases\" is <b>false</b>.",
      "<b>1. Requirements analysis and definition:</b> the <b>services</b> of the system, the <b>constraints</b> and the <b>goals</b> are defined by consultation with the system user. Once agreed, they must be defined in a manner <b>understandable by both users and development staff</b>.",
      "<b>2. System and software design:</b> the requirements are <b>partitioned to either hardware or software systems</b>: this is <b>system design</b>. <b>Software design</b> represents the functions of each software system in a manner which may be readily transformed to one or more computer programs.",
      "<b>3. Implementation and unit testing:</b> the software design is realized as a <b>set of programs or program units</b> written in some executable programming language. <b>Unit testing</b> verifies that <b>each unit meets its specification</b>.",
      "<b>4. System testing:</b> the units are <b>integrated and tested as a complete system</b> to ensure that the <b>software requirements</b> have been met. After testing, the system is <b>delivered to the customer</b>.",
      "<b>5. Operation and maintenance:</b> normally the <b>longest</b> phase. The system is installed and put into practical use. Maintenance has three jobs: <b>correcting errors</b> not discovered in earlier stages, <b>improving the implementation</b> of system units, and <b>enhancing the services</b> as new requirements are perceived.",
      "<b>Fig. 3 (draw it in the essay):</b> four boxes going down like stairs: Requirements, Design, Implementation, Testing. On the right is one tall box, <b>Operations and Maintenance</b>, with an arrow from it back to <b>each</b> of the four boxes: maintenance can send us back to any earlier phase."
     ],
     "fig": [
      "se-2-phases"
     ],
     "figAt": {
      "se-2-phases": 6
     },
     "figH": {
      "se-2-phases": "Draw Fig. 3 phase by phase"
     }
    },
    {
     "h": "What the phases cost, and software evolution (older slides)",
     "pts": [
      "<b>Fig. 4</b> gives the share of requirements and design, implementation, and testing for five system types. <b>Maintenance is not in it</b>. Every row adds to 100.",
      "<b>How to read it:</b> implementation is the smallest part in every row except business systems, where it equals testing (28 and 28). Testing is highest for <b>operating systems</b> (50). Requirements and design is highest for <b>command and control systems</b> (46).",
      "<b>Worked example (ours):</b> an operating system costs $200,000 without maintenance. Testing = 50% = $100,000. Implementation = 17% = $34,000. Requirements and design = 33% = $66,000. The sum is $200,000.",
      "<b>Maintenance cost is separate</b>, because it is more than the development cost <b>by a factor of 2 to 4</b>. Slide example: an avionics system cost $30 per instruction to develop and $4000 per instruction to maintain. That is about 133 times, far above 2 to 4, so take it as an extreme case ‡.",
      "<b>Why maintenance is expensive:</b> not because of system errors, but because of the <b>changing system requirements</b>. If the requirements are exact, the cost of maintenance and of the whole life cycle decreases. This orientation creates the <b>evolutionary model</b>.",
      "<b>Software evolution:</b> large software systems are <b>not static objects</b>. Their environment changes constantly, so we either <b>change the software or discard it</b>. Maintenance corrects existing errors and reflects environmental changes, as <b>system releases</b>."
     ],
     "table": [
      [
       "System type",
       "Requirements and design %",
       "Implementation %",
       "Testing %"
      ],
      [
       "Command and control systems",
       "46",
       "20",
       "34"
      ],
      [
       "Space borne systems",
       "34",
       "20",
       "46"
      ],
      [
       "Operating systems",
       "33",
       "17",
       "50"
      ],
      [
       "Scientific systems",
       "44",
       "26",
       "30"
      ],
      [
       "Business systems",
       "44",
       "28",
       "28"
      ]
     ],
     "fig": [
      "se-2-cost"
     ],
     "figAt": {
      "se-2-cost": 2
     },
     "figH": {
      "se-2-cost": "Where does the money go?"
     }
    },
    {
     "h": "The classical waterfall model",
     "pts": [
      "The classical waterfall model is a <b>sequential approach</b> to software development. Its most important feature is <b>linearity</b>: one phase after the other.",
      "It is a <b>theoretical model, not practical for actual projects</b> because of its <b>rigid nature</b>. However, it <b>forms the basis</b> for many other life cycle models.",
      "<b>Figure:</b> steps going down: Feasibility Study, Requirements Analysis, Design, Coding, Testing, Maintenance. The arrows go <b>down only</b>: there is no way back.",
      "The table gives the six phases with their jobs. The requirements phase produces the <b>SRS</b>, and system testing checks the whole system <b>against the SRS</b>.",
      "<b>Older lab:</b> waterfall is only appropriate when the requirements are <b>well understood</b> and changes will be <b>fairly limited</b> during the design process. <b>Few business systems have stable requirements.</b> Its figure draws: Requirements, Design, Development, Testing, Deployment, Maintenance."
     ],
     "table": [
      [
       "Phase",
       "What happens"
      ],
      [
       "1. Feasibility study",
       "Determines financial and technical viability"
      ],
      [
       "2. Requirements analysis and specification",
       "Understands and documents the customer needs (SRS)"
      ],
      [
       "3. Design",
       "Transforms the requirements into an implementable structure (software architecture)"
      ],
      [
       "4. Coding and unit testing",
       "Translates the design into source code, with testing of individual modules"
      ],
      [
       "5. Integration and system testing",
       "Combines the modules and tests the entire system against the SRS"
      ],
      [
       "6. Maintenance",
       "Corrects errors, improves the implementation, and adapts to new environments"
      ]
     ]
    },
    {
     "h": "Shortcomings of classical waterfall, and the iterative waterfall",
     "pts": [
      "The classical model is <b>idealistic</b>: it assumes <b>no errors are made</b>. In reality defects occur in <b>every phase</b> and are often detected <b>much later</b>.",
      "<b>Sources of defects:</b> wrong assumptions, use of inappropriate technology, a communication gap among the project engineers, and others.",
      "<b>Three shortcomings:</b> (1) <b>error detection</b>: defects are often found late, requiring costly rework; (2) <b>rework required</b>: correcting errors means going back to earlier phases and redoing work; (3) <b>impracticality</b>: its rigid, sequential nature does not account for real-world development complexities.",
      "So in any practical software development work it is <b>not possible to strictly follow</b> the classical waterfall model.",
      "<b>Iterative waterfall</b> solves this by introducing <b>feedback paths for error correction</b>. Detecting an error <b>in the same phase where it occurs</b> significantly reduces the correction effort.",
      "<b>Figure:</b> Requirement Specifications, System Design and Software Design, Implementation and Unit Testing, Integration and System Testing, Operation and Maintenance. Solid arrows go down, and <b>dashed arrows go back</b> from the last phase to every earlier phase. The slide prints it on the \"Shortcomings\" page."
     ],
     "fig": [
      "se-2-fall"
     ],
     "figAt": {
      "se-2-fall": 5
     },
     "figH": {
      "se-2-fall": "One design mistake, two waterfalls"
     }
    },
    {
     "h": "The prototyping model",
     "pts": [
      "A <b>prototype</b> is a <b>\"toy implementation\"</b> of the system, with <b>limited functionality and reliability</b>. It is usually a <b>very crude version</b> of the actual system.",
      "<b>It helps to:</b> (1) understand <b>customer needs</b>, (2) visualize <b>user interfaces</b>, (3) resolve <b>technical issues</b>.",
      "<b>Use it when</b> the requirements are <b>incomplete</b> or the solutions are <b>unclear</b>. For developing a <b>GUI</b>, the answer is prototype (Exam 2025/2026).",
      "<b>Figure, step by step:</b> Initial Requirements, then a loop: <b>Design, Prototyping, Customer Evaluation, Review & Updation</b>, and back to Design.",
      "When the <b>customer is satisfied</b>, the loop ends: <b>Development, Test, Maintain</b>."
     ],
     "fig": [
      "se-2-proto"
     ],
     "figAt": {
      "se-2-proto": 4
     },
     "figH": {
      "se-2-proto": "Round the loop until the customer is satisfied"
     }
    },
    {
     "h": "The evolutionary model",
     "pts": [
      "Also called the <b>successive versions model</b> or the <b>incremental model</b>.",
      "First a <b>simple working model</b> is built. Then it undergoes <b>functional improvements</b>, and we keep <b>adding new functions</b> until the desired system is built.",
      "<b>Advantages:</b> (1) the user gets a chance to <b>experiment with a partially developed system</b>; (2) it <b>reduces errors</b>, because the <b>core modules get tested thoroughly</b>.",
      "<b>Disadvantage:</b> it is <b>difficult to divide the problem into several versions</b> that are acceptable to the customer and can be incrementally implemented and delivered.",
      "<b>Figure \"Evolutionary Delivery\":</b> Software Concept, Preliminary Requirements Analysis, Design of Architecture and System Core (with arrows back between these three), then <b>Develop a Version</b>.",
      "<b>Its loop:</b> Develop a Version, <b>Deliver the Version, Elicit Customer Feedback, Incorporate Customer Feedback</b>, and back to Develop a Version. At the end: <b>Deliver Final Version</b>.",
      "<b>Difference from prototyping:</b> the evolutionary model delivers <b>working versions</b> that grow into the final system. The prototype is a crude toy used to learn what is needed, before development starts."
     ],
     "fig": [
      "se-2-evo"
     ],
     "figAt": {
      "se-2-evo": 5
     },
     "figH": {
      "se-2-evo": "Every version tests the core again"
     }
    },
    {
     "h": "The spiral model",
     "pts": [
      "<b>Each loop</b> of the spiral represents a <b>phase</b> of the software process. Example: the <b>innermost</b> loop might be the feasibility study, the next loop requirements specification, the next one design, and so on.",
      "Each phase is split into <b>four sectors (quadrants)</b>: the table above. Its most important feature is <b>risk management</b>.",
      "<b>Example of reducing a risk:</b> if there is a risk that the requirements are inappropriate, a <b>prototype</b> system may be developed.",
      "A <b>progressively more complete version</b> of the software gets built with each iteration.",
      "<b>Figure:</b> the spiral turns clockwise from the centre. The vertical axis is the <b>cumulative cost</b>. Top left: Objective Identification. Top right: Alternate Evaluation, with Risk Management and Prototypes. Bottom right: Product Development, with Design, Code, Integration, Test, Implementation. Bottom left: Next Phase Planning. The left end of the horizontal axis is <b>Review</b>. The arrow ends at Release.",
      "<b>Older lab:</b> spiral is a <b>combination of the sequential and prototype models</b>, best used for <b>large projects which involve continuous enhancements</b>. The output of one iteration is a <b>small prototype</b> of the large software, and the same activities are repeated until the entire software is built.",
      "<b>The lab's own four parts</b> (same idea, other names): <b>planning</b> (requirements are studied and gathered, feasibility study, reviews and walkthroughs; output: requirements understanding document and the finalized list of requirements), <b>risk analysis</b> (brainstorming to identify risks, then a mitigation strategy; output: a document of the risks and mitigation plans), <b>engineering</b> (development and testing; output: code, test cases and results, test summary and defect report), <b>evaluation</b> (customers evaluate and give feedback and approval; output: features implemented document)."
     ],
     "table": [
      [
       "Quadrant",
       "What is done"
      ],
      [
       "1. Objective setting",
       "Identify the objectives of the phase. Examine the risks associated with these objectives."
      ],
      [
       "2. Risk assessment and reduction",
       "A detailed analysis is carried out for each identified project risk. Steps are taken to reduce the risks."
      ],
      [
       "3. Development and validation",
       "Develop and validate the next level of the product after resolving the identified risks."
      ],
      [
       "4. Review and planning",
       "Review the results achieved so far with the customer and plan the next iteration."
      ]
     ],
     "fig": [
      "se-2-spiral"
     ],
     "figAt": {
      "se-2-spiral": 4
     },
     "figH": {
      "se-2-spiral": "Walk the spiral, one quadrant at a time"
     }
    },
    {
     "h": "The V-model",
     "pts": [
      "The drawbacks of other models are overcome if <b>testing starts at the beginning of the project</b>. The V-model <b>incorporates testing into the entire development life cycle</b>. Its most important feature is <b>testing</b>.",
      "It ensures <b>proper quality checks throughout</b> the project life cycle.",
      "<b>Figure:</b> the left side goes down (<b>verification</b>), the <b>code</b> is at the bottom, the right side goes up (<b>validation</b>). Each design level on the left prepares the test plan of the level opposite: read the table row by row.",
      "<b>Unit testing</b> focuses on the types of faults that occur when <b>writing code</b>.",
      "<b>Integration testing</b> focuses on the errors that occur in <b>interfaces</b>.",
      "<b>System test</b> evaluates if the system effectively implements the adequacy of <b>performance in a production setting</b>.",
      "<b>Acceptance tests</b> are performed by the <b>customers</b>, to ensure that the product meets the <b>business requirements</b>."
     ],
     "table": [
      [
       "Left side (verification)",
       "What links them",
       "Right side (validation)"
      ],
      [
       "Requirements specifications",
       "Acceptance test plan",
       "Acceptance test"
      ],
      [
       "Functional specifications",
       "System test plan",
       "System test"
      ],
      [
       "System design",
       "Integration test plan",
       "Integration test"
      ],
      [
       "Unit design",
       "Test cases",
       "Unit test"
      ],
      [
       "Code (bottom of the V)",
       "joins the two sides",
       "Code (bottom of the V)"
      ]
     ],
     "fig": [
      "se-2-vbug"
     ],
     "figAt": {
      "se-2-vbug": 6
     },
     "figH": {
      "se-2-vbug": "Which test catches this mistake?"
     }
    },
    {
     "h": "The Agile model",
     "pts": [
      "Agile <b>responds to changes quickly and smoothly</b>. The control mechanism used in Agile is the <b>feedback from people</b>, so its most important feature is <b>feedback</b>.",
      "The feedback helps to <b>break work into small pieces</b>, which are tested and further refined with <b>user input</b>.",
      "Software is developed in <b>incremental rapid cycles</b>, which results in <b>small incremental releases</b>.",
      "<b>Every release is built on</b> the functionalities of the previous release. <b>Each release is tested</b> to ensure that all the bugs are detected and resolved before the product is released.",
      "<b>Figure \"Phases of Agile SDLC\"</b> (a circle, clockwise): <b>Requirement Gathering, Design the Requirements, Coding, Testing, Deployment, Feedback</b>, and then requirement gathering again.",
      "<b>Older lab, agile principles:</b> (1) customer involvement, (2) incremental delivery (the slide writes \"incremental driven\" ‡), (3) people not process, (4) extreme programming.",
      "<b>Benefits:</b> analysis and documentation is <b>much less</b> than required in waterfall; it is easier to get <b>customer feedback</b>; customers can comment and <b>gain value from the software earlier</b> than with waterfall.",
      "<b>Problems:</b> the <b>process is not visible</b>, and managers need <b>regular deliverables</b> to measure progress.",
      "\"The <b>only</b> deliverable work product in agile is the working program\" is <b>false</b> (revision sheet). Documentation is less, not zero: user stories, a backlog and tests are produced too ‡."
     ]
    },
    {
     "h": "Extreme programming (XP) and Scrum (older labs)",
     "pts": [
      "<b>XP</b> is one of the agile approaches. <b>Its cycle:</b> (1) select a user story, (2) divide the story into tasks (cards), (3) deliver a release (version), (4) evaluate the version.",
      "<b>XP principles:</b> (1) incremental planning (story cards), (2) small releases, (3) simple design, (4) test, (5) refactoring, (6) pair programmers.",
      "<b>Refactoring</b> means improving the structure of the code without changing what it does ‡. <b>Pair programming</b> means two programmers work together on the same code ‡.",
      "<b>Why Scrum?</b> The standard approach to project management is <b>plan-driven</b>: managers plan what should be delivered, when, and who will work on it. Agile needs a different approach, adapted to incremental development.",
      "<b>Scrum</b> is an <b>agile method that focuses on managing iterative development</b>. Revision sheet: \"project management that emphasizes <b>incremental progress</b>\".",
      "The lab also writes \"Scrum: daily meeting\", a <b>short face-to-face meeting for the whole team</b>. That meeting is usually called the <b>daily scrum</b> ‡.",
      "<b>Scrum benefits:</b> (1) the project is broken down into a set of <b>manageable and understandable chunks</b>; (2) the whole team has <b>visibility of everything</b>, so communication is improved; (3) customers see <b>on-time delivery</b> and get feedback on how the product works; (4) <b>trust</b> between customers and developers is established."
     ],
     "table": [
      [
       "Scrum term",
       "Meaning"
      ],
      [
       "Development team",
       "No more than 7 people, responsible for developing the software"
      ],
      [
       "Product backlog",
       "A \"to do\" list: feature definitions, software requirements and user stories"
      ],
      [
       "Product owner",
       "A customer or product manager whose job is to define the software requirements"
      ],
      [
       "Scrum master",
       "Responsible for ensuring that the scrum process is followed, and guides the team"
      ]
     ],
     "fig": [
      "se-2-scrum"
     ],
     "figAt": {
      "se-2-scrum": 6
     },
     "figH": {
      "se-2-scrum": "From the backlog to release 2"
     }
    },
    {
     "h": "Process model types and the project budget (older lab)",
     "pts": [
      "The older lab groups software models into <b>three types</b> (table). In practice, most <b>large systems</b> use a process that <b>incorporates elements from all of these models</b>.",
      "<b>Incremental figure:</b> an outline description enters three activities, <b>specification, development, validation</b>, with arrows between them in both directions. They produce the <b>initial version</b>, <b>intermediate versions</b>, and the <b>final version</b>.",
      "<b>Integration and configuration</b> is sometimes called <b>COTS</b>: commercial-off-the-shelf systems (the lab writes \"cost-commercial\" ‡). <b>Reused elements</b> may be configured to adapt their behaviour and functionality to the user's requirements.",
      "<b>Reuse is now the standard approach</b> for building many types of business system. Its figure: developer, configuration, integration, delivery, user, and <b>feedback</b> back to the developer.",
      "<b>Software project budget:</b> the budget is divided between hardware and software. The lab gives two splits: <b>20% hardware and 80% software</b>, or <b>40% hardware and 60% software</b>. In both, software takes the bigger part."
     ],
     "table": [
      [
       "Type",
       "Idea"
      ],
      [
       "Plan-driven",
       "Separate phases of specification and development"
      ],
      [
       "Incremental",
       "Specification, development and validation are interleaved"
      ],
      [
       "Integration and configuration",
       "The system is assembled from existing configurable components"
      ]
     ]
    },
    {
     "h": "Which SDLC model is best, and why?",
     "pts": [
      "<b>There is no single best model.</b> The choice depends on <b>project requirements, team expertise and project characteristics</b>.",
      "<b>Waterfall:</b> linear and sequential, suitable for <b>well-defined projects with stable requirements</b>. It <b>lacks flexibility</b> for changes during development.",
      "<b>Agile:</b> iterative and adaptive, promoting <b>collaboration</b> and responsiveness to changing requirements. It suits <b>dynamic projects</b> where <b>continuous feedback</b> is crucial.",
      "<b>Spiral:</b> combines aspects of waterfall and iterative development, allowing for <b>risk management and flexibility</b>. It is beneficial for <b>large, complex projects</b>.",
      "<b>Conclusion of the slide:</b> Agile is <b>favored for its adaptability</b>, but if the requirements are stable, Waterfall or Spiral may be more appropriate. Assess the project needs and team capabilities, then choose.",
      "<b>Two choice questions of Exam 2025/2026:</b> developing a <b>GUI</b>: prototype. A <b>new text editor</b>: iterative waterfall, because it is small, well understood and has stable requirements. The slides do not name a text editor and there is no official key, so the second answer is our choice."
     ],
     "table": [
      [
       "Model",
       "Most important feature",
       "Choose it when"
      ],
      [
       "Classical waterfall",
       "Linearity",
       "Well-defined project, stable requirements"
      ],
      [
       "Iterative waterfall",
       "Feedback paths for error correction",
       "Requirements are clear, but errors must be corrected on the way"
      ],
      [
       "Prototyping",
       "A toy version evaluated by the customer",
       "Requirements incomplete, user interface or solution unclear"
      ],
      [
       "Evolutionary",
       "Successive working versions",
       "The system can be divided into versions the customer accepts"
      ],
      [
       "Spiral",
       "Risk management",
       "Large, complex projects with risks"
      ],
      [
       "V-model",
       "Testing",
       "Testing must start with the project and quality checks matter in every phase"
      ],
      [
       "Agile",
       "Feedback",
       "Requirements change and continuous feedback is crucial"
      ]
     ],
     "fig": [
      "se-2-pick"
     ],
     "figAt": {
      "se-2-pick": 5
     },
     "figH": {
      "se-2-pick": "Which model fits this project?"
     }
    }
   ],
   "cards": [
    [
     "Software life cycle model (process model)",
     "A descriptive and diagrammatic representation of the software life cycle. It outlines all the activities and the order in which they are undertaken."
    ],
    [
     "Why do we need a life cycle model?",
     "It defines clear entry and exit criteria for each phase, lets managers monitor progress, and prevents team members working in isolation without coordination."
    ],
    [
     "The five phases of the software life cycle",
     "1. Requirements analysis and definition. 2. System and software design. 3. Implementation and unit testing. 4. System testing. 5. Operation and maintenance."
    ],
    [
     "SDLC steps in Lab 1 (6)",
     "Planning, analysis, design, implementation, testing and integration, maintenance."
    ],
    [
     "Which life cycle phase is normally the longest?",
     "Operation and maintenance. It corrects errors, improves the implementation of units, and enhances the services."
    ],
    [
     "System design versus software design",
     "System design partitions the requirements to hardware or software systems. Software design represents the functions of each software system so they can be transformed to programs."
    ],
    [
     "Phases of the classical waterfall model (6)",
     "Feasibility study, requirements analysis and specification, design, coding and unit testing, integration and system testing, maintenance."
    ],
    [
     "Shortcomings of the classical waterfall (3)",
     "Errors are detected late, rework of earlier phases is required, and it is impractical because it is rigid and assumes no errors."
    ],
    [
     "Iterative waterfall model",
     "The waterfall model with feedback paths for error correction. An error found in the phase where it occurs costs much less effort."
    ],
    [
     "Prototype",
     "A toy implementation of the system with limited functionality and reliability, usually a very crude version of the actual system."
    ],
    [
     "Evolutionary model: other names",
     "Successive versions model, or incremental model."
    ],
    [
     "Evolutionary model: advantages and disadvantage",
     "Advantages: the user experiments with a partially developed system, and errors are reduced because core modules are tested thoroughly. Disadvantage: it is difficult to divide the problem into versions acceptable to the customer."
    ],
    [
     "The four quadrants of the spiral model",
     "1. Objective setting. 2. Risk assessment and reduction. 3. Development and validation. 4. Review and planning."
    ],
    [
     "V-model: which test faces which level?",
     "Requirements specifications: acceptance test. Functional specifications: system test. System design: integration test. Unit design: unit test. Code is at the bottom."
    ],
    [
     "Unit, integration, system, acceptance tests",
     "Unit: faults of writing code. Integration: errors in interfaces. System: performance in a production setting. Acceptance: done by the customers against business requirements."
    ],
    [
     "Agile model",
     "Responds to changes quickly and smoothly. Software is developed in incremental rapid cycles with small releases, controlled by feedback from people."
    ],
    [
     "Phases of the Agile SDLC (6)",
     "Requirement gathering, design the requirements, coding, testing, deployment, feedback."
    ],
    [
     "Extreme programming cycle (4)",
     "1. Select a user story. 2. Divide the story into tasks (cards). 3. Deliver a release. 4. Evaluate the version."
    ],
    [
     "Scrum",
     "An agile method that focuses on managing iterative development. Project management that emphasizes incremental progress."
    ],
    [
     "Scrum roles and backlog",
     "Development team: up to 7 people. Product owner: defines the software requirements. Scrum master: ensures the scrum process is followed. Product backlog: the to-do list."
    ],
    [
     "Why is maintenance so expensive?",
     "Not because of system errors, but because of the changing system requirements. It costs 2 to 4 times the development."
    ],
    [
     "Most important feature of each model",
     "Waterfall: linearity. Agile: feedback. Spiral: risk management. V-model: testing."
    ]
   ],
   "qa": [
    [
     "What are the different phases of the software life cycle? Explain each one in detail.",
     "The software life cycle consists of five phases. 1. Requirements analysis and definition: the services, constraints and goals of the system are defined by consultation with the system user, then defined in a manner understandable by both users and development staff. 2. System and software design: system design partitions the requirements to hardware or software systems. Software design represents the functions of each software system in a manner which may be readily transformed to one or more computer programs. 3. Implementation and unit testing: the design is realized as a set of programs or program units written in an executable programming language. Unit testing verifies that each unit meets its specification. 4. System testing: the units are integrated and tested as a complete system to ensure that the software requirements have been met, then the system is delivered to the customer. 5. Operation and maintenance: normally the longest phase. The system is installed and put into practical use. Maintenance corrects errors not discovered earlier, improves the implementation of the units, and enhances the services as new requirements are perceived. Figure: Requirements, Design, Implementation and Testing as four steps, with arrows from Operations and Maintenance back to each of them.",
     "Revision sheet"
    ],
    [
     "From your studying of many SDLC models, which one is best and why?",
     "No single model is best for every project. The choice depends on project requirements, team expertise and project characteristics. Waterfall is linear and sequential: it suits well-defined projects with stable requirements, but it lacks flexibility. Agile is iterative and adaptive: it suits dynamic projects where continuous feedback is crucial. Spiral combines waterfall and iterative development with risk management: it is beneficial for large, complex projects. Agile is favored for its adaptability, but if the requirements are stable, Waterfall or Spiral may be more appropriate. So we assess the project needs and the team capabilities and then choose.",
     "Exam 2025/26"
    ],
    [
     "What is a software life cycle model and why is it needed?",
     "A software life cycle model, or process model, is a descriptive and diagrammatic representation of the software life cycle. It outlines all activities required for a product to move through its phases, from inception to retirement, and their order. It is needed because it defines clear entry and exit criteria for each phase, so a phase begins only when its prerequisites are met. Managers can monitor progress effectively, and team members do not work in isolation without coordination."
    ],
    [
     "List the phases of the classical waterfall model and its shortcomings.",
     "Phases: 1. Feasibility study. 2. Requirements analysis and specification (SRS). 3. Design. 4. Coding and unit testing. 5. Integration and system testing. 6. Maintenance. Shortcomings: it is idealistic and assumes no errors are made. Defects are often found late, requiring costly rework. Correcting errors means going back to earlier phases and redoing work. Its rigid, sequential nature does not account for real-world complexities. The iterative waterfall model answers this with feedback paths for error correction."
    ],
    [
     "Explain the prototyping model with its figure.",
     "A prototype is a toy implementation of the system with limited functionality and reliability. It helps understand customer needs, visualize user interfaces and resolve technical issues, especially when requirements are incomplete or solutions are unclear. Figure: Initial Requirements lead to Design, Prototyping, Customer Evaluation, and Review and Updation, which returns to Design. This loop repeats until the customer is satisfied. Then come Development, Test and Maintain."
    ],
    [
     "Explain the spiral model and its four quadrants.",
     "Each loop of the spiral represents a phase of the software process: the innermost loop may be the feasibility study, the next requirements specification, the next design. Each loop is split into four quadrants. 1. Objective setting: identify the objectives of the phase and examine their risks. 2. Risk assessment and reduction: analyze each identified risk in detail and take steps to reduce it, for example by developing a prototype. 3. Development and validation: develop and validate the next level of the product. 4. Review and planning: review the results with the customer and plan the next iteration. A progressively more complete version is built with each iteration. It is beneficial for large, complex projects."
    ],
    [
     "Draw and explain the V-model.",
     "The V-model incorporates testing into the entire life cycle, so testing starts at the beginning of the project. The left side is verification: requirements specifications, functional specifications, system design, unit design. The code is at the bottom. The right side is validation: unit test, integration test, system test, acceptance test. Links: requirements with acceptance test (acceptance test plan), functional specifications with system test (system test plan), system design with integration test (integration test plan), unit design with unit test (test cases). Unit testing finds coding faults, integration testing finds interface errors, system test evaluates performance in a production setting, and acceptance tests are performed by the customers."
    ],
    [
     "Compare the classical waterfall model and the Agile model.",
     "Waterfall is linear and sequential: phases follow one another, requirements must be stable, analysis and documentation are heavy, the customer sees the product late, and changes are difficult. Agile is iterative and adaptive: software is developed in rapid cycles with small releases, each built on the previous one and tested. Feedback from people is the control mechanism, documentation is much less, and customers gain value earlier. Problems of Agile: the process is not visible, and managers need regular deliverables to measure progress."
    ],
    [
     "What is Scrum? State its roles, its product backlog and its benefits.",
     "Scrum is an agile method that focuses on managing iterative development. Development team: developers, no more than 7 people, responsible for developing the software. Product owner: a customer or product manager who defines the software requirements. Scrum master: ensures the scrum process is followed and guides the team. Product backlog: a to-do list of feature definitions, software requirements and user stories. Benefits: the project is broken into manageable and understandable chunks, the whole team has visibility of everything, customers see on-time delivery and get feedback, and trust between customers and developers is established."
    ]
   ],
   "quiz": [
    {
     "q": "The software life cycle consists of seven phases.",
     "o": [
      [
       "True",
       "The number is changed. The older slides list five phases, and no list in the course has seven."
      ],
      [
       "False",
       "Correct. There are five: requirements, design, implementation and unit testing, system testing, operation and maintenance."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "In agile process models the only deliverable work product is the working program.",
     "o": [
      [
       "True",
       "The word \"only\" is the trap. Agile needs less documentation, but it still produces stories, a backlog and tests."
      ],
      [
       "False",
       "Correct. The working program is the most visible product, but not the only one. The sheet marks it false."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Define Agile scrum methodology.",
     "o": [
      [
       "project management that emphasizes incremental progress",
       "Correct. Scrum manages iterative development, so the product grows release after release."
      ],
      [
       "project management that emphasizes decremental progress",
       "Decremental means getting smaller. In Scrum every release adds to the previous one."
      ],
      [
       "project management that emphasizes neutral progress",
       "Neutral progress would mean nothing is gained in an iteration, which is not the aim of Scrum."
      ],
      [
       "project management that emphasizes no progress",
       "No project method aims at no progress. Scrum helps customers see on-time delivery."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "A life cycle model says that design may begin only after the SRS is approved. What does this rule describe?",
     "o": [
      [
       "A feedback path",
       "A feedback path goes back to correct an error. The rule here controls the start of a phase."
      ],
      [
       "A user story",
       "A user story describes a feature in XP. It does not control when a phase begins."
      ],
      [
       "An entry criterion",
       "Correct. A phase only begins when its prerequisites are met: that is its entry criterion."
      ],
      [
       "A maintenance request",
       "Maintenance happens after the system is delivered, long after the design begins."
      ]
     ],
     "a": 2
    },
    {
     "q": "In which phase are requirements <b>partitioned to either hardware or software systems</b>?",
     "o": [
      [
       "Requirements analysis and definition",
       "This phase defines the services, constraints and goals. The partitioning uses its result later."
      ],
      [
       "System and software design",
       "Correct. This partitioning is called system design, the first half of the second phase."
      ],
      [
       "Implementation and unit testing",
       "Here the software design becomes program units. Hardware and software were separated before."
      ],
      [
       "System testing",
       "System testing integrates the units and checks the complete system against the requirements."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which activity is a part of the <b>operation and maintenance</b> phase?",
     "o": [
      [
       "Agreeing on the goals with the user for the first time",
       "The first agreement on goals happens in requirements analysis and definition."
      ],
      [
       "Verifying that each unit meets its specification",
       "This is unit testing, which belongs to the third phase with implementation."
      ],
      [
       "Determining the financial viability of the project",
       "This is the feasibility study, the first step of the classical waterfall model."
      ],
      [
       "Enhancing the services as new requirements are perceived",
       "Correct. Maintenance also corrects undiscovered errors and improves the system units."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the classical waterfall model, what is the <b>first</b> phase?",
     "o": [
      [
       "Feasibility study",
       "Correct. It determines the financial and technical viability before the requirements are written."
      ],
      [
       "Requirements analysis and specification",
       "This is the second phase, where the customer needs are documented in the SRS."
      ],
      [
       "Design",
       "Design is the third phase. It transforms the requirements into a software architecture."
      ],
      [
       "Planning",
       "Planning is the first step of the SDLC in Lab 1, not a named phase of the slide's waterfall."
      ]
     ],
     "a": 0
    },
    {
     "q": "What does the <b>iterative waterfall</b> model add to the classical one?",
     "o": [
      [
       "A risk analysis in every phase",
       "Risk analysis in every loop belongs to the spiral model, in its second quadrant."
      ],
      [
       "A test plan for each design level",
       "Pairing each design level with a test is the idea of the V-model."
      ],
      [
       "A daily meeting of the whole team",
       "The short daily meeting is part of Scrum, an agile method."
      ],
      [
       "Feedback paths for error correction",
       "Correct. The team can go back to an earlier phase and correct the error there."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the prototyping figure, what comes directly after <b>Customer Evaluation</b> if the customer is <b>not</b> satisfied?",
     "o": [
      [
       "Development",
       "Development is reached only by the arrow \"customer satisfied\", so not in this case."
      ],
      [
       "Review and updation",
       "Correct. The prototype is reviewed and updated, and then the loop returns to design."
      ],
      [
       "Initial requirements",
       "The initial requirements are outside the loop. They are used once, at the start."
      ],
      [
       "Maintain",
       "Maintain is the last box, after development and test, when the product is finished."
      ]
     ],
     "a": 1
    },
    {
     "q": "A team delivers a small working version, collects opinions, improves it, and adds functions until the system is complete. Its known <b>disadvantage</b> is:",
     "o": [
      [
       "The user sees nothing before the end",
       "The opposite is true: the user experiments with a partially developed system."
      ],
      [
       "The core modules are hardly tested",
       "The core modules are tested thoroughly, because they are in every version."
      ],
      [
       "It is difficult to divide the problem into acceptable versions",
       "Correct. This is the evolutionary model, and each version must be acceptable to the customer."
      ],
      [
       "It assumes that no errors are made",
       "This is the criticism of the classical waterfall model, which is called idealistic."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the spiral model, where might a team build a prototype because the requirements may be inappropriate?",
     "o": [
      [
       "First quadrant: objective setting",
       "Here the objectives are identified and their risks are only examined. The reduction comes next."
      ],
      [
       "Second quadrant: risk assessment and reduction",
       "Correct. The slide gives exactly this example of a step to reduce a risk."
      ],
      [
       "Third quadrant: development and validation",
       "This quadrant builds the next level of the product after the risks are resolved."
      ],
      [
       "Fourth quadrant: review and planning",
       "Here the results are reviewed with the customer and the next iteration is planned."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the V-model, the plan of which test is prepared from the <b>functional specifications</b>?",
     "o": [
      [
       "Unit test",
       "The unit test faces the unit design, and the test cases link them."
      ],
      [
       "Integration test",
       "The integration test faces the system design, one level lower."
      ],
      [
       "System test",
       "Correct. The system test plan links the functional specifications to the system test."
      ],
      [
       "Acceptance test",
       "The acceptance test faces the requirements specifications, at the top of the V."
      ]
     ],
     "a": 2
    },
    {
     "q": "Two modules work alone, but module A sends the date in a format that module B cannot read. Which test focuses on this error?",
     "o": [
      [
       "Integration testing",
       "Correct. Integration testing focuses on errors that occur in interfaces between parts."
      ],
      [
       "Unit testing",
       "Each unit passed when it was tested alone, so unit testing did not show the problem."
      ],
      [
       "Acceptance testing",
       "Acceptance tests are done by the customers for business requirements, later than this."
      ],
      [
       "Feasibility testing",
       "There is a feasibility study at the start of waterfall, but it is not one of the tests of the V-model."
      ]
     ],
     "a": 0
    },
    {
     "q": "An operating system project costs $300,000 without maintenance. By Fig. 4 (33% requirements and design, 17% implementation, 50% testing), how much is testing?",
     "o": [
      [
       "$51,000",
       "This is the implementation part: 17% of 300,000. The question asks about testing."
      ],
      [
       "$99,000",
       "This is requirements and design: 33% of 300,000. Testing has a different share."
      ],
      [
       "$120,000",
       "This uses the general 40% of testing. Fig. 4 gives operating systems their own number, 50%."
      ],
      [
       "$150,000",
       "Correct. 50% of 300,000 is 150,000, the highest testing share in the table."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which statement about the Scrum <b>product owner</b> is right?",
     "o": [
      [
       "He ensures that the scrum process is followed",
       "This is the scrum master, who also guides the team."
      ],
      [
       "He defines the software requirements",
       "Correct. He can be a customer or a product manager, and his job is to define the requirements."
      ],
      [
       "He writes most of the code",
       "Developing the software is the job of the development team, no more than 7 people."
      ],
      [
       "He is the \"to do\" list of the project",
       "The \"to do\" list is the product backlog. It is a list, not a person."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is a <b>problem</b> of agile methods in the older lab?",
     "o": [
      [
       "It needs more documentation than waterfall",
       "It is reversed: agile needs much less analysis and documentation than waterfall."
      ],
      [
       "Customers get value from the software late",
       "Customers gain value earlier than is possible with a waterfall model."
      ],
      [
       "The process is not visible to managers",
       "Correct. Managers need regular deliverables to measure progress, and the process is not visible."
      ],
      [
       "Customers cannot comment on the work",
       "Customer comments are one of the benefits: it is easier to get feedback."
      ]
     ],
     "a": 2
    },
    {
     "q": "A descriptive and diagrammatic representation of the software building called",
     "o": [
      [
       "All Answers",
       "Only one option matches the definition: DFD and UML draw the system itself, not the steps of building it."
      ],
      [
       "DFD",
       "A DFD is a graphical representation of data flow in an information system (L6), not of the building process."
      ],
      [
       "UML",
       "UML is a graphical language for the artifacts of a system (L9). It does not describe the phases of development."
      ],
      [
       "SDLC",
       "Correct. The slide says: \"A software life cycle model, or process model, is a descriptive and diagrammatic representation of the software life cycle\" (L2). That is the SDLC."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "The classical model is a sequential approach to software development is called",
     "o": [
      [
       "Spiral",
       "Spiral goes round in loops, and each loop has four quadrants with a risk step. It is not one straight sequence."
      ],
      [
       "DevOps",
       "DevOps is a culture of collaboration between the development and operations teams (L4), a continuous cycle."
      ],
      [
       "Agile",
       "Agile works in rapid incremental cycles with small releases, not in one sequence of phases."
      ],
      [
       "Waterfall",
       "Correct. The slide says: \"The classical waterfall model is a sequential approach to software development\" (L2)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "The most important feature of the Waterfall Model is",
     "o": [
      [
       "Feedback",
       "Feedback is the control mechanism of Agile. The classical waterfall has no feedback paths; the iterative one adds them."
      ],
      [
       "Risk Management",
       "Risk management belongs to the Spiral model, whose second quadrant is risk assessment and reduction."
      ],
      [
       "Testing",
       "Testing through the whole life cycle is the idea of the V-model; in waterfall testing is just one late phase."
      ],
      [
       "Linearity",
       "Correct. The slide \"Which SDLC Model is Best\" says: \"The Waterfall model is linear and sequential, making it suitable for well-defined projects\" (L2)."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "The most important feature of the Agile Model is",
     "o": [
      [
       "Feedback",
       "Correct. The slide says: \"The control mechanism used in Agile is the feedback from people\" (L2, Agile Model)."
      ],
      [
       "Risk Management",
       "Risk management is the feature of the Spiral model, not of Agile."
      ],
      [
       "Testing",
       "Agile does test each release, but the slide names feedback as its control mechanism; testing all along is the V-model."
      ],
      [
       "Linearity",
       "Linearity is the feature of Waterfall. Agile is iterative and adaptive."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The most important feature of the Spiral Model is",
     "o": [
      [
       "Risk Management",
       "Correct. The Spiral model has a whole quadrant for \"Risk Assessment and Reduction\", and the slide says it allows \"for risk management and flexibility\" (L2)."
      ],
      [
       "Feedback",
       "Feedback from people is the control mechanism of Agile. Spiral reviews with the customer, but risk is what makes it special."
      ],
      [
       "Testing",
       "Testing all through the life cycle is the V-model."
      ],
      [
       "Linearity",
       "Linearity is Waterfall. The Spiral model moves in loops."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The most important feature of the V Model is",
     "o": [
      [
       "Testing",
       "Correct. The slide says the V-model \"incorporates testing into the entire development life cycle\", so testing starts at the beginning of the project (L2)."
      ],
      [
       "Risk Management",
       "Risk management is the feature of the Spiral model."
      ],
      [
       "Feedback",
       "Feedback from people is the feature of Agile."
      ],
      [
       "Linearity",
       "Linearity is the feature of Waterfall. The V-model pairs every development phase with a test level."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which SDLC would you follow for developing a new text editor",
     "o": [
      [
       "Iterative waterfall",
       "Correct. A text editor is a small, well-understood product with stable requirements, and the slides give waterfall to \"well-defined projects with stable requirements\" (L2). The iterative version adds the feedback paths a real project needs. The slides do not name a text editor and no official key exists, so this is our choice."
      ],
      [
       "Spiral",
       "Spiral is for \"large, complex projects\" with risks to manage. A text editor is neither large nor risky."
      ],
      [
       "A or B (iterative waterfall or spiral)",
       "Only one of the two fits: the spiral half brings risk work that a small known product does not need."
      ],
      [
       "Prototype",
       "Prototyping is for incomplete requirements or unclear solutions, such as a user interface. What a text editor does is well known."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which SDLC would you follow for developing GUI",
     "o": [
      [
       "Iterative waterfall",
       "Iterative waterfall wants the requirements settled first, but users decide about a GUI only after they see it."
      ],
      [
       "Spiral",
       "Spiral is chosen for large projects with high risk, not for one interface."
      ],
      [
       "Prototype",
       "Correct. The slide says a prototype \"helps understand customer needs, visualize user interfaces, and resolve technical issues\" (L2). A GUI is exactly the part the user must see before it is final."
      ],
      [
       "A or B (iterative waterfall or spiral)",
       "Neither of them is the model that the slide connects with user interfaces."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    }
   ]
  },
  {
   "n": 3,
   "title": "The Software Engineering Framework, Process Maturity and Reliability",
   "notes": [
    {
     "h": "Read this first, and Fig. 1: the software engineering framework",
     "pts": [
      "This whole lecture comes from the <b>older slides</b> (Chapter 1). The newest slides do not have it, but every final from 2021/2022 to 2024/2025 took questions from it, mostly true or false made by changing <b>one word</b> of a slide sentence. So learn the sentences word for word.",
      "<b>Fig. 1</b> draws software engineering as a box with three visible faces: <b>goals</b> (what we want), <b>activities</b> (what we do), <b>principles</b> (the rules we follow). The table lists each face in the order of the figure.",
      "<b>Numbers to remember:</b> 3 goals, 5 activities, 4 principles.",
      "<b>Do not mix them:</b> \"design\" is an activity, while \"system design\" and \"software design\" are principles. \"Process support\" is a principle, while \"support\" (after delivery) is an activity."
     ],
     "table": [
      [
       "Face of the box",
       "Its parts"
      ],
      [
       "Goals (top)",
       "Correctness, usability, cost effectiveness"
      ],
      [
       "Activities (side)",
       "Requirements, design, implementation, validation, support"
      ],
      [
       "Principles (front)",
       "System design, software design, process support, process management"
      ]
     ],
     "fig": [
      "se-3-cube"
     ],
     "figAt": {
      "se-3-cube": 3
     },
     "figH": {
      "se-3-cube": "Fig. 1: one box, three faces"
     }
    },
    {
     "h": "The goals of software engineering",
     "pts": [
      "<b>The goals of software engineering</b> are to produce <b>consistently</b> products that have the properties of Fig. 1: correctness, usability, cost effectiveness. Regardless of the specific project requirements, products that meet these goals will likely <b>withstand unusual stress</b> and be <b>readily adaptable to unanticipated needs</b>.",
      "<b>Correctness</b> concerns the degree to which the software product is implemented to perform its intended function <b>properly, consistently, and predictably</b> (the slide prints \"predictable\" ‡). Code quality and testing are part of this goal.",
      "<b>The broader correctness issue</b> includes <b>recoverability, repairability, and sensitivity to failure</b>. In larger systems these qualities are best achieved by care <b>from the outset</b> (proper design and implementation), rather than through later testing and repair.",
      "<b>Usability</b> concerns the degree to which the <b>basic product structure, its implementation, and its documentation</b> are usable by the intended audience. Software has many kinds of user: <b>testers, repairers, installers, supporters, and appliers</b>, each with differing needs. So usability is a <b>highly challenging and often poorly satisfied</b> goal.",
      "<b>Cost effectiveness</b> concerns the degree to which the <b>total software development and operational costs meet users' needs</b>. As hardware became less expensive, performance concerns became less critical, and cost effectiveness expanded to include both <b>operational</b> and <b>software maintenance and enhancement</b> concerns.",
      "<b>Incremental development:</b> complex systems cannot generally be built in one step, so we often produce a <b>basic core product</b>, then progressively modify and enhance it to reach the desired functionality. Cost effectiveness then requires that the product be <b>readily modified and enhanced</b>."
     ]
    },
    {
     "h": "The software process and its activities: requirements and design",
     "pts": [
      "<b>The software process</b> concerns those steps needed to produce a finished software product that both <b>meets its requirements</b> and <b>satisfies the goals of software engineering</b>.",
      "<b>Models:</b> there are many potential models for this process, such as the <b>waterfall model</b> and the <b>spiral model</b>. The selection should consider the <b>particular product</b>, and the <b>needs and capabilities of the organization</b>.",
      "Whatever the model, some arrangement of the five basic activities is needed. (The slide says \"shown in Fig. 2\", but the activities are drawn in <b>Fig. 1</b>; Fig. 2 is the maturity levels ‡.)",
      "<b>1. Requirements:</b> this phase involves the <b>definition of the problem to be solved</b> and the <b>specification of the constraints that the resulting product must satisfy</b>.",
      "<b>2. Design</b> is often done in <b>two or more phases</b>.<br>(1) <b>Conceptual work</b> establishes the overall software architecture: it might specify subsystems, components, or modules, and the interfaces are further specified until the <b>interfaces for each module are fully defined</b>.<br>(2) <b>A detailed design phase</b> then produces the <b>internal module designs</b> from which final implementation proceeds.",
      "At each level of design, various <b>studies, experiments, or prototype implementations</b> might be performed.",
      "<b>Exam trap:</b> papers write \"<b>external</b> module designs\". The interfaces (outside) are fixed first; the detailed design works out the <b>inside</b>, so the word is <b>internal</b>."
     ],
     "fig": [
      "se-3-design"
     ],
     "figAt": {
      "se-3-design": 6
     },
     "figH": {
      "se-3-design": "First the outside, then the inside"
     }
    },
    {
     "h": "The activities: implementation, validation and support",
     "pts": [
      "<b>3. Implementation</b> transforms the <b>design into a working product</b>. It includes <b>code production for modules</b> and their <b>progressive integration into larger aggregations</b> until the product is completed. Prototype experiments or tests may be performed as appropriate.",
      "<b>4. Validation</b> should be performed <b>throughout the entire development process</b>, although general practice typically falls far short of this standard.",
      "<b>Validation has three moments:</b><br>(1) The <b>requirement</b> should be validated with both the <b>users and designers</b>, to assure it is both <b>implementable</b> and <b>likely to produce the desired results</b>.<br>(2) <b>Throughout design, implementation, and integration</b>: to identify and correct errors, and to maintain conformity to likely requirements changes.<br>(3) <b>A final validation step</b> assures that the completed product <b>meets users' needs</b>.",
      "<b>Why both people?</b> The designers can judge whether it can be built; the users can judge whether it gives what they want.",
      "<b>5. Support:</b> after completion of development and initial use, many widely used products need extensive continuing support, both to <b>repair design and implementation defects</b> and to <b>incorporate subsequent improvements</b>. It often extends for <b>many years</b> and costs <b>substantially more than the initial development</b>.",
      "<b>Example ‡:</b> a university registration program. Requirements: students register online, at most 18 hours. Design: modules Login, Courses, Payment and their interfaces, then the inside of each. Implementation: code them and join them one by one. Validation: students and designers review the requirement, then the final product is checked. Support: a wrong hours count is repaired, a mobile version is added."
     ],
     "fig": [
      "se-3-validate"
     ],
     "figAt": {
      "se-3-validate": 5
     },
     "figH": {
      "se-3-validate": "One wrong number, two ways to validate"
     }
    },
    {
     "h": "Principle 1: system design",
     "pts": [
      "It is too early in this emerging field to list its fundamental principles definitively, so the slides call the four principles <b>preliminary guidelines</b> that are becoming generally accepted.",
      "Software is often <b>part of a larger system</b> that must be designed and partitioned into its essential elements. The relationship among <b>software engineering, hardware engineering, and systems engineering</b> often requires <b>trade-offs</b> and multiple requirements and design iterations.",
      "<b>A common practice</b> is to <b>freeze the hardware design</b> before the software design is completed. The result: late systems changes must be implemented <b>in the software</b>. It is now recognized that software design must be considered <b>from the outset and not deferred</b>.",
      "<b>Software-first design</b> may be appropriate for some systems. But where <b>both new software and new hardware</b> are required, a <b>coordinated and concurrent</b> hardware and software design effort is usually needed.",
      "<b>The software requirements are generally produced by the system design activity.</b> Meaning: first the whole system is divided, then we know what the software part must do. (Asked in almost every older paper: true.)",
      "<b>Why the requirements phase is possibly the most troublesome aspect:</b><br>(1) the <b>extraordinary detail</b> needed<br>(2) the need for <b>frequent interaction</b> between the developers and the ultimate users<br>(3) the software controls the user interface, so it must <b>match the needs and tastes</b> of its users<br>(4) <b>frequent changes in the users' needs</b><br>(5) developers who are <b>not intimately familiar</b> with the user environment, the system needs, and operational considerations.",
      "<b>Why needs change:</b> when human activities are automated for the first time, the new system <b>changes the way jobs are done</b>. Such changes are difficult to anticipate, so an <b>iterative</b> software requirements effort is necessary.",
      "<b>First principle:</b> software engineering, as part of a larger system design process, must <b>recognize the ill-defined and fluid nature of software requirements</b> and take appropriate steps to insure that the resulting products <b>faithfully meet the users' true needs</b>."
     ],
     "fig": [
      "se-3-freeze",
      "se-3-sysdesign"
     ],
     "figAt": {
      "se-3-freeze": 3,
      "se-3-sysdesign": 4
     },
     "figH": {
      "se-3-freeze": "Where does a late change go?",
      "se-3-sysdesign": "Where software requirements come from"
     }
    },
    {
     "h": "Principle 2: software design and its five considerations",
     "pts": [
      "<b>Ross et al.</b> identified several important software engineering design considerations. The table gives the slide sentence for each one; this is also an essay heading on the doctors' revision sheet.",
      "<b>Exam trap 1:</b> modularity defines how systems <b>should</b> be structured; \"shouldn't\" is false.",
      "<b>Exam trap 2:</b> information hiding makes unessential information <b>inaccessible</b>; \"accessible\" is false.",
      "<b>\"Features of software code?\"</b> The doctors' key chooses <b>modularity</b>.",
      "<b>Object-oriented programming</b> was introduced to foster <b>cleaner and more modifiable designs</b>. It conforms to <b>localization</b>: it focuses on the fundamental objects the program deals with, and it enhances modifiability by <b>localizing the effects of change</b>.",
      "<b>Second principle:</b> <b>sound design methods greatly facilitate</b> the development of software which meets the goals of software engineering."
     ],
     "table": [
      [
       "Consideration",
       "Slide sentence",
       "Example ‡"
      ],
      [
       "Modularity",
       "Defines how software systems should be structured",
       "A shop program split into Cart, Payment, Stock"
      ],
      [
       "Abstraction and information hiding",
       "Identify essential properties common to superficially different entities and make unessential information inaccessible",
       "Circle and Square are both Shape; the fields are private"
      ],
      [
       "Localization",
       "Highlights methods for bringing related things into physical proximity",
       "All tax rules are in one file"
      ],
      [
       "Uniformity",
       "Ensures consistency",
       "The same naming and error style everywhere"
      ],
      [
       "Conformability",
       "Ensures that information needed to verify correctness has been stated explicitly",
       "The allowed input range is written beside each function"
      ]
     ],
     "fig": [
      "se-3-five"
     ],
     "figAt": {
      "se-3-five": 4
     },
     "figH": {
      "se-3-five": "Five considerations, without and with"
     }
    },
    {
     "h": "Principle 3: software process support (tools and environments)",
     "pts": [
      "<b>Tools</b> are as important in software engineering as in other fields of engineering and science. They both <b>increase professional capability</b> and <b>eliminate or reduce sources of error</b>.",
      "Tools evolved <b>from small private aids</b> supporting individual tasks <b>to large-scale support environments</b> giving full interactive support to entire development teams.",
      "Support systems will generally include the <b>full software engineering life cycle</b> from <b>early requirements</b> through <b>final test and field support</b>. (Trap: \"early test\" is false.)",
      "<b>These environments will:</b> (1) support the tasks performed by individual professionals, (2) handle the movement of work products from task to task, (3) control, measure, and manage software product evolution.",
      "<b>Such tasks include</b> documentation, change management, and functional allocation and tracing among requirements, design, and implementation. More sophisticated environments will also support management and planning: <b>measurement, tracking, and data analysis</b>.",
      "<b>Artificial intelligence</b> offers promise for process analysis and control: the high volume of process data will need <b>automated methods for collection and analysis</b>. Many organizations already have tests, inspection, and usage data that are not generally used. Using it better should aid <b>higher-quality products</b> and <b>more efficient process methods</b>.",
      "<b>Adaptive environments:</b> each individual has different habits and needs that change over time, so future environments will likely adapt to the unique abilities and preferences of each software professional.",
      "<b>Software reusability</b> is the <b>reuse of previously completed designs</b>. It is likely to give major <b>productivity and quality</b> improvements, because the reused designs were <b>previously validated</b>. Forms used for many years: <b>macro generators, subroutine libraries, standard product components</b>. The benefits are expected to grow further, limited only by the availability of the needed <b>standards and support systems</b>. (The slide says they grow as the size and functionality of standardized elements is \"reduced\"; \"increased\" seems to be meant, because a bigger ready part saves more work ‡.)",
      "<b>Third principle:</b> the quality and economy of a software engineering project depend directly on the <b>quality and effectiveness of the support provided to the software engineers</b>. (The slide prints \"depends directly and effectiveness of the support\"; words were lost ‡.)"
     ],
     "fig": [
      "se-3-tools"
     ],
     "figAt": {
      "se-3-tools": 2
     },
     "figH": {
      "se-3-tools": "How much of the life cycle is supported?"
     }
    },
    {
     "h": "Principle 4: software process management and its five guidelines",
     "pts": [
      "<b>Software process management</b> concerns the <b>effective use of available resources</b> both to <b>produce properly engineered products</b> and to <b>improve the organization's software engineering capability</b>.",
      "<b>Fourth principle:</b> effective software engineering can be done <b>only when the software process is effectively managed</b>.",
      "<b>Guideline 1.</b> The production of quality software depends on the <b>skill, support, training, and motivation</b> of the software professionals.",
      "<b>Guideline 2.</b> These professionals will typically perform as effectively as they can <b>within the limitations of their organization's process</b>.",
      "<b>Guideline 3.</b> <b>Management owns the process</b>, and only management can initiate continuing process improvement.",
      "<b>Guideline 4.</b> Process improvement must be treated as a <b>priority activity</b> with <b>dedicated resources</b> and management priority.",
      "<b>Guideline 5.</b> While software design is an <b>intellectual skill</b>, software development also involves many <b>routine activities</b> to which <b>traditional management methods</b> can be applied."
     ]
    },
    {
     "h": "Software process evolution: the SEI maturity levels (Fig. 2)",
     "pts": [
      "The <b>Software Engineering Institute (SEI)</b> at <b>Carnegie-Mellon University</b> developed a framework for <b>assessing the capability of software organizations</b>.",
      "<b>Purpose:</b> originally to give the <b>U.S. Department of Defense</b> the means to evaluate potential software vendors. It can also show the progress of the profession from a <b>craft-like practice</b> to a <b>defined and structured engineering discipline</b>.",
      "<b>Fig. 2</b> is a staircase that rises from Initial (1) to Optimizing (5). The words beside each step are what the organization must add to climb to the next level: the last column of the table.",
      "<b>Level 1, initial:</b> an <b>ad hoc, or possibly chaotic</b>, process. Like individual craftsmen, professionals operate <b>without formalized procedures, cost estimates, and project plans</b>.",
      "<b>Level 2, repeatable:</b> an <b>initial step toward a disciplined practice</b> by basic project controls: <b>project planning, management oversight, product assurance, and change control</b>. But each project develops its own methods, since there is <b>no mechanism for organizational learning</b>.",
      "<b>Level 3, defined:</b> the <b>foundation for sound engineering practice</b>: establishing a <b>software engineering process group</b>, defining the <b>key software process activities</b>, and introducing a <b>family of methods and technologies</b>.",
      "<b>Level 4, managed:</b> establishes the <b>process measurements</b> needed to control the <b>quality and productivity</b> parameters of each key software engineering task.",
      "<b>Level 5, optimizing:</b> a <b>disciplined engineering capability</b>: data gathering is <b>largely automated</b>, and management focuses on <b>process control, analysis, and improvement</b>."
     ],
     "table": [
      [
       "Level",
       "Box text in Fig. 2",
       "To reach the next level"
      ],
      [
       "1 Initial",
       "Unpredictable and poorly controlled",
       "Basic management control"
      ],
      [
       "2 Repeatable",
       "Previously mastered tasks can be repeated",
       "Process definitions"
      ],
      [
       "3 Defined",
       "Process characterized, fairly well understood",
       "Process measurement"
      ],
      [
       "4 Managed",
       "Process measured and controlled",
       "Process control"
      ],
      [
       "5 Optimizing",
       "Focus on process improvement",
       "(highest level)"
      ]
     ],
     "fig": [
      "se-3-maturity"
     ],
     "figAt": {
      "se-3-maturity": 7
     },
     "figH": {
      "se-3-maturity": "Climb the five levels"
     }
    },
    {
     "h": "Where organizations stood: the 167 projects",
     "pts": [
      "The SEI used data from <b>167 projects</b> in a large number of organizations (Humphrey et al., 1989).",
      "The slide says this preliminary data is <b>not a statistically valid sample</b> of software engineering practice; it is only an indication.",
      "<b>In numbers ‡:</b> 85% of 167 is about 142 projects, 14% is about 23, which leaves about 2 projects. (The slide sends you to Fig. 2 for the distribution, but the figure has no percentages.)",
      "Many organizations were working to reach <b>levels 3 and 4</b> by establishing <b>software engineering process groups</b> and better defining their <b>methods, practices, and tools</b>."
     ],
     "table": [
      [
       "Maturity level",
       "Share of projects"
      ],
      [
       "Level 1",
       "approximately 85%"
      ],
      [
       "Level 2",
       "a relatively modest 14%"
      ],
      [
       "Level 3",
       "very few"
      ]
     ]
    },
    {
     "h": "Software evolution and the origin of the name",
     "pts": [
      "<b>Large software systems are not static objects.</b> They exist in an environment which is subject to <b>constant changes</b>. As the environment changes or becomes better understood, we either <b>change the software or discard it</b>.",
      "<b>We do software maintenance</b> to (1) correct existing errors in the system and (2) reflect environmental changes. The new versions are called <b>system releases</b>.",
      "<b>The term \"software engineering\"</b> first appeared at <b>NATO-sponsored conferences in 1968 and 1969</b>, in Garmisch, Germany, and Rome, Italy (Naur, 1976).",
      "Before that, software production was a <b>largely artistic practice by creative individuals</b>, somewhat like early craftsmen before the industrial revolution. This is the \"craft\" that the maturity levels want to leave behind."
     ]
    },
    {
     "h": "Software reliability",
     "pts": [
      "The slides call reliability the <b>most dynamic characteristic</b> of most computer software. <b>The reliability of any system depends on three things:</b><br>(1) <b>correctness of the system design</b><br>(2) <b>correctness of the mapping</b> of the system design to implementation<br>(3) <b>reliability of the components</b> making up the system.",
      "<b>Definition:</b> software reliability is \"the <b>measure of how well it provides the services (expected of it) by its users</b>\".",
      "So software is <b>reliable if it is correct, it meets its initial specifications, and it performs as specified</b>. (True in the exam.)",
      "<b>Achieving reliable software</b> needs four aspects:<br>(1) <b>Environment and specification:</b> the environment in which the software operates must be understood, and a specification prepared which, as far as possible, defines the role of the software in that environment.<br>(2) <b>Design:</b> it should implement <b>all parts of the specification</b>, and each part of the design should be <b>correct</b>.<br>(3) <b>Implementation:</b> all parts of the design should actually be implemented, as a <b>correct mapping of the design notation into a programming language</b>.<br>(4) <b>Documentation:</b> it <b>must describe system facilities correctly</b> and point out areas where very critical results might be obtained from using the system.",
      "<b>How to remember the four:</b> specification, design, implementation, documentation. Each one must match the one before it.",
      "<b>Exam trap:</b> \"the documentation <b>mustn't</b> describe system facilities correctly\" is false."
     ],
     "fig": [
      "se-3-reliable"
     ],
     "figAt": {
      "se-3-reliable": 4
     },
     "figH": {
      "se-3-reliable": "Four links: break one and see"
     }
    }
   ],
   "cards": [
    [
     "Three faces of the software engineering framework (Fig. 1)",
     "Goals, activities, principles."
    ],
    [
     "Three goals of software engineering",
     "Correctness, usability, cost effectiveness."
    ],
    [
     "Five activities of the framework, in order",
     "Requirements, design, implementation, validation, support."
    ],
    [
     "Four principles of the framework",
     "System design, software design, process support, process management."
    ],
    [
     "Correctness",
     "The degree to which the software product is implemented to perform its intended function properly, consistently, and predictably. The broader issue includes recoverability, repairability, and sensitivity to failure."
    ],
    [
     "Usability",
     "The degree to which the basic product structure, its implementation, and its documentation are usable by the intended audience."
    ],
    [
     "Cost effectiveness",
     "The degree to which the total software development and operational costs meet users' needs. It now includes maintenance and enhancement."
    ],
    [
     "Software process",
     "The steps needed to produce a finished software product that both meets its requirements and satisfies the goals of software engineering."
    ],
    [
     "What does the detailed design phase produce?",
     "The internal module designs, from which final implementation proceeds."
    ],
    [
     "Who validates the requirement, and why?",
     "Both the users and designers, to assure it is implementable and likely to produce the desired results."
    ],
    [
     "First principle (system design)",
     "Software engineering, as part of a larger system design process, must recognize the ill-defined and fluid nature of software requirements and insure that the products faithfully meet the users' true needs."
    ],
    [
     "Five software design considerations (Ross et al.)",
     "Modularity, abstraction and information hiding, localization, uniformity, conformability."
    ],
    [
     "Localization, uniformity, conformability",
     "Localization: bring related things into physical proximity. Uniformity: ensures consistency. Conformability: information needed to verify correctness is stated explicitly."
    ],
    [
     "Third principle (process support)",
     "The quality and economy of a project depend directly on the quality and effectiveness of the support provided to the software engineers."
    ],
    [
     "Software reusability",
     "The reuse of previously completed designs. Old forms: macro generators, subroutine libraries, standard product components."
    ],
    [
     "Fourth principle (process management)",
     "Effective software engineering can be done only when the software process is effectively managed."
    ],
    [
     "Five SEI process maturity levels",
     "1 Initial, 2 Repeatable, 3 Defined, 4 Managed, 5 Optimizing."
    ],
    [
     "Basic project controls of level 2 (repeatable)",
     "Project planning, management oversight, product assurance, change control."
    ],
    [
     "Maturity distribution in the 167 projects",
     "About 85% at level 1, 14% at level 2, very few at level 3."
    ],
    [
     "Software reliability (definition)",
     "The measure of how well the software provides the services expected of it by its users. It is reliable if it is correct, meets its initial specifications, and performs as specified."
    ],
    [
     "Four aspects of achieving reliable software",
     "1 Understand the environment and prepare a specification. 2 A design that implements all of it and is correct. 3 An implementation that maps the design correctly. 4 Documentation that describes the facilities correctly and points out critical areas."
    ]
   ],
   "qa": [
    [
     "Clarify the software engineering framework goals.",
     "The goals of software engineering are to produce consistently products that have three properties. 1) Correctness: the degree to which the software product is implemented to perform its intended function properly, consistently, and predictably. It also includes recoverability, repairability, and sensitivity to failure. 2) Usability: the degree to which the basic product structure, its implementation, and its documentation are usable by the intended audience (testers, repairers, installers, supporters, appliers). 3) Cost effectiveness: the degree to which the total software development and operational costs meet users' needs, including maintenance and enhancement. Products that meet these goals will likely withstand unusual stress and be readily adaptable to unanticipated needs.",
     "Revision sheet"
    ],
    [
     "Explain the software engineering framework activities.",
     "1) Requirements: definition of the problem to be solved and specification of the constraints that the resulting product must satisfy. 2) Design: often done in two or more phases; conceptual work establishes the overall architecture and fully defines the interfaces of each module, then a detailed design phase produces the internal module designs. 3) Implementation: transforms the design into a working product; it includes code production for modules and their progressive integration into larger aggregations until the product is completed. 4) Validation: should be performed throughout the entire development process; the requirement is validated with both the users and designers, and a final validation step assures that the completed product meets users' needs. 5) Support: continuing support after initial use, to repair design and implementation defects and to incorporate subsequent improvements; it often lasts many years and costs more than the initial development.",
     "Revision sheet"
    ],
    [
     "Identify the important software engineering design considerations.",
     "Ross et al. identified five. Modularity defines how software systems should be structured. Abstraction and information hiding identify essential properties common to superficially different entities and make unessential information inaccessible. Localization highlights methods for bringing related things into physical proximity. Uniformity ensures consistency. Conformability ensures that information needed to verify correctness has been stated explicitly.",
     "Revision sheet"
    ],
    [
     "Discuss software reliability: its definition, what it depends on, and how to achieve it.",
     "Definition: the measure of how well the software provides the services expected of it by its users. Software is reliable if it is correct, meets its initial specifications, and performs as specified. It depends on the correctness of the system design, the correctness of the mapping of the design to implementation, and the reliability of the components making up the system. To achieve it: 1) understand the environment and prepare a specification that defines the role of the software in it; 2) the design should implement all parts of the specification and each part should be correct; 3) all parts of the design should be implemented as a correct mapping into a programming language; 4) the documentation must describe system facilities correctly and point out areas where very critical results might be obtained.",
     "Revision sheet"
    ],
    [
     "Draw and explain the SEI software process maturity framework.",
     "Draw a staircase of five boxes. Level 1 Initial: unpredictable and poorly controlled; ad hoc, without formalized procedures, cost estimates, and project plans. Level 2 Repeatable: previously mastered tasks can be repeated; basic controls are project planning, management oversight, product assurance, and change control. Level 3 Defined: process characterized and fairly well understood; a software engineering process group, defined key activities, and a family of methods and technologies. Level 4 Managed: process measured and controlled; measurements control quality and productivity. Level 5 Optimizing: focus on process improvement; data gathering is largely automated. Beside the steps write: basic management control, process definitions, process measurement, process control."
    ],
    [
     "List the five guidelines for effective software process management.",
     "1) Quality software depends on the skill, support, training, and motivation of the software professionals. 2) They typically perform as effectively as they can within the limitations of their organization's process. 3) Management owns the process, and only management can initiate continuing process improvement. 4) Process improvement must be treated as a priority activity with dedicated resources and management priority. 5) Design is an intellectual skill, but development also involves many routine activities to which traditional management methods can be applied."
    ],
    [
     "State the four principles of software engineering, one sentence each.",
     "1) System design: recognize the ill-defined and fluid nature of software requirements and insure that products faithfully meet the users' true needs. 2) Software design: sound design methods greatly facilitate the development of software which meets the goals of software engineering. 3) Process support: the quality and economy of a project depend directly on the quality and effectiveness of the support provided to the software engineers. 4) Process management: effective software engineering can be done only when the software process is effectively managed."
    ],
    [
     "Why is the requirements phase possibly the most troublesome aspect of software engineering?",
     "Because effective requirements need extraordinary detail, and frequent interaction between the software developers and the ultimate users. The software generally controls the user interface, so it must match the needs and tastes of its users. The users' needs change frequently, since a new system changes the way jobs are done and such changes are difficult to anticipate. It is harder still when developers are not intimately familiar with the user environment, the system needs, and operational considerations. So an iterative requirements effort is necessary."
    ]
   ],
   "quiz": [
    {
     "q": "Implementation transforms design into a working product, includes code production for modules and their progressive integration into larger aggregations until the product is completed.",
     "o": [
      [
       "True",
       "Correct. It is the slide definition of the implementation activity: code for modules, then progressive integration."
      ],
      [
       "False",
       "Nothing was changed in the sentence: design to working product, code production, and integration are all on the slide."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "The documentation mustn't describe system facilities correctly and should point out areas where the very critical results might be obtained from using the system.",
     "o": [
      [
       "True",
       "The second half is right, but the first half was made negative, so the whole sentence is false."
      ],
      [
       "False",
       "Correct. The slide says the documentation MUST describe system facilities correctly; the \"not\" was added."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Requirements phase involves the definition of the problem to be solved and the specification of the constraints that the resulting product don't satisfy.",
     "o": [
      [
       "True",
       "Constraints that the product does not satisfy would be useless; the slide says \"must satisfy\"."
      ],
      [
       "False",
       "Correct. The constraints are those that the resulting product MUST satisfy; the paper made it negative."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Cost Effectiveness: this concerns the degree to which the total software development and",
     "o": [
      [
       "operational costs meet users' needs",
       "Correct. This completes the slide definition: total development and operational costs meet users' needs."
      ],
      [
       "operational costs don't meet users' needs",
       "The word \"don't\" reverses the definition; a goal cannot be to fail the users' needs."
      ],
      [
       "becomes high expensive",
       "A high price is not the definition; the slide compares the costs with what users need."
      ],
      [
       "become very critical",
       "The slide uses \"less critical\" about traditional performance concerns, not about the definition of cost."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "The software process concerns those steps needed to produce a finished software product that both",
     "o": [
      [
       "meets its requirements and satisfies the goals of software engineering",
       "Correct. Both halves are needed: the requirements of this product and the general goals."
      ],
      [
       "doesn't meet its requirements but satisfies the goals of software engineering",
       "A finished product that misses its requirements fails the first half of the definition."
      ],
      [
       "meets its requirements but doesn't satisfy the goals of software engineering",
       "The goals (correctness, usability, cost effectiveness) are the second half of the definition."
      ],
      [
       "neither meets its requirements nor satisfies the goals of software engineering",
       "This denies both halves of the slide definition, so nothing of the process remains."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Which list contains only the goals of the software engineering framework?",
     "o": [
      [
       "Correctness, modularity, uniformity",
       "Modularity and uniformity are design considerations of Ross et al., not goals."
      ],
      [
       "Requirements, design, implementation, validation",
       "These are activities, the side face of the box in Fig. 1; support is missing too."
      ],
      [
       "Correctness, usability, cost effectiveness",
       "Correct. These three are written on the top face of Fig. 1 under Goals."
      ],
      [
       "System design, process support, usability",
       "Only usability is a goal here; the other two are principles."
      ]
     ],
     "a": 2
    },
    {
     "q": "Recoverability, repairability, and sensitivity to failure belong to the broader issue of",
     "o": [
      [
       "usability",
       "Usability is about how well the intended audience can use the product and its documentation."
      ],
      [
       "correctness",
       "Correct. The slide lists these three under the broader correctness issue."
      ],
      [
       "cost effectiveness",
       "Cost effectiveness concerns development, operational, and maintenance costs."
      ],
      [
       "uniformity",
       "Uniformity is a design consideration that ensures consistency."
      ]
     ],
     "a": 1
    },
    {
     "q": "A team puts all the code that deals with dates in one module, so related things are near each other. Which design consideration is this?",
     "o": [
      [
       "Conformability",
       "Conformability is about stating the information needed to verify correctness."
      ],
      [
       "Uniformity",
       "Uniformity ensures consistency, for example one naming style everywhere."
      ],
      [
       "Information hiding",
       "Hiding makes unessential information inaccessible; the question speaks only about nearness."
      ],
      [
       "Localization",
       "Correct. Localization brings related things into physical proximity."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which activity transforms the design into a working product?",
     "o": [
      [
       "Validation",
       "Validation checks that the result is what users need; it does not produce the product."
      ],
      [
       "Support",
       "Support comes after development and initial use, to repair and improve."
      ],
      [
       "Implementation",
       "Correct. It covers code production for modules and their progressive integration."
      ],
      [
       "Detailed design",
       "Detailed design still produces a design: the internal module designs."
      ]
     ],
     "a": 2
    },
    {
     "q": "A company has project planning and change control, but every project still develops its own methods. Its SEI maturity level is",
     "o": [
      [
       "level 2, repeatable",
       "Correct. Basic project controls exist, but there is no mechanism for organizational learning."
      ],
      [
       "level 1, initial",
       "At level 1 there are no formalized procedures, cost estimates, or project plans."
      ],
      [
       "level 3, defined",
       "Level 3 needs a process group and a common family of methods for the organization."
      ],
      [
       "level 4, managed",
       "Level 4 needs process measurements that control quality and productivity."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement about support (the fifth activity) agrees with the slides?",
     "o": [
      [
       "It ends when the product is delivered",
       "Support starts after completion of development and initial use, so it cannot end at delivery."
      ],
      [
       "It only repairs defects and never adds improvements",
       "The slide names two aims: repair defects and incorporate subsequent improvements."
      ],
      [
       "It is always cheaper than the initial development",
       "The slide says it often costs substantially more than the initial development."
      ],
      [
       "It may extend for many years and cost more than development",
       "Correct. In many cases support extends for many years and costs substantially more."
      ]
     ],
     "a": 3
    },
    {
     "q": "The reliability of a system depends on the correctness of the system design, the correctness of its mapping to implementation, and",
     "o": [
      [
       "the number of programmers in the team",
       "Team size is not in the slide list; it does not make a system correct by itself."
      ],
      [
       "the reliability of the components making up the system",
       "Correct. This is the third thing in the slide sentence about reliability of any system."
      ],
      [
       "the speed of the hardware vendor",
       "Hardware delivery is not mentioned in the definition of reliability."
      ],
      [
       "the maturity level of the customer",
       "Maturity levels assess software organizations, not customers."
      ]
     ],
     "a": 1
    },
    {
     "q": "Why should the requirement be validated with the designers too, and not only with the users?",
     "o": [
      [
       "To write the glossary of the document",
       "A glossary explains terms; it is not the reason the slide gives for validation."
      ],
      [
       "To freeze the hardware design early",
       "Freezing hardware early is a practice the slides criticize, not an aim of validation."
      ],
      [
       "To assure that it is implementable",
       "Correct. Designers can judge if the requirement can be built; users judge the desired results."
      ],
      [
       "To replace the final validation step",
       "The final step is still needed to assure that the completed product meets users' needs."
      ]
     ],
     "a": 2
    },
    {
     "q": "Object-oriented programming conforms to which design consideration, according to the slides?",
     "o": [
      [
       "Localization",
       "Correct. It focuses on fundamental objects and localizes the effects of change."
      ],
      [
       "Uniformity",
       "Uniformity ensures consistency; the slide does not link it with objects."
      ],
      [
       "Conformability",
       "Conformability is about explicit information for verifying correctness."
      ],
      [
       "Cost effectiveness",
       "Cost effectiveness is a goal, not one of the design considerations."
      ]
     ],
     "a": 0
    },
    {
     "q": "The first software engineering principle says that software requirements are well defined and fixed, so they need to be collected only once.",
     "o": [
      [
       "True",
       "The slide asks us to recognize the ill-defined and fluid nature of software requirements."
      ],
      [
       "False",
       "Correct. The principle says the opposite: requirements are ill-defined and fluid, so the effort is iterative."
      ]
     ],
     "a": 1
    },
    {
     "q": "The software design should implement all parts of the specification and each part of the design should be correct.",
     "o": [
      [
       "True",
       "Correct. True. It is point 2 of the four aspects of achieving reliable software (L3)."
      ],
      [
       "False",
       "False is wrong because this is the slide sentence. A design that skips a part of the specification cannot give reliable software."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Requirements phase involves the definition of the problem to be solved and the specification of the constraints that the resulting product must satisfy.",
     "o": [
      [
       "True",
       "Correct. True. It is the slide definition of the requirements activity (L3, Requirements)."
      ],
      [
       "False",
       "False is wrong because nothing was changed in the sentence. The false version in the revision sheet says \"don't satisfy\"."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "A detailed design phase then produces the internal module designs from which final implementation proceeds.",
     "o": [
      [
       "True",
       "Correct. True. The slide says exactly \"the internal module designs\" (L3, Design)."
      ],
      [
       "False",
       "False is wrong because the word is internal, as in the slide. Other papers change it to external to make it false."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "What are the features of Software Code?",
     "o": [
      [
       "Simplicity",
       "Simplicity is a quality metric (how easily a program is understood). The key does not choose it."
      ],
      [
       "Accessibility",
       "Accessibility is not a feature of code in any slide of the course."
      ],
      [
       "Modularity",
       "Correct. Modularity is the feature the course gives to the structure of software: \"Modularity defines how software systems should be structured\" (L3). The doctors' key also marks it. (Simplicity is a quality metric in L13, so \"all of the above\" can be argued, but the key decides.)"
      ],
      [
       "All of the above",
       "It would need accessibility to be a feature of code, and the course never says so."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Spring term, Exam 2023/24 First term"
    },
    {
     "q": "The requirement should be validated with both the",
     "o": [
      [
       "Users and designers",
       "Correct. The slide says: \"The requirement should be validated with both the users and designers to assure they are both implementable and likely to produce the desired results\" (L3, Validation)."
      ],
      [
       "Users and developer",
       "The slide names designers, not the developer: designers judge if the requirement can be implemented."
      ],
      [
       "Users and programmer",
       "The programmer writes code later; the slide names the users and the designers."
      ],
      [
       "Programmer and designers",
       "The users are missing here, and they are the ones who know the desired results."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "Support systems will generally include the",
     "o": [
      [
       "Full software engineering life cycle",
       "Correct. The slide says: \"such support systems will generally include the full software engineering life cycle from early requirements through final test and field support\" (L3, Software Process Support)."
      ],
      [
       "Part of software engineering life cycle",
       "The slide says the full life cycle, not a part of it."
      ],
      [
       "Small-scale support environments",
       "The slide says tools evolved from small private aids to LARGE-scale support environments."
      ],
      [
       "One scale support environment",
       "There is no \"one scale\" environment in the slides; it is an invented phrase."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "The software requirements are generally produced by the system design activity.",
     "o": [
      [
       "True",
       "Correct. True. It is the slide sentence (L3, System Design): the software is a part of a larger system that is designed first."
      ],
      [
       "False",
       "False is wrong although it sounds strange: here \"system design\" means dividing the whole system into hardware and software parts, which gives the software its requirements."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term, Exam 2023/24 First term, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "Modularity defines how software systems shouldn't be structured.",
     "o": [
      [
       "True",
       "True is wrong because the paper added a \"not\". Modularity is a recommended design consideration."
      ],
      [
       "False",
       "Correct. False. \"Modularity defines how software systems SHOULD be structured\" (L3, Software design)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, Exam 2022/23"
    },
    {
     "q": "A final validation step then assures that the completed product doesn't meets users' needs.",
     "o": [
      [
       "True",
       "True is wrong because the aim of validation is to show that the product does what the users need."
      ],
      [
       "False",
       "Correct. False. The slide says the final validation step \"assures that the completed product meets users' needs\" (L3, Validation)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "A detailed design phase then produces the external module designs from which final implementation proceeds.",
     "o": [
      [
       "True",
       "True is wrong because the interfaces between modules are fixed earlier; the detailed design works out the inside of each module."
      ],
      [
       "False",
       "Correct. False. The slide says \"the INTERNAL module designs from which final implementation proceeds\" (L3, Design)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "Software is reliable if it is correct and it meets its initial specifications and performs as specified.",
     "o": [
      [
       "True",
       "Correct. True. It is the slide conclusion after the definition of software reliability (L3)."
      ],
      [
       "False",
       "False is wrong because the three conditions are exactly those of the slide."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    },
    {
     "q": "Support systems will generally include the full software engineering life cycle from early requirements through early test and field support.",
     "o": [
      [
       "True",
       "True is wrong because a full life cycle must reach the final test, not stop at an early one."
      ],
      [
       "False",
       "Correct. False. The slide says \"from early requirements through FINAL test and field support\" (L3, Software Process Support). One word was changed."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "Cost Effectiveness concerns the degree to which the total software development and operational costs which don't meet users' needs.",
     "o": [
      [
       "True",
       "True is wrong because the paper made the sentence negative."
      ],
      [
       "False",
       "Correct. False. The slide says it concerns the degree to which the total costs \"MEET users' needs\" (L3, Cost Effectiveness)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "The software process concerns those steps needed to produce a finished software product that both meets its requirements and satisfies the goals of software engineering.",
     "o": [
      [
       "True",
       "Correct. True. It is the slide definition of the process of software engineering (L3)."
      ],
      [
       "False",
       "False is wrong because both parts are in the slide: the requirements and the goals (correctness, usability, cost effectiveness)."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    },
    {
     "q": "Abstraction and information hiding identify essential properties common to superficially different entities and make unessential information accessible.",
     "o": [
      [
       "True",
       "True is wrong because hiding means the unessential information cannot be reached."
      ],
      [
       "False",
       "Correct. False. The slide says \"make unessential information INACCESSIBLE\" (L3, Software design)."
      ]
     ],
     "a": 1,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 4,
   "title": "DevOps, Requirements and the SRS Document",
   "notes": [
    {
     "h": "What DevOps is, and its lifecycle (the drawing the exam asks for)",
     "pts": [
      "<b>DevOps</b> (definition, learn it word for word): a <b>culture</b> which promotes <b>collaboration between Development and Operations Team</b> to deploy code to production <b>faster</b> in an <b>automated and repeatable</b> way.",
      "The word \"DevOps\" is a combination of two words: <b>development</b> and <b>operations</b>.",
      "<b>Why it is needed</b> ‡: when the two teams work apart, developers finish a version and \"throw it over\" to operations, who find the problems late. Working as one team with automatic steps shortens the time between writing code and using it.",
      "The slide draws an <b>infinity loop</b> (a figure 8 on its side) with <b>eight stages</b>: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor. After Monitor the loop returns to Plan, so it <b>never ends</b>.",
      "<b>The left ring is Dev</b>: Code on top, Build on the left, Test at the bottom. <b>The right ring is Ops</b>: Deploy on top, Operate on the right, Monitor at the bottom. <b>Plan and Release cross in the middle</b>: Release carries the work from Test up to Deploy, and Plan carries it from Monitor up to Code. (The slide does not print the words Dev and Ops on the rings ‡.)<pre>    CODE   PLAN  RELEASE  DEPLOY\n   ┌────←───┐      ┌───→────┐\n   │         \\    /         │\n BUILD         \\/        OPERATE\n   │           /\\           │\n   │         /    \\         │\n   └────→───┘      └───←────┘\n     TEST            MONITOR</pre>",
      "The slide names the stages and draws tools around them, joined to their stage by lines. It does not explain each stage; the meanings in the table are standard ‡. <b>Plan has no tool drawn on it.</b>",
      "<b>To answer \"Describe with drawing the DevOps model\"</b>: (1) write the definition, (2) draw the loop with the eight names in the right order, (3) one line for each stage with a tool, (4) say that Monitor feeds back to Plan."
     ],
     "table": [
      [
       "Stage",
       "What happens ‡",
       "Tools drawn on the slide"
      ],
      [
       "1. Plan",
       "Decide the features and tasks of the next release",
       "none"
      ],
      [
       "2. Code",
       "Write the code and keep its versions",
       "Confluence, Jira, Git"
      ],
      [
       "3. Build",
       "Compile and package the code into a runnable product",
       "sbt, Maven"
      ],
      [
       "4. Test",
       "Run automatic tests on the build",
       "Selenium, JUnit"
      ],
      [
       "5. Release",
       "Approve and prepare the version to go out",
       "Jenkins, Codeship"
      ],
      [
       "6. Deploy",
       "Put the version into production",
       "DC/OS, Docker, AWS"
      ],
      [
       "7. Operate",
       "Configure and run the system for its users",
       "Chef, Ansible, Kubernetes"
      ],
      [
       "8. Monitor",
       "Watch the running system and collect feedback",
       "Nagios, Splunk, Datadog"
      ]
     ],
     "fig": [
      "se-4-loop"
     ],
     "figAt": {
      "se-4-loop": 4
     },
     "figH": {
      "se-4-loop": "Once round the DevOps loop"
     }
    },
    {
     "h": "DevOps against Agile",
     "pts": [
      "The slide compares them on <b>six features</b> (table). The short version: Agile makes <b>development</b> fast and flexible; DevOps extends that to <b>operations</b> and adds <b>automation</b>.",
      "<b>CI, CD, CT</b> ‡: continuous integration (merge and build the code often), continuous delivery or deployment (every good version can go out automatically), continuous testing (tests run automatically at every step). The slide gives only the letters.",
      "<b>Exam trap</b>: smaller release cycles are in <b>both</b>. What DevOps adds is the <b>immediate</b> feedback. Feedback comes from <b>customers</b> in Agile and from <b>self (monitoring tools)</b> in DevOps."
     ],
     "table": [
      [
       "Features",
       "DevOps",
       "Agile"
      ],
      [
       "Agility",
       "Agility in both Development and Operations",
       "Agility in only Development"
      ],
      [
       "Processes / Practices",
       "Involves processes such as CI, CD, CT, etc.",
       "Involves practices such as Agile Scrum, Agile Kanban, etc."
      ],
      [
       "Key focus area",
       "Timeliness and quality have equal priority",
       "Timeliness is the main priority"
      ],
      [
       "Release cycles / development sprints",
       "Smaller release cycles with immediate feedback",
       "Smaller release cycles"
      ],
      [
       "Source of feedback",
       "Feedback is from self (monitoring tools)",
       "Feedback is from customers"
      ],
      [
       "Scope of work",
       "Agility and need for automation",
       "Agility only"
      ]
     ],
     "fig": [
      "se-4-vs-agile"
     ],
     "figAt": {
      "se-4-vs-agile": 1
     },
     "figH": {
      "se-4-vs-agile": "DevOps and Agile, feature by feature"
     }
    },
    {
     "h": "Git and GitHub (Lab 1)",
     "pts": [
      "<b>Git is the local tool</b>: locally installed <b>version control software</b> running on your machine. <b>GitHub is the cloud platform</b>: a cloud-based hosting service that manages your Git repositories online.",
      "You can use Git without GitHub (it works on your machine alone). GitHub needs Git projects to host.",
      "Git belongs to the <b>Code</b> stage of the DevOps loop: the slide joins the Git logo to Code."
     ],
     "table": [
      [
       "",
       "Git (the local tool)",
       "GitHub (the cloud platform)"
      ],
      [
       "What it is",
       "Locally installed version control software running on your machine",
       "A cloud-based hosting service that manages your Git repositories online"
      ],
      [
       "Core function",
       "Tracks every change made to your source code over time",
       "Acts as the remote, centralized hub for your local Git projects"
      ],
      [
       "Key benefits",
       "Safely experiment with new features and instantly revert to previous versions if your code breaks",
       "Back up your code, collaborate easily with teammates, and submit your final lab projects"
      ]
     ]
    },
    {
     "h": "Requirements and the questions of the analyst",
     "pts": [
      "<b>Requirement</b> (Lab 2): a <b>condition or capability needed by a user</b> to solve a problem or achieve a specific objective.",
      "<b>Requirements Engineering</b> (Lab 2): the disciplined process of <b>gathering, analyzing, and documenting</b> these needs. It is the critical <b>bridge between what the client imagines and what the software developers finally build</b>.",
      "The SRS deck says the same: software requirements are detailed descriptions defining <b>what the software must do</b> (functional needs: operations, user interactions, data processing) and <b>the constraints under which it should operate</b> (constraint clarity: the limitations and boundaries).",
      "<b>Requirements analysis and specification</b>: the <b>analyst</b> starts by collecting all information from the customer which could be used to develop the requirements of the system.",
      "<b>The analyst must clearly understand six questions</b> to obtain a good product:<br>(1) What is the problem?<br>(2) Why is it important to solve the problem?<br>(3) What are the possible solutions to the problem?<br>(4) What exactly are the data input to the system and what exactly are the data output by the system?<br>(5) What are the likely complexities that might arise while solving the problem?<br>(6) If there are external software or hardware with which the developed software has to interface, then what exactly would the data interchange formats with the external system be?"
     ]
    },
    {
     "h": "Stakeholders (Lab 2)",
     "pts": [
      "<b>Stakeholder</b>: anyone who has a <b>direct or indirect interest</b> in the software being built.",
      "<b>Three groups</b>: (1) <b>End users</b>: interact directly with the software on a daily basis to accomplish their tasks. (2) <b>Clients and sponsors</b>: the individuals or organizations paying for the project and defining the full-scale business goals. (3) <b>Development team</b>: the engineers, designers, testers, and managers responsible for building and maintaining the system.",
      "<b>Example: ride-sharing app.</b> <b>Primary</b> stakeholders use the service itself; <b>secondary</b> stakeholders are around it (table)."
     ],
     "table": [
      [
       "Kind",
       "Who",
       "Need or role"
      ],
      [
       "Primary",
       "Riders",
       "Quick booking, accurate ETAs, and safe transportation"
      ],
      [
       "Primary",
       "Drivers",
       "Fair compensation, clear navigation routing, consistent ride requests"
      ],
      [
       "Secondary",
       "Regulators",
       "Government bodies ensuring compliance with local transport laws"
      ],
      [
       "Secondary",
       "Payment gateways",
       "Financial services handling secure transactions"
      ],
      [
       "Secondary",
       "Support admins",
       "Internal staff managing user disputes and platform safety"
      ]
     ]
    },
    {
     "h": "Functional and non-functional requirements",
     "pts": [
      "<b>Functional requirements</b> define exactly <b>what the system must do</b> to solve the user's problem. They describe specific software features, calculations, data manipulation, and business rules.",
      "<b>Functional examples</b>: \"The system must allow users to log in using a valid email and password.\" \"The system must automatically calculate the total cart price including a 15% regional tax.\"",
      "<b>Non-functional requirements</b> define <b>how the system behaves</b>: the <b>quality attributes</b> of the software, with criteria like performance, security, reliability, usability, and scalability.",
      "<b>In the words of the lecture slides</b>: the characteristics of the system which <b>cannot be expressed as functions</b>, such as the <b>maintainability, portability and usability</b> of the system.",
      "<b>Non-functional examples</b>: \"The app homepage must load within 2 seconds for 95% of incoming requests.\" \"All user passwords must be securely encrypted using the SHA-256 algorithm.\" (In practice SHA-256 is a <b>hashing</b> algorithm, not encryption ‡; the slide's sentence says \"encrypted\".)",
      "<b>How to tell them apart</b>: a new ability the user can see (pay, search, reset, translate) is functional. A limit on speed, number of users, safety or ease of use is non-functional. The same part of the system usually has both (table)."
     ],
     "table": [
      [
       "System aspect (e-commerce)",
       "Functional (the \"what\")",
       "Non-functional (the \"how\")"
      ],
      [
       "Checkout",
       "The system shall process credit card payments.",
       "The checkout transaction must complete in under 3 seconds."
      ],
      [
       "Search",
       "Users can search the catalog using keywords.",
       "The search feature must handle 10,000 concurrent users."
      ],
      [
       "Security",
       "Users can reset their passwords via email link.",
       "User passwords must never be stored in plain text."
      ],
      [
       "Usability",
       "The system shall support multi-language display.",
       "The user interface must comply with WCAG 2.1 guidelines."
      ]
     ],
     "fig": [
      "se-4-what-how"
     ],
     "figAt": {
      "se-4-what-how": 5
     },
     "figH": {
      "se-4-what-how": "What it does, or how it behaves?"
     }
    },
    {
     "h": "The SRS document and its important parts",
     "pts": [
      "<b>Software Requirements Specification (SRS)</b>: the official document that comprehensively details <b>all functional and non-functional requirements</b>. It serves as a strict <b>agreement and contract between the customers and the development team</b>.",
      "A well-written SRS <b>minimizes misunderstandings, reduces development costs, and serves as a blueprint for testing and final validation</b>.",
      "<b>Older slides (lab 4)</b>: it is also called the <b>requirement specification document</b>, it is a documentation for a project, and it is proposed to the customer for its <b>approval</b>.",
      "<b>The important parts of the SRS document (lecture slides)</b>: (1) <b>functional requirements</b> of the system, (2) <b>non-functional requirements</b> of the system, (3) <b>goals of implementation</b>.",
      "<b>Figure: view of a system performing a set of functions.</b> One box holds the set of functions {f<sub>i</sub>}. Arrows i<sub>1</sub>, i<sub>2</sub>, ..., i<sub>n</sub> enter it from the left (input) and arrows o<sub>1</sub>, o<sub>2</sub>, ..., o<sub>n</sub> leave on the right (output). So each function turns some input into some output.<pre>        ┌───────┐\n i1 ──→ │       │ ──→ o1\n i2 ──→ │ { fi }│ ──→ o2\n  :     │       │      :\n in ──→ │       │ ──→ on\n        └───────┘\n Input              Output</pre>",
      "<b>Goals of implementation</b>: this section might document issues such as <b>revisions to the system functionalities that may be required in the future</b>, <b>new devices to be supported</b> in the future, <b>reusability</b> issues, etc.",
      "They are items the developers <b>keep in their mind during development</b> so that the developed system may meet some aspects that are <b>not required immediately</b>."
     ]
    },
    {
     "h": "Functional requirements from a problem description",
     "pts": [
      "<b>Method</b>: give each function a <b>number and a name</b>, then write its <b>input</b> and its <b>output</b>. If the user goes through steps, split it into numbered sub-requirements (R1.1, R1.2, ...).",
      "<b>Example 1: library system.</b><pre>F1: Search Book function\nInput : an author's name\nOutput: details of the author's\n        books and the location of\n        these books in the library</pre>",
      "<b>Example 2: withdraw cash from an ATM.</b><pre>R1: withdraw cash\n R1.1 select withdraw amount option\n  Input : \"withdraw amount\" option\n  Output: user prompted to enter\n          the account type\n R1.2 select account type\n  Input : user option\n  Output: prompt to enter amount\n R1.3 get required amount\n  Input : amount to be withdrawn\n  Output: the requested cash and\n          printed transaction\n          statement</pre>",
      "<b>The amount in R1.3</b>: integer values <b>greater than 100 and less than 10,000 in multiples of 100</b>. So the smallest valid amount is 200 and the largest is 9,900 ‡ (100 and 10,000 themselves are refused)."
     ],
     "fig": [
      "se-4-atm"
     ],
     "figAt": {
      "se-4-atm": 3
     },
     "figH": {
      "se-4-atm": "Withdraw cash, requirement by requirement"
     }
    },
    {
     "h": "Properties of a good SRS, and the problems without one",
     "pts": [
      "<b>Six properties of a good SRS document</b> (table): concise, structured, black-box view, conceptual integrity, response to undesired events, verifiable.",
      "<b>Problems without an SRS document</b>:<br>(1) The system would not be implemented according to <b>customer needs</b>.<br>(2) <b>Software developers</b> would not know what exactly is required by the customer.<br>(3) It will be very difficult for the <b>maintenance engineers</b> to understand the functionality of the system.<br>(4) It will be very difficult to write the <b>users' manuals</b> properly without understanding the SRS document.",
      "<b>Problems with an unstructured specification</b>:<br>(1) Very difficult to <b>understand</b> the document.<br>(2) Very difficult to <b>modify</b> it.<br>(3) <b>Conceptual integrity</b> would not be shown.<br>(4) The document might be <b>ambiguous</b> and inconsistent. (The slide prints \"unambiguous\"; that is a slip, because being unambiguous is a good property ‡.)",
      "Do not mix the two lists: <b>no SRS</b> hurts <b>people</b> (customer, developers, maintenance engineers, manual writers); <b>unstructured SRS</b> hurts the <b>document</b> (understand, modify, integrity, ambiguity)."
     ],
     "table": [
      [
       "Property",
       "What the slide says"
      ],
      [
       "Concise",
       "Concise and at the same time unambiguous, consistent, and complete."
      ],
      [
       "Structured",
       "Well-structured: easy to understand and modify."
      ],
      [
       "Black-box view",
       "Only specify what the system should do and refrain from stating how to do it."
      ],
      [
       "Conceptual integrity",
       "Shows conceptual integrity so that the reader can easily understand it."
      ],
      [
       "Response to undesired events",
       "Characterizes acceptable responses to undesired events."
      ],
      [
       "Verifiable",
       "All requirements as documented in the SRS should be verifiable."
      ]
     ]
    },
    {
     "h": "Decision tree and decision table: the library membership example",
     "pts": [
      "<b>Decision tree</b>: gives a <b>graphic view of the processing logic</b> involved in decision making and the corresponding actions taken. The <b>edges represent conditions</b> and the <b>leaf nodes represent the actions</b> to be performed, depending on the outcome of testing the condition.",
      "<b>Decision table</b> ‡: the same logic as a grid. Conditions are the upper rows, actions are the lower rows, and each column is one <b>rule</b>. An <b>x</b> means \"do this action\"; a dash in a condition means \"it does not matter\".",
      "<b>Library Membership Automation Software (LMS)</b> supports three options: <b>new member, renewal, cancel membership</b>. The slide's tree:<pre>User output → Valid selection?\n├─ Yes\n│  ├─ New member\n│  │    Ask for member's name,\n│  │      address, etc.\n│  │    Create membership details\n│  │    Print bill\n│  ├─ Renewal\n│  │    Ask for membership details\n│  │    Update expiry date\n│  │    Print bill\n│  └─ Cancellation\n│       Ask for membership details\n│       Delete membership record\n│       Print cheque\n└─ No (invalid option)\n       Display error message</pre>",
      "The table above is the slide's decision table for the same system: four rules, one for each leaf of the tree. New member and renewal both <b>generate a bill</b>; only cancellation <b>prints a cheque</b> (money goes back to the member)."
     ],
     "table": [
      [
       "Conditions",
       "Rule 1",
       "Rule 2",
       "Rule 3",
       "Rule 4"
      ],
      [
       "Valid selection",
       "No",
       "Yes",
       "Yes",
       "Yes"
      ],
      [
       "New member",
       "-",
       "Yes",
       "No",
       "No"
      ],
      [
       "Renewal",
       "-",
       "No",
       "Yes",
       "No"
      ],
      [
       "Cancellation",
       "-",
       "No",
       "No",
       "Yes"
      ],
      [
       "<b>Actions</b>",
       "",
       "",
       "",
       ""
      ],
      [
       "Display error message",
       "x",
       "-",
       "-",
       "-"
      ],
      [
       "Ask member's details",
       "-",
       "x",
       "-",
       "-"
      ],
      [
       "Build customer record",
       "-",
       "x",
       "-",
       "-"
      ],
      [
       "Generate bill",
       "-",
       "x",
       "x",
       "-"
      ],
      [
       "Ask member's name and membership number",
       "-",
       "-",
       "x",
       "x"
      ],
      [
       "Update expiry date",
       "-",
       "-",
       "x",
       "-"
      ],
      [
       "Print cheque",
       "-",
       "-",
       "-",
       "x"
      ],
      [
       "Delete record",
       "-",
       "-",
       "-",
       "x"
      ]
     ],
     "fig": [
      "se-4-lms"
     ],
     "figAt": {
      "se-4-lms": 3
     },
     "figH": {
      "se-4-lms": "One choice, one branch, one rule"
     }
    },
    {
     "h": "Lecture question: the sales promotion policy",
     "pts": [
      "<b>The policy.</b> Preferred customers who order more than 1000$ get a <b>5% discount</b>, and an <b>additional 5%</b> if they used our charge card. Preferred customers who do not order more than 1000$ get a <b>25$ bonus coupon</b>. All other customers get a <b>5$ bonus coupon</b>. Represent it with a decision tree and a decision table.",
      "<b>Step 1, the tree</b>: ask the conditions in order (preferred? then the order size, then the card). Circles are decision points and squares are the ends.<pre>(1) Preferred customer?\n├─ no ─→ [3] $5 bonus coupon\n└─ yes → (2) Order size?\n   ├─ &lt; $1,000 → [5] $25 bonus\n   │              coupon\n   └─ &gt;= $1,000 → (4) Card?\n      ├─ used → [6] 5% and\n      │   additional 5% discount\n      └─ not used → [7] 5%\n          discount</pre>",
      "<b>Step 2, the full table</b>: 3 yes/no conditions give 2<sup>3</sup> = <b>8 rules</b>. Fill the condition rows in halves: YYYYNNNN, then YYNNYYNN, then YNYNYNYN. Then mark the actions of each column.<pre>Rule            1 2 3 4 5 6 7 8\nPreferred       Y Y Y Y N N N N\nOrder $1000+    Y Y N N Y Y N N\nUsed card       Y N Y N Y N Y N\n-------------------------------\n5% discount     X X . . . . . .\nAdditional 5%   X . . . . . . .\n$25 coupon      . . X X . . . .\n$5 coupon       . . . . X X X X</pre>",
      "<b>Step 3, simplify</b>: columns with the same actions, where one condition makes no difference, are merged and that condition becomes a dash. Rules 3 and 4 merge (the card does not matter). Rules 5, 6, 7, 8 merge (order and card do not matter). The 8 rules become <b>4</b> (the table above).",
      "<b>Check</b>: the simplified table has 4 rules and the tree has 4 squares. They must always be equal here. A dash stands for two cases, so 1 + 1 + 2 + 4 = 8 covers every column of the full table.",
      "<b>The exact 1000$ order</b> ‡: the question says \"more than 1000$\", but the slides' tree writes \"Order &gt;= $1,000\" and the tables \"$1,000 or more\". By the words of the policy an order of exactly 1000$ gets the 25$ coupon; by the drawn solution it gets the 5%. In the exam copy the condition exactly as the question states it."
     ],
     "table": [
      [
       "Simplified table",
       "Rule 1",
       "Rule 2",
       "Rule 3",
       "Rule 4"
      ],
      [
       "Preferred customer",
       "Y",
       "Y",
       "Y",
       "N"
      ],
      [
       "Order $1,000 or more",
       "Y",
       "Y",
       "N",
       "-"
      ],
      [
       "Used our charge card",
       "Y",
       "N",
       "-",
       "-"
      ],
      [
       "<b>Actions</b>",
       "",
       "",
       "",
       ""
      ],
      [
       "5% discount",
       "X",
       "X",
       "",
       ""
      ],
      [
       "Additional 5% discount",
       "X",
       "",
       "",
       ""
      ],
      [
       "$25 bonus coupon",
       "",
       "",
       "X",
       ""
      ],
      [
       "$5 bonus coupon",
       "",
       "",
       "",
       "X"
      ]
     ],
     "fig": [
      "se-4-promo",
      "se-4-merge"
     ],
     "figAt": {
      "se-4-promo": 1,
      "se-4-merge": 3
     },
     "figH": {
      "se-4-promo": "Be the customer: what do you get?",
      "se-4-merge": "From 8 rules to 4"
     }
    },
    {
     "h": "Components of an SRS, with LibrarySys and the calculator",
     "pts": [
      "<b>Three core components (Lab 2)</b>: (1) <b>Introduction</b>: the purpose, the document scope, definitions and acronyms, to ensure everyone understands the context. (2) <b>Overall description</b>: user characteristics, operating environment, and general system constraints or assumptions. (3) <b>Specific requirements</b>: the core section, with detailed functional requirements, non-functional requirements, and interface rules. (The slide's words in part 1 are printed out of order: \"Purpose, Document, Definitions, Scoped Acronyms\" ‡.)",
      "<b>LibrarySys, part 1.</b> <b>Purpose</b>: to manage book borrowing, returns, and track inventory for the university library system. <b>Scope</b>: a secure web-based portal accessible by registered students and authenticated library staff members. <b>User characteristics</b>: students require an intuitive UI; librarians require a powerful admin dashboard for bulk actions. <b>Constraints</b>: the system must run on any modern web browser without requiring external plugins.",
      "<b>LibrarySys, part 2 (section 3).</b><pre>3.1 Functional\nREQ-01: a student may borrow a\n  maximum of 3 books at a time\nREQ-02: automatically email users\n  24 hours before a book is due\n3.2 Non-functional\nPERF-01: catalog search queries\n  resolve in under 500 ms\nSEC-01: only users with the\n  'Librarian' role can modify or\n  delete inventory records</pre>Each requirement has its own <b>ID</b>, so it can be traced and tested.",
      "<b>Calculator application (SRS deck).</b> <b>Introduction</b>: an application to ease numerical operations on digital devices. <b>Functional</b>: (1) addition and subtraction, (2) multiplication and division with precision and accuracy. <b>Non-functional</b>: rapid response, intuitive design, and fail-safe mechanisms. <b>System features</b>: a basic calculator module (essential operations) and a calculation history (a visual catalog of prior computations).",
      "<b>Lab deliverable</b>: write an SRS document for your group project. Identify <b>all key stakeholders, functional requirements and non-functional requirements</b>."
     ]
    },
    {
     "h": "Importance of the SRS, other components and the RTM",
     "pts": [
      "<b>Importance of the SRS</b>: (1) <b>communication tool</b>: a mediator, eliminating misunderstandings between clients and developers; (2) <b>development foundation</b>: a cornerstone for the system design and the development effort; (3) <b>validation and verification</b>: gives benchmarks to check the software against the user specifications after development.",
      "<b>More components</b>: <b>external interfaces</b> (user and system interaction interfaces), <b>system features</b> (breaks the software into modular components, one feature at a time), <b>data requirements</b> (data management protocols for integrity and usability of data).",
      "<b>Requirements Traceability Matrix (RTM)</b>: a table whose rows and columns record the lineage of each requirement, connecting <b>the origin of a requirement to its fulfillment in the final software product</b>.",
      "<b>What the RTM gives</b>: <b>requirement lineage</b> (traces each requirement from inception through the development life cycle to implementation), <b>accountability</b> (every requirement is accounted for), <b>traceability</b> (efficient tracking and management of requirements amidst changes and project evolution).",
      "<b>A small RTM for LibrarySys</b> ‡ (our example):<pre>Req     Design    Code      Test\nREQ-01  LoanRule  borrow()  T1\nREQ-02  Mailer    remind()  T2\nPERF-01 Index     search()  T3</pre>An empty cell shows at once a requirement nobody designed, coded or tested.",
      "<b>Appendices</b>: extra information that supports the main document. <b>Glossary</b> (defines technical terms), <b>references</b> (authoritative sources), <b>supporting documents</b> (additional resources and background material).",
      "<b>Conclusion of the deck</b>: the SRS is a dynamic blueprint that gives <b>clarity</b> (clear communication and mutual understanding), <b>guidance</b> (a roadmap for systematic development and quality assurance) and <b>quality</b> (precise requirements enhance software quality)."
     ],
     "fig": [
      "se-4-rtm"
     ],
     "figAt": {
      "se-4-rtm": 4
     },
     "figH": {
      "se-4-rtm": "The matrix shows the missing work"
     }
    },
    {
     "h": "The SRS template, section by section",
     "pts": [
      "The template says: write <b>what</b> the system must do so that designers can ultimately build it. <b>\"Do not use this document for design!\"</b> It opens with a revision history (date, description, author, comments) and a document approval table (signature, printed name, title, date).",
      "<b>Section 1, Introduction</b>: purpose and intended audience; scope (name the product, what it will and will not do, its benefits, objectives and goals); definitions; references; overview (what the rest contains and how it is organized).",
      "<b>Section 2, Overall Description</b>: background in plain English <b>for the customer</b>. <b>Section 3, Specific Requirements</b>: the largest and most important section, written <b>for the developers</b>.",
      "<b>General constraints (2.4)</b> are anything that limits the developer's options: regulatory policies, hardware limitations, interface to other applications, parallel operation, audit functions, control functions, higher-order language requirements, signal handshake protocols, reliability requirements, criticality of the application, safety and security considerations.",
      "<b>Assumptions and dependencies (2.5)</b> are not design constraints: they are factors whose change would change the SRS. Example: we assume a specific operating system will be available; if it is not, the SRS must change.",
      "<b>Each requirement in section 3 should be eight things</b>: correct, traceable (both forward and backward), unambiguous, verifiable (testable), prioritized, complete, consistent, uniquely identifiable (numbered like 3.4.5.6).",
      "<b>For each functional requirement write</b>: introduction, inputs, processing, outputs, error handling. <b>Non-functional requirements</b> are stated in <b>measurable terms</b>, e.g. 95% of transactions processed in less than a second, downtime not more than 1 minute per day.",
      "<b>Software interfaces trap</b>: choosing SQL Server because you like it is a <b>design choice</b>; writing SQL Server because the customer requires it is a <b>requirement</b>.",
      "<b>Older slides (lab 4)</b> give a shorter outline: 1 introduction (purpose, scope, definitions and abbreviations, references); 2 overall description (product perspective, product functions, user characteristics, constraints, assumptions, <b>apportioning of requirements</b>); 3 specific requirements (user, hardware and software interfaces; functional requirements for each user class: the user, the owner, the administrator).",
      "<b>Smaller rules of the template</b>: customers care about section 2, developers about section 3. The scope is an executive-level summary, so do not list all the requirements there. <b>Site adaptation (2.1.2)</b>: what the customer must buy, install or change at the site before the software works. If a section does not apply, <b>do not delete it</b>: write for example \"The system has no hardware interface requirements\", so the reader knows it was not forgotten. Each analysis model in section 4 has an introduction and a description, and is traceable to the requirements."
     ],
     "table": [
      [
       "Section",
       "Contents"
      ],
      [
       "1. Introduction",
       "1.1 Purpose, 1.2 Scope, 1.3 Definitions, acronyms and abbreviations, 1.4 References, 1.5 Overview"
      ],
      [
       "2. The Overall Description",
       "2.1 Product perspective (operations, site adaptation), 2.2 Product functions, 2.3 User characteristics, 2.4 General constraints, 2.5 Assumptions and dependencies"
      ],
      [
       "3. Specific Requirements",
       "3.1 External interfaces (system, user, hardware, software, communications), 3.2 Functional, 3.3 Use cases, 3.4 Classes / objects, 3.5 Non-functional (performance, reliability, availability, security, maintainability, portability), 3.6 Inverse, 3.7 Logical database, 3.8 Design constraints (standards compliance)"
      ],
      [
       "4. Analysis Models",
       "4.1 Sequence diagrams, 4.2 Data flow diagrams, 4.3 State-transition diagrams"
      ],
      [
       "5. Supporting Information",
       "Appendix A: background research; Appendix B: data dictionary"
      ]
     ]
    }
   ],
   "cards": [
    [
     "What is DevOps?",
     "A culture which promotes collaboration between the Development and Operations Team to deploy code to production faster in an automated and repeatable way."
    ],
    [
     "The eight stages of the DevOps lifecycle, in order",
     "Plan, Code, Build, Test, Release, Deploy, Operate, Monitor, then back to Plan."
    ],
    [
     "DevOps tools on the slide: Code, Build, Test, Release",
     "Code: Confluence, Jira, Git. Build: sbt, Maven. Test: Selenium, JUnit. Release: Jenkins, Codeship."
    ],
    [
     "DevOps tools on the slide: Deploy, Operate, Monitor",
     "Deploy: DC/OS, Docker, AWS. Operate: Chef, Ansible, Kubernetes. Monitor: Nagios, Splunk, Datadog."
    ],
    [
     "DevOps vs Agile: agility and source of feedback",
     "DevOps: agility in both development and operations; feedback from self (monitoring tools). Agile: agility in only development; feedback from customers."
    ],
    [
     "DevOps vs Agile: key focus and scope of work",
     "DevOps: timeliness and quality have equal priority; agility and need for automation. Agile: timeliness is the main priority; agility only."
    ],
    [
     "Git vs GitHub",
     "Git: locally installed version control software that tracks every change in the code. GitHub: a cloud-based hosting service that manages Git repositories online."
    ],
    [
     "What is a requirement?",
     "A condition or capability needed by a user to solve a problem or achieve a specific objective."
    ],
    [
     "Stakeholder, and the three groups",
     "Anyone who has a direct or indirect interest in the software being built: end users, clients and sponsors, development team."
    ],
    [
     "Functional requirement",
     "Defines exactly what the system must do: features, calculations, data manipulation, business rules."
    ],
    [
     "Non-functional requirement",
     "Defines how the system behaves (quality attributes): performance, security, reliability, usability, scalability, maintainability, portability."
    ],
    [
     "What is an SRS?",
     "The official document that details all functional and non-functional requirements; an agreement and contract between the customers and the development team."
    ],
    [
     "The three important parts of the SRS (lecture slides)",
     "Functional requirements, non-functional requirements, goals of implementation."
    ],
    [
     "Goals of implementation",
     "Issues such as future revisions of the functionalities, new devices to be supported in the future, and reusability: not required immediately."
    ],
    [
     "Six properties of a good SRS",
     "Concise, structured, black-box view, conceptual integrity, response to undesired events, verifiable."
    ],
    [
     "Black-box view of an SRS",
     "It should only specify what the system should do and refrain from stating how to do it."
    ],
    [
     "Four problems without an SRS",
     "Not implemented according to customer needs; developers do not know what is required; maintenance engineers struggle to understand the functionality; users' manuals are hard to write."
    ],
    [
     "Decision tree: what are the edges and the leaves?",
     "Edges represent conditions; leaf nodes represent the actions to be performed."
    ],
    [
     "How many rules in a full decision table with n yes/no conditions?",
     "2 to the power n. Three conditions give 8 rules, before simplification."
    ],
    [
     "Three core components of an SRS (Lab 2)",
     "1. Introduction. 2. Overall description. 3. Specific requirements."
    ],
    [
     "What is the RTM?",
     "Requirements Traceability Matrix: follows each requirement from its origin to its fulfillment in the final product. It gives lineage, accountability and traceability."
    ],
    [
     "Eight qualities of each specific requirement (template)",
     "Correct, traceable, unambiguous, verifiable, prioritized, complete, consistent, uniquely identifiable."
    ]
   ],
   "qa": [
    [
     "A company follows this sales promotion policy: preferred customers who order more than 1000$ are entitled to a 5% discount, and an additional 5% discount if they used our charge card. Preferred customers who do not order more than 1000$ receive a 25$ bonus coupon. All other customers receive a 5$ bonus coupon. Represent the process using a decision tree and a decision table.",
     "Tree: first ask \"preferred customer?\". No: 5$ bonus coupon. Yes: ask \"order more than 1000$?\". No: 25$ bonus coupon. Yes: ask \"used our charge card?\". Yes: 5% and an additional 5% discount. No: 5% discount. The edges carry the conditions and the four leaves carry the actions. Full table: 3 yes/no conditions give 8 rules. YYY: 5% and additional 5%. YYN: 5%. YNY and YNN: 25$ coupon. NYY, NYN, NNY, NNN: 5$ coupon. Simplified table: rule 1 = Y, Y, Y: 5% and additional 5%; rule 2 = Y, Y, N: 5%; rule 3 = Y, N, dash: 25$ coupon; rule 4 = N, dash, dash: 5$ coupon.",
     "Lecture question"
    ],
    [
     "Draw the DevOps lifecycle in words and give one tool for each stage that has tools on the slide.",
     "It is an infinity loop with eight stages. 1 Plan (no tool drawn), 2 Code (Git), 3 Build (Maven), 4 Test (Selenium), 5 Release (Jenkins), 6 Deploy (Docker), 7 Operate (Kubernetes), 8 Monitor (Nagios). Code, Build and Test form the left ring; Deploy, Operate and Monitor form the right ring; Plan and Release cross in the middle. Monitor feeds back to Plan, so the loop never ends."
    ],
    [
     "Compare DevOps and Agile in six points.",
     "1. Agility: both development and operations / only development. 2. Processes: CI, CD, CT / practices such as Agile Scrum and Agile Kanban. 3. Key focus: timeliness and quality have equal priority / timeliness is the main priority. 4. Release cycles: smaller with immediate feedback / smaller. 5. Source of feedback: self (monitoring tools) / customers. 6. Scope of work: agility and need for automation / agility only."
    ],
    [
     "What are the important parts of the SRS document? Explain each one.",
     "1. Functional requirements: what the system must do, each with its input and output (for example F1: search book, input an author's name, output the details and location of the author's books). 2. Non-functional requirements: characteristics which cannot be expressed as functions, such as maintainability, portability and usability. 3. Goals of implementation: issues for the future, such as revisions to the functionalities, new devices to be supported and reusability; the developers keep them in mind although they are not required immediately."
    ],
    [
     "List and explain the properties of a good SRS document.",
     "1. Concise: short, and at the same time unambiguous, consistent and complete. 2. Structured: easy to understand and modify. 3. Black-box view: states what the system should do, not how. 4. Conceptual integrity: so the reader can easily understand it. 5. Response to undesired events: it characterizes acceptable responses to them. 6. Verifiable: every requirement in it can be checked."
    ],
    [
     "What problems appear without an SRS document, and what problems appear with an unstructured one?",
     "Without an SRS: the system is not implemented according to customer needs; developers do not know exactly what is required; maintenance engineers find it very difficult to understand the functionality; users' manuals are very difficult to write properly. With an unstructured SRS: the document is very difficult to understand, very difficult to modify, does not show conceptual integrity, and might be ambiguous and inconsistent."
    ],
    [
     "Write the functional requirement \"withdraw cash from an ATM\" in the style of the slides.",
     "R1: withdraw cash. R1.1 select withdraw amount option. Input: \"withdraw amount\" option. Output: user prompted to enter the account type. R1.2 select account type. Input: user option. Output: prompt to enter amount. R1.3 get required amount. Input: amount to be withdrawn, an integer greater than 100 and less than 10,000 in multiples of 100. Output: the requested cash and a printed transaction statement."
    ],
    [
     "Who are the stakeholders of a ride-sharing app?",
     "Primary: riders (quick booking, accurate ETAs, safe transportation) and drivers (fair compensation, clear navigation routing, consistent ride requests). Secondary: regulators (compliance with local transport laws), payment gateways (secure transactions) and support admins (user disputes and platform safety)."
    ],
    [
     "Identify the stakeholders and write two functional and two non-functional requirements for a university clinic booking system (practice for the lab deliverable).",
     "Our model answer. End users: students, doctors, receptionists. Clients and sponsors: the university. Development team: engineers, designers, testers, managers. Functional: REQ-01 the system shall allow a student to book an available appointment; REQ-02 the system shall email the student 24 hours before the appointment. Non-functional: PERF-01 the list of free appointments must load within 2 seconds; SEC-01 only users with the 'Doctor' role can open a medical record. Each requirement has an ID and can be tested."
    ]
   ],
   "quiz": [
    {
     "q": "In the DevOps lifecycle drawing, which stage comes directly after Test?",
     "o": [
      [
       "Deploy",
       "Deploy comes one step later: the tested build must first be released, then it goes to production."
      ],
      [
       "Release",
       "Correct. The green Release band carries the work from Test (left ring) up to Deploy (right ring)."
      ],
      [
       "Monitor",
       "Monitor is the last stage; it watches the system after it is deployed and operated."
      ],
      [
       "Build",
       "Build comes before Test: you need a build in order to have something to test."
      ]
     ],
     "a": 1
    },
    {
     "q": "The word \"DevOps\" is a combination of which two words?",
     "o": [
      [
       "Development and optimization",
       "Development is right, but \"Ops\" is not optimization; the slide names operations."
      ],
      [
       "Device and operations",
       "\"Dev\" stands for development, the team that writes the code, not for a device."
      ],
      [
       "Development and operations",
       "Correct. The slide says exactly that: 'development' and 'operations'."
      ],
      [
       "Deployment and operations",
       "Deployment is one stage of the loop; the first half of the word is development."
      ]
     ],
     "a": 2
    },
    {
     "q": "Where does the feedback come from in DevOps, according to the comparison table?",
     "o": [
      [
       "From self, by monitoring tools",
       "Correct. In DevOps the running system is watched by monitoring tools, so the feedback is immediate."
      ],
      [
       "From the customers",
       "That is the Agile column: the feedback of Agile is from customers."
      ],
      [
       "From the regulators and payment gateways",
       "These are secondary stakeholders of the ride-sharing example, not a source in this table."
      ],
      [
       "From the SRS document reviewers",
       "The SRS is about requirements; the table does not mention reviewers as a feedback source."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement about the key focus area is right?",
     "o": [
      [
       "In Agile, quality is the only priority",
       "The table says timeliness is the main priority of Agile, not quality alone."
      ],
      [
       "In DevOps, timeliness is the main priority",
       "That is the Agile cell; DevOps gives quality the same weight as time."
      ],
      [
       "In both, automation replaces quality",
       "Automation is part of the scope of DevOps only, and it never replaces quality."
      ],
      [
       "In DevOps, timeliness and quality have equal priority",
       "Correct. This is the exact DevOps cell of the row \"Key focus area\"."
      ]
     ],
     "a": 3
    },
    {
     "q": "Git is a cloud-based hosting service that manages your repositories online.",
     "o": [
      [
       "True",
       "The sentence describes GitHub. Git itself is version control software installed on your own machine."
      ],
      [
       "False",
       "Correct. Git is the local tool; the cloud platform that hosts repositories is GitHub."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which one is a non-functional requirement?",
     "o": [
      [
       "Users can search the catalog using keywords",
       "Searching is something the system does, so it is functional (the \"what\")."
      ],
      [
       "The system shall process credit card payments",
       "Processing a payment is a function of the system, so this is functional."
      ],
      [
       "The search feature must handle 10,000 concurrent users",
       "Correct. It adds no new function; it states how well the search behaves under load (scalability)."
      ],
      [
       "Users can reset their passwords via email link",
       "It is in the security row, but resetting is an ability of the user, so it is functional."
      ]
     ],
     "a": 2
    },
    {
     "q": "\"The system must automatically calculate the total cart price including a 15% regional tax\" is",
     "o": [
      [
       "a functional requirement",
       "Correct. It describes a calculation the system performs, one of the details listed under functional requirements."
      ],
      [
       "a non-functional requirement",
       "The number 15% is part of the calculation, not a limit on speed, security or usability."
      ],
      [
       "a goal of implementation",
       "Goals of implementation are future issues not required immediately; this is required now."
      ],
      [
       "a design constraint",
       "A constraint limits how the developers build; this sentence states what the system computes."
      ]
     ],
     "a": 0
    },
    {
     "q": "The three important parts of the SRS document in the lecture slides are functional requirements, non-functional requirements and",
     "o": [
      [
       "the source code",
       "The code is written later from the design; an SRS never contains it."
      ],
      [
       "the test cases",
       "Test cases are derived from the SRS, but the slide does not list them as one of its parts."
      ],
      [
       "the users' manual",
       "The manual is a separate document that is written with the help of the SRS."
      ],
      [
       "the goals of implementation",
       "Correct. They hold future issues such as new devices to be supported and reusability."
      ]
     ],
     "a": 3
    },
    {
     "q": "An SRS says what the system should do and does not state how to do it. This property is called",
     "o": [
      [
       "verifiable",
       "Verifiable means that every documented requirement can be checked, which is a different property."
      ],
      [
       "black-box view",
       "Correct. The inside of the system stays closed: only the outside behaviour is specified."
      ],
      [
       "conceptual integrity",
       "Conceptual integrity makes the document easy to understand; it does not separate what from how."
      ],
      [
       "concise",
       "Concise means short while still unambiguous, consistent and complete."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which problem belongs to an UNSTRUCTURED specification, not to a missing SRS?",
     "o": [
      [
       "The users' manuals are difficult to write properly",
       "This is in the list of problems without an SRS document."
      ],
      [
       "Developers do not know what the customer requires",
       "This happens when there is no SRS at all, so it is in the other list."
      ],
      [
       "It is very difficult to modify the document",
       "Correct. A document that exists but has no structure is hard to understand and hard to modify."
      ],
      [
       "The system is not implemented according to customer needs",
       "This is the first problem of working without an SRS document."
      ]
     ],
     "a": 2
    },
    {
     "q": "In a decision tree, the edges represent",
     "o": [
      [
       "the conditions",
       "Correct. Each edge is one outcome of a condition; the leaves hold the actions."
      ],
      [
       "the actions to be performed",
       "The actions are in the leaf nodes, at the ends of the tree."
      ],
      [
       "the data stores",
       "Data stores belong to data flow diagrams, not to decision trees."
      ],
      [
       "the stakeholders",
       "Stakeholders are people with an interest in the system; they are not drawn in a decision tree."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the library membership (LMS) example, which action happens ONLY for a cancellation?",
     "o": [
      [
       "Generate bill",
       "The bill is generated for a new member and for a renewal, and not for a cancellation."
      ],
      [
       "Ask member's name and membership number",
       "This is marked for renewal and for cancellation, so it is not only for cancellation."
      ],
      [
       "Update expiry date",
       "The expiry date is updated only when the membership is renewed."
      ],
      [
       "Print cheque",
       "Correct. Only rule 4 (cancellation) has an x at \"Print cheque\", together with \"Delete record\"."
      ]
     ],
     "a": 3
    },
    {
     "q": "Sales promotion policy: a preferred customer orders for 700$ and uses the company's charge card. What does the customer get?",
     "o": [
      [
       "5% and an additional 5% discount",
       "Both discounts need an order above 1000$; the card matters only after that condition is met."
      ],
      [
       "25$ bonus coupon",
       "Correct. Preferred and not more than 1000$: rule 3, where the charge card is a dash."
      ],
      [
       "5$ bonus coupon",
       "The 5$ coupon is for customers who are not preferred, and this customer is preferred."
      ],
      [
       "5% discount",
       "The 5% needs an order of more than 1000$, and 700$ is less."
      ]
     ],
     "a": 1
    },
    {
     "q": "Sales promotion policy: a customer who is NOT preferred orders for 2500$ with the company's charge card. What does the customer get?",
     "o": [
      [
       "25$ bonus coupon",
       "That coupon is for preferred customers whose order is not more than 1000$."
      ],
      [
       "5% and an additional 5% discount",
       "The order and the card would give this only if the customer were preferred."
      ],
      [
       "5$ bonus coupon",
       "Correct. \"All other customers\": when Preferred is N, the order and the card do not matter (rule 4)."
      ],
      [
       "Nothing",
       "The policy leaves nobody out: all other customers receive a 5$ coupon."
      ]
     ],
     "a": 2
    },
    {
     "q": "How many rules has a full (not simplified) decision table with 4 yes/no conditions?",
     "o": [
      [
       "16",
       "Correct. Each condition doubles the number of columns: 2 to the power 4 = 16."
      ],
      [
       "8",
       "8 is the number for three conditions, as in the sales promotion question."
      ],
      [
       "4",
       "4 is the number of conditions, not the number of combinations of their answers."
      ],
      [
       "32",
       "32 = 2 to the power 5 would need five conditions."
      ]
     ],
     "a": 0
    },
    {
     "q": "The ATM requirement R1.3 accepts integer values greater than 100 and less than 10,000 in multiples of 100. Which amount is accepted?",
     "o": [
      [
       "100",
       "100 is a multiple of 100, but the value must be greater than 100."
      ],
      [
       "10,000",
       "The value must be less than 10,000, so 10,000 itself is refused."
      ],
      [
       "1,250",
       "1,250 is inside the range but it is not a multiple of 100."
      ],
      [
       "9,900",
       "Correct. It is less than 10,000, greater than 100 and a multiple of 100 (the largest accepted amount)."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is a Functional Requirement?",
     "o": [
      [
       "Specifies the tasks the program must complete",
       "Correct. Functional requirements \"define exactly what the system must do\" (L4), \"the services provided for the user\" (L5)."
      ],
      [
       "Specifies the tasks the program should not complete",
       "It is the reverse: a functional requirement says what the system does, not what it leaves out."
      ],
      [
       "Specifies the tasks the program must not work",
       "It is the reverse again: the requirement states work the program must do."
      ],
      [
       "All of the mentioned",
       "The other two statements contradict the definition, so it cannot be all."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term"
    }
   ]
  },
  {
   "n": 5,
   "title": "Requirements Definition and Software Specification",
   "notes": [
    {
     "h": "Requirements analysis and definition",
     "pts": [
      "This lecture comes from the <b>older slides</b> (Chapters 3 and 4). The newest slides teach the SRS in another way (Lecture 4). The finals from 2021/2022 to 2024/2025 asked this material: definitions as MCQ and true or false, and two essays (a conceptual model figure, the advantages of formal specification).",
      "<b>Definition 1: requirements analysis and definition</b> is the process of establishing <b>what services the system should provide</b> and the <b>constraints under which it must operate</b>.",
      "<b>In the first phase of any distinct software life cycles, the user defines his requirements, goals and constraints.</b> Meanwhile, the software staff must <b>fully understand all the user's definitions and terminologies</b>.",
      "<b>How:</b> through <b>repetitive sessions</b>. It is recommended to hold them <b>at the user's site</b>, separated by <b>exclusive meetings for the software staff</b> before and after the user's sessions.",
      "During the sessions the software engineers, under the supervision of the <b>system analyst</b>, must <b>differentiate between the user's goals and requirements</b>.",
      "<b>Definition 2: a requirement</b> is something that can be <b>tested</b>.",
      "<b>Definition 3: a goal</b> is a <b>more general characteristic</b> which the system should exhibit. Example: \"the system should be user friendly\".",
      "<b>Example ‡:</b> turn a goal into a requirement by making it testable. Goal: \"the program should be fast\". Requirement: \"a search shall show its result within 2 seconds\"."
     ],
     "fig": [
      "se-5-testable"
     ],
     "figAt": {
      "se-5-testable": 7
     },
     "figH": {
      "se-5-testable": "Goal or requirement? Try to test it"
     }
    },
    {
     "h": "The software requirements document: nine parts",
     "pts": [
      "<b>Definition 4: the software requirements document</b> is a <b>set of precisely stated properties or constraints, which a software system must satisfy</b>. It can be organized to include the nine parts of the table, in this order (a revision sheet essay).",
      "<b>Conceptual model:</b> it is best expressed <b>graphically</b>, in some notation such as <b>data-flow diagrams</b>.",
      "<b>Functional requirements:</b> depending on their nature, the notation might be <b>natural language, a semi-formal language, a formal language, or a mixture</b>.",
      "<b>Maintenance information:</b> functions and constraints which are <b>particularly subject to change</b> should be explicitly specified whenever possible.",
      "<b>Glossary:</b> principally helps the <b>non-technical user</b>, but it is also useful for development staff. <b>No assumptions</b> should be made about the experience or background of the reader.",
      "<b>Index:</b> there may be more than one kind: alphabetic, an index per chapter, an index of functions. Best prepared with <b>automatic aid</b>, so the document may be readily re-indexed after changes.",
      "<b>Order aid ‡:</b> what it is (1, 2, 3), what it must do and hold (4, 5, 6), help for later (7, 8, 9)."
     ],
     "table": [
      [
       "Part",
       "What it describes"
      ],
      [
       "1. Introduction",
       "The need for the system, its context, its functions briefly, and a rationale for the software system"
      ],
      [
       "2. Hardware",
       "Special hardware and its interfaces; for off-the-shelf hardware, the minimal and optimal configurations"
      ],
      [
       "3. The conceptual model",
       "A very high-level system view: the major services and their relationship with each other"
      ],
      [
       "4. Functional requirements",
       "The services provided for the user"
      ],
      [
       "5. Database requirements",
       "The logical organization of the data used by the system and its inter-relationships"
      ],
      [
       "6. Non-functional requirements",
       "The constraints under which the software must operate, related to the functional requirements"
      ],
      [
       "7. Maintenance information",
       "The fundamental assumptions of the system and the anticipated changes (hardware evolution, changing user needs)"
      ],
      [
       "8. Glossary",
       "Definitions of the technical terms used in the document"
      ],
      [
       "9. Index",
       "One or more indexes to find things in the document"
      ]
     ]
    },
    {
     "h": "The system model",
     "pts": [
      "Once an <b>initial analysis of the user's needs</b> has been carried out, the next step, which is the <b>first stage in requirement definition</b>, is to produce a <b>conceptual model</b> of the software system.",
      "<b>Trivial systems:</b> the model may exist <b>only in the mind</b> of the engineer, who understands the system, its functions, and the constraints on them.",
      "<b>Non-trivial systems:</b> a mental model is likely to be inadequate, because the system is inherently complex and mental models tend to be <b>incomplete</b> and contain <b>ambiguities and conflicts</b> (the slide prints \"mental needs\" ‡). So an <b>explicit, precisely defined system model</b> is needed at an <b>early stage</b>.",
      "<b>Salter</b> used <b>finite state machines</b> for system modeling. He considers a general system model to be a function of three elements: <b>control, function and data</b>.",
      "<b>Functions:</b> the <b>information transforms</b> in the system.<br><b>Data:</b> the <b>inputs and outputs</b> of functions.<br><b>Control:</b> the <b>mechanism that activates functions in the desired sequence</b>.",
      "<b>Example ‡ (ATM withdrawal):</b> functions: check PIN, update balance. Data: card number, amount, new balance. Control: check the PIN first, and only then allow the withdrawal."
     ],
     "fig": [
      "se-5-control"
     ],
     "figAt": {
      "se-5-control": 5
     },
     "figH": {
      "se-5-control": "Control decides which function works, and when"
     }
    },
    {
     "h": "Fig. 9: conceptual model of an office system",
     "pts": [
      "The office system provides <b>four services</b>: electronic mail, spreadsheet, document preparation, and information retrieval. (Drawing it was an essay in the final of 2021/2022.)",
      "<b>How to draw it:</b> the user is an <b>ellipse</b> at the top; each service and system is a <b>rectangle</b>; join them with the lines of the table. The lines in the slide have <b>no arrowheads</b>.",
      "<b>Count to check your drawing:</b> 1 ellipse, 6 rectangles, <b>10 lines</b> (4 from the user, 6 between rectangles).",
      "The two shared systems at the bottom are the <b>Communication System</b> and the <b>Database System</b>; they are not services the user joins directly.",
      "<b>The next step</b> in conceptual modeling is to take <b>each major user service</b> and establish a conceptual model for that service. Fig. 10 does this for electronic mail."
     ],
     "table": [
      [
       "From",
       "Joined to"
      ],
      [
       "User",
       "Electronic Mail; Document Preparation; Information Retrieval; Spreadsheet"
      ],
      [
       "Electronic Mail",
       "Communication System; Database System"
      ],
      [
       "Document Preparation",
       "Information Retrieval"
      ],
      [
       "Spreadsheet",
       "Information Retrieval"
      ],
      [
       "Communication System",
       "Database System"
      ],
      [
       "Information Retrieval",
       "Database System"
      ]
     ],
     "fig": [
      "se-5-office"
     ],
     "figAt": {
      "se-5-office": 2
     },
     "figH": {
      "se-5-office": "Draw the office system line by line"
     }
    },
    {
     "h": "Fig. 10: conceptual model of an electronic mail system",
     "pts": [
      "The mail system has <b>six services</b>: Send Mail, Read Mail, Forward Mail, File Mail, Acknowledge Mail, Delete Mail. (Drawing it was an essay in the final of 2022/2023.)",
      "<b>Why the links make sense ‡:</b> acknowledging and forwarding both end by sending a message, so they go to Send Mail; only Send Mail needs the Communication System; filing, reading and deleting work on stored mail, so they go to the Document Database.",
      "The slide writes \"Document database\" <b>twice</b>, only to keep the lines short. One box is also correct.",
      "In the slide, <b>Delete Mail has no line from the user</b>; it is joined only to the document database."
     ],
     "table": [
      [
       "From",
       "Joined to"
      ],
      [
       "User",
       "Send Mail; File Mail; Read Mail; Acknowledge Mail; Forward Mail"
      ],
      [
       "Send Mail",
       "Communication System"
      ],
      [
       "Acknowledge Mail",
       "Send Mail"
      ],
      [
       "Forward Mail",
       "Send Mail"
      ],
      [
       "File Mail",
       "Document Database"
      ],
      [
       "Read Mail",
       "Document Database"
      ],
      [
       "Delete Mail",
       "Document Database"
      ]
     ],
     "fig": [
      "se-5-mail"
     ],
     "figAt": {
      "se-5-mail": 3
     },
     "figH": {
      "se-5-mail": "Draw the mail system line by line"
     }
    },
    {
     "h": "Functional requirements in natural language",
     "pts": [
      "<b>Functional system requirements</b> are those <b>system services which are expected by the user</b>. Usually they take up most of the requirements document.",
      "Some system analysts call this part a <b>\"functional specification\"</b>. The slides avoid the term, because many computer scientists use it in a different way.",
      "The user is generally <b>uninterested in how</b> the services are implemented, so the engineer <b>avoids introducing implementation concepts</b> in this section.",
      "<b>Three ways to express them:</b> natural language, a formatted (structured) language, a formal specification language.<br>(1) <b>Natural language</b> is the most commonly used: the most expressive, and understood by both users and developers.<br>(2) <b>Structured languages</b> have rules, so software tools for checking <b>consistency and completeness</b> can be built.<br>(3) <b>Formal specification</b> is still a research problem, with very limited use in industry (as the slides say).",
      "<b>Natural language method:</b> set out the requirements as <b>numbered paragraphs</b>. The slides quote two from the Stoneman document: <b>4.A.5</b> (the database shall support the generation and control of <b>configuration objects</b>, and allow access to the objects in a version group by an <b>incomplete name</b>) and <b>4.C.1</b> (a <b>virtual interface</b> independent of any host machine shall be provided for APSE communication).",
      "<b>Two major problems of natural language:</b><br>(1) Functional requirements, non-functional requirements, and system goals are <b>not clearly distinguished</b>.<br>(2) Each paragraph may encompass <b>several individual requirements in a single statement</b>, which makes consistency and completeness checking very difficult.",
      "<b>Look at 4.A.5 again ‡:</b> it holds at least two requirements (control configuration objects; access by an incomplete name). That is problem 2."
     ],
     "fig": [
      "se-5-mixed"
     ],
     "figAt": {
      "se-5-mixed": 5
     },
     "figH": {
      "se-5-mixed": "One paragraph, how many requirements?"
     }
    },
    {
     "h": "Structured languages for requirements",
     "pts": [
      "Natural language is probably the only means of expressing <b>high-level</b> requirements, but a <b>more detailed</b> expression is best in a <b>more restricted and machine-processable notation</b>.",
      "<b>Four inadequacies of unstructured natural language paragraphs:</b><br>(1) They rely on the <b>shared linguistic experience</b> of writer and reader. The writer assumes that terms mean the same to the reader: dangerous, because natural language is inherently ambiguous and there is no standard computing terminology yet.<br>(2) They are <b>unable to express the functional architecture</b> of the system in a clear and concise way.<br>(3) They are <b>over-flexible</b>: related requirements can be expressed in completely different ways, so the reader must identify and partition them, with likely error and misunderstanding.<br>(4) They <b>do not partition requirements effectively</b>: the effect of a change can only be determined by examining <b>every</b> requirement rather than a group of related ones.",
      "<b>Functional architecture:</b> a description of the <b>activities performed by the system</b> and the <b>interacting entities</b> within it. It is a formalization of the conceptual model, so the notation must express abstractions in an <b>unambiguous</b> manner.",
      "<b>Three requirements languages:</b> PSL/PSA, SADT, RSL. Each is intended as general purpose, but was originally designed for a different type of application: see the table.",
      "<b>RSL and PSL/PSA</b> are used with software tools that <b>produce reports directly</b> from formally stated requirements. An <b>SADT</b> definition acts as <b>finished documentation</b>, so it needs no report generator."
     ],
     "table": [
      [
       "Language",
       "Originally designed for",
       "Report tool?"
      ],
      [
       "RSL",
       "Time-critical real-time systems",
       "Yes, produces reports"
      ],
      [
       "PSL/PSA",
       "Information processing systems",
       "Yes, produces reports"
      ],
      [
       "SADT",
       "Management information systems",
       "No, it is finished documentation"
      ]
     ]
    },
    {
     "h": "Database requirements: relational and binary models",
     "pts": [
      "Many large software systems require a <b>large database of information</b>. The system takes information from it and adds information to it as it executes. The database may <b>exist independently</b> of the software, or be <b>created for</b> the system. In either case we need a definition of its <b>logical form</b>.",
      "<b>Relational model:</b> the logical data structure is specified as a <b>set of tables</b>, with some tables having <b>common keys</b>. Relationships between data items can be defined <b>without considering the physical database organization</b>.",
      "<b>Its weak point:</b> it does not compromise data independence, but it does contain <b>implications of how the data is to be physically structured</b>. Example: it implies that the creation time and owner of a document are accessed <b>via the document number D#</b> rather than in their own right. The designer finds it hard to ignore such implications.",
      "<b>Example table ‡:</b> <code>DOCUMENT(D#, title, creation_time, owner)</code>. To find an owner you go through D#.",
      "<b>Binary relations</b> relate <b>two items at a time</b> ‡. They are used in RSL and in a number of database systems. Compared with a relational definition they are often <b>less intuitive, more difficult to formulate, and harder to read</b>, but <b>more general</b>. <b>Management</b> decides whether the generality compensates for the difficulties."
     ]
    },
    {
     "h": "Non-functional requirements",
     "pts": [
      "<b>Definition:</b> a <b>non-functional system requirement</b> is some <b>restriction or constraint placed on the system service</b>. (True in the exam, word for word.)",
      "<b>Three examples on the slide:</b> constraints on system <b>response times</b>, limitations on the <b>amount of store</b> to be occupied by the software, and restrictions on the <b>representation of system data</b>.",
      "Both kinds are liable to change, but non-functional requirements are <b>particularly affected by changes in hardware technology</b>.",
      "<b>Why:</b> (1) a large system may take several years to develop, so the hardware at the end is likely <b>more powerful</b> than when the project was conceived; (2) the hardware evolves during the lifetime of the software, so these requirements are modified <b>while the software is in use</b>.",
      "<b>Tell them apart ‡:</b> \"the system lets a student print the timetable\" is functional (a service). \"The timetable shall appear within 3 seconds\" is non-functional (a constraint on that service)."
     ]
    },
    {
     "h": "Software specification against requirement definition",
     "pts": [
      "During the <b>design stage</b>, the requirement definition is analyzed and software components are designed to provide the users' services. <b>Software specification is part of this design process, where the design is expressed in a high-level abstract way.</b> (Exam trap: \"low-level\" is false.)",
      "<b>The software specification is made up of abstract definitions of software components, not user services.</b> (Exam trap: the paper drops the word \"not\".)",
      "<b>Large systems split the design activity into three stages</b> (a small system may go directly to a detailed component design):<br>(1) <b>Associate abstract software components with the services</b> in the requirements definition, and construct <b>precise specifications</b> for them.<br>(2) Construct a <b>high-level design</b> showing how these components are <b>related to each other</b>.<br>(3) Formulate a <b>detailed design for each abstract component</b>, in terms of simpler abstractions which may be readily translated to <b>executable code</b>.",
      "Specification is the <b>first</b> of these stages.",
      "<b>What against how:</b> the specification phase sets out <b>what</b> the software should do; a design defines <b>how</b> the function should be provided.",
      "<b>When are the two documents equivalent?</b> When there is a <b>one-to-one relationship</b> between components and user services. In general a service needs the interaction of <b>several components</b>, so the two are quite distinct.",
      "The activities of specification and design are so closely connected that it is <b>impossible to separate them</b>. So a specification is seen as an <b>abstract representation of a design</b>."
     ],
     "table": [
      [
       "",
       "Requirement definition",
       "Software specification"
      ],
      [
       "Written for",
       "The user",
       "The software designer"
      ],
      [
       "Contains",
       "The services the software must provide for the user",
       "Abstract definitions of software components"
      ],
      [
       "Language",
       "Terms understandable to the user",
       "Precise, high-level abstract way"
      ],
      [
       "Position",
       "Before design",
       "The first stage of the design process"
      ]
     ],
     "fig": [
      "se-5-stages"
     ],
     "figAt": {
      "se-5-stages": 3
     },
     "figH": {
      "se-5-stages": "From one user service to the three design stages"
     }
    },
    {
     "h": "Formal software specification",
     "pts": [
      "<b>Definition:</b> formal software specification implies that the <b>specification is expressed in a notation which is mathematically sound</b>.",
      "This means that both the <b>syntax</b> and the <b>semantics</b> of the specification language are formally designed, so the meaning of a specification can be determined <b>by reference to the language definition</b>.",
      "<b>Syntax</b> can be described with a restricted notation (such as BNF ‡; the slide sentence is cut). The <b>semantics</b>, the meaning of the language constructs, is <b>much more difficult</b>.",
      "<b>Three approaches to the semantics problem:</b> (a) the <b>operational</b> approach, (b) the <b>denotational</b> approach (the slide prints \"denotations\" ‡), (c) the <b>axiomatic</b> approach.",
      "<b>In one line each ‡:</b> operational: the meaning is the steps an abstract machine takes; denotational: the meaning is a mathematical function; axiomatic: the meaning is logical rules about what is true before and after.",
      "<b>Three advantages</b> (essay in the final of 2021/2022):<br>(1) Given a formal specification and a definition of the programming language semantics, it may be possible to <b>prove that a program meets its specification</b>.<br>(2) Formal specifications can be <b>studied mathematically</b>, so questions such as the <b>equivalence of specifications</b> can be answered.<br>(3) They are <b>processable by computers</b>: software tools may assist designers in the <b>development, understanding and debugging</b> of specifications. (The slide prints \"prosecutable\" ‡.)",
      "<b>The fundamental problem:</b> for <b>large systems</b>, formal specifications are often <b>very difficult to construct and to understand</b>."
     ],
     "fig": [
      "se-5-formal"
     ],
     "figAt": {
      "se-5-formal": 5
     },
     "figH": {
      "se-5-formal": "The three advantages at work"
     }
    },
    {
     "h": "Interface and operational specifications",
     "pts": [
      "<b>Interface specification</b> involves specifying <b>input and output constraints, which define the function of the software component</b>.",
      "It is also called <b>input/output specification</b>, and sometimes <b>pre/post-condition specification</b>.",
      "<b>Operational specification</b> defines the <b>input/output transformation explicitly</b>. In an interface specification this transformation is <b>not described</b>.",
      "<b>Compared with an implementation language:</b> a specification language should be <b>designed for clarity of expression</b> (the slide prints \"redesign\" ‡), and <b>no account</b> should be taken of implementation considerations.",
      "<b>It may still be executable</b>, which helps <b>testing and prototyping</b>. But executable specification languages make <b>very heavy demands on a run-time system</b> and might run <b>several times slower</b> than equivalent programs.",
      "<b>Main role:</b> to define <b>what the program should do</b>, rather than to carry out the actual operations. The slides expect that today's specification languages will be tomorrow's programming languages, if hardware can support them.",
      "<b>Applicative language</b> (printed \"appreciative\" ‡): a language with <b>recursive function control mechanisms only, and conditional expressions</b>. Such specifications are often <b>shorter and more readily understood</b> than programs in a language like Pascal.",
      "<b>The code shows both kinds for one function (factorial) ‡.</b> The interface one gives only conditions; the operational one gives the transformation. Trace: <code>fact(3) = 3 * 2 * 1 * 1 = 6</code>."
     ],
     "code": "INTERFACE (pre/post-condition)\n  fact(n) returns r\n  pre:  n >= 0\n  post: r = product of 1..n (r = 1 if n = 0)\n\nOPERATIONAL (applicative)\n  fact(n) = if n = 0 then 1\n            else n * fact(n - 1)",
     "fig": [
      "se-5-prepost"
     ],
     "figAt": {
      "se-5-prepost": 7
     },
     "figH": {
      "se-5-prepost": "One function, two kinds of specification"
     }
    },
    {
     "h": "Specifications of data abstractions",
     "pts": [
      "<b>For specifications to be complete, it is important to define the meaning of the data type by specifying the behavior of the type operations.</b> (Revision sheet: true.)",
      "<b>Abstract data type:</b> a data type represented as a <b>set of operations and values</b>.",
      "<b>Benefits:</b> abstract data types allow <b>structured specifications</b> to be constructed, and seem to lead to an implementation methodology which results in <b>readily maintainable software</b>.",
      "<b>Two approaches</b> for the specification of abstract data types: (i) specify the behavior of the operations using an <b>abstract model</b>; (ii) <b>algebraic</b> approaches.",
      "<b>The algebraic specification has two parts:</b><br>(i) An <b>interface part</b>, which names the allowed operations and specifies the types of their parameters.<br>(ii) An <b>axioms part</b>, which defines the behavior of these operations.",
      "<b>The code is an algebraic specification of a stack ‡.</b> Using the axioms: <code>top(pop(push(push(new,5),8)))</code>. The third axiom removes 8 and leaves <code>top(push(new,5))</code>, and the fourth gives <b>5</b>. No array or pointer was needed to know the meaning.",
      "<b>With an abstract model ‡:</b> the same stack is described as a sequence: push adds an item at the end, pop removes the last item, top returns the last item."
     ],
     "code": "INTERFACE PART\n  new:     -> Stack\n  push:    Stack, Item -> Stack\n  pop:     Stack -> Stack\n  top:     Stack -> Item\n  isEmpty: Stack -> Boolean\n\nAXIOMS PART\n  isEmpty(new) = true\n  isEmpty(push(s, x)) = false\n  pop(push(s, x)) = s\n  top(push(s, x)) = x",
     "fig": [
      "se-5-axioms"
     ],
     "figAt": {
      "se-5-axioms": 5
     },
     "figH": {
      "se-5-axioms": "Find the answer with the axioms only"
     }
    }
   ],
   "cards": [
    [
     "Requirements analysis and definition",
     "The process of establishing what services the system should provide and the constraints under which it must operate."
    ],
    [
     "What does the user define in the first phase?",
     "His requirements, goals and constraints."
    ],
    [
     "Requirement vs goal",
     "A requirement is something that can be tested. A goal is a more general characteristic which the system should exhibit, e.g. user friendly."
    ],
    [
     "Software requirements document (definition)",
     "A set of precisely stated properties or constraints, which a software system must satisfy."
    ],
    [
     "Nine parts of the requirements document",
     "Introduction, hardware, the conceptual model, functional requirements, database requirements, non-functional requirements, maintenance information, glossary, index."
    ],
    [
     "Conceptual model",
     "A very high-level system view showing the major services provided by the software and their relationship with each other. Best expressed graphically, e.g. with data-flow diagrams."
    ],
    [
     "Salter: three elements of a system model",
     "Control (activates functions in the desired sequence), function (information transforms), data (inputs and outputs of functions)."
    ],
    [
     "Four services of the office system (Fig. 9)",
     "Electronic mail, spreadsheet, document preparation, information retrieval."
    ],
    [
     "Six services of the mail system (Fig. 10)",
     "Send, read, forward, file, acknowledge and delete mail."
    ],
    [
     "Functional requirements",
     "System services which are expected by the user of the system."
    ],
    [
     "Two major problems of natural language requirements",
     "1) Functional requirements, non-functional requirements and goals are not clearly distinguished. 2) A paragraph may hold several requirements in a single statement, so consistency and completeness are hard to check."
    ],
    [
     "Four inadequacies of unstructured paragraphs",
     "Rely on shared linguistic experience; cannot express the functional architecture clearly; over-flexible; do not partition requirements effectively."
    ],
    [
     "RSL, PSL/PSA, SADT: designed for?",
     "RSL: time-critical real-time systems. PSL/PSA: information processing systems. SADT: management information systems."
    ],
    [
     "Relational model of data",
     "The logical data structure is a set of tables, some with common keys, defined without considering the physical database organization."
    ],
    [
     "Non-functional requirement",
     "A restriction or constraint placed on the system service, e.g. response time, amount of store, representation of data."
    ],
    [
     "Software specification",
     "Part of the design process where the design is expressed in a high-level abstract way; made up of abstract definitions of software components, not user services."
    ],
    [
     "Specification vs design in one word",
     "Specification: what the software should do. Design: how the function should be provided."
    ],
    [
     "Formal software specification",
     "The specification is expressed in a notation which is mathematically sound: both syntax and semantics are formally designed."
    ],
    [
     "Three approaches to semantics",
     "Operational, denotational, axiomatic."
    ],
    [
     "Interface specification",
     "Specifies input and output constraints which define the function of the software component. Also called input/output or pre/post-condition specification."
    ],
    [
     "Operational specification",
     "Defines the input/output transformation explicitly."
    ],
    [
     "Two parts of an algebraic specification",
     "Interface part: names the allowed operations and the types of their parameters. Axioms part: defines the behavior of these operations."
    ]
   ],
   "qa": [
    [
     "What is the software requirements document? List and explain its parts.",
     "It is a set of precisely stated properties or constraints, which a software system must satisfy. It can be organized to include: 1) Introduction: the need for the system, its context and functions, and a rationale. 2) Hardware: special hardware and its interfaces, or the minimal and optimal configurations. 3) The conceptual model: a very high-level view of the major services and their relationships. 4) Functional requirements: the services provided for the user. 5) Database requirements: the logical organization of the data and its inter-relationships. 6) Non-functional requirements: the constraints under which the software must operate. 7) Maintenance information: fundamental assumptions and anticipated changes. 8) Glossary: definitions of the technical terms. 9) Index: one or more indexes.",
     "Revision sheet"
    ],
    [
     "Illustrate a conceptual model of an electronic mail system.",
     "A conceptual model is a very high-level system view showing the major services and their relationship. Draw the User as an ellipse at the top and six rectangles: Send Mail, Read Mail, Forward Mail, File Mail, Acknowledge Mail, Delete Mail. Join the User to Send, File, Read, Acknowledge and Forward. Join Send Mail to the Communication System. Join Acknowledge Mail and Forward Mail to Send Mail. Join File Mail, Read Mail and Delete Mail to the Document Database.",
     "Revision sheet"
    ],
    [
     "Illustrate a conceptual model of an office system.",
     "Draw the User as an ellipse at the top. Join it to four services drawn as rectangles: Electronic Mail, Document Preparation, Information Retrieval, Spreadsheet. Join Electronic Mail to the Communication System and to the Database System. Join Document Preparation and Spreadsheet to Information Retrieval. Join the Communication System and Information Retrieval to the Database System at the bottom. That is 10 lines in all.",
     "Revision sheet"
    ],
    [
     "What are the advantages of using formal specifications of software components?",
     "1) Given a formal specification and a definition of the programming language semantics, it may be possible to prove that a program meets its specification. 2) Formal specifications can be studied mathematically, so that questions concerning, for example, the equivalence of specifications can be answered. 3) Formal specifications are processable by computers; software tools may be constructed to assist designers in the development, understanding and debugging of specifications. (Their fundamental problem: for large systems they are often very difficult to construct and to understand.)",
     "Revision sheet"
    ],
    [
     "What is an interface specification? How does it differ from an operational specification?",
     "Interface specification involves specifying input and output constraints, which define the function of the software component. It is called input/output specification and sometimes pre/post-condition specification. An operational specification defines the input/output transformation explicitly, while an interface specification does not describe this transformation.",
     "Revision sheet"
    ],
    [
     "What is requirements analysis? Differentiate between a requirement and a goal.",
     "Requirements analysis and definition is the process of establishing what services the system should provide and the constraints under which it must operate. A requirement is something that can be tested, e.g. the result shall appear within 2 seconds. A goal is a more general characteristic which the system should exhibit, e.g. the system should be user friendly.",
     "Revision sheet"
    ],
    [
     "Explain the inadequacies of unstructured natural language for precise requirement definitions.",
     "1) They rely on the shared linguistic experience of those who write and read the definition, which is dangerous because natural language is ambiguous and there is no standard computing terminology. 2) They are unable to express the functional architecture of the system in a clear and concise way. 3) They are over-flexible: related requirements can be expressed in completely different ways, so the reader must identify and partition them, with likely error and misunderstanding. 4) They do not partition requirements effectively, so the effect of a change can only be determined by examining every requirement."
    ],
    [
     "Compare the software specification with the requirement definition.",
     "The requirement definition sets out the services the software must provide; it is a user-oriented document written in terms the user understands. The software specification is intended for the software designer; it is made up of abstract definitions of software components, not user services, and it is the first stage of the design process. When there is a one-to-one relationship between components and services the two may be equivalent; in general a service needs several interacting components, so they are quite distinct."
    ],
    [
     "How is a data abstraction specified? Explain the two parts of an algebraic specification with an example.",
     "An abstract data type is a set of operations and values. Its meaning is defined by specifying the behavior of the type operations, using either an abstract model or an algebraic approach. An algebraic specification has an interface part, which names the allowed operations and the types of their parameters, and an axioms part, which defines the behavior of these operations. Example, a stack: interface: push takes a Stack and an Item and gives a Stack. Axioms: pop(push(s, x)) = s and top(push(s, x)) = x."
    ]
   ],
   "quiz": [
    {
     "q": "S/W staff must fully understand",
     "o": [
      [
       "all the user's definitions and terminologies",
       "Correct. The slide says the software staff must fully understand all the user's definitions and terminologies."
      ],
      [
       "some of the user's definitions and terminologies",
       "The word \"some\" is wrong: a term that is not understood becomes a wrong requirement."
      ],
      [
       "only the users' definitions",
       "The terminologies are missing; the slide names both."
      ],
      [
       "only terminologies",
       "The definitions are missing; the slide names both."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Formal software specification implies that",
     "o": [
      [
       "the specification is expressed in a notation, which is mathematically sound",
       "Correct. This is the slide definition; syntax and semantics are both formally designed."
      ],
      [
       "the specification can't be expressed in a notation, which is mathematically sound",
       "The \"can't\" reverses the definition; a sound notation is exactly what formal means."
      ],
      [
       "the specification is expressed in a notation, which isn't mathematically sound",
       "A notation that is not sound could not be used to prove anything about a program."
      ],
      [
       "the specification can't be expressed",
       "If it could not be expressed there would be no specification at all."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Interface specification involves specifying",
     "o": [
      [
       "input constraints only, which define the function of the S/W component",
       "Output constraints are missing; the pre-condition alone does not say what the result is."
      ],
      [
       "output constraints only, which define the function of the S/W component",
       "Input constraints are missing; the slide names both input and output."
      ],
      [
       "input and output constraints, which don't define the function of the S/W component",
       "The added \"don't\" is wrong: the constraints do define the function."
      ],
      [
       "input and output constraints, which define the function of the S/W component",
       "Correct. Both constraints together define the function: pre-condition and post-condition."
      ]
     ],
     "a": 3,
     "src": "Revision sheet"
    },
    {
     "q": "For specifications to be complete, it is important to define the meaning of the data type by specifying the behavior of the type operations.",
     "o": [
      [
       "True",
       "Correct. It is the slide sentence that opens the specifications of data abstractions."
      ],
      [
       "False",
       "The sentence is unchanged: the meaning of a type comes from the behavior of its operations."
      ]
     ],
     "a": 0,
     "src": "Revision sheet"
    },
    {
     "q": "Which of these is a requirement and not only a goal, by the definitions of the slides?",
     "o": [
      [
       "The system should be user friendly",
       "This is the slide example of a goal: a general characteristic."
      ],
      [
       "The system should be fast enough for everybody",
       "Nobody can test \"fast enough for everybody\"; it is a general wish."
      ],
      [
       "The system shall show the bill within 3 seconds",
       "Correct. It can be tested with a clock, and a requirement is something that can be tested."
      ],
      [
       "The system should look modern",
       "\"Modern\" has no test, so it stays a general characteristic."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which part of the requirements document presents the need for the system and a rationale for it?",
     "o": [
      [
       "Glossary",
       "The glossary defines the technical terms used in the document."
      ],
      [
       "Introduction",
       "Correct. It describes the need, the context, the functions briefly, and the rationale."
      ],
      [
       "Maintenance information",
       "It describes fundamental assumptions and anticipated changes."
      ],
      [
       "Hardware",
       "It describes special hardware and interfaces, or the minimal and optimal configurations."
      ]
     ],
     "a": 1
    },
    {
     "q": "Where should \"the users may move to mobile phones within two years\" be written in the requirements document?",
     "o": [
      [
       "Index",
       "An index only helps to find things in the document."
      ],
      [
       "Database requirements",
       "They describe the logical organization of the data."
      ],
      [
       "Conceptual model",
       "It shows the major services and their relationships today."
      ],
      [
       "Maintenance information",
       "Correct. This part describes anticipated changes, such as changing user needs."
      ]
     ],
     "a": 3
    },
    {
     "q": "In Salter's view of a system model, control is",
     "o": [
      [
       "the mechanism that activates functions in the desired sequence",
       "Correct. Control decides which function runs and when."
      ],
      [
       "the inputs and outputs of functions",
       "This is the definition of data in the same model."
      ],
      [
       "the information transforms in the system",
       "This is the definition of functions in the same model."
      ],
      [
       "the manager who approves the document",
       "The model is about the software system, not about people."
      ]
     ],
     "a": 0
    },
    {
     "q": "In Fig. 9 (office system), which box is joined to both the Communication System and the Database System, and also to the user?",
     "o": [
      [
       "Spreadsheet",
       "Spreadsheet is joined to the user and to Information Retrieval only."
      ],
      [
       "Document Preparation",
       "Document Preparation is joined to the user and to Information Retrieval only."
      ],
      [
       "Electronic Mail",
       "Correct. It has a line from the user and two lines down to the two systems."
      ],
      [
       "Information Retrieval",
       "It is joined to the Database System, but not to the Communication System."
      ]
     ],
     "a": 2
    },
    {
     "q": "In Fig. 10 (mail system), Acknowledge Mail and Forward Mail are both joined to the user and to",
     "o": [
      [
       "the Document Database",
       "File, Read and Delete Mail are joined to the document database."
      ],
      [
       "Send Mail",
       "Correct. Both end by sending a message, so their lines go to Send Mail."
      ],
      [
       "the Communication System",
       "Only Send Mail is joined to the communication system directly."
      ],
      [
       "Delete Mail",
       "Delete Mail has one line only, to the document database."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which requirements language was originally designed for time-critical real-time systems?",
     "o": [
      [
       "RSL",
       "Correct. RSL is designed for specifying time-critical real-time systems."
      ],
      [
       "PSL/PSA",
       "PSL/PSA was designed for information processing systems."
      ],
      [
       "SADT",
       "SADT was designed for management information systems."
      ],
      [
       "Pascal",
       "Pascal is a programming language; the slides use it only for comparison."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which statement is a functional requirement?",
     "o": [
      [
       "The program shall use at most 200 MB of storage",
       "A limit on the amount of store is a non-functional example on the slide."
      ],
      [
       "The reply shall appear in less than 1 second",
       "A response time constraint is non-functional."
      ],
      [
       "The librarian can search for a book by its title",
       "Correct. It is a service expected by the user of the system."
      ],
      [
       "Dates shall be stored in the form YYYY-MM-DD",
       "A restriction on the representation of system data is non-functional."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which statement about the software specification is right?",
     "o": [
      [
       "It is written mainly for the user in his own terms",
       "That describes the requirement definition, the user-oriented document."
      ],
      [
       "It says how each function is coded",
       "How the function is provided is the job of design, and code comes later still."
      ],
      [
       "It comes after the detailed design",
       "Specification of the components is the first of the three design stages."
      ],
      [
       "It sets out what the software should do",
       "Correct. Specification says what; design says how."
      ]
     ],
     "a": 3
    },
    {
     "q": "Using the axioms pop(push(s, x)) = s and top(push(s, x)) = x, what is top(push(pop(push(push(new, 2), 7)), 9))?",
     "o": [
      [
       "7",
       "7 was removed by pop, so it is no longer in the stack."
      ],
      [
       "9",
       "Correct. pop removes 7, then 9 is pushed, and top returns the last pushed item."
      ],
      [
       "2",
       "2 is still in the stack, but it lies under 9."
      ],
      [
       "new",
       "top returns an item; \"new\" is the empty stack, not an item."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is one of the two major problems of natural language in requirements definition?",
     "o": [
      [
       "One paragraph may hold several individual requirements",
       "Correct. This makes consistency and completeness checking very difficult."
      ],
      [
       "Users cannot read it",
       "It is the most common way because both users and developers understand it."
      ],
      [
       "It needs a report generator",
       "Report generators belong to tools such as RSL and PSL/PSA."
      ],
      [
       "It is not expressive",
       "The slide says it is the most expressive way."
      ]
     ],
     "a": 0
    },
    {
     "q": "A non-functional system requirement is some restriction or constraint placed on the system service.",
     "o": [
      [
       "True",
       "Correct. True. It is the definition on the slide word for word; examples are response time, storage limits and the representation of data (L5, Non-functional Requirement Definition)."
      ],
      [
       "False",
       "False is wrong because the sentence is the definition itself. The services are the functional part; the constraints on them are the non-functional part."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "The software specification is made up of abstract definitions of S/W components, user services.",
     "o": [
      [
       "True",
       "True is wrong because the paper dropped the word \"not\". The specification is written for the designer, the requirement definition for the user."
      ],
      [
       "False",
       "Correct. False. The slide says it is made up of abstract definitions of S/W components, NOT user services (L5). User services are in the requirement definition."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Interface specification involves specifying input and output constraints, which define the function of the S/W component.",
     "o": [
      [
       "True",
       "Correct. True. It is the slide definition; it is also called input/output or pre/post-condition specification (L5, Interface Specifications)."
      ],
      [
       "False",
       "False is wrong because both input and output constraints are named, as in the slide."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2023/24 Spring term, Exam 2023/24 First term"
    },
    {
     "q": "The S/W specification is made up of abstract definitions of S/W components, user services.",
     "o": [
      [
       "True",
       "True is wrong because the paper dropped the word \"not\". The specification is written for the designer, the requirement definition for the user."
      ],
      [
       "False",
       "Correct. False. The slide says it is made up of abstract definitions of S/W components, NOT user services (L5). User services are in the requirement definition."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term"
    },
    {
     "q": "The process of establishing what services the system should provide and the constraints under which it must operate",
     "o": [
      [
       "Requirements analysis and definition",
       "Correct. This is Definition 1 of the chapter: it \"is called requirements analysis and definition\" (L5)."
      ],
      [
       "Design process",
       "Design decides HOW the services will be provided, after they are known."
      ],
      [
       "Support process",
       "Support repairs defects and adds improvements after the software is in use."
      ],
      [
       "Test process",
       "Testing looks for errors in a program that was already built."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "In the first phase of any distinct S/W life cycles, the user",
     "o": [
      [
       "Defines only his requirements",
       "The word \"only\" makes it wrong: goals and constraints are defined in the same phase."
      ],
      [
       "Defines his requirements, goals and constraints",
       "Correct. The slide says: \"In the first phase of any distinct S/W life cycles, the user defines his requirements, goals and constraints\" (L5)."
      ],
      [
       "Only goals and constraints",
       "The requirements are missing, and they are the first thing the slide names."
      ],
      [
       "Only constraints",
       "Requirements and goals are missing; constraints are one of three things."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23"
    },
    {
     "q": "Software specification is part of this design process where the design is expressed in a low-level abstract way.",
     "o": [
      [
       "True",
       "True is wrong because low-level detail comes later, in the detailed design of each component."
      ],
      [
       "False",
       "Correct. False. The slide says \"in a HIGH-level abstract way\" (L5, Introduction of Software Specifications)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "A requirement is something that can be",
     "o": [
      [
       "Tested",
       "Correct. Definition 2 on the slide: \"A requirement is something that can be tested\" (L5). A goal, such as \"user friendly\", is more general."
      ],
      [
       "Analyzed",
       "We do analyse requirements, but the definition on the slide uses the word tested."
      ],
      [
       "Validated",
       "Requirements are validated with users and designers, but the definition itself says tested."
      ],
      [
       "Processed",
       "Processing is what a program does to data, not to a requirement."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 6,
   "title": "Software Design and Data Flow Diagrams",
   "notes": [
    {
     "h": "Software design: from \"what\" to \"how\", and the four design levels",
     "pts": [
      "<b>Software design</b> is a process to transform <b>user requirements</b> into some suitable form, which helps the programmer in software <b>coding and implementation</b>.",
      "The design process converts the <b>\"what\"</b> of the requirements to the <b>\"how\"</b> of the design.",
      "It also converts the terminology from the <b>problem space</b> of the requirements to the <b>solution space</b> of the implementation. Example: in the problem space we talk about a real world object like a <b>person</b>; in the solution space we talk about a <b>C class called person</b>. (The slide writes \"C class\"; classes exist in C++, not in C ‡.)",
      "<b>Software design has four levels</b> (table above): data design, architectural design, high-level design, detailed design. Each level has more detail than the one before it.",
      "<b>How to tell them apart in an MCQ:</b> data structures = data design; structural units (classes) and many interacting components = architectural; sub-systems and modules = high-level; logical structure of one module and its interfaces = detailed."
     ],
     "table": [
      [
       "Level",
       "What it does"
      ],
      [
       "1. Data design",
       "Produces the data structures"
      ],
      [
       "2. Architectural design",
       "Identifies the software as a system with many components interacting with each other; produces the structural units (classes)"
      ],
      [
       "3. High-level design",
       "Breaks the architectural design into a less-abstracted view of sub-systems and modules, and describes their interaction with each other"
      ],
      [
       "4. Detailed design",
       "Defines the logical structure of each module and their interfaces to communicate with other modules"
      ]
     ]
    },
    {
     "h": "Modularization; refinement and modularity",
     "pts": [
      "<b>Modularization</b> is a technique to divide a software system into multiple <b>discrete and independent modules</b>.",
      "Modular design follows the rules of the <b>\"divide and conquer\"</b> problem-solving strategy.",
      "<b>Advantages of modularization</b> (five): (1) smaller components are easier to maintain; (2) the program can be divided based on functional aspects; (3) components with high cohesion can be re-used again; (4) concurrent execution can be made possible (example: the spell check of MS Word runs while you type); (5) desired from the security aspect.",
      "<b>Older slides, design concepts:</b> two approaches to design are known as <b>refinement</b> and <b>modularity</b>.",
      "<b>Refinement:</b> develops the design by <b>successively refining levels of detail</b>. Sometimes this is called <b>\"top-down\"</b> design.",
      "<b>Modularity:</b> a structuring approach that <b>divides the software into smaller pieces</b>. All the pieces can be integrated to achieve the problem requirements."
     ]
    },
    {
     "h": "Cohesion and coupling",
     "pts": [
      "<b>Cohesion</b> is a measure that defines the degree of <b>intra-dependability within elements of a module</b>. The <b>greater</b> the cohesion, the better the program design.",
      "<b>Coupling</b> is a measure that defines the level of <b>inter-dependability among modules</b> of a program. It tells at what level the modules interfere and interact with each other. The <b>lower</b> the coupling, the better the program.",
      "<b>In short:</b> cohesion = grouping of all functionally related elements; coupling = communication between different modules.",
      "<b>A good structured design has high cohesion and low coupling.</b>",
      "<b>Memory hook:</b> <b>intra</b> = inside one module (cohesion). <b>inter</b> = between modules (coupling), like the internet between networks. The newest final asked both in two MCQ.",
      "<b>Slide example of high cohesion (figure):</b> two classes. <b>BankAccount</b>: Open(), Close(), GetBalance(), Activate(), Reactivate(). <b>BankLoan</b>: Grant(), Decrease(), GetInstallment(), Activate(), GetLoanBalance(). Both are marked <b>high cohesion</b>, because every operation of a class belongs to its one job: the account in one class, the loan in the other ‡."
     ],
     "table": [
      [
       "",
       "Cohesion",
       "Coupling"
      ],
      [
       "Measures",
       "intra-dependability",
       "inter-dependability"
      ],
      [
       "Where",
       "within the elements of one module",
       "among the modules of a program"
      ],
      [
       "Idea",
       "grouping of functionally related elements",
       "communication between different modules"
      ],
      [
       "Good design",
       "HIGH",
       "LOW"
      ]
     ],
     "fig": [
      "se-6-cohesion"
     ],
     "figAt": {
      "se-6-cohesion": 5
     },
     "figH": {
      "se-6-cohesion": "Move the operations: cohesion up, coupling down"
     }
    },
    {
     "h": "Attributes of design: abstraction, cohesion, coupling (older slides, the college example)",
     "pts": [
      "<b>Abstraction:</b> an object is abstract if <b>unnecessary details are removed</b>.",
      "<b>Cohesion:</b> a material is cohesive if it sticks together. A <b>procedure</b> is cohesive if all the statements in the procedure are related to <b>every output</b>. A <b>class</b> is cohesive if all the attributes in the class are used by <b>every method</b>.",
      "<b>Coupling:</b> a measure of how <b>interconnected</b> modules are. Two modules are coupled if a change to a variable in one module <b>may require changes in the other module</b>.",
      "<b>Example:</b> given the design above (classes college, course, student), say for coupling, cohesion and abstraction whether a high or a low value is desirable, and how the design shows it.",
      "<b>Coupling (low is desirable):</b> this design has <b>low coupling</b>, since the college class has no knowledge of the internals of the other classes, and the other classes do not need to know about college.",
      "<b>Cohesion (high is desirable):</b> this has <b>high cohesion</b>, since each class just deals with its own attributes.",
      "<b>Abstraction (high is desirable):</b> the design shows <b>good abstraction</b>. For example, the display method in college does not include any details about the lower-level display method."
     ],
     "code": "class college\n  student* stulist[MAX]\n  course*  courselist[MAX]\n public:\n  addStudent(char* studentname)\n  addStudentToCourse(char* studentname,\n                     char* coursename)\n  void displayStudent(char* studentname)\n  void displayStudentsInCourse(\n                     char* coursename)\nclass course\n  student* classroll[MAX]\n public:\n  void displayStudents()\nclass student\n  char* name\n public:\n  void displayname()"
    },
    {
     "h": "Two design approaches: top-down and bottom-up",
     "pts": [
      "<b>Top-down design</b> takes the <b>whole software system as one entity</b> and then decomposes it to achieve more than one sub-system or component based on some characteristics.",
      "Each sub-system or component is then treated as a system and <b>decomposed further</b>. This process keeps on running until the <b>lowest level</b> of the system in the top-down hierarchy is achieved.",
      "Top-down design is more suitable when the software solution needs to be designed <b>from scratch</b>.",
      "<b>Bottom-up design</b> starts with the <b>most specific and basic components</b>. It proceeds with composing higher level components by using lower level components.",
      "Bottom-up strategy is more suitable when a system needs to be created from some <b>existing system</b>."
     ],
     "table": [
      [
       "",
       "Top-down",
       "Bottom-up"
      ],
      [
       "Starts with",
       "the whole system as one entity",
       "the most specific and basic components"
      ],
      [
       "Direction",
       "decompose",
       "compose"
      ],
      [
       "Suitable when",
       "designing from scratch",
       "creating from an existing system"
      ]
     ]
    },
    {
     "h": "Data flow diagram (DFD): meaning, difference from a flowchart, four components",
     "pts": [
      "<b>Data flow diagram</b> is a <b>graphical representation of data flow</b> in an information system. It can depict <b>incoming</b> data flow, <b>outgoing</b> data flow and <b>stored</b> data.",
      "<b>DFD is not a flowchart.</b> The flowchart depicts the <b>flow of control</b> in program modules. DFDs depict the <b>flow of data</b> in the system at various levels.",
      "DFD <b>does not contain any control or branch elements</b>: no if, no loop, no order of steps.",
      "The set of components represents the <b>source, destination, storage and flow</b> of data: entities, process, data storage, data flow (table above).",
      "<b>Data flow arrows:</b> data movement is shown from the <b>base</b> of the arrow as its <b>source</b> towards the <b>head</b> of the arrow as <b>destination</b>. Write the name of the data on the arrow.",
      "<b>Data store, two drawings:</b> a rectangle with <b>both smaller sides absent</b> (two parallel lines), or an open-sided rectangle with <b>only one side missing</b>. The slides draw two parallel lines.",
      "The symbols figure of the slide has a <b>fifth shape, Output</b>: a rectangle with one cut corner, for a printed document. The supermarket context diagram uses a document like this for <code>winner-list</code>. The text of the slide still lists <b>four</b> components."
     ],
     "table": [
      [
       "Component",
       "What it is",
       "Symbol"
      ],
      [
       "Entity",
       "Source and destination of information data",
       "Rectangle with its name"
      ],
      [
       "Process",
       "Activities and action taken on the data",
       "Circle (bubble) or round-edged rectangle"
      ],
      [
       "Data storage",
       "Data kept in the system",
       "Two parallel lines, or open-sided rectangle"
      ],
      [
       "Data flow",
       "Movement of data",
       "Pointed arrow from source to destination"
      ]
     ],
     "fig": [
      "se-6-symbols"
     ],
     "figAt": {
      "se-6-symbols": 3
     },
     "figH": {
      "se-6-symbols": "The symbols, one by one"
     }
    },
    {
     "h": "Data dictionary and its notation",
     "pts": [
      "A <b>data dictionary</b> lists <b>all data items appearing in the DFD model</b> of a system. The data items listed include <b>all data flows</b> and the <b>contents of all data stores</b> appearing on the DFDs.",
      "<b>Example:</b> <code>grossPay = regularPay + overtimePay</code> says that the data grossPay consists of the components regularPay and overtimePay. The + does <b>not</b> mean addition of numbers: it means \"made of\".",
      "<b>a+(b)</b> represents either a occurs, or a+b: b is optional.",
      "<b>{name}5</b> represents five name data. <b>{name}*</b> represents <b>zero or more</b> instances of name data.",
      "The examples also write <b>name : type</b> for a simple item, for example <code>a : integer</code>.",
      "<b>Method:</b> (1) list every arrow name and every data store of all levels; (2) break each composite item with <code>+</code>, <code>[ ]</code>, <code>( )</code>, <code>{ }</code>; (3) go on until every item is a simple type such as integer or string; (4) add a comment where a range or a condition is needed."
     ],
     "table": [
      [
       "Symbol",
       "Meaning",
       "Example"
      ],
      [
       "+",
       "composition of two data items",
       "a+b"
      ],
      [
       "[ , , ]",
       "selection: any one of the items listed can occur",
       "[a,b] is either a or b"
      ],
      [
       "( )",
       "optional data, may or may not appear",
       "a+(b)"
      ],
      [
       "{ }",
       "iterative data definition",
       "{name}5, {name}*"
      ],
      [
       "=",
       "equivalence",
       "a=b+c: a represents b and c"
      ],
      [
       "/* */",
       "comment",
       "/* 1 to 9 */"
      ]
     ],
     "fig": [
      "se-6-dictionary"
     ],
     "figAt": {
      "se-6-dictionary": 3
     },
     "figH": {
      "se-6-dictionary": "Is this data allowed by the definition?"
     }
    },
    {
     "h": "Context diagram, levels, numbering of bubbles, balancing",
     "pts": [
      "The <b>context diagram</b> is also called the <b>level 0 DFD</b>. It is the <b>most abstract</b> data flow representation of a system: it represents the <b>entire system as a single bubble</b>, labeled according to the main function of the system.",
      "It also shows the various <b>external entities</b> with which the system interacts, and the <b>data flow</b> between the system and these entities.",
      "<b>Numbering:</b> numbers help in <b>uniquely identifying any bubble</b> from its bubble number. The bubble at context level is assigned number <b>0</b>. Bubbles at level 1 are numbered <b>0.1, 0.2, 0.3</b>, etc.",
      "When a bubble numbered <b>x</b> is decomposed, its children bubbles are numbered <b>x.1, x.2, x.3</b>, etc. Example: the children of 0.3 are 0.3.1, 0.3.2, 0.3.3, and the children of 0.3.1 are 0.3.1.1, 0.3.1.2 and so on.",
      "<b>Balancing a DFD:</b> the data that flow into or out of a bubble <b>must match the data flow at the next level</b> of the DFD.",
      "<b>Figure in the newest slides:</b> at level 1, data item c flows into bubble P3, and d and e flow out. At level 2, P3 is decomposed into P3.1, P3.2, P3.3 with the inner flows c1, d1, e1. It is balanced, because only c flows into the level 2 diagram and d and e flow out. The inner flows c1, d1, e1 do not count.",
      "<b>Figure in the older slides:</b> d1 and d3 flow out of bubble 0.1 and d2 flows into it. At level 2, bubbles 0.1.1, 0.1.2, 0.1.3 have the inner flows d21, d22, d23; d2 flows in, and d1 and d3 flow out: balanced.",
      "<b>A composite flow may be split:</b> in Tic-Tac-Toe, <code>display</code> at level 0 becomes <code>game</code> and <code>result</code> at level 1. This is balanced because the dictionary says display = game + result."
     ],
     "fig": [
      "se-6-balance"
     ],
     "figAt": {
      "se-6-balance": 5
     },
     "figH": {
      "se-6-balance": "Balanced or not? Open the bubble"
     }
    },
    {
     "h": "Example 1: RMS calculating software (levels 0 to 3 and dictionary)",
     "pts": [
      "<b>Problem:</b> the software reads three integral numbers from the user in the range -1000 to +1000, determines the <b>root mean square (rms)</b> of the three numbers and displays it. Draw the context diagram and the levels of DFD.",
      "<b>Level 0 (context):</b> entity <b>User</b>, bubble <b>Compute-RMS 0</b>. User sends <code>data-items</code>, the system returns <code>result</code>.",
      "<b>Level 1:</b> four bubbles (table above, first four rows). The numbers are read, then validated. A wrong number gives the flow <code>error</code>; right numbers go on as <code>valid-numbers</code>. Display 0.4 receives error or RMS and sends out result.",
      "<b>Level 2:</b> decomposes Compute-rms 0.3 into three bubbles: squared sum, mean, root.",
      "<b>Level 3:</b> decomposes Calculate-squared-sum 0.3.1 into three Square bubbles and one Sum bubble.",
      "<b>Balancing check:</b> 0.3 has input valid-numbers and output RMS; level 2 has the same. 0.3.1 has input valid-numbers and output squared-sum; level 3 takes a, b, c, and valid-numbers = a+b+c, so it is balanced.",
      "<b>Trace with numbers (ours):</b> a=3, b=4, c=5: asq=9, bsq=16, csq=25, squared-sum=50, mean-square=50/3=16.67, RMS=4.08.",
      "<b>Slips in the printed dictionary ‡:</b> it writes comments as * ... * where the notation slide says /* ... */; it has no entry for <code>data-items</code> (= a+b+c) and <code>mean-square</code>; and it gives RMS as integer, although the root is usually a real number (4.08 above). <code>error</code> is a string (error message)."
     ],
     "table": [
      [
       "Bubble",
       "In",
       "Out"
      ],
      [
       "0.1 Read-numbers",
       "data-items",
       "numbers"
      ],
      [
       "0.2 Validate-numbers",
       "numbers",
       "valid-numbers; error"
      ],
      [
       "0.3 Compute-rms",
       "valid-numbers",
       "RMS"
      ],
      [
       "0.4 Display",
       "error; RMS",
       "result"
      ],
      [
       "0.3.1 Calculate-squared-sum",
       "valid-numbers",
       "squared-sum"
      ],
      [
       "0.3.2 Calculate-mean",
       "squared-sum",
       "mean-square"
      ],
      [
       "0.3.3 Calculate-root",
       "mean-square",
       "RMS"
      ],
      [
       "0.3.1.1 Square",
       "a",
       "asq"
      ],
      [
       "0.3.1.2 Square",
       "b",
       "bsq"
      ],
      [
       "0.3.1.3 Square",
       "c",
       "csq"
      ],
      [
       "0.3.1.4 Sum",
       "asq; bsq; csq",
       "squared-sum"
      ]
     ],
     "code": "Data dictionary (as on the slide)\nnumbers = valid-numbers = a+b+c\na : integer    /* input number */\nb : integer    /* input number */\nc : integer    /* input number */\nasq : integer\nbsq : integer\ncsq : integer\nsquared-sum : integer\nresult = [RMS, error]\nRMS : integer  /* root mean square value */\nerror : string /* error message */",
     "fig": [
      "se-6-rms"
     ],
     "figAt": {
      "se-6-rms": 5
     },
     "figH": {
      "se-6-rms": "Zoom into RMS, level by level"
     }
    },
    {
     "h": "Example 2: Tic-Tac-Toe (levels 0 and 1, dictionary)",
     "pts": [
      "<b>Problem:</b> a human player and the computer make alternative moves on a 3×3 square. The player who first places three consecutive marks along a straight line (row, column or diagonal) wins. A message congratulating the winner should be displayed. If nobody gets three marks in a line but all the squares are filled up, the game is drawn. The computer always tries to win.",
      "<b>Level 0:</b> entity <b>Human Player</b> (rectangle), bubble <b>Tic-Tac-Toe Software 0</b>. Flow in: <code>move</code>. Flow out: <code>display</code>. The computer player is <b>not</b> an entity: it is part of the software.",
      "<b>Level 1:</b> four bubbles around one data store called <b>board</b> (table above). The entity is not drawn again at level 1.",
      "<b>Who writes and who reads the board:</b> validate-move 0.2 and play-move 0.3 write to it. display-board 0.1 and check-winner 0.4 read from it.",
      "<b>Arrows between a bubble and the store have no name</b> in the slide's figure: the store's own name says which data it is.",
      "<b>Balanced:</b> <code>move</code> goes in at both levels; <code>game</code> and <code>result</code> together are <code>display</code>.",
      "<b>Dictionary, read it:</b> board = nine integers, one for each square; move = an integer from 1 to 9 (the square number); result = one of three messages. The slide forgets the comma between \"human won\" and \"draw\" ‡.",
      "<b>This question came in the final 2025/2026:</b> context diagram + level 1, then the data dictionary."
     ],
     "table": [
      [
       "Bubble",
       "In",
       "Out"
      ],
      [
       "0.1 display-board",
       "board (store)",
       "game"
      ],
      [
       "0.2 validate-move",
       "move",
       "board (store)"
      ],
      [
       "0.3 play-move",
       "none drawn",
       "board (store)"
      ],
      [
       "0.4 check-winner",
       "board (store)",
       "result"
      ]
     ],
     "code": "move    : integer /* between 1 and 9 */\ndisplay : game + result\ngame    : board\nboard   : {integer}9\nresult  : [\"computer won\", \"human won\",\n           \"draw\"]",
     "fig": [
      "se-6-tictactoe"
     ],
     "figAt": {
      "se-6-tictactoe": 5
     },
     "figH": {
      "se-6-tictactoe": "Open the Tic-Tac-Toe bubble"
     }
    },
    {
     "h": "Example 3: supermarket prize scheme (context, level 1, level 2)",
     "pts": [
      "<b>Problem:</b> to register, a customer supplies residence address, telephone number and driving license number, and gets a unique <b>customer number (CN)</b>. At the check out he presents his CN, and the value of the purchase is credited against it. At the end of each year: <b>surprise gifts</b> to the <b>10 customers</b> with the highest total purchase, and a <b>22 caret gold coin</b> to <b>every</b> customer whose purchase <b>exceeded Rs.10,000</b>. The entries against the CN are reset after the prize winners' lists are generated.",
      "<b>Context diagram:</b> bubble <b>supermarket software 0</b>. Sales-clerk sends <code>sales-details</code>; Manager sends <code>gen-winner-command</code>; Customer sends <code>customer-details</code> and receives <code>CN</code>; <code>winner-list</code> goes to a printed document.",
      "<b>Level 1:</b> three bubbles and two data stores, <b>Customer-data</b> and <b>Sales-info</b>.",
      "<b>Level 2:</b> decomposes Generate-winner-list 0.2 into four bubbles around the store <b>total-sales</b>. Total sales are found first; both winner lists are made from them; reset clears Sales-info.",
      "<b>Slips in the slide's level 2 ‡ (the table has the corrected version):</b> (1) find-total-sales and reset are both numbered 0.2.3; one of them must be <b>0.2.4</b>. (2) The arrow of gen-gold-coin-gift-winner points <b>into</b> total-sales; it only reads the totals, so the arrow must come <b>out</b> of the store.",
      "<b>Balancing of level 2 ‡:</b> level 1 shows Customer-data going into 0.2, but level 2 does not draw it: give it to the two winner bubbles (the lists need the address of the winner). Level 2 also writes to Sales-info (reset), so level 1 should have an arrow from 0.2 back to Sales-info. In an exam draw both so that the levels match."
     ],
     "table": [
      [
       "Bubble",
       "In",
       "Out"
      ],
      [
       "0.1 Register-customer",
       "customer-details",
       "CN; Customer-data (store)"
      ],
      [
       "0.2 Generate-winner-list",
       "generate-winner-command; Customer-data (store); Sales-info (store)",
       "winner-list; Sales-info (store, reset ‡)"
      ],
      [
       "0.3 Register-sales",
       "sales-details",
       "Sales-info (store)"
      ],
      [
       "0.2.1 gen-surprise-gift-winner",
       "total-sales (store); Customer-data (store ‡)",
       "surprise-gift-winner-list"
      ],
      [
       "0.2.2 gen-gold-coin-gift-winner",
       "total-sales (store); Customer-data (store ‡)",
       "gold-coin-winner-list"
      ],
      [
       "0.2.3 find-total-sales",
       "generate-winner-command; Sales-info (store)",
       "total-sales (store)"
      ],
      [
       "0.2.4 reset (slide: 0.2.3)",
       "none drawn",
       "Sales-info (store)"
      ]
     ],
     "fig": [
      "se-6-market"
     ],
     "figAt": {
      "se-6-market": 5
     },
     "figH": {
      "se-6-market": "The supermarket, three levels and a check"
     }
    },
    {
     "h": "Supermarket data dictionary (asked by the slides, solved here)",
     "pts": [
      "The slides end the problem with \"Find context diagram, DFD, and <b>dictionary</b>\" but print no dictionary. <b>This is our solution ‡</b>, made from the flows and stores of the three figures and the data named in the problem text.",
      "<b>Every flow and store is covered:</b> customer-details, CN, sales-details, generate-winner-command, winner-list and its two parts, and the stores customer-data, sales-info, total-sales.",
      "<b>Why {...}10:</b> surprise gifts go to exactly 10 customers. <b>Why {...}*:</b> the number of gold coin winners is not known, it may be zero.",
      "<b>Winner-list</b> uses + because the document has both lists. It is not a selection [ , ], since both are printed every year.",
      "<b>Border case:</b> a total of exactly 10,000 does <b>not</b> win the coin, because the text says \"exceeded\". One customer can be in both lists.",
      "Another choice of names or types is also right if it is complete and fits your own diagrams."
     ],
     "code": "customer-details : residence-address\n        + telephone-number\n        + driving-license-number\nresidence-address : string\ntelephone-number : string\ndriving-license-number : string\nCN : integer /* unique for a customer */\ncustomer-data : {CN + customer-details}*\n\nsales-details : CN + purchase-value\npurchase-value : real /* in Rs. */\nsales-info : {sales-details}*\n\ngenerate-winner-command : string\n        /* by the manager, end of year */\ntotal-sales : {CN + total-purchase}*\ntotal-purchase : real\n        /* sum of purchase-value of a CN */\n\nwinner-list : surprise-gift-winner-list\n        + gold-coin-winner-list\nsurprise-gift-winner-list :\n        {CN + customer-details}10\n        /* 10 highest total-purchase */\ngold-coin-winner-list :\n        {CN + customer-details}*\n        /* total-purchase > 10000 */"
    },
    {
     "h": "Guidelines, commonly made errors, and the two \"find the error\" figures",
     "pts": [
      "<b>Guidelines for constructing a DFD:</b> (1) the context diagram should represent the system as a <b>single bubble with the noun name</b>; (2) all <b>external entities appear only in the context diagram</b>; (3) each bubble should be decomposed to <b>between 3 and 7 bubbles</b>.",
      "<b>Commonly made errors</b> (nine): (1) unbalanced DFDs; (2) forgetting to mention the names of the data flows; (3) unrepresented functions or data; (4) external entities appearing at higher level DFDs; (5) trying to represent control aspects; (6) context diagram having more than one bubble; (7) a bubble decomposed into too many bubbles in the next level; (8) terminating decomposition too early; (9) nouns used in naming bubbles.",
      "<b>Noun or verb?</b> The single bubble of the context diagram has a noun name (Tic-Tac-Toe Software, supermarket software). The process bubbles of the next levels are named with a <b>verb</b> (validate-move, register-sales). (The RMS slide breaks the first rule: it calls its context bubble Compute-RMS; the older slides call it rms calculator.)",
      "<b>\"Higher level\" here</b> means a bigger level number: level 1, 2, 3, after the context diagram.",
      "<b>Find Error Example-1:</b> functionality: if the input value is less than -1000 or greater than +1000 generate an error message, otherwise search for the number. Figure: <code>number</code> enters Check number; one arrow goes to Generate Error (out: message), another arrow named number goes to Search (out: [found, not-found]). The slide prints no answer. <b>Errors ‡:</b> the arrow from Check number to Generate Error <b>has no name</b>; and the figure tries to show <b>control</b> (choose this bubble or that one by a condition), which a DFD does not represent.",
      "<b>Find 4 Errors, the figure:</b> bubbles Process-order 0.2, Handle-query 0.3, Handle-indent-request 0.4; stores inventory, Item-file, Sales-statistics, pending-order.",
      "<b>Our four errors ‡</b> (the slide prints no answer): (1) <code>item</code> goes from outside <b>directly into the store</b> inventory: data must pass through a process. (2) An arrow goes from the store inventory <b>to the store</b> Item-file with no process between them. (3) Handle-query 0.3 has <b>only inputs</b>: <code>statistics</code> is drawn going in, but it is the answer to the query and must go out. (4) Handle-indent-request 0.4 has <b>only inputs</b> and gives no output.",
      "Also visible in the same figure: no arrow brings the order into Process-order, and there is no bubble 0.1. If your four are different, make sure that each one breaks a rule you can name."
     ],
     "fig": [
      "se-6-find1",
      "se-6-find4"
     ],
     "figAt": {
      "se-6-find1": 4,
      "se-6-find4": 6
     },
     "figH": {
      "se-6-find1": "Find the error: figure 1",
      "se-6-find4": "Find 4 errors: figure 2"
     }
    },
    {
     "h": "Shortcomings of the DFD, tools, and the older lab (ATM, library)",
     "pts": [
      "<b>Shortcoming 1: DFDs leave wide scope to be imprecise.</b> The function performed by a bubble is judged from its label, but a short label may not capture the entire functionality of the bubble.",
      "<b>Shortcoming 2: control aspects are not defined by a DFD.</b> For instance, the order in which inputs are consumed and outputs are produced by a bubble is not specified.",
      "<b>Shortcoming 3: decomposition is highly subjective.</b> The method of carrying out decomposition to arrive at the successive levels, and the ultimate level to which it is carried out, depend on the choice and judgment of the analyst.",
      "<b>Shortcoming 4: no specific guidance</b> as to how exactly to decompose a given function into its sub-functions; we have to use subjective judgment.",
      "<b>DFD tools:</b> commercial: Visio, Smartdraw (30 day free trial), Edraw, Creately, Visual analyst. Free: Dia (GNU open source).",
      "<b>Older lab 5:</b> a DFD can be drawn to represent the system at different levels of abstraction, numbered 0, 1, 2 or beyond. <b>0-level:</b> an abstraction view, the system as a single process with its external entities. <b>1-level:</b> the context diagram is decomposed into multiple processes. <b>2-level:</b> goes one step deeper into parts of the 1-level DFD, used to plan specific detail about the system's functioning.",
      "<b>ATM level 0:</b> bubble ATM teller system. Customer sends <code>cust-info</code> and gets <code>service</code>; System clock sends <code>date/time</code>; <code>receipt details</code> go to the printer.",
      "<b>ATM level 1:</b> three processes and one store, Database (table above). This lab figure is in another style: it draws the entities again at level 1, numbers the bubbles 1.0, 3.0, 4.0 (there is no 2.0), and the lab has no drawing for level 2. In the exam follow the lecture: entities only in the context diagram, and numbers 0.1, 0.2.",
      "<b>\"Try it\" in the lab, context diagram of a Library System</b> with three entities: <b>Member</b> (sends request for a book, return book, member id and password, log out; gets issue book, correct), <b>Visitor</b> (sends request book, return book; gets visitor detail, issue book to read), <b>User (Librarian)</b> (sends user_id/password, member detail; gets correct, access right)."
     ],
     "table": [
      [
       "ATM process",
       "In",
       "Out"
      ],
      [
       "1.0 Verify Customer ID",
       "ATM card no; PIN; lost-stolen_list (Database)",
       "prompts (Customer); log-in_info (Database)"
      ],
      [
       "3.0 Process Transaction",
       "requested transaction; balance_limit (Database)",
       "service (Customer); transaction data (Database, Printer)"
      ],
      [
       "4.0 Perform Accounting",
       "time/date (System Clock)",
       "account_details (Database, Printer)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Software design",
     "A process to transform user requirements into some suitable form, which helps the programmer in software coding and implementation. It converts the \"what\" into the \"how\"."
    ],
    [
     "Problem space and solution space",
     "Problem space: the terms of the requirements (a real person). Solution space: the terms of the implementation (a class called person)."
    ],
    [
     "Four software design levels",
     "Data design, architectural design, high-level design, detailed design."
    ],
    [
     "Architectural design or high-level design?",
     "Architectural: system with many interacting components; produces structural units (classes). High-level: breaks it into sub-systems and modules and describes their interaction."
    ],
    [
     "Modularization and its strategy",
     "A technique to divide a software system into multiple discrete and independent modules. Strategy: divide and conquer."
    ],
    [
     "Five advantages of modularization",
     "Easier maintenance; division by functional aspects; re-use of highly cohesive components; concurrent execution; security."
    ],
    [
     "Cohesion",
     "The degree of intra-dependability within elements of a module. The greater, the better."
    ],
    [
     "Coupling",
     "The level of inter-dependability among modules of a program. The lower, the better."
    ],
    [
     "Abstraction (attribute of design)",
     "An object is abstract if unnecessary details are removed."
    ],
    [
     "Top-down or bottom-up: when?",
     "Top-down: the solution is designed from scratch. Bottom-up: the system is created from some existing system."
    ],
    [
     "DFD",
     "A graphical representation of data flow in an information system: incoming, outgoing and stored data. No control or branch elements."
    ],
    [
     "DFD or flowchart?",
     "Flowchart: flow of control in program modules. DFD: flow of data in the system at various levels."
    ],
    [
     "Four DFD components and symbols",
     "Entity: rectangle. Process: circle or round-edged rectangle. Data storage: two parallel lines or open-sided rectangle. Data flow: pointed arrow."
    ],
    [
     "Data dictionary",
     "Lists all data items appearing in the DFD model: all data flows and the contents of all data stores."
    ],
    [
     "Notation: [a,b] and a+(b)",
     "[a,b]: either a or b (selection). a+(b): a alone, or a+b (b is optional)."
    ],
    [
     "Notation: {name}5 and {name}*",
     "{name}5: five name data. {name}*: zero or more instances of name data."
    ],
    [
     "Context diagram",
     "The level 0 DFD: the most abstract representation. The entire system is a single bubble (number 0) with its external entities and the data flows between them."
    ],
    [
     "Numbering of bubbles",
     "Context: 0. Level 1: 0.1, 0.2, 0.3. Children of bubble x: x.1, x.2, x.3."
    ],
    [
     "Balancing a DFD",
     "The data that flow into or out of a bubble must match the data flow at the next level of the DFD."
    ],
    [
     "Three guidelines for constructing a DFD",
     "(1) Context diagram: a single bubble with a noun name. (2) External entities only in the context diagram. (3) Decompose each bubble into 3 to 7 bubbles."
    ],
    [
     "Four shortcomings of the DFD",
     "Imprecise (judged from a short label); no control aspects; decomposition is subjective; no specific guidance how to decompose."
    ],
    [
     "Tic-Tac-Toe data dictionary",
     "move: integer /* 1 to 9 */; display: game + result; game: board; board: {integer}9; result: [\"computer won\", \"human won\", \"draw\"]."
    ]
   ],
   "qa": [
    [
     "Draw the context diagram and level 1 DFD of the Tic-Tac-Toe game (describe the drawing).",
     "Context (level 0): rectangle Human Player, circle \"Tic-Tac-Toe Software 0\"; arrow move from the player to the circle; arrow display from the circle to the player. Level 1: data store board (two parallel lines) in the middle. validate-move 0.2 takes move and writes to board. play-move 0.3 (the computer) writes to board. display-board 0.1 reads board and sends out game. check-winner 0.4 reads board and sends out result. The entity is not drawn at level 1. It is balanced: move goes in, and game + result = display goes out.",
     "Exam 2025/2026"
    ],
    [
     "Write the data dictionary for the supermarket problem (the slides ask for it and give no answer).",
     "customer-details = residence-address + telephone-number + driving-license-number. CN: integer. customer-data = {CN + customer-details}*. sales-details = CN + purchase-value. sales-info = {sales-details}*. generate-winner-command: string. total-sales = {CN + total-purchase}*. winner-list = surprise-gift-winner-list + gold-coin-winner-list. surprise-gift-winner-list = {CN + customer-details}10. gold-coin-winner-list = {CN + customer-details}* /* total-purchase > 10000 */. The three parts of customer-details are strings; purchase-value and total-purchase are real. (Our solution ‡.)",
     "Lecture example 3"
    ],
    [
     "Draw the context diagram and level 1 DFD of the supermarket software (describe the drawing).",
     "Context: circle \"supermarket software 0\". Sales-clerk sends sales-details; Manager sends gen-winner-command; Customer sends customer-details and receives CN; winner-list goes out to a printed document. Level 1: Register-customer 0.1 takes customer-details, sends out CN and writes to the store Customer-data. Register-sales 0.3 takes sales-details and writes to the store Sales-info. Generate-winner-list 0.2 takes generate-winner-command, reads both stores and sends out winner-list.",
     "Lecture example 3"
    ],
    [
     "Draw the context diagram and the levels of DFD for the RMS calculating software (describe the drawing).",
     "Context: User sends data-items to Compute-RMS 0 and gets result. Level 1: Read-numbers 0.1 (data-items to numbers), Validate-numbers 0.2 (numbers to valid-numbers, or error), Compute-rms 0.3 (valid-numbers to RMS), Display 0.4 (error or RMS to result). Level 2 of 0.3: Calculate-squared-sum 0.3.1 (to squared-sum), Calculate-mean 0.3.2 (to mean-square), Calculate-root 0.3.3 (to RMS). Level 3 of 0.3.1: Square 0.3.1.1, 0.3.1.2, 0.3.1.3 give asq, bsq, csq; Sum 0.3.1.4 gives squared-sum.",
     "Lecture example 1"
    ],
    [
     "Compare cohesion and coupling. Which values does a good design have?",
     "Cohesion is the degree of intra-dependability within the elements of a module: grouping of all functionally related elements. Coupling is the level of inter-dependability among the modules of a program: communication between different modules. A good structured design has high cohesion and low coupling."
    ],
    [
     "For the college design (classes college, course, student): is a high or a low value desirable for coupling, cohesion and abstraction, and how does the design show it?",
     "Coupling: low is desirable. The design has low coupling, since college has no knowledge of the internals of the other classes and they do not need to know about college. Cohesion: high is desirable. It is high, since each class just deals with its own attributes. Abstraction: high is desirable. It is good: the display method in college does not include details about the lower-level display method.",
     "Lecture example"
    ],
    [
     "What is balancing a DFD? Give an example.",
     "The data that flow into or out of a bubble must match the data flow at the next level. Example: at level 1 data item c flows into bubble P3, and d and e flow out. P3 is decomposed into P3.1, P3.2, P3.3 at level 2; again only c flows in from outside, and d and e flow out, so the decomposition is balanced. Inner flows such as c1, d1, e1 are not counted."
    ],
    [
     "List the shortcomings of the DFD model.",
     "(1) DFDs leave wide scope to be imprecise: the function of a bubble is judged from its label, and a short label may not capture the entire functionality. (2) Control aspects are not defined: the order in which inputs are consumed and outputs are produced is not specified. (3) The method of decomposition and the ultimate level are highly subjective and depend on the judgment of the analyst. (4) The technique gives no specific guidance how to decompose a function into its sub-functions."
    ],
    [
     "State the guidelines for constructing a DFD and five commonly made errors.",
     "Guidelines: the context diagram represents the system as a single bubble with a noun name; all external entities appear only in the context diagram; each bubble is decomposed into between 3 and 7 bubbles. Errors: unbalanced DFDs; data flows with no names; unrepresented functions or data; external entities at higher level DFDs; trying to represent control aspects. (Also: more than one bubble in the context diagram, too many bubbles in the next level, terminating decomposition too early, nouns used in naming bubbles.)"
    ]
   ],
   "quiz": [
    {
     "q": "A class design has a class college that calls the methods of student without knowing its internals. According to the lecture, this design has",
     "o": [
      [
       "Low coupling",
       "Correct. College has no knowledge of the internals of the other classes, which is the reason the slide gives for low coupling."
      ],
      [
       "High coupling",
       "High coupling would mean that a change inside student forces changes in college; here the internals are hidden."
      ],
      [
       "Low cohesion",
       "Cohesion is about one class and its own attributes; the slide says this design has high cohesion."
      ],
      [
       "Poor abstraction",
       "The slide says the design shows good abstraction, since lower-level details are not included."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "In the data dictionary, what does [a,b] represent?",
     "o": [
      [
       "Both a and b together",
       "Composition of two data items is written with the plus sign: a+b."
      ],
      [
       "b is optional after a",
       "Optional data is written with round brackets: a+(b)."
      ],
      [
       "Either a or b",
       "Correct. Square brackets represent selection: any one of the data items listed in the brackets can occur."
      ],
      [
       "a repeated b times",
       "Repetition is written with braces and a number after them, such as {name}5."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "In the Tic-Tac-Toe dictionary, what does board: {integer}9 mean?",
     "o": [
      [
       "An integer between 1 and 9",
       "That is the item move, and its range is written in a comment, not after braces."
      ],
      [
       "One integer or the number 9",
       "A choice between items is written with square brackets, not with braces."
      ],
      [
       "Nine integers, one for each square",
       "Correct. Braces are iterative data definition, so {integer}9 is nine integer data, and the board has 3×3 squares."
      ],
      [
       "Nine optional integers",
       "Optional data is written with round brackets; braces say that the items do occur."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "In the level 1 DFD of Tic-Tac-Toe, which bubbles write to the data store board?",
     "o": [
      [
       "validate-move and play-move",
       "Correct. The human move after validation and the computer move are both written on the board."
      ],
      [
       "display-board and check-winner",
       "These two read from the board: their arrows come out of the store."
      ],
      [
       "validate-move and check-winner",
       "check-winner only reads the board and sends out result; it changes nothing on it."
      ],
      [
       "play-move and display-board",
       "display-board only reads the board and sends out game."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "In the RMS example, which bubble is decomposed in the level 2 DFD?",
     "o": [
      [
       "Read-numbers 0.1",
       "The children of 0.1 would be numbered 0.1.1, 0.1.2 and so on; the slides do not decompose it."
      ],
      [
       "Validate-numbers 0.2",
       "Its children would be numbered 0.2.1, 0.2.2; the figure has no such bubbles."
      ],
      [
       "Calculate-squared-sum 0.3.1",
       "This one is decomposed in level 3, into three Square bubbles and one Sum bubble."
      ],
      [
       "Compute-rms 0.3",
       "Correct. Level 2 has the bubbles 0.3.1, 0.3.2 and 0.3.3, so their parent is bubble 0.3."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "In the supermarket context diagram, which external entity receives CN?",
     "o": [
      [
       "Manager",
       "The manager sends only the generate-winner-command to the software."
      ],
      [
       "Customer",
       "Correct. The customer sends customer-details and receives the unique customer number CN."
      ],
      [
       "Sales-clerk",
       "The sales clerk sends sales-details to the software and receives nothing in the figure."
      ],
      [
       "The printed document",
       "The document receives the winner-list, not the number of one customer."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Which statement is a difference between a DFD and a flowchart?",
     "o": [
      [
       "A DFD has branches; a flowchart has none",
       "It is the other way round: branches belong to the flowchart and never appear in a DFD."
      ],
      [
       "A flowchart depicts flow of control; a DFD depicts flow of data",
       "Correct. This is the sentence of the lecture, and it adds that a DFD has no control or branch elements."
      ],
      [
       "A DFD shows only stored data; a flowchart shows data that moves",
       "A DFD shows incoming, outgoing and stored data, so stored data is only one of its three parts."
      ],
      [
       "A flowchart has several levels; a DFD has one level only",
       "The levels 0, 1, 2 belong to the DFD, which shows the system at various levels."
      ]
     ],
     "a": 1
    },
    {
     "q": "A new system has to be created from an existing system, using its basic components. Which approach is more suitable?",
     "o": [
      [
       "Top-down design",
       "Top-down is more suitable when the solution is designed from scratch."
      ],
      [
       "Refinement",
       "Refinement develops the design by adding levels of detail and is another name for top-down."
      ],
      [
       "Balancing",
       "Balancing is a check between two levels of a DFD, not a design approach."
      ],
      [
       "Bottom-up design",
       "Correct. It starts with the most specific and basic components and is suitable when some existing system is available."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which design level produces the structural units (classes)?",
     "o": [
      [
       "Architectural design",
       "Correct. It identifies the software as many components interacting with each other and produces the structural units."
      ],
      [
       "Data design",
       "Data design produces the data structures."
      ],
      [
       "High-level design",
       "High-level design breaks the architectural design into sub-systems and modules."
      ],
      [
       "Detailed design",
       "Detailed design defines the logical structure of each module and its interfaces."
      ]
     ],
     "a": 0
    },
    {
     "q": "Bubble 0.2 is decomposed into three bubbles. What are their numbers?",
     "o": [
      [
       "0.3, 0.4, 0.5",
       "These are numbers of other bubbles on the same level as 0.2, not of its children."
      ],
      [
       "1.2, 2.2, 3.2",
       "The number of the parent comes first and the child number is added after it."
      ],
      [
       "0.2.1, 0.2.2, 0.2.3",
       "Correct. The children of a bubble numbered x are numbered x.1, x.2, x.3."
      ],
      [
       "2.1, 2.2, 2.3",
       "The 0 of the context bubble is dropped here; the rule keeps the whole parent number 0.2."
      ]
     ],
     "a": 2
    },
    {
     "q": "At level 1, data item p flows into bubble 0.4, and q and r flow out. Which level 2 diagram of 0.4 is balanced?",
     "o": [
      [
       "p flows in; q flows out",
       "The flow r went out of 0.4 at level 1 and has disappeared, so the levels do not match."
      ],
      [
       "p and s flow in; q and r flow out",
       "A new flow s comes in from outside although level 1 does not have it."
      ],
      [
       "p flows in; q and r flow out; s moves between two inner bubbles",
       "Correct. The flows that cross the border are the same as at level 1, and the inner flow s is not counted."
      ],
      [
       "q flows in; p and r flow out",
       "The directions of p and q are exchanged, so the inputs and outputs do not match."
      ]
     ],
     "a": 2
    },
    {
     "q": "A total purchase of a supermarket customer is exactly Rs.10,000 and it is the 40th highest of the year. What does this customer win?",
     "o": [
      [
       "Nothing",
       "Correct. The coin needs a purchase that exceeded 10,000, and the surprise gifts go to the 10 highest totals only."
      ],
      [
       "A gold coin only",
       "The text says \"exceeded Rs.10,000\"; exactly 10,000 does not exceed it."
      ],
      [
       "A surprise gift only",
       "Surprise gifts go to the 10 customers with the highest totals; this customer is number 40."
      ],
      [
       "A gold coin and a surprise gift",
       "Neither condition holds: the total does not exceed 10,000 and the rank is not in the first 10."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which one is a commonly made error in a DFD?",
     "o": [
      [
       "Decomposing a bubble into five bubbles",
       "Five is allowed: the guideline is between 3 and 7 bubbles."
      ],
      [
       "Drawing external entities in the context diagram",
       "That is where they belong; the error is to draw them at higher level DFDs."
      ],
      [
       "Naming the context bubble with a noun",
       "This is a guideline; nouns are an error for the other bubbles."
      ],
      [
       "Forgetting to mention the names of the data flows",
       "Correct. It is the second item in the list of commonly made errors."
      ]
     ],
     "a": 3
    },
    {
     "q": "A DFD specifies the order in which a bubble consumes its inputs and produces its outputs.",
     "o": [
      [
       "True",
       "This would be a control aspect; the lecture lists its absence as a shortcoming of the DFD."
      ],
      [
       "False",
       "Correct. Control aspects are not defined by a DFD, and the order of inputs and outputs is the example the slide gives."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the Tic-Tac-Toe context diagram, the computer player is drawn as a second external entity.",
     "o": [
      [
       "True",
       "The computer plays inside the software (bubble play-move), so it is not outside the system."
      ],
      [
       "False",
       "Correct. The only external entity is Human Player; the move of the computer is made by the process play-move 0.3."
      ]
     ],
     "a": 1
    },
    {
     "q": "The concurrent execution of the spell check in MS Word is given as an advantage of modularization.",
     "o": [
      [
       "True",
       "Correct. Concurrent execution can be made possible is one of the five advantages, with MS Word spell check as example."
      ],
      [
       "False",
       "The slide gives exactly this example beside the advantage \"concurrent execution can be made possible\"."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which technique measure the degree of inter-dependability among modules of a program",
     "o": [
      [
       "Modularization",
       "Modularization divides the system into independent modules; it is not a measure."
      ],
      [
       "Cohesion",
       "Cohesion measures INTRA-dependability, inside the elements of one module."
      ],
      [
       "Coupling",
       "Correct. The slide says: \"Coupling is a measure that defines the level of inter-dependability among modules of a program\" (L6). The lower the coupling, the better the program."
      ],
      [
       "A and B (modularization and cohesion)",
       "Neither of the two fits: modularization is not a measure and cohesion looks inside one module."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which technique measure the degree of intra-dependability within elements of a module",
     "o": [
      [
       "Modularization",
       "Modularization is the technique of dividing the system into modules; it does not measure dependability."
      ],
      [
       "Coupling",
       "Coupling measures INTER-dependability, between different modules."
      ],
      [
       "Cohesion",
       "Correct. The slide says: \"Cohesion is a measure that defines the degree of intra-dependability within elements of a module\" (L6). The greater the cohesion, the better the design."
      ],
      [
       "All Answers",
       "Only cohesion looks inside one module, so it cannot be all answers."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    }
   ]
  },
  {
   "n": 7,
   "title": "Design Methods, Notations and Validation",
   "notes": [
    {
     "h": "From requirement definition to design: the stages (older slides, Chapter 5)",
     "pts": [
      "This lecture is from the <b>older slides</b> (Chapter 5 and the longer version of the design lecture). Five of the six finals were written from Chapter 5, and its sentences come back word for word.",
      "From the <b>requirement definition</b>, the design of the programming system could be derived. This is accomplished in a number of stages:",
      "<b>(1)</b> The <b>subsystems</b> making up the programming system must be established.",
      "<b>(2)</b> Each subsystem must be <b>decomposed into separate components</b>, and the subsystem specification established by defining the operation of these components.",
      "<b>(3)</b> Each program may then be designed in terms of <b>interacting sub components</b>. (The slide and the exams print \"in forms of\".) This is the MCQ sentence.",
      "<b>(4)</b> Each component must then be <b>refined</b>.",
      "<b>(5)</b> At some stage of this refinement process, the <b>algorithms</b> used in each component must be specified in detail."
     ]
    },
    {
     "h": "Classification of software design methodologies; the compiler example",
     "pts": [
      "<b>Classification of Software Design Methodologies:</b> (1) <b>Top-Down functional design</b>; (2) <b>Object oriented design</b>. There are only these two. \"Down-top functional design\", \"Data flow diagram\" and \"Structure diagrams\" are the wrong options of the exam question.",
      "<b>Example, the structure of a compiler using both methodologies:</b> (1) the compiler may be viewed as a <b>set of functional transformations</b> with information being passed from one function to another; (2) the <b>object-oriented view</b> of the same system.",
      "The slide gives no text for the second view. In it the parts are <b>objects</b>, such as the token stream, the symbol table, the syntax tree and the error messages, each with its own operations ‡.",
      "<b>Figure, Input-process-output model:</b> a tree. <b>System</b> is on top, and under it are three parts: <b>Input, Process, Output</b>.",
      "<b>Figure, A function-oriented view of design:</b> functions F1, F2, F3 exchange data in both directions with a <b>shared memory</b>; F1 calls F4 and F5, F2 calls F4, F3 calls F5. The functions share one common state, so a change of the shared data can affect many functions ‡."
     ],
     "fig": [
      "se-7-views"
     ],
     "figAt": {
      "se-7-views": 4
     },
     "figH": {
      "se-7-views": "Functions share memory, objects send messages"
     }
    },
    {
     "h": "Design notations: which one for which level",
     "pts": [
      "Completely <b>informal notations such as flowcharts</b>, which are closer to the programming language, are <b>inadequate</b> vehicles for formulating and expressing system design.",
      "Design notations that are <b>superior to flowcharts</b>: <b>data flow diagram, HIPO charts, structure diagrams, design description language</b>.",
      "<b>HIPO</b> stands for Hierarchy plus Input-Process-Output ‡. The slides only name it.",
      "There is <b>no single notation</b> which is ideally suited to the expression of a software design.",
      "<b>DFDs and structure charts</b> are used to describe <b>high-level system design</b>, whereas the <b>design description language</b> is used to describe <b>control and detailed design operations</b>."
     ],
     "table": [
      [
       "Notation",
       "Describes",
       "Form"
      ],
      [
       "Data flow diagram",
       "High-level: how data input is transformed to be output",
       "Annotated arrows and bubbles"
      ],
      [
       "Structure chart",
       "High-level: the programming system as a hierarchy of parts",
       "Tree of rectangles"
      ],
      [
       "Design description language",
       "Control and detailed design operations",
       "Formal text"
      ]
     ]
    },
    {
     "h": "Data-flow diagram in the older slides",
     "pts": [
      "DFD's document describes <b>how data input is transformed to be output</b>, with <b>each stage</b> in the diagram representing <b>distinct transformation</b>.",
      "<b>The famous trap:</b> the finals write \"with <b>one</b> stage in the diagram representing distinct transformation\". That is <b>false</b>: the word is <b>each</b>.",
      "It is made up of <b>three components</b>: <b>annotated arrows</b>, <b>annotated bubbles</b>, and the <b>operators * and +</b>.",
      "<b>Arrows</b> carry the name of the data, <b>bubbles</b> carry the name of the transformation. In the two figures <b>+</b> joins data items that travel together on one arrow, for example \"Pension deduction + SS number\". The slides do not explain <b>*</b>; in the usual notation it means that both flows are needed (AND) ‡.",
      "DFD should <b>not include control information or sequencing information</b>.",
      "<b>MCQ \"Data-flow diagram document describes\": data input.</b> This is the answer of the doctors' key; \"sequencing information\" and \"control information\" are exactly what a DFD must not include."
     ]
    },
    {
     "h": "Example: payroll system DFD",
     "pts": [
      "<b>Drawing style of this figure:</b> round-edged rectangles are the processes, plain rectangles are the files and tables, arrows carry the data. It came in the final 2024/2025 for 5 marks.",
      "<b>Input side:</b> Read employee record and Read monthly pay data both feed Validate employee data.",
      "<b>Centre:</b> Compute salary takes the valid employee record, and reads Monthly pay rates and Tax tables.",
      "<b>Output side:</b> five arrows leave Compute salary, one to each of five processes: tax, pension, payslip, bank, social security. Four of them write a file; the payslip goes to the PRINTER.",
      "<b>To remember it:</b> 2 reads, 1 validate, 1 compute, 5 outputs = <b>9 processes</b>."
     ],
     "table": [
      [
       "Process",
       "In",
       "Out"
      ],
      [
       "Read employee record",
       "Employee records (file)",
       "decoded employee record"
      ],
      [
       "Read monthly pay data",
       "Monthly pay data (file)",
       "pay information"
      ],
      [
       "Validate employee data",
       "decoded employee record; pay information",
       "valid employee record"
      ],
      [
       "Compute salary",
       "valid employee record; Monthly pay rates (file); Tax tables (file)",
       "the five flows below"
      ],
      [
       "Write tax transaction",
       "tax deduction + SS number + tax office",
       "Tax transactions (file)"
      ],
      [
       "Write pension data",
       "pension deduction + SS number",
       "Pension data (file)"
      ],
      [
       "Print payslip",
       "employee data + deductions",
       "PRINTER"
      ],
      [
       "Write bank transaction",
       "net payment + bank account info.",
       "Bank transactions (file)"
      ],
      [
       "Write social security data",
       "social security deduction + SS number",
       "Social security data (file)"
      ]
     ],
     "fig": [
      "se-7-payroll"
     ],
     "figAt": {
      "se-7-payroll": 4
     },
     "figH": {
      "se-7-payroll": "Draw the payroll DFD step by step"
     }
    },
    {
     "h": "Example: order processing DFD",
     "pts": [
      "The order details and a <b>blank order form</b> come in; the form is completed, validated (signed) and recorded.",
      "From <b>Record order</b> the data goes three ways: order details to the Orders file, and the signed order form to Send to supplier and to Adjust available budget.",
      "<b>Send to supplier</b> gives the <b>checked and signed order + order notification</b>. <b>Adjust available budget</b> writes the <b>order amount + account details</b> to the Budget file.",
      "The diagram does <b>not</b> say whether the supplier or the budget is handled first: that would be sequencing information."
     ],
     "table": [
      [
       "Process",
       "In",
       "Out"
      ],
      [
       "Complete order form",
       "order details + blank order form",
       "completed order form"
      ],
      [
       "Validate order",
       "completed order form",
       "signed order form"
      ],
      [
       "Record order",
       "signed order form",
       "signed order form (two arrows); order details to Orders file"
      ],
      [
       "Send to supplier",
       "signed order form",
       "checked and signed order + order notification"
      ],
      [
       "Adjust available budget",
       "signed order form",
       "order amount + account details to Budget file"
      ]
     ],
     "fig": [
      "se-7-order"
     ],
     "figAt": {
      "se-7-order": 3
     },
     "figH": {
      "se-7-order": "The order form travels"
     }
    },
    {
     "h": "Structure charts",
     "pts": [
      "Structure charts describe the <b>programming system as a hierarchy of parts</b> and display them graphically, <b>as a tree</b>. (The slide prints \"display the graphically\".)",
      "They document how <b>elements of a data flow diagram</b> can be implemented as a <b>hierarchy of program units</b>.",
      "The structure chart shows <b>relationships between program units</b> <b>without</b> including any information about the <b>order of activation</b> of these units.",
      "<b>Three symbols:</b> (1) a <b>rectangle</b> annotated with the name of the unit; (2) an <b>arrow</b> connecting these rectangles; (3) a <b>circled arrow</b> annotated with the name of data passed to and from elements in the structure chart.",
      "A <b>major problem</b> facing the software engineer is how to derive the <b>most appropriate structure chart from a data flow diagram</b>.",
      "<b>Our example ‡</b> (above): the payroll DFD as a structure chart. The words after \"data:\" are what the circled arrows would carry. Each line is one rectangle, and a unit is drawn under the unit that uses it. The three units under the top are input, transform and output."
     ],
     "code": "Payroll system\n|-- Get valid employee\n|   |-- Read employee record\n|   |-- Read monthly pay data\n|   \\-- Validate employee data\n|-- Compute salary\n\\-- Write results\n    |-- Write tax transaction\n    |-- Write pension data\n    |-- Print payslip\n    |-- Write bank transaction\n    \\-- Write social security data\ndata: valid employee record\n  up from Get valid employee,\n  then down to Compute salary\ndata: deductions, net payment\n  up from Compute salary,\n  then down to Write results",
     "fig": [
      "se-7-chart"
     ],
     "figAt": {
      "se-7-chart": 5
     },
     "figH": {
      "se-7-chart": "The payroll DFD becomes a structure chart"
     }
    },
    {
     "h": "Design description language (DDL)",
     "pts": [
      "The <b>lowest level</b> of a software design is best described using some <b>formal language</b>.",
      "A high level language (<b>Ada or Pascal</b>) may also be used, with the <b>advantage</b> that the design will be <b>executable</b>.",
      "<b>Disadvantages of that approach:</b> (1) high level languages are <b>not readily extended to include new concepts</b>; (2) representation of some intuitively simple high level constructs sometimes becomes <b>detailed and confused</b>; (3) the designer will be <b>influenced by the language constructs</b>.",
      "Also, <b>repeating the implementation</b> of a design specified in a programming language is difficult to carry out in another higher-level language.",
      "<b>Conclusion:</b> rather than using an existing programming language as a vehicle for design expression, a better alternative is to use a <b>design description language (DDL)</b>.",
      "<b>Slide misprints ‡:</b> \"Hill's are not ready extended to include now concepts\" means \"HLLs are not readily extended to include new concepts\". And do not mix this DDL with the <b>data definition language</b> of the database course."
     ]
    },
    {
     "h": "Top-down design: abstraction, the five stages, four types of data flow",
     "pts": [
      "The design of software <b>cannot be formulated as a set of rules</b>. Nevertheless, a <b>systematic design methodology</b> simplifies the design process and results in software which is <b>understandable, verifiable and reliable</b>.",
      "Top-down design makes use of the most fundamental human problem solving facility: <b>abstraction</b>. Abstraction is the process of <b>stripping an idea of its concrete accompaniments</b>: the idea is considered as an abstract entity without details of how that entity is actually realized. (The slide prints \"stripping and idea of its concert accompaniments\" ‡.)",
      "<b>The formulation and description of a software design</b> involves five stages. <b>(1)</b> Study and understand the problem. <b>(2)</b> Identify gross features of at least one possible solution. <b>(3)</b> Construct a data flow diagram showing gross data transformations in the system. <b>(4)</b> Construct a structure chart showing the program units involved in the solution. <b>(5)</b> Describe each abstraction used in the solution in a description language.",
      "In stage 4 the slide prints \"<b>problem</b> units\"; \"program units\" is meant ‡, as in the definition of the structure chart.",
      "<b>The doctors' revision sheets</b> give under the same title the other list (section 1): establish subsystems, decompose into components, interacting sub components, refine, specify algorithms. In the exam write the five stages of this section first, then add the other list.",
      "The <b>transformation of a DFD to a structure chart</b> is a very important step. The aim is a design where program units exhibit a <b>high degree of cohesion</b> and a <b>low degree of coupling</b>.",
      "Finding a loosely coupled, highly cohesive unit is simplified if units are considered to deal with one of <b>four types of data flow</b>: <b>input, output, transform flow and coordinate flow</b>.",
      "<b>In payroll ‡:</b> Read employee record = input; Compute salary = transform; Write bank transaction = output; the main payroll unit that calls the others = coordinate."
     ],
     "fig": [
      "se-7-stages"
     ],
     "figAt": {
      "se-7-stages": 2
     },
     "figH": {
      "se-7-stages": "Five stages, one payroll system"
     }
    },
    {
     "h": "Object-oriented design",
     "pts": [
      "In object-oriented design the software components are seen as <b>objects rather than functions</b>. Each object has an associated <b>set of permitted operations</b>.",
      "Objects communicate by <b>message passing</b>, where the message usually includes an <b>instruction to activate a particular function</b>.",
      "It was founded on the idea of using <b>information hiding</b> as the principal criterion for decomposing, and the notion of <b>abstract data types</b>.",
      "<b>A combination of strategies is probably necessary:</b> functional and object-oriented design <b>complement each other</b>, and each is applicable at different stages in the system design.",
      "<b>Example, a modern civilian airliner:</b> its software systems may be the navigation system, the radar system, the external communication system, the instrument display system and the engine control system. At the top level we naturally think of these as interacting objects ‡.",
      "<b>In summary</b>, an object-oriented approach seems the most natural at the <b>highest and lowest levels</b> of system design. At these levels it may lead to <b>higher component coherence</b> (cohesion) and <b>lower component coupling</b>, which lead to a <b>maintainable</b> design. (The slide prints \"maintenance design\" ‡.)",
      "Large software systems are such complex objects that it is <b>unwise to adopt any single, dogmatic approach</b> to building them."
     ]
    },
    {
     "h": "Design validation: verification, validity, design reviews",
     "pts": [
      "<b>Why validate the design?</b> Undetected errors and omissions are carried forward to the implementation phase; if they are not detected until <b>system testing</b> they can be <b>extremely expensive to correct</b>.",
      "<b>Two objects (aims):</b> (1) to show that the software design is <b>\"correct\"</b>: this process is sometimes called <b>verification</b>; (2) to show that the software is <b>valid</b>: the design <b>meets the requirements in full</b>.",
      "<b>Aim 1, how:</b> verification of design correctness is best achieved by providing a <b>mathematical proof</b> that each software fragment is correct. The formal verification of a design is <b>expensive</b>.",
      "<b>Proof on the detailed design or on the implementation?</b> It is arguable, and depends to some extent on the programming language. For a language like <b>Ada</b>, proving the <b>implementation</b> is usually the best approach. For a language like <b>C</b>, the proof process is best applied to the <b>detailed software design</b>.",
      "<b>Mathematical verification</b> of software design correctness is a <b>difficult and expensive</b> process. The exams change one of the two words (\"easy and expensive\"): false.",
      "<b>Informal way:</b> correctness can be demonstrated by presenting an <b>argument explaining why a program is correct</b>. This technique is much <b>easier, quicker and cheaper</b> than formal verification methods.",
      "<b>Aim 2, how:</b> by the use of <b>design reviews</b>. At a design review, a set of requirements and the design to meet these requirements are <b>studied and compared</b>.",
      "During a design review the designer's work is <b>scrutinized by a team of reviewers</b> with the intention of finding out the <b>current state</b> of the software design. The design review could be <b>informal, formal and management product review</b>.",
      "<b>Slide misprints ‡:</b> \"providing the implementation\" = proving the implementation; \"demented in an informal way by processing an argument\" = demonstrated in an informal way by presenting an argument."
     ],
     "fig": [
      "se-7-validate"
     ],
     "figAt": {
      "se-7-validate": 7
     },
     "figH": {
      "se-7-validate": "Is it correct? Is it valid?"
     }
    },
    {
     "h": "Environment and implementation phenomena (longer slides)",
     "pts": [
      "<b>Gunter et al.</b> write about the phenomenon in the <b>environment</b> (world) and the phenomenon in the <b>implementation</b> (machine). A phenomenon can be <b>visible or hidden</b>.",
      "The <b>user-oriented requirements</b> may be expressed in terms of the phenomenon, hidden or visible, from the <b>environment</b>.",
      "The specification that will be used as the basis for development must <b>sit between the environment and the implementation</b> and must be expressed in terms of a <b>visible phenomenon from each</b>. It is the starting point for design and is called the <b>development specification</b>.",
      "<b>Library example:</b> the <b>physical book</b> is environment-hidden: the system never knows about the book. The librarian really scans a <b>bar code</b>, which is environment-visible; it is not the ISBN, because it has to reflect possible multiple copies of a single book. The implementation probably uses a different <b>internal identifier or pointer</b>: it is implementation-hidden.",
      "So the development specification is written in terms of the <b>bar code</b>; neither the physical book nor the internal identifier should be mentioned in it.",
      "<b>Face recognition example:</b> a camera and a door lock keep non-employees out; when a person tries to turn the door handle, the system takes an image and compares it with the images of current employees. The slide asks to classify four events (its list skips number 3) and prints <b>no answer; the table has our solution ‡</b>.",
      "<b>Why:</b> the system reacts to the handle, so that event is visible to it. Nobody tells the system that an employee has a twin. The door is unlocked by the machine and people can see it. The number of similarities exists only inside the matching algorithm."
     ],
     "table": [
      [
       "Event",
       "Where",
       "Visible or hidden"
      ],
      [
       "1. A person tries to turn the door handles",
       "Environment",
       "Visible"
      ],
      [
       "2. The door is unlocked by the system",
       "System (implementation)",
       "Visible"
      ],
      [
       "4. An employee has an identical twin",
       "Environment",
       "Hidden"
      ],
      [
       "5. An image has the minimal number of similarities for the matching algorithm",
       "System (implementation)",
       "Hidden"
      ]
     ],
     "fig": [
      "se-7-phenomena"
     ],
     "figAt": {
      "se-7-phenomena": 6
     },
     "figH": {
      "se-7-phenomena": "From the world to the machine"
     }
    },
    {
     "h": "Object models and interface specification (longer slides)",
     "pts": [
      "<b>Object models</b> structure the system into a set of <b>loosely coupled objects with well-defined interfaces</b>. Object-oriented decomposition is concerned with identifying <b>object classes, their attributes and operations</b>. When implemented, objects are created from these classes, and some <b>control model</b> is used to coordinate object operations.",
      "<b>Invoice processing system (figure):</b> Customer (customer#, name, address, credit period), Payment and Receipt (each: invoice#, date, amount, customer#), Invoice (invoice#, date, amount, customer; operations issue(), sendReminder(), acceptPayment(), sendReceipt()). Dashed arrows: Payment to Invoice, Invoice to Customer, Invoice to Receipt.",
      "<b>Library example:</b> design the classes from the data items of the object model; data design and architectural phases are combined, and the concentration is on the loan and checkout functionality. The first figure has library, patron, book, loan, copy; the designed classes are in the table above.",
      "<b>Lines in the designed figure:</b> library is connected to patron and bookcopy, and loan is connected to patron and bookcopy.",
      "<b>Object model advantages:</b> (1) objects are loosely coupled, so their implementation can be modified without affecting other objects; (2) the objects may reflect real-world entities; (3) OO implementation languages are widely used. <b>However</b>, object interface changes may cause problems, and complex entities may be hard to represent as objects.",
      "<b>Interface specification:</b> a specification of the <b>external behavior of a module</b>. In an OO model it is often the <b>signatures of the public methods</b> and the <b>semantics</b> associated with the methods.",
      "<b>Example, borrow:</b> both patron and bookcopy have a borrow method, and the class diagram does not say which one creates the instance of loan. The interfaces above make it clear: <code>patron::borrow</code> takes an isbn and returns 1 when the <b>loan instance is created</b>; <code>bookcopy::borrow</code> takes a <b>loannumber</b>, so the loan already exists."
     ],
     "table": [
      [
       "Class",
       "Attributes",
       "Operations"
      ],
      [
       "library",
       "(none shown)",
       "borrow, return"
      ],
      [
       "patron",
       "patronid, name, address, loannumber list",
       "borrow, return"
      ],
      [
       "loan",
       "loannumber, isbn, patronid, status, due date",
       "update status"
      ],
      [
       "bookcopy",
       "isbn, copynumber, title, author, status, loannumber",
       "borrow, check in"
      ]
     ],
     "code": "method patron::borrow\n  input parameters - isbn\n  return type - int\n     0 if book is not available\n     1 if book is available and loan\n       instance created successfully\n    -1 if error condition\nmethod bookcopy::borrow\n  input parameter - loannumber\n  return type - int\n     0 if bookcopy is not available\n     1 if bookcopy updated successfully",
     "fig": [
      "se-7-borrow"
     ],
     "figAt": {
      "se-7-borrow": 6
     },
     "figH": {
      "se-7-borrow": "Who creates the loan?"
     }
    },
    {
     "h": "Client-server model, reference architectures, OSI (longer slides)",
     "pts": [
      "<b>Client-server model:</b> a <b>distributed system model</b> which shows how data and processing is distributed across a range of components. Three parts: a set of <b>stand-alone servers</b> which provide specific services such as printing and data management; a set of <b>clients</b> which call on these services; a <b>network</b> which allows clients to access servers.",
      "<b>Film and picture library (figure):</b> Clients 1 to 4 reach four servers over the Internet: Catalogue server (library catalogue), Video server (film clip files), Picture server (digitised photographs), Web server (film and photo info).",
      "<b>Advantages:</b> (1) distribution of data is straightforward; (2) makes effective use of networked systems, may require cheaper hardware; (3) easy to add new servers or upgrade existing servers.",
      "<b>Disadvantages:</b> (1) no shared data model, so sub-systems use different data organisation and data interchange may be inefficient; (2) redundant management in each server; (3) no central register of names and services: it may be hard to find out what servers and services are available.",
      "<b>Reference architectures:</b> architectural models may be specific to some application domain. Two types of domain-specific model: <b>generic</b> and <b>reference</b> (table above).",
      "A reference model may be used as a <b>basis for system implementation</b> or to <b>compare different systems</b>. It acts as a <b>standard</b> against which systems can be evaluated.",
      "<b>OSI</b> is a <b>layered model for communication systems</b>, and the example of a reference model: 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data link, 1 Physical, over the communications medium. In the figure the two end systems have all seven layers, and the node between them has only layers 1 to 3."
     ],
     "table": [
      [
       "",
       "Generic model",
       "Reference model"
      ],
      [
       "Comes from",
       "Abstraction from a number of real systems",
       "Study of the application domain, not existing systems"
      ],
      [
       "Level",
       "Encapsulates the principal characteristics of these systems",
       "More abstract, idealised"
      ],
      [
       "Direction",
       "Usually bottom-up",
       "Top-down"
      ]
     ],
     "fig": [
      "se-7-osi"
     ],
     "figAt": {
      "se-7-osi": 6
     },
     "figH": {
      "se-7-osi": "Seven layers at the ends, three in the middle"
     }
    }
   ],
   "cards": [
    [
     "Classification of software design methodologies",
     "(1) Top-Down functional design. (2) Object oriented design."
    ],
    [
     "Complete: each program may then be designed in terms (slide: forms) of ...",
     "interacting sub components."
    ],
    [
     "Two views of a compiler",
     "Functional: a set of functional transformations with information passed from one function to another. The other view: object-oriented."
    ],
    [
     "Why are flowcharts inadequate for system design?",
     "They are completely informal and closer to the programming language."
    ],
    [
     "Design notations superior to flowcharts",
     "Data flow diagram, HIPO charts, structure diagrams, design description language."
    ],
    [
     "Which notation for high-level design, which for detailed design?",
     "DFDs and structure charts: high-level system design. DDL: control and detailed design operations."
    ],
    [
     "DFD document describes",
     "How data input is transformed to be output, with EACH stage in the diagram representing distinct transformation."
    ],
    [
     "Three components of a DFD (older slides)",
     "Annotated arrows, annotated bubbles, and the operators * and +."
    ],
    [
     "What must a DFD not include?",
     "Control information or sequencing information."
    ],
    [
     "Structure charts",
     "Describe the programming system as a hierarchy of parts and display it graphically as a tree, with no information about the order of activation of the units."
    ],
    [
     "Three symbols of a structure chart",
     "Rectangle (name of the unit), arrow (connects rectangles), circled arrow (name of data passed to and from elements)."
    ],
    [
     "Three disadvantages of a high level language as design notation",
     "Not readily extended to include new concepts; simple constructs become detailed and confused; the designer is influenced by the language constructs."
    ],
    [
     "Abstraction",
     "The process of stripping an idea of its concrete accompaniments: an abstract entity without details of how it is realized."
    ],
    [
     "Formulation and description of a design: five stages",
     "Study and understand the problem; identify gross features of a solution; construct a DFD; construct a structure chart; describe each abstraction in a description language."
    ],
    [
     "Four types of data flow for program units",
     "Input, output, transform flow, coordinate flow."
    ],
    [
     "Object-oriented design is founded on",
     "Information hiding as the criterion for decomposing, and the notion of abstract data types. Objects communicate by message passing."
    ],
    [
     "Two aims of design validation",
     "(1) Show that the design is \"correct\" (verification). (2) Show that it is valid: it meets the requirements in full."
    ],
    [
     "Mathematical verification of design correctness",
     "A difficult and expensive process. An informal argument is easier, quicker and cheaper."
    ],
    [
     "Design review",
     "A set of requirements and the design to meet them are studied and compared by a team of reviewers. Informal, formal or management product review."
    ],
    [
     "Development specification",
     "Sits between the environment and the implementation, expressed in visible phenomena from each. Library: the bar code."
    ],
    [
     "Client-server model: three parts",
     "Stand-alone servers with specific services, clients which call on these services, and a network."
    ],
    [
     "Generic model or reference model?",
     "Generic: abstraction from real systems, usually bottom-up. Reference: from a study of the domain, more abstract, top-down (OSI)."
    ]
   ],
   "qa": [
    [
     "Explain the formulation and description of a software design.",
     "(1) Study and understand the problem. (2) Identify gross features of at least one possible solution. (3) Construct a data flow diagram showing gross data transformations in the system. (4) Construct a structure chart showing the program units involved in the solution. (5) Describe each abstraction used in the solution in a description language. Then add the stages of the introduction: establish the subsystems; decompose each into components and specify them; design each program as interacting sub components; refine each component; specify the algorithms in detail.",
     "Exam 2023/2024, 2022/2023"
    ],
    [
     "What is the purpose of validating a software design?",
     "Undetected errors and omissions are carried forward to the implementation phase, and if they are not detected until system testing they can be extremely expensive to correct. Validation is intended to achieve two objects: first, to show that the software design is \"correct\", which is sometimes called verification; second, to show that the software is valid, that is, that the design meets the requirements in full.",
     "Revision sheet"
    ],
    [
     "Draw a payroll system DFD (describe the drawing).",
     "Employee records go to Read employee record, which gives the decoded employee record. Monthly pay data goes to Read monthly pay data, which gives pay information. Both enter Validate employee data, which gives the valid employee record to Compute salary. Compute salary also reads Monthly pay rates and Tax tables. Five flows leave it: tax deduction + SS number + tax office to Write tax transaction; pension deduction + SS number to Write pension data; employee data + deductions to Print payslip; net payment + bank account info to Write bank transaction; social security deduction + SS number to Write social security data. Four write files, the payslip goes to the printer.",
     "Exam 2024/2025"
    ],
    [
     "What is a data-flow diagram, what are its components, and what must it not include?",
     "The DFD document describes how data input is transformed to be output, with each stage in the diagram representing distinct transformation. It is made up of three components: annotated arrows, annotated bubbles, and the operators * and +. It should not include control information or sequencing information.",
     "Revision sheet"
    ],
    [
     "What does a structure chart describe, and which symbols are used to draw it?",
     "It describes the programming system as a hierarchy of parts and displays it graphically as a tree. It documents how elements of a DFD can be implemented as a hierarchy of program units, and shows relationships between the units without the order of activation. Symbols: a rectangle annotated with the name of the unit; an arrow connecting the rectangles; a circled arrow annotated with the name of data passed to and from elements."
    ],
    [
     "Why is a design description language better than a programming language for expressing a design?",
     "A language such as Ada or Pascal makes the design executable, but: high level languages are not readily extended to include new concepts; intuitively simple constructs sometimes become detailed and confused; the designer is influenced by the language constructs; and repeating the implementation in another high level language is difficult. So a design description language is a better alternative."
    ],
    [
     "Classify the four events of the face recognition door system: environment or system, hidden or visible.",
     "A person tries to turn the door handle: environment, visible. The door is unlocked by the system: system, visible. An employee has an identical twin: environment, hidden. An image has the minimal number of similarities for the matching algorithm: system, hidden. (Our solution ‡; the slide gives none.)",
     "Lecture example"
    ],
    [
     "State the advantages and disadvantages of the client-server model.",
     "Advantages: distribution of data is straightforward; it makes effective use of networked systems and may require cheaper hardware; it is easy to add new servers or upgrade existing ones. Disadvantages: no shared data model, so sub-systems use different data organisation and data interchange may be inefficient; redundant management in each server; no central register of names and services, so it may be hard to find out what servers and services are available."
    ]
   ],
   "quiz": [
    {
     "q": "Structure charts don't describe the programming system as a hierarchy of parts and display the graphically, as a tree.",
     "o": [
      [
       "True",
       "The word \"don't\" was added; the slide says that structure charts DO describe the system as a hierarchy of parts."
      ],
      [
       "False",
       "Correct. The lecture sentence has no \"not\": structure charts describe the programming system as a hierarchy of parts, shown as a tree."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "Library system: how is the bar code on a book classified?",
     "o": [
      [
       "Environment-hidden",
       "This is the physical book: the system never knows about the book itself."
      ],
      [
       "Implementation-hidden",
       "This is the internal identifier or pointer that the program uses for the book data."
      ],
      [
       "Environment-visible",
       "Correct. The bar code is in the world, and the system sees it when the librarian scans it."
      ],
      [
       "Neither environment nor implementation",
       "Every phenomenon in this method belongs to the environment or to the implementation."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Face recognition door system: \"An employee has an identical twin.\" This event is",
     "o": [
      [
       "In the environment and visible",
       "Visible would mean that the system can sense it, as it senses the turning of the handle."
      ],
      [
       "In the system and visible",
       "The unlocking of the door is of this kind; a twin is not made by the system."
      ],
      [
       "In the environment and hidden",
       "Correct. It is a fact of the world, and nothing tells the system about it."
      ],
      [
       "In the system and hidden",
       "The number of similarities in the matching algorithm is of this kind."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "In the borrow interfaces of the library example, which method creates the instance of loan?",
     "o": [
      [
       "patron::borrow",
       "Correct. Its return value 1 means that the book is available and the loan instance was created successfully."
      ],
      [
       "bookcopy::borrow",
       "It takes a loannumber as input, so the loan exists before it is called; it only updates the copy."
      ],
      [
       "bookcopy::check in",
       "Check in belongs to returning a copy; its interface is not part of the example."
      ],
      [
       "loan::update status",
       "It changes the status of a loan that already exists."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "In the payroll system DFD, which two files are read by Compute salary?",
     "o": [
      [
       "Employee records and Monthly pay data",
       "These two are read at the start by the two Read processes."
      ],
      [
       "Tax transactions and Pension data",
       "These two are written at the end; they are outputs."
      ],
      [
       "Bank transactions and Tax tables",
       "Tax tables is right, but Bank transactions is written by Write bank transaction."
      ],
      [
       "Monthly pay rates and Tax tables",
       "Correct. Both rectangles have an arrow into Compute salary, beside the valid employee record."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "In the order processing DFD, what is written to the Budget file?",
     "o": [
      [
       "Order details only",
       "Order details go from Record order to the Orders file."
      ],
      [
       "Order amount + account details",
       "Correct. Adjust available budget receives the signed order form and writes these two items."
      ],
      [
       "Checked and signed order + order notification",
       "This leaves Send to supplier and goes to the supplier."
      ],
      [
       "Order details + blank order form",
       "This is the input at the start of the diagram, to Complete order form."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Which notation is best suited to describe control and detailed design operations?",
     "o": [
      [
       "Data flow diagram",
       "A DFD describes high-level design and must not include control information."
      ],
      [
       "Design description language",
       "Correct. DFDs and structure charts serve the high level; the DDL describes control and details."
      ],
      [
       "Structure chart",
       "It describes high-level design and does not even give the order of activation."
      ],
      [
       "Flowchart",
       "The slide calls flowcharts inadequate for expressing system design."
      ]
     ],
     "a": 1
    },
    {
     "q": "What are the three components of a DFD in the older slides?",
     "o": [
      [
       "Rectangles, arrows, circled arrows",
       "These are the three symbols of a structure chart."
      ],
      [
       "Input, process, output",
       "These are the three parts of the input-process-output model of a system."
      ],
      [
       "Classes, attributes, operations",
       "These belong to an object model, not to a DFD."
      ],
      [
       "Annotated arrows, annotated bubbles, the operators * and +",
       "Correct. This is the list of the slide \"Data-flow diagram (DFD)\"."
      ]
     ],
     "a": 3
    },
    {
     "q": "What does a circled arrow show in a structure chart?",
     "o": [
      [
       "The name of data passed to and from elements",
       "Correct. The circled arrow is annotated with the name of the data that moves between units."
      ],
      [
       "The order in which units are activated",
       "A structure chart has no information about the order of activation."
      ],
      [
       "A loop that repeats a unit",
       "Loops are control information, and the slide gives no symbol for them."
      ],
      [
       "The name of the program unit",
       "The name of the unit is written in the rectangle."
      ]
     ],
     "a": 0
    },
    {
     "q": "After studying the problem and identifying gross features of a solution, what is the next stage of formulating a design?",
     "o": [
      [
       "Construct a structure chart",
       "This is stage 4; it is derived from the data flow diagram."
      ],
      [
       "Describe each abstraction in a description language",
       "This is the last stage, after the program units are known."
      ],
      [
       "Construct a data flow diagram",
       "Correct. Stage 3 is a DFD showing gross data transformations in the system."
      ],
      [
       "Prove the correctness of each fragment",
       "This is part of design validation, not of the five stages."
      ]
     ],
     "a": 2
    },
    {
     "q": "A unit in a program only calls the other units and passes their results on. Which type of data flow does it deal with?",
     "o": [
      [
       "Transform flow",
       "A transform unit changes data into other data, such as Compute salary."
      ],
      [
       "Input flow",
       "An input unit brings data into the program."
      ],
      [
       "Coordinate flow",
       "Correct. Its job is to manage other units; the other three types are input, output and transform flow."
      ],
      [
       "Output flow",
       "An output unit sends the results out, such as Write bank transaction."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which process shows that a design meets the requirements in full?",
     "o": [
      [
       "Design review",
       "Correct. The requirements and the design are studied and compared, which is the way to reach the second aim."
      ],
      [
       "Mathematical proof of each fragment",
       "A proof shows that the design is correct (verification), which is the first aim."
      ],
      [
       "Refinement of each component",
       "Refinement adds details to the design; it compares nothing with the requirements."
      ],
      [
       "Execution of the DFD",
       "A DFD is a drawing and cannot be executed."
      ]
     ],
     "a": 0
    },
    {
     "q": "For which case does the slide advise applying the proof to the detailed design rather than to the implementation?",
     "o": [
      [
       "When the implementation language is Ada",
       "For a language like Ada, proving the implementation is usually the best approach."
      ],
      [
       "When the design is object oriented",
       "The slide decides by the programming language, not by the design method."
      ],
      [
       "When the review is informal",
       "The type of review concerns the second aim and has no effect on the place of the proof."
      ],
      [
       "When the implementation language is C",
       "Correct. For a language like C the proof process is best applied to the detailed software design."
      ]
     ],
     "a": 3
    },
    {
     "q": "Undetected design errors are cheap to correct during system testing.",
     "o": [
      [
       "True",
       "The slide says the opposite: at system testing they can be extremely expensive to correct."
      ],
      [
       "False",
       "Correct. Errors carried forward and found only in system testing can be extremely expensive to correct."
      ]
     ],
     "a": 1
    },
    {
     "q": "In object-oriented design, objects communicate by message passing.",
     "o": [
      [
       "True",
       "Correct. The message usually includes an instruction to activate a particular function."
      ],
      [
       "False",
       "This is the sentence of the slide: objects communicate by message passing."
      ]
     ],
     "a": 0
    },
    {
     "q": "Data-flow diagram (DFD) document describes how data input is transformed to be output, with one stage in the diagram representing distinct transformation.",
     "o": [
      [
       "True",
       "True is wrong because every bubble in the diagram is a transformation, not only one stage of it."
      ],
      [
       "False",
       "Correct. False. The slide says \"with EACH stage in the diagram representing distinct transformation\" (L7). One word was changed."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2023/24 First term, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "Data-flow diagram document describes",
     "o": [
      [
       "Data input",
       "Correct. The slide says the DFD document \"describes how data input is transformed to be output\" and that a DFD \"should not include control information or sequencing information\" (L7)."
      ],
      [
       "Sequencing information",
       "The slide says a DFD should not include sequencing information: it does not show the order of the steps."
      ],
      [
       "Control information",
       "The slide says a DFD should not include control information; a flowchart shows control."
      ],
      [
       "Operations",
       "The slide speaks of data input and its transformation. Operations are the methods of a class, in object-oriented design."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term, Exam 2023/24 First term, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "Classification of Software Design Methodologies",
     "o": [
      [
       "Top-Down functional design",
       "Correct. The slide \"Classification of Software Design Methodologies\" has two items: top-down functional design and object oriented design (L7). Only the first is among the options."
      ],
      [
       "Down-top functional design",
       "There is no \"down-top functional design\" in the slide; its second item is object oriented design."
      ],
      [
       "Data flow diagram",
       "A data flow diagram is a design notation, not a methodology."
      ],
      [
       "Structure diagrams",
       "Structure diagrams are a design notation, not a methodology."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term, Exam 2023/24 First term, Exam 2022/23"
    },
    {
     "q": "Each program may then be designed in forms of",
     "o": [
      [
       "Interacting sub components",
       "Correct. The slide says: \"Each program may then be designed in forms of interacting sub components\" (L7, Introduction)."
      ],
      [
       "Interacting sub data",
       "Data is what the components exchange; the slide does not split a program into sub data."
      ],
      [
       "Interacting sub function",
       "A function is a smaller unit inside a component; the slide uses the word components."
      ],
      [
       "Interacting sub modules",
       "\"Modules\" is close in meaning, but the slide sentence says sub components."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "Structure charts describe the programming system as a hierarchy of parts and display the graphically as a tree.",
     "o": [
      [
       "True",
       "Correct. True. It is the slide sentence (L7, Structure charts). \"Display the\" is a typing error for \"display them\", copied from the slide."
      ],
      [
       "False",
       "False is wrong because hierarchy and tree are exactly the words of the slide."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term"
    },
    {
     "q": "Mathematical verification of software design correctness is easy and expensive process.",
     "o": [
      [
       "True",
       "True is wrong because only half of it holds: it is expensive, but it is not easy. The informal argument is the easier one."
      ],
      [
       "False",
       "Correct. False. The slide says it is a DIFFICULT and expensive process (L7)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Spring term, Exam 2023/24 First term"
    },
    {
     "q": "Mathematical verification of software design correctness",
     "o": [
      [
       "Is a difficult and low-price process",
       "Difficult is right, but low-price is wrong: the slide says formal verification is expensive."
      ],
      [
       "Is an easy and expensive process",
       "Expensive is right, but easy is wrong: it needs a mathematical proof for each fragment."
      ],
      [
       "Is an easy and not expensive process",
       "Both words are wrong. Easier, quicker and cheaper describe the informal argument, not the mathematical proof."
      ],
      [
       "Is a difficult and expensive process",
       "Correct. The slide says: \"Mathematical verification of software design correctness is a difficult and expensive process\" (L7, Design validation)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 First term, Exam 2022/23"
    },
    {
     "q": "Structure charts describe",
     "o": [
      [
       "Structure diagrams",
       "Structure diagrams are another design notation in the same list, not what the chart describes."
      ],
      [
       "HIPO charts",
       "HIPO charts are another design notation in the same list."
      ],
      [
       "Programming system",
       "Correct. The slide says: \"Structure charts describe the programming system as a hierarchy of parts\" and display it graphically as a tree (L7)."
      ],
      [
       "Informal notation",
       "Informal notations, such as flowcharts, are what the slide calls inadequate for design."
      ]
     ],
     "a": 2,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 8,
   "title": "Programming Practice",
   "notes": [
    {
     "h": "What programming depends on (older slides)",
     "pts": [
      "This whole lecture is Chapter 6 of the <b>older slides</b>. The newest set does not contain it, but the older papers take questions from it word for word.",
      "Programming depends on three things: <b>individual skill</b>, <b>attention to detail</b>, and <b>knowledge of how to use the available tools in the best way</b>.",
      "The programmer must <b>understand the computer system</b>, know <b>some theory of programming</b>, and must <b>practice programming</b>.",
      "Programming is <b>practical</b>: it can only be learned by <b>experience</b>. The experience of others can be distilled into <b>guidelines</b> that help the programmer avoid some pitfalls."
     ]
    },
    {
     "h": "Programming methodology: top-down and bottom-up",
     "pts": [
      "<b>Top-down development</b> requires that the program structure be <b>hierarchical</b>. The <b>lowest level</b> in the system hierarchy is implemented using <b>basic programming language facilities</b>.",
      "<b>Bottom-up development</b> is the <b>converse</b> of this process. Implementation starts with the <b>lower levels</b>, and the system is built up until, finally, the <b>highest design level</b> is implemented.",
      "In bottom-up development the programmer creates <b>basic building blocks</b>, uses them to build <b>more complex blocks</b>, and these are used as building blocks for the higher levels of the system.",
      "Example (ours): a payroll program. Top-down: first write \"run payroll\", which calls \"read employees\", \"compute pay\", \"print slips\", then write each of those, down to plain statements. Bottom-up: first write \"add tax\", \"read one line\", \"format a number\", then join them until \"run payroll\" exists."
     ],
     "fig": [
      "se-8-build"
     ],
     "figAt": {
      "se-8-build": 3
     },
     "figH": {
      "se-8-build": "The same program, written from the top or from the bottom"
     }
    },
    {
     "h": "Top-down against bottom-up",
     "pts": [
      "Top-down <b>may be the superior methodology</b>, because it results in programs that are <b>more readable and more reliable</b> than those implemented using bottom-up techniques.",
      "Bottom-up tends to result in <b>local optimizations at the expense of system quality</b>. Reason: the programmer is never given the opportunity to <b>view the system as an entity</b>; it always appears as a <b>collection of parts</b>.",
      "For <b>small programs, which are hierarchical</b>, it is almost certainly true that a <b>top-down</b> approach results in the <b>most elegant, modifiable and reliable</b> programs."
     ],
     "table": [
      [
       "Point",
       "Top-down",
       "Bottom-up"
      ],
      [
       "Starts with",
       "the highest level",
       "the lower levels"
      ],
      [
       "Ends with",
       "the lowest level, written with basic language facilities",
       "the highest design level"
      ],
      [
       "Program structure",
       "must be hierarchical",
       "building blocks inside bigger blocks"
      ],
      [
       "How the programmer sees the system",
       "as one entity",
       "as a collection of parts"
      ],
      [
       "Result",
       "more readable, more reliable",
       "local optimizations at the expense of system quality"
      ],
      [
       "Best for",
       "small hierarchical programs",
       "service components used by others"
      ]
     ]
    },
    {
     "h": "Large systems and component reuse",
     "pts": [
      "In practice, <b>neither</b> a strict top-down <b>nor</b> a strict bottom-up approach is appropriate for <b>large system construction</b>.",
      "Step 1: <b>factor out</b> of the system those components that <b>provide services to other components</b>. This leaves a structure that is <b>approximately hierarchical</b>.",
      "Step 2: implement that structure in a <b>top-down way</b>, with the <b>service components implemented in advance or in parallel</b> with other development work.",
      "In future, software development will involve much more <b>component reuse</b>. So the main emphasis in programming will be on <b>component interconnections</b> rather than on program development."
     ],
     "fig": [
      "se-8-big"
     ],
     "figAt": {
      "se-8-big": 2
     },
     "figH": {
      "se-8-big": "A large system: factor out the services first"
     }
    },
    {
     "h": "Information hiding: the \"need to know\" principle",
     "pts": [
      "The principle of <b>\"need to know\"</b> should be adopted in programming to <b>control access to system data by program units</b>. (The slide prints \"need to known\", a typing slip ‡.)",
      "Each program unit should be allowed access <b>only to the program objects that are required to implement that unit's function</b>.",
      "Access to other objects should be denied by using the programming language to <b>conceal the existence</b> of those objects. <b>This is called information hiding.</b> (Words are missing in this slide sentence; \"should be denied\" is the meaning ‡.)",
      "Example in Java ‡: the field <code>cents</code> is <code>private</code>, so no other class can touch it. The code above prints 7.5. If the class later stores the balance in another way, <code>Main</code> does not change."
     ],
     "code": "class Account {\n  private int cents;\n  void pay(double p) {\n    cents += (int) Math.round(p * 100);\n  }\n  double balance() {\n    return cents / 100.0;\n  }\n}\npublic class Main {\n  public static void main(String[] a) {\n    Account x = new Account();\n    x.pay(5);\n    x.pay(2.5);\n    System.out.println(x.balance());\n  }\n}",
     "fig": [
      "se-8-hide"
     ],
     "figAt": {
      "se-8-hide": 3
     },
     "figH": {
      "se-8-hide": "Hidden or open: who can damage the data?"
     }
    },
    {
     "h": "Advantages of information hiding",
     "pts": [
      "The advantages of hiding unnecessary information are three. (1) <b>Hidden information will not be corrupted.</b>",
      "(2) <b>Programs are more secure, and may provide data independence.</b>",
      "(3) <b>Data representation may be changed without changing the program units which make use of that data.</b>",
      "In a language <b>without information hiding constructs</b>, a <b>much more disciplined approach</b> to programming is necessary if such constructs are to be <b>simulated</b>, as in <b>FORTRAN and Pascal</b>."
     ]
    },
    {
     "h": "Programming style",
     "pts": [
      "Program readability does <b>not just depend on language facilities</b>. The <b>style</b> in which a program is written <b>determines its readability</b>.",
      "Creating a readable and reliable program is a <b>creative process</b>. It is <b>impossible to lay down rigid rules</b> governing programming style, but a number of <b>guidelines</b> can be established which, if followed, improve readability.",
      "<b>Recognizing and avoiding error-prone language facilities</b>, and using facilities that allow <b>compile-time and run-time checks</b>, increases the overall <b>reliability</b> of a program. (The slide joins the two ideas in one unclear sentence ‡.)",
      "By following the guidelines it is possible to produce readable and understandable programs <b>in any programming language</b>."
     ]
    },
    {
     "h": "Program names",
     "pts": [
      "The objects in a program, such as <b>constants, variables, procedures, functions and types</b>, model <b>real-world entities</b>.",
      "Their names should be <b>closely related to</b> or, if practical, <b>identical to</b> the names of the real-world entities which are modeled.",
      "Poor programmers frequently choose names that are <b>short and therefore easy to type</b>. This often results in programs that are <b>almost incomprehensible</b>.",
      "Example (ours): <code>n = h * r;</code> says nothing, while <code>netPay = hoursWorked * hourlyRate;</code> explains itself."
     ],
     "fig": [
      "se-8-names"
     ],
     "figAt": {
      "se-8-names": 3
     },
     "figH": {
      "se-8-names": "Rename the variables and read again"
     }
    },
    {
     "h": "Programming environments",
     "pts": [
      "There are different <b>classes</b> of programming environment, such as <b>language-oriented environments</b> and <b>teaching environments</b>.",
      "The environment required to support the development of <b>large software systems</b> is sometimes called a <b>software engineering environment</b>.",
      "A software engineering environment provides a <b>consistent environment and a set of tools</b> to support <b>all stages of the software life cycle</b>, from <b>requirements definition to maintenance</b> and <b>software management</b>."
     ]
    },
    {
     "h": "Facilities of a programming environment",
     "pts": [
      "A programming environment might provide seven facilities. (1) <b>Communications software</b> linking the <b>development computer</b> to the computer on which the software is to execute (the <b>target machine</b>).",
      "(2) <b>Target machine simulators</b>: valuable when <b>microprocessor software</b> is being developed.",
      "(3) <b>Testing and debugging tools</b>: these might include <b>test drivers, dynamic and static program analysis</b>, and <b>test output analysis</b> programs.",
      "(4) <b>Test processing tools.</b> (5) <b>Requirement specification and analysis tools.</b>",
      "(6) <b>A computer-aided design system</b> to support some of the more <b>clerical aspects</b> of software design.",
      "(7) <b>Project management tools</b>: allow estimates of the <b>time</b> required for a project and the <b>cost</b> of the project to be made, and produce <b>management reports on the status of the project at any time</b>."
     ],
     "fig": [
      "se-8-env"
     ],
     "figAt": {
      "se-8-env": 5
     },
     "figH": {
      "se-8-env": "Seven facilities on one job"
     }
    },
    {
     "h": "Program portability",
     "pts": [
      "<b>Definition:</b> programs should be written so that they may be implemented under <b>more than one computer / operating system configuration</b>. The more machines on which a system is implemented, the <b>greater the potential market</b> for it.",
      "Three <b>techniques</b> for achieving portability. (1) <b>Emulating</b> one machine on another using <b>micro code</b>.",
      "(2) <b>Compiling</b> a program into some <b>abstract machine language</b>, then implementing that abstract machine on a variety of computers. (Java bytecode and the JVM work this way ‡.)",
      "(3) Using <b>preprocessors</b> to translate from one <b>dialect</b> of a programming language to another.",
      "The programming practice described here <b>reduces and isolates</b> the machine- and operating-system-dependent code in a program."
     ],
     "fig": [
      "se-8-port"
     ],
     "figAt": {
      "se-8-port": 3
     },
     "figH": {
      "se-8-port": "Three ways to run on another machine"
     }
    },
    {
     "h": "Rules for portable programs, and dependencies you cannot avoid",
     "pts": [
      "It is important that <b>documentation is ported along with the program</b>. This is known as <b>portability of documentation</b>.",
      "The program should <b>not rely on the existence of external agencies</b> to supply required functions; it should be <b>self-contained</b>.",
      "The work of implementing a program on more than a single system is <b>significantly increased</b> if <b>non-standard \"extensions\"</b> are used in the initial coding.",
      "It is <b>virtually impossible</b> to construct a program of any size without some machine dependencies. Examples: the <b>precision of numbers</b> depends on the machine word size; <b>access to backing store files</b> depends on the primitives of the operating system; the <b>character set</b> may not be identical on different machines.",
      "When a <b>standard high-level language</b> is used, portability problems fall into <b>two classes</b>: problems influenced by the <b>machine architecture</b>, and problems caused by <b>operating system dependencies</b>."
     ]
    },
    {
     "h": "Machine architecture dependencies and libraries",
     "pts": [
      "<b>Machine architecture dependencies:</b> different machines have different <b>word lengths</b>, different <b>character sets</b>, and different <b>techniques for representing integer and real numbers</b>.",
      "It is <b>extremely difficult</b> to program so that implicit dependencies on machine <b>word length</b> are avoided. Example ‡: the largest signed integer is 32767 in 16 bits and 2147483647 in 32 bits, so a counter that works on one machine can overflow on another.",
      "<b>Operating system dependencies:</b> the major problem areas are <b>libraries, files, input/output and job control</b>.",
      "A widely used operating system facility is the provision of <b>subroutines</b> available to all users for inclusion in their programs. Subroutine libraries fall into <b>two classes</b>: <b>standardized libraries</b> (routines associated with a <b>particular application</b>) and the <b>installation library</b> (routines <b>submitted by users at a particular installation</b>).",
      "<b>Re-use of existing software</b> should be encouraged whenever possible: it reduces the amount of code that must be <b>written, tested and documented</b>.",
      "There is a <b>trade-off</b>: the productivity advantage of libraries against the <b>dependence on the external environment</b> which this entails."
     ],
     "fig": [
      "se-8-word"
     ],
     "figAt": {
      "se-8-word": 1
     },
     "figH": {
      "se-8-word": "One counter on two word lengths"
     }
    },
    {
     "h": "Files and interactive input/output",
     "pts": [
      "A principal function of an operating system is to provide file system <b>primitive operations</b> which allow the user to <b>name, create, access, delete, protect and share</b> files. Each operating system provides them in a <b>different way</b>.",
      "Seven problems from file system <b>incompatibilities</b>. (1) The <b>convention for naming</b> files may differ. (2) The file system <b>structure</b> may differ. (3) Different schemes are used for <b>protecting</b> files.",
      "(4) Some systems <b>classify</b> files as data files, binary files, etc.; others consider all files to be <b>files of characters</b>. (5) Most systems restrict the user to a <b>maximum number of files in use at any time</b>.",
      "(6) There are a number of different <b>file structuring mechanisms</b> enforced by different systems. (7) Related to the file structure are the <b>random access primitives</b> supported by the system.",
      "<b>Interactive terminals:</b> in <b>UNIX</b> a terminal is considered a <b>special file</b>, and file access primitives are used to access it. In <b>other systems</b> terminals are <b>devices distinct from files</b>, with <b>special terminal access primitives</b>.",
      "To write <b>portable interactive programs</b>, the programmer must <b>isolate hardware-specific code in clearly defined procedures</b>. These procedures must be <b>rewritten</b> when the system is moved to another installation."
     ],
     "fig": [
      "se-8-isolate"
     ],
     "figAt": {
      "se-8-isolate": 5
     },
     "figH": {
      "se-8-isolate": "Move the program: how much must be rewritten?"
     }
    }
   ],
   "cards": [
    [
     "Programming depends on",
     "Individual skill, attention to detail, and knowledge of how to use the available tools in the best way."
    ],
    [
     "Top-down development",
     "Requires the program structure to be hierarchical. The lowest level in the hierarchy is implemented using basic programming language facilities."
    ],
    [
     "Bottom-up development",
     "The converse of top-down: implementation starts with the lower levels and the system is built up until the highest design level is implemented."
    ],
    [
     "Why may top-down be superior?",
     "It results in programs that are more readable and more reliable than those implemented using bottom-up techniques."
    ],
    [
     "Weak point of bottom-up",
     "Local optimizations at the expense of system quality: the programmer sees a collection of parts, never the system as an entity."
    ],
    [
     "Best approach for a large system",
     "Factor out the components that provide services to others, implement the approximately hierarchical rest top-down, and implement the service components in advance or in parallel."
    ],
    [
     "Information hiding",
     "The \"need to know\" principle: each program unit may access only the program objects required to implement its function; the existence of the others is concealed."
    ],
    [
     "3 advantages of information hiding",
     "1. Hidden information will not be corrupted. 2. Programs are more secure and may provide data independence. 3. Data representation may be changed without changing the units that use the data."
    ],
    [
     "What determines program readability?",
     "The style in which the program is written, not just the language facilities."
    ],
    [
     "How to choose program names",
     "Closely related to, or if practical identical to, the names of the real-world entities they model. Not short names chosen because they are easy to type."
    ],
    [
     "Software engineering environment",
     "A consistent environment and a set of tools to support all stages of the software life cycle, from requirements definition to maintenance and software management."
    ],
    [
     "7 facilities of a programming environment",
     "1. Communications software. 2. Target machine simulators. 3. Testing and debugging tools. 4. Test processing tools. 5. Requirement specification and analysis tools. 6. Computer-aided design system. 7. Project management tools."
    ],
    [
     "Program portability",
     "Programs should be written so that they may be implemented under more than one computer / operating system configuration."
    ],
    [
     "3 techniques for portability",
     "1. Emulate one machine on another using micro code. 2. Compile into an abstract machine language and implement that machine on many computers. 3. Use preprocessors to translate between dialects of a language."
    ],
    [
     "Portability of documentation",
     "Documentation is ported along with the program."
    ],
    [
     "Machine architecture dependencies",
     "Word length, character set, and the technique for representing integer and real numbers."
    ],
    [
     "Operating system problem areas",
     "Libraries, files, input/output and job control."
    ],
    [
     "2 classes of subroutine libraries",
     "Standardized libraries: routines associated with a particular application. Installation library: routines submitted by users at a particular installation."
    ],
    [
     "Terminal in UNIX and in other systems",
     "UNIX: a special file, accessed with file access primitives. Other systems: a device distinct from files, with special terminal access primitives."
    ]
   ],
   "qa": [
    [
     "Describe Programming Methodology.",
     "Top-down development requires that the program structure be hierarchical. The lowest level in the system hierarchy is implemented using basic programming language facilities.\nBottom-up development is the converse: implementation starts with the lower levels of the system, and the system is built up until, finally, the highest design level is implemented. The programmer creates basic building blocks and uses them to build more complex blocks.\nComparison: top-down may be superior because its programs are more readable and more reliable. Bottom-up tends to give local optimizations at the expense of system quality, because the programmer sees a collection of parts and not the system as an entity.\nLarge systems: neither strict approach is appropriate. Factor out the service components, implement the rest top-down, and implement the service components in advance or in parallel.",
     "Revision sheet"
    ],
    [
     "What is information hiding?",
     "The principle of \"need to know\" should be adopted in programming to control access to system data by program units. Each program unit should be allowed access only to the program objects which are required to implement that unit's function. The programming language is used to conceal the existence of the other objects. This is called information hiding.",
     "Revision sheet"
    ],
    [
     "The advantage of hiding unnecessary information is that ... (complete)",
     "1. Hidden information will not be corrupted.\n2. Programs are more secure, and may provide data independence.\n3. Data representation may be changed without changing the program units which make use of that data.",
     "Revision sheet"
    ],
    [
     "What is program portability?",
     "Programs should be written so that they may be implemented under more than one computer / operating system configuration. The more machines on which a system is implemented, the greater the potential market for it.",
     "Revision sheet"
    ],
    [
     "What facilities might a programming environment provide?",
     "1. Communications software linking the development computer to the target machine.\n2. Target machine simulators, valuable when microprocessor software is being developed.\n3. Testing and debugging tools: test drivers, dynamic and static program analysis, test output analysis.\n4. Test processing tools.\n5. Requirement specification and analysis tools.\n6. A computer-aided design system to support the more clerical aspects of software design.\n7. Project management tools: estimates of time and cost, and management reports on the project status at any time.",
     "Revision sheet"
    ],
    [
     "State the techniques for achieving program portability.",
     "1. Emulating one machine on another using micro code.\n2. Compiling a program into some abstract machine language, then implementing that abstract machine on a variety of computers.\n3. Using preprocessors to translate from one dialect of a programming language to another."
    ],
    [
     "Classify the portability problems that remain when a standard high-level language is used.",
     "1. Problems influenced by the machine architecture: word length, character set, representation of integer and real numbers.\n2. Problems caused by operating system dependencies: libraries, files, input/output and job control."
    ],
    [
     "List the problems which can arise because of file system incompatibilities.",
     "1. The convention for naming files may differ.\n2. The file system structure may differ.\n3. Different schemes for protecting files.\n4. Some systems classify files (data, binary, etc.); others consider all files to be files of characters.\n5. A maximum number of files in use at any time.\n6. Different file structuring mechanisms.\n7. Different random access primitives."
    ],
    [
     "How should a programmer write portable interactive programs, and why is it needed?",
     "Different systems treat interactive terminals differently: in UNIX a terminal is a special file accessed by file primitives, while in other systems it is a device distinct from files with special terminal primitives. So the programmer must isolate hardware-specific code in clearly defined procedures, and rewrite only these procedures when the system is moved to another installation."
    ]
   ],
   "quiz": [
    {
     "q": "Which development method starts implementation with the lower levels and builds up to the highest design level?",
     "o": [
      [
       "Top-down",
       "Top-down goes the other way: it starts from the highest level and refines it."
      ],
      [
       "Information hiding",
       "Information hiding controls who may access data; it is not an order of development."
      ],
      [
       "Bottom-up",
       "Correct. The slide calls it the converse of top-down: it starts with the lower levels."
      ],
      [
       "Emulation",
       "Emulation is a portability technique: one machine imitates another using micro code."
      ]
     ],
     "a": 2
    },
    {
     "q": "In top-down development, how is the lowest level of the hierarchy implemented?",
     "o": [
      [
       "Using basic programming language facilities",
       "Correct. These are the words of the slide: the bottom of the hierarchy is written directly in the language."
      ],
      [
       "Using project management tools",
       "Those tools estimate time and cost; they do not implement program levels."
      ],
      [
       "Using complex blocks from higher levels",
       "Higher levels use the lower ones, not the reverse."
      ],
      [
       "Using micro code emulation of the target",
       "Micro code emulation belongs to portability, not to program structure."
      ]
     ],
     "a": 0
    },
    {
     "q": "Bottom-up development tends to result in local optimizations at the expense of system quality because",
     "o": [
      [
       "the language has no building blocks",
       "Bottom-up is built on building blocks, so this contradicts the method."
      ],
      [
       "the programmer never views the system as an entity",
       "Correct. The system always appears to the programmer as a collection of parts."
      ],
      [
       "the structure must be strictly hierarchical",
       "A hierarchical structure is the requirement of top-down development."
      ],
      [
       "the programs cannot be compiled on one machine",
       "Compiling is not mentioned as a problem of bottom-up development."
      ]
     ],
     "a": 1
    },
    {
     "q": "For small hierarchical programs, which approach gives the most elegant, modifiable and reliable programs?",
     "o": [
      [
       "Strict bottom-up development only",
       "The slide links bottom-up with local optimizations at the expense of quality."
      ],
      [
       "Component interconnection",
       "This is the future emphasis when much more reuse exists, not the method for small programs."
      ],
      [
       "Development in parallel",
       "Parallel work is suggested for service components of large systems."
      ],
      [
       "Top-down development",
       "Correct. The slide says this is \"almost certainly true\" for small hierarchical programs."
      ]
     ],
     "a": 3
    },
    {
     "q": "For large system construction, a strict top-down approach alone is appropriate.",
     "o": [
      [
       "True",
       "The slide says neither a strict top-down nor a strict bottom-up approach is appropriate for large systems."
      ],
      [
       "False",
       "Correct. Service components are factored out first, and only the remaining structure is developed top-down."
      ]
     ],
     "a": 1
    },
    {
     "q": "In a large system, the service components are implemented",
     "o": [
      [
       "in advance or in parallel with other work",
       "Correct. The rest, which is approximately hierarchical, is implemented top-down."
      ],
      [
       "only after the whole system is delivered",
       "Other components need their services, so they cannot wait until after delivery."
      ],
      [
       "by the users of the installation",
       "Users submit routines to an installation library; that is a different topic."
      ],
      [
       "never, because reuse replaces them",
       "Reuse is encouraged, but the slide still says these components are implemented."
      ]
     ],
     "a": 0
    },
    {
     "q": "In future, the main emphasis in programming will be on",
     "o": [
      [
       "program development from zero",
       "The slide says the emphasis moves away from program development."
      ],
      [
       "micro code",
       "Micro code is mentioned only as a way to emulate a machine."
      ],
      [
       "component interconnections",
       "Correct. More component reuse means the work is mostly connecting components."
      ],
      [
       "short variable names",
       "Short names are the mistake of poor programmers."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of these is <b>not</b> an advantage of information hiding given in the slides?",
     "o": [
      [
       "Hidden information will not be corrupted",
       "This is the first advantage in the slide list."
      ],
      [
       "Programs are more secure",
       "This is in the second advantage, together with data independence."
      ],
      [
       "Data representation may be changed without changing its users",
       "This is the third advantage in the slide list."
      ],
      [
       "Programs run faster on every machine",
       "Correct. Speed is never mentioned; hiding is about safety and change."
      ]
     ],
     "a": 3
    },
    {
     "q": "What determines the readability of a program, according to the slides?",
     "o": [
      [
       "Only the language facilities",
       "The slide says readability does not just depend on language facilities."
      ],
      [
       "The style in which it is written",
       "Correct. The slide says style determines readability."
      ],
      [
       "The word length of the machine",
       "Word length affects portability, not how easy the text is to read."
      ],
      [
       "The number of files it opens",
       "A limit on open files is an operating system problem, not readability."
      ]
     ],
     "a": 1
    },
    {
     "q": "Rigid rules can be laid down to govern programming style.",
     "o": [
      [
       "True",
       "The slide says writing a readable, reliable program is creative, so rigid rules are impossible."
      ],
      [
       "False",
       "Correct. Only guidelines can be established, and following them improves readability."
      ]
     ],
     "a": 1
    },
    {
     "q": "A program models a customer's account balance. Which name follows the slide guideline?",
     "o": [
      [
       "b",
       "Short and easy to type, which is the habit the slide criticizes."
      ],
      [
       "x1",
       "It has no relation to the real-world entity, so the reader must guess."
      ],
      [
       "accountBalance",
       "Correct. It is practically identical to the name of the real-world entity."
      ],
      [
       "temporaryNumericVariable",
       "It is long, but it describes the storage and not the entity."
      ]
     ],
     "a": 2
    },
    {
     "q": "A software engineering environment supports",
     "o": [
      [
       "all stages of the software life cycle",
       "Correct. From requirements definition to maintenance and software management."
      ],
      [
       "only the coding stage of small student programs",
       "That is nearer to a teaching environment; the slide says all stages."
      ],
      [
       "only testing and debugging after delivery",
       "Testing tools are just one facility among seven."
      ],
      [
       "only the operating system of one machine",
       "The environment supports development of large systems, not one operating system."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which facility is especially valuable when microprocessor software is being developed?",
     "o": [
      [
       "Project management tools",
       "They estimate time and cost and report the status of the project."
      ],
      [
       "Requirement analysis tools",
       "They support specifying and analyzing requirements."
      ],
      [
       "Computer-aided design system",
       "It supports the clerical aspects of software design."
      ],
      [
       "Target machine simulators",
       "Correct. The slide says exactly this about simulators of the target machine."
      ]
     ],
     "a": 3
    },
    {
     "q": "In UNIX, an interactive terminal is considered",
     "o": [
      [
       "a device distinct from files",
       "This is how <b>other</b> systems consider it, with special terminal primitives."
      ],
      [
       "a special file",
       "Correct. File access primitives are used to access it."
      ],
      [
       "a subroutine library",
       "Libraries hold routines; a terminal is for input and output."
      ],
      [
       "a word of memory",
       "Word length is a machine architecture topic, not a terminal."
      ]
     ],
     "a": 1
    },
    {
     "q": "A program contains some code that is specific to the hardware of the terminal. How do you keep it portable?",
     "o": [
      [
       "Repeat this code in every procedure",
       "Then every procedure must be rewritten when the system moves."
      ],
      [
       "Use non-standard language extensions",
       "Extensions significantly increase the work of moving the program."
      ],
      [
       "Isolate it in clearly defined procedures",
       "Correct. Only these procedures are rewritten at another installation."
      ],
      [
       "Leave the documentation behind",
       "Documentation must be ported along with the program."
      ]
     ],
     "a": 2
    },
    {
     "q": "Top-down development requires that the program structure to be",
     "o": [
      [
       "Partitions",
       "Partitioning is something you do to requirements; the slide does not use it for the program structure here."
      ],
      [
       "Hierarchical",
       "Correct. The slide says: \"Top-down development requires that the program structure to be hierarchical\" (L8, Programming Methodology)."
      ],
      [
       "Tree",
       "A tree is how a structure chart is displayed (L7); the word the slide requires is hierarchical."
      ],
      [
       "Blocks",
       "Building blocks belong to bottom-up development, where small blocks build bigger ones."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Spring term, Exam 2022/23, Exam 2021/22"
    },
    {
     "q": "Top-down development requires that the program structure to be hierarchical.",
     "o": [
      [
       "True",
       "Correct. True. It is the first sentence of Programming Methodology (L8)."
      ],
      [
       "False",
       "False is wrong because the word hierarchical is the one in the slide."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term"
    },
    {
     "q": "Programs should be written so that they may be implemented under more than one computer / operating system configuration",
     "o": [
      [
       "Program Portability",
       "Correct. This is the first sentence of the slide \"Program Portability\" (L8): the more machines a system runs on, the greater its market."
      ],
      [
       "Program design",
       "Program design decides the structure of the program, not the machines it can run on."
      ],
      [
       "Program analyses",
       "Program analysis examines the code; it says nothing about running on several systems."
      ],
      [
       "Program tested",
       "Testing looks for errors. A tested program can still be tied to one machine."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, Exam 2021/22"
    },
    {
     "q": "The principle of \"need to know\" should be adopted in programming to control access to system data by program units",
     "o": [
      [
       "Information hiding",
       "Correct. The slide \"Information hiding\" opens with this sentence, and ends: \"This is called information hiding\" (L8)."
      ],
      [
       "Data corrupted",
       "Data that is not hidden may be corrupted; that is the danger, not the principle."
      ],
      [
       "Encapsulation",
       "Encapsulation puts data and operations together in one unit. It is close, but the slide names the principle information hiding."
      ],
      [
       "Data representation",
       "Data representation is what may be changed safely when it is hidden; it is a benefit."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23"
    }
   ]
  },
  {
   "n": 9,
   "title": "UML Diagrams",
   "notes": [
    {
     "h": "What UML is, and why we build models",
     "pts": [
      "<b>UML (Unified Modeling Language)</b>, definition: a <b>graphical language for visualizing, specifying, constructing, and documenting the artifacts of a software-intensive system</b>. Learn the four verbs in this order.",
      "<b>Goal of UML</b>: provide users with a <b>ready-to-use, expressive visual modeling language</b> so they can develop and exchange meaningful models.",
      "UML is a <b>language for models</b>: a graphic notation. It is <b>not a method or procedure</b>. It is an industry standard for object oriented design notation, supported by the <b>Object Management Group (OMG)</b>.",
      "<b>What each verb means</b>: <b>visualizing</b> = everyone speaks the same language, so communication has fewer errors; <b>specifying</b> = models that are precise, unambiguous, and complete; <b>constructing</b> = models connect to programming languages (Java, C++, Visual Basic) and database tables, and permit forward and reverse engineering; <b>documenting</b> = system architecture, requirements, tests, project planning, and release management.",
      "<b>Model</b>: a <b>complete description of a system from a particular perspective</b>; a simplification of reality.",
      "<b>Modeling achieves four aims</b>: (1) helps you to <b>visualize</b> a system as you want it to be; (2) permits you to <b>specify</b> the structure or behavior of a system; (3) gives you a <b>template</b> that guides you in constructing a system; (4) <b>documents</b> the decisions you have made.",
      "<b>Four principles of modeling</b>: (1) the model you choose influences how the problem is attacked; (2) every model may be expressed at different levels of precision; (3) the best models are connected to reality; (4) no single model is sufficient.",
      "<b>How many diagrams?</b> It depends. No complex system can be understood in its entirety from one perspective, so the same class may appear on several class diagrams, in a state machine diagram, and as instances on a sequence diagram.",
      "<b>History figure</b>: the methods of Booch, Rumbaugh (OMT) and Jacobsen (OOSE) were joined: version 0.8 in 1995, then UML 0.9 (the \"3 amigos\"), UML 1.1 accepted by the OMG in November 1997, UML 2.0 in 2005 and UML 2.2 in 2008."
     ]
    },
    {
     "h": "The UML diagrams: two groups",
     "pts": [
      "The lab lists <b>ten diagrams</b>: use case, activity, class, communication, component, deployment, object, package, sequence, state.",
      "All diagrams fall into <b>two groups</b>. <b>Structural</b>: elements of the specification <b>irrespective of time</b>. <b>Behavioral</b>: the behavioral features of a system or business process. Inside behavioral there is the <b>interaction</b> group, which emphasizes object interaction.",
      "<b>Count</b>: one deck draws 13 diagrams (6 structural, 7 behavioral). UML 2.2 has <b>14</b>, because it adds the <b>profile</b> diagram to the structural group.",
      "<b>Use-case model</b>: a model of the system's intended functions and its environment; it serves as a <b>contract between the customer and the developers</b>. It contains use case, activity and sequence diagrams. <b>Design model</b>: describes the realization of use cases in terms of design elements. It contains class, component, communication, sequence and state machine diagrams.",
      "<b>Different people, different views</b>: use-case view for the end user (functionality), logical view for analysts and designers (structure), implementation view for programmers (software management), process view for system integrators (performance, scalability, throughput), deployment view for system engineering (topology, delivery, installation, communication).",
      "<b>Slide slips</b> ‡: one deck puts the collaboration diagram under \"system structure\"; it is the old name of the <b>communication</b> diagram, which is behavioral (interaction). The older lab lists the DFD as a type of UML; a DFD is <b>not</b> a UML diagram."
     ],
     "table": [
      [
       "Group",
       "Diagrams"
      ],
      [
       "Structural",
       "Class, component, deployment, object, composite structure, package (and profile in UML 2.2)"
      ],
      [
       "Behavioral",
       "Activity, state machine, use case, and the interaction diagrams"
      ],
      [
       "Interaction (part of behavioral)",
       "Sequence, communication, interaction overview, timing"
      ]
     ],
     "fig": [
      "se-9-map"
     ],
     "figH": {
      "se-9-map": "Tap a diagram: 14 names in their groups"
     }
    },
    {
     "h": "Use case diagram: parts, notation, include and extend",
     "pts": [
      "<b>Use case</b> (lab): a set of <b>scenarios</b> describing an interaction between a user and a system. It describes a sequence of actions that provide something of <b>measurable value to an actor</b>.",
      "<b>Actor</b>: a <b>person, organization, or external system</b> that plays a role in one or more interactions with your system. So an actor does not have to be a human.",
      "The <b>two main components</b> of the diagram are <b>use cases and actors</b>. The diagram displays the relationship among them, from an <b>external point of view</b>.",
      "<b>Identifying use cases, ask</b>: (1) Which functions does the actor require from the system? (2) Does the actor need to read, create, destroy, modify, or store some kind of information in the system? (3) Does the actor have to be notified about events in the system?",
      "<b>Identifying actors, ask</b>: (1) Who will use the main functionality (<b>primary actors</b>)? (2) Who will maintain, administrate, and keep the system working (<b>secondary actors</b>)? (3) Which hardware devices does the system need to handle? (4) With which other systems does it interact? (5) Who or what has an interest in the results the system produces?",
      "<b>&lt;&lt;include&gt;&gt;</b>: the base use case <b>always</b> uses the other one ‡. Two reasons to use it (older slides): to <b>split a large use case</b> into several (Check out: scan item, calculate total and tax, payment), and to <b>extract the common part</b> of two or more use cases. <b>&lt;&lt;extend&gt;&gt;</b>: a directed relation that specifies how and when extra behavior is added; it is <b>always optional</b>.",
      "<b>Direction of the dashed arrow</b> (draw it right): include goes <b>from the base to the included</b> use case; extend goes <b>from the extra to the base</b>. A condition can be written in braces, e.g. {if water was ordered}.<pre>&lt;&lt;include&gt;&gt; (always happens)\n Withdraw Funds ┄┄┄&gt; Validate PIN\n   (base)              (included)\n\n&lt;&lt;extend&gt;&gt; (optional)\n Order Food &lt;┄┄┄ Order Water\n   (base)          (extra)</pre>"
     ],
     "table": [
      [
       "Symbol",
       "Meaning"
      ],
      [
       "Stick figure with the name under it",
       "Actor"
      ],
      [
       "Horizontal ellipse",
       "Use case"
      ],
      [
       "Solid line",
       "Association (communication) between an actor and a use case"
      ],
      [
       "Rectangle around the ellipses",
       "The system boundary: actors stay outside"
      ],
      [
       "Dashed arrow with &lt;&lt;include&gt;&gt;",
       "The base always uses the other use case"
      ],
      [
       "Dashed arrow with &lt;&lt;extend&gt;&gt;",
       "Optional extra behavior"
      ]
     ],
     "fig": [
      "se-9-incext"
     ],
     "figH": {
      "se-9-incext": "include or extend: which way does the arrow point?"
     }
    },
    {
     "h": "Worked example: the bank ATM use case model",
     "pts": [
      "<b>The problem.</b> A bank has several ATMs connected by a wide area network to a central server. Each has a card reader, a cash dispenser, a keyboard/display and a receipt printer. A customer can <b>withdraw cash</b> (checking or savings account), <b>query the balance</b>, and <b>transfer funds</b>. An <b>operator</b> starts up and closes down the ATM to replenish the cash dispenser and for maintenance.",
      "<b>Card and PIN rules</b>: the system checks that the expiration date has not passed, that the entered PIN matches the one maintained by the system, and that the card is not lost or stolen. The customer has <b>three attempts</b>; the card is <b>confiscated</b> if the third fails, or if it was reported lost or stolen.",
      "<b>Withdrawal is approved only if</b>: (1) sufficient funds exist in the account, (2) the maximum daily limit will not be exceeded, (3) there are sufficient funds at the local cash dispenser. Then cash is dispensed, a receipt is printed and the card is ejected. <b>Transfer</b> needs at least <b>two accounts</b> and sufficient funds in the account to be debited.",
      "<b>Other rules of the text</b>: for approved query and transfer requests a receipt is printed and the card is ejected. The customer may cancel at any time: the transaction is terminated and the card is ejected. Customer, account and debit card records are maintained at the server.",
      "<b>Step 1, actors</b>: ATM Customer and Operator, drawn at the two sides of the system. <b>Step 2, use cases</b>: customer: Withdraw Funds, Query Account, Transfer Funds; operator: Add Cash, Startup, Shutdown. <b>Step 3, the common part</b>: all three customer use cases need the PIN, so <b>Validate PIN</b> is taken out and each one includes it.<pre>Customer\n ├── Withdraw Funds ┄┐ &lt;&lt;include&gt;&gt;\n ├── Query Account  ┄┼┄┄&gt; Validate\n └── Transfer Funds ┄┘       PIN\nOperator\n ├── Add Cash\n ├── Startup\n └── Shutdown</pre>",
      "<b>Older slides, another ATM drawing</b>: customer (check balances, deposit funds, withdraw cash, transfer funds), ATM technician (maintenance, repair), and the <b>Bank</b> as an actor joined to all six. Maintenance includes replenishing, upgrades and diagnostics; Repair includes diagnostics."
     ],
     "fig": [
      "se-9-atmuse"
     ],
     "figH": {
      "se-9-atmuse": "Draw the ATM use case diagram in six steps"
     }
    },
    {
     "h": "More use case examples, and the use case description",
     "pts": [
      "<b>Library Management System</b>: stores the details of a large number of books and allows add, search, borrow and return for the administrator, staff and students. Its diagram has <b>4 actors</b> and <b>12 use cases</b>. All four actors login, search book and logout. Only the librarian issues books; only the administrator deletes records and maintains the database. The slide draws these lines with arrowheads; a plain solid line is the usual notation ‡.",
      "<b>Administrator</b>: login, add/edit book record, search book, search member record, update book record, update member record, delete records, maintain database, logout. <b>Librarian</b>: login, add/edit book record, search book, search member record, issue book, update book record, update member record, logout. <b>Faculty member and student</b> (the same list): login, search book, download e-books, reserve book, logout.",
      "<b>Use case description</b> = a table that explains one ellipse in words: ID, name, actors, preconditions, postconditions, normal flow, alternative flows. The table above is the slide's <b>Login</b>.",
      "<b>\"Explain the (Search) use case\"</b>, the slide's answer. <b>Actors</b>: administrator, librarian, faculty member, students. <b>Precondition</b>: the book or student to be searched is registered in the database. <b>Main scenario</b>: (1) the user logs in; (2) enters the book name, ISBN or author name and presses search; (3) the book is displayed; (4) to search for a student, the administrator or staff logs in; (5) and enters the student's id; (6) to search for a staff member the administrator enters his login id; (7) if successful he can search for any of the staff members. <b>Alternatives</b>: the login fails; the user can re-register; if a member is not found the administrator should add him; if a book is not found it should be added.",
      "<b>Restaurant</b>. Waiter: order food (receive order), serve food (place order), pay for food (facilitate payment). Chef: order food (confirm order), cook food. Client: eat food, pay for food. Cashier: pay for food (accept payment). Water is always <b>extend</b>: order water extends order food, serve water extends serve food {if water was ordered}, drink water extends eat food {if water was served}, pay for water extends pay for food {if water was consumed}.",
      "<b>Clinic</b>. Patient: cancel appointment, make appointment, request medication, pay bill. Receptionist: cancel and make appointment. Doctor: request medication. Clerk: pay bill. Request medication <b>includes</b> check patient record; pay by installment <b>extends</b> pay bill.",
      "<b>Older slides, small library</b>: the user searches for articles and prints them; the library staff have administration and catalogue services; the supplier can only interact with the catalogue services.",
      "<b>Two more figures</b>. <b>Telephone catalog</b>: customer (check status, place order, establish credit), salesperson (check status, place order), shipping clerk (fill orders), supervisor (establish credit). <b>Course registration</b>: student (view report card, register for courses, login), professor (login, select courses to teach, submit grades), registrar (login, maintain professor information, maintain student information, close registration). There the <b>Course Catalog</b> (register for courses, select courses to teach) and the <b>Billing System</b> (close registration) are actors too, because an external system can be an actor."
     ],
     "table": [
      [
       "Field",
       "Login"
      ],
      [
       "Use case ID",
       "1"
      ],
      [
       "Actors",
       "Admin, student, librarian, staff"
      ],
      [
       "Preconditions",
       "Admin, student and librarian must do registration"
      ],
      [
       "Postconditions",
       "Login successfully"
      ],
      [
       "Normal flow",
       "1. Insert user name 2. Insert password 3. Login"
      ],
      [
       "Alternative flows",
       "In step 1: insert the incorrect user name. In step 2: insert the incorrect password"
      ]
     ]
    },
    {
     "h": "Activity diagram: symbols",
     "pts": [
      "<b>Activity diagram</b>: essentially a <b>flowchart that shows activities performed by a system</b>. It describes the <b>flow of control</b>: complex business rules and operations, a use case, or a business process. It is the object-oriented equivalent of flow charts and DFDs.",
      "<b>Decision</b> has one flow in and <b>at least two paths out</b>, each with a condition (a <b>guard</b> in square brackets, like [graphics needed]). Only one path is taken. The same diamond is also used to <b>merge</b> flows.",
      "<b>Fork and join</b> are the same thick bar. <b>Fork</b>: one flow in, several concurrent flows out (all of them run). <b>Join</b>: several flows in, one out; it combines concurrent activities so that only one activity occurs at a time again.",
      "<b>Do not confuse</b>: decision = <b>one of</b> the paths; fork = <b>all</b> the paths at the same time.",
      "<b>Swimlanes</b> (one deck's figure): the diagram is divided into columns, one for each role (stakeholder, requirements analyst, enterprise architect), and each activity is drawn in the column of whoever does it. The name \"swimlane\" is not on the slide ‡."
     ],
     "table": [
      [
       "Symbol",
       "Name",
       "Meaning"
      ],
      [
       "Filled black circle",
       "Start",
       "The beginning of a process or workflow; can have a note that explains the starting point"
      ],
      [
       "Rounded rectangle",
       "Activity / action",
       "An activity of the process, with a short description inside; the main building block"
      ],
      [
       "Arrow",
       "Connector / flow",
       "Directional flow: an incoming arrow starts a step; once completed, the flow continues with the outgoing arrow"
      ],
      [
       "Diamond",
       "Decision",
       "At least two paths branch out with condition text; also merges flows"
      ],
      [
       "Thick horizontal or vertical bar",
       "Fork / joint (synchronization bar)",
       "Fork begins concurrent flows; joint combines them"
      ],
      [
       "Black circle inside a ring",
       "End",
       "The end state: completion of all flows"
      ]
     ]
    },
    {
     "h": "Activity diagram: worked examples",
     "pts": [
      "<b>Login page</b>. The wrong password goes back to the entry step, so the drawing has a <b>loop</b>.<pre>(●) start ┄┄ note: client is\n ↓             registered\n[Client enters login name\n and password] &lt;──────────────┐\n ↓                            │\n&lt;Correct login and password?&gt; │\n │ Yes      └─ No → [Invalid  │\n ↓           login/password] ─┘\n[Client successfully logs in]\n ↓\n[Client's settings are displayed]\n ↓\n(◉) end ┄┄ note: client logs in\n           to the system</pre>The slide draws a solid arrow from the end node to its note. In UML a note is attached with a <b>dashed line without an arrow</b>, and no arrow leaves the end node ‡.",
      "<b>Banking system</b>: withdrawals and deposits on one chart. Both good paths end at \"Update account balance\".<pre>(●)\n ↓\n[Check account]\n ├──→ [Withdrawal]\n │      ↓\n │    &lt;decision&gt;\n │     ├ No → [Withdraw not allowed]\n │     └ Yes → [Withdraw amount] ─┐\n │                                ↓\n └──→ [Deposit] → [Update account\n                        balance]\n                          ↓\n                         (◉)</pre>The slide leaves \"Withdraw not allowed\" without an arrow to the end; complete it with an end node ‡. It also draws two arrows straight out of \"Check account\". In strict UML that means both start together, like a fork, so put a <b>decision diamond</b> there with [withdrawal] and [deposit] ‡.",
      "<b>Course registration</b>: has everything (decision, guards, fork, join).<pre>(●) → [Select Course]\n ↓\n&lt;decision&gt;\n ├ [delete course] → [Delete Course]\n │                     → (◉)\n └ [add course]\n   ━━━━━━━━ fork ━━━━━━━━\n   ↓                    ↓\n[Check Schedule] [Check Pre-\n   ↓              requisites]\n   ━━━━━━━━ join ━━━━━━━━\n   ↓\n&lt;decision&gt;\n ├ [checks completed]\n │   → [Assign to Course]\n │   → [Update Schedule] → (◉)\n └ [checks failed]\n     → [Resolve Conflicts] → (◉)</pre>",
      "<b>Word editing</b>: create file, save file, type document; decision [graphics needed] opens the graphics package, decision [table needed] opens the spreadsheet; then save file, print hard copy, exit office. Printing also <b>sends a signal</b> \"Print file\" (box with a pointed right side), which is <b>received</b> (box with a notch) by the :Printer object.",
      "<b>Process order</b>: receive order, then a decision. [order rejected] goes straight to close order. [order accepted]: fill order, then a fork: ship order in one flow; send invoice, make payment, accept payment in the other; a join, then close order.",
      "<b>Employee deletion</b> (the figure that names the parts): receive employee ID, retrieve record, validate deletion, decision (cancel goes back, confirm continues), fork: mark for deletion and prepare final check, join, provide confirmation.",
      "<b>Older lab login figure</b>: login with user id and password, a decision \"check user name and pass\", then \"invalid login\" or \"login successfully\" and the end. That slide draws the end as a plain black circle with an arrow going out to \"Access the internal functionalities\". Correct: that activity comes <b>before</b> the end, and the end is a black circle <b>inside a ring</b> ‡."
     ],
     "fig": [
      "se-9-activity"
     ],
     "figH": {
      "se-9-activity": "Two activity diagrams, node by node: a loop and a fork"
     }
    },
    {
     "h": "Class diagram: the class box",
     "pts": [
      "<b>Class diagram</b>: shows the <b>classes of the system, their inter-relationships, and the operations and attributes</b> of the classes. It shows the <b>static structure</b> and <b>no temporal information</b>. Its elements: class, attributes, operations, relationships.",
      "<b>Class</b>: the description of a <b>set of objects</b> having similar attributes, operations, relationships and behavior.",
      "<b>The box has three compartments</b>: class name on top, attributes in the middle, operations at the bottom. Simple example: Window with size: Size, visibility: boolean, and display(), hide().<pre>┌────────────────────────┐\n│    Drawing :: Shape    │ name\n├────────────────────────┤\n│ +origin                │\n│ #width: int            │ attributes\n│ -height: int = 10      │\n├────────────────────────┤\n│ +move()                │\n│ #resize(): boolean     │ operations\n│ -display(x1: boolean   │\n│     = true): boolean   │\n└────────────────────────┘</pre>",
      "<b>Attribute</b> declaration may include <b>visibility, type and initial value</b>: <code>-height: int = 10</code>. <b>Operation</b> may include <b>visibility, parameters and return type</b>: <code>+opName(param1 : type = initial_value) : return-type</code>. Both start with a lower case letter. <code>Drawing :: Shape</code> means class Shape inside package Drawing ‡.",
      "<b>Visibility</b>: <code>+</code> public, <code>#</code> protected, <code>-</code> private.",
      "<b>Uses</b>: explore domain concepts (domain model), analyze requirements (conceptual/analysis model), depict the detailed design of object-oriented software. <b>Older slides</b>: analysis and design of the static view, describe the responsibilities of a system, base for component and deployment diagrams.",
      "<b>When you draw one, remember</b> (older slides): (1) give the diagram a meaningful name, (2) identify the elements and their relationships, (3) identify the responsibilities of each class."
     ]
    },
    {
     "h": "Class relationships",
     "pts": [
      "There are <b>six relationships</b>: association, dependency, composition, generalization, aggregation, realization (table).",
      "<b>Association</b>: two classes that need to <b>communicate</b> are linked by a line; an arrow gives the <b>navigation direction</b>, and arrows on both sides mean bidirectional. <b>Multiplicity</b> is written at the end of the class it counts.<pre>Student ────────── 1..* Instructor\n one student, 1 or more instructors\n\nStudent 1..* ────────── Instructor\n one instructor, 1 or more students</pre>",
      "<b>Role names</b> describe the behavior of an object in the association. The slide writes \"teaches\" and 1..* at the Student end, and \"learns from\" and 1..* at the Instructor end: an instructor teaches 1..* students, and a student learns from 1..* instructors.",
      "<b>Aggregation and composition are special cases of association</b>: an object of one class \"owns\" an object of another. <b>Aggregation</b>: the child <b>can exist independently</b> of the parent (Class and Student: delete the class and the students still exist). <b>Composition</b>: the child <b>cannot exist</b> without the parent (House and Room).",
      "<b>Slide examples</b>. Composition: Person with head, hand, leg; Coffee Table (1) with 1 TableTop and 4 legs. Aggregation: Car with engine and wheel, and the same Engine also belongs to EngineInspection; Car with 2..* doors, and House with 1..* doors. The diamond is always at the <b>whole</b>, never at the part.",
      "<b>Generalization</b> (inheritance): Student and Employee are Persons, Manager is an Employee. A class with <b>no parents</b> is a <b>base or root class</b>; with <b>no children</b> a <b>leaf class</b>; with exactly <b>one parent</b> it has <b>single inheritance</b>; with <b>more than one</b>, <b>multiple inheritance</b>.",
      "<b>Dependency</b>: one class <b>uses</b> another. The slide draws Accounting System with a dashed arrow to Receipt. <b>Realization</b> (older slides): the implementation of functionality defined in one class by another class (Printer Setup to Printer). Older slides draw dependency, supplier to client, with a solid arrow; the correct UML arrow is <b>dashed and goes from the client (who uses) to the supplier (who is used)</b> ‡.",
      "<b>Two slide points to correct</b> ‡. (1) One deck says \"aggregation: the lower concept isn't necessary for the existence of the higher concept; composition: it is necessary\". The rule to use is the lab's one, about the life of the <b>part</b>: in composition the part cannot exist without the whole. (2) The older lab draws Library and books for both relationships, and draws small squares at the library end. The right mark is a <b>diamond</b>: books can exist without the library, so aggregation (empty diamond) fits better."
     ],
     "table": [
      [
       "Relationship",
       "How it is drawn",
       "Example"
      ],
      [
       "Association",
       "Solid line, may have an arrow and multiplicities",
       "Student, Instructor"
      ],
      [
       "Aggregation",
       "Solid line with an empty (white) diamond at the whole",
       "Car, Wheel"
      ],
      [
       "Composition",
       "Solid line with a filled (black) diamond at the whole",
       "Person, Head"
      ],
      [
       "Generalization",
       "Solid line with an empty triangle at the parent",
       "Student to Person"
      ],
      [
       "Dependency",
       "Dashed line with an open arrow at the class that is used",
       "Accounting System to Receipt"
      ],
      [
       "Realization",
       "Dashed line with an empty triangle at the interface or class that is implemented",
       "Printer Setup to Printer"
      ]
     ],
     "fig": [
      "se-9-rel"
     ],
     "figH": {
      "se-9-rel": "The six relationships: line, head and meaning"
     }
    },
    {
     "h": "Class diagram exercises: researchers, orders, shopping",
     "pts": [
      "<b>Lab exercise (researchers)</b>. Keep: researcher name, title, position, date began current position, number of years at current position; university name, location, enrollment; research interests. Each researcher is associated with <b>one institution</b> and can have <b>up to five</b> interests; many researchers can share an interest; the best researcher of each interest is tracked. Operations: number of researchers at each university, contact information, interests without researchers, change rankings.",
      "<b>Method</b>: nouns with their own data become <b>classes</b>; their details become <b>attributes</b>; \"the system should produce / change ...\" become <b>operations</b>; \"one\", \"up to five\", \"more than one\" become <b>multiplicities</b>.",
      "<b>The slide's solution</b>:<pre>Institution\n  Name, Location, Enrollment\n  Number of researchers()\n      1 │ associated\n   1..* │\nResearcher\n  Name, Title, Position,\n  Date Curr. Position,\n  /Years Curr. Inst.\n  Produce contact info()\n   1..* │ has\n   1..5 │\nResearch Interests\n  Description, Top researcher\n  Find no assoc. researcher()\n  Change researcher ranking()</pre>The slash in <code>/Years Curr. Inst.</code> marks a <b>derived</b> attribute: it is computed from the date ‡.",
      "<b>Reading it</b>: 1 institution has 1..* researchers; a researcher has 1..5 interests; an interest has 1..* researchers. Note ‡: the system must also list interests with <b>no</b> researchers, so 0..* at the researcher end would fit the text better than the slide's 1..*.",
      "<b>Customer and order (older slides)</b>: Customer (name, location; ask order(), receive order()) and Order (date, number; confirm(), cancel()) with <b>one to many</b>: 1 customer, n orders. Special kinds of order inherit all the properties of the Order class and add their own functions.",
      "<b>Online shopping classes</b> (the number beside a class counts that class):<pre>Purchase Interface ──▷ User Interface\nBrowse Interface   ──▷ User Interface\nPurchase Int. 1 ──→ 1 Browse Interface\nPurchase Int. * ──→ 1 CheckOut\nCheckOut 1 ──→ 1 Credit Card Auth.\nBrowse Interface * ──→ 1 Item DB\nItem DB 1 ◇──── * Item\nCheckOut ┄┄┄&gt; Purchase Info</pre>The two interfaces <b>inherit</b> display() from User Interface; Item DB <b>aggregates</b> Item (name, price); CheckOut <b>depends</b> on Purchase Info. The slide fills the arrowheads of the associations; UML draws the navigation arrow open ‡.",
      "<b>Other figures</b>.<pre>Team 0..* ◇──── 1..* Employee\nTeam 0..1 ◇──── 0..* Team (sub-team)\nTeam 1 ─builds─ 1..* Airplane\nAirplane 1 ◆──── 1..* Component\nStudent 0..* ──── 1..* Course\n             ┆\n         Enrollment\nEmployee 1 ◇──→ * Paycheck</pre>Enrollment (enrollment date; enroll, drop, cancel) is an <b>association class</b>: a dashed line joins it to the middle of the association. Student also shows a constraint in braces: {must be 18 years of age or older}. HourlyEmployee and SalariedEmployee inherit from Employee. A Component can be made of smaller components: the slide writes 0..* at that filled diamond, but a part belongs to at most one whole, so it should be 0..1 ‡.",
      "<b>Tree and woodcutter, land parcel</b>. Forest ◆ Tree (composition), Employees ◇ Woodcutter (aggregation), Woodcutter inherits from Person (gender, name), Tree 1..* and Woodcutter 1..* are associated (cuts).<pre>Parcel ◆──── 1..2 CadastralBoundary\nParcel 1..* ──◇ 0..* AdministrativeZone</pre>A parcel has 1..2 boundaries and lies in 0..* zones; a zone contains 1..* parcels and does not depend on them, so it is aggregation. The slide also writes 1..* at the filled diamond of Parcel; at a composition diamond the maximum is 1 ‡. The deck says <b>several solutions are possible</b>."
     ],
     "fig": [
      "se-9-research"
     ],
     "figH": {
      "se-9-research": "From the researchers text to the class diagram"
     }
    },
    {
     "h": "Sequence diagram: parts and messages",
     "pts": [
      "<b>Sequence diagram</b>: models the <b>collaboration of objects based on a time sequence</b>: how objects interact in a particular scenario of a use case. It is a precise description of activities, suitable for design and for implementing communications.",
      "It consists of (1) <b>objects</b>: named rectangles with the <b>name underlined</b>; (2) <b>messages</b>: solid-line arrows; (3) <b>time</b>: a <b>vertical</b> progression, so what is lower happens later.",
      "<b>Older slides, four parts</b>: class roles or participants; activation (execution occurrence) boxes; messages; lifelines (vertical dashed lines that indicate the object's presence over time).",
      "<b>Two types of messages</b>. <b>Call (synchronous)</b>: a request from the sending object to the receiver; the sender <b>waits</b> for the receiver to carry out the operation. <b>Asynchronous</b>: the sender transfers control and <b>doesn't wait</b> for the operation to complete. Call is drawn with a <b>filled</b> arrowhead, asynchronous with an <b>open</b> one; the return is a <b>dashed</b> arrow.",
      "<b>Execution (activation)</b>: a period in the participant's lifetime when it is executing a unit of behavior, sending a signal to another participant, or waiting for a reply message. Its duration is represented by two execution occurrences: the <b>start occurrence</b> and the <b>finish occurrence</b>. It is drawn as a thin grey or white rectangle on the lifeline.",
      "<b>Combined fragments</b>: <b>ref</b> (interaction use) references another interaction; <b>opt</b> is executed if the guard condition evaluates to true; <b>loop</b> is executed as long as the first guard condition evaluates to true; <b>alt</b> (used in the ATM and medical figures) has two parts with [condition] and [else], and only one of them runs.",
      "<b>Older slides</b>: sequence diagrams describe interactions among classes as an exchange of messages over time, so they are also called <b>event diagrams</b>. They are a good way to visualize and validate runtime scenarios, and help to predict how a system will behave."
     ],
     "table": [
      [
       "Part",
       "How it is drawn"
      ],
      [
       "Object",
       "Rectangle with an underlined name, e.g. :Service"
      ],
      [
       "Lifeline",
       "Vertical dashed line under the object"
      ],
      [
       "Activation",
       "Thin rectangle on the lifeline"
      ],
      [
       "Call (synchronous) message",
       "Solid line, filled arrowhead"
      ],
      [
       "Asynchronous message",
       "Solid line, open arrowhead"
      ],
      [
       "Return message",
       "Dashed line, open arrowhead, going back"
      ],
      [
       "Combined fragment",
       "Frame with ref, opt, loop or alt in its corner"
      ]
     ]
    },
    {
     "h": "Sequence diagram: worked examples",
     "pts": [
      "<b>ATM withdrawal</b>: customer, ATM, Bank Server, Bank Account. Three <b>alternative</b> frames: card, PIN, funds. In the text below → is a solid arrow and ┄&gt; a dashed one.<pre>Customer → ATM : Insert Card\nATM → Server   : Verify Card\nalt [if card is valid]\n  Server ┄&gt; ATM   : Card OK\n  ATM → Customer  : Request PIN\n[else]\n  Server ┄&gt; ATM   : Card Invalid\n  ATM → Customer  : Eject Card\nCustomer ┄&gt; ATM : PIN Entered\nATM → Server    : Verify PIN\nalt [if PIN is valid]\n  Server ┄&gt; ATM   : PIN OK\n  ATM → Customer  : Request Amount\n[else]\n  Server ┄&gt; ATM   : PIN Invalid\n  ATM → Customer  : Eject Card\nCustomer ┄&gt; ATM : Amount Entered\nATM → Server    : Start Transaction\nServer → Account: Sufficient Funds?\nalt [if funds are sufficient]\n  Account ┄&gt; Server: Funds OK\n  Server → Account : Withdraw Amount\n  Account ┄&gt; Server: Withdraw\n                     Successful\n  Server ┄&gt; ATM : Transaction\n                  Successful\n  ATM → Customer: Dispense Cash\n[else]\n  Account ┄&gt; Server: Insufficient\n                     Funds\n  Server ┄&gt; ATM : Transaction\n                  Unsuccessful</pre>The slide prints \"Alternative\" on the frames; the UML keyword is <b>alt</b> ‡. After \"Eject Card\" the interaction should stop, although the drawing simply continues below ‡.",
      "<b>Online shopping, the use case text</b>: (1) customer browses through the catalog and selects items; (2) goes to checkout; (3) fills out shipping information; (4) system presents full pricing information, including shipping; (5) customer fills in credit card information; (6) system authorizes purchase; (7) confirms sale immediately; (8) sends confirming email.",
      "<b>The slide's sequence</b>, with return arrows left out:<pre>Customer → Browse   : browseItems\nBrowse   → ItemDB   : queryItems\nCustomer → Browse   : selectItems\nCustomer → Purchase : purchase\nPurchase → Browse  : getSelectedItems\nPurchase → ItemDB   : queryPriceInfo\nPurchase → Customer :\n              displaySelectedItems\nPurchase → Customer : displayPriceInfo\nPurchase → Checkout : authorizePurchase\nCheckout → CreditCard: authorizeCredit\nPurchase → Customer :\n              immediateNotification\nCheckout → Customer : sendEmail</pre>Rule: a message sent <b>to</b> an object is an <b>operation of that object's class</b> (queryItems() is in Item DB). Messages to the customer are the exception, because the customer is a person and not a class: displaySelectedItems() and displayPriceInfo() are operations of Purchase Interface, the sender.",
      "<b>Medical system</b>: the medical receptionist sends ViewInfo(PID) to P:PatientInfo, which sends Report(Info, PID, UID) to the database D, which sends Authorize(Info, UID) to AS:Authorization and gets Authorization back. Then an <b>alt</b>: [Authorization OK] returns Patient Info; [Authorization Fail] returns Error (No Access).",
      "<b>Registration form</b> (13 messages): 1 fill in info, 2 submit, 3 add course(Joe, math 101), 4 are you open? (to math 101), 5 are you open? (to section 1), 6 ack, 7 ack, 8 add(Joe), 9 add(Joe), 10 added, 11 added, 12 Joe added, 13 registered.",
      "<b>Student registration on a web site</b> (older slides): Student, Web Site, Web Server, Admin, DB. The admin verifies the new student; invalid data returns errors and the student re-enters the information; valid data is saved in the DB and an acceptance email is sent.",
      "<b>Enroll in a seminar</b> (aStudent:Student, :Seminar, :Course):<pre>Student → Seminar : enrollStudent\nSeminar → Course  : isStudentEligible\nCourse  → Student : getSeminarHistory\nStudent ┄&gt; Course : seminarHistory\nCourse ┄&gt; Seminar : eligibilityStatus\nSeminar ┄&gt; Student: enrollmentStatus</pre>Each call (solid) gets its answer (dashed), and the last call is answered first."
     ],
     "fig": [
      "se-9-atmseq"
     ],
     "figH": {
      "se-9-atmseq": "The ATM withdrawal, one alt frame at a time"
     }
    },
    {
     "h": "State machine diagram",
     "pts": [
      "<b>State diagram</b>: presents the <b>states an object can be in</b> along with the <b>transitions</b> between the states, and shows the starting point and endpoint of a sequence of state changes.",
      "<b>Difference from other diagrams</b>: the others model a <b>group</b> of classes, objects, or use cases; a state diagram shows the states of a <b>single object</b>.",
      "<b>Examples</b>: a light switches from Off to On; a remote control changes the TV channel; after an appropriate time a washing machine goes from Washing to Rinsing; a project: submitted, evaluated, accepted, rejected, monitored, audited, finished, delayed.",
      "<b>Notation</b>: filled circle = start; rounded rectangle = state; arrow = transition with its <b>event</b> written on it; [condition] = guard; circle in a ring = end. A state can hold actions: <b>do /</b>, <b>entry /</b>, <b>exit /</b>.",
      "<b>Taxi</b>: two states, two events.<pre>(●) → [Waiting]\n   ──Get_Taxi──→ [Riding]\n   ──Reach_Destination──→ (◉)</pre>",
      "<b>Lab exercise: car agency.</b> The customer enters the car, its papers are reviewed, and the car is investigated. If the repair takes one day it is queued; if more, it is stored in the garage and moved to the queue when its repair day is today. After repair the customer checks it: not satisfied, it is queued again; satisfied, it is released.<pre>(●) ─Enter car→ [Entered]\n ─Review paper→ [Reviewed]\n ─investigate car→ [Car investigated]\n[Car investigated]\n ├[num_of_days = 1]→ [Queued]\n └[num_of_days &gt; 1]→ [Stored in Garage]\n      ─[repair = 1 day]→ [Queued]\n[Queued] ─Repair→ [Repaired]\n ─Review→ [Customer Review]\n ├ not satisfied → [Queued]\n └ satisfied → [Released] → (◉)</pre>",
      "<b>Hotel reservation</b> (event over action): Null to Requested (room request). Requested to Confirmed (room available / <b>decrement</b> room count) or to On waiting list (no room / put on list). Waiting to Confirmed (room available / decrement) or Canceled (customer gives up / remove from list). Confirmed to Canceled (customer cancels / <b>increment</b>) or Used (customer moves in / none). Used to Archived (customer pays / increment).",
      "<b>Microwave</b>: Waiting; full power (600) or half power (300); timer to Set time (number stays there); <b>close door to Enabled</b> ('Ready'), <b>open door to Disabled</b> ('Waiting'); start to Operation. From Operation, open door goes to Disabled and cancel goes back to Waiting. Before the timer you can switch between full and half power.",
      "<b>ATM</b>: Reading card, Reading PIN, Choosing transaction, Performing transaction, Ejecting card, end. An unreadable card, or Cancel while reading the PIN or choosing, goes to Ejecting card. \"Customer wants to do another\" goes back to Choosing. <b>Too many invalid PINs</b> goes straight to the end with the <b>card retained</b>.",
      "<b>Two more figures</b>. The diagram also shows how an entity <b>responds to events</b> by changing state.<pre>(●) → [Start]\n ─digit(n)→ [Partial Dial]\n[Partial Dial] ─digit(n)→ itself\n ─[number.isValid()]→ (◉)\n\n(●) → [Enrollment]\n ─term started→ [Being Taught]\n ─classes end→ [Final Exams]\n ─closed→ (◉)\n[Enrollment] ─canceled→ (◉)\n[Being Taught] ─student dropped→ (●)\n  ├[seminar size &gt; 0]→ [Being Taught]\n  └[seminar size = 0]→ (◉)</pre>In Dialing, Start has entry / start dial tone and exit / stop dial tone. In Seminar, the small black circle after \"student dropped\" is a <b>junction</b>, not a start ‡."
     ],
     "fig": [
      "se-9-car",
      "se-9-hotel"
     ],
     "figAt": {
      "se-9-car": 5,
      "se-9-hotel": 6
     },
     "figH": {
      "se-9-car": "The car agency state machine, drawn step by step",
      "se-9-hotel": "Three reservations, two rooms: fire the events"
     }
    },
    {
     "h": "The other diagrams",
     "pts": [
      "<b>Communication diagram</b> (old name: collaboration): models the dynamic behavior of a use case like the sequence diagram, but focuses on the <b>collaboration and relationships of objects rather than the time sequence</b>. Objects are joined by <b>links</b>, and the order is given by <b>numbers on the messages</b> (1: create schedule(), 2: get course offerings()...).",
      "<b>Component diagram</b>: shows the <b>dependencies among software components</b> and the artifacts that implement them (source files, binary files, executables, scripts, tables). Components are the modular parts of the system, hidden behind an external <b>interface</b>.",
      "<b>Deployment diagram</b>: a static view of the <b>run-time configuration of hardware nodes</b> and the software components that run on those nodes, i.e. <b>which artifacts reside on which hardware</b>, and the middleware between machines. A node is drawn as a <b>3D box</b>.",
      "<b>Object diagram</b> (instance diagram): shows <b>instances instead of classes</b>. Names are underlined as <code>instance:Class</code>, e.g. <code>mathStat:Department</code>. Useful for small pieces with complicated, especially <b>recursive</b>, relationships.",
      "<b>Package diagram</b>: simplifies complex class diagrams by grouping classes into packages. A <b>package is a collection of logically related UML elements</b>, drawn as a <b>file folder</b>; dashed arrows between folders are dependencies (UI to Ordering).",
      "<b>Composite structure diagram</b>: explores run-time instances collaborating over communications links; shows the <b>internal structure (parts and connectors)</b> of a structured classifier or collaboration.",
      "<b>Timing diagram</b>: the behavior of objects in a given period of time; a <b>special form of a sequence diagram</b> with the <b>axes reversed</b>: time increases from <b>left to right</b> and lifelines are in separate compartments arranged <b>vertically</b>.",
      "<b>Interaction overview diagram</b>: overview of the flow of control of the interactions; a <b>variant of the activity diagram</b> where the <b>nodes are interactions</b>. Messages and lifelines are hidden.",
      "<b>Notation in the figures</b>. <b>Component</b>: a rectangle with a small component icon; an interface it <b>provides</b> is a small circle, an interface it <b>requires</b> is a half circle around it or a dashed arrow to it. <b>Deployment</b>: 3D boxes joined by lines with the connection type: :WebServer &lt;&lt;RMI&gt;&gt; :ApplicationServer &lt;&lt;JDBC&gt;&gt; :DBServer. <b>Artifact</b>: a physical file on a node. <b>Composite structure</b>: a dashed ellipse for the collaboration (Enroll in Seminar), joined to its parts by lines with role names. <b>Interaction overview</b>: activity symbols with frames <b>sd</b> (a drawn interaction) and <b>ref</b> (a reference to one).",
      "<b>Communication example</b>, process order: 1: press() from Customer to :UI.FillButton, 2: fillOrder() to :ProcessOrderControl, then the control sends 3: setStatus() to :Order, 4: updateQuantity() to :Product and 5: changeStatus() to :UI.OrderDetail. <b>Timing example</b>: Printer (idle, receive data, printing) above PC (idle, processing, reporting) on one time axis from 0 to 10."
     ],
     "table": [
      [
       "If the question says",
       "The diagram is"
      ],
      [
       "Actors and what the system offers them",
       "Use case"
      ],
      [
       "Flow of steps, decisions, parallel work",
       "Activity"
      ],
      [
       "Classes, attributes, inheritance",
       "Class"
      ],
      [
       "Messages in time order",
       "Sequence"
      ],
      [
       "Messages with numbers, links between objects",
       "Communication"
      ],
      [
       "Life of one object, events change it",
       "State machine"
      ],
      [
       "Which software is on which hardware",
       "Deployment"
      ],
      [
       "Software parts and interfaces",
       "Component"
      ],
      [
       "Instances at one moment",
       "Object"
      ],
      [
       "Folders of related classes",
       "Package"
      ]
     ]
    }
   ],
   "cards": [
    [
     "What is UML?",
     "A graphical language for visualizing, specifying, constructing, and documenting the artifacts of a software-intensive system."
    ],
    [
     "Four aims of modeling",
     "Visualize the system as you want it to be; specify its structure or behavior; give a template that guides construction; document the decisions made."
    ],
    [
     "Four principles of modeling",
     "The chosen model influences how the problem is attacked; models have different levels of precision; the best models are connected to reality; no single model is sufficient."
    ],
    [
     "Structural UML diagrams",
     "Class, component, deployment, object, composite structure, package (and profile in UML 2.2). Irrespective of time."
    ],
    [
     "Behavioral UML diagrams",
     "Activity, state machine, use case, and the interaction diagrams: sequence, communication, interaction overview, timing."
    ],
    [
     "Use case",
     "A set of scenarios describing an interaction between a user and a system; it gives something of measurable value to an actor. Drawn as a horizontal ellipse."
    ],
    [
     "Actor",
     "A person, organization, or external system that plays a role in one or more interactions with your system. Drawn as a stick figure."
    ],
    [
     "include vs extend",
     "include: the base always uses the other use case; arrow from base to included. extend: optional extra behavior; arrow from extra to base."
    ],
    [
     "Primary and secondary actors",
     "Primary: use the main functionality of the system. Secondary: maintain, administrate, and keep the system working."
    ],
    [
     "Activity diagram",
     "Essentially a flowchart that shows the activities performed by a system (flow of control)."
    ],
    [
     "Decision vs fork",
     "Decision (diamond): one of the paths is taken, by its guard. Fork (thick bar): all outgoing flows run concurrently."
    ],
    [
     "Join (synchronization bar)",
     "Combines concurrent activities into one flow where only one activity occurs at a time."
    ],
    [
     "Three compartments of a class box",
     "Class name, attributes, operations (top to bottom)."
    ],
    [
     "Visibility symbols + # -",
     "+ public, # protected, - private."
    ],
    [
     "Aggregation vs composition",
     "Aggregation (empty diamond): the child can exist independently of the parent. Composition (filled diamond): the child cannot exist without the parent."
    ],
    [
     "Generalization terms",
     "No parents: base or root class. No children: leaf class. One parent: single inheritance. More than one parent: multiple inheritance."
    ],
    [
     "Dependency and realization",
     "Dependency: one class uses another (dashed arrow). Realization: a class implements the functionality defined in another."
    ],
    [
     "Synchronous vs asynchronous message",
     "Synchronous (call): the sender waits for the receiver to carry out the operation. Asynchronous: the sender does not wait."
    ],
    [
     "Lifeline and activation",
     "Lifeline: vertical dashed line showing the object's presence over time. Activation: thin rectangle on it showing when the object is executing."
    ],
    [
     "Combined fragments ref, opt, loop",
     "ref: references another interaction. opt: executed if the guard is true. loop: executed as long as the first guard is true."
    ],
    [
     "State diagram",
     "Presents the states a single object can be in, the transitions between them, and the start and end points."
    ],
    [
     "Communication, deployment and timing diagrams",
     "Communication: relationships between objects, numbered messages. Deployment: which artifacts reside on which hardware. Timing: time runs left to right."
    ]
   ],
   "qa": [
    [
     "Researchers are placed into a database maintained by the state. Information of interest includes researcher name, title, position, date began current position, number of years at current position; university name, location, enrollment; and research interests. Researchers are associated with one institution, and each can have up to five research interests. More than one researcher can have the same interest, and the system tracks the ranking of the best researchers for each interest. The system produces the number of researchers at each university, contact information, and interests without researchers, and changes rankings. Create the class diagram.",
     "Three classes. Institution: name, location, enrollment; Number of researchers(). Researcher: name, title, position, date of current position, /years at current institution (derived); Produce contact info(). Research Interests: description, top researcher; Find no assoc. researcher(), Change researcher ranking(). Associations: Institution 1 (associated) 1..* Researcher; Researcher 1..* (has) 1..5 Research Interests.",
     "Lab sheet"
    ],
    [
     "Car agency: the customer enters the car, the car's papers are reviewed, then the car is investigated. If the repair takes one day it is queued; if it is more than one day it is stored in the garage and moved to the queue when the repair day is today. After it is repaired it goes to customer check: if not satisfied it is queued, if satisfied it is released. Draw the state machine diagram.",
     "Start, (enter car) Entered, (review paper) Reviewed, (investigate car) Car investigated. From Car investigated: [num_of_days = 1] to Queued; [num_of_days > 1] to Stored in Garage. Stored in Garage, [repair = 1 day], to Queued. Queued, (repair), to Repaired, (review), to Customer Review. Customer Review: not satisfied, back to Queued; satisfied, to Released, then the end. States are rounded rectangles; events and [guards] are written on the arrows.",
     "Lab sheet"
    ],
    [
     "A bank ATM lets customers withdraw, query and transfer after their PIN is validated. An operator adds cash, starts it up and shuts it down. Describe its use case diagram.",
     "Actors: ATM Customer (left) and Operator (right), outside the system rectangle. Customer use cases: Withdraw Funds, Query Account, Transfer Funds, each joined to the customer by a solid line. Operator use cases: Add Cash, Startup, Shutdown. The common part, Validate PIN, is a separate use case: a dashed arrow with <<include>> goes from each of the three customer use cases to it.",
     "Lecture example"
    ],
    [
     "Explain the Search use case of the library management system with a use case description.",
     "Name: Search. Primary actors: administrator, librarian, faculty member, students. Precondition: the book or student to be searched has been registered in the database. Main scenario: 1. the user logs in; 2. enters the book name, ISBN or author name and presses search; 3. the book is displayed; 4. to search for a student, the administrator or staff logs in; 5. and enters the student's id; 6. to search for a staff member, the administrator enters his login id; 7. if successful he can search for any of the staff members. Alternate scenarios: the login fails; the users can re-register themselves; if a member is not found the administrator should add him; if the book is not found it should be added.",
     "Lecture example"
    ],
    [
     "What is the difference between association, aggregation and composition?",
     "Association is the general link between two classes that communicate; it is a solid line, with multiplicity and optional direction. Aggregation and composition are special cases of association, where an object of one class owns an object of another. Aggregation: the child can exist independently of the parent (Class and Student), drawn with an empty diamond at the whole. Composition: the child cannot exist independently of the parent (House and Room), drawn with a filled diamond at the whole.",
     "Lecture question"
    ],
    [
     "What are the parts of a sequence diagram and the types of messages?",
     "Parts: objects or participants (rectangles with underlined names), lifelines (vertical dashed lines), activation boxes (thin rectangles on the lifelines), and messages (arrows); time goes down. Messages: synchronous (call), where the sender waits for the receiver to carry out the operation, and asynchronous, where the sender does not wait. A return is a dashed arrow. Combined fragments: ref, opt, loop, alt."
    ],
    [
     "How does a state diagram differ from the other UML diagrams? Give an example.",
     "The other diagrams model a group of classes, objects or use cases; a state diagram shows the states of a single object. It shows its states, the transitions caused by events, and the start and end points. Example: a person waiting for a taxi: start, Waiting, event Get_Taxi, Riding, event Reach_Destination, end."
    ],
    [
     "Compare the sequence, communication and timing diagrams.",
     "All three are interaction diagrams. Sequence: collaboration of objects based on a time sequence; time goes down. Communication: focuses on the relationships and collaboration of objects; the order is given by message numbers. Timing: a special form of the sequence diagram with reversed axes; time increases from left to right and the lifelines are in separate compartments arranged vertically."
    ],
    [
     "List the UML diagrams in their two groups.",
     "Structural (irrespective of time): class, component, deployment, object, composite structure, package; UML 2.2 adds profile. Behavioral: activity, state machine, use case, and the interaction diagrams: sequence, communication, interaction overview, timing. Together 13, or 14 with profile."
    ]
   ],
   "quiz": [
    {
     "q": "UML is a graphical language for visualizing, specifying, constructing, and",
     "o": [
      [
       "compiling the source code of a system",
       "UML models can be mapped to code, but UML itself compiles nothing."
      ],
      [
       "testing the performance of a system",
       "Tests can be documented with UML, but measuring performance is not one of its four verbs."
      ],
      [
       "documenting the artifacts of a software-intensive system",
       "Correct. The four verbs are visualizing, specifying, constructing and documenting."
      ],
      [
       "managing the budget of a software project",
       "Budgets belong to project management; UML describes the system itself."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of these is a structural diagram?",
     "o": [
      [
       "Deployment",
       "Correct. It is a static view of hardware nodes and the software on them."
      ],
      [
       "Sequence",
       "Sequence is an interaction diagram, so it is behavioral."
      ],
      [
       "Activity",
       "Activity shows a flow of control, which is behavior."
      ],
      [
       "State machine",
       "It shows how one object changes with events, so it is behavioral."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which of these can be an actor in a use case diagram?",
     "o": [
      [
       "Only a human user",
       "The definition also names organizations and external systems."
      ],
      [
       "A person, an organization, or an external system",
       "Correct. Anything outside the system that plays a role in interactions with it."
      ],
      [
       "A function inside the system",
       "A function offered by the system is a use case (an ellipse), not an actor."
      ],
      [
       "A table of the database of the system",
       "Internal storage is part of the system, and actors are outside it."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the ATM model, Withdraw Funds, Query Account and Transfer Funds all need the PIN to be checked. How is this drawn?",
     "o": [
      [
       "Validate PIN with a solid line to the Operator",
       "The operator adds cash, starts up and shuts down; he has nothing to do with the customer's PIN."
      ],
      [
       "Dashed &lt;&lt;extend&gt;&gt; arrows from Validate PIN to the three",
       "Extend is optional behavior, but the PIN is always checked."
      ],
      [
       "Three generalization triangles at Validate PIN",
       "The three use cases are not special kinds of Validate PIN; they use it."
      ],
      [
       "Dashed &lt;&lt;include&gt;&gt; arrows from the three to Validate PIN",
       "Correct. The common part is taken out and each base use case always includes it."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the restaurant example, \"Order Water\" is joined to \"Order Food\" by a dashed arrow. The arrow is",
     "o": [
      [
       "extend, pointing to Order Food",
       "Correct. Ordering water is optional, and an extend arrow points to the base use case."
      ],
      [
       "include, pointing to Order Water",
       "Include would mean that every food order always contains water."
      ],
      [
       "extend, pointing to Order Water",
       "The name is right but the direction is reversed: extend goes from the extra to the base."
      ],
      [
       "include, pointing to Order Food",
       "It is optional so it is not include, and an include arrow starts at the base."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the difference between a decision and a fork in an activity diagram?",
     "o": [
      [
       "A decision runs all paths, a fork runs only one",
       "This is exactly reversed: the fork is the one that starts all of its paths."
      ],
      [
       "Both take one path, but a fork has no conditions",
       "A fork does not choose at all: every outgoing flow starts."
      ],
      [
       "A decision takes one path, a fork starts all paths together",
       "Correct. The guard chooses one path at a diamond; a fork begins concurrent flows."
      ],
      [
       "A decision ends the activity, a fork begins it",
       "The start is a filled circle and the end is a circle in a ring."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the login activity diagram, what happens after \"Invalid login/password\"?",
     "o": [
      [
       "The diagram ends",
       "The end symbol is reached only after a successful login."
      ],
      [
       "The flow returns to entering the login name and password",
       "Correct. The arrow goes back up, which makes a loop."
      ],
      [
       "The client's settings are displayed",
       "Settings are displayed only on the Yes path."
      ],
      [
       "The card is confiscated",
       "Confiscating a card belongs to the ATM text, not to a web login page."
      ]
     ],
     "a": 1
    },
    {
     "q": "A class box contains <code>#width: int</code>. What does # mean?",
     "o": [
      [
       "Public",
       "Public is written with a plus sign (+) before the name."
      ],
      [
       "Private",
       "Private is written with a minus sign (-) before the name."
      ],
      [
       "Static",
       "Static members are underlined in UML ‡; # is a visibility symbol."
      ],
      [
       "Protected",
       "Correct. The slide marks + public, # protected, - private."
      ]
     ],
     "a": 3
    },
    {
     "q": "House and Room: rooms do not exist separate to a house. Which relationship is it, and how is it drawn?",
     "o": [
      [
       "Aggregation, an empty diamond at House",
       "In aggregation the part could exist without the whole, and a room cannot."
      ],
      [
       "Composition, a filled diamond at House",
       "Correct. The child cannot exist independently, and the diamond is at the whole."
      ],
      [
       "Generalization, a triangle at House",
       "A room is not a kind of house, so it is not inheritance."
      ],
      [
       "Composition, a filled diamond at Room",
       "The relationship is right but the diamond must be at the whole, not at the part."
      ]
     ],
     "a": 1
    },
    {
     "q": "Student ───── 1..* Instructor. What does the 1..* at the Instructor end say?",
     "o": [
      [
       "Each student is linked with one or more instructors",
       "Correct. The number at an end counts the objects of that end for one object of the other end."
      ],
      [
       "Each instructor is linked with one or more students",
       "That would be written at the Student end."
      ],
      [
       "There is exactly one instructor in the system",
       "The star means many; the text does not limit the whole system."
      ],
      [
       "A student may have no instructor",
       "The minimum is 1; zero would be written 0..*."
      ]
     ],
     "a": 0
    },
    {
     "q": "A class with no children is called",
     "o": [
      [
       "a base class",
       "A base class is one with no parents, at the top of the tree."
      ],
      [
       "a root class",
       "Root is the other name of the base class, at the top."
      ],
      [
       "a leaf class",
       "Correct. Nothing inherits from it, so it is at the end of the tree."
      ],
      [
       "a dependent class",
       "Dependency is about using another class, not about inheritance."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the slide's solution of the researchers exercise, which multiplicity is written at the Research Interests end?",
     "o": [
      [
       "1",
       "1 stands at the Institution end: each researcher has one institution."
      ],
      [
       "1..*",
       "1..* stands at the Researcher end of both associations."
      ],
      [
       "0..5",
       "The text says only \"up to five\", so 0..5 could be argued ‡, but the slide's solution writes 1..5."
      ],
      [
       "1..5",
       "Correct. Each researcher can have up to five interests."
      ]
     ],
     "a": 3
    },
    {
     "q": "In which message does the sender NOT wait for the operation to complete?",
     "o": [
      [
       "Asynchronous",
       "Correct. The sender transfers control to the receiver and continues."
      ],
      [
       "Synchronous",
       "With a synchronous message the sender waits for the receiver to carry out the operation."
      ],
      [
       "Call",
       "Call is the other name of the synchronous message on the slide."
      ],
      [
       "Return",
       "A return is the reply that the waiting sender gets back."
      ]
     ],
     "a": 0
    },
    {
     "q": "On a sequence diagram, the thin rectangle on a lifeline shows",
     "o": [
      [
       "the object being deleted",
       "The rectangle shows activity; deletion is a different mark at the end of a lifeline ‡."
      ],
      [
       "when the object is executing",
       "Correct. From its start occurrence to its finish occurrence."
      ],
      [
       "the name of the object",
       "The name is in the rectangle at the top, underlined."
      ],
      [
       "an optional fragment of the interaction",
       "An optional fragment is a frame with \"opt\" in its corner around some messages."
      ]
     ],
     "a": 1
    },
    {
     "q": "A state diagram shows the states of",
     "o": [
      [
       "a group of classes",
       "That is what the other diagrams model; the slide stresses the difference."
      ],
      [
       "all actors of the system",
       "Actors and what they do are in the use case diagram."
      ],
      [
       "a single object",
       "Correct. For example one car in the agency, from Entered to Released."
      ],
      [
       "the hardware nodes",
       "Hardware nodes are in the deployment diagram."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the car agency diagram, the customer reviews the repaired car and is not satisfied. What is the next state?",
     "o": [
      [
       "Stored in Garage",
       "The garage is only for repairs of more than one day, right after the investigation."
      ],
      [
       "Released",
       "Released comes only when the customer is satisfied."
      ],
      [
       "Reviewed",
       "Reviewed is about the papers, near the beginning."
      ],
      [
       "Queued",
       "Correct. The arrow \"not satisfied\" goes back to Queued to be repaired again."
      ]
     ],
     "a": 3
    },
    {
     "q": "A timing diagram is a special form of a sequence diagram in which time increases from left to right.",
     "o": [
      [
       "True",
       "Correct. The axes are reversed, and the lifelines are in compartments arranged vertically."
      ],
      [
       "False",
       "The slide says exactly this: the axes are reversed compared with the sequence diagram, where time goes down."
      ]
     ],
     "a": 0
    }
   ]
  },
  {
   "n": 10,
   "title": "Project Scheduling",
   "notes": [
    {
     "h": "Project scheduling: the seven steps",
     "pts": [
      "<b>Project-task scheduling</b> is an important <b>project planning activity</b>. To schedule the project activities, the software project manager does seven things, in this order.",
      "(1) <b>Identify all the tasks</b> needed to complete the project. (2) <b>Break down</b> large tasks into small activities.",
      "(3) Determine the <b>dependency</b> among different activities. (4) Establish the most likely <b>estimates for the time durations</b> necessary to complete the activities.",
      "(5) <b>Allocate resources</b> to activities. (6) Plan the <b>starting and ending dates</b> for the various activities.",
      "(7) Determine the <b>critical path</b>. A <b>critical path</b> is the <b>chain of activities that determines the duration of the project</b>."
     ]
    },
    {
     "h": "Work breakdown structure (WBS) of the MIS problem",
     "pts": [
      "The slide example is an <b>MIS application</b>. The WBS is a <b>tree</b>: the whole project is the root, and each level breaks it into smaller tasks (steps 1 and 2 above).",
      "Level 1 has five boxes: <b>Requirements specification, Design, Code, Test, Document</b>.",
      "<b>Design</b> is split into <b>Database part</b> and <b>Graphical user interface part</b>, and in the drawing <b>Test</b> has the same two parts.",
      "In the task table and the network that follow, it is <b>Code</b> that has the two parts, and testing is one task, \"Integrate and test\". So in the WBS drawing the two arrows under Test fit Code better ‡. If you are asked to copy the slide, draw it as printed.",
      "The WBS shows <b>what</b> has to be done. It does <b>not</b> show the order or the time; the activity network and the Gantt chart do that."
     ],
     "code": "MIS Application\n|-- Requirements specification\n|-- Design\n|   |-- Database part\n|   `-- Graphical user interface part\n|-- Code\n|-- Test\n|   |-- Database part\n|   `-- Graphical user interface part\n`-- Document"
    },
    {
     "h": "ES, EF, LS, LF and slack",
     "pts": [
      "<b>ES</b> (earliest start): the earliest time a task can begin, when all the tasks it depends on are finished. It is the <b>largest EF of its predecessors</b>; it is 0 if there are none.",
      "<b>EF</b> (earliest finish) = ES + duration. So from a table that gives ES and EF you get the <b>duration = EF - ES</b>.",
      "<b>LF</b> (latest finish): the latest time a task may end without delaying the project. It is the <b>smallest LS of its successors</b>; for a last task it is the project duration. <b>LS</b> = LF - duration.",
      "<b>Slack</b> (float) = LS - ES: how long the task can be late without delaying the project. <b>Tasks with slack 0 are critical.</b>",
      "The slides print only ES and EF and define the critical path by the longest path. LS, LF and slack are the standard way to check it ‡, and they give the same critical path."
     ],
     "formula": [
      "ES = max(EF of all predecessors)",
      "EF = ES + duration",
      "LF = min(LS of all successors)",
      "LS = LF - duration",
      "Slack = LS - ES = LF - EF"
     ]
    },
    {
     "h": "MIS problem: durations and activity network",
     "pts": [
      "The slide gives the first, third and fourth columns (task, ES, EF). <b>Step 1:</b> duration = EF - ES, for example Code database = 165 - 60 = <b>105</b>.",
      "<b>Step 2, dependencies:</b> a task depends on the task whose EF equals its ES. Both designs and the user manual start at 15, after Specification. Code database starts at 60 after Design database; Code GUI starts at 45 after Design GUI.",
      "<b>Integrate and test</b> needs <b>both</b> codes: ES = max(165, 90) = <b>165</b>.",
      "<b>Step 3, network:</b> each box holds a task and its duration; arrows show the dependencies. The last box is <b>Finish</b> with duration 0. Integrate and test and Write user manual both lead to Finish."
     ],
     "table": [
      [
       "Task",
       "Duration",
       "ES",
       "EF",
       "Depends on"
      ],
      [
       "Specification",
       "15",
       "0",
       "15",
       "none"
      ],
      [
       "Design database",
       "45",
       "15",
       "60",
       "Specification"
      ],
      [
       "Design GUI part",
       "30",
       "15",
       "45",
       "Specification"
      ],
      [
       "Code database",
       "105",
       "60",
       "165",
       "Design database"
      ],
      [
       "Code GUI part",
       "45",
       "45",
       "90",
       "Design GUI part"
      ],
      [
       "Integrate and test",
       "120",
       "165",
       "285",
       "Code database, Code GUI part"
      ],
      [
       "Write user manual",
       "60",
       "15",
       "75",
       "Specification"
      ]
     ],
     "code": "Spec 15 -> Design DB 45 -> Code DB 105\nSpec 15 -> Design GUI 30 -> Code GUI 45\nSpec 15 -> User manual 60\n\nCode DB 105, Code GUI 45\n           -> Integrate and test 120\nIntegrate and test 120 -> Finish 0\nUser manual 60         -> Finish 0",
     "fig": [
      "se-10-net"
     ],
     "figH": {
      "se-10-net": "From the table to the network: ES and EF, box by box"
     }
    },
    {
     "h": "Critical Path Method (CPM)",
     "pts": [
      "<b>Slide rule:</b> the <b>minimum time (MT) to complete the project is the maximum of all paths from start to finish</b>. The path with this maximum is the critical path.",
      "Path 1, through the database: 15 + 45 + 105 + 120 = <b>285</b>.",
      "Path 2, through the GUI: 15 + 30 + 45 + 120 = <b>210</b>. Path 3, through the user manual: 15 + 60 = <b>75</b>.",
      "<b>MT = max(285, 210, 75) = 285.</b> Critical path: <b>Specification, Design database, Code database, Integrate and test</b> (the blue arrows on the slide).",
      "Why minimum and maximum together? The paths run at the same time, but the project ends only when the <b>longest</b> one ends. So it cannot take less than the longest path."
     ],
     "fig": [
      "se-10-paths"
     ],
     "figH": {
      "se-10-paths": "Three paths run together: the longest one decides"
     }
    },
    {
     "h": "MIS problem: LS, LF and slack",
     "pts": [
      "Work <b>backwards</b> from 285. Integrate: LF 285, LS 165. Both codes must end by 165: Code database LS = 165 - 105 = 60, Code GUI LS = 165 - 45 = 120.",
      "Design GUI: LF 120, LS 90, slack 75. Write user manual: LF 285, LS 225, slack <b>210</b>.",
      "Specification has three successors with LS 15, 90 and 225. Take the smallest: LF = 15, LS = 0.",
      "The four tasks with slack 0 are exactly the critical path. The 75 days of the two GUI tasks are <b>shared</b>: if Design GUI uses them all, none is left for Code GUI."
     ],
     "table": [
      [
       "Task",
       "Duration",
       "ES",
       "EF",
       "LS",
       "LF",
       "Slack"
      ],
      [
       "Specification",
       "15",
       "0",
       "15",
       "0",
       "15",
       "0"
      ],
      [
       "Design database",
       "45",
       "15",
       "60",
       "15",
       "60",
       "0"
      ],
      [
       "Design GUI part",
       "30",
       "15",
       "45",
       "90",
       "120",
       "75"
      ],
      [
       "Code database",
       "105",
       "60",
       "165",
       "60",
       "165",
       "0"
      ],
      [
       "Code GUI part",
       "45",
       "45",
       "90",
       "120",
       "165",
       "75"
      ],
      [
       "Integrate and test",
       "120",
       "165",
       "285",
       "165",
       "285",
       "0"
      ],
      [
       "Write user manual",
       "60",
       "15",
       "75",
       "225",
       "285",
       "210"
      ]
     ],
     "fig": [
      "se-10-back"
     ],
     "figH": {
      "se-10-back": "Walk back from day 285: LS, LF and slack"
     }
    },
    {
     "h": "Gantt chart of the MIS problem",
     "pts": [
      "A <b>Gantt chart</b> has time on the horizontal axis and one bar for each task. The bar starts at ES and its length is the duration. In the chart above one block is 15 days.",
      "In the slide chart the filled part of a bar is the work, and the <b>white part is the slack</b> of a non-critical task (GUI parts and the manual). Critical tasks have no white part. The slide drawing is not exact ‡: it leaves Design GUI only up to day 60 (its slack is 75) and ends the filled part of the manual at day 45 (its EF is 75). Draw yours from the table.",
      "The slide writes calendar dates: Jan 1, Jan 15, March 15, April 1, July 15, Nov 15. They do not match the table ‡: with 30-day months, day 45 is Feb 15, day 60 is March 1, day 165 is June 15 and day 285 is <b>Oct 15</b>. After January the printed dates are one month late.",
      "In the exam, number the axis with the <b>days of the table</b> (0, 15, 45, 60, 75, 90, 165, 285). This is always right."
     ],
     "code": "Specification    |█\nDesign database  |·███\nDesign GUI part  |·██\nCode database    |····███████\nCode GUI part    |···███\nIntegrate + test |···········████████\nWrite user manual|·████",
     "fig": [
      "se-10-gantt"
     ],
     "figH": {
      "se-10-gantt": "Move the day line across the Gantt chart"
     }
    },
    {
     "h": "Exercise with 12 tasks (A to L): data and Gantt chart",
     "pts": [
      "The question: <b>draw the Gantt chart, write the tasks that construct the critical path, and calculate the project completion time if the tasks H, E, K slip 2 days each</b>.",
      "<b>The slide is not consistent about J ‡.</b> Its dependency table says J depends only on <b>F</b>, but its Gantt chart starts J at day 11, when <b>G</b> ends. The reason is the developer: <b>Li does both G and J</b>, so they cannot run at the same time.",
      "The slide answer (critical path E, F, G, J, K, L and 20 days) is right only with <b>J after G</b>. So we use J after G; the chart above is drawn this way, one block = one day."
     ],
     "table": [
      [
       "Task",
       "Description",
       "Developer",
       "Days",
       "Depends on"
      ],
      [
       "A",
       "User interface design",
       "Jo",
       "2",
       "none"
      ],
      [
       "B",
       "User interface prototype",
       "Jo",
       "3",
       "A"
      ],
      [
       "C",
       "Evaluate / repair user interface",
       "Jo",
       "4",
       "B"
      ],
      [
       "D",
       "Implement user interface",
       "Jo",
       "4",
       "C, F"
      ],
      [
       "E",
       "System design",
       "Ann",
       "3",
       "none"
      ],
      [
       "F",
       "Class design",
       "Ann and Li",
       "4",
       "E"
      ],
      [
       "G",
       "Implement base logic",
       "Li",
       "4",
       "F"
      ],
      [
       "H",
       "Implement encryption",
       "Ann",
       "6",
       "F"
      ],
      [
       "I",
       "Implement communication",
       "Ravi",
       "5",
       "F"
      ],
      [
       "J",
       "Implement directory crawler",
       "Li",
       "4",
       "F (chart: after G)"
      ],
      [
       "K",
       "Integration testing",
       "all",
       "2",
       "D, G, H, I, J"
      ],
      [
       "L",
       "System test",
       "David",
       "3",
       "K"
      ]
     ],
     "code": "A|██\nB|··███\nC|·····████\nD|·········████\nE|███\nF|···████\nG|·······████\nH|·······██████\nI|·······█████\nJ|···········████\nK|···············██\nL|·················███"
    },
    {
     "h": "Exercise A to L: critical path and completion time",
     "pts": [
      "<b>Paths, with J after G:</b><pre>E F G J K L = 3+4+4+4+2+3 = 20\nA B C D K L = 2+3+4+4+2+3 = 18\nE F H K L   = 3+4+6+2+3   = 18\nE F I K L   = 3+4+5+2+3   = 17\nE F D K L   = 3+4+4+2+3   = 16\nE F G K L   = 3+4+4+2+3   = 16</pre>",
      "<b>Critical path: E, F, G, J, K, L. The project takes 20 days.</b> This is the slide answer.",
      "K waits for D, G, H, I and J: ES = max(13, 11, 13, 12, 15) = 15.",
      "<b>If you follow the printed table only (J after F) ‡:</b> J runs from day 7 to 11, K starts at 13, and the project takes <b>18 days</b> with <b>two</b> critical paths: A, B, C, D, K, L and E, F, H, K, L. That is not the slide answer. In an exam write the dependency you used."
     ],
     "table": [
      [
       "Task",
       "Duration",
       "ES",
       "EF",
       "LS",
       "LF",
       "Slack"
      ],
      [
       "A",
       "2",
       "0",
       "2",
       "2",
       "4",
       "2"
      ],
      [
       "B",
       "3",
       "2",
       "5",
       "4",
       "7",
       "2"
      ],
      [
       "C",
       "4",
       "5",
       "9",
       "7",
       "11",
       "2"
      ],
      [
       "D",
       "4",
       "9",
       "13",
       "11",
       "15",
       "2"
      ],
      [
       "E",
       "3",
       "0",
       "3",
       "0",
       "3",
       "0"
      ],
      [
       "F",
       "4",
       "3",
       "7",
       "3",
       "7",
       "0"
      ],
      [
       "G",
       "4",
       "7",
       "11",
       "7",
       "11",
       "0"
      ],
      [
       "H",
       "6",
       "7",
       "13",
       "9",
       "15",
       "2"
      ],
      [
       "I",
       "5",
       "7",
       "12",
       "10",
       "15",
       "3"
      ],
      [
       "J",
       "4",
       "11",
       "15",
       "11",
       "15",
       "0"
      ],
      [
       "K",
       "2",
       "15",
       "17",
       "15",
       "17",
       "0"
      ],
      [
       "L",
       "3",
       "17",
       "20",
       "17",
       "20",
       "0"
      ]
     ],
     "fig": [
      "se-10-al"
     ],
     "figH": {
      "se-10-al": "Exercise A to L as network, table and Gantt chart"
     }
    },
    {
     "h": "Exercise A to L: H, E and K slip 2 days each",
     "pts": [
      "<b>New durations:</b> H = 6 + 2 = 8, E = 3 + 2 = 5, K = 2 + 2 = 4. Everything else stays the same. Calculate ES and EF again, do not just add 6 days.",
      "E ends at 5, F at 9, G at 13, J at 17, and H = 9 + 8 = 17. So K starts at 17 and ends at 21, and L ends at <b>24</b>. <b>The completion time is 24 days</b>, 4 days late.",
      "<b>Why 4 and not 6?</b> E and K are critical, so each adds 2 days. H has a slack of 2 days, so its slip is absorbed.",
      "After the slip there are <b>two critical paths</b>, both 24 days: <b>E, F, G, J, K, L</b> (5+4+4+4+4+3) and <b>E, F, H, K, L</b> (5+4+8+4+3). H has no slack left.",
      "With the printed table (J after F) the completion time is also <b>24 days</b>, but the only critical path is then E, F, H, K, L ‡."
     ],
     "table": [
      [
       "Task",
       "Duration",
       "ES",
       "EF",
       "LS",
       "LF",
       "Slack"
      ],
      [
       "A",
       "2",
       "0",
       "2",
       "4",
       "6",
       "4"
      ],
      [
       "B",
       "3",
       "2",
       "5",
       "6",
       "9",
       "4"
      ],
      [
       "C",
       "4",
       "5",
       "9",
       "9",
       "13",
       "4"
      ],
      [
       "D",
       "4",
       "9",
       "13",
       "13",
       "17",
       "4"
      ],
      [
       "E",
       "5",
       "0",
       "5",
       "0",
       "5",
       "0"
      ],
      [
       "F",
       "4",
       "5",
       "9",
       "5",
       "9",
       "0"
      ],
      [
       "G",
       "4",
       "9",
       "13",
       "9",
       "13",
       "0"
      ],
      [
       "H",
       "8",
       "9",
       "17",
       "9",
       "17",
       "0"
      ],
      [
       "I",
       "5",
       "9",
       "14",
       "12",
       "17",
       "3"
      ],
      [
       "J",
       "4",
       "13",
       "17",
       "13",
       "17",
       "0"
      ],
      [
       "K",
       "4",
       "17",
       "21",
       "17",
       "21",
       "0"
      ],
      [
       "L",
       "3",
       "21",
       "24",
       "21",
       "24",
       "0"
      ]
     ],
     "code": "A|██\nB|··███\nC|·····████\nD|·········████\nE|█████\nF|·····████\nG|·········████\nH|·········████████\nI|·········█████\nJ|·············████\nK|·················████\nL|·····················███",
     "fig": [
      "se-10-slip"
     ],
     "figH": {
      "se-10-slip": "Delay H, E and K and watch the end date"
     }
    },
    {
     "h": "HW1 solved: T1 to T8",
     "pts": [
      "The slide gives effort in <b>person-months</b>: T1 = 1, T2 = 2, T3 = 2, T4 = 5, T5 = 3, T6 = 1, T7 = 6, T8 = 3, and the order <b>T1 &lt;= T2 &lt;= {T3, T4, T5, T6} &lt;= T7</b>. It means: T2 after T1, the four coding tasks after T2, and T7 after all four. The slides leave it unsolved; this is our solution.",
      "Assumption ‡: <b>one person works on each task</b>, so 1 person-month = 1 month of duration.",
      "<b>Network:</b> T1 to T2; T2 to T3, T4, T5 and T6; these four to T7; T7 to Finish. T8 (user manual) is not in the given order, so it depends on nothing: it starts at 0 and goes straight to Finish.",
      "<b>Paths:</b> through T4: 1+2+5+6 = <b>14</b>; T5: 1+2+3+6 = 12; T3: 1+2+2+6 = 11; T6: 1+2+1+6 = 10; T8 alone: 3.",
      "<b>Critical path: T1, T2, T4, T7. Duration 14 months.</b> If you draw T8 after T1 (as the manual in the MIS problem), it runs from 1 to 4 and nothing else changes."
     ],
     "table": [
      [
       "Task",
       "Duration",
       "ES",
       "EF",
       "LS",
       "LF",
       "Slack"
      ],
      [
       "T1 Requirements",
       "1",
       "0",
       "1",
       "0",
       "1",
       "0"
      ],
      [
       "T2 Design",
       "2",
       "1",
       "3",
       "1",
       "3",
       "0"
      ],
      [
       "T3 Code actuator",
       "2",
       "3",
       "5",
       "6",
       "8",
       "3"
      ],
      [
       "T4 Code sensor",
       "5",
       "3",
       "8",
       "3",
       "8",
       "0"
      ],
      [
       "T5 Code user interface",
       "3",
       "3",
       "6",
       "5",
       "8",
       "2"
      ],
      [
       "T6 Code control",
       "1",
       "3",
       "4",
       "7",
       "8",
       "4"
      ],
      [
       "T7 Integrate and test",
       "6",
       "8",
       "14",
       "8",
       "14",
       "0"
      ],
      [
       "T8 User manual",
       "3",
       "0",
       "3",
       "11",
       "14",
       "11"
      ]
     ],
     "code": "T1|█\nT2|·██\nT3|···██\nT4|···█████\nT5|···███\nT6|···█\nT7|········██████\nT8|███",
     "fig": [
      "se-10-hw1"
     ],
     "figH": {
      "se-10-hw1": "HW1 as network, table and Gantt chart"
     }
    },
    {
     "h": "HW2 solved: 12 activities",
     "pts": [
      "Durations are in <b>weeks</b>, and the predecessors are given in the table. The slides leave this one unsolved too; this is our solution.",
      "<b>Network:</b> two starting activities, 1 and 2. 1 goes to 3 and 4; 2 goes to 5, then 6. Activities 3, 4 and 6 all go to 7, 8 and 9. 6 also goes to 10. 7, 8 and 9 go to 11. 10 and 11 go to 12.",
      "Key starts: modules 7, 8, 9 start at max(EF3, EF4, EF6) = max(6, 8, 9) = <b>9</b>. Activity 11 starts at max(17, 21, 27) = <b>27</b>. Activity 12 starts at max(19, 35) = <b>35</b>.",
      "<b>Critical path: 2, 5, 6, 9, 11, 12</b> = 4+3+2+18+8+2 = <b>37 weeks</b>.",
      "The next longest path is 1, 4, 9, 11, 12 = 4+4+18+8+2 = 36 weeks. So activities 1 and 4 have a slack of only <b>1 week</b>: watch them."
     ],
     "table": [
      [
       "Task",
       "Depends on",
       "Duration",
       "ES",
       "EF",
       "LS",
       "LF",
       "Slack"
      ],
      [
       "1. Obtain requirements",
       "none",
       "4",
       "0",
       "4",
       "1",
       "5",
       "1"
      ],
      [
       "2. Analyze operations",
       "none",
       "4",
       "0",
       "4",
       "0",
       "4",
       "0"
      ],
      [
       "3. Define subsystems",
       "1",
       "2",
       "4",
       "6",
       "7",
       "9",
       "3"
      ],
      [
       "4. Develop database",
       "1",
       "4",
       "4",
       "8",
       "5",
       "9",
       "1"
      ],
      [
       "5. Make decision analysis",
       "2",
       "3",
       "4",
       "7",
       "4",
       "7",
       "0"
      ],
      [
       "6. Identify constraints",
       "5",
       "2",
       "7",
       "9",
       "7",
       "9",
       "0"
      ],
      [
       "7. Build module 1",
       "3, 4, 6",
       "8",
       "9",
       "17",
       "19",
       "27",
       "10"
      ],
      [
       "8. Build module 2",
       "3, 4, 6",
       "12",
       "9",
       "21",
       "15",
       "27",
       "6"
      ],
      [
       "9. Build module 3",
       "3, 4, 6",
       "18",
       "9",
       "27",
       "9",
       "27",
       "0"
      ],
      [
       "10. Write report",
       "6",
       "10",
       "9",
       "19",
       "25",
       "35",
       "16"
      ],
      [
       "11. Integration and test",
       "7, 8, 9",
       "8",
       "27",
       "35",
       "27",
       "35",
       "0"
      ],
      [
       "12. Implementation",
       "10, 11",
       "2",
       "35",
       "37",
       "35",
       "37",
       "0"
      ]
     ],
     "code": " 1|████\n 2|████\n 3|····██\n 4|····████\n 5|····███\n 6|·······██\n 7|·········████████\n 8|·········████████████\n 9|·········██████████████████\n10|·········██████████\n11|···························████████\n12|···································██",
     "fig": [
      "se-10-hw2"
     ],
     "figH": {
      "se-10-hw2": "HW2 as network, table and Gantt chart"
     }
    },
    {
     "h": "Microsoft Project: ideas from the handout",
     "pts": [
      "Lab part, from the older lab 3 and the Microsoft Project 2007 handout. A <b>project</b> is a well-defined sequence of events with an identifiable beginning and ending. A <b>process</b> is different: a project always has a point when it is complete.",
      "<b>Project management</b> is the planning, organising and managing of tasks and resources to accomplish a defined objective, usually with constraints of <b>time and cost</b>. Three phases: <b>creating the project plan, managing the project, progress reporting</b>.",
      "<b>Six steps to set up a project:</b> (1) set a schedule (work days and holidays); (2) define the goals and what needs to be done (phases, tasks, milestones, durations); (3) determine the sequence of tasks; (4) assign resources; (5) review the plan; (6) additional planning issues (budget, who needs status information).",
      "<b>CPM</b> here: a <b>mathematical model</b> that takes into account the relationships between tasks, their duration and resource constraints, to identify which tasks are <b>critical</b>. A task is critical when its delay could affect the <b>end date</b> of the project.",
      "<b>PERT</b> (Program Evaluation Review Technique): a <b>network chart</b>, a graphic representation of how tasks are <b>linked</b>. Use it when the <b>relationships</b> matter more than the time schedule.",
      "<b>Gantt chart</b>: a graphic charting system by <b>Henry L. Gantt</b> that shows activities across a <b>time scale</b>. In Microsoft Project it is the <b>default view</b>: the entry table is on the left, the chart on the right."
     ]
    },
    {
     "h": "Microsoft Project: the lab steps",
     "pts": [
      "<b>1. Task names.</b> Type each task in the <b>Task Name</b> column. The lab project has 13 tasks for buying from a vendor: Draft RFP, Research Requirements, RFP Approval, Send RFPs to Vendors, Vendor 1, 2, 3, and so on.",
      "<b>2. Duration, start and finish.</b> Duration units: <b>m</b> minutes, <b>h</b> hours, <b>d</b> days, <b>w</b> weeks, <b>mo</b> months; a <b>?</b> marks an estimate. In the lab Draft RFP takes 8 days, Tue 11/1/16 to Thu 11/10/16: ten calendar days, because the weekend is not worked.",
      "<b>3. Gantt chart.</b> Project draws a bar for each task. A task with duration <b>0</b> is a <b>milestone</b> and appears as a <b>diamond</b>. Critical tasks are shown in <b>red</b>.",
      "<b>4. Links.</b> The task that must start or finish first is the <b>predecessor</b>; the other is the <b>successor</b>. Types in the handout: <b>FS</b> finish to start (the normal Link Tasks button), <b>SS</b> start to start, <b>FF</b> finish to finish.",
      "<b>Lead</b> is an overlap between linked tasks, entered as a <b>negative</b> number (-1d); <b>lag</b> is a gap (1d).",
      "<b>5. Change schedule.</b> Options, Schedule: week starts on, default start and end time (8:00 AM, 5:00 PM), <b>8 hours per day, 40 hours per week, 20 days per month</b>.",
      "<b>6. Baseline.</b> Before the first task begins, save a <b>baseline</b> (Tools, Tracking, Set Baseline). It is a copy of the planned schedule, used to compare the plan with later versions. The <b>Tracking Gantt</b> view shows both.",
      "<b>Summary tasks</b> are the phases; the tasks under them are <b>subtasks</b>. <b>Indent</b> puts a task one level lower. A summary task is complete only when all its subtasks are complete. This outline is the WBS inside the program."
     ],
     "fig": [
      "se-10-links"
     ],
     "figH": {
      "se-10-links": "Link two tasks: FS, SS, FF, with lead and lag"
     }
    }
   ],
   "cards": [
    [
     "Project-task scheduling",
     "An important project planning activity: identify, order, estimate and date the tasks of a project."
    ],
    [
     "7 steps of scheduling",
     "1. Identify all tasks. 2. Break down large tasks. 3. Determine dependencies. 4. Estimate durations. 5. Allocate resources. 6. Plan starting and ending dates. 7. Determine the critical path."
    ],
    [
     "Critical path",
     "The chain of activities that determines the duration of the project."
    ],
    [
     "Minimum time (MT) to complete a project",
     "The maximum of all paths from start to finish."
    ],
    [
     "Work breakdown structure (WBS)",
     "A tree that breaks the project into smaller and smaller tasks. It shows what to do, not when."
    ],
    [
     "ES of a task",
     "The largest EF of its predecessors (0 if it has none)."
    ],
    [
     "EF of a task",
     "ES + duration"
    ],
    [
     "LF of a task",
     "The smallest LS of its successors (the project duration for a last task) ‡."
    ],
    [
     "LS of a task",
     "LF - duration ‡"
    ],
    [
     "Slack",
     "LS - ES, or LF - EF. Zero slack means the task is critical ‡."
    ],
    [
     "Duration from an ES and EF table",
     "EF - ES"
    ],
    [
     "MIS problem: critical path and time",
     "Specification, Design database, Code database, Integrate and test: 15 + 45 + 105 + 120 = 285."
    ],
    [
     "Exercise A to L: critical path and time",
     "E, F, G, J, K, L: 20 days (with J after G, as in the slide chart)."
    ],
    [
     "Exercise A to L: H, E, K slip 2 days each",
     "24 days. E and K are critical (+2 each); H uses its slack of 2."
    ],
    [
     "HW1: critical path and time",
     "T1, T2, T4, T7: 1 + 2 + 5 + 6 = 14 months."
    ],
    [
     "HW2: critical path and time",
     "2, 5, 6, 9, 11, 12: 4 + 3 + 2 + 18 + 8 + 2 = 37 weeks."
    ],
    [
     "PERT chart against Gantt chart",
     "PERT: a network showing how tasks are linked. Gantt: bars of the activities across a time scale."
    ],
    [
     "Milestone in Microsoft Project",
     "A task with duration zero, shown as a diamond."
    ],
    [
     "Baseline",
     "A saved copy of the planned schedule, set before the first task begins, to compare with later versions."
    ],
    [
     "Lead and lag",
     "Lead: an overlap between linked tasks (negative number). Lag: a gap between them."
    ]
   ],
   "qa": [
    [
     "The MIS problem has these (ES, EF): Specification (0, 15), Design database (15, 60), Design GUI part (15, 45), Code database (60, 165), Code GUI part (45, 90), Integrate and test (165, 285), Write user manual (15, 75). Draw the activity network and the Gantt chart, and show the critical path.",
     "Durations = EF - ES: 15, 45, 30, 105, 45, 120, 60.\nNetwork: Specification goes to Design database, Design GUI and Write user manual. Design database goes to Code database; Design GUI goes to Code GUI. Both codes go to Integrate and test. Integrate and test and the user manual go to Finish (0).\nPaths: 15+45+105+120 = 285; 15+30+45+120 = 210; 15+60 = 75.\nCritical path: Specification, Design database, Code database, Integrate and test. Minimum time = 285.\nGantt: one bar per task from ES to EF, axis marked 0, 15, 45, 60, 75, 90, 165, 285. The slack is 75 for the two GUI tasks and 210 for the manual.",
     "Exam 2025/26"
    ],
    [
     "Exercise A to L (Figures 1 and 2 of the lecture): draw the Gantt chart, write the critical path, and calculate the completion time if H, E and K slip 2 days each.",
     "Take J after G, because Li does both (the slide chart does this).\nBars (start to end): A 0-2, B 2-5, C 5-9, D 9-13, E 0-3, F 3-7, G 7-11, H 7-13, I 7-12, J 11-15, K 15-17, L 17-20.\nCritical path: E, F, G, J, K, L = 3+4+4+4+2+3 = 20 days.\nAfter the slip E = 5, H = 8, K = 4: E 0-5, F 5-9, G 9-13, H 9-17, J 13-17, K 17-21, L 21-24. Completion time = 24 days.\nNow E, F, G, J, K, L and E, F, H, K, L are both critical.\nNote: with J after F only, as the table prints, the first answer would be 18 days, not the slide answer.",
     "Lecture example"
    ],
    [
     "HW1: T1 = 1, T2 = 2, T3 = 2, T4 = 5, T5 = 3, T6 = 1, T7 = 6, T8 = 3 person-months, with T1 <= T2 <= {T3, T4, T5, T6} <= T7. Draw the network and the Gantt chart, and show the critical path.",
     "One person per task, so durations are in months.\nNetwork: T1 to T2; T2 to T3, T4, T5, T6; these to T7; T7 to Finish. T8 is not in the order: from the start straight to Finish.\nBars: T1 0-1, T2 1-3, T3 3-5, T4 3-8, T5 3-6, T6 3-4, T7 8-14, T8 0-3.\nPaths: T1 T2 T4 T7 = 14; through T5 12; through T3 11; through T6 10.\nCritical path: T1, T2, T4, T7 = 14 months.",
     "Lecture homework"
    ],
    [
     "HW2 (12 activities, in weeks): draw the activity network and the Gantt chart.",
     "Bars (start to end): 1: 0-4, 2: 0-4, 3: 4-6, 4: 4-8, 5: 4-7, 6: 7-9, 7: 9-17, 8: 9-21, 9: 9-27, 10: 9-19, 11: 27-35, 12: 35-37.\nNetwork: 1 to 3 and 4; 2 to 5 to 6; 3, 4 and 6 to each of 7, 8, 9; 6 to 10; 7, 8, 9 to 11; 10 and 11 to 12.\nCritical path: 2, 5, 6, 9, 11, 12 = 37 weeks.",
     "Lecture homework"
    ],
    [
     "What does a software project manager need to do in order to schedule the project activities?",
     "1. Identify all the tasks needed to complete the project.\n2. Break down large tasks into small activities.\n3. Determine the dependency among different activities.\n4. Establish the most likely estimates for the time durations necessary to complete the activities.\n5. Allocate resources to activities.\n6. Plan the starting and ending dates for various activities.\n7. Determine the critical path."
    ],
    [
     "Define the critical path and explain the Critical Path Method.",
     "A critical path is the chain of activities that determines the duration of the project. In CPM we use the activity network: add the durations on every path from start to finish. The minimum time (MT) to complete the project is the maximum of all paths. The tasks on that path have no slack, so any delay in them delays the project."
    ],
    [
     "Compare the WBS, the activity network and the Gantt chart.",
     "WBS: a tree of what must be done, no order and no time.\nActivity network: boxes with durations and arrows for dependencies; used to find the paths and the critical path.\nGantt chart: bars on a time scale; shows when each task starts and ends, and what runs in parallel."
    ],
    [
     "What is a baseline in Microsoft Project and when is it set?",
     "A baseline is a copy of the planned schedule. It is set before the first task begins, when the schedule is created and the resource and task conflicts are resolved. It is used to compare the plan with later versions and see what changed. Command: Tools, Tracking, Set Baseline."
    ]
   ],
   "quiz": [
    {
     "q": "Exercise A to L of the lecture (J after G, as in its Gantt chart): which tasks construct the critical path?",
     "o": [
      [
       "A, B, C, D, K, L",
       "This path is 2+3+4+4+2+3 = 18 days, shorter than 20."
      ],
      [
       "E, F, G, J, K, L",
       "Correct. 3+4+4+4+2+3 = 20 days, the longest path."
      ],
      [
       "E, F, H, K, L",
       "This path is 3+4+6+2+3 = 18 days, so H still has 2 days of slack."
      ],
      [
       "E, F, I, K, L",
       "This path is 3+4+5+2+3 = 17 days, the third longest."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "Exercise A to L of the lecture (20 days, J after G): the tasks H, E and K slip 2 days each. What is the project completion time?",
     "o": [
      [
       "22 days",
       "This counts only one of the critical slips; E and K are both critical."
      ],
      [
       "26 days",
       "This adds 2 days three times, but H has 2 days of slack that absorb its slip."
      ],
      [
       "24 days",
       "Correct. E and K add 2 days each; H and J now end together at day 17."
      ],
      [
       "20 days",
       "This would need all three tasks to have slack, but E and K are critical."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "HW1 of the lecture: T1 = 1, T2 = 2, T3 = 2, T4 = 5, T5 = 3, T6 = 1, T7 = 6 months, T1 before T2, T2 before T3 to T6, all of these before T7. What is the shortest duration?",
     "o": [
      [
       "20 months",
       "This adds every task, but T3, T4, T5 and T6 run in parallel."
      ],
      [
       "12 months",
       "This goes through T5 (3 months), which is not the longest coding task."
      ],
      [
       "10 months",
       "This is the shortest path, through T6. The project waits for the longest."
      ],
      [
       "14 months",
       "Correct. The longest path is T1, T2, T4, T7: 1 + 2 + 5 + 6 = 14."
      ]
     ],
     "a": 3,
     "src": "Lecture homework"
    },
    {
     "q": "HW2 of the lecture: activities 3, 4 and 6 finish at weeks 6, 8 and 9, and activity 9 (18 weeks) depends on all three. When does activity 9 finish?",
     "o": [
      [
       "Week 27",
       "Correct. ES = max(6, 8, 9) = 9, and 9 + 18 = 27."
      ],
      [
       "Week 24",
       "This starts at 6, the earliest predecessor; it must wait for the last one."
      ],
      [
       "Week 41",
       "This adds 6 + 8 + 9 = 23 before the duration; predecessors run in parallel."
      ],
      [
       "Week 18",
       "This is the duration alone, as if the activity started at 0."
      ]
     ],
     "a": 0,
     "src": "Lecture homework"
    },
    {
     "q": "In the MIS problem the table gives Code database ES = 60 and EF = 165. What is its duration?",
     "o": [
      [
       "165 days",
       "This is the finish time, not the length of the task."
      ],
      [
       "105 days",
       "Correct. Duration = EF - ES = 165 - 60 = 105, as the slide network shows."
      ],
      [
       "225 days",
       "This adds the two numbers instead of subtracting them."
      ],
      [
       "60 days",
       "This is the start time of the task, when Design database ends."
      ]
     ],
     "a": 1
    },
    {
     "q": "According to the slides, the minimum time to complete the project is",
     "o": [
      [
       "the minimum of all paths from start to finish",
       "The project cannot end while a longer path is still running."
      ],
      [
       "the sum of the durations of all activities",
       "That would be true only if no two activities ran in parallel."
      ],
      [
       "the maximum of all paths from start to finish",
       "Correct. This is the rule of the Critical Path Method on the slide."
      ],
      [
       "the average of all paths from start to finish",
       "No average is used; every path must be finished."
      ]
     ],
     "a": 2
    },
    {
     "q": "A critical path is",
     "o": [
      [
       "the chain of activities that determines the duration of the project",
       "Correct. This is the definition in step 7 of the slide."
      ],
      [
       "the list of the most difficult activities in the project",
       "Difficulty does not matter; an easy task can be critical."
      ],
      [
       "the chain with the greatest number of activities",
       "A chain of few long activities can be longer than one of many short ones."
      ],
      [
       "the activities that have the greatest slack",
       "Critical activities have the least slack, normally zero."
      ]
     ],
     "a": 0
    },
    {
     "q": "Project with (task, days, depends on): P 3 none; Q 5 P; R 2 P; S 4 Q and R; T 6 R; U 1 S and T. What is the project duration?",
     "o": [
      [
       "21 days",
       "This adds all six durations, but Q and R run in parallel, and so do S and T."
      ],
      [
       "12 days",
       "This is the path P, R, T, U = 3+2+6+1. There is a longer one."
      ],
      [
       "10 days",
       "This is the path P, R, S, U = 3+2+4+1, the shortest."
      ],
      [
       "13 days",
       "Correct. The longest path is P, Q, S, U = 3+5+4+1 = 13."
      ]
     ],
     "a": 3
    },
    {
     "q": "Project with (task, days, depends on): P 3 none; Q 5 P; R 2 P; S 4 Q and R; T 6 R; U 1 S and T. What is the slack of R?",
     "o": [
      [
       "0 days",
       "R is not on the critical path P, Q, S, U, so its slack is not 0."
      ],
      [
       "1 day",
       "Correct. ES = 3, LF = min(8, 6) = 6, LS = 4, slack = 4 - 3 = 1."
      ],
      [
       "3 days",
       "This looks only at S (LS 8). T is also after R and has LS 6."
      ],
      [
       "2 days",
       "This is the duration of R. The slack is LS - ES, not the length."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the network of the MIS problem, why does Integrate and test start at day 165 and not at day 90?",
     "o": [
      [
       "Because the user manual ends at day 165",
       "The manual ends at day 75 and is not a predecessor of testing."
      ],
      [
       "Because it has 75 days of slack",
       "Integrate and test is critical; the 75 days of slack belong to the GUI tasks."
      ],
      [
       "Because it needs both codes, and Code database ends at 165",
       "Correct. ES is the largest EF of the predecessors: max(165, 90)."
      ],
      [
       "Because its duration is 120 days",
       "The duration sets the finish time, not the start time."
      ]
     ],
     "a": 2
    },
    {
     "q": "In a Gantt chart, the length of a bar shows",
     "o": [
      [
       "the duration of the task",
       "Correct. The bar goes from the start to the finish on the time axis."
      ],
      [
       "the number of tasks that depend on it",
       "Dependencies are the arrows of the activity network."
      ],
      [
       "the cost of the task in money",
       "A basic Gantt chart has time on its axis, not money."
      ],
      [
       "the level of the task in the WBS",
       "The level is shown by the WBS tree or by the outline."
      ]
     ],
     "a": 0
    },
    {
     "q": "A task on the critical path is delayed by 3 days. The project is delayed by at least 3 days if nothing else changes.",
     "o": [
      [
       "True",
       "Correct. A critical task has no slack, so the whole delay reaches the end date."
      ],
      [
       "False",
       "A delay is absorbed only when the task has slack; a critical task has none."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which scheduling step comes directly after determining the dependency among activities?",
     "o": [
      [
       "Allocate resources to activities",
       "This is step 5; durations are estimated first."
      ],
      [
       "Determine the critical path",
       "This is the last step, number 7, after the dates are planned."
      ],
      [
       "Break down large tasks into small activities",
       "This is step 2; it is done before the dependencies are found."
      ],
      [
       "Estimate the time durations of the activities",
       "Correct. Dependencies are step 3, estimates are step 4."
      ]
     ],
     "a": 3
    },
    {
     "q": "In Microsoft Project, a task with duration zero is",
     "o": [
      [
       "a summary task",
       "A summary task covers the time of all its subtasks."
      ],
      [
       "a milestone, shown as a diamond",
       "Correct. It marks the completion of an event, phase or goal."
      ],
      [
       "a recurring task",
       "A recurring task repeats, for example a weekly meeting."
      ],
      [
       "a critical task, always shown in red",
       "A task is critical when its delay delays the project, whatever its duration."
      ]
     ],
     "a": 1
    },
    {
     "q": "You care more about how tasks are linked than about dates. Which chart does the handout recommend?",
     "o": [
      [
       "Resource graph",
       "It shows the allocation, cost or work of resources."
      ],
      [
       "Gantt chart",
       "It is best for showing activities across a time scale."
      ],
      [
       "PERT chart",
       "Correct. PERT is the network chart of task relationships."
      ],
      [
       "Calendar view",
       "It shows the tasks of a specific week or month, not their links."
      ]
     ],
     "a": 2
    }
   ]
  },
  {
   "n": 11,
   "title": "Software Metrics, Estimation and COCOMO",
   "notes": [
    {
     "h": "Software project management: the first layer (older slides)",
     "pts": [
      "<b>Software project management is the first layer of the software engineering process.</b> We call it a layer, rather than a step or activity, because it <b>overlays the entire development from beginning to end</b>.",
      "In order to conduct a <b>successful software project</b> we must understand seven things:<br>1. the <b>scope</b> of work to be done<br>2. the <b>risks</b> to be incurred<br>3. the <b>resources</b> to be required<br>4. the <b>tasks</b> to be accomplished<br>5. the <b>milestones</b> to be tracked<br>6. the <b>effort (cost)</b> to be expended<br>7. the <b>schedule</b> to be followed",
      "Software project management <b>provides that understanding</b>. It <b>begins before technical work starts</b>, <b>continues</b> as the software evolves from concept to reality, and <b>culminates only when the software is retired</b>."
     ]
    },
    {
     "h": "Software metrics: what they are and why we measure (older slides)",
     "pts": [
      "<b>Measurement is fundamental to any engineering discipline</b>, and software engineering is no exception. <b>Software metrics</b> refers to a <b>broad range of measures for computer software</b> (the slide prints \"board range\" ‡).",
      "In project management we are concerned primarily with <b>productivity and quality metrics</b>: measures of software development <b>output as a function of effort applied</b> (productivity), and measures of the <b>fitness for use</b> of the output that is produced (quality).",
      "<b>For planning and estimating, our interest is historical.</b> Four questions:<br>1. What was software development productivity on past projects?<br>2. What was the quality of the software that was produced?<br>3. How can past productivity and quality data be extrapolated to the present?<br>4. How can it help us plan and estimate more accurately?",
      "<b>Software is measured for many reasons (five):</b><br>1. To <b>indicate the quality</b> of the product<br>2. To <b>assess the productivity of the people</b> who produce<br>3. To <b>assess the benefits</b> (in terms of productivity and quality) derived from new software engineering methods and tools<br>4. To <b>form a baseline for estimation</b><br>5. To <b>help justify requests</b> for new tools or additional training"
     ]
    },
    {
     "h": "Direct and indirect measures, and the metric categories (Fig. 5, older slides)",
     "table": [
      [
       "",
       "Direct measures",
       "Indirect measures"
      ],
      [
       "Of the process",
       "cost and effort applied",
       "(no list on the slide)"
      ],
      [
       "Of the product",
       "lines of code (LOC) produced, execution speed, memory size, defects reported over some set period of time",
       "functionality, quality, complexity, efficiency, maintainability, and many other \"abilities\""
      ]
     ],
     "pts": [
      "<b>Direct measures</b> are counted straight away. <b>Of the process:</b> cost and effort applied. <b>Of the product:</b> LOC produced, execution speed, memory size, and defects reported over some set period of time.",
      "<b>Indirect measures of the product:</b> functionality, quality, complexity, efficiency, maintainability, and many other \"abilities\" (reliability is one of these ‡). They must be worked out from other measures.",
      "<b>First categorization (by what they focus on):</b><br>• <b>Productivity metrics:</b> the output of the software engineering process.<br>• <b>Quality metrics:</b> how closely software conforms to implicit and explicit customer requirements (its fitness for use).<br>• <b>Technical metrics:</b> the character of the software (e.g. logical complexity, degree of modularity) rather than the process through which it was developed.",
      "<b>Second categorization (by how the data is collected):</b><br>• <b>Size-oriented metrics</b> collect <b>direct</b> measures of software engineering output and quality.<br>• <b>Function-oriented metrics</b> provide <b>indirect</b> measures.<br>• <b>Human-oriented metrics</b> collect information about the manner in which people develop computer software and human perceptions about the effectiveness of tools and methods.",
      "<b>Figure 5 (Metric Categorization)</b> draws both together as one block. The top face has technical, quality and productivity metrics; the front face has size-oriented, function-oriented and human-oriented metrics. So one metric can belong to both, e.g. KLOC / person-month is a productivity metric and size-oriented."
     ],
     "fig": [
      "se-11-cube"
     ],
     "figAt": {
      "se-11-cube": 4
     },
     "figH": {
      "se-11-cube": "Figure 5: one block, two ways to sort the metrics"
     }
    },
    {
     "h": "Size-oriented metrics and the table of Fig. 6 (older slides)",
     "table": [
      [
       "Project",
       "Effort (pm)",
       "$ (thousands)",
       "KLOC",
       "Pages of doc.",
       "Errors",
       "People"
      ],
      [
       "aaa-01",
       "24",
       "168",
       "12.1",
       "365",
       "29",
       "3"
      ],
      [
       "ccc-04",
       "62",
       "440",
       "27.2",
       "1224",
       "86",
       "5"
      ],
      [
       "fff-03",
       "43",
       "314",
       "20.2",
       "1050",
       "64",
       "6"
      ]
     ],
     "formula": [
      "Productivity  = KLOC / person-month",
      "Quality       = defects / KLOC",
      "Cost          = $ / LOC",
      "Documentation = pages of documentation / KLOC"
     ],
     "pts": [
      "Size-oriented software metrics are <b>direct measures of software and the process by which it is developed</b>. If an organization maintains simple records, it can build the table above: one row for each project completed over the past few years.",
      "<b>Reading project aaa-01:</b> 12.1 KLOC (thousand lines of code) were developed with 24 person-months of effort at a cost of $168,000. 365 pages of documentation were developed, 29 errors were encountered after release to the customer within the first year of operation, and three people worked on it.",
      "<b>Careful:</b> the effort and cost in the table represent <b>all</b> software engineering activities (analysis, design, code, and test), <b>not just coding</b>.",
      "<b>Worked example, project aaa-01:</b><br><code>Productivity = 12.1 / 24 = 0.504 KLOC/pm</code><br><code>Quality = 29 / 12.1 = 2.40 defects/KLOC</code><br><code>Cost = 168000 / 12100 = $13.88 per LOC</code><br><code>Documentation = 365 / 12.1 = 30.17 pages/KLOC</code><br>For the \"quality\" number, <b>smaller is better</b>: it counts defects.",
      "<b>The other two projects</b> (productivity, quality, cost, documentation), then the averages:<br><code>ccc-04: 0.439, 3.16, $16.18, 45.00</code><br><code>fff-03: 0.470, 3.17, $15.54, 51.98</code><br><code>average: 0.471, 2.91, $15.20, 42.38</code><br>Averages computed over all past projects become the baseline for the next estimate. Project aaa-01 is the best of the three in productivity, defects and cost."
     ]
    },
    {
     "h": "Function-oriented metrics: counting function points (Fig. 7, older slides)",
     "table": [
      [
       "Measurement parameter",
       "Simple",
       "Average",
       "Complex"
      ],
      [
       "Number of user inputs",
       "× 3",
       "× 4",
       "× 6"
      ],
      [
       "Number of user outputs",
       "× 4",
       "× 5",
       "× 7"
      ],
      [
       "Number of user inquiries",
       "× 3",
       "× 4",
       "× 6"
      ],
      [
       "Number of files",
       "× 7",
       "× 10",
       "× 15"
      ],
      [
       "Number of external interfaces",
       "× 5",
       "× 7",
       "× 10"
      ]
     ],
     "pts": [
      "Function-oriented software metrics are <b>indirect measures of software and the process by which it is developed</b>. Rather than counting LOC, they focus on program <b>\"functionality\" or \"utility\"</b>.",
      "<b>Function points (FPs)</b> are derived using an <b>empirical relationship</b> based on <b>countable measures of the software's information domain</b> and <b>assessments of software complexity</b>.",
      "<b>Five information domain characteristics:</b><br>1. <b>User inputs:</b> each user input that provides distinct application-oriented data to the software. Inputs are distinguished from inquiries, which are counted separately.<br>2. <b>User outputs:</b> each output that provides application-oriented information to the user: reports, screens, error messages, etc. Individual data items within a report are <b>not</b> counted.<br>3. <b>User inquiries:</b> an inquiry is an <b>on-line input that results in some immediate software response</b> in the form of an on-line output. Each distinct inquiry is counted.<br>4. <b>Files:</b> each logical master file is counted; it may be one part of a large database or a separate file.<br>5. <b>External interfaces:</b> all machine-readable interfaces (e.g. data files on tape or disk) used to transmit information to another system.",
      "<b>Figure 7:</b> each count is multiplied by a weight (simple, average or complex) and the five results are added to give the <b>count-total</b>. Organizations develop criteria for deciding whether an entry is simple, average or complex; still, <b>the determination of complexity is somewhat subjective</b>.",
      "<b>Worked example (ours), all average:</b> 20 inputs, 12 outputs, 10 inquiries, 4 files, 2 external interfaces.<br><code>20×4 + 12×5 + 10×4 + 4×10 + 2×7</code><br><code>= 80 + 60 + 40 + 40 + 14</code><br><code>count-total = 234</code>"
     ],
     "fig": [
      "se-11-fpcount"
     ],
     "figAt": {
      "se-11-fpcount": 4
     },
     "figH": {
      "se-11-fpcount": "Function point calculator, part 1: the count-total"
     }
    },
    {
     "h": "The FP formula, the 14 questions and the FP metrics (Fig. 8, older slides)",
     "formula": [
      "FP = count-total x (0.65 + 0.01 x SUM(Fi))   ‡",
      "     (the slide prints 0.6 in place of 0.65)",
      "Productivity  = FP / person-month",
      "Quality       = defects / FP",
      "Cost          = $ / FP",
      "Documentation = pages of documentation / FP"
     ],
     "pts": [
      "<b>count-total</b> is the sum of all FP entries from Figure 7. <b>F<sub>i</sub> (i = 1 to 14)</b> are \"<b>complexity adjustment values</b>\" based on responses to the 14 questions. The constants in the equation and the weighting factors are <b>determined empirically</b>.",
      "<b>Source slip ‡:</b> the slide prints <code>0.6 + 0.01 × SUM(Fi)</code>. The standard formula has <b>0.65</b>. Each F<sub>i</sub> is scored from 0 (no influence) to 5 (essential) ‡, so the bracket runs from 0.65 to 1.35. If a question writes its own formula, use the constant printed in the question. If it prints none, write the formula with the constant you use before you substitute.",
      "<b>The 14 questions (Fig. 8), 1 to 7:</b><br>1. Does the system require reliable backup and recovery?<br>2. Are data communications required?<br>3. Are there distributed processing functions?<br>4. Is performance critical?<br>5. Will the system run in an existing, heavily utilized operational environment?<br>6. Will the system require on-line data entry?<br>7. Does the on-line data entry require the input transaction to build over multiple screens or operations?",
      "<b>Questions 8 to 14:</b><br>8. Are the master files updated on-line?<br>9. Are the inputs, files, or inquiries complex?<br>10. Is the internal processing complex?<br>11. Is the code designed to be reusable?<br>12. Are conversion and installation included in the design? (the slide prints \"convention\" ‡)<br>13. Is the system designed for multiple installations in different organizations?<br>14. Is the application designed to facilitate change and ease of use by the user?",
      "<b>Worked example (ours):</b> count-total = 234 and every one of the 14 answers is 3, so SUM(F<sub>i</sub>) = 14 × 3 = 42.<br><code>FP = 234 × (0.65 + 0.42)</code><br><code>FP = 234 × 1.07 = 250.38</code><br>With the constant as the slide prints it: <code>234 × (0.6 + 0.42) = 238.68</code>.",
      "Once calculated, FPs are used <b>in a manner analogous to LOC</b> as a measure of productivity, quality and other attributes: the same four formulas as the size-oriented ones, with FP in place of KLOC (or LOC)."
     ],
     "fig": [
      "se-11-fpadjust"
     ],
     "figAt": {
      "se-11-fpadjust": 4
     },
     "figH": {
      "se-11-fpadjust": "Function point calculator, part 2: the 14 answers and FP"
     }
    },
    {
     "h": "Software project estimation: the four options (older slides)",
     "formula": [
      "d = f(vi)",
      "d  = an estimated value (effort, cost, project duration)",
      "vi = selected independent parameters (estimated LOC or FP)"
     ],
     "pts": [
      "<b>Software cost and effort estimation will never be an exact science.</b> Too many variables (<b>human, technical, environmental, political</b>) can affect the ultimate cost of software and the effort applied to develop it. However, estimation can be transformed <b>from a black art to a series of systematic steps that provide estimates with acceptable risk</b>.",
      "<b>To achieve reliable estimates, four options arise:</b><br>1. <b>Delay estimation</b> until late in the project (we can achieve 100 percent accurate estimates after the project is complete).<br>2. Use relatively simple <b>decomposition techniques</b> to generate cost and effort estimates.<br>3. Develop an <b>empirical model</b> for software cost and effort.<br>4. Acquire one or more <b>computerized estimation tools</b>.",
      "The first option, however attractive, is <b>not practical</b>: <b>cost estimates must be provided up front</b>. The remaining three are viable approaches.",
      "<b>Decomposition</b> takes a \"<b>divide and conquer</b>\" approach: decompose the project into major functions and related software engineering tasks, so that cost and effort estimation is done in a <b>stepwise</b> fashion. The whole problem is too complex to be considered in one piece, so we re-characterize it as a set of smaller, more manageable problems.",
      "<b>Empirical estimation models</b> may be used to complement decomposition, and are a potentially valuable approach in their own right. A model is <b>based on experience (historical data)</b> and has the form above. Putnam, COCOMO, SEL and Walston-Felix are all models of this kind ‡.",
      "<b>Automated estimation tools</b> implement one or more decomposition techniques or empirical models."
     ]
    },
    {
     "h": "LOC and FP estimation, expected value and effort (older slides)",
     "formula": [
      "E = (a + 4m + b) / 6",
      "a = optimistic, m = most likely, b = pessimistic",
      "Effort = total LOC or FP / average productivity"
     ],
     "pts": [
      "LOC and FP data are used in <b>two ways</b> during estimation: (1) as <b>estimation variables</b> used to \"size\" each element of the software; (2) as <b>baseline metrics</b> collected from past projects and used with the estimation variables to develop cost and effort projections.",
      "<b>Steps</b> (the same for LOC and FP, which are still distinct techniques):<br>1. Begin with a <b>bounded statement of software scope</b>.<br>2. <b>Decompose</b> the software into small sub-functions that can each be estimated individually.<br>3. Estimate LOC or FP for each sub-function, as a <b>range of values</b> (optimistic, most likely, pessimistic), from historical data or, when all else fails, intuition.<br>4. Compute the <b>expected value E</b>.<br>5. Apply the baseline productivity (LOC/pm or FP/pm) to get cost or effort.<br>6. <b>Combine</b> the sub-function estimates into an overall estimate.",
      "<b>Expected value:</b> a weighted average that <b>gives heaviest credence to the most likely estimate</b> and follows a <b>beta probability distribution</b>. Example (ours): a = 400, m = 500, b = 900 LOC.<br><code>E = (400 + 4×500 + 900) / 6</code><br><code>E = 3300 / 6 = 550 LOC</code><br>The plain average would be 600: E stays nearer to m.",
      "<b>Approach 1: one average productivity.</b> Divide the total estimation variable of all sub-functions by the average productivity. Slide and sheet example: 310 FP in total, average productivity 5.5 FP/pm.<br><code>Effort = 310 / 5.5 = 56.36 pm</code><br><code>≈ 56 person-months</code><br>The exams change only the total: <code>550 / 5.5 = 100</code> pm and <code>330 / 5.5 = 60</code> pm.",
      "<b>Approach 2: productivity adjusted for each sub-function</b>, up or down (somewhat subjectively) by its perceived complexity. If the average is 490 LOC/pm, considerably more complex sub-functions might get only 300 LOC/pm, and simple ones 650 LOC/pm. Example (ours): 4900 LOC average, 1500 LOC complex, 1300 LOC simple.<br><code>4900/490 + 1500/300 + 1300/650</code><br><code>= 10 + 5 + 2 = 17 pm</code>"
     ],
     "fig": [
      "se-11-expected"
     ],
     "figAt": {
      "se-11-expected": 2
     },
     "figH": {
      "se-11-expected": "Slide the three guesses and watch E"
     }
    },
    {
     "h": "The Putnam estimation model (older slides)",
     "formula": [
      "L = Ck x K^(1/3) x td^(4/3)",
      "K = L^3 / (Ck^3 x td^4)",
      "L  = delivered lines of code (source statements)",
      "K  = effort in person-years, whole life cycle",
      "td = development time in years"
     ],
     "table": [
      [
       "Ck",
       "Development environment",
       "Example on the slide"
      ],
      [
       "2000",
       "poor",
       "no methodology, poor documentation and reviews, a batch execution mode"
      ],
      [
       "8000",
       "good",
       "methodology in place, adequate documentation and reviews, interactive execution mode"
      ],
      [
       "11,000",
       "excellent",
       "automated tools and techniques"
      ]
     ],
     "pts": [
      "A <b>dynamic multivariable model</b> that assumes a <b>specific distribution of effort over the life of a software development project</b>. It was derived from labor distributions of <b>large projects (total effort of 30 person-years or more)</b>, but extrapolation to smaller projects is possible.",
      "<b>C<sub>k</sub></b> is a <b>state-of-technology constant</b> (\"start-of-technology constraint\" on the slide ‡): it reflects throughput constraints that impede the progress of the programmer. It can be derived for local conditions from historical data of past development efforts.",
      "<b>K covers the entire life cycle: development and maintenance.</b> Units here are person-<b>years</b>, years and plain LOC, not the person-months, months and KLOC of COCOMO. (The slide prints L<sub>3</sub>; it is the cube, L³ ‡.)",
      "<b>Worked example (ours):</b> L = 80,000 LOC, C<sub>k</sub> = 8000 (good), t<sub>d</sub> = 2 years.<br><code>K = 80000^3 / (8000^3 × 2^4)</code><br><code>K = 10^3 / 16 = 62.5 person-years</code><br>Squeezed into 1 year the same job needs <code>1000 / 1 = 1000</code> person-years: halving t<sub>d</sub> multiplies K by 2<sup>4</sup> = 16.",
      "<b>Cost:</b> multiply the effort by a <b>burdened labor rate factor ($/person-year)</b>. With $50,000 per person-year (our number): 62.5 × 50,000 = $3,125,000."
     ],
     "fig": [
      "se-11-putnam"
     ],
     "figAt": {
      "se-11-putnam": 3
     },
     "figH": {
      "se-11-putnam": "Less time costs far more effort"
     }
    },
    {
     "h": "Basic COCOMO: types of software, constants and the four formulas",
     "table": [
      [
       "Model",
       "a",
       "b",
       "c",
       "d",
       "Type of program ‡",
       "Examples ‡"
      ],
      [
       "Organic",
       "2.4",
       "1.05",
       "2.5",
       "0.38",
       "Application",
       "payroll, student grades, Moodle, inventory"
      ],
      [
       "Semi-detached",
       "3.0",
       "1.12",
       "2.5",
       "0.35",
       "Utility",
       "text editor, compiler, linker"
      ],
      [
       "Embedded",
       "3.6",
       "1.20",
       "2.5",
       "0.32",
       "System",
       "operating system, real-time systems"
      ]
     ],
     "formula": [
      "KLOC = LOC / 1000",
      "Effort        E = a x (KLOC)^b      person-months (PM)",
      "Time       TDEV = 2.5 x (E)^d       months",
      "Avg. staffing P = E / TDEV          persons",
      "Productivity    = LOC / E           LOC per PM"
     ],
     "pts": [
      "<b>COCOMO</b> = COnstructive COst MOdel (Boehm, 1981) ‡: an empirical model that takes only the size in KLOC and gives the effort, then the time. The slides we have do not explain it; the constants and the effort, time and persons formulas are in the exercise sheets, and the newest exam asks it in full.",
      "<b>The three development models ‡</b><br>• <b>Organic:</b> a small, experienced team building a well-understood application in a familiar environment.<br>• <b>Semi-detached:</b> between the two: a medium project, a mix of experienced and inexperienced people.<br>• <b>Embedded:</b> software tightly tied to hardware, regulations or operating rules, with strict constraints.",
      "<b>Software types in COCOMO ‡ (asked in 2025/2026)</b><br>• <b>Application programs</b> process data for end users → use organic.<br>• <b>Utility programs</b> help people work with the computer and write programs → use semi-detached.<br>• <b>System programs</b> control the hardware → use embedded.<br>The exam says \"an application project\" and expects you to pick the organic constants.",
      "<b>The four outputs, in order:</b> effort E (PM), then <b>TDEV</b>, the development time (the sheets call it \"Time\"), then <b>average staffing</b> E / TDEV (the sheets call it \"Person Required\"), then <b>productivity</b> LOC / E ‡.",
      "<b>How to remember:</b> a goes 2.4, 3.0, 3.6 (add 0.6); d goes 0.38, 0.35, 0.32 (subtract 0.03); b is 1.05, 1.12, 1.20; c is always 2.5. At exactly 1 KLOC the effort equals a: 2.4, 3.0 or 3.6 PM.",
      "<b>Common mistakes:</b> putting LOC instead of KLOC; using (KLOC) instead of E in the time formula; mixing the d of one model with the a and b of another; dividing T by E."
     ],
     "fig": [
      "se-11-cocomo"
     ],
     "figAt": {
      "se-11-cocomo": 5
     },
     "figH": {
      "se-11-cocomo": "COCOMO calculator: every step, for any size"
     }
    },
    {
     "h": "COCOMO worked examples: every problem of the sheets and exams",
     "table": [
      [
       "Size",
       "Model",
       "Effort (PM)",
       "Time (months)",
       "Persons E / T"
      ],
      [
       "10 KLOC",
       "Organic",
       "26.93",
       "8.74",
       "3.08"
      ],
      [
       "10 KLOC",
       "Semi-detached",
       "39.55",
       "9.06",
       "4.37"
      ],
      [
       "10 KLOC",
       "Embedded",
       "57.06",
       "9.12",
       "6.26"
      ],
      [
       "20 KLOC",
       "Organic",
       "55.76",
       "11.52",
       "4.84"
      ],
      [
       "20 KLOC",
       "Semi-detached",
       "85.96",
       "11.88",
       "7.23"
      ],
      [
       "20 KLOC",
       "Embedded",
       "131.08",
       "11.90",
       "11.02"
      ],
      [
       "40 KLOC",
       "Organic",
       "115.44",
       "15.19",
       "7.60"
      ],
      [
       "40 KLOC",
       "Semi-detached",
       "186.82",
       "15.59",
       "11.98"
      ],
      [
       "40 KLOC",
       "Embedded",
       "301.14",
       "15.53",
       "19.39"
      ],
      [
       "400 KLOC",
       "Organic",
       "1295.31",
       "38.08",
       "34.02"
      ],
      [
       "400 KLOC",
       "Semi-detached",
       "2462.80",
       "38.45",
       "64.05"
      ],
      [
       "400 KLOC",
       "Embedded",
       "4772.81",
       "37.60",
       "126.95"
      ]
     ],
     "pts": [
      "<b>Sheet: 2000 LOC, organic.</b> 2000 / 1000 = 2 KLOC.<br><code>E = 2.4 × (2)^1.05 = 4.97 PM</code><br><code>T = 2.5 × (4.97)^0.38 = 4.60 months</code><br><code>P = 4.97 / 4.60 = 1.08</code><br>The sheet writes 4.969, 4.5976 and 1.08: about 1 person.",
      "<b>Sheet and Exam 2023/2024 (first term): 4000 LOC, organic.</b> 4 KLOC.<br><code>E = 2.4 × (4)^1.05 = 10.29 PM</code><br><code>T = 2.5 × (10.29)^0.38 = 6.06 months</code><br><code>P = 10.29 / 6.06 = 1.70</code><br>About 2 persons.",
      "<b>Sheet and Exam 2023/2024 (spring): 4000 LOC, embedded.</b><br><code>E = 3.6 × (4)^1.20 = 19.00 PM</code><br><code>T = 2.5 × (19.00)^0.32 = 6.41 months</code><br><code>P = 19.00 / 6.41 = 2.96</code><br>About 3 persons. <b>Typing slips in the sheet ‡:</b> it first writes the organic formulas (2.4, 1.05, 0.38) and the organic division 4.969 / 4.5976, but it substitutes the embedded constants and its results 19, 6.414 and 2.96 are right.",
      "<b>Sheet: 10 KLOC, semi-detached</b> (the one model the exams ask only with the other two).<br><code>E = 3.0 × (10)^1.12 = 39.55 PM</code><br><code>T = 2.5 × (39.55)^0.35 = 9.06 months</code><br><code>P = 39.55 / 9.06 = 4.37</code><br>About 4 persons.",
      "<b>Exam 2025/2026: effort, TDEV, average staffing and productivity for an application project of 39,800 lines.</b> Application means organic ‡; 39.8 KLOC.<br><code>E = 2.4 × (39.8)^1.05 = 114.84 PM</code><br><code>T = 2.5 × (114.84)^0.38 = 15.16 months</code><br><code>P = 114.84 / 15.16 = 7.57</code><br><code>LOC / E = 39800 / 114.84 = 346.6 LOC/PM</code><br>Average staffing is about 8 persons; productivity about 347 lines per person-month.",
      "<b>\"For each three models\" (Exam 2024/2025: 400 KLOC, 15 marks).</b> Write the three rows of constants, then E, T and P for each: the 400 KLOC rows of the table above. The size is already in KLOC, so do not divide by 1000.",
      "<b>What the table shows:</b> for one size the effort grows a lot from organic to embedded, but the time is almost the same (400 KLOC: 38.08, 38.45, 37.60 months). The difference goes into the number of persons: 34, 64, 127.",
      "<b>Rounding:</b> keep the decimals until the last step, then round the persons. The solved class examples round every step (10 KLOC organic: 27 PM, 9 months, 27/9 = 3 persons; exact: 26.93, 8.74, 3.08), so small differences are normal."
     ],
     "fig": [
      "se-11-three"
     ],
     "figAt": {
      "se-11-three": 6
     },
     "figH": {
      "se-11-three": "One size, three models"
     }
    },
    {
     "h": "The SEL and Walston-Felix models",
     "table": [
      [
       "",
       "SEL",
       "Walston-Felix"
      ],
      [
       "Effort (PM)",
       "E = 1.4 L^0.93",
       "E = 5.2 L^0.91"
      ],
      [
       "Duration (months)",
       "D = 4.6 L^0.26",
       "D = 4.1 L^0.36"
      ],
      [
       "L from E",
       "L = (E / 1.4)^(1/0.93)",
       "L = (E / 5.2)^(1/0.91)"
      ],
      [
       "L from D",
       "L = (D / 4.6)^(1/0.26)",
       "L = (D / 4.1)^(1/0.36)"
      ]
     ],
     "formula": [
      "C = a L^b      so      L = (C / a)^(1/b)",
      "C = cost: the effort E or the duration D",
      "L = size in KLOC"
     ],
     "pts": [
      "Both models have the form <b>C = a L<sup>b</sup></b>, where C is a cost (effort E in person-months, or duration D in months) and L is the size in KLOC. These rules come from the doctors' exercise sheet; the exam does <b>not</b> print them, so memorise the four constants of each model.",
      "<b>Method:</b> whatever is given (E or D), first <b>invert its formula to get L</b>, then put L in the other formula. \"Expected to take 50 efforts\" means E = 50; \"take 50 months duration\" means D = 50.",
      "<b>Sheet 1: 50 efforts</b>, find the lines of code and the duration. SEL, then Walston-Felix:<br><code>L = (50 / 1.4)^(1/0.93) = 46.74 KLOC</code><br><code>D = 4.6 × (46.74)^0.26 = 12.50 months</code><br><code>L = (50 / 5.2)^(1/0.91) = 12.03 KLOC</code><br><code>D = 4.1 × (12.03)^0.36 = 10.04 months</code><br>So about 46,700 lines in 12.5 months by SEL, against about 12,000 lines in 10 months by Walston-Felix.",
      "<b>Sheet 2, Exams 2024/2025 and 2023/2024 (spring): 50 months duration</b>, find the effort. SEL, then Walston-Felix:<br><code>L = (50 / 4.6)^(1/0.26) = 9670.11 KLOC</code><br><code>E = 1.4 × (9670.11)^0.93 = 7121.63 PM</code><br><code>L = (50 / 4.1)^(1/0.36) = 1040.36 KLOC</code><br><code>E = 5.2 × (1040.36)^0.91 = 2894.95 PM</code><br>For the same duration SEL gives the larger size and the larger effort.",
      "<b>Sheet 3: 100 efforts</b>, find the lines of code and the duration. SEL, then Walston-Felix:<br><code>L = (100 / 1.4)^(1/0.93) = 98.49 KLOC</code><br><code>D = 4.6 × (98.49)^0.26 = 15.17 months</code><br><code>L = (100 / 5.2)^(1/0.91) = 25.76 KLOC</code><br><code>D = 4.1 × (25.76)^0.36 = 13.21 months</code><br><b>Slip in the sheet ‡:</b> it prints 96/5.2 in the last line; its answers 25.8 and 13.2 are those of 100/5.2, so 100 is meant.",
      "<b>Comparison to write:</b> for the same effort, SEL predicts more code (100 PM: 98.49 against 25.76 KLOC) and a longer duration (15.17 against 13.21 months). SEL is the more optimistic about productivity: 98,490 / 100 = 985 LOC/PM against 258 LOC/PM.",
      "<b>Calculator:</b> the power is <code>(1/0.93)</code> in brackets. Type <code>(50/1.4)^(1/0.93)</code>, not <code>50/1.4^1/0.93</code>."
     ],
     "fig": [
      "se-11-sel"
     ],
     "figAt": {
      "se-11-sel": 5
     },
     "figH": {
      "se-11-sel": "SEL against Walston-Felix, step by step"
     }
    },
    {
     "h": "Program complexity: W, N1, N2, E and N0",
     "formula": [
      "W  = V(G) + P",
      "N1 = n1 log2 n1",
      "N2 = n2 log2 n2",
      "E  = n1 N2 (N1 + N2) log2(n1 + n2) / (2 n2)",
      "N0 = (E^(2/3) / 3000) x (a W^b)",
      "a = 0.559     b = 1.177"
     ],
     "pts": [
      "Program complexity can be quantified using two types of measures: <b>structural measures</b> and <b>text measures</b>. The sheet does not say which is which ‡: <b>W</b> is the structural one, McCabe cyclomatic number V(G) plus the number of loops P. <b>E</b> is the text one, by Halstead (the sheet prints \"Halted\"): it is built from the operators and operands in the text of the program.",
      "<b>Symbols:</b> n1 = number of distinct operators, n2 = number of distinct operands, V(G) = McCabe cyclomatic number, P = number of loops, <b>N0 = the theoretical number of initial errors</b>. The constants a and b were obtained by linear regression analysis. Operators are symbols such as + = if; operands are the variables and constants ‡.",
      "<b>Sheet, Exams 2022/2023 and 2021/2022:</b> n1 = 16, n2 = 24, V(G) = 16, P = 94. The exam prints the formulas; just substitute in order. First W, N1 and N2:<br><code>W = 16 + 94 = 110</code><br><code>N1 = 16 × log2(16) = 16 × 4 = 64</code><br><code>N2 = 24 × log2(24) = 24 × 4.585 = 110.04</code>",
      "<b>Then E:</b> N1 + N2 = 174.04 and log2(16 + 24) = log2(40) = 5.3219.<br><code>E = 16×110.04×174.04×5.3219 / (2×24)</code><br><code>E = 33973.6</code><br>The whole product is divided by 48, that is 2 × n2.",
      "<b>Then N0:</b><br><code>E^(2/3) = 1048.97</code><br><code>1048.97 / 3000 = 0.34966</code><br><code>a × W^b = 0.559 × 110^1.177 = 141.30</code><br><code>N0 = 0.34966 × 141.30 = 49.4</code><br>About 49 initial errors. The sheet leaves E and N0 as \"...\": these are the numbers.",
      "<b>Second example (ours):</b> n1 = 8, n2 = 16, V(G) = 5, P = 7, same a and b.<br><code>W = 12, N1 = 24, N2 = 64</code><br><code>E = 8×64×88×log2(24) / 32</code><br><code>E = 8×64×88×4.58496 / 32 = 6455.6</code><br><code>N0 = (346.7/3000) × (0.559 × 12^1.177)</code><br><code>N0 = 0.1156 × 10.414 = 1.2</code><br>About 1 error.",
      "<b>Calculator:</b> log2(x) = log(x) / log(2). E^(2/3) needs brackets round 2/3."
     ],
     "fig": [
      "se-11-complexity"
     ],
     "figAt": {
      "se-11-complexity": 5
     },
     "figH": {
      "se-11-complexity": "W, N1, N2, E, N0 for any numbers"
     }
    },
    {
     "h": "Software project planning, risk, the project plan and the budget (older slides)",
     "table": [
      [
       "Part of the plan",
       "Contents"
      ],
      [
       "I. Introduction",
       "A. Scope and purpose of document. B. Project objectives: 1. Objectives, 2. Major functions, 3. Performance issues, 4. Management and technical constraints"
      ],
      [
       "II. Project estimates",
       "A. Historical data used for estimates. B. Estimation techniques. C. Estimates"
      ],
      [
       "III. Project risks",
       "A. Risk analysis: 1. Identification, 2. Risk estimation, 3. Evaluation. B. Risk management: 1. Identification, 2. Risk monitoring procedures"
      ],
      [
       "IV. Schedule",
       "A. Project work breakdown structure. B. Task network. C. Time-line chart (Gantt chart). D. Resource table"
      ],
      [
       "V. Project resources",
       "A. People. B. Hardware and software"
      ],
      [
       "VI. Staff organization",
       "A. Team structure (if applicable). B. Management reporting"
      ],
      [
       "VII. Tracking and control mechanisms",
       "(no sub-items)"
      ],
      [
       "VIII. Appendices",
       "(no sub-items)"
      ]
     ],
     "pts": [
      "<b>Planning is a software project management activity that combines the measurement techniques and estimation methods with risk analysis, scheduling, and other decision-making activities.</b> (The exam changes \"with\" to \"without risk analysis\": false.)",
      "<b>Risk is an inherent part of all software projects</b>, so project risks must be analyzed and managed. The analysis <b>begins with identification</b> and is followed by <b>projection and assessment</b>. These define each risk, its <b>likelihood of occurrence</b> and its <b>projected impact</b>. Then risk management and monitoring help control the risks that do occur.",
      "<b>Schedule:</b> using the estimated human effort, it begins with a <b>network</b> that represents each development task, its dependency on other tasks, and its projected duration. The task network is used to compute the <b>critical project path</b>, a <b>time-line chart</b>, and a variety of project information. With the schedule as a guide the project manager can <b>track and control</b> each step.",
      "<b>The software project plan</b> is produced <b>at the culmination of the planning tasks</b>. Each step of the process should produce a deliverable that can be reviewed and act as a foundation for the steps that follow; the plan provides <b>baseline cost and scheduling information</b> used throughout the software engineering process. Its eight parts are in the table above.",
      "<b>Budget tree (last slide):</b> Budget = <b>Software 80%</b> + <b>Hardware 20%</b>. The software part = <b>software development cycle (SDC) 75%</b> + <b>maintenance 25%</b>. The SDC is divided into requirements and design, implementation, and test. The older lab 2 gives two possible splits of hardware and software: <b>20% / 80%</b> or <b>40% / 60%</b>.",
      "<b>Worked example (ours):</b> a budget of $100,000.<br><code>Hardware = 20% = 20000</code><br><code>Software = 80% = 80000</code><br><code>SDC = 75% × 80000 = 60000</code><br><code>Maintenance = 25% × 80000 = 20000</code><br>The 75% and 25% are shares of the software part, not of the whole budget."
     ]
    }
   ],
   "cards": [
    [
     "Which layer is software project management?",
     "The FIRST layer of the software engineering process. It overlays the entire development from beginning to end."
    ],
    [
     "Seven things to understand for a successful project",
     "Scope of work, risks, resources, tasks, milestones, effort (cost), schedule."
    ],
    [
     "Five reasons to measure software",
     "1. Indicate the quality of the product. 2. Assess the productivity of the people. 3. Assess the benefits of new methods and tools. 4. Form a baseline for estimation. 5. Help justify requests for new tools or training."
    ],
    [
     "Direct measures (process and product)",
     "Process: cost and effort applied. Product: LOC produced, execution speed, memory size, defects reported over a set period."
    ],
    [
     "Indirect measures of the product",
     "Functionality, quality, complexity, efficiency, maintainability, and many other \"abilities\"."
    ],
    [
     "Productivity, quality and technical metrics",
     "Productivity: the output of the process. Quality: how closely software conforms to implicit and explicit customer requirements. Technical: the character of the software (logical complexity, modularity)."
    ],
    [
     "Size-, function- and human-oriented metrics",
     "Size-oriented: direct measures. Function-oriented: indirect measures. Human-oriented: how people develop software and how they see the tools and methods."
    ],
    [
     "The four size-oriented formulas",
     "Productivity = KLOC / person-month. Quality = defects / KLOC. Cost = $ / LOC. Documentation = pages / KLOC."
    ],
    [
     "Five information domain characteristics of function points",
     "User inputs, user outputs, user inquiries, files, external interfaces."
    ],
    [
     "Function point weights (simple, average, complex)",
     "Inputs 3, 4, 6. Outputs 4, 5, 7. Inquiries 3, 4, 6. Files 7, 10, 15. External interfaces 5, 7, 10."
    ],
    [
     "Function point formula",
     "FP = count-total x (0.65 + 0.01 x SUM(Fi)), i = 1 to 14 ‡. The slide prints 0.6 in place of 0.65."
    ],
    [
     "Four options for reliable estimates",
     "1. Delay estimation until late in the project (not practical). 2. Simple decomposition techniques. 3. An empirical model. 4. Computerized estimation tools."
    ],
    [
     "Expected value of an estimate",
     "E = (a + 4m + b) / 6, with a optimistic, m most likely, b pessimistic. It follows a beta probability distribution."
    ],
    [
     "Effort from function points",
     "Effort = total FP / average productivity. Example: 310 / 5.5 = 56.36, about 56 person-months."
    ],
    [
     "Putnam model",
     "L = Ck K^(1/3) td^(4/3), so K = L^3 / (Ck^3 td^4). K in person-years, td in years. Ck = 2000 poor, 8000 good, 11,000 excellent."
    ],
    [
     "COCOMO constants a, b, d",
     "Organic 2.4, 1.05, 0.38. Semi-detached 3.0, 1.12, 0.35. Embedded 3.6, 1.20, 0.32. c = 2.5 always."
    ],
    [
     "COCOMO formulas",
     "E = a (KLOC)^b PM. TDEV = 2.5 E^d months. Average staffing = E / TDEV persons. Productivity = LOC / E ‡."
    ],
    [
     "COCOMO: application, utility, system programs ‡",
     "Application (payroll, Moodle): organic. Utility (text editor, compiler): semi-detached. System (operating system): embedded."
    ],
    [
     "SEL model",
     "E = 1.4 L^0.93 and D = 4.6 L^0.26, with L in KLOC."
    ],
    [
     "Walston-Felix model",
     "E = 5.2 L^0.91 and D = 4.1 L^0.36, with L in KLOC."
    ],
    [
     "Program complexity formulas",
     "W = V(G) + P. N1 = n1 log2 n1. N2 = n2 log2 n2. E = n1 N2 (N1 + N2) log2(n1 + n2) / (2 n2). N0 = (E^(2/3) / 3000)(a W^b)."
    ],
    [
     "The eight parts of the software project plan",
     "I Introduction, II Project estimates, III Project risks, IV Schedule, V Project resources, VI Staff organization, VII Tracking and control mechanisms, VIII Appendices."
    ]
   ],
   "qa": [
    [
     "Describe a successful software project.",
     "To conduct a successful software project we must understand:\n1. the scope of work to be done\n2. the risks to be incurred\n3. the resources to be required\n4. the tasks to be accomplished\n5. the milestones to be tracked\n6. the effort (cost) to be expended\n7. the schedule to be followed\nSoftware project management provides that understanding. It is the first layer of the process: it begins before technical work starts and culminates only when the software is retired.",
     "Revision sheet"
    ],
    [
     "A project was estimated to be 2000 LOC. Calculate for the organic model of development: effort, time, person required.",
     "KLOC = 2000 / 1000 = 2\nEffort = 2.4 (2)^1.05 = 4.969 PM\nTime = 2.5 (4.969)^0.38 = 4.5976 months\nPerson required = 4.969 / 4.5976 = 1.08, about 1 person.",
     "Revision sheet"
    ],
    [
     "Compare the Walston-Felix model with the SEL model on a software development expected to take 50 efforts: (a) the number of lines of source code that can be produced, (b) the duration.",
     "SEL: L = (50 / 1.4)^(1/0.93) = 46.74 KLOC\nD = 4.6 (46.74)^0.26 = 12.50 months\nWalston-Felix: L = (50 / 5.2)^(1/0.91) = 12.03 KLOC\nD = 4.1 (12.03)^0.36 = 10.04 months\nFor the same effort SEL predicts almost four times the code, over a longer duration.",
     "Sheet: exercises"
    ],
    [
     "Given n1 = 16, n2 = 24, V(G) = 16, P = 94, a = 0.559, b = 1.177. Calculate W, E and the theoretical number of initial errors N0.",
     "W = 16 + 94 = 110\nN1 = 16 log2 16 = 64\nN2 = 24 log2 24 = 110.04\nE = 16 x 110.04 x 174.04 x log2(40) / 48 = 33973.6\nE^(2/3) / 3000 = 1048.97 / 3000 = 0.34966\na W^b = 0.559 x 110^1.177 = 141.30\nN0 = 0.34966 x 141.30 = 49.4, about 49 errors.",
     "Revision sheet"
    ],
    [
     "If 310 FP are estimated in total and average FP productivity based on past projects is 5.5 FP/pm, what is the overall effort for the project?",
     "Effort = total FP / average productivity\nEffort = 310 / 5.5 = 56.36, about 56 person-months.\nUnits: FP divided by FP/pm gives pm.",
     "Sheet: exercises"
    ],
    [
     "Calculate the effort, TDEV, average staffing and productivity for a compiler estimated at 30,000 lines of code.",
     "A compiler is a utility program, so use the semi-detached model ‡: a = 3.0, b = 1.12, d = 0.35. Size = 30 KLOC.\nEffort = 3.0 (30)^1.12 = 135.36 PM\nTDEV = 2.5 (135.36)^0.35 = 13.93 months\nAverage staffing = 135.36 / 13.93 = 9.72, about 10 persons\nProductivity = 30000 / 135.36 = 221.6 LOC/PM"
    ],
    [
     "What is the difference between direct and indirect measures? Give the examples and the metrics that belong to each.",
     "Direct measures are counted straight away. Of the process: cost and effort applied. Of the product: LOC produced, execution speed, memory size, defects reported over a period. Size-oriented metrics are direct.\nIndirect measures are derived from others. Of the product: functionality, quality, complexity, efficiency, maintainability and many other \"abilities\". Function-oriented metrics are indirect."
    ],
    [
     "What are the options for achieving reliable cost and effort estimates, and which one is not practical?",
     "1. Delay estimation until late in the project.\n2. Use relatively simple decomposition techniques.\n3. Develop an empirical model for cost and effort.\n4. Acquire one or more computerized estimation tools.\nThe first is not practical, because cost estimates must be provided up front. The other three are viable."
    ],
    [
     "How are function points computed?",
     "1. Count the five information domain characteristics: user inputs, user outputs, user inquiries, files, external interfaces.\n2. Multiply each count by its weight (simple, average or complex) and add: this is count-total.\n3. Answer the 14 questions to get the complexity adjustment values Fi, and add them.\n4. FP = count-total x (0.65 + 0.01 x SUM(Fi)) ‡ (the slide prints 0.6)."
    ],
    [
     "List the contents of the software project plan.",
     "I. Introduction (scope and purpose, project objectives)\nII. Project estimates (historical data, estimation techniques, estimates)\nIII. Project risks (risk analysis, risk management)\nIV. Schedule (work breakdown structure, task network, Gantt chart, resource table)\nV. Project resources (people, hardware and software)\nVI. Staff organization (team structure, management reporting)\nVII. Tracking and control mechanisms\nVIII. Appendices"
    ]
   ],
   "quiz": [
    {
     "q": "In order to conduct a successful software project, we must understand:",
     "o": [
      [
       "the resources to be didn't required",
       "The slide says \"the resources to be required\"; the word \"didn't\" was added to make this option false."
      ],
      [
       "the scope of work to be done",
       "Correct. It is the first of the seven things on the slide, with no word changed."
      ],
      [
       "the tasks to be didn't accomplished",
       "The slide says \"the tasks to be accomplished\"; this option negates it."
      ],
      [
       "the schedule shouldn't be followed",
       "The slide says \"the schedule to be followed\", the opposite of this option."
      ]
     ],
     "a": 1,
     "src": "Revision sheet"
    },
    {
     "q": "A project was estimated to be 2000 LOC. For the organic model of development, the effort is about:",
     "o": [
      [
       "6.52 PM",
       "This uses the semi-detached constants 3.0 and 1.12 instead of the organic 2.4 and 1.05."
      ],
      [
       "4.80 PM",
       "This is 2.4 × 2: the power 1.05 was forgotten."
      ],
      [
       "4.97 PM",
       "Correct. 2000 LOC = 2 KLOC, so E = 2.4 × 2^1.05 = 4.969 PM."
      ],
      [
       "4.60 PM",
       "This number is the development time in months (4.5976), not the effort."
      ]
     ],
     "a": 2,
     "src": "Sheet: exercises"
    },
    {
     "q": "A project was estimated to be 4000 LOC. For the organic model, the development time is about:",
     "o": [
      [
       "6.06 months",
       "Correct. E = 2.4 × 4^1.05 = 10.29 PM, then T = 2.5 × 10.29^0.38 = 6.06 months."
      ],
      [
       "4.23 months",
       "This puts the size 4 in the time formula. The time is computed from the effort E, not from KLOC."
      ],
      [
       "5.27 months",
       "This uses d = 0.32, which belongs to the embedded model. Organic has d = 0.38."
      ],
      [
       "10.29 months",
       "This is the effort in person-months, the step before the time."
      ]
     ],
     "a": 0,
     "src": "Sheet: exercises"
    },
    {
     "q": "A project was estimated to be 4000 LOC. For the embedded model, the persons required are about:",
     "o": [
      [
       "1.70",
       "This is the organic result: 10.29 / 6.06. The question asks for the embedded model."
      ],
      [
       "6.41",
       "This is the time in months. Persons = effort / time, one more step."
      ],
      [
       "0.34",
       "This is time / effort, the division upside down."
      ],
      [
       "2.96",
       "Correct. E = 3.6 × 4^1.20 = 19 PM, T = 2.5 × 19^0.32 = 6.41 months, and 19 / 6.41 = 2.96."
      ]
     ],
     "a": 3,
     "src": "Sheet: exercises"
    },
    {
     "q": "By the SEL model, a software development expected to take 50 efforts (person-months) can produce about:",
     "o": [
      [
       "12.0 KLOC",
       "This is the Walston-Felix size, (50 / 5.2)^(1/0.91)."
      ],
      [
       "46.7 KLOC",
       "Correct. L = (50 / 1.4)^(1/0.93) = 46.7 KLOC."
      ],
      [
       "35.7 KLOC",
       "This is only 50 / 1.4: the power 1/0.93 was forgotten."
      ],
      [
       "27.8 KLOC",
       "This raises to 0.93. To get L back the power must be inverted: 1/0.93."
      ]
     ],
     "a": 1,
     "src": "Sheet: exercises"
    },
    {
     "q": "By the Walston-Felix model, the duration of a development expected to involve 100 efforts is about:",
     "o": [
      [
       "15.17 months",
       "This is the SEL answer: L = 98.49 KLOC and D = 4.6 × L^0.26."
      ],
      [
       "21.52 months",
       "This puts the effort 100 straight into the duration formula. That formula takes L in KLOC."
      ],
      [
       "13.21 months",
       "Correct. L = (100 / 5.2)^(1/0.91) = 25.76 KLOC, then D = 4.1 × 25.76^0.36 = 13.2 months."
      ],
      [
       "25.76 months",
       "This is the size L in KLOC, not the duration. One step is missing."
      ]
     ],
     "a": 2,
     "src": "Sheet: exercises"
    },
    {
     "q": "Given McCabe cyclomatic number V(G) = 16, number of loops P = 94, 16 distinct operators and 24 distinct operands, the measure W is:",
     "o": [
      [
       "110",
       "Correct. W = V(G) + P = 16 + 94 = 110. The operators and operands are used in E, not in W."
      ],
      [
       "1504",
       "This is 16 × 94. The formula adds V(G) and P, it does not multiply them."
      ],
      [
       "40",
       "This is 16 + 24, operators plus operands, the number inside the logarithm of E."
      ],
      [
       "64",
       "This is N1 = 16 × log2(16), a step in calculating E, not W."
      ]
     ],
     "a": 0,
     "src": "Sheet: exercises"
    },
    {
     "q": "The table of size-oriented metrics records the effort and cost of coding only.",
     "o": [
      [
       "True",
       "The slide warns against exactly this reading: analysis, design and test are included too."
      ],
      [
       "False",
       "Correct. The effort and cost represent all software engineering activities (analysis, design, code, and test), not just coding."
      ]
     ],
     "a": 1
    },
    {
     "q": "Project ccc-04: 27.2 KLOC, effort 62 person-months, cost $440,000, 86 errors. Its size-oriented quality metric is about:",
     "o": [
      [
       "0.44",
       "This is 27.2 / 62 = KLOC per person-month, the productivity."
      ],
      [
       "16.18",
       "This is 440,000 / 27,200 = dollars per LOC, the cost metric."
      ],
      [
       "0.32",
       "This is 27.2 / 86, the division upside down."
      ],
      [
       "3.16",
       "Correct. Quality = defects / KLOC = 86 / 27.2 = 3.16 defects per KLOC."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which metrics focus on the character of the software, such as logical complexity and degree of modularity?",
     "o": [
      [
       "Technical metrics",
       "Correct. They focus on the software itself rather than the process through which it was developed."
      ],
      [
       "Productivity metrics",
       "These focus on the output of the software engineering process, not on the character of the product."
      ],
      [
       "Quality metrics",
       "These show how closely software conforms to implicit and explicit customer requirements."
      ],
      [
       "Human-oriented metrics",
       "These collect information on how people develop software and see their tools."
      ]
     ],
     "a": 0
    },
    {
     "q": "A system has 10 user inputs, 8 user outputs, 5 user inquiries, 3 files and 2 external interfaces, all of average complexity. The count-total is:",
     "o": [
      [
       "108",
       "This uses the simple weights 3, 4, 3, 7, 5. The question says average."
      ],
      [
       "211",
       "This uses the complex weights 6, 7, 6, 15, 10. The question says average."
      ],
      [
       "144",
       "Correct. 10×4 + 8×5 + 5×4 + 3×10 + 2×7 = 40 + 40 + 20 + 30 + 14 = 144."
      ],
      [
       "28",
       "This only adds the counts. Each count must be multiplied by its weight first."
      ]
     ],
     "a": 2
    },
    {
     "q": "For one sub-function the optimistic estimate is 1200 LOC, the most likely 1500 and the pessimistic 3000. The expected value is:",
     "o": [
      [
       "1900 LOC",
       "This is the plain average (1200 + 1500 + 3000) / 3. The most likely value must have weight 4."
      ],
      [
       "1700 LOC",
       "Correct. E = (1200 + 4 × 1500 + 3000) / 6 = 10200 / 6 = 1700."
      ],
      [
       "1500 LOC",
       "This is only the most likely value; the other two estimates also count."
      ],
      [
       "2550 LOC",
       "This divides 10200 by 4. The weights add up to 1 + 4 + 1 = 6."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which option for obtaining cost and effort estimates does the lecture call attractive but not practical?",
     "o": [
      [
       "Using decomposition techniques",
       "This is one of the three viable approaches: divide and conquer."
      ],
      [
       "Developing an empirical model",
       "This is viable: a model built on historical data, such as COCOMO."
      ],
      [
       "Acquiring computerized estimation tools",
       "This is viable: the tools implement decomposition techniques or empirical models."
      ],
      [
       "Delaying estimation until late in the project",
       "Correct. The estimate would be 100 percent accurate at the end, but cost estimates must be provided up front."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the Putnam model, C<sub>k</sub> = 8000 is the typical value for:",
     "o": [
      [
       "a good environment: methodology in place, interactive execution mode",
       "Correct. 8000 is a good software development environment with adequate documentation and reviews."
      ],
      [
       "a poor environment: no methodology, batch execution mode",
       "That environment has Ck = 2000, the lowest of the three values."
      ],
      [
       "an excellent environment: automated tools and techniques",
       "That environment has Ck = 11,000, the highest of the three values."
      ],
      [
       "any project of fewer than 30 person-years",
       "Ck describes the environment, not the size. The 30 person-years are the projects the model came from."
      ]
     ],
     "a": 0
    },
    {
     "q": "A semi-detached project is estimated at 50,000 lines of code. Its COCOMO effort is about:",
     "o": [
      [
       "145.93 PM",
       "This uses the organic constants 2.4 and 1.05."
      ],
      [
       "239.87 PM",
       "Correct. 50 KLOC with a = 3.0 and b = 1.12: E = 3.0 × 50^1.12 = 239.87 PM."
      ],
      [
       "393.61 PM",
       "This uses the embedded constants 3.6 and 1.20."
      ],
      [
       "150.00 PM",
       "This is 3.0 × 50: the power 1.12 was forgotten."
      ]
     ],
     "a": 1
    },
    {
     "q": "COCOMO is used for real-time software that controls the hardware of a machine. Which constants a and b fit it?",
     "o": [
      [
       "a = 2.4, b = 1.05",
       "These are the organic constants, for application programs such as payroll."
      ],
      [
       "a = 3.0, b = 1.12",
       "These are the semi-detached constants, for utility programs such as a text editor."
      ],
      [
       "a = 3.6, b = 1.20",
       "Correct. Software tied to hardware is a system program, the embedded model ‡."
      ],
      [
       "a = 2.5, b = 0.32",
       "These belong to the time formula of the embedded model (c and d), not to the effort formula."
      ]
     ],
     "a": 2
    },
    {
     "q": "A COCOMO calculation for an organic project of 60 KLOC gives an effort of 176.71 PM and TDEV = 17.86 months. The productivity is about:",
     "o": [
      [
       "340 LOC/PM",
       "Correct. Productivity = size / effort = 60,000 / 176.71 = 339.5 LOC per person-month."
      ],
      [
       "3359 LOC/PM",
       "This divides the lines by the time in months, not by the effort in person-months."
      ],
      [
       "9.9 LOC/PM",
       "This is effort / time: the average staffing in persons."
      ],
      [
       "2945 LOC/PM",
       "This is effort over size turned into thousands, the division upside down."
      ]
     ],
     "a": 0
    },
    {
     "q": "An example of Application software according to COCOMO model is",
     "o": [
      [
       "Moodle",
       "Moodle is a right example, but the payroll and grade systems are applications too."
      ],
      [
       "All answers",
       "Correct. COCOMO sorts software into application, utility and system programs ‡ (L11). Moodle, a payroll system and a student grade system all serve end users with a job to do, so all three are application programs (organic)."
      ],
      [
       "Employee pay roll system",
       "The payroll system is a right example, but Moodle and the grade system are applications too."
      ],
      [
       "Student grade system",
       "The grade system is a right example, but Moodle and the payroll system are applications too."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "An example of Utility software according to COCOMO model is",
     "o": [
      [
       "Operating System",
       "An operating system is a system program: it controls the hardware, the embedded class of COCOMO ‡."
      ],
      [
       "Text Editor",
       "Correct. Utility programs are the tools that help people work with the computer and write programs, such as editors, compilers and linkers ‡. They match the semi-detached class (L11)."
      ],
      [
       "Employee pay roll system",
       "A payroll system is an application program: it processes data for end users, the organic class ‡."
      ],
      [
       "All answers",
       "The three belong to three different classes: system, utility and application."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Assume the embedded software has 1 KLOC, then the PM effort is equal to",
     "o": [
      [
       "2.4",
       "2.4 is the constant of the organic model, not of the embedded one."
      ],
      [
       "3.6",
       "Correct. Embedded: <code>E = 3.6 × (KLOC)^1.20 = 3.6 × 1^1.20 = 3.6 PM</code> (L11, COCOMO). With 1 KLOC the power is 1, so the effort equals the constant a."
      ],
      [
       "3",
       "3 is the constant of the semi-detached model, not of the embedded one."
      ],
      [
       "A or B or C20",
       "The effort has one value for one model. (The paper prints \"C20\" by a typing error.)"
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Software project management is the second layer of the software engineering process.",
     "o": [
      [
       "True",
       "True is wrong because the slide says first, not second. It starts before the technical work and ends when the software is retired."
      ],
      [
       "False",
       "Correct. False. \"Software project management is the first layer of the software engineering process\" (L11): it covers the whole development from beginning to end."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2023/24 First term, Exam 2022/23"
    },
    {
     "q": "Function-oriented software metrics are direct measures of software and the process by which it is developed.",
     "o": [
      [
       "True",
       "True is wrong because this is the definition of size-oriented metrics. Function points measure functionality, which is not counted directly."
      ],
      [
       "False",
       "Correct. False. Function-oriented metrics are INDIRECT measures; size-oriented metrics (lines of code) are the direct ones (L11)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2021/22"
    },
    {
     "q": "Which of the following is an indirect measure of product",
     "o": [
      [
       "Quality",
       "Quality is in the list, but complexity is in the same list, so it cannot be the only answer."
      ],
      [
       "Complexity",
       "Complexity is in the list, but quality is in the same list, so it cannot be the only answer."
      ],
      [
       "Reliability",
       "Reliability is an indirect measure too, but quality and complexity are named in the slide itself."
      ],
      [
       "All of the Mentioned",
       "Correct. The slide lists the indirect measures of the product: functionality, quality, complexity, efficiency, maintainability \"and many other abilities\" (L11). Quality and complexity are named, and reliability is one of the other \"abilities\", so all are right."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 Spring term"
    },
    {
     "q": "______________ is an indirect measure of software development process",
     "o": [
      [
       "Cost",
       "Cost is a direct measure: \"Direct measures of the software engineering process include cost and effort applied\"."
      ],
      [
       "Effort Applied",
       "Effort applied is a direct measure, named in the same sentence as cost."
      ],
      [
       "Efficiency",
       "Correct. The slide gives cost and effort applied as DIRECT measures of the process, and puts efficiency in the list of indirect measures (L11)."
      ],
      [
       "All of the mentioned",
       "Cost and effort are direct measures, so it cannot be all."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Spring term, Exam 2023/24 First term"
    },
    {
     "q": "The Direct measures of the software engineering process include cost and effort applied.",
     "o": [
      [
       "True",
       "Correct. True. The slide says: \"Direct measures of the software engineering process include cost and effort applied\" (L11)."
      ],
      [
       "False",
       "False is wrong because cost and effort can be counted directly. The false version in the revision sheet says \"didn't include\"."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term"
    },
    {
     "q": "Planning is a software project management activity that combines the measurement techniques and estimation methods without risk analysis.",
     "o": [
      [
       "True",
       "True is wrong because risk is \"an inherent part of all software projects\", so planning must include its analysis."
      ],
      [
       "False",
       "Correct. False. The slide says planning combines them \"WITH risk analysis, scheduling, and other decision-making activities\" (L11)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Spring term"
    },
    {
     "q": "Planning is a software project management activity that combines the measurement techniques and estimation methods with risk analysis, scheduling, and other decision-making activities.",
     "o": [
      [
       "True",
       "Correct. True. It is the slide sentence of \"Software Project Planning\" (L11)."
      ],
      [
       "False",
       "False is wrong because no word was changed; the false version says \"without risk analysis\"."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 12,
   "title": "Software Testing",
   "notes": [
    {
     "h": "What program testing is (older slides)",
     "pts": [
      "<b>Program testing</b> is that part of the <b>validation process</b> which is normally carried out <b>during implementation</b> and also, in a different form, <b>when implementation is complete</b>. (The slide prints \"in a different from\": a typing error for \"form\" ‡.)",
      "Testing involves <b>exercising the program using data similar to the real data</b> the program is designed to execute.",
      "<b>Testing</b> is the process of <b>establishing the existence of program errors</b>.",
      "It is <b>very important to realize that testing can never show that a program is correct</b>. Undetected errors may exist even after the most comprehensive testing.",
      "Testing can only demonstrate the <b>presence</b> of an error in a program; it cannot demonstrate their <b>absence</b>. (The slide starts this sentence with \"Program can only\"; \"testing\" is meant ‡.)",
      "Program testing is a <b>destructive process</b>: it is intended to cause a program to behave in a manner which was <b>not intended</b> by its designer or implementer.",
      "Program testing is the <b>only technique used to validate a program in most programming organizations</b>. Program <b>verification and inspection</b> are <b>not widely used</b> validation techniques."
     ]
    },
    {
     "h": "Testing versus debugging, and the goal of the tester",
     "pts": [
      "<b>Debugging</b> is the process of <b>locating where these errors occurred in the program and correcting the code</b> which is incorrect. In the revision sheet's words: finding and correcting errors in the program code.",
      "Order: test, find a failure, debug, then <b>test again</b>, because a correction can bring in a new error ‡.",
      "<b>Goal of a software tester ‡:</b> to find bugs, find them as early as possible, <b>and make sure they get fixed</b>. The tester follows the bug until it is closed; writing the correction is the programmer's job. (Exam 2025/26; no slide we have states it.)"
     ],
     "table": [
      [
       "Point",
       "Testing",
       "Debugging"
      ],
      [
       "Meaning",
       "Establishing the existence of program errors",
       "Locating where the errors occurred and correcting the incorrect code"
      ],
      [
       "Question",
       "Is there an error?",
       "Where is it, and how is it fixed?"
      ],
      [
       "Result",
       "A list of failed test cases ‡",
       "Corrected code, which is then tested again ‡"
      ],
      [
       "Who",
       "Tester or programming team",
       "The programmer ‡"
      ]
     ],
     "fig": [
      "se-12-loop"
     ],
     "figAt": {
      "se-12-loop": 1
     },
     "figH": {
      "se-12-loop": "Test, debug, test again"
     }
    },
    {
     "h": "Verification, validation and the V-model",
     "pts": [
      "<b>Verification:</b> confirming that the software <b>meets its specification</b>. \"Are we building the product right?\" ‡",
      "<b>Validation:</b> confirming that the software <b>meets the customer's requirements</b>. \"Are we building the right product?\" ‡",
      "Memory help: verification goes with <b>specification</b>; validation goes with the <b>customer</b>.",
      "<b>V-model (newest set, Lect 1):</b> it incorporates testing into the <b>entire development life cycle</b>; the drawbacks of other models are overcome if testing starts at the <b>beginning</b> of the project.",
      "The figure: the left arm goes down from requirements to code and carries the word <b>Verification</b>; the right arm goes up from code to acceptance and carries the word <b>Validation</b>. A dotted arrow takes each test plan from left to right (table above).",
      "What each V-model test looks for: <b>unit testing</b>, faults that occur when writing code; <b>integration testing</b>, errors that occur in interfaces; <b>system test</b>, whether the system performs adequately in a production setting; <b>acceptance tests</b>, performed by the <b>customers</b> to ensure that the product meets the business requirements."
     ],
     "table": [
      [
       "V-model: left side",
       "Plan prepared from it",
       "Right side"
      ],
      [
       "Requirements specifications",
       "Acceptance test plan",
       "Acceptance test"
      ],
      [
       "Functional specifications",
       "System test plan",
       "System test"
      ],
      [
       "System design",
       "Integration test plan",
       "Integration test"
      ],
      [
       "Unit design",
       "Test cases",
       "Unit test"
      ],
      [
       "Code",
       "bottom of the V",
       "Code"
      ]
     ],
     "fig": [
      "se-12-vmodel"
     ],
     "figAt": {
      "se-12-vmodel": 4
     },
     "figH": {
      "se-12-vmodel": "Each document on the left plans a test on the right"
     }
    },
    {
     "h": "The five stages of the testing process (older slides): the essay",
     "pts": [
      "It is <b>unrealistic to attempt to test systems as a single unit</b>. Large systems are built out of sub-systems, which are built out of modules, which may themselves be built out of procedures. The testing process, like the programming process, must <b>proceed in stages</b>, each being a logical continuation of the previous stage.",
      "<b>1. Function testing (unit testing):</b> functions making up a module are tested to ensure that they operate correctly. Each function should have a <b>single, clearly defined specification</b> (the slide prints \"speciation\" ‡). A function should <b>not depend on other functions at the same level</b>.",
      "<b>2. Module testing:</b> a module is made up of a number of functions, which <b>may cooperate</b> with each other. A module should be tested as a <b>stand-alone entity</b>, without the presence of other system modules.",
      "<b>3. Sub-system testing:</b> modules are put together to form sub-systems. This test should <b>concentrate on testing module interfaces</b>, under the assumption that the modules themselves are correct.",
      "<b>4. System testing (integration testing):</b> sub-systems are integrated to make up the <b>entire system</b>. It validates that the overall system provides the functions specified in the requirements, and that the <b>dynamic characteristics</b> of the system match those specified in the requirements definition.",
      "<b>5. Acceptance testing:</b> the process of testing the system with <b>real data</b>. It demonstrates errors in the <b>system requirement definition</b>. It may demonstrate that the system does not exhibit the expected performance and functionality.",
      "<b>Example on a student registration system ‡:</b> function: <code>calcFees()</code>; module: Payment alone; sub-system: Payment with Registration; system: everything together; acceptance: the student affairs office uses it with the real students of this term.",
      "<b>Careful with names:</b> these slides give \"integration testing\" as another name for stage 4. In the V-model, integration test and system test are two different boxes. Answer with the names of the lecture that the question follows."
     ],
     "table": [
      [
       "Stage",
       "What is tested",
       "Key words"
      ],
      [
       "1. Function (unit) testing",
       "Each function of a module",
       "Operates correctly; one clear specification; independent"
      ],
      [
       "2. Module testing",
       "One module",
       "Stand-alone entity"
      ],
      [
       "3. Sub-system testing",
       "Modules put together",
       "Module interfaces"
      ],
      [
       "4. System (integration) testing",
       "The entire system",
       "Functions and dynamic characteristics match the requirements"
      ],
      [
       "5. Acceptance testing",
       "The system with real data",
       "Errors in the requirement definition"
      ]
     ],
     "fig": [
      "se-12-stages"
     ],
     "figAt": {
      "se-12-stages": 5
     },
     "figH": {
      "se-12-stages": "Five stages on one system"
     }
    },
    {
     "h": "Who tests, when to plan, and adding modules one at a time",
     "pts": [
      "<b>Function and module testing</b> are carried out by the <b>implementation team</b> of the function or the <b>programming team</b>, <b>without a formal test specification</b> (the slide prints \"format\" ‡).",
      "In the <b>other stages</b>, the testing procedure should be <b>formally specified</b> and set out in the <b>project plan</b>.",
      "It is desirable to <b>start test planning at a relatively early stage</b> in the software development process.",
      "The five stages above are the <b>classical</b> ones. If <b>strict top-down testing</b> is used, the <b>order of the stages may be changed</b>.",
      "Instead of putting all modules together at once to make up the final system, it is advisable to <b>introduce modules incrementally, one at a time</b>. If a new error appears, the module added last is the first suspect ‡."
     ]
    },
    {
     "h": "Static testing and dynamic testing ‡ (asked in the newest paper)",
     "pts": [
      "No slide in our files defines these two; the 2025/26 paper asks them, so this section uses the <b>standard definitions ‡</b>.",
      "<b>Dynamic testing ‡:</b> testing the <b>running</b> software: give it input, watch what it does, and compare with the expected output.",
      "<b>Static testing ‡:</b> examining the software and its documents <b>without running</b> the program.",
      "<b>Link with the slides:</b> function, module, sub-system, system and acceptance testing all run the program, so they are dynamic ‡. The formal technical review of Lecture 13 is static ‡. The older slides also mention \"dynamic and static program analysis\" among the testing tools of a programming environment (Lecture 8).",
      "<b>Example ‡:</b> reading the code and noticing <code>if (x = 5)</code> is static testing. Running it with x = 3 and seeing the wrong branch is dynamic testing."
     ],
     "table": [
      [
       "Point",
       "Static testing ‡",
       "Dynamic testing ‡"
      ],
      [
       "Is the program run?",
       "No",
       "Yes, the software is running"
      ],
      [
       "What is examined",
       "Requirements, design, code",
       "The behaviour and output of the program"
      ],
      [
       "How",
       "Reviews, inspections, walkthroughs, static analysis tools",
       "Running test cases and comparing the output with the expected output"
      ],
      [
       "When",
       "Before there is a program to run, and later",
       "After there is code that runs"
      ],
      [
       "Finds",
       "Defects in the text itself",
       "Failures while running"
      ]
     ]
    },
    {
     "h": "Top-down testing and stubs (older slides)",
     "pts": [
      "<b>Top-down testing</b> starts at the <b>sub-system level</b> with <b>modules represented by stubs</b>. After sub-system testing is complete, each module is tested in the same way (its functions are represented by stubs). Finally the functions are <b>replaced by the actual code</b> and this is tested.",
      "It is used <b>in conjunction with top-down program development</b>, so a module is tested <b>as soon as it is coded</b>. Coding and testing become a <b>single function (activity)</b>, with no clearly defined function-testing or module-testing phase.",
      "<b>A stub</b> is a small program that <b>simulates a lower level</b> of the system. It does one of three things: (1) produces a <b>very simplified version</b> of the function required; (2) returns some <b>random value of the correct type</b>; (3) <b>interacts with the tester</b>, who inputs an appropriate value, simulating the action of the function.",
      "<b>Example (code above) ‡:</b> the real tax function is not written yet, so a stub returns 100. <code>netPay(5000)</code> gives 5000 - 100 = <b>4900</b>, so the upper function can be tested now.",
      "<b>Advantages:</b> (1) unnoticed <b>design errors are detected at an early stage</b>, so extensive redesign and reimplementation may be avoided; (2) a <b>working system is available at an early stage</b> of the development.",
      "<b>Disadvantages:</b> (1) strict top-down testing can be <b>extremely difficult</b> because stubs must be produced; if a function is <b>complex</b>, it may be virtually impossible to produce a stub which simulates it accurately; (2) <b>test output may be difficult to observe</b>: the tester must create an <b>artificial situation</b> in order to generate test results."
     ],
     "code": "// stub: stands in for the real function\ndouble getTax(double salary) {\n  return 100;     // simplified, fixed value\n}\n// module under test\ndouble netPay(double salary) {\n  return salary - getTax(salary);\n}\n// netPay(5000) prints 4900",
     "fig": [
      "se-12-stub"
     ],
     "figAt": {
      "se-12-stub": 3
     },
     "figH": {
      "se-12-stub": "Three kinds of stub"
     }
    },
    {
     "h": "Bottom-up testing, the comparison, and the practical strategy",
     "pts": [
      "<b>Bottom-up testing reverses the process.</b> First the <b>functions</b> making up a module are tested individually. Then they are integrated to form a <b>module</b> and this is tested. After each module has been tested, the modules are integrated and, finally, the <b>sub-system</b> is tested.",
      "In other words: test the modules at the <b>lower levels in the hierarchy</b>, then work <b>up</b> until the final module is tested.",
      "The <b>advantages of top-down testing are the disadvantages of bottom-up testing, and vice versa</b>.",
      "<b>Advantage of bottom-up:</b> it is usually <b>easier to create test cases and observe test output</b>. (The slide prints \"observe test input\"; it is the opposite of the top-down problem with observing <b>output</b>, so output is meant ‡.)",
      "<b>Disadvantages of bottom-up:</b> (1) <b>no demonstrable working program</b> is available until the very last module has been tested; (2) design errors in <b>high-level modules</b> are not detected until a <b>late stage</b>, and correcting them may involve re-writing and <b>retesting</b> of lower level modules (the slide prints \"resetting\" ‡).",
      "<b>Conclusion of the slides:</b> there can be no definitive statement about the best method; <b>some combination of top-down and bottom-up</b> is usually used.",
      "<b>Practical testing strategy:</b> a <b>controlled top-down approach</b>, carried out in conjunction with program development. The system facilities are <b>ranked</b> and developed in <b>order of importance</b>, ignoring any formal top-down / bottom-up techniques."
     ],
     "table": [
      [
       "Point",
       "Top-down",
       "Bottom-up"
      ],
      [
       "Starts from",
       "Sub-system level, going down",
       "Functions and modules of the lower levels, going up"
      ],
      [
       "What it needs",
       "Stubs for the lower levels",
       "No stubs; a driver calls the lower module ‡"
      ],
      [
       "Design errors in high levels",
       "Detected early",
       "Not detected until a late stage"
      ],
      [
       "Working program",
       "Available at an early stage",
       "None until the very last module has been tested"
      ],
      [
       "Test cases",
       "Output difficult to observe",
       "Easier to create and observe"
      ],
      [
       "Cost of a late design error",
       "Avoids extensive redesign",
       "Re-writing and retesting of lower modules"
      ]
     ],
     "fig": [
      "se-12-order"
     ],
     "figAt": {
      "se-12-order": 4
     },
     "figH": {
      "se-12-order": "The same tree, from the top or from the bottom"
     }
    },
    {
     "h": "The design of test cases (older slides)",
     "pts": [
      "Testing a programming system involves <b>formulating a set of test cases</b>, which are akin to the <b>real data</b> that the system is intended to manipulate. Test cases should <b>fully exercise the system</b>.",
      "<b>A test case has three parts:</b> (1) an <b>input specification</b>; (2) a <b>description of the system function</b> exercised by that input; (3) a statement of the <b>expected output</b>.",
      "<b>Test data versus test case:</b> test data is <b>simply the input</b> which has been formulated to test the system. A test case is the input <b>and</b> output specifications <b>plus a statement of the function under test</b>.",
      "<b>Thorough testing</b> (the slide prints \"Through\" ‡) means choosing cases to ensure three things: (1) the program responds as expected to both <b>valid and invalid inputs</b>; (2) the program <b>performs to specification</b>; (3) it does <b>not corrupt other programs or data</b> in the system.",
      "The slide ends with \"the following example is considered\", but the example itself is <b>not in the file</b>. The small login table above is ours ‡."
     ],
     "table": [
      [
       "Input specification",
       "Function exercised",
       "Expected output"
      ],
      [
       "User = \"ali\", correct password",
       "Login (valid input) ‡",
       "The home page opens"
      ],
      [
       "User = \"ali\", wrong password",
       "Login (invalid input) ‡",
       "Message \"wrong password\", no entry"
      ],
      [
       "Empty user name",
       "Login (invalid input) ‡",
       "Message \"enter the user name\""
      ]
     ]
    },
    {
     "h": "Equivalence partitioning and boundary values ‡ (asked in the newest paper)",
     "pts": [
      "<b>Equivalence partitioning ‡:</b> divide the possible inputs into groups (partitions) whose members the program should <b>treat in the same way</b>. One value from a group stands for the whole group, so a few tests replace thousands.",
      "There are <b>valid</b> partitions (the program should accept) and <b>invalid</b> partitions (it should reject) ‡. A range normally gives <b>one valid and two invalid</b> partitions: below it, inside it, above it.",
      "<b>Boundary values ‡:</b> also test the edges of every partition, because errors gather there (for example <code>&gt;</code> written instead of <code>&gt;=</code>). For a range from a to b use: <b>a - 1, a, a middle value, b, b + 1</b>.",
      "<b>Exam 2025/26, Question 3(e):</b> \"Assume the program accepts 5 inputs, and each input is 3-digit integer greater &gt;= than 100. Find the partition inputs and values for each input to test this program?\" A 3-digit integer &gt;= 100 lies between <b>100 and 999</b>. There are <b>two</b> things to partition: the <b>number of inputs</b> and the <b>value of each input</b>. The table above is the answer.",
      "<b>Test cases from the table:</b> (1) 100, 250, 500, 750, 999: accepted. (2) 100, 250, 500, 750: rejected, only four inputs. (3) 100, 250, 500, 750, 999, 300: rejected, six inputs. (4) 99, 250, 500, 750, 999: rejected, 99 is too small. (5) 100, 250, 500, 750, 1000: rejected, 1000 has four digits. Extra invalid input: a letter or a fraction, because an integer is required.",
      "<b>Method in four steps ‡:</b> (1) write every condition in the question; (2) turn each condition into a range; (3) write the partition below, inside and above; (4) choose values at the boundaries and one in the middle."
     ],
     "table": [
      [
       "What is partitioned",
       "Partition",
       "Status",
       "Test values"
      ],
      [
       "Number of inputs",
       "Less than 5",
       "Invalid",
       "4 inputs"
      ],
      [
       "Number of inputs",
       "Exactly 5",
       "Valid",
       "5 inputs"
      ],
      [
       "Number of inputs",
       "More than 5",
       "Invalid",
       "6 inputs"
      ],
      [
       "Value of each input",
       "Less than 100",
       "Invalid",
       "99 (and 50)"
      ],
      [
       "Value of each input",
       "100 to 999",
       "Valid",
       "100, 500, 999"
      ],
      [
       "Value of each input",
       "More than 999",
       "Invalid",
       "1000 (and 5000)"
      ]
     ],
     "fig": [
      "se-12-partition",
      "se-12-cases"
     ],
     "figAt": {
      "se-12-partition": 2,
      "se-12-cases": 4
     },
     "figH": {
      "se-12-partition": "Partitions and boundaries: try any value",
      "se-12-cases": "The exam question: run the test cases"
     }
    },
    {
     "h": "Equivalence partitioning: a second worked example ‡",
     "pts": [
      "<b>Question (ours) ‡:</b> a program accepts <b>3 to 8 inputs</b>, and each input is a <b>4-digit integer &gt;= 1000</b>. Find the partitions and the test values.",
      "<b>Difference from the exam question:</b> here the number of inputs is itself a range, so its valid partition has two boundaries (3 and 8) and a middle value (5).",
      "<b>Count the tests:</b> 5 values for the number of inputs (2, 3, 5, 8, 9) and 5 values for the input itself (999, 1000, 5500, 9999, 10000).",
      "<b>Test one invalid thing at a time ‡:</b> if a case has 2 inputs <b>and</b> one of them is 999, a rejection does not tell you which check worked."
     ],
     "table": [
      [
       "What is partitioned",
       "Partition",
       "Status",
       "Test values"
      ],
      [
       "Number of inputs",
       "Less than 3",
       "Invalid",
       "2"
      ],
      [
       "Number of inputs",
       "3 to 8",
       "Valid",
       "3, 5, 8"
      ],
      [
       "Number of inputs",
       "More than 8",
       "Invalid",
       "9"
      ],
      [
       "Value of each input",
       "Less than 1000",
       "Invalid",
       "999"
      ],
      [
       "Value of each input",
       "1000 to 9999",
       "Valid",
       "1000, 5500, 9999"
      ],
      [
       "Value of each input",
       "More than 9999",
       "Invalid",
       "10000"
      ]
     ]
    },
    {
     "h": "Test cases for a program with a window: Paint ‡ (asked in the newest paper)",
     "pts": [
      "<b>Exam 2025/26, Question 3(d):</b> \"Create a set of test cases of the Paint in next figure?\" The figure is the old Windows Paint window: menus, a tool box with 16 tools, a white drawing area, a color palette and a status bar with the mouse position. The slides have no such example, so the table above is our model answer ‡.",
      "<b>How to write it:</b> go around the window <b>part by part</b> (open, tools, colors, menus, status bar, save, close). For each part write the three things of a test case: input, function, expected output.",
      "Do not write only valid actions. Add a <b>boundary</b> case (the edge of the page) and an <b>invalid</b> case (a file that is not a picture).",
      "<b>Main test data depends on the kind of program ‡:</b> Paint: <b>drawings</b>; a spreadsheet: <b>equations</b> and numbers; a word processor or text editor: <b>words</b>; a database: <b>tables</b> of records.",
      "The spreadsheet question (Exam 2025/26) has no official key. We choose <b>equations</b>, because the job of a spreadsheet is to calculate; \"tables\" can be defended ‡."
     ],
     "table": [
      [
       "Input (action)",
       "Function under test",
       "Expected output"
      ],
      [
       "Start the program",
       "Open",
       "Empty white page \"untitled - Paint\""
      ],
      [
       "Choose the pencil and drag",
       "Pencil",
       "A thin line follows the mouse"
      ],
      [
       "Drag from one point to another",
       "Line",
       "A straight line between the two points"
      ],
      [
       "Drag a rectangle, then an ellipse",
       "Shapes",
       "The right shape in the right size"
      ],
      [
       "Click red, then draw",
       "Color palette",
       "The drawing is red"
      ],
      [
       "Click inside a closed shape",
       "Fill",
       "Only the inside is filled"
      ],
      [
       "Drag the eraser on a drawing",
       "Eraser",
       "The background color appears"
      ],
      [
       "Write \"Test 123\"",
       "Text",
       "The text appears at the chosen place"
      ],
      [
       "Draw, then Edit, Undo",
       "Undo",
       "The last drawing disappears"
      ],
      [
       "Drag past the edge of the page",
       "Boundary",
       "Drawing stops at the edge, no crash"
      ],
      [
       "Save, close, open again",
       "Save and Open",
       "The same picture"
      ],
      [
       "Open a text file as a picture",
       "Open (invalid)",
       "An error message, no crash"
      ],
      [
       "Close without saving",
       "Exit",
       "A message asks about saving the changes"
      ]
     ]
    },
    {
     "h": "Testing tools 1: why tools, and test data generators (older slides)",
     "pts": [
      "The process of <b>system validation is the most expensive stage</b> of software development.",
      "For <b>real-time systems</b>, validation may consume up to <b>half</b> of the costs of software development. For <b>other classes</b> of system, validation costs are about <b>one third</b> of development costs.",
      "It is thus cost-effective to make as much use as possible of <b>automated software tools</b> to assist the validation process.",
      "<b>Test data generators</b> are programs which <b>automatically generate a large number of test inputs</b> for some system.",
      "Given the <b>specification of a database</b>, a generator can generate large amounts of data, so that the <b>performance</b> of the system may be tested in a <b>realistic environment</b>.",
      "They are also useful where the <b>syntax of the output</b> from a system can be specified in a <b>formal way</b>: a program can be written which checks that syntax.",
      "A generator makes the <b>inputs</b>; the expected outputs still have to be known from the specification ‡."
     ]
    },
    {
     "h": "Testing tools 2: execution flow summarizers (EFS)",
     "pts": [
      "<b>EFS</b> are programs used to analyze <b>how many times each statement</b> in some other program has been <b>executed</b>. They are sometimes called <b>dynamic analyzers</b>.",
      "<b>Two fundamental parts:</b> (1) an <b>instrumentation part</b>, which adds instrumentation statements to a program either while it is being compiled or before compilation; (2) a <b>display part</b>, which collects the information provided by the instrumentation statements and prints it in a form which can be understood by the reader.",
      "<b>To instrument a program:</b> for <b>decision statements and loops</b>, the instrumentation code is placed at the beginning of these statements; for a <b>sequence of statements</b>, it is placed at the beginning of the sequence.",
      "<b>Why it is useful:</b> it lets the statements which have <b>not been executed</b> during a test run be <b>detected</b>. Subsequent tests can then be designed to exercise these statements.",
      "<b>Example (program above, run by us) ‡:</b> tests 70, 50, 95 give the counters 3 (loop), 3 (function), 3 (pass) and <b>0 (fail)</b>. The fail branch was never tested, so add a test such as <b>49</b>, which is also the boundary below 50."
     ],
     "code": "int c[4];             // the counters\nvoid grade(int x) {\n  c[1]++;             // sequence\n  if (x >= 50) {\n    c[2]++;           // decision: yes\n    cout << \"pass \";\n  } else {\n    c[3]++;           // decision: no\n    cout << \"fail \";\n  }\n}\nint main() {\n  int t[] = {70, 50, 95};\n  for (int x : t) {\n    c[0]++;           // loop\n    grade(x);\n  }\n  cout << endl;\n  for (int n : c) cout << n << \" \";\n}\n// output:  pass pass pass\n//          3 3 3 0",
     "fig": [
      "se-12-efs"
     ],
     "figAt": {
      "se-12-efs": 4
     },
     "figH": {
      "se-12-efs": "Which statement was never executed?"
     }
    }
   ],
   "cards": [
    [
     "Program testing (definition)",
     "That part of the validation process which is normally carried out during implementation and also, in a different form, when implementation is complete. It exercises the program using data similar to the real data."
    ],
    [
     "Testing versus debugging",
     "Testing establishes the existence of program errors. Debugging locates where they occurred and corrects the incorrect code."
    ],
    [
     "What can testing never show?",
     "That a program is correct. It demonstrates the presence of errors, not their absence."
    ],
    [
     "Why is testing called a destructive process?",
     "It is intended to cause the program to behave in a manner which was not intended by its designer or implementer."
    ],
    [
     "Verification / validation",
     "Verification: the software meets its specification. Validation: the software meets the customer's requirements."
    ],
    [
     "V-model pairs",
     "Requirements specifications with acceptance test; functional specifications with system test; system design with integration test; unit design with unit test; code at the bottom."
    ],
    [
     "The five stages of the testing process",
     "1. Function (unit) testing. 2. Module testing. 3. Sub-system testing. 4. System (integration) testing. 5. Acceptance testing."
    ],
    [
     "Module testing",
     "A module (a number of functions which may cooperate) is tested as a stand-alone entity, without the presence of other system modules."
    ],
    [
     "Sub-system testing concentrates on",
     "The module interfaces, under the assumption that the modules themselves are correct."
    ],
    [
     "Acceptance testing",
     "Testing the system with real data. It demonstrates errors in the system requirement definition and may show that performance and functionality are not as expected."
    ],
    [
     "Who does which testing?",
     "Function and module testing: the implementation or programming team, without a formal test specification. Other stages: a procedure formally specified in the project plan."
    ],
    [
     "Static testing / dynamic testing ‡",
     "Static: examining documents or code without running the program (reviews, inspections). Dynamic: testing the running software with test cases."
    ],
    [
     "Stub",
     "A small program that simulates a lower level in top-down testing: a very simplified version, or a random value of the correct type, or it asks the tester for a value."
    ],
    [
     "Advantages of top-down testing",
     "Design errors are detected early, so extensive redesign may be avoided; a working system is available at an early stage."
    ],
    [
     "Disadvantages of top-down testing",
     "Stubs must be produced (virtually impossible for a complex function); test output may be difficult to observe, so an artificial situation is needed."
    ],
    [
     "Disadvantages of bottom-up testing",
     "No demonstrable working program until the very last module has been tested; high-level design errors are detected late, with re-writing and retesting of lower modules."
    ],
    [
     "The three parts of a test case",
     "1. Input specification. 2. Description of the system function exercised by that input. 3. Statement of the expected output."
    ],
    [
     "Test data versus test case",
     "Test data is simply the input. A test case is input and output specifications plus a statement of the function under test."
    ],
    [
     "Equivalence partitioning ‡",
     "Divide the inputs into valid and invalid groups that the program should treat in the same way, then test values from each group and at its boundaries."
    ],
    [
     "Boundary values for a range a to b ‡",
     "a - 1, a, a middle value, b, b + 1. For 100 to 999: 99, 100, 500, 999, 1000."
    ],
    [
     "Validation cost",
     "The most expensive stage: up to half of development costs for real-time systems, about one third for other classes."
    ],
    [
     "Execution flow summarizer (EFS)",
     "A program that analyzes how many times each statement in another program has been executed. Also called a dynamic analyzer. Two parts: instrumentation part and display part."
    ]
   ],
   "qa": [
    [
     "Explain the major stages of the testing process.",
     "It is unrealistic to test a large system as a single unit, so testing proceeds in stages, each a logical continuation of the previous one.\n1. Function (unit) testing: the functions making up a module are tested to ensure that they operate correctly. Each has a single, clearly defined specification and should not depend on other functions at the same level.\n2. Module testing: a module is a number of functions which may cooperate. It is tested as a stand-alone entity, without the presence of other system modules.\n3. Sub-system testing: modules are put together to form sub-systems. The test concentrates on module interfaces, assuming that the modules themselves are correct.\n4. System (integration) testing: sub-systems are integrated to make up the entire system. It validates that the system provides the functions specified in the requirements and that its dynamic characteristics match the requirements definition.\n5. Acceptance testing: the system is tested with real data. It demonstrates errors in the system requirement definition and may show that the expected performance and functionality are not met.",
     "Revision sheet"
    ],
    [
     "What is the difference between testing and debugging? Can testing prove that a program is correct?",
     "Testing is the process of establishing the existence of program errors. Debugging is the process of locating where these errors occurred in the program and correcting the code which is incorrect.\nNo. Testing can never show that a program is correct: undetected errors may exist even after the most comprehensive testing. It demonstrates the presence of errors, not their absence."
    ],
    [
     "Compare top-down and bottom-up testing. Which one is used in practice?",
     "Top-down testing starts at the sub-system level with modules represented by stubs, then tests each module, and finally replaces the functions by the actual code. Advantages: design errors are detected early, so extensive redesign may be avoided; a working system is available early. Disadvantages: stubs are difficult to produce, and test output may be difficult to observe.\nBottom-up testing tests the functions individually, integrates them into modules, then tests the sub-system. Advantage: it is easier to create test cases and observe the output. Disadvantages: no demonstrable working program until the very last module has been tested; high-level design errors are detected late, and correcting them may mean re-writing and retesting lower modules.\nIn practice some combination is used: a controlled top-down approach together with program development, with the system facilities ranked and developed in order of importance."
    ],
    [
     "What is a stub? Why can it be difficult to write?",
     "A stub is a program that simulates a lower level of the system during top-down testing. It either produces a very simplified version of the function required, or returns some random value of the correct type, or interacts with the tester, who inputs an appropriate value.\nIf the function is a complex one, it may be virtually impossible to produce a stub which simulates it accurately."
    ],
    [
     "What does a test case consist of? How does it differ from test data?",
     "A test case consists of (1) an input specification, (2) a description of the system function exercised by that input, and (3) a statement of the expected output. Test data is simply the input which has been formulated to test the system.\nExample ‡: input: user \"ali\" with a wrong password; function: login; expected output: the message \"wrong password\" and no entry.\nThe cases should cover valid and invalid inputs."
    ],
    [
     "A program accepts 3 to 8 inputs, and each input is a 4-digit integer >= 1000. Find the input partitions and the test values.",
     "Equivalence partitioning ‡, with two things to partition.\nNumber of inputs: less than 3, invalid (2); 3 to 8, valid (3, 5, 8); more than 8, invalid (9).\nValue of each input (1000 to 9999): less than 1000, invalid (999); 1000 to 9999, valid (1000, 5500, 9999); more than 9999, invalid (10000).\nExtra invalid input: a letter or a fraction, because the input must be an integer."
    ],
    [
     "Define static testing and dynamic testing with one example of each.",
     "Static testing ‡: examining the software or its documents without running the program. Example: a formal technical review of the design, or reading the code.\nDynamic testing ‡: testing the running software by giving it input and comparing the output with the expected output. Example: unit testing a function with test cases."
    ],
    [
     "What is an execution flow summarizer? What are its parts and why is it useful?",
     "EFS are programs used to analyze how many times each statement in some other program has been executed. They are sometimes called dynamic analyzers.\nParts: (1) an instrumentation part, which adds instrumentation statements to the program while it is being compiled or before compilation; (2) a display part, which collects the information and prints it in a form the reader can understand.\nUse: statements that were not executed during a test run are detected, so subsequent tests can be designed to exercise them."
    ]
   ],
   "quiz": [
    {
     "q": "After the most comprehensive testing finds no error, what can we say about the program?",
     "o": [
      [
       "It is proved to be correct",
       "Testing can never show that a program is correct; it cannot demonstrate the absence of errors."
      ],
      [
       "It no longer needs a specification",
       "The specification is what the tests are compared with; a clean test run does not remove the need for it."
      ],
      [
       "It may still contain undetected errors",
       "Correct. Undetected errors may exist even after the most comprehensive testing."
      ],
      [
       "It has been debugged",
       "Debugging means locating and correcting errors; no error was located here, so nothing was debugged."
      ]
     ],
     "a": 2
    },
    {
     "q": "Program testing is described as a destructive process because it",
     "o": [
      [
       "tries to make the program behave in a way its designer did not intend",
       "Correct. It is intended to cause a program to behave in a manner not intended by its designer or implementer."
      ],
      [
       "deletes the code that contains errors",
       "Testing changes no code; correcting the code is the work of debugging."
      ],
      [
       "corrupts the other data in the system",
       "It is the opposite: tests check that the program does not corrupt other programs or data."
      ],
      [
       "is the most expensive stage of development",
       "Validation really is the most expensive stage, but cost is not the reason for the word destructive."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which stage of testing works under the assumption that the modules themselves are correct?",
     "o": [
      [
       "Function testing",
       "Function testing checks each function of a module; the modules are not yet proved at that point."
      ],
      [
       "Sub-system testing",
       "Correct. It concentrates on the module interfaces and assumes that the modules are correct."
      ],
      [
       "Module testing",
       "Module testing is the stage that checks the module itself, so it cannot assume that it is correct."
      ],
      [
       "Acceptance testing",
       "Acceptance testing runs the complete system with real data; its subject is the requirements, not the interfaces."
      ]
     ],
     "a": 1
    },
    {
     "q": "A finished hospital system is tried with last month's real patient records, and the staff discover that a needed report was never written in the requirements. Which stage is this?",
     "o": [
      [
       "Module testing",
       "Module testing isolates one module from the others; here the whole system is being used."
      ],
      [
       "Sub-system testing",
       "Sub-system testing looks at interfaces between modules, not at missing requirements."
      ],
      [
       "Function testing",
       "Function testing checks single functions and is done by the programming team, not by the hospital staff."
      ],
      [
       "Acceptance testing",
       "Correct. It uses real data and demonstrates errors in the system requirement definition."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which two stages are carried out by the programming team without a formal test specification?",
     "o": [
      [
       "Function testing and module testing",
       "Correct. The slides give these two to the implementation team or the programming team."
      ],
      [
       "System testing and acceptance testing",
       "These are later stages, whose procedure must be formally specified in the project plan."
      ],
      [
       "Sub-system testing and system testing",
       "Both belong to the other stages, which need a formally specified procedure."
      ],
      [
       "Module testing and acceptance testing",
       "Module testing fits, but acceptance testing needs a formal procedure and real data."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the V-model figure, which test plan is prepared from the system design?",
     "o": [
      [
       "Acceptance test plan",
       "The acceptance test plan comes from the requirements specifications, at the top of the V."
      ],
      [
       "System test plan",
       "The system test plan comes from the functional specifications, one level above the system design."
      ],
      [
       "Integration test plan",
       "Correct. The dotted arrow from System Design to Integration Test carries this name."
      ],
      [
       "Coding plan",
       "There is no coding plan in the figure; Code is the single box at the bottom of the V."
      ]
     ],
     "a": 2
    },
    {
     "q": "What does a stub do in top-down testing?",
     "o": [
      [
       "Counts how many times each statement is executed",
       "Counting executed statements is the work of an execution flow summarizer (EFS)."
      ],
      [
       "Generates a large number of test inputs",
       "Generating many inputs is the work of a test data generator."
      ],
      [
       "Calls a finished lower module with test values",
       "That is a driver, which is needed when we test from the bottom up ‡."
      ],
      [
       "Simulates a lower level that is not written yet",
       "Correct. The stub simulates a lower level of the system, for example by returning a simplified value."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which of these is an advantage of bottom-up testing?",
     "o": [
      [
       "A working system is available at an early stage",
       "This is an advantage of top-down testing; bottom-up has no working program until the last module."
      ],
      [
       "It is easier to create test cases",
       "Correct. Bottom-up testing makes it easier to create test cases and observe the results."
      ],
      [
       "High-level design errors are detected early",
       "In bottom-up testing these errors are detected late; detecting them early belongs to top-down."
      ],
      [
       "No lower level module ever needs retesting",
       "A late design error may force the re-writing and retesting of lower level modules."
      ]
     ],
     "a": 1
    },
    {
     "q": "A team must show the customer a running version as early as possible, and its lower functions are simple to imitate. Which method fits better?",
     "o": [
      [
       "Top-down testing with stubs",
       "Correct. A working system is available early, and simple functions are easy to represent by stubs."
      ],
      [
       "Bottom-up testing",
       "In bottom-up testing no demonstrable program exists until the very last module has been tested."
      ],
      [
       "Acceptance testing",
       "Acceptance testing is the last stage on the complete system, not a way of building it early."
      ],
      [
       "Test data generation",
       "Generating data gives many inputs, but it does not give the customer a program to see."
      ]
     ],
     "a": 0
    },
    {
     "q": "Input: withdraw 700 from an account that has 500. Function: withdraw. What is missing to make this a complete test case?",
     "o": [
      [
       "The name of the programmer",
       "The programmer's name is not one of the three parts of a test case."
      ],
      [
       "The number of statements executed",
       "That number comes from an EFS after the run; it is not part of a test case."
      ],
      [
       "A stub for the withdraw function",
       "The withdraw function is the function under test, so replacing it by a stub would test nothing."
      ],
      [
       "The expected output",
       "Correct. A test case is input, function under test and expected output, here a refusal message."
      ]
     ],
     "a": 3
    },
    {
     "q": "A field accepts an integer age from 18 to 60. Which set contains the boundary values and only one middle value? ‡",
     "o": [
      [
       "18, 30, 45, 60",
       "All four are valid; the invalid values just outside the range (17 and 61) are missing."
      ],
      [
       "17, 18, 40, 60, 61",
       "Correct. Below, first valid, middle, last valid and above: 17 and 61 rejected, the others accepted."
      ],
      [
       "16, 17, 61, 62",
       "These are all invalid; no accepted value is tested at all."
      ],
      [
       "0, 18, 60, 100",
       "The values 0 and 100 are far from the edges, so an error at 17 or 61 stays hidden."
      ]
     ],
     "a": 1
    },
    {
     "q": "A program accepts from 6 to 10 inputs. How many equivalence partitions does the NUMBER of inputs have? ‡",
     "o": [
      [
       "1",
       "That counts only the valid group; the two invalid groups must be tested as well."
      ],
      [
       "2",
       "Valid and invalid is not enough: too few and too many are two different groups."
      ],
      [
       "3",
       "Correct. Less than 6 (invalid), 6 to 10 (valid) and more than 10 (invalid)."
      ],
      [
       "5",
       "Five is the number of valid counts (6, 7, 8, 9, 10), not the number of partitions."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of these is static testing? ‡",
     "o": [
      [
       "Reading the code in a review meeting",
       "Correct. The program is examined without being run."
      ],
      [
       "Running a function with the input 0",
       "The function is running, so this is dynamic testing."
      ],
      [
       "Trying the finished system with real data",
       "This is acceptance testing, and the software is running, so it is dynamic."
      ],
      [
       "Counting executed statements with an EFS",
       "An EFS collects its counts while the program runs; it is called a dynamic analyzer."
      ]
     ],
     "a": 0
    },
    {
     "q": "A loop runs over the values 4, 7, -2, 9, 10. Counter A increases when x > 0, otherwise counter B increases; counter C increases when x is even. What does the display part print for A, B, C?",
     "o": [
      [
       "5, 1, 3",
       "A counts only positive values; the total of A and B must be 5, and here it is 6."
      ],
      [
       "4, 1, 2",
       "The even values are 4, -2 and 10, which are three; -2 was forgotten here."
      ],
      [
       "4, 0, 3",
       "The value -2 is not greater than 0, so counter B is executed once."
      ],
      [
       "4, 1, 3",
       "Correct. Positive: 4, 7, 9, 10. Not positive: -2. Even: 4, -2, 10."
      ]
     ],
     "a": 3
    },
    {
     "q": "For a real-time system, validation may consume up to",
     "o": [
      [
       "one tenth of the development costs",
       "This is far too small; validation is the most expensive stage of development."
      ],
      [
       "one third of the development costs",
       "One third is the figure for the other classes of system, not for real-time systems."
      ],
      [
       "half of the development costs",
       "Correct. Up to half for real-time systems, about one third for other classes."
      ],
      [
       "all of the development costs",
       "Some cost always goes to requirements, design and coding, so it cannot be all."
      ]
     ],
     "a": 2
    },
    {
     "q": "Testing is the process of locating where errors occurred in the program and correcting the code.",
     "o": [
      [
       "True",
       "This is the definition of debugging; testing only establishes that errors exist."
      ],
      [
       "False",
       "Correct. The sentence defines debugging. Testing is establishing the existence of program errors."
      ]
     ],
     "a": 1
    },
    {
     "q": "The process is confirmed that software meets its specification",
     "o": [
      [
       "Verification",
       "Correct. Verification checks the software against its specification: is it built correctly? In the older design chapter the check that the design is \"correct\" is \"sometimes called verification\" (L7), and the V-model figure puts Verification on the specification side (L12)."
      ],
      [
       "Validation",
       "Validation checks against what the customer needs, not against the written specification."
      ],
      [
       "Design",
       "Design turns the requirements into a structure; it does not confirm anything."
      ],
      [
       "Requirements",
       "Requirements are what we write before building; they are not a checking process."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The process is confirmed that software meets the customer's Requirement",
     "o": [
      [
       "Validation",
       "Correct. Validation shows that the software meets what the customer wants: \"it should be demonstrated that the design meets the requirements in full\" (L7), and software validation \"checks that it is what the customer requires\" (L1)."
      ],
      [
       "Verification",
       "Verification compares the software with its written specification, not with the needs of the customer."
      ],
      [
       "Design",
       "Design is a building phase that produces the structure of the software; it confirms nothing."
      ],
      [
       "Requirements",
       "Requirements are the thing we compare with, not the process of comparing."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The goal of a software tester is to find",
     "o": [
      [
       "Bugs",
       "Finding bugs is only half of the goal: a bug that is reported and then forgotten still reaches the user."
      ],
      [
       "Fix Bugs",
       "Fixing the code is debugging, the job of the programmer, not of the tester."
      ],
      [
       "Bugs and make sure they get fixed",
       "Correct. The goal of a software tester is to find bugs, find them as early as possible, and make sure they get fixed ‡. The older slides agree that testing establishes the existence of errors and debugging corrects them (L12)."
      ],
      [
       "Write code",
       "Writing the code is the job of the developer, in the implementation phase."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which type of software testing refers to testing the running software",
     "o": [
      [
       "Requirement testing",
       "Checking the requirements is done on a document, before there is any program to run."
      ],
      [
       "Dynamic testing",
       "Correct. Dynamic testing means running the program and watching what it does ‡. The older slides also call the tools that count executed statements \"dynamic analyzers\" (L12)."
      ],
      [
       "Analysis testing",
       "Analysis testing is not a type named in the course; analysing code is done by reading it, without running it."
      ],
      [
       "Static testing",
       "Static testing examines the software without running it, for example reviews and inspections ‡."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "What is the main data are used to test spreadsheet",
     "o": [
      [
       "Tables",
       "A spreadsheet shows its cells as a table, but a table with no equations tests only the layout, not the calculation."
      ],
      [
       "Equations",
       "Correct. Test data must match what the program works on. A spreadsheet exists to calculate, so it is tested with numbers and equations and by comparing the results. Drawing fits Paint, words fit a word processor, tables fit a database. The slides do not cover this example and no official key exists; some may defend \"tables\", so this is our choice ‡."
      ],
      [
       "Drawing",
       "Drawing is the main data for testing a program such as Paint, which is Question 3(d) of the same paper."
      ],
      [
       "Words",
       "Words are the main data for testing a word processor or a text editor."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Testing involves exercising the program using data similar to the non-real data the program is designed to execute.",
     "o": [
      [
       "True",
       "True is wrong because test data must look like the real data, otherwise the test says nothing about real use."
      ],
      [
       "False",
       "Correct. False. The slide says \"using data similar to the REAL data the program is designed to execute\" (L12)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Spring term"
    },
    {
     "q": "A module is made up of a number of functions, which may cooperate with each other.",
     "o": [
      [
       "True",
       "Correct. True. It is the first line of \"Module testing\" on the slide (L12)."
      ],
      [
       "False",
       "False is wrong because this is the slide sentence. It is functions at the same level that should not depend on each other when each is tested alone."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term"
    },
    {
     "q": "Acceptance testing is the process of testing the system with real data.",
     "o": [
      [
       "True",
       "Correct. True. It is the slide definition; this test also shows errors in the system requirement definition (L12)."
      ],
      [
       "False",
       "False is wrong because real data is what separates acceptance testing from the earlier stages."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Spring term"
    },
    {
     "q": "Software Debugging is known as ______________",
     "o": [
      [
       "identifying the task to be computerized",
       "Identifying the task belongs to the requirements phase, before any code exists."
      ],
      [
       "creating program code",
       "Creating the code is implementation; debugging comes after there is code with errors."
      ],
      [
       "creating the algorithm",
       "Creating the algorithm is part of detailed design."
      ],
      [
       "finding and correcting errors in the program code",
       "Correct. The slide says: \"Debugging is the process of locating where these errors occurred in the program and correcting the code which is incorrect\" (L12)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 First term"
    },
    {
     "q": "A module should be tested as a stand-alone entity, without the presence of other system modules.",
     "o": [
      [
       "True",
       "Correct. True. It is the second line of \"Module testing\" on the slide (L12)."
      ],
      [
       "False",
       "False is wrong because the interfaces between modules are tested in the next stage, sub-system testing."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term"
    },
    {
     "q": "The part of the validation process which is normally carried out during implementation and also, in a different from, when implementation is complete",
     "o": [
      [
       "Program testing",
       "Correct. The slide says: \"Program testing is that part of the validation process which is normally carried out during implementation and also, in a different form, when implementation is complete\" (L12). (The word \"from\" is a typing error for \"form\".)"
      ],
      [
       "Program design",
       "Design comes before implementation, and it is what we validate, not a part of validation."
      ],
      [
       "Program portability",
       "Portability is a quality of the program: it can move to another machine."
      ],
      [
       "Program analyses",
       "The slide sentence is about testing; it says that other techniques, such as inspection, are not widely used."
      ]
     ],
     "a": 0,
     "src": "Exam 2021/22"
    }
   ]
  },
  {
   "n": 13,
   "title": "Software Quality Assurance and Reviews",
   "notes": [
    {
     "h": "Software Quality Assurance (SQA): an umbrella activity with seven jobs (older slides)",
     "pts": [
      "<b>Software Quality Assurance (SQA)</b> is an <b>umbrella activity</b> that is applied <b>throughout the software engineering process</b>. It is not one phase at the end.",
      "SQA encompasses the <b>seven jobs</b> of the table. This list is the essay \"Describe / Explain SQA (5 marks)\" of three of the older papers: write the definition, then the seven jobs in order.",
      "<b>Memory help ‡:</b> methods, reviews, testing, change (documents), standards, measurement, records.",
      "<b>Document standardization ‡ (Exam 2024/25, true or false):</b> \"the definition of objects in the database that leads directly to a standard approach for the creation of software documentation\". The sentence is in no slide we have; we answer <b>true ‡</b>, because once the documents of a project are defined as objects in the project database they are all produced in one standard way."
     ],
     "table": [
      [
       "No.",
       "The seven jobs of SQA"
      ],
      [
       "1",
       "Analysis, design, coding and testing methods and tools"
      ],
      [
       "2",
       "Formal technical reviews that are applied during each software engineering step"
      ],
      [
       "3",
       "Multi-tier testing strategy"
      ],
      [
       "4",
       "Control of software documentation and the changes made to it"
      ],
      [
       "5",
       "Procedure to assure compliance with software development standards"
      ],
      [
       "6",
       "Measurement"
      ],
      [
       "7",
       "Record keeping"
      ]
     ],
     "fig": [
      "se-13-umbrella"
     ],
     "figAt": {
      "se-13-umbrella": 1
     },
     "figH": {
      "se-13-umbrella": "The umbrella and its seven jobs"
     }
    },
    {
     "h": "What is quality? The definition and its three points",
     "pts": [
      "Even the most jaded software developers will agree that high quality is an important goal. Many definitions of software quality have been proposed.",
      "<b>Definition used in the slides:</b> \"<b>Conformance</b> to explicitly stated <b>functional and performance requirements</b>, explicitly documented <b>development standards</b>, and <b>implicit characteristics</b> that are expected of all professionally developed software.\"",
      "<b>Point 1:</b> software <b>requirements</b> are the <b>foundation from which quality is measured</b>.",
      "<b>Point 2:</b> specified <b>standards</b> define a set of <b>development criteria</b> that guide the manner in which software is engineered.",
      "<b>Point 3:</b> there is a set of <b>implicit requirements</b> that often goes <b>unmentioned</b>. Example ‡: nobody writes \"the program must be easy to maintain\", but everybody expects it.",
      "<b>Two more definitions (longer Lect 3 file):</b> (1) British Standards Institution: \"quality is the <b>totality of features and characteristics</b> of a product or service which bear on its ability to <b>satisfy a given need</b>\". (2) Quality software is software that <b>does what it is supposed to do</b>.",
      "The <b>lack of quality</b> is easier to define: it is <b>customer dissatisfaction</b>. The usual measure is <b>defect reports</b>."
     ]
    },
    {
     "h": "Quality factors 1: operational characteristics (older slides)",
     "pts": [
      "The factors that affect software quality are in <b>two broad groups</b>: factors that can be <b>directly</b> measured, and factors that can be measured only <b>indirectly</b>.",
      "The eleven factors are then listed under three headings: <b>operational characteristics</b> (using the product, 5 factors), <b>product revision</b> (changing it, 3) and <b>product transition</b> (moving it to a new environment, 3).",
      "<b>Exam trap:</b> integrity is about <b>unauthorized</b> persons. The paper wrote \"authorized\" and the statement became false.",
      "<b>Correctness and reliability differ:</b> correctness compares the program with its specification; reliability asks whether it keeps performing its function with the required precision."
     ],
     "table": [
      [
       "Factor",
       "Definition"
      ],
      [
       "Correctness",
       "The extent to which a program satisfies its specification and fulfills the customer's mission activity"
      ],
      [
       "Reliability",
       "The extent to which a program can be expected to perform its intended function with required precision"
      ],
      [
       "Efficiency",
       "The amount of computing resources and code required by a program to perform its function"
      ],
      [
       "Integrity",
       "The extent to which access to software or data by unauthorized persons can be controlled"
      ],
      [
       "Usability",
       "The effort required to learn, operate, prepare input, and interpret output of a program"
      ]
     ]
    },
    {
     "h": "Quality factors 2: product revision and product transition",
     "pts": [
      "<b>Maintainability or flexibility?</b> Maintainability: find and <b>fix an error</b>. Flexibility: <b>modify</b> a program that already works.",
      "<b>Portability, reusability or interoperability?</b> Portability: <b>move</b> the same program to another environment. Reusability: use it in <b>other applications</b>. Interoperability: <b>couple</b> two systems.",
      "The slide prints \"reassured in other applications\" and \"packing\"; <b>reused</b> and <b>packaging</b> are meant ‡.",
      "<b>Examples ‡:</b> a program compiled on Linux after being written on Windows: portability. A date-picker class used in three projects: reusability. The exam system sending marks to the student affairs system: interoperability."
     ],
     "table": [
      [
       "Group",
       "Factor",
       "Definition"
      ],
      [
       "Revision",
       "Maintainability",
       "The effort required to locate and fix an error in a program"
      ],
      [
       "Revision",
       "Flexibility",
       "The effort required to modify an operational program"
      ],
      [
       "Revision",
       "Testability",
       "The effort required to test a program to ensure that it performs its intended function"
      ],
      [
       "Transition",
       "Portability",
       "The effort required to transfer the program from one hardware and/or software system environment to another"
      ],
      [
       "Transition",
       "Reusability",
       "The extent to which a program can be reused in other applications, related to the packaging and scope of the functions that the program performs"
      ],
      [
       "Transition",
       "Interoperability",
       "The effort required to couple one system to another"
      ]
     ],
     "fig": [
      "se-13-factors"
     ],
     "figAt": {
      "se-13-factors": 1
     },
     "figH": {
      "se-13-factors": "Eleven factors in three groups"
     }
    },
    {
     "h": "Measuring a quality factor: F = c1 m1 + c2 m2 + ...",
     "pts": [
      "It is difficult, and in some cases impossible, to develop <b>direct measures</b> of the above quality factors (the slide prints \"in the same time impossible\" ‡). Therefore a set of <b>metrics</b> is defined and used to develop expressions for each of the factors with the relationship above.",
      "<b>Symbols:</b> F is a software quality factor, the c values are <b>regression coefficients</b> (the weights), the m values are the <b>metrics</b> that affect the factor (the slide prints \"effect\" ‡).",
      "Many of the metrics of <b>McCall</b> can only be measured <b>subjectively</b>. The metrics may be in the form of a <b>checklist</b> that is used to <b>\"grade\"</b> specific attributes of the software.",
      "The <b>weight</b> given to each metric depends on <b>local products and concerns</b>.",
      "<b>Worked example (our numbers) ‡:</b> maintainability from simplicity (grade 8, weight 0.3), modularity (grade 6, weight 0.5) and self-documentation (grade 4, weight 0.2): F = 0.3 × 8 + 0.5 × 6 + 0.2 × 4 = 2.4 + 3 + 0.8 = <b>6.2</b>."
     ],
     "formula": [
      "F = c1 × m1 + c2 × m2 + c3 × m3 + ... + cn × mn",
      "F      = a software quality factor",
      "c1..cn = regression coefficients",
      "m1..mn = metrics that affect the quality factor"
     ],
     "fig": [
      "se-13-metric"
     ],
     "figAt": {
      "se-13-metric": 4
     },
     "figH": {
      "se-13-metric": "Change the grades and watch F"
     }
    },
    {
     "h": "The list of metrics, part 1 (Auditability to Generality)",
     "pts": [
      "The slides list <b>21 metrics</b>, in nearly alphabetical order; 11 are here and 10 in the next section. The first is printed \"Audibility\" and \"standers\"; <b>auditability</b> and <b>standards</b> are meant ‡.",
      "<b>Look-alikes:</b> communication commonality is about standard <b>protocols</b>; data commonality is about standard <b>data structures and types</b>; consistency is about uniform <b>design and documentation</b>.",
      "<b>Conciseness</b> is short code; <b>completeness</b> is nothing missing; <b>accuracy</b> is precise results."
     ],
     "table": [
      [
       "Metric",
       "Definition"
      ],
      [
       "Auditability",
       "The ease with which conformance to standards can be checked"
      ],
      [
       "Accuracy",
       "The precision of computation and control"
      ],
      [
       "Communication commonality",
       "The degree to which standard protocols and bandwidths are used"
      ],
      [
       "Completeness",
       "The degree to which full implementation of the required functions has been achieved"
      ],
      [
       "Conciseness",
       "The compactness of the program in terms of lines of code"
      ],
      [
       "Consistency",
       "The use of uniform design and documentation techniques throughout the software development project"
      ],
      [
       "Data commonality",
       "The use of standard data structures and types throughout the program"
      ],
      [
       "Error tolerance",
       "The damage that occurs when the program encounters an error"
      ],
      [
       "Execution efficiency",
       "The run-time performance of a program"
      ],
      [
       "Expandability",
       "The degree to which architectural, data, or procedural design can be extended"
      ],
      [
       "Generality",
       "The breadth of potential application of program components"
      ]
     ]
    },
    {
     "h": "The list of metrics, part 2 (Hardware independence to Training)",
     "pts": [
      "<b>Factor or metric?</b> Integrity is a quality <b>factor</b>; security is a <b>metric</b> that helps to measure it. Usability is a factor; operability and training are metrics.",
      "The slides say that the relationship between the factors and the metrics is \"shown in fig. 17\", but the figure is <b>not in the file</b>. Some links of McCall's model ‡: correctness from completeness, consistency, traceability; integrity from auditability, instrumentation, security; usability from operability, training; portability from generality, hardware independence, modularity, self-documentation, software system independence.",
      "<b>Two kinds of independence:</b> hardware independence is about the machine; software system independence is about the operating system and nonstandard language features."
     ],
     "table": [
      [
       "Metric",
       "Definition"
      ],
      [
       "Hardware independence",
       "The degree to which the software is decoupled from the hardware on which it operates"
      ],
      [
       "Instrumentation",
       "The degree to which the program monitors its own operation and identifies errors that do occur"
      ],
      [
       "Modularity",
       "The functional independence of program components"
      ],
      [
       "Operability",
       "The ease of operation of a program"
      ],
      [
       "Security",
       "The availability of mechanisms that control or protect programs and data"
      ],
      [
       "Self-documentation",
       "The degree to which the source code provides meaningful documentation"
      ],
      [
       "Simplicity",
       "The degree to which a program can be understood without difficulty"
      ],
      [
       "Software system independence",
       "The degree to which the program is independent of nonstandard programming language features, operating system characteristics, and other environmental constraints"
      ],
      [
       "Traceability",
       "The ability to trace a design representation or actual program component back to requirements"
      ],
      [
       "Training",
       "The degree to which the software assists in enabling new users to apply the system"
      ]
     ],
     "fig": [
      "se-13-links"
     ],
     "figAt": {
      "se-13-links": 1
     },
     "figH": {
      "se-13-links": "Which metrics feed which factor?"
     }
    },
    {
     "h": "SQA activities 1: the SQA group, technical methods, reviews and testing",
     "pts": [
      "The <b>SQA group</b> serves as the <b>customer's in-house representative</b>: the people who perform SQA must look at the software from the <b>customer's point of view</b>.",
      "<b>Questions the group asks:</b> (1) Does the software adequately meet the <b>quality factors</b>? (2) Has software development been conducted according to <b>pre-established standards</b>? (3) Have <b>technical disciplines</b> properly performed their roles as part of the SQA activity?",
      "<b>Quality is designed into a system; it is not imposed after the fact.</b> For this reason SQA begins with the <b>technical methods and tools</b> that help the analyst to achieve a high-quality specification and the designer to develop a high-quality design.",
      "Once a specification (or prototype) and a design have been created, each must be <b>assessed for quality</b>. The <b>central activity</b> that accomplishes quality assessment is the <b>formal technical review</b>.",
      "<b>Formal technical review (FTR):</b> a <b>stylized meeting</b> conducted by <b>technical staff</b> with the <b>sole purpose of uncovering quality problems</b>. In many situations reviews have been found to be <b>as effective as testing</b> in uncovering defects in software.",
      "<b>Software testing</b> combines a <b>multi-step strategy</b> with a series of <b>test case design methods</b> that help ensure effective error detection.",
      "Many developers use testing as a <b>quality assurance safety net</b>: they assume that thorough testing will uncover most errors, so other SQA activities are less needed. Unfortunately testing, even when performed well, is <b>not as effective as we might like for all classes of errors</b>."
     ]
    },
    {
     "h": "SQA activities 2: standards, change control, measurement, records",
     "pts": [
      "<b>Standards:</b> the degree to which formal standards and procedures are applied <b>varies from company to company</b>. In many cases they are <b>dictated by customers or regulatory mandate</b>; in other situations they are <b>self-imposed</b>.",
      "If <b>formal (written) standards</b> do exist, an SQA activity must be established to ensure that they are being <b>followed</b>.",
      "An assessment of <b>compliance</b> may be conducted by software developers as part of a <b>formal technical review</b> (the slide prints \"formula\" ‡) or, where <b>independent verification</b> is required, the SQA group may conduct its own <b>audit</b>.",
      "<b>Change:</b> a <b>major threat to software quality</b> comes from a seemingly benign source: <b>changes</b>. Every change has the potential for introducing error or creating <b>side effects</b> that propagate errors.",
      "<b>Change control process</b> (part of <b>software configuration management</b>) contributes directly to quality by (1) <b>formalizing requests</b> for change, (2) <b>evaluating the nature</b> of change, and (3) <b>controlling the impact</b> of change. It is applied during development <b>and later during maintenance</b>.",
      "<b>Measurement</b> is integral to any engineering discipline. An important objective of SQA is to <b>track software quality</b> and assess the impact of <b>methodological and procedural changes</b> on improved quality. To do this, <b>software metrics</b> (technical and management-oriented measures) must be collected.",
      "<b>Record keeping and recording</b> provide procedures for the <b>collection and dissemination of SQA information</b>. The results of reviews, audits, change control, testing and other SQA activities become part of the <b>historical record</b> of the project and go to the development staff on a <b>need-to-know basis</b>.",
      "<b>Example of the slides:</b> the results of each formal technical review for a procedural design are recorded and can be placed in a <b>\"folder\"</b> that contains all technical and SQA information about a module."
     ],
     "fig": [
      "se-13-change"
     ],
     "figAt": {
      "se-13-change": 4
     },
     "figH": {
      "se-13-change": "One small change, with and without control"
     }
    },
    {
     "h": "Software reviews: the filter",
     "pts": [
      "<b>Software reviews</b> are a <b>\"filter\"</b> for the software engineering process. They are applied at <b>various points</b> during software development and serve to <b>uncover defects that can then be removed</b>.",
      "Reviews serve to <b>\"purify\"</b> the software engineering activities that we have called <b>analysis, design, and coding</b>.",
      "A review, any review, is a way of using the <b>diversity of a group of people</b> to do three things (next points).",
      "<b>Purpose 1:</b> point out <b>needed improvements</b> in the product of a single person or team.",
      "<b>Purpose 2:</b> <b>confirm those parts</b> of a product in which improvement is either <b>not desired or not needed</b>.",
      "<b>Purpose 3:</b> achieve technical work of <b>more uniform, or at least more predictable, quality</b> than can be achieved without reviews, in order to make technical work <b>more manageable</b>.",
      "<b>Why a filter saves money ‡:</b> a defect found in the design is corrected on paper; the same defect found after coding needs new code and new tests."
     ],
     "fig": [
      "se-13-filter"
     ],
     "figAt": {
      "se-13-filter": 1
     },
     "figH": {
      "se-13-filter": "Reviews are filters for defects"
     }
    },
    {
     "h": "Formal inspections and technical reviews (longer Lect 3 file)",
     "pts": [
      "<b>A formal inspection</b> is a <b>formal, scheduled activity</b> where a <b>designer presents</b> material about a design and a selected <b>group of peers evaluates</b> the technical aspects of the design.",
      "The details can <b>vary widely</b>; the eight aspects in the table are usually accepted as what makes it different from other reviews.",
      "<b>Notice:</b> the product must be <b>completed</b>, not half done; the <b>producer attends and takes part</b>; the minimum is <b>three people</b>; the main purpose is <b>finding defects</b>, not judging the person ‡."
     ],
     "table": [
      [
       "No.",
       "What distinguishes a formal inspection from other reviews"
      ],
      [
       "1",
       "Knowledgeable peers are used"
      ],
      [
       "2",
       "The producer is an active participant"
      ],
      [
       "3",
       "An explicit, completed product is inspected"
      ],
      [
       "4",
       "The primary purpose is to find defects"
      ],
      [
       "5",
       "It is used routinely in software development"
      ],
      [
       "6",
       "Specific roles are assigned"
      ],
      [
       "7",
       "It uses the specific steps of formal inspections"
      ],
      [
       "8",
       "At least three people are involved"
      ]
     ]
    },
    {
     "h": "Checklists: C++ code and software designs (longer Lect 3 file)",
     "pts": [
      "<b>A checklist</b> is a list of items that should be checked during the review. Sometimes the items are expressed as <b>questions to be answered</b>.",
      "<b>Value:</b> it <b>focuses the attention of the reviewer on potential problems</b>. Every fault that is found should be analyzed to see if it <b>warrants a checklist item</b>.",
      "<b>Story in the slides:</b> a long debugging process was caused by a <b>semicolon directly after the condition of an if statement in C</b>, so every C checklist now has this item.",
      "<b>Example ‡:</b> <code>if (x &gt; 5); y = 1;</code> always sets y to 1, because the semicolon ends the if. <code>if (x = 5)</code> assigns 5 and is always true. Item 5 is the only C++ question whose good answer is <b>no</b>."
     ],
     "table": [
      [
       "No.",
       "Checklist for reviewing C++ code",
       "Checklist for reviewing software designs"
      ],
      [
       "1",
       "Are all pointers initialized in the constructor?",
       "Are all significant functions shown in the design?"
      ],
      [
       "2",
       "Are all variables declared?",
       "Are all significant attributes specified in the design?"
      ],
      [
       "3",
       "Does every \"{\" have a matching \"}\"?",
       "Are all names related to purpose and type, and are they unambiguous?"
      ],
      [
       "4",
       "Does every equality comparison have a double \"=\"?",
       "Are all relationships between classes specified?"
      ],
      [
       "5",
       "Are any while or if conditions closed with a \";\"?",
       "Do all functions have the data necessary for the function to execute?"
      ],
      [
       "6",
       "Does every class declaration end with a \";\"?",
       "(five questions only)"
      ]
     ],
     "fig": [
      "se-13-checklist"
     ],
     "figAt": {
      "se-13-checklist": 3
     },
     "figH": {
      "se-13-checklist": "The checklist reads a C++ program"
     }
    },
    {
     "h": "Software reliability R(n) and F(n) (longer Lect 3 file)",
     "pts": [
      "<b>Reliability</b> is the probability of <b>not failing in a specified length of time</b>. It is denoted by <b>R(n)</b>, where n is the number of time units. If the time unit is days, then R(1) is the probability of not failing in 1 day.",
      "The probability of <b>failing</b> in a specified length of time is 1 minus the reliability for that length of time: <b>F(n) = 1 - R(n)</b>.",
      "<b>Worked example of the slides:</b> a system has had <b>10 errors in 200 test cases</b>; assume that the tests are representative of the operational situation. F(1) = 10 / 200 = <b>0.05</b>, so R(1) = 1 - 0.05 = <b>0.95</b>.",
      "<b>Slide error ‡:</b> the slide prints 10/200 = 0.5. The correct value is 0.05, and only 0.05 gives the printed answer R(1) = 0.95.",
      "<b>Second example (our numbers) ‡:</b> 6 errors in 150 test cases: F(1) = 6 / 150 = 0.04 and R(1) = 0.96."
     ],
     "formula": [
      "R(n) = probability of NOT failing in n time units",
      "F(n) = 1 - R(n) = probability of failing in n time units",
      "F(1) = errors / test cases",
      "R(1) = 1 - F(1)"
     ],
     "fig": [
      "se-13-tests"
     ],
     "figAt": {
      "se-13-tests": 2
     },
     "figH": {
      "se-13-tests": "10 errors in 200 test cases"
     }
    },
    {
     "h": "Error rates, and not failing for several days (longer Lect 3 file)",
     "pts": [
      "If an error happens every 2 days, the <b>instantaneous error rate</b> is <b>0.5 errors per day</b>. The error rate is the <b>inverse of the time between errors</b> (inter-error time).",
      "The error rate can be used as an <b>estimate of the probability of failure F(1)</b>.",
      "Unless we know some <b>trend</b>, the best estimate of the short-term future behavior is the <b>current behavior</b>. So if we find 20 errors on one day, our best estimate for the next day is 20 errors.",
      "<b>Example of the slides:</b> an error happens every 2 days. What is the probability that the system will not fail in 1, 2, 3 and 4 days? F(1) = 0.5, so R(1) = 1 - 0.5 = 0.5.",
      "The slide <b>stops at \"R(2) = ...\"</b>. We finish it ‡: to survive n days the system must survive each day, so (taking the days as independent and alike) multiply: <b>0.5, 0.25, 0.125, 0.0625</b> (table above).",
      "<b>Common mistake:</b> for \"not failing in 2 days\" some add 0.5 + 0.5 = 1. A probability of success cannot grow with more days; it gets <b>smaller</b>."
     ],
     "table": [
      [
       "Days n",
       "R(n) = 0.5^n",
       "Result",
       "F(n) = 1 - R(n)"
      ],
      [
       "1",
       "0.5",
       "0.5",
       "0.5"
      ],
      [
       "2",
       "0.5 × 0.5",
       "0.25",
       "0.75"
      ],
      [
       "3",
       "0.5 × 0.5 × 0.5",
       "0.125",
       "0.875"
      ],
      [
       "4",
       "0.5 × 0.5 × 0.5 × 0.5",
       "0.0625",
       "0.9375"
      ]
     ],
     "formula": [
      "error rate = 1 / (time between errors)",
      "F(1) is estimated by the error rate",
      "R(n) = R(1)^n   (every day has the same F(1)) ‡"
     ],
     "fig": [
      "se-13-days"
     ],
     "figAt": {
      "se-13-days": 4
     },
     "figH": {
      "se-13-days": "Surviving day after day"
     }
    }
   ],
   "cards": [
    [
     "Software Quality Assurance (SQA)",
     "An umbrella activity that is applied throughout the software engineering process."
    ],
    [
     "The seven jobs of SQA",
     "1. Analysis, design, coding and testing methods and tools. 2. Formal technical reviews. 3. Multi-tier testing strategy. 4. Control of documentation and its changes. 5. Procedure to assure compliance with standards. 6. Measurement. 7. Record keeping."
    ],
    [
     "Software quality (definition)",
     "Conformance to explicitly stated functional and performance requirements, explicitly documented development standards, and implicit characteristics expected of all professionally developed software."
    ],
    [
     "Three points of the quality definition",
     "1. Requirements are the foundation from which quality is measured. 2. Specified standards define development criteria. 3. A set of implicit requirements often goes unmentioned."
    ],
    [
     "Lack of quality and its usual measure",
     "Customer dissatisfaction. The usual measure is defect reports."
    ],
    [
     "Operational characteristics (5)",
     "Correctness, reliability, efficiency, integrity, usability."
    ],
    [
     "Product revision characteristics (3)",
     "Maintainability (locate and fix an error), flexibility (modify an operational program), testability (test a program)."
    ],
    [
     "Product transition characteristics (3)",
     "Portability (move to another environment), reusability (use in other applications), interoperability (couple one system to another)."
    ],
    [
     "Integrity",
     "The extent to which access to software or data by unauthorized persons can be controlled."
    ],
    [
     "Quality factor formula",
     "F = c1 × m1 + c2 × m2 + ... + cn × mn. F: quality factor; c: regression coefficients; m: metrics that affect the factor."
    ],
    [
     "Auditability / traceability",
     "Auditability: the ease with which conformance to standards can be checked. Traceability: the ability to trace a design or program component back to requirements."
    ],
    [
     "Role of the SQA group",
     "The customer's in-house representative: it looks at the software from the customer's point of view."
    ],
    [
     "Formal technical review (FTR)",
     "A stylized meeting conducted by technical staff with the sole purpose of uncovering quality problems. It is the central activity of quality assessment."
    ],
    [
     "Change control contributes to quality by",
     "Formalizing requests for change, evaluating the nature of change, and controlling the impact of change."
    ],
    [
     "Software reviews",
     "A \"filter\" for the software engineering process, applied at various points to uncover defects that can then be removed. They \"purify\" analysis, design and coding."
    ],
    [
     "Three purposes of a review",
     "1. Point out needed improvements. 2. Confirm the parts where improvement is not desired or not needed. 3. Achieve more uniform or more predictable quality, so work is more manageable."
    ],
    [
     "Formal inspection",
     "A formal, scheduled activity where a designer presents material about a design and a selected group of peers evaluates its technical aspects. At least three people."
    ],
    [
     "Checklist",
     "A list of items that should be checked during a review, sometimes expressed as questions. It focuses the reviewer on potential problems."
    ],
    [
     "R(n) and F(n)",
     "R(n): probability of not failing in n time units. F(n) = 1 - R(n): probability of failing."
    ],
    [
     "Error rate",
     "The inverse of the time between errors. An error every 2 days gives 0.5 errors per day, used as an estimate of F(1)."
    ]
   ],
   "qa": [
    [
     "Explain Software Quality Assurance (SQA).",
     "Software Quality Assurance (SQA) is an umbrella activity that is applied throughout the software engineering process. It encompasses seven jobs:\n1. Analysis, design, coding and testing methods and tools.\n2. Formal technical reviews that are applied during each software engineering step.\n3. Multi-tier testing strategy.\n4. Control of software documentation and the changes made to it.\n5. Procedure to assure compliance with software development standards.\n6. Measurement.\n7. Record keeping.\nQuality means conformance to explicitly stated functional and performance requirements, explicitly documented development standards, and implicit characteristics that are expected of all professionally developed software.",
     "Revision sheet"
    ],
    [
     "Define software quality and state the three points that the definition emphasizes.",
     "Quality is conformance to explicitly stated functional and performance requirements, explicitly documented development standards, and implicit characteristics that are expected of all professionally developed software.\n1. Software requirements are the foundation from which quality is measured.\n2. Specified standards define a set of development criteria that guide the manner in which software is engineered.\n3. There is a set of implicit requirements that often goes unmentioned."
    ],
    [
     "List the software quality factors in their three groups, with the meaning of each.",
     "Operational characteristics:\nCorrectness: the program satisfies its specification and fulfills the customer's mission activity.\nReliability: it performs its intended function with required precision.\nEfficiency: the computing resources and code required.\nIntegrity: access by unauthorized persons can be controlled.\nUsability: the effort to learn, operate, prepare input and interpret output.\nProduct revision:\nMaintainability: the effort to locate and fix an error.\nFlexibility: the effort to modify an operational program.\nTestability: the effort to test the program.\nProduct transition:\nPortability: the effort to transfer it to another hardware or software environment.\nReusability: the extent to which it can be used in other applications.\nInteroperability: the effort to couple one system to another."
    ],
    [
     "How is a software quality factor measured? Give the formula and explain its symbols.",
     "Direct measures of the factors are difficult and in some cases impossible, so each factor is computed from metrics:\nF = c1 × m1 + c2 × m2 + ... + cn × mn\nF is a software quality factor, c1..cn are regression coefficients and m1..mn are the metrics that affect the factor.\nMany of McCall's metrics can only be measured subjectively, for example with a checklist used to grade specific attributes. The weight of each metric depends on local products and concerns."
    ],
    [
     "What is a formal technical review? Why is testing alone not enough for quality?",
     "A formal technical review (FTR) is a stylized meeting conducted by technical staff with the sole purpose of uncovering quality problems. It is the central activity that accomplishes quality assessment, and in many situations it is as effective as testing in uncovering defects.\nMany developers use testing as a safety net. But testing, even when performed well, is not as effective as we might like for all classes of errors. Quality is designed into a system, not imposed after the fact."
    ],
    [
     "Why is change a threat to quality, and how does change control help?",
     "Every change to software has the potential for introducing error or creating side effects that propagate errors. The change control process, part of software configuration management, contributes directly to quality by formalizing requests for change, evaluating the nature of change, and controlling the impact of change. It is applied during development and later during maintenance."
    ],
    [
     "What are software reviews and what are their three purposes?",
     "Software reviews are a filter for the software engineering process: they are applied at various points during development to uncover defects that can then be removed. They purify analysis, design and coding.\nA review uses the diversity of a group of people to:\n1. point out needed improvements in the product of a single person or team;\n2. confirm those parts of a product in which improvement is either not desired or not needed;\n3. achieve technical work of more uniform, or at least more predictable, quality, in order to make technical work more manageable."
    ],
    [
     "A software system has had 10 errors in 200 test cases. Calculate its reliability.",
     "Assume that the tests are representative of the operational situation.\nF(1) = 10 / 200 = 0.05\nR(1) = 1 - F(1) = 1 - 0.05 = 0.95\nThe slide prints 0.5 for the division; 0.05 is correct ‡.",
     "Lecture example"
    ],
    [
     "If an error happens every 2 days, what is the probability that the system will not fail in 1, 2, 3, and 4 days?",
     "Error rate = 1 / 2 = 0.5 errors per day, so F(1) = 0.5 and R(1) = 0.5.\nThe system must survive each day, so R(n) = R(1)^n ‡:\nR(1) = 0.5\nR(2) = 0.25\nR(3) = 0.125\nR(4) = 0.0625\n(The slide leaves R(2) and the rest empty.)",
     "Lecture example"
    ]
   ],
   "quiz": [
    {
     "q": "A software system has had 10 errors in 200 test cases. Its reliability R(1) is",
     "o": [
      [
       "0.05",
       "This is F(1) = 10 / 200, the probability of failing; reliability is 1 minus it."
      ],
      [
       "0.5",
       "This is the wrong division printed on the slide; 10 / 200 is 0.05, not 0.5."
      ],
      [
       "0.95",
       "Correct. F(1) = 10 / 200 = 0.05 and R(1) = 1 - 0.05 = 0.95."
      ],
      [
       "0.9",
       "This would need F(1) = 0.1, that is 20 errors in 200 test cases."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "An error happens every 2 days. The probability that the system will not fail in 3 days is ‡",
     "o": [
      [
       "0.125",
       "Correct. R(1) = 0.5 and the system must survive three days: 0.5 × 0.5 × 0.5 = 0.125."
      ],
      [
       "0.875",
       "This is F(3) = 1 - 0.125, the probability that it fails within the three days."
      ],
      [
       "0.25",
       "This is R(2), for two days only; one more factor of 0.5 is needed."
      ],
      [
       "1.5",
       "This adds 0.5 three times; a probability can never be more than 1."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Which of these is one of the seven jobs of SQA?",
     "o": [
      [
       "Drawing the Gantt chart",
       "Scheduling with a Gantt chart belongs to project management, not to the seven jobs."
      ],
      [
       "Record keeping",
       "Correct. It is the seventh job: collecting and distributing SQA information."
      ],
      [
       "Estimating the effort with COCOMO",
       "Effort estimation belongs to project planning; the SQA job is measurement of quality."
      ],
      [
       "Writing the user interface",
       "This is ordinary design and coding work; SQA supports it with methods and tools."
      ]
     ],
     "a": 1
    },
    {
     "q": "SQA is called an umbrella activity because it",
     "o": [
      [
       "is done after the software is delivered",
       "Quality is not imposed after the fact; SQA starts with the first technical methods."
      ],
      [
       "protects the software from unauthorized users",
       "That is integrity, one of the quality factors, not the meaning of umbrella."
      ],
      [
       "replaces the testing phase",
       "SQA includes a multi-tier testing strategy; it does not replace testing."
      ],
      [
       "is applied throughout the software engineering process",
       "Correct. It covers all the steps of the process, from specification to maintenance."
      ]
     ],
     "a": 3
    },
    {
     "q": "A company must be able to move its program from Windows servers to Linux servers. Which factor matters most?",
     "o": [
      [
       "Portability",
       "Correct. It is the effort to transfer the program from one hardware or software environment to another."
      ],
      [
       "Interoperability",
       "Interoperability is coupling one system to another; here no second system is connected."
      ],
      [
       "Flexibility",
       "Flexibility is the effort to modify an operational program, for example to add a report."
      ],
      [
       "Reusability",
       "Reusability is using parts of the program in other applications, not moving the whole program."
      ]
     ],
     "a": 0
    },
    {
     "q": "The effort required to locate and fix an error in a program is",
     "o": [
      [
       "Testability",
       "Testability is the effort to test that the program performs its function, before any fixing."
      ],
      [
       "Flexibility",
       "Flexibility is the effort to modify an operational program, not to repair an error."
      ],
      [
       "Maintainability",
       "Correct. This is the slide definition of maintainability."
      ],
      [
       "Reliability",
       "Reliability is how far the program performs its function with the required precision."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which group contains only operational characteristics?",
     "o": [
      [
       "Portability, reusability, interoperability",
       "These three are the product transition characteristics."
      ],
      [
       "Correctness, efficiency, usability",
       "Correct. The operational group is correctness, reliability, efficiency, integrity and usability."
      ],
      [
       "Maintainability, flexibility, testability",
       "These three are the product revision characteristics."
      ],
      [
       "Correctness, maintainability, portability",
       "This mixes the groups: one operational, one revision and one transition characteristic."
      ]
     ],
     "a": 1
    },
    {
     "q": "In F = c1 m1 + c2 m2 + ... + cn mn, the letters c1 to cn are",
     "o": [
      [
       "the metrics that affect the quality factor",
       "The metrics are the m values; each one is multiplied by its c."
      ],
      [
       "the costs of the program modules",
       "The formula has no costs in it; it computes a quality factor."
      ],
      [
       "the numbers of reported errors",
       "Error counts could feed a metric, but they are not the coefficients."
      ],
      [
       "the regression coefficients",
       "Correct. They are the weights given to the metrics."
      ]
     ],
     "a": 3
    },
    {
     "q": "A quality factor uses two metrics: simplicity graded 5 with coefficient 0.4, and modularity graded 9 with coefficient 0.6. F equals",
     "o": [
      [
       "14",
       "This adds the grades 5 + 9 and ignores the coefficients."
      ],
      [
       "7",
       "This is the plain average of 5 and 9; the weights are not equal."
      ],
      [
       "7.4",
       "Correct. 0.4 × 5 + 0.6 × 9 = 2 + 5.4 = 7.4."
      ],
      [
       "6.6",
       "This swaps the coefficients: 0.6 × 5 + 0.4 × 9 = 6.6."
      ]
     ],
     "a": 2
    },
    {
     "q": "The SQA group acts as the in-house representative of the",
     "o": [
      [
       "customer",
       "Correct. The people who perform SQA must look at the software from the customer's point of view."
      ],
      [
       "programming team",
       "The programmers build the product; the SQA group checks it from the other side."
      ],
      [
       "project manager",
       "The manager controls plan and cost; the slide names the customer."
      ],
      [
       "hardware supplier",
       "The supplier of the hardware has no role in the quality activities of the slides."
      ]
     ],
     "a": 0
    },
    {
     "q": "The sole purpose of a formal technical review is to",
     "o": [
      [
       "correct the code during the meeting",
       "The review uncovers problems; the correction is made later by the producer ‡."
      ],
      [
       "evaluate the salary of the programmer",
       "A review examines the product, not the person who made it."
      ],
      [
       "show the finished system to the customer",
       "It is a meeting of technical staff, not a demonstration for the customer."
      ],
      [
       "uncover quality problems",
       "Correct. The FTR is a stylized meeting conducted by technical staff with this sole purpose."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which is NOT a contribution of the change control process to quality?",
     "o": [
      [
       "Formalizing requests for change",
       "This is the first contribution named in the slides."
      ],
      [
       "Forbidding all changes after coding",
       "Correct. Changes are controlled, not forbidden, and the process continues during maintenance."
      ],
      [
       "Evaluating the nature of change",
       "This is the second contribution named in the slides."
      ],
      [
       "Controlling the impact of change",
       "This is the third contribution named in the slides."
      ]
     ],
     "a": 1
    },
    {
     "q": "What is the minimum number of people involved in a formal inspection?",
     "o": [
      [
       "One",
       "One person reading alone is not a review by a group of peers."
      ],
      [
       "Two",
       "Two people is still below the minimum given in the list."
      ],
      [
       "Three",
       "Correct. At least three people are involved in the inspection."
      ],
      [
       "Ten",
       "No such number is in the list; it says at least three."
      ]
     ],
     "a": 2
    },
    {
     "q": "A formal inspection of a design can begin when the design is half finished.",
     "o": [
      [
       "True",
       "The list says that an explicit, completed product is inspected."
      ],
      [
       "False",
       "Correct. An explicit, completed product is inspected, so the design must be finished first."
      ]
     ],
     "a": 1
    },
    {
     "q": "Testing, when performed well, is fully effective for all classes of errors, so other SQA activities are not needed.",
     "o": [
      [
       "True",
       "This is the safety net assumption that the slides criticize."
      ],
      [
       "False",
       "Correct. Even when performed well, testing is not as effective as we might like for all classes of errors."
      ]
     ],
     "a": 1
    },
    {
     "q": "Quality requirements that nobody writes but everybody expects are called",
     "o": [
      [
       "implicit requirements",
       "Correct. The third point of the definition: a set of implicit requirements that often goes unmentioned."
      ],
      [
       "regression coefficients",
       "These are the weights in the formula of a quality factor."
      ],
      [
       "development standards",
       "Standards are explicitly documented, so they are written down."
      ],
      [
       "performance requirements",
       "Performance requirements are explicitly stated in the definition of quality."
      ]
     ],
     "a": 0
    },
    {
     "q": "Document standardization is the definition of objects in the database that leads directly to a standard approach for the creation of software documentation.",
     "o": [
      [
       "True",
       "Correct. True ‡. When the objects of the project database are defined, all documents are made from them in one standard way. The sentence is a known textbook statement about project databases; it is not in any slide we have, so check it with the doctors."
      ],
      [
       "False",
       "False has no support: nothing in the course contradicts the sentence, and no key word looks changed ‡."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Integrity is the extent to which access to software or data by authorized persons can be controlled.",
     "o": [
      [
       "True",
       "True is wrong because integrity protects the software from people who have no right to use it."
      ],
      [
       "False",
       "Correct. False. The slide says \"by UNAUTHORIZED persons\" (L13, Operational Characteristics)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2025/2026",
   "meta": "2nd term · 2 hours · 60 marks · CS 315 · Dr. Arabi Keshk, Dr. Mahmoud Gadallah",
   "note": "Typed from two photos, all of it readable. No official answer key. The answers are ours, checked on the slides; the slides of the second half of that term (COCOMO, testing) are not in our files, so those answers use the doctors' exercise sheet and certain facts marked ‡. Questions 14 and 20 can be argued; the reason is written there. Where an option names letters (\"A or B\") we added what the letters stand for. The marks of the parts inside Questions 2 and 3 are not printed.",
   "sections": [
    {
     "title": "Question 1 · Select the correct answer",
     "marks": "20 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Software Engineering is Essential for managing the challenge of",
       "o": [
        "Small Software",
        "Static nature",
        "All Answers",
        "Scalability"
       ],
       "a": 3,
       "why": "The slide \"Why Software Engineering is Essential\" lists large software, scalability, cost, dynamic nature and quality management (L1). Only scalability is on that list.",
       "ow": [
        "The slide says the opposite: LARGE software projects demand a scientific process; small programs might not need these principles.",
        "The slide says \"Dynamic Nature\": software constantly evolves with its users. Static nature is the reverse of it.",
        "It cannot be all answers, because small software and static nature are both the opposite of what the slide lists.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Good Software is satisfying criteria such as",
       "o": [
        "Usability",
        "Reusability",
        "Maintainability",
        "All Answers"
       ],
       "a": 3,
       "why": "Good software is judged on three aspects (L1, Characteristics of Good Software): operational (usability), transitional (reusability) and maintenance (maintainability). Each option comes from one aspect, so all are right.",
       "ow": [
        "Usability is right but it is only one of the operational criteria; the other two options are criteria too.",
        "Reusability is right but it is only one of the transitional criteria; the other two options are criteria too.",
        "Maintainability is right but it is only one of the maintenance criteria; the other two options are criteria too.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A descriptive and diagrammatic representation of the software building called",
       "o": [
        "All Answers",
        "DFD",
        "UML",
        "SDLC"
       ],
       "a": 3,
       "why": "The slide says: \"A software life cycle model, or process model, is a descriptive and diagrammatic representation of the software life cycle\" (L2). That is the SDLC.",
       "ow": [
        "Only one option matches the definition: DFD and UML draw the system itself, not the steps of building it.",
        "A DFD is a graphical representation of data flow in an information system (L6), not of the building process.",
        "UML is a graphical language for the artifacts of a system (L9). It does not describe the phases of development.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The classical model is a sequential approach to software development is called",
       "o": [
        "Spiral",
        "DevOps",
        "Agile",
        "Waterfall"
       ],
       "a": 3,
       "why": "The slide says: \"The classical waterfall model is a sequential approach to software development\" (L2).",
       "ow": [
        "Spiral goes round in loops, and each loop has four quadrants with a risk step. It is not one straight sequence.",
        "DevOps is a culture of collaboration between the development and operations teams (L4), a continuous cycle.",
        "Agile works in rapid incremental cycles with small releases, not in one sequence of phases.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The most important feature of the Waterfall Model is",
       "o": [
        "Feedback",
        "Risk Management",
        "Testing",
        "Linearity"
       ],
       "a": 3,
       "why": "The slide \"Which SDLC Model is Best\" says: \"The Waterfall model is linear and sequential, making it suitable for well-defined projects\" (L2).",
       "ow": [
        "Feedback is the control mechanism of Agile. The classical waterfall has no feedback paths; the iterative one adds them.",
        "Risk management belongs to the Spiral model, whose second quadrant is risk assessment and reduction.",
        "Testing through the whole life cycle is the idea of the V-model; in waterfall testing is just one late phase.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The most important feature of the Agile Model is",
       "o": [
        "Feedback",
        "Risk Management",
        "Testing",
        "Linearity"
       ],
       "a": 0,
       "why": "The slide says: \"The control mechanism used in Agile is the feedback from people\" (L2, Agile Model).",
       "ow": [
        null,
        "Risk management is the feature of the Spiral model, not of Agile.",
        "Agile does test each release, but the slide names feedback as its control mechanism; testing all along is the V-model.",
        "Linearity is the feature of Waterfall. Agile is iterative and adaptive."
       ]
      },
      {
       "type": "mcq",
       "q": "The most important feature of the Spiral Model is",
       "o": [
        "Risk Management",
        "Feedback",
        "Testing",
        "Linearity"
       ],
       "a": 0,
       "why": "The Spiral model has a whole quadrant for \"Risk Assessment and Reduction\", and the slide says it allows \"for risk management and flexibility\" (L2).",
       "ow": [
        null,
        "Feedback from people is the control mechanism of Agile. Spiral reviews with the customer, but risk is what makes it special.",
        "Testing all through the life cycle is the V-model.",
        "Linearity is Waterfall. The Spiral model moves in loops."
       ]
      },
      {
       "type": "mcq",
       "q": "The most important feature of the V Model is",
       "o": [
        "Testing",
        "Risk Management",
        "Feedback",
        "Linearity"
       ],
       "a": 0,
       "why": "The slide says the V-model \"incorporates testing into the entire development life cycle\", so testing starts at the beginning of the project (L2).",
       "ow": [
        null,
        "Risk management is the feature of the Spiral model.",
        "Feedback from people is the feature of Agile.",
        "Linearity is the feature of Waterfall. The V-model pairs every development phase with a test level."
       ]
      },
      {
       "type": "mcq",
       "q": "The process is confirmed that software meets its specification",
       "o": [
        "Verification",
        "Validation",
        "Design",
        "Requirements"
       ],
       "a": 0,
       "why": "Verification checks the software against its specification: is it built correctly? In the older design chapter the check that the design is \"correct\" is \"sometimes called verification\" (L7), and the V-model figure puts Verification on the specification side (L12).",
       "ow": [
        null,
        "Validation checks against what the customer needs, not against the written specification.",
        "Design turns the requirements into a structure; it does not confirm anything.",
        "Requirements are what we write before building; they are not a checking process."
       ]
      },
      {
       "type": "mcq",
       "q": "The process is confirmed that software meets the customer's Requirement",
       "o": [
        "Validation",
        "Verification",
        "Design",
        "Requirements"
       ],
       "a": 0,
       "why": "Validation shows that the software meets what the customer wants: \"it should be demonstrated that the design meets the requirements in full\" (L7), and software validation \"checks that it is what the customer requires\" (L1).",
       "ow": [
        null,
        "Verification compares the software with its written specification, not with the needs of the customer.",
        "Design is a building phase that produces the structure of the software; it confirms nothing.",
        "Requirements are the thing we compare with, not the process of comparing."
       ]
      },
      {
       "type": "mcq",
       "q": "The goal of a software tester is to find",
       "o": [
        "Bugs",
        "Fix Bugs",
        "Bugs and make sure they get fixed",
        "Write code"
       ],
       "a": 2,
       "why": "The goal of a software tester is to find bugs, find them as early as possible, and make sure they get fixed ‡. The older slides agree that testing establishes the existence of errors and debugging corrects them (L12).",
       "ow": [
        "Finding bugs is only half of the goal: a bug that is reported and then forgotten still reaches the user.",
        "Fixing the code is debugging, the job of the programmer, not of the tester.",
        null,
        "Writing the code is the job of the developer, in the implementation phase."
       ]
      },
      {
       "type": "mcq",
       "q": "Which technique measure the degree of inter-dependability among modules of a program",
       "o": [
        "Modularization",
        "Cohesion",
        "Coupling",
        "A and B (modularization and cohesion)"
       ],
       "a": 2,
       "why": "The slide says: \"Coupling is a measure that defines the level of inter-dependability among modules of a program\" (L6). The lower the coupling, the better the program.",
       "ow": [
        "Modularization divides the system into independent modules; it is not a measure.",
        "Cohesion measures INTRA-dependability, inside the elements of one module.",
        null,
        "Neither of the two fits: modularization is not a measure and cohesion looks inside one module."
       ]
      },
      {
       "type": "mcq",
       "q": "Which technique measure the degree of intra-dependability within elements of a module",
       "o": [
        "Modularization",
        "Coupling",
        "Cohesion",
        "All Answers"
       ],
       "a": 2,
       "why": "The slide says: \"Cohesion is a measure that defines the degree of intra-dependability within elements of a module\" (L6). The greater the cohesion, the better the design.",
       "ow": [
        "Modularization is the technique of dividing the system into modules; it does not measure dependability.",
        "Coupling measures INTER-dependability, between different modules.",
        null,
        "Only cohesion looks inside one module, so it cannot be all answers."
       ]
      },
      {
       "type": "mcq",
       "q": "Which SDLC would you follow for developing a new text editor",
       "o": [
        "Iterative waterfall",
        "Spiral",
        "A or B (iterative waterfall or spiral)",
        "Prototype"
       ],
       "a": 0,
       "why": "A text editor is a small, well-understood product with stable requirements, and the slides give waterfall to \"well-defined projects with stable requirements\" (L2). The iterative version adds the feedback paths a real project needs. The slides do not name a text editor and no official key exists, so this is our choice.",
       "ow": [
        null,
        "Spiral is for \"large, complex projects\" with risks to manage. A text editor is neither large nor risky.",
        "Only one of the two fits: the spiral half brings risk work that a small known product does not need.",
        "Prototyping is for incomplete requirements or unclear solutions, such as a user interface. What a text editor does is well known."
       ]
      },
      {
       "type": "mcq",
       "q": "Which SDLC would you follow for developing GUI",
       "o": [
        "Iterative waterfall",
        "Spiral",
        "Prototype",
        "A or B (iterative waterfall or spiral)"
       ],
       "a": 2,
       "why": "The slide says a prototype \"helps understand customer needs, visualize user interfaces, and resolve technical issues\" (L2). A GUI is exactly the part the user must see before it is final.",
       "ow": [
        "Iterative waterfall wants the requirements settled first, but users decide about a GUI only after they see it.",
        "Spiral is chosen for large projects with high risk, not for one interface.",
        null,
        "Neither of them is the model that the slide connects with user interfaces."
       ]
      },
      {
       "type": "mcq",
       "q": "Which type of software testing refers to testing the running software",
       "o": [
        "Requirement testing",
        "Dynamic testing",
        "Analysis testing",
        "Static testing"
       ],
       "a": 1,
       "why": "Dynamic testing means running the program and watching what it does ‡. The older slides also call the tools that count executed statements \"dynamic analyzers\" (L12).",
       "ow": [
        "Checking the requirements is done on a document, before there is any program to run.",
        null,
        "Analysis testing is not a type named in the course; analysing code is done by reading it, without running it.",
        "Static testing examines the software without running it, for example reviews and inspections ‡."
       ]
      },
      {
       "type": "mcq",
       "q": "An example of Application software according to COCOMO model is",
       "o": [
        "Moodle",
        "All answers",
        "Employee pay roll system",
        "Student grade system"
       ],
       "a": 1,
       "why": "COCOMO sorts software into application, utility and system programs ‡ (L11). Moodle, a payroll system and a student grade system all serve end users with a job to do, so all three are application programs (organic).",
       "ow": [
        "Moodle is a right example, but the payroll and grade systems are applications too.",
        null,
        "The payroll system is a right example, but Moodle and the grade system are applications too.",
        "The grade system is a right example, but Moodle and the payroll system are applications too."
       ]
      },
      {
       "type": "mcq",
       "q": "An example of Utility software according to COCOMO model is",
       "o": [
        "Operating System",
        "Text Editor",
        "Employee pay roll system",
        "All answers"
       ],
       "a": 1,
       "why": "Utility programs are the tools that help people work with the computer and write programs, such as editors, compilers and linkers ‡. They match the semi-detached class (L11).",
       "ow": [
        "An operating system is a system program: it controls the hardware, the embedded class of COCOMO ‡.",
        null,
        "A payroll system is an application program: it processes data for end users, the organic class ‡.",
        "The three belong to three different classes: system, utility and application."
       ]
      },
      {
       "type": "mcq",
       "q": "Assume the embedded software has 1 KLOC, then the PM effort is equal to",
       "o": [
        "2.4",
        "3.6",
        "3",
        "A or B or C20"
       ],
       "a": 1,
       "why": "Embedded: <code>E = 3.6 × (KLOC)^1.20 = 3.6 × 1^1.20 = 3.6 PM</code> (L11, COCOMO). With 1 KLOC the power is 1, so the effort equals the constant a.",
       "ow": [
        "2.4 is the constant of the organic model, not of the embedded one.",
        null,
        "3 is the constant of the semi-detached model, not of the embedded one.",
        "The effort has one value for one model. (The paper prints \"C20\" by a typing error.)"
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main data are used to test spreadsheet",
       "o": [
        "Tables",
        "Equations",
        "Drawing",
        "Words"
       ],
       "a": 1,
       "why": "Test data must match what the program works on. A spreadsheet exists to calculate, so it is tested with numbers and equations and by comparing the results. Drawing fits Paint, words fit a word processor, tables fit a database. The slides do not cover this example and no official key exists; some may defend \"tables\", so this is our choice ‡.",
       "ow": [
        "A spreadsheet shows its cells as a table, but a table with no equations tests only the layout, not the calculation.",
        null,
        "Drawing is the main data for testing a program such as Paint, which is Question 3(d) of the same paper.",
        "Words are the main data for testing a word processor or a text editor."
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
       "q": "<b>(a)</b> Describe with drawing the DevOps model?",
       "ans": "<b>Definition.</b> DevOps is a culture which promotes collaboration between the Development and Operations teams to deploy code to production faster in an automated and repeatable way. The word is a combination of \"development\" and \"operations\" (L4, What is DevOps?).<br><br><b>Drawing: the DevOps lifecycle</b> (an infinity loop: the left ring is development, the right ring is operations, and the cycle never stops)<pre>    CODE   PLAN  RELEASE  DEPLOY\n   ┌────←───┐      ┌───→────┐\n   │         \\    /         │\n BUILD         \\/        OPERATE\n   │           /\\           │\n   │         /    \\         │\n   └────→───┘      └───←────┘\n     TEST            MONITOR</pre><b>The eight stages</b> (in brackets: the tools drawn on the slide; the slide gives only the names, the explanations are standard ‡)<br>1. <b>Plan</b>: decide the features and tasks of the next release (no tool drawn).<br>2. <b>Code</b>: write the code and keep its versions (Git, Jira, Confluence).<br>3. <b>Build</b>: turn the code into a runnable product (Maven, sbt).<br>4. <b>Test</b>: run automatic tests (Selenium, JUnit).<br>5. <b>Release</b>: approve and prepare the version to go out (Jenkins, Codeship).<br>6. <b>Deploy</b>: put the version into production (Docker, AWS, DC/OS).<br>7. <b>Operate</b>: configure and run the servers (Chef, Ansible, Kubernetes).<br>8. <b>Monitor</b>: watch the running system (Nagios, Splunk, Datadog); its feedback goes back to Plan.<br><br><b>Features</b> (from the table DevOps vs Agile): agility in both development and operations; processes such as CI, CD and CT; timeliness and quality have equal priority; smaller release cycles with immediate feedback; feedback from self (monitoring tools); needs automation."
      },
      {
       "type": "written",
       "q": "<b>(b)</b> From your studying for many SDLC models, which one is Best and Why?",
       "ans": "<b>There is no single best model for every project.</b> The choice depends on the project requirements, the team expertise and the project characteristics (L2, Which SDLC Model is Best and Why?).<br><br>1. <b>Waterfall</b>: linear and sequential. Best for well-defined projects with stable requirements. Weak point: it lacks flexibility for changes during development.<br>2. <b>Agile</b>: iterative and adaptive; it promotes collaboration and responds to changing requirements. Best for dynamic projects where continuous feedback is crucial.<br>3. <b>Spiral</b>: combines waterfall and iterative development, with risk management and flexibility. Best for large, complex projects.<br>4. <b>Prototyping</b>: best when the requirements are incomplete or the user interface is not clear.<br>5. <b>V-model</b>: best when testing must start with the project and quality checks matter in every phase.<br><br><b>Conclusion.</b> Agile is favored for its adaptability: small releases, each tested, and feedback from people. If the requirements are stable, Waterfall or Spiral may be more appropriate. So we assess the project needs and the team capabilities, then choose."
      },
      {
       "type": "written",
       "q": "<b>(c)</b> Tic-tac-toe is a computer game in which a human player and the computer make alternative moves on a 3×3 square. The player who first places three consecutive marks along a straight line on the square (i.e. along a row, column, or diagonal) wins the game. As soon as either the human player or the computer wins, a message congratulating the winner should be displayed. Draw Context diagram and level 1 of DFD for this game?",
       "ans": "<b>Context diagram (level 0 DFD).</b> The whole system is one bubble with number 0, and the only external entity is the human player (L6, Example 2).<pre>              move\n┌────────┐ ─────────→ ╭─────────────╮\n│ Human  │            │ Tic-Tac-Toe │\n│ Player │            │  Software 0 │\n└────────┘ ←───────── ╰─────────────╯\n             display</pre><b>Level 1 DFD.</b> Four processes around one data store, <b>board</b>.<pre>move → (validate-move 0.2) ─┐\n                            ↓\n(play-move 0.3) ───→ ══ board ══\n                      │        │\n                      ↓        ↓\n             (display-    (check-\n              board 0.1)   winner 0.4)\n                  ↓            ↓\n                 game        result</pre><b>What each process does</b><br>1. <b>validate-move 0.2</b>: takes the move of the human player, checks it and writes it on the board.<br>2. <b>play-move 0.3</b>: makes the move of the computer and writes it on the board.<br>3. <b>display-board 0.1</b>: reads the board and shows the game.<br>4. <b>check-winner 0.4</b>: reads the board and gives the result.<br><br><b>Balanced:</b> the input is <code>move</code> at both levels, and the outputs <code>game</code> and <code>result</code> together make <code>display</code>. In the drawing use circles for processes, a rectangle for the entity and two parallel lines for the data store."
      },
      {
       "type": "written",
       "q": "<b>(d)</b> Write the data dictionary of above DFD? (the Tic-Tac-Toe game)",
       "ans": "<b>Data dictionary</b>: it lists all data items of the DFD: all data flows and the contents of all data stores (L6).<pre>move    : integer  /* number between 1 and 9 */\ndisplay : game + result\ngame    : board\nboard   : {integer}9\nresult  : [\"computer won\", \"human won\",\n           \"draw\"]</pre><b>Meaning of the symbols</b><br><code>+</code> composition of two data items<br><code>[ , , ]</code> selection: any one of the items<br><code>{ }9</code> repetition: nine integers, one for each square<br><code>/* */</code> comment<br><br>(The slide leaves out the comma between \"human won\" and \"draw\"; it is needed.)"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>(a)</b> Assume you are the project manager of a software project requiring the following activities. <b>(b)</b> Draw the Activity network and Gantt chart for the next project, and show the critical path?<pre>Task                  ES    EF\nSpecification          0    15\nDesign database       15    60\nDesign GUI part       15    45\nCode database         60   165\nCode GUI part         45    90\nIntegrate and test   165   285\nWrite user manual     15    75</pre>",
       "ans": "This is the MIS problem of the slides (L10).<br><br><b>Step 1. Durations</b> = EF − ES: Specification 15, Design database 45, Design GUI 30, Code database 105, Code GUI 45, Integrate and test 120, Write user manual 60.<br><br><b>Step 2. Activity network</b><pre>            ┌→ Design DB 45 → Code DB 105 ┐\nSpec 15 ────┼→ Design GUI 30 → Code GUI 45┤\n            │                   ↓\n            │       Integrate and test 120\n            │                   ↓\n            └→ User manual 60 → Finish 0</pre>Integrate and test starts at 165 because it waits for both coding tasks: max(165, 90) = 165.<br><br><b>Step 3. Paths from start to finish</b><br>Spec, Design DB, Code DB, Integrate: 15 + 45 + 105 + 120 = <b>285</b><br>Spec, Design GUI, Code GUI, Integrate: 15 + 30 + 45 + 120 = 210<br>Spec, User manual: 15 + 60 = 75<br><br><b>Critical path: Specification → Design database → Code database → Integrate and test</b>, the longest path. The minimum time to complete the project is 285 days (the slide chart is drawn with calendar dates, so the unit is days).<br><br><b>Step 4. Slack</b> (LS − ES); the critical tasks have slack 0<pre>Task            Dur   ES   EF   LS   LF Slack\nSpecification    15    0   15    0   15     0\nDesign DB        45   15   60   15   60     0\nDesign GUI       30   15   45   90  120    75\nCode DB         105   60  165   60  165     0\nCode GUI         45   45   90  120  165    75\nIntegrate+test  120  165  285  165  285     0\nUser manual      60   15   75  225  285   210</pre><b>Step 5. Gantt chart</b> (one block = 15 days)<pre>Specification  |█\nDesign DB      |·███\nDesign GUI     |·██\nCode DB        |····███████\nCode GUI       |···███\nIntegrate+test |···········████████\nUser manual    |·████\n               0   60     165     285</pre>"
      },
      {
       "type": "written",
       "q": "<b>(c)</b> Calculate COCOMO effort, TDEV, average staffing, and productivity for an application project that is estimated to be 39,800 lines of code.",
       "ans": "An application project is the <b>organic</b> class ‡, so a = 2.4, b = 1.05, d = 0.38 (L11). Size = 39,800 / 1000 = 39.8 KLOC.<br><br><b>Effort</b><br><code>E = 2.4 × (39.8)^1.05 = 2.4 × 47.85 = 114.84 PM</code><br><br><b>Development time</b><br><code>TDEV = 2.5 × (114.84)^0.38 = 2.5 × 6.065 = 15.16 months</code><br><br><b>Average staffing</b><br><code>E / TDEV = 114.84 / 15.16 = 7.57</code>, about 8 persons<br><br><b>Productivity</b><br><code>LOC / E = 39800 / 114.84 = 346.6 LOC/PM</code>, about 347 lines per person-month."
      },
      {
       "type": "written",
       "q": "<b>(d)</b> Create a set of test cases of the Paint in next figure? <i>(The figure is the old Windows Paint window, titled \"untitled - Paint\": menus File, Edit, View, Image, Colors, Help; a tool box with 16 tools (free-form select, select, eraser, fill, pick color, magnifier, pencil, brush, airbrush, text, line, curve, rectangle, polygon, ellipse, rounded rectangle); a white drawing area with the pencil pointer; a color palette; a status bar showing the position 194,165.)</i>",
       "ans": "A test case has an input, the function that is exercised and the expected output (L12, The design of test cases). The main data for testing Paint is drawing. A good set, with valid and invalid inputs:<br><br>1. <b>Open</b>: start Paint. Expected: an empty white page titled \"untitled - Paint\", with the pencil selected.<br>2. <b>Pencil</b>: choose the pencil and drag. Expected: a thin free line follows the mouse in the chosen color.<br>3. <b>Brush and airbrush</b>: drag each. Expected: a thick stroke, then a spray of dots.<br>4. <b>Line and curve</b>: drag from one point to another. Expected: a straight line between the two points; the curve bends when it is dragged again.<br>5. <b>Rectangle, ellipse, polygon, rounded rectangle</b>: drag each. Expected: the right shape with the right size.<br>6. <b>Color palette</b>: click red, then draw. Expected: the drawing is red.<br>7. <b>Fill</b>: click inside a closed shape. Expected: only the inside is filled. Click inside an open shape. Expected: the color runs out to the rest of the page.<br>8. <b>Eraser</b>: drag over a drawing. Expected: the background color appears.<br>9. <b>Text</b>: write \"Test 123\". Expected: the text appears at the chosen place.<br>10. <b>Select</b>: select a part and move it. Expected: only this part moves.<br>11. <b>Magnifier</b>: click it on the drawing. Expected: the view is larger and the picture itself is unchanged.<br>12. <b>Undo</b>: draw, then Edit, Undo. Expected: the last drawing disappears.<br>13. <b>Status bar</b>: move the mouse. Expected: the position (such as 194,165) changes with it.<br>14. <b>Edge of the page</b> (boundary): start inside and drag outside. Expected: drawing stops at the edge and the program does not crash.<br>15. <b>Save and open</b>: save the picture, close, open it again. Expected: the same picture.<br>16. <b>Invalid file</b>: open a text file as a picture. Expected: an error message, no crash.<br>17. <b>Close without saving</b>. Expected: a message asks if you want to save the changes.<br><br>Any clear set in this form is acceptable. The slides have no Paint example, so the list is ours ‡."
      },
      {
       "type": "written",
       "q": "<b>(e)</b> Assume the program accepts 5 inputs, and each input is 3-digit integer greater &gt;= than 100. Find the partition inputs and values for each input to test this program?",
       "ans": "This is <b>equivalence partitioning</b> ‡: divide the inputs into groups that the program should treat in the same way, then take test values from each group and at its boundaries. There are two things to partition.<br><br><b>1. The number of inputs</b> (must be 5)<pre>Partition        Status   Test value\nless than 5      invalid  4 inputs\nexactly 5        valid    5 inputs\nmore than 5      invalid  6 inputs</pre><b>2. The value of each input</b> (3 digits and &gt;= 100, so from 100 to 999)<pre>Partition        Status   Test values\nless than 100    invalid  99 (and 50)\n100 to 999       valid    100, 500, 999\nmore than 999    invalid  1000 (and 5000)</pre>The boundary values 99, 100, 999 and 1000 matter most, because errors gather at the edges.<br><br><b>Example test cases</b><br>1. 100, 250, 500, 750, 999: accepted.<br>2. 100, 250, 500, 750 (four inputs): rejected.<br>3. 100, 250, 500, 750, 999, 300 (six inputs): rejected.<br>4. 99, 250, 500, 750, 999: rejected, 99 has two digits.<br>5. 100, 250, 500, 750, 1000: rejected, 1000 has four digits.<br>Extra invalid values: a letter or a fraction, because the input must be an integer."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2024/2025",
   "meta": "2nd term · 2 hours · 60 marks · CS 315 · Dr. Nora Niazy, Dr. Mohamed Awad",
   "note": "Typed from one photo (one page), all of it readable. No official answer key. The answers are ours, checked on the slides; the doctors' own revision sheets contain most of these questions with answers, and where they do the item says so. True or false 10 is not in any slide we have.",
   "sections": [
    {
     "title": "Question 1 · True or false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "A non-functional system requirement is some restriction or constraint placed on the system service.",
       "a": 0,
       "why": "True. It is the definition on the slide word for word; examples are response time, storage limits and the representation of data (L5, Non-functional Requirement Definition).",
       "ow": [
        null,
        "False is wrong because the sentence is the definition itself. The services are the functional part; the constraints on them are the non-functional part."
       ]
      },
      {
       "type": "tf",
       "q": "The software specification is made up of abstract definitions of S/W components, user services.",
       "a": 1,
       "why": "False. The slide says it is made up of abstract definitions of S/W components, NOT user services (L5). User services are in the requirement definition.",
       "ow": [
        "True is wrong because the paper dropped the word \"not\". The specification is written for the designer, the requirement definition for the user.",
        null
       ],
       "key": "The doctors' revision sheet says: false (not user)."
      },
      {
       "type": "tf",
       "q": "Software project management is the second layer of the software engineering process.",
       "a": 1,
       "why": "False. \"Software project management is the first layer of the software engineering process\" (L11): it covers the whole development from beginning to end.",
       "ow": [
        "True is wrong because the slide says first, not second. It starts before the technical work and ends when the software is retired.",
        null
       ],
       "key": "The doctors' revision sheet says: false (first)."
      },
      {
       "type": "tf",
       "q": "The software design should implement all parts of the specification and each part of the design should be correct.",
       "a": 0,
       "why": "True. It is point 2 of the four aspects of achieving reliable software (L3).",
       "ow": [
        null,
        "False is wrong because this is the slide sentence. A design that skips a part of the specification cannot give reliable software."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "Data-flow diagram (DFD) document describes how data input is transformed to be output, with one stage in the diagram representing distinct transformation.",
       "a": 1,
       "why": "False. The slide says \"with EACH stage in the diagram representing distinct transformation\" (L7). One word was changed.",
       "ow": [
        "True is wrong because every bubble in the diagram is a transformation, not only one stage of it.",
        null
       ],
       "key": "The doctors' revision sheet says: false (each)."
      },
      {
       "type": "tf",
       "q": "Requirements phase involves the definition of the problem to be solved and the specification of the constraints that the resulting product must satisfy.",
       "a": 0,
       "why": "True. It is the slide definition of the requirements activity (L3, Requirements).",
       "ow": [
        null,
        "False is wrong because nothing was changed in the sentence. The false version in the revision sheet says \"don't satisfy\"."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "Function-oriented software metrics are direct measures of software and the process by which it is developed.",
       "a": 1,
       "why": "False. Function-oriented metrics are INDIRECT measures; size-oriented metrics (lines of code) are the direct ones (L11).",
       "ow": [
        "True is wrong because this is the definition of size-oriented metrics. Function points measure functionality, which is not counted directly.",
        null
       ],
       "key": "The doctors' revision sheet says: false (indirect)."
      },
      {
       "type": "tf",
       "q": "A detailed design phase then produces the internal module designs from which final implementation proceeds.",
       "a": 0,
       "why": "True. The slide says exactly \"the internal module designs\" (L3, Design).",
       "ow": [
        null,
        "False is wrong because the word is internal, as in the slide. Other papers change it to external to make it false."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "Interface specification involves specifying input and output constraints, which define the function of the S/W component.",
       "a": 0,
       "why": "True. It is the slide definition; it is also called input/output or pre/post-condition specification (L5, Interface Specifications).",
       "ow": [
        null,
        "False is wrong because both input and output constraints are named, as in the slide."
       ],
       "key": "The doctors' revision sheet marks the same sentence as the right choice of an MCQ."
      },
      {
       "type": "tf",
       "q": "Document standardization is the definition of objects in the database that leads directly to a standard approach for the creation of software documentation.",
       "a": 0,
       "why": "True ‡. When the objects of the project database are defined, all documents are made from them in one standard way. The sentence is a known textbook statement about project databases; it is not in any slide we have, so check it with the doctors.",
       "ow": [
        null,
        "False has no support: nothing in the course contradicts the sentence, and no key word looks changed ‡."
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
       "q": "<b>A)</b> Explain testing Process stages. <i>(5 marks)</i>",
       "ans": "Testing must proceed in stages, each a logical continuation of the previous one, because a large system cannot be tested as a single unit (L12). The stages:<br><br><b>1. Function testing (unit testing)</b><br>The functions making up a module are tested to ensure that they operate correctly. Each function should have a single, clearly defined specification and should not depend on other functions at the same level.<br><b>2. Module testing</b><br>A module is made up of a number of functions, which may cooperate with each other. A module should be tested as a stand-alone entity, without the presence of other system modules.<br><b>3. Sub-system testing</b><br>Modules are put together to form sub-systems. This test concentrates on the module interfaces, under the assumption that the modules themselves are correct.<br><b>4. System testing (integration testing)</b><br>Sub-systems are integrated to make up the entire system. It validates that the overall system provides the functions specified in the requirements, and that its dynamic characteristics match those in the requirements definition.<br><b>5. Acceptance testing</b><br>The system is tested with real data. It demonstrates errors in the system requirement definition, and may show that the system does not exhibit the expected performance and functionality.<br><br><b>Order:</b><pre>Function → Module → Sub-system\n         → System → Acceptance</pre>Function and module testing are done by the programming team; the later stages need a formally specified procedure in the project plan."
      },
      {
       "type": "written",
       "q": "<b>B)</b> Specify Programming Methodology. <i>(5 marks)</i>",
       "ans": "<b>Top-down development</b><br>It requires that the program structure be hierarchical. Implementation starts at the highest level, and the lowest level in the system hierarchy is implemented using basic programming language facilities (L8).<br><b>Bottom-up development</b><br>It is the converse: implementation starts with the lower levels, and the system is built up until, finally, the highest design level is implemented. The programmer creates basic building blocks and uses them to build more complex blocks.<br><br><b>Comparison</b><br>1. Top-down may be the superior methodology: it creates programs that are more readable and more reliable.<br>2. Bottom-up tends to result in local optimizations at the expense of system quality, because the programmer never views the system as an entity, only as a collection of parts.<br>3. For small hierarchical programs, top-down gives the most elegant, modifiable and reliable programs.<br>4. For large systems neither strict approach is appropriate. Factor out the components that provide services to other components, leaving a structure that is approximately hierarchical. Implement it top-down, with the service components implemented in advance or in parallel.<br><br>In future, development will involve more component reuse, so the emphasis will be on connecting components."
      },
      {
       "type": "written",
       "q": "<b>C)</b> Describe a successful software project. <i>(5 marks)</i>",
       "ans": "To conduct a successful software project we must understand seven things (L11):<br><br>1. the <b>scope</b> of work to be done<br>2. the <b>risks</b> to be incurred<br>3. the <b>resources</b> to be required<br>4. the <b>tasks</b> to be accomplished<br>5. the <b>milestones</b> to be tracked<br>6. the <b>effort (cost)</b> to be expended<br>7. the <b>schedule</b> to be followed<br><br><b>Software project management</b> provides that understanding. It is the first layer of the software engineering process, because it overlays the entire development from beginning to end: it begins before technical work starts, continues as the software evolves from concept to reality, and culminates only when the software is retired."
      },
      {
       "type": "written",
       "q": "<b>D)</b> Draw a payroll system DFD. <i>(5 marks)</i>",
       "ans": "A data flow diagram shows how the input data is transformed to output; rounded boxes are the processes, rectangles are the data stores and files, and arrows are labelled with the data (L7, Payroll system DFD).<br><br><b>Input side</b><pre>[Employee records] → (Read employee record)\n   ─ decoded employee record ─┐\n                              ↓\n                (Validate employee data)\n                              ↑\n   ─ pay information ─────────┘\n[Monthly pay data] → (Read monthly pay data)</pre><b>Centre</b><pre>(Validate employee data)\n   ─ valid employee record ─→ (Compute salary)\n[Monthly pay rates] ─→ (Compute salary)\n[Tax tables] ────────→ (Compute salary)</pre><b>Five outputs of Compute salary</b><br>1. tax deduction + SS number + tax office → (Write tax transaction) → [Tax transactions]<br>2. pension deduction + SS number → (Write pension data) → [Pension data]<br>3. employee data + deductions → (Print payslip) → PRINTER<br>4. net payment + bank account info → (Write bank transaction) → [Bank transactions]<br>5. social security deduction + SS number → (Write social security data) → [Social security data]<br><br>The diagram has no control or sequencing information: it does not say which output comes first."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Describe Software Quality Assurance (SQA). <i>(5 marks)</i>",
       "ans": "<b>Software Quality Assurance (SQA)</b> is an umbrella activity that is applied throughout the software engineering process (L13). It encompasses seven jobs:<br><br>1. Analysis, design, coding and testing methods and tools.<br>2. Formal technical reviews that are applied during each software engineering step.<br>3. A multi-tier testing strategy.<br>4. Control of software documentation and the changes made to it.<br>5. A procedure to assure compliance with software development standards.<br>6. Measurement.<br>7. Record keeping.<br><br><b>Quality means</b> conformance to explicitly stated functional and performance requirements, explicitly documented development standards, and implicit characteristics that are expected of all professionally developed software.<br><br><b>Three points of the definition:</b> requirements are the foundation from which quality is measured; specified standards define the criteria that guide how software is engineered; there is a set of implicit requirements that often goes unmentioned.<br><br>The SQA group serves as the customer's in-house representative: it looks at the software from the customer's point of view."
      },
      {
       "type": "written",
       "q": "<b>B)</b> Clarify a Software engineering framework Goals. <i>(5 marks)</i>",
       "ans": "The goals of software engineering are to produce consistently products that have three properties (L3, Fig. 1 Software engineering framework):<br><br><b>1. Correctness</b>: the degree to which the software product is implemented to perform its intended function properly, consistently and predictably. The broader issue includes recoverability, repairability and sensitivity to failure.<br><b>2. Usability</b>: the degree to which the basic product structure, its implementation and its documentation are usable by the intended audience: testers, repairers, installers, supporters and appliers all have different needs.<br><b>3. Cost effectiveness</b>: the degree to which the total software development and operational costs meet users' needs. It includes maintenance and enhancement, so the product must be readily modified.<br><br><b>The framework has three faces</b><br>Goals: correctness, usability, cost effectiveness.<br>Activities: requirements, design, implementation, validation, support.<br>Principles: system design, software design, process support, process management.<br><br>Products that meet these goals will likely withstand unusual stress and be readily adaptable to unanticipated needs."
      },
      {
       "type": "written",
       "q": "<b>C)</b> Calculate Use both the Walston-Felix Model and the SEL model for calculating the effort of software development expected to take 50 months duration. <i>(5 marks)</i>",
       "ans": "<b>Given:</b> duration D = 50 months. In both models find the size L (in KLOC) from D, then the effort E from L (L11).<br><br><b>SEL model:</b> <code>E = 1.4 L^0.93</code>, <code>D = 4.6 L^0.26</code><br><code>L = (50 / 4.6)^(1/0.26) = (10.8696)^3.8462 = 9670.11</code><br><code>E = 1.4 × (9670.11)^0.93 = 7121.6 PM</code><br><br><b>Walston-Felix model:</b> <code>E = 5.2 L^0.91</code>, <code>D = 4.1 L^0.36</code><br><code>L = (50 / 4.1)^(1/0.36) = (12.1951)^2.7778 = 1040.36</code><br><code>E = 5.2 × (1040.36)^0.91 = 2894.95 PM</code><br><br><b>Comparison:</b> for the same 50 months, SEL gives a larger effort (7121.6 against 2894.95 person-months), and a larger size."
      },
      {
       "type": "written",
       "q": "<b>D)</b> Analyze a project was estimated to be 400 KLOC, then Calculate for each three models Organic, Semi -detached, Embedded models of development. <i>(15 marks)</i><br>• Effort<br>• Time<br>• Person Required",
       "ans": "<b>Basic COCOMO</b> (L11). KLOC = LOC / 1000. Effort <code>E = a (KLOC)^b</code> in person-months, time <code>T = 2.5 (E)^d</code> in months, persons <code>P = E / T</code>.<br>Constants a, b, d: organic 2.4, 1.05, 0.38; semi-detached 3.0, 1.12, 0.35; embedded 3.6, 1.20, 0.32.<br><br>Size: 400 KLOC.<br><br><b>Organic</b><br>Effort: <code>E = 2.4 × (400)^1.05 = 1295.31 PM</code><br>Time: <code>T = 2.5 × (1295.31)^0.38 = 38.08 months</code><br>Persons required: <code>P = E / T = 1295.31 / 38.08 = 34.02</code>, about 34 persons<br><br><b>Semi-detached</b><br>Effort: <code>E = 3.0 × (400)^1.12 = 2462.80 PM</code><br>Time: <code>T = 2.5 × (2462.80)^0.35 = 38.45 months</code><br>Persons required: <code>P = E / T = 2462.80 / 38.45 = 64.05</code>, about 64 persons<br><br><b>Embedded</b><br>Effort: <code>E = 3.6 × (400)^1.20 = 4772.81 PM</code><br>Time: <code>T = 2.5 × (4772.81)^0.32 = 37.60 months</code><br>Persons required: <code>P = E / T = 4772.81 / 37.60 = 126.95</code>, about 127 persons"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 · Spring term",
   "meta": "Spring term · 2 hours · 60 marks · CS 315 (level 2) · Dr. Nora Niazy, Dr. Mohamed Awad",
   "note": "Typed from two photos, which are the two pages of one paper; all of it readable. No official answer key. The answers are ours, checked on the slides; the doctors' own revision sheets contain most of these questions with answers, and where they do the item says so. The pencil marks on the photos are a student's; four of them (true or false 1, 2, 4, 7) disagree with the slides.",
   "sections": [
    {
     "title": "Question 1 A · Choose the correct answer",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Attributes of good software is ____________",
       "o": [
        "Development",
        "Maintainability & functionality",
        "Functionality",
        "Maintainability"
       ],
       "a": 1,
       "why": "Good software should deliver the required functionality and be maintainable (L1). The option that joins both is the complete one.",
       "ow": [
        "Development is an activity of the software process, not a quality of the product.",
        null,
        "Functionality is a right attribute, but this answer leaves maintainability out.",
        "Maintainability is a right attribute, but this answer leaves functionality out."
       ],
       "key": "The doctors' revision sheet says: Maintainability & functionality."
      },
      {
       "type": "mcq",
       "q": "Data-flow diagram document describes",
       "o": [
        "Data input",
        "Sequencing information",
        "Control information",
        "Operations"
       ],
       "a": 0,
       "why": "The slide says the DFD document \"describes how data input is transformed to be output\" and that a DFD \"should not include control information or sequencing information\" (L7).",
       "ow": [
        null,
        "The slide says a DFD should not include sequencing information: it does not show the order of the steps.",
        "The slide says a DFD should not include control information; a flowchart shows control.",
        "The slide speaks of data input and its transformation. Operations are the methods of a class, in object-oriented design."
       ],
       "key": "The doctors' revision sheet says: data input."
      },
      {
       "type": "mcq",
       "q": "Which of the following is an indirect measure of product",
       "o": [
        "Quality",
        "Complexity",
        "Reliability",
        "All of the Mentioned"
       ],
       "a": 3,
       "why": "The slide lists the indirect measures of the product: functionality, quality, complexity, efficiency, maintainability \"and many other abilities\" (L11). Quality and complexity are named, and reliability is one of the other \"abilities\", so all are right.",
       "ow": [
        "Quality is in the list, but complexity is in the same list, so it cannot be the only answer.",
        "Complexity is in the list, but quality is in the same list, so it cannot be the only answer.",
        "Reliability is an indirect measure too, but quality and complexity are named in the slide itself.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What are the features of Software Code?",
       "o": [
        "Simplicity",
        "Accessibility",
        "Modularity",
        "All of the above"
       ],
       "a": 2,
       "why": "Modularity is the feature the course gives to the structure of software: \"Modularity defines how software systems should be structured\" (L3). The doctors' key also marks it. (Simplicity is a quality metric in L13, so \"all of the above\" can be argued, but the key decides.)",
       "ow": [
        "Simplicity is a quality metric (how easily a program is understood). The key does not choose it.",
        "Accessibility is not a feature of code in any slide of the course.",
        null,
        "It would need accessibility to be a feature of code, and the course never says so."
       ],
       "key": "The doctors' revision sheet says: Modularity."
      },
      {
       "type": "mcq",
       "q": "The requirement should be validated with both the",
       "o": [
        "Users and designers",
        "Users and developer",
        "Users and programmer",
        "Programmer and designers"
       ],
       "a": 0,
       "why": "The slide says: \"The requirement should be validated with both the users and designers to assure they are both implementable and likely to produce the desired results\" (L3, Validation).",
       "ow": [
        null,
        "The slide names designers, not the developer: designers judge if the requirement can be implemented.",
        "The programmer writes code later; the slide names the users and the designers.",
        "The users are missing here, and they are the ones who know the desired results."
       ],
       "key": "The doctors' revision sheet says: users and designers."
      },
      {
       "type": "mcq",
       "q": "Classification of Software Design Methodologies",
       "o": [
        "Top-Down functional design",
        "Down-top functional design",
        "Data flow diagram",
        "Structure diagrams"
       ],
       "a": 0,
       "why": "The slide \"Classification of Software Design Methodologies\" has two items: top-down functional design and object oriented design (L7). Only the first is among the options.",
       "ow": [
        null,
        "There is no \"down-top functional design\" in the slide; its second item is object oriented design.",
        "A data flow diagram is a design notation, not a methodology.",
        "Structure diagrams are a design notation, not a methodology."
       ],
       "key": "The doctors' revision sheet says: Top-Down functional design."
      },
      {
       "type": "mcq",
       "q": "Each program may then be designed in forms of",
       "o": [
        "Interacting sub components",
        "Interacting sub data",
        "Interacting sub function",
        "Interacting sub modules"
       ],
       "a": 0,
       "why": "The slide says: \"Each program may then be designed in forms of interacting sub components\" (L7, Introduction).",
       "ow": [
        null,
        "Data is what the components exchange; the slide does not split a program into sub data.",
        "A function is a smaller unit inside a component; the slide uses the word components.",
        "\"Modules\" is close in meaning, but the slide sentence says sub components."
       ],
       "key": "The doctors' revision sheet says: interacting sub components."
      },
      {
       "type": "mcq",
       "q": "______________ is an indirect measure of software development process",
       "o": [
        "Cost",
        "Effort Applied",
        "Efficiency",
        "All of the mentioned"
       ],
       "a": 2,
       "why": "The slide gives cost and effort applied as DIRECT measures of the process, and puts efficiency in the list of indirect measures (L11).",
       "ow": [
        "Cost is a direct measure: \"Direct measures of the software engineering process include cost and effort applied\".",
        "Effort applied is a direct measure, named in the same sentence as cost.",
        null,
        "Cost and effort are direct measures, so it cannot be all."
       ],
       "key": "The doctors' revision sheet says: Efficiency."
      },
      {
       "type": "mcq",
       "q": "Support systems will generally include the",
       "o": [
        "Full software engineering life cycle",
        "Part of software engineering life cycle",
        "Small-scale support environments",
        "One scale support environment"
       ],
       "a": 0,
       "why": "The slide says: \"such support systems will generally include the full software engineering life cycle from early requirements through final test and field support\" (L3, Software Process Support).",
       "ow": [
        null,
        "The slide says the full life cycle, not a part of it.",
        "The slide says tools evolved from small private aids to LARGE-scale support environments.",
        "There is no \"one scale\" environment in the slides; it is an invented phrase."
       ],
       "key": "The doctors' revision sheet says: full software engineering life cycle."
      },
      {
       "type": "mcq",
       "q": "Top-down development requires that the program structure to be",
       "o": [
        "Partitions",
        "Hierarchical",
        "Tree",
        "Blocks"
       ],
       "a": 1,
       "why": "The slide says: \"Top-down development requires that the program structure to be hierarchical\" (L8, Programming Methodology).",
       "ow": [
        "Partitioning is something you do to requirements; the slide does not use it for the program structure here.",
        null,
        "A tree is how a structure chart is displayed (L7); the word the slide requires is hierarchical.",
        "Building blocks belong to bottom-up development, where small blocks build bigger ones."
       ],
       "key": "The doctors' revision sheet says: Hierarchical."
      }
     ]
    },
    {
     "title": "Question 1 B · True or false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "The Direct measures of the software engineering process include cost and effort applied.",
       "a": 0,
       "why": "True. The slide says: \"Direct measures of the software engineering process include cost and effort applied\" (L11).",
       "ow": [
        null,
        "False is wrong because cost and effort can be counted directly. The false version in the revision sheet says \"didn't include\"."
       ],
       "key": "The doctors' revision sheet says: the version with \"didn't include\" is false, so this one is true. A student pencil mark on the photo says false."
      },
      {
       "type": "tf",
       "q": "Interface specification involves specifying input and output constraints, which define the function of the S/W component.",
       "a": 0,
       "why": "True. It is the slide definition; it is also called input/output or pre/post-condition specification (L5, Interface Specifications).",
       "ow": [
        null,
        "False is wrong because both input and output constraints are named, as in the slide."
       ],
       "key": "The doctors' revision sheet marks the same sentence as the right choice of an MCQ."
      },
      {
       "type": "tf",
       "q": "Testing involves exercising the program using data similar to the non-real data the program is designed to execute.",
       "a": 1,
       "why": "False. The slide says \"using data similar to the REAL data the program is designed to execute\" (L12).",
       "ow": [
        "True is wrong because test data must look like the real data, otherwise the test says nothing about real use.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Structure charts describe the programming system as a hierarchy of parts and display the graphically as a tree.",
       "a": 0,
       "why": "True. It is the slide sentence (L7, Structure charts). \"Display the\" is a typing error for \"display them\", copied from the slide.",
       "ow": [
        null,
        "False is wrong because hierarchy and tree are exactly the words of the slide."
       ],
       "key": "The doctors' revision sheet says: the version with \"don't describe\" is false, so this one is true. A student pencil mark on the photo says false."
      },
      {
       "type": "tf",
       "q": "Planning is a software project management activity that combines the measurement techniques and estimation methods without risk analysis.",
       "a": 1,
       "why": "False. The slide says planning combines them \"WITH risk analysis, scheduling, and other decision-making activities\" (L11).",
       "ow": [
        "True is wrong because risk is \"an inherent part of all software projects\", so planning must include its analysis.",
        null
       ],
       "key": "The doctors' revision sheet says: the version \"with risk analysis\" is true."
      },
      {
       "type": "tf",
       "q": "Mathematical verification of software design correctness is easy and expensive process.",
       "a": 1,
       "why": "False. The slide says it is a DIFFICULT and expensive process (L7).",
       "ow": [
        "True is wrong because only half of it holds: it is expensive, but it is not easy. The informal argument is the easier one.",
        null
       ],
       "key": "The doctors' revision sheet says: it is a difficult and expensive process."
      },
      {
       "type": "tf",
       "q": "A module is made up of a number of functions, which may cooperate with each other.",
       "a": 0,
       "why": "True. It is the first line of \"Module testing\" on the slide (L12).",
       "ow": [
        null,
        "False is wrong because this is the slide sentence. It is functions at the same level that should not depend on each other when each is tested alone."
       ],
       "key": "A student pencil mark on the photo says false; the slide supports true."
      },
      {
       "type": "tf",
       "q": "Top-down development requires that the program structure to be hierarchical.",
       "a": 0,
       "why": "True. It is the first sentence of Programming Methodology (L8).",
       "ow": [
        null,
        "False is wrong because the word hierarchical is the one in the slide."
       ],
       "key": "The doctors' revision sheet says: Hierarchical (as an MCQ)."
      },
      {
       "type": "tf",
       "q": "Acceptance testing is the process of testing the system with real data.",
       "a": 0,
       "why": "True. It is the slide definition; this test also shows errors in the system requirement definition (L12).",
       "ow": [
        null,
        "False is wrong because real data is what separates acceptance testing from the earlier stages."
       ]
      },
      {
       "type": "tf",
       "q": "The software requirements are generally produced by the system design activity.",
       "a": 0,
       "why": "True. It is the slide sentence (L3, System Design): the software is a part of a larger system that is designed first.",
       "ow": [
        null,
        "False is wrong although it sounds strange: here \"system design\" means dividing the whole system into hardware and software parts, which gives the software its requirements."
       ],
       "key": "The doctors' revision sheet says: true."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A.</b> Describe a successful software project. <i>(5 marks)</i>",
       "ans": "To conduct a successful software project we must understand seven things (L11):<br><br>1. the <b>scope</b> of work to be done<br>2. the <b>risks</b> to be incurred<br>3. the <b>resources</b> to be required<br>4. the <b>tasks</b> to be accomplished<br>5. the <b>milestones</b> to be tracked<br>6. the <b>effort (cost)</b> to be expended<br>7. the <b>schedule</b> to be followed<br><br><b>Software project management</b> provides that understanding. It is the first layer of the software engineering process, because it overlays the entire development from beginning to end: it begins before technical work starts, continues as the software evolves from concept to reality, and culminates only when the software is retired."
      },
      {
       "type": "written",
       "q": "<b>B.</b> Specify Software life cycle. <i>(5 marks)</i>",
       "ans": "The software life cycle consists of <b>five phases</b> (L2):<br><br><b>1. Requirements analysis and definition</b><br>The services of the system, the constraints and the goals are defined by consultation with the system user. Once agreed, they must be defined in a manner understandable by both users and development staff.<br><b>2. System and software design</b><br>The requirements are partitioned to either hardware or software systems; this is system design. Software design represents the functions of each software system in a manner which may be readily transformed to one or more computer programs.<br><b>3. Implementation and unit testing</b><br>The design is realized as a set of programs or program units, written in an executable programming language. Unit testing verifies that each unit meets its specification.<br><b>4. System testing</b><br>The program units are integrated and tested as a complete system, to ensure that the software requirements have been met. Then the system is delivered to the customer.<br><b>5. Operation and maintenance</b><br>Normally the longest phase. The system is installed and put into practical use. Maintenance corrects errors not discovered earlier, improves the implementation of the units, and enhances the services as new requirements are perceived.<br><br><b>Figure (S/W life cycle):</b><pre>Requirements ←──────────┐\n   Design ←─────────────┤ Operations\n      Implementation ←──┤    and\n         Testing ←──────┘ Maintenance</pre>The arrows show that maintenance can send us back to any earlier phase."
      },
      {
       "type": "written",
       "q": "<b>C.</b> Examine both the Walston-Felix Model and the SEL model for calculating the effort of software development expected to take 50 months duration. <i>(5 marks)</i>",
       "ans": "<b>Given:</b> duration D = 50 months. In both models find the size L (in KLOC) from D, then the effort E from L (L11).<br><br><b>SEL model:</b> <code>E = 1.4 L^0.93</code>, <code>D = 4.6 L^0.26</code><br><code>L = (50 / 4.6)^(1/0.26) = (10.8696)^3.8462 = 9670.11</code><br><code>E = 1.4 × (9670.11)^0.93 = 7121.6 PM</code><br><br><b>Walston-Felix model:</b> <code>E = 5.2 L^0.91</code>, <code>D = 4.1 L^0.36</code><br><code>L = (50 / 4.1)^(1/0.36) = (12.1951)^2.7778 = 1040.36</code><br><code>E = 5.2 × (1040.36)^0.91 = 2894.95 PM</code><br><br><b>Comparison:</b> for the same 50 months, SEL gives a larger effort (7121.6 against 2894.95 person-months), and a larger size."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A.</b> Explain the formulation and description of a software design. <i>(5 marks)</i>",
       "ans": "The formulation and description of a software design involves a number of different stages (L7, Top-down design):<br><br>1. <b>Study and understand the problem.</b> Without this understanding, effective design is impossible ‡.<br>2. <b>Identify gross features of at least one possible solution.</b><br>3. <b>Construct a data flow diagram</b> showing gross data transformations in the system.<br>4. <b>Construct a structure chart</b> showing the program units involved in the solution.<br>5. <b>Describe each abstraction</b> used in the solution in a description language.<br><br>Moving from the data flow diagram to the structure chart is a very important step: the aim is a design whose program units have a high degree of cohesion and a low degree of coupling.<br><br><b>Also on the slides</b> (Introduction, how the design is derived from the requirement definition): establish the sub-systems; decompose each into components and specify them; design each program as interacting sub components; refine each component; specify the algorithms in detail. The doctors' revision sheet of 2021 gives this second list under the same title, so write the five stages first and add these if you have time."
      },
      {
       "type": "written",
       "q": "<b>B.</b> Analyze a project was estimated to be 4000 LOC Calculate for embedded model of development. <i>(10 marks)</i><br>• Effort<br>• Time<br>• Person Required",
       "ans": "<b>Basic COCOMO</b> (L11). KLOC = LOC / 1000. Effort <code>E = a (KLOC)^b</code> in person-months, time <code>T = 2.5 (E)^d</code> in months, persons <code>P = E / T</code>.<br><br>Size: 4 KLOC.<br><br><b>Embedded</b><br>Effort: <code>E = 3.6 × (4)^1.20 = 19.00 PM</code><br>Time: <code>T = 2.5 × (19.00)^0.32 = 6.41 months</code><br>Persons required: <code>P = E / T = 19.00 / 6.41 = 2.96</code>, about 3 persons"
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A.</b> Explain Software Quality Assurance (SQA). <i>(5 marks)</i>",
       "ans": "<b>Software Quality Assurance (SQA)</b> is an umbrella activity that is applied throughout the software engineering process (L13). It encompasses seven jobs:<br><br>1. Analysis, design, coding and testing methods and tools.<br>2. Formal technical reviews that are applied during each software engineering step.<br>3. A multi-tier testing strategy.<br>4. Control of software documentation and the changes made to it.<br>5. A procedure to assure compliance with software development standards.<br>6. Measurement.<br>7. Record keeping.<br><br><b>Quality means</b> conformance to explicitly stated functional and performance requirements, explicitly documented development standards, and implicit characteristics that are expected of all professionally developed software.<br><br><b>Three points of the definition:</b> requirements are the foundation from which quality is measured; specified standards define the criteria that guide how software is engineered; there is a set of implicit requirements that often goes unmentioned.<br><br>The SQA group serves as the customer's in-house representative: it looks at the software from the customer's point of view."
      },
      {
       "type": "written",
       "q": "<b>B.</b> Describe Testing Process stages. <i>(5 marks)</i>",
       "ans": "Testing must proceed in stages, each a logical continuation of the previous one, because a large system cannot be tested as a single unit (L12). The stages:<br><br><b>1. Function testing (unit testing)</b><br>The functions making up a module are tested to ensure that they operate correctly. Each function should have a single, clearly defined specification and should not depend on other functions at the same level.<br><b>2. Module testing</b><br>A module is made up of a number of functions, which may cooperate with each other. A module should be tested as a stand-alone entity, without the presence of other system modules.<br><b>3. Sub-system testing</b><br>Modules are put together to form sub-systems. This test concentrates on the module interfaces, under the assumption that the modules themselves are correct.<br><b>4. System testing (integration testing)</b><br>Sub-systems are integrated to make up the entire system. It validates that the overall system provides the functions specified in the requirements, and that its dynamic characteristics match those in the requirements definition.<br><b>5. Acceptance testing</b><br>The system is tested with real data. It demonstrates errors in the system requirement definition, and may show that the system does not exhibit the expected performance and functionality.<br><br><b>Order:</b><pre>Function → Module → Sub-system\n         → System → Acceptance</pre>Function and module testing are done by the programming team; the later stages need a formally specified procedure in the project plan."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 · First term",
   "meta": "1st term · 2 hours · 50 marks · CS 305 Software Engineering 1 (level 3) · Dr. Nora Niazy, Dr. Mohamed Awad",
   "note": "Typed from a two-page scan, all of it readable. No official answer key. The answers are ours, checked on the slides; the doctors' own revision sheets contain most of these questions with answers, and where they do the item says so. The ticks on the scan are a student's and agree with ours.",
   "sections": [
    {
     "title": "Question 1 A · Choose the correct answer",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Classification of Software Design Methodologies",
       "o": [
        "Top-Down functional design",
        "Down-top functional design",
        "Data flow diagram",
        "Structure diagrams"
       ],
       "a": 0,
       "why": "The slide \"Classification of Software Design Methodologies\" has two items: top-down functional design and object oriented design (L7). Only the first is among the options.",
       "ow": [
        null,
        "There is no \"down-top functional design\" in the slide; its second item is object oriented design.",
        "A data flow diagram is a design notation, not a methodology.",
        "Structure diagrams are a design notation, not a methodology."
       ],
       "key": "The doctors' revision sheet says: Top-Down functional design."
      },
      {
       "type": "mcq",
       "q": "Data-flow diagram document describes",
       "o": [
        "Data input",
        "Sequencing information",
        "Control information",
        "Operations"
       ],
       "a": 0,
       "why": "The slide says the DFD document \"describes how data input is transformed to be output\" and that a DFD \"should not include control information or sequencing information\" (L7).",
       "ow": [
        null,
        "The slide says a DFD should not include sequencing information: it does not show the order of the steps.",
        "The slide says a DFD should not include control information; a flowchart shows control.",
        "The slide speaks of data input and its transformation. Operations are the methods of a class, in object-oriented design."
       ],
       "key": "The doctors' revision sheet says: data input."
      },
      {
       "type": "mcq",
       "q": "_______ is a software development activity that is not a part of software processes.",
       "o": [
        "Validation",
        "Specification",
        "Development",
        "Dependence"
       ],
       "a": 3,
       "why": "The fundamental activities are specification, development, validation and evolution (L1). Dependence is not one of them.",
       "ow": [
        "Validation is one of the four activities: checking that the software is what the customer requires.",
        "Specification is one of the four activities: defining the software and its constraints.",
        "Development is one of the four activities: designing and programming the software.",
        null
       ],
       "key": "The doctors' revision sheet says: Dependence."
      },
      {
       "type": "mcq",
       "q": "What are the features of Software Code?",
       "o": [
        "Simplicity",
        "Accessibility",
        "Modularity",
        "All of the above"
       ],
       "a": 2,
       "why": "Modularity is the feature the course gives to the structure of software: \"Modularity defines how software systems should be structured\" (L3). The doctors' key also marks it. (Simplicity is a quality metric in L13, so \"all of the above\" can be argued, but the key decides.)",
       "ow": [
        "Simplicity is a quality metric (how easily a program is understood). The key does not choose it.",
        "Accessibility is not a feature of code in any slide of the course.",
        null,
        "It would need accessibility to be a feature of code, and the course never says so."
       ],
       "key": "The doctors' revision sheet says: Modularity."
      },
      {
       "type": "mcq",
       "q": "What is a Functional Requirement?",
       "o": [
        "Specifies the tasks the program must complete",
        "Specifies the tasks the program should not complete",
        "Specifies the tasks the program must not work",
        "All of the mentioned"
       ],
       "a": 0,
       "why": "Functional requirements \"define exactly what the system must do\" (L4), \"the services provided for the user\" (L5).",
       "ow": [
        null,
        "It is the reverse: a functional requirement says what the system does, not what it leaves out.",
        "It is the reverse again: the requirement states work the program must do.",
        "The other two statements contradict the definition, so it cannot be all."
       ]
      },
      {
       "type": "mcq",
       "q": "Attributes of good software is ____________",
       "o": [
        "Development",
        "Maintainability & functionality",
        "Functionality",
        "Maintainability"
       ],
       "a": 1,
       "why": "Good software should deliver the required functionality and be maintainable (L1). The option that joins both is the complete one.",
       "ow": [
        "Development is an activity of the software process, not a quality of the product.",
        null,
        "Functionality is a right attribute, but this answer leaves maintainability out.",
        "Maintainability is a right attribute, but this answer leaves functionality out."
       ],
       "key": "The doctors' revision sheet says: Maintainability & functionality."
      },
      {
       "type": "mcq",
       "q": "Mathematical verification of software design correctness",
       "o": [
        "Is a difficult and low-price process",
        "Is an easy and expensive process",
        "Is an easy and not expensive process",
        "Is a difficult and expensive process"
       ],
       "a": 3,
       "why": "The slide says: \"Mathematical verification of software design correctness is a difficult and expensive process\" (L7, Design validation).",
       "ow": [
        "Difficult is right, but low-price is wrong: the slide says formal verification is expensive.",
        "Expensive is right, but easy is wrong: it needs a mathematical proof for each fragment.",
        "Both words are wrong. Easier, quicker and cheaper describe the informal argument, not the mathematical proof.",
        null
       ],
       "key": "The doctors' revision sheet says: is a difficult and expensive process."
      },
      {
       "type": "mcq",
       "q": "______________ is an indirect measure of software development process",
       "o": [
        "Cost",
        "Effort Applied",
        "Efficiency",
        "All of the mentioned"
       ],
       "a": 2,
       "why": "The slide gives cost and effort applied as DIRECT measures of the process, and puts efficiency in the list of indirect measures (L11).",
       "ow": [
        "Cost is a direct measure: \"Direct measures of the software engineering process include cost and effort applied\".",
        "Effort applied is a direct measure, named in the same sentence as cost.",
        null,
        "Cost and effort are direct measures, so it cannot be all."
       ],
       "key": "The doctors' revision sheet says: Efficiency."
      },
      {
       "type": "mcq",
       "q": "Programs should be written so that they may be implemented under more than one computer / operating system configuration",
       "o": [
        "Program Portability",
        "Program design",
        "Program analyses",
        "Program tested"
       ],
       "a": 0,
       "why": "This is the first sentence of the slide \"Program Portability\" (L8): the more machines a system runs on, the greater its market.",
       "ow": [
        null,
        "Program design decides the structure of the program, not the machines it can run on.",
        "Program analysis examines the code; it says nothing about running on several systems.",
        "Testing looks for errors. A tested program can still be tied to one machine."
       ],
       "key": "The doctors' revision sheet says: Program Portability."
      },
      {
       "type": "mcq",
       "q": "Software Debugging is known as ______________",
       "o": [
        "identifying the task to be computerized",
        "creating program code",
        "creating the algorithm",
        "finding and correcting errors in the program code"
       ],
       "a": 3,
       "why": "The slide says: \"Debugging is the process of locating where these errors occurred in the program and correcting the code which is incorrect\" (L12).",
       "ow": [
        "Identifying the task belongs to the requirements phase, before any code exists.",
        "Creating the code is implementation; debugging comes after there is code with errors.",
        "Creating the algorithm is part of detailed design.",
        null
       ],
       "key": "The doctors' revision sheet says: finding and correcting errors in the program code."
      }
     ]
    },
    {
     "title": "Question 1 B · True or false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "A module should be tested as a stand-alone entity, without the presence of other system modules.",
       "a": 0,
       "why": "True. It is the second line of \"Module testing\" on the slide (L12).",
       "ow": [
        null,
        "False is wrong because the interfaces between modules are tested in the next stage, sub-system testing."
       ]
      },
      {
       "type": "tf",
       "q": "Modularity defines how software systems shouldn't be structured.",
       "a": 1,
       "why": "False. \"Modularity defines how software systems SHOULD be structured\" (L3, Software design).",
       "ow": [
        "True is wrong because the paper added a \"not\". Modularity is a recommended design consideration.",
        null
       ],
       "key": "The doctors' revision sheet says: false (should)."
      },
      {
       "type": "tf",
       "q": "Interface specification involves specifying input and output constraints, which define the function of the S/W component.",
       "a": 0,
       "why": "True. It is the slide definition; it is also called input/output or pre/post-condition specification (L5, Interface Specifications).",
       "ow": [
        null,
        "False is wrong because both input and output constraints are named, as in the slide."
       ],
       "key": "The doctors' revision sheet marks the same sentence as the right choice of an MCQ."
      },
      {
       "type": "tf",
       "q": "The software requirements are generally produced by the system design activity.",
       "a": 0,
       "why": "True. It is the slide sentence (L3, System Design): the software is a part of a larger system that is designed first.",
       "ow": [
        null,
        "False is wrong although it sounds strange: here \"system design\" means dividing the whole system into hardware and software parts, which gives the software its requirements."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "Software project management is the second layer of the software engineering process.",
       "a": 1,
       "why": "False. \"Software project management is the first layer of the software engineering process\" (L11): it covers the whole development from beginning to end.",
       "ow": [
        "True is wrong because the slide says first, not second. It starts before the technical work and ends when the software is retired.",
        null
       ],
       "key": "The doctors' revision sheet says: false (first)."
      },
      {
       "type": "tf",
       "q": "The S/W specification is made up of abstract definitions of S/W components, user services.",
       "a": 1,
       "why": "False. The slide says it is made up of abstract definitions of S/W components, NOT user services (L5). User services are in the requirement definition.",
       "ow": [
        "True is wrong because the paper dropped the word \"not\". The specification is written for the designer, the requirement definition for the user.",
        null
       ],
       "key": "The doctors' revision sheet says: false (not user)."
      },
      {
       "type": "tf",
       "q": "Data-flow diagram (DFD) document describes how data input is transformed to be output, with one stage in the diagram representing distinct transformation.",
       "a": 1,
       "why": "False. The slide says \"with EACH stage in the diagram representing distinct transformation\" (L7). One word was changed.",
       "ow": [
        "True is wrong because every bubble in the diagram is a transformation, not only one stage of it.",
        null
       ],
       "key": "The doctors' revision sheet says: false (each)."
      },
      {
       "type": "tf",
       "q": "A final validation step then assures that the completed product doesn't meets users' needs.",
       "a": 1,
       "why": "False. The slide says the final validation step \"assures that the completed product meets users' needs\" (L3, Validation).",
       "ow": [
        "True is wrong because the aim of validation is to show that the product does what the users need.",
        null
       ],
       "key": "The doctors' revision sheet says: false (meets)."
      },
      {
       "type": "tf",
       "q": "Integrity is the extent to which access to software or data by authorized persons can be controlled.",
       "a": 1,
       "why": "False. The slide says \"by UNAUTHORIZED persons\" (L13, Operational Characteristics).",
       "ow": [
        "True is wrong because integrity protects the software from people who have no right to use it.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Mathematical verification of software design correctness is easy and expensive process.",
       "a": 1,
       "why": "False. The slide says it is a DIFFICULT and expensive process (L7).",
       "ow": [
        "True is wrong because only half of it holds: it is expensive, but it is not easy. The informal argument is the easier one.",
        null
       ],
       "key": "The doctors' revision sheet says: it is a difficult and expensive process."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Identify the different phases of the software life cycle. <i>(5 marks)</i>",
       "ans": "The software life cycle consists of <b>five phases</b> (L2):<br><br><b>1. Requirements analysis and definition</b><br>The services of the system, the constraints and the goals are defined by consultation with the system user. Once agreed, they must be defined in a manner understandable by both users and development staff.<br><b>2. System and software design</b><br>The requirements are partitioned to either hardware or software systems; this is system design. Software design represents the functions of each software system in a manner which may be readily transformed to one or more computer programs.<br><b>3. Implementation and unit testing</b><br>The design is realized as a set of programs or program units, written in an executable programming language. Unit testing verifies that each unit meets its specification.<br><b>4. System testing</b><br>The program units are integrated and tested as a complete system, to ensure that the software requirements have been met. Then the system is delivered to the customer.<br><b>5. Operation and maintenance</b><br>Normally the longest phase. The system is installed and put into practical use. Maintenance corrects errors not discovered earlier, improves the implementation of the units, and enhances the services as new requirements are perceived.<br><br><b>Figure (S/W life cycle):</b><pre>Requirements ←──────────┐\n   Design ←─────────────┤ Operations\n      Implementation ←──┤    and\n         Testing ←──────┘ Maintenance</pre>The arrows show that maintenance can send us back to any earlier phase."
      },
      {
       "type": "written",
       "q": "<b>B)</b> Describe Programming Methodology. <i>(5 marks)</i>",
       "ans": "<b>Top-down development</b><br>It requires that the program structure be hierarchical. Implementation starts at the highest level, and the lowest level in the system hierarchy is implemented using basic programming language facilities (L8).<br><b>Bottom-up development</b><br>It is the converse: implementation starts with the lower levels, and the system is built up until, finally, the highest design level is implemented. The programmer creates basic building blocks and uses them to build more complex blocks.<br><br><b>Comparison</b><br>1. Top-down may be the superior methodology: it creates programs that are more readable and more reliable.<br>2. Bottom-up tends to result in local optimizations at the expense of system quality, because the programmer never views the system as an entity, only as a collection of parts.<br>3. For small hierarchical programs, top-down gives the most elegant, modifiable and reliable programs.<br>4. For large systems neither strict approach is appropriate. Factor out the components that provide services to other components, leaving a structure that is approximately hierarchical. Implement it top-down, with the service components implemented in advance or in parallel.<br><br>In future, development will involve more component reuse, so the emphasis will be on connecting components."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Explain a successful software project. <i>(5 marks)</i>",
       "ans": "To conduct a successful software project we must understand seven things (L11):<br><br>1. the <b>scope</b> of work to be done<br>2. the <b>risks</b> to be incurred<br>3. the <b>resources</b> to be required<br>4. the <b>tasks</b> to be accomplished<br>5. the <b>milestones</b> to be tracked<br>6. the <b>effort (cost)</b> to be expended<br>7. the <b>schedule</b> to be followed<br><br><b>Software project management</b> provides that understanding. It is the first layer of the software engineering process, because it overlays the entire development from beginning to end: it begins before technical work starts, continues as the software evolves from concept to reality, and culminates only when the software is retired."
      },
      {
       "type": "written",
       "q": "<b>B)</b> Analyze a project was estimated to be 4000 LOC, then Calculate for organic model of development. <i>(5 marks)</i><br>• Effort<br>• Time<br>• Person Required",
       "ans": "<b>Basic COCOMO</b> (L11). KLOC = LOC / 1000. Effort <code>E = a (KLOC)^b</code> in person-months, time <code>T = 2.5 (E)^d</code> in months, persons <code>P = E / T</code>.<br><br>Size: 4 KLOC.<br><br><b>Organic</b><br>Effort: <code>E = 2.4 × (4)^1.05 = 10.29 PM</code><br>Time: <code>T = 2.5 × (10.29)^0.38 = 6.06 months</code><br>Persons required: <code>P = E / T = 10.29 / 6.06 = 1.70</code>, about 2 persons"
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Explain Software Quality Assurance (SQA). <i>(5 marks)</i>",
       "ans": "<b>Software Quality Assurance (SQA)</b> is an umbrella activity that is applied throughout the software engineering process (L13). It encompasses seven jobs:<br><br>1. Analysis, design, coding and testing methods and tools.<br>2. Formal technical reviews that are applied during each software engineering step.<br>3. A multi-tier testing strategy.<br>4. Control of software documentation and the changes made to it.<br>5. A procedure to assure compliance with software development standards.<br>6. Measurement.<br>7. Record keeping.<br><br><b>Quality means</b> conformance to explicitly stated functional and performance requirements, explicitly documented development standards, and implicit characteristics that are expected of all professionally developed software.<br><br><b>Three points of the definition:</b> requirements are the foundation from which quality is measured; specified standards define the criteria that guide how software is engineered; there is a set of implicit requirements that often goes unmentioned.<br><br>The SQA group serves as the customer's in-house representative: it looks at the software from the customer's point of view."
      },
      {
       "type": "written",
       "q": "<b>B)</b> Calculate the Effort if we assume that 550 FP are estimated in total and that average FP productivity based on past projects is 5.5 FP/ pm, calculate the overall effort for the project. <i>(5 marks)</i>",
       "ans": "<b>Rule</b> (L11, LOC and FP estimation): divide the total estimated function points by the average productivity.<br><br><code>Effort = total FP / (FP per pm)</code><br><code>Effort = 550 / 5.5 = 100 person-months</code>.<br><br><b>Units:</b> FP divided by (FP/pm) gives pm, person-months."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023",
   "meta": "1st term · 2 hours · 50 marks · CS 305 Software Engineering 1 (level 3) · Dr. Nora Niazy, Dr. Mohamed Awad",
   "note": "Typed from a scan, all of it readable. No official answer key. The answers are ours, checked on the slides; the doctors' own revision sheets contain most of these questions with answers, and where they do the item says so. The file also holds handwritten answers by a student: they miss the acceptance testing stage and mark true or false 5 as true, which the slide contradicts.",
   "sections": [
    {
     "title": "Question 1 A · Multiple choice",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "Classification of Software Design Methodologies",
       "o": [
        "Top-Down functional design",
        "Down-top functional design",
        "Data flow diagram",
        "Structure diagrams"
       ],
       "a": 0,
       "why": "The slide \"Classification of Software Design Methodologies\" has two items: top-down functional design and object oriented design (L7). Only the first is among the options.",
       "ow": [
        null,
        "There is no \"down-top functional design\" in the slide; its second item is object oriented design.",
        "A data flow diagram is a design notation, not a methodology.",
        "Structure diagrams are a design notation, not a methodology."
       ],
       "key": "The doctors' revision sheet says: Top-Down functional design."
      },
      {
       "type": "mcq",
       "q": "Data-flow diagram document describes",
       "o": [
        "Data input",
        "Sequencing information",
        "Control information",
        "Operations"
       ],
       "a": 0,
       "why": "The slide says the DFD document \"describes how data input is transformed to be output\" and that a DFD \"should not include control information or sequencing information\" (L7).",
       "ow": [
        null,
        "The slide says a DFD should not include sequencing information: it does not show the order of the steps.",
        "The slide says a DFD should not include control information; a flowchart shows control.",
        "The slide speaks of data input and its transformation. Operations are the methods of a class, in object-oriented design."
       ],
       "key": "The doctors' revision sheet says: data input."
      },
      {
       "type": "mcq",
       "q": "Each program may then be designed in forms of",
       "o": [
        "Interacting sub components",
        "Interacting sub data",
        "Interacting sub function",
        "Interacting sub modules"
       ],
       "a": 0,
       "why": "The slide says: \"Each program may then be designed in forms of interacting sub components\" (L7, Introduction).",
       "ow": [
        null,
        "Data is what the components exchange; the slide does not split a program into sub data.",
        "A function is a smaller unit inside a component; the slide uses the word components.",
        "\"Modules\" is close in meaning, but the slide sentence says sub components."
       ],
       "key": "The doctors' revision sheet says: interacting sub components."
      },
      {
       "type": "mcq",
       "q": "Top-down development requires that the program structure to be",
       "o": [
        "Partitions",
        "Hierarchical",
        "Tree",
        "Blocks"
       ],
       "a": 1,
       "why": "The slide says: \"Top-down development requires that the program structure to be hierarchical\" (L8, Programming Methodology).",
       "ow": [
        "Partitioning is something you do to requirements; the slide does not use it for the program structure here.",
        null,
        "A tree is how a structure chart is displayed (L7); the word the slide requires is hierarchical.",
        "Building blocks belong to bottom-up development, where small blocks build bigger ones."
       ],
       "key": "The doctors' revision sheet says: Hierarchical."
      },
      {
       "type": "mcq",
       "q": "The requirement should be validated with both the",
       "o": [
        "Users and designers",
        "Users and developer",
        "Users and programmer",
        "Programmer and designers"
       ],
       "a": 0,
       "why": "The slide says: \"The requirement should be validated with both the users and designers to assure they are both implementable and likely to produce the desired results\" (L3, Validation).",
       "ow": [
        null,
        "The slide names designers, not the developer: designers judge if the requirement can be implemented.",
        "The programmer writes code later; the slide names the users and the designers.",
        "The users are missing here, and they are the ones who know the desired results."
       ],
       "key": "The doctors' revision sheet says: users and designers."
      },
      {
       "type": "mcq",
       "q": "The principle of \"need to know\" should be adopted in programming to control access to system data by program units",
       "o": [
        "Information hiding",
        "Data corrupted",
        "Encapsulation",
        "Data representation"
       ],
       "a": 0,
       "why": "The slide \"Information hiding\" opens with this sentence, and ends: \"This is called information hiding\" (L8).",
       "ow": [
        null,
        "Data that is not hidden may be corrupted; that is the danger, not the principle.",
        "Encapsulation puts data and operations together in one unit. It is close, but the slide names the principle information hiding.",
        "Data representation is what may be changed safely when it is hidden; it is a benefit."
       ],
       "key": "The doctors' revision sheet says: Information hiding."
      },
      {
       "type": "mcq",
       "q": "Mathematical verification of software design correctness",
       "o": [
        "Is a difficult and low-price process",
        "Is an easy and expensive process",
        "Is an easy and not expensive process",
        "Is a difficult and expensive process"
       ],
       "a": 3,
       "why": "The slide says: \"Mathematical verification of software design correctness is a difficult and expensive process\" (L7, Design validation).",
       "ow": [
        "Difficult is right, but low-price is wrong: the slide says formal verification is expensive.",
        "Expensive is right, but easy is wrong: it needs a mathematical proof for each fragment.",
        "Both words are wrong. Easier, quicker and cheaper describe the informal argument, not the mathematical proof.",
        null
       ],
       "key": "The doctors' revision sheet says: is a difficult and expensive process."
      },
      {
       "type": "mcq",
       "q": "The process of establishing what services the system should provide and the constraints under which it must operate",
       "o": [
        "Requirements analysis and definition",
        "Design process",
        "Support process",
        "Test process"
       ],
       "a": 0,
       "why": "This is Definition 1 of the chapter: it \"is called requirements analysis and definition\" (L5).",
       "ow": [
        null,
        "Design decides HOW the services will be provided, after they are known.",
        "Support repairs defects and adds improvements after the software is in use.",
        "Testing looks for errors in a program that was already built."
       ],
       "key": "The doctors' revision sheet says: requirements analysis and definition."
      },
      {
       "type": "mcq",
       "q": "Support systems will generally include the",
       "o": [
        "Full software engineering life cycle",
        "Part of software engineering life cycle",
        "Small-scale support environments",
        "One scale support environment"
       ],
       "a": 0,
       "why": "The slide says: \"such support systems will generally include the full software engineering life cycle from early requirements through final test and field support\" (L3, Software Process Support).",
       "ow": [
        null,
        "The slide says the full life cycle, not a part of it.",
        "The slide says tools evolved from small private aids to LARGE-scale support environments.",
        "There is no \"one scale\" environment in the slides; it is an invented phrase."
       ],
       "key": "The doctors' revision sheet says: full software engineering life cycle."
      },
      {
       "type": "mcq",
       "q": "In the first phase of any distinct S/W life cycles, the user",
       "o": [
        "Defines only his requirements",
        "Defines his requirements, goals and constraints",
        "Only goals and constraints",
        "Only constraints"
       ],
       "a": 1,
       "why": "The slide says: \"In the first phase of any distinct S/W life cycles, the user defines his requirements, goals and constraints\" (L5).",
       "ow": [
        "The word \"only\" makes it wrong: goals and constraints are defined in the same phase.",
        null,
        "The requirements are missing, and they are the first thing the slide names.",
        "Requirements and goals are missing; constraints are one of three things."
       ],
       "key": "The doctors' revision sheet says: defines his requirements, goals and constraints."
      }
     ]
    },
    {
     "title": "Question 1 B · True and false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "A detailed design phase then produces the external module designs from which final implementation proceeds.",
       "a": 1,
       "why": "False. The slide says \"the INTERNAL module designs from which final implementation proceeds\" (L3, Design).",
       "ow": [
        "True is wrong because the interfaces between modules are fixed earlier; the detailed design works out the inside of each module.",
        null
       ],
       "key": "The doctors' revision sheet says: false (internal)."
      },
      {
       "type": "tf",
       "q": "Modularity defines how software systems shouldn't be structured.",
       "a": 1,
       "why": "False. \"Modularity defines how software systems SHOULD be structured\" (L3, Software design).",
       "ow": [
        "True is wrong because the paper added a \"not\". Modularity is a recommended design consideration.",
        null
       ],
       "key": "The doctors' revision sheet says: false (should)."
      },
      {
       "type": "tf",
       "q": "Software is reliable if it is correct and it meets its initial specifications and performs as specified.",
       "a": 0,
       "why": "True. It is the slide conclusion after the definition of software reliability (L3).",
       "ow": [
        null,
        "False is wrong because the three conditions are exactly those of the slide."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "The software requirements are generally produced by the system design activity.",
       "a": 0,
       "why": "True. It is the slide sentence (L3, System Design): the software is a part of a larger system that is designed first.",
       "ow": [
        null,
        "False is wrong although it sounds strange: here \"system design\" means dividing the whole system into hardware and software parts, which gives the software its requirements."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "Support systems will generally include the full software engineering life cycle from early requirements through early test and field support.",
       "a": 1,
       "why": "False. The slide says \"from early requirements through FINAL test and field support\" (L3, Software Process Support). One word was changed.",
       "ow": [
        "True is wrong because a full life cycle must reach the final test, not stop at an early one.",
        null
       ],
       "key": "The doctors' revision sheet says: false (final). The student mark on the photo says true: wrong."
      },
      {
       "type": "tf",
       "q": "Cost Effectiveness concerns the degree to which the total software development and operational costs which don't meet users' needs.",
       "a": 1,
       "why": "False. The slide says it concerns the degree to which the total costs \"MEET users' needs\" (L3, Cost Effectiveness).",
       "ow": [
        "True is wrong because the paper made the sentence negative.",
        null
       ],
       "key": "The doctors' revision sheet says: false (which meet)."
      },
      {
       "type": "tf",
       "q": "Data-flow diagram (DFD) document describes how data input is transformed to be output, with one stage in the diagram representing distinct transformation.",
       "a": 1,
       "why": "False. The slide says \"with EACH stage in the diagram representing distinct transformation\" (L7). One word was changed.",
       "ow": [
        "True is wrong because every bubble in the diagram is a transformation, not only one stage of it.",
        null
       ],
       "key": "The doctors' revision sheet says: false (each)."
      },
      {
       "type": "tf",
       "q": "A final validation step then assures that the completed product doesn't meets users' needs.",
       "a": 1,
       "why": "False. The slide says the final validation step \"assures that the completed product meets users' needs\" (L3, Validation).",
       "ow": [
        "True is wrong because the aim of validation is to show that the product does what the users need.",
        null
       ],
       "key": "The doctors' revision sheet says: false (meets)."
      },
      {
       "type": "tf",
       "q": "Software project management is the second layer of the software engineering process.",
       "a": 1,
       "why": "False. \"Software project management is the first layer of the software engineering process\" (L11): it covers the whole development from beginning to end.",
       "ow": [
        "True is wrong because the slide says first, not second. It starts before the technical work and ends when the software is retired.",
        null
       ],
       "key": "The doctors' revision sheet says: false (first)."
      },
      {
       "type": "tf",
       "q": "Software specification is part of this design process where the design is expressed in a low-level abstract way.",
       "a": 1,
       "why": "False. The slide says \"in a HIGH-level abstract way\" (L5, Introduction of Software Specifications).",
       "ow": [
        "True is wrong because low-level detail comes later, in the detailed design of each component.",
        null
       ],
       "key": "The doctors' revision sheet says: false (high)."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Describe the major stage of the testing process. <i>(5 marks)</i>",
       "ans": "Testing must proceed in stages, each a logical continuation of the previous one, because a large system cannot be tested as a single unit (L12). The stages:<br><br><b>1. Function testing (unit testing)</b><br>The functions making up a module are tested to ensure that they operate correctly. Each function should have a single, clearly defined specification and should not depend on other functions at the same level.<br><b>2. Module testing</b><br>A module is made up of a number of functions, which may cooperate with each other. A module should be tested as a stand-alone entity, without the presence of other system modules.<br><b>3. Sub-system testing</b><br>Modules are put together to form sub-systems. This test concentrates on the module interfaces, under the assumption that the modules themselves are correct.<br><b>4. System testing (integration testing)</b><br>Sub-systems are integrated to make up the entire system. It validates that the overall system provides the functions specified in the requirements, and that its dynamic characteristics match those in the requirements definition.<br><b>5. Acceptance testing</b><br>The system is tested with real data. It demonstrates errors in the system requirement definition, and may show that the system does not exhibit the expected performance and functionality.<br><br><b>Order:</b><pre>Function → Module → Sub-system\n         → System → Acceptance</pre>Function and module testing are done by the programming team; the later stages need a formally specified procedure in the project plan."
      },
      {
       "type": "written",
       "q": "<b>B)</b> List in details the different phases of the software life cycle. <i>(5 marks)</i>",
       "ans": "The software life cycle consists of <b>five phases</b> (L2):<br><br><b>1. Requirements analysis and definition</b><br>The services of the system, the constraints and the goals are defined by consultation with the system user. Once agreed, they must be defined in a manner understandable by both users and development staff.<br><b>2. System and software design</b><br>The requirements are partitioned to either hardware or software systems; this is system design. Software design represents the functions of each software system in a manner which may be readily transformed to one or more computer programs.<br><b>3. Implementation and unit testing</b><br>The design is realized as a set of programs or program units, written in an executable programming language. Unit testing verifies that each unit meets its specification.<br><b>4. System testing</b><br>The program units are integrated and tested as a complete system, to ensure that the software requirements have been met. Then the system is delivered to the customer.<br><b>5. Operation and maintenance</b><br>Normally the longest phase. The system is installed and put into practical use. Maintenance corrects errors not discovered earlier, improves the implementation of the units, and enhances the services as new requirements are perceived.<br><br><b>Figure (S/W life cycle):</b><pre>Requirements ←──────────┐\n   Design ←─────────────┤ Operations\n      Implementation ←──┤    and\n         Testing ←──────┘ Maintenance</pre>The arrows show that maintenance can send us back to any earlier phase."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Illustrate a Conceptual model of an electronic mail system. <i>(5 marks)</i>",
       "ans": "A conceptual model is a very high-level system view, showing the major services provided by the software and their relationship with each other. It is best expressed graphically (L5).<br><br><b>Fig. 10: conceptual model of an electronic mail system</b><pre>              ( User )\n ┌─────────┬──────┴─┬──────┬─────┐\nAcknow-  Forward   Send   File  Read\nledge     Mail     Mail   Mail  Mail\nMail       │       ↑ │     │     │\n │         │       │ │     │     │\n └─────────┴───────┘ │     └──┬──┘\n                     ↓        ↓\n         Communication   Document\n                System   Database\n                              ↑\n                         Delete Mail</pre><b>The links to draw</b><br>1. User to: Send Mail, File Mail, Read Mail, Acknowledge Mail, Forward Mail.<br>2. Send Mail to: Communication System.<br>3. Acknowledge Mail and Forward Mail to: Send Mail (both of them send a message).<br>4. File Mail to: Document Database.<br>5. Read Mail and Delete Mail to: Document Database.<br><br>In the slide figure Delete Mail is joined only to the document database, with no line from the user; the document database is written twice only to keep the lines short."
      },
      {
       "type": "written",
       "q": "<b>B)</b> Calculate for systems using the program complexity can be quantified using two types of measures: structural measures and text measures. Calculate W, E, the theoretical number of initial errors N0. <i>(5 marks)</i><br>Given that: Number of distinct operators n1 = 16. Number of distinct operands n2 = 24. Mc Cabe Cyclomatic number V(G) = 16. Number of loops P = 94. Constants: a = 0.559, b = 1.177.<br>You might use the following formulas:<pre>N0 = ((E)^(2/3) / 3000) (a W^b)\nW  = V(G) + P\nN1 = n1 log2 n1\nN2 = n2 log2 n2\nE  = (n1*N2*(N1+N2) log2(n1+n2)) / (2 n2)</pre>",
       "ans": "<b>Given:</b> n1 = 16, n2 = 24, V(G) = 16, P = 94, a = 0.559, b = 1.177 (L11).<br><br><b>1. W</b><br><code>W = V(G) + P = 16 + 94 = 110</code><br><br><b>2. N1 and N2</b><br><code>N1 = 16 × log2(16) = 16 × 4 = 64</code><br><code>N2 = 24 × log2(24) = 24 × 4.585 = 110.04</code><br><br><b>3. E</b><br><code>E = n1 × N2 × (N1 + N2) × log2(n1 + n2) / (2 × n2)</code><br><code>E = 16 × 110.04 × 174.04 × log2(40) / 48</code><br><code>E = 16 × 110.04 × 174.04 × 5.3219 / 48 = 33973.6</code><br><br><b>4. N0, the theoretical number of initial errors</b><br><code>N0 = (E^(2/3) / 3000) × (a × W^b)</code><br><code>E^(2/3) = 1048.97</code>, so <code>1048.97 / 3000 = 0.34966</code><br><code>a × W^b = 0.559 × 110^1.177 = 0.559 × 252.77 = 141.30</code><br><code>N0 = 0.34966 × 141.30 = 49.4</code>, about 49 errors<br><br>Calculator: log2(x) = log(x) / log(2). If N2 is rounded to 110, E becomes 33954 and N0 is 49.39: the difference is only rounding."
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Explain the formulation and description of software design stages. <i>(5 marks)</i>",
       "ans": "The formulation and description of a software design involves a number of different stages (L7, Top-down design):<br><br>1. <b>Study and understand the problem.</b> Without this understanding, effective design is impossible ‡.<br>2. <b>Identify gross features of at least one possible solution.</b><br>3. <b>Construct a data flow diagram</b> showing gross data transformations in the system.<br>4. <b>Construct a structure chart</b> showing the program units involved in the solution.<br>5. <b>Describe each abstraction</b> used in the solution in a description language.<br><br>Moving from the data flow diagram to the structure chart is a very important step: the aim is a design whose program units have a high degree of cohesion and a low degree of coupling.<br><br><b>Also on the slides</b> (Introduction, how the design is derived from the requirement definition): establish the sub-systems; decompose each into components and specify them; design each program as interacting sub components; refine each component; specify the algorithms in detail. The doctors' revision sheet of 2021 gives this second list under the same title, so write the five stages first and add these if you have time."
      },
      {
       "type": "written",
       "q": "<b>B)</b> Calculate the Effort if we assume that 310 FP are estimated in total and that average FP productivity based on past projects is 5.5 FP/ pm, calculate the overall effort for the project. <i>(5 marks)</i>",
       "ans": "<b>Rule</b> (L11, LOC and FP estimation): divide the total estimated function points by the average productivity.<br><br><code>Effort = total FP / (FP per pm)</code><br><code>Effort = 310 / 5.5 = 56.36 person-months</code>, about 56 person-months.<br><br><b>Units:</b> FP divided by (FP/pm) gives pm, person-months."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2021/2022",
   "meta": "1st term · 2 hours · 50 marks · CS 305 Software Engineering 1 (level 3) · Dr. Nora Niazy, Dr. Mohamed Awad",
   "note": "Typed from a scan. The right edge of page 1 is cut, but only the ends of a few header words and of two known sentences are lost (they were completed from the slides). No official answer key. The answers are ours, checked on the slides; the doctors' own revision sheets contain most of these questions with answers, and where they do the item says so. The file also holds handwritten answers by a student: true or false 3 is ticked there although the slide says internal, not external.",
   "sections": [
    {
     "title": "Question 1 A · Multiple choice",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The requirement should be validated with both the",
       "o": [
        "Users and designers",
        "Users and developer",
        "Users and programmer",
        "Programmer and designers"
       ],
       "a": 0,
       "why": "The slide says: \"The requirement should be validated with both the users and designers to assure they are both implementable and likely to produce the desired results\" (L3, Validation).",
       "ow": [
        null,
        "The slide names designers, not the developer: designers judge if the requirement can be implemented.",
        "The programmer writes code later; the slide names the users and the designers.",
        "The users are missing here, and they are the ones who know the desired results."
       ],
       "key": "The doctors' revision sheet says: users and designers."
      },
      {
       "type": "mcq",
       "q": "Data-flow diagram document describes",
       "o": [
        "Data input",
        "Sequencing information",
        "Control information",
        "Operations"
       ],
       "a": 0,
       "why": "The slide says the DFD document \"describes how data input is transformed to be output\" and that a DFD \"should not include control information or sequencing information\" (L7).",
       "ow": [
        null,
        "The slide says a DFD should not include sequencing information: it does not show the order of the steps.",
        "The slide says a DFD should not include control information; a flowchart shows control.",
        "The slide speaks of data input and its transformation. Operations are the methods of a class, in object-oriented design."
       ],
       "key": "The doctors' revision sheet says: data input."
      },
      {
       "type": "mcq",
       "q": "Top-down development requires that the program structure to be",
       "o": [
        "Partitions",
        "Hierarchical",
        "Tree",
        "Blocks"
       ],
       "a": 1,
       "why": "The slide says: \"Top-down development requires that the program structure to be hierarchical\" (L8, Programming Methodology).",
       "ow": [
        "Partitioning is something you do to requirements; the slide does not use it for the program structure here.",
        null,
        "A tree is how a structure chart is displayed (L7); the word the slide requires is hierarchical.",
        "Building blocks belong to bottom-up development, where small blocks build bigger ones."
       ],
       "key": "The doctors' revision sheet says: Hierarchical."
      },
      {
       "type": "mcq",
       "q": "Each program may then be designed in forms of",
       "o": [
        "Interacting sub components",
        "Interacting sub data",
        "Interacting sub function",
        "Interacting sub modules"
       ],
       "a": 0,
       "why": "The slide says: \"Each program may then be designed in forms of interacting sub components\" (L7, Introduction).",
       "ow": [
        null,
        "Data is what the components exchange; the slide does not split a program into sub data.",
        "A function is a smaller unit inside a component; the slide uses the word components.",
        "\"Modules\" is close in meaning, but the slide sentence says sub components."
       ],
       "key": "The doctors' revision sheet says: interacting sub components."
      },
      {
       "type": "mcq",
       "q": "A requirement is something that can be",
       "o": [
        "Tested",
        "Analyzed",
        "Validated",
        "Processed"
       ],
       "a": 0,
       "why": "Definition 2 on the slide: \"A requirement is something that can be tested\" (L5). A goal, such as \"user friendly\", is more general.",
       "ow": [
        null,
        "We do analyse requirements, but the definition on the slide uses the word tested.",
        "Requirements are validated with users and designers, but the definition itself says tested.",
        "Processing is what a program does to data, not to a requirement."
       ],
       "key": "The doctors' revision sheet says: Tested."
      },
      {
       "type": "mcq",
       "q": "Programs should be written so that they may be implemented under more than one computer / operating system configuration",
       "o": [
        "Program Portability",
        "Program design",
        "Program analyses",
        "Program tested"
       ],
       "a": 0,
       "why": "This is the first sentence of the slide \"Program Portability\" (L8): the more machines a system runs on, the greater its market.",
       "ow": [
        null,
        "Program design decides the structure of the program, not the machines it can run on.",
        "Program analysis examines the code; it says nothing about running on several systems.",
        "Testing looks for errors. A tested program can still be tied to one machine."
       ],
       "key": "The doctors' revision sheet says: Program Portability."
      },
      {
       "type": "mcq",
       "q": "The part of the validation process which is normally carried out during implementation and also, in a different from, when implementation is complete",
       "o": [
        "Program testing",
        "Program design",
        "Program portability",
        "Program analyses"
       ],
       "a": 0,
       "why": "The slide says: \"Program testing is that part of the validation process which is normally carried out during implementation and also, in a different form, when implementation is complete\" (L12). (The word \"from\" is a typing error for \"form\".)",
       "ow": [
        null,
        "Design comes before implementation, and it is what we validate, not a part of validation.",
        "Portability is a quality of the program: it can move to another machine.",
        "The slide sentence is about testing; it says that other techniques, such as inspection, are not widely used."
       ],
       "key": "The doctors' revision sheet says: Program testing."
      },
      {
       "type": "mcq",
       "q": "The process of establishing what services the system should provide and the constraints under which it must operate",
       "o": [
        "Requirements analysis and definition",
        "Design process",
        "Support process",
        "Test process"
       ],
       "a": 0,
       "why": "This is Definition 1 of the chapter: it \"is called requirements analysis and definition\" (L5).",
       "ow": [
        null,
        "Design decides HOW the services will be provided, after they are known.",
        "Support repairs defects and adds improvements after the software is in use.",
        "Testing looks for errors in a program that was already built."
       ],
       "key": "The doctors' revision sheet says: requirements analysis and definition."
      },
      {
       "type": "mcq",
       "q": "Support systems will generally include the",
       "o": [
        "Full software engineering life cycle",
        "Part of software engineering life cycle",
        "Small-scale support environments",
        "One scale support environment"
       ],
       "a": 0,
       "why": "The slide says: \"such support systems will generally include the full software engineering life cycle from early requirements through final test and field support\" (L3, Software Process Support).",
       "ow": [
        null,
        "The slide says the full life cycle, not a part of it.",
        "The slide says tools evolved from small private aids to LARGE-scale support environments.",
        "There is no \"one scale\" environment in the slides; it is an invented phrase."
       ],
       "key": "The doctors' revision sheet says: full software engineering life cycle."
      },
      {
       "type": "mcq",
       "q": "Structure charts describe",
       "o": [
        "Structure diagrams",
        "HIPO charts",
        "Programming system",
        "Informal notation"
       ],
       "a": 2,
       "why": "The slide says: \"Structure charts describe the programming system as a hierarchy of parts\" and display it graphically as a tree (L7).",
       "ow": [
        "Structure diagrams are another design notation in the same list, not what the chart describes.",
        "HIPO charts are another design notation in the same list.",
        null,
        "Informal notations, such as flowcharts, are what the slide calls inadequate for design."
       ],
       "key": "The doctors' revision sheet says: Programming system."
      }
     ]
    },
    {
     "title": "Question 1 B · True and false",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "Software is defined as computer programs, procedures, and possibly associated documentation and data pertaining to the operation of a computer system.",
       "a": 0,
       "why": "True. It is the IEEE definition on the slide (L1).",
       "ow": [
        null,
        "False is wrong because the definition really includes documentation and data, not programs only."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "The software process concerns those steps needed to produce a finished software product that both meets its requirements and satisfies the goals of software engineering.",
       "a": 0,
       "why": "True. It is the slide definition of the process of software engineering (L3).",
       "ow": [
        null,
        "False is wrong because both parts are in the slide: the requirements and the goals (correctness, usability, cost effectiveness)."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "A detailed design phase then produces the external module designs from which final implementation proceeds.",
       "a": 1,
       "why": "False. The slide says \"the INTERNAL module designs from which final implementation proceeds\" (L3, Design).",
       "ow": [
        "True is wrong because the interfaces between modules are fixed earlier; the detailed design works out the inside of each module.",
        null
       ],
       "key": "The doctors' revision sheet says: false (internal)."
      },
      {
       "type": "tf",
       "q": "The software requirements are generally produced by the system design activity.",
       "a": 0,
       "why": "True. It is the slide sentence (L3, System Design): the software is a part of a larger system that is designed first.",
       "ow": [
        null,
        "False is wrong although it sounds strange: here \"system design\" means dividing the whole system into hardware and software parts, which gives the software its requirements."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "Function-oriented software metrics are direct measures of software and the process by which it is developed.",
       "a": 1,
       "why": "False. Function-oriented metrics are INDIRECT measures; size-oriented metrics (lines of code) are the direct ones (L11).",
       "ow": [
        "True is wrong because this is the definition of size-oriented metrics. Function points measure functionality, which is not counted directly.",
        null
       ],
       "key": "The doctors' revision sheet says: false (indirect)."
      },
      {
       "type": "tf",
       "q": "Software specification is part of this design process where the design is expressed in a low-level abstract way.",
       "a": 1,
       "why": "False. The slide says \"in a HIGH-level abstract way\" (L5, Introduction of Software Specifications).",
       "ow": [
        "True is wrong because low-level detail comes later, in the detailed design of each component.",
        null
       ],
       "key": "The doctors' revision sheet says: false (high)."
      },
      {
       "type": "tf",
       "q": "Data-flow diagram (DFD) document describes how data input is transformed to be output, with one stage in the diagram representing distinct transformation.",
       "a": 1,
       "why": "False. The slide says \"with EACH stage in the diagram representing distinct transformation\" (L7). One word was changed.",
       "ow": [
        "True is wrong because every bubble in the diagram is a transformation, not only one stage of it.",
        null
       ],
       "key": "The doctors' revision sheet says: false (each)."
      },
      {
       "type": "tf",
       "q": "A final validation step then assures that the completed product doesn't meets users' needs.",
       "a": 1,
       "why": "False. The slide says the final validation step \"assures that the completed product meets users' needs\" (L3, Validation).",
       "ow": [
        "True is wrong because the aim of validation is to show that the product does what the users need.",
        null
       ],
       "key": "The doctors' revision sheet says: false (meets)."
      },
      {
       "type": "tf",
       "q": "Planning is a software project management activity that combines the measurement techniques and estimation methods with risk analysis, scheduling, and other decision-making activities.",
       "a": 0,
       "why": "True. It is the slide sentence of \"Software Project Planning\" (L11).",
       "ow": [
        null,
        "False is wrong because no word was changed; the false version says \"without risk analysis\"."
       ],
       "key": "The doctors' revision sheet says: true."
      },
      {
       "type": "tf",
       "q": "Abstraction and information hiding identify essential properties common to superficially different entities and make unessential information accessible.",
       "a": 1,
       "why": "False. The slide says \"make unessential information INACCESSIBLE\" (L3, Software design).",
       "ow": [
        "True is wrong because hiding means the unessential information cannot be reached.",
        null
       ],
       "key": "The doctors' revision sheet says: false (inaccessible)."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Explain in details the different phases of the software life cycle. <i>(5 marks)</i>",
       "ans": "The software life cycle consists of <b>five phases</b> (L2):<br><br><b>1. Requirements analysis and definition</b><br>The services of the system, the constraints and the goals are defined by consultation with the system user. Once agreed, they must be defined in a manner understandable by both users and development staff.<br><b>2. System and software design</b><br>The requirements are partitioned to either hardware or software systems; this is system design. Software design represents the functions of each software system in a manner which may be readily transformed to one or more computer programs.<br><b>3. Implementation and unit testing</b><br>The design is realized as a set of programs or program units, written in an executable programming language. Unit testing verifies that each unit meets its specification.<br><b>4. System testing</b><br>The program units are integrated and tested as a complete system, to ensure that the software requirements have been met. Then the system is delivered to the customer.<br><b>5. Operation and maintenance</b><br>Normally the longest phase. The system is installed and put into practical use. Maintenance corrects errors not discovered earlier, improves the implementation of the units, and enhances the services as new requirements are perceived.<br><br><b>Figure (S/W life cycle):</b><pre>Requirements ←──────────┐\n   Design ←─────────────┤ Operations\n      Implementation ←──┤    and\n         Testing ←──────┘ Maintenance</pre>The arrows show that maintenance can send us back to any earlier phase."
      },
      {
       "type": "written",
       "q": "<b>B)</b> What are the advantages of using formal specifications of software components? <i>(5 marks)</i>",
       "ans": "There are three advantages of using formal specifications of S/W components (L5):<br><br>1. Given a formal specification and a definition of the programming language semantics, it may be possible to <b>prove that a program meets its specification</b>.<br>2. Formal specifications can be <b>studied mathematically</b>, so that questions concerning, for example, the equivalence of specifications can be answered.<br>3. Formal specifications are <b>processable by computers</b>: software tools may be constructed to assist designers in the development, understanding and debugging of S/W specifications.<br><br><b>Definition:</b> formal specification means that the specification is expressed in a notation which is mathematically sound. Its main problem is that, for large systems, it is often very difficult to construct and to understand.<br><br>(The slide prints \"prosecutable\"; the word meant is \"processable\" ‡.)"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Illustrate a Conceptual model of an office system. <i>(5 marks)</i>",
       "ans": "A conceptual model is a very high-level system view, showing the major services provided by the software and their relationship with each other. It is best expressed graphically (L5).<br><br><b>Fig. 9: conceptual model of an office system</b> that provides electronic mail, spreadsheet, document preparation and information retrieval.<pre>              ( User )\n  ┌──────────┬──┴──────┬────────┐\nElectronic  Document  Spread-   │\n  Mail      Prepar-   sheet     │\n  │  │      ation      │        │\n  │  │         │       │        │\n  │  │         └───────┴────────┤\n  │  │                          ↓\n  │  │                 Information\n  │  └───────────┐       Retrieval\n  ↓              │              │\nCommunication    │              │\n  System         ↓              │\n  └───→ Database System ←───────┘</pre><b>The links to draw</b><br>1. User to: Electronic Mail, Document Preparation, Information Retrieval, Spreadsheet.<br>2. Electronic Mail to: Communication System and Database System.<br>3. Document Preparation to: Information Retrieval.<br>4. Spreadsheet to: Information Retrieval.<br>5. Communication System to: Database System.<br>6. Information Retrieval to: Database System.<br><br>The user is drawn as an ellipse at the top, every service as a rectangle, and the database system at the bottom, because the services store their data in it."
      },
      {
       "type": "written",
       "q": "<b>B)</b> Asses systems using the program complexity can be quantified using two types of measures: Structural measures and text measures. Calculate W, E, the theoretical number of initial errors N0. <i>(5 marks)</i><br>Given that: Number of distinct operators n1 = 16. Number of distinct operands n2 = 24. Mc Cabe Cyclomatic number V(G) = 16. Number of loops P = 94. Constants: a = 0.559, b = 1.177.<br>You might use the following formulas:<pre>N0 = ((E)^(2/3) / 3000) (a W^b)\nW  = V(G) + P\nN1 = n1 log2 n1\nN2 = n2 log2 n2\nE  = (n1*N2*(N1+N2) log2(n1+n2)) / (2 n2)</pre>",
       "ans": "<b>Given:</b> n1 = 16, n2 = 24, V(G) = 16, P = 94, a = 0.559, b = 1.177 (L11).<br><br><b>1. W</b><br><code>W = V(G) + P = 16 + 94 = 110</code><br><br><b>2. N1 and N2</b><br><code>N1 = 16 × log2(16) = 16 × 4 = 64</code><br><code>N2 = 24 × log2(24) = 24 × 4.585 = 110.04</code><br><br><b>3. E</b><br><code>E = n1 × N2 × (N1 + N2) × log2(n1 + n2) / (2 × n2)</code><br><code>E = 16 × 110.04 × 174.04 × log2(40) / 48</code><br><code>E = 16 × 110.04 × 174.04 × 5.3219 / 48 = 33973.6</code><br><br><b>4. N0, the theoretical number of initial errors</b><br><code>N0 = (E^(2/3) / 3000) × (a × W^b)</code><br><code>E^(2/3) = 1048.97</code>, so <code>1048.97 / 3000 = 0.34966</code><br><code>a × W^b = 0.559 × 110^1.177 = 0.559 × 252.77 = 141.30</code><br><code>N0 = 0.34966 × 141.30 = 49.4</code>, about 49 errors<br><br>Calculator: log2(x) = log(x) / log(2). If N2 is rounded to 110, E becomes 33954 and N0 is 49.39: the difference is only rounding."
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "<b>A)</b> Explain the major stages of the testing process. <i>(5 marks)</i>",
       "ans": "Testing must proceed in stages, each a logical continuation of the previous one, because a large system cannot be tested as a single unit (L12). The stages:<br><br><b>1. Function testing (unit testing)</b><br>The functions making up a module are tested to ensure that they operate correctly. Each function should have a single, clearly defined specification and should not depend on other functions at the same level.<br><b>2. Module testing</b><br>A module is made up of a number of functions, which may cooperate with each other. A module should be tested as a stand-alone entity, without the presence of other system modules.<br><b>3. Sub-system testing</b><br>Modules are put together to form sub-systems. This test concentrates on the module interfaces, under the assumption that the modules themselves are correct.<br><b>4. System testing (integration testing)</b><br>Sub-systems are integrated to make up the entire system. It validates that the overall system provides the functions specified in the requirements, and that its dynamic characteristics match those in the requirements definition.<br><b>5. Acceptance testing</b><br>The system is tested with real data. It demonstrates errors in the system requirement definition, and may show that the system does not exhibit the expected performance and functionality.<br><br><b>Order:</b><pre>Function → Module → Sub-system\n         → System → Acceptance</pre>Function and module testing are done by the programming team; the later stages need a formally specified procedure in the project plan."
      },
      {
       "type": "written",
       "q": "<b>B)</b> Calculate the Effort if we assume that 330 FP are estimated in total and that average FP productivity based on past projects is 5.5 FP/ pm, calculate the overall effort for the project. <i>(5 marks)</i>",
       "ans": "<b>Rule</b> (L11, LOC and FP estimation): divide the total estimated function points by the average productivity.<br><br><code>Effort = total FP / (FP per pm)</code><br><code>Effort = 330 / 5.5 = 60 person-months</code>.<br><br><b>Units:</b> FP divided by (FP/pm) gives pm, person-months."
      }
     ]
    }
   ]
  }
 ]
};
