// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.arch = {
 "1": [
  {
   "q": "Computers X and Y have the same instruction set, data sizes, I/O mechanisms and addressing techniques, but the memory of Y is built with a newer technology. How do X and Y compare?",
   "o": [
    [
     "Different architecture, same organization",
     "This is reversed: the memory technology is what differs, and it belongs to organization."
    ],
    [
     "Same architecture, same organization",
     "The memory technology differs, and it is on the list of organizational attributes."
    ],
    [
     "Same architecture, different organization",
     "Correct. All four architectural attributes match; memory technology is an organizational attribute, and it differs."
    ],
    [
     "Different architecture, different organization",
     "All the attributes visible to the programmer are the same, so the architecture is the same."
    ]
   ],
   "a": 2
  },
  {
   "q": "The older slides call organizational attributes \"transparent to the programmer\". What does transparent mean here?",
   "o": [
    [
     "Hidden: the programmer does not see them",
     "Correct. Transparent details are not visible to the programmer, the opposite of architectural attributes."
    ],
    [
     "Clear: the programmer must know them",
     "Attributes the programmer must know are the visible ones, which are architectural."
    ],
    [
     "Changeable: the programmer can edit them",
     "The programmer writes programs; he does not modify the control signals or the interfaces."
    ],
    [
     "Printed: they appear in the program code",
     "Nothing in the program text shows the control signals or memory technology used."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which question is about computer architecture?",
   "o": [
    [
     "Is multiplication done by repeated addition?",
     "This asks how the multiply is implemented, which is an organization question."
    ],
    [
     "Which control signals does the unit send?",
     "Control signals are hardware details, so this is an organization question."
    ],
    [
     "Which technology is the memory made of?",
     "Memory technology is one of the organizational attributes on the slide."
    ],
    [
     "How many bits represent an integer?",
     "Correct. The number of bits used for data representation is an architectural attribute."
    ]
   ],
   "a": 3
  },
  {
   "q": "A program reads numbers from disk storage, adds them, and shows the total on a screen. Which operation type fits best?",
   "o": [
    [
     "Processing from/to storage",
     "In figure (c) the result returns to storage; here it leaves to a screen."
    ],
    [
     "Processing from storage to I/O",
     "Correct. The data are processed en route between storage and the external environment, figure (d)."
    ],
    [
     "Storage",
     "Figure (b) only moves data into or out of storage, with no addition."
    ],
    [
     "Data movement",
     "Figure (a) goes from peripheral to peripheral without storage or processing."
    ]
   ],
   "a": 1
  },
  {
   "q": "A program sorts a file that is on the disk and saves the sorted file back on the disk. Which figure is this?",
   "o": [
    [
     "Figure (a)",
     "Figure (a) is a transfer from one peripheral to another with no processing."
    ],
    [
     "Figure (c)",
     "Correct. Data in storage are processed and the result goes back to storage: processing from/to storage."
    ],
    [
     "Figure (b)",
     "Figure (b) exchanges data between storage and the outside world, without processing."
    ],
    [
     "Figure (d)",
     "Figure (d) has data on the way to or from the external environment, but this file never leaves."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the functional view figure, which part is in the centre and is linked to all the others?",
   "o": [
    [
     "Data storage facility",
     "It is at the bottom and is linked only to the control mechanism."
    ],
    [
     "Data movement apparatus",
     "It is on top, between the operating environment and the control mechanism."
    ],
    [
     "Data processing facility",
     "It is at the bottom beside storage and is linked only to the control mechanism."
    ],
    [
     "Control mechanism",
     "Correct. Data movement, storage and processing are each linked to the control mechanism."
    ]
   ],
   "a": 3
  },
  {
   "q": "On the slide of figure (b), what is the transfer from the external environment to computer storage called?",
   "o": [
    [
     "Read",
     "Correct. The slide writes: from the external environment to computer storage (read) and vice versa (write)."
    ],
    [
     "Write",
     "On this slide write is the opposite direction: from computer storage to the external environment."
    ],
    [
     "Fetch",
     "Fetch is the step that brings an instruction from memory (Lecture 2), not this transfer."
    ],
    [
     "Control",
     "Control manages the functions; it is not the name of a transfer direction."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which mechanism provides communication among the CPU, main memory and I/O?",
   "o": [
    [
     "CPU interconnection",
     "This works one level lower: among the control unit, ALU and registers."
    ],
    [
     "Communication lines",
     "These link the computer with remote devices outside it."
    ],
    [
     "System interconnection",
     "Correct. It joins the three other components of the computer, for example as a system bus."
    ],
    [
     "Sequencing logic",
     "This is a part inside the control unit, not a link between components of the computer."
    ]
   ],
   "a": 2
  },
  {
   "q": "Put these in order from the outer level to the inner level: control memory, CPU, computer, control unit.",
   "o": [
    [
     "Computer, control unit, CPU, control memory",
     "The control unit is inside the CPU, so the CPU must come first."
    ],
    [
     "CPU, computer, control unit, control memory",
     "The CPU is one component of the computer, so the computer is the outer level."
    ],
    [
     "Computer, CPU, control memory, control unit",
     "Control memory is inside the control unit, so it must be the last one."
    ],
    [
     "Computer, CPU, control unit, control memory",
     "Correct. The computer holds the CPU, the CPU holds the control unit, and that holds the control memory."
    ]
   ],
   "a": 3
  },
  {
   "q": "A computer that processes data on the fly and keeps no files needs no data storage function at all.",
   "o": [
    [
     "True",
     "Even on the fly it must temporarily store at least the data being worked on, so short-term storage is needed."
    ],
    [
     "False",
     "Correct. At least a short-term data storage function is always there."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the simplest top level view, peripherals and communication lines are drawn as links around the computer, while storage and processing are inside it.",
   "o": [
    [
     "True",
     "Correct. The figure writes storage and processing inside the circle and draws the other two as lines around it."
    ],
    [
     "False",
     "False would mean another figure; on this slide only storage and processing are inside the circle."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which pair is matched correctly?",
   "o": [
    [
     "Main memory: storage internal to the CPU",
     "Main memory is a separate component of the computer, outside the CPU."
    ],
    [
     "ALU: controls the operation of the CPU",
     "Controlling the CPU is the job of the control unit; the ALU processes data."
    ],
    [
     "Registers: storage internal to the CPU",
     "Correct. Registers provide storage internal to the CPU, word for word from the slide."
    ],
    [
     "Control unit: moves data to the external environment",
     "Moving data to and from the external environment is the job of I/O."
    ]
   ],
   "a": 2
  }
 ],
 "2": [
  {
   "q": "The IAS has just executed JUMP M(50,20:39). The IBR is empty and PC = 50. What does the next fetch cycle do after reading word 50?",
   "o": [
    [
     "IR = MBR(0:7), MAR = MBR(8:19), PC = 50",
     "This takes the left instruction, but the jump asked for the right half (20:39)."
    ],
    [
     "IR = MBR(20:27), MAR = MBR(28:39), PC = 51",
     "Correct. The left instruction is not required, so the right one is taken directly and PC is incremented."
    ],
    [
     "IBR = MBR(20:39), IR = MBR(0:7), PC = 51",
     "Saving the right half in the IBR is done only when the left instruction is required."
    ],
    [
     "IR = MBR(20:27), MAR = MBR(28:39), PC = 50",
     "The fields are right, but the word is finished, so PC must become 51."
    ]
   ],
   "a": 1
  },
  {
   "q": "A program of 9 instructions runs once in order on the IAS, starting with a left instruction and with no jumps. How many instruction words are read from memory?",
   "o": [
    [
     "9",
     "This counts one read for each instruction, but the right one comes from the IBR."
    ],
    [
     "4",
     "Four words hold only 8 instructions; the ninth needs another word."
    ],
    [
     "18",
     "This multiplies by two instead of dividing by two."
    ],
    [
     "5",
     "Correct. Two instructions a word: 9 / 2 = 4.5, so 4 full words and one more for the last instruction."
    ]
   ],
   "a": 3
  },
  {
   "q": "M(X) = -14. After which instruction does AC hold +14?",
   "o": [
    [
     "LOAD -M(X)",
     "Correct. It transfers -M(X), and -(-14) = +14."
    ],
    [
     "LOAD M(X)",
     "This transfers the value as it is, so AC = -14."
    ],
    [
     "LOAD -|M(X)|",
     "The absolute value is 14 and its negative is -14."
    ],
    [
     "LOAD MQ,M(X)",
     "This loads -14 into the MQ register and leaves the AC as it was."
    ]
   ],
   "a": 0
  },
  {
   "q": "AC = 5. The IAS executes LSH, LSH, then RSH. What is in AC?",
   "o": [
    [
     "20",
     "This is the value after the two left shifts; the right shift is still to be done."
    ],
    [
     "5",
     "One left shift remains after the right shift cancels the other."
    ],
    [
     "10",
     "Correct. 5 → 10 → 20, and the right shift divides by 2 again: 10."
    ],
    [
     "40",
     "This treats RSH as a third multiplication by 2, but RSH divides by 2."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which IAS instruction can change the address field of another instruction in memory?",
   "o": [
    [
     "JUMP M(X,0:19)",
     "A jump only chooses the next instruction; it writes nothing in memory."
    ],
    [
     "LOAD MQ,M(X)",
     "This reads memory location X into the MQ and leaves memory as it is."
    ],
    [
     "ADD |M(X)|",
     "This changes the AC only; the word in memory stays the same."
    ],
    [
     "STOR M(X,8:19)",
     "Correct. It replaces the left address field at M(X) by the 12 rightmost bits of AC (address modify type)."
    ]
   ],
   "a": 3
  },
  {
   "q": "A chip has 5,000 equivalent gates. How is it classified on the gate scale?",
   "o": [
    [
     "MSI",
     "MSI has only 10 to 100 equivalent gates."
    ],
    [
     "VLSI",
     "VLSI starts above 10,000 equivalent gates."
    ],
    [
     "LSI",
     "Correct. LSI is from more than 100 to 10,000 equivalent gates per chip."
    ],
    [
     "SSI",
     "SSI has up to ten equivalent gate circuits on a chip."
    ]
   ],
   "a": 2
  },
  {
   "q": "A semiconductor memory chip generation holds 16K. Going up by the slide's factor, how much does the chip hold three generations later?",
   "o": [
    [
     "128K",
     "This doubles three times, but the factor between generations is 4."
    ],
    [
     "1M",
     "Correct. A factor of 4 each time: 16K → 64K → 256K → 1M."
    ],
    [
     "256K",
     "This is only two generations later: 16K to 64K to 256K."
    ],
    [
     "4M",
     "This is four generations later, one step too many."
    ]
   ],
   "a": 1
  },
  {
   "q": "What was new about the data channel of the second generation?",
   "o": [
    [
     "It had its own processor and instruction set",
     "Correct. It is an independent I/O module, so the CPU does not do all the I/O work."
    ],
    [
     "It was a shared bus for all modules",
     "The shared bus is the Omnibus of the PDP-8, in the third generation."
    ],
    [
     "It was a central termination point",
     "That is the multiplexor, where data channels, CPU and memory meet."
    ],
    [
     "It stored the right-hand instruction",
     "That is the job of the IBR register in the IAS."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which fact is true of the DEC PDP-8 but not of the IBM System/360?",
   "o": [
    [
     "It was the first planned family of computers",
     "This describes the IBM System/360, the first planned family, and not the PDP-8."
    ],
    [
     "It appeared in 1964",
     "Both machines are dated 1964 on the slides."
    ],
    [
     "It introduced the bus structure",
     "Correct. PDP-8 joined its units on the Omnibus, while the System/360 used a multiplexed switch structure."
    ],
    [
     "It was built with vacuum tubes",
     "Both belong to the third generation, integrated circuits."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which processor is matched with what it brought?",
   "o": [
    [
     "80386: 32 bit and support for multitasking",
     "Correct. This is the slide's line for the 80386."
    ],
    [
     "80286: built-in maths co-processor",
     "The built-in maths co-processor came with the 80486."
    ],
    [
     "Pentium II: superscalar, for the first time",
     "Superscalar came with the Pentium; the Pentium II brought MMX."
    ],
    [
     "Core 2: first x86 with dual core",
     "That is Core; Core 2 brought the 64-bit architecture."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which solution is on the slide for making better use of slow DRAM?",
   "o": [
    [
     "Make DRAM \"deeper\" rather than \"wider\"",
     "Deeper means more locations, not more bits at one time; the slide says the opposite."
    ],
    [
     "Slow the processor down to the DRAM speed",
     "The aim is to keep the processor busy; no slide proposes slowing it."
    ],
    [
     "Remove the cache between them",
     "Cache is one of the solutions, so removing it makes the problem worse."
    ],
    [
     "Make DRAM \"wider\" rather than \"deeper\"",
     "Correct. A wider DRAM gives more bits at one time."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which description fits an embedded system?",
   "o": [
    [
     "Is controlled by an external controller",
     "The slide says it has its own internal microprocessor, as opposed to an external controller."
    ],
    [
     "Runs a fixed program for a specific task",
     "Correct. It is a special-purpose computer with its own internal microcontroller."
    ],
    [
     "Is a general purpose computer",
     "The slides call embedded systems special-purpose computers with a dedicated function."
    ],
    [
     "Must be built on the x86 architecture",
     "x86 is dominant outside embedded systems; ARM is used mainly inside them."
    ]
   ],
   "a": 1
  }
 ],
 "3": [
  {
   "q": "120 = 1700, 121 = 5701, 122 = 2700, 123 = 5700; 700 = 0006, 701 = 0007. What is AC after the four instructions?",
   "o": [
    [
     "0013",
     "This adds the old content of 700 (0006) at the end: D + 6 = 13 hex. But 700 was changed by the store."
    ],
    [
     "000D",
     "This is AC after the store. The fourth instruction adds location 700 once more."
    ],
    [
     "001A",
     "Correct. 6 + 7 = 000D, stored in 700. The last add reads the new 700: 000D + 000D = 001A."
    ],
    [
     "0026",
     "26 is the sum in decimal (13 + 13). It must be written in hexadecimal."
    ]
   ],
   "a": 2
  },
  {
   "q": "340 = 1B00, 341 = 2B01, 342 = 5B01; B00 = 0025, B01 = 0003. What is AC at the end?",
   "o": [
    [
     "004A",
     "Correct. The store copies 0025 into B01, so the add gives 0025 + 0025 = 004A."
    ],
    [
     "0028",
     "This uses the old content of B01 (0003), but the second instruction has overwritten it."
    ],
    [
     "0050",
     "This is 25 + 25 added as decimal digits. In hexadecimal 5 + 5 = A, without a carry."
    ],
    [
     "0025",
     "AC keeps 0025 after the store, but the third instruction still adds B01 to it."
    ]
   ],
   "a": 0
  },
  {
   "q": "210 = 1660, 211 = 5661, 212 = 2660; 660 = 00AB, 661 = 0055. In step 5 (the third fetch), which values are in PC, AC and IR, drawn as in the lecture figure?",
   "o": [
    [
     "PC = 213, AC = 0100, IR = 2660",
     "213 appears in the next box, step 6, when the store is executed."
    ],
    [
     "PC = 212, AC = 0100, IR = 5661",
     "This is step 4, the execution of the add. In step 5 the IR already holds the new instruction."
    ],
    [
     "PC = 212, AC = 00AB, IR = 2660",
     "AC changed from 00AB to 0100 in step 4, before the third fetch."
    ],
    [
     "PC = 212, AC = 0100, IR = 2660",
     "Correct. AB + 55 = 100 hex was done in step 4. Step 5 only brings 2660 from 212 into IR."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which 16-bit word means \"add to AC the content of location 6B2\"?",
   "o": [
    [
     "0001 0110 1011 0010",
     "This is 16B2: opcode 0001 loads AC from 6B2 and the old AC is lost."
    ],
    [
     "0101 0110 1011 0010",
     "Correct. Opcode 0101 (add), then 6 = 0110, B = 1011, 2 = 0010: the word 56B2."
    ],
    [
     "0110 1011 0010 0101",
     "This is 6B25: the opcode was put at the end. The opcode is in the first four bits."
    ],
    [
     "0010 0110 1011 0010",
     "This is 26B2: opcode 0010 stores AC to 6B2 and does not add."
    ]
   ],
   "a": 1
  },
  {
   "q": "A program has 5 instructions and no jump. How many boxes (steps) does a full drawing have, with one box for each fetch and each execute?",
   "o": [
    [
     "5",
     "This draws only one box for each instruction; the fetch and the execute are separate steps."
    ],
    [
     "10",
     "Correct. Each instruction needs one fetch box and one execute box: 5 x 2 = 10."
    ],
    [
     "6",
     "6 is the number for three instructions, as in the lecture example."
    ],
    [
     "15",
     "Three boxes per instruction would be right only if an interrupt cycle were drawn as well."
    ]
   ],
   "a": 1
  },
  {
   "q": "User program from t = 0. Interrupt X (low priority, needs 8 units) at t = 5; interrupt Y (high priority, needs 6 units) at t = 9. With priorities (nested), when does the user program resume?",
   "o": [
    [
     "t = 15",
     "At 15 only Y has ended. The processor returns to X, which still needs 4 units."
    ],
    [
     "t = 13",
     "X alone would end at 13. The 6 units of Y must be added."
    ],
    [
     "t = 23",
     "This restarts X from the beginning after Y. The saved context lets X continue where it stopped."
    ],
    [
     "t = 19",
     "Correct. X runs 5 to 9, Y 9 to 15, then X finishes its remaining 4 units: 15 to 19."
    ]
   ],
   "a": 3
  },
  {
   "q": "Same data: X (8 units) at t = 5, Y (6 units) at t = 9, but interrupts are disabled while one is processed. When does Y start?",
   "o": [
    [
     "t = 13",
     "Correct. Y stays pending until X ends: 5 + 8 = 13."
    ],
    [
     "t = 9",
     "Y would start at once only if it could interrupt X, which is the priority approach."
    ],
    [
     "t = 15",
     "15 is when Y ends in the nested case, not when it starts here."
    ],
    [
     "t = 19",
     "19 is when Y ends here: 13 + 6. The question asks for its start."
    ]
   ],
   "a": 0
  },
  {
   "q": "In which order does the processor work for \"interrupts, long I/O wait\" (4 = prepare, 5 = complete)?",
   "o": [
    [
     "1, 4, wait, 5, 2, 4, wait, 5, 3",
     "This is the figure without interrupts: the wait comes directly after section 4."
    ],
    [
     "1, 4, 2a, 5, 2b, 4, 3a, 5, 3b",
     "This is the short I/O wait: the interrupt cuts segments 2 and 3, and nothing waits."
    ],
    [
     "1, 4, 2, wait, 5, 4, 3, wait, 5",
     "Correct. Segment 2 ends at the second WRITE before the I/O is complete, so the processor waits there."
    ],
    [
     "1, 2, 3, 4, wait, 5, 4, wait, 5",
     "The I/O program is called by each WRITE, so section 4 cannot wait until segment 3 is done."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is the first thing that must be saved so that the program continues at instruction i + 1 after the handler?",
   "o": [
    [
     "The start address of the handler",
     "This address is loaded into the PC; it is not information of the interrupted program."
    ],
    [
     "All of main memory",
     "Memory keeps its content by itself; only the state inside the CPU would be lost."
    ],
    [
     "The context, which includes the PC",
     "Correct. PC is about to be set to the handler address, so its old value must be saved in the context."
    ],
    [
     "The interrupt signal",
     "The signal only tells the processor that an interrupt is pending; it does not help it return."
    ]
   ],
   "a": 2
  },
  {
   "q": "A system must address 1M memory locations. How many address lines does its bus need at least?",
   "o": [
    [
     "20",
     "Correct. 20 lines select 2^20 = 1,048,576 = 1M locations."
    ],
    [
     "16",
     "16 lines reach 2^16 = 64K locations only, as in the 8080."
    ],
    [
     "10",
     "2^10 = 1K. 1M is 1K x 1K, so twice as many lines are needed."
    ],
    [
     "32",
     "32 lines give 4G locations. They would work, but it is not the least number."
    ]
   ],
   "a": 0
  },
  {
   "q": "The data bus of a machine is widened from 16 to 32 bits and the address bus stays the same. What changes?",
   "o": [
    [
     "The memory can have twice as many locations",
     "The number of locations depends on the width of the address bus, which did not change."
    ],
    [
     "Two devices can use the bus at once",
     "A bus is used by one device at a time, whatever its width."
    ],
    [
     "The clock signals move to the data bus",
     "Clock signals belong to the control bus together with read/write and interrupt request."
    ],
    [
     "More bits are moved in each transfer",
     "Correct. The width of the data bus is a key of performance; the number of locations stays the same."
    ]
   ],
   "a": 3
  },
  {
   "q": "After the instruction 2941 is executed, AC is empty, because its content was moved to memory.",
   "o": [
    [
     "True",
     "A store copies AC to memory. In step 6 of the lecture figure AC still shows 0005."
    ],
    [
     "False",
     "Correct. AC keeps its value until the next load or add changes it."
    ]
   ],
   "a": 1
  }
 ],
 "4": [
  {
   "q": "A = 40, register R contains 50, AC = 10. Memory (decimal): 25 = 64, 40 = 70, 50 = 8, 70 = 12, 90 = 25, 120 = 31. An instruction uses <b>preindex</b>, EA = (A + (R)). Which operand does it read?",
   "o": [
    [
     "25",
     "25 is the pointer in cell 90. One more memory access is needed to reach the operand."
    ],
    [
     "31",
     "This is postindex: (40) + 50 = 70 + 50 = 120, and cell 120 holds 31."
    ],
    [
     "64",
     "Correct. 40 + 50 = 90, cell 90 holds the pointer 25, and cell 25 holds 64."
    ],
    [
     "12",
     "This is indirect through cell 40 without using R: cell 70 holds 12."
    ]
   ],
   "a": 2
  },
  {
   "q": "A = 40, register R contains 50, AC = 10. Memory (decimal): 25 = 64, 40 = 70, 50 = 8, 70 = 12, 90 = 25, 120 = 31. An instruction uses <b>postindex</b>, EA = (A) + (R). What is the EA?",
   "o": [
    [
     "120",
     "Correct. The contents of cell 40 are 70, plus the contents of R: 70 + 50 = 120."
    ],
    [
     "90",
     "This adds A itself, 40 + 50. In postindex the pointer in cell A is read first."
    ],
    [
     "78",
     "This adds the contents of cell 40 and of cell 50 (70 + 8), but (R) is 50."
    ],
    [
     "25",
     "25 is the EA of preindex: the pointer found in cell 90."
    ]
   ],
   "a": 0
  },
  {
   "q": "10110000 is a signed (two's complement) number, -80. What is it after an arithmetic right shift of 2 bits?",
   "o": [
    [
     "00101100 = 44",
     "Zeros were shifted in, which is a logical shift; the number became positive."
    ],
    [
     "11011000 = -40",
     "This is a shift of one bit only: division by 2."
    ],
    [
     "11000000 = -64",
     "This is the arithmetic left shift by 2, where bits were lost by overflow."
    ],
    [
     "11101100 = -20",
     "Correct. The sign bit is copied twice, and -80 / 4 = -20."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many memory accesses are needed to get the operand with EA = (((A)))?",
   "o": [
    [
     "3",
     "These three reads only produce the effective address; the operand itself is not read yet."
    ],
    [
     "4",
     "Correct. (A), then ((A)), then (((A))) are three reads that give the EA; the fourth reads the operand."
    ],
    [
     "2",
     "Two is the number for simple indirect addressing, EA = (A)."
    ],
    [
     "1",
     "One is the number for direct addressing, EA = A."
    ]
   ],
   "a": 1
  },
  {
   "q": "A 16-bit instruction has a 4-bit opcode and one 12-bit address field. Words are 16 bits. How many memory words can direct and indirect addressing reach?",
   "o": [
    [
     "Direct 65,536, indirect 4096",
     "The two are exchanged: the pointer in memory is a full word, so indirect reaches more."
    ],
    [
     "Direct 4096, indirect 65,536",
     "Correct. Direct is limited by the field, 2^12; indirect by the word length, 2^16."
    ],
    [
     "Both 4096",
     "Only the first cell must be within 4096; the pointer it holds has 16 bits."
    ],
    [
     "Direct 16, indirect 4096",
     "16 = 2^4 is the number of opcodes, not of addresses."
    ]
   ],
   "a": 1
  },
  {
   "q": "An array of one-cell elements begins at address 700. With indexing, which A and R reach the element with index 6?",
   "o": [
    [
     "A = 706, R = 6",
     "EA would be 712, because the index is added twice."
    ],
    [
     "A = 700, R = 706",
     "EA would be 1406. R holds only the distance from the base."
    ],
    [
     "A = 0, R = 6",
     "EA would be 6: the base address of the array is missing."
    ],
    [
     "A = 700, R = 6",
     "Correct. A = base and R = displacement: EA = 700 + 6 = 706. R++ then gives the next element."
    ]
   ],
   "a": 3
  },
  {
   "q": "A stack holds 9 (top), 4, 2. What does it hold, from the top, after a zero-address ADD?",
   "o": [
    [
     "13, 2",
     "Correct. The top two items 9 and 4 are popped and their sum 13 is pushed."
    ],
    [
     "13, 9, 4, 2",
     "ADD pops its operands; they do not stay below the result."
    ],
    [
     "15",
     "This adds all three items. ADD takes only the top two."
    ],
    [
     "9, 6",
     "This adds the two items below the top. The operands are the top two."
    ]
   ],
   "a": 0
  },
  {
   "q": "Register1 = -2. The loop contains: ISZ Register1, Branch loop, ADD A. How many times is the Branch executed before ADD A?",
   "o": [
    [
     "Twice",
     "The second ISZ gives 0, so the branch is skipped that time."
    ],
    [
     "Never",
     "The first ISZ gives -1, which is not zero, so the branch is executed."
    ],
    [
     "Once",
     "Correct. -2 becomes -1 (not zero, branch), then 0 (zero, the branch is skipped)."
    ],
    [
     "Three times",
     "Only two increments are needed to go from -2 to 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "In which case is an arithmetic left shift by 1 <b>not</b> equal to a multiplication by 2?",
   "o": [
    [
     "When the number is negative",
     "-12 shifted left gives -24: negative numbers work because the sign bit is retained."
    ],
    [
     "When the number is odd",
     "Odd numbers matter for the right shift, where the division is truncated."
    ],
    [
     "When overflow occurs",
     "Correct. If a significant bit is lost next to the sign bit, the result does not fit in the word."
    ],
    [
     "When the last bit is 0",
     "The 0 that enters on the right is exactly what doubling needs."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which operation of these preserves all of the bits of the word?",
   "o": [
    [
     "Left rotate",
     "Correct. Rotates are cyclic: the bit leaving on the left enters on the right."
    ],
    [
     "Logical left shift",
     "The bit shifted out on the left is lost and a 0 enters on the right."
    ],
    [
     "Arithmetic right shift",
     "The bit at the right end is lost, and the sign bit is replicated on the left."
    ],
    [
     "Arithmetic left shift",
     "The sign bit is retained, but the bit next to it is lost."
    ]
   ],
   "a": 0
  },
  {
   "q": "The IBM 370 has different opcodes for register to register, register to memory and memory to register moves. How does the VAX do it?",
   "o": [
    [
     "It can move data only between registers",
     "A machine must also reach memory; the slide speaks of one instruction for all movements."
    ],
    [
     "A separate DMA controller does all moves",
     "DMA is a way of doing I/O, not the data transfer instruction of the CPU."
    ],
    [
     "It has more opcodes than the IBM 370",
     "The opposite: one opcode with different kinds of address replaces several opcodes."
    ],
    [
     "One instruction; the operand says register or memory",
     "Correct. Whether an operand is in a register or memory is specified as part of the operand."
    ]
   ],
   "a": 3
  },
  {
   "q": "The increment operation needs a single operand.",
   "o": [
    [
     "True",
     "Correct. Absolute, negate, increment and decrement are single-operand instructions."
    ],
    [
     "False",
     "The number added is always 1, so it does not have to be named as a second operand."
    ]
   ],
   "a": 0
  }
 ],
 "5": [
  {
   "q": "A memory moves 64 bits in each memory cycle. Access time is 30 ns and recovery time is 20 ns. What is the transfer rate?",
   "o": [
    [
     "About 2.13 Gbit/s",
     "This divides 64 bits by the 30 ns access time only. The next access cannot start until the recovery is over."
    ],
    [
     "1.28 Gbit/s",
     "Correct. Cycle time = 30 + 20 = 50 ns, and 64 / (50 × 10<sup>−9</sup>) = 1.28 × 10<sup>9</sup> bits/second."
    ],
    [
     "3.2 Gbit/s",
     "This divides by the recovery time of 20 ns alone and forgets the access time."
    ],
    [
     "6.4 Gbit/s",
     "This divides by 30 − 20 = 10 ns. The two times are added, not subtracted."
    ]
   ],
   "a": 1
  },
  {
   "q": "A memory has 256 K addressable units. What is the length of its address?",
   "o": [
    [
     "8 bits",
     "8 bits cover only 256 units; the K (2<sup>10</sup>) has been forgotten."
    ],
    [
     "10 bits",
     "10 bits cover 1 K units; the factor 256 (2<sup>8</sup>) has been forgotten."
    ],
    [
     "256 bits",
     "256 is a part of the number of units. The address length is the exponent of 2."
    ],
    [
     "18 bits",
     "Correct. 256 K = 2<sup>8</sup> × 2<sup>10</sup> = 2<sup>18</sup>, so A = 18."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why must a DRAM cell be given back its charge at the end of a read?",
   "o": [
    [
     "The charge was fed out to the sense amplifier",
     "Correct. Reading sends the capacitor charge along the bit line, so the stored value must be restored."
    ],
    [
     "The flip-flop has switched to the other state",
     "There is no flip-flop in a DRAM cell; that is the static RAM cell."
    ],
    [
     "The address line needs charge for the next address",
     "The address line is a control signal for the transistor; it does not use the stored charge."
    ],
    [
     "The bit line must be connected to ground first",
     "It is the capacitor that has a side on ground; grounding the bit line is not a step of the read."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the memory cell figure, which terminal does a <b>read</b> use where a write uses \"Data in\"?",
   "o": [
    [
     "Select",
     "Select is present in both drawings: it chooses the cell for a read and for a write."
    ],
    [
     "Control",
     "Control is present in both drawings, coming in at the top of the cell."
    ],
    [
     "Sense",
     "Correct. In the read drawing the third terminal is Sense and its arrow leaves the cell."
    ],
    [
     "Refresh",
     "Refresh is a job of extra circuits in dynamic RAM and is not a terminal in this figure."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which pair has the <b>same</b> erasure entry in the semiconductor memory table?",
   "o": [
    [
     "EPROM and flash memory",
     "EPROM is erased by UV light at chip level, flash electrically at block level."
    ],
    [
     "RAM and EEPROM",
     "Correct. Both are \"electrically, byte-level\", although RAM is volatile and EEPROM is not."
    ],
    [
     "PROM and EPROM",
     "PROM cannot be erased at all, while EPROM is erased by UV light."
    ],
    [
     "EEPROM and flash memory",
     "Both are electrical, but EEPROM works at byte level and flash at block level."
    ]
   ],
   "a": 1
  },
  {
   "q": "A product needs a nonvolatile memory in which single bytes are changed electrically without erasing the rest. Which type fits?",
   "o": [
    [
     "EEPROM",
     "Correct. It can be written into at any time without erasing prior contents, at byte level."
    ],
    [
     "EPROM",
     "Changing an EPROM means erasing the whole chip with UV light first."
    ],
    [
     "PROM",
     "PROM can be programmed only once, so nothing in it can be changed later."
    ],
    [
     "Static RAM",
     "Static RAM changes single bytes easily, but it is volatile and loses them without power."
    ]
   ],
   "a": 0
  },
  {
   "q": "Words 0, 1, 2, ... are placed in turn in 4 banks (word n in bank n mod 4). All banks work in parallel. How many rounds are needed to read words 0 to 11?",
   "o": [
    [
     "12",
     "12 rounds would be needed with a single bank, reading one word at a time."
    ],
    [
     "4",
     "4 is the number of banks, which is the number of words read in one round."
    ],
    [
     "3",
     "Correct. Each round reads 4 consecutive words, so 12 / 4 = 3 rounds."
    ],
    [
     "1",
     "One round can give only one word from each bank, which is 4 words, not 12."
    ]
   ],
   "a": 2
  },
  {
   "q": "A memory cell always returns 1, whatever is written to it, since the chip left the factory. What is this?",
   "o": [
    [
     "A soft error",
     "A soft error changes contents once and leaves the cell working; this cell never works."
    ],
    [
     "Charge leakage",
     "Leakage is normal in dynamic RAM and is repaired by refreshing, not a cell stuck forever."
    ],
    [
     "Volatility",
     "Volatility means losing data when the power is lost, while this cell fails with the power on."
    ],
    [
     "A hard failure",
     "Correct. It is a permanent physical defect, stuck at 1, caused here by a manufacturing defect."
    ]
   ],
   "a": 3
  },
  {
   "q": "What does the burst mode of SDRAM save <b>after the first access</b>?",
   "o": [
    [
     "The refresh of the capacitors",
     "SDRAM is still dynamic RAM, so its capacitors must be refreshed as usual."
    ],
    [
     "Address setup and line pre-charge time",
     "Correct. Address setup time and row and column line pre-charge time are eliminated, and data goes out as a block."
    ],
    [
     "The use of the external clock signal",
     "Burst mode depends on the clock: the data units go out synchronously with it."
    ],
    [
     "The need for the row and column lines",
     "The lines are still there; only their pre-charge time is saved after the first access."
    ]
   ],
   "a": 1
  },
  {
   "q": "A bus is 64 bits wide and the memory clock is 200 MHz. What is the theoretical peak rate of DDR-SDRAM?",
   "o": [
    [
     "25,600 Mbit/s",
     "Correct. 200 M cycles × 2 transfers per cycle × 64 bits = 25,600 Mbit/s."
    ],
    [
     "12,800 Mbit/s",
     "This is the single data rate SDRAM result: 200 × 64, with one transfer per clock."
    ],
    [
     "51,200 Mbit/s",
     "This uses four transfers per clock; DDR transfers twice, on the two edges."
    ],
    [
     "400 Mbit/s",
     "This is the number of transfers (400 million per second) without the 64 bits of each one."
    ]
   ],
   "a": 0
  },
  {
   "q": "What does the mode register of an SDRAM specify (older slides)?",
   "o": [
    [
     "The number of memory banks on the board",
     "Banks are fixed by the hardware design; the register does not create them."
    ],
    [
     "The reference value of the sense amplifier",
     "That value belongs to the circuit which reads a cell and is not set by the mode register."
    ],
    [
     "The burst length, and it can adjust the latency",
     "Correct. Burst length is the number of separate data units fed onto the bus; latency can also be adjusted."
    ],
    [
     "Which cells have a hard failure",
     "Finding errors is the job of the error detecting and correcting logic of main memory."
    ]
   ],
   "a": 2
  },
  {
   "q": "Non-erasable memory must, as a practical matter, be non-volatile.",
   "o": [
    [
     "True",
     "Correct. If the data were lost with the power, it could never be written again by a normal memory cycle."
    ],
    [
     "False",
     "The slide states exactly this. Memory that cannot be altered would be useless if it lost its data with the power."
    ]
   ],
   "a": 0
  }
 ],
 "6": [
  {
   "q": "A computer has a 32-bit byte address, a direct-mapped cache of 128 KB and blocks of 32 bytes. What are the tag, line and word sizes?",
   "o": [
    [
     "Tag 10, line 17, word 5",
     "17 bits is log<sub>2</sub> of the cache size in bytes. The number of lines is 128 KB / 32 = 4096."
    ],
    [
     "Tag 15, line 12, word 5",
     "Correct. Word = log<sub>2</sub> 32 = 5; lines = 4096 = 2<sup>12</sup>; tag = 32 − 12 − 5 = 15."
    ],
    [
     "Tag 17, line 10, word 5",
     "A 10-bit field means 1024: these are the sizes for 4-way mapping, with 1024 sets."
    ],
    [
     "Tag 20, line 12, word 0",
     "The word field cannot be 0 bits: a block of 32 bytes needs 5 bits to choose a byte."
    ]
   ],
   "a": 1
  },
  {
   "q": "The same 128 KB cache with 32-byte blocks and a 32-bit address becomes <b>4-way</b> set associative. How long is the tag?",
   "o": [
    [
     "13 bits",
     "This moves 2 bits the wrong way: more ways means fewer sets and a longer tag."
    ],
    [
     "15 bits",
     "15 bits is the tag in direct mapping, before the lines were grouped into sets."
    ],
    [
     "27 bits",
     "27 = 32 − 5 is the associative tag, when there is no set field at all."
    ],
    [
     "17 bits",
     "Correct. 4096 lines / 4 = 1024 sets, so set = 10 bits and tag = 32 − 10 − 5 = 17."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the lecture system with <b>direct</b> mapping, which address uses the same line as 0A1230 but holds a <b>different</b> block?",
   "o": [
    [
     "1B1230",
     "Correct. Both give line 048C, with tags 0A and 1B, so they replace each other."
    ],
    [
     "0A5230",
     "This gives line 148C. The two addresses differ inside the line field."
    ],
    [
     "0A1231",
     "This is the next byte of the same block: same tag, same line, only the word differs."
    ],
    [
     "0B1234",
     "This is 4 bytes further in its area, so it uses the next line, 048D."
    ]
   ],
   "a": 0
  },
  {
   "q": "A 2-way set-associative cache of 8 slots with <b>LRU</b> starts empty. Blocks 2, 10, 2, 18, 2, 10 are used in this order. How many hits are there?",
   "o": [
    [
     "0",
     "0 is the direct mapping result, where all three blocks share slot 2."
    ],
    [
     "1",
     "1 is the FIFO result: FIFO removes block 2 when 18 arrives, so the fifth access misses."
    ],
    [
     "2",
     "Correct. All are in set 2: 2 M, 10 M, 2 H, 18 M (removes 10), 2 H, 10 M."
    ],
    [
     "3",
     "3 is the fully associative result, where no block has to leave."
    ]
   ],
   "a": 2
  },
  {
   "q": "A 2-way set holds blocks 6 (entered first) and 9. Block 6 has just been used again. A new block arrives. Which block leaves under FIFO and under LRU?",
   "o": [
    [
     "FIFO: 9, LRU: 6",
     "The two are exchanged: FIFO looks at the time of entry, LRU at the last use."
    ],
    [
     "FIFO: 6, LRU: 9",
     "Correct. Block 6 entered first, so FIFO removes it; block 9 is the least recently used."
    ],
    [
     "FIFO: 6, LRU: 6",
     "FIFO does remove 6, but LRU keeps it because it has just been used."
    ],
    [
     "FIFO: 9, LRU: 9",
     "LRU does remove 9, but FIFO removes the block that entered first, which is 6."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the lecture system (16 K lines), how many stored tags are compared for one address in <b>associative</b> mapping?",
   "o": [
    [
     "1",
     "One comparison is enough only in direct mapping, where the line field gives the place."
    ],
    [
     "2",
     "Two comparisons belong to the 2-way set-associative cache: the two lines of one set."
    ],
    [
     "22",
     "22 is the length of the tag in bits, not the number of tags compared."
    ],
    [
     "16,384",
     "Correct. The control logic must examine every line's tag, and there are 2<sup>14</sup> = 16,384 lines."
    ]
   ],
   "a": 3
  },
  {
   "q": "How much memory do the <b>tags</b> of the lecture cache (16 K lines) need in associative mapping?",
   "o": [
    [
     "16 KB",
     "16 KB is for direct mapping: 16 K × 8 bits. The associative tag has 22 bits."
    ],
    [
     "18 KB",
     "18 KB is for the 2-way mapping: 16 K × 9 bits."
    ],
    [
     "44 KB",
     "Correct. 16 K × 22 bits = 352 K bits, and 352 / 8 = 44 KB, on top of the 64 KB of data."
    ],
    [
     "48 KB",
     "48 KB uses the full 24-bit address as the tag, but the 2 word bits are not stored."
    ]
   ],
   "a": 2
  },
  {
   "q": "Why must a <b>logical</b> cache be flushed on each context switch?",
   "o": [
    [
     "Different applications use the same virtual address space",
     "Correct. The same virtual address means different data in another application, so the old contents would be wrong."
    ],
    [
     "The MMU has to translate the address before the cache is accessed",
     "In a logical cache the access comes before the translation; that is why it is faster."
    ],
    [
     "Its data are stored using main memory physical addresses",
     "That describes the physical cache, which does not have this problem."
    ],
    [
     "Main memory loses its contents when the program changes",
     "Main memory keeps its contents while there is power; a context switch does not erase it."
    ]
   ],
   "a": 0
  },
  {
   "q": "A program writes 25 times to words of one cached block; then the block is replaced once. How many main memory write operations happen with write through and with write back?",
   "o": [
    [
     "1 and 25",
     "The two policies are exchanged: write through is the one that writes every time."
    ],
    [
     "25 and 25",
     "Write back does not write on every update; it only sets the update bit."
    ],
    [
     "25 and 1",
     "Correct. Write through writes each time; write back writes the block once, at replacement."
    ],
    [
     "25 and 0",
     "The update bit is set, so the block must be written to main memory before it is lost."
    ]
   ],
   "a": 2
  },
  {
   "q": "A bigger cache is always faster, without any limit.",
   "o": [
    [
     "True",
     "The slide limits this: more cache is faster only up to a point."
    ],
    [
     "False",
     "Correct. More cache is faster up to a point, because checking the cache for data takes time."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the lecture system with 2-way mapping (9 + 13 + 2), which addresses all map to set 0?",
   "o": [
    [
     "000000, 00A000, 00B000, 00C000",
     "This is the list printed on the slide, but it gives sets 0000, 0800, 0C00 and 1000 (hex) ‡."
    ],
    [
     "000000, 000004, 000008, 00000C",
     "These are neighbouring blocks, so they go to sets 0, 1, 2 and 3."
    ],
    [
     "000000, 002000, 004000, 006000",
     "These are 8 KB apart and give sets 0000, 0800, 1000 and 1800 (hex)."
    ],
    [
     "000000, 008000, 010000, 018000",
     "Correct. They are 32 KB apart (2<sup>13</sup> sets × 4 bytes), so only the tag changes: 0, 1, 2, 3."
    ]
   ],
   "a": 3
  },
  {
   "q": "A cache has 64 lines. It is changed from 2-way to 4-way set associative. What happens to the number of sets?",
   "o": [
    [
     "It goes from 32 to 16",
     "Correct. n = m / k: 64 / 2 = 32 and 64 / 4 = 16, so the set field loses one bit."
    ],
    [
     "It goes from 16 to 32",
     "This is reversed: more lines in each set leaves fewer sets."
    ],
    [
     "It goes from 128 to 256",
     "This multiplies the lines by k. The rule m = n × k means n = m / k."
    ],
    [
     "It stays at 64",
     "64 is the number of lines, which stays the same; the number of sets changes."
    ]
   ],
   "a": 0
  }
 ],
 "7": [
  {
   "q": "A RAID 4 array has X0 = 1101, X2 = 0110, X3 = 1000 and parity X4 = 1010. Drive X1 has failed. What was on it?",
   "o": [
    [
     "0011",
     "This is X0 ⊕ X2 ⊕ X3 without the parity disk. The parity word must be included."
    ],
    [
     "1001",
     "Correct. 1010 ⊕ 1000 = 0010, 0010 ⊕ 0110 = 0100, 0100 ⊕ 1101 = 1001."
    ],
    [
     "0110",
     "This is the inverse of the right word, the result of making the ones odd instead of even."
    ],
    [
     "1111",
     "This is the OR of the remaining words; reconstruction uses XOR."
    ]
   ],
   "a": 1
  },
  {
   "q": "In RAID 4 the old parity is X4 = 0110. Block X1 is changed from 1100 to 0101. The new parity X4' is:",
   "o": [
    [
     "1010",
     "This is X4 ⊕ X1 only. The new value X1' was not added."
    ],
    [
     "0011",
     "This is X4 ⊕ X1' only. The old value X1 was not removed."
    ],
    [
     "1001",
     "This is X1 ⊕ X1' only. It shows which bits changed but forgets the old parity."
    ],
    [
     "1111",
     "Correct. X4' = X4 ⊕ X1 ⊕ X1' = 0110 ⊕ 1100 ⊕ 0101 = 1111."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the RAID 5 figure with 5 disks (0 to 4), P(0-3) is on disk 4, P(4-7) on disk 3 and P(8-11) on disk 2. Where is P(12-15)?",
   "o": [
    [
     "Disk 1",
     "Correct. The parity moves one disk to the left in each row: 4, 3, 2, 1, then 0 for P(16-19)."
    ],
    [
     "Disk 4",
     "Parity always on disk 4 would be RAID 4, with its bottleneck."
    ],
    [
     "Disk 0",
     "Disk 0 holds the parity of the next row, P(16-19); in this row it holds block 12."
    ],
    [
     "Disk 3",
     "Disk 3 already holds P(4-7); it gets parity again only after all disks had their turn."
    ]
   ],
   "a": 0
  },
  {
   "q": "Under constant linear velocity, what happens for positions nearer the outer edge of the disk?",
   "o": [
    [
     "Track capacity increases and rotational delay decreases",
     "The first half is right, but the disk turns more slowly there, so the wait for a sector is longer."
    ],
    [
     "Both track capacity and rotational delay decrease",
     "Both go the other way: outer tracks are longer and the disk turns more slowly."
    ],
    [
     "Both track capacity and rotational delay increase",
     "Correct. A longer track holds more data and the slower rotation makes the wait longer."
    ],
    [
     "Track capacity stays the same and rotational delay increases",
     "A constant track capacity is the property of CAV, where every track has the same number of bits."
    ]
   ],
   "a": 2
  },
  {
   "q": "A CD-ROM holds 73.2 minutes of audio at single speed. If a drive could keep a steady 8x, how long would it need to read the whole disk?",
   "o": [
    [
     "About 9.2 minutes",
     "Correct. 73.2 / 8 = 9.15 minutes: the speed is quoted as a multiple of the audio speed."
    ],
    [
     "About 586 minutes",
     "This multiplies 73.2 by 8. A faster drive needs less time, not more."
    ],
    [
     "About 65 minutes",
     "This subtracts 8 from 73.2. 8x is a multiple of the speed, not 8 minutes saved."
    ],
    [
     "73.2 minutes",
     "This is the single speed time. Audio is played at 1x, but data can be read at multiples."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which pair of RAID levels uses parallel access?",
   "o": [
    [
     "RAID 0 and RAID 1",
     "The comparison table puts these in the categories striping and mirroring, not parallel access."
    ],
    [
     "RAID 4 and RAID 5",
     "These are independent access: each disk operates on its own with large stripes."
    ],
    [
     "RAID 5 and RAID 6",
     "Both have distributed parity and belong to the independent access group."
    ],
    [
     "RAID 2 and RAID 3",
     "Correct. Their disks are synchronized and work together, which gives the highest transfer rates."
    ]
   ],
   "a": 3
  },
  {
   "q": "In RAID 6, how many disks must fail before data is lost?",
   "o": [
    [
     "One",
     "One failed disk already loses data only in RAID 0; RAID 6 keeps working."
    ],
    [
     "Three",
     "Correct. Two independent parity blocks rebuild two lost disks; the third failure loses data."
    ],
    [
     "Two",
     "Two failures lose data with one parity, as in RAID 3, 4 or 5. RAID 6 has a second parity."
    ],
    [
     "All the disks",
     "With only two parity blocks in a row, losing three disks already leaves too little to rebuild from."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which data is stored in the ID field of an ST506 sector?",
   "o": [
    [
     "The 512 bytes of the user and a CRC",
     "This is the data field: synch byte, 512 data bytes and CRC, 515 bytes in total."
    ],
    [
     "The name of the file and its owner",
     "File names belong to the operating system; the format only marks tracks and sectors."
    ],
    [
     "Synch byte, track, head and sector numbers, and CRC",
     "Correct. 1 + 2 + 1 + 1 + 2 = 7 bytes that let the drive identify the sector."
    ],
    [
     "Only empty space between two sectors",
     "Empty space is the job of the gaps 1, 2 and 3, which are 17, 41 and 20 bytes."
    ]
   ],
   "a": 2
  },
  {
   "q": "A system must handle very large sequential transfers as fast as possible, and one redundant disk is affordable. Which level fits best?",
   "o": [
    [
     "RAID 3",
     "Correct. It has one parity disk and, with RAID 2, the highest transfer capacity of all listed alternatives."
    ],
    [
     "RAID 2",
     "It has the same high transfer capacity but needs several check disks, is expensive and not used."
    ],
    [
     "RAID 0",
     "It is very fast but has no redundant disk at all, so a failure loses data."
    ],
    [
     "RAID 4",
     "It has one parity disk, but it suits many small independent requests, and its large writes are significantly slower than a single disk."
    ]
   ],
   "a": 0
  },
  {
   "q": "Why is the capacity of Blu-ray much higher than that of DVD?",
   "o": [
    [
     "It uses a longer wavelength red laser and larger pits",
     "It is the opposite: a shorter wavelength, blue-violet laser and smaller pits."
    ],
    [
     "Its disk is much larger than 12 cm",
     "The lecture gives the laser, the pits and the layer position as the reasons, not a bigger disk."
    ],
    [
     "It rotates at a constant angular velocity",
     "The way of rotation is not a reason given for the capacity; CAV would even waste space on the outer tracks."
    ],
    [
     "It uses a shorter wavelength laser and smaller pits",
     "Correct. The data layer is also closer to the laser, which gives a tighter focus and less distortion."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the advantage of striping data by cylinder on a disk with multiple platters?",
   "o": [
    [
     "Each head can move to a different track at the same time",
     "The heads are joined and aligned, so they always stand over the same cylinder."
    ],
    [
     "It reduces head movement and increases the transfer rate",
     "Correct. All tracks of the cylinder can be used without a new seek."
    ],
    [
     "It keeps a second copy of the data on another platter",
     "A second copy is mirroring. Striping by cylinder only chooses where the data is placed."
    ],
    [
     "It removes the rotational delay completely",
     "The disk still has to turn until the sector arrives under the head; only seeks are saved."
    ]
   ],
   "a": 1
  },
  {
   "q": "Order the steps of a random access on a CD-ROM.",
   "o": [
    [
     "Read address, set the speed, move the head, adjust",
     "The address cannot be read before the head is near the place and the speed is right."
    ],
    [
     "Set the speed, read address, move the head, adjust",
     "The right speed depends on the position (CLV), so the head moves to the rough position first."
    ],
    [
     "Move the head to a rough position, set the speed, read address, adjust",
     "Correct. This is the order of the slide, and these steps make it slower than a hard drive."
    ],
    [
     "Move the head to the exact sector, then transfer the data at once",
     "The head reaches only a rough position; it must read an address and correct itself."
    ]
   ],
   "a": 2
  }
 ],
 "8": [
  {
   "q": "Main memory sends 4 KB to a slow printer. Why does the I/O module buffer the data?",
   "o": [
    [
     "To check whether the data contains errors",
     "Finding errors is a separate function (error detection), not the reason for buffering."
    ],
    [
     "To convert the data into ink on the paper",
     "Changing the form of energy is the work of the transducer inside the printer."
    ],
    [
     "To take a rapid burst and pass it on at the rate of the printer",
     "Correct. The memory is free after the burst, and the device receives the data at its own rate."
    ],
    [
     "To make the printer as fast as the memory",
     "The device keeps its own data rate; the buffer only hides the difference in speed."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the external device block diagram, which signals go from the device to the I/O module only?",
   "o": [
    [
     "Status signals",
     "Correct. They leave the control logic and tell the module the state of the device."
    ],
    [
     "Control signals",
     "These go the other way: from the I/O module to the device."
    ],
    [
     "Data bits",
     "Data bits go in both directions, to and from the I/O module."
    ],
    [
     "Address lines",
     "Address lines belong to the system bus side of the I/O module, not to the device link."
    ]
   ],
   "a": 0
  },
  {
   "q": "In interrupt-driven input, the CPU has just been interrupted. What must it do before it fetches the data?",
   "o": [
    [
     "Issue the read command again",
     "The next read command comes after the word has been stored, if the block is not done."
    ],
    [
     "Save the context (registers)",
     "Correct. The interrupted program must be able to continue later with the same register values."
    ],
    [
     "Clear the main memory",
     "Nothing in memory is cleared; the new word is stored in the place kept for it."
    ],
    [
     "Send the starting address to the DMA controller",
     "No DMA controller takes part in interrupt-driven I/O; the CPU moves the word itself."
    ]
   ],
   "a": 1
  },
  {
   "q": "Line A has priority 5 and line B has priority 2 (a larger number is higher). The CPU is serving B when A interrupts. What happens?",
   "o": [
    [
     "A waits until B is finished",
     "That would happen if A had the lower priority. Here A is higher."
    ],
    [
     "Both routines are cancelled",
     "Interrupts are not cancelled; the CPU saves the context so that it can return."
    ],
    [
     "The CPU serves both at the same time",
     "One CPU serves one routine at a time; the priority decides which one is first."
    ],
    [
     "The routine of B is interrupted, A is served, then B continues",
     "Correct. Higher priority lines can interrupt lower priority lines."
    ]
   ],
   "a": 3
  },
  {
   "q": "DMA must read 300 words into memory starting at address 1000 (one word for each address). Which statement is right?",
   "o": [
    [
     "The CPU is interrupted 300 times and the last address is 1299",
     "The address is right, but the DMA controller interrupts only once, when the block is finished."
    ],
    [
     "The CPU is interrupted once and the last address is 1300",
     "The count starts at 1000 itself, so 300 words end one address earlier."
    ],
    [
     "The CPU is interrupted once and the last address is 1299",
     "Correct. One interrupt when finished, and 1000 + 300 - 1 = 1299."
    ],
    [
     "The CPU is not interrupted and the last address is 1299",
     "The controller sends an interrupt when finished, otherwise the CPU would not know."
    ]
   ],
   "a": 2
  },
  {
   "q": "How many times is the CPU suspended to transfer 40 words with an integrated DMA controller, and with a detached one on a single bus?",
   "o": [
    [
     "40 and 80",
     "Correct. Once per word when integrated (40 × 1) and twice per word when detached (40 × 2)."
    ],
    [
     "80 and 40",
     "The two are swapped: the detached controller is the one that uses the bus twice."
    ],
    [
     "40 and 40",
     "This forgets the extra step from the I/O module to the DMA over the same bus in the detached case."
    ],
    [
     "1 and 2",
     "These are the numbers for one word, but the transfer has 40 words."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the third DMA configuration, what is connected directly to the system bus?",
   "o": [
    [
     "The processor, the memory and all the I/O modules",
     "The I/O modules hang on the separate I/O bus, behind the DMA module."
    ],
    [
     "The processor, the DMA module and the memory",
     "Correct. The DMA module joins the system bus to the I/O bus that carries the I/O modules."
    ],
    [
     "The DMA module and the I/O modules only",
     "The processor and the memory must also be on the system bus; the I/O modules are not."
    ],
    [
     "The I/O modules only",
     "It is the opposite: the I/O modules are the ones moved away to their own bus."
    ]
   ],
   "a": 1
  },
  {
   "q": "What do programmed I/O and interrupt-driven I/O have in common?",
   "o": [
    [
     "The CPU waits in a loop until the device is ready",
     "Only programmed I/O has the \"Not ready\" loop; interrupt-driven I/O removes it."
    ],
    [
     "The I/O module writes the block directly into memory",
     "In both the word goes to the CPU first; writing without the CPU is DMA."
    ],
    [
     "One command is enough for the whole block",
     "Both flowcharts return to the read command for every word; one command is DMA."
    ],
    [
     "Every word passes through the CPU on its way to memory",
     "Correct. Both flowcharts have I/O to CPU and then CPU to memory, so the CPU is tied up in the transfer."
    ]
   ],
   "a": 3
  },
  {
   "q": "Older slides: the processor asks an I/O module whether a disk is powered on. Which type of I/O command is it?",
   "o": [
    [
     "Control",
     "A control command tells the module what to do, e.g. spin up disk; here only a question is asked."
    ],
    [
     "Read",
     "A read command obtains an item of data from the peripheral, not its power state."
    ],
    [
     "Test",
     "Correct. Test commands check status: power? error?"
    ],
    [
     "Write",
     "A write command takes data from the data bus and sends it to the peripheral."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which transfer happens in the box \"Write word into memory\" of the programmed I/O flowchart?",
   "o": [
    [
     "I/O to CPU",
     "This is the label of the box before it, \"Read word from I/O module\"."
    ],
    [
     "CPU to memory",
     "Correct. The word is already in the CPU, which now stores it in memory."
    ],
    [
     "I/O to memory",
     "A direct path without the CPU exists only in DMA."
    ],
    [
     "CPU to I/O",
     "This is the label of the first box, \"Issue Read command to I/O module\"."
    ]
   ],
   "a": 1
  },
  {
   "q": "A sensor system that monitors and controls the temperature of a machine is which category of external device?",
   "o": [
    [
     "Machine readable",
     "Correct. It communicates with equipment, for monitoring and control."
    ],
    [
     "Human readable",
     "That category communicates with the computer user, like a screen or keyboard."
    ],
    [
     "Communication",
     "That category communicates with remote devices, by a modem or a NIC."
    ]
   ],
   "a": 0
  },
  {
   "q": "A designer wants the lowest use of the system bus, with many I/O modules added to one common bus behind a single DMA module. Which configuration fits?",
   "o": [
    [
     "Single bus, detached DMA",
     "It uses the system bus twice for every transfer, the worst case."
    ],
    [
     "No DMA, programmed I/O",
     "Here every word passes through the CPU over the system bus, and the CPU also reads the status."
    ],
    [
     "Separate I/O bus",
     "Correct. The I/O bus supports all DMA enabled devices, and the system bus is used once per transfer."
    ],
    [
     "Single bus, integrated DMA",
     "It also uses the bus once, but the devices are attached to the DMA module itself, not to a common I/O bus."
    ]
   ],
   "a": 2
  }
 ],
 "9": [
  {
   "q": "Which pair gives the outputs of the ALU in the lecture figure?",
   "o": [
    [
     "Control unit and registers",
     "These two are the inputs, on the left side of the figure."
    ],
    [
     "Main memory and I/O",
     "The figure does not connect the ALU to memory or I/O directly, only to registers."
    ],
    [
     "Flags and control unit",
     "The flags are an output, but the control unit is an input that sends the orders."
    ],
    [
     "Registers and flags",
     "Correct. The result goes to the registers, and the flags describe it."
    ]
   ],
   "a": 3
  },
  {
   "q": "What is the 8-bit twos complement code of -41, if 41 = 00101001?",
   "o": [
    [
     "10101001",
     "This is the sign-magnitude code: only the sign bit was changed."
    ],
    [
     "11010111",
     "Correct. Invert 00101001 to get 11010110, then add 1."
    ],
    [
     "11010110",
     "The bits were inverted, but the last step, adding 1, is missing."
    ],
    [
     "00101010",
     "1 was added without inverting the bits, so this is simply +42."
    ]
   ],
   "a": 1
  },
  {
   "q": "Compute 3 - 6 in 4-bit twos complement.",
   "o": [
    [
     "0011 + 0110 = 1001",
     "6 was added without its complement, so this is the code of 3 + 6."
    ],
    [
     "0011 + 1001 = 1100",
     "6 was only inverted to 1001. The +1 is missing, so the result reads -4."
    ],
    [
     "0011 + 1010 = 1101",
     "Correct. -6 = 1010, and 1101 is the code of -3."
    ],
    [
     "1101 + 0110 = 0011",
     "The minuend 3 was complemented, so this computes 6 - 3 = 3."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which 4-bit twos complement operation overflows?",
   "o": [
    [
     "-6 - 5",
     "Correct. -11 is below -8. 1010 + 1011 = 1 0101 looks positive, although both numbers are negative."
    ],
    [
     "7 - 7",
     "0111 + 1001 = 1 0000. The carry is dropped and the answer 0 is right."
    ],
    [
     "-4 - 4",
     "The result -8 is the smallest 4-bit value: 1100 + 1100 = 1 1000, so it still fits."
    ],
    [
     "5 - 8",
     "5 + (-8) = 0101 + 1000 = 1101 = -3, which is inside the range -8 to +7."
    ]
   ],
   "a": 0
  },
  {
   "q": "Multiply 15 by 11 with M = 1111 and Q = 1011. What is the row after the Add of cycle 2?",
   "o": [
    [
     "C = 0, A = 0110, Q = 1101",
     "The sum 0111 + 1111 = 1 0110 has a carry, so C must be 1."
    ],
    [
     "C = 0, A = 1011, Q = 0110",
     "This is the row after the shift of cycle 2, one row later."
    ],
    [
     "C = 1, A = 0110, Q = 1011",
     "Q was not updated by the shift of cycle 1. It became 1101 there."
    ],
    [
     "C = 1, A = 0110, Q = 1101",
     "Correct. After cycle 1 A = 0111 and Q = 1101. Then 0111 + 1111 = 1 0110."
    ]
   ],
   "a": 3
  },
  {
   "q": "In which cycles is M added when the multiplier is Q = 0110?",
   "o": [
    [
     "Cycles 1 and 4",
     "Those bits of 0110 are 0. This would be the multiplier 1001."
    ],
    [
     "Cycles 2 and 3",
     "Correct. The bits are read from the right: 0, 1, 1, 0."
    ],
    [
     "Cycles 1 and 2",
     "The first bit from the right is 0, so cycle 1 only shifts."
    ],
    [
     "All four cycles",
     "A cycle adds M only if Q0 = 1 in that cycle, and two bits here are 0."
    ]
   ],
   "a": 1
  },
  {
   "q": "A full execution table has 1 initial row, 4 shift rows and 1 add row. Which multiplier could it be?",
   "o": [
    [
     "0000",
     "With no 1 in the multiplier there would be no add row at all."
    ],
    [
     "1111",
     "This multiplier has four 1s and would give four add rows."
    ],
    [
     "0100",
     "Correct. It has exactly one 1, so there is one add, in cycle 3."
    ],
    [
     "1010",
     "This multiplier has two 1s, so the table would have two add rows."
    ]
   ],
   "a": 2
  },
  {
   "q": "What does the Shift and Add Control Logic read to decide on an Add?",
   "o": [
    [
     "Q0",
     "Correct. An arrow goes from Q0 up to the control logic in the block diagram."
    ],
    [
     "M0",
     "M only feeds the adder. No bit of M is tested in the diagram or the flowchart."
    ],
    [
     "C",
     "C keeps the carry and passes it to A in the shift. It does not decide the add."
    ],
    [
     "A0",
     "A0 moves into Q in the shift. The decision depends on the multiplier bit."
    ]
   ],
   "a": 0
  },
  {
   "q": "After the third cycle of 10 × 6 (M = 1010, Q = 0110), A = 0111 and Q = 1000. What are A and Q at the end?",
   "o": [
    [
     "A = 0111, Q = 1000",
     "n = 4, so one cycle is left. Q0 = 0 still means a shift."
    ],
    [
     "A = 1000, Q = 1100",
     "M was added before the shift, but Q0 = 0 in this cycle, so there is no add."
    ],
    [
     "A = 1111, Q = 0000",
     "This is a left shift. All shifts in this method are to the right."
    ],
    [
     "A = 0011, Q = 1100",
     "Correct. Q0 = 0, so only shift right: 0111 1000 becomes 0011 1100 = 60."
    ]
   ],
   "a": 3
  },
  {
   "q": "Convert 110.011 to decimal.",
   "o": [
    [
     "6.75",
     "The last two places were read as 0.5 and 0.25, but they are 0.25 and 0.125."
    ],
    [
     "6.375",
     "Correct. 4 + 2 = 6, and 0.25 + 0.125 = 0.375."
    ],
    [
     "6.3",
     "The bits 011 were read as the number 3. After the point the places are fractions."
    ],
    [
     "3.375",
     "The left side 110 is 4 + 2 = 6. It was read in reverse order as 011."
    ]
   ],
   "a": 1
  },
  {
   "q": "What does the lecture say about a fixed binary point?",
   "o": [
    [
     "It is impossible in binary",
     "It is possible: 1001.1010 is read with the point in an agreed place."
    ],
    [
     "It needs a sign bit for the point",
     "A sign bit shows positive or negative. It says nothing about the place of the point."
    ],
    [
     "It is very limited",
     "Correct. The place of the point never changes, so the range of numbers is small."
    ],
    [
     "It raises the question of how to show where the point is",
     "That question is asked about the moving point, whose place changes."
    ]
   ],
   "a": 2
  },
  {
   "q": "Why does this hardware shift A and Q to the right?",
   "o": [
    [
     "It lines up the running sum with the next partial product, which is worth one place more",
     "Correct. Moving the sum right has the same effect as writing the next partial product one column to the left."
    ],
    [
     "It divides the product by 2 to stop overflow",
     "No value is lost from the product: the bit leaving A is kept in Q."
    ],
    [
     "It changes the sign of the partial product",
     "The numbers are unsigned here, so there is no sign to change."
    ],
    [
     "It clears the multiplicand for the next cycle",
     "M is not shifted or cleared. It is needed again in every add."
    ]
   ],
   "a": 0
  }
 ],
 "10": [
  {
   "q": "The IR holds 1011 0000 0010 0101. What does it mean?",
   "o": [
    [
     "Input/output instruction",
     "Bit 15 is 1, but bits 14-12 are 011, not 111."
    ],
    [
     "Memory-reference, direct address",
     "Bit 15 is the mode bit and it is 1, which means indirect."
    ],
    [
     "Memory-reference, indirect address",
     "Correct. Bit 15 = 1 is indirect, and the op-code 011 is in the range 0 to 6."
    ],
    [
     "Register-reference instruction",
     "That needs 0 in bit 15 and 111 in bits 14-12."
    ]
   ],
   "a": 2
  },
  {
   "q": "With a 12-bit address field, how many memory locations can the basic computer address directly?",
   "o": [
    [
     "4096",
     "Correct. 2<sup>12</sup> = 4096 different addresses."
    ],
    [
     "65536",
     "2<sup>16</sup> would use the whole instruction as an address, with no op-code left."
    ],
    [
     "4095",
     "4095 is the largest address. Address 0 also counts, so there are 4096."
    ],
    [
     "12",
     "12 is the number of address bits, not the number of locations."
    ]
   ],
   "a": 0
  },
  {
   "q": "In which step of the instruction cycle does the control unit pass information to the function units, for example the ALU?",
   "o": [
    [
     "Decode",
     "In decode the instruction inside the IR is interpreted. The units are used after it."
    ],
    [
     "Execute",
     "Correct. The control unit passes the decoded information to the relevant units in this step."
    ],
    [
     "Fetch",
     "Fetch only copies the next instruction from memory to the IR."
    ],
    [
     "Store",
     "Store writes the finished result to main memory or an output device."
    ]
   ],
   "a": 1
  },
  {
   "q": "If AX = 0011000000111001b and we execute MOV AL,0, what is AX?",
   "o": [
    [
     "0000000000000000b",
     "Only the low half was changed. AH keeps 00110000b."
    ],
    [
     "0000000000111001b",
     "That is the result of MOV AH,0, which clears the high half."
    ],
    [
     "0011000000111001b",
     "AL is a part of AX, so AX changes with it."
    ],
    [
     "0011000000000000b",
     "Correct. AL is the low 8 bits. AH = 00110000b stays."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many values can be represented in signed magnitude with m = 5, counted as different numbers?",
   "o": [
    [
     "32",
     "There are 32 codes, but two of them (+0 and -0) are the same number."
    ],
    [
     "31",
     "Correct. The range is -15 to +15, which is 31 different numbers."
    ],
    [
     "15",
     "15 is the largest value, not the count of values."
    ],
    [
     "63",
     "63 would be the count for m = 6, whose range is -31 to +31."
    ]
   ],
   "a": 1
  },
  {
   "q": "Y + XY' equals",
   "o": [
    [
     "Y",
     "This would need XY' = 0 always, but for X = 1, Y = 0 it is 1."
    ],
    [
     "X",
     "For X = 0, Y = 1 the expression is 1, but X is 0."
    ],
    [
     "X + Y",
     "Correct. It is 0 only when X and Y are both 0, exactly like OR."
    ],
    [
     "XY",
     "For X = 1, Y = 0 the expression is 1, but XY is 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "What is in AX after MOV AX,6 then MOV BX,3 then AND AX,BX?",
   "o": [
    [
     "2",
     "Correct. 0110 AND 0011 = 0010, bit by bit."
    ],
    [
     "7",
     "0110 OR 0011 = 0111 = 7. That is the OR instruction."
    ],
    [
     "5",
     "0110 XOR 0011 = 0101 = 5. That is the XOR instruction."
    ],
    [
     "1",
     "AND here is not a true or false answer. It works on every bit alone."
    ]
   ],
   "a": 0
  },
  {
   "q": "Before DIV BX with a small number in AX, why do we write MOV DX,0?",
   "o": [
    [
     "DX holds the divisor",
     "The divisor is the operand BX, written in the instruction."
    ],
    [
     "The quotient is written in DX",
     "The quotient goes to AX. DX receives the remainder after the division."
    ],
    [
     "DIV works only on 8-bit numbers",
     "With the 16-bit operand BX it divides a 32-bit number."
    ],
    [
     "The number that is divided is DX:AX",
     "Correct. Any old value in DX would become the high part of the dividend."
    ]
   ],
   "a": 3
  },
  {
   "q": "A full adder is needed instead of a half adder when",
   "o": [
    [
     "the sum bit can be 0",
     "Both adders can give a sum of 0, so this does not separate them."
    ],
    [
     "a carry from the previous column must be added too",
     "Correct. The half adder has only two inputs. The full adder has the third input C-in."
    ],
    [
     "the two bits are different",
     "A half adder handles 0 + 1 and gives Sum = 1, Carry = 0."
    ],
    [
     "the output needs a carry bit",
     "The half adder also has a carry output, C = AB."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which segment is off when the display shows 9 but on when it shows 8?",
   "o": [
    [
     "g",
     "g is the middle line, and it is on in both 8 and 9."
    ],
    [
     "f",
     "f is the top left line. A 9 needs it for its upper loop."
    ],
    [
     "e",
     "Correct. The row of 9 is 1 1 1 1 0 1 1, and only e is 0."
    ],
    [
     "d",
     "In the slide table d is 1 for 9, so the bottom line is on."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the map of segment e, which cells give the product B'D'?",
   "o": [
    [
     "The four corners",
     "Correct. There B = 0 and D = 0, while A and C change."
    ],
    [
     "The whole row AB = 11",
     "In that row A and B stay 1, so the product is AB."
    ],
    [
     "The whole column CD = 10",
     "There C = 1 and D = 0, so the product is CD'."
    ],
    [
     "The lower right square of four",
     "There A = 1 and C = 1, so the product is AC."
    ]
   ],
   "a": 0
  },
  {
   "q": "With A = 3, B = 5, C = 10, D = 4, what is in AX after the program for (A * 35 + B) / C - D?",
   "o": [
    [
     "11",
     "11 is the value after DIV. The last step SUB AX,4 is missing."
    ],
    [
     "105",
     "105 = 3 × 35 is the value after MUL, before the other three steps."
    ],
    [
     "13",
     "35 was multiplied by B instead of A: 35 × 5 + 3 = 178, 178 / 10 gives 17, and 17 - 4 = 13."
    ],
    [
     "7",
     "Correct. (105 + 5) / 10 = 11, and 11 - 4 = 7."
    ]
   ],
   "a": 3
  }
 ]
};
