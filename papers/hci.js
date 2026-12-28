// HCI past papers beyond the course file: questions answered from the lectures, with why every other choice is wrong.
// Arabic in ar/hci.js (same order; the lecture-quiz copies are spliced in before the student-summary items).
window.PAPERS = window.PAPERS || {};
PAPERS.hci = {
 "exams": [
  {
   "title": "Midterm 2026/2027",
   "meta": "CS314 Human Computer Interaction · Midterm, 1st term 2026/2027 · online quiz · 30 questions (MCQ) · Lectures 1 to 6 · Dr. Mona Samir Lackousha",
   "note": "Confirmed by the doctor (November 2026). The answers are worked out from Lectures 1 to 6. Judgement calls: \"Recognizing a familiar face\" is answered as perception, because Lecture 4's own example (memory) is not an option; \"Communication theory belongs to which component?\" follows Lecture 1's pie chart, which puts it under Human, not Interaction; \"the slide's recommendation\" is 7 tabs, although the slide only poses the 7 ± 2 rule as a question. What the Decide stage does and the \"quickly\" in the Design Sprint's goal come from Knapp et al., not the slides.",
   "sections": [
    {
     "title": "Choose the correct answer",
     "marks": "30 questions",
     "items": [
      {
       "type": "mcq",
       "q": "What is the best way to ensure a survey collects accurate user feedback in HCI?",
       "o": [
        "Only ask open-ended questions",
        "Use clear and unbiased wording in questions",
        "Make all questions mandatory",
        "Ask technical questions that users may not understand"
       ],
       "a": 1,
       "why": "Lecture 6 gives six principles for good survey questions: Clear, Concise, Specific, Expressive, Unbiased, Usable. Clear and unbiased wording is two of them: label scales, no overlapping ranges, and no leading questions (L6, Six principles).",
       "ow": [
        "The lecture says to leave potentially open-ended questions open, not to make every question open. It also recommends ranges and levels of agreement (L6, Be Expressive, Be Unbiased).",
        null,
        "Making questions mandatory is not one of the six principles. Forcing answers makes people quit or guess (general survey practice, not in the slides).",
        "This breaks Be Concise: ask questions in plain language. Questions users do not understand give inaccurate answers (L6, Be Concise)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main purpose of the Decide stage?",
       "o": [
        "Test the product",
        "Select the best idea",
        "Build the prototype",
        "Understand the market"
       ],
       "a": 1,
       "key": "Confirmed by the doctor. Lecture 2 lists the five sprint steps but does not describe each one. What Decide does comes from the standard Design Sprint method (Knapp et al.).",
       "why": "Google Design Sprint (Knapp et al., 2016): Unpack → Sketch → Decide → Prototype → Test, then iterate. In Decide the team picks the best of the ideas sketched in the step before, and that is the one it prototypes next (L2, Google Design Sprints).",
       "ow": [
        "Testing is the fifth step, Test (L2).",
        null,
        "Building the prototype is the fourth step, Prototype, which comes after Decide (L2).",
        "Understanding the problem and the users belongs to the first step, Unpack (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is NOT a key factor in HCI?",
       "o": [
        "Machine learning",
        "User interface (UI)",
        "User experience (UX)",
        "Usability"
       ],
       "a": 0,
       "why": "HCI is built around designing interactive products people can use: usability (L1), the user interface and the user experience (L5, UI Design vs UX Design). Machine learning is a separate field of computer science; a product may use it, but it is not a key factor of HCI.",
       "ow": [
        null,
        "UI is a core HCI factor: the look, feel and interactivity of a screen (L5, UI Design vs UX Design).",
        "UX is a core HCI factor: the user's overall experience with the product (L5, UI Design vs UX Design).",
        "Usability is a core HCI factor: easy to learn, effective to use, and an enjoyable experience (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Recognizing a familiar face is an example of:",
       "o": [
        "Planning",
        "Problem-solving",
        "Perception",
        "Decision-making"
       ],
       "a": 2,
       "key": "Confirmed by the doctor. Lecture 4 uses recognizing someone's face as an example of memory, which is not among the options. Of the four, perception is the process involved.",
       "why": "Perception is how information is acquired from the world and transformed into experiences (L3). Seeing a face and recognizing it as someone you know starts there. L4 also uses this example for memory, but memory is not an option here.",
       "ow": [
        "Planning is reflective cognition: thinking about what to do and the consequences (L4). Recognizing a face is fast and automatic.",
        "Problem-solving is reflective cognition too (L4). There is no problem to solve when you recognize a face.",
        null,
        "Decision-making means choosing between options (L4). Recognizing a face involves no choice."
       ]
      },
      {
       "type": "mcq",
       "q": "Decision-making means:",
       "o": [
        "Memorizing words",
        "Choosing between different options",
        "Forgetting information",
        "Ignoring problems"
       ],
       "a": 1,
       "why": "Decision-making is in the reflective-cognition group with problem-solving, planning and reasoning: thinking about what to do, what the options are, and the consequences, then choosing one (L4, Problem-solving, planning, reasoning, and decision-making).",
       "ow": [
        "Memorizing words is memory and learning, separate cognitive processes (L3, L4).",
        null,
        "Forgetting is a limitation of memory, not a way of deciding (L4).",
        "Ignoring problems is the opposite of problem-solving and decision-making."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the purpose of testing a prototype with real users?",
       "o": [
        "To avoid making improvements",
        "To check whether the design meets users' needs",
        "To increase development costs",
        "To replace all designers"
       ],
       "a": 1,
       "why": "In the interaction design lifecycle, evaluating a prototype with real users shows whether the design meets their needs and where it has to change. The process is iterative: design, prototype, evaluate, redesign. The Design Sprint's Test step does the same (L2).",
       "ow": [
        "Backwards: testing exists to find improvements for the next iteration (L2).",
        null,
        "Backwards: finding problems early on a cheap prototype saves cost later.",
        "Users give feedback; designers still make the design decisions."
       ]
      },
      {
       "type": "mcq",
       "q": "Which skill is mainly related to UX design?",
       "o": [
        "User research",
        "Visual design",
        "Color theory",
        "Layout and composition"
       ],
       "a": 0,
       "why": "Lecture 5's \"What skills do you need?\" table lists UX skills as user research, problem-solving, information architecture, user flows and journey maps, wireframing and usability testing (L5).",
       "ow": [
        null,
        "Visual design is a UI skill in the same table (L5).",
        "Color theory is a UI skill in the same table (L5).",
        "Layout and composition is a UI skill in the same table (L5)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which discipline focuses on human thinking and mental processes?",
       "o": [
        "Informatics",
        "Engineering",
        "Psychology / Cognitive Science",
        "Industrial Design"
       ],
       "a": 2,
       "why": "Lecture 1 lists the academic disciplines that contribute to interaction design. Psychology and cognitive science are the ones that study how people think: attention, perception, memory, learning and decision-making (L1; the processes themselves are L3).",
       "ow": [
        "Informatics is about information and how computing systems process it, not human thinking.",
        "Engineering is about building technical systems.",
        null,
        "Industrial design is a design practice about the form and use of physical products (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a cognitive process?",
       "o": [
        "Attention",
        "Respiration",
        "Blood circulation",
        "Digestion"
       ],
       "a": 0,
       "why": "Lecture 3's cognitive processes: attention, perception, memory, learning, reading/speaking/listening, and problem-solving/planning/reasoning/decision-making. Attention is the first (L3, Cognitive processes).",
       "ow": [
        null,
        "Respiration is a body (physiological) process, not a mental one.",
        "Blood circulation is a body process, not a mental one.",
        "Digestion is a body process, not a mental one."
       ]
      },
      {
       "type": "mcq",
       "q": "Which component includes computer graphics?",
       "o": [
        "Interaction",
        "Human",
        "Cognitive psychology",
        "Computer"
       ],
       "a": 3,
       "why": "Lecture 1's pie chart, \"The three parts of HCI\", puts computer graphics, operating system and programming language under Computer (L1, The three parts of HCI).",
       "ow": [
        "Interaction holds only interaction design in the pie chart (L1).",
        "Human holds communication theory, industrial design, social science, cognitive psychology and human factors (L1).",
        "Cognitive psychology is not a component; it is one of the items under Human (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Communication theory belongs to which component?",
       "o": [
        "Computer",
        "Human",
        "Interaction",
        "Programming"
       ],
       "a": 1,
       "key": "Confirmed by the doctor. Answered from Lecture 1's pie chart, which lists communication theory under Human. Interaction is the tempting choice, but the chart puts only interaction design there.",
       "why": "Lecture 1's pie chart, \"The three parts of HCI\", lists communication theory under Human, with industrial design, social science, cognitive psychology and human factors (L1, The three parts of HCI).",
       "ow": [
        "Computer holds computer graphics, operating system and programming language (L1).",
        null,
        "The tempting choice, but in the pie chart Interaction holds only interaction design (L1).",
        "Programming is not a component; programming language is one of the items under Computer (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following belongs to the Computer component?",
       "o": [
        "Communication theory",
        "Operating system",
        "Human factors",
        "Social science"
       ],
       "a": 1,
       "why": "Lecture 1's pie chart lists operating system under Computer, with computer graphics and programming language (L1, The three parts of HCI).",
       "ow": [
        "Communication theory is under Human in the pie chart (L1).",
        null,
        "Human factors is under Human (L1).",
        "Social science is under Human (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which activity is most useful for discovering users' hidden needs?",
       "o": [
        "Guessing what users want",
        "Choosing colors randomly",
        "Interviewing and observing users",
        "Publishing the final product"
       ],
       "a": 2,
       "why": "Lecture 2 lists interviews and participant observations as primary research, research you conduct yourself with real users. Users rarely know what is possible, so watching them work shows problems they would never mention, and interviews let you ask why (L2, What are the users' needs?, Types by WHO).",
       "ow": [
        "Guessing is what user research replaces: designers' guesses are often wrong (L2).",
        "Choosing colors randomly is unplanned visual design and says nothing about users' needs.",
        null,
        "Too late: needs should be found before design starts, in foundational research (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "The study of HCI mainly focuses on:",
       "o": [
        "Improving computer hardware performance",
        "How computers interact with each other",
        "The relationship between humans and computers",
        "Writing more complex code"
       ],
       "a": 2,
       "why": "Lecture 1: HCI is the interaction between user and computer, or the relationship between users and computer systems. It studies humans, the technologies that improve their interaction with computers, and the ways, preferences and difficulties of users (L1, What is HCI?).",
       "ow": [
        "That is computer engineering; HCI is about people using systems, not raw speed (L1).",
        "That is networking or distributed systems, with no human involved.",
        null,
        "Not a goal of HCI; if anything, it aims for simpler, easier-to-use systems."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main purpose of limiting the number of menu options?",
       "o": [
        "To remove all choices",
        "To make navigation easier",
        "To make users confused",
        "To increase screen size"
       ],
       "a": 1,
       "why": "In Lecture 1's Office case, menus and toolbars were so full that people felt less in control; adaptive menus showed a short list of the commands people were likely to use. Fewer options are easier to scan and remember, which also ties to Miller's 7 ± 2 in L4 (L1, L4).",
       "ow": [
        "Limiting means showing fewer options, not none. Adaptive menus kept every command and showed the likely ones first (L1).",
        null,
        "The opposite: crowded menus cause confusion, and limiting them reduces it (L1).",
        "The number of menu items does not change the screen size; the reason is the user's limited memory and attention."
       ]
      },
      {
       "type": "mcq",
       "q": "Human Factors (HF) belongs to which category?",
       "o": [
        "Interdisciplinary Fields",
        "Design Practices",
        "Film Industry",
        "Academic Disciplines"
       ],
       "a": 0,
       "why": "Lecture 1's diagram of the fields around interaction design puts Human Factors (HF) among the Interdisciplinary Fields (two-way arrows with ID), with cognitive engineering, HCI, cognitive ergonomics, CSCW and information systems (L1).",
       "ow": [
        null,
        "Design Practices are graphic design, product design, artist-design, industrial design and film industry (L1).",
        "Film industry is one item under Design Practices, not a category (L1).",
        "The trap: HF draws on ergonomics, psychology and engineering, but the diagram places it with the interdisciplinary fields, not the academic disciplines (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main purpose of the Test stage?",
       "o": [
        "Generate ideas",
        "Create a business plan",
        "Select a team",
        "Get feedback from users"
       ],
       "a": 3,
       "why": "In the Google Design Sprint (Unpack → Sketch → Decide → Prototype → Test, then iterate), Test comes right after Prototype: the prototype goes in front of real users to get their feedback for the next round. Google's user-centered process ends the same way: \"Evaluate: test with real users\" (L2).",
       "ow": [
        "Generating ideas is the Sketch step (L2).",
        "A business plan is not a step in any of the lecture's lifecycle models.",
        "Selecting a team happens before the sprint, not in a stage of it.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A prototype receives negative feedback from users. What should the design team do?",
       "o": [
        "Stop the project permanently",
        "Release it without changes",
        "Ignore the feedback",
        "Improve the prototype based on feedback"
       ],
       "a": 3,
       "why": "Design is iterative: the Design Sprint goes Unpack → Sketch → Decide → Prototype → Test, then iterate, and Joyner's lifecycle (need finding, design alternatives, prototyping, evaluation) is also a loop. Negative feedback is what the next round uses to fix the design (L2).",
       "ow": [
        "Negative feedback on a prototype is normal; it is input for the next iteration, not a reason to cancel (L2).",
        "That skips the point of testing: you would ship something users already showed does not work for them.",
        "That goes against user-centered design, which takes users' needs into account at every step (L2).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is an example of user-centered design?",
       "o": [
        "Designing according to users' needs and abilities",
        "Copying another company's product",
        "Designing without testing",
        "Designing according to the developer's personal preferences"
       ],
       "a": 0,
       "why": "Lecture 2 defines user-centered design as design that takes the user's needs into consideration at every step, and says the simple lifecycle model (requirements, alternatives, prototype, evaluate) exemplifies it (L2, User-centered design).",
       "ow": [
        null,
        "This starts from a competitor's product, not from your own users, whose needs may be different.",
        "User-centered design depends on evaluating with users; skipping testing never checks the design against them (L2).",
        "The opposite: it puts the developer, not the user, at the center."
       ]
      },
      {
       "type": "mcq",
       "q": "What is attention?",
       "o": [
        "Making decisions",
        "Storing information",
        "Forgetting information",
        "Focusing on specific information"
       ],
       "a": 3,
       "why": "Lecture 3: attention allows us to focus on information that is relevant to what we are doing (L3, Attention).",
       "ow": [
        "Making decisions is a different process, with problem-solving, planning and reasoning (L3, L4).",
        "Storing information is memory (L4).",
        "Forgetting is a memory failure, not attention (L4).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Choosing the correct answer in an exam involves:",
       "o": [
        "Decision-making",
        "Sleeping",
        "Respiration",
        "Digestion"
       ],
       "a": 0,
       "why": "The sixth cognitive process in Lecture 3 is problem-solving, planning, reasoning and decision-making. Choosing an answer means weighing the options and picking one, which L4 describes as reflective cognition (L3, L4).",
       "ow": [
        null,
        "Sleeping is a body state, not a cognitive process.",
        "Respiration is a body process, not a cognitive one.",
        "Digestion is a body process, not a cognitive one."
       ]
      },
      {
       "type": "mcq",
       "q": "Why should designers investigate a problem before creating a solution?",
       "o": [
        "To reduce the number of users",
        "To finish the project immediately",
        "To ensure they solve the correct problem",
        "To avoid testing"
       ],
       "a": 2,
       "why": "Lecture 2: users rarely know what is possible, so explore the problem space, investigate who the users are, and investigate user activities to see what can be improved. Otherwise you can build a good solution to the wrong problem. The sprint starts with Unpack and Joyner's cycle with need finding for the same reason (L2, What are the users' needs?).",
       "ow": [
        "Research is for understanding users, not cutting them down; many products are for \"everybody\" (L2).",
        "Investigating adds a step at the start; it saves rework later but does not finish anything immediately.",
        null,
        "Research does not replace testing; the cycle still ends with Test/Evaluate and iterates (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is NOT a cognitive process?",
       "o": [
        "Digestion",
        "Learning",
        "Attention",
        "Memory"
       ],
       "a": 0,
       "why": "Lecture 3's cognitive processes are attention, perception, memory, learning, reading/speaking/listening, and problem-solving/planning/reasoning/decision-making. Digestion is not on the list; it is a body process (L3, Cognitive processes).",
       "ow": [
        null,
        "Learning is a cognitive process, number 4 in the list (L3).",
        "Attention is a cognitive process, number 1 in the list (L3).",
        "Memory is a cognitive process, number 3 in the list (L3)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the primary goal of HCI?",
       "o": [
        "To make computers more complex",
        "To improve usability and user experience",
        "To make computers faster",
        "To increase software security"
       ],
       "a": 1,
       "why": "Lecture 1: today the success of a system requires user-centric design focused on usability and a pleasant, smooth user experience; HCI aims to develop usable products. Lecture 2 also says to focus on people's goals, usability and user experience goals (L1, UI vs UX vs HCI; L2).",
       "ow": [
        "The opposite: HCI makes systems easier to use; in the Office case, crowded menus made people feel less in control (L1).",
        null,
        "Machine efficiency was the focus of early systems, which ignored usability; HCI is about the user (L1, UI vs UX vs HCI).",
        "Security is a separate field, not HCI's primary goal."
       ]
      },
      {
       "type": "mcq",
       "q": "Reasoning involves:",
       "o": [
        "Running",
        "Sleeping",
        "Hearing",
        "Thinking logically"
       ],
       "a": 3,
       "why": "Reasoning is in the group problem-solving, planning, reasoning and decision-making, which involve reflective cognition: thinking about what to do, what the options are, and the consequences (L3, L4). The notes do not define reasoning on its own; \"thinking logically\" is its standard meaning.",
       "ow": [
        "Running is a physical activity, not a cognitive process.",
        "Sleeping is a body state; you do not reason while asleep.",
        "Hearing is perception through the senses: it takes information in, while reasoning works with it (L3).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following includes higher-level thinking skills?",
       "o": [
        "Running, walking and jumping",
        "Hearing, smelling and tasting",
        "Problem-solving, planning and reasoning",
        "Eating, drinking and sleeping"
       ],
       "a": 2,
       "why": "Lecture 4: problem-solving, planning, reasoning and decision-making all involve reflective cognition, thinking about what to do, what the options are, and the consequences. They are conscious processes, often using discussion and artifacts such as maps, books, pen and paper (L4).",
       "ow": [
        "Physical movement, not thinking.",
        "These are the senses, which belong to perception: taking information in, not higher-level thinking (L3).",
        null,
        "Basic body functions, not cognitive processes."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following follows the slide's recommendation?",
       "o": [
        "7 tabs on a website",
        "15 menu options",
        "20 bullets in a list",
        "12 toolbar icons"
       ],
       "a": 0,
       "key": "Confirmed by the doctor. The slide is titled \"The problem with the classic 7 ± 2\" and poses the 7-items rule as discussion questions without answering them. The quiz treats 7 as the recommendation, so 7 tabs is the expected answer.",
       "why": "Miller's (1956) 7 ± 2: immediate memory is very limited, and this has been applied in interaction design when deciding how many options to display. The slide asks whether to place only 7 tabs on the top of a website page; only 7 is within 7 ± 2 (L4).",
       "ow": [
        null,
        "15 is far above 9, the top of 7 ± 2 (L4).",
        "The slide asks about no more than 7 bullets; 20 is almost three times that (L4).",
        "The slide asks about only 7 icons on a toolbar; 12 is above even 9 (L4)."
       ]
      },
      {
       "type": "mcq",
       "q": "A design team has several ideas but limited time and resources. What should it do?",
       "o": [
        "Ignore user requirements",
        "Select the most suitable ideas based on requirements",
        "Develop every idea",
        "Stop collecting information"
       ],
       "a": 1,
       "why": "Lecture 2, \"How to choose among alternatives\": judge ideas by technical feasibility, evaluation with users or peers (prototypes, not static documentation), and quality thresholds, where usability and user experience goals give the criteria. That is the sprint's Decide step (L2).",
       "ow": [
        "Requirements are the criteria for choosing; ignoring them leaves nothing to choose by (L2).",
        null,
        "Impossible with limited time and resources, and it skips choosing among alternatives (L2).",
        "Choosing well needs more information, such as evaluation with users or peers (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main goal of Google Design Sprints?",
       "o": [
        "To increase paperwork",
        "To avoid customer feedback",
        "To eliminate teamwork",
        "To develop and test solutions quickly"
       ],
       "a": 3,
       "key": "Confirmed by the doctor. Lecture 2 gives the sprint's steps but not its goal. \"Quickly\" comes from Knapp et al.'s book, where a sprint takes five days.",
       "why": "Lecture 2's Google Design Sprint (Knapp et al., 2016) is a loop: Unpack → Sketch → Decide → Prototype → Test, then iterate. It goes from a problem to a tested prototype, and a sprint is short (five days in Knapp et al.) (L2).",
       "ow": [
        "The sprint moves from sketches straight to a prototype; L2 also says to use prototypes, not static documentation.",
        "The last step, Test, exists to get user feedback (L2).",
        "Sketching and deciding are team activities; nothing in the model removes teamwork.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following represents the three main components of HCI?",
       "o": [
        "Design, Programming, Testing",
        "Hardware, Software, Network",
        "Human, Computer, Interaction",
        "Psychology, Science, Mathematics"
       ],
       "a": 2,
       "why": "Lecture 1's pie chart, \"The three parts of HCI\": Human (communication theory, industrial design, social science, cognitive psychology, human factors), Computer (computer graphics, operating system, programming language) and Interaction (interaction design) (L1).",
       "ow": [
        "Development activities; programming language is only one item under Computer (L1).",
        "Parts of a computer system; they leave out the human and the interaction (L1).",
        null,
        "Academic subjects; cognitive psychology is one item under Human, and mathematics is not in the chart (L1)."
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2026/2027 · set 2",
   "meta": "CS314 Human Computer Interaction · Midterm, 1st term 2026/2027, another question set · online quiz · 30 questions (MCQ and True/False) · Lectures 1 to 6 · Dr. Mona Samir Lackousha",
   "note": "Each student got a different set of 30 questions from the same bank; this is a second set. Every answer is worked out from Lectures 1 to 6, not taken from the quiz key (the key agrees on all 30). Judgement calls: the 7-item rules (menus, bullets, the slide summary) follow Lecture 4's slide, which poses them as questions; \"drop-down\" is the everyday name for the slide's pull-down menu; why testing matters in research software is worked out from \"software development is research\". Questions also in the first set are repeated here with their own option order.",
   "sections": [
    {
     "title": "Choose the correct answer",
     "marks": "30 questions",
     "items": [
      {
       "type": "mcq",
       "q": "Which of the following best describes an invisible interface?",
       "o": [
        "One that constantly prompts the user with instructions",
        "One that lets users feel they are interacting directly with the task",
        "One that hides all functionality permanently",
        "One that requires intensive manual input for every action"
       ],
       "a": 1,
       "why": "The invisible interface (idle concept): users spend little time on the interface and focus on their task; they feel they are interacting directly with the task while the interface vanishes (L1, L5, Invisible Interface).",
       "ow": [
        "Constant prompts pull attention to the interface, the opposite of invisible (L1).",
        null,
        "Invisible does not mean hidden: the functions are still there, the user just thinks about the task, not the tool (L1).",
        "Heavy manual input makes users think about the tool, not the task (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "A team realizes that its original understanding of a problem was incorrect after conducting user research. What should it do?",
       "o": [
        "Reconsider the problem and adjust its direction",
        "Ignore the research results",
        "Release the product immediately",
        "Continue with the original plan"
       ],
       "a": 0,
       "why": "Interaction design is iterative: discover requirements, design, prototype, evaluate, and go back when something is wrong. User research exists to work with users rather than guess, so a wrong understanding is fixed before designing (L2, Four basic activities; double diamond: Discover then Define).",
       "ow": [
        null,
        "Research is done to replace guessing with what users really need; ignoring it wastes it (L2).",
        "Releasing a product built on a wrong understanding solves the wrong problem (L2).",
        "The original plan is the one research just showed to be wrong (L2)."
       ]
      },
      {
       "type": "tf",
       "q": "HCI focuses on designing computer hardware rather than software.",
       "a": 1,
       "why": "HCI is a multidisciplinary field about the design of computer technology and the interaction between humans and computers; it now covers almost all forms of information technology design. It is about people using systems, not hardware design (L1, What is HCI?).",
       "ow": [
        "HCI studies humans, technologies and the interaction between them, mostly through software interfaces; hardware is not its focus (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is the first component of the UI Design Process?",
       "o": [
        "Evaluation and improvement",
        "Design and prototyping",
        "User research",
        "Implementation"
       ],
       "a": 2,
       "why": "The interaction design process has three components: 1- User research, 2- Design and prototyping, 3- Evaluation (improvement). Research comes first (L2, Remember; L5, UX Design Process).",
       "ow": [
        "Evaluation (improvement) is the third component (L2).",
        "Design and prototyping is the second component, built on what research found (L2).",
        null,
        "Implementation is not one of the three components on the slide (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following belongs to Academic Disciplines?",
       "o": [
        "Graphic Design",
        "Product Design",
        "Film Industry",
        "Social Sciences"
       ],
       "a": 3,
       "why": "The interaction design diagram lists the academic disciplines: Ergonomics, Psychology/Cognitive Science, Informatics, Engineering, Computer Science/Software Engineering and Social Sciences (L1, Interaction design and other fields).",
       "ow": [
        "Graphic design is a design practice (L1).",
        "Product design is a design practice (L1).",
        "The film industry is a design practice (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Why should designers avoid presenting too many options at once?",
       "o": [
        "To increase confusion",
        "To hide information",
        "To reduce cognitive overload",
        "To make the interface more complicated"
       ],
       "a": 2,
       "why": "Memory is limited (Miller's 7 ± 2), and the design implications say to reduce cognitive load and avoid long, complicated procedures. Fewer options at once means less to hold in mind (L4, Memory, Design implications).",
       "ow": [
        "Backwards: too many options is what causes confusion (L4).",
        "Showing fewer options at once is about load, not about hiding information (L4).",
        null,
        "Backwards: the goal is a simpler interface (L4)."
       ]
      },
      {
       "type": "mcq",
       "q": "A pull-down menu is also known as a:",
       "o": [
        "Drop-down menu",
        "Text box",
        "Toolbar",
        "Search engine"
       ],
       "a": 0,
       "key": "\"Drop-down\" is the everyday name for a pull-down menu; the slide uses only \"pull down menu\".",
       "why": "A pull-down menu opens a list of items under its title: the same thing as a drop-down menu. Lecture 4 asks whether to \"place only 7 items on a pull down menu\" (L4, The problem with the classic 7 ± 2).",
       "ow": [
        null,
        "A text box is a field you type in, not a menu (L9, Form design guidelines).",
        "A toolbar is a row of icons; the slide lists it separately (\"display only 7 icons on a tool bar\") (L4).",
        "A search engine is a tool for finding information, not a menu."
       ]
      },
      {
       "type": "mcq",
       "q": "A company releases a new application and collects user reviews to identify remaining problems. What is the purpose?",
       "o": [
        "To understand how the product performs in real use",
        "To avoid future development",
        "To remove all application features",
        "To stop communicating with customers"
       ],
       "a": 0,
       "why": "This is post-launch research, user research by \"When\": after release it asks \"Did we succeed? Does the system meet user needs?\" (L2, Types of user research by WHEN).",
       "ow": [
        null,
        "Backwards: reviews find problems to fix in the next version (L2).",
        "Reviews find what to fix, not features to delete (L2).",
        "Collecting reviews is communicating with customers (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "Choosing the correct answer in an exam involves:",
       "o": [
        "Sleeping",
        "Decision-making",
        "Digestion",
        "Respiration"
       ],
       "a": 1,
       "why": "The sixth cognitive process in Lecture 3 is problem-solving, planning, reasoning and decision-making. Choosing an answer means weighing the options and picking one, which L4 describes as reflective cognition (L3, L4).",
       "ow": [
        "Sleeping is a body state, not a cognitive process.",
        null,
        "Digestion is a body process, not a cognitive one.",
        "Respiration is a body process, not a cognitive one."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main advantage of exploring several possible solutions before choosing one?",
       "o": [
        "It reduces creativity",
        "It helps designers compare different approaches",
        "It eliminates the need for users",
        "It guarantees that the first idea will work"
       ],
       "a": 1,
       "why": "Generating alternatives and choosing between them is key: humans tend to stick with what works, and considering alternatives helps identify better designs (L2, How to generate alternatives; L8, Design alternatives).",
       "ow": [
        "Backwards: alternatives come from flair, creativity and cross-fertilization of ideas (L2).",
        null,
        "Users are still needed to evaluate and choose among the alternatives (L2, How to choose).",
        "Nothing guarantees the first idea; that is why you compare several (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "Reasoning involves:",
       "o": [
        "Physical movement",
        "Hearing sounds only",
        "Sleeping deeply",
        "Thinking logically"
       ],
       "a": 3,
       "why": "Problem-solving, planning, reasoning and decision-making are reflective cognition: thinking about what to do, the options and the consequences. Reasoning is thinking logically (L4).",
       "ow": [
        "Movement is not a cognitive process (L3, Cognitive processes).",
        "Hearing is perception/listening, not reasoning (L3, L4).",
        "Sleep is not a cognitive process (L3).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which skill is mainly related to UX design?",
       "o": [
        "Visual design",
        "Layout and composition",
        "Color theory",
        "User research"
       ],
       "a": 3,
       "why": "Lecture 5's \"What skills do you need?\" table lists UX skills as user research, problem-solving, information architecture, user flows and journey maps, wireframing and usability testing (L5).",
       "ow": [
        "Visual design is a UI skill in the same table (L5).",
        "Layout and composition is a UI skill in the same table (L5).",
        "Color theory is a UI skill in the same table (L5).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is an example of Design Practices?",
       "o": [
        "Sociology",
        "Engineering",
        "Psychology",
        "Graphic Design"
       ],
       "a": 3,
       "why": "The design practices that contribute to interaction design: Graphic design, Product design, Artist-design, Industrial design and the Film industry (L1).",
       "ow": [
        "Sociology is a social science, an academic discipline (L1).",
        "Engineering is an academic discipline (L1).",
        "Psychology is an academic discipline (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A designer places 10 bullets in one list. According to the slide, what should the designer do?",
       "o": [
        "Increase them to 15",
        "Reduce the number to no more than 7",
        "Remove the list completely",
        "Keep all 10"
       ],
       "a": 1,
       "key": "The slide asks these 7-item rules as questions (\"But is it a good use of a theory in HCI?\"); the quiz treats 7 as the recommendation.",
       "why": "The slide lists the 7-item rule from Miller's 7 ± 2: \"Have no more than 7 bullets in a list\" (L4, The problem with the classic 7 ± 2).",
       "ow": [
        "Backwards: more bullets means more load (L4).",
        null,
        "The rule limits the list; it does not remove it (L4).",
        "10 is more than the slide's 7 (L4)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is reflective cognition?",
       "o": [
        "Sleeping and resting",
        "Performing automatic movements",
        "Thinking carefully about actions and their consequences",
        "Receiving sounds"
       ],
       "a": 2,
       "why": "Problem-solving, planning, reasoning and decision-making all involve reflective cognition: thinking about what to do, what the options are, and the consequences (L4).",
       "ow": [
        "Rest is not cognition (L3).",
        "Automatic actions are the opposite of reflective thinking (L4).",
        null,
        "Receiving sounds is perception/listening (L3, L4)."
       ]
      },
      {
       "type": "mcq",
       "q": "What does UX stand for in HCI?",
       "o": [
        "User Experience",
        "Unified Experience",
        "Usability Examination",
        "User Execution"
       ],
       "a": 0,
       "why": "UX Design (User Experience) covers a user's overall experience with the product or website (L5, UI Design vs UX Design).",
       "ow": [
        null,
        "Not a term from the lectures; the U is User (L5).",
        "Usability is a goal of design, but UX is User Experience (L5).",
        "Not a term from the lectures (L5)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which discipline is directly associated with designing interactions between humans and computers?",
       "o": [
        "Operating system",
        "Human factors",
        "Interaction design",
        "Social science"
       ],
       "a": 2,
       "why": "In the pie chart of HCI's three parts, Interaction holds interaction design: \"designing interactive products to support the way people communicate and interact\" (L1).",
       "ow": [
        "Operating system is under Computer (L1).",
        "Human factors is under Human (L1).",
        null,
        "Social science is under Human (L1)."
       ]
      },
      {
       "type": "tf",
       "q": "Yes/No questions in surveys provide detailed insights into user opinions.",
       "a": 1,
       "why": "Be Expressive: use ranges instead of yes/no questions, and give levels of frequency or agreement. A yes/no answer gives no detail (L6).",
       "ow": [
        "Yes/no answers are what the lecture tells you to replace with ranges, because they give no detail (L6, Be Expressive).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Listening carefully to a teacher involves:",
       "o": [
        "Planning only",
        "Digestion and respiration",
        "Attention and listening",
        "Memory only"
       ],
       "a": 2,
       "why": "Attention lets us focus on information relevant to what we are doing, through audio and/or visual senses (L3), and listening is one of the cognitive processes: \"reading, speaking and listening\" (L3).",
       "ow": [
        "Planning is reflective cognition, a different process (L3, L4).",
        "These are body functions, not cognitive processes (L3).",
        null,
        "Memory helps later, but listening carefully needs attention and listening, not \"only\" memory (L3)."
       ]
      },
      {
       "type": "mcq",
       "q": "How many options should ideally be presented on a menu according to the slide?",
       "o": [
        "10",
        "5",
        "3",
        "7"
       ],
       "a": 3,
       "key": "The slide poses the 7-item rules as questions and asks whether this is a good use of theory; the quiz expects 7.",
       "why": "Miller (1956): immediate memory holds 7 ± 2 items. The slide applies it: \"Present only 7 options on a menu\" (L4).",
       "ow": [
        "More than the 7 on the slide (L4).",
        "The slide's number is 7; 5 is only the lower end of 7 ± 2 (L4).",
        "Not on the slide (L4).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What does CSCW stand for?",
       "o": [
        "Cognitive System Cooperative Work",
        "Computer-Supported Cooperative Work",
        "Computer Science Computer Work",
        "Computer Software Communication Work"
       ],
       "a": 1,
       "why": "The interaction design diagram lists Computer-Supported Cooperative Work (CSCW) among the interdisciplinary fields (L1).",
       "ow": [
        "Not the name on the slide (L1).",
        null,
        "Not the name on the slide (L1).",
        "Not the name on the slide (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Is Google Design Sprint an iterative process?",
       "o": [
        "Only during Test",
        "Only during Sketch",
        "No",
        "Yes"
       ],
       "a": 3,
       "why": "The Google Design Sprint slide shows the five steps (Unpack, Sketch, Decide, Prototype, Test) and a cycle labelled \"Iterate\" that goes back through all of them (L2).",
       "ow": [
        "The whole cycle repeats, not just Test (L2).",
        "The whole cycle repeats, not just Sketch (L2).",
        "The slide's cycle is labelled \"Iterate\" (L2).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "In research software development, testing is important because it:",
       "o": [
        "Is not needed for prototypes",
        "Makes the code longer",
        "Wastes time",
        "Ensures accuracy and reliability of results"
       ],
       "a": 3,
       "key": "The slide says only \"software development is research\" (last year's Lecture 1 slides); the reason for testing is worked out from it.",
       "why": "Software development is research: it is also a process of learning how to create the software best suited for its purpose (L1). Learning needs reliable evidence, which testing gives; in the design process, evaluation with users is how designs improve (L2).",
       "ow": [
        "Backwards: prototypes exist to be tested and get feedback (L8).",
        "Code length is not a reason to test.",
        "Backwards: testing finds problems early, when they are cheap to fix.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which statement best summarizes the slide?",
       "o": [
        "Websites should have only 2 tabs.",
        "Designers should limit different interface elements to around 7 items.",
        "Toolbars should not contain icons.",
        "Interfaces should contain as many options as possible."
       ],
       "a": 1,
       "key": "The slide poses these rules as questions; the quiz treats them as the slide's recommendation.",
       "why": "The slide \"When creating an interface, should the designer…\" applies 7 to every element: 7 options on a menu, 7 icons on a tool bar, 7 bullets in a list, 7 items on a pull-down menu, 7 tabs on a website (L4).",
       "ow": [
        "The slide says 7 tabs, not 2 (L4).",
        null,
        "The slide limits icons on a tool bar to 7; it does not remove them (L4).",
        "Backwards: the slide limits options (L4)."
       ]
      },
      {
       "type": "tf",
       "q": "Usability is a key factor in HCI, ensuring that systems are easy and efficient to use.",
       "a": 0,
       "why": "A goal of interaction design is to develop usable products: usability means easy to learn, effective to use, and an enjoyable experience (L1, Goals of interaction design).",
       "ow": [
        null,
        "Usability is the first goal of interaction design on the slide (L1)."
       ]
      },
      {
       "type": "tf",
       "q": "The field of HCI includes elements from psychology, design, and computer science.",
       "a": 0,
       "why": "HCI is a multidisciplinary field. The diagram around interaction design includes academic disciplines (psychology/cognitive science, computer science…), design practices (graphic, product design…) and interdisciplinary fields (L1).",
       "ow": [
        null,
        "The lecture calls HCI multidisciplinary and lists psychology, design practices and computer science around it (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following represents the three main components of HCI?",
       "o": [
        "Psychology, Science, Mathematics",
        "Design, Programming, Testing",
        "Human, Computer, Interaction",
        "Hardware, Software, Network"
       ],
       "a": 2,
       "why": "Lecture 1's pie chart, \"The three parts of HCI\": Human (communication theory, industrial design, social science, cognitive psychology, human factors), Computer (computer graphics, operating system, programming language) and Interaction (interaction design) (L1).",
       "ow": [
        "Academic subjects; cognitive psychology is one item under Human, and mathematics is not in the chart (L1).",
        "Development activities; programming language is only one item under Computer (L1).",
        null,
        "Parts of a computer system; they leave out the human and the interaction (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "What lesson about usability was learned from (International children digital library) ICDL's success?",
       "o": [
        "Simplicity reduces user satisfaction",
        "Users dislike interactive designs",
        "Children prefer reading long explanations",
        "Visual navigation helps young users search effectively"
       ],
       "a": 3,
       "why": "ICDL's visual search page (search by color, shape, feelings…) was good design: more than 3 million unique visitors, and visual search was preferred by users (71% of searches) (L1, Example case: ICDL).",
       "ow": [
        "The children's simple, visual design was the success (L1).",
        "The ICDL page is interactive and was used by millions (L1).",
        "The design worked because it relied on pictures, not long text (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "The study of HCI mainly focuses on:",
       "o": [
        "Writing more complex code",
        "How computers interact with each other",
        "The relationship between humans and computers",
        "Improving computer hardware performance"
       ],
       "a": 2,
       "why": "Lecture 1: HCI is the interaction between user and computer, or the relationship between users and computer systems. It studies humans, the technologies that improve their interaction with computers, and the ways, preferences and difficulties of users (L1, What is HCI?).",
       "ow": [
        "Not a goal of HCI; if anything, it aims for simpler, easier-to-use systems.",
        "That is networking or distributed systems, with no human involved.",
        null,
        "That is computer engineering; HCI is about people using systems, not raw speed (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Why should designers investigate a problem before creating a solution?",
       "o": [
        "To reduce the number of users",
        "To avoid testing",
        "To finish the project immediately",
        "To ensure they solve the correct problem"
       ],
       "a": 3,
       "why": "Lecture 2: users rarely know what is possible, so explore the problem space, investigate who the users are, and investigate user activities to see what can be improved. Otherwise you can build a good solution to the wrong problem. The sprint starts with Unpack and Joyner's cycle with need finding for the same reason (L2, What are the users' needs?).",
       "ow": [
        "Research is for understanding users, not cutting them down; many products are for \"everybody\" (L2).",
        "Research does not replace testing; the cycle still ends with Test/Evaluate and iterates (L2).",
        "Investigating adds a step at the start; it saves rework later but does not finish anything immediately.",
        null
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm re-sit 2026/2027",
   "meta": "CS314 Human Computer Interaction · Midterm re-sit, 1st term 2026/2027 · online quiz · 30 questions (MCQ and True/False) · Lectures 1 to 6 · Dr. Mona Samir Lackousha",
   "note": "The re-sit (retake) of the midterm. Every answer is worked out from Lectures 1 to 6, not taken from the quiz key (the key agrees on all 30). Judgement calls: the Rule of 7 follows Lecture 4's slide, which poses it as a question; what the Sketch and Prototype stages do comes from the Design Sprint method (Knapp et al.), since Lecture 2 only names the five steps.",
   "sections": [
    {
     "title": "Choose the correct answer",
     "marks": "30 questions",
     "items": [
      {
       "type": "mcq",
       "q": "When creating an interface, what does the Rule of 7 suggest?",
       "o": [
        "Display 10 options",
        "Display 5 options",
        "Display 7 options",
        "Display unlimited options"
       ],
       "a": 2,
       "key": "The slide poses the 7-item rule as a question; the quiz expects 7.",
       "why": "Miller's 7 ± 2: immediate memory holds about 7 items, applied as \"Present only 7 options on a menu\" (L4).",
       "ow": [
        "More than 7 (L4).",
        "The rule's number is 7 (L4).",
        null,
        "Backwards: the rule limits options (L4)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following belongs to Design Practices?",
       "o": [
        "Informatics",
        "Product Design",
        "Anthropology",
        "Cognitive Science"
       ],
       "a": 1,
       "why": "The design practices contributing to interaction design: Graphic design, Product design, Artist-design, Industrial design, Film industry (L1).",
       "ow": [
        "Informatics is an academic discipline (L1).",
        null,
        "Anthropology is a social science, an academic discipline (L1).",
        "Psychology/Cognitive Science is an academic discipline (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Asking too many questions in a survey can:",
       "o": [
        "Make analysis faster",
        "Improve user engagement",
        "Reduce response rate and affect reliability of data",
        "Make the survey more accurate automatically"
       ],
       "a": 2,
       "why": "Tips for a good survey: keep it as small as possible, because asking too many questions affects the response rate and the reliability of data (L5).",
       "ow": [
        "More questions means more data to analyse, not faster analysis (L5).",
        "Backwards: long surveys make people stop answering (L5).",
        null,
        "More questions lowers reliability; it does not raise accuracy (L5)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which design principle was most important in the (International children digital library) ICDL project?",
       "o": [
        "Using as many text options as possible",
        "Limiting access to English books only",
        "Designing for children's needs and abilities",
        "Focusing on advanced search algorithms"
       ],
       "a": 2,
       "why": "The ICDL is a library for the world's children. Its success came from designing around children: visual search (by color, shape, feelings) that they preferred over text (71% of searches) (L1, Example case: ICDL).",
       "ow": [
        "Children used visual search, not text options (L1).",
        "The ICDL promotes respect for diverse cultures with books from around the world (L1).",
        "The lesson is about understanding the users, not algorithms (L1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "HCI principles do not apply to web design.",
       "a": 1,
       "why": "HCI has expanded from computers to almost all forms of information technology design, and \"web design\" is one of the terms the lecture lists under interaction design (L1).",
       "ow": [
        "The lecture lists web design among the kinds of interaction design, so HCI principles apply to it (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "A company releases a new application and collects user reviews to identify remaining problems. What is the purpose?",
       "o": [
        "To avoid future development",
        "To stop communicating with customers",
        "To remove all application features",
        "To understand how the product performs in real use"
       ],
       "a": 3,
       "why": "This is post-launch research, user research by \"When\": after release it asks \"Did we succeed? Does the system meet user needs?\" (L2, Types of user research by WHEN).",
       "ow": [
        "Backwards: reviews find problems to fix in the next version (L2).",
        "Collecting reviews is communicating with customers (L2).",
        "Reviews find what to fix, not features to delete (L2).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is NOT a key factor in HCI?",
       "o": [
        "Machine learning",
        "Usability",
        "User experience (UX)",
        "User interface (UI)"
       ],
       "a": 0,
       "why": "HCI is built around designing interactive products people can use: usability (L1), the user interface and the user experience (L5, UI Design vs UX Design). Machine learning is a separate field of computer science; a product may use it, but it is not a key factor of HCI.",
       "ow": [
        null,
        "Usability is a core HCI factor: easy to learn, effective to use, and an enjoyable experience (L1).",
        "UX is a core HCI factor: the user's overall experience with the product (L5, UI Design vs UX Design).",
        "UI is a core HCI factor: the look, feel and interactivity of a screen (L5, UI Design vs UX Design)."
       ]
      },
      {
       "type": "tf",
       "q": "Usability is a key factor in HCI, ensuring that systems are easy and efficient to use.",
       "a": 0,
       "why": "A goal of interaction design is to develop usable products: usability means easy to learn, effective to use, and an enjoyable experience (L1, Goals of interaction design).",
       "ow": [
        null,
        "Usability is the first goal of interaction design on the slide (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which process allows us to store and recall information?",
       "o": [
        "Speaking",
        "Attention",
        "Memory",
        "Perception"
       ],
       "a": 2,
       "why": "Memory involves recalling various kinds of knowledge: we first encode and then retrieve it (L4).",
       "ow": [
        "Speaking is part of reading, speaking and listening (L4).",
        "Attention selects what to focus on (L3).",
        null,
        "Perception turns information from the world into experiences (L3)."
       ]
      },
      {
       "type": "mcq",
       "q": "Decision-making means:",
       "o": [
        "Avoiding problems",
        "Choosing the best option",
        "Ignoring alternatives",
        "Collecting information only"
       ],
       "a": 1,
       "why": "Decision-making is reflective cognition: thinking about the options and consequences, weighing up alternatives, and deciding which is the best option (L4).",
       "ow": [
        "Decisions face problems; they do not avoid them (L4).",
        null,
        "Backwards: decision-making weighs up alternatives (L4).",
        "Collecting information comes before deciding; deciding is choosing (L4)."
       ]
      },
      {
       "type": "mcq",
       "q": "In HCI, what does UI stand for?",
       "o": [
        "User Execution",
        "User Interface",
        "Usability Examination",
        "Unified Experience"
       ],
       "a": 1,
       "why": "UI Design (User Interface) refers to the interactivity, look and feel of a product screen or web page (L5, UI Design vs UX Design).",
       "ow": [
        "Not a term from the lectures (L5).",
        null,
        "Not a term from the lectures (L5).",
        "Not a term from the lectures (L5)."
       ]
      },
      {
       "type": "mcq",
       "q": "What does HCI stand for?",
       "o": [
        "Human-Computer Interface",
        "Human-Controlled Intelligence",
        "Human-Computer Interaction",
        "Human-Computer Integration"
       ],
       "a": 2,
       "why": "Human Computer Interaction (HCI): the interaction between users and computers, or the relationship between users and computer systems (L1).",
       "ow": [
        "The I is Interaction, not Interface; the interface is what UI means (L1, L5).",
        "Not a term from the lectures (L1).",
        null,
        "Not a term from the lectures (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main advantage of online surveys in HCI research?",
       "o": [
        "They eliminate the need for qualitative research",
        "They do not require data analysis",
        "They allow researchers to reach a larger users",
        "They are more accurate than usability testing"
       ],
       "a": 2,
       "why": "Surveys are a powerful way to gather quick responses in a short time from a large number of users (a broad view); they are often done online and easily created (L5, Surveys).",
       "ow": [
        "Surveys give a broad view; interviews are still needed for deeper understanding (L5, L7).",
        "Every method needs analysis (L5).",
        null,
        "The lecture compares surveys by reach and cost, not accuracy; methods are combined, not ranked (L5)."
       ]
      },
      {
       "type": "mcq",
       "q": "If a menu contains 7 options, it follows which recommendation in the slide?",
       "o": [
        "Rule of 3",
        "Rule of 7",
        "Rule of 10",
        "Rule of 5"
       ],
       "a": 1,
       "why": "Lecture 4's slide applies Miller's 7 ± 2: \"Present only 7 options on a menu\". Seven options follows the rule of 7 (L4).",
       "ow": [
        "Not on the slide (L4).",
        null,
        "Not on the slide (L4).",
        "Not on the slide; 5 is only the lower end of 7 ± 2 (L4)."
       ]
      },
      {
       "type": "mcq",
       "q": "How should different research methods be used in a project?",
       "o": [
        "Randomly, without order",
        "In combination and in a relevant order",
        "Only one method should ever be used",
        "As alternatives in a single step process"
       ],
       "a": 1,
       "why": "General tips for research methods: different methods are not alternatives in a one-step process; use a combination of methods in a relevant order (L5, General tips).",
       "ow": [
        "The order matters: the tip says \"relevant order\" (L5).",
        null,
        "The tip says to combine methods (L5).",
        "This is exactly what the tip says they are not (L5)."
       ]
      },
      {
       "type": "mcq",
       "q": "The early version of the Qualcomm device for truckers had:",
       "o": [
        "A large touch screen",
        "Small buttons that were hard to use",
        "Voice command input",
        "No display at all"
       ],
       "a": 1,
       "why": "User research is important: the early Qualcomm device for truckers had small buttons. Research found truckers often have big hands and wear gloves, so the better design used a large touch screen and a stylus pen (L1).",
       "ow": [
        "The large touch screen was the better design that came after research (L1).",
        null,
        "Not on the slide (L1).",
        "The device had a display; the problem was the small buttons (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the main purpose of limiting the number of menu options?",
       "o": [
        "To increase screen size",
        "To make navigation easier",
        "To make users confused",
        "To remove all choices"
       ],
       "a": 1,
       "why": "In Lecture 1's Office case, menus and toolbars were so full that people felt less in control; adaptive menus showed a short list of the commands people were likely to use. Fewer options are easier to scan and remember, which also ties to Miller's 7 ± 2 in L4 (L1, L4).",
       "ow": [
        "The number of menu items does not change the screen size; the reason is the user's limited memory and attention.",
        null,
        "The opposite: crowded menus cause confusion, and limiting them reduces it (L1).",
        "Limiting means showing fewer options, not none. Adaptive menus kept every command and showed the likely ones first (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which discipline focuses on human thinking and mental processes?",
       "o": [
        "Informatics",
        "Engineering",
        "Industrial Design",
        "Psychology / Cognitive Science"
       ],
       "a": 3,
       "why": "Lecture 1 lists the academic disciplines that contribute to interaction design. Psychology and cognitive science are the ones that study how people think: attention, perception, memory, learning and decision-making (L1; the processes themselves are L3).",
       "ow": [
        "Informatics is about information and how computing systems process it, not human thinking.",
        "Engineering is about building technical systems.",
        "Industrial design is a design practice about the form and use of physical products (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following is a UI design skill?",
       "o": [
        "Usability testing",
        "Journey mapping",
        "Typography",
        "User research"
       ],
       "a": 2,
       "why": "The skills table: UI design needs visual design, color theory, typography, layout and composition, design systems and tools like Figma (L5, What skills do you need?).",
       "ow": [
        "Usability testing is a UX skill (\"wireframing and usability testing\") (L5).",
        "User flows and journey maps are a UX skill (L5).",
        null,
        "User research is the first UX skill in the table (L5)."
       ]
      },
      {
       "type": "mcq",
       "q": "In research software development, testing is important because it:",
       "o": [
        "Is not needed for prototypes",
        "Wastes time",
        "Ensures accuracy and reliability of results",
        "Makes the code longer"
       ],
       "a": 2,
       "key": "The slide says only \"software development is research\" (last year's Lecture 1 slides); the reason for testing is worked out from it.",
       "why": "Software development is research: it is also a process of learning how to create the software best suited for its purpose (L1). Learning needs reliable evidence, which testing gives; in the design process, evaluation with users is how designs improve (L2).",
       "ow": [
        "Backwards: prototypes exist to be tested and get feedback (L8).",
        "Backwards: testing finds problems early, when they are cheap to fix.",
        null,
        "Code length is not a reason to test."
       ]
      },
      {
       "type": "mcq",
       "q": "Cognitive Ergonomics belongs to which category?",
       "o": [
        "Design Practices",
        "Social Sciences",
        "Academic Disciplines",
        "Interdisciplinary Fields"
       ],
       "a": 3,
       "why": "The interaction design diagram lists the interdisciplinary fields: Human Factors (HF), Cognitive Engineering, HCI, Cognitive Ergonomics, CSCW and Information Systems (L1).",
       "ow": [
        "Design practices are graphic, product, artist, industrial design and film (L1).",
        "Social sciences is one academic discipline, not a category of fields (L1).",
        "Ergonomics alone is an academic discipline; Cognitive Ergonomics is an interdisciplinary field (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What happens during the Sketch stage?",
       "o": [
        "Testing solutions",
        "Generating and drawing ideas",
        "Collecting final feedback",
        "Launching the product"
       ],
       "a": 1,
       "key": "Lecture 2 only names the five sprint steps; what each step does comes from the Design Sprint method (Knapp et al.).",
       "why": "Google Design Sprint: Unpack → Sketch → Decide → Prototype → Test. In Sketch the team generates possible solutions and draws them; Decide then picks one (L2, Google Design Sprints; Knapp et al.).",
       "ow": [
        "Testing is the last step, Test (L2).",
        null,
        "Feedback is collected in Test (L2).",
        "Launching is not a sprint step (L2)."
       ]
      },
      {
       "type": "mcq",
       "q": "What does UX stand for in HCI?",
       "o": [
        "User Execution",
        "Unified Experience",
        "Usability Examination",
        "User Experience"
       ],
       "a": 3,
       "why": "UX Design (User Experience) covers a user's overall experience with the product or website (L5, UI Design vs UX Design).",
       "ow": [
        "Not a term from the lectures (L5).",
        "Not a term from the lectures; the U is User (L5).",
        "Usability is a goal of design, but UX is User Experience (L5).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is created during the Prototype stage?",
       "o": [
        "A final commercial product",
        "A marketing campaign",
        "A business report",
        "A working model of the proposed solution"
       ],
       "a": 3,
       "key": "Lecture 2 only names the sprint steps; \"working model\" is the quiz's wording for the prototype.",
       "why": "A prototype is \"rapidly creating an approximation of a design so that you can quickly get feedback\" (L8). In the sprint, Prototype builds a model of the idea chosen in Decide, which Test puts in front of users (L2).",
       "ow": [
        "A prototype is an approximation, not the final product (L8).",
        "Not a sprint step (L2).",
        "Not a sprint step (L2).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which discipline belongs to the Human component?",
       "o": [
        "Computer graphics",
        "Operating system",
        "Programming language",
        "Cognitive psychology"
       ],
       "a": 3,
       "why": "The pie chart: Human holds communication theory, industrial design, social science, cognitive psychology and human factors (L1).",
       "ow": [
        "Computer graphics is under Computer (L1).",
        "Operating system is under Computer (L1).",
        "Programming language is under Computer (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What does iteration mean in the design process?",
       "o": [
        "Using only one design idea",
        "Finishing the project without testing",
        "Avoiding changes",
        "Repeating and improving a design based on feedback"
       ],
       "a": 3,
       "why": "The lifecycle model and Joyner's design life cycle are iterative: design, prototype, evaluate, and repeat with what you learned. Klemmer: a prototype is about feedback and iteration (L2, L8).",
       "ow": [
        "Settling on one idea too early is one of Joyner's biggest mistakes (L8).",
        "Evaluation is part of every cycle (L2).",
        "Iteration is about changing the design with feedback (L2).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Human Factors (HF) belongs to which category?",
       "o": [
        "Interdisciplinary Fields",
        "Design Practices",
        "Film Industry",
        "Academic Disciplines"
       ],
       "a": 0,
       "why": "Lecture 1's diagram of the fields around interaction design puts Human Factors (HF) among the Interdisciplinary Fields (two-way arrows with ID), with cognitive engineering, HCI, cognitive ergonomics, CSCW and information systems (L1).",
       "ow": [
        null,
        "Design Practices are graphic design, product design, artist-design, industrial design and film industry (L1).",
        "Film industry is one item under Design Practices, not a category (L1).",
        "The trap: HF draws on ergonomics, psychology and engineering, but the diagram places it with the interdisciplinary fields, not the academic disciplines (L1)."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following belongs to the Computer component?",
       "o": [
        "Social science",
        "Communication theory",
        "Human factors",
        "Operating system"
       ],
       "a": 3,
       "why": "Lecture 1's pie chart lists operating system under Computer, with computer graphics and programming language (L1, The three parts of HCI).",
       "ow": [
        "Social science is under Human (L1).",
        "Communication theory is under Human in the pie chart (L1).",
        "Human factors is under Human (L1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Learning is the process of:",
       "o": [
        "Sleeping",
        "Ignoring information",
        "Losing information",
        "Acquiring new knowledge or skills"
       ],
       "a": 3,
       "why": "Learning involves the accumulation of skills and knowledge, involving memory; it can be incidental or intentional (L4).",
       "ow": [
        "Not a cognitive process (L3).",
        "Backwards: learning takes information in (L4).",
        "Backwards: that is forgetting (L4).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "What is the first component of the UI Design Process?",
       "o": [
        "Evaluation and improvement",
        "Implementation",
        "User research",
        "Design and prototyping"
       ],
       "a": 2,
       "why": "The interaction design process has three components: 1- User research, 2- Design and prototyping, 3- Evaluation (improvement). Research comes first (L2, Remember; L5, UX Design Process).",
       "ow": [
        "Evaluation (improvement) is the third component (L2).",
        "Implementation is not one of the three components on the slide (L2).",
        null,
        "Design and prototyping is the second component, built on what research found (L2)."
       ]
      }
     ]
    }
   ]
  }
 ],
 "quiz": {
  "1": [
   {
    "q": "Which discipline focuses on human thinking and mental processes?",
    "o": [
     [
      "Informatics",
      "Informatics is about information and how computing systems process it, not human thinking."
     ],
     [
      "Engineering",
      "Engineering is about building technical systems."
     ],
     [
      "Psychology / Cognitive Science",
      "Correct. Lecture 1 lists the academic disciplines that contribute to interaction design. Psychology and cognitive science are the ones that study how people think: attention, perception, memory, learning and decision-making (L1; the processes themselves are L3)."
     ],
     [
      "Industrial Design",
      "Industrial design is a design practice about the form and use of physical products (L1)."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which component includes computer graphics?",
    "o": [
     [
      "Interaction",
      "Interaction holds only interaction design in the pie chart (L1)."
     ],
     [
      "Human",
      "Human holds communication theory, industrial design, social science, cognitive psychology and human factors (L1)."
     ],
     [
      "Cognitive psychology",
      "Cognitive psychology is not a component; it is one of the items under Human (L1)."
     ],
     [
      "Computer",
      "Correct. Lecture 1's pie chart, \"The three parts of HCI\", puts computer graphics, operating system and programming language under Computer (L1, The three parts of HCI)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Communication theory belongs to which component?",
    "o": [
     [
      "Computer",
      "Computer holds computer graphics, operating system and programming language (L1)."
     ],
     [
      "Human",
      "Correct. Lecture 1's pie chart, \"The three parts of HCI\", lists communication theory under Human, with industrial design, social science, cognitive psychology and human factors (L1, The three parts of HCI)."
     ],
     [
      "Interaction",
      "The tempting choice, but in the pie chart Interaction holds only interaction design (L1)."
     ],
     [
      "Programming",
      "Programming is not a component; programming language is one of the items under Computer (L1)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which of the following belongs to the Computer component?",
    "o": [
     [
      "Communication theory",
      "Communication theory is under Human in the pie chart (L1)."
     ],
     [
      "Operating system",
      "Correct. Lecture 1's pie chart lists operating system under Computer, with computer graphics and programming language (L1, The three parts of HCI)."
     ],
     [
      "Human factors",
      "Human factors is under Human (L1)."
     ],
     [
      "Social science",
      "Social science is under Human (L1)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27"
   },
   {
    "q": "The study of HCI mainly focuses on:",
    "o": [
     [
      "Improving computer hardware performance",
      "That is computer engineering; HCI is about people using systems, not raw speed (L1)."
     ],
     [
      "How computers interact with each other",
      "That is networking or distributed systems, with no human involved."
     ],
     [
      "The relationship between humans and computers",
      "Correct. Lecture 1: HCI is the interaction between user and computer, or the relationship between users and computer systems. It studies humans, the technologies that improve their interaction with computers, and the ways, preferences and difficulties of users (L1, What is HCI?)."
     ],
     [
      "Writing more complex code",
      "Not a goal of HCI; if anything, it aims for simpler, easier-to-use systems."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27"
   },
   {
    "q": "What is the main purpose of limiting the number of menu options?",
    "o": [
     [
      "To remove all choices",
      "Limiting means showing fewer options, not none. Adaptive menus kept every command and showed the likely ones first (L1)."
     ],
     [
      "To make navigation easier",
      "Correct. In Lecture 1's Office case, menus and toolbars were so full that people felt less in control; adaptive menus showed a short list of the commands people were likely to use. Fewer options are easier to scan and remember, which also ties to Miller's 7 ± 2 in L4 (L1, L4)."
     ],
     [
      "To make users confused",
      "The opposite: crowded menus cause confusion, and limiting them reduces it (L1)."
     ],
     [
      "To increase screen size",
      "The number of menu items does not change the screen size; the reason is the user's limited memory and attention."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Human Factors (HF) belongs to which category?",
    "o": [
     [
      "Interdisciplinary Fields",
      "Correct. Lecture 1's diagram of the fields around interaction design puts Human Factors (HF) among the Interdisciplinary Fields (two-way arrows with ID), with cognitive engineering, HCI, cognitive ergonomics, CSCW and information systems (L1)."
     ],
     [
      "Design Practices",
      "Design Practices are graphic design, product design, artist-design, industrial design and film industry (L1)."
     ],
     [
      "Film Industry",
      "Film industry is one item under Design Practices, not a category (L1)."
     ],
     [
      "Academic Disciplines",
      "The trap: HF draws on ergonomics, psychology and engineering, but the diagram places it with the interdisciplinary fields, not the academic disciplines (L1)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27"
   },
   {
    "q": "What is the primary goal of HCI?",
    "o": [
     [
      "To make computers more complex",
      "The opposite: HCI makes systems easier to use; in the Office case, crowded menus made people feel less in control (L1)."
     ],
     [
      "To improve usability and user experience",
      "Correct. Lecture 1: today the success of a system requires user-centric design focused on usability and a pleasant, smooth user experience; HCI aims to develop usable products. Lecture 2 also says to focus on people's goals, usability and user experience goals (L1, UI vs UX vs HCI; L2)."
     ],
     [
      "To make computers faster",
      "Machine efficiency was the focus of early systems, which ignored usability; HCI is about the user (L1, UI vs UX vs HCI)."
     ],
     [
      "To increase software security",
      "Security is a separate field, not HCI's primary goal."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which of the following represents the three main components of HCI?",
    "o": [
     [
      "Design, Programming, Testing",
      "Development activities; programming language is only one item under Computer (L1)."
     ],
     [
      "Hardware, Software, Network",
      "Parts of a computer system; they leave out the human and the interaction (L1)."
     ],
     [
      "Human, Computer, Interaction",
      "Correct. Lecture 1's pie chart, \"The three parts of HCI\": Human (communication theory, industrial design, social science, cognitive psychology, human factors), Computer (computer graphics, operating system, programming language) and Interaction (interaction design) (L1)."
     ],
     [
      "Psychology, Science, Mathematics",
      "Academic subjects; cognitive psychology is one item under Human, and mathematics is not in the chart (L1)."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which of the following best describes an invisible interface?",
    "o": [
     [
      "One that constantly prompts the user with instructions",
      "Constant prompts pull attention to the interface, the opposite of invisible (L1)."
     ],
     [
      "One that lets users feel they are interacting directly with the task",
      "Correct. The invisible interface (idle concept): users spend little time on the interface and focus on their task; they feel they are interacting directly with the task while the interface vanishes (L1, L5, Invisible Interface)."
     ],
     [
      "One that hides all functionality permanently",
      "Invisible does not mean hidden: the functions are still there, the user just thinks about the task, not the tool (L1)."
     ],
     [
      "One that requires intensive manual input for every action",
      "Heavy manual input makes users think about the tool, not the task (L1)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "HCI focuses on designing computer hardware rather than software.",
    "o": [
     [
      "True",
      "HCI studies humans, technologies and the interaction between them, mostly through software interfaces; hardware is not its focus (L1)."
     ],
     [
      "False",
      "Correct. HCI is a multidisciplinary field about the design of computer technology and the interaction between humans and computers; it now covers almost all forms of information technology design. It is about people using systems, not hardware design (L1, What is HCI?)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "Which of the following belongs to Academic Disciplines?",
    "o": [
     [
      "Graphic Design",
      "Graphic design is a design practice (L1)."
     ],
     [
      "Product Design",
      "Product design is a design practice (L1)."
     ],
     [
      "Film Industry",
      "The film industry is a design practice (L1)."
     ],
     [
      "Social Sciences",
      "Correct. The interaction design diagram lists the academic disciplines: Ergonomics, Psychology/Cognitive Science, Informatics, Engineering, Computer Science/Software Engineering and Social Sciences (L1, Interaction design and other fields)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "Which of the following is an example of Design Practices?",
    "o": [
     [
      "Sociology",
      "Sociology is a social science, an academic discipline (L1)."
     ],
     [
      "Engineering",
      "Engineering is an academic discipline (L1)."
     ],
     [
      "Psychology",
      "Psychology is an academic discipline (L1)."
     ],
     [
      "Graphic Design",
      "Correct. The design practices that contribute to interaction design: Graphic design, Product design, Artist-design, Industrial design and the Film industry (L1)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "Which discipline is directly associated with designing interactions between humans and computers?",
    "o": [
     [
      "Operating system",
      "Operating system is under Computer (L1)."
     ],
     [
      "Human factors",
      "Human factors is under Human (L1)."
     ],
     [
      "Interaction design",
      "Correct. In the pie chart of HCI's three parts, Interaction holds interaction design: \"designing interactive products to support the way people communicate and interact\" (L1)."
     ],
     [
      "Social science",
      "Social science is under Human (L1)."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "What does CSCW stand for?",
    "o": [
     [
      "Cognitive System Cooperative Work",
      "Not the name on the slide (L1)."
     ],
     [
      "Computer-Supported Cooperative Work",
      "Correct. The interaction design diagram lists Computer-Supported Cooperative Work (CSCW) among the interdisciplinary fields (L1)."
     ],
     [
      "Computer Science Computer Work",
      "Not the name on the slide (L1)."
     ],
     [
      "Computer Software Communication Work",
      "Not the name on the slide (L1)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "In research software development, testing is important because it:",
    "o": [
     [
      "Is not needed for prototypes",
      "Backwards: prototypes exist to be tested and get feedback (L8)."
     ],
     [
      "Wastes time",
      "Backwards: testing finds problems early, when they are cheap to fix."
     ],
     [
      "Ensures accuracy and reliability of results",
      "Correct. Software development is research: it is also a process of learning how to create the software best suited for its purpose (L1). Learning needs reliable evidence, which testing gives; in the design process, evaluation with users is how designs improve (L2)."
     ],
     [
      "Makes the code longer",
      "Code length is not a reason to test."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27 (set 2 and re-sit)"
   },
   {
    "q": "Usability is a key factor in HCI, ensuring that systems are easy and efficient to use.",
    "o": [
     [
      "True",
      "Correct. A goal of interaction design is to develop usable products: usability means easy to learn, effective to use, and an enjoyable experience (L1, Goals of interaction design)."
     ],
     [
      "False",
      "Usability is the first goal of interaction design on the slide (L1)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27 (set 2 and re-sit)"
   },
   {
    "q": "The field of HCI includes elements from psychology, design, and computer science.",
    "o": [
     [
      "True",
      "Correct. HCI is a multidisciplinary field. The diagram around interaction design includes academic disciplines (psychology/cognitive science, computer science…), design practices (graphic, product design…) and interdisciplinary fields (L1)."
     ],
     [
      "False",
      "The lecture calls HCI multidisciplinary and lists psychology, design practices and computer science around it (L1)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "What lesson about usability was learned from (International children digital library) ICDL's success?",
    "o": [
     [
      "Simplicity reduces user satisfaction",
      "The children's simple, visual design was the success (L1)."
     ],
     [
      "Users dislike interactive designs",
      "The ICDL page is interactive and was used by millions (L1)."
     ],
     [
      "Children prefer reading long explanations",
      "The design worked because it relied on pictures, not long text (L1)."
     ],
     [
      "Visual navigation helps young users search effectively",
      "Correct. ICDL's visual search page (search by color, shape, feelings…) was good design: more than 3 million unique visitors, and visual search was preferred by users (71% of searches) (L1, Example case: ICDL)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "Which of the following belongs to Design Practices?",
    "o": [
     [
      "Informatics",
      "Informatics is an academic discipline (L1)."
     ],
     [
      "Product Design",
      "Correct. The design practices contributing to interaction design: Graphic design, Product design, Artist-design, Industrial design, Film industry (L1)."
     ],
     [
      "Anthropology",
      "Anthropology is a social science, an academic discipline (L1)."
     ],
     [
      "Cognitive Science",
      "Psychology/Cognitive Science is an academic discipline (L1)."
     ]
    ],
    "a": 1,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "Which design principle was most important in the (International children digital library) ICDL project?",
    "o": [
     [
      "Using as many text options as possible",
      "Children used visual search, not text options (L1)."
     ],
     [
      "Limiting access to English books only",
      "The ICDL promotes respect for diverse cultures with books from around the world (L1)."
     ],
     [
      "Designing for children's needs and abilities",
      "Correct. The ICDL is a library for the world's children. Its success came from designing around children: visual search (by color, shape, feelings) that they preferred over text (71% of searches) (L1, Example case: ICDL)."
     ],
     [
      "Focusing on advanced search algorithms",
      null
     ]
    ],
    "a": 2,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "HCI principles do not apply to web design.",
    "o": [
     [
      "True",
      "The lecture lists web design among the kinds of interaction design, so HCI principles apply to it (L1)."
     ],
     [
      "False",
      "Correct. HCI has expanded from computers to almost all forms of information technology design, and \"web design\" is one of the terms the lecture lists under interaction design (L1)."
     ]
    ],
    "a": 1,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "What does HCI stand for?",
    "o": [
     [
      "Human-Computer Interface",
      "The I is Interaction, not Interface; the interface is what UI means (L1, L5)."
     ],
     [
      "Human-Controlled Intelligence",
      "Not a term from the lectures (L1)."
     ],
     [
      "Human-Computer Interaction",
      "Correct. Human Computer Interaction (HCI): the interaction between users and computers, or the relationship between users and computer systems (L1)."
     ],
     [
      "Human-Computer Integration",
      "Not a term from the lectures (L1)."
     ]
    ],
    "a": 2,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "Cognitive Ergonomics belongs to which category?",
    "o": [
     [
      "Design Practices",
      "Design practices are graphic, product, artist, industrial design and film (L1)."
     ],
     [
      "Social Sciences",
      "Social sciences is one academic discipline, not a category of fields (L1)."
     ],
     [
      "Academic Disciplines",
      "Ergonomics alone is an academic discipline; Cognitive Ergonomics is an interdisciplinary field (L1)."
     ],
     [
      "Interdisciplinary Fields",
      "Correct. The interaction design diagram lists the interdisciplinary fields: Human Factors (HF), Cognitive Engineering, HCI, Cognitive Ergonomics, CSCW and Information Systems (L1)."
     ]
    ],
    "a": 3,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "Which discipline belongs to the Human component?",
    "o": [
     [
      "Computer graphics",
      "Computer graphics is under Computer (L1)."
     ],
     [
      "Operating system",
      "Operating system is under Computer (L1)."
     ],
     [
      "Programming language",
      "Programming language is under Computer (L1)."
     ],
     [
      "Cognitive psychology",
      "Correct. The pie chart: Human holds communication theory, industrial design, social science, cognitive psychology and human factors (L1)."
     ]
    ],
    "a": 3,
    "src": "Midterm re-sit 2026/27"
   }
  ],
  "2": [
   {
    "q": "What is the main purpose of the Decide stage?",
    "o": [
     [
      "Test the product",
      "Testing is the fifth step, Test (L2)."
     ],
     [
      "Select the best idea",
      "Correct. Google Design Sprint (Knapp et al., 2016): Unpack → Sketch → Decide → Prototype → Test, then iterate. In Decide the team picks the best of the ideas sketched in the step before, and that is the one it prototypes next (L2, Google Design Sprints)."
     ],
     [
      "Build the prototype",
      "Building the prototype is the fourth step, Prototype, which comes after Decide (L2)."
     ],
     [
      "Understand the market",
      "Understanding the problem and the users belongs to the first step, Unpack (L2)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27"
   },
   {
    "q": "What is the purpose of testing a prototype with real users?",
    "o": [
     [
      "To avoid making improvements",
      "Backwards: testing exists to find improvements for the next iteration (L2)."
     ],
     [
      "To check whether the design meets users' needs",
      "Correct. In the interaction design lifecycle, evaluating a prototype with real users shows whether the design meets their needs and where it has to change. The process is iterative: design, prototype, evaluate, redesign. The Design Sprint's Test step does the same (L2)."
     ],
     [
      "To increase development costs",
      "Backwards: finding problems early on a cheap prototype saves cost later."
     ],
     [
      "To replace all designers",
      "Users give feedback; designers still make the design decisions."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which activity is most useful for discovering users' hidden needs?",
    "o": [
     [
      "Guessing what users want",
      "Guessing is what user research replaces: designers' guesses are often wrong (L2)."
     ],
     [
      "Choosing colors randomly",
      "Choosing colors randomly is unplanned visual design and says nothing about users' needs."
     ],
     [
      "Interviewing and observing users",
      "Correct. Lecture 2 lists interviews and participant observations as primary research, research you conduct yourself with real users. Users rarely know what is possible, so watching them work shows problems they would never mention, and interviews let you ask why (L2, What are the users' needs?, Types by WHO)."
     ],
     [
      "Publishing the final product",
      "Too late: needs should be found before design starts, in foundational research (L2)."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27"
   },
   {
    "q": "What is the main purpose of the Test stage?",
    "o": [
     [
      "Generate ideas",
      "Generating ideas is the Sketch step (L2)."
     ],
     [
      "Create a business plan",
      "A business plan is not a step in any of the lecture's lifecycle models."
     ],
     [
      "Select a team",
      "Selecting a team happens before the sprint, not in a stage of it."
     ],
     [
      "Get feedback from users",
      "Correct. In the Google Design Sprint (Unpack → Sketch → Decide → Prototype → Test, then iterate), Test comes right after Prototype: the prototype goes in front of real users to get their feedback for the next round. Google's user-centered process ends the same way: \"Evaluate: test with real users\" (L2)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27"
   },
   {
    "q": "A prototype receives negative feedback from users. What should the design team do?",
    "o": [
     [
      "Stop the project permanently",
      "Negative feedback on a prototype is normal; it is input for the next iteration, not a reason to cancel (L2)."
     ],
     [
      "Release it without changes",
      "That skips the point of testing: you would ship something users already showed does not work for them."
     ],
     [
      "Ignore the feedback",
      "That goes against user-centered design, which takes users' needs into account at every step (L2)."
     ],
     [
      "Improve the prototype based on feedback",
      "Correct. Design is iterative: the Design Sprint goes Unpack → Sketch → Decide → Prototype → Test, then iterate, and Joyner's lifecycle (need finding, design alternatives, prototyping, evaluation) is also a loop. Negative feedback is what the next round uses to fix the design (L2)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which of the following is an example of user-centered design?",
    "o": [
     [
      "Designing according to users' needs and abilities",
      "Correct. Lecture 2 defines user-centered design as design that takes the user's needs into consideration at every step, and says the simple lifecycle model (requirements, alternatives, prototype, evaluate) exemplifies it (L2, User-centered design)."
     ],
     [
      "Copying another company's product",
      "This starts from a competitor's product, not from your own users, whose needs may be different."
     ],
     [
      "Designing without testing",
      "User-centered design depends on evaluating with users; skipping testing never checks the design against them (L2)."
     ],
     [
      "Designing according to the developer's personal preferences",
      "The opposite: it puts the developer, not the user, at the center."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Why should designers investigate a problem before creating a solution?",
    "o": [
     [
      "To reduce the number of users",
      "Research is for understanding users, not cutting them down; many products are for \"everybody\" (L2)."
     ],
     [
      "To finish the project immediately",
      "Investigating adds a step at the start; it saves rework later but does not finish anything immediately."
     ],
     [
      "To ensure they solve the correct problem",
      "Correct. Lecture 2: users rarely know what is possible, so explore the problem space, investigate who the users are, and investigate user activities to see what can be improved. Otherwise you can build a good solution to the wrong problem. The sprint starts with Unpack and Joyner's cycle with need finding for the same reason (L2, What are the users' needs?)."
     ],
     [
      "To avoid testing",
      "Research does not replace testing; the cycle still ends with Test/Evaluate and iterates (L2)."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27"
   },
   {
    "q": "A design team has several ideas but limited time and resources. What should it do?",
    "o": [
     [
      "Ignore user requirements",
      "Requirements are the criteria for choosing; ignoring them leaves nothing to choose by (L2)."
     ],
     [
      "Select the most suitable ideas based on requirements",
      "Correct. Lecture 2, \"How to choose among alternatives\": judge ideas by technical feasibility, evaluation with users or peers (prototypes, not static documentation), and quality thresholds, where usability and user experience goals give the criteria. That is the sprint's Decide step (L2)."
     ],
     [
      "Develop every idea",
      "Impossible with limited time and resources, and it skips choosing among alternatives (L2)."
     ],
     [
      "Stop collecting information",
      "Choosing well needs more information, such as evaluation with users or peers (L2)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27"
   },
   {
    "q": "What is the main goal of Google Design Sprints?",
    "o": [
     [
      "To increase paperwork",
      "The sprint moves from sketches straight to a prototype; L2 also says to use prototypes, not static documentation."
     ],
     [
      "To avoid customer feedback",
      "The last step, Test, exists to get user feedback (L2)."
     ],
     [
      "To eliminate teamwork",
      "Sketching and deciding are team activities; nothing in the model removes teamwork."
     ],
     [
      "To develop and test solutions quickly",
      "Correct. Lecture 2's Google Design Sprint (Knapp et al., 2016) is a loop: Unpack → Sketch → Decide → Prototype → Test, then iterate. It goes from a problem to a tested prototype, and a sprint is short (five days in Knapp et al.) (L2)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27"
   },
   {
    "q": "A team realizes that its original understanding of a problem was incorrect after conducting user research. What should it do?",
    "o": [
     [
      "Reconsider the problem and adjust its direction",
      "Correct. Interaction design is iterative: discover requirements, design, prototype, evaluate, and go back when something is wrong. User research exists to work with users rather than guess, so a wrong understanding is fixed before designing (L2, Four basic activities; double diamond: Discover then Define)."
     ],
     [
      "Ignore the research results",
      "Research is done to replace guessing with what users really need; ignoring it wastes it (L2)."
     ],
     [
      "Release the product immediately",
      "Releasing a product built on a wrong understanding solves the wrong problem (L2)."
     ],
     [
      "Continue with the original plan",
      "The original plan is the one research just showed to be wrong (L2)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "A company releases a new application and collects user reviews to identify remaining problems. What is the purpose?",
    "o": [
     [
      "To understand how the product performs in real use",
      "Correct. This is post-launch research, user research by \"When\": after release it asks \"Did we succeed? Does the system meet user needs?\" (L2, Types of user research by WHEN)."
     ],
     [
      "To avoid future development",
      "Backwards: reviews find problems to fix in the next version (L2)."
     ],
     [
      "To remove all application features",
      "Reviews find what to fix, not features to delete (L2)."
     ],
     [
      "To stop communicating with customers",
      "Collecting reviews is communicating with customers (L2)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27 (set 2 and re-sit)"
   },
   {
    "q": "What is the main advantage of exploring several possible solutions before choosing one?",
    "o": [
     [
      "It reduces creativity",
      "Backwards: alternatives come from flair, creativity and cross-fertilization of ideas (L2)."
     ],
     [
      "It helps designers compare different approaches",
      "Correct. Generating alternatives and choosing between them is key: humans tend to stick with what works, and considering alternatives helps identify better designs (L2, How to generate alternatives; L8, Design alternatives)."
     ],
     [
      "It eliminates the need for users",
      "Users are still needed to evaluate and choose among the alternatives (L2, How to choose)."
     ],
     [
      "It guarantees that the first idea will work",
      "Nothing guarantees the first idea; that is why you compare several (L2)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "Is Google Design Sprint an iterative process?",
    "o": [
     [
      "Only during Test",
      "The whole cycle repeats, not just Test (L2)."
     ],
     [
      "Only during Sketch",
      "The whole cycle repeats, not just Sketch (L2)."
     ],
     [
      "No",
      "The slide's cycle is labelled \"Iterate\" (L2)."
     ],
     [
      "Yes",
      "Correct. The Google Design Sprint slide shows the five steps (Unpack, Sketch, Decide, Prototype, Test) and a cycle labelled \"Iterate\" that goes back through all of them (L2)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "What happens during the Sketch stage?",
    "o": [
     [
      "Testing solutions",
      "Testing is the last step, Test (L2)."
     ],
     [
      "Generating and drawing ideas",
      "Correct. Google Design Sprint: Unpack → Sketch → Decide → Prototype → Test. In Sketch the team generates possible solutions and draws them; Decide then picks one (L2, Google Design Sprints; Knapp et al.)."
     ],
     [
      "Collecting final feedback",
      "Feedback is collected in Test (L2)."
     ],
     [
      "Launching the product",
      "Launching is not a sprint step (L2)."
     ]
    ],
    "a": 1,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "What is created during the Prototype stage?",
    "o": [
     [
      "A final commercial product",
      "A prototype is an approximation, not the final product (L8)."
     ],
     [
      "A marketing campaign",
      "Not a sprint step (L2)."
     ],
     [
      "A business report",
      "Not a sprint step (L2)."
     ],
     [
      "A working model of the proposed solution",
      "Correct. A prototype is \"rapidly creating an approximation of a design so that you can quickly get feedback\" (L8). In the sprint, Prototype builds a model of the idea chosen in Decide, which Test puts in front of users (L2)."
     ]
    ],
    "a": 3,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "What does iteration mean in the design process?",
    "o": [
     [
      "Using only one design idea",
      "Settling on one idea too early is one of Joyner's biggest mistakes (L8)."
     ],
     [
      "Finishing the project without testing",
      "Evaluation is part of every cycle (L2)."
     ],
     [
      "Avoiding changes",
      "Iteration is about changing the design with feedback (L2)."
     ],
     [
      "Repeating and improving a design based on feedback",
      "Correct. The lifecycle model and Joyner's design life cycle are iterative: design, prototype, evaluate, and repeat with what you learned. Klemmer: a prototype is about feedback and iteration (L2, L8)."
     ]
    ],
    "a": 3,
    "src": "Midterm re-sit 2026/27"
   }
  ],
  "3": [
   {
    "q": "Recognizing a familiar face is an example of:",
    "o": [
     [
      "Planning",
      "Planning is reflective cognition: thinking about what to do and the consequences (L4). Recognizing a face is fast and automatic."
     ],
     [
      "Problem-solving",
      "Problem-solving is reflective cognition too (L4). There is no problem to solve when you recognize a face."
     ],
     [
      "Perception",
      "Correct. Perception is how information is acquired from the world and transformed into experiences (L3). Seeing a face and recognizing it as someone you know starts there. L4 also uses this example for memory, but memory is not an option here."
     ],
     [
      "Decision-making",
      "Decision-making means choosing between options (L4). Recognizing a face involves no choice."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which of the following is a cognitive process?",
    "o": [
     [
      "Attention",
      "Correct. Lecture 3's cognitive processes: attention, perception, memory, learning, reading/speaking/listening, and problem-solving/planning/reasoning/decision-making. Attention is the first (L3, Cognitive processes)."
     ],
     [
      "Respiration",
      "Respiration is a body (physiological) process, not a mental one."
     ],
     [
      "Blood circulation",
      "Blood circulation is a body process, not a mental one."
     ],
     [
      "Digestion",
      "Digestion is a body process, not a mental one."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27"
   },
   {
    "q": "What is attention?",
    "o": [
     [
      "Making decisions",
      "Making decisions is a different process, with problem-solving, planning and reasoning (L3, L4)."
     ],
     [
      "Storing information",
      "Storing information is memory (L4)."
     ],
     [
      "Forgetting information",
      "Forgetting is a memory failure, not attention (L4)."
     ],
     [
      "Focusing on specific information",
      "Correct. Lecture 3: attention allows us to focus on information that is relevant to what we are doing (L3, Attention)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Choosing the correct answer in an exam involves:",
    "o": [
     [
      "Decision-making",
      "Correct. The sixth cognitive process in Lecture 3 is problem-solving, planning, reasoning and decision-making. Choosing an answer means weighing the options and picking one, which L4 describes as reflective cognition (L3, L4)."
     ],
     [
      "Sleeping",
      "Sleeping is a body state, not a cognitive process."
     ],
     [
      "Respiration",
      "Respiration is a body process, not a cognitive one."
     ],
     [
      "Digestion",
      "Digestion is a body process, not a cognitive one."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which of the following is NOT a cognitive process?",
    "o": [
     [
      "Digestion",
      "Correct. Lecture 3's cognitive processes are attention, perception, memory, learning, reading/speaking/listening, and problem-solving/planning/reasoning/decision-making. Digestion is not on the list; it is a body process (L3, Cognitive processes)."
     ],
     [
      "Learning",
      "Learning is a cognitive process, number 4 in the list (L3)."
     ],
     [
      "Attention",
      "Attention is a cognitive process, number 1 in the list (L3)."
     ],
     [
      "Memory",
      "Memory is a cognitive process, number 3 in the list (L3)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Listening carefully to a teacher involves:",
    "o": [
     [
      "Planning only",
      "Planning is reflective cognition, a different process (L3, L4)."
     ],
     [
      "Digestion and respiration",
      "These are body functions, not cognitive processes (L3)."
     ],
     [
      "Attention and listening",
      "Correct. Attention lets us focus on information relevant to what we are doing, through audio and/or visual senses (L3), and listening is one of the cognitive processes: \"reading, speaking and listening\" (L3)."
     ],
     [
      "Memory only",
      "Memory helps later, but listening carefully needs attention and listening, not \"only\" memory (L3)."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27 (set 2)"
   }
  ],
  "4": [
   {
    "q": "Decision-making means:",
    "o": [
     [
      "Memorizing words",
      "Memorizing words is memory and learning, separate cognitive processes (L3, L4)."
     ],
     [
      "Choosing between different options",
      "Correct. Decision-making is in the reflective-cognition group with problem-solving, planning and reasoning: thinking about what to do, what the options are, and the consequences, then choosing one (L4, Problem-solving, planning, reasoning, and decision-making)."
     ],
     [
      "Forgetting information",
      "Forgetting is a limitation of memory, not a way of deciding (L4)."
     ],
     [
      "Ignoring problems",
      "Ignoring problems is the opposite of problem-solving and decision-making."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Reasoning involves:",
    "o": [
     [
      "Running",
      "Running is a physical activity, not a cognitive process."
     ],
     [
      "Sleeping",
      "Sleeping is a body state; you do not reason while asleep."
     ],
     [
      "Hearing",
      "Hearing is perception through the senses: it takes information in, while reasoning works with it (L3)."
     ],
     [
      "Thinking logically",
      "Correct. Reasoning is in the group problem-solving, planning, reasoning and decision-making, which involve reflective cognition: thinking about what to do, what the options are, and the consequences (L3, L4). The notes do not define reasoning on its own; \"thinking logically\" is its standard meaning."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which of the following includes higher-level thinking skills?",
    "o": [
     [
      "Running, walking and jumping",
      "Physical movement, not thinking."
     ],
     [
      "Hearing, smelling and tasting",
      "These are the senses, which belong to perception: taking information in, not higher-level thinking (L3)."
     ],
     [
      "Problem-solving, planning and reasoning",
      "Correct. Lecture 4: problem-solving, planning, reasoning and decision-making all involve reflective cognition, thinking about what to do, what the options are, and the consequences. They are conscious processes, often using discussion and artifacts such as maps, books, pen and paper (L4)."
     ],
     [
      "Eating, drinking and sleeping",
      "Basic body functions, not cognitive processes."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which of the following follows the slide's recommendation?",
    "o": [
     [
      "7 tabs on a website",
      "Correct. Miller's (1956) 7 ± 2: immediate memory is very limited, and this has been applied in interaction design when deciding how many options to display. The slide asks whether to place only 7 tabs on the top of a website page; only 7 is within 7 ± 2 (L4)."
     ],
     [
      "15 menu options",
      "15 is far above 9, the top of 7 ± 2 (L4)."
     ],
     [
      "20 bullets in a list",
      "The slide asks about no more than 7 bullets; 20 is almost three times that (L4)."
     ],
     [
      "12 toolbar icons",
      "The slide asks about only 7 icons on a toolbar; 12 is above even 9 (L4)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Why should designers avoid presenting too many options at once?",
    "o": [
     [
      "To increase confusion",
      "Backwards: too many options is what causes confusion (L4)."
     ],
     [
      "To hide information",
      "Showing fewer options at once is about load, not about hiding information (L4)."
     ],
     [
      "To reduce cognitive overload",
      "Correct. Memory is limited (Miller's 7 ± 2), and the design implications say to reduce cognitive load and avoid long, complicated procedures. Fewer options at once means less to hold in mind (L4, Memory, Design implications)."
     ],
     [
      "To make the interface more complicated",
      "Backwards: the goal is a simpler interface (L4)."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "A pull-down menu is also known as a:",
    "o": [
     [
      "Drop-down menu",
      "Correct. A pull-down menu opens a list of items under its title: the same thing as a drop-down menu. Lecture 4 asks whether to \"place only 7 items on a pull down menu\" (L4, The problem with the classic 7 ± 2)."
     ],
     [
      "Text box",
      "A text box is a field you type in, not a menu (L9, Form design guidelines)."
     ],
     [
      "Toolbar",
      "A toolbar is a row of icons; the slide lists it separately (\"display only 7 icons on a tool bar\") (L4)."
     ],
     [
      "Search engine",
      "A search engine is a tool for finding information, not a menu."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "Reasoning involves:",
    "o": [
     [
      "Physical movement",
      "Movement is not a cognitive process (L3, Cognitive processes)."
     ],
     [
      "Hearing sounds only",
      "Hearing is perception/listening, not reasoning (L3, L4)."
     ],
     [
      "Sleeping deeply",
      "Sleep is not a cognitive process (L3)."
     ],
     [
      "Thinking logically",
      "Correct. Problem-solving, planning, reasoning and decision-making are reflective cognition: thinking about what to do, the options and the consequences. Reasoning is thinking logically (L4)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "A designer places 10 bullets in one list. According to the slide, what should the designer do?",
    "o": [
     [
      "Increase them to 15",
      "Backwards: more bullets means more load (L4)."
     ],
     [
      "Reduce the number to no more than 7",
      "Correct. The slide lists the 7-item rule from Miller's 7 ± 2: \"Have no more than 7 bullets in a list\" (L4, The problem with the classic 7 ± 2)."
     ],
     [
      "Remove the list completely",
      "The rule limits the list; it does not remove it (L4)."
     ],
     [
      "Keep all 10",
      "10 is more than the slide's 7 (L4)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "What is reflective cognition?",
    "o": [
     [
      "Sleeping and resting",
      "Rest is not cognition (L3)."
     ],
     [
      "Performing automatic movements",
      "Automatic actions are the opposite of reflective thinking (L4)."
     ],
     [
      "Thinking carefully about actions and their consequences",
      "Correct. Problem-solving, planning, reasoning and decision-making all involve reflective cognition: thinking about what to do, what the options are, and the consequences (L4)."
     ],
     [
      "Receiving sounds",
      "Receiving sounds is perception/listening (L3, L4)."
     ]
    ],
    "a": 2,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "How many options should ideally be presented on a menu according to the slide?",
    "o": [
     [
      "10",
      "More than the 7 on the slide (L4)."
     ],
     [
      "5",
      "The slide's number is 7; 5 is only the lower end of 7 ± 2 (L4)."
     ],
     [
      "3",
      "Not on the slide (L4)."
     ],
     [
      "7",
      "Correct. Miller (1956): immediate memory holds 7 ± 2 items. The slide applies it: \"Present only 7 options on a menu\" (L4)."
     ]
    ],
    "a": 3,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "Which statement best summarizes the slide?",
    "o": [
     [
      "Websites should have only 2 tabs.",
      "The slide says 7 tabs, not 2 (L4)."
     ],
     [
      "Designers should limit different interface elements to around 7 items.",
      "Correct. The slide \"When creating an interface, should the designer…\" applies 7 to every element: 7 options on a menu, 7 icons on a tool bar, 7 bullets in a list, 7 items on a pull-down menu, 7 tabs on a website (L4)."
     ],
     [
      "Toolbars should not contain icons.",
      "The slide limits icons on a tool bar to 7; it does not remove them (L4)."
     ],
     [
      "Interfaces should contain as many options as possible.",
      "Backwards: the slide limits options (L4)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27 (set 2)"
   },
   {
    "q": "When creating an interface, what does the Rule of 7 suggest?",
    "o": [
     [
      "Display 10 options",
      "More than 7 (L4)."
     ],
     [
      "Display 5 options",
      "The rule's number is 7 (L4)."
     ],
     [
      "Display 7 options",
      "Correct. Miller's 7 ± 2: immediate memory holds about 7 items, applied as \"Present only 7 options on a menu\" (L4)."
     ],
     [
      "Display unlimited options",
      "Backwards: the rule limits options (L4)."
     ]
    ],
    "a": 2,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "Which process allows us to store and recall information?",
    "o": [
     [
      "Speaking",
      "Speaking is part of reading, speaking and listening (L4)."
     ],
     [
      "Attention",
      "Attention selects what to focus on (L3)."
     ],
     [
      "Memory",
      "Correct. Memory involves recalling various kinds of knowledge: we first encode and then retrieve it (L4)."
     ],
     [
      "Perception",
      "Perception turns information from the world into experiences (L3)."
     ]
    ],
    "a": 2,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "Decision-making means:",
    "o": [
     [
      "Avoiding problems",
      "Decisions face problems; they do not avoid them (L4)."
     ],
     [
      "Choosing the best option",
      "Correct. Decision-making is reflective cognition: thinking about the options and consequences, weighing up alternatives, and deciding which is the best option (L4)."
     ],
     [
      "Ignoring alternatives",
      "Backwards: decision-making weighs up alternatives (L4)."
     ],
     [
      "Collecting information only",
      "Collecting information comes before deciding; deciding is choosing (L4)."
     ]
    ],
    "a": 1,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "If a menu contains 7 options, it follows which recommendation in the slide?",
    "o": [
     [
      "Rule of 3",
      "Not on the slide (L4)."
     ],
     [
      "Rule of 7",
      "Correct. Lecture 4's slide applies Miller's 7 ± 2: \"Present only 7 options on a menu\". Seven options follows the rule of 7 (L4)."
     ],
     [
      "Rule of 10",
      "Not on the slide (L4)."
     ],
     [
      "Rule of 5",
      "Not on the slide; 5 is only the lower end of 7 ± 2 (L4)."
     ]
    ],
    "a": 1,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "Learning is the process of:",
    "o": [
     [
      "Sleeping",
      "Not a cognitive process (L3)."
     ],
     [
      "Ignoring information",
      "Backwards: learning takes information in (L4)."
     ],
     [
      "Losing information",
      "Backwards: that is forgetting (L4)."
     ],
     [
      "Acquiring new knowledge or skills",
      "Correct. Learning involves the accumulation of skills and knowledge, involving memory; it can be incidental or intentional (L4)."
     ]
    ],
    "a": 3,
    "src": "Midterm re-sit 2026/27"
   }
  ],
  "5": [
   {
    "q": "Which of the following is NOT a key factor in HCI?",
    "o": [
     [
      "Machine learning",
      "Correct. HCI is built around designing interactive products people can use: usability (L1), the user interface and the user experience (L5, UI Design vs UX Design). Machine learning is a separate field of computer science; a product may use it, but it is not a key factor of HCI."
     ],
     [
      "User interface (UI)",
      "UI is a core HCI factor: the look, feel and interactivity of a screen (L5, UI Design vs UX Design)."
     ],
     [
      "User experience (UX)",
      "UX is a core HCI factor: the user's overall experience with the product (L5, UI Design vs UX Design)."
     ],
     [
      "Usability",
      "Usability is a core HCI factor: easy to learn, effective to use, and an enjoyable experience (L1)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Which skill is mainly related to UX design?",
    "o": [
     [
      "User research",
      "Correct. Lecture 5's \"What skills do you need?\" table lists UX skills as user research, problem-solving, information architecture, user flows and journey maps, wireframing and usability testing (L5)."
     ],
     [
      "Visual design",
      "Visual design is a UI skill in the same table (L5)."
     ],
     [
      "Color theory",
      "Color theory is a UI skill in the same table (L5)."
     ],
     [
      "Layout and composition",
      "Layout and composition is a UI skill in the same table (L5)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27"
   },
   {
    "q": "What does UX stand for in HCI?",
    "o": [
     [
      "User Experience",
      "Correct. UX Design (User Experience) covers a user's overall experience with the product or website (L5, UI Design vs UX Design)."
     ],
     [
      "Unified Experience",
      "Not a term from the lectures; the U is User (L5)."
     ],
     [
      "Usability Examination",
      "Usability is a goal of design, but UX is User Experience (L5)."
     ],
     [
      "User Execution",
      "Not a term from the lectures (L5)."
     ]
    ],
    "a": 0,
    "src": "Midterm 2026/27 (set 2 and re-sit)"
   },
   {
    "q": "In HCI, what does UI stand for?",
    "o": [
     [
      "User Execution",
      "Not a term from the lectures (L5)."
     ],
     [
      "User Interface",
      "Correct. UI Design (User Interface) refers to the interactivity, look and feel of a product screen or web page (L5, UI Design vs UX Design)."
     ],
     [
      "Usability Examination",
      "Not a term from the lectures (L5)."
     ],
     [
      "Unified Experience",
      "Not a term from the lectures (L5)."
     ]
    ],
    "a": 1,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "What is the main advantage of online surveys in HCI research?",
    "o": [
     [
      "They eliminate the need for qualitative research",
      "Surveys give a broad view; interviews are still needed for deeper understanding (L5, L7)."
     ],
     [
      "They do not require data analysis",
      "Every method needs analysis (L5)."
     ],
     [
      "They allow researchers to reach a larger users",
      "Correct. Surveys are a powerful way to gather quick responses in a short time from a large number of users (a broad view); they are often done online and easily created (L5, Surveys)."
     ],
     [
      "They are more accurate than usability testing",
      "The lecture compares surveys by reach and cost, not accuracy; methods are combined, not ranked (L5)."
     ]
    ],
    "a": 2,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "How should different research methods be used in a project?",
    "o": [
     [
      "Randomly, without order",
      "The order matters: the tip says \"relevant order\" (L5)."
     ],
     [
      "In combination and in a relevant order",
      "Correct. General tips for research methods: different methods are not alternatives in a one-step process; use a combination of methods in a relevant order (L5, General tips)."
     ],
     [
      "Only one method should ever be used",
      "The tip says to combine methods (L5)."
     ],
     [
      "As alternatives in a single step process",
      "This is exactly what the tip says they are not (L5)."
     ]
    ],
    "a": 1,
    "src": "Midterm re-sit 2026/27"
   },
   {
    "q": "Which of the following is a UI design skill?",
    "o": [
     [
      "Usability testing",
      "Usability testing is a UX skill (\"wireframing and usability testing\") (L5)."
     ],
     [
      "Journey mapping",
      "User flows and journey maps are a UX skill (L5)."
     ],
     [
      "Typography",
      "Correct. The skills table: UI design needs visual design, color theory, typography, layout and composition, design systems and tools like Figma (L5, What skills do you need?)."
     ],
     [
      "User research",
      "User research is the first UX skill in the table (L5)."
     ]
    ],
    "a": 2,
    "src": "Midterm re-sit 2026/27"
   }
  ],
  "6": [
   {
    "q": "What is the best way to ensure a survey collects accurate user feedback in HCI?",
    "o": [
     [
      "Only ask open-ended questions",
      "The lecture says to leave potentially open-ended questions open, not to make every question open. It also recommends ranges and levels of agreement (L6, Be Expressive, Be Unbiased)."
     ],
     [
      "Use clear and unbiased wording in questions",
      "Correct. Lecture 6 gives six principles for good survey questions: Clear, Concise, Specific, Expressive, Unbiased, Usable. Clear and unbiased wording is two of them: label scales, no overlapping ranges, and no leading questions (L6, Six principles)."
     ],
     [
      "Make all questions mandatory",
      "Making questions mandatory is not one of the six principles. Forcing answers makes people quit or guess (general survey practice, not in the slides)."
     ],
     [
      "Ask technical questions that users may not understand",
      "This breaks Be Concise: ask questions in plain language. Questions users do not understand give inaccurate answers (L6, Be Concise)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27"
   },
   {
    "q": "Yes/No questions in surveys provide detailed insights into user opinions.",
    "o": [
     [
      "True",
      "Yes/no answers are what the lecture tells you to replace with ranges, because they give no detail (L6, Be Expressive)."
     ],
     [
      "False",
      "Correct. Be Expressive: use ranges instead of yes/no questions, and give levels of frequency or agreement. A yes/no answer gives no detail (L6)."
     ]
    ],
    "a": 1,
    "src": "Midterm 2026/27 (set 2)"
   }
  ]
 }
};

// Final 2026/27 (the paper itself is the first exam in hci.js): its questions filed under their lectures
for (const [n, qs] of Object.entries({
 "1": [
  {
   "q": "\"HCI focuses only on computers and does not include other forms of information technology.\"",
   "o": [
    [
     "True",
     "The word \"only\" is the trap: HCI was initially concerned with computers, but it now covers almost all forms of information technology design (L1)."
    ],
    [
     "False",
     "Correct. HCI started with computers but has since expanded to cover almost all forms of information technology design (L1, What is HCI?)."
    ]
   ],
   "a": 1,
   "src": "Exam 2026/27"
  },
  {
   "q": "\"Industrial design belongs to the Human field.\"",
   "o": [
    [
     "True",
     "Correct. In the lecture's pie chart, the Human part holds communication theory, industrial design, social science, cognitive psychology and human factors (L1, The three parts of HCI)."
    ],
    [
     "False",
     "The pie chart puts industrial design under Human. Computer holds computer graphics, operating systems and programming languages; Interaction holds interaction design (L1)."
    ]
   ],
   "a": 0,
   "src": "Exam 2026/27"
  },
  {
   "q": "\"Effective interaction design requires understanding who the target users are before optimizing the product.\"",
   "o": [
    [
     "True",
     "Correct. The design considerations start with who the users are, what they do and where; then the interactions are optimized to match their activities and needs (L1, Design considerations)."
    ],
    [
     "False",
     "You cannot match users' needs before knowing who they are: it is the first design consideration (L1)."
    ]
   ],
   "a": 0,
   "src": "Exam 2026/27"
  }
 ],
 "2": [
  {
   "q": "\"Designers should only come up with a single design idea rather than designing alternatives.\"",
   "o": [
    [
     "True",
     "The opposite: \"generating alternatives and choosing between them is key\" (L2). Settling on one idea early is a known design mistake (L8)."
    ],
    [
     "False",
     "Correct. Designing alternatives is one of the four basic activities, and \"generating alternatives and choosing between them is key\" (L2)."
    ]
   ],
   "a": 1,
   "src": "Exam 2026/27"
  },
  {
   "q": "\"Prototyping is done before discovering any user requirements.\"",
   "o": [
    [
     "True",
     "Prototyping is the third activity. Discovering requirements is the first (L2, Four basic activities)."
    ],
    [
     "False",
     "Correct. The order of the four activities: discover requirements, design alternatives, prototype them, evaluate (L2, Four basic activities)."
    ]
   ],
   "a": 1,
   "src": "Exam 2026/27"
  },
  {
   "q": "How can existing secondary research help a project?",
   "o": [
    [
     "It increases project costs",
     "It is usually cheap: the data already exists (L5, Primary vs secondary)."
    ],
    [
     "It replaces the entire design process",
     "It is one kind of research at the start. Design, prototyping and evaluation still follow (L2)."
    ],
    [
     "It saves time and effort",
     "Correct. Secondary research \"saves effort and time and backs up primary findings\", because someone else already did it (L2, Types of user research by WHO)."
    ],
    [
     "It delays primary research",
     "It comes early and helps you plan and support the primary research (L2)."
    ]
   ],
   "a": 2,
   "src": "Exam 2026/27"
  }
 ],
 "3": [
  {
   "q": "\"Activities such as thinking, remembering, and learning are examples of cognition.\"",
   "o": [
    [
     "True",
     "Correct. Cognition covers thinking, remembering, learning, daydreaming, decision-making, seeing, reading, talking and writing (L3, What is cognition?)."
    ],
    [
     "False",
     "All three are in the lecture's own list of what cognition covers (L3, What is cognition?)."
    ]
   ],
   "a": 0,
   "src": "Exam 2026/27"
  },
  {
   "q": "\"Color is recommended as one way to structure information and capture users' attention on an interface.\"",
   "o": [
    [
     "True",
     "Correct. The design recommendation for attention: structure the information to capture users' attention, for example with perceptual boundaries (windows) and colors (L3, Attention)."
    ],
    [
     "False",
     "The lecture names colors, with perceptual boundaries (windows), as ways to capture users' attention (L3, Attention)."
    ]
   ],
   "a": 0,
   "src": "Exam 2026/27"
  },
  {
   "q": "\"Attention involves only the visual sense and does not apply to audio information.\"",
   "o": [
    [
     "True",
     "The slide says \"audio and/or visual senses\", so audio counts too (L3, Attention)."
    ],
    [
     "False",
     "Correct. Attention involves audio and/or visual senses (L3, Attention)."
    ]
   ],
   "a": 1,
   "src": "Exam 2026/27"
  },
  {
   "q": "\"Icons should be designed so they are easy to distinguish and read.\"",
   "o": [
    [
     "True",
     "Correct. It is one of the implications of perception: text should be legible, and icons should be easy to distinguish and read (L3, Perception)."
    ],
    [
     "False",
     "This is the slide's sentence, word for word, under perception (L3)."
    ]
   ],
   "a": 0,
   "src": "Exam 2026/27"
  }
 ],
 "4": [
  {
   "q": "\"Problem-solving, planning, reasoning, and decision-making all involve reflective cognition.\"",
   "o": [
    [
     "True",
     "Correct. The slide says all these processes involve reflective cognition: thinking about what to do, what the options are, and the consequences (L4)."
    ],
    [
     "False",
     "This is the first line of the slide on these four processes (L4, Problem-solving, planning, reasoning, and decision-making)."
    ]
   ],
   "a": 0,
   "src": "Exam 2026/27"
  },
  {
   "q": "\"Toolbars must never display more than 7 icons according to best practices in interaction design.\"",
   "o": [
    [
     "True",
     "About 7 items is a helpful guide, not a strict law. The lecture itself questions the rule, and toolbar icons are seen, not remembered (L4)."
    ],
    [
     "False",
     "Correct. \"Must never\" is too strong. The slide \"The problem with the classic 7 ± 2\" only asks whether a tool bar should have 7 icons, and whether that is a good use of the theory. Miller's limit is about what people remember; the icons on a toolbar are in front of the eyes, so users recognize them and do not need to recall them (L4)."
    ]
   ],
   "a": 1,
   "src": "Exam 2026/27"
  }
 ],
 "5": [
  {
   "q": "\"One key disadvantage of secondary research is that the data may be too old or not specific enough for your needs.\"",
   "o": [
    [
     "True",
     "Correct. This is the drawback row of the comparison table: secondary data can be too old or not specific enough (L5, Primary vs secondary research)."
    ],
    [
     "False",
     "It is the exact drawback in the lecture's table. The good side of secondary research is that it is usually cheap and quick (L5)."
    ]
   ],
   "a": 0,
   "src": "Exam 2026/27"
  },
  {
   "q": "\"Surveys are typically difficult to create and are rarely conducted online.\"",
   "o": [
    [
     "True",
     "Both halves are wrong: the slide says surveys are often done online and easily created (L5, Surveys)."
    ],
    [
     "False",
     "Correct. Surveys are often done online and are easily created. They are also one of the cheapest methods (L5, Surveys)."
    ]
   ],
   "a": 1,
   "src": "Exam 2026/27"
  }
 ],
 "7": [
  {
   "q": "According to Joyner, interviews should focus on how many Ws?",
   "o": [
    [
     "3 Ws",
     "Three is too few. The list is who, what, where, when, why and how (L7)."
    ],
    [
     "4 Ws",
     "Four is too few. The list is who, what, where, when, why and how (L7)."
    ],
    [
     "5 Ws",
     "The common trap: five words start with W, but the lecture counts \"how\" too, which makes six (L7)."
    ],
    [
     "6 Ws",
     "Correct. Joyner: focus on the 6 Ws: who, what, where, when, why and how (L7, Interviews)."
    ]
   ],
   "a": 3,
   "src": "Exam 2026/27"
  }
 ],
 "9": [
  {
   "q": "\"Progress bars show both where users currently are and what is left to do in a process.\"",
   "o": [
    [
     "True",
     "Correct. Progress bars show where users are and what is left, for a predefined path. Breadcrumbs show only where they are (L9, Form design guidelines)."
    ],
    [
     "False",
     "It is the lecture's sentence about progress bars. Breadcrumbs are the ones that show only where users are (L9)."
    ]
   ],
   "a": 0,
   "src": "Exam 2026/27"
  },
  {
   "q": "\"Designers generally start with high-fidelity prototypes at the beginning of the design process and move to low-fidelity prototypes later.\"",
   "o": [
    [
     "True",
     "The order is reversed. Hi-fi is not possible at the beginning because many details have not been decided yet (L9)."
    ],
    [
     "False",
     "Correct. Reversed: start with lo-fi, and move to hi-fi as the design proceeds (L9, Prototypes and fidelity)."
    ]
   ],
   "a": 1,
   "src": "Exam 2026/27"
  },
  {
   "q": "What is a wireframe?",
   "o": [
    [
     "A final design of a website",
     "A wireframe comes early and has no colors or fonts. The final look belongs to hi-fi (L9)."
    ],
    [
     "A schematic representation of the basic screen structure",
     "Correct. A wireframe is a schematic for the basic outline of a screen: lines, basic shapes and some text, with no colors or font styles (L9, Wireframes)."
    ],
    [
     "A programming language",
     "It is a drawing, made on paper or in a tool like Figma. Nothing is programmed (L9)."
    ],
    [
     "A database model",
     "It shows a screen, not how data is stored (L9)."
    ]
   ],
   "a": 1,
   "src": "Exam 2026/27"
  }
 ],
 "10": [
  {
   "q": "Why should alert messages have a consistent design?",
   "o": [
    [
     "To make the website confusing",
     "The opposite: changing the look of alerts is what confuses users (L10)."
    ],
    [
     "To reduce website speed",
     "Consistency is about recognition. It has nothing to do with speed (L10)."
    ],
    [
     "To avoid confusing users",
     "Correct. Alert messages are consistent across the whole site: do not change their color, style or placement, so users recognize them at once (L10, Forms)."
    ],
    [
     "To change the website layout",
     "A consistent alert keeps its style and place; it does not change the layout (L10)."
    ]
   ],
   "a": 2,
   "src": "Exam 2026/27"
  }
 ]
})) PAPERS.hci.quiz[n] = (PAPERS.hci.quiz[n] || []).concat(qs);
