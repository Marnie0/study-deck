// Software Quality Assurance (Prof. Dr. Arabi Keshk, Prof. Mahmoud Gadallah). Notes follow the doctor's slides; points marked ‡ are notes beyond the slides.
window.COURSES = window.COURSES || {};
COURSES.qa = {
 "id": "qa",
 "name": "Software Quality Assurance",
 "short": "Quality",
 "code": "22H211-CS-EN-T1",
 "by": "Prof. Dr. Arabi Keshk, Prof. Mahmoud Gadallah",
 "focus": {
  "hot": {
   "en": "From classmates' notes: topics the doctor called important during the 2026/27 lectures. They all come from <b>Lectures 6 to 10</b>. In the 2026/2027 final, seven of the eight written questions came from these lectures; the eighth was the function pairs of a stack (<b>Lecture 4</b>). In the 2025/2026 final it was four of eight, and the rest came from <b>Lectures 3, 4 and 5</b>: branch and condition coverage, the triangle test cases, the queue, and web page testing. So start here, but do not skip those. It is a guide, not a promise for the next exam. Tick each one when you can explain it without notes.",
   "ar": "من ملاحظات زمايل من الدفعة: مواضيع الدكتور قال عليها مهمة في محاضرات <bdi dir=\"ltr\">2026/27</bdi>، وكلها من <b>المحاضرات 6 لـ 10</b>. في فاينال <bdi dir=\"ltr\">2026/2027</bdi>، 7 من الـ 8 أسئلة المقالي جم من المحاضرات دي، والتامن كان الـ function pairs بتاعة stack (<b>المحاضرة 4</b>). وفي فاينال <bdi dir=\"ltr\">2025/2026</bdi> كانوا 4 من 8، والباقي من <b>المحاضرات 3 و4 و5</b>: الـ branch والـ condition coverage، والـ test cases بتاعة المثلث، والـ queue، والـ web page testing. فابدأ من هنا، بس ماتسيبش دول. دي بتوجّهك، مش ضمان للامتحان الجاي. علّم على كل واحد لما تعرف تشرحه من غير ما تبص.",
   "items": [
    {"t": "CMM: what it is and its components", "ar": "الـ CMM: يعني إيه، والـ components بتاعته", "at": [[7, 1], [7, 2]], "vid": ["QA-L7-final.mp4", 47.2], "g": "CMM and ISO 9000", "g_ar": "الـ CMM والـ ISO 9000"},
    {"t": "The five levels of CMM", "ar": "الـ 5 levels بتوع الـ CMM", "at": [[7, 3]], "vid": ["QA-L7-final.mp4", 125.2], "came": "Finals 2026/27 and 2025/26"},
    {"t": "ISO 9000 and its 20 elements", "ar": "الـ ISO 9000 والـ 20 elements بتوعه", "at": [[7, 5], [7, 6]], "vid": ["QA-L7-final.mp4", 416], "came": "Final 2025/26 essay"},
    {"t": "The eight quality management principles", "ar": "الـ 8 quality management principles", "at": [[7, 7]], "vid": ["QA-L7-final.mp4", 590.6], "came": "Final 2026/27 essay"},
    {"t": "Software engineering standards", "ar": "الـ Software engineering standards", "at": [[7, 9]], "vid": ["QA-L7-final.mp4", 629.5]},
    {"t": "Six Sigma: the definitions", "ar": "تعريفات الـ Six Sigma", "at": [[8, 0]], "vid": ["QA-L8-final.mp4", 22.2], "g": "Six Sigma", "g_ar": "الـ Six Sigma"},
    {"t": "The methodology: DMAIC", "ar": "الـ methodology: الـ DMAIC", "at": [[8, 3], [10, 1]], "vid": ["QA-L8-final.mp4", 180.3], "came": "Finals 2026/27 and 2025/26"},
    {"t": "The principles of Six Sigma", "ar": "الـ principles بتوع الـ Six Sigma", "at": [[8, 5]], "vid": ["QA-L8-final.mp4", 458.7]},
    {"t": "Six Sigma belts", "ar": "الـ Six Sigma belts", "at": [[8, 7], [10, 7]], "vid": ["QA-L8-final.mp4", 505.9]},
    {"t": "Six Sigma tools", "ar": "الـ Six Sigma tools", "at": [[8, 8], [10, 7]], "vid": ["QA-L8-final.mp4", 529.5]},
    {"t": "Lean and Six Sigma", "ar": "الـ Lean والـ Six Sigma", "at": [[10, 0], [10, 3], [10, 4]], "vid": ["QA-L10-final.mp4", 103.7], "came": "Final 2026/27 essay"},
    {"t": "What quality is", "ar": "يعني إيه quality", "at": [[6, 0]], "vid": ["QA-L6-final.mp4", 23.6], "g": "Software Quality Assurance", "g_ar": "الـ SQA"},
    {"t": "The eight quality factors", "ar": "الـ 8 quality factors", "at": [[6, 1]], "vid": ["QA-L6-final.mp4", 45.8]},
    {"t": "SQA vs SQC", "ar": "الفرق بين الـ SQA والـ SQC", "at": [[6, 2]], "vid": ["QA-L6-final.mp4", 129.4]},
    {"t": "Testing vs QA", "ar": "الفرق بين الـ testing والـ QA", "at": [[6, 3]], "vid": ["QA-L6-final.mp4", 162.7]},
    {"t": "The tasks and role of testing", "ar": "الـ tasks والـ role بتوع الـ testing", "at": [[6, 3]], "vid": ["QA-L6-final.mp4", 162.7]},
    {"t": "Quality metrics", "ar": "الـ quality metrics", "at": [[6, 6]], "vid": ["QA-L6-final.mp4", 394.3], "came": "Finals 2026/27 and 2025/26"},
    {"t": "Quality indicators", "ar": "الـ quality indicators", "at": [[6, 7]], "vid": ["QA-L6-final.mp4", 497.5]},
    {"t": "The four types of maintenance", "ar": "الـ 4 types بتوع الـ maintenance", "at": [[9, 3], [9, 4]], "vid": ["QA-L9-final.mp4", 156.4], "came": "Final 2026/27 essay, midterm", "g": "Software maintenance", "g_ar": "الـ Software maintenance"},
    {"t": "The maintenance process, with its drawing", "ar": "الـ maintenance process والرسمة بتاعتها", "at": [[9, 8]], "vid": ["QA-L9-final.mp4", 477.1]}
   ]
  }
 },
 "lectures": [
  {
   "n": 1,
   "title": "Introduction to Software Testing",
   "notes": [
    {
     "h": "What is software testing?",
     "pts": [
      "Software testing is an <b>incremental and iterative</b> process for detecting defects and verifying that a software system meets its specified requirements. It is an <b>integral part of the SDLC</b> and identifies defects, flaws or errors in the application.",
      "It ensures <b>quality, reliability and user satisfaction</b>. Finding bugs early saves time and cost and increases customer confidence.",
      "<b>Miller's goal of testing</b>: \"The general aim of testing is to <b>affirm the quality</b> of software systems by <b>systematically exercising</b> the software in <b>carefully controlled circumstances</b>.\"",
      "<b>6 objectives of testing</b>:<br>(1) ensure the solution meets the <b>business requirements</b>, which enhances customer confidence<br>(2) catch bugs, errors and defects<br>(3) ensure the system is <b>stable and ready</b> for use<br>(4) identify <b>areas of weakness</b><br>(5) establish the <b>degree of quality</b><br>(6) determine <b>user acceptability</b>.",
      "Benefits to the organization: saves time and money (defects found early), stable product with less downtime, customer satisfaction."
     ]
    },
    {
     "h": "Evolution of software testing (Gelperin & Hetzel)",
     "table": [
      [
       "Period",
       "Orientation",
       "Meaning"
      ],
      [
       "Until 1956",
       "Debugging-oriented",
       "Testing meant debugging"
      ],
      [
       "1957–1978",
       "Demonstration-oriented",
       "Ensure the software meets its specifications"
      ],
      [
       "1979–1982",
       "Destruction-oriented",
       "Tests designed to find errors (Myers' era)"
      ],
      [
       "1983–1987",
       "Evaluation-oriented",
       "Introduced verification and validation"
      ],
      [
       "1988–2000",
       "Prevention-oriented",
       "Prevent defects through early test design and planning"
      ]
     ],
     "pts": [
      "<b>Deve Gelperin and William C. Hetzel</b> classified software testing based on the <b>goals and phases of testing</b>, as follows:"
     ]
    },
    {
     "h": "What is a bug? (5 conditions)",
     "pts": [
      "A <b>bug</b> is an error in a program that may produce an incorrect or undesired result or stop it from working correctly. In testing, a bug means <b>anything that affects quality</b>. Other names: defect, fault, problem, error, incident, anomaly, failure, variance, inconsistency.",
      "The conditions can be applied to a calculator to understand them better. We know that the calculator should perform the operations of <b>addition, subtraction, multiplication and division</b>.",
      "<b>1.</b> The software does <b>not do</b> what the specification says it should. <i>Calculator: the + key does not work.</i>",
      "<b>2.</b> The software does what the specification says it should <b>not</b> do (opposite behaviour). <i>Calculator crashes/freezes.</i>",
      "<b>3.</b> The software does something the specification <b>does not mention</b>. <i>Calculator has an extra \"square\" function not in the spec.</i>",
      "<b>4.</b> The software does not do something it <b>should (mandatory) do</b> although the spec may not mention it. <i>Weak battery → wrong answers.</i>",
      "<b>5.</b> The software is <b>difficult to understand</b>, has cumbersome steps, or is <b>slow</b> (customer's perspective). <i>Buttons too small, lights too flashy to read the answer.</i>",
      "Condition 5 brings the <b>customer perspective</b>: it occurs whenever the performance of the software is not acceptable to the user. The <b>feedback of the tester</b> becomes important, as it brings out the negatives even before the product reaches the customer."
     ]
    },
    {
     "h": "Types of bugs and why they occur",
     "table": [
      [
       "Bug type",
       "Examples"
      ],
      [
       "Conceptual",
       "Wrong syntax, misspelled keywords, flawed design logic"
      ],
      [
       "Math",
       "Divide-by-zero, overflow, rounding errors"
      ],
      [
       "Logical",
       "Infinite loops, wrong logic, incorrect conditions"
      ],
      [
       "Resource",
       "Buffer overflow, access violations, uninitialized variables"
      ],
      [
       "Co-programming",
       "Deadlocks, race conditions, concurrency issues"
      ],
      [
       "Team working",
       "Outdated documentation, mismatched files, incorrect linking"
      ]
     ]
    },
    {
     "h": "Reasons for bugs and the cost of bugs",
     "pts": [
      "<b>7 reasons</b>:<br>(1) <b>Human factor</b>: mistakes in logic or syntax<br>(2) <b>Communication failure</b> between teams<br>(3) <b>Unrealistic development timeframe</b><br>(4) <b>Poor design logic</b> (inadequate research, misunderstood feasibility)<br>(5) <b>Poor coding practices</b> (inefficient methods and <b>faulty tools</b>)<br>(6) <b>Lack of skilled testing</b><br>(7) <b>Change requests</b> at the last minute.",
      "Explanations:<br>• <b>Communication failure</b>: miscommunication between teams leads to errors in design or development.<br>• <b>Unrealistic development timeframe</b>: tight deadlines cause poor design and testing compromises.<br>• <b>Lack of skilled testing</b>: unskilled testers fail to detect hidden issues.<br>• <b>Change requests</b>: last-minute requirement or tool changes introduce new defects.",
      "<b>Cost of fixing depends on when the bug is found</b>:<br>• <b>Requirement stage</b>: <b>low</b> cost; easy to correct early errors.<br>• <b>Coding stage</b>: <b>moderate</b> cost; the developer can fix it easily if caught early.<br>• <b>Integration</b>: <b>higher</b> (developer + engineers).<br>• <b>Testing</b>: <b>very costly</b> (developers, engineers, managers, delays).<br>• <b>Production</b>: <b>extremely costly</b> (reputation, financial or legal penalties).",
      "Real example: the <b>Patriot missile failure (Gulf War, 1991)</b> was caused by a <b>timing bug</b> and led to the death of <b>28 soldiers</b>.",
      "It is a real-world example of how a <b>single software bug</b> can have a catastrophic result."
     ]
    },
    {
     "h": "Software development models: Waterfall",
     "pts": [
      "<b>1.3 Software development models</b>: the software development life cycle consists of several phases, from the project's conception to its completion. Different models such as <b>Waterfall, V, Spiral, RAD, Prototyping and Agile</b> are used depending on project requirements. The testing approach also varies according to the nature of each model.",
      "<b>Waterfall</b> (one of the oldest, sequential): System Engineering → Analysis → Design → Coding → Testing → Maintenance.",
      "The Waterfall process starts at the <b>system level</b> and is followed by phases like analysis, design, coding, testing and maintenance, as depicted in Figure 1.1.",
      "Figure 1.1 (Waterfall Model): six hexagons step down like a staircase: <b>System Engineering → Analysis → Design → Coding → Testing → Maintenance</b>, each joined to the next by an arrow. A vertical line rises from Maintenance on the right and is joined by two-headed arrows to every earlier phase (Testing, Coding, Design, Analysis, System Engineering), so each later phase can feed back to the earlier ones.",
      "<b>The six phases</b>:<br>• <b>System Engineering</b>: defines both <b>software and hardware requirements</b>.<br>• <b>Analysis</b>: feasibility study, goals, performance and interface requirements.<br>• <b>Design</b>: translates requirements into software structure, such as database design, to guide coding and ensure quality.<br>• <b>Coding</b>: developers write the program code based on the design specifications.<br>• <b>Testing</b>: the software is tested to detect bugs and verify that it meets the stated requirements.<br>• <b>Maintenance</b>: fixes issues and updates the software as new needs arise.",
      "<b>Advantages</b>: simple, structured, clear documentation, early requirements, easy management.<br><b>Drawback</b>: errors made in early phases can carry over to later stages, causing delays and increased costs, since problems must be <b>fixed at multiple points</b>."
     ],
     "fig": [
      "qa-waterfall",
      "qa-waterfall-flow"
     ],
     "figH": {
      "qa-waterfall": "Figure 1.1: the Waterfall Model, phase by phase",
      "qa-waterfall-flow": "Waterfall in action: how the work flows down the phases, and what an early error costs"
     }
    },
    {
     "h": "Spiral model",
     "pts": [
      "<b>Spiral</b>: iterative, overcomes waterfall limits. Four phases repeated in cycles: <b>Planning → Risk analysis → Design engineering → Customer evaluation (testing & evaluation)</b>. Usually <b>2 or 3 prototypes</b> before the final product.",
      "In the Spiral model the phases are repeated in cycles <b>until all issues are resolved</b>. Each prototype goes through the <b>full cycle</b> to identify and fix problems.",
      "<b>The four phases</b>:<br>• <b>Planning</b>: defines specifications, objectives, constraints and strategies; all the alternatives that help in developing a cost-effective project are analyzed and all possible risks involved in the project development are identified.<br>• <b>Risk analysis</b>: identifies possible risks and evaluates cost-effective solutions.<br>• <b>Design engineering</b>: the actual software is developed iteratively.<br>• <b>Testing & evaluation</b>: customers test the product and provide feedback to improve it; during this cycle all the phases concentrate on the feedback received from the customer and the testing team to resolve the drawbacks and bugs found in each prototype.",
      "Figure 1.2 (Spiral Model): <br>• <b>Quadrants</b>: two axes split the figure into four: <b>Plan</b> (top left), <b>Risk Analysis</b> (top right), <b>Design</b> (bottom right) and <b>Testing</b> (bottom left).<br>• <b>Axes</b>: the vertical axis points up to <b>Cumulative cost</b>, the horizontal axis points left to <b>Review</b>, and a curved <b>Progress</b> arrow at the top shows the spiral turning clockwise and widening outward.<br>• <b>Left of the vertical axis</b> (inside out): Requirements plan, Concept of operation, Development plan, Test plan, Release.<br>• <b>Right of it, upper part</b>: Risk analysis on each loop, with a shaded wedge widening into <b>Prototype 1, Prototype 2 and Operational Prototype</b>.<br>• <b>Right of it, lower part</b>: Concept of requirements, Requirements, Draft, Detailed design, Code, Integration, Test, Verification & Validation (twice) and Implementation; the spiral ends with an arrow at Release.",
      "<b>Advantages</b>: manages risks early, flexible, customer feedback, prototyping, suits complex projects.<br><b>Drawback</b>: the main drawback of the model is the amount of time taken to complete the iterations, which can increase costs. Although it improves problem-solving and customer involvement, the Spiral Model can be time-consuming and costly due to multiple iterations and <b>continuous testing</b>."
     ],
     "fig": [
      "qa-spiral"
     ],
     "figH": {
      "qa-spiral": "Figure 1.2: the Spiral Model, quadrant by quadrant"
     }
    },
    {
     "h": "V-Model",
     "pts": [
      "Integrates testing into <b>every stage</b> of the SDLC, with early testing starting from the requirements phase. Development goes <b>high level → low level</b> (left side, down); testing goes <b>low level → high level</b> (right side, up).",
      "It ensures continuous quality checks throughout the process. The <b>salient aspect</b> of the V model is that it portrays distinct testing levels and illustrates how each level addresses a different stage of the lifecycle. The development activities begin with defining the business requirements. The model is shaped like a \"V\": the <b>left side</b> represents development activities (from business requirements to detailed design) and the <b>right side</b> represents the corresponding <b>testing phases</b> (from unit testing to acceptance testing).",
      "<b>Test levels</b>:<br>• <b>Unit</b>: individual modules.<br>• <b>Integration</b>: interactions between modules.<br>• <b>System</b>: the whole system meets design and performance.<br>• <b>Acceptance</b>: done by the customer to confirm business requirements.",
      "During the <b>unit design stage</b>, the individual programs or modules of the entire software are specified, and the test cases for unit testing are developed based on them. Test cases are constructed to check various aspects of the software: these checks test the actual program structure or whether the software functions as per the specification.",
      "Example (calculator): test code logic of calculations, memory per module, how modules are linked, overall efficiency.",
      "<b>Advantage</b>: early verification and validation reduce defects <b>and improve quality</b>.<br><b>Drawback</b>: less effective when requirements are incomplete or badly documented; not suitable for every project."
     ]
    },
    {
     "h": "V-Model mapping (figure)",
     "table": [
      [
       "Left side (development)",
       "Plan produced",
       "Right side (testing)"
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
       "–",
       "–"
      ]
     ],
     "pts": [
      "Figure 1.3 (V Model): the boxes form a V. Down the left arm (arrows pointing down): Requirements Specifications → Functional Specifications → System Design → Unit Design → <b>Code</b> at the bottom. Up the right arm (arrows pointing up): Code → Unit Test → Integration Test → System Test → Acceptance Test. Dashed arrows run across from each left box to its partner on the right, labelled with the plan: <b>Acceptance Test Plan, System Test Plan, Integration Test Plan</b>; between Unit Design and Unit Test the label is <b>Test Cases</b>."
     ],
     "fig": "qa-vmodel",
     "figH": {
      "qa-vmodel": "Figure 1.3: the V Model, each development stage and the test level that checks it"
     }
    },
    {
     "h": "RAD model",
     "pts": [
      "<b>RAD</b> (Rapid Application Development): built from business, project-management and SRS requirements. A prototype is matched against requirements; if there is a gap, another prototype is built. <b>Linear sequential</b> with an <b>extremely short cycle</b> and <b>reusable components</b>.",
      "When the requirements are well understood and defined, the RAD process enables the development team to develop the final product in a <b>shorter period</b>.",
      "<b>RAD phases</b>: Requirements planning → Design (prototype) → Construction → Testing &amp; handover.<br>• <b>Requirements planning</b>: collecting project requirements and creating an outline.<br>• <b>Design phase</b>: building a prototype that includes all requirements and necessary changes.<br>• <b>Construction phase</b>: developing and improving prototypes using RAD tools until the customer is satisfied.<br>• <b>Testing and handover</b>: using reusable components to reduce testing time before delivering the final product.",
      "<b>Advantages</b>: fast development with prototypes, flexible to changes, involves customer feedback, reduces risk, and <b>ensures high quality</b>.<br><b>Disadvantages</b>: a missing reusable component can make the project fail; only for small, simple projects, not complex ones."
     ],
     "fig": [
      "qa-rad"
     ],
     "figH": {
      "qa-rad": "RAD in action: from the requirements to a prototype to the handover"
     }
    },
    {
     "h": "Agile model, XP and TDD",
     "pts": [
      "<b>Agile</b>: most widely used model today. <b>Incremental</b>, short cycles, small releases, constant feedback and <b>continuous collaboration</b> of customers, developers and testers. Approaches: <b>DSDM, SCRUM, XP</b> (XP most popular).",
      "Unlike traditional sequential models like Waterfall or Spiral, Agile is designed to handle <b>complex projects with continuous changes</b> by responding quickly and efficiently. It relies on <b>constant feedback</b> to divide work into small, testable parts that are refined based on user input. Each release builds on the previous one and is thoroughly tested to fix bugs early. The continuous collaboration between customers, developers and testers ensures that requirements are met accurately.<br>DSDM = <b>Dynamic Systems Development Method</b>; XP = <b>Extreme Programming</b>.",
      "<b>XP</b>: programmers work in <b>pairs</b> (one codes, one reviews/tests). <b>TDD</b> = write test cases <b>before</b> code, in five steps:",
      "TDD, a main XP practice, writes test cases before coding <b>to ensure quality and reduce errors</b>.<br>(1) <b>Create the test code</b>: the developer writes automated test scripts before writing the actual program code; these tests define what the software should do.<br>(2) <b>Write or modify the functional code</b>: the developer then writes the actual code to pass the predefined test cases; the code is adjusted until it meets all test requirements.<br>(3) <b>Create additional tests</b>: the tester adds more tests with different inputs based on the complexity of the module.<br>(4) <b>Test the functional code</b>: the functional code is tested repeatedly using the created test cases until all tests pass successfully.<br>(5) <b>Refactor the code</b>: the developer improves the code to make it easier to maintain, extend and update; this step removes duplicate or unused code and reduces complexity.",
      "Figure 1.4 (Agile Model): five boxes stacked top to bottom, joined by downward arrows: Create the test code → Write or modify the function code → Create additional tests → Test the functional code → Refactor the code. A loop arrow goes from <b>Test the functional code</b> back up to <b>Write or modify the function code</b>.",
      "In summary, in the Agile approach, <b>testers play a key role</b> in ensuring software quality and efficiency through continuous testing and feedback.",
      "<b>Advantages</b>: flexible, feedback, fast delivery, better quality.<br><b>Disadvantages</b>: needs active customer involvement, hard for large teams, scope creep."
     ],
     "fig": [
      "qa-agile",
      "qa-tdd"
     ],
     "figAt": {
      "qa-agile": 1,
      "qa-tdd": 4
     },
     "figH": {
      "qa-agile": "Agile in action: short cycles and small releases with constant feedback",
      "qa-tdd": "Figure 1.4: the Agile Model, the five steps of test-driven development (TDD)"
     }
    },
    {
     "h": "Summary",
     "pts": [
      "<b>Summary of the models</b>:<br>• Waterfall is sequential.<br>• <b>V and Spiral</b> use testing as an integral part, so they are more efficient than waterfall.<br>• Agile is considered to be the <b>most advanced and efficient</b> type of software development model.<br>• Extreme Programming (XP) is a method developed based on the agile model, which uses test driven development (TDD) to develop highly efficient software.",
      "Summary (1.4): software testing demonstrates that a program performs the intended functions correctly; the goal of software testing is to ensure that the product is error free. Detecting bugs is the most important part of a software testing process; these bugs can be an error in the program or issues that affect the quality of the software. Bugs can prove to be very costly: they take time to resolve, affecting the project timelines and cost, and they also result in losses, as the company may have to compensate the customer with money or by replacing the defective product. They can also damage the reputation of the company.",
      "Summary (1.4): depending on the <b>kind of error or the reason for error</b>, bugs are classified into various types such as bugs due to conceptual error, math bugs, logical bugs, resource bugs, co-programming bugs and team working bugs.",
      "Summary (1.4): bugs in software can occur due to various reasons such as <b>human error, lack of communication, tight time lines, improper design logic, inefficient coding practices and unskilled testers</b>."
     ],
     "fig": [
      "qa-models-compare"
     ],
     "figAt": {
      "qa-models-compare": 0
     },
     "figH": {
      "qa-models-compare": "Comparing the models: where testing happens in each one"
     }
    }
   ],
   "cards": [
    [
     "Software testing (definition)",
     "An incremental and iterative process for detecting defects and verifying that a system meets specified requirements."
    ],
    [
     "Miller's aim of testing",
     "To affirm the quality of software systems by systematically exercising the software in carefully controlled circumstances."
    ],
    [
     "1957–1978",
     "Demonstration-oriented testing: ensure software meets its specifications."
    ],
    [
     "1979–1982",
     "Destruction-oriented testing: tests designed to find errors (Myers)."
    ],
    [
     "1983–1987",
     "Evaluation-oriented: introduced verification and validation."
    ],
    [
     "1988–2000",
     "Prevention-oriented: prevent defects with early test design and planning."
    ],
    [
     "Math bugs",
     "Divide-by-zero, overflow, rounding errors."
    ],
    [
     "Co-programming bugs",
     "Deadlocks, race conditions, concurrency issues."
    ],
    [
     "Team working bugs",
     "Outdated documentation, mismatched files, incorrect linking."
    ],
    [
     "Cheapest stage to fix a bug",
     "Requirement stage. Production stage is extremely costly."
    ],
    [
     "Patriot missile (1991)",
     "A timing bug caused the death of 28 soldiers."
    ],
    [
     "Spiral phases",
     "Planning, risk analysis, design engineering, customer evaluation (repeated in cycles)."
    ],
    [
     "V-model: acceptance test plan is written at",
     "The requirements specifications stage."
    ],
    [
     "RAD disadvantages",
     "A missing reusable component can cause failure; only for small, simple projects."
    ],
    [
     "TDD steps",
     "Create test code, write functional code, create additional tests, test functional code, refactor."
    ]
   ],
   "qa": [
    [
     "List the objectives of software testing.",
     "1) Ensure the solution meets business requirements (customer confidence).<br>2) Catch bugs, errors and defects.<br>3) Ensure the system is stable and ready.<br>4) Identify areas of weakness.<br>5) Establish the degree of quality.<br>6) Determine user acceptability."
    ],
    [
     "State the five conditions that mean a bug exists, with the calculator example.",
     "1) Does not do what the spec says (+ key does not work).<br>2) Does what the spec says it should not (crashes).<br>3) Does something the spec does not mention (extra square function).<br>4) Does not do something it should although not mentioned (wrong answers on weak battery).<br>5) Hard to understand, cumbersome or slow (buttons too small, lights too flashy)."
    ],
    [
     "Explain how the cost of a bug depends on when it is found.",
     "Requirement stage: low cost. Coding: moderate. Integration: higher, needs developers and engineers. Testing: very costly, involves managers and delays the project. Production: extremely costly, damages reputation and may cause financial or legal penalties (e.g. Patriot missile 1991)."
    ],
    [
     "Compare Waterfall and Spiral.",
     "Waterfall is linear and sequential, testing comes near the end, simple and well documented, but early errors carry over and are expensive. Spiral is iterative with planning, risk analysis, engineering and customer evaluation in each cycle, uses 2 to 3 prototypes, manages risk early, but is time-consuming and costly."
    ],
    [
     "Explain how test cases are developed at every stage in the V-model.",
     "Each development stage on the left produces a test plan for the matching test level on the right: requirements to acceptance test plan, functional specs to system test plan, system design to integration test plan, unit design to unit test cases. So testing is planned early and in parallel with development."
    ]
   ],
   "quiz": [
    {
     "q": "Demonstration-oriented testing was followed during which period?",
     "o": [
      [
       "1957–1978",
       "Correct. Demonstration-oriented testing ensured the software met its specifications."
      ],
      [
       "1979–1982",
       "That is destruction-oriented testing (Myers' era)."
      ],
      [
       "1983–1987",
       "That is evaluation-oriented (verification and validation)."
      ],
      [
       "1988–2000",
       "1988–2000 is the prevention-oriented period, when defects were prevented through early test design and planning, not demonstration (L1, Evolution of testing)."
      ]
     ],
     "a": 0,
     "src": "Summary MCQ"
    },
    {
     "q": "Which reason for bugs covers errors caused by incorrect usage of logic or syntax?",
     "o": [
      [
       "Communication failure",
       "Communication failure is miscommunication between teams (e.g. developers misreading requirements), not a developer's own logic or syntax mistake."
      ],
      [
       "Human factor",
       "Correct. Developers may make mistakes in logic or syntax."
      ],
      [
       "Lack of skilled testing",
       "Lack of skilled testing means testers miss hidden issues; it explains why bugs survive, not why logic or syntax errors are made."
      ],
      [
       "Unrealistic timeframe",
       "An unrealistic development timeframe is about tight deadlines pushing rushed work; the reason named for logic/syntax mistakes is the human factor."
      ]
     ],
     "a": 1,
     "src": "Summary MCQ"
    },
    {
     "q": "During which stage of the V-model is the acceptance test plan developed?",
     "o": [
      [
       "Requirements specifications",
       "Correct. The top-left stage produces the acceptance test plan."
      ],
      [
       "Functional specifications",
       "The functional specifications stage produces the system test plan, one level below the requirements stage on the left side of the V (L1, V-model mapping)."
      ],
      [
       "System design",
       "The system design stage produces the integration test plan, not the acceptance test plan (L1, V-model mapping)."
      ],
      [
       "Integration test",
       "This is on the testing side, not where plans are written."
      ]
     ],
     "a": 0,
     "src": "Summary MCQ"
    },
    {
     "q": "\"The year 1988–2000 followed a prevention-oriented approach.\"",
     "o": [
      [
       "True",
       "Correct. The lecture lists 1988–2000 as prevention-oriented: focused on preventing defects through early test design and planning. (‡ The summary sheet's key marks this False, which contradicts the slide.)"
      ],
      [
       "False",
       "The lecture table clearly says 1988–2000 = prevention-oriented."
      ]
     ],
     "a": 0,
     "src": "Summary T/F"
    },
    {
     "q": "A calculator shows a \"square\" function that is not mentioned in the product specification. Which bug condition is this?",
     "o": [
      [
       "Condition 1: does not do what the spec says",
       "Condition 1 is failing to do what the spec says, like the + key not working; the square function is extra behaviour, not missing behaviour."
      ],
      [
       "Condition 2: does what the spec says it should not",
       "Condition 2 is doing what the spec says it should not (the calculator crashing or freezing); an unmentioned extra feature is condition 3."
      ],
      [
       "Condition 3: does something the spec does not mention",
       "Correct. Extra, unspecified behaviour is condition 3."
      ],
      [
       "Condition 5: hard to use or slow",
       "Condition 5 is the customer's usability view."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which bug type includes deadlocks and race conditions?",
     "o": [
      [
       "Resource bugs",
       "Resource bugs are buffer overflow, access violations, uninitialized variables."
      ],
      [
       "Logical bugs",
       "Logical bugs are infinite loops and wrong conditions."
      ],
      [
       "Co-programming bugs",
       "Correct. Concurrency problems are co-programming bugs."
      ],
      [
       "Team working bugs",
       "Those are outdated documentation and mismatched files."
      ]
     ],
     "a": 2
    },
    {
     "q": "At which stage is fixing a bug EXTREMELY costly?",
     "o": [
      [
       "Requirement",
       "The requirement stage is the cheapest place to fix a bug: low cost, easy to correct early errors (‡ not on the slides: at this stage only documents change; no code, testers or customers are involved) (L1, Cost of bugs)."
      ],
      [
       "Coding",
       "Fixing a bug during coding has moderate cost; only the developer is involved and nothing has shipped (L1, Cost of bugs)."
      ],
      [
       "Testing",
       "The testing stage is very costly (developers, engineers, managers and delays), but production is the extremely costly stage (L1, Cost of bugs)."
      ],
      [
       "Production",
       "Correct. It damages reputation and may bring financial or legal penalties."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which waterfall phase defines BOTH software and hardware requirements?",
     "o": [
      [
       "Analysis",
       "Analysis covers feasibility, goals, performance and interface requirements."
      ],
      [
       "System engineering",
       "Correct. It defines software and hardware requirements needed for development."
      ],
      [
       "Design",
       "Design translates requirements into structure."
      ],
      [
       "Maintenance",
       "Maintenance fixes and updates after delivery."
      ]
     ],
     "a": 1
    },
    {
     "q": "How many prototypes are typically created in the Spiral model before the final product?",
     "o": [
      [
       "None",
       "The Spiral model is built around prototypes: each cycle of planning, risk analysis, engineering and evaluation produces one, so none is wrong."
      ],
      [
       "Exactly one",
       "The Spiral model repeats its four phases in several cycles, so it builds more than one prototype; the lecture says usually 2 or 3."
      ],
      [
       "Two or three",
       "Correct. The Spiral model repeats planning → risk analysis → design engineering → customer evaluation in cycles, usually producing 2 or 3 prototypes before the final product (L1, Spiral model)."
      ],
      [
       "Ten or more",
       "Ten or more prototypes would make the Spiral model, already time-consuming and costly, impractical; the lecture says usually 2 or 3."
      ]
     ],
     "a": 2
    },
    {
     "q": "In Test-Driven Development (XP), what is written FIRST?",
     "o": [
      [
       "The functional code",
       "Functional code comes second, written to pass the tests."
      ],
      [
       "The automated test code",
       "Correct. TDD writes tests before code: step 1 is create the test code, then write the functional code to pass it, add tests, test, and refactor (L1, XP and TDD)."
      ],
      [
       "The user manual",
       "A user manual is not one of the five TDD steps; TDD is about writing automated tests before the functional code."
      ],
      [
       "The refactored code",
       "Refactoring is step 5, the last TDD step, done after the functional code passes its tests (L1, XP and TDD)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which model is only suitable for small and simple projects and fails if a reusable component is missing?",
     "o": [
      [
       "Spiral",
       "Spiral suits large, complex projects because it manages risk early; its drawback is being time-consuming and costly, not missing reusable components."
      ],
      [
       "V-model",
       "The V-model's drawback is incomplete requirements."
      ],
      [
       "RAD",
       "Correct. These are exactly RAD's two disadvantages."
      ],
      [
       "Agile",
       "Agile handles complex projects with changing requirements; its drawbacks are needing active customer involvement, large teams and scope creep."
      ]
     ],
     "a": 2
    }
   ]
  },
  {
   "n": 2,
   "title": "Black Box Testing",
   "notes": [
    {
     "h": "Software testing terms",
     "table": [
      [
       "Term",
       "Meaning",
       "Example"
      ],
      [
       "Bug / Defect",
       "Flaw/error causing unintended results",
       "Login button not working"
      ],
      [
       "Verification",
       "\"Are we building the product right?\"",
       "Code reviews, design checks"
      ],
      [
       "Validation",
       "\"Are we building the right product?\"",
       "User acceptance testing"
      ],
      [
       "Quality Assurance (QA)",
       "Process-focused, preventive",
       "Process audits, checklists"
      ],
      [
       "Quality Control (QC)",
       "Product-focused, corrective",
       "Unit and system testing"
      ],
      [
       "Test Plan",
       "Document with test objectives and scope",
       "Describes login testing scope"
      ],
      [
       "Test Case",
       "Input, conditions and expected output",
       "Invalid password → \"Error\" message"
      ],
      [
       "Unit Testing",
       "Smallest testable component",
       "Function or module test"
      ],
      [
       "Integration Testing",
       "Tests interfaces between modules",
       "Payment module connects to billing"
      ],
      [
       "System Testing",
       "Tests complete system behaviour",
       "Ensure that specifications are met"
      ],
      [
       "Acceptance Testing",
       "Performed by user/customer",
       "Software product meets the requirements"
      ],
      [
       "Agile Testing",
       "Early customer-focused testing in agile cycles",
       "Sprint-based validation"
      ]
     ]
    },
    {
     "h": "Black-box (functional) testing",
     "pts": [
      "Also called <b>behavioral testing</b>. Focuses on functionality <b>without knowing the internal logic</b>. The tester analyses <b>inputs and expected outputs</b> and checks the software meets requirements.",
      "Figure (Black-box): an <b>Input</b> arrow points down into a closed grey box labelled <b>Software</b>, and an <b>output</b> arrow points down out of it; the tester sees only the input and the output.",
      "<b>Advantages</b>:<br>• no need to understand the code<br>• quick test-case development<br>• helps <b>expose ambiguities in specifications</b><br>• suitable for user-perspective (GUI) testing.",
      "<b>Disadvantages</b>:<br>• cannot test all possible inputs<br>• hard to design cases if requirements are unclear<br>• bugs in complex areas may go undetected.",
      "<b>ATM example</b>: the tester acts as a customer and checks functions through the GUI (display changes when the card is detected, password masking, navigating from the main menu to a function) without knowing the internal logic.",
      "<b>Static testing</b> = testing something that is <b>not running</b> (examining and reviewing it).<br><b>Dynamic testing</b> = running and using the software."
     ],
     "fig": "qa-blackbox",
     "figAt": {
      "qa-blackbox": 1
     },
     "figH": {
      "qa-blackbox": "Black-box testing: input in, output out, the inside stays closed"
     }
    },
    {
     "h": "Static vs dynamic black-box testing",
     "pts": [
      "<b>Static black-box</b>: testing <b>without executing</b> the software; focuses on the <b>specification</b>.<br>• Purpose: ensure completeness and appropriateness.<br>• Key document: the specification (e.g. user manual) from early SDLC.<br>• Goal: bug-free, clear, user-focused documentation.",
      "<b>Dynamic black-box</b>: testing by <b>executing</b> the software with data, without knowing the inside code (customer view, also called <b>exploratory</b>/behavioral testing). You should have the specification.",
      "Figure (Dynamic black-box): <b>Inputs</b> → a dark box marked <b>?</b> and labelled <b>Software</b> → <b>Outputs</b>. A callout pointing at the inputs says <b>Exploratory Testing</b>, and the caption under it is <b>behavioral testing</b>.",
      "Steps to begin DBB testing:<br>(1) have the documents/specifications<br>(2) define test cases.<br>Example (Windows calculator addition): 0+0=0, 0+1=1, 254+1=255, 255+1=256, 256+1=257.",
      "<b>Start with test-to-pass</b> (confirm it works normally with standard input) <b>then test-to-fail</b> (push it to its limits with extreme inputs)."
     ],
     "fig": "qa-dynamic-bb",
     "figAt": {
      "qa-dynamic-bb": 2
     },
     "figH": {
      "qa-dynamic-bb": "Dynamic black-box testing: run the software, watch only inputs and outputs, then try the calculator cases"
     }
    },
    {
     "h": "Test-to-pass vs test-to-fail",
     "pts": [
      "<b>Test-to-pass</b>: assure the software <b>minimally works</b> (\"kindness dealing\"); test in normal cases using boundaries, sub-boundaries and default data. Car example: drive it normally before crash-testing it. Don't be surprised to find bugs even in test-to-pass.",
      "Figure (Car example): \"Use test-to-pass to reveal bugs before you test-to-fail.\" On the left, a driver waves from a car driven normally (<b>Test-to-pass</b>); on the right, a dented car with a cracked windscreen speeds off with smoke behind it (<b>Test-to-fail</b>).",
      "<b>Test-to-fail</b>: find weaknesses by using <b>abnormal cases</b> (forcing an error).",
      "Error messages: saving to a disk with no disk inserted. The spec says it should show an error, so it looks like test-to-pass, but you are also forcing an error, so it is test-to-fail. <b>In the end it is probably both.</b>"
     ],
     "fig": "qa-pass-fail",
     "figAt": {
      "qa-pass-fail": 1
     },
     "figH": {
      "qa-pass-fail": "The car example: test-to-pass before test-to-fail"
     }
    },
    {
     "h": "Equivalence partitioning (EP)",
     "pts": [
      "EP groups test cases into categories and <b>reduces the number of test cases without lowering test quality</b>. An equivalence class (partition) is a set of test cases that <b>tests the same thing or reveals the same bug</b>, so testing <b>one case from each class</b> is enough.",
      "<b>Objective</b>: identify test cases that produce <b>similar results</b>. Since test cases in the same class are equivalent, testing <b>one case from each class</b> is enough to detect bugs.",
      "<b>Benefits</b>: greatly reduces the number of test cases; saves time and effort while still ensuring good coverage.",
      "Equivalence partitioning is the process of <b>methodically reducing the huge set of possible test cases into a much smaller one</b>. <b>Partition</b>: a set of test cases that test the same thing.",
      "Classes: <b>valid</b> (satisfy the condition) and <b>invalid</b> (do not satisfy it). Example: 1+1, 1+2… are one partition; 1+999999999999999999999999999 is another (it may overflow).",
      "<b>Driving license example</b>: age above 18 and at most 60 is eligible. Classes: valid = 18 to 60; invalid = below 18; invalid = above 60 → <b>3 classes</b>.",
      "<b>Program example</b>: accepts <b>4 to 10 inputs</b>, each a <b>5-digit integer ≥ 10,000</b>.<br>Number of inputs:<br>• less than 4 (invalid, test 3)<br>• 4–10 (valid, test 4, 7, 10)<br>• more than 10 (invalid, test 11).",
      "Partition the system inputs and outputs into <b>'equivalence sets'</b>.",
      "Input values 10,000–99,999 → partitions <b>&lt;10,000</b>, <b>10,000–99,999</b>, <b>&gt;99,999</b>.<br><b>6 test cases</b>:<br>• 00000 (invalid special value)<br>• 09999 (invalid left boundary)<br>• 10000 (valid left boundary)<br>• 50000 (valid mid)<br>• 99999 (valid right boundary)<br>• 100000 (invalid right boundary).",
      "Figure (EP example): two partition bars.<br>• <b>Number of input values</b>: Less than 4 (Invalid) | Between 4 and 10 (Valid) | More than 10 (Invalid), with arrows at <b>3, 4, 7, 10, 11</b>.<br>• <b>Input values</b>: Less than 10000 (Invalid) | Between 10000 and 99999 (Valid) | More than 99999 (Invalid), with arrows at <b>9999 (BV), 10000, 50000 (Mid-point), 99999, 100000 (BV)</b>. A red \"Valid\" line spans the middle partition of each bar."
     ],
     "fig": "qa-ep-boundary",
     "figAt": {
      "qa-ep-boundary": 9
     },
     "figH": {
      "qa-ep-boundary": "Try it: find the partition and the boundary values of any input"
     }
    },
    {
     "h": "Data testing and boundary conditions",
     "pts": [
      "Software = <b>data</b> (keyboard input, mouse clicks, disk files, printouts…)<br>+ <b>program</b> (executable flow, transitions, logic, computations).<br>Goal: reduce test cases using partitions based on <b>boundary conditions, sub-boundary conditions, nulls and bad data</b>.",
      "Examples of data:<br>• the words you type into a word processor<br>• the numbers entered into a spreadsheet<br>• the picture printed by your photo software<br>• the backup files stored on your floppy disk<br>• the data being sent by your modem over the phone lines.",
      "<b>Boundary conditions</b>: situations at the <b>edge of the planned operational limits</b>. Programming is susceptible to problems at its edges (like the edge of a cliff).",
      "Figure 5.5: \"A software boundary is much like the edge of a cliff\" (a person walking with a dog right at the edge of a cliff).",
      "<b>Boundary examples</b>:<br>• Text field 1–255 chars: valid 1, 255 (and 254); invalid <b>0 and 256</b>.<br>• CD-R: very small file, file at the disc limit, empty file, file too large.<br>• Print multiple pages per sheet: 1, the maximum, 0 and max+1.<br>• 9-digit ZIP: 00000-0000, 99999-9999, one digit more or less.",
      "<b>Bugs increase at the boundaries</b>, but testing the edges only may not be sufficient, so we must use equivalence partitions to test all data in, out of and at the boundary.<br>• Test: data that works, data that does not work, data at the boundary.<br>• Floppy example: very small file, very large file that fits, empty file, file too large.",
      "Floppy disk program (write and read from a floppy disk): boundary = <b>max file, min file</b>. <b>Searching for boundaries in software is a very important task.</b>"
     ],
     "fig": "qa-cliff",
     "figAt": {
      "qa-cliff": 3
     },
     "figH": {
      "qa-cliff": "Figure 5.5: a software boundary is like the edge of a cliff"
     }
    },
    {
     "h": "Exercise 1: boundary tests of a date field",
     "pts": [
      "<b>Question</b>: a date field has the form <b>MM/DD/YYYY</b>. Identify the boundary tests you would run.",
      "<b>Valid days</b> depend on the month, so there are <b>4 equivalence classes</b>: months of <b>28</b> days, <b>29</b> days (February in a leap year), <b>30</b> days and <b>31</b> days.<br><b>Valid months</b>: 1–12. <b>Years</b>: 0–9999 or another plausible range.",
      "<b>How to read the table</b>: pick a month of that class, then combine one day from the second column with one year from the third. The days are just outside, on, and just past the edge: 0 and 1 at the bottom, the last day and one more at the top.",
      "The midterm 2026/27 asked the short form, the boundary tests for the field <b>Day</b> alone, with the choices 28, 29 and \"30, 31\". The answer is <b>All answers</b>, because the last day depends on the month. ‡ For the month itself, test 0, 1, 12, 13."
     ],
     "table": [
      [
       "Month class",
       "Days to test",
       "Years to test"
      ],
      [
       "28-day month",
       "0, 1, 28, 29",
       "0, 2000, 9999, 10000, a leap year"
      ],
      [
       "29-day month (leap)",
       "0, 1, 29, 30",
       "0, 2000, 9999, 10000, a leap year"
      ],
      [
       "30-day month",
       "0, 1, 30, 31",
       "0, 2000, 9999, 10000, a leap year"
      ],
      [
       "31-day month",
       "0, 1, 31, 32",
       "0, 2000, 9999, 10000, a leap year"
      ]
     ]
    },
    {
     "h": "State testing",
     "pts": [
      "<b>Software state</b>: the condition or mode the software is currently in (e.g. Paint's pencil state vs airbrush state). <b>State testing</b> verifies the program's logic through its states and the <b>transitions</b> between them.",
      "A <b>state transition map</b> (from the spec or drawn by you with boxes, arrows, circles) shows:<br>(1) each unique state<br>(2) the input/condition that moves from one state to the next<br>(3) conditions set and output produced when a state is entered or exited.<br>The state transition map may be in the specification, or we may make it. We can use any diagram that <b>all the team accept</b> (e.g. boxes, arrows, circles).<br>Draw it <b>from the user's view</b>.",
      "Figure 5.10 (state transition diagrams can be drawn using different techniques), the same password example drawn two ways.<br>• <b>Boxes and arrows</b>: Idle → (Esc Key Pressed / Display Password Box) → <b>Waiting for password</b>; Incorrect Password / Clear the field loops back to Waiting for password; Correct Password / Initiate Destruct leaves it.<br>• <b>Circles</b>: Idle (double circle) → Esc Key Pressed → <b>Wait for Password</b> → Correct Password; Incorrect Password loops back to Wait for Password.<br>Remember: create your map from the <b>user's view</b> of the software.",
      "<b>5 ways to reduce states/transitions to test</b>:<br>(1) visit each state at least once<br>(2) test the most common state-to-state transitions<br>(3) test the least common paths<br>(4) test all error states and returning from them<br>(5) test random transitions.",
      "Check all <b>state variables</b>.<br>Paint's startup state:<br>• window as last shown<br>• same size as last time<br>• blank drawing area<br>• tool box/color box/status bar shown<br>• pencil selected<br>• black on white<br>• document \"untitled\".",
      "Figure .11 (<b>The Windows Paint opening screen in the startup state</b>): a window titled \"untitled - Paint\" with the menu File, Edit, View, Image, Colors, Help; the tool box on the left with the <b>pencil</b> tool selected; a blank white drawing area with the pencil cursor; the color box at the bottom (black foreground on white background) and the status bar \"For Help, click Help Topics on the Help Menu\" with the cursor position 194,155."
     ],
     "fig": [
      "qa-paint-states",
      "qa-password-states"
     ],
     "figAt": {
      "qa-password-states": 2,
      "qa-paint-states": 5
     },
     "figH": {
      "qa-paint-states": "Try it: Paint's pencil and airbrush states, and its startup state",
      "qa-password-states": "Figure 5.10: one password state diagram drawn two ways"
     }
    },
    {
     "h": "Worked example: media player state diagram",
     "table": [
      [
       "From state",
       "Input",
       "To state"
      ],
      [
       "OFF",
       "play",
       "PLAY"
      ],
      [
       "OFF",
       "fast forward",
       "FAST FORWARD"
      ],
      [
       "PLAY",
       "stop",
       "OFF"
      ],
      [
       "PLAY",
       "fast forward",
       "FAST PLAY"
      ],
      [
       "FAST FORWARD",
       "stop",
       "OFF"
      ],
      [
       "FAST FORWARD",
       "play",
       "PLAY"
      ],
      [
       "FAST PLAY",
       "stop",
       "PLAY"
      ],
      [
       "FAST PLAY",
       "fast forward",
       "FAST FORWARD"
      ]
     ],
     "pts": [
      "A media player has three operations: <b>play, fast forward and fast play</b>. Play and fast forward are activated using the play and fast forward buttons respectively. These operations can be cancelled using the <b>stop</b> button. The media player's operation is specified using the state transition diagram (states OFF, PLAY, FAST FORWARD, FAST PLAY) shown in the table below."
     ],
     "fig": "qa-media-player",
     "figAt": {
      "qa-media-player": 0
     },
     "figH": {
      "qa-media-player": "Try it: press the media player's buttons and visit every state"
     }
    },
    {
     "h": "Media player answers",
     "pts": [
      "<b>All states at least once</b> (minimum = 1 test case): &lt;Off&gt; play → fast forward → fast forward (visits OFF, PLAY, FAST PLAY, FAST FORWARD).",
      "<b>All 8 transitions at least once</b> (2 test cases): TC1 &lt;Off&gt; play → fast forward → fast forward → stop; TC2 &lt;Off&gt; fast forward → play → fast forward → stop → stop."
     ]
    }
   ],
   "cards": [
    [
     "Verification",
     "Are we building the product right? (code reviews, design checks)"
    ],
    [
     "Validation",
     "Are we building the right product? (user acceptance testing)"
    ],
    [
     "QA vs QC",
     "QA: process-focused, preventive. QC: product-focused, corrective."
    ],
    [
     "Test plan",
     "Document with test objectives and scope."
    ],
    [
     "Test case",
     "Input, conditions and expected output."
    ],
    [
     "Black-box testing is also called",
     "Behavioral (functional) testing."
    ],
    [
     "Static testing",
     "Examining and reviewing something that is not running."
    ],
    [
     "Test-to-pass",
     "Assure the software minimally works using normal cases (\"kindness dealing\")."
    ],
    [
     "Test-to-fail",
     "Find weaknesses by forcing errors with abnormal/extreme inputs."
    ],
    [
     "Equivalence partition",
     "A set of test cases that tests the same thing or reveals the same bug."
    ],
    [
     "Boundary conditions",
     "Situations at the edge of the planned operational limits of the software."
    ],
    [
     "Text field 1 to 255 characters: invalid boundary tests",
     "0 and 256 characters."
    ],
    [
     "5-digit input 10000 to 99999: the 6 test cases",
     "00000, 09999, 10000, 50000, 99999, 100000."
    ],
    [
     "Software state",
     "The condition or mode the software is currently in."
    ],
    [
     "State transition map contains",
     "Each unique state, the input that moves between states, conditions/output on entry or exit."
    ],
    [
     "Boundary days for each month class",
     "28-day: 0, 1, 28, 29 · 29-day: 0, 1, 29, 30 · 30-day: 0, 1, 30, 31 · 31-day: 0, 1, 31, 32."
    ]
   ],
   "qa": [
    [
     "Compare test-to-pass and test-to-fail. Is an error-message test one or the other?",
     "Test-to-pass checks the software minimally works using normal input, boundaries and default data. Test-to-fail tries to break it using abnormal cases. Always start with test-to-pass. An error-message test (saving with no disk) is required by the spec (test-to-pass) but forces an error (test-to-fail), so it is probably both."
    ],
    [
     "A field accepts a 5-digit integer from 10,000 to 99,999. Give the equivalence partitions and test cases.",
     "Partitions: less than 10,000 (invalid), 10,000 to 99,999 (valid), more than 99,999 (invalid). Test cases: 00000 invalid special value, 09999 invalid left boundary, 10000 valid left boundary, 50000 valid mid, 99999 valid right boundary, 100000 invalid right boundary."
    ],
    [
     "What are the five ways to reduce the number of states and transitions to test?",
     "Visit each state at least once; test the most common transitions; test the least common paths; test all error states and returning from them; test random state transitions."
    ],
    [
     "List the advantages and disadvantages of black-box testing.",
     "Advantages: no need to understand code, quick test-case development, exposes ambiguities in specs, suits GUI/user-view testing. Disadvantages: cannot test all inputs, hard if requirements are unclear, bugs in complex areas may go undetected."
    ],
    [
     "Does equivalence partitioning reduce test cases without compromising quality? Explain.",
     "Yes. Inputs in one class are processed the same way, so one test per class detects the same bugs as testing every value. This greatly reduces the number of cases and saves time while keeping good coverage."
    ],
    [
     "A date field has the form MM/DD/YYYY. Identify the boundary tests for it.",
     "The last valid day depends on the month, so there are <b>4 classes</b>:<br>• 28-day month: days 0, 1, 28, 29<br>• 29-day month (leap year): 0, 1, 29, 30<br>• 30-day month: 0, 1, 30, 31<br>• 31-day month: 0, 1, 31, 32<br>Each is combined with the years 0, 2000, 9999, 10000 and a leap year. Months: valid 1–12, so also test 0 and 13.",
     "Sheet: Exercise 1"
    ]
   ],
   "quiz": [
    {
     "q": "The process that confirms that software meets its <b>specification</b> is:",
     "o": [
      [
       "Verification",
       "Correct. Verification = \"are we building the product right?\", checked against the spec."
      ],
      [
       "Validation",
       "Validation checks the user's needs (\"the right product\")."
      ],
      [
       "Design",
       "Design is a development phase, not a checking process."
      ],
      [
       "Requirements",
       "Requirements are what we check against, not the checking process."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The process that confirms that software meets the <b>user's requirement</b> is:",
     "o": [
      [
       "Validation",
       "Correct. Validation = \"are we building the right product?\" (e.g. UAT)."
      ],
      [
       "Verification",
       "Verification checks against the specification."
      ],
      [
       "Design",
       "Design is a development activity that defines the software structure; it does not check the product against anything. Checking against user needs is validation."
      ],
      [
       "Requirements",
       "Requirements are what the product is checked against, not the checking process itself; confirming the user's requirement is met is validation."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The program shall accept an input value of integer &gt; 9000. Determine the test case.",
     "o": [
      [
       "9000",
       "A valid test (invalid boundary: must be rejected), but not the only one."
      ],
      [
       "9001",
       "A valid test (first valid value), but not the only one."
      ],
      [
       "9999",
       "A valid test (a normal valid value), but not the only one."
      ],
      [
       "All answers",
       "Correct. 9000 is the invalid boundary, 9001 the valid boundary and 9999 a valid value: all are useful BVA/EP test cases."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which type of software testing refers to testing the <b>running</b> software?",
     "o": [
      [
       "Requirement testing",
       "\"Requirement testing\" is not one of the lecture's terms; the lecture splits testing into static (not running) and dynamic (running) testing."
      ],
      [
       "Static testing",
       "Static testing examines something that is NOT running."
      ],
      [
       "Analysis testing",
       "\"Analysis testing\" is not a lecture term; testing the running software is dynamic testing, examining it without running is static."
      ],
      [
       "Dynamic testing",
       "Correct. Dynamic testing means running and using the software."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which testing helps expose ambiguities or inconsistencies in the specifications and is carried out from a user's perspective?",
     "o": [
      [
       "White box testing",
       "White box looks at code, not the user's view."
      ],
      [
       "Automation testing",
       "Automation testing describes how tests are run (with tools), not a user-perspective technique; exposing specification ambiguities is a black-box advantage."
      ],
      [
       "Manual testing",
       "Manual testing only says tests are run by hand; it can be black- or white-box. The lecture lists exposing specification ambiguities under black-box."
      ],
      [
       "Black box testing",
       "Correct. Black-box testing works only from inputs, expected outputs and the spec, so it exposes ambiguities in the specification and suits user-perspective (GUI) testing (L2, Black-box advantages)."
      ]
     ],
     "a": 3,
     "src": "Summary MCQ"
    },
    {
     "q": "Which dynamic technique pushes the software to its limits to find the bugs that occur under extreme conditions?",
     "o": [
      [
       "Test to pass",
       "Test-to-pass only assures the software minimally works with normal input (\"kindness dealing\"); pushing it to its limits is test-to-fail."
      ],
      [
       "Test to fail",
       "Correct. It forces errors using extreme or abnormal input."
      ],
      [
       "Data testing",
       "Data testing partitions the input data (boundaries, sub-boundaries, nulls, bad data) to reduce test cases; it is not defined as pushing the software to its limits."
      ],
      [
       "State testing",
       "State testing verifies the program's logic through its states and the transitions between them, not behaviour under extreme input."
      ]
     ],
     "a": 1,
     "src": "Summary MCQ"
    },
    {
     "q": "Identify the boundary tests for the field <b>Day</b> in DD/MM/YYYY.",
     "o": [
      [
       "29",
       "Upper boundary for February in a leap year, but not the only one."
      ],
      [
       "28",
       "Upper boundary for February, but not the only one."
      ],
      [
       "All the above",
       "Correct. The last day depends on the month: 28, 29, 30 and 31 are all boundaries."
      ],
      [
       "30, 31",
       "Boundaries for other months, but 28 and 29 are also needed."
      ]
     ],
     "a": 2,
     "src": "Summary MCQ"
    },
    {
     "q": "A document with test objectives and scope is called a:",
     "o": [
      [
       "Random test",
       "A random test is a way of choosing test input (e.g. random transitions), not a document that sets out test objectives and scope."
      ],
      [
       "Test case",
       "A test case is input, conditions and expected output."
      ],
      [
       "Test plan",
       "Correct (the summary spells it \"test plane\")."
      ],
      [
       "Dynamic test",
       "Dynamic testing is a type of testing (running the software), not a document; the document with objectives and scope is the test plan."
      ]
     ],
     "a": 2,
     "src": "Summary MCQ"
    },
    {
     "q": "A text entry field allows 1 to 255 characters. Which are the INVALID boundary tests?",
     "o": [
      [
       "1 and 255",
       "1 and 255 satisfy the 1–255 rule, so they are the VALID boundary tests; the invalid ones lie just outside the range."
      ],
      [
       "0 and 256",
       "Correct. One below the minimum and one above the maximum."
      ],
      [
       "254 and 255",
       "254 and 255 are both inside 1–255, so both are valid tests; invalid boundaries are just outside the range: 0 and 256."
      ],
      [
       "128 only",
       "128 is a middle value of the valid range, not a boundary at all, and it is valid; the invalid boundaries are 0 and 256."
      ]
     ],
     "a": 1
    },
    {
     "q": "Driving license: an individual above 18 and at most 60 is eligible. How many equivalence classes?",
     "o": [
      [
       "1",
       "One class would hold only the valid ages 18–60; EP also needs the two invalid classes, below 18 and above 60, giving 3."
      ],
      [
       "2",
       "There are two invalid classes, plus one valid."
      ],
      [
       "3",
       "Correct. Between 18 and 60 (valid), below 18 (invalid), above 60 (invalid)."
      ],
      [
       "6",
       "6 is the number of test cases in the 5-digit example, not classes here."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the media-player example, what is the minimum number of test cases that visits every state at least once?",
     "o": [
      [
       "1",
       "Correct. Off → play → fast forward → fast forward visits all four states."
      ],
      [
       "2",
       "Two are needed to exercise every transition, not every state."
      ],
      [
       "4",
       "Four test cases (one per state) are not needed: a single sequence off → play → fast forward → fast forward already visits all four states."
      ],
      [
       "8",
       "8 is the number of transitions in the media-player diagram, not test cases; one sequence visits every state."
      ]
     ],
     "a": 0
    },
    {
     "q": "Static black-box testing mainly focuses on:",
     "o": [
      [
       "Running the code with extreme data",
       "Running the code with extreme data is dynamic test-to-fail; static black-box testing does not execute the software at all."
      ],
      [
       "The specification (e.g. user manual)",
       "Correct. It tests without executing and aims for complete, clear documentation."
      ],
      [
       "Internal data structures",
       "Examining internal data structures needs knowledge of the code, which is white-box testing; static black-box testing reviews the specification."
      ],
      [
       "Server load",
       "Server load is checked by running the system under stress (dynamic performance testing), not by reviewing the specification."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 3,
   "title": "White Box Testing",
   "notes": [
    {
     "h": "What white-box testing does",
     "pts": [
      "Unit outline:<br>(1) <b>Static white-box</b>: examining design and code, formal review, coding standards and guidelines, code review checklist.<br>(2) <b>Dynamic white-box</b>: vs debugging, testing the pieces, data coverage, code coverage.",
      "White-box testing helps a tester:<br>(1) test <b>independent paths</b> within a unit or module<br>(2) test <b>logical correctness</b> (both the true and false conditions)<br>(3) test <b>loops</b>, specifically at their boundaries, and <b>check the operational boundary correctness</b><br>(4) test <b>internal data structures</b> to ensure their validity.",
      "Also called <b>glass box</b>, <b>structural</b>, <b>open box</b> or <b>clear box</b> testing, because it examines internal workings.",
      "<b>Static white-box</b> (examining the design and code) has 3 parts:<br>• <b>Formal Review</b> (peer review, walkthrough, inspection)<br>• <b>Coding Standards and Guidelines</b><br>• <b>Code Review Checklist</b>.",
      "Figure (Static White Box Testing tree): the top box <b>Static White Box Testing</b> has arrows down to three boxes: <b>Formal Review</b>, <b>Coding Standards and Guidelines</b> and <b>Code Review Checklist</b>.<br>From Formal Review, three arrows go to <b>Peer Review</b>, <b>Walkthrough</b> and <b>Inspection</b>.<br>A vertical label on the left reads \"Examining the Design and Code\".<br>Under the tree: \"For a successful formal review, 4 essential elements are required: 1- Identify Problems 2- Follow Rules 3- Prepare 4- Write a Report.\" The next slide repeats the same tree."
     ],
     "fig": "qa-static-wb",
     "figAt": {
      "qa-static-wb": 4
     },
     "figH": {
      "qa-static-wb": "Static white-box testing: its three parts and the types of formal review"
     }
    },
    {
     "h": "Formal review",
     "pts": [
      "Formal meetings between programmers and testers to inspect the software's design and code.",
      "<b>4 essential elements</b>:<br>(1) <b>Identify problems</b> in design and code<br>(2) <b>Follow rules</b>: fixed set of rules, e.g. lines of code reviewed per day and time spent<br>(3) <b>Prepare</b>: every participant prepares and contributes<br>(4) <b>Write a report</b> summarizing results, made available to the development team.",
      "<b>Peer review</b>: a programmer who helped design the architecture/code, with other programmers or testers acting as reviewers.",
      "<b>Walkthrough</b>: the programmer who <b>wrote</b> the code presents it to a group of <b>5 or 6</b> programmers and testers. The presenter reads through the code line by line, or function by function, and <b>explains what each function and line of code means</b>. Relevant comments and queries are addressed during the walkthrough session.",
      "<b>Inspection</b>: the presenter is <b>not the real programmer</b>. Inspectors review the code from the <b>user's and tester's perspective</b>."
     ]
    },
    {
     "h": "Coding standards and guidelines",
     "pts": [
      "<b>Standards</b> are rules that <b>must be adhered to</b> (mandatory). <b>Guidelines</b> are instructions which <b>enable a person to follow a set of standards</b> (<b>not really mandatory</b>).",
      "<b>3 reasons</b> to follow them:<br>(1) <b>Reliability</b>: code written based on standards and guidelines is more reliable and secure than code that is not<br>(2) <b>Readability / Maintainability</b>: such code is easier to understand and maintain<br>(3) <b>Portability</b>: code must be portable enough to run on different hardware and different compilers.<br><b>When standards and guidelines are followed, it becomes easier for people to access the code.</b>"
     ]
    },
    {
     "h": "Generic code review checklist",
     "table": [
      [
       "Error class",
       "Meaning",
       "What to check"
      ],
      [
       "Data reference",
       "Variables, constants, arrays, strings, records not properly declared/initialized",
       "Uninitialized variables; subscripts within bounds; off-by-one errors; a variable used where a constant is better"
      ],
      [
       "Data declaration",
       "Improper declaration of variables and constants",
       "Correct length/type/storage class; initialized properly and consistent with type; variables with similar names; declared but never used or used only once"
      ],
      [
       "Computation",
       "Wrong calculations",
       "Mixed data types (int + float); same type different size (long + short); overflow mid-calculation; divisor can be zero"
      ],
      [
       "Comparison",
       "Boundary conditions: &lt;, &gt;, =, ≠, true/false",
       "Using &lt; instead of &lt;=; correct Boolean operands (integer in a Boolean calculation)"
      ],
      [
       "Control flow",
       "Improper behaviour of loops and control structures",
       "The slide lists no checks; it only says the errors come from improper behavior of loops and control structures in a language (‡ e.g. loops terminate, correct branching)"
      ],
      [
       "Input/Output",
       "Reading files, keyboard/mouse input, writing to file or screen",
       "File and device handling"
      ]
     ],
     "pts": [
      "<b>Data reference errors</b> (slide wording): errors caused by the usage of variables, constants, arrays, strings or records which are not properly declared or initialized to use and refer to them. Check:<br>(a) if any un-initialized variables are referenced<br>(b) if the array and string subscript integer values are within the array's bounds or string dimension<br>(c) if there are any \"off-by-one\" errors in indexing operations or references to arrays<br>(d) if a variable is used where a constant would work better (<b>example: when checking the boundary of an array</b>).",
      "<b>Data declaration errors</b> occur due to improper declaration of variables and constants. Check:<br>(a) if the variables are assigned the correct length, type and storage class<br>(b) if a variable is <b>initialized at the time of declaration</b>, and also whether it is properly initialized and consistent with its type<br>(c) if there are any variables with similar names<br>(d) if there are any variables declared which are never referenced or just referenced once <b>(should be a constant)</b>.",
      "<b>Computation errors</b> appear due to errors in calculations, <b>where the expected results are not obtained due to false calculations</b>. Check:<br>(a) if any calculations use variables which have different data types (ex: adding integers and floating point numbers)<br>(b) if any calculations use variables which have the same data type but vary in size (ex: adding long integers to short integers)<br>(c) if overflow in the middle of a numeric calculation is possible<br>(d) if it is ever possible for a divisor to be zero.",
      "<b>Comparison errors</b> occur during boundary conditions such as 'less than, greater than, equal, not equal, and true or false'. Check:<br>(a) if the comparison is correct (EX: using &lt; instead of &lt;=)<br>(b) whether the operands of a Boolean operator are correct (EX: checking if an integer variable containing integer values is used in a Boolean calculation).",
      "• <b>Control flow errors</b> appear due to improper behavior of loops and control structures in a language.<br>• <b>Input/output errors</b> relate to errors such as reading from a file, accepting input from a keyboard or mouse, and writing to an output device such as a file or screen."
     ]
    },
    {
     "h": "Note on the \"zero is true\" slide",
     "pts": [
      "The Comparison Errors slide says: \"In the C language, zero is considered as true and non-zero is considered as false.\" The summary MCQ repeats it with answer \"C language\".",
      "<b>In real C it is the opposite</b>: 0 is false and any non-zero value is true. If the exam repeats the slide sentence, choose \"C language\". The slide's point is that mixing integers and Booleans is a source of comparison errors."
     ]
    },
    {
     "h": "Dynamic white-box testing",
     "pts": [
      "A <b>validation check</b>: running test cases with input values to ensure the application works according to the spec throughout execution.",
      "It covers:<br>(a) testing low-level functions, procedures, subroutines or libraries directly<br>(b) testing the whole program at the top level, adjusting test cases based on what we know of its operation<br>(c) reading variables and state information to check the tests do what they were designed to do, and forcing the software to do things that are hard to test normally.",
      "<b>Dynamic white-box testing vs debugging</b>: testing <b>finds</b> bugs; debugging <b>fixes</b> the bugs found during testing.",
      "<b>Testing the pieces</b> = unit and integration testing.<br>Integration testing strategies (figure): <b>Bottom-up</b>, <b>Top-down</b>, <b>Umbrella approach</b>.",
      "Figure (Unit and Integration Testing): a box <b>Integration testing</b> with a line that splits into three arrows down to <b>Bottom Up Testing</b>, <b>Top Down Testing</b> and <b>Umbrella Approach Testing</b>."
     ],
     "fig": "qa-integration",
     "figAt": {
      "qa-integration": 4
     },
     "figH": {
      "qa-integration": "Integration testing: bottom-up, top-down and umbrella"
     }
    },
    {
     "h": "Data coverage and code coverage",
     "pts": [
      "<b>Data coverage</b>: data tracked completely through the software (values stored in variables, constants, arrays and data structures; keyboard and mouse input, files, screen input and output, and data sent to modems, networks and so on).<br>In the data coverage method, the code is divided into <b>data and states</b>, <b>relating to program flow</b>, which is similar to black-box testing, so it is easy to map white-box and black-box cases.<br>Types: <b>Data flow</b>, <b>Sub-boundaries</b>, <b>Error forcing</b>.",
      "<b>Code coverage</b> has 3 types: <b>Statement coverage</b>, <b>Path coverage</b> (branch), <b>Condition coverage</b>.",
      "Figure (4.2.4 Code Coverage): a box <b>Code Coverage</b> with one arrow that splits into three arrows to <b>Statement Coverage</b>, <b>Path Coverage</b> and <b>Condition Coverage</b>. The same figure appears on the statement coverage and path coverage slides.",
      "<b>Statement coverage</b>: every statement runs at least once. Example: 4 sequential PRINT lines, so one test runs all of them.",
      "Statement coverage code:<br><code>1: PRINT \"Good Morning\"</code><br><code>2: PRINT \"Be Positive\"</code><br><code>3: PRINT \"Today is a Great Day\"</code><br><code>4: END</code>",
      "<b>Path coverage</b>: every path (both branches of every IF). Example: IF Date$ = \"25-12-2008\" → PRINT \"MERRY CHRISTMAS\". 2 tests: Date = 25-12-2008 runs 1,2,3,4,5,6,7; any other date runs 1,2,5,6,7.",
      "Path coverage code:<br><code>1: PRINT \"Good Morning\"</code><br><code>2: IF Date$ = \"25-12-2008\" then</code><br><code>3: PRINT \"MERRY CHRISTMAS\"</code><br><code>4: END IF</code><br><code>5: PRINT \"The date id:\"; Date$</code><br><code>6: PRINT \"The time:\"; Time$</code><br><code>7: END</code>"
     ],
     "fig": "qa-code-coverage",
     "figAt": {
      "qa-code-coverage": 2
     },
     "figH": {
      "qa-code-coverage": "The three types of code coverage: statement, path and condition"
     }
    },
    {
     "h": "Condition coverage worked example",
     "code": "1: PRINT \"Good Morning\"\n2: IF Date$ = \"25-12-2008\" AND Time$ = \"00:00:00\" THEN\n3:    PRINT \"MERRY CHRISTMAS\"\n4: END IF\n5: PRINT \"The date is: \"; Date$\n6: PRINT \"The time is: \"; Time$\n7: END",
     "fig": "qa-condition-coverage",
     "figH": {
      "qa-condition-coverage": "Try it: run the four test cases for full condition coverage"
     }
    },
    {
     "h": "Test cases for full condition coverage",
     "table": [
      [
       "Date$",
       "Time$",
       "Lines executed"
      ],
      [
       "25-12-2007",
       "11:11:11",
       "1, 2, 5, 6, 7"
      ],
      [
       "25-12-2007",
       "00:00:00",
       "1, 2, 5, 6, 7"
      ],
      [
       "25-12-2008",
       "11:11:11",
       "1, 2, 5, 6, 7"
      ],
      [
       "25-12-2008",
       "00:00:00",
       "1, 2, 3, 4, 5, 6, 7"
      ]
     ]
    },
    {
     "h": "Why condition coverage needs more cases",
     "pts": [
      "Branch coverage needs only 2 tests (whole IF true once, false once). For <b>full condition coverage</b> (the slide's table is titled \"Test cases for a Full Condition Coverage\"), the lecture tests <b>every combination</b> of the two sub-conditions (Date part true/false with Time part true/false), giving the <b>4 test cases</b> in the table; only the last one (25-12-2008, 00:00:00) runs line 3.",
      "The exercise at the end (triangle problem) is solved in Lecture 4."
     ]
    },
    {
     "h": "Exercise 1: statement coverage of eval()",
     "pts": [
      "<b>Question</b>: write the statement coverage test cases for:<br><code>void eval(int X, int Y, int A) {</code><br><code>  if (X&gt;1) and (Y=0) then A = A/X;</code><br><code>  if (X=2) or (A&gt;1) then A = A+1;</code><br><code>}</code>",
      "<b>Answer</b>: <b>one</b> test case is enough: <b>X = 2, Y = 0, A = 4</b> (A can be any value). It makes both conditions true, so both assignments run: A = 4/2 = 2, then A = 3.",
      "The trick: to reach <b>A = A/X</b> you need X &gt; 1 <b>and</b> Y = 0; choosing <b>X = 2</b> also satisfies the second IF by itself. This question came in the <b>final 2025/26</b> and the <b>midterm 2026/27</b>."
     ]
    },
    {
     "h": "Exercise: triangle problem",
     "pts": [
      "Exercise: Apply black box and white box on the triangle problem.",
      "Show <b>Function testing</b>, <b>statement</b>, <b>Branch or condition</b> and <b>Path</b> coverage of the triangle problem.",
      "Pseudocode:<br><code>read a,b,c;</code><br><code>type = \"scalene\";</code><br><code>if (a == b or a == c or b == c) type = \"isosceles\";</code><br><code>if (a == b and a == c) type = \"equilateral\";</code><br><code>if (a &gt;= b+c or b &gt;= a+c or c &gt;= a+b) type = \"not a triangle\";</code><br><code>if (a &lt;= 0 or b &lt;= 0 or c &lt;= 0) type = \"bad inputs\";</code><br><code>print type</code>"
     ]
    }
   ],
   "cards": [
    [
     "Other names for white-box testing",
     "Glass box, structural, open box, clear box testing."
    ],
    [
     "3 parts of static white-box testing",
     "Formal review, coding standards and guidelines, code review checklist."
    ],
    [
     "4 essential elements of a formal review",
     "Identify problems, follow rules, prepare, write a report."
    ],
    [
     "3 types of formal review",
     "Peer review, walkthrough, inspection."
    ],
    [
     "Walkthrough",
     "The author presents the code line by line to a group of 5 or 6 programmers and testers."
    ],
    [
     "Inspection",
     "The presenter is not the author; inspectors review from the user's and tester's view."
    ],
    [
     "Standards vs guidelines",
     "Standards are mandatory rules; guidelines are instructions that help follow them and are not really mandatory."
    ],
    [
     "3 reasons for standards and guidelines",
     "Reliability, readability/maintainability, portability."
    ],
    [
     "Adding long integers to short integers",
     "A computation error."
    ],
    [
     "Using < instead of <=",
     "A comparison error."
    ],
    [
     "Off-by-one indexing",
     "A data reference error."
    ],
    [
     "Dynamic white-box testing vs debugging",
     "Testing finds bugs; debugging fixes them."
    ],
    [
     "Integration testing approaches (figure)",
     "Bottom-up, top-down, umbrella approach."
    ],
    [
     "Types of data coverage",
     "Data flow, sub-boundaries, error forcing."
    ],
    [
     "Types of code coverage",
     "Statement, path (branch), condition coverage."
    ],
    [
     "Statement coverage of eval(): one test case",
     "<b>X = 2, Y = 0, A = 4</b> (A any value)."
    ]
   ],
   "qa": [
    [
     "Differentiate between peer review, walkthrough and inspection.",
     "Peer review: a programmer involved in the design or code, with other programmers or testers as reviewers. Walkthrough: the author presents the code line by line to 5 or 6 programmers and testers and answers questions. Inspection: someone other than the author presents; inspectors review from the user's and tester's perspective. It is the most formal."
    ],
    [
     "What are the six classes in the generic code review checklist? Give an example of each.",
     "Data reference (uninitialized variable, off-by-one); data declaration (wrong type or length, unused variable); computation (int plus float, long plus short, overflow, divide by zero); comparison (< instead of <=); control flow (improper loop behaviour); input/output (file read, keyboard input, writing to screen)."
    ],
    [
     "Are debugging and dynamic white-box testing the same?",
     "No. Dynamic white-box testing runs test cases with inputs to find bugs, as a validation check. Debugging fixes the bugs found during testing. Both use knowledge of the code."
    ],
    [
     "Write test cases for full condition coverage of: IF Date$ = \"25-12-2008\" AND Time$ = \"00:00:00\" THEN PRINT \"MERRY CHRISTMAS\".",
     "(25-12-2007, 11:11:11) runs 1,2,5,6,7<br>(25-12-2007, 00:00:00) runs 1,2,5,6,7<br>(25-12-2008, 11:11:11) runs 1,2,5,6,7<br>(25-12-2008, 00:00:00) runs 1,2,3,4,5,6,7."
    ]
   ],
   "quiz": [
    {
     "q": "Which of the following stages do inspections come under?",
     "o": [
      [
       "Formal review",
       "Correct. Formal review = peer review, walkthrough and inspection."
      ],
      [
       "Peer review",
       "Peer review is a sibling of inspection, not its parent."
      ],
      [
       "Code coverage",
       "Code coverage (statement, path, condition) belongs to dynamic white-box testing, which runs the code; inspections are a static formal review."
      ],
      [
       "Data coverage",
       "Data coverage (data flow, sub-boundaries, error forcing) is part of dynamic white-box testing; inspection is one of the three formal reviews."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "From the following, select the choice which is appropriate to standards and guidelines.",
     "o": [
      [
       "Scalability",
       "Scalability is not one of the 3 reasons for following standards and guidelines, which are reliability, readability/maintainability and portability (L3)."
      ],
      [
       "Reliability",
       "Correct. The reasons are reliability, readability/maintainability and portability."
      ],
      [
       "Usability",
       "Usability is a user-facing quality, not one of the 3 reasons for standards and guidelines: reliability, readability/maintainability, portability (L3)."
      ],
      [
       "Compatibility",
       "Not among the 3 reasons (portability is, compatibility is not)."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "What are instructions to be followed which are <b>not really mandatory</b>?",
     "o": [
      [
       "Standards and guidelines",
       "This pairs guidelines with standards, but standards are rules that must be adhered to, so they are mandatory; only guidelines are not."
      ],
      [
       "Standards",
       "Standards are the mandatory rules that must be adhered to; the instructions that are not really mandatory are guidelines (L3)."
      ],
      [
       "Guidelines",
       "Correct. Guidelines help you follow the standards but are not mandatory."
      ],
      [
       "Not all",
       "The lecture names one category exactly: guidelines are instructions that help follow the standards and are not really mandatory."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "What are instructions to be followed which are <b>mandatory</b>?",
     "o": [
      [
       "Guidelines",
       "Guidelines only help a person follow the standards and are not really mandatory; the mandatory rules are the standards (L3)."
      ],
      [
       "Standards",
       "Correct. Standards are rules that must be adhered to."
      ],
      [
       "Standards and guidelines",
       "Only standards are mandatory; guidelines are not really mandatory, so naming both is wrong (L3, Coding standards and guidelines)."
      ],
      [
       "Not all",
       "The lecture gives a direct answer: standards are rules that must be adhered to, i.e. mandatory."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "Formal review, coding standards and guidelines, and code review are phases of:",
     "o": [
      [
       "Static white box",
       "Correct. These are the three parts of static white-box testing."
      ],
      [
       "Dynamic white box",
       "Dynamic white-box covers testing the pieces, data coverage and code coverage."
      ],
      [
       "Static black box",
       "Static black-box testing reviews the specification (e.g. user manual) without code knowledge; formal review and code review examine the code itself."
      ],
      [
       "Dynamic black box",
       "Dynamic black-box runs the software without code knowledge."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "if (X&gt;1) and (Y=0) then A=A/X; the statement-coverage test case is:",
     "o": [
      [
       "All answers",
       "With AND both parts must be true; X=3,y=1 and X=2,y=1 have Y≠0 and skip A=A/X, so not all options work."
      ],
      [
       "X=3, y=1",
       "Y=1 makes (Y=0) false, so the AND condition is false and A=A/X never executes; statement coverage needs every statement run."
      ],
      [
       "X=2, y=1",
       "X&gt;1 holds but Y=1 makes (Y=0) false, so the AND fails and the statement A=A/X is skipped."
      ],
      [
       "X=2, y=0",
       "Correct. X&gt;1 and Y=0 are both true, so A=A/X runs and every statement executes."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "if (X=2) or (y&gt;1) then A=A+1; the statement-coverage test cases are:",
     "o": [
      [
       "X=2, y=0",
       "This one works (X=2 makes the OR true, so A=A+1 runs), but it is not the only one: the other two also make the condition true, so \"All answers\" is the full choice."
      ],
      [
       "X=2, y=2",
       "This works (both X=2 and y&gt;1 are true), but each of the other cases also runs A=A+1, so \"All answers\" is the right choice."
      ],
      [
       "X=1, y=2",
       "This works (y=2 &gt; 1 makes the OR true), but the other cases also run A=A+1, so \"All answers\" is the right choice."
      ],
      [
       "All answers",
       "Correct. With OR, each case makes the condition true, so A=A+1 executes in all three."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "if (X&gt;1) and (Y=0) then A=A/X; if (X=2) or (A&gt;1) then A=A+1; the statement-coverage test case is:",
     "o": [
      [
       "X=3, Y=0, A=1",
       "First IF true: A=1/3. Second: X≠2 and A=0.33 is not &gt;1, so A=A+1 is skipped."
      ],
      [
       "X=0, Y=0, A=4",
       "First IF false (X&gt;1 fails), so A=A/X is skipped."
      ],
      [
       "All answers",
       "Not all cases run both statements: X=0 skips A=A/X, and X=3,Y=0,A=1 gives A=1/3, so A=A+1 is skipped. Only X=2,Y=0,A=4 runs both."
      ],
      [
       "X=2, Y=0, A=4",
       "Correct. First IF true: A=4/2=2. Second IF: X=2 true, so A=3. Both statements run."
      ]
     ],
     "a": 3,
     "src": "Exam 2025/26"
    },
    {
     "q": "The process of fixing the bugs found during the testing phase is called:",
     "o": [
      [
       "Static black box testing",
       "Static black-box testing reviews the specification without running the software; it neither runs tests nor fixes bugs."
      ],
      [
       "Debugging",
       "Correct. Testing finds bugs; debugging fixes them."
      ],
      [
       "Dynamic black box testing",
       "Dynamic black-box testing runs the software to FIND bugs without code knowledge; fixing the bugs found is debugging (L3)."
      ],
      [
       "Dynamic white box testing",
       "Dynamic white-box testing finds bugs using code knowledge; the lecture separates it from debugging, which fixes them (L3)."
      ]
     ],
     "a": 1,
     "src": "Summary MCQ"
    },
    {
     "q": "Adding long integers to short integers will cause:",
     "o": [
      [
       "Control flow errors",
       "Control flow errors are about loops and control structures behaving wrongly (e.g. loops not terminating), not mixing data sizes in a calculation."
      ],
      [
       "Computation errors",
       "Correct. Same type but different sizes is a computation-error check."
      ],
      [
       "Data reference errors",
       "Those concern uninitialized variables and array bounds."
      ],
      [
       "Comparison errors",
       "Comparison errors are about boundary operators (&lt; vs &lt;=) and Boolean operands; adding long to short integers is a computation error."
      ]
     ],
     "a": 1,
     "src": "Summary MCQ"
    },
    {
     "q": "The umbrella approach is a type of:",
     "o": [
      [
       "Integration testing",
       "Correct. The figure shows bottom-up, top-down and umbrella under integration testing."
      ],
      [
       "Top-down testing",
       "Top-down is one of the three integration approaches, alongside umbrella; umbrella is not a kind of top-down, both fall under integration testing."
      ],
      [
       "Bottom-up testing",
       "Bottom-up is one of the three integration approaches, alongside umbrella; umbrella falls under integration testing, not under bottom-up."
      ],
      [
       "Static testing",
       "Integration testing runs the combined pieces, part of dynamic white-box testing (testing the pieces), so umbrella is not static testing."
      ]
     ],
     "a": 0,
     "src": "Summary MCQ"
    },
    {
     "q": "A validation check that runs test cases with input values and uses knowledge of the code is:",
     "o": [
      [
       "Static black box testing",
       "Static black-box testing neither runs the software nor uses the code; it reviews the specification."
      ],
      [
       "Dynamic white box testing",
       "Correct. The lecture defines dynamic white-box testing as a validation check."
      ],
      [
       "Dynamic black box testing",
       "Dynamic black-box testing runs the software but without knowing the code; using code knowledge makes it white-box."
      ],
      [
       "Formal review",
       "A formal review is static white-box testing: people examine the design and code in a meeting without running test cases."
      ]
     ],
     "a": 1,
     "src": "Summary MCQ"
    },
    {
     "q": "\"Zero is considered as true and non-zero as false\" — the slide attributes this to which language?",
     "o": [
      [
       "Java",
       "The slide does not name Java; its Comparison Errors sentence names C. (In fact Java does not treat integers as Booleans at all.)"
      ],
      [
       "C++",
       "The slide names only C, not C++. (In real C and C++ zero is false and non-zero is true, the opposite of the slide.)"
      ],
      [
       "All the above",
       "The slide attributes the statement to C alone, so \"All the above\" does not match the slide's answer."
      ],
      [
       "C",
       "This is the slide/summary answer. Careful: in real C it is the opposite (0 = false, non-zero = true). Pick \"C\" only if the exam repeats the slide wording."
      ]
     ],
     "a": 3,
     "src": "Summary MCQ"
    },
    {
     "q": "In a walkthrough, who presents the code?",
     "o": [
      [
       "An independent inspector",
       "An independent presenter who is not the author is an inspection; in a walkthrough the author presents (L3, Formal review)."
      ],
      [
       "The programmer who developed the code",
       "Correct. The author presents it to a team of 5 or 6."
      ],
      [
       "The customer",
       "Walkthroughs are internal meetings of programmers and testers; the customer is not there, and the author presents the code."
      ],
      [
       "The project manager",
       "The lecture names the presenter as the programmer who wrote the code, presenting to 5 or 6 programmers and testers, not a manager."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 4,
   "title": "Cyclomatic Complexity, Triangle Problem and OOP Testing",
   "notes": [
    {
     "h": "V-model: verification and validation",
     "pts": [
      "The opening figure repeats the V-model: the left side going <b>down</b> (requirements spec → functional spec → system design → unit design → code) is <b>verification</b>. The right side going <b>up</b> (unit test → integration test → system test → acceptance test) is <b>validation</b>.",
      "Test plans link the two sides: acceptance test plan, system test plan, integration test plan and unit test cases.",
      "Figure 1.3 (V Model):<br>• <b>Left column</b>: goes down with solid arrows: <b>Requirements Specifications → Functional Specifications → System Design → Unit Design → Code</b>.<br>• <b>Right column</b>: goes up from Code with solid arrows: <b>Unit Test → Integration Test → System Test → Acceptance Test</b>.<br>• <b>Dotted arrows</b> cross from left to right: Requirements Specifications → Acceptance Test, labelled <b>Acceptance Test Plan</b>; Functional Specifications → System Test, labelled <b>System Test Plan</b>; System Design → Integration Test, labelled <b>Integration Test Plan</b>.<br>• The words <b>Test Cases</b> sit between Unit Design and Unit Test.<br>• A big arrow pointing down on the left is labelled <b>Verification</b>, and a big arrow pointing up on the right is labelled <b>Validation</b>."
     ],
     "fig": "qa-v-verify",
     "figAt": {
      "qa-v-verify": 2
     },
     "figH": {
      "qa-v-verify": "Figure 1.3: the V Model, verification down the left and validation up the right"
     }
    },
    {
     "h": "Worked example: foo()",
     "code": "public float foo(int a, int b, float x) {\n1.  if (a>1 && b==0) {\n2.     x = x/a;\n    }\n3.  if (a==2 || x>1) {\n4.     x = x+1;\n    }\n    else\n5.     x = x*a;\n6.  return (a+x);\n}"
    },
    {
     "h": "Control flow graph of foo",
     "table": [
      [
       "Edge",
       "Meaning"
      ],
      [
       "1 → 2",
       "True branch of (a&gt;1 && b==0)"
      ],
      [
       "1 → 3",
       "False branch of the first IF"
      ],
      [
       "2 → 3",
       "Sequential"
      ],
      [
       "3 → 4",
       "True branch of (a==2 || x&gt;1)"
      ],
      [
       "3 → 5",
       "False branch (else)"
      ],
      [
       "4 → 6",
       "Sequential"
      ],
      [
       "5 → 6",
       "Sequential"
      ]
     ],
     "pts": [
      "Figure (control flow graph of foo):<br>• <b>Nodes</b>: six circles: 1 at the top, 2 to its lower right, 3 below 1, then 5 (left) and 4 (right), and 6 at the bottom.<br>• Thick solid arrows 1 → 2 and 3 → 4 are <b>True Branch</b>.<br>• Dotted arrows 1 → 3 and 3 → 5 are <b>False Branch</b>.<br>• Thin arrows 2 → 3, 4 → 6 and 5 → 6 are <b>Sequential Branch</b>.<br>• A legend at the top right lists True Branch, Sequential Branch and False Branch; the caption reads \"control flow graph\"."
     ],
     "fig": "qa-foo-cfg",
     "figAt": {
      "qa-foo-cfg": 0
     },
     "figH": {
      "qa-foo-cfg": "The control flow graph of foo() and its cyclomatic complexity"
     }
    },
    {
     "h": "Cyclomatic complexity and basis paths",
     "formula": [
      "V(G) = E − N + 2P = 7 − 6 + 2(1) = 3",
      "Check: V(G) = predicate nodes + 1 = 2 (nodes 1 and 3) + 1 = 3",
      "Check: regions of the planar graph = 2 inner regions + 1 outer = 3",
      "Basis path 1: 1, 2, 3, 4, 6   → a=2, b=0, x=0 (any x)",
      "Basis path 2: 1, 3, 4, 6      → a=2, b=1, x=0 (any x)",
      "Basis path 3: 1, 3, 5, 6      → a=0, b=0, x=0"
     ]
    },
    {
     "h": "Checking the test cases",
     "pts": [
      "a=2, b=0: a&gt;1 && b==0 is true → x=x/2; then a==2 is true → x=x+1. Path 1,2,3,4,6 ✔.",
      "a=2, b=1: b==0 is false → skip 2; a==2 true → node 4. Path 1,3,4,6 ✔.",
      "a=0, b=0, x=0: a&gt;1 false → skip 2; a==2 false and x&gt;1 false → else node 5. Path 1,3,5,6 ✔.",
      "Cyclomatic complexity = the <b>number of independent (basis) paths</b>, so it gives the number of test cases needed to execute every basis path (<b>3 for foo()</b>: one test case per basis path, as on the slide). ‡ It is not the minimum number of tests for branch coverage: foo() reaches branch coverage with only 2 tests (a=2, b=0 makes both IFs true; a=0, b=0, x=0 makes both false)."
     ]
    },
    {
     "h": "Triangle problem: functional (black-box) testing",
     "pts": [
      "Exercise: Apply black box and white box on the triangle problem. Show <b>Function testing, statement, and Path (branch) coverage</b> of the triangle problem.",
      "Pseudocode:<br><code>read a,b,c;</code><br><code>type=\"scalene\";</code><br><code>if (a==b or a==c or b==c) type=\"isosceles\";</code><br><code>if (a==b and a==c) type=\"equilateral\";</code><br><code>if (a&gt;=b+c or b&gt;=a+c or c&gt;=a+b) type=\"not a triangle\";</code><br><code>if (a&lt;=0 or b&lt;=0 or c&lt;=0) type=\"bad inputs\";</code><br><code>print type</code>",
      "Domain split into 3 subdomains:<br>• <b>scalene</b>: no sides equal.<br>• <b>isosceles</b>: two equal.<br>• <b>equilateral</b>: all equal.<br>Plus 2 error subdomains: <b>bad inputs</b> and <b>not a triangle</b>.<br>Each test case must state the expected output."
     ]
    },
    {
     "h": "Triangle functional test cases",
     "table": [
      [
       "Subdomain",
       "Case",
       "Test (a,b,c) → output"
      ],
      [
       "Scalene",
       "Increasing size",
       "(3,4,5) scalene"
      ],
      [
       "Scalene",
       "Decreasing size",
       "(5,4,3) scalene"
      ],
      [
       "Scalene",
       "Largest as second",
       "(4,5,3) scalene"
      ],
      [
       "Isosceles",
       "a=b, other larger / smaller",
       "(5,5,8) / (8,8,5) isosceles"
      ],
      [
       "Isosceles",
       "a=c, other larger / smaller",
       "(5,8,5) / (8,5,8) isosceles"
      ],
      [
       "Isosceles",
       "b=c, other larger / smaller",
       "(8,5,5) / (5,8,8) isosceles"
      ],
      [
       "Equilateral",
       "All sides equal",
       "(5,5,5) equilateral"
      ],
      [
       "Not a triangle",
       "Largest first / second / third",
       "(6,4,2) / (4,6,2) / (1,2,3) not a triangle"
      ],
      [
       "Bad inputs",
       "One / two / three bad inputs",
       "(1,2,4) ‡ / (3,2,5) ‡ / (0,0,0) bad inputs"
      ]
     ]
    },
    {
     "h": "Note on the bad-inputs row",
     "pts": [
      "‡ The slide lists (1,2,4) and (3,2,5) as \"bad inputs\", but running the pseudocode on them gives <b>\"not a triangle\"</b> (4 ≥ 1+2 and 5 ≥ 3+2); no side is ≤ 0. Correct examples would be (−1,2,4) for one bad input and (0,−2,5) for two. (0,0,0) is correct: the last IF sets \"bad inputs\"."
     ]
    },
    {
     "h": "Triangle: statement and branch coverage",
     "table": [
      [
       "Node",
       "Source line",
       "3,4,5",
       "3,5,3",
       "0,1,0",
       "4,4,4"
      ],
      [
       "A",
       "read a,b,c",
       "*",
       "*",
       "*",
       "*"
      ],
      [
       "B",
       "type = scalene",
       "*",
       "*",
       "*",
       "*"
      ],
      [
       "C",
       "if (a==b || b==c || a==c)",
       "*",
       "*",
       "*",
       "*"
      ],
      [
       "D",
       "type = isosceles",
       "",
       "*",
       "*",
       "*"
      ],
      [
       "E",
       "if (a==b && b==c)",
       "*",
       "*",
       "*",
       "*"
      ],
      [
       "F",
       "type = equilateral",
       "",
       "",
       "",
       "*"
      ],
      [
       "G",
       "if (a&gt;=b+c || b&gt;=a+c || c&gt;=a+b)",
       "*",
       "*",
       "*",
       "*"
      ],
      [
       "H",
       "type = not a triangle",
       "",
       "",
       "*",
       ""
      ],
      [
       "I",
       "if (a&lt;=0 || b&lt;=0 || c&lt;=0)",
       "*",
       "*",
       "*",
       "*"
      ],
      [
       "J",
       "type = bad inputs",
       "",
       "",
       "*",
       ""
      ],
      [
       "K",
       "print type",
       "*",
       "*",
       "*",
       "*"
      ]
     ],
     "fig": "qa-triangle-run",
     "figH": {
      "qa-triangle-run": "Try it: run the triangle pseudocode with any a, b and c"
     }
    },
    {
     "h": "Minimal coverage sets",
     "pts": [
      "Question (slide): Find the <b>minimal set of test cases</b> that would achieve <b>statement and branch coverage</b> of the triangle problem pseudocode.",
      "(0,1,0): a==c → isosceles (D); not all equal; b ≥ a+c (1 ≥ 0) → not a triangle (H); a ≤ 0 → bad inputs (J).",
      "(4,4,4): isosceles (D), equilateral (F), valid triangle, positive sides.",
      "<b>Using the test cases of the slide's table</b>, <b>statement coverage minimum = 2 tests</b>: (4,4,4) + (0,1,0) run every line A–K (only (4,4,4) reaches F, and only (0,1,0) reaches H and J).",
      "<b>Using the test cases of the slide's table</b>, <b>branch coverage minimum = 3 tests</b>: add (3,4,5), the only column that makes C false. (0,1,0) makes E false and G, I true; (4,4,4) makes E true and G, I false. So every IF is both true and false.",
      "‡ The slide gives no answer. With <b>any</b> input (not only the table's columns) the minimums are smaller: (0,0,0) alone runs every line A to K (0==0 sets isosceles and equilateral, 0 ≥ 0+0 sets not a triangle, 0 ≤ 0 sets bad inputs), so <b>statement coverage needs 1 test</b>. (0,0,0) makes every IF true and (3,4,5) makes every IF false, so <b>branch coverage needs 2 tests</b> (one test cannot make an IF both true and false).",
      "Figure (Control flow graph for triangle program):<br>• <b>Chain</b>: a chain of nodes <b>a → c → e → g → i</b> joined by straight arrows down.<br>• <b>Branches</b>: a also branches to <b>isosceles</b>, c to <b>equilateral</b>, e to <b>not a triangle</b> and g to <b>bad inputs</b>.<br>• <b>Arrows back</b>: each side node has an arrow back into the next chain node (isosceles → c, equilateral → e, not a triangle → g, bad inputs → i)."
     ],
     "fig": "qa-triangle-cfg",
     "figAt": {
      "qa-triangle-cfg": 6
     },
     "figH": {
      "qa-triangle-cfg": "The control flow graph of the triangle program, branch by branch"
     }
    },
    {
     "h": "Triangle: path coverage (8 paths)",
     "pts": [
      "The letters are the nodes of the statement-coverage table. T/F shows the result of the four IFs: <b>C</b> (any two sides equal), <b>E</b> (all equal), <b>G</b> (not a triangle), <b>I</b> (bad inputs).",
      "‡ <b>Why 8 and not 2⁴ = 16?</b> Some combinations are impossible: if E is true then C must be true, and if I is true (a side ≤ 0) then G is true too. So path coverage of this program needs <b>8 test cases</b>.",
      "Compare the three: statement coverage <b>2</b> tests from the slide's table, branch <b>3</b>, path <b>8</b>. Each is stronger than the one before."
     ],
     "table": [
      [
       "Path",
       "Conditions C E G I",
       "Test case",
       "Output"
      ],
      [
       "ABCEGIK",
       "F F F F",
       "3,4,5",
       "Scalene"
      ],
      [
       "ABCEGHIK",
       "F F T F",
       "3,4,8",
       "Not a triangle"
      ],
      [
       "ABCEGHIJK",
       "F F T T",
       "0,5,6",
       "Bad inputs"
      ],
      [
       "ABCDEGIK",
       "T F F F",
       "5,8,5",
       "Isosceles"
      ],
      [
       "ABCDEGHIK",
       "T F T F",
       "3,8,3",
       "Not a triangle"
      ],
      [
       "ABCDEGHIJK",
       "T F T T",
       "0,4,0",
       "Bad inputs"
      ],
      [
       "ABCDEFGIK",
       "T T F F",
       "3,3,3",
       "Equilateral"
      ],
      [
       "ABCDEFGHIJK",
       "T T T T",
       "0,0,0",
       "Bad inputs"
      ]
     ]
    },
    {
     "h": "Functional tests: area of a triangle from 3 points",
     "table": [
      [
       "Point 1",
       "Point 2",
       "Point 3",
       "Expected area"
      ],
      [
       "1,1",
       "1,5",
       "5,1",
       "8"
      ],
      [
       "1,1",
       "1,5",
       "1,10",
       "Not a triangle (collinear, x=1)"
      ],
      [
       "10,10",
       "0,10",
       "10,0",
       "50"
      ],
      [
       "0,0",
       "0,10",
       "10,10",
       "50"
      ]
     ],
     "pts": [
      "Example: A program calculates the area of a triangle. The inputs are <b>three sets of x,y coordinates</b>. Construct functional tests; the answer completes the table below."
     ]
    },
    {
     "h": "Exercise 1: elapsed time (functional tests and statement coverage)",
     "pts": [
      "<b>Question</b>: a program accepts two times (12-hour format) and prints the elapsed minutes. (1) Construct functional tests. (2) If the elapsed time is less than 24 hours, select tests until every statement is covered.<br><code>read hr1 min1 AmOrPm1</code><br><code>read hr2 min2 AmOrPm2</code><br><code>if (hr1 == 12) hr1 = 0</code><br><code>if (hr2 == 12) hr2 = 0</code><br><code>if (AmOrPm1 == pm) hr1 = hr1 + 12</code><br><code>if (AmOrPm2 == pm) hr2 = hr2 + 12</code><br><code>if (min2 &lt; min1)</code><br><code>   min2 = min2 + 60</code><br><code>   hr2 = hr2 - 1</code><br><code>if (hr2 &lt; hr1) hr2 = hr2 + 24</code><br><code>elapsed = min2 - min1 + 60 * (hr2 - hr1)</code><br><code>print elapsed</code>",
      "<b>(1) Functional tests</b> should include: less than 1 hour, more than 1 hour, more than 12 hours, one that <b>requires a carry of hours</b>, and one with the <b>times reversed</b> (the first six rows).",
      "<b>(2) Statement coverage</b>: the sheet uses three tests: 12:00 p.m.→12:40 p.m. (both hr == 12 lines and both pm lines), 9:57 p.m.→11:40 p.m. (the borrow), 5:00 p.m.→4:00 a.m. (the + 24). ‡ One test covers all of them: <b>12:50 p.m.→12:10 p.m.</b> = 23:20.",
      "‡ <b>Two mistakes in the sheet</b>, corrected here: it prints <b>min2 = min2 + 1</b>, but borrowing an hour adds <b>60</b> minutes (with + 1, 9:57→11:40 gives 0:44, not 1:43); and it gives 5:00 p.m.→4:00 a.m. as 12:00, but it is <b>11:00</b>."
     ],
     "table": [
      [
       "Start",
       "Stop",
       "Expected elapsed",
       "Why this test"
      ],
      [
       "10:00 a.m.",
       "10:40 a.m.",
       "0:40",
       "Less than 1 hour"
      ],
      [
       "9:57 p.m.",
       "11:40 p.m.",
       "1:43",
       "Carry of hours"
      ],
      [
       "3:00 a.m.",
       "9:15 p.m.",
       "18:15",
       "More than 12 hours"
      ],
      [
       "1:50 a.m.",
       "3:40 a.m.",
       "1:50",
       "Carry of hours"
      ],
      [
       "3:00 a.m.",
       "7:24 a.m.",
       "4:24",
       "More than 1 hour"
      ],
      [
       "5:00 p.m.",
       "4:00 a.m.",
       "Error (part 1); 11:00 next day (part 2)",
       "Times reversed"
      ],
      [
       "12:00 p.m.",
       "12:40 p.m.",
       "0:40",
       "Statement coverage of the hr == 12 lines"
      ]
     ]
    },
    {
     "h": "OOP testing",
     "pts": [
      "Testing object-oriented software presents <b>some new challenges</b>. <b>Many conventional techniques are still appropriate</b>.",
      "Functional testing of OO software is <b>no different</b> from conventional software: test cases come from the required functionality in the requirements document. <b>Structural</b> testing of OOP is very different.",
      "Two structural testing approaches will be covered: <b>Method-message (MM) testing</b> and <b>function pair testing</b>.",
      "Conventional software uses coverage criteria (statement, branch, data flow). These can be applied to OO, but statement and branch coverage <b>do not seem appropriate</b> for OO complexity: the <b>interactions between methods</b> must be tested.",
      "<b>MM (Method-Message) testing</b>: every method call must be tested at least once. If a method calls another several times, each call is tested only once. It is the most basic criterion and <b>does not subsume statement coverage</b>.",
      "<b>Function Pair (FP) testing</b>: all possible sequences of method executions <b>of length two</b> must be tested, usually based on a <b>state machine diagram</b>."
     ]
    },
    {
     "h": "Stack example: MM and FP",
     "pts": [
      "States: <b>Empty, Normal, Full</b>.<br>• <b>new</b> → Empty.<br>• <b>push</b>: Empty→Normal, Normal→Normal, Normal→Full, Full→error.<br>• <b>pop</b>: Empty→error, Normal→Normal, Normal→Empty, Full→Normal.",
      "Figure (stack state machine; slide: \"Find MM and FP of the stack in the following figure\"):<br>• Three states <b>Empty</b>, <b>Normal</b> and <b>Full</b>.<br>• A black start dot has an arrow <b>New</b> into Empty.<br>• <b>Push</b> goes Empty → Normal and Normal → Full; <b>Pop</b> goes Full → Normal and Normal → Empty.<br>• Under Normal, a loop labelled <b>Push pop</b> leaves Normal and comes back to it.<br>• A <b>Pop</b> arrow leaves Empty and a <b>Push</b> arrow leaves Full, both pointing to no state (the error cases).",
      "<b>MM</b>: a simple sequence of <b>create, push and pop</b> might achieve MM testing.",
      "<b>FP (14 pairs)</b>:<br>(1) new-pop (empty, error)<br>(2) new-push<br>(3) push(from empty)-push<br>(4) push(from empty)-pop<br>(5) push(normal→normal)-push (still normal)<br>(6) push(normal→normal)-push (into full)<br>(7) push(normal→normal)-pop<br>(8) push(normal→full)-push (error)<br>(9) push(normal→full)-pop<br>(10) pop(normal→normal)-push <b>(still in normal)</b><br>(11) pop(normal→normal)-pop (still normal)<br>(12) pop(normal→normal)-pop (into empty)<br>(13) pop(into empty)-push<br>(14) pop(into empty)-pop (error)."
     ],
     "fig": "qa-stack-fp",
     "figAt": {
      "qa-stack-fp": 3
     },
     "figH": {
      "qa-stack-fp": "Try it: push and pop the stack and collect the 14 function pairs"
     }
    },
    {
     "h": "Homework: MM and FP of the Queue (solved)",
     "pts": [
      "The queue's state machine is the stack's with other names: <b>insert</b> for push, <b>delete</b> for pop; states <b>Empty, Normal, Full</b>. Insert on Full and delete on Empty are errors. It came in the <b>final 2025/26</b>.",
      "<b>MM</b>: the sequence <b>create (new), insert, delete</b> calls every method once.",
      "<b>FP (14 pairs)</b>:<br>(1) new-delete (on empty, error)<br>(2) new-insert<br>(3) insert (from empty)-insert<br>(4) insert (from empty)-delete<br>(5) insert (normal→normal)-insert (still normal)<br>(6) insert (normal→normal)-insert (into full)<br>(7) insert (normal→normal)-delete<br>(8) insert (normal→full)-insert (error)<br>(9) insert (normal→full)-delete<br>(10) delete (normal→normal)-insert (still normal)<br>(11) delete (normal→normal)-delete (still normal)<br>(12) delete (normal→normal)-delete (into empty)<br>(13) delete (into empty)-insert<br>(14) delete (into empty)-delete (error)"
     ]
    },
    {
     "h": "Lecture questions (answers)",
     "pts": [
      "<b>Q1</b> How is functional testing of OO software done? The same as conventional: test cases from the required functionality in the requirements document.",
      "<b>Q2</b> Is statement coverage useful for OO? Limited: it can be applied but does not test interactions between methods.",
      "<b>Q3</b> Does MM subsume statement coverage? <b>No</b> (lecture: \"MM testing does not subsume every-statement coverage\"). The lec-4 student summary says \"Yes\"; that contradicts the slide.",
      "<b>Q4</b> Advantage of function pair coverage? It tests sequences of two method executions, so it catches interaction faults and state-dependent bugs (e.g. push on full, pop on empty) that single-call MM testing misses."
     ]
    }
   ],
   "cards": [
    [
     "Cyclomatic complexity formula",
     "V(G) = E − N + 2P (P = connected components, usually 1). Also = predicate nodes + 1 = number of regions."
    ],
    [
     "V(G) of foo()",
     "7 edges − 6 nodes + 2 = 3."
    ],
    [
     "Basis paths of foo()",
     "1,2,3,4,6; 1,3,4,6; 1,3,5,6."
    ],
    [
     "Cyclomatic complexity determines",
     "The number of independent (basis) paths."
    ],
    [
     "V-model: left side / right side",
     "Left (down) = verification; right (up) = validation."
    ],
    [
     "Triangle subdomains",
     "Scalene, isosceles, equilateral, plus the error cases bad inputs and not a triangle."
    ],
    [
     "Minimal statement coverage for the triangle",
     "Using the slide table's test cases: (4,4,4) and (0,1,0). ‡ With any input: (0,0,0) alone (1 test)."
    ],
    [
     "Minimal branch coverage for the triangle",
     "Using the slide table's test cases: (3,4,5), (4,4,4) and (0,1,0). ‡ With any input: (0,0,0) and (3,4,5) (2 tests)."
    ],
    [
     "MM testing",
     "Every method call is tested at least once."
    ],
    [
     "Does MM subsume statement coverage?",
     "No."
    ],
    [
     "Function pair testing",
     "All sequences of method executions of length two, based on a state machine."
    ],
    [
     "MM sequence for a stack",
     "create, push, pop."
    ],
    [
     "Stack states",
     "Empty, Normal, Full."
    ],
    [
     "Number of function pairs for the stack",
     "14."
    ],
    [
     "Path coverage of the triangle",
     "<b>8</b> paths, so 8 test cases (statement 2, branch 3 from the slide's table)."
    ],
    [
     "MM sequence for a queue",
     "<b>create (new), insert, delete</b>."
    ]
   ],
   "qa": [
    [
     "Find the cyclomatic complexity of foo() and its basis paths with test cases.",
     "Nodes 1 to 6, edges 1-2, 1-3, 2-3, 3-4, 3-5, 4-6, 5-6 give E=7, N=6, so V(G)=7-6+2=3 (also 2 predicates + 1). Basis paths: 1,2,3,4,6 (a=2,b=0,x=0); 1,3,4,6 (a=2,b=1,x=0); 1,3,5,6 (a=0,b=0,x=0)."
    ],
    [
     "Differentiate between MM testing and function pair testing.",
     "MM testing requires every method call to be tested at least once (each call once even if repeated). It is the most basic criterion and does not subsume statement coverage. Function pair testing requires every possible sequence of two method executions, usually derived from a state machine diagram, so it tests interactions and state-dependent behaviour."
    ],
    [
     "Give the minimal test sets for statement and branch coverage of the triangle program.",
     "Using the test cases of the slide's table (3,4,5 / 3,5,3 / 0,1,0 / 4,4,4): Statement: (4,4,4) and (0,1,0), which reach isosceles, equilateral, not a triangle and bad inputs (2 tests). Branch: add (3,4,5) so the first IF is also false (3 tests). Then every decision is true and false at least once. ‡ The slide gives no answer; with any input, (0,0,0) alone runs every line A to K, so statement coverage needs 1 test, and (0,0,0) (every IF true) plus (3,4,5) (every IF false) give branch coverage with 2 tests."
    ],
    [
     "List the function pairs for the stack.",
     "new-pop (error), new-push, push(from empty)-push, push(from empty)-pop, push(normal)-push (still normal), push(normal)-push (into full), push(normal)-pop, push(to full)-push (error), push(to full)-pop, pop(normal)-push (still in normal), pop(normal)-pop (still normal), pop(normal)-pop (into empty), pop(into empty)-push, pop(into empty)-pop (error)."
    ],
    [
     "Give the path coverage test cases of the triangle program.",
     "There are <b>8</b> feasible paths:<br>• 3,4,5 → scalene<br>• 3,4,8 → not a triangle<br>• 0,5,6 → bad inputs<br>• 5,8,5 → isosceles<br>• 3,8,3 → not a triangle<br>• 0,4,0 → bad inputs<br>• 3,3,3 → equilateral<br>• 0,0,0 → bad inputs"
    ],
    [
     "Find the MM and the function pairs of the Queue.",
     "<b>MM</b>: create (new), insert, delete.<br><b>FP</b>: the 14 pairs of the stack with insert for push and delete for pop: new-delete (error), new-insert, insert-insert and insert-delete from empty, the three after insert (normal→normal), the two after insert (normal→full), the three after delete (normal→normal), and the two after delete (into empty). The full list is in the notes.",
     "Lecture sheet (homework)"
    ],
    [
     "Construct functional tests for the elapsed time program.",
     "• Less than 1 hour: 10:00 a.m.→10:40 a.m. = 0:40<br>• More than 1 hour: 3:00 a.m.→7:24 a.m. = 4:24<br>• More than 12 hours: 3:00 a.m.→9:15 p.m. = 18:15<br>• Requires a carry: 1:50 a.m.→3:40 a.m. = 1:50, and 9:57 p.m.→11:40 p.m. = 1:43<br>• Times reversed: 5:00 p.m.→4:00 a.m. = error (or 11:00 if it means the next day)",
     "Sheet: Exercise 1"
    ]
   ],
   "quiz": [
    {
     "q": "A simple sequence that achieves method-message coverage in stack testing is:",
     "o": [
      [
       "create, push &amp; pop",
       "Correct. MM testing only needs every method call tested at least once; the lecture says a simple sequence of create, push and pop achieves it for the stack (L4, Stack example)."
      ],
      [
       "create, insert &amp; pop",
       "A stack's methods are new/create, push and pop; \"insert\" is not one of them, so this sequence does not exercise push."
      ],
      [
       "create &amp; push",
       "pop is never called, so one of the stack's methods is untested; MM needs every method call at least once: create, push and pop."
      ],
      [
       "create &amp; insert",
       "\"insert\" is not a stack method and pop is missing, so neither push nor pop is exercised; the lecture's sequence is create, push and pop."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "For foo() with E = 7 and N = 6, the cyclomatic complexity is:",
     "o": [
      [
       "1",
       "V(G) = 1 only for straight-line code with no decisions; foo() has two predicate nodes (1 and 3), so V(G) = 3."
      ],
      [
       "2",
       "2 is the number of predicate nodes (1 and 3); V(G) = predicates + 1 = 3, or E − N + 2 = 7 − 6 + 2 = 3."
      ],
      [
       "3",
       "Correct. V(G) = E − N + 2P = 7 − 6 + 2(1) = 3, which matches predicate nodes + 1 = 2 + 1 and the 3 regions of the graph (L4, foo())."
      ],
      [
       "13",
       "13 = E + N = 7 + 6, which is not the formula; V(G) = E − N + 2P = 7 − 6 + 2 = 3."
      ]
     ],
     "a": 2
    },
    {
     "q": "Cyclomatic complexity is used to determine the number of:",
     "o": [
      [
       "Paths",
       "Correct. It gives the number of independent (basis) paths."
      ],
      [
       "States",
       "States and transitions come from a state machine diagram (used for function pair testing), not from cyclomatic complexity."
      ],
      [
       "Lines",
       "Cyclomatic complexity is computed from the flow graph's edges, nodes and decisions, not lines; it gives the number of independent paths."
      ],
      [
       "Statements",
       "Many statements can lie on one path; V(G) counts independent (basis) paths, i.e. the minimum tests for basis path coverage."
      ]
     ],
     "a": 0,
     "src": "Summary MCQ"
    },
    {
     "q": "Method-message testing does NOT subsume:",
     "o": [
      [
       "Statement coverage",
       "Correct. The lecture says MM testing is the most basic OO criterion and does not subsume statement coverage: calling every method once does not run every statement (L4, OOP testing)."
      ],
      [
       "All the above",
       "The lecture only mentions statement coverage."
      ],
      [
       "Data coverage",
       "The lecture does not discuss data coverage in relation to MM testing; it states only that MM does not subsume statement coverage."
      ],
      [
       "State coverage",
       "State coverage is not compared with MM in the lecture (states belong to function pair testing); the stated fact is about statement coverage."
      ]
     ],
     "a": 0,
     "src": "Summary MCQ"
    },
    {
     "q": "Which input set gives the path 1,3,5,6 of foo()?",
     "o": [
      [
       "a=2, b=0, x=0",
       "a=2, b=0 makes the first IF true (node 2), then a==2 goes to node 4: path 1,2,3,4,6, basis path 1 in the lecture."
      ],
      [
       "a=2, b=1, x=0",
       "b=1 skips node 2, but a==2 makes the second IF true, so node 4 runs: path 1,3,4,6, basis path 2."
      ],
      [
       "a=0, b=0, x=0",
       "Correct. First IF false, then a≠2 and x=0 is not &gt;1, so the else (5) runs."
      ],
      [
       "a=3, b=0, x=9",
       "a=3, b=0 makes the first IF true (node 2: x=9/3=3), then x&gt;1 is true, so node 4 runs: path 1,2,3,4,6."
      ]
     ],
     "a": 2
    },
    {
     "q": "Using only the four test cases in the slide's table (3,4,5 / 3,5,3 / 0,1,0 / 4,4,4), what is the minimum number of tests for STATEMENT coverage of the triangle pseudocode?",
     "o": [
      [
       "1",
       "Among the table's four columns, only (4,4,4) reaches equilateral (F) and only (0,1,0) reaches not a triangle (H) and bad inputs (J), so no single column runs every line. (‡ With any input, (0,0,0) alone would do it.)"
      ],
      [
       "2",
       "Correct. (4,4,4) runs isosceles and equilateral; (0,1,0) runs isosceles, not a triangle and bad inputs. Together they run every line A–K (L4, Minimal coverage sets)."
      ],
      [
       "4",
       "The slide table uses 4 columns, but 2 are enough."
      ],
      [
       "16",
       "16 is far above the minimum; statement coverage only needs every line run once, and (4,4,4) plus (0,1,0) already do that."
      ]
     ],
     "a": 1
    },
    {
     "q": "The triple (0,1,0) finally prints:",
     "o": [
      [
       "isosceles",
       "type is set to isosceles first (a==c, 0==0), but later IFs overwrite it: not a triangle (1 ≥ 0+0), then bad inputs (a ≤ 0)."
      ],
      [
       "not a triangle",
       "\"not a triangle\" is set because b ≥ a+c (1 ≥ 0), but the last IF (a ≤ 0) overwrites it with bad inputs before printing."
      ],
      [
       "bad inputs",
       "Correct. The last IF (a ≤ 0) overwrites the type."
      ],
      [
       "scalene",
       "scalene is only the initial value; a==c changes it to isosceles, and later IFs leave it as bad inputs."
      ]
     ],
     "a": 2
    },
    {
     "q": "Function pair coverage requires testing:",
     "o": [
      [
       "Every method call once",
       "Testing every method call once is MM (method-message) coverage; FP coverage tests every sequence of two method executions."
      ],
      [
       "All sequences of method executions of length two",
       "Correct. Usually derived from a state machine diagram."
      ],
      [
       "Every statement",
       "Every statement is statement coverage, a conventional criterion the lecture says is not enough for OO; FP tests pairs of method executions."
      ],
      [
       "Only error states",
       "FP includes error pairs (e.g. new-pop, push on full) but requires ALL length-two sequences, 14 pairs in the stack example."
      ]
     ],
     "a": 1
    },
    {
     "q": "Functional testing of object-oriented software is:",
     "o": [
      [
       "Very different from conventional software",
       "That is true for STRUCTURAL testing, not functional."
      ],
      [
       "No different from functional testing of conventional software",
       "Correct. Test cases come from the required functionality."
      ],
      [
       "Impossible without source code",
       "Functional (black-box) testing derives test cases from the requirements document, so no source code is needed."
      ],
      [
       "Only statement coverage",
       "Statement coverage is a structural (code-based) criterion; functional testing of OO uses the required functionality, as for conventional software."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the V-model figure, the left (downward) side is labelled:",
     "o": [
      [
       "Validation",
       "Validation is the right, upward side of the V (unit test up to acceptance test); the left, downward side is verification."
      ],
      [
       "Verification",
       "Correct. The left side going down (requirements spec → functional spec → system design → unit design → code) is verification; the right side going up is validation (L4, V-model)."
      ],
      [
       "Debugging",
       "Debugging is not a label in the V-model figure; the two sides are verification (left, down) and validation (right, up)."
      ],
      [
       "Maintenance",
       "Maintenance is a Waterfall phase, not a V-model label; the figure's left side is verification and the right side is validation."
      ]
     ],
     "a": 1
    },
    {
     "q": "Expected area for points (1,1), (1,5), (5,1)?",
     "o": [
      [
       "8",
       "Correct. Right triangle with legs 4 and 4: ½·4·4 = 8."
      ],
      [
       "16",
       "16 = 4 × 4 forgets the ½: a right triangle with legs 4 and 4 has area ½ × 4 × 4 = 8."
      ],
      [
       "Not a triangle",
       "Not a triangle needs collinear points, like (1,1), (1,5), (1,10) on x=1; here (5,1) is off the line, so the triangle is real."
      ],
      [
       "50",
       "50 is the expected area of the 10-by-10 cases, e.g. (10,10), (0,10), (10,0); these points have legs of 4, so area 8."
      ]
     ],
     "a": 0
    }
   ]
  },
  {
   "n": 5,
   "title": "Web Site Testing",
   "notes": [
    {
     "h": "Introduction and why web testing matters",
     "pts": [
      "Objectives:<br>• fundamentals of web-page testing<br>• black-box testing of web pages<br>• white-box and gray-box testing<br>• configuration and compatibility testing.",
      "A <b>web site</b> is a collection of one or more web pages (text, graphics, links, sounds…) grouped under the <b>same domain</b>. It must have a <b>domain name</b> and a <b>web host</b>.",
      "Importance: a site built for Internet Explorer may fail in Mozilla, Chrome or on Linux, so testing makes sure the site works on <b>every browser and platform</b>."
     ],
     "fig": [
      "qa-web-site",
      "qa-browsers"
     ],
     "figAt": {
      "qa-web-site": 1,
      "qa-browsers": 2
     },
     "figH": {
      "qa-web-site": "A web site: pages under one domain, with a domain name and a web host",
      "qa-browsers": "Built for Internet Explorer, untested elsewhere: why every browser and platform is tested"
     }
    },
    {
     "h": "Web page fundamentals",
     "pts": [
      "<b>1. Home page</b>: the default page. It usually has a header at the top with the <b>source name</b> of the site (text only, or designs with graphics).",
      "<b>2. Links</b> connect local and remote pages to the home page. Used to:<br>• navigate to other pages<br>• direct the user to a different location<br>• download files<br>• open other Internet tools such as the default e-mail client (e.g. Outlook).",
      "<b>3. Content</b> is the <b>most important</b> part. Forms:<br>• text documents<br>• graphics<br>• sounds<br>• downloadable movie clips<br>• fields for user data<br>• rotating advertisements<br>• dynamically changing text."
     ],
     "fig": [
      "qa-page-parts",
      "qa-link-uses",
      "qa-content-forms"
     ],
     "figAt": {
      "qa-page-parts": 0,
      "qa-link-uses": 1,
      "qa-content-forms": 2
     },
     "figH": {
      "qa-page-parts": "The three components of a web page: home page, links, content",
      "qa-link-uses": "The four uses of links: click each one",
      "qa-content-forms": "The seven forms content takes, live on one page"
     }
    },
    {
     "h": "13 elements of web site testing",
     "table": [
      [
       "#",
       "Element",
       "What to check"
      ],
      [
       "1",
       "User interface",
       "The site is simple to use"
      ],
      [
       "2",
       "Instructions",
       "All relevant instructions are present"
      ],
      [
       "3",
       "Site map / navigational map",
       "Map exists and is appropriate; every link on it exists and works; navigation bar on every page"
      ],
      [
       "4",
       "Content",
       "Professional: no plagiarism; minimal bold, big fonts, blinking text; web references are hyperlinked"
      ],
      [
       "5",
       "Colors/backgrounds",
       "Content remains easy to read"
      ],
      [
       "6",
       "Images",
       "\"A picture is worth a thousand words\": use them to convey messages"
      ],
      [
       "7",
       "Tables",
       "Positioned so users do not keep scrolling"
      ],
      [
       "8",
       "Wrap-around",
       "Text wraps correctly around images"
      ],
      [
       "9",
       "Functionality",
       "All links, database connection and forms"
      ],
      [
       "10",
       "Links",
       "The vehicle that navigates from page to page"
      ],
      [
       "11",
       "Forms",
       "Information is accepted and the submit button works"
      ],
      [
       "12",
       "Data verification",
       "Input matches the defined business rules"
      ],
      [
       "13",
       "Cookies",
       "Cookies work; login information in cookies is encrypted"
      ]
     ],
     "pts": [
      "2. Instructions: make sure the web site contains all relevant instructions. Since many people use web sites, some may require some clarification.",
      "3. Site map or navigational mapping: test whether the site has a map, because experienced users generally know exactly where they want to go and avoid lengthy instructions. Example site map on the slide: http://www.apple.com/sitemap/",
      "4. Content: check plagiarism and keep bold text, big fonts and blinking texts minimal, as they may not appeal to the customer, who might thus not revisit the web site."
     ],
     "fig": [
      "qa-site-map",
      "qa-13-elements"
     ],
     "figAt": {
      "qa-site-map": 1
     },
     "figH": {
      "qa-site-map": "Site map testing: checks (a) to (d) run on a small site",
      "qa-13-elements": "The 13 elements: each one as a page that fails and a page that passes"
     }
    },
    {
     "h": "Black-box testing of a web page",
     "pts": [
      "Example screen: the Infosys web site shows the fundamental elements: <b>text, graphics and hyperlinks</b> (plus forms).",
      "Figure 8.5 (Website with Texts, Hyperlinks, and Graphics): a screen image of the Infosys home page.<br>• <b>Top left</b>: the Infosys logo with the slogan \"Building Tomorrow's Enterprise\".<br>• <b>Top right</b>: links Global [Change] | Contact Us | Careers | Investors | Blogs | Microsites, and a Search box.<br>• <b>Navigation bar</b>: Home, Building Tomorrow's Enterprise, Offerings, Global Sourcing, Infosys Labs, Sustainability, Newsroom, About Us.<br>• <b>Below it</b>: a banner picture (hands shaping a clay pot) with the text \"TRANSFORM. Build Tomorrow's Enterprise Today\".",
      "<b>Text</b>: target audience level, terminology, depth of content, subject matter, accuracy, spelling, punctuation, correct contact info (phones, addresses).",
      "<b>Hyperlinks</b>: each goes to the correct destination and opens in the same tab or a new window as specified (if no spec, check that it works). Links must be <b>obvious</b> (underlined text, mouse pointer changes). For an e-mail link, send an e-mail and verify you get a response.",
      "<b>Graphics</b>: all load and display properly. A missing or wrongly named graphic will not load, and the page shows an error in its place.",
      "<b>Forms</b> are text boxes, list boxes, and other fields that allow a user to <b>enter or select information</b> on a Web page (e.g. Google's Gmail sign-up form). Check:<br>• Are the form fields positioned properly?<br>• Are the fields the correct size?<br>• Do they accept correct data?<br>• Do they reject bad data?",
      "Figure 8.6 (Google's Form): the \"Get started with Gmail\" sign-up form. Fields:<br>• First name<br>• Last name<br>• Desired Login Name (followed by @gmail.com, with \"Examples: JSmith, John.Smith\" and a \"check availability!\" button)<br>• Choose a password (\"Minimum of 8 characters in length\", with a \"Password strength\" indicator)<br>• Re-enter password<br>• and two ticked checkboxes, \"Stay signed in\" and \"Enable Web History\" (with a \"Learn More\" link)."
     ],
     "fig": [
      "qa-web-parts",
      "qa-gmail-form"
     ],
     "figAt": {
      "qa-web-parts": 4,
      "qa-gmail-form": 6
     },
     "figH": {
      "qa-web-parts": "Figure 8.5: a web site's text, hyperlinks and graphics, and what to test in each",
      "qa-gmail-form": "Figure 8.6: Google's form and the four checks for form fields"
     }
    },
    {
     "h": "White-box and gray-box testing of a web site",
     "pts": [
      "<b>White-box</b>: the tester knows the internal design. Elements to test:",
      "1. <b>Dynamic content</b>: graphics and text that vary with conditions (time of day, weather, stock tickers).",
      "2. <b>Database-driven pages</b>: catalogs and inventories (e-commerce).",
      "3. <b>Programmatically created pages</b>: the designer types entries in a database, drags and drops elements in a layout program and presses a button to generate the HTML.",
      "4. <b>Server performance and loading</b>: popular sites get millions of hits per day, so simulate millions of connections and downloads.",
      "5. <b>Security</b>: denial of service and buffer overflow attacks.",
      "<b>Gray-box testing</b>: a mix of black-box and white-box. Its purpose is to <b>isolate defects related to bad design or bad implementation</b> of the web. ‡ (not on the slides) It is possible for web sites because the tester works from the user's view but can also see the page's HTML/scripts."
     ],
     "fig": [
      "qa-dynamic",
      "qa-db-pages",
      "qa-load",
      "qa-security",
      "qa-box-views"
     ],
     "figAt": {
      "qa-dynamic": 1,
      "qa-db-pages": 3,
      "qa-load": 4,
      "qa-security": 5,
      "qa-box-views": 6
     },
     "figH": {
      "qa-dynamic": "Dynamic content: change the time of day and the weather, cover every branch",
      "qa-db-pages": "From database rows to a catalog page: database-driven and programmatically created pages",
      "qa-load": "Load testing: simulate from one to millions of connections",
      "qa-security": "The two security tests: denial of service and buffer overflow",
      "qa-box-views": "Black, white and gray box on one page: gray box isolates the defect"
     }
    },
    {
     "h": "Configuration and compatibility testing",
     "pts": [
      "<b>Hardware configurations</b>:<br>(1) CPU types<br>(2) RAM<br>(3) graphics cards<br>(4) video capture cards<br>(5) audio cards<br>(6) monitors/display devices<br>(7) network cards.",
      "<b>Compatibility</b>:<br>(1) various font sizes<br>(2) browsers with CSS<br>(3) various screen resolutions<br>(4) various memory sizes<br>(5) different network environments."
     ],
     "fig": [
      "qa-config-count",
      "qa-compat-view"
     ],
     "figAt": {
      "qa-config-count": 0,
      "qa-compat-view": 1
     },
     "figH": {
      "qa-config-count": "How the configurations multiply: set the variants of each factor",
      "qa-compat-view": "One page under different font sizes, CSS, resolutions, memory and networks"
     }
    },
    {
     "h": "Automatic web testing tools",
     "pts": [
      "<b>Automatic web testing tools</b> check:<br>• browser compatibility<br>• load, stress and performance<br>• broken hyperlinks<br>• web functional/GUI testing<br>• spelling<br>• security<br>• database<br>• OOP<br>• network<br>• web applications (<b>Selenium</b> and <b>Cypress</b>).",
      "The same slide separates the two kinds: <b>Jest</b> or <b>JUnit</b> for <b>unit testing</b>, and <b>Selenium</b> and <b>Cypress</b> for <b>web site testing</b>."
     ],
     "fig": [
      "qa-web-tools"
     ],
     "figAt": {
      "qa-web-tools": 0
     },
     "figH": {
      "qa-web-tools": "The ten checks of automatic tools, ending with a Cypress test"
     }
    }
   ],
   "cards": [
    [
     "Web site (definition)",
     "A collection of one or more web pages under the same domain; needs a domain name and a web host."
    ],
    [
     "3 fundamental components of a web page",
     "Home page, links, content."
    ],
    [
     "Most important part of a web site",
     "Content."
    ],
    [
     "Site-map testing checks",
     "Map appropriate, every link exists, navigation bar on every page, each link works on each page."
    ],
    [
     "Cookies testing",
     "Cookies work and stored login info is encrypted."
    ],
    [
     "Data verification",
     "User input must match the business rules defined for the system."
    ],
    [
     "Black-box elements of a web page",
     "Text, hyperlinks, graphics, forms."
    ],
    [
     "Obvious hyperlinks",
     "Underlined text and the mouse pointer changes."
    ],
    [
     "Dynamic content",
     "Graphics/text that vary with conditions: time of day, weather, stock tickers."
    ],
    [
     "White-box web elements",
     "Dynamic content, database-driven pages, programmatically created pages, server performance and loading, security."
    ],
    [
     "Security tests for web sites",
     "Denial of service and buffer overflow attacks."
    ],
    [
     "Gray-box testing purpose",
     "Isolate defects related to bad design or bad implementation of the web."
    ],
    [
     "Web application test tools",
     "Selenium and Cypress."
    ],
    [
     "Tools: unit testing vs web testing",
     "Unit testing: <b>Jest, JUnit</b>. Web testing: <b>Selenium, Cypress</b>."
    ]
   ],
   "qa": [
    [
     "What basic elements of a web page can easily be tested with a black-box approach?",
     "Text (audience, terminology, accuracy, spelling, contact info), hyperlinks (correct destination, same tab or new window, obvious, e-mail links), graphics (load and display, no missing or misnamed images) and forms (positioned, right size, accept good data, reject bad data)."
    ],
    [
     "What basic elements can easily be tested with a white-box approach?",
     "Dynamic content, database-driven pages, programmatically created pages, server performance and loading, and security (denial of service, buffer overflow)."
    ],
    [
     "Why is gray-box testing possible with web site testing?",
     "‡ (not on the slides) Web pages are built from HTML and scripts that the tester can see (view source) while still testing from the user's view, so black-box and white-box can be mixed. The aim (on the slide) is to isolate defects caused by bad design or bad implementation."
    ],
    [
     "List what configuration and compatibility testing check for a web site.",
     "Hardware: CPU types, RAM, graphics cards, video capture cards, audio cards, monitors, network cards. Compatibility: font sizes, browsers with CSS, screen resolutions, memory sizes, network environments."
    ]
   ],
   "quiz": [
    {
     "q": "Which testing strategy checks that a web site works properly across different hardware and software environments?",
     "o": [
      [
       "White box testing",
       "White-box web testing uses knowledge of the internal design (dynamic content, server load, security); it does not target different hardware and browsers."
      ],
      [
       "Black box testing",
       "Black-box web testing checks text, hyperlinks, graphics and forms from the user's view on one setup; running across environments is compatibility testing."
      ],
      [
       "Gray box testing",
       "That isolates design or implementation defects."
      ],
      [
       "Compatibility testing",
       "Correct. Configuration and compatibility testing covers hardware and browsers, resolutions and networks."
      ]
     ],
     "a": 3,
     "src": "Summary MCQ"
    },
    {
     "q": "Which is the MOST important part of a web site?",
     "o": [
      [
       "Home page",
       "The home page is the site's default page with the header and source name, one of three fundamentals, but the lecture calls content the most important part."
      ],
      [
       "Links",
       "Links connect pages and open downloads or e-mail, one of the three fundamentals, but the lecture names content as the most important part."
      ],
      [
       "Content",
       "Correct. The lecture calls content the most important part."
      ],
      [
       "Cookies",
       "Cookies are only element 13 of the web testing list (check they work and login info is encrypted); content is the most important part."
      ]
     ],
     "a": 2
    },
    {
     "q": "Graphics and text that vary depending on conditions (time of day, weather, stock tickers) are called:",
     "o": [
      [
       "Database-driven pages",
       "Database-driven pages show catalogs and inventories from a database (e-commerce); they are not defined by changing with time or weather."
      ],
      [
       "Dynamic content",
       "Correct. The lecture's first white-box element, dynamic content, is graphics and text that vary with conditions such as the time of day, weather or stock tickers (L5, White-box testing)."
      ],
      [
       "Programmatically created pages",
       "Those are pages generated from a layout program."
      ],
      [
       "Wrap-around",
       "Wrap-around is web testing element 8: checking that text wraps correctly around images, not content that changes with conditions."
      ]
     ],
     "a": 1
    },
    {
     "q": "Security testing of a web site (white-box) includes:",
     "o": [
      [
       "Spelling and punctuation",
       "Spelling and punctuation are checked in black-box TEXT testing of a page, not in white-box security testing."
      ],
      [
       "Denial of service and buffer overflow attacks",
       "Correct. Security is the fifth white-box web element, and the lecture names denial of service and buffer overflow attacks as what to test (L5, White-box testing)."
      ],
      [
       "Font sizes",
       "Font sizes are item 1 of the compatibility testing list, not a security concern."
      ],
      [
       "Site map",
       "The site map is element 3 of web testing (navigation: links on the map exist and work); it has nothing to do with attacks."
      ]
     ],
     "a": 1
    },
    {
     "q": "\"Dynamic content is graphics and text that vary depending on some conditions.\"",
     "o": [
      [
       "True",
       "Correct. The lecture defines dynamic content, the first white-box web element, as graphics and text that vary depending on conditions such as time of day, weather or stock tickers (L5)."
      ],
      [
       "False",
       "The statement matches the lecture's definition of dynamic content word for word (time of day, weather, stock tickers), so it is true."
      ]
     ],
     "a": 0,
     "src": "Summary T/F"
    },
    {
     "q": "\"A navigational map helps the user to go straight to the information they want.\"",
     "o": [
      [
       "True",
       "Correct. Experienced users know where they want to go and avoid long instructions."
      ],
      [
       "False",
       "The lecture supports it: experienced users know where they want to go, and a site map lets them reach it directly instead of reading long instructions."
      ]
     ],
     "a": 0,
     "src": "Summary T/F"
    },
    {
     "q": "The purpose of gray-box web site testing is to:",
     "o": [
      [
       "Replace all black-box tests",
       "Gray-box testing mixes black-box and white-box methods; it does not replace black-box tests."
      ],
      [
       "Isolate defects related to bad design or bad implementation",
       "Correct. Gray-box testing mixes black- and white-box, and its stated purpose is to isolate defects related to bad design or bad implementation of the web (L5, Gray-box testing)."
      ],
      [
       "Only test the server load",
       "Server performance and loading is a white-box element (simulating millions of connections); gray-box aims to isolate design and implementation defects."
      ],
      [
       "Check spelling",
       "Spelling is checked in black-box text testing; gray-box testing aims to isolate defects from bad design or implementation."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is NOT in the lecture's list of hardware configuration checks?",
     "o": [
      [
       "CPU types",
       "CPU types are item 1 of the 7 hardware configuration checks, so they ARE in the list (L5, Configuration testing)."
      ],
      [
       "Audio cards",
       "Audio cards are item 5 of the 7 hardware configuration checks, so they ARE in the list."
      ],
      [
       "Keyboard layout",
       "Correct. The list is CPU, RAM, graphics, video capture, audio, monitors, network cards."
      ],
      [
       "Network cards",
       "Network cards are item 7, the last of the hardware configuration checks, so they ARE in the list."
      ]
     ],
     "a": 2
    },
    {
     "q": "When testing cookies used for storing login information, you must make sure that:",
     "o": [
      [
       "They are never used",
       "The lecture allows cookies; element 13 says to test that they work, not to ban them."
      ],
      [
       "The cookies work and the information is encrypted",
       "Correct. Element 13 of web testing says to make sure cookies work and that login information stored in them is encrypted (L5, Web site testing elements)."
      ],
      [
       "They are stored as plain text for speed",
       "Plain-text login data is the opposite of the requirement; the lecture says login information in cookies must be encrypted."
      ],
      [
       "They are blinking",
       "Blinking relates to text content (minimise blinking text), not to cookies; the cookie check is that they work and are encrypted."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which tools are named for testing web applications?",
     "o": [
      [
       "Selenium and Cypress",
       "Correct. The lecture's list of automatic web testing tools ends with web applications, naming Selenium and Cypress (L5, Tools)."
      ],
      [
       "Excel and Word",
       "Excel and Word are office programs for spreadsheets and documents, not web testing tools; the lecture names Selenium and Cypress."
      ],
      [
       "Git and Docker",
       "Git (version control) and Docker (containers) are not testing tools and are not in the lecture; it names Selenium and Cypress."
      ],
      [
       "Figma and Balsamiq",
       "Figma and Balsamiq are design and wireframing tools; the lecture's web application testing tools are Selenium and Cypress."
      ]
     ],
     "a": 0
    }
   ]
  },
  {
   "n": 6,
   "title": "Software Quality Assurance (SQA)",
   "notes": [
    {
     "h": "What is quality?",
     "pts": [
      "Definition: quality means <b>conformance to requirements</b>. It is the set of attributes <b>valued by end-users</b>.",
      "It is affected by <b>directly measurable factors</b> (e.g. defects) and <b>indirectly measurable factors</b> (e.g. maintainability, usability)."
     ],
     "fig": [
      "qa-measurable"
     ],
     "figAt": {
      "qa-measurable": 1
     },
     "figH": {
      "qa-measurable": "Quality is affected by directly and indirectly measurable factors: sort the slide's examples"
     }
    },
    {
     "h": "8 software quality factors",
     "table": [
      [
       "Factor",
       "Meaning"
      ],
      [
       "Reliability",
       "Performs its intended function accurately"
      ],
      [
       "Efficiency",
       "Optimal use of computing resources"
      ],
      [
       "Integrity",
       "Control over access and security"
      ],
      [
       "Usability",
       "Effort required to learn and operate the program"
      ],
      [
       "Maintainability",
       "Effort required to locate and fix errors"
      ],
      [
       "Flexibility",
       "Effort required to change the program"
      ],
      [
       "Portability",
       "Effort required to transfer the program to another system"
      ],
      [
       "Reusability",
       "Which parts can be used in other applications"
      ]
     ],
     "fig": [
      "qa-eight-factors"
     ],
     "figH": {
      "qa-eight-factors": "The 8 quality factors: explore each meaning, then match meanings to factors"
     }
    },
    {
     "h": "SQA vs SQC; testing vs QA",
     "table": [
      [
       "",
       "SQA (Assurance)",
       "SQC (Control)"
      ],
      [
       "Idea",
       "Prevention",
       "Detection"
      ],
      [
       "Focus",
       "Process (proactive)",
       "Product (reactive)"
      ],
      [
       "Goal",
       "Ensure standards and procedures are applied correctly",
       "Evaluate product quality and screen out non-compliant items"
      ]
     ],
     "fig": [
      "qa-sqa-sqc"
     ],
     "figH": {
      "qa-sqa-sqc": "SQA prevents on the process, SQC detects on the product and screens out non-compliant items"
     }
    },
    {
     "h": "Testing vs QA; roles and tasks",
     "pts": [
      "<b>Software testing</b>:<br>• part of SQA<br>• detection-oriented<br>• evaluates spec, design and coding<br>• performed under specified (normal and abnormal) conditions<br>• main goal: find and report bugs<br>• done by testers.",
      "<b>QA</b>:<br>• broader than testing<br>• prevents defects<br>• ensures correct processes, standards and methodologies<br>• uses <b>ISO / CMM</b> models.",
      "<b>Tasks of testing</b>:<br>(1) choose the test implementation approach<br>(2) execute tests to find bugs<br>(3) prepare verification and validation reports<br>(4) attend project and design review meetings.",
      "<b>Role of the tester</b>:<br>• take responsibility for bugs found<br>• track bugs through their life cycle<br>• convince the development team to fix them.",
      "<b>QA responsibilities</b>:<br>• inspect the development process<br>• find improvements that prevent bugs<br>• scope is larger than the testing team<br>• monitor and evaluate processes and testing activities.",
      "<b>QA task examples</b>:<br>• develop standard processes<br>• create guidelines (requirements, design, coding)<br>• use checklists for each stage<br>• define quality metrics and criteria."
     ],
     "fig": [
      "qa-test-in-qa",
      "qa-who-does-it"
     ],
     "figAt": {
      "qa-test-in-qa": 1,
      "qa-who-does-it": 5
     },
     "figH": {
      "qa-test-in-qa": "Software testing is part of QA: detection inside, prevention around it",
      "qa-who-does-it": "Testing or QA? Sort the 14 tasks, roles and responsibilities"
     }
    },
    {
     "h": "Quality management in IT and in organizations",
     "pts": [
      "Quality management in IT is often called <b>ITSM (IT Service Management)</b>. Goal: deliver IT services at an <b>agreed-upon level of quality</b>.",
      "Categories:<br>• <b>IT Service Support</b> = processes for the <b>efficient delivery of IT operational services</b>.<br>• <b>IT Service Delivery</b> = processes for <b>long-term planning, control and management</b> of IT services.",
      "SQA is not just testing. It includes establishing standards and methodologies, monitoring and evaluating the development process, and correcting errors during development while preventing their recurrence. Quality metrics assess how far quality requirements are met."
     ],
     "fig": [
      "qa-itsm",
      "qa-not-just-testing"
     ],
     "figAt": {
      "qa-itsm": 1,
      "qa-not-just-testing": 2
     },
     "figH": {
      "qa-itsm": "ITSM and its two categories: Service Support and Service Delivery",
      "qa-not-just-testing": "SQA is not just testing: what else it includes, and what metrics assess"
     }
    },
    {
     "h": "Test management and organization structures",
     "table": [
      [
       "Structure",
       "Reports to",
       "Pros",
       "Cons"
      ],
      [
       "1. Small team",
       "Development manager (testers + programmers under them)",
       "Fast communication between developers and testers",
       "An inexperienced dev manager may ignore bug reports to push delivery"
      ],
      [
       "2. Independent test team",
       "Project manager (test manager/lead + development manager)",
       "Testing team's feedback is considered in decisions",
       "Final decision lies with the project manager; may hurt quality in critical projects"
      ],
      [
       "3. Test group reporting to executive management",
       "Executive manager (QA/test, development and project managers)",
       "Independent quality team; quality reports reach senior management directly",
       "–"
      ]
     ],
     "pts": [
      "Org chart of the <b>small team structure</b> (slide 10): the <b>Development Manager</b> is at the top, with two boxes under him: <b>Testers</b> and <b>Programmers</b>.",
      "Org chart of the independent test team (slide 11): the Project Manager is at the top, with two branches under him: the Test Manager/Test Lead, with the Testers under him, and the Development Manager, with the Programmers under him.",
      "Org chart of the <b>test group reporting to executive management</b> (slide 12): the <b>Executive Manager</b> is at the top, with three boxes under him: <b>QA/Test Managers</b>, <b>Development Managers</b> and <b>Project Managers</b>."
     ],
     "fig": [
      "qa-test-orgs",
      "qa-bug-path"
     ],
     "figAt": {
      "qa-bug-path": 2
     },
     "figH": {
      "qa-bug-path": "Follow a bug report up each of the three test organization structures",
      "qa-test-orgs": "The three test organization structures, with their pros and cons"
     }
    },
    {
     "h": "SQA metrics and indicators",
     "pts": [
      "• <b>Metrics</b>: rules for measuring software attributes (code size, complexity).<br>• <b>Indicators</b>: variables reflecting process outcomes (number of detected bugs).",
      "• <b>Product metrics</b> measure the <b>quality of the final product</b> (e.g. code size, number of documented pages).<br>• <b>Process metrics</b> measure the development process (e.g. time taken, development methodology).",
      "<b>9 common metrics</b>:<br>• code coverage<br>• bugs per line of code<br>• cyclomatic complexity<br>• function point analysis<br>• number of classes and interfaces<br>• cohesion<br>• coupling<br>• order of growth<br>• source lines of code."
     ],
     "fig": [
      "qa-metric-tree",
      "qa-pick-metrics"
     ],
     "figAt": {
      "qa-metric-tree": 1,
      "qa-pick-metrics": 2
     },
     "figH": {
      "qa-metric-tree": "Product metric, process metric or indicator? Sort the slide's examples",
      "qa-pick-metrics": "Pick the 9 common metrics out of a mix of metrics and quality indicators"
     }
    },
    {
     "h": "Software quality indicators",
     "table": [
      [
       "Indicator",
       "Measures"
      ],
      [
       "Progress",
       "Work done by the developer in each phase"
      ],
      [
       "Stability",
       "Whether each phase's products are stable enough to proceed"
      ],
      [
       "Process compliance",
       "Developer's obedience to the procedures approved at project start"
      ],
      [
       "Quality evaluation effort",
       "Effort spent on internal quality evaluation"
      ],
      [
       "Defect detection efficiency",
       "How many defects were detected in a phase"
      ],
      [
       "Defect removal rate",
       "Defects detected AND resolved over a period"
      ],
      [
       "Defect age profile",
       "Defects NOT resolved over a period"
      ],
      [
       "Defect density",
       "Identifies defect-prone parts of the system"
      ],
      [
       "Complexity",
       "Complexity of the code in a program"
      ]
     ],
     "fig": [
      "qa-indicator-map",
      "qa-defect-board"
     ],
     "figH": {
      "qa-indicator-map": "Where each of the 9 quality indicators looks: phases, process, time, code",
      "qa-defect-board": "Log your own defects and watch the defect indicators update"
     }
    }
   ],
   "cards": [
    [
     "Quality (definition)",
     "Conformance to requirements; the set of attributes valued by end-users."
    ],
    [
     "Directly vs indirectly measurable factors",
     "Direct: defects. Indirect: maintainability, usability."
    ],
    [
     "Reliability",
     "Performs its intended function accurately."
    ],
    [
     "Integrity",
     "Control over access and security."
    ],
    [
     "Maintainability",
     "Effort required to locate and fix errors."
    ],
    [
     "Flexibility",
     "Effort required to change the program."
    ],
    [
     "Portability",
     "Effort required to transfer the program to another system."
    ],
    [
     "SQA vs SQC",
     "SQA: process, prevention, proactive. SQC: product, detection, reactive."
    ],
    [
     "ITSM",
     "IT Service Management: delivering IT services at an agreed-upon level of quality."
    ],
    [
     "IT service support vs delivery",
     "Support: efficient delivery of operational services. Delivery: long-term planning, control and management."
    ],
    [
     "Metrics vs indicators",
     "Metrics: rules for measuring attributes. Indicators: variables reflecting process outcomes."
    ],
    [
     "Product vs process metrics",
     "Product: final product (code size, pages). Process: development (time, methodology)."
    ],
    [
     "Defect removal rate vs defect age profile",
     "Removal rate: detected and resolved. Age profile: not resolved, over a period."
    ],
    [
     "Defect density",
     "Identifies the defect-prone parts of the system."
    ]
   ],
   "qa": [
    [
     "What are the most commonly used software quality metrics?",
     "Code coverage, bugs per line of code, cyclomatic complexity, function point analysis, number of classes and interfaces, cohesion, coupling, order of growth, source lines of code."
    ],
    [
     "Differentiate between software testing and QA.",
     "Testing is part of SQA, detection-oriented, evaluates spec, design and code under normal and abnormal conditions, finds and reports bugs, and is done by testers. QA is broader, prevents defects, ensures correct processes, standards and methodologies, and uses ISO/CMM models."
    ],
    [
     "Compare the three test organization structures.",
     "Small team under the development manager: fast communication, but bug reports may be ignored. Independent team under the project manager: test feedback counts, but the PM decides, which is risky for critical projects. Test group reporting to executive management: independent QA team and quality reports go directly to senior management."
    ],
    [
     "List the software quality indicators.",
     "Progress, stability, process compliance, quality evaluation effort, defect detection efficiency, defect removal rate, defect age profile, defect density, complexity."
    ]
   ],
   "quiz": [
    {
     "q": "The activity to ensure that an organization is providing the best product to the customer:",
     "o": [
      [
       "Quality Assurance",
       "Correct. QA ensures the processes, standards and methodologies that deliver quality."
      ],
      [
       "Quality Control",
       "QC inspects the product and screens out defects; QA is the broader organizational activity."
      ],
      [
       "Code coverage",
       "Code coverage is a white-box testing technique and one of the 9 SQA metrics, not an organization-wide activity that assures quality."
      ],
      [
       "Data coverage",
       "Data coverage is a dynamic white-box technique that tracks data through the code (L3); it is not the organizational activity of assuring quality."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "The goal of a software tester is to find:",
     "o": [
      [
       "Bugs",
       "Incomplete. The tester must also make sure they get fixed."
      ],
      [
       "Fix bugs",
       "Developers fix; debugging is not the tester's role."
      ],
      [
       "Bugs and make sure they get fixed",
       "Correct. The role: take responsibility for bugs, track them and convince the team to fix them."
      ],
      [
       "Write code",
       "Writing code is the developers' job; the tester's role is to find bugs, track them through their life cycle and convince the team to fix them."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "Which guarantees that the principles, methods and procedures are suitable for the project and applied properly?",
     "o": [
      [
       "Software quality control",
       "SQC is product-focused and reactive: it evaluates the product and screens out non-compliant items, rather than guaranteeing the procedures."
      ],
      [
       "Software quality assurance",
       "Correct. SQA ensures standards and procedures are applied correctly."
      ],
      [
       "Software testing",
       "Software testing is a detection-oriented part of SQA that finds and reports bugs; it does not guarantee that methods and procedures are applied properly."
      ],
      [
       "Software metrics",
       "Metrics are rules for measuring attributes such as code size and complexity; they measure quality, they do not guarantee procedures are applied."
      ]
     ],
     "a": 1,
     "src": "Summary MCQ"
    },
    {
     "q": "Which task is NOT performed under Software Quality Assurance?",
     "o": [
      [
       "Developing standard processes",
       "Developing standard processes is the first of the lecture's QA task examples, so it IS performed under SQA."
      ],
      [
       "Setting guidelines",
       "Creating guidelines (for requirements, design and coding) is one of the lecture's QA task examples, so it IS an SQA task."
      ],
      [
       "Creating checklists",
       "Using checklists for each stage is one of the lecture's QA task examples, so it IS an SQA task."
      ],
      [
       "Choosing the implementation approach for a given test",
       "Correct. Choosing the test implementation approach is task 1 of software TESTING, not one of the QA task examples (processes, guidelines, checklists, metrics) (L6, Tasks of testing)."
      ]
     ],
     "a": 3,
     "src": "Summary MCQ"
    },
    {
     "q": "SQC is described as:",
     "o": [
      [
       "Process-focused and preventive",
       "Process-focused and preventive (proactive) describes SQA; SQC is product-focused and detection-oriented."
      ],
      [
       "Product-focused and detection-oriented (reactive)",
       "Correct. SQC focuses on the product and is reactive: it detects defects, evaluating product quality and screening out non-compliant items, while SQA prevents them (L6, SQA vs SQC)."
      ],
      [
       "Only about standards",
       "Establishing standards and checking they are applied correctly is the goal of SQA; SQC evaluates the product itself."
      ],
      [
       "The same as SQA",
       "The lecture contrasts them: SQA = process, prevention, proactive; SQC = product, detection, reactive."
      ]
     ],
     "a": 1
    },
    {
     "q": "\"Effort required to locate and fix errors\" defines:",
     "o": [
      [
       "Flexibility",
       "Flexibility is the effort to change the program."
      ],
      [
       "Maintainability",
       "Correct. In the lecture's 8 quality factors, maintainability is the effort required to locate and fix errors (L6, Software quality factors)."
      ],
      [
       "Reliability",
       "Reliability is performing the intended function accurately."
      ],
      [
       "Portability",
       "Portability is transferring to another system."
      ]
     ],
     "a": 1
    },
    {
     "q": "\"Number of detected bugs\" is an example of:",
     "o": [
      [
       "A metric",
       "Metrics are rules for measuring attributes like size and complexity."
      ],
      [
       "An indicator",
       "Correct. Indicators reflect process outcomes."
      ],
      [
       "A standard",
       "A standard is a mandatory rule to follow; the number of detected bugs is a value that reflects a process outcome, i.e. an indicator."
      ],
      [
       "A KPA",
       "KPAs (key process areas) are CMM's groups of activities for each maturity level (L7), not measures such as a bug count."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which ITSM category covers long-term planning, control and management of IT services?",
     "o": [
      [
       "IT Service Support",
       "Support is the efficient delivery of operational services."
      ],
      [
       "IT Service Delivery",
       "Correct. ITSM has two categories: IT Service Support (efficient delivery of operational services) and IT Service Delivery (long-term planning, control and management) (L6, Quality management in IT)."
      ],
      [
       "Quality Control",
       "Quality control is product inspection (SQC), not one of the two ITSM categories, which are IT Service Support and IT Service Delivery."
      ],
      [
       "Configuration testing",
       "Configuration testing checks hardware setups for web sites (L5); it is not an ITSM category."
      ]
     ],
     "a": 1
    },
    {
     "q": "In which organization structure may an inexperienced development manager ignore bug reports to push the team to deliver?",
     "o": [
      [
       "Small team structure",
       "Correct. Testers report to the development manager."
      ],
      [
       "Independent test team",
       "Its con is that the project manager has the final decision."
      ],
      [
       "Test group reporting to executive management",
       "Reporting to executive management makes the quality team independent and sends its reports straight to senior management, so bug reports are not buried."
      ],
      [
       "None",
       "One structure does have this con: in the small team, testers report to the development manager, who may ignore bug reports."
      ]
     ],
     "a": 0
    },
    {
     "q": "\"Quality Assurance is the same as Quality Control.\"",
     "o": [
      [
       "True",
       "QA is process and prevention; QC is product and detection."
      ],
      [
       "False",
       "Correct. QA is process-focused and preventive (proactive); QC is product-focused and detection-oriented (reactive), so they are not the same (L6, SQA vs SQC)."
      ]
     ],
     "a": 1,
     "src": "Summary T/F"
    },
    {
     "q": "Which indicator measures the total number of defects NOT resolved over a period of time?",
     "o": [
      [
       "Defect removal rate",
       "The defect removal rate counts defects detected AND resolved over a period; unresolved defects are the defect age profile."
      ],
      [
       "Defect age profile",
       "Correct. The defect age profile measures defects NOT resolved over a period of time; the removal rate counts those that were resolved (L6, Quality indicators)."
      ],
      [
       "Defect density",
       "Defect density identifies the defect-prone parts of the system; it does not track how many remain unresolved over time."
      ],
      [
       "Stability",
       "That judges readiness to move to the next phase."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 7,
   "title": "Maturity Model (CMM) and Quality Standards (ISO 9000, SPICE)",
   "notes": [
    {
     "h": "Introduction",
     "pts": [
      "Unit objectives:<br>• explain CMM<br>• describe the elements of ISO 9000<br>• state the software engineering standards.",
      "Organizations seek sustainable excellence in their IT operations, <b>requiring a flexible framework to meet evolving business needs</b>. However, challenges like poor IT application design, high costs and delayed projects obstruct progress. Quality assurance, through <b>maturity models</b> and systematic procedures, helps define organizational structures and improve performance.",
      "• <b>CMM</b> helps manage complex IT systems efficiently.<br>• A <b>QMS</b> (quality management system) gives a structured way to improve process capability, manage risk and ensure customer satisfaction.<br>• <b>ISO 9000</b> promotes continuous improvement, product reliability and international recognition."
     ],
     "fig": [
      "qa-qm-intro"
     ],
     "figAt": {
      "qa-qm-intro": 2
     },
     "figH": {
      "qa-qm-intro": "From IT challenges to maturity models and quality standards"
     }
    },
    {
     "h": "Capability Maturity Model (CMM)",
     "pts": [
      "A <b>standard framework for assessing and improving the maturity</b> of a software company's development process.",
      "Developed by the <b>Software Engineering Institute (SEI)</b> and <b>Carnegie Mellon University</b> under the <b>U.S. Department of Defense</b>, CMM provides <b>structured guidance for enhancing software quality</b>.",
      "A <b>five-level incremental</b> approach: organizations progress gradually in process maturity <b>without skipping levels</b>. This structured growth helps companies <b>adapt to changes efficiently</b>.",
      "Designed mainly for software development organizations, but also applies to software/system engineering, project management, IT, risk management and personnel management.",
      "A <b>maturity model</b> provides structured levels showing how well <b>processes and behaviors</b> achieve desired outcomes. It can be used for <b>both evaluation and improvement</b>."
     ],
     "fig": [
      "qa-cmm-climb",
      "qa-cmm-glance"
     ],
     "figAt": {
      "qa-cmm-climb": 2,
      "qa-cmm-glance": 4
     },
     "figH": {
      "qa-cmm-climb": "Try it: climb the CMM levels without skipping",
      "qa-cmm-glance": "CMM: who made it, what it is, what it is for, where it applies"
     }
    },
    {
     "h": "CMM structure: 6 components",
     "pts": [
      "<b>1. Maturity levels</b>: define an organization's process capability. The CMM model consists of <b>five levels</b>:<br>• the initial level (Level 1) is characterized by ad-hoc processes with minimal structure;<br>• the top level (Level 5) represents an ideal state where processes are systematically managed, optimized and continuously improved.<br>This structured progression helps organizations <b>enhance their process maturity over time</b>.",
      "<b>2. Process capability</b>: the organization's ability to meet quality expectations through its current processes; it helps <b>predict</b> the outcomes of future software projects, <b>ensuring consistency and reliability</b>.",
      "<b>3. Key Process Areas (KPA)</b>: groups of related activities that achieve goals when performed together; they define capability at each level. Example: software project delivery planning.",
      "<b>4. Goals</b>: evaluate essential practices within a process area to determine if an <b>organization or project</b> has successfully implemented it, <b>highlighting its importance and purpose</b>.",
      "<b>5. Common features</b>: characteristics showing whether a KPA's implementation is successful and sustainable.",
      "<b>6. Key practices</b>: define the necessary actions and infrastructure to support a KPA, <b>ensuring effective application</b>. Example: a software delivery schedule follows a documented procedure."
     ],
     "fig": [
      "qa-cmm-structure"
     ],
     "figAt": {
      "qa-cmm-structure": 5
     },
     "figH": {
      "qa-cmm-structure": "How the 6 CMM components fit together"
     }
    },
    {
     "h": "Five levels of CMM",
     "table": [
      [
       "Level",
       "Name (figure label)",
       "Description",
       "Improvements implemented (Table 1)"
      ],
      [
       "1",
       "Initial (inconsistent management)",
       "Unstructured, reactive, inconsistent, ad-hoc; struggle to meet goals",
       "No required processes"
      ],
      [
       "2",
       "Repeatable (project management)",
       "Basic project management gives repeatable success: planning, requirement control, product modifications; better cost and schedule",
       "Plan and track projects; manage suppliers; manage product configurations; measure projects; assure policy compliance"
      ],
      [
       "3",
       "Defined (process management)",
       "Standardized processes across the organization; teams tailor them",
       "Enhancement infrastructure; identify required processes; organize/manage processes; collect process data; organization-wide training; manage with non-software groups"
      ],
      [
       "4",
       "Quantitatively Managed (capability management); the slide's figure labels it \"Level 4: Managed (Capability Management)\"",
       "Processes controlled with statistical and quantitative techniques; predict performance; minimize variation",
       "Supervise processes quantitatively; create capability baselines"
      ],
      [
       "5",
       "Optimizing (change management)",
       "Continuous process improvement through incremental and innovative advances using quantitative goals",
       "Develop change infrastructure; assess and organize improvements; remove causes of defects"
      ]
     ],
     "pts": [
      "<b>Level 1 (Initial)</b>: processes are unstructured, reactive and inconsistent, <b>leading to unstable project management</b>. Organizations at this level struggle to meet goals reliably.",
      "<b>Level 2 (Repeatable)</b>: basic project management practices are implemented, allowing for repeatable success. Organizations establish <b>project planning, requirement control and product modifications</b>, ensuring better cost and schedule management.",
      "<b>Level 3 (Defined)</b>: standardized processes are <b>developed and refined over time</b>. <b>Management ensures process consistency across the organization</b>, and project teams tailor processes based on these standards.",
      "<b>Level 4 (Quantitatively Managed)</b>: processes are controlled through statistical and quantitative techniques, allowing organizations to <b>predict and manage project performance accurately</b>. This ensures <b>stable software quality and maintenance</b> while minimizing variations.",
      "<b>Level 5 (Optimizing)</b>: focuses on <b>continuous process improvement</b> through incremental and innovative advancements. Organizations at this level <b>systematically refine their processes</b>, using <b>quantitative goals</b> to drive enhancements and <b>achieve long-term business objectives</b>.",
      "Figure (CMM levels): five ellipses stacked from bottom to top, joined by upward arrows:<br><b>Level 1: Initial (Inconsistent Management)</b><br>↑ arrow \"Basic Management Control\" (Level 1→2)<br><b>Level 2: Repeatable (Project Management)</b><br>↑ arrow \"Process Definition\" (Level 2→3)<br><b>Level 3: Defined (Process Management)</b><br>↑ arrow \"Process Measurement\" (Level 3→4)<br><b>Level 4: Managed (Capability Management)</b><br>↑ arrow \"Process Control\" (Level 4→5)<br><b>Level 5: Optimizing (Change Management)</b>.<br>The figure labels Level 4 just \"Managed\"; the slide text and Table 1 call it \"Quantitatively Managed\".",
      "<b>Table 1: Capability Maturity Model Process Areas</b> (Maturity Level: Improvements Implemented):<br><b>5. Optimizing</b>: develop change infrastructure; assess and organize improvements; remove causes of defects.<br><b>4. Quantitatively Managed</b>: supervise processes quantitatively; create capability baselines.<br><b>3. Defined</b>: create enhancement infrastructure; identify required software processes; organize and manage processes; collect process-level data; provide organization-wide training; manage with non-software groups.<br><b>2. Repeatable</b>: plan and track projects; manage suppliers; manage product configurations; measure projects; assist and assure policy compliance.<br><b>1. Initial</b>: no required processes."
     ],
     "fig": [
      "qa-cmm-levels",
      "qa-cmm-assess"
     ],
     "figAt": {
      "qa-cmm-levels": 5,
      "qa-cmm-assess": 6
     },
     "figH": {
      "qa-cmm-assess": "Try it: find an organization's maturity level from Table 1",
      "qa-cmm-levels": "The five levels of CMM, from Initial up to Optimizing"
     }
    },
    {
     "h": "Key Process Areas (KPA) and benefits of CMM",
     "pts": [
      "<b>Within each of the maturity levels are Key Process Areas (KPA)</b> which explain about that level, and each KPA has <b>5 aspects</b>:<br>(1) <b>Goals</b>: each KPA sets several goals, which include the different objectives that help the organization climb to the next CMM level<br>(2) <b>Commitment</b>: various requirements that must be met to achieve the specified goals<br>(3) <b>Ability</b>: the activities carried out to enable the organization to meet the commitments<br>(4) <b>Measurement</b>: <b>the activities performed should be monitored</b>, and hence there are methods that have to be followed to implement the same<br>(5) <b>Verification</b>: various methods that need to be followed that define the verification.",
      "<b>Benefits of CMM</b>:<br>(1) simple and easy to analyze<br>(2) many executives already know it<br>(3) used to explain major IT issues to senior executives<br>(4) helps get project funding (e.g. enterprise data asset management, metadata repository)<br>(5) large companies and governments use it to compare themselves with others."
     ],
     "fig": [
      "qa-kpa-aspects",
      "qa-cmm-benefits"
     ],
     "figAt": {
      "qa-kpa-aspects": 0,
      "qa-cmm-benefits": 1
     },
     "figH": {
      "qa-kpa-aspects": "The 5 aspects of a Key Process Area",
      "qa-cmm-benefits": "The 5 benefits of CMM and who they help"
     }
    },
    {
     "h": "ISO 9000",
     "pts": [
      "A set of internationally recognized standards published by the <b>International Organization for Standardization (ISO)</b>, defining universal best practices so organizations meet quality requirements and client expectations.",
      "<b>Highly generic</b>: applies to <b>any organization</b> providing products or services.",
      "\"ISO\" comes from the Greek word <b>isos = \"equal\"</b>, reflecting a global standard for quality assurance.",
      "ISO 9000 consists of <b>20 key elements</b> that outline the necessary measures for organizations to comply with its quality assurance guidelines. Each element must be <b>clearly and thoroughly documented</b> to demonstrate adherence to ISO 9000 standards."
     ],
     "fig": [
      "qa-iso-overview"
     ],
     "figAt": {
      "qa-iso-overview": 3
     },
     "figH": {
      "qa-iso-overview": "ISO 9000 at a glance: generic, global, 20 documented elements"
     }
    },
    {
     "h": "20 elements of ISO 9000",
     "table": [
      [
       "#",
       "Element",
       "#",
       "Element"
      ],
      [
       "1",
       "Management responsibility (quality policy, resources)",
       "11",
       "Inspection/measuring equipment (calibrate)"
      ],
      [
       "2",
       "Quality systems (documented quality manual)",
       "12",
       "Inspection & test status"
      ],
      [
       "3",
       "Contract review (customer needs)",
       "13",
       "Control of non-conforming product (rejected items)"
      ],
      [
       "4",
       "Design control",
       "14",
       "Corrective & preventive action (root causes)"
      ],
      [
       "5",
       "Documentation & data control",
       "15",
       "Handling/storage/packaging/delivery"
      ],
      [
       "6",
       "Purchasing (supplier requirements)",
       "16",
       "Quality records (audit trails)"
      ],
      [
       "7",
       "Customer-supplied product control",
       "17",
       "Internal quality audits"
      ],
      [
       "8",
       "Product identification & traceability",
       "18",
       "Training (records, qualifications)"
      ],
      [
       "9",
       "Process control (work instructions, plans)",
       "19",
       "Servicing (after delivery)"
      ],
      [
       "10",
       "Inspection & testing (receiving, in-process, final)",
       "20",
       "Statistical techniques (control charts)"
      ]
     ],
     "pts": [
      "<b>Elements 1 to 10</b>:<br>(1) <b>Management Responsibility</b>: management must set the quality policy and provide resources.<br>(2) <b>Quality Systems</b>: maintain a documented quality manual and procedures.<br>(3) <b>Contract Review</b>: clearly state and verify customer needs.<br>(4) <b>Design Control</b>: document and control design and engineering changes.<br>(5) <b>Documentation &amp; Data Control</b>: strict control of document creation and modification.<br>(6) <b>Purchasing</b>: define supplier requirements and compliance processes.<br>(7) <b>Customer Supplied Product Control</b>: handle and protect customer-provided materials.<br>(8) <b>Product Identification &amp; Traceability</b>: track products from start to finish.<br>(9) <b>Process Control</b>: use work instructions, quality plans and standards.<br>(10) <b>Inspection &amp; Testing</b>: perform receiving, in-process and final inspections.",
      "<b>Elements 11 to 20</b>:<br>(11) <b>Inspection/Measuring Equipment</b>: calibrate instruments regularly.<br>(12) <b>Inspection &amp; Test Status</b>: clearly identify inspected products.<br>(13) <b>Control of Non-Conforming Product</b>: separate and manage rejected items.<br>(14) <b>Corrective &amp; Preventive Action</b>: identify root causes and prevent future defects.<br>(15) <b>Handling/Storage/Packaging/Delivery</b>: protect products throughout production and shipping.<br>(16) <b>Quality Records</b>: maintain records for audit trails.<br>(17) <b>Internal Quality Audits</b>: conduct periodic audits and share results.<br>(18) <b>Training</b>: maintain training records and qualifications of all employees.<br>(19) <b>Servicing</b>: ensure after-delivery support meets requirements (if applicable).<br>(20) <b>Statistical Techniques</b>: use data, control charts and analysis for quality improvement."
     ],
     "fig": [
      "qa-iso-elements"
     ],
     "figAt": {
      "qa-iso-elements": 1
     },
     "figH": {
      "qa-iso-elements": "Tour the 20 elements, then quiz yourself"
     }
    },
    {
     "h": "ISO 8 principles",
     "pts": [
      "ISO is built on <b>8 key principles</b> that guide organizations toward high-quality performance:<br>• <b>Customer Focus</b>: understand and exceed customer needs to gain loyalty.<br>• <b>Leadership</b>: leaders create an environment where people are fully involved.<br>• <b>Involvement of People</b>: employees at all levels contribute to the organization's success.<br>• <b>Process Approach</b>: manage activities as processes for consistent results.<br>• <b>System Approach to Management</b>: align interconnected processes as one system.<br>• <b>Continuous Improvement</b>: ongoing improvement is a permanent objective.<br>• <b>Factual Decision Making</b>: base decisions on reliable data and analysis.<br>• <b>Mutually Beneficial Supplier Relationships</b>: build strong, value-creating relationships with suppliers."
     ],
     "fig": [
      "qa-iso-principles"
     ],
     "figAt": {
      "qa-iso-principles": 0
     },
     "figH": {
      "qa-iso-principles": "Tour the 8 principles, then quiz yourself"
     }
    },
    {
     "h": "CMMI vs ISO 9001",
     "pts": [
      "<b>The four differences to remember</b>: a <b>level 1–5</b> vs <b>pass/fail</b>; <b>detailed practices</b> vs <b>what, not how</b>; <b>software and IT</b> vs <b>any industry</b>; <b>re-appraisal</b> vs <b>annual surveillance audits</b>. Both last <b>3 years</b>.",
      "‡ PDCA = Plan, Do, Check, Act. CMMI is the successor of the CMM."
     ],
     "table": [
      [
       "Feature / aspect",
       "CMMI (Capability Maturity Model Integration)",
       "ISO 9001 (Quality Management System)"
      ],
      [
       "Primary focus",
       "Process improvement and organizational maturity, primarily in software engineering and IT",
       "Establishing a Quality Management System (QMS) to meet customer and regulatory needs"
      ],
      [
       "Origin / developer",
       "Software Engineering Institute (SEI) at Carnegie Mellon University",
       "International Organization for Standardization (ISO)"
      ],
      [
       "Structure / approach",
       "Staged or continuous: 5 maturity levels (Initial to Optimizing)",
       "Process-based (PDCA cycle) with strong emphasis on risk-based thinking"
      ],
      [
       "Implementation scope",
       "Deep, detailed practices for engineering, project management and optimization",
       "High-level, flexible framework: outlines <b>what</b> needs to be done, leaving <b>how</b> to the firm"
      ],
      [
       "Evaluation method",
       "Appraisal by a Lead Appraiser, yielding a <b>maturity level (1–5)</b>",
       "Audit by an accredited certification body: <b>pass/fail</b>"
      ],
      [
       "Certification validity",
       "3 years; requires re-appraisal to maintain the rating",
       "3 years; subject to mandatory annual surveillance audits"
      ],
      [
       "Target industry",
       "Software development, IT services, defense, aerospace, systems engineering",
       "Universal: manufacturing, healthcare, services, IT, construction, etc."
      ],
      [
       "Cost and complexity",
       "High cost, resource-intensive, longer timeline for higher levels (3–5)",
       "Moderate cost and faster to implement than high-level CMMI appraisals"
      ]
     ]
    },
    {
     "h": "Software engineering standards and SPICE",
     "pts": [
      "• Software engineering standards ensure proper development, testing and maintenance of software <b>by following specific guidelines</b>.<br>• <b>Various organizations, including international and national bodies, establish and enforce Software Quality Assurance (SQA) standards.</b><br>• Organizations are increasingly shifting from <b>local to international</b> standards.<br>• The <b>IEEE and IEEE Computer Society</b> are at the forefront of this movement; since <b>1976</b> IEEE has contributed significantly to standardization, leading to the <b>IEEE Software Engineering Standard Collection</b>, which <b>serves as a foundation for many international project process standards</b>.",
      "<b>SPICE</b> = <b>Software Process Improvement for Capability Determination</b>; the SPICE project and <b>ISO/IEC 15504</b> are joint initiatives by ISO and IEC to establish a standard software process assessment methodology. Introduced in <b>1993</b>, SPICE aims to <b>improve international software process standards</b>.",
      "<b>3 objectives of SPICE</b>:<br>(1) establish a standard framework for software process assessment<br>(2) conduct organizational assessments for emerging standards<br>(3) facilitate global adoption of software process assessment in industry."
     ],
     "fig": [
      "qa-std-timeline",
      "qa-spice"
     ],
     "figAt": {
      "qa-std-timeline": 1,
      "qa-spice": 2
     },
     "figH": {
      "qa-std-timeline": "Software engineering standards: from local to international, 1976 to 1993",
      "qa-spice": "SPICE: the acronym and its 3 objectives"
     }
    }
   ],
   "cards": [
    [
     "CMM",
     "Capability Maturity Model: a standard framework for assessing and improving the maturity of a software company's development process."
    ],
    [
     "Who developed CMM?",
     "SEI and Carnegie Mellon University, under the U.S. Department of Defense."
    ],
    [
     "Number of CMM maturity levels",
     "Five, and levels cannot be skipped."
    ],
    [
     "CMM levels in order",
     "Initial, Repeatable, Defined, Quantitatively Managed, Optimizing."
    ],
    [
     "CMM Level 1",
     "Initial: ad-hoc, unstructured, reactive. No required processes."
    ],
    [
     "CMM Level 4",
     "Quantitatively managed: processes controlled with statistical/quantitative techniques; capability baselines."
    ],
    [
     "CMM Level 5",
     "Optimizing: continuous process improvement; remove causes of defects."
    ],
    [
     "KPA",
     "Key Process Area: related activities that achieve goals together (e.g. delivery planning)."
    ],
    [
     "5 aspects of a KPA",
     "Goals, commitment, ability, measurement, verification."
    ],
    [
     "ISO name origin",
     "Greek \"isos\" = equal."
    ],
    [
     "Number of ISO 9000 elements",
     "20."
    ],
    [
     "ISO element for rejected materials",
     "Control of non-conforming product (element 13)."
    ],
    [
     "ISO element related to testing",
     "Inspection and testing (element 10)."
    ],
    [
     "SPICE",
     "Software Process Improvement for Capability Determination (ISO/IEC 15504), introduced in 1993."
    ],
    [
     "IEEE standardization since",
     "1976 (IEEE Software Engineering Standard Collection)."
    ],
    [
     "CMMI vs ISO 9001: evaluation",
     "CMMI: appraisal giving a <b>maturity level 1–5</b>. ISO 9001: audit with a <b>pass/fail</b> result."
    ],
    [
     "CMMI vs ISO 9001: validity",
     "Both <b>3 years</b>. CMMI needs a re-appraisal; ISO 9001 has annual surveillance audits."
    ],
    [
     "ISO 9001 approach",
     "Process-based (<b>PDCA cycle</b>) with risk-based thinking."
    ]
   ],
   "qa": [
    [
     "Briefly discuss the levels of CMM.",
     "Level 1 Initial: processes are unstructured, reactive and inconsistent, leading to unstable project management; goals are met unreliably. Level 2 Repeatable: basic project management practices give repeatable success; organizations establish project planning, requirement control and product modifications, ensuring better cost and schedule management. Level 3 Defined: standardized processes are developed and refined over time; management ensures consistency across the organization and teams tailor them. Level 4 Quantitatively Managed: statistical and quantitative control; project performance predicted and managed accurately, stable quality and minimal variation. Level 5 Optimizing: continuous incremental and innovative improvement with quantitative goals to achieve long-term business objectives."
    ],
    [
     "List the 20 elements of the ISO 9000 standard.",
     "Management responsibility, quality systems, contract review, design control, documentation and data control, purchasing, customer-supplied product control, product identification and traceability, process control, inspection and testing, inspection/measuring equipment, inspection and test status, control of non-conforming product, corrective and preventive action, handling/storage/packaging/delivery, quality records, internal quality audits, training, servicing, statistical techniques."
    ],
    [
     "What are the 8 quality management principles of ISO?",
     "Customer focus, leadership, involvement of people, process approach, system approach to management, continuous improvement, factual decision making, mutually beneficial supplier relationships."
    ],
    [
     "State the three objectives of SPICE.",
     "Establish a standard framework for software process assessment; conduct organizational assessments for emerging standards; facilitate global adoption of software process assessment in industry."
    ],
    [
     "What are the benefits of CMM?",
     "Simple and easy to analyze; familiar to executives; explains IT issues to senior executives; helps get funding for key initiatives; used by large companies and governments to benchmark themselves."
    ],
    [
     "Compare CMMI and ISO 9001.",
     "• <b>Focus</b>: process improvement and maturity in software/IT; a QMS that meets customer and regulatory needs.<br>• <b>Developer</b>: SEI, Carnegie Mellon; ISO.<br>• <b>Structure</b>: 5 maturity levels, staged or continuous; process-based PDCA cycle with risk-based thinking.<br>• <b>Scope</b>: deep, detailed practices; a flexible framework saying what, not how.<br>• <b>Evaluation</b>: appraisal → level 1–5; audit → pass/fail.<br>• <b>Validity</b>: both 3 years; re-appraisal; annual surveillance audits.<br>• <b>Industry</b>: software, defense, aerospace; universal.<br>• <b>Cost</b>: high; moderate and faster."
    ]
   ],
   "quiz": [
    {
     "q": "............ is the widely used and preferred software method of evaluation.",
     "o": [
      [
       "CMM",
       "Correct. The summary wording: \"CMM is the widely used and preferred software method of evaluation.\""
      ],
      [
       "ISO 9000",
       "A generic quality standard, not the preferred evaluation method."
      ],
      [
       "6 Sigma",
       "Six Sigma is a statistical, data-driven methodology for reducing defects and variation (DMAIC, L8), not the preferred software evaluation method."
      ],
      [
       "SPICE",
       "A process-assessment initiative, but not the answer here."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "............ are maturity levels in the CMM.",
     "o": [
      [
       "3",
       "Three levels is too few; CMM has five: Initial, Repeatable, Defined, Quantitatively Managed and Optimizing (L7)."
      ],
      [
       "5",
       "Correct. Initial, Repeatable, Defined, Quantitatively Managed, Optimizing."
      ],
      [
       "4",
       "Four levels misses one; CMM is a five-level incremental model, ending with Level 5 Optimizing (L7)."
      ],
      [
       "6",
       "There is no sixth level; CMM stops at Level 5 Optimizing. 6 is the number of CMM structure components, not levels."
      ]
     ],
     "a": 1,
     "src": "Exam 2025/26"
    },
    {
     "q": "There are 20 crucial elements in the ............ standard.",
     "o": [
      [
       "CMM",
       "CMM is built from 5 maturity levels and 6 structure components, not 20 elements; the 20 elements belong to ISO 9000."
      ],
      [
       "6 Sigma",
       "Six Sigma is organized around the DMAIC phases, not 20 elements; the 20 key elements belong to ISO 9000."
      ],
      [
       "ISO 9000",
       "Correct. ISO 9000 has 20 key elements (management responsibility … statistical techniques), each clearly and thoroughly documented to show compliance (L7, ISO 9000)."
      ],
      [
       "SPICE",
       "SPICE (ISO/IEC 15504) is defined by 3 objectives for software process assessment, not 20 elements."
      ]
     ],
     "a": 2,
     "src": "Exam 2025/26"
    },
    {
     "q": "SPICE stands for:",
     "o": [
      [
       "Software Process Improvement for Capability Determination",
       "Correct. SPICE = Software Process Improvement for Capability Determination, the joint ISO/IEC initiative (ISO/IEC 15504) for software process assessment (L7)."
      ],
      [
       "Capability Evaluation",
       "\"Capability Evaluation\" drops most of the name, and the lecture says Determination; SPICE = Software Process Improvement for Capability Determination."
      ],
      [
       "Software Procedure Improvement",
       "SPICE says Process, not Procedure, and this drops \"for Capability Determination\"; the full name is Software Process Improvement for Capability Determination."
      ],
      [
       "Software Procedure Improvement for Determination",
       "It says Procedure instead of Process and drops \"Capability\"; SPICE = Software Process Improvement for Capability Determination."
      ]
     ],
     "a": 0,
     "src": "Summary MCQ"
    },
    {
     "q": "When was the SPICE project introduced?",
     "o": [
      [
       "1985",
       "1985 is too early; the lecture dates the SPICE initiative (ISO/IEC 15504) to 1993."
      ],
      [
       "1995",
       "1995 is two years late; the lecture says SPICE was introduced in 1993."
      ],
      [
       "2005",
       "2005 is far too late; the lecture says SPICE was introduced in 1993."
      ],
      [
       "1993",
       "Correct. The lecture says the SPICE project, a joint ISO and IEC initiative with ISO/IEC 15504 for software process assessment, was introduced in 1993 (L7)."
      ]
     ],
     "a": 3,
     "src": "Summary MCQ"
    },
    {
     "q": "ISO stands for:",
     "o": [
      [
       "International Organization for Standardization",
       "Correct. The name comes from Greek \"isos\" = equal."
      ],
      [
       "International Software Organization",
       "ISO is not limited to software: it is the International Organization for Standardization, and ISO 9000 applies to any organization."
      ],
      [
       "Indian Software Operations",
       "ISO is an international body, not Indian; it is the International Organization for Standardization (from Greek isos = equal)."
      ],
      [
       "Indian Standard Operations",
       "ISO is not Indian; it stands for the International Organization for Standardization, whose ISO 9000 standards are recognized worldwide."
      ]
     ],
     "a": 0,
     "src": "Summary MCQ"
    },
    {
     "q": "At which CMM level are processes controlled through statistical and quantitative techniques?",
     "o": [
      [
       "Level 2 Repeatable",
       "Level 2 Repeatable adds basic project management (planning, tracking, requirement control), not statistical control of processes."
      ],
      [
       "Level 3 Defined",
       "Level 3 Defined standardizes processes across the organization; statistical and quantitative control comes at Level 4."
      ],
      [
       "Level 4 Quantitatively Managed",
       "Correct. At Level 4 Quantitatively Managed, processes are controlled with statistical and quantitative techniques to predict performance and minimize variation (L7, Five levels)."
      ],
      [
       "Level 5 Optimizing",
       "Continuous improvement (uses quantitative goals, but control by statistics is level 4)."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which is NOT one of the five aspects of a Key Process Area?",
     "o": [
      [
       "Commitment",
       "Commitment (requirements to meet the goals) IS one of the five KPA aspects: goals, commitment, ability, measurement, verification."
      ],
      [
       "Ability",
       "Ability (activities that enable meeting the commitments) IS one of the five KPA aspects."
      ],
      [
       "Marketing",
       "Correct. The aspects are goals, commitment, ability, measurement, verification."
      ],
      [
       "Verification",
       "Verification (methods defining verification) IS the fifth KPA aspect, after goals, commitment, ability and measurement."
      ]
     ],
     "a": 2
    },
    {
     "q": "\"A maturity model can be utilized as a model for evaluation.\"",
     "o": [
      [
       "True",
       "Correct. It can be used for both evaluation and improvement."
      ],
      [
       "False",
       "The lecture says a maturity model can be used for both evaluation and improvement, so the statement is true."
      ]
     ],
     "a": 0,
     "src": "Summary T/F"
    },
    {
     "q": "If you must develop procedures for rejected materials, which ISO 9000 element is it?",
     "o": [
      [
       "Purchasing",
       "Purchasing (element 6) sets requirements for suppliers; procedures for rejected materials are element 13, control of non-conforming product."
      ],
      [
       "Control of non-conforming product",
       "Correct. Element 13 of ISO 9000, control of non-conforming product, requires procedures to identify, separate and manage rejected items (L7, 20 elements)."
      ],
      [
       "Servicing",
       "Servicing (element 19) covers support after delivery, not handling rejected materials."
      ],
      [
       "Training",
       "Training (element 18) keeps records of employee qualifications; rejected materials fall under control of non-conforming product."
      ]
     ],
     "a": 1
    },
    {
     "q": "CMM was developed by:",
     "o": [
      [
       "ISO and IEC",
       "ISO and IEC jointly produced SPICE / ISO/IEC 15504; CMM came from SEI and Carnegie Mellon under the U.S. DoD."
      ],
      [
       "SEI and Carnegie Mellon University (U.S. DoD)",
       "Correct. CMM was developed by the Software Engineering Institute (SEI) and Carnegie Mellon University under the U.S. Department of Defense (L7, CMM)."
      ],
      [
       "IEEE in 1976",
       "IEEE made the Software Engineering Standard Collection."
      ],
      [
       "Motorola",
       "The lecture does not name Motorola as CMM's developer; it credits SEI and Carnegie Mellon University under the U.S. DoD."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 8,
   "title": "Six Sigma",
   "notes": [
    {
     "h": "Introduction and definitions",
     "pts": [
      "Six Sigma is one of the most famous management concepts in <b>total quality management</b>. It emerged in the <b>late 1970s and early 1980s</b> and became popular as major global companies adopted it.",
      "Six Sigma leads companies to avoid the highest possible percentage of errors <b>in all their activities</b> and to reduce quality defects as much as possible. Quality control programs have been designed to focus on correcting <b>design, industrial and commercial</b> defects.",
      "<b>Standard deviation (σ)</b> is <b>a statistical method and an indicator</b> used to describe deviation, variance, dispersion or asymmetry in a certain process with respect to the desired objectives. σ = square root of variance.",
      "6 Sigma is a <b>systematic method</b> for using the collection of critically important information and statistical analysis to identify sources of errors and ways to eliminate them. 6 Sigma focuses on performance measurements combined with statistical analysis of errors <b>present in quality programs</b>.",
      "It is a <b>statistical management system</b> focusing on customer satisfaction, reducing waste, improving quality, and improving financial and time performance.",
      "It reduces process variation until the result is <b>3.4 defects per million</b> samples (opportunities) or less. The aim is <b>zero defects</b> (\"zero default\" on the slide), offering customers a zero-defect product."
     ]
    },
    {
     "h": "Normal distribution (figure)",
     "table": [
      [
       "Range",
       "Inside the limits",
       "Out of spec (ppm)"
      ],
      [
       "±1σ",
       "68.27%",
       "317,300"
      ],
      [
       "±2σ",
       "95.45%",
       "45,500"
      ],
      [
       "±3σ",
       "99.73%",
       "2,700"
      ],
      [
       "±4σ",
       "99.9937%",
       "63"
      ],
      [
       "±5σ",
       "99.999943%",
       "0.57"
      ],
      [
       "±6σ",
       "99.9999998%",
       "0.002"
      ]
     ],
     "pts": [
      "Figure (<b>Normal Distribution - Gaussian Curve</b>): a bell-shaped curve centred on 0 (a vertical centre line), with the horizontal axis marked from -6σ to +6σ; one σ is marked as the distance from the centre line to +1σ, with the label <b>Sigma = σ = Deviation (Square root of variance)</b>. Below the curve, arrows show the share of values between ±1σ, ±2σ … ±6σ and the result in ppm out of spec (table below)."
     ],
     "fig": "qa-sigma-curve",
     "figAt": {
      "qa-sigma-curve": 0
     },
     "figH": {
      "qa-sigma-curve": "Try it: the normal curve from ±1σ to ±6σ, and how many defects per million each allows"
     }
    },
    {
     "h": "3.4 vs 0.002 ppm",
     "pts": [
      "The figure shows the centred curve: ±6σ leaves only 0.002 ppm outside. The famous <b>3.4 defects per million</b> comes from allowing the process mean to <b>drift by 1.5σ</b> in the long term (6 − 1.5 = 4.5σ on one side). This last point is general Six Sigma background, not on the slide.",
      "<b>Background formula</b> (not on the slides, useful if asked): DPMO = defects ÷ (units × opportunities per unit) × 1,000,000. Example: 25 defects in 500 units with 10 opportunities → 25 ÷ 5,000 × 10⁶ = <b>5,000 DPMO</b> (yield 99.5%, about 4.1σ with the 1.5σ shift). At 6σ, DPMO = 3.4."
     ]
    },
    {
     "h": "DMAIC methodology",
     "pts": [
      "<b>6 Sigma Objective</b>: the 6 Sigma methodology is <b>DMAIC</b>: Define, Measure, Analyze, Improve, Control.",
      "<b>D – Define</b>: identify what needs to be <b>improved and developed in the organization's work and activities</b> through the precise identification of the problems <b>that obstacle this improvement</b>. The problem statement should generally include the <b>level</b> of the problem, its <b>location</b> and its <b>financial impact</b>. Also, <b>form a team</b> to solve the problem.",
      "<b>M – Measure</b>: it mainly focuses on planning and implementing performance measurement against the requirements and expectations of customers, based on a set of criteria for measuring defects through the use of statistical control with <b>various scientific and statistical tools (6 σ)</b>.",
      "<b>A – Analyze</b>: analyze the collected data with the aim of identifying and determining the <b>root causes</b> of all problems <b>and obstacles to improvement</b>, by analyzing the chain of failure causes, then ranking them according to their impact, categorizing them, and then controlling and managing them.",
      "<b>I – Improve</b>: changes in processes occur to ensure the elimination of product defects, excessive costs, waste, etc., <b>confirming the precise identification of customer needs and expectations</b>. Studying the causes of failure, finding solutions for them, <b>testing these solutions on a sample</b> of products, <b>determining the results</b>, and making the necessary corrections.",
      "<b>C – Control</b>: focus on monitoring all of these processes and do not stop, <b>as there are always areas in need of improvement</b>. The following should be taken into consideration:<br>• continuously measuring performance standards<br>• conducting measurement processes<br>• correcting any deviations, if found, at the specified time."
     ],
     "fig": "qa-dmaic",
     "figH": {
      "qa-dmaic": "DMAIC step by step: Define, Measure, Analyze, Improve, Control"
     }
    },
    {
     "h": "DMADV methodology",
     "pts": [
      "The slide also shows <b>DMADV</b> (Define, Measure, Analyze, Design, Verify). ‡ (not on the slides) DMADV is used for designing <b>new</b> processes/products; DMAIC improves <b>existing</b> ones.",
      "Figure (DMADV Methodology): five curved arrows forming a cycle around a central circle labelled \"DMADV\": <b>Define</b> → <b>Measure</b> → <b>Analyze</b> → <b>Design</b> → <b>Verify</b> → back to Define. It covers part of a DMAIC figure behind it, whose visible fragments read \"Control: Maint… soluti…\" and \"Improve: Implement … the solution\"."
     ],
     "fig": "qa-dmadv",
     "figAt": {
      "qa-dmadv": 1
     },
     "figH": {
      "qa-dmadv": "The DMADV cycle: Define, Measure, Analyze, Design, Verify"
     }
    },
    {
     "h": "Principles and implementation phases",
     "pts": [
      "<b>Principles</b>:<br>• focus on customers<br>• making decisions based on facts and accurate data<br>• focusing on internal operations and activities<br>• effective management based on advance planning<br>• collaborative teamwork and avoiding competition <b>in order to achieve the desired goals</b>.",
      "<b>Implementation phases</b>:<br>(1) identifying and selecting the important projects <b>in which the Six Sigma methodology will be applied</b><br>(2) assigning the organization's employees <b>who have good experience</b> to improvement tasks<br>(3) preparing a written document for the problem or project, <b>including everything related to the project</b>, its reasons for being chosen, its objectives and its scope<br>(4) training on <b>requirements related to Six Sigma</b>, such as measurement, analysis, process redesign, planning and problem-solving<br>(5) <b>implementing the process</b>, providing practical solutions and applying them<br>(6) submission of solutions."
     ]
    },
    {
     "h": "Case: failure cases in the preparatory certificate",
     "pts": [
      "Table on the slide: <b>Six Sigma for failure cases in the preparatory certificate</b> (the slide's column headings are in Arabic: المواد, المتوسط الحسابي, الإنحراف المعياري; the overall row المؤشر الكلي is in bold).",
      "A table of 10 subjects (X1–X10) gives each subject's mean, standard deviation and a \"Six sigma\" value. The Six Sigma column is <b>6 × standard deviation</b>: e.g. X1: 6 × 1.22 = 7.32; X2: 6 × 0.98 = 5.88; overall: 6 × 1.07 = 6.42 (overall mean 2.99).",
      "Applying the Six Sigma methodology, which can be summarized as:<br>• <b>Define</b>: identify these causes;<br>• then <b>Measure</b>: measure the impact of the magnitude of these causes;<br>• then <b>Analyze</b>: the sources and elements, etc.;<br>• then <b>Improve</b>: <b>derive appropriate solutions through the previous (DMAIC) steps</b>, which is useful for reducing failure cases and thereby improving and increasing the level of success;<br>• and finally <b>Control</b>: <b>continuously monitor the improvement processes</b>."
     ],
     "table": [
      [
       "Subject (المواد)",
       "Mean (المتوسط الحسابي)",
       "Standard deviation (الإنحراف المعياري)",
       "Six sigma"
      ],
      [
       "X1",
       "2.08",
       "1.22",
       "7.32"
      ],
      [
       "X2",
       "3.00",
       "0.98",
       "5.88"
      ],
      [
       "X3",
       "3.30",
       "1.04",
       "6.24"
      ],
      [
       "X4",
       "2.87",
       "0.96",
       "5.76"
      ],
      [
       "X5",
       "3.37",
       "1.17",
       "7.02"
      ],
      [
       "X6",
       "3.00",
       "1.05",
       "6.30"
      ],
      [
       "X7",
       "3.06",
       "1.27",
       "7.62"
      ],
      [
       "X8",
       "3.00",
       "1.06",
       "6.36"
      ],
      [
       "X9",
       "3.11",
       "0.91",
       "5.46"
      ],
      [
       "X10",
       "2.51",
       "1.03",
       "6.18"
      ],
      [
       "<b>Overall indicator (المؤشر الكلي)</b>",
       "<b>2.99</b>",
       "<b>1.07</b>",
       "<b>6.42</b>"
      ]
     ],
     "fig": "qa-sigma-case",
     "figH": {
      "qa-sigma-case": "Six sigma = 6 × standard deviation, subject by subject"
     }
    },
    {
     "h": "Six Sigma belts (levels of certification)",
     "table": [
      [
       "Belt",
       "Applied to"
      ],
      [
       "White Belt",
       "Step 1 in the certification figure (entry level)"
      ],
      [
       "Yellow Belt",
       "All employees"
      ],
      [
       "Green Belt",
       "Executive employees"
      ],
      [
       "Black Belt",
       "Middle and senior management"
      ],
      [
       "Master Black Belt",
       "Senior management"
      ]
     ],
     "pts": [
      "Figure (<b>Levels of Six Sigma Certification</b>): a man with a briefcase climbs a staircase toward a target with an arrow in its bullseye. The steps from bottom to top:<br>• <b>Step 1: White Belt</b><br>• <b>Step 2: Yellow Belt</b><br>• <b>Step 3: Green Belt</b><br>• <b>Step 4: Black Belt</b><br>• <b>Step 5: Master Black Belt</b> (the top step, next to the target)."
     ],
     "fig": "qa-belts",
     "figAt": {
      "qa-belts": 0
     },
     "figH": {
      "qa-belts": "The five levels of Six Sigma certification, White Belt to Master Black Belt"
     }
    },
    {
     "h": "Six Sigma tools and techniques",
     "pts": [
      "• <b>5S</b><br>• <b>Seven Wastes</b><br>• <b>Value stream mapping</b><br>• <b>Visual workspace</b><br>• <b>Voice of Customer (VOC)</b><br>• <b>Kaizen</b><br>• <b>Kanban</b><br>• <b>Regression analysis</b>"
     ]
    }
   ],
   "cards": [
    [
     "Six Sigma target",
     "3.4 defects per million opportunities or less (aim: zero defects)."
    ],
    [
     "Sigma (σ)",
     "Standard deviation = square root of variance."
    ],
    [
     "When did Six Sigma emerge?",
     "Late 1970s and early 1980s."
    ],
    [
     "DMAIC",
     "Define, Measure, Analyze, Improve, Control."
    ],
    [
     "DMADV",
     "Define, Measure, Analyze, Design, Verify (‡ not on the slides: for new designs)."
    ],
    [
     "Define phase includes",
     "Precise problem identification (level, location, financial impact) and forming a team."
    ],
    [
     "Analyze phase",
     "Find root causes, rank them by impact, categorize, control."
    ],
    [
     "Improve phase",
     "Change processes; test solutions on a sample of products; correct."
    ],
    [
     "Control phase",
     "Continuously measure performance, conduct measurement, correct deviations on time."
    ],
    [
     "±3σ coverage",
     "99.73% (2,700 ppm out of spec)."
    ],
    [
     "Yellow Belt",
     "All employees."
    ],
    [
     "Green Belt",
     "Executive employees."
    ],
    [
     "Black Belt",
     "Middle and senior management."
    ],
    [
     "Master Black Belt",
     "Senior management."
    ],
    [
     "DPMO formula (background)",
     "Defects ÷ (units × opportunities) × 1,000,000."
    ]
   ],
   "qa": [
    [
     "Briefly discuss the Six Sigma methodology.",
     "Six Sigma is a statistical management methodology that reduces process variation to 3.4 defects per million or less, aiming for zero defects and customer satisfaction. It uses DMAIC: Define the problem (level, location, financial impact) and form a team; Measure performance against customer requirements with statistical tools; Analyze data to find and rank root causes; Improve processes and test solutions on a sample; Control by continuously monitoring and correcting deviations."
    ],
    [
     "What are the principles of Six Sigma?",
     "Focus on customers; decisions based on facts and accurate data; focus on internal operations; effective management based on advance planning; collaborative teamwork without competition."
    ],
    [
     "List the Six Sigma belts and who they are for.",
     "Yellow: all employees. Green: executive employees. Black: middle and senior management. Master Black: senior management. (The figure also starts with a White Belt.)"
    ],
    [
     "Calculate DPMO for 25 defects found in 500 units with 10 opportunities each.",
     "DPMO = 25 / (500 x 10) x 1,000,000 = 25 / 5,000 x 1,000,000 = 5,000 DPMO, about 4.1 sigma. This is background practice, not on the slides."
    ]
   ],
   "quiz": [
    {
     "q": "............ reduce process variation to reach zero default.",
     "o": [
      [
       "6 Sigma",
       "Correct. \"Six Sigma reduces process variation… The aim of six sigma is to reach zero default.\""
      ],
      [
       "SPICE",
       "SPICE (ISO/IEC 15504) is a standard for software process assessment (L7); it does not set a goal of reducing variation to zero defects."
      ],
      [
       "CMM",
       "CMM is a five-level maturity framework for assessing and improving the development process (L7), not a variation-reduction method."
      ],
      [
       "ISO 9000",
       "ISO 9000 is a generic set of 20 documented quality elements (L7); reducing process variation to reach zero defects is Six Sigma."
      ]
     ],
     "a": 0,
     "src": "Exam 2025/26"
    },
    {
     "q": "Six Sigma aims to reduce defects to:",
     "o": [
      [
       "3.4 per thousand",
       "The Six Sigma target is 3.4 defects per MILLION opportunities; 3.4 per thousand would be a thousand times worse."
      ],
      [
       "3.4 per million or less",
       "Correct. Six Sigma reduces process variation until the result is 3.4 defects per million samples (opportunities) or less, aiming for zero defects (L8, Definitions)."
      ],
      [
       "2,700 per million",
       "2,700 ppm is the share outside ±3σ in the normal distribution figure, far above Six Sigma's target of 3.4 per million."
      ],
      [
       "68.27%",
       "68.27% is the share of values inside ±1σ in the normal distribution figure, not a defect rate."
      ]
     ],
     "a": 1
    },
    {
     "q": "What does DMAIC stand for?",
     "o": [
      [
       "Design, Measure, Analyze, Implement, Check",
       "Only M and A are right; D is Define (not Design), I is Improve (not Implement) and C is Control (not Check)."
      ],
      [
       "Define, Measure, Analyze, Improve, Control",
       "Correct. DMAIC = Define, Measure, Analyze, Improve, Control, the Six Sigma method (‡ for improving existing processes, not on the slides) (L8, DMAIC)."
      ],
      [
       "Define, Manage, Audit, Inspect, Control",
       "Only D and C are right; M is Measure (not Manage), A is Analyze (not Audit) and I is Improve (not Inspect)."
      ],
      [
       "Develop, Measure, Analyze, Improve, Close",
       "D is Define (not Develop) and C is Control (not Close); Six Sigma's last phase never stops monitoring, so it is not \"close\"."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which DMAIC phase forms the team and states the problem's level, location and financial impact?",
     "o": [
      [
       "Define",
       "Correct. In Define the problem is identified precisely, with its level, location and financial impact, and a team is formed to solve it (L8, DMAIC)."
      ],
      [
       "Measure",
       "Measure plans and implements performance measurement."
      ],
      [
       "Analyze",
       "Analyze studies the data to find and rank the root causes; stating the problem and forming the team happen earlier, in Define."
      ],
      [
       "Control",
       "Control is the last phase: continuous monitoring and correcting deviations after improvement, not forming the team."
      ]
     ],
     "a": 0
    },
    {
     "q": "In which phase are solutions tested on a sample of products?",
     "o": [
      [
       "Measure",
       "Measure plans and implements performance measurement against customer requirements; solutions are not yet found, let alone tested."
      ],
      [
       "Analyze",
       "Analyze finds and ranks the root causes of problems; finding solutions and testing them on a sample come in Improve."
      ],
      [
       "Improve",
       "Correct. Improve changes processes to remove defects and waste: study failure causes, find solutions, test them on a sample of products, check results and correct (L8, DMAIC)."
      ],
      [
       "Define",
       "Define identifies the problem (level, location, financial impact) and forms the team; no solutions exist yet to test."
      ]
     ],
     "a": 2
    },
    {
     "q": "What percentage of values lies within ±3σ?",
     "o": [
      [
       "68.27%",
       "68.27% lies within ±1σ (317,300 ppm outside), not ±3σ."
      ],
      [
       "95.45%",
       "95.45% lies within ±2σ (45,500 ppm outside), not ±3σ."
      ],
      [
       "99.73%",
       "Correct. The normal distribution figure gives 99.73% inside ±3σ, leaving 2,700 ppm out of spec (L8, Normal distribution)."
      ],
      [
       "99.9937%",
       "99.9937% lies within ±4σ (63 ppm outside), one step beyond ±3σ."
      ]
     ],
     "a": 2
    },
    {
     "q": "The Green Belt is applied to:",
     "o": [
      [
       "All employees",
       "All employees take the Yellow Belt; the Green Belt is for executive employees (L8, Belts)."
      ],
      [
       "Executive employees",
       "Correct. In the belts table the Green Belt is applied to executive employees; Yellow is for all employees and Black for middle and senior management (L8, Belts)."
      ],
      [
       "Middle and senior management",
       "Middle and senior management take the Black Belt, one level above the Green Belt."
      ],
      [
       "Senior management only",
       "Senior management takes the Master Black Belt, the highest belt; the Green Belt is for executive employees."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is NOT listed as a Six Sigma tool/technique?",
     "o": [
      [
       "Kaizen",
       "Kaizen (continuous small improvements) IS in the lecture's list of Six Sigma tools and techniques."
      ],
      [
       "Voice of Customer",
       "Voice of Customer (VOC) IS in the lecture's list of Six Sigma tools, alongside 5S and Kaizen."
      ],
      [
       "Cyclomatic complexity",
       "Correct. That is a software metric (L6), not a Six Sigma tool."
      ],
      [
       "Value stream mapping",
       "Value stream mapping IS in the lecture's list of Six Sigma tools and techniques."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the preparatory-certificate table, a subject has SD = 0.98. Its \"Six sigma\" value is:",
     "o": [
      [
       "0.98",
       "0.98 is σ itself; the table's Six Sigma column is 6 × σ = 6 × 0.98 = 5.88."
      ],
      [
       "5.88",
       "Correct. The case study's Six Sigma column is 6 × standard deviation: 6 × 0.98 = 5.88, like X1: 6 × 1.22 = 7.32 (L8, Case study)."
      ],
      [
       "6.98",
       "6.98 = 6 + 0.98 adds instead of multiplying; Six Sigma = 6 × 0.98 = 5.88."
      ],
      [
       "2.94",
       "2.94 = 3 × 0.98 is three sigma; the table uses six: 6 × 0.98 = 5.88."
      ]
     ],
     "a": 1
    },
    {
     "q": "A process has 25 defects in 500 units, each with 10 defect opportunities. DPMO = ?",
     "o": [
      [
       "50,000",
       "You forgot the 10 opportunities per unit (25/500 × 10⁶)."
      ],
      [
       "5,000",
       "Correct. DPMO = defects ÷ (units × opportunities) × 10⁶ = 25 ÷ (500 × 10) × 10⁶ = 25 ÷ 5,000 × 10⁶ = 5,000 (L8 notes, background formula)."
      ],
      [
       "500",
       "500 is ten times too small (e.g. multiplying by 10⁵, not 10⁶): 25 ÷ 5,000 × 1,000,000 = 5,000."
      ],
      [
       "3.4",
       "3.4 is the Six Sigma target DPMO, not this process's value; 25 ÷ 5,000 × 10⁶ = 5,000."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is a Six Sigma principle?",
     "o": [
      [
       "Competition between teams",
       "The principle is collaborative teamwork, avoiding competition."
      ],
      [
       "Decisions based on facts and accurate data",
       "Correct. The Six Sigma principles are focus on customers, decisions based on facts and accurate data, focus on internal operations, advance planning and collaborative teamwork (L8, Principles)."
      ],
      [
       "Decisions based on intuition",
       "Intuition is the opposite of the principle: Six Sigma decisions must be based on facts and accurate data."
      ],
      [
       "Ignoring customers",
       "Focus on customers is the first Six Sigma principle, and the method aims at customer satisfaction."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 9,
   "title": "Software Maintenance",
   "notes": [
    {
     "h": "What is software maintenance?",
     "pts": [
      "<b>Software maintenance</b> is the <b>modification of a software product after delivery</b> to <b>correct faults</b>, to <b>improve performance</b> or other attributes.",
      "It is the general process of <b>changing a system after it has been delivered</b>.",
      "<b>Common misperception</b>: that maintenance merely involves <b>fixing defects</b>. It also covers new requirements, new environments and improvements.",
      "It is the <b>last stage of the software life cycle</b>: Requirements analysis and specification → System design → Implementation and unit test → Integration and system test → <b>Operation and maintenance</b>.",
      "After release, the maintenance phase keeps the software <b>up to date</b> with <b>environment changes</b> and <b>changing user requirements</b>.",
      "Maintenance can only happen <b>efficiently</b> if the <b>earlier phases are done properly</b>."
     ]
    },
    {
     "h": "Cost distribution of the SDLC",
     "pts": [
      "Maintenance consumes about <b>40–70%</b> of the cost of the entire life cycle.",
      "The slide's pie chart (Schach 2002) puts it at <b>67%</b>, about <b>two thirds</b>. All the development phases together are only <b>33%</b>."
     ],
     "table": [
      [
       "Phase",
       "Share of life-cycle cost"
      ],
      [
       "Requirements",
       "2%"
      ],
      [
       "Specifications",
       "5%"
      ],
      [
       "Design",
       "6%"
      ],
      [
       "Coding",
       "5%"
      ],
      [
       "Unit testing",
       "7%"
      ],
      [
       "Integration",
       "8%"
      ],
      [
       "<b>Maintenance</b>",
       "<b>67%</b>"
      ]
     ],
     "fig": "qa-mt-cost",
     "figAt": {
      "qa-mt-cost": 1
     },
     "figH": {
      "qa-mt-cost": "Where the money goes: the life cycle, then inside maintenance"
     }
    },
    {
     "h": "Reasons, aims and need for maintenance",
     "pts": [
      "<b>3 reasons for maintaining software</b>:<br>• over time the <b>original requirements may change</b> to reflect the customer's needs<br>• <b>errors undetected during development</b> may be found during use and require correction<br>• <b>new technologies</b> are introduced, such as new hardware or a new operating system",
      "<b>4 aims of software maintenance</b>:<br>• to <b>correct</b> errors<br>• to <b>enhance</b> the software by changing its functions<br>• to <b>update</b> the software<br>• to <b>adapt</b> the software to cope with changes in the environment",
      "<b>Maintenance is needed to</b>:<br>• correct errors<br>• follow changes in user requirements with time<br>• follow changes in the hardware/software environment<br>• improve system efficiency<br>• optimize the code to run faster<br>• modify the components<br>• eliminate any unwanted side effects",
      "So maintenance is needed to ensure that <b>the system continues to satisfy user requirements</b>."
     ]
    },
    {
     "h": "Four types of software maintenance",
     "pts": [
      "<b>1. Corrective</b> (bug fixing):<br>• taking existing code and <b>correcting a fault</b> that makes the code deviate from its <b>documented requirements</b><br>• focuses on bug fixing and on fixing reported errors; defects generally need correcting <b>immediately or in the near future</b><br>• <b>fixing a fault has a 20–50% chance of introducing another fault</b><br>• examples: login failure, broken link, calculation errors",
      "<b>2. Adaptive</b> (porting and migration):<br>• making changes to existing software to <b>accommodate a changing environment</b><br>• the slide also says it adapts existing code to provide new features and functionality, typically as part of a new release and a larger development effort<br>• examples: <b>OS updates</b> and <b>hardware upgrades</b>",
      "<b>3. Perfective</b> (enhancements and scalability):<br>• implementing <b>new or changed user requirements</b> that concern <b>functional enhancements</b><br>• includes all efforts to improve the <b>quality</b> of the software: reliability, efficiency, and restructuring the code to make it easier to understand<br>• examples: <b>adding new features or dark mode</b>, supporting <b>multiple languages</b>",
      "<b>4. Preventive</b> (documentation enhancements):<br>• <b>anticipating future problems</b> and improving <b>maintainability</b> using techniques like documenting, commenting or even re-implementing some part<br>• more commonly known as <b>software re-engineering</b>: the old system starts as the specification for the new system<br>• examples: <b>performance monitoring</b>, <b>security audits</b>",
      "<b>Exam words</b>: bug/fault/failure → <b>corrective</b>; new OS, hardware or platform → <b>adaptive</b>; new feature, speed, quality → <b>perfective</b>; future problems, latent faults, re-engineering → <b>preventive</b>."
     ],
     "fig": "qa-mt-types",
     "figAt": {
      "qa-mt-types": 4
     },
     "figH": {
      "qa-mt-types": "Try it: which type of maintenance is it?"
     }
    },
    {
     "h": "Comparing and choosing the type",
     "pts": [
      "<b>Reactive</b> = corrective and adaptive (something already happened). <b>Proactive</b> = perfective and preventive (you act first)."
     ],
     "table": [
      [
       "Type",
       "Nature",
       "Primary goal",
       "Timing",
       "Choose it when there is"
      ],
      [
       "Corrective",
       "Reactive",
       "Fix defects and errors",
       "After issues occur",
       "A critical failure"
      ],
      [
       "Adaptive",
       "Reactive",
       "Maintain compatibility",
       "When the environment changes",
       "An environment change"
      ],
      [
       "Perfective",
       "Proactive",
       "Improve features and performance",
       "Strategic planning cycles",
       "A growth opportunity"
      ],
      [
       "Preventive",
       "Proactive",
       "Reduce future risks",
       "Before issues emerge",
       "A future risk"
      ]
     ]
    },
    {
     "h": "Distribution of maintenance effort",
     "pts": [
      "<b>Half</b> of the maintenance effort is <b>perfective</b>. Fixing bugs (corrective) is only about a <b>fifth</b>, and preventive is the <b>smallest</b> share.",
      "<b>Watch the midterm question</b> \"Which stage of SDLC typically consumes the maximum cost and effort?\" with the four types as options: by this slide the answer is <b>perfective (50%)</b>, although the online quiz's key said preventive. The final 2026/27 printed it with real stages (testing, coding, maintenance, design): the answer there is <b>maintenance</b>."
     ],
     "table": [
      [
       "Type",
       "Share of maintenance effort"
      ],
      [
       "<b>Perfective</b>",
       "<b>50%</b>"
      ],
      [
       "Adaptive",
       "25%"
      ],
      [
       "Corrective",
       "21%"
      ],
      [
       "Preventive",
       "4%"
      ]
     ]
    },
    {
     "h": "Software as an evolutionary entity",
     "pts": [
      "Maintenance includes <b>error correction</b>, <b>enhancement of capabilities</b>, <b>deletion of obsolete capabilities</b> and <b>optimization</b>.",
      "Changes <b>cannot be avoided</b>, so we should develop a mechanism for <b>evaluating, controlling and making modifications</b>.",
      "Hence <b>any work done to change the software after its operation</b> is considered maintenance work.",
      "The term <b>\"evolution\"</b> has been used for software since the <b>1960s</b> to signify the <b>growth dynamics</b> of software."
     ]
    },
    {
     "h": "Maintenance problems and their solutions",
     "pts": [
      "<b>Software maintenance problems</b>:<br>• most programs are <b>difficult and expensive</b> to maintain<br>• software changes are <b>poorly designed and implemented</b><br>• repair and enhancement often <b>inject new bugs</b> that must later be repaired<br>• changes are often <b>not documented</b><br>• changes often cause <b>new faults</b> in the system",
      "<b>Problems during maintenance</b>:<br>• often the program was <b>written by another person</b> or group<br>• often it is <b>changed by someone who did not understand it</b> clearly<br>• program listings are <b>not structured</b><br>• <b>high staff turnover</b><br>• <b>information gap</b><br>• systems are <b>not designed for change</b>",
      "<b>3 potential solutions</b>:<br>• <b>budget and effort reallocation</b><br>• <b>complete replacement</b> of the system<br>• <b>maintenance of the existing system</b>"
     ]
    },
    {
     "h": "The maintenance process (draw it!)",
     "pts": [
      "<b>Start: determine the maintenance objective</b>: correct a program error, add new capabilities, delete obsolete features, or optimization.",
      "<b>Phase 1: Program understanding</b>: analyze the program in order to understand it. Attributes: <b>complexity, documentation, self-descriptiveness</b>.",
      "<b>Phase 2: Generating a particular maintenance proposal</b> to accomplish the implementation of the objective. Attribute: <b>extensibility</b>.",
      "<b>Phase 3: Ripple effect</b>: account for all the ripple effect that comes as a consequence of the program modifications. Attribute: <b>stability</b>.",
      "<b>Phase 4: Modified program testing</b>: make sure the modified program has <b>at least the same reliability level as before</b>. Attribute: <b>testability</b>.",
      "<b>Pass testing?</b> <b>Yes</b> → finished. <b>No</b> → go back to the top, to determining the maintenance objective.",
      "<b>Maintainability</b>: the four phases and their quality attributes are all critical, and combine to form maintainability. <b>How easy it is to maintain a program depends on how easy it is to understand it.</b>"
     ],
     "fig": "qa-mt-process",
     "figAt": {
      "qa-mt-process": 5
     },
     "figH": {
      "qa-mt-process": "The maintenance process, phase by phase"
     }
    },
    {
     "h": "Sheet 1 (solved)",
     "pts": [
      "<b>Q1</b> You change a system in a way that leaves its <b>functional specification unchanged</b> but affects the design and source code. This can be any type of maintenance <b>except one</b>. Which?<br><b>Answer: (c) Perfective.</b> Perfective maintenance implements <b>new or changed user requirements</b> (functional enhancements), so the functional specification itself changes. Corrective brings the code back to the existing specification; adaptive keeps the same functions working in a new environment; preventive improves maintainability without changing what the system does.",
      "‡ The slide's adaptive definition also mentions \"new features and functionality\", so write the reason with your answer: adaptive is triggered by the <b>environment</b>, perfective by the <b>user's requirements</b>.",
      "<b>Q2–Q5</b> (definition and reasons, draw the process, aims, cost distribution) are solved in this lecture's <b>Q&amp;A</b> tab."
     ]
    }
   ],
   "cards": [
    [
     "Software maintenance (definition)",
     "Modification of a software product <b>after delivery</b> to correct faults, to improve performance or other attributes."
    ],
    [
     "Share of the life-cycle cost",
     "<b>40–70%</b>; the slide's pie chart: <b>67%</b>."
    ],
    [
     "4 types of maintenance",
     "<b>Corrective, adaptive, perfective, preventive</b>."
    ],
    [
     "Corrective maintenance",
     "Fixing faults that make the code deviate from its documented requirements (login failure, broken link)."
    ],
    [
     "Adaptive maintenance",
     "Changing software to accommodate a <b>changing environment</b> (OS updates, hardware upgrades); porting and migration."
    ],
    [
     "Perfective maintenance",
     "Implementing new or changed <b>user requirements</b> and improving quality (new features, dark mode, more languages)."
    ],
    [
     "Preventive maintenance",
     "Anticipating <b>future problems</b> and improving maintainability; also known as <b>software re-engineering</b>."
    ],
    [
     "Reactive vs proactive types",
     "<b>Reactive</b>: corrective, adaptive. <b>Proactive</b>: perfective, preventive."
    ],
    [
     "Distribution of maintenance effort",
     "Perfective <b>50%</b>, adaptive <b>25%</b>, corrective <b>21%</b>, preventive <b>4%</b>."
    ],
    [
     "Chance that a fix introduces another fault",
     "<b>20–50%</b>."
    ],
    [
     "4 phases of the maintenance process",
     "(1) program understanding<br>(2) generating a maintenance proposal<br>(3) ripple effect<br>(4) modified program testing"
    ],
    [
     "Attribute of each maintenance phase",
     "Understanding: complexity, documentation, self-descriptiveness. Proposal: <b>extensibility</b>. Ripple effect: <b>stability</b>. Testing: <b>testability</b>."
    ],
    [
     "3 solutions to maintenance problems",
     "Budget and effort reallocation; complete replacement of the system; maintenance of the existing system."
    ],
    [
     "Maintainability depends on",
     "How easy the program is to <b>understand</b>."
    ],
    [
     "\"Evolution\" of software",
     "Used since the <b>1960s</b> to signify the growth dynamics of software."
    ]
   ],
   "qa": [
    [
     "You change a system without changing its functional specification, but the design and source code are affected. This can be any maintenance type except one. Which, and why?",
     "<b>(c) Perfective maintenance</b> is the exception.<br>• Perfective implements <b>new or changed user requirements</b> (functional enhancements), so the <b>functional specification itself changes</b>.<br>• <b>Corrective</b>: fixes a fault so the code matches the existing documented requirements; specification unchanged.<br>• <b>Adaptive</b>: the same functions, made to work in a changed environment (OS, hardware).<br>• <b>Preventive</b>: improves maintainability (documenting, commenting, re-implementing a part) without changing what the system does.",
     "Sheet 1"
    ],
    [
     "Define software maintenance and list the reasons for maintaining software.",
     "<b>Software maintenance</b> is the modification of a software product <b>after delivery</b> to correct faults, to improve performance or other attributes.<br><b>Reasons</b>:<br>• over time the original <b>requirements may change</b> to reflect the customer's needs<br>• <b>errors undetected</b> during development may be found during use and require correction<br>• <b>new technologies</b> are introduced, such as new hardware or a new operating system",
     "Sheet 1"
    ],
    [
     "Draw the maintenance process and explain its phases.",
     "<b>Drawing</b> (boxes from top to bottom, joined by arrows):<br><b>Determine maintenance objective</b> → <b>Program understanding</b> → <b>Generate particular maintenance proposal</b> → <b>Account for ripple effect</b> → <b>Testing</b> → diamond <b>Pass testing?</b> → Yes: exit; No: an arrow back to the first box.<br><b>Labels on the right</b>:<br>• objective: correct program error, add new capabilities, delete obsolete features, optimization<br>• understanding: complexity, documentation, self-descriptiveness<br>• proposal: extensibility<br>• ripple effect: stability<br>• testing: testability<br><b>Phases</b>:<br>(1) <b>Program understanding</b>: analyze the program to understand it.<br>(2) <b>Generating a particular maintenance proposal</b> to implement the objective.<br>(3) <b>Ripple effect</b>: account for the consequences of the modifications.<br>(4) <b>Modified program testing</b>: at least the same reliability level as before.<br>Together the phases and their attributes form <b>maintainability</b>.",
     "Sheet 1"
    ],
    [
     "What are the aims of software maintenance?",
     "• To <b>correct errors</b>.<br>• To <b>enhance</b> the software by changing its functions.<br>• To <b>update</b> the software.<br>• To <b>adapt</b> the software to cope with changes in the environment.",
     "Sheet 1"
    ],
    [
     "In simple words, describe the cost distribution of the SDLC.",
     "Most of the money is spent <b>after delivery</b>: maintenance takes about <b>40–70%</b> of the life-cycle cost, <b>67%</b> in the lecture's chart. The rest is split over development: requirements 2%, specifications 5%, design 6%, coding 5%, unit testing 7%, integration 8% (<b>33%</b> together). So <b>building</b> the system costs about one third, and <b>keeping it working and useful</b> costs about two thirds.",
     "Sheet 1"
    ],
    [
     "Compare the four types of software maintenance, with an example of each.",
     "• <b>Corrective</b> (reactive): fix defects after issues occur; e.g. login failure, broken link.<br>• <b>Adaptive</b> (reactive): maintain compatibility when the environment changes; e.g. OS update, hardware upgrade.<br>• <b>Perfective</b> (proactive): improve features and performance, in strategic planning cycles; e.g. dark mode, multiple languages.<br>• <b>Preventive</b> (proactive): reduce future risks before issues emerge; e.g. performance monitoring, security audits; also called software re-engineering.<br>Effort: perfective 50%, adaptive 25%, corrective 21%, preventive 4%."
    ],
    [
     "What problems do we meet during software maintenance, and what are the potential solutions?",
     "<b>Problems</b>: the program was written by another person or group; it is changed by someone who did not understand it clearly; listings are not structured; high staff turnover; information gap; systems are not designed for change; changes are often undocumented and inject new bugs.<br><b>Potential solutions</b>: (1) budget and effort reallocation, (2) complete replacement of the system, (3) maintenance of the existing system."
    ]
   ],
   "quiz": [
    {
     "q": "You make a change that leaves the functional specification of a system unchanged but affects its design and source code. It can be any type of maintenance except:",
     "o": [
      [
       "Corrective maintenance",
       "Corrective fixes a fault so the code matches the existing specification; the specification does not change."
      ],
      [
       "Adaptive maintenance",
       "Adaptive keeps the same functions working in a changed environment, so the functional specification can stay the same."
      ],
      [
       "Perfective maintenance",
       "Correct. Perfective implements new or changed user requirements (functional enhancements), so the functional specification itself changes."
      ],
      [
       "Preventive maintenance",
       "Preventive improves maintainability (documenting, commenting, re-implementing a part) without changing what the system does."
      ]
     ],
     "a": 2,
     "src": "Sheet 1"
    }
   ]
  },
  {
   "n": 10,
   "title": "Lean Six Sigma",
   "notes": [
    {
     "h": "Six Sigma and Lean: two definitions",
     "pts": [
      "<b>Six Sigma</b>: a methodology that relies heavily on <b>data and statistics</b>; its main mission is <b>reducing variation</b>. Its goal is near perfection in quality by reducing defects to just <b>3.4 defects per million opportunities</b>, using the five-step framework <b>DMAIC</b>.",
      "<b>Lean</b>: a methodology that focuses on <b>reducing waste</b>, aiming to <b>speed up processes and increase flexibility</b>. Its philosophy is maximizing the <b>value the customer receives</b> by eliminating any steps or activities that do not add real value.",
      "Six Sigma is also a <b>statistical management system</b> that focuses on customer satisfaction, reducing waste, improving quality, and enhancing financial and time performance. The aim is <b>zero defects</b>.",
      "<b>Lean Six Sigma</b> integrates Lean's <b>waste elimination</b> with Six Sigma's <b>defect reduction</b> for optimal performance."
     ]
    },
    {
     "h": "DMAIC: goal, key questions and tools",
     "pts": [
      "Link each tool to its stage: <b>VOC → Define</b>, <b>flowcharts → Measure</b>, <b>fishbone and 5 Whys → Analyze</b>, <b>brainstorming and 5S → Improve</b>, <b>SPC charts → Control</b>.",
      "The same slide shows the <b>DMADV</b> wheel: Define, Measure, Analyze, <b>Design, Verify</b>. The first three steps are shared with DMAIC."
     ],
     "table": [
      [
       "Stage",
       "Goal",
       "Key questions",
       "Main tools"
      ],
      [
       "<b>Define</b>",
       "Identify the problem and what the customer wants, and form a team to solve the problem",
       "What is the problem? Who is the customer? What are their requirements? What are the boundaries of the process?",
       "Project requirements; <b>Voice of the Customer (VOC)</b>"
      ],
      [
       "<b>Measure</b>",
       "Collect data on the current state to understand the real size of the problem and its impact on the process",
       "How do we currently operate? What is the current error or waste rate? Are the data accurate?",
       "<b>Flowcharts</b>, data collection sheets, calculating the current sigma level"
      ],
      [
       "<b>Analyze</b>",
       "Study the data to find the <b>root cause</b>, not just surface-level symptoms",
       "Why is the problem happening? When and where does it occur? What factors cause waste or defects?",
       "<b>Fishbone diagram (Ishikawa)</b>, <b>5 Whys</b>"
      ],
      [
       "<b>Improve</b>",
       "Create and implement solutions that eliminate the root causes",
       "How can we solve the problem? What is the best and most cost-effective solution? How do we test it?",
       "<b>Brainstorming</b>, <b>5S</b>, applying the Agile model"
      ],
      [
       "<b>Control</b>",
       "Ensure the sustainability of the solutions and monitor the process so old problems do not come back",
       "How do we make sure improvements continue? Who will monitor?",
       "<b>Statistical Process Control (SPC) charts</b>, control plan"
      ]
     ],
     "fig": "qa-lean-dmaic",
     "figAt": {
      "qa-lean-dmaic": 0
     },
     "figH": {
      "qa-lean-dmaic": "DMAIC, stage by stage: goal, question, tools"
     }
    },
    {
     "h": "Six Sigma implementation phases and Lean Six Sigma applications",
     "pts": [
      "<b>Implementation phases</b>:<br>(1) identifying and selecting the <b>important projects</b><br>(2) assigning <b>experienced employees</b> to improvement tasks<br>(3) preparing a <b>written document</b> for the project: reasons, objectives, scope<br>(4) <b>training</b>: measurement, analysis, process redesign, planning, problem-solving<br>(5) <b>implementing</b> the process, providing practical solutions and applying them<br>(6) <b>submission</b> of solutions",
      "<b>Applications of Lean Six Sigma</b>:<br>• engineering and product development<br>• manufacturing and plant operations<br>• supply chain and logistics<br>• sales and marketing<br>• customer service and support operations",
      "It fits <b>business processes that repeat and can be measured</b>. The midterm's \"not applicable\" answer was <b>selecting the best employee of the year</b>: ‡ a one-off judgement, not a process with defects or waste to measure."
     ]
    },
    {
     "h": "The Lean model",
     "pts": [
      "Focuses on <b>maximizing customer value</b> by eliminating waste and improving operational efficiency. Unlike Six Sigma, which targets process variation and defects, Lean emphasizes <b>streamlining workflows</b> and removing activities that do not add value.",
      "<b>Origin</b>: the <b>Toyota Production System (TPS)</b>; the slide dates it to the <b>1980s</b>. It became widely known as a philosophy for high operational efficiency.",
      "<b>Primary objective</b>: <b>customer satisfaction</b>, by delivering high-quality products with <b>minimal resources, reduced costs and improved speed</b>."
     ]
    },
    {
     "h": "Lean vs Six Sigma",
     "pts": [
      "In one line: <b>Lean makes it faster, Six Sigma makes it more accurate</b>, and Lean Six Sigma wants both."
     ],
     "table": [
      [
       "",
       "Lean",
       "Six Sigma"
      ],
      [
       "Goal",
       "Eliminate waste",
       "Reduce variation and defects"
      ],
      [
       "Focus",
       "Speed and flow",
       "Quality and accuracy"
      ],
      [
       "Method",
       "Workflow optimization",
       "Statistical analysis"
      ],
      [
       "Approach",
       "Waste removal",
       "DMAIC framework"
      ],
      [
       "Outcome",
       "Faster delivery",
       "Process stability"
      ]
     ]
    },
    {
     "h": "The eight wastes in software (TIMWOODS)",
     "pts": [
      "These wastes <b>reduce efficiency and increase operational costs</b>. First letters: <b>T I M W O O D S</b>.",
      "<b>1. Transportation</b>: moving a task or code between many people (analyst → designer → programmer → tester → project manager). Each <b>hand-off</b> raises the chance of misunderstanding and losing context.",
      "<b>2. Excess inventory</b>: a huge amount of code and <b>partially developed features</b> stuck in a branch without being merged, tested or released.",
      "<b>3. Excess motion</b>: constantly <b>switching between tasks</b> (multitasking), or too many unnecessary meetings that break focus.",
      "<b>4. Waiting</b>: waiting for the client's reply, for management approval, or for a long build and deployment due to <b>lack of automation</b>.",
      "<b>5. Overproduction (extra features)</b>: building complex features the client <b>did not ask for</b> and no one will use.",
      "<b>6. Over-processing</b>: <b>overly complex code</b> for a simple problem, or long documentation that no one will read.",
      "<b>7. Defects (bugs)</b>: bugs that appear due to a <b>lack of automated testing</b>, so the team spends days or weeks fixing instead of building.",
      "<b>8. Underutilized skills</b>: forcing skilled programmers into <b>routine tasks</b> like manual data entry, or ignoring their technical ideas.",
      "<b>Easy to mix up</b>: overproduction = features nobody asked for; over-processing = too much work on something needed. Transportation = the <b>work</b> moves between people; motion = the <b>person</b> moves between tasks."
     ],
     "fig": "qa-lean-wastes",
     "figAt": {
      "qa-lean-wastes": 0
     },
     "figH": {
      "qa-lean-wastes": "Try it: name that waste"
     }
    },
    {
     "h": "Two worked examples",
     "pts": [
      "<b>Example 1</b>: a mid-sized manufacturing company had a steady input of raw materials, but the <b>output did not match the expected levels</b>: inefficiencies caused waste, lost productivity and higher costs.",
      "<b>Example 2</b>: a mid-sized company had about <b>15% defective items</b>, raising waste and rework costs and hurting its reputation.",
      "‡ Worked out from the tables: waste fell by 30 points, which is (45 − 15) ÷ 45 ≈ <b>67%</b> less; the defect rate fell by (15 − 4.5) ÷ 15 = <b>70%</b>."
     ],
     "table": [
      [
       "Example",
       "Metric",
       "Before Lean Six Sigma",
       "After Lean Six Sigma"
      ],
      [
       "1. Reducing waste in the production line",
       "Waste (%)",
       "45%",
       "15%"
      ],
      [
       "",
       "Productivity",
       "Low",
       "High"
      ],
      [
       "",
       "Cost savings",
       "Minimal",
       "Significant"
      ],
      [
       "2. Improving product quality",
       "Defect rate",
       "15%",
       "4.5%"
      ],
      [
       "",
       "Cost of waste and rework",
       "High",
       "Reduced"
      ],
      [
       "",
       "Customer satisfaction",
       "Low",
       "Improved"
      ]
     ]
    },
    {
     "h": "Belts, tools and techniques",
     "pts": [
      "<b>Belts</b>: <b>Yellow</b> → all employees; <b>Green</b> → executive employees; <b>Black</b> → middle and senior management; <b>Master Black</b> → senior management. White is the first step of the certification figure. (Same as Lecture 8.)",
      "<b>Tools and techniques</b>: 5S, seven wastes, value stream mapping, visual workspace, Voice of Customer (VOC), Kaizen, Kanban, regression analysis.",
      "The tools list says <b>seven</b> wastes; the waste slides list <b>eight</b>. ‡ The classic list has seven; the eighth, underutilized skills, was added later."
     ]
    }
   ],
   "cards": [
    [
     "Lean (definition)",
     "A methodology that <b>reduces waste</b> to speed up processes, increase flexibility and maximize customer value."
    ],
    [
     "Lean Six Sigma",
     "Integrates Lean's <b>waste elimination</b> with Six Sigma's <b>defect reduction</b>."
    ],
    [
     "TIMWOODS",
     "Transportation, Inventory, Motion, Waiting, Overproduction, Over-processing, Defects, Skills (underutilized)."
    ],
    [
     "Where did Lean come from?",
     "The <b>Toyota Production System (TPS)</b>; the slide says the 1980s."
    ],
    [
     "Lean vs Six Sigma: goal",
     "Lean: eliminate waste. Six Sigma: reduce variation and defects."
    ],
    [
     "Lean vs Six Sigma: outcome",
     "Lean: faster delivery. Six Sigma: process stability."
    ],
    [
     "Tools of Define",
     "Project requirements and <b>Voice of the Customer (VOC)</b>."
    ],
    [
     "Tools of Measure",
     "<b>Flowcharts</b>, data collection sheets, calculating the current sigma level."
    ],
    [
     "Tools of Analyze",
     "<b>Fishbone (Ishikawa)</b> diagram and <b>5 Whys</b>."
    ],
    [
     "Tools of Improve",
     "Brainstorming, <b>5S</b>, applying the Agile model."
    ],
    [
     "Tools of Control",
     "<b>SPC charts</b> (Statistical Process Control) and a control plan."
    ],
    [
     "Overproduction vs over-processing",
     "Overproduction: features <b>nobody asked for</b>. Over-processing: <b>too much work</b> (complex code, long documents) on something needed."
    ],
    [
     "Transportation vs motion (in software)",
     "Transportation: the <b>task</b> is handed between people. Motion: the <b>programmer</b> switches between tasks or sits in needless meetings."
    ],
    [
     "5 applications of Lean Six Sigma",
     "Engineering and product development; manufacturing; supply chain and logistics; sales and marketing; customer service."
    ],
    [
     "Example results after Lean Six Sigma",
     "Waste 45% → <b>15%</b>; defect rate 15% → <b>4.5%</b>."
    ]
   ],
   "qa": [
    [
     "Compare Lean and Six Sigma. How are they combined?",
     "• <b>Goal</b>: Lean eliminates waste; Six Sigma reduces variation and defects.<br>• <b>Focus</b>: speed and flow; quality and accuracy.<br>• <b>Method</b>: workflow optimization; statistical analysis.<br>• <b>Approach</b>: waste removal; DMAIC framework.<br>• <b>Outcome</b>: faster delivery; process stability.<br><b>Lean Six Sigma</b> integrates waste elimination with defect reduction for optimal performance."
    ],
    [
     "List the eight wastes of Lean (TIMWOODS) with a software example of each.",
     "(1) <b>Transportation</b>: a task handed from analyst to designer to programmer to tester.<br>(2) <b>Excess inventory</b>: half-finished features stuck in a branch.<br>(3) <b>Excess motion</b>: multitasking and unnecessary meetings.<br>(4) <b>Waiting</b>: for client replies, approvals or slow builds.<br>(5) <b>Overproduction</b>: features the client did not ask for.<br>(6) <b>Over-processing</b>: overly complex code or documents no one reads.<br>(7) <b>Defects</b>: bugs due to a lack of automated testing.<br>(8) <b>Underutilized skills</b>: skilled programmers doing manual data entry."
    ],
    [
     "Explain the five stages of DMAIC with the goal and main tools of each.",
     "• <b>Define</b>: identify the problem and what the customer wants, and form a team. Tools: project requirements, Voice of the Customer.<br>• <b>Measure</b>: collect data on the current state to know the real size of the problem. Tools: flowcharts, data collection sheets, current sigma level.<br>• <b>Analyze</b>: find the root cause, not surface symptoms. Tools: fishbone diagram, 5 Whys.<br>• <b>Improve</b>: create and implement solutions that remove the root causes. Tools: brainstorming, 5S, Agile model.<br>• <b>Control</b>: keep the solutions working and monitor the process. Tools: SPC charts, control plan."
    ],
    [
     "A production line turns in 45% waste before Lean Six Sigma and 15% after. What changed for the company?",
     "Waste fell by 30 points, so about <b>67% of the waste was removed</b> ((45 − 15) ÷ 45). Productivity went from <b>low to high</b> and cost savings from <b>minimal to significant</b>. The gain came from finding the inefficiencies that kept the output below the expected level although raw materials arrived steadily."
    ],
    [
     "Where is Lean Six Sigma applied? Give a case where it does not fit.",
     "<b>Applied in</b>: engineering and product development; manufacturing and plant operations; supply chain and logistics; sales and marketing; customer service and support.<br><b>Does not fit</b>: selecting the best employee of the year (midterm 2026/27), because it is a one-off judgement and not a repeatable process whose waste or defects can be measured ‡."
    ]
   ],
   "quiz": []
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2026/2027",
   "meta": "First term · 2 hours · 60 marks · 3 questions · Code H211 · Prof. Arabi Keshk, Prof. Mahmoud Gadallah",
   "note": "Transcribed from a photo of the two printed pages. There is no official key, so the answers come from the lectures. Ten of the 20 MCQs (2 to 5, 7 to 11 and 13) are from the midterm 2026/27, whose answers the doctor confirmed, and number 1 is from the final 2025/26. Three written questions also came back from the final 2025/26: the CMM levels, the quality metrics, and the function pairs (a queue then, a stack here).",
   "sections": [
    {
     "title": "Question 1",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "(a) What are the principles of ISO 9001 for Quality Management system?",
       "ans": "The eight quality management principles:<br>1. <b>Customer focus</b>: understand customer needs and try to exceed them.<br>2. <b>Leadership</b>: leaders create an environment where people are fully involved.<br>3. <b>Involvement of people</b>: employees at all levels contribute to the organization's success.<br>4. <b>Process approach</b>: manage activities as processes to get consistent results.<br>5. <b>System approach to management</b>: manage connected processes as one system.<br>6. <b>Continuous improvement</b>: improving is a permanent objective.<br>7. <b>Factual decision making</b>: base decisions on reliable data and analysis.<br>8. <b>Mutually beneficial supplier relationships</b>: build strong relations that create value for both sides.",
       "why": "L7, ISO 8 principles. Write the name and one line for each. Do not confuse them with the 20 elements, which the final 2025/26 asked for. ‡ The 2015 edition of ISO 9001 lists seven, because it merges the system approach into the process approach."
      },
      {
       "type": "written",
       "q": "(b) Describe the levels of Capability Maturity Model (CMM).",
       "ans": "CMM has five levels. An organization climbs them in order and cannot skip one.<br><b>Level 1, Initial</b>: processes are unstructured, reactive and inconsistent, so project management is unstable.<br><b>Level 2, Repeatable</b>: basic project management (planning, requirement control, product modifications) makes success repeatable.<br><b>Level 3, Defined</b>: standard processes are used across the whole organization, and each project tailors them.<br><b>Level 4, Quantitatively Managed</b>: processes are controlled with statistics, so performance can be predicted.<br><b>Level 5, Optimizing</b>: continuous improvement of the process with quantitative goals, and removing the causes of defects.",
       "why": "L7, five levels of CMM. It also came in the final 2025/26. One word for each level: chaos, project, process, numbers, improvement."
      },
      {
       "type": "written",
       "q": "(c) Illustrate the differences between DMAIC and DMADV?",
       "ans": "<table><tr><th></th><th>DMAIC</th><th>DMADV</th></tr><tr><td>Steps</td><td>Define, Measure, Analyze, <b>Improve, Control</b></td><td>Define, Measure, Analyze, <b>Design, Verify</b></td></tr><tr><td>Used for ‡</td><td>Improving an <b>existing</b> process</td><td>Creating a <b>new</b> process or product</td></tr><tr><td>Analyze ‡</td><td>Finds the root causes of the defects</td><td>Compares the design options</td></tr><tr><td>4th step</td><td>Improve: remove the causes and test the solution on a sample</td><td>Design: build the new process to fit the customer's needs ‡</td></tr><tr><td>5th step</td><td>Control: keep monitoring so the problem does not return</td><td>Verify: check that the design meets the customer's needs ‡</td></tr><tr><td>Example ‡</td><td>Fewer bugs in the current release process</td><td>A new online payment service</td></tr></table><b>In common</b>: both are Six Sigma methods, both start with Define, Measure and Analyze, and both use data to satisfy the customer.",
       "why": "L8 and L10. The slides explain DMAIC in full but show only the five steps of DMADV, so the rows marked ‡ are standard knowledge added by us. The key line: DMAIC improves what exists, DMADV designs something new."
      },
      {
       "type": "written",
       "q": "(d) Compare between CMMI and ISO 9001?",
       "ans": "<table><tr><th></th><th>CMMI</th><th>ISO 9001</th></tr><tr><td>Focus</td><td>Process improvement and organizational maturity</td><td>A quality management system that meets customer and regulatory needs</td></tr><tr><td>Developer</td><td>SEI, Carnegie Mellon University</td><td>International Organization for Standardization</td></tr><tr><td>Structure</td><td>5 maturity levels (Initial to Optimizing)</td><td>Process-based, the PDCA cycle, risk-based thinking</td></tr><tr><td>Detail</td><td>Deep, detailed practices</td><td>Says <b>what</b> to do and leaves <b>how</b> to the firm</td></tr><tr><td>Evaluation</td><td>Appraisal by a Lead Appraiser: a level from <b>1 to 5</b></td><td>Audit by a certification body: <b>pass or fail</b></td></tr><tr><td>Validity</td><td>3 years, then re-appraisal</td><td>3 years, with an audit every year</td></tr><tr><td>Industry</td><td>Software, IT, defense, aerospace</td><td>Any industry</td></tr><tr><td>Cost</td><td>High, and takes longer</td><td>Moderate, and faster</td></tr></table>",
       "why": "L7, the CMMI vs ISO 9001 table. If time is short, write these four rows: level or pass/fail, detailed or general, software or any industry, re-appraisal or yearly audit."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "(a) Show the types of waste in Lean model?",
       "ans": "The eight wastes, <b>TIMWOODS</b>:<br>1. <b>T</b>ransportation: work passes between many people, and each hand-off can lose information.<br>2. <b>I</b>nventory: partly finished features, or code that was never merged or released.<br>3. <b>M</b>otion: switching between tasks, or too many meetings.<br>4. <b>W</b>aiting: for a client's reply, an approval or a slow build.<br>5. <b>O</b>verproduction: features the client did not ask for.<br>6. <b>O</b>ver-processing: code that is too complex, or documents nobody reads.<br>7. <b>D</b>efects: bugs that take time to fix.<br>8. <b>S</b>kills not used: skilled people doing routine work.<br>All of them raise the cost and slow the work without adding value for the customer.",
       "why": "L10, the eight wastes in software. Write the word TIMWOODS first, then one line for each letter."
      },
      {
       "type": "written",
       "q": "(b) Write the software quality metrics?",
       "ans": "1. Code coverage<br>2. Bugs per line of code<br>3. Cyclomatic complexity<br>4. Function point analysis<br>5. Number of classes and interfaces<br>6. Cohesion<br>7. Coupling<br>8. Order of growth<br>9. Source lines of code<br>Metrics are rules for measuring the attributes of software. <b>Product metrics</b> measure the final product (code size). <b>Process metrics</b> measure how it was developed (time taken).",
       "why": "L6, nine common metrics. The final 2025/26 asked the same question."
      },
      {
       "type": "written",
       "q": "(c) Define the types of Software maintenance and its objectives?",
       "ans": "<b>Software maintenance</b> is changing a software product after delivery to correct faults, improve it or adapt it.<table><tr><th>Type</th><th>What it is</th><th>Objective</th><th>Example</th></tr><tr><td><b>Corrective</b></td><td>Correcting a fault in existing code</td><td>Fix defects and errors</td><td>A login failure</td></tr><tr><td><b>Adaptive</b></td><td>Changing the software to follow its environment</td><td>Keep it compatible</td><td>An OS update</td></tr><tr><td><b>Perfective</b></td><td>Adding new or changed user requirements</td><td>Improve features and performance</td><td>Dark mode</td></tr><tr><td><b>Preventive</b></td><td>Dealing with future problems early (re-engineering, documenting)</td><td>Reduce future risks</td><td>A security audit</td></tr></table><b>General objectives</b>: correct errors, enhance the functions, update the software, and adapt it to changes in the environment, so the system continues to satisfy its users.",
       "why": "L9, the four types and the comparison table. \"Its objectives\" can mean the goal of each type or the aims of maintenance, so write both."
      },
      {
       "type": "written",
       "q": "(d) Explain the testing methods of OOP software and apply these methods to test the next figure?<svg viewBox=\"0 0 620 250\" role=\"img\" aria-label=\"State machine of a stack: New goes into Empty; push goes from Empty to Normal, from Normal to Normal and from Normal to Full; pop goes from Full to Normal, from Normal to Normal and from Normal to Empty; a pop arrow leaves Empty and a push arrow leaves Full to no state\" style=\"display:block;width:100%;max-width:620px;height:auto;margin:10px 0\"><defs><marker id=\"qa27m\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"currentColor\"/></marker></defs><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"24\" cy=\"90\" r=\"7\" fill=\"currentColor\"/><g marker-end=\"url(#qa27m)\"><path d=\"M32 91L98 98\"/><path d=\"M158 84Q220 40 282 84\"/><path d=\"M284 118Q220 160 158 118\"/><path d=\"M340 84Q402 40 464 84\"/><path d=\"M466 118Q402 160 340 118\"/><path d=\"M112 129L76 178\"/><path d=\"M516 126L560 172\"/><path d=\"M294 128C262 206 360 206 328 128\"/></g></g><g font-size=\"15\" fill=\"currentColor\" stroke=\"none\" text-anchor=\"middle\"><text x=\"62\" y=\"82\">New</text><text x=\"220\" y=\"52\">Push</text><text x=\"220\" y=\"158\">Pop</text><text x=\"402\" y=\"52\">Push</text><text x=\"402\" y=\"158\">Pop</text><text x=\"66\" y=\"198\">Pop</text><text x=\"564\" y=\"194\">Push</text><text x=\"311\" y=\"208\">Push, pop</text></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" font-size=\"15\" text-anchor=\"middle\"><circle cx=\"132\" cy=\"100\" r=\"34\"/><text fill=\"currentColor\" stroke=\"none\" x=\"132\" y=\"105\">Empty</text><circle cx=\"311\" cy=\"100\" r=\"34\"/><text fill=\"currentColor\" stroke=\"none\" x=\"311\" y=\"105\">Normal</text><circle cx=\"490\" cy=\"100\" r=\"34\"/><text fill=\"currentColor\" stroke=\"none\" x=\"490\" y=\"105\">Full</text></g></svg>",
       "ans": "OOP software needs tests for the <b>interactions between methods</b>. There are two methods:<br><b>1. Method-message (MM) testing</b>: every method call is tested at least once. It is the most basic criterion and does not subsume statement coverage.<br><b>2. Function pair (FP) testing</b>: every possible sequence of <b>two</b> method calls is tested, using the state machine diagram.<br><br><b>Applied to the figure</b> (a stack with the states Empty, Normal and Full):<br><b>MM</b>: the sequence <b>new (create), push, pop</b> calls every method once.<br><b>FP</b>, 14 pairs:<br>1. new – pop (on empty, error)<br>2. new – push<br>3. push (from empty) – push<br>4. push (from empty) – pop<br>5. push (normal→normal) – push (still normal)<br>6. push (normal→normal) – push (into full)<br>7. push (normal→normal) – pop<br>8. push (normal→full) – push (error)<br>9. push (normal→full) – pop<br>10. pop (normal→normal) – push (still normal)<br>11. pop (normal→normal) – pop (still normal)<br>12. pop (normal→normal) – pop (into empty)<br>13. pop (into empty) – push<br>14. pop (into empty) – pop (error)",
       "why": "L4, OOP testing and the stack example: this is the lecture's own figure. The final 2025/26 asked for the same 14 pairs on a queue (insert and delete). To find them, take each arrow and write every method that can follow it."
      }
     ]
    },
    {
     "title": "Question 3 · Select the correct answer",
     "marks": "20 marks · 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "1- ............ is the widely used and preferred software method of evaluation.",
       "o": [
        "Lean",
        "ISO 9000",
        "6 Sigma",
        "CMM"
       ],
       "a": 3,
       "why": "The Capability Maturity Model is the standard framework for assessing the maturity of a software process (L7). The final 2025/26 asked the same question.",
       "ow": [
        "Lean removes waste from a workflow (L10). It does not evaluate a software process.",
        "ISO 9000 is a set of 20 documented quality elements for any organization, not the preferred method for evaluating software (L7).",
        "Six Sigma reduces variation and defects with statistics (L8). It does not rate a software process.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "2- Which type of software maintenance is performed to fix bugs and errors discovered after the product is released?",
       "o": [
        "Adaptive",
        "Preventive",
        "Perfective",
        "Corrective"
       ],
       "a": 3,
       "why": "Corrective maintenance takes existing code and corrects a fault (L9). The slide labels it \"Bug Fixing\".",
       "ow": [
        "Adaptive follows changes in the environment, such as a new operating system (L9).",
        "Preventive acts before the problem appears (L9).",
        "Perfective adds features or improves performance (L9).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "3- Upgrading a software application to make it compatible with a new version of an operating system is an example of:",
       "o": [
        "Adaptive Maintenance",
        "Corrective Maintenance",
        "Perfective Maintenance",
        "Preventive Maintenance"
       ],
       "a": 0,
       "why": "The environment changed and the software follows it. OS updates are the slide's own example of adaptive maintenance (L9).",
       "ow": [
        null,
        "Nothing is broken here: corrective fixes a fault (L9).",
        "The user did not ask for a new feature or more speed, so it is not perfective (L9).",
        "Preventive works on future problems, not on a new operating system that already arrived (L9)."
       ]
      },
      {
       "type": "mcq",
       "q": "4- Perfective maintenance is mainly concerned with:",
       "o": [
        "Enhancing system performance, execution speed, or adding new features.",
        "Porting code to a new computer hardware platform.",
        "Fixing hidden software crashes.",
        "Restructuring code to make it easier to read without changing its functionality."
       ],
       "a": 0,
       "why": "Perfective maintenance implements new or changed user requirements and improves the quality of the software (L9): features, speed and efficiency.",
       "ow": [
        null,
        "Porting to new hardware is adaptive: the environment changed (L9).",
        "Fixing crashes is corrective, or preventive if the fault is still hidden (L9).",
        "Tempting, because the slide also lists restructuring under perfective. But the main concern is enhancement, which is the first choice."
       ]
      },
      {
       "type": "mcq",
       "q": "5- What is the main focus of Preventive Maintenance?",
       "o": [
        "Fixing immediate runtime errors.",
        "Redesigning the entire user interface.",
        "Modifying software to detect and correct latent faults before they become actual errors.",
        "Moving data from legacy databases to cloud storage."
       ],
       "a": 2,
       "why": "Preventive maintenance anticipates future problems and improves maintainability (L9). A latent fault is one that exists but has not caused an error yet.",
       "ow": [
        "Errors that already happen are corrective work (L9).",
        "A new interface is an enhancement, so it is perfective (L9).",
        null,
        "Moving to a new platform is adaptive (L9)."
       ]
      },
      {
       "type": "mcq",
       "q": "6- Which stage of SDLC typically consumes the maximum cost and effort?",
       "o": [
        "Testing",
        "Coding",
        "Maintenance",
        "Design"
       ],
       "a": 2,
       "why": "Maintenance takes 40–70% of the life-cycle cost, and 67% in the slide's pie chart (L9). The midterm printed this question with the four maintenance types as choices. Here the choices are real SDLC stages, so the answer is clear.",
       "ow": [
        "Unit testing is 7% and integration 8% in the slide's chart (L9).",
        "Coding is only 5% (L9).",
        null,
        "Design is 6% (L9)."
       ]
      },
      {
       "type": "mcq",
       "q": "7- Which of the following is not an advantage of using Lean Six Sigma?",
       "o": [
        "Process improvement",
        "Decrease in customer satisfaction",
        "Defect reduction",
        "Product improvement"
       ],
       "a": 1,
       "why": "Customer satisfaction is the goal of both Lean (L10) and Six Sigma (L8), so losing it cannot be an advantage.",
       "ow": [
        "Improving the process is the core of DMAIC (L8).",
        null,
        "Six Sigma exists to reduce defects (L8).",
        "Fewer defects and less waste give a better product (L10)."
       ]
      },
      {
       "type": "mcq",
       "q": "8- What is the percentage accuracy in the six sigma process?",
       "o": [
        "99.8%",
        "99.99966%",
        "99.05%",
        "99.1%"
       ],
       "a": 1,
       "why": "Six Sigma allows 3.4 defects per million (L8). 3.4 ÷ 1,000,000 = 0.00034%, and 100 − 0.00034 = 99.99966%.",
       "ow": [
        "99.8% means 2,000 defects per million, far more than 3.4 (L8).",
        null,
        "99.05% means 9,500 defects per million (L8).",
        "99.1% means 9,000 defects per million (L8)."
       ]
      },
      {
       "type": "mcq",
       "q": "9- In which among the following is the Lean Six Sigma process not applicable?",
       "o": [
        "Healthcare",
        "Business administration",
        "Supply Chain",
        "Selecting the best employee of the year"
       ],
       "a": 3,
       "why": "Lean Six Sigma improves processes that repeat and can be measured (L10). Choosing the employee of the year is a one-off judgement.",
       "ow": [
        "Healthcare runs on repeated, measurable processes such as waiting times.",
        "Administrative work is made of processes that can be made faster and cleaner.",
        "The slide lists supply chain and logistics among the applications (L10).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "10- Which Phase of DMAIC is the baseline of the problem determined?",
       "o": [
        "Define",
        "Improve",
        "Analyze",
        "Measure",
        "Control"
       ],
       "a": 3,
       "why": "Measure collects data on the current state and calculates the current sigma level (L10). That starting number is the baseline, and later results are compared with it.",
       "ow": [
        "Define says what the problem is and forms the team, before any data is collected (L8).",
        "Improve comes after the baseline and the root causes are known (L8).",
        "Analyze uses the measured data to find the root causes (L8).",
        null,
        "Control compares new results with a baseline that already exists (L8)."
       ]
      },
      {
       "type": "mcq",
       "q": "11- Which Phase of DMAIC is the solution monitored for long-term stability?",
       "o": [
        "Control",
        "Measure",
        "Analyze",
        "Improve",
        "Define"
       ],
       "a": 0,
       "why": "Control keeps monitoring the process, measures continuously and corrects deviations on time, so the old problem does not come back (L8, L10).",
       "ow": [
        null,
        "Measure looks at the current state, before there is a solution (L8).",
        "Analyze searches for the root causes (L8).",
        "Improve creates and tests the solution. Watching it over time is Control (L8).",
        "Define is the first step: the problem and the team (L8)."
       ]
      },
      {
       "type": "mcq",
       "q": "12- Which of the following is true of Lean Six Sigma projects?",
       "o": [
        "They always involve the people who do the work",
        "They are exclusively focused on cost reduction",
        "They start with a solution",
        "They take a year to complete"
       ],
       "a": 0,
       "why": "DMAIC starts by forming a team (L8), and the people who do the work know where the waste and the defects are ‡. The other three choices are wrong by the lecture itself.",
       "ow": [
        null,
        "\"Exclusively\" is the trap. Cost is one gain, but the goals are customer satisfaction, less waste and fewer defects (L10).",
        "They start with the problem (Define). The solution comes only in Improve (L8).",
        "No fixed length is given: the time depends on the problem."
       ]
      },
      {
       "type": "mcq",
       "q": "13- Which of the following is true about variation?",
       "o": [
        "It is only part of manufacturing processes",
        "It decreases cycle time",
        "It increases the likelihood of failing to meet customer requirements",
        "It is one of the 8 Wastes"
       ],
       "a": 2,
       "why": "The more a process varies, the more results fall outside what the customer accepts. That is why Six Sigma reduces variation (L8).",
       "ow": [
        "Every process varies, including services and software.",
        "Variation makes a process less predictable. It does not make it faster.",
        null,
        "The 8 wastes are TIMWOODS, and variation is not one of them (L10)."
       ]
      },
      {
       "type": "mcq",
       "q": "14- Which of the 8 Wastes best describes multiple inspections and reviews of the same unit?",
       "o": [
        "Defects",
        "Overproduction",
        "Extra-Processing",
        "Inventory"
       ],
       "a": 2,
       "why": "Checking the same unit again and again is more work than the customer needs. The lecture calls this waste over-processing (L10); extra-processing is the same waste.",
       "ow": [
        "A defect is a bug in the product. Here the waste is the repeated checking (L10).",
        "Overproduction is building more than was asked for, such as features nobody requested (L10).",
        null,
        "Inventory is work that sits unfinished, such as unmerged code (L10)."
       ]
      },
      {
       "type": "mcq",
       "q": "15- ............ maintenance fixes faults found after delivery.",
       "o": [
        "Adaptive",
        "Corrective",
        "Perfective",
        "Preventive"
       ],
       "a": 1,
       "why": "Fault or bug means corrective (L9).",
       "ow": [
        "Adaptive follows a changing environment (L9).",
        null,
        "Perfective adds or improves features (L9).",
        "Preventive acts before the fault causes a failure (L9)."
       ]
      },
      {
       "type": "mcq",
       "q": "16- ............ maintenance keeps software compatible with changes in its operating environment.",
       "o": [
        "Corrective",
        "Adaptive",
        "Perfective",
        "Preventive"
       ],
       "a": 1,
       "why": "Compatible and environment are the words for adaptive. Its goal in the lecture's table is \"maintain compatibility\" (L9).",
       "ow": [
        "Corrective fixes faults (L9).",
        null,
        "Perfective follows the users' wishes, not the environment (L9).",
        "Preventive reduces future risks (L9)."
       ]
      },
      {
       "type": "mcq",
       "q": "17- ............ maintenance improves software to meet new or changed user needs.",
       "o": [
        "Corrective",
        "Adaptive",
        "Preventive",
        "Perfective"
       ],
       "a": 3,
       "why": "New or changed user requirements are the definition of perfective maintenance (L9).",
       "ow": [
        "Corrective brings the code back to its documented requirements. It adds nothing new (L9).",
        "Adaptive answers a change in the environment, not in the user's needs (L9).",
        "Preventive prepares for future problems (L9).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "18- ............ maintenance reduces the risk of future problems.",
       "o": [
        "Corrective",
        "Adaptive",
        "Perfective",
        "Preventive"
       ],
       "a": 3,
       "why": "Future means preventive. Its goal in the lecture's table is \"reduce future risks\" (L9).",
       "ow": [
        "Corrective works after the issue occurs (L9).",
        "Adaptive works when the environment changes (L9).",
        "Perfective improves features and performance (L9).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "19- ............ improves customer value by removing waste.",
       "o": [
        "Lean",
        "Six Sigma",
        "5S",
        "Kaizen"
       ],
       "a": 0,
       "why": "Lean maximizes customer value by eliminating waste (L10).",
       "ow": [
        null,
        "Six Sigma works on variation and defects (L10).",
        "5S is one tool that organizes the workplace. The whole model is Lean.",
        "Kaizen is one tool: small continuous improvements. The whole model is Lean."
       ]
      },
      {
       "type": "mcq",
       "q": "20- ............ uses data and statistics to reduce process variation and defects.",
       "o": [
        "Six Sigma",
        "Lean",
        "5S",
        "Kaizen"
       ],
       "a": 0,
       "why": "Statistics, variation and defects are the words for Six Sigma (L8). In the lecture's table: Lean removes waste, Six Sigma reduces variation (L10).",
       "ow": [
        null,
        "Lean removes waste and speeds up the flow (L10).",
        "5S organizes the workplace. It does not use statistics.",
        "Kaizen is about small continuous improvements, not statistics."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2025/2026",
   "meta": "First term · 2 hours · 60 marks · 5 questions · Code 22H211-CS-EN-T1 · Prof. Arabi Keshk, Prof. Mahmoud Gadallah",
   "note": "Transcribed from two scanned pages. There is no official key, so all answers are worked out from the lectures. Q1 #4 is ambiguous: the answer given is ISO 9000, matching the student-summary wording (\"consistent processes, reduces errors, increases customer trust\"). Q1 #12 follows the summary key (\"All answers\"). The whole paper was readable. Question 5 is printed with parts (a) and (c) only; there is no (b) on the paper.",
   "sections": [
    {
     "title": "Question 1 · Select the correct answer",
     "marks": "20 marks · 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "1- ............ is the widely used and preferred software method of evaluation.",
       "o": [
        "CMM",
        "ISO 9000",
        "6 Sigma",
        "SPICE"
       ],
       "a": 0,
       "why": "CMM is the standard framework for assessing process maturity; the summary states \"CMM is the widely used and preferred software method of evaluation\" (L7).",
       "ow": [
        null,
        "ISO 9000 is a generic set of 20 documented quality elements for any organization, not the preferred method of evaluating software processes (L7).",
        "Six Sigma is a statistical method for reducing process variation and defects (L8), not a software evaluation method.",
        "SPICE (ISO/IEC 15504) is a process-assessment initiative from 1993, but the lecture calls CMM the widely used and preferred method."
       ]
      },
      {
       "type": "mcq",
       "q": "2- ............ are maturity levels in the CMM.",
       "o": [
        "3",
        "5",
        "4",
        "6"
       ],
       "a": 1,
       "why": "Initial, Repeatable, Defined, Quantitatively Managed, Optimizing (L7).",
       "ow": [
        "Three levels is too few; CMM has five: Initial, Repeatable, Defined, Quantitatively Managed, Optimizing (L7).",
        null,
        "Four levels misses one; CMM is a five-level incremental model ending with Level 5 Optimizing (L7).",
        "There is no sixth level; 6 is the number of CMM structure components, while the maturity levels number five (L7)."
       ]
      },
      {
       "type": "mcq",
       "q": "3- There are 20 crucial elements in ............ standard.",
       "o": [
        "CMM",
        "6 Sigma",
        "ISO 9000",
        "SPICE"
       ],
       "a": 2,
       "why": "ISO 9000 has 20 key elements (management responsibility, quality systems, … statistical techniques), and each must be clearly and thoroughly documented to show compliance (L7).",
       "ow": [
        "CMM is built from 5 maturity levels and 6 structure components, not 20 elements (L7).",
        "Six Sigma is organized around DMAIC phases, not 20 elements (L8).",
        null,
        "SPICE is defined by 3 objectives for software process assessment, not 20 elements (L7)."
       ]
      },
      {
       "type": "mcq",
       "q": "4- ............ improve processes, reduce errors, and boost customer trust.",
       "o": [
        "CMM",
        "SPICE",
        "6 Sigma",
        "ISO 9000"
       ],
       "a": 3,
       "why": "ISO 9000 \"promotes continuous improvement, product reliability and international recognition\", and the summary lists \"ensures consistent processes, reduces errors and risks, increases customer trust\". Six Sigma could also be argued (customer satisfaction), but it is the answer to #5, so ISO 9000 fits best here.",
       "ow": [
        "CMM assesses and improves process maturity in five levels; the lecture does not describe it in terms of reducing errors and boosting customer trust.",
        "SPICE is a standard framework for software process assessment; it is not credited with reducing errors and building customer trust.",
        "Six Sigma does improve processes for customer satisfaction, but its defining aim (question 5) is reducing variation to zero defects; the summary links this wording to ISO 9000.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "5- ............ reduce process variation to reach zero default.",
       "o": [
        "6 Sigma",
        "SPICE",
        "CMM",
        "ISO 9000"
       ],
       "a": 0,
       "why": "L8: Six Sigma reduces process variation to 3.4 defects per million; its aim is zero defects (\"zero default\").",
       "ow": [
        null,
        "SPICE (ISO/IEC 15504) is a software process-assessment standard (L7); it does not aim at zero defects by reducing variation.",
        "CMM is a five-level maturity framework (L7), not a statistical method for reducing process variation.",
        "ISO 9000 is a set of 20 documented quality elements (L7); reducing variation to 3.4 defects per million is Six Sigma (L8)."
       ]
      },
      {
       "type": "mcq",
       "q": "6- The process is confirmed that software meets its specification.",
       "o": [
        "Verification",
        "Validation",
        "Design",
        "Requirements"
       ],
       "a": 0,
       "why": "Verification: \"are we building the product right?\", checked against the specification (L2).",
       "ow": [
        null,
        "Validation confirms the software meets the USER's requirements (\"are we building the right product?\"), not its specification (L2).",
        "Design is a development activity that defines the software structure; it is not a checking process.",
        "Requirements are what the software is checked against, not a checking process; checking against the specification is verification."
       ]
      },
      {
       "type": "mcq",
       "q": "7- The activity to ensure that an organization is providing the best product to customer.",
       "o": [
        "Quality Assurance",
        "Quality Control",
        "Code coverage",
        "Data coverage"
       ],
       "a": 0,
       "why": "QA is the organization-wide activity (processes, standards, prevention) that ensures quality products (L6). QC only screens the product.",
       "ow": [
        null,
        "QC is product-focused and reactive: it inspects the product and screens out defects, not the organization-wide assurance activity (L6).",
        "Code coverage is a white-box technique and one of the SQA metrics (L3, L6), not an organizational quality activity.",
        "Data coverage is a dynamic white-box technique that tracks data through the code (L3), not an organizational activity."
       ]
      },
      {
       "type": "mcq",
       "q": "8- The process is confirmed that software meets the user's requirement.",
       "o": [
        "Validation",
        "Verification",
        "Design",
        "Requirements"
       ],
       "a": 0,
       "why": "Validation: \"are we building the right product?\", e.g. user acceptance testing (L2).",
       "ow": [
        null,
        "Verification checks the product against its SPECIFICATION (\"are we building the product right?\"), not the user's requirements (L2).",
        "Design is a development activity that defines the software structure; it is not a checking process.",
        "Requirements are what the product is checked against, not the checking process; checking against user needs is validation."
       ]
      },
      {
       "type": "mcq",
       "q": "9- Which of the following stages do inspections come under?",
       "o": [
        "Formal review",
        "Peer review",
        "Code coverage",
        "Data coverage"
       ],
       "a": 0,
       "why": "Formal review = peer review, walkthrough, inspection (L3).",
       "ow": [
        null,
        "Peer review is one of the three formal reviews alongside inspection, not the stage that contains inspections (L3).",
        "Code coverage (statement, path, condition) is dynamic white-box testing, which runs the code; inspection is static (L3).",
        "Data coverage (data flow, sub-boundaries, error forcing) is dynamic white-box testing; inspection is a formal review (L3)."
       ]
      },
      {
       "type": "mcq",
       "q": "10- From the following, select the choice which is appropriate to standards and guidelines.",
       "o": [
        "Scalability",
        "Reliability",
        "Usability",
        "Compatibility"
       ],
       "a": 1,
       "why": "The 3 reasons for standards and guidelines: reliability, readability/maintainability, portability (L3).",
       "ow": [
        "Scalability is not one of the 3 reasons for standards and guidelines: reliability, readability/maintainability, portability (L3).",
        null,
        "Usability is not one of the 3 reasons for standards and guidelines: reliability, readability/maintainability, portability (L3).",
        "Compatibility is not on the list; the related reason is portability (code runs on different hardware and compilers) (L3)."
       ]
      },
      {
       "type": "mcq",
       "q": "11- The goal of a software tester is to find",
       "o": [
        "Bugs",
        "Fix bugs",
        "Bugs and make sure they get fixed",
        "Write code"
       ],
       "a": 2,
       "why": "The tester's role: take responsibility for bugs, track them, and convince the developers to fix them (L6).",
       "ow": [
        "Finding bugs is only half the role: the tester must also track them and convince the team to fix them (L6).",
        "Fixing bugs is debugging, done by developers; the tester finds and tracks bugs and makes sure they get fixed (L3, L6).",
        null,
        "Writing code is the developers' job; the tester's goal is to find bugs and make sure they get fixed (L6)."
       ]
      },
      {
       "type": "mcq",
       "q": "12- The program shall accept an input value of integer > 9000. Determine the test case.",
       "o": [
        "9000",
        "9001",
        "9999",
        "All answers"
       ],
       "a": 3,
       "why": "BVA/EP: 9000 = invalid boundary (must be rejected), 9001 = valid boundary, 9999 = valid value. All are useful test cases, which matches the summary key.",
       "ow": [
        "9000 is a needed test (the invalid boundary, must be rejected) but not the only one; 9001 and 9999 are also valid test cases.",
        "9001 is the valid left boundary, but it is not the only useful case; 9000 (invalid boundary) and 9999 (valid value) are also tests.",
        "9999 is a valid value from the accepted class, but 9000 (invalid boundary) and 9001 (valid boundary) are also needed tests.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "13- if (X>1) and (Y=0) then A=A/X; the statement coverage test cases are",
       "o": [
        "All answer",
        "X=3, y=1",
        "X=2, y=1",
        "X=2, y=0"
       ],
       "a": 3,
       "why": "Only X=2, Y=0 makes both parts of the AND true, so A=A/X executes.",
       "ow": [
        "With AND both parts must be true; X=3,y=1 and X=2,y=1 have Y≠0 and skip A=A/X, so not all options work.",
        "Y=1 makes (Y=0) false, so the AND fails and A=A/X never runs; statement coverage needs every statement executed.",
        "X&gt;1 holds but Y=1 makes (Y=0) false, so the AND fails and A=A/X is skipped.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "14- if (X=2) or (y>1) then A=A+1; the statement coverage test cases are",
       "o": [
        "X=2, y=0",
        "X=2, y=2",
        "X=1, y=2",
        "All answers"
       ],
       "a": 3,
       "why": "With OR, each option makes at least one part true, so A=A+1 runs in all three.",
       "ow": [
        "This works (X=2 makes the OR true), but so do the other two cases, so \"All answers\" is the complete choice.",
        "This works (both parts true), but the other cases also run A=A+1, so \"All answers\" is the complete choice.",
        "This works (y=2 &gt; 1 makes the OR true), but the other cases also run A=A+1, so \"All answers\" is the complete choice.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "15- if (X>1) and (Y=0) then A=A/X; if (X=2) or (A>1) then A=A+1; the statement coverage are",
       "o": [
        "X=3, Y=0, A=1",
        "X=0, Y=0, A=4",
        "All answers",
        "X=2, Y=0, A=4"
       ],
       "a": 3,
       "why": "X=2,Y=0,A=4: A=4/2=2, then X=2 is true so A=3, and both statements run. (A) gives A=1/3 and the second IF is false. (B) makes the first IF false.",
       "ow": [
        "First IF true: A = 1/3. Second IF: X≠2 and A=0.33 is not &gt;1, so A=A+1 is skipped; not every statement runs.",
        "X=0 makes X&gt;1 false, so A=A/X is skipped (even though A=4 later runs A=A+1).",
        "Only X=2,Y=0,A=4 runs both statements; the other two each skip one, so not all answers work.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "16- Which type of software testing refers to testing the running software?",
       "o": [
        "Requirement testing",
        "Static testing",
        "Analysis testing",
        "Dynamic testing"
       ],
       "a": 3,
       "why": "Dynamic testing = running and using the software (L2).",
       "ow": [
        "\"Requirement testing\" is not a lecture term; the lecture splits testing into static (not running) and dynamic (running) (L2).",
        "Static testing examines something that is NOT running, such as a spec or code review (L2).",
        "\"Analysis testing\" is not a lecture term; testing the running software is dynamic testing (L2).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "17- What are instructions to be followed which are not really mandatory?",
       "o": [
        "Standards and Guidelines",
        "Standards",
        "Guidelines",
        "Not all"
       ],
       "a": 2,
       "why": "Guidelines help follow standards and are not mandatory (L3).",
       "ow": [
        "Standards are mandatory rules that must be adhered to, so pairing them with guidelines is wrong (L3).",
        "Standards are the mandatory rules; the not-really-mandatory instructions are guidelines (L3).",
        null,
        "The lecture gives a direct answer: guidelines help you follow the standards and are not really mandatory (L3)."
       ]
      },
      {
       "type": "mcq",
       "q": "18- What are instructions to be followed which are mandatory?",
       "o": [
        "Guidelines",
        "Standards",
        "Standards and Guidelines",
        "Not all"
       ],
       "a": 1,
       "why": "Standards are rules that must be adhered to (L3).",
       "ow": [
        "Guidelines only help a person follow the standards and are not really mandatory (L3).",
        null,
        "Only standards are mandatory; guidelines are not really mandatory (L3).",
        "The lecture gives a direct answer: standards are rules that must be adhered to (L3)."
       ]
      },
      {
       "type": "mcq",
       "q": "19- A simple sequence to achieve method-message in Stack testing are",
       "o": [
        "create, push & pop",
        "create, insert & pop",
        "create & push",
        "create & insert"
       ],
       "a": 0,
       "why": "L4: \"a simple sequence of create, push, and pop might achieve MM testing.\"",
       "ow": [
        null,
        "A stack has push, not insert, so push is never exercised; MM needs every method call once: create, push, pop (L4).",
        "pop is never called, so one method is untested; MM testing needs create, push and pop (L4).",
        "insert is not a stack method and pop is missing; the lecture's MM sequence is create, push and pop (L4)."
       ]
      },
      {
       "type": "mcq",
       "q": "20- Formal review, Coding standard and guidelines, and Code review are phases of",
       "o": [
        "Static white box",
        "Dynamic white box",
        "Static Black box",
        "Dynamic Black box"
       ],
       "a": 0,
       "why": "These are the three parts of static white-box testing (L3).",
       "ow": [
        null,
        "Dynamic white-box covers testing the pieces, data coverage and code coverage, which run the code; reviews are static (L3).",
        "Static black-box reviews the specification (e.g. user manual) without code knowledge; these phases examine the code (L3).",
        "Dynamic black-box runs the software without knowing the code; formal and code reviews examine the code without running it (L3)."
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
       "q": "(a) Briefly discuss the levels of Capability Maturity Model (CMM).",
       "ans": "<b>Level 1 – Initial</b> (inconsistent management): processes are ad-hoc, unstructured, reactive and inconsistent; project management is unstable; no required processes.<br><b>Level 2 – Repeatable</b> (project management): basic project management (planning, requirement control, product modifications) gives repeatable success; plan and track projects, manage suppliers and configurations.<br><b>Level 3 – Defined</b> (process management): standardized processes are defined and refined across the organization; teams tailor them; organization-wide training.<br><b>Level 4 – Quantitatively Managed</b> (capability management): processes are controlled with statistical and quantitative techniques; performance is predictable; capability baselines; minimal variation.<br><b>Level 5 – Optimizing</b> (change management): continuous process improvement through incremental and innovative advances with quantitative goals; remove causes of defects.<br>Levels are climbed in order and none can be skipped.",
       "why": "L7 \"Five Levels of CMM\" plus Table 1. Mention all five names in order."
      },
      {
       "type": "written",
       "q": "(b) Briefly discuss 6 sigma methodology.",
       "ans": "Six Sigma is a statistical management methodology that reduces process variation to <b>3.4 defects per million</b> or less (aim: zero defects). It uses <b>DMAIC</b>:<br><b>Define</b>: identify the problem precisely (level, location, financial impact) and form a team.<br><b>Measure</b>: measure performance against customer requirements with statistical tools.<br><b>Analyze</b>: find the root causes, rank them by impact, categorize them.<br><b>Improve</b>: change processes to remove defects, cost and waste; test solutions on a sample.<br><b>Control</b>: continuously monitor, measure and correct deviations on time.",
       "why": "L8 DMAIC slides. You can add the principles or the belts for extra detail."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "(a) List the 20 Elements of ISO 9000 Series Standards.",
       "ans": "1 Management responsibility · 2 Quality systems · 3 Contract review · 4 Design control · 5 Documentation & data control · 6 Purchasing · 7 Customer-supplied product control · 8 Product identification & traceability · 9 Process control · 10 Inspection & testing · 11 Inspection/measuring equipment · 12 Inspection & test status · 13 Control of non-conforming product · 14 Corrective & preventive action · 15 Handling/storage/packaging/delivery · 16 Quality records · 17 Internal quality audits · 18 Training · 19 Servicing · 20 Statistical techniques.",
       "why": "L7. Mnemonic by groups: management (1–3), design/docs/buying (4–7), product and process (8–13), correction and logistics (14–15), records/audits/people (16–18), after-sale and statistics (19–20)."
      },
      {
       "type": "written",
       "q": "(b) What are the most commonly used software quality metrics?",
       "ans": "1 Code coverage · 2 Bugs per line of code · 3 Cyclomatic complexity · 4 Function point analysis · 5 Number of classes and interfaces · 6 Cohesion · 7 Coupling · 8 Order of growth · 9 Source lines of code.<br>(Metrics are rules for measuring software attributes. Product metrics measure the final product; process metrics measure the development process.)",
       "why": "L6 \"Examples of Common Metrics\"."
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "(a) Find method message and function pair of the Queue in the next figure. [Figure: New → Empty; insert: Empty→Normal, Normal→Normal, Normal→Full, Full→(error); delete: Empty→(error), Normal→Normal, Normal→Empty, Full→Normal.]",
       "ans": "<b>MM</b>: the simple sequence <b>create (new), insert, delete</b> calls every method at least once.<br><b>Function pairs</b> (same pattern as the stack, 14 pairs):<br>1. new – delete (on empty, error)<br>2. new – insert<br>3. insert (from empty) – insert<br>4. insert (from empty) – delete<br>5. insert (normal→normal) – insert (still normal)<br>6. insert (normal→normal) – insert (into full)<br>7. insert (normal→normal) – delete<br>8. insert (normal→full) – insert (error)<br>9. insert (normal→full) – delete<br>10. delete (normal→normal) – insert (still normal)<br>11. delete (normal→normal) – delete (still normal)<br>12. delete (normal→normal) – delete (into empty)<br>13. delete (into empty) – insert<br>14. delete (into empty) – delete (error)",
       "why": "The lecture's stack example with push→insert and pop→delete. The queue diagram has the same states (Empty, Normal, Full) and transitions."
      },
      {
       "type": "written",
       "q": "(b) 1- What basic elements of a web page can easily be tested with a black-box approach? 2- Why is gray-box testing possible with website testing? 3- What basic elements of a web page can easily be tested with a white-box approach?",
       "ans": "<b>1. Black-box</b>: <b>text</b> (audience, terminology, accuracy, spelling, contact info), <b>hyperlinks</b> (right destination, same/new window, obvious, e-mail links), <b>graphics</b> (load and display correctly), <b>forms</b> (positioned, correct size, accept good data, reject bad data).<br><b>2. Gray-box</b> is possible because web pages are built from HTML and scripts the tester can see (view source) while still testing from the user's side, so black-box and white-box can be mixed. Its purpose is to isolate defects related to bad design or bad implementation of the web.<br><b>3. White-box</b>: <b>dynamic content</b> (time of day, weather, stock tickers), <b>database-driven pages</b> (e-commerce catalogs), <b>programmatically created pages</b>, <b>server performance and loading</b> (millions of hits), <b>security</b> (denial of service, buffer overflow).",
       "why": "L5 sections 2, 8.3."
      }
     ]
    },
    {
     "title": "Question 5",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "(a) Write all test cases to achieve Branch and Condition coverage of the next code.<br><pre>1: PRINT \"Hello World\"\n2: IF Date$ = \"01-01-2026\" AND Time$ = \"00:00:00\" THEN\n3: PRINT \"Happy New Year\"\n4: END IF\n5: PRINT \"The date is: \"; Date$\n6: PRINT \"The time is: \"; Time$\n7: END</pre>",
       "ans": "<b>Branch coverage</b> (the IF true once, false once), 2 tests:<table><tr><th>Date$</th><th>Time$</th><th>Lines</th></tr><tr><td>01-01-2026</td><td>00:00:00</td><td>1,2,3,4,5,6,7</td></tr><tr><td>01-01-2025</td><td>11:11:11</td><td>1,2,5,6,7</td></tr></table><b>Condition coverage</b> (each condition true and false; all combinations as in the lecture), 4 tests:<table><tr><th>Date$</th><th>Time$</th><th>Lines</th></tr><tr><td>01-01-2025</td><td>11:11:11</td><td>1,2,5,6,7</td></tr><tr><td>01-01-2025</td><td>00:00:00</td><td>1,2,5,6,7</td></tr><tr><td>01-01-2026</td><td>11:11:11</td><td>1,2,5,6,7</td></tr><tr><td>01-01-2026</td><td>00:00:00</td><td>1,2,3,4,5,6,7</td></tr></table>",
       "why": "Copy of the L3 \"Test cases for a full condition coverage\" table, with the new date. Only the true/true case prints \"Happy New Year\"."
      },
      {
       "type": "written",
       "q": "(c) Design test cases for function testing and statement coverage of the triangle in the next pseudocode.<br><pre>read a,b,c;\ntype = \"scalene\";\nif (a == b or a == c or b == c) type = \"isosceles\";\nif (a == b and a == c) type = \"equilateral\";\nif (a >= b+c or b >= a+c or c >= a+b) type = \"not a triangle\";\nif (a &lt;= 0 or b &lt;= 0 or c &lt;= 0) type = \"bad inputs\";\nprint type;</pre>",
       "ans": "<b>Function (black-box) testing</b>: subdomains scalene, isosceles, equilateral, not a triangle, bad inputs:<br>Scalene: (3,4,5), (5,4,3), (4,5,3).<br>Isosceles: (5,5,8), (5,8,5), (8,5,5), (8,8,5), (8,5,8), (5,8,8).<br>Equilateral: (5,5,5).<br>Not a triangle: (6,4,2), (4,6,2), (1,2,3).<br>Bad inputs: (−1,2,4), (0,−2,5), (0,0,0).<br><b>Statement coverage</b> (lecture table with (3,4,5), (3,5,3), (0,1,0), (4,4,4)):<br>(3,4,5) → scalene; (3,5,3) → isosceles; (4,4,4) → equilateral; (0,1,0) → not-a-triangle and bad-inputs lines both run, prints \"bad inputs\".<br>Using the lecture table’s test cases, the minimal set is <b>(4,4,4) and (0,1,0)</b>, which together execute every statement A–K.<br>‡ With any inputs, fewer are enough: <b>(0,0,0)</b> alone executes every statement A–K (0==0 → isosceles and equilateral; 0 ≥ 0+0 → not a triangle; 0 ≤ 0 → bad inputs).",
       "why": "L4 triangle slides. The slide lists (1,2,4) and (3,2,5) as \"bad inputs\", but by the pseudocode they print \"not a triangle\" (no side ≤ 0), so negative/zero sides are used here."
      }
     ]
    }
   ]
  },
  {
   "title": "Practice paper (from student summaries, not an official exam)",
   "meta": "Built from the \"(SQA) True or False\" file and the \"ليلة الفاينل – MSQ\" bank · checked against the lectures",
   "note": "Practice only. Where the summary key contradicts the lectures, the lecture answer is used and the \"key\" line shows the summary's answer.",
   "sections": [
    {
     "title": "Part A · True or False",
     "marks": "practice",
     "items": [
      {
       "type": "tf",
       "q": "The year 1988–2000 followed a prevention-oriented approach.",
       "a": 0,
       "key": "Summary key: False",
       "why": "L1 table: 1988–2000 = prevention-oriented. The summary key is wrong.",
       "ow": [
        null,
        "The L1 evolution table puts 1988–2000 in the prevention-oriented period (prevent defects through early test design and planning), so the statement is true."
       ]
      },
      {
       "type": "tf",
       "q": "Software testing identifies the areas of weakness in an application or product.",
       "a": 0,
       "why": "Identifying areas of weakness is objective 4 of the six objectives of testing in L1 (with business requirements, catching bugs, stability, degree of quality and user acceptability).",
       "ow": [
        null,
        "Identifying areas of weakness is explicitly listed as objective 4 of software testing in L1, so the statement is true."
       ]
      },
      {
       "type": "tf",
       "q": "The analysis phase defines the software and the hardware requirements relevant for the software development process.",
       "a": 1,
       "why": "That is System Engineering. Analysis = feasibility, goals, performance and interface requirements (L1).",
       "ow": [
        "Defining both software and hardware requirements is the System Engineering phase of Waterfall; Analysis covers feasibility, goals, performance and interface requirements (L1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "While performing a software test, the tester should first begin with test-to-fail.",
       "a": 1,
       "why": "Start with test-to-pass, then test-to-fail (L2).",
       "ow": [
        "The lecture says to start with test-to-pass (confirm it minimally works with normal input), and only then test-to-fail (L2).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "White box testing is also known as clear box testing or glass box testing.",
       "a": 0,
       "why": "L3 lists the other names of white-box testing: glass box, structural, open box and clear box testing, because it examines the internal workings.",
       "ow": [
        null,
        "L3 gives clear box and glass box (plus structural and open box) as names for white-box testing, so the statement is true."
       ]
      },
      {
       "type": "tf",
       "q": "Black box testing is also known as glass box testing because it examines the internal code structure.",
       "a": 1,
       "why": "Black-box (behavioral) testing works without knowing the internal logic (L2); glass box is a name for WHITE-box testing, which examines the code (L3).",
       "ow": [
        "Black-box testing does not look at the code at all (L2); glass box is another name for white-box testing (L3).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The participants in a walkthrough are more than the participants in a peer review.",
       "a": 0,
       "why": "A walkthrough uses a group of 5 or 6 programmers and testers (L3).",
       "ow": [
        null,
        "A walkthrough is presented to a group of 5 or 6 programmers and testers, while a peer review involves a programmer with a few reviewers, so walkthroughs have more (L3)."
       ]
      },
      {
       "type": "tf",
       "q": "Standards are structured and must be adhered to.",
       "a": 0,
       "why": "L3: standards are rules that must be adhered to (mandatory), while guidelines are instructions that help follow them and are not really mandatory.",
       "ow": [
        null,
        "The lecture defines standards as rules that must be adhered to; it is guidelines that are not really mandatory (L3)."
       ]
      },
      {
       "type": "tf",
       "q": "Boundary value analysis can only be used for white-box testing.",
       "a": 1,
       "why": "BVA is taught as a black-box technique (L2) and can also be used in white-box testing.",
       "ow": [
        "Boundary testing is taught as a black-box technique in L2 (e.g. testing 0 and 256 for a 1–255 field), so it is not limited to white-box.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Equivalence testing divides the input domain into classes from which test cases are derived, reducing the total number of test cases.",
       "a": 0,
       "why": "The definition of equivalence partitioning (L2).",
       "ow": [
        null,
        "This is the L2 definition of equivalence partitioning: one case from each class is enough, cutting test cases without lowering quality."
       ]
      },
      {
       "type": "tf",
       "q": "Bugs found and fixed early cost more than bugs found later.",
       "a": 1,
       "why": "The cost rises from requirements (low) to production (extremely costly) (L1).",
       "ow": [
        "The reverse is true: cost rises from low at requirements to moderate at coding, very costly in testing and extremely costly in production (L1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Quality Assurance is the same as Quality Control.",
       "a": 1,
       "why": "QA is process and prevention; QC is product and detection (L2, L6).",
       "ow": [
        "QA is process-focused and preventive; QC is product-focused and corrective (detection), so they are different (L2, L6).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Dynamic content is graphics and text that vary depending on some conditions.",
       "a": 0,
       "why": "L5 defines dynamic content, the first white-box web element, as graphics and text that vary depending on conditions such as time of day, weather or stock tickers.",
       "ow": [
        null,
        "The statement repeats the L5 definition of dynamic content (time of day, weather, stock tickers), so it is true."
       ]
      },
      {
       "type": "tf",
       "q": "A maturity model can be utilized as a model for evaluation.",
       "a": 0,
       "why": "L7 says a maturity model gives structured levels of how well processes achieve outcomes and can be used for both evaluation and improvement.",
       "ow": [
        null,
        "L7 says a maturity model can be used for both evaluation and improvement, so using it for evaluation is correct."
       ]
      },
      {
       "type": "tf",
       "q": "Testing is the process of executing a program with the intent of finding errors (Myers).",
       "a": 0,
       "why": "This is Myers' definition from the destruction-oriented era (1979–1982), when tests were designed to find errors (L1, Evolution of testing).",
       "ow": [
        null,
        "This is Myers' definition, the basis of destruction-oriented testing (1979–1982) in L1, where tests are designed to find errors."
       ]
      }
     ]
    },
    {
     "title": "Part B · Multiple choice",
     "marks": "practice",
     "items": [
      {
       "type": "mcq",
       "q": "Identify the testing technique used to test how the actual code works.",
       "o": [
        "Structural testing",
        "Functional testing",
        "Static testing",
        "Black box testing"
       ],
       "a": 0,
       "why": "Structural testing is another name for white-box testing, which examines the internal workings of the actual code (L3).",
       "ow": [
        null,
        "Functional testing is black-box: it checks inputs and outputs against requirements without looking at the code (L2).",
        "Static testing examines something that is not running (e.g. a spec review); it does not test how the code actually works (L2).",
        "Black-box testing works without knowledge of the internal logic, so it cannot test how the code works (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "What testing is carried out after integrating the units to ensure that specifications are met?",
       "o": [
        "Agile testing",
        "Unit testing",
        "System testing",
        "Acceptance testing"
       ],
       "a": 2,
       "why": "System testing tests the complete system against its specifications (L2).",
       "ow": [
        "Agile testing is early, customer-focused testing within agile cycles (sprint-based validation), not a level after integration (L2).",
        "Unit testing tests the smallest components (functions or modules) before integration, not the complete system (L2).",
        null,
        "Acceptance testing is done by the user/customer to confirm business requirements; checking the integrated system against its specifications is system testing (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "Alternative name for white box testing is",
       "o": [
        "Structural analysis",
        "Gray box testing",
        "Glass box testing",
        "Functional testing"
       ],
       "a": 2,
       "why": "L3 lists the other names of white-box testing: glass box, structural, open box and clear box testing.",
       "ow": [
        "\"Structural analysis\" is not the lecture's name; white-box is called structural TESTING, glass box, open box or clear box (L3).",
        "Gray-box testing is a MIX of black- and white-box (L5), not another name for white-box.",
        null,
        "Functional testing is black-box (behavioral) testing, the opposite of white-box (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following refers to data declaration errors?",
       "o": [
        "Improper declaration of variables and constants",
        "Improper initialization",
        "Improper calculations",
        "Loop behavior errors"
       ],
       "a": 0,
       "why": "L3 definition. Calculations = computation errors; loops = control flow.",
       "ow": [
        null,
        "Uninitialized variables are checked under data reference errors (variables not properly declared or initialized); the data declaration definition is improper declaration (L3).",
        "Improper calculations are computation errors (mixed types, overflow, divide by zero) in the L3 checklist.",
        "Improper behaviour of loops and control structures is a control flow error in the L3 checklist."
       ]
      },
      {
       "type": "mcq",
       "q": "How many CMM levels are there?",
       "o": [
        "One",
        "Two",
        "Three",
        "Five"
       ],
       "a": 3,
       "why": "CMM has five maturity levels: Initial, Repeatable, Defined, Quantitatively Managed and Optimizing, climbed without skipping levels (L7).",
       "ow": [
        "One level is not a model; CMM has five levels from Initial to Optimizing (L7).",
        "Two is only up to Repeatable; CMM continues to Defined, Quantitatively Managed and Optimizing (five levels) (L7).",
        "Three stops at Defined; CMM also has Level 4 Quantitatively Managed and Level 5 Optimizing (L7).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a strategy of integration testing (from the lecture figure)?",
       "o": [
        "Bottom-up testing",
        "Static white box testing",
        "Black box testing",
        "Code review"
       ],
       "a": 0,
       "why": "The figure shows bottom-up, top-down and umbrella approach.",
       "ow": [
        null,
        "Static white-box testing (reviews, standards, checklists) examines code without running it; it is not an integration strategy (L3).",
        "Black-box testing is a general approach without code knowledge, not one of the integration strategies (bottom-up, top-down, umbrella) (L3).",
        "Code review (checklist) is part of static white-box testing, not an integration testing strategy (L3)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which type of software testing examines and reviews something that is not running?",
       "o": [
        "Dynamic testing",
        "System testing",
        "Integration testing",
        "Static testing"
       ],
       "a": 3,
       "why": "L2 defines static testing as examining and reviewing something that is not running, while dynamic testing means running and using the software.",
       "ow": [
        "Dynamic testing is the opposite: running and using the software (L2).",
        "System testing runs the complete integrated system to check it meets its specifications (L2).",
        "Integration testing runs combined modules to test the interfaces between them (L2), so the software is running.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In which testing type is the size of a collection tested (sub-boundaries)?",
       "o": [
        "Data coverage testing",
        "Code coverage testing",
        "Inspections",
        "Walkthrough"
       ],
       "a": 0,
       "why": "Data coverage includes data flow, sub-boundaries and error forcing (L3).",
       "ow": [
        null,
        "Code coverage (statement, path, condition) checks which code runs; sub-boundaries are a type of data coverage (L3).",
        "Inspections are a static formal review of code by someone other than its author, not a dynamic test of data sizes (L3).",
        "A walkthrough is a static review where the author presents the code; it does not test sub-boundaries (L3)."
       ]
      },
      {
       "type": "mcq",
       "q": "Main quality tools used by Six Sigma include:",
       "o": [
        "Kaizen and Kanban",
        "Selenium and Cypress",
        "Peer review",
        "SPICE"
       ],
       "a": 0,
       "why": "L8 tools: 5S, seven wastes, value stream mapping, visual workspace, VOC, Kaizen, Kanban, regression analysis.",
       "ow": [
        null,
        "Selenium and Cypress are web application testing tools (L5), not Six Sigma tools.",
        "Peer review is a formal review in static white-box testing (L3), not a Six Sigma tool.",
        "SPICE is a software process-assessment standard (ISO/IEC 15504, L7), not a Six Sigma tool."
       ]
      }
     ]
    }
   ]
  }
 ]
};
