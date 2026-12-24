// Computer Architecture: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.arch = {
 "id": "arch",
 "name": "Computer Architecture",
 "short": "Computer Arch",
 "code": "CS220 (older: IT310)",
 "by": "Dr. Ahmed Ibrahim, Dr. Lamia Hassaan",
 "lectures": [
  {
   "n": 1,
   "title": "Introduction: Architecture, Organization, Structure and Function",
   "notes": [
    {
     "h": "Course map and what this chapter answers",
     "pts": [
      "The course follows the book <b>Computer Organization and Architecture</b> (William Stallings, 9th edition).",
      "<b>Topics on the first slide:</b> (1) Introduction (2) Computer evolution and performance (3) Computer function and interconnection (4) Instruction sets: characteristics, functions and addressing modes (5) Internal memory (6) Cache memory (7) External storage (8) Input/output (9) Computer arithmetic (10) Operating system (11) Micro-programmed control.",
      "<b>Older slides:</b> the older list has 14 topics. It puts cache before internal memory and adds processor structure and function and an introduction to assembly language.",
      "This chapter answers three questions: what is the difference between <b>architecture and organization</b>, what is the difference between <b>structure and function</b>, and what are the parts of the computer, the CPU and the control unit."
     ]
    },
    {
     "h": "Computer architecture",
     "pts": [
      "<b>Architecture</b> is those attributes of a system <b>visible to the programmer</b>: those that have a <b>direct impact on the logical execution of a program</b>.",
      "<b>Architectural attributes include</b> (learn the four): <b>instruction set</b>, <b>number of bits used for data representation</b>, <b>I/O mechanisms</b>, <b>addressing techniques</b>.",
      "The question to ask is <b>what</b>: does the machine offer this feature? Example: <b>is there a multiply instruction?</b>",
      "You met this in assembly: the instruction names, register sizes and addressing modes you write are architecture, because changing them changes your program ‡."
     ]
    },
    {
     "h": "Computer organization",
     "pts": [
      "<b>Organization</b> is the <b>operational units and their interconnections</b> that <b>realize the architectural specifications</b> (how features are implemented).",
      "<b>Organizational attributes include:</b> <b>control signals</b>, <b>interfaces between the computer and peripherals</b>, <b>memory technology</b>.",
      "<b>Older slides:</b> organizational attributes are those <b>hardware details transparent to the programmer</b>. \"Transparent\" here means hidden: the programmer does not see them.",
      "The question to ask is <b>how</b>. Example: <b>is there a hardware multiply unit, or is it done by repeated addition?</b>"
     ],
     "fig": [
      "ac-1-layers"
     ],
     "figAt": {
      "ac-1-layers": 3
     },
     "figH": {
      "ac-1-layers": "Change one thing: does the programmer notice?"
     }
    },
    {
     "h": "Architecture against organization, and the multiply example",
     "pts": [
      "<b>Multiply example (older slides, longer version):</b> that a multiply instruction <b>is available</b> is a computer <b>architecture</b> issue. <b>How that multiply is implemented</b> is a computer <b>organization</b> issue: a special hardware multiply unit, or repeated use of addition.",
      "Worked view: a program needs 6 × 4. On machine A a multiply unit gives 24; on machine B the hardware computes 6 + 6 + 6 + 6 = 24. The program and the result are the same (same architecture); the inside and the speed differ (different organization) ‡.",
      "<b>Exam trap:</b> papers swap the two definitions. \"Visible to the programmer\" always goes with <b>architecture</b>."
     ],
     "table": [
      [
       "Point",
       "Architecture",
       "Organization"
      ],
      [
       "Is",
       "Attributes visible to the programmer",
       "Operational units and their interconnections"
      ],
      [
       "Relation",
       "The specification",
       "Realizes the specification"
      ],
      [
       "Question",
       "What does it offer?",
       "How is it implemented?"
      ],
      [
       "Attributes",
       "Instruction set, number of bits for data, I/O mechanisms, addressing techniques",
       "Control signals, interfaces to peripherals, memory technology"
      ],
      [
       "Multiply",
       "Is there a multiply instruction?",
       "Hardware multiply unit or repeated addition?"
      ]
     ],
     "fig": [
      "ac-1-multiply"
     ],
     "figAt": {
      "ac-1-multiply": 1
     },
     "figH": {
      "ac-1-multiply": "One multiply instruction, two machines"
     }
    },
    {
     "h": "Families of computers: one architecture, many organizations",
     "pts": [
      "All the <b>Intel x86</b> family share the same basic architecture.",
      "The <b>IBM System/370</b> family share the same basic architecture.",
      "This gives <b>code compatibility</b>: a program written for one member can run on another member of the family ‡.",
      "<b>Organization differs between different versions.</b> So a newer model can be faster while old programs still run ‡."
     ]
    },
    {
     "h": "Structure and function",
     "pts": [
      "Modern computers contain <b>millions of electronic components</b>. To describe them we see them as <b>a set of layers or levels of interrelated subsystems</b> (a hierarchy).",
      "Each level consists of <b>a set of components and their inter-relationships</b>.",
      "At each level the designer is concerned with two things. <b>Structure</b> is the <b>way in which components relate to each other</b>.",
      "<b>Function</b> is the <b>operation of each individual component as part of the structure</b>.",
      "Memory hook: structure = how the parts are <b>connected</b>; function = what each part <b>does</b>."
     ]
    },
    {
     "h": "The four basic functions of a computer",
     "pts": [
      "The four are: <b>data processing, data storage, data movement, control</b>. The first three are the work; control manages them.",
      "<b>Functional view (figure):</b> four ovals. <b>Data movement apparatus</b> on top, joined to the <b>operating environment (source and destination of data)</b>; the <b>control mechanism</b> in the centre; the <b>data storage facility</b> and the <b>data processing facility</b> below it. Arrows go both ways on every link.",
      "In the figure every path passes the <b>control mechanism</b>: movement, storage and processing are not joined directly to each other."
     ],
     "table": [
      [
       "Function",
       "What it means"
      ],
      [
       "Data processing",
       "The computer must be able to process data; the data may take a wide variety of forms"
      ],
      [
       "Data storage",
       "Short-term: data being worked on now. Long-term: files kept for later"
      ],
      [
       "Data movement",
       "Moving data between itself and the outside world: input/output and data communications"
      ],
      [
       "Control",
       "A control unit manages the computer's resources and controls the three functions above"
      ]
     ],
     "fig": [
      "ac-1-functional"
     ],
     "figAt": {
      "ac-1-functional": 2
     },
     "figH": {
      "ac-1-functional": "The functional view, one oval at a time"
     }
    },
    {
     "h": "Short-term against long-term storage",
     "pts": [
      "<b>Short-term:</b> even if the computer is processing data <b>on the fly</b>, it must <b>temporarily store at least those pieces of data that are being worked on at any given moment</b>.",
      "<b>Long-term:</b> <b>files of data are stored on the computer for subsequent retrieval and update</b>. It is equally important.",
      "<b>Exam trap:</b> the words \"files\" and \"subsequent retrieval and update\" belong to <b>long-term</b> only."
     ],
     "table": [
      [
       "Point",
       "Short-term storage",
       "Long-term storage"
      ],
      [
       "Holds",
       "The pieces of data being worked on at any given moment",
       "Files of data"
      ],
      [
       "Why",
       "Needed even when data are processed on the fly",
       "For subsequent retrieval and update"
      ],
      [
       "Lasts",
       "Temporarily",
       "Until needed later"
      ],
      [
       "Example ‡",
       "Registers, main memory",
       "Disk"
      ]
     ],
     "fig": [
      "ac-1-storage"
     ],
     "figAt": {
      "ac-1-storage": 2
     },
     "figH": {
      "ac-1-storage": "Numbers on the fly, then a file"
     }
    },
    {
     "h": "Input/output against data communications",
     "pts": [
      "The computer's <b>operating environment</b> consists of devices that serve as either <b>sources or destinations of data</b>. Moving data between the computer and this outside world is the <b>data movement</b> function.",
      "<b>I/O:</b> data are received from or delivered to a device that is <b>directly connected</b> to the computer. The device is called a <b>peripheral</b>.",
      "<b>Data communications:</b> data are moved over <b>longer distances</b>, to or from a <b>remote device</b>."
     ],
     "table": [
      [
       "Point",
       "Input-output (I/O)",
       "Data communications"
      ],
      [
       "Other side",
       "A device directly connected to the computer",
       "A remote device"
      ],
      [
       "Distance",
       "Short, direct connection",
       "Longer distances"
      ],
      [
       "Name of the device",
       "Peripheral",
       "Remote device"
      ],
      [
       "Example ‡",
       "Keyboard, printer",
       "Another computer over a network"
      ]
     ],
     "fig": [
      "ac-1-io-comm"
     ],
     "figAt": {
      "ac-1-io-comm": 2
     },
     "figH": {
      "ac-1-io-comm": "Who is on the other side of the line?"
     }
    },
    {
     "h": "Four possible types of operations (figures a to d)",
     "pts": [
      "<b>(a) Data movement:</b> the computer works as a data movement device, simply <b>transferring data from one peripheral to another</b>. Storage and processing are not used.",
      "<b>(b) Storage:</b> it works as a data storage device, with data <b>transferred from the external environment to computer storage (read) and vice versa (write)</b>.",
      "<b>(c) Processing from/to storage:</b> processing on data <b>in storage</b>; the result goes back to storage.",
      "<b>(d) Processing from storage to I/O:</b> processing on data <b>en route between storage and the external environment</b>.",
      "All four figures have the same four circles (Movement on top, Control in the centre, Storage and Processing below); only the arrow changes. Figures (c) and (d) are the two that involve <b>data processing</b>."
     ],
     "table": [
      [
       "Figure",
       "Operation",
       "Path of the arrow"
      ],
      [
       "(a)",
       "Data movement",
       "Movement → Control → Movement"
      ],
      [
       "(b)",
       "Storage",
       "Movement ↔ Control ↔ Storage"
      ],
      [
       "(c)",
       "Processing from/to storage",
       "Storage → Control → Processing → Storage"
      ],
      [
       "(d)",
       "Processing from storage to I/O",
       "Storage ↔ Processing ↔ Movement, through Control"
      ]
     ],
     "fig": [
      "ac-1-four-ops"
     ],
     "figAt": {
      "ac-1-four-ops": 4
     },
     "figH": {
      "ac-1-four-ops": "Four figures, and only the arrow changes"
     }
    },
    {
     "h": "Structure, top level, and inside the computer",
     "pts": [
      "<b>Top level, the simplest possible view of a computer:</b> <b>storage, processing, peripherals, communication lines</b>. In the figure storage and processing are inside the computer; peripherals and communication lines are the links around it.",
      "<b>Inside the computer, four main structural components:</b> <b>CPU, main memory, I/O, system interconnection</b>.",
      "In the figure the <b>system interconnection</b> circle touches the other three. A common example is the <b>system bus</b>, the name used in the next figures."
     ],
     "table": [
      [
       "Component",
       "Job"
      ],
      [
       "Central Processing Unit (CPU)",
       "Controls the operation of the computer and performs its data processing functions; often simply called the processor"
      ],
      [
       "Main memory",
       "Stores data"
      ],
      [
       "I/O",
       "Moves data between the computer and its external environment"
      ],
      [
       "System interconnection",
       "Some mechanism that provides for communication among CPU, main memory and I/O"
      ]
     ]
    },
    {
     "h": "Inside the CPU and the control unit",
     "pts": [
      "<b>Four main structural components of the CPU (processor):</b> <b>control unit, ALU, registers, CPU interconnection</b>. In the figure the CPU interconnection is called the <b>internal bus</b>.",
      "Slide 13 prints \"Arithmetic and <b>Login</b> Unit\" inside the figure; the right name is Arithmetic and <b>Logic</b> Unit ‡.",
      "<b>Inside the control unit:</b> <b>sequencing logic</b>, <b>control unit registers and decoders</b>, <b>control memory</b>.",
      "<b>Whole picture (last figure), three zooms:</b> computer (I/O, main memory, system bus, CPU) → CPU (registers, ALU, internal bus, control unit) → control unit (sequencing logic, registers and decoders, control memory).",
      "Do not mix the two lists: <b>main memory</b> is a component of the <b>computer</b>; <b>registers</b> are a component of the <b>CPU</b>."
     ],
     "table": [
      [
       "CPU component",
       "Job"
      ],
      [
       "Control unit",
       "Controls the operation of the CPU and hence the computer"
      ],
      [
       "Arithmetic and logic unit (ALU)",
       "Performs the computer's data processing functions"
      ],
      [
       "Registers",
       "Provide storage internal to the CPU"
      ],
      [
       "CPU interconnection",
       "Some mechanism that provides for communication among the control unit, ALU and registers"
      ]
     ],
     "fig": [
      "ac-1-zoom"
     ],
     "figAt": {
      "ac-1-zoom": 3
     },
     "figH": {
      "ac-1-zoom": "Open the computer, then the CPU, then the control unit"
     }
    }
   ],
   "cards": [
    [
     "Computer architecture",
     "Those attributes of a system visible to the programmer, with a direct impact on the logical execution of a program."
    ],
    [
     "Four architectural attributes",
     "Instruction set, number of bits used for data representation, I/O mechanisms, addressing techniques."
    ],
    [
     "Computer organization",
     "The operational units and their interconnections that realize the architectural specifications (how features are implemented)."
    ],
    [
     "Three organizational attributes",
     "Control signals, interfaces between the computer and peripherals, memory technology. (Older slides: hardware details transparent to the programmer.)"
    ],
    [
     "Multiply: architecture or organization?",
     "Is there a multiply instruction? Architecture. Is it a hardware multiply unit or repeated addition? Organization."
    ],
    [
     "What do members of the Intel x86 family share, and what differs?",
     "They share the same basic architecture, which gives code compatibility. The organization differs between versions."
    ],
    [
     "Structure",
     "The way in which components relate to each other."
    ],
    [
     "Function",
     "The operation of each individual component as part of the structure."
    ],
    [
     "Four basic functions of a computer",
     "Data processing, data storage, data movement, control."
    ],
    [
     "Short-term data storage",
     "Temporarily storing at least those pieces of data that are being worked on at any given moment."
    ],
    [
     "Long-term data storage",
     "Files of data are stored on the computer for subsequent retrieval and update."
    ],
    [
     "Peripheral",
     "A device that is directly connected to the computer and exchanges data with it. The process is called input-output (I/O)."
    ],
    [
     "Data communications",
     "Moving data over longer distances, to or from a remote device."
    ],
    [
     "Four possible types of operations",
     "(a) data movement, (b) storage, (c) processing from/to storage, (d) processing from storage to I/O."
    ],
    [
     "Simplest (top level) view of a computer",
     "Storage, processing, peripherals, communication lines."
    ],
    [
     "Four main structural components of a computer",
     "CPU, main memory, I/O, system interconnection."
    ],
    [
     "Four main structural components of a CPU",
     "Control unit, arithmetic and logic unit (ALU), registers, CPU interconnection."
    ],
    [
     "What is inside the control unit?",
     "Sequencing logic, control unit registers and decoders, control memory."
    ]
   ],
   "qa": [
    [
     "What, in general terms, is the distinction between computer organization and computer architecture?",
     "Computer architecture: those attributes of a system visible to the programmer, with a direct impact on the logical execution of a program. Attributes: instruction set, number of bits used for data representation, I/O mechanisms, addressing techniques. Example: is there a multiply instruction?\nComputer organization: the operational units and their interconnections that realize the architectural specifications (how features are implemented). Attributes: control signals, interfaces between the computer and peripherals, memory technology. Example: is there a hardware multiply unit, or is it done by repeated addition?\nA family such as Intel x86 shares one architecture, while the organization differs between versions.",
     "Lecture review question 1"
    ],
    [
     "What, in general terms, is the distinction between computer structure and computer function?",
     "Structure is the way in which components relate to each other.\nFunction is the operation of each individual component as part of the structure.\nA computer is a set of levels of interrelated subsystems, and at each level the designer is concerned with both structure and function.\nExample: structurally the computer has a CPU, main memory, I/O and system interconnection; functionally it performs data processing, data storage, data movement and control.",
     "Lecture review question 2"
    ],
    [
     "What are the four main functions of a computer?",
     "1. Data processing: the computer must be able to process data, which may take a wide variety of forms.\n2. Data storage: short-term (the data being worked on now) and long-term (files for subsequent retrieval and update).\n3. Data movement: moving data between itself and the outside world, by input-output (directly connected devices) or data communications (remote devices).\n4. Control: a control unit manages the computer's resources and controls the three functions above.",
     "Lecture review question 3"
    ],
    [
     "List and briefly define the main structural components of a computer.",
     "1. Central processing unit (CPU): controls the operation of the computer and performs its data processing functions; often simply called the processor.\n2. Main memory: stores data.\n3. I/O: moves data between the computer and its external environment.\n4. System interconnection: some mechanism that provides for communication among CPU, main memory and I/O (for example a system bus).",
     "Lecture review question 4"
    ],
    [
     "List and briefly define the main structural components of a processor.",
     "1. Control unit: controls the operation of the CPU and hence the computer.\n2. Arithmetic and logic unit (ALU): performs the computer's data processing functions.\n3. Registers: provide storage internal to the CPU.\n4. CPU interconnection: some mechanism that provides for communication among the control unit, ALU and registers (the internal bus).",
     "Lecture review question 5"
    ],
    [
     "Differentiate between short-term and Long-term data storage function.",
     "Short-term: even if the computer is processing data on the fly, it must temporarily store at least those pieces of data that are being worked on at any given moment.\nLong-term: files of data are stored on the computer for subsequent retrieval and update.\nSo short-term storage is temporary and serves the current work, while long-term storage keeps files for later use.",
     "Lecture review question 6"
    ],
    [
     "Differentiate between input-output (I/O) and data communications.",
     "Input-output: data are received from or delivered to a device that is directly connected to the computer. The device is called a peripheral.\nData communications: data are moved over longer distances, to or from a remote device.\nBoth are part of the data movement function.",
     "Lecture review question 7"
    ],
    [
     "Name and explain the four possible types of operations of a computer.",
     "(a) Data movement: data are simply transferred from one peripheral to another.\n(b) Storage: data are transferred from the external environment to computer storage (read) and vice versa (write).\n(c) Processing from/to storage: processing on data in storage, with the result back in storage.\n(d) Processing from storage to I/O: processing on data en route between storage and the external environment.\nIn every figure the control circle is in the centre and the arrow shows the path of the data."
    ],
    [
     "Draw or describe the hierarchy from the computer down to the control unit.",
     "Level 1, computer: I/O, main memory, system bus (system interconnection), CPU.\nLevel 2, CPU: registers, ALU, internal bus (CPU interconnection), control unit.\nLevel 3, control unit: sequencing logic, control unit registers and decoders, control memory.\nEach level is a set of components and their inter-relationships, and one component is opened to give the next level."
    ]
   ],
   "quiz": [
    {
     "q": "What are the four main functions of a computer?",
     "o": [
      [
       "CPU, main memory, I/O, system interconnection",
       "These are the four structural components of the computer, not its functions."
      ],
      [
       "Fetch, decode, execute, store",
       "These are steps in running an instruction (Lecture 2), not the functions of the whole computer."
      ],
      [
       "Data processing, data storage, data movement, control",
       "Correct. These are the four basic functions listed on the Structure and Function slide."
      ],
      [
       "Storage, processing, peripherals, communication lines",
       "This is the simplest top level view of the structure, not the list of functions."
      ]
     ],
     "a": 2,
     "src": "Lecture review question 3"
    },
    {
     "q": "Which list gives the main structural components of a processor?",
     "o": [
      [
       "Control unit, ALU, registers, CPU interconnection",
       "Correct. These four are the main structural components of the CPU."
      ],
      [
       "CPU, main memory, I/O, system interconnection",
       "This is one level higher: the components of the whole computer, where the CPU is only one part."
      ],
      [
       "Sequencing logic, registers and decoders, control memory",
       "This is one level lower: the inside of the control unit."
      ],
      [
       "ALU, main memory, registers, system bus",
       "Main memory and the system bus are components of the computer, outside the CPU."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which of the following is an architectural attribute?",
     "o": [
      [
       "The control signals",
       "Control signals are hardware details, listed under organizational attributes."
      ],
      [
       "The memory technology",
       "Which technology the memory is built with is an organizational attribute."
      ],
      [
       "The interfaces to peripherals",
       "Interfaces between the computer and peripherals are an organizational attribute."
      ],
      [
       "The addressing techniques",
       "Correct. Addressing techniques are on the list of attributes visible to the programmer."
      ]
     ],
     "a": 3
    },
    {
     "q": "A new model of a processor family replaces repeated addition with a hardware multiply unit. The instruction set stays the same. What changed?",
     "o": [
      [
       "The architecture only",
       "The architecture would change if the multiply instruction itself were added or removed, which did not happen."
      ],
      [
       "The organization only",
       "Correct. How the multiply is implemented is an organization issue, and the programmer still sees the same instructions."
      ],
      [
       "Both of them",
       "The instruction set is the same, so nothing visible to the programmer changed."
      ],
      [
       "Neither of them",
       "The operational units did change: there is a new multiply unit inside."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which word best completes the sentence: \"Organization is the operational units and their interconnections that ____ the architectural specifications\"?",
     "o": [
      [
       "replace",
       "Organization does not take the place of the specifications; it is the way they are implemented."
      ],
      [
       "realize",
       "Correct. Organization realizes (implements) the specifications given by the architecture."
      ],
      [
       "define",
       "The specifications are defined by the architecture; organization implements them."
      ],
      [
       "extend",
       "Organization adds nothing visible to the programmer; it only implements what is specified."
      ]
     ],
     "a": 1
    },
    {
     "q": "All members of the Intel x86 family share the same basic architecture. What does this give?",
     "o": [
      [
       "Equal execution speed",
       "Speed depends on the organization, which differs between versions."
      ],
      [
       "Identical internal hardware",
       "The internal hardware is the organization, and it differs between different versions."
      ],
      [
       "The same memory technology",
       "Memory technology is an organizational attribute, so it may differ inside the family."
      ],
      [
       "Code compatibility",
       "Correct. The slide says the shared architecture gives code compatibility."
      ]
     ],
     "a": 3
    },
    {
     "q": "Structure is the operation of each individual component as part of the structure.",
     "o": [
      [
       "True",
       "The sentence defines function. Structure is the way in which components relate to each other."
      ],
      [
       "False",
       "Correct. The operation of each component is its function, so the sentence has the wrong name."
      ]
     ],
     "a": 1
    },
    {
     "q": "The organization may differ between versions of the IBM System/370 family although they share the same basic architecture.",
     "o": [
      [
       "True",
       "Correct. The family shares the architecture, and the organization differs between different versions."
      ],
      [
       "False",
       "False would mean one architecture forces one organization, but the slide says the organization differs."
      ]
     ],
     "a": 0
    },
    {
     "q": "Data are sent from a computer to a device far away over a long distance. What is this process called?",
     "o": [
      [
       "Data communications",
       "Correct. Moving data over longer distances, to or from a remote device, is data communications."
      ],
      [
       "Input-output (I/O)",
       "I/O is used when the device is directly connected to the computer."
      ],
      [
       "Long-term storage",
       "Long-term storage keeps files on the computer; it does not send data to another place."
      ],
      [
       "System interconnection",
       "This links the CPU, main memory and I/O inside the computer."
      ]
     ],
     "a": 0
    },
    {
     "q": "A device directly connected to the computer, from which data are received or to which data are delivered, is called a:",
     "o": [
      [
       "register",
       "A register is storage inside the CPU, not a connected device."
      ],
      [
       "remote device",
       "A remote device is reached over longer distances by data communications."
      ],
      [
       "peripheral",
       "Correct. The slide names such a directly connected device a peripheral."
      ],
      [
       "control unit",
       "The control unit is a part of the CPU that controls its operation."
      ]
     ],
     "a": 2
    },
    {
     "q": "The computer only copies data from one peripheral to another. Which figure shows this operation?",
     "o": [
      [
       "Figure (b), storage",
       "In figure (b) the data end in or start from computer storage."
      ],
      [
       "Figure (c), processing from/to storage",
       "Figure (c) processes data that are in storage; here nothing is processed."
      ],
      [
       "Figure (d), processing from storage to I/O",
       "Figure (d) processes data on the way between storage and the outside; here there is no processing."
      ],
      [
       "Figure (a), data movement",
       "Correct. In figure (a) the arrow goes from Movement through Control back to Movement."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which component moves data between the computer and its external environment?",
     "o": [
      [
       "Main memory",
       "Main memory stores data; it does not talk to the outside world itself."
      ],
      [
       "ALU",
       "The ALU performs the data processing functions inside the CPU."
      ],
      [
       "I/O",
       "Correct. I/O moves data between the computer and its external environment."
      ],
      [
       "Registers",
       "Registers provide storage internal to the CPU."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which part of the CPU performs the computer's data processing functions?",
     "o": [
      [
       "Control unit",
       "The control unit controls the operation of the CPU; it does not do the arithmetic."
      ],
      [
       "ALU",
       "Correct. The arithmetic and logic unit performs the data processing functions."
      ],
      [
       "Registers",
       "Registers only provide storage inside the CPU for the data in use."
      ],
      [
       "CPU interconnection",
       "It provides communication among the control unit, ALU and registers."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which one is found inside the control unit?",
     "o": [
      [
       "Sequencing logic",
       "Correct. The control unit holds sequencing logic, registers and decoders, and control memory."
      ],
      [
       "Main memory",
       "Main memory is a component of the computer; the control unit has its own small control memory."
      ],
      [
       "System bus",
       "The system bus links CPU, memory and I/O at the level of the whole computer."
      ],
      [
       "ALU",
       "The ALU is beside the control unit inside the CPU, not inside it."
      ]
     ],
     "a": 0
    },
    {
     "q": "Components that provide internal storage to the CPU are ______",
     "o": [
      [
       "Registers",
       "Correct. Registers: provide storage internal to the CPU (L1, Main structural components of the CPU)."
      ],
      [
       "Program Counters",
       "The program counter is only one special register, the one that holds the address of the next instruction (L2)."
      ],
      [
       "Controllers",
       "The control unit controls the operation of the CPU; it is not its data storage (L1)."
      ],
      [
       "Internal chips",
       "\"Internal chips\" is not the name of any component of the CPU in the lecture; its four parts are control unit, ALU, registers and CPU interconnection."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "Computer Organization is those attributes of a system visible to the programmer.",
     "o": [
      [
       "True",
       "True would be right for architecture; the sentence swaps the two definitions (L1, Architecture and organization)."
      ],
      [
       "False",
       "Correct. The attributes visible to the programmer are the computer <b>architecture</b>. Organization is the operational units and their interconnections that realize the architectural specifications (L1)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "Short-term data storage function is the files of data are stored on the computer for subsequent retrieval and update.",
     "o": [
      [
       "True",
       "The sentence is the definition of long-term storage, with the wrong name on it (L1, Functional view)."
      ],
      [
       "False",
       "Correct. Files stored for subsequent retrieval and update are the <b>long-term</b> storage function. Short-term holds the data being worked on at the moment (L1)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "Long-term data storage function is the files of data are stored on the computer for subsequent retrieval and update.",
     "o": [
      [
       "True",
       "Correct. Long-term data storage: files of data are stored on the computer for subsequent retrieval and update (L1, Functional view)."
      ],
      [
       "False",
       "What does not fit long-term is the temporary storage of the data being worked on, which is short-term (L1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25 Summer"
    }
   ]
  },
  {
   "n": 2,
   "title": "Computer Evolution, the IAS Machine and Performance",
   "notes": [
    {
     "h": "First generation: ENIAC and vacuum tubes",
     "pts": [
      "<b>ENIAC = Electronic Numerical Integrator And Computer</b>, designed by <b>Mauchly and Eckert</b> at the University of Pennsylvania.",
      "<b>Purpose:</b> developing <b>range and trajectory tables for weapons</b>.",
      "It was <b>decimal</b>, not binary, and <b>programmed manually by switches</b>: a new program meant setting the switches again. The stored program idea solves exactly this.",
      "<b>Vacuum tube (figure):</b> a glass tube with a <b>plate</b>, a <b>grid</b> and a <b>cathode</b>. The <b>grid regulates the flow of electrons from the cathode</b>.",
      "<b>Photo slide:</b> a man replaces a tube, with the caption \"Replacing a bad tube meant checking among ENIAC's 19,000 possibilities\". The list says 18,000 tubes: use <b>18,000</b> in the exam ‡.",
      "<b>Dates:</b> 1943 to 1946 on the title is the time of the ENIAC project. The generations table gives the vacuum tube generation as <b>1946 to 1957</b>."
     ],
     "table": [
      [
       "ENIAC",
       "Number"
      ],
      [
       "Started / finished",
       "1943 / 1946 (too late for the war effort)"
      ],
      [
       "Used until",
       "1955"
      ],
      [
       "Memory",
       "20 accumulators, each holding a 10-digit decimal number"
      ],
      [
       "Vacuum tubes",
       "18,000"
      ],
      [
       "Weight",
       "30 tons"
      ],
      [
       "Area",
       "15,000 square feet"
      ],
      [
       "Power consumption",
       "140 KW"
      ],
      [
       "Speed",
       "5,000 additions per second"
      ]
     ],
     "fig": [
      "ac-2-tube"
     ],
     "figAt": {
      "ac-2-tube": 3
     },
     "figH": {
      "ac-2-tube": "Inside a vacuum tube: the grid is the tap"
     }
    },
    {
     "h": "Von Neumann and the IAS: the stored program computer",
     "pts": [
      "<b>Von Neumann</b>, a consultant on the ENIAC project, began the design of a new <b>stored program computer</b>, the <b>IAS</b> (Institute for Advanced Studies) computer, completed in <b>1952</b>.",
      "<b>Stored program computer</b> (a review question in the older slides): the program is kept <b>in main memory together with the data</b>, and the machine gets its instructions by reading them from memory. To change the program you change the contents of memory, not switches ‡.",
      "<b>The four main components of any general-purpose computer:</b> main memory, ALU, control unit, input and output equipment. This is the exam answer for this chapter.",
      "<b>Figure (general structure):</b> main memory on the left, I/O equipment on the right, and between them the <b>CPU = arithmetic-logic unit + program control unit</b>. Arrows go both ways between memory and both units, between the ALU and I/O, and between the ALU and the control unit."
     ],
     "table": [
      [
       "Component",
       "Job in the IAS"
      ],
      [
       "Main memory (M)",
       "Stores instructions and data"
      ],
      [
       "Arithmetic-logic unit (CA)",
       "Capable of operating on binary data"
      ],
      [
       "Program control unit (CC)",
       "Interprets and executes instructions from memory"
      ],
      [
       "I/O equipment (I, O)",
       "Input and output equipment operated by the control unit"
      ]
     ]
    },
    {
     "h": "IAS memory formats: the 40-bit word",
     "pts": [
      "Memory consists of <b>1000 storage locations, called words, each of 40 binary digits (bits)</b>. Bits are numbered 0 to 39 from the left.",
      "<b>Number word:</b> bit 0 is the <b>sign bit</b> and bits 1 to 39 hold the binary number.",
      "<b>Instruction word:</b> <b>two 20-bit instructions</b>, the <b>left</b> one first and then the <b>right</b> one. Each has an <b>8-bit opcode</b> and a <b>12-bit address</b>.",
      "<b>Worked numbers:</b> total memory = 1000 × 40 = 40,000 bits. At most 1000 × 2 = 2000 instructions fit if no data are kept. A 12-bit address can name \\(2^{12} = 4096\\) places, more than the 1000 needed.",
      "<b>Worked example, encode a word:</b> left LOAD M(100), right ADD M(101).<br>LOAD M(X) = 00000001, 100 = 000001100100<br>ADD M(X) = 00000101, 101 = 000001100101<br>Word: <code>00000001 000001100100 00000101 000001100101</code>"
     ],
     "table": [
      [
       "Bits",
       "Number word",
       "Instruction word"
      ],
      [
       "0",
       "Sign bit",
       "Left opcode starts"
      ],
      [
       "0 to 7",
       "Sign, then value",
       "Left opcode (8 bits)"
      ],
      [
       "8 to 19",
       "Value",
       "Left address (12 bits)"
      ],
      [
       "20 to 27",
       "Value",
       "Right opcode (8 bits)"
      ],
      [
       "28 to 39",
       "Value",
       "Right address (12 bits)"
      ]
     ],
     "formula": [
      "1 word = 40 bits",
      "1 word = 1 binary number, or 2 instructions x 20 bits",
      "1 instruction = 8-bit opcode + 12-bit address",
      "left = bits (0:19), right = bits (20:39)"
     ],
     "fig": [
      "ac-2-word"
     ],
     "figAt": {
      "ac-2-word": 4
     },
     "figH": {
      "ac-2-word": "Build a 40-bit word from two instructions"
     }
    },
    {
     "h": "Structure of the IAS in detail",
     "pts": [
      "The CPU (dashed box) has two units. The <b>ALU</b> holds the <b>AC, MQ, MBR</b> and the arithmetic and logic circuits. The <b>program control unit</b> holds the <b>IBR, IR, PC, MAR</b> and the control circuits.",
      "<b>MBR is the door for contents:</b> all <b>instructions and data</b> between main memory and the CPU, and all data to and from the I/O equipment, pass through the MBR.",
      "<b>MAR is the door for addresses:</b> only the MAR sends the <b>address</b> to main memory.",
      "From the MBR an instruction goes down to the control unit: to the <b>IBR</b> (right instruction), to the <b>IR</b> (opcode) and to the <b>MAR</b> (address). The PC and the MAR exchange values in both directions.",
      "The <b>IR feeds the control circuits</b>, and these send the <b>control signals</b> (the arrows leaving the box) to the rest of the machine."
     ],
     "table": [
      [
       "Part of the CPU",
       "What is inside"
      ],
      [
       "Arithmetic and logic unit",
       "Accumulator (AC), MQ, arithmetic and logic circuits, MBR"
      ],
      [
       "Program control unit",
       "IBR, IR, PC, MAR, control circuits"
      ]
     ],
     "fig": [
      "ac-2-ias"
     ],
     "figAt": {
      "ac-2-ias": 4
     },
     "figH": {
      "ac-2-ias": "Structure of the IAS: tap any part"
     }
    },
    {
     "h": "Registers of the IAS",
     "pts": [
      "<b>MBR</b> holds the <b>word itself</b>; <b>MAR</b> holds the <b>address</b> of the word. Papers test this pair.",
      "<b>IR</b> holds the <b>8-bit opcode being executed now</b>; <b>IBR</b> holds the <b>right-hand instruction that is waiting</b>.",
      "<b>PC</b> holds the address of the <b>next instruction pair</b>: one address is enough for two instructions, because they share a word.",
      "<b>AC and MQ in multiplication:</b> multiplying two 40-bit numbers gives an <b>80-bit</b> result: the <b>most significant 40 bits go to the AC</b> and the <b>least significant 40 bits to the MQ</b>.",
      "The sizes in the last column are not on the register slide (except the 8 bits of the IR); they follow from the word format: address 12, opcode 8, instruction 20, word 40 ‡."
     ],
     "table": [
      [
       "Register",
       "Definition (slide wording)",
       "Size ‡"
      ],
      [
       "MBR, memory buffer register",
       "Contains a word to be stored in memory or sent to the I/O unit, or is used to receive a word from memory or from the I/O unit",
       "40"
      ],
      [
       "MAR, memory address register",
       "Specifies the address in memory of the word to be written from or read into the MBR",
       "12"
      ],
      [
       "IR, instruction register",
       "Contains the 8-bit opcode instruction being executed",
       "8"
      ],
      [
       "IBR, instruction buffer register",
       "Employed to hold temporarily the right-hand instruction from a word in memory",
       "20"
      ],
      [
       "PC, program counter",
       "Contains the address of the next instruction pair to be fetched from memory",
       "12"
      ],
      [
       "AC, accumulator, and MQ, multiplier quotient",
       "Employed to hold temporarily operands and results of ALU operations",
       "40 each"
      ]
     ]
    },
    {
     "h": "Instruction cycle: fetch and execute",
     "pts": [
      "The IAS <b>repetitively performs the instruction cycle</b>, which has two parts: <b>fetch</b> and <b>execute</b>.",
      "<b>Fetch:</b> the <b>opcode of the next instruction is loaded into the IR</b> and the <b>address portion into the MAR</b>.",
      "The instruction is <b>either taken from the IBR</b>, or <b>obtained from memory</b> by loading the PC into the MAR, memory to the MBR, then the MBR to the IBR and the IR.",
      "<b>To simplify the electronics there is only one data path from MBR to IR.</b>",
      "<b>Execute:</b> the <b>circuitry interprets the opcode and executes the instruction</b>: moving data, performing an operation in the ALU, etc.",
      "<b>Microprocessor (MP) basic operation</b> uses three steps, repeated: <b>(1) Fetch</b> an instruction from memory and place it in the CPU. <b>(2) Decode</b> it; if other information is required, fetch it too; here the <b>program counter is updated</b> to point to the next instruction. <b>(3) Execute</b>: do what the instruction says; <b>results are returned to registers and memory</b>."
     ],
     "formula": [
      "Fetch from memory:",
      "PC -> MAR",
      "M(MAR) -> MBR",
      "MBR -> IBR and IR (address -> MAR)",
      "Or, if the instruction is waiting:",
      "IBR -> IR (address -> MAR)"
     ]
    },
    {
     "h": "Flowchart of IAS operation",
     "pts": [
      "<b>Notation on the slide:</b> M(X) = contents of the memory location whose address is X; (i:j) = bits i through j. The arrow means \"takes the value of\".",
      "<b>Question 1, is the next instruction in the IBR?</b> If yes, <b>no memory access is required</b>: the IBR gives the opcode to the IR and the address to the MAR.",
      "If no, PC goes to MAR and the whole 40-bit word comes to the MBR. <b>Question 2, is the left instruction required?</b>",
      "<b>Left required:</b> save the right instruction in the IBR (bits 20:39), and send the left one to IR (0:7) and MAR (8:19). <b>PC is not incremented</b>, because the right half of this word is still to be done.",
      "<b>Left not required</b> (for example after a jump to a right half): take the right one from MBR (20:27) and (28:39). <b>PC &larr; PC + 1</b> happens here and on the IBR path: the word is finished.",
      "<b>Execution cycle, four examples:</b> load (AC ← M(X)), unconditional jump (go to M(X, 0:19)), conditional jump (if AC > 0), add (AC ← AC + M(X)). Then back to the start.",
      "<b>Print slips on slide 10:</b> three arrows are missing: \"PC PC + 1\", \"MBR M(MAR)\" and \"AC - AC + M(X)\" should each have the arrow ←. Draw the arrows ‡."
     ],
     "code": "Start\n  |\nIs next instruction in IBR?\n  |\n  +-Yes: no memory access required\n  |   IR  <- IBR(0:7)\n  |   MAR <- IBR(8:19)\n  |   PC  <- PC + 1\n  |\n  +-No:\n      MAR <- PC\n      MBR <- M(MAR)\n      Left instruction required?\n        +-No:\n        |   IR  <- MBR(20:27)\n        |   MAR <- MBR(28:39)\n        |   PC  <- PC + 1\n        +-Yes:\n            IBR <- MBR(20:39)\n            IR  <- MBR(0:7)\n            MAR <- MBR(8:19)\n------- end of fetch cycle -------\nDecode instruction in IR\n  +-AC <- M(X):\n  |   MBR <- M(MAR)\n  |   AC  <- MBR\n  +-Go to M(X, 0:19):\n  |   PC  <- MAR\n  +-If AC > 0 then go to M(X, 0:19):\n  |   Is AC > 0? Yes: PC <- MAR\n  |            No: nothing\n  +-AC <- AC + M(X):\n      MBR <- M(MAR)\n      AC  <- AC + MBR\n------ end of execution cycle -----\nBack to the first question",
     "fig": [
      "ac-2-flow"
     ],
     "figAt": {
      "ac-2-flow": 5
     },
     "figH": {
      "ac-2-flow": "The flowchart, one path at a time"
     }
    },
    {
     "h": "Worked trace: four IAS instructions step by step",
     "pts": [
      "Our example, traced with the flowchart. Word 8 = LOAD M(100) | ADD M(101). Word 9 = STOR M(102) | JUMP M(8,0:19). At the start PC = 8, M(100) = 5, M(101) = 7.",
      "<b>Step 1:</b> IBR is empty, so MAR ← 8 and MBR ← word 8. The left one is required: ADD waits in the IBR, IR gets LOAD, MAR gets 100. Execute: AC = 5. PC stays 8.",
      "<b>Step 2:</b> ADD is in the IBR: no instruction fetch from memory. PC becomes 9. Execute: AC = 5 + 7 = 12.",
      "<b>Steps 3 and 4:</b> word 9 is read. STOR puts 12 in M(102). The jump then comes from the IBR: PC first becomes 10, and executing the jump makes it 8 (PC ← MAR).",
      "<b>Why two instructions a word?</b> Four instructions needed only <b>two</b> instruction fetches from memory."
     ],
     "table": [
      [
       "Step",
       "From",
       "IR (opcode)",
       "MAR",
       "PC after",
       "IBR after",
       "AC after"
      ],
      [
       "1. LOAD M(100)",
       "Memory, word 8, left",
       "00000001",
       "100",
       "8",
       "ADD M(101)",
       "5"
      ],
      [
       "2. ADD M(101)",
       "IBR",
       "00000101",
       "101",
       "9",
       "empty",
       "12"
      ],
      [
       "3. STOR M(102)",
       "Memory, word 9, left",
       "00100001",
       "102",
       "9",
       "JUMP M(8,0:19)",
       "12"
      ],
      [
       "4. JUMP M(8,0:19)",
       "IBR",
       "00001101",
       "8",
       "10, then 8",
       "empty",
       "12"
      ]
     ],
     "fig": [
      "ac-2-run"
     ],
     "figAt": {
      "ac-2-run": 3
     },
     "figH": {
      "ac-2-run": "Run it: every register after every step"
     }
    },
    {
     "h": "The IAS instruction set (21 instructions)",
     "pts": [
      "<b>Five types, 21 instructions:</b> data transfer 7, unconditional branch 2, conditional branch 2, arithmetic 8, address modify 2. An empty first cell means \"same type as above\".",
      "<b>Memory hook:</b> LOAD brings to AC (or MQ), STOR sends AC to memory. MUL uses MQ and M(X); DIV leaves the quotient in MQ and the remainder in AC.",
      "<b>Worked values:</b> AC = 17, M(X) = 5: DIV M(X) gives MQ = 3, AC = 2. AC = 6: LSH gives 12, RSH gives 3. M(X) = -9: LOAD |M(X)| gives 9, LOAD -|M(X)| gives -9, LOAD -M(X) gives 9.",
      "<b>Zero case:</b> the table says the conditional jump is taken when AC is <b>nonnegative</b> (0 included), while the flowchart asks <b>AC &gt; 0?</b>. When you draw the flowchart write AC &gt; 0 as on the slide; for the instruction itself 0 also jumps.",
      "<b>Instruction set in general:</b> the set of commands that is understood by the microprocessor (MP), given by the manufacturer. General classes: <b>data transfer, arithmetic and logic, bit manipulation, loops and jumps, strings, subroutines and interrupts, control</b>."
     ],
     "table": [
      [
       "Type",
       "Opcode",
       "Symbol",
       "Description"
      ],
      [
       "Data transfer",
       "00001010",
       "LOAD MQ",
       "Transfer contents of register MQ to the accumulator AC"
      ],
      [
       "",
       "00001001",
       "LOAD MQ,M(X)",
       "Transfer contents of memory location X to MQ"
      ],
      [
       "",
       "00100001",
       "STOR M(X)",
       "Transfer contents of accumulator to memory location X"
      ],
      [
       "",
       "00000001",
       "LOAD M(X)",
       "Transfer M(X) to the accumulator"
      ],
      [
       "",
       "00000010",
       "LOAD -M(X)",
       "Transfer -M(X) to the accumulator"
      ],
      [
       "",
       "00000011",
       "LOAD |M(X)|",
       "Transfer absolute value of M(X) to the accumulator"
      ],
      [
       "",
       "00000100",
       "LOAD -|M(X)|",
       "Transfer -|M(X)| to the accumulator"
      ],
      [
       "Unconditional branch",
       "00001101",
       "JUMP M(X,0:19)",
       "Take next instruction from left half of M(X)"
      ],
      [
       "",
       "00001110",
       "JUMP M(X,20:39)",
       "Take next instruction from right half of M(X)"
      ],
      [
       "Conditional branch",
       "00001111",
       "JUMP +M(X,0:19)",
       "If number in the accumulator is nonnegative, take next instruction from left half of M(X)"
      ],
      [
       "",
       "00010000",
       "JUMP +M(X,20:39)",
       "If number in the accumulator is nonnegative, take next instruction from right half of M(X)"
      ],
      [
       "Arithmetic",
       "00000101",
       "ADD M(X)",
       "Add M(X) to AC; put the result in AC"
      ],
      [
       "",
       "00000111",
       "ADD |M(X)|",
       "Add |M(X)| to AC; put the result in AC"
      ],
      [
       "",
       "00000110",
       "SUB M(X)",
       "Subtract M(X) from AC; put the result in AC"
      ],
      [
       "",
       "00001000",
       "SUB |M(X)|",
       "Subtract |M(X)| from AC; put the remainder in AC"
      ],
      [
       "",
       "00001011",
       "MUL M(X)",
       "Multiply M(X) by MQ; put most significant bits of result in AC, put least significant bits in MQ"
      ],
      [
       "",
       "00001100",
       "DIV M(X)",
       "Divide AC by M(X); put the quotient in MQ and the remainder in AC"
      ],
      [
       "",
       "00010100",
       "LSH",
       "Multiply accumulator by 2; that is, shift left one bit position"
      ],
      [
       "",
       "00010101",
       "RSH",
       "Divide accumulator by 2; that is, shift right one position"
      ],
      [
       "Address modify",
       "00010010",
       "STOR M(X,8:19)",
       "Replace left address field at M(X) by 12 rightmost bits of AC"
      ],
      [
       "",
       "00010011",
       "STOR M(X,28:39)",
       "Replace right address field at M(X) by 12 rightmost bits of AC"
      ]
     ],
     "fig": [
      "ac-2-isa"
     ],
     "figAt": {
      "ac-2-isa": 2
     },
     "figH": {
      "ac-2-isa": "All 21 instructions with live values"
     }
    },
    {
     "h": "Commercial computers and the second generation (transistors)",
     "pts": [
      "<b>First commercial computers:</b> 1947 Eckert-Mauchly Computer Corporation; <b>UNIVAC I</b> (Universal Automatic Computer), used for the US Bureau of Census 1950 calculations. The company became part of Sperry-Rand Corporation. Late 1950s: <b>UNIVAC II</b>, faster and with more memory.",
      "<b>IBM</b> worked in <b>punched-card processing equipment</b> (the photo shows a punched card). <b>1953, the 701:</b> IBM's first stored program computer, for scientific calculations. <b>1955, the 702:</b> business applications. The long <b>700/7000</b> series established IBM.",
      "<b>Transistor:</b> invented <b>1947 at Bell Labs</b>; replaced vacuum tubes; <b>smaller, cheaper, less heat</b>; a <b>solid state device made from silicon (sand)</b>. Older slides draw its two types, PNP and NPN, with emitter, base and collector.",
      "<b>What the second generation added:</b> more complex ALU and control units, <b>high-level programming languages</b>, <b>system software</b> provided with computers.",
      "<b>Data channel:</b> an independent I/O module with its <b>own processor and instruction set</b>. <b>Multiplexor:</b> a <b>central termination point for data channels, CPU and memory</b>, the start of the idea of a data bus. Example machine: IBM 7000."
     ],
     "table": [
      [
       "Point",
       "Vacuum tubes",
       "Transistors"
      ],
      [
       "Generation",
       "First, 1946 to 1957",
       "Second, 1958 to 1964"
      ],
      [
       "Size",
       "Large",
       "Smaller"
      ],
      [
       "Cost",
       "More expensive",
       "Cheaper"
      ],
      [
       "Heat",
       "High",
       "Less heat"
      ],
      [
       "Made as",
       "Glass tube: plate, grid, cathode",
       "Solid state device, made from silicon (sand)"
      ],
      [
       "Example",
       "ENIAC: 18,000 tubes, 30 tons, 140 KW",
       "IBM 7000"
      ]
     ]
    },
    {
     "h": "Third generation: integrated circuits, System/360 and PDP-8",
     "pts": [
      "<b>1958:</b> the integrated circuit (IC) was developed. <b>1964:</b> IBM System/360 and the first PDP-8.",
      "<b>Characteristics of a computer family (learn the six):</b> (1) <b>similar or identical instruction set</b>: a program that executes on one machine also executes on any other; (2) <b>similar or identical operating system</b> for all members; (3) <b>increasing speed</b> (rate of instruction execution); (4) <b>increasing number of I/O ports</b>; (5) <b>increasing memory size</b>; (6) <b>increasing cost</b>.",
      "The last four grow from the lower to the higher members of the family ‡. Different models could all run the <b>same software</b>, but with different <b>price/performance</b>.",
      "<b>PDP-8 bus structure (figure):</b> the <b>console controller, CPU, main memory and I/O modules</b> are all joined to one shared bus, the <b>Omnibus</b>.",
      "<b>At the integrated circuit level, the three principal constituents of a computer system</b> (review question 5): <b>gates, memory cells, and the interconnections among gates and memory cells</b>. The slides ask this but do not print the answer; it is the book's ‡."
     ],
     "table": [
      [
       "Point",
       "IBM System/360 (1964)",
       "DEC PDP-8 (1964)"
      ],
      [
       "Known as",
       "First planned family of computers",
       "First minicomputer"
      ],
      [
       "Compatibility / market",
       "Replaced, and not compatible with, the 7000 series",
       "Started the OEM (Original Equipment Manufacturers) market; embedded applications"
      ],
      [
       "Size and price",
       "Many models, different price/performance",
       "Small enough to sit on a lab bench, no air conditioned room, $16,000"
      ],
      [
       "Connection of units",
       "Multiplexed switch structure",
       "Bus structure (Omnibus)"
      ]
     ],
     "fig": [
      "ac-2-bus"
     ],
     "figAt": {
      "ac-2-bus": 3
     },
     "figH": {
      "ac-2-bus": "Two ways to connect the units"
     }
    },
    {
     "h": "Generations table and IC complexity",
     "pts": [
      "The two slides use <b>two different scales</b>: slide 19 counts <b>devices</b> (transistors ‡), slide 20 counts <b>equivalent gates</b>. Read which word the question uses.",
      "<b>What each holds (slide 20):</b> SSI: fixed-function ICs, <b>basic gates and flip-flops</b>. MSI: <b>encoders, decoders, counters, registers, multiplexers, arithmetic circuits, small memories</b>. LSI: includes <b>memories</b>. ULSI: <b>very large memories, larger microprocessors, larger single-chip computers</b>.",
      "<b>Worked example:</b> a chip with 50 equivalent gates is MSI (10 to 100 gates). A chip with 50 devices is SSI (up to 100 devices)."
     ],
     "table": [
      [
       "Type",
       "Years (slide 19)",
       "Devices on a chip (slide 19)",
       "Equivalent gates per chip (slide 20)"
      ],
      [
       "Vacuum tube",
       "1946 to 1957",
       "-",
       "-"
      ],
      [
       "Transistor",
       "1958 to 1964",
       "-",
       "-"
      ],
      [
       "SSI, small scale",
       "1965 on",
       "Up to 100",
       "Up to 10"
      ],
      [
       "MSI, medium scale",
       "To 1971",
       "100 to 3,000",
       "10 to 100"
      ],
      [
       "LSI, large scale",
       "1971 to 1977",
       "3,000 to 100,000",
       "More than 100 to 10,000"
      ],
      [
       "VLSI, very large scale",
       "1978 to 1991",
       "100,000 to 100,000,000",
       "More than 10,000 to 100,000"
      ],
      [
       "ULSI, ultra large scale",
       "1991 on",
       "Over 100,000,000",
       "More than 100,000"
      ]
     ],
     "fig": [
      "ac-2-scale"
     ],
     "figAt": {
      "ac-2-scale": 2
     },
     "figH": {
      "ac-2-scale": "One number, two scales"
     }
    },
    {
     "h": "Fourth generation: semiconductor memory and microprocessors",
     "pts": [
      "<b>Fourth generation list:</b> semiconductor memory, microprocessors and personal computers, distributed computing, larger and larger scales of integration.",
      "<b>Semiconductor memory</b> replaced bulky <b>core memory</b>. It goes through its own generations in size, <b>a factor of 4 each time: 1K, 4K, 16K, 64K, 256K, 1M, 4M, 16M</b> on a single chip, with <b>declining cost and access time</b>.",
      "<b>The 1970 chip:</b> the size of a <b>single core</b> (1 bit of magnetic core storage) but <b>holds 256 bits</b>; <b>non-destructive read</b>; <b>much faster than core</b>; capacity approximately <b>doubles each year</b>. Older slides name the maker: <b>Fairchild</b>.",
      "<b>Microprocessor:</b> a <b>single VLSI chip</b> that contains programmable electronic components that perform <b>arithmetic, logic, communication and control</b> functions. Its key distinguishing feature: <b>all the components of the CPU are on a single chip</b>.",
      "<b>Naming by bits:</b> an MP is categorized by the number of bits its <b>ALU</b> can work on at a time. An MP with a 4-bit ALU is a 4-bit microprocessor, <b>regardless of the number of address lines or data bus lines</b>."
     ],
     "table": [
      [
       "Year",
       "Chip",
       "Bits",
       "Notes"
      ],
      [
       "1971",
       "Intel 4004",
       "4",
       "First microprocessor; all CPU components on a single chip"
      ],
      [
       "1972",
       "Intel 8008",
       "8",
       "Like the 4004, designed for specific applications"
      ],
      [
       "1974",
       "Intel 8080",
       "8",
       "Intel's first general purpose microprocessor"
      ]
     ]
    },
    {
     "h": "Speeding it up: pipelining and cache; performance balance",
     "pts": [
      "<b>Pipelining:</b> a processor can <b>simultaneously work on multiple instructions</b>. It <b>overlaps</b> operations by moving data or instructions into a conceptual pipe with <b>all stages of the pipe processing simultaneously</b>. Example: <b>while one instruction is being executed, the computer is fetching/decoding the next</b>.",
      "<b>Count from the figure:</b> in 4 time slots the nonpipelined processor finishes 2 instructions, the pipelined one 3. With 2 equal stages, n instructions take 2n slots without a pipeline and n + 1 with it ‡. For n = 10: 20 slots against 11.",
      "The slide lists two more speed-ups: <b>on board cache</b> and <b>on board L1 and L2 cache</b>.",
      "<b>Performance balance, the problem:</b> processor speed increased, memory capacity increased, but <b>memory speed lags behind processor speed</b>. The table above gives the four solutions.",
      "<b>I/O devices:</b> peripherals with intensive I/O demands need large data throughput. Processors can handle this; the <b>problem is moving the data</b>. <b>Five solutions: caching, buffering, higher-speed interconnection buses, more elaborate bus structures, multiple-processor configurations</b>."
     ],
     "table": [
      [
       "Solution (processor against memory)",
       "How"
      ],
      [
       "Increase number of bits retrieved at one time",
       "Make DRAM \"wider\" rather than \"deeper\""
      ],
      [
       "Change DRAM interface",
       "Cache"
      ],
      [
       "Reduce frequency of memory access",
       "More complex cache and cache on chip"
      ],
      [
       "Increase interconnection bandwidth",
       "High speed buses; hierarchy of buses"
      ]
     ],
     "code": "nonpipelined (e.g. 8085)\n|fetch 1|exec 1 |fetch 2|exec 2 |\n\npipelined (e.g. 8086)\n|fetch 1|exec 1 |\n        |fetch 2|exec 2 |\n                |fetch 3|exec 3 |",
     "fig": [
      "ac-2-pipe"
     ],
     "figAt": {
      "ac-2-pipe": 1
     },
     "figH": {
      "ac-2-pipe": "Fetch and execute, with and without a pipeline"
     }
    },
    {
     "h": "x86 evolution",
     "pts": [
      "Learn the <b>one new idea of each step</b>: 8086 = 16 bit, 80386 = 32 bit and multitasking, 80486 = pipelining and co-processor, Pentium = superscalar, Pentium II = MMX, Core = dual core, Core 2 = 64 bit.",
      "<b>General facts:</b> the x86 architecture is <b>dominant outside embedded systems</b>; organization and technology changed dramatically; the <b>instruction set architecture evolved with backwards compatibility</b>; about 1 instruction added per month; 500 instructions available.",
      "The slide writes \"up from 1Mb\" for the 80286; it means 1 <b>Mbyte</b>, since the 8086 has 20 address lines and \\(2^{20}\\) = 1,048,576 bytes ‡.",
      "This is Lecture 1 in practice: <b>one architecture, many organizations</b>."
     ],
     "table": [
      [
       "Processor",
       "What it brought"
      ],
      [
       "8080",
       "First general purpose microprocessor; 8-bit data path; used in the first personal computer"
      ],
      [
       "8086 (5 MHz, 29,000 transistors)",
       "Much more powerful; 16 bit; instruction cache, prefetches a few instructions. The 8088 (8-bit external bus) was used in the first IBM PC"
      ],
      [
       "80286",
       "16 Mbyte memory addressable, up from 1 Mbyte"
      ],
      [
       "80386",
       "32 bit; support for multitasking"
      ],
      [
       "80486",
       "Sophisticated powerful cache and instruction pipelining; built-in maths co-processor"
      ],
      [
       "Pentium",
       "Superscalar: multiple instructions executed in parallel"
      ],
      [
       "Pentium Pro",
       "Increased superscalar organization; aggressive register renaming; branch prediction; data flow analysis; speculative execution"
      ],
      [
       "Pentium II",
       "MMX technology: graphics, video and audio processing"
      ],
      [
       "Pentium III",
       "Additional floating point instructions for 3D graphics"
      ],
      [
       "Pentium 4",
       "Further floating point and multimedia enhancements; Arabic rather than Roman numeral in the name"
      ],
      [
       "Core",
       "First x86 with dual core"
      ],
      [
       "Core 2",
       "64-bit architecture"
      ],
      [
       "Core 2 Quad (3 GHz, 820 million transistors)",
       "Four processors on chip"
      ]
     ]
    },
    {
     "h": "CISC against RISC",
     "pts": [
      "<b>CISC, how it started:</b> since the 1960s designers of mainframes and minicomputers put <b>as many instructions as they could think of</b> into the CPU, and microprocessor designers followed them. Many of these instructions performed highly complex activities.",
      "<b>What went wrong:</b> studies in the 1970s showed that <b>many complex instructions were never used by programmers and compilers</b>. The cost was huge, and a good portion of the transistors on the chip was used by the <b>instruction decoder</b>.",
      "<b>RISC features:</b> <b>fixed instruction size</b> so the CPU decodes quickly, a <b>large number of registers</b>, a <b>limited number of instructions</b>.",
      "<b>RISC's problem:</b> the limited number of instructions makes the job of assembly language programmers <b>much more difficult compared to CISC</b>."
     ],
     "table": [
      [
       "Point",
       "CISC",
       "RISC"
      ],
      [
       "Name",
       "Complex Instruction Set Computer",
       "Reduced Instruction Set Computer"
      ],
      [
       "Number of instructions",
       "As many as designers could think of, many highly complex",
       "Limited number"
      ],
      [
       "Instruction size",
       "Variable: in the 8051, 1, 2 or 3 bytes",
       "Fixed"
      ],
      [
       "Decoding",
       "Very difficult: size of the incoming instruction is never known",
       "Quick"
      ],
      [
       "Registers",
       "-",
       "A large number"
      ],
      [
       "Problem",
       "Huge cost; many transistors used by the instruction decoder; many complex instructions never used",
       "Assembly programmer's job is much more difficult"
      ]
     ]
    },
    {
     "h": "Embedded systems and ARM",
     "pts": [
      "<b>Embedded system:</b> controlled by its <b>own internal microprocessor (or microcontroller)</b>, as opposed to an external controller. The microcontroller's <b>ROM is burned with a purpose</b> for the specific functions needed.",
      "They are <b>special-purpose computers</b>: the software application and hardware are embedded together and designed to do a <b>specific task</b>. In most cases they run a <b>fixed program</b> and contain a microcontroller.",
      "<b>Requirements, different sizes:</b> different constraints, optimization, reuse.",
      "<b>Requirements, different needs:</b> safety, reliability, real-time, flexibility (older slides add legislation); short to long life times; environmental conditions: radiation, vibrations, humidity; static v dynamic loads; slow to fast speeds; computation v I/O intensive; discrete event v continuous time dynamics (hybrid systems).",
      "<b>ARM (Advanced RISC Machines):</b> a family of <b>RISC-based microprocessors and microcontrollers</b> designed by ARM Inc., Cambridge, England, and <b>licensed to manufacturers</b>. Used mainly in embedded systems: within a product, not a general purpose computer, dedicated function.",
      "<b>Features:</b> <b>high speed, small die, low power consumption</b>. Found in PDAs, hand held games and phones, e.g. iPod, iPhone.",
      "<b>History:</b> Acorn produced <b>ARM1 and ARM2 in 1985</b> and <b>ARM3 in 1989</b>. <b>Acorn, VLSI and Apple Computer</b> founded ARM Ltd.",
      "<b>Three ARM system categories:</b> <b>embedded real time</b>; <b>application platform</b> (Linux, Palm OS, Symbian OS, Windows mobile); <b>secure applications</b>."
     ]
    }
   ],
   "cards": [
    [
     "ENIAC",
     "Electronic Numerical Integrator And Computer, by Mauchly and Eckert, 1943 to 1946. 18,000 vacuum tubes, 30 tons, 15,000 square feet, 140 KW, 5,000 additions per second. Programmed manually by switches."
    ],
    [
     "Stored program computer",
     "A computer whose program is kept in main memory together with the data and is read from there. ‡ Example: the IAS."
    ],
    [
     "Four main components of any general-purpose computer (Chapter 2)",
     "Main memory, arithmetic and logic unit, control unit, input and output equipment."
    ],
    [
     "IAS memory",
     "1000 words of 40 bits. A word is one number (bit 0 = sign) or two 20-bit instructions."
    ],
    [
     "IAS instruction format",
     "20 bits = 8-bit opcode + 12-bit address. Left instruction = bits 0 to 19, right = bits 20 to 39."
    ],
    [
     "MBR",
     "Memory buffer register: contains a word to be stored in memory or sent to the I/O unit, or is used to receive a word from memory or from the I/O unit."
    ],
    [
     "MAR",
     "Memory address register: specifies the address in memory of the word to be written from or read into the MBR."
    ],
    [
     "IR and IBR",
     "IR: contains the 8-bit opcode instruction being executed. IBR: holds temporarily the right-hand instruction from a word in memory."
    ],
    [
     "PC of the IAS",
     "Program counter: contains the address of the next instruction pair to be fetched from memory."
    ],
    [
     "AC and MQ",
     "Accumulator and multiplier quotient: hold temporarily operands and results of ALU operations. In an 80-bit product, AC has the most significant 40 bits and MQ the least significant."
    ],
    [
     "When does the IAS increment PC?",
     "When the right instruction of a word is taken (from the IBR, or directly from the MBR). Not when the left one is taken."
    ],
    [
     "Five types of IAS instructions",
     "Data transfer (7), unconditional branch (2), conditional branch (2), arithmetic (8), address modify (2). Total 21."
    ],
    [
     "Three steps of the microprocessor basic operation",
     "Fetch, decode (the program counter is updated here), execute (results go to registers and memory)."
    ],
    [
     "Transistor",
     "Invented 1947 at Bell Labs. Smaller, cheaper, less heat than vacuum tubes. Solid state device made from silicon (sand)."
    ],
    [
     "Data channel and multiplexor",
     "Data channel: independent I/O module with its own processor and instruction set. Multiplexor: central termination point for data channels, CPU and memory."
    ],
    [
     "Six characteristics of a computer family",
     "Similar or identical instruction set, similar or identical operating system, increasing speed, increasing number of I/O ports, increasing memory size, increasing cost."
    ],
    [
     "Key distinguishing feature of a microprocessor",
     "All the components of the CPU are on a single chip. The first was the Intel 4004 (1971)."
    ],
    [
     "What makes a microprocessor \"8-bit\"?",
     "Its ALU works on 8 bits at a time, regardless of the number of address lines or data bus lines."
    ],
    [
     "Pipelining",
     "Working on multiple instructions simultaneously: while one instruction is being executed, the next is being fetched/decoded."
    ],
    [
     "Performance balance problem and four solutions",
     "Memory speed lags behind processor speed. Solutions: more bits at one time (wider DRAM), change DRAM interface (cache), reduce frequency of memory access, increase interconnection bandwidth."
    ],
    [
     "RISC",
     "Reduced Instruction Set Computer: fixed instruction size, quick decoding, large number of registers, limited number of instructions."
    ],
    [
     "ARM",
     "Advanced RISC Machines: RISC-based microprocessors and microcontrollers, used mainly in embedded systems. High speed, small die, low power consumption."
    ]
   ],
   "qa": [
    [
     "What are the four main components of any general-purpose computer?",
     "1. Main memory, which stores both instructions and data.\n2. Arithmetic and logic unit (ALU), capable of operating on binary data.\n3. Control unit, which interprets the instructions in memory and causes them to be executed.\n4. Input and output (I/O) equipment, operated by the control unit.",
     "Lecture review question 1"
    ],
    [
     "Describe the Registers of IAS",
     "1. Memory buffer register (MBR): contains a word to be stored in memory or sent to the I/O unit, or is used to receive a word from memory or from the I/O unit.\n2. Memory address register (MAR): specifies the address in memory of the word to be written from or read into the MBR.\n3. Instruction register (IR): contains the 8-bit opcode instruction being executed.\n4. Instruction buffer register (IBR): employed to hold temporarily the right-hand instruction from a word in memory.\n5. Program counter (PC): contains the address of the next instruction pair to be fetched from memory.\n6. Accumulator (AC) and multiplier quotient (MQ): employed to hold temporarily operands and results of ALU operations. The product of two 40-bit numbers is 80 bits: the most significant 40 in the AC, the least significant in the MQ.",
     "Lecture review question 2"
    ],
    [
     "Describe the IAS Instruction Cycle",
     "The IAS repetitively performs the instruction cycle, which has two parts.\nFetch: the opcode of the next instruction is loaded into the IR and the address portion into the MAR. The instruction is either taken from the IBR, or obtained from memory by loading the PC into the MAR, memory to the MBR, then the MBR to the IBR and the IR. To simplify the electronics there is only one data path from MBR to IR.\nExecute: the circuitry interprets the opcode and executes the instruction: moving data, performing an operation in the ALU, etc.\nThe IAS had 21 instructions: data transfer, unconditional branch, conditional branch, arithmetic, address modification.",
     "Lecture review question 3"
    ],
    [
     "Draw and Describe the Flowchart of IAS Operation",
     "Fetch cycle:\n1. Is the next instruction in the IBR? If yes: IR = IBR(0:7), MAR = IBR(8:19), PC = PC + 1, with no memory access.\n2. If no: MAR = PC, MBR = M(MAR). Is the left instruction required?\n   Yes: IBR = MBR(20:39), IR = MBR(0:7), MAR = MBR(8:19). PC does not change.\n   No: IR = MBR(20:27), MAR = MBR(28:39), PC = PC + 1.\nExecution cycle: decode the instruction in IR, then one of:\n   AC = M(X): MBR = M(MAR), AC = MBR.\n   Go to M(X, 0:19): PC = MAR.\n   If AC > 0 then go to M(X, 0:19): if AC > 0, PC = MAR, else nothing.\n   AC = AC + M(X): MBR = M(MAR), AC = AC + MBR.\nThen return to the first question. The drawing is in the notes section \"Flowchart of IAS operation\".",
     "Lecture review question 4"
    ],
    [
     "At the integrated circuit level, what are the three principal constituents of a computer system?",
     "1. Gates.\n2. Memory cells.\n3. Interconnections among gates and memory cells.\n(The slides ask this question but do not print the answer; this is the answer of the course book. ‡)",
     "Lecture review question 5"
    ],
    [
     "List and explain the key characteristics of a computer family.",
     "1. Similar or identical instruction set: a program that executes on one machine will also execute on any other.\n2. Similar or identical operating system: the same basic operating system is available for all family members.\n3. Increasing speed: the rate of instruction execution increases.\n4. Increasing number of I/O ports.\n5. Increasing memory size.\n6. Increasing cost.\nThe last four increase from lower to higher family members ‡. Example: IBM System/360 (1964), the first planned family.",
     "Lecture review question 6"
    ],
    [
     "What is the key distinguishing feature of a microprocessor?",
     "All the components of the CPU are contained on a single chip. The first microprocessor was the Intel 4004 (1971, 4 bit). A microprocessor is a single VLSI chip with programmable electronic components that perform arithmetic, logic, communication and control functions.",
     "Lecture review question 7"
    ],
    [
     "What is a stored program computer?",
     "A computer in which the program is stored in main memory together with the data. The control unit gets the instructions by reading them from memory, so the program can be changed by changing the contents of memory, not by setting switches as in the ENIAC. ‡ The IAS computer, designed by von Neumann, is the example in the lecture.",
     "Lecture review question (older slides)"
    ],
    [
     "Differentiate between CISC and RISC.",
     "CISC (Complex Instruction Set Computer): a large number of instructions, many of them highly complex; variable instruction size (1, 2 or 3 bytes in the 8051), so decoding is difficult and the decoder uses a good portion of the transistors; studies showed many complex instructions were never used.\nRISC (Reduced Instruction Set Computer): a limited number of instructions of fixed size, so they are decoded quickly; a large number of registers; but the work of the assembly programmer is much more difficult. ARM is a RISC design."
    ],
    [
     "Explain the performance balance problem and its solutions.",
     "Problem: processor speed and memory capacity increased, but memory speed lags behind processor speed.\nSolutions:\n1. Increase the number of bits retrieved at one time: make DRAM \"wider\" rather than \"deeper\".\n2. Change the DRAM interface: cache.\n3. Reduce the frequency of memory access: more complex cache and cache on chip.\n4. Increase interconnection bandwidth: high speed buses and a hierarchy of buses."
    ]
   ],
   "quiz": [
    {
     "q": "What are the four main components of any general-purpose computer?",
     "o": [
      [
       "AC, MQ, MBR, MAR",
       "These are four registers of the IAS, small parts inside its CPU."
      ],
      [
       "Data channel, multiplexor, CPU, transistor",
       "The data channel and multiplexor came with the second generation, and a transistor is only a device."
      ],
      [
       "Main memory, ALU, control unit, I/O equipment",
       "Correct. These are the four parts of the stored program (IAS) computer in this chapter."
      ],
      [
       "Console controller, Omnibus, CPU, I/O module",
       "These are boxes of the PDP-8 bus figure, and the list leaves out main memory."
      ]
     ],
     "a": 2,
     "src": "Lecture review question 1"
    },
    {
     "q": "What is the key distinguishing feature of a microprocessor?",
     "o": [
      [
       "All CPU components are on a single chip",
       "Correct. This is what the slide says about the first microprocessor, the Intel 4004."
      ],
      [
       "It has a data bus of at least 8 lines",
       "The number of data bus lines does not define or name a microprocessor, and the 4004 was only 4 bit."
      ],
      [
       "It always uses a pipeline and a cache",
       "These are later speed-ups; the first microprocessors were made without them."
      ],
      [
       "It is used only in embedded systems",
       "The 8080 was general purpose, and x86 is dominant outside embedded systems."
      ]
     ],
     "a": 0,
     "src": "Lecture review question 7"
    },
    {
     "q": "How was the ENIAC programmed?",
     "o": [
      [
       "By a program stored in main memory",
       "That is the idea of the IAS, which was designed after the ENIAC to solve this problem."
      ],
      [
       "In a high-level programming language",
       "High-level languages came with the second generation, the transistor computers."
      ],
      [
       "By burning its program in ROM",
       "Burning a ROM is described for the microcontrollers of embedded systems."
      ],
      [
       "Manually, by switches",
       "Correct. The slide says it was programmed manually by switches."
      ]
     ],
     "a": 3
    },
    {
     "q": "ENIAC does 5,000 additions per second. How long do 1,000,000 additions take?",
     "o": [
      [
       "20 seconds",
       "One zero was lost in the division: 20 × 5,000 is only 100,000 additions."
      ],
      [
       "200 seconds",
       "Correct. 1,000,000 / 5,000 = 200 seconds."
      ],
      [
       "5 seconds",
       "This takes 200,000 additions per second, which is not the ENIAC's speed."
      ],
      [
       "2,000 seconds",
       "One zero too many: in 2,000 seconds it would do 10,000,000 additions."
      ]
     ],
     "a": 1
    },
    {
     "q": "How many bits does the whole IAS main memory hold?",
     "o": [
      [
       "20,000",
       "This multiplies by 20, the size of one instruction, but a word holds two of them."
      ],
      [
       "40,000",
       "Correct. 1000 words × 40 bits = 40,000 bits."
      ],
      [
       "4,096",
       "This is the number of places a 12-bit address can name, not the size in bits."
      ],
      [
       "80,000",
       "This uses 80 bits, the length of a product, instead of the 40-bit word."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which bits of an IAS word hold the address of the RIGHT instruction?",
     "o": [
      [
       "8 to 19",
       "This is the address field of the left instruction."
      ],
      [
       "20 to 27",
       "This is the opcode field of the right instruction."
      ],
      [
       "20 to 39",
       "This is the whole right instruction, opcode and address together."
      ],
      [
       "28 to 39",
       "Correct. The right instruction is bits 20 to 39: opcode 20 to 27, address 28 to 39."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which register sends the address of a word to main memory?",
     "o": [
      [
       "MAR",
       "Correct. The memory address register specifies the address of the word to be written or read."
      ],
      [
       "MBR",
       "The MBR carries the word itself, not its address."
      ],
      [
       "IR",
       "The IR holds the 8-bit opcode of the instruction being executed."
      ],
      [
       "PC",
       "The PC holds the address of the next pair, but it must be copied to the MAR first."
      ]
     ],
     "a": 0
    },
    {
     "q": "Two 40-bit numbers are multiplied on the IAS. Where is the least significant half of the product?",
     "o": [
      [
       "In the AC",
       "The AC takes the most significant 40 bits of the product."
      ],
      [
       "In the MBR",
       "The MBR carries words between memory and the CPU; results of the ALU are kept in AC and MQ."
      ],
      [
       "In the MQ",
       "Correct. The product has 80 bits: the most significant 40 in the AC and the least significant 40 in the MQ."
      ],
      [
       "In the IBR",
       "The IBR holds the right-hand instruction that is waiting, never a product."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the IAS fetch cycle, the next instruction is found in the IBR. What happens?",
     "o": [
      [
       "PC is copied to the MAR and the word is read from memory",
       "This is the path when the instruction is not in the IBR."
      ],
      [
       "The IBR is copied to the MBR, and PC keeps its value",
       "The path goes from the IBR to the IR and MAR, and PC does increase on this path."
      ],
      [
       "The left instruction of the same word is executed again",
       "The left one has already been done; the IBR holds the right one."
      ],
      [
       "IR and MAR are loaded from the IBR, and PC is incremented",
       "Correct. No memory access is required, and PC moves on because the word is finished."
      ]
     ],
     "a": 3
    },
    {
     "q": "PC = 20, the IBR is empty, and word 20 holds LOAD M(200) on the left and SUB M(201) on the right. After the fetch cycle of LOAD, what are PC and MAR?",
     "o": [
      [
       "PC = 21, MAR = 200",
       "PC is incremented only when the right instruction is taken, and SUB is still waiting."
      ],
      [
       "PC = 20, MAR = 20",
       "MAR was 20 while the word was being read, but then it is loaded with the address field 200."
      ],
      [
       "PC = 20, MAR = 200",
       "Correct. The left instruction is taken, so PC is not incremented, and MAR receives its address field."
      ],
      [
       "PC = 21, MAR = 201",
       "201 belongs to SUB; these are the values after the fetch of the right instruction."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the IAS, M(200) = 30, M(201) = 12, the IBR is empty and PC = 20. Word 20 holds LOAD M(200) on the left and SUB M(201) on the right. What is in AC after both instructions, and how many memory reads were made in total?",
     "o": [
      [
       "AC = 18, 4 reads",
       "The two instructions share one word, so there is one instruction read, not two."
      ],
      [
       "AC = 18, 3 reads",
       "Correct. 30 - 12 = 18; one read for the instruction word and one for each operand."
      ],
      [
       "AC = 42, 3 reads",
       "42 is the sum; the second instruction subtracts M(201)."
      ],
      [
       "AC = 18, 2 reads",
       "This counts the two operands only and forgets reading the instruction word."
      ]
     ],
     "a": 1
    },
    {
     "q": "An IAS word starts with the bits 00100001 000000111100. Which left instruction is it?",
     "o": [
      [
       "STOR M(60)",
       "Correct. 00100001 is STOR M(X), and 000000111100 = 32 + 16 + 8 + 4 = 60."
      ],
      [
       "LOAD M(60)",
       "The opcode of LOAD M(X) is 00000001; bit 2 is 1 here."
      ],
      [
       "STOR M(30)",
       "The address was shifted: 30 is 000000011110."
      ],
      [
       "ADD M(60)",
       "The opcode of ADD M(X) is 00000101, not 00100001."
      ]
     ],
     "a": 0
    },
    {
     "q": "AC = 23 and M(X) = 4. What do the registers hold after DIV M(X)?",
     "o": [
      [
       "MQ = 3, AC = 5",
       "The places are swapped: the quotient goes to the MQ."
      ],
      [
       "MQ = 0, AC = 92",
       "92 is 23 × 4; this is a multiplication, not a division."
      ],
      [
       "MQ = 5, AC = 3",
       "Correct. 23 / 4 = 5 remainder 3; the quotient goes to MQ and the remainder to AC."
      ],
      [
       "MQ = 4, AC = 5",
       "MQ must hold the quotient 5, and the remainder is 3; 4 is the divisor."
      ]
     ],
     "a": 2
    },
    {
     "q": "All models of the IBM System/360 family could run the same software.",
     "o": [
      [
       "True",
       "Correct. Different models could all run the same software, but with different price/performance."
      ],
      [
       "False",
       "False fits the older 7000 series: the System/360 was not compatible with it, but its own models were compatible."
      ]
     ],
     "a": 0
    },
    {
     "q": "A microprocessor with a 16-bit ALU and an 8-line external data bus is called an 8-bit microprocessor.",
     "o": [
      [
       "True",
       "It is a 16-bit microprocessor: the name follows the ALU, regardless of the data bus lines."
      ],
      [
       "False",
       "Correct. The number of bits of the ALU decides, so this one is a 16-bit microprocessor."
      ]
     ],
     "a": 1
    },
    {
     "q": "A pipelined processor has two equal stages, fetch and execute. How many time slots do 6 instructions take?",
     "o": [
      [
       "7",
       "Correct. The first instruction takes 2 slots and each of the other 5 adds one: 2 + 5 = 7."
      ],
      [
       "12",
       "This is the nonpipelined time, 6 × 2, with no overlap."
      ],
      [
       "6",
       "The last instruction still needs its execute slot after the sixth fetch."
      ],
      [
       "8",
       "This counts one slot too many; the figure shows 3 instructions in 4 slots, that is n + 1."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which problem is meant by \"performance balance\"?",
     "o": [
      [
       "Memory capacity lags behind processor speed",
       "The slide says memory capacity increased; the speed is the problem."
      ],
      [
       "Processor speed lags behind memory speed",
       "This is reversed: the processor is the faster one."
      ],
      [
       "I/O devices are faster than the buses and the processor",
       "The slide says processors can handle the I/O demands; the difficulty is moving the data."
      ],
      [
       "Memory speed lags behind processor speed",
       "Correct. Processor speed and memory capacity increased, but memory speed did not keep up."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which feature belongs to RISC?",
     "o": [
      [
       "Instructions of 1, 2 or 3 bytes",
       "Variable size is the CISC example, the 8051."
      ],
      [
       "Fixed instruction size",
       "Correct. A fixed size lets the CPU decode the instructions quickly."
      ],
      [
       "As many instructions as possible",
       "That was the CISC designers' approach; RISC has a limited number."
      ],
      [
       "Few registers",
       "The slide says RISC has a large number of registers."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which concept is essential in modern CPU architectures for executing multiple instructions?",
     "o": [
      [
       "Cache memory",
       "Cache is a small amount of fast memory between CPU and main memory. It speeds up access to data, it does not overlap instructions (L6)."
      ],
      [
       "Secondary storage",
       "Secondary storage is the external memory (disk, tape) that keeps files for a long time; it executes nothing (L7)."
      ],
      [
       "Pipelining",
       "Correct. With pipelining a processor can simultaneously work on multiple instructions: while one is being executed, the next is being fetched or decoded (L2, Speeding it up)."
      ],
      [
       "Virtual memory",
       "Virtual memory gives programs virtual addresses that the MMU translates; it is about addressing, not about overlapping instructions (L6)."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "Vacuum Tubes characteristics is/are:",
     "o": [
      [
       "Large size",
       "Large size is true (ENIAC took 15,000 square feet) but the weight and the heat are true as well."
      ],
      [
       "Heavy weight",
       "Heavy weight is true (ENIAC weighed 30 tons) but the size and the heat are true as well."
      ],
      [
       "High heat emission",
       "High heat is true (transistors are described by \"less heat\") but the size and the weight are true as well."
      ],
      [
       "All of the mentioned",
       "Correct. The ENIAC with 18,000 vacuum tubes was 15,000 square feet, 30 tons and used 140 KW, and the transistors that replaced the tubes are smaller, cheaper and give less heat (L2, First and Second generation)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "Transistors characteristics is/are:",
     "o": [
      [
       "Made from Silicon",
       "Made from silicon (sand) is true, but cheaper and less heat are on the same list (L2)."
      ],
      [
       "Cheap",
       "Cheaper than vacuum tubes is true, but silicon and less heat are on the same list (L2)."
      ],
      [
       "Low heat emission",
       "Less heat than vacuum tubes is true, but silicon and cheaper are on the same list (L2)."
      ],
      [
       "All of the mentioned",
       "Correct. Transistors: smaller, cheaper, less heat, solid state device, made from silicon (sand), so all three are right (L2, Second generation)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "Memory buffer register (MBR): Contains a word to be stored in memory or sent to the I/O unit, or is used to receive a word from memory or from the I/O unit",
     "o": [
      [
       "True",
       "Correct. This is the definition of the MBR word for word (L2, Registers of IAS)."
      ],
      [
       "False",
       "False would fit the MAR, which holds the address, not the word (L2)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "The memory format of the IAS computer consists of 40 bits.",
     "o": [
      [
       "True",
       "Correct. The IAS memory has 1000 words of 40 bits each: one number, or two 20-bit instructions (L2, IAS memory formats)."
      ],
      [
       "False",
       "20 bits is the size of one instruction, and 80 bits the product of two words; the memory word itself is 40 bits (L2)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "Instruction buffer register (IBR): Employed to hold temporarily the right-hand instruction from a word in memory",
     "o": [
      [
       "True",
       "Correct. This is the definition of the IBR word for word: the left instruction is executed first while the right one waits in the IBR (L2, Registers of IAS)."
      ],
      [
       "False",
       "The register that holds the opcode being executed is the IR, a different one from the IBR (L2)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25 Summer"
    }
   ]
  },
  {
   "n": 3,
   "title": "Computer Function, Interrupts and Interconnection",
   "notes": [
    {
     "h": "Program concept and the control unit",
     "pts": [
      "<b>Hardwired systems are inflexible.</b> Figure: data enters one box, \"sequence of arithmetic and logic functions\", and results come out. The function is built into the wiring, so a new task needs new wiring.",
      "<b>General purpose hardware can do different tasks, given correct control signals.</b> Figure: instruction codes enter an <b>instruction interpreter</b>, which sends control signals to <b>general-purpose arithmetic and logic functions</b>. Data enters this second box and results come out.",
      "<b>Instead of re-wiring, supply a new set of control signals.</b> This is the whole idea of programming.",
      "<b>What is a program?</b> A <b>sequence of steps</b>. For each step, an arithmetic or logical operation is done. For each operation, a different set of control signals is needed.",
      "<b>Function of the control unit:</b> for each operation a <b>unique code</b> is provided, e.g. ADD, MOVE. A hardware segment <b>accepts the code and issues the control signals</b>.",
      "<b>Components:</b> the <b>control unit</b> and the <b>arithmetic and logic unit</b> constitute the <b>central processing unit (CPU)</b>.",
      "Data and instructions need to get into the system and results out: this is <b>input/output</b>. Temporary storage of code and results is needed: this is <b>main memory</b>."
     ]
    },
    {
     "h": "Computer components: top level view",
     "pts": [
      "The figure has three blocks joined by the <b>system bus</b>: the <b>CPU</b>, the <b>main memory</b> and an <b>I/O module</b>.",
      "<b>Inside the CPU:</b> PC, IR, MAR, MBR, I/O AR, I/O BR and the execution unit. The table above gives each name.",
      "<b>Main memory:</b> locations numbered 0, 1, 2, ... up to n - 1. <b>Instructions and data are in the same memory</b>, only in different locations.",
      "<b>I/O module:</b> contains <b>buffers</b>, which hold data temporarily until it can be sent on. ‡"
     ],
     "table": [
      [
       "Register",
       "Full name",
       "What it holds"
      ],
      [
       "PC",
       "Program counter",
       "Address of the next instruction to fetch"
      ],
      [
       "IR",
       "Instruction register",
       "The instruction being executed"
      ],
      [
       "MAR",
       "Memory address register",
       "Address of the memory word to read or write"
      ],
      [
       "MBR",
       "Memory buffer register",
       "The word read from memory or to be written to it"
      ],
      [
       "I/O AR",
       "Input/output address register",
       "Which I/O device is addressed ‡"
      ],
      [
       "I/O BR",
       "Input/output buffer register",
       "Data exchanged with the I/O module ‡"
      ]
     ]
    },
    {
     "h": "Instruction cycle: the fetch cycle",
     "pts": [
      "The <b>instruction cycle</b> has <b>two steps</b>: the <b>fetch cycle</b> and the <b>execute cycle</b>. Figure: START, then \"Fetch next instruction\", then \"Execute instruction\", then back to fetch, or HALT.",
      "<b>(1)</b> Program Counter (PC) holds the address of the next instruction to fetch.",
      "<b>(2)</b> Processor fetches the instruction from the memory location pointed to by PC.",
      "<b>(3)</b> Increment PC, <b>unless told otherwise</b>.",
      "<b>(4)</b> The instruction is loaded into the Instruction Register (IR).",
      "<b>(5)</b> Processor interprets the instruction and performs the required actions.",
      "<b>Exam:</b> \"Explain the fetch cycle\" wants these five points and the small START / fetch / execute / HALT figure."
     ],
     "code": "START\n  |\n  v\nFetch next instruction <---+\n  |                        |\n  v                        |\nExecute instruction -------+\n  |\n  v\nHALT"
    },
    {
     "h": "Instruction cycle: the execute cycle",
     "pts": [
      "The instruction in IR asks for one of these actions (the slide list, in order):",
      "<b>Processor-memory:</b> data transfer between the CPU and main memory.",
      "<b>Processor I/O:</b> data transfer between the CPU and an I/O module.",
      "<b>Data processing:</b> some arithmetic or logical operation on data.",
      "<b>Control:</b> an instruction may specify that the <b>sequence of execution be altered</b>, e.g. jump (GOTO).",
      "<b>Slide example of control:</b> the processor fetches an instruction from location 149, which specifies that the next instruction be from location 182. The processor remembers this by <b>setting the program counter to 182</b>. On the next fetch cycle the instruction is fetched from <b>182 rather than 150</b>.",
      "<b>Combination of the above:</b> one instruction may need more than one action. For example 5941 in the next example reads memory and also adds."
     ],
     "fig": [
      "ac-3-jump"
     ],
     "figAt": {
      "ac-3-jump": 5
     },
     "figH": {
      "ac-3-jump": "The fetch cycle in five moves, and a jump from 149 to 182"
     }
    },
    {
     "h": "The machine of the example: formats, registers, opcodes",
     "pts": [
      "<b>Instruction format (16 bits):</b> bits 0 to 3 = <b>opcode</b> (4 bits), bits 4 to 15 = <b>address</b> (12 bits).",
      "<b>Integer format (16 bits):</b> bit 0 = the sign (drawn as a small box with no name), bits 1 to 15 = <b>magnitude</b>.",
      "<b>Internal CPU registers:</b> PC = address of instruction, IR = instruction being executed, AC (accumulator) = temporary storage.",
      "<b>Reading an instruction in hexadecimal:</b> one hex digit = 4 bits, so the <b>first digit is the opcode</b> and the <b>last three digits are the address</b>. 1940 = opcode 1, address 940: load AC from 940.",
      "1940 in binary is 0001 1001 0100 0000: the opcode 0001, then the address 1001 0100 0000.",
      "With 4 opcode bits there can be 2<sup>4</sup> = 16 different opcodes, and 12 address bits reach 2<sup>12</sup> = 4096 words. ‡"
     ],
     "table": [
      [
       "Opcode (binary)",
       "First hex digit",
       "Meaning"
      ],
      [
       "0001",
       "1",
       "Load AC from memory"
      ],
      [
       "0010",
       "2",
       "Store AC to memory"
      ],
      [
       "0101",
       "5",
       "Add to AC from memory"
      ]
     ],
     "fig": [
      "ac-3-format"
     ],
     "figAt": {
      "ac-3-format": 4
     },
     "figH": {
      "ac-3-format": "Flip the 16 bits: opcode, address, sign, magnitude"
     }
    },
    {
     "h": "Worked example of the lecture: addresses 300, 301, 302",
     "pts": [
      "<b>The program</b> adds the contents of the memory word at address 940 to the contents of the word at address 941 and stores the result in the latter location. Memory: 300 = 1940, 301 = 5941, 302 = 2941, 940 = 0003, 941 = 0002. The table above shows every step.",
      "<b>Step 1 (fetch):</b> the PC contains 300, the address of the first instruction. The value 1940 is loaded into IR, and the PC is incremented.",
      "<b>Step 2 (execute):</b> the first 4 bits in IR indicate that the AC is to be loaded; the remaining 12 bits specify the address 940. AC = 0003.",
      "<b>Step 3 (fetch):</b> the next instruction (5941) is fetched from location 301, and PC is incremented.",
      "<b>Step 4 (execute):</b> the old contents of the AC and the contents of location 941 are added, and the result is stored in the AC: 3 + 2 = 5, AC = 0005.",
      "<b>Step 5 (fetch):</b> the next instruction (2941) is fetched from location 302, and PC is incremented.",
      "<b>Step 6 (execute):</b> the contents of the AC are stored in location 941, so 941 = 0005. The value 0002 that was there is lost.",
      "<b>Three instructions = three fetch cycles + three execute cycles = six steps.</b> Odd steps change only IR; even steps do the work."
     ],
     "table": [
      [
       "Step",
       "PC",
       "AC",
       "IR",
       "940",
       "941"
      ],
      [
       "1",
       "300",
       "----",
       "1940",
       "0003",
       "0002"
      ],
      [
       "2",
       "301",
       "0003",
       "1940",
       "0003",
       "0002"
      ],
      [
       "3",
       "301",
       "0003",
       "5941",
       "0003",
       "0002"
      ],
      [
       "4",
       "302",
       "0005",
       "5941",
       "0003",
       "0002"
      ],
      [
       "5",
       "302",
       "0005",
       "2941",
       "0003",
       "0002"
      ],
      [
       "6",
       "303",
       "0005",
       "2941",
       "0003",
       "0005"
      ]
     ],
     "fig": [
      "ac-3-trace"
     ],
     "figAt": {
      "ac-3-trace": 7
     },
     "figH": {
      "ac-3-trace": "Run it step by step: the lecture example and every exam problem"
     }
    },
    {
     "h": "How to solve the problem in the exam, with a second trace",
     "pts": [
      "<b>Method:</b> (1) Write what each instruction means: first digit = opcode, last three = address. (2) Draw one box per step, with the memory on the left and PC, AC, IR on the right. (3) Fetch box: copy everything from the box before and change IR. (4) Execute box: load or add changes AC, store changes a memory word.",
      "<b>Which PC to write:</b> the text says the PC is incremented during the fetch, but the figure (and the official midterm answers) shows the new PC only in the <b>next box</b>. Follow the figure: 300, 301, 301, 302, 302, 303. The fetch box shows the address of the instruction being fetched; the execute box shows the next address.",
      "<b>The exam gives you Step 1 already drawn</b> (PC, empty AC, first instruction in IR). You draw steps 2 to 6. AC is empty in step 1 because nothing has been loaded yet.",
      "<b>All numbers are hexadecimal.</b> Add digit by digit: when a sum reaches 16, write (sum - 16) and carry 1. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.",
      "<b>Second trace (our numbers, table above):</b> 500 = 1A20, 501 = 5A21, 502 = 2A22. Data: A20 = 00F7, A21 = 0019, A22 = 0000. The result goes to a third location, so both numbers stay.",
      "<b>The addition of step 4:</b> 7 + 9 = 16, write 0 carry 1. F + 1 + 1 = 17, write 1 carry 1. So 00F7 + 0019 = <b>0110</b>. Check in decimal: 247 + 25 = 272 = 110 in hexadecimal.",
      "<b>End:</b> AC = 0110, PC = 503, IR = 2A22, A22 = 0110; A20 and A21 did not change."
     ],
     "table": [
      [
       "Step",
       "PC",
       "AC",
       "IR",
       "A20",
       "A21",
       "A22"
      ],
      [
       "1",
       "500",
       "----",
       "1A20",
       "00F7",
       "0019",
       "0000"
      ],
      [
       "2",
       "501",
       "00F7",
       "1A20",
       "00F7",
       "0019",
       "0000"
      ],
      [
       "3",
       "501",
       "00F7",
       "5A21",
       "00F7",
       "0019",
       "0000"
      ],
      [
       "4",
       "502",
       "0110",
       "5A21",
       "00F7",
       "0019",
       "0000"
      ],
      [
       "5",
       "502",
       "0110",
       "2A22",
       "00F7",
       "0019",
       "0000"
      ],
      [
       "6",
       "503",
       "0110",
       "2A22",
       "00F7",
       "0019",
       "0110"
      ]
     ],
     "fig": [
      "ac-3-practice"
     ],
     "figAt": {
      "ac-3-practice": 6
     },
     "figH": {
      "ac-3-practice": "Your turn: fill the boxes, with new numbers every time"
     }
    },
    {
     "h": "More traces: four and five instructions",
     "pts": [
      "<b>Third trace (table above):</b> add three numbers. 400 = 1850, 401 = 5851, 402 = 5852, 403 = 2853. Data: 850 = 001A, 851 = 0026, 852 = 000F.",
      "<b>Steps 1, 2:</b> load, AC = 001A. <b>Steps 3, 4:</b> 001A + 0026: A + 6 = 16, write 0 carry 1, then 1 + 2 + 1 = 4: AC = 0040. <b>Steps 5, 6:</b> 0040 + 000F = 004F. <b>Steps 7, 8:</b> store, 853 = 004F, PC = 404.",
      "Four instructions give 8 steps: always <b>2 steps for each instruction</b>. The last PC = first address + number of instructions.",
      "<b>Fourth trace:</b> 2FE = 1C10, 2FF = 5C11, 300 = 2C10, 301 = 5C10, 302 = 2C11. Data: C10 = 0009, C11 = 0008.<pre>#  PC   AC   IR   C10  C11\n1  2FE  ---- 1C10 0009 0008\n2  2FF  0009 1C10 0009 0008\n3  2FF  0009 5C11 0009 0008\n4  300  0011 5C11 0009 0008\n5  300  0011 2C10 0009 0008\n6  301  0011 2C10 0011 0008\n7  301  0011 5C10 0011 0008\n8  302  0022 5C10 0011 0008\n9  302  0022 2C11 0011 0008\n10 303  0022 2C11 0011 0022</pre>",
      "<b>Trap 1:</b> after 2FF comes <b>300</b>, not 2100: the PC counts in hexadecimal too.",
      "<b>Trap 2:</b> a store does not empty the AC. After step 6 AC is still 0011, and step 8 adds the <b>new</b> content of C10 (0011, not 0009): 0011 + 0011 = 0022.",
      "<b>Trap 3:</b> 9 + 8 = 17 in decimal, which is written <b>0011</b> in hexadecimal, not 0017."
     ],
     "table": [
      [
       "Step",
       "PC",
       "AC",
       "IR",
       "850",
       "851",
       "852",
       "853"
      ],
      [
       "1",
       "400",
       "----",
       "1850",
       "001A",
       "0026",
       "000F",
       "0000"
      ],
      [
       "2",
       "401",
       "001A",
       "1850",
       "001A",
       "0026",
       "000F",
       "0000"
      ],
      [
       "3",
       "401",
       "001A",
       "5851",
       "001A",
       "0026",
       "000F",
       "0000"
      ],
      [
       "4",
       "402",
       "0040",
       "5851",
       "001A",
       "0026",
       "000F",
       "0000"
      ],
      [
       "5",
       "402",
       "0040",
       "5852",
       "001A",
       "0026",
       "000F",
       "0000"
      ],
      [
       "6",
       "403",
       "004F",
       "5852",
       "001A",
       "0026",
       "000F",
       "0000"
      ],
      [
       "7",
       "403",
       "004F",
       "2853",
       "001A",
       "0026",
       "000F",
       "0000"
      ],
      [
       "8",
       "404",
       "004F",
       "2853",
       "001A",
       "0026",
       "000F",
       "004F"
      ]
     ]
    },
    {
     "h": "Interrupts and their classes",
     "pts": [
      "<b>Interrupt:</b> a mechanism by which other modules may interrupt the normal sequence of processing.",
      "<b>Program:</b> generated as a result of program execution, e.g. <b>overflow, division by zero</b>.",
      "<b>Timer:</b> generated by the internal processor timer; used in <b>pre-emptive multi-tasking</b>.",
      "<b>I/O:</b> to signal <b>completion of I/O or an error</b>.",
      "<b>Hardware failure:</b> the slide gives only the name. Examples: power failure, memory parity error. ‡",
      "<b>Exam form:</b> \"State and describe the classes of interrupts\" is review question 1: write the four names with the one line of each."
     ],
     "table": [
      [
       "Class",
       "Cause",
       "Example or use"
      ],
      [
       "Program",
       "Result of program execution",
       "Overflow, division by zero"
      ],
      [
       "Timer",
       "Internal processor timer",
       "Pre-emptive multi-tasking"
      ],
      [
       "I/O",
       "I/O module",
       "Completion of I/O or error"
      ],
      [
       "Hardware failure",
       "A hardware fault",
       "Power failure ‡"
      ]
     ]
    },
    {
     "h": "Program flow control: without and with interrupts",
     "pts": [
      "<b>The program of the figures:</b> the user program performs a series of <b>WRITE</b> calls interleaved with processing. Code segments <b>1, 2 and 3</b> are sequences of instructions that do not involve I/O. The WRITE calls are to an <b>I/O program</b>, a system utility that performs the actual I/O operation.",
      "<b>The I/O program has three sections:</b> (1) a sequence of instructions, labeled <b>4</b>, to <b>prepare</b> for the actual I/O operation; (2) the <b>actual I/O command</b>; (3) a sequence of instructions, labeled <b>5</b>, to <b>complete</b> the operation.",
      "<b>Older slides only:</b> section 5 may include setting a flag indicating the success or failure of the operation.",
      "<b>(a) No interrupts.</b> Once the I/O command is issued, the program must wait for the I/O device. The I/O operation may take a relatively long time, so the I/O program is <b>hung up</b> waiting and the user program is stopped at the WRITE call for a considerable time. Time order: 1, 4, <b>processor waits</b>, 5, 2, 4, <b>processor waits</b>, 5, 3.",
      "<b>(b) Interrupts, short I/O wait.</b> After section 4 and the I/O command, control returns to the user program. The I/O operation is <b>concurrent with processor executing</b>. When it finishes, an interrupt comes at a point marked X: section 2 is cut into 2a and 2b, and the <b>interrupt handler</b> runs section 5. Time order: 1, 4, 2a, 5, 2b, 4, 3a, 5, 3b. There is no waiting.",
      "<b>(c) Interrupts, long I/O wait.</b> The user program reaches the second WRITE call <b>before</b> the I/O operation spawned by the first call is complete, so the user program is hung up at that point. Time order: 1, 4, 2, <b>wait</b>, 5, 4, 3, <b>wait</b>, 5.",
      "<b>Even in case (c) there is a gain:</b> part of the I/O time overlaps with the execution of user instructions, so the processor waits less than in (a). ‡"
     ],
     "fig": [
      "ac-3-flow"
     ],
     "figAt": {
      "ac-3-flow": 6
     },
     "figH": {
      "ac-3-flow": "Same program, same time scale: who waits?"
     }
    },
    {
     "h": "The interrupt cycle",
     "pts": [
      "The <b>interrupt cycle</b> is <b>added to the instruction cycle</b>. The processor checks for an interrupt, indicated by an <b>interrupt signal</b>.",
      "<b>If no interrupt:</b> fetch the next instruction.",
      "<b>If an interrupt is pending:</b> (1) suspend execution of the current program; (2) save context; (3) set PC to the start address of the interrupt handler routine; (4) process the interrupt; (5) restore context and continue the interrupted program.",
      "<b>Context</b> = what the program needs to continue later, such as the PC and the other registers. ‡",
      "<b>Transfer of control via interrupts (figure):</b> the user program runs instructions 1, 2, ..., i. The interrupt occurs after instruction <b>i</b>, control goes to the interrupt handler, and after its last instruction control returns to instruction <b>i + 1</b>.",
      "<b>Instruction cycle with interrupts (code above):</b> three cycles, fetch, execute, interrupt. If interrupts are <b>disabled</b>, execution goes straight back to fetch. If <b>enabled</b>, it goes to \"check for interrupt; process interrupt\" and then to fetch. HALT leaves from execute."
     ],
     "code": "START\n  |\n  v\nFetch next instruction <--------+\n  |                             |\n  v                             |\nExecute instruction --> HALT    |\n  |       |                     |\n  |       +-(int. disabled)---->+\n  v (int. enabled)              |\nCheck for interrupt;            |\nprocess interrupt ------------->+",
     "fig": [
      "ac-3-intcycle"
     ],
     "figAt": {
      "ac-3-intcycle": 5
     },
     "figH": {
      "ac-3-intcycle": "The interrupt cycle: pending, none, disabled"
     }
    },
    {
     "h": "Multiple interrupts and their time sequence",
     "pts": [
      "<b>Approach 1, disable interrupts (sequential figure):</b> the processor will <b>ignore further interrupts</b> whilst processing one interrupt. Interrupts <b>remain pending</b> and are checked after the first interrupt has been processed. They are handled <b>in sequence as they occur</b>.",
      "Figure: user program, then handler X to its end, <b>back to the user program</b>, then handler Y, then back again.",
      "<b>Approach 2, define priorities (nested figure):</b> low priority interrupts <b>can be interrupted by higher priority interrupts</b>. When the higher priority interrupt has been processed, the processor <b>returns to the previous interrupt</b>.",
      "Figure: user program, then handler X, <b>from the middle of X</b> to handler Y, back to X, then back to the user program.",
      "<b>Time sequence example.</b> The user program begins at t = 0. At <b>t = 10</b> a printer interrupt occurs: user information is placed on the <b>system stack</b> and execution continues at the printer interrupt service routine (ISR).",
      "At <b>t = 15</b> a communications interrupt occurs. The communications line has <b>higher priority than the printer</b>, so the interrupt is honored: the printer ISR is interrupted, its state is pushed onto the stack, and execution continues at the communications ISR.",
      "At <b>t = 20</b> a disk interrupt occurs. It is of lower priority than communications, so it is <b>simply held</b>, and the communications ISR runs to completion.",
      "<b>From the figure:</b> at t = 25 the communications ISR ends. The disk has higher priority than the printer, so the disk ISR runs first, until t = 35. Then the printer ISR resumes and ends at t = 40, and the user program continues.",
      "<b>Check:</b> each ISR gets 10 time units: printer 5 + 5, communications 10, disk 10. Together 30, from t = 10 to t = 40. Priority order: communications, disk, printer."
     ],
     "table": [
      [
       "Time",
       "What runs",
       "What happened"
      ],
      [
       "0 to 10",
       "User program",
       "Start"
      ],
      [
       "10 to 15",
       "Printer ISR",
       "Printer interrupt at 10"
      ],
      [
       "15 to 25",
       "Communications ISR",
       "Interrupt at 15, higher priority; disk interrupt at 20 is held"
      ],
      [
       "25 to 35",
       "Disk ISR",
       "Communications ended; disk is above printer"
      ],
      [
       "35 to 40",
       "Printer ISR",
       "Resumes and ends"
      ],
      [
       "From 40",
       "User program",
       "Resumes"
      ]
     ],
     "fig": [
      "ac-3-isr"
     ],
     "figAt": {
      "ac-3-isr": 8
     },
     "figH": {
      "ac-3-isr": "Printer, communications, disk: who runs at each time?"
     }
    },
    {
     "h": "Interconnection structures",
     "pts": [
      "<b>Interconnection structure:</b> the collection of paths connecting the various modules of a computer (CPU, memory, I/O). <b>All the units must be connected</b>, with a different type of connection for each type of unit: memory, input/output, CPU.",
      "<b>Memory connection:</b> receives and sends <b>data</b>; receives <b>addresses</b> (of locations); receives <b>control signals</b>: Read, Write (older slides add Timing). Figure: N words, numbered 0 to N - 1.",
      "<b>I/O connection:</b> similar to memory from the computer's viewpoint. <b>Output:</b> receive data from computer, send data to peripheral. <b>Input:</b> receive data from peripheral, send data to computer.",
      "<b>I/O connection, control part:</b> receive control signals from computer; send control signals to peripherals; receive addresses from computer, e.g. <b>port number to identify peripheral</b>; send <b>interrupt signals</b> (control).",
      "<b>Figure of the I/O module:</b> on the system bus side data lines, address lines and control lines; inside data registers, status/control registers and I/O logic; on the other side one \"external device interface logic\" for each device, with data, status and control lines.",
      "<b>CPU connection:</b> reads instructions and data; writes out data (after processing); sends control signals to other units; receives (and acts on) interrupts. Figure: in = instructions, data, interrupt signals; out = address, control signals, data.",
      "<b>Five types of transfer:</b> (1) memory to processor: the processor reads an instruction or a unit of data from memory; (2) processor to memory: writes a unit of data to memory; (3) I/O to processor: reads data from an I/O device via an I/O module; (4) processor to I/O: sends data to the I/O device; (5) I/O to or from memory.",
      "<b>DMA:</b> in case 5 an I/O module is allowed to exchange data directly with memory, <b>without going through the processor</b>, using <b>Direct Memory Access (DMA)</b>."
     ],
     "fig": [
      "ac-3-bus"
     ],
     "figAt": {
      "ac-3-bus": 7
     },
     "figH": {
      "ac-3-bus": "Five types of transfer on one system bus"
     }
    },
    {
     "h": "Bus structure",
     "pts": [
      "<b>A bus is a communication pathway connecting two or more devices.</b> Usually <b>broadcast</b>: what one device sends, all devices on the bus receive.",
      "<b>Often grouped:</b> a number of channels in one bus, e.g. a 32 bit data bus is 32 separate single bit channels.",
      "<b>Data bus:</b> carries data. At this level there is no difference between \"data\" and \"instruction\". Its <b>width is a key of performance</b>: 8, 16, 32, 64 bit.",
      "<b>Address bus:</b> identifies the source or destination of data, e.g. the CPU needs to read an instruction (data) from a given location in memory. Its <b>width determines the maximum memory capacity</b> of the system.",
      "<b>8080 example:</b> a 16 bit address bus gives a 64K address space: 2<sup>16</sup> = 65,536 = 64 x 1024 locations.",
      "<b>Control bus:</b> control and timing information: memory read/write signal, interrupt request, clock signals.",
      "<b>Bus interconnection scheme:</b> a bus is a <b>shared transmission medium</b>; it must only be used by <b>one device at a time</b>. When used to connect the major computer components (CPU, memory, I/O) it is called a <b>system bus</b>.",
      "Figure: CPU, several memories and several I/O modules hang on the same three groups of lines: <b>control lines, address lines, data lines</b>. Together they are the bus."
     ],
     "table": [
      [
       "Bus",
       "Carries",
       "Width decides"
      ],
      [
       "Data bus",
       "Data and instructions",
       "Performance (8, 16, 32, 64 bit)"
      ],
      [
       "Address bus",
       "Source or destination of data",
       "Maximum memory capacity"
      ],
      [
       "Control bus",
       "Memory read/write, interrupt request, clock",
       "-"
      ]
     ],
     "fig": [
      "ac-3-width"
     ],
     "figAt": {
      "ac-3-width": 5
     },
     "figH": {
      "ac-3-width": "Two widths, two jobs: change them"
     }
    }
   ],
   "cards": [
    [
     "Program",
     "A sequence of steps. For each step an arithmetic or logical operation is done, and for each operation a different set of control signals is needed."
    ],
    [
     "Function of the control unit",
     "For each operation a unique code is provided (e.g. ADD, MOVE). A hardware segment accepts the code and issues the control signals."
    ],
    [
     "CPU = ?",
     "Control unit + arithmetic and logic unit."
    ],
    [
     "PC, IR, AC",
     "PC = address of the instruction (next to fetch). IR = instruction being executed. AC = temporary storage."
    ],
    [
     "MAR, MBR, I/O AR, I/O BR",
     "Memory address register, memory buffer register, input/output address register, input/output buffer register."
    ],
    [
     "Fetch cycle: five steps",
     "1. PC holds the address of the next instruction. 2. Fetch the instruction from the location pointed to by PC. 3. Increment PC unless told otherwise. 4. Load the instruction into IR. 5. Interpret it and perform the required actions."
    ],
    [
     "Execute cycle: types of action",
     "Processor-memory, processor I/O, data processing, control, combination of these."
    ],
    [
     "Opcodes 0001, 0010, 0101",
     "0001 = load AC from memory. 0010 = store AC to memory. 0101 = add to AC from memory. In hex: 1, 2, 5."
    ],
    [
     "Instruction format of the example machine",
     "16 bits: 4-bit opcode (bits 0 to 3) + 12-bit address (bits 4 to 15)."
    ],
    [
     "PC values in the six boxes of the 300 to 302 example",
     "300, 301, 301, 302, 302, 303. The new PC appears in the execute box."
    ],
    [
     "Interrupt",
     "A mechanism by which other modules may interrupt the normal sequence of processing."
    ],
    [
     "Four classes of interrupts",
     "Program (overflow, division by zero), timer, I/O (completion or error), hardware failure."
    ],
    [
     "Interrupt pending: five actions",
     "Suspend the current program, save context, set PC to the start address of the interrupt handler routine, process the interrupt, restore context and continue."
    ],
    [
     "Two approaches to multiple interrupts",
     "Disable interrupts: others stay pending and are handled in sequence. Define priorities: a higher priority interrupt can interrupt a lower one, then the processor returns to it."
    ],
    [
     "Interconnection structure",
     "The collection of paths connecting the various modules of a computer (CPU, memory, I/O)."
    ],
    [
     "Five types of transfer",
     "Memory to processor, processor to memory, I/O to processor, processor to I/O, I/O to or from memory (DMA)."
    ],
    [
     "Bus",
     "A communication pathway connecting two or more devices. A shared transmission medium, used by only one device at a time."
    ],
    [
     "Data bus, address bus, control bus",
     "Data bus carries data (width = performance). Address bus identifies source or destination (width = maximum memory capacity). Control bus carries control and timing information."
    ],
    [
     "System bus",
     "A bus that connects the major computer components: CPU, memory, I/O."
    ]
   ],
   "qa": [
    [
     "State and describe the classes of interrupts.",
     "1. Program: generated as a result of program execution, e.g. overflow, division by zero. 2. Timer: generated by the internal processor timer; used in pre-emptive multi-tasking. 3. I/O: to signal completion of I/O or an error. 4. Hardware failure: caused by a fault in the hardware, e.g. a power failure ‡.",
     "Lecture review question 1"
    ],
    [
     "List and briefly define two approaches to dealing with multiple interrupts.",
     "1. Disable interrupts: the processor ignores further interrupts whilst processing one interrupt. They remain pending and are checked after the first one has been processed, so interrupts are handled in sequence as they occur. 2. Define priorities: a low priority interrupt can be interrupted by a higher priority interrupt. When the higher priority interrupt has been processed, the processor returns to the previous interrupt (nested).",
     "Lecture review question 2"
    ],
    [
     "Explain the Fetch cycle.",
     "1. The program counter (PC) holds the address of the next instruction to fetch. 2. The processor fetches the instruction from the memory location pointed to by PC. 3. PC is incremented, unless told otherwise. 4. The instruction is loaded into the instruction register (IR). 5. The processor interprets the instruction and performs the required actions. Draw: START, fetch next instruction, execute instruction, back to fetch, or HALT.",
     "Lecture review question 3"
    ],
    [
     "Explain the Execute cycle.",
     "The action is one of: 1. Processor-memory: data transfer between CPU and main memory. 2. Processor I/O: data transfer between CPU and I/O module. 3. Data processing: some arithmetic or logical operation on data. 4. Control: the instruction alters the sequence of execution, e.g. jump. Example: the instruction at 149 says the next one is at 182, so PC is set to 182 and the next fetch is from 182 rather than 150. 5. A combination of the above.",
     "Lecture review question 4"
    ],
    [
     "Explain the Bus Structure.",
     "Data bus: carries data (no difference between data and instruction at this level); its width is a key of performance: 8, 16, 32, 64 bit. Address bus: identifies the source or destination of data; its width determines the maximum memory capacity, e.g. the 8080 has a 16 bit address bus giving 64K address space. Control bus: control and timing information: memory read/write signal, interrupt request, clock signals.",
     "Lecture review question 5"
    ],
    [
     "Execute the three instructions in addresses 300, 301 and 302. Memory: 300 = 1940, 301 = 5941, 302 = 2941, 940 = 0003, 941 = 0002. Opcodes: 0001 load AC, 0010 store AC, 0101 add to AC.",
     "Step 1: PC = 300, AC empty, IR = 1940. Step 2: PC = 301, AC = 0003, IR = 1940. Step 3: PC = 301, AC = 0003, IR = 5941. Step 4: PC = 302, AC = 0003 + 0002 = 0005, IR = 5941. Step 5: PC = 302, AC = 0005, IR = 2941. Step 6: PC = 303, AC = 0005, IR = 2941, and location 941 = 0005. Location 940 stays 0003.",
     "Lecture review question 6"
    ],
    [
     "What does the processor do in the interrupt cycle?",
     "It checks for an interrupt, indicated by an interrupt signal. If there is no interrupt it fetches the next instruction. If an interrupt is pending it suspends execution of the current program, saves its context, sets the PC to the start address of the interrupt handler routine, processes the interrupt, then restores the context and continues the interrupted program."
    ],
    [
     "A user program starts at t = 0. Printer interrupt at t = 10, communications at t = 15, disk at t = 20. Each service routine needs 10 units; priority is communications, then disk, then printer. Show what runs at each time.",
     "0 to 10 user program; 10 to 15 printer ISR; 15 to 25 communications ISR (higher priority than the printer; the disk interrupt at 20 is held); 25 to 35 disk ISR (higher priority than the printer); 35 to 40 printer ISR, the remaining 5 units; from 40 the user program continues.",
     "Lecture example"
    ],
    [
     "Compare the use of the processor with and without interrupts when a program calls WRITE.",
     "Without interrupts, after the I/O command the program must wait for the device, so the user program is stopped at the WRITE call for a considerable time. With interrupts, the I/O operation runs concurrently with the user program, and the device interrupts when it finishes; the interrupt handler then runs the completing section. If the I/O wait is long, the user program may reach the next WRITE before the first I/O is complete and it hangs up there."
    ]
   ],
   "quiz": [
    {
     "q": "Execute the three instructions in addresses 300 (1940), 301 (5941) and 302 (2941), where 940 = 0003 and 941 = 0002. (1 = load AC, 2 = store AC, 5 = add to AC.) What is in location 941 at the end?",
     "o": [
      [
       "0002",
       "This is the old content of 941. The last instruction, 2941, writes the AC over it."
      ],
      [
       "0003",
       "This is the AC after the load only. The instruction 5941 adds 0002 to it before the store."
      ],
      [
       "0005",
       "Correct. AC = 0003, then 0003 + 0002 = 0005, and 2941 stores AC in location 941."
      ],
      [
       "0008",
       "This adds 0003 one time too many: there is only one load and one add."
      ]
     ],
     "a": 2,
     "src": "Lecture review question 6"
    },
    {
     "q": "Which class of interrupt is generated by overflow or division by zero?",
     "o": [
      [
       "Program",
       "Correct. A program interrupt is generated as a result of program execution, e.g. overflow, division by zero."
      ],
      [
       "Timer",
       "The timer interrupt comes from the internal processor timer and is used in pre-emptive multi-tasking."
      ],
      [
       "I/O",
       "The I/O interrupt signals completion of an I/O operation or an error in it."
      ],
      [
       "Hardware failure",
       "This class is for faults of the machine itself, not for a wrong calculation in a program."
      ]
     ],
     "a": 0,
     "src": "Lecture review question 1"
    },
    {
     "q": "While processing one interrupt the processor ignores further interrupts, which remain pending. Which approach to multiple interrupts is this?",
     "o": [
      [
       "Define priorities",
       "With priorities a higher priority interrupt is not ignored: it interrupts the one being processed."
      ],
      [
       "Direct memory access",
       "DMA is a way to move data between I/O and memory, not a way to order interrupts."
      ],
      [
       "Nested processing",
       "Nested is the figure of the priority approach: handler Y starts in the middle of handler X."
      ],
      [
       "Disable interrupts",
       "Correct. The others stay pending and are checked after the first one is processed, in sequence as they occur."
      ]
     ],
     "a": 3,
     "src": "Lecture review question 2"
    },
    {
     "q": "In the execute cycle, an instruction fetched from location 149 specifies that the next instruction be from location 182. What does the processor do?",
     "o": [
      [
       "It loads 182 into the accumulator",
       "The AC is temporary storage for data; the address of the next instruction belongs in the PC."
      ],
      [
       "It sets the program counter to 182",
       "Correct. This is a control action: the next fetch is from 182 rather than 150."
      ],
      [
       "It fetches from 150 first, then from 182",
       "The sequence is altered at once: 150 is skipped, because PC no longer holds 150."
      ],
      [
       "It writes the number 182 into location 149",
       "No memory word is changed by a jump; only the program counter changes."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The 8080 has a 16 bit address bus. How large is its address space?",
     "o": [
      [
       "16K",
       "16 is the number of address lines, not the number of thousands. 16K would need only 14 lines."
      ],
      [
       "64K",
       "Correct. 2^16 = 65,536 = 64 x 1024 locations."
      ],
      [
       "32K",
       "32K = 2^15 needs 15 address lines. With 16 lines the space is twice as large."
      ],
      [
       "1M",
       "1M = 2^20 needs 20 address lines, four more than the 8080 has."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "In the time sequence example, a disk interrupt occurs at t = 20 while the communications ISR is running (15 to 25). When does the disk ISR start?",
     "o": [
      [
       "t = 20",
       "It would start at 20 only if the disk had higher priority than the communications line."
      ],
      [
       "t = 35",
       "35 is the time at which the disk ISR ends and the printer ISR resumes."
      ],
      [
       "t = 40",
       "40 is when the printer ISR ends and the user program continues."
      ],
      [
       "t = 25",
       "Correct. The disk has lower priority than communications, so it is held until the communications ISR ends at 25."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "450 = 1A30, 451 = 5A31, 452 = 2A31; A30 = 001B, A31 = 0017 (hexadecimal). What is in A31 after the three instructions?",
     "o": [
      [
       "0032",
       "Correct. B + 7 = 11 + 7 = 18: write 2, carry 1; 1 + 1 + 1 = 3. The sum 0032 is stored in A31."
      ],
      [
       "0050",
       "This is the decimal sum 27 + 23 = 50. Memory words are written in hexadecimal: 50 decimal = 32 hex."
      ],
      [
       "0022",
       "The carry was forgotten: B + 7 gives 2 and a carry of 1 to the next digit."
      ],
      [
       "001B",
       "This is only the value loaded from A30. The add and the store come after it."
      ]
     ],
     "a": 0
    },
    {
     "q": "What does the instruction 2C4F do in the machine of the lecture?",
     "o": [
      [
       "It loads AC from location C4F",
       "Load is the opcode 0001, so the word would be 1C4F."
      ],
      [
       "It adds location C4F to AC",
       "Add is the opcode 0101, so the word would be 5C4F."
      ],
      [
       "It stores AC in location C4F",
       "Correct. The first digit 2 = 0010 = store AC to memory, and the address is C4F."
      ],
      [
       "It stores AC in location 2C4",
       "The address is the last three digits, C4F. The digit 2 is the opcode and not part of the address."
      ]
     ],
     "a": 2
    },
    {
     "q": "A program of three instructions (no jump) starts at address 7FE. What is in the PC after the third instruction is executed?",
     "o": [
      [
       "800",
       "800 is the address of the third instruction itself; after executing it the PC points to the next one."
      ],
      [
       "7FF",
       "7FF is the address of the second instruction, so this is the PC after one instruction only."
      ],
      [
       "801",
       "Correct. The instructions are at 7FE, 7FF and 800, so the next address is 801."
      ],
      [
       "802",
       "This counts four instructions. 7FE + 3 = 801 in hexadecimal."
      ]
     ],
     "a": 2
    },
    {
     "q": "600 = 1800, 601 = 5801, 602 = 5801, 603 = 2801; 800 = 0008, 801 = 0009. What is in 801 after the four instructions?",
     "o": [
      [
       "001A",
       "Correct. 8 + 9 = 17 = 0011 hex, then 0011 + 0009 = 001A, which is stored in 801."
      ],
      [
       "0026",
       "26 is the decimal value of 8 + 9 + 9. In hexadecimal it is written 1A."
      ],
      [
       "0011",
       "This is the AC after the first add only. The instruction 5801 is executed twice."
      ],
      [
       "0009",
       "This is the old value; the last instruction 2801 stores AC over it."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which program makes location 901 equal to the sum of the old contents of 900 and 901?",
     "o": [
      [
       "1900, 5901, 2900",
       "It computes the right sum but stores it in 900, so 901 keeps its old value."
      ],
      [
       "2900, 5901, 1901",
       "It begins with a store and ends with a load, so 901 is never written."
      ],
      [
       "1900, 2901, 5901",
       "The store comes before the add, so 901 receives a copy of 900 and not the sum."
      ],
      [
       "1900, 5901, 2901",
       "Correct. Load 900, add 901, store in 901."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the instruction cycle with interrupts, what happens after the execute step when interrupts are disabled?",
     "o": [
      [
       "The interrupt handler starts",
       "The handler starts only from the interrupt cycle, which is entered when interrupts are enabled."
      ],
      [
       "The next instruction is fetched",
       "Correct. The path \"interrupts disabled\" goes straight back to the fetch cycle."
      ],
      [
       "The processor halts",
       "HALT is reached only by an instruction that ends the program, not by disabling interrupts."
      ],
      [
       "The context is saved on the stack",
       "Saving context is part of processing an interrupt, and here no interrupt is checked."
      ]
     ],
     "a": 1
    },
    {
     "q": "What identifies the source or destination of data on the system bus?",
     "o": [
      [
       "The data bus",
       "It carries the data or instruction itself; its width is a key of performance."
      ],
      [
       "The address bus",
       "Correct. It carries the location, and its width sets the maximum memory capacity."
      ],
      [
       "The control bus",
       "It carries control and timing information such as memory read/write and clock signals."
      ],
      [
       "The I/O buffers",
       "Buffers inside the I/O module hold data for a while; they are not part of the bus."
      ]
     ],
     "a": 1
    },
    {
     "q": "DMA lets an I/O module exchange data with memory without going through the processor.",
     "o": [
      [
       "True",
       "Correct. This is the fifth type of transfer: I/O to or from memory, using Direct Memory Access."
      ],
      [
       "False",
       "Going through the processor is what the transfers \"I/O to processor\" and \"processor to I/O\" do."
      ]
     ],
     "a": 0
    },
    {
     "q": "Several devices may transmit on the same bus at the same time.",
     "o": [
      [
       "True",
       "A bus is a shared transmission medium. If two devices send together, their signals mix and are garbled ‡."
      ],
      [
       "False",
       "Correct. A bus must only be used by one device at a time."
      ]
     ],
     "a": 1
    },
    {
     "q": "When there are no interrupts, the processor waits during the I/O operation after each WRITE call.",
     "o": [
      [
       "True",
       "Correct. In figure (a) the time order is 1, 4, wait, 5: the user program is stopped at the WRITE call."
      ],
      [
       "False",
       "Working during the I/O operation is possible only when the device can interrupt at the end, as in figures (b) and (c)."
      ]
     ],
     "a": 0
    },
    {
     "q": "Where are the instructions and the data of a running program kept in the top level view?",
     "o": [
      [
       "Instructions in the I/O module, data in memory",
       "The I/O module only has buffers for data on the way to or from a device."
      ],
      [
       "Both in the PC and IR registers of the CPU",
       "PC holds one address and IR one instruction; a whole program does not fit there."
      ],
      [
       "Instructions in the control unit, data in the ALU",
       "This is the idea of a hardwired machine. Here the program is stored in memory and fetched."
      ],
      [
       "Both in main memory, in different locations",
       "Correct. The figure shows instruction words and data words in the same main memory."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which signals does the memory module receive from the control lines?",
     "o": [
      [
       "Read and Write",
       "Correct. Memory receives the control signals Read and Write, besides addresses and data."
      ],
      [
       "Interrupt signals",
       "Interrupt signals are sent by I/O modules and received by the CPU."
      ],
      [
       "Port numbers",
       "A port number is an address that identifies a peripheral for an I/O module."
      ],
      [
       "Opcodes",
       "An opcode is part of an instruction word; the control unit of the CPU uses it."
      ]
     ],
     "a": 0
    },
    {
     "q": "Program counter (PC): Contains the address of the next instruction to be fetched from memory.",
     "o": [
      [
       "True",
       "Correct. The PC holds the address of the next instruction to fetch (L3, Fetch cycle; L2 says \"next instruction pair\" for the IAS, since one word has two instructions)."
      ],
      [
       "False",
       "The instruction being executed now is in the IR; the PC points to the next one (L2, Registers of IAS)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25 Summer"
    }
   ]
  },
  {
   "n": 4,
   "title": "Instruction Sets and Addressing Modes",
   "notes": [
    {
     "h": "Instruction set and the elements of an instruction",
     "pts": [
      "<b>Instruction set:</b> the complete collection of instructions that are understood by a CPU. It is <b>machine code</b>, in <b>binary</b>, usually represented by <b>assembly codes</b>.",
      "<b>(1) Operation code (opcode)</b>, \"do this\": specifies the operation to be performed (e.g. ADD, I/O). The operation is specified by a binary code, the opcode.",
      "<b>(2) Source operand reference</b>, \"to this\": the operation may involve one or more source operands, that is, operands that are <b>inputs</b> for the operation.",
      "<b>(3) Result operand reference</b>, \"put the answer here\".",
      "<b>(4) Next instruction reference</b>, \"when you have done that, do this...\": tells the processor where to fetch the next instruction after the execution of this instruction is complete.",
      "<b>Where are the operands?</b> Main memory (or cache), CPU register, I/O device."
     ],
     "table": [
      [
       "Element",
       "In plain words"
      ],
      [
       "Operation code",
       "Do this"
      ],
      [
       "Source operand reference",
       "To this"
      ],
      [
       "Result operand reference",
       "Put the answer here"
      ],
      [
       "Next instruction reference",
       "When you have done that, do this..."
      ]
     ]
    },
    {
     "h": "Instruction representation and types",
     "pts": [
      "In machine code each instruction has a <b>unique bit pattern</b>. Opcodes are represented by <b>abbreviations</b> (symbolic representation; the older slides call them <b>mnemonics</b>) that indicate the operation; the table above lists the common ones.",
      "Operands can also be represented in this way: <b>ADD A,B</b>.",
      "<b>Simple instruction format (figure):</b> 16 bits = <b>opcode 4 bits</b> + <b>operand reference 6 bits</b> + <b>operand reference 6 bits</b>.",
      "So this format has room for 2<sup>4</sup> = 16 opcodes, and each reference can name 2<sup>6</sup> = 64 places. ‡",
      "<b>Instruction types (four):</b><br>(1) <b>Data processing:</b> arithmetic and logic instructions.<br>(2) <b>Data storage (main memory):</b> movement of data into or out of register and/or memory locations.<br>(3) <b>Data movement (I/O):</b> I/O instructions.<br>(4) <b>Program flow control:</b> test and branch instructions."
     ],
     "table": [
      [
       "Mnemonic",
       "Meaning"
      ],
      [
       "ADD",
       "Add"
      ],
      [
       "SUB",
       "Subtract"
      ],
      [
       "MUL",
       "Multiply"
      ],
      [
       "DIV",
       "Divide"
      ],
      [
       "LOAD",
       "Load data from memory"
      ],
      [
       "STOR",
       "Store data to memory"
      ]
     ],
     "fig": [
      "ac-4-format"
     ],
     "figAt": {
      "ac-4-format": 3
     },
     "figH": {
      "ac-4-format": "Share out the bits: how far can each reference reach?"
     }
    },
    {
     "h": "Number of addresses: 3, 2, 1, 0",
     "pts": [
      "<b>3 addresses (OP a, b, c):</b> operand 1, operand 2, result: a = b + c. Not common, because it needs very long words to hold everything.",
      "<b>2 addresses (OP a, b):</b> one address doubles as operand and result: a = a + b. Reduces the length of the instruction, but requires some extra work: temporary storage to hold some results.",
      "<b>1 address (OP a):</b> the second address is <b>implicit</b>, usually a register (the <b>accumulator</b>). Common on early machines.",
      "<b>0 (zero) addresses:</b> all addresses implicit; uses a <b>stack</b>. Slide example: push a, push b, add, pop c gives c = a + b.",
      "<b>The same work in all four forms</b> (our example, c = a + b, in the code above): the number of instructions grows from 1 to 4 as the addresses go from 3 to 0. MOVE copies its second operand to the first.",
      "Push and pop themselves do name an address (push a). \"Zero-address\" describes the operation instructions such as <b>add</b>. ‡"
     ],
     "code": "3 addresses:  ADD  c, a, b\n\n2 addresses:  MOVE c, a\n              ADD  c, b\n\n1 address:    LOAD a\n              ADD  b\n              STOR c\n\n0 addresses:  push a\n              push b\n              add\n              pop  c",
     "table": [
      [
       "Addresses",
       "Form",
       "Implicit part"
      ],
      [
       "3",
       "OP a, b, c: a = b + c",
       "None"
      ],
      [
       "2",
       "OP a, b: a = a + b",
       "None; one address is used twice"
      ],
      [
       "1",
       "OP a: AC = AC OP a",
       "Accumulator"
      ],
      [
       "0",
       "OP",
       "Top of the stack"
      ]
     ],
     "fig": [
      "ac-4-addr"
     ],
     "figAt": {
      "ac-4-addr": 4
     },
     "figH": {
      "ac-4-addr": "c = a + b on four machines: 3, 2, 1 and 0 addresses"
     }
    },
    {
     "h": "More addresses or fewer addresses?",
     "pts": [
      "<b>More addresses:</b> more complex instructions; more registers (inter-register operations are quicker); fewer instructions per program.",
      "<b>Fewer addresses:</b> less complex instructions; more instructions per program; faster fetch/execution of instructions.",
      "<b>Review question 3</b> asks for advantages and disadvantages: read the table by row. Fewer instructions is the advantage of many addresses; faster fetch is the advantage of few."
     ],
     "table": [
      [
       "",
       "More addresses",
       "Fewer addresses"
      ],
      [
       "Each instruction",
       "More complex",
       "Less complex"
      ],
      [
       "Program length",
       "Fewer instructions",
       "More instructions"
      ],
      [
       "Speed",
       "More registers: inter-register operations are quicker",
       "Faster fetch/execution of instructions"
      ]
     ]
    },
    {
     "h": "Types of operand and types of operation",
     "pts": [
      "<b>Types of operand:</b><br>(1) <b>Addresses</b><br>(2) <b>Numbers:</b> binary integer, binary floating point, decimal<br>(3) <b>Characters:</b> a common form of data is text or character strings, ASCII etc.<br>(4) <b>Logical data:</b> bits or flags",
      "The number of different <b>opcodes varies widely</b> from machine to machine, but the same general <b>types of operations</b> are found on all machines.",
      "<b>The seven types:</b> (1) data transfer, (2) arithmetic, (3) logical, (4) conversion, (5) I/O, (6) system control, (7) transfer of control.",
      "<b>1. Data transfer</b> must specify the <b>source</b>, the <b>destination</b> and the <b>amount of data</b>.",
      "There may be <b>different instructions for different movements</b> (register to register, register to memory, memory to register, memory to memory), e.g. <b>IBM 370</b>. Or <b>one instruction and different addresses</b>, where the operand itself says whether it is a register or memory, e.g. <b>VAX</b>.",
      "<b>2. Arithmetic:</b> most machines provide add, subtract, multiply and divide, for <b>signed integer (fixed-point)</b> numbers and <b>floating-point</b> numbers.",
      "<b>Single-operand arithmetic:</b> <b>absolute</b> (take the absolute value), <b>negate</b> (negate the operand), <b>increment</b> (add 1), <b>decrement</b> (subtract 1)."
     ]
    },
    {
     "h": "3. Logical operations: shift and rotate",
     "pts": [
      "<b>Bitwise operations:</b> AND, OR, NOT. The table above is the slide example: input <b>10100110</b>, each operation by 3 bits.",
      "<b>Logical shift:</b> the bits of a word are shifted left or right. On one end the bit shifted out is <b>lost</b>; on the other end a <b>0 is shifted in</b>. Useful primarily for isolating fields within a word.",
      "<b>Arithmetic shift</b> treats the data as a <b>signed integer</b> and does <b>not shift the sign bit</b>.",
      "<b>Right arithmetic shift:</b> the sign bit is <b>replicated</b> into the bit position to its right. It corresponds to a <b>division by 2</b>, with truncation for odd numbers. 11110100 (-12) becomes 11111010 (-6).",
      "<b>Left arithmetic shift:</b> a logical left shift is performed on all bits <b>but the sign bit</b>, which is retained. It corresponds to a <b>multiplication by 2</b> when there is <b>no overflow</b>. 11110100 (-12) becomes 11101000 (-24).",
      "<b>Rotate (cyclic shift)</b> preserves <b>all</b> of the bits: the bit that leaves one end enters at the other. One use: bring each bit successively into the leftmost bit, where it can be identified by testing the sign of the data (treated as a number).",
      "<b>Second example (ours), 10010110 by 2 bits:</b> logical right 00100101, logical left 01011000, arithmetic right 11100101, arithmetic left 11011000, right rotate 10100101, left rotate 01011010.",
      "<b>Difference between arithmetic and logical shift</b> (review question 6): the logical shift moves every bit and fills with 0. The arithmetic shift keeps the sign bit, and on a right shift it fills with copies of it, so the sign of the number stays correct."
     ],
     "table": [
      [
       "Input",
       "Operation",
       "Result"
      ],
      [
       "10100110",
       "Logical right shift (3 bits)",
       "00010100"
      ],
      [
       "10100110",
       "Logical left shift (3 bits)",
       "00110000"
      ],
      [
       "10100110",
       "Arithmetic right shift (3 bits)",
       "11110100"
      ],
      [
       "10100110",
       "Arithmetic left shift (3 bits)",
       "10110000"
      ],
      [
       "10100110",
       "Right rotate (3 bits)",
       "11010100"
      ],
      [
       "10100110",
       "Left rotate (3 bits)",
       "00110101"
      ]
     ],
     "fig": [
      "ac-4-shift"
     ],
     "figAt": {
      "ac-4-shift": 5
     },
     "figH": {
      "ac-4-shift": "The shift bench: logical, arithmetic and rotate, bit by bit"
     }
    },
    {
     "h": "Conversion, I/O, system control, transfer of control",
     "pts": [
      "<b>4. Conversion:</b> instructions that change the format, or operate on the format, of data. Example: converting from decimal to binary.",
      "<b>5. Input/output</b> may be: specific instructions; done using data movement instructions (<b>memory mapped</b>); done by a separate controller (<b>DMA</b>).",
      "<b>6. System control:</b> instructions that can be executed only while the processor is in a certain <b>privileged state</b> or is executing a program in a special privileged area of memory. They are <b>reserved for the operating system</b>.",
      "<b>7. Transfer of control</b> has four kinds: (a) <b>branch</b> instructions, e.g. branch to x if result is zero; (b) <b>skip</b> instructions, e.g. increment and skip if zero; (c) <b>subroutine (procedure) call</b> instructions; (d) <b>interrupt call</b> instructions.",
      "<b>Skip example (code above):</b> ISZ adds 1 to Register1. If the result is <b>not zero</b>, the next instruction, Branch xxxx, is executed and goes back to the loop. If it is <b>zero</b>, the branch is skipped and ADD A is executed.",
      "If Register1 starts at -3, it becomes -2, -1, 0: the branch is taken twice and skipped the third time. ‡"
     ],
     "code": "xxxx  ...\n      ISZ    Register1\n      Branch xxxx\n      ADD    A",
     "fig": [
      "ac-4-isz"
     ],
     "figAt": {
      "ac-4-isz": 5
     },
     "figH": {
      "ac-4-isz": "Increment and skip if zero: run the loop"
     }
    },
    {
     "h": "Addressing modes: why, and 1. immediate",
     "pts": [
      "The address field in a typical instruction format is <b>relatively small</b>, but we would like to reference a <b>large range of locations</b> in main memory. To achieve this, a variety of addressing techniques is used.",
      "<b>The seven modes:</b> (1) immediate, (2) direct, (3) indirect, (4) register, (5) register indirect, (6) displacement (indexed), (7) stack.",
      "<b>Notation:</b> A = content of the address field; R = the register named in the instruction; <b>EA</b> = effective address, the real place of the operand; <b>(X) = the contents of X</b>.",
      "<b>Immediate addressing:</b> the operand is <b>part of the instruction</b>: operand = address field.<br><pre>Instruction\n+--------+---------------+\n| Opcode |    Operand    |\n+--------+---------------+</pre>",
      "Example: <b>ADD 5</b> adds 5 to the contents of the accumulator; 5 is the operand.",
      "<b>Advantages:</b> no memory reference to fetch data; fast. <b>Disadvantage:</b> limited range, because the number must fit in the address field."
     ]
    },
    {
     "h": "2. Direct and 3. indirect addressing",
     "pts": [
      "<b>Direct:</b> the address field contains the <b>address of the operand</b>: EA = A.<br><pre>Instruction\n+--------+-----------+\n| Opcode | Address A |\n+--------+-----------+\n               |\n               |     Memory\n               |   +---------+\n               |   |         |\n               +-&gt; A Operand |\n                   |         |\n                   +---------+</pre>",
      "Example: <b>ADD A</b> adds the contents of cell A to the accumulator: look in memory at address A for the operand.",
      "<b>Advantages of direct:</b> single memory reference to access data; no additional calculations to work out the effective address. <b>Disadvantage:</b> limited address space.",
      "<b>Indirect:</b> the memory cell pointed to by the address field contains the <b>address of (pointer to) the operand</b>: EA = (A). Look in A, find an address and look there for the operand.<br><pre>Instruction\n+--------+-----------+\n| Opcode | Address A |\n+--------+-----------+\n    |\n    |      Memory\n    |   +--------------------+\n    +-&gt; A Pointer to operand |--+\n        |                    |  |\n        |      Operand       |&lt;-+\n        +--------------------+</pre>",
      "Example: <b>ADD (A)</b> adds the contents of the cell pointed to by the contents of A to the accumulator.",
      "<b>Advantages of indirect:</b> large address space, 2<sup>n</sup> where n = word length; may be nested, multilevel, cascaded, e.g. EA = (((A))). <b>Disadvantage:</b> multiple memory accesses to find the operand, hence slower.",
      "<b>Drawing tip:</b> in direct one arrow reaches the operand; in indirect the arrow reaches a cell called \"pointer to operand\", and a second arrow goes from it to the operand <b>in the same memory</b>."
     ]
    },
    {
     "h": "4. Register and 5. register indirect addressing",
     "pts": [
      "<b>Register:</b> the operand is held <b>in the register</b> named in the address field: EA = R.<br><pre>Instruction\n+--------+--------------------+\n| Opcode | Register address R |\n+--------+--------------------+\n               |\n               |    Registers\n               |   +---------+\n               |   |         |\n               +-&gt; R Operand |\n                   |         |\n                   +---------+</pre>",
      "Limited number of registers, so a <b>very small address field</b> is needed: shorter instructions, faster instruction fetch.",
      "<b>Advantages of register:</b> no memory access, very fast execution, very small address field. <b>Disadvantage:</b> very limited address space.",
      "Multiple registers help performance, but this requires good assembly programming or compiler writing. In C: <b>register int a;</b>",
      "The slide ends with \"Direct addressing\": register addressing is similar to direct addressing, but the field refers to a register instead of a memory cell.",
      "<b>Register indirect:</b> an indirect addressing where the operand is in the <b>memory cell pointed to by the contents of register R</b>: EA = (R).<br><pre>Instruction\n+--------+--------------------+\n| Opcode | Register address R |\n+--------+--------------------+\n   |\n   |  Registers        Memory\n   | +------------+  +---------+\n   | |            |  |         |\n   +&gt;R Pointer to |-&gt;| Operand |\n     | operand    |  |         |\n     +------------+  +---------+</pre>",
      "<b>Advantages of register indirect:</b> large address space (2<sup>n</sup>); <b>one fewer memory access than indirect</b> addressing. <b>Disadvantage:</b> it still needs one memory reference for the operand."
     ]
    },
    {
     "h": "6. Displacement addressing",
     "pts": [
      "<b>EA = A + (R).</b> The address field holds <b>two values</b>: A = base value, R = register that holds the displacement, <b>or vice versa</b>.<br><pre>Instruction\n+------+----------+---------+\n|Opcode|Register R|Address A|\n+------+----------+---------+\n            |          |\n            v          |\n      Registers        |\n      [  (R)  ]------&gt;(+)\n                       | A + (R)\n                       v  Memory\n                 [ Operand ]</pre>",
      "<b>The diagram:</b> the instruction has three fields: opcode, register R, address A. The contents of R and the value A enter an adder (+), and its output points to the operand in memory. The slide labels the register cell \"pointer to operand\".",
      "<b>(1) Relative addressing: EA = A + (PC).</b> Get the operand from A cells away from the current location pointed to by PC. The register is the PC.",
      "<b>(2) Base-register addressing:</b> A holds the <b>displacement</b>; R holds a pointer to the <b>base address</b>.",
      "<b>(3) Indexing: A = base, R = displacement.</b> Good for accessing arrays: EA = A + R, then R++ to reach the next element. The slide writes A + R; it means the contents of R, A + (R).",
      "<b>Array example (ours):</b> the array starts at A = 500 and each element takes one cell. R = 0, 1, 2 gives EA = 500, 501, 502.",
      "<b>Advantage:</b> flexible, the same instruction reaches many places by changing R. <b>Disadvantage:</b> an addition is needed to work out EA. ‡"
     ],
     "table": [
      [
       "Use",
       "A holds",
       "Register holds"
      ],
      [
       "Relative",
       "Displacement",
       "PC: current location"
      ],
      [
       "Base-register",
       "Displacement",
       "Base address"
      ],
      [
       "Indexing",
       "Base address",
       "Displacement (index)"
      ]
     ],
     "fig": [
      "ac-4-disp"
     ],
     "figAt": {
      "ac-4-disp": 5
     },
     "figH": {
      "ac-4-disp": "A + (R) three ways: indexing, base-register, relative"
     }
    },
    {
     "h": "7. Stack addressing and the combinations",
     "pts": [
      "<b>Stack addressing:</b> the operand is <b>(implicitly) on top of the stack</b>. Example: <b>ADD</b> pops the top two items from the stack and adds them.",
      "After the addition the result is pushed back, so it is the new top (as \"pop c\" in the zero-address example shows). ‡",
      "<b>Advantage:</b> no address in the instruction, so it is short. <b>Disadvantage:</b> only the top of the stack can be used. ‡",
      "<b>Review question 8, draw EA = (A + (R)).</b> Add A and the contents of R <b>first</b>; the sum is the address of a memory cell that holds a <b>pointer</b>; follow it to the operand.<br><pre>Instruction\n+------+----------+---------+\n|Opcode|Register R|Address A|\n+------+----------+---------+\n            |          |\n            v          |\n      Registers        |\n      [  (R)  ]------&gt;(+)\n                       | A + (R)\n                       v  Memory\n          [ Pointer to operand ]\n                       |\n                       v\n                 [ Operand ]</pre>",
      "<b>Older slides only, \"Combinations\":</b> the drawing above is called <b>Preindex, EA = (A + (R))</b>: the index is added before the indirection.",
      "<b>Older slides only: Postindex, EA = (A) + (R)</b>: first read the pointer in cell A, <b>then</b> add the contents of R to it. Both drawings were given as homework.<br><pre>Instruction\n+------+----------+---------+\n|Opcode|Register R|Address A|\n+------+----------+---------+\n            |          |\n            |          v  Memory\n            |    A: [ Pointer ]\n            v          | (A)\n      Registers        v\n      [  (R)  ]------&gt;(+)\n                       | (A) + (R)\n                       v  Memory\n                 [ Operand ]</pre>",
      "<b>Count the memory accesses:</b> both combinations need two, one for the pointer and one for the operand."
     ]
    },
    {
     "h": "All modes on one set of numbers",
     "pts": [
      "<b>Given (our numbers, decimal):</b> A = 300, register R contains 120, PC = 205. Memory: 120 = 88, 300 = 450, 420 = 640, 450 = 17, 505 = 33, 570 = 61, 640 = 75. The table above finds the operand in each mode.",
      "<b>Direct against indirect:</b> direct stops at cell 300 and takes 450 as the number. Indirect treats 450 as an address and takes 17 from it.",
      "<b>Register against register indirect:</b> register takes 120 itself; register indirect goes to cell 120 and takes 88.",
      "<b>Preindex against postindex:</b> preindex: 300 + 120 = 420, cell 420 holds 640, cell 640 holds 75. Postindex: cell 300 holds 450, 450 + 120 = 570, cell 570 holds 61.",
      "<b>Relative:</b> we take PC = 205 as given. In a real machine the PC has already been incremented when the EA is computed. ‡",
      "<b>Memory references for the operand:</b> immediate 0, register 0; direct 1, register indirect 1, displacement 1; indirect 2 (more if nested)."
     ],
     "table": [
      [
       "Mode",
       "EA",
       "Operand"
      ],
      [
       "Immediate",
       "none",
       "300"
      ],
      [
       "Direct",
       "A = 300",
       "450"
      ],
      [
       "Indirect",
       "(A) = 450",
       "17"
      ],
      [
       "Register",
       "R",
       "120"
      ],
      [
       "Register indirect",
       "(R) = 120",
       "88"
      ],
      [
       "Displacement",
       "A + (R) = 420",
       "640"
      ],
      [
       "Relative",
       "A + (PC) = 505",
       "33"
      ],
      [
       "Preindex (older slides)",
       "(A + (R)) = 640",
       "75"
      ],
      [
       "Postindex (older slides)",
       "(A) + (R) = 570",
       "61"
      ]
     ],
     "fig": [
      "ac-4-modes"
     ],
     "figAt": {
      "ac-4-modes": 0
     },
     "figH": {
      "ac-4-modes": "One set of numbers: where does each mode find its operand?"
     }
    },
    {
     "h": "Advantages and disadvantages of the modes",
     "pts": [
      "This table is the answer of review question 7 and of the 10-mark question of Summer 2024/25. Learn it with the drawing of each mode.",
      "<b>\"Draw and describe\":</b> (1) the instruction box with its fields; (2) the memory and/or the registers with the arrows; (3) EA = ...; (4) an example; (5) advantages and disadvantages.",
      "The rows of displacement and stack come from the way they work; the slides give no list of advantages for them. ‡"
     ],
     "table": [
      [
       "Mode",
       "Advantages",
       "Disadvantages"
      ],
      [
       "Immediate",
       "No memory reference; fast",
       "Limited range"
      ],
      [
       "Direct",
       "Single memory reference; no calculation of EA",
       "Limited address space"
      ],
      [
       "Indirect",
       "Large address space (2^n); may be nested",
       "Multiple memory accesses, slower"
      ],
      [
       "Register",
       "No memory access; very fast; short instruction",
       "Very limited address space"
      ],
      [
       "Register indirect",
       "Large address space; one fewer access than indirect",
       "One memory access is still needed"
      ],
      [
       "Displacement",
       "Flexible ‡; good for arrays",
       "An addition is needed ‡"
      ],
      [
       "Stack",
       "No address field ‡",
       "Only the top of the stack ‡"
      ]
     ],
     "fig": [
      "ac-4-draw"
     ],
     "figAt": {
      "ac-4-draw": 1
     },
     "figH": {
      "ac-4-draw": "Draw each mode part by part, as the exam wants it"
     }
    }
   ],
   "cards": [
    [
     "Instruction set",
     "The complete collection of instructions that are understood by a CPU."
    ],
    [
     "Elements of a machine instruction",
     "Operation code (do this), source operand reference (to this), result operand reference (put the answer here), next instruction reference (when you have done that, do this)."
    ],
    [
     "Where can operands be?",
     "Main memory (or cache), CPU register, I/O device."
    ],
    [
     "Simple instruction format",
     "16 bits: opcode 4 bits, operand reference 6 bits, operand reference 6 bits."
    ],
    [
     "Four instruction types",
     "Data processing (arithmetic and logic), data storage (main memory), data movement (I/O), program flow control (test and branch)."
    ],
    [
     "3, 2, 1, 0 addresses",
     "3: a = b + c. 2: a = a + b. 1: implicit accumulator. 0: all implicit, uses a stack."
    ],
    [
     "More addresses",
     "More complex instructions, more registers (quicker inter-register operations), fewer instructions per program."
    ],
    [
     "Fewer addresses",
     "Less complex instructions, more instructions per program, faster fetch/execution of instructions."
    ],
    [
     "Types of operand",
     "Addresses, numbers, characters, logical data."
    ],
    [
     "Seven types of operation",
     "Data transfer, arithmetic, logical, conversion, I/O, system control, transfer of control."
    ],
    [
     "Logical shift",
     "The bit shifted out is lost and a 0 is shifted in at the other end. Used for isolating fields within a word."
    ],
    [
     "Arithmetic shift",
     "Treats the data as a signed integer and keeps the sign bit. Right: sign replicated, division by 2. Left: multiplication by 2 if no overflow."
    ],
    [
     "Rotate (cyclic shift)",
     "Preserves all of the bits: the bit leaving one end enters at the other end."
    ],
    [
     "Immediate addressing",
     "Operand = address field, e.g. ADD 5. No memory reference to fetch data, fast, limited range."
    ],
    [
     "Direct addressing",
     "EA = A, e.g. ADD A. Single memory reference, no calculation, limited address space."
    ],
    [
     "Indirect addressing",
     "EA = (A), e.g. ADD (A). Large address space 2^n, may be nested; multiple memory accesses, slower."
    ],
    [
     "Register addressing",
     "EA = R. No memory access, very fast, small address field; very limited address space."
    ],
    [
     "Register indirect addressing",
     "EA = (R). Large address space 2^n, one fewer memory access than indirect."
    ],
    [
     "Displacement addressing and its three uses",
     "EA = A + (R). Relative: EA = A + (PC). Base-register: A = displacement, R = base. Indexing: A = base, R = displacement."
    ],
    [
     "Stack addressing",
     "The operand is implicitly on top of the stack. ADD pops the top two items and adds them."
    ],
    [
     "Preindex and postindex (older slides)",
     "Preindex: EA = (A + (R)), add first and then follow the pointer. Postindex: EA = (A) + (R), read the pointer first and then add."
    ]
   ],
   "qa": [
    [
     "What are the elements of a machine instruction?",
     "1. Operation code (opcode): specifies the operation to be performed, as a binary code (do this). 2. Source operand reference: the operands that are inputs for the operation, one or more (to this). 3. Result operand reference (put the answer here). 4. Next instruction reference: tells the processor where to fetch the next instruction after this one is complete (when you have done that, do this).",
     "Lecture review question 1"
    ],
    [
     "What are the instruction types?",
     "1. Data processing: arithmetic and logic instructions. 2. Data storage (main memory): movement of data into or out of register and/or memory locations. 3. Data movement (I/O): I/O instructions. 4. Program flow control: test and branch instructions.",
     "Lecture review question 2"
    ],
    [
     "Describe the advantages and disadvantages of the number of addresses (more addresses and fewer addresses).",
     "More addresses: advantages: fewer instructions per program, more registers so inter-register operations are quicker. Disadvantage: more complex instructions, which need long words. Fewer addresses: advantages: less complex instructions, faster fetch/execution of instructions. Disadvantage: more instructions per program.",
     "Lecture review question 3"
    ],
    [
     "What are the types of operands?",
     "1. Addresses. 2. Numbers: binary integer, binary floating point, decimal. 3. Characters: text or character strings, e.g. ASCII. 4. Logical data: bits or flags.",
     "Lecture review question 4"
    ],
    [
     "What are the types of operations?",
     "1. Data transfer: specifies source, destination and amount of data. 2. Arithmetic: add, subtract, multiply, divide; also absolute, negate, increment, decrement. 3. Logical: AND, OR, NOT, shift and rotate. 4. Conversion: changes the format of data, e.g. decimal to binary. 5. I/O: specific instructions, memory mapped, or DMA. 6. System control: privileged instructions reserved for the operating system. 7. Transfer of control: branch, skip, subroutine call, interrupt call.",
     "Lecture review question 5"
    ],
    [
     "What is the difference between an arithmetic shift and a logical shift?",
     "Logical shift: all bits are shifted, the bit shifted out is lost and a 0 is shifted in; used for isolating fields within a word. Arithmetic shift: the data is a signed integer and the sign bit is not shifted. On a right shift the sign bit is replicated (division by 2, with truncation); on a left shift the other bits are shifted left and the sign bit is retained (multiplication by 2 if no overflow). Example: 10100110 right by 3: logical 00010100, arithmetic 11110100.",
     "Lecture review question 6"
    ],
    [
     "Describe the advantages and disadvantages of the addressing modes.",
     "Immediate: no memory reference, fast; limited range. Direct: single memory reference, no calculation of EA; limited address space. Indirect: large address space, may be nested; multiple memory accesses, slower. Register: no memory access, very fast, small address field; very limited address space. Register indirect: large address space, one fewer memory access than indirect; still one access. Displacement: flexible, good for arrays; needs an addition ‡. Stack: no address field; only the top of the stack ‡.",
     "Lecture review question 7"
    ],
    [
     "Draw the diagram for EA = (A + (R)).",
     "Instruction box with three fields: opcode, register R, address A. An arrow from R goes to the registers, to the cell R. The contents of R and the value A enter an adder (+). The adder output points to a memory cell that contains the pointer to the operand. A second arrow goes from this cell to the operand in memory. So two memory accesses are needed. The older slides call it preindex. The drawing is in the notes, in \"7. Stack addressing and the combinations\".",
     "Lecture review question 8"
    ],
    [
     "Draw the diagrams for postindex and preindex. What is the difference?",
     "Preindex, EA = (A + (R)): A and the contents of R are added first, and the sum is the address of the pointer. Postindex, EA = (A) + (R): cell A is read first to get the pointer, and the contents of R are added to the pointer to get the address of the operand. Example: A = 300, (R) = 120, cell 300 = 450, cell 420 = 640. Preindex EA = 640; postindex EA = 450 + 120 = 570.",
     "Lecture homework (older slides)"
    ]
   ],
   "quiz": [
    {
     "q": "10100110 is shifted with a logical right shift of 3 bits. The result is:",
     "o": [
      [
       "11110100",
       "This is the arithmetic right shift: the sign bit 1 was copied into the empty places."
      ],
      [
       "11010100",
       "This is the right rotate: the bits 110 that left came back on the left."
      ],
      [
       "00010100",
       "Correct. The bits 110 fall off the right end and three zeros enter on the left."
      ],
      [
       "00110000",
       "This is the logical left shift by 3, with the zeros entering on the right."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "10100110 is shifted with an arithmetic left shift of 3 bits. The result is:",
     "o": [
      [
       "10110000",
       "Correct. The sign bit 1 stays and the other seven bits 0100110 become 0110000."
      ],
      [
       "00110000",
       "This is the logical left shift: the sign bit was shifted out too."
      ],
      [
       "00110101",
       "This is the left rotate: the bits 101 came back at the right end."
      ],
      [
       "11110100",
       "This is the arithmetic right shift, in the other direction."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Which instruction type contains test and branch instructions?",
     "o": [
      [
       "Data processing",
       "This type has the arithmetic and logic instructions."
      ],
      [
       "Data storage",
       "This type moves data into or out of registers and memory locations."
      ],
      [
       "Data movement",
       "On the slide this is the I/O type: instructions that move data to and from devices."
      ],
      [
       "Program flow control",
       "Correct. The four types are data processing, data storage, data movement and program flow control."
      ]
     ],
     "a": 3,
     "src": "Lecture review question 2"
    },
    {
     "q": "Which is an advantage of using more addresses in an instruction?",
     "o": [
      [
       "Faster fetch of each instruction",
       "This is an advantage of fewer addresses, because the instruction is shorter."
      ],
      [
       "Fewer instructions per program",
       "Correct. One instruction does more work, so the program needs fewer of them."
      ],
      [
       "Less complex instructions",
       "More addresses make the instructions more complex; simple ones come with fewer addresses."
      ],
      [
       "The accumulator is implicit",
       "An implicit accumulator belongs to one-address instructions, the opposite direction."
      ]
     ],
     "a": 1,
     "src": "Lecture review question 3"
    },
    {
     "q": "Which operand type covers bits or flags?",
     "o": [
      [
       "Characters",
       "Characters are text or character strings, for example in ASCII."
      ],
      [
       "Logical data",
       "Correct. The four types are addresses, numbers, characters and logical data (bits or flags)."
      ],
      [
       "Numbers",
       "Numbers are binary integer, binary floating point or decimal."
      ],
      [
       "Addresses",
       "An address names a location; a flag is a single true or false bit."
      ]
     ],
     "a": 1,
     "src": "Lecture review question 4"
    },
    {
     "q": "In relative addressing, a form of displacement addressing, the effective address is:",
     "o": [
      [
       "EA = (A)",
       "This is indirect addressing: the pointer is in memory cell A."
      ],
      [
       "EA = (R)",
       "This is register indirect addressing: the register holds the complete address."
      ],
      [
       "EA = A",
       "This is direct addressing, with no register added."
      ],
      [
       "EA = A + (PC)",
       "Correct. The operand is A cells away from the current location pointed to by PC."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "A = 40, register R contains 50, AC = 10. Memory (decimal): 25 = 64, 40 = 70, 50 = 8, 70 = 12, 90 = 25, 120 = 31. ADD uses <b>indirect</b> addressing with A = 40. What is AC after it?",
     "o": [
      [
       "22",
       "Correct. EA = (40) = 70, and cell 70 holds 12: 10 + 12 = 22."
      ],
      [
       "80",
       "This is direct addressing: it adds 70, the content of cell 40, as if it were the operand."
      ],
      [
       "50",
       "This is immediate addressing: it adds the number 40 itself."
      ],
      [
       "18",
       "This is register indirect: R = 50 and cell 50 holds 8."
      ]
     ],
     "a": 0
    },
    {
     "q": "A = 40, register R contains 50, AC = 10. Memory (decimal): 25 = 64, 40 = 70, 50 = 8, 70 = 12, 90 = 25, 120 = 31. ADD uses <b>register indirect</b> addressing with R. What is AC after it?",
     "o": [
      [
       "60",
       "This is register addressing: it adds 50, the content of R, as the operand."
      ],
      [
       "35",
       "This is displacement: 40 + 50 = 90, and cell 90 holds 25."
      ],
      [
       "18",
       "Correct. EA = (R) = 50, and cell 50 holds 8: 10 + 8 = 18."
      ],
      [
       "22",
       "This is indirect addressing through cell 40, not through the register."
      ]
     ],
     "a": 2
    },
    {
     "q": "A = 40, register R contains 50, AC = 10. Memory (decimal): 25 = 64, 40 = 70, 50 = 8, 70 = 12, 90 = 25, 120 = 31. ADD uses <b>displacement</b> addressing, EA = A + (R). What is AC after it?",
     "o": [
      [
       "100",
       "This adds the effective address 90 itself. The EA only says where the operand is."
      ],
      [
       "74",
       "This follows one pointer more: it is EA = (A + (R)), cell 25 = 64."
      ],
      [
       "35",
       "Correct. EA = 40 + 50 = 90, and cell 90 holds 25: 10 + 25 = 35."
      ],
      [
       "88",
       "This adds the contents of cells 40 and 50, 70 + 8. Displacement adds A and R, not memory cells."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which program computes c = a + b on a one-address (accumulator) machine?",
     "o": [
      [
       "LOAD a, ADD b, STOR c",
       "Correct. Each instruction names one address and the accumulator is the implicit second one."
      ],
      [
       "ADD c, a, b",
       "This instruction has three addresses: two operands and a result."
      ],
      [
       "MOVE c, a, then ADD c, b",
       "These instructions have two addresses each; c doubles as operand and result."
      ],
      [
       "push a, push b, add, pop c",
       "This is the stack form: the add has zero addresses."
      ]
     ],
     "a": 0
    },
    {
     "q": "A machine supports <b>memory mapped</b> I/O. How is I/O done?",
     "o": [
      [
       "With special I/O instructions only",
       "This is the first possibility of the slide, \"specific instructions\", not memory mapped."
      ],
      [
       "By a separate controller",
       "This is DMA: a controller moves the data without the processor."
      ],
      [
       "With conversion instructions",
       "Conversion changes the format of data, for example from decimal to binary."
      ],
      [
       "With data movement instructions",
       "Correct. The same instructions that move data to memory are used, and the address selects the device."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which instructions can be executed only while the processor is in a privileged state?",
     "o": [
      [
       "Transfer of control",
       "Branches, skips and calls are used by every program."
      ],
      [
       "System control",
       "Correct. They are reserved for the use of the operating system."
      ],
      [
       "Conversion",
       "Changing data from decimal to binary needs no privilege."
      ],
      [
       "Data transfer",
       "Loads, stores and moves are the most common instructions of ordinary programs."
      ]
     ],
     "a": 1
    },
    {
     "q": "In register addressing the operand is in the memory cell whose address is in the register.",
     "o": [
      [
       "True",
       "That sentence describes register indirect addressing, EA = (R)."
      ],
      [
       "False",
       "Correct. In register addressing the operand itself is held in the register: EA = R, no memory access."
      ]
     ],
     "a": 1
    },
    {
     "q": "Register indirect addressing uses one fewer memory access than indirect addressing.",
     "o": [
      [
       "True",
       "Correct. The pointer is already in a register, so only the operand is read from memory."
      ],
      [
       "False",
       "It would be equal only if the pointer were in memory too, and that is indirect addressing."
      ]
     ],
     "a": 0
    },
    {
     "q": "In base-register addressing, what do A and R hold?",
     "o": [
      [
       "A = base address, R = displacement",
       "This is indexing, which is good for accessing arrays."
      ],
      [
       "A = displacement, R = base address",
       "Correct. The register points to the base and the instruction gives the distance from it."
      ],
      [
       "A = displacement, R = the operand",
       "R never holds the operand here; the operand is in memory at A + (R)."
      ],
      [
       "A = pointer to operand, R = opcode",
       "The opcode has its own field in the instruction and is not in a register."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which element of an instruction says \"when you have done that, do this...\"?",
     "o": [
      [
       "Operation code",
       "The opcode says \"do this\": which operation to perform now."
      ],
      [
       "Source operand reference",
       "This element says \"to this\": the inputs of the operation."
      ],
      [
       "Result operand reference",
       "This element says \"put the answer here\"."
      ],
      [
       "Next instruction reference",
       "Correct. It tells the processor where to fetch the next instruction."
      ]
     ],
     "a": 3,
     "src": "Lecture review question 1"
    },
    {
     "q": "What is 11001010 after a right rotate of 2 bits?",
     "o": [
      [
       "10110010",
       "Correct. The last two bits 10 leave on the right and enter on the left: 10 followed by 110010."
      ],
      [
       "00110010",
       "This is the logical right shift: zeros entered on the left and the bits 10 were lost."
      ],
      [
       "11110010",
       "This is the arithmetic right shift: the sign bit 1 was copied twice."
      ],
      [
       "00101011",
       "This is the left rotate: the first two bits 11 moved to the right end."
      ]
     ],
     "a": 0
    },
    {
     "q": "In addressing modes no memory reference to fetch data in",
     "o": [
      [
       "Immediate",
       "Correct. In immediate addressing the operand is part of the instruction, so there is no memory reference to fetch data (L4, Immediate addressing)."
      ],
      [
       "Direct",
       "Direct addressing needs a single memory reference, to read the operand at address A (L4)."
      ],
      [
       "Indirect",
       "Indirect addressing needs multiple memory accesses: one for the pointer and one for the operand (L4)."
      ],
      [
       "Register Indirect",
       "In register indirect the pointer is in a register but the operand itself is in a memory cell, so one memory access is needed (L4)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "In addressing modes no memory reference to fetch data in Register Indirect Addressing",
     "o": [
      [
       "True",
       "No memory reference at all is the property of immediate and of register addressing (L4)."
      ],
      [
       "False",
       "Correct. In register indirect addressing the operand is in the memory cell pointed to by register R, so one memory reference is needed (L4)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "In addressing modes single memory reference to access data in Indirect Addressing",
     "o": [
      [
       "True",
       "A single memory reference to access data is the property of direct addressing (L4, Direct addressing)."
      ],
      [
       "False",
       "Correct. Indirect addressing needs multiple memory accesses to find the operand: first the pointer, then the operand, hence slower (L4)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25 Summer"
    }
   ]
  },
  {
   "n": 5,
   "title": "Internal Memory",
   "notes": [
    {
     "h": "The eight characteristics of memory",
     "pts": [
      "Any memory, from a register to a tape, is described by these <b>eight general characteristics</b>. Learn them in this order.",
      "<b>1. Location</b>, three places: the <b>CPU</b> (registers and L1 cache), <b>internal memory</b> (main), <b>external memory</b> (secondary).",
      "<b>6. Physical type</b>: <b>semiconductor</b> (RAM), <b>magnetic</b> (disk and tape), <b>optical</b> (CD and DVD).",
      "<b>8. Organization</b>: the physical arrangement of bits to form words. Example: characters, integers and floating-point numbers use the bits of a word differently."
     ],
     "table": [
      [
       "Characteristic",
       "What it is about"
      ],
      [
       "1. Location",
       "CPU, internal (main), external (secondary)"
      ],
      [
       "2. Capacity",
       "word size and number of words"
      ],
      [
       "3. Unit of transfer",
       "word, block, addressable unit"
      ],
      [
       "4. Access method",
       "sequential, direct, random, associative"
      ],
      [
       "5. Performance",
       "access time, memory cycle time, transfer rate"
      ],
      [
       "6. Physical type",
       "semiconductor, magnetic, optical"
      ],
      [
       "7. Physical characteristics",
       "volatile, non-volatile, non-erasable, power consumption"
      ],
      [
       "8. Organization",
       "physical arrangement of bits to form words"
      ]
     ]
    },
    {
     "h": "Capacity and unit of transfer",
     "pts": [
      "<b>Word size</b>: typically equal to the number of bits used to represent a number and to the instruction length.",
      "<b>Number of words</b>: has to do with the number of addressable units. For addresses of length A bits, the number of addressable units is 2<sup>A</sup>.",
      "<b>Worked example:</b> a 24-bit address gives 2<sup>24</sup> = 16,777,216 units = 16 M. If each unit is one byte, the memory is 16 MB. (Lecture 6 uses exactly this memory.)",
      "<b>Backwards:</b> 64 K units = 2<sup>16</sup>, so the address needs 16 bits.",
      "<b>Unit of transfer, internal</b> memory: usually a <b>word</b>, governed by the data bus width.",
      "<b>Unit of transfer, external</b> memory: usually a <b>block</b>, which is much larger than a word.",
      "<b>Addressable unit</b>: the smallest location which can be uniquely addressed. It is a word internally, and a cluster or sector on disks."
     ],
     "formula": [
      "number of addressable units = 2^A",
      "A = address length in bits"
     ],
     "fig": [
      "ac-5-capacity"
     ],
     "figAt": {
      "ac-5-capacity": 3
     },
     "figH": {
      "ac-5-capacity": "Every address bit doubles the memory"
     }
    },
    {
     "h": "Access methods",
     "pts": [
      "<b>Two groups to remember:</b> in sequential and direct access the time <b>depends on location</b>; in random and associative access it is <b>independent of location</b>.",
      "<b>Direct is between the other two:</b> it jumps near the data using the block address, then searches sequentially inside that area.",
      "<b>Associative</b> does not search by address. It compares what it wants with a part of the stored contents (in a cache, with the tags).",
      "<b>Picture:</b> song 9 on a cassette tape means passing the first 8 (sequential); in a RAM, location 9 takes the same time as location 1 (random)."
     ],
     "table": [
      [
       "Method",
       "How data is reached",
       "Access time",
       "Example"
      ],
      [
       "Sequential",
       "start at the beginning and read through in order",
       "depends on location of data and previous location",
       "tape"
      ],
      [
       "Direct",
       "individual blocks have a unique address; jump to the vicinity, then sequential search",
       "depends on location and previous location",
       "disk"
      ],
      [
       "Random",
       "individual addresses identify locations exactly",
       "independent of location or previous access",
       "RAM"
      ],
      [
       "Associative",
       "data is located by a comparison with contents of a portion of the store",
       "independent of location or previous access",
       "cache"
      ]
     ],
     "fig": [
      "ac-5-access"
     ],
     "figAt": {
      "ac-5-access": 3
     },
     "figH": {
      "ac-5-access": "Go to location 11, four ways"
     }
    },
    {
     "h": "Performance and physical characteristics",
     "pts": [
      "<b>Access time</b>: the time between presenting the address and getting the valid data.",
      "<b>Memory cycle time</b>, primarily for random-access memory: access time + the additional time required before a second access can begin. The extra time is refresh time: the memory may need to \"recover\" (regenerate data) before the next access.",
      "<b>Transfer rate</b>: the rate at which data can be moved, generally measured in <b>bits/second</b>.",
      "<b>Worked example (our numbers):</b> access time 60 ns and recovery time 40 ns give a cycle time of 60 + 40 = <b>100 ns</b>. Ten accesses one after another start 100 ns apart, not 60 ns.",
      "<b>Worked example (our numbers):</b> if 32 bits are moved in every 100 ns cycle, the transfer rate = 32 / (100 × 10<sup>−9</sup>) = 320,000,000 bits/second.",
      "<b>Volatile</b>: data decays or is lost when power is lost. Example: RAM.",
      "<b>Non-volatile</b>: data remains without deterioration until changed; no electrical power is needed. Example: ROM and its types.",
      "<b>Non-erasable</b>: data cannot be altered with a normal memory access cycle. As a practical matter, non-erasable memory must be non-volatile.",
      "<b>Power consumption</b> is the last point of the list."
     ],
     "formula": [
      "memory cycle time = access time + recovery time",
      "transfer rate = bits moved / seconds"
     ],
     "fig": [
      "ac-5-cycle"
     ],
     "figAt": {
      "ac-5-cycle": 4
     },
     "figH": {
      "ac-5-cycle": "Access time, recovery, cycle time"
     }
    },
    {
     "h": "Memory hierarchy and the bottom line",
     "pts": [
      "The hierarchy has three parts: <b>registers</b> (in the CPU); <b>internal or main memory</b> (\"RAM\", may include one or more levels of cache); <b>external memory</b> (backing store).",
      "<b>Hierarchy list in order:</b> registers, L1 cache, L2 cache, L3 cache, main memory, disk cache, disk, optical, tape.",
      "<b>The bottom line</b> is three questions: How much? (<b>capacity</b>). How fast? (<b>time is money</b>). How expensive? (<b>cost</b>).",
      "<b>So you want fast?</b> It is possible to build a computer which uses only static RAM. It would be very fast, but it would cost a very large amount. That is why a hierarchy is used."
     ],
     "table": [
      [
       "Level",
       "Where"
      ],
      [
       "Registers",
       "in the CPU"
      ],
      [
       "L1 cache, L2 cache, L3 cache",
       "cache levels"
      ],
      [
       "Main memory",
       "internal, \"RAM\""
      ],
      [
       "Disk cache, disk, optical, tape",
       "external, backing store"
      ]
     ]
    },
    {
     "h": "Semiconductor memory and the memory cell",
     "pts": [
      "<b>RAM</b> (Random Access Memory), five facts: random access, read/write, <b>volatile</b>, temporary storage, <b>static or dynamic</b>.",
      "A <b>memory cell</b> stores one bit and has three terminals: <b>select</b>, <b>control</b>, and a third one for the data.",
      "<b>Select</b> chooses the cell. <b>Control</b> says whether the operation is a write or a read ‡.",
      "<b>Figure (a), write:</b> the third terminal is <b>Data in</b>, going into the cell. <b>Figure (b), read:</b> the third terminal is <b>Sense</b>, coming out of the cell."
     ],
     "code": "(a) Write      Control\n                  |\n                  v\n              +------+\n   Select --> | Cell | <-- Data in\n              +------+\n\n(b) Read       Control\n                  |\n                  v\n              +------+\n   Select --> | Cell | --> Sense\n              +------+"
    },
    {
     "h": "Dynamic RAM (DRAM) and how it works",
     "pts": [
      "Bits are stored as <b>charge in capacitors</b>, and the <b>charges leak</b>. So it needs <b>refresh circuits</b>, and during refreshing the data cannot be accessed.",
      "Lower power consumption, simpler construction, smaller per bit, less expensive, but <b>slower</b>. Used for <b>main memory</b>.",
      "<b>Essentially analogue:</b> the level of charge determines the value, and a <b>sense amplifier</b> decides.",
      "<b>Figure:</b> one cell = one transistor and one storage capacitor. The address line controls the transistor; the transistor joins the bit line B to the capacitor, whose other side goes to ground.",
      "<b>Address line:</b> active when a bit is read or written. The transistor switch is then closed, so current flows.",
      "<b>Write:</b> (1) put a voltage on the bit line, high for 1 and low for 0; (2) then signal the address line, which transfers the charge to the capacitor.",
      "<b>Read:</b> (1) the address line is selected and the transistor turns on; (2) the charge from the capacitor is fed via the bit line to the sense amplifier, which compares it with a reference value to determine 0 or 1; (3) the capacitor charge <b>must be restored</b>.",
      "<b>Why restore?</b> Reading drains the capacitor, so the read destroys the stored bit unless it is written back ‡."
     ],
     "code": "    address line\n ------+------------\n       |  (opens the gate)\n   +-[transistor]-+\n   |              |\nbit line    storage capacitor\n   B              |\n                ground",
     "fig": [
      "ac-5-dram-cell"
     ],
     "figAt": {
      "ac-5-dram-cell": 7
     },
     "figH": {
      "ac-5-dram-cell": "Inside one DRAM cell: write and read"
     }
    },
    {
     "h": "Static RAM (SRAM), and SRAM against DRAM",
     "pts": [
      "<b>The most asked question of this chapter.</b> Write the table row by row; each row is one difference.",
      "<b>What is the same:</b> both are <b>volatile</b>, power is needed to preserve the data.",
      "<b>Dynamic cell:</b> simpler to build, smaller, more dense, less expensive, needs refresh, used for larger memory units. <b>Static:</b> faster, used for cache.",
      "<b>Why analogue and why digital?</b> The capacitor can hold any charge level in a range, so a reference value is needed to decide 0 or 1. A flip-flop has only two states, on or off.",
      "<b>Memory trick:</b> the word \"dynamic\" means it keeps changing (leaks), so it must be refreshed; \"static\" stays as it is while there is power."
     ],
     "table": [
      [
       "Dynamic RAM",
       "Static RAM"
      ],
      [
       "Bits stored as charge in capacitors",
       "Bits stored as on/off switches"
      ],
      [
       "Charges leak",
       "No charges to leak"
      ],
      [
       "Needs refreshing even when powered",
       "No refreshing needed when powered"
      ],
      [
       "Simpler construction",
       "More complex construction"
      ],
      [
       "Smaller per bit",
       "Larger per bit"
      ],
      [
       "Less expensive",
       "More expensive"
      ],
      [
       "Needs refresh circuits",
       "Does not need refresh circuits"
      ],
      [
       "Slower",
       "Faster"
      ],
      [
       "Main memory",
       "Cache"
      ],
      [
       "Essentially analogue: level of charge determines value",
       "Digital: uses flip-flops"
      ]
     ],
     "fig": [
      "ac-5-leak"
     ],
     "figAt": {
      "ac-5-leak": 4
     },
     "figH": {
      "ac-5-leak": "The same 1 in DRAM and SRAM"
     }
    },
    {
     "h": "ROM: uses and types",
     "pts": [
      "<b>Read Only Memory</b> is permanent, nonvolatile storage.",
      "<b>Uses:</b> microprogramming; library subroutines for frequently wanted functions; systems programs (BIOS).",
      "<b>PROM</b> = you write it yourself, but only once. <b>EPROM</b> = you can erase it with UV light and program it again.",
      "<b>EEPROM</b> = the write changes only the bytes you address, so there is no need to erase what was there first.",
      "<b>Slide conflict:</b> the list says flash \"erase whole memory electrically\", but the table of the next slide says \"electrically, <b>block-level</b>\". The table is right: flash is erased block by block ‡."
     ],
     "table": [
      [
       "Type",
       "Main points on the slide"
      ],
      [
       "ROM",
       "written during manufacture; very expensive for small runs"
      ],
      [
       "PROM",
       "programmable (once); needs special equipment to program"
      ],
      [
       "EPROM",
       "erasable programmable; erased by UV (ultraviolet radiation)"
      ],
      [
       "EEPROM",
       "electrically erasable; takes much longer to write than read; can be written at any time without erasing prior contents; more expensive than EPROM"
      ],
      [
       "Flash memory",
       "erased electrically"
      ]
     ]
    },
    {
     "h": "Semiconductor memory types",
     "pts": [
      "<b>This table answers every \"differences among ROM, PROM, EPROM, EEPROM, flash\" question.</b> Three columns do the work: category, erasure, write mechanism.",
      "<b>Odd ones out:</b> RAM is the only volatile type; ROM is the only one written by masks; EPROM is the only one erased by UV light.",
      "<b>Read-mostly memory</b> (EPROM, EEPROM, flash): read far more often than it is written ‡.",
      "<b>Erase size, small to large:</b> EEPROM byte, flash block, EPROM whole chip."
     ],
     "table": [
      [
       "Memory type",
       "Category",
       "Erasure",
       "Write mechanism",
       "Volatility"
      ],
      [
       "RAM",
       "Read-write",
       "Electrically, byte-level",
       "Electrically",
       "Volatile"
      ],
      [
       "ROM",
       "Read-only",
       "Not possible",
       "Masks",
       "Nonvolatile"
      ],
      [
       "PROM",
       "Read-only",
       "Not possible",
       "Electrically",
       "Nonvolatile"
      ],
      [
       "EPROM",
       "Read-mostly",
       "UV light, chip-level",
       "Electrically",
       "Nonvolatile"
      ],
      [
       "EEPROM",
       "Read-mostly",
       "Electrically, byte-level",
       "Electrically",
       "Nonvolatile"
      ],
      [
       "Flash memory",
       "Read-mostly",
       "Electrically, block-level",
       "Electrically",
       "Nonvolatile"
      ]
     ],
     "fig": [
      "ac-5-erase"
     ],
     "figAt": {
      "ac-5-erase": 3
     },
     "figH": {
      "ac-5-erase": "Change one byte: how much is erased?"
     }
    },
    {
     "h": "Main memory banks",
     "pts": [
      "Main memory is composed of a collection of <b>DRAM memory chips</b>. A number of chips can be grouped together to form a <b>memory bank</b>.",
      "Banks <b>independently</b> service read or write requests, so K banks can service k requests simultaneously, increasing memory read or write rates by a <b>factor of K</b>.",
      "If <b>consecutive words</b> are stored in <b>different banks</b>, the transfer of a block of memory is speeded up.",
      "<b>Worked example (our numbers):</b> 4 banks, words 0 to 7 placed in turn: word n goes to bank n mod 4. Words 0, 1, 2, 3 are in banks 0, 1, 2, 3, so they are read together. 8 words need 2 rounds instead of 8."
     ],
     "formula": [
      "K banks -> k requests at the same time",
      "read or write rate x K"
     ],
     "fig": [
      "ac-5-banks"
     ],
     "figAt": {
      "ac-5-banks": 3
     },
     "figH": {
      "ac-5-banks": "Eight words from one, two or four banks"
     }
    },
    {
     "h": "Memory errors",
     "pts": [
      "<b>Bit flips</b> are a problem in memory and data communications.",
      "<b>Hard = the hardware is broken</b> and stays broken. <b>Soft = only the data changed</b>; the cell still works.",
      "<b>Older slides</b> give three causes of hard errors: harsh environmental abuse, manufacturing defects, and <b>wear</b>.",
      "Both are clearly undesirable, and most modern main memory systems include logic for both <b>detecting and correcting</b> errors."
     ],
     "table": [
      [
       "",
       "Hard failure",
       "Soft error"
      ],
      [
       "What",
       "permanent physical defect",
       "random, nondestructive event"
      ],
      [
       "Effect",
       "cells cannot reliably store data: stuck at 0 or 1, or switch erratically between 0 and 1",
       "alters the contents of one or more cells without damaging the memory"
      ],
      [
       "Causes",
       "harsh environmental abuse, manufacturing defects (older slides add: wear)",
       "power supply problems"
      ]
     ],
     "fig": [
      "ac-5-errors"
     ],
     "figAt": {
      "ac-5-errors": 1
     },
     "figH": {
      "ac-5-errors": "Soft or hard? Write it again"
     }
    },
    {
     "h": "Why DRAM had to improve",
     "pts": [
      "One of the most critical <b>system bottlenecks</b> with high-performance processors is the interface to main internal memory.",
      "The basic building block of main memory remains the DRAM chip. One help is to insert one or more levels of high-speed <b>SRAM cache</b>, but SRAM is much more costly than DRAM.",
      "Ordinary <b>DRAM is asynchronous</b>: the microprocessor <b>must wait</b> for the DRAM to complete its internal operations.",
      "<b>Faster DRAMs</b> are needed to keep up with the ever-increasing speed of microprocessors.",
      "<b>Improvements:</b> Synchronous DRAM (SDRAM) and Double Data Rate SDRAM (DDR-SDRAM). The older slides also name <b>Cache DRAM (CDRAM)</b>, with no details."
     ]
    },
    {
     "h": "SDRAM and DDR",
     "pts": [
      "<b>SDRAM</b> access is <b>synchronized with an external clock</b>: the DRAM latches addresses, data and control information from the processor under control of the system clock. The CPU does not have to wait; it can do something else.",
      "<b>Burst mode</b> eliminates the address setup time and the row and column line pre-charge time <b>after the first access</b>. It lets SDRAM set up a stream of data and fire it out in a block.",
      "<b>Multiple-bank</b> internal architecture improves opportunities for on-chip parallelism.",
      "<b>Older slides, mode register:</b> with its control logic it is another key feature. It specifies the <b>burst length</b> (number of separate units of data synchronously fed onto the bus) and lets the programmer adjust the <b>latency</b> between receipt of a read request and the beginning of data transfer.",
      "<b>Older slides:</b> SDRAM performs best when it is transferring <b>large blocks of data serially</b>.",
      "<b>DDR</b> (Double Data Rate; the slide title prints \"Double Date Rate\" ‡): SDRAM can only send data once per clock; DDR-SDRAM sends data <b>twice per clock cycle</b>, on the rising edge and the falling edge. So it is theoretically <b>twice as fast</b>.",
      "DDR is widely used in desktop computers and servers. SDRAM is sometimes called <b>SDR-SDRAM</b> (single data rate SDRAM). Two generations of improvement on the slides: <b>DDR2</b> and <b>DDR3</b>.",
      "<b>Worked example (our numbers):</b> a 100 MHz clock with 64 bits per transfer. SDRAM: 100 M × 64 = 6400 Mbit/s. DDR: 100 M × 2 × 64 = 12800 Mbit/s."
     ],
     "table": [
      [
       "",
       "Ordinary DRAM",
       "SDRAM",
       "DDR-SDRAM"
      ],
      [
       "Clock",
       "asynchronous",
       "synchronized with an external clock",
       "synchronized"
      ],
      [
       "CPU",
       "must wait",
       "can do something else",
       "can do something else"
      ],
      [
       "Data per clock",
       "not clocked",
       "once",
       "twice (rising and falling edge)"
      ]
     ],
     "fig": [
      "ac-5-ddr"
     ],
     "figAt": {
      "ac-5-ddr": 7
     },
     "figH": {
      "ac-5-ddr": "Once per clock, or twice"
     }
    }
   ],
   "cards": [
    [
     "The eight general characteristics of memory",
     "1 Location, 2 Capacity, 3 Unit of transfer, 4 Access method, 5 Performance, 6 Physical type, 7 Physical characteristics, 8 Organization."
    ],
    [
     "Number of addressable units for an address of A bits",
     "2^A. Example: 24 bits give 2^24 = 16 M units."
    ],
    [
     "Addressable unit",
     "The smallest location which can be uniquely addressed: a word internally, a cluster or sector on disks."
    ],
    [
     "The four access methods with examples",
     "Sequential (tape), direct (disk), random (RAM), associative (cache)."
    ],
    [
     "Which access methods have a time independent of location?",
     "Random and associative. In sequential and direct access the time depends on location and previous location."
    ],
    [
     "Access time",
     "The time between presenting the address and getting the valid data."
    ],
    [
     "Memory cycle time",
     "Access time + the additional time required before a second access can begin (recovery, refresh)."
    ],
    [
     "Transfer rate",
     "The rate at which data can be moved, generally measured in bits/second."
    ],
    [
     "Volatile, non-volatile, non-erasable",
     "Volatile: data decays or is lost when power is lost. Non-volatile: data remains until changed, no power needed. Non-erasable: data cannot be altered with a normal memory access cycle."
    ],
    [
     "Hierarchy list from top to bottom",
     "Registers, L1 cache, L2 cache, L3 cache, main memory, disk cache, disk, optical, tape."
    ],
    [
     "How does DRAM store a bit, and what is the result?",
     "As charge in a capacitor. The charge leaks, so it needs refresh circuits."
    ],
    [
     "How does SRAM store a bit?",
     "As an on/off switch (flip-flop). No charge to leak, so no refresh when powered."
    ],
    [
     "Sense amplifier",
     "In a DRAM read it compares the charge from the capacitor with a reference value to determine 0 or 1."
    ],
    [
     "Uses of ROM",
     "Microprogramming, library subroutines for frequently wanted functions, systems programs (BIOS)."
    ],
    [
     "How is each type erased: ROM, PROM, EPROM, EEPROM, flash?",
     "ROM and PROM: not possible. EPROM: UV light, chip-level. EEPROM: electrically, byte-level. Flash: electrically, block-level."
    ],
    [
     "Memory bank",
     "A number of DRAM chips grouped together. K banks can service k requests simultaneously, so rates rise by a factor of K."
    ],
    [
     "Hard failure against soft error",
     "Hard: a permanent physical defect. Soft: a random, nondestructive event that alters contents without damaging the memory."
    ],
    [
     "Asynchronous DRAM against SDRAM",
     "Asynchronous: the processor must wait for the DRAM to finish. SDRAM: synchronized with an external clock, so the CPU does not have to wait."
    ],
    [
     "Burst mode",
     "SDRAM sets up a stream of data and fires it out in a block, with no address setup and pre-charge time after the first access."
    ],
    [
     "DDR-SDRAM",
     "Double Data Rate: sends data twice per clock cycle (rising and falling edge), theoretically twice as fast as SDRAM. Later generations: DDR2, DDR3."
    ]
   ],
   "qa": [
    [
     "What are the differences among sequential access, direct access, and random access?",
     "1) Sequential: start at the beginning and read through in order. Access time depends on the location of the data and the previous location. Example: tape.\n2) Direct: individual blocks have a unique address. Access is by jumping to the vicinity plus a sequential search. Access time depends on location and previous location. Example: disk.\n3) Random: individual addresses identify locations exactly. Access time is independent of location or previous access. Example: RAM.\nMain difference: in sequential and direct access the time changes with the location; in random access it does not.",
     "Lecture 5 review questions, Q1"
    ],
    [
     "What are the Performance parameters?",
     "1) Access time: the time between presenting the address and getting the valid data.\n2) Memory cycle time (primarily for random-access memory): access time + the additional time required before a second access can begin (refresh; the memory may need to recover before the next access). Cycle time = access + recovery.\n3) Transfer rate: the rate at which data can be moved, generally measured in bits/second.",
     "Lecture 5 review questions, Q2"
    ],
    [
     "What is the difference between DRAM and SRAM?",
     "DRAM | SRAM\n1) Bits stored as charge in capacitors | bits stored as on/off switches.\n2) Charges leak | no charges to leak.\n3) Needs refreshing even when powered | no refreshing needed when powered.\n4) Simpler construction | more complex construction.\n5) Smaller per bit | larger per bit.\n6) Less expensive | more expensive.\n7) Needs refresh circuits | does not need refresh circuits.\n8) Slower | faster.\n9) Main memory | cache.\n10) Essentially analogue, level of charge determines value | digital, uses flip-flops.\nCommon point: both are volatile, power is needed to preserve the data.",
     "Lecture 5 review questions, Q3"
    ],
    [
     "Explain why one type of RAM is considered to be analog and the other digital.",
     "DRAM is essentially analog: a bit is stored as charge in a capacitor, and the capacitor can hold any charge within a range. The level of the charge determines the value, so a sense amplifier compares it with a reference value to decide 0 or 1.\nSRAM is digital: a bit is stored in a flip-flop, an on/off switch with only two states, so the value is directly 0 or 1.",
     "Lecture 5 review questions, Q4"
    ],
    [
     "What are the differences among ROM, EPROM, EEPROM, and flash memory?",
     "All are nonvolatile.\n1) ROM: written during manufacture (masks); very expensive for small runs; read-only; erasure not possible.\n2) EPROM: written electrically; erased by UV light, the whole chip at once; read-mostly.\n3) EEPROM: written electrically at any time without erasing prior contents; erased electrically at byte level; writing takes much longer than reading; more expensive than EPROM; read-mostly.\n4) Flash memory: written electrically; erased electrically at block level; read-mostly.\n(PROM, if asked: written electrically once with special equipment; erasure not possible.)",
     "Lecture 5 review questions, Q5"
    ],
    [
     "How does SDRAM differ from ordinary DRAM?",
     "1) Ordinary DRAM is asynchronous: the processor must wait for the DRAM to complete its internal operations. SDRAM access is synchronized with an external clock, so the CPU does not have to wait and can do something else.\n2) SDRAM employs a burst mode: after the first access there is no address setup time and no row and column line pre-charge time, and a stream of data is fired out in a block.\n3) SDRAM has a multiple-bank internal architecture that improves opportunities for on-chip parallelism.\n4) Older slides: it has a mode register that specifies the burst length and adjusts the latency.",
     "Lecture 5 review questions, Q6"
    ],
    [
     "Describe the Double Data Rate (DDR) SDRAM.",
     "SDRAM can only send data once per clock. DDR-SDRAM sends data twice per clock cycle, on the rising edge and on the falling edge. Because of this double clocking it is theoretically twice as fast as an SDRAM. It is widely used in desktop computers and servers. SDRAM is sometimes called SDR-SDRAM (single data rate). Two generations of improvement followed: DDR2 and DDR3.\n(The slide prints \"Double Date Rate\"; the right word is Data.)",
     "Lecture 5 review questions, Q7"
    ],
    [
     "Draw the DRAM cell and describe the write and read operations.",
     "Drawing: a bit line joined through a transistor to a storage capacitor whose other side is grounded; the address line controls the transistor.\nThe address line is active when a bit is read or written: the transistor switch is closed and current flows.\nWrite: 1) voltage on the bit line, high for 1, low for 0; 2) signal the address line, which transfers the charge to the capacitor.\nRead: 1) the address line is selected and the transistor turns on; 2) the charge goes via the bit line to the sense amplifier, which compares it with a reference value to determine 0 or 1; 3) the capacitor charge must be restored."
    ],
    [
     "Compare a hard failure and a soft error in memory.",
     "Hard failure: a permanent physical defect. The affected cells cannot reliably store data; they become stuck at 0 or 1 or switch erratically between 0 and 1. Causes: harsh environmental abuse, manufacturing defects (older slides add wear).\nSoft error: a random, nondestructive event that alters the contents of one or more memory cells without damaging the memory. Cause: power supply problems.\nBoth are undesirable; most modern main memory systems include logic for detecting and correcting errors."
    ]
   ],
   "quiz": [
    {
     "q": "A memory address is 20 bits long. How many addressable units can it reach?",
     "o": [
      [
       "20",
       "20 is the length of the address in bits, not the number of locations it can name."
      ],
      [
       "1,024",
       "1,024 is 2<sup>10</sup>, which is what a 10-bit address reaches."
      ],
      [
       "1,048,576",
       "Correct. The number of addressable units is 2<sup>A</sup> = 2<sup>20</sup> = 1,048,576 (1 M)."
      ],
      [
       "400",
       "400 is 20 squared. The rule is 2 to the power A, not A to the power 2."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which access method reaches data by jumping to the vicinity and then searching sequentially?",
     "o": [
      [
       "Random access",
       "In random access the address identifies the location exactly, so there is no sequential search at the end."
      ],
      [
       "Direct access",
       "Correct. Individual blocks have a unique address; the disk jumps near the block, then searches in order."
      ],
      [
       "Associative access",
       "Associative access compares the wanted value with a portion of the stored contents and never jumps to a place."
      ],
      [
       "Sequential access",
       "Sequential access has no jump at all: it starts at the beginning and reads through in order."
      ]
     ],
     "a": 1
    },
    {
     "q": "A memory has an access time of 70 ns and needs 30 ns to recover before the next access. What is its memory cycle time?",
     "o": [
      [
       "100 ns",
       "Correct. Cycle time = access time + recovery time = 70 + 30 = 100 ns."
      ],
      [
       "40 ns",
       "40 comes from subtracting the recovery time, but recovery is added to the access time."
      ],
      [
       "70 ns",
       "70 ns is the access time alone; a second access cannot begin until the memory has recovered."
      ],
      [
       "2100 ns",
       "2100 comes from multiplying 70 by 30. The two times happen one after the other, so they are added."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the usual unit of transfer for external memory?",
     "o": [
      [
       "A single bit",
       "No memory in the lecture transfers bit by bit; a bit is only what one cell stores."
      ],
      [
       "A word",
       "A word, governed by the data bus width, is the unit for internal memory."
      ],
      [
       "One register",
       "A register is a storage place inside the CPU, not a unit of transfer of external memory."
      ],
      [
       "A block",
       "Correct. External memory usually moves a block, which is much larger than a word."
      ]
     ],
     "a": 3
    },
    {
     "q": "Data in a non-volatile memory remains without deterioration until it is changed, with no electrical power needed.",
     "o": [
      [
       "True",
       "Correct. This is the lecture definition of non-volatile; ROM and flash are examples."
      ],
      [
       "False",
       "The sentence is the slide definition. It is volatile memory whose data is lost when power is lost."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which list follows the hierarchy list of the lecture from top to bottom?",
     "o": [
      [
       "Registers, main memory, L1 cache, disk, tape",
       "The cache levels sit between the registers and main memory, so L1 cannot come after main memory."
      ],
      [
       "L1 cache, registers, main memory, tape, disk",
       "Registers are at the very top, above L1, and disk comes before tape."
      ],
      [
       "Registers, L1 cache, main memory, disk, optical, tape",
       "Correct. L2, L3 and disk cache are left out here, but the order of the levels shown is right."
      ],
      [
       "Registers, L1 cache, main memory, tape, optical, disk",
       "The last three are reversed: the list ends with disk, optical, tape."
      ]
     ],
     "a": 2
    },
    {
     "q": "In a DRAM cell, what happens right after the voltage is placed on the bit line during a <b>write</b>?",
     "o": [
      [
       "The sense amplifier compares the charge with a reference value",
       "The sense amplifier works during a read, to decide whether the stored charge means 0 or 1."
      ],
      [
       "The address line is signalled and the charge goes to the capacitor",
       "Correct. The signal on the address line closes the transistor switch, so the charge reaches the capacitor."
      ],
      [
       "The flip-flop changes its state",
       "Flip-flops belong to static RAM; a DRAM cell has one transistor and one capacitor."
      ],
      [
       "The capacitor charge is restored from the sense amplifier",
       "Restoring the charge is the last step of a read, not a step of a write."
      ]
     ],
     "a": 1
    },
    {
     "q": "Why is dynamic RAM described as essentially analogue?",
     "o": [
      [
       "Because it is slower than static RAM",
       "It is slower, but speed has nothing to do with being analogue or digital."
      ],
      [
       "Because it uses flip-flops with two states",
       "Flip-flops are what makes static RAM digital, the opposite case."
      ],
      [
       "Because it loses its data without power",
       "That is volatility, which static RAM shares although it is digital."
      ],
      [
       "Because the level of charge determines the value",
       "Correct. The charge can have any level, so it is compared with a reference value to decide 0 or 1."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which statement is true for <b>both</b> SRAM and DRAM?",
     "o": [
      [
       "Power is needed to preserve the data",
       "Correct. Both are volatile, which is the common point of the comparison."
      ],
      [
       "Refresh circuits are needed",
       "Only dynamic RAM needs them, because its capacitors leak charge."
      ],
      [
       "Bits are stored as on/off switches",
       "Only static RAM stores bits that way; dynamic RAM stores charge."
      ],
      [
       "They are normally used to build the cache",
       "Cache is built from static RAM; dynamic RAM is used for main memory."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which memory is written using masks?",
     "o": [
      [
       "PROM",
       "PROM is written electrically, once, by special equipment after manufacture."
      ],
      [
       "Flash memory",
       "Flash memory is written electrically and can be erased block by block."
      ],
      [
       "ROM",
       "Correct. ROM is written during manufacture by masks, so its contents can never be erased."
      ],
      [
       "EEPROM",
       "EEPROM is written electrically, at any time, without erasing prior contents."
      ]
     ],
     "a": 2
    },
    {
     "q": "How is an EPROM erased?",
     "o": [
      [
       "Electrically, byte by byte",
       "This is how an EEPROM is erased; the extra E stands for Electrically."
      ],
      [
       "By UV light, the whole chip",
       "Correct. The table gives UV light, chip-level: all the contents go at once."
      ],
      [
       "Electrically, block by block",
       "Block-level electrical erasure belongs to flash memory."
      ],
      [
       "It cannot be erased",
       "Erasure is not possible for ROM and PROM, but the first E of EPROM means Erasable."
      ]
     ],
     "a": 1
    },
    {
     "q": "A main memory is organised as 8 independent banks. By what factor can the read rate increase, at best?",
     "o": [
      [
       "2",
       "A factor of 2 is what DDR gives over SDRAM; here the factor is the number of banks."
      ],
      [
       "3",
       "3 is log<sub>2</sub> of 8, the number of bits needed to choose a bank, not the speed-up."
      ],
      [
       "256",
       "256 is 2<sup>8</sup>. The rate grows with K itself, not with 2 to the power K."
      ],
      [
       "8",
       "Correct. K banks can service k requests simultaneously, which increases the rate by a factor of K = 8."
      ]
     ],
     "a": 3
    },
    {
     "q": "A soft error damages the memory cell permanently.",
     "o": [
      [
       "True",
       "Permanent physical damage is the definition of a hard failure, not of a soft error."
      ],
      [
       "False",
       "Correct. A soft error is a random, nondestructive event: the contents change but the memory is not damaged."
      ]
     ],
     "a": 1
    },
    {
     "q": "DDR-SDRAM is theoretically twice as fast as SDRAM because it",
     "o": [
      [
       "sends data on both the rising and the falling clock edge",
       "Correct. Two transfers in each clock cycle instead of one double the theoretical rate."
      ],
      [
       "doubles the number of capacitors in every cell",
       "The cell is unchanged, one transistor and one capacitor; only the transfer timing differs."
      ],
      [
       "uses static RAM cells in place of dynamic cells",
       "DDR-SDRAM is still dynamic RAM; the S in SDRAM stands for synchronous."
      ],
      [
       "runs without any clock signal",
       "Memory without a clock is asynchronous DRAM; DDR depends on both edges of a clock."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the nature of RAM in terms of data storing?",
     "o": [
      [
       "Non-volatile",
       "Non-volatile memory keeps its data without electrical power; that is ROM and its types, not RAM (L5)."
      ],
      [
       "Volatile",
       "Correct. RAM is volatile temporary storage: both SRAM and DRAM need power to preserve the data (L5, Semiconductor memory)."
      ],
      [
       "Permanent",
       "Permanent storage is the description of ROM in the lecture, while RAM is temporary storage (L5)."
      ],
      [
       "Immutable",
       "Immutable means that it cannot be changed, but RAM is read/write memory (L5)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25 Summer"
    },
    {
     "q": "In Static RAM need refresh circuits",
     "o": [
      [
       "True",
       "It is the dynamic RAM that needs refresh circuits, because the charge in its capacitors leaks (L5)."
      ],
      [
       "False",
       "Correct. Static RAM stores bits as on/off switches with no charges to leak, so it does not need refresh circuits (L5, Static RAM)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25 Summer"
    }
   ]
  },
  {
   "n": 6,
   "title": "Cache Memory",
   "notes": [
    {
     "h": "Memory hierarchy and the trade-off",
     "pts": [
      "<b>List on the slide:</b> registers; cache (L1, L2 and L3); main memory; magnetic disk; CD-ROM (Compact Disk Read Only Memory); CD R/W (Compact Disk Rewritable); DVD (Digital Video Disk); magnetic tape.",
      "There is a <b>trade-off</b> among the three key characteristics of memory: <b>capacity, access time, and cost</b>.",
      "Faster access time: greater cost per bit. Greater capacity: smaller cost per bit. Greater capacity: slower access time.",
      "The answer: do not rely on a single memory component or technology, but employ a <b>memory hierarchy</b>.",
      "<b>Going down the hierarchy, four things happen:</b> decreasing cost per bit; increasing capacity; increasing access time; decreasing frequency of access of the memory by the processor."
     ],
     "table": [
      [
       "Pyramid level",
       "Contains"
      ],
      [
       "Inboard memory (top)",
       "registers, cache, main memory"
      ],
      [
       "Outboard storage (middle)",
       "magnetic disk, CD-ROM, CD-RW, DVD+RW, DVD-RAM"
      ],
      [
       "Off-line storage (bottom)",
       "magnetic tape, MO, WORM"
      ]
     ]
    },
    {
     "h": "What the cache is, and its structure",
     "pts": [
      "<b>Cache:</b> a small amount of fast memory that sits between normal main memory and the CPU. It may be located on the CPU chip or module.",
      "<b>Figure, single cache:</b> between the CPU and the cache a <b>word</b> is transferred (fast). Between the cache and main memory a <b>block</b> is transferred (slow).",
      "<b>Figure, three-level cache:</b> CPU, L1, L2, L3, main memory. The connections are labelled fastest, fast, less fast, slow.",
      "<b>Main memory structure:</b> 2<sup>n</sup> words, addresses 0 to 2<sup>n</sup> − 1, seen as blocks of K words each. So the number of blocks is 2<sup>n</sup> / K.",
      "<b>Cache structure:</b> C lines, numbered 0 to C − 1. Each line holds one <b>block</b> (K words) and a <b>tag</b>.",
      "<b>Tag:</b> the cache has far fewer lines than main memory has blocks, so the tag identifies <b>which block</b> of main memory is in each line now.",
      "<b>Line = slot.</b> The slides use both words for the same thing."
     ],
     "code": "(a) single cache\nCPU <=word=> Cache <=block=> Main memory\n     fast            slow\n\n(b) three-level cache\nCPU <=> L1    fastest\nL1  <=> L2    fast\nL2  <=> L3    less fast\nL3  <=> Main  slow",
     "fig": [
      "ac-6-move"
     ],
     "figAt": {
      "ac-6-move": 5
     },
     "figH": {
      "ac-6-move": "Ask for a word, get a whole block"
     }
    },
    {
     "h": "Cache operation and the read flowchart",
     "pts": [
      "<b>Steps:</b> (1) the CPU requests the contents of a memory location; (2) check the cache for this data; (3) if present, it is delivered to the processor (fast); (4) if not present, read the required block from main memory to the cache, then deliver from the cache to the CPU.",
      "Found = <b>hit</b>. Not found = <b>miss</b>.",
      "<b>RA</b> in the flowchart is the address that is read. On a miss the last two boxes (load the block into the cache line, deliver the RA word to the CPU) occur <b>in parallel</b>, which reflects the cache organization.",
      "<b>Figure, how it is connected:</b> the cache connects to the processor via <b>data, control and address lines</b>. The data and address lines also attach to <b>data and address buffers</b>, which attach to a <b>system bus</b>.",
      "<b>In the exam drawing</b> do not forget the Yes and No labels and that both branches end at DONE."
     ],
     "code": "            START\n              |\n   Receive address RA from CPU\n              |\n   Is block containing RA in cache?\n    |                       |\n   Yes                      No\n    |                       |\nFetch RA word      Access main memory for\nand deliver        block containing RA\nto CPU                      |\n    |              Allocate cache line for\n    |              main memory block\n    |                 |            |\n    |            Load block    Deliver RA\n    |            into cache    word to\n    |            line          CPU\n    |                 |            |\n    +------> DONE <---+------------+",
     "fig": [
      "ac-6-read"
     ],
     "figAt": {
      "ac-6-read": 2
     },
     "figH": {
      "ac-6-read": "The read flowchart, hit path and miss path"
     }
    },
    {
     "h": "Elements of cache design, addressing and size",
     "pts": [
      "<b>Four elements:</b> (1) cache addressing; (2) size; (3) mapping memory to cache and replacement algorithm (direct, associative, set associative); (4) write policy (write through, write back).",
      "<b>Older slides</b> list seven: cache addressing, size, mapping function, replacement algorithm, write policy, <b>block size</b>, <b>number of caches</b>.",
      "<b>Where does the cache sit?</b> Either between the processor and the memory management unit (MMU), or between the MMU and main memory. The MMU translates a logical (virtual) address into a physical one.",
      "<b>Logical cache (virtual cache)</b> stores data using <b>virtual addresses</b>. The processor accesses it directly, so access is faster: it happens before the MMU address translation.",
      "<b>Its problem:</b> different applications use the same virtual address space, so the cache must be <b>flushed on each context switch</b>.",
      "<b>Physical cache</b> stores data using main memory <b>physical addresses</b>.",
      "<b>Size does matter.</b> Cost: more cache is expensive. Speed: more cache is faster, but only <b>up to a point</b>, because checking the cache for data takes time."
     ],
     "code": "(a) Logical cache\nProcessor -+-> MMU ---> Main memory\n           |\n         Cache\n  (cache sees the logical address)\n\n(b) Physical cache\nProcessor ---> MMU -+-> Main memory\n                    |\n                  Cache\n  (cache sees the physical address)"
    },
    {
     "h": "Direct mapping: the idea",
     "pts": [
      "<b>Direct mapping</b> maps each block of main memory into <b>only one possible cache line</b>. If the block is in the cache, it must be in that one place.",
      "<b>Lecture example, 8 lines:</b> block 19 goes to 19 mod 8 = <b>line 3</b> (19 = 2 × 8 + 3).",
      "Blocks <b>3, 11, 19 and 27</b> all map to line 3, since each leaves remainder 3. Only one of them can be there at a time.",
      "<b>Figure:</b> the first m blocks of main memory (B<sub>0</sub> to B<sub>m−1</sub>, equal to the size of the cache) go to lines L<sub>0</sub> to L<sub>m−1</sub> in order. Then the next m blocks start again from L<sub>0</sub>. In the drawing b = length of block in bits, t = length of tag in bits.",
      "<b>Another one:</b> cache of 16 lines, block 45: 45 = 2 × 16 + 13, so line <b>13</b>."
     ],
     "table": [
      [
       "Cache line",
       "Main memory blocks held"
      ],
      [
       "0",
       "0, m, 2m, 3m ... 2<sup>s</sup> − m"
      ],
      [
       "1",
       "1, m+1, 2m+1 ... 2<sup>s</sup> − m + 1"
      ],
      [
       "...",
       "..."
      ],
      [
       "m − 1",
       "m − 1, 2m − 1, 3m − 1 ... 2<sup>s</sup> − 1"
      ]
     ],
     "formula": [
      "i = j modulo m",
      "i = cache line number",
      "j = main memory block number",
      "m = number of lines in the cache"
     ],
     "fig": [
      "ac-6-direct"
     ],
     "figAt": {
      "ac-6-direct": 2
     },
     "figH": {
      "ac-6-direct": "Direct mapping: tap a block, find its one line"
     }
    },
    {
     "h": "Direct mapping: address structure and organization",
     "pts": [
      "<b>The lecture system</b> (used for all three mappings): cache of 64 KB; block of 4 bytes, so the cache has 64 K / 4 = 16 K = 2<sup>14</sup> lines; main memory of 16 MB, so the address is 24 bits (2<sup>24</sup> = 16 M).",
      "The address is in two parts. The least significant <b>w</b> bits identify a unique word within a block. The most significant <b>s</b> bits specify one of the 2<sup>s</sup> blocks of main memory.",
      "The s bits are split into a <b>line</b> field of r bits and a <b>tag</b> of s − r bits (the most significant).",
      "<b>Work out the sizes:</b> w = log<sub>2</sub> 4 = 2; s = 24 − 2 = 22; r = log<sub>2</sub> 2<sup>14</sup> = 14; tag = 22 − 14 = <b>8</b>. Check: 8 + 14 + 2 = 24.",
      "<b>No two blocks in the same line have the same tag field.</b> So the check is: find the line, then compare its tag.",
      "<b>Organization figure:</b> the line field (r bits) selects line L<sub>i</sub>. Its stored tag and the tag of the address (s − r bits) enter <b>Compare</b>. Match = hit: the word field (w bits) picks the word from that line. No match = miss: the full address (s + w bits) goes to main memory and block B<sub>j</sub> is read."
     ],
     "table": [
      [
       "Tag (s − r)",
       "Line or slot (r)",
       "Word (w)"
      ],
      [
       "8 bits",
       "14 bits",
       "2 bits"
      ]
     ],
     "code": "address: [ Tag | Line | Word ]\n            |     |\n            |     v\n            |  line Li: [ tag | data ]\n            |              |\n            +-> Compare <--+\n                |     |\n             match  no match\n              HIT    MISS\n               |       |\n     word (chosen by   block Bj from\n     the Word field)   main memory\n     from line Li"
    },
    {
     "h": "Direct mapping: worked example, summary, pros and cons",
     "pts": [
      "<b>Method for any address:</b> write the hex in binary, cut 2 bits from the right (word), then 14 bits (line), and the 8 left are the tag. Then write each part in hex, grouping from its own right end.",
      "<b>The table</b> is the figure of the slide: which blocks are in the cache and which lost their line. 000000 and 160000 both want line 0000, but their tags are different (00 and 16).",
      "<b>Another address (ours):</b> 2AEF38 = 0010 1010 1110 1111 0011 1000: tag 2A, line 11 1011 1100 1110 = <b>3BCE</b>, word 0.",
      "<b>Pros:</b> simple; inexpensive.",
      "<b>Cons:</b> fixed location for a given block. If a program accesses 2 blocks that map to the same line repeatedly, cache misses are very high.",
      "<b>Replacement in direct mapping:</b> no choice. Each block only maps to one line, so replace that line."
     ],
     "table": [
      [
       "Address (hex)",
       "Tag",
       "Line",
       "Data"
      ],
      [
       "000000",
       "00",
       "0000",
       "13579246 (in the cache)"
      ],
      [
       "160000",
       "16",
       "0000",
       "77777777 (not in the cache: line 0000 holds tag 00)"
      ],
      [
       "160004",
       "16",
       "0001",
       "11235813 (in the cache)"
      ],
      [
       "16339C",
       "16",
       "0CE7",
       "FEDCBA98 (in the cache)"
      ],
      [
       "FFFFF8",
       "FF",
       "3FFE",
       "11223344 (in the cache)"
      ],
      [
       "16FFFC",
       "16",
       "3FFF",
       "12345678 (in the cache)"
      ],
      [
       "FFFFFC",
       "FF",
       "3FFF",
       "24682468 (not in the cache: line 3FFF holds tag 16)"
      ]
     ],
     "formula": [
      "address length = (s + w) bits",
      "addressable units = 2^(s+w) words or bytes",
      "block size = line size = 2^w words or bytes",
      "blocks in main memory = 2^(s+w) / 2^w = 2^s",
      "lines in cache = m = 2^r",
      "size of tag = (s - r) bits"
     ],
     "code": "address 16339C (hex)\n0001 0110 0011 0011 1001 1100\n\ntag  (8)  = 0001 0110         = 16\nline (14) = 00 1100 1110 0111 = 0CE7\nword (2)  = 00                = 0",
     "fig": [
      "ac-6-split"
     ],
     "figAt": {
      "ac-6-split": 0
     },
     "figH": {
      "ac-6-split": "Address splitter: any hex address, all three mappings"
     }
    },
    {
     "h": "Associative mapping: the idea and the address",
     "pts": [
      "A main memory block can load into <b>any line</b> of the cache. The slides also call it <b>fully associative</b>.",
      "With 8 slots, block 19 may be in any of slots 0 to 7. It is like one set that holds all the slots: 19 mod 1 = 0. (The slide writes \"19 mod 1 = set 1\"; the remainder is 0, and it is the only set ‡.)",
      "The memory address is interpreted as <b>tag and word</b> only. The tag uniquely identifies the block of memory.",
      "<b>Sizes in the lecture system:</b> word 2 bits, tag 24 − 2 = <b>22 bits</b>. The 22-bit tag must be stored with each 32-bit block of data for each line.",
      "<b>Worked example:</b> it is the leftmost 22 bits that form the tag, so 16339C has the tag <b>058CE7</b>. Dropping 2 bits from the right moves every digit, so the tag does not look like the address.",
      "<b>Common mistake:</b> hex digits are grouped from the right end of the 22 bits, so the first group has only 2 bits (00)."
     ],
     "table": [
      [
       "Tag (s)",
       "Word (w)"
      ],
      [
       "22 bits",
       "2 bits"
      ]
     ],
     "code": "address 16339C (hex)\n0001 0110 0011 0011 1001 1100\n\ntag (leftmost 22 bits)\n00 0101 1000 1100 1110 0111\n 0    5    8    C    E    7\ntag = 058CE7\nword = 00"
    },
    {
     "h": "Associative mapping: organization, example and summary",
     "pts": [
      "<b>Figure, one block to the cache:</b> arrows go from one block of main memory to every line L<sub>0</sub> to L<sub>m−1</sub>.",
      "<b>Organization:</b> the cache control logic must examine <b>every line's tag</b> for a match. So the tag of the address (s bits) is compared with all stored tags; on a hit the word field picks the word; on a miss the block comes from main memory.",
      "<b>The table</b> is the slide example. The line number tells nothing: tag 058CE7 is in line 0001 only because that line was chosen.",
      "<b>\"Number of lines = undetermined\"</b>: no field in the address corresponds to the line number, so the address does not tell how many lines there are (the example cache still has 16 K lines).",
      "<b>Pros:</b> flexible: a new block can replace any line, so two blocks do not fight for one place ‡.",
      "<b>Cons:</b> cache searching gets expensive, the tag is longer (22 bits against 8), and a replacement algorithm is needed."
     ],
     "table": [
      [
       "Address (hex)",
       "Tag",
       "Data",
       "Line it happens to be in"
      ],
      [
       "FFFFF8",
       "3FFFFE",
       "11223344",
       "0000"
      ],
      [
       "16339C",
       "058CE7",
       "FEDCBA98",
       "0001"
      ],
      [
       "FFFFF4",
       "3FFFFD",
       "33333333",
       "3FFD"
      ],
      [
       "000000",
       "000000",
       "13579246",
       "3FFE"
      ],
      [
       "FFFFFC",
       "3FFFFF",
       "24682468",
       "3FFF"
      ]
     ],
     "formula": [
      "address length = (s + w) bits",
      "addressable units = 2^(s+w) words or bytes",
      "block size = line size = 2^w words or bytes",
      "blocks in main memory = 2^(s+w) / 2^w = 2^s",
      "lines in cache = undetermined",
      "size of tag = s bits"
     ],
     "code": "address: [      Tag      | Word ]\n               |\n               v\n            Compare <--- tags of\n            |     |      ALL lines\n         match  no match\n          HIT    MISS\n           |       |\n word (chosen by   block Bj from\n the Word field)   main memory\n from that line"
    },
    {
     "h": "Set-associative mapping: the idea",
     "pts": [
      "It is a <b>compromise</b> that exhibits the strengths of both the direct and associative approaches while reducing their disadvantages.",
      "The cache is divided into a number of <b>sets</b>, and each set contains a number of lines. A given block maps to <b>any line in a given set</b>: block B can be in any line of set i.",
      "<b>k lines per set = k-way.</b> With 2 lines per set it is 2-way set-associative: a given block can be in one of 2 lines in only one set.",
      "<b>Lecture example:</b> 8 slots, 2-way, so n = 8 / 2 = 4 sets. Block 19: 19 mod 4 = <b>set 3</b>, slots 6 or 7.",
      "Blocks 3, 7, 11, 15, 19, 23, 27, 31 all map to set 3. (The drawing on the slide leaves block 31 uncoloured, but the text is right ‡.)",
      "<b>Figure:</b> the first v blocks of main memory (equal to the number of sets) go one to each set; block B<sub>0</sub> has arrows to all k lines of set 0, block B<sub>v−1</sub> to all k lines of set v − 1.",
      "<b>The two extremes:</b> k = 1 is direct mapping, and one set with k = m lines is fully associative ‡."
     ],
     "formula": [
      "m = n * k",
      "i = j modulo n",
      "i = cache set number",
      "j = main memory block number",
      "m = number of lines in the cache",
      "n = number of sets",
      "k = number of lines in each set"
     ],
     "code": "2-way, 8 slots, 4 sets\n\nset:     0      1      2      3\nslots: [0 1]  [2 3]  [4 5]  [6 7]\n                              ^\n            block 19: 19 mod 4 = 3",
     "fig": [
      "ac-6-where"
     ],
     "figAt": {
      "ac-6-where": 3
     },
     "figH": {
      "ac-6-where": "Where can this block go? Three mappings, 8 slots"
     }
    },
    {
     "h": "Set-associative mapping: address, example and summary",
     "pts": [
      "<b>Sizes in the lecture system, 2-way:</b> 16 K lines / 2 = 8 K = 2<sup>13</sup> sets, so set = 13 bits; tag = 22 − 13 = <b>9 bits</b>; word = 2. The set is the block number modulo 2<sup>13</sup>. Check: 9 + 13 + 2 = 24.",
      "<b>How it is used:</b> use the set field to determine which cache set to look in; compare the tag field with the k tags of that set to see if we have a hit.",
      "<b>Organization figure (k-way):</b> lines F<sub>0</sub> to F<sub>k−1</sub> are set 0, F<sub>k</sub> to F<sub>2k−1</sub> are set 1. The d bits choose the set, its k tags go to Compare (s − d bits each), the w bits pick the word. On a miss the whole address (s + w bits) goes to main memory.",
      "<b>Two-way example of the slide:</b> 000000 (tag 000) and 160000 (tag 02C) both map to set 0000 and <b>both stay in the cache</b>, one in each line of the set. In direct mapping one of them had to leave. The rest of the figure: 160004 is in set 0001, 16339C in set 0CE7, FFFFF8 in set 1FFE, and 16FFFC and FFFFFC are together in set 1FFF.",
      "<b>Slide error, \"000000, 00A000, 00B000, 00C000 map to same set\":</b> with 9 + 13 + 2 bits they give sets 0000, 0800, 0C00, 1000. Addresses that share a set are 32 KB (8000 hex) apart: <b>000000, 008000, 010000, 018000</b> ‡.",
      "<b>Slide error, summary:</b> it prints \"number of blocks in main memory = 2<sup>d</sup>\". The right value is <b>2<sup>s</sup></b>; 2<sup>d</sup> is the number of sets ‡.",
      "<b>Slide error, example drawing:</b> the bold line cuts the address after 8 bits, but the tag is 9 bits. So some tag labels are wrong: 00FFF8 and 00FFFC have tag 001 (not 000), 16FFFC has 02D (not 02C), FF0000 and FF0004 have 1FE (not 1FF). The other labels, such as 02C for 160000 and 16339C, are right ‡.",
      "<b>Set field against line field (ours):</b> 2AEF38 has line 3BCE in direct mapping, but tag 055 and set <b>1BCE</b> in 2-way, because one bit moved from the index to the tag."
     ],
     "table": [
      [
       "Tag (s − d)",
       "Set (d)",
       "Word (w)"
      ],
      [
       "9 bits",
       "13 bits",
       "2 bits"
      ]
     ],
     "formula": [
      "address length = (s + w) bits",
      "addressable units = 2^(s+w) words or bytes",
      "block size = line size = 2^w words or bytes",
      "blocks in main memory = 2^s",
      "lines in set = k",
      "sets = v = 2^d",
      "lines in cache = k * v = k * 2^d",
      "size of tag = (s - d) bits"
     ],
     "code": "address 16339C (hex)\n0001 0110 0011 0011 1001 1100\n\ntag  (9)  = 0 0010 1100      = 02C\nset  (13) = 0 1100 1110 0111 = 0CE7\nword (2)  = 00               = 0",
     "fig": [
      "ac-6-look"
     ],
     "figAt": {
      "ac-6-look": 3
     },
     "figH": {
      "ac-6-look": "Look an address up in the lecture's cache"
     }
    },
    {
     "h": "The three mappings side by side",
     "pts": [
      "<b>This table is the answer to \"what are the differences among the three mappings\"</b> and to \"list the fields of the address\".",
      "<b>Recipe for sizes:</b> (1) address bits from the memory size; (2) word = log<sub>2</sub>(block size); (3) lines = cache size / block size; (4) line = log<sub>2</sub>(lines), or set = log<sub>2</sub>(lines / k); (5) tag = what is left.",
      "<b>Worked with new numbers (above):</b> 1 MB = 2<sup>20</sup>, so 20 bits; 16-byte block, so word = 4; 16 KB / 16 = 1024 lines, so line = 10; tag = 20 − 10 − 4 = 6. Doubling the ways moves one bit from the set to the tag.",
      "<b>Hits and misses, 8 slots, blocks 3, 11, 3, 11, 19, 3 (LRU):</b> direct: all want slot 3, so 6 misses and 0 hits. 2-way: 3 M, 11 M, 3 H, 11 H, 19 M (removes 3), 3 M: 2 hits. Associative: 3 M, 11 M, 3 H, 11 H, 19 M, 3 H: 3 hits."
     ],
     "table": [
      [
       "",
       "Direct",
       "Associative",
       "Set-associative"
      ],
      [
       "A block can go to",
       "one line only",
       "any line",
       "any line of one set"
      ],
      [
       "Rule",
       "i = j mod m (line)",
       "none",
       "i = j mod n (set)"
      ],
      [
       "Address fields",
       "tag, line, word",
       "tag, word",
       "tag, set, word"
      ],
      [
       "Lecture system",
       "8 + 14 + 2",
       "22 + 2",
       "9 + 13 + 2 (2-way)"
      ],
      [
       "Tags compared",
       "1",
       "all lines",
       "k"
      ],
      [
       "Replacement algorithm",
       "no choice",
       "needed",
       "needed inside the set"
      ],
      [
       "Block 19, 8 slots",
       "slot 3",
       "any slot",
       "set 3: slot 6 or 7"
      ],
      [
       "Pros",
       "simple, inexpensive",
       "flexible, fewest conflicts",
       "compromise: strengths of both"
      ],
      [
       "Cons",
       "fixed location, many misses if 2 blocks share a line",
       "searching every tag is expensive",
       "some comparing and a replacement algorithm still needed"
      ]
     ],
     "code": "Our system: memory 1 MB, cache 16 KB,\nblock 16 bytes. Address A5C37 (hex)\n1010 0101 1100 0011 0111\n\ndirect: 1024 lines -> 6 + 10 + 4\n tag 29   line 1C3   word 7\n2-way:  512 sets   -> 7 + 9 + 4\n tag 52   set 1C3    word 7\n4-way:  256 sets   -> 8 + 8 + 4\n tag A5   set C3     word 7\nassociative:         16 + 4\n tag A5C3            word 7",
     "fig": [
      "ac-6-size"
     ],
     "figAt": {
      "ac-6-size": 2
     },
     "figH": {
      "ac-6-size": "Field sizes for any memory, cache and block"
     }
    },
    {
     "h": "Replacement algorithms",
     "pts": [
      "When the cache (or the set) is full, a new block needs a place. In <b>direct mapping there is no choice</b>. In <b>associative and set-associative</b> mapping an algorithm chooses, and it is implemented in <b>hardware</b>, for speed.",
      "<b>LRU in 2-way set associative:</b> the only question is \"which of the 2 blocks is LRU?\". One bit per line is enough to answer it ‡.",
      "<b>Slide naming problem:</b> the newest slides call number 3 \"Most Recently used\" but describe \"replace block which has had fewest hits\". That is <b>least frequently used (LFU)</b>, the name in the older slides ‡. In the exam write the description.",
      "<b>FIFO against LRU:</b> one 2-way set, blocks 3, 7, 3, 11, 3. LRU: 3 M, 7 M, 3 H, 11 M (removes 7), 3 H = 2 hits. FIFO: 3 M, 7 M, 3 H, 11 M (removes 3, the oldest), 3 M = 1 hit.",
      "<b>Fewest hits example:</b> a set holds block 3 with 5 hits and block 7 with 2 hits; a new block replaces block 7."
     ],
     "table": [
      [
       "Algorithm",
       "Block that is replaced"
      ],
      [
       "1. First in first out (FIFO)",
       "the block that has been in the cache longest"
      ],
      [
       "2. Least recently used (LRU)",
       "the block not used for the longest time ‡"
      ],
      [
       "3. Fewest hits (least frequently used)",
       "the block which has had the fewest hits"
      ],
      [
       "4. Random",
       "any block"
      ]
     ],
     "fig": [
      "ac-6-sim"
     ],
     "figAt": {
      "ac-6-sim": 3
     },
     "figH": {
      "ac-6-sim": "Hit or miss? Run any sequence of blocks"
     }
    },
    {
     "h": "Write policy",
     "pts": [
      "<b>The rule:</b> must not overwrite a cache block unless main memory is up to date. The difficulty: multiple CPUs may have individual caches.",
      "<b>Write through</b> is simple and safe but busy; <b>write back</b> saves traffic but main memory can be old for a while.",
      "<b>Update bit</b> = the note \"this block was changed\". If it is 0 at replacement, main memory already has the same data and nothing is written.",
      "<b>Example (ours):</b> a word in a cached block is written 10 times, then the block is replaced. Write through: 10 writes to main memory. Write back: 1 write (the block, at replacement)."
     ],
     "table": [
      [
       "Write through",
       "Write back"
      ],
      [
       "all writes go to main memory as well as cache",
       "updates initially made in cache only"
      ],
      [
       "main memory is always up to date",
       "update bit for the cache slot is set when an update occurs"
      ],
      [
       "multiple CPUs can monitor main memory traffic to keep the local (to CPU) cache up to date",
       "other caches get out of sync"
      ],
      [
       "lots of traffic, slows down writes",
       "if the block is to be replaced, write to main memory only if the update bit is set"
      ],
      [
       "I/O may address main memory directly",
       "I/O must access main memory through the cache"
      ]
     ],
     "fig": [
      "ac-6-write"
     ],
     "figAt": {
      "ac-6-write": 3
     },
     "figH": {
      "ac-6-write": "Write through against write back: count the writes"
     }
    }
   ],
   "cards": [
    [
     "Cache",
     "A small amount of fast memory that sits between normal main memory and the CPU. It may be located on the CPU chip or module."
    ],
    [
     "The trade-off in memory",
     "Capacity, access time and cost. Faster access: greater cost per bit. Greater capacity: smaller cost per bit but slower access."
    ],
    [
     "Going down the memory hierarchy",
     "Decreasing cost per bit, increasing capacity, increasing access time, decreasing frequency of access by the processor."
    ],
    [
     "Word transfer and block transfer",
     "CPU and cache exchange words (fast). Cache and main memory exchange blocks (slow)."
    ],
    [
     "What does the tag do?",
     "It identifies which block of main memory is in each cache line (slot)."
    ],
    [
     "Elements of cache design",
     "1 Cache addressing, 2 Size, 3 Mapping and replacement algorithm, 4 Write policy. Older slides add block size and number of caches."
    ],
    [
     "Logical cache against physical cache",
     "Logical (virtual): stores data using virtual addresses, before the MMU, faster, must be flushed on each context switch. Physical: stores data using physical addresses, after the MMU."
    ],
    [
     "Direct mapping rule",
     "i = j mod m: line = block number mod number of lines. Example: 19 mod 8 = 3."
    ],
    [
     "Direct mapping address fields (lecture system)",
     "Tag 8, line 14, word 2 (24-bit address)."
    ],
    [
     "Direct mapping pros and cons",
     "Pros: simple, inexpensive. Cons: fixed location; two blocks of the same line used repeatedly give very high misses."
    ],
    [
     "Associative mapping",
     "A block can load into any line. Address = tag 22 + word 2. Every line's tag is examined, so searching gets expensive."
    ],
    [
     "Tag of address 16339C in the three mappings",
     "Direct: 16 (line 0CE7). Associative: 058CE7. 2-way set-associative: 02C (set 0CE7)."
    ],
    [
     "Set-associative mapping rules",
     "m = n * k and i = j mod n. n = number of sets, k = lines in each set, i = set number."
    ],
    [
     "Set-associative address fields (lecture system, 2-way)",
     "Tag 9, set 13, word 2. Tag = s - d bits, sets = 2^d."
    ],
    [
     "Summary formulas shared by all mappings",
     "Address = s + w bits. Addressable units = 2^(s+w). Block size = line size = 2^w. Blocks in main memory = 2^s."
    ],
    [
     "Size of the tag in each mapping",
     "Direct: s - r. Associative: s. Set-associative: s - d."
    ],
    [
     "Replacement algorithms",
     "FIFO, LRU, fewest hits (LFU), random. Used in associative and set-associative mapping; direct mapping has no choice."
    ],
    [
     "Write through",
     "All writes go to main memory as well as cache. Lots of traffic, slows down writes; other CPUs can monitor the traffic."
    ],
    [
     "Write back",
     "Updates are made in the cache only and set an update bit. At replacement the block is written to main memory only if the bit is set."
    ]
   ],
   "qa": [
    [
     "What is the Cache?",
     "The cache is a small amount of fast memory. It sits between normal main memory and the CPU and may be located on the CPU chip or module. It holds copies of blocks of main memory, one block and its tag in each line, so most requests of the CPU are answered fast without going to main memory.",
     "Lecture 6 review questions, Q1"
    ],
    [
     "State the cache operation.",
     "1) The CPU requests the contents of a memory location.\n2) Check the cache for this data.\n3) If present (hit), it is delivered to the processor (fast).\n4) If not present (miss), read the required block from main memory to the cache, then deliver from the cache to the CPU. The last two operations occur in parallel.\nThe cache includes tags to identify which block of main memory is in each cache slot. It connects to the processor via data, control and address lines; the data and address lines also attach to data and address buffers, which attach to a system bus.",
     "Lecture 6 review questions, Q2"
    ],
    [
     "Draw the cache read operation flowchart.",
     "START\n-> Receive address RA from CPU\n-> Is block containing RA in cache?\nYes -> Fetch RA word and deliver to CPU -> DONE\nNo -> Access main memory for block containing RA -> Allocate cache line for main memory block -> then two boxes in parallel: (a) Load main memory block into cache line, (b) Deliver RA word to CPU -> DONE",
     "Lecture 6 review questions, Q3"
    ],
    [
     "What are the differences among direct, associative, and set-associative mapping?",
     "1) Where a block goes. Direct: only one line, i = j mod m. Associative: any line. Set-associative: any line of one set, i = j mod n.\n2) Address fields. Direct: tag, line, word (8 + 14 + 2). Associative: tag, word (22 + 2). Set-associative: tag, set, word (9 + 13 + 2).\n3) Tags compared. Direct: one. Associative: every line. Set-associative: the k tags of one set.\n4) Replacement. Direct: no choice. The other two: FIFO, LRU, fewest hits or random.\n5) Example, block 19 with 8 slots. Direct: 19 mod 8 = slot 3. 2-way: 19 mod 4 = set 3, slot 6 or 7. Associative: any slot.",
     "Lecture 6 review questions, Q4"
    ],
    [
     "List and define the fields of the main memory address for the direct, associative, and set-associative mapping.",
     "Direct: Tag (s - r bits) tells which of the blocks that share the line is stored; Line (r bits) chooses the cache line; Word (w bits) identifies a unique word within the block. Lecture system: 8, 14, 2.\nAssociative: Tag (s bits) uniquely identifies the block of memory; Word (w bits). There is no line field. Lecture system: 22, 2.\nSet-associative: Tag (s - d bits) is compared with the tags of the set; Set (d bits) determines the cache set to look in; Word (w bits). Lecture system, 2-way: 9, 13, 2.",
     "Lecture 6 review questions, Q5"
    ],
    [
     "What are the pros & cons for direct, associative, and set-associative mapping?",
     "Direct. Pros: simple, inexpensive. Cons: fixed location for a given block; if a program accesses 2 blocks that map to the same line repeatedly, cache misses are very high.\nAssociative. Pros: flexible, a block can load into any line ‡. Cons: every line's tag must be examined, so cache searching gets expensive; longer tag; needs a replacement algorithm.\nSet-associative. Pros: a compromise that exhibits the strengths of both; only the k tags of one set are compared, and blocks of the same set can stay together. Cons: more complex than direct (k comparisons and a replacement algorithm), and more than k active blocks of the same set still cause misses ‡.",
     "Lecture 6 review questions, Q6"
    ],
    [
     "Describe replacement algorithm associative and set-associative mapping.",
     "When a new block is brought in and there is no free line, one block must be replaced. The algorithm is implemented in hardware for speed.\n1) First in first out (FIFO): replace the block that has been in the cache longest.\n2) Least recently used (LRU): replace the block that was not used for the longest time; in 2-way set associative it asks which of the 2 blocks is LRU.\n3) Fewest hits (least frequently used): replace the block which has had the fewest hits. The newest slide prints the name \"Most Recently used\" for it.\n4) Random.\nIn direct mapping there is no choice: replace the one possible line.",
     "Lecture 6 review questions, Q7"
    ],
    [
     "What are the Write Policy?",
     "A cache block must not be overwritten unless main memory is up to date, and multiple CPUs may have individual caches. Two policies:\nWrite through: all writes go to main memory as well as cache; multiple CPUs can monitor main memory traffic to keep the local cache up to date; lots of traffic; slows down writes; I/O may address main memory directly.\nWrite back: updates are initially made in the cache only; the update bit for the cache slot is set when an update occurs; if the block is to be replaced, write to main memory only if the update bit is set; other caches get out of sync; I/O must access main memory through the cache.",
     "Lecture 6 review questions, Q8"
    ],
    [
     "Main memory is 1 MB, the cache is 16 KB and the block is 16 bytes. Find the address fields for direct, 2-way and associative mapping, and split address A5C37 (hex).",
     "Address: 1 MB = 2^20, so 20 bits. Word: 16 = 2^4, so 4 bits. Lines: 16 KB / 16 = 1024 = 2^10.\nA5C37 = 1010 0101 1100 0011 0111.\nDirect: tag 6, line 10, word 4. Tag 101001 = 29, line 01 1100 0011 = 1C3, word 0111 = 7.\n2-way: 512 sets = 2^9, so tag 7, set 9, word 4. Tag 1010010 = 52, set 1 1100 0011 = 1C3, word 7.\nAssociative: tag 16, word 4. Tag A5C3, word 7."
    ]
   ],
   "quiz": [
    {
     "q": "What is transferred between the <b>cache and main memory</b> in the single cache figure?",
     "o": [
      [
       "A word, and the transfer is fast",
       "The fast word transfer is on the other side, between the CPU and the cache."
      ],
      [
       "A block, and the transfer is slow",
       "Correct. A whole block moves between main memory and the cache, over the slow connection."
      ],
      [
       "Only a tag, without any data",
       "The tag is made from the address and kept in the cache; data blocks are what is transferred."
      ],
      [
       "A page of the magnetic disk",
       "The disk is below main memory in the hierarchy and is not in this figure."
      ]
     ],
     "a": 1
    },
    {
     "q": "As one goes <b>down</b> the memory hierarchy, which of these <b>decreases</b>?",
     "o": [
      [
       "Capacity",
       "Capacity increases going down: a tape or disk holds far more than the registers."
      ],
      [
       "Access time",
       "Access time increases going down, which means the lower levels are slower."
      ],
      [
       "The distance from the processor",
       "Lower levels are further from the processor, so this grows; it is not in the list of the slide either."
      ],
      [
       "Frequency of access by the processor",
       "Correct. Frequency of access and cost per bit both decrease; capacity and access time increase."
      ]
     ],
     "a": 3
    },
    {
     "q": "On a cache read <b>miss</b>, which two steps of the flowchart take place in parallel?",
     "o": [
      [
       "Loading the block into the line and delivering the RA word to the CPU",
       "Correct. After the line is allocated, these two boxes are drawn side by side and both lead to DONE."
      ],
      [
       "Receiving the address RA and checking whether the block is in the cache",
       "These come one after the other at the start: the check needs the address first."
      ],
      [
       "Accessing main memory for the block and allocating a cache line for it",
       "The flowchart draws them in sequence: access main memory, then allocate the line."
      ],
      [
       "Fetching the RA word from the cache and accessing main memory",
       "The first belongs to the Yes branch (hit) and the second to the No branch (miss)."
      ]
     ],
     "a": 0
    },
    {
     "q": "A direct-mapped cache has 16 lines. To which line does main memory block 45 go?",
     "o": [
      [
       "2",
       "2 is the quotient of 45 / 16. The line is the remainder, not the quotient."
      ],
      [
       "5",
       "5 is 45 mod 8, which would be right for a cache of 8 lines."
      ],
      [
       "13",
       "Correct. i = j mod m = 45 mod 16 = 13, because 45 = 2 × 16 + 13."
      ],
      [
       "1",
       "1 is 45 mod 4, the set number of a cache with 4 sets."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the lecture system (24-bit address, 8 + 14 + 2), which <b>line</b> does address 2AEF38 (hex) use in direct mapping?",
     "o": [
      [
       "EF38",
       "This is the lowest 16 bits. The 2 word bits at the right must be removed first."
      ],
      [
       "3BCE",
       "Correct. Drop the word bits 00, then take 14 bits: 11 1011 1100 1110 = 3BCE."
      ],
      [
       "1BCE",
       "This takes only 13 bits. It is the set number in the 2-way set-associative mapping."
      ],
      [
       "0ABBCE",
       "This is the whole 22-bit block number, which is the tag in associative mapping."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the lecture system with <b>associative</b> mapping, what is the tag of address 0C4A6B (hex)?",
     "o": [
      [
       "0C",
       "These are the leftmost 8 bits, the tag in direct mapping."
      ],
      [
       "018",
       "These are the leftmost 9 bits, the tag in 2-way set-associative mapping."
      ],
      [
       "0C4A6B",
       "This is the full 24-bit address; the 2 word bits have not been removed."
      ],
      [
       "03129A",
       "Correct. Removing the word bits 11 leaves 00 0011 0001 0010 1001 1010 = 03129A."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the lecture system with <b>2-way</b> mapping (9 + 13 + 2), what are the tag and set of address 3D6B54 (hex)?",
     "o": [
      [
       "Tag 07A, set 1AD5",
       "Correct. 0 0111 1010 = 07A, then 1 1010 1101 0101 = 1AD5, and the word is 00."
      ],
      [
       "Tag 3D, set 1AD5",
       "3D is the 8-bit tag of direct mapping. Here the tag has 9 bits."
      ],
      [
       "Tag 07A, set 6B54",
       "6B54 is the lowest 15 bits with the 2 word bits still inside; they must be dropped."
      ],
      [
       "Tag 0F5AD5, no set",
       "This is the 22-bit tag of associative mapping, where no set field exists."
      ]
     ],
     "a": 0
    },
    {
     "q": "A cache has 8 slots and is 2-way set associative. Where can block 14 be placed?",
     "o": [
      [
       "Slot 6 only",
       "14 mod 8 = 6 is the direct mapping answer; here the block has a choice of two slots."
      ],
      [
       "Slots 6 or 7",
       "These are the slots of set 3. Block 14 gives 14 mod 4 = 2."
      ],
      [
       "Slots 4 or 5",
       "Correct. There are 8 / 2 = 4 sets, 14 mod 4 = 2, and set 2 holds slots 4 and 5."
      ],
      [
       "Any of the 8 slots",
       "That is fully associative mapping, with a single set containing all the slots."
      ]
     ],
     "a": 2
    },
    {
     "q": "A direct-mapped cache of 8 lines starts empty. The CPU uses blocks 4, 7, 4, 12, 9, 7, 12 in this order. How many hits are there?",
     "o": [
      [
       "2",
       "One hit has been missed: the third access (4), the sixth (7) and the seventh (12) all hit."
      ],
      [
       "3",
       "Correct. 4 M, 7 M, 4 H, 12 M (replaces 4 in line 4), 9 M, 7 H, 12 H."
      ],
      [
       "4",
       "4 is the number of misses: the first use of 4, 7, 12 and 9."
      ],
      [
       "0",
       "Lines are shared only by 4 and 12, and block 4 is not used again after 12 comes in."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which problem belongs to <b>direct</b> mapping?",
     "o": [
      [
       "Two blocks that map to the same line can cause very high misses",
       "Correct. The location of a block is fixed, so the two blocks keep replacing each other."
      ],
      [
       "Every tag in the cache must be examined for a match",
       "That is the cost of associative mapping; direct mapping checks one tag."
      ],
      [
       "A replacement algorithm must be built in hardware",
       "Direct mapping has no choice of line, so no replacement algorithm is needed."
      ],
      [
       "The address has no field that corresponds to the line",
       "This describes associative mapping. The direct mapping address has a line field."
      ]
     ],
     "a": 0
    },
    {
     "q": "A <b>physical</b> cache sits between the processor and the MMU.",
     "o": [
      [
       "True",
       "That is the place of a logical (virtual) cache, which is accessed before address translation."
      ],
      [
       "False",
       "Correct. A physical cache uses physical addresses, so it sits between the MMU and main memory."
      ]
     ],
     "a": 1
    },
    {
     "q": "In write back, when is a block written to main memory?",
     "o": [
      [
       "At every write to the cache",
       "Writing main memory at every write is the write through policy."
      ],
      [
       "At every replacement, changed or not",
       "If the update bit is not set, main memory already has the same data, so nothing is written."
      ],
      [
       "At its replacement, if its update bit is set",
       "Correct. The update bit shows that the block was changed in the cache and main memory is old."
      ],
      [
       "When another CPU reads the same block",
       "The lecture gives no such step; it says that other caches get out of sync."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which description belongs to the <b>FIFO</b> replacement algorithm?",
     "o": [
      [
       "Replace the block with the fewest hits",
       "This is least frequently used, the third algorithm of the slide."
      ],
      [
       "Replace the block not used for the longest time",
       "This is LRU: it looks at the last use, not at the time of entry."
      ],
      [
       "Replace a block chosen at random",
       "This is the random algorithm, which ignores both age and use."
      ],
      [
       "Replace the block that has been in the cache longest",
       "Correct. First in, first out: the oldest arrival leaves, even if it is still being used."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the set-associative summary, the number of blocks in main memory is",
     "o": [
      [
       "2<sup>s</sup>",
       "Correct. The s most significant bits number the blocks. The slide prints 2<sup>d</sup> here, which is a misprint ‡."
      ],
      [
       "2<sup>d</sup>",
       "This is the number of sets, v. The slide prints it for the blocks by mistake ‡; with d = 13 it would give only 8 K blocks."
      ],
      [
       "2<sup>w</sup>",
       "This is the block size (and the line size) in words or bytes."
      ],
      [
       "k × 2<sup>d</sup>",
       "This is the number of lines in the cache: k lines in each of 2<sup>d</sup> sets."
      ]
     ],
     "a": 0
    },
    {
     "q": "With write through, main memory is written on every write operation.",
     "o": [
      [
       "True",
       "Correct. All writes go to main memory as well as to the cache, which gives lots of traffic."
      ],
      [
       "False",
       "It is write back that keeps updates in the cache only until the block is replaced."
      ]
     ],
     "a": 0
    },
    {
     "q": "To reduce the memory access time, we generally make use of ______",
     "o": [
      [
       "SDRAM",
       "SDRAM is a better main memory chip, synchronized with the clock, but it is still DRAM and slower than the SRAM of the cache (L5)."
      ],
      [
       "Heaps",
       "A heap is a data structure or a program memory area, not a hardware way to make memory faster ‡."
      ],
      [
       "Cache",
       "Correct. Cache is a small amount of fast memory between main memory and the CPU; it reduces the frequency of slow memory accesses (L2, Solutions; L6, Cache)."
      ],
      [
       "Higher capacity RAM",
       "More capacity goes the other way: greater capacity means slower access time in the memory hierarchy (L6)."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25 Summer"
    }
   ]
  },
  {
   "n": 7,
   "title": "External Storage and RAID",
   "notes": [
    {
     "h": "Types of external storage and the magnetic disk",
     "pts": [
      "<b>Types of external storage</b> in the slides:<br>• <b>Magnetic disk</b>: RAID, removable.<br>• <b>Optical</b>: CD-ROM, CD-Recordable (CD-R), CD-R/W, DVD.<br>• <b>Magnetic tape</b>.",
      "<b>MO (magneto-optical disk)</b>: the most common type of erasable and rewritable optical disk.<br><b>WORM (Write-Once-Read-Many)</b> tapes: a cost effective means of storing data in a non-rewriteable format.",
      "A <b>magnetic disk</b> is a circular platter constructed of <b>nonmagnetic</b> material, called the <b>substrate</b>. The substrate is coated with <b>magnetized</b> material (iron oxide, \"rust\").",
      "The substrate used to be <b>aluminium</b>. More recently it is a mixture of <b>glass and ceramic</b> covered with a magnetic coating.",
      "<b>Benefits of the glass and ceramic substrate</b> (review question 1):<br>1. Improved surface uniformity: increases disk reliability.<br>2. Reduction in surface defects: reduced read/write errors.<br>3. Better stiffness to reduce disk dynamics.<br>4. Better shock/damage resistance."
     ]
    },
    {
     "h": "Magnetic read and write mechanisms",
     "pts": [
      "Recording and retrieval are done via a conductive coil called a <b>head</b>. There may be a single read/write head or separate ones.",
      "During read/write the <b>head is stationary</b> and the <b>platter rotates</b>.",
      "<b>Write</b>: current through the coil produces a magnetic field; pulses are sent to the head; a magnetic pattern is recorded on the surface below.",
      "<b>Read (traditional)</b>: the magnetic field moving relative to the coil produces a current. The coil is the <b>same</b> for read and write.",
      "<b>Read (present-day)</b>: a <b>separate read head</b>, close to the write head. Its electrical resistance depends on the direction of the magnetic field. It allows high frequency operation, so higher storage density and speed.",
      "<b>Older slides:</b> the read head is a <b>partially shielded magneto resistive (MR) sensor</b>. This is the \"MR\" in the figure title \"Inductive Write MR Read\" of the newest slides.",
      "<b>Figure 1, inside a disk drive</b>: several <b>disks</b> stacked on one <b>spindle</b>, a <b>read/write head</b> at the end of an <b>actuator arm</b>, all in a <b>case</b>.<br><b>Figure 2, Inductive Write MR Read</b>: a strip of the <b>recording medium</b> one <b>track width</b> wide, its areas magnetized in opposite directions (N S, S N). Above it stand the <b>shield</b>, the <b>MR sensor</b> with the read current, and the <b>inductive write element</b>, a coil with the write current."
     ]
    },
    {
     "h": "Tracks, sectors, gaps and the ST506 format",
     "pts": [
      "Data is organized in concentric rings called <b>tracks</b>, with <b>gaps</b> between tracks. Reducing the gap increases capacity.",
      "With <b>constant angular velocity</b> there is the <b>same number of bits per track</b>, so the <b>packing density is variable</b>: bits are packed closest on the inner tracks.",
      "Tracks are divided into <b>sectors</b>. The <b>minimum block size is one sector</b>; a block may have more than one sector.",
      "<b>Figure, Disk Data Layout</b>: rings are the tracks, each cut into sectors S1, S2, ... SN. The <b>inter-track gap</b> is the ring between two tracks; the <b>inter-sector gap</b> is the small space between two sectors of the same track.",
      "<b>Finding sectors</b>: the disk must be able to identify the start of a track and of a sector. So the disk is <b>formatted</b>: additional information, <b>not available to the user</b>, marks tracks and sectors.",
      "<b>Winchester disk format, Seagate ST506</b> (figure): one track has 30 physical sectors, 0 to 29. An <b>index</b> pulse marks the start of the track and a <b>sector</b> pulse the start of each sector. The table above gives the parts of one sector: 600 bytes, of which 512 are data.",
      "<b>Worked example, ST506</b> ‡ (computed from the figure):<br>• Overhead per sector = 600 - 512 = 88 bytes.<br>• Whole track = 30 × 600 = 18000 bytes.<br>• User data on a track = 30 × 512 = 15360 bytes.<br>• Useful part = 512 / 600 = 85.3%."
     ],
     "table": [
      [
       "Part of a sector",
       "Bytes",
       "What is inside"
      ],
      [
       "Gap 1",
       "17",
       "Space"
      ],
      [
       "ID field",
       "7",
       "Synch byte 1, track # 2, head # 1, sector # 1, CRC 2"
      ],
      [
       "Gap 2",
       "41",
       "Space"
      ],
      [
       "Data field",
       "515",
       "Synch byte 1, data 512, CRC 2"
      ],
      [
       "Gap 3",
       "20",
       "Space"
      ],
      [
       "Total",
       "600",
       "512 bytes of user data"
      ]
     ],
     "fig": [
      "ac-7-sector"
     ],
     "figAt": {
      "ac-7-sector": 5
     },
     "figH": {
      "ac-7-sector": "Inside one ST506 sector: which bytes are yours?"
     }
    },
    {
     "h": "Disk velocity: CAV against CLV",
     "pts": [
      "This comparison is <b>review question 2</b> and was asked in the final 2023/2024 first term (10 marks) and the summer final 2024/2025 (5 marks). The table above is the answer.",
      "<b>CAV</b>: the disk always rotates at one speed. It gives pie shaped sectors and concentric tracks, and it is easy to address: move the head to the given track and wait for the given sector. The price is wasted space on the outer tracks and lower data density.",
      "<b>CLV</b>: the disk rotates <b>more slowly for accesses near the outer edge</b> than for those near the center. Thus the <b>capacity of a track and the rotational delay both increase</b> for positions nearer the outer edge.",
      "<b>Zones</b>: use zones to increase capacity; each zone has a <b>fixed number of bits per track</b>. It needs more complex circuitry. The slide lists zones under CLV. A zoned disk still turns at one speed; only the number of sectors per track changes from zone to zone ‡.",
      "<b>Figure, Disk Layout Methods</b>: (a) constant angular velocity: the sector lines run straight from the center to the edge, every track has the same number of sectors. (b) Multiple zoned recording: outer tracks have more sectors than inner ones, so the lines do not align."
     ],
     "table": [
      [
       "Point",
       "CAV (constant angular velocity)",
       "CLV (constant linear velocity)"
      ],
      [
       "Rotation",
       "Always the same speed",
       "Slower near the outer edge, faster near the center"
      ],
      [
       "Layout",
       "Pie shaped sectors, concentric tracks",
       "Longer outer positions hold more data"
      ],
      [
       "Track capacity",
       "Same number of bits on every track",
       "Increases toward the outer edge"
      ],
      [
       "Rotational delay",
       "Same for every track ‡",
       "Increases toward the outer edge"
      ],
      [
       "Space",
       "Waste on outer tracks, lower data density",
       "Outer tracks used well, higher density ‡"
      ],
      [
       "Finding data",
       "Simple: go to the track, wait for the sector",
       "More complex circuitry"
      ]
     ],
     "fig": [
      "ac-7-layout"
     ],
     "figAt": {
      "ac-7-layout": 3
     },
     "figH": {
      "ac-7-layout": "Spin the disk: CAV, CLV and zones"
     }
    },
    {
     "h": "Characteristics of disk systems",
     "pts": [
      "A disk system is described by <b>five characteristics</b>: head motion, removability, sides, platters and head mechanism. The table above gives the choices of each one.",
      "<b>Fixed head disk</b> (rare): one read/write head <b>per track</b>; the heads are mounted on a fixed rigid arm.<br><b>Movable head disk</b>: one read/write head <b>per side</b>, mounted on a movable arm.",
      "A fixed head disk has no seek time, because a head already stands over every track ‡.",
      "<b>Removable disk</b>: can be removed from the drive and replaced with another disk; provides unlimited storage capacity; easy data transfer between systems.<br><b>Nonremovable disk</b>: permanently mounted in the drive.",
      "<b>Head mechanism</b>: <b>contact</b> (floppy: the head touches the surface), <b>fixed gap</b>, and <b>flying</b> (Winchester: the head flies on a layer of air)."
     ],
     "table": [
      [
       "Characteristic",
       "Choices"
      ],
      [
       "Head motion",
       "Fixed (rare) or movable head"
      ],
      [
       "Disk portability",
       "Removable or fixed"
      ],
      [
       "Sides",
       "Single or double (usually) sided"
      ],
      [
       "Platters",
       "Single or multiple platter"
      ],
      [
       "Head mechanism",
       "Contact (floppy), fixed gap, flying (Winchester)"
      ]
     ]
    },
    {
     "h": "Multiple platters, cylinders, floppy and Winchester",
     "pts": [
      "<b>Multiple platter</b>: one head per side; the heads are <b>joined and aligned</b>, so they all move together.",
      "Aligned tracks on each platter form a <b>cylinder</b>. Data is <b>striped by cylinder</b>: this reduces head movement and increases speed (transfer rate).",
      "<b>Figure, Components of a Disk Drive</b>: 5 platters on one <b>spindle</b> give 10 surfaces (0 to 9), with 1 read-write head per surface. The arms are fixed to a <b>boom</b> and move in and out together.",
      "<b>Example</b> ‡: with 5 double-sided platters, one cylinder = 10 tracks, one on each surface. All 10 can be read without moving the heads.",
      "<b>Floppy disk</b>: 8\", 5.25\", 3.5\"; small capacity, up to 1.44 Mbyte (2.88M never popular); slow; universal; cheap; mostly obsolete.",
      "<b>Winchester hard disk</b>: developed by IBM in Winchester (USA), as the slide says (Winchester was really an IBM code name for the 3340 disk, not the place where it was made ‡); sealed unit; one or more platters (disks); heads fly on a boundary layer of air as the disk spins; very small head to disk gap; getting more robust; universal; cheap; <b>fastest external storage</b>; getting larger all the time (250 Gigabyte and 1+ Terabyte easily available)."
     ],
     "fig": [
      "ac-7-cylinder"
     ],
     "figAt": {
      "ac-7-cylinder": 1
     },
     "figH": {
      "ac-7-cylinder": "Platters, joined heads and the cylinder"
     }
    },
    {
     "h": "Speed: seek, rotational, transfer, latency and access time",
     "pts": [
      "<b>Seek time</b>: moving the head to the correct track.<br><b>Rotational time</b> (rotational delay): waiting for the start of the sector containing the data to be under the head.<br><b>Transfer time</b>: waiting for the data to rotate under the head.",
      "The order in time: the head moves (seek), then waits (rotational), then reads (transfer).",
      "<b>Worked example</b> (our numbers): seek time 9 ms, rotational time 4 ms, transfer time 0.5 ms.<br>• Latency time = 9 + 4 = 13 ms.<br>• Access time = 13 + 0.5 = 13.5 ms.",
      "<b>Rotation speed</b> ‡ (not in the slides, useful to understand): at 6000 revolutions per minute one turn takes 60000 / 6000 = 10 ms. The average rotational delay is half a turn, 5 ms.",
      "Use the slide meaning of <b>latency</b> in this course: seek plus rotational. Some books use the word latency for the rotational delay alone ‡."
     ],
     "formula": [
      "Latency time = Seek time + Rotational time",
      "Access time = Latency time + Transfer time",
      "Access time = Seek + Rotational + Transfer"
     ],
     "fig": [
      "ac-7-access"
     ],
     "figAt": {
      "ac-7-access": 1
     },
     "figH": {
      "ac-7-access": "One disk access: seek, wait, transfer"
     }
    },
    {
     "h": "RAID: the idea, striping, mirroring and parity",
     "pts": [
      "<b>RAID = Redundant Arrays of Independent Disks.</b>",
      "<b>Why?</b> The rate of improvement in secondary storage performance has been considerably less than the rate for processors and main memory. This mismatch has made the disk storage system perhaps the main focus of concern in improving overall computer system performance.",
      "RAID is a <b>set of physical disks viewed as a single logical drive by the O/S</b>, with the <b>data distributed across the physical drives</b>.",
      "<b>Redundant disk capacity</b> is used to store <b>parity information</b>, which guarantees data recoverability in case of a disk failure, <b>except for RAID level 0</b>.",
      "<b>Mirroring</b> provides high reliability, but it is expensive. <b>Striping</b> provides high data-transfer rates, but it does not improve reliability.",
      "<b>Striped data</b> (review question 5): the data is divided into strips (blocks, words or bits ‡), and consecutive strips are placed on consecutive disks in round robin order. So a set of data lies on many disks that can work in parallel.",
      "<b>How many levels?</b> The slide says \"6 levels in common use\", but the lecture explains <b>seven</b>, RAID 0 to RAID 6, and review question 4 asks for \"the seven RAID levels\". Study all seven ‡."
     ]
    },
    {
     "h": "RAID 0 (non-redundant) and RAID 1 (mirrored disks)",
     "pts": [
      "The table above is the <b>RAID 0 figure</b>: strips 0 to 15 of the <b>logical disk</b> placed by the <b>array management software</b> on 4 physical disks.",
      "<b>RAID 0 (non-redundant)</b>:<br>• No redundancy.<br>• Data striped across all disks, round robin striping.<br>• Increases speed: multiple data requests are probably not on the same disk; a set of data is likely to be striped across multiple disks; disks seek in parallel, greatly reducing I/O transfer time.",
      "<b>Where is strip k?</b> ‡ With N disks: disk number = k mod N, row = k div N (counting from 0). Example from the figure: strip 13 with 4 disks: 13 mod 4 = 1 and 13 div 4 = 3, so physical disk 1, fourth row.",
      "<b>RAID 1 (mirrored disks)</b>:<br>• Data is striped across disks, with <b>2 copies</b> of each stripe on separate disks.<br>• <b>Read from either</b>, <b>write to both</b>; both can be updated in parallel, so no penalty.<br>• <b>Recovery is simple</b>: swap the faulty disk and re-mirror; no down time.<br>• <b>Expensive</b>: usually used only for highly critical data. Best performance when requests are mostly reads.",
      "<b>RAID 1 figure</b>: 8 disks. The first four hold the strips exactly as in RAID 0, and the other four (gray) hold the same strips again. So N data disks need <b>2N</b> disks."
     ],
     "table": [
      [
       "Physical disk 0",
       "Physical disk 1",
       "Physical disk 2",
       "Physical disk 3"
      ],
      [
       "strip 0",
       "strip 1",
       "strip 2",
       "strip 3"
      ],
      [
       "strip 4",
       "strip 5",
       "strip 6",
       "strip 7"
      ],
      [
       "strip 8",
       "strip 9",
       "strip 10",
       "strip 11"
      ],
      [
       "strip 12",
       "strip 13",
       "strip 14",
       "strip 15"
      ]
     ],
     "fig": [
      "ac-7-stripe"
     ],
     "figAt": {
      "ac-7-stripe": 2
     },
     "figH": {
      "ac-7-stripe": "Round robin striping: where does strip k go?"
     }
    },
    {
     "h": "RAID 2 (Hamming code) and RAID 3 (bit-interleaved parity)",
     "pts": [
      "<b>RAID 2 (redundancy through Hamming code)</b>:<br>• Disks are synchronized.<br>• Very small stripes, often a single byte/word.<br>• Error correction is calculated across corresponding bits on disks.<br>• Multiple parity disks correct single-bit and detect double-bit errors.<br>• Lots of redundancy: expensive, <b>not used</b>.",
      "<b>RAID 2 figure</b>: data disks b0, b1, b2, b3 and three check disks f0(b), f1(b), f2(b).",
      "<b>RAID 3 (bit-interleaved parity)</b>:<br>• Similar to RAID 2, but <b>only one redundant disk</b>.<br>• A simple parity bit for each set of corresponding bits in the same position on all of the data disks.<br>• Data on a failed drive can be reconstructed from the data on the others and the parity drive.<br>• Very high transfer rates.",
      "<b>RAID 3 figure</b>: data disks b0 to b3 and one parity disk P(b). In the equations above X0 to X3 contain data, X4 is the parity disk, i is the bit position and ⊕ is XOR.",
      "<b>Worked example, parity</b> (our numbers): X0 = 1010, X1 = 0110, X2 = 1100, X3 = 0011.<br>• 1010 ⊕ 0110 = 1100<br>• 1100 ⊕ 1100 = 0000<br>• 0000 ⊕ 0011 = 0011, so X4 = 0011.<br>Check: every column of the five disks has an even number of ones.",
      "<b>Worked example, drive X1 has failed</b>: X1 = X4 ⊕ X3 ⊕ X2 ⊕ X0 = 0011 ⊕ 0011 ⊕ 1100 ⊕ 1010.<br>• 0011 ⊕ 0011 = 0000<br>• 0000 ⊕ 1100 = 1100<br>• 1100 ⊕ 1010 = 0110, the lost data."
     ],
     "formula": [
      "Parity:          X4(i) = X3(i) ⊕ X2(i) ⊕ X1(i) ⊕ X0(i)",
      "If X1 has failed: X1(i) = X4(i) ⊕ X3(i) ⊕ X2(i) ⊕ X0(i)"
     ],
     "fig": [
      "ac-7-parity"
     ],
     "figAt": {
      "ac-7-parity": 5
     },
     "figH": {
      "ac-7-parity": "Lose a disk and get it back with XOR"
     }
    },
    {
     "h": "RAID 4, RAID 5 and RAID 6 (block-level parity)",
     "pts": [
      "<b>RAID 4 (block-level parity)</b>:<br>• Each disk operates <b>independently</b>.<br>• Good for high I/O request rate.<br>• Large stripes.<br>• Bit by bit parity calculated across stripes on each disk.<br>• Parity stored on the <b>parity disk</b>.<br>• Data reconstruction is simple (same equations as RAID 3).",
      "<b>RAID 4 figure</b>: blocks 0 to 15 on four disks (block 0, 1, 2, 3 in the first row) and a fifth disk with P(0-3), P(4-7), P(8-11), P(12-15).",
      "<b>Updating the parity when X1 changes to X1'</b> (steps of the slide):<br>1. New parity: X4' = X3 ⊕ X2 ⊕ X1' ⊕ X0.<br>2. Add X1 ⊕ X1, which is 0 and changes nothing: X4' = X3 ⊕ X2 ⊕ X1' ⊕ X0 ⊕ X1 ⊕ X1.<br>3. Reorder: X4' = (X3 ⊕ X2 ⊕ X1 ⊕ X0) ⊕ X1 ⊕ X1'.<br>4. The bracket is the old parity: <b>X4' = X4 ⊕ X1 ⊕ X1'</b>.",
      "<b>Example</b>: old X4 = 0011, old X1 = 0110, new X1' = 1111. Then 0011 ⊕ 0110 = 0101 and 0101 ⊕ 1111 = 1010, so X4' = 1010. Only the changed disk and the parity disk are touched. But <b>every</b> write needs the parity disk, so it becomes a <b>bottleneck</b>.",
      "<b>RAID 5 (block-level distributed parity)</b>:<br>• Like RAID 4.<br>• Parity striped across <b>all disks</b>.<br>• Round robin allocation for the parity stripe.<br>• <b>Avoids the RAID 4 bottleneck</b> at the parity disk.<br>• Commonly used in <b>network servers</b>.<br>The table above is its figure: the parity block moves one disk to the left in each row.",
      "<b>RAID 6</b>:<br>• <b>Two parity calculations</b>, stored in separate blocks on different disks.<br>• A user requirement of N disks needs <b>N + 2</b>.<br>• High data availability: <b>three disks need to fail for data loss</b>.<br>• Significant <b>write penalty</b>.<br>The RAID 6 slide repeats the RAID 5 title; the comparison table names it block-interleaved <b>dual</b> distributed parity ‡.",
      "<b>RAID 6 figure</b>: 5 disks, each row has 3 data blocks and two parity blocks p and q:<pre>Disk0 Disk1 Disk2 Disk3 Disk4\nA1    A2    A3    Ap    Aq\nB1    B2    Bp    Bq    B3\nC1    Cp    Cq    C2    C3\nDp    Dq    D1    D2    D3\nEq    E1    E2    E3    Ep</pre>"
     ],
     "table": [
      [
       "Disk 0",
       "Disk 1",
       "Disk 2",
       "Disk 3",
       "Disk 4"
      ],
      [
       "block 0",
       "block 1",
       "block 2",
       "block 3",
       "P(0-3)"
      ],
      [
       "block 4",
       "block 5",
       "block 6",
       "P(4-7)",
       "block 7"
      ],
      [
       "block 8",
       "block 9",
       "P(8-11)",
       "block 10",
       "block 11"
      ],
      [
       "block 12",
       "P(12-15)",
       "block 13",
       "block 14",
       "block 15"
      ],
      [
       "P(16-19)",
       "block 16",
       "block 17",
       "block 18",
       "block 19"
      ]
     ],
     "fig": [
      "ac-7-write",
      "ac-7-load"
     ],
     "figAt": {
      "ac-7-write": 3,
      "ac-7-load": 4
     },
     "figH": {
      "ac-7-write": "The small write: update the parity from two old values",
      "ac-7-load": "Why RAID 5? Count the writes on every disk"
     }
    },
    {
     "h": "Comparing the seven RAID levels",
     "pts": [
      "The table above is the slide's comparison (the slide is titled \"Data Mapping For RAID 0\" by mistake; it compares all levels ‡). <b>N</b> = number of data disks, <b>m</b> = number of Hamming check disks ‡.",
      "<b>Parallel access (RAID 2, 3)</b>: the disks are synchronized and the strips are very small, so all disks take part in every request ‡. Result: the highest transfer rate for large requests, but few requests at a time.<br><b>Independent access (RAID 4, 5, 6)</b>: each disk operates independently with large strips, so different requests can be served at the same time by different disks. Good for a high I/O request rate. (Review question 6.)",
      "<b>Transfer capacity for large I/O</b>:<br>• RAID 0: very high.<br>• RAID 1: higher than a single disk for read, similar to a single disk for write.<br>• RAID 2 and 3: highest of all listed.<br>• RAID 4, 5 and 6: similar to RAID 0 for read. For write: RAID 4 significantly lower than a single disk, RAID 5 lower than a single disk, RAID 6 lower than RAID 5.",
      "<b>Small I/O request rate</b>:<br>• RAID 0: very high for both read and write.<br>• RAID 1: up to twice that of a single disk for read, similar to a single disk for write.<br>• RAID 2 and 3: approximately twice that of a single disk.<br>• RAID 4, 5 and 6: similar to RAID 0 for read. For write: RAID 4 significantly lower than a single disk, RAID 5 generally lower than a single disk, RAID 6 significantly lower than RAID 5.",
      "<b>Disks needed, example</b>: 4 data disks need 4 disks with RAID 0, 8 with RAID 1, 5 with RAID 3, 4 or 5, and 6 with RAID 6."
     ],
     "table": [
      [
       "Level",
       "Category",
       "Description",
       "Disks",
       "Data availability"
      ],
      [
       "0",
       "Striping",
       "Non-redundant",
       "N",
       "Lower than single disk"
      ],
      [
       "1",
       "Mirroring",
       "Mirrored",
       "2N",
       "Higher than RAID 2, 3, 4 or 5; lower than RAID 6"
      ],
      [
       "2",
       "Parallel access",
       "Redundant via Hamming code",
       "N + m",
       "Much higher than single disk; comparable to RAID 3, 4 or 5"
      ],
      [
       "3",
       "Parallel access",
       "Bit-interleaved parity",
       "N + 1",
       "Much higher than single disk; comparable to RAID 2, 4 or 5"
      ],
      [
       "4",
       "Independent access",
       "Block-interleaved parity",
       "N + 1",
       "Much higher than single disk; comparable to RAID 2, 3 or 5"
      ],
      [
       "5",
       "Independent access",
       "Block-interleaved distributed parity",
       "N + 1",
       "Much higher than single disk; comparable to RAID 2, 3 or 4"
      ],
      [
       "6",
       "Independent access",
       "Block-interleaved dual distributed parity",
       "N + 2",
       "Highest of all listed alternatives"
      ]
     ],
     "fig": [
      "ac-7-raid"
     ],
     "figAt": {
      "ac-7-raid": 0
     },
     "figH": {
      "ac-7-raid": "RAID explorer: break disks and rebuild them, levels 0 to 6"
     }
    },
    {
     "h": "Optical storage and magnetic tape",
     "pts": [
      "<b>CD-ROM</b>: originally for audio; the CD is a non-erasable disk; 650 Mbytes giving over 70 minutes audio on one side; polycarbonate coated with a highly reflective coat, usually aluminium; data stored as <b>pits</b>; read by <b>reflecting laser</b>; <b>constant packing density</b>; <b>constant linear velocity</b>.",
      "The table above lists the <b>optical disk products</b>. The endings to remember: <b>ROM</b> = read only, <b>R</b> = recordable once, <b>RW</b> = erase and rewrite multiple times.",
      "<b>CD against DVD</b> (review question 7): a CD stores digitized audio (or data as CD-ROM), 12 cm, about 650 Mbytes. A DVD stores digitized, compressed video as well as large volumes of other data, 8 and 12 cm, double-sided capacity up to 17 Gbytes.",
      "<b>CD-ROM drive speeds</b>: audio is single speed: constant linear velocity 1.2 m/s; the track (a spiral) is 5.27 km long. 5270 / 1.2 gives about 4391 seconds = <b>73.2 minutes</b>. Other speeds are quoted as multiples, e.g. <b>24x</b>; the quoted figure is the <b>maximum</b> the drive can achieve.<br><b>Example</b> ‡: at a steady 24x the whole disk needs 4391 / 24 = 183 s, about 3 minutes.",
      "<b>Random access on CD-ROM</b> is difficult: 1. Move the head to a rough position. 2. Set the correct speed. 3. Read the address. 4. Adjust to the required location. So it is <b>slow vs. a hard drive</b>.",
      "<b>High definition optical disks</b>: designed for high definition videos; much higher capacity than DVD because of a shorter wavelength laser (blue-violet range) and smaller pits. <b>Blu-ray</b>: the data layer is closer to the laser, so tighter focus, less distortion and smaller pits; 25 GB on a single layer; read only (BD-ROM), recordable once (BD-R) and re-recordable (BD-RE). The slide types the last two as BR-R and BR-RE ‡.",
      "<b>Magnetic tape</b> (review question 8): <b>serial access</b>, <b>slow</b>, <b>very cheap</b>, used for <b>backup and archive</b>."
     ],
     "table": [
      [
       "Product",
       "Writing",
       "Facts from the slides"
      ],
      [
       "CD (Compact Disk)",
       "Nonerasable",
       "Digitized audio, 12 cm, more than 60 minutes of uninterrupted playing time"
      ],
      [
       "CD-ROM (Read-Only Memory)",
       "Nonerasable",
       "Computer data, 12 cm, more than 650 Mbytes"
      ],
      [
       "CD-R (Recordable)",
       "Only once",
       "Similar to a CD-ROM"
      ],
      [
       "CD-RW (Rewritable)",
       "Erase and rewrite multiple times",
       "Similar to a CD-ROM"
      ],
      [
       "DVD (Digital Video Disk)",
       "Basic DVD is read-only (DVD-ROM)",
       "Compressed video and large volumes of data, 8 and 12 cm, double-sided up to 17 Gbytes"
      ],
      [
       "DVD-R",
       "Only once",
       "Only one-sided disks"
      ],
      [
       "DVD-RW",
       "Erase and rewrite multiple times",
       "Only one-sided disks"
      ],
      [
       "Blu-ray DVD",
       "Read only, once, or many times",
       "High definition video, 405 nm blue-violet laser, 25 Gbytes for a single layer on a single side"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Substrate",
     "The circular platter of nonmagnetic material that is coated with magnetized material (iron oxide). It used to be aluminium; now a mixture of glass and ceramic."
    ],
    [
     "Four benefits of a glass and ceramic substrate",
     "Improved surface uniformity (more reliability), fewer surface defects (fewer read/write errors), better stiffness (less disk dynamics), better shock/damage resistance."
    ],
    [
     "Head: what moves during read and write?",
     "The head (a conductive coil) is stationary while the platter rotates under it."
    ],
    [
     "Present-day read head",
     "Separate from the write head and close to it. Its electrical resistance depends on the direction of the magnetic field. Older slides: a partially shielded magneto resistive (MR) sensor."
    ],
    [
     "Track, sector, minimum block",
     "Track: concentric ring. Sector: a part of a track. The minimum block size is one sector."
    ],
    [
     "CAV",
     "Constant angular velocity: one rotation speed, pie shaped sectors, easy addressing, wasted space on outer tracks, lower data density."
    ],
    [
     "CLV",
     "Constant linear velocity: rotates more slowly near the outer edge. Track capacity and rotational delay both increase toward the outer edge."
    ],
    [
     "Cylinder",
     "The aligned tracks on all platters. Data is striped by cylinder to reduce head movement and increase the transfer rate."
    ],
    [
     "Fixed head vs movable head",
     "Fixed (rare): one read/write head per track. Movable: one read/write head per side, on a movable arm."
    ],
    [
     "Seek, rotational and transfer time",
     "Seek: move the head to the correct track. Rotational: wait for the start of the sector to be under the head. Transfer: wait for the data to rotate under the head."
    ],
    [
     "Latency time and access time",
     "Latency time = seek time + rotational time. Access time = latency time + transfer time."
    ],
    [
     "RAID",
     "Redundant Arrays of Independent Disks: a set of physical disks viewed as a single logical drive by the O/S, with data distributed across the drives."
    ],
    [
     "RAID 0",
     "Non-redundant striping, round robin, N disks. Fast (disks seek in parallel), but availability is lower than a single disk."
    ],
    [
     "RAID 1",
     "Mirrored: 2 copies on separate disks, 2N disks. Read from either, write to both. Simple recovery, expensive."
    ],
    [
     "RAID 2 and RAID 3",
     "Parallel access. RAID 2: Hamming code, several check disks (N + m), expensive, not used. RAID 3: one parity disk (N + 1), bit-interleaved, very high transfer rates."
    ],
    [
     "RAID 4, RAID 5 and RAID 6",
     "Independent access, large stripes. RAID 4: one parity disk (bottleneck). RAID 5: parity distributed on all disks (N + 1). RAID 6: two parity calculations (N + 2), three disks must fail for data loss."
    ],
    [
     "Parity and reconstruction with XOR",
     "X4 = X3 ⊕ X2 ⊕ X1 ⊕ X0. Lost X1 = X4 ⊕ X3 ⊕ X2 ⊕ X0. After a write: X4' = X4 ⊕ X1 ⊕ X1'."
    ],
    [
     "CD-R, CD-RW, DVD-R, DVD-RW",
     "R: the user can write only once. RW: the user can erase and rewrite multiple times. DVD-R and DVD-RW use only one-sided disks."
    ],
    [
     "Blu-ray",
     "405 nm blue-violet laser, data layer closer to the laser, tighter focus, smaller pits, 25 Gbytes on a single layer."
    ],
    [
     "Magnetic tape: characteristics",
     "Serial access, slow, very cheap, used for backup and archive."
    ]
   ],
   "qa": [
    [
     "What are the benefits of using a glass and ceramic substrate for a magnetic disk?",
     "1. Improved surface uniformity, which increases disk reliability.\n2. Reduction in surface defects, which reduces read/write errors.\n3. Better stiffness to reduce disk dynamics.\n4. Better shock/damage resistance.",
     "Lecture review question 1"
    ],
    [
     "With respect to Disk Velocity explain the differences between a Constant Angular Velocity (CAV) and Constant Linear Velocity (CLV).",
     "CAV: the disk rotates at one constant speed. It gives pie shaped sectors and concentric tracks, and individual tracks and sectors are addressable: move the head to the given track and wait for the given sector. There is waste of space on the outer tracks and lower data density.\nCLV: the disk rotates more slowly for accesses near the outer edge than for those near the center. Thus the capacity of a track and the rotational delay both increase for positions nearer the outer edge. It uses the outer tracks better, but needs more complex circuitry.\nZones increase the capacity: each zone has fixed bits per track.",
     "Lecture review question 2"
    ],
    [
     "Define the terms seek time, rotational delay, and transfer time.",
     "Seek time: the time to move the head to the correct track.\nRotational delay: the time waiting for the start of the sector containing the data to be under the head.\nTransfer time: the time waiting for the data to rotate under the head.\nLatency time = seek time + rotational time. Access time = latency time + transfer time.",
     "Lecture review question 3"
    ],
    [
     "Explain briefly the seven RAID levels.",
     "RAID 0 (non-redundant): data striped round robin across N disks; fast, no redundancy.\nRAID 1 (mirrored): 2 copies of each stripe, 2N disks; read from either, write to both; simple recovery, expensive.\nRAID 2 (Hamming code): synchronized disks, very small stripes, multiple parity disks correct single-bit and detect double-bit errors; expensive, not used.\nRAID 3 (bit-interleaved parity): like RAID 2 with only one redundant disk (N + 1); very high transfer rates.\nRAID 4 (block-level parity): disks operate independently, large stripes, one parity disk (N + 1); good for high I/O request rate.\nRAID 5 (block-level distributed parity): like RAID 4 but the parity is striped across all disks, which avoids the parity disk bottleneck; common in network servers.\nRAID 6 (dual distributed parity): two parity calculations in separate blocks on different disks, N + 2 disks; three disks must fail for data loss; significant write penalty.",
     "Lecture review question 4"
    ],
    [
     "Explain the term striped data.",
     "The data is divided into strips, and consecutive strips are placed on consecutive physical disks in round robin order. For example with 4 disks: strips 0, 1, 2, 3 go to disks 0, 1, 2, 3, then strip 4 goes back to disk 0. The disks seek in parallel, so the I/O transfer time is greatly reduced. Striping alone does not improve reliability.",
     "Lecture review question 5"
    ],
    [
     "In the context of RAID, what is the distinction between parallel access and independent access?",
     "Parallel access (RAID 2 and 3): the disks are synchronized and the stripes are very small, so all disks take part in every I/O request ‡. It gives the highest data transfer rate for large requests.\nIndependent access (RAID 4, 5 and 6): each disk operates independently and the stripes are large, so separate I/O requests can be satisfied at the same time by different disks. It is good for a high I/O request rate.",
     "Lecture review question 6"
    ],
    [
     "What are the differences between a CD and a DVD?",
     "Purpose: a CD stores digitized audio information (CD-ROM: computer data); a DVD stores digitized, compressed video as well as large volumes of other digital data.\nSize: standard CDs are 12 cm; DVDs are 8 and 12 cm.\nCapacity: a CD holds about 650 Mbytes on one side; a DVD holds up to 17 Gbytes double-sided.\nBoth have read-only, recordable (once) and rewritable forms.",
     "Lecture review question 7"
    ],
    [
     "What are the magnetic Tape characteristics?",
     "Serial access; slow; very cheap; used for backup and archive.",
     "Lecture review question 8"
    ],
    [
     "RAID 4 with four data disks holds X0 = 1010, X1 = 0110, X2 = 1100, X3 = 0011. (a) Find the parity X4. (b) Disk X1 fails: rebuild it. (c) X1 is changed to 1111: find the new parity without reading X0, X2 and X3.",
     "(a) X4 = X3 ⊕ X2 ⊕ X1 ⊕ X0 = 0011 ⊕ 1100 ⊕ 0110 ⊕ 1010 = 0011.\n(b) X1 = X4 ⊕ X3 ⊕ X2 ⊕ X0 = 0011 ⊕ 0011 ⊕ 1100 ⊕ 1010 = 0110.\n(c) X4' = X4 ⊕ X1 ⊕ X1' = 0011 ⊕ 0110 ⊕ 1111 = 1010.\nCheck of (c): 1010 ⊕ 1111 ⊕ 1100 ⊕ 0011 = 1010."
    ]
   ],
   "quiz": [
    {
     "q": "What are the magnetic Tape characteristics?",
     "o": [
      [
       "Random access, fast, expensive, used for main memory",
       "Every word is the opposite of the slide: tape is serial, slow and very cheap, and it is external storage."
      ],
      [
       "Direct access, slow, cheap, used for network servers",
       "Tape cannot jump directly to a place, and network servers are the use given for RAID 5."
      ],
      [
       "Serial access, slow, very cheap, used for backup and archive",
       "Correct. These are exactly the four points of the Magnetic Tape slide."
      ],
      [
       "Serial access, fast, very cheap, used for video",
       "Serial and cheap are right, but tape is slow, and video is the purpose of DVD and Blu-ray."
      ]
     ],
     "a": 2,
     "src": "Lecture review questions"
    },
    {
     "q": "Explain the term striped data.",
     "o": [
      [
       "Data divided into strips placed on consecutive disks in round robin order",
       "Correct. In the RAID 0 figure strips 0, 1, 2, 3 go to disks 0, 1, 2, 3 and strip 4 returns to disk 0."
      ],
      [
       "Data copied completely on two separate disks",
       "Two full copies is mirroring, the idea of RAID 1, not striping."
      ],
      [
       "Data stored with a Hamming code for each word",
       "The Hamming code is the error correction used by RAID 2; striping by itself has no redundancy."
      ],
      [
       "Data written on one spiral track from the center outwards",
       "A single spiral track is how a CD is laid out, it has nothing to do with several disks."
      ]
     ],
     "a": 0,
     "src": "Lecture review questions"
    },
    {
     "q": "During a read or a write on a magnetic disk:",
     "o": [
      [
       "The platter is stationary and the head rotates",
       "This swaps the two parts: the head stays still over the track and the platter turns."
      ],
      [
       "The head is stationary and the platter rotates",
       "Correct. The head stands over the track and the rotating platter brings the data under it."
      ],
      [
       "Both the head and the platter rotate",
       "The head never rotates. It only moves in or out to reach a track, before the transfer starts."
      ],
      [
       "Both the head and the platter are stationary",
       "With no relative motion the sector would never pass under the head, so nothing could be read."
      ]
     ],
     "a": 1
    },
    {
     "q": "The present-day read head senses the data because the direction of the magnetic field changes its:",
     "o": [
      [
       "Rotation speed",
       "The head does not rotate; the platter speed does not depend on the recorded data."
      ],
      [
       "Temperature",
       "Temperature is not used in the lecture for reading a magnetic disk."
      ],
      [
       "Distance to the disk",
       "The gap of a flying head depends on the layer of air, not on the recorded bits."
      ],
      [
       "Electrical resistance",
       "Correct. The separate read head has an electrical resistance that depends on the field direction (the MR sensor)."
      ]
     ],
     "a": 3
    },
    {
     "q": "In a disk that rotates at constant angular velocity with the same number of bits on every track, which tracks have the lowest packing density?",
     "o": [
      [
       "The outermost tracks",
       "Correct. They are the longest but hold the same number of bits, so the space there is wasted."
      ],
      [
       "The innermost tracks",
       "These are the shortest, so the same number of bits is packed closest: the highest density."
      ],
      [
       "The middle tracks",
       "Density falls steadily from the inner to the outer tracks, so the middle is neither lowest nor highest."
      ],
      [
       "All tracks have equal density",
       "Equal density would need more bits on the longer tracks, which is what CLV or zones do."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the Seagate ST506 format a track has 30 sectors of 600 bytes, and each sector holds 512 bytes of data. How much user data does one track hold?",
     "o": [
      [
       "18000 bytes",
       "This is 30 × 600, the whole track including gaps, ID fields, synch bytes and CRC."
      ],
      [
       "15450 bytes",
       "This is 30 × 515. The data field is 515 bytes, but 3 of them are the synch byte and the CRC."
      ],
      [
       "15360 bytes",
       "Correct. 30 × 512 = 15360 bytes; the other 88 bytes of each sector are not available to the user."
      ],
      [
       "2640 bytes",
       "This is 30 × 88, the overhead of the track, not its data."
      ]
     ],
     "a": 2
    },
    {
     "q": "A disk has 6 platters, all double sided, with one read/write head per surface. How many tracks are in one cylinder?",
     "o": [
      [
       "6",
       "This counts one track per platter, but each double sided platter has two surfaces."
      ],
      [
       "1",
       "One track is on one surface only; a cylinder joins the aligned tracks of all surfaces."
      ],
      [
       "10",
       "Ten surfaces belong to the figure of the slide, which has 5 platters, not 6."
      ],
      [
       "12",
       "Correct. 6 × 2 = 12 surfaces, and the cylinder has one aligned track on each surface."
      ]
     ],
     "a": 3
    },
    {
     "q": "For one disk access: seek time = 8 ms, rotational time = 3 ms, transfer time = 0.4 ms. By the definitions of the lecture, the latency time is:",
     "o": [
      [
       "11.4 ms",
       "This is the access time: it also adds the transfer time to the latency."
      ],
      [
       "11 ms",
       "Correct. Latency time = seek time + rotational time = 8 + 3 = 11 ms."
      ],
      [
       "3 ms",
       "This is the rotational time alone; the lecture includes the seek time in the latency."
      ],
      [
       "8.4 ms",
       "This adds seek and transfer and forgets the wait for the sector."
      ]
     ],
     "a": 1
    },
    {
     "q": "A disk access takes 14.5 ms in total. The seek time is 9 ms and the transfer time is 1.5 ms. The rotational time is:",
     "o": [
      [
       "4 ms",
       "Correct. Access = seek + rotational + transfer, so rotational = 14.5 - 9 - 1.5 = 4 ms."
      ],
      [
       "5.5 ms",
       "This is 14.5 - 9: it still contains the transfer time of 1.5 ms."
      ],
      [
       "13 ms",
       "This is 14.5 - 1.5, the latency time, which still contains the seek time."
      ],
      [
       "7 ms",
       "This adds the transfer time instead of subtracting it: 14.5 - 9 + 1.5 = 7."
      ]
     ],
     "a": 0
    },
    {
     "q": "RAID is best described as:",
     "o": [
      [
       "One physical disk divided into several logical drives",
       "This is partitioning, the reverse of RAID, which joins many physical disks into one logical drive."
      ],
      [
       "A set of physical disks viewed as a single logical drive by the O/S",
       "Correct. The data is distributed across the physical drives, and the O/S sees one drive."
      ],
      [
       "A tape library used as a backup of one disk",
       "Tape is a different kind of external storage; RAID uses magnetic disks."
      ],
      [
       "A cache memory placed between the disk and the CPU",
       "A cache speeds up access with fast memory; RAID gets speed and safety from several disks."
      ]
     ],
     "a": 1
    },
    {
     "q": "RAID 0 with 5 disks uses round robin striping starting from strip 0 on disk 0. On which physical disk is strip 22?",
     "o": [
      [
       "Disk 4",
       "4 is 22 div 5, the row of the strip inside its disk, not the disk number."
      ],
      [
       "Disk 0",
       "Disk 0 holds strips 0, 5, 10, 15, 20: multiples of 5, and 22 is not one of them."
      ],
      [
       "Disk 2",
       "Correct. 22 mod 5 = 2: disk 2 holds strips 2, 7, 12, 17, 22."
      ],
      [
       "Disk 1",
       "Disk 1 holds 1, 6, 11, 16, 21. This answer comes from numbering the disks from 0 but the strips from 1."
      ]
     ],
     "a": 2
    },
    {
     "q": "You need the capacity of 6 data disks. How many physical disks do RAID 1 and RAID 5 need?",
     "o": [
      [
       "7 and 12",
       "The two are swapped: mirroring is the one that doubles the disks."
      ],
      [
       "12 and 8",
       "RAID 1 is right, but N + 2 = 8 is RAID 6; RAID 5 needs only N + 1."
      ],
      [
       "6 and 7",
       "6 disks without a copy is RAID 0; RAID 1 needs a second copy of every disk."
      ],
      [
       "12 and 7",
       "Correct. RAID 1 needs 2N = 12 disks, and RAID 5 needs N + 1 = 7 disks."
      ]
     ],
     "a": 3
    },
    {
     "q": "A RAID 3 array has X0 = 1001, X1 = 0111, X2 = 1100, X3 = 1011. What is stored on the parity disk X4?",
     "o": [
      [
       "1001",
       "Correct. 1001 ⊕ 0111 = 1110, 1110 ⊕ 1100 = 0010, 0010 ⊕ 1011 = 1001."
      ],
      [
       "0110",
       "This is the inverse of the right answer: it makes the number of ones in every column odd instead of even."
      ],
      [
       "1111",
       "This is the OR of the four words. Parity uses XOR, which counts whether the ones are odd or even."
      ],
      [
       "0010",
       "This stops after X2 and forgets to XOR the last disk X3."
      ]
     ],
     "a": 0
    },
    {
     "q": "What does RAID 5 improve compared with RAID 4?",
     "o": [
      [
       "It needs one disk less than RAID 4",
       "Both need N + 1 disks; only the place of the parity changes."
      ],
      [
       "It uses a Hamming code instead of parity",
       "The Hamming code is in RAID 2. RAID 5 uses the same XOR parity as RAID 4."
      ],
      [
       "It avoids the bottleneck at the single parity disk",
       "Correct. The parity blocks are spread round robin across all disks, so no single disk is used by every write."
      ],
      [
       "It survives the failure of two disks",
       "Surviving two failures needs the second parity of RAID 6; RAID 5 has one parity."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which optical disk lets the user write to it only once?",
     "o": [
      [
       "CD-ROM",
       "CD-ROM is read-only for the user: it is nonerasable and cannot be written at all."
      ],
      [
       "DVD-R",
       "Correct. The R means recordable: the user can write to the disk only once."
      ],
      [
       "CD-RW",
       "RW means rewritable: the user can erase and rewrite it multiple times."
      ],
      [
       "DVD-RW",
       "This is rewritable too: erase and rewrite multiple times, on one side only."
      ]
     ],
     "a": 1
    },
    {
     "q": "RAID level 0 guarantees that data can be recovered after a disk failure. True or False?",
     "o": [
      [
       "True",
       "RAID 0 has no redundancy and stores no parity, so the data of a failed disk is lost; its availability is lower than a single disk."
      ],
      [
       "False",
       "Correct. The slide says the parity information guarantees recoverability except for RAID level 0."
      ]
     ],
     "a": 1
    },
    {
     "q": "For a magnetic disk, access time consists of:",
     "o": [
      [
       "Seek time",
       "Seek time is only the first part: moving the head to the correct track (L7)."
      ],
      [
       "Rotational time",
       "Rotational time is only the second part: waiting until the start of the sector is under the head (L7)."
      ],
      [
       "Transfer time",
       "Transfer time is only the last part: waiting for the data to rotate under the head (L7)."
      ],
      [
       "All of the mentioned",
       "Correct. Latency time = seek time + rotational time, and access time = latency time + transfer time, so access time is the sum of all three (L7, Speed)."
      ]
     ],
     "a": 3,
     "src": "Exam 2024/25 Summer"
    }
   ]
  },
  {
   "n": 8,
   "title": "Input / Output",
   "notes": [
    {
     "h": "Why not connect peripherals directly to the system bus?",
     "pts": [
      "<b>The reasons</b> (review question 1, asked in the summer final 2024/2025 for 5 marks):<br>1. Wide variety of peripherals, with various operating methods.<br>2. They deliver different amounts of data.<br>3. The data transfer rate of peripherals is slower than memory or CPU.<br>4. They use different data formats and word lengths than the computer.<br>So we need <b>I/O modules</b>.",
      "<b>An I/O module is</b>:<br>• the interface to the CPU and memory via the <b>system bus or central switch</b>;<br>• the interface to one or more peripheral devices by <b>tailored data links</b>.",
      "<b>Example</b> ‡: a keyboard sends a few characters a second while a disk sends millions of bytes a second. The CPU talks to an I/O module in one standard way in both cases, and the module deals with the details of the device."
     ]
    },
    {
     "h": "Major functions of an I/O module",
     "pts": [
      "The <b>five functions</b> (review question 2): 1. Control and timing. 2. Processor communication. 3. Device communication. 4. Data buffering. 5. Error detection.",
      "<b>Control and timing</b>, the steps of a transfer from a device to the CPU:<br>1. CPU checks I/O module device status.<br>2. I/O module returns status.<br>3. If ready, CPU requests data transfer.<br>4. I/O module gets data from device.<br>5. I/O module transfers data to CPU.",
      "<b>Processor communication</b>:<br>• <b>Command decoding</b>: the I/O module accepts commands from the processor.<br>• <b>Data</b>: data are exchanged between the processor and the I/O module over the data bus.<br>• <b>Status reporting</b>: common status signals are <b>BUSY</b> and <b>READY</b>.",
      "<b>Device communication</b>: commands, status information, and data.",
      "<b>Data buffering</b>: data coming from main memory are sent to an I/O module in a <b>rapid burst</b>. The data are buffered in the I/O module and then sent to the peripheral device at <b>its data rate</b>. In the opposite direction, data are buffered so as not to tie up the memory in a slow transfer operation.",
      "<b>Error detection</b>: reporting errors to the processor (e.g. paper jam, bad disk track)."
     ],
     "fig": [
      "ac-8-timing"
     ],
     "figAt": {
      "ac-8-timing": 1
     },
     "figH": {
      "ac-8-timing": "Control and timing: five messages"
     }
    },
    {
     "h": "Generic model and I/O module diagram",
     "pts": [
      "<b>Generic model of an I/O module</b> (figure): on one side the module is connected to the three groups of the <b>system bus</b>: <b>address lines, data lines and control lines</b>. On the other side it has <b>links to peripheral devices</b>.",
      "<b>I/O module diagram</b>, left side = interface to the system bus:<br>• The <b>data lines</b> connect to the <b>data registers</b> and to the <b>status/control registers</b>.<br>• The <b>address lines</b> and <b>control lines</b> connect to the <b>I/O logic</b>.",
      "<b>Right side = interface to the external devices</b>: one <b>external device interface logic</b> block for each device. Each one has three connections: <b>data</b> (both directions), <b>status</b> (from the device to the module) and <b>control</b> (from the module to the device).",
      "The <b>I/O logic</b> is in the middle: it is joined to the registers and to every device interface block. The data registers do the buffering, and the status/control registers hold what the CPU reads or commands ‡."
     ],
     "fig": [
      "ac-8-module"
     ],
     "figAt": {
      "ac-8-module": 3
     },
     "figH": {
      "ac-8-module": "The I/O module, part by part"
     }
    },
    {
     "h": "External devices: three categories",
     "pts": [
      "<b>External devices</b>, often called <b>peripheral devices</b> or just <b>peripherals</b>, make computer systems useful. There are three broad categories (review question 4), in the table above.",
      "How to choose: ask <b>who is on the other side</b>. A person: human readable. Equipment: machine readable. A remote device: communication."
     ],
     "table": [
      [
       "Category",
       "Communicates with",
       "Examples"
      ],
      [
       "Human readable",
       "The computer user",
       "Screen, printer, keyboard"
      ],
      [
       "Machine readable",
       "Equipment",
       "Monitoring and control"
      ],
      [
       "Communication",
       "Remote devices",
       "Modem and Network Interface Card (NIC)"
      ]
     ]
    },
    {
     "h": "Basic structure of an external device",
     "pts": [
      "The table above gives the <b>six parts</b> (review questions 3 and 6): three kinds of signals to the I/O module (data, control, status) and three blocks inside the device (control logic, transducer, buffer).",
      "<b>External device block diagram</b>:<br>• Control signals <b>from</b> the I/O module enter the control logic.<br>• Status signals go from the control logic <b>to</b> the I/O module.<br>• Data bits go <b>to and from</b> the I/O module through the buffer.<br>• The control logic drives the buffer and transducer block.<br>• The transducer exchanges device-unique data with the <b>environment</b>.",
      "<b>Example</b> ‡: in a keyboard, the transducer changes a key press into electrical signals. In a printer the control logic starts the paper when a print command arrives, and the status signal says ready or not-ready."
     ],
     "table": [
      [
       "Part",
       "What it does"
      ],
      [
       "Data",
       "Bits sent to or received from the I/O module"
      ],
      [
       "Control signals",
       "Determine the function that the device will perform"
      ],
      [
       "Status signals",
       "Indicate the state of the device (e.g. ready/not-ready)"
      ],
      [
       "Control logic",
       "Interprets commands from the I/O module to operate the device"
      ],
      [
       "Transducer (converter)",
       "Converts data from computer-suitable electrical signals to the form of energy used by the external device"
      ],
      [
       "Buffer",
       "Temporarily holds data being transferred between the I/O module and the external device"
      ]
     ],
     "fig": [
      "ac-8-device"
     ],
     "figAt": {
      "ac-8-device": 1
     },
     "figH": {
      "ac-8-device": "Inside an external device"
     }
    },
    {
     "h": "The three I/O techniques compared",
     "pts": [
      "The three techniques (review question 5): <b>1. Programmed I/O. 2. Interrupt-driven I/O. 3. Direct Memory Access (DMA).</b> The next sections give each one with its flowchart.",
      "<b>What really changes</b>: who waits and who moves the data. Programmed: the CPU waits and moves every word. Interrupt-driven: the CPU does not wait, but still moves every word. DMA: the CPU does neither.",
      "<b>Example, input a block of 8 words</b> (from the flowcharts):<br>• Programmed: 8 read commands, no interrupt; for every word the CPU repeats the status check until ready.<br>• Interrupt-driven: 8 read commands and 8 interrupts.<br>• DMA: 1 read-block command and 1 interrupt at the end."
     ],
     "table": [
      [
       "Point",
       "Programmed",
       "Interrupt-driven",
       "DMA"
      ],
      [
       "Who learns the device is ready?",
       "CPU checks the status again and again",
       "I/O module interrupts the CPU",
       "DMA controller deals with it"
      ],
      [
       "Who moves the data?",
       "CPU, word by word",
       "CPU, word by word",
       "DMA controller, the whole block"
      ],
      [
       "CPU during the wait",
       "Waits: wasted time",
       "Does other work",
       "Does other work"
      ],
      [
       "Interrupts for a block",
       "None",
       "One for each word",
       "One, when finished"
      ],
      [
       "Extra hardware",
       "None",
       "Interrupt lines",
       "DMA module on the bus"
      ]
     ],
     "fig": [
      "ac-8-compare"
     ],
     "figAt": {
      "ac-8-compare": 2
     },
     "figH": {
      "ac-8-compare": "Where the CPU's time goes"
     }
    },
    {
     "h": "Programmed I/O",
     "pts": [
      "The drawing above is <b>flowchart (a)</b> of the slide \"Three Techniques for Input of a Block of Data\". The words in brackets give the direction of the transfer.",
      "The CPU has <b>direct control over I/O</b>: sensing status, read/write commands, transferring data. The CPU <b>waits</b> for the I/O module to complete the operation, and this <b>wastes CPU time</b>.",
      "<b>Detail, step by step</b>:<br>1. CPU requests I/O operation.<br>2. I/O module performs operation.<br>3. I/O module sets status bits.<br>4. CPU checks status bits periodically.<br>5. I/O module does <b>not inform</b> the CPU directly.<br>6. I/O module does <b>not interrupt</b> the CPU.<br>7. CPU may wait or come back later.",
      "<b>Two loops in the flowchart</b>: the small one, \"Not ready\", goes back to <b>read status</b> and wastes the time; the big one, \"Done? No\", goes back to <b>issue read command</b> for the next word."
     ],
     "code": "+--> Issue Read command to I/O module\n|       |              (CPU -> I/O)\n| +--> Read status of I/O module\n| |     |              (I/O -> CPU)\n| +-- Check status --> Error condition\n| Not   |\n| ready | Ready\n|       |\n|    Read word from I/O module\n|       |              (I/O -> CPU)\n|    Write word into memory\n|       |           (CPU -> memory)\n+-No-- Done?\n        | Yes\n    Next instruction",
     "fig": [
      "ac-8-programmed"
     ],
     "figAt": {
      "ac-8-programmed": 3
     },
     "figH": {
      "ac-8-programmed": "Flowchart (a): draw it, then run it"
     }
    },
    {
     "h": "I/O commands (older slides)",
     "pts": [
      "<b>Older slides:</b> to execute an I/O-related instruction, the processor issues an <b>address</b>, specifying the particular I/O module and external device, and an <b>I/O command</b>.",
      "The table above gives the <b>four types of I/O commands</b> that an I/O module may receive when it is addressed by a processor: control, test, read, write.",
      "<b>Careful with read and write</b>: they are seen from the computer. <b>Read</b> = peripheral to module to data bus (input). <b>Write</b> = data bus to module to peripheral (output)."
     ],
     "table": [
      [
       "Command",
       "What the I/O module does"
      ],
      [
       "Control",
       "Is told what to do, e.g. spin up disk"
      ],
      [
       "Test",
       "Checks status, e.g. power? Error?"
      ],
      [
       "Read",
       "Obtains an item of data from the peripheral and places it in an internal buffer; the processor then requests that the module place it on the data bus"
      ],
      [
       "Write",
       "Takes an item of data from the data bus and then transmits it to the peripheral"
      ]
     ]
    },
    {
     "h": "Interrupt-driven I/O",
     "pts": [
      "The drawing above is <b>flowchart (b)</b>. The final 2024/2025 first term asked to draw and describe it (10 marks). Difference from (a): no \"Not ready\" loop; after the command the CPU does something else, and an interrupt brings it back.",
      "<b>Idea</b>: overcomes CPU waiting; no repeated CPU checking of the device; the I/O module <b>interrupts when ready</b>.",
      "<b>Basic operation</b>:<br>1. CPU issues read command.<br>2. I/O module gets data from the peripheral whilst the CPU does other work.<br>3. I/O module interrupts CPU.<br>4. CPU requests data.<br>5. I/O module transfers data.",
      "<b>CPU viewpoint</b>:<br>1. Issue read command.<br>2. Do other work.<br>3. Check for interrupt at the <b>end of each instruction cycle</b>.<br>4. If interrupted: <b>save context (registers)</b>, then process the interrupt: fetch data and store.",
      "<b>Multiple interrupts</b>: each interrupt line has a <b>priority</b>. Higher priority lines can interrupt lower priority lines.",
      "<b>Example</b> ‡: the CPU is serving a printer (low priority) when a disk (high priority) interrupts. It saves the context, serves the disk, returns to the printer routine, then to the program. In the other order, the printer waits until the disk is finished."
     ],
     "code": "+--> Issue Read command to I/O module\n|       |              (CPU -> I/O)\n|       + - - -> Do something else\n|\n|       + <- - - Interrupt\n|    Read status of I/O module\n|       |              (I/O -> CPU)\n|    Check status --> Error condition\n|       | Ready\n|    Read word from I/O module\n|       |              (I/O -> CPU)\n|    Write word into memory\n|       |           (CPU -> memory)\n+-No-- Done?\n        | Yes\n    Next instruction",
     "fig": [
      "ac-8-interrupt",
      "ac-8-priority"
     ],
     "figAt": {
      "ac-8-interrupt": 3,
      "ac-8-priority": 5
     },
     "figH": {
      "ac-8-interrupt": "Flowchart (b): draw it, then run it",
      "ac-8-priority": "Two interrupts: who goes first?"
     }
    },
    {
     "h": "Direct Memory Access (DMA)",
     "pts": [
      "<b>Drawbacks of programmed and interrupt-driven I/O</b>:<br>1. The I/O transfer rate is limited.<br>2. The CPU is tied up in managing an I/O transfer.<br><b>DMA is the answer.</b>",
      "<b>DMA function</b>: an <b>additional module (hardware) on the bus</b>. The DMA controller <b>takes over from the CPU for I/O</b>.",
      "<b>DMA operation, the CPU tells the DMA controller four things</b>:<br>1. Read/Write.<br>2. Device address.<br>3. Starting address of the memory block for data.<br>4. Amount of data to be transferred.",
      "<b>Then</b>: the CPU carries on with other work; the DMA controller deals with the transfer; the DMA controller <b>sends an interrupt when finished</b>.",
      "<b>Flowchart (c)</b>, drawn above, has only two boxes. The slide writes \"Issue Read block command to I/O module\", but its arrow label is CPU to DMA: the command goes to the DMA module ‡.",
      "<b>Example</b> ‡: read 512 words from device 5 into memory from address 2000. The CPU sends: read, device 5, address 2000, count 512. It is interrupted once, after all 512 words are in memory (addresses 2000 to 2511)."
     ],
     "code": "Issue Read block command\n    |                  (CPU -> DMA)\n    + - - -> Do something else\n\n    + <- - - Interrupt\nRead status of DMA module\n    |                  (DMA -> CPU)\nNext instruction",
     "fig": [
      "ac-8-dma"
     ],
     "figAt": {
      "ac-8-dma": 5
     },
     "figH": {
      "ac-8-dma": "Flowchart (c): draw it, then run it"
     }
    },
    {
     "h": "DMA configurations",
     "pts": [
      "The table above compares the <b>three configurations</b>. Review question 7 asks for the DMA function, operation <b>and the using of the bus</b>, so learn the bus column.",
      "<b>(1) Single bus, detached DMA controller</b>. Figure: processor, DMA, I/O ... I/O and memory all hang on one bus. Each word crosses the bus <b>twice</b>: I/O to DMA, then DMA to memory. The CPU is suspended twice.",
      "<b>(2) Single bus, integrated DMA controller</b>. Figure: the I/O modules are attached to the DMA module itself, not to the bus; one controller may support more than one device. The bus is used <b>once</b>: DMA to memory. The CPU is suspended once.",
      "<b>(3) Separate I/O bus</b>. Figure: processor, DMA and memory are on the system bus; the DMA also connects to an I/O bus that carries all the I/O modules. This bus supports all DMA enabled devices. The system bus is used <b>once</b>: DMA to memory. The CPU is suspended once.",
      "<b>Suspended</b> does not mean interrupted: the CPU only waits while the DMA module uses the bus, and it does not save its context ‡.",
      "<b>Worked example</b>: transfer 100 words, one word at a time. Configuration 1: 100 × 2 = 200 uses of the bus. Configurations 2 and 3: 100 × 1 = 100 uses of the system bus."
     ],
     "table": [
      [
       "Configuration",
       "Bus used per transfer",
       "CPU suspended",
       "Note"
      ],
      [
       "1. Single bus, detached DMA",
       "Twice: I/O to DMA, then DMA to memory",
       "Twice",
       "All modules share one bus"
      ],
      [
       "2. Single bus, integrated DMA",
       "Once: DMA to memory",
       "Once",
       "Controller may support more than one device"
      ],
      [
       "3. Separate I/O bus",
       "Once: DMA to memory",
       "Once",
       "I/O bus supports all DMA enabled devices"
      ]
     ],
     "fig": [
      "ac-8-buses"
     ],
     "figAt": {
      "ac-8-buses": 5
     },
     "figH": {
      "ac-8-buses": "How many times is the bus used?"
     }
    }
   ],
   "cards": [
    [
     "Why not connect peripherals directly to the system bus?",
     "Wide variety of peripherals with various operating methods; different amounts of data; slower data transfer rate than memory or CPU; different data formats and word lengths."
    ],
    [
     "I/O module",
     "The interface to the CPU and memory via the system bus or central switch, and to one or more peripheral devices by tailored data links."
    ],
    [
     "Five major functions of an I/O module",
     "Control and timing, processor communication, device communication, data buffering, error detection."
    ],
    [
     "Processor communication: three parts",
     "Command decoding, data (over the data bus), status reporting (BUSY and READY)."
    ],
    [
     "Data buffering",
     "Data arrive from memory in a rapid burst, are held in the I/O module, and are sent to the device at its data rate. The other way, buffering avoids tying up the memory in a slow transfer."
    ],
    [
     "Three categories of external devices",
     "Human readable (screen, printer, keyboard), machine readable (monitoring and control), communication (modem, NIC)."
    ],
    [
     "Transducer",
     "Converts data from computer-suitable electrical signals to the form of energy used by the external device."
    ],
    [
     "Control signals vs status signals",
     "Control signals determine the function the device will perform. Status signals indicate the state of the device (ready/not-ready)."
    ],
    [
     "Control logic and buffer of an external device",
     "Control logic interprets commands from the I/O module to operate the device. The buffer temporarily holds data being transferred between the module and the device."
    ],
    [
     "Three techniques for performing I/O",
     "Programmed I/O, interrupt-driven I/O, direct memory access (DMA)."
    ],
    [
     "Programmed I/O",
     "The CPU has direct control: sensing status, read/write commands, transferring data. It waits for the module, which wastes CPU time. The module does not interrupt."
    ],
    [
     "Four I/O commands (older slides)",
     "Control (tell the module what to do), test (check status), read (peripheral to buffer to data bus), write (data bus to peripheral)."
    ],
    [
     "Interrupt-driven I/O",
     "The CPU issues the command and does other work; the I/O module interrupts when ready; the CPU then moves the data."
    ],
    [
     "When does the CPU check for an interrupt, and what does it do first?",
     "At the end of each instruction cycle. If interrupted it first saves the context (registers), then processes the interrupt."
    ],
    [
     "Multiple interrupts",
     "Each interrupt line has a priority. Higher priority lines can interrupt lower priority lines."
    ],
    [
     "Two drawbacks that DMA solves",
     "The I/O transfer rate is limited, and the CPU is tied up in managing an I/O transfer."
    ],
    [
     "What the CPU tells the DMA controller",
     "Read/Write, device address, starting address of the memory block, amount of data to be transferred."
    ],
    [
     "DMA configurations: uses of the bus per transfer",
     "Single bus, detached DMA: twice. Single bus, integrated DMA: once. Separate I/O bus: once. The CPU is suspended the same number of times."
    ]
   ],
   "qa": [
    [
     "Why not connect peripherals directly to system bus?",
     "1. There is a wide variety of peripherals with various operating methods.\n2. They deliver different amounts of data.\n3. The data transfer rate of peripherals is slower than memory or CPU.\n4. They use different data formats and word lengths than the computer.\nTherefore I/O modules are needed: an I/O module is the interface to the CPU and memory via the system bus or central switch, and to one or more peripheral devices by tailored data links.",
     "Lecture review question 1"
    ],
    [
     "What are the major functions of an I/O module?",
     "1. Control and timing: the CPU checks the device status, the module returns it, if ready the CPU requests the transfer, the module gets the data from the device and transfers it to the CPU.\n2. Processor communication: command decoding, data over the data bus, status reporting (BUSY and READY).\n3. Device communication: commands, status information, and data.\n4. Data buffering: holds data between the fast memory and the slow device.\n5. Error detection: reports errors to the processor, e.g. paper jam, bad disk track.",
     "Lecture review question 2"
    ],
    [
     "What are the basic structure of an external device",
     "Signals with the I/O module: data (bits sent to or received from the module), control signals (determine the function that the device will perform), status signals (indicate the state of the device, e.g. ready/not-ready).\nInside the device: control logic (interprets commands from the module to operate the device), transducer (converts data between electrical signals and the form of energy used by the device), buffer (temporarily holds data being transferred).\nDrawing: control signals enter the control logic, status signals leave it, data bits pass through the buffer, and the transducer exchanges data with the environment.",
     "Lecture review questions 3 and 6"
    ],
    [
     "Describe three broad categories of external, or peripheral devices.",
     "1. Human readable: communicating with the computer user (screen, printer, keyboard).\n2. Machine readable: communicating with equipment (monitoring and control).\n3. Communication: communicating with remote devices (modem and Network Interface Card).",
     "Lecture review question 4"
    ],
    [
     "List and Describe the three techniques for performing I/O.",
     "1. Programmed I/O: the CPU has direct control over I/O (sensing status, read/write commands, transferring data). It checks the status bits and waits until the module is ready, which wastes CPU time.\n2. Interrupt-driven I/O: the CPU issues the read command and does other work. The module interrupts when ready, and the CPU saves its context, fetches the data and stores it. No waiting, but the CPU still moves every word.\n3. DMA: an additional hardware module on the bus. The CPU gives it read/write, device address, starting memory address and amount of data, then carries on. The DMA controller transfers the whole block and sends one interrupt when finished.",
     "Lecture review question 5"
    ],
    [
     "Describe in details the Direct Memory Access (DMA) function, operation, and the using of bus.",
     "Function: DMA is an additional module (hardware) on the bus; the DMA controller takes over from the CPU for I/O. It solves the limited transfer rate and the CPU being tied up.\nOperation: the CPU tells the controller read/write, device address, starting address of the memory block and amount of data. The CPU carries on with other work, the controller deals with the transfer, then sends an interrupt when finished.\nUsing the bus:\n(1) Single bus, detached DMA: each transfer uses the bus twice (I/O to DMA, then DMA to memory); CPU suspended twice.\n(2) Single bus, integrated DMA: the controller may support more than one device; bus used once (DMA to memory); CPU suspended once.\n(3) Separate I/O bus: supports all DMA enabled devices; bus used once (DMA to memory); CPU suspended once.",
     "Lecture review question 7"
    ],
    [
     "Older slides: list the four types of I/O commands that an I/O module may receive, and explain read and write.",
     "Control: tells the module what to do, e.g. spin up disk. Test: checks status, e.g. power? error?\nRead: the I/O module obtains an item of data from the peripheral and places it in an internal buffer; the processor can then obtain it by requesting that the module place it on the data bus.\nWrite: the I/O module takes an item of data from the data bus and then transmits it to the peripheral."
    ],
    [
     "A block of 50 words is read from a device into memory. Compare the number of read commands and interrupts in the three techniques, and the bus uses of DMA in its three configurations.",
     "Programmed I/O: 50 read commands, 0 interrupts (the CPU checks the status itself).\nInterrupt-driven I/O: 50 read commands, 50 interrupts, one for each word.\nDMA: 1 read-block command, 1 interrupt when finished.\nBus uses with DMA, one word at a time: detached 50 × 2 = 100; integrated 50 × 1 = 50; separate I/O bus 50 × 1 = 50 on the system bus."
    ]
   ],
   "quiz": [
    {
     "q": "Why not connect peripherals directly to system bus?",
     "o": [
      [
       "Peripherals are faster than the CPU and would overload it",
       "It is the opposite: the data transfer rate of peripherals is slower than memory or CPU."
      ],
      [
       "The system bus has no data lines for peripherals",
       "The system bus has address, data and control lines, and the I/O module uses all three."
      ],
      [
       "They differ in operating method, data amount, speed, format and word length",
       "Correct. These differences are the list of the slide, and the I/O module hides them from the CPU."
      ],
      [
       "Peripherals can only be connected to the cache",
       "No slide connects a peripheral to the cache; they are connected through I/O modules."
      ]
     ],
     "a": 2,
     "src": "Lecture review questions"
    },
    {
     "q": "What are the major functions of an I/O module?",
     "o": [
      [
       "Control and timing, processor communication, device communication, data buffering, error detection",
       "Correct. These are the five functions in the order of the slide."
      ],
      [
       "Fetch, decode, execute, store, interrupt",
       "These are steps of the instruction cycle, which is the work of the CPU."
      ],
      [
       "Seek, rotation, transfer, buffering, error correction",
       "Seek, rotation and transfer are the parts of a disk access time, not functions of the module."
      ],
      [
       "Addition, comparison, shifting, data buffering, status reporting",
       "Arithmetic and shifting belong to the ALU; only buffering and status reporting fit an I/O module."
      ]
     ],
     "a": 0,
     "src": "Lecture review questions"
    },
    {
     "q": "Describe three broad categories of external, or peripheral devices. A modem belongs to:",
     "o": [
      [
       "Human readable",
       "Human readable devices communicate with the user: screen, printer, keyboard."
      ],
      [
       "Communication",
       "Correct. A modem and a NIC communicate with remote devices."
      ],
      [
       "Machine readable",
       "Machine readable devices communicate with equipment, for monitoring and control."
      ]
     ],
     "a": 1,
     "src": "Lecture review questions"
    },
    {
     "q": "Which part of an external device converts electrical signals to the form of energy the device uses?",
     "o": [
      [
       "Buffer",
       "The buffer only holds data for a short time during the transfer; it does not change its form."
      ],
      [
       "Control logic",
       "The control logic interprets the commands of the I/O module to operate the device."
      ],
      [
       "Status signals",
       "Status signals only report the state of the device, such as ready or not-ready."
      ],
      [
       "Transducer",
       "Correct. The transducer (converter) does this conversion, for example when a key press becomes an electrical signal ‡."
      ]
     ],
     "a": 3
    },
    {
     "q": "A printer reports \"paper jam\" to the processor through its I/O module. Which function of the module is this?",
     "o": [
      [
       "Error detection",
       "Correct. Reporting errors such as a paper jam or a bad disk track to the processor is error detection."
      ],
      [
       "Data buffering",
       "Buffering holds data to match a fast memory with a slow device; no data is held here."
      ],
      [
       "Command decoding",
       "Command decoding is about commands coming from the processor, the other direction."
      ],
      [
       "Control of the memory",
       "The I/O module does not control the main memory; it only exchanges data with it over the bus."
      ]
     ],
     "a": 0
    },
    {
     "q": "Put the steps of a transfer from a device to the CPU in order: (1) module gets data from device, (2) CPU checks status, (3) CPU requests transfer, (4) module returns status, (5) module transfers data to CPU.",
     "o": [
      [
       "2, 3, 4, 1, 5",
       "The CPU cannot request the transfer before it knows the status, so 4 must come before 3."
      ],
      [
       "3, 2, 4, 5, 1",
       "The first step is checking the status, and the module cannot send data it has not got yet."
      ],
      [
       "2, 4, 3, 1, 5",
       "Correct. Check status, status returned, request if ready, get the data, transfer it to the CPU."
      ],
      [
       "1, 2, 4, 3, 5",
       "The module gets the data only after the CPU has requested the transfer."
      ]
     ],
     "a": 2
    },
    {
     "q": "In the I/O module diagram, the address lines and control lines of the system bus go to the:",
     "o": [
      [
       "Data registers",
       "The data registers are connected to the data lines, not to the address and control lines."
      ],
      [
       "I/O logic",
       "Correct. The I/O logic receives the address and control lines and manages the registers and device interfaces."
      ],
      [
       "Transducer",
       "The transducer is inside the external device, not inside the I/O module."
      ],
      [
       "External device interface logic",
       "This block faces the device with data, status and control connections; it is not on the bus side."
      ]
     ],
     "a": 1
    },
    {
     "q": "In programmed I/O, what happens when the status check says \"Not ready\"?",
     "o": [
      [
       "The CPU does other work until an interrupt arrives",
       "That is interrupt-driven I/O. In programmed I/O the module does not interrupt the CPU."
      ],
      [
       "The CPU issues the read command again",
       "The loop back to the read command happens after \"Done? No\", for the next word."
      ],
      [
       "The error condition is reported",
       "Error is a separate exit of the check status box; not ready is a normal case."
      ],
      [
       "The CPU reads the status again",
       "Correct. The flowchart returns to \"Read status of I/O module\", and this loop wastes CPU time."
      ]
     ],
     "a": 3
    },
    {
     "q": "In programmed I/O, the I/O module interrupts the CPU when the data is ready. True or False?",
     "o": [
      [
       "True",
       "The slide says the module does not inform the CPU directly and does not interrupt it. The CPU must check the status bits."
      ],
      [
       "False",
       "Correct. The module only sets its status bits, and the CPU checks them periodically."
      ]
     ],
     "a": 1
    },
    {
     "q": "In interrupt-driven I/O, when does the CPU check for an interrupt?",
     "o": [
      [
       "At the end of each instruction cycle",
       "Correct. The current instruction is finished first, then the CPU looks for an interrupt."
      ],
      [
       "In the middle of the execute step",
       "The CPU does not stop an instruction half way; it checks after the cycle has ended."
      ],
      [
       "Only after the whole program ends",
       "Then the device would wait for the whole program; the check is made in every instruction cycle."
      ],
      [
       "Only after the whole block is transferred",
       "The interrupt comes for each word, so waiting for the whole block makes no sense here."
      ]
     ],
     "a": 0
    },
    {
     "q": "A block of 20 words is input with interrupt-driven I/O. By the flowchart, how many read commands does the CPU issue and how many interrupts does it get?",
     "o": [
      [
       "1 command and 1 interrupt",
       "This is DMA, where one command covers the whole block."
      ],
      [
       "20 commands and 0 interrupts",
       "This is programmed I/O, where the CPU checks the status itself."
      ],
      [
       "20 commands and 20 interrupts",
       "Correct. The flowchart goes back to the read command for every word, and each word brings one interrupt."
      ],
      [
       "1 command and 20 interrupts",
       "The loop after \"Done? No\" returns to the read command, so the command is repeated too."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which item does the CPU NOT give to the DMA controller?",
     "o": [
      [
       "The starting address of the memory block",
       "It is given: the controller must know where to put or take the data in memory."
      ],
      [
       "The contents of the CPU registers",
       "Correct. Saving the registers (context) belongs to interrupt handling, not to setting up DMA."
      ],
      [
       "The amount of data to be transferred",
       "It is given: the controller must know when the transfer is finished."
      ],
      [
       "The device address",
       "It is given, together with whether the operation is a read or a write."
      ]
     ],
     "a": 1
    },
    {
     "q": "With a detached DMA controller on a single bus, 250 words are transferred one word at a time. How many times is the bus used?",
     "o": [
      [
       "250",
       "This is right for an integrated DMA controller or a separate I/O bus, which use the bus once per word."
      ],
      [
       "1",
       "One is the number of interrupts at the end, not the number of bus uses."
      ],
      [
       "125",
       "This divides by two. The detached controller doubles the use of the bus."
      ],
      [
       "500",
       "Correct. Each word uses the bus twice, I/O to DMA then DMA to memory: 250 × 2 = 500."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which technique needs an additional hardware module on the bus that takes over from the CPU for I/O?",
     "o": [
      [
       "Direct memory access",
       "Correct. The DMA controller is this module; it transfers the block and interrupts when finished."
      ],
      [
       "Programmed I/O",
       "Here the CPU itself has direct control over I/O and moves the data; nothing takes over from it."
      ],
      [
       "Interrupt-driven I/O",
       "The CPU still fetches and stores every word; the interrupt only tells it when to do so."
      ],
      [
       "Memory-mapped cache",
       "This is not one of the three I/O techniques of the lecture."
      ]
     ],
     "a": 0
    }
   ]
  },
  {
   "n": 9,
   "title": "Computer Arithmetic",
   "notes": [
    {
     "h": "The Arithmetic and Logic Unit (ALU)",
     "pts": [
      "The ALU <b>does the calculations</b>. <b>Everything else in the computer is there to service this unit</b>.",
      "It <b>handles integers</b> (whole numbers).",
      "It <b>may handle floating point (real) numbers</b>, the numbers with fractions.",
      "<b>Inputs</b> in the figure: the <b>control unit</b> (tells it which operation to do) and the <b>registers</b> (give it the numbers).",
      "<b>Outputs</b> in the figure: the <b>registers</b> (receive the result) and the <b>flags</b> (bits that describe the result, for example overflow). ‡"
     ],
     "code": "Control Unit --->+-------+---> Flags\n                 |  ALU  |\nRegisters ------>+-------+---> Registers"
    },
    {
     "h": "Integer representation",
     "pts": [
      "We <b>only have 0 and 1</b> to represent everything.",
      "<b>Positive numbers are stored in binary</b>, for example 41 = 00101001. Check: 32 + 8 + 1 = 41.",
      "There is <b>no minus sign</b> in the hardware, so a negative number needs a special representation.",
      "There is <b>no period</b> (no binary point), so a fraction also needs an agreement about where the point is."
     ]
    },
    {
     "h": "Sign-magnitude representation",
     "pts": [
      "The <b>left most bit is the sign bit</b>: <b>0 means positive, 1 means negative</b>. The other bits hold the magnitude (the size of the number).",
      "<b>Slide example:</b> +18 = 00010010 and -18 = 10010010. Only the left most bit is different.",
      "<b>Problem 1:</b> we need to <b>consider both sign and magnitude in arithmetic</b>. The hardware must compare the signs and the sizes before it adds.",
      "<b>Problem 2:</b> there are <b>two representations of zero</b>, +0 and -0.",
      "Why problem 1 matters: if we simply add the two codes, 00010010 + 10010010 = 10100100, which reads as -36, but 18 + (-18) must be 0."
     ],
     "table": [
      [
       "Decimal",
       "Sign bit",
       "Magnitude",
       "8-bit code"
      ],
      [
       "+18",
       "0",
       "0010010",
       "00010010"
      ],
      [
       "-18",
       "1",
       "0010010",
       "10010010"
      ],
      [
       "+0",
       "0",
       "0000000",
       "00000000"
      ],
      [
       "-0",
       "1",
       "0000000",
       "10000000"
      ]
     ],
     "fig": [
      "ac-9-signmag"
     ],
     "figAt": {
      "ac-9-signmag": 3
     },
     "figH": {
      "ac-9-signmag": "Flip the sign bit: +18, -18 and the two zeros"
     }
    },
    {
     "h": "Addition and subtraction",
     "pts": [
      "<b>Addition</b> is <b>normal binary addition</b>, and we <b>monitor the sign bit for overflow</b>.",
      "<b>Subtraction:</b> take the <b>twos complement of the subtrahend and add it to the minuend</b>, i.e. <b>a - b = a + (-b)</b>.",
      "In a - b, <b>a is the minuend</b> and <b>b is the subtrahend</b>.",
      "<b>So we only need addition and complement circuits</b>: no separate subtractor.",
      "<b>How to make the twos complement:</b> invert every bit, then add 1. Example: 2 = 0010, inverted 1101, plus 1 gives 1110 = -2. ‡",
      "<b>Overflow rule:</b> if two numbers of the same sign give a result with the opposite sign, the result does not fit: overflow. In 4 bits the range is -8 to +7. ‡",
      "A carry out of the left most bit is dropped and is <b>not</b> by itself an overflow: see 7 - 2 in the table above. ‡"
     ],
     "table": [
      [
       "Problem",
       "4-bit working",
       "Result"
      ],
      [
       "7 - 2",
       "0111 + 1110 = (1)0101",
       "+5, correct"
      ],
      [
       "2 - 7",
       "0010 + 1001 = 1011",
       "-5, correct"
      ],
      [
       "5 + 4",
       "0101 + 0100 = 1001",
       "reads -7: overflow"
      ],
      [
       "-5 - 4",
       "1011 + 1100 = (1)0111",
       "reads +7: overflow"
      ]
     ],
     "fig": [
      "ac-9-wheel"
     ],
     "figAt": {
      "ac-9-wheel": 6
     },
     "figH": {
      "ac-9-wheel": "The 4-bit circle: where overflow happens"
     }
    },
    {
     "h": "Hardware for addition and subtraction",
     "pts": [
      "<b>B Register</b> and <b>A Register</b> hold the two numbers.",
      "<b>Complementer:</b> makes the twos complement of B, so B becomes -B.",
      "<b>SW = switch (select addition or subtraction).</b> B reaches it by two paths: directly from the register, or through the complementer.",
      "<b>Adder:</b> adds A to what the switch passes. <b>For addition the switch passes B; for subtraction it passes the complement of B.</b>",
      "The <b>result goes back to the A Register</b> (the long arrow on the right of the figure).",
      "<b>OF = overflow bit:</b> the adder sets it when the result does not fit."
     ],
     "code": "  B Register          A Register <-+\n   |      |                |        |\n   |  Complementer         |        |\n   |      |                |        |\n   +-->  SW                |        |\n          |                |        |\n          v                v        |\nOF <-----[       Adder       ]------+",
     "fig": [
      "ac-9-addsub"
     ],
     "figAt": {
      "ac-9-addsub": 5
     },
     "figH": {
      "ac-9-addsub": "Send two numbers through the adder hardware"
     }
    },
    {
     "h": "Multiplication by hand: partial products",
     "pts": [
      "Multiplication is <b>complex</b> compared with addition. The steps (the slide lists the first two; its example then adds):",
      "(1) <b>Work out a partial product for each digit</b> of the multiplier.",
      "(2) <b>Take care with place value (column)</b>: each partial product starts one column further left.",
      "(3) <b>Add the partial products.</b>",
      "<b>If the multiplier bit is 1, copy the multiplicand</b> (at its place value), <b>otherwise write zero</b>.",
      "<b>Multiplicand</b> = the number being multiplied (11, on top). <b>Multiplier</b> = the number whose bits we read (13, under it).",
      "Check: 10001111 = 128 + 8 + 4 + 2 + 1 = 143 = 11 × 13.",
      "<b>Note: we need a double length result.</b> Two n-bit numbers can give 2n bits: 4 bits × 4 bits gives 8 bits."
     ],
     "code": "      1011   Multiplicand (11 dec)\n    x 1101   Multiplier   (13 dec)\n      ----\n      1011   bit 1: copy\n     0000    bit 0: zeros\n    1011     bit 1: copy\n   1011      bit 1: copy\n  --------\n  10001111   Product (143 dec)",
     "fig": [
      "ac-9-hand"
     ],
     "figAt": {
      "ac-9-hand": 7
     },
     "figH": {
      "ac-9-hand": "By hand: one partial product for each bit"
     }
    },
    {
     "h": "Unsigned binary multiplication: the block diagram",
     "pts": [
      "The hardware does the same work as the hand method, but it adds <b>one partial product at a time</b> and <b>shifts the running total right</b> instead of moving each partial product left.",
      "<b>M (M<sub>n-1</sub> .. M<sub>0</sub>)</b>: the <b>multiplicand</b>. It never changes.",
      "<b>Q (Q<sub>n-1</sub> .. Q<sub>0</sub>)</b>: the <b>multiplier</b> at the start; at the end it holds the low half of the product.",
      "<b>A (A<sub>n-1</sub> .. A<sub>0</sub>)</b>: starts at 0 and collects the sums; at the end it holds the high half of the product.",
      "<b>C</b>: a 1-bit register that keeps the <b>carry</b> out of the adder.",
      "<b>n-Bit Adder</b>: its two inputs are M (from above) and A (the thick arrow that returns from A). Its sum goes back to A and its carry goes to C.",
      "<b>Shift and Add Control Logic</b>: <b>reads Q<sub>0</sub></b> and sends two orders: <b>Add</b> (to the adder) and <b>Shift Right</b> (to C, A and Q).",
      "When you draw it, do not forget: the arrow <b>Q<sub>0</sub> to the control logic</b>, the arrow <b>C to A to Q</b>, and the loop from A back to the adder."
     ],
     "code": " M: Mn-1 ... M0  (Multiplicand)\n        |\n        v\n+-> [n-Bit Adder] <-Add- [Shift & Add]\n|     |     |            [ Control   ]\n|   carry  sum            ^     |\n|     v     v             |     |\n|    [C]->[An-1..A0]->[Qn-1..Q0] |\n|              |      (Multiplier)|\n+--------------+                  |\n     Shift Right to C, A, Q <-----+",
     "fig": [
      "ac-9-block"
     ],
     "figAt": {
      "ac-9-block": 7
     },
     "figH": {
      "ac-9-block": "Draw the block diagram, arrow by arrow"
     }
    },
    {
     "h": "Unsigned binary multiplication: the flowchart",
     "pts": [
      "<b>Start values:</b> C, A &#8592; 0; M &#8592; Multiplicand; Q &#8592; Multiplier; Count &#8592; n (the number of bits).",
      "<b>First diamond: Q<sub>0</sub> = 1?</b> <b>Yes:</b> C, A &#8592; A + M. <b>No:</b> go straight to the shift.",
      "<b>Always:</b> Shift right C, A, Q, then Count &#8592; Count - 1.",
      "<b>Second diamond: Count = 0?</b> <b>No:</b> go back to the first diamond. <b>Yes:</b> END, the <b>product is in A, Q</b>.",
      "The assignment arrows are missing in the slide picture (it prints \"C, A &nbsp; 0\"). Draw them: C, A &#8592; 0. ‡"
     ],
     "code": "            START\n              |\n  C, A <- 0\n  M <- Multiplicand\n  Q <- Multiplier\n  Count <- n\n              |\n   +--------->|\n   |          v\n   |   No  Q0 = 1 ?  Yes\n   |   |              |\n   |   |        C, A <- A + M\n   |   |              |\n   |   +->  Shift right C, A, Q\n   |        Count <- Count - 1\n   |          |\n   +-- No  Count = 0 ?\n              |\n             Yes\n              |\n             END  (Product in A, Q)",
     "fig": [
      "ac-9-flow"
     ],
     "figAt": {
      "ac-9-flow": 4
     },
     "figH": {
      "ac-9-flow": "The flowchart, running on real numbers"
     }
    },
    {
     "h": "Execution of the example: 11 × 13",
     "pts": [
      "M = 11 = 1011, Q = 13 = 1101, n = 4, so there are <b>4 cycles</b>. This is the slide table (slide 10) and the answer to the review question on slide 13.",
      "<b>Cycle 1:</b> Q<sub>0</sub> = 1, so add: 0000 + 1011 = 1011. Shift right: A = 0101, and the 1 that left A enters Q from the left: Q = 1110.",
      "<b>Cycle 2:</b> Q<sub>0</sub> = 0, so <b>shift only</b>: A = 0010, Q = 1111.",
      "<b>Cycle 3:</b> Q<sub>0</sub> = 1, add: 0010 + 1011 = 1101. Shift: A = 0110, Q = 1111.",
      "<b>Cycle 4:</b> Q<sub>0</sub> = 1, add: 0110 + 1011 = 1 0001, so <b>C = 1</b> and A = 0001. In the shift the 1 of C <b>enters A from the left</b>: A = 1000, Q = 1111, C = 0.",
      "<b>Product = A, Q = 1000 1111 = 143.</b> Count is now 0."
     ],
     "table": [
      [
       "C",
       "A",
       "Q",
       "M",
       "Step",
       "Cycle"
      ],
      [
       "0",
       "0000",
       "1101",
       "1011",
       "Initial values",
       "start"
      ],
      [
       "0",
       "1011",
       "1101",
       "1011",
       "Add",
       "First cycle"
      ],
      [
       "0",
       "0101",
       "1110",
       "1011",
       "Shift",
       "First cycle"
      ],
      [
       "0",
       "0010",
       "1111",
       "1011",
       "Shift",
       "Second cycle"
      ],
      [
       "0",
       "1101",
       "1111",
       "1011",
       "Add",
       "Third cycle"
      ],
      [
       "0",
       "0110",
       "1111",
       "1011",
       "Shift",
       "Third cycle"
      ],
      [
       "1",
       "0001",
       "1111",
       "1011",
       "Add",
       "Fourth cycle"
      ],
      [
       "0",
       "1000",
       "1111",
       "1011",
       "Shift",
       "Fourth cycle"
      ]
     ],
     "fig": [
      "ac-9-mult"
     ],
     "figAt": {
      "ac-9-mult": 5
     },
     "figH": {
      "ac-9-mult": "The multiplier: choose your numbers and step through"
     }
    },
    {
     "h": "How to fill the table without mistakes",
     "pts": [
      "<b>Step 0:</b> write both numbers with the <b>same number of bits n</b> (add zeros on the left if needed). 4 bits are enough up to 15, 5 bits up to 31.",
      "<b>Always look at Q<sub>0</sub> of the last row</b> you wrote, not at the original multiplier.",
      "<b>Add row:</b> only C and A change. Q and M stay the same.",
      "<b>Shift row:</b> read C A Q as one long number and move it one place right: a 0 enters C, C enters A<sub>n-1</sub>, A<sub>0</sub> enters Q<sub>n-1</sub>, and the old Q<sub>0</sub> is lost.",
      "<b>Number of rows</b> = 1 (initial) + n shifts + one Add for each 1 in the multiplier. For 13 = 1101: 1 + 4 + 3 = 8 rows.",
      "<b>Final check:</b> turn A, Q into decimal and compare with the normal product."
     ]
    },
    {
     "h": "Full trace: 9 × 9",
     "pts": [
      "M = 1001, Q = 1001. Asked in two finals (Summer 2024/25 and second term 2023/24). Two 1s in the multiplier, so only <b>two adds</b>: cycles 1 and 4.",
      "Cycles 2 and 3 are shift only. Cycle 4 adds 0001 + 1001 = 1010, no carry.",
      "<b>Product = 0101 0001 = 64 + 16 + 1 = 81.</b>"
     ],
     "table": [
      [
       "C",
       "A",
       "Q",
       "M",
       "Step",
       "Cycle"
      ],
      [
       "0",
       "0000",
       "1001",
       "1001",
       "Initial values",
       "start"
      ],
      [
       "0",
       "1001",
       "1001",
       "1001",
       "Add",
       "First cycle"
      ],
      [
       "0",
       "0100",
       "1100",
       "1001",
       "Shift",
       "First cycle"
      ],
      [
       "0",
       "0010",
       "0110",
       "1001",
       "Shift",
       "Second cycle"
      ],
      [
       "0",
       "0001",
       "0011",
       "1001",
       "Shift",
       "Third cycle"
      ],
      [
       "0",
       "1010",
       "0011",
       "1001",
       "Add",
       "Fourth cycle"
      ],
      [
       "0",
       "0101",
       "0001",
       "1001",
       "Shift",
       "Fourth cycle"
      ]
     ]
    },
    {
     "h": "Full trace with the carry: 13 × 13",
     "pts": [
      "M = 1101, Q = 1101 (first term final 2024/25). Here <b>C becomes 1 twice</b>, in cycles 3 and 4.",
      "Cycle 3: 0011 + 1101 = 1 0000, so C = 1, A = 0000. After the shift A = 1000: the carry came back into A.",
      "Cycle 4: 1000 + 1101 = 1 0101, so C = 1, A = 0101. After the shift A = 1010, Q = 1001.",
      "<b>Product = 1010 1001 = 128 + 32 + 8 + 1 = 169.</b> A student who forgets C gets a wrong A here."
     ],
     "table": [
      [
       "C",
       "A",
       "Q",
       "M",
       "Step",
       "Cycle"
      ],
      [
       "0",
       "0000",
       "1101",
       "1101",
       "Initial values",
       "start"
      ],
      [
       "0",
       "1101",
       "1101",
       "1101",
       "Add",
       "First cycle"
      ],
      [
       "0",
       "0110",
       "1110",
       "1101",
       "Shift",
       "First cycle"
      ],
      [
       "0",
       "0011",
       "0111",
       "1101",
       "Shift",
       "Second cycle"
      ],
      [
       "1",
       "0000",
       "0111",
       "1101",
       "Add",
       "Third cycle"
      ],
      [
       "0",
       "1000",
       "0011",
       "1101",
       "Shift",
       "Third cycle"
      ],
      [
       "1",
       "0101",
       "0011",
       "1101",
       "Add",
       "Fourth cycle"
      ],
      [
       "0",
       "1010",
       "1001",
       "1101",
       "Shift",
       "Fourth cycle"
      ]
     ]
    },
    {
     "h": "Full trace: 9 × 11",
     "pts": [
      "M = 9 = 1001, Q = 11 = 1011 (first term final 2023/24, \"using hardware implementation\"). Adds in cycles 1, 2 and 4.",
      "<b>Product = 0110 0011 = 64 + 32 + 2 + 1 = 99.</b>",
      "\"Multiply 9 by 11\": put the first number in M and the second in Q, as slide 13 does with 11 by 13. Swapping them gives the same product but different rows."
     ],
     "table": [
      [
       "C",
       "A",
       "Q",
       "M",
       "Step",
       "Cycle"
      ],
      [
       "0",
       "0000",
       "1011",
       "1001",
       "Initial values",
       "start"
      ],
      [
       "0",
       "1001",
       "1011",
       "1001",
       "Add",
       "First cycle"
      ],
      [
       "0",
       "0100",
       "1101",
       "1001",
       "Shift",
       "First cycle"
      ],
      [
       "0",
       "1101",
       "1101",
       "1001",
       "Add",
       "Second cycle"
      ],
      [
       "0",
       "0110",
       "1110",
       "1001",
       "Shift",
       "Second cycle"
      ],
      [
       "0",
       "0011",
       "0111",
       "1001",
       "Shift",
       "Third cycle"
      ],
      [
       "0",
       "1100",
       "0111",
       "1001",
       "Add",
       "Fourth cycle"
      ],
      [
       "0",
       "0110",
       "0011",
       "1001",
       "Shift",
       "Fourth cycle"
      ]
     ]
    },
    {
     "h": "Five bits: 19 × 21",
     "pts": [
      "19 and 21 are bigger than 15, so <b>n = 5</b>: M = 10011, Q = 10101. Registers A, Q and M are 5 bits and there are <b>5 cycles</b>.",
      "<b>Product = 01100 01111 = 256 + 128 + 8 + 4 + 2 + 1 = 399.</b> It is 10 bits long (2n).",
      "<b>Small numbers need zeros on the left.</b> For 14 × 5 write Q = 0101, not 101, because n = 4 for both. The trace is in the Q&amp;A."
     ],
     "table": [
      [
       "C",
       "A",
       "Q",
       "M",
       "Step",
       "Cycle"
      ],
      [
       "0",
       "00000",
       "10101",
       "10011",
       "Initial values",
       "start"
      ],
      [
       "0",
       "10011",
       "10101",
       "10011",
       "Add",
       "First cycle"
      ],
      [
       "0",
       "01001",
       "11010",
       "10011",
       "Shift",
       "First cycle"
      ],
      [
       "0",
       "00100",
       "11101",
       "10011",
       "Shift",
       "Second cycle"
      ],
      [
       "0",
       "10111",
       "11101",
       "10011",
       "Add",
       "Third cycle"
      ],
      [
       "0",
       "01011",
       "11110",
       "10011",
       "Shift",
       "Third cycle"
      ],
      [
       "0",
       "00101",
       "11111",
       "10011",
       "Shift",
       "Fourth cycle"
      ],
      [
       "0",
       "11000",
       "11111",
       "10011",
       "Add",
       "Fifth cycle"
      ],
      [
       "0",
       "01100",
       "01111",
       "10011",
       "Shift",
       "Fifth cycle"
      ]
     ]
    },
    {
     "h": "Real numbers",
     "pts": [
      "Real numbers are <b>numbers with fractions</b>. They <b>could be done in pure binary</b>.",
      "Places left of the point are 1, 2, 4, 8 and so on. Places right of it are 2<sup>-1</sup> = 0.5, 2<sup>-2</sup> = 0.25, 2<sup>-3</sup> = 0.125.",
      "<b>Slide example:</b> 1001.1010 = 2<sup>3</sup> + 2<sup>0</sup> + 2<sup>-1</sup> + 2<sup>-3</sup> = 8 + 1 + 0.5 + 0.125 = <b>9.625</b>.",
      "Slide 12 prints 2<sup>4</sup> for the first term. That is a misprint: 2<sup>4</sup> = 16 would give 17.625. The first 1 of 1001 is worth 2<sup>3</sup> = 8, and the slide's result 9.625 is right. ‡",
      "<b>Where is the binary point?</b> The hardware stores no point, so there are two ideas:",
      "<b>Fixed point: very limited.</b> The point is always in the same place, so very large and very small numbers do not fit.",
      "<b>Moving point: how do you show where it is?</b> The number must also store the place of the point. The lecture stops at this question; floating point formats are not in the slides."
     ],
     "fig": [
      "ac-9-point"
     ],
     "figAt": {
      "ac-9-point": 6
     },
     "figH": {
      "ac-9-point": "Same bits, different point, different number"
     }
    }
   ],
   "cards": [
    [
     "What does the ALU do?",
     "It does the calculations. Everything else in the computer is there to service this unit. It handles integers and may handle floating point (real) numbers."
    ],
    [
     "ALU inputs and outputs",
     "Inputs: control unit and registers. Outputs: registers and flags."
    ],
    [
     "Sign-magnitude: how is the sign written?",
     "The left most bit is the sign bit: 0 means positive, 1 means negative. The other bits are the magnitude."
    ],
    [
     "+18 and -18 in 8-bit sign-magnitude",
     "+18 = 00010010, -18 = 10010010"
    ],
    [
     "Two problems of sign-magnitude",
     "1. Need to consider both sign and magnitude in arithmetic. 2. Two representations of zero (+0 and -0)."
    ],
    [
     "How does the hardware compute a - b?",
     "Take the twos complement of the subtrahend b and add it to the minuend a: a - b = a + (-b)."
    ],
    [
     "Which circuits do addition and subtraction need?",
     "Only addition and complement circuits."
    ],
    [
     "What is monitored for overflow?",
     "The sign bit."
    ],
    [
     "SW and OF in the add/subtract hardware",
     "SW = switch, selects addition or subtraction. OF = overflow bit."
    ],
    [
     "Rule for each partial product",
     "If the multiplier bit is 1, copy the multiplicand at its place value; otherwise write zero."
    ],
    [
     "How long is the product of two n-bit numbers?",
     "Double length: 2n bits. Two 4-bit numbers need 8 bits."
    ],
    [
     "Registers M, Q, A and C in multiplication",
     "M = multiplicand. Q = multiplier. A = running sum, starts at 0. C = carry bit, starts at 0."
    ],
    [
     "Start values in the multiplication flowchart",
     "C, A <- 0; M <- multiplicand; Q <- multiplier; Count <- n (number of bits)."
    ],
    [
     "What happens when Q0 = 1? When Q0 = 0?",
     "Q0 = 1: C, A <- A + M, then shift right C, A, Q. Q0 = 0: shift right only."
    ],
    [
     "Shift right C, A, Q: where does each bit go?",
     "0 enters C, C enters the left of A, the right bit of A enters the left of Q, and the old Q0 is lost."
    ],
    [
     "When does the multiplication end, and where is the product?",
     "When Count = 0. The product is in A, Q (A is the high half)."
    ],
    [
     "How many adds and shifts for an n-bit multiplication?",
     "n shifts always, and one add for each 1 in the multiplier."
    ],
    [
     "1001.1010 in decimal",
     "8 + 1 + 0.5 + 0.125 = 9.625"
    ],
    [
     "Fixed point against moving point",
     "Fixed: very limited. Moving: how do you show where it is?"
    ]
   ],
   "qa": [
    [
     "Draw the Block Diagram, Flowchart, and the Execution for Unsigned Binary Multiplication of 11 by 13.",
     "Block diagram: draw M (multiplicand, Mn-1 .. M0) above an n-Bit Adder. Under the adder draw C, then A (An-1 .. A0), then Q (multiplier, Qn-1 .. Q0) in one row. Arrows: M to adder; A back to adder; adder to A (sum) and to C (carry); Q0 up to the \"Shift and Add Control Logic\"; from the control logic \"Add\" to the adder and \"Shift Right\" to C, A and Q; and C to A to Q for the shift.\n\nFlowchart: START; C, A <- 0, M <- multiplicand, Q <- multiplier, Count <- n; is Q0 = 1? Yes: C, A <- A + M; then (Yes and No) shift right C, A, Q and Count <- Count - 1; is Count = 0? No: back to the Q0 question; Yes: END, product in A, Q.\n\nExecution: M = 1011, Q = 1101, n = 4.\nC=0  A=0000  Q=1101  M=1011  Initial values\nC=0  A=1011  Q=1101  M=1011  Add (cycle 1)\nC=0  A=0101  Q=1110  M=1011  Shift (cycle 1)\nC=0  A=0010  Q=1111  M=1011  Shift (cycle 2)\nC=0  A=1101  Q=1111  M=1011  Add (cycle 3)\nC=0  A=0110  Q=1111  M=1011  Shift (cycle 3)\nC=1  A=0001  Q=1111  M=1011  Add (cycle 4)\nC=0  A=1000  Q=1111  M=1011  Shift (cycle 4)\n\nProduct in A, Q = 1000 1111 = 143 = 11 x 13.",
     "Lecture review question"
    ],
    [
     "Execute the unsigned binary multiplication of 14 by 5 using the registers C, A, Q and M.",
     "M = 14 = 1110, Q = 5 = 0101 (written with 4 bits), n = 4.\nC=0  A=0000  Q=0101  M=1110  Initial values\nC=0  A=1110  Q=0101  M=1110  Add (cycle 1)\nC=0  A=0111  Q=0010  M=1110  Shift (cycle 1)\nC=0  A=0011  Q=1001  M=1110  Shift (cycle 2)\nC=1  A=0001  Q=1001  M=1110  Add (cycle 3)\nC=0  A=1000  Q=1100  M=1110  Shift (cycle 3)\nC=0  A=0100  Q=0110  M=1110  Shift (cycle 4)\n\nProduct in A, Q = 0100 0110 = 64 + 4 + 2 = 70 = 14 x 5. The carry appears in cycle 3: 0011 + 1110 = 1 0001."
    ],
    [
     "Execute the unsigned binary multiplication of 7 by 12.",
     "M = 7 = 0111, Q = 12 = 1100, n = 4. The two right bits of Q are 0, so the first two cycles only shift and A stays 0.\nC=0  A=0000  Q=1100  M=0111  Initial values\nC=0  A=0000  Q=0110  M=0111  Shift (cycle 1)\nC=0  A=0000  Q=0011  M=0111  Shift (cycle 2)\nC=0  A=0111  Q=0011  M=0111  Add (cycle 3)\nC=0  A=0011  Q=1001  M=0111  Shift (cycle 3)\nC=0  A=1010  Q=1001  M=0111  Add (cycle 4)\nC=0  A=0101  Q=0100  M=0111  Shift (cycle 4)\n\nProduct in A, Q = 0101 0100 = 64 + 16 + 4 = 84 = 7 x 12."
    ],
    [
     "Draw and explain the hardware for addition and subtraction.",
     "The B register feeds a switch SW by two paths: directly, and through a complementer. The A register feeds the adder. SW selects addition or subtraction: for addition it passes B, for subtraction it passes the twos complement of B. The adder adds A to what SW passes, puts the result back in the A register, and sets OF, the overflow bit, if the result does not fit. So A - B is computed as A + (-B), and only addition and complement circuits are needed."
    ],
    [
     "Explain sign-magnitude representation with an example and state its problems.",
     "The left most bit is the sign bit: 0 means positive and 1 means negative. The rest of the bits are the magnitude. Example in 8 bits: +18 = 00010010 and -18 = 10010010. Problems: (1) we need to consider both sign and magnitude in arithmetic, (2) there are two representations of zero, +0 = 00000000 and -0 = 10000000."
    ],
    [
     "Compute 7 - 2 the way the ALU does it, in 4 bits.",
     "a = 7 = 0111 (minuend), b = 2 = 0010 (subtrahend). Twos complement of b: invert 0010 to 1101, add 1 to get 1110. Add: 0111 + 1110 = 1 0101. Drop the carry: 0101 = 5. There is no overflow, because the two added numbers have different signs."
    ],
    [
     "Multiply 1011 by 1101 by hand and explain why a double length result is needed.",
     "The multiplier 1101 is read from the right: 1, 0, 1, 1. The partial products are 1011, 0000 shifted one column, 1011 shifted two columns and 1011 shifted three columns. In decimal: 11 + 0 + 44 + 88 = 143 = 10001111. The two numbers have 4 bits but the product has 8 bits. In general the product of two n-bit numbers can need 2n bits."
    ],
    [
     "How can numbers with fractions be written in pure binary, and what is the problem?",
     "Give the places right of the point the values 2^-1, 2^-2, 2^-3 and so on. Example: 1001.1010 = 8 + 1 + 0.5 + 0.125 = 9.625. The problem is where the binary point is. If it is fixed, the range is very limited. If it moves, we need a way to show where it is."
    ]
   ],
   "quiz": [
    {
     "q": "What is the product of the slide example 1011 × 1101, as it stands in A and Q after the fourth cycle?",
     "o": [
      [
       "A = 0110, Q = 1111",
       "This is the row after the shift of the third cycle. One more add and one more shift are left."
      ],
      [
       "A = 0001, Q = 1111",
       "This is the row after the fourth add, while the carry is still in C. The last shift is missing."
      ],
      [
       "A = 1000, Q = 1111",
       "Correct. The last shift brings the carry into A, and 1000 1111 = 143 = 11 × 13."
      ],
      [
       "A = 1111, Q = 1000",
       "The two halves are swapped. A holds the high half of the product, so it comes first: 1000 1111."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "1001.1010 in pure binary equals",
     "o": [
      [
       "17.625",
       "This follows the misprint 2<sup>4</sup> on the slide. The left 1 of 1001 is in the 2<sup>3</sup> place, so it is worth 8."
      ],
      [
       "9.625",
       "Correct. 8 + 1 = 9 on the left of the point, and 0.5 + 0.125 = 0.625 on the right of it."
      ],
      [
       "9.10",
       "The part after the point was read as the decimal number 10. Its places are worth 0.5, 0.25, 0.125 and 0.0625."
      ],
      [
       "9.75",
       "0.75 would be .1100, a half and a quarter. Here the ones are in the half and the eighth places."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "How is -18 stored in 8-bit sign-magnitude?",
     "o": [
      [
       "00010010",
       "The sign bit here is 0, so this is +18, not a negative number."
      ],
      [
       "11101110",
       "This is the twos complement of 18: all the bits inverted plus 1. Sign-magnitude changes only the sign bit."
      ],
      [
       "11101101",
       "This is 18 with every bit inverted. In sign-magnitude the magnitude bits stay as they are."
      ],
      [
       "10010010",
       "Correct. The left most bit is 1 for negative and the other seven bits are 18 = 0010010."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "Which of these is a problem of sign-magnitude?",
     "o": [
      [
       "There are two representations of zero.",
       "Correct. +0 = 00000000 and -0 = 10000000 are different codes for one value."
      ],
      [
       "Negative numbers cannot be represented.",
       "They can: a sign bit of 1 marks a negative number, as in -18 = 10010010."
      ],
      [
       "The sign bit is at the right end.",
       "The sign bit is the left most bit, and its place is a rule, not a problem."
      ],
      [
       "It can only store even numbers.",
       "The magnitude is normal binary, so odd values such as 41 or 9 are stored too."
      ]
     ],
     "a": 0
    },
    {
     "q": "In a - b, the ALU",
     "o": [
      [
       "takes the twos complement of a and adds b to it",
       "That computes b - a. The number to complement is the subtrahend b, not the minuend."
      ],
      [
       "uses a separate subtraction circuit",
       "The slide says that we only need addition and complement circuits."
      ],
      [
       "takes the twos complement of b and adds it to a",
       "Correct. a - b = a + (-b), so the subtrahend is complemented and added to the minuend."
      ],
      [
       "adds a and b and then changes the sign bit",
       "That gives -(a + b) or a wrong value. The sign bit is monitored for overflow, not flipped."
      ]
     ],
     "a": 2
    },
    {
     "q": "In 4-bit twos complement, 6 + 3 = 0110 + 0011 = 1001. What happened?",
     "o": [
      [
       "The answer is correct, it is 9",
       "In 4-bit twos complement 1001 is read as -7, because the largest positive value is +7."
      ],
      [
       "Overflow: two positive numbers gave a negative sign bit",
       "Correct. 9 does not fit in the range -8 to +7, and the sign bit changed from 0 to 1."
      ],
      [
       "A carry was lost, so the answer is 25",
       "There is no carry out of the left bit here: 0110 + 0011 = 1001 fits in four bits."
      ],
      [
       "One number had to be complemented first",
       "Complementing is for subtraction. This is an addition, so the two numbers are added directly."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the hardware for addition and subtraction, what is SW?",
     "o": [
      [
       "The bit that shows the result did not fit",
       "That is OF, the overflow bit, which comes out of the adder."
      ],
      [
       "The register that receives the result",
       "The result returns to the A register, shown by the long arrow from the adder."
      ],
      [
       "The circuit that changes B to -B",
       "That is the complementer, which sits between the B register and SW."
      ],
      [
       "The switch that selects addition or subtraction",
       "Correct. It passes B itself for an addition, or the complement of B for a subtraction."
      ]
     ],
     "a": 3
    },
    {
     "q": "Start of a multiplication of 14 by 11 with M = 1110 and Q = 1011. What are C, A and Q after the first cycle?",
     "o": [
      [
       "C = 0, A = 0111, Q = 0101",
       "Correct. Q0 = 1, so A = 1110, and the shift right gives A = 0111 while the 0 of A enters Q."
      ],
      [
       "C = 0, A = 1110, Q = 1011",
       "This is only the add row. The cycle is not complete before the shift right."
      ],
      [
       "C = 0, A = 0000, Q = 0101",
       "This treats Q0 as 0 and skips the add. Q = 1011 ends with 1, so M must be added."
      ],
      [
       "C = 0, A = 0111, Q = 1101",
       "A 1 was put on the left of Q. The bit that leaves A = 1110 on the right is 0."
      ]
     ],
     "a": 0
    },
    {
     "q": "A row reads C = 1, A = 0011, Q = 1011 after an Add. What is the next row?",
     "o": [
      [
       "C = 0, A = 0001, Q = 1101",
       "The carry was lost. The 1 in C must enter the left side of A."
      ],
      [
       "C = 1, A = 1001, Q = 1101",
       "C keeps nothing after a shift: a 0 enters it when its 1 moves into A."
      ],
      [
       "C = 0, A = 1001, Q = 1101",
       "Correct. 1 0011 1011 moved one place to the right is 0 1001 1101."
      ],
      [
       "C = 0, A = 0111, Q = 0110",
       "This is a shift to the left. The control logic orders a shift right."
      ]
     ],
     "a": 2
    },
    {
     "q": "How many Add steps and how many Shift steps are needed for 6 × 10 with M = 0110, Q = 1010?",
     "o": [
      [
       "4 adds and 2 shifts",
       "The two counts are swapped: the shift is done in every cycle, the add only when Q0 = 1."
      ],
      [
       "2 adds and 4 shifts",
       "Correct. The multiplier 1010 has two 1s, and n = 4 means four shifts."
      ],
      [
       "2 adds and 2 shifts",
       "A shift is also done when Q0 = 0, so there are four shifts, one in each cycle."
      ],
      [
       "4 adds and 4 shifts",
       "An add happens only in the cycles where Q0 = 1, and 1010 has only two such bits."
      ]
     ],
     "a": 1
    },
    {
     "q": "The product of two 4-bit unsigned numbers is kept in",
     "o": [
      [
       "register M",
       "M holds the multiplicand, and it does not change during the whole multiplication."
      ],
      [
       "register A only",
       "A holds only the high half. The four low bits of the product are in Q."
      ],
      [
       "registers C and A",
       "C is only the carry and is 0 after the last shift. The low half would be missing."
      ],
      [
       "registers A and Q together",
       "Correct. The result is double length, 8 bits: A is the high half and Q is the low half."
      ]
     ],
     "a": 3
    },
    {
     "q": "Multiply 13 by 7 with M = 1101 and Q = 0111. What is in A, Q at the end?",
     "o": [
      [
       "0101 1011",
       "Correct. 64 + 16 + 8 + 2 + 1 = 91 = 13 × 7, after adds in cycles 1, 2 and 3."
      ],
      [
       "1011 0110",
       "This is 182, the row before the last shift. The fourth cycle still has to shift."
      ],
      [
       "0001 0100",
       "This is 20 = 13 + 7. The two numbers were added, not multiplied."
      ],
      [
       "0011 1011",
       "This is 59, the result of losing the carry of the second cycle in the shift."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the flowchart, what is done when Q0 = 0?",
     "o": [
      [
       "A &#8592; A + 0, and no shift",
       "The shift is never skipped. Both branches of the first diamond meet at the shift box."
      ],
      [
       "The algorithm ends",
       "The end depends on Count = 0, not on the value of Q0."
      ],
      [
       "Only shift right C, A, Q, and Count is decreased",
       "Correct. The No branch goes straight to the shift box, without an add."
      ],
      [
       "M is shifted left",
       "M never moves in this hardware. Only C, A and Q are shifted, to the right."
      ]
     ],
     "a": 2
    },
    {
     "q": "For a multiplication of 20 by 6, which values are right at the start?",
     "o": [
      [
       "n = 4, M = 0100, Q = 0110",
       "20 does not fit in 4 bits. Its left 1 was lost, so M became 4."
      ],
      [
       "n = 5, M = 10100, Q = 00110",
       "Correct. 20 needs 5 bits, so both numbers are written with 5 bits and Count starts at 5."
      ],
      [
       "n = 5, M = 10100, Q = 11000",
       "The zeros were added on the right of 110, which changes 6 into 24."
      ],
      [
       "n = 3, M = 10100, Q = 110",
       "M and Q need the same n, and n is fixed by the longer number, which has 5 bits."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which type of numbers does computer arithmetic primarily deal with?",
     "o": [
      [
       "Decimal numbers",
       "Decimal is what people write; it is converted to binary before the ALU calculates (L4, Conversion)."
      ],
      [
       "Binary numbers",
       "Correct. The computer only has 0 and 1 to represent everything, so the ALU works on binary numbers (L9, Integer representation)."
      ],
      [
       "Octal numbers",
       "Octal is only a shorter way for people to write binary; the ALU has no octal digits, only 0 and 1."
      ],
      [
       "Hexadecimal numbers.",
       "Hexadecimal is used in the lectures to write addresses and contents shortly; the hardware still holds binary."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25 Summer"
    }
   ]
  },
  {
   "n": 10,
   "title": "Labs: Instruction Formats, MIMD, Logic Circuits and Emu8086",
   "notes": [
    {
     "h": "Lab 1: computer structure and program structure",
     "pts": [
      "<b>CPU:</b> controls the operation of the computer and performs its data processing functions.",
      "<b>Main memory:</b> stores data. <b>I/O devices:</b> move data between the computer and its external environment.",
      "<b>System interconnection:</b> some mechanism that provides communication among CPU, main memory, and I/O devices.",
      "The figures: the computer is connected to <b>peripherals</b> and <b>communication lines</b>. Keyboard sends to the CPU, the CPU sends to the monitor, and the main memory exchanges data in both directions with the CPU, the hard disk and the floppy disk. The parts listed: CPU, memory (primary and secondary storage), input devices, output devices.",
      "<b>Program:</b> set of instructions that specify the sequence by which processing must occur.",
      "<b>Instruction:</b> binary code that specifies a sequence of micro-operations for the computer.",
      "<b>Micro-operation:</b> elementary operation done on data stored in registers."
     ],
     "code": "Program\n  Instruction 1\n  Instruction 2\n  ...\n  Instruction n\n     Micro-operation 1\n     Micro-operation 2\n     ...\n     Micro-operation n"
    },
    {
     "h": "Lab 1: instruction format and the three instruction types",
     "pts": [
      "An instruction has two parts. <b>Op-code</b>: a group of bits that specify the operation to be performed on operands, such as addition. <b>Operand address</b>: contains the location of the operand, i.e. a register or memory location.",
      "The basic computer has a <b>16-bit instruction register (IR)</b>, bits 15 to 0.",
      "<b>Memory-reference:</b> refers to a memory address as an operand. I (bit 15) is the <b>mode bit</b>: 0 = direct address, 1 = indirect address. Op-code is 0 to 6 (3 bits, other than 111). Address: 12 bits.",
      "<b>Register-reference:</b> performs operations on registers rather than memory addresses. Bits 14-12 are 111 (not a memory reference) and bit 15 is 0 (not I/O).",
      "<b>Input/output:</b> for communication between the computer and the outside environment. Bits 14-12 are 111 and bit 15 is 1.",
      "<b>How to classify a code:</b> look at bits 14-12 first. If they are not 111 it is a memory reference and bit 15 gives direct or indirect. If they are 111, bit 15 = 0 means register and 1 means I/O.",
      "<b>Example:</b> 1010 0000 0110 0100: bit 15 = 1, op-code 010, so it is a memory reference with an indirect address."
     ],
     "table": [
      [
       "Type",
       "Bit 15",
       "Bits 14-12",
       "Bits 11-0"
      ],
      [
       "Memory-reference",
       "I (0 direct, 1 indirect)",
       "000 to 110",
       "Memory address"
      ],
      [
       "Register-reference",
       "0",
       "111",
       "Register operation"
      ],
      [
       "Input/output",
       "1",
       "111",
       "Input/output operation"
      ]
     ],
     "fig": [
      "ac-10-classify"
     ],
     "figAt": {
      "ac-10-classify": 5
     },
     "figH": {
      "ac-10-classify": "Flip bits 15 to 12 and see the type change"
     }
    },
    {
     "h": "Lab 1: direct, indirect, and the instruction cycle",
     "pts": [
      "<b>Direct addressing mode:</b> the address field in the instruction contains the effective address of the operand.",
      "<b>Indirect addressing mode:</b> the address field contains the memory location or register where the effective address of the operand is present.",
      "The lab picture for \"indirect\" is drawn with a register that holds the pointer. In Lecture 4 that picture is called register indirect. ‡",
      "<b>Step 1, Fetch the instruction:</b> the next instruction is fetched from the memory address currently stored in the PC and stored in the IR.",
      "<b>Step 2, Decode the instruction:</b> the instruction inside the IR gets decoded.",
      "<b>Step 3, Execute the instruction:</b> the control unit passes the decoded information to the relevant function units, such as reading values from registers or passing them to the ALU for mathematical or logic functions.",
      "<b>Step 4, Store results in memory:</b> the result is stored in the main memory or sent to an output device.",
      "The figure draws the short version: START, fetch cycle (Fetch Next Instruction), execute cycle (Execute Instruction), back to fetch, or HALT."
     ],
     "fig": [
      "ac-10-cycle"
     ],
     "figAt": {
      "ac-10-cycle": 7
     },
     "figH": {
      "ac-10-cycle": "Two instructions go through the cycle"
     }
    },
    {
     "h": "Lab 2: SISD, SIMD, MISD, MIMD",
     "pts": [
      "Computer systems are classified into <b>four categories</b> by how many instruction streams and data streams they have.",
      "Read the name in pairs: first pair = instructions (SI single, MI multiple), second pair = data (SD single, MD multiple).",
      "SISD is the only uniprocessor; the other three are multiprocessor machines."
     ],
     "table": [
      [
       "Class",
       "Definition (lab wording)"
      ],
      [
       "SISD: single instruction single data",
       "A uniprocessor machine capable of executing a single instruction which operates on a single data stream"
      ],
      [
       "SIMD: single instruction multiple data",
       "A multiprocessor machine capable of executing the same instruction on all the CPUs (each has its own data stream)"
      ],
      [
       "MISD: multiple instruction single data",
       "A multiprocessor machine capable of executing different instructions on different PEs, but all of them operating on the same dataset"
      ],
      [
       "MIMD: multiple instruction multiple data",
       "A multiprocessor machine capable of executing multiple instructions on multiple data sets"
      ]
     ],
     "fig": [
      "ac-10-flynn"
     ],
     "figAt": {
      "ac-10-flynn": 1
     },
     "figH": {
      "ac-10-flynn": "How many instruction streams, how many data streams?"
     }
    },
    {
     "h": "Lab 2: shared memory and distributed memory MIMD",
     "pts": [
      "<b>Shared memory MIMD:</b> all PEs (processing elements) have access to one <b>global memory</b>, each over its memory bus.",
      "<b>Distributed memory MIMD:</b> all PEs have <b>their own local memory</b>. The communication between PEs takes place through the <b>interconnection network</b>.",
      "The two are both easy to build. The difference is in programming, reliability and scaling: this is assignment question 3 of the lab."
     ],
     "table": [
      [
       "Point",
       "Shared memory",
       "Distributed memory"
      ],
      [
       "Manufacturability",
       "Easy to build",
       "Easy to build"
      ],
      [
       "Programmability",
       "Easy to program",
       "Slightly difficult when compared to shared memory"
      ],
      [
       "Reliability",
       "Failure of a memory component or any processing element affects the whole system",
       "Failure of any component will not affect the entire system"
      ],
      [
       "Extensibility and scalability",
       "Adding more PEs to the existing system is very difficult",
       "Adding more PEs to the existing system is much easier"
      ]
     ],
     "fig": [
      "ac-10-mimd"
     ],
     "figAt": {
      "ac-10-mimd": 2
     },
     "figH": {
      "ac-10-mimd": "Break a part, add a PE: shared against distributed"
     }
    },
    {
     "h": "Lab 2: logic gates, drawing and extracting expressions",
     "pts": [
      "We write the complement (the overbar of the slides) as a prime: A' is NOT A. The gates are taught in full in Level 1 Logic Design.",
      "<b>Buffer</b> F = A, <b>inverter</b> F = A'. <b>AND</b> is 1 only if both inputs are 1. <b>OR</b> is 1 if at least one is 1. <b>XOR</b> is 1 if the inputs differ. <b>NAND, NOR, XNOR</b> are their inverses (a small circle at the output).",
      "<b>Extract:</b> start at the inputs, write the output of each gate, and end at the last gate. Slide example: two AND gates give AB' and A'B, and the OR gate gives <b>AB' + A'B</b> (this is A XOR B).",
      "<b>Draw:</b> do the brackets first. Slide example Q = (X + Y).Z': X and Y enter an OR gate, Z enters an inverter, and the two results enter an AND gate. (The bar over Z is a thin line on the slide that is easy to miss.)",
      "<b>Assignment 1:</b> Q = B(A + C): A and C enter an OR gate; its output and B enter an AND gate.",
      "<b>Assignment 2:</b> the circuit has two XOR gates, two AND gates and one OR gate. S = (A &oplus; B) &oplus; Ci and Co = Ci(A &oplus; B) + AB. It is a <b>full adder</b>."
     ],
     "table": [
      [
       "A",
       "B",
       "AND",
       "OR",
       "XOR",
       "NAND",
       "NOR",
       "XNOR"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "0",
       "1",
       "0",
       "1",
       "1",
       "1",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "1",
       "1",
       "0",
       "0"
      ],
      [
       "1",
       "1",
       "1",
       "1",
       "0",
       "0",
       "0",
       "1"
      ]
     ]
    },
    {
     "h": "Lab 3: representing decimal values in signed magnitude",
     "pts": [
      "<b>First, check the range</b> (m = number of bits, given): the value must be between -(2<sup>m-1</sup> - 1) and +(2<sup>m-1</sup> - 1).",
      "<b>Then convert the magnitude to binary</b> by dividing by 2; the remainders are read from the last to the first. Fill with zeros up to m - 1 bits.",
      "<b>Last, put the sign</b> in the left most bit: 0 for positive, 1 for negative.",
      "<b>m = 8:</b> the range is -127 to +127. <b>+66 = 01000010</b>.",
      "<b>-201 is out of range, it can't be represented.</b>",
      "<b>-122 = 11111010</b>: 122 = 1111010, and the sign bit is 1.",
      "<b>Assignment, m = 6:</b> the range is -31 to +31. -116, -360 and -50 are out of range; <b>+20 = 010100</b>."
     ],
     "table": [
      [
       "122 / 2",
       "Quotient",
       "Remainder"
      ],
      [
       "122",
       "61",
       "0"
      ],
      [
       "61",
       "30",
       "1"
      ],
      [
       "30",
       "15",
       "0"
      ],
      [
       "15",
       "7",
       "1"
      ],
      [
       "7",
       "3",
       "1"
      ],
      [
       "3",
       "1",
       "1"
      ],
      [
       "1",
       "0",
       "1"
      ]
     ],
     "fig": [
      "ac-10-signed"
     ],
     "figAt": {
      "ac-10-signed": 5
     },
     "figH": {
      "ac-10-signed": "Range, then division by 2, then the sign bit"
     }
    },
    {
     "h": "Lab 3: simplification rules and examples",
     "pts": [
      "Rule 5 of the slide: X.Y + X.Y = X.Y (a repeated term is written once).",
      "<b>Example 1:</b> XYZ + XY'Z + YZ = YZ(X + 1) + XY'Z = YZ + XY'Z = <b>Z(Y + XY')</b>. The slide stops here. It can go one step further: Y + XY' = Y + X, so the shortest form is <b>Z(X + Y)</b>. ‡",
      "<b>Example 2:</b> A(A + B) = AA + AB = A + AB = A(1 + B) = <b>A</b>.",
      "<b>Example 3:</b> BD + B(D + E) + D'(D + F) = BD + BD + BE + D'D + D'F = BD + BE + D'F = <b>B(D + E) + D'F</b>. Here BD + BD = BD and D'D = 0.",
      "<b>Assignment 2, as printed:</b> ABC + (A + B + C) + ABCD = <b>A + B + C</b>, because ABC and ABCD are already covered by A.",
      "<b>Assignment 3, as printed:</b> A(A + AB) = A + AB = <b>A</b>.",
      "<b>Assignment 1:</b> the slide prints ABC(AB + C(BC + AC)) and has loose bars whose place moved, so we cannot be sure which letters are complemented. As printed without bars it is ABC(AB + BC + AC) = <b>ABC</b>. Check the bars in your lab's own file. ‡"
     ],
     "table": [
      [
       "Relation of AND",
       "Relation of OR"
      ],
      [
       "X.X = X",
       "X + X = X"
      ],
      [
       "X.0 = 0",
       "X + 0 = X"
      ],
      [
       "X.1 = X",
       "X + 1 = 1"
      ],
      [
       "X.X' = 0",
       "X + X' = 1"
      ]
     ]
    },
    {
     "h": "Lab 4: the emulator and the 8086 registers",
     "pts": [
      "<b>Emulator:</b> a simulation of the processor, which means that the actual system hardware is never touched directly by the user. We work on the model of the <b>Intel 8086</b> processor (Emu8086).",
      "<b>Register:</b> a high speed memory with a specific length. Its main purpose is to keep a number (variable). Registers are inside the CPU, so they are <b>much faster than memory</b>, which needs the system bus.",
      "<b>Three types:</b> general purpose, special purpose and segment registers.",
      "AX, BX, CX and DX are 16 bits, each made of two separate 8-bit registers (H high, L low). If AX = 0011000000111001b then AH = 00110000b and AL = 00111001b. <b>Changing an 8-bit half also changes the 16-bit register.</b>",
      "The lab says that if we need more bits we can use the extension EAX, EBX, ECX, EDX. These 32-bit registers belong to later processors (80386 and up), not to the 8086. ‡",
      "<b>Segmentation:</b> the main memory is logically divided into different segments, and each segment has its own base address. It is used to enhance the speed of execution, so that the processor can fetch and execute data from memory easily and fast.",
      "Level 2 Micro and Assembly has the full story of these registers."
     ],
     "table": [
      [
       "Register",
       "Type",
       "Use"
      ],
      [
       "AX, accumulator",
       "General",
       "Mathematical and logical instructions; often holds the result"
      ],
      [
       "BX, base index",
       "General",
       "Holds the base (offset), the address of a memory location"
      ],
      [
       "CX, counter",
       "General",
       "The count for instructions such as rotate and loop"
      ],
      [
       "DX, data",
       "General",
       "Extension to AX for multiplication and division"
      ],
      [
       "DI, destination index",
       "General",
       "Addresses destination data for string instructions"
      ],
      [
       "SI, source index",
       "General",
       "Addresses source data for string instructions"
      ],
      [
       "SP, stack pointer",
       "General",
       "The address within the stack segment"
      ],
      [
       "BP, base pointer",
       "General",
       "Addresses an array of data in the stack"
      ],
      [
       "IP, instruction pointer",
       "Special",
       "With CS (CS:IP) points to the next instruction byte to fetch"
      ],
      [
       "Flags",
       "Special",
       "Its bits show the status of the microprocessor and control its operation"
      ],
      [
       "CS, code segment",
       "Segment",
       "Where the executable program is stored"
      ],
      [
       "DS, data segment",
       "Segment",
       "Where the data is stored"
      ],
      [
       "ES, extra segment",
       "Segment",
       "Another data segment"
      ],
      [
       "SS, stack segment",
       "Segment",
       "Starting address of the active stack segment"
      ]
     ]
    },
    {
     "h": "Lab 4: MOV, ADD, SUB, XCHG, MUL and DIV",
     "pts": [
      "<code>MOV AX,5</code> assigns a value. <code>ADD AX,3</code> adds to AX. <code>SUB AX,2</code> subtracts from AX. <code>XCHG AX,BX</code> exchanges the values of two registers. <b>The result goes to the first operand.</b>",
      "<b>Example 1:</b> <pre>MOV AX,5\nMOV BX,3\nXCHG AX,BX</pre>AX = 3 and BX = 5.",
      "<b>Example 2:</b> the result of (5 + 3 - 2) in CX. The steps are in the table above; CX = 6.",
      "<b>Multiply 2*5:</b> <pre>MOV AX,5\nMOV BX,2\nMUL BX</pre>MUL BX computes AX × BX. The answer is 10 in AX. The full result is 32 bits in <b>DX:AX</b>, so <b>DX becomes 0</b> here. ‡",
      "<b>Divide 10/2:</b> <pre>MOV AX,10\nMOV BX,2\nDIV BX</pre>The quotient 5 goes to AX and the remainder 0 to DX. <b>DIV BX divides DX:AX</b>, so DX must be 0 first: add <code>MOV DX,0</code> before it. The slide does not write this line. ‡",
      "<b>Flags:</b> MOV and XCHG do not change the flags. ADD and SUB set ZF (result is zero), SF (sign bit is 1) and CF (carry or borrow). ‡"
     ],
     "table": [
      [
       "Instruction",
       "AX",
       "CX",
       "ZF SF CF"
      ],
      [
       "MOV AX,5",
       "5",
       "not set",
       "not changed"
      ],
      [
       "ADD AX,3",
       "8",
       "not set",
       "0 0 0"
      ],
      [
       "SUB AX,2",
       "6",
       "not set",
       "0 0 0"
      ],
      [
       "MOV CX,AX",
       "6",
       "6",
       "not changed"
      ]
     ],
     "fig": [
      "ac-10-emu"
     ],
     "figAt": {
      "ac-10-emu": 5
     },
     "figH": {
      "ac-10-emu": "Run the lab programs line by line"
     }
    },
    {
     "h": "Lab 4: logic instructions and the lab questions",
     "pts": [
      "<code>AND</code>, <code>OR</code> and <code>XOR</code> work <b>bit by bit</b>, and the result goes to the first register.",
      "Because the result of the AND example and of the XOR example is 0, the zero flag ZF becomes 1. After any of the three, CF = 0. ‡",
      "<b>Lab question ADD 5,6</b> means \"add 5 and 6\". We cannot add two constants directly, so we write: <pre>MOV AX,5\nADD AX,6</pre>AX = 11.",
      "<b>Lab question SUB 11,7:</b> <pre>MOV AX,11\nSUB AX,7</pre>AX = 4.",
      "<b>Try this: (A * 35 + B) / C - D.</b> With A = 2, B = 10, C = 4, D = 3 (our numbers): <pre>MOV AX,2   ; A\nMOV BX,35\nMUL BX     ; AX=70, DX=0\nADD AX,10  ; + B, AX=80\nMOV BX,4   ; C\nDIV BX     ; AX=20, DX=0\nSUB AX,3   ; - D, AX=17</pre>",
      "MUL already made DX = 0, so this DIV is safe as long as the product fits in AX. ‡"
     ],
     "table": [
      [
       "Instructions",
       "Result in AX"
      ],
      [
       "MOV AX,0; MOV BX,1; AND AX,BX",
       "0"
      ],
      [
       "MOV AX,1; MOV BX,0; OR AX,BX",
       "1"
      ],
      [
       "MOV AX,1; MOV BX,1; XOR AX,BX",
       "0"
      ]
     ]
    },
    {
     "h": "Lab 5: the half adder",
     "pts": [
      "<b>Adds two single binary digits.</b> Inputs A and B; outputs a bit for the <b>Sum</b> and a bit indicating whether or not a <b>carry</b> occurred (Carry Out).",
      "<b>S = A'B + AB' = A &oplus; B</b> and <b>C = AB</b>.",
      "<b>Circuit:</b> one XOR gate for Sum and one AND gate for Carry. A and B enter both gates."
     ],
     "table": [
      [
       "A",
       "B",
       "Sum",
       "Carry"
      ],
      [
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "1",
       "1",
       "0"
      ],
      [
       "1",
       "0",
       "1",
       "0"
      ],
      [
       "1",
       "1",
       "0",
       "1"
      ]
     ]
    },
    {
     "h": "Lab 5: the full adder",
     "pts": [
      "<b>Adds three inputs and produces two outputs.</b> The first two inputs are A and B, and the third input is an input carry, C-in. Outputs: Sum and Carry out.",
      "The result as a decimal number is the count of ones (0 to 3). In binary it is <b>Carry out, Sum</b>: for example three ones give 11.",
      "<b>Sum map:</b> the four 1s are on the diagonal positions, so none can be grouped: Sum = A'B'Cin + A'BCin' + ABCin + AB'Cin'.",
      "<b>Carry map:</b> three rectangles of two: B.Cin (A changes), A.B (Cin changes), A.Cin (B changes). <b>Carry out = B.Cin + A.B + A.Cin</b>.",
      "<b>Circuit in the slide:</b> three 2-input AND gates into an OR gate for Carry out, and four 3-input AND gates (with inverted inputs) into an OR gate for Sum.",
      "The Lab 2 assignment circuit is the shorter form: S = (A &oplus; B) &oplus; Ci, Co = Ci(A &oplus; B) + AB. Both forms give the same table (checked for the 8 rows)."
     ],
     "table": [
      [
       "A",
       "B",
       "Cin",
       "Decimal",
       "Sum",
       "Carry out"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "0",
       "1",
       "1",
       "1",
       "0"
      ],
      [
       "0",
       "1",
       "0",
       "1",
       "1",
       "0"
      ],
      [
       "0",
       "1",
       "1",
       "2",
       "0",
       "1"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "1",
       "0"
      ],
      [
       "1",
       "0",
       "1",
       "2",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "0",
       "2",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "1",
       "3",
       "1",
       "1"
      ]
     ],
     "code": "Sum map            Carry-out map\n        Cin                Cin\nAB      0  1       AB      0  1\n00      0  1       00      0  0\n01      1  0       01      0  1\n11      0  1       11      1  1\n10      1  0       10      0  1",
     "fig": [
      "ac-10-adder"
     ],
     "figAt": {
      "ac-10-adder": 5
     },
     "figH": {
      "ac-10-adder": "The half adder and the full adder, live"
     }
    },
    {
     "h": "Lab 7: the seven-segment display",
     "pts": [
      "It <b>consists of seven long, thin LEDs arranged in the pattern of an eight</b>. It is the most common way to display time on a clock radio, and one of the easiest ways to implement a numeric output for a digital circuit.",
      "<b>Segment names:</b> a top, b top right, c bottom right, d bottom, e bottom left, f top left, g middle.",
      "To make a digit appear, the user must know which segments to turn on and which to leave off. <b>1 = b, c. 2 = a, b, d, e, g.</b>",
      "<b>Block diagram:</b> input = one binary nibble A, B, C, D (4 bits, A is the left bit); inside = seven digital logic circuits, one for each output; output = one line for each segment a to g.",
      "The table above is the slide table for all hexadecimal digits. The letters B and D are drawn as small b and d; otherwise B would look like 8 and D like 0 ‡."
     ],
     "table": [
      [
       "Hex",
       "ABCD",
       "a",
       "b",
       "c",
       "d",
       "e",
       "f",
       "g"
      ],
      [
       "0",
       "0000",
       "1",
       "1",
       "1",
       "1",
       "1",
       "1",
       "0"
      ],
      [
       "1",
       "0001",
       "0",
       "1",
       "1",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "2",
       "0010",
       "1",
       "1",
       "0",
       "1",
       "1",
       "0",
       "1"
      ],
      [
       "3",
       "0011",
       "1",
       "1",
       "1",
       "1",
       "0",
       "0",
       "1"
      ],
      [
       "4",
       "0100",
       "0",
       "1",
       "1",
       "0",
       "0",
       "1",
       "1"
      ],
      [
       "5",
       "0101",
       "1",
       "0",
       "1",
       "1",
       "0",
       "1",
       "1"
      ],
      [
       "6",
       "0110",
       "1",
       "0",
       "1",
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "7",
       "0111",
       "1",
       "1",
       "1",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "8",
       "1000",
       "1",
       "1",
       "1",
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "9",
       "1001",
       "1",
       "1",
       "1",
       "1",
       "0",
       "1",
       "1"
      ],
      [
       "A",
       "1010",
       "1",
       "1",
       "1",
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "B",
       "1011",
       "0",
       "0",
       "1",
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "C",
       "1100",
       "1",
       "0",
       "0",
       "1",
       "1",
       "1",
       "0"
      ],
      [
       "D",
       "1101",
       "0",
       "1",
       "1",
       "1",
       "1",
       "0",
       "1"
      ],
      [
       "E",
       "1110",
       "1",
       "0",
       "0",
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "F",
       "1111",
       "1",
       "0",
       "0",
       "0",
       "1",
       "1",
       "1"
      ]
     ],
     "fig": [
      "ac-10-seven"
     ],
     "figAt": {
      "ac-10-seven": 2
     },
     "figH": {
      "ac-10-seven": "Light a digit, or tap the segments yourself"
     }
    },
    {
     "h": "Lab 7: the logic of segment e, and segments c, f, g",
     "pts": [
      "<b>Rectangle 1</b> (four corners): B'.D'. <b>Rectangle 2</b> (row 11): A.B. <b>Rectangle 3</b> (rows 11 and 10, columns 11 and 10): A.C. <b>Rectangle 4</b> (column 10): C.D'.",
      "<b>Segment e = B'D' + AB + AC + CD'</b>",
      "<b>Circuit:</b> four 2-input AND gates (bubbles on the inverted inputs) into one 4-input OR gate.",
      "<b>Assignment, segments c, f and g.</b> The same steps: take the column from the table, fill the map, group. The answers below were checked against all 16 rows. ‡",
      "<b>c = A'B + AB' + A'D + C'D + A'C'</b> (0 only for 2, C, E, F). Other groupings of the same length are also right, for example B'C' in place of A'C'. ‡",
      "<b>f = C'D' + BD' + AB' + AC + A'BC'</b> (0 only for 1, 2, 3, 7, D). ‡",
      "<b>g = B'C + CD' + AB' + AD + A'BC'</b> (0 only for 0, 1, 7, C). ‡"
     ],
     "code": "Segment e        CD\nAB        00  01  11  10\n00         1   0   0   1\n01         0   0   0   1\n11         1   1   1   1\n10         1   0   1   1",
     "fig": [
      "ac-10-segmap"
     ],
     "figAt": {
      "ac-10-segmap": 1
     },
     "figH": {
      "ac-10-segmap": "From the table column to the equation: e, then c, f and g"
     }
    }
   ],
   "cards": [
    [
     "Program, instruction, micro-operation",
     "Program: set of instructions that specify the sequence of processing. Instruction: binary code that specifies a sequence of micro-operations. Micro-operation: elementary operation on data stored in registers."
    ],
    [
     "Two parts of an instruction",
     "Op-code (which operation) and operand address (where the operand is: register or memory location)."
    ],
    [
     "Memory-reference format (16 bits)",
     "Bit 15 = I (0 direct, 1 indirect), bits 14-12 = op-code 0 to 6, bits 11-0 = address."
    ],
    [
     "Register-reference against input/output",
     "Both have bits 14-12 = 111. Bit 15 = 0: register-reference. Bit 15 = 1: input/output."
    ],
    [
     "Four steps of the instruction cycle (Lab 1)",
     "1. Fetch the instruction. 2. Decode the instruction. 3. Execute the instruction. 4. Store results in memory."
    ],
    [
     "SISD, SIMD, MISD, MIMD",
     "SISD: one instruction, one data stream (uniprocessor). SIMD: same instruction on all CPUs, many data streams. MISD: different instructions, same dataset. MIMD: multiple instructions, multiple data sets."
    ],
    [
     "Shared memory against distributed memory MIMD",
     "Shared: one global memory, easy to program, one failure affects the whole system, hard to extend. Distributed: local memories and an interconnection network, slightly difficult to program, a failure does not affect the entire system, easy to extend."
    ],
    [
     "Signed magnitude range for m bits",
     "-(2^(m-1) - 1) to +(2^(m-1) - 1). For m = 8: -127 to +127. For m = 6: -31 to +31."
    ],
    [
     "+66 and -122 in 8-bit signed magnitude",
     "+66 = 01000010, -122 = 11111010"
    ],
    [
     "Simplification rules",
     "X.X = X, X.0 = 0, X.1 = X, X.X' = 0, X + X = X, X + 0 = X, X + 1 = 1, X + X' = 1"
    ],
    [
     "Jobs of AX, BX, CX, DX",
     "AX accumulator (arithmetic and logic), BX base (address offset), CX counter (rotate and loop), DX data (extension of AX in multiplication and division)."
    ],
    [
     "The four segment registers",
     "CS code segment, DS data segment, ES extra segment, SS stack segment."
    ],
    [
     "MUL BX and DIV BX",
     "MUL BX: DX:AX = AX x BX. DIV BX: divides DX:AX by BX, quotient in AX, remainder in DX. Set DX to 0 before DIV. ‡"
    ],
    [
     "Half adder equations",
     "S = A'B + AB' = A XOR B, C = AB"
    ],
    [
     "Full adder equations",
     "Sum = A'B'Cin + A'BCin' + ABCin + AB'Cin'. Carry out = B.Cin + A.B + A.Cin"
    ],
    [
     "Seven-segment display: inputs and outputs",
     "Input: one binary nibble A, B, C, D. Output: seven lines a to g, one logic circuit for each segment."
    ],
    [
     "Segment e of the seven-segment display",
     "e = B'D' + AB + AC + CD'"
    ]
   ],
   "qa": [
    [
     "Explain the difference between shared and distributed memory MIMD.",
     "Shared memory: all PEs have access to one global memory. It is easy to build and easy to program, but the failure of a memory component or any processing element affects the whole system, and adding more PEs to the existing system is very difficult.\nDistributed memory: every PE has its own local memory and the PEs communicate through the interconnection network. It is easy to build and slightly difficult to program when compared to shared memory. Failure of any component will not affect the entire system, and adding more PEs is much easier.",
     "Lab sheet 2"
    ],
    [
     "Draw the expression Q = B(A + C), and extract the expressions of the Lab 2 assignment circuit.",
     "Q = B(A + C): A and C enter an OR gate. The OR output and B enter an AND gate, whose output is Q.\nThe assignment circuit: the first XOR gives A XOR B. The second XOR takes it with Ci, so S = (A XOR B) XOR Ci. One AND gate gives Ci(A XOR B), the other gives AB, and the OR gate adds them: Co = Ci(A XOR B) + AB. This is a full adder.",
     "Lab sheet 2"
    ],
    [
     "Represent the following decimal values in signed magnitude while m = 6: -116, +20, -360, -50.",
     "Range: -(2^5 - 1) to +(2^5 - 1), which is -31 to +31.\n-116: out of range, cannot be represented.\n+20: 20 = 10100, written with 5 bits, and the sign bit 0 in front: 010100.\n-360: out of range.\n-50: out of range (50 needs 6 bits for the magnitude alone).",
     "Lab sheet 3"
    ],
    [
     "Simplify XYZ + XY'Z + YZ, A(A + B) and BD + B(D + E) + D'(D + F).",
     "1) XYZ + XY'Z + YZ = YZ(X + 1) + XY'Z = YZ + XY'Z = Z(Y + XY'). One more step gives Z(X + Y). ‡\n2) A(A + B) = AA + AB = A + AB = A(1 + B) = A.\n3) BD + B(D + E) + D'(D + F) = BD + BD + BE + D'D + D'F = BD + BE + D'F = B(D + E) + D'F.",
     "Lab 3 examples"
    ],
    [
     "Write an 8086 program for (A * 35 + B) / C - D.",
     "With A = 2, B = 10, C = 4, D = 3 as an example:\nMOV AX,2\nMOV BX,35\nMUL BX\nADD AX,10\nMOV BX,4\nDIV BX\nSUB AX,3\n\nAX goes 2, 70, 80, 20, 17. MUL leaves DX = 0 because 70 fits in AX, so DIV (which divides DX:AX) gives the quotient 20 and the remainder 0. ‡",
     "Lab sheet 4"
    ],
    [
     "Design a full adder: block diagram, truth table, Karnaugh maps, equations and circuit.",
     "Block: inputs A, B, Carry In; outputs Sum, Carry Out.\nTruth table (A B Cin : Sum Cout): 000:00, 001:10, 010:10, 011:01, 100:10, 101:01, 110:01, 111:11.\nSum map: the four 1s cannot be grouped, so Sum = A'B'Cin + A'BCin' + ABCin + AB'Cin'.\nCarry map: three pairs, so Carry out = B.Cin + A.B + A.Cin.\nCircuit: three 2-input AND gates into an OR gate for Carry out; four 3-input AND gates into an OR gate for Sum."
    ],
    [
     "Design the digital logic for segments c, f, and g of the seven segment display.",
     "Take each column from the hexadecimal table, fill a 4-variable map and group.\nc is 0 for 2, C, E, F: c = A'B + AB' + A'D + C'D + A'C'.\nf is 0 for 1, 2, 3, 7, D: f = C'D' + BD' + AB' + AC + A'BC'.\ng is 0 for 0, 1, 7, C: g = B'C + CD' + AB' + AD + A'BC'.\nEach circuit is one AND gate per term into one OR gate. For c, another grouping of the same length is also correct. ‡",
     "Lab sheet 7"
    ]
   ],
   "quiz": [
    {
     "q": "In signed magnitude with m = 6, which value of the Lab 3 assignment can be represented?",
     "o": [
      [
       "-116",
       "The range for 6 bits is -31 to +31, and 116 is much bigger than 31."
      ],
      [
       "+20",
       "Correct. 20 is inside -31 to +31, and its code is 010100."
      ],
      [
       "-360",
       "360 needs 9 bits for the magnitude alone, far outside the range."
      ],
      [
       "-50",
       "50 = 110010 needs 6 bits, but only 5 bits are left after the sign bit."
      ]
     ],
     "a": 1,
     "src": "Lab sheet 3"
    },
    {
     "q": "What is -122 in signed magnitude with m = 8?",
     "o": [
      [
       "01111010",
       "The sign bit is 0 here, so this code is +122, not -122."
      ],
      [
       "10000110",
       "This is the twos complement of 122, not signed magnitude."
      ],
      [
       "11111010",
       "Correct. 122 = 1111010 in 7 bits, with the sign bit 1 in front."
      ],
      [
       "It is out of range",
       "The range for m = 8 is -127 to +127, so -122 fits. The value out of range in the lab was -201."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 3"
    },
    {
     "q": "BD + B(D + E) + D'(D + F) simplifies to",
     "o": [
      [
       "B(D + E) + D'F",
       "Correct. BD + BD = BD and D'D = 0, so BD + BE + D'F is left."
      ],
      [
       "B(D + E) + F",
       "The D' in front of F was dropped. D'(D + F) = D'D + D'F = D'F."
      ],
      [
       "BE + D'F",
       "The term BD was lost. BD + BD = BD, it does not cancel."
      ],
      [
       "B + D'F",
       "B(D + E) is B only if D + E = 1, and that is not given."
      ]
     ],
     "a": 0,
     "src": "Lab sheet 3"
    },
    {
     "q": "What are AX and BX after <pre>MOV AX,5\nMOV BX,3\nXCHG AX,BX</pre>",
     "o": [
      [
       "AX = 5, BX = 3",
       "These are the values before XCHG. The last line exchanges them."
      ],
      [
       "AX = 3, BX = 3",
       "That would be MOV AX,BX, which copies. XCHG exchanges both values."
      ],
      [
       "AX = 8, BX = 3",
       "8 would come from ADD AX,BX. XCHG does no arithmetic."
      ],
      [
       "AX = 3, BX = 5",
       "Correct. XCHG exchanges the values of the two registers."
      ]
     ],
     "a": 3,
     "src": "Lab sheet 4"
    },
    {
     "q": "The assignment circuit of Lab 2 has S = (A &oplus; B) &oplus; Ci. What is its Co?",
     "o": [
      [
       "Ci + AB",
       "The AND gate that joins Ci with A &oplus; B is missing. For A = B = 0, Ci = 1 this gives 1, but the carry is 0."
      ],
      [
       "Ci(A &oplus; B)",
       "This misses the case A = B = 1, Ci = 0, where the carry is 1."
      ],
      [
       "Ci(A &oplus; B) + AB",
       "Correct. One AND takes Ci with the first XOR, the other takes A with B, and the OR gate joins them."
      ],
      [
       "(A &oplus; B) + AB",
       "This equals A + B and never looks at Ci."
      ]
     ],
     "a": 2,
     "src": "Lab sheet 2"
    },
    {
     "q": "Which statement is true for distributed memory MIMD?",
     "o": [
      [
       "All PEs have access to one global memory",
       "That is shared memory MIMD. Here every PE has its own local memory."
      ],
      [
       "Failure of any component will not affect the entire system",
       "Correct. Each PE works with its own memory, so the rest of the system continues."
      ],
      [
       "Adding more PEs is very difficult",
       "That is the shared memory characteristic. Here it is much easier."
      ],
      [
       "It is easier to program than shared memory",
       "The lab says it is slightly difficult when compared to shared memory."
      ]
     ],
     "a": 1,
     "src": "Lab sheet 2"
    },
    {
     "q": "Different instructions run on different PEs, but all of them operate on the same dataset. This is",
     "o": [
      [
       "SISD",
       "SISD is a uniprocessor with one instruction and one data stream."
      ],
      [
       "SIMD",
       "SIMD is the opposite: the same instruction on all CPUs with different data."
      ],
      [
       "MIMD",
       "MIMD also has multiple data sets, but here there is only one dataset."
      ],
      [
       "MISD",
       "Correct. Multiple instruction, single data."
      ]
     ],
     "a": 3
    },
    {
     "q": "The IR holds 0111 1000 0000 0000. What type of instruction is it?",
     "o": [
      [
       "Register-reference",
       "Correct. Bits 14-12 are 111 and bit 15 is 0."
      ],
      [
       "Input/output",
       "Bits 14-12 are 111, but bit 15 would have to be 1."
      ],
      [
       "Memory-reference, direct",
       "The op-code of a memory reference is 000 to 110, never 111."
      ],
      [
       "Memory-reference, indirect",
       "That needs I = 1 and an op-code other than 111. Neither is true here."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is in AX and DX after MOV AX,17 then MOV DX,0 then MOV BX,5 then DIV BX?",
     "o": [
      [
       "AX = 2, DX = 3",
       "The two are swapped. The quotient goes to AX and the remainder to DX."
      ],
      [
       "AX = 85, DX = 0",
       "85 = 17 × 5 is the result of MUL BX, not DIV BX."
      ],
      [
       "AX = 3, DX = 2",
       "Correct. 17 = 5 × 3 + 2: quotient 3, remainder 2."
      ],
      [
       "AX = 3, DX = 0",
       "The division is not exact. The remainder 2 is left in DX."
      ]
     ],
     "a": 2
    },
    {
     "q": "In a full adder A = 1, B = 0, Cin = 1. What are Sum and Carry out?",
     "o": [
      [
       "Sum = 1, Carry out = 0",
       "That is the result for a single 1 among the inputs. Here there are two."
      ],
      [
       "Sum = 0, Carry out = 1",
       "Correct. 1 + 0 + 1 = 2 = 10 in binary, so carry 1 and sum 0."
      ],
      [
       "Sum = 1, Carry out = 1",
       "That is 3 = 11, which needs all three inputs to be 1."
      ],
      [
       "Sum = 0, Carry out = 0",
       "That happens only when all three inputs are 0."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which circuit is a half adder?",
     "o": [
      [
       "Two XOR gates",
       "Two XOR gates in a row give the sum of three bits, with no carry output."
      ],
      [
       "An OR gate for Sum and an AND gate for Carry",
       "OR gives 1 for 1 + 1, but the sum bit there is 0."
      ],
      [
       "An AND gate for Sum and an XOR gate for Carry",
       "The two gates are swapped: 1 + 0 must give Sum = 1, and AND gives 0."
      ],
      [
       "An XOR gate for Sum and an AND gate for Carry",
       "Correct. S = A &oplus; B is the XOR gate and C = AB is the AND gate."
      ]
     ],
     "a": 3
    },
    {
     "q": "On a seven-segment display, which segments are on for the digit 7?",
     "o": [
      [
       "a, b, c",
       "Correct. The row 0111 of the table is 1 1 1 0 0 0 0."
      ],
      [
       "b, c",
       "These two alone show the digit 1. The 7 also needs the top segment a."
      ],
      [
       "a, b, g",
       "Without c the lower right side is off, and g is off in a 7."
      ],
      [
       "a, d, g",
       "These are the three horizontal lines. A 7 is one top line and the right side."
      ]
     ],
     "a": 0
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam Summer 2024/2025",
   "meta": "Summer final term (resit) 2024/2025 · 2 hours · 60 marks · CS220 · Part 1: two questions of three, Part 2: bubble sheet · Dr. Ahmed Ibrahim, Dr. Lamia Hassaan",
   "note": "Transcribed word for word from clear photos of both pages. This copy has the right answers of Part 2 circled and lettered in print, so it is treated as an official key; our answers were looked up in the lectures separately and all 20 agree with it. Part 1 has no key: it was solved from the lectures and the numbers were checked by script. In Question 2 b the paper prints the word \"between\" twice. MCQ 3 (data fragmentation) is a database topic that no lecture of this course has.",
   "sections": [
    {
     "title": "Part 1 · Question 1",
     "marks": "20 marks (answer two questions of Part 1)",
     "items": [
      {
       "type": "written",
       "q": "a. Describe the advantages and disadvantages of the immediate, direct, and indirect addressing modes (10 Marks)",
       "ans": "<b>1. Immediate</b> (operand = address field, e.g. ADD 5)<br>• <b>Advantages:</b> no memory reference to fetch data; fast.<br>• <b>Disadvantage:</b> limited range, because the operand must fit in the address field.<br><b>2. Direct</b> (EA = A, e.g. ADD A)<br>• <b>Advantages:</b> a single memory reference to access data; no additional calculations to work out the effective address.<br>• <b>Disadvantage:</b> limited address space, because the address field is small.<br><b>3. Indirect</b> (EA = (A), e.g. ADD (A))<br>• <b>Advantages:</b> large address space, 2<sup>n</sup> where n is the word length; may be nested, multilevel or cascaded.<br>• <b>Disadvantage:</b> multiple memory accesses to find the operand, hence slower.<br>(L4, Addressing modes)"
      },
      {
       "type": "written",
       "q": "b. Differentiate between short-term and Long-term data storage function. (5 Marks)",
       "ans": "<b>Short-term data storage:</b> even when the computer processes data on the fly, it must temporarily store at least those pieces of data that are being worked on at any given moment.<br><b>Long-term data storage:</b> files of data are stored on the computer for subsequent retrieval and update.<br><b>Difference:</b> short-term is temporary and holds only the data in use now (e.g. registers and main memory ‡); long-term is lasting and holds files for later (e.g. disk ‡). (L1, Functional view)"
      },
      {
       "type": "written",
       "q": "c. Describe the IAS Instruction Cycle (5 Marks)",
       "ans": "The IAS repetitively performs the instruction cycle, which has two parts:<br><b>1. Fetch</b><br>• The opcode of the next instruction is loaded into the IR and the address portion is loaded into the MAR.<br>• The instruction is either taken from the IBR, or obtained from memory by loading the PC into the MAR, memory to the MBR, then the MBR to the IBR and the IR.<br>• To simplify the electronics there is only one data path from MBR to IR.<br><b>2. Execute</b><br>• The circuitry interprets the opcode and executes the instruction: moving data, performing an operation in the ALU, etc.<br>The IAS had 21 instructions: data transfer, unconditional branch, conditional branch, arithmetic, address modification (L2, IAS instruction cycle)."
      }
     ]
    },
    {
     "title": "Part 1 · Question 2",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a. Draw the block diagram, flowchart, and the execution for unsigned binary multiplication of 9 by 9. (10 Marks)",
       "ans": "<b>Block diagram</b> (L9, slide 9):<pre>   Multiplicand M (Mn-1 .. M0)\n            |\n            v\n +--> n-bit adder &lt;-Add- Shift and\n |     |    |            add control\n |  carry   |             ^     |\n |     v    v             |     |\n |     C -> A (An-1..A0) -> Q   |\n |          |        (Qn-1..Q0) |\n +----------+             |     |\n              Q0 to control     |\n   shift right goes to C, A, Q &lt;+</pre>M holds the multiplicand, Q the multiplier, A starts at 0 and C is the 1-bit carry of the adder. The control logic reads Q0: if it is 1 it orders an add, and then it always orders a shift right of C, A and Q.<br><b>Flowchart</b> (L9, slide 11):<pre>          START\n            |\n  C, A = 0\n  M = multiplicand\n  Q = multiplier\n  Count = n\n            |\n   +------->|\n   |    Q0 = 1 ?\n   |    |      |\n   |   No     Yes\n   |    |      |\n   |    |   C,A = A + M\n   |    |      |\n   |  Shift right C, A, Q\n   |  Count = Count - 1\n   |        |\n   +--No-- Count = 0 ?\n            |\n           Yes\n            |\n   END (product in A, Q)</pre><b>Execution:</b> M = 9 = 1001, Q = 9 = 1001, n = 4 bits, so Count = 4 cycles.<pre>C  A     Q     M     step\n0  0000  1001  1001  initial\n0  1001  1001  1001  1: add\n0  0100  1100  1001  1: shift\n0  0010  0110  1001  2: shift\n0  0001  0011  1001  3: shift\n0  1010  0011  1001  4: add\n0  0101  0001  1001  4: shift</pre>Cycle 1: Q0 = 1, add M to A, then shift C, A, Q right.<br>Cycle 2: Q0 = 0, no add, only shift right.<br>Cycle 3: Q0 = 0, no add, only shift right.<br>Cycle 4: Q0 = 1, add M to A, then shift C, A, Q right.<br><b>Product</b> in A, Q = 0101 0001 = 81. Check: 9 × 9 = 81."
      },
      {
       "type": "written",
       "q": "b. Differentiate between between DRAM and SRAM. (5 Marks)",
       "ans": "<b>DRAM (dynamic) against SRAM (static)</b> (L5, Dynamic RAM / Static RAM):<br>1. <b>DRAM:</b> Bits stored as charge in capacitors. <b>SRAM:</b> Bits stored as on/off switches (flip-flops).<br>2. <b>DRAM:</b> Charges leak. <b>SRAM:</b> No charges to leak.<br>3. <b>DRAM:</b> Needs refreshing even when powered, so it needs refresh circuits. <b>SRAM:</b> No refreshing needed when powered, no refresh circuits.<br>4. <b>DRAM:</b> Simpler construction. <b>SRAM:</b> More complex construction.<br>5. <b>DRAM:</b> Smaller per bit (more dense). <b>SRAM:</b> Larger per bit.<br>6. <b>DRAM:</b> Less expensive. <b>SRAM:</b> More expensive.<br>7. <b>DRAM:</b> Slower. <b>SRAM:</b> Faster.<br>8. <b>DRAM:</b> Used for main memory. <b>SRAM:</b> Used for cache.<br>9. <b>DRAM:</b> Essentially analogue: the level of charge determines the value. <b>SRAM:</b> Digital: uses flip-flops.<br><b>Common point:</b> both are volatile, power is needed to preserve the data."
      },
      {
       "type": "written",
       "q": "c. Why not connect peripherals directly to system bus? (5 Marks)",
       "ans": "Because:<br>• There is a wide variety of peripherals, with various operating methods.<br>• They deliver different amounts of data.<br>• The data transfer rate of peripherals is slower than memory or CPU.<br>• They use different data formats and word lengths than the computer.<br>So we need <b>I/O modules</b>: a module is the interface to the CPU and memory through the system bus or central switch, and the interface to one or more peripheral devices by tailored data links (L8, Input / output problems)."
      }
     ]
    },
    {
     "title": "Part 1 · Question 3",
     "marks": "20 marks",
     "items": [
      {
       "type": "written",
       "q": "a. Execute the next steps to fetch and execute the addresses 301 and 302. (10 Marks)<pre>Memory          CPU registers\n300: 1940       PC = 300\n301: 5941       AC = (empty)\n302: 2940       IR = 1940\n ...\n940: 0512\n941: 0317\nStep 1</pre>Partial list of opcodes: 0001 Load AC from memory, 0010 Store AC to memory, 0101 Add to AC from memory.",
       "ans": "The first hex digit of an instruction is the opcode (1 = 0001 load, 5 = 0101 add, 2 = 0010 store) and the other three digits are the address (L3, Example of program execution). All values are hexadecimal.<pre>step PC   AC    IR    940   941\n1    300  ----  1940  0512  0317\n2    301  0512  1940  0512  0317\n3    301  0512  5941  0512  0317\n4    302  0829  5941  0512  0317\n5    302  0829  2940  0512  0317\n6    303  0829  2940  0829  0317</pre><b>Step 1</b> (given): PC = 300, the instruction 1940 is fetched into IR.<br><b>Step 2:</b> opcode 1: AC is loaded from 940, AC = 0512. PC is now 301.<br><b>Step 3:</b> fetch 301: IR = 5941.<br><b>Step 4:</b> opcode 5: AC = 0512 + 0317 = <b>0829</b>. PC = 302.<br><b>Step 5:</b> fetch 302: IR = 2940.<br><b>Step 6:</b> opcode 2: AC is stored in 940, so location 940 = <b>0829</b>. PC = 303.<br>Location 941 stays 0317. In the exam draw one box (memory + PC, AC, IR) for each step."
      },
      {
       "type": "written",
       "q": "b. With respect to Disk Velocity explain the differences between a Constant Angular Velocity (CAV) and Constant Linear Velocity (CLV). (5 Marks)",
       "ans": "<b>CAV, constant angular velocity</b> (the disk always turns at one speed):<br>• Gives pie-shaped sectors and concentric tracks.<br>• Individual tracks and sectors are addressable: move the head to the given track and wait for the given sector.<br>• Waste of space on the outer tracks, so lower data density.<br><b>CLV, constant linear velocity</b> (the surface always passes under the head at one speed):<br>• The disk rotates more slowly for accesses near the outer edge than for those near the center.<br>• So the capacity of a track and the rotational delay both increase for positions nearer the outer edge.<br>• Better use of the outer tracks, but more complex circuitry.<br><b>Zones:</b> to increase the capacity the disk is divided into zones, and each zone has a fixed number of bits per track (L7, Disk velocity)."
      },
      {
       "type": "written",
       "q": "c. What are the pros &amp; cons for direct and associative mapping? (5 Marks)",
       "ans": "<b>Direct mapping</b> (each block maps to only one cache line)<br>• <b>Pros:</b> simple; inexpensive; only one tag to check; no replacement algorithm needed, since there is no choice.<br>• <b>Cons:</b> fixed location for a given block. If a program accesses two blocks that map to the same line repeatedly, cache misses are very high.<br><b>Associative mapping</b> (a block can load into any line)<br>• <b>Pros:</b> flexible, a block may be in any line, so blocks do not fight for one fixed line and there are fewer such misses ‡.<br>• <b>Cons:</b> the control logic must examine every line's tag for a match, so searching gets expensive; it needs a longer tag (22 bits instead of 8 in the lecture example) and a replacement algorithm.<br>(L6, Direct mapping pros &amp; cons, Associative mapping)"
      }
     ]
    },
    {
     "title": "Part 2 · Choose the correct answer",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "1. Which concept is essential in modern CPU architectures for executing multiple instructions?",
       "o": [
        "Cache memory",
        "Secondary storage",
        "Pipelining",
        "Virtual memory"
       ],
       "a": 2,
       "why": "With pipelining a processor can simultaneously work on multiple instructions: while one is being executed, the next is being fetched or decoded (L2, Speeding it up).",
       "ow": [
        "Cache is a small amount of fast memory between CPU and main memory. It speeds up access to data, it does not overlap instructions (L6).",
        "Secondary storage is the external memory (disk, tape) that keeps files for a long time; it executes nothing (L7).",
        null,
        "Virtual memory gives programs virtual addresses that the MMU translates; it is about addressing, not about overlapping instructions (L6)."
       ],
       "key": "Circled in print on the paper: C"
      },
      {
       "type": "mcq",
       "q": "2. Which type of numbers does computer arithmetic primarily deal with?",
       "o": [
        "Decimal numbers",
        "Binary numbers",
        "Octal numbers",
        "Hexadecimal numbers."
       ],
       "a": 1,
       "why": "The computer only has 0 and 1 to represent everything, so the ALU works on binary numbers (L9, Integer representation).",
       "ow": [
        "Decimal is what people write; it is converted to binary before the ALU calculates (L4, Conversion).",
        null,
        "Octal is only a shorter way for people to write binary; the ALU has no octal digits, only 0 and 1.",
        "Hexadecimal is used in the lectures to write addresses and contents shortly; the hardware still holds binary."
       ],
       "key": "Circled in print on the paper: B"
      },
      {
       "type": "mcq",
       "q": "3. Types of Data Fragmentation",
       "o": [
        "Vertical Fragmentation",
        "Horizontal Fragmentation",
        "Mixed Fragmentation",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "A table can be fragmented vertically (by columns), horizontally (by rows) or in a mixed way, so all three are types. This is a distributed database topic and no lecture of this course has it ‡.",
       "ow": [
        "Vertical fragmentation, splitting a table by its columns, is a true type but it is only one of the three ‡.",
        "Horizontal fragmentation, splitting a table by its rows, is a true type but it is only one of the three ‡.",
        "Mixed (hybrid) fragmentation uses both ways together; it is a true type but only one of the three ‡.",
        null
       ],
       "key": "Circled in print on the paper: D"
      },
      {
       "type": "mcq",
       "q": "4. What is the nature of RAM in terms of data storing?",
       "o": [
        "Non-volatile",
        "Volatile",
        "Permanent",
        "Immutable"
       ],
       "a": 1,
       "why": "RAM is volatile temporary storage: both SRAM and DRAM need power to preserve the data (L5, Semiconductor memory).",
       "ow": [
        "Non-volatile memory keeps its data without electrical power; that is ROM and its types, not RAM (L5).",
        null,
        "Permanent storage is the description of ROM in the lecture, while RAM is temporary storage (L5).",
        "Immutable means that it cannot be changed, but RAM is read/write memory (L5)."
       ],
       "key": "Circled in print on the paper: B"
      },
      {
       "type": "mcq",
       "q": "5. Access time =",
       "o": [
        "Seek time",
        "Rotational time",
        "Transfer time",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "Latency time = seek time + rotational time, and access time = latency time + transfer time, so access time is the sum of all three (L7, Speed).",
       "ow": [
        "Seek time is only the first part: moving the head to the correct track (L7).",
        "Rotational time is only the second part: waiting until the start of the sector is under the head (L7).",
        "Transfer time is only the last part: waiting for the data to rotate under the head (L7).",
        null
       ],
       "key": "Circled in print on the paper: D"
      },
      {
       "type": "mcq",
       "q": "6. Components that provide internal storage to the CPU are ______",
       "o": [
        "Registers",
        "Program Counters",
        "Controllers",
        "Internal chips"
       ],
       "a": 0,
       "why": "Registers: provide storage internal to the CPU (L1, Main structural components of the CPU).",
       "ow": [
        null,
        "The program counter is only one special register, the one that holds the address of the next instruction (L2).",
        "The control unit controls the operation of the CPU; it is not its data storage (L1).",
        "\"Internal chips\" is not the name of any component of the CPU in the lecture; its four parts are control unit, ALU, registers and CPU interconnection."
       ],
       "key": "Circled in print on the paper: A"
      },
      {
       "type": "mcq",
       "q": "7. Vacuum Tubes characteristics is/are:",
       "o": [
        "Large size",
        "Heavy weight",
        "High heat emission",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "The ENIAC with 18,000 vacuum tubes was 15,000 square feet, 30 tons and used 140 KW, and the transistors that replaced the tubes are smaller, cheaper and give less heat (L2, First and Second generation).",
       "ow": [
        "Large size is true (ENIAC took 15,000 square feet) but the weight and the heat are true as well.",
        "Heavy weight is true (ENIAC weighed 30 tons) but the size and the heat are true as well.",
        "High heat is true (transistors are described by \"less heat\") but the size and the weight are true as well.",
        null
       ],
       "key": "Circled in print on the paper: D"
      },
      {
       "type": "mcq",
       "q": "8. To reduce the memory access time, we generally make use of ______",
       "o": [
        "SDRAM",
        "Heaps",
        "Cache",
        "Higher capacity RAM"
       ],
       "a": 2,
       "why": "Cache is a small amount of fast memory between main memory and the CPU; it reduces the frequency of slow memory accesses (L2, Solutions; L6, Cache).",
       "ow": [
        "SDRAM is a better main memory chip, synchronized with the clock, but it is still DRAM and slower than the SRAM of the cache (L5).",
        "A heap is a data structure or a program memory area, not a hardware way to make memory faster ‡.",
        null,
        "More capacity goes the other way: greater capacity means slower access time in the memory hierarchy (L6)."
       ],
       "key": "Circled in print on the paper: C"
      },
      {
       "type": "mcq",
       "q": "9. In addressing modes no memory reference to fetch data in",
       "o": [
        "Immediate",
        "Direct",
        "Indirect",
        "Register Indirect"
       ],
       "a": 0,
       "why": "In immediate addressing the operand is part of the instruction, so there is no memory reference to fetch data (L4, Immediate addressing).",
       "ow": [
        null,
        "Direct addressing needs a single memory reference, to read the operand at address A (L4).",
        "Indirect addressing needs multiple memory accesses: one for the pointer and one for the operand (L4).",
        "In register indirect the pointer is in a register but the operand itself is in a memory cell, so one memory access is needed (L4)."
       ],
       "key": "Circled in print on the paper: A"
      },
      {
       "type": "mcq",
       "q": "10. Transistors characteristics is/are:",
       "o": [
        "Made from Silicon",
        "Cheap",
        "Low heat emission",
        "All of the mentioned"
       ],
       "a": 3,
       "why": "Transistors: smaller, cheaper, less heat, solid state device, made from silicon (sand), so all three are right (L2, Second generation).",
       "ow": [
        "Made from silicon (sand) is true, but cheaper and less heat are on the same list (L2).",
        "Cheaper than vacuum tubes is true, but silicon and less heat are on the same list (L2).",
        "Less heat than vacuum tubes is true, but silicon and cheaper are on the same list (L2).",
        null
       ],
       "key": "Circled in print on the paper: D"
      }
     ]
    },
    {
     "title": "Part 2 · Choose true or false",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "tf",
       "q": "1. Memory buffer register (MBR): Contains a word to be stored in memory or sent to the I/O unit, or is used to receive a word from memory or from the I/O unit",
       "a": 0,
       "why": "This is the definition of the MBR word for word (L2, Registers of IAS).",
       "ow": [
        null,
        "False would fit the MAR, which holds the address, not the word (L2)."
       ],
       "key": "Printed on the paper: T"
      },
      {
       "type": "tf",
       "q": "2. Computer Organization is those attributes of a system visible to the programmer.",
       "a": 1,
       "why": "The attributes visible to the programmer are the computer <b>architecture</b>. Organization is the operational units and their interconnections that realize the architectural specifications (L1).",
       "ow": [
        "True would be right for architecture; the sentence swaps the two definitions (L1, Architecture and organization).",
        null
       ],
       "key": "Printed on the paper: F"
      },
      {
       "type": "tf",
       "q": "3. Program counter (PC): Contains the address of the next instruction to be fetched from memory.",
       "a": 0,
       "why": "The PC holds the address of the next instruction to fetch (L3, Fetch cycle; L2 says \"next instruction pair\" for the IAS, since one word has two instructions).",
       "ow": [
        null,
        "The instruction being executed now is in the IR; the PC points to the next one (L2, Registers of IAS)."
       ],
       "key": "Printed on the paper: T"
      },
      {
       "type": "tf",
       "q": "4. In Static RAM need refresh circuits",
       "a": 1,
       "why": "Static RAM stores bits as on/off switches with no charges to leak, so it does not need refresh circuits (L5, Static RAM).",
       "ow": [
        "It is the dynamic RAM that needs refresh circuits, because the charge in its capacitors leaks (L5).",
        null
       ],
       "key": "Printed on the paper: F"
      },
      {
       "type": "tf",
       "q": "5. In addressing modes no memory reference to fetch data in Register Indirect Addressing",
       "a": 1,
       "why": "In register indirect addressing the operand is in the memory cell pointed to by register R, so one memory reference is needed (L4).",
       "ow": [
        "No memory reference at all is the property of immediate and of register addressing (L4).",
        null
       ],
       "key": "Printed on the paper: F"
      },
      {
       "type": "tf",
       "q": "6. Short-term data storage function is the files of data are stored on the computer for subsequent retrieval and update.",
       "a": 1,
       "why": "Files stored for subsequent retrieval and update are the <b>long-term</b> storage function. Short-term holds the data being worked on at the moment (L1).",
       "ow": [
        "The sentence is the definition of long-term storage, with the wrong name on it (L1, Functional view).",
        null
       ],
       "key": "Printed on the paper: F"
      },
      {
       "type": "tf",
       "q": "7. Long-term data storage function is the files of data are stored on the computer for subsequent retrieval and update.",
       "a": 0,
       "why": "Long-term data storage: files of data are stored on the computer for subsequent retrieval and update (L1, Functional view).",
       "ow": [
        null,
        "What does not fit long-term is the temporary storage of the data being worked on, which is short-term (L1)."
       ],
       "key": "Printed on the paper: T"
      },
      {
       "type": "tf",
       "q": "8. The memory format of the IAS computer consists of 40 bits.",
       "a": 0,
       "why": "The IAS memory has 1000 words of 40 bits each: one number, or two 20-bit instructions (L2, IAS memory formats).",
       "ow": [
        null,
        "20 bits is the size of one instruction, and 80 bits the product of two words; the memory word itself is 40 bits (L2)."
       ],
       "key": "Printed on the paper: T"
      },
      {
       "type": "tf",
       "q": "9. In addressing modes single memory reference to access data in Indirect Addressing",
       "a": 1,
       "why": "Indirect addressing needs multiple memory accesses to find the operand: first the pointer, then the operand, hence slower (L4).",
       "ow": [
        "A single memory reference to access data is the property of direct addressing (L4, Direct addressing).",
        null
       ],
       "key": "Printed on the paper: F"
      },
      {
       "type": "tf",
       "q": "10. Instruction buffer register (IBR): Employed to hold temporarily the right-hand instruction from a word in memory",
       "a": 0,
       "why": "This is the definition of the IBR word for word: the left instruction is executed first while the right one waits in the IBR (L2, Registers of IAS).",
       "ow": [
        null,
        "The register that holds the opcode being executed is the IR, a different one from the IBR (L2)."
       ],
       "key": "Printed on the paper: T"
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2024/2025 (first term)",
   "meta": "First term 2024/2025 · 2 hours · 60 marks · CS220 (Credit 2022) · answer six of seven questions, 10 marks each · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
   "note": "Transcribed word for word from two photos of the same paper. No key exists; solved from the lectures, numbers checked by script. The memory picture is written out as a small table.",
   "sections": [
    {
     "title": "Question 1 · Differentiate between",
     "marks": "10 marks (5 each)",
     "items": [
      {
       "type": "written",
       "q": "a. input-output (I/O) and data communications.",
       "ans": "<b>Input-output (I/O):</b> data are received from or delivered to a device that is <b>directly connected</b> to the computer. The device is called a peripheral, e.g. keyboard, printer ‡.<br><b>Data communications:</b> data are moved over <b>longer distances</b>, to or from a <b>remote device</b>, e.g. through a modem or a network card ‡.<br><b>Common point:</b> both belong to the data movement function of the computer, moving data between itself and the outside world (L1, Functional view)."
      },
      {
       "type": "written",
       "q": "b. DRAM and SRAM.",
       "ans": "<b>DRAM (dynamic) against SRAM (static)</b> (L5, Dynamic RAM / Static RAM):<br>1. <b>DRAM:</b> Bits stored as charge in capacitors. <b>SRAM:</b> Bits stored as on/off switches (flip-flops).<br>2. <b>DRAM:</b> Charges leak. <b>SRAM:</b> No charges to leak.<br>3. <b>DRAM:</b> Needs refreshing even when powered, so it needs refresh circuits. <b>SRAM:</b> No refreshing needed when powered, no refresh circuits.<br>4. <b>DRAM:</b> Simpler construction. <b>SRAM:</b> More complex construction.<br>5. <b>DRAM:</b> Smaller per bit (more dense). <b>SRAM:</b> Larger per bit.<br>6. <b>DRAM:</b> Less expensive. <b>SRAM:</b> More expensive.<br>7. <b>DRAM:</b> Slower. <b>SRAM:</b> Faster.<br>8. <b>DRAM:</b> Used for main memory. <b>SRAM:</b> Used for cache.<br>9. <b>DRAM:</b> Essentially analogue: the level of charge determines the value. <b>SRAM:</b> Digital: uses flip-flops.<br><b>Common point:</b> both are volatile, power is needed to preserve the data."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "2. Draw the flowchart of IAS operations.",
       "ans": "<b>Flowchart</b> (L2, Flowchart of IAS operation):<pre>Start\n  |\nNext instruction in IBR?\n  |\n  +-Yes: (no memory access)\n  |   IR  = IBR(0:7)\n  |   MAR = IBR(8:19)\n  |   PC  = PC + 1\n  |\n  +-No:\n      MAR = PC\n      MBR = M(MAR)\n      Left instruction required?\n        +-No:\n        |   IR  = MBR(20:27)\n        |   MAR = MBR(28:39)\n        |   PC  = PC + 1\n        +-Yes:\n            IBR = MBR(20:39)\n            IR  = MBR(0:7)\n            MAR = MBR(8:19)\n--------- end of fetch ---------\nDecode the instruction in IR\n  +-AC = M(X):\n  |   MBR = M(MAR)\n  |   AC  = MBR\n  +-Go to M(X, 0:19):\n  |   PC  = MAR\n  +-If AC > 0 go to M(X, 0:19):\n  |   Is AC > 0?  Yes: PC = MAR\n  |               No: do nothing\n  +-AC = AC + M(X):\n      MBR = M(MAR)\n      AC  = AC + MBR\n-------- end of execute --------\nGo back to the first question</pre>M(X) = contents of the memory location whose address is X; (i:j) = bits i through j.<br><b>Description:</b><br>• One 40-bit word holds two instructions, left (bits 0 to 19) and right (bits 20 to 39). Each is an 8-bit opcode and a 12-bit address.<br>• <b>Fetch cycle:</b> if the next instruction is already in the IBR, no memory access is needed: its opcode goes to IR and its address to MAR. Otherwise PC goes to MAR and the word is read into MBR.<br>• If the left instruction is required, the right one is kept in the IBR, and the left one goes to IR and MAR. The PC is not incremented yet, because the right half of the same word is still waiting.<br>• If only the right instruction is needed (or it came from the IBR), PC is incremented to the next word.<br>• <b>Execution cycle:</b> the control circuitry decodes the opcode in IR and does the operation: load, jump, conditional jump or add. Then the cycle repeats."
      }
     ]
    },
    {
     "title": "Question 3 · Draw and describe the following addressing modes",
     "marks": "10 marks (5 each)",
     "items": [
      {
       "type": "written",
       "q": "a. Direct.",
       "ans": "<b>Direct addressing</b><pre>Instruction\n+--------+-----------+\n| Opcode | Address A |\n+--------+-----------+\n               |\n               v    Memory\n               A: [ Operand ]</pre>• The address field contains the address of the operand: EA = A.<br>• Example: ADD A looks in memory at address A for the operand and adds it to the accumulator.<br>• A single memory reference to access data.<br>• No additional calculations to work out the effective address.<br>• Limited address space.<br>(L4, Addressing modes)"
      },
      {
       "type": "written",
       "q": "b. Indirect.",
       "ans": "<b>Indirect addressing</b><pre>Instruction\n+--------+-----------+\n| Opcode | Address A |\n+--------+-----------+\n               |\n               v    Memory\n         A: [ Pointer to operand ]\n               |\n               v\n              [ Operand ]</pre>• The memory cell pointed to by the address field contains the address of (pointer to) the operand: EA = (A).<br>• Example: ADD (A) adds the contents of the cell pointed to by the contents of A to the accumulator.<br>• Large address space: 2<sup>n</sup>, where n = word length.<br>• May be nested, multilevel, cascaded, e.g. EA = (((A))).<br>• Multiple memory accesses to find the operand, hence slower.<br>(L4, Addressing modes)"
      }
     ]
    },
    {
     "title": "Question 4",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "4. Draw and describe in detail the associative mapping between memory and cache.",
       "ans": "<b>Idea:</b> a main memory block can load into any line of the cache.<pre>                 cache memory\n                +-----+-------+ L0\none block  ---> | tag | block |\nof main    ---> |  :  |   :   |\nmemory     ---> | tag | block |\n                +-----+-------+ Lm-1</pre><b>Address structure</b> (24-bit address):<pre>|    Tag 22 bits    | Word 2 bits |</pre>• The memory address is interpreted as tag and word only; there is no line field.<br>• The tag uniquely identifies the block of memory.<br>• The 22-bit tag is stored with each 32-bit block of data in the line.<br><b>Cache organization:</b><pre>address: [    Tag    | Word ]\n              |          |\n   tags of ALL lines     |\n              |          |\n              v          |\n           Compare       |\n           |     |       |\n        match  no match  |\n         hit     miss    |\n          |        |     |\n    word from   block from\n    cache line  main memory</pre>The cache control logic must examine every line's tag for a match at the same time, so the searching gets expensive.<br><b>Example:</b> address 16339C hex = 0001 0110 0011 0011 1001 1100. The leftmost 22 bits are 00 0101 1000 1100 1110 0111 = tag <b>058CE7</b>, and the word is 00.<br><b>Summary:</b><br>• Address length = (s + w) bits; block size = line size = 2<sup>w</sup> words or bytes.<br>• Blocks in main memory = 2<sup>s</sup>; number of lines in cache = undetermined; tag = s bits.<br><b>Replacement algorithms</b> (needed because any line may be chosen): first in first out (FIFO), least recently used (LRU), fewest hits, random.<br><b>Pros:</b> flexible, a block is not tied to one line, so two blocks do not fight for one place ‡.<br><b>Cons:</b> every tag must be compared, so the search is complex and expensive (L6, Associative mapping)."
      }
     ]
    },
    {
     "title": "Question 5",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "5. Draw and describe the interrupt driven technique for input a block of data.",
       "ans": "<b>Flowchart</b> (L8, Three techniques for input of a block of data):<pre>+->Issue read command\n|  to I/O module (CPU -> I/O)\n|    - - -> CPU does something else\n|\n|  &lt;- - - Interrupt\n|  Read status of I/O module\n|    |             (I/O -> CPU)\n|  Check status --Error--> error\n|    |                 condition\n|  Ready\n|    |\n|  Read word from I/O module\n|    |             (I/O -> CPU)\n|  Write word into memory\n|    |          (CPU -> memory)\n+No- Done?\n     |\n    Yes\n     |\n  Next instruction</pre><b>Description:</b><br>• It overcomes the CPU waiting of programmed I/O: no repeated CPU checking of the device, because the I/O module interrupts when it is ready.<br>• The CPU issues a read command, and the I/O module gets the data from the peripheral while the CPU does other work.<br>• The I/O module interrupts the CPU. The CPU checks for an interrupt at the end of each instruction cycle.<br>• If interrupted, it saves the context (registers) and processes the interrupt: it requests the data, the I/O module transfers it, and the CPU stores it in memory.<br>• This is repeated for every word until the block is done.<br>• <b>Multiple interrupts:</b> each interrupt line has a priority, and higher priority lines can interrupt lower priority lines.<br>• <b>Drawback:</b> the CPU is still tied up in managing the transfer and the transfer rate is limited; DMA solves this."
      }
     ]
    },
    {
     "title": "Question 6",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "6. Draw the flowchart, block diagram, and the execution for unsigned binary multiplication of 13 by 13.",
       "ans": "<b>Block diagram</b> (L9, slide 9):<pre>   Multiplicand M (Mn-1 .. M0)\n            |\n            v\n +--> n-bit adder &lt;-Add- Shift and\n |     |    |            add control\n |  carry   |             ^     |\n |     v    v             |     |\n |     C -> A (An-1..A0) -> Q   |\n |          |        (Qn-1..Q0) |\n +----------+             |     |\n              Q0 to control     |\n   shift right goes to C, A, Q &lt;+</pre>M holds the multiplicand, Q the multiplier, A starts at 0 and C is the 1-bit carry of the adder. The control logic reads Q0: if it is 1 it orders an add, and then it always orders a shift right of C, A and Q.<br><b>Flowchart</b> (L9, slide 11):<pre>          START\n            |\n  C, A = 0\n  M = multiplicand\n  Q = multiplier\n  Count = n\n            |\n   +------->|\n   |    Q0 = 1 ?\n   |    |      |\n   |   No     Yes\n   |    |      |\n   |    |   C,A = A + M\n   |    |      |\n   |  Shift right C, A, Q\n   |  Count = Count - 1\n   |        |\n   +--No-- Count = 0 ?\n            |\n           Yes\n            |\n   END (product in A, Q)</pre><b>Execution:</b> M = 13 = 1101, Q = 13 = 1101, n = 4 bits, so Count = 4 cycles.<pre>C  A     Q     M     step\n0  0000  1101  1101  initial\n0  1101  1101  1101  1: add\n0  0110  1110  1101  1: shift\n0  0011  0111  1101  2: shift\n1  0000  0111  1101  3: add\n0  1000  0011  1101  3: shift\n1  0101  0011  1101  4: add\n0  1010  1001  1101  4: shift</pre>Cycle 1: Q0 = 1, add M to A, then shift C, A, Q right.<br>Cycle 2: Q0 = 0, no add, only shift right.<br>Cycle 3: Q0 = 1, add M to A, then shift C, A, Q right.<br>Cycle 4: Q0 = 1, add M to A, then shift C, A, Q right.<br><b>Product</b> in A, Q = 1010 1001 = 169. Check: 13 × 13 = 169."
      }
     ]
    },
    {
     "title": "Question 7",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "7. Execute the next steps to fetch and execute the addresses 706 and 707 after the execution of the address 705.<pre>Memory          CPU registers\n705: 1740       PC = 705\n706: 5741       AC = (empty)\n707: 2740       IR = 1740\n ...\n740: 000C\n741: 0005\nStep 1</pre>Partial list of opcodes: 0001 Load AC from memory, 0010 Store AC to memory, 0101 Add to AC from memory.",
       "ans": "The first hex digit of an instruction is the opcode (1 = 0001 load, 5 = 0101 add, 2 = 0010 store) and the other three digits are the address (L3, Example of program execution). All values are hexadecimal.<pre>step PC   AC    IR    740   741\n1    705  ----  1740  000C  0005\n2    706  000C  1740  000C  0005\n3    706  000C  5741  000C  0005\n4    707  0011  5741  000C  0005\n5    707  0011  2740  000C  0005\n6    708  0011  2740  0011  0005</pre><b>Step 1</b> (given): PC = 705, the instruction 1740 is fetched into IR.<br><b>Step 2:</b> opcode 1: AC is loaded from 740, AC = 000C. PC is now 706.<br><b>Step 3:</b> fetch 706: IR = 5741.<br><b>Step 4:</b> opcode 5: AC = 000C + 0005 = <b>0011</b>. PC = 707.<br><b>Step 5:</b> fetch 707: IR = 2740.<br><b>Step 6:</b> opcode 2: AC is stored in 740, so location 740 = <b>0011</b>. PC = 708.<br>Location 741 stays 0005. In the exam draw one box (memory + PC, AC, IR) for each step.<br><b>Trap:</b> C is 12 in decimal, so C + 5 = 17 decimal = 11 hexadecimal. Writing 0017 is wrong, because the memory is in hexadecimal."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 (second term)",
   "meta": "Second term 2023/2024 · 2 hours · 50 marks · IT310 (Credit 2018), Computer Architecture & Organization · third level CS · answer five of seven questions, 10 marks each · Dr. Ahmed Ibrahim, Dr. Lamia Hassaan",
   "note": "Transcribed word for word from a clear photo. The same course under its older code IT310, by the same doctors. No key exists; solved from the lectures, numbers checked by script. The program execution problem is the one of Midterm 2023/2024 Model A, whose official answer exists and gives the same result.",
   "sections": [
    {
     "title": "Question 1 · Describe each of the following",
     "marks": "10 marks (5 each)",
     "items": [
      {
       "type": "written",
       "q": "a. What are the four main components of any general-purpose computer?",
       "ans": "The components of the stored program (Von Neumann / IAS) computer (L2):<br>1. <b>Main memory</b>, storing instructions and data.<br>2. <b>Arithmetic and logic unit (ALU)</b>, capable of operating on binary data.<br>3. <b>Control unit</b>, which interprets and executes the instructions from memory.<br>4. <b>Input and output equipment</b>, operated by the control unit.<br>This is a review question of Chapter 2, so this is the expected list. Chapter 1 cuts the computer differently (CPU, main memory, I/O, system interconnection), which answers \"main structural components of a computer\"."
      },
      {
       "type": "written",
       "q": "b. What are the differences among ROM, PROM, and EPROM?",
       "ans": "<b>Common point:</b> all are non-volatile. The differences (L5, Types of ROM and Semiconductor memory types):<br><b>ROM:</b> written during manufacture (masks), very expensive for small runs; read-only, erasure not possible.<br><b>PROM:</b> programmable once, electrically, and needs special equipment to program; read-only after that, erasure not possible.<br><b>EPROM:</b> erasable programmable; erased by UV (ultraviolet) light for the whole chip, then written electrically again; read-mostly.<pre>type   erase            write\nROM    not possible     masks\nPROM   not possible     electrically\nEPROM  UV, chip-level   electrically</pre>"
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "2. Describe in details the Direct Mapping in the Cache Memory",
       "ans": "<b>Idea:</b> each block of main memory maps to only one possible cache line.<pre>i = j modulo m</pre>i = cache line number, j = main memory block number, m = number of lines in the cache. Example with 8 lines: block 19 goes to 19 mod 8 = line 3. Blocks 3, 11, 19 and 27 all map to line 3.<br><b>Address structure</b> (16 MB memory, 64 KB cache, 4-byte blocks, 24-bit address):<pre>| Tag s-r | Line r  | Word w |\n| 8 bits  | 14 bits | 2 bits |</pre>• The word bits (least significant) identify one word within the block.<br>• The line bits choose the cache line.<br>• The tag tells which of the blocks that share this line is stored now. No two blocks of the same line have the same tag.<br><b>Cache organization:</b><pre>address: [ Tag | Line | Word ]\n            |     |      |\n            |     v      |\n            |  line L: [tag|data]\n            |     |         |\n            +->Compare      |\n              |     |    word chosen\n           match  no match\n            hit     miss\n             |        |\n        word from   block from\n        cache       main memory</pre>The line field finds the line, then its stored tag is compared with the tag of the address.<br><b>Summary:</b><br>• Address length = (s + w) bits; block size = line size = 2<sup>w</sup> words or bytes.<br>• Blocks in main memory = 2<sup>s</sup>; lines in cache = m = 2<sup>r</sup>; tag = (s - r) bits.<br><b>Replacement:</b> no choice, each block maps to one line, so replace that line.<br><b>Pros:</b> simple and inexpensive.<br><b>Cons:</b> fixed location for a given block. If a program accesses two blocks that map to the same line repeatedly, cache misses are very high (L6, Direct mapping)."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "3. Explain briefly three of the RAID levels.",
       "ans": "<b>RAID</b> = Redundant Arrays of Independent Disks: a set of physical disks viewed as a single logical drive by the O/S, with the data distributed across them. Any three levels are enough; these are three easy ones (L7, RAID).<br><b>RAID 0 (non-redundant):</b><br>• No redundancy; data striped across all disks, round robin.<br>• Increases speed: disks seek in parallel, so the I/O transfer time is reduced.<br>• If one disk fails its data is lost.<br><b>RAID 1 (mirrored disks):</b><br>• Data is striped, with 2 copies of each stripe on separate disks (2N disks).<br>• Read from either, write to both.<br>• Recovery is simple: swap the faulty disk and re-mirror, no down time.<br>• Expensive, so usually used only for highly critical data.<br><b>RAID 5 (block-level distributed parity):</b><br>• Like RAID 4 (each disk works independently, large stripes), needs N + 1 disks.<br>• The parity is striped across all disks, round robin.<br>• This avoids the RAID 4 bottleneck at the parity disk.<br>• Commonly used in network servers.<br><b>Others you could choose:</b> RAID 2 Hamming code, multiple parity disks (expensive, not used); RAID 3 one parity disk, bit-interleaved, very high transfer rates; RAID 4 one parity disk with large stripes; RAID 6 two parity calculations, N + 2 disks, three disks must fail for data loss."
      }
     ]
    },
    {
     "title": "Question 4 · Draw and describe the following addressing modes",
     "marks": "10 marks (5 each)",
     "items": [
      {
       "type": "written",
       "q": "a. Direct",
       "ans": "<b>Direct addressing</b><pre>Instruction\n+--------+-----------+\n| Opcode | Address A |\n+--------+-----------+\n               |\n               v    Memory\n               A: [ Operand ]</pre>• The address field contains the address of the operand: EA = A.<br>• Example: ADD A looks in memory at address A for the operand and adds it to the accumulator.<br>• A single memory reference to access data.<br>• No additional calculations to work out the effective address.<br>• Limited address space.<br>(L4, Addressing modes)"
      },
      {
       "type": "written",
       "q": "b. Register Indirect",
       "ans": "<b>Register indirect addressing</b><pre>Instruction\n+--------+--------------------+\n| Opcode | Register address R |\n+--------+--------------------+\n               |\n               v    Registers\n         R: [ Pointer to operand ]\n               |\n               v    Memory\n              [ Operand ]</pre>• The operand is in the memory cell pointed to by the contents of register R: EA = (R).<br>• It is an indirect addressing, but the pointer is in a register.<br>• Large address space (2<sup>n</sup>).<br>• One fewer memory access than indirect addressing.<br>(L4, Addressing modes)"
      }
     ]
    },
    {
     "title": "Question 5",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "5. List the three techniques for performing I/O and describe the Programmed I/O technique.",
       "ans": "<b>The three techniques:</b> 1. Programmed I/O. 2. Interrupt-driven I/O. 3. Direct memory access (DMA).<br><b>Programmed I/O</b> (L8):<br>• The CPU has direct control over I/O: sensing status, read/write commands, transferring data.<br>• The CPU requests the I/O operation, and the I/O module performs it and sets the status bits.<br>• The CPU checks the status bits periodically. The I/O module does not inform the CPU directly and does not interrupt it.<br>• The CPU may wait or come back later. It waits for the module to complete the operation, which wastes CPU time.<br><b>Flowchart for input of a block of data:</b><pre>+-->Issue read command\n|   to I/O module (CPU -> I/O)\n|     |\n| +-->Read status of I/O module\n| |   |            (I/O -> CPU)\n| +-- Check status --Error-->\n| not |              condition\n|ready Ready\n|     |\n|   Read word from I/O module\n|     |            (I/O -> CPU)\n|   Write word into memory\n|     |         (CPU -> memory)\n+-No- Done?\n      |\n     Yes\n      |\n   Next instruction</pre>"
      }
     ]
    },
    {
     "title": "Question 6",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "6. Draw the Flowchart and the Execution for Unsigned Binary Multiplication of 9 by 9.",
       "ans": "<b>Flowchart</b> (L9, slide 11):<pre>          START\n            |\n  C, A = 0\n  M = multiplicand\n  Q = multiplier\n  Count = n\n            |\n   +------->|\n   |    Q0 = 1 ?\n   |    |      |\n   |   No     Yes\n   |    |      |\n   |    |   C,A = A + M\n   |    |      |\n   |  Shift right C, A, Q\n   |  Count = Count - 1\n   |        |\n   +--No-- Count = 0 ?\n            |\n           Yes\n            |\n   END (product in A, Q)</pre><b>Execution:</b> M = 9 = 1001, Q = 9 = 1001, n = 4 bits, so Count = 4 cycles.<pre>C  A     Q     M     step\n0  0000  1001  1001  initial\n0  1001  1001  1001  1: add\n0  0100  1100  1001  1: shift\n0  0010  0110  1001  2: shift\n0  0001  0011  1001  3: shift\n0  1010  0011  1001  4: add\n0  0101  0001  1001  4: shift</pre>Cycle 1: Q0 = 1, add M to A, then shift C, A, Q right.<br>Cycle 2: Q0 = 0, no add, only shift right.<br>Cycle 3: Q0 = 0, no add, only shift right.<br>Cycle 4: Q0 = 1, add M to A, then shift C, A, Q right.<br><b>Product</b> in A, Q = 0101 0001 = 81. Check: 9 × 9 = 81."
      }
     ]
    },
    {
     "title": "Question 7",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "7. Execute the next steps to fetch and execute the addresses 301 and 302 after the execution of the address 300.<pre>Memory          CPU registers\n300: 1940       PC = 300\n301: 5941       AC = (empty)\n302: 2940       IR = 1940\n ...\n940: 0002\n941: 0006\nStep 1</pre>Partial list of opcodes: 0001 Load AC from memory, 0010 Store AC to memory, 0101 Add to AC from memory.",
       "ans": "The first hex digit of an instruction is the opcode (1 = 0001 load, 5 = 0101 add, 2 = 0010 store) and the other three digits are the address (L3, Example of program execution). All values are hexadecimal.<pre>step PC   AC    IR    940   941\n1    300  ----  1940  0002  0006\n2    301  0002  1940  0002  0006\n3    301  0002  5941  0002  0006\n4    302  0008  5941  0002  0006\n5    302  0008  2940  0002  0006\n6    303  0008  2940  0008  0006</pre><b>Step 1</b> (given): PC = 300, the instruction 1940 is fetched into IR.<br><b>Step 2:</b> opcode 1: AC is loaded from 940, AC = 0002. PC is now 301.<br><b>Step 3:</b> fetch 301: IR = 5941.<br><b>Step 4:</b> opcode 5: AC = 0002 + 0006 = <b>0008</b>. PC = 302.<br><b>Step 5:</b> fetch 302: IR = 2940.<br><b>Step 6:</b> opcode 2: AC is stored in 940, so location 940 = <b>0008</b>. PC = 303.<br>Location 941 stays 0006. In the exam draw one box (memory + PC, AC, IR) for each step."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 (first term)",
   "meta": "First term 2023/2024 · 2 hours · 60 marks · CS220 (Credit 2022) · answer two of three questions, 30 marks each · Dr. Ahmed Ibrahim, Dr. Lamia Hassaan",
   "note": "Transcribed word for word from a readable photo. No key exists; solved from the lectures, numbers checked by script. In the third question the order of 9 and 11 is taken as multiplicand by multiplier, as in the lecture example 11 by 13.",
   "sections": [
    {
     "title": "First Question",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "a. What, in general terms, is the distinction between computer structure and computer function? (5 Marks)",
       "ans": "<b>Structure</b> is the way in which the components relate to each other.<br><b>Function</b> is the operation of each individual component as part of the structure.<br>The computer is a set of layers of interrelated subsystems, and at each level the designer is concerned with both.<br><b>Main structural components:</b> CPU, main memory, I/O, system interconnection.<br><b>Basic functions:</b> data processing, data storage, data movement (input/output and data communications), and control of these functions (L1, Structure and function)."
      },
      {
       "type": "written",
       "q": "b. Explain the Fetch cycle and the Execute cycle? (5 Marks)",
       "ans": "<b>Fetch cycle:</b><br>• Program Counter (PC) holds the address of the next instruction to fetch.<br>• The processor fetches the instruction from the memory location pointed to by PC.<br>• Increment PC, unless told otherwise.<br>• The instruction is loaded into the Instruction Register (IR).<br>• The processor interprets the instruction and performs the required actions.<br><b>Execute cycle</b>, the required action is one of:<br>• <b>Processor-memory:</b> data transfer between CPU and main memory.<br>• <b>Processor I/O:</b> data transfer between CPU and I/O module.<br>• <b>Data processing:</b> some arithmetic or logical operation on data.<br>• <b>Control:</b> an instruction may specify that the sequence of execution be altered, e.g. jump. Example: the instruction at 149 says that the next one is at 182, so PC is set to 182 instead of 150.<br>• <b>Combination</b> of the above.<pre>START -> Fetch next instruction\n             |         ^\n             v         |\n         Execute instruction\n             |\n            HALT</pre>(L3, Instruction cycle)"
      },
      {
       "type": "written",
       "q": "c. With respect to Disk Velocity explain the differences between a Constant Angular Velocity (CAV) and Constant Linear Velocity (CLV) (10 Marks)",
       "ans": "<b>CAV, constant angular velocity</b> (the disk always turns at one speed):<br>• Gives pie-shaped sectors and concentric tracks.<br>• Individual tracks and sectors are addressable: move the head to the given track and wait for the given sector.<br>• Waste of space on the outer tracks, so lower data density.<br><b>CLV, constant linear velocity</b> (the surface always passes under the head at one speed):<br>• The disk rotates more slowly for accesses near the outer edge than for those near the center.<br>• So the capacity of a track and the rotational delay both increase for positions nearer the outer edge.<br>• Better use of the outer tracks, but more complex circuitry.<br><b>Zones:</b> to increase the capacity the disk is divided into zones, and each zone has a fixed number of bits per track (L7, Disk velocity)."
      },
      {
       "type": "written",
       "q": "d. Describe the techniques of performing I/O (Programmed I/O, Interrupt-driven I/O, and Direct memory access (10 Marks)",
       "ans": "1. <b>Programmed I/O:</b> the CPU has direct control over I/O: sensing status, read/write commands and transferring data. The CPU waits for the I/O module to complete the operation, and this wastes CPU time.<br>2. <b>Interrupt-driven I/O:</b> the CPU issues the read command and does other work. The I/O module interrupts when it is ready, then the CPU requests the data and the module transfers it. No waiting and no repeated checking of the device, but the CPU still moves every word.<br>3. <b>Direct memory access (DMA):</b> an additional module (hardware) on the bus takes over from the CPU for I/O. The CPU gives it read/write, the device address, the starting address of the memory block and the amount of data, then carries on with other work. The DMA controller deals with the transfer and sends an interrupt when finished.<br><b>Comparison:</b> in the first two the I/O transfer rate is limited and the CPU is tied up in managing the transfer; DMA is the answer. In programmed I/O the CPU checks the status itself, in the other two it is told by an interrupt: after every word with interrupt-driven I/O, after the whole block with DMA (L8, Input output techniques)."
      }
     ]
    },
    {
     "title": "Second Question",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "a. Differentiate between Vacuum tubes and transistors. (5 Marks)",
       "ans": "<b>Vacuum tubes</b> (first generation, 1946 to 1957):<br>• A grid regulates the flow of electrons from the cathode.<br>• Large, heavy, a lot of heat and power. The ENIAC had 18,000 tubes: 30 tons, 15,000 square feet, 140 KW.<br>• More expensive; tubes went bad and had to be replaced.<br><b>Transistors</b> (second generation, 1958 to 1964):<br>• Invented 1947 at Bell Labs, and replaced vacuum tubes.<br>• Smaller, cheaper, less heat.<br>• Solid state device, made from silicon (sand).<br>• Allowed more complex ALU and control units, high-level programming languages and system software. Example: IBM 7000.<br>(L2, First and Second generation)"
      },
      {
       "type": "written",
       "q": "b. What are the differences among ROM, PROM, EPROM, and flash memory? (5 Marks)",
       "ans": "<b>Common point:</b> all are non-volatile. The differences (L5, Types of ROM and Semiconductor memory types):<br><b>ROM:</b> written during manufacture (masks), very expensive for small runs; read-only, erasure not possible.<br><b>PROM:</b> programmable once, electrically, and needs special equipment to program; read-only after that, erasure not possible.<br><b>EPROM:</b> erasable programmable; erased by UV (ultraviolet) light for the whole chip, then written electrically again; read-mostly.<br><b>Flash memory:</b> erased electrically, at block level, then written electrically; read-mostly. (One slide says \"erase whole memory electrically\", the table says \"electrically, block-level\": give the table's wording.)<pre>type   erase            write\nROM    not possible     masks\nPROM   not possible     electrically\nEPROM  UV, chip-level   electrically\nFlash  electrically,    electrically\n       block-level</pre>"
      },
      {
       "type": "written",
       "q": "c. Describe and draw each of the following addressing modes:<br>• Immediate Addressing<br>• Indirect Addressing<br>• Register Addressing (10 Marks)",
       "ans": "<b>Immediate addressing</b><pre>Instruction\n+--------+-----------+\n| Opcode |  Operand  |\n+--------+-----------+</pre>• The operand is part of the instruction: operand = address field.<br>• Example: ADD 5 adds 5 to the contents of the accumulator; 5 is the operand.<br>• No memory reference to fetch data, so it is fast.<br>• Limited range: the number must fit in the address field.<br><b>Indirect addressing</b><pre>Instruction\n+--------+-----------+\n| Opcode | Address A |\n+--------+-----------+\n               |\n               v    Memory\n         A: [ Pointer to operand ]\n               |\n               v\n              [ Operand ]</pre>• The memory cell pointed to by the address field contains the address of (pointer to) the operand: EA = (A).<br>• Example: ADD (A) adds the contents of the cell pointed to by the contents of A to the accumulator.<br>• Large address space: 2<sup>n</sup>, where n = word length.<br>• May be nested, multilevel, cascaded, e.g. EA = (((A))).<br>• Multiple memory accesses to find the operand, hence slower.<br><b>Register addressing</b><pre>Instruction\n+--------+--------------------+\n| Opcode | Register address R |\n+--------+--------------------+\n               |\n               v    Registers\n               R: [ Operand ]</pre>• The operand is held in the register named in the address field: EA = R.<br>• Limited number of registers, so a very small address field: shorter instructions and faster instruction fetch.<br>• No memory access, so very fast execution.<br>• Very limited address space.<br>• Multiple registers help performance, but this requires good assembly programming or compiler writing.<br>(L4, Addressing modes)"
      },
      {
       "type": "written",
       "q": "d. Briefly describe three types of RAID levels. (10 Marks)",
       "ans": "<b>RAID</b> = Redundant Arrays of Independent Disks: a set of physical disks viewed as a single logical drive by the O/S, with the data distributed across them. Any three levels are enough; these are three easy ones (L7, RAID).<br><b>RAID 0 (non-redundant):</b><br>• No redundancy; data striped across all disks, round robin.<br>• Increases speed: disks seek in parallel, so the I/O transfer time is reduced.<br>• If one disk fails its data is lost.<br><b>RAID 1 (mirrored disks):</b><br>• Data is striped, with 2 copies of each stripe on separate disks (2N disks).<br>• Read from either, write to both.<br>• Recovery is simple: swap the faulty disk and re-mirror, no down time.<br>• Expensive, so usually used only for highly critical data.<br><b>RAID 5 (block-level distributed parity):</b><br>• Like RAID 4 (each disk works independently, large stripes), needs N + 1 disks.<br>• The parity is striped across all disks, round robin.<br>• This avoids the RAID 4 bottleneck at the parity disk.<br>• Commonly used in network servers.<br><b>Others you could choose:</b> RAID 2 Hamming code, multiple parity disks (expensive, not used); RAID 3 one parity disk, bit-interleaved, very high transfer rates; RAID 4 one parity disk with large stripes; RAID 6 two parity calculations, N + 2 disks, three disks must fail for data loss."
      }
     ]
    },
    {
     "title": "Third Question",
     "marks": "30 marks",
     "items": [
      {
       "type": "written",
       "q": "a. Differentiate between Dynamic RAM and Static RAM (5 Marks)",
       "ans": "<b>DRAM (dynamic) against SRAM (static)</b> (L5, Dynamic RAM / Static RAM):<br>1. <b>DRAM:</b> Bits stored as charge in capacitors. <b>SRAM:</b> Bits stored as on/off switches (flip-flops).<br>2. <b>DRAM:</b> Charges leak. <b>SRAM:</b> No charges to leak.<br>3. <b>DRAM:</b> Needs refreshing even when powered, so it needs refresh circuits. <b>SRAM:</b> No refreshing needed when powered, no refresh circuits.<br>4. <b>DRAM:</b> Simpler construction. <b>SRAM:</b> More complex construction.<br>5. <b>DRAM:</b> Smaller per bit (more dense). <b>SRAM:</b> Larger per bit.<br>6. <b>DRAM:</b> Less expensive. <b>SRAM:</b> More expensive.<br>7. <b>DRAM:</b> Slower. <b>SRAM:</b> Faster.<br>8. <b>DRAM:</b> Used for main memory. <b>SRAM:</b> Used for cache.<br>9. <b>DRAM:</b> Essentially analogue: the level of charge determines the value. <b>SRAM:</b> Digital: uses flip-flops.<br><b>Common point:</b> both are volatile, power is needed to preserve the data."
      },
      {
       "type": "written",
       "q": "b. Draw and Describe the Flowchart of IAS Operation (5 Marks)",
       "ans": "<b>Flowchart</b> (L2, Flowchart of IAS operation):<pre>Start\n  |\nNext instruction in IBR?\n  |\n  +-Yes: (no memory access)\n  |   IR  = IBR(0:7)\n  |   MAR = IBR(8:19)\n  |   PC  = PC + 1\n  |\n  +-No:\n      MAR = PC\n      MBR = M(MAR)\n      Left instruction required?\n        +-No:\n        |   IR  = MBR(20:27)\n        |   MAR = MBR(28:39)\n        |   PC  = PC + 1\n        +-Yes:\n            IBR = MBR(20:39)\n            IR  = MBR(0:7)\n            MAR = MBR(8:19)\n--------- end of fetch ---------\nDecode the instruction in IR\n  +-AC = M(X):\n  |   MBR = M(MAR)\n  |   AC  = MBR\n  +-Go to M(X, 0:19):\n  |   PC  = MAR\n  +-If AC > 0 go to M(X, 0:19):\n  |   Is AC > 0?  Yes: PC = MAR\n  |               No: do nothing\n  +-AC = AC + M(X):\n      MBR = M(MAR)\n      AC  = AC + MBR\n-------- end of execute --------\nGo back to the first question</pre>M(X) = contents of the memory location whose address is X; (i:j) = bits i through j.<br><b>Description:</b><br>• One 40-bit word holds two instructions, left (bits 0 to 19) and right (bits 20 to 39). Each is an 8-bit opcode and a 12-bit address.<br>• <b>Fetch cycle:</b> if the next instruction is already in the IBR, no memory access is needed: its opcode goes to IR and its address to MAR. Otherwise PC goes to MAR and the word is read into MBR.<br>• If the left instruction is required, the right one is kept in the IBR, and the left one goes to IR and MAR. The PC is not incremented yet, because the right half of the same word is still waiting.<br>• If only the right instruction is needed (or it came from the IBR), PC is incremented to the next word.<br>• <b>Execution cycle:</b> the control circuitry decodes the opcode in IR and does the operation: load, jump, conditional jump or add. Then the cycle repeats."
      },
      {
       "type": "written",
       "q": "c. What are the differences between direct mapping, associative mapping, and set-associative mapping? (10 Marks)",
       "ans": "<b>1. Direct mapping</b><br>• Each block maps to only one cache line: i = j mod m.<br>• Address = tag 8, line 14, word 2 bits.<br>• One tag to compare; no replacement algorithm.<br>• Simple and inexpensive, but two blocks of the same line cause many misses.<br><b>2. Associative mapping</b><br>• A block can load into any line.<br>• Address = tag 22, word 2 bits.<br>• Every line's tag is compared; needs a replacement algorithm.<br>• Most flexible, but searching gets expensive.<br><b>3. Set-associative mapping</b><br>• The cache is divided into a number of sets, each with a number of lines (k lines = k-way). A block maps to one set, i = j mod (number of sets), and to any line in that set.<br>• Address = tag 9, set 13, word 2 bits (2-way).<br>• Only the k tags of one set are compared; the replacement algorithm chooses inside the set.<br>• A compromise that exhibits the strengths of both and reduces their disadvantages.<br><b>Example</b>, block 19 with 8 cache lines: direct, 19 mod 8 = line 3. 2-way, 4 sets, 19 mod 4 = set 3 (line 6 or 7). Associative, any of the 8 lines.<br>The bit numbers are for the lecture example: 16 MB memory (24-bit address), 64 KB cache, 4-byte blocks (L6)."
      },
      {
       "type": "written",
       "q": "d. Multiply 9 by 11 using Hardware Implementation of Unsigned Binary Multiplication. (10 Marks)",
       "ans": "<b>Block diagram</b> (L9, slide 9):<pre>   Multiplicand M (Mn-1 .. M0)\n            |\n            v\n +--> n-bit adder &lt;-Add- Shift and\n |     |    |            add control\n |  carry   |             ^     |\n |     v    v             |     |\n |     C -> A (An-1..A0) -> Q   |\n |          |        (Qn-1..Q0) |\n +----------+             |     |\n              Q0 to control     |\n   shift right goes to C, A, Q &lt;+</pre>M holds the multiplicand, Q the multiplier, A starts at 0 and C is the 1-bit carry of the adder. The control logic reads Q0: if it is 1 it orders an add, and then it always orders a shift right of C, A and Q.<br><b>Flowchart</b> (L9, slide 11):<pre>          START\n            |\n  C, A = 0\n  M = multiplicand\n  Q = multiplier\n  Count = n\n            |\n   +------->|\n   |    Q0 = 1 ?\n   |    |      |\n   |   No     Yes\n   |    |      |\n   |    |   C,A = A + M\n   |    |      |\n   |  Shift right C, A, Q\n   |  Count = Count - 1\n   |        |\n   +--No-- Count = 0 ?\n            |\n           Yes\n            |\n   END (product in A, Q)</pre><b>Execution:</b> M = 9 = 1001, Q = 11 = 1011, n = 4 bits, so Count = 4 cycles.<pre>C  A     Q     M     step\n0  0000  1011  1001  initial\n0  1001  1011  1001  1: add\n0  0100  1101  1001  1: shift\n0  1101  1101  1001  2: add\n0  0110  1110  1001  2: shift\n0  0011  0111  1001  3: shift\n0  1100  0111  1001  4: add\n0  0110  0011  1001  4: shift</pre>Cycle 1: Q0 = 1, add M to A, then shift C, A, Q right.<br>Cycle 2: Q0 = 1, add M to A, then shift C, A, Q right.<br>Cycle 3: Q0 = 0, no add, only shift right.<br>Cycle 4: Q0 = 1, add M to A, then shift C, A, Q right.<br><b>Product</b> in A, Q = 0110 0011 = 99. Check: 9 × 11 = 99."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2023/2024 · Model A",
   "meta": "2023/2024 · CS220 / IT310 · second and third level CS · first question 3 marks each part, second question 10 marks",
   "note": "Transcribed from the official printed model answer of the doctors (two pages in one scan). The questions and the answers are both printed there, so its wording is what gets the marks; our answers keep that wording and add short explanations from the lectures. Two misprints in it: the memory of Step 2 shows the instructions of Model B (1941, 5940, 2941) by mistake, and the last box is labelled Step 3 instead of the final step.",
   "sections": [
    {
     "title": "The First Question · Describe briefly each of the following",
     "marks": "12 marks (3 each)",
     "items": [
      {
       "type": "written",
       "q": "a. Computer architecture.",
       "ans": "Computer architecture refers to those attributes of a system visible to a programmer, which have a direct impact on the logical execution of a program.<br><b>Architectural attributes include:</b> instruction set, number of bits used for data representation, I/O mechanisms, addressing techniques.<br>Example: is there a multiply instruction? (L1)",
       "key": "Official model answer: attributes of a system visible to a programmer; instruction set, number of bits used for data representation, I/O mechanisms, addressing techniques."
      },
      {
       "type": "written",
       "q": "b. Instruction register (IR) and the Accumulator (AC) of IAS",
       "ans": "<b>Instruction register (IR):</b> contains the 8-bit opcode instruction being executed.<br><b>Accumulator (AC):</b> employed to hold temporarily operands and results of ALU operations. For example, when two 40-bit numbers are multiplied, the most significant 40 bits of the result are in the AC and the least significant in the MQ (L2, Registers of IAS).",
       "key": "Official model answer: IR contains the 8-bit opcode instruction being executed; AC holds temporarily operands and results of ALU operations."
      },
      {
       "type": "written",
       "q": "c. Fetch cycle:",
       "ans": "<b>Fetch cycle:</b><br>• Program Counter (PC) holds the address of the next instruction to fetch.<br>• The processor fetches the instruction from the memory location pointed to by PC.<br>• Increment PC, unless told otherwise.<br>• The instruction is loaded into the Instruction Register (IR).<br>• The processor interprets the instruction and performs the required actions.<br>(L3, Instruction cycle)",
       "key": "Official model answer: the same five points of the lecture."
      },
      {
       "type": "written",
       "q": "d. Direct and register indirect addressing modes.",
       "ans": "<b>Direct addressing</b><pre>Instruction\n+--------+-----------+\n| Opcode | Address A |\n+--------+-----------+\n               |\n               v    Memory\n               A: [ Operand ]</pre>• The address field contains the address of the operand: EA = A.<br>• Example: ADD A looks in memory at address A for the operand and adds it to the accumulator.<br>• A single memory reference to access data.<br>• No additional calculations to work out the effective address.<br>• Limited address space.<br><b>Register indirect addressing</b><pre>Instruction\n+--------+--------------------+\n| Opcode | Register address R |\n+--------+--------------------+\n               |\n               v    Registers\n         R: [ Pointer to operand ]\n               |\n               v    Memory\n              [ Operand ]</pre>• The operand is in the memory cell pointed to by the contents of register R: EA = (R).<br>• It is an indirect addressing, but the pointer is in a register.<br>• Large address space (2<sup>n</sup>).<br>• One fewer memory access than indirect addressing.<br>(L4, Addressing modes)",
       "key": "Official model answer: the points only, without drawings."
      }
     ]
    },
    {
     "title": "The Second Question",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "Execute the next steps to fetch and execute the addresses 301 and 302 after the execution of the address 300. (10 Marks)<pre>Memory          CPU registers\n300: 1940       PC = 300\n301: 5941       AC = (empty)\n302: 2940       IR = 1940\n ...\n940: 0002\n941: 0006\nStep 1</pre>Partial list of opcodes: 0001 Load AC from memory, 0010 Store AC to memory, 0101 Add to AC from memory.",
       "ans": "The first hex digit of an instruction is the opcode (1 = 0001 load, 5 = 0101 add, 2 = 0010 store) and the other three digits are the address (L3, Example of program execution). All values are hexadecimal.<pre>step PC   AC    IR    940   941\n1    300  ----  1940  0002  0006\n2    301  0002  1940  0002  0006\n3    301  0002  5941  0002  0006\n4    302  0008  5941  0002  0006\n5    302  0008  2940  0002  0006\n6    303  0008  2940  0008  0006</pre><b>Step 1</b> (given): PC = 300, the instruction 1940 is fetched into IR.<br><b>Step 2:</b> opcode 1: AC is loaded from 940, AC = 0002. PC is now 301.<br><b>Step 3:</b> fetch 301: IR = 5941.<br><b>Step 4:</b> opcode 5: AC = 0002 + 0006 = <b>0008</b>. PC = 302.<br><b>Step 5:</b> fetch 302: IR = 2940.<br><b>Step 6:</b> opcode 2: AC is stored in 940, so location 940 = <b>0008</b>. PC = 303.<br>Location 941 stays 0006. In the exam draw one box (memory + PC, AC, IR) for each step.",
       "key": "Official model answer: after 300: PC 301, AC 0002; after 301: PC 302, AC 0008; after 302: PC 303, location 940 = 0008. The same as ours. It draws only the five answer boxes and numbers them from Step 1 again, so its Step 1 is our step 2."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2023/2024 · Model B",
   "meta": "2023/2024 · CS220 / IT310 · second and third level CS · first question 3 marks each part, second question 10 marks",
   "note": "Transcribed from the official printed model answer of the doctors (two pages in one scan). The questions and the answers are both printed there, so its wording is what gets the marks; our answers keep that wording and add short explanations from the lectures. One misprint in it: after executing address 300 the IR is drawn as 1940, but the instruction there is 1941. The label of the last box is cut at the edge of the scan.",
   "sections": [
    {
     "title": "The First Question · Describe briefly each of the following",
     "marks": "12 marks (3 each)",
     "items": [
      {
       "type": "written",
       "q": "a. Computer organization:",
       "ans": "Computer organization refers to the operational units and their interconnections that realize the architectural specifications (how the features are implemented).<br><b>Organizational attributes include</b> hardware details, such as control signals, interfaces between the computer and peripherals, and the memory technology used.<br>Example: is there a hardware multiply unit, or is it done by repeated addition? (L1)",
       "key": "Official model answer: operational units and their interconnections that realize the architectural specifications; control signals, interfaces, memory technology."
      },
      {
       "type": "written",
       "q": "b. Memory buffer register (MBR) and Program counter (PC) of IAS",
       "ans": "<b>Memory buffer register (MBR):</b> contains a word to be stored in memory or sent to the I/O unit, or is used to receive a word from memory or from the I/O unit.<br><b>Program counter (PC):</b> contains the address of the next instruction (in the IAS, the next instruction pair) to be fetched from memory (L2, Registers of IAS).",
       "key": "Official model answer: MBR contains a word to be stored in or received from memory or the I/O unit; PC contains the address of the next instruction to be fetched."
      },
      {
       "type": "written",
       "q": "c. Execute cycle:",
       "ans": "<b>Execute cycle</b>, the action is one of:<br>• <b>Processor-memory:</b> data transfer between CPU and main memory.<br>• <b>Processor I/O:</b> data transfer between CPU and I/O module.<br>• <b>Data processing:</b> some arithmetic or logical operation on data.<br>• <b>Control:</b> an instruction may specify that the sequence of execution be altered, e.g. jump. Example: the instruction at 149 says that the next one is at 182, so PC is set to 182 instead of 150.<br>• <b>Combination</b> of the above.<br>(L3, Execute cycle)",
       "key": "Official model answer: processor-memory, processor I/O, data processing, control."
      },
      {
       "type": "written",
       "q": "d. Immediate and Indirect addressing modes",
       "ans": "<b>Immediate addressing</b><pre>Instruction\n+--------+-----------+\n| Opcode |  Operand  |\n+--------+-----------+</pre>• The operand is part of the instruction: operand = address field.<br>• Example: ADD 5 adds 5 to the contents of the accumulator; 5 is the operand.<br>• No memory reference to fetch data, so it is fast.<br>• Limited range: the number must fit in the address field.<br><b>Indirect addressing</b><pre>Instruction\n+--------+-----------+\n| Opcode | Address A |\n+--------+-----------+\n               |\n               v    Memory\n         A: [ Pointer to operand ]\n               |\n               v\n              [ Operand ]</pre>• The memory cell pointed to by the address field contains the address of (pointer to) the operand: EA = (A).<br>• Example: ADD (A) adds the contents of the cell pointed to by the contents of A to the accumulator.<br>• Large address space: 2<sup>n</sup>, where n = word length.<br>• May be nested, multilevel, cascaded, e.g. EA = (((A))).<br>• Multiple memory accesses to find the operand, hence slower.<br>(L4, Addressing modes)",
       "key": "Official model answer: the points only, without drawings."
      }
     ]
    },
    {
     "title": "The Second Question",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "Execute the next steps to fetch and execute the addresses 301 and 302 after the execution of the address 300. (10 Marks)<pre>Memory          CPU registers\n300: 1941       PC = 300\n301: 5940       AC = (empty)\n302: 2941       IR = 1941\n ...\n940: 0004\n941: 0005\nStep 1</pre>Partial list of opcodes: 0001 Load AC from memory, 0010 Store AC to memory, 0101 Add to AC from memory.",
       "ans": "The first hex digit of an instruction is the opcode (1 = 0001 load, 5 = 0101 add, 2 = 0010 store) and the other three digits are the address (L3, Example of program execution). All values are hexadecimal.<pre>step PC   AC    IR    940   941\n1    300  ----  1941  0004  0005\n2    301  0005  1941  0004  0005\n3    301  0005  5940  0004  0005\n4    302  0009  5940  0004  0005\n5    302  0009  2941  0004  0005\n6    303  0009  2941  0004  0009</pre><b>Step 1</b> (given): PC = 300, the instruction 1941 is fetched into IR.<br><b>Step 2:</b> opcode 1: AC is loaded from 941, AC = 0005. PC is now 301.<br><b>Step 3:</b> fetch 301: IR = 5940.<br><b>Step 4:</b> opcode 5: AC = 0005 + 0004 = <b>0009</b>. PC = 302.<br><b>Step 5:</b> fetch 302: IR = 2941.<br><b>Step 6:</b> opcode 2: AC is stored in 941, so location 941 = <b>0009</b>. PC = 303.<br>Location 940 stays 0004. In the exam draw one box (memory + PC, AC, IR) for each step.",
       "key": "Official model answer: after 300: PC 301, AC 0005; after 301: PC 302, AC 0009; after 302: PC 303, location 941 = 0009. The same as ours. It draws only the five answer boxes and numbers them from Step 1 again, so its Step 1 is our step 2."
      }
     ]
    }
   ]
  }
 ]
};
