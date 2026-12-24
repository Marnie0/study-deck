// Logic Design: course notes, cards, Q&A, quiz and past exams (generated JSON, edit with care).
window.COURSES = window.COURSES || {};
COURSES.logic = {
 "id": "logic",
 "name": "Logic Design",
 "short": "Logic Design",
 "code": "CS122 (older papers: CS202)",
 "by": "Dr. Mona Lackousha, Dr. Nora Niazy",
 "lectures": [
  {
   "n": 1,
   "title": "Digital Signals, Waveforms and Data Transfer",
   "notes": [
    {
     "h": "The course, and signals: analog and digital",
     "pts": [
      "By the end of the course you should be able to: (1) define the basic differences between a <b>digital system</b> and an <b>analog system</b> and explain some applications of digital systems; (2) describe the number systems, especially the <b>binary</b> systems used to represent information; (3) explain the basic logic operations and Boolean expressions of <b>NOT, AND, OR, NAND, NOR, XOR</b>, and the design of logic functions with basic gates; (4) simplify with <b>Boolean algebra rules</b> and <b>K-maps</b>; (5) describe <b>combinational circuits</b>: multiplexers, demultiplexers, encoders, decoders; (6) list the <b>sequential circuits</b>: registers and counters.",
      "This first lecture is Chapter 1, \"Introductory Concepts\": signals, logic levels, waveforms, the clock and data transfer. The older edition of the slides and the course book add <b>programmable logic</b>, <b>fixed-function ICs</b> and <b>test instruments</b>. The exams ask from those too, so they are all here.",
      "<b>Signal</b>: in electronics, an electric current or electromagnetic field used to <b>convey data from one place to another</b>. Electronic circuits are divided into two broad categories, <b>digital</b> and <b>analog</b>, and analog and digital signals are the two types of signals that carry information.",
      "An <b>analog quantity</b> is one having <b>continuous values</b>. Most things in nature are analog: <b>time, pressure, distance, sound and air temperature</b> change over a continuous range of values. The slide draws the temperature of a day as one smooth curve: about 70 °F near 5 a.m., rising to about 95 °F in the early afternoon. It does not jump from 70° to 71°; it takes all the infinite values in between.",
      "A <b>digital quantity</b> has a <b>discrete</b> set of values. A <b>digital signal</b> is a signal that represents data as a <b>sequence of discrete values</b>. The slide's figure has two levels, +1 V for 1 and −1 V for 0, and carries the bits 1 0 0 1 0 1 1 0 in one second.",
      "A digital signal may have more than two levels. The older slides draw a second one with four levels, each carrying two bits: 11 = +1 V, 10 = +0.5 V, 01 = −0.5 V, 00 = −1 V. Four levels are still discrete, so it is still digital.",
      "<b>Digital advantages</b> (course book): (1) digital data can be <b>processed and transmitted more efficiently and reliably</b>; (2) great advantage in <b>storage</b>: music in digital form is stored more compactly and reproduced with greater accuracy and clarity; (3) <b>noise</b> (unwanted voltage fluctuations) does not affect digital data nearly as much as an analog signal.",
      "Many applications need <b>both</b> analog and digital circuits, so interfacing between them is important."
     ],
     "table": [
      [
       "",
       "Analog",
       "Digital"
      ],
      [
       "Values",
       "Continuous",
       "Discrete"
      ],
      [
       "Shape",
       "Smooth curve",
       "Steps between levels"
      ],
      [
       "Example",
       "Temperature, sound, pressure",
       "Sequence of 1s and 0s"
      ],
      [
       "Noise",
       "Affected more",
       "Affected much less"
      ]
     ]
    },
    {
     "h": "From analog to digital: sampling, quantizing, encoding",
     "pts": [
      "The slide answers \"How to convert an analog quantity to a digital one?\" with a <b>PCM encoder</b> of three blocks in order: <b>Sampling → Quantizing → Encoding</b>. The analog signal enters; after sampling it is a <b>PAM signal</b> (separate bars of any height); after quantizing the bars sit on fixed levels (quantized signal); after encoding it is digital data such as 11...1100.",
      "<b>Sampling</b>: the process of determining the <b>amplitude</b> of the analog signal at <b>set time intervals</b>.",
      "<b>Sampling rate</b>: the <b>number of samples</b> taken from an analog signal <b>per second</b>.",
      "<b>Sampling resolution</b>: the <b>number of bits</b> representing <b>each sample</b>.",
      "The <b>quality</b> of the file depends on the <b>sampling rate</b> and the <b>sampling resolution</b>. The higher the sampling rate, the higher the quality. The figure of p.10 samples one wave at 10, 6 and 2 points: with 10 points the joined line looks like the original, with 2 points it is only a zigzag.",
      "<b>ADC example</b> (older slides and book): read the temperature every hour. Now you have <b>24 sampled values</b> at discrete points in time over a 24-hour period. This is not yet the digital form: each sampled value must still be represented by a <b>digital code</b> of 1s and 0s. In the book's second figure every level of a sine wave gets a 3-bit code, from 000 to 111.",
      "The two important aspects of an ADC (analog-to-digital converter) are its <b>sampling rate</b> and its <b>resolution</b>. With n bits per sample there are 2<sup>n</sup> levels: 3 bits give 8 levels. ‡"
     ],
     "fig": [
      "lo-sampler"
     ],
     "figAt": {
      "lo-sampler": 6
     },
     "figH": {
      "lo-sampler": "Sample, quantize and encode a wave yourself"
     }
    },
    {
     "h": "Size of an audio file",
     "pts": [
      "The law: size in <b>bits</b> = sampling rate × length <b>in seconds</b> × sampling resolution. Then divide by 8 for bytes, and by 1024 for kilobytes.",
      "<b>Lecture example.</b> Length 2 minutes, 100 samples/sec, 10 bits per sample.<br>(1) Length: 2 × 60 = 120 seconds<br>(2) Number of samples: 120 × 100 = 12,000<br>(3) Size in bits: 12,000 × 10 = 120,000 bits<br>(4) Size in bytes: 120,000 / 8 = 15,000 bytes<br>(5) Size in kilobytes: 15,000 / 1024 = 14.65, which the slide writes as <b>15 KB</b>",
      "<b>1024 or 1000?</b> The lecture and midterm form A divide by 1024 (14.65, written as 15 KB). The printed solution of midterm form B divides 27,000 bytes by 1000 and writes 27 KB; with 1024 it is 26.37 KB. Follow the lecture: write the 1024 step, then the rounded answer.",
      "<b>Common mistakes</b>: leaving the length in minutes, forgetting to divide by 8, or giving the number of samples as the size."
     ],
     "formula": [
      "size (bits) = rate x seconds x resolution",
      "bytes = bits / 8",
      "kilobytes = bytes / 1024"
     ],
     "fig": [
      "lo-audio"
     ],
     "figAt": {
      "lo-audio": 1
     },
     "figH": {
      "lo-audio": "The size of an audio file, line by line"
     }
    },
    {
     "h": "Systems that use analog and digital together",
     "pts": [
      "<b>Sound from a computer</b> (older slides): (1) the computer sends out a digital signal, converted to an analog voltage by the <b>DAC</b> (digital-to-analog converter) in the sound card; (2) the voltage is <b>amplified</b> and fed to a loudspeaker; (3) the voltage changes make a <b>cone</b> inside the loudspeaker vibrate, producing sound.",
      "<b>CD player</b> (figure): CD drive → digital data (10110011101) → <b>digital-to-analog converter</b> → analog reproduction of the music → <b>linear amplifier</b> → speaker → sound waves. A laser diode optical system reads the data from the rotating disk. When the music was recorded, the reverse was done with an <b>ADC</b>.",
      "<b>A purely analog system</b> (book): the public address system. Sound waves → <b>microphone</b> (gives a small analog voltage, the <b>audio signal</b>) → <b>linear amplifier</b> → speaker → louder sound waves. Nothing in it is digital.",
      "<b>Computers do not operate on analog quantities directly.</b> An analog quantity must be converted to digital <b>before</b> processing (ADC). The output of a computer is also digital; if analog output is needed it must be converted (DAC)."
     ]
    },
    {
     "h": "Binary digits, logic levels, positive and negative logic",
     "pts": [
      "Digital circuits have only <b>two possible states</b>, represented by two different voltage levels: a <b>HIGH</b> and a <b>LOW</b>. The two-state number system is called <b>binary</b> and its two digits are 0 and 1. A <b>bit</b> is a contraction of <b>binary digit</b>. A group of 8 bits is a <b>byte</b>. Combinations of the two states, called <b>codes</b>, represent numbers, symbols and letters.",
      "<b>Positive logic</b>: the higher voltage is 1. <b>HIGH = 1 and LOW = 0</b>. This is the system used in the course.",
      "<b>Negative logic</b>: a 1 is represented by a LOW and a 0 by a HIGH. So \"In positive logic, a LOW level represents a binary 1\" is <b>False</b>.",
      "<b>Logic levels</b>: the voltages used to represent a 1 and a 0. Ideally each is one voltage. In a practical circuit a HIGH is any voltage between a specified <b>minimum and maximum</b>, and so is a LOW. There can be <b>no overlap</b> between the HIGH range and the LOW range.",
      "Four names: <b>V<sub>H(max)</sub></b> and <b>V<sub>H(min)</sub></b> are the maximum and minimum HIGH voltages; <b>V<sub>L(max)</sub></b> and <b>V<sub>L(min)</sub></b> the maximum and minimum LOW voltages. Voltages <b>between V<sub>L(max)</sub> and V<sub>H(min)</sub> are unacceptable</b> for proper operation: they can appear as either a HIGH or a LOW.",
      "<b>Example.</b> For a certain technology (the book names CMOS) HIGH inputs range from 2 V to 3.3 V and LOW inputs from 0 V to 0.8 V. Apply 0.5 V: accepted as a <b>LOW, binary 0</b>. Voltages between 0.8 V and 2 V, for example 1.5 V, are <b>unacceptable</b>."
     ],
     "table": [
      [
       "Name",
       "Value in the example",
       "Region"
      ],
      [
       "VH(max)",
       "3.3 V",
       "top of HIGH (binary 1)"
      ],
      [
       "VH(min)",
       "2 V",
       "bottom of HIGH"
      ],
      [
       "between",
       "0.8 V to 2 V",
       "unacceptable"
      ],
      [
       "VL(max)",
       "0.8 V",
       "top of LOW (binary 0)"
      ],
      [
       "VL(min)",
       "0 V",
       "bottom of LOW"
      ]
     ],
     "fig": [
      "lo-levels"
     ],
     "figAt": {
      "lo-levels": 5
     },
     "figH": {
      "lo-levels": "Move the voltage: HIGH, LOW or not acceptable?"
     }
    },
    {
     "h": "Pulses: positive-going, negative-going, and their measures",
     "pts": [
      "A <b>digital waveform</b> consists of voltage levels that change back and forth between HIGH and LOW. It is made up of a <b>series of pulses</b>. A <b>pulse</b> is a sudden change from one level to another, followed after a time, called the pulse width, by a sudden change back to the original level.",
      "<b>Positive-going pulse</b>: the voltage goes from its normally <b>LOW</b> level to its HIGH level and then <b>back to LOW</b>. Its first edge is the rising edge.",
      "<b>Negative-going pulse</b>: the voltage goes from its normally <b>HIGH</b> level to its LOW level and <b>back to HIGH</b>. Its first edge is the falling edge.",
      "<b>Measures of a real pulse.</b> <b>Amplitude</b>: the height of the pulse from its baseline ‡. <b>Rise time</b>: the time to go from 10% to 90% of the amplitude ‡. <b>Fall time</b>: the time to go from 90% down to 10% ‡. <b>Pulse width (t<sub>w</sub>)</b>: the time interval between the <b>50% points</b> on the rising and falling edges.",
      "<b>Book problem 5</b> (a drawn pulse, 0 to 10 V, time in µs). Read the graph: 1 V (10%) at about 0.2 µs and 9 V (90%) at about 0.8 µs, so rise time ≈ <b>0.6 µs</b>. Falling: 9 V at about 2.9 µs and 1 V at about 3.5 µs, so fall time ≈ <b>0.6 µs</b>. The 5 V (50%) points are at about 0.5 µs and 3.2 µs, so t<sub>w</sub> ≈ <b>2.7 µs</b>. Amplitude = <b>10 V</b>. (Values read from the drawing, so they are approximate.)"
     ],
     "fig": [
      "lo-pulse"
     ],
     "figAt": {
      "lo-pulse": 4
     },
     "figH": {
      "lo-pulse": "The measures of a pulse, one by one"
     }
    },
    {
     "h": "Periodic waveforms: period, frequency and duty cycle",
     "pts": [
      "Most waveforms in digital systems are composed of series of pulses, sometimes called <b>pulse trains</b>, and are classified as <b>periodic</b> or <b>nonperiodic</b>.",
      "A <b>periodic</b> pulse waveform <b>repeats itself at a fixed interval</b>, called the <b>period (T)</b>: T1 = T2 = T3 = ... = Tn. The <b>frequency (f)</b> is the rate at which it repeats itself, measured in <b>hertz (Hz)</b>.",
      "A <b>nonperiodic</b> pulse waveform <b>does not repeat itself at fixed intervals</b>. It may be composed of pulses of randomly differing <b>pulse widths</b> and/or randomly differing <b>time intervals</b> between the pulses.",
      "Frequency is the <b>reciprocal</b> of the period: f = 1/T (number of cycles per second) and T = 1/f. Units go in pairs: s with Hz, <b>ms with kHz</b>, <b>µs with MHz</b>.",
      "<b>Duty cycle</b>: the ratio of the <b>pulse width (t<sub>w</sub>)</b> to the <b>period (T)</b>, expressed as a percentage. If the period is 4 times the pulse width, the duty cycle is 1/4 = 25%. If it is 5 times, 1/5 = 20%.",
      "<b>Example 1</b> (lecture). The wave is HIGH from 0 to 1 ms and the next pulse starts at 10 ms.<br>(a) T, from leading edge to leading edge = <b>10 ms</b><br>(b) f = 1/T = 1/(10 ms) = <b>100 Hz</b><br>(c) duty cycle = (1 ms / 10 ms) × 100% = <b>10%</b><br>The book prints 1/(100 ms) inside step (b); it must be 10 ms ‡.",
      "<b>Example 2</b> (lecture problem). t<sub>w</sub> = 25 µs, T = 150 µs.<br>(a) f = 1/(150 × 10<sup>−6</sup>) = 6666.7 Hz ≈ <b>6.67 kHz</b><br>(b) duty cycle = (25/150) × 100% = <b>16.67%</b><br>Use the period for the frequency, never the pulse width. The printed solution of one exam did 1/(25 µs) by mistake.",
      "<b>Book problems 8 to 11 and midterm Question 1.</b> A wave is HIGH 0 to 2 ms, LOW 2 to 4 ms, HIGH 4 to 6 ms, and so on. It is a pulse train and it is <b>periodic</b>. T = 4 ms, f = 1/(4 ms) = <b>250 Hz</b>, duty cycle = (2/4) × 100% = <b>50%</b>."
     ],
     "formula": [
      "f = 1 / T        T = 1 / f",
      "duty cycle = (tw / T) x 100 %"
     ],
     "fig": [
      "lo-duty"
     ],
     "figAt": {
      "lo-duty": 5
     },
     "figH": {
      "lo-duty": "Period, frequency and duty cycle in your hands"
     }
    },
    {
     "h": "The clock, bit time and timing diagrams",
     "pts": [
      "A digital waveform carries binary information: when it is HIGH a binary 1 is present, when it is LOW a binary 0. Each bit occupies a defined time interval called a <b>bit time</b>.",
      "<b>The clock</b>: in many digital systems all waveforms are <b>synchronized</b> with a basic timing waveform called the clock. It is a <b>periodic</b> waveform in which each interval between pulses (the period) equals <b>one bit time</b>. The clock itself <b>does not carry information</b>.",
      "<b>Edges</b> (figure of p.16): LOW to HIGH is the <b>leading = rising = positive</b> edge. HIGH to LOW is the <b>trailing = falling = negative</b> edge. One period or cycle runs from a leading edge to the next leading edge = pulse width high + pulse width low.",
      "<b>Example of p.17.</b> Each change in level of waveform A occurs at the <b>leading edge</b> of the clock (in other cases at the trailing edge). Reading A one bit time at a time gives <b>1 0 1 0 0 1</b>. A group of several bits can be a piece of information, such as a number or a letter.",
      "<b>Timing diagram</b> (older slides, book): a graph of digital waveforms showing the <b>actual time relationship of two or more waveforms</b> and how each waveform changes in relation to the others. From it you find the state of every waveform at any point in time, and the exact time a waveform changes.",
      "Its figure has four waveforms: the clock, A, B and C over 7 bit times. A = 1010101, B = 0110011, C = 0001111. The three waveforms A, B, C are all HIGH only during <b>bit time 7</b>, and they all change back LOW at the end of bit time 7.",
      "<b>Book problems 3 and 4.</b> Levels to bits: HIGH, HIGH, LOW, LOW, LOW, LOW, HIGH, HIGH = <b>11000011</b>; HIGH, LOW repeated four times = <b>10101010</b>. Bits to levels: 10000101 = HIGH, LOW, LOW, LOW, LOW, HIGH, LOW, HIGH; 11110011 = HIGH, HIGH, HIGH, HIGH, LOW, LOW, HIGH, HIGH."
     ],
     "fig": [
      "lo-timing"
     ],
     "figAt": {
      "lo-timing": 5
     },
     "figH": {
      "lo-timing": "Read a timing diagram, one bit time at a time"
     }
    },
    {
     "h": "Data transfer: serial and parallel",
     "pts": [
      "<b>Data</b> refers to groups of bits that convey some type of information. Binary data, represented by digital waveforms, must be transferred from one circuit to another within a system or from one system to another: for example from memory to the CPU to be added, then the sum to a monitor or back to memory. There are <b>two ways: serial and parallel</b>.",
      "<b>Serial mode</b>: the information is sent <b>bit by bit</b>, one bit at a time, along a <b>single line</b>. Used in fax, modem and computer communication networks. The computer serial port is known as the <b>\"USB port\"</b>.",
      "<b>Parallel mode</b>: a <b>group of bits (8 or more)</b> is sent on <b>separate lines at the same time</b>, one line for each bit. Used with the printer. The computer parallel port is known as the <b>\"LPT port\"</b>.",
      "<b>Distances</b>: parallel transmission is used over <b>short distances</b> and serial transmission over <b>long distances</b>, where the extra lines would be too expensive. The exam reverses the two words to make a False sentence.",
      "The figure of serial mode shows a transmitter and a receiver joined by one data line and a clock line (CLK), sending 1 1 0 0 1 1 1 0 with the MSB and LSB marked. The figure of parallel mode shows a sender and a receiver joined by eight lines carrying 1 0 1 1 0 1 0 0 together."
     ],
     "table": [
      [
       "",
       "Serial mode",
       "Parallel mode"
      ],
      [
       "Lines",
       "One transmission line is required",
       "Greater number of transmission lines is required"
      ],
      [
       "Speed",
       "Slow, because only one bit is transferred at any one instant",
       "Faster data transmission"
      ],
      [
       "Distance",
       "Long",
       "Short"
      ],
      [
       "Port",
       "USB",
       "LPT"
      ],
      [
       "Examples",
       "Fax, modem, computer network",
       "Printer"
      ]
     ]
    },
    {
     "h": "Transfer time: the calculation",
     "pts": [
      "In <b>serial</b> form the first bit goes from t0 to t1, the second from t1 to t2, and so on, so eight bits take <b>eight time intervals</b>. In <b>parallel</b> form all the bits of the group go together, so eight bits take <b>one time interval</b>.",
      "<b>Lecture example.</b> Eight bits, clock 100 kHz, the leftmost bit goes first.<br>Bit time: T = 1/f = 1/(100 kHz) = <b>10 µs</b><br>(a) Serial: 8 × 10 µs = <b>80 µs</b>. Read the wave in each bit time (HIGH = 1, LOW = 0): <b>1 1 0 1 0 1 0 0</b><br>(b) Parallel: <b>10 µs</b> for all eight bits.",
      "<b>Book problems 12 and 13, midterm Question 1.</b> The wave is HIGH 0 to 1, LOW 1 to 2, HIGH 2 to 3, LOW 3 to 4, HIGH 4 to 7, LOW 7 to 8 µs. Bits: <b>1 0 1 0 1 1 1 0</b>. Serial 8 × 1 µs = <b>8 µs</b>, parallel <b>1 µs</b>. (The text of problem 12 says a bit time of 1 ms, but the figure is marked in µs; the midterm solution uses µs ‡.)",
      "<b>Book related problem.</b> USB at 480 Mbps, 16 bits in series: t = 16 / (480 × 10<sup>6</sup>) = 33.3 × 10<sup>−9</sup> s = <b>33.3 ns</b>.",
      "<b>Book problem 14.</b> Clock 4 kHz: T = 1/4000 = 0.25 ms = <b>250 µs</b>."
     ],
     "formula": [
      "bit time T = 1 / f(clock)",
      "serial time = number of bits x T",
      "parallel time = 1 x T  (one line per bit)"
     ],
     "fig": [
      "lo-race"
     ],
     "figAt": {
      "lo-race": 1
     },
     "figH": {
      "lo-race": "The race: serial against parallel"
     }
    },
    {
     "h": "Programmable logic: SPLD, CPLD, FPGA",
     "pts": [
      "<b>Programmable logic</b> requires both <b>hardware and software</b>. Programmable logic devices can be programmed to perform <b>specified logic functions</b> and operations <b>by the manufacturer or by the user</b>.",
      "<b>Advantages over fixed-function logic</b>: (1) the devices use <b>much less board space</b> for an equivalent amount of logic; (2) designs can be <b>readily changed without rewiring</b> or replacing components; (3) a design is generally implemented <b>faster and with less cost</b>. For small segments of logic, fixed-function logic may be more efficient.",
      "<b>Hierarchy</b> (figure): programmable logic is <b>PLD</b> (programmable logic device) or <b>FPGA</b> (field-programmable gate array). PLDs are <b>SPLDs</b> (simple) or <b>CPLDs</b> (complex).",
      "<b>SPLD</b>: the original PLD, for small-scale applications. Replaces up to <b>ten</b> fixed-function ICs; package of 24 to 28 pins. Two categories: <b>PAL</b> (programmable array logic) is programmed <b>one time</b>: a programmable AND array and a fixed OR array. <b>GAL</b> (generic array logic) is a PAL that can be <b>reprogrammed many times</b>: a reprogrammable AND array and a fixed OR array with programmable outputs.",
      "<b>CPLD</b>: contains <b>multiple SPLDs</b> on one chip. It has from 2 to 64 <b>logic array blocks (LABs)</b>, each roughly equal to one SPLD, joined by a <b>programmable interconnection array (PIA)</b>. Packages of 44 to 160 pins. It can implement decoders, encoders, multiplexers, demultiplexers and adders.",
      "<b>FPGA</b>: generally more complex and with a <b>much higher density</b> than a CPLD, and a different architecture. Three basic elements: the <b>logic block</b>, the <b>programmable interconnections</b> and the <b>input/output (I/O) blocks</b>. Simple logic blocks give a <b>fine-grained</b> architecture, larger ones <b>coarse-grained</b>. It can have tens of thousands of logic blocks and packages (BGA) with over 1000 pins."
     ],
     "table": [
      [
       "Name",
       "Stands for"
      ],
      [
       "PLD",
       "Programmable logic device"
      ],
      [
       "SPLD",
       "Simple programmable logic device"
      ],
      [
       "CPLD",
       "Complex programmable logic device"
      ],
      [
       "FPGA",
       "Field-programmable gate array"
      ],
      [
       "PAL",
       "Programmable array logic"
      ],
      [
       "GAL",
       "Generic array logic"
      ],
      [
       "HDL",
       "Hardware description language"
      ],
      [
       "LAB",
       "Logic array block"
      ],
      [
       "PIA",
       "Programmable interconnection array"
      ]
     ]
    },
    {
     "h": "The programming process, and the microcontroller",
     "pts": [
      "To program a PLD or FPGA you need a computer with a <b>software development package</b>, connected to a development board or a programming fixture that holds the device. The steps are called the <b>design flow</b>.",
      "(1) <b>Design entry</b>: enter the design by text (an <b>HDL</b> such as VHDL, Verilog or AHDL), graphically (schematic capture), or by a state diagram. It is device independent.",
      "(2) <b>Functional simulation</b>: software confirms the circuit functions as expected, with correct outputs for a specified set of inputs (waveform editor). Flaws send you back to design entry.",
      "(3) <b>Synthesis</b>: the design is translated into a <b>netlist</b>, which has a standard form and is device independent. (4) <b>Implementation</b>: the design in the netlist is mapped into the specific device, and a bitstream is generated ‡.",
      "(5) <b>Timing simulation</b>: after mapping, confirms there are no design flaws or timing problems due to <b>propagation delays</b>. (6) <b>Download</b>: the <b>bitstream</b> is downloaded to the device, in a device programmer or in the system itself (<b>ISP</b>, in-system programming, with a JTAG interface). <b>Volatile</b> devices lose their contents at reset or power off, so the bitstream is reloaded from a memory.",
      "The <b>compiler</b> controls the design flow and translates <b>source code</b> into <b>object code</b> that can be logically tested or downloaded to a target device.",
      "<b>Microcontroller</b>: a special-purpose <b>small computer</b> on a chip. Its internal circuits are <b>fixed</b> and a <b>program (instructions)</b> directs its operation; in a PLD the program determines the <b>logic function</b> itself. It is generally programmed in C or BASIC and used in <b>embedded systems</b>: systems designed for one or a few dedicated functions inside a larger system (television, car engine, home appliances, thermostats, cell phones, toys)."
     ],
     "formula": [
      "Design entry -> Functional simulation",
      "-> Synthesis -> Implementation",
      "-> Timing simulation -> Download"
     ]
    },
    {
     "h": "Fixed-function ICs: packages, pins and complexity",
     "pts": [
      "A <b>monolithic integrated circuit (IC)</b> is an electronic circuit constructed entirely on a <b>single small chip of silicon</b>: transistors, diodes, resistors and capacitors are all part of that chip. ICs are used for their <b>small size, high reliability, low cost and low power consumption</b>.",
      "The two broad categories of digital ICs are <b>fixed-function</b> and <b>programmable</b>. In <b>fixed-function</b> devices the logic functions are set by the manufacturer and <b>cannot be altered</b>.",
      "<b>Packages</b>: <b>through-hole</b> packages have pins inserted through holes in the printed circuit board (PCB); the most common is the <b>DIP</b> (dual in-line package). <b>Surface-mount</b> (SMT) packages are soldered directly on one side, need no holes and are much smaller; an example is the <b>SOIC</b> (small-outline IC). Others: SSOP, PLCC, LCC, LQFP, CSP, FBGA.",
      "<b>Pin numbering</b> (top view): pin 1 is marked by a dot, a notch or a beveled edge. On a DIP with the notch upward, pin 1 is the <b>top left</b>; numbers go down, across, then up, so on a 16-pin DIP pin 16 is the top right. On PLCC and LCC pin 1 is at the centre of one side and the numbers go <b>counterclockwise</b>.",
      "<b>Complexity classes</b> are in the table, from least to most complex. SSI holds basic gates and flip-flops; MSI holds encoders, decoders, counters, registers, multiplexers, arithmetic circuits and small memories; LSI includes memories; ULSI holds very large memories and larger microprocessors."
     ],
     "table": [
      [
       "Class",
       "Name",
       "Equivalent gates per chip"
      ],
      [
       "SSI",
       "Small-scale integration",
       "up to 10"
      ],
      [
       "MSI",
       "Medium-scale integration",
       "10 to 100"
      ],
      [
       "LSI",
       "Large-scale integration",
       "more than 100 to 10,000"
      ],
      [
       "VLSI",
       "Very large-scale integration",
       "more than 10,000 to 100,000"
      ],
      [
       "ULSI",
       "Ultra large-scale integration",
       "more than 100,000"
      ]
     ],
     "fig": [
      "lo-dip"
     ],
     "figAt": {
      "lo-dip": 3
     },
     "figH": {
      "lo-dip": "Count the pins of a DIP"
     }
    },
    {
     "h": "Test and measurement instruments",
     "pts": [
      "<b>Oscilloscope</b> (scope): one of the most widely used instruments for general testing and troubleshooting. It draws a graph of the signal: <b>vertical axis = voltage, horizontal axis = time</b>. Measures amplitude, period, frequency, pulse width, duty cycle, rise time and fall time. Most scopes show at least two signals at one time; many have two input channels, some four. A digital scope samples the signal with an <b>ADC</b>.",
      "<b>Logic analyzer</b>: used for measurements of <b>multiple digital signals</b>, with <b>16 to 136 input channels</b>. Use it when the logic levels of a <b>large number</b> of signals are needed together; use the oscilloscope for the timing and amplitude of a <b>few</b> signals.",
      "<b>Signal generators</b> (logic signal sources, also known as pulse generators and function generators): specifically designed to <b>generate digital signals</b> with precise edge placement and amplitudes, and to produce the streams of 1s and 0s needed to test computer buses, microprocessors and other digital systems. The <b>arbitrary waveform generator</b> and the function generator also give sine, triangular and pulse waveforms.",
      "<b>Digital multimeter (DMM)</b>: measures ac and dc <b>voltage, current and resistance</b>. For current it is placed in <b>series</b>. It is the preferred instrument for setting or checking the dc supply voltage and for <b>continuity</b> tests, but it is generally <b>not used for digital signals</b>, because they are nonsinusoidal; use the oscilloscope. Never measure resistance or continuity with the power on ‡.",
      "<b>DC power supply</b>: converts <b>ac</b> power from the standard wall outlet into <b>regulated dc</b> voltage. All digital circuits require dc voltage; most logic circuits need <b>1.2 V to 5 V</b>. Used during design, development and troubleshooting when in-system power is not available."
     ]
    }
   ],
   "cards": [
    [
     "What is a signal?",
     "An electric current or electromagnetic field used to convey data from one place to another."
    ],
    [
     "Analog quantity",
     "A quantity having continuous values. Examples: time, pressure, distance, sound, air temperature."
    ],
    [
     "Digital signal",
     "A signal that represents data as a sequence of discrete values."
    ],
    [
     "Three steps of analog-to-digital conversion (PCM encoder)",
     "Sampling, then quantizing, then encoding."
    ],
    [
     "Sampling, sampling rate, sampling resolution",
     "Sampling: determining the amplitude of the analog signal at set time intervals. Sampling rate: number of samples taken per second. Sampling resolution: number of bits representing each sample."
    ],
    [
     "Size of an audio file",
     "Sampling rate × length in seconds × sampling resolution = size in bits. Divide by 8 for bytes, then by 1024 for kilobytes."
    ],
    [
     "Positive logic and negative logic",
     "Positive logic: HIGH = 1 and LOW = 0. Negative logic: LOW = 1 and HIGH = 0."
    ],
    [
     "What voltages are unacceptable?",
     "The voltages between VL(max) and VH(min), for example between 0.8 V and 2 V. They can appear as either HIGH or LOW."
    ],
    [
     "Positive-going and negative-going pulse",
     "Positive-going: LOW to HIGH, then back to LOW. Negative-going: HIGH to LOW, then back to HIGH."
    ],
    [
     "Pulse width",
     "The time interval between the 50% points on the rising and falling edges."
    ],
    [
     "Periodic and nonperiodic waveform",
     "Periodic: repeats itself at a fixed interval, the period T. Nonperiodic: does not repeat itself at fixed intervals."
    ],
    [
     "Frequency and period",
     "f = 1/T, the number of cycles per second, in hertz. T = 1/f."
    ],
    [
     "Duty cycle",
     "The ratio of the pulse width tw to the period T: (tw / T) × 100%."
    ],
    [
     "The clock",
     "A periodic basic timing waveform that synchronizes the other waveforms. Its period equals one bit time. It does not carry information."
    ],
    [
     "Names of the two clock edges",
     "LOW to HIGH: leading, rising, positive edge. HIGH to LOW: trailing, falling, negative edge."
    ],
    [
     "Timing diagram",
     "A graph of digital waveforms showing the actual time relationship of two or more waveforms and how each changes in relation to the others."
    ],
    [
     "Serial transmission",
     "One line; one bit at a time; slow; long distances; USB port."
    ],
    [
     "Parallel transmission",
     "One line for each bit; all bits at the same time; fast; short distances; LPT port."
    ],
    [
     "Time to transfer n bits with clock period T",
     "Serial: n × T. Parallel: T."
    ],
    [
     "SPLD, CPLD, FPGA",
     "Simple programmable logic device; complex programmable logic device; field-programmable gate array."
    ],
    [
     "SSI, MSI, LSI, VLSI, ULSI: equivalent gates per chip",
     "Up to 10; 10 to 100; more than 100 to 10,000; more than 10,000 to 100,000; more than 100,000."
    ],
    [
     "Oscilloscope or logic analyzer?",
     "Oscilloscope: amplitude, frequency and timing of a few signals (2 or 4 channels). Logic analyzer: logic levels of many digital signals (16 to 136 channels)."
    ]
   ],
   "qa": [
    [
     "A portion of a periodic digital waveform is HIGH from 0 to 1 ms and the next pulse starts at 10 ms. Determine (a) the period, (b) the frequency, (c) the duty cycle.",
     "(a) T is measured from leading edge to leading edge: T = 10 ms. (b) f = 1/T = 1/(10 × 10⁻³ s) = 100 Hz. (c) Duty cycle = (tw / T) × 100% = (1 ms / 10 ms) × 100% = 10%.",
     "Lecture example"
    ],
    [
     "(a) Determine the total time required to transfer the eight bits of serial waveform A (HIGH, HIGH, LOW, HIGH, LOW, HIGH, LOW, LOW in its eight bit times) and indicate the sequence of bits. The leftmost bit is the first to be transferred. A 100 kHz clock is used as reference. (b) What is the total time to transfer the same eight bits in parallel?",
     "(a) T = 1/f = 1/(100 kHz) = 10 µs for each bit. Serial: 8 × 10 µs = 80 µs. HIGH = 1 and LOW = 0, so the sequence is 1 1 0 1 0 1 0 0. (b) In parallel all eight bits go at the same time on eight lines: 10 µs.",
     "Lecture example"
    ],
    [
     "Name two advantages of digital data as compared to analog data. Which quantities are more affected by noise?",
     "Digital data can be processed and transmitted more efficiently and reliably, and it has a great advantage in storage: it is stored more compactly and reproduced with greater accuracy and clarity. Analog quantities are more affected by noise (unwanted voltage fluctuations).",
     "Book exercise"
    ],
    [
     "If binary data are transferred on a USB at the rate of 480 million bits per second (480 Mbps), how long will it take to serially transfer 16 bits?",
     "Time of one bit = 1/(480 × 10⁶) = 2.083 ns. For 16 bits: 16 × 2.083 ns = 33.3 ns.",
     "Book exercise"
    ],
    [
     "Describe each of the following programming steps: (a) synthesis, (b) implementation, (c) compiler.",
     "(a) Synthesis: the design is translated into a netlist, which has a standard form and is device independent. (b) Implementation: the design described by the netlist is mapped into the specific device ‡. (c) The compiler is the program that controls the design flow process and translates source code into object code that can be logically tested or downloaded to a target device.",
     "Book exercise"
    ],
    [
     "Compare serial and parallel transmission: number of lines, speed, distance, and the port of the computer.",
     "Serial: one transmission line, slow because only one bit is transferred at any one instant, used over long distances, USB port. Parallel: one line for each bit, faster because all the bits go at the same time, used over short distances because the extra lines are expensive, LPT port."
    ],
    [
     "Define sampling, sampling rate and sampling resolution. What does the quality of the file depend on?",
     "Sampling is the process of determining the amplitude of the analog signal at set time intervals. The sampling rate is the number of samples taken from the analog signal per second. The sampling resolution is the number of bits representing each sample. The quality depends on the sampling rate and the sampling resolution: the higher the sampling rate, the higher the quality."
    ],
    [
     "An audio file is 5 minutes long with a sampling rate of 200 samples/sec and 16 bits per sample. Calculate its size in kilobytes.",
     "Length: 5 × 60 = 300 s. Samples: 300 × 200 = 60,000. Size in bits: 60,000 × 16 = 960,000 bits. Size in bytes: 960,000 / 8 = 120,000 bytes. Size in kilobytes: 120,000 / 1024 = 117.19 KB, about 117 KB."
    ],
    [
     "What is the difference between a PLD and a microcontroller?",
     "In a microcontroller the internal circuits are fixed and a program (a series of instructions) directs its operation. In a PLD the logic itself is programmed into the internal circuitry, and once programmed the circuitry performs the required operations. So a program determines the operation of a microcontroller, but in a PLD a program determines the logic function."
    ]
   ],
   "quiz": [
    {
     "q": "A digital quantity has no discrete values.",
     "o": [
      [
       "True",
       "This describes an analog quantity, whose values are continuous. A digital quantity is defined by its discrete set of values."
      ],
      [
       "False",
       "Correct. A digital quantity is one having a discrete set of values, so the sentence says the opposite of the definition."
      ]
     ],
     "a": 1,
     "src": "Book exercise"
    },
    {
     "q": "The term bit is short for binary digit.",
     "o": [
      [
       "True",
       "Correct. The book says bit is a contraction of the words binary digit, and each of the digits 1 and 0 is called a bit."
      ],
      [
       "False",
       "Rejecting it would contradict the book, which gives exactly this origin of the word. A group of 8 bits is what has another name, a byte."
      ]
     ],
     "a": 0,
     "src": "Book exercise"
    },
    {
     "q": "A timing diagram shows the timing relationship of two or more digital waveforms.",
     "o": [
      [
       "True",
       "Correct. It is a graph showing the actual time relationship of two or more waveforms and how each one changes in relation to the others."
      ],
      [
       "False",
       "There is no other word to correct here: showing several waveforms on the same time axis is exactly the purpose of the diagram."
      ]
     ],
     "a": 0,
     "src": "Book exercise"
    },
    {
     "q": "A quantity having discrete numerical values is",
     "o": [
      [
       "an analog quantity",
       "An analog quantity has continuous values, such as the air temperature that passes through every value between 70 and 71 degrees."
      ],
      [
       "a digital quantity",
       "Correct. Discrete values are the definition of a digital quantity in the lecture and in the book."
      ],
      [
       "a binary quantity",
       "Binary is only the case of two values. The general name for any set of discrete values is digital."
      ],
      [
       "a natural quantity",
       "Most quantities in nature are analog, so this name points to continuous values and not to discrete ones."
      ]
     ],
     "a": 1,
     "src": "Book exercise"
    },
    {
     "q": "The term bit means",
     "o": [
      [
       "a small amount of data",
       "This is the everyday English meaning of the word. In digital systems a bit is exactly one binary digit."
      ],
      [
       "a 1 or a 0, and nothing else in the list",
       "True as a value, but incomplete: \"binary digit\" in the list is also a correct meaning, so the choice that joins the two is the answer."
      ],
      [
       "binary digit, and nothing else in the list",
       "This is the origin of the word, but \"a 1 or a 0\" is correct too, so choosing it alone leaves out half of the answer."
      ],
      [
       "both a 1 or a 0 and binary digit",
       "Correct. Bit is the contraction of binary digit, and a binary digit can only be a 1 or a 0, so both meanings hold."
      ]
     ],
     "a": 3,
     "src": "Book exercise"
    },
    {
     "q": "The time interval between the 50% points on the rising and falling edges is",
     "o": [
      [
       "rise time",
       "Rise time is measured on one edge only, while the pulse climbs from 10% to 90% of its amplitude ‡."
      ],
      [
       "fall time",
       "Fall time is measured on the falling edge only, from 90% down to 10% of the amplitude ‡."
      ],
      [
       "pulse width",
       "Correct. The pulse width tw is measured between the half-height points of the two edges of the same pulse."
      ],
      [
       "period",
       "The period runs from an edge to the corresponding edge of the next pulse, so it includes the LOW part too."
      ]
     ],
     "a": 2,
     "src": "Book exercise"
    },
    {
     "q": "VHDL is a",
     "o": [
      [
       "logic device",
       "VHDL is text written on a computer. The devices are the chips that receive the finished design, such as a CPLD or an FPGA."
      ],
      [
       "PLD programming language",
       "Correct. It is a hardware description language, used in the design entry step to describe the circuit that goes into a PLD or FPGA."
      ],
      [
       "computer language",
       "Too general: names like C and BASIC are the languages the book gives for programming a microcontroller, while VHDL describes hardware for PLDs."
      ],
      [
       "very high density logic",
       "This tries to read the letters V, H, D, L as a kind of chip. The HDL part means hardware description language."
      ]
     ],
     "a": 1,
     "src": "Book exercise"
    },
    {
     "q": "A CPLD is a",
     "o": [
      [
       "controlled program logic device",
       "The C is not for controlled and the P is not for program: the word is programmable, as in every PLD name."
      ],
      [
       "complex programmable logic driver",
       "The last letter stands for device. A driver is a circuit that supplies current and is not part of this name."
      ],
      [
       "central processing logic device",
       "This mixes the name with CPU, the central processing unit. A CPLD is not a processor."
      ],
      [
       "complex programmable logic device",
       "Correct. It contains multiple SPLDs on a single chip, joined by a programmable interconnection array."
      ]
     ],
     "a": 3,
     "src": "Book exercise"
    },
    {
     "q": "A fixed-function IC package containing four AND gates is an example of",
     "o": [
      [
       "MSI",
       "Medium-scale integration has from 10 to 100 equivalent gates, for example decoders and counters. Four gates are fewer."
      ],
      [
       "SMT",
       "SMT is surface-mount technology, a way of fixing the package on the board. It says nothing about the number of gates."
      ],
      [
       "SOIC",
       "SOIC is the small-outline package shape. The question asks about the complexity class of the circuit."
      ],
      [
       "SSI",
       "Correct. Small-scale integration has up to ten equivalent gates on a chip and includes the basic gates."
      ]
     ],
     "a": 3,
     "src": "Book exercise"
    },
    {
     "q": "An LSI device has a circuit complexity of from",
     "o": [
      [
       "10 to 100 equivalent gates",
       "This is the range of MSI, medium-scale integration, one class below LSI."
      ],
      [
       "more than 100 to 10,000 equivalent gates",
       "Correct. The book gives large-scale integration this range and includes memories in it."
      ],
      [
       "2000 to 5000 equivalent gates",
       "These numbers lie inside the LSI range but they are not its limits, and no class in the book uses them."
      ],
      [
       "more than 10,000 to 100,000 equivalent gates",
       "This is the range of VLSI, very large-scale integration, one class above LSI."
      ]
     ],
     "a": 1,
     "src": "Book exercise"
    },
    {
     "q": "What is the period if the clock frequency is 4 kHz?",
     "o": [
      [
       "250 µs",
       "Correct. T = 1/f = 1/4000 = 0.00025 s, which is 0.25 ms or 250 µs."
      ],
      [
       "4 ms",
       "This copies the number 4 from the frequency. A period of 4 ms belongs to a frequency of 250 Hz."
      ],
      [
       "25 µs",
       "The reciprocal of 4 is 0.25, so the result is 0.25 ms = 250 µs. This answer lost a factor of ten."
      ],
      [
       "250 ms",
       "The digits are right but the unit is not: a frequency in kHz gives a period in ms, 0.25 of them, not 250."
      ]
     ],
     "a": 0,
     "src": "Book exercise"
    },
    {
     "q": "A digital waveform is HIGH from 0 to 1 ms, and the next pulse starts at 10 ms. Its frequency and duty cycle are",
     "o": [
      [
       "100 Hz and 11.1%",
       "11.1% comes from dividing the HIGH time by the LOW time (1/9). The duty cycle divides by the whole period."
      ],
      [
       "1000 Hz and 10%",
       "1000 Hz is 1/(1 ms), which uses the pulse width. The frequency is the reciprocal of the period, 10 ms."
      ],
      [
       "100 Hz and 10%",
       "Correct. T = 10 ms, so f = 1/(10 ms) = 100 Hz, and (1 ms / 10 ms) × 100% = 10%."
      ],
      [
       "100 Hz and 90%",
       "90% is the LOW part of the period (9 ms of 10 ms). The duty cycle counts the HIGH part."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "HIGH, LOW, HIGH, HIGH, LOW, LOW, HIGH, LOW in positive logic is the bit sequence",
     "o": [
      [
       "10110010",
       "Correct. Write 1 for every HIGH and 0 for every LOW in the same order: 1 0 1 1 0 0 1 0."
      ],
      [
       "01001101",
       "This is the result in negative logic, where LOW is 1 and HIGH is 0. Every bit is inverted."
      ],
      [
       "10110100",
       "The first four bits are right, but after them come two LOWs, then HIGH, then LOW: 0 0 1 0 and not 0 1 0 0."
      ],
      [
       "10100110",
       "The levels in the middle are out of order: after HIGH, LOW come two HIGHs and then two LOWs."
      ]
     ],
     "a": 0
    },
    {
     "q": "A circuit accepts HIGH inputs from 2 V to 3.3 V and LOW inputs from 0 V to 0.8 V. An input of 1.4 V is",
     "o": [
      [
       "a HIGH, because it is above 0.8 V",
       "Being above VL(max) is not enough. A HIGH must be at least VH(min) = 2 V."
      ],
      [
       "a LOW, because it is below 2 V",
       "Being below VH(min) is not enough. A LOW must be at most VL(max) = 0.8 V."
      ],
      [
       "in the unacceptable region",
       "Correct. It lies between VL(max) = 0.8 V and VH(min) = 2 V, where the circuit may read either a HIGH or a LOW."
      ],
      [
       "a third logic level between 0 and 1",
       "A binary circuit has only two states. The region between them is forbidden and is not a level."
      ]
     ],
     "a": 2
    },
    {
     "q": "A waveform has a frequency of 2 kHz and a pulse width of 0.1 ms. Its duty cycle is",
     "o": [
      [
       "5%",
       "This divides 0.1 by 2, mixing the pulse width with the frequency. First find T = 1/f = 0.5 ms."
      ],
      [
       "20%",
       "Correct. T = 1/(2 kHz) = 0.5 ms, and (0.1 / 0.5) × 100% = 20%."
      ],
      [
       "25%",
       "25% would need a period of 0.4 ms, which is a frequency of 2.5 kHz, not 2 kHz."
      ],
      [
       "80%",
       "80% is the LOW part: 0.4 ms of the 0.5 ms. The duty cycle uses the pulse width."
      ]
     ],
     "a": 1
    },
    {
     "q": "The clock waveform in a digital system",
     "o": [
      [
       "carries the data bits from one circuit to another",
       "The data are carried by waveforms such as A. The lecture says that the clock itself does not carry information."
      ],
      [
       "is nonperiodic, because the data change at random",
       "The clock is always periodic. Only the data waveform may have pulses of different widths."
      ],
      [
       "gives the timing, and its period is one bit time",
       "Correct. All waveforms are synchronized with it, and each interval between its pulses equals one bit time."
      ],
      [
       "has a period equal to the time of eight bits",
       "Eight bit times are the time to send eight bits in series. One clock period is the time of one bit."
      ]
     ],
     "a": 2
    },
    {
     "q": "Twelve bits are sent in serial with a 200 kHz clock. The total time is",
     "o": [
      [
       "60 µs",
       "Correct. T = 1/(200 kHz) = 5 µs for each bit, and 12 × 5 µs = 60 µs."
      ],
      [
       "5 µs",
       "This is the time of one bit, or of a parallel transfer of the twelve bits on twelve lines."
      ],
      [
       "2.4 ms",
       "This multiplies 12 by 200. The clock frequency must be inverted to get the time of one bit."
      ],
      [
       "40 µs",
       "This is the time for eight bits at 5 µs each. The question has twelve bits."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which steps, in order, turn an analog signal into digital data?",
     "o": [
      [
       "Quantizing, sampling, encoding",
       "The levels cannot be fixed before samples exist: sampling comes first in the PCM encoder."
      ],
      [
       "Encoding, sampling, quantizing",
       "Encoding writes the code of each quantized level, so it must be the last block."
      ],
      [
       "Sampling, encoding, quantizing",
       "The last two are swapped: a sample must be set to a fixed level before the level gets its code."
      ],
      [
       "Sampling, quantizing, encoding",
       "Correct. This is the order of the three blocks in the PCM encoder of the lecture."
      ]
     ],
     "a": 3
    },
    {
     "q": "A periodic wave repeats itself at a fixed interval.",
     "o": [
      [
       "True",
       "Correct. A periodic pulse waveform repeats itself at a fixed interval, called the period T (L1, Waveform characteristics)."
      ],
      [
       "False",
       "The waveform that does not repeat itself at fixed intervals is the nonperiodic one (L1, Waveform characteristics)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2022/23 Summer course, Exam 2022/23 First term"
    },
    {
     "q": "Parallel transmission requires only one wire to send all bits.",
     "o": [
      [
       "True",
       "One transmission line is the property of serial mode, which sends the bits one after another (L1, serial and parallel table)."
      ],
      [
       "False",
       "Correct. In parallel mode a group of bits is sent on separate lines at the same time, one line for each bit (L1, Data transfer)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Serial transmission uses _______ communication lines.",
     "o": [
      [
       "Multiple",
       "Multiple lines belong to parallel mode, one line for each bit."
      ],
      [
       "One",
       "Correct. In serial mode one transmission line is required, because the bits are sent one by one (L1, serial and parallel table)."
      ],
      [
       "Two",
       "Two is not the rule of the lecture: the data bits share a single line."
      ],
      [
       "Four",
       "Four lines would send four bits at a time, which is a parallel idea."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "Sampling Rate is the number of samples taken from an analog signal per second.",
     "o": [
      [
       "True",
       "Correct. It is the definition on the slide, word for word (L1, Digital and analog quantities)."
      ],
      [
       "False",
       "Do not mix it with sampling resolution, which is the number of bits representing each sample (L1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "A nonperiodic pulse waveform, does not repeat itself at fixed intervals.",
     "o": [
      [
       "True",
       "Correct. The slide says the same: it does not repeat itself at fixed intervals and may be composed of pulses of different widths or different time intervals (L1)."
      ],
      [
       "False",
       "The waveform that repeats itself at a fixed interval is the periodic one (L1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "Parallel transmission is used over long distances and serial transmission over short distances.",
     "o": [
      [
       "True",
       "Long parallel links need many lines for the whole distance, which costs too much (L1)."
      ],
      [
       "False",
       "Correct. It is the reverse: parallel over short distances and serial over long distances, where the extra lines would be too expensive (L1, Data transfer)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "The total time required to transfer the eight bits contained in the parallel transmission, since the frequency of the clock is 100kHZ, is:",
     "o": [
      [
       "10 ms",
       "10 ms is a wrong unit: 1/(100 kHz) = 10 microseconds, not milliseconds."
      ],
      [
       "80 µs",
       "80 µs is the serial time, eight bits one after the other (8 × 10 µs)."
      ],
      [
       "10 µs",
       "Correct. In parallel all eight bits go together on separate lines, so the transfer takes one period: T = 1/(100 kHz) = 10 µs (L1, Data transfer example, part b)."
      ],
      [
       "80 ms",
       "80 ms is the serial number with a wrong unit; it fits neither way of transfer."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "In a certain digital waveform, the period is five times the pulse width. The duty cycle is:",
     "o": [
      [
       "25%",
       "25% would need a period of four times the pulse width, not five."
      ],
      [
       "50%",
       "50% would need a period of only twice the pulse width."
      ],
      [
       "20%",
       "Correct. Duty cycle = (tw / T) × 100%. Here T = 5 tw, so (1/5) × 100% = 20% (L1, Digital waveforms)."
      ],
      [
       "100%",
       "100% would mean that the signal is always HIGH, with no pulse at all."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "Programmable logic devices can be programmed to perform specified logic functions.",
     "o": [
      [
       "True",
       "Correct. The course book says exactly this: they can be programmed to perform specified logic functions by the manufacturer or by the user (L1; course book 1.3)."
      ],
      [
       "False",
       "The devices whose functions cannot be altered are the fixed-function logic devices, not the programmable ones (course book, Key terms of Chapter 1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, first level, Exam 2022/23 Second term"
    },
    {
     "q": "The quality of an analog file depends of the sampling rate and sampling resolution.",
     "o": [
      [
       "True",
       "Correct. It is the sentence of the slide, word for word: quality depends on the sampling rate and the sampling resolution (L1, Digital and analog quantities)."
      ],
      [
       "False",
       "False would ignore the slide: a higher sampling rate gives a higher quality of the audio signal, and more bits per sample describe it better (L1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, first level, Exam 2022/23 Second term"
    },
    {
     "q": "An analog signal is a signal that represents data as a sequence of discrete values.",
     "o": [
      [
       "True",
       "A sequence of discrete values is digital; analog values change over a continuous range, like temperature (L1)."
      ],
      [
       "False",
       "Correct. This is the definition of a digital signal. An analog quantity has continuous values (L1, Digital and analog quantities)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, first level"
    },
    {
     "q": "The total time required to transfer the eight bits contained in the serial transmission, since the frequency of the clock is 100kHZ, is:",
     "o": [
      [
       "10 ms",
       "10 ms is a wrong unit: 1/(100 kHz) is 10 microseconds, and that is the time of one bit only."
      ],
      [
       "80 µs",
       "Correct. T = 1/f = 1/(100 kHz) = 10 µs for each bit. Serial transfer sends one bit at a time: 8 × 10 µs = 80 µs (L1, Data transfer example)."
      ],
      [
       "10 µs",
       "10 µs is the time of a single bit, or of a parallel transfer of all eight bits together."
      ],
      [
       "80 ms",
       "80 ms has the right number with the wrong unit: the period is in microseconds, not milliseconds."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, first level, Exam 2022/23 Second term"
    },
    {
     "q": "In a certain digital waveform, the period is four times the pulse width. The duty cycle is",
     "o": [
      [
       "25%",
       "Correct. Duty cycle = (tw / T) × 100%. Here T = 4 tw, so (1/4) × 100% = 25% (L1, Digital waveforms)."
      ],
      [
       "50%",
       "50% would need a period of only twice the pulse width, a square wave."
      ],
      [
       "75%",
       "75% is the LOW part of this wave (3 of the 4 parts), not the HIGH part."
      ],
      [
       "100%",
       "100% would mean that the signal is always HIGH, with no pulse at all."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, first level, Exam 2022/23 Summer course, Exam 2022/23 Second term, Exam 2022/23 First term"
    },
    {
     "q": "In positive logic, a LOW level represents a binary 1.",
     "o": [
      [
       "True",
       "True would describe negative logic, where a 1 is represented by a LOW and a 0 by a HIGH (L1, logic levels)."
      ],
      [
       "False",
       "Correct. In positive logic HIGH = 1 and LOW = 0, so a LOW level represents a binary 0 (L1, Binary digits and logic levels; course book 1.2)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 Summer course, Exam 2022/23 First term"
    },
    {
     "q": "Logic analyzers are used for measurements of multiple digital signals.",
     "o": [
      [
       "True",
       "Correct. The course book says it word for word: logic analyzers measure multiple digital signals, with 16 to 136 input channels (L1, Test instruments; course book, printed p. 36)."
      ],
      [
       "False",
       "The instrument that suits only a few signals (two or four channels) is the oscilloscope, not the logic analyzer (course book, printed p. 36)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 Summer course, Exam 2022/23 First term"
    },
    {
     "q": "The FPGA is a:",
     "o": [
      [
       "field-programmable gate array",
       "Correct. FPGA stands for field-programmable gate array (L1, Programmable logic; course book 1.3 and Key terms)."
      ],
      [
       "fast programmable gate array",
       "The F is for field: the user can program the device in the field; it does not mean fast."
      ],
      [
       "field-programmable generic array",
       "The G is for gate. Generic array logic is GAL, a kind of SPLD."
      ],
      [
       "flash process gate application",
       "None of these words is in the name except gate; flash is only a link technology."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 First term"
    },
    {
     "q": "Sampling is the process of determining the amplitude of the analog signal at set time intervals.",
     "o": [
      [
       "True",
       "Correct. It is the definition on the slide, word for word (L1, Digital and analog quantities)."
      ],
      [
       "False",
       "Do not mix it with sampling rate (samples per second) or sampling resolution (bits per sample) (L1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer course"
    },
    {
     "q": "A pulse in a certain waveform has a frequency of 50 Hz. It repeats itself every",
     "o": [
      [
       "1 ms",
       "1 ms is the period of a 1 kHz (1000 Hz) waveform."
      ],
      [
       "20 ms",
       "Correct. T = 1/f = 1/50 = 0.02 s = 20 ms (L1, Digital waveforms; course book, Chapter 1 exercises)."
      ],
      [
       "50 ms",
       "50 ms copies the number of the frequency; its frequency would be 20 Hz."
      ],
      [
       "100 ms",
       "100 ms is the period of a 10 Hz waveform."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer course, Exam 2022/23 First term"
    },
    {
     "q": "The positive-going pulse is generated when the voltage goes from LOW level to its HIGH level and then back to its LOW level.",
     "o": [
      [
       "True",
       "Correct. The older edition of Lecture 1 says it word for word: from the normally LOW level to the HIGH level and then back to LOW (L1, Digital waveforms)."
      ],
      [
       "False",
       "The pulse that goes from HIGH to LOW and back to HIGH is the negative-going pulse (L1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second term"
    },
    {
     "q": "Signal Generators are specifically designed to generate digital signals.",
     "o": [
      [
       "True",
       "Correct. The course book writes that logic signal sources (pulse and function generators) are specifically designed to generate digital signals with precise edge placement and amplitudes (L1; course book, printed p. 37). The same section adds that waveform generators also give sine and triangular waves."
      ],
      [
       "False",
       "False could be argued because some generators also give sine waves, but the sentence is copied from the book, so True is the expected answer (course book, printed p. 37)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second term"
    },
    {
     "q": "An analog quantity is one having continuous values.",
     "o": [
      [
       "True",
       "Correct. It is the definition on the slide, word for word (L1, Digital and analog quantities)."
      ],
      [
       "False",
       "Discrete values, not continuous ones, are the mark of a digital quantity (L1)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "The power supply converts dc power into ac.",
     "o": [
      [
       "True",
       "True reverses the two words: logic circuits need dc from 1.2 V to 5 V, not ac (course book, printed p. 40)."
      ],
      [
       "False",
       "Correct. It is the reverse: the dc power supply converts the ac voltage from the wall outlet into a regulated dc voltage, because all digital circuits require dc voltage (L1; course book, Test and measurement instruments)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    }
   ]
  },
  {
   "n": 2,
   "title": "Number Systems and Codes",
   "notes": [
    {
     "h": "The four number systems and place value",
     "pts": [
      "A number system is known by its <b>base (radix)</b> and its <b>digits</b> (the coefficients a<sub>i</sub>). The base equals the <b>number of digits</b>, and the largest digit is base − 1. The base is written as a subscript: (756)<sub>8</sub>, (F0C)<sub>16</sub>, 1011<sub>2</sub>.",
      "<b>Hexadecimal</b> has 16 characters: ten digits 0 to 9 and <b>six letters</b> A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. An exam sentence says \"four of which are alphabetic\": False.",
      "<b>Place value</b>: the value of a digit depends on its position. In 23 the digit 2 has weight 10 and the digit 3 has weight 1: 2 × 10 + 3 × 1 = 20 + 3 = 23.",
      "For fractional decimal numbers the weights after the point are <b>negative powers of ten</b> that decrease from left to right beginning with 10<sup>−1</sup>: ... 10<sup>2</sup> 10<sup>1</sup> 10<sup>0</sup> . 10<sup>−1</sup> 10<sup>−2</sup> 10<sup>−3</sup> ...",
      "<b>Any base to decimal:</b> multiply each digit by its weight (a power of the base) and add. (756)<sub>8</sub> = 7 × 64 + 5 × 8 + 6 × 1 = 448 + 40 + 6 = <b>494</b>. (F0C)<sub>16</sub> = 15 × 256 + 0 × 16 + 12 × 1 = 3840 + 12 = <b>3852</b>."
     ],
     "table": [
      [
       "System",
       "Base (radix)",
       "Digits"
      ],
      [
       "Decimal",
       "10",
       "0, 1, 2, 3, 4, 5, 6, 7, 8, 9"
      ],
      [
       "Binary",
       "2",
       "0, 1"
      ],
      [
       "Octal",
       "8",
       "0, 1, 2, 3, 4, 5, 6, 7"
      ],
      [
       "Hexadecimal",
       "16",
       "0 to 9, A, B, C, D, E, F"
      ]
     ]
    },
    {
     "h": "Binary numbers: weights and binary to decimal",
     "pts": [
      "Binary is a <b>base-two</b> system with the two digits 0 and 1. The weights are powers of two. The leftmost bit is the most significant bit (<b>MSB</b>), the rightmost the least significant bit (<b>LSB</b>).",
      "With <b>n bits</b> you can count up to <b>2<sup>n</sup> − 1</b>, the largest decimal number. 4 bits: 2<sup>4</sup> − 1 = 15. 8 bits: 255. 12 bits: 4095. The number of different values, 0 included, is 2<sup>n</sup>.",
      "After the binary point the weights are <b>negative powers of two</b>: 0.5, 0.25, 0.125, 0.0625, 0.03125, 0.015625. The slide's table prints 0.625 under 1/16; the right value is <b>0.0625</b> ‡.",
      "<b>Example (a).</b> (1001001.011)<sub>2</sub> = 64 + 8 + 1 + 0.25 + 0.125 = <b>73.375</b>",
      "<b>Example (b).</b> (101111.0111)<sub>2</sub> = 32 + 8 + 4 + 2 + 1 + 0.25 + 0.125 + 0.0625 = <b>47.4375</b>",
      "<b>Example (c).</b> (0.1110100)<sub>2</sub> = 0.5 + 0.25 + 0.125 + 0.03125 = <b>0.90625</b>. The zeros at the end of a fraction change nothing."
     ],
     "table": [
      [
       "Power",
       "Weight",
       "Power",
       "Weight"
      ],
      [
       "2^8",
       "256",
       "2^-1",
       "1/2 = 0.5"
      ],
      [
       "2^7",
       "128",
       "2^-2",
       "1/4 = 0.25"
      ],
      [
       "2^6",
       "64",
       "2^-3",
       "1/8 = 0.125"
      ],
      [
       "2^5",
       "32",
       "2^-4",
       "1/16 = 0.0625"
      ],
      [
       "2^4",
       "16",
       "2^-5",
       "1/32 = 0.03125"
      ],
      [
       "2^3",
       "8",
       "2^-6",
       "1/64 = 0.015625"
      ],
      [
       "2^2",
       "4",
       "",
       ""
      ],
      [
       "2^1",
       "2",
       "",
       ""
      ],
      [
       "2^0",
       "1",
       "",
       ""
      ]
     ]
    },
    {
     "h": "Decimal to binary: registers, comparisons, fractions",
     "pts": [
      "<b>Whole number:</b> divide by 2 again and again and write the remainders. Read them <b>from the last to the first</b> (the last remainder is the MSB). Or subtract the largest weights that fit.",
      "<b>Example.</b> 615 in a 12-bit register. Remainders: 1, 1, 1, 0, 0, 1, 1, 0, 0, 1, so 615 = 1001100111 (check: 512 + 64 + 32 + 4 + 2 + 1 = 615). That is 10 bits; add two zeros on the left: <b>0010 0110 0111</b>.",
      "<b>Example.</b> 150 in a 2-byte register. 150 = 128 + 16 + 4 + 2 = 10010110. Two bytes are 16 bits: <b>00000000 10010110</b>.",
      "<b>True or false? (slide)</b> Change both sides to decimal first.<br>(a) 1001<sub>2</sub> &lt; 5<sub>10</sub>: 9 &lt; 5, <b>False</b><br>(b) 0111<sub>2</sub> = 111<sub>10</sub>: 7 = 111, <b>False</b><br>(c) 1001<sub>2</sub> &gt; 1101<sub>2</sub>: 9 &gt; 13, <b>False</b><br>(d) 1011<sub>2</sub> = 11<sub>10</sub>: 11 = 11, <b>True</b><br>(e) 0000<sub>2</sub> &lt; 0<sub>10</sub>: 0 &lt; 0, <b>False</b> (equal)<br>(f) 10111<sub>2</sub> &lt; 25<sub>10</sub>: 23 &lt; 25, <b>True</b>",
      "<b>Fraction:</b> multiply by 2, take the whole part (0 or 1) as the next bit, keep the rest. Read <b>from the first to the last</b>.<br><b>50.75</b>: 50 = 110010; 0.75 × 2 = 1.5 → 1; 0.5 × 2 = 1.0 → 1. Result <b>110010.11</b>",
      "<b>42.74 with 5 bits after the point</b>: 42 = 101010. 0.74 × 2 = 1.48 → 1; 0.48 × 2 = 0.96 → 0; 0.96 × 2 = 1.92 → 1; 0.92 × 2 = 1.84 → 1; 0.84 × 2 = 1.68 → 1. Result <b>101010.10111</b> (= 42.71875). The fraction never ends exactly, so we stop at 5 bits. Rounding to the nearest instead of cutting gives 101010.11000 (= 42.75) ‡; the step method gives the first one."
     ],
     "code": "615 / 2 = 307  remainder 1  (LSB)\n307 / 2 = 153  remainder 1\n153 / 2 =  76  remainder 1\n 76 / 2 =  38  remainder 0\n 38 / 2 =  19  remainder 0\n 19 / 2 =   9  remainder 1\n  9 / 2 =   4  remainder 1\n  4 / 2 =   2  remainder 0\n  2 / 2 =   1  remainder 0\n  1 / 2 =   0  remainder 1  (MSB)",
     "fig": [
      "lo-scale"
     ],
     "figAt": {
      "lo-scale": 2
     },
     "figH": {
      "lo-scale": "Balance the number with weights: the pans write the bits"
     }
    },
    {
     "h": "Octal and hexadecimal in memory, and the IP address",
     "pts": [
      "The memory holds only 0 and 1. Most digital systems process binary data in groups that are multiples of <b>four bits</b>, which makes hexadecimal very convenient: <b>each hexadecimal digit represents a 4-bit binary number</b>. Each <b>octal</b> digit represents <b>3 bits</b>.",
      "<b>(F0C)<sub>16</sub> in memory</b>: F = 1111, 0 = 0000, C = 1100, so <b>1111 0000 1100</b>. Do not drop the 0 in the middle: it needs its four zeros.",
      "<b>(756)<sub>8</sub> in memory</b>: 7 = 111, 5 = 101, 6 = 110, so <b>111 101 110</b>.",
      "<b>IP address 66.220.159.255</b>: four decimal numbers, each stored in 8 bits. The table gives each part. In hexadecimal <b>42.DC.9F.FF</b>; in binary 01000010.11011100.10011111.11111111. As one 32-bit number: (42DC9FFF)<sub>16</sub> = <b>1,121,755,135</b>."
     ],
     "table": [
      [
       "Decimal",
       "Binary",
       "Hexadecimal"
      ],
      [
       "66",
       "0100 0010",
       "42"
      ],
      [
       "220",
       "1101 1100",
       "DC"
      ],
      [
       "159",
       "1001 1111",
       "9F"
      ],
      [
       "255",
       "1111 1111",
       "FF"
      ]
     ]
    },
    {
     "h": "Decimal to any base R: (745.853) to octal",
     "pts": [
      "<b>Integer part</b>: divide by R again and again; the remainders read from the <b>last to the first</b> are the digits. <b>Fraction part</b>: multiply by R again and again; the integers read from the <b>first to the last</b> are the digits.",
      "<b>Lecture example.</b> (745.853)<sub>10</sub> to octal, steps in the table. Integer remainders 1, 5, 3, 1 are read upward: 1351. Fraction integers 6, 6, 4, 5 are read downward: .6645. Result <b>(1351.6645)<sub>8</sub></b>.",
      "Check the integer part: 1 × 512 + 3 × 64 + 5 × 8 + 1 = 745. The fraction continues after four digits; the slide stops at four."
     ],
     "table": [
      [
       "Integer step",
       "Result",
       "Remainder",
       "Fraction step",
       "Result",
       "Integer"
      ],
      [
       "745 / 8",
       "93",
       "1",
       "0.853 × 8",
       "6.824",
       "6"
      ],
      [
       "93 / 8",
       "11",
       "5",
       "0.824 × 8",
       "6.592",
       "6"
      ],
      [
       "11 / 8",
       "1",
       "3",
       "0.592 × 8",
       "4.736",
       "4"
      ],
      [
       "1 / 8",
       "0",
       "1",
       "0.736 × 8",
       "5.888",
       "5"
      ]
     ],
     "fig": [
      "lo-belts"
     ],
     "figAt": {
      "lo-belts": 2
     },
     "figH": {
      "lo-belts": "Divide on the left, multiply on the right"
     }
    },
    {
     "h": "Between binary, octal and hexadecimal",
     "pts": [
      "<b>To binary:</b> replace each digit by its bits. (271.A)<sub>16</sub> = 0010 0111 0001 . 1010 = <b>(001001110001.1010)<sub>2</sub></b>.",
      "<b>From binary:</b> make groups starting <b>at the point</b>: to the left for the whole part, to the right for the fraction. Groups of <b>3</b> for octal, <b>4</b> for hexadecimal. Complete the last group with zeros on its outer side.",
      "<b>Lecture example.</b> (0.011010101)<sub>2</sub> = 0 . 011 010 101 = <b>(0.325)<sub>8</sub></b>. The slide writes 0.3250, the same value.",
      "<b>Exam example.</b> 101100111001010100001 to octal: 101 100 111 001 010 100 001 = <b>(5471241)<sub>8</sub></b>. Count first: 21 bits give 7 octal digits, so an answer with 8 digits is out.",
      "<b>Octal to hexadecimal</b>: go through binary and group again. (756)<sub>8</sub> = 111 101 110 = 1 1110 1110 = 0001 1110 1110 = <b>(1EE)<sub>16</sub></b>. Both are 494."
     ],
     "formula": [
      "1 octal digit = 3 bits",
      "1 hexadecimal digit = 4 bits"
     ],
     "fig": [
      "lo-cut"
     ],
     "figAt": {
      "lo-cut": 3
     },
     "figH": {
      "lo-cut": "Where do you start cutting the bits?"
     }
    },
    {
     "h": "Binary addition",
     "pts": [
      "The rules without an input carry: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, 1 + 1 = 10 (sum 0, carry 1).",
      "With an <b>input carry = 1</b> from the previous column: 1 + 0 + 0 = 01, 1 + 0 + 1 = 10, 1 + 1 + 0 = 10, 1 + 1 + 1 = <b>11</b> (sum 1, carry 1).",
      "<b>Slide errors.</b> The picture prints \"0 + 1 = 0\", \"1 + 0 = 0\" and \"1 + 1 + 1 = 10\". The columns beside them are right (sum 1, carry 0; sum 1, carry 1), so the results must be 1, 1 and 11 ‡.",
      "<b>Example.</b> 1011 + 0111 (11 + 7). Right to left: 1 + 1 = 10, write 0 carry 1; 1 + 1 + 1 = 11, write 1 carry 1; 0 + 1 + 1 = 10, write 0 carry 1; 1 + 0 + 1 = 10, write 0 carry 1. Result <b>10010</b> = 18."
     ],
     "table": [
      [
       "Carry in",
       "A",
       "B",
       "Sum",
       "Carry out"
      ],
      [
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
       "0"
      ],
      [
       "0",
       "1",
       "0",
       "1",
       "0"
      ],
      [
       "0",
       "1",
       "1",
       "0",
       "1"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "0"
      ],
      [
       "1",
       "0",
       "1",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "1",
       "1",
       "1"
      ]
     ]
    },
    {
     "h": "Binary subtraction with borrow",
     "pts": [
      "The rules: 0 − 0 = 0; <b>0 − 1 = 1, borrow 1 from the next more significant bit</b>; 1 − 0 = 1; 1 − 1 = 0. A borrowed 1 is worth 2 in the column that takes it: 10 − 1 = 1.",
      "<b>Lecture example.</b> 10101 − 00111 (21 − 7). Right to left: 1 − 1 = 0. Then 0 − 1: borrow, 1. The next 1 became 0, so 0 − 1: borrow, 1. The next 0 also lends, so it becomes 1 after borrowing, 1 − 0 = 1. The last 1 became 0: 0 − 0 = 0. Result <b>01110</b> = 14."
     ],
     "code": "  10101    21\n- 00111   - 7\n-------   ---\n  01110    14",
     "fig": [
      "lo-columns"
     ],
     "figAt": {
      "lo-columns": 1
     },
     "figH": {
      "lo-columns": "Add and subtract, one column at a time"
     }
    },
    {
     "h": "Signed numbers: sign-magnitude form",
     "pts": [
      "Digital systems must handle both <b>positive and negative</b> numbers. A signed binary number consists of <b>sign</b> and <b>magnitude</b> information: the sign says positive or negative, the magnitude is the value.",
      "There are <b>three forms</b> for signed integers: (1) <b>sign-magnitude</b>, the least used; (2) <b>1's complement</b>; (3) <b>2's complement</b>, the most important.",
      "<b>Sign-magnitude</b>: the <b>leftmost bit is the sign bit</b> (0 positive, 1 negative) and the remaining bits are the magnitude bits. \"The right most bit is the sign bit\" is False.",
      "A negative number has the <b>same magnitude bits</b> as the positive one, only the sign bit is 1. In 8 bits: +53 = <b>0</b>0110101 and −53 = <b>1</b>0110101.",
      "<b>Range.</b> With 4 bits (1 sign + 3 magnitude) the range is −(2<sup>3</sup> − 1) to +(2<sup>3</sup> − 1), that is <b>−7 to +7</b>, while an unsigned 4-bit number goes from 0 to 15 (0 to F). The slide writes the lower limit as −2<sup>(4−1)</sup> − 1, which would be −9; the brackets are missing, and its final line −7 to +7 is right ‡."
     ],
     "formula": [
      "range = -(2^(n-1) - 1)  to  +(2^(n-1) - 1)",
      "n = 4 :  -7 to +7"
     ]
    },
    {
     "h": "1's complement and 2's complement",
     "pts": [
      "<b>1's complement</b>: change all 0s to 1s and all 1s to 0s. The 1's complement of 11001010 is <b>00110101</b>. Positive numbers remain unchanged.",
      "<b>2's complement</b>: add 1 to the LSB of the 1's complement. The 2's complement of 11001010 is 00110101 + 1 = <b>00110110</b>.",
      "<b>Shortcut</b> ‡: from the right, copy the bits up to and including the <b>first 1</b>, then invert the rest. 110001100: copy 100, invert 110001 to 001110, giving <b>001110100</b>.",
      "<b>To write a negative number in 2's complement</b>: write the positive number in the full number of bits, then take the 2's complement. −6 in 4 bits: 0110 → 1001 → <b>1010</b>. A <b>positive</b> number is written as it is: +6 = 0110.",
      "<b>To read a 2's complement number</b>: sign bit 0, read it as usual. Sign bit 1, it is negative: take its 2's complement to get the size. 11101011 → 00010100 + 1 = 00010101 = 21, so it is <b>−21</b>.",
      "<b>Range of n bits in 2's complement</b> ‡: −2<sup>n−1</sup> to +(2<sup>n−1</sup> − 1). 4 bits: −8 to +7. 8 bits: −128 to +127. It has only one zero, while sign-magnitude and 1's complement have two."
     ],
     "table": [
      [
       "Decimal",
       "Sign-magnitude",
       "1's complement",
       "2's complement"
      ],
      [
       "+7",
       "0111",
       "0111",
       "0111"
      ],
      [
       "+6",
       "0110",
       "0110",
       "0110"
      ],
      [
       "+1",
       "0001",
       "0001",
       "0001"
      ],
      [
       "+0",
       "0000",
       "0000",
       "0000"
      ],
      [
       "−0",
       "1000",
       "1111",
       "(none)"
      ],
      [
       "−1",
       "1001",
       "1110",
       "1111"
      ],
      [
       "−6",
       "1110",
       "1001",
       "1010"
      ],
      [
       "−7",
       "1111",
       "1000",
       "1001"
      ],
      [
       "−8",
       "(none)",
       "(none)",
       "1000"
      ]
     ],
     "fig": [
      "lo-ring"
     ],
     "figAt": {
      "lo-ring": 5
     },
     "figH": {
      "lo-ring": "Sixteen codes on a ring, four ways to read them"
     }
    },
    {
     "h": "Subtraction with 2's complement (8 bits)",
     "pts": [
      "<b>Method.</b> A − B = A + (−B).<br>(1) Write both numbers in 8 bits.<br>(2) Take the 2's complement of the <b>negative</b> number only.<br>(3) Add.<br>(4) <b>Discard the carry</b> out of the 8th bit.<br>(5) Sign bit 0: the result is positive, read it. Sign bit 1: the result is negative, take its 2's complement to read the size.",
      "<b>(a) 26 − 13.</b> 26 = 00011010, 13 = 00001101, −13 = 11110011. Sum = 1 00001101; discard the carry: <b>00001101 = +13</b>.",
      "<b>(b) 29 − 36.</b> 29 = 00011101, 36 = 00100100, −36 = 11011100. Sum = <b>11111001</b>, no carry. Sign bit 1, negative: 2's complement = 00000111 = 7, so the result is <b>−7</b>.",
      "<b>(c) 18 − 19.</b> 18 = 00010010, 19 = 00010011, −19 = 11101101. Sum = <b>11111111</b>. Its 2's complement is 00000001, so the result is <b>−1</b>.",
      "<b>Midterm form A: −46 + 25.</b> 46 = 00101110, −46 = 11010010, 25 = 00011001. Sum = <b>11101011 = −21</b>. <b>Form B: −92 + 35.</b> 92 = 01011100, −92 = 10100100, 35 = 00100011. Sum = <b>11000111 = −57</b>.",
      "<b>Overflow</b> ‡: if two numbers of the same sign give a result of the other sign, the answer does not fit in the bits. In 8 bits 100 + 50 gives 10010110, which reads as −106, because +150 is above +127."
     ],
     "code": "   00011010   (+26)\n + 11110011   (-13)\n ----------\n 1 00001101   (+13)\n ^ discard\n\n   00011101   (+29)\n + 11011100   (-36)\n ----------\n   11111001   (-7)\n\n   00010010   (+18)\n + 11101101   (-19)\n ----------\n   11111111   (-1)",
     "fig": [
      "lo-sub8"
     ],
     "figAt": {
      "lo-sub8": 5
     },
     "figH": {
      "lo-sub8": "The subtraction as you write it in the exam"
     }
    },
    {
     "h": "BCD: Binary Coded Decimal (8421 code)",
     "pts": [
      "<b>BCD</b> is the method of coding <b>each decimal digit separately</b> by a 4-bit group, from <b>0000 for zero to 1001 for nine</b>. It is a <b>weighted code</b> with the weights <b>8, 4, 2, 1</b> (2<sup>3</sup>, 2<sup>2</sup>, 2<sup>1</sup>, 2<sup>0</sup>), so it is called the <b>8421 code</b>.",
      "<b>Lecture examples.</b> 357 = 0011 0101 0111. 85 = 1000 0101. 572 = 0101 0111 0010. 8579 = 1000 0101 0111 1001.",
      "<b>BCD is not binary.</b> 85 in binary is 1010101 (7 bits), in BCD 1000 0101 (8 bits). 12 in binary is 1100, in BCD 0001 0010.",
      "<b>Advantages</b>: (1) allows <b>easy conversion</b> between decimal (base-10) and binary (base-2) form; (2) many important applications, especially <b>digital displays</b>.",
      "<b>Disadvantage</b>: it is <b>wasteful</b>, as the states between <b>1010 (10) and 1111 (15) are not used</b>. Those six codes are invalid in BCD, so an option with a group such as 1101 can be crossed out at once."
     ],
     "table": [
      [
       "Decimal",
       "BCD 8421",
       "Decimal",
       "BCD 8421"
      ],
      [
       "0",
       "0000",
       "7",
       "0111"
      ],
      [
       "1",
       "0001",
       "8",
       "1000"
      ],
      [
       "2",
       "0010",
       "9",
       "1001"
      ],
      [
       "3",
       "0011",
       "10 (1+0)",
       "0001 0000"
      ],
      [
       "4",
       "0100",
       "11 (1+1)",
       "0001 0001"
      ],
      [
       "5",
       "0101",
       "12 (1+2)",
       "0001 0010"
      ],
      [
       "6",
       "0110",
       "",
       ""
      ]
     ]
    },
    {
     "h": "BCD addition and the +6 correction ‡",
     "pts": [
      "This is <b>not on the slides</b>, but it was a written question in both first-term 2022/23 final papers. The rule ‡: add the 4-bit groups from right to left. If a group sum is <b>9 or less with no carry</b>, it is right. If it is <b>greater than 9</b>, or <b>gives a carry out</b>, <b>add 6 (0110)</b> to that group and pass a carry of 1 to the next group.",
      "<b>Why 6?</b> ‡ Four bits count to 15, but BCD stops at 9. Six codes (1010 to 1111) are unused, so adding 6 jumps over them.",
      "<b>Exam: 65 + 58.</b><pre>  0110 0101  (65)\n+ 0101 1000  (58)\n-----------\n  1011 1101  both &gt; 9\n+ 0110 0110\n-----------\n1 0010 0011  = 123</pre>Right group: 5 + 8 = 13 = 1101, + 0110 = 1 0011: write 0011, carry 1. Left group: 6 + 5 = 11 = 1011, + 0110 + carry 1 = 1 0010. Result <b>0001 0010 0011 = 123</b>.",
      "<b>Exam: 113 + 101.</b> 0001 0001 0011 + 0001 0000 0001 = <b>0010 0001 0100 = 214</b>. Every group is 9 or less, so there is no correction.",
      "<b>The hidden case: a carry with a small sum.</b> 29 + 18: the right group is 1001 + 1000 = <b>1 0001</b>. The four bits look valid (1), but a carry came out, so add 0110: 0111, carry 1. Left group 0010 + 0001 + 1 = 0100. Result <b>0100 0111 = 47</b>.",
      "<b>One correction only.</b> 47 + 35: right 0111 + 0101 = 1100 (12), + 0110 = 1 0010. Left 0100 + 0011 + 1 = 1000. Result <b>1000 0010 = 82</b>. Always check with the decimal sum."
     ],
     "formula": [
      "group sum <= 9 and no carry : keep it",
      "group sum > 9  or  carry out : add 0110",
      "and carry 1 to the next group"
     ],
     "fig": [
      "lo-bcdadd"
     ],
     "figAt": {
      "lo-bcdadd": 5
     },
     "figH": {
      "lo-bcdadd": "BCD addition: which group needs the 6? ‡"
     }
    },
    {
     "h": "Error detecting code: the parity bit",
     "pts": [
      "Many systems use a <b>parity bit</b> for bit <b>error detection</b>. It is attached to a group of bits to make the total number of 1s <b>always even or always odd</b>. An <b>even parity</b> bit makes the total even, an <b>odd parity</b> bit makes the total odd.",
      "It can be attached at the <b>beginning or the end</b> of the code, depending on the system design. A given system operates with even <b>or</b> odd parity, <b>not both</b>.",
      "<b>Check at the receiver</b>: in an even-parity system the total number of 1s in each received group must be even. If it is odd, an <b>error has occurred</b>. In an odd-parity system it must be odd.",
      "<b>Limit.</b> The parity bit provides for the detection of a <b>single bit error only</b> and cannot check for two errors in a group. More exactly (same slide) it detects an <b>odd number</b> of errors but not an even number. It does not say <b>which</b> bit is wrong, so it cannot correct ‡. Odd parity example: 10011 → 10001 (one bit changed, two 1s: detected); 10011 → 10101 (two bits changed, still three 1s: <b>not detected</b>).",
      "<b>Example 1.</b> Even parity bit for each group (count the 1s; an even count needs 0):<br>1010: two 1s → <b>0</b><br>111000: three → <b>1</b><br>101101: four → <b>0</b><br>100011100101: six → <b>0</b><br>10110101111: eight → <b>0</b><br>With the bit at the beginning: 01010, 1111000, 0101101, 0100011100101, 010110101111.",
      "<b>Example 2.</b> An odd parity system receives these groups. Correct groups have an odd count:<br>10110: three, correct<br>11010: three, correct<br>110011: four, <b>error</b><br>110101110100: seven, correct<br>1100010101010: six, <b>error</b>",
      "<b>Other codes named in the exams, not on the slides ‡.</b> <b>CRC</b> (cyclic redundancy check) <b>detects</b> errors, it does not correct them. The <b>Hamming code</b> <b>detects and corrects a single-bit error</b>. So \"CRC is used to detect and correct a single-bit error\" and \"The Hamming code is used to detect two-bit errors\" were both keyed <b>False</b>."
     ],
     "table": [
      [
       "Digit",
       "BCD",
       "Even parity P",
       "Odd parity P"
      ],
      [
       "0",
       "0000",
       "0",
       "1"
      ],
      [
       "1",
       "0001",
       "1",
       "0"
      ],
      [
       "2",
       "0010",
       "1",
       "0"
      ],
      [
       "3",
       "0011",
       "0",
       "1"
      ],
      [
       "4",
       "0100",
       "1",
       "0"
      ],
      [
       "5",
       "0101",
       "0",
       "1"
      ],
      [
       "6",
       "0110",
       "0",
       "1"
      ],
      [
       "7",
       "0111",
       "1",
       "0"
      ],
      [
       "8",
       "1000",
       "1",
       "0"
      ],
      [
       "9",
       "1001",
       "0",
       "1"
      ]
     ],
     "fig": [
      "lo-parity"
     ],
     "figAt": {
      "lo-parity": 3
     },
     "figH": {
      "lo-parity": "Spoil one bit, then two: does the parity notice?"
     }
    }
   ],
   "cards": [
    [
     "Base (radix) and digits of the four number systems",
     "Decimal 10: 0 to 9. Binary 2: 0 and 1. Octal 8: 0 to 7. Hexadecimal 16: 0 to 9 and A to F."
    ],
    [
     "Hexadecimal letters",
     "Six letters: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15."
    ],
    [
     "Largest decimal number with n bits",
     "2^n − 1. With 4 bits 15, with 8 bits 255."
    ],
    [
     "Weights after the binary point",
     "0.5, 0.25, 0.125, 0.0625, 0.03125: negative powers of two beginning with 2^−1."
    ],
    [
     "Decimal integer to base R",
     "Divide by R again and again. Read the remainders from the last to the first."
    ],
    [
     "Decimal fraction to base R",
     "Multiply by R again and again. Read the integers from the first to the last."
    ],
    [
     "Bits in one octal digit and in one hexadecimal digit",
     "Octal: 3 bits. Hexadecimal: 4 bits. Group starting at the point."
    ],
    [
     "Binary addition: 1 + 1 and 1 + 1 + 1",
     "1 + 1 = 10 (sum 0, carry 1). 1 + 1 + 1 = 11 (sum 1, carry 1)."
    ],
    [
     "Binary subtraction: 0 − 1",
     "1, and borrow 1 from the next more significant bit."
    ],
    [
     "Three forms of signed binary numbers",
     "Sign-magnitude (the least used), 1's complement, 2's complement (the most important)."
    ],
    [
     "Sign bit",
     "The leftmost bit: 0 for positive, 1 for negative."
    ],
    [
     "Range of sign-magnitude with 4 bits",
     "−7 to +7. In general −(2^(n−1) − 1) to +(2^(n−1) − 1)."
    ],
    [
     "1's complement",
     "Change all 0s to 1s and all 1s to 0s. 11001010 becomes 00110101."
    ],
    [
     "2's complement",
     "Add 1 to the LSB of the 1's complement. 11001010 becomes 00110110."
    ],
    [
     "A − B with 2's complement",
     "Add A to the 2's complement of B, and discard the carry out of the last bit. Sign bit 1 in the result means negative: take its 2's complement to read the size."
    ],
    [
     "BCD (8421 code)",
     "Each decimal digit is coded separately by 4 bits, 0000 to 1001, with the weights 8, 4, 2, 1."
    ],
    [
     "Invalid BCD codes",
     "1010, 1011, 1100, 1101, 1110, 1111 (10 to 15). They are not used, so BCD is wasteful."
    ],
    [
     "Two advantages of BCD",
     "Easy conversion between decimal and binary form; many important applications, especially digital displays."
    ],
    [
     "When do you add 6 (0110) in BCD addition? ‡",
     "When a 4-bit group sum is greater than 9, or when the group gives a carry out. Then carry 1 to the next group."
    ],
    [
     "Parity bit: even and odd",
     "A bit attached to a group so that the total number of 1s is even (even parity) or odd (odd parity)."
    ],
    [
     "What can one parity bit detect?",
     "A single bit error only (more exactly an odd number of errors). Two errors pass undetected."
    ],
    [
     "CRC and Hamming code ‡",
     "CRC: detects errors. Hamming code: detects and corrects a single-bit error."
    ]
   ],
   "qa": [
    [
     "Convert 615 from decimal to binary and represent the answer in a 12-bit register. Convert the decimal number 150 to be stored in a 2-byte register.",
     "615 = 512 + 64 + 32 + 4 + 2 + 1 = 1001100111. In 12 bits: 0010 0110 0111. 150 = 128 + 16 + 4 + 2 = 10010110. Two bytes are 16 bits: 00000000 10010110.",
     "Lecture example"
    ],
    [
     "Determine whether the following statements are true or false, with the working: (a) (1001)2 < (5)10 (b) (0111)2 = (111)10 (c) (1001)2 > (1101)2 (d) (1011)2 = (11)10 (e) (0000)2 < (0)10 (f) (10111)2 < (25)10",
     "(a) 9 < 5, False. (b) 7 = 111, False. (c) 9 > 13, False. (d) 11 = 11, True. (e) 0 < 0, False, they are equal. (f) 23 < 25, True.",
     "Lecture example"
    ],
    [
     "Represent the IP address 66.220.159.255 in hexadecimal and binary.",
     "66 = 0100 0010 = 42. 220 = 1101 1100 = DC. 159 = 1001 1111 = 9F. 255 = 1111 1111 = FF. Hexadecimal: 42.DC.9F.FF. Binary: 01000010.11011100.10011111.11111111. As one 32-bit number it is 1,121,755,135.",
     "Lecture example"
    ],
    [
     "Perform the following subtractions using 2's complement notation with 8 bits: (a) 26 − 13 (b) 29 − 36 (c) 18 − 19",
     "(a) 00011010 + 11110011 = 1 00001101. Discard the carry: 00001101 = +13. (b) 00011101 + 11011100 = 11111001. Negative; its 2's complement is 00000111 = 7, so −7. (c) 00010010 + 11101101 = 11111111. Negative; its 2's complement is 00000001 = 1, so −1.",
     "Lecture example"
    ],
    [
     "Convert from binary to decimal: (a) (1001001.011)2 (b) (101111.0111)2 (c) (0.1110100)2. Convert from decimal to binary: 50.75, and 42.74 with 5 bits after the point.",
     "(a) 64 + 8 + 1 + 0.25 + 0.125 = 73.375. (b) 32 + 8 + 4 + 2 + 1 + 0.25 + 0.125 + 0.0625 = 47.4375. (c) 0.5 + 0.25 + 0.125 + 0.03125 = 0.90625. 50.75 = 110010.11. 42.74 = 101010.10111 (the integers of the five multiplications by 2 are 1, 0, 1, 1, 1).",
     "Lecture example"
    ],
    [
     "Obtain the octal equivalent of (745.853)10, with four digits after the point.",
     "Integer: 745/8 = 93 r 1, 93/8 = 11 r 5, 11/8 = 1 r 3, 1/8 = 0 r 1; read upward: 1351. Fraction: 0.853 × 8 = 6.824, 0.824 × 8 = 6.592, 0.592 × 8 = 4.736, 0.736 × 8 = 5.888; read downward: 6645. Result: (1351.6645)8.",
     "Lecture example"
    ],
    [
     "Assign the proper even parity bit to 1010, 111000, 101101, 100011100101, 10110101111. An odd parity system receives 10110, 11010, 110011, 110101110100 and 1100010101010: which groups are in error?",
     "Even parity bits: 0, 1, 0, 0, 0 (the counts of 1s are 2, 3, 4, 6, 8). In the odd parity system the correct groups have an odd count of 1s: 10110 (3), 11010 (3) and 110101110100 (7) are correct; 110011 (4) and 1100010101010 (6) are in error.",
     "Lecture example"
    ],
    [
     "Convert each pair of decimal numbers to BCD and add: (a) 86 + 47 (b) 38 + 59",
     "(a) 1000 0110 + 0100 0111. Right: 0110 + 0111 = 1101 > 9, + 0110 = 1 0011. Left: 1000 + 0100 + 1 = 1101 > 9, + 0110 = 1 0011. Result 0001 0011 0011 = 133. (b) 0011 1000 + 0101 1001. Right: 1000 + 1001 = 1 0001, a carry came out, + 0110 = 0111, carry 1. Left: 0011 + 0101 + 1 = 1001 = 9, no correction. Result 1001 0111 = 97. The rule of adding 6 is not on the slides ‡."
    ],
    [
     "What is BCD? Give its advantages and its disadvantage.",
     "Binary Coded Decimal codes each decimal digit separately by a 4-bit group from 0000 to 1001 with the weights 8, 4, 2, 1. Advantages: easy conversion between decimal and binary form, and many applications, especially digital displays. Disadvantage: it is wasteful, because the states between 1010 and 1111 are not used."
    ],
    [
     "Write −20 in 8 bits in sign-magnitude, 1's complement and 2's complement.",
     "+20 = 00010100. Sign-magnitude: 10010100. 1's complement: 11101011. 2's complement: 11101100."
    ]
   ],
   "quiz": [
    {
     "q": "615 is converted to binary and stored in a 12-bit register. The register holds",
     "o": [
      [
       "0010 0110 0111",
       "Correct. 615 = 512 + 64 + 32 + 4 + 2 + 1 = 1001100111, and two zeros on the left complete 12 bits."
      ],
      [
       "1001 1001 1100",
       "The two extra zeros were put on the right. That multiplies the number by 4 and gives 2460."
      ],
      [
       "0011 1001 1001",
       "The remainders were read from the first to the last. The last remainder is the most significant bit."
      ],
      [
       "0110 0001 0101",
       "This codes each digit of 615 alone (6, 1, 5), which is BCD and not the binary value."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "The decimal number 150 stored in a 2-byte register is",
     "o": [
      [
       "10010110",
       "The value is right but it is only 8 bits, one byte. Two bytes need 16 bits."
      ],
      [
       "10010110 00000000",
       "The byte of zeros is on the wrong side, so the register would hold 150 × 256."
      ],
      [
       "00000000 10010110",
       "Correct. 150 = 128 + 16 + 4 + 2 = 10010110, completed with eight zeros on the left to make 16 bits."
      ],
      [
       "00000001 01010000",
       "This is the BCD code of 150: 0001 0101 0000. The question asks for the binary number."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "1001<sub>2</sub> &lt; 5<sub>10</sub>",
     "o": [
      [
       "True",
       "1001 in binary is 8 + 1 = 9, and 9 is greater than 5, so the statement cannot hold."
      ],
      [
       "False",
       "Correct. 1001<sub>2</sub> = 9, and 9 is not less than 5."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "10111<sub>2</sub> &lt; 25<sub>10</sub>",
     "o": [
      [
       "True",
       "Correct. 10111<sub>2</sub> = 16 + 4 + 2 + 1 = 23, and 23 is less than 25."
      ],
      [
       "False",
       "This compares the shapes 10111 and 25 without converting. The binary number is only 23."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "How is (756)<sub>8</sub> represented in memory?",
     "o": [
      [
       "0111 0101 0110",
       "This gives four bits to each digit, as in BCD or hexadecimal. An octal digit takes three bits."
      ],
      [
       "111 110 101",
       "The last two groups are swapped: 5 is 101 and 6 is 110."
      ],
      [
       "1011110100",
       "This is the binary form of decimal 756. The number here is octal, and its value is 494."
      ],
      [
       "111 101 110",
       "Correct. Each octal digit is three bits: 7 = 111, 5 = 101, 6 = 110."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "The octal equivalent of (745.853)<sub>10</sub> with four digits after the point is",
     "o": [
      [
       "(1351.6645)<sub>8</sub>",
       "Correct. The remainders 1, 5, 3, 1 are read upward and the integers 6, 6, 4, 5 downward."
      ],
      [
       "(1531.6645)<sub>8</sub>",
       "The whole part was read from the first remainder to the last. It must be read from the last to the first."
      ],
      [
       "(1351.5466)<sub>8</sub>",
       "The fraction was read upward. The integers of the multiplications are read from the first to the last."
      ],
      [
       "(2E9.6645)<sub>8</sub>",
       "2E9 is the hexadecimal form of 745, found by dividing by 16. The letter E does not exist in octal."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "The binary equivalent of (271.A)<sub>16</sub> is",
     "o": [
      [
       "(010111001.1010)<sub>2</sub>",
       "This takes three bits for each digit, which is the octal rule. A hexadecimal digit needs four."
      ],
      [
       "(001001110001.1010)<sub>2</sub>",
       "Correct. 2 = 0010, 7 = 0111, 1 = 0001 and A = 1010, with the point kept in its place."
      ],
      [
       "(001001110001.1011)<sub>2</sub>",
       "The last group is 1011 = 11, which is B. The letter A is 10 = 1010."
      ],
      [
       "(100001111.1010)<sub>2</sub>",
       "This converts 271 as a decimal number. Here 271 is hexadecimal, and each digit is changed alone."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "The octal equivalent of (0.011010101)<sub>2</sub> is",
     "o": [
      [
       "(0.6A8)<sub>8</sub>",
       "This groups by four bits: 0110 1010 1000. It is the hexadecimal answer, and A is not an octal digit."
      ],
      [
       "(0.523)<sub>8</sub>",
       "The groups are right but written from the last to the first. The group next to the point comes first."
      ],
      [
       "(0.325)<sub>8</sub>",
       "Correct. From the point to the right: 011 = 3, 010 = 2, 101 = 5."
      ],
      [
       "(0.213)<sub>8</sub>",
       "213 is the value of the nine bits as a decimal number. An octal digit is needed for each group of three."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "10101 − 00111 in binary equals",
     "o": [
      [
       "11100",
       "This is 28, the sum 21 + 7. The question asks for the difference."
      ],
      [
       "10010",
       "This subtracts the smaller bit from the larger in each column, with no borrowing. The check 21 − 7 = 14 fails."
      ],
      [
       "01100",
       "This is 12. The second column from the right is 0 − 1 = 1 with a borrow, and this choice has 0 there."
      ],
      [
       "01110",
       "Correct. 21 − 7 = 14 = 01110, with a borrow in the second, third and fourth columns."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "29 − 36 in 8 bits with 2's complement gives",
     "o": [
      [
       "11111001",
       "Correct. 00011101 + 11011100 = 11111001, whose 2's complement is 00000111 = 7, so it means −7."
      ],
      [
       "00000111",
       "This is +7, the size of the result. The sign bit must be 1 because 29 is smaller than 36."
      ],
      [
       "11111000",
       "This is the 1's complement form of −7. One must still be added to the LSB."
      ],
      [
       "10000111",
       "This is −7 in sign-magnitude form. The question asks for 2's complement."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "In the sum 26 + (−13) with 8-bit 2's complement numbers, the ninth bit (the carry out) is",
     "o": [
      [
       "the sign bit of the result",
       "The sign bit is the eighth bit from the right, inside the 8-bit word. Here it is 0, so the result is positive."
      ],
      [
       "discarded, and the result is 00001101",
       "Correct. 00011010 + 11110011 = 1 00001101; dropping the carry leaves +13."
      ],
      [
       "added again to the LSB, giving 00001110",
       "Adding the carry back is the method of 1's complement ‡. In 2's complement it is only dropped."
      ],
      [
       "a sign of an error, so 9 bits must be kept",
       "A carry out is normal when a positive and a negative number are added. It does not mean an error."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "50.75 in binary is",
     "o": [
      [
       "110010.01",
       ".01 is only 0.25. The fraction 0.75 needs 0.5 + 0.25, two ones."
      ],
      [
       "110010.1001011",
       "This writes 75 as a whole number in binary after the point. A fraction is found by multiplying by 2."
      ],
      [
       "110010.11",
       "Correct. 50 = 32 + 16 + 2 = 110010, and 0.75 = 0.5 + 0.25 = .11."
      ],
      [
       "010011.11",
       "The whole part is 19: the remainders of 50 were read from the first to the last instead of upward."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "The BCD code of 572 is",
     "o": [
      [
       "0010 0111 0101",
       "These are the right groups in the reverse order; this is the code of 275."
      ],
      [
       "0101 0111 0010",
       "Correct. 5 = 0101, 7 = 0111, 2 = 0010, each digit alone."
      ],
      [
       "1000111100",
       "This is 572 in ordinary binary. BCD codes the digits one by one in groups of four."
      ],
      [
       "0101 1000 0010",
       "The middle group is 1000 = 8, so this is the code of 582."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "An odd parity system receives four code groups. Which one is in error?",
     "o": [
      [
       "10110",
       "It has three 1s, an odd number, so it is accepted by an odd parity system."
      ],
      [
       "11010",
       "It has three 1s, an odd number, so no error is found in it."
      ],
      [
       "110101110100",
       "It has seven 1s, an odd number. The length of the group does not matter, only the count of 1s."
      ],
      [
       "110011",
       "Correct. It has four 1s, an even number, which an odd parity system must reject."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "The largest decimal number that can be written with 6 bits is",
     "o": [
      [
       "64",
       "2<sup>6</sup> = 64 is how many different values there are. Counting starts from 0, so the largest is one less."
      ],
      [
       "31",
       "This is 2<sup>5</sup> − 1, the largest number with five bits."
      ],
      [
       "63",
       "Correct. 2<sup>n</sup> − 1 = 2<sup>6</sup> − 1 = 63, which is 111111."
      ],
      [
       "12",
       "This multiplies 6 by 2. The number of values doubles with every bit, so it is a power."
      ]
     ],
     "a": 2
    },
    {
     "q": "The 2's complement of 01101000 is",
     "o": [
      [
       "10010111",
       "This is only the 1's complement. One must still be added to it."
      ],
      [
       "10011000",
       "Correct. Inverting gives 10010111, and adding 1 gives 10011000."
      ],
      [
       "11101000",
       "Only the sign bit was changed. That is the sign-magnitude way to make a number negative."
      ],
      [
       "10010110",
       "This subtracts 1 from the inverted bits instead of adding 1."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which value has the largest decimal value?",
     "o": [
      [
       "(2F)<sub>16</sub>",
       "2 × 16 + 15 = 47, less than the octal number in the list."
      ],
      [
       "(101101)<sub>2</sub>",
       "32 + 8 + 4 + 1 = 45, the smallest value in the list, although it has the most digits."
      ],
      [
       "(46)<sub>10</sub>",
       "It is already decimal: 46. The digits look close to the others, but one of them is larger."
      ],
      [
       "(61)<sub>8</sub>",
       "Correct. 6 × 8 + 1 = 49, above 47, 46 and 45."
      ]
     ],
     "a": 3
    },
    {
     "q": "In BCD addition the sum of a group is 1110 with no carry. What is done? ‡",
     "o": [
      [
       "Add 0110, write 0100 and carry 1",
       "Correct. 14 is greater than 9, so 1110 + 0110 = 1 0100: the digit is 4 and the carry goes to the next group ‡."
      ],
      [
       "Keep it, because no carry came out",
       "A sum greater than 9 also needs correction, even without a carry, since 1110 is not a BCD code."
      ],
      [
       "Subtract 0110 and write 1000",
       "Six is added, not subtracted. The addition is what jumps over the six unused codes."
      ],
      [
       "Add 1010 and write 1000 with carry 1",
       "The correction is 6 = 0110, the number of the unused codes. 1010 is ten."
      ]
     ],
     "a": 0
    },
    {
     "q": "How many bits are used to represent a single decimal digit in BCD?",
     "o": [
      [
       "2",
       "Two bits give only four codes, not enough for ten digits."
      ],
      [
       "4",
       "Correct. In BCD each decimal digit is represented by a 4-bit group, from 0000 for zero to 1001 for nine (L2, BCD)."
      ],
      [
       "8",
       "Eight bits hold two BCD digits, for example 85 = 1000 0101."
      ],
      [
       "10",
       "Ten is the number of digits (0 to 9), not the number of bits."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The BCD equivalent of decimal number 795 is:",
     "o": [
      [
       "0111 1001 0101",
       "Correct. Digit by digit: 7 = 0111, 9 = 1001, 5 = 0101 (L2, BCD)."
      ],
      [
       "0110 1101 0101",
       "0110 is 6, not 7, and 1101 (13) is not a valid BCD code."
      ],
      [
       "1100 1001 0001",
       "1100 (12) is not a valid BCD code, and the last digit 0001 is 1, not 5."
      ],
      [
       "1001 1001 1110",
       "1001 is 9, not 7, and 1110 (14) is not a valid BCD code."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "A parity check usually can detect:",
     "o": [
      [
       "1 bit error",
       "Correct. A parity bit provides for the detection of a single bit error only and cannot check for two errors in a group (L2, Error detecting code)."
      ],
      [
       "2 bit error",
       "Two errors change the count of 1s by an even number, so the parity still looks right."
      ],
      [
       "8 bit error",
       "Eight errors also keep the parity the same, so they are not detected."
      ],
      [
       "Any bit error",
       "Any error is too much: every even number of errors passes unseen."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "An error in a given code can be detected by verifying the parity bit.",
     "o": [
      [
       "True",
       "Correct. The receiver checks the number of 1s in the group: if it is odd in an even-parity system, an error has occurred (L2, Error detecting code)."
      ],
      [
       "False",
       "False would deny the use of the parity bit; its only limit is that it detects a single bit error and cannot check for two errors (L2)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First term, Exam 2022/23 First term, English program"
    },
    {
     "q": "CRC code is used to detect and correct a single-bit error in a transmitted code.",
     "o": [
      [
       "True",
       "True describes the Hamming code, not CRC ‡. The lecture teaches the parity bit as its error detecting code (L2)."
      ],
      [
       "False",
       "Correct. CRC (cyclic redundancy check) is an error detection code: it detects errors but is not used to correct them. The code used to detect and correct a single-bit error is the Hamming code ‡."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term"
    },
    {
     "q": "The code that has an even-parity bit error is:",
     "o": [
      [
       "1010011",
       "1010011 has four 1s, an even number, so there is no error."
      ],
      [
       "1101000",
       "Correct. In an even-parity system the number of 1s must be even. 1101000 has three 1s, an odd number, so it has an error (L2, Error detecting code)."
      ],
      [
       "1001000",
       "1001000 has two 1s, an even number, so there is no error."
      ],
      [
       "1110111",
       "1110111 has six 1s, an even number, so there is no error."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term"
    },
    {
     "q": "The 2’s complement of 11001101 is",
     "o": [
      [
       "00111011",
       "00111011 is not the inverse plus 1: the fourth bit from the right is wrong."
      ],
      [
       "00110100",
       "00110100 is the right answer plus 1, so 1 was added twice."
      ],
      [
       "00110101",
       "00110101 is two more than the right answer; inverting gives 00110010, then add only 1."
      ],
      [
       "00110011",
       "Correct. Invert the bits: 00110010 (1's complement). Add 1: 00110011 (L2, 2's complement)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 First term"
    },
    {
     "q": "The 1’s complement of the binary number 1100 is 0101.",
     "o": [
      [
       "True",
       "0101 is not the inverse: its last bits 01 do not match the inverse of 00, which is 11 (L2)."
      ],
      [
       "False",
       "Correct. Change every 0 to 1 and every 1 to 0: 1100 becomes 0011 (L2, 1's complement)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "The right most bit in a signed binary number is the sign bit.",
     "o": [
      [
       "True",
       "The right most bit is the least significant bit, part of the magnitude (L2)."
      ],
      [
       "False",
       "Correct. The left most bit is the sign bit: 0 for positive, 1 for negative. The remaining bits are the magnitude (L2, Sign-magnitude form)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "The hexadecimal number system has 16 characters, four of which are alphabetic characters.",
     "o": [
      [
       "True",
       "Four letters would make only 14 characters with the ten digits, not 16 (L2)."
      ],
      [
       "False",
       "Correct. It has 16 characters: ten digits 0 to 9 and six letters A, B, C, D, E, F (L2, Hexadecimal number system)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "The Hamming code is used to detect two-bit errors in a transmitted code.",
     "o": [
      [
       "True",
       "True gives the wrong purpose: the usual sentence is \"detect and correct a single-bit error\" ‡."
      ],
      [
       "False",
       "Correct. The Hamming code is used to detect and correct a single-bit error ‡. The printed solution also says False. (The code can notice some two-bit errors, but this is not its described use ‡.)"
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "The binary number 101100111001010100001 can be written in octal as",
     "o": [
      [
       "5471230<sub>8</sub>",
       "The first five digits match, but the last two groups are 100 = 4 and 001 = 1, not 3 and 0."
      ],
      [
       "5471241<sub>8</sub>",
       "Correct. Group the bits by three from the right: 101 100 111 001 010 100 001 = 5 4 7 1 2 4 1 (L2, Number representation)."
      ],
      [
       "2634521<sub>8</sub>",
       "The first group is 101 = 5, so the number cannot start with 2."
      ],
      [
       "23162501<sub>8</sub>",
       "The 21 bits make seven octal digits, and this choice has eight."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "The 2’s complement of 110001100 is",
     "o": [
      [
       "100110011",
       "The first bit of the number is 1, so after inverting it must be 0; this choice starts with 1."
      ],
      [
       "001110100",
       "Correct. Invert the bits: 001110011. Add 1: 001110100 (L2, 2's complement)."
      ],
      [
       "100110101",
       "The first bit must be 0 after inverting; this choice starts with 1."
      ],
      [
       "010110011",
       "The inverse of 110001100 starts with 001, and this choice starts with 010."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "The code that has an odd-parity bit error is",
     "o": [
      [
       "10110011",
       "10110011 has five 1s, an odd number, so there is no error."
      ],
      [
       "11101000",
       "Correct. In an odd-parity system the number of 1s must be odd. 11101000 has four 1s, an even number, so it has an error (L2, Error detecting code)."
      ],
      [
       "10011000",
       "10011000 has three 1s, an odd number, so there is no error."
      ],
      [
       "11110111",
       "11110111 has seven 1s, an odd number, so there is no error."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    }
   ]
  },
  {
   "n": 3,
   "title": "Logic Gates and Logic Circuits",
   "notes": [
    {
     "h": "What a logic gate is",
     "pts": [
      "<b>Logic gates are the basic building blocks of any digital system</b> such as the computer.",
      "A logic gate is an <b>electronic circuit having one or more than one input and only one output</b>.",
      "The logic functions operate on variables that are allowed only two values, <b>1 or 0</b>. In positive logic HIGH = 1 (true) and LOW = 0 (false).",
      "The relationship between the input and the output is based on a certain logic. There are <b>three basic logical operations: AND, OR and NOT</b>. The other gates (NAND, NOR, XOR, XNOR) are formed from them.",
      "<b>Truth table:</b> a table showing the inputs and the corresponding output(s) of a logic circuit. It lists <b>all</b> input combinations.",
      "<b>Number of rows:</b> \\(N=2^n\\), where n is the number of input variables. Two inputs give 4 combinations, three give 8, four give 16.",
      "<b>Timing diagram:</b> a graph that accurately displays the relationship of two or more waveforms with respect to each other on a time basis. For gates it shows the input waveforms and the output waveform under them.",
      "The book adds the history: in the 1850s the Irish logician and mathematician <b>George Boole</b> developed a mathematical system for formulating logic statements with symbols. It is known today as <b>Boolean algebra</b>, the mathematics of logic circuits."
     ]
    },
    {
     "h": "The NOT gate (inverter)",
     "pts": [
      "The inverter (NOT circuit) performs the operation called <b>inversion</b> or <b>complementation</b>. It changes one logic level to the opposite logic level: HIGH gives LOW, LOW gives HIGH.",
      "It has <b>one input A and one output</b>: Z = NOT A, written \\(Z=\\overline{A}\\) (we also type it A'). It cannot have more than one input.",
      "<b>Symbol:</b> a triangle with a small circle (<b>bubble</b>) at the output. The bubble means inversion, and it shows that the active output state is LOW (0).",
      "<b>Pulse input:</b> when the input is LOW the output is HIGH, when the input is HIGH the output is LOW, thereby producing an <b>inverted output pulse</b>.",
      "<b>Timing:</b> the rising edge of the input pulse and the falling edge of the output pulse occur at the same time (ideally). Similarly, the falling edge of the input and the rising edge of the output occur at the same time (ideally). In practice there is a very small delay.",
      "<b>Slide example:</b> the input waveform is 0 1 0 1 0. The output waveform is exactly opposite: 1 0 1 0 1. According to the placement of the bubble, the active output state is 0.",
      "<b>An application, the 1's complement circuit:</b> eight inverters side by side, one for each bit of an 8-bit number. The bits are applied to the inverter inputs and the 1's complement appears on the outputs. In the figure 11010001 gives 00101110."
     ],
     "table": [
      [
       "A",
       "Z = A'"
      ],
      [
       "0",
       "1"
      ],
      [
       "1",
       "0"
      ]
     ]
    },
    {
     "h": "The AND gate and the seat belt alarm",
     "pts": [
      "An AND gate can have <b>two or more inputs</b> (n &gt;= 2) and one output. It performs <b>logical multiplication</b> (logical product): 0.0 = 0, 0.1 = 0, 1.0 = 0, 1.1 = 1.",
      "<b>Rule:</b> it produces a <b>HIGH output only when all of the inputs are HIGH</b>. When any of the inputs is LOW, the output is LOW.",
      "<b>Equation:</b> Z = A AND B AND C ... N = A.B.C ... N = ABC ... N. The dot may be left out.",
      "<b>Basic purpose:</b> to determine when certain conditions are <b>simultaneously true</b>, as indicated by HIGH levels on all of its inputs, and to produce a HIGH on its output to indicate that all these conditions are true.",
      "<b>Symbol:</b> a flat back and a round (D-shaped) front, with no bubble.",
      "<b>Timing diagram of the slide</b> (five intervals): t1: A = 1, B = 1, X = 1. t2: A = 0, B = 1, X = 0. t3: A = 1, B = 1, X = 1. t4: A = 1, B = 0, X = 0. t5: A = 0, B = 0, X = 0.",
      "<b>3-input example:</b> A has five short pulses, B has three wide pulses and C is HIGH for the first part only, then LOW. A and B are HIGH together three times, but C is already LOW at the third, so X has only <b>two pulses</b>. X is HIGH only when all three input waveforms are HIGH.",
      "<b>A seat belt alarm system uses an AND gate</b> (asked in two finals). It detects when the ignition switch is on <b>and</b> the seat belt is unbuckled.",
      "<b>Input A:</b> HIGH if the ignition switch is on (LOW = off).<br><b>Input B:</b> HIGH if the seat belt is unbuckled (LOW = buckled).<br><b>Input C:</b> when the ignition is turned on, a <b>timer</b> is started that produces a HIGH on C for <b>30 s</b>.",
      "If <b>all three conditions exist</b> (ignition on and seat belt unbuckled and timer running), the output is HIGH and an audible alarm is energized to remind the driver. The alarm stops when the belt is buckled or after 30 s.",
      "<b>Book: the AND gate as an enable/inhibit device.</b> One input is an enable pulse. While it is HIGH the signal passes through the gate, while it is LOW the signal is prevented from passing (inhibited).",
      "<b>Frequency counter example:</b> the enable pulse has a width of precisely 1 ms. The number of pulses that pass in 1 ms gives the frequency. 6 pulses in 1 ms: f = 6 / 1 ms = <b>6 kHz</b>. 1000 pulses in 1 ms: <b>1 MHz</b>. Between enable pulses the counter is reset so that it starts at zero each time."
     ],
     "table": [
      [
       "A",
       "B",
       "Z = A.B"
      ],
      [
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "1",
       "0"
      ],
      [
       "1",
       "0",
       "0"
      ],
      [
       "1",
       "1",
       "1"
      ]
     ],
     "fig": [
      "lo-belt"
     ],
     "figAt": {
      "lo-belt": 9
     },
     "figH": {
      "lo-belt": "The seat belt alarm: three conditions, one AND gate"
     }
    },
    {
     "h": "The OR gate and the intrusion alarm",
     "pts": [
      "An OR gate has <b>two or more inputs</b> and one output and performs <b>logical addition</b>: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, <b>1 + 1 = 1</b>. The plus sign is read as \"OR\". There is no carry in Boolean addition, so 1 + 1 is 1, not 10.",
      "<b>Rule:</b> it produces a <b>HIGH when any of the inputs is HIGH</b>. The output is <b>LOW only when all of the inputs are LOW</b>.",
      "<b>Equation:</b> Z = A OR B OR C ... N = A + B + C ... N.",
      "<b>Symbol:</b> a curved back and a pointed front, with no bubble.",
      "<b>Timing diagram of the slide</b> (four intervals): A = 1 0 0 1, B = 1 1 0 0, X = 1 1 0 1. X is LOW only in t3, where both inputs are LOW.",
      "<b>3-input example:</b> A and B have short pulses that come one after the other, C has one long pulse in the middle. X has a pulse for every pulse of A or B, and stays HIGH during the whole pulse of C: the output is HIGH when one or more of the inputs are HIGH.",
      "<b>An intrusion detection and alarm system uses an OR gate</b> (asked in five of the finals). One room has <b>two windows and a door</b>. The sensors are magnetic switches: HIGH when open, LOW when closed.",
      "As long as the windows and the door are secured, all three inputs are LOW. When one of them is opened, a HIGH is produced on that input and the output goes HIGH. It then <b>activates and latches</b> an alarm circuit to warn of the intrusion.",
      "<b>How to choose:</b> all conditions needed = AND (seat belt). Any one condition is enough = OR (intrusion)."
     ],
     "table": [
      [
       "A",
       "B",
       "Z = A + B"
      ],
      [
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "1",
       "1"
      ],
      [
       "1",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "1"
      ]
     ],
     "fig": [
      "lo-alarm"
     ],
     "figAt": {
      "lo-alarm": 7
     },
     "figH": {
      "lo-alarm": "Break into the room: two windows, a door and an OR gate"
     }
    },
    {
     "h": "The NAND gate and its negative-OR operation",
     "pts": [
      "A <b>NOT-AND</b> operation is known as the NAND operation: an AND gate followed by a NOT gate. It has n inputs (n &gt;= 2) and one output: \\(Z=\\overline{A\\cdot B}\\), typed (AB)'.",
      "<b>Rule:</b> the output is <b>LOW only when all the inputs are HIGH</b>. When any of the inputs is LOW, the output is HIGH.",
      "<b>Symbol:</b> the AND symbol with a bubble on the output. The bubble tells that LOW (0) is the active output level.",
      "<b>Slide example (3-input NAND waveform):</b> find the intervals where A, B and C are HIGH together. There are two of them, so X goes LOW twice and is HIGH the rest of the time.",
      "<b>Negative-OR equivalent operation:</b> when a NAND gate is used to <b>detect one or more LOWs</b> on its inputs rather than all HIGHs, it is performing the negative-OR operation. For 2 inputs, X is HIGH when either A or B is LOW, or when both are LOW.",
      "<b>Negative-OR symbol:</b> an OR symbol with a bubble on each input. \"Negative\" means the inputs are active when LOW. It is the same physical gate, because \\(\\overline{AB}=\\overline{A}+\\overline{B}\\).",
      "<b>Book example, two chemical tanks:</b> each level sensor gives HIGH when its tank is more than one-quarter full and LOW otherwise. A NAND gate gives LOW when both are HIGH, and a <b>green LED</b> connected to turn on with a LOW shows that both tanks are above one quarter. Used as negative-OR, the output HIGH turns on a <b>red LED</b> when at least one tank falls to one quarter.",
      "<b>‡ Watch out:</b> the slide writes Z = A NAND B NAND C. A 3-input NAND means (ABC)', not two NAND gates in a row: with A = 0, B = 1, C = 1 the 3-input gate gives 1, but (A NAND B) NAND C gives 0."
     ],
     "table": [
      [
       "A",
       "B",
       "Z = (A.B)'"
      ],
      [
       "0",
       "0",
       "1"
      ],
      [
       "0",
       "1",
       "1"
      ],
      [
       "1",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "0"
      ]
     ]
    },
    {
     "h": "The NOR gate and its negative-AND operation",
     "pts": [
      "A <b>NOT-OR</b> operation is known as the NOR operation: an OR gate followed by an inverter. It has n inputs (n &gt;= 2) and one output: \\(Z=\\overline{A+B}\\), typed (A + B)'.",
      "<b>Rule:</b> the output is <b>HIGH only when all of its inputs are LOW</b>. It is LOW when any input is HIGH.",
      "<b>Symbol:</b> the OR symbol with a bubble on the output. The active output level is LOW.",
      "<b>Slide example (3-input NOR waveform):</b> A goes HIGH first, then B, then C, overlapping each other, and C is the last to go LOW. X is LOW from the moment A rises until C falls, because in that whole time at least one input is HIGH.",
      "<b>Negative-AND equivalent operation:</b> when a NOR gate is used to <b>detect all LOWs</b> on its inputs rather than one or more HIGHs, it is performing the negative-AND operation. For 2 inputs, X is HIGH only when both A and B are LOW.",
      "<b>Negative-AND symbol:</b> an AND symbol with a bubble on each input, because \\(\\overline{A+B}=\\overline{A}\\,\\overline{B}\\).",
      "<b>Book example, aircraft landing gear:</b> each of the three sensors gives LOW when its gear is extended and HIGH when it is retracted. A NOR used as negative-AND gives HIGH when all three are LOW: the <b>green LED</b> turns on (all gear extended). A second NOR gives LOW if one or more gears stay retracted: the <b>red LED</b> turns on."
     ],
     "table": [
      [
       "A",
       "B",
       "Z = (A + B)'"
      ],
      [
       "0",
       "0",
       "1"
      ],
      [
       "0",
       "1",
       "0"
      ],
      [
       "1",
       "0",
       "0"
      ],
      [
       "1",
       "1",
       "0"
      ]
     ]
    },
    {
     "h": "The XOR and XNOR gates, and failure detection",
     "pts": [
      "XOR or <b>exclusive-OR</b> is a special type of gate, abbreviated EX-OR or sometimes X-OR. It can be used in the <b>half adder, full adder and subtractor</b>.",
      "<b>Equation:</b> \\(Z=A\\oplus B=\\overline{A}B+A\\overline{B}\\)",
      "<b>Rule:</b> the output is <b>HIGH only when the two inputs are at opposite levels</b>. It is LOW when both are HIGH or both are LOW. So \"the output is 0 if the inputs are opposite\" is <b>false</b>.",
      "<b>Symbol:</b> the OR symbol with an extra curved line at the back.",
      "<b>Slide example, two identical circuits operating in parallel:</b> as long as both operate properly their outputs are always the same. If one of the circuits fails, the outputs will be at opposite levels at some time. Devise a way to detect the failure.<br><b>Solution:</b> connect the two outputs to the inputs of an <b>XOR gate</b>. Differing outputs give a <b>HIGH, which indicates a failure</b> in one of the circuits.",
      "If both circuits fail at the same time and give equal wrong outputs, the XOR sees equal inputs and does not detect it.",
      "<b>Modulo-2 adder:</b> the XOR output is the binary sum of two bits: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, and for 1 + 1 the sum is 0 but the carry of 1 is lost.",
      "<b>‡ Number of inputs:</b> the slides say the XOR has n inputs (n &gt;= 2); the book says the XOR gate has only two inputs. For more than two bits XOR gates are connected in a chain, and the result is 1 when the number of 1s is odd.",
      "The <b>exclusive-NOR</b> gate is abbreviated EX-NOR or sometimes X-NOR. Its output is the opposite of the XOR output.",
      "<b>Equation:</b> \\(Z=A\\odot B=\\overline{A}\\,\\overline{B}+AB\\)",
      "<b>Rule:</b> the output is <b>HIGH only when both inputs are the same</b> (both HIGH or both LOW), and LOW when they are at opposite levels.",
      "<b>Symbol:</b> the XOR symbol with a bubble on the output.",
      "<b>Slide example, XOR and XNOR waveforms</b> (six intervals): A = 1 1 0 0 1 0 and B = 0 1 1 0 0 1. Compare the two inputs in each interval:<br>XOR = 1 0 1 0 1 1 (HIGH when they are opposite)<br>XNOR = 0 1 0 1 0 0 (HIGH when they are the same)",
      "The slides say the XNOR can also be used in the half adder, full adder and subtractor. In L6 it is the 1-bit <b>equality comparator</b>."
     ],
     "table": [
      [
       "A",
       "B",
       "XOR",
       "XNOR"
      ],
      [
       "0",
       "0",
       "0",
       "1"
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
     "h": "All the gates side by side, and pulses at a gate",
     "pts": [
      "Learn each gate by its <b>special row</b>. AND: 1 only for all 1s. NAND: 0 only for all 1s. OR: 0 only for all 0s. NOR: 1 only for all 0s. XOR: 1 for different. XNOR: 1 for same.",
      "<b>Waveform method:</b> (1) draw a vertical line at every edge of every input. (2) In each interval read the input levels. (3) Use the truth table row to write the output. (4) Join the levels.",
      "<b>Book exercise:</b> one pulse goes HIGH at t = 0 and back LOW at t = 1 ms. The other goes HIGH at t = 0.8 ms and back LOW at t = 3 ms. Both are HIGH only from 0.8 to 1 ms, and at least one is HIGH from 0 to 3 ms.",
      "<b>Answers:</b> NAND goes LOW at 0.8 ms and back HIGH at 1 ms. NOR goes LOW at 0 and back HIGH at 3 ms. XOR is HIGH from 0 to 0.8 ms and again from 1 ms to 3 ms.",
      "<b>Propagation delay time:</b> the time interval between an input transition and the corresponding output transition. tPHL is measured when the output goes from HIGH to LOW, tPLH when it goes from LOW to HIGH. A positive-going pulse at an inverter makes the output fall first, so the delay between the two leading edges is <b>tPHL</b>."
     ],
     "table": [
      [
       "A",
       "B",
       "AND",
       "OR",
       "NAND",
       "NOR",
       "XOR",
       "XNOR"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "1",
       "1",
       "0",
       "1"
      ],
      [
       "0",
       "1",
       "0",
       "1",
       "1",
       "0",
       "1",
       "0"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "1",
       "0",
       "1",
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
     ],
     "fig": [
      "lo-gates",
      "lo-wave"
     ],
     "figAt": {
      "lo-gates": 0,
      "lo-wave": 1
     },
     "figH": {
      "lo-gates": "The gate bench: flip the inputs of all seven gates",
      "lo-wave": "Draw the output waveform, one interval at a time"
     }
    },
    {
     "h": "Reducing a logic circuit to a single gate: NAND as NOT, AND, OR",
     "pts": [
      "The NAND gate is a <b>universal gate</b>: NAND gates can be used in combination to perform the AND, OR and inverter operations. The NOR gate is universal too.",
      "<b>Circuit 1 behaves the same as a NOT gate:</b> one NAND gate with A joined to both inputs. Output = (A.A)' = A'.",
      "<b>Circuit 2 behaves the same as an AND gate:</b> A and B go into a NAND gate, and its output goes to both inputs of a second NAND gate (circuit 1). Output = ((AB)')' = AB.",
      "<b>Circuit 3 behaves the same as an OR gate:</b> A goes to both inputs of one NAND, B goes to both inputs of another NAND, and the two outputs go into a third NAND. Output = (A'.B')' = A + B.",
      "<b>How to prove it in the exam</b> (10 marks in Summer 2022/23): make a truth table with one column for each gate, then say \"the last column is the truth table of the ... gate\". The table here proves circuit 3."
     ],
     "table": [
      [
       "A",
       "B",
       "(A.A)' = A'",
       "(B.B)' = B'",
       "X = (A'.B')'"
      ],
      [
       "0",
       "0",
       "1",
       "1",
       "0"
      ],
      [
       "0",
       "1",
       "1",
       "0",
       "1"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "1"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "1"
      ]
     ],
     "fig": [
      "lo-nand"
     ],
     "figAt": {
      "lo-nand": 3
     },
     "figH": {
      "lo-nand": "NAND builds NOT, AND and OR"
     }
    },
    {
     "h": "From a circuit to its equation and truth table",
     "pts": [
      "<b>Slide example.</b> A and B enter an OR gate. B and C enter a NAND gate. The two outputs enter an XOR gate. The XOR output and C enter an OR gate that gives X. Produce the Boolean equation and the truth table.",
      "<b>Step 1. Name all intermediate logic gates:</b> P is the output of the first OR, Q of the NAND, R of the XOR.",
      "<b>Step 2. Write down the logic statements for all intermediate gates in addition to the output:</b><br>P = A OR B<br>Q = B NAND C<br>R = P XOR Q<br>X = R OR C",
      "<b>Step 3. Draw the truth table.</b> There are 3 inputs, so \\(2^3=8\\) possibilities. Use one working column for each of P, Q and R, then the output X.",
      "<b>Step 4. Write the Boolean equation</b> by expanding from the output back: X = R OR C = (P XOR Q) OR C, so<br><b>X = ((A OR B) XOR (B NAND C)) OR C</b>",
      "<b>Check:</b> when C = 1 the last OR gives X = 1 at once. X is 0 only in the rows ABC = 010, 100 and 110. This table is the same as X = C + A'B'."
     ],
     "table": [
      [
       "A",
       "B",
       "C",
       "P = A OR B",
       "Q = B NAND C",
       "R = P XOR Q",
       "X = R OR C"
      ],
      [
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
       "0",
       "1",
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
       "0",
       "0"
      ],
      [
       "0",
       "1",
       "1",
       "1",
       "0",
       "1",
       "1"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "1",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "1",
       "1",
       "1",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "0",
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
       "1",
       "1"
      ]
     ],
     "fig": [
      "lo-trace"
     ],
     "figAt": {
      "lo-trace": 4
     },
     "figH": {
      "lo-trace": "From the circuit to the truth table, gate by gate"
     }
    },
    {
     "h": "From a logic statement to the circuit",
     "pts": [
      "<b>Slide example.</b> Draw the logic circuit and the truth table for:<br>X = 1 if ((A is 1 OR B is 1) AND (A is 1 AND B is 1)) OR (C is NOT 1)",
      "<b>Step 1. Rewrite the Boolean equation:</b> \"A is 1\" becomes A, \"C is NOT 1\" becomes NOT C.<br>X = ((A OR B) AND (A AND B)) OR (NOT C)",
      "<b>Step 2. Write the equations of all intermediate gates:</b><br>P = A OR B<br>Q = A AND B<br>R = P AND Q<br>S = NOT C<br>X = R OR S",
      "<b>Step 3. Draw the circuit</b> (left to the lecture, no figure on the slide): A and B go to an OR gate (P) and to an AND gate (Q). P and Q enter a second AND gate (R). C enters an inverter (S). R and S enter the last OR gate, which gives X. Five gates in all.",
      "<b>Read the table:</b> R is 1 only when A = B = 1, so (A + B)AB is just AB, and X has the same table as AB + C'. X = 0 only for ABC = 001, 011 and 101."
     ],
     "table": [
      [
       "A",
       "B",
       "C",
       "P",
       "Q",
       "R",
       "S",
       "X"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "1",
       "1"
      ],
      [
       "0",
       "0",
       "1",
       "0",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "1",
       "0",
       "1",
       "0",
       "0",
       "1",
       "1"
      ],
      [
       "0",
       "1",
       "1",
       "1",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "0",
       "0",
       "1",
       "1"
      ],
      [
       "1",
       "0",
       "1",
       "1",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "1",
       "1",
       "0",
       "1",
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "1",
       "1",
       "1",
       "1",
       "1",
       "1",
       "0",
       "1"
      ]
     ]
    },
    {
     "h": "Word problem: the wind turbine safety system",
     "pts": [
      "<b>The problem:</b> a wind turbine has a safety system with three inputs to a logic circuit. When X = 1 the turbine is shut down. The inputs are:<br><b>S</b>, turbine speed: 0 for &lt;= 1000 rpm, 1 for &gt; 1000 rpm<br><b>T</b>, bearing temperature: 0 for &lt;= 80 °C, 1 for &gt; 80 °C<br><b>W</b>, wind velocity: 0 for &lt;= 120 kph, 1 for &gt; 120 kph",
      "<b>X = 1 if any of these occurs:</b><br>(1) speed &lt;= 1000 rpm and temperature &gt; 80 °C<br>(2) speed &gt; 1000 rpm and wind velocity &gt; 120 kph<br>(3) temperature &lt;= 80 °C and wind velocity &gt; 120 kph",
      "<b>Turn each sentence into a term</b> (\"and\" = AND, value 0 = complement):<br>(1) S'T<br>(2) SW<br>(3) T'W",
      "<b>Join them with OR</b> because any one is enough:<br><b>X = S'T + SW + T'W</b>",
      "<b>Circuit:</b> two inverters (S' and T'), three 2-input AND gates (S'T, SW, T'W) and one 3-input OR gate that gives X.",
      "<b>Result:</b> X = 1 for STW = 001, 010, 011, 101 and 111, and X = 0 for 000, 100 and 110. The slide gives the problem only; this solution was checked on all 8 rows. The same table is also X = W + S'T (simplification comes in L4 and L5)."
     ],
     "table": [
      [
       "S",
       "T",
       "W",
       "S'T",
       "SW",
       "T'W",
       "X"
      ],
      [
       "0",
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
       "0",
       "0",
       "1",
       "1"
      ],
      [
       "0",
       "1",
       "0",
       "1",
       "0",
       "0",
       "1"
      ],
      [
       "0",
       "1",
       "1",
       "1",
       "0",
       "0",
       "1"
      ],
      [
       "1",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "1",
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "1",
       "1",
       "1",
       "0",
       "1",
       "0",
       "1"
      ]
     ],
     "fig": [
      "lo-turbine"
     ],
     "figAt": {
      "lo-turbine": 4
     },
     "figH": {
      "lo-turbine": "The wind turbine: move the readings and watch X"
     }
    },
    {
     "h": "Lab: the 74LS gate chips",
     "pts": [
      "The lab booklet holds the data sheets of these chips. Each is a 14-pin package. On all of them <b>pin 7 is GND and pin 14 is VCC</b>.",
      "<b>Quadruple</b> means four gates in one chip, <b>hex</b> means six. In the pin names 1A and 1B are the inputs of gate 1 and 1Y is its output.",
      "<b>The 74LS02 is different:</b> its output comes first. Pin 1 is the output 1Y and pins 2 and 3 are the inputs. On the 00, 08, 32 and 86 pins 1 and 2 are inputs and pin 3 is the output.",
      "<b>74LS04 (hex inverter):</b> input and output pairs are 1 and 2, 3 and 4, 5 and 6, 9 and 8, 11 and 10, 13 and 12.",
      "<b>Ratings:</b> supply voltage VCC from <b>4.75 V to 5.25 V, typically 5 V</b>. Absolute maximum supply and input voltage 7 V. Operating temperature -20 to 75 °C. Maximum output current 8 mA when LOW and -400 µA when HIGH.",
      "The 74LS05 is also a hex inverter, but with <b>open collector outputs</b> (explained in L9)."
     ],
     "table": [
      [
       "Chip",
       "Contains",
       "Gate 1 inputs",
       "Gate 1 output"
      ],
      [
       "74LS00",
       "Quadruple 2-input NAND",
       "1, 2",
       "3"
      ],
      [
       "74LS02",
       "Quadruple 2-input NOR",
       "2, 3",
       "1"
      ],
      [
       "74LS04",
       "Hex inverters",
       "1",
       "2"
      ],
      [
       "74LS08",
       "Quadruple 2-input AND",
       "1, 2",
       "3"
      ],
      [
       "74LS32",
       "Quadruple 2-input OR",
       "1, 2",
       "3"
      ],
      [
       "74LS86",
       "Quadruple 2-input exclusive-OR",
       "1, 2",
       "3"
      ]
     ]
    },
    {
     "h": "Programmable logic and the first VHDL gates (book)",
     "pts": [
      "A <b>PLD (programmable logic device)</b> does not initially have a fixed logic function, but can be programmed to implement just about any logic design. Types: SPLD and CPLD. The other major category is the FPGA.",
      "<b>The AND array:</b> most PLDs use AND gates and a matrix of interconnections with a <b>programmable link at each cross point</b>. The columns are the variables and their complements (A, A', B, B'). For each gate input only one link is left intact. Example: links A and B' intact give X1 = AB'.",
      "<b>Fuse technology</b> (the original one): a metal link connects a row and a column. Before programming every intersection is connected; programming passes a current that <b>blows</b> the selected fuses. One-time programmable (<b>OTP</b>).",
      "<b>Antifuse technology</b> is the opposite: it starts as an open circuit and programming <b>makes</b> the connection. It is two conductors separated by an insulator, and a sufficient voltage breaks down the insulation. Also OTP.",
      "<b>EPROM technology:</b> the link is a <b>floating-gate MOS transistor</b>. It is programmed with a <b>device programmer</b>. Most are OTP, but packages with a window can be erased with UV light and reprogrammed.",
      "<b>From the key terms:</b> <b>EEPROM</b> is nonvolatile and electrically erasable, turned on or off repeatedly. <b>Flash</b> is nonvolatile, reprogrammable, based on a single transistor cell. <b>SRAM</b> is <b>volatile</b> and reprogrammable.",
      "<b>VHDL</b> is a standard hardware description language (the other is Verilog). A program has two parts: the <b>entity</b> defines the element and its inputs/outputs (ports), the <b>architecture</b> describes the logic operation. The code shows the book's AND gate; for the others change the line: not A, A or B, A nand B nand C, A xnor B. (Real VHDL does not accept nand in a chain; write not (A and B and C). ‡)"
     ],
     "code": "entity ANDgate is\n  port (A, B: in bit; X: out bit);\nend entity ANDgate;\n\narchitecture ANDfunction of ANDgate is\nbegin\n  X <= A and B;\nend architecture ANDfunction;",
     "fig": [
      "lo-fuse"
     ],
     "figAt": {
      "lo-fuse": 2
     },
     "figH": {
      "lo-fuse": "Program an AND array: which fuses stay?"
     }
    }
   ],
   "cards": [
    [
     "Logic gate",
     "An electronic circuit having one or more than one input and only one output. Gates are the basic building blocks of any digital system."
    ],
    [
     "The three basic logical operations",
     "AND, OR and NOT."
    ],
    [
     "Number of rows in a truth table with n inputs",
     "N = 2^n. Two inputs: 4, three: 8, four: 16."
    ],
    [
     "NOT gate (inverter): rule and symbol",
     "Z = A'. It changes one logic level to the opposite level (inversion or complementation). Symbol: triangle with a bubble at the output."
    ],
    [
     "AND gate rule",
     "HIGH output only when all of the inputs are HIGH. Any LOW input makes the output LOW. Logical multiplication, Z = AB."
    ],
    [
     "OR gate rule",
     "HIGH output when any of the inputs is HIGH. LOW only when all of the inputs are LOW. Logical addition, Z = A + B."
    ],
    [
     "NAND gate rule",
     "NOT-AND, Z = (AB)'. LOW output only when all inputs are HIGH. HIGH when any input is LOW."
    ],
    [
     "NOR gate rule",
     "NOT-OR, Z = (A + B)'. HIGH output only when all inputs are LOW. LOW when any input is HIGH."
    ],
    [
     "XOR gate rule and equation",
     "Z = A'B + AB'. HIGH only when the two inputs are at opposite levels."
    ],
    [
     "XNOR gate rule and equation",
     "Z = A'B' + AB. HIGH only when both inputs are the same."
    ],
    [
     "Seat belt alarm system: which gate, which inputs?",
     "AND gate. A = ignition on, B = seat belt unbuckled, C = timer, HIGH for 30 s. All three must be HIGH."
    ],
    [
     "Intrusion detection and alarm system: which gate, which inputs?",
     "OR gate. Three magnetic switches: two windows and a door. HIGH = open, LOW = closed. Any one open starts the alarm."
    ],
    [
     "Two identical circuits in parallel: how to detect a failure in one?",
     "Connect their outputs to an XOR gate. Different outputs give a HIGH, which indicates the failure."
    ],
    [
     "Negative-OR operation",
     "A NAND gate used to detect one or more LOWs on its inputs. Symbol: OR with a bubble on each input."
    ],
    [
     "Negative-AND operation",
     "A NOR gate used to detect all LOWs on its inputs. Symbol: AND with a bubble on each input."
    ],
    [
     "Universal gate",
     "A gate that can perform AND, OR and inverter operations by combination alone: NAND, and also NOR."
    ],
    [
     "NOT, AND and OR from NAND gates: how many gates?",
     "NOT: 1 NAND with joined inputs. AND: 2 NANDs. OR: 3 NANDs, X = (A'B')' = A + B."
    ],
    [
     "Steps: circuit to equation",
     "1 name all intermediate gates (P, Q, R). 2 write the logic statement of each. 3 draw the truth table with a column for each. 4 expand from the output to the inputs."
    ],
    [
     "Fuse and antifuse",
     "Fuse: connected at first, programming blows it open. Antifuse: open at first, programming makes the connection; two conductors separated by an insulator. Both are one-time programmable (OTP)."
    ],
    [
     "74LS chips of the lab",
     "00 NAND, 02 NOR, 04 inverter, 08 AND, 32 OR, 86 XOR. Pin 7 = GND, pin 14 = VCC = 5 V."
    ]
   ],
   "qa": [
    [
     "Show that the three NAND circuits of the lecture behave the same as NOT, AND and OR gates.",
     "NOT: A is joined to both inputs of one NAND, so the output is (A.A)' = A'; for A = 0 it is 1 and for A = 1 it is 0. AND: the first NAND gives (AB)' and the second NAND, with joined inputs, inverts it: ((AB)')' = AB; the outputs for AB = 00, 01, 10, 11 are 0, 0, 0, 1. OR: two NANDs with joined inputs give A' and B', and the third gives (A'.B')' = A + B; the outputs for 00, 01, 10, 11 are 0, 1, 1, 1. Each last column equals the truth table of the required gate.",
     "Lecture example"
    ],
    [
     "A and B enter an OR gate; B and C enter a NAND gate; both outputs enter an XOR gate; its output and C enter an OR gate. Produce the Boolean equation and the truth table.",
     "Name the gates: P = A OR B, Q = B NAND C, R = P XOR Q, X = R OR C. Boolean equation: X = ((A OR B) XOR (B NAND C)) OR C. Truth table for ABC = 000 to 111: P = 0, 0, 1, 1, 1, 1, 1, 1. Q = 1, 1, 1, 0, 1, 1, 1, 0. R = 1, 1, 0, 1, 0, 0, 0, 1. X = 1, 1, 0, 1, 0, 1, 0, 1.",
     "Lecture example"
    ],
    [
     "Wind turbine: X = 1 (shut down) if speed <= 1000 rpm and temperature > 80 °C, or speed > 1000 rpm and wind > 120 kph, or temperature <= 80 °C and wind > 120 kph. Design the logic circuit and complete the truth table.",
     "S = 1 for speed > 1000 rpm, T = 1 for temperature > 80 °C, W = 1 for wind > 120 kph. The three conditions are S'T, SW and T'W, so X = S'T + SW + T'W. Circuit: two inverters for S' and T', three 2-input AND gates, one 3-input OR gate. Truth table for STW = 000 to 111: X = 0, 1, 1, 1, 0, 1, 0, 1.",
     "Lecture example"
    ],
    [
     "Four inverters are connected in a chain A, B, C, D, E, and a fifth inverter takes point C and gives F. If a LOW is applied to point A, determine the output at points E and F.",
     "A = 0, so B = 1, C = 0, D = 1 and E = 0. The fifth inverter takes C = 0, so F = 1. E is LOW and F is HIGH. An even number of inverters gives back the input, an odd number gives its complement (from A to F there are three).",
     "Book, Chapter 2, Problem 2"
    ],
    [
     "Show the truth table for a system of a 3-input OR gate followed by an inverter.",
     "This system is a 3-input NOR gate, X = (A + B + C)'. For ABC = 000 the OR gives 0 and the inverter gives X = 1. For the other seven rows (001 to 111) the OR gives 1, so X = 0.",
     "Book, Chapter 2, Problem 11"
    ],
    [
     "In a programmed AND array the first gate is linked to A' and B, the second to A' and B', and the third to A and B'. Determine the Boolean output expressions.",
     "Each AND gate multiplies the variables whose links are intact: X1 = A'B, X2 = A'B', X3 = AB'.",
     "Book, Chapter 2, Problem 12"
    ],
    [
     "A programmable AND array has columns 1 to 6 = A, A', B, B', C, C' and rows 1 to 9 (three rows for each AND gate). Which fusible links must be blown for X1 = A'BC, X2 = ABC' and X3 = A'BC'?",
     "Keep one link in each row and blow the other five. X1: row 1 keeps column 2 (A'), so blow 1, 3, 4, 5, 6; row 2 keeps column 3 (B), so blow 1, 2, 4, 5, 6; row 3 keeps column 5 (C), so blow 1, 2, 3, 4, 6. X2: row 4 keeps column 1 (A), row 5 keeps 3 (B), row 6 keeps 6 (C'). X3: row 7 keeps column 2 (A'), row 8 keeps 3 (B), row 9 keeps 6 (C'). In each of these rows all the other columns are blown.",
     "Book, Chapter 2, Problem 13"
    ],
    [
     "Describe a 4-input AND gate and a 5-input NOR gate using VHDL.",
     "4-input AND: entity AND4 is port (A, B, C, D: in bit; X: out bit); end entity AND4; architecture F of AND4 is begin X <= A and B and C and D; end architecture F; and 5-input NOR: entity NOR5 is port (A, B, C, D, E: in bit; X: out bit); end entity NOR5; architecture F of NOR5 is begin X <= not (A or B or C or D or E); end architecture F;",
     "Book, Chapter 2, Problems 14 and 15"
    ],
    [
     "Why does the seat belt alarm use an AND gate while the intrusion alarm uses an OR gate?",
     "The seat belt alarm must sound only when three conditions exist together: ignition on, seat belt unbuckled and the 30 s timer running. An AND gate is HIGH only when all inputs are HIGH. In the intrusion system one open window or door is enough to warn, and an OR gate is HIGH when any input is HIGH."
    ],
    [
     "A system contains two identical circuits operating in parallel. Devise a way to detect that one has failed, and say when your method does not work.",
     "Connect the two outputs to the inputs of an XOR gate. While both circuits operate properly the outputs are the same and the XOR gives LOW. A failure in either one makes the outputs differ, so the XOR gives HIGH and indicates the failure. It does not detect a simultaneous failure of both circuits that gives equal outputs."
    ]
   ],
   "quiz": [
    {
     "q": "A NOT gate cannot have more than one input.",
     "o": [
      [
       "True",
       "Correct. The inverter has one input A and one output, Z = A'. The gates with n inputs start from AND and OR."
      ],
      [
       "False",
       "Two or more inputs belong to AND, OR, NAND and NOR. Inversion works on one level only."
      ]
     ],
     "a": 0,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "If any input to an OR gate is zero, the output is zero.",
     "o": [
      [
       "True",
       "This is the rule of the AND gate. In an OR gate a 0 on one input is ignored if another input is 1: 0 + 1 = 1."
      ],
      [
       "False",
       "Correct. The OR output is zero only when all of the inputs are zero."
      ]
     ],
     "a": 1,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "If all inputs to an AND gate are 1, the output is 0.",
     "o": [
      [
       "True",
       "This describes a NAND gate. The AND gate gives 1.1 = 1."
      ],
      [
       "False",
       "Correct. All inputs HIGH is the one case in which an AND gate gives a HIGH."
      ]
     ],
     "a": 1,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "A NOR gate can be considered as an OR gate followed by an inverter.",
     "o": [
      [
       "True",
       "Correct. NOR is a contraction of NOT-OR: Z = (A + B)'."
      ],
      [
       "False",
       "Test the row 0, 0: OR gives 0, the inverter gives 1, and this is the NOR output. All four rows agree."
      ]
     ],
     "a": 0,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "When the input to an inverter is LOW (0), the output is",
     "o": [
      [
       "HIGH or 0",
       "HIGH is right but it is the level 1, not 0, in positive logic."
      ],
      [
       "LOW or 0",
       "This repeats the input. An inverter never gives the same level as its input."
      ],
      [
       "HIGH or 1",
       "Correct. The inverter changes a LOW to a HIGH, and HIGH is 1."
      ],
      [
       "LOW or 1",
       "LOW is 0, so the two words contradict each other, and the output here is not LOW."
      ]
     ],
     "a": 2,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "An inverter performs an operation known as:",
     "o": [
      [
       "Complementation only",
       "It is one of its names, but the operation is called inversion as well."
      ],
      [
       "Assertion",
       "Asserted describes the active level of a signal. It is not the name of the NOT operation."
      ],
      [
       "Inversion only",
       "It is one of its names, but the operation is called complementation as well."
      ],
      [
       "Both complementation and inversion",
       "Correct. The NOT circuit performs the operation called inversion or complementation."
      ]
     ],
     "a": 3,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "The output of an OR gate with inputs A, B and C is 0 (LOW) when:",
     "o": [
      [
       "A = 0, B = 0, C = 0 only",
       "Correct. The OR output is LOW only when all of the inputs are LOW."
      ],
      [
       "A = 0, B = 1, C = 1 only",
       "Two inputs are HIGH here, so the output is 1. One HIGH is already enough."
      ],
      [
       "Both A = 0, B = 0, C = 0 and A = 0, B = 1, C = 1",
       "This is the answer of the same question for an AND gate. For OR the case 0, 1, 1 gives 1."
      ]
     ],
     "a": 0,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "A pulse is applied to each input of a 2-input NAND gate. One pulse goes HIGH at t = 0 and goes back LOW at t = 1 ms. The other pulse goes HIGH at t = 0.8 ms and goes back LOW at t = 3 ms. The output pulse can be described as follows:",
     "o": [
      [
       "It goes LOW at t = 0 and back HIGH at t = 3 ms.",
       "This is the NOR output, LOW while at least one input is HIGH."
      ],
      [
       "It goes LOW at t = 0.8 ms and back HIGH at t = 3 ms.",
       "After 1 ms the first pulse is LOW again, so the NAND output is already back to HIGH."
      ],
      [
       "It goes LOW at t = 0.8 ms and back HIGH at t = 1 ms.",
       "Correct. Both inputs are HIGH only between 0.8 ms and 1 ms, and a NAND is LOW only then."
      ],
      [
       "It goes LOW at t = 0.8 ms and back LOW at t = 1 ms.",
       "The output cannot go back LOW when it is already LOW. At 1 ms it rises to HIGH."
      ]
     ],
     "a": 2,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "A pulse is applied to each input of a 2-input NOR gate. One pulse goes HIGH at t = 0 and goes back LOW at t = 1 ms. The other pulse goes HIGH at t = 0.8 ms and goes back LOW at t = 3 ms. The output pulse can be described as follows:",
     "o": [
      [
       "It goes LOW at t = 0 and back HIGH at t = 3 ms.",
       "Correct. From 0 to 3 ms at least one input is HIGH, so the NOR output is LOW all that time."
      ],
      [
       "It goes LOW at t = 0.8 ms and back HIGH at t = 3 ms.",
       "The first pulse is already HIGH from t = 0, and one HIGH is enough to make the NOR output LOW."
      ],
      [
       "It goes LOW at t = 0.8 ms and back HIGH at t = 1 ms.",
       "This is the NAND output, LOW only while both inputs are HIGH."
      ],
      [
       "It goes HIGH at t = 0.8 ms and back LOW at t = 1 ms.",
       "This is the AND output. It is HIGH only while the two pulses overlap."
      ]
     ],
     "a": 0,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "A pulse is applied to each input of an exclusive-OR gate. One pulse goes HIGH at t = 0 and goes back LOW at t = 1 ms. The other pulse goes HIGH at t = 0.8 ms and goes back LOW at t = 3 ms. The output can be described as follows:",
     "o": [
      [
       "It goes HIGH at t = 0 and back LOW at t = 3 ms only.",
       "This is the OR output. The XOR drops to LOW between 0.8 and 1 ms, where both inputs are HIGH."
      ],
      [
       "It goes HIGH at t = 0 and back LOW at t = 0.8 ms only.",
       "It is a true part, but the second pulse alone makes the output HIGH again from 1 to 3 ms."
      ],
      [
       "It goes HIGH at t = 1 ms and back LOW at t = 3 ms only.",
       "It is a true part, but from 0 to 0.8 ms only the first pulse is HIGH, so the output is HIGH there too."
      ],
      [
       "It is HIGH from 0 to 0.8 ms and again from 1 ms to 3 ms.",
       "Correct. The inputs are at opposite levels in these two intervals and equal elsewhere."
      ]
     ],
     "a": 3,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "A positive-going pulse is applied to an inverter. The time interval from the leading edge of the input to the leading edge of the output is 7 ns. This parameter is",
     "o": [
      [
       "Speed-power product",
       "It is propagation delay multiplied by power dissipation, a measure of the IC family, not a time."
      ],
      [
       "Propagation delay, tPHL",
       "Correct. The input rises, so the output of the inverter falls from HIGH to LOW: the delay is tPHL."
      ],
      [
       "Propagation delay, tPLH",
       "This is for an output that rises from LOW to HIGH, which happens at the trailing edge of this pulse."
      ],
      [
       "Pulse width",
       "It is measured between the two edges of the same pulse, not between input and output."
      ]
     ],
     "a": 1,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "Most PLDs utilize an array of",
     "o": [
      [
       "NOT gates",
       "Inverters only supply the complemented columns such as A'. They do not form the array."
      ],
      [
       "NOR gates",
       "NOR gates are universal, but the book's programmable array is not made of them."
      ],
      [
       "OR gates",
       "The book describes the array of most PLDs as gates that form product terms, which an OR gate does not do."
      ],
      [
       "AND gates",
       "Correct. Most types of PLDs use some form of AND array: AND gates and a matrix of programmable links."
      ]
     ],
     "a": 3,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "An antifuse is formed using",
     "o": [
      [
       "Two insulators separated by a conductor",
       "The parts are reversed. It needs two conductors to connect, with the insulator between them."
      ],
      [
       "Two conductors separated by an insulator",
       "Correct. A sufficient voltage breaks down the insulator and makes a low resistance link."
      ],
      [
       "An insulator packed beside a conductor",
       "With one conductor there is nothing to connect. The insulator must separate two conductors."
      ],
      [
       "Two conductors connected in a series",
       "They would be already connected, while an antifuse starts out as an open circuit."
      ]
     ],
     "a": 1,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "An EPROM can be programmed using",
     "o": [
      [
       "Transistors",
       "A floating-gate transistor is the link inside the chip that is being programmed, not the tool that programs it."
      ],
      [
       "Diodes",
       "Diodes have no part in EPROM programming in the book. The link is a floating-gate transistor."
      ],
      [
       "A device programmer",
       "Correct. The device is inserted into a special tool connected to a computer: the device programmer."
      ],
      [
       "A multiprogrammer",
       "This is not a tool in the book. The special tool has the name device programmer."
      ]
     ],
     "a": 2,
     "src": "Book, Chapter 2 exercises"
    },
    {
     "q": "For the lecture circuit X = ((A OR B) XOR (B NAND C)) OR C, what are P = A OR B, Q = B NAND C and X when A = 1, B = 1, C = 0?",
     "o": [
      [
       "P = 1, Q = 1, X = 0",
       "Correct. 1 OR 1 = 1, 1 NAND 0 = 1, R = 1 XOR 1 = 0, and X = 0 OR 0 = 0."
      ],
      [
       "P = 1, Q = 0, X = 1",
       "Q was taken as B AND C. The NAND of 1 and 0 is 1, because not all inputs are HIGH."
      ],
      [
       "P = 1, Q = 1, X = 1",
       "The XOR was worked out as an OR. XOR of two equal inputs is 0, so R = 0."
      ],
      [
       "P = 0, Q = 1, X = 1",
       "P was taken as A XOR B. The gate is an OR, and 1 OR 1 = 1."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "In the wind turbine system X = S'T + SW + T'W, where S = 1 means speed > 1000 rpm, T = 1 means temperature > 80 °C and W = 1 means wind > 120 kph. The readings are 1200 rpm, 95 °C and 100 kph. What happens?",
     "o": [
      [
       "X = 1, because the temperature is above 80 °C",
       "High temperature shuts the turbine down only when the speed is 1000 rpm or less (S'T). Here S = 1."
      ],
      [
       "X = 0, so the turbine keeps running",
       "Correct. STW = 110: S'T = 0, SW = 0 because W = 0, and T'W = 0."
      ],
      [
       "X = 1, because the speed is above 1000 rpm",
       "High speed counts only together with wind above 120 kph (SW). Here W = 0."
      ],
      [
       "X = 0, because all three inputs are 0",
       "The result is right but the reason is wrong: S = 1 and T = 1 here, only W is 0."
      ]
     ],
     "a": 1
    },
    {
     "q": "One interval of a timing diagram has A = 1 and B = 0. Which of these gates give a HIGH output in this interval?",
     "o": [
      [
       "AND, OR and XOR",
       "The AND gate needs both inputs HIGH, so it gives 0 here. NAND is missing from the list."
      ],
      [
       "NAND, NOR and XNOR",
       "NOR is 0 because A is HIGH, and XNOR is 0 because the inputs differ."
      ],
      [
       "OR, NAND and XOR",
       "Correct. OR sees a 1, NAND does not see all 1s, and XOR sees opposite levels."
      ],
      [
       "OR, NOR and XNOR",
       "OR is right, but NOR is its opposite and cannot be HIGH at the same time, and XNOR needs equal inputs."
      ]
     ],
     "a": 2
    },
    {
     "q": "On the 74LS02 chip (quadruple 2-input NOR) you connect the two inputs of gate 1 to pins 1 and 2 and read the output at pin 3, as on the 74LS00. What is wrong?",
     "o": [
      [
       "Pin 1 is the output of gate 1 and its inputs are pins 2 and 3",
       "Correct. The 74LS02 has 1Y on pin 1, 1A on pin 2 and 1B on pin 3."
      ],
      [
       "Nothing, all the quadruple chips have the same pins",
       "The 00, 08, 32 and 86 share the same pins, but the 02 is different."
      ],
      [
       "Pin 3 is GND, so no output can be read there",
       "GND is pin 7 on all these chips, and VCC is pin 14."
      ],
      [
       "The chip has six gates with one input each",
       "That is the 74LS04 hex inverter. The 02 has four 2-input NOR gates."
      ]
     ],
     "a": 0
    },
    {
     "q": "An intrusion detection and alarm system, is an application to use OR gate.",
     "o": [
      [
       "True",
       "Correct. The room has two windows and a door, each with a sensor on one input of an OR gate. Any one of them opened gives a HIGH and starts the alarm (L3, OR gate, An application)."
      ],
      [
       "False",
       "The system that needs all conditions together is the seat belt alarm, and that one uses the AND gate (L3, AND gate)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25, Exam 2023/24 First term, second level, Exam 2022/23 Summer course, Exam 2022/23 First term"
    },
    {
     "q": "Which gate gives a HIGH output only when all inputs are LOW?",
     "o": [
      [
       "AND",
       "AND gives HIGH only when all inputs are HIGH."
      ],
      [
       "OR",
       "OR gives LOW, not HIGH, when all inputs are LOW."
      ],
      [
       "NOR",
       "Correct. The NOR output is 1 only in the row where all inputs are 0; this is its negative-AND operation (L3, NOR gate)."
      ],
      [
       "NAND",
       "NAND is HIGH with all inputs LOW, but also when only one input is LOW, so \"only\" fails."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "A certain system contains two identical circuits operating in parallel, the XNOR gate is used to indicate the failure in one of the circuits.",
     "o": [
      [
       "True",
       "With an XNOR a failure gives a LOW, and the HIGH means that both circuits agree; the answer of the lecture is the XOR gate (L3)."
      ],
      [
       "False",
       "Correct. The lecture solves it with an XOR gate: when one circuit fails the two outputs are at opposite levels, and the XOR gives a HIGH that indicates the failure (L3, XOR gate example)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "An intrusion detection and alarm system are an application to use AND gate.",
     "o": [
      [
       "True",
       "The alarm that uses an AND gate is the seat belt alarm: ignition on, belt unbuckled and timer running, all together (L3)."
      ],
      [
       "False",
       "Correct. One open window or door is enough to start the alarm, so the system uses an OR gate (L3, OR gate, An application)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, first level"
    },
    {
     "q": "The output of an AND gate with inputs A, B and C is 0 (LOW) when:",
     "o": [
      [
       "A = 0, B = 0, C = 0",
       "It does give 0, but it is not the only such case in the list: A = 0, B = 1, C = 1 gives 0 too."
      ],
      [
       "A = 0, B = 1, C = 1",
       "It does give 0, but it is not the only such case in the list: A = B = C = 0 gives 0 too."
      ],
      [
       "Both A = 0, B = 0, C = 0 and A = 0, B = 1, C = 1",
       "Correct. The AND output is LOW when any input is LOW. Both listed cases have at least one 0, so both give 0 (L3, AND gate)."
      ],
      [
       "A = 1, B = 1, C = 1",
       "With all inputs HIGH the AND output is 1 (HIGH), the only case that gives 1."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 First term"
    },
    {
     "q": "An inverter:",
     "o": [
      [
       "Performs the NOT operation",
       "True, but incomplete: the two level changes are also what the inverter does."
      ],
      [
       "Changes a LOW to HIGH",
       "True, but it is only half of the operation; HIGH also becomes LOW."
      ],
      [
       "Changes a HIGH to LOW",
       "True, but it is only half of the operation; LOW also becomes HIGH."
      ],
      [
       "Does all of the above: performs the NOT operation, changes a LOW to HIGH and a HIGH to LOW",
       "Correct. The inverter performs inversion, the NOT operation: LOW becomes HIGH and HIGH becomes LOW (L3, NOT gate). All three statements are true."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 First term, second level"
    },
    {
     "q": "A Seat Belt Alarm System is an application to use OR gate.",
     "o": [
      [
       "True",
       "The OR gate application is the intrusion detection and alarm system, where one open door or window is enough (L3)."
      ],
      [
       "False",
       "Correct. The alarm must sound only when all three conditions exist (ignition on, seat belt unbuckled, timer running), so it uses an AND gate (L3, AND gate)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Second term"
    },
    {
     "q": "The output of an exclusive-OR is 0 if the inputs are opposite.",
     "o": [
      [
       "True",
       "The gate that gives 0 for opposite inputs is the exclusive-NOR (L3, XNOR gate)."
      ],
      [
       "False",
       "Correct. The XOR output is 1 when the inputs are at opposite levels, and 0 when they are the same (L3, XOR gate truth table)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, Exam 2022/23 First term, English program"
    },
    {
     "q": "A NAND gate can be considered as an AND gate followed by a NOT gate.",
     "o": [
      [
       "True",
       "Correct. A NOT-AND operation is known as the NAND operation: Z = (A.B)' (L3, NAND gate)."
      ],
      [
       "False",
       "The gate that is an OR followed by a NOT is the NOR; the NAND table is exactly the inverted AND table (L3)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "A Seat Belt Alarm System, is an application to use XOR gate.",
     "o": [
      [
       "True",
       "The XOR application of the lecture is detecting a failure in one of two identical circuits (L3)."
      ],
      [
       "False",
       "Correct. It uses an AND gate: the alarm sounds only when the ignition is on AND the belt is unbuckled AND the timer is running (L3, AND gate)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "What does an inverter do?",
     "o": [
      [
       "Performs the NOT operation",
       "True, but incomplete: the two level changes are also what the inverter does."
      ],
      [
       "Changes a LOW to HIGH",
       "True, but it is only half of the operation; HIGH also becomes LOW."
      ],
      [
       "Changes a HIGH to LOW",
       "True, but it is only half of the operation; LOW also becomes HIGH."
      ],
      [
       "Does all of the above: performs the NOT operation, changes a LOW to HIGH and a HIGH to LOW",
       "Correct. The question means what an inverter does: it performs the NOT operation, so LOW becomes HIGH and HIGH becomes LOW (L3, NOT gate). All three statements are true."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "The output of an AND gate is LOW when",
     "o": [
      [
       "Any input is LOW",
       "True, but the case \"no inputs are HIGH\" also gives LOW, so this is not the full answer."
      ],
      [
       "No inputs are HIGH",
       "True, but one LOW input is already enough, so this is not the full answer."
      ],
      [
       "All inputs are HIGH",
       "All inputs HIGH is the only case where the AND output is HIGH."
      ],
      [
       "Both when any input is LOW and when no inputs are HIGH",
       "Correct. One LOW input is enough to make the AND output LOW, and with no HIGH inputs all of them are LOW, so the output is LOW too (L3, AND gate)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "The output of an OR gate is LOW when",
     "o": [
      [
       "Any input is HIGH",
       "One HIGH input is enough to make the OR output HIGH."
      ],
      [
       "No inputs are HIGH",
       "Correct. The OR output is LOW only when all of the inputs are LOW, that is, no inputs are HIGH (L3, OR gate)."
      ],
      [
       "All inputs are HIGH",
       "With all inputs HIGH the OR output is HIGH too."
      ],
      [
       "Both when any input is HIGH and when no inputs are HIGH",
       "It contains \"any input is HIGH\", which gives a HIGH output, so it cannot be right."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    }
   ]
  },
  {
   "n": 4,
   "title": "Boolean Algebra and Simplification",
   "notes": [
    {
     "h": "Boolean equations: variable, complement, literal",
     "pts": [
      "<b>Boolean algebra is the mathematics of digital logic.</b> Boolean equations deal with variables that are either TRUE or FALSE, so they are perfect for describing digital logic.",
      "<b>What a Boolean equation is:</b> the functional specification of outputs in terms of inputs, using the equivalent relation (=) and the binary operations such as AND, OR, NOT.",
      "We can write a Boolean equation for <b>any</b> logic function given its truth table (Lecture 5 shows how).",
      "<b>Variable:</b> a symbol used to represent an action, a condition, or data. Any single variable can have only a 1 or a 0 value.",
      "<b>Complement:</b> the inverse of a variable, indicated by a bar over the variable (overbar), \\(\\overline{A}\\). If A = 1, then A' = 0. If A = 0, then A' = 1.",
      "<b>How we write it here:</b> the prime symbol means the same as the bar. A' is \\(\\overline{A}\\), and (A + B)' is \\(\\overline{A+B}\\), one long bar over the whole bracket. In the exam draw the bar.",
      "<b>Literal:</b> a variable or the complement of a variable. AB'C has three literals: A, B' and C.",
      "<b>Domain</b> (course book): the set of variables in an expression, with or without a bar. The domain of AB'CD + AB' + C'D + B is A, B, C and D."
     ]
    },
    {
     "h": "Boolean addition and the sum term",
     "pts": [
      "<b>Boolean addition is equivalent to the OR operation.</b> The figure shows four OR gates, one for each rule: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, 1 + 1 = 1.",
      "<b>Sum term:</b> a sum of literals. In logic circuits, a sum term is produced by an OR operation with no AND operations involved. Examples: A + B, A + B', A + B + C', A' + B + C + D'.",
      "<b>Learn this sentence:</b> a sum term is equal to 1 when one or more of the literals in the term are 1. A sum term is equal to 0 only if each of the literals is 0.",
      "<b>Lecture example.</b> Determine the values of A, B, C and D that make the sum term A + B' + C + D' equal to 0.<br>Each literal must be 0: A = <b>0</b>; B = <b>1</b> so that B' = 0; C = <b>0</b>; D = <b>1</b> so that D' = 0.<br>Check: 0 + 1' + 0 + 1' = 0 + 0 + 0 + 0 = 0.",
      "Book problem: the values that make A' + B equal to 0 are A = 1 and B = 0."
     ]
    },
    {
     "h": "Boolean multiplication and the product term",
     "pts": [
      "<b>Boolean multiplication is equivalent to the AND operation.</b> The figure shows four AND gates, one for each rule: 0 . 0 = 0, 0 . 1 = 0, 1 . 0 = 0, 1 . 1 = 1.",
      "<b>Product term:</b> the product of literals. In logic circuits, a product term is produced by an AND operation with no OR operations involved. Examples: AB, AB', ABC, AB'CD'.",
      "<b>Learn this sentence:</b> a product term is equal to 1 only if each of the literals in the term is 1. A product term is equal to 0 when one or more of the literals are 0.",
      "<b>Lecture example.</b> Determine the values of A, B, C and D that make the product term AB'CD' equal to 1.<br>Each literal must be 1: A = <b>1</b>; B = <b>0</b> so that B' = 1; C = <b>1</b>; D = <b>0</b> so that D' = 1.<br>Check: 1 . 0' . 1 . 0' = 1 . 1 . 1 . 1 = 1.",
      "<b>Quick rule for both.</b> Product term equal to 1: no bar gives 1, bar gives 0. Sum term equal to 0: exactly the opposite, no bar gives 0, bar gives 1.",
      "<b>Exam trap:</b> one paper wrote \"the sum term A . B' . C . D' equal to 1\". The dots make it a product term, so solve it as a product: A = 1, B = 0, C = 1, D = 0 (Exam Summer 2022/23).",
      "Book problem: the values that make A'B' equal to 1 are A = 0 and B = 0."
     ],
     "fig": [
      "lo-term"
     ],
     "figAt": {
      "lo-term": 4
     },
     "figH": {
      "lo-term": "Set the switches: make the term 1, or make it 0"
     }
    },
    {
     "h": "Laws of Boolean algebra: commutative, associative, distributive",
     "pts": [
      "The basic laws (commutative for addition and multiplication, associative for addition and multiplication, and distributive) are <b>the same as in ordinary algebra</b>. The number of variables is not limited to two or three.",
      "<b>Commutative:</b> the <b>order</b> in which the variables are ORed or ANDed makes no difference. The figure swaps A and B on the inputs of one gate.",
      "<b>Associative:</b> when ORing (or ANDing) more than two variables, the result is the same regardless of the <b>grouping</b>. The figure uses two 2-input gates in two different groupings.",
      "<b>Distributive:</b> ORing two or more variables and then ANDing the result with a single variable is equivalent to ANDing the single variable with each of them and then ORing the products. A(B + C) needs 2 gates, AB + AC needs 3.",
      "<b>Factoring</b> is the distributive law read backwards: the common variable A is factored out, AB + AC = A(B + C). It is the first move in most simplifications.",
      "<b>How to tell them apart in an MCQ:</b> letters change places = commutative; brackets move = associative; a bracket is opened or a common factor is taken out = distributive."
     ],
     "table": [
      [
       "Law",
       "Addition (OR)",
       "Multiplication (AND)"
      ],
      [
       "Commutative",
       "A + B = B + A",
       "AB = BA"
      ],
      [
       "Associative",
       "A + (B + C) = (A + B) + C",
       "A(BC) = (AB)C"
      ],
      [
       "Distributive",
       "A(B + C) = AB + AC",
       "the same law read backwards: AB + AC = A(B + C)"
      ]
     ],
     "fig": [
      "lo-laws"
     ],
     "figAt": {
      "lo-laws": 5
     },
     "figH": {
      "lo-laws": "Two circuits, one law: is the output ever different?"
     }
    },
    {
     "h": "The 12 basic rules of Boolean algebra",
     "pts": [
      "The rules are useful in manipulating and simplifying Boolean expressions. <b>A, B or C can represent a single variable or a combination of variables</b>, so rule 10 also gives XY + XYZ = XY.",
      "Rules 1 to 9 come straight from the gates: fix one input at 0 or 1, tie both inputs together, or feed a variable with its complement.",
      "<b>The two pairs students mix up:</b> A + 1 = 1 but A . 1 = A; A + A = A (not 2A) and A . A = A (not A<sup>2</sup>).",
      "<b>Asked almost word for word in the exams:</b> \"A . 1 = 1\" is <b>not</b> a valid rule (it is A). \"When a Boolean variable is multiplied by its complement, the result is the variable\" is <b>False</b>: the result is 0 (rule 8).",
      "The complement of 0 is 1 and the complement of 1 is 0. A double complement gives back the variable (rule 9): two inverters in a row change nothing."
     ],
     "table": [
      [
       "No.",
       "Rule",
       "In words"
      ],
      [
       "1",
       "A + 0 = A",
       "ORed with 0: always the variable"
      ],
      [
       "2",
       "A + 1 = 1",
       "ORed with 1: always 1"
      ],
      [
       "3",
       "A . 0 = 0",
       "ANDed with 0: always 0"
      ],
      [
       "4",
       "A . 1 = A",
       "ANDed with 1: always the variable"
      ],
      [
       "5",
       "A + A = A",
       "ORed with itself: the variable"
      ],
      [
       "6",
       "A + A' = 1",
       "ORed with its complement: 1"
      ],
      [
       "7",
       "A . A = A",
       "ANDed with itself: the variable"
      ],
      [
       "8",
       "A . A' = 0",
       "ANDed with its complement: 0"
      ],
      [
       "9",
       "(A')' = A",
       "double complement: the variable"
      ],
      [
       "10",
       "A + AB = A",
       "the longer term is absorbed"
      ],
      [
       "11",
       "A + A'B = A + B",
       "the A' is dropped"
      ],
      [
       "12",
       "(A + B)(A + C) = A + BC",
       "the common A comes out of the sums"
      ]
     ],
     "fig": [
      "lo-nine"
     ],
     "figAt": {
      "lo-nine": 4
     },
     "figH": {
      "lo-nine": "Rules 1 to 9: guess what comes out of the gate"
     }
    },
    {
     "h": "Proofs of rules 10, 11 and 12",
     "pts": [
      "<b>Rule 10, A + AB = A:</b><pre>A + AB = A.1 + AB\n       = A(1 + B)   factoring\n       = A . 1      rule 2\n       = A          rule 4</pre>In gates: an AND and an OR become a straight wire from A.",
      "<b>Rule 11, A + A'B = A + B:</b><pre>A + A'B = (A + AB) + A'B      rule 10\n = (AA + AB) + A'B            rule 7\n = AA + AB + AA' + A'B        rule 8\n = (A + A')(A + B)            factoring\n = 1 . (A + B)                rule 6\n = A + B                      rule 4</pre>",
      "<b>Rule 12, (A + B)(A + C) = A + BC:</b><pre>(A + B)(A + C)\n = AA + AC + AB + BC   distributive\n = A + AC + AB + BC    rule 7\n = A(1 + C) + AB + BC  factoring\n = A . 1 + AB + BC     rule 2\n = A(1 + B) + BC       factoring\n = A . 1 + BC          rule 2\n = A + BC              rule 4</pre>",
      "<b>Second way to prove any rule:</b> a truth table. If the two columns are equal in every row, the two sides are equal. For rule 11 both columns read 0, 1, 1, 1."
     ],
     "table": [
      [
       "A",
       "B",
       "AB",
       "A + AB",
       "A'B",
       "A + A'B",
       "A + B"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "1",
       "0",
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "0",
       "1",
       "1"
      ],
      [
       "1",
       "1",
       "1",
       "1",
       "0",
       "1",
       "1"
      ]
     ],
     "fig": [
      "lo-proof"
     ],
     "figAt": {
      "lo-proof": 3
     },
     "figH": {
      "lo-proof": "Row by row: prove the rule, or catch a false one"
     }
    },
    {
     "h": "DeMorgan's theorems",
     "pts": [
      "DeMorgan, a mathematician who knew Boole, proposed two theorems that are an important part of Boolean algebra. In practical terms they provide mathematical verification of the equivalency of the <b>NAND and negative-OR</b> gates and the equivalency of the <b>NOR and negative-AND</b> gates.",
      "<b>First theorem:</b> the complement of a <b>product</b> of variables is equal to the <b>sum</b> of the complements of the variables. \\[\\overline{XY}=\\overline{X}+\\overline{Y}\\]",
      "<b>Second theorem:</b> the complement of a <b>sum</b> of variables is equal to the <b>product</b> of the complements of the variables. \\[\\overline{X+Y}=\\overline{X}\\;\\overline{Y}\\]",
      "<b>In one line: \"break the bar, change the sign\".</b> Cut the long bar over each part, and turn the . into + or the + into a dot.",
      "<b>They work for more than two variables:</b> (XYZ)' = X' + Y' + Z' and (X + Y + Z)' = X'Y'Z'. Also (WXYZ)' = W' + X' + Y' + Z' and (W + X + Y + Z)' = W'X'Y'Z'.",
      "<b>Common mistake:</b> (AB)' is <b>not</b> A'B'. At A = 0, B = 1 the first is 1 and the second is 0. In the table the last two columns agree with (X + Y)', not with (XY)'."
     ],
     "table": [
      [
       "X",
       "Y",
       "(XY)'",
       "X' + Y'",
       "(X + Y)'",
       "X'Y'"
      ],
      [
       "0",
       "0",
       "1",
       "1",
       "1",
       "1"
      ],
      [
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
       "1",
       "1",
       "0",
       "0"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "0",
       "0"
      ]
     ]
    },
    {
     "h": "Applying DeMorgan's theorems: all the examples",
     "pts": [
      "<b>Method:</b> think of each big part as one variable (X, Y, Z), break the <b>outer</b> bar first, then work inwards. Cancel every double bar with rule 9. Keep brackets around every new sum.",
      "<b>Lecture (a)</b> ((A + B + C)D)'. Let A + B + C = X and D = Y:<pre>((A + B + C)D)'\n = (A + B + C)' + D'\n = A'B'C' + D'</pre>",
      "<b>Lecture (b)</b> (ABC + DEF)'. Let ABC = X and DEF = Y:<pre>(ABC + DEF)'\n = (ABC)'(DEF)'\n = (A' + B' + C')(D' + E' + F')</pre>",
      "<b>Lecture (c)</b> (AB' + C'D + EF)'. Three parts X, Y, Z:<pre>(AB' + C'D + EF)'\n = (AB')'(C'D)'(EF)'\n = (A' + B)(C + D')(E' + F')</pre>B' becomes B and C' becomes C because of rule 9.",
      "<b>Book, two levels:</b><pre>((AB + C)(A + BC))'\n = (AB + C)' + (A + BC)'\n = (AB)'C' + A'(BC)'\n = (A' + B')C' + A'(B' + C')</pre>DeMorgan can do no more here (the rules can still shorten it).",
      "<b>Book procedure, double bars:</b><pre>((A + BC')' + D(E + F')')'\n = ((A + BC')')' . (D(E + F')')'\n = (A + BC') . (D' + (E + F')'')\n = (A + BC')(D' + E + F')</pre>",
      "<b>Book Example 3-6:</b><pre>((A + B)' + C')' = (A + B)C\n((A' + B) + CD)' = AB'(C' + D')\n((A + B)C'D' + E + F')'\n   = (A'B' + C + D)E'F</pre>",
      "<b>Book Example 3-7, from XOR to XNOR.</b> XOR is AB' + A'B. Complement it:<pre>(AB' + A'B)'\n = (AB')'(A'B)'\n = (A' + B)(A + B')\n = A'A + A'B' + AB + BB'\n = A'B' + AB</pre>So XNOR = AB + A'B': it is 1 when both inputs are 0 or both are 1."
     ],
     "fig": [
      "lo-breakbar"
     ],
     "figAt": {
      "lo-breakbar": 0
     },
     "figH": {
      "lo-breakbar": "Break the bar, change the sign"
     }
    },
    {
     "h": "Simplification, lecture example 1: AB + A(B + C) + B(B + C)",
     "pts": [
      "<b>Why simplify:</b> a logic expression can be reduced to its simplest form, or changed to a more convenient form, to implement the expression most efficiently. A simplified Boolean expression uses the fewest gates possible to implement a given expression.",
      "The table shows the five steps of the slide. Result: <b>B + AC</b>. This is not necessarily the only approach.",
      "<b>The gates (figure).</b> Circuit (a), the original form, needs <b>five gates</b>: one OR for B + C, three ANDs for AB, A(B + C) and B(B + C), and one 3-input OR. Circuit (b), B + AC, needs only <b>two gates</b>: one AND and one OR.",
      "<b>These two gate circuits are equivalent:</b> for any combination of levels on the A, B and C inputs you get the same output from either circuit.",
      "<b>Book, related problem:</b> AB' + A(B + C)' + B(B + C)' = AB' + AB'C' + BB'C' = AB' + AB'C' + 0 = <b>AB'</b>."
     ],
     "table": [
      [
       "Step",
       "Law or rule",
       "Expression"
      ],
      [
       "Start",
       "given",
       "AB + A(B + C) + B(B + C)"
      ],
      [
       "1",
       "distributive law on terms 2 and 3",
       "AB + AB + AC + BB + BC"
      ],
      [
       "2",
       "rule 7: BB = B",
       "AB + AB + AC + B + BC"
      ],
      [
       "3",
       "rule 5: AB + AB = AB",
       "AB + AC + B + BC"
      ],
      [
       "4",
       "rule 10: B + BC = B",
       "AB + AC + B"
      ],
      [
       "5",
       "rule 10: AB + B = B",
       "B + AC"
      ]
     ],
     "fig": [
      "lo-fivetwo"
     ],
     "figAt": {
      "lo-fivetwo": 3
     },
     "figH": {
      "lo-fivetwo": "Five gates or two gates: the same output"
     }
    },
    {
     "h": "Simplification, lecture example 2: [AB'(C + BD) + A'B']C",
     "pts": [
      "This is the nine-step example of the lecture, and it came as it is in a final (Exam First term 2022/23). Brackets and parentheses mean the same thing: the term inside is multiplied (ANDed) with the term outside.",
      "Result: <b>B'C</b>. Drawn as given, the expression needs six gates and two inverters; the result needs one AND gate and one inverter ‡.",
      "<b>The key moves:</b> open the inner bracket, kill the term that has B'B, open the outer bracket, then take the common part B'C out so that A + A' = 1.",
      "<b>Book, related problem:</b> [AB(C + (BD)') + (AB)']CD<pre>= ABC.CD + AB(BD)'CD + (AB)'CD\n= ABCD + AB(B' + D')CD + (AB)'CD\n= ABCD + 0 + (AB)'CD\n= CD(AB + (AB)')\n= CD</pre>"
     ],
     "table": [
      [
       "Step",
       "Law or rule",
       "Expression"
      ],
      [
       "Start",
       "given",
       "[AB'(C + BD) + A'B']C"
      ],
      [
       "1",
       "distributive law inside the brackets",
       "(AB'C + AB'BD + A'B')C"
      ],
      [
       "2",
       "rule 8: B'B = 0",
       "(AB'C + A.0.D + A'B')C"
      ],
      [
       "3",
       "rule 3: A.0.D = 0",
       "(AB'C + 0 + A'B')C"
      ],
      [
       "4",
       "rule 1: drop the 0",
       "(AB'C + A'B')C"
      ],
      [
       "5",
       "distributive law",
       "AB'CC + A'B'C"
      ],
      [
       "6",
       "rule 7: CC = C",
       "AB'C + A'B'C"
      ],
      [
       "7",
       "factor out B'C",
       "B'C(A + A')"
      ],
      [
       "8",
       "rule 6: A + A' = 1",
       "B'C . 1"
      ],
      [
       "9",
       "rule 4: drop the 1",
       "B'C"
      ]
     ],
     "fig": [
      "lo-picklaw"
     ],
     "figAt": {
      "lo-picklaw": 2
     },
     "figH": {
      "lo-picklaw": "Name the rule of every step"
     }
    },
    {
     "h": "Two more worked examples from the course book",
     "pts": [
      "<b>Example 3-10:</b> simplify A'BC + AB'C' + A'B'C' + AB'C + ABC.<pre>= BC(A' + A) + AB'(C' + C) + A'B'C'\n= BC + AB' + A'B'C'\n= BC + B'(A + A'C')\n= BC + B'(A + C')        rule 11\n= BC + AB' + B'C'</pre>",
      "<b>Note:</b> BC + AC + B'C' is an equally short answer to the same example ‡. Two correct simplifications can look different, so compare them with a truth table.",
      "<b>Example 3-11:</b> simplify (AB + AC)' + A'B'C.<pre>= (AB)'(AC)' + A'B'C\n= (A' + B')(A' + C') + A'B'C\n= A'A' + A'C' + A'B' + B'C' + A'B'C\n= A' + A'C' + A'B' + B'C'\n= A' + B'C'</pre>First DeMorgan twice, then rule 7, then rule 10 three times: A' absorbs every term that contains A'.",
      "<b>Related problems of the book:</b><br>ABC' + A'B'C + A'BC + A'B'C' = <b>ABC' + A'C + A'B'</b><br>(AB)' + (AC)' + A'B'C' = <b>A' + B' + C'</b>"
     ]
    },
    {
     "h": "Axioms and theorems with their duals (Lecture 5, first two slides)",
     "pts": [
      "The same rules under their formal names, with B as the variable. The <b>dual</b> of a statement is found by changing every AND to OR, every OR to AND, every 0 to 1 and every 1 to 0 ‡.",
      "<b>Axioms A1 to A5:</b> A1 binary field: B = 0 if B ≠ 1 (dual: B = 1 if B ≠ 0). A2 NOT: 0' = 1 (dual 1' = 0). A3: 0 . 0 = 0 (dual 1 + 1 = 1). A4: 1 . 1 = 1 (dual 0 + 0 = 0). A5: 0 . 1 = 1 . 0 = 0 (dual 1 + 0 = 0 + 1 = 1). A3 to A5 are named AND/OR.",
      "<b>Note of the slide:</b> T8' differs from traditional algebra: OR (+) distributes over AND (.), that is (B + C)(B + D) = B + CD. This is rule 12.",
      "<b>Combining T10</b> is the idea behind the Karnaugh map: two terms that differ in one variable join and that variable disappears, BC + BC' = B.",
      "<b>Consensus T11:</b> in BC + B'D + CD the term CD is redundant and can be removed. Reason: if C = D = 1 then either B = 1 (BC is 1) or B = 0 (B'D is 1), so the output is already 1."
     ],
     "table": [
      [
       "Name",
       "Theorem",
       "Dual"
      ],
      [
       "T1 Identity",
       "B . 1 = B",
       "B + 0 = B"
      ],
      [
       "T2 Null element",
       "B . 0 = 0",
       "B + 1 = 1"
      ],
      [
       "T3 Idempotency",
       "B . B = B",
       "B + B = B"
      ],
      [
       "T4 Involution",
       "(B')' = B",
       "the same"
      ],
      [
       "T5 Complements",
       "B . B' = 0",
       "B + B' = 1"
      ],
      [
       "T6 Commutativity",
       "B . C = C . B",
       "B + C = C + B"
      ],
      [
       "T7 Associativity",
       "(B . C) . D = B . (C . D)",
       "(B + C) + D = B + (C + D)"
      ],
      [
       "T8 Distributivity",
       "(B . C) + (B . D) = B . (C + D)",
       "(B + C) . (B + D) = B + (C . D)"
      ],
      [
       "T9 Covering",
       "B . (B + C) = B",
       "B + (B . C) = B"
      ],
      [
       "T10 Combining",
       "(B . C) + (B . C') = B",
       "(B + C) . (B + C') = B"
      ],
      [
       "T11 Consensus",
       "(B . C) + (B' . D) + (C . D) = (B . C) + (B' . D)",
       "(B + C) . (B' + D) . (C + D) = (B + C) . (B' + D)"
      ],
      [
       "T12 De Morgan",
       "(B0 . B1 . B2 ...)' = B0' + B1' + B2' + ...",
       "(B0 + B1 + B2 + ...)' = B0' . B1' . B2' ..."
      ]
     ]
    },
    {
     "h": "How to simplify in the exam: a plan and the past questions",
     "pts": [
      "<b>The plan.</b> (1) Break every long bar with DeMorgan. (2) Open the brackets. (3) Remove the zeros (XX' = 0) and the repeats (XX = X, X + X = X). (4) Let short terms absorb longer ones (rule 10). (5) Take out a common factor and look for X + X' = 1 or 1 + X = 1. (6) Try rule 11. Write the rule beside each step.",
      "<b>(X + Y)'(X' + Y)</b> (Exam First term 2023/24)<pre>= X'Y'(X' + Y)\n= X'X'Y' + X'Y'Y\n= X'Y' + 0 = X'Y'</pre>",
      "<b>A + AB + AB'C</b> (Exam First term 2023/24)<pre>= A(1 + B + B'C)\n= A . 1 = A</pre>",
      "<b>AB + BC + B'C</b> to a minimum number of literals (Exam Summer 2022/23)<pre>= AB + C(B + B')\n= AB + C</pre>",
      "<b>A'B'C + A'BC + AB'</b> (Exam Second term 2022/23)<pre>= A'C(B' + B) + AB'\n= A'C + AB'</pre>",
      "<b>X'Y'Z + YZ + XZ</b> (Exam First term 2022/23, English program)<pre>= Z(X'Y' + Y + X)\n= Z(X' + Y + X)      rule 11\n= Z(1 + Y) = Z</pre>",
      "<b>Check your answer in one minute:</b> put 0 and 1 for the variables in the first and the last line. One row that differs means a mistake. Example: AB + C at A = 1, B = 1, C = 0 gives 1, and the original gives 1 + 0 + 0 = 1."
     ],
     "fig": [
      "lo-exlaw"
     ],
     "figAt": {
      "lo-exlaw": 5
     },
     "figH": {
      "lo-exlaw": "The exam questions: which rule comes next?"
     }
    },
    {
     "h": "Course book exercises (Chapter 3) solved",
     "pts": [
      "<b>Write an expression (problems 1 to 3).</b> 0 only when A, B, C, D are all 0s: <b>A + B + C + D</b>. 1 when one or more of A, B, C, D, E are 0s: <b>A' + B' + C' + D' + E'</b> = (ABCDE)'. 0 when one or more of A, B, C are 0s: <b>ABC</b>.",
      "<b>Evaluate (problem 4).</b> 0 + 0 + 0 + 1 = 1; 1 + 1 + 1 + 1 = 1; 1.1 + 0.0 + 1 = 1; 1.0.1.0 = 0; 1.0 + 1.0 + 0.1 + 0.1 = 0.",
      "<b>Values (problem 5).</b> ABC = 1 at 1, 1, 1. A + B + C = 0 at 0, 0, 0. A'B'C = 1 at 0, 0, 1. A' + B' + C = 0 at 1, 1, 0. A + B' + C' = 0 at 0, 1, 1. A' + B' + C' = 0 at 1, 1, 1 (values in the order A, B, C).",
      "<b>Name the rule (problem 8).</b> (a) (AB + CD)'' = AB + CD: rule 9. (b) AA'B + ABC' + ABB' = ABC': rule 8. (c) A(BC + BC) = A(BC): rule 5. (d) AB(C + C') = AB: rule 6. (e) AB' + AB'C = AB': rule 10. (f) ABC + (AB)' + (ABC)'D = ABC + (AB)' + D: rule 11, X + X'D = X + D with X = ABC.",
      "<b>Name the law (problem 7).</b> (a) and (b) only change the order of the terms or of the letters: commutative laws. (c) AB(CD + (CD)' + EF + (EF)') is opened over the bracket: distributive law.",
      "<b>DeMorgan (problem 9).</b> (a) (A + B')' = <b>A'B</b>; (b) (A'B)' = <b>A + B'</b>; (c) (A + B + C)' = <b>A'B'C'</b>; (d) (ABC)' = <b>A' + B' + C'</b>; (e) (A(B + C))' = <b>A' + B'C'</b>; (f) (AB)' + (CD)' = <b>A' + B' + C' + D'</b>; (g) (AB + CD)' = <b>(A' + B')(C' + D')</b>; (h) ((A + B')(C' + D))' = <b>A'B + CD'</b>.<br><b>Problem 10:</b> (a) (AB'(C + D'))' = <b>A' + B + C'D</b>; (b) (AB(CD + EF))' = <b>A' + B' + (C' + D')(E' + F')</b>.",
      "<b>From circuit to expression (problem 13)</b> and from words to expression (problem 16). 13: (a) ABCD, (b) AB + C, (c) (A'B)' = A + B', (d) (A + B)C. 16: ENABLE is HIGH only if ASSERT and READY are both LOW: ENABLE = ASSERT' . READY'. HOLD is HIGH only if LOAD is LOW and READY is HIGH: HOLD = LOAD' . READY.",
      "<b>Problem 19.</b> A(A + B) = <b>A</b>; A(A' + AB) = <b>AB</b>; BC + B'C = <b>C</b>; A(A + A'B) = <b>A</b>; AB'C + A'BC + A'B'C = <b>A'C + B'C</b>.",
      "<b>Problem 20.</b> (A' + B)(A + C) = <b>A'C + AB</b> (BC is dropped by consensus); AB' + AB'C + AB'CD + AB'CDE = <b>AB'</b>; BC + (BCD)' + B = <b>1</b>; (B + B')(BC + BCD') = <b>BC</b>; BC + (B' + C')D + BC = <b>BC + D</b>.",
      "<b>Problem 21.</b> CE + C(E + F) + E'(E + G) = <b>CE + CF + E'G</b>; B'C'D + (B + C + D)' + B'C'D'E = <b>B'C'</b>; (C + CD)(C + C'D)(C + E) = <b>C</b>; BCDE + BC(DE)' + (BC)'DE = <b>BC + DE</b>; BCD[BC + D'(CD + BD)] = <b>BCD</b>.",
      "<b>Problem 22, equivalent circuits.</b> (a) A(CD' + B') + A'B'C, (b) AB' + ACD' + AB'C, (c) B'CD' + AB', (d) AB' + ACD'. In (b) the term AB'C is absorbed by AB', so <b>(b) and (d) are equivalent</b>. (a) and (c) differ from them."
     ],
     "fig": [
      "lo-readc"
     ],
     "figAt": {
      "lo-readc": 6
     },
     "figH": {
      "lo-readc": "From the circuit to the expression to the table"
     }
    }
   ],
   "cards": [
    [
     "Variable (Boolean algebra)",
     "A symbol used to represent an action, a condition, or data. It can have only a 1 or a 0 value."
    ],
    [
     "Complement",
     "The inverse of a variable, shown by a bar over it (written A' here). If A = 1, A' = 0; if A = 0, A' = 1."
    ],
    [
     "Literal",
     "A variable or the complement of a variable."
    ],
    [
     "Sum term: definition, and when is it 0?",
     "A sum of literals (OR with no AND). It is 1 when one or more literals are 1, and 0 only if each of the literals is 0."
    ],
    [
     "Product term: definition, and when is it 1?",
     "A product of literals (AND with no OR). It is 1 only if each of the literals is 1, and 0 when one or more literals are 0."
    ],
    [
     "Commutative laws",
     "A + B = B + A and AB = BA. The order makes no difference."
    ],
    [
     "Associative laws",
     "A + (B + C) = (A + B) + C and A(BC) = (AB)C. The grouping makes no difference."
    ],
    [
     "Distributive law",
     "A(B + C) = AB + AC. Read backwards it is factoring."
    ],
    [
     "Rules 1 to 4 (with 0 and 1)",
     "A + 0 = A; A + 1 = 1; A . 0 = 0; A . 1 = A"
    ],
    [
     "Rules 5 to 9 (same variable)",
     "A + A = A; A + A' = 1; A . A = A; A . A' = 0; (A')' = A"
    ],
    [
     "Rule 10",
     "A + AB = A, because A(1 + B) = A . 1"
    ],
    [
     "Rule 11",
     "A + A'B = A + B"
    ],
    [
     "Rule 12",
     "(A + B)(A + C) = A + BC"
    ],
    [
     "DeMorgan's first theorem",
     "The complement of a product of variables is equal to the sum of the complements of the variables: (XY)' = X' + Y'. NAND = negative-OR."
    ],
    [
     "DeMorgan's second theorem",
     "The complement of a sum of variables is equal to the product of the complements of the variables: (X + Y)' = X'Y'. NOR = negative-AND."
    ],
    [
     "XOR and XNOR as expressions",
     "XOR = AB' + A'B; XNOR = AB + A'B'. Each is the complement of the other."
    ],
    [
     "Combining (T10)",
     "BC + BC' = B, and the dual (B + C)(B + C') = B"
    ],
    [
     "Consensus (T11)",
     "BC + B'D + CD = BC + B'D. The term CD is redundant."
    ],
    [
     "AB + A(B + C) + B(B + C)",
     "= B + AC. Five gates become two gates."
    ],
    [
     "[AB'(C + BD) + A'B']C",
     "= B'C (lecture example and Exam First term 2022/23)"
    ]
   ],
   "qa": [
    [
     "Simplify the following Boolean expression: [AB'(C + BD) + A'B']C",
     "Step 1, distributive law: (AB'C + AB'BD + A'B')C. Step 2, rule 8 (B'B = 0): the second term is A.0.D. Step 3, rule 3: it is 0. Step 4, rule 1: (AB'C + A'B')C. Step 5, distributive law: AB'CC + A'B'C. Step 6, rule 7 (CC = C): AB'C + A'B'C. Step 7, factor out B'C: B'C(A + A'). Step 8, rule 6: B'C . 1. Step 9, rule 4: B'C.",
     "Lecture example; Exam First term 2022/23"
    ],
    [
     "Using Boolean algebra techniques, simplify AB + A(B + C) + B(B + C) and compare the number of gates.",
     "Distributive law: AB + AB + AC + BB + BC. Rule 7: AB + AB + AC + B + BC. Rule 5: AB + AC + B + BC. Rule 10 (B + BC = B): AB + AC + B. Rule 10 (AB + B = B): B + AC. The original form needs five gates (four 2-input gates and one 3-input OR gate); B + AC needs two gates (one AND, one OR). The two circuits are equivalent: the same output for any levels on A, B and C.",
     "Lecture example"
    ],
    [
     "State DeMorgan's two theorems, write their formulas, and name the pair of equivalent gates for each.",
     "First: the complement of a product of variables is equal to the sum of the complements of the variables, (XY)' = X' + Y'. It shows that the NAND gate and the negative-OR gate are equivalent. Second: the complement of a sum of variables is equal to the product of the complements of the variables, (X + Y)' = X'Y'. It shows that the NOR gate and the negative-AND gate are equivalent."
    ],
    [
     "Apply DeMorgan's theorems to: (a) ((A + B + C)D)'  (b) (ABC + DEF)'  (c) (AB' + C'D + EF)'",
     "(a) ((A + B + C)D)' = (A + B + C)' + D' = A'B'C' + D'. (b) (ABC + DEF)' = (ABC)'(DEF)' = (A' + B' + C')(D' + E' + F'). (c) (AB' + C'D + EF)' = (AB')'(C'D)'(EF)' = (A' + B)(C + D')(E' + F').",
     "Lecture example"
    ],
    [
     "Starting from XOR = AB' + A'B, develop an expression for the exclusive-NOR gate.",
     "XNOR = (AB' + A'B)' = (AB')'(A'B)' = (A' + B)(A + B') = A'A + A'B' + AB + BB' = 0 + A'B' + AB + 0 = AB + A'B'. It equals 1 any time both variables are 0s or both variables are 1s.",
     "Book Example 3-7"
    ],
    [
     "Prove that A + A'B = A + B using the rules, then check it with a truth table.",
     "A + A'B = (A + AB) + A'B (rule 10) = AA + AB + AA' + A'B (rules 7 and 8) = (A + A')(A + B) (factoring) = 1 . (A + B) (rule 6) = A + B (rule 4). Truth table for AB = 00, 01, 10, 11: A + A'B gives 0, 1, 1, 1 and A + B gives 0, 1, 1, 1, so they are equal."
    ],
    [
     "Simplify to a minimum number of literals: (a) AB + BC + B'C  (b) A'B'C + A'BC + AB'  (c) (X + Y)'(X' + Y)",
     "(a) AB + C(B + B') = AB + C. (b) A'C(B' + B) + AB' = A'C + AB'. (c) X'Y'(X' + Y) = X'Y' + X'Y'Y = X'Y' + 0 = X'Y'.",
     "Lecture: exams Summer 2022/23, Second term 2022/23, First term 2023/24"
    ],
    [
     "Simplify (AB + AC)' + A'B'C.",
     "DeMorgan: (AB)'(AC)' + A'B'C = (A' + B')(A' + C') + A'B'C. Distributive law: A'A' + A'C' + A'B' + B'C' + A'B'C. Rule 7: A'A' = A'. Rule 10: A' absorbs A'C', A'B' and A'B'C. Result: A' + B'C'.",
     "Book Example 3-11"
    ]
   ],
   "quiz": [
    {
     "q": "Determine the values of A, B, C, and D that make the product term AB'CD' equal to 1.",
     "o": [
      [
       "A = 0, B = 1, C = 0, D = 1",
       "These values make the sum term A + B' + C + D' equal to 0. In the product every literal here becomes 0."
      ],
      [
       "A = 1, B = 1, C = 1, D = 1",
       "The bars were ignored. With B = 1 and D = 1 the literals B' and D' are 0, so the product is 0."
      ],
      [
       "A = 1, B = 0, C = 1, D = 0",
       "Correct. Each literal is 1: A = 1, B' = 1, C = 1, D' = 1, so 1 . 1 . 1 . 1 = 1."
      ],
      [
       "A = 1, B = 0, C = 0, D = 0",
       "C has no bar, so C = 0 puts a 0 in the product and the whole term is 0."
      ]
     ],
     "a": 2,
     "src": "Lecture example"
    },
    {
     "q": "Addition in Boolean algebra is equivalent to the NOR function.",
     "o": [
      [
       "True",
       "Boolean addition gives 0 + 0 = 0, but a NOR gate gives 1 for the inputs 0, 0. The two are opposite."
      ],
      [
       "False",
       "Correct. Boolean addition is equivalent to the OR operation; NOR is its complement."
      ]
     ],
     "a": 1,
     "src": "Book Chapter 3, True/False 2"
    },
    {
     "q": "Multiplication in Boolean algebra is equivalent to the AND function.",
     "o": [
      [
       "True",
       "Correct. The rules 0 . 0 = 0, 0 . 1 = 0, 1 . 0 = 0 and 1 . 1 = 1 are the truth table of the AND gate."
      ],
      [
       "False",
       "The four multiplication rules match the AND gate in every row, so the sentence is right."
      ]
     ],
     "a": 0,
     "src": "Book Chapter 3, True/False 3"
    },
    {
     "q": "The complement of 0 is 0 itself.",
     "o": [
      [
       "True",
       "The complement is the inverse, so it can never equal the value itself: an inverter with 0 at its input gives 1."
      ],
      [
       "False",
       "Correct. The complement of 0 is 1, and the complement of 1 is 0 (axiom A2)."
      ]
     ],
     "a": 1,
     "src": "Book Chapter 3, True/False 5"
    },
    {
     "q": "The Boolean expression A + B + C is",
     "o": [
      [
       "a sum term",
       "Correct. It is a sum of literals made by OR operations with no AND operation."
      ],
      [
       "a literal term",
       "A literal is one variable or its complement. Here there are three literals added together."
      ],
      [
       "an inverse term",
       "Nothing in the expression is complemented: there is no bar over A, B or C."
      ],
      [
       "a product term",
       "A product term is made by AND operations, such as ABC. The plus signs here are ORs."
      ]
     ],
     "a": 0,
     "src": "Book Chapter 3, Choose 2"
    },
    {
     "q": "The domain of the expression AB'CD + AB' + C'D + B is",
     "o": [
      [
       "A and D",
       "These are only two of the variables. B and C appear in the expression too."
      ],
      [
       "B only",
       "B is the last term alone, but the domain counts every variable of the whole expression."
      ],
      [
       "A, B, C, and D",
       "Correct. The domain is the set of all variables that appear, with or without a bar."
      ],
      [
       "none of these",
       "One of the choices lists exactly the four variables that appear, so this cannot be the answer."
      ]
     ],
     "a": 2,
     "src": "Book Chapter 3, Choose 4"
    },
    {
     "q": "According to the commutative law of multiplication,",
     "o": [
      [
       "AB = BA",
       "Correct. The order in which the variables are ANDed makes no difference."
      ],
      [
       "A = AA",
       "This is rule 7: a variable ANDed with itself equals the variable. No order is changed."
      ],
      [
       "(AB)C = A(BC)",
       "This is the associative law of multiplication: the grouping changes, not the order."
      ],
      [
       "A0 = A",
       "This is not even true: A . 0 = 0 (rule 3). It equals A only when A is 0."
      ]
     ],
     "a": 0,
     "src": "Book Chapter 3, Choose 6"
    },
    {
     "q": "According to the distributive law,",
     "o": [
      [
       "A(BC) = ABC",
       "This only removes brackets in a chain of ANDs, which is the associative law."
      ],
      [
       "A(A + 1) = A",
       "This is true, but it comes from rules 2 and 4 (A + 1 = 1 and A . 1 = A), it is not a statement of the law."
      ],
      [
       "A + AB = A",
       "This is rule 10. The distributive law is used to prove it, but it is not the law itself."
      ],
      [
       "A(B + C) = AB + AC",
       "Correct. A is ANDed with each variable of the bracket and the products are ORed."
      ]
     ],
     "a": 3,
     "src": "Book Chapter 3, Choose 7"
    },
    {
     "q": "Which of the following rules states that if one input of an AND gate is always 1, the output is equal to the other input?",
     "o": [
      [
       "A + 1 = 1",
       "This is an OR gate with one input at 1; its output is always 1."
      ],
      [
       "A . 1 = A",
       "Correct. Rule 4: with one input at 1 the AND gate passes the other input."
      ],
      [
       "A . A = A",
       "This is an AND gate with the same variable on both inputs, no input is fixed at 1."
      ],
      [
       "A + A = A",
       "This is an OR gate with the same variable on both inputs, not an AND gate with a 1."
      ]
     ],
     "a": 1,
     "src": "Book Chapter 3, Choose 9"
    },
    {
     "q": "According to DeMorgan's theorems, the complement of a product of variables is equal to",
     "o": [
      [
       "the complement of the sum",
       "(A + B)' is NOR, while the complement of a product is NAND. They differ when A = 0 and B = 1."
      ],
      [
       "the product of the complements",
       "This belongs to the second theorem: it equals the complement of a sum, not of a product."
      ],
      [
       "the sum of the complements",
       "Correct. First theorem: (XY)' = X' + Y'."
      ],
      [
       "the sum of the variables",
       "The bars are lost here. (XY)' = X' + Y', and X + Y without bars is the plain OR."
      ]
     ],
     "a": 2,
     "src": "Book Chapter 3, Choose 10"
    },
    {
     "q": "Applying DeMorgan's theorems to ((A + B + C)D)' gives",
     "o": [
      [
       "A'B'C'D'",
       "The outer bar covers a product, so the sign before D' must become +, not stay a product."
      ],
      [
       "A' + B' + C' + D'",
       "(A + B + C)' is A'B'C', a product. Here its plus signs were not changed."
      ],
      [
       "(A' + B' + C')D'",
       "Both signs were left as they were. Breaking a bar must change the sign under it."
      ],
      [
       "A'B'C' + D'",
       "Correct. (A + B + C)' + D' first, then (A + B + C)' = A'B'C'."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "The simplest form of AB + A(B + C) + B(B + C) is",
     "o": [
      [
       "B + AC",
       "Correct. After the distributive law, B absorbs AB and BC, and AC stays."
      ],
      [
       "A + BC",
       "At A = 1, B = 0, C = 0 this gives 1 but the original gives 0. A and B were exchanged."
      ],
      [
       "AB + AC + BC",
       "The term BB = B was lost. At B = 1 alone the original is 1 and this is 0."
      ],
      [
       "B(A + C)",
       "At A = 1, B = 0, C = 1 the original is 1 (from AC) but this is 0."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "Which circuit is equivalent to a NOR gate?",
     "o": [
      [
       "An OR gate with inverted inputs (negative-OR)",
       "Negative-OR gives X' + Y', which is the NAND gate by the first theorem."
      ],
      [
       "An AND gate with inverted inputs (negative-AND)",
       "Correct. Second theorem: (X + Y)' = X'Y'."
      ],
      [
       "An AND gate followed by an inverter",
       "That is the NAND gate, (XY)'. NOR has an OR before the inverter."
      ],
      [
       "An OR gate followed by two inverters",
       "Two inverters cancel (rule 9), so the output is X + Y, the plain OR."
      ]
     ],
     "a": 1
    },
    {
     "q": "Simplify F = XY' + XY + X'Y.",
     "o": [
      [
       "X + Y",
       "Correct. X(Y' + Y) + X'Y = X + X'Y = X + Y by rules 6 and 11."
      ],
      [
       "X",
       "The term X'Y was dropped. At X = 0, Y = 1 the function is 1."
      ],
      [
       "XY",
       "At X = 1, Y = 0 the first term makes F = 1, but XY is 0."
      ],
      [
       "1",
       "At X = 0, Y = 0 all three terms are 0, so F is not always 1."
      ]
     ],
     "a": 0
    },
    {
     "q": "Simplify (A + B)(A + B').",
     "o": [
      [
       "A + B",
       "This keeps only the first factor. At A = 0, B = 1 the second factor is 0, so the product is 0."
      ],
      [
       "AB",
       "At A = 1, B = 0 both factors are 1, but AB is 0."
      ],
      [
       "1",
       "At A = 0, B = 0 the first factor is 0, so the result cannot always be 1."
      ],
      [
       "A",
       "Correct. By rule 12 it is A + BB' = A + 0 = A (combining, T10')."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the complement of F = A'B + C?",
     "o": [
      [
       "(A + B')C'",
       "Correct. DeMorgan twice: (A'B + C)' = (A'B)'C' = (A + B')C'."
      ],
      [
       "A + B' + C'",
       "The plus before C was not changed. The complement of a sum must be a product."
      ],
      [
       "AB'C'",
       "(A'B)' is A + B', a sum. Here it was written as a product."
      ],
      [
       "(A' + B)C'",
       "The sign changed but the bars did not: A' must become A and B must become B'."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which values make A' + B + C' equal to 0?",
     "o": [
      [
       "A = 0, B = 1, C = 0",
       "Each literal is 1 here. These values are for a product term equal to 1, not for a sum equal to 0."
      ],
      [
       "A = 0, B = 0, C = 0",
       "The bars were ignored: A' = 1 and C' = 1, so the sum is 1."
      ],
      [
       "A = 1, B = 0, C = 1",
       "Correct. A' = 0, B = 0, C' = 0, so 0 + 0 + 0 = 0."
      ],
      [
       "A = 1, B = 1, C = 1",
       "B = 1 makes the sum 1, because one literal equal to 1 is enough."
      ]
     ],
     "a": 2
    },
    {
     "q": "By the consensus theorem, which term is redundant in AB + A'C + BC?",
     "o": [
      [
       "AB",
       "Without AB the output at A = 1, B = 1, C = 0 would change from 1 to 0."
      ],
      [
       "BC",
       "Correct. If B = C = 1, then AB is 1 when A = 1 and A'C is 1 when A = 0."
      ],
      [
       "A'C",
       "Without A'C the output at A = 0, B = 0, C = 1 would change from 1 to 0."
      ],
      [
       "no term is redundant",
       "One term can go: T11 says BC + B'D + CD = BC + B'D, and this is the same pattern."
      ]
     ],
     "a": 1
    },
    {
     "q": "The Boolean expression A+AB simplifies to:",
     "o": [
      [
       "AB",
       "AB is only the second term. With A = 1, B = 0 the expression is 1 but AB is 0."
      ],
      [
       "A",
       "Correct. Rule 10: A + AB = A(1 + B) = A . 1 = A (L4, Rules of Boolean algebra)."
      ],
      [
       "B",
       "B is wrong: with A = 1, B = 0 the expression is 1 but B is 0."
      ],
      [
       "A + B",
       "A + B is the result of rule 11, A + A'B, not of A + AB."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "What is the complement of the Boolean expression A + B?",
     "o": [
      [
       "A'+B'",
       "A' + B' is the complement of the product AB, the first theorem."
      ],
      [
       "A'B'",
       "Correct. DeMorgan's second theorem: (A + B)' = A' . B' (L4, DeMorgan's theorems)."
      ],
      [
       "A + B",
       "A + B is the expression itself, not its complement."
      ],
      [
       "AB",
       "AB only changes the operation and forgets to complement each variable."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "DeMorgan’s first theorem is stated, the complement of a product of variables is equal to the sum of the complements of the variables.",
     "o": [
      [
       "True",
       "Correct. This is DeMorgan's first theorem: (XY)' = X' + Y' (L4, DeMorgan's theorems; course book, Chapter 3 exercises)."
      ],
      [
       "False",
       "False has no support: the sentence is the first theorem itself, (XY)' = X' + Y' (L4)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "The values of A, B, C and D that make the sum term A + B' + C + D' equal to 0:",
     "o": [
      [
       "A=1, B=1, C=0, D=1",
       "A = 1 makes the first literal 1, so the sum is 1."
      ],
      [
       "A=1, B=1, C=0, D=0",
       "A = 1 makes the first literal 1, and D = 0 makes D' = 1, so the sum is 1."
      ],
      [
       "A=0, B=1, C=1, D=1",
       "C = 1 makes the third literal 1, so the sum is 1."
      ],
      [
       "A=0, B=1, C=0, D=1",
       "Correct. A sum term is 0 only if every literal is 0: A = 0, B' = 0 so B = 1, C = 0, D' = 0 so D = 1 (L4, sum term example)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 Second term, Exam 2022/23 Second term"
    },
    {
     "q": "The values of A, B, C and D that make the product term A' . B . C' . D equal to 1:",
     "o": [
      [
       "A=1, B=1, C=0, D=1",
       "A = 1 makes A' = 0, so the whole product is 0."
      ],
      [
       "A=1, B=1, C=0, D=0",
       "A = 1 makes A' = 0, and D = 0 as well, so the product is 0."
      ],
      [
       "A=0, B=1, C=1, D=1",
       "C = 1 makes C' = 0, so the whole product is 0."
      ],
      [
       "A=0, B=1, C=0, D=1",
       "Correct. A product term is 1 only if every literal is 1: A' = 1 so A = 0, B = 1, C' = 1 so C = 0, D = 1 (L4, product term example)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 First term, first level"
    },
    {
     "q": "When a Boolean variable is multiplied by its complement, the result is the variable.",
     "o": [
      [
       "True",
       "The product that gives the variable back is A . A = A (rule 7); with the complement one of the two inputs is always 0 (L4)."
      ],
      [
       "False",
       "Correct. Rule 8: A . A' = 0. The result is always 0, not the variable (L4, Rules of Boolean algebra)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 First term"
    },
    {
     "q": "Which one of the following is not a valid rule of Boolean algebra?",
     "o": [
      [
       "A+1=1",
       "A + 1 = 1 is rule 2, valid: one input of the OR is always 1."
      ],
      [
       "A.1=1",
       "Correct. Rule 4 is A . 1 = A, not 1: when A = 0 the product 0 . 1 = 0 (L4, Rules of Boolean algebra)."
      ],
      [
       "AA=A",
       "AA = A is rule 7, valid: 0 . 0 = 0 and 1 . 1 = 1."
      ],
      [
       "A+0=A",
       "A + 0 = A is rule 1, valid: adding 0 changes nothing."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 First term"
    },
    {
     "q": "“The complement of a product of variables is equal to the sum of the complements of each variable” is a statement of DeMorgan’s theorem.",
     "o": [
      [
       "True",
       "Correct. This is DeMorgan's first theorem: (XY)' = X' + Y' (L4, DeMorgan's theorems; course book, Chapter 3 exercises)."
      ],
      [
       "False",
       "False has no support: the sentence is the first theorem itself, (XY)' = X' + Y' (L4)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer course, Exam 2022/23 First term"
    },
    {
     "q": "The Boolean expression X= (A+B) (C+D) represented:",
     "o": [
      [
       "Two ORs ANDed together",
       "Correct. A + B and C + D are two OR operations, and their outputs are multiplied (ANDed): a product-of-sums form (L4; L5, POS form)."
      ],
      [
       "Two ANDs ORed together",
       "Two ANDs ORed together is AB + CD, a sum-of-products form."
      ],
      [
       "4-input AND gate",
       "A 4-input AND gate gives ABCD, with no plus sign."
      ],
      [
       "4-input OR gate",
       "A 4-input OR gate gives A + B + C + D, with no multiplication."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer course, Exam 2022/23 First term"
    },
    {
     "q": "The values of A, B, C and D that make the sum term A . B' . C . D' equal to 1:",
     "o": [
      [
       "A=0, B=1, C=0, D=1",
       "A = 0 makes the product 0; here every literal is in fact 0."
      ],
      [
       "A=1, B=0, C=1, D=0",
       "Correct. It is really a product term. It is 1 only if every literal is 1: A = 1, B' = 1 so B = 0, C = 1, D' = 1 so D = 0 (L4, product term example)."
      ],
      [
       "A=0, B=1, C=1, D=1",
       "A = 0 makes the product 0, and B' and D' are 0 too."
      ],
      [
       "A=0, B=0, C=0, D=1",
       "A = 0 and C = 0 make the product 0, whatever B is."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer course"
    },
    {
     "q": "“The complement of a sum of variables is equal to the product of the complements of the variables.” is a statement of DeMorgan’s theorem.",
     "o": [
      [
       "True",
       "Correct. This is DeMorgan's second theorem: (X + Y)' = X' . Y' (L4, DeMorgan's theorems)."
      ],
      [
       "False",
       "False has no support: the sentence is copied from the slide of the second theorem, (X + Y)' = X'Y' (L4)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second term"
    },
    {
     "q": "According to the associative law of addition,",
     "o": [
      [
       "A + B = B + A",
       "Changing the order of the variables is the commutative law of addition."
      ],
      [
       "A = A + A",
       "A + A = A is rule 5, not one of the laws."
      ],
      [
       "(A + B) + C = A + (B + C)",
       "Correct. The associative law of addition is about the grouping: A + (B + C) = (A + B) + C (L4, Laws of Boolean algebra)."
      ],
      [
       "A + 0 = A",
       "A + 0 = A is rule 1, not one of the laws."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 First term, English program"
    }
   ]
  },
  {
   "n": 5,
   "title": "SOP, POS and Karnaugh Maps",
   "notes": [
    {
     "h": "Standard forms, and the sum-of-products (SOP) form",
     "pts": [
      "All Boolean expressions can be converted into either of <b>two standard forms</b>: the <b>sum-of-products form</b> or the <b>product-of-sums form</b>. Standardization makes the evaluation, simplification, and implementation of Boolean expressions much more systematic and easier.",
      "A <b>product term</b> consists of the product (Boolean multiplication) of literals (variables or their complements). When two or more product terms are <b>summed</b> by Boolean addition, the resulting expression is a <b>sum-of-products (SOP)</b>.",
      "<b>Examples of the slide:</b><br>AB + ABC<br>ABC + CDE + B'CD'<br>A'B + A'BC' + AC",
      "<b>Two details from the book:</b> an SOP expression can contain a single-variable term, as in A + A'B'C + BCD'. A single overbar cannot extend over more than one variable: A'B'C' is allowed, (ABC)' is not.",
      "<b>AND/OR implementation of an SOP expression</b> simply requires ORing the outputs of two or more AND gates. The number of AND gates is equal to the number of product terms, and their outputs connect to the inputs of an OR gate.",
      "<b>Figure, X = AB + BCD + AC:</b> three AND gates with inputs (A, B), (B, C, D) and (A, C); their outputs enter one 3-input OR gate. The output X of the OR gate equals the SOP expression.",
      "<b>Complements need inverters.</b> X = A'B + ABC has two AND gates, one OR gate and <b>one</b> inverter, because only A appears with a bar (Exam First term 2022/23, English program).",
      "<b>NAND/NAND (book):</b> the same SOP can be built with NAND gates only. The first level of NANDs feeds a NAND that acts as a negative-OR; the inversions cancel and the result is an AND/OR circuit."
     ],
     "fig": [
      "lo-andor"
     ],
     "figAt": {
      "lo-andor": 5
     },
     "figH": {
      "lo-andor": "SOP, POS and NAND/NAND: watch the gates"
     }
    },
    {
     "h": "The product-of-sums (POS) form",
     "pts": [
      "A <b>sum term</b> consists of the sum (Boolean addition) of literals. When two or more sum terms are <b>multiplied</b>, the resulting expression is a <b>product-of-sums (POS)</b>.",
      "<b>Examples of the slide:</b><br>(A' + B)(A + B' + C)<br>(A' + B' + C')(C + D' + E)(B' + C + D)<br>(A + B)(A + B' + C)(A' + C)",
      "A POS expression can contain a single-variable term, as in A'(A + B' + C)(B' + C' + D). One bar cannot cover more than one variable: A' + B' + C' is allowed, (A + B + C)' is not.",
      "<b>OR/AND implementation of a POS expression</b> simply requires ANDing the outputs of two or more OR gates. The number of OR gates is equal to the number of sum terms, and their outputs connect to the inputs of an AND gate.",
      "<b>Figure, X = (A + B)(B + C + D)(A + C):</b> three OR gates with inputs (A, B), (B, C, D) and (A, C); their outputs enter one 3-input AND gate whose output is X.",
      "<b>When is each one 1 or 0?</b> An SOP expression is equal to 1 only if one or more of the product terms is equal to 1. A POS expression is equal to 0 only if one or more of the sum terms is equal to 0."
     ]
    },
    {
     "h": "Converting to SOP, and to the standard (full) forms",
     "pts": [
      "<b>Any expression to SOP:</b> use DeMorgan and the distributive law. A(B + CD) = AB + ACD. Book Example 3-12:<br>(a) AB + B(CD + EF) = AB + BCD + BEF<br>(b) (A + B)(B + C + D) = AB + AC + AD + BB + BC + BD<br>(c) ((A + B)' + C)' = (A + B)C' = AC' + BC'",
      "<b>Standard SOP:</b> all the variables in the domain appear in each product term, for example AB'CD + A'B'CD' + ABC'D'. <b>Standard POS:</b> all the variables in the domain appear in each sum term.",
      "<b>To standard SOP, use rule 6 (A + A' = 1).</b> Step 1: multiply each nonstandard product term by (missing variable + its complement). Step 2: repeat until every term contains all variables. The number of product terms is doubled for each missing variable.",
      "<b>Book Example 3-13:</b> AB'C + A'B' + ABC'D, domain A, B, C, D.<br>AB'C = AB'C(D + D') = AB'CD + AB'CD'<br>A'B' = A'B'CD + A'B'CD' + A'B'C'D + A'B'C'D'<br>ABC'D is already standard, so there are 2 + 4 + 1 = 7 terms.",
      "<b>To standard POS, use rule 8 (A . A' = 0).</b> Step 1: add (missing variable . its complement) to each nonstandard sum term. Step 2: apply rule 12, A + BC = (A + B)(A + C). Step 3: repeat until every sum term contains all variables.",
      "<b>Book Example 3-15:</b> (A + B' + C)(B' + C + D')(A + B' + C' + D).<br>A + B' + C = (A + B' + C + D)(A + B' + C + D')<br>B' + C + D' = (A + B' + C + D')(A' + B' + C + D')<br>The third is already standard. The repeated term A + B' + C + D' may be written once (rule 7).",
      "<b>Binary value of a term.</b> A standard product term is 1 for only one combination: AB'CD' is 1010 (decimal ten). A standard sum term is 0 for only one combination: A + B' + C + D' is 0101 (decimal 5)."
     ]
    },
    {
     "h": "From an expression to a truth table",
     "pts": [
      "<b>From a standard SOP.</b> List all input combinations (2<sup>n</sup> rows: 4, 8 or 16). Find the binary value that makes each product term 1, put a <b>1</b> in the output there, and put 0 in all the remaining rows.",
      "<b>Lecture example:</b> A'B'C + AB'C' + ABC. The values are A'B'C: 001; AB'C': 100; ABC: 111. So X = 1 in rows 1, 4 and 7 (column X in the table).",
      "<b>From a standard POS.</b> Find the binary value that makes each sum term 0, put a <b>0</b> in the output there, and put 1 in all the remaining rows.",
      "<b>Lecture example:</b> (A + B + C)(A + B' + C)(A + B' + C')(A' + B + C')(A' + B' + C). The values are A + B + C: 000; A + B' + C: 010; A + B' + C': 011; A' + B + C': 101; A' + B' + C: 110. The remaining rows 001, 100 and 111 are 1.",
      "<b>The two examples have the same truth table</b>, so the SOP expression and the POS expression are equivalent.",
      "<b>If the expression is not standard,</b> convert it first, or simply fill every row where the short term is 1: A'B gives 1 in rows 010 and 011."
     ],
     "table": [
      [
       "A",
       "B",
       "C",
       "X",
       "Product term (X = 1)",
       "Sum term (X = 0)"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "",
       "A + B + C"
      ],
      [
       "0",
       "0",
       "1",
       "1",
       "A'B'C",
       ""
      ],
      [
       "0",
       "1",
       "0",
       "0",
       "",
       "A + B' + C"
      ],
      [
       "0",
       "1",
       "1",
       "0",
       "",
       "A + B' + C'"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "AB'C'",
       ""
      ],
      [
       "1",
       "0",
       "1",
       "0",
       "",
       "A' + B + C'"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "",
       "A' + B' + C"
      ],
      [
       "1",
       "1",
       "1",
       "1",
       "ABC",
       ""
      ]
     ]
    },
    {
     "h": "Minterms, maxterms, sigma and pi; from a truth table to SOP and POS",
     "pts": [
      "<b>SOP form:</b> all equations can be written in SOP form. Each row has a <b>minterm</b>. A minterm is a product (AND) of literals. Each minterm is TRUE for that row (and only that row). Form the function by ORing the minterms where the output is TRUE.",
      "<b>POS form:</b> all Boolean equations can be written in POS form. Each row has a <b>maxterm</b>. A maxterm is a sum (OR) of literals. Each maxterm is FALSE for that row (and only that row). Form the function by ANDing the maxterms for which the output is FALSE.",
      "<b>How to write them.</b> Minterm: 1 gives the variable, 0 gives the complement (row 01 gives A'B). Maxterm: the opposite, 0 gives the variable, 1 gives the complement (row 01 gives A + B').",
      "<b>Slide example</b> (outputs 0, 1, 0, 1 for rows 0 to 3):<br>Y = F(A, B) = A'B + AB = Σ(1, 3)<br>Y = F(A, B) = (A + B)(A' + B) = Π(0, 2)<br>Σ lists the rows with 1, Π lists the rows with 0. Both equal B.",
      "<b>Lecture example, 3 inputs.</b> The output is 1 for 011, 100, 110 and 111, and 0 for 000, 001, 010 and 101.<br>Standard SOP: X = A'BC + AB'C' + ABC' + ABC = Σ(3, 4, 6, 7)<br>Standard POS: X = (A + B + C)(A + B + C')(A + B' + C)(A' + B + C') = Π(0, 1, 2, 5)",
      "<b>Standard SOP to standard POS:</b> (1) write the binary numbers of the product terms, (2) find the numbers that are not included, (3) write a sum term for each of them. Book Example 3-17: A'B'C' + A'BC' + A'BC + AB'C + ABC is 000, 010, 011, 101, 111. Missing: 001, 100, 110. So the POS is (A + B + C')(A' + B + C)(A' + B' + C)."
     ],
     "table": [
      [
       "Row",
       "A",
       "B",
       "Y",
       "Minterm",
       "Name",
       "Maxterm",
       "Name"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "A'B'",
       "m0",
       "A + B",
       "M0"
      ],
      [
       "1",
       "0",
       "1",
       "1",
       "A'B",
       "m1",
       "A + B'",
       "M1"
      ],
      [
       "2",
       "1",
       "0",
       "0",
       "AB'",
       "m2",
       "A' + B",
       "M2"
      ],
      [
       "3",
       "1",
       "1",
       "1",
       "AB",
       "m3",
       "A' + B'",
       "M3"
      ]
     ],
     "fig": [
      "lo-minmax"
     ],
     "figAt": {
      "lo-minmax": 2
     },
     "figH": {
      "lo-minmax": "Change the output column: both forms rewrite themselves"
     }
    },
    {
     "h": "The Karnaugh map: cells, Gray code order, adjacency",
     "pts": [
      "A <b>Karnaugh map</b> provides a systematic method for simplifying Boolean expressions graphically and, if properly used, will produce the simplest SOP or POS expression possible, known as the <b>minimum expression</b>.",
      "It is similar to a truth table because it presents all of the possible values of input variables and the resulting output for each value. Instead of columns and rows, it is an array of <b>cells</b> in which each cell represents a binary value of the input variables.",
      "<b>Number of cells</b> = the total number of possible input variable combinations = 2<sup>n</sup>: 3 variables give 8 cells (not six), 4 variables give 16. K-maps can be used for expressions with two, three, four, and five variables.",
      "<b>Gray code order.</b> The rows and columns are numbered <b>00, 01, 11, 10</b>, not 00, 01, 10, 11, so that only one variable changes between neighbours. Cell numbers with AB on the side and CD on top:<pre>AB\\CD 00  01  11  10\n00    0   1   3   2\n01    4   5   7   6\n11    12  13  15  14\n10    8   9   11  10</pre>For three variables with A on the side:<pre>A\\BC  00  01  11  10\n0     0   1   3   2\n1     4   5   7   6</pre>",
      "<b>The layout is your choice.</b> The slides draw the 3-variable map with AB on the side and C on top, and in the examples with AB on top. Any layout gives the same answer if the labels are in Gray code and each 1 goes to its own cell.",
      "<b>Adjacency:</b> each cell differs by only one variable from an adjacent cell. A cell is adjacent to the cells immediately next to it on any of its four sides. A cell is <b>not</b> adjacent to the cells that diagonally touch any of its corners.",
      "<b>Wrap-around adjacency:</b> the cells in the top row are adjacent to the corresponding cells in the bottom row, and the cells in the outer left column are adjacent to the corresponding cells in the outer right column. So the four corners 0, 2, 8 and 10 form one group (B'D').",
      "<b>Book check:</b> in the 3-variable map, cell 010 is adjacent to 000, 011 and 110. It is not adjacent to 001, 111, 100 or 101."
     ],
     "fig": [
      "lo-fillmap",
      "lo-adjacent"
     ],
     "figAt": {
      "lo-fillmap": 4,
      "lo-adjacent": 6
     },
     "figH": {
      "lo-fillmap": "Fill the map, term by term",
      "lo-adjacent": "Tap a cell: who are its neighbours?"
     }
    },
    {
     "h": "K-map rules, group sizes, and reading a group",
     "pts": [
      "<b>The four rules of the slide:</b><br>(1) Every 1 must be circled at least once.<br>(2) Each circle must span a power of 2 (i.e. 1, 2, 4) squares in each direction.<br>(3) Each circle must be as large as possible.<br>(4) A circle may wrap around the edges.",
      "<b>The book adds:</b> a group contains 1, 2, 4, 8 or 16 cells. A 1 already in a group can be used again in another group, as long as the overlapping groups include noncommon 1s. The goal is to maximize the size of the groups and to minimize the number of groups.",
      "<b>Reading a group:</b> keep the variables that have <b>one form only</b> inside the group (always 1: write A; always 0: write A'). Variables that change are eliminated; the book calls them contradictory variables. This is BC + BC' = B done by eye.",
      "<b>Bigger group, shorter term:</b> each doubling removes one variable. In a 4-variable map a 2-variable product term comes from a 4-cell group of 1s.",
      "<b>Order of work:</b> first circle the 1s that have only one possible largest group (they are forced), then cover the 1s that are left with the fewest groups, then OR the terms."
     ],
     "table": [
      [
       "Cells in the group",
       "3-variable map",
       "4-variable map"
      ],
      [
       "1",
       "3-variable term",
       "4-variable term"
      ],
      [
       "2",
       "2-variable term",
       "3-variable term"
      ],
      [
       "4",
       "1-variable term",
       "2-variable term"
      ],
      [
       "8",
       "the expression is 1",
       "1-variable term"
      ],
      [
       "16",
       "not possible",
       "the expression is 1"
      ]
     ]
    },
    {
     "h": "K-map examples with 3 and 4 inputs",
     "pts": [
      "<b>Slide example, 3 inputs.</b> The K-map on the slide has 1s in cells 010, 011 and 110:<pre>C\\AB  00  01  11  10\n0     0   1   1   0\n1     0   1   0   0</pre>Group 010, 011 (C changes): A'B. Group 010, 110 (A changes): BC'. So <b>Y = A'B + BC'</b>.",
      "<b>Slide error ‡:</b> the truth table printed beside this map puts the third 1 in row <b>111</b>, not 110. The map and the answer belong to 110. For the table as printed, Σ(2, 3, 7), the answer would be A'B + BC.",
      "<b>Slide example, 4 inputs:</b> Y = Σ(0, 2, 3, 5, 6, 7, 8, 9, 10). With AB on top and CD on the side, as in the slide:<pre>CD\\AB 00  01  11  10\n00    1   0   0   1\n01    0   1   0   1\n11    1   1   0   0\n10    1   1   0   1</pre>",
      "Its groups: cells 2, 3, 6, 7 give A'C. The four corners 0, 2, 8, 10 give B'D'. Cells 5, 7 give A'BD. Cells 8, 9 give AB'C'.<br><b>Y = A'C + A'BD + AB'C' + B'D'</b>",
      "<b>Book Example 3-24:</b><pre>AB\\CD 00  01  11  10\n00    0   0   1   1\n01    1   1   1   1\n11    1   1   1   1\n10    0   1   0   0</pre>The two middle rows (8 cells): B. Cells 2, 3, 6, 7: A'C. Cells 9, 13: AC'D. <b>Y = B + A'C + AC'D</b>.",
      "<b>Book Example 3-26:</b> AB'C + A'BC + A'B'C + A'B'C' + AB'C' = Σ(0, 1, 3, 4, 5). The four cells with B = 0 (0, 1, 4, 5) give B'; cells 1, 3 give A'C. <b>Y = B' + A'C</b>.",
      "<b>Book Example 3-27, a term that is not standard:</b> B'C'D' + A'BC'D' + ABC'D' + A'B'CD + AB'CD + A'B'CD' + A'BCD' + ABCD' + AB'CD'. First expand B'C'D' into AB'C'D' and A'B'C'D'.<pre>AB\\CD 00  01  11  10\n00    1   0   1   1\n01    1   0   0   1\n11    1   0   0   1\n10    1   0   1   1</pre>The two outer columns (8 cells, wrap-around): D'. Cells 2, 3, 10, 11 (top and bottom rows): B'C. <b>Y = D' + B'C</b>.",
      "<b>More maps of the book (Example 3-25):</b> Σ(0, 3, 6, 7) = AB + BC + A'B'C'. Σ(0, 1, 2, 4, 5, 7) = B' + A'C' + AC. With four variables, Σ(0, 1, 4, 5, 6, 7, 9, 11) = A'B + A'C' + AB'D."
     ],
     "fig": [
      "lo-groupit"
     ],
     "figAt": {
      "lo-groupit": 3
     },
     "figH": {
      "lo-groupit": "Circle the groups yourself"
     }
    },
    {
     "h": "Don't care conditions",
     "pts": [
      "Sometimes some input combinations are not allowed or never occur, for example the six invalid BCD codes 1010, 1011, 1100, 1101, 1110 and 1111. Their output does not matter: put an <b>X</b> in the cell.",
      "<b>Rule:</b> when grouping the 1s, the Xs can be treated as 1s to make a larger grouping, or as 0s if they cannot be used to advantage. Every 1 must be covered; an X need not be. Never make a group of X cells only.",
      "<b>Slide example:</b> 1s in 0, 2, 3, 6, 7, 8, 9; X in 5, 10, 11, 12, 13, 14, 15. With AB on top:<pre>CD\\AB 00  01  11  10\n00    1   0   X   1\n01    0   X   X   1\n11    1   1   X   X\n10    1   1   X   X</pre>",
      "Its groups: the two columns with A = 1 (8 cells) give A. The two rows with C = 1 (8 cells) give C. The four corners give B'D'. <b>Y = A + B'D' + C</b>. The X in cell 5 is not used, so it counts as 0.",
      "<b>Book, BCD code for 7, 8 or 9:</b> without don't cares Y = AB'C' + A'BCD; with don't cares <b>Y = A + BCD</b>. This shows the advantage of using them.",
      "<b>Book Example 3-28, segment a of the 7-segment display</b> (on for 0, 2, 3, 5, 6, 7, 8, 9):<pre>AB\\CD 00  01  11  10\n00    1   0   1   1\n01    0   1   1   1\n11    X   X   X   X\n10    1   1   X   X</pre><b>a = A + C + BD + B'D'</b>.",
      "<b>Segment G</b> (the middle bar; on for 2, 3, 4, 5, 6, 8, 9) came in the exam (First term 2022/23): G = a + bc' + b'c + cd', and bd' in place of cd' is equally right."
     ],
     "fig": [
      "lo-dontcare"
     ],
     "figAt": {
      "lo-dontcare": 5
     },
     "figH": {
      "lo-dontcare": "Use the X only when it helps"
     }
    },
    {
     "h": "Minimum POS from the K-map",
     "pts": [
      "The process is the same as for SOP, except that you <b>group the 0s</b>. Each group of 0s gives a sum term. The rules for grouping are the same.",
      "<b>Reading a group of 0s:</b> a variable that is always 0 is written without a bar, a variable that is always 1 is written with a bar (the opposite of SOP). For the sum term A + B' + C, a 0 goes in cell 010.",
      "<b>Book Example 3-30:</b> (A + B + C)(A + B + C')(A + B' + C)(A + B' + C')(A' + B' + C) has 0s in 0, 1, 2, 3, 6:<pre>A\\BC  00  01  11  10\n0     0   0   0   0\n1     1   1   1   0</pre>The whole row A = 0 gives A. Cells 2, 6 give B' + C. <b>Minimum POS = A(B' + C)</b>. Grouping the 1s gives the minimum SOP, AC + AB', and AC + AB' = A(B' + C).",
      "<b>Book Example 3-31:</b> (B + C + D)(A + B + C' + D)(A' + B + C + D')(A + B' + C + D)(A' + B' + C + D) has 0s in 0, 2, 4, 8, 9, 12. The column CD = 00 gives C + D, cells 0, 2 give A + B + D, cells 8, 9 give A' + B + C. <b>(C + D)(A + B + D)(A' + B + C)</b>.",
      "<b>Converting between POS and SOP:</b> the cells that do not contain 0s contain 1s, and the reverse. So one map gives both minimum forms, and you can choose the one that needs fewer gates.",
      "<b>Book Example 3-32:</b> 0s in 1, 2, 3, 4, 9, 12.<pre>AB\\CD 00  01  11  10\n00    1   0   0   0\n01    0   1   1   1\n11    0   1   1   1\n10    1   0   1   1</pre>Minimum POS: <b>(A + B + C')(B' + C + D)(B + C + D')</b>. Minimum SOP: <b>AC + BC + BD + B'C'D'</b>. The bars under figure (a) of the book are misplaced; the labels on its map are right ‡."
     ],
     "fig": [
      "lo-zeros"
     ],
     "figAt": {
      "lo-zeros": 5
     },
     "figH": {
      "lo-zeros": "Group the zeros: minimum POS"
     }
    },
    {
     "h": "From function to circuit: drawing rules and the voting machine",
     "pts": [
      "<b>The logic function can be represented by one of the following ways:</b> (1) Boolean expression. (2) Truth table. (3) Logic diagram.",
      "<b>Circuit schematics rules:</b> inputs on the left (or top); outputs on the right (or bottom); gates flow from left to right; straight wires are best; wires always connect at a T junction; a dot where wires cross indicates a connection between the wires; wires crossing without a dot make no connection.",
      "<b>Two-level logic: ANDs followed by ORs.</b> Slide example Y = A'B'C' + AB'C' + AB'C: three inverters make A', B', C'; three 3-input AND gates make the minterms; one 3-input OR gate gives Y.",
      "<b>Voting machine (slides and Examples sheet 1).</b> Design a voting machine that accepts three inputs A, B and C. The circuit is to obtain 1 when a majority of the inputs are 1's.<br><b>Step 1, truth table:</b> the table above, output 1 for 011, 101, 110, 111.",
      "<b>Step 2, logic function:</b> Y = A'BC + AB'C + ABC' + ABC = Σ(3, 5, 6, 7). The direct circuit has 3 inverters, 4 AND gates and 1 OR gate (gates 1 to 8 in the figure).",
      "<b>Step 3, minimizing the logic function:</b> Y = BC(A + A') + AC(B + B') + AB(C + C') = <b>BC + AC + AB</b>. The term ABC is used three times, which rule 5 allows. The K-map gives the same:<pre>A\\BC  00  01  11  10\n0     0   0   1   0\n1     0   1   1   1</pre>",
      "<b>Step 4, realization of the switching function:</b> three 2-input AND gates (BC, AC, AB) and one 3-input OR gate: 4 gates in place of 8, and no inverters. (The slide labels BC, AC and AB as \"minterm\"; they are product terms, since a minterm contains all the variables ‡.)"
     ],
     "table": [
      [
       "A",
       "B",
       "C",
       "Output",
       "Minterm",
       "Maxterm"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "A'B'C'",
       "A + B + C"
      ],
      [
       "0",
       "0",
       "1",
       "0",
       "A'B'C",
       "A + B + C'"
      ],
      [
       "0",
       "1",
       "0",
       "0",
       "A'BC'",
       "A + B' + C"
      ],
      [
       "0",
       "1",
       "1",
       "1",
       "A'BC",
       "A + B' + C'"
      ],
      [
       "1",
       "0",
       "0",
       "0",
       "AB'C'",
       "A' + B + C"
      ],
      [
       "1",
       "0",
       "1",
       "1",
       "AB'C",
       "A' + B + C'"
      ],
      [
       "1",
       "1",
       "0",
       "1",
       "ABC'",
       "A' + B' + C"
      ],
      [
       "1",
       "1",
       "1",
       "1",
       "ABC",
       "A' + B' + C'"
      ]
     ],
     "fig": [
      "lo-vote"
     ],
     "figAt": {
      "lo-vote": 6
     },
     "figH": {
      "lo-vote": "The voting machine before and after"
     }
    },
    {
     "h": "Full design: the 4-bit prime number detector",
     "pts": [
      "<b>Question</b> (slides, Examples sheet 3, and Exam First term 2023/24): design a combinational circuit with 4 input variables (A, B, C, D) that outputs 1 whenever A B C D is a prime number (using K-map).",
      "<b>Step 1, truth table</b> (above). From 0 to 15 the prime numbers are 2, 3, 5, 7, 11, 13. 0 and 1 are not prime, and 9 = 3 x 3 and 15 = 3 x 5 are not.",
      "<b>Step 2, K-map:</b><pre>AB\\CD 00  01  11  10\n00    0   0   1   1\n01    0   1   1   0\n11    0   1   0   0\n10    0   0   1   0</pre>",
      "<b>Step 3, groups (no group of four exists):</b><br>cells 2, 3: A'B'C (the only way to cover 2)<br>cells 3, 11: B'CD (the only way to cover 11, wrap-around)<br>cells 5, 13: BC'D (the only way to cover 13)<br>cell 7 is left: with 5 it gives A'BD",
      "<b>Step 4, equation: Y = A'B'C + A'BD + B'CD + BC'D.</b> Cell 7 can also join 3, which gives A'CD in place of A'BD. Both answers are minimum and both are right.",
      "<b>Step 5, circuit:</b> three inverters (A', B', C'), four 3-input AND gates and one 4-input OR gate."
     ],
     "table": [
      [
       "Number",
       "A",
       "B",
       "C",
       "D",
       "Y"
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
       "1",
       "0",
       "0",
       "0",
       "1",
       "0"
      ],
      [
       "2",
       "0",
       "0",
       "1",
       "0",
       "1"
      ],
      [
       "3",
       "0",
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "4",
       "0",
       "1",
       "0",
       "0",
       "0"
      ],
      [
       "5",
       "0",
       "1",
       "0",
       "1",
       "1"
      ],
      [
       "6",
       "0",
       "1",
       "1",
       "0",
       "0"
      ],
      [
       "7",
       "0",
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "8",
       "1",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "9",
       "1",
       "0",
       "0",
       "1",
       "0"
      ],
      [
       "10",
       "1",
       "0",
       "1",
       "0",
       "0"
      ],
      [
       "11",
       "1",
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "12",
       "1",
       "1",
       "0",
       "0",
       "0"
      ],
      [
       "13",
       "1",
       "1",
       "0",
       "1",
       "1"
      ],
      [
       "14",
       "1",
       "1",
       "1",
       "0",
       "0"
      ],
      [
       "15",
       "1",
       "1",
       "1",
       "1",
       "0"
      ]
     ]
    },
    {
     "h": "The other designs of the exams",
     "pts": [
      "<b>The same steps earn the marks every time:</b> read the condition, write the full truth table, fill the K-map, write one term per group, write the equation, draw the gates with labels.",
      "<b>Half or more of four inputs are 1's</b> (Examples sheet 2; Exams First term 2023/24 and 2022/23): two, three or four 1s.<pre>AB\\CD 00  01  11  10\n00    0   0   1   0\n01    0   1   1   1\n11    1   1   1   1\n10    0   1   1   1</pre>Six groups of four, one for each pair: <b>Y = AB + AC + AD + BC + BD + CD</b>. Six 2-input AND gates and one 6-input OR gate.",
      "<b>Majority of four inputs</b> (Exam Summer 2022/23): more 1s than 0s, so three or four 1s. Two and two is a tie, not a majority.<pre>AB\\CD 00  01  11  10\n00    0   0   0   0\n01    0   0   1   0\n11    0   1   1   1\n10    0   0   1   0</pre><b>Y = ABC + ABD + ACD + BCD</b>. Four 3-input AND gates and one 4-input OR gate.",
      "<b>Three-bit value less than 3</b> (Exam Second term 2022/23): 1 for 0, 1 and 2.<pre>A\\BC  00  01  11  10\n0     1   1   0   1\n1     0   0   0   0</pre>Cells 0, 1: A'B'. Cells 0, 2 (wrap-around): A'C'. <b>F = A'B' + A'C'</b>.",
      "<b>X ≥ Y for two 2-bit numbers X1X0 and Y1Y0</b> (Exam Second term 2023/24): 1s in 0, 4, 5, 8, 9, 10, 12, 13, 14, 15.<pre>X\\Y   00  01  11  10\n00    1   0   0   0\n01    1   1   0   0\n11    1   1   1   1\n10    1   1   0   1</pre>The rows are X1X0 and the columns are Y1Y0.",
      "Its answer, five groups of four: <b>F = Y1'Y0' + X1X0 + X1Y1' + X0Y1' + X1Y0'</b>. Check: X = 10, Y = 11 gives 0; X = 10, Y = 10 gives 1."
     ],
     "fig": [
      "lo-exammaps"
     ],
     "figAt": {
      "lo-exammaps": 5
     },
     "figH": {
      "lo-exammaps": "The maps of the past exams"
     }
    },
    {
     "h": "Book: VHDL for expressions, and the Chapter 3 exercises",
     "pts": [
      "<b>VHDL</b> is a hardware description language (the exercise says \"hardware definition language\"). A VHDL program consists of an <b>entity</b> (it describes the inputs and outputs; each input or output is a port) and an <b>architecture</b> (it describes the logic). Simplifying the expression first makes the code shorter and easier to follow. The code box shows Book Example 3-33 after simplification.",
      "<b>Example 3-33:</b> X = (AC + (BC')' + D)' + (BC)''<br>= (AC)'(BC')D' + BC<br>= (A' + C')BC'D' + BC<br>= A'BC'D' + BC'D' + BC<br>= <b>BC'D' + BC</b>. It can be shortened once more to BD' + BC ‡.",
      "<b>Example 3-34:</b> an expression of twelve 4-variable terms fills every cell except the column CD = 11, so X = C' + D'. <b>Three levels of abstraction</b> for a logic function: highest, the truth table or state diagram; middle, the Boolean expression; lowest, the logic diagram (schematic).",
      "<b>To SOP (problems 23, 24):</b> (C + D)(A + D') = AC + AD + CD' (minimum AD + CD'); A(AD' + C) = AD' + AC; (A + C)(CD + AC) = AC + CD; BC + DE(BC' + DE) = BC + DE; BC(C'D' + CE) = BCE; B + C[BD + (C + D')E] = B + CE.",
      "<b>Truth tables of expressions (problems 31 to 35), as the rows with 1:</b> 31: (a) Σ(1, 6, 7), (b) Σ(0, 2, 3, 5, 6). 32: (a) Σ(0, 3, 10, 12), (b) Σ(3, 5, 10, 12, 15). 33: (a) Σ(0, 2, 3, 5, 6), (b) 1 in every row except 4, 7 and 12. 34: (a) 0 in the rows 0, 1 and 7 only. 35: (a) Σ(3, 4, 5, 6, 7).",
      "<b>Standard forms from truth tables (problem 36).</b> (a) Σ(1, 4, 5, 7) = Π(0, 2, 3, 6). (b) Σ(5, 6, 7) = Π(0, 1, 2, 3, 4). (c) Σ(0, 1, 3, 5, 6, 9, 12) and (d) Σ(2, 4, 5, 7, 11, 12, 15): write one minterm for each listed row and one maxterm for each other row.",
      "<b>K-map to minimum SOP (problems 40, 41):</b> A'B'C' + A'B'C + AB'C = A'B' + B'C; AC(B' + C) = AC; A'(BC + BC') + A(BC + BC') = B; A'B'C' + AB'C' + A'BC' + ABC' = C'; A'B'C' + AB'C + A'BC + ABC' has no two adjacent 1s, so it stays as it is; DEF' + D'EF' + D'E'F' = EF' + D'F'.",
      "<b>Problems 43, 44:</b> AB + AB'C + ABC = AB + AC; A + BC is already minimum; AB'C'D + ACD' + BC'D + A'BCD' = AC'D + ACD' + BC'D + BCD'; AB' + AB'C'D + CD + BC'D + ABCD = AB' + BD + CD; A'B'C'D' + A'B'C'D + ABCD + ABCD' = A'B'C' + ABC; A'B' + AB' + C'D' + CD' = B' + D'.",
      "<b>Tables 4-16 and 4-17 (problems 45 to 47, 50, 51):</b> Σ(0, 1, 3, 4, 5, 7) = B' + C, and this is also its minimum POS. Σ(1, 2, 6, 7, 8, 10, 12, 13, 15) needs five terms, for example A'B'C'D + A'BC + B'CD' + AC'D' + ABD. With the last six combinations not allowed: A'B'C'D + AD' + BC + CD'.",
      "<b>Choose 17 names the Quine-McCluskey method</b>, which no lecture and no section of the book explains. It is a tabular method that does the job of the K-map and also works for 5 or more variables ‡.",
      "<b>Minimum POS and conversion (problems 48, 52):</b> (A + B + C)(A' + B' + C')(A + B' + C) = (A + C)(A' + B' + C'); (X + Y')(X' + Z)(X + Y' + Z')(X' + Y' + Z) = (X + Y')(X' + Z); A(B + C')(A' + C)(A + B' + C)(A' + B + C') = ABC; (A + B')(A + C')(A' + B' + C) in SOP is B'C' + AC.<br><b>Problem 44, the rest:</b> A + BC' + CD is already minimum; A'B(C'D' + C'D) + AB(C'D' + C'D) + AB'C'D = BC' + AC'D; (A'B' + AB')(CD + CD') = B'C.<br><b>Problem 49:</b> (a) its three 0s (5, 10, 15) are not adjacent, so it is already minimum; (b) (X + Y')(W + Z')(X' + Y' + Z')(W + X + Y + Z) = (W + X)(W + Z')(X + Y')(Y' + Z').<br><b>Problem 51,</b> minimum POS of Table 4-17: (A + B' + C)(A + C + D)(A' + B + D')(B + C' + D')(A' + B' + C' + D).<br><b>Problem 52(b):</b> (A' + B)(A' + B' + C')(B + C' + D)(A + B' + C + D') = A'B'D + A'BC + A'C'D' + ABC'.<br><b>Problem 54:</b> AB'C + A'B'C + AB'C' + A'BC = AB' + A'C before writing the VHDL."
     ],
     "code": "entity ReducedLogic is\n  port (B, C, D: in bit; X: out bit);\nend entity ReducedLogic;\narchitecture Expression2 of ReducedLogic is\nbegin\n  X <= (B and not C and not D) or (B and C);\nend architecture Expression2;"
    }
   ],
   "cards": [
    [
     "Sum-of-products (SOP)",
     "Two or more product terms summed by Boolean addition, such as AB + ABC. Built with AND gates followed by one OR gate."
    ],
    [
     "Product-of-sums (POS)",
     "Two or more sum terms multiplied, such as (A + B)(A + C). Built with OR gates followed by one AND gate."
    ],
    [
     "Standard SOP / standard POS",
     "Every term contains all the variables in the domain, complemented or not."
    ],
    [
     "Make a term standard",
     "SOP: multiply by (X + X') of the missing variable. POS: add XX' of the missing variable, then use rule 12."
    ],
    [
     "Minterm",
     "A product (AND) of literals with all the variables. TRUE for its row only. 1 gives the variable, 0 gives the complement."
    ],
    [
     "Maxterm",
     "A sum (OR) of literals with all the variables. FALSE for its row only. 0 gives the variable, 1 gives the complement."
    ],
    [
     "Σ(1, 3) and Π(0, 2)",
     "Σ lists the rows where the output is 1 (OR of minterms). Π lists the rows where it is 0 (AND of maxterms)."
    ],
    [
     "Karnaugh map",
     "An array of cells, each cell one binary value of the inputs, used to simplify Boolean expressions graphically to the minimum SOP or POS."
    ],
    [
     "Number of cells in a K-map",
     "2 to the power n: 3 variables have 8 cells, 4 variables have 16 cells."
    ],
    [
     "Order of rows and columns",
     "Gray code: 00, 01, 11, 10, so that adjacent cells differ by only one variable."
    ],
    [
     "Wrap-around adjacency",
     "The top row is adjacent to the bottom row, and the outer left column to the outer right column. Diagonal cells are not adjacent."
    ],
    [
     "The four K-map rules",
     "(1) Every 1 must be circled at least once. (2) Each circle spans a power of 2 (1, 2, 4) squares in each direction. (3) Each circle is as large as possible. (4) A circle may wrap around the edges."
    ],
    [
     "Group size and term length, 4 variables",
     "1 cell: 4 variables; 2 cells: 3; 4 cells: 2; 8 cells: 1; 16 cells: the expression is 1."
    ],
    [
     "Reading a group of 1s",
     "Keep the variables that do not change: always 1 gives A, always 0 gives A'. Drop the variables that change."
    ],
    [
     "Don't care (X)",
     "An input combination that cannot occur. Use the X as 1 if it makes a group larger, otherwise as 0."
    ],
    [
     "Minimum POS from a K-map",
     "Group the 0s. Each group gives a sum term: always 0 gives A, always 1 gives A'."
    ],
    [
     "Majority of three inputs",
     "Y = AB + BC + AC = Σ(3, 5, 6, 7)"
    ],
    [
     "Half or more of four inputs",
     "Y = AB + AC + AD + BC + BD + CD (two, three or four 1s)"
    ],
    [
     "Majority of four inputs",
     "Y = ABC + ABD + ACD + BCD (three or four 1s; a tie is not a majority)"
    ],
    [
     "4-bit prime detector",
     "1s at 2, 3, 5, 7, 11, 13. Y = A'B'C + A'BD + B'CD + BC'D"
    ],
    [
     "Wires in a schematic",
     "A T junction always connects. Crossing wires connect only if there is a dot."
    ]
   ],
   "qa": [
    [
     "Design a voting machine that accepts three inputs A, B and C. The circuit is to obtain 1 when a majority of the inputs are 1's.",
     "1. Truth table: the output for ABC = 000 to 111 is 0, 0, 0, 1, 0, 1, 1, 1. 2. Logic function: Y = A'BC + AB'C + ABC' + ABC = Σ(3, 5, 6, 7). 3. Minimizing: Y = BC(A + A') + AC(B + B') + AB(C + C') = BC + AC + AB (in the K-map, three groups of two that share cell 7). 4. Circuit: three 2-input AND gates for BC, AC and AB, and one 3-input OR gate.",
     "Lecture example; Examples sheet 1; Exam 2024/25"
    ],
    [
     "Design a circuit that accepts four inputs A, B, C and D. The circuit is to obtain 1 when half or more of the inputs are 1's, otherwise it gives an output \"zero\".",
     "Half or more of four means at least two 1s. 1. Truth table: 1 for the rows 3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15 and 0 for the rows 0, 1, 2, 4, 8. 2. K-map: six groups of four cells: row AB = 11 gives AB, column CD = 11 gives CD, and the four squares give AC, AD, BC and BD. 3. Y = AB + AC + AD + BC + BD + CD. 4. Circuit: six 2-input AND gates and one 6-input OR gate.",
     "Examples sheet 2; Exams First term 2023/24 and 2022/23"
    ],
    [
     "Design a combinational circuit with 4 input variables (A, B, C, D) that outputs 1 whenever A B C D is a prime number (using K-map).",
     "1. The primes from 0 to 15 are 2, 3, 5, 7, 11, 13; the truth table has 1 in these six rows. 2. K-map groups of two: cells 2, 3 give A'B'C; cells 3, 11 give B'CD; cells 5, 13 give BC'D; cell 7 joins 5 and gives A'BD. 3. Y = A'B'C + A'BD + B'CD + BC'D (A'CD may replace A'BD). 4. Circuit: three inverters, four 3-input AND gates and one 4-input OR gate.",
     "Lecture example; Examples sheet 3; Exam First term 2023/24"
    ],
    [
     "A truth table has output 1 for ABC = 011, 100, 110 and 111. Determine the standard SOP expression and the equivalent standard POS expression.",
     "SOP, one minterm for each 1: X = A'BC + AB'C' + ABC' + ABC = Σ(3, 4, 6, 7). POS, one maxterm for each 0 (rows 000, 001, 010, 101): X = (A + B + C)(A + B + C')(A + B' + C)(A' + B + C') = Π(0, 1, 2, 5).",
     "Lecture example"
    ],
    [
     "State the rules for circling cells in a Karnaugh map and explain adjacency.",
     "Rules: every 1 must be circled at least once; each circle must span a power of 2 (1, 2, 4) squares in each direction; each circle must be as large as possible; a circle may wrap around the edges. Adjacency: adjacent cells differ by only one variable. A cell is adjacent to the cells next to it on its four sides, not to the diagonal cells. The top row is adjacent to the bottom row and the left column to the right column (wrap-around)."
    ],
    [
     "Minimize Y with a K-map: 1s at 0, 2, 3, 6, 7, 8, 9 and don't cares at 5, 10, 11, 12, 13, 14, 15.",
     "Use the X cells as 1 where they help. The eight cells with A = 1 (8 to 15) give A. The eight cells with C = 1 give C. The four corners 0, 2, 8, 10 give B'D'. Cell 5 is not needed and stays 0. Y = A + C + B'D'.",
     "Lecture example"
    ],
    [
     "Convert AB'C + A'B' + ABC'D into standard SOP form.",
     "The domain is A, B, C, D. AB'C is missing D: AB'C(D + D') = AB'CD + AB'CD'. A'B' is missing C and D: A'B'(C + C')(D + D') = A'B'CD + A'B'CD' + A'B'C'D + A'B'C'D'. ABC'D is already standard. The result has seven terms: AB'CD + AB'CD' + A'B'CD + A'B'CD' + A'B'C'D + A'B'C'D' + ABC'D = Σ(0, 1, 2, 3, 10, 11, 13).",
     "Book Example 3-13"
    ],
    [
     "Find the minimum POS and the minimum SOP of (A + B + C)(A + B + C')(A + B' + C)(A + B' + C')(A' + B' + C).",
     "The 0s are in cells 0, 1, 2, 3 and 6, the 1s are in cells 4, 5 and 7. Grouping the 0s: the row A = 0 gives A, cells 2 and 6 give B' + C. Minimum POS = A(B' + C). Grouping the 1s: cells 4, 5 give AB', cells 5, 7 give AC. Minimum SOP = AB' + AC. They are equal by the distributive law.",
     "Book Example 3-30"
    ]
   ],
   "quiz": [
    {
     "q": "SOP means sum-of-products.",
     "o": [
      [
       "True",
       "Correct. Product terms are made by AND and then summed by OR, as in AB + BCD + AC."
      ],
      [
       "False",
       "The name is exactly sum-of-products. The other form, product-of-sums, is called POS."
      ]
     ],
     "a": 0,
     "src": "Book Chapter 3, True/False 8"
    },
    {
     "q": "Karnaugh maps can be used to simplify Boolean expressions.",
     "o": [
      [
       "True",
       "Correct. The map gives a systematic graphical method that produces the minimum SOP or POS expression."
      ],
      [
       "False",
       "Simplifying is exactly what the map is for: grouping adjacent 1s removes the variables that change."
      ]
     ],
     "a": 0,
     "src": "Book Chapter 3, True/False 9"
    },
    {
     "q": "An example of a sum-of-products expression is",
     "o": [
      [
       "A + B(C + D)",
       "The bracket (C + D) is still there, so it is not a plain sum of products. It becomes one after opening: A + BC + BD."
      ],
      [
       "(A' + B + C)(A + B' + C)",
       "This is two sum terms multiplied, which is a product-of-sums."
      ],
      [
       "A'B + AC' + AB'C",
       "Correct. Three product terms joined by OR, with no brackets and no long bars."
      ],
      [
       "(A + B)(C + D)",
       "Two ORs ANDed together: this is a product-of-sums form."
      ]
     ],
     "a": 2,
     "src": "Book Chapter 3, Choose 12"
    },
    {
     "q": "An example of a product-of-sums expression is",
     "o": [
      [
       "A(B + C) + AC'",
       "The last operation here is an OR of two terms, so it is not a product of sums."
      ],
      [
       "(A + B)(A' + B + C')",
       "Correct. Two sum terms are multiplied (ANDed)."
      ],
      [
       "A' + B' + BC",
       "This is a sum of three terms, which is an SOP expression."
      ],
      [
       "AB + C'D",
       "Two product terms are ORed, which is the SOP form."
      ]
     ],
     "a": 1,
     "src": "Book Chapter 3, Choose 13"
    },
    {
     "q": "An example of a standard SOP expression is",
     "o": [
      [
       "A'B + AB'C + ABD'",
       "The domain is A, B, C, D, but no term contains all four variables."
      ],
      [
       "AB'C + AC'D",
       "The domain is A, B, C, D; the first term has no D and the second has no B."
      ],
      [
       "AB'CD' + A'B + A'",
       "Only the first term is complete. A'B and A' miss variables of the domain."
      ],
      [
       "AB' + A'B + AB",
       "Correct. The domain is A and B, and both appear in every term."
      ]
     ],
     "a": 3,
     "src": "Book Chapter 3, Choose 14"
    },
    {
     "q": "A 4-variable Karnaugh map has",
     "o": [
      [
       "four cells",
       "Four cells belong to a 2-variable map, 2<sup>2</sup> = 4."
      ],
      [
       "eight cells",
       "Eight cells belong to a 3-variable map, 2<sup>3</sup> = 8."
      ],
      [
       "sixteen cells",
       "Correct. One cell for each input combination: 2<sup>4</sup> = 16."
      ],
      [
       "thirty-two cells",
       "Thirty-two cells belong to a 5-variable map, 2<sup>5</sup> = 32."
      ]
     ],
     "a": 2,
     "src": "Book Chapter 3, Choose 15"
    },
    {
     "q": "In a 4-variable Karnaugh map, a 2-variable product term is produced by",
     "o": [
      [
       "a 2-cell group of 1s",
       "Two cells remove one variable, so a 3-variable term is left."
      ],
      [
       "an 8-cell group of 1s",
       "Eight cells remove three variables, so a 1-variable term is left."
      ],
      [
       "a 4-cell group of 1s",
       "Correct. Four cells remove two of the four variables."
      ],
      [
       "a 4-cell group of 0s",
       "Groups of 0s give sum terms for a POS expression, not product terms."
      ]
     ],
     "a": 2,
     "src": "Book Chapter 3, Choose 16"
    },
    {
     "q": "In VHDL, a port is",
     "o": [
      [
       "a type of entity",
       "The entity is the whole description of inputs and outputs; the port is one item inside it."
      ],
      [
       "an input or output",
       "Correct. The port statement lists the inputs and outputs, such as A, B: in bit; X: out bit."
      ],
      [
       "a type of architecture",
       "The architecture describes the logic between begin and end, not the connections to outside."
      ],
      [
       "a type of variable",
       "A port has a direction (in or out) and belongs to the entity; it is not a variable."
      ]
     ],
     "a": 1,
     "src": "Book Chapter 3, Choose 19"
    },
    {
     "q": "F(A, B, C) = Σ(0, 2, 5). Which expression is the same function?",
     "o": [
      [
       "Π(0, 2, 5)",
       "Π lists the rows with output 0. This would be the complement of F."
      ],
      [
       "A'B'C' + A'BC' + ABC",
       "ABC is row 7. Row 5 is 101, whose minterm is AB'C."
      ],
      [
       "Π(1, 3, 4, 6)",
       "Row 7 is missing. All rows that are not in Σ must be in Π."
      ],
      [
       "Π(1, 3, 4, 6, 7)",
       "Correct. The five rows that are not in Σ are the rows where F = 0."
      ]
     ],
     "a": 3
    },
    {
     "q": "What is the maxterm of the row A = 1, B = 0, C = 1?",
     "o": [
      [
       "A' + B + C'",
       "Correct. In a maxterm 1 gives the complement and 0 gives the variable, so the sum is 0 + 0 + 0 in this row."
      ],
      [
       "A + B' + C",
       "This is 1 in the row 101. It is the maxterm of row 010."
      ],
      [
       "AB'C",
       "This is the minterm of the row, a product that is 1 there."
      ],
      [
       "A'BC'",
       "The bars are right for a maxterm but the operation must be OR, not AND."
      ]
     ],
     "a": 0
    },
    {
     "q": "What is the minimum SOP for this map?<pre>AB\\CD 00  01  11  10\n00    1   0   0   1\n01    0   0   0   0\n11    0   0   0   0\n10    1   0   0   1</pre>",
     "o": [
      [
       "BD",
       "BD is the four cells 5, 7, 13 and 15 in the middle, where B = 1 and D = 1."
      ],
      [
       "B'D'",
       "Correct. The four corners are adjacent by wrap-around; B = 0 and D = 0 in all of them."
      ],
      [
       "A'B'D' + AB'D'",
       "This is a right value but not minimum: the two pairs join and A disappears."
      ],
      [
       "A'C' + AC",
       "A and C change among the corners, so they cannot appear in the term."
      ]
     ],
     "a": 1
    },
    {
     "q": "Minimize F(A, B, C) = Σ(1, 3, 4, 5, 7).<pre>A\\BC  00  01  11  10\n0     0   1   1   0\n1     1   1   1   0</pre>",
     "o": [
      [
       "C + AB'",
       "Correct. Cells 1, 3, 5, 7 give C, and cells 4, 5 give AB'."
      ],
      [
       "C + AB'C'",
       "Cell 4 was circled alone. A circle must be as large as possible: join it with 5."
      ],
      [
       "A'C + AC + AB'",
       "The two halves of the C group were not joined. They form one group of four."
      ],
      [
       "C + A",
       "A would also cover cell 6, which is 0 in this map."
      ]
     ],
     "a": 0
    },
    {
     "q": "Which pair of cells is adjacent in a 4-variable Karnaugh map?",
     "o": [
      [
       "0101 and 1010",
       "All four variables change between these two cells."
      ],
      [
       "0001 and 0010",
       "Two variables change (C and D). In the map they are not next to each other."
      ],
      [
       "0000 and 0101",
       "B and D both change; the cells touch only at a corner, diagonally."
      ],
      [
       "0010 and 1010",
       "Correct. Only A changes: top row and bottom row of the same column (wrap-around)."
      ]
     ],
     "a": 3
    },
    {
     "q": "Which statement about grouping 1s in a K-map is right?",
     "o": [
      [
       "A group may contain 3 or 6 cells if they are adjacent",
       "The number of cells must be a power of 2: 1, 2, 4, 8 or 16."
      ],
      [
       "A 1 may be used in more than one group",
       "Correct. Overlapping is allowed when it makes a group larger and each group has a noncommon 1."
      ],
      [
       "Every X must be inside a group",
       "Only the 1s must be covered. An X is used only if it makes a group larger."
      ],
      [
       "Cells that touch at a corner may form a group of two",
       "Diagonal cells differ in two variables, so they are not adjacent."
      ]
     ],
     "a": 1
    },
    {
     "q": "How many gates does the direct AND/OR circuit of X = AB' + BCD + A'C need, not counting inverters?",
     "o": [
      [
       "Three AND gates and one OR gate",
       "Correct. One AND for each of the three product terms, and one 3-input OR."
      ],
      [
       "Three OR gates and one AND gate",
       "This is the OR/AND circuit of a POS expression with three sum terms."
      ],
      [
       "Two AND gates and one OR gate",
       "One product term was not counted. There are three terms: AB', BCD and A'C."
      ],
      [
       "Three AND gates and two OR gates",
       "One OR gate with three inputs is enough to add the three terms."
      ]
     ],
     "a": 0
    },
    {
     "q": "A BCD digit ABCD enters a circuit whose output is 1 when the digit is 5 or more. Using the don't cares, the minimum SOP is",
     "o": [
      [
       "A'BD + A'BC + AB'C'",
       "This is the answer without using the X cells, so it is not the minimum."
      ],
      [
       "A + B",
       "B alone also covers the digit 4 (0100), which must give 0."
      ],
      [
       "A + BC + BD",
       "Correct. A covers 8 and 9 with the X cells, BD covers 5 and 7, BC covers 6 and 7."
      ],
      [
       "AB + BC + BD",
       "Digits 8 (1000) and 9 (1001) have B = 0, so they are not covered."
      ]
     ],
     "a": 2
    },
    {
     "q": "Two wires cross in a schematic without a dot. What does it mean?",
     "o": [
      [
       "They are connected, like a T junction",
       "A T junction always connects, but a plain crossing does not."
      ],
      [
       "They are connected only if both carry 1",
       "The connection in a drawing does not depend on the logic levels of the wires."
      ],
      [
       "They form an AND gate",
       "A gate is drawn with its own symbol. Crossing wires make no operation."
      ],
      [
       "They are not connected",
       "Correct. Wires crossing without a dot make no connection."
      ]
     ],
     "a": 3
    },
    {
     "q": "A 3-variable Karnaugh map has six cells.",
     "o": [
      [
       "True",
       "Six is 2 × 3, not 2<sup>3</sup>; no Karnaugh map has six cells, because the number is always a power of 2 (L5)."
      ],
      [
       "False",
       "Correct. The number of cells is the number of input combinations: 2<sup>3</sup> = 8 (L5, The Karnaugh map)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "A logic circuit with an output X = A'B + ABC consists of",
     "o": [
      [
       "two AND gates and one OR gate",
       "The inverter that makes A' is missing from this list."
      ],
      [
       "two AND gates, one OR gate and an inverter",
       "Correct. One AND gate makes A'B, a second makes ABC, one OR gate adds them, and one inverter makes A' (L5, AND/OR implementation of an SOP expression)."
      ],
      [
       "two AND gates, two OR gates and two inverters",
       "The two product terms are added once, so one OR gate is enough, and only A is complemented."
      ],
      [
       "two AND gates, one OR gate and three inverters",
       "Only A is complemented, so one inverter is enough, not three."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    }
   ]
  },
  {
   "n": 6,
   "title": "Adders, Subtractors and Comparators",
   "notes": [
    {
     "h": "Two types of logic circuits",
     "pts": [
      "<b>1- Combinational logic:</b> consists of <b>logic gates only</b>; it is <b>memoryless</b>; its outputs at any time are determined by the <b>current values of the inputs</b>. For example: half adder, full adder, MUX, decoder, encoder.",
      "<b>2- Sequential logic:</b> consists of <b>logic gates and memory element</b>; it <b>has memory</b>; its outputs are determined by the <b>previous output and the current values of the inputs</b>. For example: <b>flip-flop, register, counter</b>.",
      "<b>Examples of combinational circuits</b> (the slide list): adder (half adder and full adder), comparator, multiplexer and demultiplexer, encoder and decoder, parity generator / checkers.",
      "<b>How to answer \"which is combinational?\":</b> look for an intruder. One flip-flop, register or counter in the list makes the whole choice wrong."
     ],
     "table": [
      [
       "",
       "Combinational",
       "Sequential"
      ],
      [
       "Built from",
       "Logic gates only",
       "Logic gates and memory element"
      ],
      [
       "Memory",
       "Memoryless",
       "Has memory"
      ],
      [
       "Outputs depend on",
       "Current inputs",
       "Previous output and current inputs"
      ],
      [
       "Examples",
       "Half adder, full adder, MUX, decoder, encoder",
       "Flip-flop, register, counter"
      ]
     ]
    },
    {
     "h": "Rules of combinational composition",
     "pts": [
      "A circuit built from smaller parts is combinational when all of these hold: (1) <b>every element is combinational</b>; (2) <b>every node is either an input or connects to exactly one output</b>; (3) there is a <b>functional specification of the outputs in terms of the inputs</b>; (4) the circuit contains <b>no cyclic paths</b>.",
      "<b>The slide figure</b> shows the same gates twice. Left: two AND gates feed an OR gate, and nothing returns, so it is combinational. Right (in a box): the OR output is wired back to an input of the first AND gate. This is a <b>cyclic path (feedback)</b>, so it breaks the rules.",
      "Rule 2 in practice: two gate outputs must never be tied to the same wire, because they could drive it to opposite values at the same time ‡.",
      "Feedback is exactly what a latch uses to remember (Lecture 8). That is why the latch is sequential."
     ],
     "fig": [
      "lo-combi"
     ],
     "figAt": {
      "lo-combi": 2
     },
     "figH": {
      "lo-combi": "Combinational or not? Four circuits, four rules"
     }
    },
    {
     "h": "Adding two bits: the half-adder",
     "pts": [
      "The most basic arithmetic operation is the addition of two binary digits. Only four cases can occur: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and <b>1 + 1 = 10</b>.",
      "The first three operations give a sum whose length is one digit. In the fourth the binary sum consists of two digits; the <b>higher significant bit is called a carry</b>, and it may be added to the next higher bit addition.",
      "A combinational circuit that performs the addition of <b>two 1-bit numbers</b> is called a <b>half-adder</b>. The logic circuit that adds <b>three 1-bit numbers</b> is called a <b>full-adder</b>.",
      "The half-adder accepts two binary digits on its inputs and produces two binary digits on its outputs: <b>a sum bit and a carry bit</b>. Block diagram: a box marked Σ with inputs A, B and outputs Σ (sum) and Cout (carry).",
      "Read the table by counting ones: no ones gives 00, one 1 gives sum 1, two ones give carry 1 and sum 0."
     ],
     "table": [
      [
       "A",
       "B",
       "Sum (S)",
       "Carry (C)"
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
     "h": "Half-adder: K-maps, equations, circuit",
     "pts": [
      "Using the truth table we construct a K-map for each output. The <b>sum</b> map has 1s in the cells 01 and 10. They are diagonal, not adjacent, so no grouping is possible and two terms remain: \\[S=\\overline{A}B+A\\overline{B}=A\\oplus B\\]",
      "The <b>carry</b> map has a single 1, in the cell A = 1, B = 1: \\[C=AB\\]",
      "<b>Circuit:</b> A and B go to an <b>XOR gate</b>, whose output is the sum, and to an <b>AND gate</b>, whose output is the carry.",
      "The book's reasoning gives the same result: the carry is 1 only when both A and B are 1s (AND); the sum is 1 only when A and B are not equal (exclusive-OR). The XOR itself can be made with AND gates, an OR gate and inverters."
     ],
     "formula": [
      "S = A'B + AB' = A XOR B",
      "C = AB"
     ],
     "fig": [
      "lo-halfadd"
     ],
     "figAt": {
      "lo-halfadd": 2
     },
     "figH": {
      "lo-halfadd": "The half-adder is alive: tap A and B"
     }
    },
    {
     "h": "Full-adder: three inputs, two outputs",
     "pts": [
      "The full-adder accepts <b>two input bits and an input carry</b> and generates <b>a sum output and an output carry</b>.",
      "The <b>basic difference</b> between a full-adder and a half-adder is that the full-adder <b>accepts an input carry</b>.",
      "Block diagram: a box marked Σ with inputs A, B, Cin and outputs Σ (sum) and Cout (output carry).",
      "Read the table by counting the ones in A, B, Cin: <b>S = 1 when the number of ones is odd</b> (1 or 3), <b>Cout = 1 when there are two or more ones</b>. So 1 + 1 + 1 = 11: sum 1 and carry 1.",
      "<b>Book example 4-1:</b> (a) A = 1, B = 0, Cin = 0: Σ = 1, Cout = 0. (b) 1, 1, 0: Σ = 0, Cout = 1. (c) 1, 0, 1: Σ = 0, Cout = 1. Related problem, 1, 1, 1: Σ = 1, Cout = 1."
     ],
     "table": [
      [
       "A",
       "B",
       "Cin",
       "Sum (S)",
       "Carry (Cout)"
      ],
      [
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
       "0"
      ],
      [
       "0",
       "1",
       "0",
       "1",
       "0"
      ],
      [
       "0",
       "1",
       "1",
       "0",
       "1"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "0"
      ],
      [
       "1",
       "0",
       "1",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "1",
       "1",
       "1"
      ]
     ]
    },
    {
     "h": "Full-adder: K-maps, equations, circuit",
     "pts": [
      "<b>K-map for S</b> (columns AB = 00, 01, 11, 10; rows C = 0, 1): row 0 is 0 1 0 1, row 1 is 1 0 1 0. It is a chessboard: no two 1s are adjacent, so four separate terms remain: \\[S=\\overline{A}\\,\\overline{B}C_{in}+\\overline{A}B\\overline{C_{in}}\\] \\[\\quad+ABC_{in}+A\\overline{B}\\,\\overline{C_{in}}\\]",
      "These four terms are the exclusive-OR of the three inputs: \\[S=A\\oplus B\\oplus C_{in}\\]",
      "<b>K-map for Cout:</b> row 0 is 0 0 1 0, row 1 is 0 1 1 1. Three pairs cover it, all of them using the cell 111: \\[C_{out}=AB+AC_{in}+BC_{in}\\]",
      "<b>Circuit:</b> a 3-input XOR gives S; three AND gates give AB, ACin and BCin, and a 3-input OR gate joins them into Cout.",
      "‡ In the slide's drawing the three AND gates are wired only to the lines A and B, although their labels say ACin and BCin. When you draw it, take the second input of those two gates from the Cin line."
     ],
     "formula": [
      "S = A XOR B XOR Cin",
      "Cout = AB + ACin + BCin"
     ]
    },
    {
     "h": "A full-adder from two half-adders",
     "pts": [
      "<b>First half-adder:</b> inputs A and B. It gives the sum A ⊕ B and the carry AB.",
      "<b>Second half-adder:</b> inputs A ⊕ B and Cin. Its sum is the final sum, and its carry is (A ⊕ B)Cin.",
      "<b>An OR gate</b> joins the two carries: \\[C_{out}=AB+(A\\oplus B)C_{in}\\] So: <b>two half-adders and one OR gate = one full-adder</b>.",
      "This Cout and the K-map one (AB + ACin + BCin) give the same value in all 8 rows. They differ only when A = B = 1, and there AB is already 1.",
      "<b>Trace, A = 1, B = 0, Cin = 1:</b> first half-adder: sum 1, carry 0. Second: 1 and 1 give sum 0, carry 1. OR: 0 + 1 = 1. Result S = 0, Cout = 1, and indeed 1 + 0 + 1 = 10."
     ],
     "formula": [
      "S = (A XOR B) XOR Cin",
      "Cout = AB + (A XOR B)Cin"
     ],
     "fig": [
      "lo-fulladd"
     ],
     "figAt": {
      "lo-fulladd": 2
     },
     "figH": {
      "lo-fulladd": "One full-adder, two circuits, the same answers"
     }
    },
    {
     "h": "Parallel binary adders",
     "pts": [
      "<b>Two or more full-adders are connected to form parallel binary adders.</b> One full-adder is needed for each bit position: for 2-bit numbers two adders are needed, for 4-bit numbers four adders are used, and so on.",
      "So an <b>n-bit parallel adder adds two n-bit binary numbers</b>. This is the exam sentence: a 3-bit parallel adder adds two 3-bit numbers, a 6-bit one adds two 6-bit numbers.",
      "<b>2-bit block diagram:</b> FA1 (right) takes A1, B1 and Cin = 0 (grounded); FA2 (left) takes A2, B2 and the Cout of FA1. The outputs are Σ1 (LSB), Σ2, and the Cout of FA2, which is <b>Σ3, the MSB of the result</b>.",
      "<b>The connection rule:</b> the carry output of each adder is connected to the carry input of the next higher-order adder.",
      "The least significant position has no carry coming in, so either a half-adder can be used there, or a full-adder with its carry input made 0 (grounded).",
      "<b>Slide example, 3-bit adder, 101 + 011:</b><pre>FA  | A B Cin | S Cout\nFA1 | 1 1  0  | 0  1\nFA2 | 0 1  1  | 0  1\nFA3 | 1 0  1  | 0  1</pre>Intermediate carries: 1 and 1. The last carry is Σ4 = 1, so the sum is <b>1000</b> (5 + 3 = 8)."
     ]
    },
    {
     "h": "The 4-bit adder",
     "pts": [
      "It adds two numbers each consisting of 4 bits. At each point we add the two corresponding bits <b>in addition to any previous carry</b>, so <b>full adders</b> are used. The <b>initial carry C0 is always set to 0</b> (for addition).",
      "<b>Diagram (draw it from right to left):</b> four FA boxes. Box i takes Ai, Bi and Ci, and gives Si and C(i+1). C0 = 0 enters the right box, C1, C2, C3 pass between the boxes, and C4 leaves the left box.",
      "<b>Slide example, 1011 + 0011</b> (the slide shows only the inputs; here is the result):<pre>bit | A B Cin | S Cout\n 0  | 1 1  0  | 0  1 (C1)\n 1  | 1 1  1  | 1  1 (C2)\n 2  | 0 0  1  | 1  0 (C3)\n 3  | 0 1  0  | 1  0 (C4)</pre>Sum = <b>1110</b>, C4 = 0. Check: 11 + 3 = 14.",
      "<b>Book example 4-3, 1100 + 1100:</b> bits 1 and 2 give 0 with no carry; bit 3: 1 + 1 = 0 with carry 1; bit 4: 1 + 1 + 1 = 1 with carry 1. Output carry C4 = 1 and the sum is <b>11000</b> (12 + 12 = 24).",
      "<b>How to write the exam answer</b> (\"design the 4-bit parallel adder, determine the sum and show the intermediate carries\"): (1) draw the four boxes; (2) write S = A ⊕ B ⊕ Cin and Cout = AB + ACin + BCin; (3) make the table above, bit by bit; (4) list C1, C2, C3 and C4; (5) write the sum as C4 S3 S2 S1 S0 and check it in decimal.",
      "Book words: a group of four bits is a <b>nibble</b>. C1, C2 and C3 are <b>internal carries</b>, C0 is the input carry and C4 is the output carry. To make a 4-bit adder from two 2-bit adders, connect the carry output of one to the carry input of the other."
     ],
     "fig": [
      "lo-ripple"
     ],
     "figAt": {
      "lo-ripple": 2
     },
     "figH": {
      "lo-ripple": "The carry walks from right to left"
     }
    },
    {
     "h": "Subtractor and adder-subtractor",
     "pts": [
      "<b>A − B is equivalent to A + (−B).</b> In 2's complement, −B is made by inverting all the bits of B and adding 1. So the adder can subtract.",
      "<b>Subtractor circuit:</b> the 4-bit adder with an <b>inverter on every B input</b> and the <b>initial carry set to 1</b>. The inverters give the 1's complement of B, and the carry-in of 1 adds the missing 1.",
      "<b>Adder-subtractor:</b> replace each inverter by an <b>XOR gate</b> with inputs Bi and a control line <b>M</b>. The same M is also the initial carry C0.",
      "<b>Why XOR:</b> B ⊕ 0 = B and B ⊕ 1 = B'. So M = 0 passes B and adds 0: the circuit <b>adds</b>. M = 1 inverts B and adds 1: the circuit <b>subtracts</b>.",
      "<b>Worked example, 0111 − 0011 (7 − 3):</b> M = 1, B' = 1100. 0111 + 1100 + 1 = 1 0100. The result is S = <b>0100</b> = 4, and C4 = 1 is not part of the answer ‡.",
      "<b>Worked example, 0011 − 0101 (3 − 5):</b> 0011 + 1010 + 1 = 0 1110. C4 = 0 and S = <b>1110</b>, which is the 2's complement form of −2 ‡.",
      "‡ The slide's adder-subtractor drawing also has loose wires taken from C3 and C4 that end nowhere. In the usual drawing they enter one more XOR gate, whose output 1 signals an overflow of signed numbers."
     ],
     "table": [
      [
       "Control M",
       "XOR output",
       "Initial carry C0",
       "Operation"
      ],
      [
       "0",
       "B (unchanged)",
       "0",
       "A + B"
      ],
      [
       "1",
       "B' (inverted)",
       "1",
       "A + B' + 1 = A − B"
      ]
     ],
     "fig": [
      "lo-addsub"
     ],
     "figAt": {
      "lo-addsub": 3
     },
     "figH": {
      "lo-addsub": "One switch M: add or subtract"
     }
    },
    {
     "h": "Comparators: are two numbers equal?",
     "pts": [
      "<b>The basic function of a comparator</b> is to compare the magnitudes of two binary quantities to determine the relationship of those quantities. In its simplest form it tells whether two numbers are equal.",
      "<b>One bit:</b> the exclusive-NOR gate can be used as a basic comparator, because its output is a <b>0 if the two input bits are not equal</b> and a <b>1 if the input bits are equal</b>.",
      "<b>Two bits:</b> an additional XNOR gate is necessary. G1 compares the LSBs A0, B0; G2 compares the MSBs A1, B1; an <b>AND gate</b> joins them. Its output indicates equality (1) or inequality (0).",
      "<b>Slide example (a) 10 and 10:</b> G1: 0, 0 gives 1; G2: 1, 1 gives 1; AND = <b>1, equal</b>. <b>(b) 11 and 10:</b> G1: 1, 0 gives 0; G2: 1, 1 gives 1; AND = <b>0, not equal</b>.",
      "<b>Any number of bits:</b> one XNOR per bit pair and one AND gate with that many inputs. For 4 bits: \\[E=z_3z_2z_1z_0,\\quad z_i=\\overline{x_i\\oplus y_i}\\] The AND gate sets the condition that all corresponding bits must be equal.",
      "<b>Trap:</b> XOR gives 1 for <i>different</i> bits, so it signals inequality. XNOR gives 1 for <i>equal</i> bits."
     ],
     "table": [
      [
       "A",
       "B",
       "A XNOR B",
       "Meaning"
      ],
      [
       "0",
       "0",
       "1",
       "Equal"
      ],
      [
       "0",
       "1",
       "0",
       "Not equal"
      ],
      [
       "1",
       "0",
       "0",
       "Not equal"
      ],
      [
       "1",
       "1",
       "1",
       "Equal"
      ]
     ],
     "fig": [
      "lo-equal"
     ],
     "figAt": {
      "lo-equal": 4
     },
     "figH": {
      "lo-equal": "Four pairs must agree: the equality comparator"
     }
    },
    {
     "h": "Book: which number is larger?",
     "pts": [
      "Fixed-function comparators have three outputs: <b>A &gt; B</b>, <b>A = B</b> and <b>A &lt; B</b>. The symbol is a box marked COMP with inputs A0 to A3 and B0 to B3.",
      "<b>Procedure:</b> start with the highest-order bits. (1) If A3 = 1 and B3 = 0, then A &gt; B. (2) If A3 = 0 and B3 = 1, then A &lt; B. (3) If A3 = B3, examine the next lower bit position.",
      "When an inequality is found, any other inequalities in lower-order positions <b>must be ignored</b>: the highest-order indication takes precedence.",
      "<b>Book example:</b> A = 0110 and B = 0011. A3 = B3 = 0; then A2 = 1 and B2 = 0, so <b>A &gt; B is HIGH and the other outputs are LOW</b> (6 &gt; 3)."
     ],
     "fig": [
      "lo-mag"
     ],
     "figAt": {
      "lo-mag": 2
     },
     "figH": {
      "lo-mag": "Who is larger? Stop at the first difference"
     }
    },
    {
     "h": "Book: ripple carry and look-ahead carry",
     "pts": [
      "Parallel adders are of two types by the way they handle the internal carries: <b>ripple carry</b> and <b>look-ahead carry</b>. Externally both are the same in inputs and outputs. The difference is the <b>speed</b>: look-ahead is much faster.",
      "<b>Ripple carry adder:</b> the carry output of each full-adder is connected to the carry input of the next higher-order <b>stage</b> (a stage is one full-adder). No stage can finish until its input carry arrives, which causes a time delay.",
      "<b>Carry propagation delay</b> of a full-adder: the time from the application of the input carry until the output carry occurs (A and B already present). The <b>worst-case addition time</b> is the total through all stages. In the book figure: 4 stages × 8 ns = <b>32 ns</b>.",
      "<b>Look-ahead carry adder:</b> it anticipates the output carry of each stage from the inputs, by carry generation or carry propagation, so it removes the ripple delay.",
      "<b>Carry generation:</b> the full-adder makes a carry by itself, only when both input bits are 1s: \\[C_g=AB\\] <b>Carry propagation:</b> the input carry passes to the output when either or both input bits are 1s: \\[C_p=A+B\\]",
      "\\[C_{out}=C_g+C_pC_{in}\\] ‡ The book prints a minus sign here (\"Cg − CpCin\"); its own words (\"OR\") and its next page show that it is a plus.",
      "For four stages, all in terms of the inputs and Cin1: \\[C_{out1}=C_{g1}+C_{p1}C_{in1}\\] \\[C_{out2}=C_{g2}+C_{p2}C_{g1}+C_{p2}C_{p1}C_{in1}\\] \\[C_{out3}=C_{g3}+C_{p3}C_{g2}\\] \\[\\quad+C_{p3}C_{p2}C_{g1}+C_{p3}C_{p2}C_{p1}C_{in1}\\]",
      "The fourth is Cout4 = Cg4 + Cp4·Cout3, opened the same way: \\[C_{out4}=C_{g4}+C_{p4}C_{g3}+C_{p4}C_{p3}C_{g2}\\] \\[\\quad+C_{p4}C_{p3}C_{p2}C_{g1}+C_{p4}C_{p3}C_{p2}C_{p1}C_{in1}\\]",
      "The 74HC283 4-bit adder is a look-ahead carry adder. When two or more are cascaded, the carry ripples between the chips, so the result is a <b>combination</b> of look-ahead (inside) and ripple carry (between)."
     ],
     "fig": [
      "lo-lookahead"
     ],
     "figAt": {
      "lo-lookahead": 6
     },
     "figH": {
      "lo-lookahead": "Waiting for the carry, or working it out ahead"
     }
    }
   ],
   "cards": [
    [
     "Combinational logic",
     "Consists of logic gates only; memoryless; outputs at any time determined by the current values of the inputs. Examples: half adder, full adder, MUX, decoder, encoder."
    ],
    [
     "Sequential logic",
     "Consists of logic gates and memory element; has memory; outputs determined by previous output and current values of inputs. Examples: flip-flop, register, counter."
    ],
    [
     "Rules of combinational composition (4)",
     "Every element is combinational. Every node is either an input or connects to exactly one output. Functional specification of outputs in terms of inputs. No cyclic paths."
    ],
    [
     "Half-adder: inputs, outputs, equations",
     "Two inputs A, B; two outputs. S = A XOR B = A'B + AB'. C = AB. One XOR gate and one AND gate."
    ],
    [
     "Full-adder: inputs and outputs",
     "Three inputs (A, B, Cin) and two outputs (sum S and output carry Cout)."
    ],
    [
     "Basic difference between full-adder and half-adder",
     "The full-adder accepts an input carry; the half-adder does not."
    ],
    [
     "Full-adder equations",
     "S = A XOR B XOR Cin. Cout = AB + ACin + BCin."
    ],
    [
     "Full-adder from half-adders",
     "Two half-adders and one OR gate. S = (A XOR B) XOR Cin, Cout = AB + (A XOR B)Cin."
    ],
    [
     "Full-adder: quick way to read the outputs",
     "Count the ones in A, B, Cin. Odd count: S = 1. Two or more: Cout = 1."
    ],
    [
     "What does an n-bit parallel adder add?",
     "Two n-bit binary numbers, with n full-adders, one for each bit position."
    ],
    [
     "How are the full-adders connected in a parallel adder?",
     "The carry output of each adder goes to the carry input of the next higher-order adder. The initial carry is 0 and the last carry is the MSB of the result."
    ],
    [
     "Subtraction with an adder",
     "A - B = A + (-B): invert every B bit and set the initial carry to 1."
    ],
    [
     "Adder-subtractor: role of M",
     "M is one input of the XOR gate on each B bit, and it is also the initial carry. M = 0 adds, M = 1 subtracts."
    ],
    [
     "Why XOR gates in the adder-subtractor?",
     "B XOR 0 = B (passes) and B XOR 1 = B' (inverts), so M decides whether B is inverted."
    ],
    [
     "Basic 1-bit comparator",
     "The exclusive-NOR gate: output 1 if the two bits are equal, 0 if they are not equal."
    ],
    [
     "Equality comparator for two n-bit numbers",
     "n XNOR gates (one for each pair of bits) into one n-input AND gate. Output 1 = equal, 0 = not equal."
    ],
    [
     "How to find the larger of two numbers",
     "Start with the highest-order bits. If they differ, the number with 1 is greater. If they are equal, examine the next lower bit."
    ],
    [
     "Ripple carry adder",
     "The carry output of each full-adder is connected to the carry input of the next higher-order stage, so the delays of the stages add up."
    ],
    [
     "Look-ahead carry adder",
     "Anticipates the output carry of each stage from the inputs, by carry generation or carry propagation. Much faster than ripple carry."
    ],
    [
     "Carry generation and carry propagation",
     "Cg = AB (both bits are 1). Cp = A + B (either or both are 1). Cout = Cg + Cp.Cin."
    ]
   ],
   "qa": [
    [
     "Use a 4-bit parallel adder to find the sum and output carry for the addition of 1100 and 1100 if the input carry is 0. Show the design and the intermediate carries (the same steps answer the 15-mark question of Final 2023/2024 first term, 1010 + 1011).",
     "Design: four full-adders in a row. Each takes Ai, Bi and the carry of the adder on its right; the initial carry is 0 and the carry outputs are connected to the next carry inputs. Each full-adder: S = A XOR B XOR Cin, Cout = AB + ACin + BCin. Addition from the right: bit 1: 0+0+0, S = 0, C1 = 0. Bit 2: 0+0+0, S = 0, C2 = 0. Bit 3: 1+1+0, S = 0, C3 = 1. Bit 4: 1+1+1, S = 1, C4 = 1. The output carry becomes the most significant bit: sum = 11000. Check: 12 + 12 = 24.",
     "Book example 4-3"
    ],
    [
     "Determine the sum generated by the 3-bit parallel adder and show the intermediate carries when the binary numbers 101 and 011 are being added.",
     "FA1: 1 + 1 + 0 gives sum 0, carry 1. FA2: 0 + 1 + 1 gives sum 0, carry 1. FA3: 1 + 0 + 1 gives sum 0, carry 1. The intermediate carries are 1 and 1, and the last carry is the MSB. Sum = 1000 (5 + 3 = 8).",
     "Lecture example"
    ],
    [
     "Apply each of the following sets of binary numbers to the 2-bit comparator inputs and determine the output: (a) 10 and 10, (b) 11 and 10.",
     "(a) LSBs 0 and 0: XNOR gives 1. MSBs 1 and 1: XNOR gives 1. AND of 1 and 1 = 1, so the numbers are equal. (b) LSBs 1 and 0: XNOR gives 0. MSBs 1 and 1: XNOR gives 1. AND of 0 and 1 = 0, so they are not equal.",
     "Lecture example"
    ],
    [
     "Compare combinational and sequential logic circuits, with examples.",
     "Combinational: consists of logic gates only, memoryless, outputs at any time determined by the current values of the inputs; for example half adder, full adder, MUX, decoder, encoder. Sequential: consists of logic gates and memory element, has memory, outputs determined by the previous output and the current values of the inputs; for example flip-flop, register, counter."
    ],
    [
     "Design a full-adder: truth table idea, K-map results and circuit. Then show how to build it from half-adders.",
     "Inputs A, B, Cin; outputs S and Cout. S = 1 in the rows 001, 010, 100, 111; no two are adjacent in the K-map, so S = A'B'Cin + A'BCin' + AB'Cin' + ABCin = A XOR B XOR Cin. Cout = 1 in the rows 011, 101, 110, 111; three pairs give Cout = AB + ACin + BCin. Circuit: one 3-input XOR for S, three AND gates and one OR for Cout. With half-adders: the first adds A and B; the second adds that sum and Cin and gives S; an OR gate joins the two carries: Cout = AB + (A XOR B)Cin."
    ],
    [
     "Explain how one circuit can add and subtract two 4-bit numbers, and use it for 1010 - 0110.",
     "Put an XOR gate on every B input; its second input is the control M, and M is also the initial carry. M = 0: B passes and the circuit gives A + B. M = 1: B is inverted and 1 is added, so it gives A + (-B) = A - B. For 1010 - 0110, M = 1: B' = 1001. Bit 0: 0+1+1 = 0 carry 1. Bit 1: 1+0+1 = 0 carry 1. Bit 2: 0+0+1 = 1 carry 0. Bit 3: 1+1+0 = 0 carry 1. S = 0100, that is 10 - 6 = 4 (the last carry is not part of the answer ‡)."
    ],
    [
     "Design a circuit that gives 1 when two 3-bit numbers X and Y are equal. Test it for 110, 110 and for 110, 100.",
     "Three XNOR gates compare x0 with y0, x1 with y1, x2 with y2; a 3-input AND gate joins them: E = (x2 XNOR y2)(x1 XNOR y1)(x0 XNOR y0). For 110 and 110 all three XNOR outputs are 1, so E = 1. For 110 and 100 the middle pair is 1 and 0, its XNOR gives 0, so E = 0."
    ],
    [
     "What is the difference between a ripple carry adder and a look-ahead carry adder?",
     "Both have the same inputs and outputs; the difference is speed. In the ripple carry adder each stage waits for the carry output of the previous stage, so the delays add: 4 stages of 8 ns take 32 ns in the worst case. The look-ahead carry adder computes every carry directly from the inputs with Cg = AB, Cp = A + B and Cout = Cg + Cp.Cin, so there is no waiting for a ripple and it is much faster."
    ]
   ],
   "quiz": [
    {
     "q": "A half-adder adds two binary bits.",
     "o": [
      [
       "True",
       "Correct. The half-adder accepts two binary digits, A and B, and gives their sum bit and carry bit."
      ],
      [
       "False",
       "False would fit \"three binary bits\": adding three bits (with an input carry) is the job of the full-adder."
      ]
     ],
     "a": 0,
     "src": "Book chapter 4 exercise"
    },
    {
     "q": "A full adder adds two bits and produces two outputs.",
     "o": [
      [
       "True",
       "The two outputs are right, but the number of added bits is not: the input carry Cin is a third bit that is also added."
      ],
      [
       "False",
       "Correct. The full-adder adds three bits, A, B and the input carry. Adding only two bits describes the half-adder. The exam sentence with \"three bits\" is the true one."
      ]
     ],
     "a": 1,
     "src": "Book chapter 4 exercise"
    },
    {
     "q": "A full-adder can be realized only by using 2-input XOR gates.",
     "o": [
      [
       "True",
       "Two 2-input XOR gates give the sum only. The output carry needs AND and OR gates, for example AB + ACin + BCin."
      ],
      [
       "False",
       "Correct. The carry function AB + ACin + BCin is made with AND and OR gates, so XOR gates alone are not enough."
      ]
     ],
     "a": 1,
     "src": "Book chapter 4 exercise"
    },
    {
     "q": "The output of a comparator is 0 when the two binary inputs given are equal.",
     "o": [
      [
       "True",
       "It is the opposite: an output of 0 from the XNOR/AND comparator indicates inequality."
      ],
      [
       "False",
       "Correct. The XNOR gate gives 1 for equal bits and the AND gate then gives 1, so equality is indicated by 1 (HIGH)."
      ]
     ],
     "a": 1,
     "src": "Book chapter 4 exercise"
    },
    {
     "q": "A half-adder is characterized by",
     "o": [
      [
       "two inputs and two outputs",
       "Correct. A and B go in, the sum bit and the carry bit come out."
      ],
      [
       "three inputs and two outputs",
       "Three inputs means there is an input carry, and that is the full-adder."
      ],
      [
       "two inputs and three outputs",
       "There are only two results to give, sum and carry; no adder here has three outputs."
      ],
      [
       "two inputs and one output",
       "One output would lose the carry of 1 + 1 = 10."
      ]
     ],
     "a": 0,
     "src": "Book chapter 4 exercise"
    },
    {
     "q": "A full-adder is characterized by",
     "o": [
      [
       "two inputs and two outputs",
       "This is the half-adder, which has no input carry."
      ],
      [
       "three inputs and two outputs",
       "Correct. The inputs are A, B and Cin; the outputs are the sum and Cout."
      ],
      [
       "two inputs and three outputs",
       "It reverses the numbers: the three belongs to the inputs, the two to the outputs."
      ],
      [
       "two inputs and one output",
       "It leaves out both the input carry and the output carry."
      ]
     ],
     "a": 1,
     "src": "Book chapter 4 exercise"
    },
    {
     "q": "The inputs to a full adder are A = 1, B = 0, Cin = 1. The outputs are",
     "o": [
      [
       "Σ = 0, Cout = 1",
       "Correct. 1 + 0 + 1 = 10 in binary: sum 0 and output carry 1."
      ],
      [
       "Σ = 1, Cout = 0",
       "This is the result when only one of the three inputs is 1; here two of them are 1."
      ],
      [
       "Σ = 0, Cout = 0",
       "Both zero happens only in the first row, when all three inputs are 0."
      ],
      [
       "Σ = 1, Cout = 1",
       "Both one needs all three inputs at 1: 1 + 1 + 1 = 11."
      ]
     ],
     "a": 0,
     "src": "Book chapter 4 exercise"
    },
    {
     "q": "To expand a 2-bit parallel adder to a 4-bit parallel adder, you must",
     "o": [
      [
       "use two 2-bit adders with no interconnections",
       "Without a connection the carry of the lower half is lost, for example in 0011 + 0001."
      ],
      [
       "use two 2-bit adders and connect the sum outputs of one to the bit inputs of the other",
       "The sum outputs are part of the final answer; they are not data for the higher bits."
      ],
      [
       "use four 2-bit adders with no interconnections",
       "Four 2-bit adders have 8 bit positions, twice the need, and still no carry passes between them."
      ],
      [
       "use two 2-bit adders with the carry output of one connected to the carry input of the other",
       "Correct. The lower adder handles bits 0 and 1, and its carry output enters the adder of bits 2 and 3."
      ]
     ],
     "a": 3,
     "src": "Book chapter 4 exercise"
    },
    {
     "q": "If a 74HC85 magnitude comparator has A = 1000 and B = 1010, the outputs are",
     "o": [
      [
       "A > B = 0, A &lt; B = 0, A = B = 0",
       "One of the three relations is always true, so all three outputs cannot be 0."
      ],
      [
       "A > B = 0, A &lt; B = 0, A = B = 1",
       "The numbers are not equal: bit 1 is 0 in A and 1 in B."
      ],
      [
       "A > B = 0, A &lt; B = 1, A = B = 0",
       "Correct. A3 = B3 and A2 = B2; at bit 1 A has 0 and B has 1, so A is less than B (8 and 10)."
      ],
      [
       "A > B = 0, A &lt; B = 1, A = B = 1",
       "A number cannot be less than and equal to the other one at the same time."
      ]
     ],
     "a": 2,
     "src": "Book chapter 4 exercise"
    },
    {
     "q": "The 3-bit parallel adder adds 101 and 011. The complete sum, with the last carry as its MSB, is",
     "o": [
      [
       "1000",
       "Correct. 5 + 3 = 8: the three sum bits are 000 and the last carry, 1, is the MSB."
      ],
      [
       "000",
       "These are only the three sum bits; the output carry of FA3 was forgotten."
      ],
      [
       "110",
       "This is 101 XOR 011: the bits were added without any carry."
      ],
      [
       "111",
       "This is 101 OR 011 taken bit by bit; it is not an addition."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "The numbers 11 and 10 are applied to the 2-bit equality comparator (G1 compares the LSBs, G2 the MSBs). The outputs of G1, G2 and the AND gate are",
     "o": [
      [
       "1, 1, 1",
       "This is the case of two equal numbers, such as 10 and 10."
      ],
      [
       "1, 0, 0",
       "It swaps the gates: the LSBs are the ones that differ, so G1 is the gate with 0."
      ],
      [
       "0, 1, 1",
       "The gate values are right but an AND gate with a 0 input cannot give 1."
      ],
      [
       "0, 1, 0",
       "Correct. LSBs 1 and 0 differ, so G1 = 0; MSBs are both 1, so G2 = 1; 0 AND 1 = 0, not equal."
      ]
     ],
     "a": 3,
     "src": "Lecture example"
    },
    {
     "q": "In the 4-bit adder, 1011 and 0011 are added with C0 = 0. The carries C1, C2, C3, C4 are",
     "o": [
      [
       "1, 1, 0, 0",
       "Correct. Bit 0: 1+1 gives C1 = 1. Bit 1: 1+1+1 gives C2 = 1. Bit 2: 0+0+1 gives C3 = 0. Bit 3: 1+0+0 gives C4 = 0."
      ],
      [
       "1, 1, 1, 0",
       "C3 is wrong: bit 2 adds 0 + 0 + 1 = 1, a sum with no carry."
      ],
      [
       "0, 0, 1, 1",
       "The carries are listed in reverse order; the addition starts at the right-most full-adder."
      ],
      [
       "1, 0, 0, 0",
       "C2 is wrong: bit 1 has 1 + 1 plus the incoming carry, which gives carry 1."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "In a full-adder the sum output is 1 when",
     "o": [
      [
       "at least two of the three inputs are 1",
       "This is the condition for the output carry Cout, not for the sum."
      ],
      [
       "an even number of the three inputs are 1",
       "With zero or two ones the sum bit is 0, as in 1 + 1 + 0 = 10."
      ],
      [
       "an odd number of the three inputs are 1",
       "Correct. S is the exclusive-OR of A, B and Cin, which is 1 for one or three ones."
      ],
      [
       "exactly one of the three inputs is 1",
       "Incomplete: the sum is also 1 when all three inputs are 1."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which parts are needed to build one full-adder from half-adders?",
     "o": [
      [
       "Two half-adders and one OR gate",
       "Correct. The second half-adder adds Cin to the first sum, and the OR gate joins the two carries."
      ],
      [
       "Two half-adders and one AND gate",
       "The two carries are never 1 together, so an AND gate would keep Cout at 0 all the time."
      ],
      [
       "Two half-adders and one inverter",
       "An inverter has one input, so it cannot join the two carries into one Cout."
      ],
      [
       "One half-adder and one AND gate",
       "One half-adder adds only two bits, so Cin would never be added to the sum."
      ]
     ],
     "a": 0
    },
    {
     "q": "A 4-bit parallel adder with C0 = 0 adds 1001 and 0111. The outputs are",
     "o": [
      [
       "C4 = 0, S = 1110",
       "This is 1001 XOR 0111: the carries were not passed from one adder to the next."
      ],
      [
       "C4 = 0, S = 0000",
       "The sum bits are right, but the last carry of 1 + 0 + 1 = 10 was dropped."
      ],
      [
       "C4 = 1, S = 0001",
       "This would be 17, one more than 9 + 7; it is the result with an initial carry of 1."
      ],
      [
       "C4 = 1, S = 0000",
       "Correct. 9 + 7 = 16 = 10000: every position gives sum 0 and carry 1."
      ]
     ],
     "a": 3
    },
    {
     "q": "An adder-subtractor has A = 1001, B = 0100 and M = 1. The sum outputs S3 S2 S1 S0 are",
     "o": [
      [
       "1101",
       "This is 9 + 4 = 13, the result with M = 0."
      ],
      [
       "0101",
       "Correct. M = 1 gives A + B' + 1 = 1001 + 1011 + 1 = 1 0101, so S = 0101 = 9 - 4."
      ],
      [
       "0100",
       "This is A + B' without the initial carry of 1: the 1's complement was used, not the 2's complement."
      ],
      [
       "1011",
       "This is only the inverted B, before it is added to A."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which gate gives 1 when its two input bits are equal?",
     "o": [
      [
       "XOR",
       "The exclusive-OR gives 1 when the bits are different, the opposite of equality."
      ],
      [
       "XNOR",
       "Correct. The exclusive-NOR output is 1 for 00 and 11, so it is the basic comparator."
      ],
      [
       "AND",
       "The AND gate gives 0 for 00, although these two bits are equal."
      ],
      [
       "NOR",
       "The NOR gate gives 0 for 11, although these two bits are equal."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which statement breaks the rules of combinational composition?",
     "o": [
      [
       "Every element of it is combinational.",
       "This is the first rule, so a circuit that has it obeys the rules."
      ],
      [
       "Every node is an input or connects to exactly one output.",
       "This is the second rule on the slide, not a violation."
      ],
      [
       "The outputs are specified in terms of the inputs.",
       "This is the functional specification that the rules ask for."
      ],
      [
       "The circuit contains a cyclic path (feedback).",
       "Correct. A combinational circuit must contain no cyclic paths; feedback gives it memory."
      ]
     ],
     "a": 3
    },
    {
     "q": "A combinational logic circuit has memory elements.",
     "o": [
      [
       "True",
       "Memory elements are the mark of the sequential circuit, such as a flip-flop, a register or a counter (L6)."
      ],
      [
       "False",
       "Correct. A combinational circuit consists of logic gates only and is memoryless (L6, Types of logic circuits)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "A full adder is not needed in the construction of a parallel adder.",
     "o": [
      [
       "True",
       "Without full adders the carry of one position could not be added to the next position (L6)."
      ],
      [
       "False",
       "Correct. Two or more full-adders are connected to form parallel binary adders, one for each bit position (L6, Parallel binary adders)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "The output of a combinational logic circuit depends on previous inputs.",
     "o": [
      [
       "True",
       "Dependence on the past needs memory, and that is a sequential circuit (L6)."
      ],
      [
       "False",
       "Correct. Its outputs at any time are determined by the current values of the inputs only (L6, Types of logic circuits)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "In Adder-Subtractor, to subtract we put the initial carry ( C ) is equal to:",
     "o": [
      [
       "1",
       "Correct. A - B = A + (-B), and -B in 2's complement is the inverted B plus 1. The XOR gates invert B and the initial carry of 1 (M = 1) adds the 1 (L6, Subtractor and Adder-Subtractor)."
      ],
      [
       "0",
       "With 0 the circuit adds: the XOR gates pass B unchanged, and no 1 is added."
      ],
      [
       "complement of C",
       "The initial carry is a fixed control value M, not the inverse of another carry."
      ],
      [
       "Both 0 and complement of C",
       "0 is the case of addition, so a choice that contains 0 cannot be right for subtraction."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "A 6-bit parallel adder can add:",
     "o": [
      [
       "Two 3-bit binary numbers",
       "Two 3-bit numbers need only a 3-bit adder, three full adders."
      ],
      [
       "6-bit in sequence",
       "Adding bits in sequence would be a serial operation; here all positions are added in parallel."
      ],
      [
       "6 bits at a time",
       "It takes 12 input bits at a time, six from each number, not 6."
      ],
      [
       "Two 6-bit binary numbers",
       "Correct. A parallel adder uses one full adder for each bit position, so 6 full adders add two 6-bit binary numbers (L6, Parallel binary adders)."
      ]
     ],
     "a": 3,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "Examples of combinational logic circuit:",
     "o": [
      [
       "Half Adder, MUX, Decoder, Encoder",
       "Correct. All four are on the slide of combinational examples: they consist of gates only and have no memory (L6, Types of logic circuits)."
      ],
      [
       "Half Adder, Full Adder, MUX, Register",
       "The register is built from flip-flops, so it has memory and is sequential (L6)."
      ],
      [
       "Half Adder, counter, MUX, Decoder",
       "The counter has memory (it remembers its count), so it is sequential (L6)."
      ],
      [
       "Flip-flop, Full Adder, MUX",
       "The flip-flop is the memory element itself, a sequential example (L6)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, first level, Exam 2022/23 Second term"
    },
    {
     "q": "A 4-bit parallel adder can add:",
     "o": [
      [
       "Four 2-bit binary numbers",
       "It adds two numbers, not four; the 4 is the number of bits in each number."
      ],
      [
       "Two 4-bit binary numbers",
       "Correct. A parallel adder uses one full adder for each bit position, so 4 full adders add two 4-bit binary numbers (L6, Parallel binary adders)."
      ],
      [
       "Three bits at a time",
       "Adding three bits at a time is the job of one full adder (A, B and input carry)."
      ],
      [
       "Three bits in sequence",
       "Adding bit after bit would be a serial operation; here all positions are added in parallel."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, first level"
    },
    {
     "q": "Adder, decoder and Mux are examples of Combinational circuits.",
     "o": [
      [
       "True",
       "Correct. All three are on the slide of combinational circuits: adder, decoder, multiplexer (L6, Examples of combinational circuits)."
      ],
      [
       "False",
       "False would need one of them to have memory, but all three consist of gates only (L6)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, second level"
    },
    {
     "q": "A half-adder has a carry output only.",
     "o": [
      [
       "True",
       "The sum output is missing from the sentence: S = A XOR B is produced beside C = AB (L6, Half-adder)."
      ],
      [
       "False",
       "Correct. A half-adder has two outputs: a sum bit S and a carry bit C (L6, Half-adder)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 First term, Exam 2022/23 First term, English program"
    },
    {
     "q": "When the input bits are both “1” and the input carry bit is “1”, the sum output of a full adder is “1”.",
     "o": [
      [
       "True",
       "Correct. 1 + 1 + 1 = 11 in binary, so the sum is 1 and the output carry is 1 (last row of the full-adder table, L6)."
      ],
      [
       "False",
       "Sum = 0 belongs to the rows with exactly two 1s, such as 1 + 1 + 0 = 10 (L6, Full-adder truth table)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 First term"
    },
    {
     "q": "Examples of Combinational logic circuit:",
     "o": [
      [
       "Flip-flop, Register and counter",
       "These three are exactly the examples of sequential circuits on the slide."
      ],
      [
       "Half Adder, Full Adder, MUX, Decoder",
       "Correct. All four are combinational examples: gates only, no memory (L6, Types of logic circuits)."
      ],
      [
       "Half Adder, counter, MUX, Decoder",
       "The counter has memory (it remembers its count), so it is sequential (L6)."
      ],
      [
       "Flip-flop, Full Adder, MUX",
       "The flip-flop is the memory element itself, a sequential example (L6)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer course"
    },
    {
     "q": "A 3-bit parallel adder can add:",
     "o": [
      [
       "Three 2-bit binary numbers",
       "It adds two numbers, not three; the 3 is the number of bits in each number."
      ],
      [
       "Two 3-bit binary numbers",
       "Correct. A parallel adder uses one full adder for each bit position, so 3 full adders add two 3-bit binary numbers (L6, Parallel binary adders)."
      ],
      [
       "Three bits at a time",
       "Adding three bits at a time is the job of one full adder (A, B and input carry)."
      ],
      [
       "Three bits in sequence",
       "Adding bit after bit would be a serial operation; here all positions are added in parallel."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer course, Exam 2022/23 Second term"
    },
    {
     "q": "Adder, Subtractor and Mux are examples of Combinational circuits.",
     "o": [
      [
       "True",
       "Correct. They consist of logic gates only and have no memory (L6, Types and examples of combinational circuits)."
      ],
      [
       "False",
       "False would need one of them to remember a previous output, but all three depend only on their current inputs (L6)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First term"
    },
    {
     "q": "A full adder adds three bits and produces two outputs.",
     "o": [
      [
       "True",
       "Correct. It accepts two input bits and an input carry, and generates a sum output and an output carry (L6, Full-adder)."
      ],
      [
       "False",
       "Two input bits only is the half-adder; the full adder takes the input carry as its third bit (L6)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "When the input bits are both 0 and the input carry bit is 1, the sum output of a full adder 1",
     "o": [
      [
       "True",
       "Correct. 0 + 0 + 1 = 1, so the sum is 1 and the output carry is 0 (second row of the full-adder table, L6). The word \"is\" is missing in the paper."
      ],
      [
       "False",
       "Sum = 0 with an input carry of 1 needs exactly one more 1 on the inputs, such as 0 + 1 + 1 = 10 (L6)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First term, English program"
    }
   ]
  },
  {
   "n": 7,
   "title": "Decoders, Encoders, Multiplexers and Parity",
   "notes": [
    {
     "h": "Decoder: definition",
     "pts": [
      "This lecture finishes combinational logic with four blocks and one method: <b>decoder, encoder, multiplexer, demultiplexer, parity generator/checker</b>. All are combinational: gates only, no memory.",
      "<b>A decoder is a digital circuit that detects the presence of a specified combination of bits (code) on its inputs and indicates the presence of that code by a specified output level.</b> (Asked word for word.)",
      "It is a combinational circuit that has <b>n input lines</b> to handle n bits and <b>from one to 2<sup>n</sup> output lines</b> to indicate the presence of one or more n-bit combinations. The figure is a box \"N to 2<sup>N</sup> decoder\".",
      "For any valid input code <b>only one output is active at a time</b>.",
      "Names: 2-to-4, 3-to-8, 4-to-16 decoder (inputs to outputs). The book also calls the 4-line-to-16-line decoder a <b>1-of-16 decoder</b>, because one of the sixteen outputs is activated."
     ]
    },
    {
     "h": "The 2-to-4 line decoder",
     "pts": [
      "<b>Truth table:</b> inputs A and B, outputs Q0 to Q3. Each row has exactly one 1: the output whose number equals the binary number AB.",
      "<b>Equations</b> (read from the table):<br>Q0 = A'B'<br>Q1 = A'B<br>Q2 = AB'<br>Q3 = AB",
      "<b>Circuit:</b> two inverters give A' and B'. Four data lines A, B, A', B' run down the figure, and four 2-input AND gates take the right pair for each output.",
      "Constructing this decoder with logic gates was a written question of 10 marks (Summer 2022/23): table, equations, circuit.",
      "<b>Enable input E ‡</b> (used in Sheet 2): with E = 1 the decoder works as above. With E = 0 all outputs are 0. In the circuit E enters every AND gate, for example Q2 = E.A.B'."
     ],
     "table": [
      [
       "A",
       "B",
       "Q0",
       "Q1",
       "Q2",
       "Q3"
      ],
      [
       "0",
       "0",
       "1",
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "1",
       "0",
       "1",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "0",
       "0",
       "1",
       "0"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "0",
       "1"
      ]
     ],
     "fig": [
      "lo-decoder"
     ],
     "figAt": {
      "lo-decoder": 4
     },
     "figH": {
      "lo-decoder": "The 2-to-4 decoder, live: one code, one output"
     }
    },
    {
     "h": "The basic binary decoder: detecting one code",
     "pts": [
      "Suppose you need to determine when a binary <b>1001</b> occurs on the inputs. An <b>AND gate</b> can be used as the basic decoding element because it produces a HIGH output only when all of its inputs are HIGH.",
      "So all the inputs of the AND gate must be HIGH when 1001 occurs. This is done by <b>inverting the two middle bits</b> (the 0s).",
      "<b>Equation:</b> \\(X=A_3\\,\\overline{A_2}\\,\\overline{A_1}\\,A_0\\), where A3 is the MSB and A0 is the LSB. X is 1 only for 1001.",
      "<b>Book example, decode 1011:</b> complement only the variables that appear as 0 in the desired number. Only A2 is 0, so \\(X=A_3\\,\\overline{A_2}\\,A_1\\,A_0\\): A0, A1 and A3 go directly to the AND gate and A2 goes through an inverter.",
      "<b>Active-LOW output:</b> if a NAND gate is used in place of the AND gate, a <b>LOW</b> output indicates the presence of the code."
     ]
    },
    {
     "h": "The 4-bit decoder (4-to-16)",
     "pts": [
      "To decode all possible combinations of four bits, <b>sixteen decoding gates</b> are required, because 2<sup>4</sup> = 16. It is called a <b>4-line-to-16-line decoder</b> or a <b>1-of-16 decoder</b>.",
      "Output number k has the minterm of k. Examples: output 0 is A3'A2'A1'A0', output 9 is A3A2'A1'A0, output 12 is A3A2A1'A0'.",
      "<b>Active-LOW outputs</b> (the book's table): the selected output is 0 and the other fifteen are 1. Use sixteen NAND gates and inverters. AND gates give active-HIGH outputs.",
      "<b>Example:</b> a 1-of-16 decoder with active-LOW outputs shows a LOW on output 12. The inputs are A3A2A1A0 = 1100."
     ]
    },
    {
     "h": "A 4-to-16 decoder from five 2-to-4 decoders (Sheet 2 and Final 2024/25)",
     "pts": [
      "<b>Question:</b> construct a 4-to-16-line decoder with five 2-to-4-line decoders with enable. Inputs A (MSB), B, C, D; outputs D0 to D15.",
      "<b>Step 1. One selecting decoder</b> takes the two high bits <b>A and B</b>, with its own enable = 1. Its four outputs go to the enables of the other four.",
      "<b>Step 2. Four output decoders</b> all take the two low bits <b>C and D</b>. Only the enabled one can give a 1.",
      "<b>Example ABCD = 1001:</b> AB = 10 enables decoder 2 (D8 to D11), and CD = 01 chooses its output 1, so <b>D9 = 1</b> and all the others are 0. Check: decoder number x 4 + output number = 2 x 4 + 1 = 9.",
      "<b>Count:</b> 4 decoders give the 16 outputs and 1 selects between them: 5 in all. If the question says \"and other gates\", the selecting decoder may be replaced by two inverters and four AND gates."
     ],
     "table": [
      [
       "A B",
       "Enabled decoder",
       "Outputs it drives",
       "Chosen by C D"
      ],
      [
       "0 0",
       "0",
       "D0 to D3",
       "00, 01, 10, 11"
      ],
      [
       "0 1",
       "1",
       "D4 to D7",
       "00, 01, 10, 11"
      ],
      [
       "1 0",
       "2",
       "D8 to D11",
       "00, 01, 10, 11"
      ],
      [
       "1 1",
       "3",
       "D12 to D15",
       "00, 01, 10, 11"
      ]
     ],
     "fig": [
      "lo-tree"
     ],
     "figAt": {
      "lo-tree": 3
     },
     "figH": {
      "lo-tree": "Sixteen outputs from five small decoders"
     }
    },
    {
     "h": "A full adder from a 3-to-8 decoder (Sheet 2 and Final 2023/24)",
     "pts": [
      "<b>Idea:</b> every output of a decoder with active-HIGH outputs is one minterm of its inputs. So <b>any function = the decoder + one OR gate</b> that collects the minterms where the function is 1.",
      "<b>Step 1.</b> The full adder has three inputs A, B, Cin, so we need a <b>3-to-8 decoder</b>: A to the MSB input, Cin to the LSB input.",
      "<b>Step 2.</b> From the truth table:<br><b>Sum = Σ(1, 2, 4, 7)</b><br><b>Cout = Σ(3, 5, 6, 7)</b>",
      "<b>Step 3.</b> Two 4-input OR gates: the first takes outputs 1, 2, 4, 7 and gives Sum; the second takes 3, 5, 6, 7 and gives Cout. Output 0 is not used, and output 7 goes to both gates. If there is an enable, connect it to 1.",
      "If the decoder has active-LOW outputs, use NAND gates in place of the OR gates. ‡"
     ],
     "table": [
      [
       "A",
       "B",
       "Cin",
       "Decoder output",
       "Sum",
       "Cout"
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
       "2",
       "1",
       "0"
      ],
      [
       "0",
       "1",
       "1",
       "3",
       "0",
       "1"
      ],
      [
       "1",
       "0",
       "0",
       "4",
       "1",
       "0"
      ],
      [
       "1",
       "0",
       "1",
       "5",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "0",
       "6",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "1",
       "7",
       "1",
       "1"
      ]
     ],
     "fig": [
      "lo-adder"
     ],
     "figAt": {
      "lo-adder": 3
     },
     "figH": {
      "lo-adder": "A full adder made of a decoder and two ORs"
     }
    },
    {
     "h": "Encoder and the decimal-to-BCD encoder",
     "pts": [
      "<b>An encoder is a combinational logic circuit that essentially performs a \"reverse\" decoder function.</b> The figure shows 2<sup>N</sup> input lines and N output lines.",
      "It accepts an active level on one of its inputs representing a digit, such as a decimal or octal digit, and converts it to a <b>coded output</b>, such as BCD or binary. Encoders can also be devised to encode various symbols and alphabetic characters.",
      "<b>Encoding:</b> the process of converting from familiar symbols or numbers to a coded format.",
      "<b>Decimal-to-BCD encoder:</b> ten inputs, one for each decimal digit, and four outputs corresponding to the BCD code (a 10-line-to-4-line encoder).",
      "<b>Equations</b> (for each output, OR the digits that have a 1 in its column):<br>A3 = 8 + 9<br>A2 = 4 + 5 + 6 + 7<br>A1 = 2 + 3 + 6 + 7<br>A0 = 1 + 3 + 5 + 7 + 9<br>Here 8, 9 and the rest are the names of the input lines and + is OR.",
      "<b>Circuit:</b> four OR gates only. Example: line 9 is HIGH (all the others LOW), so A3 and A0 are HIGH and A2, A1 are LOW: 1001. Line 0 is not connected to any OR gate, because its code is 0000."
     ],
     "table": [
      [
       "Decimal digit",
       "A3",
       "A2",
       "A1",
       "A0"
      ],
      [
       "0",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "0",
       "0",
       "1"
      ],
      [
       "2",
       "0",
       "0",
       "1",
       "0"
      ],
      [
       "3",
       "0",
       "0",
       "1",
       "1"
      ],
      [
       "4",
       "0",
       "1",
       "0",
       "0"
      ],
      [
       "5",
       "0",
       "1",
       "0",
       "1"
      ],
      [
       "6",
       "0",
       "1",
       "1",
       "0"
      ],
      [
       "7",
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "8",
       "1",
       "0",
       "0",
       "0"
      ],
      [
       "9",
       "1",
       "0",
       "0",
       "1"
      ]
     ],
     "fig": [
      "lo-keypad"
     ],
     "figAt": {
      "lo-keypad": 5
     },
     "figH": {
      "lo-keypad": "Press a key, get its BCD code (then press two)"
     }
    },
    {
     "h": "From the book: priority encoder and BCD-to-7-segment decoder",
     "pts": [
      "<b>Problem of the basic encoder:</b> if two input lines are active together the ORs mix the codes. Lines 3 and 4 together give 0011 OR 0100 = 0111, which is 7.",
      "<b>Priority encoder:</b> an encoder in which only the <b>highest value input digit</b> is encoded and any other active input is ignored. Example: an octal-to-binary priority encoder with inputs 0, 2, 5 and 6 active gives 6 = <b>110</b>.",
      "<b>BCD-to-7-segment decoder</b> (in the exercises only): BCD on the inputs, seven outputs that light the segments of a digit display. Segment names ‡: a top, b upper right, c lower right, d bottom, e lower left, f upper left, g middle. For 0100 (digit 4) the active outputs are <b>b, c, f, g</b>."
     ]
    },
    {
     "h": "Multiplexer: definition and the 2:1 design",
     "pts": [
      "<b>A multiplexer (MUX) is a combinational circuit which selects one of the many inputs to a single output.</b> The book also calls it a <b>data selector</b>.",
      "A number of <b>control (select) lines</b> determine which input data is to be routed to the output. So a MUX has several data inputs, one data output, and selection inputs.",
      "<b>n select lines give at most 2<sup>n</sup> input lines</b>: a 2<sup>n</sup>-to-1 multiplexer. 1 out of 4 needs two select lines, 1 of 8 needs <b>three</b>, 1 of 16 needs four. The figure is a rotating switch that joins one of D0 to D3 to Out.",
      "<b>Design a MUX 2:1</b> (10 marks, 2023/24): data inputs D0 and D1, select S, output Y. S = 0 gives Y = D0, S = 1 gives Y = D1. The full truth table is shown here.",
      "<b>K-map</b> (rows S, columns D0D1 in the order 00, 01, 11, 10):<pre>S\\D0D1  00  01  11  10\n0        0   0   1   1\n1        0   1   1   0</pre>Row S = 0: the pair 11, 10 gives D0S'. Row S = 1: the pair 01, 11 gives D1S.",
      "<b>Y = D0S' + D1S</b>",
      "<b>Circuit:</b> one inverter for S', two AND gates (D0 with S', D1 with S), one OR gate. Careful: the table on the slide lists the columns S, D1, D0, while the K-map uses D0D1."
     ],
     "table": [
      [
       "S",
       "D1",
       "D0",
       "Y"
      ],
      [
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "0",
       "1",
       "1"
      ],
      [
       "0",
       "1",
       "0",
       "0"
      ],
      [
       "0",
       "1",
       "1",
       "1"
      ],
      [
       "1",
       "0",
       "0",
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
      ],
      [
       "1",
       "1",
       "1",
       "1"
      ]
     ]
    },
    {
     "h": "The 4:1 multiplexer and its waveforms",
     "pts": [
      "Two select lines S1 (MSB) and S0 choose one of four data inputs. The selected number is the binary number S1S0.",
      "<b>Equation:</b><br>Y = D0S1'S0' + D1S1'S0 + D2S1S0' + D3S1S0",
      "<b>Circuit:</b> four 3-input AND gates, one 4-input OR gate and two inverters (for S1' and S0').",
      "<b>Slide example (waveforms, eight intervals).</b> The select inputs go through the sequence 00, 01, 10, 11 twice, so the output copies D0, D1, D2, D3, D0, D1, D2, D3 in turn.",
      "D0 = 0 1 1 0 1 0 1 0<br>D1 = 0 1 1 1 0 0 1 0<br>D2 = 1 1 0 0 1 1 0 0<br>D3 = 0 0 0 0 1 1 0 1<br>Read D0 in interval 1, D1 in interval 2 and so on: <b>Y = 0 1 0 0 1 0 0 1</b>.",
      "<b>Method:</b> in each interval read the select bits first, then look only at that one data input. The other three do not matter."
     ],
     "table": [
      [
       "S1",
       "S0",
       "Input selected"
      ],
      [
       "0",
       "0",
       "D0"
      ],
      [
       "0",
       "1",
       "D1"
      ],
      [
       "1",
       "0",
       "D2"
      ],
      [
       "1",
       "1",
       "D3"
      ]
     ],
     "fig": [
      "lo-mux"
     ],
     "figAt": {
      "lo-mux": 2
     },
     "figH": {
      "lo-mux": "The 4:1 MUX: turn the switch with S1 and S0"
     }
    },
    {
     "h": "Implementing a function with a 4:1 MUX",
     "pts": [
      "This is a 10-mark question (Final 2023/24 second term). It is not worked on the slides, but it uses only the 4:1 MUX equation. ‡",
      "<b>Method:</b> (1) connect the first two variables to the select lines: S1 = A, S0 = B. (2) Split the truth table into four groups by AB. (3) In each group compare F with the remaining variables: the data input is 0, 1, a variable, its complement, or a small term. (4) Draw the MUX with these inputs.",
      "<b>Three variables, F(A, B, C) = Σ(1, 2, 6, 7)</b> (the table here):<br>AB = 00: F = 0, 1 follows C, so D0 = C<br>AB = 01: F = 1, 0 is opposite to C, so D1 = C'<br>AB = 10: F = 0, 0, so D2 = 0<br>AB = 11: F = 1, 1, so D3 = 1",
      "<b>Four variables, the exam function F(A, B, C, D) = Σ(0, 2, 5, 8, 10, 14):</b> each group has four rows (CD = 00, 01, 10, 11).<br>AB = 00: minterms 0, 2, D0 = D'<br>AB = 01: minterm 5, D1 = C'D<br>AB = 10: minterms 8, 10, D2 = D'<br>AB = 11: minterm 14, D3 = CD'<br>So two inverters and two AND gates are added outside the MUX.",
      "Do not mix the two uses of the letter D: in the answer write the data inputs as D0 to D3 and the variable as D alone."
     ],
     "table": [
      [
       "A B (S1 S0)",
       "C = 0",
       "C = 1",
       "Data input"
      ],
      [
       "0 0",
       "0",
       "1",
       "D0 = C"
      ],
      [
       "0 1",
       "1",
       "0",
       "D1 = C'"
      ],
      [
       "1 0",
       "0",
       "0",
       "D2 = 0"
      ],
      [
       "1 1",
       "1",
       "1",
       "D3 = 1"
      ]
     ],
     "fig": [
      "lo-fmux"
     ],
     "figAt": {
      "lo-fmux": 3
     },
     "figH": {
      "lo-fmux": "Put a function on a 4:1 MUX, group by group"
     }
    },
    {
     "h": "Demultiplexer = data distributor",
     "pts": [
      "<b>A demultiplexer (DEMUX) basically reverses the multiplexing function.</b> It takes digital information from <b>one line</b> and distributes it to a <b>given number of output lines</b>. For this reason it is also known as a <b>data distributor</b>.",
      "<b>1-to-4 DEMUX:</b> one input I, select lines S1 and S0, outputs D0 to D3. The input goes to all four AND gates, and the select lines enable only one gate at a time.",
      "<b>Equations:</b><br>D0 = I.S1'S0'<br>D1 = I.S1'S0<br>D2 = I.S1S0'<br>D3 = I.S1S0",
      "<b>Book example, serial data in = 1 1 0 1 0 0 1 1</b> with the select lines going 00, 01, 10, 11 twice. Each bit goes to the next output:<br>D0 = 1 0 0 0 0 0 0 0<br>D1 = 0 1 0 0 0 0 0 0<br>D2 = 0 0 0 0 0 0 1 0<br>D3 = 0 0 0 1 0 0 0 1",
      "The book notes that <b>decoders can also be used as demultiplexers</b>: connect the data to the enable input and the select lines to the decoder inputs. ‡"
     ],
     "table": [
      [
       "S1",
       "S0",
       "D0",
       "D1",
       "D2",
       "D3"
      ],
      [
       "0",
       "0",
       "I",
       "0",
       "0",
       "0"
      ],
      [
       "0",
       "1",
       "0",
       "I",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "0",
       "0",
       "I",
       "0"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "0",
       "I"
      ]
     ],
     "fig": [
      "lo-demux"
     ],
     "figAt": {
      "lo-demux": 3
     },
     "figH": {
      "lo-demux": "The DEMUX deals the bits like cards"
     }
    },
    {
     "h": "Parity generators and checkers",
     "pts": [
      "<b>Why:</b> errors can occur as digital codes are being transferred from one point to another within a digital system, or while codes are being transmitted from one system to another. A 1 can change to a 0, or a 0 to a 1, because of electrical noise (the book adds component malfunctions).",
      "<b>Parity method of error detection:</b> a <b>parity bit</b> is attached to a group of information bits in order to make the total number of 1s either <b>even or odd</b> (depending on the system).",
      "<b>Basic principle:</b> the sum (disregarding carries) of an <b>even number of 1s is always 0</b>, and the sum of an <b>odd number of 1s is always 1</b>.",
      "This modulo-2 sum is exactly the exclusive-OR, so <b>EX-OR gates</b> are best suited for parity checking and parity generation. Output X = 0 (LOW) for an even number of 1s, X = 1 (HIGH) for an odd number.",
      "<b>Circuits:</b> two bits need one XOR. Four bits need <b>three</b> XOR gates: A0 with A1, A2 with A3, then the two results together. For n bits: n - 1 two-input XOR gates. ‡",
      "<b>Generator, worked ‡:</b> data 1011 has three 1s, so the XOR of the bits is 1. For even parity attach P = 1 (total four 1s). For odd parity attach the complement, P = 0 (total three 1s).",
      "<b>Checker, worked ‡:</b> an even-parity system receives 10110. XOR of all five bits = 1 (three 1s), so there is an error. It receives 11011: XOR = 0 (four 1s), so no error is detected. In an odd-parity system the meaning is reversed.",
      "<b>Limit (L2):</b> parity detects a single bit error, but two changed bits leave the parity as it was, so they are not detected. It never tells which bit is wrong."
     ],
     "table": [
      [
       "Number of 1s in the code",
       "XOR of all bits (X)",
       "Parity"
      ],
      [
       "0, 2, 4, ... (even)",
       "0 (LOW)",
       "even"
      ],
      [
       "1, 3, 5, ... (odd)",
       "1 (HIGH)",
       "odd"
      ]
     ],
     "fig": [
      "lo-paritylink"
     ],
     "figAt": {
      "lo-paritylink": 7
     },
     "figH": {
      "lo-paritylink": "A parity bit against a noisy line"
     }
    },
    {
     "h": "The blocks side by side",
     "pts": [
      "Read each name as \"in to out\" and count the lines. Decoder and demultiplexer have many outputs; encoder has fewer outputs than inputs; multiplexer has exactly one output.",
      "<b>Pairs that reverse each other:</b> encoder and decoder, multiplexer and demultiplexer.",
      "<b>Other names:</b> MUX = data selector, DEMUX = data distributor, 4-to-16 decoder = 1-of-16 decoder."
     ],
     "table": [
      [
       "Block",
       "Data inputs",
       "Outputs",
       "Gates used"
      ],
      [
       "Decoder",
       "n",
       "up to 2^n, one active",
       "AND + inverters"
      ],
      [
       "Encoder",
       "2^n (or 10 for decimal)",
       "n (4 for BCD)",
       "OR"
      ],
      [
       "Multiplexer",
       "2^n, plus n select lines",
       "1",
       "AND, OR, inverters"
      ],
      [
       "Demultiplexer",
       "1, plus n select lines",
       "2^n",
       "AND + inverters"
      ],
      [
       "Parity circuit",
       "the bits of the code",
       "1",
       "XOR"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Decoder",
     "A digital circuit that detects the presence of a specified combination of bits (code) on its inputs and indicates the presence of that code by a specified output level."
    ],
    [
     "Decoder: number of inputs and outputs",
     "n input lines, from one to 2^n output lines. Only one output is active at a time."
    ],
    [
     "Equations of the 2-to-4 decoder",
     "Q0 = A'B', Q1 = A'B, Q2 = AB', Q3 = AB. Circuit: two inverters and four AND gates."
    ],
    [
     "How do you detect 1001 with one gate?",
     "An AND gate with the two middle bits inverted: X = A3.A2'.A1'.A0. With a NAND gate the output is active-LOW."
    ],
    [
     "4-to-16 decoder from 2-to-4 decoders",
     "Five with enable. One takes A, B and drives the four enables. The other four take C, D and give D0 to D15."
    ],
    [
     "Full adder with a 3-to-8 decoder",
     "Sum = OR of outputs 1, 2, 4, 7. Cout = OR of outputs 3, 5, 6, 7."
    ],
    [
     "Encoder",
     "A combinational logic circuit that essentially performs a \"reverse\" decoder function: it accepts an active level on one input representing a digit and converts it to a coded output such as BCD or binary."
    ],
    [
     "Encoding",
     "The process of converting from familiar symbols or numbers to a coded format."
    ],
    [
     "Decimal-to-BCD encoder: lines and equations",
     "Ten inputs, four outputs. A3 = 8 + 9, A2 = 4 + 5 + 6 + 7, A1 = 2 + 3 + 6 + 7, A0 = 1 + 3 + 5 + 7 + 9 (+ is OR)."
    ],
    [
     "Priority encoder",
     "An encoder in which only the highest value input digit is encoded and any other active input is ignored."
    ],
    [
     "Multiplexer (MUX)",
     "A combinational circuit which selects one of the many inputs to a single output. Select lines determine which. Also called a data selector."
    ],
    [
     "Select lines of a multiplexer",
     "n select lines give at most 2^n inputs. 4 inputs: 2 lines, 8 inputs: 3 lines, 16 inputs: 4 lines."
    ],
    [
     "Equation of the 2:1 MUX",
     "Y = D0.S' + D1.S. One inverter, two AND gates, one OR gate."
    ],
    [
     "Equation of the 4:1 MUX",
     "Y = D0.S1'S0' + D1.S1'S0 + D2.S1S0' + D3.S1S0. Four 3-input AND gates, one 4-input OR, two inverters."
    ],
    [
     "Function with a 4:1 MUX: steps",
     "S1 = A, S0 = B. Split the table into four groups by AB. In each group write F in terms of the remaining variables: that is the data input."
    ],
    [
     "Demultiplexer (DEMUX)",
     "It reverses the multiplexing function: takes digital information from one line and distributes it to a given number of output lines. Also known as a data distributor."
    ],
    [
     "Parity bit",
     "A bit attached to a group of information bits to make the total number of 1s either even or odd."
    ],
    [
     "Basic principle of parity checking",
     "The sum of an even number of 1s is always 0, and the sum of an odd number of 1s is always 1 (disregarding carries)."
    ],
    [
     "Which gate is used for parity checking and generation?",
     "EX-OR gates. Four bits need three XOR gates."
    ]
   ],
   "qa": [
    [
     "Implement a full adder using 3-8 decoder and other gates.",
     "Connect A (MSB), B and Cin (LSB) to the inputs of a 3-to-8 decoder; each output is one minterm. From the full-adder truth table Sum = Σ(1, 2, 4, 7) and Cout = Σ(3, 5, 6, 7). Use two 4-input OR gates: the first takes outputs 1, 2, 4, 7 and gives Sum, the second takes outputs 3, 5, 6, 7 and gives Cout. Output 0 is not used. If the decoder has an enable, connect it to 1. Check: ABCin = 101 activates output 5, so Sum = 0 and Cout = 1, and 1 + 0 + 1 = 10 in binary.",
     "Sheet 2, Q1"
    ],
    [
     "Construct a 4-to-16-line decoder with five 2-to-4-line decoders with enable.",
     "Inputs A (MSB), B, C, D. Decoder 1 (the selector) takes A and B with E = 1; its outputs 0, 1, 2, 3 go to the enable inputs of the other four decoders. All four take C and D as inputs. The first gives D0 to D3 (AB = 00), the second D4 to D7 (AB = 01), the third D8 to D11 (AB = 10), the fourth D12 to D15 (AB = 11). Example: ABCD = 1110 enables the fourth decoder (AB = 11) and CD = 10 selects its output 2, so D14 = 1 and the other fifteen outputs are 0.",
     "Sheet 2, Q2"
    ],
    [
     "Determine the logic required to decode the binary number 1011 by producing a HIGH level on the output.",
     "Complement only the variables that appear as 0 in the number. In 1011 only A2 is 0, so X = A3.A2'.A1.A0. Connect A0, A1 and A3 directly to a 4-input AND gate and A2 through an inverter. X is HIGH only for 1011. With a NAND gate in place of the AND gate the output is LOW for 1011.",
     "Book, Example 4-6"
    ],
    [
     "The select inputs S1S0 of a 4:1 MUX go 00, 01, 10, 11, 00, 01, 10, 11. D0 = 01101010, D1 = 01110010, D2 = 11001100, D3 = 00001101 (one bit for each interval). Determine the output waveform.",
     "In each interval the output equals the selected input. Interval 1: D0 = 0. Interval 2: D1 = 1. Interval 3: D2 = 0. Interval 4: D3 = 0. Interval 5: D0 = 1. Interval 6: D1 = 0. Interval 7: D2 = 0. Interval 8: D3 = 1. So Y = 0 1 0 0 1 0 0 1.",
     "Lecture example"
    ],
    [
     "Design a 4:1 multiplexer: selection table, equation and circuit.",
     "Table: S1S0 = 00 selects D0, 01 selects D1, 10 selects D2, 11 selects D3. Each data input passes only for its own code: Y = D0.S1'S0' + D1.S1'S0 + D2.S1S0' + D3.S1S0. Circuit: two inverters for S1' and S0', four 3-input AND gates (one data input and two select signals each) and one 4-input OR gate that gives Y.",
     "Lecture example"
    ],
    [
     "Implement F(A, B, C) = Σ(1, 2, 4, 7) with a 4:1 multiplexer.",
     "Connect S1 = A and S0 = B. AB = 00: minterms 0, 1, F = 0, 1, so D0 = C. AB = 01: minterms 2, 3, F = 1, 0, so D1 = C'. AB = 10: minterms 4, 5, F = 1, 0, so D2 = C'. AB = 11: minterms 6, 7, F = 0, 1, so D3 = C. One inverter gives C'. This function is the Sum output of a full adder."
    ],
    [
     "Compare a multiplexer and a demultiplexer.",
     "A multiplexer selects one of many inputs to a single output; it is a data selector. A demultiplexer reverses this: it takes data from one line and distributes it to a given number of output lines; it is a data distributor. Both use n select lines for 2^n data lines. The 4:1 MUX has four AND gates and an OR gate, the 1-to-4 DEMUX has four AND gates and no OR gate."
    ],
    [
     "How are EX-OR gates used to generate and check parity? Use the data 1101 with even parity.",
     "The modulo-2 sum of the bits is 0 for an even number of 1s and 1 for an odd number, and this sum is the exclusive-OR. Generator: 1 XOR 1 XOR 0 XOR 1 = 1, so P = 1 is attached and the total number of 1s becomes four, which is even. Checker: the receiver takes the XOR of all five bits. 0 means no error detected; if one bit changes, the XOR becomes 1 and shows an error."
    ]
   ],
   "quiz": [
    {
     "q": "Implement a full adder using 3-8 decoder and other gates. Which decoder outputs go to the OR gate that gives the carry out?",
     "o": [
      [
       "1, 2, 4 and 7",
       "These are the rows with an odd number of 1s. Their OR gate gives the Sum, not the carry."
      ],
      [
       "4, 5, 6 and 7",
       "These are the rows where A = 1. In row 4 (100) only one input is 1, so there is no carry."
      ],
      [
       "3, 5, 6 and 7",
       "Correct. The carry is 1 when at least two of A, B, Cin are 1: 011, 101, 110 and 111."
      ],
      [
       "0, 1, 2 and 4",
       "These are the rows where the carry is 0. Their OR would give the complement of Cout."
      ]
     ],
     "a": 2,
     "src": "Sheet 2, Q1"
    },
    {
     "q": "A 4-to-16-line decoder is constructed with five 2-to-4-line decoders with enable. A (MSB) and B enter the selecting decoder, C and D enter the other four. For ABCD = 0110, which output is 1?",
     "o": [
      [
       "D9",
       "This takes CD as the decoder number and AB as the output: 2 x 4 + 1. The high bits AB choose the decoder."
      ],
      [
       "D6",
       "Correct. AB = 01 enables decoder 1 (D4 to D7) and CD = 10 selects its output 2: 1 x 4 + 2 = 6."
      ],
      [
       "D2, D6, D10 and D14 together",
       "All four take CD = 10, but only the decoder with E = 1 gives an output. The other three give 0."
      ],
      [
       "D5",
       "D5 is ABCD = 0101. Here CD = 10, which is output 2 of the enabled decoder, not output 1."
      ]
     ],
     "a": 1,
     "src": "Sheet 2, Q2"
    },
    {
     "q": "An encoder essentially performs a reverse decoder function.",
     "o": [
      [
       "True",
       "Correct. The decoder goes from a code to one active line, the encoder from one active line to a code."
      ],
      [
       "False",
       "It is the definition on the slide. The multiplexer is the one that is reversed by the demultiplexer."
      ]
     ],
     "a": 0,
     "src": "Book, Chapter 4 exercises"
    },
    {
     "q": "A multiplexer is a logic circuit that allows digital information from a single source to be routed onto several lines.",
     "o": [
      [
       "True",
       "One source to several lines is the demultiplexer (data distributor). The sentence reverses the definition."
      ],
      [
       "False",
       "Correct. The multiplexer routes information from several sources onto a single line."
      ]
     ],
     "a": 1,
     "src": "Book, Chapter 4 exercises"
    },
    {
     "q": "The 4-line-to-10-line decoder and the 1-of-10 decoder are two different types.",
     "o": [
      [
       "True",
       "The two names describe one circuit: one counts the lines, the other says that one of ten outputs is activated."
      ],
      [
       "False",
       "Correct. They are two names of the same decoder, as with 4-line-to-16-line and 1-of-16."
      ]
     ],
     "a": 1,
     "src": "Book, Chapter 4 exercises"
    },
    {
     "q": "If a 1-of-16 decoder with active-LOW outputs exhibits a LOW on the decimal 12 output, what are the inputs?",
     "o": [
      [
       "A3A2A1A0 = 1010",
       "1010 is 8 + 2 = 10, so the LOW would be on output 10."
      ],
      [
       "A3A2A1A0 = 1110",
       "1110 is 8 + 4 + 2 = 14, so the LOW would be on output 14."
      ],
      [
       "A3A2A1A0 = 1100",
       "Correct. 1100 is 8 + 4 = 12. The active output is the one whose number equals the input code."
      ],
      [
       "A3A2A1A0 = 0100",
       "0100 is 4. The bit A3 with weight 8 is missing."
      ]
     ],
     "a": 2,
     "src": "Book, Chapter 4 exercises"
    },
    {
     "q": "A BCD-to-7 segment decoder has 0100 on its inputs. The active outputs are",
     "o": [
      [
       "a, c, f, g",
       "The digit 4 has no top segment (a), and it needs the upper right segment (b)."
      ],
      [
       "b, c, f, g",
       "Correct. 0100 is 4: upper right b, lower right c, upper left f and the middle g."
      ],
      [
       "b, c, e, f",
       "These are the four vertical segments. The middle bar g is missing and the lower left e must be off."
      ],
      [
       "b, d, e, g",
       "The bottom segment (d) and the lower left (e) are off in the digit 4."
      ]
     ],
     "a": 1,
     "src": "Book, Chapter 4 exercises"
    },
    {
     "q": "If an octal-to-binary priority encoder has its 0, 2, 5, and 6 inputs at the active level, the active-HIGH binary output is",
     "o": [
      [
       "110",
       "Correct. Only the highest value input is encoded: 6 is 110. The others are ignored."
      ],
      [
       "010",
       "This is the code of 2. A priority encoder does not choose a middle or a low active input."
      ],
      [
       "101",
       "This is the code of 5, but input 6 is active too and has a higher value."
      ],
      [
       "000",
       "This is the code of 0, the lowest active input. The priority goes to the highest."
      ]
     ],
     "a": 0,
     "src": "Book, Chapter 4 exercises"
    },
    {
     "q": "Which of the following codes exhibits even parity?",
     "o": [
      [
       "10011000",
       "It has three 1s, an odd number, so its XOR is 1."
      ],
      [
       "11010101",
       "It has five 1s, an odd number, so its XOR is 1."
      ],
      [
       "All of these codes",
       "Two of the codes have an odd number of 1s (three and five), so not all are even."
      ],
      [
       "01111000",
       "Correct. It has four 1s, an even number. (The book's list also has a choice (c) whose code is missing in print.)"
      ]
     ],
     "a": 3,
     "src": "Book, Chapter 4 exercises"
    },
    {
     "q": "The data-select inputs S1S0 of a 4:1 multiplexer are 1 and 0, and D0 = 1, D1 = 1, D2 = 0, D3 = 1. The output Y is",
     "o": [
      [
       "0, because D2 is selected",
       "Correct. S1S0 = 10 is binary 2, so Y = D2 = 0. The other inputs have no effect."
      ],
      [
       "1, because D1 is selected",
       "S1 is the MSB, so 10 is 2, not 1. D1 needs S1S0 = 01."
      ],
      [
       "1, because most of the inputs are 1",
       "A MUX does not vote. It copies one selected input and ignores the others."
      ],
      [
       "0, because the inputs are ANDed",
       "The value is right but the reason is wrong: each data input is ANDed with its select code, not with the other data inputs."
      ]
     ],
     "a": 0
    },
    {
     "q": "To decode the number 0110 (A3A2A1A0) with a HIGH output, the AND gate inputs are",
     "o": [
      [
       "A3, A2, A1, A0",
       "This AND gate detects 1111. For 0110 the two 0 bits must be inverted."
      ],
      [
       "A3, A2', A1', A0",
       "This detects 1001. The inverters were put on the 1s instead of the 0s."
      ],
      [
       "A3', A2', A1, A0",
       "This detects 0011. In 0110 the bit A2 is 1 and A0 is 0."
      ],
      [
       "A3', A2, A1, A0'",
       "Correct. A3 and A0 are 0 in 0110, so only these two go through inverters."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the decimal-to-BCD encoder, which digit lines enter the OR gate of output A1 (weight 2)?",
     "o": [
      [
       "1, 3, 5, 7 and 9",
       "These are the odd digits, the lines of A0 (weight 1)."
      ],
      [
       "2, 3, 6 and 7",
       "Correct. Their BCD codes 0010, 0011, 0110 and 0111 have a 1 in the column of weight 2."
      ],
      [
       "4, 5, 6 and 7",
       "These are the lines of A2 (weight 4). For example 4 is 0100, with 0 in the column of weight 2."
      ],
      [
       "2, 4, 6 and 8",
       "Being even is not the rule. 4 is 0100 and 8 is 1000, both with 0 in the column of weight 2."
      ]
     ],
     "a": 1
    },
    {
     "q": "How many select lines does a multiplexer with 32 data inputs need?",
     "o": [
      [
       "16",
       "Half the number of inputs is not the rule. 16 select lines could choose among 65536 inputs."
      ],
      [
       "4",
       "Four select lines give only 2 to the power 4 = 16 different codes."
      ],
      [
       "5",
       "Correct. n select lines choose among at most 2 to the power n inputs, and 2 to the power 5 = 32."
      ],
      [
       "32",
       "One select line for each input is not needed, because the select lines carry a binary code."
      ]
     ],
     "a": 2
    },
    {
     "q": "F(A, B, C) = Σ(0, 3, 5, 6) is implemented with a 4:1 MUX, S1 = A and S0 = B. The data inputs D0, D1, D2, D3 are",
     "o": [
      [
       "C', C, C, C'",
       "Correct. The pairs of F for AB = 00, 01, 10, 11 are (1, 0), (0, 1), (0, 1), (1, 0)."
      ],
      [
       "C, C', C', C",
       "This is the complement, Σ(1, 2, 4, 7), the Sum of a full adder."
      ],
      [
       "C', C, C', C",
       "The groups AB = 10 and 11 were exchanged: minterm 5 is C = 1 and minterm 6 is C = 0."
      ],
      [
       "1, 0, 0, 1",
       "A constant needs the same F for C = 0 and C = 1, but every pair here changes with C."
      ]
     ],
     "a": 0
    },
    {
     "q": "A 1-to-4 demultiplexer has data input I = 1 and select lines S1 = 1, S0 = 1. The outputs D0 D1 D2 D3 are",
     "o": [
      [
       "1 1 1 1",
       "The data enters all four AND gates, but only the selected gate passes it."
      ],
      [
       "1 0 0 0",
       "This is for S1S0 = 00. The code 11 is 3, so the last output is used."
      ],
      [
       "1 1 1 0",
       "This is an active-LOW decoder output. The demultiplexer of the lecture gives 0 on the unselected lines."
      ],
      [
       "0 0 0 1",
       "Correct. S1S0 = 11 selects D3, which takes the value of I. The other outputs are 0."
      ]
     ],
     "a": 3
    },
    {
     "q": "Data 1101001 is to be sent with an odd parity bit. What is the parity bit, and how many 1s are then in the whole code?",
     "o": [
      [
       "0, and the code has four 1s",
       "Four is even, so this is the bit for an even-parity system."
      ],
      [
       "1, and the code has four 1s",
       "The data already has four 1s. Adding a 1 makes five."
      ],
      [
       "1, and the code has five 1s",
       "Correct. The data has four 1s, so a 1 is attached to make the total odd."
      ],
      [
       "0, and the code has five 1s",
       "Adding a 0 does not change the number of 1s, which stays four."
      ]
     ],
     "a": 2
    },
    {
     "q": "A multiplexer selects one input from many and forwards it to the output.",
     "o": [
      [
       "True",
       "Correct. A multiplexer is a combinational circuit which selects one of the many inputs to a single output (L7, Multiplexer)."
      ],
      [
       "False",
       "The circuit that does the reverse, one line to many outputs, is the demultiplexer (L7)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "In a decoder, only one output is active at a time for any valid input.",
     "o": [
      [
       "True",
       "Correct. Each input code activates its own output: in the 2-to-4 table every row has exactly one 1 (L7, Decoder)."
      ],
      [
       "False",
       "False would need two active outputs for one code, and no row of the 2-to-4 decoder table has that (L7)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "Which one of the following set of gates are best suited for parity checking and parity generation:",
     "o": [
      [
       "AND, OR, NOT gates",
       "AND, OR and NOT could build an XOR, but the direct gate for the sum of bits is the EX-OR."
      ],
      [
       "EX-OR gates",
       "Correct. The sum of the bits (without carry) is 0 for an even number of 1s and 1 for an odd number, and the exclusive-OR gate does exactly this sum (L7, Parity generators/checkers)."
      ],
      [
       "NAND gates",
       "NAND is 0 only when all inputs are 1; it does not tell odd from even."
      ],
      [
       "NOR gates",
       "NOR is 1 only when all inputs are 0; it does not tell odd from even."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2023/24 Second term"
    },
    {
     "q": "If an encoder has n number of output lines, it can have……. Number of input lines.",
     "o": [
      [
       "2<sup>n</sup>",
       "Correct. The encoder is the reverse of the decoder, which has n inputs and up to 2<sup>n</sup> outputs. n output bits can make 2<sup>n</sup> different codes, so up to 2<sup>n</sup> input lines (L7, Decoder and Encoder)."
      ],
      [
       "2<sup>n+1</sup>",
       "n bits cannot give twice as many codes: 2<sup>n+1</sup> codes need n + 1 output lines."
      ],
      [
       "2<sup>n-1</sup>",
       "2<sup>n-1</sup> uses only half of the codes that n output lines can make."
      ],
      [
       "2<sup>n+2</sup>",
       "2<sup>n+2</sup> codes would need n + 2 output lines."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "Data distributors are basically the same as:",
     "o": [
      [
       "Decoders",
       "A decoder detects a code on its inputs and activates the matching output; it does not carry a data line."
      ],
      [
       "Demultiplexers",
       "Correct. The demultiplexer takes data from one line and distributes it to a given number of output lines; for this reason it is also known as a data distributor (L7, Demultiplexer)."
      ],
      [
       "Multiplexers",
       "A multiplexer does the opposite: it selects one of many inputs, so it is a data selector."
      ],
      [
       "Encoders",
       "An encoder converts an active input, such as a decimal digit, to a coded output such as BCD."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Second term, Exam 2023/24 First term, first level, Exam 2022/23 Second term"
    },
    {
     "q": "A decoder is a digital circuit that detects the presence of a specified combination of bits (code) on its inputs by a specified output level.",
     "o": [
      [
       "True",
       "Correct. It is the definition on the slide: it detects a specified combination of bits (code) on its inputs and indicates its presence by a specified output level (L7, Decoder)."
      ],
      [
       "False",
       "False would fit an encoder definition, which converts an active input to a coded output; this sentence is the decoder (L7)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, first level"
    },
    {
     "q": "A 1-to-8 MUX requires 2 selection lines.",
     "o": [
      [
       "True",
       "Two select lines can choose only between 2<sup>2</sup> = 4 lines, not 8 (L7, Multiplexer)."
      ],
      [
       "False",
       "Correct. With n select lines a multiplexer has at most 2<sup>n</sup> inputs. For 8 lines, 2<sup>3</sup> = 8, so 3 select lines are needed (L7, Multiplexer). \"1-to-8\" is the paper's wording for 1 of 8."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 First term"
    },
    {
     "q": "A digital circuit that that detects the presence of a specified combination of bits on its inputs",
     "o": [
      [
       "Decoders",
       "Correct. It is the definition of the decoder (L7, Decoder)."
      ],
      [
       "Demultiplexers",
       "A demultiplexer distributes the data of one line to several output lines."
      ],
      [
       "Multiplexers",
       "A multiplexer selects one of many inputs and passes it to a single output."
      ],
      [
       "Encoders",
       "An encoder does the reverse: it converts an active input to a coded output."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer course"
    },
    {
     "q": "In general, a multiplexer has",
     "o": [
      [
       "One data input, several data outputs, and selection inputs",
       "One data input and several outputs is the demultiplexer."
      ],
      [
       "One data input, one data output, and one selection input",
       "With one data input there is nothing to select."
      ],
      [
       "Several data inputs, several data outputs, and selection inputs",
       "A multiplexer has a single output line, not several."
      ],
      [
       "Several data inputs, one data output, and selection inputs",
       "Correct. It selects one of the many inputs to a single output, and the control (select) lines determine which input is routed (L7, Multiplexer)."
      ]
     ],
     "a": 3,
     "src": "Exam 2022/23 First term, English program"
    }
   ]
  },
  {
   "n": 8,
   "title": "Latches and Flip-Flops",
   "notes": [
    {
     "h": "Sequential circuits: input plus memory",
     "pts": [
      "<b>Combinational logic:</b> the output is a function <b>only of the input</b>. <b>Sequential logic:</b> the output is a function of the <b>input and the previous output</b>, so it needs <b>memory</b>. For example: flip-flop, register, counter.",
      "The new output is a function of its current value, called the <b>state</b>, and the input: \\[\\text{Next state}=f(\\text{inputs},\\text{state})\\]",
      "A sequential circuit is composed of an interconnected <b>combinational circuit + storage element</b>. Storage elements are similar to computer memory that stores bits.",
      "<b>The slide figure:</b> external inputs enter the combinational circuit, which gives the external outputs and the <b>next state</b>. The next state goes into the <b>memory element</b>, and comes back as the <b>current state</b>, another input of the combinational circuit.",
      "The book: the flip-flop is a <b>basic building block</b> for counters, registers and other sequential control logic."
     ],
     "formula": [
      "Next state = f(inputs, state)"
     ]
    },
    {
     "h": "Latches, and how they differ from flip-flops",
     "pts": [
      "<b>The latch</b> is a type of <b>temporary storage device that has two stable states (bistable)</b>. The two states are called SET (Q = 1) and RESET (Q = 0).",
      "Latches are similar to flip-flops: both are bistable devices that can reside in either of two states using a <b>feedback arrangement</b>, in which the outputs are connected back to the opposite inputs.",
      "<b>The main difference between latches and flip-flops is in the method used for changing their state.</b> The gated latch is <b>level-sensitive</b> (it works while the clock level is 1); the flip-flop is <b>edge-triggered</b> (it works only at the clock edge).",
      "<b>Book, three kinds of multivibrators:</b> bistable (latch, flip-flop) has two stable states and can store; <b>monostable</b> (one-shot) has one stable state and gives a single pulse of controlled width when triggered; <b>astable</b> has no stable state and works as an oscillator."
     ],
     "table": [
      [
       "",
       "Latch (gated)",
       "Flip-flop"
      ],
      [
       "Stable states",
       "Two (bistable)",
       "Two (bistable)"
      ],
      [
       "Sensitive to",
       "Clock level",
       "Clock edge"
      ],
      [
       "Q can change",
       "All the time CLK = 1",
       "Only at the triggering edge"
      ],
      [
       "Symbol at the clock input",
       "No triangle",
       "Small triangle"
      ]
     ]
    },
    {
     "h": "SR latch with NOR gates",
     "pts": [
      "<b>SR stands for Set/Reset.</b> The latch stores <b>one bit of state (Q)</b>, and the inputs S and R control what value is stored. (This part is in last year's edition of the lecture and in the book; this year's slides skip it, but exams ask it.)",
      "<b>Circuit:</b> two cross-coupled NOR gates. N1 has inputs R and \\(\\overline{Q}\\) and gives Q; N2 has inputs S and Q and gives \\(\\overline{Q}\\). Remember: a NOR gate with any input at 1 gives 0.",
      "<b>Set, S = 1, R = 0:</b> N2 has a 1, so \\(\\overline{Q}\\) = 0; then N1 has 0 and 0, so <b>Q = 1</b>.",
      "<b>Reset, S = 0, R = 1:</b> N1 has a 1, so <b>Q = 0</b>; then N2 has 0 and 0, so \\(\\overline{Q}\\) = 1.",
      "<b>Memory, S = 0, R = 0:</b> <b>Q = Qprev</b>. If Q was 0 it stays 0, if it was 1 it stays 1: the feedback holds the bit.",
      "<b>Invalid, S = 1, R = 1:</b> both gates give 0, so Q = 0 and \\(\\overline{Q}\\) = 0. This breaks the rule that the two outputs are complements (the slide: \"Q ≠ NOT Q\").",
      "So the truth table has 4 rows but only <b>3 valid states</b>: set, reset and memory."
     ],
     "table": [
      [
       "S",
       "R",
       "Q",
       "QN (Q')",
       "Meaning"
      ],
      [
       "0",
       "0",
       "last Q",
       "last QN",
       "Memory (no change)"
      ],
      [
       "0",
       "1",
       "0",
       "1",
       "Reset"
      ],
      [
       "1",
       "0",
       "1",
       "0",
       "Set"
      ],
      [
       "1",
       "1",
       "0",
       "0",
       "Invalid"
      ]
     ],
     "fig": [
      "lo-norlatch"
     ],
     "figAt": {
      "lo-norlatch": 4
     },
     "figH": {
      "lo-norlatch": "Press Set, let go, and it still remembers"
     }
    },
    {
     "h": "Book: the active-LOW latch with NAND gates",
     "pts": [
      "An <b>active-HIGH input S-R latch</b> is formed with two cross-coupled <b>NOR</b> gates. An <b>active-LOW input \\(\\overline{S}\\)-\\(\\overline{R}\\) latch</b> is formed with two cross-coupled <b>NAND</b> gates. The output of each gate is connected to an input of the opposite gate; this gives the <b>regenerative feedback</b>.",
      "<b>How it works:</b> with both inputs HIGH the latch keeps its state. A momentary LOW on \\(\\overline{S}\\) sets it (Q = 1). A momentary LOW on \\(\\overline{R}\\) resets it (Q = 0). It stays there after the LOW is removed.",
      "<b>Invalid:</b> LOW on both at the same time forces both outputs HIGH. If the two LOWs are released together, the next state cannot be predicted, because it depends on which gate is faster.",
      "Compared with the NOR latch, everything is the opposite: no change is 11 instead of 00, and invalid is 00 instead of 11. In both, the invalid condition is a major drawback of any SET-RESET latch."
     ],
     "table": [
      [
       "S'",
       "R'",
       "Q",
       "Q'",
       "Comments"
      ],
      [
       "1",
       "1",
       "NC",
       "NC",
       "No change; latch remains in present state"
      ],
      [
       "0",
       "1",
       "1",
       "0",
       "Latch SET"
      ],
      [
       "1",
       "0",
       "0",
       "1",
       "Latch RESET"
      ],
      [
       "0",
       "0",
       "1",
       "1",
       "Invalid condition"
      ]
     ],
     "fig": [
      "lo-nandlatch"
     ],
     "figAt": {
      "lo-nandlatch": 1
     },
     "figH": {
      "lo-nandlatch": "The NAND latch: now a 0 does the work"
     }
    },
    {
     "h": "D latch: transparent or opaque",
     "pts": [
      "<b>Two inputs: CLK and D.</b> CLK controls <b>when</b> the output changes (synchronous). D, the data input, controls <b>what</b> the output changes to.",
      "<b>When CLK = 1,</b> D passes through to Q: the latch is <b>transparent</b>. Every change of D during this time appears at Q.",
      "<b>When CLK = 0,</b> Q holds its previous value: the latch is <b>opaque</b>. D may change, Q does not.",
      "It <b>avoids the invalid case</b> of the SR latch, where Q ≠ NOT Q.",
      "<b>Exam sentences:</b> \"A gated D-latch changes its output only when the clock level is 1\": <b>True</b>. \"D-latch called edge triggered\": <b>False</b>. \"A level-triggered D-latch, output changes on rising edge of CLK\": <b>False</b>."
     ],
     "table": [
      [
       "CLK",
       "D",
       "Q(n+1)",
       "Mode"
      ],
      [
       "0",
       "X",
       "Q(n)",
       "Hold (opaque)"
      ],
      [
       "1",
       "0",
       "0",
       "Q follows D"
      ],
      [
       "1",
       "1",
       "1",
       "Q follows D"
      ]
     ]
    },
    {
     "h": "Inside the D latch",
     "pts": [
      "<b>Circuit (last year's slide):</b> an SR latch with two AND gates and one inverter in front of it. One AND gives <b>S = CLK · D</b>, the other gives <b>R = CLK · \\(\\overline{D}\\)</b>.",
      "<b>CLK = 0:</b> both AND gates give 0, so S = R = 0, the memory state: Q = Qprev.",
      "<b>CLK = 1, D = 0:</b> S = 0, R = 1, reset, Q = 0. <b>CLK = 1, D = 1:</b> S = 1, R = 0, set, Q = 1. In both cases Q = D.",
      "<b>Why the invalid state is impossible:</b> S needs D = 1 and R needs D = 0, so S and R are never both 1."
     ],
     "table": [
      [
       "CLK",
       "D",
       "D'",
       "S",
       "R",
       "Q",
       "Q'"
      ],
      [
       "0",
       "X",
       "X'",
       "0",
       "0",
       "Qprev",
       "Q'prev"
      ],
      [
       "1",
       "0",
       "1",
       "0",
       "1",
       "0",
       "1"
      ],
      [
       "1",
       "1",
       "0",
       "1",
       "0",
       "1",
       "0"
      ]
     ],
     "formula": [
      "S = CLK . D",
      "R = CLK . D'"
     ],
     "fig": [
      "lo-dlatch"
     ],
     "figAt": {
      "lo-dlatch": 3
     },
     "figH": {
      "lo-dlatch": "Open the D latch: transparent or opaque?"
     }
    },
    {
     "h": "D flip-flop: edge-triggered",
     "pts": [
      "<b>D flip-flop is composed of two D latches.</b> Inputs: CLK, D.",
      "<b>Function:</b> it samples D on the <b>rising edge</b> of CLK. When CLK rises from 0 to 1, D passes through to Q. Otherwise, Q holds its previous value. <b>Q changes only on the rising edge of CLK.</b>",
      "It is called (positive or negative) <b>edge-triggered</b>.",
      "When D is HIGH, Q goes HIGH on the triggering edge of the clock pulse, and the flip-flop is <b>SET</b>. When D is LOW, Q goes LOW on the triggering edge, and the flip-flop is <b>RESET</b>. If it is already in that state, it remains there.",
      "The D input is a <b>synchronous input</b>, because data on the input are transferred to the flip-flop's output only on the triggering edge of the clock pulse.",
      "<b>Why two latches make an edge ‡:</b> the first latch is open while CLK = 0 and the second while CLK = 1. When CLK rises, the first closes and keeps the last D, and the second opens and shows it. They are never both open, so D cannot run through.",
      "<b>The trap sentence:</b> \"An edge-triggered D flip-flop changes state whenever the D input changes\" is <b>False</b> by the lecture and the book. Two printed solutions (Finals 2022/2023 first term and 2023/2024 first term, second level) mark it True, against the lecture."
     ],
     "table": [
      [
       "D",
       "CLK",
       "Q",
       "Q'",
       "Comments"
      ],
      [
       "0",
       "↑",
       "0",
       "1",
       "RESET"
      ],
      [
       "1",
       "↑",
       "1",
       "0",
       "SET"
      ]
     ]
    },
    {
     "h": "Book: edges, symbols and the word synchronous",
     "pts": [
      "Flip-flops are <b>synchronous bistable devices</b>, also known as <b>bistable multivibrators</b>. Synchronous means that the output changes state only at a specified point (leading or trailing edge) on the triggering input called the <b>clock (CLK)</b>, designated as a control input, C.",
      "An edge-triggered flip-flop changes state either at the <b>positive edge (rising edge)</b> or at the <b>negative edge (falling edge)</b>, and is sensitive to its inputs only at this transition. <b>Flip-flops are edge-triggered or edge-sensitive, whereas gated latches are level-sensitive.</b>",
      "<b>Symbols:</b> the small triangle inside the block at the clock input is the <b>dynamic input indicator</b>: it means edge-triggered. No bubble at C: positive edge-triggered. <b>Bubble at C: negative edge-triggered.</b>",
      "The inputs D, J, K can be changed at any time while the clock is LOW or HIGH without affecting the output, except for a very short interval around the triggering transition.",
      "The negative edge-triggered D flip-flop has the same operation and truth table, except that the falling edge is the triggering edge."
     ]
    },
    {
     "h": "Timing diagram: D latch vs D flip-flop",
     "pts": [
      "<b>Method for the latch:</b> shade the times when CLK = 1. Inside them copy D exactly. Outside them draw a flat line at the last value.",
      "<b>Method for the flip-flop:</b> mark only the rising edges. At each one read D and give Q that value. Between two edges Q is flat.",
      "<b>The slide's diagram,</b> step by step (both outputs start HIGH):<pre>event            | latch | flop\nCLK rises, D = 0 |   0   |  0\nD rises, CLK = 1 |   1   |  0\nCLK falls        |   1   |  0\nCLK rises, D = 1 |   1   |  1\nD falls, CLK = 1 |   0   |  1\nD rises, CLK = 1 |   1   |  1\nD dips, CLK = 0  |   1   |  1\nCLK rises, D = 1 |   1   |  1</pre>",
      "<b>Fresh example:</b> CLK is HIGH in 10-20, 30-40 and 50-60 ns. D goes HIGH at 15, LOW at 35, HIGH at 45. Q starts at 0. <b>Latch:</b> HIGH from 15 to 35, then HIGH from 50. <b>Flip-flop:</b> at 10 D = 0; at 30 D = 1; at 50 D = 1, so Q is HIGH from 30 on.",
      "<b>What to notice:</b> a short pulse of D between two edges never appears in the flip-flop output, but it appears in the latch if CLK is HIGH at that time."
     ],
     "fig": [
      "lo-levedge"
     ],
     "figAt": {
      "lo-levedge": 4
     },
     "figH": {
      "lo-levedge": "Same clock, same D, two different outputs"
     }
    },
    {
     "h": "SR flip-flop",
     "pts": [
      "The same set/reset idea, but S and R are read <b>only at the triggering edge</b> of CLK. The symbol has inputs S, CLK (with a triangle) and R, and outputs Q and Q'.",
      "S = R = 1 at the edge is written on the slide as <b>indeterminate</b>, so the table has <b>3 valid states</b>.",
      "<b>The slide's waveform</b> (rising edges at 50, 200 and 300; Q starts at 0; S is HIGH from 80 to 220; R is HIGH from 290 to 320):<pre>edge | S R | Q\n  50 | 0 0 | 0 (no change)\n 200 | 1 0 | 1 (set)\n 300 | 0 1 | 0 (reset)</pre>So Q is HIGH from 200 to 300.",
      "‡ In that slide a thin vertical line is also drawn on the clock at 150. It is not a pulse: if it were, Q would go HIGH at 150, because S = 1 there.",
      "<b>Exam habit:</b> the waveform question of Final 2023/2024 does not say which edge. Write your assumption (\"positive edge-triggered, Q starts at 0\") and mark every edge where S = R = 1 as invalid. In that paper R changes exactly on edge 3 and S exactly on edges 4 and 7, so also write which value you read there; on the falling edges nothing is doubtful."
     ],
     "table": [
      [
       "S",
       "R",
       "Q(n+1)",
       "Meaning"
      ],
      [
       "0",
       "0",
       "Q(n)",
       "No change"
      ],
      [
       "0",
       "1",
       "0",
       "Reset"
      ],
      [
       "1",
       "0",
       "1",
       "Set"
      ],
      [
       "1",
       "1",
       "Indeterminate",
       "Invalid"
      ]
     ],
     "fig": [
      "lo-srwave"
     ],
     "figAt": {
      "lo-srwave": 4
     },
     "figH": {
      "lo-srwave": "The S-R waveform of Final 2023/2024, in all its readings"
     }
    },
    {
     "h": "JK flip-flop",
     "pts": [
      "J works like S and K works like R, but the case 11 is now useful: the flip-flop <b>changes state (toggle)</b>. (In last year's edition of the lecture and in the book; asked in three finals as an MCQ and in Final 2024/2025 as a waveform.)",
      "<b>J = 1, K = 0:</b> on the triggering edge Q goes HIGH, <b>SET</b>. <b>J = 0, K = 1:</b> Q goes LOW, <b>RESET</b>. <b>J = K = 0:</b> no change. <b>J = K = 1:</b> toggle mode.",
      "J and K are <b>synchronous inputs</b>: their data are transferred to the output only on the triggering edge.",
      "<b>JK flip-flop can be designed using a D flip-flop and logic gates.</b> The figure has an AND gate for J and Q', an AND gate for K' and Q, and an OR gate that feeds D: \\[D=J\\overline{Q}+\\overline{K}Q\\]",
      "<b>Check:</b> J = K = 1 gives D = Q', so the next state is the opposite. J = K = 0 gives D = Q, so nothing changes.",
      "<b>Trace,</b> Q starts at 0, JK at five edges = 10, 00, 11, 01, 11: Q = <b>1, 1, 0, 0, 1</b> (set, no change, toggle, reset, toggle)."
     ],
     "table": [
      [
       "J",
       "K",
       "CLK",
       "Q",
       "Q'",
       "Comments"
      ],
      [
       "0",
       "0",
       "↑",
       "Q0",
       "Q0'",
       "No change"
      ],
      [
       "0",
       "1",
       "↑",
       "0",
       "1",
       "RESET"
      ],
      [
       "1",
       "0",
       "↑",
       "1",
       "0",
       "SET"
      ],
      [
       "1",
       "1",
       "↑",
       "Q0'",
       "Q0",
       "Toggle"
      ]
     ],
     "formula": [
      "D = JQ' + K'Q"
     ],
     "fig": [
      "lo-jkfromd"
     ],
     "figAt": {
      "lo-jkfromd": 4
     },
     "figH": {
      "lo-jkfromd": "A JK flip-flop with a D flip-flop inside"
     }
    },
    {
     "h": "T flip-flop",
     "pts": [
      "The T (toggle) flip-flop is asked in Sheet 2 and in Final 2024/2025, but no lecture or book page defines it. Its definition ‡: one input T and the clock. At the triggering edge, <b>T = 0 keeps the state</b> and <b>T = 1 toggles it</b>.",
      "Its equation ‡: \\[Q_{n+1}=T\\oplus Q_n\\]",
      "It is a JK flip-flop with <b>J = K = T</b>: 00 is no change and 11 is toggle.",
      "<b>Trace,</b> Q starts at 0, T at five edges = 1, 1, 0, 1, 0: Q = <b>1, 0, 0, 1, 1</b>.",
      "<b>Do not mix T with D:</b> with D = 1 at every edge Q stays 1; with T = 1 at every edge Q changes at every edge."
     ],
     "table": [
      [
       "T",
       "CLK",
       "Q(n+1)",
       "Comments"
      ],
      [
       "0",
       "↑",
       "Q(n)",
       "No change ‡"
      ],
      [
       "1",
       "↑",
       "Q(n)'",
       "Toggle ‡"
      ]
     ]
    },
    {
     "h": "Building one flip-flop from another",
     "pts": [
      "<b>Method:</b> (1) write the table of the flip-flop you <b>want</b>: input, present Q, next Q; (2) for each row write the inputs of the flip-flop you <b>have</b> that make this change (the excitation table above); (3) find the simplest equations and draw the circuit.",
      "<b>The table above</b> comes straight from the SR and JK tables. X means don't care. Example: to go from 0 to 1, JK can use set (10) or toggle (11), so J = 1 and K = X.",
      "<b>Sheet 2 Q4, D from RS:</b> Q must become D. D = 1 needs set, D = 0 needs reset: <b>S = D, R = D'</b>. Circuit: D goes to S directly and to R through an inverter. S and R are always opposite, so the invalid case never comes.",
      "<b>Sheet 2 Q5, D from JK</b> (also Final 2024/2025, 5 marks): rows D Q = 00, 01, 10, 11 need JK = 0X, X1, 1X, X0, so <b>J = D, K = D'</b>. Circuit: D to J directly and to K through an inverter.",
      "<b>Sheet 2 Q6, T from JK:</b> rows T Q = 00, 01, 10, 11 need JK = 0X, X0, 1X, X1, so <b>J = T, K = T</b>. Circuit: connect J and K together and call the common wire T. No gates.",
      "In all three the clock goes to the clock input of the flip-flop you have. The JK from D (previous section) is the same kind of question."
     ],
     "table": [
      [
       "Q now",
       "Q next",
       "S R",
       "J K"
      ],
      [
       "0",
       "0",
       "0 X",
       "0 X"
      ],
      [
       "0",
       "1",
       "1 0",
       "1 X"
      ],
      [
       "1",
       "0",
       "0 1",
       "X 1"
      ],
      [
       "1",
       "1",
       "X 0",
       "X 0"
      ]
     ],
     "formula": [
      "D from SR:  S = D,  R = D'",
      "D from JK:  J = D,  K = D'",
      "T from JK:  J = K = T",
      "JK from D:  D = JQ' + K'Q"
     ],
     "fig": [
      "lo-convert"
     ],
     "figAt": {
      "lo-convert": 5
     },
     "figH": {
      "lo-convert": "Build one flip-flop from another, row by row"
     }
    },
    {
     "h": "The three flip-flops question (Sheet 2 Q3)",
     "pts": [
      "<b>The question:</b> one CLOCK feeds three flip-flops. Signal A goes to D, to T and to J; signal B goes to K. Draw the three outputs. It came word for word in Final 2024/2025 (15 marks).",
      "<b>The figure:</b> five equal clock pulses. A rises just after edge 1 and falls after the end of pulse 2, before edge 3. B is HIGH for a short time around edge 2, then from just before edge 4 until just before edge 5.",
      "<b>Step 1:</b> assume positive edge-triggered and all outputs 0 at the start. Draw a vertical line at every rising edge.",
      "<b>Step 2:</b> read A and B on each line and fill the table:<pre>edge | A B | D  T  JK\n  1  | 0 0 | 0  0  0\n  2  | 1 1 | 1  1  1\n  3  | 0 0 | 0  1  1\n  4  | 0 1 | 0  1  0\n  5  | 0 0 | 0  1  0</pre>",
      "<b>Step 3:</b> draw. <b>D:</b> HIGH only from edge 2 to edge 3. <b>T:</b> HIGH from edge 2 to the end (one toggle only). <b>JK:</b> toggles to HIGH at edge 2 and is reset at edge 4.",
      "<b>Common mistakes:</b> changing Q when A changes (that is a latch, not a flip-flop); reading A as 1 at edge 1, although it rises just after it; resetting T when T = 0 (it only holds)."
     ],
     "fig": [
      "lo-drawq"
     ],
     "figAt": {
      "lo-drawq": 5
     },
     "figH": {
      "lo-drawq": "Draw the three outputs yourself"
     }
    }
   ],
   "cards": [
    [
     "Sequential circuit",
     "Combinational circuit + storage element. Its output is a function of the input and the previous output. Next state = f(inputs, state)."
    ],
    [
     "Latch",
     "A type of temporary storage device that has two stable states (bistable)."
    ],
    [
     "Main difference between latches and flip-flops",
     "The method used for changing their state: gated latches are level-sensitive, flip-flops are edge-triggered."
    ],
    [
     "SR latch (NOR): four input cases",
     "S=1 R=0: set, Q = 1. S=0 R=1: reset, Q = 0. S=0 R=0: memory, Q = Qprev. S=1 R=1: invalid, Q = 0 and Q' = 0."
    ],
    [
     "How many valid states has the S-R table?",
     "3: set, reset and memory (no change). S = R = 1 is invalid."
    ],
    [
     "Active-HIGH and active-LOW latch: which gates?",
     "Active-HIGH S-R latch: two cross-coupled NOR gates. Active-LOW latch: two cross-coupled NAND gates."
    ],
    [
     "Active-LOW (NAND) latch: no change and invalid",
     "No change when both inputs are 1. Invalid when both inputs are 0 (both outputs become 1)."
    ],
    [
     "D latch function",
     "CLK = 1: D passes through to Q (transparent). CLK = 0: Q holds its previous value (opaque)."
    ],
    [
     "D latch: what do CLK and D control?",
     "CLK controls when the output changes. D controls what the output changes to."
    ],
    [
     "D latch circuit",
     "An SR latch with S = CLK.D and R = CLK.D' (two AND gates, one inverter). S and R are never both 1."
    ],
    [
     "D flip-flop: made of what, changes when?",
     "Composed of two D latches. Samples D on the rising edge of CLK; otherwise Q holds. Called positive or negative edge-triggered."
    ],
    [
     "Why is D called a synchronous input?",
     "Because data on the input are transferred to the flip-flop's output only on the triggering edge of the clock pulse."
    ],
    [
     "Symbol: small triangle, and bubble, at the clock input",
     "Triangle = dynamic input indicator, edge-triggered. With a bubble = negative edge-triggered; without = positive."
    ],
    [
     "SR flip-flop table",
     "00: no change. 01: Q = 0. 10: Q = 1. 11: indeterminate. Read at the clock edge."
    ],
    [
     "JK flip-flop table",
     "00: no change. 01: RESET. 10: SET. 11: toggle. At the triggering edge."
    ],
    [
     "JK flip-flop made from a D flip-flop",
     "D = JQ' + K'Q: two AND gates, one OR gate and one inverter in front of D."
    ],
    [
     "T flip-flop ‡",
     "At the edge: T = 0 no change, T = 1 toggle. Next Q = T XOR Q. It is a JK with J = K = T."
    ],
    [
     "D flip-flop from SR, and from JK",
     "From SR: S = D, R = D'. From JK: J = D, K = D'. One inverter in both."
    ],
    [
     "T flip-flop from JK",
     "Connect J and K together: J = K = T. No gates needed."
    ],
    [
     "Bistable, monostable, astable",
     "Bistable: two stable states (latch, flip-flop). Monostable: one stable state, a one-shot pulse. Astable: no stable state, an oscillator."
    ]
   ],
   "qa": [
    [
     "The shown \"CLOCK\" signal is connected in common to three different flip-flops. D flip flop: the \"A\" signal is connected to the \"D\" input. T flip flop: the \"A\" signal is connected to the \"T\" input. JK flip flop: \"A\" is connected to the \"J\" input, and \"B\" is connected to the K input. Draw the output of each one of the flip flops. (Figure: five clock pulses. A rises just after edge 1 and falls between pulse 2 and edge 3. B is HIGH around edge 2, and again from just before edge 4 to just before edge 5.)",
     "Assume positive edge-triggered flip-flops with all outputs 0 at the start. Values of A B at the five rising edges: 00, 11, 00, 01, 00. D flip-flop (Q = A): 0, 1, 0, 0, 0, so HIGH only from edge 2 to edge 3. T flip-flop (toggles when A = 1 ‡): 0, 1, 1, 1, 1, so HIGH from edge 2 to the end. JK flip-flop: no change, toggle to 1, no change, reset to 0, no change: 0, 1, 1, 0, 0, so HIGH from edge 2 to edge 4. All changes are drawn exactly on the rising edges.",
     "Sheet 2"
    ],
    [
     "Construct D flip flop using RS flip flop.",
     "Wanted: next Q = D. If D = 1 the flip-flop must be set: S = 1, R = 0. If D = 0 it must be reset: S = 0, R = 1. So S = D and R = D'. Circuit: D is connected directly to S and through an inverter to R; the clock goes to the clock input. S and R are always opposite, so the invalid case S = R = 1 cannot happen.",
     "Sheet 2"
    ],
    [
     "Construct D flip flop using JK flip flop.",
     "Table (D, Q, next Q, J K): 0 0 0, 0X; 0 1 0, X1; 1 0 1, 1X; 1 1 1, X0. With the don't cares: J = D and K = D'. Circuit: D goes directly to J and through one inverter to K, and the clock to the clock input. Check: D = 1 gives JK = 10, set; D = 0 gives JK = 01, reset.",
     "Sheet 2"
    ],
    [
     "Construct T flip flop using JK flip flop.",
     "Definition of T ‡: T = 0 keeps the state, T = 1 toggles it. Table (T, Q, next Q, J K): 0 0 0, 0X; 0 1 1, X0; 1 0 1, 1X; 1 1 0, X1. With the don't cares: J = T and K = T. Circuit: J and K are joined in one wire called T, and the clock goes to the clock input. Check: T = 0 gives JK = 00, no change; T = 1 gives JK = 11, toggle.",
     "Sheet 2"
    ],
    [
     "Explain the operation of the SR latch with NOR gates, and why S = R = 1 is invalid.",
     "Two cross-coupled NOR gates: N1 has R and Q' and gives Q; N2 has S and Q and gives Q'. S = 1, R = 0: Q' becomes 0, then Q = 1 (set). S = 0, R = 1: Q becomes 0, then Q' = 1 (reset). S = R = 0: the outputs keep their values, Q = Qprev (memory). S = R = 1: both NOR gates give 0, so Q = Q' = 0 and the outputs are no longer complements of each other. That is why the state is invalid."
    ],
    [
     "Compare the D latch with the D flip-flop.",
     "D latch: level-sensitive. When CLK = 1 it is transparent and Q follows D; when CLK = 0 it is opaque and Q holds. Every change of D while CLK = 1 appears at Q. D flip-flop: edge-triggered, composed of two D latches. It samples D on the rising edge of CLK and Q holds its value until the next rising edge; changes of D between edges do not appear. In the symbol the flip-flop has a small triangle at the clock input."
    ],
    [
     "Show how the D latch is built from an SR latch, and why it has no invalid state.",
     "Two AND gates and one inverter are placed before the SR latch: S = CLK.D and R = CLK.D'. CLK = 0 makes S = R = 0, so Q holds. CLK = 1, D = 1 gives S = 1, R = 0, so Q = 1. CLK = 1, D = 0 gives S = 0, R = 1, so Q = 0. S needs D = 1 and R needs D = 0, so both can never be 1 together."
    ],
    [
     "Design a JK flip-flop using a D flip-flop and logic gates.",
     "The D input must be the next state. J sets when Q = 0, and Q stays 1 when K = 0, so D = JQ' + K'Q. Circuit: an AND gate with J and Q', an inverter on K, an AND gate with K' and Q, and an OR gate whose output goes to D. Check: 00 gives D = Q, 01 gives D = 0, 10 gives D = Q' + Q = 1, 11 gives D = Q' (toggle)."
    ]
   ],
   "quiz": [
    {
     "q": "The SR flip-flop of the lecture is positive edge-triggered, with rising edges at 50, 200 and 300. S is HIGH from 80 to 220, R is HIGH from 290 to 320, and Q starts at 0. When is Q HIGH?",
     "o": [
      [
       "From 200 to 300",
       "Correct. S = 1 at the edge at 200 sets it, and R = 1 at the edge at 300 resets it."
      ],
      [
       "From 80 to 220",
       "This copies S. Q does not move at 80 because there is no clock edge there."
      ],
      [
       "From 80 to 290",
       "This is the behaviour of a latch without a clock: it reacts at once to S and to R."
      ],
      [
       "From 200 to 220",
       "After the edge at 200, S may go LOW: S = R = 0 means no change, not reset."
      ]
     ],
     "a": 0,
     "src": "Lecture example"
    },
    {
     "q": "In the lecture's timing diagram D goes LOW and HIGH again while CLK = 1. What do the two outputs do?",
     "o": [
      [
       "Both Q (latch) and Q (flop) go LOW and then HIGH",
       "The flip-flop reads D only at the rising edge, so it cannot see this change."
      ],
      [
       "Q (latch) follows D; Q (flop) does not change",
       "Correct. With CLK = 1 the latch is transparent, and the flip-flop holds the value of the last rising edge."
      ],
      [
       "Q (flop) follows D; Q (latch) does not change",
       "The two devices are exchanged: the transparent one is the latch."
      ],
      [
       "Neither output changes",
       "That happens when D changes while CLK = 0; here the latch is transparent."
      ]
     ],
     "a": 1,
     "src": "Lecture example"
    },
    {
     "q": "A sequential circuit is composed of a combinational circuit and a storage element.",
     "o": [
      [
       "True",
       "Correct. The slide: sequential circuit is composed of interconnecting combinational circuit + storage element."
      ],
      [
       "False",
       "Without the storage element the circuit could not keep its state, and it would be only combinational."
      ]
     ],
     "a": 0
    },
    {
     "q": "The main difference between latches and flip-flops is the number of stable states.",
     "o": [
      [
       "True",
       "Both are bistable, so they have the same number of stable states: two."
      ],
      [
       "False",
       "Correct. The difference is in the method used for changing their state: level for the gated latch, edge for the flip-flop."
      ]
     ],
     "a": 1
    },
    {
     "q": "An SR latch with NOR gates has S = 1 and R = 1. The outputs are",
     "o": [
      [
       "Q = 1 and Q' = 1",
       "This is the invalid state of the active-LOW latch with NAND gates, when both inputs are 0."
      ],
      [
       "Q = 1 and Q' = 0",
       "This is the set state, which needs R = 0."
      ],
      [
       "Q = 0 and Q' = 0",
       "Correct. Any 1 at the input of a NOR gate makes its output 0, so both outputs are 0: the invalid state."
      ],
      [
       "the same as before",
       "Keeping the last value is the memory state, with S = 0 and R = 0."
      ]
     ],
     "a": 2
    },
    {
     "q": "An SR latch (active-HIGH) receives the input pairs SR = 10, 00, 01, 00 in this order. The values of Q are",
     "o": [
      [
       "1, 1, 0, 0",
       "Correct. Set, memory of 1, reset, memory of 0."
      ],
      [
       "1, 0, 0, 0",
       "After the set, SR = 00 keeps the 1; it does not clear it."
      ],
      [
       "0, 0, 1, 1",
       "S and R are exchanged: S = 1 sets Q to 1."
      ],
      [
       "1, 1, 0, 1",
       "The last 00 keeps the 0 written by the reset; it does not go back to the older 1."
      ]
     ],
     "a": 0
    },
    {
     "q": "In an active-LOW latch made of NAND gates, which input pair (S', R') sets the latch?",
     "o": [
      [
       "1, 0",
       "The LOW is on R', so this pair resets the latch: Q = 0."
      ],
      [
       "1, 1",
       "Neither input is active, so the latch remains in its present state."
      ],
      [
       "0, 0",
       "Both inputs are active together, the invalid condition with both outputs HIGH."
      ],
      [
       "0, 1",
       "Correct. A LOW on S' is the activating level and R' is not active, so Q = 1."
      ]
     ],
     "a": 3
    },
    {
     "q": "A D latch has CLK = 0, Q = 1, and D changes from 1 to 0. What is Q?",
     "o": [
      [
       "0, because Q follows D",
       "Q follows D only while CLK = 1, when the latch is transparent."
      ],
      [
       "1, because the latch is opaque",
       "Correct. With CLK = 0, Q holds its previous value whatever D does."
      ],
      [
       "Invalid, because D changed without a clock",
       "The D latch has no invalid state; a change of D with CLK = 0 is simply ignored."
      ],
      [
       "It toggles at every change of D",
       "Toggling belongs to JK = 11 or T = 1, not to a D latch."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the D latch circuit with CLK = 1 and D = 0, the inner signals S and R are",
     "o": [
      [
       "S = 1, R = 0",
       "This is the case D = 1, which sets the latch."
      ],
      [
       "S = 0, R = 1",
       "Correct. S = CLK·D = 0 and R = CLK·D' = 1, which resets the SR latch."
      ],
      [
       "S = 0, R = 0",
       "This is the case CLK = 0, when both AND gates are closed."
      ],
      [
       "S = 1, R = 1",
       "Impossible: S needs D = 1 while R needs D = 0."
      ]
     ],
     "a": 1
    },
    {
     "q": "CLK is HIGH in 10-20, 30-40 and 50-60 ns. D is LOW at first, goes HIGH at 15, LOW at 35 and HIGH at 45. Q starts at 0. When is the output of a D latch HIGH?",
     "o": [
      [
       "From 30 on",
       "This is the output of a rising-edge D flip-flop with the same inputs."
      ],
      [
       "15 to 35, and from 45 on",
       "At 45 CLK = 0, so the latch is opaque and cannot follow D."
      ],
      [
       "15 to 20, 30 to 35, and from 50 on",
       "From 20 to 30 the latch holds the last value, which is 1; it does not drop to 0."
      ],
      [
       "15 to 35, and from 50 on",
       "Correct. It follows D while CLK = 1, holds the 1 from 20 to 30, falls at 35, and sees the new 1 only at 50."
      ]
     ],
     "a": 3
    },
    {
     "q": "CLK is HIGH in 10-20, 30-40 and 50-60 ns. D is HIGH in 5-12 and 16-25 ns, and from 33 ns on. For a positive edge-triggered D flip-flop, Q is",
     "o": [
      [
       "HIGH 10 to 30, LOW 30 to 50, HIGH from 50",
       "Correct. D at the edges 10, 30, 50 is 1, 0, 1, and Q keeps each value until the next edge."
      ],
      [
       "HIGH 10 to 12, HIGH 16 to 30, HIGH from 33",
       "This is the D latch: it follows D during the whole HIGH level of CLK."
      ],
      [
       "HIGH 5 to 12, HIGH 16 to 25, HIGH from 33",
       "This is D itself, as if there were no clock."
      ],
      [
       "LOW until 20, HIGH from 20 on",
       "This reads D at the falling edges 20, 40 and 60, where it is always 1: a negative edge-triggered flip-flop."
      ]
     ],
     "a": 0
    },
    {
     "q": "What does a small bubble together with the triangle at the clock input mean?",
     "o": [
      [
       "Positive edge-triggered",
       "A positive edge-triggered symbol has the triangle without a bubble."
      ],
      [
       "Level-sensitive",
       "A level-sensitive latch has no triangle at its clock input."
      ],
      [
       "Negative edge-triggered",
       "Correct. The triangle shows edge-triggering and the bubble moves it to the falling edge."
      ],
      [
       "The clock is not used",
       "The bubble is not a disconnection; the clock still triggers the flip-flop."
      ]
     ],
     "a": 2
    },
    {
     "q": "A JK flip-flop has Q = 0 at the start. At five triggering edges JK = 10, 00, 11, 01, 11. The values of Q after the edges are",
     "o": [
      [
       "1, 0, 1, 0, 1",
       "JK = 00 was read as reset; it means no change."
      ],
      [
       "1, 1, 1, 0, 1",
       "JK = 11 was read as set at the third edge; it must toggle the 1 to 0."
      ],
      [
       "1, 1, 0, 1, 0",
       "JK = 01 was read as set; K = 1 alone resets Q."
      ],
      [
       "1, 1, 0, 0, 1",
       "Correct. Set, no change, toggle to 0, reset, toggle to 1."
      ]
     ],
     "a": 3
    },
    {
     "q": "When both J and K are HIGH, at the triggering edge the JK flip-flop",
     "o": [
      [
       "goes to an invalid state",
       "Invalid is the case S = R = 1 of the SR type; the JK gives this case a use."
      ],
      [
       "changes state (toggles)",
       "Correct. Q becomes the opposite of its previous value: this is the toggle mode."
      ],
      [
       "does not change",
       "No change is the case J = K = 0, the first row of the table."
      ],
      [
       "is always SET",
       "SET needs J = 1 with K = 0. With 11 the result depends on the previous Q."
      ]
     ],
     "a": 1
    },
    {
     "q": "A T flip-flop (‡ T = 1 toggles, T = 0 holds) starts at Q = 0 and T = 1, 1, 0, 1, 0 at five edges. Q after the edges is",
     "o": [
      [
       "1, 1, 0, 1, 0",
       "This copies the input, which is what a D flip-flop does."
      ],
      [
       "0, 1, 1, 0, 0",
       "The first edge was missed: with Q = 0 and T = 1 the output becomes 1 at once."
      ],
      [
       "1, 0, 0, 1, 1",
       "Correct. Toggle, toggle, hold, toggle, hold."
      ],
      [
       "1, 0, 1, 0, 1",
       "It toggles at every edge, although T = 0 at the third and fifth edges."
      ]
     ],
     "a": 2
    },
    {
     "q": "To construct a D flip-flop using a JK flip-flop we connect",
     "o": [
      [
       "J = D and K = D'",
       "Correct. D = 1 gives JK = 10 (set) and D = 0 gives JK = 01 (reset), so Q takes the value of D."
      ],
      [
       "J = D and K = D",
       "Joining the two inputs gives a T flip-flop, which toggles when the input is 1."
      ],
      [
       "J = D' and K = D",
       "This stores the opposite of D: D = 1 would reset the flip-flop."
      ],
      [
       "J = D and K = 1",
       "With D = 1 this gives JK = 11, a toggle, so a stored 1 would change to 0."
      ]
     ],
     "a": 0
    },
    {
     "q": "An edge-triggered D-flip-flop changes state whenever the D input changes.",
     "o": [
      [
       "True",
       "D may change at any time while the clock is HIGH or LOW without affecting the output, so a change of D alone does nothing (course book 5.2)."
      ],
      [
       "False",
       "Correct. Q changes only on the triggering edge of the clock. Between edges Q holds its previous value, whatever D does (L8, D flip-flop; course book 5.2)."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25, Exam 2023/24 First term, second level, Exam 2022/23 Summer course, Exam 2022/23 First term"
    },
    {
     "q": "Flip-flops are the basic building blocks of sequential circuits.",
     "o": [
      [
       "True",
       "Correct. The course book: the flip-flop is a basic building block for counters, registers and other sequential control logic (L8; course book, printed p. 226)."
      ],
      [
       "False",
       "Gates alone make combinational circuits; the memory that makes a circuit sequential comes from flip-flops and latches (L8)."
      ]
     ],
     "a": 0,
     "src": "Exam 2024/25"
    },
    {
     "q": "A level-triggered D-Latch, output changes on rising edge of CLK.",
     "o": [
      [
       "True",
       "The rising edge belongs to the edge-triggered D flip-flop; a level-triggered device can change during the whole time that CLK = 1 (L8)."
      ],
      [
       "False",
       "Correct. The latch follows the level: while CLK = 1 the output follows D, and it holds while CLK = 0. Changing only on the rising edge is the D flip-flop (L8)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "In Sequential logic circuit, Outputs determined by previous output and current values of inputs.",
     "o": [
      [
       "True",
       "Correct. This is the definition on the slide: a sequential circuit has memory, so its outputs depend on the previous output and on the current inputs (L6, Types of logic circuits; L8)."
      ],
      [
       "False",
       "The circuit whose outputs depend only on the current inputs is the combinational one, which is memoryless (L6, Types of logic circuits)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Second term, Exam 2023/24 First term, first level, Exam 2022/23 Second term"
    },
    {
     "q": "D flip-flop called edge-triggered.",
     "o": [
      [
       "True",
       "Correct. Q changes only on the rising (or falling) edge of CLK, so it is called positive or negative edge-triggered (L8, D flip-flop)."
      ],
      [
       "False",
       "The one that is not edge-triggered is the D latch, which is controlled by the clock level (L8)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "An edge-triggered D-Latch changes state whenever the D input changes.",
     "o": [
      [
       "True",
       "Even a real D latch follows D only while CLK = 1, never \"whenever D changes\", and the name edge-triggered belongs to the D flip-flop (L8, D flip-flop)."
      ],
      [
       "False",
       "Correct. A latch is not edge-triggered: the D latch is controlled by the clock level (transparent when CLK = 1, holding when CLK = 0). And with CLK = 0 a change of D does not reach Q (L8, D latch)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, first level, Exam 2022/23 Second term"
    },
    {
     "q": "A D flip-flop changes its state during the…..",
     "o": [
      [
       "Complete operational cycle",
       "During the whole cycle Q holds its value; it can change only at the one edge."
      ],
      [
       "Rising edge of the clock pulse",
       "Correct. The D flip-flop samples D on the rising edge of CLK, and Q changes only on the rising edge (L8, D flip-flop)."
      ],
      [
       "During clock level is 1",
       "Changing while the clock level is 1 is the behaviour of the D latch (transparent), not of the flip-flop."
      ],
      [
       "Both the rising edge of the clock pulse and during clock level is 1",
       "The level part is the D latch. The flip-flop reacts to the edge only, so this combined choice is wrong."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, first level, Exam 2022/23 Second term, Exam 2022/23 First term"
    },
    {
     "q": "The truth table for an S-R Latch has how many VALID states?",
     "o": [
      [
       "1",
       "One would leave out two of the three working cases: set, reset and no change."
      ],
      [
       "2",
       "Two counts only set and reset, and forgets the memory case S=R=0, which is valid."
      ],
      [
       "3",
       "Correct. Set (S=1, R=0), Reset (S=0, R=1) and memory (S=0, R=0) are valid. S=R=1 is the invalid state, because Q and its complement would be equal (L8, SR latch)."
      ],
      [
       "4",
       "Four is the number of rows, but the row S=R=1 is invalid."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 First term, first level, Exam 2022/23 Second term"
    },
    {
     "q": "J-K flip-flop is RESET when:",
     "o": [
      [
       "j=0, k=0",
       "J = K = 0 is the no-change case: Q keeps its previous value."
      ],
      [
       "j=0, k=1",
       "Correct. With J = 0 and K = 1 the Q output goes LOW on the triggering edge: the flip-flop is RESET (L8, JK flip-flop table)."
      ],
      [
       "j=1, k=0",
       "J = 1, K = 0 is SET: Q goes HIGH on the clock edge."
      ],
      [
       "j=1, k=1",
       "J = K = 1 is the toggle mode: Q changes to its complement, which is not always 0."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, first level, Exam 2022/23 Summer course"
    },
    {
     "q": "A gated D-Latch changes its output only when the clock level is 1.",
     "o": [
      [
       "True",
       "Correct. When CLK = 1, D passes through to Q (transparent). When CLK = 0, Q holds its previous value (opaque) (L8, D latch)."
      ],
      [
       "False",
       "False would mean that Q can change while CLK = 0, but then the latch is opaque and keeps its old value (L8, D latch)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 First term"
    },
    {
     "q": "The truth table for an S-R flip-flop has how many VALID states?",
     "o": [
      [
       "1",
       "One would leave out two of the three working cases: set, reset and no change."
      ],
      [
       "2",
       "Two counts only set and reset, and forgets the memory case S=R=0, which is valid."
      ],
      [
       "3",
       "Correct. Set (S=1, R=0), Reset (S=0, R=1) and no change (S=0, R=0) are valid. S=R=1 is indeterminate, so it is not valid (L8, SR flip-flop table)."
      ],
      [
       "4",
       "Four is the number of rows, but the row S=R=1 is invalid."
      ]
     ],
     "a": 2,
     "src": "Exam 2023/24 First term, second level, Exam 2022/23 First term"
    },
    {
     "q": "In Sequential logic circuit, Output is function of input and previous output.",
     "o": [
      [
       "True",
       "Correct. The slide: in sequential logic the output is a function of the input and the previous output, so it has memory (L8, Types of logic circuits)."
      ],
      [
       "False",
       "A circuit whose output is a function of the input only is combinational (L8)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer course"
    },
    {
     "q": "A D-Latch changes its state during the….",
     "o": [
      [
       "Complete operational cycle",
       "During the LOW half of the cycle the latch is opaque and Q cannot change."
      ],
      [
       "Rising edge of the clock pulse",
       "Changing only at the rising edge is the D flip-flop, not the latch."
      ],
      [
       "During clock level is 1",
       "Correct. When CLK = 1 the latch is transparent and Q follows D; when CLK = 0 it holds. So it changes during the time that the clock level is 1 (L8, D latch)."
      ],
      [
       "Both the rising edge of the clock pulse and during clock level is 1",
       "The rising edge alone is the flip-flop behaviour. The latch is described by the level, so choose the level alone."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 Summer course"
    },
    {
     "q": "J-K flip-flop is SET when:",
     "o": [
      [
       "j=0, k=0",
       "J = K = 0 is the no-change case: Q keeps its previous value."
      ],
      [
       "j=0, k=1",
       "J = 0, K = 1 is RESET: Q goes LOW on the clock edge."
      ],
      [
       "j=1, k=0",
       "Correct. With J = 1 and K = 0 the Q output goes HIGH on the triggering edge: the flip-flop is SET (L8, JK flip-flop table)."
      ],
      [
       "j=1, k=1",
       "J = K = 1 is the toggle mode: Q changes to its complement, which is not always 1."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 Second term"
    },
    {
     "q": "D-Latch called edge triggered.",
     "o": [
      [
       "True",
       "True describes the D flip-flop, whose Q changes only on the clock edge (L8)."
      ],
      [
       "False",
       "Correct. The D latch is controlled by the clock level (transparent at CLK = 1). The device called edge-triggered is the D flip-flop (L8)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 First term, English program"
    },
    {
     "q": "S-R Latch is memory when",
     "o": [
      [
       "S= 0, R = 0",
       "Correct. With S = 0 and R = 0 the output keeps its previous value, Q = Qprev: this is the memory state (L8, SR latch)."
      ],
      [
       "S = 0, R = 1",
       "S = 0, R = 1 is reset: Q becomes 0, whatever it was."
      ],
      [
       "S = 1, R = 0",
       "S = 1, R = 0 is set: Q becomes 1, whatever it was."
      ],
      [
       "S = 1, R = 1",
       "S = 1, R = 1 is the invalid state, where Q and its complement are equal."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 First term, English program"
    }
   ]
  },
  {
   "n": 9,
   "title": "Registers, Counters and IC Technologies",
   "notes": [
    {
     "h": "Shift registers: storage and transfer of data",
     "pts": [
      "<b>Shift register is an application of flip-flops.</b> Shift registers <b>consist of arrangements of flip-flops</b> and are important in applications involving the <b>storage and transfer of data</b> in a digital system.",
      "<b>The slide lists:</b> shift register: (1) parallel; (2) serial; (3) data storage (serial and parallel).",
      "<b>A register is a digital circuit with two basic functions:</b> (1) <b>data storage</b>, (2) <b>data movement</b>.",
      "<b>How a flip-flop stores a bit:</b> put a 1 on D and apply a clock pulse: the flip-flop is SET. When the 1 is removed from the input, it <b>remains SET</b>, so the 1 is stored. A 0 is stored in the same way by resetting it.",
      "<b>Storage capacity</b> of a register is the total number of bits it can retain. Each <b>stage</b> (one flip-flop) stores one bit, so the number of stages gives the capacity: a 4-bit register has 4 flip-flops.",
      "Unlike a counter, a register has <b>no specified sequence of states</b> (except in very specialized applications). It only stores and shifts the data entered from an external source."
     ]
    },
    {
     "h": "Serial, parallel and the types of data movement",
     "pts": [
      "<b>Serial:</b> bits enter or leave one at a time on one line, one bit for each clock pulse. <b>Parallel:</b> all the bits enter or leave at once, on one line for each bit.",
      "<b>Slide figure (last year's edition):</b> four 1-bit cells in a row. Serial input D enters on the left, serial output Q leaves on the right. Parallel inputs D3 D2 D1 D0 come from below, parallel outputs Q3 (MSB) Q2 Q1 Q0 (LSB) leave from above. The arrows show the data moving from cell to cell to the right.",
      "<b>The book's figure</b> has seven types, in the table above. In a <b>rotate</b> the bit that leaves one end comes back at the other end, so nothing is lost.",
      "<b>Worked example, serial in, shift right.</b> The register holds 0000 and the bits 1, 0, 1, 1 enter on the left in this order:<pre>pulse | bit in | register\nstart |        | 0 0 0 0\n  1   |   1    | 1 0 0 0\n  2   |   0    | 0 1 0 0\n  3   |   1    | 1 0 1 0\n  4   |   1    | 1 1 0 1</pre>After 4 pulses the 4 bits are inside; the first bit is now at the right end.",
      "So a 4-bit register needs <b>4 clock pulses</b> to load serially, but only <b>1 pulse</b> to load in parallel."
     ],
     "table": [
      [
       "Type",
       "Data in",
       "Data out"
      ],
      [
       "Serial in / shift right / serial out",
       "One line, left side",
       "One line, right side"
      ],
      [
       "Serial in / shift left / serial out",
       "One line, right side",
       "One line, left side"
      ],
      [
       "Parallel in / serial out",
       "All bits together",
       "One line"
      ],
      [
       "Serial in / parallel out",
       "One line",
       "All bits together"
      ],
      [
       "Parallel in / parallel out",
       "All bits together",
       "All bits together"
      ],
      [
       "Rotate right",
       "Right end returns to the left end",
       "(circulates)"
      ],
      [
       "Rotate left",
       "Left end returns to the right end",
       "(circulates)"
      ]
     ],
     "fig": [
      "lo-shift"
     ],
     "figAt": {
      "lo-shift": 3
     },
     "figH": {
      "lo-shift": "Clock the bits through the register"
     }
    },
    {
     "h": "Book: finite state machines, Moore and Mealy",
     "pts": [
      "<b>A state machine</b> is a sequential circuit having a limited (finite) number of states occurring in a prescribed order. A <b>counter</b> is an example; its number of states is called the <b>modulus</b>.",
      "<b>Moore machine:</b> the outputs depend <b>only on the internal present state</b>. <b>Mealy machine:</b> the outputs depend on <b>both the internal present state and the inputs</b>.",
      "Both have a timing input (clock), which is <b>not</b> considered a controlling input. Both consist of combinational logic and memory (flip-flops), and the present state returns to the combinational logic.",
      "<b>In the figures:</b> the Moore outputs come from the memory side; the Mealy outputs come directly from the combinational logic, which also receives the inputs.",
      "<b>Moore example:</b> a modulus-26 binary counter (states 0 to 25) that puts 25 tablets in each bottle, one tablet for each clock pulse. State 25 (11001) is decoded and stops the flow; the counter recycles to 0 and waits for the next bottle.",
      "<b>Mealy example:</b> the same system with three bottle sizes, 25, 50 and 100 tablets. The modulus-select inputs choose the final count, so the output depends on the state and on the inputs."
     ],
     "table": [
      [
       "",
       "Moore",
       "Mealy"
      ],
      [
       "Outputs depend on",
       "Present state only",
       "Present state and inputs"
      ],
      [
       "Book example",
       "Fixed-modulus counter (0 to 25)",
       "Variable-modulus counter (25, 50, 100)"
      ]
     ],
     "fig": [
      "lo-moore"
     ],
     "figAt": {
      "lo-moore": 5
     },
     "figH": {
      "lo-moore": "Counting tablets: Moore against Mealy"
     }
    },
    {
     "h": "Book: 2-bit asynchronous counter",
     "pts": [
      "<b>Asynchronous</b> refers to events that do not have a fixed time relationship with each other. An <b>asynchronous counter</b> is one in which the flip-flops do not change states at exactly the same time, because they <b>do not have a common clock pulse</b>.",
      "<b>Circuit:</b> two D flip-flops, each connected for <b>toggle</b> operation (D = Q'). CLK goes only to FF0, the LSB. FF1 is clocked by <b>Q0'</b>, the complement output of FF0.",
      "<b>Operation:</b> FF0 toggles at every rising edge of CLK. FF1 toggles only when Q0' goes HIGH, that is when <b>Q0 goes from 1 to 0</b>.",
      "<b>Trace from 00:</b> pulse 1: Q0 = 1, Q1 stays 0. Pulse 2: Q0 falls, Q1 = 1. Pulse 3: Q0 = 1, Q1 stays 1. Pulse 4: Q0 falls, Q1 falls: back to 00.",
      "Two flip-flops give 2² = 4 states. The counter counts the pulses up to three, and on the fourth it <b>recycles</b>: the transition from the final state back to the original state."
     ],
     "table": [
      [
       "Clock pulse",
       "Q1",
       "Q0"
      ],
      [
       "Initially",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "1"
      ],
      [
       "2",
       "1",
       "0"
      ],
      [
       "3",
       "1",
       "1"
      ],
      [
       "4 (recycles)",
       "0",
       "0"
      ]
     ]
    },
    {
     "h": "Book: 3-bit asynchronous counter",
     "pts": [
      "Add a third toggle flip-flop FF2, clocked by <b>Q1'</b>. Everything else is the same. Three flip-flops give 2³ = <b>8 states</b>: the counter goes from 0 to 7 and then recycles to 0.",
      "<b>Timing diagram:</b> Q0 changes at every pulse, Q1 at pulses 2, 4, 6, 8, and Q2 at pulses 4 and 8.",
      "It can be easily expanded for a higher count by connecting additional toggle flip-flops. With n flip-flops there are \\(2^n\\) states and the highest count is \\(2^n-1\\).",
      "<b>Worked example:</b> a 3-bit counter starts at 000. State after 13 pulses: 13 = 8 + 5, so it recycles once and stops at 5 = <b>101</b>."
     ],
     "table": [
      [
       "Clock pulse",
       "Q2",
       "Q1",
       "Q0"
      ],
      [
       "Initially",
       "0",
       "0",
       "0"
      ],
      [
       "1",
       "0",
       "0",
       "1"
      ],
      [
       "2",
       "0",
       "1",
       "0"
      ],
      [
       "3",
       "0",
       "1",
       "1"
      ],
      [
       "4",
       "1",
       "0",
       "0"
      ],
      [
       "5",
       "1",
       "0",
       "1"
      ],
      [
       "6",
       "1",
       "1",
       "0"
      ],
      [
       "7",
       "1",
       "1",
       "1"
      ],
      [
       "8 (recycles)",
       "0",
       "0",
       "0"
      ]
     ],
     "fig": [
      "lo-async"
     ],
     "figAt": {
      "lo-async": 1
     },
     "figH": {
      "lo-async": "The ripple: one flip-flop wakes the next"
     }
    },
    {
     "h": "Book: 2-bit synchronous counter",
     "pts": [
      "<b>Synchronous</b> refers to events that have a fixed time relationship with each other. A <b>synchronous counter</b> is one in which <b>all the flip-flops are clocked at the same time by a common clock pulse</b>.",
      "<b>Circuit with JK flip-flops:</b> CLK goes to both. FF0 has J0 = K0 = HIGH, so it toggles at every pulse. FF1 has <b>J1 = K1 = Q0</b>, so it toggles only when Q0 = 1.",
      "<b>Pulse by pulse:</b> pulse 1: Q0 = 0 before the edge, so FF1 sees JK = 00, no change: 01. Pulse 2: Q0 = 1, FF1 toggles: 10. Pulse 3: JK = 00, no change: 11. Pulse 4: both toggle: 00.",
      "<b>With D flip-flops:</b> D0 = Q0' and D1 = Q0 ⊕ Q1. The timing diagram is the same. D flip-flops generally need more logic, because they have no direct toggle or no-change state. That is why JK flip-flops are used for most synchronous counters."
     ],
     "table": [
      [
       "Pulse",
       "Q1 Q0 before",
       "J0 K0",
       "J1 K1",
       "Q1 Q0 after"
      ],
      [
       "1",
       "0 0",
       "1 1",
       "0 0",
       "0 1"
      ],
      [
       "2",
       "0 1",
       "1 1",
       "1 1",
       "1 0"
      ],
      [
       "3",
       "1 0",
       "1 1",
       "0 0",
       "1 1"
      ],
      [
       "4",
       "1 1",
       "1 1",
       "1 1",
       "0 0"
      ]
     ]
    },
    {
     "h": "Book: 3-bit synchronous counter, and the comparison",
     "pts": [
      "<b>Circuit:</b> three JK flip-flops with a common CLK. J0 = K0 = HIGH; J1 = K1 = Q0; <b>J2 = K2 = Q0 · Q1</b>, from one AND gate.",
      "<b>Why the AND gate:</b> in binary counting a bit changes only when all the lower bits are 1. Q2 changes at pulse 4 (011 to 100) and at pulse 8 (111 to 000), and just before both Q0 = Q1 = 1.",
      "The state sequence is the same as in the asynchronous counter: 000 to 111, then it recycles.",
      "<b>Timing diagrams</b> normally show all changes together and leave out the small propagation delays, for simplicity. In high-speed circuits these delays are important in design and troubleshooting."
     ],
     "table": [
      [
       "",
       "Asynchronous counter",
       "Synchronous counter"
      ],
      [
       "Clock",
       "CLK goes to the first flip-flop only",
       "Common CLK to all flip-flops"
      ],
      [
       "Flip-flops change",
       "One after another",
       "At the same time"
      ],
      [
       "Clock of FF1",
       "Q0' of FF0",
       "CLK"
      ],
      [
       "Example flip-flop",
       "D with D = Q' (toggle)",
       "JK with J1 = K1 = Q0"
      ],
      [
       "States with n flip-flops",
       "2^n",
       "2^n"
      ]
     ],
     "fig": [
      "lo-sync"
     ],
     "figAt": {
      "lo-sync": 2
     },
     "figH": {
      "lo-sync": "One clock for all: who will toggle now?"
     }
    },
    {
     "h": "CMOS and TTL: the lecture's comparison",
     "pts": [
      "<b>The circuit technology used to implement logic gates:</b> (1) <b>CMOS</b>; (2) <b>bipolar (TTL)</b>.",
      "<b>CMOS</b> stands for <b>complementary metal-oxide-semiconductor</b>, and it uses <b>pairs of transistors</b> to create logic gates.",
      "<b>TTL</b> stands for <b>transistor-transistor logic</b>, and it uses <b>multiple transistors</b> to create logic gates. It is also written T²L.",
      "<b>The table above is the most asked thing in this lecture:</b> learn its three rows as opposites: transistor, power, speed.",
      "<b>To remember it:</b> C<b>M</b>OS uses the <b>M</b>OSFET, which is a <b>field effect</b> transistor, and wins twice: less power and faster. TTL uses the <b>bipolar</b> junction transistor (BJT) and loses both."
     ],
     "table": [
      [
       "",
       "TTL",
       "CMOS"
      ],
      [
       "Name",
       "Transistor-transistor logic",
       "Complementary metal-oxide-semiconductor"
      ],
      [
       "Transistor",
       "Uses bipolar junction transistor",
       "Uses field effect transistor"
      ],
      [
       "Power",
       "Consumes more power",
       "Consumes less power"
      ],
      [
       "Speed",
       "Operates at low speed",
       "Operates at faster speed"
      ]
     ]
    },
    {
     "h": "Book: supply voltage and logic levels",
     "pts": [
      "<b>DC supply voltage:</b> TTL devices use a nominal <b>+5 V</b>. CMOS devices come in several categories: <b>+5 V, +3.3 V, 2.5 V and 1.8 V</b>. The supply goes to the VCC pin and ground to the GND pin of the IC package.",
      "There are <b>four logic-level specifications</b>: <b>VIL, VIH</b> (the input ranges accepted as LOW and HIGH) and <b>VOL, VOH</b> (the output ranges for LOW and HIGH).",
      "An input between VIL(max) and VIH(min) is in the <b>unacceptable</b> region: the gate may read it as HIGH or as LOW, so the operation is unpredictable. For 5 V CMOS this is 1.5 V to 3.5 V.",
      "The output limits are always <b>stricter</b> than the input limits: VOH(min) is greater than VIH(min), and VOL(max) is less than VIL(max). This difference protects against noise."
     ],
     "table": [
      [
       "Level",
       "5 V CMOS",
       "3.3 V CMOS",
       "TTL"
      ],
      [
       "VIL (input LOW)",
       "0 to 1.5 V",
       "0 to 0.8 V",
       "0 to 0.8 V"
      ],
      [
       "VIH (input HIGH)",
       "3.5 to 5 V",
       "2 to 3.3 V",
       "2 to 5 V"
      ],
      [
       "VOL (output LOW)",
       "0 to 0.33 V",
       "0 to 0.4 V",
       "0 to 0.4 V"
      ],
      [
       "VOH (output HIGH)",
       "4.4 to 5 V",
       "2.4 to 3.3 V",
       "2.4 to 5 V"
      ]
     ]
    },
    {
     "h": "Book: noise immunity and noise margin",
     "pts": [
      "<b>Noise</b> is unwanted voltage induced in electrical circuits. <b>Noise immunity</b> is the ability to tolerate a certain amount of unwanted voltage fluctuation on the inputs without changing the output state.",
      "<b>Noise margin</b> is the measure of a circuit's noise immunity, expressed in <b>volts</b>. There are two: the HIGH-level margin VNH and the LOW-level margin VNL. \\[V_{NH}=V_{OH(min)}-V_{IH(min)}\\] \\[V_{NL}=V_{IL(max)}-V_{OL(max)}\\]",
      "‡ The book's page prints these equations without the minus signs (one has a gap, the other an equal sign). Its own words, \"the difference between\", and its Example 6-1 show the minus.",
      "<b>Example 6-1, 5 V CMOS:</b> VNH = 4.4 − 3.5 = <b>0.9 V</b>; VNL = 1.5 − 0.33 = <b>1.17 V</b>.",
      "<b>Example 6-1, TTL:</b> VNH = 2.4 − 2 = <b>0.4 V</b>; VNL = 0.8 − 0.4 = <b>0.4 V</b>. A TTL gate is immune to up to 0.4 V of noise in both states, so 5 V CMOS has the better margins."
     ],
     "formula": [
      "VNH = VOH(min) - VIH(min)",
      "VNL = VIL(max) - VOL(max)"
     ],
     "fig": [
      "lo-levels9"
     ],
     "figAt": {
      "lo-levels9": 4
     },
     "figH": {
      "lo-levels9": "Add noise until the bit is lost"
     }
    },
    {
     "h": "Book: power dissipation",
     "pts": [
      "A gate draws current from the supply: <b>ICCH</b> when its output is HIGH and <b>ICCL</b> when it is LOW. Static HIGH output: \\[P_D=V_{CC}I_{CCH}\\] <b>Example:</b> 5 V × 1.5 mA = <b>7.5 mW</b>.",
      "When the gate is pulsed, the average depends on the <b>duty cycle</b>, usually given for 50%: \\[I_{CC}=\\frac{I_{CCH}+I_{CCL}}{2}\\] \\[P_D=V_{CC}I_{CC}\\]",
      "<b>Example 6-2:</b> ICCH = 2 µA, ICCL = 3.6 µA, VCC = 5 V. Average = 5.6 / 2 = 2.8 µA; power = 5 × 2.8 = <b>14 µW</b>.",
      "<b>TTL power is essentially constant</b> over its range of frequencies. <b>CMOS power is frequency dependent:</b> extremely low under static conditions, and it increases as the frequency increases. At very high frequency the two curves come close.",
      "<b>Values:</b> an LS TTL gate: a constant 2.2 mW. An HCMOS gate: 2.75 µW static and 170 µW at 100 kHz. ‡ The book prints these two in mW; that would make CMOS far worse than TTL and does not fit its own speed-power product of 1.2 pJ."
     ],
     "formula": [
      "PD = VCC x ICC",
      "ICC(average, 50% duty) = (ICCH + ICCL) / 2"
     ]
    },
    {
     "h": "Book: propagation delay, speed-power product, fan-out",
     "pts": [
      "<b>Propagation delay time:</b> the output changes a short time after the input change that caused it. <b>tPHL</b> is measured when the <b>output</b> goes from HIGH to LOW, <b>tPLH</b> when it goes from LOW to HIGH, between the 50% points of the edges.",
      "The greater the delay, the lower the maximum frequency. A gate with a delay of 3 ns is <b>faster</b> than one with 10 ns.",
      "<b>Speed-power product</b> compares logic circuits when both delay and power matter. Unit: the <b>picojoule (pJ)</b>. <b>The lower, the better:</b> HCMOS 1.2 pJ at 100 kHz, LS TTL 22 pJ.",
      "<b>Fan-out</b> is the maximum number of load gate inputs that a gate can drive without adversely affecting its specified operation. It is expressed in <b>unit loads</b>: one gate input of the same family is one unit load. LS TTL has a fan-out of 20 unit loads.",
      "<b>CMOS loading</b> is mainly <b>capacitive</b>: more loads mean more capacitance, longer charging and discharging, and a lower maximum frequency. So its fan-out depends on the frequency.",
      "<b>TTL loading</b> is by <b>current</b>: the driving gate <b>sources</b> current to the loads in the HIGH state and <b>sinks</b> current from them in the LOW state. Too many loads lower VOH or raise VOL, and the noise margin is reduced."
     ]
    },
    {
     "h": "Book: inside CMOS gates",
     "pts": [
      "<b>Complementary</b> refers to the use of two types of transistors in the output circuit: an <b>n-channel</b> and a <b>p-channel MOSFET</b> (metal-oxide semiconductor field-effect transistor). Its three terminals are <b>gate, drain and source</b>, and it works as a closed or open switch.",
      "<b>n-channel:</b> on when its gate is HIGH (more positive than the source), off when the gate-to-source voltage is zero. <b>p-channel:</b> opposite polarities, on when its gate is LOW.",
      "<b>CMOS inverter:</b> Q1 (p-channel) between +VDD and the output, Q2 (n-channel) between the output and ground, with their gates joined at the input. HIGH input: Q1 off, Q2 on, output LOW. LOW input: Q1 on, Q2 off, output HIGH.",
      "<b>CMOS NAND</b> (table above, S = on, C = off): the p-channels Q1, Q2 are in parallel to +VDD and the n-channels Q3, Q4 are in series to ground. The output is LOW only when both inputs are HIGH. <b>CMOS NOR</b> is the reverse: Q1, Q2 in series, Q3, Q4 in parallel; the output is HIGH only when both inputs are LOW.",
      "<b>Handling CMOS (electrostatic discharge, ESD):</b> (1) shipped in conductive foam, do not touch the pins; (2) place pins down on a grounded surface, never in polystyrene foam or plastic trays; (3) ground the tools and benches, and in some cases the wrist, through a large resistor; (4) do not insert ICs with the power on; (5) connect all <b>unused inputs</b> to the supply or ground, or they \"float\"; (6) store and ship the finished boards with connectors in conductive foam."
     ],
     "table": [
      [
       "A",
       "B",
       "Q1",
       "Q2",
       "Q3",
       "Q4",
       "NAND output"
      ],
      [
       "L",
       "L",
       "S",
       "S",
       "C",
       "C",
       "H"
      ],
      [
       "L",
       "H",
       "S",
       "C",
       "C",
       "S",
       "H"
      ],
      [
       "H",
       "L",
       "C",
       "S",
       "S",
       "C",
       "H"
      ],
      [
       "H",
       "H",
       "C",
       "C",
       "S",
       "S",
       "L"
      ]
     ],
     "fig": [
      "lo-cmosgate"
     ],
     "figAt": {
      "lo-cmosgate": 3
     },
     "figH": {
      "lo-cmosgate": "A CMOS gate is a set of switches"
     }
    },
    {
     "h": "Book: inside TTL gates; open-collector and tri-state",
     "pts": [
      "<b>The bipolar junction transistor (BJT)</b> is the active switching element in all TTL circuits. Terminals: <b>base, emitter, collector</b>. When the base is about <b>0.7 V</b> more positive than the emitter (with enough base current) it is on, a closed switch between collector and emitter; below that it is off.",
      "<b>TTL inverter:</b> Q1 is the input coupling transistor, D1 the input clamp diode (protects from negative spikes), Q2 the <b>phase splitter</b>, and Q3 with Q4 the <b>totem-pole</b> output; D2 makes sure that Q4 is off when Q2 is on.",
      "HIGH input: Q2 and Q3 on, Q4 off, output LOW. LOW input: Q2 and Q3 off, Q4 on, output HIGH.",
      "<b>TTL NAND:</b> the same circuit, but Q1 has <b>two emitters</b>, one for each input. A LOW on either input keeps Q2 off and the output HIGH; only when all inputs are HIGH is the output LOW.",
      "<b>Open-collector (TTL)</b> and its CMOS counterpart <b>open-drain:</b> the output transistor has nothing connected to its collector (drain), so an <b>external pull-up resistor</b> to the supply is needed to produce a HIGH.",
      "<b>Tri-state</b> outputs exist in both families and have three states: <b>HIGH, LOW and high-impedance (high-Z)</b>. In high-Z both output transistors are off, so the output is disconnected from the circuit. In the book's CMOS inverter, enable LOW gives normal operation and enable HIGH gives high-Z."
     ],
     "table": [
      [
       "Term",
       "TTL",
       "CMOS"
      ],
      [
       "Switching element",
       "BJT (base, emitter, collector)",
       "MOSFET (gate, drain, source)"
      ],
      [
       "Output that needs a pull-up resistor",
       "Open-collector",
       "Open-drain"
      ],
      [
       "Type of load",
       "Current (source and sink)",
       "Capacitive"
      ],
      [
       "Power against frequency",
       "Constant",
       "Increases with frequency"
      ]
     ],
     "fig": [
      "lo-ttlgate"
     ],
     "figAt": {
      "lo-ttlgate": 5
     },
     "figH": {
      "lo-ttlgate": "TTL as switches, open collector and tri-state"
     }
    }
   ],
   "cards": [
    [
     "Shift register",
     "An application of flip-flops: consists of arrangements of flip-flops, important in applications involving the storage and transfer of data in a digital system."
    ],
    [
     "Two basic functions of a register",
     "1- Data storage. 2- Data movement."
    ],
    [
     "Storage capacity of a register",
     "The total number of bits it can retain. One stage (flip-flop) = one bit."
    ],
    [
     "Types of data movement in shift registers (7)",
     "Serial in/shift right/serial out; serial in/shift left/serial out; parallel in/serial out; serial in/parallel out; parallel in/parallel out; rotate right; rotate left."
    ],
    [
     "CMOS stands for",
     "Complementary metal-oxide-semiconductor. It uses pairs of transistors to create logic gates."
    ],
    [
     "TTL stands for",
     "Transistor-transistor logic. It uses multiple transistors to create logic gates."
    ],
    [
     "CMOS or TTL: transistor type",
     "TTL uses the bipolar junction transistor (BJT). CMOS uses the field effect transistor (MOSFET)."
    ],
    [
     "CMOS or TTL: power and speed",
     "TTL consumes more power and operates at low speed. CMOS consumes less power and operates at faster speed."
    ],
    [
     "State machine and modulus",
     "A sequential circuit with a finite number of states in a prescribed order. The number of states of a counter is its modulus."
    ],
    [
     "Moore and Mealy machines",
     "Moore: outputs depend only on the present state. Mealy: outputs depend on the present state and on the inputs."
    ],
    [
     "Asynchronous counter",
     "The flip-flops do not have a common clock pulse, so they do not change at exactly the same time. CLK goes only to FF0; Q0' clocks FF1."
    ],
    [
     "Synchronous counter",
     "All the flip-flops are clocked at the same time by a common clock pulse."
    ],
    [
     "J and K inputs of the 3-bit synchronous counter",
     "J0 = K0 = HIGH; J1 = K1 = Q0; J2 = K2 = Q0.Q1."
    ],
    [
     "Counter with n flip-flops",
     "2^n states, counts from 0 to 2^n - 1, then recycles to 0."
    ],
    [
     "VIL, VIH, VOL, VOH",
     "Input LOW, input HIGH, output LOW and output HIGH voltage specifications."
    ],
    [
     "Noise margins",
     "VNH = VOH(min) - VIH(min). VNL = VIL(max) - VOL(max). In volts."
    ],
    [
     "Power dissipation of a gate",
     "PD = VCC x ICC. At 50% duty cycle ICC = (ICCH + ICCL) / 2."
    ],
    [
     "Power against frequency: TTL and CMOS",
     "TTL: essentially constant. CMOS: extremely low when static and increases with frequency."
    ],
    [
     "Speed-power product",
     "Compares circuits when delay and power both matter. Unit picojoule (pJ). The lower, the better."
    ],
    [
     "Fan-out",
     "The maximum number of load gate inputs that a gate can drive without affecting its specified operation, in unit loads."
    ],
    [
     "Open-collector and open-drain",
     "Outputs with nothing connected to the collector (TTL) or drain (CMOS); they need an external pull-up resistor to give a HIGH."
    ],
    [
     "Three states of a tri-state output",
     "HIGH, LOW and high-impedance (high-Z). In high-Z the output is disconnected from the circuit."
    ]
   ],
   "qa": [
    [
     "Compare TTL and CMOS logic families.",
     "TTL: transistor-transistor logic; uses the bipolar junction transistor; consumes more power; operates at low speed. CMOS: complementary metal-oxide-semiconductor; uses the field effect transistor; consumes less power; operates at faster speed."
    ],
    [
     "What is a shift register? What are the basic functions of a register, and what is its storage capacity?",
     "A shift register is an application of flip-flops: it consists of arrangements of flip-flops and is important for the storage and transfer of data in a digital system. The two basic functions of a register are data storage and data movement. Its storage capacity is the total number of bits it can retain; each stage (flip-flop) stores one bit."
    ],
    [
     "The bits 1, 1, 0, 1 enter a 4-bit serial-in, shift-right register in this order. The register starts at 0000. Give its content after each clock pulse.",
     "Each pulse moves all bits one place to the right and puts the new bit in the left cell. Pulse 1: 1000. Pulse 2: 1100. Pulse 3: 0110. Pulse 4: 1011. The first bit that entered is now in the right cell."
    ],
    [
     "Explain the operation of a 2-bit asynchronous binary counter and give its state sequence.",
     "Two D flip-flops are connected to toggle (D = Q'). CLK goes only to FF0, the LSB; Q0' is the clock of FF1. FF0 toggles at each rising edge of CLK. FF1 toggles when Q0' rises, that is when Q0 goes from 1 to 0. Starting at 00 the states are 01, 10, 11, 00: four states, then it recycles. It is asynchronous because the flip-flops have no common clock and FF1 changes slightly after FF0."
    ],
    [
     "Draw or describe a 3-bit synchronous binary counter with JK flip-flops, and explain the inputs.",
     "Three JK flip-flops share one CLK. J0 = K0 = HIGH, so Q0 toggles at every pulse. J1 = K1 = Q0, so Q1 toggles only when Q0 = 1. J2 = K2 = Q0.Q1 from an AND gate, so Q2 toggles only when Q0 = Q1 = 1. The sequence is 000, 001, 010, 011, 100, 101, 110, 111 and back to 000."
    ],
    [
     "What is the difference between synchronous and asynchronous counters?",
     "In a synchronous counter all the flip-flops are clocked at the same time by a common clock pulse. In an asynchronous counter there is no common clock pulse: CLK drives only the first flip-flop and each next one is triggered by the output of the previous one, so they do not change at exactly the same time. The state sequence can be the same."
    ],
    [
     "What is the difference between a Moore and a Mealy state machine? Give an example of each.",
     "Moore: the outputs depend only on the internal present state, for example a modulus-26 counter (0 to 25) that counts 25 tablets for each bottle. Mealy: the outputs depend on both the present state and the inputs, for example the same counter with modulus-select inputs for 25, 50 or 100 tablets."
    ],
    [
     "Determine the HIGH-level and LOW-level noise margins for 5 V CMOS (VIH(min) = 3.5 V, VIL(max) = 1.5 V, VOH(min) = 4.4 V, VOL(max) = 0.33 V) and for TTL (2 V, 0.8 V, 2.4 V, 0.4 V).",
     "CMOS: VNH = 4.4 - 3.5 = 0.9 V and VNL = 1.5 - 0.33 = 1.17 V. TTL: VNH = 2.4 - 2 = 0.4 V and VNL = 0.8 - 0.4 = 0.4 V. The TTL gate is immune to up to 0.4 V of noise in both states.",
     "Book example 6-1"
    ],
    [
     "A certain gate draws 2 µA when its output is HIGH and 3.6 µA when its output is LOW. What is its average power dissipation if VCC is 5 V and the gate is operated on a 50% duty cycle?",
     "Average ICC = (ICCH + ICCL) / 2 = (2 + 3.6) / 2 = 2.8 µA. PD = VCC x ICC = 5 x 2.8 = 14 µW.",
     "Book example 6-2"
    ]
   ],
   "quiz": [
    {
     "q": "A certain gate draws 2 µA when its output is HIGH and 3.6 µA when its output is LOW. What is its average power dissipation if VCC is 5 V and the gate is operated on a 50% duty cycle?",
     "o": [
      [
       "28 µW",
       "This multiplies 5 V by the sum 5.6 µA; the two currents must be averaged."
      ],
      [
       "14 µW",
       "Correct. Average current (2 + 3.6)/2 = 2.8 µA, times 5 V."
      ],
      [
       "10 µW",
       "This uses only the HIGH-state current, 5 × 2."
      ],
      [
       "2.8 µW",
       "This is the average current in µA, not yet multiplied by VCC."
      ]
     ],
     "a": 1,
     "src": "Book example 6-2"
    },
    {
     "q": "For 5 V CMOS, VOH(min) = 4.4 V, VIH(min) = 3.5 V, VIL(max) = 1.5 V and VOL(max) = 0.33 V. The HIGH-level noise margin is",
     "o": [
      [
       "1.17 V",
       "This is the LOW-level margin, VIL(max) − VOL(max) = 1.5 − 0.33."
      ],
      [
       "2.0 V",
       "This is VIH(min) − VIL(max), the width of the unacceptable input region."
      ],
      [
       "0.9 V",
       "Correct. VNH = VOH(min) − VIH(min) = 4.4 − 3.5."
      ],
      [
       "7.9 V",
       "The two voltages were added; a margin is a difference, and it cannot exceed the 5 V supply."
      ]
     ],
     "a": 2,
     "src": "Book example 6-1"
    },
    {
     "q": "The logic function of an inverter is the same in CMOS and in TTL.",
     "o": [
      [
       "True",
       "Correct. The book: the logic function of any type of gate is always the same, regardless of the circuit technology used."
      ],
      [
       "False",
       "The technology changes the transistors, the power and the speed, but a HIGH input still gives a LOW output."
      ]
     ],
     "a": 0
    },
    {
     "q": "A register, like a counter, normally has a specified sequence of states.",
     "o": [
      [
       "True",
       "This is true for the counter only. The register keeps whatever data is entered into it."
      ],
      [
       "False",
       "Correct. A register is used for storing and shifting data entered from an external source, so it has no characteristic sequence of states."
      ]
     ],
     "a": 1
    },
    {
     "q": "According to the lecture, CMOS creates its logic gates with",
     "o": [
      [
       "resistors and diodes only",
       "No family of the lecture works without transistors."
      ],
      [
       "one transistor for each gate",
       "Even the CMOS inverter needs two transistors, Q1 and Q2."
      ],
      [
       "pairs of transistors",
       "Correct. The slide: CMOS uses pairs of transistors to create logic gates (an n-channel with a p-channel)."
      ],
      [
       "multiple bipolar transistors",
       "Multiple bipolar transistors describe TTL."
      ]
     ],
     "a": 2
    },
    {
     "q": "The two basic functions of a register are",
     "o": [
      [
       "data storage and data movement",
       "Correct. The register stores bits in its flip-flops and shifts them from stage to stage."
      ],
      [
       "counting and decoding",
       "Counting is done by a counter and decoding by a decoder."
      ],
      [
       "addition and comparison",
       "These are the jobs of combinational circuits, the adder and the comparator."
      ],
      [
       "encoding and selection of data",
       "These belong to the encoder and the multiplexer."
      ]
     ],
     "a": 0
    },
    {
     "q": "How many flip-flops does an 8-bit shift register have, and how many clock pulses load it serially?",
     "o": [
      [
       "8 flip-flops, 1 pulse",
       "One pulse is enough only when the eight bits enter in parallel."
      ],
      [
       "3 flip-flops, 8 pulses",
       "3 flip-flops give 8 states in a counter, but they store only 3 bits."
      ],
      [
       "16 flip-flops, 8 pulses",
       "A stage is one flip-flop, not two, so 16 flip-flops store 16 bits."
      ],
      [
       "8 flip-flops, 8 pulses",
       "Correct. One stage stores one bit, and serial input brings one bit for each pulse."
      ]
     ],
     "a": 3
    },
    {
     "q": "A 4-bit register shifts right with serial input on the left. It starts at 0000 and receives 1, 0, 1, 1 in this order. After 4 pulses it holds",
     "o": [
      [
       "1011",
       "This is the order of entry written from the left; it would come from shifting left."
      ],
      [
       "1101",
       "Correct. 1000, 0100, 1010, 1101: the last bit is on the left and the first bit on the right."
      ],
      [
       "1010",
       "This is the content after 3 pulses only."
      ],
      [
       "0110",
       "Here 0 is shifted in as a fifth bit; only four pulses were given."
      ]
     ],
     "a": 1
    },
    {
     "q": "In which counter are all the flip-flops clocked at the same time by a common clock pulse?",
     "o": [
      [
       "Asynchronous counter",
       "Here CLK drives only FF0, and each next flip-flop is triggered by the previous one."
      ],
      [
       "Synchronous counter",
       "Correct. This is its definition: one common clock pulse for all the flip-flops."
      ],
      [
       "Both of them",
       "The common clock is exactly the difference between the two types."
      ],
      [
       "Neither of them",
       "The synchronous type has the common clock, as its name says."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the 2-bit asynchronous counter of the book, FF1 toggles when",
     "o": [
      [
       "Q0 goes from 0 to 1",
       "Then Q0' falls, and a falling edge does not trigger FF1."
      ],
      [
       "every CLK pulse arrives",
       "That is FF0, the LSB; FF1 toggles at every second pulse."
      ],
      [
       "Q1 goes from 1 to 0",
       "Q1 is its own output; it is a result, not the trigger."
      ],
      [
       "Q0 goes from 1 to 0",
       "Correct. FF1 is clocked by Q0', which rises when Q0 falls."
      ]
     ],
     "a": 3
    },
    {
     "q": "A 3-bit binary counter starts at 000. After 13 clock pulses its state is",
     "o": [
      [
       "101",
       "Correct. 13 = 8 + 5: it recycles once and reaches 5."
      ],
      [
       "1101",
       "This is 13 in 4 bits; a 3-bit counter has no fourth bit."
      ],
      [
       "110",
       "This is 6, the state after 14 pulses, one pulse too many."
      ],
      [
       "100",
       "This is 4, the state after 12 pulses, one pulse too few."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the 3-bit synchronous counter with JK flip-flops, J2 and K2 are connected to",
     "o": [
      [
       "Q1 only",
       "Then Q2 would also toggle after 010, where Q1 = 1 but Q0 = 0."
      ],
      [
       "HIGH",
       "A constant HIGH is for FF0; FF2 would toggle at every pulse."
      ],
      [
       "Q0 · Q1",
       "Correct. Q2 must toggle only when both lower bits are 1, so an AND gate is used."
      ],
      [
       "Q0 + Q1",
       "An OR gate would allow the toggle when only one of the lower bits is 1."
      ]
     ],
     "a": 2
    },
    {
     "q": "In a Mealy machine the outputs depend on",
     "o": [
      [
       "the present state only",
       "This describes the Moore machine, where inputs do not affect the outputs."
      ],
      [
       "the inputs only",
       "Then there would be no memory, and the circuit would be combinational."
      ],
      [
       "the clock only",
       "The clock is a timing input and is not considered a controlling input."
      ],
      [
       "the present state and the inputs",
       "Correct. This is the definition, for example the counter with modulus-select inputs."
      ]
     ],
     "a": 3
    },
    {
     "q": "When the operating frequency increases, the power dissipation of",
     "o": [
      [
       "TTL increases and CMOS stays nearly constant",
       "The two families are exchanged: the constant one is TTL."
      ],
      [
       "CMOS increases and TTL stays nearly constant",
       "Correct. CMOS power is frequency dependent; TTL power is essentially constant."
      ],
      [
       "both families stays constant",
       "This is true for TTL only; the CMOS curve rises with frequency."
      ],
      [
       "both families decreases",
       "Neither family uses less power at a higher frequency."
      ]
     ],
     "a": 1
    },
    {
     "q": "The maximum number of load gate inputs that a gate can drive without affecting its specified operation is its",
     "o": [
      [
       "noise margin",
       "The noise margin is a voltage that measures noise immunity."
      ],
      [
       "speed-power product",
       "It is measured in picojoules and compares delay and power together."
      ],
      [
       "fan-out",
       "Correct. It is expressed in unit loads; for LS TTL it is 20."
      ],
      [
       "propagation delay",
       "It is the time between the input change and the output change."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which of the following logic families has the lowest power consumption?",
     "o": [
      [
       "TTL",
       "TTL is in the \"consume more power\" column of the comparison table (L9)."
      ],
      [
       "CMOS",
       "Correct. The comparison table says that CMOS consumes less power than TTL (L9). ECL and RTL are not in the lectures; both are bipolar families that draw current all the time ‡."
      ],
      [
       "ECL",
       "ECL is the fast bipolar family with the highest power use, not the lowest ‡."
      ],
      [
       "RTL",
       "RTL is an old bipolar family built with resistors, which waste power ‡."
      ]
     ],
     "a": 1,
     "src": "Exam 2024/25"
    },
    {
     "q": "TTL logic uses which type of transistor?",
     "o": [
      [
       "MOSFET",
       "The MOSFET is the switching element of CMOS circuits."
      ],
      [
       "JFET",
       "The JFET is another field effect transistor ‡; TTL is a bipolar technology."
      ],
      [
       "Bipolar Junction Transistor (BJT)",
       "Correct. TTL uses the bipolar junction transistor (L9, Comparison of TTL and CMOS)."
      ],
      [
       "Unijunction Transistor",
       "The unijunction transistor is not used to build logic gates ‡."
      ]
     ],
     "a": 2,
     "src": "Exam 2024/25"
    },
    {
     "q": "TTL uses field effect transistor.",
     "o": [
      [
       "True",
       "True swaps the two families: the field effect transistor is in the CMOS column of the comparison table (L9)."
      ],
      [
       "False",
       "Correct. TTL (transistor-transistor logic) uses the bipolar junction transistor. The field effect transistor is used by CMOS (L9, Comparison of TTL and CMOS)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Second term, Exam 2023/24 First term, first level, Exam 2022/23 Second term"
    },
    {
     "q": "TTL consumes less power than CMOS.",
     "o": [
      [
       "True",
       "True would exchange the two columns of the comparison table (L9)."
      ],
      [
       "False",
       "Correct. The comparison table says the opposite: TTL consumes more power, CMOS consumes less power (L9)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 Second term"
    },
    {
     "q": "TTL operates at faster speed than CMOS.",
     "o": [
      [
       "True",
       "True is against the comparison table of the course, which gives the faster speed to CMOS (L9)."
      ],
      [
       "False",
       "Correct. The comparison table of the lecture says: TTL operates at low speed, CMOS operates at faster speed (L9)."
      ]
     ],
     "a": 1,
     "src": "Exam 2023/24 First term, first level"
    },
    {
     "q": "Shift registers consist of arrangements of flip-flops",
     "o": [
      [
       "True",
       "Correct. It is the sentence of the slide: shift registers consist of arrangements of flip-flops and are important for the storage and transfer of data (L9, Shift registers)."
      ],
      [
       "False",
       "False has no support: each stage of a register is one flip-flop that stores one bit (L9; course book 5.3)."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, first level"
    },
    {
     "q": "The TTL is a:",
     "o": [
      [
       "Transistor Transistor Logic",
       "Correct. TTL stands for transistor-transistor logic; it uses multiple transistors to create logic gates (L9)."
      ],
      [
       "Transmit Transistor Logic",
       "The first T is transistor, not transmit: the name describes how the gate is built."
      ],
      [
       "Transistor Transfer Logic",
       "The second T is also transistor, not transfer; both letters mean the same word."
      ],
      [
       "Transfer Transistor Logic",
       "The first T is transistor, not transfer; nothing in the name is about moving data."
      ]
     ],
     "a": 0,
     "src": "Exam 2023/24 First term, first level"
    },
    {
     "q": "CMOS uses bipolar junction transistor.",
     "o": [
      [
       "True",
       "True swaps the two families: the bipolar junction transistor is in the TTL column of the table (L9)."
      ],
      [
       "False",
       "Correct. CMOS uses the field effect transistor (MOSFET). The bipolar junction transistor is used by TTL (L9, Comparison of TTL and CMOS)."
      ]
     ],
     "a": 1,
     "src": "Exam 2022/23 Summer course"
    },
    {
     "q": "CMOS consumes less power than TTL.",
     "o": [
      [
       "True",
       "Correct. The comparison table: TTL consumes more power, CMOS consumes less power (L9)."
      ],
      [
       "False",
       "False would make TTL the family with the lower consumption, the opposite of the table (L9)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Summer course"
    },
    {
     "q": "The CMOS is a:",
     "o": [
      [
       "Complete metal-oxide-semiconductor",
       "\"Complete\" is not the word: the C is for complementary, because two types of transistors work as a pair."
      ],
      [
       "Complete metal-oxide-source",
       "Both changed words are wrong here: C is complementary and S is semiconductor."
      ],
      [
       "Complementary metal-oxide-semiconductor",
       "Correct. CMOS stands for complementary metal-oxide-semiconductor; it uses pairs of transistors to create logic gates (L9, Integrated circuit technologies)."
      ],
      [
       "Complementary metal-oxide-source",
       "The S stands for semiconductor; source is only the name of one terminal of the MOSFET."
      ]
     ],
     "a": 2,
     "src": "Exam 2022/23 Summer course, Exam 2022/23 Second term"
    },
    {
     "q": "TTL consumes more power than CMOS.",
     "o": [
      [
       "True",
       "Correct. The comparison table says: TTL consumes more power, CMOS consumes less power (L9, Comparison of TTL and CMOS)."
      ],
      [
       "False",
       "False would make CMOS the bigger consumer, which is the opposite of the comparison table (L9)."
      ]
     ],
     "a": 0,
     "src": "Exam 2022/23 Second term"
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2024/2025",
   "meta": "Second term 2024/2025 · 2 hours · 60 marks · CS122 · 3 questions · Dr. Mona Lackousha, Dr. Nora Niazy",
   "note": "Transcribed word for word from clear photos of both pages (two different sets of photos of the same paper). No official key exists; every answer was solved from the lectures, the course book and Sheet 2, and checked by script. In MCQ 7 the paper prints 1010 three times (choices a, c, d) and in MCQ 8 it prints 00110111 twice (choices a and d): any of the identical choices is right. The clock figure is described in words.",
   "sections": [
    {
     "title": "Question 1 · A. True or False",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "tf",
       "q": "A combinational logic circuit has memory elements.",
       "a": 1,
       "why": "A combinational circuit consists of logic gates only and is memoryless (L6, Types of logic circuits).",
       "ow": [
        "Memory elements are the mark of the sequential circuit, such as a flip-flop, a register or a counter (L6).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A multiplexer selects one input from many and forwards it to the output.",
       "a": 0,
       "why": "A multiplexer is a combinational circuit which selects one of the many inputs to a single output (L7, Multiplexer).",
       "ow": [
        null,
        "The circuit that does the reverse, one line to many outputs, is the demultiplexer (L7)."
       ]
      },
      {
       "type": "tf",
       "q": "An intrusion detection and alarm system, is an application to use OR gate.",
       "a": 0,
       "why": "The room has two windows and a door, each with a sensor on one input of an OR gate. Any one of them opened gives a HIGH and starts the alarm (L3, OR gate, An application).",
       "ow": [
        null,
        "The system that needs all conditions together is the seat belt alarm, and that one uses the AND gate (L3, AND gate)."
       ]
      },
      {
       "type": "tf",
       "q": "A periodic wave repeats itself at a fixed interval.",
       "a": 0,
       "why": "A periodic pulse waveform repeats itself at a fixed interval, called the period T (L1, Waveform characteristics).",
       "ow": [
        null,
        "The waveform that does not repeat itself at fixed intervals is the nonperiodic one (L1, Waveform characteristics)."
       ]
      },
      {
       "type": "tf",
       "q": "In a decoder, only one output is active at a time for any valid input.",
       "a": 0,
       "why": "Each input code activates its own output: in the 2-to-4 table every row has exactly one 1 (L7, Decoder).",
       "ow": [
        null,
        "False would need two active outputs for one code, and no row of the 2-to-4 decoder table has that (L7)."
       ]
      },
      {
       "type": "tf",
       "q": "A full adder is not needed in the construction of a parallel adder.",
       "a": 1,
       "why": "Two or more full-adders are connected to form parallel binary adders, one for each bit position (L6, Parallel binary adders).",
       "ow": [
        "Without full adders the carry of one position could not be added to the next position (L6).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Parallel transmission requires only one wire to send all bits.",
       "a": 1,
       "why": "In parallel mode a group of bits is sent on separate lines at the same time, one line for each bit (L1, Data transfer).",
       "ow": [
        "One transmission line is the property of serial mode, which sends the bits one after another (L1, serial and parallel table).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "An edge-triggered D-flip-flop changes state whenever the D input changes.",
       "a": 1,
       "why": "Q changes only on the triggering edge of the clock. Between edges Q holds its previous value, whatever D does (L8, D flip-flop; course book 5.2).",
       "ow": [
        "D may change at any time while the clock is HIGH or LOW without affecting the output, so a change of D alone does nothing (course book 5.2).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Flip-flops are the basic building blocks of sequential circuits.",
       "a": 0,
       "why": "The course book: the flip-flop is a basic building block for counters, registers and other sequential control logic (L8; course book, printed p. 226).",
       "ow": [
        null,
        "Gates alone make combinational circuits; the memory that makes a circuit sequential comes from flip-flops and latches (L8)."
       ]
      },
      {
       "type": "tf",
       "q": "The output of a combinational logic circuit depends on previous inputs.",
       "a": 1,
       "why": "Its outputs at any time are determined by the current values of the inputs only (L6, Types of logic circuits).",
       "ow": [
        "Dependence on the past needs memory, and that is a sequential circuit (L6).",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 1 · B. Multiple choice",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "The Boolean expression A+AB simplifies to:",
       "o": [
        "AB",
        "A",
        "B",
        "A + B"
       ],
       "a": 1,
       "why": "Rule 10: A + AB = A(1 + B) = A . 1 = A (L4, Rules of Boolean algebra).",
       "ow": [
        "AB is only the second term. With A = 1, B = 0 the expression is 1 but AB is 0.",
        null,
        "B is wrong: with A = 1, B = 0 the expression is 1 but B is 0.",
        "A + B is the result of rule 11, A + A'B, not of A + AB."
       ]
      },
      {
       "type": "mcq",
       "q": "Which gate gives a HIGH output only when all inputs are LOW?",
       "o": [
        "AND",
        "OR",
        "NOR",
        "NAND"
       ],
       "a": 2,
       "why": "The NOR output is 1 only in the row where all inputs are 0; this is its negative-AND operation (L3, NOR gate).",
       "ow": [
        "AND gives HIGH only when all inputs are HIGH.",
        "OR gives LOW, not HIGH, when all inputs are LOW.",
        null,
        "NAND is HIGH with all inputs LOW, but also when only one input is LOW, so \"only\" fails."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the complement of the Boolean expression A + B?",
       "o": [
        "A'+B'",
        "A'B'",
        "A + B",
        "AB"
       ],
       "a": 1,
       "why": "DeMorgan's second theorem: (A + B)' = A' . B' (L4, DeMorgan's theorems).",
       "ow": [
        "A' + B' is the complement of the product AB, the first theorem.",
        null,
        "A + B is the expression itself, not its complement.",
        "AB only changes the operation and forgets to complement each variable."
       ]
      },
      {
       "type": "mcq",
       "q": "Which one of the following set of gates are best suited for parity checking and parity generation:",
       "o": [
        "AND, OR, NOT gates",
        "EX-OR gates",
        "NAND gates",
        "NOR gates"
       ],
       "a": 1,
       "why": "The sum of the bits (without carry) is 0 for an even number of 1s and 1 for an odd number, and the exclusive-OR gate does exactly this sum (L7, Parity generators/checkers).",
       "ow": [
        "AND, OR and NOT could build an XOR, but the direct gate for the sum of bits is the EX-OR.",
        null,
        "NAND is 0 only when all inputs are 1; it does not tell odd from even.",
        "NOR is 1 only when all inputs are 0; it does not tell odd from even."
       ]
      },
      {
       "type": "mcq",
       "q": "Which of the following logic families has the lowest power consumption?",
       "o": [
        "TTL",
        "CMOS",
        "ECL",
        "RTL"
       ],
       "a": 1,
       "why": "The comparison table says that CMOS consumes less power than TTL (L9). ECL and RTL are not in the lectures; both are bipolar families that draw current all the time ‡.",
       "ow": [
        "TTL is in the \"consume more power\" column of the comparison table (L9).",
        null,
        "ECL is the fast bipolar family with the highest power use, not the lowest ‡.",
        "RTL is an old bipolar family built with resistors, which waste power ‡."
       ]
      },
      {
       "type": "mcq",
       "q": "How many bits are used to represent a single decimal digit in BCD?",
       "o": [
        "2",
        "4",
        "8",
        "10"
       ],
       "a": 1,
       "why": "In BCD each decimal digit is represented by a 4-bit group, from 0000 for zero to 1001 for nine (L2, BCD).",
       "ow": [
        "Two bits give only four codes, not enough for ten digits.",
        null,
        "Eight bits hold two BCD digits, for example 85 = 1000 0101.",
        "Ten is the number of digits (0 to 9), not the number of bits."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the 2's complement of decimal number (-6) using 4-bit binary?",
       "o": [
        "1010",
        "1011",
        "1010",
        "1010"
       ],
       "a": 0,
       "why": "+6 = 0110. Invert: 1001. Add 1: 1010. Check: -8 + 2 = -6 (L2, 2's complement). The paper prints 1010 three times (a, c, d), so all three are the right value.",
       "ow": [
        null,
        "1011 is -8 + 2 + 1 = -5: one step too far when adding 1 to the inverted bits.",
        "The same value 1010 as choice (a): it is right too, a repeated choice in the paper.",
        "The same value 1010 as choice (a): it is right too, a repeated choice in the paper."
       ]
      },
      {
       "type": "mcq",
       "q": "What is the BCD representation of the decimal number 37?",
       "o": [
        "00110111",
        "10010111",
        "01101111",
        "00110111"
       ],
       "a": 0,
       "why": "Each digit gets four bits: 3 = 0011 and 7 = 0111, so 37 = 0011 0111 (L2, BCD). The paper prints this value twice (a and d).",
       "ow": [
        null,
        "1001 0111 is the BCD code of 97, because 1001 is 9.",
        "0110 1111 is not valid BCD: 1111 (15) is one of the unused states.",
        "The same value 00110111 as choice (a): it is right too, a repeated choice in the paper."
       ]
      },
      {
       "type": "mcq",
       "q": "Serial transmission uses _______ communication lines.",
       "o": [
        "Multiple",
        "One",
        "Two",
        "Four"
       ],
       "a": 1,
       "why": "In serial mode one transmission line is required, because the bits are sent one by one (L1, serial and parallel table).",
       "ow": [
        "Multiple lines belong to parallel mode, one line for each bit.",
        null,
        "Two is not the rule of the lecture: the data bits share a single line.",
        "Four lines would send four bits at a time, which is a parallel idea."
       ]
      },
      {
       "type": "mcq",
       "q": "TTL logic uses which type of transistor?",
       "o": [
        "MOSFET",
        "JFET",
        "Bipolar Junction Transistor (BJT)",
        "Unijunction Transistor"
       ],
       "a": 2,
       "why": "TTL uses the bipolar junction transistor (L9, Comparison of TTL and CMOS).",
       "ow": [
        "The MOSFET is the switching element of CMOS circuits.",
        "The JFET is another field effect transistor ‡; TTL is a bipolar technology.",
        null,
        "The unijunction transistor is not used to build logic gates ‡."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks (10 each)",
     "items": [
      {
       "type": "written",
       "q": "1. A majority circuit is a combinational circuit whose output is equal to 1 if the input variables have more 1's than 0's. The output is 0 otherwise. Design a 3-input majority circuit by finding the circuit's truth table, Boolean equation, K-map optimization, and a logic diagram.",
       "ans": "<b>1. Truth table</b> (output 1 when two or three inputs are 1):<pre>A B C | Y\n0 0 0 | 0\n0 0 1 | 0\n0 1 0 | 0\n0 1 1 | 1\n1 0 0 | 0\n1 0 1 | 1\n1 1 0 | 1\n1 1 1 | 1</pre><b>2. Boolean equation</b> from the rows with 1: Y = A'BC + AB'C + ABC' + ABC = Σ(3, 5, 6, 7)<br><b>3. K-map:</b><pre>A\\BC  00  01  11  10\n0     0   0   1   0\n1     0   1   1   1</pre>Three groups of two 1s, all sharing the cell ABC:<br>cells 3 and 7 (A changes): BC<br>cells 5 and 7 (B changes): AC<br>cells 6 and 7 (C changes): AB<br><b>Y = AB + AC + BC</b><br><b>4. Logic diagram:</b> three 2-input AND gates (A,B), (A,C) and (B,C); their three outputs go into one 3-input OR gate, whose output is Y.<br>(L5, voting machine)"
      },
      {
       "type": "written",
       "q": "2. Construct a 4-to-16-line decoder using 2-to-4-line decoders with enable and other gates.",
       "ans": "Use five 2-to-4 decoders (Sheet 2, Q2). Let the inputs be A (MSB), B, C, D and the outputs D0 to D15.<br><b>Selecting decoder:</b> inputs A and B, enable E = 1. Its four outputs choose which group of four outputs works.<br><b>Four output decoders:</b> all take C and D as inputs. The enable of each one is an output of the selecting decoder:<pre>A B | enabled | outputs\n0 0 | dec. 0  | D0  to D3\n0 1 | dec. 1  | D4  to D7\n1 0 | dec. 2  | D8  to D11\n1 1 | dec. 3  | D12 to D15</pre>Inside the enabled decoder, C and D choose one of its four outputs. Example: ABCD = 1001. AB = 10 enables decoder 2, CD = 01 chooses its second output: D9 = 1 and all the others are 0.<br><b>With \"other gates\":</b> the selecting decoder can be replaced by two inverters and four AND gates that make A'B', A'B, AB' and AB, the four enables. That is the same circuit, since a 2-to-4 decoder is made of these gates (L7, Decoder)."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks (15 + 5)",
     "items": [
      {
       "type": "written",
       "q": "1. The shown \"CLOCK\" signal is connected in common to three different, flip-flops:<br>• D flip flop: The \"A\" signal is connected to the \"D\" input.<br>• T flip flop: The \"A\" signal is connected to the \"T\" input.<br>• JK flip flop: \"A\" is connected to the \"J\" input, and “B” is connected to the K input.<br>Draw the output of each one of the flip flops.<br>[Figure in words: the clock has five equal pulses, rising edges 1 to 5. A goes HIGH just after edge 1 and goes LOW after the end of pulse 2, before edge 3. B is HIGH for a short time around edge 2, then LOW, and HIGH again from just before edge 4 until just before edge 5.]",
       "ans": "The flip-flops are positive edge-triggered, so read A and B only at the five rising edges. Assume all outputs start at 0 (L8; Sheet 2, Q3).<pre>edge  A B | D-FF T-FF JK-FF\nstart     |  0    0    0\n  1   0 0 |  0    0    0\n  2   1 1 |  1    1    1\n  3   0 0 |  0    1    1\n  4   0 1 |  0    1    0\n  5   0 0 |  0    1    0</pre><b>D flip-flop</b> (Q = D at the edge): Q goes HIGH at edge 2 and LOW at edge 3.<br><b>T flip-flop</b> (‡ T = 1 toggles, T = 0 holds): it toggles only at edge 2, so Q goes HIGH at edge 2 and stays HIGH.<br><b>JK flip-flop:</b> edge 1: J=K=0, no change. Edge 2: J=K=1, toggle, 0 becomes 1. Edge 3: no change. Edge 4: J=0, K=1, reset to 0. Edge 5: no change. So Q is HIGH from edge 2 to edge 4.<br>Between the edges nothing changes, even when A or B moves. Draw the three outputs under the clock with these changes exactly on the rising edges."
      },
      {
       "type": "written",
       "q": "2. Construct D flip flop using JK flip flop.",
       "ans": "Find J and K that make Q take the value of D at the clock edge.<pre>D Q | Q next | J K\n0 0 |   0    | 0 X\n0 1 |   0    | X 1\n1 0 |   1    | 1 X\n1 1 |   1    | X 0</pre>From the table (X = don't care): <b>J = D</b> and <b>K = D'</b>.<br><b>Circuit:</b> connect D directly to J, and connect D through one inverter to K. The clock goes to the clock input of the JK flip-flop.<br><b>Check:</b> D = 1 gives J = 1, K = 0: set, Q = 1. D = 0 gives J = 0, K = 1: reset, Q = 0. So Q = D after every active edge, and the cases J = K = 0 and J = K = 1 never happen (L8; Sheet 2, Q5)."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 · Second term",
   "meta": "Second term 2023/2024 · 2 hours · 60 marks · CS122 · 3 questions · Dr. Mona Lackousha, Dr. Nora Niazy",
   "note": "Transcribed word for word from two copies of the same paper: a clean scan and two photos with a student's pencil marks (the marks are not a key and were not used). No official key exists. The paper draws a bar for the complement; here it is written with a prime, B'. Choices such as \"Both answers (b) and (c)\" are written with their contents. The S-R waveform in Question 2 was measured on both copies; the paper does not say which clock edge the flip-flop uses, so both cases are solved.",
   "sections": [
    {
     "title": "Question 1 · A. True or False",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "Sampling Rate is the number of samples taken from an analog signal per second.",
       "a": 0,
       "why": "It is the definition on the slide, word for word (L1, Digital and analog quantities).",
       "ow": [
        null,
        "Do not mix it with sampling resolution, which is the number of bits representing each sample (L1)."
       ]
      },
      {
       "type": "tf",
       "q": "A certain system contains two identical circuits operating in parallel, the XNOR gate is used to indicate the failure in one of the circuits.",
       "a": 1,
       "why": "The lecture solves it with an XOR gate: when one circuit fails the two outputs are at opposite levels, and the XOR gives a HIGH that indicates the failure (L3, XOR gate example).",
       "ow": [
        "With an XNOR a failure gives a LOW, and the HIGH means that both circuits agree; the answer of the lecture is the XOR gate (L3).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A nonperiodic pulse waveform, does not repeat itself at fixed intervals.",
       "a": 0,
       "why": "The slide says the same: it does not repeat itself at fixed intervals and may be composed of pulses of different widths or different time intervals (L1).",
       "ow": [
        null,
        "The waveform that repeats itself at a fixed interval is the periodic one (L1)."
       ]
      },
      {
       "type": "tf",
       "q": "TTL uses field effect transistor.",
       "a": 1,
       "why": "TTL (transistor-transistor logic) uses the bipolar junction transistor. The field effect transistor is used by CMOS (L9, Comparison of TTL and CMOS).",
       "ow": [
        "True swaps the two families: the field effect transistor is in the CMOS column of the comparison table (L9).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "DeMorgan’s first theorem is stated, the complement of a product of variables is equal to the sum of the complements of the variables.",
       "a": 0,
       "why": "This is DeMorgan's first theorem: (XY)' = X' + Y' (L4, DeMorgan's theorems; course book, Chapter 3 exercises).",
       "ow": [
        null,
        "False has no support: the sentence is the first theorem itself, (XY)' = X' + Y' (L4)."
       ]
      },
      {
       "type": "tf",
       "q": "TTL consumes less power than CMOS.",
       "a": 1,
       "why": "The comparison table says the opposite: TTL consumes more power, CMOS consumes less power (L9).",
       "ow": [
        "True would exchange the two columns of the comparison table (L9).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "A level-triggered D-Latch, output changes on rising edge of CLK.",
       "a": 1,
       "why": "The latch follows the level: while CLK = 1 the output follows D, and it holds while CLK = 0. Changing only on the rising edge is the D flip-flop (L8).",
       "ow": [
        "The rising edge belongs to the edge-triggered D flip-flop; a level-triggered device can change during the whole time that CLK = 1 (L8).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "In Sequential logic circuit, Outputs determined by previous output and current values of inputs.",
       "a": 0,
       "why": "This is the definition on the slide: a sequential circuit has memory, so its outputs depend on the previous output and on the current inputs (L6, Types of logic circuits; L8).",
       "ow": [
        null,
        "The circuit whose outputs depend only on the current inputs is the combinational one, which is memoryless (L6, Types of logic circuits)."
       ]
      },
      {
       "type": "tf",
       "q": "D flip-flop called edge-triggered.",
       "a": 0,
       "why": "Q changes only on the rising (or falling) edge of CLK, so it is called positive or negative edge-triggered (L8, D flip-flop).",
       "ow": [
        null,
        "The one that is not edge-triggered is the D latch, which is controlled by the clock level (L8)."
       ]
      },
      {
       "type": "tf",
       "q": "Parallel transmission is used over long distances and serial transmission over short distances.",
       "a": 1,
       "why": "It is the reverse: parallel over short distances and serial over long distances, where the extra lines would be too expensive (L1, Data transfer).",
       "ow": [
        "Long parallel links need many lines for the whole distance, which costs too much (L1).",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 1 · B. Multiple choice",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The total time required to transfer the eight bits contained in the parallel transmission, since the frequency of the clock is 100kHZ, is:",
       "o": [
        "10 ms",
        "80 µs",
        "10 µs",
        "80 ms"
       ],
       "a": 2,
       "why": "In parallel all eight bits go together on separate lines, so the transfer takes one period: T = 1/(100 kHz) = 10 µs (L1, Data transfer example, part b).",
       "ow": [
        "10 ms is a wrong unit: 1/(100 kHz) = 10 microseconds, not milliseconds.",
        "80 µs is the serial time, eight bits one after the other (8 × 10 µs).",
        null,
        "80 ms is the serial number with a wrong unit; it fits neither way of transfer."
       ]
      },
      {
       "type": "mcq",
       "q": "In a certain digital waveform, the period is five times the pulse width. The duty cycle is:",
       "o": [
        "25%",
        "50%",
        "20%",
        "100%"
       ],
       "a": 2,
       "why": "Duty cycle = (tw / T) × 100%. Here T = 5 tw, so (1/5) × 100% = 20% (L1, Digital waveforms).",
       "ow": [
        "25% would need a period of four times the pulse width, not five.",
        "50% would need a period of only twice the pulse width.",
        null,
        "100% would mean that the signal is always HIGH, with no pulse at all."
       ]
      },
      {
       "type": "mcq",
       "q": "The BCD equivalent of decimal number 795 is:",
       "o": [
        "0111 1001 0101",
        "0110 1101 0101",
        "1100 1001 0001",
        "1001 1001 1110"
       ],
       "a": 0,
       "why": "Digit by digit: 7 = 0111, 9 = 1001, 5 = 0101 (L2, BCD).",
       "ow": [
        null,
        "0110 is 6, not 7, and 1101 (13) is not a valid BCD code.",
        "1100 (12) is not a valid BCD code, and the last digit 0001 is 1, not 5.",
        "1001 is 9, not 7, and 1110 (14) is not a valid BCD code."
       ]
      },
      {
       "type": "mcq",
       "q": "A parity check usually can detect:",
       "o": [
        "1 bit error",
        "2 bit error",
        "8 bit error",
        "Any bit error"
       ],
       "a": 0,
       "why": "A parity bit provides for the detection of a single bit error only and cannot check for two errors in a group (L2, Error detecting code).",
       "ow": [
        null,
        "Two errors change the count of 1s by an even number, so the parity still looks right.",
        "Eight errors also keep the parity the same, so they are not detected.",
        "Any error is too much: every even number of errors passes unseen."
       ]
      },
      {
       "type": "mcq",
       "q": "In Adder-Subtractor, to subtract we put the initial carry ( C ) is equal to:",
       "o": [
        "1",
        "0",
        "complement of C",
        "Both 0 and complement of C"
       ],
       "a": 0,
       "why": "A - B = A + (-B), and -B in 2's complement is the inverted B plus 1. The XOR gates invert B and the initial carry of 1 (M = 1) adds the 1 (L6, Subtractor and Adder-Subtractor).",
       "ow": [
        null,
        "With 0 the circuit adds: the XOR gates pass B unchanged, and no 1 is added.",
        "The initial carry is a fixed control value M, not the inverse of another carry.",
        "0 is the case of addition, so a choice that contains 0 cannot be right for subtraction."
       ]
      },
      {
       "type": "mcq",
       "q": "If an encoder has n number of output lines, it can have……. Number of input lines.",
       "o": [
        "2<sup>n</sup>",
        "2<sup>n+1</sup>",
        "2<sup>n-1</sup>",
        "2<sup>n+2</sup>"
       ],
       "a": 0,
       "why": "The encoder is the reverse of the decoder, which has n inputs and up to 2<sup>n</sup> outputs. n output bits can make 2<sup>n</sup> different codes, so up to 2<sup>n</sup> input lines (L7, Decoder and Encoder).",
       "ow": [
        null,
        "n bits cannot give twice as many codes: 2<sup>n+1</sup> codes need n + 1 output lines.",
        "2<sup>n-1</sup> uses only half of the codes that n output lines can make.",
        "2<sup>n+2</sup> codes would need n + 2 output lines."
       ]
      },
      {
       "type": "mcq",
       "q": "A 6-bit parallel adder can add:",
       "o": [
        "Two 3-bit binary numbers",
        "6-bit in sequence",
        "6 bits at a time",
        "Two 6-bit binary numbers"
       ],
       "a": 3,
       "why": "A parallel adder uses one full adder for each bit position, so 6 full adders add two 6-bit binary numbers (L6, Parallel binary adders).",
       "ow": [
        "Two 3-bit numbers need only a 3-bit adder, three full adders.",
        "Adding bits in sequence would be a serial operation; here all positions are added in parallel.",
        "It takes 12 input bits at a time, six from each number, not 6.",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "Which one of the following set of gates are best suited for parity checking and parity generation:",
       "o": [
        "AND, OR, NOT gates",
        "EX-OR gates",
        "NAND gates",
        "NOR gates"
       ],
       "a": 1,
       "why": "The sum of the bits (without carry) is 0 for an even number of 1s and 1 for an odd number, and the exclusive-OR gate does exactly this sum (L7, Parity generators/checkers).",
       "ow": [
        "AND, OR and NOT could build an XOR, but the direct gate for the sum of bits is the EX-OR.",
        null,
        "NAND is 0 only when all inputs are 1; it does not tell odd from even.",
        "NOR is 1 only when all inputs are 0; it does not tell odd from even."
       ]
      },
      {
       "type": "mcq",
       "q": "Data distributors are basically the same as:",
       "o": [
        "Decoders",
        "Demultiplexers",
        "Multiplexers",
        "Encoders"
       ],
       "a": 1,
       "why": "The demultiplexer takes data from one line and distributes it to a given number of output lines; for this reason it is also known as a data distributor (L7, Demultiplexer).",
       "ow": [
        "A decoder detects a code on its inputs and activates the matching output; it does not carry a data line.",
        null,
        "A multiplexer does the opposite: it selects one of many inputs, so it is a data selector.",
        "An encoder converts an active input, such as a decimal digit, to a coded output such as BCD."
       ]
      },
      {
       "type": "mcq",
       "q": "The values of A, B, C and D that make the sum term A + B' + C + D' equal to 0:",
       "o": [
        "A=1, B=1, C=0, D=1",
        "A=1, B=1, C=0, D=0",
        "A=0, B=1, C=1, D=1",
        "A=0, B=1, C=0, D=1"
       ],
       "a": 3,
       "why": "A sum term is 0 only if every literal is 0: A = 0, B' = 0 so B = 1, C = 0, D' = 0 so D = 1 (L4, sum term example).",
       "ow": [
        "A = 1 makes the first literal 1, so the sum is 1.",
        "A = 1 makes the first literal 1, and D = 0 makes D' = 1, so the sum is 1.",
        "C = 1 makes the third literal 1, so the sum is 1.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks (15 + 5)",
     "items": [
      {
       "type": "written",
       "q": "1. A combinational circuit that is able to compare two numbers. Every number is 2 bits. Thus, the inputs are X<sub>1</sub> X<sub>0</sub> representing the first number and Y<sub>1</sub> Y<sub>0</sub> representing the second number. A circuit produces 1 when number X is greater than or equal to number Y. Design circuit by finding the circuit's truth table, Boolean equation using K-map optimization, and a logic diagram.",
       "ans": "F = 1 when X ≥ Y.<br><b>1. Truth table:</b><pre>X1 X0 Y1 Y0 | F\n0  0  0  0  | 1\n0  0  0  1  | 0\n0  0  1  0  | 0\n0  0  1  1  | 0\n0  1  0  0  | 1\n0  1  0  1  | 1\n0  1  1  0  | 0\n0  1  1  1  | 0\n1  0  0  0  | 1\n1  0  0  1  | 1\n1  0  1  0  | 1\n1  0  1  1  | 0\n1  1  0  0  | 1\n1  1  0  1  | 1\n1  1  1  0  | 1\n1  1  1  1  | 1</pre>F = Σ(0, 4, 5, 8, 9, 10, 12, 13, 14, 15)<br><b>2. K-map:</b><pre>X\\Y   00  01  11  10\n00    1   0   0   0\n01    1   1   0   0\n11    1   1   1   1\n10    1   1   0   1</pre>(rows X1X0, columns Y1Y0). Five groups of four 1s:<br>column 00: Y1'Y0'<br>row 11: X1X0<br>rows 11, 10 with columns 00, 01: X1Y1'<br>rows 01, 11 with columns 00, 01: X0Y1'<br>rows 11, 10 with columns 00, 10 (wrap-around): X1Y0'<br><b>3. F = Y1'Y0' + X1X0 + X1Y1' + X0Y1' + X1Y0'</b><br><b>4. Logic diagram:</b> two inverters for Y1 and Y0, five 2-input AND gates and one 5-input OR gate.<br><b>Check:</b> X = 10, Y = 11 (2 against 3): all five terms are 0, so F = 0. X = 10, Y = 10: X1Y0' = 1, so F = 1.<br>(L5, K-map; L6, Comparators)"
      },
      {
       "type": "written",
       "q": "2. Determine the output states for this S-R flip-flop, given the pulse inputs shown: (C is CLK)<br>[Figure in words: C has eight equal pulses. S is HIGH in three periods: from the middle of pulse 1 until just after pulse 2; from the rise of pulse 4 (the two lines are drawn at the same instant) until just after pulse 5; and from the rise of pulse 7 (same instant) to the end. R is HIGH in three periods: from just before the rise of pulse 2 until the middle of pulse 2; from the rise of pulse 3 (same instant) until the middle of pulse 4; and from just after pulse 5 until just before pulse 7.]",
       "ans": "Use the S-R table at each active clock edge: 00 no change, 01 reset (Q = 0), 10 set (Q = 1), 11 invalid (L8, SR flip-flop). Start with Q = 0.<br><b>Rising edge, the flip-flop of the lecture:</b><pre>edge S R | Q\n 1   0 0 | 0 (no change)\n 2   1 1 | invalid\n 3   0 1 | 0 (reset)\n 4   1 1 | invalid\n 5   1 0 | 1 (set)\n 6   0 1 | 0 (reset)\n 7   1 0 | 1 (set)\n 8   1 0 | 1 (stays set)</pre>At edges 2 and 4 both inputs are 1, so the state is indeterminate until the reset at edge 3 and the set at edge 5.<br><b>Careful:</b> in the drawing R rises exactly at edge 3, and S rises exactly at edges 4 and 7. The table reads the new value (1) at these edges. A real flip-flop reads the value just before the edge ‡; then edge 3 is 00 (no change, still indeterminate), edge 4 is 01 (reset, Q = 0), edge 7 is 00 (Q stays 0) and edge 8 sets Q = 1. Edges 1, 2, 5, 6 and 8 have the same inputs in both readings.<br><b>Falling edge (bubble on the clock input):</b><pre>edge S R | Q\n 1   1 0 | 1 (set)\n 2   1 0 | 1\n 3   0 1 | 0 (reset)\n 4   1 0 | 1 (set)\n 5   1 0 | 1\n 6   0 1 | 0 (reset)\n 7   1 0 | 1 (set)\n 8   1 0 | 1</pre>The paper does not draw the flip-flop symbol. Write your assumption first (\"positive edge-triggered\") and mark the invalid edges clearly. On the falling edge nothing is doubtful: S = R = 1 never happens and no input changes exactly at an edge. In both cases Q changes only at the clock edges."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks (10 each)",
     "items": [
      {
       "type": "written",
       "q": "1. Implement the following Boolean function with a multiplexer 4:1:<br>F(A, B, C, D) = Σ(0, 2, 5, 8, 10, 14)",
       "ans": "Four variables with a 4:1 MUX: connect A and B to the select lines (S1 = A, S0 = B) and find each data input as a function of C and D.<pre>A B | minterms | in F  | input\n0 0 | 0 - 3    | 0, 2  | D0 = D'\n0 1 | 4 - 7    | 5     | D1 = C'D\n1 0 | 8 - 11   | 8, 10 | D2 = D'\n1 1 | 12 - 15  | 14    | D3 = CD'</pre>How each input is found:<br>AB = 00: F = 1 for CD = 00 and 10, so D0 = D'.<br>AB = 01: F = 1 only for CD = 01, so D1 = C'D.<br>AB = 10: F = 1 for CD = 00 and 10, so D2 = D'.<br>AB = 11: F = 1 only for CD = 10, so D3 = CD'.<br><b>Circuit:</b> two inverters give C' and D'. D' goes to D0 and D2. One AND gate makes C'D for D1, another makes CD' for D3. A and B go to S1 and S0, and the MUX output is F.<br><b>Check:</b> F = A'B'D' + A'BC'D + AB'D' + ABCD', which is 1 exactly for 0, 2, 5, 8, 10, 14 (L7, 4:1 Mux)."
      },
      {
       "type": "written",
       "q": "2. Implement a full adder using decoder and other gates.",
       "ans": "Inputs A, B, Cin: three inputs need a 3-to-8 decoder (Sheet 2, Q1).<br>From the full-adder table:<pre>A B Cin | S Cout | minterm\n0 0 0   | 0  0   | 0\n0 0 1   | 1  0   | 1\n0 1 0   | 1  0   | 2\n0 1 1   | 0  1   | 3\n1 0 0   | 1  0   | 4\n1 0 1   | 0  1   | 5\n1 1 0   | 0  1   | 6\n1 1 1   | 1  1   | 7</pre><b>S = Σ(1, 2, 4, 7)</b><br><b>Cout = Σ(3, 5, 6, 7)</b><br><b>Circuit:</b> connect A (MSB), B and Cin (LSB) to the decoder inputs. Each decoder output is one minterm.<br>First 4-input OR gate: outputs 1, 2, 4 and 7, gives S.<br>Second 4-input OR gate: outputs 3, 5, 6 and 7, gives Cout.<br>Output 0 is not used. If the decoder has an enable input, connect it to 1 (L6, Full-adder; L7, Decoder)."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 · First term, first level",
   "meta": "First term 2023/2024 · 2 hours · 60 marks · CS202 · first level · 3 questions · Dr. Mona Lackousha, Dr. Nora Niazy",
   "note": "Transcribed word for word from two clear photos. No official key exists; the photographed copy has a student's answers, which are not a key and are wrong in places: item 7 of the multiple choice was marked \"Four 2-bit binary numbers\" and item 9 \"Decoders\". The paper draws a bar for the complement; here it is written with a prime, X'. \"Both answers (b) and (c)\" is written with its contents.",
   "sections": [
    {
     "title": "Question 1 · A. True or False",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "A decoder is a digital circuit that detects the presence of a specified combination of bits (code) on its inputs by a specified output level.",
       "a": 0,
       "why": "It is the definition on the slide: it detects a specified combination of bits (code) on its inputs and indicates its presence by a specified output level (L7, Decoder).",
       "ow": [
        null,
        "False would fit an encoder definition, which converts an active input to a coded output; this sentence is the decoder (L7)."
       ]
      },
      {
       "type": "tf",
       "q": "An intrusion detection and alarm system are an application to use AND gate.",
       "a": 1,
       "why": "One open window or door is enough to start the alarm, so the system uses an OR gate (L3, OR gate, An application).",
       "ow": [
        "The alarm that uses an AND gate is the seat belt alarm: ignition on, belt unbuckled and timer running, all together (L3).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Programmable logic devices can be programmed to perform specified logic functions.",
       "a": 0,
       "why": "The course book says exactly this: they can be programmed to perform specified logic functions by the manufacturer or by the user (L1; course book 1.3).",
       "ow": [
        null,
        "The devices whose functions cannot be altered are the fixed-function logic devices, not the programmable ones (course book, Key terms of Chapter 1)."
       ]
      },
      {
       "type": "tf",
       "q": "TTL uses field effect transistor.",
       "a": 1,
       "why": "TTL (transistor-transistor logic) uses the bipolar junction transistor. The field effect transistor is used by CMOS (L9, Comparison of TTL and CMOS).",
       "ow": [
        "True swaps the two families: the field effect transistor is in the CMOS column of the comparison table (L9).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "The quality of an analog file depends of the sampling rate and sampling resolution.",
       "a": 0,
       "why": "It is the sentence of the slide, word for word: quality depends on the sampling rate and the sampling resolution (L1, Digital and analog quantities).",
       "ow": [
        null,
        "False would ignore the slide: a higher sampling rate gives a higher quality of the audio signal, and more bits per sample describe it better (L1)."
       ]
      },
      {
       "type": "tf",
       "q": "TTL operates at faster speed than CMOS.",
       "a": 1,
       "why": "The comparison table of the lecture says: TTL operates at low speed, CMOS operates at faster speed (L9).",
       "ow": [
        "True is against the comparison table of the course, which gives the faster speed to CMOS (L9).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "An edge-triggered D-Latch changes state whenever the D input changes.",
       "a": 1,
       "why": "A latch is not edge-triggered: the D latch is controlled by the clock level (transparent when CLK = 1, holding when CLK = 0). And with CLK = 0 a change of D does not reach Q (L8, D latch).",
       "ow": [
        "Even a real D latch follows D only while CLK = 1, never \"whenever D changes\", and the name edge-triggered belongs to the D flip-flop (L8, D flip-flop).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "In Sequential logic circuit, Outputs determined by previous output and current values of inputs.",
       "a": 0,
       "why": "This is the definition on the slide: a sequential circuit has memory, so its outputs depend on the previous output and on the current inputs (L6, Types of logic circuits; L8).",
       "ow": [
        null,
        "The circuit whose outputs depend only on the current inputs is the combinational one, which is memoryless (L6, Types of logic circuits)."
       ]
      },
      {
       "type": "tf",
       "q": "An analog signal is a signal that represents data as a sequence of discrete values.",
       "a": 1,
       "why": "This is the definition of a digital signal. An analog quantity has continuous values (L1, Digital and analog quantities).",
       "ow": [
        "A sequence of discrete values is digital; analog values change over a continuous range, like temperature (L1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Shift registers consist of arrangements of flip-flops",
       "a": 0,
       "why": "It is the sentence of the slide: shift registers consist of arrangements of flip-flops and are important for the storage and transfer of data (L9, Shift registers).",
       "ow": [
        null,
        "False has no support: each stage of a register is one flip-flop that stores one bit (L9; course book 5.3)."
       ]
      }
     ]
    },
    {
     "title": "Question 1 · B. Multiple choice",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The total time required to transfer the eight bits contained in the serial transmission, since the frequency of the clock is 100kHZ, is:",
       "o": [
        "10 ms",
        "80 µs",
        "10 µs",
        "80 ms"
       ],
       "a": 1,
       "why": "T = 1/f = 1/(100 kHz) = 10 µs for each bit. Serial transfer sends one bit at a time: 8 × 10 µs = 80 µs (L1, Data transfer example).",
       "ow": [
        "10 ms is a wrong unit: 1/(100 kHz) is 10 microseconds, and that is the time of one bit only.",
        null,
        "10 µs is the time of a single bit, or of a parallel transfer of all eight bits together.",
        "80 ms has the right number with the wrong unit: the period is in microseconds, not milliseconds."
       ]
      },
      {
       "type": "mcq",
       "q": "In a certain digital waveform, the period is four times the pulse width. The duty cycle is",
       "o": [
        "25%",
        "50%",
        "75%",
        "100%"
       ],
       "a": 0,
       "why": "Duty cycle = (tw / T) × 100%. Here T = 4 tw, so (1/4) × 100% = 25% (L1, Digital waveforms).",
       "ow": [
        null,
        "50% would need a period of only twice the pulse width, a square wave.",
        "75% is the LOW part of this wave (3 of the 4 parts), not the HIGH part.",
        "100% would mean that the signal is always HIGH, with no pulse at all."
       ]
      },
      {
       "type": "mcq",
       "q": "The TTL is a:",
       "o": [
        "Transistor Transistor Logic",
        "Transmit Transistor Logic",
        "Transistor Transfer Logic",
        "Transfer Transistor Logic"
       ],
       "a": 0,
       "why": "TTL stands for transistor-transistor logic; it uses multiple transistors to create logic gates (L9).",
       "ow": [
        null,
        "The first T is transistor, not transmit: the name describes how the gate is built.",
        "The second T is also transistor, not transfer; both letters mean the same word.",
        "The first T is transistor, not transfer; nothing in the name is about moving data."
       ]
      },
      {
       "type": "mcq",
       "q": "Examples of combinational logic circuit:",
       "o": [
        "Half Adder, MUX, Decoder, Encoder",
        "Half Adder, Full Adder, MUX, Register",
        "Half Adder, counter, MUX, Decoder",
        "Flip-flop, Full Adder, MUX"
       ],
       "a": 0,
       "why": "All four are on the slide of combinational examples: they consist of gates only and have no memory (L6, Types of logic circuits).",
       "ow": [
        null,
        "The register is built from flip-flops, so it has memory and is sequential (L6).",
        "The counter has memory (it remembers its count), so it is sequential (L6).",
        "The flip-flop is the memory element itself, a sequential example (L6)."
       ]
      },
      {
       "type": "mcq",
       "q": "A D flip-flop changes its state during the…..",
       "o": [
        "Complete operational cycle",
        "Rising edge of the clock pulse",
        "During clock level is 1",
        "Both the rising edge of the clock pulse and during clock level is 1"
       ],
       "a": 1,
       "why": "The D flip-flop samples D on the rising edge of CLK, and Q changes only on the rising edge (L8, D flip-flop).",
       "ow": [
        "During the whole cycle Q holds its value; it can change only at the one edge.",
        null,
        "Changing while the clock level is 1 is the behaviour of the D latch (transparent), not of the flip-flop.",
        "The level part is the D latch. The flip-flop reacts to the edge only, so this combined choice is wrong."
       ]
      },
      {
       "type": "mcq",
       "q": "The truth table for an S-R Latch has how many VALID states?",
       "o": [
        "1",
        "2",
        "3",
        "4"
       ],
       "a": 2,
       "why": "Set (S=1, R=0), Reset (S=0, R=1) and memory (S=0, R=0) are valid. S=R=1 is the invalid state, because Q and its complement would be equal (L8, SR latch).",
       "ow": [
        "One would leave out two of the three working cases: set, reset and no change.",
        "Two counts only set and reset, and forgets the memory case S=R=0, which is valid.",
        null,
        "Four is the number of rows, but the row S=R=1 is invalid."
       ]
      },
      {
       "type": "mcq",
       "q": "A 4-bit parallel adder can add:",
       "o": [
        "Four 2-bit binary numbers",
        "Two 4-bit binary numbers",
        "Three bits at a time",
        "Three bits in sequence"
       ],
       "a": 1,
       "why": "A parallel adder uses one full adder for each bit position, so 4 full adders add two 4-bit binary numbers (L6, Parallel binary adders).",
       "ow": [
        "It adds two numbers, not four; the 4 is the number of bits in each number.",
        null,
        "Adding three bits at a time is the job of one full adder (A, B and input carry).",
        "Adding bit after bit would be a serial operation; here all positions are added in parallel."
       ]
      },
      {
       "type": "mcq",
       "q": "J-K flip-flop is RESET when:",
       "o": [
        "j=0, k=0",
        "j=0, k=1",
        "j=1, k=0",
        "j=1, k=1"
       ],
       "a": 1,
       "why": "With J = 0 and K = 1 the Q output goes LOW on the triggering edge: the flip-flop is RESET (L8, JK flip-flop table).",
       "ow": [
        "J = K = 0 is the no-change case: Q keeps its previous value.",
        null,
        "J = 1, K = 0 is SET: Q goes HIGH on the clock edge.",
        "J = K = 1 is the toggle mode: Q changes to its complement, which is not always 0."
       ]
      },
      {
       "type": "mcq",
       "q": "Data distributors are basically the same as:",
       "o": [
        "Decoders",
        "Demultiplexers",
        "Multiplexers",
        "Encoders"
       ],
       "a": 1,
       "why": "The demultiplexer takes data from one line and distributes it to a given number of output lines; for this reason it is also known as a data distributor (L7, Demultiplexer).",
       "ow": [
        "A decoder detects a code on its inputs and activates the matching output; it does not carry a data line.",
        null,
        "A multiplexer does the opposite: it selects one of many inputs, so it is a data selector.",
        "An encoder converts an active input, such as a decimal digit, to a coded output such as BCD."
       ]
      },
      {
       "type": "mcq",
       "q": "The values of A, B, C and D that make the product term A' . B . C' . D equal to 1:",
       "o": [
        "A=1, B=1, C=0, D=1",
        "A=1, B=1, C=0, D=0",
        "A=0, B=1, C=1, D=1",
        "A=0, B=1, C=0, D=1"
       ],
       "a": 3,
       "why": "A product term is 1 only if every literal is 1: A' = 1 so A = 0, B = 1, C' = 1 so C = 0, D = 1 (L4, product term example).",
       "ow": [
        "A = 1 makes A' = 0, so the whole product is 0.",
        "A = 1 makes A' = 0, and D = 0 as well, so the product is 0.",
        "C = 1 makes C' = 0, so the whole product is 0.",
        null
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks (15 + 5)",
     "items": [
      {
       "type": "written",
       "q": "1. Design a combinational circuit with a 4 input variables (A,B,C,D) outputs 1 whenever A B C D is a prime number. (Using K-map).",
       "ans": "The 4-bit numbers go from 0 to 15. The prime ones are 2, 3, 5, 7, 11, 13 (0 and 1 are not prime).<br><b>1. Truth table:</b><pre>A B C D | Y\n0 0 0 0 | 0\n0 0 0 1 | 0\n0 0 1 0 | 1\n0 0 1 1 | 1\n0 1 0 0 | 0\n0 1 0 1 | 1\n0 1 1 0 | 0\n0 1 1 1 | 1\n1 0 0 0 | 0\n1 0 0 1 | 0\n1 0 1 0 | 0\n1 0 1 1 | 1\n1 1 0 0 | 0\n1 1 0 1 | 1\n1 1 1 0 | 0\n1 1 1 1 | 0</pre><b>2. K-map:</b><pre>AB\\CD 00  01  11  10\n00    0   0   1   1\n01    0   1   1   0\n11    0   1   0   0\n10    0   0   1   0</pre>Groups of two 1s:<br>cells 2 and 3: A'B'C (the only group that covers 2)<br>cells 3 and 11: B'CD (the only one that covers 11, wrap-around)<br>cells 5 and 13: BC'D (the only one that covers 13)<br>cell 7 is left: join it with 5: A'BD<br><b>3. Y = A'B'C + A'BD + B'CD + BC'D</b><br>Cell 7 can also be joined with 3 (A'CD), which gives an equally short answer: Y = A'B'C + A'CD + B'CD + BC'D.<br><b>4. Logic diagram:</b> inverters for A, B and C, four 3-input AND gates and one 4-input OR gate.<br>(L5, K-map example)"
      },
      {
       "type": "written",
       "q": "2. Simplify the following Boolean expression:<br>F = (X + Y)' . (X' + Y)",
       "ans": "F = (X + Y)' . (X' + Y)<br>= X'Y' . (X' + Y) (DeMorgan's second theorem)<br>= X'Y'X' + X'Y'Y (distributive law)<br>= X'Y' + X' . 0 (X'X' = X' and Y'Y = 0)<br><b>F = X'Y'</b>, which is also (X + Y)', one NOR gate.<br>Check: F is 1 only for X = 0, Y = 0, in both forms (L4, DeMorgan and rules 7, 8, 1)."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks (15 + 5)",
     "items": [
      {
       "type": "written",
       "q": "1. Design the 4-bit parallel adder then determine the sum generated and show the intermediate carries when the binary numbers 1010 and 1011 are being added.",
       "ans": "<b>Design:</b> four full adders, one for each bit position. FA0 takes A0, B0 and the initial carry C0 = 0. The carry output of each adder goes to the carry input of the next one: C1 to FA1, C2 to FA2, C3 to FA3. The outputs are S0 to S3, and the last carry C4 is the most significant bit of the result.<br>Each full adder: S = A ⊕ B ⊕ Cin and Cout = AB + ACin + BCin.<br><b>Adding A = 1010 and B = 1011:</b><pre>FA | A B Cin | S Cout\n 0 | 0 1  0  | 1  0 (C1)\n 1 | 1 1  0  | 0  1 (C2)\n 2 | 0 0  1  | 1  0 (C3)\n 3 | 1 1  0  | 0  1 (C4)</pre>Intermediate carries: C1 = 0, C2 = 1, C3 = 0, and the output carry C4 = 1.<br><b>Sum = C4 S3 S2 S1 S0 = 10101</b><br>Check: 10 + 11 = 21 = 10101 (L6, 4-bit adder)."
      },
      {
       "type": "written",
       "q": "2. An audio file has a length of 2 minutes and sampling rate of 100 samples /sec. Each sample is represented in 10 bits. Calculate the size of the file in Kilobytes.",
       "ans": "Size = sampling rate × length in seconds × sampling resolution (L1, Size of an audio file).<br>Length: 2 × 60 = 120 seconds<br>Number of samples: 120 × 100 = 12,000<br>Size in bits: 12,000 × 10 = 120,000 bits<br>Size in bytes: 120,000 / 8 = 15,000 bytes<br>Size in kilobytes: 15,000 / 1024 = 14.65, <b>about 15 KB</b><br>The lecture divides by 1024 and rounds to 15 KB. Dividing by 1000 gives exactly 15 KB."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024 · First term, second level",
   "meta": "First term 2023/2024 · 2 hours · 50 marks · CS202 · second level · 3 questions · Dr. Mona Lackousha, Dr. Nora Niazy",
   "note": "Transcribed word for word from a typed copy with a printed solution (the file is named \"solved\"). The printed solution is quoted under each question. It was checked again and is wrong in three places: True/False 9 (against the lecture), Question 2.1 (it solves the three-input voting machine instead of the four-input circuit asked), and Question 3.2 a (it divides by the pulse width instead of the period). The paper draws a bar for the complement; here it is written with a prime. \"Both answers (a) and (b)\" is written with its contents.",
   "sections": [
    {
     "title": "Question 1 · A. True or False",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "In positive logic, a LOW level represents a binary 1.",
       "a": 1,
       "why": "In positive logic HIGH = 1 and LOW = 0, so a LOW level represents a binary 0 (L1, Binary digits and logic levels; course book 1.2).",
       "ow": [
        "True would describe negative logic, where a 1 is represented by a LOW and a 0 by a HIGH (L1, logic levels).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "An intrusion detection and alarm system, is an application to use OR gate.",
       "a": 0,
       "why": "The room has two windows and a door, each with a sensor on one input of an OR gate. Any one of them opened gives a HIGH and starts the alarm (L3, OR gate, An application).",
       "ow": [
        null,
        "The system that needs all conditions together is the seat belt alarm, and that one uses the AND gate (L3, AND gate)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "A gated D-Latch changes its output only when the clock level is 1.",
       "a": 0,
       "why": "When CLK = 1, D passes through to Q (transparent). When CLK = 0, Q holds its previous value (opaque) (L8, D latch).",
       "ow": [
        null,
        "False would mean that Q can change while CLK = 0, but then the latch is opaque and keeps its old value (L8, D latch)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "When a Boolean variable is multiplied by its complement, the result is the variable.",
       "a": 1,
       "why": "Rule 8: A . A' = 0. The result is always 0, not the variable (L4, Rules of Boolean algebra).",
       "ow": [
        "The product that gives the variable back is A . A = A (rule 7); with the complement one of the two inputs is always 0 (L4).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "Adder, decoder and Mux are examples of Combinational circuits.",
       "a": 0,
       "why": "All three are on the slide of combinational circuits: adder, decoder, multiplexer (L6, Examples of combinational circuits).",
       "ow": [
        null,
        "False would need one of them to have memory, but all three consist of gates only (L6)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "A 1-to-8 MUX requires 2 selection lines.",
       "a": 1,
       "why": "With n select lines a multiplexer has at most 2<sup>n</sup> inputs. For 8 lines, 2<sup>3</sup> = 8, so 3 select lines are needed (L7, Multiplexer). \"1-to-8\" is the paper's wording for 1 of 8.",
       "ow": [
        "Two select lines can choose only between 2<sup>2</sup> = 4 lines, not 8 (L7, Multiplexer).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "A half-adder has a carry output only.",
       "a": 1,
       "why": "A half-adder has two outputs: a sum bit S and a carry bit C (L6, Half-adder).",
       "ow": [
        "The sum output is missing from the sentence: S = A XOR B is produced beside C = AB (L6, Half-adder).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "When the input bits are both “1” and the input carry bit is “1”, the sum output of a full adder is “1”.",
       "a": 0,
       "why": "1 + 1 + 1 = 11 in binary, so the sum is 1 and the output carry is 1 (last row of the full-adder table, L6).",
       "ow": [
        null,
        "Sum = 0 belongs to the rows with exactly two 1s, such as 1 + 1 + 0 = 10 (L6, Full-adder truth table)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "An edge-triggered D flip-flop changes state whenever the D input changes.",
       "a": 1,
       "why": "Q changes only on the triggering edge of the clock. Between edges Q holds its previous value, whatever D does (L8, D flip-flop; course book 5.2). The printed solution of this paper marks it True, which disagrees with the lecture and with the printed solution of the second-term 2022/2023 paper, where the same sentence about the \"D-Latch\" is marked False. The answer the lecture supports is False.",
       "ow": [
        "D may change at any time while the clock is HIGH or LOW without affecting the output, so a change of D alone does nothing (course book 5.2).",
        null
       ],
       "key": "The printed solution marks this sentence True (√), against the lecture."
      },
      {
       "type": "tf",
       "q": "Logic analyzers are used for measurements of multiple digital signals.",
       "a": 0,
       "why": "The course book says it word for word: logic analyzers measure multiple digital signals, with 16 to 136 input channels (L1, Test instruments; course book, printed p. 36).",
       "ow": [
        null,
        "The instrument that suits only a few signals (two or four channels) is the oscilloscope, not the logic analyzer (course book, printed p. 36)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      }
     ]
    },
    {
     "title": "Question 1 · B. Multiple choice",
     "marks": "5 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The FPGA is a:",
       "o": [
        "field-programmable gate array",
        "fast programmable gate array",
        "field-programmable generic array",
        "flash process gate application"
       ],
       "a": 0,
       "why": "FPGA stands for field-programmable gate array (L1, Programmable logic; course book 1.3 and Key terms).",
       "ow": [
        null,
        "The F is for field: the user can program the device in the field; it does not mean fast.",
        "The G is for gate. Generic array logic is GAL, a kind of SPLD.",
        "None of these words is in the name except gate; flash is only a link technology."
       ],
       "key": "The printed solution underlines: field-programmable gate array."
      },
      {
       "type": "mcq",
       "q": "The output of an AND gate with inputs A, B and C is 0 (LOW) when:",
       "o": [
        "A = 0, B = 0, C = 0",
        "A = 0, B = 1, C = 1",
        "Both A = 0, B = 0, C = 0 and A = 0, B = 1, C = 1",
        "A = 1, B = 1, C = 1"
       ],
       "a": 2,
       "why": "The AND output is LOW when any input is LOW. Both listed cases have at least one 0, so both give 0 (L3, AND gate).",
       "ow": [
        "It does give 0, but it is not the only such case in the list: A = 0, B = 1, C = 1 gives 0 too.",
        "It does give 0, but it is not the only such case in the list: A = B = C = 0 gives 0 too.",
        null,
        "With all inputs HIGH the AND output is 1 (HIGH), the only case that gives 1."
       ],
       "key": "The printed solution underlines: Both A = 0, B = 0, C = 0 and A = 0, B = 1, C = 1."
      },
      {
       "type": "mcq",
       "q": "An inverter:",
       "o": [
        "Performs the NOT operation",
        "Changes a LOW to HIGH",
        "Changes a HIGH to LOW",
        "Does all of the above: performs the NOT operation, changes a LOW to HIGH and a HIGH to LOW"
       ],
       "a": 3,
       "why": "The inverter performs inversion, the NOT operation: LOW becomes HIGH and HIGH becomes LOW (L3, NOT gate). All three statements are true.",
       "ow": [
        "True, but incomplete: the two level changes are also what the inverter does.",
        "True, but it is only half of the operation; HIGH also becomes LOW.",
        "True, but it is only half of the operation; LOW also becomes HIGH.",
        null
       ],
       "key": "The printed solution underlines: Does all of the above: performs the NOT operation, changes a LOW to HIGH and a HIGH to LOW."
      },
      {
       "type": "mcq",
       "q": "The truth table for an S-R flip-flop has how many VALID states?",
       "o": [
        "1",
        "2",
        "3",
        "4"
       ],
       "a": 2,
       "why": "Set (S=1, R=0), Reset (S=0, R=1) and no change (S=0, R=0) are valid. S=R=1 is indeterminate, so it is not valid (L8, SR flip-flop table).",
       "ow": [
        "One would leave out two of the three working cases: set, reset and no change.",
        "Two counts only set and reset, and forgets the memory case S=R=0, which is valid.",
        null,
        "Four is the number of rows, but the row S=R=1 is invalid."
       ],
       "key": "The printed solution underlines: 3."
      },
      {
       "type": "mcq",
       "q": "Which one of the following is not a valid rule of Boolean algebra?",
       "o": [
        "A+1=1",
        "A.1=1",
        "AA=A",
        "A+0=A"
       ],
       "a": 1,
       "why": "Rule 4 is A . 1 = A, not 1: when A = 0 the product 0 . 1 = 0 (L4, Rules of Boolean algebra).",
       "ow": [
        "A + 1 = 1 is rule 2, valid: one input of the OR is always 1.",
        null,
        "AA = A is rule 7, valid: 0 . 0 = 0 and 1 . 1 = 1.",
        "A + 0 = A is rule 1, valid: adding 0 changes nothing."
       ],
       "key": "The printed solution underlines: A.1=1."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks (15 + 5)",
     "items": [
      {
       "type": "written",
       "q": "1. Design a combinational circuit that accepts four inputs A, B, C and D. The circuit is to obtain 1 when half or more of the inputs are 1’s otherwise it gives an output “zero”.",
       "ans": "\"Half or more\" of four inputs means two, three or four 1s.<br><b>1. Truth table:</b><pre>A B C D | Y\n0 0 0 0 | 0\n0 0 0 1 | 0\n0 0 1 0 | 0\n0 0 1 1 | 1\n0 1 0 0 | 0\n0 1 0 1 | 1\n0 1 1 0 | 1\n0 1 1 1 | 1\n1 0 0 0 | 0\n1 0 0 1 | 1\n1 0 1 0 | 1\n1 0 1 1 | 1\n1 1 0 0 | 1\n1 1 0 1 | 1\n1 1 1 0 | 1\n1 1 1 1 | 1</pre><b>2. K-map:</b><pre>AB\\CD 00  01  11  10\n00    0   0   1   0\n01    0   1   1   1\n11    1   1   1   1\n10    0   1   1   1</pre>Eleven 1s. Each group has four cells, one group for each pair of inputs:<br>row AB = 11: AB<br>column CD = 11: CD<br>rows 11, 10 with columns 01, 11: AD<br>rows 11, 10 with columns 11, 10: AC<br>rows 01, 11 with columns 01, 11: BD<br>rows 01, 11 with columns 11, 10: BC<br><b>3. Y = AB + AC + AD + BC + BD + CD</b><br><b>4. Logic diagram:</b> six 2-input AND gates, one for each pair, and one 6-input OR gate.<br>(L5, Examples sheet, problem 2)",
       "key": "The printed solution shows a handwritten three-input voting machine (Y = AB + BC + AC). It does not answer this question, which has four inputs. The first-term 2022/2023 English paper has the same question with the right printed answer: AB+CD+CB+AD+DB+AC."
      },
      {
       "type": "written",
       "q": "2. Simplify the following Boolean expression:<br>A + A.B + A.B'.C",
       "ans": "A + AB + AB'C<br>= A(1 + B + B'C) (take A out)<br>= A . 1 (1 + anything = 1)<br><b>= A</b><br>(L4, rules 2, 4 and 10)",
       "key": "The printed solution: A(1+B+BC) = A. The bar over B is missing in its second line; the result A is right."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "15 marks (10 + 5)",
     "items": [
      {
       "type": "written",
       "q": "1. Design a MUX 2:1.",
       "ans": "A 2:1 multiplexer has two data inputs D0 and D1, one select input S and one output Y. S = 0 passes D0, S = 1 passes D1.<br><b>1. Truth table:</b><pre>S D1 D0 | Y\n0 0  0  | 0\n0 0  1  | 1\n0 1  0  | 0\n0 1  1  | 1\n1 0  0  | 0\n1 0  1  | 0\n1 1  0  | 1\n1 1  1  | 1</pre>In short: S = 0, Y = D0. S = 1, Y = D1.<br><b>2. K-map</b> (rows S, columns D0D1):<pre>S\\D0D1  00  01  11  10\n0        0   0   1   1\n1        0   1   1   0</pre>Group in row S = 0, columns 11 and 10: S'D0<br>Group in row S = 1, columns 01 and 11: SD1<br><b>3. Y = D0 S' + D1 S</b><br><b>4. Circuit:</b> one inverter gives S'. One AND gate takes D0 and S', the second takes D1 and S, and an OR gate joins them to give Y (L7, 2:1 Mux).",
       "key": "The printed solution gives the same table, K-map and circuit, with Y = D0 S' + D1 S."
      },
      {
       "type": "written",
       "q": "2. A periodic digital waveform has a pulse width of 25 µs and a period of 150 µs. Determine the following:<br>(a) frequency<br>(b) duty cycle",
       "ans": "<b>(a)</b> f = 1/T = 1/(150 × 10<sup>-6</sup> s) = 6666.7 Hz, <b>about 6.67 kHz</b><br><b>(b)</b> Duty cycle = (tw / T) × 100% = (25 / 150) × 100% = <b>16.67%</b><br>Use the period (150 µs) for the frequency, never the pulse width (L1, Digital waveforms).",
       "key": "The printed solution writes f = 1/T = 1/(25 × 10⁻⁶) Hz, which uses the pulse width by mistake; the period is 150 µs. Its duty cycle, (25/150) × 100, is right."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · Summer course",
   "meta": "Summer course 2022/2023 · 2 hours · 60 marks · CS122 · 3 questions · Dr. Mona Lackousha, Dr. Nora Niazy",
   "note": "Transcribed from two very small photos of the paper (207 × 369 pixels), enlarged; most sentences repeat in other papers, which confirmed the reading. The least certain spots are the course code in the header, the letters and bars of MCQ 10, and the bar on the last B of Question 2.2, read as A.B + B.C + B'.C. No official key exists; a student's ticks on the copy were not used and several are wrong. MCQ 10 says \"sum term\" but prints a product. \"Both answers (b) and (c)\" is written with its contents.",
   "sections": [
    {
     "title": "Question 1 · A. True or False",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "In positive logic, a LOW level represents a binary 1.",
       "a": 1,
       "why": "In positive logic HIGH = 1 and LOW = 0, so a LOW level represents a binary 0 (L1, Binary digits and logic levels; course book 1.2).",
       "ow": [
        "True would describe negative logic, where a 1 is represented by a LOW and a 0 by a HIGH (L1, logic levels).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "“The complement of a product of variables is equal to the sum of the complements of each variable” is a statement of DeMorgan’s theorem.",
       "a": 0,
       "why": "This is DeMorgan's first theorem: (XY)' = X' + Y' (L4, DeMorgan's theorems; course book, Chapter 3 exercises).",
       "ow": [
        null,
        "False has no support: the sentence is the first theorem itself, (XY)' = X' + Y' (L4)."
       ]
      },
      {
       "type": "tf",
       "q": "An intrusion detection and alarm system, is an application to use OR gate.",
       "a": 0,
       "why": "The room has two windows and a door, each with a sensor on one input of an OR gate. Any one of them opened gives a HIGH and starts the alarm (L3, OR gate, An application).",
       "ow": [
        null,
        "The system that needs all conditions together is the seat belt alarm, and that one uses the AND gate (L3, AND gate)."
       ]
      },
      {
       "type": "tf",
       "q": "A periodic wave repeats itself at a fixed interval.",
       "a": 0,
       "why": "A periodic pulse waveform repeats itself at a fixed interval, called the period T (L1, Waveform characteristics).",
       "ow": [
        null,
        "The waveform that does not repeat itself at fixed intervals is the nonperiodic one (L1, Waveform characteristics)."
       ]
      },
      {
       "type": "tf",
       "q": "CMOS uses bipolar junction transistor.",
       "a": 1,
       "why": "CMOS uses the field effect transistor (MOSFET). The bipolar junction transistor is used by TTL (L9, Comparison of TTL and CMOS).",
       "ow": [
        "True swaps the two families: the bipolar junction transistor is in the TTL column of the table (L9).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "Sampling is the process of determining the amplitude of the analog signal at set time intervals.",
       "a": 0,
       "why": "It is the definition on the slide, word for word (L1, Digital and analog quantities).",
       "ow": [
        null,
        "Do not mix it with sampling rate (samples per second) or sampling resolution (bits per sample) (L1)."
       ]
      },
      {
       "type": "tf",
       "q": "CMOS consumes less power than TTL.",
       "a": 0,
       "why": "The comparison table: TTL consumes more power, CMOS consumes less power (L9).",
       "ow": [
        null,
        "False would make TTL the family with the lower consumption, the opposite of the table (L9)."
       ]
      },
      {
       "type": "tf",
       "q": "An edge-triggered D-flip-flop changes state whenever the D input changes.",
       "a": 1,
       "why": "Q changes only on the triggering edge of the clock. Between edges Q holds its previous value, whatever D does (L8, D flip-flop; course book 5.2).",
       "ow": [
        "D may change at any time while the clock is HIGH or LOW without affecting the output, so a change of D alone does nothing (course book 5.2).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "In Sequential logic circuit, Output is function of input and previous output.",
       "a": 0,
       "why": "The slide: in sequential logic the output is a function of the input and the previous output, so it has memory (L8, Types of logic circuits).",
       "ow": [
        null,
        "A circuit whose output is a function of the input only is combinational (L8)."
       ]
      },
      {
       "type": "tf",
       "q": "The Logic analyzers are used for measurements of multiple digital signals.",
       "a": 0,
       "why": "The course book says it word for word: logic analyzers measure multiple digital signals, with 16 to 136 input channels (L1, Test instruments; course book, printed p. 36).",
       "ow": [
        null,
        "The instrument that suits only a few signals (two or four channels) is the oscilloscope, not the logic analyzer (course book, printed p. 36)."
       ]
      }
     ]
    },
    {
     "title": "Question 1 · B. Multiple choice",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "A pulse in a certain waveform has a frequency of 50 Hz. It repeats itself every",
       "o": [
        "1 ms",
        "20 ms",
        "50 ms",
        "100 ms"
       ],
       "a": 1,
       "why": "T = 1/f = 1/50 = 0.02 s = 20 ms (L1, Digital waveforms; course book, Chapter 1 exercises).",
       "ow": [
        "1 ms is the period of a 1 kHz (1000 Hz) waveform.",
        null,
        "50 ms copies the number of the frequency; its frequency would be 20 Hz.",
        "100 ms is the period of a 10 Hz waveform."
       ]
      },
      {
       "type": "mcq",
       "q": "In a certain digital waveform, the period is four times the pulse width. The duty cycle is",
       "o": [
        "25%",
        "50%",
        "75%",
        "100%"
       ],
       "a": 0,
       "why": "Duty cycle = (tw / T) × 100%. Here T = 4 tw, so (1/4) × 100% = 25% (L1, Digital waveforms).",
       "ow": [
        null,
        "50% would need a period of only twice the pulse width, a square wave.",
        "75% is the LOW part of this wave (3 of the 4 parts), not the HIGH part.",
        "100% would mean that the signal is always HIGH, with no pulse at all."
       ]
      },
      {
       "type": "mcq",
       "q": "The CMOS is a:",
       "o": [
        "Complete metal-oxide-semiconductor",
        "Complete metal-oxide-source",
        "Complementary metal-oxide-semiconductor",
        "Complementary metal-oxide-source"
       ],
       "a": 2,
       "why": "CMOS stands for complementary metal-oxide-semiconductor; it uses pairs of transistors to create logic gates (L9, Integrated circuit technologies).",
       "ow": [
        "\"Complete\" is not the word: the C is for complementary, because two types of transistors work as a pair.",
        "Both changed words are wrong here: C is complementary and S is semiconductor.",
        null,
        "The S stands for semiconductor; source is only the name of one terminal of the MOSFET."
       ]
      },
      {
       "type": "mcq",
       "q": "Examples of Combinational logic circuit:",
       "o": [
        "Flip-flop, Register and counter",
        "Half Adder, Full Adder, MUX, Decoder",
        "Half Adder, counter, MUX, Decoder",
        "Flip-flop, Full Adder, MUX"
       ],
       "a": 1,
       "why": "All four are combinational examples: gates only, no memory (L6, Types of logic circuits).",
       "ow": [
        "These three are exactly the examples of sequential circuits on the slide.",
        null,
        "The counter has memory (it remembers its count), so it is sequential (L6).",
        "The flip-flop is the memory element itself, a sequential example (L6)."
       ]
      },
      {
       "type": "mcq",
       "q": "A D-Latch changes its state during the….",
       "o": [
        "Complete operational cycle",
        "Rising edge of the clock pulse",
        "During clock level is 1",
        "Both the rising edge of the clock pulse and during clock level is 1"
       ],
       "a": 2,
       "why": "When CLK = 1 the latch is transparent and Q follows D; when CLK = 0 it holds. So it changes during the time that the clock level is 1 (L8, D latch).",
       "ow": [
        "During the LOW half of the cycle the latch is opaque and Q cannot change.",
        "Changing only at the rising edge is the D flip-flop, not the latch.",
        null,
        "The rising edge alone is the flip-flop behaviour. The latch is described by the level, so choose the level alone."
       ]
      },
      {
       "type": "mcq",
       "q": "The Boolean expression X= (A+B) (C+D) represented:",
       "o": [
        "Two ORs ANDed together",
        "Two ANDs ORed together",
        "4-input AND gate",
        "4-input OR gate"
       ],
       "a": 0,
       "why": "A + B and C + D are two OR operations, and their outputs are multiplied (ANDed): a product-of-sums form (L4; L5, POS form).",
       "ow": [
        null,
        "Two ANDs ORed together is AB + CD, a sum-of-products form.",
        "A 4-input AND gate gives ABCD, with no plus sign.",
        "A 4-input OR gate gives A + B + C + D, with no multiplication."
       ]
      },
      {
       "type": "mcq",
       "q": "A 3-bit parallel adder can add:",
       "o": [
        "Three 2-bit binary numbers",
        "Two 3-bit binary numbers",
        "Three bits at a time",
        "Three bits in sequence"
       ],
       "a": 1,
       "why": "A parallel adder uses one full adder for each bit position, so 3 full adders add two 3-bit binary numbers (L6, Parallel binary adders).",
       "ow": [
        "It adds two numbers, not three; the 3 is the number of bits in each number.",
        null,
        "Adding three bits at a time is the job of one full adder (A, B and input carry).",
        "Adding bit after bit would be a serial operation; here all positions are added in parallel."
       ]
      },
      {
       "type": "mcq",
       "q": "J-K flip-flop is RESET when:",
       "o": [
        "j=0, k=0",
        "j=0, k=1",
        "j=1, k=0",
        "j=1, k=1"
       ],
       "a": 1,
       "why": "With J = 0 and K = 1 the Q output goes LOW on the triggering edge: the flip-flop is RESET (L8, JK flip-flop table).",
       "ow": [
        "J = K = 0 is the no-change case: Q keeps its previous value.",
        null,
        "J = 1, K = 0 is SET: Q goes HIGH on the clock edge.",
        "J = K = 1 is the toggle mode: Q changes to its complement, which is not always 0."
       ]
      },
      {
       "type": "mcq",
       "q": "A digital circuit that that detects the presence of a specified combination of bits on its inputs",
       "o": [
        "Decoders",
        "Demultiplexers",
        "Multiplexers",
        "Encoders"
       ],
       "a": 0,
       "why": "It is the definition of the decoder (L7, Decoder).",
       "ow": [
        null,
        "A demultiplexer distributes the data of one line to several output lines.",
        "A multiplexer selects one of many inputs and passes it to a single output.",
        "An encoder does the reverse: it converts an active input to a coded output."
       ]
      },
      {
       "type": "mcq",
       "q": "The values of A, B, C and D that make the sum term A . B' . C . D' equal to 1:",
       "o": [
        "A=0, B=1, C=0, D=1",
        "A=1, B=0, C=1, D=0",
        "A=0, B=1, C=1, D=1",
        "A=0, B=0, C=0, D=1"
       ],
       "a": 1,
       "why": "It is really a product term. It is 1 only if every literal is 1: A = 1, B' = 1 so B = 0, C = 1, D' = 1 so D = 0 (L4, product term example).",
       "ow": [
        "A = 0 makes the product 0; here every literal is in fact 0.",
        null,
        "A = 0 makes the product 0, and B' and D' are 0 too.",
        "A = 0 and C = 0 make the product 0, whatever B is."
       ]
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks (10 each)",
     "items": [
      {
       "type": "written",
       "q": "1. A majority circuit is a combinational circuit that accepts four inputs A, B, C and D. The circuit is to obtain 1 when a majority of the inputs are 1’s otherwise it gives an output “zero”. Design a majority circuit by finding the circuit’s truth table, K-map optimization, Boolean equation, and a logic diagram.",
       "ans": "A majority of four inputs means more 1s than 0s, so three or four 1s.<br><b>1. Truth table:</b><pre>A B C D | Y\n0 0 0 0 | 0\n0 0 0 1 | 0\n0 0 1 0 | 0\n0 0 1 1 | 0\n0 1 0 0 | 0\n0 1 0 1 | 0\n0 1 1 0 | 0\n0 1 1 1 | 1\n1 0 0 0 | 0\n1 0 0 1 | 0\n1 0 1 0 | 0\n1 0 1 1 | 1\n1 1 0 0 | 0\n1 1 0 1 | 1\n1 1 1 0 | 1\n1 1 1 1 | 1</pre><b>2. K-map:</b><pre>AB\\CD 00  01  11  10\n00    0   0   0   0\n01    0   0   1   0\n11    0   1   1   1\n10    0   0   1   0</pre>Four groups of two 1s, all sharing the cell 1111:<br>cells 7 and 15: BCD<br>cells 11 and 15: ACD<br>cells 13 and 15: ABD<br>cells 14 and 15: ABC<br><b>3. Y = ABC + ABD + ACD + BCD</b><br><b>4. Logic diagram:</b> four 3-input AND gates and one 4-input OR gate.<br>Take care: two 1s and two 0s is a tie, not a majority. The other exam question, \"half or more of the inputs\", counts the tie too and has a different answer (L5)."
      },
      {
       "type": "written",
       "q": "2. Simplify the following Boolean expressions to a minimum number of literals:<br>F = A . B + B . C + B' . C",
       "ans": "F = AB + BC + B'C<br>= AB + C(B + B') (take C out)<br>= AB + C . 1 (B + B' = 1)<br><b>F = AB + C</b>, three literals.<br>(L4, distributive law, rules 6 and 4)"
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks (10 each)",
     "items": [
      {
       "type": "written",
       "q": "1. Construct 2-to-4 line decoder using logic gates.",
       "ans": "Inputs A, B and outputs Q0 to Q3; for each input code only one output is 1.<br><b>Truth table:</b><pre>A B | Q0 Q1 Q2 Q3\n0 0 | 1  0  0  0\n0 1 | 0  1  0  0\n1 0 | 0  0  1  0\n1 1 | 0  0  0  1</pre><b>Equations:</b><br>Q0 = A'B'<br>Q1 = A'B<br>Q2 = AB'<br>Q3 = AB<br><b>Circuit:</b> two inverters give A' and B'. Four 2-input AND gates: (A', B'), (A', B), (A, B') and (A, B), whose outputs are Q0, Q1, Q2 and Q3 (L7, 2-to-4 decoder)."
      },
      {
       "type": "written",
       "q": "2. Show that circuit (a) acts as NOT gate while the circuit (b) acts as OR gate.<br>[Figure in words: (a) one NAND gate whose two inputs are joined to the single input A. (b) A goes to both inputs of one NAND gate, B goes to both inputs of a second NAND gate, and the two outputs go into a third NAND gate.]",
       "ans": "<b>Circuit (a):</b> both inputs are A, so the output is (A . A)' = A' (because AA = A).<pre>A | A.A | (A.A)'\n0 |  0  |   1\n1 |  1  |   0</pre>The output is always the complement of the input: a NOT gate.<br><b>Circuit (b):</b> the first two NAND gates are circuit (a), so they give A' and B'. The third NAND gives<br>X = (A' . B')' = A'' + B'' = A + B (DeMorgan and A'' = A).<pre>A B | A' B' | X\n0 0 | 1  1  | 0\n0 1 | 1  0  | 1\n1 0 | 0  1  | 1\n1 1 | 0  0  | 1</pre>This is the OR truth table, so circuit (b) acts as an OR gate (L3, Reducing a logic circuit to a single logic gate)."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · Second term",
   "meta": "Second term 2022/2023 · 2 hours · 60 marks · CS202 · first level · 3 questions · Dr. Mona Lackousha, Dr. Nora Niazy",
   "note": "Transcribed word for word from a typed copy with a printed solution (the file is named \"solved\"), compared with two small photos of the real paper: the questions are the same. The printed solution is quoted under each question. It agrees with the lectures, except for one slip in the drawing of Question 2.1, and it has no answer for Question 3.2. The paper draws a bar for the complement; here it is written with a prime. \"Both answers (b) and (c)\" is written with its contents.",
   "sections": [
    {
     "title": "Question 1 · A. True or False",
     "marks": "10 marks",
     "items": [
      {
       "type": "tf",
       "q": "The positive-going pulse is generated when the voltage goes from LOW level to its HIGH level and then back to its LOW level.",
       "a": 0,
       "why": "The older edition of Lecture 1 says it word for word: from the normally LOW level to the HIGH level and then back to LOW (L1, Digital waveforms).",
       "ow": [
        null,
        "The pulse that goes from HIGH to LOW and back to HIGH is the negative-going pulse (L1)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "“The complement of a sum of variables is equal to the product of the complements of the variables.” is a statement of DeMorgan’s theorem.",
       "a": 0,
       "why": "This is DeMorgan's second theorem: (X + Y)' = X' . Y' (L4, DeMorgan's theorems).",
       "ow": [
        null,
        "False has no support: the sentence is copied from the slide of the second theorem, (X + Y)' = X'Y' (L4)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "A Seat Belt Alarm System is an application to use OR gate.",
       "a": 1,
       "why": "The alarm must sound only when all three conditions exist (ignition on, seat belt unbuckled, timer running), so it uses an AND gate (L3, AND gate).",
       "ow": [
        "The OR gate application is the intrusion detection and alarm system, where one open door or window is enough (L3).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "Programmable logic devices can be programmed to perform specified logic functions.",
       "a": 0,
       "why": "The course book says exactly this: they can be programmed to perform specified logic functions by the manufacturer or by the user (L1; course book 1.3).",
       "ow": [
        null,
        "The devices whose functions cannot be altered are the fixed-function logic devices, not the programmable ones (course book, Key terms of Chapter 1)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "TTL uses field effect transistor.",
       "a": 1,
       "why": "TTL (transistor-transistor logic) uses the bipolar junction transistor. The field effect transistor is used by CMOS (L9, Comparison of TTL and CMOS).",
       "ow": [
        "True swaps the two families: the field effect transistor is in the CMOS column of the comparison table (L9).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "The quality of an analog file depends of the sampling rate and sampling resolution.",
       "a": 0,
       "why": "It is the sentence of the slide, word for word: quality depends on the sampling rate and the sampling resolution (L1, Digital and analog quantities).",
       "ow": [
        null,
        "False would ignore the slide: a higher sampling rate gives a higher quality of the audio signal, and more bits per sample describe it better (L1)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "TTL consumes more power than CMOS.",
       "a": 0,
       "why": "The comparison table says: TTL consumes more power, CMOS consumes less power (L9, Comparison of TTL and CMOS).",
       "ow": [
        null,
        "False would make CMOS the bigger consumer, which is the opposite of the comparison table (L9)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "An edge-triggered D-Latch changes state whenever the D input changes.",
       "a": 1,
       "why": "A latch is not edge-triggered: the D latch is controlled by the clock level (transparent when CLK = 1, holding when CLK = 0). And with CLK = 0 a change of D does not reach Q (L8, D latch).",
       "ow": [
        "Even a real D latch follows D only while CLK = 1, never \"whenever D changes\", and the name edge-triggered belongs to the D flip-flop (L8, D flip-flop).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "In Sequential logic circuit, Outputs determined by previous output and current values of inputs.",
       "a": 0,
       "why": "This is the definition on the slide: a sequential circuit has memory, so its outputs depend on the previous output and on the current inputs (L6, Types of logic circuits; L8).",
       "ow": [
        null,
        "The circuit whose outputs depend only on the current inputs is the combinational one, which is memoryless (L6, Types of logic circuits)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "Signal Generators are specifically designed to generate digital signals.",
       "a": 0,
       "why": "The course book writes that logic signal sources (pulse and function generators) are specifically designed to generate digital signals with precise edge placement and amplitudes (L1; course book, printed p. 37). The same section adds that waveform generators also give sine and triangular waves.",
       "ow": [
        null,
        "False could be argued because some generators also give sine waves, but the sentence is copied from the book, so True is the expected answer (course book, printed p. 37)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      }
     ]
    },
    {
     "title": "Question 1 · B. Multiple choice",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "The total time required to transfer the eight bits contained in the serial transmission, since the frequency of the clock is 100kHZ, is:",
       "o": [
        "10 ms",
        "80 µs",
        "10 µs",
        "80 ms"
       ],
       "a": 1,
       "why": "T = 1/f = 1/(100 kHz) = 10 µs for each bit. Serial transfer sends one bit at a time: 8 × 10 µs = 80 µs (L1, Data transfer example).",
       "ow": [
        "10 ms is a wrong unit: 1/(100 kHz) is 10 microseconds, and that is the time of one bit only.",
        null,
        "10 µs is the time of a single bit, or of a parallel transfer of all eight bits together.",
        "80 ms has the right number with the wrong unit: the period is in microseconds, not milliseconds."
       ],
       "key": "The printed solution underlines: 80 µs."
      },
      {
       "type": "mcq",
       "q": "In a certain digital waveform, the period is four times the pulse width. The duty cycle is",
       "o": [
        "25%",
        "50%",
        "75%",
        "100%"
       ],
       "a": 0,
       "why": "Duty cycle = (tw / T) × 100%. Here T = 4 tw, so (1/4) × 100% = 25% (L1, Digital waveforms).",
       "ow": [
        null,
        "50% would need a period of only twice the pulse width, a square wave.",
        "75% is the LOW part of this wave (3 of the 4 parts), not the HIGH part.",
        "100% would mean that the signal is always HIGH, with no pulse at all."
       ],
       "key": "The printed solution underlines: 25%."
      },
      {
       "type": "mcq",
       "q": "The CMOS is a:",
       "o": [
        "Complete metal-oxide-semiconductor",
        "Complete metal-oxide-source",
        "Complementary metal-oxide-semiconductor",
        "Complementary metal-oxide-source"
       ],
       "a": 2,
       "why": "CMOS stands for complementary metal-oxide-semiconductor; it uses pairs of transistors to create logic gates (L9, Integrated circuit technologies).",
       "ow": [
        "\"Complete\" is not the word: the C is for complementary, because two types of transistors work as a pair.",
        "Both changed words are wrong here: C is complementary and S is semiconductor.",
        null,
        "The S stands for semiconductor; source is only the name of one terminal of the MOSFET."
       ],
       "key": "The printed solution underlines: Complementary metal-oxide-semiconductor."
      },
      {
       "type": "mcq",
       "q": "Examples of combinational logic circuit:",
       "o": [
        "Half Adder, MUX, Decoder, Encoder",
        "Half Adder, Full Adder, MUX, Register",
        "Half Adder, counter, MUX, Decoder",
        "Flip-flop, Full Adder, MUX"
       ],
       "a": 0,
       "why": "All four are on the slide of combinational examples: they consist of gates only and have no memory (L6, Types of logic circuits).",
       "ow": [
        null,
        "The register is built from flip-flops, so it has memory and is sequential (L6).",
        "The counter has memory (it remembers its count), so it is sequential (L6).",
        "The flip-flop is the memory element itself, a sequential example (L6)."
       ],
       "key": "The printed solution underlines: Half Adder, MUX, Decoder, Encoder."
      },
      {
       "type": "mcq",
       "q": "A D flip-flop changes its state during the…..",
       "o": [
        "Complete operational cycle",
        "Rising edge of the clock pulse",
        "During clock level is 1",
        "Both the rising edge of the clock pulse and during clock level is 1"
       ],
       "a": 1,
       "why": "The D flip-flop samples D on the rising edge of CLK, and Q changes only on the rising edge (L8, D flip-flop).",
       "ow": [
        "During the whole cycle Q holds its value; it can change only at the one edge.",
        null,
        "Changing while the clock level is 1 is the behaviour of the D latch (transparent), not of the flip-flop.",
        "The level part is the D latch. The flip-flop reacts to the edge only, so this combined choice is wrong."
       ],
       "key": "The printed solution underlines: Rising edge of the clock pulse."
      },
      {
       "type": "mcq",
       "q": "The truth table for an S-R Latch has how many VALID states?",
       "o": [
        "1",
        "2",
        "3",
        "4"
       ],
       "a": 2,
       "why": "Set (S=1, R=0), Reset (S=0, R=1) and memory (S=0, R=0) are valid. S=R=1 is the invalid state, because Q and its complement would be equal (L8, SR latch).",
       "ow": [
        "One would leave out two of the three working cases: set, reset and no change.",
        "Two counts only set and reset, and forgets the memory case S=R=0, which is valid.",
        null,
        "Four is the number of rows, but the row S=R=1 is invalid."
       ],
       "key": "The printed solution underlines: 3."
      },
      {
       "type": "mcq",
       "q": "A 3-bit parallel adder can add:",
       "o": [
        "Three 2-bit binary numbers",
        "Two 3-bit binary numbers",
        "Three bits at a time",
        "Three bits in sequence"
       ],
       "a": 1,
       "why": "A parallel adder uses one full adder for each bit position, so 3 full adders add two 3-bit binary numbers (L6, Parallel binary adders).",
       "ow": [
        "It adds two numbers, not three; the 3 is the number of bits in each number.",
        null,
        "Adding three bits at a time is the job of one full adder (A, B and input carry).",
        "Adding bit after bit would be a serial operation; here all positions are added in parallel."
       ],
       "key": "The printed solution underlines: Two 3-bit binary numbers."
      },
      {
       "type": "mcq",
       "q": "J-K flip-flop is SET when:",
       "o": [
        "j=0, k=0",
        "j=0, k=1",
        "j=1, k=0",
        "j=1, k=1"
       ],
       "a": 2,
       "why": "With J = 1 and K = 0 the Q output goes HIGH on the triggering edge: the flip-flop is SET (L8, JK flip-flop table).",
       "ow": [
        "J = K = 0 is the no-change case: Q keeps its previous value.",
        "J = 0, K = 1 is RESET: Q goes LOW on the clock edge.",
        null,
        "J = K = 1 is the toggle mode: Q changes to its complement, which is not always 1."
       ],
       "key": "The printed solution underlines: j=1, k=0."
      },
      {
       "type": "mcq",
       "q": "Data distributors are basically the same as:",
       "o": [
        "Decoders",
        "Demultiplexers",
        "Multiplexers",
        "Encoders"
       ],
       "a": 1,
       "why": "The demultiplexer takes data from one line and distributes it to a given number of output lines; for this reason it is also known as a data distributor (L7, Demultiplexer).",
       "ow": [
        "A decoder detects a code on its inputs and activates the matching output; it does not carry a data line.",
        null,
        "A multiplexer does the opposite: it selects one of many inputs, so it is a data selector.",
        "An encoder converts an active input, such as a decimal digit, to a coded output such as BCD."
       ],
       "key": "The printed solution underlines: Demultiplexers."
      },
      {
       "type": "mcq",
       "q": "The values of A, B, C and D that make the sum term A + B' + C + D' equal to 0:",
       "o": [
        "A=0, B=1, C=0, D=1",
        "A=1, B=1, C=0, D=1",
        "A=0, B=1, C=1, D=1",
        "A=0, B=0, C=0, D=1"
       ],
       "a": 0,
       "why": "A sum term is 0 only if every literal is 0: A = 0, B' = 0 so B = 1, C = 0, D' = 0 so D = 1 (L4, sum term example).",
       "ow": [
        null,
        "A = 1 makes the first literal 1, so the sum is 1.",
        "C = 1 makes the third literal 1, so the sum is 1.",
        "B = 0 makes the second literal B' = 1, so the sum is 1."
       ],
       "key": "The printed solution underlines: A=0, B=1, C=0, D=1."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "20 marks (15 + 5)",
     "items": [
      {
       "type": "written",
       "q": "1. Design a combinational circuit with three inputs A, B and C and one output. The output is 1 when the binary value of the inputs is less than 3. The output is 0 otherwise. (Using K-map).",
       "ans": "The values less than 3 are 0, 1 and 2.<br><b>1. Truth table:</b><pre>A B C | F\n0 0 0 | 1\n0 0 1 | 1\n0 1 0 | 1\n0 1 1 | 0\n1 0 0 | 0\n1 0 1 | 0\n1 1 0 | 0\n1 1 1 | 0</pre><b>2. K-map:</b><pre>A\\BC  00  01  11  10\n0     1   1   0   1\n1     0   0   0   0</pre>Two groups of two 1s in the row A = 0:<br>cells 0 and 1: A'B'<br>cells 0 and 2 (wrap-around, columns 00 and 10): A'C'<br><b>3. F = A'B' + A'C'</b>, which is also A'(BC)'<br><b>4. Circuit:</b> three inverters give A', B' and C'. One AND gate takes A' and B', the second takes A' and C', and an OR gate gives F (L5).",
       "key": "The printed solution (with the letters x, y, z) gives F = x'y' + x'z'. In its drawing the second AND gate is labelled x', y' by mistake; it must be x', z'."
      },
      {
       "type": "written",
       "q": "2. Simplify the following Boolean expression:<br>F = A'B'C + A'BC + AB'",
       "ans": "F = A'B'C + A'BC + AB'<br>= A'C(B' + B) + AB' (take A'C out)<br>= A'C . 1 + AB'<br><b>F = A'C + AB'</b><br>(L4, distributive law, rules 6 and 4)",
       "key": "The printed solution gives the same steps and F = A'C + AB'."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "20 marks (10 each)",
     "items": [
      {
       "type": "written",
       "q": "1. Design a combinational circuit that compares two 4-bit numbers to check if they are equal. The circuit output is equal to 1 if the two numbers are equal and 0 otherwise.",
       "ans": "Let the numbers be X = x3 x2 x1 x0 and Y = y3 y2 y1 y0. They are equal only if every pair of bits is equal.<br><b>One pair:</b> the exclusive-NOR gate gives 1 when its two bits are equal and 0 when they are not.<pre>x y | z = x XNOR y\n0 0 | 1\n0 1 | 0\n1 0 | 0\n1 1 | 1</pre><b>Four pairs:</b> four XNOR gates<br>z0 = x0 XNOR y0<br>z1 = x1 XNOR y1<br>z2 = x2 XNOR y2<br>z3 = x3 XNOR y3<br><b>Output:</b> one 4-input AND gate: <b>E = z3 . z2 . z1 . z0</b><br>E = 1 only when all four pairs are equal. A truth table is not practical here, since 8 inputs give 256 rows.<br><b>Example:</b> X = 1011, Y = 1011: all z = 1, E = 1. X = 1011, Y = 1001: z1 = 0, so E = 0 (L6, Comparators).",
       "key": "The printed solution draws the same circuit: four XNOR gates into one 4-input AND gate."
      },
      {
       "type": "written",
       "q": "2. The waveforms shown in the figure are observed on the inputs of D-Latch and D flip flop. Draw the timing diagram showing the outputs waveform you would expect to see at the output of D-Latch and D flip flop.<br>[Figure in words: number the grid lines 1, 2, 3 ... The clock rises at 1, 3, 5, 7, 9, 11 and falls at 2, 4, 6, 8, 10. D is LOW until 2.25, HIGH 2.25 to 2.5, HIGH 2.75 to 3.25, HIGH 3.5 to 6.5, HIGH 6.75 to 7.25, HIGH 7.5 to 7.75, HIGH 8 to 8.25, then LOW until 10, and HIGH from 10 to the end.]",
       "ans": "Start with Q = 0. The latch copies D while the clock is HIGH and holds while it is LOW. The flip-flop copies D only at a rising edge (L8, D latch vs. D flip-flop).<br><b>D latch:</b><pre>time      clk  Q (latch)\n1 - 2      1   0 (D = 0)\n2 - 3      0   holds 0\n3 - 3.25   1   1\n3.25 - 3.5 1   0 (D falls)\n3.5 - 4    1   1\n4 - 5      0   holds 1\n5 - 6      1   1\n6 - 7      0   holds 1\n7 - 7.25   1   1\n7.25 - 7.5 1   0\n7.5 - 7.75 1   1\n7.75 - 8   1   0\n8 - 9      0   holds 0\n9 - 10     1   0\n10 - 11    0   holds 0\nafter 11   1   1</pre><b>D flip-flop (rising edge):</b><pre>edge at  D  Q (flop)\n 1       0  0\n 3       1  1\n 5       1  1\n 7       1  1\n 9       0  0\n 11      1  1</pre>So the flip-flop output is one long HIGH from 3 to 9, LOW from 9 to 11, then HIGH. The narrow pulses of D that come while the clock is LOW appear in neither output, and those that come while it is HIGH appear only in the latch. At line 8, D rises exactly when the clock falls; the latch is closing, so it keeps 0.",
       "key": "The printed solution leaves this question without an answer."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · First term",
   "meta": "First term 2022/2023 · 2 hours · 50 marks · CS202 · second level · 3 questions · Dr. Mona Lackousha, Dr. Nora Niazy",
   "note": "Transcribed word for word from a typed copy with a printed solution (the file is named \"solved\"), quoted under each question. It was checked again: it is right except True/False 13, which goes against the lecture, and the segment G equation, which repeats one term. In the multiple choice the copy has one question without a number, between items 4 and 5; it is kept in its place. The paper draws a bar for the complement; here it is written with a prime. Choices such as \"both answers (a) and (b)\" are written with their contents. The names CRC and Hamming code are not in the lectures or the course book.",
   "sections": [
    {
     "title": "Question 1 · A. True or False",
     "marks": "15 marks",
     "items": [
      {
       "type": "tf",
       "q": "A periodic wave repeats itself at a fixed interval.",
       "a": 0,
       "why": "A periodic pulse waveform repeats itself at a fixed interval, called the period T (L1, Waveform characteristics).",
       "ow": [
        null,
        "The waveform that does not repeat itself at fixed intervals is the nonperiodic one (L1, Waveform characteristics)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "In positive logic, a LOW level represents a binary 1.",
       "a": 1,
       "why": "In positive logic HIGH = 1 and LOW = 0, so a LOW level represents a binary 0 (L1, Binary digits and logic levels; course book 1.2).",
       "ow": [
        "True would describe negative logic, where a 1 is represented by a LOW and a 0 by a HIGH (L1, logic levels).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "“The complement of a product of variables is equal to the sum of the complements of each variable” is a statement of DeMorgan’s theorem.",
       "a": 0,
       "why": "This is DeMorgan's first theorem: (XY)' = X' + Y' (L4, DeMorgan's theorems; course book, Chapter 3 exercises).",
       "ow": [
        null,
        "False has no support: the sentence is the first theorem itself, (XY)' = X' + Y' (L4)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "An intrusion detection and alarm system, is an application to use OR gate.",
       "a": 0,
       "why": "The room has two windows and a door, each with a sensor on one input of an OR gate. Any one of them opened gives a HIGH and starts the alarm (L3, OR gate, An application).",
       "ow": [
        null,
        "The system that needs all conditions together is the seat belt alarm, and that one uses the AND gate (L3, AND gate)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "A gated D-Latch changes its output only when the clock level is 1.",
       "a": 0,
       "why": "When CLK = 1, D passes through to Q (transparent). When CLK = 0, Q holds its previous value (opaque) (L8, D latch).",
       "ow": [
        null,
        "False would mean that Q can change while CLK = 0, but then the latch is opaque and keeps its old value (L8, D latch)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "The output of an exclusive-OR is 0 if the inputs are opposite.",
       "a": 1,
       "why": "The XOR output is 1 when the inputs are at opposite levels, and 0 when they are the same (L3, XOR gate truth table).",
       "ow": [
        "The gate that gives 0 for opposite inputs is the exclusive-NOR (L3, XNOR gate).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "When a Boolean variable is multiplied by its complement, the result is the variable.",
       "a": 1,
       "why": "Rule 8: A . A' = 0. The result is always 0, not the variable (L4, Rules of Boolean algebra).",
       "ow": [
        "The product that gives the variable back is A . A = A (rule 7); with the complement one of the two inputs is always 0 (L4).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "An error in a given code can be detected by verifying the parity bit.",
       "a": 0,
       "why": "The receiver checks the number of 1s in the group: if it is odd in an even-parity system, an error has occurred (L2, Error detecting code).",
       "ow": [
        null,
        "False would deny the use of the parity bit; its only limit is that it detects a single bit error and cannot check for two errors (L2)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "Adder, Subtractor and Mux are examples of Combinational circuits.",
       "a": 0,
       "why": "They consist of logic gates only and have no memory (L6, Types and examples of combinational circuits).",
       "ow": [
        null,
        "False would need one of them to remember a previous output, but all three depend only on their current inputs (L6)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "A 1-to-8 MUX requires 2 selection lines.",
       "a": 1,
       "why": "With n select lines a multiplexer has at most 2<sup>n</sup> inputs. For 8 lines, 2<sup>3</sup> = 8, so 3 select lines are needed (L7, Multiplexer). \"1-to-8\" is the paper's wording for 1 of 8.",
       "ow": [
        "Two select lines can choose only between 2<sup>2</sup> = 4 lines, not 8 (L7, Multiplexer).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "A half-adder has a carry output only.",
       "a": 1,
       "why": "A half-adder has two outputs: a sum bit S and a carry bit C (L6, Half-adder).",
       "ow": [
        "The sum output is missing from the sentence: S = A XOR B is produced beside C = AB (L6, Half-adder).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "When the input bits are both “1” and the input carry bit is “1”, the sum output of a full adder is “1”.",
       "a": 0,
       "why": "1 + 1 + 1 = 11 in binary, so the sum is 1 and the output carry is 1 (last row of the full-adder table, L6).",
       "ow": [
        null,
        "Sum = 0 belongs to the rows with exactly two 1s, such as 1 + 1 + 0 = 10 (L6, Full-adder truth table)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "An edge-triggered D flip-flop changes state whenever the D input changes.",
       "a": 1,
       "why": "Q changes only on the triggering edge of the clock. Between edges Q holds its previous value, whatever D does (L8, D flip-flop; course book 5.2). The printed solution of this paper marks it True, which disagrees with the lecture and with the printed solution of the second-term 2022/2023 paper, where the same sentence about the \"D-Latch\" is marked False. The answer the lecture supports is False.",
       "ow": [
        "D may change at any time while the clock is HIGH or LOW without affecting the output, so a change of D alone does nothing (course book 5.2).",
        null
       ],
       "key": "The printed solution marks this sentence True (√), against the lecture."
      },
      {
       "type": "tf",
       "q": "CRC code is used to detect and correct a single-bit error in a transmitted code.",
       "a": 1,
       "why": "CRC (cyclic redundancy check) is an error detection code: it detects errors but is not used to correct them. The code used to detect and correct a single-bit error is the Hamming code ‡.",
       "ow": [
        "True describes the Hamming code, not CRC ‡. The lecture teaches the parity bit as its error detecting code (L2).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "Logic analyzers are used for measurements of multiple digital signals.",
       "a": 0,
       "why": "The course book says it word for word: logic analyzers measure multiple digital signals, with 16 to 136 input channels (L1, Test instruments; course book, printed p. 36).",
       "ow": [
        null,
        "The instrument that suits only a few signals (two or four channels) is the oscilloscope, not the logic analyzer (course book, printed p. 36)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      }
     ]
    },
    {
     "title": "Question 1 · B. Multiple choice",
     "marks": "10 marks",
     "items": [
      {
       "type": "mcq",
       "q": "A pulse in a certain waveform has a frequency of 50 Hz. It repeats itself every",
       "o": [
        "1 ms",
        "20 ms",
        "50 ms",
        "100 ms"
       ],
       "a": 1,
       "why": "T = 1/f = 1/50 = 0.02 s = 20 ms (L1, Digital waveforms; course book, Chapter 1 exercises).",
       "ow": [
        "1 ms is the period of a 1 kHz (1000 Hz) waveform.",
        null,
        "50 ms copies the number of the frequency; its frequency would be 20 Hz.",
        "100 ms is the period of a 10 Hz waveform."
       ],
       "key": "The printed solution underlines: 20 ms."
      },
      {
       "type": "mcq",
       "q": "In a certain digital waveform, the period is four times the pulse width. The duty cycle is",
       "o": [
        "25%",
        "50%",
        "75%",
        "100%"
       ],
       "a": 0,
       "why": "Duty cycle = (tw / T) × 100%. Here T = 4 tw, so (1/4) × 100% = 25% (L1, Digital waveforms).",
       "ow": [
        null,
        "50% would need a period of only twice the pulse width, a square wave.",
        "75% is the LOW part of this wave (3 of the 4 parts), not the HIGH part.",
        "100% would mean that the signal is always HIGH, with no pulse at all."
       ],
       "key": "The printed solution underlines: 25%."
      },
      {
       "type": "mcq",
       "q": "The An FPGA is a:",
       "o": [
        "field-programmable gate array",
        "fast programmable gate array",
        "field-programmable generic array",
        "flash process gate application"
       ],
       "a": 0,
       "why": "FPGA stands for field-programmable gate array (L1, Programmable logic; course book 1.3 and Key terms).",
       "ow": [
        null,
        "The F is for field: the user can program the device in the field; it does not mean fast.",
        "The G is for gate. Generic array logic is GAL, a kind of SPLD.",
        "None of these words is in the name except gate; flash is only a link technology."
       ],
       "key": "The printed solution underlines: field-programmable gate array."
      },
      {
       "type": "mcq",
       "q": "The output of an AND gate with inputs A, B and C is 0 (LOW) when:",
       "o": [
        "A = 0, B = 0, C = 0",
        "A = 0, B = 1, C = 1",
        "A = 1, B = 1, C = 1",
        "Both A = 0, B = 0, C = 0 and A = 0, B = 1, C = 1"
       ],
       "a": 3,
       "why": "The AND output is LOW when any input is LOW. Both listed cases have at least one 0, so both give 0 (L3, AND gate).",
       "ow": [
        "It does give 0, but it is not the only such case in the list: A = 0, B = 1, C = 1 gives 0 too.",
        "It does give 0, but it is not the only such case in the list: A = B = C = 0 gives 0 too.",
        "With all inputs HIGH the AND output is 1 (HIGH), the only case that gives 1.",
        null
       ],
       "key": "The printed solution underlines: Both A = 0, B = 0, C = 0 and A = 0, B = 1, C = 1."
      },
      {
       "type": "mcq",
       "q": "A flip-flop changes its state during the…..",
       "o": [
        "Complete operational cycle",
        "Rising edge of the clock pulse",
        "During clock level is 1",
        "Both the rising edge of the clock pulse and during clock level is 1"
       ],
       "a": 1,
       "why": "Flip-flops are edge-triggered: they change state only at the triggering edge of the clock, here the rising edge (L8, D flip-flop; course book 5.2).",
       "ow": [
        "During the whole cycle Q holds its value; it can change only at the one edge.",
        null,
        "Changing while the clock level is 1 is the behaviour of the D latch (transparent), not of the flip-flop.",
        "The level part is the D latch. The flip-flop reacts to the edge only, so this combined choice is wrong."
       ],
       "key": "The printed solution underlines: Rising edge of the clock pulse."
      },
      {
       "type": "mcq",
       "q": "The truth table for an S-R flip-flop has how many VALID states?",
       "o": [
        "1",
        "2",
        "3",
        "4"
       ],
       "a": 2,
       "why": "Set (S=1, R=0), Reset (S=0, R=1) and no change (S=0, R=0) are valid. S=R=1 is indeterminate, so it is not valid (L8, SR flip-flop table).",
       "ow": [
        "One would leave out two of the three working cases: set, reset and no change.",
        "Two counts only set and reset, and forgets the memory case S=R=0, which is valid.",
        null,
        "Four is the number of rows, but the row S=R=1 is invalid."
       ],
       "key": "The printed solution underlines: 3."
      },
      {
       "type": "mcq",
       "q": "The code that has an even-parity bit error is:",
       "o": [
        "1010011",
        "1101000",
        "1001000",
        "1110111"
       ],
       "a": 1,
       "why": "In an even-parity system the number of 1s must be even. 1101000 has three 1s, an odd number, so it has an error (L2, Error detecting code).",
       "ow": [
        "1010011 has four 1s, an even number, so there is no error.",
        null,
        "1001000 has two 1s, an even number, so there is no error.",
        "1110111 has six 1s, an even number, so there is no error."
       ],
       "key": "The printed solution underlines: 1101000."
      },
      {
       "type": "mcq",
       "q": "Which one of the following is not a valid rule of Boolean algebra?",
       "o": [
        "A+1=1",
        "A.1=1",
        "AA=A",
        "A+0=A"
       ],
       "a": 1,
       "why": "Rule 4 is A . 1 = A, not 1: when A = 0 the product 0 . 1 = 0 (L4, Rules of Boolean algebra).",
       "ow": [
        "A + 1 = 1 is rule 2, valid: one input of the OR is always 1.",
        null,
        "AA = A is rule 7, valid: 0 . 0 = 0 and 1 . 1 = 1.",
        "A + 0 = A is rule 1, valid: adding 0 changes nothing."
       ],
       "key": "The printed solution underlines: A.1=1."
      },
      {
       "type": "mcq",
       "q": "The Boolean expression X= (A+B) (C+D) represented:",
       "o": [
        "Two ORs ANDed together",
        "Two ANDs ORed together",
        "4-input AND gate",
        "4-input OR gate"
       ],
       "a": 0,
       "why": "A + B and C + D are two OR operations, and their outputs are multiplied (ANDed): a product-of-sums form (L4; L5, POS form).",
       "ow": [
        null,
        "Two ANDs ORed together is AB + CD, a sum-of-products form.",
        "A 4-input AND gate gives ABCD, with no plus sign.",
        "A 4-input OR gate gives A + B + C + D, with no multiplication."
       ],
       "key": "The printed solution underlines: Two ORs ANDed together."
      },
      {
       "type": "mcq",
       "q": "The 2’s complement of 11001101 is",
       "o": [
        "00111011",
        "00110100",
        "00110101",
        "00110011"
       ],
       "a": 3,
       "why": "Invert the bits: 00110010 (1's complement). Add 1: 00110011 (L2, 2's complement).",
       "ow": [
        "00111011 is not the inverse plus 1: the fourth bit from the right is wrong.",
        "00110100 is the right answer plus 1, so 1 was added twice.",
        "00110101 is two more than the right answer; inverting gives 00110010, then add only 1.",
        null
       ],
       "key": "The printed solution underlines: 00110011."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "1. Convert pair of decimal numbers to BCD, and add as indicated: 65+58",
       "ans": "BCD codes: 65 = 0110 0101 and 58 = 0101 1000 (L2, BCD).<pre>  0110 0101   (65)\n+ 0101 1000   (58)\n-----------\n  1011 1101\n  both &gt; 9, add 0110 to each\n+ 0110 0110\n-----------\n1 0010 0011</pre>Right digit: 0101 + 1000 = 1101 (13), not valid BCD. 1101 + 0110 = 1 0011, write 0011 and carry 1.<br>Left digit: 0110 + 0101 = 1011 (11), not valid BCD. 1011 + 0110 + carry 1 = 1 0010, write 0010 and carry 1.<br><b>Result: 0001 0010 0011 = 123</b>, and 65 + 58 = 123.<br>Rule: when a 4-bit sum is greater than 9, or gives a carry out, add 6 (0110) ‡.",
       "key": "The printed (handwritten) solution adds 0110 to both digits and gets 0001 0010 0011."
      },
      {
       "type": "written",
       "q": "2. Simplify the following Boolean expression:<br>[ A . B' (C + BD) + A' . B' ] C",
       "ans": "[AB'(C + BD) + A'B']C<br>= (AB'C + AB'BD + A'B')C (distributive law)<br>= (AB'C + 0 + A'B')C (B'B = 0)<br>= AB'CC + A'B'C (distributive law)<br>= AB'C + A'B'C (CC = C)<br>= B'C(A + A') (take B'C out)<br>= B'C . 1<br><b>= B'C</b><br>This is the worked example of the lecture (L4, Logic simplification).",
       "key": "The printed solution is the nine steps of the lecture, with the result B'C."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "1. In a 7-segment display, each of the seven segments is activated for various digits. Each digit can be represented by a BCD code, for segment ‘G’ derive the following:<br>i. A truth table using the variables abcd.<br>ii. SOP expression using a Karnaugh map.<br>iii. Implement the obtained expression using logic gates.<br>[Figure in words: the usual display with A on top, B and C on the right, D at the bottom, E and F on the left, and G the middle bar.]",
       "ans": "<b>i. Truth table.</b> The middle bar G is lit for the digits 2, 3, 4, 5, 6, 8 and 9. It is off for 0, 1 and 7. The codes 10 to 15 are not used in BCD: don't care (X).<pre>a b c d | G\n0 0 0 0 | 0\n0 0 0 1 | 0\n0 0 1 0 | 1\n0 0 1 1 | 1\n0 1 0 0 | 1\n0 1 0 1 | 1\n0 1 1 0 | 1\n0 1 1 1 | 0\n1 0 0 0 | 1\n1 0 0 1 | 1\n1 0 1 0 | X\n1 0 1 1 | X\n1 1 0 0 | X\n1 1 0 1 | X\n1 1 1 0 | X\n1 1 1 1 | X</pre><b>ii. K-map:</b><pre>ab\\cd 00  01  11  10\n00    0   0   1   1\n01    1   1   0   1\n11    X   X   X   X\n10    1   1   X   X</pre>Groups, using the X cells as 1:<br>rows 11 and 10 (eight cells): a<br>rows 01 and 11, columns 00 and 01: bc'<br>rows 00 and 10, columns 11 and 10 (wrap-around): b'c<br>column 10 (four cells): cd'<br><b>G = a + bc' + b'c + cd'</b><br>Cell 6 can be covered by bd' instead of cd', so G = a + bc' + b'c + bd' is equally right.<br><b>iii. Circuit:</b> three inverters for b, c and d, three 2-input AND gates for bc', b'c and cd', and one 4-input OR gate that also takes a. Since bc' + b'c = b XOR c, one XOR gate can replace two AND gates (L5, K-map with don't cares).",
       "key": "The printed solution: g = B'C + CD' + BC' + BC' + A. The term BC' is written twice; without the repetition it is the same answer."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023 · First term, English program",
   "meta": "First term 2022/2023 · 2 hours · 50 marks · CS202 · second level · English program · 3 questions · Dr. Mona Lackousha, Dr. Nora Niazy",
   "note": "Transcribed word for word from a typed copy with a printed solution (the file is named \"solved\"), quoted under each question. Every printed answer was checked again and is right. MCQ 3 is printed with a missing end (\"When the input to an inverter is\"); it asks what an inverter does. Choices such as \"Both a and b\" are written with their contents. The paper draws a bar for the complement; here it is written with a prime. The name Hamming code is not in the lectures or the course book.",
   "sections": [
    {
     "title": "Question 1 · A. True or False",
     "marks": "15 marks (1 each)",
     "items": [
      {
       "type": "tf",
       "q": "An analog quantity is one having continuous values.",
       "a": 0,
       "why": "It is the definition on the slide, word for word (L1, Digital and analog quantities).",
       "ow": [
        null,
        "Discrete values, not continuous ones, are the mark of a digital quantity (L1)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "The 1’s complement of the binary number 1100 is 0101.",
       "a": 1,
       "why": "Change every 0 to 1 and every 1 to 0: 1100 becomes 0011 (L2, 1's complement).",
       "ow": [
        "0101 is not the inverse: its last bits 01 do not match the inverse of 00, which is 11 (L2).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "The right most bit in a signed binary number is the sign bit.",
       "a": 1,
       "why": "The left most bit is the sign bit: 0 for positive, 1 for negative. The remaining bits are the magnitude (L2, Sign-magnitude form).",
       "ow": [
        "The right most bit is the least significant bit, part of the magnitude (L2).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "A full adder adds three bits and produces two outputs.",
       "a": 0,
       "why": "It accepts two input bits and an input carry, and generates a sum output and an output carry (L6, Full-adder).",
       "ow": [
        null,
        "Two input bits only is the half-adder; the full adder takes the input carry as its third bit (L6)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "A half adder has a carry output only.",
       "a": 1,
       "why": "A half-adder has two outputs: a sum bit S and a carry bit C (L6, Half-adder).",
       "ow": [
        "The sum output is missing from the sentence: S = A XOR B is produced beside C = AB (L6, Half-adder).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "The output of an exclusive-OR is 0 if the inputs are opposite.",
       "a": 1,
       "why": "The XOR output is 1 when the inputs are at opposite levels, and 0 when they are the same (L3, XOR gate truth table).",
       "ow": [
        "The gate that gives 0 for opposite inputs is the exclusive-NOR (L3, XNOR gate).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "An error in a given code can be detected by verifying the parity bit.",
       "a": 0,
       "why": "The receiver checks the number of 1s in the group: if it is odd in an even-parity system, an error has occurred (L2, Error detecting code).",
       "ow": [
        null,
        "False would deny the use of the parity bit; its only limit is that it detects a single bit error and cannot check for two errors (L2)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "The hexadecimal number system has 16 characters, four of which are alphabetic characters.",
       "a": 1,
       "why": "It has 16 characters: ten digits 0 to 9 and six letters A, B, C, D, E, F (L2, Hexadecimal number system).",
       "ow": [
        "Four letters would make only 14 characters with the ten digits, not 16 (L2).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "A NAND gate can be considered as an AND gate followed by a NOT gate.",
       "a": 0,
       "why": "A NOT-AND operation is known as the NAND operation: Z = (A.B)' (L3, NAND gate).",
       "ow": [
        null,
        "The gate that is an OR followed by a NOT is the NOR; the NAND table is exactly the inverted AND table (L3)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "When the input bits are both 0 and the input carry bit is 1, the sum output of a full adder 1",
       "a": 0,
       "why": "0 + 0 + 1 = 1, so the sum is 1 and the output carry is 0 (second row of the full-adder table, L6). The word \"is\" is missing in the paper.",
       "ow": [
        null,
        "Sum = 0 with an input carry of 1 needs exactly one more 1 on the inputs, such as 0 + 1 + 1 = 10 (L6)."
       ],
       "key": "The printed solution marks this sentence True (√)."
      },
      {
       "type": "tf",
       "q": "The power supply converts dc power into ac.",
       "a": 1,
       "why": "It is the reverse: the dc power supply converts the ac voltage from the wall outlet into a regulated dc voltage, because all digital circuits require dc voltage (L1; course book, Test and measurement instruments).",
       "ow": [
        "True reverses the two words: logic circuits need dc from 1.2 V to 5 V, not ac (course book, printed p. 40).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "The Hamming code is used to detect two-bit errors in a transmitted code.",
       "a": 1,
       "why": "The Hamming code is used to detect and correct a single-bit error ‡. The printed solution also says False. (The code can notice some two-bit errors, but this is not its described use ‡.)",
       "ow": [
        "True gives the wrong purpose: the usual sentence is \"detect and correct a single-bit error\" ‡.",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "A Seat Belt Alarm System, is an application to use XOR gate.",
       "a": 1,
       "why": "It uses an AND gate: the alarm sounds only when the ignition is on AND the belt is unbuckled AND the timer is running (L3, AND gate).",
       "ow": [
        "The XOR application of the lecture is detecting a failure in one of two identical circuits (L3).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "A 3-variable Karnaugh map has six cells.",
       "a": 1,
       "why": "The number of cells is the number of input combinations: 2<sup>3</sup> = 8 (L5, The Karnaugh map).",
       "ow": [
        "Six is 2 × 3, not 2<sup>3</sup>; no Karnaugh map has six cells, because the number is always a power of 2 (L5).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      },
      {
       "type": "tf",
       "q": "D-Latch called edge triggered.",
       "a": 1,
       "why": "The D latch is controlled by the clock level (transparent at CLK = 1). The device called edge-triggered is the D flip-flop (L8).",
       "ow": [
        "True describes the D flip-flop, whose Q changes only on the clock edge (L8).",
        null
       ],
       "key": "The printed solution marks this sentence False (X)."
      }
     ]
    },
    {
     "title": "Question 1 · B. Multiple choice",
     "marks": "10 marks (1 each)",
     "items": [
      {
       "type": "mcq",
       "q": "The binary number 101100111001010100001 can be written in octal as",
       "o": [
        "5471230<sub>8</sub>",
        "5471241<sub>8</sub>",
        "2634521<sub>8</sub>",
        "23162501<sub>8</sub>"
       ],
       "a": 1,
       "why": "Group the bits by three from the right: 101 100 111 001 010 100 001 = 5 4 7 1 2 4 1 (L2, Number representation).",
       "ow": [
        "The first five digits match, but the last two groups are 100 = 4 and 001 = 1, not 3 and 0.",
        null,
        "The first group is 101 = 5, so the number cannot start with 2.",
        "The 21 bits make seven octal digits, and this choice has eight."
       ],
       "key": "The printed solution underlines: 5471241<sub>8</sub>."
      },
      {
       "type": "mcq",
       "q": "In general, a multiplexer has",
       "o": [
        "One data input, several data outputs, and selection inputs",
        "One data input, one data output, and one selection input",
        "Several data inputs, several data outputs, and selection inputs",
        "Several data inputs, one data output, and selection inputs"
       ],
       "a": 3,
       "why": "It selects one of the many inputs to a single output, and the control (select) lines determine which input is routed (L7, Multiplexer).",
       "ow": [
        "One data input and several outputs is the demultiplexer.",
        "With one data input there is nothing to select.",
        "A multiplexer has a single output line, not several.",
        null
       ],
       "key": "The printed solution underlines: Several data inputs, one data output, and selection inputs."
      },
      {
       "type": "mcq",
       "q": "When the input to an inverter is",
       "o": [
        "Performs the NOT operation",
        "Changes a LOW to HIGH",
        "Changes a HIGH to LOW",
        "Does all of the above: performs the NOT operation, changes a LOW to HIGH and a HIGH to LOW"
       ],
       "a": 3,
       "why": "The question means what an inverter does: it performs the NOT operation, so LOW becomes HIGH and HIGH becomes LOW (L3, NOT gate). All three statements are true.",
       "ow": [
        "True, but incomplete: the two level changes are also what the inverter does.",
        "True, but it is only half of the operation; HIGH also becomes LOW.",
        "True, but it is only half of the operation; LOW also becomes HIGH.",
        null
       ],
       "key": "The printed solution underlines: Does all of the above: performs the NOT operation, changes a LOW to HIGH and a HIGH to LOW."
      },
      {
       "type": "mcq",
       "q": "The output of an AND gate is LOW when",
       "o": [
        "Any input is LOW",
        "No inputs are HIGH",
        "All inputs are HIGH",
        "Both when any input is LOW and when no inputs are HIGH"
       ],
       "a": 3,
       "why": "One LOW input is enough to make the AND output LOW, and with no HIGH inputs all of them are LOW, so the output is LOW too (L3, AND gate).",
       "ow": [
        "True, but the case \"no inputs are HIGH\" also gives LOW, so this is not the full answer.",
        "True, but one LOW input is already enough, so this is not the full answer.",
        "All inputs HIGH is the only case where the AND output is HIGH.",
        null
       ],
       "key": "The printed solution underlines: Both when any input is LOW and when no inputs are HIGH."
      },
      {
       "type": "mcq",
       "q": "The output of an OR gate is LOW when",
       "o": [
        "Any input is HIGH",
        "No inputs are HIGH",
        "All inputs are HIGH",
        "Both when any input is HIGH and when no inputs are HIGH"
       ],
       "a": 1,
       "why": "The OR output is LOW only when all of the inputs are LOW, that is, no inputs are HIGH (L3, OR gate).",
       "ow": [
        "One HIGH input is enough to make the OR output HIGH.",
        null,
        "With all inputs HIGH the OR output is HIGH too.",
        "It contains \"any input is HIGH\", which gives a HIGH output, so it cannot be right."
       ],
       "key": "The printed solution underlines: No inputs are HIGH."
      },
      {
       "type": "mcq",
       "q": "According to the associative law of addition,",
       "o": [
        "A + B = B + A",
        "A = A + A",
        "(A + B) + C = A + (B + C)",
        "A + 0 = A"
       ],
       "a": 2,
       "why": "The associative law of addition is about the grouping: A + (B + C) = (A + B) + C (L4, Laws of Boolean algebra).",
       "ow": [
        "Changing the order of the variables is the commutative law of addition.",
        "A + A = A is rule 5, not one of the laws.",
        null,
        "A + 0 = A is rule 1, not one of the laws."
       ],
       "key": "The printed solution underlines: (A + B) + C = A + (B + C)."
      },
      {
       "type": "mcq",
       "q": "S-R Latch is memory when",
       "o": [
        "S= 0, R = 0",
        "S = 0, R = 1",
        "S = 1, R = 0",
        "S = 1, R = 1"
       ],
       "a": 0,
       "why": "With S = 0 and R = 0 the output keeps its previous value, Q = Qprev: this is the memory state (L8, SR latch).",
       "ow": [
        null,
        "S = 0, R = 1 is reset: Q becomes 0, whatever it was.",
        "S = 1, R = 0 is set: Q becomes 1, whatever it was.",
        "S = 1, R = 1 is the invalid state, where Q and its complement are equal."
       ],
       "key": "The printed solution underlines: S= 0, R = 0."
      },
      {
       "type": "mcq",
       "q": "A logic circuit with an output X = A'B + ABC consists of",
       "o": [
        "two AND gates and one OR gate",
        "two AND gates, one OR gate and an inverter",
        "two AND gates, two OR gates and two inverters",
        "two AND gates, one OR gate and three inverters"
       ],
       "a": 1,
       "why": "One AND gate makes A'B, a second makes ABC, one OR gate adds them, and one inverter makes A' (L5, AND/OR implementation of an SOP expression).",
       "ow": [
        "The inverter that makes A' is missing from this list.",
        null,
        "The two product terms are added once, so one OR gate is enough, and only A is complemented.",
        "Only A is complemented, so one inverter is enough, not three."
       ],
       "key": "The printed solution underlines: two AND gates, one OR gate and an inverter."
      },
      {
       "type": "mcq",
       "q": "The 2’s complement of 110001100 is",
       "o": [
        "100110011",
        "001110100",
        "100110101",
        "010110011"
       ],
       "a": 1,
       "why": "Invert the bits: 001110011. Add 1: 001110100 (L2, 2's complement).",
       "ow": [
        "The first bit of the number is 1, so after inverting it must be 0; this choice starts with 1.",
        null,
        "The first bit must be 0 after inverting; this choice starts with 1.",
        "The inverse of 110001100 starts with 001, and this choice starts with 010."
       ],
       "key": "The printed solution underlines: 001110100."
      },
      {
       "type": "mcq",
       "q": "The code that has an odd-parity bit error is",
       "o": [
        "10110011",
        "11101000",
        "10011000",
        "11110111"
       ],
       "a": 1,
       "why": "In an odd-parity system the number of 1s must be odd. 11101000 has four 1s, an even number, so it has an error (L2, Error detecting code).",
       "ow": [
        "10110011 has five 1s, an odd number, so there is no error.",
        null,
        "10011000 has three 1s, an odd number, so there is no error.",
        "11110111 has seven 1s, an odd number, so there is no error."
       ],
       "key": "The printed solution underlines: 11101000."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "2A. Convert pair of decimal numbers to BCD, and add as indicated: 113+101",
       "ans": "BCD codes: 113 = 0001 0001 0011 and 101 = 0001 0000 0001 (L2, BCD).<pre>  0001 0001 0011   (113)\n+ 0001 0000 0001   (101)\n----------------\n  0010 0001 0100</pre>Every 4-bit sum is 9 or less (2, 1, 4) and there is no carry, so no correction by 6 is needed ‡.<br><b>Result: 0010 0001 0100 = 214</b>, and 113 + 101 = 214.",
       "key": "The printed solution gives 0010 0001 0100."
      },
      {
       "type": "written",
       "q": "2B. Using Boolean algebra to simplify the following function:<br>1) F(X,Y,Z) = X'Y'Z + YZ + XZ",
       "ans": "F = X'Y'Z + YZ + XZ<br>= Z(X'Y' + Y) + XZ (take Z out)<br>= Z(X' + Y) + XZ (rule 11: Y + Y'X' = Y + X')<br>= X'Z + YZ + XZ<br>= Z(X' + X + Y)<br>= Z(1 + Y) (X' + X = 1)<br><b>= Z</b><br>(L4, rules 6, 2 and 11)",
       "key": "The printed solution gives the same steps and F = Z."
      }
     ]
    },
    {
     "title": "Question 3",
     "marks": "15 marks",
     "items": [
      {
       "type": "written",
       "q": "3A. Design a circuit that accepts four inputs A, B, C and D. The circuit is to obtain 1 when half or more of the inputs are 1’s otherwise it gives an output “zero”. (Using K-map).",
       "ans": "\"Half or more\" of four inputs means two, three or four 1s.<br><b>1. Truth table:</b><pre>A B C D | Y\n0 0 0 0 | 0\n0 0 0 1 | 0\n0 0 1 0 | 0\n0 0 1 1 | 1\n0 1 0 0 | 0\n0 1 0 1 | 1\n0 1 1 0 | 1\n0 1 1 1 | 1\n1 0 0 0 | 0\n1 0 0 1 | 1\n1 0 1 0 | 1\n1 0 1 1 | 1\n1 1 0 0 | 1\n1 1 0 1 | 1\n1 1 1 0 | 1\n1 1 1 1 | 1</pre><b>2. K-map:</b><pre>AB\\CD 00  01  11  10\n00    0   0   1   0\n01    0   1   1   1\n11    1   1   1   1\n10    0   1   1   1</pre>Eleven 1s. Each group has four cells, one group for each pair of inputs:<br>row AB = 11: AB<br>column CD = 11: CD<br>rows 11, 10 with columns 01, 11: AD<br>rows 11, 10 with columns 11, 10: AC<br>rows 01, 11 with columns 01, 11: BD<br>rows 01, 11 with columns 11, 10: BC<br><b>3. Y = AB + AC + AD + BC + BD + CD</b><br><b>4. Logic diagram:</b> six 2-input AND gates, one for each pair, and one 6-input OR gate.<br>(L5, Examples sheet, problem 2)",
       "key": "The printed solution gives the same truth table and K-map: Output = AB+CD+CB+AD+DB+AC."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2022/2023 · Form A",
   "meta": "First term 2022/2023 · 1 hour · 20 marks · CS202 · second level · form A · 2 questions · Dr. Mona Lackousha",
   "note": "Transcribed word for word from a typed copy with the solution printed under each question; that solution is quoted. The figures are described in words. The answers here are the printed ones with the missing steps added. The printed 15 KB is a rounded value: 15,000 / 1024 = 14.65.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "i. What is the frequency of the waveform in the following Figure?<br>[Figure in words: a square wave that starts at 0 ms. It is HIGH from 0 to 2 ms, LOW from 2 to 4 ms, HIGH from 4 to 6 ms, LOW from 6 to 8 ms, and so on up to 18 ms.]",
       "ans": "One full cycle is from one rising edge to the next: from 0 to 4 ms, so T = 4 ms = 4 × 10<sup>-3</sup> s.<br>f = 1/T = 1 / (4 × 10<sup>-3</sup>) = <b>250 Hz</b> (L1, Digital waveforms).",
       "key": "The printed solution: T = 4 msec, F = 250 Hz."
      },
      {
       "type": "written",
       "q": "ii. Is the pulse waveform in the following Figure periodic or nonperiodic?<br>[Figure in words: a square wave that starts at 0 ms. It is HIGH from 0 to 2 ms, LOW from 2 to 4 ms, HIGH from 4 to 6 ms, LOW from 6 to 8 ms, and so on up to 18 ms.]",
       "ans": "<b>Periodic.</b> The same pulse repeats itself at a fixed interval, every 4 ms (L1, Waveform characteristics).",
       "key": "The printed solution: periodic."
      },
      {
       "type": "written",
       "q": "iii. Determine the duty cycle of the waveform in the following Figure?<br>[Figure in words: a square wave that starts at 0 ms. It is HIGH from 0 to 2 ms, LOW from 2 to 4 ms, HIGH from 4 to 6 ms, LOW from 6 to 8 ms, and so on up to 18 ms.]",
       "ans": "Pulse width tw = 2 ms (HIGH from 0 to 2 ms), period T = 4 ms.<br>Duty cycle = (tw / T) × 100% = (2 / 4) × 100% = <b>50%</b> (L1, Digital waveforms).",
       "key": "The printed solution: (2/4) × 100 = 50%."
      },
      {
       "type": "written",
       "q": "iv. What is the total serial transfer time for the eight bits in the following Figure? What is the total parallel transfer time?<br>[Figure in words: a waveform over eight bit times of 1 µs each, from 0 to 8 µs. It is HIGH from 0 to 1, LOW from 1 to 2, HIGH from 2 to 3, LOW from 3 to 4, HIGH from 4 to 7 and LOW from 7 to 8 µs.]",
       "ans": "Each bit takes 1 µs.<br><b>Serial:</b> the bits go one after the other: 8 × 1 µs = <b>8 µs</b>.<br><b>Parallel:</b> all eight bits go at the same time on eight lines: <b>1 µs</b>.<br>The bits themselves, left to right, are 1 0 1 0 1 1 1 0 (L1, Data transfer).",
       "key": "The printed solution: serial 8 µsec, parallel 1 µsec."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "i. Convert pair of decimal numbers to binary and add using the 2’s complement form: -46 and 25.",
       "ans": "Use 8 bits (L2, 2's complement).<br>+46 = 00101110<br>+25 = 00011001<br>-46: invert +46 and add 1:<br>11010001 + 1 = 11010010<pre>  11010010   (-46)\n+ 00011001   (+25)\n----------\n  11101011</pre>The sign bit is 1, so the result is negative. Its 2's complement is 00010101 = 21.<br><b>Result: 11101011 = -21</b>, and -46 + 25 = -21.",
       "key": "The printed solution: 11010010 + 00011001 = 11101011."
      },
      {
       "type": "written",
       "q": "ii. An audio file has a length of 2 minutes and sampling rate of 100 samples /sec. Each sample is represented in 10 bits. Calculate the size of the file in Kilobytes.",
       "ans": "Length: 2 × 60 = 120 seconds<br>Number of samples: 120 × 100 = 12,000<br>Sampling resolution: 10 bits<br>Size in bits: 12,000 × 10 = 120,000 bits<br>Size in bytes: 120,000 / 8 = 15,000 bytes<br>Size in kilobytes: 15,000 / 1024 = 14.65, <b>about 15 KB</b> (L1, Size of an audio file).",
       "key": "The printed solution: 15,000/1024 = 15 KBs."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm Exam 2022/2023 · Form B",
   "meta": "First term 2022/2023 · 1 hour · 20 marks · CS202 · second level · form B · 2 questions · Dr. Mona Lackousha",
   "note": "Transcribed word for word from a typed copy with the solution printed under each question; that solution is quoted. The figures are described in words. Question 1 is the same as in form A. The printed solution divides by 1000 to get 27 KB, while form A and the lecture divide by 1024; both results are given.",
   "sections": [
    {
     "title": "Question 1",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "i. What is the frequency of the waveform in the following Figure?<br>[Figure in words: a square wave that starts at 0 ms. It is HIGH from 0 to 2 ms, LOW from 2 to 4 ms, HIGH from 4 to 6 ms, LOW from 6 to 8 ms, and so on up to 18 ms.]",
       "ans": "One full cycle is from one rising edge to the next: from 0 to 4 ms, so T = 4 ms = 4 × 10<sup>-3</sup> s.<br>f = 1/T = 1 / (4 × 10<sup>-3</sup>) = <b>250 Hz</b> (L1, Digital waveforms).",
       "key": "The printed solution: T = 4 msec, F = 250 Hz."
      },
      {
       "type": "written",
       "q": "ii. Is the pulse waveform in the following Figure periodic or nonperiodic?<br>[Figure in words: a square wave that starts at 0 ms. It is HIGH from 0 to 2 ms, LOW from 2 to 4 ms, HIGH from 4 to 6 ms, LOW from 6 to 8 ms, and so on up to 18 ms.]",
       "ans": "<b>Periodic.</b> The same pulse repeats itself at a fixed interval, every 4 ms (L1, Waveform characteristics).",
       "key": "The printed solution: periodic."
      },
      {
       "type": "written",
       "q": "iii. Determine the duty cycle of the waveform in the following Figure?<br>[Figure in words: a square wave that starts at 0 ms. It is HIGH from 0 to 2 ms, LOW from 2 to 4 ms, HIGH from 4 to 6 ms, LOW from 6 to 8 ms, and so on up to 18 ms.]",
       "ans": "Pulse width tw = 2 ms (HIGH from 0 to 2 ms), period T = 4 ms.<br>Duty cycle = (tw / T) × 100% = (2 / 4) × 100% = <b>50%</b> (L1, Digital waveforms).",
       "key": "The printed solution: (2/4) × 100 = 50%."
      },
      {
       "type": "written",
       "q": "iv. What is the total serial transfer time for the eight bits in the following Figure? What is the total parallel transfer time?<br>[Figure in words: a waveform over eight bit times of 1 µs each, from 0 to 8 µs. It is HIGH from 0 to 1, LOW from 1 to 2, HIGH from 2 to 3, LOW from 3 to 4, HIGH from 4 to 7 and LOW from 7 to 8 µs.]",
       "ans": "Each bit takes 1 µs.<br><b>Serial:</b> the bits go one after the other: 8 × 1 µs = <b>8 µs</b>.<br><b>Parallel:</b> all eight bits go at the same time on eight lines: <b>1 µs</b>.<br>The bits themselves, left to right, are 1 0 1 0 1 1 1 0 (L1, Data transfer).",
       "key": "The printed solution: serial 8 µsec, parallel 1 µsec."
      }
     ]
    },
    {
     "title": "Question 2",
     "marks": "10 marks",
     "items": [
      {
       "type": "written",
       "q": "iii. Convert pair of decimal numbers to binary and add using the 2’s complement form: -92 and 35.",
       "ans": "Use 8 bits (L2, 2's complement).<br>+92 = 01011100<br>+35 = 00100011<br>-92: invert +92 and add 1:<br>10100011 + 1 = 10100100<pre>  10100100   (-92)\n+ 00100011   (+35)\n----------\n  11000111</pre>The sign bit is 1, so the result is negative. Its 2's complement is 00111001 = 57.<br><b>Result: 11000111 = -57</b>, and -92 + 35 = -57.",
       "key": "The printed solution: 10100100 + 00100011 = 11000111."
      },
      {
       "type": "written",
       "q": "iv. An audio file has a length of 3 minutes and sampling rate of 120 samples /sec. Each sample is represented in 10 bits. Calculate the size of the file in Kilobytes.",
       "ans": "Length: 3 × 60 = 180 seconds<br>Number of samples: 180 × 120 = 21,600<br>Sampling resolution: 10 bits<br>Size in bits: 21,600 × 10 = 216,000 bits<br>Size in bytes: 216,000 / 8 = 27,000 bytes<br>Size in kilobytes: the printed solution divides by 1000 and gets <b>27 KB</b>. The lecture divides by 1024: 27,000 / 1024 = 26.37 KB. Write the division you use; the steps are the same (L1, Size of an audio file).",
       "key": "The printed solution: 27000/1000 = 27 KBs."
      }
     ]
    }
   ]
  }
 ]
};
