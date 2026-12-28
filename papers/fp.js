// File Processing past papers beyond the course file: questions answered from the lectures, with why every other choice is wrong.
window.PAPERS = window.PAPERS || {};
PAPERS.fp = {
  exams: [
    {
      title: `Midterm 2026/2027`,
      meta: `CS308 File Organization and Processing · Midterm, 1st term 2026/2027 · online quiz · 30 minutes · 20 marks · 30 questions · Lectures 1–4 · Dr. M. AbdelFattah`,
      note: `Confirmed by the doctor (November 2026). The answers are worked out from Lectures 1–4 and the 2022/23 midterm model answers. This midterm also asked the Lecture 4 heap and sorted file costs. On the disk-bottleneck question, a, b and d are all techniques on the slide and the answer is "Both A and B"; on "not used as a file opening mode", all four flags are in the lecture and the answer is ios::trunc. The questions are kept as they appeared, typos included ("Lenght", "Gide", "tansmit", "teckniques", "indepentent").`,
      sections: [
        { title: `Choose the correct answer`, marks: `30 questions`, items: [
          { type: `mcq`, q: `The average cost for the delete process of the sorted file is .................`, o: [`2D +C`, `1.25B(D + RC)`, `Dlog2B + Clog2R + 2*( 0.5B(D + RC) )`, `Dlog2B + Clog2R + 2D + C`], a: 2, why: `L4 cost table: sorted-file delete = search + 2·(0.5B(D+RC)). The search is a binary search, D·log₂B + C·log₂R; then every later record shifts one place, so on average half the file (0.5B pages) is read and written back (×2).`, ow: [`2D + C is the HEAP-file insert: read the last page, add the record, write it back (L4, Cost table).`, `1.25B(D + RC) is the HASHED-file scan (buckets ~80% full) (L4, Cost table).`, null, `This glues the sorted search onto the heap insert 2D + C; no operation in the cost table has it, and it leaves out shifting half the file (L4).`] },
          { type: `mcq`, q: `EOF is an integer type defined in stdio. hand has a value ____________`, o: [`NULL`, `0`, `– 1`, `1`], a: 2, why: `EOF is an integer constant defined in stdio.h with the value −1. The L1 readASCII() loop does result = fscanf(...) and stops when result == EOF; fgetc and fscanf return EOF (−1) at end of file or on error. (The lectures use EOF in code but do not print its value; −1 is the C standard value.)`, ow: [`NULL is a null POINTER: what fopen returns when the file cannot be opened (if (my_file == NULL)), not the integer EOF (L1).`, `0 is what fread returns at end of file (zero elements read); it is a count, not the EOF constant (L1).`, null, `1 is a normal successful count (e.g. fread read one record); it does not mean end of file (L1).`] },
          { type: `mcq`, q: `Network and CPU have to wait a long time for the disk to tansmit data, we have a various teckniques to solve this problem`, o: [`Disk striping and distributed processing`, `Redundant Array of indepentent disks`, `Both A and B`, `Disk cache`], a: 2, key: `Confirmed by the doctor. All of a, b and d are techniques from the slide; "Both A and B" is chosen because it covers the most of them (striping, multiprocessing, RAID).`, why: `L2 "Disk as a bottleneck": the network and CPU wait for the disk. Techniques: (1) multiprocessing, (2) disk striping, (3) RAID, (4) RAM disk, (5) disk cache. The question asks for the "various techniques", and "Both A and B" covers the most of them: striping + distributed processing (multiprocessing) + RAID.`, ow: [`Disk striping and distributed processing (multiprocessing) are techniques, but incomplete: RAID is one too, so "Both A and B" is fuller (L2, Disk bottleneck).`, `RAID is only one technique; striping and multiprocessing are also on the slide, so "Both A and B" is fuller (L2).`, null, `Disk cache is a real technique (number 5 on the slide), but it is only one; "Both A and B" groups more of the slide's techniques (L2).`] },
          { type: `mcq`, q: `Easy to jump ahead to the end of the field, it's advantage of ....`, o: [`Lenght indicator field structure`, `Keyword field structure`, `Fixed field structure`, `Delimiter field structure`], a: 0, why: `L3 field-structures table: with a length indicator each field starts with its length (e.g. 05 87359 07 CARROLL …), so the program reads the length and skips straight to the end of the field. Disadvantage: long fields need more than 1 byte to store the length.`, ow: [null, `Keyword = value's advantage is that fields are self-describing and may be missing; it gives no length to jump with (L3).`, `Fixed fields' advantage is "easy to read/store"; the jump-ahead advantage is listed for the length indicator (L3).`, `Delimiter is the opposite: you must check every byte to find the delimiter, so you cannot jump ahead (L3).`] },
          { type: `mcq`, q: `Used to carry, Gide and move the read/write head called .....`, o: [`Spindles`, `Platters`, `Arm assembly`, `Arms`], a: 3, why: `L2 disk components: the ARMS carry, guide and move the read/write heads; moving them to the right track is seeking (same question and answer in Midterm 2022/23 Model A).`, ow: [`Spindles hold the platters and rotate them under the heads; they do not move the heads (L2).`, `Platters are the circular disks that store the data on both surfaces (L2).`, `The arm assembly is the whole internal unit that holds the arms and heads; the specific part that carries and moves the heads is the arms (L2).`, null] },
          { type: `mcq`, q: `Waste space with padding, it's disadvantage of ....`, o: [`Lenght indicator field structure`, `Delimiter field structure`, `Fixed field structure`, `Keyword field structure`], a: 2, why: `L3 field-structures table: in a FIXED-length structure every field has a set size, so a short value (a 3-letter name in a 10-byte field) is padded with blanks, and the padding is wasted space. Advantage: easy to read/store.`, ow: [`Length indicator's disadvantage is that long fields need more than 1 byte for the length; there is no padding (L3).`, `Delimiter's disadvantage is checking every byte for the delimiter; it may waste LESS space (L3).`, null, `Keyword's disadvantage is the space taken by the keywords themselves; there is no padding (L3).`] },
          { type: `mcq`, q: `Fields are self describing, allows for missing fields, it's advantage of ....`, o: [`Fixed field structure`, `Keyword field structure`, `Lenght indicator field structure`, `Delimiter field structure`], a: 1, why: `L3 field-structures table: in keyword = value (e.g. last=Ames|first=Mary|city=Stillwater|) each field carries its own name, so fields are self-describing, and a field with no value can simply be left out. Disadvantage: the keywords waste space.`, ow: [`Fixed fields are known only by position: not self-describing, and a missing field still takes its padded space (L3).`, null, `A length indicator says how many bytes a field has, not which field it is (L3).`, `Delimited fields are separated by a symbol and known only by their order, so they are not self-describing (L3).`] },
          { type: `mcq`, q: `The average cost for the Search with equality selection process of the sorted file is .....`, o: [`Dlog2B + Clog2R`, `Dlog2B + Clog2R + 2*( 0.5B(D + RC) )`, `2D +C.`, `1.25B(D + RC)`], a: 0, why: `L4 cost table: equality search on a sorted file = D·log₂B + C·log₂R: a binary search over the B pages (D per page read), then a binary search over the R records inside the page (C per comparison).`, ow: [null, `That is the sorted-file INSERT/DELETE: search plus shifting half the file twice; a search does not shift anything (L4).`, `2D + C is the HEAP-file insert (L4, Cost table).`, `1.25B(D + RC) is the HASHED-file scan (L4, Cost table).`] },
          { type: `mcq`, q: `The small part of the disk, that move above the disk platter is ----`, o: [`Platter`, `Arm`, `Spindle`, `R/W Head`], a: 3, why: `L2: read/write heads are "the small part of the disk that moves above the disk platter". They fly above the surface (clearance as little as 3 nm) and move to the track that holds the data; each surface has its own head.`, ow: [`The platter is the circular magnetic disk that stores the data; the head moves above it (L2).`, `The arm carries, guides and moves the head; it is not the small part that reads and writes above the surface (L2).`, `The spindle holds and rotates the platters; it does not move above them (L2).`, null] },
          { type: `mcq`, q: `The Structures of file are .....`, o: [`Physical structure`, `Both A and B`, `Stream structure`, `Logical structures`], a: 1, why: `L1 "(3) File structures": a file has a LOGICAL structure (how programmers see it: text, image, data file…) and a PHYSICAL structure (how it is stored on secondary storage). "Both A and B" is mislabelled on the quiz: it means physical (a) and logical (d).`, ow: [`Physical structure alone is only half: the logical structure is the other one (L1, File structures).`, null, `Stream is one of the L3 ways of organizing data inside a file (stream, field, record), not one of the file's two structures (L3).`, `Logical structure alone is only half: the physical structure is the other one (L1, File structures).`] },
          { type: `mcq`, q: `The circular disk on which magnetic data is stored in a hard disk drive is .......`, o: [`Spindle`, `Arm assembly`, `Platter`, `Arm`], a: 2, why: `L2: the platter is "the circular disk on which magnetic data is stored in a hard disk drive". It is coated with a thin magnetic material and can store data on both surfaces.`, ow: [`The spindle is the shaft that holds and spins the platters; it stores nothing (L2).`, `The arm assembly holds the arms and heads that read and write the platters; it does not store data (L2).`, null, `The arm carries, guides and moves the read/write head (L2).`] },
          { type: `mcq`, q: `The average cost for the insert process of the heap file is ..................`, o: [`Dlog2B + Clog2R + B(D + RC)`, `1.25B(D + RC)`, `Dlog2B + Clog2R + 2D + C`, `2D +C.`], a: 3, why: `L4 cost table: a heap file has no order, so a new record always goes at the END: D to read the last page + C to add the record + D to write the page back = 2D + C, with no search.`, ow: [`That is the SORTED-file insert/delete: binary search plus shifting half the file, 2·0.5B(D+RC) = B(D+RC) (L4).`, `1.25B(D + RC) is the HASHED-file scan (L4, Cost table).`, `This puts the sorted search in front of the heap insert; a heap insert needs no search, and no operation in the table has this cost (L4).`, null] },
          { type: `mcq`, q: `What is the function of fputs()?`, o: [`write a line to a file`, `read a character from a file`, `read a line from a file`, `write a character to a file`], a: 0, why: `L1 C file functions: fputs(str, fp) writes a string (a line) to a file: f = file, put = write, s = string.`, ow: [null, `Reading one character is fgetc(fp) (L1).`, `Reading a line is fgets(str, n, fp), the reading partner of fputs (L1).`, `Writing one character is fputc(ch, fp) (L1).`] },
          { type: `mcq`, q: `The average cost for the scan process of the sorted file is ..................`, o: [`Dlog2B + Clog2R + 2D + C`, `1.25B(D + RC)`, `B( D+RC)`, `2D + C`], a: 2, why: `L4 cost table: scanning (fetching all records) costs B(D + RC) for a sorted file, the same as a heap file: read all B pages (D each) and process the R records on each page (C each).`, ow: [`This glues the sorted search onto the heap insert; no operation in the cost table has this formula (L4).`, `1.25B(D + RC) is the HASHED-file scan (buckets ~80% full, so 1.25× the pages); a sorted file is fully packed (L4).`, null, `2D + C is the HEAP-file insert, not a scan (L4).`] },
          { type: `mcq`, q: `The time to access a sector in a track on a surface is divided into .....`, o: [`Three components`, `Four components`, `one components`, `Two components`], a: 0, why: `L2 cost of a disk access: "the time to access a sector in a track on a surface is divided into 3 components": seek time (move the arm to the track), rotational delay (wait for the sector to come under the head) and transfer time (the head passes over the block).`, ow: [null, `Four is the number of platter components (sector, cluster, track, cylinder), a different list in the same lecture (L2).`, `The lecture splits the access time into three separate parts, not one (L2).`, `Two leaves one of the three out (usually transfer time) (L2).`] },
          { type: `mcq`, q: `The average cost for the Search with equality selection process of the heap file is ....`, o: [`B(D + RC) + C +D`, `2D +C.`, `0.5B(D + RC)`, `1.25B(D + RC)`], a: 2, why: `L4 cost table: equality search on a heap file = 0.5B(D + RC). The file has no order, so pages are read one by one; on average the record is found halfway, after 0.5B pages (if nothing matches, the whole file is scanned).`, ow: [`That is a heap DELETE using a full scan as its search (find it, then C + D to remove it and write the page back); a search reads only half the file on average and writes nothing (L4).`, `2D + C is the heap INSERT: read the last page, add, write back (L4).`, null, `1.25B(D + RC) is the HASHED-file scan (L4, Cost table).`] },
          { type: `mcq`, q: `It's time to take the disk to rotate so that the desired sector is under the read/write head`, o: [`Rotational delay (or latency)`, `Transfer time`, `Seek Time`, `Revolution time`], a: 0, why: `L2: rotational delay (latency) is the time needed for the disk to rotate so the sector we want is under the read/write head. Minimum 0, maximum one revolution, average half a revolution.`, ow: [null, `Transfer time is the head passing over the block, after the sector is already under it (L2).`, `Seek time is moving the ARM to the right track/cylinder: arm movement, not rotation (L2).`, `Revolution time is one FULL turn (e.g. 12 ms at 5000 rpm), which is only the MAXIMUM latency (L2).`] },
          { type: `mcq`, q: `The DBMS views the file as a series of .......`, o: [`Blocks`, `Clusters`, `Tracks`, `Bytes`], a: 0, why: `L2 organizing tracks: by SECTORS (used by the OS, whose file manager views the file as a series of clusters) or by BLOCKS (used by the DBMS: tracks divided into user-defined blocks/pages, each usually holding an integral number of logical records). So the DBMS sees blocks.`, ow: [null, `Clusters (fixed groups of contiguous sectors) are the OS file manager's view, not the DBMS's (L2).`, `Tracks are physical rings on the platter, part of the disk's geometry, not a file manager's view of a file (L2).`, `Bytes is the L3 stream view (a file as a stream of bytes), not the DBMS view (L3).`] },
          { type: `mcq`, q: `Have to check every byte of field, it's disadvantage of ....`, o: [`Keyword field structure`, `Fixed field structure`, `Delimiter field structure`, `Lenght indicator field structure`], a: 2, why: `L3 field-structures table: in a DELIMITED structure fields are separated by a special character (87359|CARROLL|ALICE IN WONDERLAND|), so to find the end of a field the program must check every byte for the delimiter. Advantage: may waste less space (no padding).`, ow: [`Keyword's disadvantage is the space taken by the keywords; its advantage is self-describing fields (L3).`, `Fixed fields' disadvantage is padding waste; field ends are at known positions, so no byte checking (L3).`, null, `Length indicator's disadvantage is that long fields need more than 1 byte for the length; its advantage is the opposite: jumping straight to the end of the field (L3).`] },
          { type: `mcq`, q: `Which function is used to reposition the file pointer?`, o: [`changep()`, `moveg()`, `go_p()`, `seekg()`], a: 3, why: `L1 C++ file I/O: seekg() ("seek get") moves the read file pointer, e.g. infile.seekg(0, infile.end) jumps to the end and tellg() then gives the size. Its partner for the write pointer is seekp(); the C equivalent is fseek().`, ow: [`changep() is not a C or C++ file function (L1).`, `moveg() does not exist; it only imitates the "g" of seekg (L1).`, `go_p() does not exist (L1).`, null] },
          { type: `mcq`, q: `Files of unordered records are called`, o: [`None of these`, `Stored files`, `Heap files`, `Hash files`], a: 2, why: `L4 "Ordered and Unordered (Heap / Sequential) Files": files of UNORDERED records are heap (pile) files. Records are kept in insertion order: a new record goes at the end (2D + C), and a search scans the file (0.5B(D + RC) on average).`, ow: [`"None of these" is wrong because heap files is the lecture's term (L4).`, `"Stored files" is not a file organization in the lecture; every file is stored somewhere (L4).`, null, `Hash files are organized by a hash function on a key that picks each record's bucket: a third organization, not unordered (L4–L5).`] },
          { type: `mcq`, q: `The average cost for the scan process of the heap file is ..................`, o: [`1.25B(D + RC)`, `2D +C.`, `B( D+RC)`, `Dlog2B + Clog2R + B(D + RC)`], a: 2, why: `L4 cost table: heap-file scan = B(D + RC): read all B pages (D each) and process the R records on each page (C each), the same as a sorted-file scan.`, ow: [`1.25B(D + RC) is the HASHED scan (buckets ~80% full, so 1.25× the pages); a heap file is fully packed (L4).`, `2D + C is the heap INSERT, not a scan (L4).`, null, `That is the SORTED-file insert/delete: binary search plus shifting half the file (L4).`] },
          { type: `mcq`, q: `It's the time for the read/write head to pass over a block.`, o: [`Transfer time`, `Seek Time`, `Rotational delay (or latency)`, `Revolution time`], a: 0, why: `L2: transfer time is the time for the read/write head to pass over a block. Transfer time = (bytes transferred / bytes on a track) × rotation time, or revolution time / sectors per track.`, ow: [null, `Seek time is moving the ARM to the right track; it happens before the head reaches the block (L2).`, `Rotational delay is waiting for the sector to rotate UNDER the head, before passing over it (L2).`, `Revolution time is a full turn; transfer time is only the fraction of a turn the block takes up (L2).`] },
          { type: `mcq`, q: `A hard disk with 20 surfaces will have _____ heads.`, o: [`20`, `5`, `10`, `1`], a: 0, why: `L2: each SURFACE has its own read/write head (the slide's drive with 4 platters has 8 surfaces and 8 heads). So 20 surfaces → 20 heads.`, ow: [null, `5 divides by 4 for no reason: it is neither the number of platters (10) nor the number of heads (L2).`, `10 is the number of PLATTERS (2 surfaces each); heads are counted per surface, not per platter (L2).`, `Every surface needs its own head; they all move together on the arm assembly, but there are still 20 of them (L2).`] },
          { type: `mcq`, q: `All the information on a single cylinder can be accessed without ………..`, o: [`Moving the Spindle`, `Rotation`, `moving the arm assembly`, `Seeking`], a: 2, why: `L2: a cylinder is the set of tracks directly above/below each other, all under the heads at one arm position, so its data can be read without moving the arm. Same question in Midterm 2022/23 Model B, model answer "moving the arm assembly".`, ow: [`The spindle never "moves": it only rotates the platters all the time (L2).`, `Rotation is still needed to bring each sector under the head; only arm movement is avoided (L2).`, null, `Seeking means moving the arm, the same idea, but the model answer (Model B) is "moving the arm assembly", matching the slide's "without moving the arm" (L2).`] },
          { type: `mcq`, q: `Which one of the following is correct syntax for opening a file.`, o: [`FILE *fopen(const *filename, const char *mode)`, `FILE *fopen(const *filename)`, `FILE *open(const *filename, const char *mode)`, `FILE open(const*filename)`], a: 0, why: `L1: in C a file is opened with fopen, which takes the file name and the mode ("r", "w", "a", "rb", "wb"…) and returns a FILE * pointer (NULL on failure), as in my_file = fopen("ascii.txt","r"). The real prototype is FILE *fopen(const char *filename, const char *mode); the quiz drops "char" from the first argument, but (a) is the only option with the right name, both arguments and the right return type.`, ow: [null, `No MODE: fopen always needs one so it knows whether to read, write or append (L1).`, `Wrong name: the C library function is fopen; open is the C++ stream method (infile.open(...)) or a low-level system call, neither returning FILE * (L1).`, `Wrong name, no mode, and it returns FILE by value instead of a FILE * pointer (L1).`] },
          { type: `mcq`, q: `An internal set of hard disk component containing arms which contain the read/write head`, o: [`Track`, `Arm assembly`, `Spindle`, `Platter`], a: 1, why: `L2: the arm assembly is "an internal set of hard disk components containing the arms, which contain the read/write heads". Its role is to read and write information from the platters; when it stops working, the drive fails.`, ow: [`A track is a ring on a platter surface where data is stored, part of the layout, not a set of components (L2).`, null, `The spindle holds and rotates the platters (L2).`, `The platter is the circular magnetic disk that stores the data (L2).`] },
          { type: `mcq`, q: `It's time to move the read/write arm to the correct cylinder`, o: [`Revolution time`, `Transfer time`, `Seek Time`, `Rotational delay (or latency)`], a: 2, why: `L2: seek time is the time to move the read/write arm to the correct cylinder. It is the first of the three access-time components and usually the slowest.`, ow: [`Revolution time is one full turn of the disk (e.g. 12 ms at 5000 rpm); no arm movement (L2).`, `Transfer time is the head passing over the block, after the arm is in place and the sector has arrived (L2).`, null, `Rotational delay is waiting for the disk to spin the sector under the head, after the seek (L2).`] },
          { type: `mcq`, q: `Which of the following is not used as a file opening mode?`, o: [`ios::in`, `ios::trunc`, `ios::binary`, `ios::ate`], a: 1, key: `Confirmed by the doctor. All four are in the L1 flag list; the answer is ios::trunc.`, why: `Strictly all four are flags you can pass when opening a C++ stream (L1 lists ios::in, out, app, ate, trunc, binary). The question comes from a well-known C++ MCQ bank whose answer is ios::trunc: it does not decide HOW you access the file (read, write, binary, position); it only truncates an existing file to zero length on opening ("always create new").`, ow: [`ios::in opens the file for input (reading): an opening mode (L1).`, null, `ios::binary opens the file in binary instead of text mode: an opening mode (L1).`, `ios::ate opens the file positioned at the end: an opening mode (L1).`] },
          { type: `mcq`, q: `The average cost for the insert process of the sorted file is ..................`, o: [`Dlog2B + Clog2R + 2*( 0.5B(D + RC) )`, `Dlog2B + Clog2R + 2D + C`, `1.25B(D + RC)`, `2D +C.`], a: 0, why: `L4 cost table: sorted-file insert = delete = search + 2·(0.5B(D+RC)). Binary search for the place (D·log₂B + C·log₂R), then every record with a greater key moves one place towards the end: half the file read and written back on average.`, ow: [null, `This puts the sorted search in front of the heap insert; it leaves out shifting half the file, and no operation in the table has it (L4).`, `1.25B(D + RC) is the HASHED-file scan (L4, Cost table).`, `2D + C is the HEAP insert: a heap just appends at the end, but a sorted file must keep its order (L4).`] }
        ] }
      ]
    }
  ],
  quiz: {
    1: [
      { q: `EOF is an integer type defined in stdio. hand has a value ____________`, o: [
        [`NULL`, `NULL is a null POINTER: what fopen returns when the file cannot be opened (if (my_file == NULL)), not the integer EOF (L1).`],
        [`0`, `0 is what fread returns at end of file (zero elements read); it is a count, not the EOF constant (L1).`],
        [`– 1`, `Correct. EOF is an integer constant defined in stdio.h with the value −1. The L1 readASCII() loop does result = fscanf(...) and stops when result == EOF; fgetc and fscanf return EOF (−1) at end of file or on error. (The lectures use EOF in code but do not print its value; −1 is the C standard value.)`],
        [`1`, `1 is a normal successful count (e.g. fread read one record); it does not mean end of file (L1).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `The Structures of file are .....`, o: [
        [`Physical structure`, `Physical structure alone is only half: the logical structure is the other one (L1, File structures).`],
        [`Both A and B`, `Correct. L1 "(3) File structures": a file has a LOGICAL structure (how programmers see it: text, image, data file…) and a PHYSICAL structure (how it is stored on secondary storage). "Both A and B" is mislabelled on the quiz: it means physical (a) and logical (d).`],
        [`Stream structure`, `Stream is one of the L3 ways of organizing data inside a file (stream, field, record), not one of the file's two structures (L3).`],
        [`Logical structures`, `Logical structure alone is only half: the physical structure is the other one (L1, File structures).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `What is the function of fputs()?`, o: [
        [`write a line to a file`, `Correct. L1 C file functions: fputs(str, fp) writes a string (a line) to a file: f = file, put = write, s = string.`],
        [`read a character from a file`, `Reading one character is fgetc(fp) (L1).`],
        [`read a line from a file`, `Reading a line is fgets(str, n, fp), the reading partner of fputs (L1).`],
        [`write a character to a file`, `Writing one character is fputc(ch, fp) (L1).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `Which function is used to reposition the file pointer?`, o: [
        [`changep()`, `changep() is not a C or C++ file function (L1).`],
        [`moveg()`, `moveg() does not exist; it only imitates the "g" of seekg (L1).`],
        [`go_p()`, `go_p() does not exist (L1).`],
        [`seekg()`, `Correct. L1 C++ file I/O: seekg() ("seek get") moves the read file pointer, e.g. infile.seekg(0, infile.end) jumps to the end and tellg() then gives the size. Its partner for the write pointer is seekp(); the C equivalent is fseek().`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `Which one of the following is correct syntax for opening a file.`, o: [
        [`FILE *fopen(const *filename, const char *mode)`, `Correct. L1: in C a file is opened with fopen, which takes the file name and the mode ("r", "w", "a", "rb", "wb"…) and returns a FILE * pointer (NULL on failure), as in my_file = fopen("ascii.txt","r"). The real prototype is FILE *fopen(const char *filename, const char *mode); the quiz drops "char" from the first argument, but (a) is the only option with the right name, both arguments and the right return type.`],
        [`FILE *fopen(const *filename)`, `No MODE: fopen always needs one so it knows whether to read, write or append (L1).`],
        [`FILE *open(const *filename, const char *mode)`, `Wrong name: the C library function is fopen; open is the C++ stream method (infile.open(...)) or a low-level system call, neither returning FILE * (L1).`],
        [`FILE open(const*filename)`, `Wrong name, no mode, and it returns FILE by value instead of a FILE * pointer (L1).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `Which of the following is not used as a file opening mode?`, o: [
        [`ios::in`, `ios::in opens the file for input (reading): an opening mode (L1).`],
        [`ios::trunc`, `Correct. Strictly all four are flags you can pass when opening a C++ stream (L1 lists ios::in, out, app, ate, trunc, binary). The question comes from a well-known C++ MCQ bank whose answer is ios::trunc: it does not decide HOW you access the file (read, write, binary, position); it only truncates an existing file to zero length on opening ("always create new").`],
        [`ios::binary`, `ios::binary opens the file in binary instead of text mode: an opening mode (L1).`],
        [`ios::ate`, `ios::ate opens the file positioned at the end: an opening mode (L1).`]
      ], a: 1, src: `Midterm 2026/27` }
    ],
    2: [
      { q: `Network and CPU have to wait a long time for the disk to tansmit data, we have a various teckniques to solve this problem`, o: [
        [`Disk striping and distributed processing`, `Disk striping and distributed processing (multiprocessing) are techniques, but incomplete: RAID is one too, so "Both A and B" is fuller (L2, Disk bottleneck).`],
        [`Redundant Array of indepentent disks`, `RAID is only one technique; striping and multiprocessing are also on the slide, so "Both A and B" is fuller (L2).`],
        [`Both A and B`, `Correct. L2 "Disk as a bottleneck": the network and CPU wait for the disk. Techniques: (1) multiprocessing, (2) disk striping, (3) RAID, (4) RAM disk, (5) disk cache. The question asks for the "various techniques", and "Both A and B" covers the most of them: striping + distributed processing (multiprocessing) + RAID.`],
        [`Disk cache`, `Disk cache is a real technique (number 5 on the slide), but it is only one; "Both A and B" groups more of the slide's techniques (L2).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `Used to carry, Gide and move the read/write head called .....`, o: [
        [`Spindles`, `Spindles hold the platters and rotate them under the heads; they do not move the heads (L2).`],
        [`Platters`, `Platters are the circular disks that store the data on both surfaces (L2).`],
        [`Arm assembly`, `The arm assembly is the whole internal unit that holds the arms and heads; the specific part that carries and moves the heads is the arms (L2).`],
        [`Arms`, `Correct. L2 disk components: the ARMS carry, guide and move the read/write heads; moving them to the right track is seeking (same question and answer in Midterm 2022/23 Model A).`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `The small part of the disk, that move above the disk platter is ----`, o: [
        [`Platter`, `The platter is the circular magnetic disk that stores the data; the head moves above it (L2).`],
        [`Arm`, `The arm carries, guides and moves the head; it is not the small part that reads and writes above the surface (L2).`],
        [`Spindle`, `The spindle holds and rotates the platters; it does not move above them (L2).`],
        [`R/W Head`, `Correct. L2: read/write heads are "the small part of the disk that moves above the disk platter". They fly above the surface (clearance as little as 3 nm) and move to the track that holds the data; each surface has its own head.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `The circular disk on which magnetic data is stored in a hard disk drive is .......`, o: [
        [`Spindle`, `The spindle is the shaft that holds and spins the platters; it stores nothing (L2).`],
        [`Arm assembly`, `The arm assembly holds the arms and heads that read and write the platters; it does not store data (L2).`],
        [`Platter`, `Correct. L2: the platter is "the circular disk on which magnetic data is stored in a hard disk drive". It is coated with a thin magnetic material and can store data on both surfaces.`],
        [`Arm`, `The arm carries, guides and moves the read/write head (L2).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `The time to access a sector in a track on a surface is divided into .....`, o: [
        [`Three components`, `Correct. L2 cost of a disk access: "the time to access a sector in a track on a surface is divided into 3 components": seek time (move the arm to the track), rotational delay (wait for the sector to come under the head) and transfer time (the head passes over the block).`],
        [`Four components`, `Four is the number of platter components (sector, cluster, track, cylinder), a different list in the same lecture (L2).`],
        [`one components`, `The lecture splits the access time into three separate parts, not one (L2).`],
        [`Two components`, `Two leaves one of the three out (usually transfer time) (L2).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `It's time to take the disk to rotate so that the desired sector is under the read/write head`, o: [
        [`Rotational delay (or latency)`, `Correct. L2: rotational delay (latency) is the time needed for the disk to rotate so the sector we want is under the read/write head. Minimum 0, maximum one revolution, average half a revolution.`],
        [`Transfer time`, `Transfer time is the head passing over the block, after the sector is already under it (L2).`],
        [`Seek Time`, `Seek time is moving the ARM to the right track/cylinder: arm movement, not rotation (L2).`],
        [`Revolution time`, `Revolution time is one FULL turn (e.g. 12 ms at 5000 rpm), which is only the MAXIMUM latency (L2).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `The DBMS views the file as a series of .......`, o: [
        [`Blocks`, `Correct. L2 organizing tracks: by SECTORS (used by the OS, whose file manager views the file as a series of clusters) or by BLOCKS (used by the DBMS: tracks divided into user-defined blocks/pages, each usually holding an integral number of logical records). So the DBMS sees blocks.`],
        [`Clusters`, `Clusters (fixed groups of contiguous sectors) are the OS file manager's view, not the DBMS's (L2).`],
        [`Tracks`, `Tracks are physical rings on the platter, part of the disk's geometry, not a file manager's view of a file (L2).`],
        [`Bytes`, `Bytes is the L3 stream view (a file as a stream of bytes), not the DBMS view (L3).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `It's the time for the read/write head to pass over a block.`, o: [
        [`Transfer time`, `Correct. L2: transfer time is the time for the read/write head to pass over a block. Transfer time = (bytes transferred / bytes on a track) × rotation time, or revolution time / sectors per track.`],
        [`Seek Time`, `Seek time is moving the ARM to the right track; it happens before the head reaches the block (L2).`],
        [`Rotational delay (or latency)`, `Rotational delay is waiting for the sector to rotate UNDER the head, before passing over it (L2).`],
        [`Revolution time`, `Revolution time is a full turn; transfer time is only the fraction of a turn the block takes up (L2).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `A hard disk with 20 surfaces will have _____ heads.`, o: [
        [`20`, `Correct. L2: each SURFACE has its own read/write head (the slide's drive with 4 platters has 8 surfaces and 8 heads). So 20 surfaces → 20 heads.`],
        [`5`, `5 divides by 4 for no reason: it is neither the number of platters (10) nor the number of heads (L2).`],
        [`10`, `10 is the number of PLATTERS (2 surfaces each); heads are counted per surface, not per platter (L2).`],
        [`1`, `Every surface needs its own head; they all move together on the arm assembly, but there are still 20 of them (L2).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `All the information on a single cylinder can be accessed without ………..`, o: [
        [`Moving the Spindle`, `The spindle never "moves": it only rotates the platters all the time (L2).`],
        [`Rotation`, `Rotation is still needed to bring each sector under the head; only arm movement is avoided (L2).`],
        [`moving the arm assembly`, `Correct. L2: a cylinder is the set of tracks directly above/below each other, all under the heads at one arm position, so its data can be read without moving the arm. Same question in Midterm 2022/23 Model B, model answer "moving the arm assembly".`],
        [`Seeking`, `Seeking means moving the arm, the same idea, but the model answer (Model B) is "moving the arm assembly", matching the slide's "without moving the arm" (L2).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `An internal set of hard disk component containing arms which contain the read/write head`, o: [
        [`Track`, `A track is a ring on a platter surface where data is stored, part of the layout, not a set of components (L2).`],
        [`Arm assembly`, `Correct. L2: the arm assembly is "an internal set of hard disk components containing the arms, which contain the read/write heads". Its role is to read and write information from the platters; when it stops working, the drive fails.`],
        [`Spindle`, `The spindle holds and rotates the platters (L2).`],
        [`Platter`, `The platter is the circular magnetic disk that stores the data (L2).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `It's time to move the read/write arm to the correct cylinder`, o: [
        [`Revolution time`, `Revolution time is one full turn of the disk (e.g. 12 ms at 5000 rpm); no arm movement (L2).`],
        [`Transfer time`, `Transfer time is the head passing over the block, after the arm is in place and the sector has arrived (L2).`],
        [`Seek Time`, `Correct. L2: seek time is the time to move the read/write arm to the correct cylinder. It is the first of the three access-time components and usually the slowest.`],
        [`Rotational delay (or latency)`, `Rotational delay is waiting for the disk to spin the sector under the head, after the seek (L2).`]
      ], a: 2, src: `Midterm 2026/27` }
    ],
    3: [
      { q: `Easy to jump ahead to the end of the field, it's advantage of ....`, o: [
        [`Lenght indicator field structure`, `Correct. L3 field-structures table: with a length indicator each field starts with its length (e.g. 05 87359 07 CARROLL …), so the program reads the length and skips straight to the end of the field. Disadvantage: long fields need more than 1 byte to store the length.`],
        [`Keyword field structure`, `Keyword = value's advantage is that fields are self-describing and may be missing; it gives no length to jump with (L3).`],
        [`Fixed field structure`, `Fixed fields' advantage is "easy to read/store"; the jump-ahead advantage is listed for the length indicator (L3).`],
        [`Delimiter field structure`, `Delimiter is the opposite: you must check every byte to find the delimiter, so you cannot jump ahead (L3).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `Waste space with padding, it's disadvantage of ....`, o: [
        [`Lenght indicator field structure`, `Length indicator's disadvantage is that long fields need more than 1 byte for the length; there is no padding (L3).`],
        [`Delimiter field structure`, `Delimiter's disadvantage is checking every byte for the delimiter; it may waste LESS space (L3).`],
        [`Fixed field structure`, `Correct. L3 field-structures table: in a FIXED-length structure every field has a set size, so a short value (a 3-letter name in a 10-byte field) is padded with blanks, and the padding is wasted space. Advantage: easy to read/store.`],
        [`Keyword field structure`, `Keyword's disadvantage is the space taken by the keywords themselves; there is no padding (L3).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `Fields are self describing, allows for missing fields, it's advantage of ....`, o: [
        [`Fixed field structure`, `Fixed fields are known only by position: not self-describing, and a missing field still takes its padded space (L3).`],
        [`Keyword field structure`, `Correct. L3 field-structures table: in keyword = value (e.g. last=Ames|first=Mary|city=Stillwater|) each field carries its own name, so fields are self-describing, and a field with no value can simply be left out. Disadvantage: the keywords waste space.`],
        [`Lenght indicator field structure`, `A length indicator says how many bytes a field has, not which field it is (L3).`],
        [`Delimiter field structure`, `Delimited fields are separated by a symbol and known only by their order, so they are not self-describing (L3).`]
      ], a: 1, src: `Midterm 2026/27` },
      { q: `Have to check every byte of field, it's disadvantage of ....`, o: [
        [`Keyword field structure`, `Keyword's disadvantage is the space taken by the keywords; its advantage is self-describing fields (L3).`],
        [`Fixed field structure`, `Fixed fields' disadvantage is padding waste; field ends are at known positions, so no byte checking (L3).`],
        [`Delimiter field structure`, `Correct. L3 field-structures table: in a DELIMITED structure fields are separated by a special character (87359|CARROLL|ALICE IN WONDERLAND|), so to find the end of a field the program must check every byte for the delimiter. Advantage: may waste less space (no padding).`],
        [`Lenght indicator field structure`, `Length indicator's disadvantage is that long fields need more than 1 byte for the length; its advantage is the opposite: jumping straight to the end of the field (L3).`]
      ], a: 2, src: `Midterm 2026/27` }
    ],
    4: [
      { q: `The average cost for the delete process of the sorted file is .................`, o: [
        [`2D +C`, `2D + C is the HEAP-file insert: read the last page, add the record, write it back (L4, Cost table).`],
        [`1.25B(D + RC)`, `1.25B(D + RC) is the HASHED-file scan (buckets ~80% full) (L4, Cost table).`],
        [`Dlog2B + Clog2R + 2*( 0.5B(D + RC) )`, `Correct. L4 cost table: sorted-file delete = search + 2·(0.5B(D+RC)). The search is a binary search, D·log₂B + C·log₂R; then every later record shifts one place, so on average half the file (0.5B pages) is read and written back (×2).`],
        [`Dlog2B + Clog2R + 2D + C`, `This glues the sorted search onto the heap insert 2D + C; no operation in the cost table has it, and it leaves out shifting half the file (L4).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `The average cost for the Search with equality selection process of the sorted file is .....`, o: [
        [`Dlog2B + Clog2R`, `Correct. L4 cost table: equality search on a sorted file = D·log₂B + C·log₂R: a binary search over the B pages (D per page read), then a binary search over the R records inside the page (C per comparison).`],
        [`Dlog2B + Clog2R + 2*( 0.5B(D + RC) )`, `That is the sorted-file INSERT/DELETE: search plus shifting half the file twice; a search does not shift anything (L4).`],
        [`2D +C.`, `2D + C is the HEAP-file insert (L4, Cost table).`],
        [`1.25B(D + RC)`, `1.25B(D + RC) is the HASHED-file scan (L4, Cost table).`]
      ], a: 0, src: `Midterm 2026/27` },
      { q: `The average cost for the insert process of the heap file is ..................`, o: [
        [`Dlog2B + Clog2R + B(D + RC)`, `That is the SORTED-file insert/delete: binary search plus shifting half the file, 2·0.5B(D+RC) = B(D+RC) (L4).`],
        [`1.25B(D + RC)`, `1.25B(D + RC) is the HASHED-file scan (L4, Cost table).`],
        [`Dlog2B + Clog2R + 2D + C`, `This puts the sorted search in front of the heap insert; a heap insert needs no search, and no operation in the table has this cost (L4).`],
        [`2D +C.`, `Correct. L4 cost table: a heap file has no order, so a new record always goes at the END: D to read the last page + C to add the record + D to write the page back = 2D + C, with no search.`]
      ], a: 3, src: `Midterm 2026/27` },
      { q: `The average cost for the scan process of the sorted file is ..................`, o: [
        [`Dlog2B + Clog2R + 2D + C`, `This glues the sorted search onto the heap insert; no operation in the cost table has this formula (L4).`],
        [`1.25B(D + RC)`, `1.25B(D + RC) is the HASHED-file scan (buckets ~80% full, so 1.25× the pages); a sorted file is fully packed (L4).`],
        [`B( D+RC)`, `Correct. L4 cost table: scanning (fetching all records) costs B(D + RC) for a sorted file, the same as a heap file: read all B pages (D each) and process the R records on each page (C each).`],
        [`2D + C`, `2D + C is the HEAP-file insert, not a scan (L4).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `The average cost for the Search with equality selection process of the heap file is ....`, o: [
        [`B(D + RC) + C +D`, `That is a heap DELETE using a full scan as its search (find it, then C + D to remove it and write the page back); a search reads only half the file on average and writes nothing (L4).`],
        [`2D +C.`, `2D + C is the heap INSERT: read the last page, add, write back (L4).`],
        [`0.5B(D + RC)`, `Correct. L4 cost table: equality search on a heap file = 0.5B(D + RC). The file has no order, so pages are read one by one; on average the record is found halfway, after 0.5B pages (if nothing matches, the whole file is scanned).`],
        [`1.25B(D + RC)`, `1.25B(D + RC) is the HASHED-file scan (L4, Cost table).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `Files of unordered records are called`, o: [
        [`None of these`, `"None of these" is wrong because heap files is the lecture's term (L4).`],
        [`Stored files`, `"Stored files" is not a file organization in the lecture; every file is stored somewhere (L4).`],
        [`Heap files`, `Correct. L4 "Ordered and Unordered (Heap / Sequential) Files": files of UNORDERED records are heap (pile) files. Records are kept in insertion order: a new record goes at the end (2D + C), and a search scans the file (0.5B(D + RC) on average).`],
        [`Hash files`, `Hash files are organized by a hash function on a key that picks each record's bucket: a third organization, not unordered (L4–L5).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `The average cost for the scan process of the heap file is ..................`, o: [
        [`1.25B(D + RC)`, `1.25B(D + RC) is the HASHED scan (buckets ~80% full, so 1.25× the pages); a heap file is fully packed (L4).`],
        [`2D +C.`, `2D + C is the heap INSERT, not a scan (L4).`],
        [`B( D+RC)`, `Correct. L4 cost table: heap-file scan = B(D + RC): read all B pages (D each) and process the R records on each page (C each), the same as a sorted-file scan.`],
        [`Dlog2B + Clog2R + B(D + RC)`, `That is the SORTED-file insert/delete: binary search plus shifting half the file (L4).`]
      ], a: 2, src: `Midterm 2026/27` },
      { q: `The average cost for the insert process of the sorted file is ..................`, o: [
        [`Dlog2B + Clog2R + 2*( 0.5B(D + RC) )`, `Correct. L4 cost table: sorted-file insert = delete = search + 2·(0.5B(D+RC)). Binary search for the place (D·log₂B + C·log₂R), then every record with a greater key moves one place towards the end: half the file read and written back on average.`],
        [`Dlog2B + Clog2R + 2D + C`, `This puts the sorted search in front of the heap insert; it leaves out shifting half the file, and no operation in the table has it (L4).`],
        [`1.25B(D + RC)`, `1.25B(D + RC) is the HASHED-file scan (L4, Cost table).`],
        [`2D +C.`, `2D + C is the HEAP insert: a heap just appends at the end, but a sorted file must keep its order (L4).`]
      ], a: 0, src: `Midterm 2026/27` }
    ]
  }
};
// The doctors' index sheet, revision sheet and Quizzes 2, 3 and 5, and their questions filed under Lectures 5 to 7.
PAPERS.fp.exams.push(...[
 {
  "title": "Exam May 2023 · Question 1 (the doctors' training sample)",
  "meta": "CS308 File Organization and Processing · 20 marks · 20 questions · Lectures 1–7 · Dr. M. AbdelFattah",
  "note": "Headed \"MCQ [ MAY2023]\" in the doctors' index sheet and given again in the revision sheet as a \"training sample: try to answer the following\", without answers. The answers here are worked out from the lectures and from the doctors' midterm keys. The doctors also ask you to train on MCQs for file operations and file handling here: <a href=\"https://www.sanfoundry.com/cplusplus-programming-questions-answers-file-handling/\" target=\"_blank\" rel=\"noopener\">C++ file handling</a>, <a href=\"https://www.sanfoundry.com/c-mcqs-file-operations/\" target=\"_blank\" rel=\"noopener\">C file operations 1</a>, <a href=\"https://www.sanfoundry.com/c-multiple-choice-questions-answers-file-operations/\" target=\"_blank\" rel=\"noopener\">C file operations 2</a>.",
  "sections": [
   {
    "title": "Question (1): choose the correct answer",
    "marks": "20 marks",
    "items": [
     {
      "type": "mcq",
      "q": "A technique for direct search is ……",
      "o": [
       "Binary Search",
       "Linear Search",
       "Tree Search",
       "Hashing"
      ],
      "a": 3,
      "why": "Hashing computes the address straight from the key, h(k), so it goes directly to the record: O(1) (L5, Why hashing?).",
      "ow": [
       "Binary search halves a sorted range step by step, O(log₂ N); it is not direct (L5).",
       "Linear search reads the records one after another, O(n) (L4).",
       "Tree search walks down the levels of a tree, O(log_k N) (L7).",
       null
      ]
     },
     {
      "type": "mcq",
      "q": "In B+ tree, the node which points to another node is called …..",
      "o": [
       "Leaf node",
       "External node",
       "Final node",
       "Internal node"
      ],
      "a": 3,
      "why": "Internal (non-leaf) nodes hold keys and pointers to other nodes; they only direct the search (L7, B+ tree).",
      "ow": [
       "Leaf nodes hold the data entries and pointers to data records, not to child nodes (L7).",
       "External node is another name for a leaf, which has no children.",
       "Final node is not a term used for trees in the lectures.",
       null
      ]
     },
     {
      "type": "mcq",
      "q": "An ____________ consists of a search-key value and pointers to one or more records with that value as their search-key value.",
      "o": [
       "Index entry",
       "Index hash",
       "Index cluster",
       "Index map"
      ],
      "a": 0,
      "why": "This is the definition of an index entry (index record): the pair (key, reference) of the lecture (L6, What is an index?).",
      "ow": [
       null,
       "Not a term: hashing uses h(k), not a stored key and pointer pair.",
       "A cluster describes how data records are ordered or grouped, not one row of the index.",
       "Not a term used for indexes in the lectures."
      ]
     },
     {
      "type": "mcq",
      "q": "The searching technique that takes O (1) time to find a data is …",
      "o": [
       "Linear Search",
       "Binary Search",
       "Hashing",
       "Tree Search"
      ],
      "a": 2,
      "why": "Search time with hashing is O(1): one computation gives the address, whatever N is (L5, Why hashing?).",
      "ow": [
       "Linear search is O(n) (L4).",
       "Binary search is O(log₂ N) (L5).",
       null,
       "A B-tree search is O(log_k N) (L5, L7)."
      ]
     },
     {
      "type": "mcq",
      "q": "Hash files are stored in memory in a ___ order.",
      "o": [
       "Consecutive",
       "Random",
       "Simultaneous",
       "Line by line"
      ],
      "a": 1,
      "why": "The hash function scatters the records: there is no obvious connection between the key and the location (\"randomizing\", L5, What is hashing?).",
      "ow": [
       "Consecutive order is a sequential file (L4).",
       null,
       "Simultaneous describes time, not the order of records.",
       "Line by line is how a text file is read, not how a hash file is placed."
      ]
     },
     {
      "type": "mcq",
      "q": "A ___ is used to link the leaf nodes in the B+ tree.",
      "o": [
       "Stack",
       "Queue",
       "Link List",
       "None"
      ],
      "a": 2,
      "why": "The leaves of a B+ tree are connected as a linked list, which makes sequential access faster (L7, the board summary).",
      "ow": [
       "A stack is last-in first-out; the leaves are read in key order, left to right.",
       "A queue is first-in first-out; it is not how the leaves are connected.",
       null,
       "The board says it in words: \"linked list, and all keys reside in the leaf nodes\"."
      ]
     },
     {
      "type": "mcq",
      "q": "Which of the following is an indexing method?",
      "o": [
       "Primary",
       "Clustering",
       "Secondary",
       "All of the above"
      ],
      "a": 3,
      "why": "The lecture lists exactly these three types: simple/primary, multiple/secondary and clustering (L6, Types of index).",
      "ow": [
       "True, but it is only one of the three types.",
       "True, but it is only one of the three types.",
       "True, but it is only one of the three types.",
       null
      ]
     },
     {
      "type": "mcq",
      "q": "Sparse index items point to ___.",
      "o": [
       "Files",
       "Records",
       "Blocks",
       "None"
      ],
      "a": 2,
      "why": "A sparse index has one entry for each block (its first record), so each item points to a block (L6, Dense versus sparse).",
      "ow": [
       "The whole index belongs to one file; its items point inside that file.",
       "Pointing to every record is a dense index.",
       null,
       "Slide 9 shows the arrows: Ashby, Cass and Smith each point to a block."
      ]
     },
     {
      "type": "mcq",
      "q": "EOF is an integer type defined in \"stdio\". Its hand has a value ____",
      "o": [
       "1",
       "0",
       "-1",
       "Null"
      ],
      "a": 2,
      "why": "EOF is an integer constant in stdio.h with the value −1; fgetc and fscanf return it at the end of the file (L1).",
      "ow": [
       "1 is a normal count, e.g. fread read one record (L1).",
       "0 is what fread returns when nothing was read; it is a count, not EOF (L1).",
       null,
       "NULL is the null pointer fopen returns when the file cannot be opened (L1)."
      ]
     },
     {
      "type": "mcq",
      "q": "Which one of the following is correct syntax for opening a file.",
      "o": [
       "FILE *fopen(const *filename, const char *mode)",
       "FILE *fopen(const *filename)",
       "FILE *open(const *filename, const char *mode)",
       "FILE open(const*filename)"
      ],
      "a": 0,
      "why": "fopen takes the file name and the mode and returns a FILE * pointer, NULL on failure (L1).",
      "ow": [
       null,
       "The mode is missing (L1).",
       "The C function is fopen, not open (L1).",
       "Wrong name, no mode, and it returns FILE instead of a FILE * pointer (L1)."
      ]
     },
     {
      "type": "mcq",
      "q": "What is the function of fputs()?",
      "o": [
       "read a line from a file",
       "read a character from a file",
       "write a character to a file",
       "write a line to a file"
      ],
      "a": 3,
      "why": "fputs writes a string (a line) to a file: \"put string\" (L1).",
      "ow": [
       "That is fgets (L1).",
       "That is fgetc (L1).",
       "That is fputc (L1).",
       null
      ]
     },
     {
      "type": "mcq",
      "q": "Which of the following is not used as a file opening mode?",
      "o": [
       "ios::trunc",
       "ios::binary",
       "ios::in",
       "ios::ate"
      ],
      "a": 0,
      "key": "Confirmed by the doctors for the same question in the Midterm 2026/27.",
      "why": "The answer the doctors confirmed for the same question in the Midterm 2026/27. All four flags appear in Lecture 1, so choose this one because it is the key.",
      "ow": [
       null,
       "ios::binary opens the file in binary mode (L1).",
       "ios::in opens the file for input (L1).",
       "ios::ate opens the file and moves to its end (L1)."
      ]
     },
     {
      "type": "mcq",
      "q": "Which function is used to reposition the file pointer?",
      "o": [
       "moveg()",
       "seekg()",
       "changep()",
       "go_p()"
      ],
      "a": 1,
      "why": "seekg() (\"seek get\") moves the read pointer; seekp() moves the write pointer (L1, L3).",
      "ow": [
       "There is no such function in C++.",
       null,
       "There is no such function in C++.",
       "There is no such function in C++."
      ]
     },
     {
      "type": "mcq",
      "q": "Files of unordered records are called ……",
      "o": [
       "Stored files",
       "Hash files",
       "Heap files",
       "None of these"
      ],
      "a": 2,
      "why": "A heap (pile) file is an unordered set of records kept in order of entry (L4).",
      "ow": [
       "Not a file organization in the lectures.",
       "In a hash file a function decides the address of each record (L5).",
       null,
       "Heap files is the right name."
      ]
     },
     {
      "type": "mcq",
      "q": "The average cost for the insert process of the heap file is ……",
      "o": [
       "Dlog2B + Clog2R + B(D + RC)",
       "Dlog2B + Clog2R + 2D + C",
       "1.25B(D + RC)",
       "2D + C"
      ],
      "a": 3,
      "why": "Read the last page (D), add the record (C), write the page back (D) (L4, cost table).",
      "ow": [
       "That is the sorted-file insert or delete (L4).",
       "No operation in the cost table has this formula.",
       "That is the hashed-file scan (L4, L5).",
       null
      ]
     },
     {
      "type": "mcq",
      "q": "The average cost for the scan process of the hashed file is ……",
      "o": [
       "Dlog2B + Clog2R + B(D + RC)",
       "Dlog2B + Clog2R + 2D + C",
       "1.25B(D + RC)",
       "B(D + RC)"
      ],
      "a": 2,
      "why": "Buckets are kept about 80% full, so there are 1.25 times as many pages to scan (L5, Hashed file costs).",
      "ow": [
       "That is the sorted-file insert or delete (L4).",
       "No operation in the cost table has this formula.",
       null,
       "That is the scan of a heap or a sorted file (L4)."
      ]
     },
     {
      "type": "mcq",
      "q": "If sectors size = 512 byte, number of sectors per cluster is 4 sectors and number of sectors per track is 64 sectors, the size of cluster will be = ………",
      "o": [
       "32768 byte",
       "2048 byte",
       "128 byte",
       "8 byte"
      ],
      "a": 1,
      "why": "Cluster = sectors per cluster × bytes per sector = 4 × 512 = 2048 bytes; the 64 is a distractor (L2).",
      "ow": [
       "64 × 512 = 32768 is the track capacity (L2).",
       null,
       "512 / 4 = 128: divided instead of multiplied.",
       "No formula gives 8 bytes."
      ]
     },
     {
      "type": "mcq",
      "q": "All the information on a single cylinder can be accessed without …………",
      "o": [
       "Moving the Spindle",
       "moving the arm assembly",
       "Rotation",
       "Seeking"
      ],
      "a": 1,
      "why": "The tracks of a cylinder are directly above/below each other, so all the heads reach them without moving the arm (L2).",
      "ow": [
       "The spindle rotates all the time; the sectors must still pass under the heads (L2).",
       null,
       "Rotation is still needed to bring the sectors under the heads (L2).",
       "Seeking is moving the arm, so the idea is the same; the slide's wording is \"without moving the arm that holds the read/write heads\", and the midterm key is (b)."
      ]
     },
     {
      "type": "mcq",
      "q": "File Organization methods must provide …………",
      "o": [
       "Fast Access Time and good space Utilization",
       "Preparing/formatting storage media to store data.",
       "Allocating storage space and addressing.",
       "Managing free spaces."
      ],
      "a": 0,
      "why": "These are the two goals of file organization (L1).",
      "ow": [
       null,
       "That is a task of file management (L1).",
       "That is a task of file management (L1).",
       "That is a task of file management (L1)."
      ]
     },
     {
      "type": "mcq",
      "q": "A B+-tree search has the complexity ………",
      "o": [
       "O(1)",
       "O(log_m(N))",
       "O(log2(N))",
       "O(N)"
      ],
      "a": 1,
      "why": "Each step goes down one level and every node has up to m children, so the number of levels grows like log_m N (L5 writes it O(log_k N); L7).",
      "ow": [
       "O(1) is hashing (L5).",
       null,
       "log₂ N is binary search, or a binary tree with 2 children per node (L5, L7).",
       "O(N) is sequential search (L3)."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "Revision sheet · indexing and hashing MCQs",
  "meta": "CS308 File Organization and Processing · 20 questions · Lectures 5–7 · Dr. M. AbdelFattah",
  "note": "The doctors' revision sheet prints an answer under each question. Two printed answers are wrong against the lectures (indexing 5 and hashing 8) and one is missing (hashing 5): they are marked under the question. The explanations here are ours, because several of the printed ones belong to other questions.",
  "sections": [
   {
    "title": "Indexing",
    "marks": "10 questions",
    "items": [
     {
      "type": "mcq",
      "q": "In ordered indices the file containing the records is sequentially ordered, a ___________ is an index whose search key also defines the sequential order of the file.",
      "o": [
       "Clustered index",
       "Structured index",
       "Unstructured index",
       "Nonclustered index"
      ],
      "a": 0,
      "why": "Clustered: the order of the records is the same as (or close to) the order of the index entries. Clustering indices are also called primary indices (L6).",
      "ow": [
       null,
       "Not a type of index in the lecture.",
       "Not a type of index in the lecture.",
       "A nonclustered index specifies an order different from the file's (L6)."
      ]
     },
     {
      "type": "mcq",
      "q": "Indices whose search key specifies an order different from the sequential order of the file are called ___________ indices.",
      "o": [
       "Nonclustered",
       "Secondary",
       "All of the mentioned",
       "None of the mentioned"
      ],
      "a": 2,
      "why": "Nonclustered and secondary are two names for the same thing (L6).",
      "ow": [
       "True, but \"secondary\" is correct too, so choose both.",
       "True, but \"nonclustered\" is correct too, so choose both.",
       null,
       "Both names are correct."
      ]
     },
     {
      "type": "mcq",
      "q": "An ____________ consists of a search-key value and pointers to one or more records with that value as their search-key value.",
      "o": [
       "Index entry",
       "Index hash",
       "Index cluster",
       "Index map"
      ],
      "a": 0,
      "why": "The definition of an index entry; the pointer is the identifier of a disk block and an offset inside it (L6).",
      "ow": [
       null,
       "Not a term used for indexes.",
       "A cluster is about the order of the data records.",
       "Not a term used for indexes."
      ]
     },
     {
      "type": "mcq",
      "q": "In a _______ clustering index, the index record contains the search-key value and a pointer to the first data record with that search-key value and the rest of the records will be in the sequential pointers.",
      "o": [
       "Dense",
       "Sparse",
       "Straight",
       "Continuous"
      ],
      "a": 0,
      "why": "A dense clustering index has a record for every search-key value, pointing to the first data record with it; the others follow it in the file. (Slide 13 of L6 calls the clustering index \"nondense\", because it has one entry per distinct value and not one per record. For this question the key is Dense.)",
      "ow": [
       null,
       "A sparse index has entries for only some of the search-key values (L6).",
       "Not a type of index.",
       "Not a type of index."
      ]
     },
     {
      "type": "mcq",
      "q": "In a __________ index, an index entry appears for only some of the search-key values.",
      "o": [
       "Dense",
       "Sparse",
       "Straight",
       "Continuous"
      ],
      "a": 1,
      "key": "The sheet prints \"Answer: a\" (Dense), but its own explanation is about sparse indices and the lecture defines this as sparse. The correct answer is b.",
      "why": "This is the lecture's definition of sparse: \"has only some of the search key values in the file\" (L6).",
      "ow": [
       "A dense index has an entry for every search-key value (L6).",
       null,
       "Not a type of index.",
       "Not a type of index."
      ]
     },
     {
      "type": "mcq",
      "q": "In case the indices values are larger, index is created for these values of the index. This is called",
      "o": [
       "Pointed index",
       "Sequential index",
       "Multilevel index",
       "Multiple index"
      ],
      "a": 2,
      "why": "An index built on another index: two or more levels make a multilevel index (L6, revision terms).",
      "ow": [
       "Not a type of index.",
       "A sequential index is one ordered level, not an index on the index.",
       null,
       "Multiple indexes are several secondary indexes on different keys (L6)."
      ]
     },
     {
      "type": "mcq",
      "q": "A search key containing more than one attribute is referred to as a _________ search key.",
      "o": [
       "Simple",
       "Composite",
       "Compound",
       "Secondary"
      ],
      "a": 1,
      "why": "Composite: the search key is a list of attributes; the structure of the index is the same (L6, revision terms).",
      "ow": [
       "A simple key has one attribute.",
       null,
       "It sounds similar, but the standard term is composite.",
       "Secondary describes the order against the file, not the number of attributes."
      ]
     },
     {
      "type": "mcq",
      "q": "In B+ tree the node which points to another node is called",
      "o": [
       "Leaf node",
       "External node",
       "Final node",
       "Internal node"
      ],
      "a": 3,
      "why": "Internal (non-leaf) nodes point to other nodes (L7).",
      "ow": [
       "Leaf nodes point to data records (L7).",
       "An external node is a leaf.",
       "Not a term used for trees.",
       null
      ]
     },
     {
      "type": "mcq",
      "q": "Insertion of a large number of entries at a time into an index is referred to as __________ of the index.",
      "o": [
       "Loading",
       "Bulk insertion",
       "Bulk loading",
       "Increase insertion"
      ],
      "a": 2,
      "why": "Bulk loading is the standard term; it improves efficiency and scalability (L6, revision terms).",
      "ow": [
       "Loading alone does not say \"a large number at a time\".",
       "The idea is right but the standard term is bulk loading.",
       null,
       "Not a term."
      ]
     },
     {
      "type": "mcq",
      "q": "While inserting the record into the index, if the search-key value does not appear in the index.",
      "o": [
       "The system adds a pointer to the new record in the index entry",
       "The system places the record being inserted after the other records with the same search-key values",
       "The system inserts an index entry with the search-key value in the index at the appropriate position",
       "None of the mentioned"
      ],
      "a": 2,
      "why": "The value is new, so a new entry is made in its sorted place (L6, Basic operations).",
      "ow": [
       "That is what happens when the value already exists and the entry stores pointers to all its records.",
       "There are no other records with this value: it does not appear in the index.",
       null,
       "The third option is correct."
      ]
     }
    ]
   },
   {
    "title": "Hashing techniques",
    "marks": "10 questions",
    "items": [
     {
      "type": "mcq",
      "q": "If h is any hashing function and is used to hash n keys in to a table of size m, where n<=m, the expected number of collisions involving a particular key x is :",
      "o": [
       "Less than 1",
       "Less than n",
       "Less than m",
       "Less than n/2"
      ],
      "a": 0,
      "why": "Each of the other n − 1 keys falls on x's address with probability 1/m, so the expected number is (n − 1)/m. With n ≤ m this is less than 1.",
      "ow": [
       null,
       "True but not tight: with n ≤ m it is always below 1.",
       "True but not tight: with n ≤ m it is always below 1.",
       "It does not follow from the calculation (n − 1)/m."
      ]
     },
     {
      "type": "mcq",
      "q": "A technique for direct search is",
      "o": [
       "Binary Search",
       "Linear Search",
       "Tree Search",
       "Hashing"
      ],
      "a": 3,
      "why": "Hashing goes straight to the computed address (L5).",
      "ow": [
       "O(log₂ N), step by step.",
       "O(n), record by record.",
       "O(log_k N), level by level.",
       null
      ]
     },
     {
      "type": "mcq",
      "q": "The searching technique that takes O (1) time to find a data is",
      "o": [
       "Linear Search",
       "Binary Search",
       "Hashing",
       "Tree Search"
      ],
      "a": 2,
      "why": "Hashing: O(1) (L5).",
      "ow": [
       "Linear search is O(n).",
       "Binary search is O(log₂ N).",
       null,
       "Tree search is O(log_k N)."
      ]
     },
     {
      "type": "mcq",
      "q": "The goal of hashing is to produce a search that takes",
      "o": [
       "O(1) time",
       "O(n²) time",
       "O(log n) time",
       "O(n log n) time"
      ],
      "a": 0,
      "why": "The motivation of hashing is improving search time to O(1) (L5, Why hashing?).",
      "ow": [
       null,
       "Worse than reading the whole file.",
       "That is binary search on an index (L5).",
       "That is the cost of good sorting algorithms, not of a search."
      ]
     },
     {
      "type": "mcq",
      "q": "Consider a hash table of size seven, with starting index zero, and a hash function (3x + 4) mod 7. Assuming the hash table is initially empty, which of the following is the contents of the table when the sequence 1, 3, 8, 10 is inserted into the table using closed hashing? Note that '_' denotes an empty location in the table.",
      "o": [
       "8, _, _, _, _, _, 10",
       "1, 8, 10, _, _, _, 3",
       "1, _, _, _, _, _, 3",
       "1, 10, 8, _, _, _, 3"
      ],
      "a": 1,
      "key": "The sheet leaves this one without an answer; this is our solution.",
      "why": "h(1) = 7 mod 7 = 0. h(3) = 13 mod 7 = 6. h(8) = 28 mod 7 = 0, taken → 1. h(10) = 34 mod 7 = 6, taken → 0, 1 taken → 2. Table: 1, 8, 10, _, _, _, 3 (linear probing with wrap around, L5).",
      "ow": [
       "It loses 1 and 3: a collision never replaces the key that is already there.",
       null,
       "It drops 8 and 10: with closed hashing they move to the next empty places.",
       "The order is wrong: 8 is inserted before 10, so 8 takes place 1 and 10 takes place 2."
      ]
     },
     {
      "type": "mcq",
      "q": "A hash table can store a maximum of 10 records, currently there are records in location 1, 3, 4, 7, 8, 9, 10. The probability of a new record going into location 2, with hash functions resolving collisions by linear probing is",
      "o": [
       "0.1",
       "0.6",
       "0.2",
       "0.5"
      ],
      "a": 1,
      "why": "The record ends at 2 if its home is 2 (free), or 1 (taken → 2), or 7, 8, 9, 10 (all taken, wrap around to 1 → 2). That is 6 homes out of 10 = 0.6.",
      "ow": [
       "0.1 counts only the home address 2 itself.",
       null,
       "0.2 counts only the homes 1 and 2 and forgets the wrap around from 7, 8, 9, 10.",
       "0.5 misses one of the six homes: 1, 2, 7, 8, 9, 10."
      ]
     },
     {
      "type": "mcq",
      "q": "Key value pairs is usually seen in",
      "o": [
       "Hash tables",
       "Heaps",
       "Both Hash tables and Heaps",
       "Skip list"
      ],
      "a": 0,
      "why": "A hash table stores each value at the address computed from its key, so it is built on (key, value) pairs.",
      "ow": [
       null,
       "A heap file is just records in order of entry, without a key deciding the place (L4).",
       "Heaps are not organized by key and value.",
       "A skip list is a sorted linked list; not in the lectures."
      ]
     },
     {
      "type": "mcq",
      "q": "What is the best definition of a collision in a hash table?",
      "o": [
       "Two entries are identical except for their keys",
       "Two entries with different data have the exact same key",
       "Two entries with different keys have the same exact hash value",
       "Two entries with the exact same key have different hash values"
      ],
      "a": 2,
      "key": "The sheet prints \"Answer: a\", but the lecture's definition is c. The correct answer is c.",
      "why": "The lecture: \"When two different keys produce the same address, there is a collision\" (L5).",
      "ow": [
       "The rest of the data does not matter; a collision is about the hash values of the keys.",
       "The same key twice is a duplicate, not a collision.",
       null,
       "Impossible: h(k) always gives the same address for the same key."
      ]
     },
     {
      "type": "mcq",
      "q": "Which of the following scenarios leads to linear running time for a random search hit in a linear-probing hash table?",
      "o": [
       "All keys hash to same index",
       "All keys hash to different indices",
       "All keys hash to an even-numbered index",
       "All keys hash to different even-numbered indices"
      ],
      "a": 0,
      "why": "With the same home address the i-th inserted key needs i probes, so an average search is about n/2: linear (L5, clusters and search length).",
      "ow": [
       null,
       "Every key is at its home address: one access, O(1).",
       "Even addresses can still be different, so this alone does not force long searches.",
       "All homes are different, so every search takes one access."
      ]
     },
     {
      "type": "mcq",
      "q": "Breadth First Search is used in",
      "o": [
       "Binary trees",
       "Stacks",
       "Graphs",
       "All of the mentioned"
      ],
      "a": 2,
      "why": "Breadth-first search visits a graph level by level. It is a data-structures question, not part of the seven lectures, but it is printed on the revision sheet.",
      "ow": [
       "A tree can be visited breadth first, but the technique is defined for graphs, and the key is Graphs.",
       "BFS uses a queue; it is not used \"in\" stacks.",
       null,
       "Stacks make this wrong."
      ]
     }
    ]
   }
  ]
 },
 {
  "title": "Quiz 2 · reading a disk (model answer)",
  "meta": "CS308 File Organization and Processing · Lecture 2 · Dr. M. AbdelFattah",
  "note": "From the doctors' model answer. The unit in part (b) is corrected.",
  "sections": [
   {
    "title": "Solve the following problem",
    "marks": "3 parts",
    "items": [
     {
      "type": "written",
      "q": "Given a disk with 20 surfaces, 800 tracks/surface, 25 sectors/track, 512 bytes/sector, 3600 rpm, 7 ms track-to-track seek time, 28 ms average seek time and 50 ms maximum seek time. Find: (a) the average latency.",
      "ans": "One revolution = 60 × 1000 / 3600 = 16.67 ms.<br>Average latency = 0.5 × 16.67 = <b>8.3 ms</b>."
     },
     {
      "type": "written",
      "q": "(b) The disk capacity.",
      "ans": "20 × 800 × 25 × 512 = <b>204,800,000 bytes ≈ 195.3 MB</b>.",
      "why": "The model answer prints \"= 1.6 GB\". The product is right but the unit is not: 204,800,000 bytes × 8 = 1,638,400,000 bits = 1.6 gigabits. Number of surfaces = cylinder height; tracks per surface = number of cylinders."
     },
     {
      "type": "written",
      "q": "(c) The time to read the entire disk, one cylinder at a time.",
      "ans": "Transfer time for one cylinder = 16.67 × 20 = 333.4 ms.<br>Total time to read one cylinder = seek 28 + latency 8.3 + transfer 333.4 = <b>369.7 ms = 0.37 s</b>.<br>Transfer time for the disk = 333.4 × 800 = 266,720 ms = 4.446 min.<br>Total time to read the entire disk = seek 50 + latency 8.3 + transfer 266,720 ms = <b>266.8 s = 4.4 min</b>.",
      "why": "The notice in the model answer: with a continuous read the average latency is added only once; add the average seek for one cylinder and the maximum seek for the entire disk."
     }
    ]
   }
  ]
 },
 {
  "title": "Quiz 3 and Quiz 5 · B-tree and B+ tree",
  "meta": "CS308 File Organization and Processing · Lecture 7 · Dr. M. AbdelFattah",
  "note": "The two quizzes have the same questions. The doctors' model answer (Quiz 5) gives the B+ trees of exercise 1 and parts 1 to 4 of exercise 2; it cancels parts 6 to 8 and leaves out part 5. What it does not give is solved here and marked as our solution. Quiz 3 writes \"order d = 4\" and Quiz 5 \"order d = 2\" for the same tree: at most 4 entries in a page.",
  "sections": [
   {
    "title": "Exercise 1 · build the trees",
    "marks": "5 parts",
    "items": [
     {
      "type": "written",
      "q": "(i) Show the structure of the B-tree and B+-tree for a file containing records with the following search key values, assuming that each tree is initially empty, three pointers fit in one node, and records are added in the order given: {Sundin, Fleury, Bure, Lindros, Federov}.",
      "ans": "Three pointers = at most 2 keys per node.<br><b>B+ tree</b> (model answer):<svg viewBox=\"0.0 0 324.0 92\" width=\"373\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [Fleury Lindros] | [Bure Federov] [Fleury] [Lindros Sundin]\"><path d=\"M97.5 29 L59.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M157.5 29 L153.0 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M226.5 29 L255.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M115 75.5 h8\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M183 75.5 h8\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"97.5\" y=\"4\" width=\"129.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"127.5\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Fleury</text><path d=\"M157.5 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"192.0\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><rect x=\"4.0\" y=\"63\" width=\"111.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"25.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Bure</text><path d=\"M46.0 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"80.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Federov</text><rect x=\"123.0\" y=\"63\" width=\"60.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"153.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Fleury</text><rect x=\"191.0\" y=\"63\" width=\"129.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"225.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><path d=\"M260.0 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"290.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text></svg><b>B-tree</b> (our solution):<svg viewBox=\"-22.0 0 300.0 92\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [Fleury] | [Bure Federov] [Lindros Sundin]\"><path d=\"M98.0 29 L59.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M158.0 29 L187.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><rect x=\"98.0\" y=\"4\" width=\"60.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.0\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Fleury</text><rect x=\"4.0\" y=\"63\" width=\"111.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"25.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Bure</text><path d=\"M46.0 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"80.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Federov</text><rect x=\"123.0\" y=\"63\" width=\"129.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"157.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><path d=\"M192.0 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"222.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text></svg>Order of work: [Fleury Sundin] → insert Bure: split, Fleury goes up → insert Lindros → insert Federov next to Bure.",
      "why": "The model answer draws only the B+ tree. In the B+ tree, inserting Lindros splits [Fleury Lindros Sundin] and copies Lindros up; in the B-tree Fleury is not in a leaf any more, so Lindros fits next to Sundin."
     },
     {
      "type": "written",
      "q": "(ii) Show the structure of the B-tree and B+-tree after the insertion of a record with the search key value 'Yashin'.",
      "ans": "<b>B+ tree</b> (model answer): the leaf [Lindros Sundin Yashin] splits, Sundin is copied up; the root [Fleury Lindros Sundin] overflows and Lindros is pushed up.<svg viewBox=\"-8.0 0 300.0 171\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [Lindros] | [Fleury] [Sundin] | [Bure Federov] [Fleury] [Lindros] [Sundin Yashin]\"><path d=\"M107.5 29 L71.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M176.5 29 L212.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M41.5 88 L38.5 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M101.5 88 L109.0 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M182.5 88 L179.5 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M242.5 88 L250.0 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M73 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M139 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M214 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"107.5\" y=\"4\" width=\"69.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"142.0\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><rect x=\"41.5\" y=\"63\" width=\"60.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"71.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Fleury</text><rect x=\"182.5\" y=\"63\" width=\"60.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"212.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text><rect x=\"4.0\" y=\"122\" width=\"69.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"38.5\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Bure</text><text x=\"38.5\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Federov</text><rect x=\"79.0\" y=\"122\" width=\"60.0\" height=\"24\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"109.0\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Fleury</text><rect x=\"145.0\" y=\"122\" width=\"69.0\" height=\"24\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"179.5\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><rect x=\"220.0\" y=\"122\" width=\"60.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"250.0\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text><text x=\"250.0\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Yashin</text></svg><b>B-tree</b> (our solution): [Lindros Sundin Yashin] splits and Sundin moves up.<svg viewBox=\"-18.0 0 300.0 92\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [Fleury Sundin] | [Bure Federov] [Lindros] [Yashin]\"><path d=\"M72.0 29 L59.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M132.0 29 L157.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M192.0 29 L230.0 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><rect x=\"72.0\" y=\"4\" width=\"120.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"102.0\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Fleury</text><path d=\"M132.0 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"162.0\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text><rect x=\"4.0\" y=\"63\" width=\"111.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"25.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Bure</text><path d=\"M46.0 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"80.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Federov</text><rect x=\"123.0\" y=\"63\" width=\"69.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"157.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><rect x=\"200.0\" y=\"63\" width=\"60.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"230.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Yashin</text></svg>",
      "why": "The B+ tree grows one level because the root splits; the B-tree still has room in its root."
     },
     {
      "type": "written",
      "q": "(iii) Show the structure of the B-tree and B+-tree after the deletion of the record with the search key value 'Fleury'.",
      "ans": "<b>B+ tree</b> (model answer): the leaf [Fleury] becomes empty (underflow), so it borrows Federov from its left sibling, and the parent key becomes Federov.<svg viewBox=\"0.0 0 332.0 151\" width=\"382\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [Lindros] | [Federov] [Sundin] | [Bure] [Federov] [Lindros] [Sundin Yashin]\"><path d=\"M109.8 29 L63.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M178.8 29 L229.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M29.0 88 L25.0 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M98.0 88 L88.5 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M199.5 88 L165.5 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M259.5 88 L268.0 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M46 134.5 h8\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M123 134.5 h8\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M200 134.5 h8\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"109.8\" y=\"4\" width=\"69.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"144.3\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><rect x=\"29.0\" y=\"63\" width=\"69.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"63.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Federov</text><rect x=\"199.5\" y=\"63\" width=\"60.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"229.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text><rect x=\"4.0\" y=\"122\" width=\"42.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"25.0\" y=\"139.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Bure</text><rect x=\"54.0\" y=\"122\" width=\"69.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"88.5\" y=\"139.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Federov</text><rect x=\"131.0\" y=\"122\" width=\"69.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"165.5\" y=\"139.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><rect x=\"208.0\" y=\"122\" width=\"120.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"238.0\" y=\"139.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text><path d=\"M268.0 122 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"298.0\" y=\"139.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Yashin</text></svg><b>B-tree</b> (our solution): Fleury is in the root, so it is replaced by the largest key of its left child, Federov.<svg viewBox=\"-52.5 0 300.0 92\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [Federov Sundin] | [Bure] [Lindros] [Yashin]\"><path d=\"M33.0 29 L25.0 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M102.0 29 L88.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M162.0 29 L161.0 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><rect x=\"33.0\" y=\"4\" width=\"129.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"67.5\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Federov</text><path d=\"M102.0 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"132.0\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text><rect x=\"4.0\" y=\"63\" width=\"42.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"25.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Bure</text><rect x=\"54.0\" y=\"63\" width=\"69.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"88.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><rect x=\"131.0\" y=\"63\" width=\"60.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"161.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Yashin</text></svg>The model answer also deletes <b>Federov</b> after that: the leaves merge, the index pages merge and Lindros is pulled down.<svg viewBox=\"-22.5 0 300.0 92\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [Lindros Sundin] | [Bure] [Lindros] [Sundin Yashin]\"><path d=\"M63.0 29 L25.0 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M132.0 29 L88.5 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M192.0 29 L191.0 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M46 75.5 h8\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M123 75.5 h8\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"63.0\" y=\"4\" width=\"129.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"97.5\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><path d=\"M132.0 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"162.0\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text><rect x=\"4.0\" y=\"63\" width=\"42.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"25.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Bure</text><rect x=\"54.0\" y=\"63\" width=\"69.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"88.5\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Lindros</text><rect x=\"131.0\" y=\"63\" width=\"120.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"161.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Sundin</text><path d=\"M191.0 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"221.0\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">Yashin</text></svg>",
      "why": "Redistribution is tried before merging."
     },
     {
      "type": "written",
      "q": "(iv) Deduce the relation between the most level (d) of B-tree and the number of keys (N) with the order m. If we have N = 10000 keys and m = 128, what are the most levels in B-Tree?",
      "ans": "Worst case: every node has the minimum number of children. The root has 2, and each level multiplies by ⌈m/2⌉, so level d has at least 2·(m/2)<sup>d−1</sup> keys.<br>N ≥ 2·(m/2)<sup>d−1</sup> ⇒ <b>d ≤ 1 + log<sub>m/2</sub>(N/2)</b><br>N = 10000, m = 128: d ≤ 1 + log<sub>64</sub>(5000) = 1 + 2.05 = 3.05 ⇒ <b>at most 3 levels</b>.",
      "why": "The model answer refers to slides 18 and 19 of Lecture 7. Calculator: log₆₄(5000) = ln 5000 / ln 64 = 8.517 / 4.159."
     },
     {
      "type": "written",
      "q": "(v) What are the main differences between B-Tree and B+ Tree.",
      "ans": "<table><tr><th>B-tree</th><th>B+ tree</th></tr><tr><td>Pointers to data records exist at all levels of the tree</td><td>All pointers to data records exist at the leaf-level nodes</td></tr><tr><td>Eliminates redundancy, but requires additional pointers to do so</td><td>Stores redundant search key values</td></tr><tr><td>On a split the middle key moves up</td><td>On a leaf split the middle key is copied up and stays in the leaf</td></tr><tr><td>The leaves are not linked</td><td>The leaves form a linked list, so sequential access is faster</td></tr></table>",
      "why": "From the slide \"B+Trees VS. B-Trees\" and the board summary (L7)."
     }
    ]
   },
   {
    "title": "Exercise 2 · a B+ tree of order d = 2",
    "marks": "8 parts",
    "items": [
     {
      "type": "written",
      "q": "1. Show the tree that would result from inserting a data entry with key 9 into this tree.<svg viewBox=\"-32.6 0 300.0 213\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [50] | [8 18 32 40] [73 85] | [1 2 5 6] [8 10] [18 27] [32 39] [41 45] [52 58] [73 80] [91 99]\"><path d=\"M108.4 29 L72.4 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M132.4 29 L188.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M28.0 88 L12.4 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M44.8 88 L38.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M68.8 88 L68.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M92.8 88 L98.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M116.8 88 L128.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M164.8 88 L158.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M188.8 88 L188.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M212.8 88 L218.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M50.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M80.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M110.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M140.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M170.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M200.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"108.4\" y=\"4\" width=\"24.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"120.4\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><rect x=\"28.0\" y=\"63\" width=\"88.8\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"36.4\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><path d=\"M44.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"56.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><path d=\"M68.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"80.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><path d=\"M92.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"104.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">40</text><rect x=\"164.8\" y=\"63\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"176.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><path d=\"M188.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"200.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">85</text><rect x=\"4.0\" y=\"122\" width=\"16.8\" height=\"87\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><text x=\"12.4\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><text x=\"12.4\" y=\"202.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><rect x=\"26.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"38.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><text x=\"38.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><rect x=\"56.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"68.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"68.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"86.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"98.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><text x=\"98.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">39</text><rect x=\"116.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">41</text><text x=\"128.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">45</text><rect x=\"146.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"158.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">52</text><text x=\"158.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><rect x=\"176.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"188.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><text x=\"188.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><rect x=\"206.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"218.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">91</text><text x=\"218.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg>",
      "ans": "The entry goes on the second leaf page, which has space.<svg viewBox=\"-32.6 0 300.0 213\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [50] | [8 18 32 40] [73 85] | [1 2 5 6] [8 9 10] [18 27] [32 39] [41 45] [52 58] [73 80] [91 99]\"><path d=\"M108.4 29 L72.4 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M132.4 29 L188.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M28.0 88 L12.4 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M44.8 88 L38.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M68.8 88 L68.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M92.8 88 L98.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M116.8 88 L128.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M164.8 88 L158.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M188.8 88 L188.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M212.8 88 L218.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M50.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M80.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M110.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M140.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M170.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M200.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"108.4\" y=\"4\" width=\"24.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"120.4\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><rect x=\"28.0\" y=\"63\" width=\"88.8\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"36.4\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><path d=\"M44.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"56.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><path d=\"M68.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"80.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><path d=\"M92.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"104.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">40</text><rect x=\"164.8\" y=\"63\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"176.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><path d=\"M188.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"200.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">85</text><rect x=\"4.0\" y=\"122\" width=\"16.8\" height=\"87\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><text x=\"12.4\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><text x=\"12.4\" y=\"202.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><rect x=\"26.8\" y=\"122\" width=\"24.0\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"38.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><rect x=\"28.3\" y=\"144.5\" width=\"21.0\" height=\"21\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"38.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">9</text><text x=\"38.8\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><rect x=\"56.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"68.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"68.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"86.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"98.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><text x=\"98.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">39</text><rect x=\"116.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">41</text><text x=\"128.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">45</text><rect x=\"146.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"158.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">52</text><text x=\"158.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><rect x=\"176.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"188.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><text x=\"188.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><rect x=\"206.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"218.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">91</text><text x=\"218.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg>"
     },
     {
      "type": "written",
      "q": "2. Show the B+ tree that would result from inserting a data entry with key 3 into the original tree. How many page reads and page writes will the insertion require?",
      "ans": "The first leaf holds at most four entries (d = 2), so it splits: [1 2] and [3 5 6], and 3 is copied up. The index page [3 8 18 32 40] overflows too: 18 is pushed up.<svg viewBox=\"-21.2 0 300.0 192\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [18 50] | [3 8] [32 40] [73 85] | [1 2] [3 5 6] [8 10] [18 27] [32 39] [41 45] [52 58] [73 80] [91 99]\"><path d=\"M104.8 29 L38.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M128.8 29 L121.6 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M152.8 29 L211.6 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M22.0 88 L12.4 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M38.8 88 L35.2 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M55.6 88 L61.6 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M97.6 88 L91.6 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M121.6 88 L121.6 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M145.6 88 L151.6 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M187.6 88 L181.6 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M211.6 88 L211.6 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M235.6 88 L241.6 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M43.599999999999994 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M73.6 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M103.6 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M133.6 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M163.6 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M193.6 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M223.6 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"104.8\" y=\"4\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"106.3\" y=\"5.5\" width=\"21.0\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"116.8\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><path d=\"M128.8 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"140.8\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><rect x=\"22.0\" y=\"63\" width=\"33.6\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"23.5\" y=\"64.5\" width=\"13.8\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"30.4\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">3</text><path d=\"M38.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"47.2\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><rect x=\"97.6\" y=\"63\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"109.6\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><path d=\"M121.6 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"133.6\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">40</text><rect x=\"187.6\" y=\"63\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"199.6\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><path d=\"M211.6 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"223.6\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">85</text><rect x=\"4.0\" y=\"122\" width=\"16.8\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><rect x=\"26.8\" y=\"122\" width=\"16.8\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"28.3\" y=\"123.5\" width=\"13.8\" height=\"21\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"35.2\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">3</text><text x=\"35.2\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><text x=\"35.2\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><rect x=\"49.6\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"61.6\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><text x=\"61.6\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><rect x=\"79.6\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"91.6\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"91.6\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"109.6\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"121.6\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><text x=\"121.6\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">39</text><rect x=\"139.6\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"151.6\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">41</text><text x=\"151.6\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">45</text><rect x=\"169.6\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"181.6\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">52</text><text x=\"181.6\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><rect x=\"199.6\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"211.6\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><text x=\"211.6\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><rect x=\"229.6\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"241.6\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">91</text><text x=\"241.6\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg><b>5 page writes, 4 page reads and allocation of 2 new pages.</b>",
      "why": "Writes: the two leaves, the two index pages and the root. The key does not list the reads; the path root, index page, leaf is 3, and our reading of the 4th is the neighbour leaf, whose link changes."
     },
     {
      "type": "written",
      "q": "3. Show the B+ tree that would result from deleting the data entry with key 8 from the original tree, assuming that the left sibling is checked for possible redistribution.",
      "ans": "The leaf keeps only 10 (less than two entries). The left sibling [1 2 5 6] has more than two, so the entries are redistributed, and the parent key becomes 6.<svg viewBox=\"-32.6 0 300.0 192\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [50] | [6 18 32 40] [73 85] | [1 2 5] [6 10] [18 27] [32 39] [41 45] [52 58] [73 80] [91 99]\"><path d=\"M108.4 29 L72.4 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M132.4 29 L188.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M28.0 88 L12.4 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M44.8 88 L38.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M68.8 88 L68.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M92.8 88 L98.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M116.8 88 L128.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M164.8 88 L158.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M188.8 88 L188.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M212.8 88 L218.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M50.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M80.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M110.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M140.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M170.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M200.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"108.4\" y=\"4\" width=\"24.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"120.4\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><rect x=\"28.0\" y=\"63\" width=\"88.8\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"29.5\" y=\"64.5\" width=\"13.8\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"36.4\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><path d=\"M44.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"56.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><path d=\"M68.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"80.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><path d=\"M92.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"104.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">40</text><rect x=\"164.8\" y=\"63\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"176.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><path d=\"M188.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"200.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">85</text><rect x=\"4.0\" y=\"122\" width=\"16.8\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><text x=\"12.4\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><rect x=\"26.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"28.3\" y=\"123.5\" width=\"21.0\" height=\"21\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"38.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><text x=\"38.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><rect x=\"56.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"68.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"68.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"86.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"98.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><text x=\"98.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">39</text><rect x=\"116.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">41</text><text x=\"128.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">45</text><rect x=\"146.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"158.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">52</text><text x=\"158.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><rect x=\"176.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"188.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><text x=\"188.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><rect x=\"206.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"218.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">91</text><text x=\"218.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg>"
     },
     {
      "type": "written",
      "q": "4. Show the B+ tree that would result from deleting the data entry with key 8 from the original tree, assuming that the right sibling is checked for possible redistribution.",
      "ans": "The right sibling [18 27] has the minimum number of keys, so the two siblings merge, and the key 18 that separated them is deleted from the parent.<svg viewBox=\"-47.6 0 300.0 213\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [50] | [8 32 40] [73 85] | [1 2 5 6] [10 18 27] [32 39] [41 45] [52 58] [73 80] [91 99]\"><path d=\"M91.9 29 L57.4 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M115.9 29 L158.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M25.0 88 L12.4 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M41.8 88 L38.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M65.8 88 L68.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M89.8 88 L98.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M134.8 88 L128.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M158.8 88 L158.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M182.8 88 L188.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M50.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M80.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M110.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M140.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M170.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"91.9\" y=\"4\" width=\"24.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"103.9\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><rect x=\"25.0\" y=\"63\" width=\"64.8\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"33.4\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><path d=\"M41.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"53.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><path d=\"M65.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"77.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">40</text><rect x=\"134.8\" y=\"63\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"146.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><path d=\"M158.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"170.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">85</text><rect x=\"4.0\" y=\"122\" width=\"16.8\" height=\"87\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><text x=\"12.4\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><text x=\"12.4\" y=\"202.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><rect x=\"26.8\" y=\"122\" width=\"24.0\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"38.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><text x=\"38.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"38.8\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"56.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"68.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><text x=\"68.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">39</text><rect x=\"86.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"98.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">41</text><text x=\"98.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">45</text><rect x=\"116.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">52</text><text x=\"128.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><rect x=\"146.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"158.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><text x=\"158.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><rect x=\"176.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"188.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">91</text><text x=\"188.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg>"
     },
     {
      "type": "written",
      "q": "5. Show the B+ tree that would result from starting with the original tree, inserting a data entry with key 46 and then deleting the data entry with key 52.",
      "ans": "46 fits: [41 45 46]. Deleting 52 leaves [58]; its sibling [73 80] is at the minimum → merge [58 73 80] and remove 73. The index page [85] underflows; its sibling [8 18 32 40] can lend, so redistribute through the root: 50 comes down, 40 goes up.<svg viewBox=\"-47.6 0 300.0 213\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [40] | [8 18 32] [50 85] | [1 2 5 6] [8 10] [18 27] [32 39] [41 45 46] [58 73 80] [91 99]\"><path d=\"M91.9 29 L57.4 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M115.9 29 L158.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M25.0 88 L12.4 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M41.8 88 L38.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M65.8 88 L68.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M89.8 88 L98.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M134.8 88 L128.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M158.8 88 L158.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M182.8 88 L188.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M50.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M80.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M110.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M140.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M170.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"91.9\" y=\"4\" width=\"24.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"93.4\" y=\"5.5\" width=\"21.0\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"103.9\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">40</text><rect x=\"25.0\" y=\"63\" width=\"64.8\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"33.4\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><path d=\"M41.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"53.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><path d=\"M65.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"77.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><rect x=\"134.8\" y=\"63\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"136.3\" y=\"64.5\" width=\"21.0\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"146.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><path d=\"M158.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"170.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">85</text><rect x=\"4.0\" y=\"122\" width=\"16.8\" height=\"87\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><text x=\"12.4\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><text x=\"12.4\" y=\"202.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><rect x=\"26.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"38.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><text x=\"38.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><rect x=\"56.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"68.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"68.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"86.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"98.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><text x=\"98.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">39</text><rect x=\"116.8\" y=\"122\" width=\"24.0\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">41</text><text x=\"128.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">45</text><rect x=\"118.3\" y=\"165.5\" width=\"21.0\" height=\"21\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"128.8\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">46</text><rect x=\"146.8\" y=\"122\" width=\"24.0\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"158.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><text x=\"158.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><text x=\"158.8\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><rect x=\"176.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"188.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">91</text><text x=\"188.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg>",
      "why": "Our solution: the model answer does not solve part 5. Checked with a B+ tree simulator that reproduces parts 1 to 4 of the key."
     },
     {
      "type": "written",
      "q": "6. Show the B+ tree that would result from deleting the data entry with key 91 from the original tree.",
      "ans": "[99] underflows; the sibling [73 80] is at the minimum → merge [73 80 99] and remove 85. The index page [73] underflows → redistribute through the root.<svg viewBox=\"-47.6 0 300.0 213\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [40] | [8 18 32] [50 73] | [1 2 5 6] [8 10] [18 27] [32 39] [41 45] [52 58] [73 80 99]\"><path d=\"M91.9 29 L57.4 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M115.9 29 L158.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M25.0 88 L12.4 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M41.8 88 L38.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M65.8 88 L68.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M89.8 88 L98.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M134.8 88 L128.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M158.8 88 L158.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M182.8 88 L188.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M50.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M80.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M110.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M140.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M170.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"91.9\" y=\"4\" width=\"24.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"93.4\" y=\"5.5\" width=\"21.0\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"103.9\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">40</text><rect x=\"25.0\" y=\"63\" width=\"64.8\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"33.4\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><path d=\"M41.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"53.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><path d=\"M65.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"77.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><rect x=\"134.8\" y=\"63\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"136.3\" y=\"64.5\" width=\"21.0\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"146.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><path d=\"M158.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"170.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><rect x=\"4.0\" y=\"122\" width=\"16.8\" height=\"87\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><text x=\"12.4\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><text x=\"12.4\" y=\"202.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><rect x=\"26.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"38.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><text x=\"38.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><rect x=\"56.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"68.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"68.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"86.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"98.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><text x=\"98.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">39</text><rect x=\"116.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">41</text><text x=\"128.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">45</text><rect x=\"146.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"158.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">52</text><text x=\"158.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><rect x=\"176.8\" y=\"122\" width=\"24.0\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"188.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><text x=\"188.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><text x=\"188.8\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg>",
      "why": "Our solution: the model answer cancels this part (\"Other parts from 6 to 8 are canceled\"). Checked with a B+ tree simulator that reproduces parts 1 to 4 of the key."
     },
     {
      "type": "written",
      "q": "7. Show the B+ tree that would result from starting with the original tree, inserting a data entry with key 59, and then deleting the data entry with key 91.",
      "ans": "59 fits: [52 58 59]. Then the same steps as part 6: the sibling next to [99] is [73 80], at the minimum, so merge and redistribute through the root.<svg viewBox=\"-47.6 0 300.0 213\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [40] | [8 18 32] [50 73] | [1 2 5 6] [8 10] [18 27] [32 39] [41 45] [52 58 59] [73 80 99]\"><path d=\"M91.9 29 L57.4 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M115.9 29 L158.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M25.0 88 L12.4 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M41.8 88 L38.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M65.8 88 L68.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M89.8 88 L98.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M134.8 88 L128.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M158.8 88 L158.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M182.8 88 L188.8 121\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M50.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M80.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M110.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M140.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M170.8 134.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"91.9\" y=\"4\" width=\"24.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"93.4\" y=\"5.5\" width=\"21.0\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"103.9\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">40</text><rect x=\"25.0\" y=\"63\" width=\"64.8\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"33.4\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><path d=\"M41.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"53.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><path d=\"M65.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"77.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><rect x=\"134.8\" y=\"63\" width=\"48.0\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><rect x=\"136.3\" y=\"64.5\" width=\"21.0\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"146.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><path d=\"M158.8 63 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"170.8\" y=\"80.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><rect x=\"4.0\" y=\"122\" width=\"16.8\" height=\"87\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><text x=\"12.4\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><text x=\"12.4\" y=\"202.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><rect x=\"26.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"38.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><text x=\"38.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><rect x=\"56.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"68.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"68.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"86.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"98.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">32</text><text x=\"98.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">39</text><rect x=\"116.8\" y=\"122\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">41</text><text x=\"128.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">45</text><rect x=\"146.8\" y=\"122\" width=\"24.0\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"158.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">52</text><text x=\"158.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><rect x=\"148.3\" y=\"165.5\" width=\"21.0\" height=\"21\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><text x=\"158.8\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">59</text><rect x=\"176.8\" y=\"122\" width=\"24.0\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"188.8\" y=\"139.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><text x=\"188.8\" y=\"160.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><text x=\"188.8\" y=\"181.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg>",
      "why": "Our solution: the model answer cancels this part (\"Other parts from 6 to 8 are canceled\"). Checked with a B+ tree simulator that reproduces parts 1 to 4 of the key."
     },
     {
      "type": "written",
      "q": "8. Show the B+ tree that would result from successively deleting the data entries with keys 32, 39, 41, 45, and 73 from the original tree.",
      "ans": "Delete 32: merge [39] with [18 27] → [18 27 39], remove 32. Delete 39: fine. Delete 41: merge [45] with [18 27], remove 40. Delete 45: fine. Delete 73: merge [80] with a sibling; the index page is left with one key, its sibling [8 18] is at the minimum, so they merge and 50 is pulled down: one level less.<br>Merging [80] with the right sibling:<svg viewBox=\"-77.6 0 300.0 154\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [8 18 50 73] | [1 2 5 6] [8 10] [18 27] [52 58] [80 91 99]\"><path d=\"M28.0 29 L12.4 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M44.8 29 L38.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M68.8 29 L68.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M92.8 29 L98.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M116.8 29 L128.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 75.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M50.8 75.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M80.8 75.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M110.8 75.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"28.0\" y=\"4\" width=\"88.8\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"36.4\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><path d=\"M44.8 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"56.8\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><rect x=\"70.3\" y=\"5.5\" width=\"21.0\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><path d=\"M68.8 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"80.8\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><path d=\"M92.8 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"104.8\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">73</text><rect x=\"4.0\" y=\"63\" width=\"16.8\" height=\"87\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><text x=\"12.4\" y=\"122.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><text x=\"12.4\" y=\"143.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><rect x=\"26.8\" y=\"63\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"38.8\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><text x=\"38.8\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><rect x=\"56.8\" y=\"63\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"68.8\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"68.8\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"86.8\" y=\"63\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"98.8\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">52</text><text x=\"98.8\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><rect x=\"116.8\" y=\"63\" width=\"24.0\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.8\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><text x=\"128.8\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">91</text><text x=\"128.8\" y=\"122.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg>Merging it with the left sibling is equally correct:<svg viewBox=\"-77.6 0 300.0 154\" width=\"345\" style=\"max-width:100%;height:auto;display:block;margin:6px auto;color:var(--ink)\" role=\"img\" aria-label=\"Tree: [8 18 50 85] | [1 2 5 6] [8 10] [18 27] [52 58 80] [91 99]\"><path d=\"M28.0 29 L12.4 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M44.8 29 L38.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M68.8 29 L68.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M92.8 29 L98.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M116.8 29 L128.8 62\" stroke=\"currentColor\" stroke-opacity=\".55\" stroke-width=\"1.2\" fill=\"none\"/><path d=\"M20.799999999999997 75.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M50.8 75.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M80.8 75.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><path d=\"M110.8 75.5 h6\" stroke=\"var(--k-fp)\" stroke-width=\"2\"/><rect x=\"28.0\" y=\"4\" width=\"88.8\" height=\"25\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"36.4\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><path d=\"M44.8 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"56.8\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><rect x=\"70.3\" y=\"5.5\" width=\"21.0\" height=\"22\" rx=\"3\" fill=\"var(--k-fp)\" fill-opacity=\".24\"/><path d=\"M68.8 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"80.8\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">50</text><path d=\"M92.8 4 v25\" stroke=\"currentColor\" stroke-opacity=\".35\"/><text x=\"104.8\" y=\"21.75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">85</text><rect x=\"4.0\" y=\"63\" width=\"16.8\" height=\"87\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"12.4\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">1</text><text x=\"12.4\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">2</text><text x=\"12.4\" y=\"122.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">5</text><text x=\"12.4\" y=\"143.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">6</text><rect x=\"26.8\" y=\"63\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"38.8\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">8</text><text x=\"38.8\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">10</text><rect x=\"56.8\" y=\"63\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"68.8\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">18</text><text x=\"68.8\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">27</text><rect x=\"86.8\" y=\"63\" width=\"24.0\" height=\"66\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"98.8\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">52</text><text x=\"98.8\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">58</text><text x=\"98.8\" y=\"122.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">80</text><rect x=\"116.8\" y=\"63\" width=\"24.0\" height=\"45\" rx=\"4\" fill=\"var(--paper)\" stroke=\"currentColor\" stroke-width=\"1.3\"/><text x=\"128.8\" y=\"80.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">91</text><text x=\"128.8\" y=\"101.25\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" font-family=\"var(--mono)\" fill=\"currentColor\">99</text></svg>",
      "why": "Our solution: the model answer cancels this part (\"Other parts from 6 to 8 are canceled\"). Checked with a B+ tree simulator that reproduces parts 1 to 4 of the key."
     }
    ]
   }
  ]
 }
]);
PAPERS.fp.quiz[5] = (PAPERS.fp.quiz[5] || []).concat([
 {
  "q": "A technique for direct search is ……",
  "o": [
   [
    "Binary Search",
    "Binary search halves a sorted range step by step, O(log₂ N); it is not direct (L5)."
   ],
   [
    "Linear Search",
    "Linear search reads the records one after another, O(n) (L4)."
   ],
   [
    "Tree Search",
    "Tree search walks down the levels of a tree, O(log_k N) (L7)."
   ],
   [
    "Hashing",
    "Correct. Hashing computes the address straight from the key, h(k), so it goes directly to the record: O(1) (L5, Why hashing?)."
   ]
  ],
  "a": 3,
  "src": "Exam May 2023"
 },
 {
  "q": "The searching technique that takes O (1) time to find a data is …",
  "o": [
   [
    "Linear Search",
    "Linear search is O(n) (L4)."
   ],
   [
    "Binary Search",
    "Binary search is O(log₂ N) (L5)."
   ],
   [
    "Hashing",
    "Correct. Search time with hashing is O(1): one computation gives the address, whatever N is (L5, Why hashing?)."
   ],
   [
    "Tree Search",
    "A B-tree search is O(log_k N) (L5, L7)."
   ]
  ],
  "a": 2,
  "src": "Exam May 2023"
 },
 {
  "q": "Hash files are stored in memory in a ___ order.",
  "o": [
   [
    "Consecutive",
    "Consecutive order is a sequential file (L4)."
   ],
   [
    "Random",
    "Correct. The hash function scatters the records: there is no obvious connection between the key and the location (\"randomizing\", L5, What is hashing?)."
   ],
   [
    "Simultaneous",
    "Simultaneous describes time, not the order of records."
   ],
   [
    "Line by line",
    "Line by line is how a text file is read, not how a hash file is placed."
   ]
  ],
  "a": 1,
  "src": "Exam May 2023"
 },
 {
  "q": "If h is any hashing function and is used to hash n keys in to a table of size m, where n<=m, the expected number of collisions involving a particular key x is :",
  "o": [
   [
    "Less than 1",
    "Correct. Each of the other n − 1 keys falls on x's address with probability 1/m, so the expected number is (n − 1)/m. With n ≤ m this is less than 1."
   ],
   [
    "Less than n",
    "True but not tight: with n ≤ m it is always below 1."
   ],
   [
    "Less than m",
    "True but not tight: with n ≤ m it is always below 1."
   ],
   [
    "Less than n/2",
    "It does not follow from the calculation (n − 1)/m."
   ]
  ],
  "a": 0,
  "src": "Revision sheet"
 },
 {
  "q": "The goal of hashing is to produce a search that takes",
  "o": [
   [
    "O(1) time",
    "Correct. The motivation of hashing is improving search time to O(1) (L5, Why hashing?)."
   ],
   [
    "O(n²) time",
    "Worse than reading the whole file."
   ],
   [
    "O(log n) time",
    "That is binary search on an index (L5)."
   ],
   [
    "O(n log n) time",
    "That is the cost of good sorting algorithms, not of a search."
   ]
  ],
  "a": 0,
  "src": "Revision sheet"
 },
 {
  "q": "Consider a hash table of size seven, with starting index zero, and a hash function (3x + 4) mod 7. Assuming the hash table is initially empty, which of the following is the contents of the table when the sequence 1, 3, 8, 10 is inserted into the table using closed hashing? Note that '_' denotes an empty location in the table.",
  "o": [
   [
    "8, _, _, _, _, _, 10",
    "It loses 1 and 3: a collision never replaces the key that is already there."
   ],
   [
    "1, 8, 10, _, _, _, 3",
    "Correct. h(1) = 7 mod 7 = 0. h(3) = 13 mod 7 = 6. h(8) = 28 mod 7 = 0, taken → 1. h(10) = 34 mod 7 = 6, taken → 0, 1 taken → 2. Table: 1, 8, 10, _, _, _, 3 (linear probing with wrap around, L5). The sheet leaves this one without an answer; this is our solution."
   ],
   [
    "1, _, _, _, _, _, 3",
    "It drops 8 and 10: with closed hashing they move to the next empty places."
   ],
   [
    "1, 10, 8, _, _, _, 3",
    "The order is wrong: 8 is inserted before 10, so 8 takes place 1 and 10 takes place 2."
   ]
  ],
  "a": 1,
  "src": "Revision sheet"
 },
 {
  "q": "A hash table can store a maximum of 10 records, currently there are records in location 1, 3, 4, 7, 8, 9, 10. The probability of a new record going into location 2, with hash functions resolving collisions by linear probing is",
  "o": [
   [
    "0.1",
    "0.1 counts only the home address 2 itself."
   ],
   [
    "0.6",
    "Correct. The record ends at 2 if its home is 2 (free), or 1 (taken → 2), or 7, 8, 9, 10 (all taken, wrap around to 1 → 2). That is 6 homes out of 10 = 0.6."
   ],
   [
    "0.2",
    "0.2 counts only the homes 1 and 2 and forgets the wrap around from 7, 8, 9, 10."
   ],
   [
    "0.5",
    "0.5 misses one of the six homes: 1, 2, 7, 8, 9, 10."
   ]
  ],
  "a": 1,
  "src": "Revision sheet"
 },
 {
  "q": "Key value pairs is usually seen in",
  "o": [
   [
    "Hash tables",
    "Correct. A hash table stores each value at the address computed from its key, so it is built on (key, value) pairs."
   ],
   [
    "Heaps",
    "A heap file is just records in order of entry, without a key deciding the place (L4)."
   ],
   [
    "Both Hash tables and Heaps",
    "Heaps are not organized by key and value."
   ],
   [
    "Skip list",
    "A skip list is a sorted linked list; not in the lectures."
   ]
  ],
  "a": 0,
  "src": "Revision sheet"
 },
 {
  "q": "What is the best definition of a collision in a hash table?",
  "o": [
   [
    "Two entries are identical except for their keys",
    "The rest of the data does not matter; a collision is about the hash values of the keys."
   ],
   [
    "Two entries with different data have the exact same key",
    "The same key twice is a duplicate, not a collision."
   ],
   [
    "Two entries with different keys have the same exact hash value",
    "Correct. The lecture: \"When two different keys produce the same address, there is a collision\" (L5). The sheet prints \"Answer: a\", but the lecture's definition is c. The correct answer is c."
   ],
   [
    "Two entries with the exact same key have different hash values",
    "Impossible: h(k) always gives the same address for the same key."
   ]
  ],
  "a": 2,
  "src": "Revision sheet"
 },
 {
  "q": "Which of the following scenarios leads to linear running time for a random search hit in a linear-probing hash table?",
  "o": [
   [
    "All keys hash to same index",
    "Correct. With the same home address the i-th inserted key needs i probes, so an average search is about n/2: linear (L5, clusters and search length)."
   ],
   [
    "All keys hash to different indices",
    "Every key is at its home address: one access, O(1)."
   ],
   [
    "All keys hash to an even-numbered index",
    "Even addresses can still be different, so this alone does not force long searches."
   ],
   [
    "All keys hash to different even-numbered indices",
    "All homes are different, so every search takes one access."
   ]
  ],
  "a": 0,
  "src": "Revision sheet"
 }
]);
PAPERS.fp.quiz[6] = (PAPERS.fp.quiz[6] || []).concat([
 {
  "q": "An ____________ consists of a search-key value and pointers to one or more records with that value as their search-key value.",
  "o": [
   [
    "Index entry",
    "Correct. This is the definition of an index entry (index record): the pair (key, reference) of the lecture (L6, What is an index?)."
   ],
   [
    "Index hash",
    "Not a term: hashing uses h(k), not a stored key and pointer pair."
   ],
   [
    "Index cluster",
    "A cluster describes how data records are ordered or grouped, not one row of the index."
   ],
   [
    "Index map",
    "Not a term used for indexes in the lectures."
   ]
  ],
  "a": 0,
  "src": "Exam May 2023"
 },
 {
  "q": "Which of the following is an indexing method?",
  "o": [
   [
    "Primary",
    "True, but it is only one of the three types."
   ],
   [
    "Clustering",
    "True, but it is only one of the three types."
   ],
   [
    "Secondary",
    "True, but it is only one of the three types."
   ],
   [
    "All of the above",
    "Correct. The lecture lists exactly these three types: simple/primary, multiple/secondary and clustering (L6, Types of index)."
   ]
  ],
  "a": 3,
  "src": "Exam May 2023"
 },
 {
  "q": "Sparse index items point to ___.",
  "o": [
   [
    "Files",
    "The whole index belongs to one file; its items point inside that file."
   ],
   [
    "Records",
    "Pointing to every record is a dense index."
   ],
   [
    "Blocks",
    "Correct. A sparse index has one entry for each block (its first record), so each item points to a block (L6, Dense versus sparse)."
   ],
   [
    "None",
    "Slide 9 shows the arrows: Ashby, Cass and Smith each point to a block."
   ]
  ],
  "a": 2,
  "src": "Exam May 2023"
 },
 {
  "q": "In ordered indices the file containing the records is sequentially ordered, a ___________ is an index whose search key also defines the sequential order of the file.",
  "o": [
   [
    "Clustered index",
    "Correct. Clustered: the order of the records is the same as (or close to) the order of the index entries. Clustering indices are also called primary indices (L6)."
   ],
   [
    "Structured index",
    "Not a type of index in the lecture."
   ],
   [
    "Unstructured index",
    "Not a type of index in the lecture."
   ],
   [
    "Nonclustered index",
    "A nonclustered index specifies an order different from the file's (L6)."
   ]
  ],
  "a": 0,
  "src": "Revision sheet"
 },
 {
  "q": "Indices whose search key specifies an order different from the sequential order of the file are called ___________ indices.",
  "o": [
   [
    "Nonclustered",
    "True, but \"secondary\" is correct too, so choose both."
   ],
   [
    "Secondary",
    "True, but \"nonclustered\" is correct too, so choose both."
   ],
   [
    "All of the mentioned",
    "Correct. Nonclustered and secondary are two names for the same thing (L6)."
   ],
   [
    "None of the mentioned",
    "Both names are correct."
   ]
  ],
  "a": 2,
  "src": "Revision sheet"
 },
 {
  "q": "In a _______ clustering index, the index record contains the search-key value and a pointer to the first data record with that search-key value and the rest of the records will be in the sequential pointers.",
  "o": [
   [
    "Dense",
    "Correct. A dense clustering index has a record for every search-key value, pointing to the first data record with it; the others follow it in the file. (Slide 13 of L6 calls the clustering index \"nondense\", because it has one entry per distinct value and not one per record. For this question the key is Dense.)"
   ],
   [
    "Sparse",
    "A sparse index has entries for only some of the search-key values (L6)."
   ],
   [
    "Straight",
    "Not a type of index."
   ],
   [
    "Continuous",
    "Not a type of index."
   ]
  ],
  "a": 0,
  "src": "Revision sheet"
 },
 {
  "q": "In a __________ index, an index entry appears for only some of the search-key values.",
  "o": [
   [
    "Dense",
    "A dense index has an entry for every search-key value (L6)."
   ],
   [
    "Sparse",
    "Correct. This is the lecture's definition of sparse: \"has only some of the search key values in the file\" (L6). The sheet prints \"Answer: a\" (Dense), but its own explanation is about sparse indices and the lecture defines this as sparse. The correct answer is b."
   ],
   [
    "Straight",
    "Not a type of index."
   ],
   [
    "Continuous",
    "Not a type of index."
   ]
  ],
  "a": 1,
  "src": "Revision sheet"
 },
 {
  "q": "In case the indices values are larger, index is created for these values of the index. This is called",
  "o": [
   [
    "Pointed index",
    "Not a type of index."
   ],
   [
    "Sequential index",
    "A sequential index is one ordered level, not an index on the index."
   ],
   [
    "Multilevel index",
    "Correct. An index built on another index: two or more levels make a multilevel index (L6, revision terms)."
   ],
   [
    "Multiple index",
    "Multiple indexes are several secondary indexes on different keys (L6)."
   ]
  ],
  "a": 2,
  "src": "Revision sheet"
 },
 {
  "q": "A search key containing more than one attribute is referred to as a _________ search key.",
  "o": [
   [
    "Simple",
    "A simple key has one attribute."
   ],
   [
    "Composite",
    "Correct. Composite: the search key is a list of attributes; the structure of the index is the same (L6, revision terms)."
   ],
   [
    "Compound",
    "It sounds similar, but the standard term is composite."
   ],
   [
    "Secondary",
    "Secondary describes the order against the file, not the number of attributes."
   ]
  ],
  "a": 1,
  "src": "Revision sheet"
 },
 {
  "q": "Insertion of a large number of entries at a time into an index is referred to as __________ of the index.",
  "o": [
   [
    "Loading",
    "Loading alone does not say \"a large number at a time\"."
   ],
   [
    "Bulk insertion",
    "The idea is right but the standard term is bulk loading."
   ],
   [
    "Bulk loading",
    "Correct. Bulk loading is the standard term; it improves efficiency and scalability (L6, revision terms)."
   ],
   [
    "Increase insertion",
    "Not a term."
   ]
  ],
  "a": 2,
  "src": "Revision sheet"
 },
 {
  "q": "While inserting the record into the index, if the search-key value does not appear in the index.",
  "o": [
   [
    "The system adds a pointer to the new record in the index entry",
    "That is what happens when the value already exists and the entry stores pointers to all its records."
   ],
   [
    "The system places the record being inserted after the other records with the same search-key values",
    "There are no other records with this value: it does not appear in the index."
   ],
   [
    "The system inserts an index entry with the search-key value in the index at the appropriate position",
    "Correct. The value is new, so a new entry is made in its sorted place (L6, Basic operations)."
   ],
   [
    "None of the mentioned",
    "The third option is correct."
   ]
  ],
  "a": 2,
  "src": "Revision sheet"
 }
]);
PAPERS.fp.quiz[7] = (PAPERS.fp.quiz[7] || []).concat([
 {
  "q": "In B+ tree, the node which points to another node is called …..",
  "o": [
   [
    "Leaf node",
    "Leaf nodes hold the data entries and pointers to data records, not to child nodes (L7)."
   ],
   [
    "External node",
    "External node is another name for a leaf, which has no children."
   ],
   [
    "Final node",
    "Final node is not a term used for trees in the lectures."
   ],
   [
    "Internal node",
    "Correct. Internal (non-leaf) nodes hold keys and pointers to other nodes; they only direct the search (L7, B+ tree)."
   ]
  ],
  "a": 3,
  "src": "Exam May 2023"
 },
 {
  "q": "A ___ is used to link the leaf nodes in the B+ tree.",
  "o": [
   [
    "Stack",
    "A stack is last-in first-out; the leaves are read in key order, left to right."
   ],
   [
    "Queue",
    "A queue is first-in first-out; it is not how the leaves are connected."
   ],
   [
    "Link List",
    "Correct. The leaves of a B+ tree are connected as a linked list, which makes sequential access faster (L7, the board summary)."
   ],
   [
    "None",
    "The board says it in words: \"linked list, and all keys reside in the leaf nodes\"."
   ]
  ],
  "a": 2,
  "src": "Exam May 2023"
 },
 {
  "q": "A B+-tree search has the complexity ………",
  "o": [
   [
    "O(1)",
    "O(1) is hashing (L5)."
   ],
   [
    "O(log_m(N))",
    "Correct. Each step goes down one level and every node has up to m children, so the number of levels grows like log_m N (L5 writes it O(log_k N); L7)."
   ],
   [
    "O(log2(N))",
    "log₂ N is binary search, or a binary tree with 2 children per node (L5, L7)."
   ],
   [
    "O(N)",
    "O(N) is sequential search (L3)."
   ]
  ],
  "a": 1,
  "src": "Exam May 2023"
 }
]);
