// Operating Systems (Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan). Lectures 1-4 were checked against the doctor's slides; points marked ‡ are notes beyond the slides.
window.COURSES = window.COURSES || {};
COURSES.os = {
 "id": "os",
 "name": "Operating Systems",
 "short": "OS",
 "code": "CS332",
 "by": "Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
 "lectures": [
  {
   "n": 1,
   "title": "Introduction to Operating Systems",
   "notes": [
    {
     "h": "What is an operating system? Goals and the four components",
     "pts": [
      "<b>OS</b> = a program that acts as an <b>intermediary between the user</b> of a computer <b>and the computer hardware</b>.",
      "<b>OS goals (3)</b>: (1) <b>execute user programs</b> and make solving user problems easier; (2) make the computer system <b>convenient</b> to use; (3) use the computer hardware in an <b>efficient</b> manner.",
      "The layered figure \"Four Components of a Computer System\": users 1…n on top, then system and application programs (compiler, assembler, text editor, database system), then the operating system, then the computer hardware at the bottom."
     ],
     "table": [
      [
       "Component",
       "Role",
       "Examples"
      ],
      [
       "Hardware",
       "Provides the basic computing resources",
       "CPU, memory, I/O devices"
      ],
      [
       "Operating system",
       "Controls and coordinates use of the hardware among various applications and users",
       "Windows, Linux"
      ],
      [
       "Application programs",
       "Define the ways the system resources are used to solve the users' computing problems",
       "Word processors, compilers, web browsers, database systems, video games"
      ],
      [
       "Users",
       "Use the system",
       "People, machines, other computers"
      ]
     ],
     "fig": [
      "os-four-components"
     ],
     "figH": {
      "os-four-components": "The four components of a computer system, layer by layer"
     }
    },
    {
     "h": "What operating systems do, OS definition and computer startup",
     "pts": [
      "It <b>depends on the point of view</b>: users want convenience, <b>ease of use</b> and <b>good performance</b> and don't care about resource utilization; a shared computer (<b>mainframe</b>, <b>minicomputer</b>) must keep all users happy; <b>workstations</b> have dedicated resources but often use shared resources from <b>servers</b>; <b>handheld</b> computers are resource-poor and optimized for usability and battery life; some computers (<b>embedded</b> computers in devices and automobiles) have little or no user interface.",
      "<b>OS is a resource allocator</b>: manages all resources and decides between conflicting requests for efficient and fair resource use.",
      "<b>OS is a control program</b>: controls execution of programs to prevent errors and improper use of the computer.",
      "No universally accepted definition. \"Everything a vendor ships when you order an OS\" is a good approximation (but varies wildly).",
      "<b>Kernel</b> = \"the one program running at all times on the computer\". Everything else is either a <b>system program</b> (ships with the OS) or an <b>application program</b>.",
      "<b>Bootstrap program</b>: loaded at power-up or reboot; typically stored in <b>ROM or EPROM</b> (known as <b>firmware</b>); initializes all aspects of the system; <b>loads the OS kernel and starts its execution</b>."
     ],
     "fig": [
      "os-startup"
     ],
     "figH": {
      "os-startup": "Computer startup: from power-up to the running OS"
     }
    },
    {
     "h": "Computer-system organization and interrupts",
     "pts": [
      "One or more CPUs and device controllers connect through a common bus providing access to shared memory; CPUs and devices execute concurrently, competing for memory cycles. (Figure (slide 10, Computer-system operation): CPU, disk controller [disks], USB controller [mouse, keyboard, printer], graphics adapter [monitor], all on a common bus to memory.)",
      "I/O devices and the CPU execute <b>concurrently</b>. Each <b>device controller</b> is in charge of a particular device type and has a <b>local buffer</b>. The CPU moves data between main memory and the local buffers; I/O is from the device to the controller's local buffer.",
      "The device controller informs the CPU that it has finished its operation by causing an <b>interrupt</b>.",
      "Interrupt transfers control to the <b>interrupt service routine</b>, generally through the <b>interrupt vector</b> (contains the addresses of all service routines). The interrupt architecture must <b>save the address of the interrupted instruction</b>.",
      "A <b>trap</b> (or <b>exception</b>) is a <b>software-generated interrupt</b> caused either by an <b>error</b> or a <b>user request</b>. An OS is <b>interrupt driven</b>.",
      "<b>Interrupt handling</b>: the OS preserves the state of the CPU by storing registers and the program counter; determines which type of interrupt occurred by <b>polling</b> or by a <b>vectored interrupt system</b>; separate segments of code decide the action for each interrupt type."
     ],
     "table": [
      [
       "Trap (exception)",
       "Interrupt"
      ],
      [
       "Software-generated",
       "Usually generated by hardware (a device controller signals the CPU)"
      ],
      [
       "Caused by an error (e.g. division by zero) or a user request for an OS service (system call)",
       "Caused by an event such as I/O completion"
      ],
      [
       "Synchronous with the running program",
       "Asynchronous; transfers control to the ISR through the interrupt vector"
      ]
     ],
     "fig": [
      "os-sys-org",
      "os-interrupts"
     ],
     "figAt": {
      "os-sys-org": 1
     },
     "figH": {
      "os-sys-org": "Computer-system organization: CPUs and device controllers on a common bus",
      "os-interrupts": "How an interrupt reaches the CPU and gets handled"
     }
    },
    {
     "h": "I/O structure, storage and DMA",
     "pts": [
      "<b>Synchronous I/O</b>: after I/O starts, control returns to the user program <b>only upon I/O completion</b> (wait instruction idles the CPU until the next interrupt, or a <b>wait loop</b> (contention for memory access)); at most one I/O request outstanding, no simultaneous I/O.",
      "Asynchronous I/O: after I/O starts, control returns to the user program without waiting for I/O completion. <b>System call</b>: a request to the OS to allow the user to wait for I/O completion. The <b>device-status table</b> contains an entry for each I/O device indicating its type, address and state. The OS indexes into the I/O device table to determine device status and to modify the table entry <b>to include the interrupt</b>.",
      "Storage definitions: the basic unit of computer storage is the <b>bit</b>, which can contain one of two values, 0 and 1. All other storage in a computer is based on <b>collections of bits</b>; given enough bits, a computer can represent numbers, letters, images, movies, sounds, documents and programs, to name a few. A <b>byte</b> is 8 bits, and on most computers it is the smallest convenient chunk of storage: for example, most computers don't have an instruction to move a bit but do have one to move a byte. A <b>word</b> (a less common term) is a given computer architecture's native unit of data, made up of one or more bytes: a computer with 64-bit registers and 64-bit memory addressing typically has 64-bit (8-byte) words. A computer executes many operations in its native word size rather than a byte at a time.",
      "Computer storage, along with most computer throughput, is generally measured and manipulated in <b>bytes</b> and collections of bytes: KB (kilobyte) = 1,024 B; MB (megabyte) = 1,024² B; GB (gigabyte) = 1,024³ B; TB (terabyte) = 1,024⁴ B; PB (petabyte) = 1,024⁵ B. Computer manufacturers often round off these numbers and say that a megabyte is 1 million bytes and a gigabyte is 1 billion bytes. Networking measurements are an exception to this rule: they are given in <b>bits</b>, because networks move data a bit at a time.",
      "<b>Main memory</b>: the only large storage the CPU can access directly; random access; typically <b>volatile</b>. <b>Secondary storage</b>: extension of main memory with large <b>nonvolatile</b> capacity.",
      "Hard disks: rigid metal or glass platters covered with magnetic recording material; the disk surface is logically divided into tracks, which are subdivided into sectors; the disk controller determines the logical interaction between the device and the computer. Solid-state disks: faster than hard disks, nonvolatile; <b>various technologies</b>; becoming more popular.",
      "<b>Storage hierarchy</b> (fast/small/expensive → slow/large/cheap): registers → cache → main memory → solid-state disk → hard disk → optical disk → magnetic tapes. Organized by <b>speed, cost, volatility</b>.",
      "Figure (slide 18, Storage-Device Hierarchy): a pyramid of seven stacked levels, narrowest at the top and widest at the bottom: registers, cache, main memory, solid-state disk, hard disk, optical disk, magnetic tapes. Between every two adjacent levels there are two arrows, one pointing up and one pointing down.",
      "Caching is an <b>important principle, performed at many levels</b> in a computer (in hardware, operating system, software): data in use is copied from slower to faster storage temporarily. The faster storage (cache) is checked first to determine if the data is there: if it is, the data is used directly from the cache (fast); if not, the data is copied to the cache and used there. The cache is smaller than the storage being cached, so <b>cache management is an important design problem</b>: cache size and replacement policy. Main memory can be viewed as a cache for secondary storage.",
      "<b>Device driver</b> for each device controller <b>to manage I/O</b>: provides a uniform interface between controller and kernel.",
      "<b>DMA (Direct Memory Access)</b>: used for <b>high-speed I/O devices</b> able to transmit at close to memory speeds. The device controller transfers <b>blocks</b> of data from buffer storage <b>directly to main memory without CPU intervention</b>. <b>Only one interrupt per block</b>, rather than one interrupt per byte.",
      "Figure (slide 20, Direct Memory Access Structure): the CPU (*N) box holds a thread of execution and a cache. Between the cache and memory (which holds instructions and data) run two two-way arrows: <b>instruction execution cycle</b> and <b>data movement</b>. Between the CPU and the device (*M) run three arrows: <b>I/O request</b> (CPU → device), <b>data</b> (both ways) and <b>interrupt</b> (device → CPU). A two-way <b>DMA</b> arrow links the device directly with memory, without passing through the CPU."
     ],
     "fig": [
      "os-io-structure",
      "os-units",
      "os-storage-hierarchy",
      "os-caching",
      "os-dma",
      "os-dma-irq"
     ],
     "figAt": {
      "os-io-structure": 1,
      "os-units": 3,
      "os-storage-hierarchy": 7,
      "os-caching": 8
     },
     "figH": {
      "os-io-structure": "Synchronous vs asynchronous I/O: when control returns to the program",
      "os-units": "Storage units: from a bit to bytes and beyond",
      "os-storage-hierarchy": "The storage-device hierarchy: speed, size and cost",
      "os-caching": "Caching: copying data into faster storage",
      "os-dma": "The direct memory access (DMA) structure",
      "os-dma-irq": "With and without DMA: interrupts per byte vs one per block"
     }
    },
    {
     "h": "Performance of the levels of storage (slide 33)",
     "table": [
      [
       "Level",
       "1 Registers",
       "2 Cache",
       "3 Main memory",
       "4 Solid-state disk",
       "5 Magnetic disk"
      ],
      [
       "Typical size",
       "&lt; 1 KB",
       "&lt; 16 MB",
       "&lt; 64 GB",
       "&lt; 1 TB",
       "&lt; 10 TB"
      ],
      [
       "Technology",
       "custom memory, multiple ports, CMOS",
       "on/off-chip CMOS SRAM",
       "CMOS SRAM",
       "flash memory",
       "magnetic disk"
      ],
      [
       "Access time (ns)",
       "0.25–0.5",
       "0.5–25",
       "80–250",
       "25,000–50,000",
       "5,000,000"
      ],
      [
       "Bandwidth (MB/s)",
       "20,000–100,000",
       "5,000–10,000",
       "1,000–5,000",
       "500",
       "20–150"
      ],
      [
       "Managed by",
       "compiler",
       "hardware",
       "operating system",
       "operating system",
       "operating system"
      ],
      [
       "Backed by",
       "cache",
       "main memory",
       "disk",
       "disk",
       "disk or tape"
      ]
     ],
     "pts": [
      "Movement between levels can be explicit or implicit. Data \"A\" migrates disk → main memory → cache → hardware register.",
      "Multitasking: must always use the <b>most recent value</b> wherever it is. Multiprocessors: hardware must provide <b>cache coherency</b> so all CPUs see the most recent value. Distributed systems: several copies of a datum can exist (even more complex)."
     ],
     "fig": [
      "os-storage-levels",
      "os-migrate"
     ],
     "figH": {
      "os-storage-levels": "Performance of the levels of storage, compared",
      "os-migrate": "Data \"A\" migrating from the disk up to a register"
     }
    },
    {
     "h": "Computer-system architecture and OS structure",
     "pts": [
      "Most systems use a single general-purpose processor (plus special-purpose processors).",
      "<b>Multiprocessors</b> systems are growing in use and importance; also known as parallel systems or tightly-coupled systems. Advantages: (1) increased throughput, (2) economy of scale, (3) increased reliability.",
      "<b>Asymmetric multiprocessing</b>: each processor is assigned a <b>specific task</b>. <b>Symmetric multiprocessing (SMP)</b>: each processor performs <b>all tasks</b>.",
      "<b>Dual-core design</b>: multi-chip and <b>multicore</b>; each core has its own registers and cache, sharing memory. Systems containing all chips: <b>chassis containing multiple separate systems</b>.",
      "Figure (slide 22, A Dual-Core Design): one chip holds two boxes, <b>CPU core0</b> and <b>CPU core1</b>; each core has its own <b>registers</b> above its own <b>cache</b>. Lines from both caches join and lead down to a single <b>memory</b> outside the chip.",
      "Memory layout for a multiprogrammed system: OS at address 0, then job 1 … job 4 up to 512M."
     ],
     "table": [
      [
       "Multiprogramming (batch system)",
       "Timesharing (multitasking)"
      ],
      [
       "Needed for efficiency: a single user cannot keep CPU and I/O busy at all times",
       "Logical extension: CPU switches jobs so frequently that users can interact with each running job (interactive computing)"
      ],
      [
       "Organizes jobs (code + data) so the CPU always has one to execute; a subset of jobs is kept in memory; one job selected by <b>job scheduling</b>",
       "Response time should be &lt; 1 second; each user has at least one program in memory (a <b>process</b>)"
      ],
      [
       "When a job has to wait (e.g. for I/O), the OS switches to another job",
       "Several jobs ready at once → <b>CPU scheduling</b>; if processes don't fit in memory, <b>swapping</b>; <b>virtual memory</b> runs processes not completely in memory"
      ]
     ],
     "fig": [
      "os-dualcore",
      "os-multiprog"
     ],
     "figAt": {
      "os-dualcore": 4
     },
     "figH": {
      "os-dualcore": "A dual-core design: two cores sharing one memory",
      "os-multiprog": "Multiprogramming: keeping the CPU busy while jobs wait for I/O"
     }
    },
    {
     "h": "Operating-system operations: dual mode and timer",
     "pts": [
      "OS is <b>interrupt driven</b>: hardware interrupts by devices; software interrupts (<b>exception or trap</b>): software error (division by zero), request for OS service; other problems include infinite loops and processes modifying each other.",
      "Dual-mode operation allows the OS to protect itself and other system components: user mode and kernel mode. The <b>mode bit</b>, provided by hardware, provides the ability to distinguish when the system is running user code or kernel code (kernel = 0, user = 1).",
      "Some instructions are <b>privileged</b>, only executable in kernel mode. A <b>system call</b> changes the mode to kernel (trap, mode bit = 0); return from the call resets it to user (mode bit = 1).",
      "Figure (slide 27, Transition from User to Kernel Mode): two bands separated by a line. Top band, <b>user process</b> (user mode, mode bit = 1): \"user process executing\" → \"calls system call\". An arrow labelled <b>trap, mode bit = 0</b> goes down into the bottom band, <b>kernel</b> (kernel mode, mode bit = 0), to \"execute system call\". An arrow labelled <b>return, mode bit = 1</b> goes back up to \"return from system call\" in the user band.",
      "CPUs increasingly support multi-mode operation, e.g. a <b>virtual machine manager (VMM)</b> mode for guest VMs.",
      "<b>Timer</b> prevents an infinite loop or a process hogging resources: set to interrupt after a period; a counter decremented by the physical clock; the OS sets it (<b>privileged instruction</b>); interrupt when it reaches zero; set up before scheduling a process to regain control or terminate a program that exceeds its allotted time."
     ],
     "fig": [
      "os-intr-kinds",
      "os-modes",
      "os-timer"
     ],
     "figAt": {
      "os-intr-kinds": 0,
      "os-modes": 3
     },
     "figH": {
      "os-intr-kinds": "Hardware or software interrupt? Sort the events",
      "os-modes": "Dual mode: switching from user mode to kernel mode and back",
      "os-timer": "The timer: stopping a process from hogging the CPU"
     }
    },
    {
     "h": "Process, memory, storage and I/O management; protection and security",
     "pts": [
      "Process = a program in execution, a unit of work within the system. Program is a passive entity, process is an active entity. A process needs resources to accomplish its task (CPU, memory, I/O, files; initialization data); process termination requires reuse of any reusable resources. A <b>single-threaded</b> process has one <b>program counter</b> specifying the location of the next instruction to execute; the process executes instructions sequentially, one at a time, until completion. A <b>multi-threaded</b> process has one program counter per thread. Typically a system has many processes, some user, some operating system, running concurrently on one or more CPUs: concurrency by multiplexing the CPUs among the processes/threads.",
      "<b>Process management activities</b>: creating and deleting user and system processes; suspending and resuming processes; mechanisms for process <b>synchronization</b>, <b>communication</b>, and <b>deadlock handling</b>.",
      "To execute a program, all (or part) of the instructions must be in memory, and all (or part) of the data that is needed by the program must be in memory. <b>Memory management</b> determines what is in memory and when, optimizing CPU utilization and computer response to users.",
      "<b>Memory management activities</b>: keeping track of which parts of memory are used and by whom; deciding which processes and data to move into and out of memory; <b>allocating and deallocating memory space</b> as needed.",
      "Storage management: the OS provides a uniform, logical view of data storage: it abstracts physical properties to a logical storage unit, the <b>file</b>. Each medium is controlled by a device (i.e., disk drive, tape drive); varying properties include access speed, capacity, data-transfer rate and access method (sequential or random). <b>File-system management</b>: files are usually organized into directories; access control on most systems determines who can access what. OS activities: creating and deleting files and directories, primitives to manipulate files and directories, mapping files onto secondary storage, backing up files onto stable (non-volatile) storage media.",
      "Mass-storage management: usually disks are used to store data that does not fit in main memory or data that must be kept for a \"long\" period of time. Proper management is of central importance: the entire speed of computer operation hinges on the disk subsystem and its algorithms. OS activities: free-space management, storage allocation, disk scheduling. Some storage need not be fast (‡ often called tertiary storage): it includes optical storage and magnetic tape, still must be managed (by the OS or applications), and varies between WORM (write-once, read-many-times) and RW (read-write).",
      "One purpose of the OS is to <b>hide attributes of hardware devices</b> from the user. The <b>I/O subsystem</b> is responsible for: memory management of I/O including <b>buffering</b> (storing data temporarily while it is being transferred), <b>caching</b> (storing parts of data in faster storage for performance), <b>spooling</b> (the overlapping of output of one job with input of other jobs); a general device-driver interface; drivers for specific hardware devices.",
      "<b>Protection</b>: any mechanism for <b>controlling access</b> of processes or users to resources defined by the OS. <b>Security</b>: <b>defense</b> of the system against internal and external <b>attacks</b> (denial-of-service, viruses, identity theft, theft of service).",
      "Systems generally first distinguish among users, to determine who can do what. User identities (<b>user IDs</b>, security IDs) include a name and an associated number, one per user; the user ID is then associated with all files and processes of that user to determine access control. The group identifier (<b>group ID</b>) allows a set of users to be defined and controls managed, then is also associated with each process and file. <b>Privilege escalation</b> allows a user to change to an effective ID with more rights."
     ]
    }
   ],
   "cards": [
    [
     "Operating system (definition)",
     "A program that acts as an intermediary between a user of a computer and the computer hardware."
    ],
    [
     "3 OS goals",
     "Execute user programs and make solving problems easier; make the system convenient to use; use the hardware efficiently."
    ],
    [
     "4 components of a computer system",
     "Hardware, operating system, application programs, users."
    ],
    [
     "OS as resource allocator",
     "Manages all resources; decides between conflicting requests for efficient and fair use."
    ],
    [
     "OS as control program",
     "Controls execution of programs to prevent errors and improper use of the computer."
    ],
    [
     "Kernel",
     "The one program running at all times on the computer."
    ],
    [
     "Bootstrap program",
     "Loaded at power-up/reboot from ROM or EPROM (firmware); initializes the system, loads the kernel and starts it."
    ],
    [
     "Trap / exception",
     "A software-generated interrupt caused by an error or a user request."
    ],
    [
     "Interrupt vector",
     "Table containing the addresses of all interrupt service routines."
    ],
    [
     "Two ways to determine the interrupt type",
     "Polling, or a vectored interrupt system."
    ],
    [
     "DMA",
     "Controller moves blocks directly between buffer and main memory without CPU; one interrupt per block, not per byte."
    ],
    [
     "Storage hierarchy (top to bottom)",
     "Registers, cache, main memory, SSD, hard disk, optical disk, magnetic tape."
    ],
    [
     "Multiprocessor advantages",
     "Increased throughput, economy of scale, increased reliability."
    ],
    [
     "Asymmetric vs symmetric multiprocessing",
     "Asymmetric: each processor has a specific task. Symmetric: each processor performs all tasks."
    ],
    [
     "Mode bit values",
     "Kernel mode = 0, user mode = 1."
    ],
    [
     "Why a timer?",
     "To prevent infinite loops or a process hogging resources; the OS regains control when the counter reaches zero."
    ],
    [
     "Protection vs security",
     "Protection controls access to resources; security defends against internal and external attacks."
    ],
    [
     "Buffering / caching / spooling",
     "Buffering: temporary storage during transfer. Caching: faster copy for performance. Spooling: overlap output of one job with input of others."
    ]
   ],
   "qa": [
    [
     "What are the operating system goals?",
     "1) Execute user programs and make solving user problems easier. 2) Make the computer system convenient to use. 3) Use the computer hardware in an efficient manner."
    ],
    [
     "What is the Operating System definition?",
     "There is no universally accepted definition. The OS is a program that acts as an intermediary between the user and the hardware. It is a resource allocator (manages all resources and decides between conflicting requests for efficient and fair use) and a control program (controls execution of programs to prevent errors and improper use). \"Everything a vendor ships\" is an approximation; the one program running at all times is the kernel, and everything else is a system program or an application program."
    ],
    [
     "What are the differences between a trap and an interrupt?",
     "An interrupt is usually generated by hardware (e.g. a device controller finishing I/O) and is asynchronous; it transfers control to the interrupt service routine through the interrupt vector. A trap (exception) is a software-generated interrupt caused either by an error (e.g. division by zero, invalid memory access) or by a user program requesting an OS service (system call)."
    ],
    [
     "Why is DMA used?",
     "For high-speed I/O devices that transmit at close to memory speed. The device controller transfers whole blocks of data from its buffer directly to main memory without CPU intervention, generating only one interrupt per block instead of one per byte, so the CPU is free for other work."
    ],
    [
     "What are the differences between timesharing and multiprogramming systems?",
     "Multiprogramming (batch) keeps several jobs in memory so the CPU always has one to execute; when a job waits (e.g. for I/O) the OS switches to another. Its goal is CPU efficiency; there is no user interaction. Timesharing (multitasking) switches the CPU among jobs so frequently that users can interact with each running program; response time should be under 1 second, and it needs CPU scheduling, swapping and virtual memory."
    ],
    [
     "What is the difference between kernel and user mode?",
     "A hardware mode bit distinguishes them (kernel 0, user 1). In kernel mode the OS can execute privileged instructions and access all resources. In user mode, programs cannot execute privileged instructions. A system call traps to kernel mode and the return resets to user mode. This protects the OS and other components from user programs."
    ],
    [
     "What are the four components of the computer system?",
     "1) Hardware: provides the basic computing resources (CPU, memory, I/O devices). 2) Operating system: controls and coordinates use of the hardware among various applications and users. 3) Application programs: define the ways in which the system resources are used to solve the computing problems of the users (word processors, compilers, web browsers, database systems, video games). 4) Users: people, machines, other computers."
    ],
    [
     "What is the bootstrap program function?",
     "The bootstrap program is loaded at power-up or reboot. It is typically stored in ROM or EPROM (known as firmware). It initializes all aspects of the system, and it loads the operating system kernel and starts its execution."
    ],
    [
     "Describe the multiprocessor and its advantages, and the differences between symmetric and asymmetric multiprocessing.",
     "Multiprocessor systems are growing in use and importance; they are also known as parallel systems or tightly-coupled systems. Advantages: 1) increased throughput, 2) economy of scale, 3) increased reliability. Two types: asymmetric multiprocessing, where each processor is assigned a specific task; and symmetric multiprocessing (SMP), where each processor performs all tasks."
    ],
    [
     "What is the difference between Protection and Security?",
     "Protection is any mechanism for controlling access of processes or users to resources defined by the OS. Security is defense of the system against internal and external attacks: denial-of-service, viruses, identity theft, theft of service."
    ]
   ],
   "quiz": [
    {
     "q": "Which of the following memories has more speed in accessing data and is volatile?",
     "o": [
      [
       "SRAM",
       "Correct. Static RAM is the fastest RAM (used for caches, \"CMOS SRAM\" in the storage table) and it is volatile."
      ],
      [
       "DRAM",
       "Volatile, but slower than SRAM because it must be refreshed. In practice it is used for main memory. Note that the slide's storage table (slide 33) prints \"CMOS SRAM\" as the technology of main memory; ‡ real main memory is DRAM."
      ],
      [
       "EPROM",
       "Non-volatile read-only memory (e.g. where the bootstrap is stored)."
      ],
      [
       "EEPROM",
       "EEPROM is non-volatile (it keeps its contents without power) and is slow to write, so it fails on both counts: it is neither the fastest nor volatile."
      ]
     ],
     "a": 0,
     "src": "Exam 2026"
    },
    {
     "q": "The most common secondary storage device is ________.",
     "o": [
      [
       "random access memory",
       "RAM is main (primary) memory, not secondary storage."
      ],
      [
       "solid state disks",
       "SSDs are faster and becoming more popular, but the classic answer is the magnetic disk."
      ],
      [
       "tape drives",
       "Magnetic tape is slow, sequential-access storage used for backup and archives (the slide's \"some storage need not be fast\", Topic 1, Mass-Storage Management; ‡ often called tertiary storage), not the common secondary store."
      ],
      [
       "magnetic disk",
       "Correct. The hard (magnetic) disk is the most common secondary storage."
      ]
     ],
     "a": 3,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"Flash memory is slower than DRAM but needs no power to retain its contents.\"",
     "o": [
      [
       "True",
       "Correct. Flash (SSD) access is 25,000–50,000 ns vs 80–250 ns for main memory, and flash is nonvolatile."
      ],
      [
       "False",
       "It is true: flash is nonvolatile and slower than DRAM."
      ]
     ],
     "a": 0,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"Interrupts may be triggered by either hardware or software.\"",
     "o": [
      [
       "True",
       "Correct. Hardware interrupts come from devices; software interrupts are traps/exceptions (errors or system calls)."
      ],
      [
       "False",
       "The slides say the OS is interrupt driven by both hardware and software."
      ]
     ],
     "a": 0,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"The operating system kernel consists of all system and application programs in a computer.\"",
     "o": [
      [
       "True",
       "The kernel is the one program running at all times. System and application programs are everything else."
      ],
      [
       "False",
       "Correct. Everything other than the kernel is a system program or an application program."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"An initial bootstrap program is in the form of random-access memory (RAM).\"",
     "o": [
      [
       "True",
       "RAM is volatile, so the bootstrap would be lost at power-off."
      ],
      [
       "False",
       "Correct. The bootstrap is stored in ROM or EPROM (firmware)."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"Allocating and deallocating memory space as needed is not one of the activities of the operating system.\"",
     "o": [
      [
       "True",
       "It is listed explicitly as a memory-management activity."
      ],
      [
       "False",
       "Correct. Memory management activities: tracking used memory, deciding what moves in/out, and allocating/deallocating space."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"Solid state disks are generally faster than magnetic disks.\"",
     "o": [
      [
       "True",
       "Correct. SSDs are faster than hard disks and nonvolatile."
      ],
      [
       "False",
       "The slide states: \"Solid-state disks – faster than hard disks\"."
      ]
     ],
     "a": 0,
     "src": "Exam 2026"
    },
    {
     "q": "A trap (exception) is:",
     "o": [
      [
       "A hardware signal from a device controller",
       "A signal raised by a device controller when it finishes an operation is a hardware interrupt. A trap is generated by software, not by a device (Topic 1)."
      ],
      [
       "A software-generated interrupt caused by an error or a user request",
       "Correct. The lecture defines a trap or exception as a software-generated interrupt caused either by an error (e.g. division by zero) or by a user request for an OS service (Topic 1, Common Functions of Interrupts)."
      ],
      [
       "A table of interrupt service routine addresses",
       "A table holding the addresses of all the interrupt service routines is the interrupt vector, which the CPU uses to find the right handler; it is not a trap."
      ],
      [
       "A privileged instruction to set the timer",
       "Setting the timer is a privileged instruction the OS runs in kernel mode to regain control later. A trap is an interrupt event, not an instruction for the timer."
      ]
     ],
     "a": 1
    },
    {
     "q": "Where is the bootstrap program typically stored?",
     "o": [
      [
       "Main memory",
       "Main memory is volatile and empty at power-up."
      ],
      [
       "ROM or EPROM (firmware)",
       "Correct. The bootstrap program runs at power-up or reboot, so it must sit in non-volatile ROM or EPROM (firmware); it initializes the system and loads the kernel (Topic 1, Computer Startup)."
      ],
      [
       "Cache",
       "Cache is small, fast, volatile memory, so it is empty at power-up and cannot hold the program that starts the computer; the bootstrap is in ROM/EPROM."
      ],
      [
       "The hard disk only",
       "The kernel is on disk, but the bootstrap that loads it is in firmware."
      ]
     ],
     "a": 1
    },
    {
     "q": "With DMA, how many interrupts are generated when transferring a block of data?",
     "o": [
      [
       "One per byte",
       "One interrupt per byte is what happens without DMA, when the CPU moves each byte itself. DMA exists to avoid this for high-speed devices."
      ],
      [
       "One per word",
       "One interrupt per word is still CPU-driven transfer of small units. With DMA the controller moves the whole block and interrupts only once per block."
      ],
      [
       "One per block",
       "Correct. The controller moves the whole block, then interrupts once."
      ],
      [
       "None at all",
       "The controller still interrupts once to signal completion."
      ]
     ],
     "a": 2
    },
    {
     "q": "Which is NOT an advantage of multiprocessor systems listed in the lecture?",
     "o": [
      [
       "Increased throughput",
       "Increased throughput is advantage 1 in the lecture's list: more processors get more work done in less time, so it is not the answer."
      ],
      [
       "Economy of scale",
       "Economy of scale is advantage 2 in the lecture: processors share peripherals, storage and power, so a multiprocessor costs less than several separate systems."
      ],
      [
       "Increased reliability",
       "Increased reliability is advantage 3 in the lecture: if one processor fails, the others keep working (graceful degradation), so it is listed."
      ],
      [
       "Lower context-switch time",
       "Correct choice. The three listed advantages are throughput, economy of scale and reliability."
      ]
     ],
     "a": 3
    },
    {
     "q": "In dual-mode operation, the mode bit for kernel mode is:",
     "o": [
      [
       "0",
       "Correct. Kernel = 0, user = 1 (a system call sets it to 0, the return sets it to 1)."
      ],
      [
       "1",
       "1 is the mode bit for user mode. A system call switches it to 0 (kernel), and returning from the call resets it to 1 (Topic 1, dual-mode operation)."
      ],
      [
       "2",
       "Dual mode has only two modes, user and kernel, so the bit is 0 or 1. Extra modes such as a VMM mode come from multi-mode CPUs, not the dual-mode bit."
      ],
      [
       "It depends on the process priority",
       "The mode bit is set by hardware for user versus kernel code; it has nothing to do with process priority, which belongs to CPU scheduling."
      ]
     ],
     "a": 0
    },
    {
     "q": "Symmetric multiprocessing (SMP) means:",
     "o": [
      [
       "Each processor is assigned a specific task",
       "Assigning each processor a specific task is the lecture's definition of asymmetric multiprocessing, the opposite of SMP."
      ],
      [
       "Each processor performs all tasks",
       "Correct. The lecture defines symmetric multiprocessing as each processor performing all tasks, while in asymmetric multiprocessing each processor is assigned a specific task (Topic 1, Multiprocessors)."
      ],
      [
       "Only one processor runs the OS",
       "That is a form of asymmetric (master/slave) multiprocessing."
      ],
      [
       "Processors do not share memory",
       "Multiprocessors are tightly coupled and share memory."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 2,
   "title": "Processes and Interprocess Communication",
   "notes": [
    {
     "h": "Process concept",
     "pts": [
      "An OS executes a variety of programs: batch systems run <b>jobs</b>; time-shared systems run <b>user programs or tasks</b>. The textbook uses job and process almost interchangeably.",
      "<b>Process</b> = a program in execution; execution must progress in <b>sequential</b> fashion.",
      "Parts of a process in memory (from max address down to 0): stack (temporary data: function parameters, return addresses, local variables) grows down; heap (memory dynamically allocated during run time: new, delete, malloc, free) grows up; data section (global and static variables: declared outside the main function and <b>can be accessed by any function</b>); text section (program code). Plus the current activity: program counter and processor registers.",
      "A program is a <b>passive</b> entity stored on disk (executable file); a process is <b>active</b>. A program becomes a process when its executable file is loaded into memory. <b>Execution of a program is started via GUI mouse clicks, command line entry of its name, etc.</b>",
      "One program can be several processes (e.g. multiple users running the same program)."
     ],
     "table": [
      [
       "Program",
       "Process"
      ],
      [
       "<b>Passive</b> entity",
       "<b>Active</b> entity"
      ],
      [
       "Stored on disk as an executable file",
       "Created when the executable file is loaded into memory"
      ],
      [
       "Just a set of instructions",
       "Has a program counter, registers, stack, data, heap and a state"
      ],
      [
       "One program…",
       "…can be several processes"
      ]
     ],
     "fig": [
      "os-proc-memory"
     ],
     "figAt": {
      "os-proc-memory": 2
     },
     "figH": {
      "os-proc-memory": "A process in memory: stack, heap, data and text"
     }
    },
    {
     "h": "Process states and the PCB",
     "pts": [
      "As a process executes, it changes <b>state</b>:",
      "<b>new</b>: being created. <b>running</b>: instructions are being executed. <b>waiting</b>: waiting for some event (I/O completion, signal). <b>ready</b>: waiting to be assigned to a processor. <b>terminated</b>: finished execution.",
      "Transitions (state diagram): new →<i>admitted</i>→ ready →<i>scheduler dispatch</i>→ running; running →<i>interrupt</i>→ ready; running →<i>I/O or event wait</i>→ waiting →<i>I/O or event completion</i>→ ready; running →<i>exit</i>→ terminated.",
      "On a single processor only <b>one process can be running</b> at any instant; many can be ready or waiting.",
      "<b>PCB (Process Control Block, task control block)</b> holds: <b>process state</b> (running, waiting, etc.); process number; <b>program counter</b> (location of instruction to next execute); <b>CPU registers</b> (contents of all process-centric registers); CPU-scheduling info (priorities, scheduling queue pointers); memory-management info (memory allocated to the process); accounting info (CPU used, clock time elapsed since start, time limits); I/O status info (I/O devices allocated to the process, list of open files).",
      "Figure (slide 6, Process Control Block): a column of fields from top to bottom: <b>process state</b>; <b>process number</b>; <b>program counter</b>; <b>registers</b>; <b>memory limits</b>; <b>list of open files</b>; • • • (more fields).",
      "<b>Threads</b>: a process may have multiple program counters, so multiple threads of control can execute at once; the PCB must then store per-thread details."
     ],
     "code": "        admitted            interrupt            exit\n  new ─────────► ready ◄──────────── running ─────────► terminated\n                   ▲   ───────────────►  │\n                   │   scheduler dispatch│\n   I/O or event    │                     │ I/O or event wait\n   completion      └────── waiting ◄─────┘",
     "fig": [
      "os-state-diagram",
      "os-pcb"
     ],
     "figAt": {
      "os-state-diagram": 2,
      "os-pcb": 5
     },
     "figH": {
      "os-state-diagram": "The process state diagram: every state and transition",
      "os-pcb": "The process control block (PCB), field by field"
     }
    },
    {
     "h": "Process scheduling: queues and schedulers",
     "pts": [
      "Goal: maximize CPU use, quickly switch processes onto the CPU for time sharing. The <b>process scheduler</b> selects among available processes for next execution on CPU.",
      "The scheduler maintains scheduling queues of processes. Job queue: set of all processes in the system. Ready queue: set of all processes residing in main memory, ready and waiting to execute. Device queues: set of processes waiting for an I/O device. Processes migrate among the various queues.",
      "Figure (slide 9, Ready queue and various I/O device queues): each queue has a <b>queue header</b> with a <b>head</b> and a <b>tail</b> pointer. <b>Ready queue</b>: head → PCB7 → PCB2 → null, tail → PCB2 (each PCB holds registers, …). <b>Mag tape unit 0</b> and <b>mag tape unit 1</b>: head and tail both null (empty). <b>Disk unit 0</b>: head → PCB3 → PCB14 → PCB6 → null, tail → PCB6. <b>Terminal unit 0</b>: head and tail both → PCB5 → null. • • • (more device queues).",
      "Figure (slide 10, Representation of process scheduling): a <b>queueing diagram</b> represents queues, resources, flows. New processes enter the <b>ready queue</b> → <b>CPU</b> → exit (process ends), or the CPU leads to one of four paths, each returning to the ready queue: <b>I/O request</b> → <b>I/O queue</b> → <b>I/O</b>; <b>time slice expired</b>; <b>fork a child</b> → <b>child executes</b>; <b>wait for an interrupt</b> → <b>interrupt occurs</b>.",
      "<b>I/O-bound</b> process: more time doing I/O than computation, <b>many short CPU bursts</b>. <b>CPU-bound</b> process: more time computing, <b>few very long CPU bursts</b>.",
      "Mobile multitasking: some mobile systems (e.g., early version of iOS) allow <b>only one process to run, others suspended</b>. Due to screen real estate, user interface limits, iOS provides for a single <b>foreground</b> process (controlled via user interface) and multiple <b>background</b> processes (in memory, running, but not on the display, and with limits). Limits include single, short task, receiving notification of events, specific long-running tasks like audio playback. Android runs foreground and background with fewer limits; a background process uses a <b>service</b> to perform tasks; the service can keep running even if the background process is suspended, and has no user interface, small memory use.",
      "Figure (slide 12, Addition of medium-term scheduling): the <b>medium-term scheduler</b> can be added if the degree of multiprogramming needs to decrease: remove a process from memory, store it on disk, bring it back in from disk to continue execution (<b>swapping</b>). Diagram: processes enter the <b>ready queue</b> → <b>CPU</b> → <b>end</b>; CPU → <b>I/O waiting queues</b> → <b>I/O</b> → back to the ready queue; CPU → <b>swap out</b> → <b>partially executed swapped-out processes</b> → <b>swap in</b> → back to the ready queue."
     ],
     "table": [
      [
       "",
       "Short-term (CPU scheduler)",
       "Medium-term",
       "Long-term (job scheduler)"
      ],
      [
       "Role",
       "Selects which ready process runs next and allocates the CPU",
       "Removes processes from memory to disk and brings them back later (<b>swapping</b>)",
       "Selects which processes are brought into the <b>ready queue</b>"
      ],
      [
       "Frequency",
       "Very frequent (milliseconds), so must be fast",
       "As needed",
       "Infrequent (seconds, minutes), so may be slow"
      ],
      [
       "Controls",
       "Which process gets the CPU",
       "Decreases the degree of multiprogramming",
       "The <b>degree of multiprogramming</b>"
      ],
      [
       "Note",
       "Sometimes the only scheduler in a system",
       "Added when the degree of multiprogramming must decrease",
       "Should pick a good mix of I/O-bound and CPU-bound processes"
      ]
     ],
     "fig": [
      "os-device-queues",
      "os-queueing",
      "os-medium-term"
     ],
     "figAt": {
      "os-device-queues": 2,
      "os-queueing": 3
     },
     "figH": {
      "os-device-queues": "The ready queue and the I/O device queues",
      "os-queueing": "The queueing diagram: how a process moves between queues",
      "os-medium-term": "Medium-term scheduling: swapping processes out and back in"
     }
    },
    {
     "h": "Context switch",
     "pts": [
      "When the CPU switches to another process, the system must <b>save the state of the old process</b> and <b>load the saved state of the new process</b>. This is a <b>context switch</b>.",
      "The context of a process is represented in the <b>PCB</b>. Figure (slide 7, CPU switch from process to process; columns process P0, operating system, process P1): P0 <b>executing</b> → <b>interrupt or system call</b> → OS: <b>save state into PCB0</b> … <b>reload state from PCB1</b> → P1 <b>executing</b> (P0 is <b>idle</b> from the save until it runs again; P1 was idle until the reload) → interrupt or system call → OS: <b>save state into PCB1</b> … <b>reload state from PCB0</b> → P0 executing again while P1 is <b>idle</b>.",
      "Context-switch time is pure <b>overhead</b>: the system does no useful work while switching. The more complex the OS and PCB, the longer the switch.",
      "It depends on hardware support: some hardware provides <b>multiple register sets per CPU</b>, so multiple contexts are loaded at once.",
      "Kernel actions: save PC, registers and state of the running process into its PCB; update its state (ready/waiting) and move it to the proper queue; select the next process; restore its PC, registers and memory info from its PCB; switch to user mode and jump to its saved PC."
     ],
     "fig": [
      "os-cpu-switch"
     ],
     "figAt": {
      "os-cpu-switch": 1
     },
     "figH": {
      "os-cpu-switch": "The CPU switching from process P0 to P1 and back"
     }
    },
    {
     "h": "Operations on processes: creation and termination",
     "pts": [
      "Operations on processes: the system must provide mechanisms for <b>process creation</b> and <b>process termination</b>.",
      "Parents create children, forming a <b>tree of processes</b> (Linux: init (pid 1) has children login, kthreadd and sshd; login → bash → ps and emacs). Processes are identified by a <b>process identifier (PID)</b>.",
      "<b>Resource sharing options</b>: parent and children share all resources; children share a subset; or share none. <b>Execution options</b>: run concurrently, or the parent waits until the children terminate.",
      "<b>Address space (code block) has two types</b>: the child is a duplicate of the parent, or the child has a program loaded into it.",
      "UNIX: <b>fork()</b> creates a new process (returns 0 in the child, the child's PID in the parent, &lt; 0 on error); <b>exec()</b> used after fork() replaces the process' memory space with a new program; parent calls <b>wait()</b>. Windows: <b>CreateProcess()</b> (e.g. starts mspaint.exe) then WaitForSingleObject().",
      "Termination: a process executes its last statement and then <b>asks the operating system to delete it</b> using the exit() system call; status data returns from child to parent (via wait()); the process' resources are deallocated by the OS.",
      "Parent may terminate the execution of children with the abort() system call. Some reasons: the child has exceeded allocated resources; the task assigned to the child is no longer required; the parent is exiting and the OS does not allow a child to continue if its parent terminates.",
      "Some operating systems do not allow a child to exist if its parent has terminated: <b>if a process terminates, then all its children must also be terminated</b>. <b>Cascading termination</b>: all children, grandchildren, etc. are terminated; the termination is initiated by the operating system.",
      "<code>pid = wait(&amp;status);</code> returns status and the pid of the terminated child. <b>Zombie</b>: terminated, but no parent is waiting (parent has not called wait() yet). <b>Orphan</b>: parent terminated without invoking wait()."
     ],
     "code": "pid_t pid = fork();            /* fork a child process */\nif (pid < 0) {                 /* error occurred */\n    fprintf(stderr, \"Fork Failed\"); return 1;\n} else if (pid == 0) {         /* child process */\n    execlp(\"/bin/ls\", \"ls\", NULL);\n} else {                       /* parent process */\n    wait(NULL);                /* wait for the child to complete */\n    printf(\"Child Complete\");\n}",
     "fig": [
      "os-fork-life"
     ],
     "figAt": {
      "os-fork-life": 4
     },
     "figH": {
      "os-fork-life": "Process creation and termination: fork(), exec(), wait() and exit()"
     }
    },
    {
     "h": "Chrome multiprocess architecture and IPC models",
     "pts": [
      "Many web browsers ran as a single process <b>(some still do)</b>: if one web site causes trouble, the entire browser can hang or crash. Chrome has 3 process types: Browser process (UI, disk and network I/O); Renderer processes (render pages, HTML, JavaScript; a new one per website; run in a sandbox restricting disk and network I/O, <b>minimizing effect of security exploits</b>); Plug-in process for each type of plug-in. Figure (slide 19, Chrome screenshot with four tabs): <b>each tab represents a separate process</b>.",
      "Processes are <b>independent</b> or <b>cooperating</b> (can affect or be affected by others, including sharing data).",
      "Reasons for cooperating processes: <b>information/data sharing, computation speedup, modularity, convenience</b>. They need <b>IPC</b>.",
      "Two IPC models: <b>shared memory</b> and <b>message passing</b> (figure: (a) message passing through a message queue in the kernel; (b) a shared-memory region between process A and B).",
      "<b>Shared memory</b>: an area of memory shared among communicating processes; communication is under the control of the <b>user processes, not the OS</b>; the major issue is <b>synchronizing</b> their actions.",
      "<b>Producer–consumer problem</b>: the producer produces information consumed by the consumer. <b>Unbounded buffer</b>: no practical limit; <b>bounded buffer</b>: fixed size."
     ],
     "code": "#define BUFFER_SIZE 10\nitem buffer[BUFFER_SIZE];\nint in = 0, out = 0;            /* shared */\n\n/* Producer */\nwhile (true) {\n    while (((in + 1) % BUFFER_SIZE) == out) ;   /* buffer full: do nothing */\n    buffer[in] = next_produced;\n    in = (in + 1) % BUFFER_SIZE;\n}\n/* Consumer */\nwhile (true) {\n    while (in == out) ;                           /* buffer empty: do nothing */\n    next_consumed = buffer[out];\n    out = (out + 1) % BUFFER_SIZE;\n}\n/* Correct, but can only use BUFFER_SIZE - 1 elements */",
     "fig": [
      "os-chrome"
     ],
     "figAt": {
      "os-chrome": 0
     },
     "figH": {
      "os-chrome": "Chrome's multiprocess design vs a single-process browser"
     }
    },
    {
     "h": "Message passing, synchronization, buffering and sockets",
     "pts": [
      "Message passing: processes communicate and synchronize <b>without shared variables</b>. Operations: <b>send(message)</b> and <b>receive(message)</b>; message size fixed or variable. P and Q must establish a <b>communication link</b> and exchange messages.",
      "Implementation issues: how links are established; can a link connect more than two processes; how many links per pair; link capacity; fixed or variable message size; unidirectional or bidirectional.",
      "Link implementation: <b>Physical</b>: shared memory, hardware bus, network. <b>Logical</b>: direct or indirect; synchronous or asynchronous; automatic or explicit buffering.",
      "<b>Direct</b>: name each other: send(P, msg), receive(Q, msg). Links established automatically; exactly one pair per link; exactly one link per pair; usually bidirectional.",
      "<b>Indirect</b>: via <b>mailboxes (ports)</b> with unique IDs: send(A, msg), receive(A, msg). Link exists only if they share a mailbox; a link may connect many processes; a pair may share several links. Operations: create mailbox, send/receive, destroy. If P1, P2, P3 share A and P1 sends, who receives? Solutions: link of at most two processes; only one process at a time may receive; or the system picks the receiver arbitrarily and notifies the sender.",
      "<b>Blocking = synchronous</b>: blocking send (sender blocked until the message is received), blocking receive (receiver blocked until a message is available). <b>Non-blocking = asynchronous</b>: send and continue; receive a valid message or null. Both blocking = <b>rendezvous</b>.",
      "<b>Buffering</b> (queue attached to the link): <b>zero capacity</b> (sender waits for receiver, rendezvous); <b>bounded capacity</b> (n messages; sender waits if full); <b>unbounded</b> (sender never waits).",
      "<b>Socket</b> = endpoint for communication = <b>IP address + port</b>, e.g. 161.25.19.8:1625 is port 1625 on host 161.25.19.8. Communication is between a pair of sockets. Ports below 1024 are well known (standard services). <b>127.0.0.1</b> = loopback (the local system)."
     ]
    }
   ],
   "cards": [
    [
     "Process",
     "A program in execution; an active entity."
    ],
    [
     "Program",
     "A passive entity: an executable file stored on disk."
    ],
    [
     "Stack section",
     "Temporary data: function parameters, return addresses, local variables."
    ],
    [
     "Data section",
     "Global and static variables."
    ],
    [
     "Heap",
     "Memory dynamically allocated at run time (new, malloc)."
    ],
    [
     "Text section",
     "The program code."
    ],
    [
     "5 process states",
     "New, ready, running, waiting, terminated."
    ],
    [
     "PCB contents",
     "State, PC, CPU registers, scheduling info, memory-management info, accounting info, I/O status info."
    ],
    [
     "Long-term scheduler",
     "Selects processes to bring into the ready queue; controls the degree of multiprogramming; infrequent."
    ],
    [
     "Short-term scheduler",
     "Selects the next process to run on the CPU; invoked every few milliseconds."
    ],
    [
     "Medium-term scheduler",
     "Swaps processes out to disk and back in to reduce the degree of multiprogramming."
    ],
    [
     "I/O-bound vs CPU-bound",
     "I/O-bound: many short CPU bursts. CPU-bound: few very long CPU bursts."
    ],
    [
     "Context switch",
     "Saving the old process state into its PCB and loading the new one; pure overhead."
    ],
    [
     "fork() / exec() / wait()",
     "fork creates a child; exec replaces its memory with a new program; wait makes the parent wait for a child."
    ],
    [
     "Zombie vs orphan",
     "Zombie: terminated but the parent has not called wait(). Orphan: its parent terminated without calling wait()."
    ],
    [
     "Cascading termination",
     "In some operating systems, when a process terminates all its children, grandchildren, etc. are also terminated; the termination is initiated by the OS."
    ],
    [
     "Reasons for cooperating processes",
     "Data sharing, computation speedup, modularity, convenience."
    ],
    [
     "Two IPC models",
     "Shared memory and message passing."
    ],
    [
     "Rendezvous",
     "Both send and receive are blocking."
    ],
    [
     "Socket",
     "Communication endpoint = IP address + port (e.g. 161.25.19.8:1625)."
    ]
   ],
   "qa": [
    [
     "Distinguish between a program and a process.",
     "A program is a passive entity: a set of instructions stored on disk as an executable file. A process is an active entity: a program in execution, with a program counter, registers, stack, data section and heap, and a state. A program becomes a process when it is loaded into memory, and one program can be several processes."
    ],
    [
     "Draw and describe the process states.",
     "new (being created) → admitted → ready (waiting to be assigned a CPU) → scheduler dispatch → running (instructions executing). From running: interrupt → ready; I/O or event wait → waiting (waiting for an event); exit → terminated (finished). From waiting: I/O or event completion → ready."
    ],
    [
     "Differentiate among short-term, medium-term and long-term scheduling.",
     "Short-term (CPU scheduler) picks which ready process gets the CPU next. It runs every few milliseconds, so it must be fast. Long-term (job scheduler) picks which processes enter the ready queue. It runs every few seconds or minutes and controls the degree of multiprogramming. Medium-term swaps processes out of memory to disk and back in later, to decrease the degree of multiprogramming."
    ],
    [
     "Describe the actions taken by a kernel to context-switch between processes.",
     "On an interrupt or system call, the kernel saves the context (PC, registers, state, memory info) of the running process into its PCB and moves it to the ready or waiting queue. The scheduler then selects the next process, and the kernel reloads that process's context from its PCB and resumes it. The time spent is overhead, and hardware with multiple register sets can reduce it."
    ],
    [
     "Describe the shared-memory model and the message-passing model.",
     "Shared memory: the processes set up a common memory region and read and write it directly. It is fast, and the processes (not the OS) control it, but they must synchronize, e.g. the bounded-buffer producer-consumer. Message passing: processes exchange messages through send/receive over a communication link, which may be direct or indirect (mailboxes), blocking or non-blocking, with zero, bounded or unbounded buffering. It needs no shared variables and is easier to use in distributed systems, but each message involves the kernel."
    ],
    [
     "What is a socket?",
     "An endpoint for communication, identified by an IP address concatenated with a port number (e.g. 161.25.19.8:1625). Communication takes place between a pair of sockets. Ports below 1024 are well known and used for standard services, and 127.0.0.1 is the loopback address."
    ],
    [
     "Why is Direct Memory Access (DMA) used?",
     "DMA is used for high-speed I/O devices able to transmit data at close to memory speeds. The device controller transfers blocks of data from buffer storage directly to main memory without CPU intervention, and only one interrupt is generated per block, rather than one interrupt per byte (Topic 1, Direct Memory Access Structure)."
    ],
    [
     "Describe the differences between I/O-bound programs and CPU-bound programs.",
     "An <b>I/O-bound process</b> spends more time doing I/O than computations: many short CPU bursts. A <b>CPU-bound process</b> spends more time doing computations: few very long CPU bursts."
    ],
    [
     "Describe the process creation.",
     "A parent process creates children processes, which in turn create other processes, forming a tree of processes; each process is identified and managed via a process identifier (PID). Resource sharing options: parent and children share all resources; children share a subset of the parent's resources; or parent and child share no resources. Execution options: parent and children execute concurrently, or the parent waits until the children terminate. Address space (code block) has two types: the child is a duplicate of the parent, or the child has a program loaded into it. UNIX examples: the fork() system call creates a new process; the exec() system call is used after a fork() to replace the process' memory space with a new program."
    ],
    [
     "Describe the process termination.",
     "A process executes its last statement and then asks the operating system to delete it using the exit() system call: status data returns from child to parent (via wait()), and the process' resources are deallocated by the OS. A parent may terminate children with the abort() system call when the child has exceeded allocated resources, the task assigned to the child is no longer required, or the parent is exiting and the OS does not allow a child to continue if its parent terminates. Some operating systems do not allow a child to exist if its parent has terminated (cascading termination: all children, grandchildren, etc. are terminated, initiated by the OS). The parent may wait for a child with pid = wait(&amp;status), which returns status information and the pid of the terminated process. If no parent is waiting (did not invoke wait()), the process is a zombie; if the parent terminated without invoking wait(), the process is an orphan."
    ]
   ],
   "quiz": [
    {
     "q": "The process whose parent is terminated is called a(n) ________ process.",
     "o": [
      [
       "zombie",
       "A zombie has terminated itself but its parent has not yet called wait()."
      ],
      [
       "orphan",
       "Correct. If the parent terminated without invoking wait(), the process is an orphan."
      ],
      [
       "main",
       "\"Main\" is not a process type in the lecture; it suggests the main() function or a main thread. A process whose parent terminated is an orphan."
      ],
      [
       "renderer",
       "Renderer is one of Chrome's three process types (it renders web pages, one per site). It has nothing to do with a terminated parent."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "A ________ saves the state of the currently running process and restores the state of the next process to run.",
     "o": [
      [
       "save-and-restore",
       "\"Save-and-restore\" describes what happens but is not the lecture's term. The operation that saves the old state and loads the new one is a context switch."
      ],
      [
       "state switch",
       "\"State switch\" is not a term in the lecture; a process changing state (e.g. running to ready) is a state transition, while saving/loading contexts is a context switch."
      ],
      [
       "context switch",
       "Correct. When the CPU switches to another process, the system saves the state of the old process and loads the saved state of the new one via a context switch; the context is kept in the PCB (Topic 2, Context Switch)."
      ],
      [
       "none of the mentioned",
       "This is wrong because one option names it: the context switch saves the old process's state and restores the next one's, as stored in the PCB."
      ]
     ],
     "a": 2,
     "src": "Exam 2026"
    },
    {
     "q": "The value of the current address of the process (the next instruction to execute) is held in the:",
     "o": [
      [
       "Program counter",
       "Correct. The PC holds the location of the next instruction."
      ],
      [
       "heap",
       "The heap holds memory allocated dynamically at run time (malloc, new). It stores data, not the address of the next instruction."
      ],
      [
       "data section",
       "The data section holds global and static variables. The address of the next instruction is in the program counter."
      ],
      [
       "stack section",
       "Parameters, return addresses and local variables."
      ]
     ],
     "a": 0,
     "src": "Exam 2026"
    },
    {
     "q": "The ________ scheduler selects which processes should be brought into the ready queue.",
     "o": [
      [
       "Short-term",
       "Short-term picks the next process for the CPU."
      ],
      [
       "Medium-term",
       "The medium-term scheduler reduces the degree of multiprogramming by swapping processes out to disk and back in; it does not admit new processes to the ready queue."
      ],
      [
       "Long term",
       "Correct. The job scheduler controls the degree of multiprogramming."
      ],
      [
       "none of the mentioned",
       "Wrong because the long-term (job) scheduler is listed: it selects which processes are brought into the ready queue."
      ]
     ],
     "a": 2,
     "src": "Exam 2026"
    },
    {
     "q": "A process that has terminated, but whose parent has not yet called wait(), is a ________ process.",
     "o": [
      [
       "zombie",
       "Correct. The lecture says that if no parent is waiting (it did not invoke wait()), the terminated process is a zombie (Topic 2, Process Termination). ‡ It stays in the process table until the parent collects its status."
      ],
      [
       "orphan",
       "An orphan's parent terminated without calling wait()."
      ],
      [
       "terminated",
       "It is terminated, but the specific name for this case is zombie."
      ],
      [
       "init",
       "init (pid 1, systemd on newer Linux) is the root of the process tree that adopts orphans; it is not the name for an unwaited terminated process."
      ]
     ],
     "a": 0,
     "src": "Exam 2026"
    },
    {
     "q": "The ________ application is the application appearing on the display screen of a mobile device.",
     "o": [
      [
       "main",
       "\"Main\" is not a mobile-multitasking term. The lecture splits apps into a single foreground process and background processes."
      ],
      [
       "foreground",
       "Correct. iOS: a single foreground process controlled via the user interface."
      ],
      [
       "background",
       "Background processes are in memory but not on the display."
      ],
      [
       "display",
       "\"Display\" is not a process type in the lecture. The app shown on screen and controlled through the user interface is the foreground process."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"The process is a passive entity.\"",
     "o": [
      [
       "True",
       "The program is passive; the process is active."
      ],
      [
       "False",
       "Correct. A process is an active entity (a program in execution)."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"In the execution of parent–child processes, the parent process terminates first.\"",
     "o": [
      [
       "True",
       "Not necessarily. The parent usually waits for the child with wait(), and if it did exit first the child would become an orphan (or be killed by cascading termination)."
      ],
      [
       "False",
       "Correct. Execution options are \"run concurrently\" or \"parent waits until children terminate\". There is no rule that the parent ends first."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"For a single-processor system, there will never be more than one process in the Running state.\"",
     "o": [
      [
       "True",
       "Correct. One CPU executes one process at a time; the others are ready or waiting."
      ],
      [
       "False",
       "With one processor only one process can be running at any instant."
      ]
     ],
     "a": 0,
     "src": "Exam 2026"
    },
    {
     "q": "An I/O-bound process has:",
     "o": [
      [
       "Few very long CPU bursts",
       "Few very long CPU bursts describes a CPU-bound process, which spends more time computing than doing I/O (Topic 2, schedulers)."
      ],
      [
       "Many short CPU bursts",
       "Correct. It spends more time doing I/O than computation."
      ],
      [
       "No CPU bursts",
       "Every process needs the CPU to run its instructions. An I/O-bound process still has CPU bursts; they are just many and short."
      ],
      [
       "Only one CPU burst",
       "A single CPU burst would mean computing once and never returning from I/O. I/O-bound processes alternate many short CPU bursts with I/O."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the bounded-buffer shared-memory solution with BUFFER_SIZE = 10, how many items can the buffer hold at once?",
     "o": [
      [
       "10",
       "One slot is always left empty to tell \"full\" from \"empty\"."
      ],
      [
       "9",
       "Correct. The solution can only use BUFFER_SIZE − 1 elements."
      ],
      [
       "11",
       "11 exceeds the array size: buffer[BUFFER_SIZE] has only 10 slots, and the solution uses at most BUFFER_SIZE − 1 = 9 of them."
      ],
      [
       "Unlimited",
       "An unlimited buffer is the unbounded-buffer case. This is a bounded buffer with a fixed size of 10, of which 9 slots can be used."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which of the following is information in the PCB?",
     "o": [
      [
       "Program counter, CPU registers, list of open files",
       "Correct. The PCB holds the program counter, the CPU registers and the I/O status information, which includes the list of open files (Topic 2, Process Control Block)."
      ],
      [
       "The source code of the program",
       "The code is in the text section of memory, not in the PCB."
      ],
      [
       "The interrupt vector",
       "The interrupt vector is system-wide, not per process."
      ],
      [
       "The file allocation table",
       "The file allocation table is a file-system structure on disk shared by all files. The PCB lists only the process's own open files."
      ]
     ],
     "a": 0
    },
    {
     "q": "When both send and receive are blocking, this is called:",
     "o": [
      [
       "Asynchronous communication",
       "Asynchronous communication means non-blocking send/receive. Blocking on both sides is synchronous and is called a rendezvous."
      ],
      [
       "A rendezvous",
       "Correct. The lecture says that when both send and receive are blocking, we have a rendezvous: the sender and receiver wait for each other (Topic 2, message passing)."
      ],
      [
       "Unbounded buffering",
       "Unbounded buffering is a queue capacity where the sender never waits; it is about buffering, not about both calls being blocking."
      ],
      [
       "Indirect communication",
       "Indirect communication means messages go through mailboxes (ports). It says where messages go, not whether send and receive block."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 3,
   "title": "CPU Scheduling",
   "notes": [
    {
     "h": "Basic concepts: bursts, scheduler, preemption, dispatcher",
     "pts": [
      "Maximum CPU utilization is obtained with multiprogramming. Process execution is a <b>CPU–I/O burst cycle</b>: a CPU burst followed by an I/O burst, and so on. The CPU-burst distribution is the main concern.",
      "Figure (slide 2, CPU–I/O burst cycle): a column of alternating blocks, with dots above and below meaning the cycle continues. <b>load store, add store, read from file</b> → labelled <b>CPU burst</b>; <b>wait for I/O</b> → <b>I/O burst</b>; <b>store increment, index, write to file</b> → <b>CPU burst</b>; <b>wait for I/O</b> → <b>I/O burst</b>; <b>load store, add store, read from file</b> → <b>CPU burst</b>; <b>wait for I/O</b> → <b>I/O burst</b>; and so on.",
      "The <b>CPU scheduler</b> selects a process from the <b>ready queue</b> and allocates a CPU core to it (the queue may be ordered in various ways).",
      "Scheduling decisions happen when a process: <b>(1)</b> switches running → waiting; <b>(2)</b> running → ready; <b>(3)</b> waiting → ready; <b>(4)</b> terminates.",
      "Figure (slide 3, process states): five states <b>new</b>, <b>ready</b>, <b>running</b>, <b>waiting</b>, <b>terminated</b>. Arrows: new → ready (<b>admitted</b>); ready → running (<b>scheduler dispatch</b>); running → ready (<b>interrupt</b>); running → waiting (<b>I/O or event wait</b>); waiting → ready (<b>I/O or event completion</b>); running → terminated (<b>exit</b>).",
      "For situations 1 and 4, there is <b>no choice</b> in terms of scheduling: a new process (<b>if one exists in the ready queue</b>) must be selected for execution. For situations 2 and 3, however, there is a choice.",
      "<b>Preemptive scheduling can cause race conditions</b> when data is shared: one process is preempted while updating data, and the second process reads inconsistent data.",
      "<b>Dispatcher</b> gives control of the CPU to the process chosen by the scheduler: <b>switching context</b>, <b>switching to user mode</b>, <b>jumping to the proper location</b> in the user program to restart it. <b>Dispatch latency</b> = time to stop one process and start another.",
      "Figure (slide 6, dispatch latency): boxes joined by downward arrows: <b>P0 executing</b> → <b>save state into PCB0</b> → <b>restore state from PCB1</b> → <b>P1 executing</b>. A bracket beside the two middle steps (from the end of P0 executing to the start of P1 executing) is labelled <b>dispatch latency</b>."
     ],
     "table": [
      [
       "Non-preemptive",
       "Preemptive"
      ],
      [
       "Scheduling only under circumstances <b>1 and 4</b>",
       "Scheduling also under circumstances 2 and 3"
      ],
      [
       "Once a process has the CPU it keeps it until it <b>terminates or switches to waiting</b>",
       "The CPU can be taken away from a running process (e.g. timer interrupt, a higher-priority or shorter job arrives)"
      ],
      [
       "Simple, no race conditions from preemption",
       "Better response time; can cause race conditions on shared data"
      ],
      [
       "e.g. FCFS, non-preemptive SJF, non-preemptive priority",
       "e.g. RR, SRTF, preemptive priority. Windows, macOS, Linux and UNIX all use preemptive scheduling"
      ]
     ],
     "fig": [
      "os-burst-cycle",
      "os-sched-states",
      "os-dispatch"
     ],
     "figAt": {
      "os-burst-cycle": 1,
      "os-sched-states": 5
     },
     "figH": {
      "os-burst-cycle": "The CPU–I/O burst cycle",
      "os-sched-states": "When scheduling decisions happen: the four situations",
      "os-dispatch": "The dispatcher and the dispatch latency"
     }
    },
    {
     "h": "Scheduling criteria and formulas",
     "pts": [
      "<b>CPU utilization</b>: keep the CPU as busy as possible → <b>maximize</b>.",
      "<b>Throughput</b>: number of processes that complete per time unit → <b>maximize</b>.",
      "<b>Turnaround time</b>: amount of time to execute a particular process (submission to completion) → <b>minimize</b>.",
      "<b>Waiting time</b>: amount of time a process has been waiting <b>in the ready queue</b> → <b>minimize</b>.",
      "<b>Response time</b>: time from submission of a request until the <b>first response</b> is produced → <b>minimize</b>.",
      "Exam method: draw the Gantt chart, read each process's completion time (CT), then compute TAT and WT for every process and average them. When all processes arrive at 0, the WT of a non-preemptive schedule is simply its start time."
     ],
     "formula": [
      "Turnaround time  TAT = Completion time − Arrival time",
      "Waiting time     WT  = TAT − Burst time",
      "                 (or: sum of all gaps the process spends in the ready queue)",
      "Average WT       = (WT1 + WT2 + … + WTn) / n",
      "Response time    = first time on CPU − Arrival time"
     ]
    },
    {
     "h": "FCFS (First-Come, First-Served)",
     "pts": [
      "Non-preemptive; processes run in arrival order. Lecture example: P1 = 24, P2 = 3, P3 = 3 (all at 0). The Gantt chart above is for order P1, P2, P3.",
      "Order P1, P2, P3: WT P1 = 0, P2 = 24, P3 = 27 → average <b>(0 + 24 + 27)/3 = 17</b>.",
      "Order P2, P3, P1: Gantt: <b>P2 0–3 | P3 3–6 | P1 6–30</b>. WT P1 = 6, P2 = 0, P3 = 3 → average <b>(6 + 0 + 3)/3 = 3</b>, much better than the previous case.",
      "<b>Convoy effect</b>: short processes stuck behind a long one make FCFS's average waiting time large."
     ],
     "table": [
      [
       "P1",
       "P2",
       "P3"
      ],
      [
       "0–24",
       "24–27",
       "27–30"
      ]
     ],
     "fig": [
      "os-fcfs-sim"
     ],
     "figH": {
      "os-fcfs-sim": "FCFS simulator: Gantt chart and waiting times"
     }
    },
    {
     "h": "SJF (Shortest-Job-First) and SRTF",
     "pts": [
      "Associate each process with the length of its <b>next CPU burst</b> and run the shortest first (ties → FCFS).",
      "<b>SJF is optimal</b>: it gives the <b>minimum average waiting time</b> for a given set of processes. The difficulty is knowing the next burst length (ask the user or estimate).",
      "The <b>preemptive</b> version is <b>Shortest-Remaining-Time-First (SRTF)</b>: when a new process arrives with a burst shorter than what remains of the running one, preempt.",
      "Lecture SJF example: P1 = 6, P2 = 8, P3 = 7, P4 = 3. Chart P4 (0–3), P1 (3–9), P3 (9–16), P2 (16–24). Average WT = <b>(3 + 16 + 9 + 0)/4 = 7</b>.",
      "‡ The slide's SJF table (slides 15–16) shows only <b>Process</b> and <b>Burst Time</b> (P1 6, P2 8, P3 7, P4 3), so its chart treats all processes as available at time 0. If a question also gives arrival times 0, 2, 4, 5, non-preemptive SJF gives P1 0–6 | P4 6–9 | P3 9–16 | P2 16–24 → WT 0, 14, 5, 1 → average 20/4 = 5. Follow what the question says about arrival times.",
      "Example of Shortest-remaining-time-first (slide 17): now we add the concepts of <b>varying arrival times and preemption</b> to the analysis.",
      "Lecture SRTF example (arrival/burst): P1 0/8, P2 1/4, P3 2/9, P4 3/5. At t = 1 P2 (4) &lt; P1's remaining 7, so P1 is preempted.",
      "SRTF (preemptive SJF) Gantt chart: <b>P1 0–1 | P2 1–5 | P4 5–10 | P1 10–17 | P3 17–26</b>. Average WT = [(10 − 1) + (1 − 1) + (17 − 2) + (5 − 3)]/4 = <b>26/4 = 6.5</b>."
     ],
     "table": [
      [
       "P1",
       "P2",
       "P4",
       "P1",
       "P3"
      ],
      [
       "0–1",
       "1–5",
       "5–10",
       "10–17",
       "17–26"
      ]
     ],
     "fig": [
      "os-sjf-sim",
      "os-srtf-sim"
     ],
     "figAt": {
      "os-sjf-sim": 4
     },
     "figH": {
      "os-sjf-sim": "SJF simulator: shortest job first",
      "os-srtf-sim": "SRTF simulator: preemptive shortest remaining time first"
     }
    },
    {
     "h": "Example of SJF (slides 15–16)",
     "pts": [
      "SJF scheduling chart: <b>P4 0–3 | P1 3–9 | P3 9–16 | P2 16–24</b>. Average waiting time = <b>(3 + 16 + 9 + 0)/4 = 7</b>."
     ],
     "table": [
      [
       "Process",
       "Burst Time"
      ],
      [
       "P1",
       "6"
      ],
      [
       "P2",
       "8"
      ],
      [
       "P3",
       "7"
      ],
      [
       "P4",
       "3"
      ]
     ]
    },
    {
     "h": "Round Robin (RR)",
     "pts": [
      "Each process gets a small unit of CPU time, the <b>time quantum q</b> (usually 10–100 ms). When it expires the process is <b>preempted and added to the end of the ready queue</b>. A timer interrupts every quantum.",
      "With n processes and quantum q, each gets 1/n of the CPU in chunks of at most q; <b>no process waits more than (n − 1)q</b> time units.",
      "Performance: <b>q large → behaves like FIFO/FCFS</b>; q small → too many context switches, so q must be large compared to the context-switch time (context switch &lt; 10 µs).",
      "Typically <b>higher average turnaround than SJF but better response</b>.",
      "Example of RR with time quantum = 4 (slides 20–21): P1 = 24, P2 = 3, P3 = 3. Gantt: <b>P1 0–4 | P2 4–7 | P3 7–10 | P1 10–14 | P1 14–18 | P1 18–22 | P1 22–26 | P1 26–30</b> (after P3, P1 is alone and runs one quantum at a time). Average WT = [(30 − 24) + (7 − 3) + (10 − 3)]/3 = <b>17/3 = 5.67</b>. (WT = completion − burst when all arrive at 0.)",
      "Convention used in all worked answers: when a process's quantum expires at the same instant a new process arrives, the <b>new arrival is queued first</b> and the preempted process goes behind it."
     ],
     "table": [
      [
       "P1",
       "P2",
       "P3",
       "P1",
       "P1",
       "P1",
       "P1",
       "P1"
      ],
      [
       "0–4",
       "4–7",
       "7–10",
       "10–14",
       "14–18",
       "18–22",
       "22–26",
       "26–30"
      ]
     ],
     "fig": [
      "os-rr-sim"
     ],
     "figH": {
      "os-rr-sim": "Round Robin simulator: try different time quanta"
     }
    },
    {
     "h": "Priority scheduling (and priority with RR)",
     "pts": [
      "Each process has a priority number (integer); the CPU goes to the highest priority, <b>smallest integer = highest priority</b>. Can be <b>preemptive or non-preemptive</b>.",
      "<b>SJF is a priority algorithm</b> where priority is the inverse of the predicted next CPU burst.",
      "<b>Problem: starvation</b>: low-priority processes may never execute. <b>Solution: aging</b>: gradually increase the priority of processes that wait a long time.",
      "Lecture example (burst/priority): P1 10/3, P2 1/1, P3 2/4, P4 1/5, P5 5/2. Chart P2 0–1, P5 1–6, P1 6–16, P3 16–18, P4 18–19. Average WT = (6 + 0 + 16 + 18 + 1)/5 = <b>41/5 = 8.2</b>.",
      "<b>Priority with Round-Robin</b> (slide 25): run the process with the highest priority; processes with the same priority run round-robin. Example (burst/priority): P1 4/3, P2 5/2, P3 8/2, P4 7/1, P5 3/3. Gantt chart with time quantum = 2: <b>P4 0–7 | P2 7–9 | P3 9–11 | P2 11–13 | P3 13–15 | P2 15–16 | P3 16–20 | P1 20–22 | P5 22–24 | P1 24–26 | P5 26–27</b>. Average WT = [(22) + (11) + (12) + (0) + (24)]/5 = <b>69/5 = 13.8</b>."
     ],
     "table": [
      [
       "P2",
       "P5",
       "P1",
       "P3",
       "P4"
      ],
      [
       "0–1",
       "1–6",
       "6–16",
       "16–18",
       "18–19"
      ]
     ],
     "fig": [
      "os-prio-sim",
      "os-prio-rr-sim"
     ],
     "figAt": {
      "os-prio-sim": 3
     },
     "figH": {
      "os-prio-sim": "Priority scheduling simulator",
      "os-prio-rr-sim": "Priority with Round Robin simulator"
     }
    },
    {
     "h": "Priority Scheduling w/ Round-Robin (slide 25)",
     "pts": [
      "P4 (priority 1) runs alone 0–7; P2 and P3 (priority 2) alternate in quanta of 2 until P2 finishes at 16, then P3 runs 16–20; P1 and P5 (priority 3) alternate 20–27. Each waiting time is completion − burst: P1 26 − 4 = 22, P2 16 − 5 = 11, P3 20 − 8 = 12, P4 7 − 7 = 0, P5 27 − 3 = 24 → 69/5 = 13.8."
     ],
     "table": [
      [
       "Process",
       "Burst Time",
       "Priority"
      ],
      [
       "P1",
       "4",
       "3"
      ],
      [
       "P2",
       "5",
       "2"
      ],
      [
       "P3",
       "8",
       "2"
      ],
      [
       "P4",
       "7",
       "1"
      ],
      [
       "P5",
       "3",
       "3"
      ]
     ]
    },
    {
     "h": "Multilevel queue and multilevel feedback queue",
     "pts": [
      "<b>Multilevel queue</b>: with priority scheduling, keep a separate queue for each priority and schedule from the highest-priority queue. Prioritization can be by process type: <b>real-time</b> (highest) → <b>system</b> → <b>interactive</b> → <b>batch</b> (lowest).",
      "Figure (slide 26, multilevel queue): one queue per priority level: <b>priority = 0</b>: T0 T1 T2 T3 T4; <b>priority = 1</b>: T5 T6 T7; <b>priority = 2</b>: T8 T9 T10 T11; dots (more levels); <b>priority = n</b>: Tx Ty Tz. Schedule the process in the highest-priority queue.",
      "Figure (slide 27, prioritization based upon process type): four horizontal queues, each with an arrow entering on the left and leaving on the right; from top (<b>highest priority</b>) to bottom (<b>lowest priority</b>): <b>real-time processes</b>, <b>system processes</b>, <b>interactive processes</b>, <b>batch processes</b>.",
      "<b>Multilevel feedback queue</b>: a process <b>can move between queues</b>. Defined by: number of queues; scheduling algorithm of each queue; method to <b>upgrade</b> a process; method to <b>demote</b> a process; method to decide which queue a process enters when it needs service.",
      "<b>Aging can be implemented</b> using a multilevel feedback queue.",
      "Example: Q0 = RR with q = 8 ms, Q1 = RR with q = 16 ms, Q2 = FCFS. A new process enters Q0 and gets 8 ms; if not finished it moves to Q1 and gets 16 more ms; if it still does not complete it is preempted and moved to Q2.",
      "Figure (slide 29, multilevel feedback queue): an arrow enters the <b>quantum = 8</b> queue; each queue has an exit arrow on the right (the process finishes there); a line from the end of the quantum = 8 queue leads down into the <b>quantum = 16</b> queue, and a line from the end of that queue leads down into the <b>FCFS</b> queue."
     ],
     "fig": [
      "os-mlq",
      "os-mlq-types",
      "os-mlfq"
     ],
     "figAt": {
      "os-mlq": 1,
      "os-mlq-types": 2
     },
     "figH": {
      "os-mlq": "Multilevel queue: one queue per priority",
      "os-mlq-types": "Multilevel queue by process type",
      "os-mlfq": "Multilevel feedback queue: processes moving between queues"
     }
    },
    {
     "h": "Worked review problem (Topic 3 Q4, also Midterm 2021/22)",
     "pts": [
      "P1 = 10 (priority 3), P2 = 3 (1), P3 = 2 (2), P4 = 1 (4), all at time 0 in order P1…P4. (The table above details the RR q = 1 case.)",
      "<b>FCFS</b>: P1 0–10, P2 10–13, P3 13–15, P4 15–16 → WT 0, 10, 13, 15 → avg <b>9.5</b>.",
      "<b>SJF</b>: P4 0–1, P3 1–3, P2 3–6, P1 6–16 → WT P1 6, P2 3, P3 1, P4 0 → avg <b>2.5</b>.",
      "<b>RR q = 1</b>: P1 0–1 | P2 1–2 | P3 2–3 | P4 3–4 | P1 4–5 | P2 5–6 | P3 6–7 | P1 7–8 | P2 8–9 | P1 9–16 → WT P1 6, P2 6, P3 5, P4 3 → average <b>5</b>.",
      "<b>Priority</b>: P2 0–3, P3 3–5, P1 5–15, P4 15–16 → WT 5, 0, 3, 15 → avg <b>5.75</b>.",
      "Minimum average waiting time: <b>SJF (2.5)</b>, as SJF is provably optimal.",
      "Review Q5 (starvation): <b>SJF and priority</b> can starve (long or low-priority jobs may wait forever); the solution is <b>aging</b>. FCFS and RR do not starve. The slides and the revision sheet single out priority."
     ],
     "table": [
      [
       "Process",
       "Burst",
       "Completion",
       "Turnaround = CT − AT",
       "Waiting = TAT − BT"
      ],
      [
       "P1",
       "10",
       "16",
       "16",
       "<b>6</b>"
      ],
      [
       "P2",
       "3",
       "9",
       "9",
       "<b>6</b>"
      ],
      [
       "P3",
       "2",
       "7",
       "7",
       "<b>5</b>"
      ],
      [
       "P4",
       "1",
       "4",
       "4",
       "<b>3</b>"
      ],
      [
       "<b>Average</b>",
       "",
       "",
       "36/4 = 9",
       "<b>20/4 = 5</b>"
      ]
     ],
     "fig": [
      "os-review-sim"
     ],
     "figH": {
      "os-review-sim": "Review problem: all algorithms on one set of processes"
     }
    }
   ],
   "cards": [
    [
     "CPU–I/O burst cycle",
     "Process execution alternates CPU bursts and I/O bursts."
    ],
    [
     "4 moments of scheduling decisions",
     "Running→waiting, running→ready, waiting→ready, terminates."
    ],
    [
     "Non-preemptive scheduling",
     "Scheduling only when a process terminates or goes to waiting (cases 1 and 4)."
    ],
    [
     "Dispatcher's 3 jobs",
     "Switch context, switch to user mode, jump to the proper location in the user program."
    ],
    [
     "Dispatch latency",
     "Time for the dispatcher to stop one process and start another."
    ],
    [
     "Throughput",
     "Number of processes completed per time unit (maximize)."
    ],
    [
     "Turnaround time",
     "Completion − arrival (minimize)."
    ],
    [
     "Waiting time",
     "Time spent in the ready queue = turnaround − burst (minimize)."
    ],
    [
     "Response time",
     "Time from request submission to the first response (minimize)."
    ],
    [
     "Which algorithm gives minimum average waiting time?",
     "SJF (it is optimal)."
    ],
    [
     "Preemptive SJF is called",
     "Shortest-Remaining-Time-First (SRTF)."
    ],
    [
     "RR with a very large quantum becomes",
     "FCFS (FIFO)."
    ],
    [
     "RR max wait bound",
     "No process waits more than (n − 1)q."
    ],
    [
     "Starvation and its solution",
     "Low-priority processes may never run; aging (increase priority over time)."
    ],
    [
     "Priority convention in this course",
     "Smallest integer = highest priority."
    ],
    [
     "Multilevel feedback queue",
     "Processes move between queues (upgrade/demote); can implement aging."
    ],
    [
     "Priority + RR",
     "Highest priority first; equal priorities share the CPU round robin."
    ]
   ],
   "qa": [
    [
     "Describe how the process takes place in CPU scheduling decisions.",
     "The CPU scheduler picks a process from the ready queue whenever a process (1) switches from running to waiting, (2) switches from running to ready, (3) switches from waiting to ready, or (4) terminates. In cases 1 and 4 there is no choice: a new process must be selected. In cases 2 and 3 there is a choice. Scheduling only in 1 and 4 is non-preemptive; otherwise it is preemptive. The dispatcher then switches context, switches to user mode and jumps to the right location."
    ],
    [
     "Differentiate between preemptive and non-preemptive scheduling.",
     "Non-preemptive: once a process gets the CPU it keeps it until it terminates or switches to waiting (decisions only in cases 1 and 4), as in FCFS and non-preemptive SJF or priority. Preemptive: the CPU can be taken from a running process when it moves to ready or another process becomes ready (cases 2 and 3 too), as in RR, SRTF and preemptive priority. Preemption gives better response but can cause race conditions on shared data. Most modern OSs (Windows, macOS, Linux, UNIX) are preemptive."
    ],
    [
     "Discuss the scheduling criteria.",
     "CPU utilization: keep the CPU busy (maximize). Throughput: processes completed per time unit (maximize). Turnaround time: time to execute a process, from submission to completion (minimize). Waiting time: time spent in the ready queue (minimize). Response time: time from request to first response (minimize)."
    ],
    [
     "Which scheduling algorithms could result in starvation, and what is the solution?",
     "Priority scheduling (and SJF/SRTF, which is priority by burst length) can starve low-priority or long processes, which may never execute. The solution is aging: as time passes, increase the priority of waiting processes. FCFS and RR cannot starve a process."
    ],
    [
     "Why is RR's time quantum important?",
     "If q is very large, RR degenerates into FCFS. If q is too small, the CPU spends most of its time context switching (overhead). q should be large compared with the context-switch time; typically q is 10–100 ms while a switch is under 10 µs."
    ],
    [
     "Consider the following processes, with the length of the CPU-burst time (Process / Burst Time / Priority): P1 10/3, P2 3/1, P3 2/2, P4 1/4. The processes arrive in the order P1, P2, P3, P4, all at time 0. (a) Draw the Gantt charts illustrating the execution of these processes using FCFS, SJF, RR (quantum = 1), and priority (a smaller priority number is the higher priority) scheduling. (b) Calculate the waiting time for each process and the average waiting time for each of the scheduling algorithms in part a. (c) Which of the schedules is the minimal average waiting time?",
     "(a, b) <b>FCFS</b>: P1 0–10 | P2 10–13 | P3 13–15 | P4 15–16 → WT P1 0, P2 10, P3 13, P4 15 → average 38/4 = 9.5. <b>SJF</b>: P4 0–1 | P3 1–3 | P2 3–6 | P1 6–16 → WT P1 6, P2 3, P3 1, P4 0 → average 10/4 = 2.5. <b>RR (q = 1)</b>: P1 0–1 | P2 1–2 | P3 2–3 | P4 3–4 | P1 4–5 | P2 5–6 | P3 6–7 | P1 7–8 | P2 8–9 | P1 9–16 → WT P1 6, P2 6, P3 5, P4 3 → average 20/4 = 5. <b>Priority</b>: P2 0–3 | P3 3–5 | P1 5–15 | P4 15–16 → WT P1 5, P2 0, P3 3, P4 15 → average 23/4 = 5.75. (c) <b>SJF</b> gives the minimal average waiting time (2.5)."
    ]
   ],
   "quiz": [
    {
     "q": "Which of the following scheduling algorithms gives minimum average waiting time?",
     "o": [
      [
       "FCFS",
       "FCFS is not optimal: a long process at the front makes short ones wait (convoy effect). The lecture's example gives 17 with FCFS versus 3 in a better order."
      ],
      [
       "SJF",
       "Correct. SJF is optimal for average waiting time."
      ],
      [
       "Round-robin",
       "RR gives better response but usually higher waiting/turnaround than SJF."
      ],
      [
       "Priority",
       "Only optimal if priority equals burst length (i.e. it becomes SJF)."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "A solution to the problem of indefinite blockage of low-priority processes is ________.",
     "o": [
      [
       "Starvation",
       "Starvation is the problem itself: low-priority processes may never execute. The question asks for the solution, which is aging."
      ],
      [
       "Ready queue",
       "The ready queue is where processes wait for the CPU. It is part of scheduling, not a fix for low-priority processes being blocked forever."
      ],
      [
       "Wait queue",
       "A wait queue holds processes waiting for an event or I/O. It does nothing to raise the priority of starving processes."
      ],
      [
       "Aging",
       "Correct. Gradually increase the priority of waiting processes."
      ]
     ],
     "a": 3,
     "src": "Exam 2026"
    },
    {
     "q": "True or False: \"Busy waiting is good as it never allows the CPU to be idle.\"",
     "o": [
      [
       "True",
       "Busy waiting keeps the CPU busy doing nothing useful."
      ],
      [
       "False",
       "Correct. A busy-wait loop wastes CPU cycles that another process could use. The I/O lecture says it is reasonable only if the device is fast and inefficient otherwise."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "Processes P1 = 24, P2 = 3, P3 = 3 arrive at time 0 in that order. The average waiting time with FCFS is:",
     "o": [
      [
       "3",
       "3 is the FCFS average when the order is P2, P3, P1: (6 + 0 + 3)/3 = 3. Here P1 arrives first, so the short jobs wait behind it."
      ],
      [
       "17",
       "Correct. Gantt: P1 0–24, P2 24–27, P3 27–30. WT = 0 + 24 + 27 = 51, and 51/3 = 17 (Topic 3, FCFS)."
      ],
      [
       "5.67",
       "5.67 is the Round Robin result with q = 4 for these processes (WT 6 + 4 + 7 = 17, 17/3). FCFS gives 17."
      ],
      [
       "27",
       "27 is only P3's waiting time. The average must include P1 (0) and P2 (24): (0 + 24 + 27)/3 = 17."
      ]
     ],
     "a": 1
    },
    {
     "q": "For the same processes (24, 3, 3) with RR, q = 4, the average waiting time is:",
     "o": [
      [
       "5.67",
       "Correct. WT = 6 + 4 + 7 = 17, and 17/3 = 5.67."
      ],
      [
       "17",
       "17 is the FCFS average for this order. RR with q = 4 lets P2 and P3 run early, cutting the average to 5.67."
      ],
      [
       "4",
       "4 is only P2's waiting time (it starts at 4). The average is (6 + 4 + 7)/3 = 5.67."
      ],
      [
       "7",
       "7 is only P3's waiting time (it starts at 7). The average is (6 + 4 + 7)/3 = 5.67."
      ]
     ],
     "a": 0
    },
    {
     "q": "SRTF example: P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) as (arrival, burst). Average waiting time?",
     "o": [
      [
       "7.75",
       "That is non-preemptive SJF with these arrivals."
      ],
      [
       "6.5",
       "Correct. WT = 9 + 0 + 15 + 2 = 26, and 26/4 = 6.5."
      ],
      [
       "8.75",
       "8.75 is FCFS: P1 0–8, P2 8–12, P3 12–21, P4 21–26, WT 0 + 7 + 10 + 18 = 35, 35/4 = 8.75. SRTF gives 6.5."
      ],
      [
       "5",
       "No correct schedule gives 5. SRTF on the slide is P1 0–1, P2 1–5, P4 5–10, P1 10–17, P3 17–26, WT 9 + 0 + 15 + 2 = 26, 26/4 = 6.5."
      ]
     ],
     "a": 1
    },
    {
     "q": "In SRTF, at time 1 when P2 (burst 4) arrives while P1 has 7 units left:",
     "o": [
      [
       "P1 continues because it started first",
       "Keeping P1 because it started first is non-preemptive behaviour. SRTF is preemptive: a shorter new arrival takes the CPU."
      ],
      [
       "P2 preempts P1 because 4 &lt; 7",
       "Correct. SRTF is preemptive SJF: when a process arrives with a burst (4) shorter than the running process's remaining time (7), it preempts it. On the slide, P2 runs from 1 to 5 (Topic 3, SRTF)."
      ],
      [
       "Both run in parallel",
       "The example has a single CPU, so only one process runs at a time; the scheduler must choose, and SRTF picks the shorter remaining time."
      ],
      [
       "P2 waits until P1's quantum expires",
       "SRTF has no time quantum; quanta belong to Round Robin. SRTF reschedules whenever a new process arrives."
      ]
     ],
     "a": 1
    },
    {
     "q": "Under non-preemptive scheduling, scheduling takes place only when a process:",
     "o": [
      [
       "Switches from running to ready, or from waiting to ready",
       "Running → ready and waiting → ready are cases 2 and 3, where there is a choice; scheduling there makes the scheme preemptive."
      ],
      [
       "Switches from running to waiting, or terminates",
       "Correct. The lecture says that when scheduling happens only in case 1 (running → waiting) and case 4 (terminates), the scheme is nonpreemptive: a process keeps the CPU until it releases it (Topic 3)."
      ],
      [
       "Is created",
       "Process creation is not one of the four cases. A new process enters the ready queue; a non-preemptive scheduler won't take the CPU from the running one for it."
      ],
      [
       "Receives a timer interrupt",
       "A timer interrupt moves a process from running to ready (case 2), which is preemptive. Non-preemptive scheduling does not use it."
      ]
     ],
     "a": 1
    },
    {
     "q": "If the RR time quantum is made very large, RR behaves like:",
     "o": [
      [
       "SJF",
       "RR with a large quantum does not sort by burst length. SJF would pick the shortest job first, but RR keeps arrival order."
      ],
      [
       "FCFS",
       "Correct. Each process finishes its burst within one quantum, in arrival order."
      ],
      [
       "Priority",
       "RR ignores priorities. With a huge quantum it simply runs processes to completion in arrival order, which is FCFS."
      ],
      [
       "SRTF",
       "SRTF preempts for shorter remaining time. A very large quantum means no preemption at all, so RR becomes FCFS (\"q large → FIFO\")."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is NOT one of the dispatcher's functions?",
     "o": [
      [
       "Switching context",
       "Switching context is the first item in the lecture's list of what the dispatcher does, so it is not the answer."
      ],
      [
       "Switching to user mode",
       "Switching to user mode is the second dispatcher function in the lecture, done before the selected process runs."
      ],
      [
       "Jumping to the proper location in the user program",
       "Jumping to the proper location in the user program to restart it is the third dispatcher function listed in the lecture."
      ],
      [
       "Selecting which process runs next",
       "Correct choice. Selecting is done by the CPU scheduler; the dispatcher only gives it the CPU."
      ]
     ],
     "a": 3
    },
    {
     "q": "Priority example: P1 10/3, P2 1/1, P3 2/4, P4 1/5, P5 5/2 (burst/priority, all at 0). The average waiting time is:",
     "o": [
      [
       "8.2",
       "Correct. Order P2, P5, P1, P3, P4 gives WT 6 + 0 + 16 + 18 + 1 = 41, and 41/5 = 8.2."
      ],
      [
       "9.6",
       "9.6 is FCFS in order P1–P5: WT 0 + 10 + 11 + 13 + 14 = 48, 48/5 = 9.6. Priority runs P2 first and gives 8.2."
      ],
      [
       "3.2",
       "3.2 is SJF by burst (P2, P4, P3, P5, P1): WT 0 + 1 + 2 + 4 + 9 = 16, 16/5 = 3.2. Priority ignores burst length."
      ],
      [
       "5.4",
       "5.4 is Round Robin with q = 1: WT 9 + 1 + 5 + 3 + 9 = 27, 27/5 = 5.4. Priority scheduling gives 41/5 = 8.2."
      ]
     ],
     "a": 0
    },
    {
     "q": "Waiting time is defined as:",
     "o": [
      [
       "Time from submission to completion",
       "Time from submission to completion is turnaround time. Waiting time counts only the time spent in the ready queue."
      ],
      [
       "Time spent waiting in the ready queue",
       "Correct. The lecture defines waiting time as the amount of time a process has been waiting in the ready queue; it should be minimized (Topic 3, Scheduling Criteria)."
      ],
      [
       "Time until the first response is produced",
       "Time from submitting a request until the first response is produced is response time, a separate criterion."
      ],
      [
       "Time spent doing I/O",
       "Time doing I/O is spent in the waiting state, not the ready queue. Waiting time counts only time ready but not running."
      ]
     ],
     "a": 1
    }
   ]
  },
  {
   "n": 4,
   "title": "Memory Management: Internal Memory",
   "notes": [
    {
     "h": "Background, base and limit registers",
     "pts": [
      "A program must be brought (from disk) into memory and placed within a process to be run.",
      "<b>Main memory and registers</b> are the only storage the CPU can access directly.",
      "The memory unit only sees a <b>stream of addresses + read requests</b>, or <b>address + data and write requests</b>.",
      "Register access takes one CPU clock (or less); main memory can take many cycles.",
      "The <b>cache</b> sits between main memory and the CPU registers.",
      "<b>Protection of memory</b> is required to ensure correct operation.",
      "A pair of <b>base and limit registers</b> define the logical address space of a process.",
      "The CPU must check every memory access generated in user mode to be sure it is <b>between base and limit</b> for that user.",
      "Figure (slide 3): the memory column has the <b>operating system</b> from 0 to 256000, a process to 300040, a process to 420940, a process to 880000, and free memory to 1024000. For the middle process, <b>base = 300040</b> and <b>limit = 120900</b>, so the next process starts at 300040 + 120900 = 420940 and the last legal address is <b>420939</b>.",
      "Figure (slide 4, hardware address protection): the CPU's <b>address</b> is compared first with <b>base</b> (≥), then with <b>base + limit</b> (&lt;). \"Yes\" on both goes on to memory; \"no\" on either is a <b>trap to the operating system monitor: addressing error</b>.",
      "So an access is legal only if <b>base ≤ address &lt; base + limit</b>; here 300040 ≤ address &lt; 420940."
     ],
     "fig": [
      "os-base-map",
      "os-base-limit"
     ],
     "figAt": {
      "os-base-map": 8,
      "os-base-limit": 10
     },
     "figH": {
      "os-base-map": "Slide 3: memory with base and limit",
      "os-base-limit": "Slide 4: hardware address protection, checking every address"
     }
    },
    {
     "h": "Address binding; logical vs physical addresses; MMU",
     "pts": [
      "Programs on disk, ready to be brought into memory to execute, form an <b>input queue</b>.",
      "Without support, a program must be loaded into address 0000.",
      "It is inconvenient to have the first user process's physical address always at 0000.",
      "How can it not be? Compiled code addresses <b>bind</b> to <b>relocatable addresses</b>, i.e. \"14 bytes from beginning of this module\".",
      "Addresses are represented in different ways at different stages of a program's life. Source code addresses are usually <b>symbolic</b> (variables).",
      "The <b>linker or loader</b> binds relocatable addresses to <b>absolute addresses</b>, i.e. 74014.",
      "Each binding maps one address space to another.",
      "Address binding of instructions and data to memory addresses can happen at <b>three different stages</b>.",
      "<b>Compile time</b>: if the memory location is known a priori, <b>absolute code</b> can be generated; you must <b>recompile</b> the code if the starting location changes.",
      "<b>Load time</b>: must generate <b>relocatable code</b> if the memory location is not known at compile time.",
      "<b>Execution time</b>: binding is delayed until run time if the process can be moved during its execution from one memory segment to another.",
      "Execution-time binding needs <b>hardware support</b> for address maps (e.g. base and limit registers).",
      "Figure (slide 7, multistep processing of a user program): source program → compiler or assembler → object module → linkage editor (+ other object modules) → load module → loader (+ system library) → in-memory binary memory image (+ dynamically loaded system library, through <b>dynamic linking</b>).",
      "The brackets on slide 7: the compiler or assembler is <b>compile time</b>; from the linkage editor to the loader is <b>load time</b>; the in-memory image is <b>execution time (run time)</b>.",
      "The concept of a <b>logical address space</b> that is bound to a separate <b>physical address space</b> is central to proper memory management.",
      "<b>Logical address</b>: generated by the CPU; also referred to as <b>virtual address</b>.",
      "<b>Physical address</b>: the address seen by the memory unit.",
      "Logical and physical addresses are the <b>same</b> in compile-time and load-time address-binding schemes; they <b>differ in the execution-time</b> address-binding scheme.",
      "<b>Logical address space</b>: the set of all <b>virtual</b> addresses generated by the CPU during program execution.",
      "<b>Physical address space</b>: the set of all <b>actual</b> addresses, each one a specific data element in memory (the slide shows \"generated by a program\"; the program generates logical addresses and never sees the physical ones, slides 8 and 9).",
      "In other words, the physical addresses corresponding to those logical addresses. ‡",
      "<b>MMU (Memory-Management Unit)</b>: a hardware device that at run time maps virtual to physical addresses.",
      "Simple scheme: the value in the <b>relocation register</b> is added to every address generated by a user process at the time it is sent to memory.",
      "The <b>base register</b> is now called the <b>relocation register</b>.",
      "The user program deals with <b>logical</b> addresses; it <b>never sees</b> the real physical addresses.",
      "Execution-time binding occurs when a reference is made to a location in memory: the logical address is bound to the physical address.",
      "Figure (slide 10, dynamic relocation using a relocation register): CPU → logical address 346 → MMU (relocation register 14000, +) → physical address <b>14346</b> → memory, because 14000 + 346 = 14346.",
      "Slide 10's bullets are about <b>dynamic loading</b> (its title says \"Dynamic relocation\", but its last bullet names dynamic loading): a routine is not loaded until it is called.",
      "Better memory-space utilization: an unused routine is never loaded.",
      "All routines are kept on disk in relocatable load format.",
      "Useful when large amounts of code are needed to handle <b>infrequently occurring cases</b>.",
      "A typical example is error-handling code. ‡",
      "No special support from the operating system is required: it is implemented through program design, and the OS can help by providing libraries to implement dynamic loading."
     ],
     "fig": [
      "os-binding-steps",
      "os-mmu-reloc"
     ],
     "figAt": {
      "os-binding-steps": 13,
      "os-mmu-reloc": 26
     },
     "figH": {
      "os-binding-steps": "Slide 7: from source program to memory image",
      "os-mmu-reloc": "Slide 10: the MMU adds the relocation register to every logical address"
     }
    },
    {
     "h": "Swapping",
     "pts": [
      "A process can be <b>swapped</b> temporarily out of memory to a <b>backing store</b>, and then brought back into memory for continued execution.",
      "So the total physical memory space of processes can exceed physical memory.",
      "<b>Backing store</b>: a fast disk large enough to accommodate copies of all memory images for all users; it must provide direct access to these memory images.",
      "<b>Roll out, roll in</b>: a swapping variant used for priority-based scheduling algorithms; a lower-priority process is swapped out so a higher-priority process can be loaded and executed.",
      "The major part of swap time is <b>transfer time</b>; total transfer time is directly proportional to the amount of memory swapped.",
      "The system maintains a <b>ready queue</b> of ready-to-run processes which have memory images on disk.",
      "Figure (slide 12, schematic view of swapping): main memory holds the operating system and the user space; the backing store holds process P1 and process P2. Step <b>1 swap out</b> moves P1 from the user space to the backing store; step <b>2 swap in</b> moves P2 from the backing store into the user space.",
      "If the next process to be put on the CPU is not in memory, we need to swap out a process and swap in the target process, so the context switch time can then be very high.",
      "Slide 13 example: a 100 MB process swapping to a hard disk with a transfer rate of 50 MB/sec: swap out time = 100 ÷ 50 = 2 s = <b>2000 ms</b>.",
      "Plus swap in of a same-sized process (another 2000 ms), so the total context-switch swapping component is <b>4000 ms (4 seconds)</b>."
     ],
     "fig": [
      "os-swapping"
     ],
     "figAt": {
      "os-swapping": 9
     },
     "figH": {
      "os-swapping": "Slides 12-13: swap out, swap in, and the swap time"
     }
    },
    {
     "h": "Contiguous allocation and the dynamic storage-allocation problem",
     "pts": [
      "Main memory must support both the OS and user processes.",
      "It is a limited resource, so it must be allocated efficiently; <b>contiguous allocation</b> is one early method.",
      "Main memory is usually divided into <b>two partitions</b>. The <b>resident operating system</b> is usually held in <b>low memory</b> with the interrupt vector.",
      "<b>User processes</b> are then held in <b>high memory</b>.",
      "Each process is contained in a <b>single contiguous section</b> of memory.",
      "<b>Relocation registers</b> are used to protect user processes from each other, and from changing operating-system code and data.",
      "The <b>base register</b> contains the value of the smallest physical address.",
      "The <b>limit register</b> contains the range of logical addresses: each logical address must be <b>less than the limit register</b>.",
      "The <b>MMU</b> maps the logical address <i>dynamically</i>.",
      "Figure (slide 15, hardware support for relocation and limit registers): CPU → logical address → compare <b>&lt; limit register</b>; yes → <b>+ relocation register</b> → physical address → memory; no → <b>trap: addressing error</b>.",
      "<b>Multiple-partition allocation</b>: the degree of multiprogramming is limited by the number of partitions.",
      "<b>Variable-partition</b> sizes are used for efficiency (sized to a given process's needs).",
      "<b>Hole</b>: a block of available memory; holes of various sizes are scattered throughout memory.",
      "When a process arrives, it is allocated memory from a hole large enough to fit it.",
      "A process exiting frees its partition, and <b>adjacent free partitions are combined</b>.",
      "The operating system maintains information about: a) allocated partitions, b) free partitions (holes).",
      "Figure (slide 16): four memory columns. OS, process 5, process 8, process 2 → process 8 exits and leaves a <b>hole</b> → process 9 takes part of the hole and a smaller hole remains → process 10 takes part of what is left, and a smaller hole remains under it.",
      "<b>Dynamic storage-allocation problem</b>: how to satisfy a request of size <i>n</i> from a list of free holes?",
      "<b>First-fit</b>: allocate the <b>first</b> hole that is big enough.",
      "<b>Best-fit</b>: allocate the <b>smallest</b> hole that is big enough; must search the entire list, unless it is ordered by size. It produces the smallest leftover hole.",
      "<b>Worst-fit</b>: allocate the <b>largest</b> hole; must also search the entire list. It produces the largest leftover hole.",
      "First-fit and best-fit are better than worst-fit in terms of speed and storage utilization.",
      "Slide 18 example: five memory partitions of 100, 500, 200, 300 and 600 KB (in order); processes of 212, 417, 112 and 426 KB (in order). Which algorithm makes the most efficient use of memory?",
      "Method: go through the processes <b>in order</b>. After each placement the hole shrinks, and its leftover can take later processes.",
      "<b>First-fit</b> (slide 19): 212K → 500K; 417K → 600K; 112K → 288K (new partition 288K = 500K − 212K); 426K <b>must wait</b>.",
      "<b>Best-fit</b>: 212K → 300K; 417K → 500K; 112K → 200K; 426K → 600K.",
      "<b>Worst-fit</b>: 212K → 600K; 417K → 500K; 112K → 388K (new partition 388K = 600K − 212K); 426K <b>must wait</b>.",
      "In this example, <b>best-fit turns out to be the best</b>: it is the only one that places all four processes.",
      "Slide 20 shows the same answer as a table with a √ under the partition each process goes to. The yellow cells (500 KB under first-fit, 600 KB under worst-fit) are the partitions used twice."
     ],
     "table": [
      [
       "Partitions 100, 500, 200, 300, 600 KB",
       "First-fit",
       "Best-fit",
       "Worst-fit"
      ],
      [
       "212 KB",
       "500 (→ 288 left)",
       "300 (→ 88)",
       "600 (→ 388)"
      ],
      [
       "417 KB",
       "600 (→ 183)",
       "500 (→ 83)",
       "500 (→ 83)"
      ],
      [
       "112 KB",
       "288 (the rest of the 500)",
       "200 (→ 88)",
       "388 (the rest of the 600)"
      ],
      [
       "426 KB",
       "<b>must wait</b>",
       "600 (→ 174)",
       "<b>must wait</b>"
      ],
      [
       "Result",
       "3 of 4 placed",
       "<b>All placed: best-fit is the most efficient here</b>",
       "3 of 4 placed"
      ]
     ],
     "fig": [
      "os-reloc-limit",
      "os-holes",
      "os-fit-sim",
      "os-fit-grid"
     ],
     "figAt": {
      "os-reloc-limit": 9,
      "os-holes": 16,
      "os-fit-sim": 27,
      "os-fit-grid": 28
     },
     "figH": {
      "os-reloc-limit": "Slide 15: hardware support for relocation and limit registers",
      "os-holes": "Slide 16: holes appear and get filled",
      "os-fit-sim": "Slides 18-19: first-fit, best-fit and worst-fit on the example partitions",
      "os-fit-grid": "Slide 20: the same example as a table"
     }
    },
    {
     "h": "Fragmentation",
     "pts": [
      "<b>External fragmentation</b>: total memory space exists to satisfy a request, but it is <b>not contiguous</b>.",
      "It occurs with variable partitions and segmentation. ‡",
      "<b>Internal fragmentation</b>: allocated memory may be <b>slightly larger than requested</b> memory; this size difference is memory internal to a partition, but <b>not being used</b>.",
      "Paging still has internal fragmentation (slide 29).",
      "In general it occurs with fixed-size blocks. ‡",
      "Reduce external fragmentation by <b>compaction</b>: <b>defragment</b> memory contents to place all free memory together in one large block.",
      "Compaction is possible <b>only if relocation is dynamic</b>, and is done at execution time.",
      "I/O problem during compaction: <b>latch the job in memory</b> while it is involved in I/O, or do I/O only into <b>OS buffers</b>.",
      "The backing store has the same fragmentation problems."
     ],
     "fig": [
      "os-ext-frag"
     ],
     "figAt": {
      "os-ext-frag": 7
     },
     "figH": {
      "os-ext-frag": "External fragmentation and compaction"
     }
    },
    {
     "h": "Segmentation",
     "pts": [
      "<b>Segmentation</b> is a memory-management scheme that supports the <b>user view of memory</b>.",
      "A program is a collection of <b>segments</b>.",
      "A segment is a logical unit such as: main program, procedure, function, method, object, local variables, global variables, common block, stack, symbol table, arrays.",
      "Figure (slide 23, user's view of a program): the logical address space holds separate blocks: <b>subroutine, stack, symbol table, Sqrt, main program</b>.",
      "Figure (slide 24, logical view of segmentation): segments 1, 2, 3, 4 in the user space map to separate places in physical memory, in the order 1, 4, 2, 3 from the top, with free space between 4 and 2 and below 3.",
      "A logical address consists of a two tuple: <b>&lt;segment-number, offset&gt;</b>.",
      "<b>Segment table</b>: maps two-dimensional logical addresses to physical addresses (the slide shows \"maps two-dimensional physical addresses\"; the two-dimensional address is the logical &lt;segment-number, offset&gt;).",
      "Each table entry has a <b>base</b>: the starting physical address where the segment resides in memory.",
      "And a <b>limit</b>: the length of the segment.",
      "<b>Segment-table base register (STBR)</b> points to the segment table's location in memory.",
      "<b>Segment-table length register (STLR)</b> indicates the number of segments used by a program; segment number s is legal if <b>s &lt; STLR</b>.",
      "<b>Protection</b>: with each entry in the segment table associate a <b>validation bit</b> (validation bit = 0 ⇒ illegal segment).",
      "Each entry also has <b>read/write/execute privileges</b>.",
      "Protection bits are associated with segments; <b>code sharing occurs at segment level</b>.",
      "Since segments vary in length, memory allocation is a <b>dynamic storage-allocation problem</b>.",
      "So segmentation has external fragmentation. ‡",
      "Figure (slide 27, segmentation hardware): the CPU produces (s, d). <b>s</b> indexes the segment table to get limit and base. Then <b>d &lt; limit</b>? Yes → <b>base + d</b> → physical memory; no → <b>trap: addressing error</b>.",
      "Slide 28 example, the segment table as (limit, base): seg 0 subroutine (1000, 1400); seg 1 Sqrt (400, 6300); seg 2 main program (400, 4300); seg 3 stack (1100, 3200); seg 4 symbol table (1000, 4700).",
      "Physical memory order on the slide: segment 0 at 1400–2400, segment 3 at 3200–4300, segment 2 at 4300–4700, segment 4 at 4700–5700, segment 1 at 6300–6700.",
      "Byte 53 of segment 2 → 4300 + 53 = <b>4353</b>.",
      "Byte 852 of segment 3 → 3200 + 852 = <b>4052</b>.",
      "Byte 1222 of segment 0 → 1222 ≥ 1000 → <b>trap to the OS</b>, as this segment is only 1,000 bytes long."
     ],
     "table": [
      [
       "Review Q6 logical address",
       "Segment (base, length)",
       "Check",
       "Physical address"
      ],
      [
       "(0, 430)",
       "219, 600",
       "430 &lt; 600 ✓",
       "219 + 430 = <b>649</b>"
      ],
      [
       "(1, 10)",
       "2300, 14",
       "10 &lt; 14 ✓",
       "2300 + 10 = <b>2310</b>"
      ],
      [
       "(2, 500)",
       "90, 100",
       "500 ≥ 100 ✗",
       "<b>Illegal: trap (addressing error)</b>"
      ],
      [
       "(3, 400)",
       "1327, 580",
       "400 &lt; 580 ✓",
       "1327 + 400 = <b>1727</b>"
      ],
      [
       "(4, 112)",
       "1952, 96",
       "112 ≥ 96 ✗",
       "<b>Illegal: trap (addressing error)</b>"
      ]
     ],
     "fig": [
      "os-seg-view",
      "os-seg-hw",
      "os-segment-xlate"
     ],
     "figAt": {
      "os-seg-view": 4,
      "os-seg-hw": 16,
      "os-segment-xlate": 21
     },
     "figH": {
      "os-seg-view": "Slides 23-24: the user's view and the logical view of segmentation",
      "os-seg-hw": "Slide 27: segmentation hardware, step by step",
      "os-segment-xlate": "Slide 28 and review Q6: from (segment, offset) to a physical address"
     }
    },
    {
     "h": "Paging and address translation",
     "pts": [
      "The physical address space of a process can be <b>noncontiguous</b>; the process is allocated physical memory whenever the latter is available.",
      "Paging <b>avoids external fragmentation</b>.",
      "And avoids the problem of varying-sized memory chunks.",
      "Divide physical memory into fixed-sized blocks called <b>frames</b>.",
      "Frame size is a power of 2, between 512 bytes and 16 Mbytes.",
      "Divide logical memory into blocks of the same size called <b>pages</b>.",
      "Keep track of all free frames.",
      "To run a program of size <b>N</b> pages, find <b>N</b> free frames and load the program.",
      "Set up a <b>page table</b> to translate logical to physical addresses.",
      "The backing store is likewise split into pages.",
      "Paging <b>still has internal fragmentation</b>.",
      "The address generated by the CPU is divided into: <b>page number p</b>, used as an index into a page table which contains the base address of each page in physical memory.",
      "And <b>page offset d</b>, combined with the base address to define the physical memory address that is sent to the memory unit.",
      "Figure (slide 30): for a logical address space of 2<sup>m</sup> and page size 2<sup>n</sup>, <b>p takes the high m − n bits and d the low n bits</b>.",
      "Figure (slide 31, paging hardware): the CPU produces (p, d). <b>p</b> indexes the page table, whose entry gives frame <b>f</b>. The physical address is (f, d), and d is unchanged. Frame f covers physical addresses f0000…0000 to f1111…1111.",
      "Figure (slide 32, paging model): the page table maps page 0 → frame 1, 1 → 4, 2 → 3, 3 → 7; frames 0, 2, 5 and 6 are free.",
      "<b>Calculating internal fragmentation</b> (slide 33): page size = 2,048 bytes and process size = 72,766 bytes, so the process is 35 pages + 1,086 bytes (35 × 2,048 = 71,680; 72,766 − 71,680 = 1,086), which needs 36 frames.",
      "Internal fragmentation = 2,048 − 1,086 = <b>962 bytes</b>.",
      "Worst case fragmentation = 1 frame − 1 byte.",
      "On average, fragmentation = ½ frame size.",
      "So small frame sizes are desirable? But each page table entry takes memory to track.",
      "Small pages mean less fragmentation but more page-table entries. ‡",
      "Page sizes are growing over time.",
      "Solaris supports two page sizes: 8 KB and 4 MB.",
      "The process view and physical memory are now very different.",
      "By implementation, a process can only access its own memory."
     ],
     "formula": [
      "page number p = logical address DIV page size ‡",
      "offset      d = logical address MOD page size ‡",
      "physical      = frame(p) × page size + d ‡",
      "",
      "Worked example (page size 1 KB = 1024 B, page table 0→1, 1→4, 2→3, 3→7): ‡",
      "logical 2500 → p = 2500 DIV 1024 = 2, d = 2500 − 2048 = 452 ‡",
      "frame(2) = 3  → physical = 3 × 1024 + 452 = 3524 ‡",
      "",
      "Bits: m = 16-bit logical address, page 4 KB (n = 12) → p = 4 bits (16 pages), d = 12 bits ‡"
     ],
     "fig": [
      "os-paging-hw",
      "os-paging-model",
      "os-page-frag"
     ],
     "figAt": {
      "os-paging-hw": 14,
      "os-paging-model": 15,
      "os-page-frag": 21
     },
     "figH": {
      "os-paging-hw": "Slides 30-31: paging hardware, step by step",
      "os-paging-model": "Slide 32: pages, the page table and frames",
      "os-page-frag": "Slide 33: internal fragmentation in the last frame"
     }
    },
    {
     "h": "Paging vs segmentation",
     "table": [
      [
       "",
       "Paging",
       "Segmentation"
      ],
      [
       "Division",
       "Fixed-size pages / frames",
       "Variable-size logical segments"
      ],
      [
       "View",
       "Invisible to the user (system view) ‡",
       "Supports the user's view (main, stack, functions…)"
      ],
      [
       "Address",
       "(page number, offset)",
       "(segment number, offset)"
      ],
      [
       "Table",
       "Page table: frame number per page",
       "Segment table: base + limit per segment"
      ],
      [
       "Fragmentation",
       "No external; has internal (last page)",
       "No internal; has external ‡"
      ],
      [
       "Allocation",
       "Any free frame",
       "Dynamic storage-allocation problem (first/best/worst fit)"
      ],
      [
       "Sharing / protection",
       "Per page ‡",
       "Natural at segment level (r/w/x bits, code sharing)"
      ]
     ]
    }
   ],
   "cards": [
    [
     "Only storage the CPU can access directly",
     "Main memory and registers."
    ],
    [
     "Base and limit registers",
     "Define a process's logical address space; each access must satisfy base ≤ address < base + limit."
    ],
    [
     "3 address-binding times",
     "Compile time, load time, execution time."
    ],
    [
     "Logical vs physical address",
     "Logical: generated by the CPU (virtual). Physical: seen by the memory unit."
    ],
    [
     "When do logical and physical addresses differ?",
     "In execution-time binding."
    ],
    [
     "MMU",
     "Hardware that maps virtual to physical addresses at run time (e.g. adds the relocation register)."
    ],
    [
     "Dynamic loading",
     "A routine is not loaded until it is called; no special OS support needed."
    ],
    [
     "Swapping",
     "Temporarily moving a process to the backing store and back to continue execution."
    ],
    [
     "Roll out, roll in",
     "Swap out a lower-priority process to run a higher-priority one."
    ],
    [
     "First / best / worst fit",
     "First hole big enough / smallest hole big enough / largest hole."
    ],
    [
     "External fragmentation",
     "Enough total free memory, but not contiguous."
    ],
    [
     "Internal fragmentation",
     "Allocated block slightly larger than needed; the unused part is inside the partition."
    ],
    [
     "Compaction",
     "Moves memory contents so free memory forms one large block; needs dynamic relocation."
    ],
    [
     "Segment table entry",
     "Base (start address) and limit (length)."
    ],
    [
     "STBR / STLR",
     "Segment-table base register (table location) / length register (number of segments; s < STLR)."
    ],
    [
     "Frame vs page",
     "Frame: fixed block of physical memory. Page: same-size block of logical memory."
    ],
    [
     "Paging fragmentation",
     "No external fragmentation, but internal fragmentation in the last page."
    ],
    [
     "Logical address in paging",
     "Page number p (high m − n bits) + offset d (low n bits)."
    ],
    [
     "Input queue",
     "Programs on disk, ready to be brought into memory to execute."
    ],
    [
     "Logical address space vs physical address space",
     "Logical: the set of all virtual addresses generated by the CPU during program execution. Physical: the set of all actual addresses, each a specific data element in memory."
    ],
    [
     "Backing store",
     "A fast disk large enough for copies of all memory images for all users, with direct access to them."
    ],
    [
     "Hole",
     "A block of available memory; holes of various sizes are scattered throughout memory."
    ],
    [
     "Multiple-partition allocation: what the OS tracks",
     "a) allocated partitions; b) free partitions (holes)."
    ],
    [
     "Validation bit in a segment table entry",
     "Validation bit = 0 means an illegal segment."
    ],
    [
     "Where does code sharing occur in segmentation?",
     "At the segment level (protection bits are associated with segments)."
    ],
    [
     "Page table",
     "Translates logical to physical addresses; indexed by the page number p, it holds the base address (frame) of each page."
    ],
    [
     "Frame size",
     "A power of 2, between 512 bytes and 16 Mbytes."
    ],
    [
     "Internal fragmentation in paging: worst case and average",
     "Worst case = 1 frame − 1 byte. On average = ½ frame size."
    ],
    [
     "Solaris page sizes",
     "Two page sizes: 8 KB and 4 MB."
    ]
   ],
   "qa": [
    [
     "Explain the base and limit registers.",
     "A pair of registers that defines the logical address space of a process. Base holds the smallest legal physical address, and limit holds the size of the range. The CPU hardware checks every user-mode memory access: if base ≤ address < base + limit it proceeds; otherwise it traps to the OS with an addressing error. Only the OS can load them, using privileged instructions. ‡"
    ],
    [
     "Explain the difference between a logical address and a physical address.",
     "A logical (virtual) address is generated by the CPU during program execution. A physical address is the one actually seen by the memory unit. They are the same with compile-time and load-time binding but differ with execution-time binding, where the MMU maps logical to physical at run time (e.g. by adding the relocation register). The program only ever sees logical addresses."
    ],
    [
     "Given partitions 100, 500, 200, 300, 600 KB (in order), place 212, 417, 112, 426 KB with first-, best- and worst-fit.",
     "First-fit: 212→500 (288 left), 417→600, 112→288, 426 must wait. Best-fit: 212→300, 417→500, 112→200, 426→600. Worst-fit: 212→600 (388 left), 417→500, 112→388, 426 must wait. Best-fit makes the most efficient use of memory here because it is the only one that places all four."
    ],
    [
     "Explain the difference between external and internal fragmentation.",
     "External: enough total free memory exists to satisfy a request, but it is not contiguous. Compaction reduces it. It happens with variable partitions and segmentation. ‡ Internal: a process is given a block slightly larger than it asked for, and the unused space inside the partition is wasted. It happens with fixed-size blocks such as paging, e.g. 962 bytes in the last 2 KB page."
    ],
    [
     "Describe the concept of paging.",
     "Physical memory is divided into fixed-size frames and logical memory into same-size pages. A process of N pages is loaded into any N free frames, which need not be contiguous. A page table maps each page number to its frame. The CPU address is split into page number p (the index into the page table) and offset d. Paging avoids external fragmentation but still has internal fragmentation. Physical = frame × page size + d. ‡"
    ],
    [
     "Differentiate between paging and segmentation.",
     "Paging uses fixed-size pages invisible to the user. Its address is (p, d) with a page table of frames, and it has internal fragmentation but no external. Segmentation uses variable-size logical segments matching the user's view (main, stack, functions…). Its address is (s, d) with a segment table of base and limit, and it has external fragmentation but no internal. Segments are allocated with first/best/worst fit, and protection and sharing are natural per segment. ‡"
    ],
    [
     "Describe the usage of the Memory-Management Unit (MMU).",
     "The MMU is a hardware device that at run time maps virtual (logical) addresses to physical addresses. In the simple scheme, the value in the relocation register (the base register's new name) is added to every address generated by a user process at the time it is sent to memory, e.g. relocation 14000 + logical 346 = physical 14346. The user program deals only with logical addresses and never sees the real physical addresses."
    ],
    [
     "Consider the segment table (segment: base, length): 0: 219, 600; 1: 2300, 14; 2: 90, 100; 3: 1327, 580; 4: 1952, 96. What are the physical addresses for the logical addresses a. 0,430 b. 1,10 c. 2,500 d. 3,400 e. 4,112?",
     "Check the offset against the length first, then add the base.<br>a. 430 &lt; 600, so 219 + 430 = <b>649</b>.<br>b. 10 &lt; 14, so 2300 + 10 = <b>2310</b>.<br>c. 500 ≥ 100: illegal, <b>trap (addressing error)</b>.<br>d. 400 &lt; 580, so 1327 + 400 = <b>1727</b>.<br>e. 112 ≥ 96: illegal, <b>trap (addressing error)</b>."
    ]
   ],
   "quiz": [
    {
     "q": "Partitions 100, 500, 200, 300, 600 KB (in order); processes 212, 417, 112, 426 KB. Under first-fit, where does the 112 KB process go?",
     "o": [
      [
       "The 100 KB partition",
       "The 100 KB partition is smaller than 112 KB, so first-fit skips it and takes the next hole that is big enough: the 288 KB left in the 500 KB partition (Topic 4)."
      ],
      [
       "The 288 KB hole left in the 500 KB partition",
       "Correct. After 212 goes into 500, the first hole ≥ 112 is the 288 K leftover."
      ],
      [
       "The 200 KB partition",
       "The 200 KB partition is best-fit's choice (the smallest hole ≥ 112 KB); first-fit stops earlier, at the 288 KB hole left in the 500 KB partition (Topic 4)."
      ],
      [
       "The 388 KB hole left in the 600 KB partition",
       "The 388 KB hole (600 − 212) is worst-fit's choice, since worst-fit put 212 KB into the 600 KB partition; first-fit put 212 into 500 and 417 into 600 (Topic 4)."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "For the same problem, which algorithm makes the most efficient use of memory?",
     "o": [
      [
       "First-fit",
       "First-fit places 212→500, 417→600, 112→288, and then no hole is ≥ 426 KB, so 426 KB must wait (Topic 4, Dynamic Storage-Allocation example)."
      ],
      [
       "Best-fit",
       "Correct. It is the only one that places all four processes."
      ],
      [
       "Worst-fit",
       "Worst-fit places 212→600, 417→500, 112→388, and then no hole is ≥ 426 KB, so 426 KB must wait (Topic 4)."
      ],
      [
       "All are equal",
       "They are not equal: first-fit and worst-fit both leave the 426 KB process waiting, while best-fit places all four, so the slide says best-fit is the best here (Topic 4)."
      ]
     ],
     "a": 1,
     "src": "Exam 2026"
    },
    {
     "q": "Total memory is enough for a request but it is not contiguous. This is:",
     "o": [
      [
       "Internal fragmentation",
       "Internal is wasted space inside an allocated block."
      ],
      [
       "External fragmentation",
       "Correct. The lecture defines external fragmentation as: total memory space exists to satisfy a request, but it is not contiguous. Compaction can reduce it (Topic 4, Fragmentation)."
      ],
      [
       "Thrashing",
       "Thrashing is a virtual-memory problem (a process busy swapping pages in and out, Topic 5), not free memory split into non-contiguous holes."
      ],
      [
       "Page fault",
       "A page fault is a reference to a page that is not in memory (Topic 5); it has nothing to do with free space being scattered in non-contiguous holes."
      ]
     ],
     "a": 1
    },
    {
     "q": "Page size 2,048 B, process size 72,766 B. Internal fragmentation =",
     "o": [
      [
       "1,086 B",
       "1,086 B is how much of the last page is actually used (72,766 − 35 × 2,048); the wasted part is 2,048 − 1,086 = 962 B (Topic 4)."
      ],
      [
       "962 B",
       "Correct. 72,766 = 35 × 2,048 + 1,086, so the last frame wastes 2,048 − 1,086 = 962 B."
      ],
      [
       "2,047 B",
       "2,047 B (1 frame − 1 byte) is the worst-case internal fragmentation, which happens only when the last page holds 1 byte; here it holds 1,086 B (Topic 4)."
      ],
      [
       "0 B",
       "0 B would need the process size to be an exact multiple of 2,048; 72,766 leaves a remainder of 1,086 B, so 962 B of the last frame is wasted (Topic 4)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Segment 2 has base 90 and length 100. The logical address (2, 500) maps to:",
     "o": [
      [
       "590",
       "590 = 90 + 500 adds the offset without checking the limit first; since 500 ≥ length 100, the hardware traps instead of producing an address (Topic 4, Segmentation)."
      ],
      [
       "500",
       "500 is just the offset itself, with no base added; anyway the offset 500 is beyond the segment length 100, so the access traps (Topic 4)."
      ],
      [
       "A trap: addressing error",
       "Correct. The offset exceeds the segment length."
      ],
      [
       "190",
       "190 = base 90 + length 100, the end of the segment, not a translation of offset 500; since 500 ≥ 100 the access traps (Topic 4)."
      ]
     ],
     "a": 2
    },
    {
     "q": "Segment 3 has base 1327 and length 580. Logical (3, 400) maps to:",
     "o": [
      [
       "1727",
       "Correct. First check the offset against the limit: 400 &lt; 580, so it is legal; physical = base + offset = 1327 + 400 = 1727 (Topic 4, Segmentation Example)."
      ],
      [
       "1907",
       "1907 = 1327 + 580 adds the segment length (the end of the segment) instead of the offset 400; the right result is 1327 + 400 = 1727 (Topic 4)."
      ],
      [
       "Trap",
       "There is no trap because the offset 400 is less than the length 580; a trap happens only when offset ≥ limit (Topic 4)."
      ],
      [
       "980",
       "980 = 580 + 400 adds the offset to the length instead of the base; the physical address is base + offset = 1327 + 400 = 1727 (Topic 4)."
      ]
     ],
     "a": 0
    },
    {
     "q": "Logical and physical addresses differ in which address-binding scheme?",
     "o": [
      [
       "Compile time",
       "With compile-time binding, absolute code is generated, so logical and physical addresses are the same (Topic 4, Address Binding)."
      ],
      [
       "Load time",
       "With load-time binding, relocatable code is fixed when loaded, so logical and physical addresses are still the same; they differ only in execution-time binding (Topic 4)."
      ],
      [
       "Execution time",
       "Correct. Logical and physical addresses are the same in compile-time and load-time binding but differ in execution-time binding, where the MMU maps them at run time (Topic 4)."
      ],
      [
       "Link time",
       "Link time is not one of the lecture's three binding stages (compile, load, execution); addresses differ only with execution-time binding (Topic 4)."
      ]
     ],
     "a": 2
    },
    {
     "q": "The hardware device that maps virtual to physical addresses at run time is the:",
     "o": [
      [
       "DMA controller",
       "A DMA controller moves blocks of I/O data directly between a device and memory (Topic 1, Topic 8); it does not translate addresses."
      ],
      [
       "MMU",
       "Correct. The Memory-Management Unit is the hardware that maps logical (virtual) addresses to physical ones at run time, e.g. by adding the relocation register (Topic 4, MMU)."
      ],
      [
       "Dispatcher",
       "The dispatcher is the module that gives CPU control to the process chosen by the short-term scheduler (Topic 3); it does not map addresses."
      ],
      [
       "Interrupt vector",
       "The interrupt vector is a table of interrupt service routine addresses (Topic 1); it does not translate virtual addresses to physical ones."
      ]
     ],
     "a": 1
    },
    {
     "q": "Paging avoids ________ but still suffers from ________.",
     "o": [
      [
       "internal fragmentation / external fragmentation",
       "This is reversed: fixed-size frames mean any free frame fits, so paging avoids external fragmentation, but the last page can be partly empty (internal) (Topic 4)."
      ],
      [
       "external fragmentation / internal fragmentation",
       "Correct. A process's pages can go in any free frames, so paging avoids external fragmentation, but the last frame is rarely full, so it still has internal fragmentation (Topic 4, Paging)."
      ],
      [
       "page faults / segmentation faults",
       "Page faults belong to demand paging (Topic 5), and paging does not avoid them; the lecture's point is avoiding external, not internal, fragmentation."
      ],
      [
       "swapping / compaction",
       "Paging does not avoid swapping (pages can still be swapped); compaction is the cure for external fragmentation, which paging removes the need for (Topic 4)."
      ]
     ],
     "a": 1
    },
    {
     "q": "A 100 MB process is swapped to a disk with 50 MB/s transfer rate. Total swap time (out + in of the same size)?",
     "o": [
      [
       "2 s",
       "2 s is only the swap-out (100 MB ÷ 50 MB/s = 2000 ms); the question also counts swapping in a process of the same size (Topic 4)."
      ],
      [
       "4 s",
       "Correct. Swap out = 100 MB ÷ 50 MB/s = 2000 ms, plus swap in of the same size = 2000 ms, so 4000 ms = 4 s (Topic 4, Context Switch Time including Swapping)."
      ],
      [
       "0.5 s",
       "0.5 s comes from dividing the wrong way (50 ÷ 100); time = size ÷ rate = 100 ÷ 50 = 2 s each way, 4 s in total (Topic 4)."
      ],
      [
       "50 s",
       "50 s does not follow from any step: each transfer takes 100 MB ÷ 50 MB/s = 2 s, so out + in = 4 s (Topic 4)."
      ]
     ],
     "a": 1
    },
    {
     "q": "A logical address space of 2<sup>m</sup> with page size 2<sup>n</sup>. The page number uses:",
     "o": [
      [
       "The low n bits",
       "The low n bits are the page offset d, which selects the byte within a page of size 2<sup>n</sup> (Topic 4, Address Translation Scheme)."
      ],
      [
       "The high m − n bits",
       "Correct. With a 2<sup>m</sup> address space and 2<sup>n</sup>-byte pages, the low n bits are the offset d and the high m − n bits are the page number p (Topic 4, Address Translation Scheme)."
      ],
      [
       "All m bits",
       "All m bits form the whole logical address; it is split into page number (high m − n bits) and offset (low n bits) (Topic 4)."
      ],
      [
       "n − m bits",
       "n − m is negative since the page is smaller than the address space (n &lt; m); the page number takes the high m − n bits (Topic 4)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which allocation strategy produces the largest leftover hole?",
     "o": [
      [
       "First-fit",
       "First-fit takes the first hole big enough, whatever its size, so its leftover is not the largest; worst-fit picks the largest hole on purpose (Topic 4)."
      ],
      [
       "Best-fit",
       "Best-fit takes the smallest hole that is big enough, so it produces the smallest leftover hole, the opposite of what is asked (Topic 4)."
      ],
      [
       "Worst-fit",
       "Correct. Worst-fit allocates the largest hole (searching the whole list), which produces the largest leftover hole (Topic 4, Dynamic Storage-Allocation)."
      ],
      [
       "Next-fit",
       "Next-fit (first-fit starting from where the last search ended) is not in the lecture; of the three strategies covered, worst-fit leaves the largest hole (Topic 4)."
      ]
     ],
     "a": 2
    },
    {
     "q": "Main memory and ________ are the only storage the CPU can access directly.",
     "o": [
      [
       "Registers",
       "Correct. The lecture says main memory and registers are the only storage the CPU can access directly (Topic 4, Background)."
      ],
      [
       "The backing store",
       "The backing store is a disk used for swapping; a program must be brought from disk into memory to run (Topic 4)."
      ],
      [
       "Secondary storage in general",
       "Programs have to be brought from disk into memory to be run, because the CPU cannot access the disk directly (Topic 4)."
      ],
      [
       "The input queue",
       "The input queue is the set of programs on disk waiting to be brought into memory, not a storage the CPU reads (Topic 4)."
      ]
     ],
     "a": 0
    },
    {
     "q": "A routine is not loaded until it is called, and an unused routine is never loaded. This is:",
     "o": [
      [
       "Dynamic loading",
       "Correct. Slide 10: a routine is not loaded until it is called, giving better memory-space utilization; the slide's last bullet names dynamic loading (Topic 4)."
      ],
      [
       "Swapping",
       "Swapping moves a whole process out to a backing store and back; it is not about loading a routine on its first call (Topic 4)."
      ],
      [
       "Compaction",
       "Compaction moves memory contents to put all free memory together; it does not delay loading routines (Topic 4, Fragmentation)."
      ],
      [
       "Roll out, roll in",
       "Roll out, roll in is the priority-based swapping variant, swapping out a lower-priority process (Topic 4)."
      ]
     ],
     "a": 0
    },
    {
     "q": "If the memory location is not known at compile time, the compiler must generate ________ code.",
     "o": [
      [
       "Absolute",
       "Absolute code is generated when the memory location is known a priori (compile-time binding), the opposite case (Topic 4)."
      ],
      [
       "Relocatable",
       "Correct. Load time: must generate relocatable code if the memory location is not known at compile time (Topic 4, Binding)."
      ],
      [
       "Symbolic",
       "Symbolic addresses are the variable names in source code; compiled code binds to relocatable addresses (Topic 4, Address Binding)."
      ],
      [
       "Virtual",
       "Virtual is another name for a logical address generated by the CPU; it is not a kind of generated code (Topic 4)."
      ]
     ],
     "a": 1
    },
    {
     "q": "In contiguous allocation, the base register contains:",
     "o": [
      [
       "The value of the smallest physical address",
       "Correct. Slide 14: the base register contains the value of the smallest physical address (Topic 4, Contiguous Allocation)."
      ],
      [
       "The range of logical addresses",
       "The range of logical addresses is in the limit register; each logical address must be less than it (Topic 4)."
      ],
      [
       "The value of the largest physical address",
       "The slide gives the smallest physical address; the top of the range comes from base + limit (Topic 4, Base and Limit Registers)."
      ],
      [
       "The number of segments",
       "The number of segments is in the STLR, which belongs to segmentation (Topic 4)."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the hardware of slide 15, a logical address is first compared with the limit register. If it is less, the address then:",
     "o": [
      [
       "Is compared with base + limit",
       "That is the check on slide 4, done with base and limit before relocation is introduced; with a relocation register the logical address is compared with the limit only (Topic 4)."
      ],
      [
       "Has the relocation register added to it and goes to memory",
       "Correct. Yes → + relocation register → physical address → memory (Topic 4, slide 15)."
      ],
      [
       "Causes a trap: addressing error",
       "The trap is the \"no\" branch, taken when the logical address is not less than the limit (Topic 4)."
      ],
      [
       "Is sent to memory unchanged",
       "The user's logical address is never sent unchanged; the relocation value is added first (Topic 4, MMU)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Segment 3 in the slide 28 table has limit 1100 and base 3200. Byte 852 of segment 3 maps to:",
     "o": [
      [
       "4052",
       "Correct. 852 &lt; 1100, so physical = 3200 + 852 = 4052 (Topic 4, Segmentation Example)."
      ],
      [
       "4300",
       "4300 = 3200 + 1100 is where segment 3 ends; byte 852 is inside it, at 3200 + 852 (Topic 4)."
      ],
      [
       "1952",
       "1952 = 852 + 1100 adds the offset to the limit; the physical address is base + offset (Topic 4)."
      ],
      [
       "A trap: addressing error",
       "There is no trap because 852 is less than the limit 1100 (Topic 4)."
      ]
     ],
     "a": 0
    },
    {
     "q": "A segment number s is legal only if:",
     "o": [
      [
       "s &lt; STLR",
       "Correct. Slide 25: segment number s is legal if s &lt; STLR (Topic 4, Segmentation Architecture)."
      ],
      [
       "s ≤ STLR",
       "STLR is the number of segments used by the program, so the last legal segment number is STLR − 1 (Topic 4)."
      ],
      [
       "s &lt; limit",
       "The limit is compared with the offset d, not with the segment number (Topic 4, Segmentation Hardware)."
      ],
      [
       "s &gt; STBR",
       "STBR holds the location of the segment table in memory; it is not compared with s (Topic 4)."
      ]
     ],
     "a": 0
    },
    {
     "q": "In paging, the page table is indexed by:",
     "o": [
      [
       "The page number p",
       "Correct. Slide 30: the page number p is used as an index into a page table (Topic 4, Address Translation Scheme)."
      ],
      [
       "The page offset d",
       "The offset d is combined with the base address and is not used to index the table (Topic 4)."
      ],
      [
       "The frame number f",
       "f is what the table returns, not what indexes it (Topic 4, Paging Hardware)."
      ],
      [
       "The STLR",
       "The STLR belongs to segmentation, not paging (Topic 4)."
      ]
     ],
     "a": 0
    },
    {
     "q": "With a page size of 2,048 bytes, the worst-case internal fragmentation is:",
     "o": [
      [
       "2,048 bytes",
       "A full frame wasted would mean the last page holds nothing, so it would not be needed. The worst case is 1 frame − 1 byte (Topic 4)."
      ],
      [
       "2,047 bytes",
       "Correct. Worst case fragmentation = 1 frame − 1 byte = 2,048 − 1 = 2,047 bytes (Topic 4, slide 33)."
      ],
      [
       "1,024 bytes",
       "1,024 bytes is half a frame, the average fragmentation (Topic 4, slide 33)."
      ],
      [
       "962 bytes",
       "962 bytes is the result for the slide's 72,766-byte process, not the worst case (Topic 4, slide 33)."
      ]
     ],
     "a": 1
    },
    {
     "q": "True or False: \"When a process exits, its partition is freed and adjacent free partitions are combined.\"",
     "o": [
      [
       "True",
       "Correct. Slide 16: process exiting frees its partition, adjacent free partitions combined (Topic 4, Multiple-partition allocation)."
      ],
      [
       "False",
       "The slide states exactly this: adjacent free partitions are combined when a process exits (Topic 4)."
      ]
     ],
     "a": 0
    }
   ]
  },
  {
   "n": 5,
   "title": "Memory Management: Virtual Memory",
   "notes": [
    {
     "h": "Background: why virtual memory",
     "pts": [
      "Code must be in memory to execute, but the entire program is rarely used (error code, unusual routines, large data structures) and not all needed at the same time.",
      "Executing a partially loaded program means: the program is <b>no longer constrained by physical memory</b>; each program uses less memory, so <b>more programs run at the same time</b> (↑ CPU utilization and throughput with no increase in response or turnaround time); <b>less I/O</b> to load or swap, so each program runs faster.",
      "<b>Virtual memory</b> = separation of user logical memory from physical memory. Only part of the program needs to be in memory; the logical address space can be <b>much larger than the physical address space</b>; address spaces can be shared by several processes; process creation is more efficient; more programs run concurrently; less I/O to load or swap.",
      "<b>Virtual address space</b>: the logical view of how a process is stored, usually starting at 0 and contiguous; physical memory is organized in page frames and the MMU maps logical to physical.",
      "Implemented via <b>demand paging</b> or <b>demand segmentation</b>."
     ],
     "fig": [
      "os-vm-space"
     ],
     "figH": {
      "os-vm-space": "Virtual memory: only the needed part of a program is in memory"
     }
    },
    {
     "h": "Demand paging and the valid–invalid bit",
     "pts": [
      "Bring a page into memory <b>only when it is needed</b>: less I/O (no unnecessary I/O), less memory needed, faster response, more users. It is similar to a paging system with swapping.",
      "Page needed → reference it: an <b>invalid reference → abort</b>; <b>not in memory → bring it into memory</b>.",
      "<b>Lazy swapper</b>: never swaps a page into memory unless it will be needed. A swapper that deals with pages is a <b>pager</b>.",
      "If the needed pages are already memory-resident, there is no difference from ordinary paging; otherwise the page must be detected and loaded without changing program behaviour or requiring code changes. This needs new MMU functionality.<br><b>Basic concept</b> (slide 7): with swapping, the <b>pager guesses</b> which pages will be used before the process is swapped out again, and brings <b>only those pages</b> into memory. How to determine that set of pages? That is what needs the new MMU functionality.",
      "<b>Valid–invalid bit</b> per page-table entry: <b>v</b> = in memory (memory resident), <b>i</b> = not in memory. Initially all entries are <b>i</b>. If the MMU finds <b>i</b> during translation, a <b>page fault</b> occurs.",
      "Slide example (page table when some pages are not in memory): logical pages <b>A–H</b> (0–7); only <b>A, C, F</b> are resident, in frames <b>4, 6, 9</b> (bit <b>v</b>); every other entry is <b>i</b>, and all eight pages live on the backing store (disk)."
     ],
     "fig": [
      "os-demand-paging"
     ],
     "figH": {
      "os-demand-paging": "Try demand paging: reference pages and watch the valid–invalid bits"
     }
    },
    {
     "h": "Page fault handling",
     "pts": [
      "The first reference to a non-resident page <b>traps to the OS: page fault</b>.",
      "1) The OS looks at another table to decide: invalid reference → abort; just not in memory → continue.",
      "2) Find a <b>free frame</b>.",
      "3) Swap the page into the frame via a scheduled disk operation.",
      "4) Reset the tables to show the page is now in memory: <b>set the validation bit = v</b>.",
      "5) <b>Restart the instruction</b> that caused the page fault.",
      "The slide's figure numbers the same handling in <b>6 steps</b>: (1) <b>reference</b> (load M); (2) <b>trap</b> to the OS (the entry is i); (3) the page is on the <b>backing store</b>; (4) <b>bring in</b> the missing page into a free frame; (5) <b>reset the page table</b>; (6) <b>restart the instruction</b>. If a question says \"draw / label the figure\", use these 6 labels."
     ],
     "fig": [
      "os-page-fault"
     ],
     "figH": {
      "os-page-fault": "Handling a page fault, step by step"
     }
    },
    {
     "h": "Stages in demand paging (worst case)",
     "pts": [
      "1. Trap to the operating system.",
      "2. Save the user registers and process state.",
      "3. Determine that the interrupt was a page fault.",
      "4. Check that the page reference was legal and determine the location of the page on the disk.",
      "5. Issue a read from the disk to a free frame: wait in the device queue until serviced; wait for the device seek and/or latency time; begin the transfer of the page to a free frame.",
      "6. While waiting, allocate the CPU to some other user.",
      "7. Receive an interrupt from the disk I/O subsystem (I/O completed).",
      "8. Save the registers and process state for the other user.",
      "9. Correct the page table (and other tables) to show the page is now in memory.",
      "10. Wait for the CPU to be allocated to this process again.",
      "11. Restore the user registers, process state and new page table, then resume the interrupted instruction."
     ],
     "fig": [
      "os-fault-stages"
     ],
     "figH": {
      "os-fault-stages": "The 11 stages of a page fault, and who has the CPU"
     }
    },
    {
     "h": "Page replacement",
     "pts": [
      "<b>No free frame?</b> All frames are in use by processes. The OS needs an <b>algorithm</b>: <b>terminate</b> the process? <b>swap out</b> a whole process? or <b>replace the page</b>? Page replacement: find some page in memory that is not really in use and page it out. We want an algorithm with the <b>minimum number of page faults</b>. The same page may be brought in several times.",
      "Basic page replacement: (1) find the location of the desired page on disk; (2) find a free frame: use it if there is one, otherwise use a page-replacement algorithm to select a <b>victim frame</b> and <b>write it to disk if dirty</b>; (3) bring the desired page into the freed frame and update the page and frame tables; (4) restart the instruction that caused the trap.",
      "Note there are now potentially <b>2 page transfers</b> per page fault (out + in).",
      "<b>Frame-allocation</b> algorithm decides how many frames each process gets and which frames to replace; <b>page-replacement</b> algorithm wants the lowest page-fault rate on both first access and re-access.",
      "Evaluate by running the algorithm on a <b>reference string</b> (page numbers only) and counting faults. <b>Repeated access to a page already in memory is not a fault.</b> Results depend on the number of frames. Every empty-frame fill at the start also counts as a fault."
     ],
     "fig": [
      "os-replace-basic"
     ],
     "figAt": {
      "os-replace-basic": 2
     },
     "figH": {
      "os-replace-basic": "Basic page replacement: one or two page transfers per fault"
     }
    },
    {
     "h": "FIFO, Optimal and LRU on the lecture string (3 frames)",
     "pts": [
      "Reference string: <code>7,0,1,2,0,3,0,4,2,3,0,3,0,3,2,1,2,0,1,7,0,1</code>. The table shows <b>FIFO</b> (bold = page just loaded; F = fault).",
      "<b>FIFO</b>: replace the page that has been in memory the <b>longest</b> (track with a FIFO queue) → <b>15 faults</b>.",
      "<b>Optimal (OPT)</b>: replace the page that <b>will not be used for the longest period of time</b> → <b>9 faults</b> (the minimum possible). You can't read the future, so OPT is used to <b>measure</b> how well other algorithms perform.",
      "<b>LRU (Least Recently Used)</b>: use <b>past knowledge rather than the future</b>: <b>associate the time of last use with each page</b>, and replace the page that <b>has not been used for the longest time</b> → <b>12 faults</b>: better than FIFO, worse than OPT; a generally good and frequently used algorithm.",
      "<b>Belady's anomaly</b> (FIFO): with <code>1,2,3,4,1,2,5,1,2,3,4,5</code>, 3 frames give 9 faults but 4 frames give 10. <b>Adding more frames can cause more page faults.</b> LRU and OPT are <b>stack algorithms</b> and never suffer from it."
     ],
     "table": [
      [
       "Ref",
       "7",
       "0",
       "1",
       "2",
       "0",
       "3",
       "0",
       "4",
       "2",
       "3",
       "0",
       "3",
       "0",
       "3",
       "2",
       "1",
       "2",
       "0",
       "1",
       "7",
       "0",
       "1"
      ],
      [
       "F1",
       "<b>7</b>",
       "7",
       "7",
       "<b>2</b>",
       "2",
       "2",
       "2",
       "<b>4</b>",
       "4",
       "4",
       "<b>0</b>",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "<b>7</b>",
       "7",
       "7"
      ],
      [
       "F2",
       "",
       "<b>0</b>",
       "0",
       "0",
       "0",
       "<b>3</b>",
       "3",
       "3",
       "<b>2</b>",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "<b>1</b>",
       "1",
       "1",
       "1",
       "1",
       "<b>0</b>",
       "0"
      ],
      [
       "F3",
       "",
       "",
       "<b>1</b>",
       "1",
       "1",
       "1",
       "<b>0</b>",
       "0",
       "0",
       "<b>3</b>",
       "3",
       "3",
       "3",
       "3",
       "3",
       "3",
       "<b>2</b>",
       "2",
       "2",
       "2",
       "2",
       "<b>1</b>"
      ],
      [
       "Fault",
       "F",
       "F",
       "F",
       "F",
       "",
       "F",
       "F",
       "F",
       "F",
       "F",
       "F",
       "",
       "",
       "",
       "",
       "F",
       "F",
       "",
       "",
       "F",
       "F",
       "F"
      ]
     ],
     "fig": [
      "os-replace-sim",
      "os-belady"
     ],
     "figAt": {
      "os-replace-sim": 3
     },
     "figH": {
      "os-replace-sim": "Page-replacement simulator: FIFO, Optimal and LRU",
      "os-belady": "Belady's anomaly: more frames, more faults (FIFO only)"
     }
    },
    {
     "h": "Optimal table (lecture string, 3 frames)",
     "pts": [
      "<b>Optimal</b>: 9 faults. At ref 2 (the 4th reference), page 7 is never used again, so replace 7. At ref 3, among 2, 0, 1 the page used farthest in the future is 1, so replace 1. At ref 4, among 2, 0, 3 the farthest is 0, so replace 0."
     ],
     "table": [
      [
       "Ref",
       "7",
       "0",
       "1",
       "2",
       "0",
       "3",
       "0",
       "4",
       "2",
       "3",
       "0",
       "3",
       "0",
       "3",
       "2",
       "1",
       "2",
       "0",
       "1",
       "7",
       "0",
       "1"
      ],
      [
       "F1",
       "<b>7</b>",
       "7",
       "7",
       "<b>2</b>",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "<b>7</b>",
       "7",
       "7"
      ],
      [
       "F2",
       "",
       "<b>0</b>",
       "0",
       "0",
       "0",
       "0",
       "0",
       "<b>4</b>",
       "4",
       "4",
       "<b>0</b>",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "F3",
       "",
       "",
       "<b>1</b>",
       "1",
       "1",
       "<b>3</b>",
       "3",
       "3",
       "3",
       "3",
       "3",
       "3",
       "3",
       "3",
       "3",
       "<b>1</b>",
       "1",
       "1",
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "Fault",
       "F",
       "F",
       "F",
       "F",
       "",
       "F",
       "",
       "F",
       "",
       "",
       "F",
       "",
       "",
       "",
       "",
       "F",
       "",
       "",
       "",
       "F",
       "",
       ""
      ]
     ],
     "fig": [
      "os-opt-why"
     ],
     "figH": {
      "os-opt-why": "Why Optimal picks each victim: the next use of every page"
     }
    },
    {
     "h": "LRU table (lecture string, 3 frames)",
     "pts": [
      "<b>LRU</b>: 12 faults. At ref 4 (8th reference), the pages in memory are 2, 0, 3 with last uses 2 at position 4, 0 at 7, 3 at 6, so replace 2 (the least recently used)."
     ],
     "table": [
      [
       "Ref",
       "7",
       "0",
       "1",
       "2",
       "0",
       "3",
       "0",
       "4",
       "2",
       "3",
       "0",
       "3",
       "0",
       "3",
       "2",
       "1",
       "2",
       "0",
       "1",
       "7",
       "0",
       "1"
      ],
      [
       "F1",
       "<b>7</b>",
       "7",
       "7",
       "<b>2</b>",
       "2",
       "2",
       "2",
       "<b>4</b>",
       "4",
       "4",
       "<b>0</b>",
       "0",
       "0",
       "0",
       "0",
       "<b>1</b>",
       "1",
       "1",
       "1",
       "1",
       "1",
       "1"
      ],
      [
       "F2",
       "",
       "<b>0</b>",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "0",
       "<b>3</b>",
       "3",
       "3",
       "3",
       "3",
       "3",
       "3",
       "3",
       "<b>0</b>",
       "0",
       "0",
       "0",
       "0"
      ],
      [
       "F3",
       "",
       "",
       "<b>1</b>",
       "1",
       "1",
       "<b>3</b>",
       "3",
       "3",
       "<b>2</b>",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "2",
       "<b>7</b>",
       "7",
       "7"
      ],
      [
       "Fault",
       "F",
       "F",
       "F",
       "F",
       "",
       "F",
       "",
       "F",
       "F",
       "F",
       "F",
       "",
       "",
       "",
       "",
       "F",
       "",
       "F",
       "",
       "F",
       "",
       ""
      ]
     ],
     "fig": [
      "os-lru-why"
     ],
     "figH": {
      "os-lru-why": "Why LRU picks each victim: the last use of every page"
     }
    },
    {
     "h": "Implementing LRU and LRU approximations",
     "pts": [
      "<b>Counter implementation</b>: every page entry has a counter; each time the page is referenced, copy the clock into the counter. To replace, look for the <b>smallest counter value</b> (a search through the table is needed).",
      "<b>Stack implementation</b>: keep a stack of page numbers in doubly-linked form; when a page is referenced, move it to the top (requires 6 pointers to be changed). Each update is more expensive, but there is <b>no search for a replacement</b> (the LRU page is at the bottom).",
      "<b>Reference bit</b>: each page has a bit, initially 0, set to 1 when referenced; replace any page with bit 0 (if one exists), but we do not know the order.",
      "<b>Second-chance (clock) algorithm</b>: FIFO plus the hardware reference bit. If the page to be replaced has bit 0, replace it; if 1, set it to 0, leave the page in memory and consider the next page under the same rules.",
      "<b>Counting algorithms</b> keep a count of references: <b>LFU</b> (Least Frequently Used) replaces the page with the <b>smallest count</b>; <b>MFU</b> (Most Frequently Used) replaces the page with the largest count, arguing that the page with the smallest count was probably just brought in and has yet to be used."
     ],
     "fig": [
      "os-lru-impl",
      "os-second-chance",
      "os-lfu-mfu"
     ],
     "figAt": {
      "os-lru-impl": 1,
      "os-second-chance": 3
     },
     "figH": {
      "os-lru-impl": "LRU two ways: counters and a stack",
      "os-second-chance": "The reference bit and the second-chance (clock) algorithm",
      "os-lfu-mfu": "Counting algorithms: LFU and MFU"
     }
    }
   ],
   "cards": [
    [
     "Virtual memory",
     "Separation of user logical memory from physical memory; only part of a program needs to be in memory."
    ],
    [
     "Two ways to implement VM",
     "Demand paging and demand segmentation."
    ],
    [
     "Demand paging",
     "Bring a page into memory only when it is needed."
    ],
    [
     "Lazy swapper / pager",
     "Never swaps a page in unless it will be needed; a swapper that deals with pages is a pager."
    ],
    [
     "Valid–invalid bit",
     "v = page in memory; i = not in memory (initially all i); i during translation → page fault."
    ],
    [
     "Page fault",
     "Trap to the OS when a referenced page is not in memory."
    ],
    [
     "Page-fault handling steps",
     "Check reference (abort if invalid), find a free frame, read the page in, set the bit to v, restart the instruction."
    ],
    [
     "Victim frame",
     "The frame chosen by page replacement; written to disk first if dirty."
    ],
    [
     "FIFO replacement",
     "Replace the oldest page in memory."
    ],
    [
     "Optimal replacement",
     "Replace the page not used for the longest time in the future; lowest faults; used as a benchmark."
    ],
    [
     "LRU replacement",
     "Replace the page not used for the longest time in the past."
    ],
    [
     "Belady's anomaly",
     "With FIFO, more frames can cause more page faults (1,2,3,4,1,2,5,1,2,3,4,5: 9 faults with 3 frames, 10 with 4)."
    ],
    [
     "Lecture string fault counts (3 frames)",
     "FIFO 15, OPT 9, LRU 12."
    ],
    [
     "Second-chance algorithm",
     "FIFO + reference bit: bit 1 gets cleared and skipped; bit 0 is replaced."
    ],
    [
     "LFU vs MFU",
     "LFU replaces the smallest reference count; MFU replaces the largest."
    ],
    [
     "LRU stack implementation",
     "Doubly-linked stack; move a referenced page to the top (6 pointer changes); no search for a victim."
    ]
   ],
   "qa": [
    [
     "What are the main advantages of virtual memory?",
     "Programs are no longer limited by physical memory size, since the logical address space can be much larger. Each program uses less memory, so more programs run concurrently, giving higher CPU utilization and throughput. Less I/O is needed to load or swap programs, so they run faster. Address spaces can be shared between processes, and process creation is more efficient."
    ],
    [
     "List the stages in demand paging (worst case).",
     "1 Trap to the OS. 2 Save user registers and process state. 3 Determine that the interrupt was a page fault. 4 Check that the reference was legal and locate the page on disk. 5 Issue a disk read to a free frame (wait in the queue, wait for seek/latency, transfer). 6 While waiting, give the CPU to another user. 7 Receive the disk I/O-completion interrupt. 8 Save the other user's registers and state. 9 Correct the page table to show the page is in memory. 10 Wait for the CPU to be allocated to this process again. 11 Restore registers, state and new page table, and resume the interrupted instruction."
    ],
    [
     "How many page faults occur for 7,0,1,2,0,3,0,4,2,3,0,3,0,3,2,1,2,0,1,7,0,1 with 3 frames using FIFO, Optimal and LRU?",
     "FIFO: 15 page faults. Optimal: 9 page faults. LRU: 12 page faults. OPT is the lowest possible; LRU is between FIFO and OPT."
    ],
    [
     "What happens if there is no free frame?",
     "Page replacement: the OS locates the desired page on disk, then uses a replacement algorithm (FIFO, OPT, LRU…) to choose a victim frame. If the victim is dirty it is written to disk, then the new page is read into the frame, the page and frame tables are updated, and the faulting instruction is restarted. There may be two page transfers per fault."
    ],
    [
     "What is Belady's anomaly?",
     "With FIFO page replacement, increasing the number of frames can increase the number of page faults. With 1,2,3,4,1,2,5,1,2,3,4,5, FIFO gives 9 faults with 3 frames and 10 with 4 frames. Stack algorithms such as LRU and OPT do not suffer from it."
    ]
   ],
   "quiz": [
    {
     "q": "Reference string 7,0,1,2,0,3,0,4,2,3,0,3,0,3,2,1,2,0,1,7,0,1 with 3 frames. FIFO gives:",
     "o": [
      [
       "15 faults",
       "Correct. FIFO always evicts the page loaded earliest; tracing the 22 references with 3 frames gives 15 faults, the lecture's FIFO result (Topic 5, FIFO Algorithm)."
      ],
      [
       "12 faults",
       "12 faults is the LRU result for this string (better than FIFO, worse than OPT); FIFO, which evicts by load time, gives 15 (Topic 5)."
      ],
      [
       "9 faults",
       "9 faults is the Optimal result, the minimum possible for this string; FIFO does worse because it ignores future use and gives 15 (Topic 5)."
      ],
      [
       "22 faults",
       "22 would mean a fault on every reference, but repeated references to pages already in a frame are hits; FIFO gives 15 (Topic 5)."
      ]
     ],
     "a": 0
    },
    {
     "q": "Same string, 3 frames. The Optimal algorithm gives:",
     "o": [
      [
       "9 faults",
       "Correct. OPT replaces the page not used for the longest time in the future; on this string with 3 frames it gives 9 faults, which the slide calls optimal (Topic 5, Optimal Algorithm)."
      ],
      [
       "12 faults",
       "12 faults is LRU, which looks at the past instead of the future; OPT, knowing future references, gets 9 (Topic 5)."
      ],
      [
       "15 faults",
       "15 faults is FIFO, which evicts the oldest-loaded page; OPT gets the minimum, 9 (Topic 5)."
      ],
      [
       "8 faults",
       "8 is below the true minimum: no algorithm can beat OPT, and OPT gives 9 here (8 is OPT for the shorter 14-reference exam string) (Topic 5)."
      ]
     ],
     "a": 0
    },
    {
     "q": "Same string, 3 frames. LRU gives:",
     "o": [
      [
       "15",
       "15 is FIFO's count for this string; LRU keeps recently used pages and gets 12 (Topic 5)."
      ],
      [
       "12",
       "Correct. LRU replaces the page not used for the longest time in the past; on this string with 3 frames it gives 12 faults, \"better than FIFO but worse than OPT\" (Topic 5, LRU)."
      ],
      [
       "10",
       "10 is LRU's count for the shorter 14-reference exam string, not this 22-reference one, where LRU gives 12 (Topic 5)."
      ],
      [
       "9",
       "9 is OPT, the minimum possible; LRU cannot see the future, so it gets 12 (Topic 5)."
      ]
     ],
     "a": 1
    },
    {
     "q": "How many page faults for 7,0,1,2,0,3,0,4,2,3,0,3,2,1 using FIFO with 3 frames?",
     "o": [
      [
       "11",
       "Correct. See the 2026 exam solution for the full table."
      ],
      [
       "15",
       "That is the longer 22-reference lecture string."
      ],
      [
       "8",
       "8 is the Optimal count for this 14-reference string; FIFO evicts by load time and makes 11 faults (Topic 5)."
      ],
      [
       "10",
       "10 is the LRU count for this 14-reference string; FIFO makes one more, 11 (Topic 5)."
      ]
     ],
     "a": 0,
     "src": "Exam 2026"
    },
    {
     "q": "Which algorithm replaces the page that will not be used for the longest period of time?",
     "o": [
      [
       "FIFO",
       "FIFO replaces the oldest page (the one loaded first), whatever its future use (Topic 5, FIFO)."
      ],
      [
       "LRU",
       "LRU replaces the page not used for the longest time in the past; it uses past knowledge to approximate OPT (Topic 5, LRU)."
      ],
      [
       "Optimal",
       "Correct. The Optimal (OPT) algorithm replaces the page that will not be used for the longest period of time; it needs the future, so it is used as a benchmark (Topic 5, Optimal Algorithm)."
      ],
      [
       "LFU",
       "LFU replaces the page with the smallest reference count, based on past counts, not future use (Topic 5, Counting Algorithms)."
      ]
     ],
     "a": 2
    },
    {
     "q": "Belady's anomaly means that:",
     "o": [
      [
       "LRU can give more faults than FIFO",
       "Belady's anomaly is not a comparison between algorithms; it is FIFO getting more faults when given more frames. LRU is a stack algorithm and never shows it (Topic 5)."
      ],
      [
       "With FIFO, adding frames can increase the number of page faults",
       "Correct. Belady's anomaly is that with FIFO, adding more frames can cause more page faults. Stack algorithms such as LRU and OPT do not suffer from it (Topic 5, FIFO)."
      ],
      [
       "OPT cannot be implemented",
       "It is true that OPT cannot be implemented (it needs the future), but that is a separate fact; Belady's anomaly is FIFO faulting more with more frames (Topic 5)."
      ],
      [
       "Page faults decrease linearly with frames",
       "Faults are not expected to fall linearly with frames, and the anomaly is the opposite surprise: with FIFO, more frames can mean more faults (Topic 5)."
      ]
     ],
     "a": 1
    },
    {
     "q": "A page-table entry has valid–invalid bit = i. During address translation this causes:",
     "o": [
      [
       "A page fault (trap to the OS)",
       "Correct. During MMU translation, a page-table entry with valid–invalid bit = i causes a page fault: a trap to the OS, which then checks the reference and loads the page (Topic 5, Valid-Invalid Bit)."
      ],
      [
       "Immediate process abort",
       "The process is not aborted at once: the OS first checks another table; only an invalid reference aborts, and a page just not in memory is brought in (Topic 5, Page Fault)."
      ],
      [
       "A TLB hit",
       "A TLB hit means the translation was found in the TLB, which is not this lecture's topic; bit = i means the page is not valid in memory, causing a page fault (Topic 5)."
      ],
      [
       "Nothing",
       "Something does happen: bit = i means the page is invalid or not in memory, so the MMU traps to the OS with a page fault (Topic 5)."
      ]
     ],
     "a": 0
    },
    {
     "q": "A \"lazy swapper\" is one that:",
     "o": [
      [
       "Swaps the whole process at load time",
       "Bringing the whole process in at load time is the opposite of lazy swapping; demand paging brings a page in only when it is needed (Topic 5, Demand Paging)."
      ],
      [
       "Never swaps a page into memory unless it will be needed",
       "Correct. A swapper that deals with pages is a pager."
      ],
      [
       "Only swaps dirty pages",
       "\"Dirty\" (modified) pages matter when evicting a victim, which must be written back; a lazy swapper is about loading pages only on demand (Topic 5)."
      ],
      [
       "Swaps pages at random",
       "A lazy swapper is not random: it never brings a page into memory unless the page will be needed (Topic 5, Demand Paging)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Why may a page fault require 2 page transfers?",
     "o": [
      [
       "The page is read twice for safety",
       "Pages are not read twice for safety; the two transfers are writing out a dirty victim and then reading in the desired page (Topic 5, Page Replacement)."
      ],
      [
       "A dirty victim page must be written out before the new page is read in",
       "Correct. If no frame is free, a victim is chosen; if it is dirty (modified) it must be written to disk first, then the desired page is read in: potentially 2 page transfers (Topic 5, Page Replacement)."
      ],
      [
       "The page table must be copied",
       "The page table is only updated in memory, not copied to disk; the two transfers are the dirty victim out and the new page in (Topic 5)."
      ],
      [
       "Both the process and the OS need copies",
       "The process and the OS do not each get a copy; the two transfers are writing a dirty victim out and reading the new page in (Topic 5)."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the second-chance algorithm, a candidate page with reference bit = 1 is:",
     "o": [
      [
       "Replaced immediately",
       "Only a page with reference bit = 0 is replaced; a page with bit = 1 has its bit cleared and stays in memory (Topic 5, Second-chance algorithm)."
      ],
      [
       "Given a second chance: its bit is set to 0 and it stays in memory",
       "Correct. Second-chance is FIFO plus a reference bit: if the bit is 1, it is set to 0 and the page is left in memory, and the search moves on to the next page (Topic 5, Second-chance)."
      ],
      [
       "Written to disk",
       "Writing to disk happens only to a dirty victim that is being replaced; a page with bit = 1 is not replaced but gets its bit cleared (Topic 5)."
      ],
      [
       "Moved to the MFU list",
       "There is no MFU list in second-chance; MFU is a separate counting algorithm. A bit-1 page gets its bit set to 0 and stays (Topic 5)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is an advantage of virtual memory?",
     "o": [
      [
       "A program can be larger than physical memory",
       "Correct. Virtual memory separates logical from physical memory, so only part of a program needs to be in memory and the logical address space can be larger than physical memory (Topic 5, Background)."
      ],
      [
       "It eliminates all I/O",
       "Virtual memory means less I/O (only needed pages are loaded), but pages still come from disk on page faults, so I/O is not eliminated (Topic 5)."
      ],
      [
       "It removes the need for an MMU",
       "The MMU is required to map logical to physical."
      ],
      [
       "It guarantees no page faults",
       "Demand paging relies on page faults: the first reference to a page not in memory traps to the OS. Virtual memory cannot guarantee none (Topic 5)."
      ]
     ],
     "a": 0
    },
    {
     "q": "The LRU counter implementation requires:",
     "o": [
      [
       "A search through the table for the smallest counter at replacement time",
       "Correct. In the counter implementation, each reference copies the clock into the entry's counter; at replacement the OS must search the table for the smallest (oldest) counter (Topic 5, LRU)."
      ],
      [
       "Moving the page to the top of a stack on each reference",
       "Moving the referenced page to the top of a doubly-linked stack is the stack implementation, which avoids the search at replacement time (Topic 5)."
      ],
      [
       "Knowledge of future references",
       "Needing future references is OPT's requirement; LRU uses only past knowledge, recorded in the counters (Topic 5)."
      ],
      [
       "No hardware support",
       "The counter method needs hardware support: a clock copied into a counter in every page-table entry on each reference (Topic 5, LRU)."
      ]
     ],
     "a": 0
    }
   ]
  },
  {
   "n": 6,
   "title": "Deadlocks",
   "notes": [
    {
     "h": "System model and the four necessary conditions",
     "pts": [
      "A system consists of resource types R1, R2, …, Rm (CPU cycles, memory space, I/O devices); each type Ri has <b>Wi instances</b>. Each process uses a resource as: <b>request → use → release</b>.",
      "Deadlock can arise if <b>four conditions hold simultaneously</b>:",
      "<b>1. Mutual exclusion</b>: only one process at a time can use a resource.",
      "<b>2. Hold and wait</b>: a process holding at least one resource is waiting to acquire additional resources held by other processes.",
      "<b>3. No preemption</b>: a resource can be released only voluntarily by the process holding it, after that process has completed its task.",
      "<b>4. Circular wait</b>: there exists a set {P0, P1, …, Pn} of waiting processes such that P0 waits for a resource held by P1, P1 waits for P2, …, Pn−1 waits for Pn, and Pn waits for P0."
     ],
     "fig": [
      "os-dl-conditions"
     ],
     "figAt": {
      "os-dl-conditions": 5
     },
     "figH": {
      "os-dl-conditions": "The four necessary conditions, one at a time, on three processes"
     }
    },
    {
     "h": "Resource-allocation graph (RAG)",
     "pts": [
      "Vertices V split into <b>P</b> = {P1…Pn} (processes, drawn as circles) and <b>R</b> = {R1…Rm} (resource types, drawn as boxes with one dot per instance).",
      "<b>Request edge</b>: Pi → Rj. <b>Assignment edge</b>: Rj → Pi (from an instance dot to the process).",
      "Slide example (no deadlock; instances <b>R1 = 1, R2 = 2, R3 = 1, R4 = 3</b>, R4 has no edges): R1 → P2, R2 → P1 and P2, R3 → P3 (assignments); P1 → R1, P2 → R3 (requests). P3 can finish, then P2, then P1.",
      "Graph with a deadlock: the same, plus P3 → R2. There are two cycles: P1 → R1 → P2 → R3 → P3 → R2 → P1 and P2 → R3 → P3 → R2 → P2, and all of P1, P2, P3 are deadlocked.",
      "Graph with a cycle but <b>no deadlock</b>: P1 → R1 → P3 → R2 → P1, but R1's other instance is held by P2 and R2's by P4. P2 and P4 can release, breaking the cycle.",
      "<b>Basic facts</b>: no cycle → <b>no deadlock</b>. Cycle and <b>only one instance per resource type → deadlock</b>. Cycle and several instances per type → <b>possibility</b> of deadlock."
     ],
     "fig": [
      "os-dl-rag"
     ],
     "figAt": {
      "os-dl-rag": 5
     },
     "figH": {
      "os-dl-rag": "The notes' three resource-allocation graphs: no deadlock, deadlock, and a cycle without deadlock"
     }
    },
    {
     "h": "Methods for handling deadlocks and deadlock prevention",
     "pts": [
      "Ensure the system will <b>never</b> enter a deadlock state: <b>deadlock prevention</b> or <b>deadlock avoidance</b>.",
      "Allow the system to enter a deadlock state and then <b>recover</b> (detection + recovery).",
      "<b>Ignore the problem</b> and pretend deadlocks never occur: used by most operating systems, including UNIX.",
      "<b>Prevention</b> restrains the ways requests can be made, so that at least one of the four conditions cannot hold."
     ],
     "table": [
      [
       "Condition",
       "How to prevent it"
      ],
      [
       "Mutual exclusion",
       "Not required for sharable resources (e.g. read-only files); must hold for non-sharable resources, so it generally cannot be denied"
      ],
      [
       "Hold and wait",
       "Guarantee a process holds no other resources when it requests one: request and be allocated <b>all</b> resources before execution begins, or request only when holding none. Drawbacks: <b>low resource utilization; starvation possible</b>"
      ],
      [
       "No preemption",
       "If a process holding resources requests one that cannot be immediately allocated, <b>all resources it currently holds are released</b> (preempted) and added to its wait list; it restarts only when it can regain its old resources plus the new ones. Applies to resources whose state is easily saved and restored (CPU registers, memory space)"
      ],
      [
       "Circular wait",
       "Impose a <b>total ordering</b> of all resource types and require requests in <b>increasing order</b> of enumeration. E.g. F(tape drive) = 1, F(disk drive) = 5, F(printer) = 12: to use the tape and printer, request the tape first, then the printer; never the printer then the tape"
      ]
     ],
     "fig": [
      "os-dl-ordering"
     ],
     "figH": {
      "os-dl-ordering": "Preventing circular wait: request resources in increasing order"
     }
    },
    {
     "h": "Deadlock avoidance and safe state",
     "pts": [
      "Avoidance needs <b>a priori information</b>: simplest model, each process declares the <b>maximum number</b> of resources of each type it may need. The algorithm dynamically examines the resource-allocation state (available, allocated, maximum demands) so that there can never be a circular wait.",
      "On each request, the system decides whether immediate allocation leaves the system in a <b>safe state</b>.",
      "<b>Safe state</b>: there exists a sequence &lt;P1, P2, …, Pn&gt; of <b>all</b> processes such that each Pi's remaining requests can be satisfied by the currently available resources + the resources held by all Pj with j &lt; i. If Pi's needs aren't available now, it waits until all Pj finish, then obtains its resources, executes, returns them and terminates, and then Pi+1 can proceed.",
      "<b>Safe → no deadlocks. Unsafe → possibility of deadlock.</b> Avoidance = ensure the system never enters an unsafe state. (Deadlock states are a subset of the unsafe states.)",
      "Single instance of each resource type → use a <b>resource-allocation graph</b> (with claim edges). Multiple instances → use the <b>banker's algorithm</b>.",
      "<b>Banker's algorithm</b>: multiple instances; each process must a priori claim its maximum use; a requesting process may have to wait; a process that gets all its resources must return them in a finite amount of time."
     ],
     "fig": [
      "os-dl-safe"
     ],
     "figAt": {
      "os-dl-safe": 3
     },
     "figH": {
      "os-dl-safe": "Safe, unsafe and deadlock states"
     }
    },
    {
     "h": "Banker's data structures and algorithms",
     "pts": [
      "n = number of processes, m = number of resource types.",
      "<b>Available</b> [m]: available[j] = k means k instances of Rj are available. <b>Max</b> [n×m]: Pi may request at most k of Rj. <b>Allocation</b> [n×m]: Pi currently holds k of Rj. <b>Need</b> [n×m]: Pi may need k more of Rj. <b>Need = Max − Allocation.</b>",
      "Check: Available = Total instances − sum of each Allocation column. Use it to verify a given snapshot.",
      "Vector sizes: <b>Work</b> has length <b>m</b> (one entry per resource type, starts as Available); <b>Finish</b> has length <b>n</b> (one per process, Finish[i] = false for i = 0, 1, …, n−1). <b>Request_i</b> is Pi's request vector: <b>Request_i[j] = k</b> means Pi <b>wants k instances of Rj</b>. Resource-request algorithm: Request_i ≤ Need_i? (no → error: it exceeded its maximum claim); Request_i ≤ Available? (no → Pi must wait); then pretend to allocate (Available −= Request; Allocation_i += Request; Need_i −= Request) and grant only if the new state is <b>safe</b>, otherwise Pi waits and the old state is restored."
     ],
     "code": "SAFETY ALGORITHM\n1. Work = Available;  Finish[i] = false for all i\n2. Find an i such that  Finish[i] == false  AND  Need_i <= Work\n   If no such i exists, go to step 4\n3. Work = Work + Allocation_i;  Finish[i] = true;  go to step 2\n4. If Finish[i] == true for all i  ->  the system is in a SAFE state\n\nRESOURCE-REQUEST ALGORITHM (process Pi, vector Request_i)\n1. If Request_i <= Need_i go to 2, else ERROR (exceeded maximum claim)\n2. If Request_i <= Available go to 3, else Pi must WAIT\n3. Pretend to allocate:\n      Available    = Available    - Request_i\n      Allocation_i = Allocation_i + Request_i\n      Need_i       = Need_i       - Request_i\n   Run the safety algorithm: safe -> grant; unsafe -> Pi waits, old state restored"
    },
    {
     "h": "Banker's worked example (lecture, also review Q3)",
     "pts": [
      "5 processes P0–P4; A = 10, B = 5, C = 7 instances. Available = (3, 3, 2).",
      "Scan P0…P4 repeatedly, picking the first process whose Need ≤ Work:",
      "Work (3,3,2): P0 (7,4,3)? no. <b>P1</b> (1,2,2) ≤ (3,3,2) ✓ → Work = (3,3,2) + (2,0,0) = (5,3,2).",
      "P2 (6,0,0)? no (6 &gt; 5). <b>P3</b> (0,1,1) ✓ → (5,3,2) + (2,1,1) = (7,4,3).",
      "<b>P4</b> (4,3,1) ✓ → (7,4,3) + (0,0,2) = (7,4,5).",
      "Second pass: <b>P0</b> (7,4,3) ✓ → (7,4,5) + (0,1,0) = (7,5,5). <b>P2</b> (6,0,0) ✓ → (7,5,5) + (3,0,2) = (10,5,7) = the totals ✓.",
      "All Finish = true → <b>SAFE</b>, sequence <b>&lt;P1, P3, P4, P0, P2&gt;</b> (other safe orders exist, e.g. &lt;P1, P3, P0, P2, P4&gt;).",
      "Extra practice (textbook): if P1 now requests (1,0,2): Request ≤ Need (1,2,2) ✓ and ≤ Available (3,3,2) ✓. Pretend: Available = (2,3,0), Alloc P1 = (3,0,2), Need P1 = (0,2,0). Safety still finds &lt;P1, P3, P4, P0, P2&gt;, so the request is <b>granted</b>."
     ],
     "table": [
      [
       "Process",
       "Allocation A B C",
       "Max A B C",
       "Need = Max − Alloc"
      ],
      [
       "P0",
       "0 1 0",
       "7 5 3",
       "<b>7 4 3</b>"
      ],
      [
       "P1",
       "2 0 0",
       "3 2 2",
       "<b>1 2 2</b>"
      ],
      [
       "P2",
       "3 0 2",
       "9 0 2",
       "<b>6 0 0</b>"
      ],
      [
       "P3",
       "2 1 1",
       "2 2 2",
       "<b>0 1 1</b>"
      ],
      [
       "P4",
       "0 0 2",
       "4 3 3",
       "<b>4 3 1</b>"
      ]
     ],
     "fig": [
      "os-dl-bankers",
      "os-dl-request"
     ],
     "figAt": {
      "os-dl-bankers": 6,
      "os-dl-request": 7
     },
     "figH": {
      "os-dl-bankers": "Banker's safety algorithm on the lecture's snapshot, step by step",
      "os-dl-request": "Try the resource-request algorithm: pick a process and a request"
     }
    },
    {
     "h": "Deadlock detection",
     "pts": [
      "Allow the system to enter a deadlock state, then run a <b>detection algorithm</b> and a <b>recovery scheme</b>.",
      "<b>Single instance of each resource type</b>: maintain a <b>wait-for graph</b> (nodes are processes; Pi → Pj if Pi waits for Pj; obtained from the RAG by collapsing resource nodes). Periodically search for a cycle: <b>a cycle means a deadlock exists</b>. Cycle detection costs <b>O(n²)</b> operations for n vertices.",
      "<b>Several instances</b>: use Available [m], Allocation [n×m] and <b>Request</b> [n×m] (current requests). Same as the safety algorithm (Work: length m, Finish: length n) with two differences: Finish[i] starts true if Allocation_i = 0, and it uses <b>Request_i ≤ Work</b> instead of Need.",
      "At the end, if Finish[i] == false for some i, the system is <b>deadlocked</b>, and every Pi with Finish[i] == false is deadlocked.",
      "Example: A = 7, B = 2, C = 6; Available (0,0,0); Allocation P0 010, P1 200, P2 303, P3 211, P4 002; Request P0 000, P1 202, P2 000, P3 100, P4 002. Work: P0 → (0,1,0), P2 → (3,1,3), P3 → (5,2,4), P1 → (7,2,4), P4 → (7,2,6) → sequence <b>&lt;P0, P2, P3, P1, P4&gt;</b>, no deadlock.",
      "If P2 now requests one more C (Request P2 = 001): P0 can finish (Work = 0,1,0), but no other request can be met. <b>Deadlock exists, consisting of P1, P2, P3 and P4.</b>",
      "When and how often to invoke detection depends on how often deadlock is likely and how many processes must be rolled back (one per disjoint cycle). Invoking it arbitrarily may find many cycles and not tell which process \"caused\" the deadlock.",
      "Slide example (RAG → wait-for graph): RAG edges P1 → R1 → P2, P2 → R3 → P5, P2 → R4 → P3, P2 → R5, P3 → R5 → P4, P4 → R2 → P1. Collapsing the resource nodes gives the <b>wait-for graph</b>: <b>P1 → P2</b>; <b>P2 → P3, P4, P5</b>; <b>P3 → P4</b>; <b>P4 → P1</b>. It has the cycles P1 → P2 → P4 → P1 and P1 → P2 → P3 → P4 → P1, so <b>P1, P2, P3 and P4 are deadlocked</b>; P5 waits for nothing. (Single instance per resource, so a cycle = deadlock.)"
     ],
     "fig": [
      "os-dl-detect"
     ],
     "figAt": {
      "os-dl-detect": 5
     },
     "figH": {
      "os-dl-detect": "The detection algorithm on the notes' example, before and after P2 asks for one more C"
     }
    },
    {
     "h": "Recovery from deadlock",
     "pts": [
      "<b>Process termination</b>: abort <b>all</b> deadlocked processes, or abort <b>one process at a time</b> until the cycle is eliminated.",
      "Order of abortion considers: (1) priority of the process; (2) how long it has computed and how much longer to completion; (3) resources it has used; (4) resources it needs to complete; (5) how many processes will need to be terminated; (6) whether it is interactive or batch.",
      "<b>Resource preemption</b>: <b>selecting a victim</b> (minimize cost); <b>rollback</b> (return to some safe state and restart the process from there); <b>starvation</b> (the same process may always be picked as victim, so include the number of rollbacks in the cost factor)."
     ]
    }
   ],
   "cards": [
    [
     "4 necessary conditions for deadlock",
     "Mutual exclusion, hold and wait, no preemption, circular wait (all simultaneously)."
    ],
    [
     "Resource usage sequence",
     "Request, use, release."
    ],
    [
     "Request edge vs assignment edge",
     "Request: Pi → Rj. Assignment: Rj → Pi."
    ],
    [
     "RAG with no cycle",
     "No deadlock."
    ],
    [
     "RAG cycle, single instance per type",
     "Deadlock."
    ],
    [
     "RAG cycle, multiple instances",
     "Possibility of deadlock."
    ],
    [
     "3 ways to handle deadlocks",
     "Prevent/avoid; detect and recover; ignore (most OSs incl. UNIX)."
    ],
    [
     "Preventing circular wait",
     "Total ordering of resource types; request in increasing order."
    ],
    [
     "Drawbacks of preventing hold-and-wait",
     "Low resource utilization; starvation possible."
    ],
    [
     "Safe state",
     "A sequence of all processes exists in which each one's needs can be met by available + resources released by earlier ones."
    ],
    [
     "Safe vs unsafe",
     "Safe → no deadlock. Unsafe → possibility of deadlock."
    ],
    [
     "Need matrix",
     "Need = Max − Allocation."
    ],
    [
     "Banker's algorithm used for",
     "Avoidance with multiple instances per resource type."
    ],
    [
     "Wait-for graph",
     "Nodes = processes; Pi → Pj if Pi waits for Pj; a cycle means deadlock (single instances)."
    ],
    [
     "Detection algorithm differences vs safety",
     "Uses Request instead of Need; Finish[i] starts true if Allocation_i = 0."
    ],
    [
     "Resource-preemption recovery issues",
     "Selecting a victim, rollback, starvation."
    ],
    [
     "Lecture banker's safe sequence",
     "<P1, P3, P4, P0, P2>."
    ]
   ],
   "qa": [
    [
     "What are the four necessary conditions for deadlock?",
     "Mutual exclusion: only one process at a time can use a resource. Hold and wait: a process holding at least one resource waits for more held by others. No preemption: resources are released only voluntarily after the task completes. Circular wait: a set {P0…Pn} where each waits for a resource held by the next and Pn waits for P0. All four must hold simultaneously."
    ],
    [
     "How can deadlock be prevented?",
     "Make sure one of the four conditions can never hold. Mutual exclusion: use sharable resources where possible (read-only files), though it must hold for non-sharable ones. Hold and wait: request all resources before starting, or only when holding none (low utilization, starvation). No preemption: a process that cannot get a new resource releases all the resources it holds. Circular wait: impose a total order on resource types and request in increasing order (e.g. tape = 1, disk = 5, printer = 12)."
    ],
    [
     "Consider the lecture snapshot (A=10, B=5, C=7; Available 3 3 2). Find Need and decide if the system is safe.",
     "Need = Max − Allocation: P0 7 4 3, P1 1 2 2, P2 6 0 0, P3 0 1 1, P4 4 3 1. Work 332 → P1 (532) → P3 (743) → P4 (745) → P0 (755) → P2 (10 5 7). All finish, so the system is safe with sequence <P1, P3, P4, P0, P2>."
    ],
    [
     "Differentiate between deadlock prevention, avoidance and detection.",
     "Prevention constrains how requests are made so that one of the four conditions can never hold; it is static and may waste resources. Avoidance uses a priori maximum claims and grants a request only if the resulting state is safe (banker's algorithm or RAG with claim edges). Detection lets deadlocks happen, periodically runs a wait-for-graph or detection algorithm, and then recovers by termination or resource preemption."
    ],
    [
     "How can a system recover from deadlock?",
     "Process termination: abort all deadlocked processes, or abort one at a time until the cycle is broken, chosen by priority, time computed and remaining, resources used and needed, number of processes, and interactive vs batch. Resource preemption: select a minimum-cost victim, roll it back to a safe state and restart it, and avoid starvation by counting rollbacks in the cost."
    ]
   ],
   "quiz": [
    {
     "q": "Which is NOT one of the four necessary conditions for deadlock?",
     "o": [
      [
       "Mutual exclusion",
       "Mutual exclusion is one of the four conditions: only one process at a time can use a resource (Topic 6, Deadlock Characterization)."
      ],
      [
       "Hold and wait",
       "Hold and wait is one of the four conditions: a process holding at least one resource waits for resources held by others (Topic 6)."
      ],
      [
       "Preemption",
       "Correct choice. The condition is NO preemption."
      ],
      [
       "Circular wait",
       "Circular wait is one of the four conditions: P0 waits for P1, P1 for P2, …, Pn for P0 (Topic 6)."
      ]
     ],
     "a": 2
    },
    {
     "q": "A resource-allocation graph contains a cycle and every resource type has exactly one instance. Then:",
     "o": [
      [
       "There is no deadlock",
       "A cycle with only one instance per resource type means every process in the cycle waits for a resource the next one holds, so there is a deadlock (Topic 6, Basic Facts)."
      ],
      [
       "There is a deadlock",
       "Correct. The lecture's rule: if the graph contains a cycle and there is only one instance per resource type, then there is a deadlock (Topic 6, Resource-Allocation Graph)."
      ],
      [
       "There is only a possibility of deadlock",
       "\"Only a possibility\" applies when resource types have several instances; with one instance each, a cycle means a deadlock for certain (Topic 6)."
      ],
      [
       "The system is in a safe state",
       "A safe state guarantees no deadlock, but a cycle with single-instance resources is an actual deadlock (Topic 6)."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the banker's algorithm, Need[i,j] =",
     "o": [
      [
       "Max[i,j] + Allocation[i,j]",
       "Adding Allocation to Max overcounts; Need is what a process may still request, so Allocation is subtracted: Need = Max − Allocation (Topic 6, Banker's Algorithm)."
      ],
      [
       "Max[i,j] − Allocation[i,j]",
       "Correct. Need[i,j] is how many more instances of Rj process Pi may request: its maximum demand minus what it already holds, Max[i,j] − Allocation[i,j] (Topic 6, Banker's Algorithm)."
      ],
      [
       "Available[j] − Allocation[i,j]",
       "Available is the free pool for the whole system; it is compared with Need, not used to define it. Need = Max − Allocation (Topic 6)."
      ],
      [
       "Allocation[i,j] − Max[i,j]",
       "This is the subtraction reversed; since Allocation ≤ Max it gives zero or negative values. Need = Max − Allocation (Topic 6)."
      ]
     ],
     "a": 1
    },
    {
     "q": "For the lecture snapshot (Available 3 3 2), which process can run first in the safety algorithm?",
     "o": [
      [
       "P0 (need 7 4 3)",
       "P0 needs 7 of A but only 3 are available (7 &gt; 3), so it cannot run first; it finishes near the end of the safe sequence &lt;P1, P3, P4, P0, P2&gt; (Topic 6)."
      ],
      [
       "P1 (need 1 2 2)",
       "Correct. The safety check needs Need ≤ Work: (1, 2, 2) ≤ (3, 3, 2) for every resource, so P1 runs first, as in the safe sequence &lt;P1, P3, P4, P0, P2&gt; (Topic 6, Banker's example)."
      ],
      [
       "P2 (need 6 0 0)",
       "P2 needs 6 of A but only 3 are available (6 &gt; 3), so it must wait; it is the last process in the safe sequence (Topic 6)."
      ],
      [
       "P4 (need 4 3 1)",
       "P4 needs 4 of A but only 3 are available (4 &gt; 3); it can run only after P1 and P3 release their resources (Topic 6)."
      ]
     ],
     "a": 1
    },
    {
     "q": "If a system is in an unsafe state:",
     "o": [
      [
       "It is deadlocked",
       "Unsafe means deadlock is possible, not certain."
      ],
      [
       "Deadlock is possible",
       "Correct. The lecture says: if a system is in a safe state, no deadlocks; if it is in an unsafe state, there is a possibility of deadlock (Topic 6, Safe State)."
      ],
      [
       "Deadlock is impossible",
       "\"Deadlock is impossible\" describes a safe state; an unsafe state is the one where deadlock becomes possible (Topic 6)."
      ],
      [
       "All processes must be aborted",
       "No processes need to be aborted: unsafe only means deadlock could happen; avoidance simply makes processes wait so the system stays safe (Topic 6)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Requiring each process to request resources in increasing order of enumeration prevents:",
     "o": [
      [
       "Mutual exclusion",
       "Mutual exclusion cannot be removed by ordering; it is dropped only for sharable resources such as read-only files (Topic 6, Deadlock Prevention)."
      ],
      [
       "Hold and wait",
       "Hold and wait is prevented by requesting all resources before starting, or only when holding none, not by an ordering of resource types (Topic 6)."
      ],
      [
       "No preemption",
       "No preemption is prevented by releasing all held resources when a request cannot be met, not by resource ordering (Topic 6)."
      ],
      [
       "Circular wait",
       "Correct. Imposing a total ordering of resource types and requesting them in increasing order makes a cycle of waits impossible, so circular wait is prevented (Topic 6, Deadlock Prevention)."
      ]
     ],
     "a": 3
    },
    {
     "q": "Most operating systems, including UNIX, handle deadlocks by:",
     "o": [
      [
       "Prevention",
       "Prevention restrains how requests are made and lowers resource utilization; the lecture says most systems, including UNIX, simply ignore deadlocks (Topic 6)."
      ],
      [
       "Avoidance with the banker's algorithm",
       "Avoidance needs each process's maximum demand in advance and a safety check on every request, too costly for general OSs; UNIX ignores the problem (Topic 6)."
      ],
      [
       "Ignoring the problem",
       "Correct. The lecture lists \"ignore the problem and pretend that deadlocks never occur in the system\" as used by most operating systems, including UNIX (Topic 6, Methods for Handling Deadlocks)."
      ],
      [
       "Detection every millisecond",
       "Running detection every millisecond would waste huge CPU time; detection is run occasionally, and most OSs (UNIX) just ignore deadlocks (Topic 6)."
      ]
     ],
     "a": 2
    },
    {
     "q": "With a single instance of each resource type, deadlock detection uses:",
     "o": [
      [
       "The banker's algorithm",
       "That is for avoidance with multiple instances."
      ],
      [
       "A wait-for graph",
       "Correct. A cycle means deadlock; detection costs O(n²)."
      ],
      [
       "A page table",
       "A page table maps pages to frames in memory management (Topic 4); it has nothing to do with which process waits for which (Topic 6)."
      ],
      [
       "The Need matrix",
       "The Need matrix belongs to the banker's algorithm for multiple instances; with single instances detection uses a wait-for graph (Topic 6)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Requiring a process to be allocated all its resources before it begins execution prevents hold-and-wait. Its drawbacks are:",
     "o": [
      [
       "Low resource utilization and possible starvation",
       "Correct. The slide lists the drawbacks of this hold-and-wait prevention: low resource utilization (resources are held long before use) and possible starvation (Topic 6, Deadlock Prevention)."
      ],
      [
       "Circular wait and race conditions",
       "Circular wait is a separate deadlock condition, and race conditions come from unsynchronized shared data; the listed drawbacks are low utilization and starvation (Topic 6)."
      ],
      [
       "External fragmentation",
       "External fragmentation is a memory-allocation problem (Topic 4), not a cost of requesting all resources at the start (Topic 6)."
      ],
      [
       "None",
       "There are drawbacks: the lecture names low resource utilization and possible starvation (Topic 6)."
      ]
     ],
     "a": 0
    },
    {
     "q": "In the detection algorithm, Finish[i] is initialized to true when:",
     "o": [
      [
       "Request_i = 0",
       "The initialization test is on Allocation, not Request: Finish[i] = true if Allocation_i = 0; Request_i ≤ Work is checked later in the loop (Topic 6, Detection Algorithm)."
      ],
      [
       "Allocation_i = 0",
       "Correct. A process holding nothing cannot be part of a deadlock."
      ],
      [
       "Need_i ≤ Available",
       "Need ≤ Available is the banker's safety test; the detection algorithm compares Request_i ≤ Work inside the loop, not at initialization (Topic 6)."
      ],
      [
       "Always",
       "Finish[i] cannot always start true, or nothing would ever be found deadlocked; it starts false for every process with Allocation_i ≠ 0 (Topic 6)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is NOT an issue in recovery by resource preemption?",
     "o": [
      [
       "Selecting a victim",
       "Selecting a victim to minimize cost is one of the three issues the lecture lists for recovery by resource preemption (Topic 6)."
      ],
      [
       "Rollback",
       "Rollback, returning the process to some safe state and restarting it, is one of the listed preemption issues (Topic 6)."
      ],
      [
       "Starvation",
       "Starvation is a listed issue: the same process may always be picked as the victim, so the number of rollbacks goes into the cost (Topic 6)."
      ],
      [
       "Compaction",
       "Correct choice. Compaction is a memory-management concept."
      ]
     ],
     "a": 3
    }
   ]
  },
  {
   "n": 7,
   "title": "File-System",
   "notes": [
    {
     "h": "File concept, attributes and operations",
     "pts": [
      "A file is a <b>contiguous logical address space</b>. Types: <b>data</b> (numeric, character, binary) and <b>program</b>. Contents are defined by the file's creator (text file, source file, executable file…).",
      "<b>Attributes</b>: <b>Name</b> (the only information kept in human-readable form); <b>Identifier</b> (unique tag/number within the file system); <b>Type</b>; <b>Location</b> (pointer to the file's location on the device); <b>Size</b>; <b>Protection</b> (who can read, write, execute); <b>Time, date and user identification</b> (for protection, security and usage monitoring). Extended attributes include file checksum.",
      "Information about files is kept in the <b>directory structure</b>, which is maintained on the disk.",
      "<b>Operations</b>: create; write (at the write pointer); read (at the read pointer); reposition within the file (<b>seek</b>); delete; truncate; <b>open(Fi)</b>: search the directory on disk for entry Fi and move its content to memory; <b>close(Fi)</b>: move the content of entry Fi in memory back to the directory on disk.",
      "<b>Map of the chapter</b> (slide 1, useful to open an essay): <b>File-System Interface</b> = file concept, access methods, directory structure, file sharing, protection. <b>File-System Implementation</b> = file-system structure, directory implementation, allocation methods.",
      "Slide 4 example: a file's <b>Properties</b> window in Windows shows these attributes: type, location, size (and size on disk), created / modified / accessed times, and flags such as read-only and hidden."
     ],
     "fig": [
      "os-file-open"
     ],
     "figAt": {
      "os-file-open": 3
     },
     "figH": {
      "os-file-open": "File operations: how open and close move the directory entry between disk and memory"
     }
    },
    {
     "h": "Open files, file types and file structure",
     "pts": [
      "Data needed to manage open files: <b>open-file table</b> (tracks open files); <b>file pointer</b> (last read/write location, per process); <b>file-open count</b> (number of times the file is open, so its entry can be removed when the last process closes it); <b>access rights</b> (per-process access-mode information).",
      "File types (name.extension), with the slide's <i>function</i> column: <b>executable</b> (exe, com, bin or none: ready-to-run machine-language program); <b>object</b> (obj, o: compiled, machine language, not linked); <b>source code</b> (c, cc, java, pas, asm, a: source code in various languages); <b>batch</b> (bat, sh: commands to the command interpreter); <b>text</b> (txt, doc: textual data, documents); <b>word processor</b> (wp, tex, rtf, doc: various word-processor formats); <b>library</b> (lib, a, so, dll: libraries of routines for programmers); <b>print or view</b> (ps, pdf, jpg: ASCII or binary file in a format for printing or viewing); <b>archive</b> (arc, zip, tar: related files grouped into one file, sometimes compressed, for archiving or storage); <b>multimedia</b> (mpeg, mov, rm, mp3, avi: binary file containing audio or A/V information).",
      "<b>File structure</b>: none (sequence of words or bytes); simple record structure (lines, fixed length, variable length); complex structures (formatted document, relocatable load file). Decided by the <b>operating system</b> or the <b>program</b>.",
      "<b>Open-file locking</b> (review question 3; no content slide covers it, so this is from the textbook): some OSs and network file systems let a process <b>lock</b> an open file (or a region of it) to restrict access by other processes at the same time, which prevents corruption when two programs write the same place. A <b>shared lock</b> lets several processes acquire it together (like a reader lock: many can read); an <b>exclusive lock</b> can be held by only one process (like a writer lock). Others must wait until the lock is released. <b>Mandatory</b> locking: the OS enforces the lock on every access (Windows). <b>Advisory</b> locking: processes must check the lock themselves; the OS doesn't stop them (UNIX)."
     ],
     "fig": [
      "os-open-count"
     ],
     "figAt": {
      "os-open-count": 0
     },
     "figH": {
      "os-open-count": "Open files: the open-file table, the file-open count and each process's file pointer"
     }
    },
    {
     "h": "Access methods",
     "pts": [
      "<b>Sequential access</b> (tape model: beginning, current position, end): read next, write next, reset, no read after last write (rewrite). In the slide's figure, <b>read or write</b> moves the current position forward, and <b>rewind</b> (reset) moves it back to the beginning.",
      "<b>Direct access</b>: the file is fixed-length logical records: read n, write n, position to n, read next, write next, rewrite n, where <b>n = relative block number</b>. Relative block numbers let the OS decide where the file is placed.",
      "Simulating sequential access on a direct-access file with a current position <b>cp</b>: reset → cp = 0; read next → read cp; cp = cp + 1; write next → write cp; cp = cp + 1."
     ],
     "fig": [
      "os-access-methods"
     ],
     "figAt": {
      "os-access-methods": 2
     },
     "figH": {
      "os-access-methods": "Access methods: sequential, direct, and sequential simulated on direct access"
     }
    },
    {
     "h": "Directory structure",
     "pts": [
      "A directory is a collection of nodes containing information about all files. <b>Both the directory structure and the files reside on disk.</b>",
      "Operations: search for a file, create a file, delete a file, list a directory, rename a file, <b>traverse the file system</b> (access every directory and every file within a directory structure).",
      "Organization goals: <b>Efficiency</b> (locate a file quickly); <b>Naming</b> (convenient to users: two users can use the same name for different files, and one file can have several names); <b>Grouping</b> (logical grouping by properties, e.g. all Java programs, all games).",
      "<b>Tree-structured</b>: efficient searching, grouping capability, a current (working) directory (e.g. <code>cd /spell/mail/prog</code>, then <code>type list</code> uses the relative name list, i.e. /spell/mail/prog/list); absolute or relative path names; new files and subdirectories are created in the current directory (<code>rm &lt;file-name&gt;</code>, <code>mkdir &lt;dir-name&gt;</code>; e.g. in /mail: <code>mkdir count</code>). Deleting \"mail\" deletes the entire subtree rooted at mail.",
      "Terms: in the <b>two-level directory</b>, each user has a <b>UFD (user file directory)</b>, and all UFDs hang under the <b>MFD (master file directory)</b>. Single-level: one directory for all users → <b>naming problem</b> (all names unique) and <b>grouping problem</b>. Two-level: separate directory per user → same name for different users, efficient searching, no grouping capability; files are named by a <b>path name</b>."
     ],
     "table": [
      [
       "",
       "Single-level directory",
       "Two-level directory"
      ],
      [
       "Structure",
       "One directory for all users",
       "A separate directory (UFD) for each user under a master directory"
      ],
      [
       "Naming",
       "<b>Naming problem</b>: all files must have unique names",
       "Different users can have the same file name; files are addressed by <b>path name</b> (user/file)"
      ],
      [
       "Grouping",
       "<b>No grouping</b> of files",
       "Still <b>no grouping capability</b> within a user"
      ],
      [
       "Search",
       "Slow as files grow",
       "<b>Efficient searching</b>"
      ]
     ],
     "fig": [
      "os-dir-structures"
     ],
     "figAt": {
      "os-dir-structures": 3
     },
     "figH": {
      "os-dir-structures": "Directory structures: single-level, two-level and tree"
     }
    },
    {
     "h": "File sharing and protection",
     "pts": [
      "Sharing on multi-user systems is desirable and may be done through a <b>protection scheme</b>. On distributed systems files are shared across a network; <b>NFS (Network File System)</b> is a common distributed file-sharing method.",
      "<b>User IDs</b> identify users, allowing per-user permissions; <b>group IDs</b> put users in groups with group access rights. Each file or directory has an <b>owner</b> and a <b>group</b>.",
      "The owner/creator controls <b>what can be done and by whom</b>. Types of access: <b>read, write, execute, append, delete, list</b>.",
      "UNIX/Linux: modes read, write, execute for 3 classes: <b>owner</b>, <b>group</b>, <b>public</b>. Example: owner 7 = RWX 111, group 6 = RW- 110, public 1 = --X 001 → <code>chmod 761 game</code>. Ask the manager to create a group (e.g. G), add users, then set the file's access. Windows uses access-control lists (full control, modify, read &amp; execute, read, write). In the slide's Windows 7 screen, each <b>user or group</b> (e.g. SYSTEM, Administrators, Guest) has its own entry, and each permission (including <b>special permissions</b>) is set to <b>Allow</b> or <b>Deny</b>."
     ],
     "fig": [
      "os-chmod"
     ],
     "figAt": {
      "os-chmod": 3
     },
     "figH": {
      "os-chmod": "UNIX/Linux protection: read, write and execute for owner, group and public (chmod 761)"
     }
    },
    {
     "h": "File-system implementation: structure and directory implementation",
     "pts": [
      "A <b>file</b> is a logical storage unit, a collection of related information. The file system resides on secondary storage (disks); it provides the user interface to storage (mapping logical to physical) and efficient, convenient access (store, locate, retrieve).",
      "Disks provide in-place rewrite and random access; I/O is performed in <b>blocks of sectors</b> (usually 512 bytes).",
      "<b>File control block (FCB)</b>: storage structure holding information about a file. The <b>device driver</b> controls the physical device.",
      "<b>Linear list</b> of file names with pointers to data blocks: simple to program but time-consuming (linear search); could keep it sorted via a linked list or a B+ tree.",
      "<b>Hash table</b>: linear list + hash structure → decreases directory search time; <b>collisions</b> (two names hash to the same location); only good if entries are fixed size, or use the chained-overflow method."
     ],
     "fig": [
      "os-dir-impl"
     ],
     "figAt": {
      "os-dir-impl": 4
     },
     "figH": {
      "os-dir-impl": "Directory implementation: searching a linear list versus a hash table"
     }
    },
    {
     "h": "Allocation methods: contiguous, linked, FAT, indexed",
     "pts": [
      "An allocation method is how disk blocks are allocated for files: <b>contiguous, linked, indexed</b>.",
      "<b>Contiguous</b>: each file occupies a set of contiguous blocks. Best performance in most cases; simple, since only the <b>starting block and length</b> are needed (directory example: count 0/2, tr 14/3, mail 19/6, list 28/4, f 6/2). Problems: finding space, knowing the file size in advance, <b>external fragmentation</b>, need for compaction (off-line or on-line).",
      "<b>Linked</b>: each file is a linked list of blocks scattered anywhere on the disk; each block has a pointer to the next; the file ends at a null pointer; the <b>free-space management system is called when a new block is needed</b>; the directory holds start and end (e.g. jeep: start 9, end 25, chain 9 → 16 → 1 → 10 → 25). <b>Advantages</b>: no external fragmentation, no compaction, no need to declare the size at creation. <b>Disadvantages</b>: reliability (pointers lost or damaged); locating a block can take many I/Os and seeks (no efficient direct access); space is needed for pointers.",
      "<b>FAT (File-Allocation Table)</b>: a variation of linked allocation that keeps the links in a table at the start of the volume. The directory entry \"test\" holds start block 217; FAT[217] = 618, FAT[618] = 339, and 339 is the <b>last block</b>: its entry is the end-of-file mark (blank on the slide; we write it as −1, like the −1 that ends jeep's chain). The \"−1\" at the bottom of the slide's figure is part of the row label <b>no. of disk blocks − 1</b>: the FAT has one entry per disk block, numbered 0 … (no. of disk blocks − 1).",
      "<b>Indexed</b>: each file has its own <b>index block(s)</b> of pointers to its data blocks (e.g. jeep's index block 19 lists 9, 16, 1, 10, 25, −1…). Supports <b>random (direct) access</b> and dynamic access <b>without external fragmentation</b>, but has the <b>overhead of the index block</b>. A file of max 256 KB with 512-byte blocks → 512 blocks → only <b>1 index block</b> is needed. (The slide says bytes; the textbook counts in <b>words</b>: 512 one-word pointers fill one 512-word block.) For a file of <b>unbounded length</b> (block size of 512 words) use a <b>linked scheme</b> (link blocks of the index table, no size limit)."
     ],
     "table": [
      [
       "",
       "Contiguous",
       "Linked",
       "Indexed"
      ],
      [
       "Directory keeps",
       "Start block + length",
       "Start (and end) block",
       "Index block address"
      ],
      [
       "Direct access",
       "Fast",
       "Poor (follow the chain)",
       "Yes, via the index"
      ],
      [
       "External fragmentation",
       "Yes (needs compaction)",
       "No",
       "No"
      ],
      [
       "Size known at creation?",
       "Needed",
       "Not needed",
       "Not needed"
      ],
      [
       "Overhead",
       "None",
       "Pointer in every block; reliability risk",
       "Index block per file"
      ]
     ],
     "fig": [
      "os-fat",
      "os-alloc-methods"
     ],
     "figAt": {
      "os-fat": 3,
      "os-alloc-methods": 4
     },
     "figH": {
      "os-fat": "FAT: following the file test through the File-Allocation Table",
      "os-alloc-methods": "Allocation methods: contiguous, linked and indexed on the same disk"
     }
    }
   ],
   "cards": [
    [
     "File",
     "A contiguous logical address space; a named collection of related information on secondary storage."
    ],
    [
     "7 file attributes",
     "Name, identifier, type, location, size, protection, time/date/user identification."
    ],
    [
     "Only attribute in human-readable form",
     "Name."
    ],
    [
     "open(Fi) / close(Fi)",
     "Open: search the directory and move entry Fi to memory. Close: move it back to the directory on disk."
    ],
    [
     "Open-file data",
     "Open-file table, file pointer, file-open count, access rights."
    ],
    [
     "Sequential vs direct access",
     "Sequential: read/write next, reset. Direct: read n / write n by relative block number."
    ],
    [
     "Directory organization goals",
     "Efficiency, naming, grouping."
    ],
    [
     "Single-level directory problems",
     "Naming problem (unique names) and grouping problem."
    ],
    [
     "Two-level directory",
     "Separate directory per user; same names allowed; efficient search; no grouping."
    ],
    [
     "chmod 761 game",
     "Owner RWX (7), group RW (6), public X (1)."
    ],
    [
     "Types of access",
     "Read, write, execute, append, delete, list."
    ],
    [
     "File control block",
     "Storage structure with information about a file."
    ],
    [
     "Hash-table directory issue",
     "Collisions; needs fixed-size entries or chained overflow."
    ],
    [
     "3 allocation methods",
     "Contiguous, linked, indexed."
    ],
    [
     "Contiguous allocation problem",
     "External fragmentation; must know file size; finding space."
    ],
    [
     "Linked allocation pros/cons",
     "+ no external fragmentation, no size needed. − reliability, slow access, pointer space."
    ],
    [
     "FAT",
     "Linked allocation with the next-block links kept in a table (−1 = end of file)."
    ],
    [
     "Indexed allocation",
     "Each file has an index block of pointers; random access, no external fragmentation, index overhead."
    ]
   ],
   "qa": [
    [
     "State the file attributes.",
     "Name (the only human-readable information), identifier (unique number within the file system), type, location (pointer to the device location), size, protection (who can read, write or execute), and time, date and user identification (for protection, security and usage monitoring). They are kept in the directory structure on disk."
    ],
    [
     "State the file operations.",
     "Create, write (at the write pointer), read (at the read pointer), reposition within the file (seek), delete, truncate, open(Fi) (search the directory on disk and move the entry to memory) and close(Fi) (move the entry back to the directory on disk)."
    ],
    [
     "Differentiate between single-level and two-level directories.",
     "Single-level: one directory for all users. It is simple, but it has a naming problem (all file names must be unique) and a grouping problem. Two-level: a separate directory per user. Different users can use the same file name (a path name identifies the file) and searching is efficient, but there is still no grouping capability."
    ],
    [
     "Describe the file allocation methods (linked and indexed).",
     "Linked: each file is a linked list of disk blocks that may be scattered anywhere. Each block points to the next, the directory holds the first (and last) block, and the file ends at a null pointer. It has no external fragmentation, needs no compaction and no declared size, but it is unreliable if a pointer is lost, direct access is slow (many I/Os and seeks), and pointers take space. FAT is a variant with the links kept in a table. Indexed: each file has its own index block holding pointers to all its data blocks, and the directory points to the index block. It supports random access with no external fragmentation, but each file has index-block overhead. Large files use a linked scheme of index blocks."
    ],
    [
     "Describe contiguous allocation.",
     "Each file occupies a set of contiguous disk blocks, and the directory stores only the starting block and the length. It is simple and gives the best performance (fast sequential and direct access). Its problems are finding space for a new file, knowing the file size in advance, and external fragmentation, which requires off-line or on-line compaction."
    ],
    [
     "Describe the open-file locking.",
     "Some OSs and network file systems let a process lock an open file (or a region of it) so other processes cannot access it at the same time, which prevents corruption when two programs write the same place. A shared lock can be held by several processes together (like a reader lock); an exclusive lock by only one (like a writer lock). Others wait until the lock is released. Mandatory locking: the OS enforces it on every access (Windows). Advisory locking: processes must check it themselves (UNIX). (Topic 7 review question 3; no content slide covers it, so this is from the textbook.)",
     "Topic 7 review question"
    ],
    [
     "What are the file access methods?",
     "Sequential access (tape model): read next, write next, reset, no read after last write (rewrite); read or write moves the current position forward and rewind goes back to the beginning. Direct access: the file is fixed-length logical records: read n, write n, position to n, read next, write next, rewrite n, where n is the relative block number. Sequential access can be simulated on direct access with a current position cp: reset → cp = 0; read next → read cp, cp = cp + 1; write next → write cp, cp = cp + 1.",
     "Topic 7 review question"
    ]
   ],
   "quiz": [
    {
     "q": "Which file attribute is the only information kept in human-readable form?",
     "o": [
      [
       "Identifier",
       "The identifier is a unique tag (a number) that identifies the file inside the file system, so it is not in human-readable form (Topic 7, File Attributes)."
      ],
      [
       "Name",
       "Correct. The lecture's list of file attributes says the name is the only information kept in human-readable form; the identifier, location, etc. are for the system (Topic 7, File Attributes)."
      ],
      [
       "Location",
       "The location is a pointer to where the file is on the device, meant for the system, not a human-readable label (Topic 7)."
      ],
      [
       "Protection",
       "Protection is access-control information (who can read, write, execute), not the human-readable attribute; that is the name (Topic 7)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which allocation method suffers from external fragmentation?",
     "o": [
      [
       "Contiguous",
       "Correct. Files need runs of consecutive blocks."
      ],
      [
       "Linked",
       "Linked allocation has no external fragmentation: each block points to the next, so any free block anywhere on disk can be used (Topic 7, Linked Allocation)."
      ],
      [
       "Indexed",
       "Indexed allocation gives dynamic access without external fragmentation; its cost is the index-block overhead (Topic 7, Indexed Allocation)."
      ],
      [
       "FAT",
       "FAT is a variant of linked allocation (the next-block links live in a table), so blocks can be scattered and there is no external fragmentation (Topic 7)."
      ]
     ],
     "a": 0
    },
    {
     "q": "In linked allocation, the main disadvantages are:",
     "o": [
      [
       "External fragmentation and compaction",
       "Those are contiguous allocation's problems; the lecture lists \"no external fragmentation, no compaction\" as advantages of linked allocation (Topic 7)."
      ],
      [
       "Reliability (lost pointers), slow block location, and pointer space",
       "Correct. The slide lists linked allocation's disadvantages: pointers may be lost or damaged, locating a block can take many I/Os and seeks, and space is needed for pointers (Topic 7, Linked Allocation)."
      ],
      [
       "The file size must be declared at creation",
       "Declaring the size up front is contiguous allocation's problem; linked allocation lists \"no need to declare file size at creation\" as an advantage (Topic 7)."
      ],
      [
       "The index block overhead",
       "The overhead of an index block is the cost of indexed allocation; linked allocation keeps a pointer inside each data block instead (Topic 7)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The FAT entry for block 339 is −1. This means:",
     "o": [
      [
       "Block 339 is free",
       "A free block is marked 0 in the FAT; −1 is the end-of-file marker, so block 339 is the file's last block (Topic 7, File-Allocation Table)."
      ],
      [
       "Block 339 is the last block of the file",
       "Correct. Each FAT entry holds the next block of the file; the chain from the start block (217 in the example) ends at an entry of −1, so block 339 is the last block (Topic 7, File-Allocation Table)."
      ],
      [
       "Block 339 is bad",
       "−1 does not mark a bad block; it is the end-of-file marker at the end of the chain 217 → 618 → 339 (the slide leaves 339's entry blank and we write the end mark as −1; the \"−1\" printed under the FAT belongs to the label \"no. of disk blocks − 1\") (Topic 7)."
      ],
      [
       "The file starts at 339",
       "The start is in the directory entry (217 in the example)."
      ]
     ],
     "a": 1
    },
    {
     "q": "chmod 761 game gives the group:",
     "o": [
      [
       "Read, write, execute",
       "Read, write, execute is 7 = 111, the owner's digit in 761; the group digit is 6 (Topic 7, Access Lists and Groups)."
      ],
      [
       "Read and write",
       "Correct. The digits are owner, group, public; the group digit 6 = 110 in binary = RW-, so the group may read and write but not execute (Topic 7, Access Lists and Groups)."
      ],
      [
       "Execute only",
       "Execute only is 1 = 001, the public (others) digit in 761; the group digit is 6 = RW- (Topic 7)."
      ],
      [
       "No access",
       "No access would be 0 = 000, and no digit in 761 is 0; the group gets 6 = 110 = read and write (Topic 7)."
      ]
     ],
     "a": 1
    },
    {
     "q": "A single-level directory has which problems?",
     "o": [
      [
       "Naming and grouping",
       "Correct. With one directory for all users, all files must have unique names (naming problem) and there is no logical grouping of files (grouping problem) (Topic 7, Single-Level Directory)."
      ],
      [
       "Only slow searching",
       "The slide's two problems are naming (all names unique) and grouping (no logical groups); search speed is not one of them (Topic 7)."
      ],
      [
       "External fragmentation",
       "External fragmentation is a disk-allocation issue (contiguous allocation), not a directory-structure problem (Topic 7)."
      ],
      [
       "Path names are too long",
       "A single-level directory has no path names at all; path names come with two-level and tree-structured directories (Topic 7)."
      ]
     ],
     "a": 0
    },
    {
     "q": "A hash-table directory implementation mainly:",
     "o": [
      [
       "Increases search time",
       "It is the opposite: hashing the file name finds the entry directly, which decreases directory search time compared with a linear list (Topic 7, Directory Implementation)."
      ],
      [
       "Decreases directory search time but must handle collisions",
       "Correct. A hash table on top of the linear list decreases directory search time, but must handle collisions, when two file names hash to the same location (Topic 7, Directory Implementation)."
      ],
      [
       "Eliminates the need for file names",
       "The hash table is computed from the file names, so names are still needed; it only speeds up finding them (Topic 7)."
      ],
      [
       "Requires contiguous allocation",
       "Directory implementation is independent of how data blocks are allocated; the entries just point to the data blocks (Topic 7)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which access method uses \"read n / write n\" where n is a relative block number?",
     "o": [
      [
       "Sequential",
       "Sequential access uses read next / write next / reset, moving through the file in order, not by a block number n (Topic 7, Access Methods)."
      ],
      [
       "Direct",
       "Correct. Direct access treats the file as fixed-length logical records with operations read n, write n and position to n, where n is a relative block number (Topic 7, Access Methods)."
      ],
      [
       "Indexed-sequential",
       "Indexed-sequential access is not in this lecture, which covers only sequential and direct access; read n / write n is direct access (Topic 7)."
      ],
      [
       "Linked",
       "Linked is a disk allocation method (each block points to the next), not a file access method (Topic 7)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which data is kept to manage open files?",
     "o": [
      [
       "Open-file table, file pointer, file-open count, access rights",
       "Correct. The lecture lists the data needed to manage open files: the open-file table, a per-process file pointer, the file-open count and per-process access rights (Topic 7, Open Files)."
      ],
      [
       "Page table and TLB",
       "The page table and TLB translate memory addresses (memory management, Topics 4–5); they are not used to track open files (Topic 7)."
      ],
      [
       "Segment table",
       "A segment table maps segments to memory for segmentation (Topic 4); open files are tracked in the open-file table (Topic 7)."
      ],
      [
       "Interrupt vector",
       "The interrupt vector holds interrupt service routine addresses (Topic 1); it has nothing to do with open files (Topic 7)."
      ]
     ],
     "a": 0
    },
    {
     "q": "Indexed allocation with 512-byte blocks for a file of at most 256 KB needs how many index blocks?",
     "o": [
      [
       "1",
       "Correct. 256 KB / 512 B = 512 data blocks, whose pointers fit in one index block (the slide's answer; the textbook counts the block size in words, so 512 one-word pointers fill one 512-word block)."
      ],
      [
       "2",
       "Two index blocks would be needed only if the 512 pointers did not fit in one; the lecture states only 1 index block is needed for 256 KB with 512-unit blocks (Topic 7)."
      ],
      [
       "512",
       "512 is the number of data blocks (256 KB ÷ 512 B); their 512 pointers all fit in a single index block (Topic 7)."
      ],
      [
       "256",
       "256 is the file size in KB, not a block count; the file has 512 data blocks, all indexed by one index block (Topic 7)."
      ]
     ],
     "a": 0
    }
   ]
  },
  {
   "n": 8,
   "title": "I/O Systems (Principles of I/O)",
   "notes": [
    {
     "h": "Overview and I/O hardware",
     "pts": [
      "I/O management is a <b>major component</b> of OS design and operation and an <b>important aspect of computer operation</b>: I/O devices vary greatly, there are various methods to control them, performance must be managed, and new device types appear frequently.",
      "<b>Common concepts</b>: devices interface with the computer through <b>signals</b> sent over a <b>port</b>, a <b>bus</b> and a <b>controller</b>. Ports, buses and device controllers connect devices. <b>Device drivers</b> encapsulate device details and present a uniform device-access interface to the I/O subsystem.",
      "Device categories: <b>storage, transmission, human-interface</b>.",
      "<b>Port</b>: connection point for a device. <b>Bus</b>: shared direct access (<b>PCI</b>, common in PCs and servers; PCI Express, PCIe; an <b>expansion bus</b> connects relatively slow devices such as keyboard and serial/parallel ports). <b>Controller (host adapter)</b>: electronics that operate the port, bus or device; sometimes integrated, sometimes a separate circuit board; contains a processor, microcode, private memory, bus controller, etc.",
      "Typical PC bus figure: processor + cache → bridge/memory controller → memory; PCI bus connects the graphics controller (monitor), SCSI controller, which drives its own <b>SCSI bus</b> of disks, the IDE disk controller (disks) and the expansion bus interface (keyboard, parallel and serial ports)."
     ],
     "fig": [
      "os-io-pc-bus"
     ],
     "figAt": {
      "os-io-pc-bus": 4
     },
     "figH": {
      "os-io-pc-bus": "A typical PC bus structure: how ports, buses and controllers connect the devices"
     }
    },
    {
     "h": "Device registers, addressing and polling",
     "pts": [
      "I/O instructions control devices. Devices have registers where the driver places commands, addresses and <b>data to write</b>, or <b>reads data</b> from them <b>after the command executes</b>: <b>data-in, data-out, status, control</b> registers (typically 1–4 bytes, or a FIFO buffer).",
      "Devices have addresses, used by <b>direct I/O instructions</b> or <b>memory-mapped I/O</b> (device data and command registers mapped into the processor address space, especially for large address spaces such as graphics).",
      "PC I/O port ranges (partial): 000–00F DMA controller; 020–021 interrupt controller; 040–043 timer; 200–20F game controller; 2F8–2FF serial port (secondary); 320–32F hard-disk controller; 378–37F parallel port; 3D0–3DF graphics controller; 3F0–3F7 diskette-drive controller; 3F8–3FF serial port (primary).",
      "<b>Polling (handshaking) for each byte</b>: (1) the host reads the <b>busy bit</b> from the status register until 0; (2) the host sets the read or write bit, and for a write copies the data into data-out; (3) the host sets <b>command-ready</b>; (4) the controller sets busy and executes the transfer; (5) the controller clears busy, error and command-ready when the transfer is done.",
      "Step 1 is a <b>busy-wait cycle</b>: reasonable if the device is fast, but <b>inefficient if the device is slow</b> (the CPU could switch to other tasks)."
     ],
     "fig": [
      "os-io-port-map",
      "os-io-polling"
     ],
     "figAt": {
      "os-io-port-map": 2,
      "os-io-polling": 4
     },
     "figH": {
      "os-io-port-map": "PC I/O port addresses: find which device an address belongs to",
      "os-io-polling": "Polling one byte: the five handshaking steps, with a fast and a slow device"
     }
    },
    {
     "h": "Interrupts",
     "pts": [
      "Sometimes it is more efficient for the controller to <b>notify the CPU</b> when the device is ready. Interrupts let a device notify the CPU of any event.",
      "The CPU has a wire, the <b>Interrupt Request Line (IRL)</b>, that it senses <b>after executing every instruction</b>. When a controller asserts a signal on it, the CPU performs a <b>state save</b> and jumps to the <b>interrupt-handler routine</b> at a fixed address.",
      "The interrupt handler determines the cause, performs the necessary processing, performs a <b>state restore</b>, and executes a return-from-interrupt instruction to return the CPU to its previous state.",
      "<b>Interrupt-driven I/O cycle</b>: 1 the device driver initiates I/O → 2 the I/O controller initiates I/O → 3 input ready, output complete or error: the controller generates an interrupt signal → 4 the CPU, checking between instructions, receives the interrupt and transfers control to the handler → 5 the handler processes the data and returns from interrupt → 6 the CPU <b>resumes processing of the interrupted task</b> → 7 back to step 1: the device driver initiates the next I/O. A dashed loop on the CPU side shows that the <b>CPU, while executing, checks for interrupts between instructions</b>. <b>Exam (review Q2)</b>: be able to <b>draw</b> it as two columns, <b>CPU</b> | <b>I/O controller</b>, with the 7 numbered arrows (see the drawing in this lecture's Q&A).",
      "<b>Intel Pentium event-vector table</b>: 0 divide error, 1 debug exception, 2 null interrupt, 3 breakpoint, 4 INTO-detected overflow, 5 bound range exception, 6 invalid opcode, 7 device not available, 8 double fault, 9 coprocessor segment overrun (reserved), 10 invalid task state segment, 11 segment not present, 12 stack fault, 13 general protection, 14 <b>page fault</b>, 15 reserved, 16 floating-point error, 17 alignment check, 18 machine check, 19–31 reserved, <b>32–255 maskable interrupts</b>."
     ],
     "fig": [
      "os-io-irq-cycle",
      "os-io-vectors"
     ],
     "figAt": {
      "os-io-irq-cycle": 3,
      "os-io-vectors": 4
     },
     "figH": {
      "os-io-irq-cycle": "The interrupt-driven I/O cycle, step by step",
      "os-io-vectors": "The Intel Pentium event-vector table: look up a vector number"
     }
    },
    {
     "h": "Direct Memory Access (DMA)",
     "pts": [
      "DMA avoids <b>programmed I/O</b> (one byte at a time) for large data movement. It requires a <b>DMA controller</b> and <b>bypasses the CPU</b> to transfer data directly between the I/O device and memory.",
      "The OS writes a <b>DMA command block</b> into memory: (1) source and destination addresses; (2) read or write mode; (3) count of bytes; (4) it writes the location of the command block to the DMA controller; (5) <b>bus mastering</b>: the DMA controller grabs the bus from the CPU (<b>cycle stealing</b>, but still much more efficient); (6) when done, it <b>interrupts</b> to signal completion.",
      "<b>Advantages of DMA</b>: the CPU is freed from byte-by-byte transfer and can do other work; only <b>one interrupt per block</b> instead of per byte; high-speed devices transfer at close to memory speed; fewer interrupts and context switches improve overall performance.",
      "The six-step figure's layout: the <b>CPU</b> (with its <b>cache</b>) and <b>memory</b> (holding the <b>buffer at X</b>) sit on the <b>CPU memory bus</b>; the <b>DMA / bus / interrupt controller</b> links the CPU memory bus to the <b>PCI bus</b>; the <b>IDE disk controller</b> and its disks hang off the PCI bus. Steps 1–2 happen at the CPU (device driver), 3–4 at the disk controller, 5–6 at the DMA controller."
     ],
     "table": [
      [
       "Step",
       "Six-step process to perform a DMA transfer"
      ],
      [
       "1",
       "The device driver is told to transfer disk data to a buffer at address X"
      ],
      [
       "2",
       "The device driver tells the disk controller to transfer C bytes from disk to the buffer at address X"
      ],
      [
       "3",
       "The disk controller initiates the DMA transfer"
      ],
      [
       "4",
       "The disk controller sends each byte to the DMA controller"
      ],
      [
       "5",
       "The DMA controller transfers the bytes to buffer X, increasing the memory address and decreasing C until C = 0"
      ],
      [
       "6",
       "When C = 0, the DMA controller interrupts the CPU to signal transfer completion"
      ]
     ],
     "fig": [
      "os-io-dma-six"
     ],
     "figH": {
      "os-io-dma-six": "The six-step DMA transfer: the count C goes down to 0, then one interrupt"
     }
    },
    {
     "h": "Application I/O interface; block and character devices",
     "pts": [
      "I/O system calls encapsulate device behaviours in generic classes. The <b>device-driver layer hides differences among I/O controllers from the kernel</b>; new devices using already-implemented protocols need no extra work. Each OS has its own I/O subsystem structures and driver frameworks.",
      "Kernel I/O structure: kernel → kernel I/O subsystem → device drivers (SCSI, keyboard, mouse, PCI bus, floppy, ATAPI) → device controllers → devices. The <b>software</b> part is the kernel, the kernel I/O subsystem and the <b>device drivers</b>; the <b>hardware</b> part is the <b>device controllers</b> and the devices (SCSI devices, keyboard, mouse, PCI bus, floppy-disk drives, ATAPI devices: disks, tapes, drives). The line between drivers and controllers is the <b>software–hardware boundary</b>.",
      "Devices vary in many dimensions: <b>character-stream or block</b>; <b>sequential or random-access</b>; <b>synchronous or asynchronous</b>; <b>sharable or dedicated</b>; <b>speed of operation</b>; <b>read-write, read-only or write-only</b>.",
      "<b>Block devices</b> include disk drives: commands read, write, seek; raw I/O, direct I/O or file-system access; memory-mapped file access possible (the file is mapped to virtual memory and clusters are brought in via demand paging); DMA.",
      "<b>Character devices</b> include keyboards, mice and serial ports: commands <code>get()</code>, <code>put()</code>; libraries layered on top allow line editing."
     ],
     "fig": [
      "os-io-kernel",
      "os-io-block-char"
     ],
     "figAt": {
      "os-io-kernel": 1,
      "os-io-block-char": 4
     },
     "figH": {
      "os-io-kernel": "Kernel I/O structure: from the kernel down to the device",
      "os-io-block-char": "Block devices and character devices: pick a device to see its kind and commands"
     }
    },
    {
     "h": "Performance",
     "pts": [
      "I/O is a major factor in system performance: it demands the CPU to execute device-driver code, causes <b>context switches due to interrupts</b>, and causes <b>data copying</b>.",
      "<b>Performance overheads of servicing an interrupt</b>: when an interrupt occurs, the currently executing process is interrupted and its <b>state is stored in its PCB</b>; the interrupt service routine is then run to deal with the interrupt; on completion, the <b>state of the process is restored</b> and it resumes. So the overheads include the cost of <b>saving and restoring process state</b> (plus executing the ISR and the context switches involved).",
      "<b>How to improve performance</b>: reduce the number of context switches; reduce data copying; reduce interrupts by using large transfers, smart controllers and polling; use DMA; use smarter hardware devices; balance CPU, memory, bus and I/O performance for the highest throughput.",
      "<b>The doctors' review questions for this chapter</b> (slide 18): (1) advantages of <b>DMA</b>; (2) <b>draw</b> the interrupt-driven I/O cycle; (3) the <b>six steps</b> of a DMA transfer; (4) the <b>overheads of servicing an interrupt</b>; (5) how to <b>improve performance</b>. DMA has come in four finals: six steps in 2023/24 and 2025/26, advantages in 2021/22 and 2024/25; interrupt overheads in 2022/23; improving performance in 2026/27."
     ],
     "fig": [
      "os-io-isr-cost"
     ],
     "figAt": {
      "os-io-isr-cost": 1
     },
     "figH": {
      "os-io-isr-cost": "The overheads of servicing an interrupt, and why fewer interrupts help"
     }
    }
   ],
   "cards": [
    [
     "Port / bus / controller",
     "Port: connection point. Bus: shared direct access (PCI, PCIe, expansion bus). Controller: electronics operating a port, bus or device."
    ],
    [
     "4 device registers",
     "Data-in, data-out, status, control."
    ],
    [
     "Memory-mapped I/O",
     "Device registers mapped into the processor's address space."
    ],
    [
     "Busy-wait (polling) cycle",
     "The host keeps reading the busy bit until it is 0; fine for fast devices, wasteful for slow ones."
    ],
    [
     "Interrupt Request Line",
     "CPU wire sensed after every instruction; a controller asserts it to request service."
    ],
    [
     "Interrupt handler",
     "Finds the cause, processes it, restores state, returns from interrupt."
    ],
    [
     "Pentium vector 14",
     "Page fault."
    ],
    [
     "Maskable interrupt vectors (Pentium)",
     "32–255."
    ],
    [
     "DMA",
     "Controller transfers data directly between device and memory, bypassing the CPU."
    ],
    [
     "Cycle stealing",
     "DMA controller grabs the memory bus from the CPU during transfer."
    ],
    [
     "DMA command block",
     "Source/destination addresses, read/write mode, byte count."
    ],
    [
     "Block vs character devices",
     "Block: disks (read, write, seek). Character: keyboards, mice (get, put)."
    ],
    [
     "Interrupt servicing overhead",
     "Saving and restoring process state, plus running the ISR."
    ],
    [
     "Ways to improve I/O performance",
     "Fewer context switches, less data copying, fewer interrupts, DMA, smarter devices, balanced components."
    ]
   ],
   "qa": [
    [
     "State the advantages of using DMA.",
     "DMA moves large blocks directly between the device and memory without the CPU, avoiding programmed I/O one byte at a time. The CPU is free to do other work during the transfer. Only one interrupt is generated per block instead of per byte, which cuts interrupt and context-switch overhead. High-speed devices can transfer at close to memory speed. Although it steals bus cycles, it is still much more efficient."
    ],
    [
     "State the six-step process to perform a DMA transfer.",
     "1) The device driver is told to transfer disk data to a buffer at address X. 2) The driver tells the disk controller to transfer C bytes from disk to the buffer at X. 3) The disk controller initiates the DMA transfer. 4) The disk controller sends each byte to the DMA controller. 5) The DMA controller transfers the bytes to buffer X, increasing the memory address and decreasing C until C = 0. 6) When C = 0, DMA interrupts the CPU to signal completion."
    ],
    [
     "What are the various kinds of performance overheads associated with servicing an interrupt?",
     "When an interrupt occurs, the currently executing process is interrupted and its state is saved in its PCB. The interrupt service routine is then run to handle the interrupt. When handling is complete, the process state is restored and the process resumes. The overheads are therefore saving and restoring process state (context switches), executing the handler, and any associated data copying."
    ],
    [
     "How can I/O performance be improved?",
     "Reduce the number of context switches; reduce data copying; reduce interrupts by using large transfers, smart controllers and polling; use DMA; use smarter hardware devices; and balance CPU, memory, bus and I/O performance for the highest throughput."
    ],
    [
     "Draw the block diagram of the interrupt-driven I/O cycle.",
     "The CPU (device driver) initiates I/O. The I/O controller starts the operation. When input is ready, output is complete or an error occurs, the controller generates an interrupt signal. The CPU checks for interrupts between instructions, receives it and transfers control to the interrupt handler. The handler processes the data and returns from the interrupt. The CPU resumes processing the interrupted task, then back to step 1.\n\nDraw it as two columns:\nCPU                                     I/O controller\n1 device driver initiates I/O  ──────►  2 initiates I/O\n                                        3 input ready / output complete / error → generates interrupt signal\n4 CPU (checking for interrupts between instructions) receives it, transfers control to the interrupt handler  ◄──────\n5 interrupt handler processes data, returns from interrupt\n6 CPU resumes processing of interrupted task\n7 → back to 1"
    ]
   ],
   "quiz": [
    {
     "q": "DMA is used to:",
     "o": [
      [
       "Transfer data one byte at a time through the CPU",
       "Moving data one byte at a time through the CPU is programmed I/O; the lecture says DMA is used precisely to avoid it for large data movement (Topic 8, Direct Memory Access)."
      ],
      [
       "Transfer large blocks directly between device and memory, bypassing the CPU",
       "Correct. DMA is used to avoid programmed I/O for large data movement: a DMA controller bypasses the CPU and moves data directly between the I/O device and memory (Topic 8, Direct Memory Access)."
      ],
      [
       "Translate logical to physical addresses",
       "Translating logical to physical addresses is the MMU's job (Topic 4); DMA moves blocks of I/O data between device and memory."
      ],
      [
       "Schedule processes",
       "Choosing which process runs is the CPU scheduler's job (Topic 3); DMA is hardware for moving I/O data without the CPU (Topic 8)."
      ]
     ],
     "a": 1
    },
    {
     "q": "In the six-step DMA process, what happens when C = 0?",
     "o": [
      [
       "The disk controller initiates the transfer",
       "The disk controller initiating the DMA transfer is step 3, near the start; C = 0 is reached only at the end, in step 6 (Topic 8, Six Steps Process)."
      ],
      [
       "DMA interrupts the CPU to signal completion",
       "Correct. In step 5 the DMA controller moves bytes to buffer X, increasing the address and decreasing C; when C = 0 (step 6) it interrupts the CPU to signal completion (Topic 8, Six Steps Process)."
      ],
      [
       "The device driver is told to transfer data",
       "Telling the device driver to transfer disk data to buffer X is step 1, the start of the process, not what happens at C = 0 (Topic 8)."
      ],
      [
       "The bus is released to the disk",
       "The bus is not handed to the disk; the DMA controller grabs the bus (bus mastering) during the transfer, and at C = 0 it interrupts the CPU (Topic 8)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The CPU senses the Interrupt Request Line:",
     "o": [
      [
       "Once per second",
       "Once per second would make interrupt response far too slow; the CPU senses the Interrupt Request Line after executing every instruction (Topic 8, Interrupts)."
      ],
      [
       "After executing every instruction",
       "Correct. The CPU hardware has a wire, the Interrupt Request Line, that it senses after executing every instruction; if a controller has asserted it, the CPU saves state and jumps to the handler (Topic 8, Interrupts)."
      ],
      [
       "Only when idle",
       "Checking only when idle would let a busy CPU ignore devices; the line is sensed after every instruction, busy or not (Topic 8)."
      ],
      [
       "Only during DMA",
       "The IRL is checked after every instruction, for interrupts from any controller; DMA uses an interrupt only to signal completion (Topic 8)."
      ]
     ],
     "a": 1
    },
    {
     "q": "A busy-wait cycle for I/O is:",
     "o": [
      [
       "Efficient for slow devices",
       "The opposite: it wastes CPU time on slow devices."
      ],
      [
       "Reasonable if the device is fast, inefficient if the device is slow",
       "Correct. The host repeatedly reads the busy bit until it is 0; the lecture says this busy-wait cycle is reasonable if the device is fast but inefficient if the device is slow (Topic 8, I/O Hardware)."
      ],
      [
       "The same as DMA",
       "Busy waiting has the CPU polling the status register itself; DMA is the opposite idea, moving data without the CPU and interrupting once at the end (Topic 8)."
      ],
      [
       "Only used by block devices",
       "Busy waiting (polling the busy bit) is a host–controller handshake for any device, not something limited to block devices (Topic 8)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is a character device?",
     "o": [
      [
       "Disk drive",
       "Disk drives are the lecture's example of block devices, with commands read, write and seek (Topic 8, Block and Character Devices)."
      ],
      [
       "Keyboard",
       "Correct. The lecture lists keyboards, mice and serial ports as character devices; their commands are get() and put(), with libraries for line editing on top (Topic 8, Block and Character Devices)."
      ],
      [
       "SSD",
       "An SSD is a storage drive accessed in blocks, like a disk drive, so it is a block device (read, write, seek), not a character device (Topic 8)."
      ],
      [
       "Tape used with seek",
       "Seek is a block-device command (read, write, seek); character devices such as keyboards only use get() and put() (Topic 8)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The DMA controller taking the memory bus from the CPU is called:",
     "o": [
      [
       "Polling",
       "Polling is the CPU repeatedly reading a device's busy bit (busy-wait); it is not the DMA controller taking the bus (Topic 8)."
      ],
      [
       "Cycle stealing (bus mastering)",
       "Correct. In the DMA steps, bus mastering lets the DMA controller grab the memory bus from the CPU; this is cycle stealing, yet still much more efficient than programmed I/O (Topic 8, DMA)."
      ],
      [
       "Spooling",
       "Spooling overlaps the output of one job with the input of other jobs (Topic 1, I/O subsystem); it has nothing to do with taking the bus."
      ],
      [
       "Context switching",
       "A context switch saves one process's state and loads another's (Topic 2); the DMA controller taking the bus is cycle stealing (Topic 8)."
      ]
     ],
     "a": 1
    },
    {
     "q": "Which is NOT listed as a way to improve I/O performance?",
     "o": [
      [
       "Reduce context switches",
       "\"Reduce number of context switches\" is the first item on the lecture's list of ways to improve I/O performance (Topic 8, Performance)."
      ],
      [
       "Reduce data copying",
       "\"Reduce data copying\" is on the list of ways to improve performance; copying is one of the listed I/O costs (Topic 8)."
      ],
      [
       "Use DMA",
       "\"Use DMA\" is on the list: it frees the CPU from moving data byte by byte (Topic 8, How to Improve the Performance)."
      ],
      [
       "Increase the number of interrupts",
       "Correct choice. Each interrupt costs a state save and restore, so the lecture says to reduce interrupts (large transfers, smart controllers, polling), not increase them (Topic 8, Performance)."
      ]
     ],
     "a": 3
    },
    {
     "q": "In the Intel Pentium event-vector table, vector 14 is:",
     "o": [
      [
       "Divide error",
       "Divide error is vector 0, the first entry in the Pentium event-vector table; vector 14 is the page fault (Topic 8)."
      ],
      [
       "Page fault",
       "Correct. In the Intel Pentium event-vector table, entries 0–31 are specific events; vector 14 is the page fault (Topic 8, Intel Pentium Processor Event-Vector Table)."
      ],
      [
       "General protection",
       "General protection is vector 13, the entry just before the page fault (14) (Topic 8, Event-Vector Table)."
      ],
      [
       "Maskable interrupt",
       "Maskable interrupts use the range 32–255, not a single vector; vector 14 is the page fault (Topic 8)."
      ]
     ],
     "a": 1
    },
    {
     "q": "The main performance overhead in servicing an interrupt is:",
     "o": [
      [
       "Saving and restoring the process state",
       "Correct. On an interrupt the running process's state is saved in its PCB, the service routine runs, then the state is restored; so the overhead is the cost of saving and restoring process state (Topic 8, Performance)."
      ],
      [
       "Allocating a new page table",
       "Servicing an interrupt does not create a page table; page tables are set up for processes in memory management (Topic 4). The cost is saving/restoring state."
      ],
      [
       "Formatting the disk",
       "Formatting a disk is not part of servicing an interrupt; the lecture's overhead is saving and restoring the interrupted process's state (Topic 8)."
      ],
      [
       "Compaction",
       "Compaction is moving memory contents to fix external fragmentation (Topic 4), not part of interrupt handling (Topic 8)."
      ]
     ],
     "a": 0
    },
    {
     "q": "Device registers mapped into the processor's address space is called:",
     "o": [
      [
       "Direct I/O instructions",
       "Those use special I/O instructions and port addresses."
      ],
      [
       "Memory-mapped I/O",
       "Correct. With memory-mapped I/O, device data and command registers are mapped into the processor's address space, especially for large address spaces such as graphics (Topic 8, I/O Hardware)."
      ],
      [
       "Virtual memory",
       "Virtual memory maps a process's logical pages to frames (Topic 5); mapping device registers into the address space is memory-mapped I/O (Topic 8)."
      ],
      [
       "DMA",
       "DMA moves data between device and memory without the CPU; it does not map device registers into the address space (Topic 8)."
      ]
     ],
     "a": 1
    }
   ]
  }
 ],
 "exams": [
  {
   "title": "Final Exam 2026/2027",
   "meta": "First term · 2 hours · 60 marks · Code CS331 · Dr Ahmed Ibrahim, Dr Lamiaa Hassaan",
   "note": "No official answer key; everything is solved from the lectures, and the few answers that come from the textbook say so. The problems reuse earlier papers: the process table is from 2024/25 with a new quantum, the reference string is from 2023/24, and the banker table is from 2025/26 with one more instance of each resource, which changes its answer from unsafe to safe. Typos are kept as printed (\"directory invoking\").",
   "sections": [
    {
     "title": "First Question · Answer four only",
     "marks": "16 marks · 4 each",
     "items": [
      {
       "type": "written",
       "q": "a. What are the operating system goals?",
       "ans": "1. <b>Execute user programs</b> and make solving user problems easier.<br>2. Make the computer system <b>convenient</b> to use.<br>3. Use the computer hardware in an <b>efficient</b> manner.",
       "why": "Topic 1, slide 3. Three points, one line each. The 2023/24 final asked the same question."
      },
      {
       "type": "written",
       "q": "b. Draw and describe the process states.",
       "ans": "<pre>        admitted            interrupt            exit\n  new ─────────► ready ◄──────────── running ─────────► terminated\n                   ▲   ───────────────►  │\n                   │   scheduler dispatch│\n   I/O or event    │                     │ I/O or event wait\n   completion      └────── waiting ◄─────┘</pre><b>new</b>: the process is being created. <b>ready</b>: waiting to be assigned to a processor. <b>running</b>: instructions are being executed. <b>waiting</b>: waiting for some event (I/O completion, signal). <b>terminated</b>: finished execution.",
       "why": "Topic 2. Draw the diagram with every arrow named, then define the 5 states. Also in the 2024/25 and 2021/22 finals. After I/O a process goes back to <b>ready</b>, never straight to running."
      },
      {
       "type": "written",
       "q": "c. Differentiate between preemptive and non-preemptive scheduling.",
       "ans": "<table><tr><th></th><th>Non-preemptive</th><th>Preemptive</th></tr><tr><td>When it decides</td><td>Only when a process goes running → waiting, or terminates (cases 1 and 4)</td><td>Also when a process goes running → ready or waiting → ready (cases 2 and 3)</td></tr><tr><td>The CPU</td><td>The process keeps it until it releases it</td><td>Can be taken away from the running process</td></tr><tr><td>Examples</td><td>FCFS, SJF, non-preemptive priority</td><td>RR, SRTF, preemptive priority</td></tr><tr><td>Problem</td><td>A long process makes the short ones wait (convoy effect)</td><td>Can cause race conditions on shared data</td></tr></table>",
       "why": "Topic 3, slides 3–5. \"Differentiate\" means a table. The four scheduling decisions are what earns the marks. Also in the 2022/23 final."
      },
      {
       "type": "written",
       "q": "d. What are the necessary conditions for deadlock?",
       "ans": "Deadlock can arise if four conditions hold <b>simultaneously</b>:<br>1. <b>Mutual exclusion</b>: only one process at a time can use a resource.<br>2. <b>Hold and wait</b>: a process holding at least one resource is waiting to acquire additional resources held by other processes.<br>3. <b>No preemption</b>: a resource can be released only voluntarily by the process holding it, after it has completed its task.<br>4. <b>Circular wait</b>: a set {P0, …, Pn} of waiting processes exists where P0 waits for P1, P1 for P2, …, Pn−1 for Pn and Pn for P0.",
       "why": "Topic 6, slide 3. Write \"simultaneously\": all four must hold together. Also in the 2024/25, 2022/23 and 2021/22 finals."
      },
      {
       "type": "written",
       "q": "e. State the advantages and disadvantages of the allocation methods (contiguous allocation, linked allocation).",
       "ans": "<table><tr><th></th><th>Contiguous allocation</th><th>Linked allocation</th></tr><tr><td>Idea</td><td>Each file occupies a set of contiguous blocks; the directory keeps start + length</td><td>Each file is a linked list of blocks scattered on the disk; each block points to the next</td></tr><tr><td>Advantages</td><td>• Best performance in most cases<br>• Simple: only the start block and the length are needed</td><td>• No external fragmentation, so no compaction<br>• The file size need not be known in advance<br>• Any free block can be used</td></tr><tr><td>Disadvantages</td><td>• External fragmentation<br>• Must find space for the file and know its size<br>• Needs compaction, off-line (downtime) or on-line</td><td>• Reliability: a lost or damaged pointer loses the rest of the file<br>• Slow: locating a block can take many I/Os and disk seeks (sequential access only)<br>• Space is used for the pointers</td></tr></table>",
       "why": "Topic 7, allocation methods. File allocation has come in every final since 2021/22. Only these two methods are asked here, so do not spend time on indexed allocation."
      },
      {
       "type": "written",
       "q": "f. State how to improve the performance when using I/O systems.",
       "ans": "I/O is a major factor in system performance: it demands the CPU to execute device-driver and kernel I/O code, causes <b>context switches due to interrupts</b>, and causes <b>data copying</b>. To improve performance:<br>• <b>Reduce the number of context switches</b><br>• <b>Reduce data copying</b><br>• <b>Reduce interrupts</b> by using large transfers, smart controllers, polling<br>• <b>Use DMA</b><br>• <b>Use smarter hardware devices</b><br>• <b>Balance CPU, memory, bus and I/O performance</b> for the highest throughput",
       "why": "Topic 8, slide 17 (review question 5 of the chapter). Six bullets: reduce three things, use two, balance one."
      }
     ]
    },
    {
     "title": "Second Question · Problems",
     "marks": "24 marks · 8 each",
     "items": [
      {
       "type": "written",
       "q": "a. Consider the following processes, with the length of the CPU-burst time.<br><table><tr><th>Process</th><th>Arrival Time</th><th>Burst Time</th></tr><tr><td>P1</td><td>0</td><td>8</td></tr><tr><td>P2</td><td>1</td><td>4</td></tr><tr><td>P3</td><td>2</td><td>9</td></tr><tr><td>P4</td><td>3</td><td>5</td></tr></table>• Now we add the concepts of varying arrival times and <b>preemption</b> to the analysis.<br>• Draw the Gantt charts illustrating the execution of these processes using <b>FCFS, RR, and SJF</b> (quantum = 3) scheduling.<br>• Calculate the waiting time for each process and the average waiting time for each of the previous scheduling algorithms.",
       "ans": "<b>FCFS</b><table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th></tr><tr><td>0–8</td><td>8–12</td><td>12–21</td><td>21–26</td></tr></table><table><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>0</td><td>8</td><td>8</td><td>8</td><td><b>0</b></td></tr><tr><td>P2</td><td>1</td><td>4</td><td>12</td><td>11</td><td><b>7</b></td></tr><tr><td>P3</td><td>2</td><td>9</td><td>21</td><td>19</td><td><b>10</b></td></tr><tr><td>P4</td><td>3</td><td>5</td><td>26</td><td>23</td><td><b>18</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td></td><td>61/4 = 15.25</td><td><b>35/4 = 8.75</b></td></tr></table><b>RR (q = 3)</b>: at t = 3 the queue is P2, P3, P4, then P1.<table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P1</th><th>P3</th></tr><tr><td>0–3</td><td>3–6</td><td>6–9</td><td>9–12</td><td>12–15</td><td>15–16</td><td>16–19</td><td>19–21</td><td>21–23</td><td>23–26</td></tr></table><table><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>0</td><td>8</td><td>23</td><td>23</td><td><b>15</b></td></tr><tr><td>P2</td><td>1</td><td>4</td><td>16</td><td>15</td><td><b>11</b></td></tr><tr><td>P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td><b>15</b></td></tr><tr><td>P4</td><td>3</td><td>5</td><td>21</td><td>18</td><td><b>13</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td></td><td>80/4 = 20</td><td><b>54/4 = 13.5</b></td></tr></table><b>SJF with preemption (SRTF)</b>: at t = 1 P2 (4) &lt; P1's remaining 7, so P1 is preempted; at t = 5 P4 (5) &lt; P1 (7) &lt; P3 (9).<table><tr><th>P1</th><th>P2</th><th>P4</th><th>P1</th><th>P3</th></tr><tr><td>0–1</td><td>1–5</td><td>5–10</td><td>10–17</td><td>17–26</td></tr></table><table><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>0</td><td>8</td><td>17</td><td>17</td><td><b>9</b></td></tr><tr><td>P2</td><td>1</td><td>4</td><td>5</td><td>4</td><td><b>0</b></td></tr><tr><td>P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td><b>15</b></td></tr><tr><td>P4</td><td>3</td><td>5</td><td>10</td><td>7</td><td><b>2</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td></td><td>52/4 = 13</td><td><b>26/4 = 6.5</b></td></tr></table>Averages: <b>SRTF 6.5</b>, <b>FCFS 8.75</b>, <b>RR 13.5</b>. SJF gives the minimum average waiting time.",
       "why": "The processes are the lecture's SRTF example, also used in the 2024/25 final (there RR had q = 4 and averaged 11.75). The question says \"preemption\", so SJF here is the preemptive one. Non-preemptive SJF would be P1 0–8, P2 8–12, P4 12–17, P3 17–26, average 7.75. In RR, P4 arrives exactly when P1's quantum ends (t = 3); the usual rule puts the new arrival first. If you put P1 before P4, P1 waits 13 and P4 waits 15, and the average is still 13.5."
      },
      {
       "type": "written",
       "q": "b. How many page faults occur for the page-replacement of the following reference string: 5,7,6,9,7,3,7,4,9,3,7,3,9,6,9,7,6,5,7,6 using: FIFO, Optimal, and LRU algorithms. Note: you have 4 frames (4 pages can be in memory at a time).",
       "ans": "<b>FIFO = 10 page faults</b><table><tr><th>Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td>F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td>F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td>F</td><td>F</td><td></td><td></td><td>F</td><td></td><td></td></tr></table><br><b>Optimal = 8 page faults</b><table><tr><th>Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td>F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td></td><td></td><td></td><td>F</td><td></td><td></td><td></td><td>F</td><td></td><td></td></tr></table><br><b>LRU = 8 page faults</b><table><tr><th>Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td>F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td></td><td></td><td></td><td>F</td><td></td><td></td><td></td><td>F</td><td></td><td></td></tr></table>",
       "why": "The same string and the same 4 frames as the 2023/24 final: <b>10 / 8 / 8</b>. FIFO evicts the page loaded first, Optimal the page used farthest in the future (look right), LRU the page unused for the longest time (look left)."
      },
      {
       "type": "written",
       "q": "c. Consider the following snapshot of a system. Capacity: A (8 instances), B (3 instances), and C (7 instances).<br><table><tr><th></th><th>Allocation A B C</th><th>Max A B C</th><th>Available A B C</th></tr><tr><td>P0</td><td>0 1 0</td><td>0 1 0</td><td>1 1 1</td></tr><tr><td>P1</td><td>2 0 0</td><td>4 0 2</td><td></td></tr><tr><td>P2</td><td>3 0 3</td><td>3 0 4</td><td></td></tr><tr><td>P3</td><td>2 1 1</td><td>3 1 1</td><td></td></tr><tr><td>P4</td><td>0 0 2</td><td>0 0 4</td><td></td></tr></table>• What is the content of the matrix <i>Need</i>?<br>• Prove that the system is in a safe state or not.",
       "ans": "<b>Need = Max − Allocation</b><table><tr><th>Process</th><th>A</th><th>B</th><th>C</th></tr><tr><td>P0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>P1</td><td>2</td><td>0</td><td>2</td></tr><tr><td>P2</td><td>0</td><td>0</td><td>1</td></tr><tr><td>P3</td><td>1</td><td>0</td><td>0</td></tr><tr><td>P4</td><td>0</td><td>0</td><td>2</td></tr></table>Check: the Allocation columns add up to (7, 2, 6), and (8, 3, 7) − (7, 2, 6) = (1, 1, 1) = Available ✓.<br><br><b>Safety algorithm</b>, Work = (1,1,1):<br>• P0: (0,0,0) ≤ (1,1,1) ✓ → Work = (1,1,1) + (0,1,0) = <b>(1,2,1)</b><br>• P1: (2,0,2) ≤ (1,2,1)? ✗ (A, C)<br>• P2: (0,0,1) ≤ (1,2,1) ✓ → Work = (1,2,1) + (3,0,3) = <b>(4,2,4)</b><br>• P3: (1,0,0) ≤ (4,2,4) ✓ → Work = (4,2,4) + (2,1,1) = <b>(6,3,5)</b><br>• P4: (0,0,2) ≤ (6,3,5) ✓ → Work = (6,3,5) + (0,0,2) = <b>(6,3,7)</b><br>• P1: (2,0,2) ≤ (6,3,7) ✓ → Work = (6,3,7) + (2,0,0) = <b>(8,3,7)</b><br><br><b>The system is in a safe state.</b> Every process can finish in the order <b>&lt;P0, P2, P3, P4, P1&gt;</b>. Check: the final Work (8,3,7) equals the capacity ✓.",
       "why": "The same Allocation and Max as the 2025/26 final, with one more instance of each resource. There Available was (0,0,0) and the system was <b>unsafe</b>; here (1,1,1) makes it <b>safe</b>. So never write an answer from memory: run the algorithm. Other safe sequences exist (P2 could go first), and any one of them is a full proof."
      }
     ]
    },
    {
     "title": "Third Question (bubble sheet) · Choose the correct answer",
     "marks": "10 marks · 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "1. The two separate modes of operating in a system are",
       "o": [
        "supervisor mode and system mode",
        "kernel mode and privileged mode",
        "physical mode and logical mode",
        "user mode and kernel mode"
       ],
       "a": 3,
       "why": "Topic 1 dual-mode operation lets the OS protect itself and other components: user mode and kernel mode, told apart by a hardware mode bit. Privileged instructions run only in kernel mode.",
       "ow": [
        "Both are other names for kernel mode (a standard textbook fact), so this names one mode twice.",
        "Privileged mode also means kernel mode, and user mode is missing.",
        "These are not CPU modes; physical and logical are terms used for addresses and files (Topics 1, 4).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "2. The Windows CreateProcess() system call creates a new process. What is the equivalent system call in UNIX:",
       "o": [
        "NTCreateProcess()",
        "process()",
        "fork()",
        "getpid()"
       ],
       "a": 2,
       "why": "Topic 2 process creation: in UNIX fork() creates a new process (a copy of the parent), and exec() is used after it to load a new program; CreateProcess() is the Windows call.",
       "ow": [
        "NTCreateProcess() is a Windows NT function, not UNIX.",
        "process() is not a UNIX system call (Topic 2).",
        null,
        "getpid() only returns the ID of the current process; it creates nothing."
       ]
      },
      {
       "type": "mcq",
       "q": "3. The ________ of a process contains temporary data such as function parameters, return addresses, and local variables.",
       "o": [
        "text section",
        "data section",
        "program counter",
        "Stack"
       ],
       "a": 3,
       "why": "Topic 2, process in memory: the stack holds temporary data (function parameters, return addresses, local variables) and grows down.",
       "ow": [
        "The text section holds the program code (Topic 2).",
        "The data section holds global and static variables (Topic 2).",
        "The program counter holds the address of the next instruction, not data (Topic 2).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "4. The list of processes waiting for a particular I/O device is called a(n) ________.",
       "o": [
        "standby queue",
        "ready queue",
        "waiting queue",
        "interrupt queue"
       ],
       "a": 2,
       "why": "Topic 2 calls this a device queue: the set of processes waiting for an I/O device. That term is not offered; waiting queue has the same meaning, since these processes are in the waiting state.",
       "ow": [
        "Not one of the lecture's queues either (Topic 2).",
        "The ready queue holds processes waiting for the CPU, not for an I/O device (Topic 2).",
        null,
        "Not one of the lecture's queues, which are the job, ready and device queues (Topic 2)."
       ]
      },
      {
       "type": "mcq",
       "q": "5. The ________ refers to the number of processes in memory.",
       "o": [
        "process count",
        "long-term scheduler",
        "degree of multiprogramming",
        "CPU scheduler"
       ],
       "a": 2,
       "why": "Topic 2: the degree of multiprogramming is the number of processes in memory. The long-term scheduler controls it, and the medium-term scheduler can reduce it by swapping.",
       "ow": [
        "Sounds right, but it is not the course's term (Topic 2).",
        "The trap: it CONTROLS the degree of multiprogramming, but it is not the number itself (Topic 2).",
        null,
        "The CPU (short-term) scheduler picks which ready process runs next (Topic 2)."
       ]
      },
      {
       "type": "mcq",
       "q": "6. Which of the following memories has less speed in accessing data and volatile?",
       "o": [
        "EPROM",
        "SRAM",
        "DRAM",
        "EEPROM"
       ],
       "a": 2,
       "why": "Two of the four are volatile: SRAM and DRAM. DRAM is the slower one because its cells must be refreshed. Earlier papers asked for <b>more</b> speed, where the answer is SRAM: read the word before choosing.",
       "ow": [
        "EPROM is non-volatile: it keeps its contents without power (Topic 1).",
        "SRAM is volatile but it is the fastest one, used for caches. It answers the \"more speed\" version (Topic 1).",
        null,
        "EEPROM is non-volatile, so it fails the second half of the question (Topic 1)."
       ]
      },
      {
       "type": "mcq",
       "q": "7. The interrupt latency should be ________ for real time operating systems.",
       "o": [
        "maximum",
        "minimal",
        "dependent on the scheduling",
        "zero"
       ],
       "a": 1,
       "key": "Not in the lectures; answered from the standard textbook, Silberschatz.",
       "why": "Interrupt latency is the time from the arrival of an interrupt to the start of its service routine. A real-time system must meet deadlines, so this time must be as small as possible.",
       "ow": [
        "A long latency would make the system miss its deadlines.",
        null,
        "It must be kept small whatever the scheduling algorithm is.",
        "Zero is impossible: the CPU must finish the current instruction and save the state first."
       ]
      },
      {
       "type": "mcq",
       "q": "8. Program Initializes all aspects of the system that loads operating system kernel to start execution",
       "o": [
        "Dispatcher",
        "Boot strap",
        "Compiler",
        "Application"
       ],
       "a": 1,
       "why": "Topic 1, computer startup: the bootstrap program is loaded at power-up or reboot from ROM or EPROM, initializes all aspects of the system, then loads the kernel and starts it.",
       "ow": [
        "The dispatcher gives the CPU to the process the short-term scheduler chose (Topic 3).",
        null,
        "A compiler translates source code; it does not start the system (Topic 1).",
        "Applications run only after the kernel is loaded (Topic 1)."
       ]
      },
      {
       "type": "mcq",
       "q": "9. An event generated by a device in a computer to get attention of the CPU",
       "o": [
        "Interrupts",
        "Polling",
        "System calls",
        "none of the mentioned"
       ],
       "a": 0,
       "why": "Topics 1 and 8: a device controller informs the CPU that it has finished, or needs service, by causing an interrupt.",
       "ow": [
        null,
        "In polling the CPU keeps asking the device, the opposite direction (Topic 8).",
        "A system call is a request from a program, not from a device (Topic 1).",
        "\"None\" is wrong because interrupts fit exactly (Topic 1)."
       ]
      },
      {
       "type": "mcq",
       "q": "10. The number of processes completed per unit time is known as ________",
       "o": [
        "Throughput",
        "Output",
        "Efficiency",
        "Capacity"
       ],
       "a": 0,
       "why": "Topic 3, scheduling criteria: throughput is the number of processes that complete their execution per time unit. We want to maximize it.",
       "ow": [
        null,
        "\"Output\" is not a scheduling criterion (Topic 3).",
        "Efficiency is a general word; the measured criterion is throughput (Topic 3).",
        "Capacity is how much a system can hold, not how many processes finish per time unit."
       ]
      }
     ]
    },
    {
     "title": "Third Question · Choose true or false",
     "marks": "10 marks · 1 each",
     "items": [
      {
       "type": "tf",
       "q": "1. Processors for most mobile devices run at a slower speed than a processor in a desktop PC.",
       "a": 0,
       "key": "The comparison itself is from the standard textbook, Silberschatz; the lecture only says handhelds are resource-poor and optimized for battery life.",
       "why": "Mobile devices run on batteries, so their processors are smaller, slower and use less power. Topic 1 says handheld computers are resource-poor and optimized for usability and battery life.",
       "ow": [
        null,
        "It is true: battery life and heat limit the speed of a mobile processor."
       ]
      },
      {
       "type": "tf",
       "q": "2. Solid state disks are considered volatile storage.",
       "a": 1,
       "why": "SSDs use flash memory, which is nonvolatile: it keeps its contents without power. In the Topic 1 storage hierarchy the volatile levels are registers, cache and main memory.",
       "ow": [
        "True is wrong: an SSD keeps its data when the power is off (Topic 1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "3. A dual-core system requires each core has its own cache memory.",
       "a": 1,
       "key": "No official key, and this one is arguable. The textbook's answer is False; the lecture's figure shows a cache in each core, so a marker who follows the figure could accept True.",
       "why": "The word is <b>requires</b>. Cores often have their own cache, but they can also share one, so a separate cache is a design choice and not a requirement.",
       "ow": [
        "The dual-core figure in Topic 1 draws a cache in each core, which makes True tempting; it shows one common design, not a rule.",
        null
       ]
      },
      {
       "type": "tf",
       "q": "4. System calls can be run in either user mode or kernel mode.",
       "a": 1,
       "why": "Topic 1, dual mode: a program in user mode <i>makes</i> the call, which traps to the OS and sets the mode bit to 0. The system call itself then runs in <b>kernel mode</b> only.",
       "ow": [
        "The call is requested from user mode, but it is executed in kernel mode, so \"either\" is wrong (Topic 1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "5. Application programmers typically use an API rather than directory invoking system calls.",
       "a": 0,
       "why": "Programs typically reach system calls through a high-level API (Win32, POSIX, Java API) rather than directly: it is easier to use and more portable (standard textbook; the lectures do not mention APIs).",
       "ow": [
        null,
        "False is wrong: programmers normally call an API, and the API makes the system calls (Silberschatz)."
       ]
      },
      {
       "type": "tf",
       "q": "6. The difference between a program and a process is that a program is an active entity while a process is a passive entity.",
       "a": 1,
       "why": "It is swapped. A program is the <b>passive</b> entity (an executable file on disk); a process is the <b>active</b> one (a program in execution) (Topic 2).",
       "ow": [
        "The two words are switched: the program is passive and the process is active (Topic 2).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "7. For a single-processor system, there will never be more than one process in the Running state.",
       "a": 0,
       "why": "One CPU runs one process at a time; the others are ready or waiting.",
       "ow": [
        null,
        "It is true: one CPU core executes only one process at a time, so all other processes are in the ready or waiting state (Topic 2, Process State)."
       ]
      },
      {
       "type": "tf",
       "q": "8. Allocating and deallocating memory space as needed is not one of the activities of operating system.",
       "a": 1,
       "why": "It is explicitly one of the memory-management activities.",
       "ow": [
        "The slide lists \"allocating and deallocating memory space as needed\" as one of the OS memory-management activities, so the statement is false (Topic 1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "9. The Process is a program in execution, it is the active part of the program.",
       "a": 0,
       "why": "Topic 2: a process is a program in execution. The program on disk is passive; it becomes an active process when its executable file is loaded into memory.",
       "ow": [
        null,
        "It is true: \"a program in execution\" is the lecture's definition of a process (Topic 2)."
       ]
      },
      {
       "type": "tf",
       "q": "10. Context switch means a process switching from a \"blocked state\" to \"ready state\".",
       "a": 1,
       "why": "A context switch is the CPU switching <b>from one process to another</b>: save the state of the old process in its PCB and load the state of the new one (Topic 2). Blocked (waiting) → ready is only a state change when the I/O or event completes.",
       "ow": [
        "That move is the arrow \"I/O or event completion\" in the process-state diagram, and the CPU is not given to the process there (Topic 2).",
        null
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2025/2026",
   "meta": "First term · 2 hours · 60 marks · Code CS331 · Dr Ahmed Ibrahim, Dr Lamiaa Hassaan",
   "note": "No official answer key; everything is solved from the lectures. On the scanned paper, Q4-a's burst times were corrected by hand (P1 6→3, P3 5→2, P4 4→1). That was probably an announced correction, so both versions are solved. In Q1-a the Max of P2 is printed as 3 0 4, which makes the system UNSAFE. The 2023/24 paper has the same table with Max P2 = 3 0 3, which is safe.",
   "sections": [
    {
     "title": "First Question",
     "marks": "10 marks · 5 each",
     "items": [
      {
       "type": "written",
       "q": "a. Consider the following snapshot of a system. Capacity: A (7 instances), B (2 instances), C (6 instances).<br><table><tr><th></th><th>Allocation A B C</th><th>Max A B C</th><th>Available A B C</th></tr><tr><td>P0</td><td>0 1 0</td><td>0 1 0</td><td>0 0 0</td></tr><tr><td>P1</td><td>2 0 0</td><td>4 0 2</td><td></td></tr><tr><td>P2</td><td>3 0 3</td><td>3 0 4</td><td></td></tr><tr><td>P3</td><td>2 1 1</td><td>3 1 1</td><td></td></tr><tr><td>P4</td><td>0 0 2</td><td>0 0 4</td><td></td></tr></table>• What is the content of the matrix Need?<br>• Is the system in a safe state?",
       "ans": "<b>Need = Max − Allocation</b><table><tr><th>Process</th><th>A</th><th>B</th><th>C</th></tr><tr><td>P0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>P1</td><td>2</td><td>0</td><td>2</td></tr><tr><td>P2</td><td>0</td><td>0</td><td>1</td></tr><tr><td>P3</td><td>1</td><td>0</td><td>0</td></tr><tr><td>P4</td><td>0</td><td>0</td><td>2</td></tr></table>Check: column sums of Allocation = (7, 2, 6) = capacity, so Available = (0, 0, 0) ✓.<br><br><b>Safety algorithm</b>, Work = (0,0,0):<br>• P0: Need (0,0,0) ≤ (0,0,0) ✓ → Work = (0,0,0) + (0,1,0) = <b>(0,1,0)</b>, Finish[P0] = true<br>• P1: (2,0,2) ≤ (0,1,0)? ✗ (A and C)<br>• P2: (0,0,1) ≤ (0,1,0)? ✗ (C)<br>• P3: (1,0,0) ≤ (0,1,0)? ✗ (A)<br>• P4: (0,0,2) ≤ (0,1,0)? ✗ (C)<br>No other process can proceed, so Finish[P1…P4] stays false.<br><br><b>The system is NOT in a safe state (unsafe).</b> Only P0 can finish. P1, P2, P3 and P4 may deadlock.",
       "why": "Need is 2 marks: compute it for every row. Then show the Work vector at each step, because the proof carries the marks. This is exactly the lecture's deadlock-detection example (P2 requesting one more C). If your copy shows Max P2 = 3 0 3 (as in 2023/24), Need P2 = 0 0 0 and the system is safe: P0 → (0,1,0), P2 → (3,1,3), P3 → (5,2,4), P4 → (5,2,6), P1 → (7,2,6) gives &lt;P0, P2, P3, P4, P1&gt;."
      },
      {
       "type": "written",
       "q": "b. Differentiate between short-term and long-term scheduling.",
       "ans": "<table><tr><th></th><th>Short-term (CPU scheduler)</th><th>Long-term (job scheduler)</th></tr><tr><td>Job</td><td>Selects which process in the ready queue executes next and allocates the CPU</td><td>Selects which processes are brought into the ready queue (memory)</td></tr><tr><td>Frequency</td><td>Invoked very frequently (milliseconds), so must be fast</td><td>Invoked infrequently (seconds, minutes), so may be slow</td></tr><tr><td>Controls</td><td>Which process runs</td><td>The degree of multiprogramming</td></tr><tr><td>Note</td><td>Sometimes the only scheduler in the system</td><td>Should choose a good mix of I/O-bound and CPU-bound processes</td></tr></table>",
       "why": "Topic 2, \"Schedulers\". The key contrasts are what each selects, how often it runs, and the degree of multiprogramming."
      }
     ]
    },
    {
     "title": "Second Question",
     "marks": "10 marks · 5 each",
     "items": [
      {
       "type": "written",
       "q": "a. Given five memory partitions of 100 KB, 500 KB, 200 KB, 300 KB, and 600 KB (in order), how would each of the first-fit, best-fit, and worst-fit algorithms place processes of 212 KB, 417 KB, 112 KB, and 426 KB (in order)? Which algorithm makes the most efficient use of memory?",
       "ans": "<b>First-fit</b> (first hole big enough):<br>212K → 500K partition (288K left)<br>417K → 600K partition (183K left)<br>112K → 288K hole (the rest of the 500K) (176K left)<br>426K → <b>must wait</b> (holes: 100, 176, 200, 300, 183)<br><br><b>Best-fit</b> (smallest hole big enough):<br>212K → 300K (88 left)<br>417K → 500K (83 left)<br>112K → 200K (88 left)<br>426K → 600K (174 left)<br><br><b>Worst-fit</b> (largest hole):<br>212K → 600K (388 left)<br>417K → 500K (83 left)<br>112K → 388K hole (276 left)<br>426K → <b>must wait</b> (largest hole is 300K)<br><br><b>Best-fit</b> makes the most efficient use of memory in this example: it is the only one that places all four processes.",
       "why": "The exact lecture example (Topic 4, slides 18–20). Always update the hole sizes after each placement."
      },
      {
       "type": "written",
       "q": "b. Differentiate between Linked allocation and indexed allocation.",
       "ans": "<table><tr><th></th><th>Linked allocation</th><th>Indexed allocation</th></tr><tr><td>Idea</td><td>Each file is a linked list of disk blocks; each block holds a pointer to the next; the file ends at a null pointer</td><td>Each file has its own index block containing pointers to all its data blocks</td></tr><tr><td>Directory holds</td><td>Start (and end) block</td><td>Address of the index block</td></tr><tr><td>Access</td><td>Sequential only; locating a block needs many I/Os and seeks</td><td>Random (direct) access through the index</td></tr><tr><td>Fragmentation</td><td>No external fragmentation, no compaction</td><td>No external fragmentation</td></tr><tr><td>Size at creation</td><td>Not needed</td><td>Not needed</td></tr><tr><td>Overhead / problems</td><td>Space for pointers in each block; reliability (lost or damaged pointer)</td><td>Overhead of the index block; large files need linked index blocks</td></tr><tr><td>Variant</td><td>FAT keeps the links in a table</td><td>Linked scheme of index blocks for unbounded size</td></tr></table>",
       "why": "Topic 7, allocation methods. Give the idea, the pros and the cons of each."
      }
     ]
    },
    {
     "title": "Third Question",
     "marks": "10 marks · 5 each",
     "items": [
      {
       "type": "written",
       "q": "a. How many page faults occur for the page-replacement of the following reference string: 7,0,1,2,0,3,0,4,2,3,0,3,2,1 using 1) FIFO, 2) Optimal, and 3) LRU algorithms, you have 3 frames (3 pages can be in memory at a time per process).",
       "ans": "<b>1) FIFO = 11 page faults</b><table><tr><th>Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td>F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td></tr><tr><td>F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td>F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td>1</td><td><b>0</b></td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td>F</td></tr></table><br><b>2) Optimal = 8 page faults</b><table><tr><th>Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td>F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td>F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td></tr><tr><td>F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td>F</td></tr></table><br><b>3) LRU = 10 page faults</b><table><tr><th>Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td>F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td><b>1</b></td></tr><tr><td>F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td>F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td>F</td></tr></table><br>(Bold = page just loaded; F = page fault; blank = hit.)",
       "why": "This string has 14 references. It is shorter than the 22-reference lecture string (15/9/12), so don't copy the lecture answer. FIFO replaces the oldest page. OPT replaces the page used farthest in the future: at \"2\" page 7 is never used again, at \"3\" page 1 is used farthest away, at \"4\" page 0, and at \"0\" page 4 is never used again. LRU replaces the least recently used page. The first three references are faults in every algorithm."
      },
      {
       "type": "written",
       "q": "b. State the Six Step Process to Perform DMA Transfer.",
       "ans": "1. Device driver is told to transfer disk data to a buffer at address X.<br>2. Device driver tells the disk controller to transfer C bytes from disk to the buffer at address X.<br>3. Disk controller initiates the DMA transfer.<br>4. Disk controller sends each byte to the DMA controller.<br>5. DMA controller transfers bytes to buffer X, increasing the memory address and decreasing C until C = 0.<br>6. When C = 0, DMA interrupts the CPU to signal transfer completion.",
       "why": "Topic 8 slide 12 figure. Learn the six steps in order."
      }
     ]
    },
    {
     "title": "Fourth Question",
     "marks": "10 marks · 5 each",
     "items": [
      {
       "type": "written",
       "q": "a. Consider the following processes, with the length of the CPU-burst time: P1 = 6 (corrected by hand to 3), P2 = 3, P3 = 5 (→ 2), P4 = 4 (→ 1). The processes arrive in the order P1, P2, P3, P4, all at time 0.<br>• Draw the Gantt charts using FCFS, RR, and SJF (quantum = 3) scheduling.<br>• Calculate the average waiting time for each scheduling algorithm.",
       "ans": "<b>Using the corrected bursts P1 = 3, P2 = 3, P3 = 2, P4 = 1</b><br><b>FCFS</b><table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th></tr><tr><td>0–3</td><td>3–6</td><td>6–8</td><td>8–9</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>3</td><td>3</td><td>3</td><td><b>0</b></td></tr><tr><td>P2</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td>P3</td><td>2</td><td>8</td><td>8</td><td><b>6</b></td></tr><tr><td>P4</td><td>1</td><td>9</td><td>9</td><td><b>8</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>26/4 = 6.5</td><td><b>17/4 = 4.25</b></td></tr></table><b>RR (q = 3)</b>: every burst ≤ 3, so each process finishes in its first quantum and the chart is identical to FCFS.<table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th></tr><tr><td>0–3</td><td>3–6</td><td>6–8</td><td>8–9</td></tr></table> Average WT = <b>4.25</b><br><br><b>SJF</b> (tie P1/P2 = 3 broken by arrival order)<table><tr><th>P4</th><th>P3</th><th>P1</th><th>P2</th></tr><tr><td>0–1</td><td>1–3</td><td>3–6</td><td>6–9</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td>P2</td><td>3</td><td>9</td><td>9</td><td><b>6</b></td></tr><tr><td>P3</td><td>2</td><td>3</td><td>3</td><td><b>1</b></td></tr><tr><td>P4</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>19/4 = 4.75</td><td><b>10/4 = 2.5</b></td></tr></table><br><b>Using the printed bursts P1 = 6, P2 = 3, P3 = 5, P4 = 4</b><br><b>FCFS</b><table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th></tr><tr><td>0–6</td><td>6–9</td><td>9–14</td><td>14–18</td></tr></table> WT: P1 0, P2 6, P3 9, P4 14 → average <b>29/4 = 7.25</b><br><b>RR (q = 3)</b><table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P1</th><th>P3</th><th>P4</th></tr><tr><td>0–3</td><td>3–6</td><td>6–9</td><td>9–12</td><td>12–15</td><td>15–17</td><td>17–18</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>6</td><td>15</td><td>15</td><td><b>9</b></td></tr><tr><td>P2</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td>P3</td><td>5</td><td>17</td><td>17</td><td><b>12</b></td></tr><tr><td>P4</td><td>4</td><td>18</td><td>18</td><td><b>14</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>56/4 = 14</td><td><b>38/4 = 9.5</b></td></tr></table><b>SJF</b><table><tr><th>P2</th><th>P4</th><th>P3</th><th>P1</th></tr><tr><td>0–3</td><td>3–7</td><td>7–12</td><td>12–18</td></tr></table> WT: P2 0, P4 3, P3 7, P1 12 → average <b>22/4 = 5.5</b><br><br>In both versions <b>SJF gives the minimum average waiting time</b>.",
       "why": "All arrive at 0, so WT = start time for non-preemptive algorithms, and WT = completion − burst in general. \"(quantum = 3)\" applies to RR only. Draw each chart with its time labels, list every process's WT, then give the average."
      },
      {
       "type": "written",
       "q": "b. What is the Operating System Definition?",
       "ans": "An operating system is a program that acts as an <b>intermediary between a user of a computer and the computer hardware</b>. There is no universally accepted definition, but:<br>• <b>OS is a resource allocator</b>: manages all resources and decides between conflicting requests for efficient and fair resource use.<br>• <b>OS is a control program</b>: controls execution of programs to prevent errors and improper use of the computer.<br>• \"Everything a vendor ships when you order an operating system\" is a good approximation (but varies wildly).<br>• \"The one program running at all times on the computer\" is the <b>kernel</b>. Everything else is either a system program (ships with the OS) or an application program.",
       "why": "Topic 1, slides 3, 7 and 8. Mention both \"resource allocator\" and \"control program\", plus the kernel."
      }
     ]
    },
    {
     "title": "Fifth Question · Part 2 (bubble sheet) · Choose the correct answer",
     "marks": "10 marks · 1 each",
     "items": [
      {
       "type": "mcq",
       "q": "1. Which of the following memories has more speed in accessing data and volatile?",
       "o": [
        "SRAM",
        "DRAM",
        "EPROM",
        "EEPROM"
       ],
       "a": 0,
       "why": "SRAM (cache technology) is the fastest and volatile. DRAM is volatile but slower. EPROM and EEPROM are non-volatile.",
       "ow": [
        null,
        "DRAM is volatile but slower than SRAM, because its cells must be refreshed; it is used for main memory, while SRAM is used for caches (Topic 1).",
        "EPROM is non-volatile read-only memory (where the bootstrap firmware is kept), and it is far slower than SRAM (Topic 1).",
        "EEPROM is non-volatile (keeps data without power) and slow to write, so it fails both parts: it is neither the fastest nor volatile (Topic 1)."
       ]
      },
      {
       "type": "mcq",
       "q": "2. The process that its parent is terminated called ________ process.",
       "o": [
        "zombie",
        "orphan",
        "main",
        "renderer"
       ],
       "a": 1,
       "why": "If the parent terminated without invoking wait(), the process is an orphan (Topic 2).",
       "ow": [
        "A zombie is the opposite case: the child has terminated but its parent is still alive and has not yet called wait() (Topic 2).",
        null,
        "\"Main\" is not a process state in the lecture; a child whose parent terminated without calling wait() is called an orphan (Topic 2).",
        "A renderer is one of Chrome's process types (it renders web pages, one per site), not a name for a child whose parent has died (Topic 2)."
       ]
      },
      {
       "type": "mcq",
       "q": "3. A ________ saves the state of the currently running process and restores the state of the next process to run.",
       "o": [
        "save-and-restore",
        "state switch",
        "context switch",
        "none of the mentioned"
       ],
       "a": 2,
       "why": "When the CPU switches to another process, the system saves the state of the old process in its PCB and loads the saved state of the new one; this is a context switch, and its time is pure overhead (Topic 2, Context Switch).",
       "ow": [
        "\"Save-and-restore\" describes what happens, but it is not the term the lecture uses; the operation is named a context switch (Topic 2).",
        "\"State switch\" is not a term in the lecture; a process changes state (ready, running, waiting), but saving/loading the CPU state is a context switch (Topic 2).",
        null,
        "One of the options is right: the lecture defines exactly this save-old/load-new operation as a context switch (Topic 2)."
       ]
      },
      {
       "type": "mcq",
       "q": "4. A solution to the problem of indefinite blockage of low-priority processes is ________.",
       "o": [
        "Starvation",
        "Ready queue",
        "Wait queue",
        "Aging"
       ],
       "a": 3,
       "why": "Starvation is the problem; aging (raising priority over time) is the solution.",
       "ow": [
        "Starvation is the problem itself (low-priority processes may never execute), not its solution (Topic 3, Priority Scheduling).",
        "The ready queue just holds processes waiting for the CPU; joining it does not stop a low-priority process from being passed over forever (Topic 2).",
        "The wait queue holds processes waiting for an event such as I/O; it does nothing to raise a starving process's priority (Topic 2).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "5. The value of the current address of the process is called",
       "o": [
        "Program counter",
        "heap",
        "data section",
        "stack section"
       ],
       "a": 0,
       "why": "The program counter holds the address of the next instruction to execute.",
       "ow": [
        null,
        "The heap holds memory allocated dynamically during run time, not the address of the next instruction (Topic 2, process in memory).",
        "The data section holds global and static variables, not the current instruction address (Topic 2).",
        "The stack holds temporary data such as function parameters, return addresses and local variables, not the program counter value (Topic 2)."
       ]
      },
      {
       "type": "mcq",
       "q": "6. Which of the following scheduling algorithms gives minimum average waiting time?",
       "o": [
        "FCFS",
        "SJF",
        "Round-robin",
        "Priority"
       ],
       "a": 1,
       "why": "SJF runs the shortest next CPU burst first, which the lecture states is optimal: it gives the minimum average waiting time for a given set of processes (Topic 3, SJF).",
       "ow": [
        "FCFS runs jobs in arrival order, so a long first job makes every short job behind it wait (the convoy effect); its average waiting time is usually higher (Topic 3).",
        null,
        "Round robin gives each process a time quantum for good response time, but its average waiting time is typically higher than SJF's (Topic 3).",
        "General priority scheduling minimises waiting only when priority equals the inverse of the burst length, which is exactly SJF; otherwise it can do worse and cause starvation (Topic 3)."
       ]
      },
      {
       "type": "mcq",
       "q": "7. The ........ scheduler selects which processes should be brought into the ready queue.",
       "o": [
        "Short-term",
        "Medium-term",
        "Long term",
        "none of the mentioned"
       ],
       "a": 2,
       "why": "The long-term (job) scheduler selects which processes are brought into the ready queue; it runs infrequently (seconds, minutes) and controls the degree of multiprogramming (Topic 2, Schedulers).",
       "ow": [
        "The short-term (CPU) scheduler picks which process already in the ready queue runs next on the CPU; it is invoked every few milliseconds (Topic 2).",
        "The medium-term scheduler swaps processes out of memory and back in to reduce the degree of multiprogramming; it does not admit new jobs to the ready queue (Topic 2).",
        null,
        "One option fits: the lecture defines the long-term (job) scheduler as the one that brings processes into the ready queue (Topic 2)."
       ]
      },
      {
       "type": "mcq",
       "q": "8. The most common secondary storage device is ________.",
       "o": [
        "random access memory",
        "solid state disks",
        "tape drives",
        "magnetic disk"
       ],
       "a": 3,
       "why": "Hard (magnetic) disks are the most common secondary storage. RAM is primary storage and tape is tertiary.",
       "ow": [
        "RAM is main (primary) memory: volatile and directly used by the CPU, not secondary storage (Topic 1, Storage Structure).",
        "SSDs are faster and becoming more popular, but the lecture names the hard (magnetic) disk as the most common secondary storage (Topic 1).",
        "Tape drives are slow, sequential tertiary/backup storage, not the common secondary storage device (Topic 1).",
        null
       ]
      },
      {
       "type": "mcq",
       "q": "9. A process that has terminated, but whose parent has not yet called ________ process.",
       "o": [
        "zombie",
        "orphan",
        "terminated",
        "init"
       ],
       "a": 0,
       "why": "A terminated process whose parent has not called wait() is a zombie.",
       "ow": [
        null,
        "An orphan is the reverse case: the parent terminated without calling wait(), while here the child terminated and the parent is still alive (Topic 2).",
        "\"Terminated\" is the normal final state; a terminated process whose entry remains because the parent has not called wait() is specifically a zombie (Topic 2).",
        "init is the first process started at boot (in Unix it later adopts orphans); it is not the name for a terminated child whose parent has not called wait() (Topic 2)."
       ]
      },
      {
       "type": "mcq",
       "q": "10. The ________ application is the application appearing on the display screen of a mobile device.",
       "o": [
        "main",
        "foreground",
        "background",
        "display"
       ],
       "a": 1,
       "why": "The foreground process is controlled via the user interface; background processes are not on the display.",
       "ow": [
        "\"Main\" is not a category in the mobile multitasking slide; the app on screen, controlled via the user interface, is the foreground process (Topic 2).",
        null,
        "Background processes are in memory and may run, but they are not on the display (Topic 2, Multitasking in Mobile Systems).",
        "\"Display\" is not a process category in the lecture; the lecture splits apps into one foreground process and background processes (Topic 2)."
       ]
      }
     ]
    },
    {
     "title": "Fifth Question · Choose true or false",
     "marks": "10 marks · 1 each",
     "items": [
      {
       "type": "tf",
       "q": "1. Flash memory is slower than DRAM but needs no power to retain its contents.",
       "a": 0,
       "why": "Flash (SSD) is nonvolatile, with an access time of about 25,000–50,000 ns vs 80–250 ns for main memory.",
       "ow": [
        null,
        "It is true: flash access is about 25,000–50,000 ns versus 80–250 ns for DRAM, and flash is nonvolatile, so it keeps data without power (Topic 1)."
       ]
      },
      {
       "type": "tf",
       "q": "2. The Process is passive entity.",
       "a": 1,
       "why": "A program is a passive entity stored on disk (an executable file); a process is an active entity, a program in execution with a program counter and resources (Topic 2, Process Concept).",
       "ow": [
        "This swaps the two: the program on disk is the passive entity, and it becomes an active process when the executable is loaded into memory (Topic 2).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "3. Interrupts may be triggered by either hardware or software.",
       "a": 0,
       "why": "Hardware interrupts come from devices; software interrupts are traps/exceptions.",
       "ow": [
        null,
        "It is true: hardware interrupts come from device controllers, and software interrupts (traps/exceptions) come from errors or user requests such as system calls (Topic 1)."
       ]
      },
      {
       "type": "tf",
       "q": "4. The operating system kernel consists of all system and application programs in a computer.",
       "a": 1,
       "why": "The kernel is the one program running at all times. Everything else is a system or application program.",
       "ow": [
        "The kernel is only \"the one program running at all times\"; everything else is a system program or an application program, not part of the kernel (Topic 1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "5. An initial bootstrap program is in the form of random-access memory (RAM).",
       "a": 1,
       "why": "The bootstrap is stored in ROM or EPROM (firmware).",
       "ow": [
        "RAM is volatile and empty at power-up, so it cannot hold the bootstrap; the bootstrap is stored in ROM or EPROM (firmware) (Topic 1, Computer Startup).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "6. Allocating and deallocating memory space as needed is not one of the activities of operating system.",
       "a": 1,
       "why": "It is explicitly one of the memory-management activities.",
       "ow": [
        "The slide lists \"allocating and deallocating memory space as needed\" as one of the OS memory-management activities, so the statement is false (Topic 1).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "7. Solid state disks are generally faster than magnetic disks.",
       "a": 0,
       "why": "The lecture states directly: \"Solid-state disks – faster than hard disks, nonvolatile\". They have no moving parts, so there is no seek or rotation delay (Topic 1, Storage Structure).",
       "ow": [
        null,
        "It is true: the slide says solid-state disks are faster than hard disks (and nonvolatile); with no moving parts they avoid seek and rotational delay (Topic 1)."
       ]
      },
      {
       "type": "tf",
       "q": "8. In the execution of parent child processes, the Parent process terminates first.",
       "a": 1,
       "why": "The parent either runs concurrently or waits until its children terminate (wait()). If it does terminate first, the child becomes an orphan or is killed by cascading termination, so \"parent terminates first\" is not the rule.",
       "ow": [
        "Not a rule: the parent may run concurrently with its children or wait() for them to finish; if it ends first, the child becomes an orphan or is killed by cascading termination (Topic 2).",
        null
       ]
      },
      {
       "type": "tf",
       "q": "9. For a single-processor system, there will never be more than one process in the Running state.",
       "a": 0,
       "why": "One CPU runs one process at a time; the others are ready or waiting.",
       "ow": [
        null,
        "It is true: one CPU core executes only one process at a time, so all other processes are in the ready or waiting state (Topic 2, Process State)."
       ]
      },
      {
       "type": "tf",
       "q": "10. Busy waiting is good as it never allows the CPU to be idle.",
       "a": 1,
       "why": "Busy waiting wastes CPU cycles in a loop that does no useful work. It is only reasonable for very fast devices.",
       "ow": [
        "Busy waiting keeps the CPU busy doing nothing useful: it loops reading the busy bit, wasting cycles that another process could use (Topic 8, Polling).",
        null
       ]
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2024/2025",
   "meta": "First term · 2 hours · 60 marks · Code CS331 (Credit) · Dr Ahmed Ibrahim, Dr Lamiaa Hassaan",
   "note": "No official answer key; everything is solved from the lectures. The scan has a student's handwritten scribbles over the burst-time column of Q2-1. The printed values (8, 4, 9, 5) are used, which is the lecture's SRTF example. Q2 says \"the processes are assumed preemptive\" but lists non-preemptive FCFS, priority and RR. Priority is solved non-preemptively; the preemptive version gives the same chart because P1 (priority 1) arrives first.",
   "sections": [
    {
     "title": "Question 1 · Answer four only",
     "marks": "24 marks · 6 each",
     "items": [
      {
       "type": "written",
       "q": "1. What is the difference between process and program?",
       "ans": "<table><tr><th>Program</th><th>Process</th></tr><tr><td>Passive entity</td><td>Active entity: a program in execution</td></tr><tr><td>Stored on disk as an executable file</td><td>Created when the executable is loaded into memory</td></tr><tr><td>Only code (instructions)</td><td>Code (text) + program counter and registers + stack + data section + heap + state (PCB)</td></tr><tr><td>One program…</td><td>…can be several processes (e.g. multiple users running the same program)</td></tr></table>",
       "why": "Topic 2, slides 3–4."
      },
      {
       "type": "written",
       "q": "2. Draw and describe the process states.",
       "ans": "<pre>        admitted            interrupt            exit\n  new ─────────► ready ◄──────────── running ─────────► terminated\n                   ▲   ───────────────►  │\n                   │   scheduler dispatch│\n   I/O or event    │                     │ I/O or event wait\n   completion      └────── waiting ◄─────┘</pre><b>new</b>: the process is being created. <b>ready</b>: waiting to be assigned to a processor. <b>running</b>: instructions are being executed. <b>waiting</b>: waiting for some event (I/O completion, signal). <b>terminated</b>: finished execution.",
       "why": "Draw the diagram with every transition labelled, then define the 5 states."
      },
      {
       "type": "written",
       "q": "3. Differentiate between external and internal fragmentation.",
       "ans": "<b>External fragmentation</b>: total memory space exists to satisfy a request, but it is <b>not contiguous</b> (holes scattered between allocated partitions). It occurs with variable partitions and segmentation. Reduced by <b>compaction</b> (only possible with dynamic relocation at execution time).<br><b>Internal fragmentation</b>: allocated memory may be slightly <b>larger than requested</b>; the difference is internal to a partition but not used. It occurs with fixed-size blocks and paging, e.g. page 2,048 B and process 72,766 B → last page uses 1,086 B → 962 B wasted.",
       "why": "Topic 4, slide 21. A numeric example earns full marks."
      },
      {
       "type": "written",
       "q": "4. What are the necessary conditions for deadlock?",
       "ans": "Deadlock can arise if four conditions hold <b>simultaneously</b>:<br>1. <b>Mutual exclusion</b>: only one process at a time can use a resource.<br>2. <b>Hold and wait</b>: a process holding at least one resource is waiting to acquire additional resources held by other processes.<br>3. <b>No preemption</b>: a resource can be released only voluntarily by the process holding it, after it has completed its task.<br>4. <b>Circular wait</b>: a set {P0, …, Pn} of waiting processes exists where P0 waits for P1, P1 for P2, …, Pn−1 for Pn and Pn for P0.",
       "why": "Topic 6, slide 3."
      },
      {
       "type": "written",
       "q": "5. Describe two of the file allocation methods (linked and indexed).",
       "ans": "<b>Linked allocation</b>: each file is a linked list of disk blocks that may be scattered anywhere. Each block contains a pointer to the next and the file ends at a null pointer; the directory holds the start (and end) block. + No external fragmentation, no compaction, no need to declare the size. − Reliability (lost or damaged pointers), locating a block takes many I/Os and seeks, space for pointers. (FAT variant: links kept in a table.)<br><b>Indexed allocation</b>: each file has its own <b>index block</b> of pointers to its data blocks; the directory points to the index block. + Random access, dynamic access without external fragmentation. − Overhead of the index block. A 256 KB file with 512-byte blocks needs only 1 index block; unbounded sizes use a linked scheme of index blocks.",
       "why": "Topic 7, slides 28–33."
      },
      {
       "type": "written",
       "q": "6. State the advantages of using DMA (Direct Memory Access).",
       "ans": "• Used for high-speed I/O devices able to transmit at close to memory speeds.<br>• Avoids programmed I/O (one byte at a time) for large data movement: the controller transfers <b>blocks</b> directly between the device and main memory <b>without CPU intervention</b> (bypasses the CPU).<br>• <b>Only one interrupt per block</b> rather than one per byte, so fewer interrupts and context switches.<br>• The CPU is free to do other work during the transfer. Cycle stealing costs a little, but it is still much more efficient.",
       "why": "Topic 1 slide 20 and Topic 8 slide 11."
      }
     ]
    },
    {
     "title": "Question 2 · Problems",
     "marks": "36 marks · 12 each",
     "items": [
      {
       "type": "written",
       "q": "1. Consider the following set of processes, with the length of the CPU-burst time in milliseconds and the priority:<br><table><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Priority</th></tr><tr><td>P1</td><td>0</td><td>8</td><td>1</td></tr><tr><td>P2</td><td>1</td><td>4</td><td>5</td></tr><tr><td>P3</td><td>2</td><td>9</td><td>2</td></tr><tr><td>P4</td><td>3</td><td>5</td><td>3</td></tr></table>The processes are assumed preemptive.<br>a. Draw four Gantt charts illustrating the execution of these processes using: preemptive SJF scheduling; non-preemptive FCFS, a priority, and RR (quantum = 4) scheduling.<br>b. What is the waiting time of each process for each of the scheduling algorithms in part a?<br>c. Which of the schedules is the minimal average waiting time?",
       "ans": "<b>Preemptive SJF (SRTF)</b>: at t = 1 P2 (4) &lt; P1's remaining 7, so P1 is preempted; at t = 5 P4 (5) &lt; P1 (7) &lt; P3 (9).<table><tr><th>P1</th><th>P2</th><th>P4</th><th>P1</th><th>P3</th></tr><tr><td>0–1</td><td>1–5</td><td>5–10</td><td>10–17</td><td>17–26</td></tr></table><table><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>0</td><td>8</td><td>17</td><td>17</td><td><b>9</b></td></tr><tr><td>P2</td><td>1</td><td>4</td><td>5</td><td>4</td><td><b>0</b></td></tr><tr><td>P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td><b>15</b></td></tr><tr><td>P4</td><td>3</td><td>5</td><td>10</td><td>7</td><td><b>2</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td></td><td>52/4 = 13</td><td><b>26/4 = 6.5</b></td></tr></table><b>FCFS</b><table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th></tr><tr><td>0–8</td><td>8–12</td><td>12–21</td><td>21–26</td></tr></table><table><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>0</td><td>8</td><td>8</td><td>8</td><td><b>0</b></td></tr><tr><td>P2</td><td>1</td><td>4</td><td>12</td><td>11</td><td><b>7</b></td></tr><tr><td>P3</td><td>2</td><td>9</td><td>21</td><td>19</td><td><b>10</b></td></tr><tr><td>P4</td><td>3</td><td>5</td><td>26</td><td>23</td><td><b>18</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td></td><td>61/4 = 15.25</td><td><b>35/4 = 8.75</b></td></tr></table><b>Priority</b> (1 = highest): P1 runs first; at t = 8 the ready processes are P3 (2), P4 (3), P2 (5).<table><tr><th>P1</th><th>P3</th><th>P4</th><th>P2</th></tr><tr><td>0–8</td><td>8–17</td><td>17–22</td><td>22–26</td></tr></table><table><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>0</td><td>8</td><td>8</td><td>8</td><td><b>0</b></td></tr><tr><td>P2</td><td>1</td><td>4</td><td>26</td><td>25</td><td><b>21</b></td></tr><tr><td>P3</td><td>2</td><td>9</td><td>17</td><td>15</td><td><b>6</b></td></tr><tr><td>P4</td><td>3</td><td>5</td><td>22</td><td>19</td><td><b>14</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td></td><td>67/4 = 16.75</td><td><b>41/4 = 10.25</b></td></tr></table><b>RR (q = 4)</b>: queue after P1's first quantum = P2, P3, P4, P1.<table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P1</th><th>P3</th><th>P4</th><th>P3</th></tr><tr><td>0–4</td><td>4–8</td><td>8–12</td><td>12–16</td><td>16–20</td><td>20–24</td><td>24–25</td><td>25–26</td></tr></table><table><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>0</td><td>8</td><td>20</td><td>20</td><td><b>12</b></td></tr><tr><td>P2</td><td>1</td><td>4</td><td>8</td><td>7</td><td><b>3</b></td></tr><tr><td>P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td><b>15</b></td></tr><tr><td>P4</td><td>3</td><td>5</td><td>25</td><td>22</td><td><b>17</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td></td><td>73/4 = 18.25</td><td><b>47/4 = 11.75</b></td></tr></table><b>c.</b> Minimal average waiting time: <b>preemptive SJF (SRTF) = 6.5 ms</b> (FCFS 8.75, priority 10.25, RR 11.75).",
       "why": "With arrival times always use WT = Completion − Arrival − Burst. The SRTF chart is exactly the lecture's example (26/4 = 6.5). In RR, processes that arrived during P1's first quantum (at 1, 2, 3) are queued before P1 returns at t = 4."
      },
      {
       "type": "written",
       "q": "2. How many page faults occur for the page-replacement of the following reference string: 5,7,6,9,7,3,7,4,9,3,7,3,9,6,9,7,6,5,7,9,6 using: FIFO, Optimal, and LRU algorithms. Note: you have 4 frames (4 pages can be in memory at a time).",
       "ans": "<b>FIFO = 10 page faults</b><table><tr><th>Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>9</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td>F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td>F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td>F</td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td></td></tr></table><br><b>Optimal = 8 page faults</b><table><tr><th>Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>9</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td></tr><tr><td>F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td></td><td></td><td></td><td>F</td><td></td><td></td><td></td><td>F</td><td></td><td></td><td></td></tr></table><br><b>LRU = 8 page faults</b><table><tr><th>Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>9</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td></tr><tr><td>F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td></td><td></td><td></td><td>F</td><td></td><td></td><td></td><td>F</td><td></td><td></td><td></td></tr></table><br>(Bold = page just loaded; F = fault.)",
       "why": "The first 4 distinct pages fill the 4 frames (4 faults). FIFO then evicts in load order (5, 7, 6, 9, 3…). OPT: at \"3\" evict 5 (next used farthest); at \"4\" evict 6; at \"6\" evict 4 or 3 (never used again); at \"5\" evict one never used again. LRU: at \"3\" evict 5; at \"4\" evict 6; at \"6\" evict 4; at \"5\" evict 3."
      },
      {
       "type": "written",
       "q": "3. Consider the following snapshot of a system, where the number of instances of resources is: A = 3, B = 14, C = 12, D = 12.<br><table><tr><th></th><th>Allocation A B C D</th><th>Max A B C D</th><th>Available A B C D</th></tr><tr><td>P0</td><td>0 0 1 2</td><td>0 0 1 2</td><td>1 5 2 0</td></tr><tr><td>P1</td><td>1 0 0 0</td><td>1 7 5 0</td><td></td></tr><tr><td>P2</td><td>1 3 5 4</td><td>2 3 5 6</td><td></td></tr><tr><td>P3</td><td>0 6 3 2</td><td>0 6 5 2</td><td></td></tr><tr><td>P4</td><td>0 0 1 4</td><td>0 6 5 6</td><td></td></tr></table>a. What is the content of the matrix Need?<br>b. Prove that the system is in a safe state or not.",
       "ans": "<b>a. Need = Max − Allocation</b><table><tr><th>Process</th><th>A B C D</th></tr><tr><td>P0</td><td>0 0 0 0</td></tr><tr><td>P1</td><td>0 7 5 0</td></tr><tr><td>P2</td><td>1 0 0 2</td></tr><tr><td>P3</td><td>0 0 2 0</td></tr><tr><td>P4</td><td>0 6 4 2</td></tr></table><b>b. Safety algorithm</b>, Work = Available = (1,5,2,0):<br>• P0: (0,0,0,0) ≤ Work ✓ → Work = (1,5,2,0) + (0,0,1,2) = <b>(1,5,3,2)</b><br>• P1: (0,7,5,0) ≤ (1,5,3,2)? ✗ (B: 7 &gt; 5)<br>• P2: (1,0,0,2) ≤ (1,5,3,2) ✓ → Work = (1,5,3,2) + (1,3,5,4) = <b>(2,8,8,6)</b><br>• P3: (0,0,2,0) ✓ → Work = (2,8,8,6) + (0,6,3,2) = <b>(2,14,11,8)</b><br>• P4: (0,6,4,2) ✓ → Work = (2,14,11,8) + (0,0,1,4) = <b>(2,14,12,12)</b><br>• P1: (0,7,5,0) ✓ → Work = (2,14,12,12) + (1,0,0,0) = <b>(3,14,12,12)</b> = total instances ✓<br>All Finish = true → the system <b>is in a safe state</b>, safe sequence <b>&lt;P0, P2, P3, P4, P1&gt;</b>.",
       "why": "Check first: Allocation column sums (2, 9, 10, 12) + Available (1, 5, 2, 0) = (3, 14, 12, 12) = totals ✓. The final Work must equal the totals, which is a good self-check. Other valid safe orders exist (e.g. P0, P3, P2, P4, P1). Any valid sequence with the Work trace earns the marks."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2023/2024",
   "meta": "Second term · 2 hours · 60 marks · Code CS331 (Credit 2022) · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan",
   "note": "No official answer key; everything is solved from the lectures. A student's handwritten working is scribbled over the burst column of Q1-a. The printed values (8, 3, 2, 1, 4) are used. The question says \"P1, P2, P3, P4\" but the table has five processes; all five are scheduled.",
   "sections": [
    {
     "title": "The First Question · Answer three only",
     "marks": "36 marks · 12 each",
     "items": [
      {
       "type": "written",
       "q": "a. Consider the following processes, with the length of the CPU-burst time: P1 = 8 (priority 3), P2 = 3 (1), P3 = 2 (2), P4 = 1 (4), P5 = 4 (5). The processes arrive in the order P1, P2, P3, P4 (P5), all at time 0.<br>1) Draw the Gantt charts illustrating the execution of these processes using SJF, RR (quantum = 1), and priority (a smaller priority number is the higher priority) scheduling.<br>2) Calculate the waiting time for each process and the average waiting time for each of the scheduling algorithms in part a.<br>3) Which of the schedules is the minimal average waiting time?",
       "ans": "<b>SJF</b><table><tr><th>P4</th><th>P3</th><th>P2</th><th>P5</th><th>P1</th></tr><tr><td>0–1</td><td>1–3</td><td>3–6</td><td>6–10</td><td>10–18</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>8</td><td>18</td><td>18</td><td><b>10</b></td></tr><tr><td>P2</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td>P3</td><td>2</td><td>3</td><td>3</td><td><b>1</b></td></tr><tr><td>P4</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td>P5</td><td>4</td><td>10</td><td>10</td><td><b>6</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>38/5 = 7.6</td><td><b>20/5 = 4</b></td></tr></table><b>RR (q = 1)</b>: rotate P1 P2 P3 P4 P5; P4 finishes at 4, P3 at 8, P2 at 11, P5 at 14, then P1 runs alone until 18.<table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P5</th><th>P1</th><th>P2</th><th>P3</th><th>P5</th><th>P1</th><th>P2</th><th>P5</th><th>P1</th><th>P5</th><th>P1</th></tr><tr><td>0–1</td><td>1–2</td><td>2–3</td><td>3–4</td><td>4–5</td><td>5–6</td><td>6–7</td><td>7–8</td><td>8–9</td><td>9–10</td><td>10–11</td><td>11–12</td><td>12–13</td><td>13–14</td><td>14–18</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>8</td><td>18</td><td>18</td><td><b>10</b></td></tr><tr><td>P2</td><td>3</td><td>11</td><td>11</td><td><b>8</b></td></tr><tr><td>P3</td><td>2</td><td>8</td><td>8</td><td><b>6</b></td></tr><tr><td>P4</td><td>1</td><td>4</td><td>4</td><td><b>3</b></td></tr><tr><td>P5</td><td>4</td><td>14</td><td>14</td><td><b>10</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>55/5 = 11</td><td><b>37/5 = 7.4</b></td></tr></table><b>Priority</b><table><tr><th>P2</th><th>P3</th><th>P1</th><th>P4</th><th>P5</th></tr><tr><td>0–3</td><td>3–5</td><td>5–13</td><td>13–14</td><td>14–18</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>8</td><td>13</td><td>13</td><td><b>5</b></td></tr><tr><td>P2</td><td>3</td><td>3</td><td>3</td><td><b>0</b></td></tr><tr><td>P3</td><td>2</td><td>5</td><td>5</td><td><b>3</b></td></tr><tr><td>P4</td><td>1</td><td>14</td><td>14</td><td><b>13</b></td></tr><tr><td>P5</td><td>4</td><td>18</td><td>18</td><td><b>14</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>53/5 = 10.6</td><td><b>35/5 = 7</b></td></tr></table><b>3)</b> Minimal average waiting time: <b>SJF = 4 ms</b> (priority 7, RR 7.4; FCFS would be 9.2).",
       "why": "All arrive at 0, so WT = completion − burst. For RR q = 1, write the full rotation and note when each process finishes. Its completion times are P4 4, P3 8, P2 11, P5 14, P1 18."
      },
      {
       "type": "written",
       "q": "b. Given five memory partitions of 100 KB, 500 KB, 200 KB, 300 KB, and 600 KB (in order), how would each of the first-fit, best-fit, and worst-fit algorithms place processes of 212 KB, 417 KB, 112 KB, and 426 KB (in order)? Which algorithm makes the most efficient use of memory?",
       "ans": "<table><tr><th>Process</th><th>First-fit</th><th>Best-fit</th><th>Worst-fit</th></tr><tr><td>212K</td><td>500K (288 left)</td><td>300K (88 left)</td><td>600K (388 left)</td></tr><tr><td>417K</td><td>600K (183 left)</td><td>500K (83 left)</td><td>500K (83 left)</td></tr><tr><td>112K</td><td>288K hole in the 500K</td><td>200K (88 left)</td><td>388K hole in the 600K</td></tr><tr><td>426K</td><td><b>must wait</b></td><td>600K (174 left)</td><td><b>must wait</b></td></tr></table><b>Best-fit</b> is the most efficient here: it is the only algorithm that allocates all four processes.",
       "why": "The lecture example exactly."
      },
      {
       "type": "written",
       "q": "c. How many page faults occur for the page-replacement of the following reference string: 5,7,6,9,7,3,7,4,9,3,7,3,9,6,9,7,6,5,7,6 using: FIFO, Optimal, and LRU algorithms. Note: you have 4 frames (4 pages can be in memory at a time).",
       "ans": "<b>FIFO = 10 page faults</b><table><tr><th>Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td>F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td>F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td>F</td><td>F</td><td></td><td></td><td>F</td><td></td><td></td></tr></table><br><b>Optimal = 8 page faults</b><table><tr><th>Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td>F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td></td><td></td><td></td><td>F</td><td></td><td></td><td></td><td>F</td><td></td><td></td></tr></table><br><b>LRU = 8 page faults</b><table><tr><th>Ref</th><th>5</th><th>7</th><th>6</th><th>9</th><th>7</th><th>3</th><th>7</th><th>4</th><th>9</th><th>3</th><th>7</th><th>3</th><th>9</th><th>6</th><th>9</th><th>7</th><th>6</th><th>5</th><th>7</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td>5</td><td>5</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td>F2</td><td></td><td><b>7</b></td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td><td>7</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>4</b></td><td>4</td><td>4</td><td>4</td><td>4</td><td>4</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>F4</td><td></td><td></td><td></td><td><b>9</b></td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td><td>9</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td></td><td></td><td></td><td>F</td><td></td><td></td><td></td><td>F</td><td></td><td></td></tr></table>",
       "why": "Same as the 2024/25 string without its second-to-last \"9\" (a hit there), so the counts are the same (10 / 8 / 8). Here LRU happens to equal Optimal."
      },
      {
       "type": "written",
       "q": "d. Consider the following snapshot of a system: A (7 instances), B (2 instances), and C (6 instances).<br><table><tr><th></th><th>Allocation A B C</th><th>Max A B C</th><th>Available A B C</th></tr><tr><td>P0</td><td>0 1 0</td><td>0 1 0</td><td>0 0 0</td></tr><tr><td>P1</td><td>2 0 0</td><td>4 0 2</td><td></td></tr><tr><td>P2</td><td>3 0 3</td><td>3 0 3</td><td></td></tr><tr><td>P3</td><td>2 1 1</td><td>3 1 1</td><td></td></tr><tr><td>P4</td><td>0 0 2</td><td>0 0 4</td><td></td></tr></table>Answer the following questions using the banker's algorithm: 1) What is the content of the matrix Need? 2) Is the system in a safe state?",
       "ans": "<b>1) Need = Max − Allocation</b>: P0 (0,0,0), P1 (2,0,2), P2 (0,0,0), P3 (1,0,0), P4 (0,0,2).<br><b>2)</b> Work = (0,0,0):<br>• P0 (0,0,0) ✓ → Work = (0,1,0)<br>• P1 (2,0,2)? ✗<br>• P2 (0,0,0) ✓ → Work = (0,1,0) + (3,0,3) = (3,1,3)<br>• P3 (1,0,0) ✓ → (3,1,3) + (2,1,1) = (5,2,4)<br>• P4 (0,0,2) ✓ → (5,2,4) + (0,0,2) = (5,2,6)<br>• P1 (2,0,2) ✓ → (5,2,6) + (2,0,0) = (7,2,6) = totals ✓<br><b>Safe</b>, sequence <b>&lt;P0, P2, P3, P4, P1&gt;</b>.",
       "why": "Even with Available = 0 the system can be safe, because P0 and P2 need nothing more and release their resources. Compare the 2025/26 paper, where Max P2 = 3 0 4 makes it unsafe."
      }
     ]
    },
    {
     "title": "The Second Question",
     "marks": "24 marks · 6 each",
     "items": [
      {
       "type": "written",
       "q": "a. What are the operating system goals?",
       "ans": "1. <b>Execute user programs</b> and make solving user problems easier.<br>2. Make the computer system <b>convenient</b> to use.<br>3. Use the computer hardware in an <b>efficient</b> manner.",
       "why": "Topic 1, slide 3."
      },
      {
       "type": "written",
       "q": "b. Describe the differences among short-term, medium-term, and long-term scheduling.",
       "ans": "<table><tr><th></th><th>Short-term (CPU scheduler)</th><th>Medium-term</th><th>Long-term (job scheduler)</th></tr><tr><td>Function</td><td>Selects which ready process executes next and allocates the CPU</td><td>Removes processes from memory to disk and later brings them back to continue (swapping)</td><td>Selects which processes are brought into the ready queue</td></tr><tr><td>Frequency</td><td>Very frequent (ms), so must be fast</td><td>Occasional</td><td>Infrequent (seconds, minutes), so may be slow</td></tr><tr><td>Effect</td><td>Decides CPU allocation</td><td>Decreases the degree of multiprogramming</td><td>Controls the degree of multiprogramming</td></tr></table>",
       "why": "Topic 2, slides 12–13."
      },
      {
       "type": "written",
       "q": "c. State the types of the file Allocation Methods and describe in details the Indexed Allocation.",
       "ans": "Types: <b>contiguous</b>, <b>linked</b>, <b>indexed</b> allocation.<br><br><b>Indexed allocation</b>: each file has its own <b>index block(s)</b>, an array of pointers to its data blocks (logical view: an index table pointing to scattered blocks). The directory entry holds the index block number, e.g. jeep → index block 19 containing 9, 16, 1, 10, 25, −1, … . The i-th entry points to the i-th block of the file.<br>• Needs an index table.<br>• Supports <b>random (direct) access</b>.<br>• Dynamic access <b>without external fragmentation</b>, but has the <b>overhead of the index block</b>.<br>• Example: a file of at most 256 KB with 512-byte blocks → 512 blocks → only <b>1 index block</b> is needed.<br>• Files of unbounded length: <b>linked scheme</b>, where index blocks are linked together (no size limit).",
       "why": "Topic 7, slides 26 and 31–33."
      },
      {
       "type": "written",
       "q": "d. State the Six Steps Process to Perform DMA Transfer.",
       "ans": "1. Device driver is told to transfer disk data to buffer at address X.<br>2. Device driver tells disk controller to transfer C bytes from disk to buffer at address X.<br>3. Disk controller initiates DMA transfer.<br>4. Disk controller sends each byte to DMA controller.<br>5. DMA controller transfers bytes to buffer X, increasing memory address and decreasing C until C = 0.<br>6. When C = 0, DMA interrupts CPU to signal transfer completion.",
       "why": "Topic 8, slide 12."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2022/2023",
   "meta": "Second term · 2 hours · 50 marks · Operating Systems 1, Code CS203 (Credit), second level · Dr Ahmed Ibrahim, Prof. Dr. Mahmoud Gad Allah",
   "note": "No official answer key; everything is solved from the lectures. This is the older course code (Operating Systems 1), but the content is identical to CS331/CS332.",
   "sections": [
    {
     "title": "First Question · Answer three only",
     "marks": "30 marks · 10 each",
     "items": [
      {
       "type": "written",
       "q": "a. Consider the following set of processes, with the length of the CPU-burst time given in milliseconds: P0 = 10 (priority 5), P1 = 7 (1), P2 = 3 (3), P3 = 6 (4), P4 = 5 (2). The processes are assumed to have arrived in the order P0, P1, P2, P3, P4, all at time 0.<br>1. Draw four Gantt charts using FCFS, SJF, priority (smaller number = higher priority), and RR (quantum = 2).<br>2. What is the waiting time of each process for all of the previous scheduling algorithms?<br>3. Which of the schedules is the minimal average waiting time?",
       "ans": "<b>FCFS</b><table><tr><th>P0</th><th>P1</th><th>P2</th><th>P3</th><th>P4</th></tr><tr><td>0–10</td><td>10–17</td><td>17–20</td><td>20–26</td><td>26–31</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P0</td><td>10</td><td>10</td><td>10</td><td><b>0</b></td></tr><tr><td>P1</td><td>7</td><td>17</td><td>17</td><td><b>10</b></td></tr><tr><td>P2</td><td>3</td><td>20</td><td>20</td><td><b>17</b></td></tr><tr><td>P3</td><td>6</td><td>26</td><td>26</td><td><b>20</b></td></tr><tr><td>P4</td><td>5</td><td>31</td><td>31</td><td><b>26</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>104/5 = 20.8</td><td><b>73/5 = 14.6</b></td></tr></table><b>SJF</b><table><tr><th>P2</th><th>P4</th><th>P3</th><th>P1</th><th>P0</th></tr><tr><td>0–3</td><td>3–8</td><td>8–14</td><td>14–21</td><td>21–31</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P0</td><td>10</td><td>31</td><td>31</td><td><b>21</b></td></tr><tr><td>P1</td><td>7</td><td>21</td><td>21</td><td><b>14</b></td></tr><tr><td>P2</td><td>3</td><td>3</td><td>3</td><td><b>0</b></td></tr><tr><td>P3</td><td>6</td><td>14</td><td>14</td><td><b>8</b></td></tr><tr><td>P4</td><td>5</td><td>8</td><td>8</td><td><b>3</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>77/5 = 15.4</td><td><b>46/5 = 9.2</b></td></tr></table><b>Priority</b><table><tr><th>P1</th><th>P4</th><th>P2</th><th>P3</th><th>P0</th></tr><tr><td>0–7</td><td>7–12</td><td>12–15</td><td>15–21</td><td>21–31</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P0</td><td>10</td><td>31</td><td>31</td><td><b>21</b></td></tr><tr><td>P1</td><td>7</td><td>7</td><td>7</td><td><b>0</b></td></tr><tr><td>P2</td><td>3</td><td>15</td><td>15</td><td><b>12</b></td></tr><tr><td>P3</td><td>6</td><td>21</td><td>21</td><td><b>15</b></td></tr><tr><td>P4</td><td>5</td><td>12</td><td>12</td><td><b>7</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>86/5 = 17.2</td><td><b>55/5 = 11</b></td></tr></table><b>RR (q = 2)</b><table><tr><th>P0</th><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P0</th><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P0</th><th>P1</th><th>P3</th><th>P4</th><th>P0</th><th>P1</th><th>P0</th></tr><tr><td>0–2</td><td>2–4</td><td>4–6</td><td>6–8</td><td>8–10</td><td>10–12</td><td>12–14</td><td>14–15</td><td>15–17</td><td>17–19</td><td>19–21</td><td>21–23</td><td>23–25</td><td>25–26</td><td>26–28</td><td>28–29</td><td>29–31</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P0</td><td>10</td><td>31</td><td>31</td><td><b>21</b></td></tr><tr><td>P1</td><td>7</td><td>29</td><td>29</td><td><b>22</b></td></tr><tr><td>P2</td><td>3</td><td>15</td><td>15</td><td><b>12</b></td></tr><tr><td>P3</td><td>6</td><td>25</td><td>25</td><td><b>19</b></td></tr><tr><td>P4</td><td>5</td><td>26</td><td>26</td><td><b>21</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>126/5 = 25.2</td><td><b>95/5 = 19</b></td></tr></table><b>3.</b> Minimal average waiting time: <b>SJF = 9.2 ms</b> (FCFS 14.6, priority 11, RR 19).",
       "why": "RR trace: round 1 P0 P1 P2 P3 P4 (0–10); round 2 P0 P1, then P2 finishes at 15, P3, P4 (to 19); round 3 P0, P1, then P3 finishes at 25, P4 at 26; then P0 26–28, P1 finishes at 29, P0 finishes at 31."
      },
      {
       "type": "written",
       "q": "b. Given four memory partitions of 150 KB, 500 KB, 300 KB, and 600 KB (in order), how would each of the first-fit, best-fit, and worst-fit algorithms place processes of 230 KB, 420 KB, 130 KB, and 450 KB (in order)? Which algorithm makes the most efficient use of memory?",
       "ans": "<table><tr><th>Process</th><th>First-fit</th><th>Best-fit</th><th>Worst-fit</th></tr><tr><td>230K</td><td>500K (270 left)</td><td>300K (70 left)</td><td>600K (370 left)</td></tr><tr><td>420K</td><td>600K (180 left)</td><td>500K (80 left)</td><td>500K (80 left)</td></tr><tr><td>130K</td><td>150K (20 left)</td><td>150K (20 left)</td><td>370K hole in the 600K (240 left)</td></tr><tr><td>450K</td><td><b>must wait</b> (holes 20, 270, 300, 180)</td><td>600K (150 left)</td><td><b>must wait</b> (largest hole 300)</td></tr></table><b>Best-fit</b> makes the most efficient use of memory: all four processes are placed.",
       "why": "In first-fit, 130K goes into the 150K partition because it is the FIRST hole in order that is big enough, even though the 270K leftover also fits."
      },
      {
       "type": "written",
       "q": "c. How many page faults occur for the page-replacement of the following reference string: 5,8,6,2,8,3,8,4,2,3,8,3,8,3,2,6,2,8,6,5,8,6 using FIFO, Optimal, and LRU algorithms; you have 3 frames.",
       "ans": "<b>FIFO = 15</b><table><tr><th>Ref</th><th>5</th><th>8</th><th>6</th><th>2</th><th>8</th><th>3</th><th>8</th><th>4</th><th>2</th><th>3</th><th>8</th><th>3</th><th>8</th><th>3</th><th>2</th><th>6</th><th>2</th><th>8</th><th>6</th><th>5</th><th>8</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td>F2</td><td></td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td><b>8</b></td><td>8</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td><b>8</b></td><td>8</td><td>8</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>6</b></td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td></td><td></td><td>F</td><td>F</td><td></td><td></td><td>F</td><td>F</td><td>F</td></tr></table><br><b>Optimal = 9</b><table><tr><th>Ref</th><th>5</th><th>8</th><th>6</th><th>2</th><th>8</th><th>3</th><th>8</th><th>4</th><th>2</th><th>3</th><th>8</th><th>3</th><th>8</th><th>3</th><th>2</th><th>6</th><th>2</th><th>8</th><th>6</th><th>5</th><th>8</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td>F2</td><td></td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td><b>4</b></td><td>4</td><td>4</td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td></td><td></td><td>F</td><td></td><td></td><td></td><td>F</td><td></td><td></td></tr></table><br><b>LRU = 12</b><table><tr><th>Ref</th><th>5</th><th>8</th><th>6</th><th>2</th><th>8</th><th>3</th><th>8</th><th>4</th><th>2</th><th>3</th><th>8</th><th>3</th><th>8</th><th>3</th><th>2</th><th>6</th><th>2</th><th>8</th><th>6</th><th>5</th><th>8</th><th>6</th></tr><tr><td>F1</td><td><b>5</b></td><td>5</td><td>5</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td><b>6</b></td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td><td>6</td></tr><tr><td>F2</td><td></td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td>8</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td><b>8</b></td><td>8</td><td>8</td><td>8</td><td>8</td></tr><tr><td>F3</td><td></td><td></td><td><b>6</b></td><td>6</td><td>6</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>5</b></td><td>5</td><td>5</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td></td><td></td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td></tr></table>",
       "why": "This is the lecture string with the pages renamed (7→5, 0→8, 1→6), so the answers are the lecture's 15 / 9 / 12."
      },
      {
       "type": "written",
       "q": "d. Consider the following snapshot of a system, where the number of instances of resources is A = 3, B = 14, C = 12, and you have 5 processes.<br><table><tr><th></th><th>Allocation A B C</th><th>Max A B C</th><th>Available A B C</th></tr><tr><td>P0</td><td>0 0 1</td><td>0 0 1</td><td>1 5 2</td></tr><tr><td>P1</td><td>1 0 0</td><td>1 7 5</td><td></td></tr><tr><td>P2</td><td>1 3 5</td><td>2 3 5</td><td></td></tr><tr><td>P3</td><td>0 6 3</td><td>0 6 5</td><td></td></tr><tr><td>P4</td><td>0 0 1</td><td>0 6 5</td><td></td></tr></table>1. What is the content of the matrix Need? 2. Prove that the system is in a safe state or not.",
       "ans": "<b>1. Need</b>: P0 (0,0,0), P1 (0,7,5), P2 (1,0,0), P3 (0,0,2), P4 (0,6,4).<br><b>2.</b> Work = (1,5,2):<br>• P0 ✓ → (1,5,3)<br>• P1 (0,7,5)? ✗ (B)<br>• P2 (1,0,0) ✓ → (1,5,3) + (1,3,5) = (2,8,8)<br>• P3 (0,0,2) ✓ → (2,8,8) + (0,6,3) = (2,14,11)<br>• P4 (0,6,4) ✓ → (2,14,11) + (0,0,1) = (2,14,12)<br>• P1 (0,7,5) ✓ → (2,14,12) + (1,0,0) = (3,14,12) = totals ✓<br><b>Safe</b>, sequence <b>&lt;P0, P2, P3, P4, P1&gt;</b>.",
       "why": "Totals check: Allocation sums (2, 9, 10) + Available (1, 5, 2) = (3, 14, 12) ✓."
      }
     ]
    },
    {
     "title": "Second Question · Answer five only",
     "marks": "20 marks · 4 each",
     "items": [
      {
       "type": "written",
       "q": "a. What is the Operating System Definition?",
       "ans": "A program that acts as an intermediary between the user and the computer hardware. OS is a <b>resource allocator</b> (manages all resources; decides between conflicting requests for efficient and fair use) and a <b>control program</b> (controls execution of programs to prevent errors and improper use). The one program running at all times is the <b>kernel</b>; everything else is a system program or an application program.",
       "why": "Topic 1."
      },
      {
       "type": "written",
       "q": "b. Describe the differences among short-term, medium-term, and long-term scheduling.",
       "ans": "Short-term (CPU scheduler): selects the next ready process for the CPU; runs every few ms, so it must be fast.<br>Medium-term: swaps processes out of memory to disk and back in, to decrease the degree of multiprogramming.<br>Long-term (job scheduler): selects which processes enter the ready queue; runs infrequently (seconds, minutes); controls the degree of multiprogramming.",
       "why": "Topic 2."
      },
      {
       "type": "written",
       "q": "c. Differentiate between Pre-emptive and Non-pre-emptive Scheduling.",
       "ans": "<b>Non-preemptive</b>: scheduling happens only when a process switches from running to waiting or terminates (cases 1 and 4). Once a process has the CPU it keeps it until it releases it. Examples: FCFS, SJF, non-preemptive priority.<br><b>Preemptive</b>: scheduling also happens when a process goes running → ready or waiting → ready (cases 2 and 3), so the CPU can be taken away. Examples: RR, SRTF, preemptive priority. It can cause race conditions on shared data. Used by Windows, macOS, Linux and UNIX.",
       "why": "Topic 3, slides 3–5."
      },
      {
       "type": "written",
       "q": "d. Differentiate between Paging and Segmentation.",
       "ans": "<table><tr><th>Paging</th><th>Segmentation</th></tr><tr><td>Fixed-size pages/frames</td><td>Variable-size logical segments</td></tr><tr><td>Invisible to the user</td><td>Matches the user's view (main, stack, functions…)</td></tr><tr><td>Address (page p, offset d); page table maps p → frame</td><td>Address (segment s, offset d); segment table holds base + limit</td></tr><tr><td>No external fragmentation; internal fragmentation</td><td>No internal; external fragmentation</td></tr></table>",
       "why": "Topic 4."
      },
      {
       "type": "written",
       "q": "e. What are the four Necessary Conditions for Deadlock? And how to prevent it?",
       "ans": "<b>Conditions</b>: mutual exclusion, hold and wait, no preemption, circular wait (all four simultaneously).<br><b>Prevention</b> (deny one condition):<br>• Mutual exclusion: not required for sharable resources (read-only files), but must hold for non-sharable ones.<br>• Hold and wait: request all resources before execution, or only when holding none (low utilization, starvation).<br>• No preemption: a process that cannot get a requested resource releases all the resources it holds.<br>• Circular wait: total ordering of resource types; request in increasing order.",
       "why": "Topic 6."
      },
      {
       "type": "written",
       "q": "f. Describe the file Allocation Methods.",
       "ans": "<b>Contiguous</b>: a file occupies contiguous blocks; the directory keeps start + length; best performance; problems: external fragmentation, must know the size, compaction.<br><b>Linked</b>: a linked list of scattered blocks, each with a pointer to the next; no external fragmentation, no size needed; poor reliability, slow access, pointer space (FAT variant).<br><b>Indexed</b>: an index block per file holds pointers to its blocks; random access without external fragmentation; index-block overhead.",
       "why": "Topic 7."
      },
      {
       "type": "written",
       "q": "g. What are the various kinds of performance overheads associated with servicing an interrupt?",
       "ans": "When an interrupt occurs, the currently executing process is interrupted and its <b>state is stored in its PCB</b>. The <b>interrupt service routine</b> is then run to deal with the interrupt. On completion, the <b>state of the process is restored</b> and the process resumes. So the overheads are the cost of <b>saving and restoring process state</b> (context switches) plus executing the handler (and data copying).",
       "why": "Topic 8, slide 16."
      }
     ]
    }
   ]
  },
  {
   "title": "Final Exam 2021/2022",
   "meta": "Second term · 2 hours · 50 marks · Operating Systems I, Code CS203 (Credit), second level · Dr Ahmed Ibrahim, Prof. Dr. Mahmoud Gad Allah",
   "note": "No official answer key; everything is solved from the lectures. Page 1 of the PDF is a student's handwritten \"for final\" note (four problem types: CPU scheduling, memory allocation, FIFO/Optimal/LRU and deadlock, plus one theory question per topic) and is not part of the exam.",
   "sections": [
    {
     "title": "The First Question · Answer five only",
     "marks": "20 marks · 4 each",
     "items": [
      {
       "type": "written",
       "q": "1. What are the differences between a trap and an interrupt?",
       "ans": "<b>Interrupt</b>: usually generated by <b>hardware</b> (e.g. a device controller finishing I/O); asynchronous; transfers control to the interrupt service routine through the interrupt vector.<br><b>Trap (exception)</b>: a <b>software-generated interrupt</b> caused either by an <b>error</b> (division by zero, invalid memory access) or by a <b>user request</b> for an OS service (system call); synchronous with the executing program.",
       "why": "Topic 1, slides 12 and 25."
      },
      {
       "type": "written",
       "q": "2. List three services provided by an operating system that are designed to enforce protection between different processes running concurrently in the system.",
       "ans": "1. <b>Dual-mode operation / privileged instructions</b>: user processes run in user mode and cannot execute privileged instructions (I/O, timer, memory-management registers); only the kernel can.<br>2. <b>Memory protection</b>: base and limit (relocation) registers or page/segment tables, so a process can access only its own address space; any other access traps.<br>3. <b>CPU protection with a timer</b>: the timer interrupts a process that runs too long or loops forever, so the OS regains control and no process can monopolize the CPU.<br>(Also: I/O only through system calls; file access control via user/group IDs.)",
       "why": "This combines Topic 1 (dual mode, timer), Topic 4 (base/limit) and protection. Any three well-explained mechanisms earn the marks."
      },
      {
       "type": "written",
       "q": "3. Draw and Describe the process states.",
       "ans": "<pre>new --admitted--> ready --scheduler dispatch--> running --exit--> terminated\nready <--interrupt-- running\nrunning --I/O or event wait--> waiting --I/O or event completion--> ready</pre>new: being created; ready: waiting to be assigned to a processor; running: instructions being executed; waiting: waiting for some event; terminated: finished.",
       "why": "Topic 2, slide 5."
      },
      {
       "type": "written",
       "q": "4. Describe the shared-memory model and the message-passing model.",
       "ans": "<b>Shared memory</b>: an area of memory shared among the processes that wish to communicate. Communication is under the control of the user processes, not the OS. The major issue is synchronizing their actions (e.g. the bounded-buffer producer–consumer with in/out indices, which can use only BUFFER_SIZE − 1 slots). It is fast.<br><b>Message passing</b>: processes communicate and synchronize without shared variables, using send(message) and receive(message) over a communication link. The link is physical (shared memory, bus, network) or logical: direct (send(P, msg)) or indirect via mailboxes (send(A, msg)); blocking (synchronous) or non-blocking (asynchronous); zero, bounded or unbounded buffering.",
       "why": "Topic 2, IPC slides."
      },
      {
       "type": "written",
       "q": "5. Differentiate between Paging and Segmentation.",
       "ans": "Paging: fixed-size pages, invisible to the user, (p, d) address, page table, internal fragmentation only.<br>Segmentation: variable-size logical segments (user view), (s, d) address, segment table with base and limit, external fragmentation only; natural protection and sharing per segment.",
       "why": "Topic 4."
      },
      {
       "type": "written",
       "q": "6. What are Necessary Conditions for Deadlock?",
       "ans": "Mutual exclusion; hold and wait; no preemption; circular wait. All four must hold simultaneously (see Topic 6 definitions).",
       "why": "Topic 6, slide 3."
      },
      {
       "type": "written",
       "q": "7. What are the file Allocation Methods?",
       "ans": "Contiguous (start + length; fast; external fragmentation), linked (list of scattered blocks with pointers; no external fragmentation; slow direct access, reliability), indexed (index block of pointers; random access; index overhead).",
       "why": "Topic 7."
      },
      {
       "type": "written",
       "q": "8. State the advantages of using DMA (Direct Memory Access).",
       "ans": "Transfers blocks directly between device and memory without CPU intervention; one interrupt per block instead of per byte; frees the CPU for other work; suits high-speed devices transferring at near memory speed; more efficient than programmed I/O despite cycle stealing.",
       "why": "Topic 8."
      }
     ]
    },
    {
     "title": "The Second Question · Answer three only",
     "marks": "30 marks · 10 each",
     "items": [
      {
       "type": "written",
       "q": "1. Consider the following set of processes, with the length of the CPU-burst time in milliseconds: P1 = 10 (priority 3), P2 = 1 (1), P3 = 2 (3), P4 = 1 (4), P5 = 5 (2). The processes arrived in the order P1, P2, P3, P4, P5, all at time 0.<br>a. Draw four Gantt charts using FCFS, SJF, a non-preemptive priority (smaller number = higher priority), and RR (quantum = 1).<br>b. What is the waiting time of each process for each of the scheduling algorithms in part a?",
       "ans": "<b>FCFS</b><table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P5</th></tr><tr><td>0–10</td><td>10–11</td><td>11–13</td><td>13–14</td><td>14–19</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>10</td><td>10</td><td>10</td><td><b>0</b></td></tr><tr><td>P2</td><td>1</td><td>11</td><td>11</td><td><b>10</b></td></tr><tr><td>P3</td><td>2</td><td>13</td><td>13</td><td><b>11</b></td></tr><tr><td>P4</td><td>1</td><td>14</td><td>14</td><td><b>13</b></td></tr><tr><td>P5</td><td>5</td><td>19</td><td>19</td><td><b>14</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>67/5 = 13.4</td><td><b>48/5 = 9.6</b></td></tr></table><b>SJF</b> (tie P2/P4 = 1 → P2 first)<table><tr><th>P2</th><th>P4</th><th>P3</th><th>P5</th><th>P1</th></tr><tr><td>0–1</td><td>1–2</td><td>2–4</td><td>4–9</td><td>9–19</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>10</td><td>19</td><td>19</td><td><b>9</b></td></tr><tr><td>P2</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td>P3</td><td>2</td><td>4</td><td>4</td><td><b>2</b></td></tr><tr><td>P4</td><td>1</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td>P5</td><td>5</td><td>9</td><td>9</td><td><b>4</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>35/5 = 7</td><td><b>16/5 = 3.2</b></td></tr></table><b>Non-preemptive priority</b> (P1 and P3 both have priority 3 → FCFS order: P1 before P3)<table><tr><th>P2</th><th>P5</th><th>P1</th><th>P3</th><th>P4</th></tr><tr><td>0–1</td><td>1–6</td><td>6–16</td><td>16–18</td><td>18–19</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>10</td><td>16</td><td>16</td><td><b>6</b></td></tr><tr><td>P2</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td>P3</td><td>2</td><td>18</td><td>18</td><td><b>16</b></td></tr><tr><td>P4</td><td>1</td><td>19</td><td>19</td><td><b>18</b></td></tr><tr><td>P5</td><td>5</td><td>6</td><td>6</td><td><b>1</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>60/5 = 12</td><td><b>41/5 = 8.2</b></td></tr></table><b>RR (q = 1)</b><table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P5</th><th>P1</th><th>P3</th><th>P5</th><th>P1</th><th>P5</th><th>P1</th><th>P5</th><th>P1</th><th>P5</th><th>P1</th></tr><tr><td>0–1</td><td>1–2</td><td>2–3</td><td>3–4</td><td>4–5</td><td>5–6</td><td>6–7</td><td>7–8</td><td>8–9</td><td>9–10</td><td>10–11</td><td>11–12</td><td>12–13</td><td>13–14</td><td>14–19</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>10</td><td>19</td><td>19</td><td><b>9</b></td></tr><tr><td>P2</td><td>1</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td>P3</td><td>2</td><td>7</td><td>7</td><td><b>5</b></td></tr><tr><td>P4</td><td>1</td><td>4</td><td>4</td><td><b>3</b></td></tr><tr><td>P5</td><td>5</td><td>14</td><td>14</td><td><b>9</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>46/5 = 9.2</td><td><b>27/5 = 5.4</b></td></tr></table>Minimum average waiting time: <b>SJF (3.2 ms)</b>.",
       "why": "This is the textbook (Silberschatz 5.x) data set. The lecture's priority example uses the same bursts with P3 = 4 and P4 = 5, which gives the same 8.2 chart."
      },
      {
       "type": "written",
       "q": "2. Given five memory partitions of 150 KB, 500 KB, 250 KB, 300 KB, and 600 KB (in order), how would each of the first-fit, best-fit, and worst-fit algorithms place processes of 212 KB, 417 KB, 112 KB, and 426 KB (in order)? Which algorithm makes the most efficient use of memory?",
       "ans": "<table><tr><th>Process</th><th>First-fit</th><th>Best-fit</th><th>Worst-fit</th></tr><tr><td>212K</td><td>500K (288 left)</td><td>250K (38 left)</td><td>600K (388 left)</td></tr><tr><td>417K</td><td>600K (183 left)</td><td>500K (83 left)</td><td>500K (83 left)</td></tr><tr><td>112K</td><td>150K (38 left)</td><td>150K (38 left)</td><td>388K hole in the 600K (276 left)</td></tr><tr><td>426K</td><td><b>must wait</b> (holes 38, 288, 250, 300, 183)</td><td>600K (174 left)</td><td><b>must wait</b> (largest hole 300)</td></tr></table><b>Best-fit</b> is the most efficient: it is the only one that places all four.",
       "why": "Note the partitions differ from the lecture (150 and 250 instead of 100 and 200). With first-fit, 112K now goes into the 150K partition (the first one that fits), not into the 288K leftover."
      },
      {
       "type": "written",
       "q": "3. How many page faults occur for the page-replacement of the following reference string: 7,0,1,2,0,3,0,4,2,3,0,3,0,3,2,1 using 1) FIFO 2) Optimal 3) LRU algorithms; you have 3 frames.",
       "ans": "<b>FIFO = 11</b><table><tr><th>Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td>F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td>F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td>1</td><td><b>0</b></td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td></td><td></td><td>F</td></tr></table><br><b>Optimal = 8</b><table><tr><th>Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td>F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td><b>1</b></td></tr><tr><td>F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td></td><td></td><td>F</td><td></td><td></td><td></td><td></td><td>F</td></tr></table><br><b>LRU = 10</b><table><tr><th>Ref</th><th>7</th><th>0</th><th>1</th><th>2</th><th>0</th><th>3</th><th>0</th><th>4</th><th>2</th><th>3</th><th>0</th><th>3</th><th>0</th><th>3</th><th>2</th><th>1</th></tr><tr><td>F1</td><td><b>7</b></td><td>7</td><td>7</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td><b>4</b></td><td>4</td><td>4</td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>1</b></td></tr><tr><td>F2</td><td></td><td><b>0</b></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><b>3</b></td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td><td>3</td></tr><tr><td>F3</td><td></td><td></td><td><b>1</b></td><td>1</td><td>1</td><td><b>3</b></td><td>3</td><td>3</td><td><b>2</b></td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td><td>2</td></tr><tr><td>Fault</td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td>F</td><td></td><td>F</td><td>F</td><td>F</td><td>F</td><td></td><td></td><td></td><td></td><td>F</td></tr></table>",
       "why": "These are the first 16 references of the lecture string. The extra \"0,3\" compared with the 2026 string are both hits, so the counts equal the 2026 answers (11 / 8 / 10)."
      },
      {
       "type": "written",
       "q": "4. Consider the following snapshot of a system, where the number of instances of resources is A = 3, B = 14, C = 12, D = 12. Allocation: P0 0012, P1 1000, P2 1354, P3 0632, P4 0014. Max: P0 0012, P1 1750, P2 2356, P3 0652, P4 0656. Available: 1520.<br>a. What is the content of the matrix Need? b. Prove that the system is in a safe state or not.",
       "ans": "<b>a. Need</b>: P0 0000, P1 0750, P2 1002, P3 0020, P4 0642.<br><b>b.</b> Work 1520 → P0 → 1532 → P2 (1002 ≤ 1532) → 2886 → P3 (0020) → 2 14 11 8 → P4 (0642) → 2 14 12 12 → P1 (0750) → 3 14 12 12.<br><b>Safe</b>: &lt;P0, P2, P3, P4, P1&gt;.",
       "why": "The same snapshot appears in the 2024/25 final. See that paper for the step-by-step Work vectors."
      }
     ]
    }
   ]
  },
  {
   "title": "Midterm 2021/2022 · Models A and B",
   "meta": "Second mid-term · 1 hour · 20 marks · Operating System (I), Code CS 203 · Dr Ahmed Ibrahim, Prof. Dr. Mahmoud Gad Allah",
   "note": "No official answer key; everything is solved from the lectures. Both models use the Topic 3 review-question data set (P1 = 10, P2 = 3, P3 = 2, P4 = 1).",
   "sections": [
    {
     "title": "Model A · Question 1 · Answer only three parts",
     "marks": "12 marks · 4 each",
     "items": [
      {
       "type": "written",
       "q": "a. What is the Operating System Definition?",
       "ans": "An intermediary between the user and the hardware; a resource allocator (manages resources, resolves conflicting requests efficiently and fairly) and a control program (controls execution to prevent errors and improper use). The kernel is the one program running at all times; everything else is a system program or an application program.",
       "why": "Topic 1."
      },
      {
       "type": "written",
       "q": "b. What is the difference between Protection and Security?",
       "ans": "<b>Protection</b>: any mechanism for controlling access of processes or users to resources defined by the OS (e.g. user IDs, group IDs, file permissions, memory protection).<br><b>Security</b>: defense of the system against internal and external attacks such as denial-of-service, viruses, identity theft and theft of service.",
       "why": "Topic 1, slide 36."
      },
      {
       "type": "written",
       "q": "c. Describe the differences between I/O-bound and CPU-bound programs.",
       "ans": "<b>I/O-bound</b>: spends more time doing I/O than computation; many short CPU bursts.<br><b>CPU-bound</b>: spends more time doing computation; few very long CPU bursts.<br>The long-term scheduler should pick a good mix of both.",
       "why": "Topic 2, slide 12."
      },
      {
       "type": "written",
       "q": "d. Discuss the Scheduling Criteria.",
       "ans": "CPU utilization (max), throughput (max: processes completed per time unit), turnaround time (min: time to execute a process), waiting time (min: time in the ready queue), response time (min: time from request to first response).",
       "why": "Topic 3, slides 7–8."
      }
     ]
    },
    {
     "title": "Model A · Question 2",
     "marks": "8 marks",
     "items": [
      {
       "type": "written",
       "q": "Processes P1 = 10 (priority 3), P2 = 3 (1), P3 = 2 (2), P4 = 1 (4), in the order P1, P2, P3, P4, all at time 0.<br>a. Draw the Gantt charts using FCFS and priority (smaller number = higher priority).<br>b. Calculate the waiting time for each process and the average waiting time for each algorithm.",
       "ans": "<b>FCFS</b><table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th></tr><tr><td>0–10</td><td>10–13</td><td>13–15</td><td>15–16</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>10</td><td>10</td><td>10</td><td><b>0</b></td></tr><tr><td>P2</td><td>3</td><td>13</td><td>13</td><td><b>10</b></td></tr><tr><td>P3</td><td>2</td><td>15</td><td>15</td><td><b>13</b></td></tr><tr><td>P4</td><td>1</td><td>16</td><td>16</td><td><b>15</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>54/4 = 13.5</td><td><b>38/4 = 9.5</b></td></tr></table><b>Priority</b><table><tr><th>P2</th><th>P3</th><th>P1</th><th>P4</th></tr><tr><td>0–3</td><td>3–5</td><td>5–15</td><td>15–16</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>10</td><td>15</td><td>15</td><td><b>5</b></td></tr><tr><td>P2</td><td>3</td><td>3</td><td>3</td><td><b>0</b></td></tr><tr><td>P3</td><td>2</td><td>5</td><td>5</td><td><b>3</b></td></tr><tr><td>P4</td><td>1</td><td>16</td><td>16</td><td><b>15</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>39/4 = 9.75</td><td><b>23/4 = 5.75</b></td></tr></table>",
       "why": "All arrive at 0, so WT = start time."
      }
     ]
    },
    {
     "title": "Model B · Question 1 · Answer only three parts",
     "marks": "12 marks · 4 each",
     "items": [
      {
       "type": "written",
       "q": "a. What are the four components of the computer system?",
       "ans": "<b>Hardware</b> (basic computing resources: CPU, memory, I/O devices); <b>operating system</b> (controls and coordinates hardware use among applications and users); <b>application programs</b> (define how resources are used to solve users' problems: word processors, compilers, browsers, databases, games); <b>users</b> (people, machines, other computers).",
       "why": "Topic 1, slide 4."
      },
      {
       "type": "written",
       "q": "b. What is the difference between kernel and user mode?",
       "ans": "Dual-mode operation lets the OS protect itself. A hardware <b>mode bit</b> distinguishes <b>kernel mode (0)</b> from <b>user mode (1)</b>. Privileged instructions can execute only in kernel mode. A system call switches to kernel mode, and returning resets to user mode. User programs run in user mode with restricted access; the OS runs in kernel mode with full access.",
       "why": "Topic 1, slides 26–27."
      },
      {
       "type": "written",
       "q": "c. Describe the differences between short-term and long-term scheduling.",
       "ans": "Short-term: picks the next ready process for the CPU; very frequent (ms); must be fast. Long-term: picks which processes enter the ready queue; infrequent (seconds, minutes); controls the degree of multiprogramming.",
       "why": "Topic 2."
      },
      {
       "type": "written",
       "q": "d. Differentiate between Preemptive and Non-preemptive Scheduling.",
       "ans": "Non-preemptive: the CPU is released only when the process terminates or waits (cases 1 and 4). Preemptive: the CPU can also be taken away when a process moves to ready (cases 2 and 3), e.g. timer or higher priority; can cause race conditions.",
       "why": "Topic 3."
      }
     ]
    },
    {
     "title": "Model B · Question 2",
     "marks": "8 marks",
     "items": [
      {
       "type": "written",
       "q": "Processes P1 = 10, P2 = 3, P3 = 2, P4 = 1, in the order P1, P2, P3, P4, all at time 0.<br>a. Draw the Gantt charts using SJF and RR (quantum = 1).<br>b. Calculate the waiting time for each process and the average waiting time for each algorithm.",
       "ans": "<b>SJF</b><table><tr><th>P4</th><th>P3</th><th>P2</th><th>P1</th></tr><tr><td>0–1</td><td>1–3</td><td>3–6</td><td>6–16</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>10</td><td>16</td><td>16</td><td><b>6</b></td></tr><tr><td>P2</td><td>3</td><td>6</td><td>6</td><td><b>3</b></td></tr><tr><td>P3</td><td>2</td><td>3</td><td>3</td><td><b>1</b></td></tr><tr><td>P4</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>26/4 = 6.5</td><td><b>10/4 = 2.5</b></td></tr></table><b>RR (q = 1)</b><table><tr><th>P1</th><th>P2</th><th>P3</th><th>P4</th><th>P1</th><th>P2</th><th>P3</th><th>P1</th><th>P2</th><th>P1</th></tr><tr><td>0–1</td><td>1–2</td><td>2–3</td><td>3–4</td><td>4–5</td><td>5–6</td><td>6–7</td><td>7–8</td><td>8–9</td><td>9–16</td></tr></table><table><tr><th>Process</th><th>Burst</th><th>Completion</th><th>Turnaround = CT − AT</th><th>Waiting = TAT − BT</th></tr><tr><td>P1</td><td>10</td><td>16</td><td>16</td><td><b>6</b></td></tr><tr><td>P2</td><td>3</td><td>9</td><td>9</td><td><b>6</b></td></tr><tr><td>P3</td><td>2</td><td>7</td><td>7</td><td><b>5</b></td></tr><tr><td>P4</td><td>1</td><td>4</td><td>4</td><td><b>3</b></td></tr><tr><td><b>Average</b></td><td></td><td></td><td>36/4 = 9</td><td><b>20/4 = 5</b></td></tr></table>",
       "why": "RR q = 1: P4 finishes at 4, P3 at 7, P2 at 9, and P1 runs alone from 9 to 16. SJF (2.5) beats RR (5)."
      }
     ]
    }
   ]
  }
 ]
};

// Exam focus, first written for the 2026/2027 final and updated after it, shown on the course page, the Final page and the Final summary (copied to the manifest by build.mjs).
// essay: what the doctor told the class in December 2026. hot: topics he called important during the lectures, from a classmate's
// notes (important, not announced as the exam). at = [lecture, note-section index]. drill = index of the
// "Essay drill" paper in the combined exams list (os.js exams, then papers/os.js).
COURSES.os.focus = {
 "updated": "updated after the 2026/27 final",
 "essay": {
  "lecs": [7, 8],
  "en": "Before the 2026/27 final the doctor said the <b>essay questions focus on Chapters 7 and 8</b> (File-System and I/O Systems). That paper then asked six essays (answer four): one from each of these chapters, on allocation methods and improving I/O performance, and four from Chapters 1, 2, 3 and 6. So learn the review questions of 7 and 8 first, but do not skip the rest.",
  "ar": "قبل فاينل <bdi dir=\"ltr\">2026/27</bdi> الدكتور قال إن <b>أسئلة المقالي بتركّز على شابتر 7 و8</b> (الـ File-System والـ I/O Systems). والامتحان جه فيه 6 أسئلة مقالي (جاوب 4): سؤال من كل شابتر فيهم، الـ allocation methods وتحسين الـ I/O performance، و4 أسئلة من شابتر 1 و2 و3 و6. فابدأ بأسئلة المراجعة بتاعة 7 و8، بس ماتسيبش الباقي."
 },
 "hot": {
  "en": "From a classmate's notes: topics the doctor called important during the 2026/27 lectures. All six essay questions of that year's final came from topics on this list (preemptive vs non-preemptive is part of the CPU scheduler). It is a guide, not a promise for the next exam. Tick each one when you can explain it without notes.",
  "ar": "من ملاحظات واحد من الدفعة: مواضيع الدكتور قال عليها مهمة في محاضرات <bdi dir=\"ltr\">2026/27</bdi>. والـ 6 أسئلة المقالي بتوع الفاينل ده كلهم جم من مواضيع اللستة (الـ preemptive والـ non-preemptive جزء من الـ CPU scheduler). دي بتوجّهك، مش ضمان للامتحان الجاي. علّم على كل واحد لما تعرف تشرحه من غير ما تبص.",
  "items": [
   {"t": "Difference between zombie and orphan", "ar": "الفرق بين الـ zombie والـ orphan", "at": [[2, 4]]},
   {"t": "Process cycle (process states)", "ar": "الـ Process cycle (حالات الـ process)", "at": [[2, 1], [3, 0]]},
   {"t": "Deadlock: the four necessary conditions and how to prevent it", "ar": "الـ Deadlock: الـ 4 شروط وإزاي نمنعه", "at": [[6, 0], [6, 2]]},
   {"t": "Definition of the OS and its objectives", "ar": "تعريف الـ OS وأهدافه", "at": [[1, 0], [1, 1]]},
   {"t": "Allocation methods", "ar": "الـ Allocation methods", "at": [[7, 6], [4, 3]]},
   {"t": "Optimisation (scheduling optimization criteria)", "ar": "الـ Optimisation (الـ optimization criteria بتاعة الـ scheduling)", "at": [[3, 1]]},
   {"t": "Performance: how to improve it", "ar": "الـ Performance: إزاي نحسّنه", "at": [[8, 5]]},
   {"t": "Short-term vs long-term vs medium-term scheduler", "ar": "الـ Short-term والـ long-term والـ medium-term", "at": [[2, 2]]},
   {"t": "Scheduling criteria", "ar": "الـ Scheduling criteria", "at": [[3, 1]]},
   {"t": "CPU scheduler", "ar": "الـ CPU scheduler", "at": [[3, 0]]}
  ]
 },
 "drill": 8,
 "drillN": 28
};
