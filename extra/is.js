// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.is = {
 "1": [
  {
   "q": "A clerk types 5,000 instead of 500. The program works correctly, but the final report is wrong. What does this case show?",
   "o": [
    [
     "Information overload",
     "Overload means too much information to find what matters; here there is one wrong number, not too many numbers."
    ],
    [
     "Garbage in, garbage out",
     "Correct. Inaccurate data was fed into the transformation process, so the information that came out is inaccurate."
    ],
    [
     "A software error",
     "The case says that the program works correctly; the error came from the person who entered the data."
    ],
    [
     "Missing security",
     "Security is about access by unauthorized users; the clerk was allowed to enter the data and made a mistake."
    ]
   ],
   "a": 1
  },
  {
   "q": "The same stock figure is used by a sales representative to close a sale, by a production manager to plan inventory, and by a financial executive to value it. This information is mainly:",
   "o": [
    [
     "verifiable",
     "Verifiable means you can check that it is correct, perhaps from many sources; the case describes many uses, not many checks."
    ],
    [
     "economical",
     "Economical is about balancing the value of information with the cost of producing it, and no cost is mentioned here."
    ],
    [
     "flexible",
     "Correct. Flexible information can be used for a variety of purposes, and this is the inventory example of Table 1.2."
    ],
    [
     "timely",
     "Timely means delivered when it is needed; the case speaks about different users, not about the time of delivery."
    ]
   ],
   "a": 2
  },
  {
   "q": "A trader hears a rumor from an unknown source that oil prices might go up. Which characteristic is most in doubt?",
   "o": [
    [
     "Reliable",
     "Correct. Reliability depends on the collection method or the source, and here the source is unknown."
    ],
    [
     "Relevant",
     "Oil prices matter to a trader, so the information is relevant; the doubt is whether he can trust it."
    ],
    [
     "Simple",
     "The rumor is one short sentence, so it is simple; complexity is not the problem here."
    ],
    [
     "Accessible",
     "The trader heard it easily, so he had access to it; the source is what makes it weak."
    ]
   ],
   "a": 0
  },
  {
   "q": "A company would pay 10,000 pounds to produce a report that can save it only 2,000 pounds. Which characteristic does this report fail?",
   "o": [
    [
     "Complete",
     "Complete is about containing all the important facts; the report may contain them all and still cost too much."
    ],
    [
     "Accurate",
     "Accurate means error free; nothing in the case says that the report has wrong numbers."
    ],
    [
     "Secure",
     "Secure is about unauthorized access; the problem here is the money spent to produce the report."
    ],
    [
     "Economical",
     "Correct. The value (2,000) must be balanced with the cost of producing it (10,000), and here the loss is 8,000 pounds."
    ]
   ],
   "a": 3
  },
  {
   "q": "In Figure 1.2, the transformation process means applying knowledge by:",
   "o": [
    [
     "storing, printing, and deleting data",
     "These are not the words of the figure; storing and printing keep or show data but do not turn it into information."
    ],
    [
     "selecting, organizing, and manipulating data",
     "Correct. These are the three actions in the middle box, between Data and Information."
    ],
    [
     "fetching, decoding, and executing instructions",
     "These are steps of the machine cycle of the CPU, a topic of the hardware chapter."
    ],
    [
     "designing, implementing, and maintaining systems",
     "These are stages of systems development, which builds a system; they do not describe one use of data."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which pair is part of a computer-based information system but is not counted as information technology? ‡",
   "o": [
    [
     "Hardware and software",
     "Both are technology, so they are in IT as well as in the information system."
    ],
    [
     "Databases and networks",
     "Both are technology used to store and move data, so IT includes them too."
    ],
    [
     "People and procedures",
     "Correct. IT is the technology part; the information system adds the people and the procedures that use it."
    ],
    [
     "Software and networks",
     "Software and networks are tools, so they belong to information technology and not only to the system."
    ]
   ],
   "a": 2
  },
  {
   "q": "In a store that sells laptops, which event is an example of feedback?",
   "o": [
    [
     "The salesperson types the product code and the quantity.",
     "This is gathering and capturing raw data, so it is the input activity of the store."
    ],
    [
     "The new stock quantity is saved in the inventory database.",
     "This keeps data in an organized manner for later use, so it is the storage activity."
    ],
    [
     "The report shows falling sales, so the manager lowers the price.",
     "Correct. Information from the system is used to make a change, a corrective reaction to meet the objective."
    ],
    [
     "The system prints a receipt for the customer at the counter.",
     "A receipt is a document produced by the system, so this is the output activity."
    ]
   ],
   "a": 2
  },
  {
   "q": "A shop starts the day with 120 phones, sells 35 and receives 20 new ones. Its system reports the stock at closing. What is the result, and what is it?",
   "o": [
    [
     "105 phones; it is information, produced by processing",
     "Correct. 120 - 35 + 20 = 105. The raw numbers were processed into a figure that helps the manager decide."
    ],
    [
     "105 phones; it is raw data, captured as input",
     "The number is right, but it was calculated from other facts, so it is not a raw fact that was captured."
    ],
    [
     "85 phones; it is information, produced by processing",
     "120 - 35 = 85 forgets the 20 new phones that arrived during the day."
    ],
    [
     "135 phones; it is information, produced by processing",
     "120 + 35 - 20 = 135 reverses the signs: it adds the phones sold and subtracts the phones received."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which statement is true for both an intranet and an extranet?",
   "o": [
    [
     "Anyone in the world can use them freely.",
     "That describes the Internet; an intranet and an extranet are both limited to certain people."
    ],
    [
     "They are used by employees only.",
     "That is true for the intranet, but the extranet is made for selected outsiders such as partners and customers."
    ],
    [
     "They are manual information systems.",
     "Both are computer networks, so they depend on computers and telecommunications and are not manual."
    ],
    [
     "They give access to a company's resources to a limited group.",
     "Correct. The intranet serves people within the organization, and the extranet serves selected outsiders."
    ]
   ],
   "a": 3
  },
  {
   "q": "What does the Internet of Everything (IoE) add to the Internet of Things (IoT)?",
   "o": [
    [
     "People-to-people and people-to-machine connections",
     "Correct. The IoT connects machine to machine; the IoE covers the people as well, so the IoT is only one part of it."
    ],
    [
     "Sensors on physical objects, which the IoT does not have",
     "Sensors on objects are the basis of the IoT itself, so they are not something new in the IoE."
    ],
    [
     "A larger storage space for company databases",
     "Storage size is not what separates the two terms; the difference is in what is connected."
    ],
    [
     "Access for selected outsiders to an intranet",
     "This is the job of an extranet, which is a network of one company, not the IoE."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which of these is <b>not</b> one of the processing actions listed in the lab?",
   "o": [
    [
     "Classify",
     "Classify is in the list: calculate, compare, sort, classify, summarize. So it is a processing action."
    ],
    [
     "Compare",
     "Compare is the second action in the lab list, so it is a processing action."
    ],
    [
     "Summarize",
     "Summarize is the last action in the lab list; it turns many facts into a short result."
    ],
    [
     "Optical scanning",
     "Correct. Optical scanning is under the user interface, which belongs to the input activity."
    ]
   ],
   "a": 3
  },
  {
   "q": "According to the lab, why must feedback be monitored and evaluated?",
   "o": [
    [
     "To transmit information to users by display, paper or audio",
     "This is the description of output, which sends information to users and does not judge the system."
    ],
    [
     "To determine if the system is meeting established performance standards",
     "Correct. This is how the lab explains the control of system performance."
    ],
    [
     "To keep data in fields, records, files and databases",
     "This is the storage of data, which keeps data in an organized manner for later use."
    ],
    [
     "To keep a formal record of every transaction",
     "A formal record of a transaction is a source document, which is used at the input stage."
    ]
   ],
   "a": 1
  }
 ],
 "2": [
  {
   "q": "A DSS runs a profit forecast on sales figures. Which part manages the forecast calculation itself, as a stored model?",
   "o": [
    [
     "DBMS",
     "The DBMS manages the database, so it brings the sales figures. The forecast is a model, not data."
    ],
    [
     "MMS",
     "Correct. The model management system manages the model base, and a profit forecast is a model."
    ],
    [
     "User interface",
     "The user interface takes the question and shows the result. It does not manage the models."
    ],
    [
     "External database access",
     "This box brings data from outside the organization. A stored calculation is not outside data."
    ]
   ],
   "a": 1
  },
  {
   "q": "A shop considers a branch with a rent of 18,000 pounds a month. Each customer gives a profit of 60 pounds. The DSS model divides rent by profit per customer. How many customers a month cover the rent?",
   "o": [
    [
     "30",
     "This comes from dividing by 600 instead of 60, so the answer is ten times too small."
    ],
    [
     "17,940",
     "This subtracts 60 from 18,000. The model divides the rent by the profit per customer."
    ],
    [
     "300",
     "Correct. 18,000 ÷ 60 = 300. The DSS gives this figure, and the manager still takes the decision."
    ],
    [
     "3,000",
     "This comes from dividing by 6 instead of 60, so the answer is ten times too large."
    ]
   ],
   "a": 2
  },
  {
   "q": "A payroll TPS receives 36 hours and a pay rate of 45 pounds an hour. Which output does it produce, ignoring deductions?",
   "o": [
    [
     "A paycheck of 1,620 pounds",
     "Correct. 36 × 45 = 1,620, and the output of a payroll TPS is a paycheck."
    ],
    [
     "A paycheck of 81 pounds",
     "This adds 36 and 45. Pay is hours multiplied by the rate, not the sum of the two inputs."
    ],
    [
     "A forecast of next year's wages",
     "A forecast comes from a model in a DSS. The payroll TPS only processes the hours actually worked."
    ],
    [
     "A paycheck of 1,440 pounds",
     "This is 36 × 40. The rate in the question is 45 pounds, not 40."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which order matches the timeline of business information systems (Figure 1.6), oldest first?",
   "o": [
    [
     "MIS, TPS, DSS, m-commerce",
     "The first two are swapped: TPS is at the 1950s and MIS at the 1960s."
    ],
    [
     "TPS, DSS, MIS, m-commerce",
     "DSS came after MIS: it is drawn between the 1970s and the 1980s."
    ],
    [
     "DSS, MIS, TPS, m-commerce",
     "This reverses the first three systems. The simplest one, recording transactions, came first."
    ],
    [
     "TPS, MIS, DSS, m-commerce",
     "Correct. TPS, then MIS, then DSS, then specialized systems with electronic and mobile commerce."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the business information systems pyramid, which pair is in the middle level?",
   "o": [
    [
     "Enterprise systems and e-commerce",
     "These are in the base of the pyramid, together with m-commerce."
    ],
    [
     "MIS and DSS",
     "Correct. Management information and decision support systems form the middle level."
    ],
    [
     "Knowledge management and special-purpose systems",
     "These two are at the top of the pyramid, above MIS and DSS."
    ],
    [
     "TPS and ERP",
     "These are the enterprise systems of the lecture, so they belong to the base."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which activity is part of e-business but is NOT an outward-facing process of e-commerce?",
   "o": [
    [
     "Taking customer orders on a website",
     "Order taking is on the list of outward-facing processes in the definition of e-commerce."
    ],
    [
     "Online customer service",
     "Customer service touches customers directly, so the definition of e-commerce includes it."
    ],
    [
     "Running the company's accounting on a network",
     "Correct. Accounting is inside work. The figure's caption lists it with the tasks e-business adds."
    ],
    [
     "Delivering goods to a buyer",
     "Delivery is one of the outward-facing processes in the definition of e-commerce."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which list contains only major elements of artificial intelligence from Figure 1.12?",
   "o": [
    [
     "Robotics, vision systems, neural networks",
     "Correct. All three are in the figure, beside natural language processing, learning systems and expert systems."
    ],
    [
     "Robotics, multimedia, learning systems",
     "Multimedia is taught beside virtual reality. It is not one of the six elements of AI in the figure."
    ],
    [
     "Expert systems, ERP, neural networks",
     "ERP is an enterprise system for running business operations, not an element of AI."
    ],
    [
     "Vision systems, model base, robotics",
     "The model base is a component of a DSS, so it does not belong to the AI figure."
    ]
   ],
   "a": 0
  },
  {
   "q": "A team buys the servers described in its plan, installs the program on them, and starts using the system. Which stage is this?",
   "o": [
    [
     "Systems investigation",
     "Investigation only seeks a clear understanding of the problem or opportunity. Nothing is bought yet."
    ],
    [
     "Systems design",
     "Design produced the plan that names the servers. Buying and installing them comes after it."
    ],
    [
     "Systems analysis",
     "Analysis studies the problems of the existing system. The team here is starting a new one."
    ],
    [
     "Systems implementation",
     "Correct. Acquiring the components, assembling them, and putting the system into operation is implementation."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the systems development figure, \"Select and plan best solution\" is written under:",
   "o": [
    [
     "systems analysis",
     "Under analysis the figure writes \"Understand solutions\". Choosing one of them comes in the next stage."
    ],
    [
     "systems design",
     "Correct. The design box reads \"Select and plan best solution\"."
    ],
    [
     "systems investigation",
     "Under investigation the figure writes \"Understand problem\"."
    ],
    [
     "systems implementation",
     "Under implementation the figure writes \"Place solution into effect\"."
    ]
   ],
   "a": 1
  },
  {
   "q": "A year after a library system started, new borrowing rules appear and the program is changed to follow them. This belongs to:",
   "o": [
    [
     "systems design",
     "Design decides how a new system will work before it is built. This system has been running for a year."
    ],
    [
     "outsourcing",
     "Outsourcing is giving the work to another company. The question does not say who made the change."
    ],
    [
     "maintenance and review",
     "Correct. The system is checked and modified so that it continues to meet changing business needs."
    ],
    [
     "systems investigation",
     "Investigation is the first stage, where the problem is understood before any system is built."
    ]
   ],
   "a": 2
  },
  {
   "q": "What do the arrows on the left side of the systems development figure (Figure 1.14) mean?",
   "o": [
    [
     "The team can go back to earlier stages",
     "Correct. After each stage an arrow goes back up, so development is not a one-way path."
    ],
    [
     "All five stages run at the same moment",
     "The down arrows give an order from investigation to maintenance, so the stages are not simultaneous."
    ],
    [
     "The first stage may be skipped",
     "No arrow jumps over investigation: the path starts there and the loop returns to it."
    ],
    [
     "The work ends for good after stage five",
     "After maintenance and review an arrow returns to the top, so a new round can start."
    ]
   ],
   "a": 0
  },
  {
   "q": "A sales manager gets the same type of report on the first day of every month. For one special question, whether to cut a price by 10%, he tests several cases with a model. The two systems are, in order:",
   "o": [
    [
     "DSS then MIS",
     "The order is reversed: the regular report is the MIS, and testing cases with a model is the DSS."
    ],
    [
     "TPS then ERP",
     "A TPS records sales and does not write manager reports, and ERP integrates operations, not price tests."
    ],
    [
     "MIS then TPS",
     "The first part is right, but a TPS only records transactions. It has no models for testing cases."
    ],
    [
     "MIS then DSS",
     "Correct. Routine information comes from the MIS, and a problem-specific decision with a model uses the DSS."
    ]
   ],
   "a": 3
  }
 ],
 "3": [
  {
   "q": "Which list gives the first four boxes of the supply chain figure in the right order?",
   "o": [
    [
     "Inbound logistics, raw materials, production, warehouse and storage",
     "The materials come first and are then brought in, and the warehouse comes before production."
    ],
    [
     "Raw materials, production, inbound logistics, warehouse and storage",
     "Production cannot start before the materials arrive and are stored."
    ],
    [
     "Raw materials, warehouse and storage, inbound logistics, production",
     "Materials are transported in (inbound logistics) before they can be put in the warehouse."
    ],
    [
     "Raw materials, inbound logistics, warehouse and storage, production",
     "Correct. This is the top row of the figure, from left to right."
    ]
   ],
   "a": 3
  },
  {
   "q": "A factory of 500 workers cuts 100 jobs to save money, and keeps the same processes. The best term is:",
   "o": [
    [
     "reengineering",
     "Reengineering redesigns the processes, but here the processes stay the same."
    ],
    [
     "downsizing",
     "Correct. Reducing the number of employees to cut costs is downsizing."
    ],
    [
     "outsourcing",
     "Outsourcing would mean another company now does the work; no outside company is mentioned."
    ],
    [
     "continuous improvement",
     "Continuous improvement makes the process better in small steps; it is not cutting jobs."
    ]
   ],
   "a": 1
  },
  {
   "q": "Movies on streaming services took the place of renting DVDs. For a DVD rental shop, streaming was a:",
   "o": [
    [
     "substitute product",
     "Correct. A different product that satisfies the same need is a substitute, one of the five forces ‡."
    ],
    [
     "supplier",
     "A supplier would sell the DVDs to the shop; streaming took the shop's customers instead."
    ],
    [
     "support activity",
     "Support activities, such as procurement, are inside the company's own value chain."
    ],
    [
     "primary activity",
     "Primary activities are steps inside the company such as operations; streaming is outside it."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which cost would be missing if a manager looked only at the purchase price instead of the total cost of ownership?",
   "o": [
    [
     "The price of the hardware on the day of purchase",
     "This is already in the purchase price, so it would not be missing."
    ],
    [
     "The profit of the competitors in the same year",
     "The profit of other companies is not a cost of this system at all."
    ],
    [
     "The yearly technical support and training",
     "Correct. TCO is the sum of all costs over the life of the system, so it adds support and training ‡."
    ],
    [
     "The first licence paid with the order",
     "A licence paid with the order is part of the purchase price, so the manager already sees it."
    ]
   ],
   "a": 2
  },
  {
   "q": "A programmer is paid for 40 hours a week and spends 32 of them on work billed to customers. Measured this way, productivity is:",
   "o": [
    [
     "125%",
     "This is 40 / 32, the division upside down; output must be divided by input."
    ],
    [
     "32%",
     "32 is the number of hours, not a percentage; it still has to be divided by the 40 input hours."
    ],
    [
     "20%",
     "This is 8 / 40, the share of the hours that was not billed."
    ],
    [
     "80%",
     "Correct. Productivity = output / input × 100% = 32 / 40 × 100% = 80% ‡."
    ]
   ],
   "a": 3
  },
  {
   "q": "A bank throws away its paper loan process and designs a new online one from the beginning, so a loan takes one hour instead of two weeks. Which pair of words from the definition fits this best?",
   "o": [
    [
     "Shared beliefs",
     "Shared beliefs belong to the definition of organizational culture, not to a change of process."
    ],
    [
     "Radical redesign",
     "Correct. The process was designed again from the beginning, which is reengineering."
    ],
    [
     "Gradual change",
     "Gradual change describes continuous improvement; here the old process disappeared at once."
    ],
    [
     "Routine information",
     "Routine information is what an MIS provides to managers; it is not a kind of change."
    ]
   ],
   "a": 1
  },
  {
   "q": "A company sells the cheapest phones in the market because its systems keep its costs very low. Which strategy is this?",
   "o": [
    [
     "Cost leadership",
     "Correct. Reaching the lowest cost in the industry is the cost leadership strategy ‡."
    ],
    [
     "Differentiation",
     "Differentiation competes by being different, such as a special design, not by being the cheapest."
    ],
    [
     "Niche strategy",
     "A niche strategy serves one small market; the example speaks about the whole market."
    ],
    [
     "Downsizing",
     "Downsizing is cutting jobs; it may lower costs, but nothing here says that jobs were cut."
    ]
   ],
   "a": 0
  },
  {
   "q": "True or false: Procurement is one of the five primary activities listed in the exam sentence about supply chain management.",
   "o": [
    [
     "True",
     "The sentence lists inbound logistics, operations, outbound logistics, marketing and sales, and service; procurement is not there."
    ],
    [
     "False",
     "Correct. Procurement is a support activity; the five primary ones do not include it."
    ]
   ],
   "a": 1
  },
  {
   "q": "Your company pays a provider for more computing power in the busy month and less in the quiet months. This is:",
   "o": [
    [
     "total quality management",
     "TQM is a commitment to quality in the whole organization; it is not renting computer power."
    ],
    [
     "reengineering",
     "The business process did not change; only the amount of computing power did."
    ],
    [
     "on-demand computing",
     "Correct. The resources follow the need and you pay for what you use, as in utility computing ‡."
    ],
    [
     "downsizing",
     "Downsizing reduces the number of employees, not the amount of computing power."
    ]
   ],
   "a": 2
  },
  {
   "q": "Large buyers tell a small manufacturer: lower your price or we will buy from somebody else. Which force is this?",
   "o": [
    [
     "Threat of new entrants",
     "No new company enters the market here; the pressure comes from those who buy."
    ],
    [
     "Bargaining power of suppliers",
     "Suppliers sell to the manufacturer; in the example the pressure is from the ones who buy its goods."
    ],
    [
     "Threat of substitutes",
     "The buyers want the same product at a lower price, not another kind of product."
    ],
    [
     "Bargaining power of customers",
     "Correct. Customers who can easily leave are able to force better prices."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which statement describes the contemporary view of the role of an information system in an organization?",
   "o": [
    [
     "It stays outside the process and only monitors it",
     "This is the traditional view, in which the IS is external to the process."
    ],
    [
     "It is an integral part of the process itself",
     "Correct. In the contemporary view the IS works inside the process, not only beside it."
    ],
    [
     "It is needed only when a process fails",
     "Neither view says this: in both, the information system works all the time."
    ],
    [
     "It replaces all the employees of the process",
     "Replacing all employees is not the purpose of an IS; people are one of its components."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the three stages of change, training the staff on the new system belongs mostly to:",
   "o": [
    [
     "moving",
     "Correct. Moving is the stage of learning new methods and behaviors ‡."
    ],
    [
     "unfreezing",
     "Unfreezing comes first: leaving the old habits and becoming ready for change."
    ],
    [
     "refreezing",
     "Refreezing comes last: making the learned method the normal way of working."
    ],
    [
     "downsizing",
     "Downsizing means reducing the number of employees; it is not a stage of the change model."
    ]
   ],
   "a": 0
  }
 ],
 "4": [
  {
   "q": "A file is 5 KB. How many bits does it contain?",
   "o": [
    [
     "5,120 bits",
     "5 × 1,024 = 5,120 is the number of bytes; it still has to be multiplied by 8."
    ],
    [
     "40,000 bits",
     "This uses 1,000 bytes for a kilobyte (5 × 1,000 × 8). The table gives 1,024."
    ],
    [
     "640 bits",
     "This divides 5,120 by 8 instead of multiplying. A byte holds 8 bits, so there are more bits than bytes."
    ],
    [
     "40,960 bits",
     "Correct. 5 × 1,024 = 5,120 bytes, and 5,120 × 8 = 40,960 bits."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many gigabytes are in 2.5 TB?",
   "o": [
    [
     "2,500 GB",
     "This multiplies by 1,000. In Table 3.1 one terabyte is 1,024 gigabytes."
    ],
    [
     "2,560 GB",
     "Correct. 1 TB = 1,024 GB, so 2.5 × 1,024 = 2,560 GB."
    ],
    [
     "2,048 GB",
     "This is 2 × 1,024; the half terabyte (512 GB) was forgotten."
    ],
    [
     "20,480 GB",
     "This multiplies by 1,024 and then by 8; the 8 is only for turning bytes into bits."
    ]
   ],
   "a": 1
  },
  {
   "q": "How long is one clock cycle of a 4 GHz processor?",
   "o": [
    [
     "250 picoseconds",
     "Correct. 1 / 4 billion of a second = 0.25 ns = 250 ps."
    ],
    [
     "4 nanoseconds",
     "This reads the 4 of the clock speed as a time. The time is 1 divided by the speed: 0.25 ns."
    ],
    [
     "25 picoseconds",
     "A decimal slip: 0.25 ns is 0.25 × 1,000 = 250 ps, not 25."
    ],
    [
     "400 picoseconds",
     "That is the cycle of a 2.5 GHz processor (1 / 2.5 = 0.4 ns)."
    ]
   ],
   "a": 0
  },
  {
   "q": "Machine A has a cycle time of 2 nanoseconds and machine B has a cycle time of 800 picoseconds. Which has the shorter cycle?",
   "o": [
    [
     "A, because 2 is smaller than 800",
     "The units differ. First convert: 2 ns is 2,000 ps, which is larger than 800 ps."
    ],
    [
     "A, because a nanosecond is shorter than a picosecond",
     "It is the other way: a nanosecond is a billionth of a second, a picosecond only a trillionth."
    ],
    [
     "B, because 800 ps is only 0.8 ns",
     "Correct. 1 ns = 1,000 ps, so 800 ps = 0.8 ns, which is shorter than 2 ns."
    ],
    [
     "They are equal, because both are measured in seconds",
     "Both are parts of a second, but different parts: 0.8 ns and 2 ns are not the same time."
    ]
   ],
   "a": 2
  },
  {
   "q": "The CPU is running: IF stock &lt; 10 THEN order more. Which part tests whether stock is less than 10?",
   "o": [
    [
     "Control unit",
     "The control unit decodes the instruction and sends it to the right part; it does not do the test itself."
    ],
    [
     "ALU",
     "Correct. \"Less than\" is a logical comparison, and logical comparisons are the work of the ALU."
    ],
    [
     "Registers",
     "Registers may hold the value of stock and the number 10, but storage areas do not compare."
    ],
    [
     "Main memory",
     "Main memory provides the data and instructions to the CPU; it does no processing."
    ]
   ],
   "a": 1
  },
  {
   "q": "Predefined, elementary circuits and logical operations that the processor performs when it executes an instruction are called:",
   "o": [
    [
     "Clock speed",
     "Clock speed is a series of electronic pulses produced at a predetermined rate, not a set of operations."
    ],
    [
     "Cache memory",
     "Cache is fast memory that stores frequently used data; it is not circuits for carrying out an instruction."
    ],
    [
     "Coprocessor",
     "A coprocessor is another processor for specific types of instructions, not the elementary steps inside one."
    ],
    [
     "Microcode",
     "Correct. This is the lecture's definition of microcode."
    ]
   ],
   "a": 3
  },
  {
   "q": "A photo program applies the same \"brighten\" instruction to thousands of pixels at the same moment. This is an example of:",
   "o": [
    [
     "SIMD",
     "Correct. One instruction (brighten) works on many pieces of data (the pixels): single instruction/multiple data."
    ],
    [
     "MIMD",
     "MIMD needs different instructions on different data; here every pixel gets the same instruction."
    ],
    [
     "Grid computing",
     "Grid computing needs a collection of computers, often with several owners; one program on one machine is not a grid."
    ],
    [
     "Microcode",
     "Microcode is the elementary operations inside executing one instruction, not one instruction over many data items."
    ]
   ],
   "a": 0
  },
  {
   "q": "Several universities link their computers, each university keeping its own machines, to study one climate problem together. Which term fits best?",
   "o": [
    [
     "Multicore processing",
     "Multicore is two or more cores inside one computer; here there are many computers in many places."
    ],
    [
     "Cloud computing",
     "A cloud is a giant cluster serving as a host for many kinds of applications, not many owners joining for one problem."
    ],
    [
     "Grid computing",
     "Correct. Computers with several owners work in a coordinated manner on a common problem."
    ],
    [
     "Multiprocessing with a coprocessor",
     "A coprocessor helps the CPU of one computer with special instructions; it does not join organizations."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which statement about hardware objectives agrees with the lecture?",
   "o": [
    [
     "They come first, and the organization changes its goals to fit them",
     "This turns the relation around: the hardware serves the goals, not the other way."
    ],
    [
     "They are independent of the information system",
     "The lecture says that choosing hardware requires understanding its relationship to the information system."
    ],
    [
     "They deal only with the current needs, because hardware changes quickly",
     "The lecture names both the current and the future needs of the organization."
    ],
    [
     "They are subordinate to, but supportive of, the information system",
     "Correct. The hardware comes after the needs and exists to support them."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which pair is matched correctly?",
   "o": [
    [
     "SRAM: registers and caches",
     "Correct. SRAM is byte-addressable storage used for high-speed registers and caches."
    ],
    [
     "DRAM: a type of nonvolatile memory",
     "DRAM is a type of RAM, so it is volatile; the nonvolatile types are ROM, PROM and EPROM."
    ],
    [
     "PROM: main memory that is lost when the power goes off",
     "PROM is programmable read-only memory, a nonvolatile type, so its contents stay."
    ],
    [
     "EDO: erasable programmable memory",
     "That is EPROM. EDO means Extended Data Out and is a type of RAM."
    ]
   ],
   "a": 0
  },
  {
   "q": "A graphics coprocessor must be inside the CPU and run at exactly the same clock speed as the CPU.",
   "o": [
    [
     "True",
     "Both parts are wrong: the slides allow external coprocessors, and clock speeds different from the CPU's."
    ],
    [
     "False",
     "Correct. Coprocessors can be internal or external to the CPU and can have different clock speeds than the CPU."
    ]
   ],
   "a": 1
  },
  {
   "q": "A petabyte is 1,024 terabytes, which is the same as 1,048,576 gigabytes.",
   "o": [
    [
     "True",
     "Correct. 1 PB = 1,024 TB and 1 TB = 1,024 GB, so 1 PB = 1,024 × 1,024 = 1,048,576 GB."
    ],
    [
     "False",
     "Going down two steps in Table 3.1 means multiplying by 1,024 twice, and 1,024 × 1,024 is exactly 1,048,576."
    ]
   ],
   "a": 0
  }
 ],
 "5": [
  {
   "q": "Which list goes from the fastest to the slowest way of reaching one record?",
   "o": [
    [
     "RAM, cache memory, magnetic tape, hard disk",
     "Two swaps: cache is faster than RAM, and a hard disk reaches a record faster than tape."
    ],
    [
     "Cache memory, RAM, hard disk, magnetic tape",
     "Correct. Primary storage comes first, and tape is last because its access is sequential."
    ],
    [
     "Magnetic tape, hard disk, RAM, cache memory",
     "This is the exact opposite order: it goes from the slowest to the fastest."
    ],
    [
     "Hard disk, cache memory, RAM, magnetic tape",
     "A hard disk is secondary storage with moving parts, so it cannot come before cache and RAM."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the main difference between NAS and SAN?",
   "o": [
    [
     "NAS uses lasers, while SAN uses magnetic disks",
     "The two terms describe how storage is connected, not the technology of the disks inside."
    ],
    [
     "NAS is connected to one computer only, while SAN is rented via the Internet",
     "One computer only is attached storage, and rented via the Internet is storage as a service."
    ],
    [
     "NAS is volatile, while SAN is nonvolatile",
     "Both are secondary storage, so both are nonvolatile and keep data without power."
    ],
    [
     "NAS is storage devices on a network, while SAN is itself a special network for storage",
     "Correct. NAS joins an existing network; a SAN is a high-speed network made for storage."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which case is source data automation?",
   "o": [
    [
     "A waiter records the order on a handheld device at the table and it goes straight to the system",
     "Correct. The data is captured where and when it is created, in a form the computer accepts directly."
    ],
    [
     "A nurse writes temperatures on paper and a clerk types them at the end of the day",
     "Paper first and typing later means a delay and possible mistakes: this is ordinary data entry."
    ],
    [
     "A manager reads a printed sales report",
     "Reading a report is using output; no data is being captured at its source."
    ],
    [
     "A company copies its files to magnetic tape every night",
     "That is a backup: the data already exists in the system and is only copied."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which device do the slides describe as performing data entry and data input at the same time?",
   "o": [
    [
     "Digital camera",
     "The slides say that it records and stores images or video in digital form, and nothing about both processes."
    ],
    [
     "Printer",
     "A printer is an output device: it does neither data entry nor data input."
    ],
    [
     "Terminal",
     "Correct. Terminals are input and display devices that perform both at the same time."
    ],
    [
     "Mouse",
     "A mouse is a personal computer input device used for pointing; it has no display side."
    ]
   ],
   "a": 2
  },
  {
   "q": "Cartons are closed and their labels face the wall. A bar-code scanner fails but an RFID reader works. Why?",
   "o": [
    [
     "RFID labels are much larger than bar-code labels",
     "Figure 3.12 says the opposite: an RFID tag is small compared to current bar-code labels."
    ],
    [
     "RFID needs no line of sight, while a bar code must be seen by the scanner",
     "Correct. The tag sends its data by radio, but a bar code is read by light ‡."
    ],
    [
     "RFID readers must touch the carton to read it",
     "RFID works from a distance without making any physical contact, so touching is not the reason."
    ],
    [
     "Bar-code scanners are output devices",
     "A bar-code scanner is an input device. It fails here because it cannot see the code."
    ]
   ],
   "a": 1
  },
  {
   "q": "An office wants to give a client a disc whose contents cannot be changed after the office writes them one time. Which one fits?",
   "o": [
    [
     "CD-RW",
     "The RW disc can be written again and again, so its contents could be changed."
    ],
    [
     "USB flash drive",
     "A flash drive is rewritable, and it is not a disc at all: it stores data in chips."
    ],
    [
     "Hard disk",
     "A hard disk is made for storing and changing data many times, so it gives no such protection."
    ],
    [
     "CD-R",
     "Correct. A CD-R is written once only, and after that the data stays as it was recorded."
    ]
   ],
   "a": 3
  },
  {
   "q": "How is the information on a magnetic stripe card read?",
   "o": [
    [
     "By sweeping the card through a card reader",
     "Correct. The slide says the personal information is read when the card is swept through a reader."
    ],
    [
     "By a laser that reads and writes the card surface",
     "Lasers read optical discs such as CDs and DVDs; the stripe stores data magnetically."
    ],
    [
     "By a radio signal from an antenna in the stripe",
     "A microchip with an antenna is how an RFID tag works; a stripe has no antenna."
    ],
    [
     "By typing the printed number on a keyboard",
     "Typing the number is manual data entry; it does not use the magnetic stripe at all."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which pair is matched correctly?",
   "o": [
    [
     "Hard disk drive: SASD",
     "The hard disk drive retrieves records in any order, so it is a DASD."
    ],
    [
     "Magnetic tape: DASD",
     "Tape must retrieve records in order, so it is a sequential device, SASD."
    ],
    [
     "Hard disk drive: DASD",
     "Correct. A hard disk drive is the slide's example of a direct access storage device."
    ],
    [
     "RAM: SASD",
     "RAM is primary storage, while SASD is a class of secondary storage devices."
    ]
   ],
   "a": 2
  },
  {
   "q": "A bank needs one large computer shared by hundreds of employees at the same time for its transactions. Which type fits best?",
   "o": [
    [
     "Handheld computer",
     "A handheld computer is a small personal device for one user, such as a smartphone."
    ],
    [
     "Mainframe computer",
     "Correct. A mainframe is a large, powerful computer shared by many users at once."
    ],
    [
     "Thin client",
     "A thin client is a cheap machine for one user with no drives; it depends on a bigger computer."
    ],
    [
     "Workstation",
     "A workstation is powerful, but it serves one technical user, for example in engineering design."
    ]
   ],
   "a": 1
  },
  {
   "q": "A backup of 37 GB must be written on DVDs of 4.7 GB each (the slide's capacity). How many discs are needed?",
   "o": [
    [
     "7",
     "7 discs hold only 7 x 4.7 = 32.9 GB, so part of the backup would be missing."
    ],
    [
     "50",
     "50 is the number of 740 MB CDs (37,000 / 740), not the number of DVDs."
    ],
    [
     "1",
     "One disc of 200 GB would be an HVD. A DVD holds only 4.7 GB, far less than 37 GB."
    ],
    [
     "8",
     "Correct. 37 / 4.7 = 7.87, and a part of a disc needs a whole disc, so round up to 8."
    ]
   ],
   "a": 3
  },
  {
   "q": "Take a simplified RAID: an extra disk stores the sum of disks A and B. Disk A holds 14, the extra disk holds 23, and disk B fails. What did disk B hold?",
   "o": [
    [
     "9",
     "Correct. The missing value is the sum minus the disk that still works: 23 - 14 = 9."
    ],
    [
     "37",
     "37 comes from adding 23 + 14, but the extra disk already holds the sum, so we subtract."
    ],
    [
     "23",
     "23 is the sum of the two disks stored on the extra disk, not the value of B alone."
    ],
    [
     "It cannot be known; the data is lost",
     "That would be true without the extra disk. Rebuilding lost data is the purpose of RAID."
    ]
   ],
   "a": 0
  },
  {
   "q": "According to the slides, which factors should be considered when upgrading a computer system?",
   "o": [
    [
     "Color, weight and brand",
     "These may matter to a buyer, but the slide does not name any of them."
    ],
    [
     "Volatility, line of sight and access order",
     "These describe memory, RFID and storage access; they are not the upgrade factors of the slide."
    ],
    [
     "Speed, cost and performance",
     "Correct. The slide applies them to the hard drive, main memory, printer and DVD burners."
    ],
    [
     "Accuracy, timeliness and economy",
     "Accuracy and timeliness are the goals of source data automation, not the upgrade factors."
    ]
   ],
   "a": 2
  }
 ],
 "6": [
  {
   "q": "Which operating system appears in Table 4.2 under workgroup and enterprise, but NOT under personal?",
   "o": [
    [
     "UNIX",
     "Correct. UNIX is in the workgroup and enterprise columns only."
    ],
    [
     "Linux",
     "Linux is in all three columns, the personal one included."
    ],
    [
     "Chrome OS",
     "Chrome OS is in the personal column, beside Google Android, and in no other column."
    ],
    [
     "iOS",
     "iOS is in the personal column only, in the same cell as Mac OS X."
    ]
   ],
   "a": 0
  },
  {
   "q": "An operating system runs one program on four CPUs at once. Which approach to task management is this?",
   "o": [
    [
     "Time-sharing",
     "Time-sharing needs more than one person using the system; here there is one program."
    ],
    [
     "Multitasking",
     "Multitasking is more than one program; the question has a single program."
    ],
    [
     "Scalability",
     "Scalability is handling more concurrent users smoothly, not using more CPUs for a program."
    ],
    [
     "Multiprocessing",
     "Correct. Multiprocessing supports running a program on more than one CPU."
    ]
   ],
   "a": 3
  },
  {
   "q": "In Table 4.3, software that reports unsuccessful user logon attempts is an example of a utility for the ____ sphere.",
   "o": [
    [
     "personal",
     "The personal examples are data compression, a screen saver, and antivirus and antispyware software."
    ],
    [
     "workgroup",
     "Correct. It is in the workgroup column, with activity reports and the controlled shutdown."
    ],
    [
     "enterprise",
     "The enterprise examples are archiving a database to tape, comparing two files, and reporting a job's status."
    ],
    [
     "embedded",
     "Embedded is not a sphere of influence; the three spheres are personal, workgroup and enterprise."
    ]
   ],
   "a": 1
  },
  {
   "q": "The use of middleware, for example when a company acquires different types of information systems, is known as ____.",
   "o": [
    [
     "enterprise resource planning (ERP)",
     "ERP is a set of integrated programs that manage the vital business operations of an organization."
    ],
    [
     "application program interface (API)",
     "An API lets a program use the services of the OS or another program; it is not the name for using middleware."
    ],
    [
     "enterprise application integration (EAI)",
     "Correct. The class slide gives this name for the use of middleware."
    ],
    [
     "computer system platform integration",
     "The lecture has no such term; a platform is the hardware configuration plus systems software."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which Windows edition in the lecture is described as being for the European market?",
   "o": [
    [
     "Windows XP N",
     "Correct. The lecture lists Windows XP N as the edition for the European market."
    ],
    [
     "Windows XP Professional X64",
     "This edition is for computers with newer 64-bit capabilities."
    ],
    [
     "Windows XP Media Center Edition",
     "This edition incorporates additional multimedia features."
    ],
    [
     "Windows Embedded",
     "Windows Embedded is for small, embedded and special-purpose devices."
    ]
   ],
   "a": 0
  },
  {
   "q": "Dashboard, Spotlight and support for 64-bit computing came with which Mac OS X version?",
   "o": [
    [
     "Jaguar (OS X.2)",
     "The lecture only names Jaguar as OS X.2; the listed features are written beside another version."
    ],
    [
     "Panther (OS X.3)",
     "Panther is the version just before; the lecture writes no features for it."
    ],
    [
     "Tiger (OS X.4)",
     "Correct. The lecture writes these three features beside Tiger."
    ],
    [
     "Monterey (Mac OS 12)",
     "Monterey is the one the slide calls the latest version, much later than these features."
    ]
   ],
   "a": 2
  },
  {
   "q": "A student types a wrong password and the computer refuses to let him in. Which activity of the OS is working?",
   "o": [
    [
     "Providing networking capability",
     "Networking helps users connect to a computer network; checking who may enter is a different activity."
    ],
    [
     "Managing system memory",
     "Memory management controls how memory is accessed and maximizes it; it does not check passwords."
    ],
    [
     "Providing hardware independence",
     "Hardware independence lets programs run on any platform through the API; it does not identify users."
    ],
    [
     "Controlling access to system resources",
     "Correct. It protects against unauthorized access by logons and passwords."
    ]
   ],
   "a": 3
  },
  {
   "q": "In Table 4.1, network operating systems are placed in which cell?",
   "o": [
    [
     "Systems software, personal",
     "This cell holds personal computer and workstation operating systems."
    ],
    [
     "Systems software, workgroup",
     "Correct. A workgroup shares a network, so its systems software is the network operating system."
    ],
    [
     "Application software, workgroup",
     "This cell holds electronic mail, group scheduling and shared work."
    ],
    [
     "Systems software, enterprise",
     "This cell holds midrange computer and mainframe operating systems."
    ]
   ],
   "a": 1
  },
  {
   "q": "Application programs direct the hardware by themselves and do not need systems software.",
   "o": [
    [
     "True",
     "Applications interact with systems software; it is the systems software that directs the hardware."
    ],
    [
     "False",
     "Correct. The OS stands as an interface or buffer between application software and hardware."
    ]
   ],
   "a": 1
  },
  {
   "q": "Software that helps people with visual disabilities use the Internet is listed under ____.",
   "o": [
    [
     "network and Internet utilities",
     "The word Internet is the trap: the lecture writes this job under another heading."
    ],
    [
     "hardware utilities",
     "Hardware utilities are about the devices of the computer, not about helping a group of users."
    ],
    [
     "other utilities",
     "Correct. Other utilities also protect corporate documents, monitor employees and search for files."
    ],
    [
     "spam and pop-up blocker utilities",
     "These stop unwanted mail and unwanted windows; they do not help with reading a page."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which pair of OS activity and description is WRONG?",
   "o": [
    [
     "Memory management: more than one person uses the computer at the same time",
     "Correct. This is the wrong pair: the description is time-sharing, which belongs to processing tasks."
    ],
    [
     "Networking capability: features that aid users in connecting to a computer network",
     "This pair is right; it is the exact wording of activity 6 in the lecture."
    ],
    [
     "Hardware independence: the API allows applications to make use of the OS",
     "This pair is right; the lecture explains hardware independence through the API."
    ],
    [
     "Common hardware functions: retrieve data from disks and store data on disks",
     "This pair is right; these are two of the four common hardware functions."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which enterprise operating system is described as a robust UNIX-based OS from Hewlett-Packard?",
   "o": [
    [
     "z/OS",
     "z/OS is from IBM; the lecture calls it IBM's first 64-bit enterprise OS."
    ],
    [
     "NetWare",
     "NetWare is in the list of workgroup operating systems, with no link to Hewlett-Packard."
    ],
    [
     "Red Hat Linux",
     "Red Hat Linux is a distribution of Linux and stands in the workgroup list."
    ],
    [
     "HP-UX",
     "Correct. HP stands for Hewlett-Packard, and UX points to UNIX."
    ]
   ],
   "a": 3
  }
 ],
 "7": [
  {
   "q": "Amazon.com runs its payroll with the same package that many other businesses use. This payroll package is:",
   "o": [
    [
     "proprietary software of Amazon.com",
     "The proprietary example is the custom software on the Amazon.com Web site; the payroll package is shared by many businesses."
    ],
    [
     "off-the-shelf software",
     "Correct. It is made by a vendor for a need that is common across businesses."
    ],
    [
     "personal productivity software",
     "Payroll serves the organization, not the personal effectiveness of an individual user."
    ],
    [
     "open-source software",
     "Nothing says that its source code is available for modification; many users do not make a product open source."
    ]
   ],
   "a": 1
  },
  {
   "q": "A file server has a per server license with 25 CALs. The company owns 60 devices, and 20 are connected to that server now. How many <b>more</b> devices can legally connect at the same time?",
   "o": [
    [
     "5",
     "Correct. The limit is the number of CALs: 25 - 20 = 5 more devices."
    ],
    [
     "25",
     "This is the total limit; it forgets the 20 devices that are already connected."
    ],
    [
     "40",
     "This is 60 - 20, all remaining devices, but the CALs, not the devices owned, set the limit."
    ],
    [
     "No limit",
     "Unlimited users come with the per processor license, not with the per server one."
    ]
   ],
   "a": 0
  },
  {
   "q": "An organization customized its package heavily, then had to repeat the work when a new release arrived. Table 4.7 lists this as a disadvantage of:",
   "o": [
    [
     "proprietary software",
     "Its disadvantages are long development, hard-pressed in-house support, and failing to meet evolving needs, not vendor releases."
    ],
    [
     "shareware",
     "Table 4.7 compares only two types, proprietary and off-the-shelf; shareware is in the license table."
    ],
    [
     "off-the-shelf software",
     "Correct. Users will eventually be required to adopt future releases, so the customization might need to be repeated."
    ],
    [
     "program code",
     "Program code is the set of instructions that signal the CPU; it is not one of the two types compared."
    ]
   ],
   "a": 2
  },
  {
   "q": "In Apache OpenOffice, which program does the job that Excel does in Microsoft Office?",
   "o": [
    [
     "Writer",
     "Writer is the word processing program of Apache OpenOffice; it matches Word."
    ],
    [
     "Base",
     "Base is the database program of Apache OpenOffice; it matches Access."
    ],
    [
     "Impress",
     "Impress is the presentation graphics program; it matches PowerPoint."
    ],
    [
     "Calc",
     "Correct. Calc is the spreadsheet of Apache OpenOffice, in the same row as Excel in Table 4.9."
    ]
   ],
   "a": 3
  },
  {
   "q": "The statement <code>PRINT EMPLOYEE NUMBER IF GROSS PAY&gt;1000</code> is the table's sample of:",
   "o": [
    [
     "assembly language",
     "Assembly uses short operation codes; its sample in Table 4.9 is MVC."
    ],
    [
     "query and database languages",
     "Correct. It is the sample of the fourth generation (1970s): it asks for data under a condition."
    ],
    [
     "natural and intelligent languages",
     "The sample for beyond the fourth generation is an English-like IF ... THEN rule about overtime pay."
    ],
    [
     "machine language",
     "Machine language is made only of binary digits, such as 00010101."
    ]
   ],
   "a": 1
  },
  {
   "q": "In Figure 4.23, what is actually run in Stage 2 (Execute program)?",
   "o": [
    [
     "The compiler",
     "The compiler works in Stage 1, where it converts the program; it is not the thing executed in Stage 2."
    ],
    [
     "The source code as the programmer typed it",
     "The source code is the input of Stage 1; the CPU cannot run it before conversion."
    ],
    [
     "The syntax of the language",
     "Syntax is the set of rules for writing the program; rules are not executed."
    ],
    [
     "The machine language program",
     "Correct. The output of Stage 1, a machine language program, is executed by the computer in Stage 2."
    ]
   ],
   "a": 3
  },
  {
   "q": "You download a photo tool. It works fully for 30 days, then asks for a payment to continue. Its license is:",
   "o": [
    [
     "shareware",
     "Correct. A limited trial period followed by a required fee is exactly the shareware license."
    ],
    [
     "freeware",
     "Freeware does not require paying any fee for use, neither at the start nor after a trial."
    ],
    [
     "open source",
     "Open-source software is freely available and modifiable; there is no trial period that ends with a fee."
    ],
    [
     "a perpetual license",
     "A perpetual license allows use indefinitely from the start; here the use stops after 30 days without payment."
    ]
   ],
   "a": 0
  },
  {
   "q": "At the end of a <b>subscription</b> license term, which option does Table 4.12 <b>not</b> give the user?",
   "o": [
    [
     "Renew the subscription",
     "This is option (1) in the table, so it is available to the user."
    ],
    [
     "Purchase a perpetual license at a discounted cost",
     "This is option (2) in the table, so it is available to the user."
    ],
    [
     "Keep using the software with no payment",
     "Correct. The license is for a specified time period, so free use after the term is not one of the three options."
    ],
    [
     "Remove the software from the computer",
     "This is option (3) in the table, so it is available to the user."
    ]
   ],
   "a": 2
  },
  {
   "q": "Syntax is the set of instructions that signal the CPU to perform circuit-switching operations.",
   "o": [
    [
     "True",
     "The sentence takes the definition of program code and puts the word syntax on it."
    ],
    [
     "False",
     "Correct. That is program code. Syntax is a set of rules associated with a programming language."
    ]
   ],
   "a": 1
  },
  {
   "q": "In Figure 4.15 (integrated supply chain management software), which stage comes directly after Production?",
   "o": [
    [
     "Outbound Logistics",
     "Outbound logistics comes one stage later, after the products are stored."
    ],
    [
     "Finished Product Storage",
     "Correct. The order is Production, Finished Product Storage, Outbound Logistics, Marketing and Sales, Customer Service."
    ],
    [
     "Warehouse and Storage",
     "This stage is before production: it stores the raw materials that arrived by inbound logistics."
    ],
    [
     "Marketing and Sales",
     "Marketing and sales comes after outbound logistics, near the end of the chain."
    ]
   ],
   "a": 1
  },
  {
   "q": "A manager must plan, schedule, allocate, and control people and resources to finish work on time. Which type in Table 4.8 is made for this?",
   "o": [
    [
     "Financial management",
     "Financial management tracks income and expenses and monitors budgets; it does not schedule people."
    ],
    [
     "Personal information management",
     "This stores task lists, names, and addresses; it does not allocate resources to a project."
    ],
    [
     "Project management",
     "Correct. The table gives this use to project management software, for example Microsoft Project."
    ],
    [
     "Graphics",
     "Graphics software develops graphs, illustrations, drawings, and presentations, not schedules of resources."
    ]
   ],
   "a": 2
  },
  {
   "q": "A company needs access to a program at one single location, on terms it negotiates individually with the publisher. Which license is this?",
   "o": [
    [
     "Volume license",
     "A volume license covers a certain number of computers and needs a minimum purchase to get a reduced price."
    ],
    [
     "Per seat (machine)",
     "Per seat means one license for each client computer or device, not one agreement for a location."
    ],
    [
     "General single-user",
     "A general single-user license allows use on one CPU only, not for a whole location."
    ],
    [
     "Site/enterprise",
     "Correct. It provides access at a single location and is typically individually negotiated with the publisher."
    ]
   ],
   "a": 3
  }
 ],
 "8": [
  {
   "q": "In the ER diagram of Figure 5.7, the line “Places” between Customer and Orders branches into three at the Orders end. This means:",
   "o": [
    [
     "each order is placed by three customers",
     "The branched end does not mean the number three, and it is at Orders, not at Customer."
    ],
    [
     "one order is shared by many customers",
     "That would need the branches at the Customer end; here they are at the Orders end."
    ],
    [
     "one customer can place many orders",
     "Correct. The branched end marks the “many” side, so many orders belong to one customer."
    ],
    [
     "a customer must place exactly three orders",
     "The three branches are only a symbol for “many”; they never give an exact count."
    ]
   ],
   "a": 2
  },
  {
   "q": "In Table 5.3 (Fitness Center Dues), what shows that the data has an anomaly?",
   "o": [
    [
     "Thomas, S. appears with two different phone numbers",
     "Correct. 468-8788 and 468-5238 for the same name cannot both be trusted, so users may be misinformed."
    ],
    [
     "Brown, A. paid $30 while Thomas, S. paid $15",
     "Different amounts are normal data: Table 5.5 keeps the same payments after the correction."
    ],
    [
     "Two members paid on the same date, September 15",
     "Several people can pay on the same day; this contradicts nothing in the table."
    ],
    [
     "The Gender column has only the values male and female",
     "These are the allowable values, the domain of gender, so the column is correct."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which task is done with a data definition language (DDL)?",
   "o": [
    [
     "Showing the phone number of member SN123",
     "Getting stored data out is a query, which is the work of a data manipulation language."
    ],
    [
     "Changing a member’s phone number to a new one",
     "Changing stored values manipulates the data, so it belongs to a data manipulation language."
    ],
    [
     "Printing a report of the dues paid in September",
     "Reports are outputs produced after the database is set up and loaded with data; nothing is defined here."
    ],
    [
     "Describing a new table and its fields in the schema",
     "Correct. A DDL is used to define and describe data and relationships that are to be contained in the schema."
    ]
   ],
   "a": 3
  },
  {
   "q": "Link the Project, Department and Manager tables. When was the manager of the Payroll project hired?",
   "o": [
    [
     "01-05-1985",
     "This is the hire date of Fiske, who manages department 598 and the sales manual project."
    ],
    [
     "10-07-1997",
     "Correct. Payroll leads to department 257, then to SSN 005-10-6321, which is Johns, hired 10-07-1997."
    ],
    [
     "02-17-1979",
     "This is the hire date of Buckley, who manages department 632 and the Widgets project."
    ],
    [
     "005-10-6321",
     "This is the manager’s SSN, the common attribute used on the way, not the hire date."
    ]
   ],
   "a": 1
  },
  {
   "q": "Data redundancy in a database is always a mistake that the designer must remove.",
   "o": [
    [
     "True",
     "“Always” is wrong: planned data redundancy is a design choice that lets reports and queries be created more quickly."
    ],
    [
     "False",
     "Correct. Unplanned copies are a problem, but planned data redundancy is done to improve system performance."
    ]
   ],
   "a": 1
  },
  {
   "q": "In Figure 5.15, the path between the DBMS and the data on the storage device is called the:",
   "o": [
    [
     "physical access path (PAP)",
     "Correct. The DBMS reaches the stored data on the device through the physical access path."
    ],
    [
     "logical access path (LAP)",
     "The logical access path is on the other side, between the DBMS and the programs or inquiries that ask for data."
    ],
    [
     "data definition path (DDP)",
     "The figure has no such path; data definition refers to the DDL, a language that describes data."
    ],
    [
     "concurrent access path (CAP)",
     "This name is not in the figure; concurrency control concerns users needing the same record at once."
    ]
   ],
   "a": 0
  },
  {
   "q": "A university decides that only the registration staff may see students’ grades, and only during working hours. Which question of building a database is it answering?",
   "o": [
    [
     "Content",
     "Content asks what data should be collected and at what cost; the grades are already being collected here."
    ],
    [
     "Logical structure",
     "Logical structure asks how data should be arranged so that it makes sense to a given user."
    ],
    [
     "Access",
     "Correct. Access asks what data should be provided to which users and when."
    ],
    [
     "Physical organization",
     "Physical organization asks where the data should be physically located, for example on which servers."
    ]
   ],
   "a": 2
  },
  {
   "q": "A small program stores a list of contacts, and its records have no relationship to one another. Which type of database is it?",
   "o": [
    [
     "A relational database",
     "A relational database places data in tables that can be linked through common attributes."
    ],
    [
     "A multiple-user database",
     "This type is defined by dozens or hundreds of people using it at the same time, which is not mentioned."
    ],
    [
     "A data center",
     "A data center is a climate-controlled building that houses database servers, not a type of program."
    ],
    [
     "A flat file",
     "Correct. A flat file is a simple database program whose records have no relationship to one another."
    ]
   ],
   "a": 3
  },
  {
   "q": "A Student table has the columns Student ID, Name, Level and Department. Two students are named Ahmed Ali, both in level 1 of the same department. Which field should be the primary key?",
   "o": [
    [
     "Name",
     "Two students share the name Ahmed Ali, so the name does not uniquely identify a record."
    ],
    [
     "Student ID",
     "Correct. Every student has a different ID, so it uniquely identifies the record."
    ],
    [
     "Name and Level together",
     "A key can be a set of fields, but here both students have the same name and the same level."
    ],
    [
     "Name, Level and Department together",
     "Even these three fields are equal for the two students, so they still cannot be told apart."
    ]
   ],
   "a": 1
  },
  {
   "q": "A company adds a new data type to its database, and the old invoicing program, which does not use it, keeps working without being rewritten. Which advantage is this?",
   "o": [
    [
     "Data and program independence",
     "Correct. The DBMS organizes the data independently of the application program, so new data types do not force a rewrite."
    ],
    [
     "Reduced data redundancy",
     "Reduced redundancy means the data is stored in only one location and uses storage space efficiently."
    ],
    [
     "Better overall protection of the data",
     "Protection is about security codes and passwords that let only authorized people reach the data."
    ],
    [
     "Improved strategic use of corporate data",
     "This advantage is about giving decision makers accurate, complete, up-to-date data where and when they need it."
    ]
   ],
   "a": 0
  },
  {
   "q": "From Table 5.5 (Dues Paid) you select the rows where Member No. is SN656. What do you get?",
   "o": [
    [
     "One row, with total dues of $15",
     "SN656 appears in two rows, September 15 and September 25; selecting keeps every row that meets the criteria."
    ],
    [
     "One row, with total dues of $30",
     "$30 in one row is the payment of member SN123, not of SN656."
    ],
    [
     "Three rows, with total dues of $60",
     "This is the whole table (30 + 15 + 15); the row of SN123 must be eliminated."
    ],
    [
     "Two rows, with total dues of $30",
     "Correct. The rows of September 15 and September 25 remain, and 15 + 15 = 30."
    ]
   ],
   "a": 3
  },
  {
   "q": "Table A has the attributes Course code, Title and Room. Table B has the attributes SSN, Last name and Hire date. Why can they not be linked as they are?",
   "o": [
    [
     "They do not have the same number of rows",
     "Linked tables can have any number of rows; the condition is about attributes, not about the row count."
    ],
    [
     "Linking works only on one table at a time",
     "Selecting and projecting work on one table; linking manipulates two or more tables."
    ],
    [
     "They share no common data attribute",
     "Correct. Linking needs at least one common data attribute, such as the SSN of the instructor stored in Table A."
    ],
    [
     "Neither table has a possible primary key",
     "Course code and SSN can each identify a record; what is missing is an attribute found in both tables."
    ]
   ],
   "a": 2
  }
 ],
 "9": [
  {
   "q": "In branding and positioning, data on dozens of key features of the product is condensed into:",
   "o": [
    [
     "a list of customers grouped by who they are and what they prefer",
     "Grouping customers by who they are or what they prefer is market segmentation, a different row of Table 5.8."
    ],
    [
     "a perceptual map of only two or three dimensions",
     "Correct. The map lets the strategist see the positions of competitors in the market."
    ],
    [
     "a duplicate set of the most frequently used product data",
     "A duplicate set of frequently used data is a replicated database, not the result of a data-mining application."
    ],
    [
     "a report on how sales, spending and promotions vary over time",
     "Studying how key variables vary over time is trend analysis, not branding and positioning."
    ]
   ],
   "a": 1
  },
  {
   "q": "In Table 5.9, which characteristic is the same for OLAP and data mining?",
   "o": [
    [
     "Purpose",
     "Correct. Both support data analysis and decision making."
    ],
    [
     "Type of analysis supported",
     "This row differs: OLAP is top-down and query-driven, data mining is bottom-up and discovery-driven."
    ],
    [
     "Skills required of the user",
     "This row differs: OLAP needs knowledge of the data and business context, data mining needs trust in the tools."
    ],
    [
     "None, all three rows differ",
     "One row has the same text in both columns: the purpose is data analysis and decision making for both."
    ]
   ],
   "a": 0
  },
  {
   "q": "What must a user of data mining have, according to Table 5.9?",
   "o": [
    [
     "Very good knowledge of the data and its business context",
     "This is the skill required of an OLAP user, because he has to think of the queries himself."
    ],
    [
     "The ability to write programs that follow the DBMS standards",
     "Following DBMS standards is asked of programmers who work with the DBA; the table does not mention it."
    ],
    [
     "Trust in the tools to uncover valid and worthwhile hypotheses",
     "Correct. The tool makes the discovery, so the user must trust it to find worthwhile hypotheses."
    ],
    [
     "Permission from the vendor to add new data types to the database",
     "Adding new data types by third parties belongs to the ORDBMS, not to the skills of a data-mining user."
    ]
   ],
   "a": 2
  },
  {
   "q": "A company learns that a rival is trying to collect its secret prices, so it trains its staff and limits who can see the prices. These steps are:",
   "o": [
    [
     "competitive intelligence",
     "Competitive intelligence is collecting information about competitors; here the company defends its own information."
    ],
    [
     "predictive analysis",
     "Predictive analysis uses historical data and assumptions to predict outcomes; no prediction is made here."
    ],
    [
     "market segmentation",
     "Market segmentation groups customers, while the question is about protecting secret prices from a rival."
    ],
    [
     "counterintelligence",
     "Correct. These are steps to protect information sought by \"hostile\" intelligence gatherers."
    ]
   ],
   "a": 3
  },
  {
   "q": "All branches of a pharmacy chain read the price list every minute, so each branch keeps its own duplicate of that list. This duplicate is a:",
   "o": [
    [
     "data warehouse",
     "A data warehouse gathers business information from many sources for decisions; it is not a copy of one busy list."
    ],
    [
     "replicated database",
     "Correct. A replicated database holds a duplicate set of frequently used data."
    ],
    [
     "virtual database system",
     "A virtual system makes different databases work together as one; making duplicates is not its idea."
    ],
    [
     "object-oriented database",
     "An object-oriented database stores data with its processing instructions; the question speaks only of copies."
    ]
   ],
   "a": 1
  },
  {
   "q": "With DaaS, the client's own staff must do the database administration on the client's servers.",
   "o": [
    [
     "True",
     "Both parts are reversed: the provider does the administration, and the database is on the provider's servers."
    ],
    [
     "False",
     "Correct. The service provider supplies both the servers and the administration; the client only accesses the database over a network."
    ]
   ],
   "a": 1
  },
  {
   "q": "A bank's data-mining tool highlights a card that was used in two countries within ten minutes. Which application is this?",
   "o": [
    [
     "Direct marketing",
     "Direct marketing looks for prospects who will respond to a campaign, not for suspicious card use."
    ],
    [
     "Trend analysis",
     "Trend analysis follows key variables over time; one suspicious transaction is not a trend."
    ],
    [
     "Fraud detection",
     "Correct. Fraud detection highlights transactions most likely to be deceptive or illegal."
    ],
    [
     "Customer churn",
     "Customer churn predicts customers who may switch to a competitor; the card here may be stolen."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does an object-oriented database store?",
   "o": [
    [
     "Both data and its processing instructions",
     "Correct. Keeping the instructions together with the data is what makes it object-oriented."
    ],
    [
     "Only data, in simple files whose records are not related",
     "Records with no relationship to one another describe a flat file, the simplest database type."
    ],
    [
     "Business information collected from many sources in the enterprise",
     "Business information from many sources in the enterprise is the definition of a data warehouse."
    ],
    [
     "Data arranged only by the locations that it describes",
     "Storing data according to the locations it describes is spatial data technology."
    ]
   ],
   "a": 0
  },
  {
   "q": "A delivery application stores its shops by their position on the map and finds the shops near the customer. Which technology is this?",
   "o": [
    [
     "Data mart",
     "A data mart is a subset of a data warehouse; the question is about storing data by location."
    ],
    [
     "Visual database",
     "A visual database is for images and similar content; here the data is searched by location."
    ],
    [
     "Resource Description Framework (RDF)",
     "RDF provides metadata with Web content for the Semantic Web; it does not organize shops by position."
    ],
    [
     "Spatial data technology",
     "Correct. It stores and accesses data according to the locations it describes."
    ]
   ],
   "a": 3
  },
  {
   "q": "In Figure 5.22, which one is NOT a source of the data warehouse?",
   "o": [
    [
     "Spreadsheets",
     "Spreadsheets are the third kind of source on the left side of the figure."
    ],
    [
     "Query and analysis tools",
     "Correct. They come after the warehouse and work on its data for the end user."
    ],
    [
     "Flat files",
     "Flat files are drawn on the left as the second kind of source for the extraction process."
    ],
    [
     "Relational databases",
     "Relational databases are drawn on the left as the first kind of source, with the most cylinders."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which pair shows the difference between direct marketing and market segmentation correctly?",
   "o": [
    [
     "Direct marketing groups customers; segmentation finds who will respond",
     "The two descriptions are swapped: grouping is segmentation, and finding who will respond is direct marketing."
    ],
    [
     "Direct marketing finds illegal transactions; segmentation finds products bought together",
     "These are the descriptions of fraud detection and market basket analysis, two other rows of the table."
    ],
    [
     "Direct marketing finds who will respond; segmentation groups customers",
     "Correct. One picks prospects for a campaign, the other groups customers by who they are or what they prefer."
    ],
    [
     "Direct marketing studies change over time; segmentation predicts who will leave",
     "These are the descriptions of trend analysis and customer churn, not of the two in the question."
    ]
   ],
   "a": 2
  },
  {
   "q": "According to the chapter summary, which one is NOT a basic function of a DBMS?",
   "o": [
    [
     "Collecting information about competitors",
     "Correct. This is competitive intelligence; the DBMS is only the interface to the database."
    ],
    [
     "Providing user views",
     "This is the first basic function in the summary: showing each user the data he needs."
    ],
    [
     "Storing and retrieving data",
     "This is in the summary's list, as the third basic function of a DBMS."
    ],
    [
     "Manipulating data and generating reports",
     "This is in the summary's list, as the fourth basic function of a DBMS."
    ]
   ],
   "a": 0
  }
 ],
 "10": [
  {
   "q": "How many direct links does a <b>fully connected</b> mesh of 6 devices need?",
   "o": [
    [
     "6",
     "Six links are enough only for a ring of 6 devices, where each device joins the next one."
    ],
    [
     "30",
     "This counts every link twice: 6 × 5 = 30, but one link serves both devices, so divide by 2."
    ],
    [
     "15",
     "Correct. Each of the 6 devices links to 5 others, and 6 × 5 / 2 = 15."
    ],
    [
     "5",
     "Five is the number of links of only one device, not of the whole network."
    ]
   ],
   "a": 2
  },
  {
   "q": "A file of 2,800,000 bits is sent over a standard 56 Kbps phone line. How long does it take?",
   "o": [
    [
     "50 seconds",
     "Correct. 56 Kbps = 56,000 bps, and 2,800,000 / 56,000 = 50."
    ],
    [
     "400 seconds",
     "This multiplies by 8 as if the file were in bytes, but the size is already in bits."
    ],
    [
     "5 seconds",
     "This is ten times too small: it would need a line of 560,000 bps."
    ],
    [
     "50,000 seconds",
     "This divides by 56 and forgets that K means 1,000."
    ]
   ],
   "a": 0
  },
  {
   "q": "In Figure 6.22, at which OSI layer does the <b>router</b> join the two sides?",
   "o": [
    [
     "Data Link (2)",
     "Layer 2 is where the bridge box joins machines 1 and 2."
    ],
    [
     "Network (3)",
     "Correct. The arrow in the Switch or Router Box is drawn at layer 3."
    ],
    [
     "Transport (4)",
     "Layer 4 is where the arrow of the gateway box is drawn."
    ],
    [
     "Application (7)",
     "No box in the figure is joined at layer 7; it is the top layer that serves the user's program."
    ]
   ],
   "a": 1
  },
  {
   "q": "Why must microwave dishes be placed on mountains, towers, and tall buildings?",
   "o": [
    [
     "To be closer to the satellites that they need",
     "The figure sends between ground relay stations; height is for the view, not to reach space."
    ],
    [
     "To use the low-powered antenna inside each cell",
     "Low-powered antennas in cells belong to cellular transmission, Figure 6.9."
    ],
    [
     "Because the signal travels along a solid cable",
     "A signal guided along a solid medium is guided media; microwave is wireless."
    ],
    [
     "Because they are line-of-sight devices",
     "Correct. The dishes must see each other, so they need relatively high locations."
    ]
   ],
   "a": 3
  },
  {
   "q": "In a cellular call (Figure 6.9), where does the signal go right after the antenna of the caller's cell?",
   "o": [
    [
     "To the MTSO",
     "Correct. Step 3 is the regional cellular switching office, the MTSO."
    ],
    [
     "To the local telephone company station",
     "This is step 4; the MTSO switches the call to it after receiving the signal."
    ],
    [
     "To the dialed telephone directly",
     "This is step 5, the last one, after the call enters the regular phone system."
    ],
    [
     "To a communications satellite",
     "A satellite does not appear in Figure 6.9; it is a separate medium in Figure 6.8."
    ]
   ],
   "a": 0
  },
  {
   "q": "A PC connects to a server, receives the <b>entire file</b>, and does the analysis on the PC itself. This is a:",
   "o": [
    [
     "terminal-to-host connection",
     "A dumb terminal cannot analyze data itself; the host does all the processing."
    ],
    [
     "peer-to-peer connection",
     "In peer-to-peer there is no separate server that sends out the files."
    ],
    [
     "file server connection",
     "Correct. Figure 6.19: the file server sends the entire file, and a program on the user's PC works on it."
    ],
    [
     "bus topology connection",
     "Bus is the shape of the cabling; it says nothing about who processes the file."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which OSI layer synchronizes fast- and slow-speed devices and avoids overburdening a device with too much output?",
   "o": [
    [
     "Session",
     "Session starts, maintains, and ends the session; it does not match device speeds."
    ],
    [
     "Transport",
     "Correct. Layer 4 also enables the user and host nodes to communicate with each other."
    ],
    [
     "Application",
     "Application controls user input and executes the user's program in the host."
    ],
    [
     "Data Link",
     "Data Link builds the frame and detects errors; it is not described as matching speeds here."
    ]
   ],
   "a": 1
  },
  {
   "q": "In EDI, what does the <b>third-party clearinghouse</b> provide?",
   "o": [
    [
     "A direct link with nobody between vendor and customer",
     "A direct link is approach (a) in Figure 6.24; the clearinghouse is approach (b)."
    ],
    [
     "Face-to-face meetings that remove costly travel",
     "Long-distance face-to-face meetings are videoconferencing, not EDI."
    ],
    [
     "Up-to-the-minute stock quotes for registered users",
     "Stock quotes are the slide's example of public network services (Yahoo)."
    ],
    [
     "Data conversion and other services",
     "Correct. It sits between the vendor and the customer and converts the data for both."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which line does Table 6.1 describe as typically used by corporations and universities, with a high installation fee and a monthly fee based on distance?",
   "o": [
    [
     "DSL",
     "DSL has only slightly higher costs and comes over standard phone lines."
    ],
    [
     "ISDN",
     "ISDN is fast for video, but its row mentions no fee that is based on distance."
    ],
    [
     "T1",
     "Correct. T1 is 1.544 Mbps, very fast and very expensive."
    ],
    [
     "Satellite",
     "Satellite has installation fees, but it is for places where cable and DSL are not available."
    ]
   ],
   "a": 2
  },
  {
   "q": "The wireless signals of networks are broadcast in one of three frequency ranges. They are:",
   "o": [
    [
     "microwave, radio, and infrared",
     "Correct. This is the sentence of the class slide on wireless communication."
    ],
    [
     "twisted-pair, coaxial, and fiber-optic",
     "These are the three guided (wired) media, not frequency ranges."
    ],
    [
     "simplex, half-duplex, and full-duplex",
     "These are channel types; they describe the direction of data."
    ],
    [
     "narrowband, broadband, and baseband",
     "Narrowband and broadband are types of bandwidth, not the wireless ranges on the slide."
    ]
   ],
   "a": 0
  },
  {
   "q": "A front-end processor <b>adds</b> the work of communications management to the main system processor.",
   "o": [
    [
     "True",
     "It is the opposite: the front-end processor exists to remove this work from the main processor."
    ],
    [
     "False",
     "Correct. Figure 6.12: it takes the burden of communications management <b>away</b> from the main system processor."
    ]
   ],
   "a": 1
  },
  {
   "q": "A company has sites in Cairo, London and Tokyo, linked by satellites and cables. Inside each site, one hub node connects all the devices. Which description is right?",
   "o": [
    [
     "The sites form a MAN; each site is a bus",
     "A MAN spans only a campus or city, and a bus has a common backbone, not a hub node."
    ],
    [
     "The sites form a WAN; each site is a ring",
     "The WAN part is right, but a ring is a closed circle with no central hub node."
    ],
    [
     "The sites form a LAN; each site is a star",
     "The star part is right, but a LAN covers a small area, not three countries."
    ],
    [
     "The sites form a WAN; each site is a star",
     "Correct. Large geographic regions make a WAN, and one central hub node makes a star."
    ]
   ],
   "a": 3
  }
 ],
 "11": [
  {
   "q": "In the Print screen of Word you type <code>1,4,6-9</code> in Pages. How many pages are printed?",
   "o": [
    [
     "4",
     "This counts 6-9 as two pages; the dash is a range, so 7 and 8 are printed too."
    ],
    [
     "9",
     "This would be pages 1 to 9; pages 2, 3 and 5 are not in the list."
    ],
    [
     "6",
     "Correct. Pages 1, 4, 6, 7, 8 and 9 are printed: two single pages and a range of four."
    ],
    [
     "3",
     "There are three items between the commas, but the last one stands for four pages."
    ]
   ],
   "a": 2
  },
  {
   "q": "A1 = 12 and B1 = 4. What is the result of <code>=A1-B1*2</code>?",
   "o": [
    [
     "4",
     "Correct. Multiplication is done first: 4 x 2 = 8, then 12 - 8 = 4."
    ],
    [
     "16",
     "This is =(A1-B1)*2; there are no brackets, so the subtraction is not done first."
    ],
    [
     "8",
     "This is A1-B1, or B1*2 alone; the formula has both operations."
    ],
    [
     "20",
     "This adds 8 to 12; the sign in the formula is minus."
    ]
   ],
   "a": 0
  },
  {
   "q": "The formula <code>=A$1+$B1</code> is in C1. You copy it to D3. What does it become?",
   "o": [
    [
     "<code>=A$1+$B1</code>",
     "Only $A$1 style references stay fully fixed; here one part of each reference is free to move."
    ],
    [
     "<code>=B$3+$C3</code>",
     "The row after $ in A$1 is locked at 1, and the column after $ in $B1 is locked at B."
    ],
    [
     "<code>=A$3+$C1</code>",
     "This moves exactly the parts that are locked and keeps the parts that are free."
    ],
    [
     "<code>=B$1+$B3</code>",
     "Correct. One column right turns A into B (row 1 locked); two rows down turn 1 into 3 (column B locked)."
    ]
   ],
   "a": 3
  },
  {
   "q": "Prices are in B2:B4, the tax rate 14% is in E1, and the cells below E1 are empty. You type <code>=B2*E1</code> in C2 and copy it to C3. If B2 = 200 and B3 = 350, what does C3 show?",
   "o": [
    [
     "49",
     "This is 350 x 14%, the result with $E$1; without $ the copy no longer looks at E1."
    ],
    [
     "0",
     "Correct. The copy becomes =B3*E2, E2 is empty and counts as 0, so 350 x 0 = 0."
    ],
    [
     "350",
     "This would need a rate of 1 in E2; an empty cell counts as 0 in multiplication."
    ],
    [
     "The same value as C2",
     "Copying repeats the formula, not its value, and here both references moved one row down."
    ]
   ],
   "a": 1
  },
  {
   "q": "Column E has <code>=IF(B2&gt;60,\"Pass\",\"Fail\")</code> copied down. The scores in B2:B5 are 75, 60, 48, 61. How many students get Pass?",
   "o": [
    [
     "1",
     "61 is also bigger than 60, so there is one more besides 75."
    ],
    [
     "3",
     "This counts the score 60 as a pass, but 60 is not bigger than 60."
    ],
    [
     "2",
     "Correct. Only 75 and 61 are bigger than 60; 60 itself and 48 give Fail."
    ],
    [
     "4",
     "This would need every score to be above 60, and 48 clearly is not."
    ]
   ],
   "a": 2
  },
  {
   "q": "A1:A4 contain 10, the word absent, 20 and 30. What does <code>=AVERAGE(A1:A4)</code> give?",
   "o": [
    [
     "20",
     "Correct. The text cell is skipped: (10 + 20 + 30) / 3 = 60 / 3 = 20."
    ],
    [
     "15",
     "This is 60 / 4; the cell with text is not counted, so the division is by 3."
    ],
    [
     "60",
     "This is the SUM of the numbers, before dividing by how many there are."
    ],
    [
     "3",
     "This is COUNT(A1:A4), the number of cells that contain numbers."
    ]
   ],
   "a": 0
  },
  {
   "q": "A1:A4 contain 4, 10, 6, 8. What is <code>=MAX(A1:A4)-MIN(A1:A4)</code>?",
   "o": [
    [
     "4",
     "This is A4 - A1 (8 - 4), the last cell minus the first, not the largest minus the smallest."
    ],
    [
     "6",
     "Correct. The maximum is 10 and the minimum is 4, so 10 - 4 = 6."
    ],
    [
     "14",
     "This is 10 + 4; the sign between the two functions is minus."
    ],
    [
     "10",
     "This is only MAX(A1:A4); the minimum still has to be subtracted."
    ]
   ],
   "a": 1
  },
  {
   "q": "You type Monday in B3 and drag the AutoFill cursor to F3. What appears in F3?",
   "o": [
    [
     "Monday",
     "Excel continues the series of days; it does not copy the same day into every cell."
    ],
    [
     "Thursday",
     "Thursday is in E3; count B3 as Monday, not as the day before it."
    ],
    [
     "Sunday",
     "Sunday would need two more cells: it is in H3, as in the lab's picture."
    ],
    [
     "Friday",
     "Correct. B3 Monday, C3 Tuesday, D3 Wednesday, E3 Thursday, F3 Friday."
    ]
   ],
   "a": 3
  },
  {
   "q": "A2:A4 contain 4, 5, 6 and B1:D1 contain 1, 2, 3. You type <code>=$A2*B$1</code> in B2 and copy it to D4. What does D4 show?",
   "o": [
    [
     "4",
     "This is the value of B2 itself (4 x 1); the copy in D4 uses other cells."
    ],
    [
     "12",
     "This is 4 x 3, as if the row of $A2 were locked; the $ is before A, so the row moves to 4."
    ],
    [
     "18",
     "Correct. The copy is =$A4*D$1, which is 6 x 3 = 18."
    ],
    [
     "6",
     "This is 6 x 1, as if the column of B$1 were locked; the $ is before 1, so the column moves to D."
    ]
   ],
   "a": 2
  },
  {
   "q": "You are in the middle of a long Word document. Which keys take the insertion point to the beginning of the <b>document</b>?",
   "o": [
    [
     "Home",
     "Home alone goes only to the beginning of the current line."
    ],
    [
     "Ctrl + Home",
     "Correct. Ctrl makes the jump bigger: from the beginning of the line to the beginning of the document."
    ],
    [
     "Page Up",
     "Page Up moves to the previous page, which is the beginning only if you are near it."
    ],
    [
     "Ctrl + left arrow",
     "This moves to the beginning of the previous word, a very small step."
    ]
   ],
   "a": 1
  },
  {
   "q": "Sheet 1 has the rule Cell Value less than 50. Sheet 2 has the rule Cell Value between 0 and 50. In which sheet is a cell with the value exactly 50 coloured?",
   "o": [
    [
     "Both sheets",
     "In Sheet 1 the value must be less than 50, and 50 is not less than itself."
    ],
    [
     "Neither sheet",
     "Between includes its two ends, so Sheet 2 does colour the value 50."
    ],
    [
     "Sheet 1 only",
     "It is the opposite: less than 50 stops just before 50, while between reaches 50."
    ],
    [
     "Sheet 2 only",
     "Correct. Between 0 and 50 includes 0 and 50, but less than 50 leaves 50 out."
    ]
   ],
   "a": 3
  },
  {
   "q": "In PowerPoint you want to move slides 4, 5 and 6 together. What do you do first?",
   "o": [
    [
     "Hold Shift while selecting the slides",
     "Correct. Shift selects consecutive slides; then you drag and drop them at the new location."
    ],
    [
     "Press F5 and then choose the slides",
     "F5 starts the slide show; you cannot rearrange slides while presenting."
    ],
    [
     "Open the Transitions ribbon and select them",
     "Transitions sets the effect between slides; it does not change their order."
    ],
    [
     "Select the slide pane and press Enter",
     "Enter in the slide pane adds a new slide; it does not select several slides."
    ]
   ],
   "a": 0
  }
 ],
 "12": [
  {
   "q": "A physician treats many patients, and a patient may be treated by many physicians. We record the date of each treatment. Where does the date belong?",
   "o": [
    [
     "On PHYSICIAN",
     "A physician has a different date for every patient, so one date on PHYSICIAN loses information."
    ],
    [
     "On PATIENT",
     "A patient may see many physicians on different dates, so PATIENT cannot hold it."
    ],
    [
     "On both, as key attributes",
     "A date identifies neither a physician nor a patient, because dates repeat."
    ],
    [
     "On the diamond TREATS",
     "Correct. It is a fact about the pair, like Hours on WORKS_ON, so it is an attribute of the relationship."
    ]
   ],
   "a": 3
  },
  {
   "q": "An ERD has STUDENT and SECTION joined by a many-to-many relationship. How is it built in Access?",
   "o": [
    [
     "A SectionID field in the STUDENT table",
     "One field holds one value, so each student could be in only one section: that is one-to-many."
    ],
    [
     "A third table that holds both keys",
     "Correct. Each row of the third table is one registration: one student with one section ‡."
    ],
    [
     "A StudentID field in the SECTION table",
     "Then each section could have only one student, which is again one-to-many."
    ],
    [
     "One table that merges the two entities",
     "Merging repeats the student's data for every section he takes; the design keeps separate entities."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the company ERD, why is DEPENDENT drawn as a double rectangle?",
   "o": [
    [
     "Because an employee may have several dependents",
     "That fact is shown by the N beside DEPENDENT; PROJECT also has N and stays a single rectangle."
    ],
    [
     "Because it has a multivalued attribute",
     "A multivalued attribute is drawn as a double ellipse on the entity; DEPARTMENT has one and is not double."
    ],
    [
     "Because it cannot be identified without its employee",
     "Correct. DName is only unique inside one employee, so DEPENDENT is a weak entity ‡."
    ],
    [
     "Because it is related to itself",
     "An entity related to itself gives a recursive relationship, and that is EMPLOYEE with Supervision."
    ]
   ],
   "a": 2
  },
  {
   "q": "Table order holds order_id 4 and 5. An append query adds customer_id from table customer, which has the customers 1 to 6. How many rows does order hold afterwards?",
   "o": [
    [
     "6",
     "6 is the number of rows appended; the two old rows are still there."
    ],
    [
     "8",
     "Correct. 2 old rows + 6 appended rows = 8, with order_id 4 to 11, as on the slide."
    ],
    [
     "12",
     "12 multiplies 2 by 6; append adds rows under the old ones, it does not combine them."
    ],
    [
     "2",
     "2 would mean nothing was added; append writes the new rows as soon as you run it and click Yes."
    ]
   ],
   "a": 1
  },
  {
   "q": "An update query has Field: d_name, Update To: 'mmm', Criteria: 'modern'. The department names are modern2, modern and an empty one. How many rows change?",
   "o": [
    [
     "1",
     "Correct. Only the row whose name equals 'modern' matches; modern2 is a different value."
    ],
    [
     "2",
     "This counts modern2 too, but the criterion asks for a value equal to 'modern', not one that starts with it."
    ],
    [
     "3",
     "All three rows would change only if the Criteria row were left empty."
    ],
    [
     "0",
     "0 would be right if no row equalled 'modern', but one row does."
    ]
   ],
   "a": 0
  },
  {
   "q": "You type the criteria <code>&lt;#2/2/2012# or &gt;#2/4/2012#</code>. Which date (month/day/year) is displayed?",
   "o": [
    [
     "2/2/2012",
     "The sign &lt; alone leaves out the limit itself, so 2/2/2012 is not displayed."
    ],
    [
     "2/3/2012",
     "This date is between the two limits; the criterion keeps only dates outside the range."
    ],
    [
     "2/4/2012",
     "The sign &gt; alone leaves out the limit itself, so 2/4/2012 is not displayed."
    ],
    [
     "2/5/2012",
     "Correct. It is after 2/4/2012, so it is outside the range and passes the second condition."
    ]
   ],
   "a": 3
  },
  {
   "q": "In a form showing record ID 3, you click Duplicate Record while the last ID in the table is 4. What is added?",
   "o": [
    [
     "A second record with ID 3",
     "The key must stay unique, so two records can never both have ID 3."
    ],
    [
     "A copy that replaces record 4",
     "Duplicate adds a new record; it does not overwrite an existing one."
    ],
    [
     "A new record with ID 5 and the same other data",
     "Correct. The data is copied and Access gives the next ID, as in the slide where 3 becomes 5."
    ],
    [
     "An empty record with ID 5",
     "An empty new record comes from the New Record button; Duplicate copies the data."
    ]
   ],
   "a": 2
  },
  {
   "q": "A delete query is run with a field chosen but the Criteria row left empty. What happens?",
   "o": [
    [
     "Nothing is deleted",
     "An empty Criteria row does not block the query; it means there is no filter at all."
    ],
    [
     "All rows of the table are deleted",
     "Correct. With no condition every row matches, so always check the number in the warning message ‡."
    ],
    [
     "Only the empty rows are deleted",
     "Empty values are chosen with the criterion Is Null, which was not written."
    ],
    [
     "The table itself is removed from the database",
     "The query removes rows; the table stays with its fields and no records."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the Online Sales System ERD, which table holds two foreign keys?",
   "o": [
    [
     "Order",
     "Correct. Order holds CustomerID (FK1) and StoreID (FK2), linking it to Customer and Store."
    ],
    [
     "Product",
     "Product has one marked foreign key, OrderID (FK1); DepartmentID is written without an FK mark."
    ],
    [
     "Customer",
     "Customer has only its primary key and Full Name; other tables point to it."
    ],
    [
     "Store",
     "Store has StoreID as primary key and Store Name; its key appears as a foreign key in Order."
    ]
   ],
   "a": 0
  },
  {
   "q": "You want a form button that runs a saved query. Which category of the Command Button Wizard has the action Run Query?",
   "o": [
    [
     "Record Navigation",
     "This category moves between records: Find Next, Go To First Record and so on."
    ],
    [
     "Record Operations",
     "This category works on the current record, such as delete, duplicate, print and save."
    ],
    [
     "Form Operations",
     "This category deals with forms, for example Close Form."
    ],
    [
     "Miscellaneous",
     "Correct. Its actions are Auto Dialer, Print Table, Run Macro and Run Query."
    ]
   ],
   "a": 3
  },
  {
   "q": "One country has one capital, and one capital belongs to one country. A company has many employees, and an employee has one company. The two relationships are, in order:",
   "o": [
    [
     "1:N and 1:1",
     "The order is reversed: the country and its capital are the one-to-one pair."
    ],
    [
     "1:1 and N:M",
     "An employee has only one company, so the second cannot be many-to-many."
    ],
    [
     "1:1 and 1:N",
     "Correct. \"One\" from both sides gives 1:1; \"many\" from one side only gives 1:N."
    ],
    [
     "1:N and N:M",
     "A country has a single capital here, and an employee a single company, so neither fits."
    ]
   ],
   "a": 2
  },
  {
   "q": "For an append, delete or update query, switching to Datasheet view does the same job as clicking Run.",
   "o": [
    [
     "True",
     "Datasheet view only previews the rows of these queries; the slide's \"or just switch\" is safe for select queries only ‡."
    ],
    [
     "False",
     "Correct. The data changes only when you click Run and confirm with Yes; Datasheet view shows a preview ‡."
    ]
   ],
   "a": 1
  }
 ]
};
