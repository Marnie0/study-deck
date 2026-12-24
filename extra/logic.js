// Practice questions written for Study Deck (not the professor's), per lecture.
window.EXTRA = window.EXTRA || {};
EXTRA.logic = {
 "1": [
  {
   "q": "An audio file is 4 minutes long, sampled at 256 samples/sec with 8 bits per sample. Its size in kilobytes (1 KB = 1024 bytes) is",
   "o": [
    [
     "480 KB",
     "This forgets to divide the bits by 8: 491,520 / 1024 = 480 is the size in kilobits."
    ],
    [
     "1 KB",
     "This uses 4 as the length in seconds. The four minutes must be changed to 240 seconds."
    ],
    [
     "60 KB",
     "Correct. 240 × 256 × 8 = 491,520 bits, which is 61,440 bytes, and 61,440 / 1024 = 60 KB."
    ],
    [
     "7.5 KB",
     "This divides by 8 twice. The size in bytes is 61,440, and only 1024 is left to divide by."
    ]
   ],
   "a": 2
  },
  {
   "q": "The sampling rate of a recording is doubled and nothing else changes. The file size",
   "o": [
    [
     "stays the same, only the quality changes",
     "The number of samples enters the size directly, so more samples per second need more bits."
    ],
    [
     "becomes half",
     "The size is proportional to the rate, so a higher rate can only increase it."
    ],
    [
     "doubles, and the quality is higher",
     "Correct. Size = rate × seconds × resolution, so doubling the rate doubles the size, and a higher rate gives higher quality."
    ],
    [
     "becomes four times as large",
     "Four times would need two factors to double, for example both the rate and the resolution."
    ]
   ],
   "a": 2
  },
  {
   "q": "A wave has a duty cycle of 30% and a frequency of 500 Hz. How long is it LOW in each period?",
   "o": [
    [
     "0.6 ms",
     "This is the pulse width, the HIGH time: 30% of 2 ms. The question asks for the LOW time."
    ],
    [
     "1.4 ms",
     "Correct. T = 1/500 = 2 ms, tw = 0.3 × 2 = 0.6 ms, and LOW = 2 − 0.6 = 1.4 ms."
    ],
    [
     "2 ms",
     "This is the whole period, HIGH and LOW together."
    ],
    [
     "0.7 ms",
     "70% is the right fraction, but it was taken from 1 ms. The period of 500 Hz is 2 ms."
    ]
   ],
   "a": 1
  },
  {
   "q": "Sixteen bits are ready on a clock of 1 MHz. How much time does an 8-line parallel link need, sending 8 bits at each clock period?",
   "o": [
    [
     "16 µs",
     "This is the serial time on one line: 16 bits × 1 µs. Eight lines carry eight bits together."
    ],
    [
     "8 µs",
     "This counts one bit time for each line. All the lines work in the same period."
    ],
    [
     "1 µs",
     "One period moves only one group of 8 bits, so eight bits would still be waiting."
    ],
    [
     "2 µs",
     "Correct. T = 1/(1 MHz) = 1 µs, and the 16 bits make two groups of 8, so 2 × 1 µs."
    ]
   ],
   "a": 3
  },
  {
   "q": "In a timing diagram A = 1010101, B = 0110011 and C = 0001111 over bit times 1 to 7. In which bit time is A LOW while B and C are both HIGH?",
   "o": [
    [
     "Bit time 6",
     "Correct. In bit time 6 the columns read A = 0, B = 1, C = 1."
    ],
    [
     "Bit time 7",
     "In bit time 7 all three waveforms are HIGH, so A is not LOW there."
    ],
    [
     "Bit time 2",
     "In bit time 2 A is LOW and B is HIGH, but C is still LOW."
    ],
    [
     "Bit time 5",
     "In bit time 5 A and C are HIGH and B is LOW, the opposite of what is asked for A and B."
    ]
   ],
   "a": 0
  },
  {
   "q": "A data line is normally at the HIGH level, drops to LOW for 3 µs and returns to HIGH. This is",
   "o": [
    [
     "a positive-going pulse with a rising edge first",
     "A positive-going pulse starts from LOW. Here the normal level is HIGH and the first change is a fall."
    ],
    [
     "a periodic waveform with a period of 3 µs",
     "One pulse alone does not repeat, and 3 µs is its width, not a period."
    ],
    [
     "a negative-going pulse with the falling edge first",
     "Correct. It goes from HIGH to LOW and back to HIGH, so its leading change is the falling edge."
    ],
    [
     "an unacceptable logic level for 3 µs",
     "LOW is an accepted level. The unacceptable region is the voltage between VL(max) and VH(min)."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which device can be programmed only one time?",
   "o": [
    [
     "GAL",
     "A GAL is basically a PAL that can be reprogrammed many times."
    ],
    [
     "PAL",
     "Correct. A PAL has a programmable AND array and a fixed OR array and is programmed one time."
    ],
    [
     "FPGA",
     "The book describes the FPGA by its logic blocks, interconnections and I/O blocks, not as a one-time device; volatile types are reloaded after each power-off."
    ],
    [
     "Fixed-function IC",
     "Its function is set by the manufacturer and cannot be altered, so the user does not program it at all."
    ]
   ],
   "a": 1
  },
  {
   "q": "A technician must see the logic levels of 32 bus lines at the same time. The suitable instrument is",
   "o": [
    [
     "a digital multimeter",
     "A DMM reads one voltage, current or resistance and is generally not used for digital signals."
    ],
    [
     "an oscilloscope with two channels",
     "It shows the timing and amplitude of a few signals; two channels cannot cover 32 lines."
    ],
    [
     "a dc power supply",
     "It feeds the circuit with regulated dc voltage and measures nothing on the bus lines."
    ],
    [
     "a logic analyzer",
     "Correct. It has from 16 to 136 input channels and is made for the levels of a large number of digital signals."
    ]
   ],
   "a": 3
  },
  {
   "q": "A PLD designer finds a wrong output during functional simulation. The next action is to",
   "o": [
    [
     "return to design entry and correct the design",
     "Correct. The book says that flaws found by the simulation are corrected by going back to design entry."
    ],
    [
     "download the bitstream to the device",
     "Download is the last step, after a design that passed its simulations. It would put the error in the chip."
    ],
    [
     "run the timing simulation to remove the error",
     "Timing simulation checks the propagation delays after mapping. It does not repair wrong logic."
    ],
    [
     "replace the fixed-function ICs on the board",
     "The design is still software at this step, and changing it without replacing parts is the advantage of a PLD."
    ]
   ],
   "a": 0
  },
  {
   "q": "A wave is HIGH for 6 µs and LOW for 2 µs, again and again. Its frequency is",
   "o": [
    [
     "500 kHz",
     "This is 1/(2 µs), the reciprocal of the LOW time only."
    ],
    [
     "125 kHz",
     "Correct. T = 6 + 2 = 8 µs and f = 1/(8 µs) = 125 kHz."
    ],
    [
     "167 kHz",
     "This is 1/(6 µs), which uses the pulse width instead of the period."
    ],
    [
     "250 kHz",
     "This uses a period of 4 µs, the difference between HIGH and LOW. The two times must be added."
    ]
   ],
   "a": 1
  },
  {
   "q": "On a 14-pin DIP seen from the top with the notch upward, pin 14 is",
   "o": [
    [
     "at the bottom right",
     "Pin 8 is there: after pin 7 at the bottom left the count crosses to the right side."
    ],
    [
     "at the top left",
     "The top left pin beside the identifier is always pin 1."
    ],
    [
     "at the top right",
     "Correct. The numbers go down the left side, across, and up the right side, so the highest number is to the right of the notch."
    ],
    [
     "at the bottom left",
     "Pin 7 is there, the last one of the left side."
    ]
   ],
   "a": 2
  },
  {
   "q": "In a computer sound system, which block changes the digital data into a voltage that follows the music?",
   "o": [
    [
     "The linear amplifier",
     "The amplifier only makes the analog voltage larger, after it has already been converted."
    ],
    [
     "The ADC",
     "An ADC works in the other direction, from analog to digital, and is used during recording."
    ],
    [
     "The speaker",
     "The speaker changes the amplified voltage into sound waves by the vibration of its cone."
    ],
    [
     "The DAC in the sound card",
     "Correct. The digital-to-analog converter gives the analog voltage that is then amplified and fed to the speaker."
    ]
   ],
   "a": 3
  }
 ],
 "2": [
  {
   "q": "Compute 33 − 70 in 8-bit 2's complement. The result is",
   "o": [
    [
     "11011010",
     "This is the 1's complement form of −37. The +1 was forgotten when 70 was made negative."
    ],
    [
     "00100101",
     "This is +37. The result of 33 − 70 must be negative, with sign bit 1."
    ],
    [
     "11011011",
     "Correct. 00100001 + 10111010 = 11011011, and its 2's complement is 00100101 = 37, so −37."
    ],
    [
     "01100111",
     "This is 103, the sum 33 + 70. The second number was not complemented."
    ]
   ],
   "a": 2
  },
  {
   "q": "(3A7)<sub>16</sub> in octal is",
   "o": [
    [
     "(1647)<sub>8</sub>",
     "Correct. 0011 1010 0111 grouped by three is 001 110 100 111 = 1 6 4 7."
    ],
    [
     "(3127)<sub>8</sub>",
     "This writes A as 12 in octal beside the other digits. The bits must be grouped again by three."
    ],
    [
     "(935)<sub>8</sub>",
     "935 is the decimal value, and the digit 9 does not exist in octal."
    ],
    [
     "(7461)<sub>8</sub>",
     "The digits are right but in the reverse order. The group from the left is the first digit."
    ]
   ],
   "a": 0
  },
  {
   "q": "What decimal number does 1011 represent in 4-bit 2's complement?",
   "o": [
    [
     "11",
     "This reads the bits as an unsigned number, 8 + 2 + 1. In a signed form the leftmost 1 means negative."
    ],
    [
     "−3",
     "This is the sign-magnitude reading: sign 1 and magnitude 011."
    ],
    [
     "−4",
     "This is the 1's complement reading: inverting gives 0100. One must still be added."
    ],
    [
     "−5",
     "Correct. Inverting gives 0100, adding 1 gives 0101 = 5, so the number is −5."
    ]
   ],
   "a": 3
  },
  {
   "q": "276 + 58 in BCD: which groups need the correction by 6? ‡",
   "o": [
    [
     "Only the group of the units",
     "6 + 8 = 14 needs it, but then 7 + 5 + 1 = 13 in the tens is also greater than 9."
    ],
    [
     "The groups of the units and the tens",
     "Correct. The units give 14 and the tens 13, both greater than 9; the hundreds give 2 + 1 = 3. The result is 334 ‡."
    ],
    [
     "All three groups",
     "The hundreds give only 2 + 0 + 1 = 3, a valid code, and adding 6 there would spoil the result."
    ],
    [
     "No group needs it",
     "The decimal sum 334 has carries in two places, and each carry between digits means a correction."
    ]
   ],
   "a": 1
  },
  {
   "q": "The even-parity word 1011010 is sent. Two of its bits change on the way. The receiver",
   "o": [
    [
     "finds the error, since any change alters the count of 1s",
     "Two changes alter the count by 0 or 2, so an even count stays even."
    ],
    [
     "finds the error and corrects the two bits",
     "A parity bit never tells which bit is wrong, so it cannot correct even one bit ‡."
    ],
    [
     "does not find any error",
     "Correct. After two changes the number of 1s is still even, and the check passes."
    ],
    [
     "finds the error only if the parity bit itself changed",
     "Changing the parity bit and another bit is also two changes, and the count again stays even."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which of these numbers is written in a system where it cannot exist?",
   "o": [
    [
     "(1A9)<sub>16</sub>",
     "Hexadecimal has the digits 0 to 9 and the letters A to F, so all three characters are allowed."
    ],
    [
     "(1787)<sub>8</sub>",
     "Correct. The digits of octal are 0 to 7, so the digit 8 is not allowed in it."
    ],
    [
     "(1010)<sub>10</sub>",
     "The digits 1 and 0 are also decimal digits. This is the number one thousand and ten."
    ],
    [
     "(10110)<sub>2</sub>",
     "It uses only 0 and 1, the two digits of the binary system."
    ]
   ],
   "a": 1
  },
  {
   "q": "(1101.101)<sub>2</sub> in decimal is",
   "o": [
    [
     "13.625",
     "Correct. 8 + 4 + 1 = 13, and 0.5 + 0.125 = 0.625."
    ],
    [
     "13.5",
     "The last 1 was dropped: it is in the third place after the point and is worth 0.125."
    ],
    [
     "13.3125",
     "The fraction was read with weights starting from 0.25. The first place after the point is 0.5."
    ],
    [
     "11.625",
     "The whole part is 1101 = 8 + 4 + 1 = 13. The value 11 would be 1011."
    ]
   ],
   "a": 0
  },
  {
   "q": "A register holds 1001 0110. Read once as unsigned binary and once as BCD, it means",
   "o": [
    [
     "96 and 150",
     "The two readings are swapped: the weights 128, 16, 4, 2 belong to binary and give 150."
    ],
    [
     "150 and 906",
     "BCD has one digit for each group: 1001 = 9 and 0110 = 6, so 96 with no zero between them."
    ],
    [
     "−22 and 96",
     "−22 is the sign-magnitude reading. The question says unsigned, so the first bit is worth 128."
    ],
    [
     "150 and 96",
     "Correct. 128 + 16 + 4 + 2 = 150, and as BCD 1001 = 9, 0110 = 6."
    ]
   ],
   "a": 3
  },
  {
   "q": "In binary 1 + 1 + 1 (two bits and an input carry) gives",
   "o": [
    [
     "sum 0, carry 1",
     "This is the result of 1 + 1 without an input carry, which is 10."
    ],
    [
     "sum 1, carry 0",
     "This is the result when only one of the three is 1."
    ],
    [
     "sum 1, carry 1",
     "Correct. 1 + 1 + 1 = 3 = 11 in binary. The picture on the slide prints 10 beside the right columns ‡."
    ],
    [
     "sum 3, carry 0",
     "A column can hold only 0 or 1. The value 3 is written as 11, with a carry."
    ]
   ],
   "a": 2
  },
  {
   "q": "0.4 is converted to binary with 4 bits after the point (cut, not rounded). The result is",
   "o": [
    [
     "0.1001",
     "This starts with 1, which is worth 0.5, already more than 0.4."
    ],
    [
     "0.0110",
     "Correct. 0.4 × 2 = 0.8 → 0, 1.6 → 1, 1.2 → 1, 0.4 → 0, read from the first to the last."
    ],
    [
     "0.0100",
     "This is only 0.25. The third multiplication, 0.6 × 2 = 1.2, gives another 1."
    ],
    [
     "0.0111",
     "This is 0.4375, larger than 0.4. The fourth multiplication, 0.2 × 2 = 0.4, gives 0."
    ]
   ],
   "a": 1
  },
  {
   "q": "In 8 bits, how is +45 written in 2's complement?",
   "o": [
    [
     "11010011",
     "This is −45. Only a negative number is changed by the 2's complement."
    ],
    [
     "11010010",
     "This is the 1's complement of 45, which stands for −45 in that form."
    ],
    [
     "10101101",
     "The sign bit 1 with the magnitude 45 is −45 in sign-magnitude form."
    ],
    [
     "00101101",
     "Correct. 45 = 32 + 8 + 4 + 1, and a positive number is written as it is in all three forms."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why is BCD called wasteful?",
   "o": [
    [
     "Six of the sixteen 4-bit codes are never used",
     "Correct. The states between 1010 and 1111 have no meaning in BCD, so part of the storage is lost."
    ],
    [
     "Each decimal digit needs a whole byte",
     "A decimal digit needs only 4 bits, half a byte. Two digits fit in one byte."
    ],
    [
     "It must carry an extra parity bit in each group",
     "Parity is a separate idea for detecting errors. BCD has no parity bit of its own."
    ],
    [
     "It cannot represent the digits 8 and 9",
     "The codes 1000 and 1001 are 8 and 9, the last two valid codes."
    ]
   ],
   "a": 0
  }
 ],
 "3": [
  {
   "q": "How many rows does the truth table of a 5-input OR gate have, and in how many of them is the output 0?",
   "o": [
    [
     "10 rows, output 0 in 1 of them",
     "10 is 5 x 2. Every added input doubles the number of combinations, so it is 2 to the power 5."
    ],
    [
     "32 rows, output 0 in 1 of them",
     "Correct. \\(2^5=32\\), and OR is LOW only in the row where all five inputs are 0."
    ],
    [
     "32 rows, output 0 in 31 of them",
     "This is the AND gate. An OR gate has 31 rows with output 1."
    ],
    [
     "25 rows, output 0 in 5 of them",
     "25 is 5 squared. The formula is 2 to the power n, not n squared."
    ]
   ],
   "a": 1
  },
  {
   "q": "A 3-input AND gate receives A = 1 1 0 1 1 0, B = 1 0 1 1 1 0 and C = 1 1 1 0 1 1 in six time intervals. What is the output X?",
   "o": [
    [
     "1 1 1 1 1 1",
     "This is the OR of the three waveforms. AND needs all three HIGH."
    ],
    [
     "1 0 0 1 1 0",
     "This is A AND B only. In the fourth interval C = 0, so X must be 0."
    ],
    [
     "0 1 1 1 0 1",
     "This is the NAND output, the complement of the required waveform."
    ],
    [
     "1 0 0 0 1 0",
     "Correct. All three inputs are HIGH together only in the first and fifth intervals."
    ]
   ],
   "a": 3
  },
  {
   "q": "A goes to both inputs of a NAND gate. The output of this gate and B go into a second NAND gate. The output of the second gate is",
   "o": [
    [
     "A + B'",
     "Correct. The first gate gives A', so the output is (A'B)' = A + B'."
    ],
    [
     "A + B",
     "This needs B to be inverted by a third NAND gate before the last gate."
    ],
    [
     "A'B",
     "This is the AND of A' and B. The last gate is a NAND, so it must be complemented."
    ],
    [
     "AB",
     "The AND circuit joins the output of the first NAND of A and B to both inputs of the second."
    ]
   ],
   "a": 0
  },
  {
   "q": "An AND gate is used as an enable/inhibit device in a frequency counter. During an enable pulse of 1 ms, 45 pulses reach the counter. The frequency is",
   "o": [
    [
     "45 Hz",
     "The 45 pulses came in 1 ms, not in one second."
    ],
    [
     "22.5 kHz",
     "Dividing by 2 is for counting both edges. The number of whole pulses in 1 ms gives the frequency directly."
    ],
    [
     "45 kHz",
     "Correct. f = 45 / 1 ms = 45 000 pulses per second = 45 kHz."
    ],
    [
     "45 MHz",
     "This would need 45 pulses in 1 microsecond. 1 MHz means 1000 pulses in 1 ms."
    ]
   ],
   "a": 2
  },
  {
   "q": "A car has the seat belt alarm of the lecture. The driver turns the ignition on at t = 0 with the belt unbuckled, and buckles it after 12 s. For how long does the alarm sound?",
   "o": [
    [
     "30 s",
     "The timer input stays HIGH for 30 s, but input B goes LOW at 12 s and the AND output goes LOW with it."
    ],
    [
     "12 s",
     "Correct. All three inputs are HIGH only from 0 to 12 s. After that B is LOW."
    ],
    [
     "18 s",
     "This is the rest of the timer after the belt is buckled. In this time the alarm is silent."
    ],
    [
     "It never sounds",
     "At t = 0 the ignition is on, the belt is unbuckled and the timer is running, so it sounds at once."
    ]
   ],
   "a": 1
  },
  {
   "q": "A and B are the outputs of two identical circuits in parallel, connected to an XOR gate. Both circuits fail at the same moment and both outputs become stuck LOW. What does the XOR show?",
   "o": [
    [
     "HIGH, because there is a failure",
     "The XOR sees only the levels. A HIGH needs one input HIGH and the other LOW."
    ],
    [
     "HIGH, because both inputs are LOW",
     "Equal LOW inputs give HIGH in an XNOR or NOR gate, not in an XOR gate."
    ],
    [
     "It changes between HIGH and LOW",
     "Both inputs are stuck, so the output of the gate does not change."
    ],
    [
     "LOW, so this failure is not detected",
     "Correct. The inputs are equal, 0 XOR 0 = 0. The method detects a failure that makes the outputs differ."
    ]
   ],
   "a": 3
  },
  {
   "q": "The logic symbol of an AND gate has a bubble on each of its two inputs and no bubble on the output. Which gate has the same truth table?",
   "o": [
    [
     "NAND",
     "NAND is the same as an OR symbol with a bubble on each input (negative-OR)."
    ],
    [
     "XNOR",
     "XNOR gives 1 also when both inputs are HIGH. Here two HIGH inputs give 0."
    ],
    [
     "NOR",
     "Correct. A'B' = (A + B)'. This is the negative-AND symbol of the NOR gate."
    ],
    [
     "OR",
     "OR is LOW when both inputs are LOW, while this symbol gives HIGH in that row."
    ]
   ],
   "a": 2
  },
  {
   "q": "The number 10110100 is applied to eight inverters side by side. What appears on the outputs?",
   "o": [
    [
     "01001011",
     "Correct. Each bit is inverted alone, and the result is the 1's complement."
    ],
    [
     "01001100",
     "This is the 2's complement, which needs an adder to add 1. Inverters alone do not add."
    ],
    [
     "00101101",
     "This is the number read from right to left. No bit was inverted."
    ],
    [
     "11001011",
     "The first bit was left as a sign. All eight inverters work, so it becomes 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "X = (A OR B) AND (B NAND C). For how many of the 8 input combinations is X = 1?",
   "o": [
    [
     "3",
     "One row is missing. The rows are ABC = 010, 100, 101 and 110."
    ],
    [
     "4",
     "Correct. X = 1 for ABC = 010, 100, 101 and 110. BC = 11 is stopped by the NAND."
    ],
    [
     "5",
     "An extra row was counted. For ABC = 011 or 111 the NAND gives 0, so X = 0."
    ],
    [
     "6",
     "6 is the number of rows where A OR B = 1. Two of them have B = C = 1 and fail the NAND."
    ]
   ],
   "a": 1
  },
  {
   "q": "A programmable AND array serves input variables A, B and C with their complements. One 3-input AND gate is programmed for AB'C with fuse technology. How many fuses of this gate are blown?",
   "o": [
    [
     "3",
     "3 is the number of links left intact, one for each gate input."
    ],
    [
     "6",
     "6 is the number of columns (A, A', B, B', C, C'), that is the links on one row only."
    ],
    [
     "18",
     "18 is the number of all links of the gate. Blowing all of them leaves no variable connected."
    ],
    [
     "15",
     "Correct. 3 rows x 6 columns = 18 links, and one link stays intact on each row: 18 - 3 = 15."
    ]
   ],
   "a": 3
  },
  {
   "q": "A and B enter a NOR gate, and its output is joined to both inputs of a second NOR gate. The whole circuit acts as",
   "o": [
    [
     "an OR gate",
     "Correct. The second NOR with joined inputs is an inverter: ((A + B)')' = A + B."
    ],
    [
     "an AND gate",
     "To get AND from NOR gates, A and B must each be inverted first, then NORed: (A' + B')' = AB."
    ],
    [
     "a NAND gate",
     "The same connection with two NAND gates gives AND, and NAND never comes from ORing A and B."
    ],
    [
     "a NOR gate",
     "This is the output of the first gate alone. The second gate inverts it again."
    ]
   ],
   "a": 0
  },
  {
   "q": "X = 1 if ((A is 1 OR B is 1) AND (A is 1 AND B is 1)) OR (C is NOT 1). Which input makes X = 0?",
   "o": [
    [
     "A = 1, B = 1, C = 1",
     "P = 1 and Q = 1, so R = 1 and X = 1 although C = 1."
    ],
    [
     "A = 0, B = 0, C = 0",
     "C = 0 makes S = NOT C = 1, and the last OR gives X = 1."
    ],
    [
     "A = 1, B = 0, C = 1",
     "Correct. P = 1 but Q = 0, so R = 0. S = NOT 1 = 0, and X = 0 OR 0 = 0."
    ],
    [
     "A = 1, B = 0, C = 0",
     "R = 0 here, but C = 0 makes S = 1, so X = 1."
    ]
   ],
   "a": 2
  }
 ],
 "4": [
  {
   "q": "Simplify F = (A + B')(B + C)B'.",
   "o": [
    [
     "AB'C",
     "(A + B')B' is B' alone (the covering theorem T9), so A does not stay in the answer."
    ],
    [
     "B'C",
     "Correct. (A + B')B' = B', then B'(B + C) = B'B + B'C = B'C."
    ],
    [
     "B'",
     "The factor (B + C) still matters: at B = 0, C = 0 it is 0, so F is 0."
    ],
    [
     "0",
     "B'B = 0 removes only one part. The part B'C stays and is 1 at B = 0, C = 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "Simplify F = ((A' + B)' + AB)'.",
   "o": [
    [
     "A'",
     "Correct. (A' + B)' = AB', then AB' + AB = A, and its complement is A'."
    ],
    [
     "A",
     "This is the value before the outer bar is applied. The outer complement was forgotten."
    ],
    [
     "A'B",
     "At A = 0, B = 0 the inside is 0, so F = 1, but A'B gives 0."
    ],
    [
     "A' + B",
     "At A = 1, B = 1 the inside is 1, so F = 0, but A' + B gives 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which rule turns AB + (AB)'C into AB + C?",
   "o": [
    [
     "Rule 10, X + XY = X",
     "Rule 10 needs the same X in both terms. Here the second term has the complement of AB."
    ],
    [
     "Rule 12, (X + Y)(X + Z) = X + YZ",
     "Rule 12 starts from a product of two sums, and this expression is a sum of two terms."
    ],
    [
     "Rule 8, X . X' = 0",
     "Nothing is ANDed with its own complement inside one term here."
    ],
    [
     "Rule 11, X + X'Y = X + Y",
     "Correct. Take X = AB and Y = C: a rule letter can stand for a combination of variables."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many 2-input gates (AND, OR) are needed for A(B + C), and how many for AB + AC?",
   "o": [
    [
     "1 and 2",
     "A(B + C) has two operations, an OR and an AND, so one gate cannot do it."
    ],
    [
     "3 and 2",
     "The order is reversed. The factored form is the smaller one."
    ],
    [
     "2 and 3",
     "Correct. OR then AND in the first; two ANDs and one OR in the second."
    ],
    [
     "2 and 2",
     "The second form has two separate products and one sum, which makes three gates."
    ]
   ],
   "a": 2
  },
  {
   "q": "Simplify F = A'B'C' + A'BC' + AC'.",
   "o": [
    [
     "A'C'",
     "The third term AC' was lost. At A = 1, C = 0 the function is 1."
    ],
    [
     "C'",
     "Correct. A'C'(B' + B) + AC' = A'C' + AC' = C'(A' + A) = C'."
    ],
    [
     "A' + C'",
     "At A = 0, C = 1 this gives 1, but every term of F has C', so F is 0."
    ],
    [
     "1",
     "Every term contains C', so F is 0 whenever C = 1. It cannot be always 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "What is the dual of the theorem B + BC = B?",
   "o": [
    [
     "B' + B'C' = B'",
     "This complements the letters. The dual changes the operations and the constants, not the variables ‡."
    ],
    [
     "B . BC = BC",
     "Only one operation was changed. In the dual the AND inside BC must become an OR as well."
    ],
    [
     "B + (B + C) = B",
     "The first OR had to become an AND. This one is also false at B = 0, C = 1."
    ],
    [
     "B . (B + C) = B",
     "Correct. OR becomes AND and AND becomes OR: the covering theorem T9 and its dual."
    ]
   ],
   "a": 3
  },
  {
   "q": "Reduce G = (A'B)'(A + B) to its simplest form.",
   "o": [
    [
     "A",
     "Correct. (A + B')(A + B) = A + B'B = A by rule 12."
    ],
    [
     "A + B",
     "(A'B)' is not always 1. At A = 0, B = 1 it is 0, so G is 0 there."
    ],
    [
     "AB",
     "At A = 1, B = 0 both factors are 1, so G = 1, but AB is 0."
    ],
    [
     "B'",
     "At A = 0, B = 0 the factor (A + B) is 0, so G is 0, but B' is 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "Two students simplify the same function. One gets BC + AB' + B'C' and the other gets BC + AC + B'C'. What is right?",
   "o": [
    [
     "Only the first is right, because a simplified form is unique",
     "A minimum form need not be unique ‡. The truth tables decide, and they agree in all eight rows."
    ],
    [
     "Only the second is right, because it has fewer bars",
     "The number of bars does not decide correctness; equal truth tables do."
    ],
    [
     "Both are right, because their truth tables are the same",
     "Correct. Both are 1 for ABC = 000, 011, 100, 101 and 111, and both have three terms of two literals."
    ],
    [
     "Both are wrong, because three terms can always be reduced",
     "No common factor or absorption is left, and brute force finds no two-term form."
    ]
   ],
   "a": 2
  },
  {
   "q": "In B.C + B'.D + C.D, what is the output when C = 1 and D = 1?",
   "o": [
    [
     "1 only when B = 1",
     "When B = 0 the term B'D is 1, so the output is 1 in that case too."
    ],
    [
     "1 for both values of B",
     "Correct. B = 1 gives BC = 1, B = 0 gives B'D = 1, so the term CD adds nothing."
    ],
    [
     "equal to B'",
     "At B = 1 the term BC = 1, so the output is 1 while B' is 0."
    ],
    [
     "0 for both values of B",
     "The term CD alone is already 1 when C = 1 and D = 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "A student writes (A + B)' = A' + B'. Which input values show the mistake?",
   "o": [
    [
     "A = 0, B = 0",
     "Here (A + B)' = 1 and A' + B' = 1, so the two sides agree and nothing is shown."
    ],
    [
     "A = 1, B = 1",
     "Here (A + B)' = 0 and A' + B' = 0, so the two sides agree and nothing is shown."
    ],
    [
     "No values, the equation is right",
     "The equation is wrong. The complement of a sum is the product A'B'."
    ],
    [
     "A = 0, B = 1",
     "Correct. (0 + 1)' = 0 but 0' + 1' = 1 + 0 = 1, so the two sides differ."
    ]
   ],
   "a": 3
  },
  {
   "q": "Simplify F = AB + A'C + B'C.",
   "o": [
    [
     "AB + C",
     "Correct. C(A' + B') + AB = C(AB)' + AB = AB + C by DeMorgan and rule 11."
    ],
    [
     "AB + A'C",
     "At A = 1, B = 0, C = 1 the term B'C makes F = 1, but this gives 0."
    ],
    [
     "C",
     "The term AB is still needed: at A = 1, B = 1, C = 0 the function is 1."
    ],
    [
     "A + C",
     "At A = 1, B = 0, C = 0 all the terms are 0, but A + C gives 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "Which expression is 0 when one or more of A, B and C are 0, and 1 otherwise?",
   "o": [
    [
     "A + B + C",
     "A sum is 0 only when all three are 0. One 0 is not enough."
    ],
    [
     "A' + B' + C'",
     "This is the NAND: it is 1, not 0, when one or more variables are 0."
    ],
    [
     "ABC",
     "Correct. A product term is 1 only if every literal is 1, and any 0 makes it 0."
    ],
    [
     "A'B'C'",
     "This is 1 when all three variables are 0, which is the opposite of what is asked."
    ]
   ],
   "a": 2
  }
 ],
 "5": [
  {
   "q": "Minimize F(A, B, C, D) = Σ(0, 1, 2, 5, 8, 9, 10).<pre>AB\\CD 00  01  11  10\n00    1   1   0   1\n01    0   1   0   0\n11    0   0   0   0\n10    1   1   0   1</pre>",
   "o": [
    [
     "B'C' + B'D' + A'C'D",
     "Correct. Cells 0, 1, 8, 9 give B'C'; the corners give B'D'; cells 1, 5 give A'C'D."
    ],
    [
     "B' + A'C'D",
     "B' would also cover cells 3 and 11, which are 0."
    ],
    [
     "B'C' + B'D' + A'BC'D",
     "Cell 5 was circled alone. It is adjacent to cell 1, so the group must be larger."
    ],
    [
     "B'C' + A'C'D",
     "Cells 2 and 10 are 1 but no term covers them."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the minimum POS of F(A, B, C) = Σ(0, 2, 4, 5, 6), which 0s are grouped and what is the answer?",
   "o": [
    [
     "The 0s are 1, 3, 7; F = (A + C)(B + C)",
     "The cells are right but a constant 1 must be written with a bar in a sum term."
    ],
    [
     "The 0s are 1, 3, 7; F = (A + C')(B' + C')",
     "Correct. Cells 1, 3 give A + C' and cells 3, 7 give B' + C'."
    ],
    [
     "The 0s are 1, 3, 7; F = A'C + BC",
     "This is the SOP of the complement: grouping the 0s as if they were 1s gives F'."
    ],
    [
     "The 0s are 0, 2, 4; F = (A + C)(B + C)",
     "Cells 0, 2 and 4 are in the Σ list, so they are 1s, not 0s."
    ]
   ],
   "a": 1
  },
  {
   "q": "How many standard product terms come from expanding the term AC' in a domain of A, B, C, D?",
   "o": [
    [
     "1",
     "The term is not standard: B and D are missing, so it must be expanded."
    ],
    [
     "2",
     "Two is for one missing variable. Here two variables are missing."
    ],
    [
     "4",
     "Correct. The number doubles for each missing variable: 2 x 2 = 4 (rows 8, 9, 12, 13)."
    ],
    [
     "8",
     "Eight would need three missing variables, for example the single term A."
    ]
   ],
   "a": 2
  },
  {
   "q": "A 3-input circuit gives 1 when exactly two of the inputs are 1. What is the minimum SOP?",
   "o": [
    [
     "AB + BC + AC",
     "This is the majority circuit. It also gives 1 for 111, where three inputs are 1."
    ],
    [
     "ABC",
     "This is 1 only when all three inputs are 1."
    ],
    [
     "A + B + C",
     "This is 1 even when only one input is 1."
    ],
    [
     "A'BC + AB'C + ABC'",
     "Correct. The 1s are in cells 3, 5 and 6, no two of them are adjacent, so nothing can be joined."
    ]
   ],
   "a": 3
  },
  {
   "q": "Minimize F(A, B, C, D) with 1s at 0, 2, 5, 7, 8, 10, 13, 15.",
   "o": [
    [
     "B'D' + BD",
     "Correct. The four corners give B'D' and the four middle cells 5, 7, 13, 15 give BD."
    ],
    [
     "B'D + BD'",
     "This is the complement, the XOR of B and D. At 0000 it gives 0 but F is 1."
    ],
    [
     "BD",
     "The four corners 0, 2, 8 and 10 are left uncovered, but every 1 must be circled."
    ],
    [
     "A'B'D' + AB'D' + BD",
     "The two corner pairs must be joined by wrap-around into one group of four."
    ]
   ],
   "a": 0
  },
  {
   "q": "Why are K-map columns numbered 00, 01, 11, 10?",
   "o": [
    [
     "Because 11 is larger than 10 in binary",
     "The order does not follow the values; it follows single changes between neighbours."
    ],
    [
     "So that the don't cares fall in the last column",
     "The place of the X cells depends on the problem, not on the numbering."
    ],
    [
     "So that adjacent cells differ in only one variable",
     "Correct. This is Gray code; with 00, 01, 10, 11 the step 01 to 10 would change two variables."
    ],
    [
     "So that the map has fewer cells than the truth table",
     "The number of cells is always the number of rows of the truth table, 2<sup>n</sup>."
    ]
   ],
   "a": 2
  },
  {
   "q": "Three-input F has 1s at 1, 3, 7 and don't cares at 5, 6. What is the simplest result?",
   "o": [
    [
     "C",
     "Correct. Use the X at 5 as 1: cells 1, 3, 5, 7 form a group of four. The X at 6 stays 0."
    ],
    [
     "A'C + BC",
     "This ignores the X at 5. It is right for the 1s, but it is not the simplest."
    ],
    [
     "C + AB",
     "The X at 6 was circled without need. It adds a term that covers no new 1."
    ],
    [
     "B + C",
     "B would also cover cell 2, where the output must be 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "The function Y = Σ(3, 7, 11, 12, 13, 15) is mapped on AB\\CD. Which minimum SOP is right?",
   "o": [
    [
     "CD + ABC' + ABD",
     "Cells 13 and 15 are already covered by the other two groups, so ABD is an extra term."
    ],
    [
     "CD + AB",
     "AB would also cover cell 14 (1110), which is 0."
    ],
    [
     "CD + AC'",
     "AC' would also cover cells 8 and 9, which are 0."
    ],
    [
     "CD + ABC'",
     "Correct. The column CD = 11 gives CD, and cells 12, 13 give ABC'."
    ]
   ],
   "a": 3
  },
  {
   "q": "Convert (A + B')(B + C) to standard POS. How many sum terms does it have?",
   "o": [
    [
     "2",
     "Both terms miss a variable of the domain A, B, C, so they are not standard yet."
    ],
    [
     "4",
     "Correct. (A + B' + C)(A + B' + C')(A + B + C)(A' + B + C); each term gives two and none is repeated."
    ],
    [
     "3",
     "This would need one repeated term, but the four results are all different."
    ],
    [
     "8",
     "Eight maxterms would mean that the output is 0 in every row."
    ]
   ],
   "a": 1
  },
  {
   "q": "The output of a circuit is 1 when the 3-bit number ABC is 5 or more. What is the minimum SOP?",
   "o": [
    [
     "A",
     "A alone also covers the number 4 (100), which must give 0."
    ],
    [
     "AB'C + AB",
     "Cell 5 was circled alone, but it is adjacent to cell 7."
    ],
    [
     "AC + AB",
     "Correct. The 1s are 5, 6, 7: cells 5, 7 give AC and cells 6, 7 give AB."
    ],
    [
     "BC + A",
     "This is 1 for 3 (011) and for 4 (100), which are less than 5."
    ]
   ],
   "a": 2
  },
  {
   "q": "Which function has a K-map with no possible grouping at all?",
   "o": [
    [
     "Σ(0, 1, 4, 5)",
     "These four cells all have B = 0, so they form one group of four, B'."
    ],
    [
     "Σ(2, 3, 6, 7)",
     "These four cells all have B = 1, so they form one group of four, B."
    ],
    [
     "Σ(0, 2, 4, 6)",
     "These four cells all have C = 0; by wrap-around they form one group, C'."
    ],
    [
     "Σ(1, 2, 4, 7)",
     "Correct. Every two of these cells differ in two variables, so each 1 stays alone (four 3-variable terms)."
    ]
   ],
   "a": 3
  },
  {
   "q": "For the prime number detector, why is cell 9 (1001) left as 0?",
   "o": [
    [
     "Because 9 is a don't care",
     "All 16 inputs can occur in this problem, so there are no don't cares."
    ],
    [
     "Because 9 = 3 x 3 is not prime",
     "Correct. The primes up to 15 are 2, 3, 5, 7, 11 and 13."
    ],
    [
     "Because cell 9 is not adjacent to any 1",
     "It touches cells 11 and 13, which are 1s. The value of a cell comes from the truth table, not from neighbours."
    ],
    [
     "Because odd numbers are not allowed",
     "3, 5, 7, 11 and 13 are odd and they give 1."
    ]
   ],
   "a": 1
  }
 ],
 "6": [
  {
   "q": "A full-adder has S = 0 and Cout = 1. How many of its three inputs are 1?",
   "o": [
    [
     "Exactly two",
     "Correct. Two ones give 1 + 1 = 10: sum 0 and carry 1."
    ],
    [
     "Exactly one",
     "One 1 gives sum 1 and carry 0, the opposite outputs."
    ],
    [
     "All three",
     "Three ones give 11, so the sum would also be 1."
    ],
    [
     "None",
     "With no ones both outputs are 0, so Cout could not be 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "The 4-bit adder adds 0110 and 0111 with C0 = 0. S and C4 are",
   "o": [
    [
     "S = 0001, C4 = 0",
     "This is the XOR of the two numbers, with the carries of bits 1 and 2 ignored."
    ],
    [
     "S = 1101, C4 = 1",
     "The sum bits are right but bit 3 adds 0 + 0 + 1, which gives no carry."
    ],
    [
     "S = 1101, C4 = 0",
     "Correct. 6 + 7 = 13 = 1101, and the carries are C1 = 0, C2 = 1, C3 = 1, C4 = 0."
    ],
    [
     "S = 1110, C4 = 0",
     "This is 14, the result when the initial carry is 1 by mistake."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the adder-subtractor, 0100 − 0111 is computed (M = 1). What are C4 and S?",
   "o": [
    [
     "C4 = 1, S = 0011",
     "This is the answer of 7 − 4; the two numbers were exchanged."
    ],
    [
     "C4 = 0, S = 1011",
     "This is 4 + 7 = 11, the result of adding with M = 0."
    ],
    [
     "C4 = 0, S = 1100",
     "The initial carry of 1 was forgotten: 0100 + 1000 = 1100."
    ],
    [
     "C4 = 0, S = 1101",
     "Correct. 0100 + 1000 + 1 = 1101 with no carry out; 1101 is −3 in 2's complement."
    ]
   ],
   "a": 3
  },
  {
   "q": "How many XNOR gates and how many AND gate inputs does an equality comparator of two 8-bit numbers need?",
   "o": [
    [
     "16 XNOR gates and a 16-input AND",
     "16 is the number of input bits; each gate takes two of them, one from each number."
    ],
    [
     "8 XNOR gates and an 8-input AND",
     "Correct. One XNOR for each pair of bits, and all the pairs must be equal together."
    ],
    [
     "4 XNOR gates and a 4-input AND",
     "Four gates compare only four pairs, so half of the bits would not be checked."
    ],
    [
     "8 XNOR gates and a 2-input AND",
     "The number of XNOR gates is right, but a 2-input AND checks only two of the eight pairs."
    ]
   ],
   "a": 1
  },
  {
   "q": "The magnitude comparator receives A = 0111 and B = 1000. Which output is HIGH?",
   "o": [
    [
     "A > B",
     "A has more ones, but the highest-order bit takes precedence over the lower bits."
    ],
    [
     "A = B",
     "All four pairs of bits differ, so equality is impossible."
    ],
    [
     "A &lt; B",
     "Correct. The MSBs decide at once: A3 = 0 and B3 = 1, so A is less than B (7 and 8)."
    ],
    [
     "Both A > B and A &lt; B",
     "Lower bits that say the opposite must be ignored, so only one output is HIGH."
    ]
   ],
   "a": 2
  },
  {
   "q": "In the ripple carry adder each full-adder has a carry propagation delay of 10 ns. The worst-case carry delay of an 8-bit adder is",
   "o": [
    [
     "80 ns",
     "Correct. The carry passes through all 8 stages one after another: 8 × 10 ns."
    ],
    [
     "10 ns",
     "This is the delay of one stage only, as if no stage waited for the one before it."
    ],
    [
     "40 ns",
     "This is the delay for four stages, a 4-bit adder."
    ],
    [
     "1.25 ns",
     "The delay was divided by the number of stages; delays in a chain are added."
    ]
   ],
   "a": 0
  },
  {
   "q": "A look-ahead stage has A = 1, B = 0 and Cin = 1. Its Cg, Cp and Cout are",
   "o": [
    [
     "Cg = 1, Cp = 0, Cout = 1",
     "It exchanges the two: generation needs both bits at 1, propagation needs only one."
    ],
    [
     "Cg = 0, Cp = 1, Cout = 0",
     "Cg and Cp are right, but Cp·Cin = 1, so the input carry reaches the output."
    ],
    [
     "Cg = 0, Cp = 1, Cout = 1",
     "Correct. Cg = AB = 0, Cp = A + B = 1, Cout = 0 + 1·1 = 1: the carry is propagated."
    ],
    [
     "Cg = 1, Cp = 1, Cout = 1",
     "Cg = 1 would need A = B = 1, and here B = 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "Why is the sum K-map of the full-adder not simplified by grouping?",
   "o": [
    [
     "No two of its 1s are in adjacent cells",
     "Correct. The 1s form a chessboard pattern, so each 1 stays as a separate term."
    ],
    [
     "It has only two cells that contain 1",
     "It has four 1s; a map with two diagonal 1s is the sum of the half-adder."
    ],
    [
     "Three-variable maps cannot be grouped",
     "They can: the Cout map of the same circuit has three groups of two."
    ],
    [
     "All its cells contain 1",
     "Then the function would be the constant 1; only half of the cells are 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "In a parallel adder, the least significant position can use a half-adder instead of a full-adder.",
   "o": [
    [
     "True",
     "Correct. There is no carry input to the least significant position, so adding two bits is enough there."
    ],
    [
     "False",
     "False would need a carry coming into the first position, but for addition its carry input is simply 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "In the adder-subtractor, M = 0 makes the XOR gates invert the B inputs.",
   "o": [
    [
     "True",
     "Inverting needs M = 1, because B XOR 1 = B'. This is the subtraction mode."
    ],
    [
     "False",
     "Correct. B XOR 0 = B, so with M = 0 the B bits pass unchanged and the circuit adds."
    ]
   ],
   "a": 1
  },
  {
   "q": "A student adds 1101 and 0110 with a 4-bit adder and reads only S3 to S0. Which value is read, and what is missing?",
   "o": [
    [
     "1011, and nothing is missing",
     "1011 is the XOR of the two numbers; the carry of bit 2 was not added to bit 3."
    ],
    [
     "0011, and the initial carry C0 = 1 is missing",
     "The bits are right, but C0 is an input and it is 0 for addition."
    ],
    [
     "10011, and nothing is missing",
     "The full result has five bits, and S3 to S0 are only four of them."
    ],
    [
     "0011, and the output carry C4 = 1 is missing",
     "Correct. 13 + 6 = 19 = 10011: the fifth bit is C4."
    ]
   ],
   "a": 3
  },
  {
   "q": "Two half-adders form a full-adder and the inputs are A = 1, B = 1, Cin = 1. What are the carry of the first half-adder and the carry of the second?",
   "o": [
    [
     "0 and 1",
     "This is the case with A and B different and Cin = 1, for example 1, 0, 1."
    ],
    [
     "1 and 0",
     "Correct. First: 1 + 1 = 10, sum 0 and carry 1. Second: 0 + 1 = 1, carry 0. The OR gives Cout = 1."
    ],
    [
     "1 and 1",
     "Both carries can never be 1 together: if AB = 1, the first sum is 0, so the second carry is 0."
    ],
    [
     "0 and 0",
     "Then Cout would be 0, but 1 + 1 + 1 = 11 has a carry."
    ]
   ],
   "a": 1
  }
 ],
 "7": [
  {
   "q": "A 3-to-8 decoder is built from basic gates in the same way as the 2-to-4 decoder. It needs",
   "o": [
    [
     "2 inverters and 4 AND gates",
     "This is the 2-to-4 decoder: two input variables and four outputs."
    ],
    [
     "3 inverters and 8 AND gates with 3 inputs",
     "Correct. One inverter for each input variable and one AND gate for each of the 8 outputs."
    ],
    [
     "8 inverters and 3 AND gates",
     "The numbers are exchanged. The AND gates are as many as the outputs."
    ],
    [
     "3 inverters and 8 OR gates",
     "An OR gate cannot detect one single code, since it is 1 for seven of the eight codes."
    ]
   ],
   "a": 1
  },
  {
   "q": "A 3-to-8 decoder (inputs A, B, C, with A as MSB) and one OR gate implement F = A'B + C. Which outputs enter the OR gate?",
   "o": [
    [
     "2 and 3",
     "These are A'B only. The term C also covers every row where C = 1."
    ],
    [
     "1, 3, 5 and 7",
     "These are the rows of C only. Row 2 (010) comes from A'B."
    ],
    [
     "1, 2, 3, 6 and 7",
     "Row 6 is 110: A'B = 0 and C = 0, so F = 0. Row 5 (101) has C = 1 and is missing."
    ],
    [
     "1, 2, 3, 5 and 7",
     "Correct. A'B gives rows 2 and 3, and C gives rows 1, 3, 5 and 7."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the basic decimal-to-BCD encoder (four OR gates, no priority) the lines 3 and 4 are HIGH at the same time. The output A3A2A1A0 is",
   "o": [
    [
     "0111",
     "Correct. 3 gives A1 and A0, 4 gives A2, and the OR gates join them: a wrong code, 7."
    ],
    [
     "0100",
     "This is the answer of a priority encoder, which encodes only the highest digit."
    ],
    [
     "0011",
     "This is the code of 3 alone. Line 4 also sets A2 to 1."
    ],
    [
     "0000",
     "The active lines do not cancel each other. An OR gate gives 1 for any HIGH input."
    ]
   ],
   "a": 0
  },
  {
   "q": "A 4:1 MUX has S1 = A, S0 = B, D0 = 0, D1 = 1, D2 = 1, D3 = 0. The output is",
   "o": [
    [
     "A AND B",
     "AND needs a 1 only for AB = 11, that is D3 = 1 and the others 0."
    ],
    [
     "A OR B",
     "OR needs D3 = 1 as well. Here AB = 11 gives 0."
    ],
    [
     "A XOR B",
     "Correct. Y is 1 only for AB = 01 and 10, where A and B are opposite."
    ],
    [
     "A XNOR B",
     "XNOR is the complement: D0 = D3 = 1 and D1 = D2 = 0."
    ]
   ],
   "a": 2
  },
  {
   "q": "An 8:1 multiplexer is built from two 4:1 multiplexers and one 2:1 multiplexer. The select inputs are S2 (MSB), S1, S0. Which connection is right?",
   "o": [
    [
     "S2 and S1 to both 4:1 MUXs, S0 to the 2:1 MUX, with D0 to D3 on the first MUX",
     "With S0 last, code 001 would choose between D0 and D4 and not give D1."
    ],
    [
     "S1 and S0 to both 4:1 MUXs, S2 to the 2:1 MUX",
     "Correct. S1S0 choose inside each group of four, and S2 chooses D0 to D3 or D4 to D7."
    ],
    [
     "S2 to both 4:1 MUXs, S1 and S0 to the 2:1 MUX",
     "A 4:1 MUX needs two select lines and a 2:1 MUX has only one."
    ],
    [
     "S1 to the first, S0 to the second, S2 to the 2:1 MUX",
     "Each 4:1 MUX needs both S1 and S0 to choose one of its four inputs."
    ]
   ],
   "a": 1
  },
  {
   "q": "How many 2-input XOR gates are needed to find the parity of an 8-bit code?",
   "o": [
    [
     "8",
     "This counts one gate for each bit. The first gate already takes two bits."
    ],
    [
     "4",
     "Four gates only make the four pairs. Three more are needed to join their results."
    ],
    [
     "3",
     "Three gates are enough for four bits, as in the lecture figure."
    ],
    [
     "7",
     "Correct. Each gate joins two values into one, so 8 bits need 8 - 1 = 7 gates (4 + 2 + 1)."
    ]
   ],
   "a": 3
  },
  {
   "q": "An even-parity system receives four codes. In which one does the checker show an error?",
   "o": [
    [
     "10110",
     "Correct. It has three 1s, so the XOR of the bits is 1, which means an error in an even-parity system."
    ],
    [
     "11011",
     "It has four 1s. The XOR is 0, so no error is detected."
    ],
    [
     "01001",
     "It has two 1s, an even number, so the XOR is 0."
    ],
    [
     "10111",
     "It has four 1s, an even number, so the XOR is 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "In a 4-to-16 decoder made of five 2-to-4 decoders, the enable of the selecting decoder is 0 and ABCD = 1101. Which output is 1?",
   "o": [
    [
     "D13",
     "D13 would be right with the enable at 1. Here the selecting decoder is off."
    ],
    [
     "D1",
     "CD = 01 selects output 1 of an enabled decoder, but none of the four is enabled."
    ],
    [
     "None, all sixteen outputs are 0",
     "Correct. The selecting decoder gives four 0s, so all four output decoders are disabled."
    ],
    [
     "D1, D5, D9 and D13",
     "This needs all four output decoders enabled at the same time, which never happens here."
    ]
   ],
   "a": 2
  },
  {
   "q": "F(A, B, C, D) = Σ(1, 3, 4, 5, 10, 11, 15) is implemented with a 4:1 MUX, S1 = A and S0 = B. The data inputs D0, D1, D2, D3 are",
   "o": [
    [
     "D, C, C', CD",
     "D1 and D2 are exchanged: minterms 4 and 5 have C = 0, and 10 and 11 have C = 1."
    ],
    [
     "D, C', C, CD",
     "Correct. Groups: (1, 3) gives D, (4, 5) gives C', (10, 11) gives C, and 15 gives CD."
    ],
    [
     "C, C', C, D",
     "Minterms 1 (0001) and 3 (0011) share D = 1, not C, and D3 has one minterm only, not two."
    ],
    [
     "D, C', C, C + D",
     "C + D would add minterms 13 and 14. Only 15 is in F, so the input is CD."
    ]
   ],
   "a": 1
  },
  {
   "q": "A 2-to-4 decoder with enable is to work as a 1-to-4 demultiplexer. How is it connected?",
   "o": [
    [
     "Data to input A, select lines to B and E",
     "The data would then be a part of the code and would change which output is chosen."
    ],
    [
     "Data to all four outputs, select lines to A and B",
     "Outputs are driven by the decoder. Nothing may be connected to them as an input."
    ],
    [
     "Data to A and B, select line to E",
     "A demultiplexer has one data line and here two select lines are needed for four outputs."
    ],
    [
     "Data to the enable E, select lines to A and B",
     "Correct. The selected output is 1 when E = 1 and 0 when E = 0, so it copies the data."
    ]
   ],
   "a": 3
  },
  {
   "q": "Data 1 0 1 1 arrives serially on the input of a 1-to-4 demultiplexer while S1S0 goes 00, 01, 10, 11. Which output stays LOW all the time?",
   "o": [
    [
     "D0",
     "D0 is selected in the first interval, when the data bit is 1."
    ],
    [
     "D1",
     "Correct. D1 is selected in the second interval, when the data bit is 0, so it never goes HIGH."
    ],
    [
     "D2",
     "D2 is selected in the third interval, when the data bit is 1."
    ],
    [
     "D3",
     "D3 is selected in the fourth interval, when the data bit is 1."
    ]
   ],
   "a": 1
  },
  {
   "q": "An even-parity code is sent, and electrical noise changes two of its bits. What does the parity checker show?",
   "o": [
    [
     "No error, although the code is wrong",
     "Correct. Changing two bits keeps the number of 1s even, so the XOR is still 0."
    ],
    [
     "An error, and which bits are wrong",
     "One parity bit can only say even or odd. It never locates the wrong bits."
    ],
    [
     "An error, but not which bits are wrong",
     "This is what happens for one changed bit. Two changes cancel each other in the parity."
    ],
    [
     "The corrected code",
     "Parity is a method of error detection. It cannot correct anything."
    ]
   ],
   "a": 0
  }
 ],
 "8": [
  {
   "q": "A JK flip-flop is made from a D flip-flop with D = JQ' + K'Q. If J = 0, K = 0 and Q = 1, the D input is",
   "o": [
    [
     "0",
     "This forgets the inverter on K: K' = 1 when K = 0."
    ],
    [
     "the opposite of the present Q",
     "That is the toggle case J = K = 1, where D = Q'."
    ],
    [
     "1",
     "Correct. JQ' = 0 and K'Q = 1·1 = 1, so D = 1 and the state is kept."
    ],
    [
     "undefined, because the inputs are both 0",
     "Both 0 is the no-change case of the table, fully defined."
    ]
   ],
   "a": 2
  },
  {
   "q": "To make a T flip-flop (‡ T = 1 toggles, T = 0 holds) from a D flip-flop, the D input must be",
   "o": [
    [
     "T ⊕ Q",
     "Correct. The next state of a T flip-flop is Q when T = 0 and Q' when T = 1, which is T XOR Q."
    ],
    [
     "T",
     "Then Q would only copy T: that is a D flip-flop with another name."
    ],
    [
     "T · Q",
     "With T = 0 this gives 0, but the state must be kept."
    ],
    [
     "Q'",
     "This toggles at every edge, even when T = 0."
    ]
   ],
   "a": 0
  },
  {
   "q": "A JK flip-flop has J = K = 1 all the time and Q = 0. What is Q after 5 triggering edges?",
   "o": [
    [
     "0",
     "That is the value after an even number of edges, such as 4."
    ],
    [
     "5",
     "One flip-flop stores one bit, so Q can only be 0 or 1."
    ],
    [
     "Unknown, the input is invalid",
     "J = K = 1 is valid in the JK type; it means toggle."
    ],
    [
     "1",
     "Correct. It toggles at every edge: 1, 0, 1, 0, 1."
    ]
   ],
   "a": 3
  },
  {
   "q": "Which row belongs to the change from Q = 1 to Q = 1 in the excitation table of the JK flip-flop?",
   "o": [
    [
     "J = 0, K = X",
     "This is the change from 0 to 0: K does not matter there."
    ],
    [
     "J = X, K = 0",
     "Correct. No change (00) and set (10) both keep the 1, so K must be 0 and J does not matter."
    ],
    [
     "J = 1, K = X",
     "This is the change from 0 to 1; with Q = 1 and K = 1 it would toggle to 0."
    ],
    [
     "J = X, K = 1",
     "K = 1 with Q = 1 gives reset or toggle, and both lead to 0."
    ]
   ],
   "a": 1
  },
  {
   "q": "A momentary LOW is applied to R' of a NAND latch while S' stays HIGH, then R' returns HIGH. Q is",
   "o": [
    [
     "0 during the LOW, then 1 again",
     "The feedback keeps the RESET state after the LOW is removed."
    ],
    [
     "0, and it stays 0",
     "Correct. The LOW on R' resets the latch, and with both inputs HIGH it remains in that state."
    ],
    [
     "1, and it stays 1",
     "Q = 1 is produced by a LOW on S', not on R'."
    ],
    [
     "unpredictable",
     "Unpredictable needs LOWs on both inputs released at the same time."
    ]
   ],
   "a": 1
  },
  {
   "q": "A positive edge-triggered D flip-flop ignores a pulse of D that starts and ends while CLK stays HIGH.",
   "o": [
    [
     "True",
     "Correct. The flip-flop reads D only at the rising edge, and no rising edge happens during that pulse."
    ],
    [
     "False",
     "Following such a pulse is the behaviour of the D latch, which is transparent while CLK = 1."
    ]
   ],
   "a": 0
  },
  {
   "q": "An SR flip-flop with S = R = 1 at the clock edge toggles its output.",
   "o": [
    [
     "True",
     "Toggling with both inputs at 1 is the JK flip-flop; the SR table says indeterminate."
    ],
    [
     "False",
     "Correct. The slide's table gives \"Indeterminate\" for S = R = 1, so this input must be avoided."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which device has no stable state and is used as an oscillator?",
   "o": [
    [
     "Monostable multivibrator",
     "The one-shot has one stable state and gives a single pulse when triggered."
    ],
    [
     "Bistable multivibrator",
     "It has two stable states; latches and flip-flops are of this type."
    ],
    [
     "D latch",
     "The latch is bistable: it keeps a 0 or a 1 until it is changed."
    ],
    [
     "Astable multivibrator",
     "Correct. It switches by itself all the time, so it is a source of timing waveforms."
    ]
   ],
   "a": 3
  },
  {
   "q": "In the general diagram of a sequential circuit, the output of the memory element that returns to the combinational circuit is the",
   "o": [
    [
     "current state",
     "Correct. The memory element stores the next state and gives it back as the current state."
    ],
    [
     "next state",
     "The next state goes in the other direction, from the combinational circuit to the memory."
    ],
    [
     "external input",
     "External inputs come from outside the circuit, not from its memory."
    ],
    [
     "external output",
     "External outputs leave the combinational circuit; they do not return to it."
    ]
   ],
   "a": 0
  },
  {
   "q": "A positive edge-triggered SR flip-flop (Q = 0) sees SR = 10, 00, 01, 00, 10 at five edges. Q after the edges is",
   "o": [
    [
     "1, 0, 0, 0, 1",
     "SR = 00 keeps the 1 stored by the first edge."
    ],
    [
     "0, 0, 1, 1, 0",
     "Set and reset were exchanged: S = 1 gives Q = 1, not 0."
    ],
    [
     "1, 1, 0, 0, 1",
     "Correct. Set, no change, reset, no change, set."
    ],
    [
     "1, 0, 1, 0, 1",
     "This toggles at each edge; the SR type never toggles."
    ]
   ],
   "a": 2
  },
  {
   "q": "Signal A is connected to a D flip-flop, to a T flip-flop (‡ T = 1 toggles, T = 0 holds) and to the J of a JK flip-flop with K = 0. All start at 0, and A = 1 at three edges in a row. After the third edge Q(D), Q(T), Q(JK) are",
   "o": [
    [
     "1, 0, 1",
     "T = 0 is the value after two toggles; there are three edges."
    ],
    [
     "1, 1, 0",
     "With K = 0 the JK cannot go back to 0; JK = 10 keeps it set."
    ],
    [
     "0, 1, 1",
     "D = 1 at the edge gives Q = 1 for the D flip-flop."
    ],
    [
     "1, 1, 1",
     "Correct. D copies 1. T toggles three times: 1, 0, 1. JK = 10 sets and stays set."
    ]
   ],
   "a": 3
  },
  {
   "q": "Why is the D input of a D flip-flop called synchronous?",
   "o": [
    [
     "It works without any clock",
     "An input that acts without the clock is the opposite, asynchronous."
    ],
    [
     "Its data reach the output only at the triggering edge of the clock",
     "Correct. This is the reason on the slide: the transfer happens in step with the clock."
    ],
    [
     "It changes at the same time as Q'",
     "The word describes the relation to the clock, not to the other output."
    ],
    [
     "It must be HIGH during the whole pulse",
     "D matters only around the edge; it may change during the rest of the pulse."
    ]
   ],
   "a": 1
  }
 ],
 "9": [
  {
   "q": "Which statement about the output VOH(min) and the input VIH(min) of one family is right?",
   "o": [
    [
     "VOH(min) is greater, and the difference is the HIGH-level noise margin",
     "Correct. For example 4.4 V and 3.5 V in 5 V CMOS give 0.9 V."
    ],
    [
     "VOH(min) is smaller, and the difference is the fan-out",
     "A smaller output HIGH could not be read safely, and the fan-out is a number of loads."
    ],
    [
     "They are always equal",
     "Then any noise would push the input into the unacceptable region."
    ],
    [
     "VOH(min) is greater, and the difference is the LOW-level noise margin",
     "The LOW-level margin uses VIL(max) and VOL(max)."
    ]
   ],
   "a": 0
  },
  {
   "q": "An input of a 5 V CMOS gate is at 2.5 V. How does the gate read it?",
   "o": [
    [
     "Always as HIGH",
     "HIGH starts at 3.5 V for 5 V CMOS; 2 V is the limit of TTL."
    ],
    [
     "Always as LOW",
     "For 5 V CMOS an acceptable LOW ends at 1.5 V."
    ],
    [
     "Unpredictably, as HIGH or as LOW",
     "Correct. 2.5 V lies between 1.5 V and 3.5 V, the unacceptable region."
    ],
    [
     "As the high-impedance state",
     "High-Z is a state of a tri-state output, not a reading of an input."
    ]
   ],
   "a": 2
  },
  {
   "q": "A gate has tPHL = tPLH = 4 ns, another has 9 ns. Both dissipate the same power. Then the first gate",
   "o": [
    [
     "is faster and has the lower speed-power product",
     "Correct. A smaller delay means a higher speed, and delay times power is smaller too."
    ],
    [
     "is slower and has the lower speed-power product",
     "A smaller propagation delay means a faster gate, not a slower one."
    ],
    [
     "is faster and has the higher speed-power product",
     "With the same power, the smaller delay gives the smaller product."
    ],
    [
     "has the same speed as the second",
     "The propagation delay limits the frequency, so 4 ns and 9 ns are not equal."
    ]
   ],
   "a": 0
  },
  {
   "q": "In a CMOS inverter with a HIGH input,",
   "o": [
    [
     "the p-channel is on, the n-channel is off, and the output is HIGH",
     "This is the case of a LOW input, not of a HIGH one."
    ],
    [
     "both transistors are on, and the output is LOW",
     "The pair is complementary: one is on while the other is off."
    ],
    [
     "both transistors are off, and the output is high-Z",
     "Both off happens in a tri-state gate that is disabled."
    ],
    [
     "the p-channel is off, the n-channel is on, and the output is LOW",
     "Correct. The n-channel transistor connects the output to ground."
    ]
   ],
   "a": 3
  },
  {
   "q": "A 4-bit binary counter starts at 0000. How many pulses bring it back to 0000 for the first time, and what is its highest state?",
   "o": [
    [
     "15 pulses, 1111",
     "After 15 pulses it is at 1111; one more pulse recycles it."
    ],
    [
     "16 pulses, 1111",
     "Correct. Four flip-flops give 2⁴ = 16 states, from 0 to 15."
    ],
    [
     "8 pulses, 0111",
     "This is the 3-bit counter, which has only 8 states."
    ],
    [
     "16 pulses, 10000",
     "10000 needs five bits; the highest 4-bit number is 1111."
    ]
   ],
   "a": 1
  },
  {
   "q": "In the 2-bit synchronous counter the state is 01 (Q1 Q0). At the next clock edge",
   "o": [
    [
     "only FF0 toggles, and the state becomes 00",
     "This forgets that J1 = K1 = Q0 = 1 before the edge."
    ],
    [
     "both flip-flops toggle, and the state becomes 10",
     "Correct. Q0 = 1 before the edge makes J1 = K1 = 1, so FF1 toggles together with FF0."
    ],
    [
     "only FF1 toggles, and the state becomes 11",
     "FF0 has J0 = K0 = HIGH, so it toggles at every pulse."
    ],
    [
     "nothing changes, and the state stays 01",
     "FF0 never keeps its value, because its J and K are HIGH."
    ]
   ],
   "a": 1
  },
  {
   "q": "The modulus-26 counter of the tablet machine is a Moore machine because",
   "o": [
    [
     "it has a clock",
     "Both Moore and Mealy machines have a clock."
    ],
    [
     "it has select inputs for the bottle size",
     "Those inputs belong to the Mealy example with 25, 50 and 100 tablets."
    ],
    [
     "it has 26 flip-flops",
     "It has 26 states; 5 flip-flops are enough, since 2⁵ = 32."
    ],
    [
     "its outputs depend only on the present state",
     "Correct. It has no input other than the clock, and state 25 is decoded to stop the flow."
    ]
   ],
   "a": 3
  },
  {
   "q": "The register 1011 is rotated right once. The new content is",
   "o": [
    [
     "1101",
     "Correct. All bits move one place right, and the last 1 comes back at the left end."
    ],
    [
     "0101",
     "This is a shift right with a 0 entering; in a rotate the outgoing bit returns."
    ],
    [
     "0111",
     "This is a rotate left: the left 1 went to the right end."
    ],
    [
     "1011",
     "The content comes back to 1011 only after four rotations."
    ]
   ],
   "a": 0
  },
  {
   "q": "An open-collector output needs an external pull-up resistor to produce a HIGH.",
   "o": [
    [
     "True",
     "Correct. The collector of the output transistor is not connected inside, so the resistor pulls the output up to VCC."
    ],
    [
     "False",
     "False would fit the totem-pole output, which has its own transistor (Q4) to pull the output HIGH."
    ]
   ],
   "a": 0
  },
  {
   "q": "Unused inputs of a CMOS gate may be left open.",
   "o": [
    [
     "True",
     "An open input can acquire electrostatic charge and float to unpredicted levels."
    ],
    [
     "False",
     "Correct. All unused inputs should be connected to the supply voltage or to ground."
    ]
   ],
   "a": 1
  },
  {
   "q": "Which data movement needs the fewest clock pulses to load 4 bits and the fewest lines to send them out?",
   "o": [
    [
     "Serial in / parallel out",
     "It needs 4 pulses to load and 4 output lines, the opposite of what is asked."
    ],
    [
     "Parallel in / parallel out",
     "It loads in one pulse but needs 4 output lines."
    ],
    [
     "Parallel in / serial out",
     "Correct. Parallel loading takes one pulse, and serial output uses one line."
    ],
    [
     "Serial in / serial out",
     "It uses one line but needs 4 pulses to load."
    ]
   ],
   "a": 2
  },
  {
   "q": "A gate with a 5 V supply draws 4 mA with a HIGH output and 6 mA with a LOW output, at 50% duty cycle. Its average power is",
   "o": [
    [
     "50 mW",
     "The currents were added (10 mA) instead of averaged."
    ],
    [
     "20 mW",
     "Only the HIGH-state current was used, 5 V × 4 mA."
    ],
    [
     "1 mW",
     "The voltage was divided by the average current; power is their product."
    ],
    [
     "25 mW",
     "Correct. Average current 5 mA times 5 V."
    ]
   ],
   "a": 3
  }
 ]
};
