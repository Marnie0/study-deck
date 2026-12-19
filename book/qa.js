// Every self-assessment and review question of the course book, solved unit by unit (one paper per unit, kind 'book').
// The units the lectures teach also feed the lecture quizzes (src "Book · Unit n"). Arabic in ar/qa.js, after the past papers, same order.
window.BOOK = window.BOOK || {};
BOOK.qa = {
 "exams": [
  {
   "kind": "book",
   "title": "Unit 1: Introduction to Software Testing",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 1",
   "note": "Lecture 1 covers this unit. The exams have copied questions from the book's self assessment, so solve these first. The answers come from the unit's text; where the book's own key contradicts it, the note on the question says so.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "6 questions",
     "items": [
      {
       "type": "tf",
       "q": "Software testing identifies the areas of weakness in an application or product.",
       "a": 0,
       "why": "This is objective number 4 in the book's list of software testing objectives (Book 1.1).",
       "ow": [
        null,
        "False would remove one of the six listed objectives; finding weak areas is part of what testing is for."
       ]
      },
      {
       "type": "tf",
       "q": "The year 1988-2000 followed prevention oriented approach.",
       "a": 0,
       "why": "The book lists 1988-2000 as Prevention Oriented: the goal of testing became to prevent errors, not just detect them (Book 1.1.1).",
       "ow": [
        null,
        "False contradicts the book's own list of periods, where no other approach is given for 1988-2000."
       ],
       "key": "The book's key says False, but section 1.1.1 says 1988-2000 is Prevention Oriented. Answered by the text."
      },
      {
       "type": "tf",
       "q": "Testing is a process of executing a program with the intent of finding errors -- was pointed out by Myers.",
       "a": 0,
       "why": "The unit's introduction quotes this definition from Myers, the author of \"The Art of Software Testing\" (Book Unit 1, Introduction).",
       "ow": [
        null,
        "False would give the quote to someone else; Millers' quote is about affirming quality, and Hetzel's is about planning, designing and executing tests."
       ]
      },
      {
       "type": "tf",
       "q": "Some compromises will be made in the requirements or design of the software to meet the delivery requirements.",
       "a": 0,
       "why": "It is the effect of an unrealistic development timeframe: under tight schedules, compromises are made in requirements or design to meet delivery (Book 1.2.1).",
       "ow": [
        null,
        "False ignores reason 3 for the occurrence of bugs, where the book says this almost word for word."
       ]
      },
      {
       "type": "tf",
       "q": "Sometimes efficient tools such as editors, compilers, and debuggers generate wrong codes which cause errors in the software.",
       "a": 1,
       "why": "The book says <b>faulty</b> tools, not efficient ones, generate wrong code that causes errors (Book 1.2.1).",
       "ow": [
        "True misses the swapped word: an efficient tool is not the one that generates wrong code, a faulty one is.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The analysis phase defines the software and the hardware requirements relevant for the software development process.",
       "a": 1,
       "why": "In the Waterfall model that is the <b>System Engineering</b> phase. Analysis conducts feasibility studies and lists performance and interfacing requirements (Book 1.3.1).",
       "ow": [
        "True mixes up two neighbouring phases: hardware and software requirements come first, in System Engineering, before Analysis.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "4 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Software testing is an ............ and ............ process to detect a mismatch, a defect or an error.",
       "o": [
        "Sequential, linear",
        "Automated, manual",
        "Incremental, iterative",
        "Destructive, preventive"
       ],
       "a": 2,
       "why": "The introduction says testing is \"an incremental and iterative process to detect a mismatch, a defect or an error\" (Book Unit 1, Introduction).",
       "ow": [
        "Sequential and linear describe development models such as Waterfall and RAD, not the testing process.",
        "These are two means of performing tests, not the nature of the process in the definition.",
        null,
        "These recall two historical periods (destruction oriented and prevention oriented), not the definition."
       ]
      },
      {
       "type": "mcq",
       "q": "Many bugs occur due to lack of ............ when a developer tries to modify software developed by another developer.",
       "o": [
        "Communication",
        "Skilled testing",
        "Time",
        "Brainstorming"
       ],
       "a": 0,
       "why": "The book gives this exact case under Communication Failure (Book 1.2.1).",
       "ow": [
        null,
        "Lack of skilled testing makes bugs go unnoticed; it is a separate reason in the list.",
        "Lack of time belongs to the Unrealistic Development Timeframe reason, about tight schedules.",
        "Brainstorming is mentioned under Poor Design Logic, as a need when designing complex software."
       ]
      },
      {
       "type": "mcq",
       "q": "The ............ of fixing a bug differs depending on the development stage at which it is detected.",
       "o": [
        "Type",
        "Definition",
        "Reason",
        "Cost"
       ],
       "a": 3,
       "why": "The later the bug is detected, the more it costs: about 1 rupee at requirements, 10 to 100 at coding and testing, thousands at the customer (Book 1.2.2).",
       "ow": [
        "The type (math, logical, resource...) depends on the cause of the bug, not on the stage where it is found.",
        "The definition of a bug is fixed by five conditions and does not change with the stage.",
        "The reason (human factor, poor design...) explains why the bug occurred, not how fixing it varies by stage.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In Test Driven Development (Agile), the ............ is not written until the test code does not clear the test case requirements test.",
       "o": [
        "Test code",
        "Functional code",
        "Requirements specification",
        "Refactored code"
       ],
       "a": 1,
       "why": "\"The actual functional code is not written until the test case requirements are met with\" (Book 1.3.5).",
       "ow": [
        "Test code is created first, before the actual code, so it is not the thing that waits.",
        null,
        "The specification is not one of the five steps of test-driven development and is not code waiting on a test.",
        "Refactoring is the last step, done after the functional code has already been written and cleared the tests."
       ],
       "key": "The sentence is worded awkwardly in the book; section 1.3.5 means that functional code waits until the test case requirements are met."
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "5 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Demonstration oriented testing was followed during which of the following period?",
       "o": [
        "1957-1978",
        "1979-1982",
        "1983-1987",
        "1988-2000"
       ],
       "a": 0,
       "why": "In this period the goal was to make sure that the software satisfies its specifications (Book 1.1.1).",
       "ow": [
        null,
        "This is the Destruction Oriented period: test cases were designed with the intent of finding errors (Myers).",
        "This is the Evaluation Oriented period: testing was integrated with analysis, design and implementation.",
        "This is the Prevention Oriented period: the goal became preventing errors."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following factors causes errors due to incorrect usage of logic or syntax?",
       "o": [
        "Communication failure",
        "Human",
        "Lack of skilled testing",
        "Unrealistic timeframe"
       ],
       "a": 1,
       "why": "Human Factor: the developer is human, so incorrect usage of logic or syntax or improper linking of files might occur (Book 1.2.1).",
       "ow": [
        "This causes bugs through missing or incorrect information between people and phases, not through syntax.",
        null,
        "This lets existing bugs go unnoticed; it does not write the wrong logic.",
        "Tight deadlines lead to compromises in requirements and design and to inadequate testing."
       ]
      },
      {
       "type": "mcq",
       "q": "Identify the task that is not performed by a software developer during software testing.",
       "o": [
        "Study and understand the requirements and prepare verification and validation test",
        "Prepare test data",
        "Plan testing",
        "Automate test cases",
        "Fix defects"
       ],
       "a": 4,
       "why": "Fixing is development work (debugging), not a testing task; the tester finds, reports and tracks defects until they are closed (Book 2.2.1).",
       "ow": [
        "This is a listed testing task: understand the requirements and prepare verification and validation test plans (Book 2.2.1).",
        "This is a listed testing task: prepare the test data and execute test cases (Book 2.2.1).",
        "This is a listed testing task: develop test plans, test scenarios and test cases (Book 2.2.1).",
        "This is a listed testing task in its own right (Book 2.2.1).",
        null
       ],
       "key": "Follows the book's key. The question says \"software developer\", but the options only make sense for a software tester: the first four are the tester's tasks listed in section 2.2.1."
      },
      {
       "type": "mcq",
       "q": "During which stage of V Model is the acceptance test plan developed?",
       "o": [
        "Requirements specifications",
        "Functional specifications",
        "System design",
        "Integration test"
       ],
       "a": 0,
       "why": "In Figure 1.3 the Acceptance Test Plan arrow starts from Requirements Specifications, because acceptance checks the business requirements (Book 1.3.3).",
       "ow": [
        null,
        "This stage produces the System Test Plan.",
        "This stage produces the Integration Test Plan.",
        "This is a test level on the right side of the V; it carries out a plan and does not create the acceptance plan."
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
       "why": "\"System testing relates to testing the system after integrating the units, to ensure that specifications are met\" (Book Table 2.1).",
       "ow": [
        "Agile testing tests the product from the customer's perspective at an early stage, as soon as code is available.",
        "Unit testing checks the smallest testable piece before any integration.",
        null,
        "Acceptance testing is done by the customer to check that the product meets the business requirements."
       ]
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "12 questions",
     "items": [
      {
       "type": "written",
       "q": "\"The general aim of testing is to affirm the quality of software systems by systematically exercising the software in carefully controlled circumstances\". Justify.",
       "ans": "This statement by <b>Millers</b> is justified because testing is a planned investigation that shows how good the software is, not random use of it.<br>• <b>Affirm the quality:</b> testing ensures the solution meets the business requirements, catches bugs, shows the system is stable and ready for use, finds areas of weakness, and establishes the degree of quality and user acceptability.<br>• <b>Systematically exercising:</b> the program is run in an incremental and iterative way with designed test cases, not by chance.<br>• <b>Controlled circumstances:</b> the inputs, conditions and expected results are known in advance, so actual behaviour can be compared with the specification and any mismatch is a defect.<br>• <b>Example:</b> for a calculator, we enter 2 + 3 and expect 5. If it shows another value, the difference proves a bug.<br>• <b>Result:</b> defects are found early, which saves time and money and gains customer satisfaction.",
       "why": "(Book 1.1), goal of testing by Millers. Marks: explain the three parts of the quote and link them to the testing objectives."
      },
      {
       "type": "written",
       "q": "\"Deve Gelperin and William C. Hetzel classified software testing based on the goals and phases\". Explain the phases.",
       "ans": "They divided the evolution of testing into <b>five periods</b>, each with its own goal:<br>• <b>Until 1956, Debugging Oriented:</b> testing and debugging were not differentiated; testing meant debugging.<br>• <b>1957-1978, Demonstration Oriented:</b> the goal was to make sure the software satisfies its specifications. In the 70s people also accepted the idea that software could be tested exhaustively.<br>• <b>1979-1982, Destruction Oriented:</b> test cases were designed with the intent of finding errors (Myers), and verification and validation activities were initiated.<br>• <b>1983-1987, Evaluation Oriented:</b> the National Bureau of Standards created guidelines for lifecycle validation, verification and testing (1983), so testing was integrated with analysis, design and implementation.<br>• <b>1988-2000, Prevention Oriented:</b> the goal became to prevent errors, not just detect them, with early test design and three phases: test planning, test analysis and test design.",
       "why": "(Book 1.1.1). One mark per period: years, name and goal, in order."
      },
      {
       "type": "written",
       "q": "What kind of bugs can you think of while testing a web page? How would you classify them?",
       "ans": "A web page can show functional, display, speed and content bugs. Using the book's six types, they can be classified like this (the web examples are general knowledge):<br>• <b>Conceptual error:</b> a misspelled keyword or wrong syntax in the code, so a button does nothing.<br>• <b>Math bug:</b> a shopping cart total is wrong because of incorrect rounding, or a page divides by zero.<br>• <b>Logical bug:</b> an infinite loop freezes the page, or a wrong condition lets an invalid login pass.<br>• <b>Resource bug:</b> a variable is used before it is initialized, or very long input overflows a buffer.<br>• <b>Co-programming bug:</b> two users book the last seat at the same moment (race condition).<br>• <b>Team working bug:</b> a link or image points to an incorrect file, or the help page does not match the site.<br>A page that is slow or hard to use is also a bug, because it affects the quality (condition 5 in the definition).",
       "why": "(Book 1.2) and (Book 1.2.1). Marks: name the six types and give a web example for each."
      },
      {
       "type": "written",
       "q": "Factors such as communication failure, unrealistic development timeframe, poor design logic, poor coding practices and lack of skilled testing are reasons for occurrence of bugs. Explain.",
       "ans": "Each factor either <b>puts</b> a bug into the software or <b>lets</b> it pass unnoticed:<br>• <b>Communication failure:</b> missing or incorrect information between phases. Example: requirements are not passed properly to the design team, so developers receive a wrong design. It also happens when a developer modifies another developer's code.<br>• <b>Unrealistic timeframe:</b> tight schedules and limited resources force compromises in requirements or design, giving inefficient design, improper development and inadequate testing.<br>• <b>Poor design logic:</b> complex software needs R&amp;D and brainstorming. Not understanding the technical feasibility of components, products or techniques causes bugs.<br>• <b>Poor coding practices:</b> inefficient code, misspelled keywords or incorrect validation of variables. Faulty editors, compilers and debuggers may also generate wrong code.<br>• <b>Lack of skilled testing:</b> drawbacks in the testing process make bugs go unnoticed.<br>The book adds two more reasons: the <b>human factor</b> and last-minute <b>change requests</b>.",
       "why": "(Book 1.2.1), Reasons for Occurrence of a Bug. One mark per factor with how it causes the bug."
      },
      {
       "type": "written",
       "q": "Bugs detected at different levels of software development life cycle have different effects on the cost incurred in resolving them. Explain.",
       "ans": "The <b>later</b> a bug is detected, the <b>higher</b> the cost of fixing it, because more people, time and rework are involved:<br>• <b>Requirement stage:</b> only some time to rewrite the requirements; easily detected and fixed.<br>• <b>Coding stage:</b> the developer spends some time debugging, but understands the problem, so it is resolved easily.<br>• <b>Integration stage:</b> the wrong part of the code or configuration must first be found; developers and system engineers are involved.<br>• <b>Testing stage:</b> an iterative process with the developer, system engineer and project manager. Bugs are tracked and prioritized, so cost rises and delivery is delayed.<br>• <b>Production stage:</b> customers are involved too. It takes huge time and investment, and the organization's reputation suffers.<br><b>Example from the book:</b> a bug costing 1 rupee at the requirements costs 10 to 100 rupees at coding and testing, and from a few thousand to a few lakhs if the customer finds it.",
       "why": "(Book 1.2.2). Marks: the five stages in order, who is involved, and the rupee example."
      },
      {
       "type": "written",
       "q": "Is there any difference between the water fall model and the spiral model? Discuss.",
       "ans": "Yes. The <b>Waterfall</b> model is <b>sequential</b>, while the <b>Spiral</b> model is <b>iterative</b> and was made to overcome Waterfall's drawbacks.<br>• <b>Phases:</b> Waterfall has system engineering, analysis, design, coding, testing and maintenance, each done in order. Spiral has planning, risk analysis, design engineering and customer evaluation (testing), repeated in cycles.<br>• <b>Risk:</b> Spiral has a special risk analysis phase; Waterfall has none.<br>• <b>Prototypes:</b> Spiral builds two to three prototypes before the final product; Waterfall gives one product at the end.<br>• <b>Customer feedback:</b> in Spiral the customer comments in every cycle; in Waterfall testing comes late.<br>• <b>Errors:</b> in Waterfall, defects of one phase pass to the next, causing delays and additional cost. In Spiral they are dealt with when the phase is repeated.<br>• <b>Drawback of Spiral:</b> the iterations take a lot of time, which can increase cost.",
       "why": "(Book 1.3.1) and (Book 1.3.2). Marks: sequential against iterative, risk analysis, prototypes, customer feedback, drawback of each."
      },
      {
       "type": "written",
       "q": "In V model, test cases are developed at every stage of software development. Explain.",
       "ans": "Yes. The V model incorporates testing into the <b>entire development life cycle</b>. The left side of the V is development, the right side is testing, and each development stage prepares the tests of the level opposite it:<br>• <b>Requirements specifications → Acceptance test plan:</b> the customer checks that the product meets the business requirements.<br>• <b>Functional specifications → System test plan:</b> checks the whole system, including its performance in a production setting.<br>• <b>System design → Integration test plan:</b> checks errors in the interfaces between modules.<br>• <b>Unit design → Unit test cases:</b> check the faults that occur when writing code, in each module.<br>Then the code is written, and the tests are run from the low level up to the high level.<br><b>Benefit:</b> testers verify and validate the specification early, which reduces defects and builds in quality.<br><b>Drawback:</b> it is not suitable when the requirements are not fully documented.",
       "why": "(Book 1.3.3), Figure 1.3. Marks: the four pairs (a small V drawing helps), the benefit and the drawback."
      },
      {
       "type": "written",
       "q": "Explain how you will carry out software development process using RAD model.",
       "ans": "<b>Rapid Application Development (RAD)</b> is a linear sequential model with an extremely short development cycle that uses <b>reusable components</b> and <b>prototypes</b>. I would carry it out in four phases:<br>• <b>Requirements planning:</b> gather the project requirements and plan the project outline.<br>• <b>Design phase:</b> prepare a design or model (prototype) of the system, listing all the requirements and the changes from the previous phase.<br>• <b>Construction phase:</b> use RAD tools to build the first prototype and check it against the customer's requirements. If the customer is not satisfied, change the model and build another prototype, until the customer is completely satisfied.<br>• <b>Testing and handover:</b> testing takes little time because the reused components were already tested in other projects. Then the product is implemented and used by the customer.<br><b>When to use it:</b> small projects with well-understood requirements. It does not fit complex projects, and a missing reusable component can make the whole project fail.",
       "why": "(Book 1.3.4). Marks: the four phases in order, the prototype loop, reuse, and the two disadvantages."
      },
      {
       "type": "written",
       "q": "In Agile model, the customers, developers, and testers constantly interact with each other during the entire development process. Discuss.",
       "ans": "This is true: the control mechanism of Agile is <b>feedback from people</b>, so all three groups work together in every release.<br>• <b>Customers</b> give feedback on each small release, and changes are handled quickly and smoothly.<br>• <b>Developers</b> break the work into small pieces and build on the functions of the previous release.<br>• <b>Testers</b> know the requirements being developed, so they easily find any gap between the software and the requirements. Every release is thoroughly tested before it goes out.<br>• <b>How it works:</b> software is developed in <b>incremental rapid cycles</b> with small releases, not sequentially.<br>• <b>Example, Extreme Programming (XP):</b> programmers work in pairs; one writes the code and the other reviews it and acts as a tester. In <b>test-driven development</b>, test cases are written before the actual code.<br>• <b>Benefit:</b> bugs and misunderstandings are found early, which suits complex projects with continuous changes.",
       "why": "(Book 1.3.5). Marks: feedback, incremental releases, the role of each group, XP as the example."
      },
      {
       "type": "written",
       "q": "Do you think that all bugs found during software testing will not be fixed? Discuss.",
       "ans": "Not all bugs found will be fixed. Most are, but some are left <b>on purpose</b>, after a risk-based decision. This is <b>testing Axiom 5</b>: \"Not all bugs found will be fixed\". The reasons are:<br>• <b>There's not enough time:</b> there are many features, few people and strict schedules.<br>• <b>It's really not a bug:</b> a feature may be mistaken for a bug.<br>• <b>It's too risky to fix:</b> fixing one bug might cause other bugs to appear, especially just before the release.<br>• <b>It's just not worth it:</b> bugs that affect only fringe features are dismissed.<br>So testers need good judgment to prioritize: bugs that cause financial loss, loss of security or danger to life must be fixed first. <b>Example:</b> a wrong total in a banking application is fixed at once, while a slightly misplaced icon on a rarely used screen may wait for the next version.",
       "why": "(Book 2.3, Axiom 5); the question is in Unit 1 but the reasons are in Unit 2. Marks: the four reasons plus prioritizing by risk."
      },
      {
       "type": "written",
       "q": "Case study: In 1994 Dr. Thomas Nicely found that the Intel Pentium gave wrong results in floating point division (4195835 / 3145727 gave 1.33374 instead of 1.33382). Intel first ignored him, then said the error was rare and offered to replace chips only for some users; after public criticism it apologized and replaced the chip for any owner who asked, spending more than $400 million. Is Intel right in their approach to customers? How did they win customers' confidence?",
       "ans": "<b>No, Intel's first approach was wrong.</b><br>• It <b>ignored</b> Dr. Nicely's report and gave him no proper response.<br>• It played the bug down, saying an error was likely only once in nine billion random divisions, although the output was wrong <b>every time</b> for such values.<br>• It offered to replace chips only for those who could explain why they needed high accuracy. Experts, the public and the media criticized this.<br><b>How Intel won back confidence:</b><br>• It announced <b>free replacement</b> for any owner who asked.<br>• It <b>apologized</b> to customers and the public.<br>• It spent more than <b>$400 million</b> on replacing bad chips.<br>• It now <b>reports all known problems</b> on its official website and monitors customer feedback carefully and regularly.<br><b>Lesson:</b> a bug found by the customer costs the most, in money and in reputation. Admitting it early is cheaper than hiding it.",
       "why": "Case study before (Book 1.4), with the cost of bugs from (Book 1.2.2). Marks: what was wrong, the steps that restored trust, the lesson."
      },
      {
       "type": "written",
       "q": "Case study: In 1994 Dr. Thomas Nicely found that the Intel Pentium gave wrong results in floating point division (4195835 / 3145727 gave 1.33374 instead of 1.33382). Intel first ignored him, then said the error was rare and offered to replace chips only for some users; after public criticism it apologized and replaced the chip for any owner who asked, spending more than $400 million. Explain the kind of bug faced by Intel. What method would you suggest to overcome the bug?",
       "ans": "It was a <b>math bug</b>: a lack of precision in arithmetic values, in the chip's <b>floating point division</b> unit. 4195835 / 3145727 gave 1.33374 instead of 1.33382, a relative error of about 0.006%.<br><b>Methods to overcome it:</b><br>• <b>Fix the design and replace the chips:</b> the bug is in hardware, so every faulty processor needs replacing. Until then, software can avoid the faulty division (general knowledge).<br>• <b>Compare with a trusted result:</b> run the same divisions on another processor, as Dr. Nicely did with the 486, and compare with the theoretical values.<br>• <b>Test more inputs:</b> use boundary values and large sets of random values with automated tools, since not all inputs can be tested.<br>• <b>Test early:</b> use the V model, where tests are planned from the requirements and design stages, because a bug found in production costs the most.<br>• <b>Listen to customers:</b> record, prioritize and answer every bug report.",
       "why": "Case study before (Book 1.4); math bugs in (Book 1.2.1), V model in (Book 1.3.3). Marks: name the type with the reason, then practical methods."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "1 questions",
     "items": [
      {
       "type": "written",
       "q": "Browse the web and collect information pertaining to some of the famous bugs encountered during a project and the reasons for their occurrence.",
       "ans": "• <b>Ariane 5 rocket (1996)</b>: a 64-bit number was converted to a 16-bit integer and overflowed. The code was reused from Ariane 4 without testing it on the new flight data. The rocket was destroyed about 40 seconds after launch.<br>• <b>Mars Climate Orbiter (1999)</b>: one team's software sent values in pound units, the other expected metric units. The spacecraft was lost. Reason: <b>communication failure</b> between teams.<br>• <b>Therac-25 (1985 to 1987)</b>: a radiation machine gave patients huge overdoses because of a race condition in its software, and some died. Reason: poor design and poor testing.<br>• <b>Patriot missile (1991)</b>: a small rounding error in the clock grew while the system ran for many hours, so it missed an incoming missile and 28 soldiers died.<br>• <b>Intel Pentium (1994)</b>: missing entries in a division table gave wrong results in some divisions (the case study of this unit).<br><b>In an exam</b>: name two or three, and link each to a reason from 1.2.1: communication failure, poor design logic, poor coding practices, lack of skilled testing.",
       "why": "The book gives the task without an answer (Unit 1, after 1.2.1), so the examples are general knowledge; the reasons are the ones listed in 1.2.1."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 2: Fundamentals of Software Testing",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 2",
   "note": "Lecture 2 covers this unit. The exams have copied questions from the book's self assessment, so solve these first. The answers come from the unit's text; where the book's own key contradicts it, the note on the question says so.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "5 questions",
     "items": [
      {
       "type": "tf",
       "q": "The test strategy views the test event at high level, concentrates on the objectives of the test event, the techniques that can be used and the resources that are required.",
       "a": 0,
       "why": "This is the book's description of a test strategy, almost word for word (Book 2.1).",
       "ow": [
        null,
        "False would fit only if it described a test case, which is the smallest unit of testing; the strategy is the high-level view."
       ]
      },
      {
       "type": "tf",
       "q": "During the process of automation testing, the possibility of recurrence of a bug several times can actually have an impact on the time taken for testing the software.",
       "a": 1,
       "why": "The book gives this as limitation number 1 of <b>manual</b> testing, not of automation testing (Book 2.1.3).",
       "ow": [
        "True moves a limitation of manual testing to automation, which actually reduces the time needed for repetitive tests.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "In white box testing, as the tester has the knowledge of internal coding, it is very easy to develop test cases to test the software effectively.",
       "a": 0,
       "why": "This is advantage number 1 of white box testing (Book 3.1.2).",
       "ow": [
        null,
        "False would describe black box testing, where the tester does not know the internal code and relies on the specifications."
       ]
      },
      {
       "type": "tf",
       "q": "While performing a software test, the tester should first begin the test with test to fail and check whether the software works fine without any bugs.",
       "a": 1,
       "why": "The tester begins with <b>test-to-pass</b>; only after the software clears it comes test-to-fail (Book 3.2.1).",
       "ow": [
        "True reverses the order: there is no point pushing the software to extremes before its normal functions work.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The tester enters erratic or irrelevant data and checks the response of the software while performing mutation testing.",
       "a": 1,
       "why": "That is <b>bad data</b> testing. Mutation testing makes minor modifications in the program's source code (Book 3.2.3, 3.2.5).",
       "ow": [
        "True confuses changing the input with changing the code; mutation changes the code, not the data.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "4 questions",
     "items": [
      {
       "type": "mcq",
       "q": "During functional testing, the tester checks only the ............ of the software and will not check the actual code.",
       "o": [
        "Source code",
        "Behavior",
        "Syntax",
        "Structure"
       ],
       "a": 1,
       "why": "In functional testing \"the tester checks only the behavior of the software and will not check the actual code\" (Book 2.1.1).",
       "ow": [
        "Checking the source code is structural (white box) testing, which the sentence itself excludes.",
        null,
        "Syntax is checked by static testing of the code, for example with a syntax check.",
        "The structure of the code is the target of structural testing, the opposite type."
       ]
      },
      {
       "type": "mcq",
       "q": "Static testing is performed to check the bugs in the software using the ............ of the respective software.",
       "o": [
        "Executable form",
        "Expected output",
        "Testing tool",
        "Source code"
       ],
       "a": 3,
       "why": "In static testing the developer checks the code, line by line, without executing the program (Book 2.1.2).",
       "ow": [
        "Using the executable form is dynamic testing, where the program is run.",
        "Comparing with expected output needs running the program, so it belongs to dynamic testing.",
        "A testing tool runs tests in automated testing; static testing may use tools, but what it examines is the code.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "............ testing is also called as glass box testing.",
       "o": [
        "White box",
        "Black box",
        "Manual",
        "Dynamic"
       ],
       "a": 0,
       "why": "\"White box testing is also called as glass box testing\"; another name is structural testing (Book 3.1.2).",
       "ow": [
        null,
        "Black box testing is also called functional or behavioral testing; the inside is hidden.",
        "Manual testing means people run the tests without tools; it says nothing about seeing the code.",
        "Dynamic testing means running the program; it can be black box or white box."
       ]
      },
      {
       "type": "mcq",
       "q": "Developing efficient ............ is very essential during testing.",
       "o": [
        "Source codes",
        "Axioms",
        "Test cases",
        "Testing tools"
       ],
       "a": 2,
       "why": "The book says developing efficient test cases is very essential, because finding the bugs depends on them (Book 3.1.1).",
       "ow": [
        "Writing the source code is the developer's work, not part of testing.",
        "Axioms are self-evident facts about testing; they are accepted, not developed.",
        null,
        "Tools are normally purchased from a vendor, and they still need test cases to run."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "3 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Identify the testing technique that is used to test how the actual code works.",
       "o": [
        "Structural testing",
        "Functional testing",
        "Static testing",
        "Black box testing"
       ],
       "a": 0,
       "why": "Test cases developed to check the actual structure of the program code are structural (white box) testing (Book 2.1.1).",
       "ow": [
        null,
        "Functional testing checks only the behavior: outputs for given inputs, without looking at the code.",
        "Static testing analyses the program without executing it, so it does not test how the code works when it runs.",
        "Black box testing is another name for functional testing; the code is hidden from the tester."
       ]
      },
      {
       "type": "mcq",
       "q": "What testing is performed to check the response of the system for predefined inputs?",
       "o": [
        "Static testing",
        "Dynamic structural testing",
        "Dynamic testing",
        "Structural testing"
       ],
       "a": 2,
       "why": "\"Dynamic testing is performed to check the response of the system for predefined inputs\" (Book 2.1.2).",
       "ow": [
        "Static testing mainly checks the correctness and logic of the code without running it, so there is no response to observe.",
        "This runs the program but aims at the internal code paths, not simply at the system's response.",
        null,
        "Structural testing checks the actual structure of the code, not the response."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following would be an optional skill of a tester?",
       "o": [
        "Be explorative",
        "Be sharp",
        "Be tactful and diplomatic",
        "Be knowledgeable in programming language"
       ],
       "a": 3,
       "why": "It is not in the book's list of ten qualities, so it is optional for a tester in general (Book 2.2.2).",
       "ow": [
        "This is a listed quality: be explorative in approach to venture unknown situations (Book 2.2.2).",
        "This is a listed quality: be sharp enough to observe the small changes (Book 2.2.2).",
        "This is a listed quality, needed when telling developers where the software lacks (Book 2.2.2).",
        null
       ],
       "key": "Follows the book's key. It is optional for testers in general, but section 3.1.2 says a white box tester must know the language and logic of the software."
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "9 questions",
     "items": [
      {
       "type": "written",
       "q": "How does test strategy differ from the test technique? Substantiate how planning a strategy helps in efficient testing.",
       "ans": "A <b>test strategy</b> says <b>what</b> we want to achieve and with which resources; a <b>test technique</b> says <b>how</b> we search for the bugs.<br>• <b>Test strategy:</b> a concise statement that describes how the objectives of testing are met. It views the test event at a high level: objectives, techniques and resources.<br>• <b>Test technique:</b> a process that ensures the application functions in a structured way. It targets a specific area of the software to find bugs. Examples: structural or functional, static or dynamic, manual or automated.<br><b>Planning a strategy helps because it:</b><br>• gets the stakeholders to agree on goals and objectives<br>• manages expectations<br>• identifies the types of tests needed at all levels<br>• makes testing more organized and sets a framework for every stage of the project<br>• helps in choosing the suitable technique and tools<br><b>Example:</b> the strategy for a login page may be \"test every release automatically\"; the technique is black box testing with valid and invalid passwords.",
       "why": "(Book Unit 2, Introduction) and (Book 2.1). Marks: both definitions, the difference, then the benefits of planning."
      },
      {
       "type": "written",
       "q": "Suppose you are recruited as a tester in a software company, what qualities are you expected to exhibit?",
       "ans": "A good tester needs a <b>methodical and disciplined approach</b>, strong <b>analytical skills</b> and good <b>domain knowledge</b>. The expected qualities are:<br>• a strong <b>desire for quality</b><br>• an <b>explorative</b> approach, to venture into unknown situations<br>• a <b>creative and relentless</b> approach to discover bugs<br>• being <b>tactful and diplomatic</b> with developers when showing where the software lacks<br>• a good ability to <b>understand customer needs</b><br>• being able to <b>compromise</b> between the available resources and focus on the most likely areas of bugs when time is short<br>• good <b>judgment</b> to assess the high-risk areas of an application<br>• being <b>sharp</b> enough to observe small changes<br>• a good understanding of the <b>software development process</b><br>• technical awareness of testing <b>methods, tools and criteria</b><br><b>Example:</b> with two days left before the release of a banking application, I would test money transfer first, because it is the high-risk area.",
       "why": "(Book 2.2.2). The book lists ten qualities; each one earns marks."
      },
      {
       "type": "written",
       "q": "Do you think software testers need to be just knowledgeable in their domain? Are there any specific soft skills they are expected to exhibit?",
       "ans": "<b>No, domain knowledge alone is not enough.</b> A tester also needs technical skills and, above all, <b>soft skills</b>, because the job includes dealing with developers and customers.<br><b>Knowledge needed:</b> the domain, the software development process, and testing methods, tools and criteria.<br><b>Soft skills expected:</b><br>• <b>Tact and diplomacy:</b> telling developers about faults without offending them.<br>• <b>Creativity and persistence:</b> a relentless approach to discover bugs.<br>• <b>Explorative attitude:</b> trying unknown situations.<br>• <b>Understanding customers:</b> seeing the product as the end user does.<br>• <b>Judgment and compromise:</b> focusing on high-risk areas when time and resources are limited.<br>• <b>Sharp observation:</b> noticing small changes.<br>• <b>Professional behaviour:</b> keeping one's temper (Axiom 8), since testers are not the most popular members of a project.<br><b>Example:</b> say \"the login page crashes with an empty password, here are the steps\", not \"your code is bad\".",
       "why": "(Book 2.2.2) and (Book 2.3, Axiom 8). Marks: a clear No, then the soft skills with an example."
      },
      {
       "type": "written",
       "q": "\"The process of static test is very tedious\". Explain why.",
       "ans": "Static testing is tedious because <b>every line of the software has to be checked by the developers</b>, while the program is <b>not executed</b>.<br>• <b>No execution:</b> there is no output that points to the bug, so people must read the code and follow its logic themselves.<br>• <b>Large size:</b> complex software has a huge number of lines, so checking takes long and needs concentration.<br>• <b>Many things to check:</b> syntax, correctness and logic, through feasibility reviews and code reviews.<br><b>How the problem is reduced:</b> many <b>tools</b> have been developed that let developers perform the static test faster, such as syntax checkers.<br><b>Why we still do it:</b><br>• it is <b>preventive</b> and is completed in the verification phase<br>• it detects bugs at the earliest, so less time is needed to fix them<br>• it is <b>cost effective</b> compared to dynamic testing, which runs only after a unit, module or the entire software is complete",
       "why": "(Book 2.1.2). Marks: every line is checked without executing, tools solve it, and why it is still worth doing."
      },
      {
       "type": "written",
       "q": "Is there any difference between Verification and Validation? Discuss.",
       "ans": "Yes. <b>Verification</b> checks that we build the product in the right way; <b>validation</b> checks that the product itself is what the customer needs.<br>• <b>Question:</b> verification asks \"Are we building the product <b>right</b>?\"; validation asks \"Are we building the <b>right product</b>?\"<br>• <b>Time:</b> verification comes before the testing phase starts; validation comes after verification, when the actual product is tested.<br>• <b>Activities:</b> verification uses reviews, inspections, meetings, code reviews and specifications; validation runs the software.<br>• <b>Testing type:</b> static testing belongs to verification (preventive); dynamic testing belongs to validation (curative).<br>• <b>What is found:</b> verification discovers possible failures early; validation detects defects caused by discrepancies in functionality and specifications.<br>• <b>Quality activity:</b> quality assurance is more a verification process; quality control is more a validation process.<br><b>Example:</b> reviewing the login code is verification; running the page with a wrong password and checking the error message is validation.",
       "why": "(Book 2.4), with static and dynamic testing from (Book 2.1.2). The two questions are the part that must be written."
      },
      {
       "type": "written",
       "q": "\"Not all bugs found will be fixed.\" How would you substantiate this axiom?",
       "ans": "This is <b>Axiom 5</b>. In spite of all the effort put in to find a bug, it might not be fixed, because the team makes <b>trade-offs</b> and <b>risk-based decisions</b> for every bug. The reasons are:<br>• <b>There's not enough time:</b> projects have several features, few people for coding and testing, and stringent schedules.<br>• <b>It's really not a bug:</b> what was found may be a characteristic feature mistaken for a bug.<br>• <b>It's too risky to fix:</b> the fix might cause other bugs to appear, so last-moment changes before the release are avoided.<br>• <b>It's just not worth it:</b> bugs that affect only fringe features are dismissed.<br>So testers need <b>good judgment</b> to decide which bugs matter most.<br><b>Example:</b> one day before the release, a small alignment fault is found in a rarely used report. Changing the shared display code could break other screens, so the team records the bug and leaves it for the next version.",
       "why": "(Book 2.3, Axiom 5). One mark for each of the four reasons, plus an example."
      },
      {
       "type": "written",
       "q": "\"Automated testing uses testing tools to perform the test.\" Does this mean that there is no human intervention needed for automated testing?",
       "ans": "<b>No.</b> Only the <b>execution</b> of the tests needs no human; people are still needed before and after it.<br><b>What the tool does alone:</b> it runs the test software according to the test case, provides the inputs, checks the output against the expected output and generates a detailed report.<br><b>What people must do:</b><br>• <b>Write the test cases</b> and supply them to the tool. The book says the tools \"need initial human intervention for supplying test cases\".<br>• <b>Choose and purchase</b> the tool, and get trained on it.<br>• <b>Set up</b> the test environment and the test data.<br>• <b>Read the report</b>, decide whether each result is a real bug, and fix it.<br>• <b>Update</b> the test cases when the requirements change (general knowledge).<br><b>Compared with manual testing:</b> manual testing needs people at <b>every</b> stage, so it is slower and open to human error.<br><b>Example:</b> a tester writes a login test once, and the tool repeats it for every release.",
       "why": "(Book 2.1.3). Marks: a clear No, what the tool does, and the initial human work, mainly writing the test cases."
      },
      {
       "type": "written",
       "q": "Is quality assurance and quality control mutually exclusive quality initiatives? Which activity is closer to testing?",
       "ans": "<b>No, they are not mutually exclusive.</b> Both belong to the quality management of a project and complete each other. <b>Quality control (QC) is closer to testing.</b><br>• <b>Aim:</b> QA <b>prevents</b> defects; QC <b>detects and corrects</b> them.<br>• <b>Focus:</b> QA works on the <b>process</b>; QC evaluates the <b>product</b>.<br>• <b>Time:</b> QA runs while the product is being developed; QC is performed after it is developed.<br>• <b>Nature:</b> QA is more a verification process; QC is more a validation process.<br>• <b>Who:</b> QA is done by a manager or even a third party; QC is normally done by the testing team.<br>• <b>Activities:</b> QA has process checklists, project audits and standards development; QC has inspections, reviews and walkthroughs.<br>• <b>Principle:</b> QA is \"fit for purpose\" and \"right the first time\"; QC is \"fix the problem\".<br><b>Why QC is closer:</b> it uses unit, integration and system testing to find bugs, errors and omissions. What QC finds is then used to improve the QA process (general knowledge).",
       "why": "(Book 2.4), Quality Assurance Vs Quality Control. Marks: No, the comparison, then QC with the reason."
      },
      {
       "type": "written",
       "q": "\"Software testing is a risk-based exercise.\" Explain.",
       "ans": "This is <b>Axiom 2</b>. It is impossible to test a program completely (Axiom 1), so the tester must leave some inputs untested, and <b>every skipped input is a risk</b>. A skipped input may be the one that causes a failure, leading to financial loss, loss of security or even loss of life.<br><b>The tester has to balance:</b><br>• <b>Testing too much</b> results in high development costs.<br>• <b>Testing too little</b> can result in failure of the software, which costs the organization heavily.<br>• Missed bugs, over testing and under testing all add to the general cost.<br><b>So the best amount of testing</b> lies between the two: give the most effort to high-risk areas, and prioritize tests by the damage a failure would cause.<br><b>Example:</b> in an ATM, test withdrawal amounts and password checking in depth, and give the welcome screen colours little time.",
       "why": "(Book 2.3, Axiom 2). Marks: not all inputs can be tested, the risk of skipping, too much against too little, an example."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "1 questions",
     "items": [
      {
       "type": "written",
       "q": "Axiom 6: \"It is difficult to say when a bug is indeed a bug.\" Analyze: (a) When a problem in the software is not discovered, is it a bug? (b) Is it necessary for a bug to be observable?",
       "ans": "<b>(a) Not discovered yet</b>: the fault is in the software whether someone has seen it or not. But nobody can report or fix it, so for the testers it is <b>not yet a known bug</b>. The book calls it a <b>latent bug</b>: it can stay through more than one version, cause no damage for some time, and show itself later.<br><b>(b) Observable</b>: yes, to <b>call</b> it a bug. A bug is reported when someone sees the software behave differently from its specification or from what the user expects. A fault that cannot be seen cannot be reported, reproduced or fixed.<br><b>Example (ours)</b>: a program fails only on 29 February. The fault is in the code all year; it is observed, and reported as a bug, only on that day.<br><b>Conclusion</b>: this is why testing can show that bugs exist, but cannot prove that there are none.",
       "why": "Book Unit 2, Axiom 6 and the latent bug box under it. The book asks the two questions and does not answer them directly."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 3: Black Box Testing",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 3",
   "note": "Lecture 2 covers this unit. The exams have copied questions from the book's self assessment, so solve these first. The answers come from the unit's text; where the book's own key contradicts it, the note on the question says so.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "5 questions",
     "items": [
      {
       "type": "tf",
       "q": "The testing strategies and techniques are developed to address a particular type of need or to test certain required parameters of software.",
       "a": 0,
       "why": "Each technique targets a specific area: for example, black box testing checks features and behavior, and white box testing checks the strength and stability of the code (Book Unit 3, Introduction).",
       "ow": [
        null,
        "False would mean that one technique serves every need, but the book says organizations must choose the right one for what they want to test."
       ]
      },
      {
       "type": "tf",
       "q": "Static Black box testing consists of viewing the specification at the high and low level.",
       "a": 0,
       "why": "The book describes two static black box techniques: the High Level and the Low Level Specification Test Technique (Book 3.2).",
       "ow": [
        null,
        "False ignores that the specification is first reviewed from a high level and then checked in detail at the low level."
       ]
      },
      {
       "type": "tf",
       "q": "The testing team must strike a balance depending on the project requirement to adopt both black and white box testing to test the software.",
       "a": 0,
       "why": "Both types have pros and cons, and experts believe that carrying them out together yields better results (Book 3.1.2).",
       "ow": [
        null,
        "False would mean using one type only, and then either the internal code or the user's view stays untested."
       ]
      },
      {
       "type": "tf",
       "q": "While performing software test the tester should first begin the test with test to fail and check whether the software works fine without any bugs.",
       "a": 1,
       "why": "The tester should begin with <b>test-to-pass</b>. Once the software clears it, the tester performs test-to-fail (Book 3.2.1).",
       "ow": [
        "True reverses the book's order: normal conditions are checked first, extreme conditions second.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The tester enters erratic or irrelevant data and checks the response of the software while performing mutation testing.",
       "a": 1,
       "why": "This describes <b>bad data</b> testing. In mutation testing the tester makes minor modifications in the source code (Book 3.2.3, 3.2.5).",
       "ow": [
        "True confuses wrong input with changed code; a mutation is a change such as replacing != with ==, not a strange input.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "5 questions",
     "items": [
      {
       "type": "mcq",
       "q": "During functional testing the tester checks only the ............ of the software and will not check the actual code.",
       "o": [
        "Internal logic",
        "Code clarity",
        "Branching statements",
        "Behavior"
       ],
       "a": 3,
       "why": "Functional (black box) testing is also termed behavioral testing: it looks at outputs for selected inputs (Book 2.1.1, 3.1.1).",
       "ow": [
        "The internal logic is checked in white box testing; in functional testing the tester does not know it.",
        "Code clarity is one of the parameters that white box testing checks at source code level.",
        "Branching statements are inside the code, so they belong to white box testing.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Static black box testing is performed to check the specification using ............ and ............ techniques.",
       "o": [
        "Test to pass, test to fail",
        "High level, low level",
        "Random, mutation",
        "Data, state"
       ],
       "a": 1,
       "why": "The specification is tested with the High Level and the Low Level Specification Test Technique (Book 3.2).",
       "ow": [
        "These are dynamic black box techniques: they run the software with data.",
        null,
        "Random testing gives random inputs to the running software and mutation testing changes its code; neither reads the specification.",
        "Data testing and state testing are dynamic techniques that need the software to run."
       ]
      },
      {
       "type": "mcq",
       "q": "Developing efficient ............ is very essential during testing.",
       "o": [
        "Test cases",
        "State diagrams",
        "User manuals",
        "Guidelines"
       ],
       "a": 0,
       "why": "The tester does not know the internal working, so finding bugs depends entirely on the test cases (Book 3.1.1, 3.2).",
       "ow": [
        null,
        "State diagrams are used only in state testing, and drawing them is called a challenging task, not an essential one for all testing.",
        "A user manual is an example of a specification document that is tested, not something the tester develops.",
        "Guidelines are taken from companies, industry or government; the tester checks that they are followed."
       ]
      },
      {
       "type": "mcq",
       "q": "............ testing is used for high level black box testing.",
       "o": [
        "Glass box",
        "Mutation",
        "State based",
        "Low level specification"
       ],
       "a": 2,
       "why": "\"State based testing is used for high level black box testing of programming languages like object oriented programming\" (Book 3.2.4).",
       "ow": [
        "Glass box is another name for white box testing, the opposite of black box.",
        "Mutation testing modifies the source code, so it is not a high level black box technique.",
        null,
        "This is a static technique that checks details of the specification, such as completeness and accuracy."
       ]
      },
      {
       "type": "mcq",
       "q": "The main objective of ............ is to identify the test cases that perform same kind of testing and similar output.",
       "o": [
        "State testing",
        "Partitioning",
        "Random testing",
        "Mutation testing"
       ],
       "a": 1,
       "why": "Equivalence partitioning groups such test cases in one class, so one test case from each class is enough (Book 3.2.2).",
       "ow": [
        "State testing checks the states and transitions of the running software.",
        null,
        "Random testing gives random inputs and compares actual with expected output; it does not group test cases.",
        "The main objective of mutation testing is to check the behavior of the code after a modification."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "4 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Identify the testing technique that is used to test how the actual code works.",
       "o": [
        "Structural testing",
        "Functional testing",
        "Static testing",
        "Black box testing"
       ],
       "a": 0,
       "why": "Structural (white box) testing works with the source code and checks its logic (Book 3.1.2, 3.3).",
       "ow": [
        null,
        "Functional testing compares outputs with expected outputs and does not look at the code.",
        "Static testing means testing without executing; it can be applied to a specification, so it does not specifically test how the code works.",
        "In black box testing the tester does not know the internal logic of the software."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following testing will help to expose any ambiguities or inconsistencies in the specifications and are carried out from a user's perspective?",
       "o": [
        "White box testing",
        "Automation testing",
        "Manual testing",
        "Black box testing"
       ],
       "a": 3,
       "why": "This is advantage number 4 of black box testing (Book 3.1.1).",
       "ow": [
        "White box testing is carried out at the source code level, from the programmer's side.",
        "Automation describes running tests with a tool; it is not tied to a user's perspective or to the specifications.",
        "Manual testing means people perform the tests; the tester may act as an end user, but the book does not give it this advantage about specifications.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which dynamic testing technique's main focus is to push the software to its limit and check the bugs that occur when the software is operated under extreme conditions?",
       "o": [
        "Test to pass",
        "Test to fail",
        "Data testing",
        "State testing"
       ],
       "a": 1,
       "why": "Test-to-fail provides extreme and erroneous values to see how the software can be broken (Book 3.2.1).",
       "ow": [
        "Test to pass checks normal operation; it does not push the software to its limit or try to break it.",
        null,
        "Data testing tests the input, output and intermediate data; its boundary part touches limits, but pushing the software to break is the definition of test to fail.",
        "State testing checks the modes of the software and the transitions between them."
       ]
      },
      {
       "type": "mcq",
       "q": "Which testing is also called as Adhoc testing?",
       "o": [
        "Equivalence Partitioning",
        "Data testing",
        "Random testing",
        "Test to pass"
       ],
       "a": 2,
       "why": "The book says random testing \"is also called as Gorilla testing or Adhoc testing\" (Book 3.2.5).",
       "ow": [
        "Its other name is equivalence classing.",
        "Data testing covers boundary, sub-boundary, null and bad data; the book gives it no such name.",
        null,
        "Test to pass uses planned normal inputs, the opposite of unplanned testing."
       ],
       "key": "The key and section 3.2.5 agree. Note that Unit 9 (9.2) describes gorilla testing as one of two methods of random testing, not as another name for it."
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "9 questions",
     "items": [
      {
       "type": "written",
       "q": "Do you agree with the fact that the logical flow of the software in its different forms (states) can be tested? If so, which type of testing will you apply?",
       "ans": "<b>Yes, I agree.</b> The type to apply is <b>state testing</b> (state based testing), a dynamic black box technique.<br>• <b>State:</b> a mode or condition of the software at any given time while it is running.<br>• <b>State transition:</b> the change from one state to another.<br>• <b>State diagram:</b> a graph of all the states and transitions. It has a start state, an end state and intermediate states that represent the logical flow.<br><b>How to test:</b> check each state and each transition in the diagram, because every state is unique and each transition is a new operation.<br><b>Example 1:</b> if the program must go from A to B and from B to C, the tester checks whether it goes from A to C or from C to B. Such an incorrect transition is a bug.<br><b>Example 2:</b> in Windows Paint, choosing the air-brush changes the state from the default pencil.<br>It suits event-driven software such as GUI programs, and object oriented programs. The difficulty is that drawing the diagram can be complex.",
       "why": "(Book 3.2.4). Marks: Yes, state testing, then state, transition and diagram with an example."
      },
      {
       "type": "written",
       "q": "\"Static black box testing is more research oriented and the research helps to understand how the specification is organized and the reason behind the organization of the specification.\" Justify that high level and low level static black box testing improves quality.",
       "ans": "Both levels find bugs <b>in the specification</b>, before the software is run, so errors do not reach the design, the code or the user.<br><b>High level (view the whole specification):</b><br>• read it from the <b>customer's perspective</b> and check that nothing is omitted<br>• check that it follows <b>standards and guidelines</b>: company conventions, industry requirements, government standards, GUI and security standards<br>• compare it with competitors' products: complexity, features, quality and security<br><b>Low level (check the details):</b><br>• check <b>attributes</b>: completeness, accuracy, precision and clarity, relevance, feasibility, code-free explanation and testability<br>• look for <b>problem words</b>: always, never, obviously, etc., sometimes, fast, efficient<br><b>Example:</b> \"the page loads fast\" cannot be tested. Changing it to \"loads within 2 seconds\" makes it clear and testable.<br><b>Result:</b> a correct, clear and complete specification gives better design, better test cases and a product that meets the customer's expectations, at lower cost.",
       "why": "(Book 3.2), high level and low level specification test techniques. Marks: what each level checks, then how it raises quality."
      },
      {
       "type": "written",
       "q": "What makes you think that Test to pass is different from Test to fail? Explain.",
       "ans": "They differ in their <b>aim</b> and in the <b>inputs</b> used, although both are dynamic black box techniques.<br>• <b>Aim:</b> test-to-pass checks that the standard functions work; test-to-fail tries to break the software.<br>• <b>Conditions:</b> test-to-pass uses normal conditions; test-to-fail uses extreme conditions and pushes the software to its limit.<br>• <b>Inputs:</b> test-to-pass uses normal values; test-to-fail uses extreme and erroneous values.<br>• <b>Order:</b> test-to-pass comes <b>first</b>. Once the software clears it, test-to-fail is performed.<br><b>Example from the book:</b> a calculator finds the average of more than 1000 integer values.<br>• <b>Test-to-pass:</b> enter a few hundred values without crossing the thousand mark, and check the average.<br>• <b>Test-to-fail:</b> enter more than one thousand, then more than two thousand values. This may overload the application and shows the maximum number of values it can handle.",
       "why": "(Book 3.2.1). Marks: aim, conditions, inputs, the order, and the calculator example."
      },
      {
       "type": "written",
       "q": "\"Selecting the right testing method for testing the software is very important, since both black and white box testing methodologies have their merits\". Could you list the merits of both black box and white box testing techniques?",
       "ans": "<b>Merits of black box testing:</b><br>• Testers do not have to understand the <b>internal working</b>, and it is easy to create test cases from the end user's perspective.<br>• Testers deal mainly with the <b>GUI</b>, so test cases are developed quickly and easily.<br>• Test cases can be designed <b>as soon as the specification is complete</b>.<br>• It exposes <b>ambiguities or inconsistencies</b> in the specifications.<br><b>Merits of white box testing:</b><br>• The tester knows the internal coding, so it is easy to develop <b>effective test cases</b>.<br>• Testing at code level helps in <b>optimizing the code</b>.<br>• <b>Unnecessary lines</b> of code, which can generate hidden bugs, can be removed.<br><b>Choosing:</b> black box answers the validation question (are we building the right software?) and white box answers the verification question (are we building the software right?). Using <b>both together</b> gives better results.<br><b>Example:</b> for an ATM, black box checks the screens and menus; white box checks the code that calculates the balance.",
       "why": "(Book 3.1.1) and (Book 3.1.2), advantages lists: four for black box and three for white box."
      },
      {
       "type": "written",
       "q": "Do you believe that there is a difference between boundary condition and sub-boundary condition? Explain.",
       "ans": "<b>Yes.</b> A <b>boundary condition</b> comes from the values the user enters; a <b>sub-boundary condition</b> comes from the system itself.<br>• <b>Source:</b> a boundary is the maximum or minimum the application accepts. A sub-boundary is a value related to the <b>system hardware</b> on which the software runs.<br>• <b>Visibility:</b> boundaries matter to the end user. Sub-boundaries are not relevant to the user, but must still be tested, otherwise bugs stay unidentified.<br>• <b>How to test:</b> for boundaries, use the limits and the values just outside: minimum - 1 and maximum + 1. For sub-boundaries, use values such as <b>powers of two</b>.<br><b>Boundary example:</b> a text field accepts 1 to 255 characters. Test 1 and 255, then 254 and 256.<br><b>Sub-boundary example:</b> a byte holds 0 to 255. Pass 0, 1, 255 or 256 and check how the software responds.<br>Both are parts of <b>data testing</b>, together with nulls and bad data.",
       "why": "(Book 3.2.3). Marks: user values against system values, with one example of each."
      },
      {
       "type": "written",
       "q": "Do you agree that Equivalence partitioning reduces the number of test cases without compromising the quality of the test being carried out? Explain.",
       "ans": "<b>Yes, I agree.</b> <b>Equivalence partitioning</b> (equivalence classing) groups the test cases into classes. All test cases in one class perform the same kind of testing and give similar output, so <b>one test case from each class</b> is sufficient.<br>• <b>Why the number falls:</b> a very large set of inputs becomes a finite number of classes.<br>• <b>Why quality stays:</b> every class, <b>valid</b> (satisfies the condition) and <b>invalid</b> (does not), is still tested. Other values of the same class would only repeat the result.<br><b>Example:</b> a driving license is allowed for ages 18 to 60.<br>• Valid class: 18 to 60, test 45<br>• Invalid class 1: below 18, test 15<br>• Invalid class 2: above 60, test 65<br>So 3 test cases replace testing every age.<br><b>Guideline:</b> a range gives at least one valid and two invalid classes; a specific value, a member of a set or a Boolean gives one valid and one invalid.<br><b>Note:</b> the classes must be chosen correctly, and the boundaries tested too.",
       "why": "(Book 3.2.2). Marks: Yes, one test case per class, valid and invalid classes, and the age example."
      },
      {
       "type": "written",
       "q": "\"Developing efficient test cases is very essential during black box testing.\" Why do you think so?",
       "ans": "Because in black box testing the tester has <b>no knowledge of the internal working</b> of the software. The test cases are the only way to find bugs: the tester analyses how the <b>inputs</b> are transformed into <b>outputs</b>.<br><b>Reasons:</b><br>• It is impossible to test <b>every possible input</b>, so the few chosen must be the ones most likely to show bugs.<br>• The entire test process depends on the test cases. Weak ones let bugs go <b>undetected</b>, especially in complex parts.<br>• Efficient test cases avoid <b>unnecessary repetition</b> and save time.<br>• They compare the result with the <b>specification</b>, so they show whether the software does what it is supposed to do.<br><b>How to make them efficient:</b> equivalence partitioning, boundary values, nulls, bad data, test-to-pass and then test-to-fail.<br><b>Example:</b> a test case says inputs A and B must give output D. If the application gives C, it fails the test case, and this is a bug.",
       "why": "(Book 3.1.1) and the dynamic black box part of (Book 3.2). Marks: the internal working is unknown, not every input can be tested, and an example."
      },
      {
       "type": "written",
       "q": "Case study: A global bank with over 30 million customers used client-server applications that needed continuous upgrades, and any bug could cause heavy financial losses. A team of skilled testers, trained by subject matter experts, ran extensive black box test scenarios from the end user's perspective and suggested upgrades to the application. What was the problem that the bank faced? How was it addressed?",
       "ans": "<b>The problem:</b> the bank wanted to grow its business by keeping its customers, but its client-server software needed continuous upgrades to integrate transactions and rework navigation and usability. Bugs could cause problems in <b>availability, scalability and performance</b>, leading to severe <b>financial losses</b> and damage to the bank's <b>reputation</b>. They had to be resolved before production.<br><b>How it was addressed, with extensive black box testing:</b><br>• A team of highly skilled testers was given the task.<br>• <b>Subject Matter Experts</b> trained them on the bank's business requirements.<br>• The team developed a <b>high level test plan</b> and designed <b>business scenarios</b>.<br>• They ran the test cases in a <b>configured environment</b> from the <b>end user's perspective</b> to detect critical bugs.<br>• Based on the results, they suggested <b>upgrades</b> to the application.<br>All the concerns of the bank were addressed successfully.",
       "why": "Case study before (Book 3.3). Marks: the risk (availability, scalability, performance, losses), then the testing steps in order."
      },
      {
       "type": "written",
       "q": "Case study: A global bank with over 30 million customers used client-server applications that needed continuous upgrades, and any bug could cause heavy financial losses. A team of skilled testers, trained by subject matter experts, ran extensive black box test scenarios from the end user's perspective and suggested upgrades to the application. Do you think extensive black box testing helped the bank to resolve the issue that it was facing?",
       "ans": "<b>Yes.</b> The testing team addressed all the concerns of the bank successfully, because the test cases were <b>domain specific</b> and <b>end user oriented</b>.<br><b>Why it suited the bank:</b><br>• The risks were in what customers see and use: transactions, navigation, availability and performance. Black box testing checks exactly this <b>behavior</b>.<br>• Critical bugs were detected <b>before production</b>, where they would cost the most.<br><b>What it gave the bank:</b><br>• it <b>measured the factors</b> that affect the performance of the application<br>• it gave <b>confidence</b> in the performance before deployment<br>• it established <b>performance standards</b> and monitored critical indicators to assess any change in performance<br><b>Limit:</b> black box testing cannot test every input or focus on complex internal code, so adding <b>white box testing</b> would make the result even stronger.",
       "why": "Case study before (Book 3.3), with the disadvantages from (Book 3.1.1). Marks: Yes, the reason, and the three benefits listed in the case."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 4: White Box Testing",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 4",
   "note": "Lecture 3 covers this unit. The exams have copied questions from the book's self assessment, so solve these first. The answers come from the unit's text; where the book's own key contradicts it, the note on the question says so.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "8 questions",
     "items": [
      {
       "type": "tf",
       "q": "White box testing is also known as clear box testing or glass box testing.",
       "a": 0,
       "why": "The book lists glass box, structural, open box and clear box testing as other names, because the tester examines the internal workings (Book 4 Introduction).",
       "ow": [
        null,
        "False would be right only if the names hid the internals; clear, glass and open all say the code is visible."
       ]
      },
      {
       "type": "tf",
       "q": "Static white box testing does not require skilled testers to perform testing.",
       "a": 1,
       "why": "The tester needs knowledge of software coding and of the internal logic, so skill is required (Book 4.1).",
       "ow": [
        "True contradicts the book: without programming knowledge the tester cannot tell a path that works from one that does not.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "White box testing is an inexpensive method of testing.",
       "a": 0,
       "why": "The book calls static white box testing a cost-effective method, and says the idea that it is expensive is a misconception (Book 4.1.1).",
       "ow": [
        null,
        "False repeats the misconception the book rejects: that white box testing is time consuming, expensive and not productive."
       ],
       "key": "Debatable: the text only says this about static white box testing, and it calls it cost-effective, not cheap. The book's key is True, so answer True."
      },
      {
       "type": "tf",
       "q": "A formal review is considered to be the first net that captures the bugs.",
       "a": 0,
       "why": "Formal reviews are “the first nets that capture bugs”, since prospective defect areas are discussed in these meetings (Book 4.1.2).",
       "ow": [
        null,
        "False is wrong because the review happens before the code is run, so no later test gets to the bugs first."
       ]
      },
      {
       "type": "tf",
       "q": "The problems discovered in the review process are generally found during the preparation process and not during review.",
       "a": 0,
       "why": "Under “Prepare”, the book says the problems are generally found during preparation and not actually during the review (Book 4.1.2).",
       "ow": [
        null,
        "False would mean the meeting itself finds most problems, but the meeting mainly discusses what each participant already found."
       ]
      },
      {
       "type": "tf",
       "q": "The participants in a walkthrough are more than the participants in the peer review.",
       "a": 0,
       "why": "A walkthrough is presented to a group of five or six, more than in a peer review, so following rules becomes even more important (Book 4.1.2).",
       "ow": [
        null,
        "False reverses the comparison: the peer review is the small informal one, between the programmer and a few colleagues."
       ]
      },
      {
       "type": "tf",
       "q": "Re-inspections are conducted based on the criticality of a software bug.",
       "a": 0,
       "why": "After the rework is verified, re-inspections depend on how critical the bug that was found is (Book 4.1.2, Inspections).",
       "ow": [
        null,
        "False would mean re-inspection ignores the bug's severity, but the book makes criticality the basis for it."
       ]
      },
      {
       "type": "tf",
       "q": "Standards are structured and must be adhered to.",
       "a": 0,
       "why": "Standards are rules which must be adhered to; guidelines are only recommended (Book 4.1.3).",
       "ow": [
        null,
        "False describes guidelines, which are best practices that are preferred but not mandatory."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "6 questions",
     "items": [
      {
       "type": "mcq",
       "q": "A software tester is required to think from the ............ point of view while performing testing.",
       "o": [
        "Programmer's",
        "Hacker's",
        "Presenter's",
        "Recorder's"
       ],
       "a": 1,
       "why": "The case study shows why: abuse test cases think like an attacker and found that a hacker could reach the administrative accounts (Book 4.2, case study).",
       "ow": [
        "The programmer's role is to write the code and debug the lines reported; thinking like the author hides his own mistakes.",
        null,
        "The presenter is the one who reads the code line by line in a walkthrough; that is a review role, not a way to attack the software.",
        "The recorder is an inspection role that keeps track of the review and its rules, not a testing point of view."
       ],
       "key": "The book's key is Hacker's. The unit never writes this sentence; the closest support is the security case study. For inspections the book says user's and tester's perspective, so do not mix the two."
      },
      {
       "type": "mcq",
       "q": "White box testing is performed to ensure that the system adapts to malicious attacks and ............",
       "o": [
        "Coding guidelines",
        "Formal reviews",
        "Stubs and drivers",
        "Regular software failures"
       ],
       "a": 3,
       "why": "The system must cope with deliberate attacks and with ordinary failures (Book 4.5, answer key).",
       "ow": [
        "Guidelines are recommendations for writing code; a system does not have to survive them.",
        "Formal reviews are meetings that inspect design and code, not something that happens to a running system.",
        "Stubs and drivers are temporary code that stands in for missing modules during integration testing.",
        null
       ],
       "key": "The answer comes from the book's key; the sentence itself is not in the unit's text (the text only says white box testing validates security concerns)."
      },
      {
       "type": "mcq",
       "q": "The three phases of static white box testing are ............, ............ and ............",
       "o": [
        "Formal reviews, coding standards and guidelines, code review",
        "Statement coverage, path coverage, condition coverage",
        "Bottom up, top down, umbrella approach",
        "Reliability, readability or maintainability, portability"
       ],
       "a": 0,
       "why": "They are sections 4.1.2, 4.1.3 and 4.1.4 under static white box testing (Book 4.1).",
       "ow": [
        null,
        "These are the three types of code coverage, which is dynamic white box testing (Book 4.2.4).",
        "These are the three integration testing strategies, which are dynamic (Book 4.2.2).",
        "These are the three reasons for adhering to standards and guidelines, not phases of testing (Book 4.1.3)."
       ]
      },
      {
       "type": "mcq",
       "q": "Walkthrough is the ............ step of formal review.",
       "o": [
        "First",
        "Third",
        "Second",
        "Last"
       ],
       "a": 2,
       "why": "“Walkthroughs are the second step of the formal reviews” (Book 4.1.2).",
       "ow": [
        "The first step is the peer review, the informal “buddy” review.",
        "The third step is the inspection, which has the most structured format.",
        null,
        "The last one is the inspection, after peer reviews and walkthroughs."
       ]
      },
      {
       "type": "mcq",
       "q": "The inspectors are provided the task of reviewing the code from the ............ and ............ perspective.",
       "o": [
        "Programmer's, designer's",
        "User's, tester's",
        "Moderator's, recorder's",
        "Hacker's, customer's"
       ],
       "a": 1,
       "why": "Looking from both sides brings out different bugs in the product (Book 4.1.2, Inspections).",
       "ow": [
        "In an inspection the presenter is not even the original programmer; the author's view is what it tries to avoid.",
        null,
        "These are roles some inspectors are given to keep the review running by the rules, not perspectives for reading the code.",
        "The hacker's view belongs to security testing (abuse test cases); the book does not give it to inspectors."
       ]
      },
      {
       "type": "mcq",
       "q": "Guidelines are ............ to be followed which are not really mandatory.",
       "o": [
        "Rules",
        "Test cases",
        "Errors",
        "Instructions"
       ],
       "a": 3,
       "why": "Guidelines are “instructions which enable a person to follow a set of standards” (Book 4.1.3).",
       "ow": [
        "Rules that must be adhered to are standards, not guidelines.",
        "Test cases are inputs with expected results used to run the software; they are not advice on how to write code.",
        "Errors are what the code review checklist looks for, such as data reference or computation errors.",
        null
       ],
       "key": "The book's key is Instructions. Section 4.1.3 also calls guidelines best practices and recommendations, so either of those words means the same thing."
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "6 questions",
     "items": [
      {
       "type": "mcq",
       "q": "The alternative name for white box testing is",
       "o": [
        "Structural analysis",
        "Gray box testing",
        "Glass box testing",
        "Functional testing"
       ],
       "a": 2,
       "why": "Glass box, structural, open box and clear box testing are the other names the book gives (Book 4 Introduction).",
       "ow": [
        "This is the book's other name for static white box testing only, not for white box testing as a whole (Book 4.1.1).",
        "Gray box testing mixes black box and white box: the tester sees the code only partly (not in the unit; general knowledge).",
        null,
        "Functional testing is the usual other name for black box testing, which ignores the code."
       ],
       "key": "The book's key says Open box testing, which is not among the options. The introduction gives both open box and glass box as names, so Glass box testing is the answer."
      },
      {
       "type": "mcq",
       "q": "Which of the following stages do inspections come under?",
       "o": [
        "Peer review",
        "Formal review",
        "Code coverage",
        "Data coverage"
       ],
       "a": 1,
       "why": "The steps of formal review are peer reviews, walkthroughs and inspections (Book 4.1.2).",
       "ow": [
        "Peer review is another step beside inspections, the informal one; it does not contain them.",
        null,
        "Code coverage is dynamic: it runs tests and measures which code was executed.",
        "Data coverage is dynamic: it tracks data through the running software."
       ]
      },
      {
       "type": "mcq",
       "q": "From the following, select the choice which is appropriate to standards and guidelines",
       "o": [
        "Reliability",
        "Scalability",
        "Usability",
        "Compatibility"
       ],
       "a": 0,
       "why": "The three reasons for adhering to them are reliability, readability or maintainability, and portability (Book 4.1.3).",
       "ow": [
        null,
        "Scalability is handling a growing load; it is not one of the book's three reasons.",
        "Usability is how easy the product is to use and belongs to GUI testing, not to coding standards.",
        "Compatibility is working with other software; the reason in the book is portability, running on different hardware and compilers."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following refer to data declaration errors?",
       "o": [
        "Improper declaration of variables and constants",
        "Improper declaration and initialization while referring and using variables",
        "Improper calculations",
        "Improper behavior of loops and control structure"
       ],
       "a": 0,
       "why": "“Data declaration errors occur due to improper declaration of variables and constants” (Book 4.1.4).",
       "ow": [
        null,
        "This describes data reference errors: using or referring to variables that were not properly declared or initialized.",
        "Erroneous calculations are computation errors.",
        "This is the definition of control flow errors."
       ],
       "key": "Options (i) and (ii) look alike. Declaring it badly is a declaration error; using it while it is badly declared or not initialized is a reference error."
      },
      {
       "type": "mcq",
       "q": "In which of the following testing types, the size of the collection is tested?",
       "o": [
        "Data coverage testing",
        "Code coverage testing",
        "Error forcing testing",
        "Inspections"
       ],
       "a": 0,
       "why": "Data coverage follows the values held in variables, constants, arrays and data structures, so the size of a collection belongs to it (Book 4.2.3).",
       "ow": [
        null,
        "Code coverage checks which statements, paths and conditions were executed, not how much data is stored.",
        "Error forcing makes a variable hold a chosen value, such as zero, to see how the software handles it.",
        "Inspections are a static review of the code by inspectors; nothing is run or measured."
       ],
       "key": "The unit never uses the words size of the collection; data coverage is the closest match and is the book's key."
      },
      {
       "type": "mcq",
       "q": "Which of the following is a strategy of integration testing?",
       "o": [
        "Bottom-up testing",
        "Bing Bang testing",
        "Static white box testing",
        "Black box testing"
       ],
       "a": 0,
       "why": "The three strategies are bottom up, top down and the umbrella approach (Book 4.2.2, Figure 4.2).",
       "ow": [
        null,
        "The book does not list it among its three strategies, so it is not the expected answer here.",
        "This examines code without running it, while integration testing runs the combined modules.",
        "This is a general approach that ignores the code, not a way of combining modules."
       ],
       "key": "Other textbooks do count Big Bang as an integration strategy (general knowledge). This book names only bottom up, top down and umbrella, so choose Bottom-up."
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "17 questions",
     "items": [
      {
       "type": "written",
       "q": "Are Debugging and Dynamic white box testing one and the same? Discuss their similarities and differences.",
       "ans": "<b>No.</b> They look similar, but their goals are different.<br><b>Similarities</b><br>• Both deal with the <b>code</b> and the <b>bugs</b> in it, and they <b>overlap</b> when bugs are found.<br>• Low-level testers often use the <b>same tools</b> as programmers, e.g. a code-level debugger to watch variables and set break conditions.<br><b>Differences</b><br>• <b>Goal:</b> dynamic white box testing <b>finds</b> bugs; debugging <b>fixes</b> the bugs that were found.<br>• <b>Who:</b> the <b>tester</b> does the testing; the <b>programmer</b> does the debugging.<br>• <b>Work:</b> the tester writes test cases that demonstrate the bug and narrows it down to the suspicious lines; the programmer finds the cause and corrects it.<br>• <b>Order:</b> testing comes first and reports the bug; debugging follows.<br><b>Example:</b> a tester shows that average(0 items) crashes and points to the division line. The programmer finds that the count can be zero and adds a check.",
       "why": "Book 4.2.1. The marks are for “finds” against “fixes”, and tester against programmer."
      },
      {
       "type": "written",
       "q": "“Static white box testing is cost-effective.” Justify",
       "ans": "<b>Static white box testing</b> examines the design and code <b>without running</b> them, and it is cost-effective because it catches bugs when they are cheapest to fix.<br>• <b>Bugs are found early</b>, before the program is executed, so there is less rework later.<br>• It finds bugs that <b>dynamic white box testing cannot uncover</b>, for example code that works but breaks the standards.<br>• It gives testers <b>better ideas for test cases</b>, so later testing is more focused.<br>• It needs people and planned meetings (<b>reviews, walkthroughs, inspections</b>), not a finished program.<br>• Code that follows standards is more <b>reliable, readable and portable</b>, which lowers maintenance cost.<br>Many teams skip it because of a <b>misconception</b> that it is time consuming, expensive and not productive.<br><b>Example:</b> a reviewer notices a loop that runs one time too many. Correcting it now is one line; after release it means a bug report, debugging, retesting and a new version.",
       "why": "Book 4.1 and 4.1.1. “Early” and “not found by dynamic testing” earn the marks."
      },
      {
       "type": "written",
       "q": "“There is a big difference between inspections and the other types of reviews.” Substantiate.",
       "ans": "<b>True.</b> Inspections are the <b>most formal</b> type and follow a <b>structured format</b>; peer reviews and walkthroughs are lighter.<br>• <b>Peer review (buddy review):</b> informal; the programmer and a few colleagues review the work amongst themselves.<br>• <b>Walkthrough:</b> the programmer who <b>wrote</b> the code presents it line by line, or function by function, to a group of five or six, including a senior programmer.<br><b>What is different in an inspection</b><br>• The presenter is <b>not the original programmer</b>.<br>• The participants are called <b>inspectors</b> and review from the <b>user's and tester's</b> perspective.<br>• The code is reviewed <b>backwards</b>, from end to beginning, so that all of it is covered evenly.<br>• Some inspectors act as <b>moderators and recorders</b> to keep to the rules.<br>• The inspectors hold a <b>second meeting</b> alone to discuss the defects and the rework; the programmer fixes them and the moderator <b>verifies</b>.<br>• <b>Re-inspection</b> is done depending on how critical the bug is.",
       "why": "Book 4.1.2. Name the other two types first, then list what only inspections have."
      },
      {
       "type": "written",
       "q": "Do you think that bugs could be caught through Formal reviews? How could we bring in code efficiency through the different methods of Formal reviews?",
       "ans": "<b>Yes.</b> Formal reviews are the <b>first nets that capture bugs</b>, because the likely defect areas of the design and code are discussed before anything is run. Most problems are found while participants <b>prepare</b>.<br>A review succeeds with four elements: <b>identify problems, follow rules, prepare, write a report</b>.<br><b>How each method improves the code</b><br>• <b>Peer review:</b> colleagues quickly catch simple mistakes and suggest simpler code or an existing module to reuse.<br>• <b>Walkthrough:</b> the programmer explains every line to a group; unclear, repeated or unnecessary lines show up and get removed.<br>• <b>Inspection:</b> inspectors read the code backwards from the user's and tester's view, the programmer reworks it, and moderators verify the fix.<br>Comparing the code with <b>standards and guidelines</b> in these reviews also makes it more reliable, readable and portable.<br><b>Example:</b> in a walkthrough the team sees the same validation written in three functions, and it becomes one shared function.",
       "why": "Book 4.1.2 and 4.1.3. Say “first net”, then give one benefit for each of the three methods."
      },
      {
       "type": "written",
       "q": "“The umbrella approach testing is a combination of both bottom up and top down testing approaches.” Do you believe Umbrella approach of integration testing is useful?",
       "ans": "<b>Yes, it is useful</b>, especially for <b>GUI-based applications</b> that need an early release.<br><b>What it is:</b> it focuses on the modules with a <b>high degree of user interaction</b>.<br>• The <b>input modules</b> are integrated <b>bottom up</b>.<br>• The <b>output modules</b> are integrated <b>top down</b>.<br><b>Advantages</b><br>• <b>Early release of limited functionality</b>, so users see something working soon.<br>• <b>Reduces the need for stubs and drivers</b>, so less throwaway code is written.<br><b>Disadvantage</b><br>• It leads to <b>more regression testing</b>.<br><b>Example:</b> in a ticket booking application, the modules that read the customer's details are integrated bottom up and the screens that show the ticket top down. The team can release simple booking first, then add the rest and rerun the earlier tests each time.<br>So it is worth using when an early version matters more than the cost of the extra regression tests.",
       "why": "Book 4.2.2, strategy 3. Input is bottom up, output is top down; two advantages and one disadvantage."
      },
      {
       "type": "written",
       "q": "“In the data coverage method, the code is divided into data and states.” Explain",
       "ans": "<b>Data coverage</b> follows the data <b>completely through the software</b>. The code is looked at as two parts, as in black box testing, so white box and black box test cases are easy to map to each other.<br>• <b>Data:</b> values in variables, constants, arrays and data structures, keyboard and mouse input, files, screen output, and what is sent to modems and networks.<br>• <b>States:</b> the conditions the program moves through, i.e. the program flow.<br><b>Types of data coverage</b><br>• <b>Data flow:</b> track a variable through a small module with a debugger and watch variables.<br>• <b>Sub-boundaries:</b> internal limits where bugs are common, e.g. low RAM makes the system move data to disk.<br>• <b>Formulas and equations:</b> calculations hidden deep in the code.<br>• <b>Error forcing:</b> force a variable to a value, such as zero, to see how the software reacts.<br><b>Example:</b> in an ATM, the balance and amount are the data; “waiting for PIN”, “PIN accepted” and “dispensing cash” are states.",
       "why": "Book 4.2.3. Define data, define states, then name the four types."
      },
      {
       "type": "written",
       "q": "Justify the use of stubs and drivers in testing.",
       "ans": "<b>Stubs and drivers</b> are small <b>temporary pieces of code</b> that stand in for modules that are not developed yet, so integration testing does not have to wait.<br>• <b>Driver (bottom up testing):</b> replaces the missing <b>main module</b>. It <b>calls</b> the module under test, sends it test-case data, reads the results and verifies them.<br>• <b>Stub (top down testing):</b> replaces the missing <b>sub module</b>. It is <b>called by</b> the module under test and feeds it “fake” data.<br><b>Why use them</b><br>• Testing starts <b>early</b>, before all modules exist.<br>• A module is tested <b>in isolation</b>, so the bug is easy to locate.<br>• Test conditions are easy to create and results easy to observe, and many test values can be run quickly.<br><b>Example:</b> calcTax() is ready but the payroll main program is not: a driver calls calcTax(1000) and checks the result. If payroll is ready but calcTax() is not, a stub returns a fixed 100.<br>The cost is extra code to write, which the umbrella approach reduces.",
       "why": "Book 4.2.2 and 4.4. Driver replaces the main module (bottom up); stub replaces the sub module (top down)."
      },
      {
       "type": "written",
       "q": "“Code coverage testing is a dynamic white box testing.” Justify the same.",
       "ans": "It is <b>dynamic</b> because the tests are <b>executed</b>, and <b>white box</b> because the tester has <b>complete access to the code</b> and uses it to design the tests.<br>• The tester makes sure the tests go through the <b>entry and exit of every module</b>, <b>every line of code</b>, and the <b>logical and decision paths</b>.<br>• While the tests run, he sees which parts of the code <b>passed, failed or were never reached</b>. Static testing cannot show this because nothing runs; black box testing cannot show it because the code is hidden.<br><b>Types</b><br>• <b>Statement coverage:</b> every statement is executed at least once.<br>• <b>Path coverage:</b> all the paths are covered; its simplest form is branch coverage.<br>• <b>Condition coverage:</b> every condition takes both True and False.<br><b>Example:</b> for IF mark &gt;= 60 THEN PRINT “Pass”, running mark = 70 executes every statement, but mark = 40 is also needed to cover the false branch. The tester knows this only by seeing the code and running it.",
       "why": "Book 4.2.4. Two halves to justify: “dynamic” = executed, “white box” = access to the code."
      },
      {
       "type": "written",
       "q": "“White box testing has its disadvantages.” Do you agree?",
       "ans": "<b>Yes, I agree</b>, although its advantages are greater.<br><b>Disadvantages</b><br>• It needs <b>skilled testers with programming knowledge</b>, who are harder to find and must be trained.<br>• It is a <b>formidable task</b>: covering every path and condition of a large program takes many test cases, and many teams see it as slow and expensive.<br>• <b>Coverage can mislead.</b> Statement coverage can be complete while some branches were never tested.<br>• It tests what <b>is</b> written, so a <b>missing requirement</b> is easily overlooked (general knowledge).<br>• Test cases depend on the code, so they must be <b>updated when the code changes</b> (general knowledge).<br><b>Advantages that balance this</b><br>• Finds <b>hidden defects</b> early and helps optimize the code.<br>• Tests logic, loops, boundaries and data structures that black box testing cannot see.<br><b>Conclusion:</b> white box testing is only part of the work; use it <b>together with black box testing</b>.",
       "why": "Book 4 Introduction, 4.1.1 and 4.2.4. The book has no list of disadvantages, so these are collected from its remarks; two points are general knowledge."
      },
      {
       "type": "written",
       "q": "“Condition coverage is a complicated path of testing.” Justify with an example.",
       "ans": "<b>Condition coverage</b> is a complicated form of <b>path testing</b>: it combines <b>branch coverage</b> with the detailed conditions inside each IF. Every branch must run at least once, and every elementary condition must be both <b>True and False</b>. Each extra condition adds combinations, so the test cases grow.<br><b>Example</b><br>1: PRINT “Good Morning”<br>2: IF Date$ = “25-12-2008” AND Time$ = “00:00:00” THEN<br>3: PRINT “MERRY CHRISTMAS”<br>4: END IF<br>5: PRINT “The date is:”; Date$<br>6: PRINT “The time is:”; Time$<br>7: END<br><b>Test cases for full condition coverage</b> (date, time: lines executed)<br>• 25-12-2007, 11:11:11 (False, False): 1, 2, 5, 6, 7<br>• 25-12-2007, 00:00:00 (False, True): 1, 2, 5, 6, 7<br>• 25-12-2008, 11:11:11 (True, False): 1, 2, 5, 6, 7<br>• 25-12-2008, 00:00:00 (True, True): 1, 2, 3, 4, 5, 6, 7<br><b>Statement coverage needs 1 test case here and branch coverage 2, but full condition coverage needs 4.</b><br>Basic condition coverage = number of executed conditions / total number of conditions.",
       "why": "Book 4.2.4, type 3. The program, the four rows and the True/False pairs carry the marks."
      },
      {
       "type": "written",
       "q": "Discuss the occurrence of errors in testing and the need for code review checklist.",
       "ans": "Errors come from mistakes in declaring, using, calculating, comparing and passing data. A <b>code review checklist</b> makes sure none of these types is forgotten.<br><b>Errors found while testing</b><br>• <b>Data reference:</b> using variables or arrays not properly declared or initialized; the main cause of <b>buffer overruns</b>.<br>• <b>Data declaration:</b> wrong type, length or storage class.<br>• <b>Computation:</b> wrong results, e.g. overflow or division by zero.<br>• <b>Comparison:</b> using &lt; instead of &lt;=.<br>• <b>Control flow:</b> improper loops, e.g. a premature exit.<br>• <b>Subroutine parameter:</b> incorrect data passed to or from a subroutine.<br>• <b>Input/output:</b> file, keyboard or screen problems not handled.<br>• <b>Other checks:</b> portability, Unicode, deprecated APIs.<br><b>Need for the checklist</b><br>• Ensures the code meets the <b>design requirements</b>, in addition to the standards.<br>• Makes every review <b>complete and consistent</b>.<br><b>Sample questions:</b> Does the code do what the design specifies? Could a similar existing module be reused? Does the module have a single entry and a single exit point?",
       "why": "Book 4.1.4. List the error types with a short example each, then why the checklist is needed."
      },
      {
       "type": "written",
       "q": "Should coding standards and guidelines coexist during testing software? Justify.",
       "ans": "<b>Yes, they should coexist</b>, because each one does a job the other cannot.<br>• <b>Standards</b> are <b>rules that must be adhered to</b> (the do's and don'ts).<br>• <b>Guidelines</b> are <b>best practices and recommendations</b>, preferred but not mandatory; they help people <b>follow the standards</b>.<br><b>Why both</b><br>• Standards alone say what is required but not how best to do it; guidelines alone can be ignored, so code would vary from one programmer to another.<br>• Code can <b>run correctly and still not meet the specification standards</b>, like English that is grammatically correct but does not convey the right meaning.<br><b>Benefits</b><br>• <b>Reliability:</b> the code is more reliable and secure.<br>• <b>Readability or maintainability:</b> easier to understand and change.<br>• <b>Portability:</b> runs on different hardware and compilers.<br><b>Example:</b> standard: “every variable must be initialized when it is declared”. Guideline: “prefer short functions with one purpose”. Reviewers reject code that breaks the first and advise on the second.",
       "why": "Book 4.1.3. Define both, then the three reasons: reliability, readability or maintainability, portability."
      },
      {
       "type": "written",
       "q": "Do you believe ‘Testing the pieces’ in software is advantageous?",
       "ans": "<b>Yes.</b> “Testing the pieces” means testing small units first, then combining them step by step, instead of testing only the finished product.<br><b>Problem it solves:</b> when the whole software is tested at the end, it is hard or impossible to tell <b>which part</b> caused a failure, and one bug can <b>hide</b> others, so bugs accumulate.<br><b>The levels</b><br>• <b>Unit (module) testing:</b> the lowest level; small units are tested, bugs logged and fixed.<br>• <b>Integration testing:</b> groups of modules are tested together, bottom up, top down or with the umbrella approach.<br>• <b>System testing:</b> the complete system is tested.<br><b>Advantages</b><br>• Bugs are located <b>at a lower level</b>, which <b>reduces the cost</b>.<br>• A bug found while integrating tested units must relate to <b>how the modules interact</b>.<br>• Testing can start before the product is complete, using <b>stubs and drivers</b>.<br><b>Example:</b> in a shop website, if cart and payment each pass alone but fail together, the fault is in the data passed between them.",
       "why": "Book 4.2.2. Give the accumulation problem, unit then integration then system, and lower cost."
      },
      {
       "type": "written",
       "q": "Mention the importance of the four prominent areas of dynamic white box testing.",
       "ans": "<b>Dynamic white box testing</b> runs the software while using knowledge of its code. Its four prominent areas are:<br>• <b>1. Testing low-level pieces directly:</b> functions, procedures, subroutines or libraries (<b>APIs</b> in Microsoft). <b>Importance:</b> bugs are found in the small unit where they are, so they are easy to locate.<br>• <b>2. Testing the software at the top level, as a completed program:</b> test cases are adjusted from what we know about the code. <b>Importance:</b> the whole program is checked with better-chosen tests.<br>• <b>3. Gaining access to variables and state information:</b> <b>Importance:</b> confirms that the tests do what they were designed to do, and lets the tester <b>force</b> situations that are difficult to reach normally.<br>• <b>4. Measuring how much code, and which code, the tests “hit”:</b> <b>Importance:</b> <b>redundant</b> test cases are removed and <b>missing</b> ones added.<br><b>Example:</b> with a debugger the tester sets “free disk space” to zero (area 3) instead of really filling the disk, then checks whether the error-handling lines were executed (area 4).",
       "why": "Book 4.2, points (a) to (d). One mark for each area and one for its use."
      },
      {
       "type": "written",
       "q": "Given below is a java statement code in the correct and incorrect code. Write test cases that bring out the mistakes of the code:<br><br><b>Correct code</b><br>class TestProg {<br>public static void main(String[ ] args)<br>{<br>int mark = 76;<br>char grade;<br>if (mark &gt;= 90) {<br>grade = 'A';<br>} else if (mark &gt;= 80) {<br>grade = 'B';<br>} else if (mark &gt;= 70) {<br>grade = 'C';<br>} else if (mark &gt;= 60) {<br>grade = 'D';<br>} else {<br>grade = 'F';<br>}<br>System.out.println(\"Your Grade is:\" + grade);<br>}<br>}<br><br><b>Incorrect code</b><br>class TestProg {<br>public static void main(String[ ] args)<br>{<br>int mark = 76;<br>char grade;<br>if (mark &gt;= 90) {<br>grade = 'A'<br>} else if (mark &gt;= 80) {<br>grade = 'B';<br>} else if (mark &gt;= 70) {<br>grade = 'C'<br>} else if (mark &gt;= 60)<br>grade = 'D';<br>} else {<br>grade = 'F';<br>}<br>System.println(\"Your Grade is:\" + grade);<br>}<br>}",
       "ans": "<b>Mistakes in the incorrect code (4)</b><br>• <b>1.</b> grade = 'A' has <b>no semicolon</b>. Correct: grade = 'A';<br>• <b>2.</b> grade = 'C' has <b>no semicolon</b>. Correct: grade = 'C';<br>• <b>3.</b> else if (mark &gt;= 60) has <b>no opening brace {</b>, so the } after grade = 'D'; closes main early and the last else has no if. Correct: else if (mark &gt;= 60) {<br>• <b>4.</b> <b>System.println</b> does not exist. Correct: System.out.println(...)<br>All four are <b>compile-time errors</b>: the incorrect code never runs, so every test case below fails on it. A code review or the compiler finds them first.<br><b>Test cases</b> (one per branch, plus the boundaries; change mark each time)<br>• mark = 95: Your Grade is:A (the A line, mistake 1)<br>• mark = 90: A (boundary)<br>• mark = 89: B, mark = 80: B<br>• mark = 79: C, mark = 76: C, mark = 70: C (the C line, mistake 2)<br>• mark = 69: D, mark = 60: D (the missing brace, mistake 3)<br>• mark = 59: F, mark = 0: F (the else branch, mistake 3)<br>• <b>Any mark</b>, e.g. 76: the line “Your Grade is:C” must be printed (mistake 4)<br><b>Result:</b> the correct code passes all of them. The incorrect code gives compile errors until the four mistakes are fixed; then mark = 76 prints <b>Your Grade is:C</b>.<br>Five values, e.g. 95, 85, 76, 65, 50, are enough to cover every statement and branch.",
       "why": "Book 4.1.4 (code review) and 4.2.4 (statement and branch coverage). Checked by compiling both versions: list the four mistakes, then one test per branch with its expected output."
      },
      {
       "type": "written",
       "q": "Case study: Myway, a new company selling online, used a third-party payment system. White box testing of the modules that use the payment interfaces showed that an anonymous user could transfer money successfully, and that a hacker could reach the administrative accounts. Identify the steps carried out in white box testing for the payment modules.",
       "ans": "The testing was <b>risk based</b>: a high-level <b>security risk analysis</b> first pointed to the transactions between the payment interfaces and the application. White box testing was then done on all the modules using those interfaces:<br>• <b>1.</b> Identify the <b>component interfaces</b>.<br>• <b>2.</b> Recognize the <b>trust relationship boundaries</b> and the component interactions.<br>• <b>3.</b> Monitor the <b>data flows</b> between the components. This showed a path where user inputs were <b>not validated or authenticated</b>.<br>• <b>4.</b> Develop and run <b>abuse test cases</b>, e.g. processing a payment as an anonymous user.<br>• <b>5.</b> Run a test that transfers money from an external account to the company's account <b>anonymously</b>. It went through: a <b>critical software failure</b>.<br>• <b>6.</b> Analyze the result: the payment component had <b>weak authentication</b>, so a hacker could reach the administrative accounts and redirect transactions.",
       "why": "Book 4.2 case study, Secure Online Transactions. Interfaces, trust boundaries, data flow and abuse cases are the expected steps, in this order."
      },
      {
       "type": "written",
       "q": "Case study: Myway, a new company selling online, used a third-party payment system. White box testing of its payment modules used abuse test cases and found that anonymous transfers succeeded because of weak authentication. Emphasize the importance of white box testing and discuss abuse test cases.",
       "ans": "<b>Importance of white box testing</b><br>• It looks <b>inside</b> the modules, so it reveals <b>design assumptions and implementation errors</b> that using the site normally would not show.<br>• It follows the <b>data flow and trust boundaries</b>, which is how the unvalidated input path was found.<br>• It protects <b>customers' money</b> and the <b>company's reputation</b> by finding the failure before a hacker does.<br>• With a <b>risk-based approach</b>, the effort goes to the dangerous modules first. Used with <b>black box testing</b>, it improves overall effectiveness.<br><b>Abuse test cases</b><br>• They describe the ways in which the application can be <b>misused</b>. A normal test case asks “does it work for a valid user?”; an abuse case asks “can someone do what must not be allowed?”<br>• The tester thinks like a <b>hacker</b>, and the expected result is that the system <b>refuses</b>.<br>• <b>In Myway:</b> create a payment as an <b>anonymous user</b>. It should have been rejected but succeeded, which exposed the <b>weak authentication</b>.",
       "why": "Book 4.2 case study and its Conclusion. Define abuse cases as ways the application can be misused, and give the anonymous payment example."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "4 questions",
     "items": [
      {
       "type": "written",
       "q": "Consider a scenario, where you have been assigned the task of checking the security of logging into a Gmail account. Prepare a set of security code review questions for this scenario.",
       "ans": "<b>Input</b><br>• Are the e-mail and the password checked for length and for illegal characters before they are used?<br>• Is the input kept out of commands and queries (no injection)? Can a very long input overrun a buffer?<br><b>Password</b><br>• Is the password hidden on the screen, sent only over an encrypted connection, and stored hashed, never as plain text or in a log?<br><b>Attempts</b><br>• Is the number of wrong attempts limited, with a delay or a lock after that?<br>• Does the error message avoid saying which part was wrong, the e-mail or the password?<br><b>Session</b><br>• Is a new session created after login, does it expire, and does Sign out really end it?<br>• Is a second step asked for on a new device?<br><b>Code</b><br>• Are all variables initialized and all array and string limits checked (data reference errors)?<br>• Does every path, including the error paths, end in \"access denied\" unless the check succeeded?",
       "why": "The book gives the task without an answer (Unit 4, 4.1.4). The last group uses its data reference checklist, the main cause of buffer overruns; the rest is general security knowledge."
      },
      {
       "type": "written",
       "q": "Write the statement coverage test cases for the following program.<br>Void function eval (int X, int Y, int A)<br>{<br>If (X&gt;1) and (Y=0)<br>then A=A/X;<br>if(X=2) or (A&gt;1)<br>then A=A+1;<br>}<br>(Note: X=2, Y=0, A=3. A can be any assigned value)",
       "ans": "<b>One test case is enough: X = 2, Y = 0, A = 3</b><br>• First if: X &gt; 1 is true and Y = 0 is true, so <b>A = A / X</b> runs: 3 / 2 = 1 (integer division).<br>• Second if: X = 2 is true, so <b>A = A + 1</b> runs: A = 2.<br>• Both statements ran once, so statement coverage is <b>100%</b>. Expected output: <b>A = 2</b>.<br>A can be any value, because X = 2 alone makes the second condition true.<br><b>What it misses</b>: no test makes an if false. For branch coverage add a second test, for example X = 1, Y = 0, A = 1: both ifs are false and A stays 1.",
       "why": "Book Unit 4, 4.2.4: statement coverage needs every statement to run at least once. The values are the book's own note, and the result was checked by running the code. Lecture 3 has the same exercise."
      },
      {
       "type": "written",
       "q": "Based on statement coverage, write a simple program to print the day, date, time, month and year.",
       "ans": "#include &lt;stdio.h&gt;<br>#include &lt;time.h&gt;<br>int main(void) {<br>&nbsp;&nbsp;time_t now = time(NULL);<br>&nbsp;&nbsp;char s[80];<br>&nbsp;&nbsp;strftime(s, sizeof s, \"%A, %d %B %Y, %H:%M:%S\", localtime(&amp;now));<br>&nbsp;&nbsp;printf(\"%s\\n\", s);<br>&nbsp;&nbsp;return 0;<br>}<br><br><b>Statement coverage</b>: the program has no if and no loop, so it has only one path. <b>One run</b> executes every statement: 100%.<br><b>Expected output</b> (with the current date), for example: Saturday, 19 December 2026, 18:37:37<br>The format codes: %A day, %d date, %B month, %Y year, %H:%M:%S time.",
       "why": "The book gives the task without an answer (Unit 4, 4.2.4). The program is ours, in C, compiled and run. Any language is fine."
      },
      {
       "type": "written",
       "q": "Based on condition coverage, write a simple program to print the marks you obtained in each subject and the class to which those marks belong. (Greater than 60: class 1. Greater than 50 but less than 60: class 2. Less than 50 but above 35: class 3. Less than 35: fail.)",
       "ans": "#include &lt;stdio.h&gt;<br>int main(void) {<br>&nbsp;&nbsp;int mark;<br>&nbsp;&nbsp;for (int i = 1; i &lt;= 3; i++) {<br>&nbsp;&nbsp;&nbsp;&nbsp;printf(\"Mark in subject %d: \", i);<br>&nbsp;&nbsp;&nbsp;&nbsp;scanf(\"%d\", &amp;mark);<br>&nbsp;&nbsp;&nbsp;&nbsp;if (mark &gt; 60)      printf(\"%d: class 1\\n\", mark);<br>&nbsp;&nbsp;&nbsp;&nbsp;else if (mark &gt; 50) printf(\"%d: class 2\\n\", mark);<br>&nbsp;&nbsp;&nbsp;&nbsp;else if (mark &gt; 35) printf(\"%d: class 3\\n\", mark);<br>&nbsp;&nbsp;&nbsp;&nbsp;else                printf(\"%d: fail\\n\", mark);<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;return 0;<br>}<br><br><b>Condition coverage</b>: each condition must be true at least once and false at least once. Four marks do it:<br>• 75: mark &gt; 60 true → class 1<br>• 55: mark &gt; 60 false, mark &gt; 50 true → class 2<br>• 40: mark &gt; 50 false, mark &gt; 35 true → class 3<br>• 20: mark &gt; 35 false → fail<br><b>Boundaries</b>: the task does not say what exactly 60, 50 and 35 are. This program puts 60 in class 2, 50 in class 3 and 35 in fail. A tester should ask about this gap.",
       "why": "The book gives the task without an answer (Unit 4, 4.2.4). The program is ours, in C, compiled and run with these marks. It reads 3 subjects at a time."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 5: Special Types of Testing",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 5",
   "note": "This unit is in the book but not in the lecture slides, so do it after the units the lectures cover. The answers come from the unit's text.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "4 questions",
     "items": [
      {
       "type": "tf",
       "q": "Real life scenarios are simulated in the test environment and are tested on the system as required in real life.",
       "a": 0,
       "why": "In system testing the system is configured in a controlled environment and real life scenarios are simulated in it (Book 5 Introduction).",
       "ow": [
        null,
        "False would mean testing ignores how the system is really used, while the introduction says the opposite."
       ]
      },
      {
       "type": "tf",
       "q": "Configuration testing deals with the process of testing the system with both software and hardware configurations.",
       "a": 0,
       "why": "Configuration testing involves checking the configurations of the various software and hardware that support a system (Book 5.1.3).",
       "ow": [
        null,
        "False would limit it to one side only, but 5.1.2 covers software configuration and 5.1.3 covers hardware configuration."
       ]
      },
      {
       "type": "tf",
       "q": "Configuration testing is also known as portable testing.",
       "a": 0,
       "why": "The book says it is also known as portable testing or hardware compatibility testing (Book 5.1.1).",
       "ow": [
        null,
        "False is wrong because the book gives this name explicitly; the names that do not fit are usability or user interface testing, which belong to GUI testing."
       ]
      },
      {
       "type": "tf",
       "q": "The GUI (Graphical User Interface) is the front-end that acts as an interface to the users.",
       "a": 0,
       "why": "This is the book's definition: the front-end that acts as an interface for the users of a computer or an electronic gadget (Book 5.2).",
       "ow": [
        null,
        "False would describe the back-end code, which the user never deals with directly."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "4 questions",
     "items": [
      {
       "type": "mcq",
       "q": "System testing unravels the defects within the system and between the ............",
       "o": [
        "Customers",
        "Test cases",
        "Assemblages",
        "Manufacturers"
       ],
       "a": 2,
       "why": "The book says “between the various links in the code (assemblages)” (Book 5 Introduction).",
       "ow": [
        "Customers give the input used to accept differences in results; defects do not lie between them.",
        "Test cases are what we use to find defects, not the place where the defects are.",
        null,
        "Manufacturers make the hardware and are one element of configuration testing, not a part of the code."
       ]
      },
      {
       "type": "mcq",
       "q": "The device drivers are provided by the ............ and are installed in the computer.",
       "o": [
        "Hardware manufacturer",
        "Software tester",
        "Project manager",
        "End user"
       ],
       "a": 0,
       "why": "The company that makes the device supplies its driver (Book 5.1.1, Device Drivers).",
       "ow": [
        null,
        "The tester installs and tests with the drivers; he does not supply them.",
        "The project manager's team gives input for the equivalence partitions of the hardware, not drivers.",
        "The user only uses the computer; the driver comes with the hardware from its maker."
       ]
      },
      {
       "type": "mcq",
       "q": "Equivalence class partitions of the hardware are created based on input obtained from the people who work with the ............",
       "o": [
        "Hardware manufacturer",
        "Beta users",
        "Design team",
        "Project manager"
       ],
       "a": 3,
       "why": "Test cases are then developed from that input and run on the appropriate hardware (Book 5.1.3).",
       "ow": [
        "The manufacturer provides the device drivers; the book does not take the partitions from its staff.",
        "Beta users evaluate the pre-release version after testing, too late for planning the partitions.",
        "The design team creates a usability standard when the product has none; that is GUI testing.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Usability is something very similar to ............",
       "o": [
        "Accessibility",
        "Ergonomics",
        "Equivalence partitioning",
        "Portability"
       ],
       "a": 1,
       "why": "Ergonomics is the science of designing things so that they are easy to use (Book 5.2).",
       "ow": [
        "Accessibility is about people with disabilities being able to use the product; it is a separate test (Book 5.2.2).",
        null,
        "This is a way to group test cases into classes to reduce their number.",
        "Portability concerns different hardware, which is the side of configuration (portable) testing."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "4 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Identify which of the following teams performs the system testing.",
       "o": [
        "Test team",
        "Development team",
        "System analysis team",
        "Management team"
       ],
       "a": 0,
       "why": "System testing is black box testing done by software testers, who do not need to know the internal design and code (Book 5 Introduction).",
       "ow": [
        null,
        "Developers write the code, debug it and fix the defects that the testers report.",
        "Analysts collect and specify the requirements before the system is built.",
        "Management plans the project and provides tools; it does not run the tests."
       ]
      },
      {
       "type": "mcq",
       "q": "The cost of performing configuration testing is very less due to",
       "o": [
        "System testing",
        "Compatibility testing",
        "Regression testing",
        "Usability testing"
       ],
       "a": 2,
       "why": "The cost is very low and the benefits large “due to the repeated tests”, and repeating tests is regression testing (Book 5.1).",
       "ow": [
        "System testing is the wider activity that tests the whole product; it is not what makes the cost low.",
        "Compatibility testing checks interaction between software programs; it is a different test, not a cost saver.",
        null,
        "Usability testing is another name for GUI testing and has nothing to do with repeating hardware tests."
       ],
       "key": "The unit says only “due to the repeated tests”; the name regression testing appears in the book's key, not in the text."
      },
      {
       "type": "mcq",
       "q": "Identify which of the following is an interface.",
       "o": [
        "Printer",
        "RJ-45",
        "CD-ROM",
        "DVD burner"
       ],
       "a": 1,
       "why": "ISA, PCI, USB, RJ-11, RJ-45 and FireWire are the book's examples of interfaces (Book 5.1.1).",
       "ow": [
        "A printer is a peripheral: an external device plugged into the computer.",
        null,
        "A CD-ROM drive is a component of the computer.",
        "A DVD drive is also listed under components, not interfaces."
       ]
      },
      {
       "type": "mcq",
       "q": "Based on which of the following criteria are the most important programs decided for testing?",
       "o": [
        "Popularity",
        "Time",
        "Criticality",
        "Software"
       ],
       "a": 0,
       "why": "The criteria are popularity, age, type and manufacturer; popularity means choosing the first 100 or 1000 programs by sales (Book 6.1.3).",
       "ow": [
        null,
        "Time is not a criterion; the close one is age, programs less than three years old.",
        "Criticality decides whether a re-inspection is needed in formal reviews (Book 4.1.2).",
        "Software is the thing being selected, not a rule for selecting it."
       ],
       "key": "This question belongs to Unit 6 (6.1.3), where the criteria are listed; Unit 5 does not list them. The same question is repeated in Unit 6."
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "11 questions",
     "items": [
      {
       "type": "written",
       "q": "Justify when a bug is considered to be due to configuration related problems.",
       "ans": "A bug is a <b>configuration bug</b> when it depends on the <b>hardware setup</b>, not on the steps the user performs: the same operation works on one configuration and fails on another.<br><b>How to isolate it</b><br>• Perform the <b>same operations</b> on <b>different computers with different hardware setups</b>.<br>• If it fails <b>only</b> with a certain printer, display card, driver or memory size, it is a configuration bug.<br>• If it fails on <b>all</b> machines, it is most likely an <b>ordinary software bug</b>.<br>• Change <b>one thing at a time</b>, e.g. the device driver, to find the cause.<br><b>Example:</b> in a game, colors are inconsistent or pixels get stuck. If the game looks right with other display cards, it is a <b>display adapter configuration bug</b>.<br>Such bugs can cost a lot to discover, so they should be detected in the <b>early stages</b> of testing.",
       "why": "Book 5.1.1, Isolating Configuration Bugs. “Same operations, different hardware” earns the marks; add the game example."
      },
      {
       "type": "written",
       "q": "Do you believe that Configuration testing has to encompass all components manufactured by third party manufacturer? Why so?",
       "ans": "<b>No, not every component.</b> It should cover the <b>important and representative</b> third-party components, because testing all of them is impossible.<br><b>Why third-party parts matter</b><br>• Manufacturers often get components from <b>third parties</b>, and some people assemble computers from <b>off-the-shelf</b> parts, so users really do have this hardware.<br>• Each component has its own <b>device driver</b> and options, which may behave differently.<br><b>Why not all of them</b><br>• The combinations explode: 330 display cards × 240 sound cards × 1,500 modems × 1,200 printers = <b>142,560,000,000</b> combinations.<br><b>What to do instead</b><br>• Use <b>equivalence partitioning</b>: group similar hardware and test one or two from each group.<br>• Choose the hardware the software <b>really uses</b>, and the models and versions that are available.<br><b>Example:</b> for a game, test the main graphics and sound cards. Printers can be skipped if the game never prints.",
       "why": "Book 5.1.1. Direct “no”, the combinations example, then equivalence partitioning as the solution."
      },
      {
       "type": "written",
       "q": "Do you believe that equivalence partitioning the hardware brings efficiency in configuration testing? Justify.",
       "ans": "<b>Yes.</b> <b>Equivalence partitioning</b> (equivalence classing) groups test cases into classes whose members are expected to behave the same, so testing a few from each class is enough.<br><b>Why it brings efficiency</b><br>• It reduces a huge number of cases to a <b>finite number without compromising quality</b>.<br>• With 330 display cards, 240 sound cards, 1,500 modems and 1,200 printers, testing every combination is impossible.<br>• Only the <b>most important features that differ from one another</b> are tested, so time and equipment are saved.<br><b>How it is done</b><br>• Input from people who work with the <b>project manager</b> is used to create the hardware partitions; test cases are developed and run on the appropriate hardware.<br><b>Example:</b> divide the 1,200 printers into laser, inkjet and older dot matrix, and test two popular models from each: <b>6 printers instead of 1,200</b>.<br><b>Caution:</b> a badly chosen class can hide a bug, so add popular models and new drivers.",
       "why": "Book 5.1.1 to 5.1.3. “Finite number without compromising quality” is the key phrase."
      },
      {
       "type": "written",
       "q": "Do you believe that GUI testing can enhance the product's usability? What are the different levels in which GUI can be carried out?",
       "ans": "<b>Yes.</b> GUI testing is also called <b>usability testing</b> or user interface testing. The tester acts as the <b>first user</b>, so confusing labels, poor navigation and inconsistent screens are found and fixed before release. A <b>beta version</b> then lets real users evaluate the product.<br><b>The four levels (stages)</b><br>• <b>1. Low level:</b> checklist testing, navigation.<br>• <b>2. Application:</b> equivalence partitioning, boundary values, decision tables, state transition testing.<br>• <b>3. Integration:</b> desktop integration, communication, synchronization.<br>• <b>4. Non-functional:</b> soak testing, compatibility testing, platform/environment.<br>It can be done <b>manually</b>, which takes time, or <b>automatically</b> with tools such as QTP and WinRunner.<br><b>Example:</b> a low-level check finds that Esc cancels one dialog box but not another. After the fix the keys work the same everywhere, and the product is easier to use.",
       "why": "Book 5.2, Table 5.1. The four stages with their techniques carry most of the marks."
      },
      {
       "type": "written",
       "q": "Assume that you have been assigned the task of testing a web based application. What would be the main traits you look forward while testing the GUI?",
       "ans": "I would check the <b>seven traits of a good user interface</b>, here for an online shop:<br>• <b>1. Follows standards and guidelines</b> of the platform: usual icons, warnings and buttons.<br>• <b>2. Intuitive:</b> clean, organized, not cluttered; a new visitor finds search and the cart at once, and help really helps.<br>• <b>3. Consistent:</b> the same terms and shortcut keys, and OK and Cancel in the same place on every page.<br>• <b>4. Flexible:</b> several ways to do a task, e.g. browse or search, and skipping steps already filled in.<br>• <b>5. Comfortable:</b> suitable look, a warning before a critical operation such as payment, undo, and a progress bar.<br>• <b>6. Correct:</b> it does what it claims; check the marketing claims, language and spelling, media (images, sounds), and WYSIWYG.<br>• <b>7. Useful:</b> every feature helps the user.<br>I would also test ease of <b>navigation</b>, tab order, mandatory fields marked with a red asterisk, and <b>accessibility</b>.",
       "why": "Book 5.2.1, Figure 5.1. Name all seven traits and tie each one to the web application."
      },
      {
       "type": "written",
       "q": "Can a software product be released with a configuration bug? Explain.",
       "ans": "<b>Yes, it can</b>, but only as a <b>deliberate decision</b>, when the bug is minor, rare and documented. A serious one must be fixed first.<br><b>Why it happens</b><br>• The number of hardware combinations is so large that <b>no team can test all of them</b>, so some configuration bugs may remain unknown.<br>• The bug may be in a <b>third-party device driver</b> that the team cannot fix.<br><b>When it is acceptable</b><br>• It affects a <b>rare or old</b> device and a workaround exists.<br>• The difference is <b>explained and accepted</b> by the client, and it is written in the release notes or system requirements.<br><b>When it is not</b><br>• It affects <b>popular hardware</b>, loses data, crashes the system or affects safety.<br><b>Example:</b> a game shows slightly wrong colors on one old card: release it with a note and patch it later. If it crashes on the most popular card, delay the release.<br>Late discovery costs a lot, so test configurations <b>early</b>.",
       "why": "Built on Book 5 Introduction and 5.1.1; the unit has no direct answer, so the release rule is general testing practice."
      },
      {
       "type": "written",
       "q": "“The GUI has become a de facto standard for user interface in most of the modern technologies.” How would you justify this?",
       "ans": "A <b>de facto standard</b> is one that is <b>accepted and adopted in practice</b> without being defined or endorsed by a standards organization. No organization made the GUI compulsory, yet computers, phones, ATMs and web sites all use it.<br><b>Background:</b> early computers had toggle switches and light bulbs; in the 1960s and 1970s came punch cards, teletypes and paper tapes. These were hard for ordinary people.<br><b>Why the GUI became the standard</b><br>• It is an <b>easy to understand visual interface</b>.<br>• It is <b>flexible</b> and fits most application areas.<br>• It helps people who have <b>difficulty in typing</b>.<br>• It shows <b>multiple windows</b>, so information is handled better.<br>• The user <b>controls the screens</b> as he chooses.<br>• It makes <b>exchange of information</b> easy by integrating packaged and customized applications.<br><b>Example:</b> a person buying a new phone can use it without a manual, because icons and menus look familiar.",
       "why": "Book 5.2 and 5.4 (De Facto Standard). Define the term, then give the six reasons."
      },
      {
       "type": "written",
       "q": "“Configuration testing ensures that the software works perfectly fine with the various hardware configurations.” How would you guarantee the same?",
       "ans": "An absolute guarantee is impossible because the combinations are too many, but a <b>systematic process</b> gives strong confidence.<br><b>Plan</b><br>• Ask which <b>external hardware</b> works with the software, which <b>models and versions</b> exist, and which <b>features</b> they support.<br>• Cover manufacturers, components, peripherals, interfaces, options and memory, and <b>device drivers</b>.<br>• Use <b>equivalence partitioning</b> to choose the configurations.<br><b>Run these steps on each configuration</b><br>• 1. Select the object to be tested.<br>• 2. Set up the test configuration from the list.<br>• 3. Start the software.<br>• 4. Load the file configtest.doc.<br>• 5. Ensure that the displayed file is correct.<br>• 6. Print the document.<br>• 7. Confirm that there are no error messages and the printout matches the standard document.<br>• 8. Log any discrepancy as a <b>bug</b>.<br><b>Finish:</b> fix the bugs and <b>repeat the tests until the results are satisfactory</b>. The document should contain different fonts, sizes, colors and pictures, so that printing is really tested.",
       "why": "Book 5.1.2 and 5.1.3. The eight steps, in order, are the core of the answer."
      },
      {
       "type": "written",
       "q": "Does testing take care of specialized software developed for specially challenged people (people with disabilities)? How, in your opinion, is it necessary in today's context?",
       "ans": "<b>Yes.</b> This is <b>accessibility testing</b>, also called <b>testing for the disabled</b>. It ensures the product can be used by people with disabilities.<br><b>Four groups</b><br>• <b>Visual impairments:</b> blindness, color blindness; helped by screen readers such as <b>JAWS</b> or Braille output.<br>• <b>Motor skills:</b> difficulty using the keyboard or mouse.<br>• <b>Hearing impairments:</b> partial or total loss of hearing.<br>• <b>Cognitive abilities:</b> dyslexia, reading difficulty, memory loss.<br><b>How it is tested</b><br>• An <b>accessibility checklist</b>: every function works from the keyboard, text is visible in high contrast mode, images have alternate text, and product keys do not clash with accessibility shortcuts.<br>• Two kinds of tools: <b>inspectors or web checkers</b>, and <b>assistive technologies</b>.<br><b>Why it is necessary today</b><br>• The 1997 SIPP survey found <b>53 million people (20%)</b> in the US had some disability.<br>• Services such as banking and education are now online, so an inaccessible product excludes these people and loses customers.",
       "why": "Book 5.2.2. Give the name of the test, the four groups, the checklist and the survey figure."
      },
      {
       "type": "written",
       "q": "When do you think that a software product is designed badly? List out the possible user interface errors in the software product.",
       "ans": "A product is <b>badly designed</b> when users cannot do their work <b>easily and correctly</b>, i.e. when its interface breaks the seven traits of a good user interface.<br><b>Possible user interface errors</b><br>• <b>Ignores standards:</b> a warning icon used for an ordinary message.<br>• <b>Not intuitive:</b> cluttered screen, excessive functionality, help that does not help.<br>• <b>Inconsistent:</b> “Find” on one screen and “Search” on another; OK and Cancel change places; Esc does not always cancel.<br>• <b>Not flexible:</b> only one long way to do a task, with no way to skip prompts.<br>• <b>Uncomfortable:</b> no warning before a critical operation, no Undo, error messages that flash too fast to read, no progress bar.<br>• <b>Incorrect:</b> spelling mistakes, broken images or sounds, printout different from the preview (not WYSIWYG).<br>• <b>Not useful:</b> features nobody needs.<br>• <b>Form errors:</b> fields without labels, wrong tab order, mandatory fields not marked.<br>• <b>Not accessible:</b> works only with the mouse, or images have no alternate text.",
       "why": "Book 5.2, 5.2.1 and 5.2.2. Turn each good trait around to get the errors."
      },
      {
       "type": "written",
       "q": "Case study: Access' develops GUI components for mobile phones and makes bio-medical equipment. Some medical devices needed a graphic shell environment whose performance had to be examined, so the team modified the simulator and used automated testing tools. Explain how Access' managed to achieve efficient testing?",
       "ans": "Access' became efficient by <b>improving its simulator</b> and <b>automating</b> the GUI tests.<br><b>Steps</b><br>• The team <b>analyzed the situation</b> thoroughly.<br>• They <b>changed the simulator</b> by adding analysis fields for <b>states and event processing</b>. Every language command could be executed <b>at least once</b>, and the displays for all the state changes were checked.<br>• They checked the shell on all the devices, simulated it, and <b>compared the real results with the expected ones</b>.<br>• They decided which <b>types of testing</b> were needed and developed test cases.<br>• They ran the test cases on the <b>real devices</b> and collated the tests as <b>scripts</b>.<br><b>Results</b><br>• Automated tools made testing <b>faster</b> and reduced the time consumed.<br>• <b>Discrepancies</b> were identified and the results recorded with the test cases.<br>• New functionality and error fixing became <b>transparent</b>, and results could be <b>traced</b>.<br>• The company gained a <b>self testing environment</b>.",
       "why": "Book 5.2.2 case study, Challenge of Access. Modified simulator plus automated tools are the two points to state first."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "1 questions",
     "items": [
      {
       "type": "written",
       "q": "Assume that you have been given the responsibility to test a modem. Write test cases for a modem based on that.",
       "ans": "Each test case: <b>what to do → expected result</b>.<br>• <b>Installation</b>: connect the modem and install its driver → the system detects it with no error message.<br>• <b>Power</b>: switch it on and off → the lights show the right state.<br>• <b>Connection</b>: connect with a correct user name and password → it connects. With a wrong password → a clear message, no connection.<br>• <b>Data</b>: download and upload a file → the file arrives complete and the speed is close to the one stated.<br>• <b>Cable pulled out</b> during a download → the loss is reported, and it connects again after the cable is back.<br>• <b>Long use</b>: leave it connected for 24 hours → no drop.<br>• <b>Configuration</b>: repeat on other operating systems, computers and driver versions → same results.<br>• <b>Accessibility</b>: use the set-up program with the keyboard only, in high contrast and with a screen reader → every function can be reached.<br>Log any difference from the expected result as a bug.",
       "why": "The book gives the task without an answer (Unit 5, in the accessibility testing section). The last two cases come from the unit (configuration steps in 5.1.2 and the accessibility checklist); the others are ours."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 6: Compatibility Testing",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 6",
   "note": "This unit is in the book but not in the lecture slides, so do it after the units the lectures cover. The answers come from the unit's text.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "5 questions",
     "items": [
      {
       "type": "tf",
       "q": "Compatibility testing is not a concern today.",
       "a": 1,
       "why": "The need for compatibility testing is high today, because consumers want to share data between software from various vendors (Book 6.1).",
       "ow": [
        "True describes the past, when most programs were standalone and ran only in a known environment.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Today, the Microsoft Virtual PC is commercial software.",
       "a": 1,
       "why": "It was earlier commercial software but is now available free of cost (Book 6.1.3).",
       "ow": [
        "True was correct only in the past; what still costs money is a separate Windows license for each virtual machine.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "There are two levels of requirement standards for compatibility testing.",
       "a": 0,
       "why": "They are the high-level and the low-level standards and guidelines (Book 6.1.4).",
       "ow": [
        null,
        "False is wrong because the book states the number two and describes both levels."
       ]
      },
      {
       "type": "tf",
       "q": "The high level requirement standards are considered as an extension of the software's specifications.",
       "a": 1,
       "why": "It is the low-level requirement standards that are considered an extension of the software specification (Book 6.1.4).",
       "ow": [
        "True swaps the two levels: high-level standards guide the product's general operation, design and supported features.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The simplest way to transfer data from one program to another program is by saving and loading the disk files, which is known as data sharing.",
       "a": 0,
       "why": "The simplest way to transfer data is by saving and loading it on storage devices, and this is the first data sharing method (Book 6.1.5).",
       "ow": [
        null,
        "False would mean another method is simpler, but export/import, the clipboard and DDE/OLE all come after it in the book."
       ],
       "key": "Data sharing is wider than file save and load (it also includes export/import, cut and paste, DDE/OLE), but the book's key is True."
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "3 questions",
     "items": [
      {
       "type": "mcq",
       "q": "The best approach followed by software testers to test effectively is through ............",
       "o": [
        "Virtualization",
        "Equivalence partitioning",
        "Data sharing",
        "Outsourcing"
       ],
       "a": 1,
       "why": "The summary calls it one of the best choices for compatibility testing, and 6.1.3 uses it to reduce the testers' job (Book 6.1.3, 6.2).",
       "ow": [
        "Virtualization makes a virtual replica of an operating system, e.g. to run several IE versions; it does not reduce the test cases.",
        null,
        "Data sharing is one of the things we test for compatibility, not an approach to testing.",
        "Some companies give compatibility testing to third parties such as ApTest; that says who tests, not how to test effectively."
       ]
      },
      {
       "type": "mcq",
       "q": "Compatibility testing is carried out using ............ environment.",
       "o": [
        "Virtual",
        "Standalone",
        "Obsolescent",
        "Real time"
       ],
       "a": 3,
       "why": "“Compatibility testing is carried out using real-time environments and not virtual environments” (Book 6.1.1).",
       "ow": [
        "The book says the opposite: real-time environments and not virtual ones.",
        "Standalone devices connect to nothing, so there is no compatibility to test there.",
        "Obsolescent is the book's word for FORTRAN constructs that may be removed later.",
        null
       ],
       "key": "Section 6.1.3 also recommends virtual machines for testing several IE versions, which does not fit this sentence well. For this question the answer is Real time."
      },
      {
       "type": "mcq",
       "q": "The concept of using old programs once again with new standard is similar to ............",
       "o": [
        "Backward compatibility",
        "Forward compatibility",
        "Data sharing compatibility",
        "Obsolescence"
       ],
       "a": 0,
       "why": "The book says this in the same words: old programs used once again with new standards (Book 6.1.2).",
       "ow": [
        null,
        "Forward compatibility looks the other way: the software works with future versions.",
        "This is about applications exchanging data, not old programs under a new standard.",
        "Obsolescence marks features that may be removed in the next version, so it works against running old programs."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "3 questions",
     "items": [
      {
       "type": "mcq",
       "q": "When we say that the software can work well with the previous versions and the present versions, what does this imply?",
       "o": [
        "Backward compatibility",
        "Forward compatibility",
        "Hardware compatibility",
        "Backward and forward compatibility"
       ],
       "a": 0,
       "why": "Backward compatibility means the software works fine with the previous versions (Book 6.1.2).",
       "ow": [
        null,
        "Forward compatibility is about future versions, which the question does not mention.",
        "Hardware compatibility testing is the other name for configuration testing; it concerns devices, not versions.",
        "Both together would also need future versions; the question gives only previous and present."
       ]
      },
      {
       "type": "mcq",
       "q": "Based on which of the following criteria are the most important programs decided for testing?",
       "o": [
        "Popularity",
        "Time",
        "Criticality",
        "Software"
       ],
       "a": 0,
       "why": "Popularity, age, type and manufacturer are the criteria; popularity means the first 100 or 1000 programs by sales data (Book 6.1.3).",
       "ow": [
        null,
        "Time is not listed; the criterion close to it is age, programs less than three years old.",
        "Criticality is not one of the four; the book uses it for deciding on re-inspections (Book 4.1.2).",
        "Software is what is being chosen; the criterion is its type, e.g. accounting, databases or communications."
       ]
      },
      {
       "type": "mcq",
       "q": "Data transfer happens through an intermediate program known as",
       "o": [
        "Clipboard",
        "Data sharing",
        "User interface",
        "Portable testing"
       ],
       "a": 0,
       "why": "Cut, copy and paste move data through the clipboard without saving it to disk (Book 6.1.5).",
       "ow": [
        null,
        "Data sharing is the whole process of sharing data among applications, not the program in the middle.",
        "The user interface is how the user interacts with the software; it does not hold copied data.",
        "Portable testing is another name for configuration testing (Book 5.1.1)."
       ]
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "6 questions",
     "items": [
      {
       "type": "written",
       "q": "“Compatibility testing is carried out using real time environments.” Justify.",
       "ans": "Compatibility testing checks how the software interacts with <b>other software, platforms and hardware that users really have</b>. Only a <b>real environment</b>, not a virtual one, shows these interactions as they will happen.<br><b>Reasons</b><br>• <b>Operating systems, browsers and hardware:</b> a simulated one may behave differently. Internet Explorer 9 emulates older versions, but the <b>emulation is not always accurate</b>.<br>• <b>Performance:</b> connection speed, bandwidth, hardware speed and peripheral devices must be evaluated as they are.<br>• <b>Data sharing:</b> saving, importing and pasting must be tried between the real programs.<br>• It avoids <b>dangerous and expensive troubles</b> after the product is released.<br><b>Example:</b> copy a table from a real web page in a real browser and paste it into a word processor. Lost formatting appears only when both real programs are used.<br><b>Note:</b> virtual machines such as Virtual PC help to run several browser versions on one computer, but they need separate licenses and many resources.",
       "why": "Book 6.1.1, including Platform and Application Versions, and 6.1.3 (IE emulation is not always accurate)."
      },
      {
       "type": "written",
       "q": "What would your approach be towards the data file formats in the process of compatibility testing? Elaborate.",
       "ans": "My approach is to check that the files our software <b>saves, loads, exports and imports</b> follow the <b>published low-level standards</b>, so other programs can read them.<br>• <b>1. List the formats</b> the software uses, e.g. .txt, .bmp, .jpg, .gif, and the programs it shares data with.<br>• <b>2. Check each format against its standard.</b> A graphics program that saves .pict files without following the .pict standard makes files that no other program can open.<br>• <b>3. Test file save and load:</b> save on one computer, open on another, in different software.<br>• <b>4. Test export and import:</b> create test documents in each compatible format <b>using the original software</b>, then check that the import code converts them correctly.<br>• <b>5. Use equivalence partitioning</b> on these documents, because the formats are many.<br>• <b>6. Test old versions</b> of the files for backward compatibility.<br><b>Example:</b> save a picture as .jpg and open it in two other viewers. The picture, its size and its colors must be the same.",
       "why": "Book 6.1.4 (low-level standards) and 6.1.5 (save/load, export/import)."
      },
      {
       "type": "written",
       "q": "Assume that you have developed a windows based application that has the capacity of Dynamic Data Exchange (DDE) and Object Linking and Embedding (OLE). What kind of compatibility testing would you suggest?",
       "ans": "I would suggest <b>data sharing compatibility testing</b>, because <b>DDE and OLE</b> are Windows methods for transferring data <b>between two applications</b>, and with them the transfer happens <b>automatically</b>.<br><b>What to test</b><br>• <b>DDE:</b> when data changes in the source application, the linked data is updated in ours.<br>• <b>OLE:</b> an object, e.g. a spreadsheet, can be linked or embedded in our document, opened and edited, and is saved correctly.<br>• <b>Clipboard:</b> cut, copy and paste of text, pictures and sounds, and correct handling of types that are not accepted.<br>• <b>File save/load and export/import</b> with the other programs.<br>• <b>Platform:</b> different Windows versions, the <b>high-level</b> (logo) standards, and <b>backward and forward</b> compatibility of the files.<br>Choose the partner applications with <b>equivalence partitioning</b>: popularity, age, type and manufacturer.<br><b>Example:</b> link an Excel chart into our report, change a number in Excel, and check that the chart in the report changes too.",
       "why": "Book 6.1.5, method 4. The name “data sharing compatibility” is the answer; add tests for each method."
      },
      {
       "type": "written",
       "q": "Compatibility testing is not mandatory for standalone medical devices. Justify",
       "ans": "<b>Correct.</b> Compatibility testing checks the <b>interaction between two different software programs</b>. A standalone medical device has no such interaction, so there is nothing to test for compatibility.<br><b>Reasons from the book</b><br>• It runs on its <b>own operating system</b>.<br>• It stores data in its <b>own memory</b>.<br>• It <b>does not connect to any other device</b>, so no data is exchanged.<br>• Its environment is <b>known and fixed</b>.<br><b>Example:</b> a simple digital blood pressure monitor measures, shows and stores the readings by itself. It does not matter whether it works with any browser or Windows version.<br><b>But note</b><br>• Other testing is still <b>essential</b>: functional, safety and reliability testing, because patients depend on it.<br>• If the device is later <b>connected</b>, e.g. it sends readings to a hospital system or a phone, it is no longer standalone and compatibility testing <b>becomes necessary</b>.",
       "why": "Book 6.1.1. Own operating system, own memory, no connection: these three reasons are the answer."
      },
      {
       "type": "written",
       "q": "“The need for compatibility testing is high today.” Why do you think so?",
       "ans": "Because software today rarely works alone. Most consumers <b>demand data sharing</b> between different types of software from <b>various vendors</b>.<br><b>Earlier:</b> most programs were <b>standalone</b> and ran only in a known environment.<br><b>Today</b><br>• Programs must work with <b>different operating systems and Web browsers</b>.<br>• They constantly <b>import and export data</b> to other programs running on the same hardware.<br>• They interact over the <b>Internet</b> with computers thousands of miles away.<br>• Users have different <b>versions, screen resolutions, connection speeds and devices</b>.<br><b>What the company gains</b><br>• Confidence that the product works in the users' environment.<br>• It avoids <b>dangerous and expensive troubles</b> after release.<br>• Even a well-designed, perfectly coded product <b>will not do well in the market</b> if it does not work on the users' systems.<br><b>Example:</b> a shop site that works in Chrome but whose payment button fails in Safari loses every customer who uses Safari.",
       "why": "Book 6 Introduction, 6.1 and 6.1.1. Contrast “earlier standalone” with “today data sharing”."
      },
      {
       "type": "written",
       "q": "Assume that you have developed the next version of software (Version 2.0) and also a patch for the existing version (Version 1.3.4). What type of compatibility testing will you carry out for these applications? How will you ensure its compatibility?",
       "ans": "I would carry out <b>backward and forward compatibility testing</b> for both.<br><b>Version 2.0</b><br>• <b>Backward:</b> it must open files and settings made by 1.3.4 and earlier, and run on the older platforms we still support.<br>• <b>Forward:</b> it should follow published standards, so it keeps working with coming platform versions.<br><b>Patch for 1.3.4</b><br>• <b>Backward:</b> it installs on the existing version, old files still open, and nothing that worked is broken (<b>regression tests</b>).<br>• <b>Forward:</b> files saved by the patched 1.3.4 open in 2.0, and where possible 2.0 can save in the old format.<br><b>How I ensure it</b><br>• <b>1.</b> Decide the platform versions and applications to test with.<br>• <b>2.</b> Reduce them by <b>equivalence partitioning</b>: popularity, age, type, manufacturer.<br>• <b>3.</b> Check the <b>high-level and low-level standards</b>, especially file formats.<br>• <b>4.</b> Test <b>data sharing</b> in both directions: save/load, import/export, copy and paste.<br>• <b>5.</b> Log the bugs, fix them and repeat the tests.<br><b>Example:</b> create report.doc in 1.3.4, open and edit it in 2.0, save it in the old format, and reopen it in 1.3.4.",
       "why": "Book 6.1.2 to 6.1.5. Name backward and forward for each product, then the steps."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 7: Documentation and Security Testing",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 7",
   "note": "This unit is in the book but not in the lecture slides, so do it after the units the lectures cover. The answers come from the unit's text.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "6 questions",
     "items": [
      {
       "type": "tf",
       "q": "Documentation meets its objective only if it provides necessary and complete information to the end users or customers.",
       "a": 0,
       "why": "The unit says this directly: documentation meets its objective only when the information is necessary, complete and free of errors (Book 7.1).",
       "ow": [
        null,
        "False would mean incomplete documentation still does its job, but incomplete documentation confuses users and raises support cost."
       ]
      },
      {
       "type": "tf",
       "q": "The details of the license will sometimes be printed on the envelope or package of software CD.",
       "a": 0,
       "why": "EULA details are sometimes printed on the CD envelope or package, or they pop up while the software is being installed (Book 7.1.1).",
       "ow": [
        null,
        "False ignores that the package is one of the two places the book names for the license; the other is the installation pop-up."
       ]
      },
      {
       "type": "tf",
       "q": "Today, many organizations provide the entire information about a product using printed manuals.",
       "a": 1,
       "why": "The statement is false: printed manuals now carry only limited, basic information, and the detailed manuals are put online (Book 7.1.1, User Manual).",
       "ow": [
        "True is wrong because of the word 'entire': the printed manual covers only the basic features.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Threat modeling is a highly structured and organized approach of threat correction.",
       "a": 1,
       "why": "The statement is false: it is a highly structured and organized approach of threat <b>identification</b>, not correction (Book 7.2.1).",
       "ow": [
        "True is wrong because threat modeling finds, documents and rates threats; fixing them is the development team's job afterwards.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The tester has the knowledge of the entire system architecture and potential vulnerabilities of the system.",
       "a": 0,
       "why": "In the 'Identify the Threats' stage the tester should know the whole system architecture and its potential vulnerabilities, so he can find the threats that affect it (Book 7.2.1).",
       "ow": [
        null,
        "False is wrong because a tester who does not know the architecture cannot think like a hacker and spot the threats."
       ]
      },
      {
       "type": "tf",
       "q": "The main aim of computer forensics is to conduct a structured investigation of a cyber crime to find out what happened and who was responsible for it.",
       "a": 0,
       "why": "This is the book's own sentence: a structured investigation that finds what happened and who did it, with evidence fit for a court (Book 7.2.4).",
       "ow": [
        null,
        "False is wrong because investigating the crime and the person responsible is exactly what forensics is for."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "6 questions",
     "items": [
      {
       "type": "mcq",
       "q": "............ material creates interest in the customer or end user to buy the product.",
       "o": [
        "Installation",
        "Marketing",
        "Warranty",
        "Training"
       ],
       "a": 1,
       "why": "Marketing material must be accurate and attractive because it should create interest in buying the product (Book 7.1.1).",
       "ow": [
        "Installation instructions help a user who already has the product to set it up and run it.",
        null,
        "A warranty card deals with the terms and conditions of use and with registering the software.",
        "Training material (tutorials, CBT) teaches the steps of using the software after it is bought."
       ]
      },
      {
       "type": "mcq",
       "q": "In many software products, ............ is done when the user tries to install the software.",
       "o": [
        "Registration",
        "Threat modeling",
        "Documentation testing",
        "Computer forensics"
       ],
       "a": 0,
       "why": "The user registers the software, and in many products this happens during installation (Book 7.1.1, Warranty/Registration).",
       "ow": [
        null,
        "Threat modeling is done by the project team during the development life cycle, not by the user at installation.",
        "Documentation testing is done by testers before the product is released.",
        "Computer forensics investigates a cyber crime after it happens."
       ]
      },
      {
       "type": "mcq",
       "q": "The software displays the ............ when it encounters unusual or exceptional events.",
       "o": [
        "Wizards",
        "Templates",
        "Labels and stickers",
        "Error messages"
       ],
       "a": 3,
       "why": "Error messages appear on unusual or exceptional events, such as a printer that is not connected (Book 7.1.1).",
       "ow": [
        "Wizards guide the user step by step through a normal task such as installation.",
        "Templates are pre-formatted examples used to build other applications or documents.",
        "Labels and stickers are icons, logos or warranty information printed on the product or cover.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "............ make use of weak codes in the software to carry out an attack on the software.",
       "o": [
        "Testers",
        "Technical writers",
        "Hackers",
        "Sales agents"
       ],
       "a": 2,
       "why": "Hackers use weak code to attack the software and make it fail, so any such vulnerability counts as a bug (Book 7.2).",
       "ow": [
        "Testers look for the weak code in order to report it to the development team.",
        "Technical writers produce the documentation and take part in threat modeling.",
        null,
        "Sales agents use marketing material to give customers an overview of the product."
       ]
      },
      {
       "type": "mcq",
       "q": "The tester will use a common ............ to record all the threats that he/she has detected in the system.",
       "o": [
        "Buffer",
        "Template",
        "Architecture diagram",
        "License"
       ],
       "a": 1,
       "why": "A common document or template records the threat description, target, risk, attack techniques and countermeasures (Book 7.2.1, Document the Threats).",
       "ow": [
        "A buffer is a memory area shared by processors and hardware devices, and it can be overrun.",
        null,
        "The architecture diagram shows subsystems, boundaries and data flow; it is made in an earlier stage.",
        "The license (EULA) sets the terms of using the software, not its threats."
       ]
      },
      {
       "type": "mcq",
       "q": "The ............ perform extra processing of the input data for proper handling of buffers in the software.",
       "o": [
        "Error messages",
        "Standard string functions",
        "High level macros",
        "Safe string functions"
       ],
       "a": 3,
       "why": "Safe string functions also take the destination buffer's size and end every string with a null character (Book 7.2.3).",
       "ow": [
        "Error messages only tell the user that something unusual happened.",
        "Standard functions such as strcpy and strcat do not check the destination size, which is why overruns happen.",
        "High level macros work with online help to assist the user in a specific task.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "5 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Identify which among the following is not documentation.",
       "o": [
        "Labels and stickers",
        "Tutorials and wizards",
        "End User License Agreement",
        "User feedback report"
       ],
       "a": 3,
       "why": "Users write feedback about the product; it is not one of the 11 documentation elements supplied with the software (Book 7.1.1).",
       "ow": [
        "They are number 5 in the book's list of documentation elements.",
        "They are in the list together with computer based training.",
        "The EULA is the legal document in the list of documentation elements.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is a legal document?",
       "o": [
        "Warranty",
        "End User License Agreement",
        "Registration form",
        "Error messages"
       ],
       "a": 1,
       "why": "The book defines EULA as a legal license document whose terms the customer must agree to and follow (Book 7.1.1).",
       "ow": [
        "A warranty is a written assurance about the product; the book does not call it the legal document.",
        null,
        "A registration form only records the user's details to register the software.",
        "Error messages report unusual events while the software runs."
       ]
      },
      {
       "type": "mcq",
       "q": "What is called as short version of a user manual?",
       "o": [
        "Tutorials",
        "Wizards",
        "Online help",
        "Installation guide"
       ],
       "a": 2,
       "why": "Online help is used along with the manual and is indexed, so the user quickly finds just the piece needed (Book 7.1.1).",
       "ow": [
        "Tutorials teach a procedure step by step; they are training, not a short manual.",
        "A wizard is a program that walks the user through a task such as installing a suite.",
        null,
        "An installation guide covers only a lengthy installation and setup procedure."
       ],
       "key": "The book's key says Online help. The unit never uses the words 'short version of a user manual'; it only says online help is used along with the manual and is indexed for quick search (Section 7.1.1)."
      },
      {
       "type": "mcq",
       "q": "What is the most important aspect of software security?",
       "o": [
        "Cost",
        "Time",
        "Information",
        "Quality"
       ],
       "a": 2,
       "why": "Information and services are the two important aspects of software security, and information is the one listed here (Book 7.2).",
       "ow": [
        "Cost is a reason to find threats early, not the thing security protects.",
        "Time is saved by resolving threats early; it is not an aspect of security.",
        null,
        "Quality is the wider goal; security is one of the elements that determine it."
       ]
      },
      {
       "type": "mcq",
       "q": "Which is the step that follows soon after identifying the threats in software threat modeling?",
       "o": [
        "Identify assets",
        "Decompose the application",
        "Rate the threats",
        "Document the threats"
       ],
       "a": 3,
       "why": "Identify the threats is stage 4 and Document the threats is stage 5 (Book 7.2.1, Figure 7.6).",
       "ow": [
        "This is stage 1, the very first step.",
        "This is stage 3, the step just before identifying the threats.",
        "This is stage 6, the last one; threats are documented before they are rated.",
        null
       ]
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "13 questions",
     "items": [
      {
       "type": "written",
       "q": "Do you believe that documentation is a window that provides user a complete view of the product?",
       "ans": "<b>Yes</b>, provided that it is <b>complete, accurate and clear</b>. Documentation is the written and pictorial information that describes the product, and the user usually meets it before the product itself.<br>• <b>Before buying</b>: the packaging and marketing material show the features, price and system requirements.<br>• <b>While installing</b>: the setup instructions, EULA and registration explain how to install and the terms of use.<br>• <b>While using</b>: the user manual, online help, tutorials, samples and error messages explain every feature and how to solve problems.<br><b>Example:</b> the manual of a mobile phone gives its model number, features, keys and safety tips, so the user understands the phone easily.<br>If the documentation is wrong or incomplete, the window shows a false view. That is why it must be tested against the product.",
       "why": "Book 7.1 and 7.1.1: say yes, the condition (complete and correct), the elements, and an example."
      },
      {
       "type": "written",
       "q": "Documentation testing is a crucial element of any software testing process. Justify.",
       "ans": "Documentation is <b>part of the software product</b>, so it deserves the same level of testing as the code. Testing stays incomplete without it, because it checks that what the documents say is in the product, and that what the user needs to know is in the documents.<br>• <b>Improves usability</b>: clear, correct steps let the user work without difficulty.<br>• <b>Improves reliability</b>: users judge the software by what the documents promise, so errors in them mean poor reliability.<br>• <b>Decreases support cost</b>: an error found by the customer costs 10 to 100 times more than one found before release.<br>• <b>Protects the company</b>: wrong documents hurt sales and reputation and can cause legal trouble.<br><b>Example:</b> the software runs on 256 MB of RAM, but the installation manual says 512 MB. The code is fine, yet this is a real error that only documentation testing finds.",
       "why": "Book 7.1.2: the marks are for usability, reliability and support cost, plus the RAM example."
      },
      {
       "type": "written",
       "q": "Do you think software components can be called as documentation? If yes, explain with examples.",
       "ans": "<b>Yes.</b> Some elements of the software are themselves part of its documentation, because they give the user information about it. Examples:<br>• <b>Error messages</b>: 'Printer Error' tells the user what went wrong, so he can check the cable or the power.<br>• <b>Online help and built-in help</b>: the Help menu of Microsoft Word answers the user's questions.<br>• <b>Wizards and tutorials</b>: the Microsoft Office setup wizard explains each step of the installation.<br>• <b>Samples, examples and templates</b>: PowerPoint's built-in slide templates.<br>• <b>EULA</b>: the license that pops up while installing Chrome.<br>• <b>Installation instructions</b> that appear on the screen while installing Windows.<br>Because these are running software and not just text, the tester must check both the <b>wording</b> and the <b>behaviour</b>: for example, that the help link opens the right page.",
       "why": "Book 7.1.1: answer yes, then name at least four components with an example of each."
      },
      {
       "type": "written",
       "q": "“Software security testing tests the software behavior when the software is attacked by some external element.” What do you consider as external element and how would you ensure testing the same?",
       "ans": "An <b>external element</b> is anything outside the software that tries to disturb its normal operation or reach its data: mainly <b>hackers</b> and the <b>viruses</b> they use (for example resident viruses such as Randex and CMJ, which attack the RAM), and the untrusted input they send.<br>To test against it I would use a <b>risk based approach with the mindset of an attacker</b>:<br>• Identify the risks the software faces during an attack, starting with risk analysis at the design level.<br>• Create security <b>abuse/misuse cases</b> and test cases from those risks, aimed at the code where an attack could succeed.<br>• Check that the <b>security mechanisms</b> (login, encryption) are implemented properly.<br>• Use static analysis tools and run <b>penetration testing</b> in the final environment.<br>• Report each vulnerability as a <b>bug</b> to the development team and retest after the fix.<br><b>Example:</b> for a bank's smart card system, try to reach card holder data without a valid identity.",
       "why": "Book 7.2: hackers and viruses, then the risk based steps with the attacker's mindset."
      },
      {
       "type": "written",
       "q": "“Buffer overrun is one of the most common security problems today.” What kind of problems do you oversee with overrun and how can they be overcome?",
       "ans": "A <b>buffer overrun</b> happens when the data saved in a buffer is larger than the buffer, so the excess overwrites adjacent memory.<br><b>Problems:</b><br>• The program behaves incorrectly or the system <b>crashes</b>.<br>• Other data in the buffer, the stack or nearby memory is <b>corrupted</b>.<br>• A hacker can send untrusted data, overwrite the buffer with <b>his own executable code</b> and take control of the system.<br>• C and C++ have no built-in check of array limits, so functions like strcpy and strcat overflow easily.<br><b>How to overcome them:</b><br>• Use <b>safe string functions</b>, such as RtlStringCchCopy instead of strcpy. They receive the destination size, end the string with a null character, and return an NTSTATUS value.<br>• Check the length of every input before copying it.<br>• In <b>white box testing</b>, look for unsafe string functions and write test cases with input longer than the buffer.<br><b>Example:</b> copying a 20-character string into a 10-character array.",
       "why": "Book 7.2.2 and 7.2.3: define overrun, the crash and attack problems, then safe string functions."
      },
      {
       "type": "written",
       "q": "“Threat modeling should be carried out at every level of software development life cycle.” How is this done?",
       "ans": "<b>Threat modeling</b> is assessing and documenting the system's vulnerability to security risks. It is repeated through the life cycle because requirements and design keep changing, and fixing a threat in a finished product costs much more time and money.<br><b>At each level</b> the team (project manager, developer, tester, technical writer) runs the same <b>six stages</b> on what exists so far:<br>• Identify the assets.<br>• Create an architecture overview.<br>• Decompose the application.<br>• Identify the threats.<br>• Document the threats.<br>• Rate the threats: Risk = Probability * Damage Potential.<br><b>For example</b>, at <b>requirements</b> we list the assets, such as customer data; at <b>design</b> we draw the architecture and look for threats in it; at <b>coding</b> we check for weaknesses such as buffer overruns; at <b>testing</b> we turn the rated threats into test cases. After <b>every change</b>, the model is updated and the highest risks are fixed first.",
       "why": "Book 7.2.1: give the reason (changing requirements, cost), then the six stages repeated at each level. The phase-by-phase split is an application of the text, not a list in the book."
      },
      {
       "type": "written",
       "q": "“Good documentation contributes to the productivity of the organization.” Explain.",
       "ans": "Good documentation lets the organization spend its time on <b>building the product</b> instead of explaining and repairing it.<br>• <b>Improves usability</b>: users learn the software from the manual and work without external help.<br>• <b>Improves reliability</b>: the software does what the documents say, so customers trust it.<br>• <b>Decreases support cost</b>: fewer confused customers means fewer calls. An error found by the customer costs <b>10 to 100 times</b> more than one found before release.<br>• <b>Promotes the product</b>: accurate packaging and marketing material raises sales and protects the reputation.<br>• <b>Avoids legal trouble</b> that wrong or unclear documents can cause.<br><b>Example:</b> when the installation guide is clear, customers install the product themselves. When it is vague, the same question reaches the support desk hundreds of times, and staff are taken away from development.",
       "why": "Book 7.1.2: the three contributions (usability, reliability, support cost) linked to saved time and money."
      },
      {
       "type": "written",
       "q": "Is there a need for software security testing? Justify.",
       "ans": "<b>Yes.</b> Security testing checks how well the software is protected from external elements such as hackers and viruses, and it finds vulnerabilities <b>before release</b>.<br>• <b>Protects information and services</b>, the two important aspects of software security.<br>• <b>Prevents financial and data loss</b> for the users.<br>• <b>Finds weak design and code</b> that hackers use to attack; every such vulnerability is a bug.<br>• <b>Saves time and cost</b>, because a threat found at the design level is cheaper to fix than one in a finished product.<br>• <b>Protects reputation</b> and gives confidence in the product.<br><b>Example:</b> in 2008, hackers got customers' PIN numbers from the main server of an ATM company in New York and stole <b>$180,000</b>. Online banking and smart card systems need this testing for the same reason.<br>Note: security testing is not safety testing.",
       "why": "Book 7.2: say yes, the losses it prevents, weak code as a bug, and the ATM example."
      },
      {
       "type": "written",
       "q": "“While rating the threats, a small calculation has to be performed to find the risk value.” Explain with an example how you will carry out the calculation.",
       "ans": "The risk value comes from one formula:<br><b>Risk = Probability * Damage Potential</b><br>• <b>Probability</b>: how likely the threat is, from 1 (very rare) to 10 (common and definite).<br>• <b>Damage Potential</b>: the damage it causes, from 1 (minimal) to 10 (a catastrophe to the system).<br>So the risk lies between 1 and 100, and the threat is then rated <b>high, medium or low</b>.<br><b>Example</b> (a web shop):<br>• Threat A, stealing the customer database: Probability = 7, Damage Potential = 9, so Risk = 7 * 9 = <b>63</b>.<br>• Threat B, a slow page after many requests: Probability = 7, Damage Potential = 3, so Risk = 7 * 3 = <b>21</b>.<br>• Threat C, a rare error in an internal report: Probability = 2, Damage Potential = 2, so Risk = 2 * 2 = <b>4</b>.<br>The order is A (high), B (medium), C (low), so the development team fixes <b>A first</b>.",
       "why": "Book 7.2.1, Rate the Threats: the formula, both 1 to 10 scales, a worked example and the rating. The book gives no cut-off numbers for high, medium and low."
      },
      {
       "type": "written",
       "q": "If you are a software tester, what are the approaches that you will follow when it comes to security testing?",
       "ans": "Security testing has <b>two approaches</b>, and I would follow both:<br>• <b>1. Testing the security mechanisms</b>: check that functions such as login, access rights and encryption were implemented properly during design and coding.<br>• <b>2. Risk based security testing</b>: think like an <b>attacker</b>, identify the possible risks and develop test cases for them.<br><b>The tasks I would perform:</b><br>• Create security abuse/misuse cases.<br>• List the normative security requirements.<br>• Perform architectural risk analysis.<br>• Build risk-based security test plans.<br>• Use static analysis tools.<br>• Perform the security tests, then penetration testing in the final environment.<br>• Clean up after security breaches.<br><b>Example:</b> for a login page, approach 1 checks that a wrong password is rejected. Approach 2 tries to get in without any password, for example with an over-long input that overruns the buffer.",
       "why": "Book 7.2: the two approaches earn most of the marks, then the list of eight tasks."
      },
      {
       "type": "written",
       "q": "\"Security threat modeling is a structured process that involves various steps to carry out the process of threat detection.\" Explain.",
       "ans": "<b>Threat modeling</b> assesses and documents the system's vulnerability to security risks. Its principle: you cannot make a system secure until you know the threats it can face. It has <b>six stages</b>:<br>• <b>1. Identify assets</b>: what must be protected, such as customer data and orders.<br>• <b>2. Create an architecture overview</b>: describe what the system does with diagrams, and list its technologies.<br>• <b>3. Decompose the application</b>: study the platform, network and host design to build a security profile.<br>• <b>4. Identify the threats</b>: think like a hacker and find network, host and application threats.<br>• <b>5. Document the threats</b>: record the description, target, risk, attack techniques and countermeasures in a template. Risk is left empty here.<br>• <b>6. Rate the threats</b>: Risk = Probability * Damage Potential, then high, medium or low.<br>The result is a list of rated threats, so the development team fixes the most dangerous first.",
       "why": "Book 7.2.1, Figure 7.6: the six stages in order, one line each. The book's list repeats 'Attack Techniques'; its figure text gives countermeasures as the fifth row."
      },
      {
       "type": "written",
       "q": "Case study: National Widgets used a Web site built by Front End Associates for 18 months, then its employees raised security concerns. Front End refused to fix it for free, and an independent code review later found more than six serious security problems. What was the problem that National faced and what was the reason behind it?",
       "ans": "<b>The problem:</b> National's Web site had <b>more than six serious security problems</b>, and the supplier, Front End, first denied them and refused to fix them for free. Fixing them needed much time and cost, and the dispute went to court.<br><b>The reasons:</b><br>• <b>Poor design</b> by Front End in the initial stages of developing the Web pages. This is the root cause.<br>• <b>Ineffective security testing</b>: the company Front End hired only ran a few scanning tools for minor issues and did not look for real vulnerabilities.<br>• <b>No verification by National</b>: it ran the site for 18 months before checking the test report or the code.<br><b>The result:</b> both companies lost lakhs of rupees in legal fees, lost productivity and damaged their reputation.<br><b>The lesson:</b> do threat modeling and risk based testing from the design stage, not only a tool scan at the end.",
       "why": "Book Unit 7 case study (after 7.2.4): name the problem, then poor early design and the weak security testing as reasons."
      },
      {
       "type": "written",
       "q": "Case study: Front End Associates built National Widgets' Web site, hired a company that only ran a few scanning tools as a security test, and refused to fix the security problems or hand over the source code. Do you think Front End was responsible for developing such a Website? Justify.",
       "ans": "<b>Yes, Front End was mainly responsible.</b><br>• <b>It made the poor design</b>: the problems came from the design it adopted in the first stages of development.<br>• <b>It did not test properly</b>: it relied on a company that only ran scanning tools, and it did not check the quality of that work.<br>• <b>It gave a false assurance</b>: it told National there were no security problems.<br>• <b>It did not cooperate</b>: it refused to fix the site for free, refused to give the source code for copyright reasons, and admitted the defects only partially.<br><b>National shares a small part</b>: it accepted the site without its own security review and did not ask for the test report until problems appeared.<br>Still, delivering secure software is the developer's duty, and a vulnerability counts as a bug. So Front End should have corrected it, and it was also the side that lost the most revenue and reputation.",
       "why": "Book Unit 7 case study (after 7.2.4): any clear position works, but it must be justified from the case: poor design, weak testing, refusal to cooperate."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 8: Web Site Testing",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 8",
   "note": "Lecture 5 covers this unit. The exams have copied questions from the book's self assessment, so solve these first. The answers come from the unit's text; where the book's own key contradicts it, the note on the question says so.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "6 questions",
     "items": [
      {
       "type": "tf",
       "q": "Intranet facilitates users to search worldwide for information on any Web site.",
       "a": 1,
       "why": "The statement is false: it is the <b>Internet</b> that lets users across the world search any Web site on any computer (Book 8.1).",
       "ow": [
        "True is wrong because an intranet is private to one organization, so it cannot give worldwide search.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Home pages include a header at the top which represents the type of the site.",
       "a": 1,
       "why": "The statement is false: the header on top of the home page represents the <b>source name</b> of the site, not its type (Book 8.1, Home Page).",
       "ow": [
        "True is wrong because of the word 'type': the header shows whose site it is, as text or with a design and images.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "White box testing is a testing strategy which requires a tester to know the internal design or code.",
       "a": 0,
       "why": "White box testing requires knowledge of the internal working and the code of the system being tested (Book 8.3).",
       "ow": [
        null,
        "False would describe black box testing, where no knowledge of the internal logic, design or code is needed."
       ]
      },
      {
       "type": "tf",
       "q": "Dynamic content is nothing but graphics and text that varies depending on some conditions.",
       "a": 0,
       "why": "Dynamic content is graphics and text that change with conditions such as the time of day or the user's preferences (Book 8.3).",
       "ow": [
        null,
        "False would mean the content is fixed for everyone, which is static content."
       ]
      },
      {
       "type": "tf",
       "q": "While testing the Web compatibility, one needs to decide the main browser and OS for testing depending on the testing tools.",
       "a": 1,
       "why": "The statement is false: the main browsers and operating systems are chosen according to the <b>user group</b> of the Web site (Book 8.4).",
       "ow": [
        "True is wrong because the tools do not decide it: you first identify the major customer group, then pick what they use.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A navigational map helps the user to go straight away to the information which they want.",
       "a": 0,
       "why": "A site map or navigational map lets users go directly to what they want without reading lengthy instructions (Book 8.1, Site Map or Navigational Mapping).",
       "ow": [
        null,
        "False is wrong because reaching the wanted page directly is the very purpose of the map."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "5 questions",
     "items": [
      {
       "type": "mcq",
       "q": "For efficiency, most dynamic content programming is placed on the .............",
       "o": [
        "User's browser",
        "Site map",
        "Web site's server",
        "Cookie file"
       ],
       "a": 2,
       "why": "This is server side programming, and the tester needs access to the Web server to view the code (Book 8.3, Dynamic Content).",
       "ow": [
        "Code in the browser is client-side programming, such as JavaScript embedded in the HTML.",
        "The site map only lists the pages and links of the site.",
        null,
        "A cookie file holds a small piece of text such as login information; it does not hold programs."
       ]
      },
      {
       "type": "mcq",
       "q": "Try resizing the ............ window to test if there is any incorrect wrapping around the graphic.",
       "o": [
        "Browser's",
        "Server's",
        "Database's",
        "Firewall's"
       ],
       "a": 0,
       "why": "Resizing the browser's window shows whether text still wraps correctly around the graphics (Book 8.2.3).",
       "ow": [
        null,
        "Wrapping happens where the page is displayed, not on the server.",
        "The database supplies the content; it does not display the page layout.",
        "A firewall protects the network from intruders and displays no page."
       ]
      },
      {
       "type": "mcq",
       "q": "Load on a server can be determined through the .............",
       "o": [
        "Number of graphics on the page",
        "Number of links on the site map",
        "Number of browser versions",
        "Number of hits per unit time"
       ],
       "a": 3,
       "why": "The load on a server is determined by the number of hits per unit time (Book 8.1, Concurrent Users).",
       "ow": [
        "Many graphics raise the download time of a page, but they do not measure the load on the server.",
        "The links on the map are checked for existence and correctness, not load.",
        "Browser versions matter in compatibility testing.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The testing that can be performed in inter-operability conditions is .............",
       "o": [
        "Black box testing",
        "Gray box testing",
        "White box testing",
        "Text testing"
       ],
       "a": 1,
       "why": "Gray box testing can be performed in complex design environments and under inter-operability conditions (Book 8.3).",
       "ow": [
        "Black box testing checks the site from outside without any knowledge of its design.",
        null,
        "White box testing works on the internal code; the book gives the inter-operability case to gray box.",
        "Text testing checks audience level, terminology, accuracy and spelling."
       ]
      },
      {
       "type": "mcq",
       "q": "If you use ............ for storing statistical data, verify that totals are being accounted properly.",
       "o": [
        "Applets",
        "Hyperlinks",
        "Firewalls",
        "Cookies"
       ],
       "a": 3,
       "why": "When cookies store statistical data, check that the totals are counted properly and that the cookies are encrypted (Book 8.1, Cookies).",
       "ow": [
        "An applet is a small program embedded in another application.",
        "Hyperlinks take the user to another page; they store nothing.",
        "A firewall controls access to the network; it does not store site statistics.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "5 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Which of these is NOT one of the applications that run in Web pages?",
       "o": [
        "Applets",
        "Java scripts",
        "Plug-ins",
        "CGI scripts"
       ],
       "a": 3,
       "why": "CGI scripts are not in the book's list of applications that run in Web pages (Book 8.1); they run on the Web server (not in the unit; general knowledge).",
       "ow": [
        "Applets do run in Web pages: a small program embedded in another application.",
        "Java scripts do run in Web pages and make them interactive.",
        "Plug-ins do run in Web pages as helper applications.",
        null
       ],
       "key": "The book's question is 'Identify the applications that run in Web pages' and its key has three right choices: Applets, Java scripts, Plug-ins. Rewritten as NOT to have one answer."
      },
      {
       "type": "mcq",
       "q": "Identify the applications that run on the server side.",
       "o": [
        "Database interfaces",
        "Java scripts",
        "Dynamic page generators",
        "Logging applications",
        "All of the above"
       ],
       "a": 4,
       "why": "The book lists JavaScript, database interfaces, logging applications and dynamic page generators as running on the server side (Book 8.1).",
       "ow": [
        "These do run on the server side, but they are not the only ones in the list.",
        "The book lists JavaScript on the server side too, but not alone.",
        "These are in the book's server side list as well, next to the other three.",
        "These do run on the server side, but the other three do too.",
        null
       ],
       "key": "The book's key says Database interfaces, Java scripts, Logging applications, but section 8.1 also lists dynamic page generators on the server side. All four choices are right by the text, so 'All of the above' was added. If the exam asks which one is NOT, the book's key points to Dynamic page generators."
      },
      {
       "type": "mcq",
       "q": "While testing for software compatibility configurations, one must test for:",
       "o": [
        "Input/output (I/O) devices extension",
        "Connections types",
        "RAM"
       ],
       "a": 0,
       "why": "It is in the software compatibility list, with operating system versions, network software, concurrent applications, online services and firewalls (Book 8.4).",
       "ow": [
        null,
        "The connection method belongs to the hardware list, as 'Methodology in Connection'.",
        "RAM is in the hardware configuration list, with CPU types and graphics cards."
       ],
       "key": "The book's key says Input/output (I/O) devices, Extension, RAM, but section 8.4 puts RAM in the hardware list. The text also has 'Input/output (I/O) devices extension' as one item, so the book's choices (i) and (ii) are joined here. If the exam uses the book's key, the odd one out is Connections types."
      },
      {
       "type": "mcq",
       "q": "In a Web site, content can take all of these forms EXCEPT:",
       "o": [
        "Internet resources",
        "Graphic images",
        "Sounds",
        "Downloadable movie clips"
       ],
       "a": 0,
       "why": "Internet resources are not in the book's list of content forms, which are text, graphics, sounds, movie clips, fields and advertisements (Book 8.1, Content).",
       "ow": [
        null,
        "Graphics are the second item in the list of content forms.",
        "Sounds are the third item in the list of content forms.",
        "Movie clips that can be downloaded are the fourth item in the list."
       ],
       "key": "The book's question is 'In a Web site, content can take the form of' and its key has three right choices: Graphic images, Sounds, Downloadable movie clips. Rewritten as EXCEPT to have one answer."
      },
      {
       "type": "mcq",
       "q": "Name the testing strategy that is used to test that a Web site functions properly across different hardware and software environments.",
       "o": [
        "White box testing",
        "Black box testing",
        "Gray box testing",
        "Compatibility testing"
       ],
       "a": 3,
       "why": "Configuration and compatibility testing checks the site on combinations of software and hardware (Book 8.4).",
       "ow": [
        "White box testing checks the internal code, such as dynamic content and database-driven pages.",
        "Black box testing checks text, hyperlinks, graphics and forms without knowing the design.",
        "Gray box testing isolates defects caused by bad design or bad implementation.",
        null
       ]
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "14 questions",
     "items": [
      {
       "type": "written",
       "q": "“Once the Web site goals have been defined, it is important to have metrics and mechanisms to determine whether the site is providing the defined benefits or not.” Mention the metrics used to measure the Web site's performance.",
       "ans": "<b>Metrics tied to the goals of the site:</b><br>• <b>Number of visits</b> to the site.<br>• <b>Number of clicks</b> needed for basic navigation; fewer clicks is better.<br>• <b>Average time spent</b> on the site by a potential customer.<br>• <b>Success of the visit</b>: whether customers find the required information and place an order comfortably.<br><b>Metrics of technical performance:</b><br>• <b>Number of hits per unit time</b>, which determines the load on the server.<br>• <b>Web server response time</b> and <b>database query response time</b>.<br>• <b>Page loading speed</b> at different connection speeds; the home page should load fastest.<br>• <b>Number of concurrent users</b> the site can serve.<br><b>Mechanisms:</b> Web load testing tools and Web robot downloading tools collect these numbers.<br><b>Example:</b> if visitors need nine clicks to place an order and most of them leave, the site is not giving its defined benefit.",
       "why": "Book 8.1: the goals list (visits, clicks, average time) and the Performance and Concurrent Users points."
      },
      {
       "type": "written",
       "q": "“While testing a Web site we need to consider some points”. Discuss those points.",
       "ans": "A Web site is a <b>client/server application</b>, so the tester looks at more than the pages. Importance should be given to:<br>• <b>Interactions between pages</b> created using scripting languages.<br>• <b>TCP/IP communications</b>, which carry the data between devices.<br>• <b>Internet connections</b> of different speeds.<br>• <b>Firewalls</b>, which may block part of the traffic.<br>• <b>Applications that run in Web pages</b>: applets, Java scripts and plug-ins.<br>• <b>Applications that run on the server side</b>: JavaScript, database interfaces, logging applications and dynamic page generators.<br>The tester must also consider the <b>differences between versions</b> of servers, browsers and platforms, connection speeds, rapidly changing technologies, and multiple standards and protocols.<br><b>Example:</b> an order page may work on a fast office network with the newest browser, but fail for a customer with a slow connection, an old browser or a strict firewall. All these cases must be tested.",
       "why": "Book 8.1: the six numbered points plus the differences between versions, speeds and standards."
      },
      {
       "type": "written",
       "q": "“A site map and/or navigational map help the user to go straight away to the information which they want”. Discuss how a site map can be tested.",
       "ans": "A <b>site map</b> lists all the pages of the site, so experienced users go straight to their target and new users learn where things are. The tester compares the map with the real site and checks:<br>• <b>Appropriate</b>: is the site map suitable and clear?<br>• <b>Real links</b>: does each link on the map really exist?<br>• <b>Complete</b>: are there links on the site that are left out of the map?<br>• <b>Navigation bar present</b> on every page?<br>• <b>Navigation bar consistent</b> throughout the site?<br>• <b>Links work</b> on each page, and are they organized in an intuitive manner?<br><b>How:</b> click every link on the map and confirm that it opens the right page with no broken link. Then take the pages of the site one by one and find each on the map.<br><b>Example:</b> on Apple's site map, choosing a topic under 'About Apple' should open exactly that page.",
       "why": "Book 8.1, Site Map or Navigational Mapping: the six questions (a) to (f)."
      },
      {
       "type": "written",
       "q": "“In a Web site, patterns and pictures take away the user”. Explain how this issue can be addressed.",
       "ans": "Patterns, bright colours and pictures <b>divert the user's attention</b> from the content and can make the text hard to read. To address this:<br>• <b>Use little or no background</b>; a single plain background is the safest.<br>• If a background is required, <b>avoid bright colours</b> and strong patterns.<br>• Keep bold text, big fonts and blinking text to a <b>minimum</b>.<br>• Use a picture only if it <b>adds value</b> to the page, because large images also consume bandwidth.<br>• Place images with correct <b>wrap-around</b>, so the text that refers to them stays next to them.<br><b>How to test:</b> open each page with different browsers, colour depths and display sizes, and check that all the text can be read easily.<br><b>Example:</b> in the book's figures, the page with no background (8.3) is read easily, while the same kind of page with a background colour (8.4) is hard to read.",
       "why": "Book 8.1, points 4 to 8 (Content, Colors/Backgrounds, Images, Wrap-around): little or no background and no bright colours."
      },
      {
       "type": "written",
       "q": "Assume you are using cookies to store some statistical data in your Web site. Briefly explain how you will handle cookies safely.",
       "ans": "<b>Cookies</b> are small pieces of text that the browser stores on the user's computer. Since the user, or an attacker on that computer, can reach the file, I would:<br>• <b>Encrypt the cookies</b>, so that they cannot be read, edited or modified.<br>• <b>Verify the totals</b>: check that the statistical data is counted properly, with no visit missed or counted twice.<br>• <b>Check that the cookies work</b>: they are created, read and updated correctly.<br>• <b>Keep login information encrypted</b> too, if any is stored.<br><b>How to test:</b> visit the site a known number of times and compare the counter with that number. Then open the cookie file to confirm that it is not readable, change it by hand, and confirm that the site rejects it.<br><b>Example:</b> after 5 visits the counter must show 5. If a user edits the cookie to 500, the site must not accept the value.",
       "why": "Book 8.1, Cookies: two marked points, encryption (cannot be edited) and totals counted properly. The hand-edit test is an application of them."
      },
      {
       "type": "written",
       "q": "Explain as to why a Web site tester should not depend on spell checkers for checking text.",
       "ans": "A spell checker checks only the <b>regular text</b> of the page. It may miss text that is inside:<br>• <b>Graphics</b>, such as a logo or banner with words in it.<br>• <b>Scrolling marquees</b>.<br>• <b>Drop down lists</b>.<br>• <b>Forms</b>, such as labels and buttons.<br>It also knows only words, not meaning, so it cannot judge:<br>• The <b>accuracy</b> of the information, e-mail addresses, phone numbers and postal addresses.<br>• The <b>terminology</b>, and whether the text suits the audience level.<br>• The copyright notice, its date and the page <b>titles</b>.<br>• A correctly spelled but <b>wrong word</b>, such as 'form' instead of 'from'.<br>So the tester must also <b>check the text manually</b>.<br><b>Example:</b> a banner image that says 'Big Discuont' passes the spell checker, because for it the banner is a picture and not text.",
       "why": "Book 8.2.1: graphics, scrolling marquees, drop down lists and forms are the marked words, then manual checking."
      },
      {
       "type": "written",
       "q": "“The graphic or text that varies depending on some conditions” is called as dynamic content. Analyze how a developer can create dynamic content.",
       "ans": "<b>Dynamic content</b> changes with conditions such as the time of day, the user's preferences or the user's actions. A developer can create it in these ways:<br>• <b>Client-side programming</b>: write a simple scripting language such as <b>JavaScript</b> and embed it within the HTML. It runs in the browser.<br>• <b>Server side programming</b>: place the program on the <b>Web site's server</b>. Most dynamic content is done this way for efficiency.<br>• <b>Database-driven pages</b>: HTML gives a simple layout, and the pictures, descriptions and prices are taken from a database such as MySQL or Oracle.<br>• <b>Programmatically created pages</b>: the designer enters data, drags and drops elements in a layout program, and the HTML is generated.<br><b>Testing:</b> this is white box work. For server side code the tester needs access to the Web server, and checks that the result meets the designer's expectations.<br><b>Example:</b> a page that shows 'Good morning' or 'Good evening' by the time of day.",
       "why": "Book 8.3, White Box Testing points 1 to 3: client-side against server side programming is the core of the answer."
      },
      {
       "type": "written",
       "q": "“Gray box testing is a mix of black box and white box testing”. Explain how gray box testing is different from other two testing strategies.",
       "ans": "The three strategies differ in <b>how much the tester knows</b> and <b>what they look for</b>:<br>• <b>Black box</b>: no knowledge of internal logic, design or code. It tests text, hyperlinks, graphics and forms from the user's side.<br>• <b>White box</b>: full knowledge of the internal working and code. It tests dynamic content, database-driven pages, server load and security.<br>• <b>Gray box</b>: an understanding of the Web site that is enough to design test cases and test data. Its purpose is to isolate defects caused by <b>bad design or bad implementation</b>.<br>Gray box also works in complex design environments and under <b>inter-operability conditions</b>, and finds issues the other two cannot address. Its limit: it does not cover context specific errors.<br><b>Example</b> (a form that mails articles to users): entering valid and invalid e-mail addresses is the black box part. Analyzing how the JavaScript detects an invalid address and stops the mail is the white box part. Doing both is gray box testing.",
       "why": "Book 8.2 and 8.3: knowledge needed, purpose, where it applies, and the e-mail form example."
      },
      {
       "type": "written",
       "q": "“While testing a Web site, the tester has to develop some test cases”. Explain the importance of test cases.",
       "ans": "A <b>test case</b> is a set of inputs, steps and an <b>expected result</b> that checks one part of the Web site. Test cases are important because they:<br>• <b>Make the goal clear</b>: the tester compares the actual result with the expected one and sees any deviation.<br>• <b>Give coverage</b>: both the functional and the structural aspects of the site are tested, and nothing is forgotten.<br>• <b>Target the risks</b>: in gray box testing, the threats are mapped to parameters, and test cases are written for them.<br>• <b>Can be repeated</b> after every change, manually or with tools.<br>• <b>Give metrics</b>: their results are reported and documented.<br><b>Examples:</b><br>• A mobile number of 10 digits is accepted; one of 9 digits is rejected.<br>• An anonymous user tries to transfer money; the site must refuse. In the unit's case study, this test case uncovered a serious bug.",
       "why": "Book 8.3 (gray box steps 4 to 7 and the case study) and 8.1 (Data Verification). The definition of a test case is general knowledge, not in the unit."
      },
      {
       "type": "written",
       "q": "Even though a Web site is performing satisfactorily with Win XP, testing is recommended. Discuss.",
       "ans": "<b>Yes, testing is still needed</b>, because working on Windows XP proves only <b>one environment</b>, while visitors use many. Configuration and compatibility testing checks the others:<br>• <b>Operating systems</b>: Vista, Linux and Mac. Some fonts and plug-ins exist on one system only.<br>• <b>Browsers</b>: Internet Explorer, Netscape, Mozilla and Chrome show the same page differently. Older versions may not support SSL properly.<br>• <b>Display</b>: resolutions, colour depths and font sizes.<br>• <b>Hardware</b>: CPU, RAM, graphics cards and printers.<br>• <b>Connection speed</b>: modem against high-speed lines.<br>Other kinds of testing are needed too, such as security, load with many concurrent users, and retesting after content upgrades.<br>Since not everything can be tested, first identify the <b>major customer group</b>, then choose the main browsers and operating systems they use.<br><b>Example:</b> a 600x800 image may look good on a MAC but not on an IBM computer.",
       "why": "Book 8.4 and 8.1 (Operating Systems, Browsers, Combinations): one working platform does not prove the others."
      },
      {
       "type": "written",
       "q": "Target audience group should be considered while testing a Web site. Justify the statement.",
       "ans": "The Web site is built <b>for its users</b>, so the tester must check it the way those users will see it. The audience decides:<br>• <b>Browsers and operating systems</b> to test: first identify the major customer group, then choose what they use.<br>• <b>Connection speed</b>: intra-organizational users usually have high speeds and similar browsers. Internet-wide users have a wide variety of both.<br>• <b>Text</b>: the audience level, the terminology and the depth of the content.<br>• <b>Ease of use</b>: new users need instructions and a site map, and the site should suit handicapped and blind users.<br>• <b>Load</b>: how many users come at the same time.<br>Without this, effort is wasted on platforms nobody uses, and the real users meet the bugs.<br><b>Example:</b> a company's internal site can be tested mainly on the company's one browser. A site that announces exam results must be tested on many browsers, on slow connections and with thousands of students together.",
       "why": "Book 8.4 (user group decides browsers and OS), 8.2.1 (audience level) and the end of 8.1 (intra-organizational against Internet-wide)."
      },
      {
       "type": "written",
       "q": "Text, graphic, hyperlinks, and forms are the fundamental elements of a Web site. Explain black box testing for these fundamental elements.",
       "ans": "In <b>black box testing</b> the tester uses the site like a visitor, without knowing its internal logic, design or code.<br>• <b>Text</b>: check the audience level, terminology, accuracy, spelling and punctuation. Check contact details, copyright notices and page titles. Check manually the text in graphics, lists and forms, which spell checkers miss.<br>• <b>Hyperlinks</b>: each link opens the correct destination. Links are noticeable, text links are underlined, and the mouse pointer changes to a hand.<br>• <b>Graphics</b>: all graphics load and display. Text wraps correctly around them when the browser's window is resized. Too many graphics slow the page.<br>• <b>Forms</b>: text boxes, list boxes and fields accept the right data, the submit button works, and the user gets the expected reply.<br><b>Example:</b> on Google's sign up form, enter the first name, last name, login name and password, submit, and check that the login information is received.",
       "why": "Book 8.2.1 to 8.2.4: two or three checks for each of the four elements."
      },
      {
       "type": "written",
       "q": "Case study: a large merchant organization built an e-commerce Web site and used a third party's payment software to transfer customers' funds to merchant accounts. Risk analysis showed fake transactions between the payments interface and the Web site. How was the merchant organization able to identify the first bug associated with their Web site?",
       "ans": "It used a <b>high-level security risk analysis</b> followed by <b>systematic white box testing</b>.<br>• <b>1. Risk analysis</b> showed that a risk occurred while a transaction was processed, between the payments interface and the Web site: fake transactions.<br>• <b>2. Interface diagrams</b>: all the module interfaces of the payments interface were determined.<br>• <b>3. Trust relationship boundaries</b>: the interactions between modules were represented with them.<br>• <b>4. Data flows</b> among the modules were drawn.<br>• <b>5. Test cases</b> were developed from this information. One checked whether an <b>anonymous user</b> could perform a transaction.<br><b>The bug found:</b> the system allowed anonymous users to perform transactions, because one path did not validate the user inputs. A test transfer from an invalid external account to the merchant account was completed successfully, which confirmed it.<br><b>Conclusion:</b> white box testing of important modules quickly uncovers design assumptions and implementation errors.",
       "why": "Book Unit 8 case study (after 8.4): risk analysis, then interface diagrams, trust boundaries, data flow and the anonymous-user test case."
      },
      {
       "type": "written",
       "q": "Case study: white box testing of a merchant's e-commerce Web site showed that its payments interface accepted anonymous transactions, and that the payment customer service component had a weak authentication channel. Explain how an attacker was able to perform anonymous transactions.",
       "ans": "The attacker used two weaknesses in the Web site:<br>• <b>1. Missing input validation</b>: on one path the system did not validate the user inputs, so it never checked who was making the transaction. An <b>anonymous user</b> could send a transfer through an <b>unauthenticated channel</b>, and even a transfer from an invalid external account was completed.<br>• <b>2. Weak authentication channel</b> in the payment customer service component: the attacker could directly gain access to the merchant organization's accounts.<br><b>What he did with it:</b> using this access, he made transactions from the merchant account to a <b>non-merchant account</b>, so the customers' payments were funneled away.<br><b>The damage:</b> financial loss for the customers, and loss of credibility and reputation for the merchant.<br><b>The fix:</b> require authentication for every transaction, validate all inputs and account numbers on the server, and repeat the tests.",
       "why": "Book Unit 8 case study (after 8.4): unvalidated path, then weak authentication, then money moved to a non-merchant account. The fix is an added recommendation, not in the case."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "1 questions",
     "items": [
      {
       "type": "written",
       "q": "When we use a bank's Web site for online transaction, it asks for some details. Which among those details can be considered as test cases for black box testing?",
       "ans": "Every field the customer fills in is an input, so <b>each one can be a black box test case</b>: give a value and check the response, without looking at the code.<br>• <b>User name / customer ID</b>: correct, wrong, empty.<br>• <b>Password or PIN</b>: correct → login; wrong → refused; wrong several times → locked.<br>• <b>Account number of the receiver</b>: valid; too short; with letters; an account that does not exist.<br>• <b>Amount</b>: normal; 0; negative; letters; equal to the balance; more than the balance; just above the daily limit.<br>• <b>Card number, expiry date, CVV</b>: valid; expired card; missing digit.<br>• <b>One-time code (OTP)</b>: correct; wrong; expired.<br>• <b>Date of the transfer</b>: today; a past date.<br>Use <b>equivalence partitioning</b> (one value from each class) and <b>boundary values</b>. How the bank encrypts or stores these details is not black box: that needs the inside, so it is white box testing.",
       "why": "The book gives the task without an answer (Unit 8, 8.2, after the Google form). The list is ours, built on black box testing of forms."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 9: Automation Testing",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 9",
   "note": "This unit is in the book but not in the lecture slides, so do it after the units the lectures cover. The answers come from the unit's text.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "7 questions",
     "items": [
      {
       "type": "tf",
       "q": "Automating testing requires a formal manual testing process which exists in the firm.",
       "a": 0,
       "why": "Automation automates an existing manual process, and it needs complete test cases with predictable results to start from (Book 9, Introduction and 9.1).",
       "ow": [
        null,
        "False is wrong because without a defined manual process and its test cases there is nothing to automate."
       ],
       "key": "The book's key says True. The unit does not say this in these words; it says automation involves automating a manual process (Introduction) and needs complete test cases (Section 9.1)."
      },
      {
       "type": "tf",
       "q": "Automated software testing does not help in improving accuracy.",
       "a": 1,
       "why": "The statement is false: improving accuracy is one of the listed benefits, because automated tests repeat the same steps precisely and always record detailed results (Book 9.1).",
       "ow": [
        "True is wrong because it is the manual tester, however careful, who makes mistakes in monotonous testing.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Gorilla testing is considered as an important testing technique in software testing, especially in gaming technology.",
       "a": 0,
       "why": "Gorilla testing is highly recommended for gaming software, where a child may press the keys arbitrarily (Book 9.2.1).",
       "ow": [
        null,
        "False is wrong because the book recommends it for games by name, and also for users who do not know the software."
       ]
      },
      {
       "type": "tf",
       "q": "It is not important to know who would perform the beta test.",
       "a": 1,
       "why": "The statement is false: the first assumption before planning a beta test is that it is important to decide who performs it, so you must specify the type of beta tester required (Book 9.3.2).",
       "ow": [
        "True is wrong because a beta tester interested only in low level operation would not report the usability bugs you want to find.",
        null
       ],
       "key": "The book's key says True, but section 9.3.2 says 'It is Important to Decide Who Performs the Beta Test', so the statement is false by the text."
      },
      {
       "type": "tf",
       "q": "Using smart monkey testing, it is possible to confirm vast testing projects.",
       "a": 0,
       "why": "With smart monkey testing it is possible to confirm vast testing projects and use different testing tools (Book 9.2.2).",
       "ow": [
        null,
        "False would fit dumb monkey testing, which is the lowest level and is not planned."
       ]
      },
      {
       "type": "tf",
       "q": "Random testing is not a type of functional testing.",
       "a": 1,
       "why": "The statement is false: the book defines random testing as a type of functional testing, used when the problem is complex and not every combination can be tested (Book 9.2).",
       "ow": [
        "True is wrong because it contradicts the first sentence of the random testing section.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Stubs are tools that are used to control and operate the software being tested.",
       "a": 1,
       "why": "The statement is false: that is the definition of <b>drivers</b>. Stubs receive or resend the data that the software sends (Book 9.1.1).",
       "ow": [
        "True is wrong because the book says stubs do not control or operate the software being tested.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "5 questions",
     "items": [
      {
       "type": "mcq",
       "q": "............ is a process performed by using software.",
       "o": [
        "Manual testing",
        "Automated testing",
        "Bug bash",
        "Beta testing"
       ],
       "a": 1,
       "why": "Automation testing is a process carried out using software, without manual intervention (Book 9, Introduction).",
       "ow": [
        "Manual testing is carried out by a person, step by step.",
        null,
        "In a bug bash, people from all roles look for bugs in a chosen area of the product.",
        "Beta testing is done by selected customers who use the product in the real world."
       ]
      },
      {
       "type": "mcq",
       "q": "............ uses an automatic test program.",
       "o": [
        "Bug bash",
        "Beta testing",
        "Test sharing",
        "Software testing"
       ],
       "a": 3,
       "why": "Of these four, only software testing can be run by an automatic test program: in automated testing, all the tests are performed in the test program (Book 9, Introduction).",
       "ow": [
        "A bug bash depends on the whole team searching for bugs together.",
        "Beta testing depends on real customers using the product.",
        "Test sharing means testers swap their test responsibilities.",
        null
       ],
       "key": "The book's key says 'Software testing'. The more exact term by the unit is 'Automated (software) testing', since software testing can also be manual. Followed the key and left the exact term out of the choices."
      },
      {
       "type": "mcq",
       "q": "Beta testing is known as a ............ method of testing.",
       "o": [
        "External",
        "Internal",
        "Random",
        "White box"
       ],
       "a": 0,
       "why": "Beta testing is an external method: selected customers use the software in the real world (Book 9.3.2).",
       "ow": [
        null,
        "Test sharing is the internal method for identifying bugs.",
        "Random testing uses random inputs, as in gorilla and monkey testing.",
        "White box testing needs knowledge of the code, which customers do not have."
       ]
      },
      {
       "type": "mcq",
       "q": "............ technique is mainly performed by the individual who has basic knowledge of testing.",
       "o": [
        "Dumb monkey testing",
        "Smart monkey testing",
        "Semi-smart monkey testing",
        "Adaptive random testing"
       ],
       "a": 2,
       "why": "Semi-smart monkey testing is performed by individuals with basic knowledge in testing, and works best in small groups (Book 9.2.2).",
       "ow": [
        "Dumb monkey testing can be run by anyone with limited or no knowledge of testing.",
        "Smart monkey testing is the advanced type used by testers for stress and load testing.",
        null,
        "Adaptive random testing is a family of algorithms that spread the test cases evenly over the input domain."
       ]
      },
      {
       "type": "mcq",
       "q": "............ is a type of testing technique which is used to verify defensive programming.",
       "o": [
        "Regression testing",
        "Load testing",
        "Beta testing",
        "Gorilla testing"
       ],
       "a": 3,
       "why": "Gorilla testing presses keys arbitrarily to verify that the program puts up with incorrect input, which is defensive programming (Book 9.2.1).",
       "ow": [
        "Regression testing checks that a change did not break what worked before.",
        "Load testing raises the work to the limits of the system's specifications.",
        "Beta testing lets selected customers validate the finished product.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "5 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Which among the following testing processes is used to determine the speed or effectiveness of software?",
       "o": [
        "Performance testing",
        "Load testing",
        "Stress testing",
        "Exception testing"
       ],
       "a": 0,
       "why": "Performance testing determines the speed or effectiveness of software, for example by measuring response time (Book 9.1).",
       "ow": [
        null,
        "Load testing is one part of performance testing: it pushes the work level near the limits of the specifications.",
        "Stress testing checks for steady performance under extreme and adverse conditions.",
        "Exception (negative) testing checks that the methods handle exceptions."
       ]
      },
      {
       "type": "mcq",
       "q": "Which among the following tools is used to bring stresses and loads to the software being tested?",
       "o": [
        "Stress and load tools",
        "Stubs",
        "Drivers",
        "Viewers and monitors"
       ],
       "a": 0,
       "why": "They test extreme conditions such as the maximum number of concurrent users or transactions (Book 9.1.1).",
       "ow": [
        null,
        "Stubs receive or resend the data the software sends, for example in place of a printer.",
        "Drivers control and operate the software being tested, such as a batch file.",
        "Viewers and monitors show details of the operation that are normally not visible."
       ]
      },
      {
       "type": "mcq",
       "q": "Which tool allows the tester to view details of the software's operation that otherwise would not have been possible to see normally?",
       "o": [
        "Stubs",
        "Drivers",
        "Viewers and monitor",
        "Interference injector"
       ],
       "a": 2,
       "why": "A viewer or monitor, such as a code coverage or communications analyzer, shows data that an average user cannot see (Book 9.1.1).",
       "ow": [
        "Stubs stand in for external devices by receiving the software's data.",
        "Drivers send keystrokes or commands to run the software; they do not display its internals.",
        null,
        "An interference injector changes resources randomly to disturb the software."
       ]
      },
      {
       "type": "mcq",
       "q": "Which tool is used as a part of test management program?",
       "o": [
        "Bug bash",
        "Noise generator",
        "Interference injector",
        "Driver"
       ],
       "a": 0,
       "why": "A bug bash is used as part of the test management program: developers, testers, managers and others search one area for bugs (Book 9.3).",
       "ow": [
        null,
        "A noise generator is a test tool that works like stress tools but more randomly.",
        "An interference injector belongs to the same random tool class as the noise generator.",
        "A driver controls and operates the software being tested."
       ]
      },
      {
       "type": "mcq",
       "q": "Identify the initial and the lowest level of testing service.",
       "o": [
        "Semi-smart monkey testing",
        "Dumb monkey testing",
        "Gorilla testing",
        "Smart monkey testing"
       ],
       "a": 1,
       "why": "Dumb monkey testing is the initial and lowest level, with no planning and no testing knowledge needed (Book 9.2.2).",
       "ow": [
        "This is the next stage after the dumb monkey and needs basic knowledge of testing.",
        null,
        "Gorilla testing is a separate random technique that verifies defensive programming.",
        "This is the third and most capable type, valuable for stress and load testing but expensive."
       ]
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "15 questions",
     "items": [
      {
       "type": "written",
       "q": "“Load testing is a testing process of subjecting a computer, peripherals, server, network or application to a work level that is approaching the limits of its specifications.” Explain briefly.",
       "ans": "<b>Load testing</b> raises the work given to a system step by step until it is <b>close to the limits of its specifications</b>, and watches how it behaves. It is one part of the wider <b>performance testing</b>.<br><b>Where it is done:</b><br>• In the <b>laboratory</b>, under controlled conditions, to compare systems or to measure one system precisely.<br>• In the <b>field</b>, to get a qualitative idea of performance in the real world.<br><b>Examples:</b><br>• Transferring a number of tasks to a printer at a time.<br>• Loading a server with a large amount of e-mail traffic.<br>• Operating multiple applications on a computer server.<br><b>Why automate it:</b> a tester cannot bring thousands of real users together, but a tool can simulate them, for example HP's Load Runner.<br><b>Against stress testing:</b> load testing approaches the specified limits, while stress testing uses extreme conditions that cross the normal limits.",
       "why": "Book 9.1, point 6 (Load): the definition, lab and field, and the three examples."
      },
      {
       "type": "written",
       "q": "“In the beta testing process, the software is launched for a selected group of customers who use the software in the real world.” Discuss.",
       "ans": "<b>Beta testing</b> is an <b>external</b> method of testing. After the product is developed, a selected group of customers uses it in real conditions and reports bugs, to confirm that it is ready for use.<br><b>Points to settle before a beta test:</b><br>• <b>Who performs it</b>: choose the type of tester that suits the bugs you want to find.<br>• <b>Do they really use it?</b> If no bugs are reported, it may mean the product was hardly used.<br>• <b>Compatibility and configuration bugs</b>: participants should represent the target users, since their machines differ.<br>• <b>Not for functionality bugs</b>: it comes at the end of development, so little time is left to fix them.<br>• <b>Quick fixes</b>: the team must be ready with solutions for critical bugs.<br><b>Example:</b> a company gives its new photo editor to 200 customers with different computers. It works in the office, but some customers report that it crashes with a certain graphics card.",
       "why": "Book 9.3.2: external, selected customers, real world, end of development, and the five assumptions."
      },
      {
       "type": "written",
       "q": "“Regression testing is defined as a testing process which is carried out in case the software is modified for any reason.” Discuss with example.",
       "ans": "<b>Regression testing</b> tests again software that was already tested, after a change such as a new feature, a bug fix, a patch or a new configuration.<br><b>It verifies that:</b><br>• The application <b>works as specified</b> after the change.<br>• The change <b>did not introduce new bugs</b> or harm functions that worked before.<br><b>Why automate it:</b> the same tests are repeated after every change, which is tedious and error prone by hand. Automated tests run again at no extra cost, even at night. Tools: SilkTest from Borland, and QuickTest Professional from HP.<br><b>When it matters most:</b> in methods with small, frequent changes based on user feedback, because every change needs another round.<br><b>Example:</b> a shopping site adds payment by wallet. The tester checks the new payment, and then repeats the old tests for login, cart, card payment and order cancelling. If card payment now fails, regression testing has found a side effect of the change.",
       "why": "Book 9.1, point 2 (Regression) and the Introduction: definition, the two checks, and an example of a change."
      },
      {
       "type": "written",
       "q": "Assume that you have developed a macro in an application. What would be the pointers when you test the same?",
       "ans": "A <b>macro</b> records keyboard and mouse actions and plays them back, so it is a type of <b>driver tool</b>. When I test it I would check:<br>• <b>Correct playback</b>: it repeats exactly the recorded actions, in the same order.<br>• <b>Verification</b>: a macro <b>cannot check results by itself</b>, so I must confirm that the results are as expected.<br>• <b>Playback speed</b>: if the application is slower than expected, the macro clicks the wrong thing at the wrong time. If the macro is too slow, time is wasted.<br>• <b>Waiting</b>: a programmed macro should wait for a <b>condition</b>, not for a fixed delay.<br>• <b>Loops and prompts</b>: it repeats the right number of times, and its messages to the tester are clear.<br>• <b>Limits</b>: no variables or decision statements, so different data needs a separate test.<br><b>Example:</b> a page normally loads in 20 seconds. Run the macro while the page takes 30 seconds, and check that it does not click too early.",
       "why": "Book 9.1.2: no verification and playback speed are the two main issues, then the points about programmed macros."
      },
      {
       "type": "written",
       "q": "“Monkey testing is used with fully automated testing tool.” Discuss briefly.",
       "ans": "<b>Monkey testing</b> is a random, <b>black-box</b> technique. An automated tool sends random mouse clicks and keystrokes to the application, like a monkey playing with the keyboard, to see if it fails. A person could not produce that amount of random input, so a fully automated tool is used.<br><b>Types:</b><br>• <b>Dumb monkey</b>: the initial and lowest level. It needs no planning and no testing knowledge, and gives quick results.<br>• <b>Semi-smart monkey</b>: run by people with basic testing knowledge, in small groups. It interprets the requirements first and logs the bugs.<br>• <b>Smart monkey</b>: used by testers for vast projects, and valuable for stress and load testing. It tracks system usage and finds memory or resource bugs, but it is very expensive to develop.<br><b>Example:</b> the tool clicks randomly in a drawing program all night. In the morning, the log shows the actions just before the crash.<br>It is valuable, but it is not the only technique to use.",
       "why": "Book 9.2.2: random clicks and keystrokes, black-box, and the three types with a point on each."
      },
      {
       "type": "written",
       "q": "“While performing automation software testing, a tester will come across various testing tools.” Discuss any two test tools.",
       "ans": "The tool is chosen by the type of software being tested. Two important ones are drivers and stubs.<br><b>1. Drivers</b> control and operate the software being tested.<br>• Examples: a batch file, a Java or Perl script, or the Windows Task Scheduler running test programs.<br>• A second computer can replace the keyboard and mouse and send keystrokes automatically. This is <b>non-invasive</b>, because nothing extra runs on the tested system.<br><b>2. Stubs</b> receive or resend the data that the software sends. They do <b>not</b> control the software.<br>• They are used when the software talks to external devices, and allow testing without the hardware.<br>• Example: replace a printer with a computer running stub software, so a single missing pixel is detected accurately.<br><b>The difference:</b> a driver <b>gives input</b> to the software, while a stub <b>takes its output</b>.<br>Other tools are viewers and monitors, stress and load tools, interference injectors and noise generators, and analysis tools.",
       "why": "Book 9.1.1: any two tools with a definition and an example each; drivers and stubs are the easiest pair to contrast."
      },
      {
       "type": "written",
       "q": "“The functional testing process is executed to check whether the software application performs and functions according to the design specifications.” Explain briefly.",
       "ans": "<b>Functional testing</b> checks <b>what</b> the application does against its design specifications: for each input, is the output the specified one?<br><b>How it is done:</b><br>• The test engineers <b>analyze the application</b> and its specifications.<br>• They develop a <b>complete test plan</b> covering all the functional areas and features.<br>• The plan contains <b>test cases</b> that show how each feature is tested.<br>• The tests are run, and the <b>actual results are compared</b> with the expected ones.<br>It is one of the types that can be <b>automated</b>, for example with SilkTest or QuickTest Professional. Random testing is also a type of functional testing.<br><b>Example:</b> in a banking application, transfer 500 from account A (balance 2000) to account B (balance 100). Expected: A = 1500 and B = 600. Then try to transfer more than the balance; the specification says this must be refused.",
       "why": "Book 9.1, point 1 (Functional): specifications, the test plan covering all features, test cases, and an example."
      },
      {
       "type": "written",
       "q": "“Performance testing is a testing process to determine the speed or effectiveness of software.” Justify the statement.",
       "ans": "The statement is correct: performance testing does not ask whether the result is right, but <b>how fast and how well</b> the system gives it.<br>• <b>Quantitative tests</b> in a laboratory measure speed: the response time and the number of instructions executed per second.<br>• <b>Qualitative attributes</b> are assessed too: reliability, scalability and interoperability.<br>• It <b>confirms</b> that the system meets the specifications stated by its manufacturer.<br>• It <b>compares</b> two or more devices or programs in speed, data transfer rate, bandwidth, efficiency or reliability.<br>• It <b>locates bottlenecks</b>: fixing one slow component often improves the whole system.<br>Load testing is part of it, and it is often conducted with stress testing.<br><b>Example:</b> a search page returns correct results, but takes 12 seconds with 500 users. Functional testing passes it, while performance testing fails it and shows that the database query is the slow point.",
       "why": "Book 9.1, point 5 (Performance): quantitative and qualitative measures, comparison, and locating communication blocks."
      },
      {
       "type": "written",
       "q": "“Software test automation is a class of software testing tools.” Explain the two types of software test automation.",
       "ans": "Software test automation runs the test tools as a <b>test suite with little or no involvement from the tester</b>: it looks for bugs, analyzes them and logs the results. Its two types are:<br><b>1. Macro recording and playback</b>, the basic type.<br>• It records the keyboard and mouse actions in the first run and plays them back later, like Macro Magic on Windows.<br>• It removes repetitive typing and clicking.<br>• Its problems: <b>no verification</b> of the results, and the <b>playback speed</b> is hard to keep in step with the software.<br><b>2. Programmed macros</b>, a better type.<br>• The tester writes simple instructions instead of recording actions.<br>• They <b>wait for a condition</b> instead of a fixed delay, so they save time, and they can prompt the tester.<br>• Their limits: they only loop and repeat, have <b>no variables or decision statements</b>, and cannot check the results automatically.<br><b>Example:</b> for a page that loads slowly, a recorded macro may click too early, while a programmed macro waits until the page appears.",
       "why": "Book 9.1.2: macro recording and playback, then programmed macros, with the advantage and limits of each."
      },
      {
       "type": "written",
       "q": "“Gorilla testing is a type of testing technique which is used to verify defensive programming.” Discuss with example.",
       "ans": "<b>Defensive programming</b> means predicting the incorrect inputs a user may give, and designing the program to put up with them. <b>Gorilla testing</b> checks that this really works: the tester presses keys <b>arbitrarily</b> and watches the software.<br><b>How the result is read:</b><br>• A <b>dialog box</b> or error message appears: the software handled the wrong input well.<br>• No message appears: the <b>error handling routines must be improved</b>.<br>• The system <b>hangs</b>: this is a major defect that must be fixed.<br>It is an easy process, highly recommended for <b>gaming software</b> and for interfaces used by people who do not know the software.<br><b>Example:</b> a small child who does not know the game presses many keys at once. The game must ignore the wrong keys or show a message, and not freeze.<br>A tool called <b>Fuzz</b> does this on Windows applications by sending random valid and invalid keyboard and mouse events.",
       "why": "Book 9.2.1: define defensive programming, the three possible outcomes, and the child and game example."
      },
      {
       "type": "written",
       "q": "“Beta test is crucial for determining the compatibility and configuration bugs.” Substantiate.",
       "ans": "The statement is true because the company <b>cannot own every combination</b> of hardware and software that customers have. It is difficult to recognize and test a full sample of the real world in a laboratory.<br>• <b>Real environments</b>: beta testers run the product on their own computers, printers, operating systems and other programs.<br>• <b>Representative users</b>: the participants must be selected to represent the <b>target users</b>, so the bugs they find are the ones customers would meet.<br>• <b>Right timing</b>: the product is complete, so it can be tried in normal daily use.<br><b>By contrast</b>, beta testing is not used to locate functionality bugs. It comes at the end of development, and there would be little time left to fix them.<br><b>Example:</b> a program passes every test on the company's 10 computers. In the beta test with 300 customers, it fails to print on one old printer model and shows broken text on one language version of the operating system.",
       "why": "Book 9.3.2, assumption 3 (and 4 for the contrast): hard to sample the real world, and participants represent the target users."
      },
      {
       "type": "written",
       "q": "“Drivers are tools that are used to control and operate the software being tested.” Explain with example.",
       "ans": "A <b>driver</b> takes the place of the user: it starts the software, gives it input and runs the tests automatically.<br><b>Examples:</b><br>• <b>Batch file</b>: in MS-DOS, testers wrote the names of the test programs in a batch file, and it ran them one after the other.<br>• <b>Scripts and schedulers</b>: a Java or Perl script replaces the batch file, and the Windows Task Scheduler runs the tests at any time of the day.<br>• <b>A driver computer</b>: a second computer replaces the keyboard and mouse of the tested system, and generates the keystrokes and mouse movements. It is useful when the test cases need large amounts of data.<br>• <b>Macro recorders</b> are drivers too.<br><b>Invasive or not:</b> an external driver computer is <b>non-invasive</b>. A driver program on the same system is <b>invasive</b>, and may not be an acceptable test scenario. It also needs a multitasking system.<br><b>Against stubs:</b> drivers control the software, while stubs only receive or resend its data.",
       "why": "Book 9.1.1, Drivers (Figure 9.2): batch file, script, the driver computer, and invasive against non-invasive."
      },
      {
       "type": "written",
       "q": "Assume that you are leading a team of testers and you are planning to conduct a bug bash activity. What are the pointers you would observe while scheduling the same?",
       "ans": "A <b>bug bash</b> gathers people from all roles to search one selected area of the product for bugs. I would observe:<br>• <b>1. Involve the entire team</b>: designers, business analysts, testers, developers, release managers and even high level managers. New eyes find what normal testing misses.<br>• <b>2. Give high quality guidance</b>, because many will see the software for the first time:<br>• Prepare a stable <b>test environment</b> with separate login accounts.<br>• Prepare a <b>document</b> with the core scenarios and how to execute them.<br>• Keep a <b>bug template</b>, so that time goes to finding bugs and not to learning the tool.<br>• <b>3. Time it well</b>: not too early, and not so late that core issues cannot be handled. The best time is the <b>end of the milestone/cycle</b>.<br>I would also <b>select the area</b>, and use the bugs found as feedback for the release decision.<br><b>Example:</b> at the end of the milestone, 20 people test the checkout page for two hours using one shared sheet of scenarios.",
       "why": "Book 9.3.1: the three tips (entire team, guidance with its three parts, timing at the end of the milestone)."
      },
      {
       "type": "written",
       "q": "“Random testing has gained immense popularity in the field of gaming and protocol testing.” How do you think random testing helps in gaming?",
       "ans": "A game receives <b>unpredictable input</b> from many kinds of players, and no tester can write every combination of keys, moves and timing. Random testing suits this because:<br>• <b>Many test cases</b>: it runs a large number of them with high <b>failure detection effectiveness</b>, especially in GUI testing.<br>• <b>Low cost</b>: results are not perfect, but they are good for the price.<br>• <b>Unplanned situations</b>: it reaches sequences the designers never thought of.<br>• <b>Gorilla testing</b>: arbitrary keys, like a small child playing, check that the game does not hang.<br>• <b>Monkey testing</b>: a tool clicks and types randomly for hours and finds crashes, memory and resource bugs.<br><b>Conditions for good results:</b> a correct algorithm, inputs spread evenly over the input domain, and a <b>log file with the seed value</b>, so that the failure can be repeated.<br><b>Example:</b> random input pauses the game while the player is jumping and opens the menu twice, and the game freezes. The seed lets the developer replay the same sequence.",
       "why": "Book 9.2, 9.2.1 and 9.2.2: many cases at low cost with high failure detection, then gorilla and monkey testing in games."
      },
      {
       "type": "written",
       "q": "Case study: a Europe-based financial institution with clients in over 50 countries asked Infosys to automate its regression testing. Infosys first ran a proof of concept, then built an automation suite with its Test Automation Accelerator. Discuss about Infosys Test Automation Accelerator.",
       "ans": "The <b>Infosys Test Automation Accelerator (ITAA)</b> is the method Infosys used to automate an application and its test cases for the client's <b>regression testing</b>.<br><b>How it was applied:</b><br>• After a methodical QA process, Infosys suggested an automation suite for regression testing.<br>• A <b>proof of concept (POC)</b> assessed whether automation was feasible. It showed that using ITAA gave <b>20%-30% savings</b>.<br>• Infosys built the suite using its <b>Global Delivery Model</b>, with testing professionals and automation experts, within time and budget.<br><b>Benefits to the client:</b><br>• Saved about <b>54%</b> of the money.<br>• A highly <b>scalable</b>, easy to maintain and time saving method.<br>• <b>Production time</b> was reduced.<br>• <b>New functional test scenarios</b> for regression were identified.<br>• A <b>ninety-day warranty support</b> after the sign-off.<br><b>Lesson:</b> prove the idea with a small POC first, then automate the repeated regression tests, where automation pays back most.",
       "why": "Book Unit 9 case study (after 9.3.3): what ITAA is, the POC with 20%-30% savings, and the listed benefits including 54%. The case does not describe how ITAA works inside."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "2 questions",
     "items": [
      {
       "type": "written",
       "q": "Can every aspect of functionality be automated? Consider a banking application where fund transfer is the main activity. What aspects of this application can be automated and what aspects should be manually tested?",
       "ans": "<b>No.</b> Automate what is repeated and has a clear expected result; test by hand what needs human judgement or runs once.<br><b>Automate</b><br>• Transfers with many data sets: valid, zero, more than the balance, above the limit.<br>• Balance checks: the amount leaves one account and reaches the other exactly once.<br>• Login and wrong-password tests.<br>• <b>Regression</b> tests after every change.<br>• <b>Load and performance</b>: thousands of transfers at the same time.<br>• Negative tests: the right exception or message appears.<br><b>Test manually</b><br>• Usability: is the transfer screen clear, are the messages understandable?<br>• Look and layout, and first-time (exploratory) testing of a new feature.<br>• Steps that need a person: OTP on a phone, a printed receipt, approval by a bank employee.<br>• Features that still change every week: the scripts would break each time.<br><b>Conclusion</b>: automation supports the manual process and does not replace the tester.",
       "why": "The book gives the task without an answer (Unit 9, 9.1, under Functional). The automated group follows the scenarios in 9.1 (functional, regression, negative, performance); the manual group is general testing knowledge."
      },
      {
       "type": "written",
       "q": "Read on how ROI (return on investment) on Test automation is carried out.",
       "ans": "The ROI compares what automation <b>saves</b> with what it <b>costs</b>:<br><b>ROI = (savings − investment) ÷ investment × 100%</b><br><b>Investment</b>: tool licences, training, writing the scripts, keeping them up to date.<br><b>Savings</b>: hours of manual testing not repeated in each cycle, plus bugs found earlier.<br><b>Example (our numbers)</b><br>• Tool and scripts: 8,000.<br>• One test cycle: 1,000 by hand, 200 automated (with maintenance). Saving = 800 per cycle.<br>• Break-even: 8,000 ÷ 800 = <b>10 cycles</b>.<br>• After 25 cycles: savings = 25 × 800 = 20,000, so ROI = (20,000 − 8,000) ÷ 8,000 = <b>150%</b>.<br><b>Conclusion</b>: it pays off for tests that run many times. As the book says, automation has higher upfront costs and is a long-term investment, paying off after 2 to 4 years.",
       "why": "Book Unit 9, the box before 9.1.1. The link printed in the book was not opened; the formula is the standard ROI formula, and the numbers are ours."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 10: Test Planning Fundamentals",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 10",
   "note": "This unit is in the book but not in the lecture slides, so do it after the units the lectures cover. The answers come from the unit's text.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "3 questions",
     "items": [
      {
       "type": "tf",
       "q": "There can be several test phases in the waterfall and spiral models.",
       "a": 0,
       "why": "In the waterfall and spiral models there can be several test phases, from examining the product specification up to acceptance testing (Book 10.3).",
       "ow": [
        null,
        "False would fit the code-and-fix model, which typically has only one test phase: test until asked to stop."
       ]
      },
      {
       "type": "tf",
       "q": "Test strategy cannot determine the success or failure of the testing process.",
       "a": 1,
       "why": "The strategy can determine the success or failure of the testing process, which is why experienced testers must decide it (Book 10.4).",
       "ow": [
        "True contradicts the book: choosing the strategy is a complicated and critical decision because the result of the testing depends on it.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Software Test Documentation defined by IEEE 829 states that the purpose of a software test plan is: \"To prescribe the scope, approach, resources, and schedule of the testing activities\".",
       "a": 0,
       "why": "This is the IEEE Standard 829 wording: scope, approach, resources and schedule of the testing activities (Book 10.2).",
       "ow": [
        null,
        "False would be wrong because the statement is quoted directly from the standard; the standard then adds the items, features, tasks, personnel and risks."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "3 questions",
     "items": [
      {
       "type": "mcq",
       "q": "The objective of implementing testing is to assess the effectiveness and ............ of the software.",
       "o": [
        "schedule",
        "severity",
        "efficiency",
        "documentation"
       ],
       "a": 2,
       "why": "The main purpose of implementing testing is to test the effectiveness and efficiency of the software (Book 10.1).",
       "ow": [
        "The schedule holds the execution dates of the tests; it is not a property of the software that testing assesses.",
        "Severity is used to rank bugs in the test metrics, not to describe the aim of testing.",
        null,
        "Documentation is how the tester communicates the test activity (plans, cases, reports), not what testing assesses."
       ]
      },
      {
       "type": "mcq",
       "q": "A straightforward approach to test software recommends developing a comprehensive .............",
       "o": [
        "bug report",
        "software test plan",
        "test resource graph",
        "code-and-fix model"
       ],
       "a": 1,
       "why": "The approach is to develop a complete and comprehensive software test plan, with unit tests, integration tests and a system test (Book 10.3).",
       "ow": [
        "A bug report describes a problem found while running a test case; it comes after the plan.",
        null,
        "The resource graph only shows how the test effort grows during the project, up to just before release.",
        "Code-and-fix is a development model with a single test phase; it is the opposite of comprehensive planning."
       ],
       "key": "The book's key says \"Planning\", but section 10.3 says \"a complete and comprehensive software test plan\". Both mean the test plan; if the exam offers only \"planning\", choose it."
      },
      {
       "type": "mcq",
       "q": "A detailed ............ will allow a tester to understand exactly what will be tested and how it will be tested.",
       "o": [
        "bug database",
        "test schedule",
        "performance metric",
        "test plan"
       ],
       "a": 3,
       "why": "The test plan identifies the items and features to be tested, the approach and the tasks (Book 10.2).",
       "ow": [
        "A bug database tracks each bug from the point it is found until it is fixed; it does not tell how to test.",
        "The schedule tells when the tests run (dates and durations), not what is tested and how.",
        "A metric measures activities and results; it does not describe the tests.",
        null
       ],
       "key": "The same sentence is in Unit 11 with the key \"Planning\", and section 11.1.4 says it about a detailed test procedure. In this unit the key is \"Test plan\"."
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "3 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Testing ............ is a document wherein all the execution dates are presented which is mapped to the overall project schedule.",
       "o": [
        "Plan",
        "Procedure",
        "Schedule",
        "Design specification"
       ],
       "a": 2,
       "why": "The testing schedule presents all the execution dates, mapped to the overall project schedule (Book 10.6).",
       "ow": [
        "The test plan is the wider document (scope, approach, resources, schedule); the dates are one part of it.",
        "A test procedure gives the steps for running the test cases, not the dates.",
        null,
        "The test design specification organizes the testing of one module (features, approach, pass/fail criteria)."
       ]
      },
      {
       "type": "mcq",
       "q": "A test design should have a list of:",
       "o": [
        "Identifiers and Features to be tested",
        "Identifiers and Equipments",
        "Tracking and Test proofs",
        "Features to be tested"
       ],
       "a": 0,
       "why": "The test design specification includes identifiers, features to be tested, approach, test case identification and pass/fail criteria (Book 11.1.2).",
       "ow": [
        null,
        "Identifiers belong here, but equipment is a resource requirement of the test plan (Book 10.5).",
        "Tracking and proof of testing are reasons for planning test cases, not contents of the test design.",
        "This is only half of the answer: each design also needs a unique identifier."
       ]
      },
      {
       "type": "mcq",
       "q": "The first stage of Test plan is:",
       "o": [
        "Determining the test methodology",
        "Designing the test",
        "Planning the test schedule",
        "Planning the test cases"
       ],
       "a": 0,
       "why": "The test team first analyzes the development model and decides which testing is suitable; the methodology comes before designing, scheduling and writing cases (Book 10.3).",
       "ow": [
        null,
        "Test design comes later: it refines the approach that the test plan has already set.",
        "The schedule needs the phases, strategy and resources to be decided first.",
        "Test cases are detailed work that follows the approach and the design."
       ],
       "key": "The unit never says \"first stage\" in these words. The book's key fits the order of sections 10.3 and 10.4."
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "6 questions",
     "items": [
      {
       "type": "written",
       "q": "Assume that you have been assigned to test a banking application of user login authentication. Elaborate the steps that you would follow. Use the steps of Testing as a guideline.",
       "ans": "I would follow the <b>test planning steps</b>, from the goal to the metrics:<br>• <b>Goals and scope</b>: agree with the programmers what to test (valid login, wrong password, account lock, session timeout). Banking needs a very high quality standard.<br>• <b>Test phases</b>: unit tests for the password check, integration tests with the customer database, then a system test, each with <b>entrance and exit criteria</b>.<br>• <b>Strategy</b>: manual tests for the screens, automated tools for repeated logins.<br>• <b>Resources</b>: testers, computers, a test database, tools.<br>• <b>Schedule</b>: relative dates, for example test pass 1 starts when the code is complete.<br>• <b>Test cases</b>: input, conditions and expected result. Example: correct ID + wrong password, expected \"access denied\"; after 3 wrong attempts (if the specification says so), expected \"account locked\".<br>• <b>Bug reporting</b>: log each failed case in a database, fix it and retest.<br>• <b>Metrics</b>: bugs per day, bugs still open, bugs by severity.",
       "why": "The steps are sections 10.2 to 10.9; marks come from naming the steps in order and applying each one to the login."
      },
      {
       "type": "written",
       "q": "\"Planning the resource requirements is the activity of deciding the requirements to accomplish the testing strategy.\" What are the aspects of resource requirements that you would consider?",
       "ans": "Resource planning means listing <b>everything that could possibly be needed</b> throughout the testing. There are <b>6 aspects</b>:<br>• <b>People</b>: number, experience and expertise; full-time, part-time or contract.<br>• <b>Equipment</b>: computers, test hardware, printers, tools.<br>• <b>Office and lab space</b>: location, size and arrangement.<br>• <b>Software</b>: word processors, databases, custom tools; what to buy and what to write.<br>• <b>Outsource companies</b>: will they be used, how will they be chosen, what will they cost?<br>• <b>Miscellaneous supplies</b>: disks, phones, reference books, training material. The requirements depend on the <b>project, team and company</b>. They must be decided early, because it is often difficult or impossible to obtain resources late in the project.",
       "why": "Section (Book 10.5): the 6 aspects with an example of each, plus why they are planned early."
      },
      {
       "type": "written",
       "q": "\"The test case is the heart of a test plan.\" Explain the significance of test cases.",
       "ans": "A <b>test case</b> is a document that describes the <b>data inputs</b> and <b>operating conditions</b> needed to run a test, together with the <b>expected results</b>. It is the heart of the plan because the plan is carried out through it:<br>• It tells the tester <b>exactly what to run</b>.<br>• It gives a <b>fair decision</b>: actual results are compared with the expected ones. Full agreement means <b>pass</b>; any disagreement means a potential error and the status <b>fail</b>.<br>• Failed cases are the <b>source of the bug reports</b>.<br>• It can be <b>repeated</b> after a fix to confirm that the bug is gone.<br>• It can be counted, so it shows the <b>progress</b> of testing. <br>Example (Table 10.3): run the voip1.txt script on Linux; expected: the script runs successfully and good quality voice is heard in both phones. If not, the case fails.",
       "why": "Section (Book 10.7): the definition (inputs, conditions, expected results) and the pass/fail comparison earn most of the marks."
      },
      {
       "type": "written",
       "q": "Assume that you have been assigned the task of measuring the effectiveness of testing. What methods and technique would you suggest?",
       "ans": "I would use <b>test metrics and statistics</b>, planned in advance: the test plan states <b>what information is gathered, what decisions it supports and who gathers it</b>. The metrics I would collect:<br>• <b>Bugs found daily</b> over the project (the number should fall before release).<br>• <b>Bugs that still need to be fixed</b>.<br>• Current bugs <b>ranked by severity</b>.<br>• <b>Bugs found per tester</b>.<br>• <b>Bugs per feature or area</b>, to see the weak modules. The technique: record every test case result (pass/fail) and every bug in a <b>database</b>, then study the trend. I would also compare the bugs found by testing with those found by customers after release: the fewer that escape, the more effective the testing (general knowledge). Metrics show current progress, help <b>set goals and predict</b>, and act as <b>feedback</b> to improve the testing process.",
       "why": "Section (Book 10.9): the five metric examples and what metrics are for; the escaped-bugs comparison is an extra."
      },
      {
       "type": "written",
       "q": "Case study: Trooper Ltd., a pay-television solutions provider with offices in 12 countries, had many different testing tools and processes. It adopted HP Quality Center as its single standard platform for test management and saved $400,000 a year. How did Quality Center help Trooper Ltd.?",
       "ans": "HP Quality Center gave Trooper <b>one standardized, centralized test management platform</b> for the whole world, in place of a <b>heterogeneous</b> mix of tools. It helped in these ways:<br>• All tests were combined into <b>reusable sets</b>, which lowered the <b>turn-around time</b> for new set-top boxes.<br>• Testing became a single, centralized and efficient capability, so <b>productivity increased</b>.<br>• <b>On-demand status reports</b> gave customers proof of testing.<br>• Embedded systems and customized automation tools could be <b>tested easily</b>, saving time and money.<br>• <b>Communication and cooperation</b> between the research and development centers improved, so quality issues were resolved.<br>• The company <b>saved $400,000 annually</b>, product quality improved, and customer expectations were met almost immediately.",
       "why": "Case study after section (Book 10.9): name the problem (many tools), the solution (one platform) and the results."
      },
      {
       "type": "written",
       "q": "Case study: Trooper Ltd., a pay-television solutions provider with offices in 12 countries, had many different testing tools and processes. It adopted HP Quality Center as its single standard platform for test management and saved $400,000 a year. \"By using Quality Center to manage the written test cases, many improvements were observed.\" Justify.",
       "ans": "The statement is <b>justified</b>, because the case lists three direct improvements and a measurable result:<br>• <b>Centralized testing</b>: one efficient worldwide testing capability increased <b>productivity</b>, where before there were many different tools.<br>• <b>Proof of testing</b>: on-demand customer status reports showed what was tested.<br>• <b>Easier testing</b>: embedded systems and customized automation tools were easily tested, saving <b>time and money</b>. <br>These led to a saving of <b>$400,000 a year</b>, higher product quality, better communication and faster handling of quality issues. The reason is that managed test cases can be <b>organized, reused and tracked</b> by everyone, which is exactly what test case planning aims for.",
       "why": "The three numbered improvements in the case (after section (Book 10.9)) plus the $400,000 saving."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 11: Test Case Planning",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 11",
   "note": "This unit is in the book but not in the lecture slides, so do it after the units the lectures cover. The answers come from the unit's text.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "4 questions",
     "items": [
      {
       "type": "tf",
       "q": "IEEE 829 states that the test procedure specification identifies all the steps required to operate the system. It describes how the tester will physically run the test, the physical set-up required, and the procedure steps that need to be followed.",
       "a": 0,
       "why": "This is the definition of the test procedure specification: how the test is run, the physical set-up and the steps (Book 11.1.4).",
       "ow": [
        null,
        "False would mean another document holds the steps, but the test case specification only holds the actual inputs and expected outputs."
       ]
      },
      {
       "type": "tf",
       "q": "A bug retains the same form throughout its life cycle.",
       "a": 1,
       "why": "The bug reaches different forms during the life cycle, such as New, Open, Assign, Test, Verified and Closed (Book 11.2.1).",
       "ow": [
        "True is wrong: if the state never changed, nobody could tell whether the bug was fixed, retested or closed.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "If the tester thinks the bug is legitimate, then the state of the bug is changed to \"REJECTED\".",
       "a": 1,
       "why": "REJECTED is used when the developer considers that the bug is not legitimate (Book 11.2.1).",
       "ow": [
        "True gets two things wrong: the person (it is the developer) and the reason (the bug is not legitimate). A legitimate bug becomes OPEN.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The IEEE 829 standard does not define the format that the bug report should follow.",
       "a": 0,
       "why": "The standard does not define the format, it only gives an example of a simple document (Book 11.2.2).",
       "ow": [
        null,
        "False confuses the content with the format: the standard lists the areas of the Test Incident Report, but not the layout."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "3 questions",
     "items": [
      {
       "type": "mcq",
       "q": "A detailed ............ will allow a tester to understand exactly what will be tested and how it will be tested.",
       "o": [
        "bug summary",
        "test procedure",
        "test log",
        "test incident report"
       ],
       "a": 1,
       "why": "A detailed procedure helps a tester know what exactly needs to be tested and how (Book 11.1.4).",
       "ow": [
        "The summary is a short statement of fact about one bug; it does not explain how to test.",
        null,
        "The log records the results and observations; it does not explain the test in advance.",
        "This report records an event that happened during testing and needs investigation, that is, a bug."
       ],
       "key": "The book's key says \"Planning\", but section 11.1.4 says \"A detailed procedure helps a tester know what exactly needs to be tested and how\". Unit 10 has the same sentence with the key \"Test plan\". If the exam offers \"planning\" or \"test plan\" and no \"procedure\", choose that."
      },
      {
       "type": "mcq",
       "q": "A bug's state will be ............ when it is posted for the first time.",
       "o": [
        "Open",
        "Test",
        "Verified",
        "New"
       ],
       "a": 3,
       "why": "The state is NEW when the bug is posted for the first time and is not yet accepted (Book 11.2.1).",
       "ow": [
        "Open comes after New, when the project manager agrees that the bug is legitimate.",
        "Test is set by the developer after fixing the bug, when it goes back to the testing team.",
        "Verified means the tester has retested the fix and the bug is no longer present.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "When the bug is accepted by the project manager, its state is .............",
       "o": [
        "Open",
        "Deferred",
        "Closed",
        "New"
       ],
       "a": 0,
       "why": "The project manager agrees that the bug is legitimate and changes the state to OPEN (Book 11.2.1).",
       "ow": [
        null,
        "Deferred means the fix is expected in a later release, for example because the priority is low.",
        "Closed is the final state: the bug is fixed, tested, verified and validated.",
        "New is the state before acceptance, when the bug has just been posted."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "4 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Planning test cases systematically is important for ............ many reasons.",
       "o": [
        "Two",
        "Three",
        "Four",
        "Five"
       ],
       "a": 2,
       "why": "The four reasons are organization, repeatability, tracking and proof of testing (Book 11.1).",
       "ow": [
        "Two is too few; the book names four separate reasons.",
        "Three leaves one out; proof of testing is the one usually forgotten.",
        null,
        "There is no fifth reason in the book's list."
       ]
      },
      {
       "type": "mcq",
       "q": "IEEE 829-1998 Standard for Software Test Documentation is used widely by many testing teams because:",
       "o": [
        "It is logical and reasonable",
        "It is easy to follow",
        "It is incorporated in a tool",
        "None of the above"
       ],
       "a": 0,
       "why": "It is widely used because it represents a logical and reasonable method for test planning (Book 11.1.1).",
       "ow": [
        null,
        "The book does not say this; followed strictly, it needs at least a page of text for each test case.",
        "It is a documentation standard used as a guideline, not part of a tool, although a database can be mapped to it.",
        "The first choice is the reason the book gives, so this cannot be right."
       ]
      },
      {
       "type": "mcq",
       "q": "The test procedures document should specify a list of",
       "o": [
        "Procedures and Environmental needs",
        "Special requirements and Procedure",
        "Identifiers and Input specifications",
        "Test items and Approach"
       ],
       "a": 1,
       "why": "Both are in the procedure's list: identifier, purpose, special requirements, procedure steps and so on (Book 11.1.4).",
       "ow": [
        "Environmental needs belong to the test case specification.",
        null,
        "The identifier is in every document, but input specifications belong to the test case specification.",
        "The test item belongs to the test case specification and the approach to the test design specification."
       ]
      },
      {
       "type": "mcq",
       "q": "The state of the bug is set to \"Deferred\" when:",
       "o": [
        "The developer fixes the bug",
        "The bug is still not fixed",
        "The bug is repeated twice",
        "The bug is decided to be fixed in the next release"
       ],
       "a": 3,
       "why": "DEFERRED means the bug is likely to be fixed in later releases (Book 11.2.1).",
       "ow": [
        "After fixing it, the developer changes the state to TEST.",
        "If the bug still exists after the fix, the tester changes the state to REOPENED.",
        "A bug repeated two times gets the state DUPLICATE.",
        null
       ]
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "12 questions",
     "items": [
      {
       "type": "written",
       "q": "\"Precise and systematic planning of test cases is a step in making the testing process disciplined.\" Discuss the reasons for test case planning.",
       "ans": "Test cases are planned for <b>four reasons</b>:<br>• <b>Organization</b>: even a small project can have thousands of test cases, written by several testers over months or years. Good planning lets everyone review and use them effectively.<br>• <b>Repeatability</b>: the same tests are run several times to find new bugs and to make sure old ones are fixed. Without planning, nobody knows which cases were last run and exactly how.<br>• <b>Tracking</b>: the tester must be able to answer how many cases were planned, how many were run on the last release, how many passed or failed, and whether any were skipped.<br>• <b>Proof of testing (or not testing)</b>: in high-risk projects the team must prove that it ran the planned tests. Releasing software with skipped tests could be illegal and hazardous.",
       "why": "Section (Book 11.1): the four names with one line on each."
      },
      {
       "type": "written",
       "q": "\"IEEE 829 states that the test design specification improves the test approach (defined in the test plan) and finds the modules to be covered by the design and its associated tests.\" Elaborate.",
       "ans": "The test plan is written at a very high level: it splits the software into modules but does not say how each one is tested. The <b>test design specification</b> fills this gap: it <b>organizes and describes the testing of a specific module</b>, without the detailed cases or steps. It contains <b>5 parts</b>:<br>• <b>Identifiers</b>: a unique ID, and references to the overall test plan.<br>• <b>Features to be tested</b>: for example the addition function of Calculator; also what is tested indirectly and what is not tested.<br>• <b>Approach</b>: the technique used and how the results are verified.<br>• <b>Test case identification</b>: high-level descriptions and IDs of the cases and the equivalence partitions, for example \"check the highest possible value: ID 17622\". The actual values are <b>not</b> given here.<br>• <b>Pass/fail criteria</b>: for example, pass when all cases run without finding a bug; fail when 10% or more of the cases fail.",
       "why": "Section (Book 11.1.2): the purpose, then the five parts with a short example."
      },
      {
       "type": "written",
       "q": "\"A bug-tracking database organizes the entire project team.\" Explain briefly how a bug tracking system helps.",
       "ans": "A <b>bug-tracking system</b> records every bug found and <b>monitors it throughout its life cycle</b>, from New to Closed. It helps the whole team because:<br>• One look at the screen shows the <b>status of all bugs</b>: type, component, priority, environment, target version and fix version.<br>• Everyone knows <b>who is assigned what task</b>.<br>• The programmer records the <b>fix details</b> (line number, module, type of error), so the tester knows what to retest.<br>• Every change is kept, giving a <b>complete history</b> of the decisions; if the fix fails, the bug is reopened.<br>• It answers questions quickly, such as \"how many Priority 1 bugs are left?\", which paper forms cannot do without searching them all.<br>• Most importantly, it assures that <b>no bug slips</b>. <br>Examples: Microsoft Access, Bugzilla and FogBugz.",
       "why": "Section (Book 11.2.2): status, assignments, history and \"no bug slips\"."
      },
      {
       "type": "written",
       "q": "IEEE 829 states that \"the test procedure specification identifies all the steps required to operate the system. It describes how the tester will physically run the test, the physical set-up required, and the procedure steps that need to be followed.\" Explain.",
       "ans": "The <b>test procedure</b> (or <b>test script</b>) <b>specification</b> gives the <b>step-by-step details of how to perform the test cases</b>. The test case says what values to use; the procedure says how to run them. It specifies:<br>• <b>Identifier</b>: binds the procedure to its test cases and test design.<br>• <b>Purpose</b> of the procedure and the cases it will execute.<br>• <b>Special requirements</b>: other procedures, special skills or equipment.<br>• <b>Procedure steps</b>, which cover:<br>• <b>Log</b> (how results are recorded), <b>Setup</b> (how to prepare) and <b>Start</b><br>• <b>Procedure</b> (steps to run the tests) and <b>Measure</b> (how results are determined)<br>• <b>Shut down</b> (suspend for unexpected reasons), <b>Restart</b> (continue from a certain point) and <b>Stop</b> (systematic halt)<br>• <b>Wrap up</b> (restore the environment) and <b>Contingencies</b> (what to do if things go wrong) <br>Example: a procedure for Windows Calculator tells the tester how to start it, what to type and how to compare the result.",
       "why": "Section (Book 11.1.4): the definition and the list of contents (14 items in the book)."
      },
      {
       "type": "written",
       "q": "\"It is not enough for a test procedure to ask a tester to try all the test cases and report the observations.\" Justify.",
       "ans": "This is true, because such a procedure says <b>what</b> to do but not <b>how</b>. A test procedure should <b>instruct even a new tester</b> on the way to perform the testing:<br>• Without clear steps, every tester would run the cases differently, so the results <b>could not be compared or repeated</b>.<br>• The tester needs the <b>setup and start</b> steps, otherwise the test may begin from a wrong state.<br>• The tester must know how to <b>measure and log</b> the results, not only \"report\" them.<br>• The procedure must say what to do if something goes wrong: <b>shut down, restart, contingencies</b>.<br>• After the test, the environment must be restored (<b>wrap up</b>). <br>A <b>detailed procedure</b> helps the tester know exactly what needs to be tested and how. Example: \"test Calculator\" is not enough; \"start Calculator, type 1+1=, check that 2 is displayed, log the result\" is.",
       "why": "Section (Book 11.1.4): the key sentence is that the procedure should instruct a new tester on how to perform the testing."
      },
      {
       "type": "written",
       "q": "Do you think all bugs can be fixed? If not, list some reasons why some bugs might not be fixed.",
       "ans": "<b>No.</b> Software that is completely free of defects is an unrealizable goal, and some bugs are left unfixed on purpose. The reasons:<br>• <b>Low priority</b>: the bug is not important enough now, so it is <b>deferred</b>.<br>• <b>The release date is too close</b>: there is no time to fix and retest, so the fix moves to a later release.<br>• <b>No major effect</b> on the software.<br>• <b>It is not a legitimate bug</b>: the developer <b>rejects</b> it, for example because the behavior matches the specification.<br>• <b>It is a duplicate</b> of another reported bug.<br>• <b>The fix is risky</b>: changing the code could introduce new and worse bugs.<br>• <b>It cannot be reproduced</b>, so its cause is not found (general knowledge). <br>Example: a rare spelling mistake in a help page found one day before the release is deferred; a crash when saving a file is not.",
       "why": "Section (Book 11.2.1) (Deferred, Rejected, Duplicate), (Book 11.2.2) (risky fix) and (Book 10.1) (defect-free software is unrealizable)."
      },
      {
       "type": "written",
       "q": "\"A preferred and practical method of tracking test cases is by using a spreadsheet.\" Discuss.",
       "ans": "A <b>spreadsheet</b> is the practical middle choice among the four tracking systems: in your head, paper, spreadsheet and custom database.<br>• It gives a <b>quick view of the status</b> of testing, because all the details of the test cases are in one place.<br>• It is <b>easy to set up and use</b>.<br>• It is <b>good proof of testing</b>.<br>• It can track and manage both <b>test suites and test cases</b>, with a row for each case and columns for ID, name, tester, date and pass/fail.<br>• It is better than memory, which should never be used for real projects, and better than paper, which suits only very minor projects. <br><b>Limit</b>: with thousands of test cases, the <b>best</b> way is a <b>Test Case Management Tool</b>, a database made for test cases, such as HP Quality Center or Testopia. So the spreadsheet is preferred and practical, but it is not the best for large projects.",
       "why": "Section (Book 11.1.5), system 3 (spreadsheet), compared with the other three."
      },
      {
       "type": "written",
       "q": "\"One consideration that must be taken into account when creating the test case documentation is how the information will be organized and tracked.\" Do you agree? Justify.",
       "ans": "<b>Yes, I agree.</b> The number of test cases is usually in the thousands, and without a way to manage them the testers get lost in documentation. Organized information lets the team answer:<br>• <b>Which</b> test cases do we plan to run, <b>how many</b>, and how long will they take?<br>• Can we choose a <b>test suite</b> (a group of related cases) for one feature?<br>• Is the <b>pass or fail</b> result of each case recorded?<br>• Which failed cases <b>also failed last time</b>?<br>• What <b>percentage</b> of the cases passed? <br>There are <b>four systems</b> for this:<br>• <b>In your head</b>: only for software for your personal use.<br>• <b>Paper/documents</b>: very minor projects; a signed checklist is good legal proof.<br>• <b>Spreadsheet</b>: preferred and practical, gives a quick status view.<br>• <b>Custom database</b>: the best way, a test case management tool.",
       "why": "Section (Book 11.1.5): the questions to answer and the four systems."
      },
      {
       "type": "written",
       "q": "\"IEEE 829 standard is widely used by many testing teams.\" Explain why?",
       "ans": "IEEE 829 is the <b>Standard for Software Test Documentation</b>. It is widely used because it represents a <b>logical and reasonable method for test planning</b>:<br>• It defines the <b>documents and their contents</b>: test plan, test design, test case and test procedure specifications, and the test incident report.<br>• Teams that follow it meet the <b>four goals</b> of planning: organization, repeatability, tracking and proof of testing.<br>• It gives everyone the <b>same terms and structure</b>, so documents are easy to review.<br>• It is <b>flexible</b>: it should be used as a <b>guideline</b>, and the same information can be kept in a document, a spreadsheet or a database. <br>It is followed <b>strictly</b> only when the type of software, the company or the industry policy demands it, for example in government projects. Otherwise strict use could mean a page of text for each test case, so teams shorten it.",
       "why": "Section (Book 11.1.1): \"logical and reasonable method\" is the phrase the marks are for; (Book 11.1.3) covers the guideline point."
      },
      {
       "type": "written",
       "q": "\"If testers want the software development process to be disciplined, they use the four methods.\" Discuss.",
       "ans": "To make the process disciplined, testers develop methods and rules that help it run smoothly. Precise, systematic planning of test cases is one step, and it rests on <b>four points</b>:<br>• <b>Organization</b>: thousands of test cases from several testers are arranged so that the whole team can review and use them.<br>• <b>Repeatability</b>: the exact same tests can be run again to find new bugs and confirm old fixes.<br>• <b>Tracking</b>: the team knows how many cases were planned, run, passed, failed or skipped.<br>• <b>Proof of testing</b>: the team can prove what was tested, which is vital in high-risk projects. <br>The contrast is a <b>code-and-fix</b> model or <b>ad hoc testing</b>, where there is no real plan: testers guess what to test and whether what they find is indeed a bug. Example: after a bug fix, a planned team reruns the same numbered cases and compares the results; an unplanned team cannot.",
       "why": "Section (Book 11.1): the same four reasons as question 1, plus the contrast with code-and-fix and ad hoc testing."
      },
      {
       "type": "written",
       "q": "\"In some cases, the life cycle of a bug gets a bit more complicated.\" Do you agree? Justify.",
       "ans": "<b>Yes.</b> The <b>simple</b> life cycle has three states: <b>Open</b> (the tester reports the bug), <b>Resolved</b> (the programmer fixes it) and <b>Closed</b> (the tester verifies the fix). In practice there are more decisions, so more states are needed:<br>• <b>New</b>: posted for the first time.<br>• <b>Open</b>: the project manager agrees that it is legitimate.<br>• <b>Assign</b>: given to a developer.<br>• <b>Test</b>: fixed and returned to the testing team.<br>• <b>Verified</b>: the tester confirms that the bug is gone.<br>• <b>Closed</b>: fixed, tested, verified and validated. <br>The complications are the <b>side paths</b>:<br>• <b>Deferred</b>: to be fixed in a later release.<br>• <b>Rejected</b>: not a legitimate bug.<br>• <b>Duplicate</b>: repeated, or two bugs refer to the same feature.<br>• <b>Reopened</b>: the bug still exists after the fix, so it goes through the life cycle again.",
       "why": "Section (Book 11.2.1), Figures 11.5 and 11.6: compare the simple cycle with the 10 states; drawing Figure 11.6 helps."
      },
      {
       "type": "written",
       "q": "\"The IEEE 829 Standard for Software Test Documentation defines a document called the Test Incident Report.\" Briefly discuss the purpose of the Test Incident Report.",
       "ans": "The purpose of the <b>Test Incident Report</b> is \"<b>to document any event that occurs during the testing process and which requires investigation</b>\"; in short, it <b>records a bug</b>. It gives the programmer enough detail to find and fix it. It has <b>four areas</b>:<br>• <b>Identifier</b>: a unique number used to locate the bug.<br>• <b>Summary</b>: a short statement of fact, with references to the software version, test procedure, test case and test specification.<br>• <b>Incident description</b>: date and time, tester's name, hardware and software configuration, inputs, procedure steps, expected results, actual results, attempts to repeat, and other observations.<br>• <b>Impact</b>: severity and priority, and the effect on the test plan, specifications, procedures and cases. <br>The standard does <b>not</b> define the format of the report; it can be a paper form or an automated database.",
       "why": "Section (Book 11.2.2): the quoted purpose, then the four areas."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "1 questions",
     "items": [
      {
       "type": "written",
       "q": "Note down a brief outline for the test plan you would use to test a property taxing system. Also, mention the expected results for each of the test cases.",
       "ans": "<b>Outline</b><br>• <b>Objective</b>: the system calculates, records and collects the property tax correctly.<br>• <b>Features to be tested</b>: property registration, tax calculation, payment, late penalty, reports, login.<br>• <b>Approach</b>: black box with equivalence classes and boundaries; automated regression for the calculation.<br>• <b>Environment, people, schedule</b>: test database, two testers, dates before the tax season.<br>• <b>Pass / fail</b>: every result equals the one calculated by hand.<br><b>Test cases → expected result</b> (assume tax = 2% of the value, and 10% penalty when late)<br>• Register a property with all data → saved with a unique number.<br>• Register without an owner → refused with a message.<br>• Value 500,000 → tax <b>10,000</b>.<br>• Value 0 or negative → refused.<br>• Pay 10,000 on the last day → accepted, no penalty.<br>• Pay one day late → <b>11,000</b>.<br>• Pay the same bill twice → second payment refused.<br>• Exempt property → tax 0.<br>• Wrong password → no access.<br>• Yearly report → total equals the sum of all payments.",
       "why": "The book gives the task without an answer (Unit 11, 11.1). The headings follow the test plan and test design items of the book; the 2% and 10% are assumed so that the expected results are exact."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 12: Software Quality Assurance",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 12",
   "note": "Lecture 6 covers this unit. The exams have copied questions from the book's self assessment, so solve these first. The answers come from the unit's text; where the book's own key contradicts it, the note on the question says so.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "3 questions",
     "items": [
      {
       "type": "tf",
       "q": "Software quality is a mixture of factors that remains constant across various software applications.",
       "a": 1,
       "why": "Software quality is a mixture of factors that varies with the different software applications (Book 12.1).",
       "ow": [
        "True contradicts the text: for example, integrity (access control) matters far more in a banking system than in a simple game.",
        null
       ],
       "key": "The book's key says True, but section 12.1 says software quality is \"a mixture of factors that varies with the different software applications\", and Review Question 2 of the same unit repeats \"varies\". The answer by the text is False."
      },
      {
       "type": "tf",
       "q": "Most of the principles and theories of quality management that are applied to software development and maintenance activities cannot be applied to IT related activities.",
       "a": 1,
       "why": "They can also be applied to all other Information Technology activities (Book 12.3).",
       "ow": [
        "True turns the sentence around: the book's point is that quality management is useful for any industry, IT included.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A test group frames quality assurance policies and objectives in an organization.",
       "a": 1,
       "why": "The company's management team frames the quality assurance policies and objectives (Book Unit 12, Introduction).",
       "ow": [
        "True gives the job to the wrong group: the test group finds bugs and makes sure they are fixed.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "3 questions",
     "items": [
      {
       "type": "mcq",
       "q": "............ is an orderly procedure of inspecting a particular product or a service that is being developed in meeting the required quality standards of the organization.",
       "o": [
        "Quality assurance",
        "Configuration management",
        "Software testing",
        "Release management"
       ],
       "a": 0,
       "why": "This is the book's definition of quality assurance (Book Unit 12, Introduction).",
       "ow": [
        null,
        "Configuration management records and reports on configuration items and their relationships in IT service support.",
        "Testing operates the system under specified conditions to find bugs; it is only one part of quality assurance.",
        "Release management implements changes to IT services (planning, designing, building and testing the change)."
       ]
      },
      {
       "type": "mcq",
       "q": "Periodical auditing and reporting systems are the basic tools of .............",
       "o": [
        "service continuity management",
        "usability",
        "quality control",
        "capacity management"
       ],
       "a": 2,
       "why": "Periodical auditing and reporting systems are the basic tools of quality control; the audit report informs the management (Book 12.1).",
       "ow": [
        "Service continuity keeps IT services stable during a major business interruption.",
        "Usability is a quality factor: the effort to learn and operate the program.",
        null,
        "Capacity management supplies the present and future performance needs of the IT infrastructure."
       ]
      },
      {
       "type": "mcq",
       "q": "............ serves as a main point of contact for customers and supports the management process in providing the resolution.",
       "o": [
        "Problem management",
        "Change management",
        "Financial management",
        "Service desk function"
       ],
       "a": 3,
       "why": "The service desk is the main point of contact for customers in IT service support (Book 12.3).",
       "ow": [
        "Problem management reduces the effect of incidents and problems caused by errors in the infrastructure.",
        "Change management organizes and controls changes to the IT services.",
        "Financial management provides budgeting, accounting and charging for IT services.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "4 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Which of the quality factors identifies how far a software program executes its intended function?",
       "o": [
        "Testability",
        "Portability",
        "Reusability",
        "Flexibility"
       ],
       "a": 0,
       "why": "Testability relates to how far a software program can execute the intended function (Book 12.1).",
       "ow": [
        null,
        "Portability is the effort to transfer a program from one environment to another.",
        "Reusability is the extent to which a program can be reused in other applications.",
        "Flexibility is the effort required to alter a program."
       ],
       "key": "This follows the book's wording. Elsewhere, performing the intended function is called correctness or reliability, and testability means how easy the program is to test. The site's Lecture 6 table has 8 factors and leaves Testability out."
      },
      {
       "type": "mcq",
       "q": "Which among the following guarantees that the principles, methods and procedures that are in place are suitable for the project and can be implemented properly?",
       "o": [
        "Software quality control",
        "Software quality assurance",
        "Software testing",
        "Software metrics"
       ],
       "a": 1,
       "why": "SQA guarantees that the principles, methods and procedures are in place, suitable and properly implemented (Book 12.2.1).",
       "ow": [
        "Quality control compares the finished product with the standards and rectifies non-conformances.",
        null,
        "Testing is detection-oriented: it finds bugs and follows them until they are fixed.",
        "Metrics only supply measurements that help to evaluate the process and the product."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following ensures that the performance aspects of the infrastructure are supplied on time to meet up business requirements at an agreed upon cost?",
       "o": [
        "Problem management",
        "Capacity management",
        "Change management",
        "Configuration management"
       ],
       "a": 1,
       "why": "Capacity management ensures that future and current capacity and performance are supplied on time at an agreed cost (Book 12.3).",
       "ow": [
        "Problem management reduces the unfavorable impact of incidents and problems.",
        null,
        "Change management controls changes to IT services to reduce their adverse impact.",
        "Configuration management recognizes, records and reports on configuration items."
       ]
      },
      {
       "type": "mcq",
       "q": "Identify which of the following tasks is not performed under Software Quality Assurance.",
       "o": [
        "Developing a standard process for software development to ensure that there is no deviation from set standards.",
        "Setting guidelines for every step of the process such as templates, design methodologies and coding standards.",
        "Creating checklists for every step of the process to verify the results of each step against the subsequent guidelines.",
        "Recognizing the most appropriate implementation approach for a given test."
       ],
       "a": 3,
       "why": "This is a software testing task, the first in the testing list, so it is not an SQA task (Book 12.2.1).",
       "ow": [
        "This is the first of the major quality assurance tasks in the book.",
        "This is the second quality assurance task: guidelines for every step.",
        "This is the third quality assurance task: checklists for every step.",
        null
       ]
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "10 questions",
     "items": [
      {
       "type": "written",
       "q": "\"Even though software testing is considered to be an essential part of software quality assurance, much importance is given to Software Quality Assurance.\" Justify.",
       "ans": "SQA gets more importance because it is <b>wider than testing</b> and works <b>before the bugs appear</b>:<br>• <b>Aim</b>: testing <b>detects</b> bugs and makes sure they are fixed. SQA <b>prevents</b> defects by improving the development process.<br>• <b>Focus</b>: testing runs the system under normal and abnormal conditions and evaluates the output. SQA covers <b>every step of the process</b>, with standards, guidelines and checklists.<br>• <b>Scope</b>: the responsibility of the SQA group is <b>larger</b> than that of the testing group; testing is one part of it.<br>• <b>Methods</b>: SQA uses models such as <b>ISO 9000 and CMM</b>.<br>• <b>Result</b>: testing cannot put quality into a product that was built badly, while preventing a defect is cheaper than finding and fixing it later. <br>Example: testing finds the same input error on ten screens; SQA adds a coding standard so that it does not happen again.",
       "why": "Section (Book 12.2.1): detection versus prevention, and the larger scope of SQA."
      },
      {
       "type": "written",
       "q": "\"Software quality is a mixture of factors that varies across different software applications.\" Analyze the various factors that affect the quality of the product.",
       "ans": "The factors are in <b>two groups</b>:<br>• <b>Directly measured</b>: errors, lines of code, unit time.<br>• <b>Indirectly measured</b>: cannot be measured directly, such as usability or maintainability. <br>The <b>indirect factors</b> are:<br>• <b>Reliability</b>: performs its function with the required accuracy.<br>• <b>Efficiency</b>: computing resources and code needed.<br>• <b>Integrity</b>: control of access to the software.<br>• <b>Usability</b>: effort to learn and operate it.<br>• <b>Maintainability</b>: effort to locate and fix an error.<br>• <b>Flexibility</b>: effort to alter the program.<br>• <b>Testability</b>: how far the program can execute its intended function (the book's wording).<br>• <b>Portability</b>: effort to transfer it to another environment.<br>• <b>Reusability</b>: how far it can be reused in other applications. <br>The mixture <b>varies</b>: in a hospital monitoring system reliability comes first, in a banking system integrity, and in a mobile game usability and efficiency.",
       "why": "Section (Book 12.1): the two groups and the 9 indirect factors (the site's Lecture 6 lists 8, without Testability)."
      },
      {
       "type": "written",
       "q": "\"ITSM processes provide assurance with the help of its two categories called service support and service delivery.\" Discuss.",
       "ans": "<b>ITSM</b> (IT Service Management) is the management of IT infrastructure and IT services together. It makes sure that services are delivered at the <b>agreed-upon level of quality</b>, through two categories: <br><b>1. Service support</b>: efficient delivery of daily <b>operational</b> services:<br>• <b>Service desk</b>: main point of contact for customers.<br>• <b>Incident management</b>: restores normal operation quickly.<br>• <b>Problem management</b>: reduces the effect of problems caused by infrastructure errors.<br>• <b>Configuration, change and release management</b>: record the items, control the changes and implement them. <br><b>2. Service delivery</b>: <b>long-term planning, control and management</b>:<br>• <b>Service-level, availability and capacity management</b>: agreed quality, uptime and performance.<br>• <b>Service continuity and security management</b>: stable and protected services.<br>• <b>Financial, applications and software asset management</b>: costs, application life cycle and software assets. <br>The main related standards are <b>ISO 20000 and CobiT</b>.",
       "why": "Section (Book 12.3), ITSM processes: 6 support processes and 8 delivery processes."
      },
      {
       "type": "written",
       "q": "Do you think the software quality control different from general quality control which is applied in almost all industries? How?",
       "ans": "The <b>idea is the same</b>, but the <b>way it is applied is different</b>. In any industry, quality control is the <b>inspection done after the product is completed and before it is shipped</b>, to withhold any product that does not qualify. Both compare the product with standards, use audits and reports, and correct the non-conformances. <br><b>What is different in software</b>:<br>• The product is <b>not physical</b>, so it is checked by <b>running it</b> under controlled conditions, normal and abnormal, not by measuring materials.<br>• The control activities are <b>unit, integration and system testing</b>, plus inspection reviews.<br>• The measures are software factors: errors, reliability, usability and maintainability.<br>• In a factory every copy is inspected because copies can differ; software copies are identical, so the defects come from <b>design and coding</b> (general knowledge).<br>• Variations are recorded and <b>sent back to the development team</b>. <br>Example: a factory measures sample tires; a software team runs test cases on the login module.",
       "why": "Section (Book 12.1), Software Quality Control; the comparison with factories is general knowledge."
      },
      {
       "type": "written",
       "q": "\"To develop a standardized process for software development is one of the tasks performed under quality assurance.\" Briefly discuss the other important tasks.",
       "ans": "Besides developing a standard process, the <b>other major quality assurance tasks</b> are:<br>• <b>Set guidelines for every step</b> of the process, such as requirement templates, design methodologies and coding standards.<br>• <b>Create checklists for every step</b>, and verify the results of each step against the guidelines and checklists.<br>• <b>Develop quality factors, quality criteria and quality metrics</b>, and define a complete set of quality factors. <br>The QA group also:<br>• <b>Inspects</b> the standards and methodologies followed in the project.<br>• <b>Monitors and evaluates</b> the development process and gives <b>feedback</b> on its problems.<br>• Decides whether the product is <b>ready for release</b>. <br>Example: usability testing shows that users confuse \"open new window\" with \"replace current window\". The SQA team sends this metric to the interface designers, and the <b>user interface standard is changed</b>.",
       "why": "Section (Book 12.2.1), major quality assurance tasks 2 to 4, plus the role of the QA group."
      },
      {
       "type": "written",
       "q": "\"The quality management, that coordinates various activities to direct and control the organization with regard to quality, can be useful for any industry.\" Do you agree? Justify.",
       "ans": "<b>Yes, I agree.</b> Every industry has processes, customers and possible defects, so every industry can direct and control its quality. The principles used in software also apply to all IT activities, and they are <b>general</b>:<br>• <b>Identify the important processes</b> and their sequence.<br>• Plan for <b>defect prevention</b> rather than detection.<br>• Use <b>standards</b> to reach the right level of control.<br>• <b>Resolve issues</b> such as bugs, defects and errors.<br>• <b>Determine and document customer requirements</b>.<br>• <b>Observe and measure</b> performance.<br>• Assure quality when <b>outsourcing</b>. <br>Examples: a car maker checks its parts, because a low-quality foot mat made <b>Toyota</b> recall millions of vehicles in 2009-2010. A hospital documents patient requirements and measures its service. An IT company uses <b>ITSM</b> to keep services at the agreed quality. The <b>ISO 9000</b> standards are also generic and fit any kind of organization.",
       "why": "Section (Book 12.3): the 7 principles; the Toyota example is in the unit's introduction."
      },
      {
       "type": "written",
       "q": "\"Quality means conformance to requirements.\" Briefly explain the terms quality, quality control and quality assurance.",
       "ans": "The three terms:<br>• <b>Quality</b>: conformance to requirements (Crosby, 1979). ISO defines it as \"the totality of features and characteristics of a product or service that bears its ability to satisfy stated or implied needs\". It means being free from defects and satisfying the user.<br>• <b>Quality control (QC)</b>: a set of activities designed to <b>evaluate the quality of a developed product</b>. It is the inspection after the product is complete and before it is shipped, and it corrects non-conformances. It is <b>detection</b>, focused on the <b>product</b>. Its basic tools are auditing and reporting. Example: system testing.<br>• <b>Quality assurance (QA)</b>: a planned and methodical pattern of actions that guarantees that the standards, methods and procedures are suitable and properly implemented. It is <b>prevention</b>, focused on the <b>process</b>, using models such as ISO 9000 and CMM. Example: setting coding standards and checklists. <br>In short: QA builds quality in, QC checks that it is there.",
       "why": "Section (Book 12.1) and the introduction: three definitions plus the QA/QC contrast (same as the site's Lecture 6 table)."
      },
      {
       "type": "written",
       "q": "\"IT service delivery includes processes that are associated with the long-term planning, control, and managerial aspects of IT services.\" Discuss.",
       "ans": "<b>IT service delivery</b> is one of the two ITSM categories; the other, service support, handles daily operations. Its <b>8 processes</b> are:<br>• <b>Service-level management</b>: plans, negotiates, reports and supervises the quality of services at the agreed cost.<br>• <b>Availability management</b>: keeps a cost-effective, sustained level of service.<br>• <b>Capacity management</b>: supplies current and future capacity and performance on time.<br>• <b>Service continuity management</b>: keeps services stable even in a major business interruption.<br>• <b>Financial management</b>: budgeting, accounting and charging, to control IT costs.<br>• <b>Security management</b>: reduces security incidents; protects privacy, integrity and availability.<br>• <b>Applications management</b>: handles applications from the initial setup until retirement.<br>• <b>Software asset management</b>: controls and safeguards the organization's software assets. <br>Example: before exam results are published, capacity management adds servers so that the site does not slow down.",
       "why": "Section (Book 12.3), Service Delivery: the 8 processes with one line each."
      },
      {
       "type": "written",
       "q": "Case study: Star Insurance group, a major multi-product insurance company, had problems with its quality. With the consultant Preston Company it built a framework of standardized enterprise test metrics for its product lifecycle. Why did Star Insurance Company identify the need for standardized enterprise test metrics?",
       "ans": "Because it was <b>facing issues related to its quality</b> and needed a standard way to <b>manage its product lifecycle</b>. Without standard metrics the company could not measure quality in the same way everywhere. Standardized metrics would give it:<br>• <b>Metrics for the entire product life cycle</b>, including base metrics and those collected from the stakeholders.<br>• A <b>clear definition of each metric</b>, so that everyone understands it in the same way.<br>• A <b>value for each metric</b>, determined and applied to each phase of the life cycle.<br>• A basis for <b>management decisions</b> by the project managers.<br>• A <b>lower risk of schedule overruns</b> on software releases, while keeping the quality of the application high.",
       "why": "Case study at the end of section (Book 12.3): \"facing issues related to its quality\" is the direct answer; then the three factors."
      },
      {
       "type": "written",
       "q": "Case study: Star Insurance group, a major multi-product insurance company, had problems with its quality. With the consultant Preston Company it built a framework of standardized enterprise test metrics for its product lifecycle. What was the solution suggested by Preston company?",
       "ans": "Preston's solution was a <b>test metrics framework</b>, built with the insurance group in these steps:<br>• <b>Assess the current state</b>: an <b>interview questionnaire</b> with a <b>checklist</b> and a <b>rating scale</b>.<br>• <b>Collect the views of stakeholders</b> through a workshop and daily meetings with the project team to review status issues.<br>• <b>Decide on the framework</b> of the metrics.<br>• <b>Implement</b> the test metric solution, and use the framework for <b>knowledge transfer</b> in support of the project. <br><b>Results</b>: operational excellence through efficient test metrics. Project managers could take decisions based on quality and progress metrics, the risk of <b>schedule overruns</b> was reduced, and the high quality of the application was maintained.",
       "why": "Case study at the end of section (Book 12.3): questionnaire, stakeholder views, framework, implementation, results."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "1 questions",
     "items": [
      {
       "type": "written",
       "q": "List out the major quality measurement principles adopted by any major IT industry.",
       "ans": "• <b>Measure against customer needs</b>: quality is judged by what users require, e.g. customer satisfaction and complaints.<br>• <b>Define metrics and standards first</b>: each metric has a clear definition and a target value before the work starts.<br>• <b>Measure the process, not only the product</b>: process compliance, reviews and audits, with regular reports.<br>• <b>Prevent defects</b>, not only detect them.<br>• <b>Measure through the whole life cycle</b>: requirements, design, code, test and service, not only at the end.<br>• <b>Decide on facts</b>: use data such as defect density, defect removal rate and service levels (availability, capacity, cost).<br>• <b>Improve continuously</b>: compare with the last results and act on the gap.<br><b>Standards that apply them</b>: ISO 9000, CMM / CMMI, Six Sigma, and for IT services ISO 20000 and CobiT.",
       "why": "The book gives the task without an answer (Unit 12, end of 12.3). The list is put together from this unit (12.1 to 12.3, with ISO 20000 and CobiT), Unit 13 (the indicators) and Unit 14 (ISO principles)."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 13: Quality Management in Organizations",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 13",
   "note": "Lecture 6 covers this unit. The exams have copied questions from the book's self assessment, so solve these first. The answers come from the unit's text; where the book's own key contradicts it, the note on the question says so.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "3 questions",
     "items": [
      {
       "type": "tf",
       "q": "Process compliance measures the developer's obedience with the development procedures approved at the beginning of the project.",
       "a": 0,
       "why": "This is the definition of the process compliance indicator (Book 13.2).",
       "ow": [
        null,
        "False would fit another indicator, for example progress, which measures the amount of work done in each phase."
       ]
      },
      {
       "type": "tf",
       "q": "Metrics actually check whether the quality standards set by an organization for a particular project are achieved in a systematic way or not.",
       "a": 0,
       "why": "Metrics show the health of the process and the project and check whether the quality standards are achieved systematically (Book 13.2).",
       "ow": [
        null,
        "False would leave the organization with opinions only; metrics exist to reduce that subjectivity."
       ]
      },
      {
       "type": "tf",
       "q": "Quality measures should be fixed and rigid.",
       "a": 1,
       "why": "Quality measures should be flexible, clearly defined, easy to calculate and straightforward to interpret (Book 13.2).",
       "ow": [
        "True contradicts the book: one size does not fit all projects, so rigid measures would not suit every project.",
        null
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "2 questions",
     "items": [
      {
       "type": "mcq",
       "q": "A ............ quality indicator identifies the defect-prone parts of the system.",
       "o": [
        "defect age profile",
        "defect density",
        "stability",
        "process compliance"
       ],
       "a": 1,
       "why": "Defect density identifies the defect-prone parts of the system (Book 13.2).",
       "ow": [
        "Defect age profile measures the defects that have not been resolved over a period of time.",
        null,
        "Stability evaluates whether the products of a phase are stable enough to go on to the next phase.",
        "Process compliance measures the developer's obedience to the approved procedures."
       ]
      },
      {
       "type": "mcq",
       "q": "............ serve as a base for taking decisions related to software testing.",
       "o": [
        "Organizational structures",
        "Corporate standards",
        "Metrics",
        "Development managers"
       ],
       "a": 2,
       "why": "The metrics obtained from the software serve as a base for software testing and design decisions (Book 13.2).",
       "ow": [
        "They arrange authority and communication; they do not supply measurements for decisions.",
        "Standards say what level is required; the measurements that decisions are based on come from metrics.",
        null,
        "The development manager leads the programmers; the basis for the decision is the metrics."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "2 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Which of the software quality indicators identifies the developer's obedience with the development procedures approved during the start of the project?",
       "o": [
        "Process compliance",
        "Defect density",
        "Complexity",
        "Defect detection density"
       ],
       "a": 0,
       "why": "Process compliance measures the developer's obedience with the procedures approved at the start of the project (Book 13.2).",
       "ow": [
        null,
        "Defect density points to the defect-prone parts of the system.",
        "Complexity measures how complex the code of a program is.",
        "No indicator has this name; it mixes defect density with defect detection efficiency."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following measures the total number of defects detected and resolved over a period of time?",
       "o": [
        "Defect density",
        "Defect age profile",
        "Defect detection efficiency",
        "Defect removal rate"
       ],
       "a": 3,
       "why": "Defect removal rate measures the total number of defects detected and resolved over a period of time (Book 13.2).",
       "ow": [
        "Defect density identifies the defect-prone parts of the system; it has no time period.",
        "Defect age profile counts the defects that have NOT been resolved over a period of time, the opposite of the question.",
        "Defect detection efficiency counts how many defects were detected in a particular phase, not how many were resolved.",
        null
       ],
       "key": "The book's key says \"Defect age profile\", but section 13.2 says the defect removal rate measures defects \"detected and resolved over a period of time\", and the defect age profile measures those that \"have not been resolved\". The site's Lecture 6 notes agree with the text."
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "6 questions",
     "items": [
      {
       "type": "written",
       "q": "\"Organizational structure is the hierarchical arrangement within which an organization organizes its line of authority and flow of communications.\" Elaborate.",
       "ans": "The structure decides <b>who the testers report to</b>, and this affects how strongly the voice of quality is heard. There are <b>three common structures</b>:<br>• <b>Small project</b>: testers and programmers both report to the <b>development manager</b>. Few management layers, so communication flows well. Weakness: the manager's aim is to get software developed, so bug reports may look like hindrances unless the manager is experienced and cares about quality.<br>• <b>Test group and development group</b>: each has its own lead and both report to the <b>project manager</b>. Both opinions have equal importance, but the <b>project manager decides</b>, which is not enough for high-risk or mission-critical systems.<br>• <b>Test or QA group reporting to executive management</b>: independent of the project, sets standards and reports quality <b>directly to the top</b>. It must not set unreasonable quality goals. <br>No structure suits everyone: <b>one size does not fit all</b>.",
       "why": "Section (Book 13.1), Figures 13.1 to 13.3: draw or name each structure with a plus and a minus."
      },
      {
       "type": "written",
       "q": "\"Management concerns can be addressed with the help of quality indicators.\" Explain.",
       "ans": "<b>Quality indicators</b> show management the state of a project in numbers, so that it can act early. The <b>9 recommended indicators</b> are:<br>• <b>Progress</b>: work done by the developer in each phase.<br>• <b>Stability</b>: are the products of a phase stable enough to go on to the next phase?<br>• <b>Process compliance</b>: the developer's obedience with the approved procedures.<br>• <b>Quality evaluation effort</b>: effort spent on internal quality evaluation.<br>• <b>Defect detection efficiency</b>: defects detected in a particular phase.<br>• <b>Defect removal rate</b>: defects detected <b>and resolved</b> over a period.<br>• <b>Defect age profile</b>: defects <b>not resolved</b> over a period.<br>• <b>Defect density</b>: the defect-prone parts of the system.<br>• <b>Complexity</b>: complexity of the code. <br>Each answers a question of the manager. Example: \"Are we on time?\" is answered by progress; \"Which module needs more testing?\" by defect density; \"Are old bugs piling up?\" by the defect age profile.",
       "why": "Section (Book 13.2), Software Quality Indicators: the nine names with a short meaning each."
      },
      {
       "type": "written",
       "q": "Are quality metrics and quality indicators one and the same? Explain the difference.",
       "ans": "<b>No, they are different but related.</b><br>• A <b>metric</b> is a <b>rule used to measure</b> a feature or trait of a software entity. It gives a number. Examples: source lines of code, cyclomatic complexity, number of documented pages.<br>• An <b>indicator</b> is a <b>variable that can be set to a prescribed state based on the results of a process</b>. It tells management how things stand. Examples: progress, stability, defect removal rate. <br>The differences:<br>• <b>Question answered</b>: the metric answers \"how much?\"; the indicator answers \"is this good or bad, and do we need to act?\"<br>• <b>Use</b>: metrics are the base for testing and design decisions; indicators address <b>management concerns</b>.<br>• <b>Types</b>: metrics are <b>product</b> metrics (size, pages) or <b>process</b> metrics (time, methodology). <br>Example: \"120 defects found, 30 still open\" comes from metrics. Setting the project to \"not stable, do not move to the next phase\" is an indicator.",
       "why": "Section (Book 13.2): the first paragraph has both definitions."
      },
      {
       "type": "written",
       "q": "\"Different organizations follow different dimensions to measure the software quality of their product.\" Discuss the most commonly used software quality metrics.",
       "ans": "The <b>9 most common software metrics</b> are:<br>• <b>Code coverage</b>: which parts of the code the test suite has executed.<br>• <b>Bugs per line of code</b>: how many bugs there are for the size of the code.<br>• <b>Cyclomatic complexity</b> (McCabe): the complexity of a module.<br>• <b>Function point analysis</b>: estimates projects and measures productivity from the functional requirements.<br>• <b>Number of classes and interfaces</b>: size of an object-oriented design.<br>• <b>Cohesion</b>: how closely the parts of one module belong together (high is good).<br>• <b>Coupling</b>: how much each module depends on the others (low is good).<br>• <b>Order of growth</b>: how running time grows with the input size.<br>• <b>Source lines of code</b>: the size of the program. <br>They are <b>product metrics</b> (readiness, size) or <b>process metrics</b> (time, methodology, experience). Organizations choose differently because their products and goals differ: a game studio may watch order of growth, a bank code coverage and bugs.",
       "why": "Section (Book 13.2): the nine names; the book defines only four of them in 13.4 (Keywords), the other meanings are general knowledge."
      },
      {
       "type": "written",
       "q": "\"Quality metrics play an important role in statistical quality assurance.\" Substantiate.",
       "ans": "<b>Statistical quality assurance</b> means improving quality from <b>data about defects</b>, and quality metrics supply that data:<br>• Defects observed in the <b>maintenance phase</b> are recorded and counted.<br>• Detailed information about the <b>cause</b> of each defect is identified, so that the <b>right corrective action</b> is taken.<br>• Metrics reveal <b>defect trends</b>, which helps to <b>plan for prevention</b>.<br>• They show the <b>health of the process and the project</b>, and whether the organization's quality standards are achieved systematically.<br>• Being quantitative, they <b>reduce subjectivity</b>, although they do not replace human judgment. <br>Example: 100 defects are recorded after delivery, and 60 of them come from unclear requirements. The metric points to the requirements phase, so the team adds requirement reviews, then counts again to see whether the number falls. Without metrics, the team would only be guessing.",
       "why": "Section (Book 13.2): record, find the cause, correct, find trends, prevent. The numbers in the example are ours."
      },
      {
       "type": "written",
       "q": "\"The important measure for a project's success is quality.\" How is quality and customer satisfaction interrelated?",
       "ans": "They rise and fall together: <b>high-quality products result in customer satisfaction, while poor-quality products result in customer dissatisfaction</b>. That is why quality is the important measure of a project's success.<br>• Quality means meeting the customer's requirements, so satisfaction is its <b>direct result</b>.<br>• A satisfied customer trusts the company and <b>buys again</b>; a dissatisfied one reports bugs, asks for fixes and leaves.<br>• Customer problems after delivery are measured with metrics and lead to <b>corrective actions</b>, which raise quality again. <br>So <b>quality measures</b> should identify problems and suggest corrective actions. They should be <b>flexible, clearly defined, easy to calculate and straightforward to interpret</b>, and not time-consuming. <br>Example: a delivery app that crashes at payment loses its customers even if its design is beautiful; after the defect is fixed, the ratings improve.",
       "why": "Section (Book 13.2), last paragraph: the high/poor quality sentence and the properties of good measures."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "1 questions",
     "items": [
      {
       "type": "written",
       "q": "Prepare a list of software quality metrics that can be used for measuring the quality of software.",
       "ans": "<b>The quality indicators of the unit (9)</b><br>• <b>Progress</b>: work done in each phase.<br>• <b>Stability</b>: is the phase stable enough to move on?<br>• <b>Process compliance</b>: following the approved procedures.<br>• <b>Quality evaluation effort</b>: effort spent on internal evaluation.<br>• <b>Defect detection efficiency</b>: defects detected in a phase.<br>• <b>Defect removal rate</b>: defects detected <b>and resolved</b> over time.<br>• <b>Defect age profile</b>: defects <b>not resolved</b> over time.<br>• <b>Defect density</b>: the defect-prone parts of the system.<br>• <b>Complexity</b>: complexity of the code.<br><b>Complexity measures</b>: McCabe's cyclomatic complexity, Halstead's measure of conciseness.<br><b>Also in the keywords</b>: code coverage, coupling, function point analysis.<br><b>Trap</b>: removal rate = resolved, age profile = not resolved.",
       "why": "Book Unit 13, 13.2 (software quality indicators) and 13.4 (keywords). All items are the book's."
      }
     ]
    }
   ]
  },
  {
   "kind": "book",
   "title": "Unit 14: Maturity Model and Quality Standards",
   "meta": "Quality Assurance and Control, the Academy's book (2026) · Unit 14",
   "note": "Lecture 7 covers this unit. The exams have copied questions from the book's self assessment, so solve these first. The answers come from the unit's text; where the book's own key contradicts it, the note on the question says so.",
   "sections": [
    {
     "title": "Self assessment · True or False",
     "marks": "6 questions",
     "items": [
      {
       "type": "tf",
       "q": "A quality management system is a realistic and sensible method which promotes a methodical approach.",
       "a": 0,
       "why": "The unit describes it as a realistic and sensible method that promotes a methodical approach to product development (Book Unit 14, Introduction).",
       "ow": [
        null,
        "False is wrong because the system exists to make work organized and to support persistent improvement."
       ]
      },
      {
       "type": "tf",
       "q": "Software engineering standards define how hardware devices function.",
       "a": 1,
       "why": "They give rules for the development, testing and maintenance of software (Book 14.3).",
       "ow": [
        "True names the wrong subject: these standards are about software and its processes, not about devices.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "CMM standards are not important to an organization.",
       "a": 1,
       "why": "CMM measures the maturity of the development process and guides companies in improving their software quality (Book 14.1).",
       "ow": [
        "True ignores the benefits: companies use CMM to find their level, improve in steps and get project funding.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A maturity model can be utilized as a model for evaluation.",
       "a": 0,
       "why": "A maturity model can be utilized as a model for evaluation and as a guide for analysis (Book 14.1).",
       "ow": [
        null,
        "False would leave only the improvement use, but organizations also use the levels to assess where they are now."
       ]
      },
      {
       "type": "tf",
       "q": "CMM model is basically linked to the area of software development.",
       "a": 0,
       "why": "CMM is basically meant for software development organizations (Book 14.1).",
       "ow": [
        null,
        "False is not right: CMM also serves related areas such as project and risk management, but its base is software development."
       ]
      },
      {
       "type": "tf",
       "q": "CMMI was brought out in 2002 with the idea of improving the usage of maturity models.",
       "a": 0,
       "why": "CMMI was brought out in 2002 to improve the usage of maturity models in software engineering (Book 14.1.1).",
       "ow": [
        null,
        "False would need another date or aim, but the book gives exactly this one; CMMI covers both software and systems engineering."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Complete (choose the missing word)",
     "marks": "6 questions",
     "items": [
      {
       "type": "mcq",
       "q": "............ is the widely used and preferred software method of evaluation.",
       "o": [
        "ISO 9000",
        "CMM",
        "ISO/IEC 12207",
        "KPA"
       ],
       "a": 1,
       "why": "CMM is a widely used and preferred software method of evaluation (Book 14.1).",
       "ow": [
        "ISO 9000 is a generic set of quality standards for any organization, not a software evaluation method.",
        null,
        "ISO/IEC 12207 is the standard for software life cycle processes.",
        "A Key Process Area is a component inside CMM: a group of related activities that reach goals."
       ]
      },
      {
       "type": "mcq",
       "q": "There are ............ maturity levels in the CMM.",
       "o": [
        "three",
        "eight",
        "twenty",
        "five"
       ],
       "a": 3,
       "why": "The five levels are Initial, Repeatable, Defined, Quantitatively Managed and Optimizing (Book 14.1.1).",
       "ow": [
        "Three is too few: it would stop at Defined.",
        "Eight is the number of quality management principles in ISO 9000.",
        "Twenty is the number of crucial elements in ISO 9000.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In the initial level of CMM ............ are not well structured.",
       "o": [
        "processes",
        "audits",
        "baselines",
        "suppliers"
       ],
       "a": 0,
       "why": "At Level 1 the processes are not well structured and are in a state of rapid change (Book 14.1.1).",
       "ow": [
        null,
        "Internal quality audits are an ISO 9000 element, not the description of Level 1.",
        "Capability baselines appear only at Level 4, Quantitatively Managed.",
        "Managing suppliers is an improvement of Level 2, Repeatable."
       ]
      },
      {
       "type": "mcq",
       "q": "............ is a written set of standards published by an international standard writing body.",
       "o": [
        "CMM",
        "SPICE",
        "ISO 9000",
        "CMMI"
       ],
       "a": 2,
       "why": "ISO 9000 is a written set of standards published by the International Organization for Standardization (Book 14.2).",
       "ow": [
        "CMM was developed by the SEI and Carnegie Mellon University under the U.S. Department of Defense.",
        "SPICE is a project to establish a standard software process assessment methodology.",
        null,
        "CMMI is the 2002 extension of CMM to software and systems engineering."
       ],
       "key": "The book's key is written \"ISO\"; the sentence in section 14.2 starts \"ISO 9000 is ...\"."
      },
      {
       "type": "mcq",
       "q": "............ is an international initiative for supporting the development of international standards for Software Process Assessment.",
       "o": [
        "ISO 9000",
        "SPICE",
        "SEI",
        "CMM"
       ],
       "a": 1,
       "why": "SPICE (Software Process Improvement for Capability Determination) supports international standards for software process assessment (Book 14.3).",
       "ow": [
        "ISO 9000 is a set of general quality assurance standards, not a process assessment project.",
        null,
        "The SEI is the institute that helped to develop CMM.",
        "CMM is the five-level maturity model; SPICE is a separate ISO and IEC initiative."
       ]
      },
      {
       "type": "mcq",
       "q": "There are ............ crucial elements in ISO 9000 standard.",
       "o": [
        "20",
        "8",
        "5",
        "29"
       ],
       "a": 0,
       "why": "ISO 9000 has 20 crucial elements, from management responsibility to statistical techniques (Book 14.2).",
       "ow": [
        null,
        "8 is the number of quality management principles, such as customer focus and leadership.",
        "5 is the number of CMM maturity levels.",
        "29 is the number of processes in ISO/IEC 15504."
       ]
      }
     ]
    },
    {
     "title": "Self assessment · Multiple choice",
     "marks": "5 questions",
     "items": [
      {
       "type": "mcq",
       "q": "How many CMM levels are present till date?",
       "o": [
        "One",
        "Two",
        "Three",
        "Five"
       ],
       "a": 3,
       "why": "CMM defines five levels, from Initial to Optimizing, and no level can be skipped (Book 14.1).",
       "ow": [
        "One would be only the Initial level, where every organization starts.",
        "Two would stop at Repeatable, the level of basic project management.",
        "Three would stop at Defined and miss Quantitatively Managed and Optimizing.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What does SPICE stand for?",
       "o": [
        "Software Process Improvement for Capability Determination",
        "Software Process Improvement for Capability Evaluation",
        "Software Procedure Improvement for Capability Evaluation",
        "Software Procedure Improvement for Capability Determination"
       ],
       "a": 0,
       "why": "This is the full name given in the book (Book 14.3).",
       "ow": [
        null,
        "The last word is wrong: D in the book's name is Determination, not Evaluation.",
        "Two words are wrong: it is Process, not Procedure, and Determination, not Evaluation.",
        "Procedure is wrong: SPICE assesses the software process."
       ]
      },
      {
       "type": "mcq",
       "q": "What does ISO stand for?",
       "o": [
        "International Organization for Standardization",
        "International Software Organization",
        "Indian Software Operations",
        "Indian Standard Operations"
       ],
       "a": 0,
       "why": "This is the body that publishes ISO 9000; the short name comes from the Greek isos, \"equal\" (Book 14.2).",
       "ow": [
        null,
        "The S is not for software: ISO standards apply to any kind of organization.",
        "ISO is an international body, not an Indian one.",
        "The I is for International, and the body writes standards; it does not run operations."
       ]
      },
      {
       "type": "mcq",
       "q": "When was the SPICE project started?",
       "o": [
        "1985",
        "1995",
        "2005",
        "1993"
       ],
       "a": 3,
       "why": "The SPICE project was introduced in 1993 to establish a standard software process assessment methodology (Book 14.3).",
       "ow": [
        "1985 is too early; the project came eight years later.",
        "1995 is two years late; by then the project had already started.",
        "2005 is far too late; even CMMI (2002) came after SPICE.",
        null
       ],
       "key": "The book's options are 1985, 1995, 2005 and 1999, but its key and section 14.3 say 1993, which is not among them. The last option (1999) was replaced with 1993 here. If the exam prints the book's original options, tell the doctor; 1995 is the nearest year."
      },
      {
       "type": "mcq",
       "q": "What is the main quality that organizations look out for reaching their goals?",
       "o": [
        "Leadership qualities",
        "Client interactions",
        "Finance relations",
        "Employee hiring structure"
       ],
       "a": 0,
       "why": "Leadership plays a very important role in achieving an organization's goals (ISO principle 2) (Book 14.2).",
       "ow": [
        null,
        "Customer focus is principle 1: it is about understanding and meeting customer needs, not the quality that leads to the goals.",
        "Financiers are only one of the concerned parties; finance relations are not an ISO principle.",
        "The ISO principle about staff is involvement of people; hiring structure is not mentioned."
       ]
      }
     ]
    },
    {
     "title": "Review questions and case study",
     "marks": "14 questions",
     "items": [
      {
       "type": "written",
       "q": "\"CMM is the widely used and preferred software method of evaluation.\" Justify.",
       "ans": "<b>CMM</b> (Capability Maturity Model) is a standard model for <b>depicting and measuring the maturity of a company's software development process</b>. It is widely used and preferred because:<br>• It is <b>simple and easy to analyze</b>, with five clear levels from CMM1 to CMM5.<br>• It is <b>incremental</b>: a company assesses its level and moves up step by step, without skipping.<br>• It <b>fits any software company</b>, from a startup to a well-established one.<br>• Many executives already <b>know it</b>, and it explains IT issues to them.<br>• It helps to obtain <b>project funding</b>.<br>• Large companies and governments use it to <b>compare themselves</b> with others.<br>• It comes from a trusted source: the <b>SEI and Carnegie Mellon University</b>, under the U.S. Department of Defense. <br>The book adds that since 1987 the number of companies using CMM has doubled every five years.",
       "why": "Section (Book 14.1) and Benefits of CMM in (Book 14.1.1)."
      },
      {
       "type": "written",
       "q": "\"A maturity model can be a combination of structured levels.\" Explain.",
       "ans": "A <b>maturity model</b> is a combination of <b>structured levels that show how efficiently processes, practices and behavior can produce the desired outcomes</b>. It can be used as a <b>model for evaluation</b> and as a <b>guide for analysis</b>. <br>CMM shows this structure. Its <b>components</b> fit inside each other:<br>• <b>Maturity levels</b> (five) indicate the <b>process capability</b>.<br>• Each level contains <b>Key Process Areas</b>: groups of related activities.<br>• Each area has <b>goals</b> and is made up of <b>common features</b>, which show whether the implementation is successful and permanent.<br>• The common features contain <b>key practices</b>, the main guideline for improvement. <br>The levels are ordered: <b>Initial, Repeatable, Defined, Quantitatively Managed, Optimizing</b>. Each level is the base for the next, so none can be skipped. Example: a company cannot manage processes by statistics (level 4) before it has standard processes to measure (level 3).",
       "why": "Section (Book 14.1): the note \"A Maturity Model\" and Figure 14.1."
      },
      {
       "type": "written",
       "q": "\"Humphrey planned the process maturity framework to assist Application Development (AD) companies and to increase the quality of their AD methods in five stages.\" Explain the stages?",
       "ans": "The <b>five stages</b> move a company from a disordered to an ordered state:<br>• <b>Level 1, Initial</b>: processes are not well structured and change rapidly. Work is reactive, project management is inconsistent and goals are often missed.<br>• <b>Level 2, Repeatable</b>: basic <b>project management</b> (project plan, control of requirements, managed product changes). Successful practices can be repeated.<br>• <b>Level 3, Defined</b>: the organization has its own <b>set of standard processes</b>, and each project tailors its process from them.<br>• <b>Level 4, Quantitatively Managed</b>: processes are controlled with <b>statistical and quantitative techniques</b>, so performance is predictable.<br>• <b>Level 5, Optimizing</b>: <b>continuous improvement</b> through incremental and innovative changes, measured against quantitative objectives; common causes of defects are removed. <br>A company must pass each level to reach the next.",
       "why": "Section (Book 14.1.1), Figure 14.2: level name plus its keyword (reactive, project management, standard, statistics, improvement)."
      },
      {
       "type": "written",
       "q": "\"CMM is an exclusive model which depicts an organization's growth and change.\" Substantiate.",
       "ans": "CMM depicts growth because its five levels <b>describe how an organization changes from a disordered state to an ordered one</b>, and what it does differently at each step:<br>• <b>Level 1 to 2</b>: from ad-hoc work to <b>basic management control</b>: projects are planned and tracked.<br>• <b>Level 2 to 3</b>: from repeating success in a single project to <b>defined standard processes</b> for the whole organization, with training.<br>• <b>Level 3 to 4</b>: from qualitative to <b>quantitative</b> control, with capability baselines.<br>• <b>Level 4 to 5</b>: from stable, predictable processes to <b>continuous improvement</b> that removes the causes of defects. <br>According to the SEI, <b>predictability, effectiveness and control</b> improve as the organization moves up. The change is <b>incremental</b>: levels cannot be skipped, so the current level shows how far the organization has grown and what to change next. <br>Example: at level 1 a project depends on one talented developer; at level 3 any team can follow the standard process.",
       "why": "Section (Book 14.1.1), Figure 14.2 and Table 14.1: describe the change between levels, not only the levels."
      },
      {
       "type": "written",
       "q": "\"The objective of every organization is to strive for excellence.\" How is this achieved by adapting ISO 9000?",
       "ans": "ISO 9000 gives the organization a <b>written set of internationally accepted quality practices</b>. By adapting it, the organization reaches excellence in three ways:<br>• <b>The 20 elements</b> control the work from start to finish: management sets the quality policy, the customer's needs are stated in the contract review, processes are controlled, products are inspected, defects are corrected and prevented, staff are trained. Everything is <b>documented</b>.<br>• <b>The 8 principles</b> guide the managers: customer focus, leadership, involvement of people, process approach, system approach, <b>continuous improvement</b>, factual decisions and good supplier relationships.<br>• <b>Regular internal and external audits</b> check that the rules are followed, and the reports are used for further improvement. <br><b>Result</b>: consistent, safe and reliable products, satisfied customers, less waste and international recognition. The 20 elements must be integrated at the right time to form one efficient <b>quality system</b>.",
       "why": "Section (Book 14.2): elements + principles + audits, then the result."
      },
      {
       "type": "written",
       "q": "\"ISO brings in good quality standards to an organization.\" Discuss.",
       "ans": "<b>ISO 9000</b> is a set of written standards from the International Organization for Standardization. The name comes from the Greek <b>isos, \"equal\"</b>: its goal is one standard interpretation of quality assurance all over the world. It brings good quality because:<br>• It is <b>generic</b>: it applies to any organization and any product or service.<br>• Its <b>20 elements</b> must be clearly and completely <b>documented</b>, so quality does not depend on individuals.<br>• It controls <b>purchasing, processes, inspection and testing</b>, so errors are found early.<br>• <b>Control of non-conforming product</b> keeps rejected items away from approved ones, and <b>corrective and preventive action</b> removes the root cause.<br>• <b>Internal audits, training and records</b> keep the system alive.<br>• Customers trust a recognized standard, which improves <b>satisfaction and reputation</b>. <br>Example: a factory traces a faulty batch from its records, rejects only that batch and corrects the cause.",
       "why": "Section (Book 14.2): the definition, isos, then examples from the 20 elements."
      },
      {
       "type": "written",
       "q": "\"Quality management principles in ISO bring out the best in an organization.\" Justify.",
       "ans": "ISO has <b>8 quality management principles</b>, and each one improves a side of the organization:<br>• <b>Customer focus</b>: understand, meet and exceed customer needs, which brings loyalty and repeat business.<br>• <b>Leadership</b>: leaders create an environment in which people can be fully involved.<br>• <b>Involvement of people</b>: motivated employees share their knowledge and innovate.<br>• <b>Process approach</b>: activities and resources managed as a process give reliable results.<br>• <b>System approach to management</b>: interconnected processes are managed as one system.<br>• <b>Continuous improvement</b>: a permanent aim of better performance.<br>• <b>Factual approach to decision making</b>: decisions are based on the analysis of data.<br>• <b>Mutually beneficial supplier relationships</b>: both parties create value. <br>Together they cover customers, leaders, staff, processes, data and suppliers, so no side is neglected. The book advises following them <b>in the listed order</b>; how they are implemented depends on the organization and its challenges.",
       "why": "Section (Book 14.2), Quality Management Principles in ISO: the eight names in order, with the benefit of each."
      },
      {
       "type": "written",
       "q": "\"There are 20 crucial elements in ISO 9000 standard.\" Which element, in your opinion, is related to testing?",
       "ans": "The element most directly related to testing is <b>element 10, Inspection and Testing</b>. Products are inspected and tested for quality in <b>three stages</b>: <b>receiving, in-process and final</b> inspection, and the inspection records are kept as part of the quality system. <br>Other elements support testing:<br>• <b>Element 11, Inspection, Measuring and Test Equipment</b>: the instruments must be calibrated regularly and recorded.<br>• <b>Element 12, Inspection and Test Status</b>: an inspected product must be easily identified.<br>• <b>Element 13, Control of Non-Conforming Product</b>: what to do with items that fail.<br>• <b>Element 14, Corrective and Preventive Action</b>: find the root cause and stop it from happening again. <br>In software, the three stages are like checking a purchased component when it arrives, unit and integration testing during development, and the system test before release; the test status is the pass/fail result (our comparison).",
       "why": "Section (Book 14.2), elements 10 to 14; element 10 is the main answer."
      },
      {
       "type": "written",
       "q": "Assume that you are part of the product development team. If you are asked to develop procedures for rejected materials, which element would it be part of among the 20 elements?",
       "ans": "It would be part of <b>element 13, Control of Non-Conforming Product</b>. This element covers materials or products that <b>fail the specifications</b>. The procedure I would write:<br>• <b>Identify</b> and label the item that failed the inspection.<br>• <b>Separate</b> it from the approved production, so that it is not used by mistake.<br>• <b>Record</b> it: item, date, inspector and reason for the rejection.<br>• <b>Decide</b> how to handle it: <b>rework</b> it or <b>return it to the supplier</b>.<br>• <b>Inspect again</b> after rework before it is accepted. <br>It is linked to <b>element 14, Corrective and Preventive Action</b>, which looks for the <b>root cause</b> so that the rejection does not happen again. Example: a batch of screens with dead pixels is labeled, moved to a separate store and returned to the supplier.",
       "why": "Section (Book 14.2), element 13: separate from approved production, then rework or return to the supplier. Same answer as the Lecture 7 quiz on the site."
      },
      {
       "type": "written",
       "q": "\"Software engineering standards help a company in improving the quality of work.\" Explain.",
       "ans": "<b>Software engineering standards</b> give a specific set of rules for the <b>development, testing and maintenance</b> of software. They improve the quality of work because:<br>• Everyone follows the <b>same recognized processes, activities and tasks</b>, so results are consistent.<br>• They cover the <b>whole life cycle</b>, not only coding.<br>• They create a <b>common understanding</b> between business groups, customers and suppliers.<br>• They carry proven experience, so the company does not repeat known mistakes.<br>• Companies can be <b>assessed and compared</b> in the same way all over the world, which helps trade. <br>Examples:<br>• <b>IEEE Software Engineering Standard Collection</b>: the IEEE group started in <b>1976</b>.<br>• <b>ISO/IEC 12207</b>: software life cycle processes, one of the most extensively used standards.<br>• <b>ISO/IEC 15504 (SPICE)</b>: software process assessment. <br>Organizations are now leaving local standards and following <b>international</b> ones.",
       "why": "Section (Book 14.3): the definition, the reasons and the three example standards."
      },
      {
       "type": "written",
       "q": "\"SPICE software engineering standard brought about good quality when it was adopted.\" Discuss.",
       "ans": "<b>SPICE</b> (Software Process Improvement for Capability Determination) is an initiative of <b>ISO and IEC</b>, introduced in <b>1993</b>; its standard is <b>ISO/IEC 15504</b>. It brought good quality because:<br>• It gave one <b>standard method for assessing the software process</b>, so results can be compared.<br>• It shows how capable each process is, on <b>six capability levels</b>: 0 Incomplete, 1 Performed, 2 Managed, 3 Established, 4 Predictable, 5 Optimizing.<br>• It covers <b>29 processes in five areas</b>: customer-supplier, engineering, support, management and organization, so weak areas are easy to see.<br>• It supports <b>process improvement</b>: assess, find the weakness, improve, assess again.<br>• It supports <b>capability determination</b>: a buyer can evaluate a supplier's process before signing the contract. <br>Example: a company finds its testing process at level 1 (Performed), starts to plan and track it, and reaches level 2 (Managed).",
       "why": "Section (Book 14.3): ISO/IEC 15504, the process dimension and the capability dimension."
      },
      {
       "type": "written",
       "q": "\"There are three prime objectives related with SPICE.\" State the three objectives.",
       "ans": "SPICE stands for <b>Software Process Improvement for Capability Determination</b>. Its <b>three prime objectives</b> are:<br>• <b>To set up a working frame as a standard</b> for software process assessment.<br>• <b>To perform organizational assessments</b> for the up-and-coming standards, that is, to try the new standards in real organizations.<br>• <b>To support the technology transfer</b> of software process assessment into the software industries across the world. <br>In short: <b>build</b> the standard, <b>try</b> it, <b>spread</b> it. The project was introduced in <b>1993</b> by ISO and IEC, and its standard is <b>ISO/IEC 15504</b>.",
       "why": "Section (Book 14.3): exactly these three points; the Lecture 7 notes on the site state the same three in shorter words."
      },
      {
       "type": "written",
       "q": "\"The spice standards are now the guidelines and the major focus of any software project carried out.\" Explain.",
       "ans": "The SPICE standard, <b>ISO/IEC 15504</b>, is used as a guideline because it tells a project <b>which processes to carry out and how well</b>. It has <b>two dimensions</b>:<br>• <b>Process dimension</b>: 29 processes in five categories: customer-supplier (5), engineering (7), support (8), management (4) and organization (5).<br>• <b>Capability dimension</b>: levels 0 to 5, from Incomplete to Optimizing, judged by <b>9 process attributes</b> such as process performance, work product management, process measurement and process optimization. <br>So a project can:<br>• use the process list as a <b>checklist</b>, so that nothing is missed;<br>• <b>measure</b> the capability of each process;<br>• <b>improve</b> the weakest one first;<br>• <b>evaluate a supplier</b> before working with it. <br>According to the book, carrying out these 29 processes effectively is needed to reach <b>capability level 5 of CMM</b>.",
       "why": "Section (Book 14.3) and Table 14.2: the two dimensions (5+7+8+4+5 = 29 processes; levels 0 to 5)."
      },
      {
       "type": "written",
       "q": "Case study: ABC Technologies, a software company with delivery bases in Baltimore and India, used CMM to improve its processes and to build trust with its clients. It started with extensive CMM training. How did ABC Technologies' Maturity model Framework guide them in the organization?",
       "ans": "The framework gave the company a <b>description of a mature, capable process</b> and a path to reach it:<br>• <b>Find the problems</b>: with CMM's verified methodology, the experts quickly recognized the issues and prepared a <b>roadmap</b> for improvement.<br>• <b>Learn</b>: CMM training, frequent learning sessions and advisory sessions helped to define new processes and develop the existing ones, so that the improvement lasted.<br>• <b>Choose the practices</b>: the integrated model identified the practices to implement, at levels from <b>unrepeatable to established and well managed</b>.<br>• <b>Follow a path</b>: it suggested typical paths to higher levels, with experienced CMM staff as the core team.<br>• <b>Fit the business</b>: processes were modified to suit the company's business model. <br><b>Results</b>: high efficiency in a short time, better <b>evaluation ability</b> of the managers, more <b>visibility</b> in the projects, and many more appreciation emails from clients.",
       "why": "Case study after section (Book 14.3): roadmap, training, practices, path, results."
      }
     ]
    },
    {
     "title": "Tasks inside the chapter",
     "marks": "1 questions",
     "items": [
      {
       "type": "written",
       "q": "Visit the ISO website and try to analyze how these principles (the eight quality management principles) are used in various organizations.",
       "ans": "One example of use for each principle:<br>• <b>1. Customer focus</b>: an online shop measures satisfaction and fixes the most common complaint first.<br>• <b>2. Leadership</b>: a hospital's management sets clear quality goals and provides the resources.<br>• <b>3. Involvement of people</b>: factory workers suggest improvements and are trained.<br>• <b>4. Process approach</b>: a software company treats requirements, coding and testing as processes with inputs, outputs and an owner.<br>• <b>5. System approach to management</b>: an airline manages booking, maintenance and crew as one connected system.<br>• <b>6. Continuous improvement</b>: a bank reviews its service times every month and sets a better target.<br>• <b>7. Factual approach to decision making</b>: a call centre adds staff according to waiting-time data.<br>• <b>8. Mutually beneficial supplier relationships</b>: a car maker shares its plans with its suppliers.<br><b>Result</b>: consistent quality and more customer trust. Each organization applies the principles in its own way.",
       "why": "The eight principles are the book's (Unit 14, 14.2). The examples of organizations are ours; the website itself was not used."
      }
     ]
    }
   ]
  }
 ],
 "quiz": {
  "1": [
   {
    "q": "True or false: Software testing identifies the areas of weakness in an application or product.",
    "o": [
     [
      "True",
      "Correct. This is objective number 4 in the book's list of software testing objectives (Book 1.1)."
     ],
     [
      "False",
      "False would remove one of the six listed objectives; finding weak areas is part of what testing is for."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 1"
   },
   {
    "q": "True or false: Testing is a process of executing a program with the intent of finding errors -- was pointed out by Myers.",
    "o": [
     [
      "True",
      "Correct. The unit's introduction quotes this definition from Myers, the author of \"The Art of Software Testing\" (Book Unit 1, Introduction)."
     ],
     [
      "False",
      "False would give the quote to someone else; Millers' quote is about affirming quality, and Hetzel's is about planning, designing and executing tests."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 1"
   },
   {
    "q": "True or false: Some compromises will be made in the requirements or design of the software to meet the delivery requirements.",
    "o": [
     [
      "True",
      "Correct. It is the effect of an unrealistic development timeframe: under tight schedules, compromises are made in requirements or design to meet delivery (Book 1.2.1)."
     ],
     [
      "False",
      "False ignores reason 3 for the occurrence of bugs, where the book says this almost word for word."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 1"
   },
   {
    "q": "True or false: Sometimes efficient tools such as editors, compilers, and debuggers generate wrong codes which cause errors in the software.",
    "o": [
     [
      "True",
      "True misses the swapped word: an efficient tool is not the one that generates wrong code, a faulty one is."
     ],
     [
      "False",
      "Correct. The book says <b>faulty</b> tools, not efficient ones, generate wrong code that causes errors (Book 1.2.1)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 1"
   },
   {
    "q": "True or false: The analysis phase defines the software and the hardware requirements relevant for the software development process.",
    "o": [
     [
      "True",
      "True mixes up two neighbouring phases: hardware and software requirements come first, in System Engineering, before Analysis."
     ],
     [
      "False",
      "Correct. In the Waterfall model that is the <b>System Engineering</b> phase. Analysis conducts feasibility studies and lists performance and interfacing requirements (Book 1.3.1)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 1"
   },
   {
    "q": "Software testing is an ............ and ............ process to detect a mismatch, a defect or an error.",
    "o": [
     [
      "Sequential, linear",
      "Sequential and linear describe development models such as Waterfall and RAD, not the testing process."
     ],
     [
      "Automated, manual",
      "These are two means of performing tests, not the nature of the process in the definition."
     ],
     [
      "Incremental, iterative",
      "Correct. The introduction says testing is \"an incremental and iterative process to detect a mismatch, a defect or an error\" (Book Unit 1, Introduction)."
     ],
     [
      "Destructive, preventive",
      "These recall two historical periods (destruction oriented and prevention oriented), not the definition."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 1"
   },
   {
    "q": "Many bugs occur due to lack of ............ when a developer tries to modify software developed by another developer.",
    "o": [
     [
      "Communication",
      "Correct. The book gives this exact case under Communication Failure (Book 1.2.1)."
     ],
     [
      "Skilled testing",
      "Lack of skilled testing makes bugs go unnoticed; it is a separate reason in the list."
     ],
     [
      "Time",
      "Lack of time belongs to the Unrealistic Development Timeframe reason, about tight schedules."
     ],
     [
      "Brainstorming",
      "Brainstorming is mentioned under Poor Design Logic, as a need when designing complex software."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 1"
   },
   {
    "q": "The ............ of fixing a bug differs depending on the development stage at which it is detected.",
    "o": [
     [
      "Type",
      "The type (math, logical, resource...) depends on the cause of the bug, not on the stage where it is found."
     ],
     [
      "Definition",
      "The definition of a bug is fixed by five conditions and does not change with the stage."
     ],
     [
      "Reason",
      "The reason (human factor, poor design...) explains why the bug occurred, not how fixing it varies by stage."
     ],
     [
      "Cost",
      "Correct. The later the bug is detected, the more it costs: about 1 rupee at requirements, 10 to 100 at coding and testing, thousands at the customer (Book 1.2.2)."
     ]
    ],
    "a": 3,
    "src": "Book · Unit 1"
   },
   {
    "q": "In Test Driven Development (Agile), the ............ is not written until the test code does not clear the test case requirements test.",
    "o": [
     [
      "Test code",
      "Test code is created first, before the actual code, so it is not the thing that waits."
     ],
     [
      "Functional code",
      "Correct. \"The actual functional code is not written until the test case requirements are met with\" (Book 1.3.5). <i>Note: The sentence is worded awkwardly in the book; section 1.3.5 means that functional code waits until the test case requirements are met.</i>"
     ],
     [
      "Requirements specification",
      "The specification is not one of the five steps of test-driven development and is not code waiting on a test."
     ],
     [
      "Refactored code",
      "Refactoring is the last step, done after the functional code has already been written and cleared the tests."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 1"
   },
   {
    "q": "Demonstration oriented testing was followed during which of the following period?",
    "o": [
     [
      "1957-1978",
      "Correct. In this period the goal was to make sure that the software satisfies its specifications (Book 1.1.1)."
     ],
     [
      "1979-1982",
      "This is the Destruction Oriented period: test cases were designed with the intent of finding errors (Myers)."
     ],
     [
      "1983-1987",
      "This is the Evaluation Oriented period: testing was integrated with analysis, design and implementation."
     ],
     [
      "1988-2000",
      "This is the Prevention Oriented period: the goal became preventing errors."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 1"
   },
   {
    "q": "Which of the following factors causes errors due to incorrect usage of logic or syntax?",
    "o": [
     [
      "Communication failure",
      "This causes bugs through missing or incorrect information between people and phases, not through syntax."
     ],
     [
      "Human",
      "Correct. Human Factor: the developer is human, so incorrect usage of logic or syntax or improper linking of files might occur (Book 1.2.1)."
     ],
     [
      "Lack of skilled testing",
      "This lets existing bugs go unnoticed; it does not write the wrong logic."
     ],
     [
      "Unrealistic timeframe",
      "Tight deadlines lead to compromises in requirements and design and to inadequate testing."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 1"
   },
   {
    "q": "Identify the task that is not performed by a software developer during software testing.",
    "o": [
     [
      "Study and understand the requirements and prepare verification and validation test",
      "This is a listed testing task: understand the requirements and prepare verification and validation test plans (Book 2.2.1)."
     ],
     [
      "Prepare test data",
      "This is a listed testing task: prepare the test data and execute test cases (Book 2.2.1)."
     ],
     [
      "Plan testing",
      "This is a listed testing task: develop test plans, test scenarios and test cases (Book 2.2.1)."
     ],
     [
      "Automate test cases",
      "This is a listed testing task in its own right (Book 2.2.1)."
     ],
     [
      "Fix defects",
      "Correct. Fixing is development work (debugging), not a testing task; the tester finds, reports and tracks defects until they are closed (Book 2.2.1). <i>Note: Follows the book's key. The question says \"software developer\", but the options only make sense for a software tester: the first four are the tester's tasks listed in section 2.2.1.</i>"
     ]
    ],
    "a": 4,
    "src": "Book · Unit 1"
   },
   {
    "q": "What testing is carried out after integrating the units to ensure that specifications are met?",
    "o": [
     [
      "Agile testing",
      "Agile testing tests the product from the customer's perspective at an early stage, as soon as code is available."
     ],
     [
      "Unit testing",
      "Unit testing checks the smallest testable piece before any integration."
     ],
     [
      "System testing",
      "Correct. \"System testing relates to testing the system after integrating the units, to ensure that specifications are met\" (Book Table 2.1)."
     ],
     [
      "Acceptance testing",
      "Acceptance testing is done by the customer to check that the product meets the business requirements."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 1"
   }
  ],
  "2": [
   {
    "q": "True or false: The test strategy views the test event at high level, concentrates on the objectives of the test event, the techniques that can be used and the resources that are required.",
    "o": [
     [
      "True",
      "Correct. This is the book's description of a test strategy, almost word for word (Book 2.1)."
     ],
     [
      "False",
      "False would fit only if it described a test case, which is the smallest unit of testing; the strategy is the high-level view."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 2"
   },
   {
    "q": "True or false: During the process of automation testing, the possibility of recurrence of a bug several times can actually have an impact on the time taken for testing the software.",
    "o": [
     [
      "True",
      "True moves a limitation of manual testing to automation, which actually reduces the time needed for repetitive tests."
     ],
     [
      "False",
      "Correct. The book gives this as limitation number 1 of <b>manual</b> testing, not of automation testing (Book 2.1.3)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 2"
   },
   {
    "q": "True or false: In white box testing, as the tester has the knowledge of internal coding, it is very easy to develop test cases to test the software effectively.",
    "o": [
     [
      "True",
      "Correct. This is advantage number 1 of white box testing (Book 3.1.2)."
     ],
     [
      "False",
      "False would describe black box testing, where the tester does not know the internal code and relies on the specifications."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 2"
   },
   {
    "q": "True or false: While performing a software test, the tester should first begin the test with test to fail and check whether the software works fine without any bugs.",
    "o": [
     [
      "True",
      "True reverses the order: there is no point pushing the software to extremes before its normal functions work."
     ],
     [
      "False",
      "Correct. The tester begins with <b>test-to-pass</b>; only after the software clears it comes test-to-fail (Book 3.2.1)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 2"
   },
   {
    "q": "True or false: The tester enters erratic or irrelevant data and checks the response of the software while performing mutation testing.",
    "o": [
     [
      "True",
      "True confuses changing the input with changing the code; mutation changes the code, not the data."
     ],
     [
      "False",
      "Correct. That is <b>bad data</b> testing. Mutation testing makes minor modifications in the program's source code (Book 3.2.3, 3.2.5)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 2"
   },
   {
    "q": "During functional testing, the tester checks only the ............ of the software and will not check the actual code.",
    "o": [
     [
      "Source code",
      "Checking the source code is structural (white box) testing, which the sentence itself excludes."
     ],
     [
      "Behavior",
      "Correct. In functional testing \"the tester checks only the behavior of the software and will not check the actual code\" (Book 2.1.1)."
     ],
     [
      "Syntax",
      "Syntax is checked by static testing of the code, for example with a syntax check."
     ],
     [
      "Structure",
      "The structure of the code is the target of structural testing, the opposite type."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 2"
   },
   {
    "q": "Static testing is performed to check the bugs in the software using the ............ of the respective software.",
    "o": [
     [
      "Executable form",
      "Using the executable form is dynamic testing, where the program is run."
     ],
     [
      "Expected output",
      "Comparing with expected output needs running the program, so it belongs to dynamic testing."
     ],
     [
      "Testing tool",
      "A testing tool runs tests in automated testing; static testing may use tools, but what it examines is the code."
     ],
     [
      "Source code",
      "Correct. In static testing the developer checks the code, line by line, without executing the program (Book 2.1.2)."
     ]
    ],
    "a": 3,
    "src": "Book · Unit 2"
   },
   {
    "q": "............ testing is also called as glass box testing.",
    "o": [
     [
      "White box",
      "Correct. \"White box testing is also called as glass box testing\"; another name is structural testing (Book 3.1.2)."
     ],
     [
      "Black box",
      "Black box testing is also called functional or behavioral testing; the inside is hidden."
     ],
     [
      "Manual",
      "Manual testing means people run the tests without tools; it says nothing about seeing the code."
     ],
     [
      "Dynamic",
      "Dynamic testing means running the program; it can be black box or white box."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 2"
   },
   {
    "q": "Developing efficient ............ is very essential during testing.",
    "o": [
     [
      "Source codes",
      "Writing the source code is the developer's work, not part of testing."
     ],
     [
      "Axioms",
      "Axioms are self-evident facts about testing; they are accepted, not developed."
     ],
     [
      "Test cases",
      "Correct. The book says developing efficient test cases is very essential, because finding the bugs depends on them (Book 3.1.1)."
     ],
     [
      "Testing tools",
      "Tools are normally purchased from a vendor, and they still need test cases to run."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 2"
   },
   {
    "q": "Identify the testing technique that is used to test how the actual code works.",
    "o": [
     [
      "Structural testing",
      "Correct. Test cases developed to check the actual structure of the program code are structural (white box) testing (Book 2.1.1)."
     ],
     [
      "Functional testing",
      "Functional testing checks only the behavior: outputs for given inputs, without looking at the code."
     ],
     [
      "Static testing",
      "Static testing analyses the program without executing it, so it does not test how the code works when it runs."
     ],
     [
      "Black box testing",
      "Black box testing is another name for functional testing; the code is hidden from the tester."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 2"
   },
   {
    "q": "What testing is performed to check the response of the system for predefined inputs?",
    "o": [
     [
      "Static testing",
      "Static testing mainly checks the correctness and logic of the code without running it, so there is no response to observe."
     ],
     [
      "Dynamic structural testing",
      "This runs the program but aims at the internal code paths, not simply at the system's response."
     ],
     [
      "Dynamic testing",
      "Correct. \"Dynamic testing is performed to check the response of the system for predefined inputs\" (Book 2.1.2)."
     ],
     [
      "Structural testing",
      "Structural testing checks the actual structure of the code, not the response."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 2"
   },
   {
    "q": "Which of the following would be an optional skill of a tester?",
    "o": [
     [
      "Be explorative",
      "This is a listed quality: be explorative in approach to venture unknown situations (Book 2.2.2)."
     ],
     [
      "Be sharp",
      "This is a listed quality: be sharp enough to observe the small changes (Book 2.2.2)."
     ],
     [
      "Be tactful and diplomatic",
      "This is a listed quality, needed when telling developers where the software lacks (Book 2.2.2)."
     ],
     [
      "Be knowledgeable in programming language",
      "Correct. It is not in the book's list of ten qualities, so it is optional for a tester in general (Book 2.2.2). <i>Note: Follows the book's key. It is optional for testers in general, but section 3.1.2 says a white box tester must know the language and logic of the software.</i>"
     ]
    ],
    "a": 3,
    "src": "Book · Unit 2"
   },
   {
    "q": "True or false: The testing strategies and techniques are developed to address a particular type of need or to test certain required parameters of software.",
    "o": [
     [
      "True",
      "Correct. Each technique targets a specific area: for example, black box testing checks features and behavior, and white box testing checks the strength and stability of the code (Book Unit 3, Introduction)."
     ],
     [
      "False",
      "False would mean that one technique serves every need, but the book says organizations must choose the right one for what they want to test."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 3"
   },
   {
    "q": "True or false: Static Black box testing consists of viewing the specification at the high and low level.",
    "o": [
     [
      "True",
      "Correct. The book describes two static black box techniques: the High Level and the Low Level Specification Test Technique (Book 3.2)."
     ],
     [
      "False",
      "False ignores that the specification is first reviewed from a high level and then checked in detail at the low level."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 3"
   },
   {
    "q": "True or false: The testing team must strike a balance depending on the project requirement to adopt both black and white box testing to test the software.",
    "o": [
     [
      "True",
      "Correct. Both types have pros and cons, and experts believe that carrying them out together yields better results (Book 3.1.2)."
     ],
     [
      "False",
      "False would mean using one type only, and then either the internal code or the user's view stays untested."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 3"
   },
   {
    "q": "Static black box testing is performed to check the specification using ............ and ............ techniques.",
    "o": [
     [
      "Test to pass, test to fail",
      "These are dynamic black box techniques: they run the software with data."
     ],
     [
      "High level, low level",
      "Correct. The specification is tested with the High Level and the Low Level Specification Test Technique (Book 3.2)."
     ],
     [
      "Random, mutation",
      "Random testing gives random inputs to the running software and mutation testing changes its code; neither reads the specification."
     ],
     [
      "Data, state",
      "Data testing and state testing are dynamic techniques that need the software to run."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 3"
   },
   {
    "q": "............ testing is used for high level black box testing.",
    "o": [
     [
      "Glass box",
      "Glass box is another name for white box testing, the opposite of black box."
     ],
     [
      "Mutation",
      "Mutation testing modifies the source code, so it is not a high level black box technique."
     ],
     [
      "State based",
      "Correct. \"State based testing is used for high level black box testing of programming languages like object oriented programming\" (Book 3.2.4)."
     ],
     [
      "Low level specification",
      "This is a static technique that checks details of the specification, such as completeness and accuracy."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 3"
   },
   {
    "q": "The main objective of ............ is to identify the test cases that perform same kind of testing and similar output.",
    "o": [
     [
      "State testing",
      "State testing checks the states and transitions of the running software."
     ],
     [
      "Partitioning",
      "Correct. Equivalence partitioning groups such test cases in one class, so one test case from each class is enough (Book 3.2.2)."
     ],
     [
      "Random testing",
      "Random testing gives random inputs and compares actual with expected output; it does not group test cases."
     ],
     [
      "Mutation testing",
      "The main objective of mutation testing is to check the behavior of the code after a modification."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 3"
   },
   {
    "q": "Which of the following testing will help to expose any ambiguities or inconsistencies in the specifications and are carried out from a user's perspective?",
    "o": [
     [
      "White box testing",
      "White box testing is carried out at the source code level, from the programmer's side."
     ],
     [
      "Automation testing",
      "Automation describes running tests with a tool; it is not tied to a user's perspective or to the specifications."
     ],
     [
      "Manual testing",
      "Manual testing means people perform the tests; the tester may act as an end user, but the book does not give it this advantage about specifications."
     ],
     [
      "Black box testing",
      "Correct. This is advantage number 4 of black box testing (Book 3.1.1)."
     ]
    ],
    "a": 3,
    "src": "Book · Unit 3"
   },
   {
    "q": "Which dynamic testing technique's main focus is to push the software to its limit and check the bugs that occur when the software is operated under extreme conditions?",
    "o": [
     [
      "Test to pass",
      "Test to pass checks normal operation; it does not push the software to its limit or try to break it."
     ],
     [
      "Test to fail",
      "Correct. Test-to-fail provides extreme and erroneous values to see how the software can be broken (Book 3.2.1)."
     ],
     [
      "Data testing",
      "Data testing tests the input, output and intermediate data; its boundary part touches limits, but pushing the software to break is the definition of test to fail."
     ],
     [
      "State testing",
      "State testing checks the modes of the software and the transitions between them."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 3"
   },
   {
    "q": "Which testing is also called as Adhoc testing?",
    "o": [
     [
      "Equivalence Partitioning",
      "Its other name is equivalence classing."
     ],
     [
      "Data testing",
      "Data testing covers boundary, sub-boundary, null and bad data; the book gives it no such name."
     ],
     [
      "Random testing",
      "Correct. The book says random testing \"is also called as Gorilla testing or Adhoc testing\" (Book 3.2.5). <i>Note: The key and section 3.2.5 agree. Note that Unit 9 (9.2) describes gorilla testing as one of two methods of random testing, not as another name for it.</i>"
     ],
     [
      "Test to pass",
      "Test to pass uses planned normal inputs, the opposite of unplanned testing."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 3"
   }
  ],
  "3": [
   {
    "q": "True or false: White box testing is also known as clear box testing or glass box testing.",
    "o": [
     [
      "True",
      "Correct. The book lists glass box, structural, open box and clear box testing as other names, because the tester examines the internal workings (Book 4 Introduction)."
     ],
     [
      "False",
      "False would be right only if the names hid the internals; clear, glass and open all say the code is visible."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   },
   {
    "q": "True or false: Static white box testing does not require skilled testers to perform testing.",
    "o": [
     [
      "True",
      "True contradicts the book: without programming knowledge the tester cannot tell a path that works from one that does not."
     ],
     [
      "False",
      "Correct. The tester needs knowledge of software coding and of the internal logic, so skill is required (Book 4.1)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 4"
   },
   {
    "q": "True or false: White box testing is an inexpensive method of testing.",
    "o": [
     [
      "True",
      "Correct. The book calls static white box testing a cost-effective method, and says the idea that it is expensive is a misconception (Book 4.1.1). <i>Note: Debatable: the text only says this about static white box testing, and it calls it cost-effective, not cheap. The book's key is True, so answer True.</i>"
     ],
     [
      "False",
      "False repeats the misconception the book rejects: that white box testing is time consuming, expensive and not productive."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   },
   {
    "q": "True or false: A formal review is considered to be the first net that captures the bugs.",
    "o": [
     [
      "True",
      "Correct. Formal reviews are “the first nets that capture bugs”, since prospective defect areas are discussed in these meetings (Book 4.1.2)."
     ],
     [
      "False",
      "False is wrong because the review happens before the code is run, so no later test gets to the bugs first."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   },
   {
    "q": "True or false: The problems discovered in the review process are generally found during the preparation process and not during review.",
    "o": [
     [
      "True",
      "Correct. Under “Prepare”, the book says the problems are generally found during preparation and not actually during the review (Book 4.1.2)."
     ],
     [
      "False",
      "False would mean the meeting itself finds most problems, but the meeting mainly discusses what each participant already found."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   },
   {
    "q": "True or false: The participants in a walkthrough are more than the participants in the peer review.",
    "o": [
     [
      "True",
      "Correct. A walkthrough is presented to a group of five or six, more than in a peer review, so following rules becomes even more important (Book 4.1.2)."
     ],
     [
      "False",
      "False reverses the comparison: the peer review is the small informal one, between the programmer and a few colleagues."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   },
   {
    "q": "True or false: Re-inspections are conducted based on the criticality of a software bug.",
    "o": [
     [
      "True",
      "Correct. After the rework is verified, re-inspections depend on how critical the bug that was found is (Book 4.1.2, Inspections)."
     ],
     [
      "False",
      "False would mean re-inspection ignores the bug's severity, but the book makes criticality the basis for it."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   },
   {
    "q": "True or false: Standards are structured and must be adhered to.",
    "o": [
     [
      "True",
      "Correct. Standards are rules which must be adhered to; guidelines are only recommended (Book 4.1.3)."
     ],
     [
      "False",
      "False describes guidelines, which are best practices that are preferred but not mandatory."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   },
   {
    "q": "A software tester is required to think from the ............ point of view while performing testing.",
    "o": [
     [
      "Programmer's",
      "The programmer's role is to write the code and debug the lines reported; thinking like the author hides his own mistakes."
     ],
     [
      "Hacker's",
      "Correct. The case study shows why: abuse test cases think like an attacker and found that a hacker could reach the administrative accounts (Book 4.2, case study). <i>Note: The book's key is Hacker's. The unit never writes this sentence; the closest support is the security case study. For inspections the book says user's and tester's perspective, so do not mix the two.</i>"
     ],
     [
      "Presenter's",
      "The presenter is the one who reads the code line by line in a walkthrough; that is a review role, not a way to attack the software."
     ],
     [
      "Recorder's",
      "The recorder is an inspection role that keeps track of the review and its rules, not a testing point of view."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 4"
   },
   {
    "q": "White box testing is performed to ensure that the system adapts to malicious attacks and ............",
    "o": [
     [
      "Coding guidelines",
      "Guidelines are recommendations for writing code; a system does not have to survive them."
     ],
     [
      "Formal reviews",
      "Formal reviews are meetings that inspect design and code, not something that happens to a running system."
     ],
     [
      "Stubs and drivers",
      "Stubs and drivers are temporary code that stands in for missing modules during integration testing."
     ],
     [
      "Regular software failures",
      "Correct. The system must cope with deliberate attacks and with ordinary failures (Book 4.5, answer key). <i>Note: The answer comes from the book's key; the sentence itself is not in the unit's text (the text only says white box testing validates security concerns).</i>"
     ]
    ],
    "a": 3,
    "src": "Book · Unit 4"
   },
   {
    "q": "The three phases of static white box testing are ............, ............ and ............",
    "o": [
     [
      "Formal reviews, coding standards and guidelines, code review",
      "Correct. They are sections 4.1.2, 4.1.3 and 4.1.4 under static white box testing (Book 4.1)."
     ],
     [
      "Statement coverage, path coverage, condition coverage",
      "These are the three types of code coverage, which is dynamic white box testing (Book 4.2.4)."
     ],
     [
      "Bottom up, top down, umbrella approach",
      "These are the three integration testing strategies, which are dynamic (Book 4.2.2)."
     ],
     [
      "Reliability, readability or maintainability, portability",
      "These are the three reasons for adhering to standards and guidelines, not phases of testing (Book 4.1.3)."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   },
   {
    "q": "Walkthrough is the ............ step of formal review.",
    "o": [
     [
      "First",
      "The first step is the peer review, the informal “buddy” review."
     ],
     [
      "Third",
      "The third step is the inspection, which has the most structured format."
     ],
     [
      "Second",
      "Correct. “Walkthroughs are the second step of the formal reviews” (Book 4.1.2)."
     ],
     [
      "Last",
      "The last one is the inspection, after peer reviews and walkthroughs."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 4"
   },
   {
    "q": "The inspectors are provided the task of reviewing the code from the ............ and ............ perspective.",
    "o": [
     [
      "Programmer's, designer's",
      "In an inspection the presenter is not even the original programmer; the author's view is what it tries to avoid."
     ],
     [
      "User's, tester's",
      "Correct. Looking from both sides brings out different bugs in the product (Book 4.1.2, Inspections)."
     ],
     [
      "Moderator's, recorder's",
      "These are roles some inspectors are given to keep the review running by the rules, not perspectives for reading the code."
     ],
     [
      "Hacker's, customer's",
      "The hacker's view belongs to security testing (abuse test cases); the book does not give it to inspectors."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 4"
   },
   {
    "q": "Guidelines are ............ to be followed which are not really mandatory.",
    "o": [
     [
      "Rules",
      "Rules that must be adhered to are standards, not guidelines."
     ],
     [
      "Test cases",
      "Test cases are inputs with expected results used to run the software; they are not advice on how to write code."
     ],
     [
      "Errors",
      "Errors are what the code review checklist looks for, such as data reference or computation errors."
     ],
     [
      "Instructions",
      "Correct. Guidelines are “instructions which enable a person to follow a set of standards” (Book 4.1.3). <i>Note: The book's key is Instructions. Section 4.1.3 also calls guidelines best practices and recommendations, so either of those words means the same thing.</i>"
     ]
    ],
    "a": 3,
    "src": "Book · Unit 4"
   },
   {
    "q": "The alternative name for white box testing is",
    "o": [
     [
      "Structural analysis",
      "This is the book's other name for static white box testing only, not for white box testing as a whole (Book 4.1.1)."
     ],
     [
      "Gray box testing",
      "Gray box testing mixes black box and white box: the tester sees the code only partly (not in the unit; general knowledge)."
     ],
     [
      "Glass box testing",
      "Correct. Glass box, structural, open box and clear box testing are the other names the book gives (Book 4 Introduction). <i>Note: The book's key says Open box testing, which is not among the options. The introduction gives both open box and glass box as names, so Glass box testing is the answer.</i>"
     ],
     [
      "Functional testing",
      "Functional testing is the usual other name for black box testing, which ignores the code."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 4"
   },
   {
    "q": "Which of the following refer to data declaration errors?",
    "o": [
     [
      "Improper declaration of variables and constants",
      "Correct. “Data declaration errors occur due to improper declaration of variables and constants” (Book 4.1.4). <i>Note: Options (i) and (ii) look alike. Declaring it badly is a declaration error; using it while it is badly declared or not initialized is a reference error.</i>"
     ],
     [
      "Improper declaration and initialization while referring and using variables",
      "This describes data reference errors: using or referring to variables that were not properly declared or initialized."
     ],
     [
      "Improper calculations",
      "Erroneous calculations are computation errors."
     ],
     [
      "Improper behavior of loops and control structure",
      "This is the definition of control flow errors."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   },
   {
    "q": "In which of the following testing types, the size of the collection is tested?",
    "o": [
     [
      "Data coverage testing",
      "Correct. Data coverage follows the values held in variables, constants, arrays and data structures, so the size of a collection belongs to it (Book 4.2.3). <i>Note: The unit never uses the words size of the collection; data coverage is the closest match and is the book's key.</i>"
     ],
     [
      "Code coverage testing",
      "Code coverage checks which statements, paths and conditions were executed, not how much data is stored."
     ],
     [
      "Error forcing testing",
      "Error forcing makes a variable hold a chosen value, such as zero, to see how the software handles it."
     ],
     [
      "Inspections",
      "Inspections are a static review of the code by inspectors; nothing is run or measured."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 4"
   }
  ],
  "5": [
   {
    "q": "True or false: Intranet facilitates users to search worldwide for information on any Web site.",
    "o": [
     [
      "True",
      "True is wrong because an intranet is private to one organization, so it cannot give worldwide search."
     ],
     [
      "False",
      "Correct. The statement is false: it is the <b>Internet</b> that lets users across the world search any Web site on any computer (Book 8.1)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 8"
   },
   {
    "q": "True or false: Home pages include a header at the top which represents the type of the site.",
    "o": [
     [
      "True",
      "True is wrong because of the word 'type': the header shows whose site it is, as text or with a design and images."
     ],
     [
      "False",
      "Correct. The statement is false: the header on top of the home page represents the <b>source name</b> of the site, not its type (Book 8.1, Home Page)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 8"
   },
   {
    "q": "True or false: White box testing is a testing strategy which requires a tester to know the internal design or code.",
    "o": [
     [
      "True",
      "Correct. White box testing requires knowledge of the internal working and the code of the system being tested (Book 8.3)."
     ],
     [
      "False",
      "False would describe black box testing, where no knowledge of the internal logic, design or code is needed."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 8"
   },
   {
    "q": "True or false: Dynamic content is nothing but graphics and text that varies depending on some conditions.",
    "o": [
     [
      "True",
      "Correct. Dynamic content is graphics and text that change with conditions such as the time of day or the user's preferences (Book 8.3)."
     ],
     [
      "False",
      "False would mean the content is fixed for everyone, which is static content."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 8"
   },
   {
    "q": "True or false: While testing the Web compatibility, one needs to decide the main browser and OS for testing depending on the testing tools.",
    "o": [
     [
      "True",
      "True is wrong because the tools do not decide it: you first identify the major customer group, then pick what they use."
     ],
     [
      "False",
      "Correct. The statement is false: the main browsers and operating systems are chosen according to the <b>user group</b> of the Web site (Book 8.4)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 8"
   },
   {
    "q": "For efficiency, most dynamic content programming is placed on the .............",
    "o": [
     [
      "User's browser",
      "Code in the browser is client-side programming, such as JavaScript embedded in the HTML."
     ],
     [
      "Site map",
      "The site map only lists the pages and links of the site."
     ],
     [
      "Web site's server",
      "Correct. This is server side programming, and the tester needs access to the Web server to view the code (Book 8.3, Dynamic Content)."
     ],
     [
      "Cookie file",
      "A cookie file holds a small piece of text such as login information; it does not hold programs."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 8"
   },
   {
    "q": "Try resizing the ............ window to test if there is any incorrect wrapping around the graphic.",
    "o": [
     [
      "Browser's",
      "Correct. Resizing the browser's window shows whether text still wraps correctly around the graphics (Book 8.2.3)."
     ],
     [
      "Server's",
      "Wrapping happens where the page is displayed, not on the server."
     ],
     [
      "Database's",
      "The database supplies the content; it does not display the page layout."
     ],
     [
      "Firewall's",
      "A firewall protects the network from intruders and displays no page."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 8"
   },
   {
    "q": "Load on a server can be determined through the .............",
    "o": [
     [
      "Number of graphics on the page",
      "Many graphics raise the download time of a page, but they do not measure the load on the server."
     ],
     [
      "Number of links on the site map",
      "The links on the map are checked for existence and correctness, not load."
     ],
     [
      "Number of browser versions",
      "Browser versions matter in compatibility testing."
     ],
     [
      "Number of hits per unit time",
      "Correct. The load on a server is determined by the number of hits per unit time (Book 8.1, Concurrent Users)."
     ]
    ],
    "a": 3,
    "src": "Book · Unit 8"
   },
   {
    "q": "The testing that can be performed in inter-operability conditions is .............",
    "o": [
     [
      "Black box testing",
      "Black box testing checks the site from outside without any knowledge of its design."
     ],
     [
      "Gray box testing",
      "Correct. Gray box testing can be performed in complex design environments and under inter-operability conditions (Book 8.3)."
     ],
     [
      "White box testing",
      "White box testing works on the internal code; the book gives the inter-operability case to gray box."
     ],
     [
      "Text testing",
      "Text testing checks audience level, terminology, accuracy and spelling."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 8"
   },
   {
    "q": "If you use ............ for storing statistical data, verify that totals are being accounted properly.",
    "o": [
     [
      "Applets",
      "An applet is a small program embedded in another application."
     ],
     [
      "Hyperlinks",
      "Hyperlinks take the user to another page; they store nothing."
     ],
     [
      "Firewalls",
      "A firewall controls access to the network; it does not store site statistics."
     ],
     [
      "Cookies",
      "Correct. When cookies store statistical data, check that the totals are counted properly and that the cookies are encrypted (Book 8.1, Cookies)."
     ]
    ],
    "a": 3,
    "src": "Book · Unit 8"
   },
   {
    "q": "Which of these is NOT one of the applications that run in Web pages?",
    "o": [
     [
      "Applets",
      "Applets do run in Web pages: a small program embedded in another application."
     ],
     [
      "Java scripts",
      "Java scripts do run in Web pages and make them interactive."
     ],
     [
      "Plug-ins",
      "Plug-ins do run in Web pages as helper applications."
     ],
     [
      "CGI scripts",
      "Correct. CGI scripts are not in the book's list of applications that run in Web pages (Book 8.1); they run on the Web server (not in the unit; general knowledge). <i>Note: The book's question is 'Identify the applications that run in Web pages' and its key has three right choices: Applets, Java scripts, Plug-ins. Rewritten as NOT to have one answer.</i>"
     ]
    ],
    "a": 3,
    "src": "Book · Unit 8"
   },
   {
    "q": "Identify the applications that run on the server side.",
    "o": [
     [
      "Database interfaces",
      "These do run on the server side, but they are not the only ones in the list."
     ],
     [
      "Java scripts",
      "The book lists JavaScript on the server side too, but not alone."
     ],
     [
      "Dynamic page generators",
      "These are in the book's server side list as well, next to the other three."
     ],
     [
      "Logging applications",
      "These do run on the server side, but the other three do too."
     ],
     [
      "All of the above",
      "Correct. The book lists JavaScript, database interfaces, logging applications and dynamic page generators as running on the server side (Book 8.1). <i>Note: The book's key says Database interfaces, Java scripts, Logging applications, but section 8.1 also lists dynamic page generators on the server side. All four choices are right by the text, so 'All of the above' was added. If the exam asks which one is NOT, the book's key points to Dynamic page generators.</i>"
     ]
    ],
    "a": 4,
    "src": "Book · Unit 8"
   },
   {
    "q": "While testing for software compatibility configurations, one must test for:",
    "o": [
     [
      "Input/output (I/O) devices extension",
      "Correct. It is in the software compatibility list, with operating system versions, network software, concurrent applications, online services and firewalls (Book 8.4). <i>Note: The book's key says Input/output (I/O) devices, Extension, RAM, but section 8.4 puts RAM in the hardware list. The text also has 'Input/output (I/O) devices extension' as one item, so the book's choices (i) and (ii) are joined here. If the exam uses the book's key, the odd one out is Connections types.</i>"
     ],
     [
      "Connections types",
      "The connection method belongs to the hardware list, as 'Methodology in Connection'."
     ],
     [
      "RAM",
      "RAM is in the hardware configuration list, with CPU types and graphics cards."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 8"
   },
   {
    "q": "In a Web site, content can take all of these forms EXCEPT:",
    "o": [
     [
      "Internet resources",
      "Correct. Internet resources are not in the book's list of content forms, which are text, graphics, sounds, movie clips, fields and advertisements (Book 8.1, Content). <i>Note: The book's question is 'In a Web site, content can take the form of' and its key has three right choices: Graphic images, Sounds, Downloadable movie clips. Rewritten as EXCEPT to have one answer.</i>"
     ],
     [
      "Graphic images",
      "Graphics are the second item in the list of content forms."
     ],
     [
      "Sounds",
      "Sounds are the third item in the list of content forms."
     ],
     [
      "Downloadable movie clips",
      "Movie clips that can be downloaded are the fourth item in the list."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 8"
   },
   {
    "q": "Name the testing strategy that is used to test that a Web site functions properly across different hardware and software environments.",
    "o": [
     [
      "White box testing",
      "White box testing checks the internal code, such as dynamic content and database-driven pages."
     ],
     [
      "Black box testing",
      "Black box testing checks text, hyperlinks, graphics and forms without knowing the design."
     ],
     [
      "Gray box testing",
      "Gray box testing isolates defects caused by bad design or bad implementation."
     ],
     [
      "Compatibility testing",
      "Correct. Configuration and compatibility testing checks the site on combinations of software and hardware (Book 8.4)."
     ]
    ],
    "a": 3,
    "src": "Book · Unit 8"
   }
  ],
  "6": [
   {
    "q": "True or false: Software quality is a mixture of factors that remains constant across various software applications.",
    "o": [
     [
      "True",
      "True contradicts the text: for example, integrity (access control) matters far more in a banking system than in a simple game."
     ],
     [
      "False",
      "Correct. Software quality is a mixture of factors that varies with the different software applications (Book 12.1). <i>Note: The book's key says True, but section 12.1 says software quality is \"a mixture of factors that varies with the different software applications\", and Review Question 2 of the same unit repeats \"varies\". The answer by the text is False.</i>"
     ]
    ],
    "a": 1,
    "src": "Book · Unit 12"
   },
   {
    "q": "True or false: Most of the principles and theories of quality management that are applied to software development and maintenance activities cannot be applied to IT related activities.",
    "o": [
     [
      "True",
      "True turns the sentence around: the book's point is that quality management is useful for any industry, IT included."
     ],
     [
      "False",
      "Correct. They can also be applied to all other Information Technology activities (Book 12.3)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 12"
   },
   {
    "q": "True or false: A test group frames quality assurance policies and objectives in an organization.",
    "o": [
     [
      "True",
      "True gives the job to the wrong group: the test group finds bugs and makes sure they are fixed."
     ],
     [
      "False",
      "Correct. The company's management team frames the quality assurance policies and objectives (Book Unit 12, Introduction)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 12"
   },
   {
    "q": "............ is an orderly procedure of inspecting a particular product or a service that is being developed in meeting the required quality standards of the organization.",
    "o": [
     [
      "Quality assurance",
      "Correct. This is the book's definition of quality assurance (Book Unit 12, Introduction)."
     ],
     [
      "Configuration management",
      "Configuration management records and reports on configuration items and their relationships in IT service support."
     ],
     [
      "Software testing",
      "Testing operates the system under specified conditions to find bugs; it is only one part of quality assurance."
     ],
     [
      "Release management",
      "Release management implements changes to IT services (planning, designing, building and testing the change)."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 12"
   },
   {
    "q": "Periodical auditing and reporting systems are the basic tools of .............",
    "o": [
     [
      "service continuity management",
      "Service continuity keeps IT services stable during a major business interruption."
     ],
     [
      "usability",
      "Usability is a quality factor: the effort to learn and operate the program."
     ],
     [
      "quality control",
      "Correct. Periodical auditing and reporting systems are the basic tools of quality control; the audit report informs the management (Book 12.1)."
     ],
     [
      "capacity management",
      "Capacity management supplies the present and future performance needs of the IT infrastructure."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 12"
   },
   {
    "q": "............ serves as a main point of contact for customers and supports the management process in providing the resolution.",
    "o": [
     [
      "Problem management",
      "Problem management reduces the effect of incidents and problems caused by errors in the infrastructure."
     ],
     [
      "Change management",
      "Change management organizes and controls changes to the IT services."
     ],
     [
      "Financial management",
      "Financial management provides budgeting, accounting and charging for IT services."
     ],
     [
      "Service desk function",
      "Correct. The service desk is the main point of contact for customers in IT service support (Book 12.3)."
     ]
    ],
    "a": 3,
    "src": "Book · Unit 12"
   },
   {
    "q": "Which of the quality factors identifies how far a software program executes its intended function?",
    "o": [
     [
      "Testability",
      "Correct. Testability relates to how far a software program can execute the intended function (Book 12.1). <i>Note: This follows the book's wording. Elsewhere, performing the intended function is called correctness or reliability, and testability means how easy the program is to test. The site's Lecture 6 table has 8 factors and leaves Testability out.</i>"
     ],
     [
      "Portability",
      "Portability is the effort to transfer a program from one environment to another."
     ],
     [
      "Reusability",
      "Reusability is the extent to which a program can be reused in other applications."
     ],
     [
      "Flexibility",
      "Flexibility is the effort required to alter a program."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 12"
   },
   {
    "q": "Which among the following guarantees that the principles, methods and procedures that are in place are suitable for the project and can be implemented properly?",
    "o": [
     [
      "Software quality control",
      "Quality control compares the finished product with the standards and rectifies non-conformances."
     ],
     [
      "Software quality assurance",
      "Correct. SQA guarantees that the principles, methods and procedures are in place, suitable and properly implemented (Book 12.2.1)."
     ],
     [
      "Software testing",
      "Testing is detection-oriented: it finds bugs and follows them until they are fixed."
     ],
     [
      "Software metrics",
      "Metrics only supply measurements that help to evaluate the process and the product."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 12"
   },
   {
    "q": "Which of the following ensures that the performance aspects of the infrastructure are supplied on time to meet up business requirements at an agreed upon cost?",
    "o": [
     [
      "Problem management",
      "Problem management reduces the unfavorable impact of incidents and problems."
     ],
     [
      "Capacity management",
      "Correct. Capacity management ensures that future and current capacity and performance are supplied on time at an agreed cost (Book 12.3)."
     ],
     [
      "Change management",
      "Change management controls changes to IT services to reduce their adverse impact."
     ],
     [
      "Configuration management",
      "Configuration management recognizes, records and reports on configuration items."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 12"
   },
   {
    "q": "Identify which of the following tasks is not performed under Software Quality Assurance.",
    "o": [
     [
      "Developing a standard process for software development to ensure that there is no deviation from set standards.",
      "This is the first of the major quality assurance tasks in the book."
     ],
     [
      "Setting guidelines for every step of the process such as templates, design methodologies and coding standards.",
      "This is the second quality assurance task: guidelines for every step."
     ],
     [
      "Creating checklists for every step of the process to verify the results of each step against the subsequent guidelines.",
      "This is the third quality assurance task: checklists for every step."
     ],
     [
      "Recognizing the most appropriate implementation approach for a given test.",
      "Correct. This is a software testing task, the first in the testing list, so it is not an SQA task (Book 12.2.1)."
     ]
    ],
    "a": 3,
    "src": "Book · Unit 12"
   },
   {
    "q": "True or false: Process compliance measures the developer's obedience with the development procedures approved at the beginning of the project.",
    "o": [
     [
      "True",
      "Correct. This is the definition of the process compliance indicator (Book 13.2)."
     ],
     [
      "False",
      "False would fit another indicator, for example progress, which measures the amount of work done in each phase."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 13"
   },
   {
    "q": "True or false: Metrics actually check whether the quality standards set by an organization for a particular project are achieved in a systematic way or not.",
    "o": [
     [
      "True",
      "Correct. Metrics show the health of the process and the project and check whether the quality standards are achieved systematically (Book 13.2)."
     ],
     [
      "False",
      "False would leave the organization with opinions only; metrics exist to reduce that subjectivity."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 13"
   },
   {
    "q": "True or false: Quality measures should be fixed and rigid.",
    "o": [
     [
      "True",
      "True contradicts the book: one size does not fit all projects, so rigid measures would not suit every project."
     ],
     [
      "False",
      "Correct. Quality measures should be flexible, clearly defined, easy to calculate and straightforward to interpret (Book 13.2)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 13"
   },
   {
    "q": "............ serve as a base for taking decisions related to software testing.",
    "o": [
     [
      "Organizational structures",
      "They arrange authority and communication; they do not supply measurements for decisions."
     ],
     [
      "Corporate standards",
      "Standards say what level is required; the measurements that decisions are based on come from metrics."
     ],
     [
      "Metrics",
      "Correct. The metrics obtained from the software serve as a base for software testing and design decisions (Book 13.2)."
     ],
     [
      "Development managers",
      "The development manager leads the programmers; the basis for the decision is the metrics."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 13"
   },
   {
    "q": "Which of the software quality indicators identifies the developer's obedience with the development procedures approved during the start of the project?",
    "o": [
     [
      "Process compliance",
      "Correct. Process compliance measures the developer's obedience with the procedures approved at the start of the project (Book 13.2)."
     ],
     [
      "Defect density",
      "Defect density points to the defect-prone parts of the system."
     ],
     [
      "Complexity",
      "Complexity measures how complex the code of a program is."
     ],
     [
      "Defect detection density",
      "No indicator has this name; it mixes defect density with defect detection efficiency."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 13"
   },
   {
    "q": "Which of the following measures the total number of defects detected and resolved over a period of time?",
    "o": [
     [
      "Defect density",
      "Defect density identifies the defect-prone parts of the system; it has no time period."
     ],
     [
      "Defect age profile",
      "Defect age profile counts the defects that have NOT been resolved over a period of time, the opposite of the question."
     ],
     [
      "Defect detection efficiency",
      "Defect detection efficiency counts how many defects were detected in a particular phase, not how many were resolved."
     ],
     [
      "Defect removal rate",
      "Correct. Defect removal rate measures the total number of defects detected and resolved over a period of time (Book 13.2). <i>Note: The book's key says \"Defect age profile\", but section 13.2 says the defect removal rate measures defects \"detected and resolved over a period of time\", and the defect age profile measures those that \"have not been resolved\". The site's Lecture 6 notes agree with the text.</i>"
     ]
    ],
    "a": 3,
    "src": "Book · Unit 13"
   }
  ],
  "7": [
   {
    "q": "True or false: A quality management system is a realistic and sensible method which promotes a methodical approach.",
    "o": [
     [
      "True",
      "Correct. The unit describes it as a realistic and sensible method that promotes a methodical approach to product development (Book Unit 14, Introduction)."
     ],
     [
      "False",
      "False is wrong because the system exists to make work organized and to support persistent improvement."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 14"
   },
   {
    "q": "True or false: Software engineering standards define how hardware devices function.",
    "o": [
     [
      "True",
      "True names the wrong subject: these standards are about software and its processes, not about devices."
     ],
     [
      "False",
      "Correct. They give rules for the development, testing and maintenance of software (Book 14.3)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 14"
   },
   {
    "q": "True or false: CMM standards are not important to an organization.",
    "o": [
     [
      "True",
      "True ignores the benefits: companies use CMM to find their level, improve in steps and get project funding."
     ],
     [
      "False",
      "Correct. CMM measures the maturity of the development process and guides companies in improving their software quality (Book 14.1)."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 14"
   },
   {
    "q": "True or false: CMM model is basically linked to the area of software development.",
    "o": [
     [
      "True",
      "Correct. CMM is basically meant for software development organizations (Book 14.1)."
     ],
     [
      "False",
      "False is not right: CMM also serves related areas such as project and risk management, but its base is software development."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 14"
   },
   {
    "q": "True or false: CMMI was brought out in 2002 with the idea of improving the usage of maturity models.",
    "o": [
     [
      "True",
      "Correct. CMMI was brought out in 2002 to improve the usage of maturity models in software engineering (Book 14.1.1)."
     ],
     [
      "False",
      "False would need another date or aim, but the book gives exactly this one; CMMI covers both software and systems engineering."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 14"
   },
   {
    "q": "In the initial level of CMM ............ are not well structured.",
    "o": [
     [
      "processes",
      "Correct. At Level 1 the processes are not well structured and are in a state of rapid change (Book 14.1.1)."
     ],
     [
      "audits",
      "Internal quality audits are an ISO 9000 element, not the description of Level 1."
     ],
     [
      "baselines",
      "Capability baselines appear only at Level 4, Quantitatively Managed."
     ],
     [
      "suppliers",
      "Managing suppliers is an improvement of Level 2, Repeatable."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 14"
   },
   {
    "q": "............ is a written set of standards published by an international standard writing body.",
    "o": [
     [
      "CMM",
      "CMM was developed by the SEI and Carnegie Mellon University under the U.S. Department of Defense."
     ],
     [
      "SPICE",
      "SPICE is a project to establish a standard software process assessment methodology."
     ],
     [
      "ISO 9000",
      "Correct. ISO 9000 is a written set of standards published by the International Organization for Standardization (Book 14.2). <i>Note: The book's key is written \"ISO\"; the sentence in section 14.2 starts \"ISO 9000 is ...\".</i>"
     ],
     [
      "CMMI",
      "CMMI is the 2002 extension of CMM to software and systems engineering."
     ]
    ],
    "a": 2,
    "src": "Book · Unit 14"
   },
   {
    "q": "............ is an international initiative for supporting the development of international standards for Software Process Assessment.",
    "o": [
     [
      "ISO 9000",
      "ISO 9000 is a set of general quality assurance standards, not a process assessment project."
     ],
     [
      "SPICE",
      "Correct. SPICE (Software Process Improvement for Capability Determination) supports international standards for software process assessment (Book 14.3)."
     ],
     [
      "SEI",
      "The SEI is the institute that helped to develop CMM."
     ],
     [
      "CMM",
      "CMM is the five-level maturity model; SPICE is a separate ISO and IEC initiative."
     ]
    ],
    "a": 1,
    "src": "Book · Unit 14"
   },
   {
    "q": "There are ............ crucial elements in ISO 9000 standard.",
    "o": [
     [
      "20",
      "Correct. ISO 9000 has 20 crucial elements, from management responsibility to statistical techniques (Book 14.2)."
     ],
     [
      "8",
      "8 is the number of quality management principles, such as customer focus and leadership."
     ],
     [
      "5",
      "5 is the number of CMM maturity levels."
     ],
     [
      "29",
      "29 is the number of processes in ISO/IEC 15504."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 14"
   },
   {
    "q": "How many CMM levels are present till date?",
    "o": [
     [
      "One",
      "One would be only the Initial level, where every organization starts."
     ],
     [
      "Two",
      "Two would stop at Repeatable, the level of basic project management."
     ],
     [
      "Three",
      "Three would stop at Defined and miss Quantitatively Managed and Optimizing."
     ],
     [
      "Five",
      "Correct. CMM defines five levels, from Initial to Optimizing, and no level can be skipped (Book 14.1)."
     ]
    ],
    "a": 3,
    "src": "Book · Unit 14"
   },
   {
    "q": "What does SPICE stand for?",
    "o": [
     [
      "Software Process Improvement for Capability Determination",
      "Correct. This is the full name given in the book (Book 14.3)."
     ],
     [
      "Software Process Improvement for Capability Evaluation",
      "The last word is wrong: D in the book's name is Determination, not Evaluation."
     ],
     [
      "Software Procedure Improvement for Capability Evaluation",
      "Two words are wrong: it is Process, not Procedure, and Determination, not Evaluation."
     ],
     [
      "Software Procedure Improvement for Capability Determination",
      "Procedure is wrong: SPICE assesses the software process."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 14"
   },
   {
    "q": "What does ISO stand for?",
    "o": [
     [
      "International Organization for Standardization",
      "Correct. This is the body that publishes ISO 9000; the short name comes from the Greek isos, \"equal\" (Book 14.2)."
     ],
     [
      "International Software Organization",
      "The S is not for software: ISO standards apply to any kind of organization."
     ],
     [
      "Indian Software Operations",
      "ISO is an international body, not an Indian one."
     ],
     [
      "Indian Standard Operations",
      "The I is for International, and the body writes standards; it does not run operations."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 14"
   },
   {
    "q": "What is the main quality that organizations look out for reaching their goals?",
    "o": [
     [
      "Leadership qualities",
      "Correct. Leadership plays a very important role in achieving an organization's goals (ISO principle 2) (Book 14.2)."
     ],
     [
      "Client interactions",
      "Customer focus is principle 1: it is about understanding and meeting customer needs, not the quality that leads to the goals."
     ],
     [
      "Finance relations",
      "Financiers are only one of the concerned parties; finance relations are not an ISO principle."
     ],
     [
      "Employee hiring structure",
      "The ISO principle about staff is involvement of people; hiring structure is not mentioned."
     ]
    ],
    "a": 0,
    "src": "Book · Unit 14"
   }
  ]
 }
};
