// Operating Systems past papers beyond the course file: questions answered from the lectures, with why every other choice is wrong.
window.PAPERS = window.PAPERS || {};
PAPERS.os = {
  exams: [
    {
      title: `Midterm 2026/2027`,
      meta: `CS332 Operating Systems · Midterm, 1st term 2026/2027 · online quiz · 40 questions (34 MCQ, 6 True/False) · Dr. Ahmed Ibrahim, Dr. Lamiaa Hassaan`,
      note: `Confirmed by the doctor (November 2026). The answers are worked out from the lectures, and several questions go beyond them and come from the standard textbook (Silberschatz) or general knowledge: the boot block, soft real-time scheduling, the API, the other names for kernel mode, real-time and embedded systems, open-source systems and ROM. The answer to "What is the objective of multiprogramming?" is increasing CPU utilization. The questions are kept as they appeared, typos included ("aNo", "ANo", "directory invoking", the stray "18.").`,
      sections: [
        { title: `Choose the correct answer`, marks: `34 questions`, items: [
          { type: `mcq`, q: `The value of the current address of the process is called.`, o: [`stack section`, `Program counter`, `heap`, `data section`], a: 1, why: `The program counter marks where the process is in its code: the location of the next instruction to execute. It is stored in the PCB so the process can resume after a context switch (Topic 2, PCB).`, ow: [`The stack holds temporary data: function parameters, return addresses and local variables (Topic 2).`, null, `The heap is memory allocated dynamically at run time (new, malloc) (Topic 2).`, `The data section holds global and static variables (Topic 2).`] },
          { type: `mcq`, q: ` A boot block ____.`, o: [`typically only knows the location and length of the rest of the bootstrap program`, `typically is sophisticated enough to load the operating system and begin its execution`, `is composed of multiple disk blocks`, `is composed of multiple disk cylinders`], a: 0, key: `Confirmed by the doctor. Not in the lectures (Topic 1 only covers the bootstrap program in ROM/EPROM). Answered from the standard textbook, Silberschatz.`, why: `A boot block is a single disk block at a fixed location, so its code must be small: it typically only knows where the rest of the bootstrap program is on disk and how long it is (Silberschatz).`, ow: [null, `Possible on some systems, but not typical: one block is too small, and the question says "typically" (Silberschatz).`, `It is a single block; that size limit is why its code is so simple (Silberschatz).`, `It is a single block, and a cylinder is far larger than a block (Silberschatz).`] },
          { type: `mcq`, q: `CPU scheduling is the basis of ___________`, o: [`multiprocessor systems`, `multiprogramming operating systems`, `none of the mentioned`, `larger memory sized systems`], a: 1, why: `CPU scheduling only matters when several processes in memory compete for the CPU, which is multiprogramming: when a job waits, the CPU switches to another (Topics 1 and 3). The sentence itself is the opening of the textbook's CPU Scheduling chapter.`, ow: [`Multiprocessor systems are about having several CPUs; scheduling was needed first for sharing one CPU among many jobs (Topic 3).`, null, `"None" is wrong because multiprogramming is correct (Topic 3).`, `More memory has nothing to do with choosing which process gets the CPU (Topic 3).`] },
          { type: `mcq`, q: `The amount of time to execute a particular process`, o: [`Response Time`, `Turnaround Time`, `Waiting Time`, `all of the mentioned`], a: 1, why: `Topic 3 scheduling criteria: turnaround time is the "amount of time to execute a particular process", from submission to completion. TAT = Completion time − Arrival time; minimize it.`, ow: [`Response time runs from the request to the FIRST response, not to completion (Topic 3).`, null, `Waiting time is only the time spent in the ready queue = turnaround − burst (Topic 3).`, `Each criterion has its own definition; only turnaround time matches this one (Topic 3).`] },
          { type: `mcq`, q: `The most common secondary storage device is ____.`, o: [`tape drives`, `solid state disks`, `random access memory`, `magnetic disk`], a: 3, why: `The hard (magnetic) disk is the most common secondary storage: an extension of main memory with large nonvolatile capacity (Topic 1). The same question is in the 2025/26 final.`, ow: [`Tape is slow, sequential-access storage used for backups and archives (Topic 1).`, `SSDs are faster and becoming more popular, but the course's answer is the magnetic disk (Topic 1).`, `RAM is main (primary) memory and volatile, not secondary storage (Topic 1).`, null] },
          { type: `mcq`, q: `A solution to the problem of indefinite blockage of low – priority processes is ____________`, o: [`Starvation`, `Wait queue`, `Ready queue`, `Aging`], a: 3, why: `Topic 3 priority scheduling: low-priority processes may never execute (starvation). The solution is aging: gradually increase the priority of processes that wait a long time.`, ow: [`Starvation is the problem itself, not the solution (Topic 3).`, `A wait queue holds processes waiting for an event or I/O; it does not raise priority (Topic 2).`, `Low-priority processes starve IN the ready queue, so it cannot be the fix (Topic 3).`, null] },
          { type: `mcq`, q: `The FCFS algorithm is particularly troublesome for ____________`, o: [`multiprocessor systems`, `time sharing systems`, `operating systems`, `multiprogramming systems`], a: 1, why: `FCFS is non-preemptive (Topic 3), while time-sharing must switch the CPU among users so often that each can interact (Topic 1). One long process would hold the CPU and leave everyone without a response. The wording "particularly troublesome" is the textbook's.`, ow: [`The number of CPUs is not what makes non-preemption a problem (Topic 3).`, null, `Too general: FCFS is itself a method operating systems use (Topic 3).`, `Weaker fit: batch multiprogramming only needs the CPU busy, with no users waiting for quick responses (Topic 1).`] },
          { type: `mcq`, q: `The Windows CreateProcess() system call creates a new process. What is the equivalent system call in UNIX:`, o: [`process()`, `fork()`, `NTCreateProcess()`, `getpid()`], a: 1, why: `Topic 2 process creation: in UNIX fork() creates a new process (a copy of the parent), and exec() is used after it to load a new program; CreateProcess() is the Windows call.`, ow: [`process() is not a UNIX system call (Topic 2).`, null, `NTCreateProcess() is a Windows NT function, not UNIX.`, `getpid() only returns the ID of the current process; it creates nothing.`] },
          { type: `mcq`, q: `What is FIFO algorithm?`, o: [`first executes the job that needs minimal processor`, `first executes the job that came in last in the queue`, `first executes the job that has maximum processor needs`, `first executes the job that came in first in the queue`], a: 3, why: `FIFO (First In, First Out) is another name for FCFS: the ready queue is served in arrival order, so the job at the front runs first (Topic 3).`, ow: [`Minimal processor need first is SJF (Topic 3).`, `Last in the queue first is LIFO, the opposite of FIFO.`, `Maximum need first is longest-job-first; FIFO looks at arrival order, not CPU need.`, null] },
          { type: `mcq`, q: `The two separate modes of operating in a system are`, o: [`supervisor mode and system mode`, `kernel mode and privileged mode`, `physical mode and logical mode`, `user mode and kernel mode`], a: 3, why: `Topic 1 dual-mode operation lets the OS protect itself and other components: user mode and kernel mode, told apart by a hardware mode bit. Privileged instructions run only in kernel mode.`, ow: [`Both are other names for kernel mode (a standard textbook fact), so this names one mode twice.`, `Privileged mode also means kernel mode, and user mode is missing.`, `These are not CPU modes; physical and logical are terms used for addresses and files (Topics 1, 4).`, null] },
          { type: `mcq`, q: `The one program running at all times on the computer:`, o: [`System calls`, `Kernel`, `Device drivers`, `none of the mentioned`], a: 1, why: `Topic 1: the kernel is "the one program running at all times on the computer"; everything else is either a system program or an application program.`, ow: [`System calls are requests for OS services, not a program that keeps running (Topic 1).`, null, `Device drivers manage specific devices and run when the kernel needs them (Topics 1, 8).`, `"None" is wrong because the kernel is correct (Topic 1).`] },
          { type: `mcq`, q: `Round robin scheduling falls under the category of ____________`, o: [`Preemptive scheduling`, `Non-preemptive scheduling`, `None of the mentioned`, `All of the mentioned`], a: 0, why: `Topic 3: each process gets a time quantum; when it expires the process is preempted and added to the end of the ready queue, even if unfinished. That makes RR preemptive.`, ow: [null, `Non-preemptive means keeping the CPU until finishing or waiting, as in FCFS; RR does not allow that (Topic 3).`, `"None" is wrong because preemptive is correct (Topic 3).`, `An algorithm cannot be both preemptive and non-preemptive (Topic 3).`] },
          { type: `mcq`, q: `The _________ refers to the number of processes in memory.`, o: [`process count`, `long-term scheduler`, `CPU scheduler`, `degree of multiprogramming`], a: 3, why: `Topic 2: the degree of multiprogramming is the number of processes in memory. The long-term scheduler controls it, and the medium-term scheduler can reduce it by swapping.`, ow: [`Sounds right, but it is not the course's term (Topic 2).`, `The trap: it CONTROLS the degree of multiprogramming, but it is not the number itself (Topic 2).`, `The CPU (short-term) scheduler picks which ready process runs next (Topic 2).`, null] },
          { type: `mcq`, q: `What are some other terms for kernel mode?`, o: [`privileged mode`, `supervisor mode`, `system mode`, `all of the mentioned`], a: 3, key: `Confirmed by the doctor. The lecture only says "kernel mode"; these other names are from the standard textbook.`, why: `Kernel mode (Topic 1, dual-mode operation) is also called privileged mode, supervisor mode and system mode, so all three options are correct (the other names are from the standard textbook).`, ow: [`Correct on its own, but so are the other two, so "all of the mentioned" is the full answer.`, `Correct on its own, but so are the other two, so "all of the mentioned" is the full answer.`, `Correct on its own, but so are the other two, so "all of the mentioned" is the full answer.`, null] },
          { type: `mcq`, q: `Which of the following algorithms tends to minimize the process flow time?`, o: [`Earliest Deadline First`, `First come First served`, `Shortest Job First`, `Longest Job First`], a: 2, why: `Flow time is another name for turnaround time. SJF is optimal: it gives the minimum average waiting time for a given set of processes, so short jobs do not wait behind long ones and average turnaround is also lowest (Topic 3).`, ow: [`Earliest Deadline First is a real-time method that aims to meet deadlines, not to minimize flow time.`, `FCFS ignores job length, so a long job at the front makes short jobs wait (convoy effect, Topic 3).`, null, `Longest first makes every short job wait as long as possible: the worst choice for this.`] },
          { type: `mcq`, q: `18. A process control block ____.`, o: [`stores the address of the next instruction to be processed by a different process`, `is an example of a process queue`, `determines which process is to be executed next`, `includes information on the process's state`], a: 3, why: `Topic 2: the PCB holds what the OS needs to know about one process: process state, process number, program counter, CPU registers, scheduling information, memory limits and open files.`, ow: [`Close but wrong: the PCB stores the program counter of its OWN process, not of a different one (Topic 2).`, `A PCB describes one process; queues such as the ready queue link PCBs together (Topic 2).`, `Choosing the next process is the CPU (short-term) scheduler's job; the PCB is only data (Topic 2).`, null] },
          { type: `mcq`, q: `________ provide(s) an interface to the services provided by an operating system.`, o: [`System calls`, `Shared memory`, `Simulators`, `Communication`], a: 0, why: `A system call is a user request for an OS service: it traps into kernel mode (Topic 1). "Interface to the services" is the standard textbook's definition of system calls.`, ow: [null, `Shared memory is one of the two interprocess-communication methods, used to exchange data between processes (Topic 2).`, `Simulators imitate a system; they are not how programs request OS services.`, `Communication is one of the SERVICES the OS provides, not the interface used to reach them.`] },
          { type: `mcq`, q: `Which of the following operating systems is not open source?`, o: [`BSD UNIX`, `Linux`, `Windows`, `PCLinuxOS`], a: 2, why: `Windows is proprietary, closed-source software: Microsoft does not publish its source code for anyone to use or modify. (General knowledge; the lectures do not list open-source systems.)`, ow: [`BSD UNIX is distributed under the open-source BSD license.`, `Linux is open source under the GNU GPL.`, null, `PCLinuxOS is a Linux distribution, so it is open source too.`] },
          { type: `mcq`, q: `_______ operating systems are designed primarily to maximize resource utilization.`, o: [`Handheld computer`, `Network`, `PC`, `Mainframe`], a: 3, why: `Topic 1 (point of view): a shared computer such as a mainframe must keep all its users happy, so its OS focuses on using the CPU, memory and I/O efficiently and fairly.`, ow: [`Handhelds are resource-poor and optimized for usability and battery life (Topic 1).`, `Network operating systems focus on sharing files and communication between machines.`, `PC users want convenience and ease of use and do not care about resource utilization (Topic 1).`, null] },
          { type: `mcq`, q: `The list of processes waiting for a particular I/O device is called aNo ______________.`, o: [`ready queue`, `interrupt queue`, `standby queue`, `waiting queue`], a: 3, key: `Confirmed by the doctor. The lecture's exact term is "device queue", which is not among the options; "waiting queue" is the option with the same meaning.`, why: `Topic 2 calls this a device queue: the set of processes waiting for an I/O device. That term is not offered; waiting queue has the same meaning, since these processes are in the waiting state.`, ow: [`The ready queue holds processes waiting for the CPU, not for an I/O device (Topic 2).`, `Not one of the lecture's queues, which are the job, ready and device queues (Topic 2).`, `Not one of the lecture's queues either (Topic 2).`, null] },
          { type: `mcq`, q: `In real time operating system is__________`, o: [`all processes have the same priority`, `process scheduling can be done only once task`, `must be serviced by its deadline period`, `kernel is not required`], a: 2, key: `Confirmed by the doctor. The notes barely cover real-time systems; answered from the standard definition.`, why: `The defining rule of a real-time OS: each task has a time limit and must be serviced by its deadline. A late result counts as a failure, even if it is correct.`, ow: [`The opposite: real-time systems rely on priorities so urgent tasks run first (Topic 3, real-time processes have the highest priority).`, `Badly worded and not a property of real-time systems; scheduling happens continually as tasks arrive.`, null, `A real-time OS still has a kernel, which schedules tasks and handles interrupts.`] },
          { type: `mcq`, q: `When the System processes data instructions without any delay is called as`, o: [`online system`, `real-time system`, `instruction system`, `offline system`], a: 1, why: `A real-time system processes data as it arrives, without delay, so results are ready within strict time limits, e.g. air-bag controllers and flight control. (Standard definition; the notes barely cover real-time systems.)`, ow: [`Online just means connected to a computer or network; it does not guarantee no delay.`, null, `Not a standard type of system; a distractor built from the question's word "instructions".`, `The opposite: data is stored first and processed later, as in batch processing.`] },
          { type: `mcq`, q: `Which of the following is Preemptive, priority-based scheduling guarantees?`, o: [`hard real-time functionality`, `soft real-time functionality`, `all of the mentioned`, `protection of memory`], a: 1, key: `Confirmed by the doctor. Not in the lectures; it comes from the standard textbook, Silberschatz.`, why: `The standard textbook says a preemptive, priority-based scheduler only guarantees soft real-time functionality: the most urgent process gets the CPU first, but the scheduler alone does not promise that deadlines are met.`, ow: [`Hard real-time requires every task to finish by its deadline, which needs features beyond priorities and preemption (Silberschatz).`, null, `Hard real-time and memory protection are not guaranteed, so not all.`, `Memory protection is done by hardware such as base and limit registers (Topic 4), not CPU scheduling.`] },
          { type: `mcq`, q: `The strategy of making processes that are logically runnable to be temporarily suspended is called ____________`, o: [`Non preemptive scheduling`, `Preemptive scheduling`, `Shortest job first`, `First come First served`], a: 1, why: `Topic 3: in preemptive scheduling the CPU can be taken from a running process even though it could keep running; it goes back to ready and continues later.`, ow: [`The opposite: a process keeps the CPU until it finishes or switches to waiting by itself (Topic 3).`, null, `SJF is a specific algorithm that picks by burst length; its basic form is non-preemptive (Topic 3).`, `FCFS is a specific non-preemptive algorithm; the scheduler never suspends a running process (Topic 3).`] },
          { type: `mcq`, q: `With round robin scheduling algorithm in a time shared system ____________`, o: [`using very small time slices converts it into First come First served scheduling algorithm`, `using very small time slices converts it into Shortest Job First algorithm`, `using extremely small time slices increases performance`, `using very large time slices converts it into First come First served scheduling algorithm`], a: 3, why: `Topic 3: q large → behaves like FIFO/FCFS, because every process finishes within one slice and is never preempted. q small → too many context switches.`, ow: [`Backwards: small slices cause constant switching; it is large slices that give FCFS (Topic 3).`, `RR never looks at burst length, so it does not become SJF (Topic 3).`, `Context-switch overhead takes more and more CPU time, so performance gets worse (Topic 3).`, null] },
          { type: `mcq`, q: `What is a medium-term scheduler?`, o: [`It selects which process has to be brought into the ready queue`, `None of the mentioned`, `It selects which process to remove from memory by swapping`, `It selects which process has to be executed next and allocates CPU`], a: 2, why: `Topic 2: the medium-term scheduler can be added when the degree of multiprogramming must decrease: it removes a process from memory, stores it on disk and brings it back later (swapping).`, ow: [`That is the long-term (job) scheduler (Topic 2).`, `"None" is wrong because (c) is correct (Topic 2).`, null, `That is the short-term (CPU) scheduler (Topic 2).`] },
          { type: `mcq`, q: `Which of the following memories has more speed in accessing data and volatile?`, o: [`EEPROM`, `SRAM`, `DRAM`, `EPROM`], a: 1, why: `SRAM (static RAM) is volatile and the fastest of the four, which is why it is used for cache memory (Topic 1, storage hierarchy).`, ow: [`EEPROM is nonvolatile read-only memory and much slower to write.`, null, `DRAM is volatile too, but slower than SRAM because its cells must be refreshed; it is used for main memory.`, `EPROM is nonvolatile read-only memory, used for firmware such as the bootstrap, and far slower than SRAM (Topic 1).`] },
          { type: `mcq`, q: `Which is the most basic non-volatile memory?`, o: [`Flash memory`, `PROM`, `ROM`, `EPROM`], a: 2, why: `ROM (read-only memory) is the simplest non-volatile memory: its contents are fixed when it is made. The other three add the ability to program or erase. (General knowledge; Topic 1 only mentions ROM and EPROM as where the bootstrap is stored.)`, ow: [`Flash is the most advanced of the group: erased and rewritten electrically in blocks.`, `PROM is a ROM you can program once after manufacture, a step on top of basic ROM.`, null, `EPROM can be erased with ultraviolet light and reprogrammed, a further step again.`] },
          { type: `mcq`, q: `What is an operating system?`, o: [`interface between the hardware and application programs`, `system service provider to the application programs`, `collection of programs that manages hardware resources`, `all of the mentioned`], a: 3, why: `Topic 1 describes the OS by its roles: an intermediary between the user and the hardware, a provider of services to programs, and a resource allocator and control program. All three options are correct.`, ow: [`Correct on its own (intermediary), but the other two are also roles of the OS (Topic 1).`, `Correct on its own, but the other two are also roles of the OS (Topic 1).`, `Correct on its own (resource allocator), but the other two are also roles of the OS (Topic 1).`, null] },
          { type: `mcq`, q: `ANo ________ is the unit of work in a system.`, o: [`process`, `operating system`, `mode bit`, `timer`], a: 0, why: `Topic 1: a process is a program in execution, a unit of work within the system. It needs resources such as CPU, memory, I/O and files to do its task.`, ow: [null, `The operating system manages processes; it is not itself the unit of work (Topic 1).`, `The mode bit tells the CPU whether it is in user or kernel mode (Topic 1).`, `The timer interrupts the CPU after a set period so no program keeps it forever (Topic 1).`] },
          { type: `mcq`, q: `What is ‘Aging’?`, o: [`keeping track of cache contents`, `increasing the priority of jobs to ensure termination in a finite time`, `keeping track of what pages are currently residing in memory`, `keeping track of how many times a given page is referenced`], a: 1, why: `Topic 3: aging is the solution to starvation in priority scheduling: the priority of a waiting process is gradually increased, so it eventually runs and finishes.`, ow: [`Tracking cache contents is the cache hardware's job; it has nothing to do with priority.`, null, `That is what the page table does, using valid-invalid bits (Topics 4, 5).`, `That is reference counting, as in page-replacement algorithms (Topic 5), not aging as a scheduling technique.`] },
          { type: `mcq`, q: `Embedded computers typically run on a ____ operating system.`, o: [`Windows XP`, `network`, `clustered`, `real-time`], a: 3, why: `Embedded computers are built into devices and automobiles (Topic 1) and must respond to events within fixed time limits, so they typically run a real-time OS (standard textbook).`, ow: [`Windows XP is a general-purpose desktop OS, too large for most embedded devices and with no deadline guarantees.`, `Network operating systems are for sharing files and communicating across machines.`, `Clustered systems link several computers for availability or high performance, the opposite end of the scale (Topic 1).`, null] },
          { type: `mcq`, q: `A _______ saves the state of the currently running process and restores the state of the next process to run.`, o: [`save-and-restore`, `state switch`, `context switch`, `none of the mentioned`], a: 2, why: `Topic 2: on a context switch the system saves the state of the old process and loads the saved state of the new one. The time it takes is pure overhead.`, ow: [`Describes what happens in plain words, but it is not the name of the operation (Topic 2).`, `Not the course's term; a process's "state" means running, waiting and so on (Topic 2).`, null, `"None" is wrong because context switch is correct (Topic 2).`] },
          { type: `mcq`, q: `What is the objective of multiprogramming?`, o: [`Have a process running at all time`, `Have multiple programs waiting in a queue ready to run`, `None of the mentioned`, `To increase CPU utilization`], a: 3, key: `Confirmed by the doctor. The textbook puts both ideas in one sentence: "to have some process running at all times, to maximize CPU utilization".`, why: `Maximum CPU utilization is obtained with multiprogramming (Topic 3): several jobs are kept in memory, so when one waits the CPU switches to another instead of sitting idle (Topic 1). Utilization is the goal; having a process running is how it is achieved.`, ow: [`True, but it is the method; it serves the goal of higher CPU utilization (Topics 1, 3).`, `That is only the setup multiprogramming uses, not its objective (Topic 1).`, `"None" is wrong because increasing CPU utilization fits (Topic 3).`, null] }
        ] },
        { title: `True or False`, marks: `6 questions`, items: [
          { type: `tf`, q: `Amount of time a process has been waiting in the ready queue is called waiting time.`, a: 0, why: `Topic 3's definition word for word: waiting time is the amount of time a process has been waiting in the ready queue (minimize it). Waiting time = turnaround − burst.`, ow: [null, `False is wrong: this is exactly the lecture's definition of waiting time (Topic 3).`] },
          { type: `tf`, q: `Solid state disks are considered volatile storage.`, a: 1, why: `SSDs use flash memory, which is nonvolatile: it keeps its contents without power. In the Topic 1 storage hierarchy the volatile levels are registers, cache and main memory.`, ow: [`True is wrong: an SSD keeps its data when the power is off (Topic 1).`, null] },
          { type: `tf`, q: `There is no universally accepted definition of an operating system.`, a: 0, why: `Topic 1 says there is no universally accepted definition; "everything a vendor ships when you order an OS" is a good approximation, but it varies wildly.`, ow: [null, `False is wrong: the lecture states this directly (Topic 1).`] },
          { type: `tf`, q: `The exec() system call creates a new process.`, a: 1, why: `Topic 2: fork() creates a new process; exec(), used after fork(), replaces the process's memory space with a new program, and no new process is created.`, ow: [`True is wrong: exec() replaces the program inside the existing process; fork() is what creates one (Topic 2).`, null] },
          { type: `tf`, q: `Application programmers typically use an API rather than directory invoking system calls.`, a: 0, key: `Confirmed by the doctor. Not in the lectures; it comes from the standard textbook, Silberschatz. "directory" is a typo for "directly".`, why: `Programs typically reach system calls through a high-level API (Win32, POSIX, Java API) rather than directly: it is easier to use and more portable (standard textbook; the lectures do not mention APIs).`, ow: [null, `False is wrong: programmers normally call an API, and the API makes the system calls (Silberschatz).`] },
          { type: `tf`, q: `The operating system kernel consists of all system and application programs in a computer.`, a: 1, why: `Topic 1: the kernel is the one program running at all times; everything else is either a system program or an application program, so those are separate from the kernel.`, ow: [`True is wrong: system and application programs are the "everything else", not part of the kernel (Topic 1).`, null] }
        ] }
      ]
    }
  ],
  quiz: {
    1: [
      { q: ` A boot block ____.`, o: [
        [`typically only knows the location and length of the rest of the bootstrap program`, `Correct. A boot block is a single disk block at a fixed location, so its code must be small: it typically only knows where the rest of the bootstrap program is on disk and how long it is (Silberschatz).`],
        [`typically is sophisticated enough to load the operating system and begin its execution`, `Possible on some systems, but not typical: one block is too small, and the question says "typically" (Silberschatz).`],
        [`is composed of multiple disk blocks`, `It is a single block; that size limit is why its code is so simple (Silberschatz).`],
        [`is composed of multiple disk cylinders`, `It is a single block, and a cylinder is far larger than a block (Silberschatz).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `The most common secondary storage device is ____.`, o: [
        [`tape drives`, `Tape is slow, sequential-access storage used for backups and archives (Topic 1).`],
        [`solid state disks`, `SSDs are faster and becoming more popular, but the course's answer is the magnetic disk (Topic 1).`],
        [`random access memory`, `RAM is main (primary) memory and volatile, not secondary storage (Topic 1).`],
        [`magnetic disk`, `Correct. The hard (magnetic) disk is the most common secondary storage: an extension of main memory with large nonvolatile capacity (Topic 1). The same question is in the 2025/26 final.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `The two separate modes of operating in a system are`, o: [
        [`supervisor mode and system mode`, `Both are other names for kernel mode (a standard textbook fact), so this names one mode twice.`],
        [`kernel mode and privileged mode`, `Privileged mode also means kernel mode, and user mode is missing.`],
        [`physical mode and logical mode`, `These are not CPU modes; physical and logical are terms used for addresses and files (Topics 1, 4).`],
        [`user mode and kernel mode`, `Correct. Topic 1 dual-mode operation lets the OS protect itself and other components: user mode and kernel mode, told apart by a hardware mode bit. Privileged instructions run only in kernel mode.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `The one program running at all times on the computer:`, o: [
        [`System calls`, `System calls are requests for OS services, not a program that keeps running (Topic 1).`],
        [`Kernel`, `Correct. Topic 1: the kernel is "the one program running at all times on the computer"; everything else is either a system program or an application program.`],
        [`Device drivers`, `Device drivers manage specific devices and run when the kernel needs them (Topics 1, 8).`],
        [`none of the mentioned`, `"None" is wrong because the kernel is correct (Topic 1).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `What are some other terms for kernel mode?`, o: [
        [`privileged mode`, `Correct on its own, but so are the other two, so "all of the mentioned" is the full answer.`],
        [`supervisor mode`, `Correct on its own, but so are the other two, so "all of the mentioned" is the full answer.`],
        [`system mode`, `Correct on its own, but so are the other two, so "all of the mentioned" is the full answer.`],
        [`all of the mentioned`, `Correct. Kernel mode (Topic 1, dual-mode operation) is also called privileged mode, supervisor mode and system mode, so all three options are correct (the other names are from the standard textbook).`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `________ provide(s) an interface to the services provided by an operating system.`, o: [
        [`System calls`, `Correct. A system call is a user request for an OS service: it traps into kernel mode (Topic 1). "Interface to the services" is the standard textbook's definition of system calls.`],
        [`Shared memory`, `Shared memory is one of the two interprocess-communication methods, used to exchange data between processes (Topic 2).`],
        [`Simulators`, `Simulators imitate a system; they are not how programs request OS services.`],
        [`Communication`, `Communication is one of the SERVICES the OS provides, not the interface used to reach them.`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `"Solid state disks are considered volatile storage."`, o: [
        [`True`, `True is wrong: an SSD keeps its data when the power is off (Topic 1).`],
        [`False`, `Correct. SSDs use flash memory, which is nonvolatile: it keeps its contents without power. In the Topic 1 storage hierarchy the volatile levels are registers, cache and main memory.`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `Which of the following operating systems is not open source?`, o: [
        [`BSD UNIX`, `BSD UNIX is distributed under the open-source BSD license.`],
        [`Linux`, `Linux is open source under the GNU GPL.`],
        [`Windows`, `Correct. Windows is proprietary, closed-source software: Microsoft does not publish its source code for anyone to use or modify. (General knowledge; the lectures do not list open-source systems.)`],
        [`PCLinuxOS`, `PCLinuxOS is a Linux distribution, so it is open source too.`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `_______ operating systems are designed primarily to maximize resource utilization.`, o: [
        [`Handheld computer`, `Handhelds are resource-poor and optimized for usability and battery life (Topic 1).`],
        [`Network`, `Network operating systems focus on sharing files and communication between machines.`],
        [`PC`, `PC users want convenience and ease of use and do not care about resource utilization (Topic 1).`],
        [`Mainframe`, `Correct. Topic 1 (point of view): a shared computer such as a mainframe must keep all its users happy, so its OS focuses on using the CPU, memory and I/O efficiently and fairly.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `"There is no universally accepted definition of an operating system."`, o: [
        [`True`, `Correct. Topic 1 says there is no universally accepted definition; "everything a vendor ships when you order an OS" is a good approximation, but it varies wildly.`],
        [`False`, `False is wrong: the lecture states this directly (Topic 1).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `In real time operating system is__________`, o: [
        [`all processes have the same priority`, `The opposite: real-time systems rely on priorities so urgent tasks run first (Topic 3, real-time processes have the highest priority).`],
        [`process scheduling can be done only once task`, `Badly worded and not a property of real-time systems; scheduling happens continually as tasks arrive.`],
        [`must be serviced by its deadline period`, `Correct. The defining rule of a real-time OS: each task has a time limit and must be serviced by its deadline. A late result counts as a failure, even if it is correct.`],
        [`kernel is not required`, `A real-time OS still has a kernel, which schedules tasks and handles interrupts.`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `When the System processes data instructions without any delay is called as`, o: [
        [`online system`, `Online just means connected to a computer or network; it does not guarantee no delay.`],
        [`real-time system`, `Correct. A real-time system processes data as it arrives, without delay, so results are ready within strict time limits, e.g. air-bag controllers and flight control. (Standard definition; the notes barely cover real-time systems.)`],
        [`instruction system`, `Not a standard type of system; a distractor built from the question's word "instructions".`],
        [`offline system`, `The opposite: data is stored first and processed later, as in batch processing.`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `Which of the following memories has more speed in accessing data and volatile?`, o: [
        [`EEPROM`, `EEPROM is nonvolatile read-only memory and much slower to write.`],
        [`SRAM`, `Correct. SRAM (static RAM) is volatile and the fastest of the four, which is why it is used for cache memory (Topic 1, storage hierarchy).`],
        [`DRAM`, `DRAM is volatile too, but slower than SRAM because its cells must be refreshed; it is used for main memory.`],
        [`EPROM`, `EPROM is nonvolatile read-only memory, used for firmware such as the bootstrap, and far slower than SRAM (Topic 1).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `Which is the most basic non-volatile memory?`, o: [
        [`Flash memory`, `Flash is the most advanced of the group: erased and rewritten electrically in blocks.`],
        [`PROM`, `PROM is a ROM you can program once after manufacture, a step on top of basic ROM.`],
        [`ROM`, `Correct. ROM (read-only memory) is the simplest non-volatile memory: its contents are fixed when it is made. The other three add the ability to program or erase. (General knowledge; Topic 1 only mentions ROM and EPROM as where the bootstrap is stored.)`],
        [`EPROM`, `EPROM can be erased with ultraviolet light and reprogrammed, a further step again.`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `What is an operating system?`, o: [
        [`interface between the hardware and application programs`, `Correct on its own (intermediary), but the other two are also roles of the OS (Topic 1).`],
        [`system service provider to the application programs`, `Correct on its own, but the other two are also roles of the OS (Topic 1).`],
        [`collection of programs that manages hardware resources`, `Correct on its own (resource allocator), but the other two are also roles of the OS (Topic 1).`],
        [`all of the mentioned`, `Correct. Topic 1 describes the OS by its roles: an intermediary between the user and the hardware, a provider of services to programs, and a resource allocator and control program. All three options are correct.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `"Application programmers typically use an API rather than directory invoking system calls."`, o: [
        [`True`, `Correct. Programs typically reach system calls through a high-level API (Win32, POSIX, Java API) rather than directly: it is easier to use and more portable (standard textbook; the lectures do not mention APIs).`],
        [`False`, `False is wrong: programmers normally call an API, and the API makes the system calls (Silberschatz).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `ANo ________ is the unit of work in a system.`, o: [
        [`process`, `Correct. Topic 1: a process is a program in execution, a unit of work within the system. It needs resources such as CPU, memory, I/O and files to do its task.`],
        [`operating system`, `The operating system manages processes; it is not itself the unit of work (Topic 1).`],
        [`mode bit`, `The mode bit tells the CPU whether it is in user or kernel mode (Topic 1).`],
        [`timer`, `The timer interrupts the CPU after a set period so no program keeps it forever (Topic 1).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `Embedded computers typically run on a ____ operating system.`, o: [
        [`Windows XP`, `Windows XP is a general-purpose desktop OS, too large for most embedded devices and with no deadline guarantees.`],
        [`network`, `Network operating systems are for sharing files and communicating across machines.`],
        [`clustered`, `Clustered systems link several computers for availability or high performance, the opposite end of the scale (Topic 1).`],
        [`real-time`, `Correct. Embedded computers are built into devices and automobiles (Topic 1) and must respond to events within fixed time limits, so they typically run a real-time OS (standard textbook).`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `"The operating system kernel consists of all system and application programs in a computer."`, o: [
        [`True`, `True is wrong: system and application programs are the "everything else", not part of the kernel (Topic 1).`],
        [`False`, `Correct. Topic 1: the kernel is the one program running at all times; everything else is either a system program or an application program, so those are separate from the kernel.`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `What is the objective of multiprogramming?`, o: [
        [`Have a process running at all time`, `True, but it is the method; it serves the goal of higher CPU utilization (Topics 1, 3).`],
        [`Have multiple programs waiting in a queue ready to run`, `That is only the setup multiprogramming uses, not its objective (Topic 1).`],
        [`None of the mentioned`, `"None" is wrong because increasing CPU utilization fits (Topic 3).`],
        [`To increase CPU utilization`, `Correct. Maximum CPU utilization is obtained with multiprogramming (Topic 3): several jobs are kept in memory, so when one waits the CPU switches to another instead of sitting idle (Topic 1). Utilization is the goal; having a process running is how it is achieved.`]
      ], a: 3, src: `Midterm 2026/27` }
    ],
    2: [
      { q: `The value of the current address of the process is called.`, o: [
        [`stack section`, `The stack holds temporary data: function parameters, return addresses and local variables (Topic 2).`],
        [`Program counter`, `Correct. The program counter marks where the process is in its code: the location of the next instruction to execute. It is stored in the PCB so the process can resume after a context switch (Topic 2, PCB).`],
        [`heap`, `The heap is memory allocated dynamically at run time (new, malloc) (Topic 2).`],
        [`data section`, `The data section holds global and static variables (Topic 2).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `The Windows CreateProcess() system call creates a new process. What is the equivalent system call in UNIX:`, o: [
        [`process()`, `process() is not a UNIX system call (Topic 2).`],
        [`fork()`, `Correct. Topic 2 process creation: in UNIX fork() creates a new process (a copy of the parent), and exec() is used after it to load a new program; CreateProcess() is the Windows call.`],
        [`NTCreateProcess()`, `NTCreateProcess() is a Windows NT function, not UNIX.`],
        [`getpid()`, `getpid() only returns the ID of the current process; it creates nothing.`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `The _________ refers to the number of processes in memory.`, o: [
        [`process count`, `Sounds right, but it is not the course's term (Topic 2).`],
        [`long-term scheduler`, `The trap: it CONTROLS the degree of multiprogramming, but it is not the number itself (Topic 2).`],
        [`CPU scheduler`, `The CPU (short-term) scheduler picks which ready process runs next (Topic 2).`],
        [`degree of multiprogramming`, `Correct. Topic 2: the degree of multiprogramming is the number of processes in memory. The long-term scheduler controls it, and the medium-term scheduler can reduce it by swapping.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `18. A process control block ____.`, o: [
        [`stores the address of the next instruction to be processed by a different process`, `Close but wrong: the PCB stores the program counter of its OWN process, not of a different one (Topic 2).`],
        [`is an example of a process queue`, `A PCB describes one process; queues such as the ready queue link PCBs together (Topic 2).`],
        [`determines which process is to be executed next`, `Choosing the next process is the CPU (short-term) scheduler's job; the PCB is only data (Topic 2).`],
        [`includes information on the process's state`, `Correct. Topic 2: the PCB holds what the OS needs to know about one process: process state, process number, program counter, CPU registers, scheduling information, memory limits and open files.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `The list of processes waiting for a particular I/O device is called aNo ______________.`, o: [
        [`ready queue`, `The ready queue holds processes waiting for the CPU, not for an I/O device (Topic 2).`],
        [`interrupt queue`, `Not one of the lecture's queues, which are the job, ready and device queues (Topic 2).`],
        [`standby queue`, `Not one of the lecture's queues either (Topic 2).`],
        [`waiting queue`, `Correct. Topic 2 calls this a device queue: the set of processes waiting for an I/O device. That term is not offered; waiting queue has the same meaning, since these processes are in the waiting state.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `"The exec() system call creates a new process."`, o: [
        [`True`, `True is wrong: exec() replaces the program inside the existing process; fork() is what creates one (Topic 2).`],
        [`False`, `Correct. Topic 2: fork() creates a new process; exec(), used after fork(), replaces the process's memory space with a new program, and no new process is created.`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `What is a medium-term scheduler?`, o: [
        [`It selects which process has to be brought into the ready queue`, `That is the long-term (job) scheduler (Topic 2).`],
        [`None of the mentioned`, `"None" is wrong because (c) is correct (Topic 2).`],
        [`It selects which process to remove from memory by swapping`, `Correct. Topic 2: the medium-term scheduler can be added when the degree of multiprogramming must decrease: it removes a process from memory, stores it on disk and brings it back later (swapping).`],
        [`It selects which process has to be executed next and allocates CPU`, `That is the short-term (CPU) scheduler (Topic 2).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `A _______ saves the state of the currently running process and restores the state of the next process to run.`, o: [
        [`save-and-restore`, `Describes what happens in plain words, but it is not the name of the operation (Topic 2).`],
        [`state switch`, `Not the course's term; a process's "state" means running, waiting and so on (Topic 2).`],
        [`context switch`, `Correct. Topic 2: on a context switch the system saves the state of the old process and loads the saved state of the new one. The time it takes is pure overhead.`],
        [`none of the mentioned`, `"None" is wrong because context switch is correct (Topic 2).`]
      ], a: 2, src: `Midterm 2026/27` }
    ],
    3: [
      { q: `CPU scheduling is the basis of ___________`, o: [
        [`multiprocessor systems`, `Multiprocessor systems are about having several CPUs; scheduling was needed first for sharing one CPU among many jobs (Topic 3).`],
        [`multiprogramming operating systems`, `Correct. CPU scheduling only matters when several processes in memory compete for the CPU, which is multiprogramming: when a job waits, the CPU switches to another (Topics 1 and 3). The sentence itself is the opening of the textbook's CPU Scheduling chapter.`],
        [`none of the mentioned`, `"None" is wrong because multiprogramming is correct (Topic 3).`],
        [`larger memory sized systems`, `More memory has nothing to do with choosing which process gets the CPU (Topic 3).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `The amount of time to execute a particular process`, o: [
        [`Response Time`, `Response time runs from the request to the FIRST response, not to completion (Topic 3).`],
        [`Turnaround Time`, `Correct. Topic 3 scheduling criteria: turnaround time is the "amount of time to execute a particular process", from submission to completion. TAT = Completion time − Arrival time; minimize it.`],
        [`Waiting Time`, `Waiting time is only the time spent in the ready queue = turnaround − burst (Topic 3).`],
        [`all of the mentioned`, `Each criterion has its own definition; only turnaround time matches this one (Topic 3).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `A solution to the problem of indefinite blockage of low – priority processes is ____________`, o: [
        [`Starvation`, `Starvation is the problem itself, not the solution (Topic 3).`],
        [`Wait queue`, `A wait queue holds processes waiting for an event or I/O; it does not raise priority (Topic 2).`],
        [`Ready queue`, `Low-priority processes starve IN the ready queue, so it cannot be the fix (Topic 3).`],
        [`Aging`, `Correct. Topic 3 priority scheduling: low-priority processes may never execute (starvation). The solution is aging: gradually increase the priority of processes that wait a long time.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `The FCFS algorithm is particularly troublesome for ____________`, o: [
        [`multiprocessor systems`, `The number of CPUs is not what makes non-preemption a problem (Topic 3).`],
        [`time sharing systems`, `Correct. FCFS is non-preemptive (Topic 3), while time-sharing must switch the CPU among users so often that each can interact (Topic 1). One long process would hold the CPU and leave everyone without a response. The wording "particularly troublesome" is the textbook's.`],
        [`operating systems`, `Too general: FCFS is itself a method operating systems use (Topic 3).`],
        [`multiprogramming systems`, `Weaker fit: batch multiprogramming only needs the CPU busy, with no users waiting for quick responses (Topic 1).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `What is FIFO algorithm?`, o: [
        [`first executes the job that needs minimal processor`, `Minimal processor need first is SJF (Topic 3).`],
        [`first executes the job that came in last in the queue`, `Last in the queue first is LIFO, the opposite of FIFO.`],
        [`first executes the job that has maximum processor needs`, `Maximum need first is longest-job-first; FIFO looks at arrival order, not CPU need.`],
        [`first executes the job that came in first in the queue`, `Correct. FIFO (First In, First Out) is another name for FCFS: the ready queue is served in arrival order, so the job at the front runs first (Topic 3).`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `"Amount of time a process has been waiting in the ready queue is called waiting time."`, o: [
        [`True`, `Correct. Topic 3's definition word for word: waiting time is the amount of time a process has been waiting in the ready queue (minimize it). Waiting time = turnaround − burst.`],
        [`False`, `False is wrong: this is exactly the lecture's definition of waiting time (Topic 3).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `Round robin scheduling falls under the category of ____________`, o: [
        [`Preemptive scheduling`, `Correct. Topic 3: each process gets a time quantum; when it expires the process is preempted and added to the end of the ready queue, even if unfinished. That makes RR preemptive.`],
        [`Non-preemptive scheduling`, `Non-preemptive means keeping the CPU until finishing or waiting, as in FCFS; RR does not allow that (Topic 3).`],
        [`None of the mentioned`, `"None" is wrong because preemptive is correct (Topic 3).`],
        [`All of the mentioned`, `An algorithm cannot be both preemptive and non-preemptive (Topic 3).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `Which of the following algorithms tends to minimize the process flow time?`, o: [
        [`Earliest Deadline First`, `Earliest Deadline First is a real-time method that aims to meet deadlines, not to minimize flow time.`],
        [`First come First served`, `FCFS ignores job length, so a long job at the front makes short jobs wait (convoy effect, Topic 3).`],
        [`Shortest Job First`, `Correct. Flow time is another name for turnaround time. SJF is optimal: it gives the minimum average waiting time for a given set of processes, so short jobs do not wait behind long ones and average turnaround is also lowest (Topic 3).`],
        [`Longest Job First`, `Longest first makes every short job wait as long as possible: the worst choice for this.`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `Which of the following is Preemptive, priority-based scheduling guarantees?`, o: [
        [`hard real-time functionality`, `Hard real-time requires every task to finish by its deadline, which needs features beyond priorities and preemption (Silberschatz).`],
        [`soft real-time functionality`, `Correct. The standard textbook says a preemptive, priority-based scheduler only guarantees soft real-time functionality: the most urgent process gets the CPU first, but the scheduler alone does not promise that deadlines are met.`],
        [`all of the mentioned`, `Hard real-time and memory protection are not guaranteed, so not all.`],
        [`protection of memory`, `Memory protection is done by hardware such as base and limit registers (Topic 4), not CPU scheduling.`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `The strategy of making processes that are logically runnable to be temporarily suspended is called ____________`, o: [
        [`Non preemptive scheduling`, `The opposite: a process keeps the CPU until it finishes or switches to waiting by itself (Topic 3).`],
        [`Preemptive scheduling`, `Correct. Topic 3: in preemptive scheduling the CPU can be taken from a running process even though it could keep running; it goes back to ready and continues later.`],
        [`Shortest job first`, `SJF is a specific algorithm that picks by burst length; its basic form is non-preemptive (Topic 3).`],
        [`First come First served`, `FCFS is a specific non-preemptive algorithm; the scheduler never suspends a running process (Topic 3).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `With round robin scheduling algorithm in a time shared system ____________`, o: [
        [`using very small time slices converts it into First come First served scheduling algorithm`, `Backwards: small slices cause constant switching; it is large slices that give FCFS (Topic 3).`],
        [`using very small time slices converts it into Shortest Job First algorithm`, `RR never looks at burst length, so it does not become SJF (Topic 3).`],
        [`using extremely small time slices increases performance`, `Context-switch overhead takes more and more CPU time, so performance gets worse (Topic 3).`],
        [`using very large time slices converts it into First come First served scheduling algorithm`, `Correct. Topic 3: q large → behaves like FIFO/FCFS, because every process finishes within one slice and is never preempted. q small → too many context switches.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `What is ‘Aging’?`, o: [
        [`keeping track of cache contents`, `Tracking cache contents is the cache hardware's job; it has nothing to do with priority.`],
        [`increasing the priority of jobs to ensure termination in a finite time`, `Correct. Topic 3: aging is the solution to starvation in priority scheduling: the priority of a waiting process is gradually increased, so it eventually runs and finishes.`],
        [`keeping track of what pages are currently residing in memory`, `That is what the page table does, using valid-invalid bits (Topics 4, 5).`],
        [`keeping track of how many times a given page is referenced`, `That is reference counting, as in page-replacement algorithms (Topic 5), not aging as a scheduling technique.`]
      ], a: 1, src: `Midterm 2026/27` }
    ]
  }
};

// Essay drill, first written for the 2026/2027 final (Chapters 7 and 8 are the essay focus; Part C = topics called important in the lectures). Arabic in ar/os.js, same order.
PAPERS.os.exams.push({
 "title": "Essay drill · Ch 7 & 8 + the doctors' list",
 "meta": "Operating Systems final, written part · Before the 2026/27 final the doctor said the essay questions focus on Chapters 7 and 8; Part C covers the topics he called important in the lectures (as a classmate noted them). Draft each answer before opening the model answer.",
 "note": "Practice questions, not a real paper. Five of the six essays in the 2026/27 final are covered here; the sixth, preemptive vs non-preemptive, is inside Part C question 7. Every model answer comes from the 2026/27 slides (Topics 1–8); where the slides do not cover a question (open-file locking), it is marked as the textbook's. Each question says where it was asked before.",
 "focus": true,
 "sections": [
  {
   "title": "Part A · Chapter 7 · File-System",
   "marks": "Essay focus · 10 questions",
   "items": [
    {
     "type": "written",
     "q": "1. State the file attributes.",
     "ans": "<b>Name</b>: the only information kept in human-readable form.<br><b>Identifier</b>: unique tag (number) that identifies the file within the file system.<br><b>Type</b>: needed for systems that support different types.<br><b>Location</b>: pointer to the file's location on the device.<br><b>Size</b>: current file size.<br><b>Protection</b>: controls who can do reading, writing, executing.<br><b>Time, date and user identification</b>: data for protection, security and usage monitoring.<br>Information about files is kept in the <b>directory structure</b>, which is maintained on the disk. Extended attributes include the file checksum.",
     "why": "Topic 7 review question 1 (slide 3). Seven attributes; give each a short meaning."
    },
    {
     "type": "written",
     "q": "2. State the file operations.",
     "ans": "A file is an abstract data type with these operations:<br>• <b>Create</b><br>• <b>Write</b>: at the <b>write pointer</b> location<br>• <b>Read</b>: at the <b>read pointer</b> location<br>• <b>Reposition within the file</b>: <b>seek</b><br>• <b>Delete</b><br>• <b>Truncate</b><br>• <b>Open(F<sub>i</sub>)</b>: search the directory structure on disk for entry F<sub>i</sub>, and move the content of the entry to memory<br>• <b>Close(F<sub>i</sub>)</b>: move the content of entry F<sub>i</sub> in memory to the directory structure on disk<br>To manage open files the OS keeps the <b>open-file table</b>, a per-process <b>file pointer</b>, the <b>file-open count</b> and the <b>access rights</b>.",
     "why": "Topic 7 review question 2 (slides 5–6). Open and close are the two the doctors expect you to explain."
    },
    {
     "type": "written",
     "q": "3. Describe the open-file locking.",
     "ans": "Open-file locking lets a process <b>lock an open file (or a region of it)</b> so that other processes cannot access it at the same time. It prevents data corruption when two programs write the same place.<br>• <b>Shared lock</b>: several processes can hold it together (like a reader lock: many readers).<br>• <b>Exclusive lock</b>: only one process can hold it (like a writer lock).<br>• While a lock is held, other processes that need it <b>wait until it is released</b>.<br>• <b>Mandatory locking</b>: the OS enforces the lock on every access (Windows).<br>• <b>Advisory locking</b>: processes must check the lock themselves; the OS does not stop them (UNIX).",
     "why": "Topic 7 review question 3. <b>No content slide teaches it</b>: this answer is from the textbook (Silberschatz, file locking), checked against the student summary \"OS (to final)\". If it comes, write the idea + shared/exclusive + wait."
    },
    {
     "type": "written",
     "q": "4. What are the file access methods?",
     "ans": "<b>Sequential access</b> (tape model: beginning, current position, end; read or write moves forward, rewind goes back):<br>• read next, write next, reset<br>• no read after last write (rewrite)<br><b>Direct access</b>: the file is fixed-length logical records:<br>• read n, write n, position to n, read next, write next, rewrite n<br>• n = <b>relative block number</b> (lets the OS decide where to place the file)<br><b>Simulating sequential access on a direct-access file</b> (cp = current position):<pre>reset       →  cp = 0;\nread next   →  read cp;  cp = cp + 1;\nwrite next  →  write cp; cp = cp + 1;</pre>",
     "why": "Topic 7 review question 4 (slides 9–11). Draw the cp table: it is the easy marks."
    },
    {
     "type": "written",
     "q": "5. Differentiate between single-level and two-level directory.",
     "ans": "<table><tr><th></th><th>Single-level</th><th>Two-level</th></tr><tr><td>Structure</td><td>A single directory for <b>all users</b></td><td>A <b>separate directory for each user</b> (UFD, user file directory, under the MFD, master file directory)</td></tr><tr><td>Naming</td><td><b>Naming problem</b>: all files must have unique names</td><td>Different users can have the <b>same file name</b>; files are named by a <b>path name</b></td></tr><tr><td>Grouping</td><td><b>Grouping problem</b>: no logical grouping</td><td><b>No grouping capability</b></td></tr><tr><td>Searching</td><td>Slow as the directory grows</td><td><b>Efficient searching</b></td></tr></table>Next step: <b>tree-structured</b> directories add grouping, a current (working) directory and absolute or relative path names.",
     "why": "Topic 7 review question 5 (slides 14–16). A table with naming, grouping and searching is what earns the marks."
    },
    {
     "type": "written",
     "q": "6. Describe in detail the three allocation methods.",
     "ans": "An allocation method refers to how disk blocks are allocated for files.<br><b>1. Contiguous allocation</b>: each file occupies a set of contiguous blocks.<br>• Best performance in most cases.<br>• Simple: only the <b>starting location (block #) and length</b> (number of blocks) are required (e.g. mail: start 19, length 6).<br>• Problems: finding space for the file, knowing the file size, <b>external fragmentation</b>, need for compaction off-line (downtime) or on-line.<br><b>2. Linked allocation</b>: each file is a linked list of blocks scattered anywhere on the disk.<br>• Each block contains a pointer to the next block; the file ends at a null pointer; the free-space management system is called when a new block is needed.<br>• Advantages: no external fragmentation, no compaction, no need to declare the size at creation.<br>• Disadvantages: reliability (pointers lost or damaged), locating a block can take many I/Os and disk seeks, space is required for pointers.<br>• <b>FAT</b> variation: the links are kept in a table at the start of the volume (test: 217 → 618 → 339).<br><b>3. Indexed allocation</b>: each file has its own <b>index block(s)</b> of pointers to its data blocks (jeep → index block 19: 9, 16, 1, 10, 25, −1 …).<br>• Needs an index table; <b>random access</b>; dynamic access <b>without external fragmentation</b>, but has the <b>overhead of the index block</b>.<br>• Max 256 KB with 512-byte blocks → only 1 index block. Unbounded length (512-word blocks) → <b>linked scheme</b>: link the blocks of the index table (no limit on size).",
     "why": "Asked in five finals: 2021/22 Q1-7, 2022/23 Q2-f, 2023/24 Q2-c (indexed in detail), 2024/25 Q1-5 (linked and indexed), 2026/27 Q1-e (advantages and disadvantages of contiguous and linked); also Topic 7 review questions 6–7 (slides 26–33). Draw a small figure for each method if you have time."
    },
    {
     "type": "written",
     "q": "7. Differentiate between linked allocation and indexed allocation.",
     "ans": "<table><tr><th></th><th>Linked allocation</th><th>Indexed allocation</th></tr><tr><td>Idea</td><td>Each file is a linked list of disk blocks; each block holds a pointer to the next; the file ends at a null pointer</td><td>Each file has its own index block containing pointers to all its data blocks</td></tr><tr><td>Directory holds</td><td>Start (and end) block</td><td>Address of the index block</td></tr><tr><td>Access</td><td>Sequential only; locating a block needs many I/Os and seeks</td><td>Random (direct) access through the index</td></tr><tr><td>Fragmentation</td><td>No external fragmentation, no compaction</td><td>No external fragmentation</td></tr><tr><td>Size at creation</td><td>Not needed</td><td>Not needed</td></tr><tr><td>Overhead / problems</td><td>Space for pointers in each block; reliability (lost or damaged pointer)</td><td>Overhead of the index block; large files need linked index blocks</td></tr><tr><td>Variant</td><td>FAT keeps the links in a table</td><td>Linked scheme of index blocks for unbounded size</td></tr></table>",
     "why": "Final 2025/2026 Q2-b. Topic 7, slides 28–33. A table with idea, directory entry, access, fragmentation and overhead."
    },
    {
     "type": "written",
     "q": "8. Explain the File-Allocation Table (FAT) using the lecture's example.",
     "ans": "FAT is a variation of <b>linked allocation</b>: instead of a pointer inside each data block, the links are kept in a <b>table at the beginning of the volume</b>, with <b>one entry per disk block</b> (indexed 0 … no. of disk blocks − 1).<br>Slide example: the directory entry <b>test</b> holds <b>start block 217</b>.<pre>directory: test ... start 217\nFAT[217] = 618\nFAT[618] = 339\nFAT[339] = end of file (blank on the slide; written −1)\nchain: 217 → 618 → 339</pre>To read block i of the file, follow the chain in the FAT (which can be cached in memory) instead of reading every data block on the way.",
     "why": "Topic 7 slide 30. Careful: the \"−1\" printed under the slide's FAT is part of the row label \"no. of disk blocks − 1\"; the slide leaves 339's entry blank."
    },
    {
     "type": "written",
     "q": "9. Describe file sharing and protection. How is a file protected in UNIX?",
     "ans": "<b>Sharing</b> on multi-user systems is desirable and may be done through a <b>protection scheme</b>; on distributed systems files are shared across a network (<b>NFS</b>). <b>User IDs</b> identify users (per-user permissions); <b>group IDs</b> give group access rights; each file has an <b>owner</b> and a <b>group</b>.<br><b>Protection</b>: the file owner/creator should be able to control <b>what can be done and by whom</b>. Types of access: <b>read, write, execute, append, delete, list</b>.<br><b>UNIX</b>: modes of access read, write, execute (RWX) for three classes of users:<pre>owner  access  7  →  1 1 1   (RWX)\ngroup  access  6  →  1 1 0   (RW-)\npublic access  1  →  0 0 1   (--X)\n\nchmod 761 game</pre>Ask the manager to create a group (say G) and add users, then attach the group to the file. Windows uses <b>access-control lists</b>: each user or group gets Allow / Deny for full control, modify, read &amp; execute, read, write and special permissions.",
     "why": "Topic 7 slides 20–23 (sharing, protection, access lists and groups)."
    },
    {
     "type": "written",
     "q": "10. Describe the directory structure: its operations, its organization goals, and how a directory is implemented.",
     "ans": "A <b>directory</b> is a collection of nodes containing information about all files; <b>both the directory structure and the files reside on disk</b>.<br><b>Operations</b>: search for a file, create a file, delete a file, list a directory, rename a file, traverse the file system.<br><b>Organize the directory to obtain</b>: <b>Efficiency</b> (locating a file quickly); <b>Naming</b> (convenient to users: two users can have the same name for different files, the same file can have several different names); <b>Grouping</b> (logical grouping of files by properties, e.g. all Java programs, all games).<br><b>Directory implementation</b>:<br>• <b>Linear list</b> of file names with pointers to the data blocks: simple to program, but time-consuming to execute (linear search); could keep it ordered alphabetically via a linked list or a B+ tree.<br>• <b>Hash table</b>: linear list with a hash data structure: decreases directory search time; <b>collisions</b> (two file names hash to the same location); only good if entries are fixed size, or use the chained-overflow method.",
     "why": "Topic 7 slides 12–14 and 25."
    }
   ]
  },
  {
   "title": "Part B · Chapter 8 · I/O Systems",
   "marks": "Essay focus · 10 questions",
   "items": [
    {
     "type": "written",
     "q": "1. State the advantages of using DMA (Direct Memory Access).",
     "ans": "• Used for high-speed I/O devices able to transmit at close to memory speeds.<br>• Avoids programmed I/O (one byte at a time) for large data movement: the controller transfers <b>blocks</b> directly between the device and main memory <b>without CPU intervention</b> (bypasses the CPU).<br>• <b>Only one interrupt per block</b> rather than one per byte, so fewer interrupts and context switches.<br>• The CPU is free to do other work during the transfer. Cycle stealing costs a little, but it is still much more efficient.",
     "why": "Final 2021/22 Q1-8 and Final 2024/25 Q1-6; Topic 8 review question 1 (slide 11)."
    },
    {
     "type": "written",
     "q": "2. State the six-step process to perform DMA transfer.",
     "ans": "1. Device driver is told to transfer disk data to a buffer at address X.<br>2. Device driver tells the disk controller to transfer C bytes from disk to the buffer at address X.<br>3. Disk controller initiates the DMA transfer.<br>4. Disk controller sends each byte to the DMA controller.<br>5. DMA controller transfers bytes to buffer X, increasing the memory address and decreasing C until C = 0.<br>6. When C = 0, DMA interrupts the CPU to signal transfer completion.",
     "why": "Final 2023/24 Q2-d and Final 2025/26 Q3-b; Topic 8 review question 3 (slide 12). Learn the six steps word for word, with X and C."
    },
    {
     "type": "written",
     "q": "3. Draw the block diagram of the interrupt-driven I/O cycle.",
     "ans": "<pre>          CPU                                 I/O controller\n\n 1  device driver initiates I/O  ───────►  2  initiates I/O\n  ┊                                              │\n  ┊ CPU executing checks for                     ▼\n  ┊ interrupts between instructions          3  input ready, output\n  ▼                                             complete, or error:\n 4  CPU receiving interrupt,      ◄───────     generates interrupt signal\n    transfers control to\n    interrupt handler\n  ▼\n 5  interrupt handler processes data,\n    returns from interrupt\n  ▼\n 6  CPU resumes processing of\n    interrupted task\n  │\n  └──── 7 ────►  back to 1</pre>Two columns (CPU on the left, I/O controller on the right), seven numbered arrows; the CPU checks the <b>interrupt-request line</b> after every instruction, saves state, runs the handler at a fixed address, then restores state.",
     "why": "Topic 8 review question 2 (slide 9). The student summary leaves this answer blank, so practise drawing it here."
    },
    {
     "type": "written",
     "q": "4. What are the various kinds of performance overheads associated with servicing an interrupt?",
     "ans": "When an interrupt occurs, the currently executing process is interrupted and its <b>state is stored in its PCB</b>. The <b>interrupt service routine</b> is then run to deal with the interrupt. On completion, the <b>state of the process is restored</b> and the process resumes. So the overheads are the cost of <b>saving and restoring process state</b> (context switches) plus executing the handler (and data copying).",
     "why": "Final 2022/23 Q2-g; Topic 8 review question 4 (slide 16)."
    },
    {
     "type": "written",
     "q": "5. How can I/O performance be improved?",
     "ans": "I/O is a major factor in system performance: it demands the CPU to execute device-driver and kernel I/O code, causes <b>context switches due to interrupts</b>, and causes <b>data copying</b>. To improve performance:<br>• <b>Reduce the number of context switches</b><br>• <b>Reduce data copying</b><br>• <b>Reduce interrupts</b> by using large transfers, smart controllers, polling<br>• <b>Use DMA</b><br>• <b>Use smarter hardware devices</b><br>• <b>Balance CPU, memory, bus and I/O performance</b> for the highest throughput",
     "why": "Final 2026/27 Q1-f; Topic 8 review question 5 (slide 17). The doctor's list also names \"Performance (how to improve the performance)\". Six bullets, in the slide's order."
    },
    {
     "type": "written",
     "q": "6. Describe polling (handshaking). Why are interrupts often better?",
     "ans": "<b>Polling</b>, for each byte of I/O:<br>1. Read the <b>busy bit</b> from the status register until it is 0.<br>2. The host sets the read or write bit, and if writing copies the data into the data-out register.<br>3. The host sets <b>command-ready</b>.<br>4. The controller sets busy, executes the transfer.<br>5. The controller clears busy, error and command-ready when the transfer is done.<br>Step 1 is a <b>busy-wait cycle</b> waiting for I/O from the device: reasonable if the device is fast, but <b>inefficient if the device is slow</b> (the CPU could switch to other tasks).<br><b>Interrupts</b>: it is more efficient for the controller to <b>notify the CPU</b> when the device is ready. The CPU senses the <b>interrupt-request line</b> after every instruction; when it is asserted, it saves state and jumps to the <b>interrupt handler</b>, which finds the cause, processes it, restores state and returns.",
     "why": "Topic 8 slides 7–8."
    },
    {
     "type": "written",
     "q": "7. Describe the DMA: why is it used and how does it work?",
     "ans": "DMA is used to <b>avoid programmed I/O</b> (one byte at a time) for large data movement. It requires a <b>DMA controller</b> and <b>bypasses the CPU</b> to transfer data directly between the I/O device and memory.<br>The OS writes a <b>DMA command block</b> into memory:<br>1. Source and destination addresses<br>2. Read or write mode<br>3. Count of bytes<br>4. Writes the location of the command block to the DMA controller<br>5. <b>Bus mastering</b> of the DMA controller: it grabs the bus from the CPU (<b>cycle stealing</b> from the CPU, but still much more efficient)<br>6. When done, it <b>interrupts</b> to signal completion",
     "why": "Topic 8 slide 11. Do not mix this list (the command block) with the six steps of a transfer (slide 12)."
    },
    {
     "type": "written",
     "q": "8. Explain the I/O hardware: ports, buses, controllers, device registers and memory-mapped I/O.",
     "ans": "Devices interface with the computer through signals: <b>port</b> = connection point for a device; <b>bus</b> = shared direct access (PCI common in PCs and servers, PCI Express; an <b>expansion bus</b> connects relatively slow devices); <b>controller (host adapter)</b> = electronics that operate a port, bus or device (sometimes integrated, sometimes a separate circuit board; contains a processor, microcode, private memory, bus controller).<br><b>Device registers</b>: the driver places commands, addresses and data to write, or reads data after the command executes: <b>data-in</b>, <b>data-out</b>, <b>status</b>, <b>control</b> registers (typically 1–4 bytes, or a FIFO buffer).<br>Devices have <b>addresses</b>, used by <b>direct I/O instructions</b> or <b>memory-mapped I/O</b>: the device data and command registers are mapped into the processor address space (especially for large address spaces, e.g. graphics).<br>Device drivers encapsulate device details and present a device-access interface to the I/O subsystem.",
     "why": "Topic 8 slides 2–5."
    },
    {
     "type": "written",
     "q": "9. Differentiate between block and character devices, and state the characteristics of I/O devices.",
     "ans": "<table><tr><th></th><th>Block devices</th><th>Character devices</th></tr><tr><td>Examples</td><td>Disk drives</td><td>Keyboards, mice, serial ports</td></tr><tr><td>Commands</td><td>read, write, seek</td><td><code>get()</code>, <code>put()</code></td></tr><tr><td>Access</td><td>Raw I/O, direct I/O or file-system access; memory-mapped file access possible (via demand paging); DMA</td><td>Libraries layered on top allow line editing</td></tr></table><b>Characteristics</b> (devices vary in many dimensions): character-stream or block; sequential or random-access; synchronous or asynchronous (or both); sharable or dedicated; speed of operation; read-write, read-only or write-only.",
     "why": "Topic 8 slides 13 and 15."
    },
    {
     "type": "written",
     "q": "10. Describe the kernel I/O structure.",
     "ans": "I/O system calls encapsulate device behaviours in generic classes; the <b>device-driver layer hides differences among I/O controllers from the kernel</b>, so new devices using already-implemented protocols need no extra work.<pre>                 kernel\n         kernel I/O subsystem          ┐\n  SCSI │ keyboard │ mouse │ PCI │ floppy │ ATAPI   device drivers   ┘ software\n ──────────────────────────────────────────────────────────\n  SCSI │ keyboard │ mouse │ PCI │ floppy │ ATAPI   device controllers ┐\n  devices: SCSI devices, keyboard, mouse,                          │ hardware\n  PCI bus, floppy-disk drives, ATAPI (disks, tapes, drives)        ┘</pre>The line between the drivers and the controllers is the software–hardware boundary.",
     "why": "Topic 8 slide 14."
    }
   ]
  },
  {
   "title": "Part C · Called important in the lectures (Chapters 1–6)",
   "marks": "The doctor's list · 8 questions",
   "items": [
    {
     "type": "written",
     "q": "1. Differentiate between a zombie and an orphan process.",
     "ans": "<table><tr><th></th><th>Zombie</th><th>Orphan</th></tr><tr><td>What happened</td><td>The <b>child has terminated</b>, but <b>no parent is waiting</b>: the parent has not called <code>wait()</code> yet</td><td>The <b>parent terminated without invoking</b> <code>wait()</code>, so the child is left without a parent</td></tr><tr><td>Still running?</td><td>No: finished, only its entry (status) is kept until the parent collects it</td><td>Yes, it may still be running</td></tr></table><code>pid = wait(&amp;status);</code> returns the status and pid of the terminated child. Related: some OSs do not let a child exist after its parent ends (<b>cascading termination</b>, initiated by the OS).",
     "why": "Topic 2, process termination (slide on wait()). On the doctor's list."
    },
    {
     "type": "written",
     "q": "2. Draw and describe the process states (the process life cycle).",
     "ans": "<pre>        admitted            interrupt            exit\n  new ─────────► ready ◄──────────── running ─────────► terminated\n                   ▲   ───────────────►  │\n                   │   scheduler dispatch│\n   I/O or event    │                     │ I/O or event wait\n   completion      └────── waiting ◄─────┘</pre><b>new</b>: the process is being created. <b>ready</b>: waiting to be assigned to a processor. <b>running</b>: instructions are being executed. <b>waiting</b>: waiting for some event (I/O completion, signal). <b>terminated</b>: finished execution.",
     "why": "Finals 2021/22, 2024/25 and 2026/27; Topic 2 slides 4–5. \"Process cycle\" on the doctor's list. If it says CPU–I/O burst cycle instead, that is Topic 3 slide 2."
    },
    {
     "type": "written",
     "q": "3. What are the four necessary conditions for deadlock, and how is deadlock prevented?",
     "ans": "<b>Conditions</b>: mutual exclusion, hold and wait, no preemption, circular wait (all four simultaneously).<br><b>Prevention</b> (deny one condition):<br>• Mutual exclusion: not required for sharable resources (read-only files), but must hold for non-sharable ones.<br>• Hold and wait: request all resources before execution, or only when holding none (low utilization, starvation).<br>• No preemption: a process that cannot get a requested resource releases all the resources it holds.<br>• Circular wait: total ordering of resource types; request in increasing order.",
     "why": "Final 2022/23 Q2-e (the conditions alone in 2021/22, 2024/25 and 2026/27); Topic 6 slides 3 and 11–13. On the doctor's list."
    },
    {
     "type": "written",
     "q": "4. What is the operating-system definition, and what are its objectives (goals)?",
     "ans": "An operating system is a program that acts as an <b>intermediary between a user of a computer and the computer hardware</b>. There is no universally accepted definition, but:<br>• <b>OS is a resource allocator</b>: manages all resources and decides between conflicting requests for efficient and fair resource use.<br>• <b>OS is a control program</b>: controls execution of programs to prevent errors and improper use of the computer.<br>• \"Everything a vendor ships when you order an operating system\" is a good approximation (but varies wildly).<br>• \"The one program running at all times on the computer\" is the <b>kernel</b>. Everything else is either a system program (ships with the OS) or an application program.<br><br><b>Goals</b>: 1. <b>Execute user programs</b> and make solving user problems easier.<br>2. Make the computer system <b>convenient</b> to use.<br>3. Use the computer hardware in an <b>efficient</b> manner.",
     "why": "Final 2022/23 and 2025/26 (definition), Finals 2023/24 and 2026/27 (goals); Topic 1 slides 3 and 7–8. On the doctor's list."
    },
    {
     "type": "written",
     "q": "5. Describe the memory allocation strategies for the dynamic storage-allocation problem (first-fit, best-fit, worst-fit).",
     "ans": "<b>Dynamic storage-allocation problem</b>: how to satisfy a request of size <i>n</i> from a list of free holes?<br>• <b>First-fit</b>: allocate the <b>first</b> hole that is big enough.<br>• <b>Best-fit</b>: allocate the <b>smallest</b> hole that is big enough; must search the entire list, unless ordered by size; produces the smallest leftover hole.<br>• <b>Worst-fit</b>: allocate the <b>largest</b> hole; must also search the entire list; produces the largest leftover hole.<br>First-fit and best-fit are better than worst-fit in terms of speed and storage utilization.<br>Slide example (100, 500, 200, 300, 600 KB; processes 212, 417, 112, 426 KB): first-fit and worst-fit leave 426 K waiting; <b>best-fit places all four</b> (212 → 300, 417 → 500, 112 → 200, 426 → 600).",
     "why": "Topic 4 slides 17–20; the 100/500/200/300/600 problem came in Finals 2023/24 and 2025/26. \"Allocation method\" on the doctor's list most likely means the <b>file allocation methods</b> (Part A, Q6–7); this is the memory one, in case."
    },
    {
     "type": "written",
     "q": "6. Discuss the scheduling criteria (the optimization criteria).",
     "ans": "CPU utilization (max), throughput (max: processes completed per time unit), turnaround time (min: time to execute a process), waiting time (min: time in the ready queue), response time (min: time from request to first response).<br><b>Optimization criteria</b>: <b>max</b> CPU utilization, <b>max</b> throughput, <b>min</b> turnaround time, <b>min</b> waiting time, <b>min</b> response time.",
     "why": "Midterm 2021/22 A-d; Topic 3 slides 7–8. \"Scheduling criteria\" and most likely \"Optimisation\" on the doctor's list (which to maximize, which to minimize). SJF is the optimal algorithm for minimum average waiting time."
    },
    {
     "type": "written",
     "q": "7. What is the CPU scheduler? When do scheduling decisions take place, and what does the dispatcher do?",
     "ans": "The <b>CPU scheduler</b> (short-term scheduler) selects a process from the processes in the <b>ready queue</b> and allocates a CPU core to it (the queue may be ordered in various ways).<br>CPU-scheduling decisions may take place when a process:<br>1. switches from <b>running to waiting</b><br>2. switches from <b>running to ready</b><br>3. switches from <b>waiting to ready</b><br>4. <b>terminates</b><br>For 1 and 4 there is no choice (a new process must be selected): <b>non-preemptive</b>. For 2 and 3 there is a choice: <b>preemptive</b> (can cause race conditions when data is shared).<br>The <b>dispatcher</b> gives control of the CPU to the process selected by the scheduler: switching context, switching to user mode, jumping to the proper location in the user program to restart it. <b>Dispatch latency</b> = time to stop one process and start another.",
     "why": "Topic 3 slides 3–6. \"CPU Scheduler\" on the doctor's list."
    },
    {
     "type": "written",
     "q": "8. Describe the differences among short-term, medium-term and long-term scheduling.",
     "ans": "Short-term (CPU scheduler): selects the next ready process for the CPU; runs every few ms, so it must be fast.<br>Medium-term: swaps processes out of memory to disk and back in, to decrease the degree of multiprogramming.<br>Long-term (job scheduler): selects which processes enter the ready queue; runs infrequently (seconds, minutes); controls the degree of multiprogramming.",
     "why": "Finals 2022/23, 2023/24 and 2025/26 (short vs long), Midterm 2021/22; Topic 2 slides 11–12. On the doctor's list."
    }
   ]
  }
 ]
});

// Final 2026/2027 (os.js exams): its questions that were not already in the lecture quizzes. Arabic at the end of ar/os.js, same order.
PAPERS.os.quiz[1].push(...[
 {
  "q": "Which of the following memories has less speed in accessing data and volatile?",
  "o": [
   [
    "EPROM",
    "EPROM is non-volatile: it keeps its contents without power (Topic 1)."
   ],
   [
    "SRAM",
    "SRAM is volatile but it is the fastest one, used for caches. It answers the \"more speed\" version (Topic 1)."
   ],
   [
    "DRAM",
    "Correct. Two of the four are volatile: SRAM and DRAM. DRAM is the slower one because its cells must be refreshed. Earlier papers asked for <b>more</b> speed, where the answer is SRAM: read the word before choosing."
   ],
   [
    "EEPROM",
    "EEPROM is non-volatile, so it fails the second half of the question (Topic 1)."
   ]
  ],
  "a": 2,
  "src": "Exam 2026/27"
 },
 {
  "q": "The interrupt latency should be ________ for real time operating systems.",
  "o": [
   [
    "maximum",
    "A long latency would make the system miss its deadlines."
   ],
   [
    "minimal",
    "Correct. Interrupt latency is the time from the arrival of an interrupt to the start of its service routine. A real-time system must meet deadlines, so this time must be as small as possible. (Not in the lectures; answered from the standard textbook, Silberschatz.)"
   ],
   [
    "dependent on the scheduling",
    "It must be kept small whatever the scheduling algorithm is."
   ],
   [
    "zero",
    "Zero is impossible: the CPU must finish the current instruction and save the state first."
   ]
  ],
  "a": 1,
  "src": "Exam 2026/27"
 },
 {
  "q": "Program Initializes all aspects of the system that loads operating system kernel to start execution",
  "o": [
   [
    "Dispatcher",
    "The dispatcher gives the CPU to the process the short-term scheduler chose (Topic 3)."
   ],
   [
    "Boot strap",
    "Correct. Topic 1, computer startup: the bootstrap program is loaded at power-up or reboot from ROM or EPROM, initializes all aspects of the system, then loads the kernel and starts it."
   ],
   [
    "Compiler",
    "A compiler translates source code; it does not start the system (Topic 1)."
   ],
   [
    "Application",
    "Applications run only after the kernel is loaded (Topic 1)."
   ]
  ],
  "a": 1,
  "src": "Exam 2026/27"
 },
 {
  "q": "An event generated by a device in a computer to get attention of the CPU",
  "o": [
   [
    "Interrupts",
    "Correct. Topics 1 and 8: a device controller informs the CPU that it has finished, or needs service, by causing an interrupt."
   ],
   [
    "Polling",
    "In polling the CPU keeps asking the device, the opposite direction (Topic 8)."
   ],
   [
    "System calls",
    "A system call is a request from a program, not from a device (Topic 1)."
   ],
   [
    "none of the mentioned",
    "\"None\" is wrong because interrupts fit exactly (Topic 1)."
   ]
  ],
  "a": 0,
  "src": "Exam 2026/27"
 },
 {
  "q": "True or False: \"Processors for most mobile devices run at a slower speed than a processor in a desktop PC.\"",
  "o": [
   [
    "True",
    "Correct. Mobile devices run on batteries, so their processors are smaller, slower and use less power. Topic 1 says handheld computers are resource-poor and optimized for usability and battery life. (The comparison itself is from the standard textbook, Silberschatz; the lecture only says handhelds are resource-poor and optimized for battery life.)"
   ],
   [
    "False",
    "It is true: battery life and heat limit the speed of a mobile processor."
   ]
  ],
  "a": 0,
  "src": "Exam 2026/27"
 },
 {
  "q": "True or False: \"A dual-core system requires each core has its own cache memory.\"",
  "o": [
   [
    "True",
    "The dual-core figure in Topic 1 draws a cache in each core, which makes True tempting; it shows one common design, not a rule."
   ],
   [
    "False",
    "Correct. The word is <b>requires</b>. Cores often have their own cache, but they can also share one, so a separate cache is a design choice and not a requirement. (No official key, and this one is arguable. The textbook's answer is False; the lecture's figure shows a cache in each core, so a marker who follows the figure could accept True.)"
   ]
  ],
  "a": 1,
  "src": "Exam 2026/27"
 },
 {
  "q": "True or False: \"System calls can be run in either user mode or kernel mode.\"",
  "o": [
   [
    "True",
    "The call is requested from user mode, but it is executed in kernel mode, so \"either\" is wrong (Topic 1)."
   ],
   [
    "False",
    "Correct. Topic 1, dual mode: a program in user mode <i>makes</i> the call, which traps to the OS and sets the mode bit to 0. The system call itself then runs in <b>kernel mode</b> only."
   ]
  ],
  "a": 1,
  "src": "Exam 2026/27"
 }
]);
PAPERS.os.quiz[2].push(...[
 {
  "q": "The ________ of a process contains temporary data such as function parameters, return addresses, and local variables.",
  "o": [
   [
    "text section",
    "The text section holds the program code (Topic 2)."
   ],
   [
    "data section",
    "The data section holds global and static variables (Topic 2)."
   ],
   [
    "program counter",
    "The program counter holds the address of the next instruction, not data (Topic 2)."
   ],
   [
    "Stack",
    "Correct. Topic 2, process in memory: the stack holds temporary data (function parameters, return addresses, local variables) and grows down."
   ]
  ],
  "a": 3,
  "src": "Exam 2026/27"
 },
 {
  "q": "True or False: \"The difference between a program and a process is that a program is an active entity while a process is a passive entity.\"",
  "o": [
   [
    "True",
    "The two words are switched: the program is passive and the process is active (Topic 2)."
   ],
   [
    "False",
    "Correct. It is swapped. A program is the <b>passive</b> entity (an executable file on disk); a process is the <b>active</b> one (a program in execution) (Topic 2)."
   ]
  ],
  "a": 1,
  "src": "Exam 2026/27"
 },
 {
  "q": "True or False: \"The Process is a program in execution, it is the active part of the program.\"",
  "o": [
   [
    "True",
    "Correct. Topic 2: a process is a program in execution. The program on disk is passive; it becomes an active process when its executable file is loaded into memory."
   ],
   [
    "False",
    "It is true: \"a program in execution\" is the lecture's definition of a process (Topic 2)."
   ]
  ],
  "a": 0,
  "src": "Exam 2026/27"
 },
 {
  "q": "True or False: \"Context switch means a process switching from a 'blocked state' to 'ready state'.\"",
  "o": [
   [
    "True",
    "That move is the arrow \"I/O or event completion\" in the process-state diagram, and the CPU is not given to the process there (Topic 2)."
   ],
   [
    "False",
    "Correct. A context switch is the CPU switching <b>from one process to another</b>: save the state of the old process in its PCB and load the state of the new one (Topic 2). Blocked (waiting) → ready is only a state change when the I/O or event completes."
   ]
  ],
  "a": 1,
  "src": "Exam 2026/27"
 }
]);
PAPERS.os.quiz[3].push(...[
 {
  "q": "The number of processes completed per unit time is known as ________",
  "o": [
   [
    "Throughput",
    "Correct. Topic 3, scheduling criteria: throughput is the number of processes that complete their execution per time unit. We want to maximize it."
   ],
   [
    "Output",
    "\"Output\" is not a scheduling criterion (Topic 3)."
   ],
   [
    "Efficiency",
    "Efficiency is a general word; the measured criterion is throughput (Topic 3)."
   ],
   [
    "Capacity",
    "Capacity is how much a system can hold, not how many processes finish per time unit."
   ]
  ],
  "a": 0,
  "src": "Exam 2026/27"
 }
]);
