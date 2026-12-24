// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.se = {
 "1": [
  {
   "q": "A chat application needs a new feature after its market changes, two years after delivery. Which fundamental activity is this?",
   "o": [
    [
     "Specification",
     "Specification defines the software to be produced and its constraints before it is built."
    ],
    [
     "Validation",
     "Validation checks the software against what the customer requires. It does not add features."
    ],
    [
     "Development",
     "Development is the first design and programming of the software, before it is in use."
    ],
    [
     "Evolution",
     "Correct. Evolution modifies the software to reflect changing customer and market requirements."
    ]
   ],
   "a": 3
  },
  {
   "q": "An application moves from Windows to Linux easily, but adding any feature to it breaks other parts. Which aspects are strong and weak?",
   "o": [
    [
     "Transitional is strong, maintenance is weak",
     "Correct. Moving between platforms is transitional. Being hard to change is a maintenance problem."
    ],
    [
     "Maintenance is strong, transitional is weak",
     "It is reversed: the move to Linux was easy, and the changes were the hard part."
    ],
    [
     "Operational is strong, transitional is weak",
     "Moving between platforms is exactly the transitional aspect, and here it works well."
    ],
    [
     "Transitional is strong, operational is weak",
     "Nothing is said about bad speed, wrong results or poor security, so operation is not the problem."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which pair has <b>one operational</b> and <b>one maintenance</b> criterion?",
   "o": [
    [
     "portability and adaptability",
     "Both of them are transitional: they describe moving to other platforms and environments."
    ],
    [
     "safety and modularity",
     "Correct. Safety is on the operational list and modularity is on the maintenance list."
    ],
    [
     "security and usability",
     "Both of them are operational, so there is no maintenance criterion in the pair."
    ],
    [
     "reusability and scalability",
     "Reusability is transitional. Only scalability is a maintenance criterion here."
    ]
   ],
   "a": 1
  },
  {
   "q": "Software sends the readings of many temperature sensors to another system that processes them. Its application type is:",
   "o": [
    [
     "batch processing system",
     "A batch system is a business system that processes large batches of inputs into outputs."
    ],
    [
     "embedded control system",
     "An embedded system controls and manages a hardware device. Here the data is only collected and sent."
    ],
    [
     "data collection system",
     "Correct. It collects data from its environment using a set of sensors and sends it for processing."
    ],
    [
     "system for modeling and simulation",
     "That type models physical processes with many interacting objects. No model is built here."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the main advantage of a <b>minimum of interactions</b> between the parts after decomposition?",
   "o": [
    [
     "Each part can be solved independently",
     "Correct. The slide says it minimizes interactions \"to ensure independent solutions\"."
    ],
    [
     "The parts need no combining at the end",
     "The solutions of the smaller problems must still be combined to solve the whole problem."
    ],
    [
     "The irrelevant details are omitted from the start",
     "Omitting irrelevant details is abstraction, which is the other technique."
    ],
    [
     "The program no longer needs any testing",
     "Every part is still tested. Decomposition manages complexity and does not remove errors."
    ]
   ],
   "a": 0
  },
  {
   "q": "The slides show a long-lifetime system whose development costs 100 units. About how much does its evolution cost?",
   "o": [
    [
     "40 units",
     "40 is the testing percentage of a normal project, not the evolution cost of a long-lifetime system."
    ],
    [
     "60 units",
     "60 is the development percentage of a normal project. In long-lifetime systems evolution costs more than development."
    ],
    [
     "100 units",
     "That would make both equal, but the evolution bar in the slide is about three times as long."
    ],
    [
     "300 units",
     "Correct. The bar goes from 100 to 400, so evolution is about three times the development."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which method do the slides advise for a <b>safety critical control system</b>?",
   "o": [
    [
     "A series of quick prototypes",
     "A series of prototypes is the advice for games, where the feel of the product matters."
    ],
    [
     "A complete and analyzable specification",
     "Correct. Such systems need a complete specification that can be analyzed before building."
    ],
    [
     "The same method as every other project",
     "The slides say different techniques fit different types of system, so no single method is best."
    ],
    [
     "Coding first and writing documents later",
     "This is the undisciplined way that led to the software crisis, not advice of the slides."
    ]
   ],
   "a": 1
  },
  {
   "q": "\"Different computers, different platforms, different support systems.\" Which challenge is this?",
   "o": [
    [
     "Trust",
     "Trust is about showing users that software in their daily life can be relied on."
    ],
    [
     "Delivery",
     "Delivery is about shorter time without compromising quality."
    ],
    [
     "Heterogeneity",
     "Correct. The software needs to cope with this variability of environments."
    ],
    [
     "Evolution",
     "Evolution is one of the four process activities, not one of the three challenges."
    ]
   ],
   "a": 2
  },
  {
   "q": "In which view of a software process are the activities seen as <b>transformations of information</b>?",
   "o": [
    [
     "Dataflow",
     "Correct. The dataflow view asks how the input is transformed into output."
    ],
    [
     "Workflow",
     "In the workflow view the activities are human actions with inputs, outputs and dependencies."
    ],
    [
     "Role/action",
     "The role/action view describes the role of the people involved in each step."
    ],
    [
     "Waterfall",
     "Waterfall is a process model with ordered phases. It is not one of the three example views."
    ]
   ],
   "a": 0
  },
  {
   "q": "An appointments system for dentists, sold to any clinic that wants it, is a customized product.",
   "o": [
    [
     "True",
     "A specific market is not a specific customer. Any clinic can buy it, so it is generic."
    ],
    [
     "False",
     "Correct. The slides use this very example under generic products."
    ]
   ],
   "a": 1
  },
  {
   "q": "The maintainability of software matters because change is inevitable in a changing business environment.",
   "o": [
    [
     "True",
     "Correct. The older slides call it a critical attribute for exactly this reason."
    ],
    [
     "False",
     "Software change is described as an inevitable requirement, so the sentence agrees with the slides."
    ]
   ],
   "a": 0
  },
  {
   "q": "A student writes 200 lines alone in two days to solve one homework task. Why is this called programming rather than software engineering?",
   "o": [
    [
     "Because the program has no graphical interface",
     "An interface makes no difference. Many large engineered systems have no graphical interface."
    ],
    [
     "Because software engineering never includes any coding",
     "Coding is a proper part of software engineering when it follows engineering standards."
    ],
    [
     "Because the code was not tested or debugged",
     "The question does not say this, and programming does include testing individual components."
    ],
    [
     "Because the scope is narrow and the time is short",
     "Correct. One specific task in days is programming. A whole system and lifecycle over months is engineering."
    ]
   ],
   "a": 3
  }
 ],
 "2": [
  {
   "q": "Requirements are stable, well understood and will hardly change. The team is small and the project is well defined. Which model fits best by the slides?",
   "o": [
    [
     "Waterfall",
     "Correct. It is linear and suits well-defined projects with stable requirements."
    ],
    [
     "Agile",
     "Agile suits dynamic projects where requirements change and continuous feedback is crucial."
    ],
    [
     "Spiral",
     "Spiral is beneficial for large, complex projects with risks. This one is small and clear."
    ],
    [
     "Prototyping",
     "A prototype helps when requirements are incomplete or solutions are unclear, which is not the case."
    ]
   ],
   "a": 0
  },
  {
   "q": "A huge defence system has many technical unknowns, and a failure would be very costly. Which model puts this concern at its centre?",
   "o": [
    [
     "Classical waterfall",
     "It assumes no errors are made and has no step for analyzing risks."
    ],
    [
     "Evolutionary",
     "It grows by versions, but it has no quadrant for risk assessment and reduction."
    ],
    [
     "Agile",
     "Its control mechanism is feedback from people, not a detailed analysis of each risk."
    ],
    [
     "Spiral",
     "Correct. Risk assessment and reduction is a full quadrant in every loop, and it suits large projects."
    ]
   ],
   "a": 3
  },
  {
   "q": "Put these in the order of the V-model's right side, <b>from the bottom up</b>:",
   "o": [
    [
     "unit, system, integration, acceptance",
     "Integration comes before the system test, because parts are joined before the whole is tested."
    ],
    [
     "unit, integration, system, acceptance",
     "Correct. From the code up: unit test, integration test, system test, acceptance test."
    ],
    [
     "acceptance, system, integration, unit",
     "This is the order from the top down. The question asks from the bottom up."
    ],
    [
     "integration, unit, system, acceptance",
     "Units must be tested alone before they are joined, so the unit test is first."
    ]
   ],
   "a": 1
  },
  {
   "q": "A payroll system for a company cost $80,000 to develop. By the slide's factor, about how much may its maintenance cost?",
   "o": [
    [
     "$20,000 to $40,000",
     "This divides by 4 and by 2. The slide says maintenance is more than the development cost."
    ],
    [
     "about $80,000",
     "Equal costs would be a factor of 1. The slide gives a factor of 2 to 4."
    ],
    [
     "$160,000 to $320,000",
     "Correct. 2 × 80,000 = 160,000 and 4 × 80,000 = 320,000."
    ],
    [
     "about $10,700,000",
     "This uses the avionics ratio 4000/30, which is an extreme example and not the general factor."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the real difference between a prototype and the first version in the evolutionary model?",
   "o": [
    [
     "The prototype is a crude toy, the first version is a working part of the system",
     "Correct. The evolutionary version keeps growing into the final system."
    ],
    [
     "The prototype is delivered as the final system, the first version is thrown away",
     "It is reversed. The version is kept and improved, and the prototype is only a crude model."
    ],
    [
     "The prototype is made after testing, the first version is made before it",
     "In the prototyping figure, prototyping comes before development and test."
    ],
    [
     "The prototype never reaches the customer, the first version does",
     "Customer evaluation is a step in the prototyping loop, so the customer does see it."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the relative costs of Fig. 4, which system type spends the <b>same</b> percentage on implementation and on testing?",
   "o": [
    [
     "Command and control systems",
     "They have 20% for implementation and 34% for testing, so the two are not equal."
    ],
    [
     "Space borne systems",
     "They have 20% for implementation and 46% for testing, more than double."
    ],
    [
     "Scientific systems",
     "They are close but not equal: 26% for implementation and 30% for testing."
    ],
    [
     "Business systems",
     "Correct. Both are 28%, and requirements and design take the other 44%."
    ]
   ],
   "a": 3
  },
  {
   "q": "A maintenance team changes a program because the tax law changed. According to the slides, this shows that maintenance cost is high mainly because of:",
   "o": [
    [
     "errors left by the programmers",
     "The slide says directly that the high cost is not due to system errors."
    ],
    [
     "changing system requirements",
     "Correct. The environment changed, so the requirements changed, and the system must follow."
    ],
    [
     "the price of new hardware",
     "Hardware is not mentioned as a cause of the maintenance cost, and nothing was bought here."
    ],
    [
     "the length of the coding phase",
     "Coding is one of the smallest parts of the cost in Fig. 4, and it was finished before."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which list is the <b>extreme programming cycle</b> in the right order?",
   "o": [
    [
     "Deliver a release, select a user story, evaluate the version, divide into tasks",
     "A release cannot be delivered before a story is selected and divided into tasks."
    ],
    [
     "Divide into tasks, select a user story, deliver a release, evaluate the version",
     "The story must be selected first, because the tasks are parts of it."
    ],
    [
     "Select a user story, divide it into tasks, deliver a release, evaluate the version",
     "Correct. These are the four steps of the cycle, and then a new story is selected."
    ],
    [
     "Select a user story, evaluate the version, divide it into tasks, deliver a release",
     "Evaluation is the last step. There is no version to evaluate before the release."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the V-model, acceptance tests are performed by the programmers to find faults in the code.",
   "o": [
    [
     "True",
     "Two errors: the customers perform them, and faults of writing code are the job of unit testing."
    ],
    [
     "False",
     "Correct. The customers perform them, to ensure the product meets the business requirements."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the spiral model, each loop represents one phase of the software process.",
   "o": [
    [
     "True",
     "Correct. For example, the innermost loop may be the feasibility study and the next one requirements specification."
    ],
    [
     "False",
     "Do not confuse the loop with the quadrant: the loop is a phase, and it is split into four quadrants."
    ]
   ],
   "a": 0
  },
  {
   "q": "A manager reuses ready-made commercial packages and only sets their options for the company. Which process type is this?",
   "o": [
    [
     "Integration and configuration",
     "Correct. The system is assembled from existing configurable components (COTS)."
    ],
    [
     "Plan-driven",
     "Plan-driven means separate phases of specification and development, not ready-made parts."
    ],
    [
     "Incremental",
     "Incremental interleaves specification, development and validation to build versions."
    ],
    [
     "Extreme programming",
     "XP builds the code story by story in small releases. Here almost nothing is programmed."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the Agile model, what is the relation between release 3 and release 2 of the same product?",
   "o": [
    [
     "Release 3 starts again from an empty project",
     "Starting again would lose the earlier work. Agile releases are incremental, one on top of the other."
    ],
    [
     "Release 3 is only a paper plan for release 2",
     "A release is tested working software, not a plan, and it comes after release 2."
    ],
    [
     "Release 3 is tested only if release 2 had bugs",
     "Each release is tested, whatever the result of the one before it."
    ],
    [
     "Release 3 is built on the functionalities of release 2",
     "Correct. Every release is built on the previous one, and each one is tested before it is released."
    ]
   ],
   "a": 3
  }
 ],
 "3": [
  {
   "q": "Which pair is one goal and one principle, in this order?",
   "o": [
    [
     "Usability, validation",
     "Usability is a goal, but validation is an activity."
    ],
    [
     "Correctness, process support",
     "Correct. Correctness is on the goals face and process support on the principles face."
    ],
    [
     "Software design, usability",
     "The order is reversed: software design is the principle and usability is the goal."
    ],
    [
     "Support, system design",
     "System design is a principle, but support is an activity, not a goal."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the usual result of freezing the hardware design before the software design is completed?",
   "o": [
    [
     "The software requirements never change",
     "Requirements still change; the slides call them fluid by nature."
    ],
    [
     "The hardware must be rebuilt every time",
     "The hardware is frozen, so the changes go elsewhere."
    ],
    [
     "The system design activity is not needed",
     "System design is still what divides the system and produces the requirements."
    ],
    [
     "Late system changes are implemented in the software",
     "Correct. The slide says late systems changes must then be implemented in the software."
    ]
   ],
   "a": 3
  },
  {
   "q": "Both new hardware and new software are required for a product. What do the slides recommend?",
   "o": [
    [
     "Finish the hardware first, then start the software",
     "This is the common practice that pushes late changes into the software."
    ],
    [
     "Always use the software-first philosophy",
     "Software-first may fit some systems, but not when both products are new."
    ],
    [
     "A coordinated and concurrent hardware and software design",
     "Correct. The two designs go on at the same time and are coordinated."
    ],
    [
     "Buy ready components and skip the design",
     "Reuse helps productivity, but the slides do not say to skip design."
    ]
   ],
   "a": 2
  },
  {
   "q": "What must an organization add to move from level 3 (defined) to level 4 (managed) in Fig. 2?",
   "o": [
    [
     "Process measurement",
     "Correct. In the figure, \"Process Measurement\" stands between Defined and Managed."
    ],
    [
     "Process definitions",
     "Process definitions move an organization from level 2 to level 3."
    ],
    [
     "Basic management control",
     "Basic management control moves it from level 1 to level 2."
    ],
    [
     "Process control",
     "Process control moves it from level 4 to level 5."
    ]
   ],
   "a": 0
  },
  {
   "q": "Establishing a software engineering process group is a mark of which maturity level?",
   "o": [
    [
     "Repeatable",
     "Repeatable has basic project controls, but no mechanism for organizational learning."
    ],
    [
     "Defined",
     "Correct. Level 3 establishes the group, defines key activities, and introduces methods."
    ],
    [
     "Managed",
     "Managed is marked by process measurements for quality and productivity."
    ],
    [
     "Initial",
     "Initial is ad hoc, without formalized procedures."
    ]
   ],
   "a": 1
  },
  {
   "q": "In a sample of 200 projects with the same distribution as the SEI data, about how many would be at level 1?",
   "o": [
    [
     "28",
     "28 is 14% of 200, which is the share of level 2, not level 1."
    ],
    [
     "142",
     "142 is 85% of the original 167 projects, not of 200."
    ],
    [
     "170",
     "Correct. About 85% were at level 1, and 0.85 × 200 = 170."
    ],
    [
     "198",
     "198 is 99% of 200: levels 1 and 2 together."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which sentence is one of the five guidelines for effective software process management?",
   "o": [
    [
     "Software professionals own the process and improve it alone",
     "The slide says management owns the process and only it can initiate continuing improvement."
    ],
    [
     "Process improvement should wait until the project ends",
     "It must be treated as a priority activity with dedicated resources."
    ],
    [
     "Traditional management methods can never be used in software",
     "They can be applied to the many routine activities of development."
    ],
    [
     "Quality depends on the skill, support, training, and motivation of the professionals",
     "Correct. This is the first guideline on the slide."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why does the reuse of old designs improve quality, according to the slides?",
   "o": [
    [
     "The reused designs were previously validated",
     "Correct. Large amounts of previously validated designs are incorporated."
    ],
    [
     "Reused designs never need any standards",
     "The slide says reuse is limited by the availability of standards and support systems."
    ],
    [
     "Reuse removes the need for requirements",
     "Nothing in the slides removes the requirements activity."
    ],
    [
     "Old designs are always shorter",
     "Length is not mentioned; validation and productivity are the reasons."
    ]
   ],
   "a": 0
  },
  {
   "q": "A program has a correct specification and a correct design, but one part of the design was never coded. Which aspect of reliable software is broken?",
   "o": [
    [
     "The environment and specification",
     "The specification is given as correct, so this aspect is satisfied."
    ],
    [
     "The design",
     "The design is correct and complete; the missing part is only in the code."
    ],
    [
     "The implementation",
     "Correct. All parts of the design should actually be implemented."
    ],
    [
     "The documentation",
     "Documentation describes the facilities; the problem here is missing code."
    ]
   ],
   "a": 2
  },
  {
   "q": "How have software tools evolved, according to the slides?",
   "o": [
    [
     "From team environments to private aids",
     "This is the reverse of the slide sentence."
    ],
    [
     "From small private aids to large-scale support environments",
     "Correct. They now give full interactive support to entire development teams."
    ],
    [
     "From adaptive environments to macro generators",
     "Macro generators are an old form of reuse; adaptive environments are the expected future."
    ],
    [
     "From automated tools to manual methods",
     "The slides expect more automation, not less."
    ]
   ],
   "a": 1
  },
  {
   "q": "The SEI framework was originally developed to",
   "o": [
    [
     "certify university courses in software engineering",
     "The SEI is at a university, but the framework assesses software organizations."
    ],
    [
     "choose between the waterfall and the spiral model",
     "Model selection depends on the product and the organization; it is another topic."
    ],
    [
     "measure the size of programs in lines of code",
     "Size measures belong to software metrics, not to process maturity."
    ],
    [
     "help the U.S. Department of Defense evaluate software vendors",
     "Correct. That was the first aim; later it also showed the progress of the profession."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which sentence about software evolution agrees with the slides?",
   "o": [
    [
     "Large systems exist in an environment subject to constant changes",
     "Correct. That is why they are not static objects and need maintenance."
    ],
    [
     "Large systems are static objects after delivery",
     "The slide says the opposite: they are not static objects."
    ],
    [
     "Maintenance only corrects errors",
     "It also reflects environmental changes, by system releases."
    ],
    [
     "A system is never discarded",
     "The slide says we either change the software or discard it."
    ]
   ],
   "a": 0
  }
 ],
 "4": [
  {
   "q": "Which tool does the slide connect to the Operate stage?",
   "o": [
    [
     "Maven",
     "Maven is drawn on the Build stage, together with sbt."
    ],
    [
     "Ansible",
     "Correct. Operate has Chef, Ansible and Kubernetes."
    ],
    [
     "Selenium",
     "Selenium is a testing tool, drawn on Test with JUnit."
    ],
    [
     "Splunk",
     "Splunk is drawn on Monitor, with Nagios and Datadog."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which stage of the DevOps loop has no tool drawn on the slide?",
   "o": [
    [
     "Release",
     "Release has two tools: Jenkins and Codeship."
    ],
    [
     "Monitor",
     "Monitor has three tools: Nagios, Splunk and Datadog."
    ],
    [
     "Plan",
     "Correct. No line leaves the Plan band; all the other seven stages have tools."
    ],
    [
     "Code",
     "Code has three tools: Confluence, Jira and Git."
    ]
   ],
   "a": 2
  },
  {
   "q": "A team adds automatic deployment and server monitoring to its work, so operations moves as fast as development. By the comparison table, the team moved",
   "o": [
    [
     "from Agile towards DevOps",
     "Correct. Agility in both development and operations with a need for automation is the DevOps column."
    ],
    [
     "from DevOps towards Agile",
     "It is the opposite: Agile has agility only in development, and the team just extended it to operations."
    ],
    [
     "from Agile Scrum to Agile Kanban",
     "Both are Agile practices for development; neither one covers deployment and monitoring here."
    ],
    [
     "from Git to GitHub",
     "That change is about where the code is stored, not about operations."
    ]
   ],
   "a": 0
  },
  {
   "q": "\"The product should later support fingerprint readers, although nobody needs them now.\" In which part of the SRS does this belong, by the lecture slides?",
   "o": [
    [
     "Functional requirements",
     "A functional requirement is needed in this version; the sentence says nobody needs it now."
    ],
    [
     "Non-functional requirements",
     "It names a new device, not a quality such as portability or usability."
    ],
    [
     "Response to undesired events",
     "This is a property of a good SRS about errors, not a place for future devices."
    ],
    [
     "Goals of implementation",
     "Correct. New devices to be supported in the future are one of the examples of this section."
    ]
   ],
   "a": 3
  },
  {
   "q": "\"The system shall be fast and easy.\" Which property of a good SRS does this requirement break most directly?",
   "o": [
    [
     "Black-box view",
     "It does not say how to build anything, so the black-box view is not broken."
    ],
    [
     "Verifiable",
     "Correct. There is no measurable limit, so nobody can test whether the system passes."
    ],
    [
     "Response to undesired events",
     "The sentence is not about errors or undesired events at all."
    ],
    [
     "Structured",
     "Structure is about how the whole document is organized, not about one vague sentence."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the SRS template, which part is written in plain English mainly for the customer?",
   "o": [
    [
     "Section 3, Specific Requirements",
     "Section 3 holds the detailed specification written for the developers."
    ],
    [
     "Section 4, Analysis Models",
     "Section 4 lists the sequence, data flow and state-transition diagrams."
    ],
    [
     "Section 2, The Overall Description",
     "Correct. It gives the background and tells the requirements in the language of the customer."
    ],
    [
     "Appendix B, Data Dictionary",
     "The data dictionary defines data items; it is supporting information."
    ]
   ],
   "a": 2
  },
  {
   "q": "The developers like SQL Server and write in the SRS that it must be used, although the customer never asked. The template calls this",
   "o": [
    [
     "a design choice, not a requirement",
     "Correct. Only customer-specified systems belong in the software interfaces section."
    ],
    [
     "a software interface requirement",
     "It would be one only if the customer required SQL Server."
    ],
    [
     "an assumption or dependency",
     "An assumption is a factor outside our control that may change the SRS, not a preference of the team."
    ],
    [
     "a site adaptation requirement",
     "Site adaptation is about what must change at the customer's location before installation."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which section of the lab's LibrarySys SRS holds \"Only users authenticated with the 'Librarian' role can modify or delete book inventory records\"?",
   "o": [
    [
     "1. Introduction, Scope",
     "The scope says what the product is: a web portal for students and staff."
    ],
    [
     "2. Overall Description, Constraints",
     "The constraint there is running on any modern browser without external plugins."
    ],
    [
     "3.1 Functional Requirements",
     "REQ-01 and REQ-02 are there: the borrowing limit and the email reminder."
    ],
    [
     "3.2 Non-Functional Requirements",
     "Correct. It is SEC-01, a security quality, listed next to PERF-01."
    ]
   ],
   "a": 3
  },
  {
   "q": "A column of a Requirements Traceability Matrix called \"Test\" is empty for REQ-05. What does this tell the team?",
   "o": [
    [
     "REQ-05 is a non-functional requirement",
     "The matrix follows both kinds; an empty cell says nothing about the kind."
    ],
    [
     "No test covers REQ-05 yet",
     "Correct. The matrix shows whether every requirement was followed to its end, so the gap is visible."
    ],
    [
     "REQ-05 was refused by the customer",
     "Approval is recorded in the document approval table, not by an empty test cell."
    ],
    [
     "REQ-05 has been verified",
     "It is the reverse: with no test there is no evidence that it was verified."
    ]
   ],
   "a": 1
  },
  {
   "q": "A full decision table has 8 rules. Two pairs of rules can each be merged into one rule, and the other rules cannot be merged. How many rules has the simplified table?",
   "o": [
    [
     "4",
     "4 would need every rule to be merged with a partner; here only two pairs are."
    ],
    [
     "7",
     "7 is the result of merging only one pair; there are two pairs."
    ],
    [
     "6",
     "Correct. Each merged pair removes one column: 8 - 2 = 6."
    ],
    [
     "2",
     "2 counts the merged pairs only and forgets the four rules that stayed alone."
    ]
   ],
   "a": 2
  },
  {
   "q": "Regulators and payment gateways in the ride-sharing example are",
   "o": [
    [
     "secondary stakeholders",
     "Correct. They have an interest in the app but do not use its ride service themselves."
    ],
    [
     "primary stakeholders",
     "The primary ones on the slide are the riders and the drivers."
    ],
    [
     "members of the development team",
     "The development team is engineers, designers, testers and managers who build the system."
    ],
    [
     "not stakeholders at all",
     "An indirect interest is enough to be a stakeholder, by the definition."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which list is the one the template asks for under each functional requirement?",
   "o": [
    [
     "Purpose, scope, definitions, references, overview",
     "These are the subsections of section 1, the Introduction."
    ],
    [
     "Performance, reliability, availability, security",
     "These are headings of the non-functional requirements, section 3.5."
    ],
    [
     "Date, description, author, comments",
     "These are the columns of the revision history table."
    ],
    [
     "Introduction, inputs, processing, outputs, error handling",
     "Correct. Sections 3.2.1.1 to 3.2.1.5 of the template are exactly these five."
    ]
   ],
   "a": 3
  }
 ],
 "5": [
  {
   "q": "Why are non-functional requirements particularly likely to change?",
   "o": [
    [
     "Because users never state them",
     "The slides do not say this; the reason given is technology."
    ],
    [
     "Because they describe the services",
     "Services are the functional requirements."
    ],
    [
     "Because hardware technology changes during and after development",
     "Correct. The hardware at the end is likely more powerful, and it keeps evolving."
    ],
    [
     "Because they are written in the glossary",
     "They have their own part of the document; the glossary holds terms."
    ]
   ],
   "a": 2
  },
  {
   "q": "A definition states: pre: n >= 0; post: r * r &lt;= n &lt; (r+1) * (r+1). It says nothing about how r is computed. This is",
   "o": [
    [
     "an operational specification",
     "An operational specification would describe the transformation explicitly."
    ],
    [
     "an interface specification",
     "Correct. It gives only input and output constraints (pre and post-conditions)."
    ],
    [
     "an axioms part of a stack",
     "Axioms define the behavior of the operations of a data type by equations between them."
    ],
    [
     "a conceptual model",
     "A conceptual model is a high-level view of the services, usually a drawing."
    ]
   ],
   "a": 1
  },
  {
   "q": "An applicative language, as described in the slides, has",
   "o": [
    [
     "loops and assignments only",
     "These belong to languages like Pascal, not to applicative languages."
    ],
    [
     "tables with common keys",
     "Tables with common keys belong to the relational model of data."
    ],
    [
     "no conditional expressions",
     "Conditional expressions are one of the two things it does have."
    ],
    [
     "recursive functions and conditional expressions",
     "Correct. These are its only control mechanisms (the slide prints \"appreciative\")."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which advantage of formal specification lets us answer \"do these two specifications mean the same thing?\"",
   "o": [
    [
     "They can be studied mathematically",
     "Correct. The slide gives the equivalence of specifications as the example."
    ],
    [
     "They are easy to construct for large systems",
     "This is false: difficulty for large systems is their fundamental problem."
    ],
    [
     "They are written by the user",
     "Specifications are intended for the designer, not written by the user."
    ],
    [
     "They need no semantics",
     "Both syntax and semantics must be formally designed."
    ]
   ],
   "a": 0
  },
  {
   "q": "For a large system, what is the right order of the three design stages?",
   "o": [
    [
     "Detailed design, component specification, high-level design",
     "Detailed design is the last stage, because it is close to code."
    ],
    [
     "High-level design, detailed design, component specification",
     "The components must be specified before we show how they are related."
    ],
    [
     "Component specification, high-level design, detailed design",
     "Correct. First specify, then relate the components, then detail each one."
    ],
    [
     "Component specification, detailed design, high-level design",
     "The relations between components come before the inside of each."
    ]
   ],
   "a": 2
  },
  {
   "q": "When may the software specification and the requirement definition well be equivalent?",
   "o": [
    [
     "When the system is very large",
     "In large systems a service usually needs several components, so they differ."
    ],
    [
     "When each component corresponds to one user service",
     "Correct. The slide calls it a one-to-one relationship."
    ],
    [
     "When both are written in natural language",
     "The language does not decide it; the relation of components to services does."
    ],
    [
     "When there is no user",
     "Without a user there would be no services to define."
    ]
   ],
   "a": 1
  },
  {
   "q": "A writer says \"record\", and the reader understands something else. Which inadequacy of unstructured paragraphs is this?",
   "o": [
    [
     "Reliance on shared linguistic experience",
     "Correct. The writer assumes that the terms mean the same to the reader."
    ],
    [
     "Over-flexibility",
     "Over-flexibility means related requirements are expressed in different ways."
    ],
    [
     "Ineffective partitioning",
     "That is about finding the effect of a change among all requirements."
    ],
    [
     "Inability to express the functional architecture",
     "That is about describing activities and interacting entities clearly."
    ]
   ],
   "a": 0
  },
  {
   "q": "What is the problem of a binary relational definition of a database compared with a relational one?",
   "o": [
    [
     "It is less general",
     "Its greater generality is its advantage."
    ],
    [
     "It can be used only in RSL",
     "A number of database systems have also used it."
    ],
    [
     "It has no relations",
     "It is made of relations, each a binary one."
    ],
    [
     "It is often harder to read and to formulate",
     "Correct. It is also less intuitive, says the slide."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which description fits an SADT definition?",
   "o": [
    [
     "It must be fed to a report generator",
     "RSL and PSL/PSA are the ones used with tools that produce reports."
    ],
    [
     "It acts as finished documentation",
     "Correct. So there is no need for an associated report generator."
    ],
    [
     "It is used only for real-time systems",
     "Time-critical real-time systems are the field of RSL."
    ],
    [
     "It is a kind of database",
     "SADT is a language for expressing requirements."
    ]
   ],
   "a": 1
  },
  {
   "q": "In an algebraic specification of a queue, the line \"add: Queue, Item -> Queue\" belongs to",
   "o": [
    [
     "the axioms part",
     "Axioms would state the behavior, for example what front(add(new, x)) equals."
    ],
    [
     "the glossary",
     "A glossary is part of the requirements document and explains terms."
    ],
    [
     "the interface part",
     "Correct. It names an operation and the types of its parameters."
    ],
    [
     "the conceptual model",
     "A conceptual model shows services, not the types of operations."
    ]
   ],
   "a": 2
  },
  {
   "q": "How should the sessions with the user be organized, according to the slides?",
   "o": [
    [
     "Repeated, at the user's site, with staff-only meetings before and after",
     "Correct. This is the recommendation from experience on the slide."
    ],
    [
     "One long session at the software company",
     "The slide says repetitive sessions, and recommends the user's site."
    ],
    [
     "Only by written messages",
     "The slides speak about sessions with the user, not only messages."
    ],
    [
     "After the design is completed",
     "Sessions belong to the first phase, before design starts."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement about executable specification languages is right?",
   "o": [
    [
     "They are designed mainly for speed",
     "They are designed for clarity of expression."
    ],
    [
     "They cannot be used for prototyping",
     "Being executable has advantages for testing and prototyping."
    ],
    [
     "They must consider implementation details",
     "No account should be taken of implementation considerations."
    ],
    [
     "They may run several times slower than equivalent programs",
     "Correct. They make very heavy demands on a run-time system."
    ]
   ],
   "a": 3
  }
 ],
 "6": [
  {
   "q": "A dictionary has: order = item-code + (note) + [cash, card]. Which data can be one order?",
   "o": [
    [
     "item-code + note",
     "One of cash or card must occur, because square brackets are a selection and not an option."
    ],
    [
     "item-code + card",
     "Correct. The note is optional, so it may be missing, and exactly one of cash and card is chosen."
    ],
    [
     "note + cash",
     "The item-code is a required component of the composition and it is missing here."
    ],
    [
     "item-code + note + cash + card",
     "Square brackets allow only one of the listed items, and here both occur."
    ]
   ],
   "a": 1
  },
  {
   "q": "RMS software: the input numbers are 2, 4 and 6. What does the flow mean-square carry (two decimals)?",
   "o": [
    [
     "56.00",
     "This is the flow squared-sum, before Calculate-mean divides it by 3."
    ],
    [
     "18.67",
     "Correct. The squares are 4, 16 and 36, squared-sum is 56, and 56/3 = 18.67."
    ],
    [
     "4.32",
     "This is the final RMS, the square root of 18.67, which leaves Calculate-root."
    ],
    [
     "16.00",
     "This squares the mean of the numbers (4); the software takes the mean of the squares."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the RMS level 1 DFD, the user enters 1500. Which flow reaches Display 0.4?",
   "o": [
    [
     "RMS",
     "RMS comes from Compute-rms, which only receives valid-numbers."
    ],
    [
     "valid-numbers",
     "This flow goes from bubble 0.2 to bubble 0.3, and only when the numbers are in the range."
    ],
    [
     "data-items",
     "data-items is the input of Read-numbers 0.1; it never enters Display."
    ],
    [
     "error",
     "Correct. 1500 is outside -1000 to +1000, so Validate-numbers sends error to Display, and result = [RMS, error]."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the \"Find Error Example-1\" figure, what is missing on the arrow from Check number to Generate Error?",
   "o": [
    [
     "The name of the data flow",
     "Correct. The other arrows are labelled, and forgetting the names of data flows is a commonly made error."
    ],
    [
     "The bubble number",
     "Bubbles have numbers, arrows do not; an arrow needs the name of its data."
    ],
    [
     "The condition of the branch",
     "A DFD must not show conditions; adding one would be a second error."
    ],
    [
     "The external entity",
     "External entities appear only in the context diagram, not between two bubbles."
    ]
   ],
   "a": 0
  },
  {
   "q": "A DFD has an arrow drawn directly from the data store inventory to the data store Item-file. What is wrong?",
   "o": [
    [
     "The arrow must have two heads",
     "Two heads would only show movement in both directions; the missing process would still be missing."
    ],
    [
     "Stores may appear only in the context diagram",
     "It is the external entities that appear only there; stores appear in the lower levels."
    ],
    [
     "No process moves the data between the two stores",
     "Correct. Data goes from one store to another only through a process (bubble) ‡; this is one of the errors in the slide figure."
    ],
    [
     "A diagram may contain only one store",
     "The supermarket level 1 has two stores, so there is no such limit."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the slide of the supermarket level 2 DFD, which mistake is in the numbering?",
   "o": [
    [
     "The bubbles should start with 0.1",
     "They are children of Generate-winner-list 0.2, so starting with 0.2 is right."
    ],
    [
     "Level 2 bubbles should have two parts such as 0.5",
     "Two parts are for level 1; level 2 adds a third part to the number."
    ],
    [
     "find-total-sales and reset have the same number",
     "Correct. Both are printed 0.2.3, so the number no longer identifies one bubble; one should be 0.2.4."
    ],
    [
     "The store total-sales has no number",
     "Only bubbles are numbered in these figures; a store has a name."
    ]
   ],
   "a": 2
  },
  {
   "q": "Module A has a variable. Every time it is changed, the code of module B must be changed too. This shows",
   "o": [
    [
     "Coupling between A and B",
     "Correct. Two modules are coupled if a change to a variable in one may require changes in the other."
    ],
    [
     "Cohesion of A",
     "Cohesion looks at the elements inside one module, not at the effect on another module."
    ],
    [
     "Good abstraction",
     "Abstraction removes unnecessary details; here B depends on a detail of A."
    ],
    [
     "Successive refinement",
     "Refinement adds levels of detail to a design; it is not a dependence between modules."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which bubble name follows the naming advice for the level 1 bubbles?",
   "o": [
    [
     "Order file",
     "This is a noun and describes stored data, so it fits a data store."
    ],
    [
     "Customer",
     "This is a noun and names a source of data, so it fits an external entity."
    ],
    [
     "Order software",
     "A noun name like this fits the single bubble of the context diagram."
    ],
    [
     "Validate-order",
     "Correct. A process is an action on data, so its name has a verb; nouns used in naming bubbles is a listed error."
    ]
   ],
   "a": 3
  },
  {
   "q": "A procedure has ten statements, and four of them have nothing to do with any of its outputs. The procedure has",
   "o": [
    [
     "High cohesion",
     "High cohesion needs all the statements to be related to every output."
    ],
    [
     "Low cohesion",
     "Correct. A procedure is cohesive if all its statements are related to every output, and here four are not."
    ],
    [
     "High coupling",
     "Coupling is a relation between different modules; the question is about one procedure."
    ],
    [
     "Low coupling",
     "Nothing is said about other modules, so the coupling cannot be judged from this."
    ]
   ],
   "a": 1
  },
  {
   "q": "A context diagram shows two bubbles, \"Orders\" and \"Payments\", with one external entity. Which rule is broken?",
   "o": [
    [
     "There must be at least two external entities",
     "One entity is enough, as in the RMS and Tic-Tac-Toe examples."
    ],
    [
     "The entire system must be a single bubble",
     "Correct. The context diagram represents the entire system as one bubble; more than one is a common error."
    ],
    [
     "The bubbles must be numbered 0.1 and 0.2",
     "These numbers are for level 1; numbering two bubbles does not make this a context diagram."
    ],
    [
     "Each bubble must use a verb in the context diagram",
     "The guideline for the context diagram is a noun name."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the older ATM figure, System Clock is an external entity that sends the date and time.",
   "o": [
    [
     "True",
     "Correct. In the level 0 figure it is a rectangle outside the ATM teller system, and date/time flows from it."
    ],
    [
     "False",
     "The figure draws System clock as a rectangle with an arrow date/time into the system, so it is an entity."
    ]
   ],
   "a": 0
  },
  {
   "q": "A data dictionary needs entries for the data flows only; the contents of data stores are left out.",
   "o": [
    [
     "True",
     "The definition includes the contents of all data stores, such as the entry board in Tic-Tac-Toe."
    ],
    [
     "False",
     "Correct. It lists all data flows and the contents of all data stores appearing on the DFDs."
    ]
   ],
   "a": 1
  }
 ],
 "7": [
  {
   "q": "Which question can a structure chart NOT answer?",
   "o": [
    [
     "Which units does the main unit use?",
     "The arrows from the main rectangle to the rectangles below answer this."
    ],
    [
     "Which unit is activated first?",
     "Correct. It shows relationships between units without any information about the order of activation."
    ],
    [
     "What is the name of each unit?",
     "The name is written inside each rectangle."
    ],
    [
     "What data does a unit pass back?",
     "The circled arrows carry the names of the data passed to and from units."
    ]
   ],
   "a": 1
  },
  {
   "q": "A designer writes the design in Pascal. Which benefit does this give?",
   "o": [
    [
     "New concepts are added to the notation easily",
     "The first disadvantage says that high level languages are not readily extended."
    ],
    [
     "The design will be executable",
     "Correct. This is the only advantage of the approach that the slide names."
    ],
    [
     "The designer is free from language constructs",
     "The third disadvantage says that the designer is influenced by the constructs."
    ],
    [
     "The design is easy to repeat in another language",
     "Repeating the implementation in another high level language is difficult."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which pair matches the aim of turning a DFD into a structure chart?",
   "o": [
    [
     "Low cohesion and low coupling",
     "Low coupling is right, but the elements inside one unit should be strongly related."
    ],
    [
     "High cohesion and high coupling",
     "High cohesion is right, but the units should depend on each other as little as possible."
    ],
    [
     "Low cohesion and high coupling",
     "Both are the opposite of the aim and describe a poor design."
    ],
    [
     "High cohesion and low coupling",
     "Correct. The aim is program units with a high degree of cohesion and a low degree of coupling."
    ]
   ],
   "a": 3
  },
  {
   "q": "A development specification for the library mentions \"the pointer to the book record\". Why is this wrong?",
   "o": [
    [
     "The pointer is implementation-hidden",
     "Correct. The specification must use visible phenomena only, so the bar code should be used."
    ],
    [
     "The pointer is environment-visible",
     "The bar code is environment-visible, and it is the right thing to mention."
    ],
    [
     "The ISBN should be used instead",
     "The ISBN cannot tell apart several copies of one book; the bar code can."
    ],
    [
     "The physical book should be used instead",
     "The physical book is environment-hidden, so it should not be mentioned either."
    ]
   ],
   "a": 0
  },
  {
   "q": "A company has many payroll programs. It studies them and extracts their common structure as a model. This model is",
   "o": [
    [
     "A reference model",
     "A reference model comes from a study of the application domain rather than from existing systems."
    ],
    [
     "A client-server model",
     "That model describes how data and processing are distributed over servers and clients."
    ],
    [
     "A generic model",
     "Correct. Generic models are abstractions from a number of real systems and are usually bottom-up."
    ],
    [
     "An object model",
     "An object model structures one system into loosely coupled objects."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which sentence is a disadvantage of the client-server model?",
   "o": [
    [
     "It is hard to add new servers",
     "Adding servers is easy; this is one of the advantages."
    ],
    [
     "Distribution of data is complicated",
     "The slide says that distribution of data is straightforward."
    ],
    [
     "There is no central register of names and services",
     "Correct. So it may be hard to find out what servers and services are available."
    ],
    [
     "All the servers share one data model",
     "There is no shared data model; sub-systems use different data organisation."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the OSI figure, which layers does the node between the two end systems have?",
   "o": [
    [
     "Physical, Data link and Network",
     "Correct. The middle column has layers 1, 2 and 3 only."
    ],
    [
     "Physical and Data link",
     "The Network layer (3) is also drawn in the middle node."
    ],
    [
     "Transport, Session and Presentation",
     "These are layers 4, 5 and 6, which only the end systems have."
    ],
    [
     "All seven layers",
     "Only the two end systems have the seven layers."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which change is most likely to cause problems in a system built with an object model?",
   "o": [
    [
     "Changing the implementation inside an object",
     "Objects are loosely coupled, so the implementation can be modified without affecting others."
    ],
    [
     "Modelling a real-world entity as an object",
     "That objects may reflect real-world entities is an advantage."
    ],
    [
     "Using an object-oriented language",
     "These languages are widely used, which the slide lists as an advantage."
    ],
    [
     "Changing the interface of an object",
     "Correct. The slide warns that object interface changes may cause problems, since other objects use the interface."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many processes (rounded boxes) does the payroll system DFD of the lecture have?",
   "o": [
    [
     "4",
     "This stops at Compute salary and forgets the five output processes."
    ],
    [
     "9",
     "Correct. Two read processes, one validate, one compute, and five output processes."
    ],
    [
     "5",
     "This counts only the output processes after Compute salary."
    ],
    [
     "17",
     "This adds the eight files to the nine processes; files are plain rectangles."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which statement about object-oriented design agrees with the summary of the chapter?",
   "o": [
    [
     "It should be the only approach for a large system",
     "The summary says it is unwise to adopt any single, dogmatic approach."
    ],
    [
     "It is most natural at the highest and lowest levels of design",
     "Correct. At these levels it may lead to higher coherence and lower coupling."
    ],
    [
     "It sees the components as functions",
     "Components are seen as objects rather than functions."
    ],
    [
     "It is founded on shared memory between functions",
     "The shared memory figure is the function-oriented view; OO design is founded on information hiding."
    ]
   ],
   "a": 1
  },
  {
   "q": "Showing that a program is correct by an informal argument is more expensive than formal verification.",
   "o": [
    [
     "True",
     "The informal argument is much easier, quicker and cheaper than formal verification methods."
    ],
    [
     "False",
     "Correct. The slide says the informal technique is much easier, quicker and cheaper."
    ]
   ],
   "a": 1
  },
  {
   "q": "There is one design notation that is ideally suited to the expression of any software design.",
   "o": [
    [
     "True",
     "The slide says that there was no single notation which is ideally suited to this."
    ],
    [
     "False",
     "Correct. That is why DFDs, structure charts and a DDL are used for different levels."
    ]
   ],
   "a": 1
  }
 ],
 "8": [
  {
   "q": "A team first writes and tests small routines (read a record, sort, print a line) and then combines them into the full system. A likely weakness, according to the slides, is",
   "o": [
    [
     "the structure must be hierarchical first",
     "That is the requirement of top-down, and this team works bottom-up."
    ],
    [
     "the documentation cannot be ported",
     "Portability of documentation has nothing to do with the order of building."
    ],
    [
     "good parts but weaker quality of the whole system",
     "Correct. This is bottom-up: local optimizations at the expense of system quality."
    ],
    [
     "the lowest level is never implemented",
     "Bottom-up implements the lowest level first, so it is always written."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which statement about top-down development is correct?",
   "o": [
    [
     "It may give more readable programs than bottom-up",
     "Correct. The slide says more readable and more reliable."
    ],
    [
     "It starts from basic building blocks",
     "Creating basic building blocks first is bottom-up."
    ],
    [
     "It always shows the system as a collection of parts",
     "That is the view of the bottom-up programmer."
    ],
    [
     "It is the strict method recommended for every large system",
     "For large systems neither strict method is appropriate."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which components are factored out of a large system first?",
   "o": [
    [
     "Those with the longest names",
     "Name length has nothing to do with factoring a system."
    ],
    [
     "Those that depend on the word length",
     "This is about portability and not about system structure."
    ],
    [
     "Those at the highest design level",
     "The highest level stays in the hierarchy and is developed top-down."
    ],
    [
     "Those that provide services to other components",
     "Correct. What remains is approximately hierarchical."
    ]
   ],
   "a": 3
  },
  {
   "q": "A class changes its stored date from text to a number, and no other unit needs editing. Which advantage is this?",
   "o": [
    [
     "Hidden information will not be corrupted",
     "That advantage is about protection from wrong changes by outside code."
    ],
    [
     "Representation can change without changing its users",
     "Correct. Only the hidden representation changed."
    ],
    [
     "Greater potential market",
     "That is the benefit of portability, not of hiding."
    ],
    [
     "Compile-time checks",
     "Checks improve reliability; they are a point of programming style."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is needed to simulate information hiding in FORTRAN or Pascal?",
   "o": [
    [
     "A target machine simulator",
     "It imitates hardware for microprocessor software."
    ],
    [
     "An installation library",
     "It is a collection of user-submitted routines."
    ],
    [
     "A much more disciplined approach to programming",
     "Correct. These languages lack hiding constructs, so the programmer must keep the rule."
    ],
    [
     "A different character set",
     "Character sets are a machine architecture dependency."
    ]
   ],
   "a": 2
  },
  {
   "q": "Compiling a program into the language of an imaginary machine, and then implementing this machine on many computers, is",
   "o": [
    [
     "the abstract machine technique",
     "Correct. It is the second portability technique on the slide."
    ],
    [
     "emulation using micro code",
     "Emulation makes one real machine imitate another real machine."
    ],
    [
     "using a preprocessor between dialects",
     "A preprocessor translates source text from one dialect of a language to another."
    ],
    [
     "bottom-up development of the whole system",
     "Bottom-up is an order of implementation, not a portability technique."
    ]
   ],
   "a": 0
  },
  {
   "q": "A counter works on a 32-bit machine and overflows on a 16-bit machine. This is a problem of",
   "o": [
    [
     "operating system dependency",
     "No library, file, input/output or job control is involved."
    ],
    [
     "machine architecture dependency",
     "Correct. Word length is a property of the machine."
    ],
    [
     "programming style",
     "Style affects readability, not the largest number a word can hold."
    ],
    [
     "portability of documentation",
     "Documentation does not change the range of a counter."
    ]
   ],
   "a": 1
  },
  {
   "q": "A program fails on a new system because file names there are limited in length. The cause is",
   "o": [
    [
     "the machine word length",
     "File names are decided by the file system, not by the word length."
    ],
    [
     "the representation of real numbers",
     "Number representation does not affect naming files."
    ],
    [
     "missing test drivers",
     "Test drivers help testing; they do not set naming rules."
    ],
    [
     "a different file naming convention",
     "Correct. It is the first file system incompatibility on the slide."
    ]
   ],
   "a": 3
  },
  {
   "q": "Routines submitted by users at one particular computer centre form",
   "o": [
    [
     "a standardized library",
     "Standardized libraries hold routines associated with a particular application."
    ],
    [
     "a teaching environment",
     "That is a class of programming environment, not of subroutine libraries."
    ],
    [
     "an installation library",
     "Correct. This is the second class of subroutine libraries."
    ],
    [
     "a target machine",
     "The target machine is the computer on which the software will execute."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the price of using libraries, according to the slides?",
   "o": [
    [
     "Dependence on the external environment",
     "Correct. It is traded against the productivity advantage."
    ],
    [
     "More code to write, test and document",
     "Re-use reduces the code that must be written, tested and documented."
    ],
    [
     "Loss of the hierarchical structure",
     "Libraries do not remove the hierarchy of a program."
    ],
    [
     "Names that are hard to understand",
     "Bad names come from the programmer, not from libraries."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which tool estimates time and cost and can report the project status at any time?",
   "o": [
    [
     "Communications software",
     "It links the development computer to the target machine."
    ],
    [
     "Project management tools",
     "Correct. It is the seventh facility of the environment."
    ],
    [
     "Test output analysis program",
     "It examines the results of tests; it knows nothing about the budget or the plan."
    ],
    [
     "Preprocessor",
     "It translates between dialects of a language."
    ]
   ],
   "a": 1
  },
  {
   "q": "A program of any real size can easily be written with no machine dependencies at all.",
   "o": [
    [
     "True",
     "The slide says it is virtually impossible: number precision, files and character sets differ."
    ],
    [
     "False",
     "Correct. The aim is to reduce and isolate the dependent code, not to remove all of it."
    ]
   ],
   "a": 1
  }
 ],
 "9": [
  {
   "q": "Library system: which use case is connected ONLY to the librarian?",
   "o": [
    [
     "Delete records",
     "Deleting records is connected only to the administrator."
    ],
    [
     "Issue book",
     "Correct. No arrow from the administrator, the faculty member or the student reaches it."
    ],
    [
     "Search book",
     "All four actors of the diagram can search for a book."
    ],
    [
     "Reserve book",
     "Reserving is for the faculty member and the student."
    ]
   ],
   "a": 1
  },
  {
   "q": "Clinic: a patient pays the bill in several parts. \"Pay by installment\" is joined to \"Pay bill\" with extend. Why not include?",
   "o": [
    [
     "Because the clerk does it, not the patient",
     "Who does it does not decide the relationship; the clerk and the patient both join Pay bill."
    ],
    [
     "Because include can be used only once in a diagram",
     "There is no such rule: the ATM diagram uses include three times."
    ],
    [
     "Because installments are an optional way to pay",
     "Correct. Include would force every payment to be in installments."
    ],
    [
     "Because Pay bill is an actor",
     "Pay bill is an ellipse, a use case, not an actor."
    ]
   ],
   "a": 2
  },
  {
   "q": "Hotel reservation: the hotel has 5 free rooms. Reservations A, B and C are each confirmed. A moves in and later pays. B cancels. What is the room count now?",
   "o": [
    [
     "4",
     "Correct. 5 - 3 confirmed = 2, then +1 when A pays and +1 when B cancels = 4."
    ],
    [
     "2",
     "2 is the count right after the three confirmations; the payment and the cancellation add two."
    ],
    [
     "3",
     "3 counts only one of the two increments. Both paying and canceling increment the count."
    ],
    [
     "5",
     "C is still confirmed and holds a room, so one room is missing."
    ]
   ],
   "a": 0
  },
  {
   "q": "Hotel reservation: a customer on the waiting list gives up. What does the diagram do to the room count?",
   "o": [
    [
     "Increments it by one",
     "Increment happens when a confirmed customer cancels, or when a customer pays."
    ],
    [
     "Decrements it by one",
     "Decrement happens only when a room becomes confirmed."
    ],
    [
     "Sets it to zero",
     "No transition in the diagram sets the count to a value."
    ],
    [
     "Nothing, the count stays the same",
     "Correct. No room was ever taken, so the action is \"remove from list\"."
    ]
   ],
   "a": 3
  },
  {
   "q": "Microwave: the oven is in Operation and somebody opens the door. Which state follows?",
   "o": [
    [
     "Waiting",
     "Waiting is reached from Operation by cancel."
    ],
    [
     "Disabled",
     "Correct. It displays 'Waiting' until the door is closed, then goes to Enabled."
    ],
    [
     "Enabled",
     "Enabled needs the door closed, and here it was opened."
    ],
    [
     "Set time",
     "No arrow goes from Operation back to Set time."
    ]
   ],
   "a": 1
  },
  {
   "q": "ATM state diagram: after too many invalid PINs, the machine",
   "o": [
    [
     "ejects the card and returns to Reading card",
     "The card is not ejected in this case, and the diagram has no arrow back to Reading card."
    ],
    [
     "goes back to Choosing transaction",
     "This arrow is for a customer who wants to do another transaction."
    ],
    [
     "ends and retains the card",
     "Correct. The arrow from Performing transaction skips Ejecting card."
    ],
    [
     "displays \"Card not readable\"",
     "This message is the action of the first state, when the card cannot be read."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which declaration follows the slide's form for an operation?",
   "o": [
    [
     "<code>+area(r: int = 1): float</code>",
     "Correct. Visibility, name, parameter with type and initial value, then the return type."
    ],
    [
     "<code>area: float = 0</code>",
     "There are no parentheses: this is an attribute with an initial value."
    ],
    [
     "<code>float +area(int r)</code>",
     "This is close to Java or C++ order; UML writes the type after the name."
    ],
    [
     "<code>+area[r = int]: float</code>",
     "Parameters are written in parentheses as name : type."
    ]
   ],
   "a": 0
  },
  {
   "q": "Coffee Table ◆ with 1 TableTop and 4 Legs. The table is destroyed. By the meaning of this relationship",
   "o": [
    [
     "the legs remain as independent objects of the model",
     "This would be aggregation, drawn with an empty diamond."
    ],
    [
     "the table becomes a leaf class",
     "Leaf class is a term of inheritance, not of part and whole."
    ],
    [
     "one leg and the table top remain",
     "Composition treats all parts the same way; none exists without the whole."
    ],
    [
     "its top and legs are destroyed too",
     "Correct. In composition the child cannot exist independent of the parent."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the online shopping sequence, the message authorizeCredit is sent from Checkout to Credit Card Authorization. In the class diagram, authorizeCredit() is therefore an operation of",
   "o": [
    [
     "CheckOut",
     "CheckOut sends the message; its own operations are authorizePurchase() and sendEmailNotification()."
    ],
    [
     "Credit Card Authorization",
     "Correct. The object that receives a call must have the operation."
    ],
    [
     "Purchase Info",
     "Purchase Info holds only data: customer name, address, credit card number."
    ],
    [
     "User Interface",
     "User Interface is the parent class and has only display()."
    ]
   ],
   "a": 1
  },
  {
   "q": "A sequence diagram must repeat \"delete employee\" while there are more marked employees. Which fragment is used?",
   "o": [
    [
     "ref",
     "ref points to another interaction; it does not repeat anything."
    ],
    [
     "opt",
     "opt runs at most once, if its guard is true."
    ],
    [
     "alt",
     "alt chooses one of several parts; it does not repeat."
    ],
    [
     "loop",
     "Correct. It is executed as long as the first guard condition evaluates to true."
    ]
   ],
   "a": 3
  },
  {
   "q": "You must show which server runs the web application and which one runs the database. Which diagram do you draw?",
   "o": [
    [
     "Component diagram",
     "It shows dependencies among software parts, not the machines they run on."
    ],
    [
     "Package diagram",
     "It groups related UML elements in folders and says nothing about hardware."
    ],
    [
     "Deployment diagram",
     "Correct. It shows which artifacts reside on which hardware nodes."
    ],
    [
     "Object diagram",
     "It shows instances of classes at one moment."
    ]
   ],
   "a": 2
  },
  {
   "q": "<code>math:Department</code>, underlined in a rectangle, appears in",
   "o": [
    [
     "an object diagram, as an instance of class Department",
     "Correct. The form is instance name : class name, underlined."
    ],
    [
     "a class diagram, as an attribute of type Department",
     "An attribute is a line in the middle compartment, not a rectangle of its own."
    ],
    [
     "a use case diagram, as an actor",
     "Actors are stick figures with a name under them."
    ],
    [
     "a package diagram, as a package",
     "A package is a file folder with one name."
    ]
   ],
   "a": 0
  }
 ],
 "10": [
  {
   "q": "Project with (task, days, depends on): M 6 none; N 4 none; O 3 M; P 7 N; Q 2 O and P. What is the critical path?",
   "o": [
    [
     "M, O, Q",
     "This path is 6 + 3 + 2 = 11 days, not the longest."
    ],
    [
     "N, P, Q",
     "Correct. 4 + 7 + 2 = 13 days, the longest path."
    ],
    [
     "M, N, Q",
     "There is no arrow from M to N, so this is not a path."
    ],
    [
     "M, O, P, Q",
     "P depends on N, not on O, so this path does not exist."
    ]
   ],
   "a": 1
  },
  {
   "q": "Project with (task, days, depends on): M 6 none; N 4 none; O 3 M; P 7 N; Q 2 O and P. Task M slips 3 days. What is the new project duration?",
   "o": [
    [
     "13 days",
     "The slack of M is only 2 days, so one day of the slip is not absorbed."
    ],
    [
     "16 days",
     "This adds the whole slip, but 2 days of it are absorbed by slack."
    ],
    [
     "14 days",
     "Correct. M ends at 9, O at 12, and Q runs from 12 to 14."
    ],
    [
     "11 days",
     "This is the old length of the path M, O, Q before the slip."
    ]
   ],
   "a": 2
  },
  {
   "q": "Project with (task, days, depends on): M 6 none; N 4 none; O 3 M; P 7 N; Q 2 O and P. The team shortens P from 7 to 4 days. What is the new project duration?",
   "o": [
    [
     "11 days",
     "Correct. N, P, Q becomes 10, so M, O, Q = 11 is now the longest path."
    ],
    [
     "10 days",
     "This follows the old critical path only; M, O, Q is now longer."
    ],
    [
     "13 days",
     "The old critical path became shorter, so the duration does change."
    ],
    [
     "9 days",
     "This counts M and O only (6 + 3); Q still needs its 2 days."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the MIS problem, Code GUI part takes 145 days instead of 45. What is the new minimum time?",
   "o": [
    [
     "285 days",
     "The delay is 100 days, more than the slack of 75, so the project is late."
    ],
    [
     "385 days",
     "This adds all 100 days and forgets the slack of 75."
    ],
    [
     "360 days",
     "This adds the slack of 75 to the project instead of subtracting it from the delay."
    ],
    [
     "310 days",
     "Correct. 15 + 30 + 145 + 120 = 310, now the longest path."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the MIS problem, ready-made code cuts Code database from 105 to 25 days. What is the critical path now?",
   "o": [
    [
     "Specification, Design database, Code database, Integrate and test",
     "This path is now 15+45+25+120 = 205 days, no longer the maximum."
    ],
    [
     "Specification, Design GUI, Code GUI, Integrate and test",
     "Correct. 15+30+45+120 = 210 days is now the maximum."
    ],
    [
     "Specification, Write user manual",
     "It is still only 15+60 = 75 days, far below the other two paths."
    ],
    [
     "Specification, Design database, Code GUI, Integrate and test",
     "Code GUI depends on Design GUI, so this is not a path."
    ]
   ],
   "a": 1
  },
  {
   "q": "Exercise A to L (J after G, 20 days): only I slips, by 3 days. What happens?",
   "o": [
    [
     "The project still takes 20 days and I becomes critical",
     "Correct. I ends at 15 with J, so its slack of 3 is used up exactly."
    ],
    [
     "The project takes 23 days",
     "I is not critical: it has a slack of 15 - 12 = 3 days."
    ],
    [
     "The project takes 21 days",
     "That would need a slip of 4 days; the slack is 3."
    ],
    [
     "The critical path becomes A, B, C, D, K, L",
     "That path is not touched by I and is still 18 days."
    ]
   ],
   "a": 0
  },
  {
   "q": "Exercise A to L: if you use only the printed table, where J depends on F and not on G, how long is the project?",
   "o": [
    [
     "20 days",
     "This is the slide answer, and it needs J to start after G."
    ],
    [
     "16 days",
     "This is the path E, F, J, K, L; longer paths exist."
    ],
    [
     "18 days",
     "Correct. A, B, C, D, K, L and E, F, H, K, L both take 18 days."
    ],
    [
     "24 days",
     "This is the time after H, E and K slip 2 days each."
    ]
   ],
   "a": 2
  },
  {
   "q": "Why does the slide's Gantt chart start J only when G ends, although its table links J to F?",
   "o": [
    [
     "J is a milestone",
     "J has a duration of 4 days; a milestone has zero."
    ],
    [
     "K must be finished before J",
     "It is the opposite: K depends on J, so J comes first."
    ],
    [
     "G and J use different developers",
     "Different developers could work at the same time, so J could start at 7."
    ],
    [
     "The same developer, Li, does both G and J",
     "Correct. A resource limit forces the order even without a logical link."
    ]
   ],
   "a": 3
  },
  {
   "q": "HW2 of the lecture (37 weeks): activity 4, Develop database, takes 6 weeks instead of 4. What is the new duration?",
   "o": [
    [
     "37 weeks",
     "Activity 4 has a slack of only 1 week, and it slips by 2."
    ],
    [
     "38 weeks",
     "Correct. 1, 4, 9, 11, 12 = 4+6+18+8+2 = 38 weeks."
    ],
    [
     "39 weeks",
     "This ignores the 1 week of slack of activity 4."
    ],
    [
     "36 weeks",
     "This is the old length of the path through activity 4."
    ]
   ],
   "a": 1
  },
  {
   "q": "A task has ES = 12, EF = 20 and LF = 25. Which statement is right?",
   "o": [
    [
     "It is critical",
     "Slack = 25 - 20 = 5, and a critical task has slack 0."
    ],
    [
     "Its duration is 13",
     "25 - 12 = 13 is the room it has, not its duration."
    ],
    [
     "Its duration is 8 and its LS is 17",
     "Correct. Duration = 20 - 12 = 8, and LS = LF - duration = 25 - 8 = 17."
    ],
    [
     "Its slack is 8",
     "8 is the duration (EF - ES); the slack is LF - EF = 5."
    ]
   ],
   "a": 2
  },
  {
   "q": "Two linked tasks should overlap by one day in Microsoft Project. What do you enter in the Lag field?",
   "o": [
    [
     "-1d",
     "Correct. An overlap is a lead, and leads are entered as negative numbers."
    ],
    [
     "1d",
     "A positive value is a lag: a gap of one day between the tasks."
    ],
    [
     "0d",
     "Zero means the second task starts exactly when the first ends."
    ],
    [
     "1eh",
     "The letter e means elapsed duration, for work around the clock."
    ]
   ],
   "a": 0
  },
  {
   "q": "When should the baseline of a project be saved?",
   "o": [
    [
     "After the last task is finished",
     "Then there is no earlier plan left to compare with."
    ],
    [
     "Every time a task is late",
     "The baseline is the original plan; changing it hides the delay."
    ],
    [
     "Before the tasks are estimated",
     "A plan without durations has nothing useful to save."
    ],
    [
     "Before the first task begins",
     "Correct. It is then used to compare the plan with later versions."
    ]
   ],
   "a": 3
  }
 ],
 "11": [
  {
   "q": "In the Putnam model the size L and C<sub>k</sub> stay the same, but the development time t<sub>d</sub> is cut to half. The effort K becomes:",
   "o": [
    [
     "half as large",
     "Less time needs more effort, not less: td is in the denominator."
    ],
    [
     "twice as large",
     "This would be true if td had the power 1. In K = L³ / (Ck³ td⁴) its power is 4."
    ],
    [
     "8 times as large",
     "8 is 2³, the power of L and Ck. The time has the power 4."
    ],
    [
     "16 times as large",
     "Correct. K = L³ / (Ck³ td⁴), so half the time gives 2⁴ = 16 times the effort."
    ]
   ],
   "a": 3
  },
  {
   "q": "A text editor is estimated at 15,000 lines of code. By basic COCOMO its average staffing is about:",
   "o": [
    [
     "4.01 persons",
     "This treats the editor as an application program (organic model)."
    ],
    [
     "5.87 persons",
     "Correct. A text editor is a utility program, semi-detached ‡: E = 62.28 PM, TDEV = 10.62 months, and E / TDEV = 5.87."
    ],
    [
     "8.71 persons",
     "This treats the editor as a system program (embedded model)."
    ],
    [
     "10.62 persons",
     "This is TDEV in months, not a number of persons."
    ]
   ],
   "a": 1
  },
  {
   "q": "By the Walston-Felix model, the effort of a program of 20 KLOC is about:",
   "o": [
    [
     "22.70 PM",
     "This is the SEL effort, 1.4 × 20^0.93, not the Walston-Felix one."
    ],
    [
     "12.05 PM",
     "This is the Walston-Felix duration, 4.1 × 20^0.36, in months."
    ],
    [
     "79.42 PM",
     "Correct. E = 5.2 × L^0.91 = 5.2 × 20^0.91 = 79.42 PM."
    ],
    [
     "104.00 PM",
     "This is 5.2 × 20: the power 0.91 was forgotten."
    ]
   ],
   "a": 2
  },
  {
   "q": "A user types a customer number on-line and the balance appears on the screen immediately. In function point counting this is:",
   "o": [
    [
     "a user inquiry",
     "Correct. An inquiry is an on-line input that results in some immediate software response in the form of an on-line output."
    ],
    [
     "a user input",
     "Inputs provide data to the software and are distinguished from inquiries, which are counted separately."
    ],
    [
     "an external interface",
     "External interfaces are machine-readable links used to transmit information to another system."
    ],
    [
     "a logical master file",
     "A file is where the data is stored. The question describes a request and its response."
    ]
   ],
   "a": 0
  },
  {
   "q": "The average productivity is 500 LOC/pm. A project has 6000 LOC of average sub-functions, 1200 LOC of complex ones (300 LOC/pm) and 2600 LOC of simple ones (650 LOC/pm). With adjusted productivity the effort is:",
   "o": [
    [
     "19.6 pm",
     "This divides the whole 9800 LOC by 500, the first approach with no adjustment."
    ],
    [
     "12 pm",
     "This is only the average part, 6000 / 500."
    ],
    [
     "20.3 pm",
     "This divides 9800 by 483.3, the plain average of the three productivities. Each part needs its own division."
    ],
    [
     "20 pm",
     "Correct. 6000/500 + 1200/300 + 2600/650 = 12 + 4 + 4 = 20 person-months."
    ]
   ],
   "a": 3
  },
  {
   "q": "A program has n1 = 32 distinct operators and n2 = 16 distinct operands. N1 + N2 is:",
   "o": [
    [
     "48",
     "This is n1 + n2, the number inside the logarithm in E."
    ],
    [
     "224",
     "Correct. N1 = 32 × log2(32) = 32 × 5 = 160 and N2 = 16 × 4 = 64, so the sum is 224."
    ],
    [
     "160",
     "This is N1 only. N2 = 16 × log2(16) = 64 must be added."
    ],
    [
     "268.1",
     "This is 48 × log2(48). The logarithm is taken for each count alone, then the results are added."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the outline of the software project plan, the task network and the time-line (Gantt) chart are in the part:",
   "o": [
    [
     "Schedule",
     "Correct. Part IV has the work breakdown structure, task network, time-line chart (Gantt chart) and resource table."
    ],
    [
     "Project estimates",
     "Part II holds the historical data, the estimation techniques and the estimates."
    ],
    [
     "Staff organization",
     "Part VI holds the team structure and the management reporting."
    ],
    [
     "Tracking and control mechanisms",
     "Part VII is about following the plan; the chart itself is listed under part IV."
    ]
   ],
   "a": 0
  },
  {
   "q": "According to the slides, the analysis of risk goes in this order:",
   "o": [
    [
     "projection, identification, monitoring",
     "A risk cannot be projected before it is identified; monitoring comes after the analysis."
    ],
    [
     "monitoring, assessment, identification",
     "This is the reverse: monitoring controls the risks after they have been analyzed."
    ],
    [
     "identification, projection, assessment",
     "Correct. The analysis begins with identification and is followed by projection and assessment."
    ],
    [
     "assessment, monitoring, projection",
     "Identification is missing, and the analysis must begin with it."
    ]
   ],
   "a": 2
  },
  {
   "q": "A project budget is $200,000. By the budget tree of the slides (software 80%, hardware 20%; the software part is 75% development and 25% maintenance), maintenance gets:",
   "o": [
    [
     "$50,000",
     "This is 25% of the whole budget. The 25% is a share of the software part only."
    ],
    [
     "$120,000",
     "This is the development cycle: 75% of the $160,000 of software."
    ],
    [
     "$160,000",
     "This is the whole software part, 80% of the budget, before dividing it."
    ],
    [
     "$40,000",
     "Correct. Software = 80% × 200,000 = 160,000 and maintenance = 25% × 160,000 = 40,000."
    ]
   ],
   "a": 3
  },
  {
   "q": "In basic COCOMO, if the size in KLOC doubles, the effort more than doubles.",
   "o": [
    [
     "True",
     "Correct. The power b is greater than 1 in all three models, so doubling multiplies E by 2^b: 2.07, 2.17 or 2.30."
    ],
    [
     "False",
     "This would need b = 1 or less, as in the SEL and Walston-Felix models. In COCOMO b is 1.05, 1.12 or 1.20."
    ]
   ],
   "a": 0
  },
  {
   "q": "A development must take 12 months. By the SEL model its effort is about:",
   "o": [
    [
     "78.51 PM",
     "This is the Walston-Felix effort: L = (12 / 4.1)^(1/0.36), then 5.2 × L^0.91."
    ],
    [
     "43.22 PM",
     "Correct. L = (12 / 4.6)^(1/0.26) = 39.96 KLOC, then E = 1.4 × L^0.93 = 43.22 PM."
    ],
    [
     "14.12 PM",
     "This puts the duration 12 in place of L in the effort formula."
    ],
    [
     "39.96 PM",
     "This is the size L in KLOC; the effort formula was not applied yet."
    ]
   ],
   "a": 1
  },
  {
   "q": "The formula printed in a question is FP = count-total × (0.65 + 0.01 × SUM(F<sub>i</sub>)). With count-total = 200 and all 14 values F<sub>i</sub> equal to 5, FP is:",
   "o": [
    [
     "130",
     "This uses 0.65 alone, as if every Fi were 0."
    ],
    [
     "140",
     "This is 200 × 0.70: it forgets the constant 0.65 in the bracket."
    ],
    [
     "270",
     "Correct. SUM(Fi) = 14 × 5 = 70, so FP = 200 × (0.65 + 0.70) = 200 × 1.35 = 270."
    ],
    [
     "14,130",
     "This adds 70 without multiplying it by 0.01: 200 × 70.65 is 14,130, and a bracket can never exceed 1.35."
    ]
   ],
   "a": 2
  }
 ],
 "12": [
  {
   "q": "Which sentence describes the practical testing strategy recommended in the slides?",
   "o": [
    [
     "Strict bottom-up testing until the final module",
     "Strict bottom-up leaves the team with no working program until the end; the slides do not recommend it."
    ],
    [
     "Strict top-down testing with a stub for every function",
     "The slides say that strict top-down testing can be extremely difficult because of the stubs."
    ],
    [
     "Putting all modules together and testing once",
     "The advice is the opposite: introduce modules incrementally, one at a time."
    ],
    [
     "A controlled top-down approach with ranked facilities",
     "Correct. Facilities are ranked and developed in order of importance, together with program development."
    ]
   ],
   "a": 3
  },
  {
   "q": "A stub for a function that returns the number of students in a class returns the value 27 chosen at random. Which form of stub is this?",
   "o": [
    [
     "A random value of the correct type",
     "Correct. The number is an integer, as the real function would return, but it is not computed."
    ],
    [
     "A very simplified version of the function",
     "A simplified version would still do a small part of the counting; this one computes nothing."
    ],
    [
     "Interaction with the tester",
     "In that form the tester is asked to type a value; here nobody is asked."
    ],
    [
     "The actual code of the function",
     "The actual code replaces the stub at the end; it would count the real students."
    ]
   ],
   "a": 0
  },
  {
   "q": "An EFS report after a test run shows that one branch has the count 0. What is the right next step?",
   "o": [
    [
     "Delete the branch, since it is never used",
     "The count is 0 for these tests only; other inputs may need this branch."
    ],
    [
     "Conclude that the branch is correct",
     "Code that was not executed has not been tested at all, so nothing is known about it."
    ],
    [
     "Design a new test that executes this branch",
     "Correct. Statements not executed are detected so that subsequent tests can exercise them."
    ],
    [
     "Run the same tests again",
     "The same inputs take the same path, so the count stays 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "An instrumentation part of an EFS adds its statements",
   "o": [
    [
     "after the program has finished running",
     "After the run it is too late to count; at that time the display part prints the results."
    ],
    [
     "while the program is being compiled or before compilation",
     "Correct. The slide gives exactly these two moments."
    ],
    [
     "only to the comments of the program",
     "Comments are not executed, so a counter inside a comment would never count."
    ],
    [
     "to the test data",
     "The statements are added to the program itself; the test data stays the same."
    ]
   ],
   "a": 1
  },
  {
   "q": "A program accepts 3 to 8 inputs, each a 4-digit integer >= 1000. Which case should be ACCEPTED? ‡",
   "o": [
    [
     "Two inputs: 1000, 9999",
     "Both values are valid, but two inputs are fewer than the minimum of three."
    ],
    [
     "Three inputs: 999, 5500, 9999",
     "The number of inputs is valid, but 999 has only three digits."
    ],
    [
     "Four inputs: 1000, 5500, 9999, 10000",
     "The value 10000 has five digits, so the case must be rejected."
    ],
    [
     "Three inputs: 1000, 5500, 9999",
     "Correct. Three inputs is the lower boundary, and every value lies between 1000 and 9999."
    ]
   ],
   "a": 3
  },
  {
   "q": "The specification says a month is valid from 1 to 12, but the programmer wrote: <code>if (m &gt; 1 &amp;&amp; m &lt;= 12)</code>. Which single test value finds this error? ‡",
   "o": [
    [
     "1",
     "Correct. The value 1 is valid but the program rejects it, because > was written instead of >=."
    ],
    [
     "6",
     "The value 6 is accepted by the wrong program too, so the error stays hidden."
    ],
    [
     "12",
     "The upper boundary is written correctly, so 12 is accepted as it should be."
    ],
    [
     "13",
     "The value 13 is rejected by both the specification and the program."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which partition of \"a password has 8 to 12 characters\" does a password with 13 characters test? ‡",
   "o": [
    [
     "The valid partition",
     "The valid partition ends at 12 characters, so 13 is outside it."
    ],
    [
     "The invalid partition below the range",
     "Below the range means fewer than 8 characters."
    ],
    [
     "The invalid partition above the range",
     "Correct. 13 is the first value above 12, so it is also a boundary value."
    ],
    [
     "No partition, because it is not allowed",
     "Values that are not allowed form the invalid partitions, and they must be tested too."
    ]
   ],
   "a": 2
  },
  {
   "q": "Why is strict top-down testing sometimes virtually impossible?",
   "o": [
    [
     "The final module cannot be tested",
     "The slides say no such thing; in top-down testing the actual code is tested at the end."
    ],
    [
     "A stub cannot simulate a complex function accurately",
     "Correct. If the function is complex, it may be virtually impossible to produce such a stub."
    ],
    [
     "No program is available to show before the end",
     "This is the disadvantage of bottom-up testing; top-down has a working system early."
    ],
    [
     "The customer must supply all the test data",
     "Real data from the customer belongs to acceptance testing, not to the top-down method."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which test case of Paint checks an INVALID input? ‡",
   "o": [
    [
     "Drag the line tool from left to right",
     "Dragging a tool on the page is a normal, valid action."
    ],
    [
     "Click red in the palette and draw a circle",
     "Choosing a color and drawing is a normal, valid action."
    ],
    [
     "Save the picture and open it again",
     "This checks saving and opening with a correct file."
    ],
    [
     "Open a text file as if it were a picture",
     "Correct. The file is not a picture, so the expected output is an error message without a crash."
    ]
   ],
   "a": 3
  },
  {
   "q": "A test data generator is given the specification of a database. What is the main benefit named in the slides?",
   "o": [
    [
     "Large amounts of data, so performance can be tested realistically",
     "Correct. The performance of the system may be tested in a realistic environment."
    ],
    [
     "The errors in the database code are corrected automatically",
     "A generator makes inputs; correcting code is debugging, done by a programmer."
    ],
    [
     "The number of times each statement runs is printed",
     "Printing execution counts is the display part of an EFS."
    ],
    [
     "The requirements are written automatically",
     "The specification is the input given to the generator, not its result."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which pair is matched correctly in the V-model?",
   "o": [
    [
     "Requirements specifications with unit test",
     "The requirements at the top match the acceptance test; the unit test matches the unit design."
    ],
    [
     "Unit design with acceptance test",
     "The unit design is just above the code, so it matches the unit test."
    ],
    [
     "Functional specifications with system test",
     "Correct. The system test plan goes from the functional specifications to the system test."
    ],
    [
     "System design with system test",
     "The names look alike, but the system design matches the integration test."
    ]
   ],
   "a": 2
  },
  {
   "q": "Under the slides' stages, a bug where the Registration module sends the student number to the Payment module as text instead of a number is the main target of",
   "o": [
    [
     "Function testing",
     "Each function can be correct alone; the fault is in what passes between two modules."
    ],
    [
     "Sub-system testing",
     "Correct. The fault is in a module interface, which is what this stage concentrates on."
    ],
    [
     "Module testing",
     "Module testing runs a module as a stand-alone entity, so the other module is not present."
    ],
    [
     "Acceptance testing",
     "It could appear there too, but that stage is aimed at real data and errors in the requirements."
    ]
   ],
   "a": 1
  }
 ],
 "13": [
  {
   "q": "A test run gives 6 errors in 150 test cases. R(1) is",
   "o": [
    [
     "0.04",
     "This is F(1) = 6 / 150; it must still be subtracted from 1."
    ],
    [
     "0.96",
     "Correct. F(1) = 6 / 150 = 0.04, so R(1) = 0.96."
    ],
    [
     "0.94",
     "This subtracts 6 percent, as if the tests were 100 and not 150."
    ],
    [
     "0.6",
     "This comes from a slip in the division; 6 / 150 is 0.04, not 0.4."
    ]
   ],
   "a": 1
  },
  {
   "q": "An error happens every 4 days. What is the probability of NOT failing in 2 days? ‡",
   "o": [
    [
     "0.0625",
     "This is 0.25 × 0.25, the square of the failure probability instead of the reliability."
    ],
    [
     "0.5",
     "This is 1 - 2 × 0.25; probabilities of surviving are multiplied, not subtracted twice."
    ],
    [
     "0.75",
     "This is R(1), for one day only; the second day must be multiplied in as well."
    ],
    [
     "0.5625",
     "Correct. F(1) = 1 / 4 = 0.25, R(1) = 0.75 and R(2) = 0.75 × 0.75 = 0.5625."
    ]
   ],
   "a": 3
  },
  {
   "q": "A system shows an error on average every 5 days. Its error rate is",
   "o": [
    [
     "0.2 errors per day",
     "Correct. The error rate is the inverse of the time between errors: 1 / 5 = 0.2."
    ],
    [
     "5 errors per day",
     "Five is the time between errors in days, not the rate."
    ],
    [
     "0.8 errors per day",
     "This is R(1) = 1 - 0.2, a probability of not failing."
    ],
    [
     "0.5 errors per day",
     "This is the rate of the slide example, where an error happens every 2 days."
    ]
   ],
   "a": 0
  },
  {
   "q": "R(1) of a program is 0.9 and every day is alike. F(2), the probability that it fails within 2 days, is ‡",
   "o": [
    [
     "0.81",
     "This is R(2) = 0.9 × 0.9, the probability of not failing."
    ],
    [
     "0.2",
     "This doubles F(1); the correct way is one minus R(2)."
    ],
    [
     "0.19",
     "Correct. R(2) = 0.81, so F(2) = 1 - 0.81 = 0.19."
    ],
    [
     "0.01",
     "This is 0.1 × 0.1, the probability of failing on both days."
    ]
   ],
   "a": 2
  },
  {
   "q": "A tester found 12 errors today and no trend is known. The best estimate for tomorrow is",
   "o": [
    [
     "0 errors, because they were corrected",
     "Without a known trend we cannot assume that the errors have stopped."
    ],
    [
     "12 errors",
     "Correct. The best estimate of the short-term future behavior is the current behavior."
    ],
    [
     "24 errors",
     "Doubling assumes a growing trend, and none is known."
    ],
    [
     "6 errors",
     "Halving assumes a falling trend, and none is known."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which metric is \"the ability to trace a design representation or actual program component back to requirements\"?",
   "o": [
    [
     "Auditability",
     "Auditability is the ease with which conformance to standards can be checked."
    ],
    [
     "Consistency",
     "Consistency is uniform design and documentation techniques through the project."
    ],
    [
     "Completeness",
     "Completeness is the degree to which required functions are fully implemented."
    ],
    [
     "Traceability",
     "Correct. Every component can be followed back to the requirement that asked for it."
    ]
   ],
   "a": 3
  },
  {
   "q": "A program checks its own operation and reports the errors that occur. Which metric is high?",
   "o": [
    [
     "Instrumentation",
     "Correct. It is the degree to which the program monitors its own operation and identifies errors."
    ],
    [
     "Error tolerance",
     "Error tolerance is about the damage that occurs when an error is met."
    ],
    [
     "Self-documentation",
     "Self-documentation is about source code that explains itself to a reader."
    ],
    [
     "Operability",
     "Operability is the ease of operation of a program."
    ]
   ],
   "a": 0
  },
  {
   "q": "Using the same standard date type in every module of the program raises which metric?",
   "o": [
    [
     "Communication commonality",
     "That metric is about standard protocols and bandwidths, not data types."
    ],
    [
     "Hardware independence",
     "A shared date type does not separate the software from the machine."
    ],
    [
     "Data commonality",
     "Correct. It is the use of standard data structures and types throughout the program."
    ],
    [
     "Conciseness",
     "Conciseness is the compactness of the program in lines of code."
    ]
   ],
   "a": 2
  },
  {
   "q": "A hospital system must send patient data to the system of an insurance company. Which quality factor describes the effort of coupling them?",
   "o": [
    [
     "Portability",
     "Portability moves one program to another environment; here two systems are connected."
    ],
    [
     "Interoperability",
     "Correct. It is the effort required to couple one system to another."
    ],
    [
     "Usability",
     "Usability is the effort of a person to learn and operate the program."
    ],
    [
     "Integrity",
     "Integrity controls access by unauthorized persons; it matters here but it is not the coupling effort."
    ]
   ],
   "a": 1
  },
  {
   "q": "A reviewer of C++ code finds: if (total = 100). Which checklist question catches it?",
   "o": [
    [
     "Does every class declaration end with a \";\"?",
     "No class declaration is involved in this line."
    ],
    [
     "Are all pointers initialized in the constructor?",
     "There is no pointer in this condition; the fault is the single = sign."
    ],
    [
     "Does every \"{\" have a matching \"}\"?",
     "Braces are not the problem; the comparison is written as an assignment."
    ],
    [
     "Does every equality comparison have a double \"=\"?",
     "Correct. A single = assigns 100 instead of comparing, so the condition is always true."
    ]
   ],
   "a": 3
  },
  {
   "q": "Confirming the parts of a product in which improvement is not needed is",
   "o": [
    [
     "a job of the EFS tool",
     "An EFS counts executed statements; it does not judge a product."
    ],
    [
     "the definition of integrity",
     "Integrity is about controlling access by unauthorized persons."
    ],
    [
     "one of the three purposes of a review",
     "Correct. A review also confirms the parts where improvement is not desired or not needed."
    ],
    [
     "a step of the change control process",
     "Change control formalizes, evaluates and controls changes; it does not confirm finished parts."
    ]
   ],
   "a": 2
  },
  {
   "q": "Independent verification of compliance with standards is required. Who may conduct the audit?",
   "o": [
    [
     "The SQA group",
     "Correct. Where independent verification is required, the SQA group may conduct its own audit."
    ],
    [
     "The developers in their own review",
     "Developers can assess compliance in a review, but that is not independent."
    ],
    [
     "The test data generator",
     "This is a program that makes test inputs; it cannot judge compliance with standards."
    ],
    [
     "The designer of the module",
     "The designer would be checking his own work, which is not independent."
    ]
   ],
   "a": 0
  }
 ]
};
